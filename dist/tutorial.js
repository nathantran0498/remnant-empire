(function(root){
'use strict';
const $=s=>document.querySelector(s),P=root.RemnantProgression;
const visible=e=>e&&e.getClientRects().length>0;
const chapters=['Nhận nhiệm vụ','Kỹ năng','Đường vào rừng','Giao chiến','Báo cáo','Dược phẩm'];
const recruitChapters=['Nhận thưởng','Mở khóa','Dùng cuộn XP','Vào đội','Học kỹ năng','Chuẩn bị','Trang bị Đồng Hành','Vũ khí'];
const hint=(step,title,text,anchor,button,action)=>({step,title,text,anchor,button,action});
const entity=id=>'[data-world-entity="'+id+'"]';
let target,trail;
function paint(g,zone,player,path,destination,now){
 if(!target||target.zone!==zone.id)return;
 const e=target.entity;
 if(!trail||trail.id!==e.id||Math.hypot(player.x-trail.x,player.y-trail.y)>.8){
  trail={id:e.id,x:player.x,y:player.y,points:destination?.id===e.id?path:root.RemnantWorld.approach(zone,player,e)};
 }
 const points=destination?.id===e.id?path:trail.points;
 g.save();
 const t=now/1000;
 if(points){
  g.lineCap='round';g.lineJoin='round';
  g.beginPath();g.moveTo(player.x,player.y);
  for(const p of points)g.lineTo(p.x,p.y);
  g.lineTo(e.x,e.y);
  g.lineWidth=.13;g.strokeStyle='#20180788';g.stroke();
  g.lineWidth=.055;g.strokeStyle='#ffbc4888';g.stroke();
  g.setLineDash([.09,.28]);g.lineDashOffset=-t*.85;
  g.shadowColor='#ffb226';g.shadowBlur=7;g.strokeStyle='#fff4b4';g.lineWidth=.093;g.stroke();g.setLineDash([]);
 }
 g.translate(e.x,e.y);g.scale(1,.62);
 g.strokeStyle='#ffe48a';g.lineWidth=.055;
 g.beginPath();g.arc(0,0,.73+.09*Math.sin(t*4),0,Math.PI*2);g.stroke();
 g.restore();
}
function create({state,save}){
 let timer,last='',collapsed=false,confirmSkip=false,moveNav,moveTile;
 const host=document.createElement('div');
 host.id='first-journey';host.hidden=true;
 host.innerHTML='<div class="fj-focus"></div><div class="fj-drop"></div><div class="fj-hand">✦</div><aside aria-label="Hướng dẫn tân thủ"><header><span>✦</span><b></b><button aria-label="Thu gọn hướng dẫn">−</button></header><div class="fj-progress"></div><div aria-live="polite"><h3></h3><p></p></div><footer><button>Bỏ qua</button><button></button></footer></aside><button class="fj-show">✦ Hướng dẫn</button>';
 document.body.append(host);
 const el=s=>host.querySelector(s),card=el('aside'),focus=el('.fj-focus'),drop=el('.fj-drop'),hand=el('.fj-hand'),next=el('footer button:last-child');
 const current=()=>state().profile?.opening?.recruit||state().profile?.opening?.guide;
 const record=fields=>{const data=current();if(data){Object.assign(data,fields);save();tick();}};
 function finish(){const o=state().profile.opening;if(o.recruit)delete o.recruit;else delete o.guide;save();start();}
 function stop(){clearInterval(timer);host.hidden=true;target=trail=moveNav=moveTile=null;last='';}
 function start(){
  stop();collapsed=confirmSkip=false;
  if(current())timer=setInterval(tick,140);
 }
 el('header button').onclick=()=>{collapsed=true;tick();};
 el('.fj-show').onclick=()=>{collapsed=false;tick();};
 el('footer button:first-child').onclick=()=>{confirmSkip=!confirmSkip;tick();};
 function travel(s,step,id,title,text){
  const x=s.exploration,e=x.guideEntities.find(a=>a.id===id);
  if(!e)return hint(step,title,'Hãy trở lại '+(id==='portal-irrowa-solgaard'?'Rừng Irrawa':'Thành Solgaard')+' để tiếp tục.');
  target={zone:x.currentZone,entity:e};
  const walking=x.walkingTo===id;
  return hint(step,title,walking?'Đi theo vệt sáng vàng. Chạm mặt đất để đổi hướng.':text,entity(id),walking?null:'Dẫn đường',()=>x.interact(id));
 }
 function closePanel(step,quest){
  return hint(step,'Trở lại bản đồ','Đóng cửa sổ này để tiếp tục hành trình.',quest?'#close-quest-dialog':'#close-world-modal');
 }
 function openView(step,view,title,text){
  const link=view==='inventory'?'#world-bag':'.app-navigation [data-view="'+view+'"]';
  return hint(step,title,text,visible($(link))?link:'#journey-toggle');
 }
 // The quest awards a specific item instance. Never substitute a same-name copy.
 function recruit(weapon,scrollsLeft){
  const opening=state().profile.opening??={completed:true};
  opening.recruit={weapon,scrollsLeft};
  start();
 }
 function recruitment(s,data){
  const p=s.profile,CP=root.RemnantCompanions,party=p.companions;
  if(s.activeView==='battle'||(s.encounterContext&&!s.ended))return null;
  const reward='Bạn vừa nhận 1 Lệnh Bài Hiệu Triệu, 3 Cuộn XP Lv.1 và vũ khí Uncommon Lv5.';
  if(s.activeView==='exploration'){
   const close=visible($('#close-quest-dialog'))?'#close-quest-dialog':visible($('#close-world-modal'))?'#close-world-modal':null;
   if(close)return data.owner||data.equipment?closePanel(data.equipment?recruitChapters.length:3,close==='#close-quest-dialog'):hint(1,'Quà từ Arch',reward+' Đóng cửa sổ để chọn Đồng Hành.',close);
  }
  if(data.equipment)return weaponGuide(p,data,s.activeView);
  const member=party?.roster[data.owner],id=data.owner;
  const toWeapon=()=>record({equipment:true});
  if(s.activeView!=='companions')return openView(member?3:1,'companions',member?'Tiếp tục cùng '+CP.CATALOG[id].name:'Lệnh Bài Hiệu Triệu',
   (member?'':reward+' ')+'Mở mục Đồng Hành để tiếp tục.');
  const detail=$('[data-companion-switch]')?.value;
  if(!member?.unlocked){
   const available=Object.keys(party.roster).filter(k=>party.roster[k].unlocked);
   if(!p.companionTokens||available.length===Object.keys(CP.CATALOG).length){
    const existing=party.activeId||available[0];
    return existing?hint(2,'Đồng Hành đã mở','Tiếp tục hướng dẫn với '+CP.CATALOG[existing].name+'.',null,'Tiếp tục',()=>record({owner:existing})):
     hint(2,'Chưa có Lệnh Bài','Bạn có thể mở Đồng Hành khi có Lệnh Bài Hiệu Triệu.',null,'Xem vũ khí',toWeapon);
   }
   if(detail&&$('[data-companion-unlock]'))return hint(2,'Mở khóa '+CP.CATALOG[detail].name,'Nhấn Mở khóa để dùng 1 Lệnh Bài. Bạn có thể quay lại danh sách để chọn người khác.','[data-companion-unlock]');
   if(detail)return hint(2,'Chọn Đồng Hành','Quay lại danh sách để chọn một Đồng Hành chưa mở.','[data-companion-back]');
   if(!$('[data-companion-unlock]'))return rosterFilter(2);
   return hint(2,'Chọn bạn đồng hành','Chạm chân dung để xem kỹ năng. Nhấn Mở khóa bên người bạn thích để dùng 1 Lệnh Bài.','.companion-token-balance');
  }
  const name=CP.CATALOG[id].name;
  if(detail&&detail!==id)return hint(3,'Tìm '+name,'Trở lại danh sách để tiếp tục với người vừa mở khóa.','[data-companion-back]');
  if(!detail&&!$('[data-companion="'+id+'"]'))return rosterFilter(3);
  // Older lessons awarded no scrolls. Only count successful uses on this recruit.
  if(data.scrollsLeft>0){
   if(!detail)return hint(3,'Tăng cấp cho '+name,'Mở hồ sơ của '+name+' để dùng 3 Cuộn XP Lv.1 vừa nhận từ Arch.','[data-companion="'+id+'"]');
   const scrollId='knowledge-scroll-1',button='[data-companion-scroll="'+scrollId+'"]';
   if(!visible($(button)))return hint(3,'Tăng cấp cho '+name,'Mở thẻ Hồ sơ để tìm cuộn XP dưới thanh kinh nghiệm.','[data-companion-tab="profile"]');
   const reason=CP.scrollUseReason(p,id,scrollId);
   if(reason)return hint(3,'Cuộn XP Lv.1',reason+' Bạn có thể tiếp tục hướng dẫn.',button,'Tiếp tục',()=>record({scrollsLeft:0}));
   const xp=root.RemnantEconomy.KNOWLEDGE_SCROLLS[scrollId].xp;
   return hint(3,'Cuộn XP Lv.1 · '+(3-data.scrollsLeft)+'/3','Nhấn vào cuộn đang sáng để tăng XP cho '+name+'. Mỗi cuộn cho '+xp+' XP. Còn '+data.scrollsLeft+' cuộn.',button);
  }
  if(party.activeId!==id)return hint(4,'Mời '+name+' vào đội','Nhấn + Vào đội để cùng tham chiến. Bạn có thể đổi Đồng Hành trước khi vào trận.','[data-party="'+id+'"]');
  if(!detail)return hint(5,'Chuẩn bị cho '+name,'Mở hồ sơ của Đồng Hành trong đội để học kỹ năng.','[data-companion="'+id+'"]');
  const first=CP.nodesFor(id).find(n=>n.activation==='active'&&n.level===1);
  const node=member.ranks[first.id]?first:CP.nodesFor(id).find(n=>n.activation==='active'&&member.ranks[n.id])||first;
  const learned=member.ranks[node.id]>0;
  if(!member.loadout.includes(node.id)&&(learned||CP.points(member))){
   const step=learned?6:5;
   if(!visible($('#companion-workbench')))return hint(step,'Kỹ năng Đồng Hành','Mở thẻ Kỹ năng để xem cây chiêu và bốn ô chuẩn bị.','[data-companion-tab="skills"]');
   const source='[data-companion-skill="'+node.id+'"]',learn='[data-companion-learn="'+node.id+'"]';
   if(!$(source))return hint(step,'Tìm '+node.name,'Xóa từ khóa và chọn bộ lọc Tất cả.',$('[data-companion-search]').value?'[data-companion-search]':'[data-tree-filter]');
   if(!learned){
    if(!$(learn))return hint(5,'Chọn '+node.name,'Chạm kỹ năng chủ động Lv1 để xem mô tả và học chiêu.',source);
    return hint(5,'Học '+node.name,'Dùng 1 điểm để học bậc 1. Khi Đồng Hành lên cấp, bạn có thể nâng tiếp nếu đủ điểm.',learn);
   }
   const index=Math.max(0,member.loadout.findIndex(v=>!v));
   return {...hint(6,'Kéo '+node.name+' vào ô '+(index+3),'Giữ biểu tượng trong cây kỹ năng rồi kéo vào ô sáng phía trên. Bạn có thể chuẩn bị tối đa 4 chiêu.',source),drop:'[data-companion-slot="'+index+'"]',drag:true};
  }
  if(!visible($('.companion-gear-panel')))return hint(7,'Trang bị Đồng Hành','Mở thẻ Chỉ số để xem ba món trang bị riêng.','[data-companion-tab="stats"]');
  return hint(7,'Ba món trang bị riêng','Chạm từng món để xem chỉ số. Dùng Relz và nguyên liệu để nâng cấp khi Đồng Hành đủ cấp.','.companion-gear-panel','Xem vũ khí của bạn',toWeapon);
 }
 function rosterFilter(step){
  return hint(step,'Tìm Đồng Hành','Xóa từ khóa và chọn Tất cả để xem đầy đủ danh sách.',$('[data-roster-search]')?.value?'[data-roster-search]':'[data-roster-tab="all"]');
 }
 function weaponGuide(p,data,view){
  const slot='[data-equipment-slot="weapon"]';
  if(view!=='character')return openView(recruitChapters.length,'character','Vũ khí của bạn','Mở mục Nhân Vật để trang bị vũ khí Uncommon Lv5 mà Arch vừa trao.');
  if(visible($('#record-panel')))return hint(recruitChapters.length,'Mở hồ sơ','Chọn Hồ sơ để xem các ô trang bị.','[data-record="0"]');
  if(p.equipment.weapon===data.weapon)return hint(recruitChapters.length,'Đã trang bị vũ khí','Dấu chấm xanh đánh dấu món đang mặc. Chỉ số nhân vật đã được cập nhật.',slot,'Hoàn tất',finish);
  const key=CSS.escape(data.weapon),item=$('#equipment-list [data-item="'+key+'"]');
  const equip=$('#equipment-bubble [data-toggle-equipment="'+key+'"]');
  if(!$(slot+'.slot-selected')||(!data.slotSeen&&!equip))return hint(recruitChapters.length,'Chọn ô Vũ khí','Chạm ô Vũ khí cạnh nhân vật để xem các món phù hợp trong túi.',slot);
  if(!item?.hasAttribute('data-can-drag'))return hint(recruitChapters.length,'Chưa thể trang bị','Bạn có thể đổi vũ khí ở ô này khi có món phù hợp với cấp và class.',slot,'Hoàn tất',finish);
  return {...hint(recruitChapters.length,'Kéo vũ khí vào ô sáng','Giữ biểu tượng vũ khí Uncommon Lv5 vừa nhận, kéo đến ô Vũ khí cạnh nhân vật rồi thả tay.',item.querySelector('.item-avatar')),drop:slot,drag:true};
 }
 function journey(s,data){
  const p=s.profile,x=s.exploration,q=p.quests.entries,west=q['duty-west'],hunt=q['duty-hunt'],report=q['duty-report'];
  const done=a=>a.status==='completed',fresh=a=>a.status==='available';
  const town=x.currentZone==='solgaard',npc=$('#world-modal'),dialog=$('#quest-dialog');
  const skills=s.activeView==='skills'?P.learnedSkills(p):[];
  const needSkill=!fresh(west)&&!p.loadout.some(Boolean)&&!done(hunt)&&(skills.length||P.nodesFor(p.classId).some(n=>n.activation==='active'&&(p.ranks[n.id]||!P.learnReason(p,n))));
  const step=fresh(west)?1:needSkill?2:done(report)?6:done(hunt)||hunt.status==='ready'?5:3;
  if(s.activeView==='battle')return s.encounterContext?.zoneId==='irrowa'&&!done(hunt)?combat(s,data):null;
  if(s.activeView==='skills'&&needSkill){
   if(!skills.length){
    const first=P.nodesFor(p.classId).find(n=>n.activation==='active'&&!P.learnReason(p,n));
    const plus=first&&$('.pc-plus[data-learn="'+first.id+'"]')||$('.pc-plus');
    return plus?hint(2,'Học chiêu đầu tiên','Nhấn dấu + để dùng 1 điểm kỹ năng học '+(first?.name||'chiêu chủ động')+'.',plus):
     hint(2,'Điểm kỹ năng','Khi có điểm, nhấn + để học chiêu chủ động.','#resume-battle');
   }
   return {...hint(2,'Kéo chiêu vào ô 3','Giữ '+skills[0].name+' rồi kéo thả vào ô trống đầu tiên. Trong trận, chạm ô 3 hoặc nhấn phím 3.','[data-talent="'+skills[0].id+'"]'),drop:'[data-drop-slot="0"]'};
  }
  if(s.activeView==='inventory'&&data.shop)return bag(p);
  if(s.activeView!=='exploration'&&s.encounterContext&&!s.ended)return hint(step,'Quay lại giao chiến','Trở lại trận đấu để tiếp tục.','#resume-battle');
  if(s.activeView!=='exploration')return hint(step,'Quay lại thám hiểm','Trở về bản đồ để tiếp tục hướng dẫn.','#resume-battle');
  const quest=fresh(west)||!done(west)?'duty-west':!done(hunt)?'duty-hunt':'duty-report';
  const titles={'duty-west':'Kiểm tra cổng Tây','duty-hunt':'Mở đường cho quân y','duty-report':'Báo cáo về Cedric'};
  const id=fresh(west)||quest==='duty-report'&&!fresh(report)?'cedric':'anderson';
  const person=id==='cedric'?'Cedric':'Anderson';
  if(!dialog.hidden){
   const selected=dialog.dataset.guideQuest;
   if(!done(report)&&selected===quest){
    if(visible($('#quest-accept')))return hint(step,titles[quest],'Đọc mục tiêu rồi nhấn Nhận nhiệm vụ để bắt đầu.','#quest-accept');
    if(visible($('#quest-claim')))return hint(step,'Trả nhiệm vụ cho '+person,'Bạn đã hoàn thành mục tiêu. Nhấn Trả nhiệm vụ để nhận thưởng.','#quest-claim');
   }
   if(visible($('#quest-next'))&&done(q[selected])&&fresh(q[quest])&&!done(report))return hint(step,'Tiếp lời Anderson','Mở chặng tiếp theo rồi nhận nhiệm vụ mới.','#quest-next');
   return closePanel(step,true);
  }
  if(!npc.hidden){
   if(step===6&&npc.dataset.guideEntity==='harrington')return shop(p,data);
   if(step===3&&hunt.status==='active'&&visible($('#world-fight')))return hint(3,'Bắt đầu giao chiến','Xem cấp và số lượng kẻ địch rồi chọn Chiến đấu.','#world-fight');
   const button='[data-npc-quest="'+quest+'"]';
   if(step!==2&&step!==6&&npc.dataset.guideEntity===id&&visible($(button)))return hint(step,titles[quest],'Chọn dòng nhiệm vụ chính trong hội thoại với '+person+'.',button);
   return closePanel(step,false);
  }
  if(needSkill)
   return openView(2,'skills','Mở bảng Kỹ năng','Chuẩn bị một chiêu chủ động trước khi ra khỏi thành.');
  if(!town&&hunt.status!=='active'){
   const portal=x.guideEntities.find(e=>e.destination==='solgaard');
   if(!portal)return hint(step,'Trở về Solgaard','Dùng lối về thành để tiếp tục.');
   if(hunt.status==='ready')return travel(s,step,portal.id,'Trở về Solgaard','Đã hạ 1 con sói. Theo vệt sáng về thành để trả nhiệm vụ cho Anderson.');
   return travel(s,step,portal.id,'Trở về Solgaard','Theo vệt sáng tới cổng về thành. Gặp '+(done(report)?'Harrington':person)+' để tiếp tục.');
  }
  if(step===6){
   if(data.shop&&p.consumables.heal)return openView(6,'inventory','Mở Túi đồ','Gắn Tiểu hoàn đan vào thanh vật phẩm để dùng khi giao chiến.');
   return travel(s,6,'harrington','Tìm dược sư Harrington','Theo vệt sáng tới tiệm thuốc để học cách mua, bán và gắn thuốc.');
  }
  if(hunt.status!=='active')return travel(s,step,id,'Gặp '+person,fresh(west)?'Chạm vào Cedric dưới dấu vàng để nhận nhiệm vụ chính đầu tiên.':titles[quest]+' · Theo vệt sáng đến gặp '+person+'.');
  if(town)return travel(s,3,'portal-solgaard-irrowa','Tiến vào Rừng Irrawa','Đi theo vệt sáng tới cổng dịch chuyển ở phía đông thành.');
  if(x.currentZone!=='irrowa')return hint(3,'Đến Rừng Irrawa','Hãy tới Rừng Irrawa để tiếp tục nhiệm vụ.');
  const groups=x.guideEntities.filter(e=>e.kind==='encounter'&&e.members?.some(m=>m.type==='wolf'));
  const group=groups.find(e=>e.id==='wolves-1')||groups.sort((a,b)=>a.members[0].level-b.members[0].level)[0];
  return group?travel(s,3,group.id,'Hạ 1 con sói','Chạm vào bãi quái được đánh dấu. Hạ 1 con sói rồi về gặp Anderson.'):hint(3,'Hạ 1 con sói','Chờ bãi sói xuất hiện lại.');
 }
 function shop(p,data){
  if(data.shop&&p.consumables.heal)return hint(6,'Rời cửa hàng','Chọn Thoát rồi mở Túi đồ để gắn thuốc.','#shop-exit');
  if(!visible($('#shop-exit')))return hint(6,'Mua thuốc ở tiệm','Chọn Mua/Bán để xem thuốc và giá bán.','[data-harrington="shop"]');
  if(!data.bought||!p.consumables.heal){
   const buy='[data-side="buy"] [data-trade="heal"]';
   return hint(6,'Mua Tiểu hoàn đan','Quầy bên phải là hàng của Harrington. Mua 1 bình hồi Máu với 15 Relz.',buy,p.consumables.heal?'Đã có thuốc':null,()=>record({bought:true}));
  }
  return hint(6,'Bán vật phẩm','Túi bên trái hiển thị giá bán. Nhấn Bán 1 để bán một món. Hãy giữ lại thuốc cho trận sau.',visible($('[data-side="sell"] [data-trade="item:heal"]'))?'[data-side="sell"] [data-trade="item:heal"]':'[data-side="sell"] h3','Tiếp tục',()=>record({shop:true}));
 }
 function bag(p){
  const index=p.itemLoadout.indexOf('heal');
  if(index>=0)return hint(6,'Sẵn sàng lên đường','Tiểu hoàn đan đã ở ô '+[7,8,9,0][index]+'. Khi bị thương, dùng thuốc bằng Bonus Action. Chúc bạn thượng lộ bình an!','[data-equip-item-slot="'+index+'"]','Hoàn tất',finish);
  const item=$('[data-bag-item="item:heal"]');
  if(!item)return hint(6,'Tìm thuốc trong túi','Chọn nhóm vật phẩm tiêu hao, bỏ lọc và xóa từ khóa tìm kiếm nếu có.','[data-bag-group="consumable"]');
  if(item.getAttribute('aria-pressed')!=='true')return hint(6,'Chọn Tiểu hoàn đan','Chạm vào bình thuốc để xem công dụng và các ô vật phẩm.',item);
  const slot=$('[data-equip-item-slot][aria-pressed="true"]');
  return {...hint(6,'Gắn thuốc vào thanh nhanh','Chọn một ô từ 7 đến 0, rồi nhấn Gắn vào ô để mang thuốc vào trận.','#bag-inspect [data-bag-action]'),drop:slot};
 }
 // Skills are rebuilt by renderUI when the selection or combat state changes.
 // Avoid pathfinding every 140 ms while a player reads the same hint.
 const approachTargets=new WeakMap();
 function combat(s,data){
  const {hero,turn,mode,skills,pending,confirmOpen,nav}=s;
  const tip=(...args)=>hint(4,...args);
  if(s.ended)return tip('Kết thúc giao tranh','Xem thống kê nếu muốn, rồi trở về bản đồ để kiểm tra nhiệm vụ.','#next-battle');
  if(!hero||hero!==s.mainHero||turn!==hero.id)return tip('Chờ đến lượt','Viền sáng đánh dấu người đang hành động. Đến lượt bạn, các ô có thể dùng sẽ sáng lên.','#turns .current');
  if(s.busy)return null;
  const i=data.lesson||0;
  const nextLesson=()=>record({lesson:i+1});
  if(i===0)return tip('Thứ tự lượt','Viền sáng đánh dấu lượt hiện tại. Chọn đối thủ rồi rê chuột hoặc chạm vào ảnh của họ trong khung thông tin để xem chỉ số.','#turns .current','Tiếp theo',nextLesson);
  if(i<3){
   // Compact layouts share the inspector between the player and the selected unit.
   const desktop=visible($('#hero-hp'));
   if(!desktop&&visible($('#target-panel .target-close')))
    return tip('Xem lại nhân vật','Nhấn × cạnh tên mục tiêu để xem lại Máu và Năng lượng của bạn.','#target-panel .target-close');
   if(i===1)return tip('Máu và Năng lượng','Hết Máu, bạn gục ngã. Thiếu Năng lượng, hãy đánh thường ở ô 2.',
    desktop?'.arena-status .arena-resource-line':'#target-panel.viewing-self .target-health','Tiếp theo',nextLesson);
   return tip('Action và Bonus Action','Mỗi lượt có 1 Action (tròn xanh) để đánh và 1 Bonus Action (thoi cam) để dùng thuốc hoặc chiêu phụ.',
    desktop?'.arena-actions':'#target-panel.viewing-self .target-resource','Thực hành',nextLesson);
  }
  const unit=u=>'#unit-buttons [data-unit="'+u.id+'"]',key=k=>'#skills [data-id="'+k+'"]';
  if(pending?.valid){
   const approach=pending.approach?'Bạn sẽ tự đi '+s.pretty(pending.approach.length).replace('.',',')+' m rồi tấn công. ':'';
   const point=pending.target?unit(pending.target):s.project(pending.point);
   const h=confirmOpen?tip('Xác nhận hành động',approach+'Nhấn ✓ để thực hiện hoặc × để chọn lại.','#confirm'):
    tip('Kiểm tra lựa chọn',approach+'Chọn lại '+(pending.target?'mục tiêu':'điểm vừa chọn')+' để mở ✓ và ×.',point);
   if(pending.target?.team==='enemy'&&$('#target-panel').dataset.targetId===pending.target.id){
    h.drop='#target-panel .target-top';
    if(!approach)h.text='Bảng mục tiêu cho biết Máu và tỉ lệ đánh trúng. '+h.text;
   }
   return h;
  }
  const end=()=>tip('Kết thúc lượt','Khi đã hành động xong, nhấn Kết thúc lượt để nhường lượt cho người tiếp theo.','#end-turn');
  const foes=s.enemies.filter(e=>e.hp>0).sort((a,b)=>s.dist(hero,a)-s.dist(hero,b));
  if(!foes.length)return null;
  const selected=skills.find(k=>k?.id===mode);
  const attacks=skills.slice(2).filter(k=>k&&['enemy','area'].includes(k.kind)&&s.canUse(k));
  if(s.canUse(skills[1]))attacks.push(skills[1]);
  if(!attacks.length&&mode!=='move')return end();
  if(attacks.includes(selected))attacks.unshift(...attacks.splice(attacks.indexOf(selected),1));
  if(mode!=='move')for(const k of attacks){
   const choice=f=>k.kind==='area'?s.areaChoice(k,f,f):s.targetPending(k,f);
   const foe=foes.find(f=>choice(f).valid);
   if(!foe){
    if(k===selected){
     if(!approachTargets.has(k))approachTargets.set(k,foes.find(f=>s.approachChoice(k,choice(f)).valid));
     const reachable=approachTargets.get(k);
     if(reachable)return tip('Tự tiến vào tầm','Chọn địch được đánh dấu để xem đường đi. Khi xác nhận, bạn sẽ bước tới vừa tầm rồi tấn công.',unit(reachable));
    }
    continue;
   }
   if(mode===k.id)return tip('Chọn mục tiêu','Chọn địch được đánh dấu. Bảng mục tiêu sẽ hiện Máu, hiệu ứng và tỉ lệ đánh trúng.',unit(foe));
   return tip(k.id==='attack'?'Đánh thường':'Dùng '+k.name,k.id==='attack'?'Chọn ô 2 trên thanh dưới. Đánh thường không tốn Năng lượng.':'Chọn ô '+k.key+' trên thanh dưới rồi chọn địch. Số trên ô sau khi dùng cho biết lượt hồi còn lại.',key(k.id));
  }
  if(hero.move<.25||!s.canUse(skills[0]))return end();
  if(mode!=='move'||!nav)return tip('Di chuyển đến gần địch','Dùng ô 1 để đi từng đoạn. Khi chọn địch hoặc vùng ngoài tầm, nhấn ✓ để tự tiến tới nếu còn đủ quãng đi.',key('move'));
  if(moveNav!==nav){
   moveNav=nav;moveTile=null;
   // Leave room for rounding and finger placement near a wall or the move limit.
   const tiles=s.moveOverlay(nav,hero.move).map(tile=>({
    tile,cost:Math.abs(s.dist(tile,foes[0])-1.2)+.08*s.dist(hero,tile)
   })).sort((a,b)=>a.cost-b.cost);
   for(const {tile} of tiles){
    if(!(s.routeTo(tile)?.length<=hero.move-.05))continue;
    if(!moveTile)moveTile=tile;
    if([[-1,-1],[-1,1],[1,-1],[1,1]].every(([x,y])=>
     s.routeTo({x:tile.x+x*.22,y:tile.y+y*.28})?.length<=hero.move)){
     moveTile=tile;break;
    }
   }
  }
  if(!moveTile)return end();
  return tip('Chọn điểm đến',pending?'Điểm cũ bị chắn hoặc quá xa. Chọn một điểm trong vùng di chuyển.':'Chạm mặt đất trong vùng di chuyển để xem đường đi. Vòng vàng là điểm gợi ý.',s.project(moveTile));
 }
 // Prefer an empty corner of the battlefield. Reserve the entire command bar,
 // including the second row of items on portrait phones.
 function placeCombatCard(w,b,primary,secondary){
  const field=$('#field').getBoundingClientRect();
  const rect=selector=>$(selector)?.getBoundingClientRect();
  const pad=8,bar=rect('#skills'),strip=rect('#turns'),inspector=rect('#battle-inspector');
  const floor=Math.min(innerHeight,bar?.height?bar.top:innerHeight)-pad;
  const arrow=primary&&new DOMRect(primary.left+primary.width/2-10,primary.top-26,20,26);
  const right=innerWidth-w-pad,bottom=floor-b;
  const left=Math.max(pad,field.left+pad),top=Math.max(pad,field.top+pad);
  const far=Math.min(right,field.right-w-pad),low=Math.min(bottom,field.bottom-b-pad);
  const spots=[[left,top],[far,top],[left,low],[far,low]];
  if(inspector?.width>=w){
   const side=inspector.left+(inspector.width-w)/2;
   spots.push([side,inspector.bottom-b-pad]);
  }
  spots.push([pad,bottom],[right,bottom],[pad,pad],[right,pad]);
  const units=Array.from(document.querySelectorAll('#unit-buttons [data-unit]'),a=>a.getBoundingClientRect());
  const centerHit=(r,x,y)=>r.left+r.width/2>x&&r.left+r.width/2<x+w&&r.top+r.height/2>y&&r.top+r.height/2<y+b;
  const controls=[primary,secondary,arrow,rect('#action-popover'),rect('#next-battle'),rect('#end-turn'),rect('#battle-fullscreen')];
  const camera=[rect('#arena-zoom'),rect('#arena-recenter')];
  if(camera[0]?.width)spots.push([camera[0].left-w-pad,top],[camera[0].left-w-pad,low]);
  let best=Infinity;
  for(const [x,y]of spots){
   const l=Math.max(pad,Math.min(right,x)),t=Math.max(pad,Math.min(bottom,y));
   const overlaps=r=>r?.width&&r.height&&l<r.right+pad&&l+w>r.left-pad&&t<r.bottom+pad&&t+b>r.top-pad;
   const cost=controls.filter(overlaps).length*100+units.filter(overlaps).length*5+units.filter(r=>centerHit(r,l,t)).length*10+
    camera.filter(overlaps).length*4+(overlaps(strip)?2:0)+(overlaps(inspector)?1:0);
   if(cost<best){
    best=cost;card.style.left=l+'px';card.style.top=t+'px';
    if(!cost)break;
   }
  }
 }
 function tick(){
  const s=state(),data=current(),recruiting=!!s.profile?.opening?.recruit;
  target=null;
  if(!data)return stop();
  if(s.activeView!=='battle')moveNav=moveTile=null;
  const dialog=$('dialog[open]:not(#journey-menu)');
  const inMemories=s.activeView==='quests'&&$('#quests-view [data-journal-tab="memory"][aria-pressed="true"]');
  if(inMemories||s.openingActive||s.battleTransition||s.partyFight||dialog||!$('#character-screen').hidden){host.hidden=true;last='';return;}
  const fullscreen=document.fullscreenElement;
  const parent=$('#journey-menu[open]')||(fullscreen&&fullscreen!==document.documentElement?fullscreen:document.body);
  if(host.parentNode!==parent)parent.append(host);
  const h=collapsed?{}:recruiting?recruitment(s,data):journey(s,data);
  host.hidden=!h;
  if(!h){last='';return;}
  const combatView=s.activeView==='battle';
  host.classList.toggle('combat-guide',combatView);
  host.classList.toggle('collapsed',collapsed);
  const reading=!collapsed&&!confirmSkip&&!combatView&&innerWidth<1400&&
   (!$('#quest-dialog').hidden||(!$('#world-modal').hidden&&!!$('#world-modal .npc-dialogue')));
  host.classList.toggle('reading',reading);
  if(collapsed){target=null;last='';return;}
  if(confirmSkip){
   target=null;
   Object.assign(h,{title:'Dừng hướng dẫn?',text:'Bạn vẫn giữ nhiệm vụ và có thể tự tiếp tục hành trình.',button:'Dừng hẳn',action:finish,anchor:null,drop:null});
  }
  const key=[h.step,h.title,h.text,h.button,combatView?innerWidth:0].join('|');
  const changed=key!==last;
  if(changed){
   last=key;
   const names=recruiting?recruitChapters:chapters;
   el('header b').textContent='Tân thủ  '+h.step+'/'+names.length+'  ·  '+names[h.step-1];
   el('h3').textContent=h.title;el('p').textContent=h.text;
   el('.fj-progress').style.setProperty('--done',h.step/names.length*100+'%');
   el('footer button:first-child').textContent=confirmSkip?'Quay lại':'Bỏ qua';
   next.hidden=!h.button;next.textContent=h.button||'';
  }
  next.onclick=h.action||null;
  const W=innerWidth,H=innerHeight;
  function mark(anchor,node){
   const a=typeof anchor==='string'?$(anchor):anchor;
   if(!a){node.hidden=true;return null;}
   const point=typeof a.x==='number'&&!a.nodeType;
   if(!point&&!visible(a)){node.hidden=true;return null;}
   if(changed&&node===focus&&!point&&!a.matches('[data-world-entity],[data-unit],.turn-token')){
    if(combatView&&a.closest('#battle-inspector'))$('#battle-inspector').scrollTop=0;
    // A quest footer stays in view. Scrolling to it would skip the NPC's opening lines.
    if(h.drag&&h.step===recruitChapters.length&&W<=720){
     const list=$('#equipment-list');
     list.scrollTop+=a.getBoundingClientRect().top-list.getBoundingClientRect().top-14;
     const goal=$(h.drop);
     goal.scrollIntoView({block:'center',behavior:'instant'});
     const end=a.getBoundingClientRect().bottom,begin=goal.getBoundingClientRect().top;
     window.scrollBy({top:Math.max(0,Math.min(begin-92,end-H+42)),behavior:'instant'});
     if(a.getBoundingClientRect().bottom>H)window.scrollBy({top:a.getBoundingClientRect().bottom-H+46,behavior:'instant'});
    }else if(!a.closest('#quest-dialog .world-dialog-actions'))a.scrollIntoView({block:recruiting&&!a.closest('nav,.app-navigation,#character-view')?'center':'nearest',inline:'nearest',behavior:'instant'});
   }
   let r=point?new DOMRect(a.x-13,a.y-13,26,26):a.getBoundingClientRect();
   if(combatView&&!point&&a.matches('.target-health,.arena-resource-line')){
    // The two resource rows share one outline so the arrows never overlap.
    const end=a.nextElementSibling.getBoundingClientRect();
    r=new DOMRect(r.left,r.top,r.width,end.bottom-r.top);
   }
   if(r.right<0||r.bottom<0||r.left>W||r.top>H){node.hidden=true;return null;}
   node.hidden=false;node.classList.toggle('pin',point||a.matches('[data-world-entity],[data-unit]'));
   Object.assign(node.style,{left:r.left-4+'px',top:r.top-4+'px',width:r.width+8+'px',height:r.height+8+'px'});
   return r;
  }
  const r=mark(h.anchor,focus),d=mark(h.drop,drop);
  hand.hidden=!(r&&d&&(h.step===2||h.drag));
  if(!hand.hidden){
   const x=r.left+r.width/2,y=r.top+r.height/2;
   hand.style.cssText='left:'+x+'px;top:'+y+'px;--dx:'+(d.left+d.width/2-x)+'px;--dy:'+(d.top+d.height/2-y)+'px';
  }
  if(reading){card.style.left='';card.style.top='';return;}
  const w=card.offsetWidth,b=card.offsetHeight,pad=12;
  const clamp=(a,limit)=>Math.max(pad,Math.min(limit-pad,a));
  let left=W-w-pad,top=H-b-pad;
  if(combatView)return placeCombatCard(w,b,r,d);
  if(r&&!target&&W>=760){
   left=r.right+24+w<W?r.right+24:r.left-w-24;
   if(left<pad){left=r.left;top=r.bottom+26+b<H?r.bottom+26:r.top-b-26;}
   else top=r.top+(r.height-b)/2;
  }
  if(recruiting&&h.step===recruitChapters.length&&r&&W>1080&&s.activeView==='character'){
   left=$('.sheet-panel').getBoundingClientRect().left;top=r.top-b/2;
  }
  if(visible($('#shop-exit'))&&r&&W>=760){
   left=r.left>w+80?r.left-w-95:r.right+30;top=r.bottom+b+45<H?r.bottom+22:r.top-b-22;
  }
  if(W<760||target){
   if(W<760)left=(W-w)/2;
   if(r&&r.top<top+b+18&&r.bottom>top-18)top=r.top>H/2?pad:H-b-pad;
  }
  for(const a of [r,d])if(a&&a.right>=left&&a.left<=left+w&&a.top<top+b+12&&a.bottom>top-12)top=a.top>b+30?a.top-b-25:a.bottom+25;
  if(recruiting&&h.step===recruitChapters.length&&h.drag&&W<=720&&d&&r&&r.top-d.bottom>b+32)top=r.top-b-30;
  card.style.left=clamp(left,W-w)+'px';card.style.top=clamp(top,H-b)+'px';
 }
 return {start,recruit};
}
root.RemnantTutorial={create,paint};
})(globalThis);
