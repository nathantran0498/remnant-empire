(function(root){
'use strict';
const clock=root.RemnantClock,E=root.RemnantEconomy,art=root.RemnantItemArt;
const items={
 shard:['Lệnh Bài Hiệu Triệu - Toái Phiến','Đổi 20 mảnh lấy 1 Lệnh Bài Hiệu Triệu tại Anderson hoặc Dân quân Petersen.'],
 reset:['Đá Tẩy Tuỷ','Hoàn lại toàn bộ điểm kỹ năng của nhân vật và gỡ kỹ năng khỏi ô chiến đấu.'],
 rename:['Thẻ Đổi Tên','Đổi tên nhân vật và nhận mã # mới.'],
 gift:['Lễ Bao Điểm Danh','Nhận ngẫu nhiên Relz, Cuộn XP Lv1–2, Rương Thần Khí, trang bị Uncommon–Rare, Đá Hồi Thành hoặc thuốc.'],
 chest:['Rương Thần Khí','Nhận ngẫu nhiên Lệnh Bài Cổ Mộ, Ngân Thuỷ Lệnh Bài, Cuộn XP Lv3–4, Relz, nguyên liệu cấp 4, Toái Phiến, Đá Tẩy Tuỷ hoặc Thẻ Đổi Tên.'],
 coins:['Relz']
};
function icon(id){
 const i=Object.keys(items).indexOf(id);
 return '<span class="gift-icon" style="background-position:'+i%3*50+'% '+Math.floor(i/3)*100+'%"></span>';
}
function amount(p,id){return Math.max(0,Math.floor(Number(p.gifts?.[id])||0));}
function add(p,id,n){p.gifts??={};p.gifts[id]=amount(p,id)+n;}
function entries(p){
 return Object.keys(items).filter(id=>id!=='coins'&&amount(p,id)).map(id=>{
  const [name,desc]=items[id];
  return {key:'gift:'+id,id,kind:'consumable',gift:true,name,count:amount(p,id),price:0,icon:icon(id),
   html:'<div class="item-details"><b>'+name+'</b><p>'+desc+'</p></div>'};
 });
}
function exchange(p){
 if(amount(p,'shard')<20||p.companionTokens>=1e9)return false;
 add(p,'shard',-20);p.companionTokens=(p.companionTokens||0)+1;return true;
}
function exchangeUI(body,p,back,save){
 body.innerHTML='<h2>Trao đổi</h2><div class="ci-today"><div class="ci-art">'+icon('shard')+'</div><div>'+items.shard[0]+'<br><b>'+amount(p,'shard')+' / 20</b></div></div><p>Nhận 1 Lệnh Bài Hiệu Triệu · Đang có '+(p.companionTokens||0)+'</p><div class="harrington-options"><button class="primary">Đổi 1 lệnh bài</button><button>Quay lại</button></div>';
 const [trade,exit]=body.querySelectorAll('button');
 trade.disabled=amount(p,'shard')<20||p.companionTokens>=1e9;
 trade.onclick=()=>{if(exchange(p)){save();exchangeUI(body,p,back,save);}};
 exit.onclick=back;
}
function openLimit(p,id){
 if(id!=='gift'&&id!=='chest')return 0;
 const count=amount(p,id);
 return count<10?Math.min(count,1):Math.min(count,50);
}
function rollPrize(p,id,random=Math.random){
 if(!['gift','chest'].includes(id)||!amount(p,id))return '';
 const W=root.RemnantWorld,roll=(a,b)=>root.RemnantRules.rollInt(a,b,random),pick=a=>a[roll(0,a.length-1)];
 const weights=id==='gift'?{coins:25,scroll:25,chest:3,gear:12,recall:15,potion:20}:
  {tomb:15,silver:15,scroll3:12,scroll4:8,coins:15,material:12,shard:15,reset:5,rename:3};
 let ticket=roll(1,100);
 const type=Object.keys(weights).find(k=>(ticket-=weights[k])<=0);
 if(type==='coins')return {kind:'coins',amount:id==='gift'?roll(500,1000):roll(2000,5000)};
 if(type==='gear'){
  const pool=t=>E.equipmentDropPool(p.level,t).filter(i=>i.classes.includes(p.classId));
  const tier=roll(1,4)===1?'Rare':'Uncommon',a=pool(tier);
  const i=pick(a.length?a:pool(tier==='Rare'?'Uncommon':'Rare'));
  return {kind:'gear',id:i?.id,amount:1};
 }
 if(type==='recall')return {kind:'recall',amount:roll(1,3)};
 if(type==='potion'){
  const list=Object.values(E.ITEMS).filter(i=>!i.food&&(i.requiredLevel||1)<=p.level);
  const tier=Math.max(...list.map(i=>i.requiredLevel||1)),i=pick(list.filter(i=>(i.requiredLevel||1)===tier));
  return {kind:'item',id:i.id,amount:roll(1,3)};
 }
 if(type.startsWith('scroll')){
  const key='knowledge-scroll-'+(type==='scroll'?roll(1,2):type.slice(-1));
  return {kind:'scroll',id:key,amount:roll(1,id==='gift'?3:2)};
 }
 if(['material','tomb','silver'].includes(type)){
  const key=type==='material'?pick(Object.keys(W.MATERIALS).filter(k=>W.MATERIALS[k].tier===4)):
   type==='tomb'?W.TOMB_TOKEN:W.NIGHTMOON_TOKEN;
  return {kind:'material',id:key,amount:roll(1,3)};
 }
 return {kind:'gifts',id:type,amount:type==='shard'?roll(1,3):1};
}
function prizeInfo(p,kind,id){
 switch(kind){
  case 'coins':return {name:'Relz',owned:p.relz};
  case 'recall':return {name:E.RECALL_ITEM.name,owned:p.recallStones};
  case 'gifts':return {name:['chest','shard','reset','rename'].includes(id)&&items[id][0],owned:amount(p,id)};
  case 'item':return {name:E.ITEMS[id]?.name,owned:p.consumables[id]};
  case 'material':return {name:root.RemnantWorld.MATERIALS[id]?.name,owned:p.world.materials[id]};
  case 'scroll':return {name:E.KNOWLEDGE_SCROLLS[id]?.name,owned:p.knowledgeScrolls?.[id]};
  case 'gear':{
   const gear=root.RemnantProgression.standardItems().find(i=>i.id===id);
   return gear&&{gear,name:gear.name+' · Lv.'+gear.requiredLevel+' · '+gear.rarity};
  }
 }
}
// Check the entire receipt before deducting boxes or granting any of its contents.
function applyPrizes(p,box,quantity,prizes){
 if(!Array.isArray(prizes)||!quantity||prizes.length!==quantity||quantity>openLimit(p,box))return;
 const rows=new Map();
 for(const prize of prizes){
  if(!Number.isSafeInteger(prize?.amount)||prize.amount<1)return;
  const {kind,id,amount:n}=prize,key=kind+':'+(id||'');
  if((kind==='coins'||kind==='recall')&&id!=null||kind==='gear'&&n!==1)return;
  const row=rows.get(key)||{kind,id,amount:0,...prizeInfo(p,kind,id)};
  if(!row.name)return;
  row.amount+=n;
  if((row.owned||0)+row.amount>(kind==='coins'?E.MAX_RELZ:E.MAX_COUNT))return;
  rows.set(key,row);
 }
 const drops=[];
 let coins=0;
 for(const {kind,id,amount:n} of rows.values()){
  if(kind==='gifts')add(p,id,n);
  else if(kind==='recall')p.recallStones=(p.recallStones||0)+n;
  else if(kind==='coins')coins=n;
  else drops.push({kind,id,amount:n});
 }
 E.grantLoot(p,drops,coins);
 add(p,box,-quantity);
 return [...rows.values()];
}
function chooseQuantity(p,id,submit){
 const max=openLimit(p,id);
 if(max<2)return;
 const dialog=root.RemnantUI.inspectPanel('Mở nhiều',`<form class="gift-quantity">
  <div class="gift-source">${icon(id)}<div><strong>${items[id][0]}</strong><p>Đang có ${E.format(amount(p,id))} · Tối đa 50 mỗi lần</p></div></div>
  <div class="gift-counter"><button type="button" aria-label="Giảm">−</button>
   <input aria-label="Số lượng" inputmode="numeric" type="number" required min="1" max="${max}" value="${max}">
   <button type="button" aria-label="Tăng">+</button><button type="button">Tối đa</button></div>
  <button class="primary" type="submit"></button></form>`);
 dialog.classList.add('gift-popup');
 dialog.onkeydown=e=>e.stopPropagation();
 const form=dialog.querySelector('form'),input=form.querySelector('input');
 const [minus,plus,all,ok]=form.querySelectorAll('button');
 function update(){
  const n=input.valueAsNumber;
  minus.disabled=n<=1;plus.disabled=all.disabled=n>=max;
  ok.disabled=!input.validity.valid;
  ok.textContent=ok.disabled?'Nhập từ 1 đến '+max:'Mở '+n;
 }
 minus.onclick=()=>{input.stepDown();update();};
 plus.onclick=()=>{input.stepUp();update();};
 all.onclick=()=>{input.value=max;update();};
 form.onsubmit=e=>{
  e.preventDefault();
  if(!dialog.open||!input.validity.valid)return;
  dialog.close();submit(input.valueAsNumber);
 };
 input.oninput=update;update();
}
function showPrizes(box,quantity,rows){
 const list=rows.map(({kind,id,gear,name,amount:n})=>{
  const image=kind==='coins'?icon('coins'):kind==='gifts'?icon(id):gear?art.gear(gear):
   kind==='material'?art.material(id):art.consumable(kind==='recall'?E.RECALL_ITEM.id:id);
  return `<li><span>${image}</span>${root.RemnantRules.escapeHTML(name)}<b>×${E.format(n)}</b></li>`;
 }).join('');
 const dialog=root.RemnantUI.inspectPanel('Quà đã nhận',`<div class="gift-source">${icon(box)}<strong>${items[box][0]} ×${quantity}</strong><small>${rows.length} loại</small></div>
  <ul class="gift-receipt">${list}</ul><button class="primary">Xong</button>`);
 dialog.classList.add('gift-popup');
 dialog.onkeydown=e=>e.stopPropagation();
 dialog.querySelector('.primary').onclick=()=>dialog.close();
}
function monthInfo(p,day){
 const month=day.slice(0,7),year=Number(day.slice(0,4)),m=Number(day.slice(5,7));
 const length=new Date(Date.UTC(year,m,0)).getUTCDate(),today=Number(day.slice(-2));
 const record=p.checkIn;
 const days=record?.month===month&&Array.isArray(record.days)?
  [...new Set(record.days.filter(n=>Number.isInteger(n)&&n>=1&&n<=length))]:[];
 const milestones=[
  {at:3,tier:3,count:2},{at:7,coins:5000},
  {at:14,chest:true},{at:21,coins:1000,tier:4,count:2},
  {at:Math.min(30,length),coins:1500,token:1}
 ];
 return {month,year,m,length,today,days,milestones,first:(new Date(Date.UTC(year,m-1,1)).getUTCDay()+6)%7};
}
function claim(p,day){
 const {month,today,days,milestones}=monthInfo(p,day);
 if(p.testServer||days.includes(today)||p.checkIn?.month>month)return false;
 days.push(today);
 const bonus=milestones.find(r=>r.at===days.length);
 // The date and loot travel together in one revision of the cloud save.
 E.normalize(p);
 if(bonus?.coins)root.RemnantSFX?.cue('coins');
 p.relz=Math.min(E.MAX_RELZ,p.relz+(bonus?.coins||0));
 add(p,'gift',1);
 if(bonus?.chest)add(p,'chest',1);
 if(bonus?.tier)E.addScrolls(p,'knowledge-scroll-'+bonus.tier,bonus.count);
 if(bonus?.token)p.companionTokens=Math.min(1e9,p.companionTokens+bonus.token);
 p.checkIn={month,days};
 return true;
}
const seal=`<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="32" cy="32" r="29"/><path d="M32 5 39 24 58 32 39 39 32 59 25 39 6 32 25 24Z"/><path d="M15 15 32 21 49 15 43 32 49 49 32 43 15 49 21 32Z"/><path d="M32 21 40 32 32 43 24 32Z" fill="currentColor"/></svg>`;
const prize=r=>r.chest?items.chest[0]:!r.tier&&!r.token?E.format(r.coins)+' Relz':r.token?'Lệnh Bài Hiệu Triệu':`Cuộn Sách Tri Thức Lv.${r.tier} ×${r.count}`;
function attendancePanel({m,length,first,today,days,milestones}){
 const count=days.length;
 const next=milestones.find(r=>r.at>count),bonus=milestones.find(r=>r.at===count);
 const checked=days.includes(today),extra=bonus?' · '+prize(bonus)+(bonus.coins&&(bonus.token||bonus.tier)?' · '+E.format(bonus.coins)+' Relz':''):'';
 const cells=Array.from({length},(_,i)=>{
  const n=i+1,done=days.includes(n),state=done?'done':n<today?'miss':'';
  return `<span class="${state}" ${n===today?'aria-current="date"':''} aria-label="Ngày ${n}${done?', đã nhận':n<today?', bỏ lỡ':''}">${n}${done?'<i>✓</i>':''}</span>`;
 }).join('');
 const rows=milestones.map(r=>`<li class="${r.at<=count?'earned':r===next?'next':''}">
  <b>${r.at}<small>ngày</small></b>
  <div class="ci-art">${r.chest?icon('chest'):!r.tier&&!r.token?icon('coins'):art.consumable(r.token?E.COMPANION_TOKEN.id:'knowledge-scroll-'+r.tier)}</div>
  <div>${prize(r)}${r.coins&&(r.tier||r.token)?'<small>+'+E.format(r.coins)+' Relz</small>':''}</div>
  <span>${r.at<=count?'✓ Đã nhận':r===next?'Còn '+(r.at-count)+' ngày':'◇'}</span></li>`).join('');
 return `<section class="ci-today"><div class="ci-art">${icon('gift')}</div>
 <div><strong>${checked?'Đã nhận quà hôm nay':'Quà hôm nay'}</strong>
 <div>Lễ Bao Điểm Danh ×1${checked?extra:''}</div></div></section>
 <div class="ci-columns"><section><h3>Lịch tháng ${m}<b>${count} / ${length} ngày</b></h3>
 <div class="ci-grid">${['T2','T3','T4','T5','T6','T7','CN'].map(d=>'<b>'+d+'</b>').join('')}${first?'<i style="grid-column:span '+first+'"></i>':''}${cells}</div>
 <p>Tích luỹ theo tháng, không cần liên tiếp.<br>Ngày mới bắt đầu lúc 00:00 (giờ Việt Nam).</p></section>
 <section><h3>Thưởng tích luỹ</h3><ol>${rows}</ol></section></div>
 <footer><span>${next?'Còn '+(next.at-count)+' ngày đến mốc '+next.at+' ngày.':'Đã nhận đủ quà tích luỹ tháng này.'}</span><button class="primary">Tiếp tục</button></footer>`;
}
const giftSymbol='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11v10h16V11M2 7h20v4H2zM12 7v14M12 7C3 8 4 2 7 2c2 0 4 2 5 5Zm0 0c9 1 8-5 5-5-2 0-4 2-5 5Z"/></svg>';
function codeItem(p,id){
 if(id==='relz')return [p,'Relz',icon('coins')];
 if(id==='companionTokens')return [p,E.COMPANION_TOKEN.name,art.consumable(E.COMPANION_TOKEN.id)];
 if(Object.hasOwn(items,id)&&id!=='coins')return [p.gifts??={},items[id][0],icon(id)];
 if(Object.hasOwn(E.KNOWLEDGE_SCROLLS,id))return [p.knowledgeScrolls??={},E.KNOWLEDGE_SCROLLS[id].name,art.consumable(id)];
 if(root.RemnantWorld.MATERIALS[id]?.tier){
  p.world??={};return [p.world.materials??={},root.RemnantWorld.MATERIALS[id].name,art.material(id)];
 }
 throw Error('Cần cập nhật game để xem phần thưởng.');
}
function creditCode(p,rewards){
 for(const [id,n] of Object.entries(rewards)){
  if(!Number.isSafeInteger(n)||n<1)throw Error('Không xác nhận được số lượng quà.');
  const [inventory]=codeItem(p,id);
  inventory[id]=(inventory[id]||0)+n;
 }
 return p;
}
function giftPanel(){
 return '<div class="gc-poster"><div class="gc-art" role="img" aria-label="Fighter và Warlock tựa lưng giữa thành Solgaard"></div>'+
  '<img class="gc-logo" src="assets/remnant-logo.png" alt="Remnant of the Empire">'+
  '<div class="gc-caption"><div class="gc-ornament" aria-hidden="true">✦</div><h3>Giftcode</h3>'+
  '<p>Nhập mã để nhận quà vào túi đồ.</p></div>'+
  '<form class="gc-form" autocomplete="off"><div class="gc-field">'+giftSymbol+
  '<input type="text" name="code" aria-label="Nhập Giftcode" aria-describedby="gc-status" placeholder="Nhập Giftcode" maxlength="50" autocapitalize="characters" spellcheck="false" enterkeyhint="go"></div>'+
  '<button class="primary" type="submit">Xác nhận</button></form>'+
  '<div id="gc-status" role="status" aria-live="polite">Số lượt và thời gian nhận tùy theo từng mã.</div></div>';
}
const messages={
 invalid:'Mã không hợp lệ hoặc đã bị thu hồi.',early:'Mã chưa đến thời gian sử dụng.',expired:'Mã đã hết hạn.',
 used:'Bạn đã nhận đủ số lượt của mã này.',exhausted:'Mã đã hết lượt sử dụng.',slow:'Bạn đã thử quá nhiều lần. Hãy đợi một phút.',
 capacity:'Túi đồ hoặc số dư đã đạt giới hạn. Bạn vẫn còn lượt nhận.',battle:'Hãy kết thúc trận đấu rồi nhận quà.',
 stale:'Dữ liệu đã thay đổi. Hãy đăng nhập lại để đồng bộ.'
};
function bindGift(dialog,p,redeem){
 const form=dialog.querySelector('.gc-form'),input=form.elements.code,button=form.querySelector('button');
 const status=dialog.querySelector('#gc-status'),note=status.textContent;
 function inform(text,type='error'){status.dataset.state=type;status.textContent=text;}
 input.oninput=()=>inform(note,'');
 form.onsubmit=async event=>{
  event.preventDefault();
  if(button.disabled)return;
  const code=input.value.trim().toUpperCase();
  if(!/^[A-Z0-9_-]{4,48}$/.test(code)){
   inform('Nhập 4–48 ký tự gồm chữ A–Z, số, dấu gạch ngang hoặc gạch dưới.');input.focus();return;
  }
  button.disabled=input.disabled=true;button.textContent='Đang kiểm tra…';inform('Đang xác nhận với máy chủ.','');
  try{
   const r=await redeem(code);
   if(r.error){
    if(r.error==='cooldown'){
     const when=new Date(clock.now()+r.seconds*1000);
     inform('Có thể nhận lại lúc '+when.toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh'})+' (giờ Việt Nam).');
    }else if(r.error==='level')inform('Mã dành cho nhân vật cấp '+r.min+'–'+r.max+'.');
    else if(r.error==='class')inform('Mã chỉ áp dụng cho '+r.classId+'.');
    else inform(messages[r.error]||'Không thể nhận quà. Vui lòng thử lại.');
    return;
   }
   input.value='';
   inform('Đã nhận quà vào túi đồ','success');
   const list=document.createElement('div');list.className='gc-rewards';
   for(const [id,n] of Object.entries(r.rewards)){
    const [,name,artwork]=codeItem(p,id),item=document.createElement('span');
    item.innerHTML='<i class="ci-art">'+artwork+'</i>';
    item.append(name+' ×'+E.format(n));list.append(item);
   }
   status.append(list);root.RemnantSFX?.cue('questDone');
  }catch(e){inform(e.message||'Chưa nhận được quà. Vui lòng thử lại.');}
  finally{button.disabled=input.disabled=false;button.textContent='Xác nhận';}
 };
}
function markup(p,day){
 const info=monthInfo(p,day),month=String(info.m).padStart(2,'0');
 const events=[{
  id:'attendance',title:`Điểm Danh Tháng ${month}/${info.year}`,
  period:`01/${month} – ${info.length}/${month}/${info.year}`,
  content:attendancePanel(info)
 },{id:'giftcode',title:'Giftcode',content:giftPanel()}];
 return `<header>${seal}<h2 id="ci-title">Sự Kiện</h2><button aria-label="Đóng" value="close">×</button></header>
 <div class="event-layout">
  <div role="tablist" aria-label="Sự kiện đang diễn ra" aria-orientation="vertical" class="event-tabs">
   <small>ĐANG DIỄN RA</small>
   ${events.map((e,i)=>`<button type="button" role="tab" id="tab-${e.id}" aria-controls="event-${e.id}" aria-selected="${i===0}" tabindex="${i?-1:0}">
    ${e.id==='giftcode'?giftSymbol:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M8 15l3 3 5-5"/></svg>'}
    <span>${e.title}</span></button>`).join('')}
  </div>
  ${events.map((e,i)=>`<section role="tabpanel" class="event-detail" id="event-${e.id}" aria-labelledby="tab-${e.id}" ${i?'hidden':''}>
   ${e.period?`<div class="event-title"><strong>${e.title}</strong><span>${e.period}</span></div>`:''}${e.content}</section>`).join('')}
 </div>`;
}
function create({cloud,current,blocked,refresh}){
 const panel=document.querySelector('#sync-panel');
 if(!panel||!cloud)return;
 panel.insertAdjacentHTML('beforeend','<button id="ci-open" type="button" aria-haspopup="dialog">'+seal+'Sự Kiện</button>');
 const opener=panel.querySelector('#ci-open'),dialog=document.createElement('dialog');
 dialog.id='checkin';dialog.setAttribute('aria-labelledby','ci-title');document.body.append(dialog);
 dialog.addEventListener('keydown',e=>e.stopPropagation());
 let running=false,redeeming=false,pending='',retry=0,manual=false;
 dialog.addEventListener('cancel',e=>{if(redeeming)e.preventDefault();});
 function show(p,day){
  dialog.innerHTML='<div class="event-shell">'+markup(p,day)+'</div>';
  const closers=dialog.querySelectorAll('header button,footer button');
  for(const button of closers)button.onclick=()=>dialog.close();
  bindGift(dialog,p,async code=>{
   if(redeeming||running||p!==current()||blocked()||!cloud.active||p.testServer)throw Error('Vui lòng đợi đồng bộ nhân vật.');
   redeeming=true;
   for(const button of [...closers,...tabs])button.disabled=true;
   try{
    const result=await cloud.redeem(p,code);
    if(!result.error&&current()===p)refresh(p);
    return result;
   }finally{
    redeeming=false;
    for(const button of [...closers,...tabs])button.disabled=false;
   }
  });
  const tabs=[...dialog.querySelectorAll('[role=tab]')];
  function select(active){
   for(const tab of tabs){
    tab.setAttribute('aria-selected',String(tab===active));
    tab.tabIndex=tab===active?0:-1;
    dialog.querySelector('#'+tab.getAttribute('aria-controls')).hidden=tab!==active;
   }
   active.focus({preventScroll:true});dialog.scrollTop=0;
  }
  tabs.forEach((tab,i)=>{
   tab.onclick=()=>select(tab);
   tab.onkeydown=e=>{
    const index={ArrowDown:i+1,ArrowUp:i-1,Home:0,End:tabs.length-1}[e.key];
    if(index===undefined)return;
    e.preventDefault();select(tabs[(index+tabs.length)%tabs.length]);
   };
  });
  if(!dialog.open)dialog.showModal();
  dialog.querySelector('.primary').focus({preventScroll:true});dialog.scrollTop=0;
 }
 async function check(){
  const p=current();
  if(!p||!cloud.active||p.testServer||p.opening?.completed===false||blocked()){
   if(dialog.open)dialog.close();
   manual=false;return;
  }
  if(running||redeeming||!clock.synced||performance.now()<retry)return;
  const day=clock.day(),{days,today}=monthInfo(p,day);
  const due=!days.includes(today);
  // Keep the daily reward on its server date. Only the automatic popup waits
  // for the guide, including when the player resumes on another device.
  if(!due&&p.opening?.guide?.checkInDay===day)pending=day;
  if(!due&&!manual&&(!pending||p.opening?.guide))return;
  running=true;
  try{
   if(due){
    await cloud.syncTime();
    if(current()!==p||blocked()||!cloud.active||clock.day()!==day)return;
    if(claim(p,day)){
     pending=day;
     if(p.opening?.guide)p.opening.guide.checkInDay=day;
     cloud.save(p);
     refresh(p);
    }
   }
   if(pending&&!await cloud.flush()){retry=performance.now()+15000;return;}
   if(current()!==p||blocked()||day!==clock.day()||!cloud.active)return;
   if(document.querySelector('dialog[open]:not(#checkin)'))return;
   if(p.opening?.guide&&!manual)return;
   if(pending===day||manual){
    show(p,day);
    if(p.opening?.guide?.checkInDay===day){
     delete p.opening.guide.checkInDay;
     cloud.save(p);
    }
   }
   pending='';manual=false;
  }catch{retry=performance.now()+15000;}
  finally{running=false;}
 }
 opener.onclick=()=>{manual=true;retry=0;check();};
 setInterval(check,1000);
 document.addEventListener('visibilitychange',check);
 window.addEventListener('online',()=>{retry=0;check();});
 return {check,close:()=>dialog.close()};
}
root.RemnantCheckIn={codeItem,creditCode,entries,amount,add,openLimit,rollPrize,applyPrizes,chooseQuantity,showPrizes,exchange,exchangeUI,create,monthInfo,claim,markup};
})(globalThis);
