(function(root){
'use strict';
const $=s=>document.querySelector(s),esc=v=>root.RemnantRules.escapeHTML(String(v));
const errors={cooldown:'Boss chưa hồi sinh cho tất cả thành viên.',closed:'Orven chỉ xuất hiện từ 19:00 đến trước 07:00.',distance:'Trưởng nhóm cần đứng gần Boss.',device:'Cơ chế chưa sẵn sàng.',guard:'Hãy hạ nhóm bảo vệ trước.',card:'Cần 1 Thẻ nhân viên từ phòng Trung tâm.',chest:'Cần ở gần rương đã mở khóa và ngoài giao chiến.',busy:'Người chơi đang bận hoặc chưa vào bản đồ.',level:'Chưa đủ cấp hoặc đang ở trong phụ bản.',dungeon:'Phụ bản chưa được hỗ trợ.',ready:'Cần ít nhất hai người, tất cả online và sẵn sàng.',full:'Tổ đội đã đủ 5 người.',expired:'Lời mời đã hết hạn.',changed:'Trạng thái phòng đã thay đổi.',build:'Không đọc được thông tin nhân vật.'};
// Boss fights keep their authored levels and rewards. The extra guards are combat-only.
const scales={2:[1.7,1.9,1.1,1.05,1.1],3:[2.35,2.7,1.2,1.1,1.2],4:[3,3.5,1.3,1.15,1.3],5:[3.65,4.3,1.4,1.2,1.4]};
const extraGuards=n=>n>=5?2:n>=3?1:0;
function reinforce(zone,pack,n){
 const bossType=zone.dungeon?.boss||pack.members[0].type;
 const guards=pack.members.filter(m=>m.type!==bossType);
 if(!guards.length){
  const fallback=zone.encounters.find(e=>!e.miniboss&&e.members[0].type!==bossType)?.members[0].type;
  if(fallback)guards.push({type:fallback,level:pack.members[0].level});
 }
 const members=pack.members.slice();
 for(let i=0;guards.length&&i<extraGuards(n);i++)members.push({...guards[i%guards.length],reinforcement:true});
 return {...pack,members};
}
function bossEncounter(room){
 const W=root.RemnantWorld,z=W.ZONES[room.dungeon],pack=W.MINIBOSSES[z.id];
 const arenaId=pack.arenaId||root.RemnantArenas.chooseForZone(z.id,()=>((room.seed+room.fight)%100)/100);
 return {...reinforce(z,pack,room.size||room.members.length),party:true,zoneId:z.id,zoneName:z.name+' · Tổ đội',arenaId};
}
function scaleStats(stats,n,boss){
 const [hp,bossHP,attack,defense]=scales[n];
 stats.hp=stats.health=Math.round(stats.health*(boss?bossHP:hp));
 for(const key of ['armor','magicResist'])stats[key]*=defense;
 stats.resist=stats.magicResist;
 stats.damageScale=(stats.damageScale??1)*attack;
 // Keep standard boss HP so the party can beat the six-round revival window.
 if(boss&&(stats.foeType==='goldHorn'||stats.foeType==='silverHorn')){
  stats.damageScale*=1+.23*(n-1);
 }
 if(boss&&stats.foeType==='towerKeeper')stats.damageScale*=1+.12*(n-1);
 return stats;
}
function dungeonLevel(room){
 return room.level||Math.round(room.members.reduce((sum,m)=>sum+Number(m.team.level),0)/room.members.length);
}
function create(b){
 let picking=false,room=null,near=[],invites=[],jobs=Promise.resolve(),polling=false,acting=false,shown='',next=0,started=false,commands=[],offline=false;
 let failures=0,generation=0,forceSnapshot=false;
 function disconnected(){
  generation++;offline=true;forceSnapshot=true;
  if(room){bar.hidden=false;bar.textContent='Đang kết nối lại…';}
 }
 const dialog=document.createElement('dialog'),bar=document.createElement('button');
 dialog.id='party-lobby';bar.id='party-bar';bar.hidden=true;document.body.append(dialog,bar);
 const self=()=>room?.members.find(a=>a.self),running=()=>room&&room.phase!=='lobby';
 const button=(op,text,target='',disabled=false)=>`<button data-op="${op}" data-target="${esc(target)}" ${disabled?'disabled':''}>${text}</button>`;
 function open(){shown='';draw(true);if(!dialog.open)dialog.showModal();}
 function draw(force=false){
  const avatar=a=>root.RemnantActors.combatPortrait(a);
  const lead=room?.members[0],me=self(),invite=invites[0];
  const map=root.RemnantWorld.ZONES[room?.dungeon||invite?.dungeon],title=map?.name||'Cần cập nhật game',min=map?.minLevel||1;
  const boss=root.RemnantWorld.MINIBOSSES[map?.id],count=room?.members.length||invite?.size||1;
  const bossName=boss&&root.RemnantWorld.encounterLabel(boss).text;
  bar.hidden=!b.active()||(!room&&!invite);
  bar.textContent=offline?'Đang kết nối lại…':!room?'✉ Lời mời tổ đội':room.phase==='lobby'?'⚑ Tổ đội · '+room.members.length+'/5':room.phase==='battle'?(room.mine?'Lượt của bạn':room.members.find(m=>room.actor?.startsWith(room.members.indexOf(m)+':'))?.handle||'Giao chiến')+' · '+Math.max(0,room.seconds||0)+'s':'⚑ '+title+' · '+room.stage+'/'+room.total+' · '+(room.leader?'Trưởng nhóm':'Theo đội');
  if(boss&&room?.phase==='map')bar.textContent='⚑ Kết thúc · Rời đội';
  if(room?.phase==='battle'&&!room.actor)bar.textContent=room.loadingUntil?'Đang tải trận':'Đang giao chiến';
  if(room?.check&&!offline){
   const vote=room.check,ready=room.members.filter(m=>m.ready).length;
   const remaining=Math.max(0,Math.ceil((vote.until-room.now)/1000));
   bar.textContent='Sẵn sàng · '+ready+'/'+room.members.length+' · '+remaining+'s';
   const key=JSON.stringify([vote.id,room.members.map(m=>[m.online,m.ready])]);
   if(key!==shown){
    shown=key;
    const pack=b.encounter(vote.stage),expanded=dialog.querySelector('.party-opponents')?.open;
    dialog.innerHTML=`<header><div><small>${esc(title)} · LV.${room.level}</small><h2>${esc(pack.name)}</h2></div><strong class="party-countdown"></strong></header>
     <details class="party-opponents" ${expanded?'open':''}><summary>${pack.tower&&pack.tombStage===1?'5 đợt × ':''}${pack.members.length} đối thủ · ${pack.reward} XP${pack.tower?' · '+root.RemnantTower.coins(pack)+' Relz':''} · Xem chi tiết</summary>${pack.tower?'<p>'+esc(pack.hazard)+'</p>':''}<div class="encounter-members">${pack.html}</div></details>
     <div class="party-seats" style="--size:${room.members.length}">${room.members.map(card).join('')}</div>
     <p aria-live="polite"><b>${ready}/${room.members.length} sẵn sàng</b> · Một người từ chối hoặc hết giờ sẽ hủy lần giao chiến này.</p>
     <footer>${button('fight_no','Từ chối',vote.id)}${button('fight_yes',me.ready?'Đã sẵn sàng':'Sẵn sàng',vote.id,me.ready)}</footer>`;
   }
   dialog.querySelector('.party-countdown').textContent=remaining+' giây';
   if(!dialog.open)dialog.showModal();
   return;
  }
  if(!force&&!dialog.open)return;
  const friends=near.filter(a=>!room?.members.some(m=>m.handle===a.handle));
  const key=JSON.stringify([room?.id,room?.phase,room?.abandoned,picking,room?.members.map(m=>[m.ready,m.online,m.handle,m.team]),friends.map(f=>[f.handle,f.battle]),invite]);
  if(key===shown&&!force)return;shown=key;
  function card(m,i){
   if(!m)return '<article class="empty-seat"><strong>＋</strong>Vị trí trống</article>';
   const ready=m.ready&&(!running()||room.check),t=m.team,p=root.RemnantRanked.rivalFromSnapshot(m,1)?.profile;
   return `<article class="${ready?'is-ready':''}"><small>${!i?'♛ TRƯỞNG NHÓM':'THÀNH VIÊN'}${m.self?' · BẠN':''}</small><div class="party-face">${avatar(t)}</div><b>${esc(m.handle)}</b><span>${esc(t.classId)} · Lv.${Number(t.level)}</span><span>${esc(root.RemnantCompanions.CATALOG[t.companion?.id]?.name||'Không có Đồng hành')}</span><strong>${!m.online?'Mất kết nối':ready?'✓ Sẵn sàng':room.check?'Chờ xác nhận':running()?'Trong đội':'Đang chuẩn bị'}</strong>${p?`<details><summary>Trang bị & kỹ năng</summary>${root.RemnantProgression.equippedItems(p).map(g=>esc(g.name)).join(' · ')}<hr>${p.loadout.filter(Boolean).map(id=>esc(root.RemnantProgression.abilityFor(p,id)?.name)).join(' · ')}<hr>${(root.RemnantCompanions.makeActor(p,t.companion?.id||'')?.activeSkills||[]).filter(Boolean).map(s=>esc(s.name)).join(' · ')}</details>`:''}</article>`;
  }
  dialog.innerHTML=`<header><div><small>${boss?'BOSS THÁM HIỂM · '+esc(title):'PHỤ BẢN TỔ ĐỘI'} / LV.${min}+</small><h2>${esc(bossName||title)}</h2></div>${button('close','×')}</header>`+
   (boss?`<p class="party-hunt">Tối đa 5 người · Mỗi người 1 Đồng Hành · 30 giây/lượt<br>${count>1?'Máu Boss ×'+scales[count][1]+' · '+(boss.members.length-1+extraGuards(count))+' quái phụ':(boss.members.length-1)+' quái phụ · Đội 3–4 người thêm 1, đội 5 người thêm 2'} · Thưởng riêng từng người</p>`:'')+
   (!room?invite?`<p><b>${esc(invite.name)}</b> mời bạn vào đội · ${invite.size}/5</p><footer>${button('decline','Từ chối',invite.id)}${button('join','Chấp nhận',invite.id)}</footer>`:'<p>Lời mời đã hết hạn.</p>':
   `<div class="party-seats">${[0,1,2,3,4].map(i=>card(room.members[i],i)).join('')}</div>
   ${room.leader&&!running()&&room.members.length<5?`${button('picker',picking?'Đóng danh sách':'＋ Mời bạn bè')}<div class="party-friends" ${picking?'':'hidden'}>${friends.map(f=>`<div>${esc(f.handle)} · Lv.${Number(f.level)} ${button('invite',f.battle?'Đang giao chiến':'Mời',f.handle,f.battle||f.level<min)}</div>`).join('')||'Không có bạn bè khả dụng.'}</div>`:''}
   <p>${boss?(room.phase==='map'?'Trận đấu đã kết thúc.':running()?'Đang giao chiến.':'Tất cả sẵn sàng để trưởng nhóm bắt đầu.'):running()?'Cấp quái cố định · Lv.'+(dungeonLevel(room)):'Cấp quái dự kiến · Lv.'+dungeonLevel(room)+' · Trung bình cấp người chơi · 30 giây/lượt'}${boss?'':' · '+esc(lead.handle)+' dẫn đường'}</p>
   <footer>${boss&&room.phase==='map'?button('leave','Rời đội'):!running()||room.leader||room.abandoned||room.stage===room.total?button('leave',room.stage!==room.total&&(room.leader||room.abandoned)?'Giải tán':'Rời đội'):''}${running()?(boss&&room.phase==='map'?'':button('close','Tiếp tục')):me.ready?button('edit','Hủy sẵn sàng'):button('config','Đổi Đồng hành')+button('ready','Sẵn sàng')}${room.leader&&!running()?button('start','Bắt đầu','',room.members.length<2||!room.members.every(m=>m.ready&&m.online)):''}</footer>`);
 }
 function sync(op='sync',extra={}){
  const job=async()=>{
   if(!b.active()||navigator.onLine===false||offline&&op!=='sync')return;
   const ticket=generation;
   const info=b.location();
   if(['ready','create','join','leave'].includes(op)&&!await b.cloud.flush())throw Error('Chưa đồng bộ nhân vật.');
   const full=forceSnapshot;
   forceSnapshot=false;
   const data=await b.cloud.party(op,{...info,room:room?.id,known:full?null:room?.fight,count:full?-1:commands.length,...extra});
   if(ticket!==generation||!b.active())return;
   if(data.error){forceSnapshot=true;if(op!=='turn'&&op!=='finish'&&op!=='play')b.notify(errors[data.error]||data.error);next=0;return;}
   const old=room,resumed=offline;
   if(data.room?.phase==='battle'&&((full&&!Array.isArray(data.room.commands))||data.room.ver!=null&&(data.room.commands||commands).length!==data.room.ver))
    throw Error('Chưa nhận đủ lịch sử trận.');
   room=data.room;offline=false;failures=0;
   if(old?.id!==room?.id||old?.fight!==room?.fight)commands=[];
   if(resumed&&room)b.notify('Đã kết nối lại tổ đội.');
   if(room&&!room.dungeon){room.dungeon=root.RemnantWorld.TOMB_ID;room.total=root.RemnantWorld.ZONES[room.dungeon].dungeon.total;}
   if(room?.commands)commands=room.commands;
   if(!room)commands=[];
   near=data.near;const was=invites[0];
   if(!room&&data.invites.some(i=>!invites.some(prev=>prev.id===i.id)))root.RemnantSFX?.cue('partyPing');
   invites=data.invites;
   if(!room&&old){dialog.close();if(old.phase!=='lobby')b.exit();b.notify('Đã rời tổ đội.');}
   if(op==='create')picking=!!room?.boss;
   if(op==='invite'){b.notify('Đã gửi lời mời.');picking=false;}
   if(op==='create'||op==='join'||!old&&room?.phase==='lobby'||!room&&invites[0]&&was?.id!==invites[0].id&&!info.battle&&!root.RemnantWorld.ZONES[info.zone]?.dungeon)open();
   if(op==='decline'&&!invites.length)dialog.close();
   if(running()&&(!old||old.phase==='lobby'))dialog.close();
   if(room?.boss&&room.phase==='lobby'&&old?.phase==='battle')open();
   if(old?.check&&!room?.check){
    dialog.close();shown='';
    if(room?.phase==='map')b.notify('Đã hủy giao chiến. Trưởng nhóm có thể chọn lại bãi quái.');
   }
   b.update(room,commands);draw();
   if(op==='chest'||room&&room.phase==='map'&&(resumed||old?.stage!==room.stage||old?.phase==='battle'))
    await b.cloud.flush();
   return true;
  };
  jobs=jobs.then(job).catch(e=>{
   if(!b.active())return;
   disconnected();
   if(op!=='sync')b.notify('Mất kết nối · Đang kiểm tra lại trạng thái tổ đội.');
   const delay=Math.min(8000,600*2**Math.min(4,failures++));
   next=performance.now()+delay*(.85+.3*Math.random());
  });return jobs;
 }
 function act(op,args){
  if(acting||offline||navigator.onLine===false)return;
  acting=true;
  return sync(op,args).finally(()=>{acting=false;});
 }
 dialog.oncancel=e=>{if(room?.check)e.preventDefault();};
 bar.onclick=open;
 dialog.onclick=e=>{
  const a=e.target.closest('button');if(!a)return;
  const {op,target}=a.dataset;
  if(op==='fight_yes'||op==='fight_no')return act(op,{attempt:target});
  if(op==='picker'){picking=!picking;return draw(true);}
  if(op==='close')return dialog.close();
  if(op==='config'){dialog.close();return b.config();}
  if(op==='leave'&&room?.boss&&room.phase==='battle'&&!confirm('Dừng trận Boss cho cả đội? Không ai nhận thưởng.'))return;
  if(op==='leave'&&running()&&!room.boss&&room.stage!==room.total&&(room.leader||room.abandoned)&&!confirm('Kết thúc phụ bản cho toàn đội?'))return;
  if(op==='join'&&!b.available(invites.find(i=>i.id===target)?.dungeon))return;
  act(op,['join','decline'].includes(op)?{room:target}:{target});
 };
 function start(){
  if(started||!b.cloud?.active)return;started=true;
  async function poll(){
   if(!b.active()){bar.hidden=true;return;}if(navigator.onLine===false||polling||acting||performance.now()<next)return;
   polling=true;next=performance.now()+(room?.phase==='battle'?500:room||near.length?850:3500);
   try{await sync();}finally{polling=false;}
  }
  setInterval(poll,200);
  root.RemnantClock.onBackground(()=>{if(room)poll();});
  function resume(){
   failures=0;next=0;forceSnapshot=true;poll();
  }
  root.addEventListener('offline',disconnected);
  root.addEventListener('online',resume);
  root.addEventListener('pageshow',resume);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)resume();});
 }
 const sprites=new Map();
 function positions(zone,now){
  const people=zone.dungeon?(running()?room.members.map((m,i)=>({...m,...m.team,x:m.x+[0,-.65,.65,-.65,.65][i],y:m.y+[0,.45,.45,1,1][i]})).filter(m=>!m.self):[]):near;
  return people.filter(f=>f.zone===zone.id&&Object.hasOwn(root.RemnantRules.CLASSES,f.classId)).map(f=>{
   if(zone.dungeon){
    const live=near.find(person=>person.handle===f.handle);
    if(live)f.titleId=live.titleId;
   }
   let p=sprites.get(f.handle);
   if(!p||p.zone!==f.zone||f.battle||Math.hypot(p.x-f.x,p.y-f.y)>10)p={...f,time:now};
   const dx=f.x-p.x,dy=f.y-p.y,d=Math.hypot(dx,dy),k=Math.min(1,(now-p.time)/240);
   Object.assign(p,{...f,time:now,x:p.x+dx*k,y:p.y+dy*k,fxFacing:Math.abs(dx)>.03?Math.sign(dx):p.fxFacing||1,walk:d>.07?now/130:0,hp:1});
   sprites.set(f.handle,p);return p;
  });
 }
 function paint(g,p,now){
  g.save();root.RemnantActors.draw(g,p,p.x,p.y,1.65*root.RemnantActors.heightFor(p),now);
  g.restore();
 }
 function paintBattle(g,x,top,now){
  g.save();g.translate(x,top-.61);g.shadowColor='#ff7a25';g.shadowBlur=8+5*Math.sin(now/220);
  for(const side of [-1,1]){
   g.save();g.rotate(side*.73);g.fillStyle='#fff4ce';g.beginPath();g.moveTo(0,-.59);g.lineTo(.067,-.39);g.lineTo(.045,.21);g.lineTo(-.045,.21);g.lineTo(-.067,-.39);g.closePath();g.fill();g.fillStyle='#f6b842';g.fillRect(-.18,.19,.36,.07);g.fillRect(-.037,.24,.074,.23);g.fillRect(-.07,.44,.14,.065);g.restore();
  }
  g.restore();
 }
 return {start,act,open,positions,paint,paintBattle,available:b.available,get room(){return room;},get running(){return !!running();},get locked(){return running()||self()?.ready;},get follower(){return running()&&!room.leader;},get mine(){return room?.mine&&!offline;},get commands(){return commands;},get near(){return near;}};
}
root.RemnantParty={scales,extraGuards,reinforce,bossEncounter,scaleStats,create,dungeonLevel};
})(globalThis);
