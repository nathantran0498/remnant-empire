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
// Foreground clipping applies behind a rock or arch, never in front of it.
for(const [z,x,back,front] of [[world.ZONES.mawles,575,652,745],[south,429,403,592]]){
 for(const y of [back,front]){
  let clipped=false;
  const g={beginPath(){},rect(){},moveTo(){},lineTo(){},closePath(){},clip(rule){clipped=rule==='evenodd';}};
  const p={x:x*z.width/1672,y:y*z.height/941};
  assert.ok(world.walkable(z,p),z.id+' '+y);
  z.clipActor(g,p);
  assert.equal(clipped,y===back);
 }
}
console.log('Mawles and south: terrain, routes, occlusion, weather and tower lights passed.');
