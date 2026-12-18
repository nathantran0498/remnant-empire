// Only this gateway can invoke the admin RPC. Auth tokens never leave this server.
type Data = Record<string, unknown>;
type Call = (name: string, data: Data) => Promise<Data>;
const origins = new Set(['https://nathantran0498.github.io', 'https://rote.namanh0498.workers.dev']);
const env = (key: string) => Deno.env.get(key);
const url = env('SUPABASE_URL');
const secret = JSON.parse(env('SUPABASE_SECRET_KEYS') || '{}').default || env('SUPABASE_SERVICE_ROLE_KEY');
const publishable = JSON.parse(env('SUPABASE_PUBLISHABLE_KEYS') || '{}').default || env('SUPABASE_ANON_KEY');

async function post(path: string, key: string, body: Data, token?: string) {
 const headers = new Headers({'Content-Type':'application/json',apikey:key});
 if (token) headers.set('Authorization','Bearer '+token);
 const res = await fetch(url + path, {method:'POST',headers,body:JSON.stringify(body),signal:AbortSignal.timeout(7000)});
 if (!res.ok) throw new Error('request failed');
 return res.status === 204 ? {} : await res.json();
}
const rpc: Call = (action,data) => post('/rest/v1/rpc/rote_admin',secret,{action,data},
 secret.startsWith('sb_secret_') ? undefined : secret);
const auth: Call = (path,body) => post('/auth/v1/'+path,publishable,body);

export async function route(input: Data, db: Call = rpc, login: Call = auth,
 logout = (token: string) => post('/auth/v1/logout?scope=local',publishable,{},token)): Promise<Data> {
 const {action,passphrase,challenge,code,replacement,ticket,expected,patch,op,payload} = input;
 if (action === 'begin' && typeof passphrase === 'string' && passphrase.length <= 72) {
  const result = await db('begin',{passphrase});
  if (result.error) return {error:result.error};
  try {
   await login('otp',{email:result.email,create_user:false});
  } catch {
   await db('delivery_error',{challenge:result.challenge});
   return {error:'delivery'};
  }
  return {challenge:result.challenge,rotate:result.rotate};
 }
 if (action === 'verify') {
  if (typeof challenge !== 'string' || !/^[a-f0-9]{64}$/.test(challenge) ||
      typeof code !== 'string' || !/^\d{6,10}$/.test(code)) return {error:'code'};
  const pending = await db('attempt',{challenge,replacement});
  if (pending.error) return {error:pending.error};
  let verified;
  try {
   const session = await login('verify',{type:'email',email:pending.email,token:code});
   if (typeof session.access_token !== 'string') throw new Error();
   await logout(session.access_token);
   const user = session.user as Data;
   if (!pending.uid || user.id !== pending.uid || user.email !== pending.email || !user.email_confirmed_at) throw new Error();
   verified = user.id;
  } catch {
   await db('invalid_code',{challenge});
   return {error:'code'};
  }
  return db('confirm',{challenge,verified,replacement});
 }
 if (typeof ticket === 'string' && /^[a-f0-9]{64}$/.test(ticket)) {
  if (action === 'save') return db('save',{ticket,expected,patch});
  if (action === 'gift') return db('gift',{ticket,op,payload});
  if (action === 'audit' || action === 'logout') return db(action,{ticket});
 }
 return {error:'denied'};
}

if (import.meta.main) Deno.serve(async (req: Request) => {
 const origin = req.headers.get('origin') || '';
 if (!origins.has(origin)) return new Response(null,{status:403});
 const headers = {'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'POST, OPTIONS',
  'Access-Control-Allow-Headers':'apikey, content-type','Vary':'Origin','Cache-Control':'no-store'};
 if (req.method === 'OPTIONS') return new Response(null,{status:204,headers});
 if (req.method !== 'POST' || !req.headers.get('content-type')?.startsWith('application/json') || !req.body)
  return new Response(null,{status:400,headers});
 try {
  const reader=req.body.getReader(), decoder=new TextDecoder();
  let bytes=0, raw='';
  for (;;) {
   const {done,value}=await reader.read();
   if (done) break;
   if ((bytes+=value.length)>300000) {await reader.cancel();return new Response(null,{status:413,headers});}
   raw+=decoder.decode(value,{stream:true});
  }
  const result=await route(JSON.parse(raw+decoder.decode()));
  return Response.json(result,{headers});
 } catch {return Response.json({error:'unavailable'},{status:503,headers});}
});
