(function(root){
'use strict';
const R=root.RemnantRules,P=root.RemnantProgression,$=s=>document.querySelector(s),esc=v=>R.escapeHTML(String(v));
const valid=/^[\p{L}\p{N}][\p{L}\p{N}\p{M} _'-]{1,23}#[0-9]{4}$/u;
const label=h=>esc(h.slice(0,-5))+'<span class="friend-tag">'+esc(h.slice(-5))+'</span>';
function avatar(row){
 return `<span class="friend-avatar">${root.RemnantActors.combatPortrait({classId:row.classId,gender:row.gender})}${row.state==='friend'?`<i class="${row.online?'present':''}" title="${row.online?'Online':'Offline'}"></i>`:''}</span>`;
}
function rankInfo(row){
 if(!row?.placed)return '<b>Chưa phân hạng</b>';
 const K=root.RemnantRanked,rank=K.rankAt(row.rating);
 const position=root.RemnantAchievements.finalPosition(row);
 return `<div class="friend-rank">${K.crest(rank)}<b>${rank.label}</b><span>${root.RemnantEconomy.format(row.rating)} điểm</span><strong>#${position}</strong></div>`;
}
function titleHTML(row){
 const name=root.RemnantAchievements.title(row.titleId);
 return name?'<span class="friend-honor">'+esc(name)+'</span>':'';
}
function profileHTML(row){
 const equipment=Object.fromEntries(P.SLOTS.map(s=>[s.id,row.equipment?.[s.id]]).filter(([,id])=>typeof id==='string'&&id.startsWith('gear-')&&id.length<200));
 const p=P.normalizeProgress({name:row.handle.slice(0,-5),version:10,inventoryVersion:1,classId:row.classId,level:row.level,ranks:row.ranks,equipment,gearCounts:Object.fromEntries(Object.values(equipment).map(id=>[id,1]))});
 const stats=P.characterStats(p),gear=P.equippedItems(p);
 return `<div class="friend-columns"><div><h3>Chỉ số nhân vật</h3><div class="friend-stats">${[...R.STAT_SCHEMA,...R.GEAR_STATS].map(([id,name])=>`<div>${name}<b>${P.formatStat(id,stats[id])}</b></div>`).join('')}</div></div>
 <div><h3>Trang bị hiện tại</h3>${P.SLOTS.map(slot=>{
  const item=gear.find(g=>g.slot===slot.id);
  if(!item)return `<div class="friend-slot"><i>◇</i>${slot.name} · Trống</div>`;
  return `<button class="friend-slot" data-gear-details="${esc(root.RemnantEconomy.gearHTML(item))}">${root.RemnantItemArt.gear(item)}<div><b style="color:${P.RARITIES.find(r=>r.id===item.rarity).color}">${esc(item.name)}</b><small>${slot.name} · Lv.${item.requiredLevel} · ${item.rarity}</small></div><span aria-hidden="true">›</span></button>`;
 }).join('')}</div></div>`;
}
function create({cloud,profile,notify}){
 const nav=$('.nav-pages [data-view="friends"]'),ribbon=$('#friend-ribbon');
 $('#battle-view').insertAdjacentHTML('beforebegin',`<section id="friends-view" class="workspace-view" hidden>
 <header><div><span class="eyebrow">HÀNH TRÌNH / KẾT NỐI</span><h1>Bạn bè</h1></div><button class="primary" id="friend-add">＋ Thêm bạn</button></header>
 <div id="friend-me"></div><div id="friend-tabs"></div><div id="friend-message" role="status"></div><div id="friend-list"></div></section>`);
 document.body.insertAdjacentHTML('beforeend','<dialog id="friend-dialog" aria-labelledby="friend-title"></dialog>');
 const dialog=$('#friend-dialog'),message=$('#friend-message');
 let data=null,tab='friend',timer=null,active=false,waiting=false,issue='',opened=null;
 const tag=()=>cloud?.active&&data?data.handle.slice(-5):'';
 const subset=state=>data?.people.filter(r=>r.state===state)||[];
 const person=h=>data?.people.find(r=>r.handle===h);
 const job=(action,r,text)=>`<button type="button" data-social="${action}" data-handle="${esc(r.handle)}" ${waiting?'disabled':''}>${text}</button>`;
 function draw(){
  const received=subset('received').length;
  ribbon.hidden=!received;ribbon.textContent=received;
  nav.setAttribute('aria-label',received?'Bạn Bè · '+received+' lời mời':'Bạn Bè');
  if(!active)return;
  const friends=subset('friend').sort((a,b)=>Number(b.online)-Number(a.online)||a.handle.localeCompare(b.handle,'vi'));
  const online=friends.filter(r=>r.online).length;
  $('#friend-add').hidden=!data;
  $('#friend-me').innerHTML=data?`<div><small>Mã kết bạn của bạn</small><div>${titleHTML({titleId:profile()?.achievements?.title})}<b>${label(data.handle)}</b></div><button id="copy-handle">Sao chép</button></div><span><i></i>${online} / ${friends.length} đang online · ${friends.length}/30 bạn</span>`:'';
  $('#friend-me').hidden=!data;
  $('#friend-tabs').innerHTML=data?Object.entries({friend:'Bạn bè',received:'Lời mời',sent:'Đã gửi'}).map(([id,title])=>`<button data-tab="${id}" aria-pressed="${id===tab}">${title} <b>${subset(id).length}</b></button>`).join(''):'';
  message.textContent=cloud?.active?(issue||(!data?'Đang tải danh sách…':'')):'Đăng nhập bằng email để kết bạn và xem hồ sơ người chơi.';
  if(issue&&cloud?.active)message.insertAdjacentHTML('beforeend',' <button id="friends-retry">Thử lại</button>');
  const rows=tab==='friend'?friends:subset(tab);
  $('#friend-list').innerHTML=rows.map(r=>`<article>${avatar(r)}<div class="friend-id">${titleHTML(r)}<b>${label(r.handle)}</b><small>${esc(r.classId)} · Lv.${Number(r.level)}${r.state==='friend'?' · '+(r.online?'Online':'Offline'):r.state==='received'?' · Muốn kết bạn':' · Đang chờ'}</small></div>
  <div class="friend-actions">${tab==='friend'?job('profile',r,'Xem hồ sơ'):tab==='received'?job('accept',r,'Chấp nhận')+job('decline',r,'Từ chối'):job('cancel',r,'Thu hồi')}</div></article>`).join('')||(data?`<div class="friends-empty">${{friend:'Chưa có bạn bè. Chọn Thêm bạn để gửi lời mời.',received:'Không có lời mời mới.',sent:'Không có lời mời đang chờ.'}[tab]}</div>`:'');
 }
 function popup(content){
  dialog.innerHTML='<button data-close aria-label="Đóng" class="friend-close">×</button>'+content;
  if(!dialog.open)dialog.showModal();
 }
 function details(row){
  opened=row;
  const current=row.history.find(h=>h.number===row.season);
  popup(`<header>${avatar({...row,...person(row.handle)})}<div>${titleHTML(row)}<h2 id="friend-title">${label(row.handle)}</h2><small>${esc(row.classId)} · Lv.${Number(row.level)}</small></div></header>
   <div class="friend-standing"><small>ĐẤU TRƯỜNG · MÙA ${Number(row.season)}</small>${rankInfo(current)}</div>
   <div class="friend-switch"><button aria-pressed="true" data-section="stats">Hồ sơ</button><button aria-pressed="false" data-section="history">Lịch sử xếp hạng</button></div>
   <section data-pane="stats">${profileHTML(row)}</section>
   <section data-pane="history" hidden>${row.history.map(h=>`<div class="friend-season"><b>Mùa ${Number(h.number)}</b>${rankInfo(h)}<small>Thắng ${Number(h.wins)} / ${Number(h.games)} trận · ${h.games?(100*h.wins/h.games).toLocaleString('vi-VN',{maximumFractionDigits:1}):0}%</small></div>`).join('')||'<p>Chưa có trận xếp hạng.</p>'}</section>
   <footer><button id="friend-remove">Hủy kết bạn</button></footer>`);
 }
 let polling;
 function request(action='list',target=''){
  if(action!=='list')return polling?polling.then(()=>send(action,target)):send(action,target);
  if(!polling)polling=send(action,target).finally(()=>{polling=null;});
  return polling;
 }
 async function send(action,target){
  if(!cloud?.active||waiting)return;
  waiting=true;
  const form=dialog.querySelector('form');
  if(form)form.querySelector('button').disabled=true;
  try{
   const result=await cloud.social(action,target);
   const errors={limit:'Bạn hoặc đối phương đã có đủ 30 bạn bè.',self:'Bạn không thể tự kết bạn.',missing:'Không tìm thấy nhân vật. Kiểm tra lại tên và mã số.',duplicate:'Đã là bạn bè hoặc đã có lời mời đang chờ.',wait:'Vui lòng chờ 2 giây rồi thử lại.',private:'Chỉ bạn bè mới xem được hồ sơ.',changed:'Lời mời đã được xử lý.'};
   if(result.error)throw Error(errors[result.error]||'Không thể xử lý yêu cầu.');
   if(action==='profile'){
    if(active&&person(target)?.state==='friend'&&result.handle===target&&Object.hasOwn(R.CLASSES,result.classId))details(result);
    return;
   }
   if(!valid.test(result.handle)||!Array.isArray(result.people))throw Error('Chưa kết nối được dịch vụ bạn bè.');
   result.people=result.people.filter(r=>valid.test(r.handle)&&Object.hasOwn(R.CLASSES,r.classId));
   const old=data;
   data=result;issue='';
   if(action==='invite'){tab='sent';dialog.close();}
   if(action==='remove')dialog.close();
   if(opened&&person(opened.handle)?.state!=='friend')dialog.close();
   if(subset('received').some(r=>!old?.people.some(o=>o.handle===r.handle&&o.state==='received'))){
    root.RemnantSFX?.cue('friendPing');
    if(old)notify('Bạn có lời mời kết bạn mới.');
   }
   if(action!=='list')notify(({invite:'Đã gửi lời mời.',accept:'Đã trở thành bạn bè.',decline:'Đã từ chối lời mời.',cancel:'Đã thu hồi lời mời.',remove:'Đã hủy kết bạn.'})[action]);
   if(profile())$('#nav-name').textContent=profile().name+tag();
   const heading=$('#character-heading .friend-tag');if(heading)heading.textContent=tag();
   const home=$('.home-play-copy>span');if(home&&data)home.textContent=home.textContent.replace(/^.*? – /,()=>data.handle+' – ');
  }catch(e){
   const text=e.status?'Chưa kết nối được dịch vụ bạn bè.':e.message;
   if(form&&action==='invite')form.querySelector('p').textContent=text;
   else issue=text;
  }finally{waiting=false;if(form)form.querySelector('button').disabled=false;draw();}
 }
 function start(){
  if(!cloud?.active||timer)return;
  cloud.flush().then(ok=>{if(ok)request();else{issue='Chưa đồng bộ nhân vật.';draw();}});
  timer=root.setInterval(()=>{if(!document.hidden)request();},30000);
 }
 document.addEventListener('visibilitychange',()=>{if(timer&&!document.hidden)request();});
 $('#friends-view').addEventListener('click',async e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.tab){tab=b.dataset.tab;draw();}
  if(b.dataset.social)request(b.dataset.social,b.dataset.handle);
  if(b.id==='friends-retry')request();
  if(b.id==='copy-handle'){try{await navigator.clipboard.writeText(data.handle);notify('Đã sao chép mã kết bạn.');}catch{notify(data.handle);}}
  if(b.id==='friend-add'){
   popup(`<span class="eyebrow">KẾT NỐI</span><h2 id="friend-title">Thêm bạn</h2><form><label>Tên nhân vật và mã số<input required autofocus maxlength="29" placeholder="Ví dụ: Alaric#0427" autocomplete="off"></label><p role="status">Nhập đúng tên, dấu # và 4 chữ số.</p><button class="primary">Gửi lời mời</button></form>`);
   dialog.querySelector('form').onsubmit=event=>{event.preventDefault();const h=dialog.querySelector('input').value.trim().normalize('NFC');
    if(!valid.test(h)||h===data.handle){dialog.querySelector('p').textContent=h===data.handle?'Bạn không thể tự kết bạn.':'Mã không hợp lệ. Ví dụ Alaric#0427.';return;}
    request('invite',h);
   };
  }
 });
 const itemDialog=document.createElement('dialog');
 itemDialog.id='friend-gear';
 itemDialog.setAttribute('aria-label','Chi tiết trang bị');
 document.body.append(itemDialog);
 itemDialog.onclick=e=>{if(e.target.closest('button'))itemDialog.close();};
 dialog.onclose=()=>{itemDialog.close();opened=null;};
 dialog.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.gearDetails){
   itemDialog.innerHTML='<button aria-label="Đóng">×</button>'+b.dataset.gearDetails;
   itemDialog.showModal();
  }
  if(b.hasAttribute('data-close'))dialog.close();
  if(b.dataset.section){
   for(const btn of dialog.querySelectorAll('[data-section]'))btn.setAttribute('aria-pressed',btn===b);
   for(const pane of dialog.querySelectorAll('[data-pane]'))pane.hidden=pane.dataset.pane!==b.dataset.section;
  }
  if(b.id==='friend-remove'&&confirm('Hủy kết bạn với '+opened.handle+'?'))request('remove',opened.handle);
 };
 return {start,tag,renamed(handle){if(data)data.handle=handle;Promise.resolve(polling).then(()=>request());},navigate(next){active=next==='friends';if(active){draw();if(timer)request();}else if(dialog.open)dialog.close();}};
}
root.RemnantFriends={create,rankInfo};
})(globalThis);
