import assert from 'node:assert/strict';
import {model} from './model.mjs';
import '../dist/weather.js';
import '../dist/town-life.js';
const W=globalThis.RemnantWeather,T=globalThis.RemnantTownLife;
globalThis.RemnantWorld=model().W;
const vn=h=>Date.UTC(2026,11,16,17)+h*3600000;
for(const hour of [0,5,6,7,12,17,18,19,23])assert.equal(W.hour(vn(hour)),hour);
for(const [h,n,s,e] of [[0,1,0,0],[6,.5,1,0],[12,0,0,0],[18,.5,0,1],[23,1,0,0]]){
 const sun=W.daylight(h);
 assert.equal(sun.night,n);assert.equal(sun.sunrise,s);assert.equal(sun.sunset,e);
 if(s===0&&e===0)assert.equal(sun.lamps,n);
}
for(const flag of ['dungeon','factory','cave','tomb','flow'])assert.equal(W.prepare({[flag]:true},[]),null);
for(const [id,kind] of Object.entries({irrowa:'rain',taxorr:'mist','west-relay':'mist',mawles:'petals','south-outskirts':'leaves',tebacia:'petals',frontier:'sand',veyrath:'sand'})){
 const state=W.prepare({id},[]);
 assert.equal(state.kind,kind);W.sync(state,vn(12));assert.equal(state.sun.lamps,0);
 state.dirty=false;W.sync(state,vn(13));assert.equal(state.dirty,false);
 W.sync(state,vn(19));assert.equal(state.sun.lamps,1);assert.equal(state.dirty,true);
}
for(const role of [0,4,6,7])assert.equal(T.attendance(role,0),1);
for(const role of [1,2,3,5,8,9,10,11]){
 assert.equal(T.attendance(role,0),0);
 assert.equal(T.attendance(role,9),1);
}
const outside=['solgaard','irrowa','taxorr','bolspock','frontier','mawles','arragona','beast-vale','veyrath','west-relay','tebacia','east-coast','south-outskirts'];
for(const id of outside){
 const zone=globalThis.RemnantWorld.ZONES[id];
 const scenery=[...(zone.props||[]).map(prop=>({prop})),...zone.obstacles.map(obstacle=>({obstacle}))];
 const state=W.prepare(zone,scenery);
 assert.ok(state,id);
 if(id==='solgaard'||id==='arragona'){
  assert.ok(state.lights.some(a=>a.type==='street'||a.type==='village'),id);
  assert.ok(state.lights.some(a=>a.type==='glass'||a.type==='window'),id);
 }
 for(const h of [6,12,18,22]){
  W.sync(state,vn(h));assert.deepEqual(state.sun,W.daylight(h),id);
 }
}
for(const zone of Object.values(globalThis.RemnantWorld.ZONES)){
 if(zone.factory||zone.cave||zone.dungeon)assert.equal(W.prepare(zone,[]),null,zone.id);
}

const coast=W.prepare(globalThis.RemnantWorld.ZONES['east-coast'],[]);
assert.equal(coast.lights.filter(l=>l.type==='beacon').length,1);
assert.ok(coast.lights.some(l=>l.type==='hearth'));
for(const [h,level] of [[17.5,0],[18.5,1],[23,1],[5.25,1],[6.5,0],[12,0]]){
 W.sync(coast,vn(h));assert.equal(coast.sun.lamps,level);
}
for(const h of [6,18]){
 W.sync(coast,vn(h));assert.ok(coast.sun.lamps>0&&coast.sun.lamps<1);
}
for(const [h,present] of [[5,true],[7,false],[12,false],[17,false],[18,true],[22,true]]){
 W.sync(coast,vn(h));assert.equal(coast.mistAmount>0,present);
}
W.configure({dayNight:false});
W.sync(coast,vn(22));assert.equal(coast.sun.lamps,0);assert.equal(coast.mistAmount,0);
W.configure({dayNight:true,weather:false});
W.sync(coast,vn(22));assert.equal(coast.sun.lamps,1);assert.equal(coast.mistAmount,0);
W.configure({weather:true,dayNight:true});
W.sync(coast,vn(22));assert.equal(coast.mistAmount,1);

const scene=W.prepare({id:'irrowa'},[]);
for(const weather of [false,true])for(const dayNight of [false,true]){
 W.configure({weather,dayNight});
 W.sync(scene,vn(23));
 assert.equal(scene.hour,23);
 assert.equal(scene.kind,weather?'rain':undefined);
 assert.equal(scene.sun.night,dayNight?1:0);
 assert.equal(scene.sun.lamps,dayNight?1:0);
}
console.log('Daylight in '+outside.length+' outdoor zones, schedules, lighting, weather and settings passed.');

const world=globalThis.RemnantWorld,south=world.ZONES['south-outskirts'];
const tower=W.prepare(south,[]);
for(const type of ['towerDoor','towerGlass','towerCrystal'])assert.ok(tower.lights.some(a=>a.type===type));
for(const [weather,dayNight] of [[false,true],[true,false],[true,true]]){
 W.configure({weather,dayNight});W.sync(tower,vn(22));
 assert.equal(tower.kind,weather?'leaves':undefined);
 assert.equal(tower.sun.lamps,dayNight?1:0);
}
for(const seed of [0,1,82,250,1002]){
 const z=world.getZone({zoneId:'mawles',seeds:{mawles:seed}});
 assert.equal(z.backdropKey,'world-mawles');
 const fixtures=z.obstacles.map(obstacle=>({obstacle}));
 assert.equal(W.prepare(z,fixtures).lights.length,14);
 for(const o of z.obstacles){
  const p=o.end?{x:(o.start.x+o.end.x)/2,y:(o.start.y+o.end.y)/2}:o;
  assert.equal(world.walkable(z,p),false,o.type);
 }
 assert.equal(z.encounters.length,world.ENCOUNTER_COUNTS.mawles);
 for(const target of [...z.npcs,...z.portals,...world.MAWLES_QUEST_POINTS,...z.encounters,...z.resources]){
  assert.ok(world.walkable(z,target)&&world.pathTo(z,z.spawn,target),seed+' '+target.id);
 }
 for(const [x,y] of [[300,245],[573,690],[1380,532],[1090,758],[867,49]]){
  assert.ok(!world.walkable(z,{x:x*85/1672,y:y*48/941}));
 }
}
// Check both persisted zero-seed visits and regenerated hunting grounds.
for(const id of ['irrowa','taxorr']){
 const px=(x,y)=>({x:x*72/1672,y:y*40/941});
 for(const seed of [0,82,1002]){
  const z=world.generateZone(id,seed);
  assert.equal(z.encounters.length,world.ENCOUNTER_COUNTS[id]);
  if(id==='taxorr'){
   for(const [type,min,max] of [['lumberjack',6,8],['crocodile',7,9]]){
    const members=z.encounters.flatMap(e=>e.members).filter(m=>m.type===type);
    assert(members.every(m=>m.level>=min&&m.level<=max));
    assert(z.encounters.some(e=>e.members[0].type===type&&e.members[0].level===min));
   }
  }
  const entry=world.portalArrival(z,z.portals[0].id);
  assert.ok(world.lineClear(z,entry,z.encounters[0]),id+' first encounter');
  for(const p of [...z.portals,...z.resources,...z.encounters]){
   assert.ok(world.walkable(z,p)&&world.pathTo(z,z.spawn,p),id+' '+seed+' '+p.id);
  }
  const blocked=id==='irrowa'?[[300,241],[442,622],[810,485],[1230,622]]:[[297,548],[768,390],[876,525],[1416,555],[1102,723]];
  for(const [x,y] of blocked)assert.ok(!world.walkable(z,px(x,y)),id+' '+x+','+y);
  if(id==='taxorr')assert.ok(world.lineClear(z,px(724,490),px(919,437)),'Taxorr bridge deck');
 }
}
for(const seed of [0,82,1002]){
 const z=world.generateZone('bolspock',seed);
 assert.equal(z.backdropKey,'world-bolspock');
 assert.equal(z.encounters.length,world.ENCOUNTER_COUNTS.bolspock);
 for(const p of [...z.npcs,...world.QUEST_POINTS_BY_ZONE.bolspock,...z.portals,...z.encounters,...z.resources]){
  assert.ok(world.walkable(z,p)&&world.pathTo(z,z.spawn,p),'Bolspock '+seed+' '+p.id);
 }
 for(const [x,y] of [[248,534],[479,300],[680,328],[744,129],[1044,486],[1225,531],[1545,690],[106,350]]){
  assert.ok(!world.walkable(z,{x:x*z.width/1672,y:y*z.height/941}),'Bolspock '+x+','+y);
 }
}
// Arragona has two independent western approaches. A blocked leg silently
// removes a pedestrian (or both kite runners) in the renderer, so check the full roster.
{
 const village=world.generateZone('arragona',0);
 const px=(x,y)=>({x:x*80/1672,y:y*46/941});
 // A diagonal that grazes the fenced vegetable bed used to slip between samples.
 const corner={x:56,y:18.5},forge={x:66.5,y:16.5};
 assert.equal(world.lineClear(village,corner,forge),false);
 assert.ok(world.pathTo(village,corner,forge));
 const west=village.portals.filter(p=>p.x<10).sort((a,b)=>a.y-b.y);
 assert.deepEqual(Array.from(west,p=>p.destination),['veyrath','beast-vale']);
 assert.equal(village.npcs.length,11);
 assert.equal(village.resources.length,27);
 for(const p of [...village.portals,...village.npcs,...village.resources,...world.QUEST_POINTS_BY_ZONE.arragona]){
  assert.ok(world.walkable(village,p)&&world.pathTo(village,village.spawn,p),'Arragona '+p.id);
 }
 for(const portal of village.portals){
  const arrival=world.portalArrival(village,portal.id);
  assert.ok(world.lineClear(village,portal,arrival)&&world.pathTo(village,arrival,village.spawn),portal.id);
 }
 for(const y of [309,695])assert.ok(world.lineClear(village,px(390,y),px(570,y)),'Bridge '+y);
 for(const [x,y] of [[478,373],[500,575],[211,615],[738,322],[990,290],[1211,309],[1033,485],[1518,189],[752,820],[923,809],[1190,819],[1427,828]]){
  assert.ok(!world.walkable(village,px(x,y)),'Arragona '+x+','+y);
 }
 const textures=globalThis.RemnantTextures;
 globalThis.RemnantTextures={get:()=>({naturalWidth:512})};
 try{
  const town=T.prepare(village);
  assert.equal(town.residents.length,14);
  for(const role of [0,4,8,9,10,11])assert.ok(town.residents.some(a=>a.role===role),'Missing village role '+role);
  const camera={x:0,y:0},view={w:80,h:46},away={x:-5,y:-5};
  for(let t=0;t<80;t+=.25){
   town.clock=t;
   const people=[];
   T.collect(town,people,camera,view,away,false,9);
   assert.equal(people.length,14);
   for(const a of people){
    if(a.role===8)assert.ok(a.x>=2&&a.x<=9.5&&a.y>=18&&a.y<=22,'Farmer outside furrows');
    else assert.ok(world.walkable(village,a),'Resident '+a.role+' at '+a.x+','+a.y);
   }
  }
 }finally{globalThis.RemnantTextures=textures;}
}
// Query the actual point obscured by the silhouette, including its opening.
function covered(z,px,x,y,feet){
 let hidden=false,vertices=[];
 const g={beginPath(){vertices=[];},rect(){},moveTo(u,v){vertices.push([u/px(1,1).x,v/px(1,1).y]);},
  lineTo(u,v){this.moveTo(u,v);},closePath(){},clip(rule){
   assert.equal(rule,'evenodd');
   let inside=false;
   for(let i=0,j=vertices.length-1;i<vertices.length;j=i++){
    const [a,b]=vertices[i],[c,d]=vertices[j];
    if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)inside=!inside;
   }
   hidden||=inside;
  }};
 z.clipActor(g,px(x,feet));return hidden;
}
// Copper and quest interactions share the same walkable banks as the player.
for(const id of ['mawles-cave','mawles-cave-depths']){
 const z=world.ZONES[id],px=z.point,deep=z.deepCave;
 assert.equal(z.backdropKey,'world-'+id);
 assert.equal(W.prepare(z,[]),null);
 const blocks=deep?[[223,207],[1371,735],[812,492],[486,634],[1242,299]]:[[816,201],[845,476],[801,762],[385,464],[1230,513]];
 for(const [x,y] of blocks)assert.ok(!world.walkable(z,px(x,y)),id+' obstruction '+x);
 // The inter-floor stairs must be reached on foot in both directions.
 const stairs=z.portals.find(p=>p.destination===(deep?'mawles-cave':'mawles-cave-depths'));
 const landing=world.portalArrival(z,stairs.id);
 assert.deepEqual(landing,stairs.landing);
 assert.ok(world.lineClear(z,stairs,landing));
 for(const start of [z.spawn,landing,{x:stairs.x,y:stairs.y+.3}]){
  const path=world.approach(z,start,stairs);
  assert.ok(path?.length&&path.at(-1).x===stairs.x&&path.at(-1).y===stairs.y);
  assert.ok(path.every((p,i)=>world.lineClear(z,i?path[i-1]:start,p)));
 }
 if(deep){
  assert.ok(!world.walkable(z,px(172,768))&&!world.walkable(z,px(251,760)));
  for(const x of [321,352,390]){
   assert.ok(world.lineClear(z,landing,px(x,800)));
   assert.ok(world.lineClear(z,px(x,800),px(x,645)));
   assert.ok(!covered(z,px,x,769,800),'Removed crystal must not clip the open ramp');
  }
 }
 if(!deep){
  for(const y of [264,674])assert.ok(world.lineClear(z,px(613,y),px(1010,y)),'Cave bridge '+y);
  for(const [x,top,y] of [[736,220,264],[898,220,264],[718,620,674],[900,620,674]]){
   assert.ok(!covered(z,px,x,top+10,y),'Rear post must stay behind the bridge walker');
   assert.ok(!world.walkable(z,px(x,top+22)));
  }
  for(const [x,y] of [[734,299],[899,299],[715,712],[903,712]]){
   assert.ok(!world.walkable(z,px(x,y)));
   assert.ok(covered(z,px,x,y-17,y-8)&&!covered(z,px,x,y-17,y+10));
  }
  assert.ok(!world.lineClear(z,px(605,465),px(1000,465)));
 }
 const pillars=deep?[[816,325,365,615],[517,218,248,349],[1239,229,260,391]]:[[411,282,325,568],[1236,287,330,658]];
 for(const [x,y,behind,front] of pillars){
  assert.ok(world.walkable(z,px(x,behind))&&world.walkable(z,px(x,front)),id+' feet '+x);
  assert.ok(covered(z,px,x,y,behind)&&!covered(z,px,x,y,front),id+' silhouette '+x);
 }
 for(const seed of [0,233,1002]){
  const zone=world.generateZone(id,seed),clues=world.QUEST_POINTS_BY_ZONE[id];
  assert.equal(clues.length,deep?2:4);
  assert.equal(zone.encounters.length,deep?11:9);
  const entries=zone.portals.map(p=>world.portalArrival(zone,p.id));
  const used=[zone.spawn,...zone.portals,...clues];
  for(const p of [...zone.encounters,...zone.resources]){
   assert.ok(used.every(q=>Math.hypot(q.x-p.x,q.y-p.y)>1.8),'Crowded site '+p.id);
   used.push(p);
  }
  for(const p of [...entries,...used.slice(1)])assert.ok(world.walkable(zone,p)&&world.pathTo(zone,zone.spawn,p),id+' '+seed+' '+p.id);
 }
}
// Sample the actual silhouette at the actor's head and compare the two sides
// of each machine. The arch masks must leave their lower openings clear.
for(const [id,count,blocks,fronts,lines] of [
 ['abandoned-factory',15,[[187,225],[274,589],[859,568],[1438,465],[1260,755]],
  [[850,270,322,674],[217,452,480,721],[1370,346,373,595],[1255,701,710,801]],
  [[139,900,139,717],[1510,185,1510,259],[235,399,235,329],[1380,610,1380,535]]],
 ['abandoned-factory-depths',15,[[921,289],[913,531],[919,782],[228,352],[565,421],[1281,663]],
  [[563,341,360,506],[1340,265,280,394],[152,222,241,470],[1307,450,463,569]],
  [[140,893,140,650],[745,173,1136,173],[746,431,1080,431],[726,722,1087,722]]],
 ['abandoned-factory-control',13,[[396,506],[1101,183],[293,780]],
  [[446,364,405,678],[559,410,417,654]],
  [[171,897,171,657],[755,516,1510,516]]]
]){
 const z=world.ZONES[id],px=(x,y)=>({x:x*z.width/1672,y:y*z.height/941});
 assert.equal(W.prepare(z,[]),null);
 for(const [x,y] of blocks)assert.ok(!world.walkable(z,px(x,y)),id+' obstruction '+x+','+y);
 for(const [x,y,u,v] of lines)assert.ok(world.lineClear(z,px(x,y),px(u,v)),id+' passage '+x+','+y);
 for(const [x,y,behind,front] of fronts){
  assert.ok(world.walkable(z,px(x,behind))&&world.walkable(z,px(x,front)),id+' feet '+x);
  assert.ok(covered(z,px,x,y,behind)&&!covered(z,px,x,y,front),id+' silhouette '+x);
 }
 const clues=world.QUEST_POINTS_BY_ZONE[id]||[];
 assert.equal(clues.length,z.factoryControl?0:z.factoryDepths?7:10);
 for(const seed of [0,233,1002]){
  const zone=world.generateZone(id,seed);
  assert.equal(zone.encounters.length,count);
  assert.equal(zone.resources.length,0);
  const entries=zone.portals.map(p=>world.portalArrival(zone,p.id));
  for(const p of [...entries,...zone.portals,...zone.rooms,...clues,...zone.encounters]){
   assert.ok(world.walkable(zone,p)&&world.pathTo(zone,zone.spawn,p),id+' '+seed+' '+(p.id||p.name));
  }
  for(const p of zone.encounters)assert.ok(zone.clearSite(p),'Covered factory spawn '+p.id);
 }
}
// The old procedural valley has saved visits. Keep all hunts and clues
// connected to Arragona even when the previous layout put them under rocks.
{
 const id='beast-vale',px=(x,y)=>({x:x*82/1672,y:y*46/941});
 const z=world.ZONES[id];
 assert.equal(z.backdropKey,'world-beast-vale');
 const torches=z.obstacles.filter(o=>o.type==='valeTorch');
 assert.equal(torches.length,6);
 assert.ok(torches.every(o=>!world.walkable(z,o)));
 const night=W.prepare(z,torches.map(obstacle=>({obstacle})));
 assert.equal(night.lights.filter(l=>l.type==='torch').length,6);
 for(const [h,lit] of [[18+59/60,false],[19,true],[0,true],[4+59/60,true],[5,false],[12,false]]){
  W.sync(night,vn(h));assert.equal(night.torchesLit,lit);
 }
 W.configure({weather:true,dayNight:false});W.sync(night,vn(22));assert.equal(night.torchesLit,false);
 W.configure({weather:true,dayNight:true});W.sync(night,vn(22));assert.equal(night.torchesLit,true);
 assert.ok(world.lineClear(z,px(1210,270),px(1210,570)),'Arch passage');
 assert.ok(!world.lineClear(z,px(933,503),px(1440,503)),'Gate masonry');
 assert.ok(world.lineClear(z,px(856,425),px(856,246)),'Sanctuary staircase');
 for(const [x,y] of [[239,278],[443,554],[957,764],[1145,490],[1277,492],[1352,179],[776,355],[931,361]]){
  assert.ok(!world.walkable(z,px(x,y)),'Beast Vale '+x+','+y);
 }
 assert.ok(covered(z,px,1210,335,370),'Arch lintel in front of head');
 assert.ok(!covered(z,px,1210,406,448),'Visible beneath lintel');
 assert.ok(covered(z,px,442,416,452),'Oak canopy');
 assert.ok(!covered(z,px,442,416,666),'In front of oak');
 for(const seed of [0,233,1002]){
  const zone=world.generateZone(id,seed),entry=world.portalArrival(zone,zone.portals[0].id);
  assert.equal(zone.encounters.length,17);
  assert.equal(zone.encounters.filter(e=>e.miniboss).length,1);
  for(const [type,min,max] of [['copper',3,5],['sandal',19,24]]){
   const count=zone.resources.filter(r=>r.type===type).length;
   assert.ok(count>=min&&count<=max);
  }
  for(const p of [entry,...zone.portals,...world.QUEST_POINTS_BY_ZONE[id],...zone.resources,...zone.encounters]){
   assert.ok(world.walkable(zone,p)&&world.pathTo(zone,zone.spawn,p),'Beast Vale '+seed+' '+p.id);
  }
  for(const p of [...zone.resources,...zone.encounters]){
   if(!p.miniboss)assert.ok(zone.wildSite(p),'Covered spawn '+p.id);
  }
 }
}
// Veyrath's three wooden decks must be the only way across the canal.
{
 const id='veyrath',z=world.ZONES[id],px=(x,y)=>({x:x*88/1698,y:y*48/926});
 assert.equal(z.backdropKey,'world-veyrath-waste');
 for(const [x,y,back,front] of [[1124,321,336,442],[1198,550,565,712],[1291,705,710,788],[551,527,536,640]]){
  assert.ok(world.walkable(z,px(x,back))&&world.walkable(z,px(x,front)),'Veyrath feet '+x);
  assert.ok(covered(z,px,x,y,back),'Veyrath behind '+x);
  assert.ok(!covered(z,px,x,y,front),'Veyrath in front '+x);
 }
 for(const [x,y] of [[179,365],[296,266],[831,324],[810,634],[1120,387],[1208,657],[1300,746],[1402,685],[1362,214],[98,531]]){
  assert.ok(!world.walkable(z,px(x,y)),'Veyrath obstruction '+x+','+y);
 }
 for(const b of z.bridges)assert.ok(world.lineClear(z,{x:b.x-5,y:b.y},{x:b.x+5,y:b.y}),'Veyrath bridge '+b.y);
 const sky=W.prepare(z,[]);
 for(const [weather,dayNight] of [[false,true],[true,false],[true,true]]){
  W.configure({weather,dayNight});W.sync(sky,vn(22));
  assert.equal(sky.kind,weather?'sand':undefined);
  assert.equal(sky.sun.lamps,dayNight?1:0);
 }
 for(const seed of [0,233,1002]){
  const zone=world.generateZone(id,seed);
  assert.equal(zone.encounters.length,18);
  const entries=zone.portals.map(p=>world.portalArrival(zone,p.id));
  for(const p of [...entries,...zone.npcs,...zone.portals,...world.QUEST_POINTS_BY_ZONE[id],...zone.resources,...zone.encounters]){
   assert.ok(world.walkable(zone,p)&&world.pathTo(zone,zone.spawn,p),'Veyrath '+seed+' '+p.id);
  }
  for(const p of [...zone.resources,...zone.encounters])assert.ok(zone.wildSite(p),'Covered spawn '+p.id);
 }
}
// Foreground clipping applies behind a rock or arch, never in front of it.
for(const [z,x,back,front] of [[world.ZONES.mawles,575,652,745],[south,429,403,592],[world.ZONES.irrowa,441,583,680],[world.ZONES.taxorr,946,120,267],
 [world.ZONES.bolspock,265,490,607],[world.ZONES.bolspock,665,295,399],
 [world.ZONES.bolspock,954,452,573],[world.ZONES.bolspock,1480,595,830],
 [world.ZONES.arragona,740,222,401],[world.ZONES.arragona,1035,455,543],[world.ZONES.arragona,965,264,402]]){
 for(const y of [back,front]){
  let clipped=false;
  const g={beginPath(){},rect(){},moveTo(){},lineTo(){},closePath(){},clip(rule){clipped=rule==='evenodd';}};
  const p={x:x*z.width/1672,y:y*z.height/941};
  assert.ok(world.walkable(z,p),z.id+' '+y);
  z.clipActor(g,p);
  assert.equal(clipped,y===back);
 }
}
console.log('Factory floors 1–3, Veyrath, Beast Vale, Arragona, Irrawa, Taxorr, Bolspock, Mawles and south: terrain, routes, occlusion, weather and tower lights passed.');
