(function(root){
'use strict';
const W=root.RemnantWorld,R=root.RemnantRules,N=root.RemnantNPCSkills,ID='abandoned-factory-depths';
N.ART_SHEETS['factory-depths']={file:'icons-factory-depths.webp',cols:5,rows:4,width:960,height:768,aspect:1};
const TYPES=['scrapMachine','mutantHound','primordialMachine','electricPython'];
const foe=d=>({anchorLevel:49,growth:41,powerGrowth:7.6,armorGrowth:3.8,resistGrowth:3.5,accuracyGrowth:1.1,evasionGrowth:.6,energy:21,energyGrowth:.45,regen:6,regenGrowth:.2,range:1.5,agility:25,move:5,...d});
Object.assign(W.FOES,{
 scrapMachine:foe({name:'Cỗ Máy Phế Liệu',icon:'◆',role:'Cận chiến · Chống chịu, Khiên Ảo và Khống chế',kind:'scrapMachine',species:'scrapMachine',minLevel:49,maxLevel:52,health:780,strength:173,armor:137,magicResist:112,accuracy:65,evasion:13,agility:21,move:4.8,type:'physical',healthWeight:1.3,powerWeight:.88}),
 mutantHound:foe({name:'Chó Đột Biến',icon:'♞',role:'Cận chiến · Cắn Giảm Giáp, Xuyên Giáp và Vồ',kind:'mutantHound',species:'mutantHound',anchorLevel:51,minLevel:51,maxLevel:53,health:690,strength:192,armor:116,magicResist:94,accuracy:74,evasion:30,agility:35,move:6.5,critChance:8,critDamage:130,type:'physical',healthWeight:.95,powerWeight:1.05}),
 primordialMachine:foe({name:'Cỗ Máy Nguyên Sơ',icon:'◈',role:'Tầm trung · Sát thương hỗn hợp và Từ Trường',kind:'primordialMachine',species:'primordialMachine',anchorLevel:52,minLevel:52,maxLevel:54,health:750,strength:191,armor:127,magicResist:125,accuracy:70,evasion:18,agility:25,move:5.2,range:3,energy:24,regen:6.6,type:'physical'}),
 electricPython:foe({name:'Trăn Điện',icon:'ϟ',role:'Phép tầm xa · Phóng điện và Suy Yếu',kind:'electricPython',species:'electricPython',anchorLevel:54,minLevel:54,maxLevel:55,health:675,strength:205,armor:108,magicResist:138,accuracy:73,evasion:25,agility:30,move:5.7,range:4.5,energy:24,regen:7,type:'magic',healthWeight:.96})
});
// Match the painted plan-view floor: irregular rooms joined by real open doorways.
const point=(x,y)=>({x:x*50/1536,y:y*34/1024});
const area=(x,y,w,h)=>({...point(x,y),w:w*50/1536,h:h*34/1024});
const box=(type,x,y,w,h)=>({...area(x,y,w,h),type,baked:true});
const circle=(type,x,y,r)=>({...point(x,y),r:r*50/1536,type,baked:true});
const floorAreas=[area(32,32,815,287),area(32,319,699,261),area(32,579,365,211),area(390,630,55,70),area(423,598,507,112),area(768,346,314,362),area(965,700,117,285),area(154,780,60,55),area(30,810,239,176),area(506,700,72,55),area(294,741,346,238),area(668,741,273,238),area(925,825,60,80),area(974,306,76,54),area(883,30,620,284),area(1080,500,50,70),area(1116,350,383,633)];
const obstacles=[
 circle('factoryBoiler',237,178,119),box('factoryGenerator',492,168,185,105),circle('factoryBoiler',744,105,53),circle('factoryGenerator',164,408,70),circle('factoryGenerator',265,386,45),box('factoryGenerator',102,514,166,109),box('factoryConsole',389,449,228,62),
 circle('factorySpiral',122,901,95),box('factoryConsole',331,778,159,87),box('factoryCabinet',580,765,40,147),box('factoryCrates',681,892,134,68),box('factoryCrates',831,862,75,45),box('factoryCrates',712,760,61,42),box('factoryCrates',878,764,40,69),circle('factoryCable',715,849,36),
 circle('factoryBoiler',1225,187,56),box('factoryGenerator',986,65,114,65),box('factoryCabinet',1372,80,58,94),box('factoryConsole',939,215,48,60),box('factoryConsole',1340,275,80,35),box('factoryConsole',1262,419,94,478),box('factoryConsole',1187,482,50,114),box('factoryConsole',1142,672,48,148),box('factoryGenerator',1208,389,58,71),box('factoryCabinet',1393,500,43,103),box('factoryCrates',1416,710,42,108)
];
const rooms=[['SẢNH THANG CŨ',234,845],['XƯỞNG PHÂN RÃ',365,554],['PHÒNG ĐIỆN TẮT',536,890],['KHO LINH KIỆN',810,828],['PHÂN XƯỞNG NGẬP',1110,270],['BĂNG CHUYỀN HỎNG',1410,905]].map(([name,x,y])=>({name,...point(x,y)}));
const portals=[{id:'portal-depths-factory',...point(234,845),destination:'abandoned-factory',arrivalPortalId:'portal-factory-depths',name:'Nhà Máy Bỏ Hoang · Tầng 1',color:'#b6c7c8'}];
const base={id:ID,name:'Nhà Máy Bỏ Hoang · Tầng 2',subtitle:'Hơi ẩm dưới những mạch điện chết',width:50,height:34,minLevel:49,maxLevel:55,levelLabel:'Quái Lv.49 – 55',factory:true,factoryDepths:true,color:'#293940',spawn:point(233,786),npcs:[],encounters:[],resources:[],obstacles,floorAreas,props:[],portals,rooms};
const ambient=[['spark',1430,383],['spark',624,942],['spark',1280,821],['steam',240,145],['steam',580,228],['steam',190,570],['red',1474,643],['red',376,751],['lamp',1076,693],['lamp',590,36],['lamp',1317,33],['lamp',40,610],['lamp',150,829]].map(([kind,x,y])=>[kind,...Object.values(point(x,y))]);

const seeded=seed=>{let n=(seed||49552)>>>0;return()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);};
function generate(seed){
 const random=seeded(seed),zone={...base,obstacles:base.obstacles.map(o=>({...o})),props:[],encounters:[],resources:[]},occupied=[zone.spawn,...portals,...(W.QUEST_POINTS_BY_ZONE[ID]||[])];
 function place(anchor){for(let i=0;i<1000;i++){const p=anchor&&i<200?{x:anchor.x+(random()-.5)*2.1,y:anchor.y+(random()-.5)*1.4}:{x:2+random()*46,y:2+random()*30};if(!W.walkable(zone,p)||occupied.some(o=>Math.hypot(p.x-o.x,p.y-o.y)<2)||!W.pathTo(zone,zone.spawn,p))continue;occupied.push(p);return p;}throw Error('Factory depths encounter has no reachable floor');}
 const sites=[['scrapMachine',49,10.8,22.8],['scrapMachine',50,17.4,29.5],['scrapMachine',51,28.5,27.5],['scrapMachine',52,46.2,29.5],['mutantHound',51,30.7,20.1],['mutantHound',52,21,22.1],['mutantHound',53,12,11.1],['mutantHound',51,2.7,21.5],['primordialMachine',52,26.5,8.5],['primordialMachine',53,24.5,16],['primordialMachine',54,35.8,23.5],['primordialMachine',53,43,12.2],['electricPython',54,46.5,8],['electricPython',55,32.4,5.5],['electricPython',55,14.5,2.4]];
 sites.forEach(([type,level,x,y],i)=>{const members=Array.from({length:2+(random()<.4?1:0)},()=>({type,level}));zone.encounters.push({id:'factory-depths-pack-'+i,name:W.FOES[type].name,icon:W.FOES[type].icon,...place({x,y}),members,reward:members.reduce((n,m)=>n+W.enemyXP(m),0)});});
 return zone;
}
W.registerZone(base,{generate,levels:[49,55],resources:{}});W.ENCOUNTER_COUNTS[ID]=15;W.REGIONS.solgaard.levelLabel='Lv1–55';
for(const type of ['scrapMachine','primordialMachine'])root.RemnantEconomy.MATERIAL_DROPS[type]={zone:ID,choices:['copper','water-spirit'],min:1,max:2,chance:.5};
for(const type of ['mutantHound','electricPython'])root.RemnantEconomy.COOKING_DROPS[type]=[{zone:ID,id:'meat',min:1,max:2}];
for(const type of ['mutantHound','electricPython'])root.RemnantEconomy.MATERIAL_DROPS[type]={zone:ID,id:'fine-hide',min:1,max:3};
const oldStats=W.enemyStats;W.enemyStats=(member,...args)=>{const stats=oldStats(member,...args);if(member.type==='primordialMachine')stats.innerPower=R.round2(stats.damage*.55);return stats;};
const oldKit=N.kit;
function kit(actor){const type=actor.foeType||actor.species||actor.archetype,row=TYPES.indexOf(type);if(row<0)return oldKit(actor);const scale=actor.damageScale||1,magic=type==='electricPython',attr=magic?'innerPower':'strength',damageType=magic?'magic':'physical';
 const hit=(id,name,range,cost,cd,lo,hi,extra={})=>({id:id==='attack'?id:`npc-${type}-${id}`,name,activation:'active',type:'action',kind:'enemy',range,cost,cd,damageType,[damageType]:{min:{[attr]:lo*scale},max:{[attr]:hi*scale}},...extra});
 const buff=(id,name,cost,cd,effects)=>({id:`npc-${type}-${id}`,name,activation:'active',type:'bonus',kind:'self',range:0,cost,cd,buffs:effects});
 const mixed=(lo=.55,hi=.7)=>({secondary:{type:'magic',min:{innerPower:lo*scale},max:{innerPower:hi*scale}}});
 let skills;
 if(type==='scrapMachine')skills=[hit('attack','Kẹp Sắt Phế Tích',1.5,0,0,.8,.95),hit('slow','Tấm Giáp Nghiến Chân',1.5,20,2,.85,1,{status:{type:'slow',turns:2,chance:65,power:.3,requiresHit:true}}),hit('stun','Chùy Phế Liệu Dập Nát',1.5,30,4,1,1.15,{status:{type:'stun',turns:1,chance:35,requiresHit:true}}),{...buff('shield','Vỏ Phế Liệu Tích Năng',25,4,[]),shieldFlat:25,shieldHealth:.12,shieldTurns:2}];
 if(type==='mutantHound')skills=[hit('attack','Hàm Răng Biến Dị',1.5,0,0,.9,1.05),hit('rend','Ngoạm Rách Giáp',1.5,20,2,1,1.15,{status:{type:'armorBreak',turns:2,chance:55,power:.18,requiresHit:true}}),hit('pounce','Vồ Qua Vệt Dầu',3.5,25,4,.95,1.15,{teleportToTarget:true,leap:true}),hit('pierce','Nanh Xuyên Mảnh Thép',1.5,20,2,1.05,1.2,{ignoreArmor:.25})];
 if(type==='primordialMachine')skills=[hit('attack','Xung Lực Cổ Máy',3,0,0,.65,.8,mixed()),hit('silence','Sóng Câm Nguyên Sơ',3,25,2,.75,.9,{...mixed(.6,.75),status:{type:'silence',turns:1,chance:40,requiresHit:true}}),hit('magnet','Vòng Hút Từ Tâm',3,35,4,.55,.7,{...mixed(.65,.8),kind:'area',radius:1.6,status:{type:'pull',turns:0,chance:100,requiresHit:true,pullToCastPoint:true,meleeRange:.4},description:'Mục tiêu trúng đòn bị hút về tâm vùng từ trường; dừng trước vật cản và các đơn vị khác.'}),buff('stabilize','Ổn Định Tâm Từ',20,4,[{type:'npcStats',name:'Ổn Định Tâm Từ',turns:2,statFlat:{accuracy:8},statPercent:{magicResist:.1}}])];
 if(magic)skills=[hit('attack','Tia Điện Xà',4.5,0,0,.85,1),hit('bolt','Thiểm Điện Rút Lực',4.5,20,2,1,1.15,{status:{type:'weakness',turns:2,chance:55,power:.18,requiresHit:true}}),hit('arc','Phóng Lôi Xuyên Mạch',4.5,25,4,1.05,1.2,{kind:'area',shape:'line',width:.65}),buff('coil','Cuộn Mạch Tĩnh Điện',20,4,[{type:'npcStats',name:'Cuộn Mạch Tĩnh Điện',turns:2,statFlat:{evasion:8},statPercent:{magicResist:.15}}])];
 return skills.map((skill,i)=>({...skill,art:N.artFor('factory-depths',row*5+i+1)}));
}

N.kit=kit;
function portrait(unit){const type=unit.foeType||unit.species||unit.archetype||unit.id,row=TYPES.indexOf(type);return row<0?'':`<svg class="actor-art actor-portrait foe-portrait" data-actor-sheet="factory-depths-portraits" data-actor-id="${type}" viewBox="1 ${row*192+1} 190 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="assets/icons-factory-depths.webp" width="960" height="${TYPES.length*192}"/></svg>`;}
const visuals={scrapMachine:['hammer','heavy','hammer','shield'],mutantHound:['fang','rend','claw','fang'],primordialMachine:['arcane','curse','stormVortex','blessing'],electricPython:['lightning','lightning','lightning','armor']};
function skillVFX(skill,actor){const type=actor.foeType||actor.species||actor.archetype;if(!TYPES.includes(type))return null;const index=kit(actor).findIndex(s=>s.id===skill.id);return {style:visuals[type][Math.max(0,index)],color:{scrapMachine:'#a7c9be',mutantHound:'#a7b9d1',primordialMachine:'#b3a0f2',electricPython:'#89dafa'}[type]};}

root.RemnantFactoryDepths={ID,TYPES,base,rooms,ambient,generate,kit,portrait,skillVFX};
})(globalThis);
