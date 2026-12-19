import assert from 'node:assert/strict';
// Node 24. The gateway is exercised with mock services only.
globalThis.Deno={env:{get:()=>undefined}};
const {route}=await import('../supabase/functions/rote-admin/index.ts');
const calls=[],challenge='a'.repeat(64),ticket='b'.repeat(64),email='a@example.test',code='234567',uid='mock';
const db=async(op,data)=>{
 calls.push(op);
 if(op==='begin')return {email,challenge,rotate:true};
 if(op==='attempt')return {email,uid};
 if(op==='confirm'){assert.equal(data.verified,uid);return {ticket};}
 if(op==='audit')return {events:[]};
 return {ok:true};
};
const auth=async(op,data)=>{
 assert.equal(data.email,email);
 if(op==='otp'){assert.equal(data.create_user,false);return {};}
 assert.equal(data.token,code);
 return {access_token:'ephemeral',user:{id:uid,email,email_confirmed_at:'mock'}};
};
const logout=async token=>{assert.equal(token,'ephemeral');calls.push('logout');};
assert.deepEqual(await route({action:'begin',passphrase:'demo',email:'another@example.test'},db,auth),{challenge,rotate:true});
assert.deepEqual(await route({action:'begin',passphrase:'demo'},db,async()=>{throw Error()}),{error:'delivery'});
for(const action of ['attempt','confirm','save','audit','gift','logout'])assert.equal((await route({action,challenge,verified:uid},db,auth)).error,'denied');
const data={action:'verify',challenge,code,verified:'other'};
assert.equal((await route(data,db,async()=>({user:{email,id:'other'},access_token:'ephemeral'}),logout)).error,'code');
assert.equal((await route(data,db,async()=>{throw Error('invalid')},logout)).error,'code');
assert.equal(calls.includes('confirm'),false);
assert.deepEqual(await route(data,db,auth,logout),{ticket});
assert.deepEqual(calls.slice(-3),['attempt','logout','confirm']);
assert.deepEqual(await route({action:'audit',ticket},db),{events:[]});
// No old public endpoints should reappear in the browser client.
const {readFileSync}=await import('node:fs');
const client=readFileSync(new URL('../dist/cloud.js',import.meta.url),'utf8');
assert.doesNotMatch(client,/rpc\/rote_dev_|rpc\/rote_admin|SUPABASE_SERVICE_ROLE_KEY|sb_secret_/);
console.log('Developer gateway: two factors, isolated session, action allowlist and ticket checks passed.');

// The Data API rejects unfiltered updates even on a single-row table.
const security=readFileSync(new URL('../supabase/security.sql',import.meta.url),'utf8');
const admin=security.match(/create or replace function public\.rote_admin\([\s\S]*?end \$\$;/i)?.[0];
assert.ok(admin,'Expected the Developer RPC');
for(const [statement] of admin.matchAll(/\bupdate\s+(?:rote_private\.)?dev_access\s+set\b[^;]+;/gi)){
 assert.match(statement,/\bwhere\s+singleton\b/i,'Developer updates must target the singleton row');
}
