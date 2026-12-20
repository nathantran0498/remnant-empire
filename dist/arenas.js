(function(root){
'use strict';
const DEFAULT='ruins';
const LAYOUTS={
 ruins:{id:'ruins',name:'Đường mòn tàn tích',theme:'ruins',seed:7143,obstacles:[{x:8.1,y:3.4,w:1.05,h:2.65,type:'wall'},{x:10.8,y:8,w:2.1,h:.9,type:'wall'},{x:4,y:3.2,r:.65,type:'tree'},{x:16.9,y:9.2,r:.78,type:'tree'},{x:12.8,y:2.3,r:.55,type:'pillar'}]},
};
// Exploration courts use world metres throughout. Each atlas has two paintings.
// Solid sprites are separate from the ground, with their own footprint and depth.
const rock=(x,y,r=.94)=>({type:'rock',x,y,r});
const oak=(x,y,variant=0,height=4.6)=>({type:'tree',x,y,r:.72,variant,height});
const snag=(x,y)=>({type:'deadTree',x,y,r:.76});
const shard=(x,y,r,variant)=>({type:'caveSpire',x,y,r,variant,size:r*1.82});
const box=(type,cx,front,w,h)=>({type,x:cx-w/2,y:front-h,w,h});
const trunk=(x,y,w=3)=>box('log',x,y,w,.86);
const stakes=(x,y,w=3.4)=>box('palisade',x,y,w,.92);
const cart=(x,y)=>box('wagon',x,y,3.25,1.38);
const casks=(x,y)=>box('barrels',x,y,1.86,1.05);
const broken=(x,y,w)=>box('ruin',x,y,w,1.25);
const machine=(name,x,y,w=3,h=1.7)=>box('factory'+name,x,y,w,h);
// Coordinates within each 1254 x 627 plate. The outer strip is non-playable
// scenery. Short bank rectangles trace the parts that protrude into play.
const banks={
 irrawa:[[[0,205,174],[0,123,216],[1100,1254,167]],[[0,150,138],[288,930,106],[1090,1254,147]]],
 taxorr:[[[0,164,180],[212,587,114],[1117,1254,163]],[[0,126,232],[0,176,160],[1090,1254,235],[1040,1254,174]]],
 bolspock:[[[0,188,141],[0,330,103],[1144,1254,111]],[[0,158,119],[984,1254,141]]],
 frontier:[[[0,235,140],[0,130,176],[235,430,106],[1012,1254,116],[1122,1254,170]],[[0,222,109],[0,116,160],[1064,1254,162]]],
 mawles:[[[0,152,140],[1130,1254,130]],[[0,1254,96],[0,113,146]]],
 cave:[[[0,123,138],[580,848,101],[1080,1254,131]],[[0,150,131],[1108,1254,130]]],
 vale:[[[0,215,152],[1021,1254,155]],[[0,1254,116],[0,153,155],[1110,1254,156]]],
 veyrath:[[[0,291,112],[0,119,180]],[[0,252,149],[252,420,119],[1143,1254,104]]],
 mill:[[[0,1254,116],[0,112,164],[1150,1254,164]],[[0,1254,96],[0,117,149],[1135,1254,163]]]
};
const FIELD_IDS={};
function court(zone,id,name,theme,atlas,panel,width,height,obstacles,extras={}){
 const sheet='field-'+atlas;
 const frame={left:80,top:78,right:1174,bottom:572};
 const {left,top,right,bottom}=frame;
 for(const [x0,x1,y] of banks[atlas][panel]){
  const start=Math.max(left,x0),end=Math.min(right,x1);
  obstacles.push({type:'bank',baked:true,x:(start-left)*width/(right-left),y:0,
   w:(end-start)*width/(right-left),h:(y-top)*height/(bottom-top)});
 }
 const textures=[sheet,'landscape-props','terrain-structures','props'];
 if(obstacles.some(o=>['wagon','barrels','grain','rubble','wheel'].includes(o.type)))textures.push('frontier');
 if(theme==='cave')textures.push('caveprops');
 if(theme==='veyrath')textures.push('veyrath','ground','ridge','fields');
 if(theme==='factory')textures.push('factory');
 LAYOUTS[id]={id,name,theme,sheet,panel,frame,width,height,obstacles,textures,...extras};
 (FIELD_IDS[zone]??=[]).push(id);
}
// A clear first approach to the wolves, then either flanking cover or a ford.
court('irrowa','forest-clearing','Trảng Nắng','clearing','irrawa',0,26,18,[
 oak(5,5.6,1),rock(11,4.5,1.15),oak(18,5.2),trunk(15,14.1,3.6),rock(21.5,11.5),rock(7,14.3,.8)
]);
court('irrowa','forest-brook','Lối Ven Suối','brook','irrawa',1,28,19,[
 rock(7,5.3),trunk(12.7,5.9,4),rock(17.8,9.8,1.28),oak(10,15.1),rock(23,14.6),oak(22,5,1),rock(4,12)
]);
court('taxorr','taxorr-mire','Bến Đá Ngập','swamp','taxorr',0,28,19,[
 snag(8,6.3),broken(14,9.9,3.4),rock(18,4.6),rock(10.6,13.6),trunk(20,14.1),snag(24,7.6)
]);
court('taxorr','taxorr-roots','Rễ Cây Chết','swamp','taxorr',1,26,18,[
 trunk(8.3,8),snag(13.8,4.6),snag(12.2,13.1),rock(18.4,10.3,1.2),trunk(21.4,5.4),rock(5.1,14.5)
]);
court('bolspock','bolspock-barricade','Lũy Quân Y','war','bolspock',0,28,19,[
 stakes(10.2,6.1,4.3),stakes(18,13.9,4.3),cart(20.1,5.4),casks(8,14),box('grain',15,9.8,2.1,1.1),snag(24,10.4)
]);
court('bolspock','bolspock-embers','Trại Tàn Tro','war','bolspock',1,30,20,[
 cart(12,10.5),casks(16,10.4),snag(21,6),box('rubble',22,15.5,3,1.24),rock(6,5),trunk(8.6,15.7),casks(15,4.4)
],{fires:[{x:22,y:15,r:.62},{x:8.3,y:15.35,r:.38}]});
court('frontier','frontier-convoy','Đường Tiếp Tế','frontier','frontier',0,30,20,[
 cart(10,6.6),cart(20.7,14.7),casks(13,7),box('grain',17.7,14.4,2.35,1.1),snag(24,5.7),rock(7,14),rock(16.4,4.5)
]);
court('frontier','frontier-breach','Cửa Lũy Vỡ','frontier','frontier',1,28,19,[
 stakes(12.6,5.4,4),stakes(15.4,14.5,4),box('rubble',14,10.1,3.4,1.48),casks(7.7,8.6),snag(20.2,7.3),rock(23.8,13.6)
],{fires:[{x:13.1,y:9.6,r:.45}]});
court('mawles','mawles-meadow','Lối Hoa Xuân','mawles','mawles',0,26,18,[
 oak(6.5,5.8,3),rock(13,5.1,1.3),rock(10.1,12.3,1.05),oak(17.5,14,3),rock(20.2,7.4),rock(5,14.9,.77)
]);
court('mawles','mawles-lotus','Ghềnh Sen Ngân Lưu','mawles','mawles',1,30,20,[
 rock(10,8.2,1.3),rock(13.1,10.1,.94),rock(16.1,12.1,1.15),oak(21,6.3,3),trunk(22,15.7,3.6),oak(6,15,1),rock(16.6,4.6,.8)
]);
court('mawles-cave','cave-grotto','Hang Lam Thạch','cave','cave',0,26,18,[
 shard(9,5.3,1.18,0),shard(17,13,1.3,0),rock(16,6.1),rock(7.7,11),shard(21.5,8.2,.86,0),rock(11.4,14.6)
]);
court('mawles-cave','cave-veins','Mạch Thạch Anh','cave','cave',1,28,19,[
 shard(14,9.5,1.58,1),rock(11.6,9.3,.86),shard(6.1,5.9,1.1,1),rock(21,5),shard(21.5,14.7,1.16,1),rock(7,14.8,.85)
]);
court('mawles-cave-depths','cave-copper-vault','Hành Lang Mạch Đồng','cave','cave',0,30,20,[
 rock(8,5),rock(12.3,5.8,1.1),shard(16,6.8,1.15,0),shard(13.5,14,1.25,0),rock(17.1,15.3,1.25),rock(21.5,15),rock(23.2,8.4,1.12)
]);
court('mawles-cave-depths','cave-amethyst','Khoang Tử Tinh','cave','cave',1,28,19,[
 shard(9.5,9.5,1.36,1),shard(18.5,9.5,1.36,1),shard(14,4.7,1.14,1),shard(14,14.5,1.14,1),rock(6.6,14.6),rock(21.4,4.5)
]);
court('beast-vale','vale-fern-court','Sân Dương Xỉ','beast-vale','vale',0,28,19,[
 oak(10.6,6),trunk(14.6,10.5,4.3),rock(19.5,13.3,1.25),oak(22.7,6,1),rock(8.4,14,.92),rock(5,7.3)
]);
court('beast-vale','vale-stone-pen','Đàn Tế Muôn Thú','beast-vale','vale',1,30,20,[
 broken(11,6,3.6),broken(19,15.4,3.6),broken(19,6,2.5),broken(11,15.4,2.5),rock(6,10),rock(24,10),oak(15,17.1,1,3.9)
]);
court('veyrath','veyrath-fields','Bãi Tuốt Lúa','veyrath','veyrath',0,28,19,[
 box('veyrathWagon',10.5,9.7,3,1.38),box('veyrathSacks',17,5,2.6,1.15),box('veyrathSacks',17,14.7,2,1.05),
 snag(8,14.7),rock(21.4,8.6,1.07),rock(6.2,5.1)
]);
court('veyrath','veyrath-canal','Đường Ray Dẫn Nước','veyrath','veyrath',1,30,20,[
 box('veyrathSluice',12.5,6.8,2.75,1.1),box('veyrathWagon',18,13.4,3,1.5),casks(22.5,6.3),trunk(9,14.2),rock(6,7.8),rock(24,15.6,1.1)
]);
court('abandoned-factory','mill-pumps','Trạm Bơm Hơi Nước','factory','mill',0,28,19,[
 machine('Boiler',9.8,6.7),machine('Boiler',18.2,6.7),machine('Crates',14,13.3,4.1),casks(7.8,14),machine('Cabinet',21.4,14.8,2.3)
]);
court('abandoned-factory','mill-core','Sảnh Lõi Điện','factory','mill',1,26,18,[
 machine('Tesla',13,10.3,2.65,2.15),machine('Crates',8.1,6,2.6),machine('Crates',18,14.5,2.6),machine('Cabinet',20,5.4),casks(6,13.7)
]);
court('abandoned-factory-depths','mill-wreckage','Xưởng Phân Rã','factory','mill',0,30,20,[
 machine('Crates',11,6.3,4.3),machine('Boiler',11,11),machine('Crates',19,15.6,4.3),machine('Generator',19,10.9),casks(7.3,16),casks(22.5,5)
]);
court('abandoned-factory-depths','mill-blackout','Buồng Ngắt Mạch','factory','mill',1,28,19,[
 machine('Cabinet',14,6.8,4.6),machine('Cabinet',14,14,4.6),machine('Tesla',7.8,10.2,2.15),machine('Tesla',20.2,10.2,2.15),casks(21.7,15.5),casks(6.3,4.5)
]);
court('abandoned-factory-control','mill-service','Gian Bảo Trì','factory','mill',0,28,19,[
 machine('Crates',10.4,6.2),machine('Generator',14,10.6,4),machine('Crates',17.6,14.9),machine('Console',7.1,14.7),machine('Console',21,6.6)
]);
court('abandoned-factory-control','mill-command','Trung Tâm Điều Khiển','factory','mill',1,30,20,[
 machine('Console',15,6,5.3),machine('Console',15,15.6,5.3),machine('Tesla',9.8,8.7,2.2),machine('Tesla',20.2,12.6,2.2),casks(22.6,5.4),casks(7.4,15.8)
]);
const {irrowa:FOREST_IDS,taxorr:SWAMP_IDS,bolspock:WAR_IDS,frontier:FRONTIER_IDS,mawles:MAWLES_IDS,
 'mawles-cave':CAVE_IDS,'beast-vale':VALE_IDS,veyrath:VEYRATH_IDS}=FIELD_IDS;

const TOMB_HALL='tomb-hall',TOMB_SANCTUM='tomb-sanctum';
LAYOUTS[TOMB_HALL]={id:TOMB_HALL,name:'Hành lang Hộ Mộ',theme:'tomb',seed:30523,
 obstacles:[{type:'pillar',x:6.9,y:4.7,r:.55},{type:'pillar',x:6.9,y:9.5,r:.55},
  {type:'rock',x:13.6,y:2.3,r:.63},{type:'wall',x:11.7,y:9.4,w:3.1,h:.6}]};
LAYOUTS[TOMB_SANCTUM]={id:TOMB_SANCTUM,name:'Điện Tattankhamun',theme:'tomb',tombBoss:true,seed:30612,
 obstacles:[{type:'pillar',x:4.3,y:2.4,r:.56},{type:'pillar',x:8.2,y:2.3,r:.56},
  {type:'pillar',x:16.8,y:2.4,r:.56},{type:'pillar',x:16.7,y:9.8,r:.56},
  {type:'wall',x:11.7,y:10,w:2.8,h:.55}]};
// Legacy industrial rooms belong to the sewer dungeon.
LAYOUTS['factory-pumps']={id:'factory-pumps',name:'Gian Bơm Áp Lực',theme:'factory',seed:43101,obstacles:[{x:6.3,y:2.3,w:2.4,h:1,type:'factoryBoiler',size:3},{x:12.8,y:9.5,w:2.2,h:.9,type:'factoryBoiler',size:2.8},{x:17,y:3,w:1.4,h:.7,type:'factoryCabinet',size:2},{x:3,y:9.7,w:1.5,h:.6,type:'factoryCrates',size:2}],props:[]};
LAYOUTS['factory-core']={id:'factory-core',name:'Sảnh Lõi Điện',theme:'factory',seed:46201,obstacles:[{x:8.5,y:2.1,w:1.6,h:1,type:'factoryTesla',size:2.7},{x:12.5,y:9.8,w:2.6,h:1,type:'factoryGenerator',size:3.3},{x:16.5,y:2.4,w:2,h:.7,type:'factoryConsole',size:2.7},{x:3,y:9.2,w:1.4,h:.7,type:'factoryCrates',size:2}],props:[]};
LAYOUTS['factory-control-command']={id:'factory-control-command',name:'Phòng Điều Khiển Chính',theme:'factory',factoryDepths:true,factoryControl:true,seed:55917,obstacles:[{x:6,y:1.7,w:3.3,h:1.1,type:'factoryConsole'},{x:11.2,y:1.7,w:3.3,h:1.1,type:'factoryConsole'},{x:17.2,y:2.8,w:1,h:2.1,type:'factoryCabinet'},{x:6,y:9.8,w:2.2,h:1,type:'factoryCrates'}],props:[]};
LAYOUTS['factory-depths-wreckage']={id:'factory-depths-wreckage',name:'Xưởng Phân Rã',theme:'factory',factoryDepths:true,seed:49511,obstacles:[{x:6.2,y:2,w:2.2,h:1.3,type:'factoryPipes'},{x:13,y:9.2,w:2.4,h:1.6,type:'factoryCabinet'},{x:16.5,y:2.3,w:2,h:1.3,type:'factoryGenerator'},{x:3,y:9.3,w:1.8,h:1.3,type:'factoryCrates'}],props:[]};
LAYOUTS['factory-depths-blackout']={id:'factory-depths-blackout',name:'Phòng Điện Tắt',theme:'factory',factoryDepths:true,seed:52631,obstacles:[{x:8.2,y:2,w:2.1,h:1.4,type:'factoryCabinet'},{x:12.5,y:9.3,w:2.5,h:1.5,type:'factoryGenerator'},{x:17,y:2.4,w:1.6,h:1.2,type:'factoryPipes'},{x:3,y:9.2,w:2,h:1.4,type:'factoryCrates'}],props:[]};
LAYOUTS['ranked-court']={id:'ranked-court',name:'Đấu trường Tebacia',theme:'ruins',seed:48177,obstacles:[{x:10,y:2.2,r:.52,type:'pillar'},{x:10,y:9.8,r:.52,type:'pillar'}]};
LAYOUTS['orven-court']={id:'orven-court',name:'Đài Hải Đăng',theme:'east-coast',seed:6565,obstacles:[],props:[],fires:[]};
LAYOUTS['south-court']={id:'south-court',name:'Bãi cỏ Lôi Tháp',theme:'south-outskirts',seed:7076,obstacles:[],props:[],fires:[]};
LAYOUTS['stone-court']={...LAYOUTS['south-court'],id:'stone-court',name:'Mạch đá hổ phách',obstacles:[
 {x:3.3,y:2.6,r:.77,type:'rock',crag:0},{x:7.3,y:4,r:.94,type:'rock',crag:3},
 {x:12.5,y:2,r:.72,type:'rock',crag:2},{x:12.7,y:8.3,r:.9,type:'rock',crag:0},
 {x:8.6,y:9.9,r:.77,type:'rock',crag:1},{x:16.9,y:9.95,r:.83,type:'rock',crag:2}
]};
LAYOUTS['coast-strand']={id:'coast-strand',name:'Bãi triều',theme:'east-coast',seed:6569,obstacles:[{x:6,y:3,r:.61,type:'rock'},{x:12,y:9,r:.65,type:'rock'}],props:[],fires:[]};
LAYOUTS['west-road']={id:'west-road',name:'Đường xe lương',theme:'west-relay',seed:6064,obstacles:[{x:6,y:3,r:.65,type:'rock'},{x:13,y:8.5,w:2,h:.65,type:'log'}],props:[],fires:[]};
function get(id){const layout=LAYOUTS[id]||LAYOUTS[DEFAULT];return {...layout,...(layout.road?{road:layout.road.map(p=>({...p}))}:{}),obstacles:layout.obstacles.map(o=>({...o})),fires:(layout.fires||[]).map(f=>({...f})),props:(layout.props||[]).map(p=>({...p}))};}
// Exploration layouts are already at battle scale. Dungeons and special
// encounters keep their authored projection and boss scaling.
function battleFloor(layout,boss){
 if(layout.sheet)return {k:1,width:layout.width,height:layout.height,obstacles:layout.obstacles};
 if(layout.theme==="tower")return {k:1,width:32,height:24,obstacles:[]};
 const circle=layout.id==='orven-court',k=circle?root.RemnantOrven.scale:boss?root.RemnantWorld.BOSS_SCALE:1;
 const obstacles=k===1?layout.obstacles:layout.obstacles.map(o=>{
  const scaled={...o};
  for(const key of ['x','y','w','h','r','height','size'])if(typeof o[key]==='number')scaled[key]*=k;
  return scaled;
 });
 return {k,width:circle?root.RemnantOrven.center.x*2:20*k,height:(circle?16:12)*k,obstacles};
}
function depth(o){return o.y+(o.h||0);}
// Leave room for the sprite and health bar on the first frame. Movement still
// tests only the footprint, so players can walk behind branches and machinery.
function clearSpawn(layout,p){
 return !layout.obstacles.some(o=>{
  if(o.baked)return false;
  const radius=o.r||o.w/2,reach=o.height||o.size||(o.type==='deadTree'?3.5:o.h?o.h+1.25:radius*1.45);
  const dy=depth(o)-p.y;
  return dy>=-.85&&dy<=reach+.35&&Math.abs(p.x-o.x-(o.w||0)/2)<Math.max(radius,reach*.46)+.72;
 });
}
function placeUnits(list,width,height,step,spacing,terrainFree,arenaId,desired=1.1){
 const layout=LAYOUTS[arenaId];
 const open=layout?.sheet?p=>terrainFree(p)&&clearSpawn(layout,p):terrainFree;
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 const occupied=[],displaced=[];
 // Preserve authored positions that already work before relocating any blocked unit.
 for(const unit of list){
  if(unit.hp<=0)continue;
  const valid=open(unit)&&occupied.every(other=>dist(unit,other)>=spacing);
  (valid?occupied:displaced).push(unit);
 }
 for(const unit of displaced){
  let closest=null,roomiest=null,closestDistance=Infinity,roomyDistance=Infinity;
  for(let y=.75;y<=height-.55;y+=step)for(let x=.5;x<=width-.45;x+=step){
   const point={x,y};
   if(!open(point)||occupied.some(other=>dist(point,other)<spacing))continue;
   const distance=dist(point,unit);
   if(distance<closestDistance){closest=point;closestDistance=distance;}
   if(distance<roomyDistance&&occupied.every(other=>dist(point,other)>=desired)){roomiest=point;roomyDistance=distance;}
  }
  const spawn=roomiest||closest;
  if(!spawn)throw new Error(`Arena ${arenaId} has no open spawn for ${unit.id}`);
  Object.assign(unit,spawn);
  occupied.push(unit);
 }
}
function bossSpawn(circle,seat,companion=false,enemy=false,layout){
 if(layout?.sheet){
  const {width:w,height:h}=layout;
  if(enemy)return {x:w-[3,5.6,5.6,3,3][seat],y:h/2+[0,-3,3,-6,6][seat]};
  return {x:companion?2.3:5.1,y:h/2+[0,-3,3,-6,6][seat]};
 }
 const k=circle?root.RemnantOrven.scale:root.RemnantWorld.BOSS_SCALE;
 if(circle){
  const offset=[0,-1,1,-2,2][seat];
  const dx=enemy?(seat?3.6:4.95):companion?-5.48:-3.6;
  return {x:root.RemnantOrven.center.x+dx*k,y:root.RemnantOrven.center.y+offset*(companion?1.64:1.87)*k};
 }
 if(enemy)return {x:[17,14.3,14.3,17.6,17.6][seat]*k,y:[6,4,8,2,10][seat]*k};
 return {x:(companion?1.9:4.8)*k,y:(6+[0,-2.15,2.15,-4.3,4.3][seat])*k};
}
function blocksPoint(obstacles,p,padding=0){
 return obstacles.some(o=>o.r?Math.hypot(p.x-o.x,p.y-o.y)<o.r+padding:
  p.x>o.x-padding&&p.x<o.x+o.w+padding&&p.y>o.y-padding&&p.y<o.y+o.h+padding);
}
function choose(random=Math.random){const n=Number(random());return FOREST_IDS[Math.floor(Math.max(0,Math.min(.999999,Number.isFinite(n)?n:0))*FOREST_IDS.length)];}
function chooseForZone(zoneId,random=Math.random){
 if(zoneId==='south-outskirts')return 'south-court';
 if(zoneId==='east-coast')return 'coast-strand';
 if(zoneId==='west-relay')return 'west-road';
 if(zoneId==='lake-tomb'||zoneId==='dungeon-30-4-lake-tomb')return TOMB_HALL;
 const ids=FIELD_IDS[zoneId];
 return ids?ids[root.RemnantRules.rollInt(0,ids.length-1,random)]:DEFAULT;
}
function oval(g,x,y,rx,ry,color){g.fillStyle=color;g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill();}
// Shared creature art in map metres and arena pixels, without UI or hit geometry.
function drawCreature(g,species,x,y,size=1,time=0,boss=false){
 if(!['bat','crocodile','darktree','bird','infected','darkSorcerer'].includes(species))return false;g.save();g.translate(x,y);g.scale(size,size);oval(g,.03,.12,.5,.17,'#0b1e1c80');
 if(species==='bat'){const wing=.09*Math.sin(time/140);g.fillStyle=boss?'#23182f':'#49344e';g.strokeStyle=boss?'#bc75d4':'#a178a6';g.lineWidth=.025;for(const side of [-1,1]){g.beginPath();g.moveTo(0,-.75);g.quadraticCurveTo(side*.5,-1.45-wing,side*.95,-.9+wing);g.lineTo(side*.7,-.7);g.lineTo(side*.57,-.86);g.lineTo(side*.38,-.58);g.lineTo(side*.2,-.72);g.closePath();g.fill();g.stroke();}oval(g,0,-.65,.19,.4,boss?'#42284e':'#6a5269');g.fillStyle='#937b91';g.beginPath();g.moveTo(-.2,-.93);g.lineTo(-.18,-1.23);g.lineTo(0,-1.01);g.lineTo(.18,-1.23);g.lineTo(.2,-.93);g.fill();oval(g,-.07,-.92,.035,.035,boss?'#ff6b62':'#edb4cd');oval(g,.07,-.92,.035,.035,boss?'#ff6b62':'#edb4cd');}
 if(species==='crocodile'){g.fillStyle=boss?'#657343':'#4d6d4b';g.beginPath();g.moveTo(-.4,-.28);g.lineTo(-1,-.35);g.lineTo(-.55,-.6);g.lineTo(.45,-.65);g.lineTo(1.03,-.4);g.lineTo(.95,-.18);g.lineTo(.33,-.08);g.closePath();g.fill();for(const xx of [-.35,.32]){oval(g,xx,-.06,.16,.12,'#39543d');oval(g,xx,-.53,.13,.1,'#39543d');}g.fillStyle=boss?'#d0b773':'#96aa6b';for(let i=0;i<6;i++){const xx=-.53+i*.19;g.beginPath();g.moveTo(xx,-.55);g.lineTo(xx+.06,-.78);g.lineTo(xx+.16,-.56);g.fill();}oval(g,.63,-.48,.07,.06,'#dbc7d7');oval(g,.65,-.48,.025,.05,'#6f385f');g.strokeStyle='#1e352b';g.lineWidth=.035;g.beginPath();g.moveTo(.4,-.27);g.lineTo(.98,-.31);g.stroke();g.fillStyle='#c7c4a3';for(let i=0;i<5;i++)g.fillRect(.45+i*.1,-.29,.035,.08);oval(g,-.2,-.4,.06,.04,'#94719a');oval(g,.1,-.32,.045,.035,'#b48db4');}
 if(species==='darktree'){g.strokeStyle='#303b32';g.lineWidth=.13;g.lineCap='round';g.beginPath();g.moveTo(0,-.1);g.lineTo(-.45,.15);g.moveTo(0,-.1);g.lineTo(.5,.1);g.moveTo(-.03,-.55);g.lineTo(-.55,-1.1);g.lineTo(-.65,-1.4);g.moveTo(.05,-.8);g.lineTo(.55,-1.2);g.lineTo(.65,-1.45);g.moveTo(0,-1.05);g.lineTo(-.12,-1.65);g.stroke();g.fillStyle='#4a473a';g.beginPath();g.moveTo(-.3,.05);g.lineTo(-.2,-1.35);g.lineTo(.15,-1.5);g.lineTo(.33,.05);g.fill();for(const [xx,yy]of [[-.5,-1.25],[.45,-1.35],[-.1,-1.6]])oval(g,xx,yy,.28,.14,'#283e35');oval(g,0,-.55,.1,.2,'#8c669c');oval(g,-.12,-1.03,.04,.055,'#b49cc9');oval(g,.13,-1.03,.04,.055,'#b49cc9');}
 if(species==='bird'){const flap=Math.sin(time/160)*.15;g.fillStyle='#514b66';g.strokeStyle='#999083';g.lineWidth=.025;for(const side of [-1,1]){g.beginPath();g.moveTo(0,-.65);g.lineTo(side*.75,-1.15-flap);g.lineTo(side*.9,-.72+flap);g.lineTo(side*.63,-.75);g.lineTo(side*.67,-.55);g.lineTo(side*.38,-.62);g.lineTo(side*.25,-.4);g.closePath();g.fill();g.stroke();}oval(g,0,-.55,.25,.36,'#746878');oval(g,.14,-.91,.19,.17,'#8d828b');g.fillStyle='#d6b36c';g.beginPath();g.moveTo(.28,-.95);g.lineTo(.58,-.87);g.lineTo(.28,-.82);g.fill();oval(g,.2,-.95,.035,.04,'#d6a1e2');g.strokeStyle='#d9c397';g.lineWidth=.04;for(const xx of [-.1,.13]){g.beginPath();g.moveTo(xx,-.25);g.lineTo(xx+.02,-.04);g.lineTo(xx+.12,-.02);g.stroke();}}
 if(species==='infected'){g.fillStyle='#273530';g.fillRect(-.2,-.18,.14,.3);g.fillRect(.07,-.18,.14,.3);g.fillStyle='#657261';g.beginPath();g.moveTo(-.23,-.85);g.lineTo(.23,-.85);g.lineTo(.31,-.14);g.lineTo(-.31,-.14);g.closePath();g.fill();g.fillStyle='#a99d75';g.fillRect(-.28,-.3,.55,.07);oval(g,0,-1.02,.18,.22,'#b8a184');g.fillStyle='#8d579c';g.beginPath();g.ellipse(0,-1.02,.18,.22,0,-Math.PI/2,Math.PI/2);g.closePath();g.fill();g.fillStyle='#87907b';g.fillRect(-.21,-1.26,.42,.1);g.strokeStyle='#c6cbb9';g.lineWidth=.06;g.beginPath();g.moveTo(.33,-.35);g.lineTo(.57,-.94);g.stroke();g.fillStyle='#414b41';g.fillRect(-.46,-.67,.2,.4);oval(g,.08,-1.04,.025,.03,'#e1bee4');}
 if(species==='darkSorcerer'){g.fillStyle='#292335';g.beginPath();g.moveTo(-.19,-.92);g.lineTo(.18,-.92);g.lineTo(.38,.06);g.lineTo(-.38,.06);g.closePath();g.fill();g.strokeStyle='#76588c';g.lineWidth=.055;g.beginPath();g.moveTo(0,-.87);g.lineTo(.03,.02);g.stroke();oval(g,0,-1.11,.22,.26,'#3d304d');oval(g,.01,-1.08,.12,.16,'#191f25');oval(g,-.04,-1.1,.025,.025,'#dba5ef');oval(g,.07,-1.1,.025,.025,'#dba5ef');g.strokeStyle='#8b7561';g.lineWidth=.055;g.beginPath();g.moveTo(.43,.02);g.lineTo(.43,-1.4);g.stroke();oval(g,.43,-1.45,.11,.14,'#ac83ca');}
 g.restore();return true;
}
function drawDeadTree(g,x,y,size=1,fallen=false){g.save();g.translate(x,y);g.scale(size,size);g.strokeStyle='#202d2988';g.lineWidth=.25;g.beginPath();g.moveTo(-.45,.1);g.lineTo(.65,.2);g.stroke();if(fallen){g.strokeStyle='#635f48';g.lineWidth=.28;g.beginPath();g.moveTo(-.75,-.2);g.lineTo(.65,-.45);g.stroke();g.strokeStyle='#948368';g.lineWidth=.05;g.beginPath();g.moveTo(-.65,-.24);g.lineTo(.6,-.48);g.moveTo(-.15,-.3);g.lineTo(-.3,-.7);g.stroke();}else{g.strokeStyle='#635e4c';g.lineWidth=.18;g.lineCap='round';g.beginPath();g.moveTo(0,.1);g.lineTo(-.03,-1.65);g.moveTo(0,-.7);g.lineTo(-.65,-1.2);g.lineTo(-.8,-1.65);g.moveTo(-.45,-1.07);g.lineTo(-.7,-.95);g.moveTo(0,-1.15);g.lineTo(.55,-1.6);g.lineTo(.6,-1.95);g.moveTo(-.03,-1.4);g.lineTo(-.25,-1.95);g.stroke();g.strokeStyle='#a4936d70';g.lineWidth=.035;g.beginPath();g.moveTo(.03,-.2);g.lineTo(.02,-1.5);g.stroke();}g.restore();}
function drawBoulder(g,x,y,size=1,r=.6){g.save();g.translate(x,y);g.scale(size,size);oval(g,.12,.13,r+.25,r*.38,'#10171870');g.fillStyle='#686e69';g.beginPath();g.moveTo(-r,.12);g.lineTo(-r*.7,-r*.7);g.lineTo(r*.35,-r*1.1);g.lineTo(r,-r*.35);g.lineTo(r*.85,.2);g.closePath();g.fill();g.fillStyle='#93978a';g.beginPath();g.moveTo(-r*.7,-r*.7);g.lineTo(r*.35,-r*1.1);g.lineTo(r*.15,-r*.15);g.closePath();g.fill();g.restore();}
function drawWoundedIvan(g,x,y,size=1){g.save();g.translate(x,y);g.scale(size,size);oval(g,-.02,.15,.55,.19,'#10191799');g.strokeStyle='#343e35';g.lineWidth=.16;g.lineCap='round';g.beginPath();g.moveTo(.06,-.1);g.lineTo(-.33,-.04);g.lineTo(-.52,.16);g.moveTo(.1,-.09);g.lineTo(-.03,.13);g.lineTo(.18,.22);g.stroke();g.fillStyle='#7a8672';g.beginPath();g.moveTo(-.16,-.17);g.lineTo(-.02,-.78);g.lineTo(.32,-.78);g.lineTo(.29,-.14);g.closePath();g.fill();g.fillStyle='#8c4842';g.fillRect(-.02,-.42,.2,.17);g.strokeStyle='#c6ac89';g.lineWidth=.11;g.beginPath();g.moveTo(.28,-.64);g.lineTo(.31,-.39);g.lineTo(.02,-.37);g.moveTo(-.06,-.62);g.lineTo(-.33,-.28);g.lineTo(-.35,.04);g.stroke();oval(g,.01,-.37,.09,.065,'#d0b793');oval(g,.19,-.98,.18,.21,'#c7b18c');g.fillStyle='#929b80';g.fillRect(-.01,-1.18,.41,.12);g.fillStyle='#d6bc7a';g.fillRect(.15,-1.16,.06,.07);g.restore();}
function drawWarFire(g,x,y,size=1,time=0){if(root.RemnantWorldArt?.fire(g,x,y,size,time))return;g.save();g.translate(x,y);g.scale(size,size);oval(g,0,.06,1.1,.52,'#161817b0');oval(g,0,-.02,.83,.34,'#803f244c');for(let i=0;i<3;i++){const xx=(i-1)*.32,w=.25+.04*Math.sin(time/180+i),h=.9+.2*Math.sin(time/130+i*2);g.fillStyle=i===1?'#ffb047':'#ed6c2c';g.beginPath();g.moveTo(xx-w,.03);g.quadraticCurveTo(xx-w*.6,-h*.5,xx+.1*Math.sin(time/180+i),-h);g.quadraticCurveTo(xx+w*.7,-h*.5,xx+w,.03);g.closePath();g.fill();g.fillStyle='#ffe1a0';g.beginPath();g.moveTo(xx-w*.5,.02);g.quadraticCurveTo(xx,-h*.8,xx+w*.45,.02);g.fill();}for(let i=0;i<3;i++){const t=((time/2500+i*.3)%1),xx=Math.sin(i+time/1200)*.15;oval(g,xx,-1-t*1.4,.3+t*.2,.22+t*.1,`rgba(31,30,35,${.3*(1-t)})`);}g.restore();}
root.RemnantArenas={FIELD_IDS,depth,clearSpawn,placeUnits,battleFloor,bossSpawn,VEYRATH_IDS,VALE_IDS,TOMB_SANCTUM,MAWLES_IDS,CAVE_IDS,DEFAULT,LAYOUTS,FOREST_IDS,SWAMP_IDS,WAR_IDS,FRONTIER_IDS,get,blocksPoint,choose,chooseForZone,drawCreature,drawDeadTree,drawBoulder,drawWoundedIvan,drawWarFire};
})(globalThis);
