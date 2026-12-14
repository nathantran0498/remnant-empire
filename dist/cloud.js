// Public browser credentials. Access to each row is enforced by Supabase RLS.
globalThis.RemnantCloud = function({decode,localCharacter,onLogin,onCreate}) {
 const url='https://qclplpqsvlnniuuhqbda.supabase.co';
 const apikey='sb_publishable_kGU4g2ompleBVr5V7dez4A_h_RV0Lnx';
 const $=s=>document.querySelector(s);
 const web=typeof fetch==='function' && (location.protocol==='https:' || ['localhost','127.0.0.1'].includes(location.hostname));
 if(!web)return null;
 let session=null, revision=0, last='', pending='', writing=null, timer, blocked=false, registering=false;
 const table='/rest/v1/rote_saves?select=revision';
 const owner=()=> '&user_id=eq.'+encodeURIComponent(session.user.id);
 async function api(path,body,token,method=body?'POST':'GET'){
  const headers={apikey,'Content-Type':'application/json'};
  if(token)headers.Authorization='Bearer '+token;
  if(path.startsWith('/rest/')&&body)headers.Prefer='return=representation';
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),20000);
  try{
   const response=await fetch(url+path,{headers,method,body:body?JSON.stringify(body):undefined,signal:controller.signal});
   const result=await response.json().catch(()=>null);
   if(response.ok)return result;
   if(result?.message==='friend_limit')return {error:'limit'};
   const errors={invalid_credentials:'Email hoặc mật khẩu không đúng.',email_not_confirmed:'Hãy xác nhận email trước khi đăng nhập.',user_already_exists:'Email đã đăng ký. Hãy đăng nhập.',weak_password:'Hãy chọn mật khẩu mạnh hơn.',email_address_invalid:'Địa chỉ email không hợp lệ.'};
   const message=errors[result?.error_code] || (response.status===429?'Quá nhiều yêu cầu. Vui lòng thử lại sau.':path.startsWith('/rest/')?'Không thể truy cập bản lưu trực tuyến.':'Không thể xác thực tài khoản.');
   throw Object.assign(Error(message),{status:response.status});
  }catch(e){if(e.status)throw e;throw Error('Không kết nối được máy chủ. Hãy kiểm tra mạng và thử lại.');}
  finally{clearTimeout(timeout);}
 }
 function status(text){
  $('#cloud-state').textContent=text;
  $('#cloud-sync').textContent=text;
 }
 let season=null,renewal=null;
 async function authorize(){
  if(renewal)return renewal;
  if(session.expires_at>Date.now()/1000+60||!session.refresh_token)return;
  renewal=api('/auth/v1/token?grant_type=refresh_token',{refresh_token:session.refresh_token}).then(next=>{
   if(next?.user?.id!==session.user.id)throw Error('Phiên đăng nhập đã hết hạn.');
   session=next;
  }).finally(()=>{renewal=null;});
  return renewal;
 }
 const device=globalThis.crypto?.randomUUID?.();
 async function social(action='list',target=''){
  if(!session||!device)throw Error('Login required');
  await authorize();
  return api('/rest/v1/rpc/rote_friends',{action,target,device_id:device},session.access_token);
 }
 async function party(op,payload){await authorize();return api('/rest/v1/rpc/rote_party',{op,payload},session.access_token);}
 async function arena(){
  if(!session||!await flush())throw Error('Chưa đồng bộ tài khoản.');
  await authorize();
  season=globalThis.RemnantRanked.calendar(await api('/rest/v1/rpc/rote_arena',{},session.access_token));
  return season;
 }
 async function write(){
  while(pending && !blocked){
   const snapshot=pending;
   if(snapshot!==last){
    await authorize();
    const save_data={format:'rote-character-save',version:1,mode:'normal',savedAt:new Date().toISOString(),character:JSON.parse(snapshot)};
    const rows=await api(table+(revision?owner()+'&revision=eq.'+revision:''),{save_data},session.access_token,revision?'PATCH':'POST');
    if(rows?.length!==1 || rows[0].revision!==revision+1)throw Object.assign(Error(),{status:409});
    revision=rows[0].revision;
    last=snapshot;
   }
   if(pending===snapshot)pending='';
  }
  status('Đã lưu trực tuyến');
  return true;
 }
 function flush(){
  clearTimeout(timer);timer=null;
  if(writing)return writing;
  if(blocked)return Promise.resolve(false);
  if(!pending)return Promise.resolve(true);
  status('Đang lưu…');
  writing=write().catch(e=>{
   blocked=e.status===409;
   status(blocked?'Bản lưu đã thay đổi ở máy khác. Đăng nhập lại.':'Chưa lưu được · Thử lại');
   return false;
  }).finally(()=>{writing=null;});
  return writing;
 }
 function save(character){
  if(!session||!character||character.testServer||blocked)return;
  const snapshot=JSON.stringify(character);
  if(!pending && snapshot===last)return;
  pending=snapshot;
  if(!writing&&!timer){status('Đang lưu…');timer=setTimeout(flush,800);}
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&pending)flush();});
 window.addEventListener('beforeunload',e=>{if(pending){e.preventDefault();e.returnValue='';}});
 $('#import-save').hidden=$('#download-save').hidden=true;
 $('#new-character').insertAdjacentHTML('beforebegin',`
  <div id="cloud-guest"><button id="cloud-register" class="primary">Tạo nhân vật bằng email</button>
  <button id="cloud-login">Đăng nhập</button></div>
  <div id="cloud-user" hidden><small id="cloud-email"></small>
  <button id="cloud-state" aria-live="polite"></button><button id="cloud-logout">Đăng xuất</button></div>`);
 $('#download-save').insertAdjacentHTML('afterend','<button id="cloud-sync" hidden></button>');
 document.body.insertAdjacentHTML('beforeend',`
  <dialog id="cloud-dialog" aria-labelledby="cloud-title">
   <h2 id="cloud-title"></h2>
   <form id="cloud-form" method="dialog">
    <label>Email<input type="email" id="cloud-address" required autocomplete="email"></label>
    <label>Mật khẩu<input type="password" id="cloud-password" required></label>
    <button class="primary" id="cloud-submit"></button>
    <button type="button" id="cloud-cancel">Quay lại</button>
   </form>
   <div id="cloud-choice" hidden>
    <p id="cloud-character"></p>
    <button class="primary" id="cloud-adopt">Dùng nhân vật này</button>
    <button id="cloud-fresh">Tạo nhân vật mới</button>
   </div>
   <p role="status" id="cloud-message"></p>
  </dialog>`);
 const dialog=$('#cloud-dialog'),message=$('#cloud-message'),password=$('#cloud-password');
 function auth(signup){
  registering=signup;
  password.value='';password.minLength=signup?8:1;
  password.autocomplete=signup?'new-password':'current-password';
  $('#cloud-title').textContent=signup?'Tạo tài khoản':'Đăng nhập';
  $('#cloud-submit').textContent=signup?'Đăng ký':'Đăng nhập';
  message.textContent=signup?'Mỗi email lưu một nhân vật. Mật khẩu từ 8 ký tự.':'Tiếp tục hành trình trên thiết bị này.';
  if(!dialog.open)dialog.showModal();
 }
 $('#cloud-register').onclick=()=>auth(true);
 $('#cloud-login').onclick=()=>auth(false);
 $('#cloud-cancel').onclick=()=>dialog.close();
 dialog.oncancel=e=>{if(session||$('#cloud-submit').disabled)e.preventDefault();};
 dialog.onclose=()=>{password.value='';};
 $('#cloud-state').onclick=$('#cloud-sync').onclick=flush;
 $('#cloud-logout').onclick=async()=>{
  const button=$('#cloud-logout');button.disabled=true;
  if(!await flush()&&!confirm('Tiến trình chưa lưu sẽ mất. Vẫn đăng xuất?')){button.disabled=false;return;}
  pending='';
  await social('leave').catch(()=>{});
  // This tab owns the session. Never revoke other devices.
  api('/auth/v1/logout?scope=local',{},session.access_token).catch(()=>{});
  location.reload();
 };
 function render(hasCharacter){
  $('#cloud-guest').hidden=!!session;
  $('#cloud-user').hidden=$('#cloud-sync').hidden=!session;
  $('#new-character').hidden=!!session&&hasCharacter;
  $('#new-character').textContent=session?'Tạo nhân vật mới':'Vào Server Thử nghiệm';
  $('#new-character').classList.toggle('primary',!!session);
  $('.home-local-note').textContent=session?'Đăng nhập bằng email này để chơi trên máy khác.':'Tiến trình thử nghiệm được lưu riêng trên trình duyệt này.';
  $('.creator-server-field').hidden=!!session;
 }
 $('#cloud-form').onsubmit=async event=>{
  event.preventDefault();
  if($('#cloud-submit').disabled)return;
  $('#cloud-submit').disabled=$('#cloud-cancel').disabled=true;
  message.textContent='Đang kết nối…';
  try{
   const email=$('#cloud-address').value.trim();
   const path=registering?'/auth/v1/signup?redirect_to='+encodeURIComponent(location.origin+location.pathname):'/auth/v1/token?grant_type=password';
   const token=await api(path,{email,password:password.value});
   if(registering&&!token?.access_token){
    auth(false);message.textContent='Hãy kiểm tra email để xác nhận tài khoản, sau đó đăng nhập. Nếu đã đăng ký, bạn có thể đăng nhập ngay.';return;
   }
   if(!token?.user?.id||!token.access_token)throw Error('Không nhận được phiên đăng nhập.');
   const rows=await api(table+',save_data&user_id=eq.'+encodeURIComponent(token.user.id),null,token.access_token);
   if(!Array.isArray(rows)||rows.length>1)throw Error('Không đọc được bản lưu.');
   const row=rows[0],choice=row?decode(JSON.stringify(row.save_data)):null;
   if(row&&(choice.mode!=='normal'||row.save_data.character.testServer||!Number.isSafeInteger(row.revision)||row.revision<1))throw Error('Bản lưu tài khoản không hợp lệ.');
   const local=row?null:localCharacter();
   session=token;revision=row?.revision||0;
   $('#cloud-email').textContent=email;
   status(row?'Đã tải nhân vật':'Chưa tạo nhân vật');
   if(choice?.character.level>=30)await arena().catch(()=>{});
   onLogin(choice);
   if(local){
    $('#cloud-form').hidden=true;$('#cloud-choice').hidden=false;
    $('#cloud-title').textContent='Dùng nhân vật trên máy?';
    $('#cloud-character').textContent=local.name+' · '+local.classId+' · Lv.'+local.level;
    message.textContent='Bạn có muốn sao chép nhân vật và tiến trình này vào tài khoản? Bản trên máy vẫn được giữ riêng.';
    $('#cloud-adopt').onclick=async()=>{
     $('#cloud-adopt').disabled=$('#cloud-fresh').disabled=true;
     message.textContent='Đang lưu nhân vật…';save(local);
     if(await flush()){onLogin({character:local,mode:'normal'});dialog.close();}
     else{message.textContent=$('#cloud-state').textContent;$('#cloud-adopt').disabled=blocked;$('#cloud-fresh').disabled=false;$('#cloud-fresh').textContent='Quay lại';$('#cloud-fresh').onclick=()=>location.reload();}
    };
    $('#cloud-fresh').onclick=()=>{dialog.close();onCreate();};
   }else{dialog.close();if(!row)onCreate();}
  }catch(e){message.textContent=e.message;}
  finally{password.value='';$('#cloud-submit').disabled=$('#cloud-cancel').disabled=false;}
 };
 if(/^#(?:access_token|error)=/.test(location.hash)){
  const failed=location.hash.startsWith('#error=');
  history.replaceState(null,'',location.pathname+location.search);
  auth(false);message.textContent=failed?'Liên kết không còn hợp lệ.':'Email đã xác nhận. Hãy đăng nhập để tiếp tục.';
 }
 return {get active(){return !!session;},get season(){return season;},arena,social,party,render,save,flush};
};
