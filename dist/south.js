// Nam Thành Giao. All landmarks are foot positions on the 1672 × 941 painting.
(function(root){
'use strict';
const W=root.RemnantWorld,id='south-outskirts',name='Nam Thành Giao';
const width=96,height=54,sx=1672/width,sy=941/height;
const point=(x,y)=>({x:x/sx,y:y/sy});
const gate={id:'portal-tebacia-south',name,x:50.1,y:56.1,destination:id,arrivalPortalId:'portal-south-tebacia',color:'#8cd7ff'};
W.PORTALS.tebacia.push(gate);
const portals=[{id:gate.arrivalPortalId,name:W.ZONES.tebacia.name,...point(830,37),destination:'tebacia',arrivalPortalId:gate.id,color:'#ffdc85'}];
const npcs=[{id:'volta',name:'Volta',service:'Phụ bản',number:1,contactShadow:true,color:'#5083a4',...point(1392,754),
 quote:'Nghe thấy tiếng sấm dưới chân ngươi chứ? Từ khi viên tinh thạch trên đỉnh tháp sáng trở lại, không ai mở được cánh cửa này. Khi phong ấn được giải, ta sẽ dẫn ngươi vào Lôi Tháp.'}];

// Carve out the paths and clearings once. Keep the pool, cliffs, ruined
// masonry, tower and its perimeter wall outside the navigable surface.
const {floorTest,clipActor}=W.paintedTerrain(width,height,1672,941,polygon=>{
 polygon(1,802,3,858,3,866,84,975,107,1051,143,1125,142,1182,92,1220,94,1234,116,1327,122,1388,171,1425,199,1473,220,
  1442,293,1383,386,1342,441,1225,496,1115,504,1002,552,1006,600,1144,647,1174,690,1318,668,1375,681,1435,713,
  1513,767,1490,832,1399,852,1363,891,1333,883,1282,842,1163,825,1111,784,1119,714,983,646,855,708,785,784,
  660,841,465,840,305,786,296,708,261,668,159,611,170,466,281,390,319,292,455,247,323,213,288,160,397,121,
  607,114,710,84,787,103);
 const solid=(...p)=>polygon(0,...p);
 solid(311,265,459,246,588,214,584,255,506,262,371,283,309,330);
 solid(598,331,668,307,744,360,715,382,583,356);
 solid(637,218,704,177,735,206,667,237);
 solid(779,274,831,221,925,219,977,256,920,311,835,299);
 solid(902,410,965,404,995,426,984,449,930,444);
 solid(960,381,989,359,1011,379,987,398);
 solid(1016,394,1111,347,1182,358,1250,379,1207,425,1028,425);
 solid(1140,289,1265,240,1355,207,1398,232,1353,269,1227,307);
 solid(703,486,774,443,823,460,780,510,708,519);
 solid(847,544,923,514,978,562,933,582,875,580);
 solid(294,539,356,493,462,469,580,457,591,502,477,505,391,543,468,558,456,590,360,567);
 solid(202,576,258,538,306,594,269,619,196,609);
 solid(338,742,398,721,420,748,348,766);
 solid(662,626,721,589,770,586,812,649,682,650);
 solid(464,812,497,774,568,792,612,853,479,847);
 solid(880,700,972,655,1025,723,917,766,801,786);
},[
 [548,361,536,361,446,390,431,409,436,435,417,477,402,492,416,492,493,462,504,459,447,445,452,434,521,409,534,402,468,386,478,385,543],
 [332,631,327,631,293,643,288,650,310,656,282,678,268,681,324],
 [468,766,462,769,408,789,407,789,467],
 [256,882,254,887,189,909,188,908,256],
 [560,909,548,914,470,936,492,946,559],
 [604,206,596,216,543,230,552,244,525,267,510,265,569,281,553,283,600],
 [395,1214,385,1218,342,1238,342,1237,396],
 [721,968,708,971,655,995,651,992,714],
 [676,1171,665,1182,593,1206,600,1208,674],
 [772,1071,765,1080,702,1103,701,1114,765],
 [621,1282,583,1282,526,1302,495,1326,554,1321,618],
 [428,971,415,976,365,991,354,1000,413],
 [576,1371,552,1396,440,1400,379,1412,335,1427,391,1427,500,1413,573],
 [285,1288,266,1292,221,1306,218,1310,259],
 [678,436,653,444,635,478,627,490,672],
 [855,1310,819,1316,756,1330,753,1336,819],
 [850,1503,821,1512,764,1528,764,1534,826]
]);
// The painted arcs leave the crystal at the top and return below each brass finial.
// Each route follows the silhouette of the original conductor, in backdrop pixels.
const circuits=[
 [[1512,268],[1496,266],[1482,272],[1469,266],[1457,271],[1450,288],[1441,292],[1430,309],[1441,325],[1455,336],[1471,335],[1483,329],[1492,323]],
 [[1539,273],[1554,276],[1567,282],[1573,293],[1593,292],[1605,300],[1612,317],[1601,335],[1591,344],[1576,341],[1561,332],[1553,315]]
];
let glowSprite;
function charge(g,x,y,r,opacity){
 if(!glowSprite){
  glowSprite=root.document.createElement('canvas');
  glowSprite.width=glowSprite.height=128;
  const ctx=glowSprite.getContext('2d'),halo=ctx.createRadialGradient(64,64,0,64,64,64);
  halo.addColorStop(0,'#ecffff');halo.addColorStop(.14,'#76faffd9');
  halo.addColorStop(.48,'#09aaff62');halo.addColorStop(1,'#286dff00');
  ctx.fillStyle=halo;ctx.fillRect(0,0,128,128);
 }
 g.globalAlpha=opacity;g.drawImage(glowSprite,x-r,y-r,r*2,r*2);
}
function lightMotion(g,camera,v,now,night,lean){
 if(camera.x*sx>1650||(camera.x+v.w)*sx<1392||camera.y*sy>385||(camera.y+v.h)*sy<182)return;
 const t=now*.001,beat=.5+.5*Math.sin(t*3.6);
 g.save();g.scale(1/sx,1/sy);g.lineJoin=g.lineCap='round';
 g.globalCompositeOperation='lighter';
 charge(g,1525,273,55+night*24+beat*9,.09+.10*night+.05*beat);
 for(let side=0;side<2;side++){
  const route=circuits[side],phase=(t*.74+side*.47)%1,head=phase*(route.length+2);
  const surge=Math.max(0,1-Math.abs(head-7)/2.2);
  const strength=.54+.32*night+.12*surge;
  // Lock the ends and the metal contact. Only the intervening plasma wanders.
  g.beginPath();
  for(let i=1;i<route.length;i++){
   const [x,y]=route[i-1],[u,endY]=route[i],seed=i*17+side*37;
   g.moveTo(x,y);
   const bend=3*Math.sin(seed+t*11)+2*Math.sin(seed*2-t*17);
   g.lineTo(x+(u-x)*.38-bend*.46,y+(endY-y)*.38+bend);
   g.lineTo(x+(u-x)*.71+bend*.57,y+(endY-y)*.71-bend*.52);
   g.lineTo(u,endY);
   if(!lean&&i>1&&i!==7&&Math.abs(head-i)<.95){
    const d=side?1:-1,h=i<7?-1:1;
    g.lineTo(u+d*4,endY+h*6);g.lineTo(u+d*(2+bend),endY+h*9);g.lineTo(u+d*(9+bend),endY+h*15);
   }
  }
  if(!lean){g.strokeStyle='#265fff';g.lineWidth=12+night*4;g.globalAlpha=strength*.065;g.stroke();}
  g.strokeStyle='#168eff';g.lineWidth=5+night*2;g.globalAlpha=strength*.15;g.stroke();
  g.strokeStyle='#29dfff';g.lineWidth=2.15+night*.4;g.globalAlpha=strength*.43;g.stroke();
  g.strokeStyle='#deffff';g.lineWidth=.79+night*.18;g.globalAlpha=strength;g.stroke();
  // Pulses ride the circuit continuously between anchor points.
  for(let j=0;j<(lean?1:4);j++){
   const step=head-j*.3,k=Math.floor(step);
   if(k<0||k>=route.length-1)continue;
   const [x,y]=route[k],[u,endY]=route[k+1];
   charge(g,x+(u-x)*(step-k),y+(endY-y)*(step-k),10+night*5-j*2,
    (.82-j*.16)*Math.min(1,step,route.length-1-step));
  }
  charge(g,...route[0],11+night*4,.28+.19*night);
  charge(g,...route[route.length-1],8+night*3,.2+.14*night);
  charge(g,...route[7],12+surge*14+night*7,.24+.18*night+surge*.47);
 }
 if(!lean){
  for(let i=0;i<10;i++){
   const p=(t*.59+i*.618)%1;
   charge(g,1525+Math.cos(i*9.4+p*2)*(21+p*23),279-p*83,1.2+i%3,Math.sin(p*Math.PI)*(.45+.35*night));
  }
 }
 g.restore();
}
function ambientMotion(g,camera,v,now){
 if(camera.x*sx>187||camera.y*sy>370||(camera.y+v.h)*sy<315)return;
 const t=now*.001;
 g.save();g.scale(1/sx,1/sy);
 g.strokeStyle='#d8fbff';g.lineWidth=1.45;
 for(let i=0;i<3;i++){
  const age=(t*.62+i/3)%1;
  g.globalAlpha=.65*(1-age);g.beginPath();
  g.ellipse(136,337+13*age,8+39*age,2+8*age,-.15,0,Math.PI);g.stroke();
 }
 g.restore();
}
const types=[
 ['stormWolf','Lang Lôi','Cận chiến · Vồ và Sốc Điện',70,72,1320,322,190,198,98,31,1.5,7,'♞',[[686,143],[539,192],[401,342],[546,407],[328,469]]],
 ['emberBoar','Nanh Huyết Mộc','Cận chiến · Húc và làm choáng',71,73,1580,337,225,182,96,19,1.5,5,'♉',[[580,537],[366,616],[473,701],[651,740],[786,672]]],
 ['riftEye','Hư Không Nhãn','Phép tầm xa · Trói chân',72,75,1240,346,183,238,101,27,4.5,5,'◉',[[972,315],[1068,222],[1193,165],[1362,187],[1358,342]]],
 ['thunderGuard','Hộ Vệ Lôi Tháp','Cận chiến phép · Sốc Điện và Khiên Ảo',74,76,1620,358,235,219,102,20,1.5,5,'ϟ',[[1143,472],[1010,508],[845,600],[948,635],[1106,658]]]
];
const encounters=[];
for(const [kind,label,role,minLevel,maxLevel,health,strength,armor,magicResist,accuracy,evasion,range,move,icon,spots] of types){
 W.FOES[kind]={name:label,kind,species:kind,role,icon,minLevel,maxLevel,anchorLevel:minLevel,health,strength,armor,magicResist,accuracy,evasion,range,move,
  type:['stormWolf','emberBoar'].includes(kind)?'physical':'magic',growth:51,powerGrowth:8.8,armorGrowth:4.5,resistGrowth:4.3,accuracyGrowth:1.15,evasionGrowth:.65,energy:32,energyGrowth:.45,regen:8,regenGrowth:.2,agility:36};
 spots.forEach(([x,y],i)=>{
  const level=Math.min(maxLevel,minLevel+i),members=[{type:kind,level}];
  if(i%2||i===4)members.push({type:kind,level:Math.max(minLevel,level-1)});
  encounters.push({id:'south-'+kind+'-'+i,name:label,icon,...point(x,y),members,reward:members.reduce((total,m)=>total+W.enemyXP(m),0)});
 });
}
// One respawn clock for the family. Only the mother grants boss rewards.
W.FOES.stoneMother={name:'Tử Mẫu Thạch Quái',role:'Boss · Thạch mẫu',kind:'stoneMother',species:'stoneMother',icon:'◆',
 rank:'miniboss',bossLevel:75,health:4950,strength:379,armor:290,magicResist:219,accuracy:105,evasion:12,
 range:1.5,move:4,type:'physical',energy:38,regen:9,agility:30};
W.FOES.stoneChild={name:'Thạch Nhân con',role:'Cận chiến · Húc và làm chậm',kind:'stoneChild',species:'stoneChild',icon:'♦',
 minLevel:75,maxLevel:75,anchorLevel:75,health:1230,strength:296,armor:206,magicResist:151,accuracy:99,evasion:16,
 range:1.5,move:5,type:'physical',energy:30,regen:8,agility:34,
 growth:48,powerGrowth:8,armorGrowth:4,resistGrowth:3,accuracyGrowth:1,evasionGrowth:.6,energyGrowth:.45,regenGrowth:.2};
const family=['stoneMother','stoneChild','stoneChild'].map(type=>({type,level:75}));
const radius=1.65,damage=160,shieldPercent=10,shieldTurns=2,stunChance=25;
const hazard=`Từ vòng 2, cứ 3 vòng sẽ có 5 vùng đỏ. Đầu vòng sau, đá rơi gây ${damage} Sát thương Vật lý và có ${stunChance}% gây Choáng 1 lượt cho người chơi và Đồng Hành. Thạch Quái và Thạch Nhân trúng đá nhận Khiên Ảo bằng ${shieldPercent}% Máu tối đa trong ${shieldTurns} lượt.`;
const boss={hazard,id:'stone-mother-75',name:W.FOES.stoneMother.name,icon:'◆',miniboss:true,arenaId:'stone-court',
 ...point(707,430),members:family,reward:family.reduce((sum,m)=>sum+W.enemyXP(m),0)};
encounters.push(boss);
W.ENCOUNTER_COUNTS[id]=encounters.length;
const harvest=W.fixedResources(id,sx,sy,{
 moonstone:[[784,108],[585,298],[292,398],[192,500],[609,633],[799,535],[958,394],[1103,171],[1400,258],[1004,617]],
 bloodwood:[[921,120],[471,277],[759,334],[604,464],[296,662],[370,794],[697,814],[1297,158],[1255,419],[1184,694]]
});
W.registerZone({id,name,subtitle:'Dưới bóng Lôi Tháp',minLevel:70,maxLevel:76,levelLabel:'Từ Lv70',width,height,spawn:point(829,82),
 portals,npcs,encounters,resources:harvest.nodes,props:[],obstacles:[],fixedTerrain:true,backdropKey:'world-south',floorTest,clipActor,ambientMotion,lightMotion,
 lamps:[[1524/sx,278/sy,'towerCrystal'],[1475/sx,533/sy,'towerGlass'],[1598/sx,517/sy,'towerGlass'],
  [1406/sx,640/sy,'hearth'],[1491/sx,673/sy,'hearth'],[1456/sx,649/sy,'towerDoor']],color:'#84cbb0'},{levels:[70,76],boss,resources:harvest.counts});
// Sample in combat metres. The fallback is a pre-cleared formation, even with a constant RNG.
const terrain={id:'rockfall',team:'enemy',name:'Đá rơi',strength:damage,turnCount:0};
function markRocks({obstacles,width,height},random){
 const zones=[];
 for(let i=0;i<100&&zones.length<5;i++){
  const x=radius+random()*(width-2*radius),y=radius+random()*(height-2*radius);
  if(root.RemnantArenas.blocksPoint(obstacles,{x,y},.55))continue;
  if(zones.every(p=>Math.hypot(x-p.x,y-p.y)>radius*2+.1))zones.push({x,y});
 }
 return zones.length===5?zones:[{x:4,y:5},{x:6,y:8.8},{x:10,y:5.8},{x:15,y:3.6},{x:16,y:7.5}].map(p=>({x:p.x*width/20,y:p.y*height/12}));
}
function impact(zones,ctx){
 const C=root.RemnantCombat,R=root.RemnantRules,raw={physical:damage},contacts=[];
 for(const u of ctx.actors()){
  if(u.hp<=0||u.noTurn||!zones.some(p=>Math.hypot(u.x-p.x,u.y-p.y)<=radius+1e-7))continue;
  if(u.team==='enemy'&&(u.foeType==='stoneMother'||u.foeType==='stoneChild')){
   const n=C.shield(u,u,u.maxhp*shieldPercent/100,shieldTurns,ctx,{fixed:true,separate:true,layerKey:'shield:rockfall'});
   contacts.push({x:u.x,y:u.y,shield:true});
   ctx.log?.(u.name+' nhận '+n+' Khiên Ảo từ đá rơi.');
  }else{
   // The terrain has fixed strength and no penetration. No credit or on-hit skill procs.
   const n=R.finalDamageRange({min:raw,max:raw},terrain,u).min;
   const lost=C.damage(u,n,{type:'physical',effect:'rockfall'},ctx);
   ctx.log?.(u.name+' mất '+lost+' Máu do đá rơi.');
   const player=u.team==='hero'&&(u.classId||u.companionId)&&!u.summonerId&&!u.sativaReanimated;
   const stunned=player&&u.hp>0&&C.applyEffect(terrain,u,{type:'stun',turns:1,chance:stunChance,durationClock:'target'},ctx);
   contacts.push({x:u.x,y:u.y,stunned});
  }
 }
 return contacts;
}
function advance(state,round,ctx){
 if(round<=state.round)return;
 state.round=round;
 if(round%3===2){
  state.zones=markRocks(state,ctx.random);
  ctx.log?.('Đá sắp rơi! Rời 5 vùng đỏ trước vòng '+(round+1)+'.');
 }else if(round%3===0&&state.zones.length){
  const zones=state.zones;
  state.zones=[];
  return impact(zones,ctx);
 }
}
root.RemnantRockfall={radius,create:(obstacles,width=20,height=12)=>({round:0,obstacles,width,height,zones:[]}),advance};
})(globalThis);
