// Public browser credentials. Access to each row is enforced by Supabase RLS.
globalThis.RemnantCloud = function({decode,onLogin,onCreate,onUpdate,onDailySaved,onDeveloper,onBalance}) {
 const url='https://qclplpqsvlnniuuhqbda.supabase.co';
 const apikey='sb_publishable_kGU4g2ompleBVr5V7dez4A_h_RV0Lnx';
 const $=s=>document.querySelector(s);
 const web=typeof fetch==='function' && (location.protocol==='https:' || ['localhost','127.0.0.1'].includes(location.hostname));

 const build=$('script[data-game-build]')?.dataset.release;
 const releasePath='/rest/v1/rpc/rote_release';
 let obsolete=false,checking=null;
 function requireUpdate(lost=false){
  if(obsolete)return;
  obsolete=true;
  onUpdate?.();
  const panel=document.createElement('dialog');
  panel.id='release-required';
  panel.setAttribute('aria-labelledby','release-title');
  panel.innerHTML=`<h2 id="release-title">Cần cập nhật game</h2>
   <p>Phiên bản đang mở khác với phiên bản máy chủ. Hãy tải lại trang để tiếp tục.</p>
   <p>Trận đấu trường hoặc phụ bản còn dang dở khi đổi bản sẽ bị hủy. Tiền cọc đã trừ được hoàn đủ. Kết quả đã lưu vẫn giữ nguyên.</p>
   <button class="primary">Tải lại game</button>`;
  if(lost){
   panel.querySelector('h2').textContent='Phiên đăng nhập đã kết thúc';
   panel.querySelector('p').textContent='Tài khoản đang trực tuyến ở phiên khác. Hãy tải lại trang để đăng nhập lại.';
   panel.querySelectorAll('p')[1].remove();
  }
  panel.oncancel=e=>e.preventDefault();
  const button=panel.querySelector('button');
  function freshPage(){
   const page=new URL(location.href);
   page.searchParams.set('refresh',String(Date.now()));
   return page;
  }
  if(lost)button.onclick=()=>location.replace(freshPage().href);
  else{
   const note=panel.querySelector('p');
   const waiting='Trang web và máy chủ chưa đồng bộ phiên bản. Game sẽ tự kiểm tra lại sau 20 giây. Bạn không cần bấm F5.';
   panel.querySelector('h2').textContent='Đang chờ đồng bộ phiên bản';
   note.textContent=waiting;
   button.textContent='Kiểm tra lại';
   // Publication and CDN rollout are separate. Never navigate to a mismatched build.
   let retry;
   async function verify(){
    if(button.disabled)return;
    button.disabled=true;
    const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),12000);
    try{
     const live=await api(releasePath,{});
     if(!/^[0-9a-f]{16}$/.test(live?.build))throw Error();
     const page=freshPage();
     const response=await fetch(page.href,{cache:'no-store',signal:controller.signal});
     if(!response.ok)throw Error();
     const html=await response.text();
     const served=html.match(/<script\b[^>]*\bdata-release="([0-9a-f]{16})"/)?.[1];
     if(served===live.build){
      clearInterval(retry);
      note.textContent='Đã đồng bộ. Đang tải game…';
      location.replace(page.href);
      return;
     }
     note.textContent=waiting;
    }catch{note.textContent='Chưa kiểm tra được phiên bản. Game sẽ tự thử lại sau 20 giây.';}
    finally{clearTimeout(timeout);button.disabled=false;}
   }
   button.onclick=verify;
   retry=setInterval(()=>{if(!document.hidden)verify();},20000);
   window.addEventListener('online',verify);
   document.addEventListener('visibilitychange',()=>{if(!document.hidden)verify();});
   verify();
  }
  document.body.append(panel);
  panel.showModal();
  // Keep the mandatory prompt above any pending game dialogs.
  for(const child of document.body.children)if(child!==panel)child.inert=true;
 }
 let banner,hiddenNotice,expiry;
 function showNotice(news){
  clearTimeout(expiry);
  if(!news||!news.message||news.id===hiddenNotice){banner?.remove();banner=null;return;}
  if(!banner){
   banner=document.createElement('aside');banner.id='server-news';banner.setAttribute('role','status');
   banner.innerHTML='<div><strong></strong><p></p></div><button type="button" aria-label="Ẩn thông báo">×</button>';
   document.body.append(banner);
  }
  if(banner.dataset.id!==news.id){
   banner.dataset.id=news.id;
   banner.querySelector('strong').textContent=news.kind==='maintenance'?'Lịch bảo trì':'Tin cập nhật';
   banner.querySelector('p').textContent=news.message;
   banner.querySelector('button').onclick=()=>{hiddenNotice=news.id;showNotice(null);};
  }
  expiry=setTimeout(()=>showNotice(null),Math.min(2147483647,Math.max(0,news.remaining)));
 }
 function checkRelease(){
  if(!build||obsolete)return Promise.resolve();
  if(!checking)checking=api(releasePath,{}).then(r=>{
   if(!r?.build)throw Error('Máy chủ đang chuẩn bị phiên bản mới. Vui lòng thử lại sau.');
   if(r.build!==build)requireUpdate();else showNotice(r.notice);
  }).catch(e=>{if(e.code==='PGRST202')throw Error('Máy chủ chưa kích hoạt phiên bản.');throw e;}).finally(()=>{checking=null;});
  return checking;
 }
 let session=null, revision=0, last='', pending='', writing=null, timer, blocked=false;
 // Coalesce position changes, but never merge a purchase, reward or battle
 // start into its successor. The database validates each against the prior row.
 const checkpoints=[];
 let economicState='';
 function stateKey(c){
  const w=c.world;
  return JSON.stringify([c.relz,c.level,c.knowledgeScrolls,c.gearCounts,c.consumables,c.recallStones,w?.materials,c.companionTokens,c.gifts,c.checkIn,c.rewardFight,c.tombParty?.stage,
   c.ranked?.current?.status,w?.zoneId]);
 }
 const table='/rest/v1/rote_saves?select=revision';
 const owner=()=> '&user_id=eq.'+encodeURIComponent(session.user.id);
 async function api(path,body,token,method=body?'POST':'GET',keepalive=false){
  if(obsolete&&path!==releasePath)throw Error('Cần cập nhật game.');
  const headers={apikey,'Content-Type':'application/json'};
  if(token)headers.Authorization='Bearer '+token;
  if(path.startsWith('/rest/')&&body)headers.Prefer='return=representation';
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),path.endsWith('/rote_party')?7500:20000);
  try{
   const response=await fetch(url+path,{headers,method,keepalive,body:body?JSON.stringify(body):undefined,signal:controller.signal});
   const result=await response.json().catch(()=>null);
   if(result?.message==='session_lost')requireUpdate(true);
   if(result?.message==='update_required')requireUpdate();
   if(result?.error==='slow'&&['rote_party','rote_prizes','rote_friends'].includes(path.split('/').pop()))
    throw Object.assign(Error('Thao tác quá nhanh. Vui lòng chờ một phút.'),{status:429});
   if(response.ok&&(!obsolete||path===releasePath))return result;
   if(result?.message==='friend_limit')return {error:'limit'};
   const errors={otp_expired:'Mã OTP không đúng hoặc đã hết hạn. Hãy kiểm tra mã mới nhất.',same_password:'Hãy chọn mật khẩu khác mật khẩu cũ.',over_email_send_rate_limit:'Đã đạt giới hạn gửi email. Vui lòng thử lại sau.',invalid_credentials:'Email hoặc mật khẩu không đúng.',email_not_confirmed:'Hãy xác nhận email trước khi đăng nhập.',user_already_exists:'Email đã đăng ký. Hãy đăng nhập.',weak_password:'Hãy chọn mật khẩu mạnh hơn.',email_address_invalid:'Địa chỉ email không hợp lệ.'};
   const message=errors[result?.error_code] || (response.status===429?'Quá nhiều yêu cầu. Vui lòng thử lại sau.':path.startsWith('/rest/')?'Không thể truy cập bản lưu trực tuyến.':'Không thể xác thực tài khoản.');
   throw Object.assign(Error(message),{status:response.status,code:result?.error_code||result?.code,reason:result?.message});
  }catch(e){if(e.status)throw e;throw Error('Không kết nối được máy chủ. Hãy kiểm tra mạng và thử lại.');}
  finally{clearTimeout(timeout);}
 }
 const clock=globalThis.RemnantClock;
 const syncTime=()=>clock.sync(()=>api('/rest/v1/rpc/rote_clock',{}));
 const refreshTime=()=>{if(!document.hidden&&!obsolete)syncTime().catch(()=>{});};
 if(web){
  const poll=()=>{if(!document.hidden)checkRelease().catch(()=>{});};
  poll();
  setInterval(poll,30000);
  for(const event of ['pageshow','online','focus'])window.addEventListener(event,poll);
  document.addEventListener('visibilitychange',poll);
 }
 refreshTime();
 setInterval(refreshTime,60000);
 document.addEventListener('visibilitychange',refreshTime);
 window.addEventListener('pageshow',refreshTime);
 window.addEventListener('online',refreshTime);
 if(!web)return null;
 function status(text){
  $('#cloud-state').textContent=text;
  $('#cloud-sync').textContent=text;
 }
 let season=null,renewal=null;
 async function authorize(){
  if(renewal)return renewal;
  if(session.expires_at>globalThis.RemnantClock.now()/1000+60||!session.refresh_token)return;
  renewal=api('/auth/v1/token?grant_type=refresh_token',{refresh_token:session.refresh_token}).then(next=>{
   if(next?.user?.id!==session.user.id)throw Error('Phiên đăng nhập đã hết hạn.');
   session=next;
  }).finally(()=>{renewal=null;});
  return renewal;
 }
 const lease=(op,token,keepalive=false)=>api('/rest/v1/rpc/rote_session',{op,client_build:build},token.access_token,'POST',keepalive);
 let pulsing=false,leaving=false;
 async function pulse(){
  if(!session||obsolete||leaving||pulsing)return;
  pulsing=true;
  try{
   await authorize();
   if(await lease('pulse',session)===false&&!leaving)requireUpdate(true);
  }catch{/* Retry temporary network failures on the next heartbeat. */}
  finally{pulsing=false;}
 }
 setInterval(pulse,20000);
 window.addEventListener('online',pulse);
 window.addEventListener('pageshow',pulse);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)pulse();});
 window.addEventListener('pagehide',event=>{
  if(session&&!leaving&&!event.persisted&&!pending&&!writing)lease('leave',session,true).catch(()=>{});
 });
 const device=globalThis.crypto?.randomUUID?.();
 async function rename(character,nickname){
  save(character);
  if(!session||!await flush()||blocked||pending||writing)throw Error('Chưa đồng bộ nhân vật.');
  // Serialize with ordinary saves so an old name cannot overwrite the new one.
  let handle;
  writing=(async()=>{
   await authorize();
   const result=await api('/rest/v1/rpc/rote_rename',{nickname,expected_revision:revision},session.access_token);
   if(result?.revision!==revision+1||!result.handle)throw Error('Không xác nhận được tên mới.');
   revision=result.revision;handle=result.handle;
   character.name=nickname;
   if(!leaving&&hint)remember(hint.email,character);
   character.gifts.rename--;
   last='';
   checkpoints.length=0;pending=JSON.stringify(character);economicState=stateKey(character);
   return true;
  })().finally(()=>{writing=null;if(pending)flush();});
  await writing;
  return handle;
 }
 async function social(action='list',target=''){
  if(!session||!device)throw Error('Login required');
  await authorize();
  return api('/rest/v1/rpc/rote_friends',{action,target,device_id:device},session.access_token);
 }
 const B=globalThis.RemnantBalance;
 async function refreshBalance(){
  const data=await api('/rest/v1/rpc/rote_balance',{known:B.latest.revision});
  if(!Number.isSafeInteger(data?.revision))throw Error('Chưa tải được cấu hình cân bằng.');
  B.accept(data);onBalance();
  return B.latest;
 }
 async function balanceAt(revision){
  if(revision===B.latest.revision)return B.latest;
  if(revision===0)return {revision:0,values:{}};
  const data=await api('/rest/v1/rpc/rote_balance',{requested:revision});
  if(!data?.values||data.revision!==revision)throw Error('Không tải được bộ chỉ số của trận.');
  B.accept(data);return data;
 }
 async function admin(action,data){
  if(session||obsolete)throw Error('Vui lòng trở về màn hình đăng nhập.');
  const r=await api('/functions/v1/rote-admin',{...data,action});
  const errors={slow:'Quá nhiều yêu cầu. Chờ một phút rồi thử lại.',disabled:'Xác thực Developer chưa được cấu hình.',denied:'Email hoặc mật khẩu không đúng.',delivery:'Không gửi được mã. Hãy thử lại sau một phút.',code:'Mã OTP không hợp lệ hoặc đã hết hạn.',password:'Cần mật khẩu mới khác mật khẩu cũ, dài ít nhất 14 ký tự, có chữ và số, tối đa 72 byte.'};
  if(!r)throw Error('Máy chủ chưa phản hồi.');
  if(errors[r.error])throw Error(errors[r.error]);
  return r;
 }
 async function devLogin(passphrase){
  const {challenge,rotate}=await admin('begin',{passphrase});
  if(!challenge)throw Error('Không thể bắt đầu xác thực.');
  return new Promise((resolve,reject)=>{
   const panel=document.createElement('dialog');
   panel.className='hub-dialog dev-otp';panel.setAttribute('aria-labelledby','dev-otp-title');
   panel.innerHTML=`<form><small>DEVELOPER · BƯỚC 2 / 2</small><h2 id="dev-otp-title">Xác thực qua email</h2>
    <p>Nhập mã vừa gửi tới email quản trị. Mã có hiệu lực trong 5 phút và chỉ dùng một lần.</p>
    <label>Mã OTP<input name="code" autocomplete="one-time-code" inputmode="numeric" pattern="[0-9]{6,10}" maxlength="10" required></label>
    ${rotate?`<p>Đặt mật khẩu Developer mới cho lần đăng nhập sau. Dùng ít nhất 14 ký tự, gồm chữ và số.</p>
    <label>Mật khẩu mới<input type="password" name="replacement" minlength="14" autocomplete="new-password" required></label>
    <label>Nhập lại mật khẩu mới<input type="password" name="repeat" autocomplete="new-password" required></label>`:''}
    <p role="alert"></p><div class="dev-tools"><button type="button">Quay lại</button><button class="primary">Xác nhận</button></div></form>`;
   document.body.append(panel);
   const form=panel.querySelector('form'),fields=form.elements,notice=panel.querySelector('[role=alert]');
   let busy=false;
   panel.oncancel=e=>{if(busy)e.preventDefault();};
   panel.onclose=()=>{form.reset();panel.remove();reject(Error('Đã đóng xác thực. Đăng nhập lại để nhận mã mới.'));};
   panel.querySelector('button').onclick=()=>panel.close();
   form.onsubmit=async e=>{
    e.preventDefault();if(busy)return;
    const replacement=fields.replacement?.value;
    if(rotate&&replacement!==fields.repeat.value){notice.textContent='Mật khẩu xác nhận không khớp.';return;}
    if(rotate&&(replacement===passphrase||new TextEncoder().encode(replacement).length>72||!/[a-z]/i.test(replacement)||!/[0-9]/.test(replacement))){
     notice.textContent='Hãy dùng mật khẩu khác, có chữ và số, tối đa 72 byte.';return;
    }
    busy=true;notice.textContent='Đang xác thực…';
    for(const el of fields)el.disabled=true;
    try{
     const r=await admin('verify',{challenge,code:fields.code.value,replacement});
     if(!r.ticket)throw Error('Phiên xác thực đã hết hạn. Hãy quay lại để đăng nhập.');
     resolve(r.ticket);panel.close();
    }catch(err){notice.textContent=err.message;fields.code.value='';}
    finally{busy=false;for(const el of fields)el.disabled=false;fields.code.focus();}
   };
   panel.showModal();fields.code.focus();
  });
 }
 async function saveBalance(ticket,expected,patch){
  await checkRelease();
  const result=await admin('save',{ticket,expected,patch});
  if(result?.values){B.accept(result);onBalance();}
  return result;
 }
 const devGiftcodes=(ticket,op,payload)=>admin('gift',{ticket,op,payload});
 const devLogout=ticket=>admin('logout',{ticket});
 const devAudit=ticket=>admin('audit',{ticket});
 let syncing=false;
 function checkBalance(){
  if(syncing||obsolete||!session||document.hidden)return;
  syncing=true;refreshBalance().catch(()=>{}).finally(()=>{syncing=false;});
 }
 setInterval(checkBalance,10000);
 for(const event of ['online','focus','pageshow'])window.addEventListener(event,checkBalance);
 document.addEventListener('visibilitychange',checkBalance);
 async function party(op,payload){
  await authorize();
  const data=await api('/rest/v1/rpc/rote_party',{op,payload:{...payload,build}},session.access_token);
  const r=data?.room;
  if(r?.phase==='battle'){
   const version=r.balanceRevision??0;
   r.balanceSnapshot=version===B.revision?B.current:await balanceAt(version);
  }
  return data;
 }
 async function arena(){
  if(!session||!await flush())throw Error('Chưa đồng bộ tài khoản.');
  await authorize();
  season=globalThis.RemnantRanked.calendar(await api('/rest/v1/rpc/rote_arena',{},session.access_token));
  return season;
 }
 // A redemption owns one save revision. Retry transport failures with the same
 // request ID, and rebase any snapshots queued while the RPC was in flight.
 async function redeem(character,code){
  if(!session||character.testServer||leaving||blocked)throw Error('Cần đăng nhập máy chủ chính.');
  save(character);
  if(!await flush()||pending||writing||blocked)throw Error('Hãy chờ đồng bộ nhân vật rồi thử lại.');
  const request={code,expected_revision:revision,request_id:crypto.randomUUID()};
  let result,failure;
  writing=(async()=>{
   await authorize();
   const sendCode=()=>api('/rest/v1/rpc/rote_redeem_code',request,session.access_token);
   try{result=await sendCode();}
   catch(e){
    if(e.code==='PGRST202')throw Error('Giftcode chưa được kích hoạt trên máy chủ.');
    if(e.status&&e.status<500)throw e;
    try{result=await sendCode();}
    catch{throw Error('Chưa xác nhận được lượt nhận. Hãy kiểm tra túi đồ khi kết nối lại.');}
   }
   if(result?.error)return true;
   if(result?.revision!==revision+1||!result.rewards)throw Error('Không xác nhận được phần thưởng.');
   const credit=c=>globalThis.RemnantCheckIn.creditCode(c,result.rewards);
   const rebase=s=>JSON.stringify(credit(JSON.parse(s)));
   last=rebase(last);
   for(const entry of checkpoints)entry.snapshot=rebase(entry.snapshot);
   if(pending)pending=rebase(pending);
   credit(character);
   revision=result.revision;
   economicState=stateKey(character);
   return true;
  })().catch(e=>{failure=e;return false;}).finally(()=>{writing=null;if(pending)flush();});
  await writing;
  if(failure)throw failure;
  return result;
 }
 async function prize(character,box,quantity){
  save(character);
  if(!session||!await flush()||blocked||pending||writing)throw Error('save');
  await authorize();
  return api('/rest/v1/rpc/rote_prizes',{box,quantity,expected_revision:revision},session.access_token);
 }
 async function send(entry){
  const {snapshot,writeId}=entry;
  const save_data={writeId,build,format:'rote-character-save',version:1,mode:'normal',savedAt:new Date(globalThis.RemnantClock.now()).toISOString(),character:JSON.parse(snapshot)};
  const daily=save_data.character.quests?.entries?.irrawaThreat;
  const receipt=daily?',daily:save_data->character->quests->entries->irrawaThreat':'';
  const select=table+receipt+',receipt:save_data->>writeId';
  let rows;
  try{
   rows=await api(select+(revision?owner()+'&revision=eq.'+revision:''),{save_data},session.access_token,revision?'PATCH':'POST');
  }catch(e){if(e.status!==409)throw e;}
  // May have committed before we lost the response. Verify the *same* write.
  if(!rows?.length)rows=await api(select+owner(),null,session.access_token);
  if(rows?.length!==1||rows[0].revision!==revision+1||rows[0].receipt!==writeId)
   throw Object.assign(Error(),{status:409});
  revision=rows[0].revision;
  if(!leaving&&hint)remember(hint.email,save_data.character);
  last=snapshot;
  const actual=rows[0].daily;
  if(actual?.dailyDay&&actual.completed===daily?.completed&&
    (actual.dailyCount!==daily.dailyCount||actual.dailyDay!==daily.dailyDay))onDailySaved?.(actual);
 }
 async function write(){
  while(pending && !blocked){
   if(!checkpoints.length)checkpoints.push({snapshot:pending,writeId:crypto.randomUUID()});
   const entry=checkpoints[0],snapshot=entry.snapshot;
   if(snapshot!==last){await authorize();await send(entry);}
   checkpoints.shift();
   if(!checkpoints.length&&pending===snapshot)pending='';
  }
  status('Đã đồng bộ dữ liệu');
  return true;
 }
 function flush(){
  clearTimeout(timer);timer=null;
  if(writing)return writing;
  if(blocked)return Promise.resolve(false);
  if(!pending)return Promise.resolve(true);
  status('Đang lưu…');
  writing=write().catch(e=>{
   if(e.code==='P0001'){
    console.warn('Save rejected',e.reason);
    status('Máy chủ từ chối bản lưu · Hãy tải lại để kiểm tra tiến trình');
    blocked=true;return false;
   }
   blocked=e.status===409;
   if(!blocked&&!obsolete&&!timer)timer=setTimeout(flush,5000);
   status(blocked?'Bản lưu đã thay đổi ở máy khác. Đăng nhập lại.':'Chưa lưu được · Thử lại');
   return false;
  }).finally(()=>{writing=null;});
  return writing;
 }
 function save(character,force=false){
  if(obsolete||!session||!character||character.testServer||blocked)return;
  const snapshot=JSON.stringify(character);
  if(!pending && snapshot===last)return;
  const key=stateKey(character);
  if((force||economicState!==key)&&checkpoints.at(-1)?.snapshot!==snapshot)
   checkpoints.push({snapshot,writeId:crypto.randomUUID()});
  economicState=key;
  pending=snapshot;
  if(!writing&&!timer){status('Đang lưu…');timer=setTimeout(flush,800);}
 }
 window.addEventListener('online',()=>{if(session&&pending&&!blocked)flush();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&pending)flush();});
 window.addEventListener('beforeunload',e=>{if(pending){e.preventDefault();e.returnValue='';}});
 $('#new-character').insertAdjacentHTML('beforebegin',`
  <div id="cloud-guest"><button id="cloud-register" class="primary">Tạo nhân vật bằng email</button>
  <button id="cloud-login">Đăng nhập</button>
  <button id="cloud-forget" hidden>Đăng xuất</button></div>
  <div id="cloud-user" hidden><small id="cloud-email"></small>
  <button id="cloud-state" aria-live="polite"></button><button id="cloud-logout">Đăng xuất</button></div>`);
 $('.nav-player').insertAdjacentHTML('afterend','<div class="nav-save-actions" id="sync-panel" hidden><button type="button" id="cloud-sync" aria-live="polite"></button></div>');
 $('#cloud-state').onclick=$('#cloud-sync').onclick=flush;
 document.body.insertAdjacentHTML('beforeend',`
  <dialog id="cloud-dialog" aria-labelledby="cloud-title">
   <h2 id="cloud-title"></h2>
   <form id="cloud-form" method="dialog">
    <label>Email<input type="email" id="cloud-address" required autocomplete="email"></label>
    <label hidden>Mã OTP<input id="cloud-otp" type="text" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]+" required disabled></label>
    <label><span id="cloud-password-label">Mật khẩu</span><input type="password" id="cloud-password" required></label>
    <label hidden><span id="cloud-repeat-label">Xác nhận mật khẩu</span><input type="password" id="cloud-repeat" autocomplete="new-password" required disabled></label>
    <button type="button" class="auth-link" id="cloud-forgot">Quên mật khẩu?</button>
    <button type="button" class="auth-link" id="cloud-resend" hidden>Gửi lại mã OTP</button>
    <button class="primary" id="cloud-submit"></button>
    <button type="button" id="cloud-cancel">Quay lại</button>
   </form>
   <p role="status" id="cloud-message"></p>
  </dialog>`);
 const dialog=$('#cloud-dialog'),message=$('#cloud-message'),password=$('#cloud-password');
 const address=$('#cloud-address'),repeat=$('#cloud-repeat'),otp=$('#cloud-otp'),submit=$('#cloud-submit'),resend=$('#cloud-resend');
 const steps={
  login:['Đăng nhập','Đăng nhập','Tiếp tục hành trình bằng tài khoản của bạn.'],
  signup:['Tạo tài khoản','Đăng ký','Mật khẩu cần ít nhất 8 ký tự.'],
  recover:['Quên mật khẩu','Gửi mã OTP','Nhập email đã đăng ký để nhận mã xác nhận.'],
  verify:['Xác nhận email','Xác nhận mã OTP','Nếu tài khoản tồn tại, bạn sẽ nhận được email. Hãy nhập mã OTP mới nhất.'],
  reset:['Đặt lại mật khẩu','Lưu mật khẩu mới','Mật khẩu mới cần ít nhất 8 ký tự.']
 };
 // Only a display hint. A fresh password grant and session claim are always required.
 const hintKey='rote.lastAccount.v1';
 let hint=null;
 try{
  const saved=JSON.parse(localStorage.getItem(hintKey));
  if(typeof saved?.email==='string'&&saved.email.includes('@'))hint=saved;
 }catch{}
 function remember(email,character){
  const next={email};
  if(character&&!character.testServer){
   const {name,classId,gender,level}=character;
   Object.assign(next,{name,classId,gender,level});
  }
  const data=JSON.stringify(next);
  if(data===JSON.stringify(hint))return;
  hint=next;
  try{localStorage.setItem(hintKey,data);}catch{}
 }
 function forget(){
  hint=null;address.value='';clearSecrets();
  try{localStorage.removeItem(hintKey);}catch{}
 }
 $('#cloud-forget').onclick=()=>{forget();render(false);};
 function renderHint(){
  const button=$('#cloud-login');
  $('#cloud-register').hidden=!!hint;
  $('#cloud-forget').hidden=!hint;
  button.classList.toggle('primary',!!hint);
  button.textContent='Đăng nhập';
  if(!hint)return;
  address.value=hint.email;
  if(!hint.name){button.textContent='Đăng nhập · '+hint.email;return;}
  button.innerHTML='<span class="home-character-art">'+globalThis.RemnantActors.portraitHTML(hint)+'</span><span class="home-play-copy"><b>Đăng nhập</b><span></span></span>';
  button.querySelector('.home-play-copy span').textContent=hint.name+' · '+hint.classId+' · Lv.'+hint.level;
 }
 let mode='login',signupCode=false,recoveryToken=null,resendAt=0,countdown;
 function clearSecrets(){password.value=repeat.value=otp.value='';}
 function releaseRecovery(){
  const token=recoveryToken;recoveryToken=null;
  if(token)api('/auth/v1/logout?scope=local',{},token).catch(()=>{});
 }
 function updateResend(){
  const seconds=Math.max(0,Math.ceil((resendAt-performance.now())/1000));
  resend.disabled=submit.disabled||seconds>0;
  resend.textContent=seconds?'Gửi lại mã sau '+seconds+' giây':'Gửi lại mã OTP';
  if(!seconds)clearInterval(countdown);
 }
 function auth(step,forSignup=false){
  signupCode=step==='verify'&&forSignup;
  clearInterval(countdown);
  clearSecrets();
  if(step!=='reset')releaseRecovery();
  mode=step;
  const creating=step==='signup'||step==='reset';
  if(hint)address.value=hint.email;
  address.parentElement.hidden=!!hint&&step==='login';
  address.readOnly=!!hint||step==='verify'||step==='reset';
  for(const [field,show] of [[otp,step==='verify'],[password,creating||step==='login'],[repeat,creating]]){
   field.disabled=field.parentElement.hidden=!show;
  }
  password.minLength=creating?8:1;
  password.autocomplete=creating?'new-password':'current-password';
  $('#cloud-password-label').textContent=step==='reset'?'Mật khẩu mới':'Mật khẩu';
  $('#cloud-repeat-label').textContent=step==='reset'?'Xác nhận mật khẩu mới':'Xác nhận mật khẩu';
  $('#cloud-forgot').hidden=step!=='login';
  resend.hidden=step!=='verify';
  if(!resend.hidden){countdown=setInterval(updateResend,1000);updateResend();}
  [$('#cloud-title').textContent,submit.textContent,message.textContent]=steps[step];
  if(hint&&step==='login')message.textContent='Nhập mật khẩu để tiếp tục với '+(hint.name||hint.email)+'.';
  if(signupCode)message.textContent='Nhập mã OTP mới nhất gửi tới email đăng ký để xác thực tài khoản.';
  $('#cloud-cancel').textContent=step==='verify'?(hint?'Quay lại':'Đổi email'):step==='reset'||step==='recover'?'Về đăng nhập':'Quay lại';
  if(!dialog.open)dialog.showModal();
  (step==='verify'?otp:step==='reset'||address.value&&step==='login'?password:address).focus();
 }
 $('#cloud-register').onclick=()=>auth('signup');
 $('#cloud-login').onclick=()=>auth('login');
 $('#cloud-forgot').onclick=()=>auth('recover');
 $('#cloud-cancel').onclick=()=>{
  if(mode==='verify')auth(signupCode?'signup':'recover');
  else if(mode==='recover'||mode==='reset')auth('login');
  else dialog.close();
 };
 dialog.oncancel=e=>{if(session||submit.disabled)e.preventDefault();};
 dialog.onclose=()=>{clearSecrets();releaseRecovery();clearInterval(countdown);};
 function lock(value){
  submit.disabled=$('#cloud-cancel').disabled=$('#cloud-forgot').disabled=value;
  if(mode==='verify')updateResend();
  address.readOnly=!!hint||value||mode==='verify'||mode==='reset';
 }
 async function sendCode(email){
  if(signupCode)await api('/auth/v1/resend',{type:'signup',email});
  else await api('/auth/v1/recover',{email});
  resendAt=performance.now()+60000;
  auth('verify',signupCode);
 }
 resend.onclick=async()=>{
  if(mode!=='verify'||resend.disabled)return;
  lock(true);message.textContent='Đang gửi lại mã…';
  try{await sendCode(address.value.trim());}
  catch(e){message.textContent=e.message;}
  finally{lock(false);}
 };
 $('#cloud-logout').onclick=async()=>{
  const button=$('#cloud-logout');button.disabled=true;
  if(!await flush()&&!confirm('Tiến trình chưa lưu sẽ mất. Vẫn đăng xuất?')){button.disabled=false;return;}
  forget();leaving=true;pending='';
  await social('leave').catch(()=>{});
  await lease('leave',session).catch(()=>{});
  // This tab owns the session. Never revoke other devices.
  api('/auth/v1/logout?scope=local',{},session.access_token).catch(()=>{});
  location.reload();
 };
 function render(hasCharacter){
  if(!session)renderHint();
  $('#cloud-guest').hidden=!!session;
  $('#cloud-user').hidden=$('#sync-panel').hidden=!session;
  $('#new-character').hidden=!session||hasCharacter;
  $('#new-character').textContent='Tạo nhân vật mới';
  $('#new-character').classList.toggle('primary',!!session);
  $('.home-local-note').textContent=session?'Đăng nhập bằng email này để chơi trên máy khác.':'Đăng nhập bằng email để tiếp tục hành trình.';
  $('.creator-server-field').hidden=!!session;
 }
 $('#cloud-form').onsubmit=async event=>{
  event.preventDefault();
  if(submit.disabled)return;
  const registering=mode==='signup',email=address.value.trim();
  if(registering||mode==='reset'){
   if(password.value.length<8){message.textContent='Mật khẩu cần ít nhất 8 ký tự.';password.focus();return;}
   if(password.value!==repeat.value){message.textContent='Mật khẩu xác nhận không khớp.';repeat.select();return;}
  }
  lock(true);
  message.textContent='Đang kết nối…';
  let candidate=null,claimed=false;
  try{
   await checkRelease();if(obsolete)return;
   if(email.toLowerCase()==='dev@rote.vn'){
    if(mode!=='login')throw Error('Tài khoản này chỉ dùng để đăng nhập.');
    const login=devLogin(password.value);clearSecrets();const ticket=await login;
    clearSecrets();await refreshBalance();dialog.close();onDeveloper(ticket);return;
   }
   if(mode==='recover')return await sendCode(email);
   if(mode==='verify'&&signupCode){
    const verified=await api('/auth/v1/verify',{type:'signup',email,token:otp.value.trim()});
    if(!verified?.access_token)throw Error('Không xác nhận được tài khoản. Hãy yêu cầu mã mới.');
    api('/auth/v1/logout?scope=local',{},verified.access_token).catch(()=>{});
    auth('login');message.textContent='Email đã xác nhận. Hãy đăng nhập để tiếp tục.';return;
   }
   if(mode==='verify'){
    const data=await api('/auth/v1/verify',{type:'recovery',email,token:otp.value.trim()});
    if(!data?.access_token||data.user?.email?.toLowerCase()!==email.toLowerCase())throw Error('Không xác nhận được email. Hãy yêu cầu mã mới.');
    // Do not attach a password-recovery session to the game or its save queue.
    recoveryToken=data.access_token;
    auth('reset');return;
   }
   if(mode==='reset'){
    if(!recoveryToken)throw Error('Phiên khôi phục đã hết hạn.');
    await api('/auth/v1/user',{password:password.value},recoveryToken,'PUT');
    auth('login');message.textContent='Đã đổi mật khẩu. Hãy đăng nhập bằng mật khẩu mới.';return;
   }
   const path=registering?'/auth/v1/signup?redirect_to='+encodeURIComponent(location.origin+location.pathname):'/auth/v1/token?grant_type=password';
   const token=await api(path,{email,password:password.value});
   if(registering&&!token?.access_token){
    resendAt=performance.now()+60000;
    auth('verify',true);return;
   }
   if(!token?.user?.id||!token.access_token)throw Error('Không nhận được phiên đăng nhập.');
   try{await syncTime();}catch{throw Error('Không đồng bộ được giờ Supabase. Kiểm tra mạng và bản cập nhật SQL thời gian.');}
   candidate=token;
   claimed=await lease('claim',token)===true;
   if(!claimed)throw Error('Tài khoản đang trực tuyến, không thể đăng nhập. Vui lòng đăng xuất ở thiết bị hoặc tab khác trước.');
   const rows=await api(table+',save_data&user_id=eq.'+encodeURIComponent(token.user.id),null,token.access_token);
   if(!Array.isArray(rows)||rows.length>1)throw Error('Không đọc được bản lưu.');
   const row=rows[0],choice=row?decode(JSON.stringify(row.save_data)):null;
   if(row&&(choice.mode!=='normal'||row.save_data.character.testServer||!Number.isSafeInteger(row.revision)||row.revision<1))throw Error('Bản lưu tài khoản không hợp lệ.');

   // Existing servers may still be waiting for the optional Developer migration.
   try{await refreshBalance();}catch(e){if(e.code!=='PGRST202'||B.latest.revision)throw e;}
   const match=choice?.character.ranked?.current;
   const snapshot=match?.status==='active'?await balanceAt(match.balanceRevision??0):null;
   session=token;revision=row?.revision||0;
   remember(email,choice?.character);
   $('#cloud-email').textContent=email;
   status(row?'Đã tải nhân vật':'Chưa tạo nhân vật');
   if(choice?.character.level>=30)await arena().catch(()=>{});
   if(snapshot)B.pin(snapshot);
   onLogin(choice);
   dialog.close();if(!row)onCreate();
  }catch(e){
   if(candidate&&!session){
    if(claimed)await lease('leave',candidate).catch(()=>{});
    api('/auth/v1/logout?scope=local',{},candidate.access_token).catch(()=>{});
   }
   if(mode==='reset'&&[401,403].includes(e.status)){
    auth('recover');message.textContent='Phiên khôi phục đã hết hạn. Hãy yêu cầu mã mới.';
   }else{
    message.textContent=e.message;
    if(mode==='verify'){otp.value='';otp.focus();}
    if(mode==='reset'||mode==='signup'||mode==='login'){clearSecrets();password.focus();}
   }
  }finally{lock(false);}
 };
 if(/^#(?:access_token|error)=/.test(location.hash)){
  const failed=location.hash.startsWith('#error=');
  history.replaceState(null,'',location.pathname+location.search);
  auth('login');message.textContent=failed?'Liên kết không còn hợp lệ.':'Email đã xác nhận. Hãy đăng nhập để tiếp tục.';
 }
 return {get active(){return !!session;},get season(){return season;},arena,social,party,prize,redeem,rename,render,save,flush,syncTime,saveBalance,devLogin,devLogout,devAudit,devGiftcodes,refreshBalance,checkBalance};
};
