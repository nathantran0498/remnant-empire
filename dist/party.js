(function(root){
'use strict';
const $=s=>document.querySelector(s),esc=v=>root.RemnantRules.escapeHTML(String(v));
const errors={device:'Cơ chế chưa sẵn sàng.',guard:'Hãy hạ nhóm bảo vệ trước.',card:'Cần 1 Thẻ nhân viên từ phòng Trung tâm.',chest:'Cần ở gần rương đã mở khóa và ngoài giao chiến.',busy:'Người chơi đang bận hoặc chưa vào bản đồ.',level:'Chưa đủ cấp hoặc đang ở trong phụ bản.',dungeon:'Phụ bản chưa được hỗ trợ.',ready:'Cần ít nhất hai người, tất cả online và sẵn sàng.',full:'Tổ đội đã đủ 5 người.',expired:'Lời mời đã hết hạn.',changed:'Trạng thái phòng đã thay đổi.',build:'Không đọc được thông tin nhân vật.'};
function dungeonLevel(room){
 return room.level||Math.round(room.members.reduce((sum,m)=>sum+Number(m.team.level),0)/room.members.length);
}
function create(b){
 let picking=false,room=null,near=[],invites=[],jobs=Promise.resolve(),polling=false,acting=false,shown='',next=0,started=false,commands=[],offline=false;
 const dialog=document.createElement('dialog'),bar=document.createElement('button');
 dialog.id='party-lobby';bar.id='party-bar';bar.hidden=true;document.body.append(dialog,bar);
 const self=()=>room?.members.find(a=>a.self),running=()=>room&&room.phase!=='lobby';
 const button=(op,text,target='',disabled=false)=>`<button data-op="${op}" data-target="${esc(target)}" ${disabled?'disabled':''}>${text}</button>`;
 function open(){shown='';draw(true);if(!dialog.open)dialog.showModal();}
 function draw(force=false){
  const avatar=a=>root.RemnantActors.combatPortrait(a);
  const lead=room?.members[0],me=self(),invite=invites[0];
  const map=root.RemnantWorld.ZONES[room?.dungeon||invite?.dungeon],title=map?.name||'Cần cập nhật game',min=map?.minLevel||1;
  bar.hidden=!b.active()||(!room&&!invite);
  bar.textContent=offline?'Đang kết nối lại…':!room?'✉ Lời mời tổ đội':room.phase==='lobby'?'⚑ Tổ đội · '+room.members.length+'/5':room.phase==='battle'?(room.mine?'Lượt của bạn':room.members.find(m=>room.actor?.startsWith(room.members.indexOf(m)+':'))?.handle||'Giao chiến')+' · '+Math.max(0,room.seconds||0)+'s':'⚑ '+title+' · '+room.stage+'/'+room.total+' · '+(room.leader?'Trưởng nhóm':'Theo đội');
  if(room?.check){
   const vote=room.check,ready=room.members.filter(m=>m.ready).length;
   const remaining=Math.max(0,Math.ceil((vote.until-room.now)/1000));
   bar.textContent='Sẵn sàng · '+ready+'/'+room.members.length+' · '+remaining+'s';
   const key=JSON.stringify([vote.id,room.members.map(m=>[m.online,m.ready])]);
   if(key!==shown){
    shown=key;
    const pack=b.encounter(vote.stage),expanded=dialog.querySelector('.party-opponents')?.open;
    dialog.innerHTML=`<header><div><small>${esc(title)} · LV.${room.level}</small><h2>${esc(pack.name)}</h2></div><strong class="party-countdown"></strong></header>
     <details class="party-opponents" ${expanded?'open':''}><summary>${pack.members.length} đối thủ · ${pack.reward} XP · Xem chi tiết</summary><div class="encounter-members">${pack.html}</div></details>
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
   const ready=m.ready&&(!running()||room.check),t=m.team,p=root.RemnantRanked.rivalFromSnapshot(m)?.profile;
   return `<article class="${ready?'is-ready':''}"><small>${!i?'♛ TRƯỞNG NHÓM':'THÀNH VIÊN'}${m.self?' · BẠN':''}</small><div class="party-face">${avatar(t)}</div><b>${esc(m.handle)}</b><span>${esc(t.classId)} · Lv.${Number(t.level)}</span><span>${esc(root.RemnantCompanions.CATALOG[t.companion?.id]?.name||'Không có Đồng hành')}</span><strong>${!m.online?'Mất kết nối':ready?'✓ Sẵn sàng':room.check?'Chờ xác nhận':running()?'Trong đội':'Đang chuẩn bị'}</strong>${p?`<details><summary>Trang bị & kỹ năng</summary>${root.RemnantProgression.equippedItems(p).map(g=>esc(g.name)).join(' · ')}<hr>${p.loadout.filter(Boolean).map(id=>esc(root.RemnantProgression.abilityFor(p,id)?.name)).join(' · ')}<hr>${(root.RemnantCompanions.makeActor(p,t.companion?.id||'')?.activeSkills||[]).filter(Boolean).map(s=>esc(s.name)).join(' · ')}</details>`:''}</article>`;
  }
  dialog.innerHTML=`<header><div><small>PHỤ BẢN TỔ ĐỘI  /  LV.${min}+</small><h2>${esc(title)}</h2></div>${button('close','×')}</header>`+
   (!room?invite?`<p><b>${esc(invite.name)}</b> mời bạn vào đội · ${invite.size}/5</p><footer>${button('decline','Từ chối',invite.id)}${button('join','Chấp nhận',invite.id)}</footer>`:'<p>Lời mời đã hết hạn.</p>':
   `<div class="party-seats">${[0,1,2,3,4].map(i=>card(room.members[i],i)).join('')}</div>
   ${room.leader&&!running()&&room.members.length<5?`${button('picker',picking?'Đóng danh sách':'＋ Mời bạn bè')}<div class="party-friends" ${picking?'':'hidden'}>${friends.map(f=>`<div>${esc(f.handle)} · Lv.${Number(f.level)} ${button('invite',f.battle?'Đang giao chiến':'Mời',f.handle,f.battle||f.level<min)}</div>`).join('')||'Không có bạn bè khả dụng.'}</div>`:''}
   <p>${running()?'Cấp quái cố định · Lv.'+(dungeonLevel(room)):'Cấp quái dự kiến · Lv.'+dungeonLevel(room)+' · Trung bình cấp người chơi · 45 giây/lượt'} · ${esc(lead.handle)} dẫn đường</p>
   <footer>${!running()||room.leader||room.abandoned||room.stage===room.total?button('leave',room.stage!==room.total&&(room.leader||room.abandoned)?'Giải tán':'Rời đội'):''}${running()?button('close','Tiếp tục'):me.ready?button('edit','Hủy sẵn sàng'):button('config','Đổi Đồng hành')+button('ready','Sẵn sàng')}${room.leader&&!running()?button('start','Bắt đầu','',room.members.length<2||!room.members.every(m=>m.ready&&m.online)):''}</footer>`);
 }
 function sync(op='sync',extra={}){
  const job=async()=>{
   if(!b.active())return;
   const info=b.location();
   if(['ready','create','join'].includes(op)&&!await b.cloud.flush())throw Error('Chưa đồng bộ nhân vật.');
   const data=await b.cloud.party(op,{...info,room:room?.id,known:room?.fight,count:commands.length,...extra});
   if(data.error){if(op!=='turn'&&op!=='finish'&&op!=='play')b.notify(errors[data.error]||data.error);next=0;return;}
   if(!b.active())return;
   const old=room;room=data.room;offline=false;
   if(room&&!room.dungeon){room.dungeon=root.RemnantWorld.TOMB_ID;room.total=root.RemnantWorld.ZONES[room.dungeon].dungeon.total;}
   if(room?.commands)commands=room.commands;
   if(!room)commands=[];
   near=data.near;const was=invites[0];
   if(!room&&data.invites.some(i=>!invites.some(prev=>prev.id===i.id)))root.RemnantSFX?.cue('partyPing');
   invites=data.invites;
   if(!room&&old){dialog.close();if(old.phase!=='lobby')b.exit();b.notify('Đã rời tổ đội.');}
   if(op==='invite'){b.notify('Đã gửi lời mời.');picking=false;}
   if(op==='create'||op==='join'||!old&&room?.phase==='lobby'||!room&&invites[0]&&was?.id!==invites[0].id&&!info.battle&&!root.RemnantWorld.ZONES[info.zone]?.dungeon)open();
   if(op==='decline'&&!invites.length)dialog.close();
   if(running()&&(!old||old.phase==='lobby'))dialog.close();
   if(old?.check&&!room?.check){
    dialog.close();shown='';
    if(room?.phase==='map')b.notify('Đã hủy giao chiến. Trưởng nhóm có thể chọn lại bãi quái.');
   }
   b.update(room,commands);draw();
   if(op==='chest')await b.cloud.flush();
   return true;
  };
  jobs=jobs.then(job).catch(e=>{console.warn('Party',e.message);offline=true;if(op!=='sync')b.notify('Không kết nối được tổ đội. Kiểm tra SQL và mạng.');next=performance.now()+5000;});return jobs;
 }
 function act(op,args){
  if(acting)return;acting=true;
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
  if(op==='leave'&&running()&&room.stage!==room.total&&(room.leader||room.abandoned)&&!confirm('Kết thúc phụ bản cho toàn đội?'))return;
  if(op==='join'&&!b.available(invites.find(i=>i.id===target)?.dungeon))return;
  act(op,['join','decline'].includes(op)?{room:target}:{target});
 };
 function start(){
  if(started||!b.cloud?.active)return;started=true;
  async function poll(){
   if(!b.active()){bar.hidden=true;return;}if(polling||acting||performance.now()<next)return;
   polling=true;next=performance.now()+(room?.phase==='battle'?500:room||near.length?850:3500);
   try{await sync();}finally{polling=false;}
  }
  setInterval(poll,200);
  root.RemnantClock.onBackground(()=>{if(room)poll();});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){next=0;poll();}});
 }
 const sprites=new Map();
 function positions(zone,now){
  const people=zone.dungeon?(running()?room.members.map((m,i)=>({...m,...m.team,x:m.x+[0,-.65,.65,-.65,.65][i],y:m.y+[0,.45,.45,1,1][i]})).filter(m=>!m.self):[]):near;
  return people.filter(f=>f.zone===zone.id&&Object.hasOwn(root.RemnantRules.CLASSES,f.classId)).map(f=>{
   let p=sprites.get(f.handle);
   if(!p||p.zone!==f.zone||f.battle||Math.hypot(p.x-f.x,p.y-f.y)>10)p={...f,time:now};
   const dx=f.x-p.x,dy=f.y-p.y,d=Math.hypot(dx,dy),k=Math.min(1,(now-p.time)/240);
   Object.assign(p,{...f,time:now,x:p.x+dx*k,y:p.y+dy*k,fxFacing:Math.abs(dx)>.03?Math.sign(dx):p.fxFacing||1,walk:d>.07?now/130:0,hp:1});
   sprites.set(f.handle,p);return p;
  });
 }
 function paint(g,p,now){
  g.save();root.RemnantActors.draw(g,p,p.x,p.y,1.65*root.RemnantActors.heightFor(p),now);
  g.translate(p.x,p.y-1.98);g.textAlign='center';g.font='bold .28px "Be Vietnam Pro",sans-serif';g.strokeStyle='#091a18';g.lineWidth=.075;g.strokeText(p.handle,0,0);g.fillStyle='#88f2c2';g.fillText(p.handle,0,0);
  if(p.battle){
   g.translate(0,-.78);g.shadowColor='#ff7a25';g.shadowBlur=8+5*Math.sin(now/220);
   for(const side of [-1,1]){
    g.save();g.rotate(side*.73);g.fillStyle='#fff4ce';g.beginPath();g.moveTo(0,-.59);g.lineTo(.067,-.39);g.lineTo(.045,.21);g.lineTo(-.045,.21);g.lineTo(-.067,-.39);g.closePath();g.fill();g.fillStyle='#f6b842';g.fillRect(-.18,.19,.36,.07);g.fillRect(-.037,.24,.074,.23);g.fillRect(-.07,.44,.14,.065);g.restore();
   }
  }
  g.restore();
 }
 return {start,act,open,positions,paint,available:b.available,get room(){return room;},get running(){return !!running();},get locked(){return running()||self()?.ready;},get follower(){return running()&&!room.leader;},get mine(){return room?.mine&&!offline;},get commands(){return commands;},get near(){return near;}};
}
root.RemnantParty={create,dungeonLevel};
})(globalThis);
