(function(root){
'use strict';
const W=root.RemnantWorld,R=root.RemnantRules,N=root.RemnantNPCSkills,ID='abandoned-factory';
N.ART_SHEETS['factory']={file:'icons-factory.webp',cols:5,rows:3,width:960,height:576,aspect:1};
const TYPES=['hydraulicMachine','madMachine','arcaneMachine'];
const foe=d=>({anchorLevel:43,growth:37,powerGrowth:7.3,armorGrowth:3.4,resistGrowth:3.2,accuracyGrowth:1.1,evasionGrowth:.65,energy:18,energyGrowth:.45,regen:5.6,regenGrowth:.2,range:1.5,agility:25,move:5.6,...d});
Object.assign(W.FOES,{
 hydraulicMachine:foe({name:'Cỗ Máy Thủy Lực',icon:'◉',role:'Vật lý tầm xa · Xuyên giáp, Mất Thăng Bằng',kind:'hydraulicMachine',species:'hydraulicMachine',minLevel:43,maxLevel:46,health:520,strength:158,armor:93,magicResist:69,accuracy:51,evasion:17,agility:23,move:5.2,range:4.5,critChance:13,critDamage:135,type:'physical'}),
 madMachine:foe({name:'Cỗ Máy Điên Loạn',icon:'◆',role:'Cận chiến · Đẩy lùi, dậm đất và Choáng',kind:'madMachine',species:'madMachine',minLevel:45,maxLevel:48,health:650,strength:163,armor:104,magicResist:76,accuracy:61,evasion:14,agility:24,move:5.7,type:'physical',healthWeight:1.12}),
 arcaneMachine:foe({name:'Cỗ Máy Ma Pháp',icon:'ϟ',role:'Phép tầm xa · Sốc Điện, hút Năng lượng, bảo hộ',kind:'arcaneMachine',species:'arcaneMachine',minLevel:44,maxLevel:46,health:490,strength:164,armor:74,magicResist:108,accuracy:63,evasion:19,agility:26,move:5.4,range:4,energy:21,regen:6.2,type:'magic'})
});
const entry={id:'portal-veyrath-factory',...W.VEYRATH_ENTRANCES.factory,destination:ID,arrivalPortalId:'portal-factory-veyrath',name:'Nhà Máy Bỏ Hoang · Tầng 1',color:'#92d4df'};
W.PORTALS.veyrath.push(entry);W.ZONES.veyrath.portals=W.PORTALS.veyrath;
// All three interiors use the same plate size. Keep apertures in front
// silhouettes separate from the footprint that stops a character's feet.
function interior(width,height,plan){
 const point=(x,y)=>({x:x*width/1672,y:y*height/941});
 const terrain=W.paintedTerrain(width,height,1672,941,draw=>{
  draw(1,...plan.border);
  for(const p of plan.blocks)draw(0,...p);
  for(const p of plan.openings||[])draw(1,...p);
 },plan.fronts);
 const landmarks=Object.fromEntries(Object.entries(plan.clues).map(([id,p])=>[id,point(...p)]));
 const rooms=plan.rooms.map(([name,x,y])=>({name,...point(x,y)}));
 const ambient=plan.lights.map(([kind,x,y])=>[kind,...Object.values(point(x,y))]);
 const anchors=plan.packs.map(p=>point(...p));
 const shadows=plan.fronts.map(([base,...v])=>{
  const xs=v.filter((_,i)=>!(i%2)),ys=v.filter((_,i)=>i%2);
  return {left:Math.min(...xs)-18,right:Math.max(...xs)+18,top:Math.min(...ys)-6,base};
 });
 function clearSite(p){
  const x=p.x*1672/width,y=p.y*941/height;
  if(shadows.some(o=>x>o.left&&x<o.right&&y>o.top&&y<o.base))return false;
  if(plan.channel&&x>760&&x<1070)return false;
  for(const dx of [-.45,0,.45])for(const dy of [-.45,0,.45])
   if(!terrain.floorTest({x:p.x+dx,y:p.y+dy}))return false;
  return true;
 }
 function placeGroups(zone,groups,seed){
  const occupied=[zone.spawn,...zone.portals,...Object.values(landmarks),...groups.filter(g=>g.miniboss)];
  let n=(seed^0x51a30ca3)>>>0,index=0;
  const random=()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
  for(const group of groups){
   if(group.miniboss)continue;
   const anchor=anchors[index++];
   for(let i=0;;i++){
    if(i>=500)throw Error('No open floor near '+group.id);
    const r=i<20?.7:.18*Math.sqrt(i),angle=random()*Math.PI*2;
    const p={x:anchor.x+r*Math.cos(angle),y:anchor.y+r*Math.sin(angle)};
    if(!clearSite(p)||occupied.some(q=>Math.hypot(q.x-p.x,q.y-p.y)<(q.miniboss?7:q.members?3:2)))continue;
    Object.assign(group,p);occupied.push(group);break;
   }
  }
  return {...zone,encounters:groups};
 }
 return {point,rooms,ambient,placeGroups,terrain:{...terrain,landmarks,clearSite,ambient,rooms,obstacles:[],props:[]}};
}
const hall=interior(54,30,{
 border:[50,371,607,371,607,198,1013,198,1013,219,1133,219,1133,206,1196,206,1196,222,1283,222,1283,208,1438,208,1469,166,1552,166,1585,213,1620,213,1610,595,1598,835,1412,866,1190,871,1190,889,881,889,865,866,234,866,234,849,167,849,167,940,111,940,111,849,55,849],
 blocks:[
  // The pump access steps and the turbine steps are cut back into the plinths below.
  [72,301,608,301,608,363,72,371],
  [74,516,117,492,384,490,461,545,494,600,529,651,515,670,271,670,268,696,213,696,211,671,72,655],
  [644,487,694,460,712,418,782,416,782,500,923,500,923,411,1046,411,1078,480,1078,647,644,647],
  [1209,429,1290,387,1572,388,1594,571,1350,571,1239,521,1209,477],
  [1190,728,1309,714,1310,775,1202,775],
  [1350,728,1606,686,1614,774,1380,780],
  [49,775,110,775,110,897,49,897],[168,775,231,775,231,889,168,889]
 ],
 openings:[[217,320,259,320,259,382,217,382],[441,320,481,320,481,382,441,382],[1357,514,1403,520,1403,581,1357,581]],
 fronts:[
  [694,70,582,79,490,112,481,119,435,381,435,389,453,415,452,424,504,444,481,469,554,477,578,488,610,515,654,482,667,274,665,267,689,217,689,216,668,112,665,73,623],
  // Separate lintel and columns keep the opening in the press visible.
  [644,649,600,649,479,673,468,686,423,715,408,715,334,740,327,751,302,756,258,786,246,815,246,820,225,882,225,893,273,993,278,1012,297,1014,337,1043,347,1048,413,1063,435,1072,500,1072,636,927,636,929,393,788,393,780,599],
  [508,786,458,820,452,829,390,872,390,879,452,915,458,915,488,786,488],
  [570,1210,471,1215,412,1237,396,1239,345,1269,346,1285,314,1305,302,1330,307,1350,328,1397,308,1517,341,1524,289,1552,289,1558,354,1583,384,1586,553,1416,559,1413,510,1353,500,1344,548,1291,544,1244,515],
  [775,1190,731,1205,721,1205,689,1296,681,1312,708,1302,744,1285,769,1210,768],
  [780,1359,741,1377,713,1380,697,1474,691,1484,672,1517,672,1524,654,1560,654,1597,699,1600,772,1375,763],
  [807,54,812,100,765,181,765,225,812,190,812,165,799,108,799,82,812]
 ],
 clues:{'factory-entry-ledger':[265,727],'factory-pressure-dial':[497,404],'factory-control-mark':[1071,250],
  'factory-cut-pump':[497,404],'factory-cut-core':[1381,604],'factory-cut-console':[1071,250],
  'factory-archive-roster':[382,709],'factory-archive-orders':[842,680],'side-worker-letter':[151,701],'side-worker-transfer':[1245,254]},
 rooms:[['PHÒNG BƠM ÁP LỰC',405,395],['ĐIỀU KHIỂN TRUNG TÂM',1097,246],['LÕI ĐIỆN CŨ',1385,601],['KHO TIẾP NHẬN',318,719],['XƯỞNG DẬP THỦY LỰC',840,664],['ĐƯỜNG RAY TIẾP VẬN',1190,802]],
 lights:[['steam',190,110],['steam',508,107],['steam',766,303],['steam',1011,372],['spark',1530,308],['tesla',1391,404],['lamp',266,261],['lamp',436,512],['lamp',746,97],['lamp',1399,97],['lamp',291,519]],
 packs:[[132,397],[337,401],[635,303],[683,227],[1401,251],[1153,366],[1586,259],[570,524],[456,794],[1138,545],[598,690],[1110,813],[752,799],[1190,627],[1510,617]]
});
const portals=[{id:'portal-factory-veyrath',...hall.point(139,884),destination:'veyrath',arrivalPortalId:entry.id,name:'Lối về Đồng Hoang Veyrath',color:'#d3b77a'},{id:'portal-factory-depths',...hall.point(1511,174),destination:'abandoned-factory-depths',arrivalPortalId:'portal-depths-factory',name:'Nhà Máy Bỏ Hoang · Tầng 2',color:'#a0bfd6'}];
const base={id:ID,name:'Nhà Máy Bỏ Hoang · Tầng 1',subtitle:'Tiếng máy vọng dưới sắt rỉ',width:54,height:30,minLevel:43,maxLevel:48,levelLabel:'Quái Lv.43 – 48',factory:true,backdropKey:'factory-interior',color:'#426167',spawn:hall.point(140,755),npcs:[],encounters:[],resources:[],portals,...hall.terrain};
const {rooms,ambient}=hall;
const seeded=seed=>{let n=(seed||43548)>>>0;return()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);};
// Original visit rolls also consumed random numbers on blocked cells. Keep
// that sequence for saved packs, never use the old floor for live movement.
function rollVisit(seed){
 const area=(x,y,w,h)=>({x:x*54/1672,y:y*30/941,w:w*54/1672,h:h*30/941});
 const box=(type,x,y,w,h)=>({...area(x,y,w,h),type,baked:true});
 const circle=(type,x,y,r)=>({type,x:x*54/1672,y:y*30/941,r:r*54/1672,baked:true});
 const floorAreas=[area(33,29,711,335),area(466,357,84,87),area(744,133,461,65),area(852,80,240,135),area(818,207,264,490),area(923,690,77,98),area(42,437,700,365),area(110,795,634,53),area(133,838,132,84),area(739,779,557,69),area(1200,44,400,151),area(1371,189,74,97),area(1175,278,425,332),area(1150,315,485,240),area(1222,603,74,180),area(1289,727,97,77),area(1380,681,203,194)];
 const walls=[];
 const machines=[
  circle('factoryBoiler',302,91,55),circle('factoryBoiler',407,90,55),circle('factoryBoiler',514,91,55),box('factoryPipes',55,166,353,73),box('factoryPipes',55,264,353,74),box('factoryCrates',612,59,122,91),
  box('factoryConsole',1270,44,178,82),circle('factorySpiral',1560,119,59),box('factoryCabinet',1204,55,54,73),
  box('factoryCrates',73,444,235,106),box('factoryCrates',55,559,237,145),box('factoryCrates',48,707,140,81),box('factoryCrates',630,441,104,99),box('factoryCrates',674,633,68,116),box('factoryGenerator',415,727,182,104),
  box('factoryCrates',820,213,51,468),box('factoryGenerator',924,190,87,177),box('factoryGenerator',929,428,84,171),
  circle('factoryTesla',1262,321,52),circle('factoryTesla',1525,321,52),circle('factoryGenerator',1390,482,96),box('factoryPipes',1226,436,88,109),box('factoryPipes',1484,437,83,129),
  box('factoryLift',1425,731,131,130),box('factoryPipes',1430,686,137,40)
 ];
 const legacy={width:54,height:30,spawn:{x:6.3,y:27.3},obstacles:[...walls,...machines],floorAreas};
 const reserved=[[6.3,28.5],[48.1,5],[12,21],[21,9.8],[46,5.3],[38,13.9],[13,20.8],[33.4,12.5],[14.1,20.4],[34.2,12.1]].map(([x,y])=>({x,y}));
 const random=seeded(seed),zone={...legacy,props:[],encounters:[],resources:[]},occupied=[zone.spawn,...reserved],roll=(a,b)=>a+Math.floor(random()*(b-a+1));
 function place(anchor,spacing=1.6){for(let i=0;i<600;i++){const p=anchor&&i<200?{x:anchor.x+(random()-.5)*1.6,y:anchor.y+(random()-.5)*.75}:{x:2+random()*50,y:2+random()*26};if(!W.walkable(zone,p)||occupied.some(o=>Math.hypot(p.x-o.x,p.y-o.y)<spacing)||!W.pathTo(zone,zone.spawn,p))continue;occupied.push(p);return p;}throw Error('Factory entity has no clear position');}
 const sites=[['hydraulicMachine',43,21,9.8],['hydraulicMachine',44,14.5,10.4],['hydraulicMachine',45,22.4,6.2],['hydraulicMachine',46,28.8,4.4],['arcaneMachine',44,46.8,5.4],['arcaneMachine',45,38,13.9],['arcaneMachine',46,51,12.7],['madMachine',45,13,20.8],['madMachine',46,10,23.7],['madMachine',47,33.5,12.5],['madMachine',48,30.8,22.9],['madMachine',46,40.6,26],['hydraulicMachine',45,29,26.6],['arcaneMachine',45,44.9,22.7],['madMachine',47,51,18.4]];
 sites.forEach(([type,level,x,y],i)=>{const p=place({x,y},1.8),count=roll(2,3),members=Array.from({length:count},(_,j)=>({type:j===2&&i%3===0?'arcaneMachine':type,level:j===2&&i%3===0?Math.max(44,Math.min(46,level)):level}));zone.encounters.push({id:'factory-pack-'+i,name:W.FOES[type].name,icon:W.FOES[type].icon,...p,members,reward:members.reduce((n,m)=>n+W.enemyXP(m),0)});});

 return zone.encounters;
}
function generate(seed){return hall.placeGroups(base,rollVisit(seed),seed);}
W.registerZone(base,{generate,levels:[43,48],resources:{}});W.ENCOUNTER_COUNTS[ID]=15;W.REGIONS.solgaard.levelLabel='Lv1–48';
const oldKit=N.kit;
function kit(actor){const type=actor.foeType||actor.species||actor.archetype,row=TYPES.indexOf(type);if(row<0)return oldKit(actor);const magic=type==='arcaneMachine',attr=magic?'innerPower':'strength',damageType=magic?'magic':'physical',scale=actor.damageScale||1;
 const hit=(id,name,range,cost,cd,lo,hi,extra={})=>({id:id==='attack'?id:`npc-${type}-${id}`,name,activation:'active',type:'action',kind:'enemy',range,cost,cd,damageType,[damageType]:{min:{[attr]:lo*scale},max:{[attr]:hi*scale}},...extra});
 let skills;
 if(type==='hydraulicMachine')skills=[hit('attack','Đạn Nước Cơ Giới',4.5,0,0,.85,1),hit('pierce','Tia Áp Lực Cắt Thép',4.5,20,2,1,1.16,{ignoreArmor:.22}),hit('unbalance','Xả Van Cuốn Trụ',4,25,4,.8,.98,{kind:'area',radius:1.15,status:{type:'offBalance',turns:2,chance:60,power:.25,requiresHit:true}}),{id:`npc-${type}-pressure`,name:'Bơm Tích Áp',activation:'active',type:'bonus',kind:'self',range:0,cost:15,cd:4,buffs:[{type:'npcStats',name:'Bơm Tích Áp',turns:2,statFlat:{critChance:8},statPercent:{strength:.1}}]}];
 if(type==='madMachine')skills=[hit('attack','Quyền Piston',1.5,0,0,.85,1.05,{factoryMissingHealth:.025,description:'Gây thêm sát thương Vật lý bằng 2.5% Máu đã mất của mục tiêu.'}),hit('uppercut','Piston Hất Văng',1.5,20,2,1.05,1.2,{status:{type:'knockback',turns:0,chance:65,distance:1,requiresHit:true}}),hit('slam','Chấn Sàn Công Xưởng',0,30,4,.85,1.02,{kind:'self',radius:1.8,status:{type:'offBalance',turns:1,chance:55,power:.25,requiresHit:true}}),hit('stun','Búa Quyền Lệch Trục',1.5,25,4,1,1.18,{status:{type:'stun',turns:1,chance:40,requiresHit:true}})];
 if(magic)skills=[hit('attack','Điện Hồ Quang',4,0,0,.85,1.05),hit('shock','Phóng Tụ Rối Mạch',4,25,2,.95,1.1,{status:{type:'electricShock',turns:1,chance:55,power:.25,requiresHit:true}}),hit('siphon','Trích Năng Dẫn Ngược',4,20,4,.85,1,{factoryEnergySiphon:.12,description:'Khi đánh trúng, chuyển tối đa 12% Năng lượng tối đa của mục tiêu sang bản thân; không vượt Năng lượng còn lại hoặc sức chứa của máy.'}),{id:`npc-${type}-ward`,name:'Lồng Cách Điện Ma Pháp',activation:'active',type:'bonus',kind:'buff',npcAllyTarget:true,range:4,cost:20,cd:4,buffs:[{type:'factoryWard',name:'Lồng Cách Điện',polarity:'positive',turns:2,statPercent:{magicResist:.25},statusResistance:.35}],description:'Tăng 25% Kháng phép và giảm 35% xác suất nhận hiệu ứng bất lợi trong 2 lượt cho bản thân hoặc một đồng minh.'}];
 return skills.map((s,i)=>({...s,art:N.artFor('factory',row*5+i+1)}));
}
N.kit=kit;
const oldPrepare=N.prepareAttack,oldHit=N.onHit;
N.prepareAttack=(source,target,skill,ctx,options)=>{let out=oldPrepare(source,target,skill,ctx,options);if(out.factoryMissingHealth){out={...out,physical:{min:{...out.physical.min,base:(out.physical.min.base||0)+Math.max(0,target.maxhp-target.hp)*out.factoryMissingHealth},max:{...out.physical.max,base:(out.physical.max.base||0)+Math.max(0,target.maxhp-target.hp)*out.factoryMissingHealth}}};}return out;};
N.onHit=(source,target,skill,ctx)=>{oldHit(source,target,skill,ctx);if(skill.factoryEnergySiphon){const amount=R.round2(Math.max(0,Math.min(target.mana,(target.maxMana||0)*skill.factoryEnergySiphon,source.maxMana-source.mana)));target.mana=R.round2(target.mana-amount);root.RemnantCombat.restoreEnergy(source,amount,ctx);}};
const oldResistance=root.RemnantMartial.resistance;
root.RemnantMartial.resistance=(target,spec)=>oldResistance(target,spec)*(spec.polarity==='negative'?1-(target.buffs?.factoryWard?.statusResistance||0):1);
function portrait(unit){const type=unit.foeType||unit.species||unit.archetype||unit.id,row=TYPES.indexOf(type);return row<0?'':`<svg class="actor-art actor-portrait foe-portrait" data-actor-sheet="factory-portraits" data-actor-id="${type}" viewBox="1 ${row*192+1} 190 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="assets/icons-factory.webp" width="960" height="576"/></svg>`;}
const colors=['#72d7ed','#eaa16c','#bfa0ff'],visuals=[['piercing','piercing','frost','armor'],['hammer','hammer','quake','hammer'],['lightning','lightning','siphon','shield']];
function skillVFX(skill,actor){const row=TYPES.indexOf(actor.foeType||actor.species||actor.archetype);if(row<0)return null;const index=kit(actor).findIndex(s=>s.id===skill.id);return {style:visuals[row][Math.max(0,index)],color:colors[row]};}
root.RemnantFactory={ID,TYPES,entry,rooms,ambient,interior,base,generate,kit,portrait,skillVFX};
})(globalThis);
