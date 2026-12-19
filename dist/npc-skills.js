(function(root){
'use strict';
const R=root.RemnantRules;
// Four icons per kit, starting with the basic attack.
const ART_GROUPS={wolf:['beasts',0],bat:['beasts',1],crocodile:['beasts',2],bird:['beasts',3],guard:['raiders',0],archer:['raiders',1],mage:['raiders',2],lumberjack:['raiders',3],darktree:['cursed',0],poisonSoldier:['cursed',1],darkSorcerer:['cursed',2],alpha:['lords',0],krokk:['lords',1],racule:['lords',2]};
Object.assign(ART_GROUPS,{frontierThief:['frontier',0],frontierInfantry:['frontier',1],frontierArcher:['frontier',2],leopard:['frontier',3],greatBear:['frontier',4],bearCub:['frontier',5]});
Object.assign(ART_GROUPS,{flowerchomper:['mawles',1],silverlion:['mawles',2],monkey:['mawles',3]});
Object.assign(ART_GROUPS,{venomCobra:['cave',0],caveApe:['cave',1],caveBear:['cave',2]});
Object.assign(ART_GROUPS,{venomSpider:['deepcave',0],venomScorpion:['deepcave',1]});
['shadowLeopard','blackWolf','mutantCrab','stormRaptor','greatScorpion','littleScorpion'].forEach((kind,row)=>{ART_GROUPS[kind]=['beastvale',row];});
const TOMB_KINDS=['tombDigger','tombMage','tombBrawler','tombThief','tattankhamun','tombMummy'];
TOMB_KINDS.forEach((kind,row)=>{ART_GROUPS[kind]=['tomb',row];});
const ART_SHEETS={"beasts": {"rows": 4, "width": 1261, "height": 1247, "aspect": 1.0112269446672013}, "raiders": {"rows": 4, "width": 1448, "height": 1086, "aspect": 1.3333333333333333}, "cursed": {"rows": 3, "width": 1448, "height": 1086, "aspect": 1.0}, "lords": {"rows": 3, "width": 1448, "height": 1086, "aspect": 1.0}};
ART_SHEETS.frontier={rows:6,width:1142,height:1377,aspect:1142*6/(1377*4)};
ART_SHEETS.mawles={rows:4,width:1024,height:1024,aspect:1};
ART_SHEETS.cave={rows:3,width:1024,height:768,aspect:1};
ART_SHEETS.deepcave={rows:2,width:768,height:384,aspect:1};
ART_SHEETS.beastvale={rows:6,width:768,height:1152,aspect:1};
ART_SHEETS.tomb={rows:6,width:768,height:1152,aspect:1};
['westTamer','westHexer','westBreaker'].forEach((type,i)=>ART_GROUPS[type]=['west',i]);
['tideCrab','sandRay','reefSiren','ghostSailor'].forEach((type,i)=>ART_GROUPS[type]=['coast',i]);
['stormWolf','emberBoar','riftEye','thunderGuard'].forEach((type,i)=>ART_GROUPS[type]=['south',i]);
ART_SHEETS.south={rows:4,width:768,height:768,aspect:1};
// Tower kits have 2, 4 or 5 skills. Offsets include each unit's basic attack.
ART_SHEETS.tower={cols:3,rows:7,width:576,height:1344,aspect:1};
const TOWER_ART_START={goldHorn:0,silverHorn:4,towerKeeper:8,towerLance:13,towerBow:15,towerRetainer:17,towerArbalist:19};
ART_GROUPS.stoneMother=['stone',0];
ART_GROUPS.stoneChild=['stone',1];
ART_SHEETS.stone={rows:2,width:1024,height:512,aspect:2};
ART_GROUPS.orven=['orven',0];
ART_SHEETS.orven={rows:1,width:768,height:192,aspect:4};
ART_SHEETS.coast={rows:4,width:768,height:768,aspect:1};
ART_SHEETS.west={rows:3,width:768,height:576,aspect:1};
function artFor(atlas,index){const sheet=ART_SHEETS[atlas];return {atlas,index,...sheet,cols:sheet.cols||4,file:sheet.file||`skill-${atlas}.webp`};}
function kindFor(actor){return actor.rank==='miniboss'?(actor.archetype||'alpha'):actor.species==='wolf'?'wolf':actor.archetype||actor.id;}
// Both forms share a slot, balance row and cooldown. Keep per-eye state on the combatant.
const beamId='npc-riftEye-focus';
function beamForm(skill,ready){
 return {...skill,annihilation:ready,name:ready?'Tia Hủy Diệt':'Tia Hội Tụ',
  shape:ready?'cone':'line',angle:ready?Math.PI/6:undefined,
  art:{atlas:'south',file:'skill-rift-rays.webp',width:1024,height:512,cols:2,rows:1,index:ready?1:0}};
}
function beamAvailable(actor,skill){
 return skill.annihilation?actor.riftCharges===2&&actor.riftDue===actor.turnCount:actor.riftDue==null;
}
function resetBeam(actor,skill){
 actor.riftCharges=0;delete actor.riftDue;
 actor.cooldowns[beamId]=R.createCooldown(actor.turnCount,skill.cd);
 if(actor.kit)actor.kit=actor.kit.map(s=>s.id===beamId?beamForm(s,false):s);
}
function expireBeam(actor){
 if(actor.riftDue!=null&&actor.turnCount>=actor.riftDue){
  const beam=(actor.kit||kit(actor)).find(s=>s.id===beamId);
  if(beam)resetBeam(actor,beam);
 }
}
function resolveBeam(actor,skill,results){
 if(skill.annihilation){resetBeam(actor,skill);return;}
 const hits=new Set(results.filter(r=>r.hit).map(r=>r.target));
 actor.riftCharges=Math.min(2,(actor.riftCharges||0)+hits.size);
 if(actor.riftCharges===2){
  actor.riftDue=actor.turnCount+1;
  delete actor.cooldowns[beamId];
  if(actor.kit)actor.kit=actor.kit.map(s=>s.id===beamId?beamForm(s,true):s);
 }
}
function kit(actor){
 const kind=kindFor(actor),towerStart=TOWER_ART_START[kind];
 const [atlas,row]=ART_GROUPS[kind]||ART_GROUPS.guard;
 return reviseKit(actor,buildKit(actor)).map((skill,index)=>{
  const s={...skill,cost:(skill.cost||0)*5,art:towerStart==null?artFor(atlas,row*4+index):artFor('tower',towerStart+index)};
  const towerIcon=root.RemnantTowerFX?.key(actor,s);
  if(towerIcon)s.towerIcon=towerIcon;
  return s.id===beamId?beamForm(s,actor.riftCharges===2):s;
 });
}
function buildKit(actor){
 const lv=actor.level||1,n=lv-1,kind=kindFor(actor),type=actor.damageType||'physical',attr=type==='magic'?'innerPower':'strength',scale=actor.damageScale||1;
 const hit=(id,name,icon,range,cost,cd,min,max,status,coefficient=1)=>({id:`npc-${kind}-${id}`,name,icon,activation:'active',kind:'enemy',type:'action',range,cost,cd,damageType:type,[type]:{min:{[attr]:coefficient*scale,base:(min+.2*n)*scale},max:{[attr]:coefficient*scale,base:(max+.2*n)*scale}},...(status?{status:{requiresHit:true,...status}}:{})});
 const buff=(id,name,icon,e)=>({id:`npc-${kind}-${id}`,name,icon,activation:'active',kind:'self',type:'bonus',range:0,cost:2,cd:3,buffs:[e]});
 const basic={id:'attack',name:kind==='wolf'||kind==='alpha'?'Cắn xé':'Đánh thường',icon:actor.icon||'⚔',activation:'active',type:'action',cost:0,cd:0,kind:'enemy',range:actor.range||1.5,damageType:type,[type]:{min:{[attr]:.85*scale},max:{[attr]:1.05*scale}}};
 const withFist=(skill,portion=.23)=>({...skill,physical:{min:{innerPower:portion*scale},max:{innerPower:(portion+.07)*scale}}});
 const shield=(id,name,flat,ratio,cost,cd)=>({id:`npc-${kind}-${id}`,name,icon:'◇',activation:'active',kind:'self',type:'bonus',range:0,cost,cd,
  shieldFlat:flat,shieldHealth:ratio,shieldTurns:2});
 if(kind==='goldHorn')return [basic,
  {...hit('sword','Thất Tinh Bảo Kiếm','⚔',1.6,3,3,24,40,null,1.28),bladeVamp:{chance:50}},
  {...hit('gourd','Tử Kim Hồ Lô','◈',32,3,3,12,20,null,.6),type:'bonus',towerSpecial:true,gourd:{chance:50}},
  {...hit('ray','Kim Quang Trảm','✧',4.2,3,2,19,32,{type:'armorBreak',turns:2,chance:40,power:.15},1.1),shape:'line',width:.9,kind:'area'}];
 if(kind==='silverHorn')return [basic,
  hit('rope','Hoàng Kim Thừng','➰',5,3,2,18,30,{type:'root',turns:2,chance:65},1.18),
  {id:'npc-silverHorn-moon',name:'Ngân Quang Hồi Phục',icon:'✧',activation:'active',kind:'buff',type:'bonus',range:32,canSelf:true,cost:3,cd:2,towerSpecial:true,description:'Hồi 15% Máu tối đa cho người có tỉ lệ Máu thấp nhất trong hai anh em.'},
  {...hit('crescent','Ngân Nguyệt Phá','☾',4.5,3,3,16,32,{type:'slow',turns:2,chance:40,power:.4},1.08),kind:'area',radius:1.8}];
 if(kind==='towerKeeper')return [basic,
  {...hit('smash','Thiên Lôi Phá','ϟ',0,4,3,32,48,{type:'stun',turns:1,chance:35},1.25),kind:'self',radius:3},
  shield('aegis','Giáp Thiên Lôi',50,.085,4,5),
  {...buff('command','Hiệu Lệnh Thủ Tháp','⚑',{type:'npcStats',name:'Hiệu Lệnh Thủ Tháp',turns:2,statPercent:{strength:.2,accuracy:.15}}),cost:3,cd:5,npcAllies:true,allySpecies:['towerRetainer','towerArbalist']},
  {id:'npc-towerKeeper-bulwark',name:'Bất Động Minh Vương',icon:'♜',activation:'passive',npcPassive:true,kind:'self',type:'passive',range:0,cost:0,cd:0,description:'Mỗi Thủ Tháp Tuỳ Tùng còn sống giúp giảm 8% sát thương Vật lý và Phép phải nhận, tối đa 40%.'}];
 if(['towerLance','towerRetainer'].includes(kind))return [basic,hit('pierce','Kim Thương','⚔',2.4,3,2,12,26,{type:'armorBreak',turns:2,chance:40,power:.15},1.12)];
 if(['towerBow','towerArbalist'].includes(kind))return [basic,hit('bolt','Xuyên Tiễn','➶',5.5,3,3,14,24,{type:'slow',turns:2,chance:40,power:.4},1.15)];
 if(kind==='stormWolf')return [{...basic,name:'Nanh Sét'},
  hit('claw','Trảo Phóng Điện','ϟ',1.5,4,2,6,12,{type:'electricShock',turns:1,chance:40,power:.25}),
  {...hit('pounce','Lôi Ảnh Vồ','♞',3.8,5,4,8,14,{type:'slow',turns:1,chance:35,power:.25}),teleportToTarget:true,leap:true},
  {...buff('howl','Tru Gọi Giông','☾',{type:'npcFury',name:'Tru Gọi Giông',turns:2,power:.15}),cd:4}];
 if(kind==='emberBoar')return [{...basic,name:'Nanh Cong'},
  {...hit('charge','Húc Vỡ Trận','➤',3.6,5,4,8,14,{type:'stun',turns:1,chance:30}),teleportToTarget:true,leap:true},
  {...hit('stomp','Giậm Đất','✹',0,4,4,5,11,{type:'offBalance',turns:2,chance:40,power:.2}),kind:'area',radius:1.8},
  {...buff('armor','Giáp Huyết Mộc','◇',{type:'armorWard',name:'Giáp Huyết Mộc',turns:2,power:.2}),cd:4}];
 if(kind==='riftEye')return [{...basic,name:'Hư Không Đạn'},
  {...hit('rain','Mưa Tinh Thể','✦',4.5,5,4,6,12,{type:'slow',turns:1,chance:40,power:.25}),kind:'area',radius:1.6},
  {...hit('focus','Tia Hội Tụ','◈',3.5,4,2,5,10),kind:'area',width:1,riftMissing:.1},
  shield('ward','Màn Pha Lê',25,.1,4,6)];
 if(kind==='thunderGuard')return [{...basic,name:'Thiết Thủ'},
  {...hit('slam','Lôi Chấn','✹',0,4,4,7,14,{type:'stun',turns:1,chance:30}),kind:'area',radius:1.8},
  {...hit('bolt','Song Lôi','ϟ',3.5,5,4,8,13,{type:'electricShock',turns:1,chance:45,power:.25}),kind:'area',shape:'line',width:1},
  shield('core','Lõi Lôi Tháp',30,.12,4,6)];
 if(kind==='stoneMother')return [{...basic,name:'Thạch Quyền'},
  {...hit('slam','Chấn Địa','✹',0,6,4,14,22,{type:'stun',turns:1,chance:35},1.06),kind:'area',radius:2.2},
  hit('rock','Ném Cự Thạch','◆',4,5,2,12,18,{type:'offBalance',turns:2,chance:40,power:.2}),
  shield('core','Tâm Thạch',38,.075,5,6)];
 if(kind==='stoneChild')return [{...basic,name:'Cú Đấm Đá'},
  {...hit('rush','Lăn Xả','➤',3.2,4,4,6,10,{type:'offBalance',turns:1,chance:30,power:.2}),teleportToTarget:true,leap:true},
  {...hit('slam','Đá Nhọn','✹',0,4,4,4,9,{type:'slow',turns:1,chance:35,power:.25}),kind:'area',radius:1.5},
  {...buff('armor','Da Đá','◇',{type:'armorWard',name:'Da Đá',turns:2,power:.2}),cd:4}];
 if(kind==='orven')return [
  {...basic,name:'Đao Đoạt Hồn'},
  {...hit('anchor','Neo Đắm Tàu','⚓',3.5,4,4,10,16,{type:'pull',chance:45,fixedDistance:1.5,meleeRange:1.5},1.03),kind:'area',shape:'cone',angle:Math.PI/2},
  {...hit('salvo','Pháo Tử Hải','✹',5,5,4,16,24,{type:'burn',turns:2,chance:35},1.12),kind:'area',radius:1.55},
  shield('lantern','Đèn Gọi Hồn',38,.075,4,6)];
 if(kind==='tideCrab')return [{...basic,name:'Càng Sắt'},
  hit('crush','Nghiền Giáp','✹',1.5,4,4,8,14,{type:'armorBreak',turns:2,chance:35,power:.25},1.08),
  {...shield('guard','Giáp Triều',0,.12,4,6),tideGuard:true,description:'Giảm 50% sát thương khi còn khiên. Khiên vỡ gây Sát thương Phép bằng 20% Máu đã mất của từng địch trong 2,5 m. Từ lượt sau có thể xả sớm với 12%. Có thể né. Hết hạn không tạo sóng.'},
  {...hit('undertow','Triều Rút','≈',3.5,4,4,4,10,{type:'pull',chance:40,fixedDistance:1.5,meleeRange:1.5},.96),kind:'area',shape:'cone',angle:70*Math.PI/180}];
 if(kind==='sandRay')return [{...basic,name:'Roi Đuôi'},
  {...hit('sand','Cát Tạt','◡',2.5,4,4,6,11,{type:'blind',chance:30,turns:1}),kind:'area',shape:'cone',angle:70*Math.PI/180},
  {id:'npc-sandRay-dive',name:'Lặn Cát',activation:'active',type:'action',kind:'enemy',range:4,cost:4,cd:4,coastDelay:'dive',description:'Lặn đến đầu lượt sau, miễn hiệu ứng mới và không thể bị chọn trực tiếp. Chỉ nhận 25% sát thương diện rộng. Khóa hướng Phóng Gai.'},
  {...hit('spike','Phóng Gai','➶',4,0,0,10,16,{type:'bleed',chance:40,turns:2},1.24),kind:'area',shape:'line',width:1,activation:'passive',npcPassive:true,description:'Khi trồi lên, lao theo vệt cát thay cho đòn tấn công.'}];
 if(kind==='reefSiren')return [{...basic,name:'Âm Châu'},
  {...hit('song','Khúc Triều Xuống','♫',4,4,4,6,12,{type:'slow',turns:1,chance:35,power:.3}),kind:'area',radius:1.5},
  {...hit('shell','Dư Âm Vỏ Ốc','◉',4,5,6,11,18,{type:'silence',turns:1,chance:30},1.2),kind:'area',radius:2,coastDelay:'shell',description:'Đặt ốc phát nổ đầu lượt sau. Một đòn trúng sẽ phá ốc.'},
  {id:'npc-reefSiren-echo',name:'Hồi Âm',activation:'passive',npcPassive:true,description:'Nhận Khiên Ảo bằng 8% Máu tối đa trong 1 lượt nếu Dư Âm Vỏ Ốc trúng ít nhất một địch.'}];
 if(kind==='ghostSailor')return [{...basic,name:'Đao Rỉ'},
  {...hit('rend','Trảm Phách','⚔',1.5,4,2,5,10,null,.83),magic:{min:{strength:.3*scale},max:{strength:.38*scale}}},
  {...hit('wave','Lưỡi Sóng','≈',3,4,4,4,9),physical:undefined,magic:{min:{base:12*scale,strength:.95*scale},max:{base:17*scale,strength:1.05*scale}},damageType:'magic',kind:'area',shape:'line',width:1},
  {id:'npc-ghostSailor-steal',name:'Đoạt Bóng',activation:'passive',npcPassive:true,description:'Kỹ năng trúng có 35% cướp tối đa 10 điểm Né tránh trong 2 lượt. Chỉ giữ của một mục tiêu. Hoàn trả khi hết hạn hoặc bị hạ.'}];
 if(kind==='westTamer')return [{...basic,name:'Roi Da Thú',range:2},
  {...hit('sweep','Cuồng Tiên Quét Trận','◡',2.5,4,4,6,10,{type:'offBalance',turns:1,chance:30,power:.2}),kind:'area',shape:'cone',angle:2*Math.PI/3},
  hit('fang','Lang Nha Truy Liệp','♞',3,4,4,5,10,{type:'bleed',turns:2,chance:45}),
  {...buff('howl','Tiếng Hú Hoang Dã','☾',{type:'npcStats',name:'Tiếng Hú Hoang Dã',turns:2,statFlat:{armorPenetration:25}}),cd:4}];
 if(kind==='westHexer')return [{...basic,name:'Ma Linh Đạn',range:4},
  {...hit('siphon','Đoạt Linh Chú','✧',4,3,4,4,8,null,.9),westDrain:{chance:50,ratio:.12}},
  hit('lance','Tà Linh Xuyên Tâm','✦',4,5,4,10,15,null,1.25),
  {...shield('ward','Ma Văn Hộ Trận',0,.15,4,6),buffs:[{type:'factoryWard',name:'Ma Văn Hộ Trận',polarity:'positive',turns:2,statusResistance:.35}],description:'Giảm 35% xác suất nhận hiệu ứng bất lợi trong 2 lượt.'}];
 if(kind==='westBreaker')return [{...basic,name:'Thiết Quyền'},
  {...hit('smash','Bạo Quyền Liệt Địa','✹',0,4,4,6,10,{type:'stun',turns:1,chance:35}),kind:'area',radius:1.7},
  {id:'npc-westBreaker-rage',name:'Cuồng Nộ Tích Tụ',activation:'passive',npcPassive:true,turns:3},
  {...buff('thirst','Khát Máu Man Hoang','♥',{type:'npcStats',name:'Khát Máu Man Hoang',turns:2,statFlat:{omniVamp:10}}),cd:4,woundedVamp:20}];
 if(kind==='shadowLeopard')return [{...basic,name:'Vệt Trảo Huyền'},
  {...hit('pounce','Vồ Qua Mành Lá','♞',3.8,5,4,4,9,{type:'slow',turns:1,chance:35,power:.22},1.06),teleportToTarget:true,leap:true},
  hit('rootclaw','Trảo Vướng Rễ','✦',1.5,4,3,3,8,{type:'slow',turns:2,chance:60,power:.32},1),
  {...buff('brush','Lẩn Dưới Tán Rậm','◇',{type:'evasionBuff',name:'Lẩn Dưới Tán Rậm',turns:2,amount:9}),cost:3,cd:4}];
 if(kind==='blackWolf')return [{...basic,name:'Nanh Đen'},
  {...hit('drain','Ngoạm Đoạt Máu','♞',1.5,4,3,4,9,null,1.04),drain:.3},
  hit('bleed','Liệt Nanh Xé Mạch','✦',1.5,4,4,3,7,{type:'bleed',turns:2,chance:60},.98),
  {...buff('howl','Tru Bóng Đêm','☽',{type:'preyStrike',name:'Tru Bóng Đêm',turns:2,power:.18}),cost:3,cd:4}];
 if(kind==='mutantCrab')return [{...basic,name:'Kìm Linh Triều'},
  hit('break','Cặp Kìm Nứt Mạch','◆',1.5,4,3,3,8,{type:'resistBreak',turns:2,chance:55,power:.18},1.02),
  shield('shell','Mai Ngọc Che Thân',36,.085,4,4),
  hit('repel','Húc Kìm Dập Sóng','◈',1.5,4,4,4,8,{type:'knockback',turns:0,chance:60,distance:1.15},.98)];
 if(kind==='stormRaptor')return [{...basic,name:'Vũ Điện Xạ'},
  {...hit('rain','Vũ Lôi Trút Bầy','✦',4,5,4,4,8,{type:'electricShock',turns:1,chance:45,power:.25},.86),kind:'area',radius:1.65},
  hit('bolt','Hắc Dực Dẫn Lôi','ϟ',4,4,3,5,9,{type:'electricShock',turns:1,chance:65,power:.25},1.02),
  {...buff('gale','Giang Cánh Gọi Gió','◇',{type:'evasionBuff',name:'Giang Cánh Gọi Gió',turns:2,amount:8}),cost:3,cd:4}];
 if(kind==='greatScorpion')return [{...basic,name:'Càng Đá Bổ'},
  {...hit('sweep','Phiến Càng Rẽ Đất','◉',2.6,5,3,7,14,{type:'knockback',turns:0,chance:45,distance:.85},.93),kind:'area',shape:'cone',angle:85*Math.PI/180},
  hit('repel','Tiêu Cọc Hất Văng','◆',1.5,4,3,9,15,{type:'knockback',turns:0,chance:70,distance:1.5},1.07),
  shield('carapace','Mai Hổ Phách',72,.065,5,5)];
 if(kind==='littleScorpion')return [{...basic,name:'Kẹp Hạt Non'},
  hit('sting','Hạt Châm Lá Chết','◆',1.5,3,2,3,6,{type:'poison',turns:2,chance:35},.9),
  hit('clamp','Kẹp Tắc Bước','✦',1.5,4,3,2,5,{type:'slow',turns:1,chance:40,power:.22},.88),
  buff('ward','Mai Non Đón Đòn','◇',{type:'armorWard',name:'Mai Non Đón Đòn',turns:2,power:.13})];
 if(kind==='tombDigger')return [{...basic,name:'Vung Xẻng'},
  hit('shovel','Bổ Xẻng','⚒',1.5,3,2,3,6,{type:'offBalance',turns:1,chance:45,power:.2}),
  hit('ram','Quật Cán Xẻng','✦',1.5,4,3,2,5,{type:'knockback',turns:0,chance:50,distance:1}),
  buff('brace','Trụ Chân','◇',{type:'armorWard',name:'Trụ Chân',turns:2,power:.15})];
 if(kind==='tombMage')return [{...basic,name:'Tia Cổ Tự'},
  hit('inscript','Ấn Cổ Văn','◈',4.5,3,2,3,6,{type:'resistBreak',turns:2,chance:45,power:.15}),
  {...hit('sand','Mưa Cát Cổ Mộ','✦',4,4,3,2,6,{type:'blind',turns:1,chance:35,power:.15},.9),kind:'area',radius:1.45},
  {...buff('ward','Phù Văn Hộ Thể','◇',{type:'npcStats',name:'Phù Văn Hộ Thể',turns:2,statPercent:{magicResist:.18}}),cost:3,cd:4}];
 if(kind==='tombBrawler')return [withFist({...basic,name:'Quyền Phù Văn'}),
  withFist(hit('fist','Hắc Quyền','✦',1.5,3,2,3,6,{type:'weakness',turns:1,chance:35,power:.15}),.26),
  withFist({...hit('smash','Chấn Quyền','◉',0,4,3,1,5,null,.79),kind:'self',radius:1.65},.18),
  buff('fury','Gồng Quyền','◇',{type:'preyStrike',turns:2,power:.13})];
 if(kind==='tombThief')return [{...basic,name:'Song Dao'},
  {...hit('ambush','Ẩn Bộ Đột Kích','◈',4,4,3,3,7,null,1.06),teleportToTarget:true},
  hit('cut','Lưỡi Dao Chớp','✦',1.5,3,2,3,5,{type:'bleed',turns:2,chance:40}),
  buff('smoke','Lẩn Trong Bụi','◇',{type:'evasionBuff',name:'Lẩn Trong Bụi',turns:2,amount:9})];
 if(kind==='tattankhamun')return [withFist({...basic,name:'Trượng Vương Mộ',status:{type:'disease',turns:2,chance:35,requiresHit:true}},.25),
  withFist(hit('bind','Băng Vải Đoạt Hồn','◈',4.8,4,3,2,6,{type:'pull',turns:0,chance:35,fixedDistance:2},.83),.14),
  withFist({...hit('wrath','Chấn Mộ','◉',0,5,4,4,8,{type:'stun',turns:1,chance:40},.93),kind:'self',radius:2.2},.21),
  {id:'npc-tattankhamun-summon',name:'Triệu Hồi Hộ Mộ',icon:'♟',kind:'self',activation:'active',type:'bonus',range:0,cost:4,cd:5,
   npcSummon:'tombMummy',description:'Triệu hồi một Xác Ướp Hộ Mộ yếu ở vị trí trống bên cạnh. Tối đa một tay sai còn sống.'}];
 if(kind==='tombMummy')return [{...basic,name:'Vuốt Vải Liệm'},
  hit('claw','Vuốt Mục Rữa','✦',1.5,3,2,1,3,{type:'disease',turns:1,chance:15},.85),
  hit('shove','Xô Ngã','◈',1.5,4,3,1,3,null,.94),buff('wrap','Quấn Băng','◇',{type:'armorWard',name:'Quấn Băng',turns:1,power:.1})];
 if(kind==='venomCobra')return [
  {...basic,name:'Độc Tiễn'},
  hit('fang','Nọc Xà Đâm Xuyên','◈',4.8,3,2,4,7,{type:'poison',turns:2,chance:40},1),
  {...hit('cloud','Độc Vụ Thủy Động','◉',4,5,4,3,6,{type:'resistBreak',turns:2,chance:30,power:.15},.87),kind:'area',radius:1.4},
  {...buff('coil','Xà Hành','◎',{type:'evasionBuff',name:'Xà Hành',turns:2,amount:8}),cost:4,cd:4,npcDash:1.8}
 ];
 if(kind==='caveApe')return [
  {...basic,name:'Quyền Hầu'},
  hit('slam','Chấn Quyền','✦',1.5,4,3,4,7,{type:'stun',turns:1,chance:30},1.03),
  hit('stone','Ném Thạch Vụn','◈',2.5,3,2,2,5,{type:'offBalance',turns:1,chance:35,power:.2},.87),
  {...buff('guard','Thế Thủ Hắc Mao','◇',{type:'npcStats',turns:2,statPercent:{armor:.15,evasion:.1}}),cost:3,cd:4}
 ];
 if(kind==='caveBear')return [
  {...basic,name:'Hùng Trảo'},
  hit('charge','Húc Vai Đá','✦',1.5,3,3,2,6,{type:'knockback',turns:0,chance:35,distance:1},.98),
  {...hit('roar','Hùng Hống','◉',1.5,4,4,1,4,{type:'weakness',turns:2,chance:40,power:.15},.8),kind:'area',radius:1.3},
  {...buff('pelt','Da Gấu Dày','◇',{type:'armorWard',name:'Da Gấu Dày',turns:2,power:.16}),cost:3,cd:4}
 ];
 if(kind==='venomSpider')return [
  {...basic,name:'Độc Châm'},
  hit('web','Tơ Khóa Chân','✦',4.8,3,3,1,4,{type:'root',turns:1,chance:60},.68),
  hit('spit','Phun Nọc','◈',4.4,4,3,3,6,{type:'poison',turns:2,chance:50},.94),
  {...hit('lunge','Đu Tơ Vồ Mồi','◌',5.5,4,4,3,6,null,.96),teleportToTarget:true,leap:true,
   description:'Đu tơ đến vị trí trống cạnh mục tiêu rồi tấn công.'}
 ];
 if(kind==='venomScorpion')return [
  {...basic,name:'Kẹp Nọc',targetHealthDamage:.04},
  hit('pinch','Càng Siết','✦',1.5,3,2,3,6,{type:'slow',turns:1,chance:60,power:.3},.98),
  hit('sting','Chích Độc','◈',1.5,4,3,4,7,{type:'poison',turns:2,chance:55},1.04),
  {...buff('shell','Giáp Mai Ngọc','◇',{type:'npcStats',name:'Giáp Mai Ngọc',turns:2,statPercent:{armor:.15,magicResist:.15}}),cost:3,cd:4}
 ];
 if(kind==='frontierThief')return [basic,{...hit('blink','Ảnh Bộ Đột Kích','◈',4.5,4,3,3,7,null,1),teleportToTarget:true,overWalls:true},hit('rend','Dao Găm Phá Giáp','⚔',1.5,3,2,3,6,{type:'armorBreak',turns:2,chance:45,power:.2},1.05),buff('veil','Màn Khói Biên Ải','◈',{type:'evasionBuff',turns:2,amount:9})];
 if(kind==='frontierInfantry')return [basic,hit('repel','Trảm Kích Đẩy Lùi','⚔',1.5,4,3,4,8,{type:'knockback',turns:0,chance:55,distance:1.5},1.05),{...hit('sweep','Hoành Kiếm','◉',1.5,3,2,2,5,null,.9),kind:'area',radius:1.2},buff('guard','Phòng Tuyến Thép','◇',{type:'armorWard',turns:2,power:.2})];
 if(kind==='frontierArcher')return [basic,{...hit('pierce','Tên Xuyên Giáp','➶',5,3,2,3,6,null,1.05),ignoreArmor:.12},hit('wound','Tên Gai Rách Thịt','➶',4.5,4,3,2,5,{type:'wounded',turns:2,chance:50,power:.3},.95),buff('focus','Mắt Ưng Biên Giới','◎',{type:'precision',turns:2,accuracy:8,critBonus:5})];
 if(kind==='leopard')return [{...basic,name:'Nanh Báo Đốm'},hit('bite','Cắn Xé Chảy Máu','♞',1.5,3,2,3,6,{type:'bleed',turns:2,chance:45},1.05),{...hit('pounce','Vồ Săn Mồi','♞',3.5,4,3,2,5,{type:'slow',turns:1,chance:35,power:.25},.95),teleportToTarget:true,leap:true},buff('hunt','Bản Năng Săn Mồi','◎',{type:'nextStrike',turns:2,power:.2})];
 if(kind==='greatBear')return [{...basic,name:'Đại Hùng Trảo'},{...hit('pounce','Đại Hùng Vồ Mồi','♟',4,5,3,5,9,{type:'stun',turns:1,chance:50},1.05),teleportToTarget:true,leap:true},hit('roar','Chấn Hống','◉',1.5,4,3,3,7,{type:'accuracyDown',turns:2,chance:45,amount:12},.85),{...buff('hide','Da Gấu Cổ Đại','◇',{type:'armorWard',turns:2,power:.2}),cd:4}];
 if(kind==='bearCub')return [{...basic,name:'Tiểu Hùng Trảo'},hit('claw','Vuốt Rách','♟',1.5,3,2,3,6,{type:'bleed',turns:2,chance:30},1.05),hit('slam','Húc Vai','✦',1.5,4,3,2,5,{type:'knockback',turns:0,chance:35,distance:1},.95),buff('hide','Da Gấu Dày','◇',{type:'armorWard',turns:2,power:.15})];
 if(kind==='bird')return [basic,hit('peck','Mỏ Xé','➶',1.5,3,2,2,5,{type:'bleed',turns:2,chance:25}),hit('eyes','Mổ Mắt','◈',1.5,3,3,1,3,{type:'blind',turns:1,chance:25,power:.25},.85),buff('wings','Cánh Biến Dị','➶',{type:'evasionBuff',turns:2,amount:8})];
 if(kind==='poisonSoldier')return [basic,hit('blade','Lưỡi Kiếm Nhiễm Độc','⚔',1.5,3,2,3,6,{type:'poison',turns:2,chance:30}),hit('grip','Đòn Bệnh Hoạn','✦',1.5,4,3,2,5,{type:'disease',turns:2,chance:25},.95),buff('guard','Thế Thủ Rệu Rã','◇',{type:'armorWard',turns:2,power:.2})];
 if(kind==='darkSorcerer')return [basic,hit('curse','Hắc Chú','☽',4.5,3,2,3,6,{type:'silence',turns:1,chance:25}),{...hit('burst','Bùng Nổ Hắc Ám','◉',4,5,3,2,5,{type:'weakness',turns:2,chance:30,power:.15},.85),kind:'area',radius:1.5},{id:'npc-darkSorcerer-ward',name:'Màn Chắn U Hồn',icon:'◇',activation:'active',kind:'self',type:'bonus',range:0,cost:3,cd:3,shieldFlat:Math.floor((14+lv*2)*scale),shieldTurns:2}];
 if(kind==='racule')return [basic,{...hit('drain','Nanh Ác Thần','◭',1.5,4,2,4,8,{type:'bleed',turns:2,chance:35},1.05),drain:.25},{...hit('screech','Tiếng Thét Đêm Tàn','◉',2.5,5,3,3,6,{type:'silence',turns:1,chance:30},.8),kind:'area',radius:1.5},{...buff('night','Cánh Đêm Bất Diệt','☽',{type:'evasionBuff',turns:2,amount:10}),cd:4}];
 if(kind==='bat')return [basic,{...hit('drain','Cắn Hút Máu','☽',1.5,3,2,2,4,{type:'bleed',turns:2,chance:25}),drain:.2},hit('shriek','Tiếng Rít Quỷ Dị','◭',1.5,3,3,1,3,{type:'blind',turns:1,chance:25,power:.2},.85),buff('wings','Cánh Đêm','◈',{type:'evasionBuff',turns:2,amount:6})];
 if(kind==='crocodile')return [basic,hit('venom','Nanh Nhiễm Độc','◆',1.5,3,2,2,5,{type:'poison',turns:2,chance:30}),hit('maul','Ngoạm Bệnh','♞',1.5,4,3,3,6,{type:'disease',turns:2,chance:25},1.05),buff('hide','Da Sần','◇',{type:'armorWard',turns:2,power:.2})];
 if(kind==='lumberjack')return [basic,hit('cleave','Bổ Rìu','⚒',1.5,3,2,3,6,{type:'bleed',turns:2,chance:25},1.05),hit('bash','Cán Rìu','✦',1.5,3,3,1,3,{type:'stun',turns:1,chance:20},.85),buff('rage','Cuồng Rìu','⚔',{type:'nextStrike',turns:2,power:.2})];
 if(kind==='darktree')return [basic,hit('roots','Rễ Hắc Ám','♠',4,3,2,2,4,{type:'root',turns:1,chance:30},.95),{...hit('spores','Bào Tử Độc','◉',3.5,4,3,2,5,{type:'poison',turns:2,chance:25},.85),kind:'area',radius:1.2},{id:'npc-darktree-bark',name:'Vỏ Cây U Ám',icon:'◇',activation:'active',kind:'self',type:'bonus',range:0,cost:2,cd:3,shieldFlat:Math.floor((12+lv*2)*scale),shieldTurns:2}];
 if(kind==='krokk')return [basic,hit('maul','Hàm Vương Nhiễm Bệnh','◆',1.5,3,2,4,7,{type:'disease',turns:2,chance:35},1.05),{...hit('tail','Quật Đuôi Độc','◉',1.5,4,3,2,5,{type:'poison',turns:2,chance:35},.85),kind:'area',radius:1.5},{...buff('scales','Vảy Chúa Tể','◇',{type:'armorWard',turns:2,power:.25}),cd:4}];
 if(kind==='alpha')return [basic,hit('rend','Nanh Xé Giáp','♞',1.5,3,2,3,6,{type:'armorBreak',turns:2,chance:35,power:.15},1.05),{...hit('roar','Gầm Chấn Động','◉',2,4,3,2,5,{type:'slow',turns:1,chance:35,power:.3},.85),kind:'area',radius:1.3},{...buff('hunt','Cuồng Săn','☽',{type:'nextStrike',turns:2,power:.2}),cd:4,buffs:[{type:'nextStrike',turns:2,power:.2},{type:'armorWard',turns:2,power:.1}]}];
 if(kind==='wolf')return [basic,hit('bite','Vết Cắn Sâu','♞',1.5,2,2,1,3,{type:'bleed',turns:2,chance:25},1),hit('pounce','Vồ Mồi','➶',1.5,3,3,3,5,{type:'slow',turns:1,chance:25,power:.3},1.05),buff('howl','Tiếng Tru Săn Mồi','☽',{type:'nextStrike',turns:2,power:.15})];
 if(kind==='archer')return [basic,hit('aim','Phát Bắn Nhắm','➶',5,3,2,2,4,null,1.05),hit('snare','Tên Cản Bước','⌘',4,3,3,1,3,{type:'slow',turns:1,chance:30,power:.3},.9),buff('focus','Tập Trung','◎',{type:'precision',turns:2,accuracy:5+.1*n,critBonus:5})];
 if(kind==='mage')return [basic,hit('fire','Đốm Lửa Hoang','♨',4.5,3,2,2,4,{type:'burn',turns:2,chance:25}),{...hit('pulse','Xung Phép','◉',4,4,3,1,3,null,.9),kind:'area',radius:1.1},{id:'npc-mage-ward',name:'Màn Chắn Phép',icon:'◇',activation:'active',kind:'self',type:'bonus',range:0,cost:2,cd:3,shieldFlat:Math.floor((10+lv*2)*scale),shieldTurns:2}];
 return [basic,hit('slash','Chém Mạnh','⚔',1.5,3,2,2,4,null,1.05),hit('bash','Đòn Choáng','✦',1.5,3,3,1,2,{type:'stun',turns:1,chance:20},.85),buff('guard','Thế Thủ','♜',{type:'armorWard',turns:2,power:.15})];
}

// Revised authored kits. Group damage scaling is applied once to damage, not to effects.
function reviseKit(actor,skills){
 const k=kindFor(actor),K=actor.damageScale||1,n=(actor.level||1)-1,t=actor.damageType||'physical',attr=t==='magic'?'innerPower':'strength';
 const range=(i,lo,hi)=>{skills[i][t].min[attr]=lo*K;skills[i][t].max[attr]=hi*K;};
 const support=(i,name,cost,cd,effects)=>Object.assign(skills[i],{name,cost,cd,buffs:effects});
 if(k==='guard'){range(0,.9,1);skills[1].status={type:'armorBreak',turns:1,chance:15,power:.15,requiresHit:true};skills[2].status.chance=25;support(3,'Thế Thủ',2,3,[{type:'armorWard',name:'Thế Thủ',turns:2,power:.12}]);}
 if(k==='archer'){skills[1].pierceProc={chance:25,power:.1};skills[3].buffs[0].name='Tập Trung';}
 if(k==='mage'){range(2,.95,1.05);skills[3].cost=4;skills[3].cd=4;}
 if(k==='wolf'){range(0,.875,1.025);support(3,'Tiếng Tru Săn Mồi',2,3,[{type:'preyStrike',turns:2,power:.12}]);}
 if(k==='alpha'){skills[0].name='Nanh Vương';range(0,.925,1.075);support(3,'Cuồng Săn',4,4,[{type:'npcFury',name:'Cuồng Săn',turns:2,power:.2}]);}
 if(k==='bat'){range(0,.825,1);skills[1].drain=.1;support(3,'Cánh Đêm',3,4,[{type:'evasionBuff',name:'Cánh Đêm',turns:2,amount:8}]);}
 if(k==='crocodile'){range(0,.95,1.03);skills[0].status={type:'poison',turns:1,chance:10,requiresHit:true};support(3,'Da Sần',3,4,[{type:'npcStats',name:'Da Sần',turns:2,statPercent:{armor:.15}}]);}
 if(k==='darktree'){range(0,.925,1.025);skills[2].cost=3;skills[3].cost=4;skills[3].cd=4;}
 if(k==='lumberjack'){range(0,.95,1.05);skills[2].cd=4;support(3,'Cuồng Rìu',3,3,[{type:'preyStrike',name:'Cuồng Rìu',turns:2,power:.2}]);}
 if(k==='krokk'){skills[2].cost=3;support(3,'Vảy Chúa Tể',4,4,[{type:'armorWard',name:'Vảy Chúa Tể',turns:2,power:.2}]);}
 if(k==='bird')support(3,'Cánh Biến Dị',2,3,[{type:'evasionBuff',name:'Cánh Biến Dị',turns:2,amount:10}]);
 if(k==='darkSorcerer'){delete skills[3].shieldFlat;support(3,'Màn Chắn',3,3,[{type:'npcStats',name:'Màn Chắn',turns:2,statPercent:{magicResist:.15,evasion:.15}}]);}
 if(k==='poisonSoldier')support(3,'Thế Thủ',3,3,[{type:'npcStats',name:'Thế Thủ',turns:2,statPercent:{armor:.2}}]);
 if(k==='racule'){range(2,.88,.95);skills[0].secondaryMissing={ratio:.04,minimum:2};support(3,'Cánh Đêm Bất Diệt',4,5,[{type:'npcStats',name:'Cánh Đêm Bất Diệt',turns:2,statFlat:{evasion:10,speed:.5,omniVamp:10}}]);}
 if(k==='frontierArcher'){range(0,.875,1.1);skills[1].status={type:'armorBreak',turns:2,chance:25,power:.2,requiresHit:true};support(3,'Chí Mạng Tiễn',3,3,[{type:'precision',name:'Chí Mạng Tiễn',turns:2,accuracy:8,critBonus:10}]);}
 if(k==='frontierInfantry'){range(0,.88,1.035);skills[1].name='Trảm Kích';range(2,.9,.925);support(3,'Giáp Thép',3,4,[{type:'npcStats',name:'Giáp Thép',turns:2,statPercent:{armor:.175,evasion:.175}}]);}
 if(k==='frontierThief'){range(0,.95,1.075);skills[0].pierceProc={chance:20,power:.12};skills[1].cost=3;skills[2].cost=4;skills[2].status.chance=35;support(3,'Nhịp Độ Chết Người',4,4,[{type:'precision',name:'Nhịp Độ Chết Người',turns:2,accuracy:0,critBonus:10,critDamage:15}]);}
 if(k==='leopard'){range(0,.9,1.05);support(3,'Bản Năng Săn Mồi',3,4,[{type:'npcPredator',turns:2,healthRatio:.06}]);}
 if(k==='bearCub')support(3,'Ngửi Mùi Máu',4,3,[{type:'npcFury',name:'Ngửi Mùi Máu',turns:2,power:.1,executePower:.2}]);
 if(k==='greatBear'){range(0,.93,1);skills[1].status.chance=30;range(2,.925,.925);support(3,'Bầy Gấu Hung Bạo',4,5,[{type:'npcStats',name:'Hung Bạo',turns:2,statPercent:{accuracy:.1},statFlat:{armorPenetration:12}}]);skills[3].npcAllies=true;skills[3].allySpecies=['greatBear','bearCub'];}
 return ['flowerchomper','silverlion','monkey'].includes(k)?mawlesKit(actor):skills;
}
function mawlesKit(actor){const k=kindFor(actor),K=actor.damageScale||1,magic=k==='flowerchomper',t=magic?'magic':'physical',attr=magic?'innerPower':'strength';
 const hit=(id,name,range,cost,cd,lo,hi,extra={})=>({id:id==='attack'?id:`npc-${k}-${id}`,name,icon:magic?'✿':k==='silverlion'?'♞':'➶',activation:'active',kind:'enemy',type:'action',damageType:t,range,cost,cd,[t]:{min:{[attr]:lo*K},max:{[attr]:hi*K}},...extra});
 const bonus=(id,name,cost,cd,extra)=>({id:`npc-${k}-${id}`,name,icon:'✦',activation:'active',kind:'self',type:'bonus',range:0,cost,cd,...extra});
 if(k==='flowerchomper')return [hit('attack','Hà Hoa Giảo',1.8,0,0,.925,1,{status:{type:'lotusWeakness',turns:2,chance:15,requiresHit:true,power:.03,maxStacks:4}}),hit('vines','Dây Leo Gai',2,3,2,.95,1.05,{kind:'area',shape:'cone',angle:65*Math.PI/180,status:{type:'thornScar',turns:2,chance:25,requiresHit:true}}),bonus('mirage','Huyễn Thảo',5,5,{npcHeal:{missingRatio:.12,minimum:5},range:3,npcAllyTarget:true,kind:'buff',buffs:[{type:'npcStats',name:'Huyễn Thảo',turns:2,statPercent:{magicResist:.12}}]}),hit('thorn','Độc Thứ',4,4,3,.975,1.075,{status:{type:'poison',turns:2,chance:25,requiresHit:true}})];
 if(k==='silverlion')return [hit('attack','Bạch Sư Trảo',1.5,0,0,.85,1.05,{pierceProc:{chance:30,power:.175}}),hit('fang','Liệt Thú Nha',1.5,3,3,.875,1.075,{targetHealthDamage:.04*K,npcHitHeal:{flat:18,healthRatio:.04}}),bonus('pack','Bầy Đàn Thiện Chiến',4,4,{npcAllies:true,radius:2.2,buffs:[{type:'preyStrike',turns:2,power:.15}]}),{id:'npc-silverlion-vengeance',name:'Báo Thù',icon:'♞',activation:'passive',npcPassive:true,vengeance:{strength:.15,critChance:10}}];
 return [hit('attack','Phi Thạch',4,0,0,.85,1),hit('spear','Ném Lao Nhọn',4,2,2,.925,1.075,{status:{type:'armorBreak',turns:2,chance:25,power:.2,requiresHit:true}}),hit('banana','Đặc Sản Hầu Gia',4,4,3,.9,1,{status:{type:'offBalance',turns:2,chance:35,power:.2,requiresHit:true}}),bonus('stride','Thân Pháp Nhanh Nhẹn',4,4,{npcDash:2,buffs:[{type:'npcStats',name:'Thân Pháp',turns:2,statFlat:{speed:.5,critChance:10},statPercent:{evasion:.15}}]})];
}
function prepareAttack(source,target,skill,ctx,{preview=false}={}){if(!source.foeType&&!skill.memoryCopy)return skill;let out={...skill};if(out.pierceProc){out={...out,npcPierceBonus:(!preview&&(ctx.random||Math.random)()*100<out.pierceProc.chance?out.pierceProc.power:0)};}
 if(out.annihilation){
  const bonus=Math.max(0,target.maxhp-target.hp)*out.riftMissing;
  const add=part=>({...part,base:(part.base||0)+bonus});
  out.magic={min:add(out.magic.min),max:add(out.magic.max)};
 }
 if(out.secondaryMissing){const n=Math.max(out.secondaryMissing.minimum,(target.maxhp-target.hp)*out.secondaryMissing.ratio);out.secondary={type:'magic',min:n,max:n};}
 if(source.buffs?.npcPredator)out.targetHealthDamage=(out.targetHealthDamage||0)+source.buffs.npcPredator.healthRatio*(source.damageScale||1);return out;}
function onHit(source,target,skill,ctx){
 if(source.foeType==='ghostSailor')root.RemnantCoast.steal(source,target,skill,ctx);
 const C=root.RemnantCombat;
 if(source.foeType==='westBreaker'&&skill.damageType){
  const stacks=source.buffs.westRage?.stacks||0;
  if(stacks===3)delete source.buffs.westRage;
  else C.applyEffect(source,source,{type:'westRage',name:'Cuồng Nộ Tích Tụ',polarity:'positive',turns:source.kit?.find(s=>s.id==='npc-westBreaker-rage')?.turns??3,stacks:stacks+1},ctx,{roll:false});
 }
 if(skill.westDrain&&target.mana>0&&(ctx.random||Math.random)()*100<skill.westDrain.chance){
  const amount=C.restoreEnergy(source,target.mana*skill.westDrain.ratio,ctx);
  if(amount>0){
   target.mana=R.round2(Math.max(0,target.mana-amount));
   ctx.emit?.('westSiphon',{source,target,amount});
  }
 }
 if(source.buffs?.preyStrike)delete source.buffs.preyStrike;if(skill.npcHitHeal)C.heal(source,skill.npcHitHeal.flat+source.maxhp*skill.npcHitHeal.healthRatio,ctx,{source,kind:'skill'});}
function afterDeath(dead,ctx){const all=typeof ctx.actors==='function'?ctx.actors():ctx.actors||[];for(const unit of all)if(unit!==dead&&unit.hp>0&&unit.team===dead.team&&unit.foeType==='silverlion'){const prev=unit.buffs.npcVengeance,bonus=unit.kit?.find(s=>s.vengeance)?.vengeance;root.RemnantCombat.applyEffect(unit,unit,{type:'npcVengeance',turns:1,permanent:true,displayCount:'∞',stacks:(prev?.stacks||0)+1,statPercent:{strength:(bonus?.strength??.15)*((prev?.stacks||0)+1)},statFlat:{critChance:(bonus?.critChance??10)*((prev?.stacks||0)+1)}},ctx,{roll:false});}}
function stat(actor,key,value){ if(key==='magicResist'&&actor.statuses?.lotusWeakness)value*=1-actor.statuses.lotusWeakness.power*actor.statuses.lotusWeakness.stacks;if(key==='accuracy'&&actor.statuses?.thornScar)value*=.88;return value;}
function multiplier(source,skill,target){const fury=source.buffs?.npcFury;return (1+(source.buffs?.preyStrike?.power||0))*(1+(fury?(fury.executePower&&target?.hp<target.maxhp*.35?fury.executePower:fury.power):0));}
function utility(source,skill,target,ctx){
 if(skill.tideGuard){root.RemnantCoast.shield(source,skill,ctx);return true;}
 if(skill.id==='npc-westBreaker-thirst'){
  const omniVamp=skill.buffs[0].statFlat.omniVamp+skill.woundedVamp*(1-source.hp/source.maxhp);
  root.RemnantCombat.applyEffect(source,source,{...skill.buffs[0],statFlat:{omniVamp}},ctx);
  return true;
 }
 if(!skill.npcAllies&&!skill.npcAllyTarget&&!skill.npcDash)return false;const C=root.RemnantCombat,all=typeof ctx.actors==='function'?ctx.actors():ctx.actors||[];
 const recipients=skill.npcAllies?all.filter(a=>a.hp>0&&a.team===source.team&&(!skill.radius||Math.hypot(a.x-source.x,a.y-source.y)<=skill.radius)&&(!skill.allySpecies||skill.allySpecies.includes(a.foeType))):[target||source];
 for(const ally of recipients){if(skill.npcHeal)C.heal(ally,Math.max(skill.npcHeal.minimum,(ally.maxhp-ally.hp)*skill.npcHeal.missingRatio),ctx,{source,kind:'npcHeal'});for(const b of skill.buffs||[])C.applyEffect(source,ally,b,ctx);}return true;
}
function body(skill,stats){if(!stats.foeType&&!skill.id.startsWith('npc-')&&!skill.memoryCopy)return '';const out=[];if(skill.vengeance)out.push(`Mỗi đồng minh bị hạ tăng ${R.round2(skill.vengeance.strength*100)}% Sức mạnh và ${skill.vengeance.critChance} điểm % Tỉ lệ chí mạng đến hết giao tranh.`);
 else if(skill.id===beamId){
  const extra=R.round2(skill.riftMissing*100);
  out.push(skill.annihilation
   ?`Quét hình nón 30°, gây thêm Sát thương Phép bằng ${extra}% Máu đã mất của từng mục tiêu. Chỉ dùng được trong lượt kế tiếp. Bỏ lỡ vẫn phải hồi chiêu.`
   :`Mỗi mục tiêu trúng tia cho 1 tầng (${stats.riftCharges||0}/2). Đủ 2 tầng, hồi ngay và đổi thành Tia Hủy Diệt chỉ trong lượt kế tiếp. Quét hình nón 30°, gây thêm Sát thương Phép bằng ${extra}% Máu đã mất của từng mục tiêu.`);
 }
 else if(skill.id==='npc-westBreaker-rage')out.push(`Đánh trúng tích 1 tầng trong ${skill.turns} lượt. Đủ 3 tầng, đòn trúng kế tiếp chắc chắn chí mạng.`);
 else if(skill.westDrain)out.push(`Khi trúng có ${skill.westDrain.chance}% hút ${R.round2(skill.westDrain.ratio*100)}% Năng lượng hiện tại.`);
 else if(skill.woundedVamp!=null)out.push(`Nhận thêm tối đa ${skill.woundedVamp}% Hút máu toàn phần theo Máu đã mất.`);
 else if(skill.factoryMissingHealth!=null)out.push(`Gây thêm sát thương Vật lý bằng ${R.round2(skill.factoryMissingHealth*100)}% Máu đã mất của mục tiêu.`);
 else if(skill.factoryEnergySiphon!=null)out.push(`Khi đánh trúng, chuyển tối đa ${R.round2(skill.factoryEnergySiphon*100)}% Năng lượng tối đa của mục tiêu sang bản thân.`);
 else if(skill.gourd)out.push(`Chọn ngẫu nhiên một đối thủ. Khi đánh trúng, có ${skill.gourd.chance}% xác suất giam mục tiêu trong 2 lượt. Hạ Kim Giác sẽ giải thoát mục tiêu ngay.`);
 else if(skill.bladeVamp)out.push(`Khi đánh trúng, có ${skill.bladeVamp.chance}% xác suất nhận 25% Hút máu trong 2 lượt, tính cả đòn này.`);
 else if(skill.description&&skill.buffs?.[0]?.type!=='factoryWard')out.push(R.escapeHTML(skill.description));
 if((stats.foeType==='goldHorn'||stats.foeType==='silverHorn'||/^npc-(goldHorn|silverHorn)-/.test(skill.id))&&skill.damageType)
  out.push('Đánh trúng mục tiêu đã bị Bất Động có 35% xác suất gây Choáng trong 1 lượt.');
 if(skill.pierceProc)out.push(`${skill.pierceProc.chance}% xác suất bỏ qua ${R.round2(skill.pierceProc.power*100)}% Giáp khi đòn đánh trúng.`);if(skill.secondaryMissing)out.push(`Gây thêm sát thương Phép bằng ${skill.secondaryMissing.ratio*100}% Máu đã mất của mục tiêu, tối thiểu ${skill.secondaryMissing.minimum}.`);if(skill.npcHitHeal)out.push(`Khi đánh trúng hồi ${Math.floor(skill.npcHitHeal.flat+(stats.maxhp||stats.health)*skill.npcHitHeal.healthRatio)} Máu.`);if(skill.npcHeal)out.push(`Hồi ${skill.npcHeal.missingRatio*100}% Máu đã mất cho bản thân hoặc đồng minh trong ${skill.range}m, tối thiểu ${skill.npcHeal.minimum} Máu.`);if(skill.npcAllies)out.push(skill.allySpecies?'Áp dụng cho bản thân và Tiểu Hùng Quái còn sống.':`Áp dụng cho bản thân và đồng minh trong ${skill.radius}m.`);if(skill.npcDash)out.push(`Lướt tối đa ${skill.npcDash}m tới vị trí trống trước khi nhận hiệu ứng.`);return out.map(t=>'<p>'+t+'</p>').join('');}

// Companions spend the same rank budget and use the same stats/skills as player classes.
const COMPANIONS={
 mickey:{name:'Mickey',classId:'Fighter',role:'Warrior',level:10,ranks:{'fighter-strike':3,'fighter-wind':2,'fighter-golden':2,'fighter-strength':3},skills:['fighter-strike','fighter-wind','fighter-golden']},
 ivan:{name:'Phó chỉ huy Ivan',classId:'Paladin',role:'Paladin',level:15,ranks:{'paladin-smite':4,'paladin-shield':4,'paladin-bash':3,'paladin-blessing':4},skills:['paladin-bash','paladin-smite','paladin-shield']}
};
function companionEquipment(build){
 const P=root.RemnantProgression,catalog=P.standardItems().filter(item=>item.rarity==='Uncommon'&&item.requiredLevel<=build.level&&item.classes.includes(build.classId));
 // Both quest allies are physical fighters. Break accessory ties in favor of strength, then energy.
 return P.SLOTS.map(slot=>catalog.filter(item=>item.slot===slot.id).sort((a,b)=>b.requiredLevel-a.requiredLevel||(b.primary.strength||0)-(a.primary.strength||0)||(b.primary.energy||0)-(a.primary.energy||0)||a.id.localeCompare(b.id))[0]).filter(Boolean);
}
function companion(id){const build=COMPANIONS[id];if(!build)return null;const P=root.RemnantProgression,C=root.RemnantCombat,items=companionEquipment(build),p={classId:build.classId,level:build.level,ranks:build.ranks,equipment:Object.fromEntries(items.map(item=>[item.slot,item.id])),gearCounts:Object.fromEntries(items.map(item=>[item.id,1]))};
 const actor=C.makeActor(P.characterStats(p),{id,name:build.name,classId:build.classId,role:build.role+' · Đồng minh',level:build.level,team:'hero',equipmentItems:items,archetype:'guard',range:1.5,icon:R.CLASSES[build.classId].icon,x:3.5,y:7.5});actor.kit=[R.basicAttack(build.classId),...build.skills.map(id=>P.abilityFor(p,id))];actor.basic=actor.kit[0];return actor;}
function usable(actor,skill){
 if(skill.id===beamId&&!beamAvailable(actor,skill))return false;
 return !root.RemnantPsychic?.reason(actor,skill,{})&&!actor.statuses.madness&&!actor.statuses.fear&&!root.RemnantMind?.skillReason(actor,skill)&&!(skill.type==='bonus'&&actor.statuses.mindFatigue)&&skill.activation!=='passive'&&!((skill.id==='attack'||skill.psychicFollow)&&actor.statuses.disarm)&&actor.hp>0&&!incapacitated(actor)&&(!actor.statuses.silence||skill.id==='attack'||skill.psychicFollow||skill.activation==='item')&&(!skill.minHealthRatio||actor.hp/actor.maxhp>skill.minHealthRatio)&&(!skill.hpCost||actor.hp>Math.max(1,Math.floor(actor.maxhp*skill.hpCost)))&&(skill.type==='bonus'?actor.bonus&&!actor.statuses.paralysis&&!actor.statuses.electricShock:actor.action)&&actor.mana>=root.RemnantCombat.skillCost(actor,skill)&&!R.cooldownRemaining(actor.cooldowns?.[skill.id],actor.turnCount);}
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const incapacitated=unit=>unit.statuses.stun||unit.statuses.freeze||unit.statuses.goldBind;
const canReposition=unit=>!incapacitated(unit)&&R.effectiveStat(unit,'speed')>0;
const hostile=skill=>skill.kind==='enemy'||R.isArea(skill)&&(!!skill.damageType||skill.aura&&root.RemnantEffects.DEFINITIONS[skill.aura.type]?.polarity==='negative');
function actionSkills(unit){
 return (root.RemnantMind?.skillList(unit,unit.kit)||unit.kit).filter(skill=>!skill.robinPursuit&&(skill.type==='action'||(unit.rankedAI||skill.ownerId==='bruno'||skill.fleurDetonate)&&skill.type==='bonus')&&hostile(skill)&&usable(unit,skill))
  .map(skill=>root.RemnantMartial.skillFor(unit,skill));
}
// Aim between targets as well as directly at them. All previews are read-only and bounded.
function areaAims(unit,skill,targets){
 if(skill.kind==='self'&&!skill.shape)return [{x:unit.x,y:unit.y}];
 const points=[],seen=new Set(),range=skill.range||0;
 const add=p=>{let dx=p.x-unit.x,dy=p.y-unit.y,d=Math.hypot(dx,dy);if(skill.shape&&d<1e-6)return;if(d>range&&d>0)p={x:unit.x+dx/d*range,y:unit.y+dy/d*range};const key=p.x.toFixed(3)+':'+p.y.toFixed(3);if(!seen.has(key)){seen.add(key);points.push(p);}};
 const near=targets.filter(t=>distance(unit,t)<=range+(skill.radius||0)+.001).slice(0,8);
 for(const target of near){add(target);if(skill.wrathLeap)for(const r of [.9,1.4])for(let i=0;i<12;i++)add({x:target.x+Math.cos(i*Math.PI/6)*r,y:target.y+Math.sin(i*Math.PI/6)*r});}
 for(let i=0;i<near.length;i++)for(let j=i+1;j<near.length;j++){
  const a=near[i],b=near[j];
  if(skill.shape){const da=distance(unit,a),db=distance(unit,b),dx=(a.x-unit.x)/Math.max(.001,da)+(b.x-unit.x)/Math.max(.001,db),dy=(a.y-unit.y)/Math.max(.001,da)+(b.y-unit.y)/Math.max(.001,db);if(Math.hypot(dx,dy)>.001)add({x:unit.x+dx*range,y:unit.y+dy*range});}
  else {const mid={x:(a.x+b.x)/2,y:(a.y+b.y)/2};add(mid);const d=distance(a,b),r=skill.radius;if(d>.001&&d<=2*r){const h=Math.sqrt(Math.max(0,r*r-d*d/4))*.999;for(const sign of [-1,1])add({x:mid.x+(a.y-b.y)/d*h*sign,y:mid.y+(b.x-a.x)/d*h*sign});}}
 }
 if(near.length>2)add({x:near.reduce((n,t)=>n+t.x,0)/near.length,y:near.reduce((n,t)=>n+t.y,0)/near.length});
 return points.slice(0,40);
}
function energyReservation(unit,targets,ctx,visible=()=>true){
 const C=root.RemnantCombat,nextMana=Math.min(unit.maxMana,unit.mana+R.energyRegen(unit)),next={...unit,turnCount:unit.turnCount+1,action:true,bonus:true,mana:nextMana},basic=unit.basic||unit.kit.find(s=>s.id==='attack');
 let reserve=0;
 for(const raw of unit.kit){const skill=root.RemnantMartial.skillFor(next,raw),cost=C.skillCost(next,skill);if(skill.type!=='action'||!hostile(skill)||cost<=0||!usable(next,skill))continue;
  for(const target of targets){if(distance(unit,target)>(skill.kind==='self'?skill.radius:skill.range)+(skill.radius||0)||!skill.overWalls&&!visible(unit,target))continue;
   const health=target.hp+(target.shield||0),spell=C.previewAttack(unit,target,skill,ctx),normal=basic?C.previewAttack(unit,target,basic,ctx):{min:0,max:0},hits=skill.strikes||skill.projectiles||1;
   const strong=(spell.min+spell.max)/2*hits,cheap=(normal.min+normal.max)/2;
   if(strong>cheap*1.3&&strong+cheap>=health&&cheap<health)reserve=Math.max(reserve,cost);
  }
 }
 return reserve;
}
function attackPlan(unit,observers,ctx,{visible=()=>true,landingNear=()=>null,lookAhead=true,scorePlan=null}={}){if(unit.companionId==='cynthia')return root.RemnantPsychic.attackPlan(unit,observers,{...ctx,lineClear:ctx.lineClear||visible},{scorePlan});
 const C=root.RemnantCombat,skills=actionSkills(unit),power=Math.max(7,R.effectiveStat(unit,'innerPower'),R.effectiveStat(unit,'strength'));
 const reserve=R.energyRegen(unit),reserveCost=lookAhead?energyReservation(unit,observers,ctx,visible):0;
 let best=root.RemnantSamaira?.attackPlan(unit,observers,{...ctx,lineClear:ctx.lineClear||visible},{visible})||null;
 for(const skill of skills){
  if(skill.samairaLanding)continue;
  const area=R.isArea(skill),self=skill.kind==='self'&&area&&!skill.shape;
  const aims=area&&skill.id!=='irisha-burst'?areaAims(unit,skill,observers):observers,previews=new Map();
  for(const aim of aims){
   if(root.RemnantCoast?.targetReason(skill,aim)||root.RemnantIrisha?.targetReason(unit,skill,aim))continue;
   const gap=distance(unit,aim);
   if(!self&&gap>(skill.range||0)+1e-6||!skill.overWalls&&!visible(unit,aim))continue;
   const landing=skill.teleportToTarget&&canReposition(unit)?landingNear(aim,unit,skill.range):null;
   if(skill.teleportToTarget&&!landing)continue;
   const point=self?unit:aim;
   if(area&&!skill.shape&&!self&&ctx.terrainFree?.(point)===false)continue;
   const targets=(area?(root.RemnantZagreus?.targets(unit,skill,point,observers,ctx)||R.affected(skill,landing||unit,point,observers)):[aim]).filter(t=>t.hp>0&&(skill.overWalls||visible(landing||unit,t)));
   if(!targets.length||root.RemnantZagreus?.castReason(unit,skill,targets,{...ctx,castPoint:point})||root.RemnantWrathnar?.castReason(unit,skill,targets,{...ctx,castPoint:point})||root.RemnantSativa?.castReason(unit,skill,targets,{...ctx,castPoint:point})||root.RemnantTide?.castReason(unit,skill,targets,ctx)||root.RemnantBruno?.castReason(unit,skill,targets,{...ctx,castPoint:point}))continue;
   const cost=C.skillCost(unit,skill),affordability=cost/(Math.max(1,unit.mana)+reserve*2);
   let score=0,kills=0;
   for(const victim of targets){
    const chance=skill.aura&&!R.effectRequiresHit(skill.aura)?1:R.hitChance(unit,victim,skill.accuracyBonus||0,skill);
    if(!previews.has(victim.id))previews.set(victim.id,C.previewAttack(unit,victim,skill,ctx));
    const {min,max}=previews.get(victim.id),hits=skill.strikes||skill.projectiles&&targets.length===1?skill.strikes||skill.projectiles:1;
    const average=(min+max)/2*hits,health=victim.hp+(victim.shield||0);
    score+=chance*(Math.min(health,average)/power*10);
    if(max*hits>=health){score+=chance*(min*hits>=health?11:5);if(average>=health)kills++;}
    for(const effect of [skill.status,skill.aura,...(skill.statuses||[])]){
     if(!effect||min*hits>=health)continue;
     const current=victim.statuses[effect.type];
     if(current?.turns>1&&(!effect.maxStacks||current.stacks>=effect.maxStacks)&&(current.power||0)>=(effect.power||0))continue;
     const control=['stun','freeze','root','silence','slow','knockback','electricShock','madness','disarm'].includes(effect.type),disabled=incapacitated(victim);
     const relevant=effect.type==='silence'?victim.mana>0:effect.type==='armorBreak'?R.effectiveStat(victim,'armor')>0:effect.type==='resistBreak'?R.effectiveStat(victim,'magicResist')>0:effect.type==='root'||effect.type==='slow'?R.effectiveStat(victim,'speed')>0:true;
     if((effect.type!=='disease'||victim.hp/victim.maxhp<.8)&&relevant&&(!control||!disabled)){
      const prepared=root.RemnantEffects.DEFINITIONS[effect.type]?R.effectPrepared(effect,unit):effect;
      let utility=control?7:5;
      if(['root','slow','entangle'].includes(effect.type)&&distance(unit,victim)>(victim.basic?.range||victim.range||1.5)&&R.effectiveStat(victim,'speed')>0)utility+=4;
      if((prepared.healthRatio||prepared.type==='poison')&&prepared.tickOn==='targetStart'){
       const ticks=Math.max(0,Math.min(2,prepared.turns||1)-(current?.turns||0));
       const dot=C.periodicDamage(victim,prepared,unit)*ticks;
       utility+=Math.min(6,Math.max(0,Math.min(health-average,dot))/power*10);
      }
      score+=(effect.chance??100)/100*(R.effectRequiresHit(effect)?chance:1)*utility;
     }
    }
    score+=root.RemnantBruno?.aiValue(unit,victim,skill,ctx)||0;
    if((skill.drain||skill.npcHitHeal)&&unit.hp<unit.maxhp*.72&&!unit.statuses.disease)score+=chance*2.5;
   }
   if(skill.annihilation)score+=1000;
   else if(skill.id===beamId)score+=targets.length+(targets.length+(unit.riftCharges||0)>=2?8:2);
   if(landing)score+=gap>(unit.basic?.range??unit.range)+.05?5.5:-3;
   score+=root.RemnantRobin?.attackValue(unit,skill,targets,{...ctx,castPoint:point})||0;score+=root.RemnantCarlia?.attackValue(unit,skill,targets,ctx)||0;score+=root.RemnantTide?.attackValue(unit,skill,targets,ctx)||0;
   if(skill.id!=='attack'){
    // Price the remaining budget, not every spell as an expensive exception to a basic.
    score-=.1+affordability*1.5+Math.max(0,cost-reserve)*.015;
    score-=Math.max(0,.3-(unit.mana-cost)/Math.max(1,unit.maxMana))*2.5;
    if(!kills&&reserveCost&&unit.mana-cost+reserve<reserveCost)score-=7;
   }
   const target=skill.id==='irisha-burst'?aim:targets.reduce((best,t)=>t.hp+(t.shield||0)<best.hp+(best.shield||0)?t:best,targets[0]);
   if(skill.coastDelay==='dive'&&!unit.sandDive)score+=(unit.hp/unit.maxhp<.95||gap>2)?18:5;
   if(skill.coastDelay==='shell'&&!unit.echoShell)score+=4;
   if(skill.id==='npc-tideCrab-undertow'&&targets.some(t=>distance(unit,t)>2.5))score+=6;
   const candidate={skill,target,point,targets,landing,score,kills,reserveCost};
   if(scorePlan)candidate.score=scorePlan(candidate,unit);
   if(!best||candidate.score>best.score)best=candidate;
  }
 }
 return best;
}
// A small set of useful flanking origins; navigation validates costs and obstacles separately.
function repositionCandidates(unit,targets){
 const points=[],groups=targets.slice(0,6),range=Math.min(2,unit.move||0),skills=actionSkills(unit).filter(s=>s.id!=='attack'&&!s.teleportToTarget),areas=skills.filter(R.isArea);
 if(!skills.length)return points;
 for(let i=0;i<8;i++)points.push({x:unit.x+Math.cos(i*Math.PI/4)*range,y:unit.y+Math.sin(i*Math.PI/4)*range});
 const centers=[...groups];for(let i=0;i<groups.length;i++)for(let j=i+1;j<groups.length;j++)centers.push({x:(groups[i].x+groups[j].x)/2,y:(groups[i].y+groups[j].y)/2});
 if(areas.length){const reach=Math.min(2,Math.max(...areas.map(s=>s.kind==='self'?s.radius:s.shape?Math.min(s.range,1.5):s.range))*.8);
  for(const c of centers.slice(0,10))for(let i=0;i<4;i++)points.push({x:c.x+Math.cos(i*Math.PI/2)*reach,y:c.y+Math.sin(i*Math.PI/2)*reach});}
 for(const reach of new Set(skills.filter(s=>!R.isArea(s)).map(s=>s.range)))for(const target of groups.slice(0,4)){
  const angle=Math.atan2(unit.y-target.y,unit.x-target.x),gap=Math.max(.4,reach-.15);
  for(const offset of [-.4,0,.4])points.push({x:target.x+Math.cos(angle+offset)*gap,y:target.y+Math.sin(angle+offset)*gap});
 }
 return points;
}
function positionIntent(unit,all,targets){
 const foes=targets.filter(t=>t.hp>0&&distance(unit,t)<8&&!incapacitated(t)),friends=all.filter(a=>a.hp>0&&a.team===unit.team&&distance(unit,a)<8);
 const power=a=>Math.max(3,R.effectiveStat(a,'strength'),R.effectiveStat(a,'innerPower'))*Math.max(.25,a.hp/a.maxhp);
 const enemyForce=foes.reduce((n,a)=>n+power(a),0),ownForce=friends.reduce((n,a)=>n+power(a),0)||power(unit),ranged=(unit.basic?.range||unit.range||1.5)>=3;
 const threatened=foes.some(t=>distance(unit,t)<=(t.basic?.range||t.range||1.5)+1.2),health=unit.hp/unit.maxhp;
 const retreat=!!foes.length&&threatened&&(ranged||health<.45||enemyForce>ownForce*1.3||foes.length>friends.length&&health<.8);
 return {retreat,ranged,threatened,pressure:enemyForce/Math.max(1,ownForce),desiredGap:ranged?Math.max(2,(unit.basic?.range||unit.range)-.4):health<.3?3:2.1};
}
function supportPlan(unit,all,enemies,attack,visible,dashFrom,summonNear,ctx={}){if(unit.companionId==='cynthia')return root.RemnantPsychic.supportPlan(unit,all,enemies,attack,{...ctx,actors:all,lineClear:ctx.lineClear||visible});
 const C=root.RemnantCombat,near=Math.min(...enemies.map(target=>distance(unit,target)));
 const threatens=(ally,damageType=null)=>enemies.some(target=>{
  if(incapacitated(target)||distance(ally,target)>(target.basic?.range||target.range||1.5)+Math.min(3,R.effectiveStat(target,'speed'))+.3||!visible(ally,target))return false;
  if(!damageType)return true;
  const kit=target.kit||[target.basic||(target.classId?R.basicAttack(target.classId):null),...(target.activeSkills||[])];
  const attacks=kit.filter(s=>s&&R.damageTypeOf(s));
  return !attacks.length||attacks.some(s=>s[damageType]||R.damageTypeOf(s)===damageType||s.secondary?.type===damageType);
 });
 const threatened=threatens(unit);
 const ownHealth=unit.hp/unit.maxhp,candidateCost=attack?C.skillCost(unit,attack.skill):0;
 let best=root.RemnantZagreus?.supportPlan(unit,enemies,{...ctx,actors:all,lineClear:ctx.lineClear||visible})||root.RemnantSativa?.supportPlan(unit,enemies,{...ctx,actors:all,lineClear:ctx.lineClear||visible})||root.RemnantSamaira?.supportPlan(unit,enemies,{...ctx,actors:all,lineClear:ctx.lineClear||visible})||root.RemnantRobin?.supportPlan(unit,enemies,{...ctx,actors:all,lineClear:ctx.lineClear||visible})||null;
 for(const skill of root.RemnantMind?.skillList(unit,unit.kit)||unit.kit){
  if(skill.towerSpecial||skill.zagStep||skill.zagStorm||skill.sativaSeal||skill.sativaRaise||skill.samairaBind||skill.robinExpansion||(skill.type!=='bonus'&&!skill.memoryCopy)||hostile(skill)||!usable(unit,skill))continue;
  const potential=skill.npcAllyTarget||skill.kind==='buff'
   ? all.filter(ally=>ally.hp>0&&!ally.noSupport&&ally.team===unit.team&&distance(unit,ally)<=skill.range&&(ally===unit||visible(unit,ally)))
   : [unit];
  for(const target of potential){
   if(skill.kind==='buff'&&!R.targetAllowed(skill,unit,target,distance(unit,target)))continue;
   const cost=C.skillCost(unit,skill);
   let value=(root.RemnantIrisha?.support(unit,target,skill,{actors:all})||0)+(root.RemnantWrathnar?.supportValue(unit,target,skill,enemies)||0)+(root.RemnantCarlia?.supportValue(unit,target,skill,enemies)||0)+(root.RemnantTide?.supportValue(unit,target,skill,enemies)||0),point=null,summonPoint=null;
   if(skill.npcSummon){
    if(all.some(ally=>ally.hp>0&&ally.summonerId===unit.id))continue;
    summonPoint=summonNear?.(unit);
    if(!summonPoint)continue;
    value+=8;
   }
   if((skill.npcHeal||skill.healing)&&!target.statuses.disease&&target.hp/target.maxhp<.72)value+=5+4*(1-target.hp/target.maxhp);
   if(skill.tideGuard&&!root.RemnantCoast.guard(unit)&&near<=5)value+=9;
   if(skill.shieldFlat&&!target.shield&&(threatened||ownHealth<.55))value+=ownHealth<.55?5.5:3.5;
   const recipients=skill.npcAllies?all.filter(ally=>ally.team===unit.team&&ally.hp>0
    &&(!skill.radius||distance(unit,ally)<=skill.radius)&&(!skill.allySpecies||skill.allySpecies.includes(ally.foeType))):[target];
   for(const buff of skill.buffs||[]){
    const fresh=recipients.filter(ally=>!ally.buffs[buff.type]);
    if(!fresh.length)continue;
    const offensive=['precision','nextStrike','preyStrike','npcFury','npcPredator'].includes(buff.type)||Object.keys({...buff.statFlat,...buff.statPercent}).some(k=>['strength','innerPower','accuracy','critChance','critDamage','armorPenetration','spellPenetration','omniVamp'].includes(k));
    const opening=!(attack&&attack.kills>=enemies.length)&&fresh.some(ally=>ally===unit?attack&&attack.kills!==attack.targets.length:ally.action&&enemies.some(foe=>distance(ally,foe)<=(ally.basic?.range||ally.range||1.5)+Math.min(3,ally.move||0)&&visible(ally,foe)));
    if(offensive&&opening)value+=3.7;
    const defensive=!offensive||Object.keys({...buff.statFlat,...buff.statPercent}).some(k=>['armor','magicResist','evasion','damageReduction'].includes(k));
    const protection=Object.keys({...buff.statFlat,...buff.statPercent}).filter(k=>['armor','magicResist','evasion','damageReduction'].includes(k));
    const damageType=protection.length===1&&protection[0]==='magicResist'?'magic':protection.length===1&&protection[0]==='armor'?'physical':null;
    if(defensive&&fresh.some(ally=>threatens(ally,damageType)))value+=target.hp/target.maxhp<.6?4:2.8;
    if(fresh.length>1&&(threatened||attack))value+=2*(fresh.length-1);
   }
   if(skill.foxBlink){
    if(!canReposition(unit)||ownHealth>.85&&near>2.2)continue;
    point=dashFrom(skill.range);
    if(!point||distance(unit,point)>skill.range+1e-6)continue;
    value+=4+4*(1-ownHealth);
   }
   if(skill.npcDash&&canReposition(unit)&&(near<2.2||!attack&&near>(unit.basic?.range||unit.range||1.5))){
    point=dashFrom(skill.npcDash);
    if(!point)continue;
    value+=4;
   }else if(skill.npcDash)continue;
   if(attack&&unit.mana-cost<candidateCost&&ownHealth>.35){
    // A buff plus an affordable attack can beat saving all mana for the strongest spell.
    const after={...unit,mana:unit.mana-cost,bonus:false,buffs:{...unit.buffs}};
    if(target===unit||skill.npcAllies)for(const buff of skill.buffs||[])after.buffs[buff.type]={...buff};
    const followup=attackPlan(after,enemies,{actors:all},{visible,lookAhead:false,landingNear:()=>attack.landing||null});
    value-=followup?Math.max(0,attack.score-followup.score)*(attack.kills>followup.kills?1.5:.6):attack.kills?12:5;
   }
   if(ownHealth>.35&&unit.mana-cost+R.energyRegen(unit)<(attack?.reserveCost||0))value-=5.5;
   value-=1.25*cost/Math.max(1,unit.mana)+Math.max(0,cost-R.energyRegen(unit))*.025;
   if(value>1.25&&(!best||value>best.value))best={skill,target,point,summonPoint,value};
  }
 }
 return best;
}
function spend(actor,skill,ctx={}){root.RemnantCombat.paySkillCost(actor,skill,ctx);actor[skill.type==='bonus'?'bonus':'action']=false;if(skill.cd)actor.cooldowns[skill.id]=R.createCooldown(actor.turnCount,skill.cd);}
root.RemnantNPCSkills= {kit,expireBeam,resolveBeam,beamAvailable,prepareAttack,onHit,afterDeath,stat,multiplier,utility,body,ART_GROUPS,ART_SHEETS,artFor,COMPANIONS,companion,usable,spend,actionSkills,areaAims,energyReservation,repositionCandidates,positionIntent,attackPlan,supportPlan,canReposition};
})(globalThis);
