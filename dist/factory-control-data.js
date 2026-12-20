(function(root){
'use strict';
const W=root.RemnantWorld,R=root.RemnantRules,N=root.RemnantNPCSkills,Q=root.RemnantEconomy,ID='abandoned-factory-control';
N.ART_SHEETS['factory-control']={file:'icons-factory-control.webp',cols:5,rows:4,width:960,height:768,aspect:1};
const TYPES=['mutantSpider','failedSubject','bronzeAutomaton','transcendentMachine'];
const foe=d=>({anchorLevel:56,growth:45,powerGrowth:8,armorGrowth:4.1,resistGrowth:3.8,accuracyGrowth:1.1,evasionGrowth:.6,energy:24,energyGrowth:.45,regen:6.8,regenGrowth:.2,range:1.5,agility:28,move:5.5,...d});
Object.assign(W.FOES,{
 mutantSpider:foe({name:'Dị Tri Thù',icon:'♞',role:'Phép cận chiến · Độc, vồ và tơ trói',kind:'mutantSpider',species:'mutantSpider',minLevel:56,maxLevel:58,health:790,strength:225,armor:122,magicResist:154,accuracy:78,evasion:28,agility:34,move:6.3,type:'magic',healthWeight:.96}),
 failedSubject:foe({name:'Oán Nhân',icon:'⚒',role:'Vật lý cận chiến · Tam thủ và Phá Giáp',kind:'failedSubject',species:'failedSubject',minLevel:56,maxLevel:58,health:940,strength:228,armor:143,magicResist:125,accuracy:73,evasion:17,agility:25,move:5.6,type:'physical',healthWeight:1.12}),
 bronzeAutomaton:foe({name:'Đồng Nhân Cơ Khí',icon:'◉',role:'Vật lý tầm xa · Xuyên Giáp và loạt đạn',kind:'bronzeAutomaton',species:'bronzeAutomaton',anchorLevel:57,minLevel:57,maxLevel:59,health:820,strength:234,armor:150,magicResist:130,accuracy:80,evasion:18,agility:26,move:5.2,range:4.5,energy:26,regen:7.2,type:'physical'}),
 transcendentMachine:{name:'Cỗ Máy Siêu Việt',icon:'♛',role:'Miniboss · Lõi điều khiển Vật lý và Phép',kind:'transcendentMachine',species:'transcendentMachine',rank:'miniboss',bossLevel:55,health:3600,strength:285,armor:150,magicResist:138,accuracy:78,evasion:24,agility:26,energy:28,regen:7.4,move:5.2,range:1.5,critChance:10,critDamage:135,type:'physical'}
});
const entry={id:'portal-depths-control',...root.RemnantFactoryDepths.point(1537,161),destination:ID,arrivalPortalId:'portal-control-depths',name:'Nhà Máy Bỏ Hoang · Tầng 3',color:'#b5a4d9'};
W.PORTALS['abandoned-factory-depths'].push(entry);
const BOSS={id:'factory-transcendent-55',name:'Cỗ Máy Siêu Việt',icon:'♛',miniboss:true,members:[{type:'transcendentMachine',level:55},{type:'hydraulicMachine',level:55,fullStrength:true},{type:'hydraulicMachine',level:55,fullStrength:true}]};
BOSS.reward=BOSS.members.reduce((sum,m)=>sum+W.enemyXP(m),0);
const hall=root.RemnantFactory.interior(46,28,{
 border:[98,355,153,324,160,284,205,302,268,300,303,253,320,231,412,237,444,205,585,191,649,201,661,245,1557,249,1574,351,1607,357,1591,564,1592,628,1566,681,1589,784,1560,830,1409,830,1388,856,979,859,956,843,701,843,675,822,405,824,385,801,343,800,325,740,257,724,220,740,220,911,121,911,121,738,73,734,85,657,99,622],
 blocks:[[246,492,263,448,324,414,436,425,566,419,666,461,665,588,598,590,554,622,389,622,331,586,248,550]],
 fronts:[
  [623,245,525,247,453,280,439,308,402,348,393,366,380,377,354,416,347,441,326,459,355,478,343,531,345,545,401,604,403,660,448,665,577,562,592,554,613,390,614,341,580,256,545],
  [757,63,746,82,689,103,689,119,740,117,758],
  [866,222,746,232,689,257,690,265,725,311,735,334,761,337,861,286,845,283,771,223,771],
  [849,398,850,417,834,527,833,542,819,556,836,681,834,694,848]
 ],
 clues:{},
 rooms:[['PHÒNG THÍ NGHIỆM BỎ DỞ',378,275],['XƯỞNG MÁY CÂM LẶNG',201,449],['SẢNH THANG TỐI',173,755],['HÀNH LANG TRUNG TÂM',719,449],['GIAN BẢO TRÌ',521,719],['PHÒNG ĐIỀU KHIỂN CHÍNH',1130,519]],
 lights:[['spark',781,184],['spark',1377,190],['steam',450,360],['steam',984,197],['red',721,67],['red',1523,65],['red',355,867],['red',753,867],['red',1311,867],['lamp',605,400],['lamp',402,557],['lamp',650,528],['lamp',258,63]],
 packs:[[302,677],[153,468],[356,300],[581,259],[491,750],[720,488],[204,367],[721,307],[700,704],[947,799],[1331,794],[1526,653]]
});
Object.assign(BOSS,hall.point(1130,519),{arenaId:'factory-control-command'});
const base={id:ID,name:'Nhà Máy Bỏ Hoang · Tầng 3',subtitle:'Mệnh lệnh cuối cùng trong bóng tối',width:46,height:28,minLevel:56,maxLevel:59,levelLabel:'Quái Lv.56 – 59',factory:true,backdropKey:'factory-control-interior',factoryDepths:true,factoryControl:true,color:'#1f2632',spawn:hall.point(172,713),npcs:[],encounters:[],resources:[],...hall.terrain,portals:[{id:'portal-control-depths',...hall.point(172,859),destination:'abandoned-factory-depths',arrivalPortalId:entry.id,name:'Nhà Máy Bỏ Hoang · Tầng 2',color:'#92becd'}]};
const {rooms,ambient}=hall;
const seeded=seed=>{let n=(seed||56359)>>>0;return()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);};
// Original visit rolls also consumed random numbers on blocked cells. Keep
// that sequence for saved packs, never use the old floor for live movement.
function rollVisit(seed){
 const point=(x,y)=>({x:x*46/1606,y:y*28/979});
 const area=(x,y,w,h)=>({...point(x,y),w:w*46/1606,h:h*28/979});
 const box=(type,x,y,w,h)=>({...area(x,y,w,h),type,baked:true});
 const circle=(type,x,y,r)=>({...point(x,y),r:r*46/1606,type,baked:true});
 const floorAreas=[area(30,28,516,211),area(430,235,86,64),area(30,279,516,401),area(266,670,78,68),area(250,719,463,224),area(30,721,188,222),area(210,752,55,100),area(590,25,125,918),area(710,540,147,136),area(738,532,119,105),area(763,28,793,593),area(748,714,820,230),area(706,752,58,102)];
 const obstacles=[
  box('factoryBoiler',76,26,82,174),box('factoryConsole',193,117,103,47),box('factoryConsole',340,36,148,60),
  box('factoryGenerator',42,323,242,245),box('factoryGenerator',44,586,200,92),box('factoryCrates',217,281,120,52),box('factoryConsole',464,470,81,128),box('factoryConsole',497,311,43,120),circle('factoryCable',480,357,24),circle('factorySpiral',131,829,99),
  box('factoryConsole',756,312,86,112),box('factoryConsole',770,218,94,92),box('factoryConsole',825,145,113,80),box('factoryConsole',900,93,135,72),box('factoryConsole',1030,90,105,55),circle('factoryTesla',1190,80,57),box('factoryConsole',1270,94,120,75),box('factoryConsole',1382,145,108,78),box('factoryConsole',1475,230,79,175),box('factoryConsole',1410,410,105,147),box('factoryCrates',1406,557,112,47),
  box('factoryConsole',765,714,82,41),box('factoryGenerator',898,714,647,44),box('factoryPipes',748,894,797,48),box('factoryPipes',1548,714,20,230),circle('factoryCable',1497,794,30)
 ];
 const legacy={width:46,height:28,spawn:point(300,849),obstacles,floorAreas};
 const reserved=[point(272,814),point(1170,380)];
 const random=seeded(seed),zone={...legacy,encounters:[{...BOSS,members:BOSS.members.map(m=>({...m}))}],resources:[],props:[]},occupied=[zone.spawn,...reserved];
 function place(anchor){for(let i=0;i<800;i++){const p=i<100?{x:anchor.x+(random()-.5)*2,y:anchor.y+(random()-.5)*1.4}:{x:2+random()*42,y:2+random()*24};if(!W.walkable(zone,p)||occupied.some(o=>Math.hypot(p.x-o.x,p.y-o.y)<2.1)||p.x>22.2&&p.y<18.2||!W.pathTo(zone,zone.spawn,p))continue;occupied.push(p);return p;}throw Error('Factory control encounter has no reachable floor');}
 const sites=[['mutantSpider',56,8.5,23],['mutantSpider',57,11,16.5],['mutantSpider',58,10.2,5.3],['mutantSpider',57,18.5,3.3],['failedSubject',56,16.5,24],['failedSubject',57,19,17],['failedSubject',58,11.4,9.9],['failedSubject',58,18.6,10.9],['bronzeAutomaton',57,26.8,23.3],['bronzeAutomaton',58,34.5,23.3],['bronzeAutomaton',59,40.2,23.1],['bronzeAutomaton',58,18.6,6.4]];
 sites.forEach(([type,level,x,y],i)=>{const members=Array.from({length:2+(random()<.4?1:0)},()=>({type,level}));zone.encounters.push({id:'factory-control-pack-'+i,name:W.FOES[type].name,icon:W.FOES[type].icon,...place({x,y}),members,reward:members.reduce((sum,m)=>sum+W.enemyXP(m),0)});});return zone.encounters;
}
function generate(seed){return hall.placeGroups(base,rollVisit(seed),seed);}
W.registerZone(base,{generate,levels:[56,59],boss:BOSS,resources:{}});W.ENCOUNTER_COUNTS[ID]=13;W.REGIONS.solgaard.levelLabel='Lv1–59';
Q.MATERIAL_DROPS.mutantSpider={zone:ID,id:'fine-hide',min:1,max:3};Q.COOKING_DROPS.mutantSpider=[{zone:ID,id:'meat',min:1,max:2}];
Q.MATERIAL_DROPS.bronzeAutomaton={zone:ID,choices:['water-spirit','copper',['water-spirit','copper']],min:1,max:2};
Q.COOKING_DROPS.failedSubject=[{zone:ID,id:'fish',min:1,max:2}];
Q.MATERIAL_DROPS.transcendentMachine={zone:ID,choices:['copper','water-spirit',['copper','water-spirit']],min:2,max:5};
// Existing hydraulic guards keep the same raw-material loot when encountered upstairs.
Q.MATERIAL_DROPS.hydraulicMachine=[Q.MATERIAL_DROPS.hydraulicMachine,{zone:ID,choices:['copper','water-spirit'],min:1,max:2,chance:.5}];
const oldStats=W.enemyStats;W.enemyStats=(member,...args)=>{const stats=oldStats(member,...args);if(member.type==='transcendentMachine')stats.innerPower=R.round2(stats.damage*.65);return stats;};
const oldKit=N.kit;
function kit(actor){const type=actor.foeType||actor.species||actor.archetype,row=TYPES.indexOf(type);if(row<0)return oldKit(actor);const scale=actor.damageScale||1,magic=type==='mutantSpider',attr=magic?'innerPower':'strength',damageType=magic?'magic':'physical';
 const hit=(id,name,range,cost,cd,lo,hi,extra={})=>({id:id==='attack'?id:`npc-${type}-${id}`,name,activation:'active',type:'action',kind:'enemy',range,cost,cd,damageType,[damageType]:{min:{[attr]:lo*scale},max:{[attr]:hi*scale}},...extra});
 const buff=(id,name,cost,cd,extra={})=>({id:`npc-${type}-${id}`,name,activation:'active',type:'bonus',kind:'self',range:0,cost,cd,...extra});
 const mixed=(lo=.55,hi=.7)=>({secondary:{type:'magic',min:{innerPower:lo*scale},max:{innerPower:hi*scale}}});
 let skills;
 if(magic)skills=[hit('attack','Nanh Nhện Dị Hóa',1.5,0,0,.85,1.05),hit('venom','Độc Nha Vặn Mạch',1.5,25,2,1,1.18,{status:{type:'poison',turns:2,chance:55,requiresHit:true}}),hit('pounce','Vồ Qua Mạch Thép',3,30,4,.9,1.08,{leap:true,teleportToTarget:true,status:{type:'slow',turns:1,chance:40,power:.3,requiresHit:true}}),hit('web','Tơ Dị Chất Kết Khối',3,20,4,.65,.8,{status:{type:'root',turns:1,chance:55,requiresHit:true}})];
 if(type==='failedSubject')skills=[hit('attack','Nắm Đấm Méo Dạng',1.5,0,0,.9,1.05),hit('combo','Tam Thủ Vặn Xoắn',1.5,30,4,.35,.45,{strikes:3}),hit('crush','Bóp Nát Khớp Thép',1.5,25,2,1.05,1.2,{status:{type:'armorBreak',turns:2,chance:50,power:.2,requiresHit:true}}),hit('roar','Tiếng Gào Thí Nghiệm',0,25,4,.7,.85,{kind:'self',radius:2,status:{type:'accuracyDown',turns:2,chance:55,amount:10,requiresHit:true}})];
 if(type==='bronzeAutomaton')skills=[hit('attack','Đạn Đồng Nén Khí',4.5,0,0,.85,1.05),hit('pierce','Mũi Đồng Xuyên Thép',4.5,25,2,1.05,1.2,{ignoreArmor:.22}),hit('barrage','Loạt Đạn Rẻ Quạt',3.5,30,4,.85,1.05,{kind:'area',shape:'cone',angle:Math.PI/2,status:{type:'offBalance',turns:1,chance:45,power:.25,requiresHit:true}}),buff('brace','Khóa Chân Đồng Trụ',25,4,{shieldFlat:20,shieldHealth:.1,shieldTurns:2,buffs:[{type:'npcStats',name:'Khóa Chân Đồng Trụ',turns:2,statFlat:{accuracy:10}}]})];
 if(type==='transcendentMachine')skills=[hit('attack','Thiết Quyền Siêu Việt',1.5,0,0,.8,.95,mixed()),hit('sweep','Hoành Tảo Lõi Hư Không',2.4,30,2,.85,1.05,{...mixed(.65,.8),kind:'area',shape:'cone',angle:Math.PI*.65,status:{type:'knockback',turns:0,chance:55,distance:1,requiresHit:true}}),hit('pulse','Chấn Động Mạch Trung Tâm',0,40,4,.75,.9,{...mixed(.7,.85),kind:'self',radius:2.3,status:{type:'electricShock',turns:1,chance:40,power:.25,requiresHit:true}}),buff('overclock','Tái Khởi Động Siêu Việt',35,6,{shieldFlat:35,shieldHealth:.08,shieldTurns:2,buffs:[{type:'npcStats',name:'Tái Khởi Động Siêu Việt',turns:2,statPercent:{strength:.15,innerPower:.15}}]})];
 return skills.map((skill,i)=>({...skill,art:N.artFor('factory-control',row*5+i+1)}));
}
N.kit=kit;
function portrait(unit){const row=TYPES.indexOf(unit.foeType||unit.species||unit.archetype||unit.id);return row<0?'':`<svg class="actor-art actor-portrait foe-portrait" data-actor-sheet="factory-control-portraits" data-actor-id="${TYPES[row]}" viewBox="1 ${row*192+1} 190 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="assets/icons-factory-control.webp" width="960" height="768"/></svg>`;}
const visuals={mutantSpider:['fang','fang','claw','web'],failedSubject:['heavy','heavy','breaker','howl'],bronzeAutomaton:['piercing','piercing','explosiveArrow','armor'],transcendentMachine:['hammer','cleave','quake','shield']},colors={mutantSpider:'#ba84e1',failedSubject:'#b3a9c3',bronzeAutomaton:'#e6b27c',transcendentMachine:'#b79aef'};
function skillVFX(skill,actor){const type=actor.foeType||actor.species||actor.archetype;if(!TYPES.includes(type))return null;const i=kit(actor).findIndex(s=>s.id===skill.id);return {style:visuals[type][Math.max(0,i)],color:colors[type]};}
root.RemnantFactoryControl={ID,TYPES,base,BOSS,ambient,generate,kit,portrait,skillVFX};
})(globalThis);
