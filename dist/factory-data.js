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
const entry={id:'portal-veyrath-factory',x:57.5,y:10.3,destination:ID,arrivalPortalId:'portal-factory-veyrath',name:'Nhà Máy Bỏ Hoang · Tầng 1',color:'#92d4df'};
W.PORTALS.veyrath.push(entry);W.ZONES.veyrath.portals=W.PORTALS.veyrath;
// Strict overhead artwork. Floor unions match its irregular rooms and connecting passages.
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
const rooms=[{name:'PHÒNG BƠM ÁP LỰC',x:21,y:9.8},{name:'ĐIỀU KHIỂN TRUNG TÂM',x:46,y:5.3},{name:'LÕI ĐIỆN CŨ',x:38,y:13.9},{name:'KHO TIẾP NHẬN',x:13,y:20.8},{name:'XƯỞNG DẬP THỦY LỰC',x:33.4,y:12.5},{name:'THANG NÂNG HỎNG',x:45.2,y:22.6}];
const portals=[{id:'portal-factory-veyrath',x:6.3,y:28.5,destination:'veyrath',arrivalPortalId:entry.id,name:'Lối về Đồng Hoang Veyrath',color:'#d3b77a'},{id:'portal-factory-depths',x:48.1,y:5,destination:'abandoned-factory-depths',arrivalPortalId:'portal-depths-factory',name:'Nhà Máy Bỏ Hoang · Tầng 2',color:'#a0bfd6'}];
const base={id:ID,name:'Nhà Máy Bỏ Hoang · Tầng 1',subtitle:'Tiếng máy vọng dưới sắt rỉ',width:54,height:30,minLevel:43,maxLevel:48,levelLabel:'Quái Lv.43 – 48',factory:true,color:'#426167',spawn:{x:6.3,y:27.3},npcs:[],encounters:[],resources:[],obstacles:[...walls,...machines],floorAreas,props:[],portals,rooms};
const seeded=seed=>{let n=(seed||43548)>>>0;return()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);};
function generate(seed){
 const random=seeded(seed),zone={...base,obstacles:base.obstacles.map(o=>({...o})),props:[],encounters:[],resources:[]},occupied=[zone.spawn,...portals,...(W.QUEST_POINTS_BY_ZONE[ID]||[])],roll=(a,b)=>a+Math.floor(random()*(b-a+1));
 function place(anchor,spacing=1.6){for(let i=0;i<600;i++){const p=anchor&&i<200?{x:anchor.x+(random()-.5)*1.6,y:anchor.y+(random()-.5)*.75}:{x:2+random()*50,y:2+random()*26};if(!W.walkable(zone,p)||occupied.some(o=>Math.hypot(p.x-o.x,p.y-o.y)<spacing)||!W.pathTo(zone,zone.spawn,p))continue;occupied.push(p);return p;}throw Error('Factory entity has no clear position');}
 const sites=[['hydraulicMachine',43,21,9.8],['hydraulicMachine',44,14.5,10.4],['hydraulicMachine',45,22.4,6.2],['hydraulicMachine',46,28.8,4.4],['arcaneMachine',44,46.8,5.4],['arcaneMachine',45,38,13.9],['arcaneMachine',46,51,12.7],['madMachine',45,13,20.8],['madMachine',46,10,23.7],['madMachine',47,33.5,12.5],['madMachine',48,30.8,22.9],['madMachine',46,40.6,26],['hydraulicMachine',45,29,26.6],['arcaneMachine',45,44.9,22.7],['madMachine',47,51,18.4]];
 sites.forEach(([type,level,x,y],i)=>{const p=place({x,y},1.8),count=roll(2,3),members=Array.from({length:count},(_,j)=>({type:j===2&&i%3===0?'arcaneMachine':type,level:j===2&&i%3===0?Math.max(44,Math.min(46,level)):level}));zone.encounters.push({id:'factory-pack-'+i,name:W.FOES[type].name,icon:W.FOES[type].icon,...p,members,reward:members.reduce((n,m)=>n+W.enemyXP(m),0)});});

 return zone;
}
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
const E=root.RemnantEffects,oldDetails=E.details;E.details=spec=>E.resolve(spec).type==='factoryWard'?'+25% Kháng phép · −35% xác suất nhận hiệu ứng bất lợi':oldDetails(spec);
function portrait(unit){const type=unit.foeType||unit.species||unit.archetype||unit.id,row=TYPES.indexOf(type);return row<0?'':`<svg class="actor-art actor-portrait foe-portrait" data-actor-sheet="factory-portraits" data-actor-id="${type}" viewBox="1 ${row*192+1} 190 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="assets/icons-factory.webp" width="960" height="576"/></svg>`;}
const colors=['#72d7ed','#eaa16c','#bfa0ff'],visuals=[['piercing','piercing','frost','armor'],['hammer','hammer','quake','hammer'],['lightning','lightning','siphon','shield']];
function skillVFX(skill,actor){const row=TYPES.indexOf(actor.foeType||actor.species||actor.archetype);if(row<0)return null;const index=kit(actor).findIndex(s=>s.id===skill.id);return {style:visuals[row][Math.max(0,index)],color:colors[row]};}
root.RemnantFactory={ID,TYPES,entry,rooms,walls,base,generate,kit,portrait,skillVFX};
})(globalThis);
