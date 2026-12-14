import test from 'node:test';
import assert from 'node:assert/strict';
import {model} from './model.mjs';

test('West relay has two-way travel and accessible encounters with the correct arena and kits',()=>{
 const {W,A,N}=model(),id='west-relay',zone=W.generateZone(id,37);
 assert.equal(W.zoneAccess({level:59},id).allowed,false);
 assert.equal(W.zoneAccess({level:60},id).allowed,true);
 assert.equal(zone.width,96);assert.equal(zone.height,54);
 const frontier=W.generateZone('frontier',32),gate=frontier.portals.find(p=>p.destination===id);
 assert.equal(zone.portals[0].arrivalPortalId,gate.id);
 assert.ok(W.approach(frontier,frontier.spawn,gate));
 const start=W.portalArrival(zone,gate.arrivalPortalId);
 assert.ok(W.walkable(zone,start));assert.equal(zone.npcs.length,5);
 assert.equal(zone.encounters.length,20);
 for(const p of [...zone.portals,...zone.npcs,...zone.encounters])assert.ok(W.approach(zone,start,p),p.id);
 assert.equal(A.chooseForZone(id),'west-road');
 const levels=new Set();
 for(const m of zone.encounters.flatMap(e=>e.members)){
  const spec=W.FOES[m.type];
  assert.ok(m.level>=spec.minLevel&&m.level<=spec.maxLevel);
  assert.equal(N.kit(W.enemyStats(m)).length,4);
  levels.add(m.level);
 }
 assert.deepEqual([...levels].sort(),[60,61,62,63,64]);
});
test('Solgaard keeps Von in front of the chapel and gates accessible across seeds',()=>{
 const {W,WorldArt}=model();
 for(const seed of [0,4,8,9]){
  const city=W.generateZone('solgaard',seed),von=city.npcs.find(n=>n.id==='von');
  const church=city.obstacles.find(o=>o.type==='chapel');
  assert.ok(Math.abs(church.x+church.w/2-von.x)<.01&&church.y+church.h<von.y);
  assert.ok(W.walkable(city,von)&&W.approach(city,city.spawn,von));
  assert.equal(WorldArt.sceneryOpacity(church,[von]),1);
  assert.ok(WorldArt.sceneryOpacity(church,[{x:church.x-.1,y:church.y+2}])<1);
  for(const p of city.portals)assert.ok(W.approach(city,city.spawn,p),p.id);
 }
});

test('Painted relay trails avoid canopy and canvas tents without breaking old encounter IDs',()=>{
 const {W}=model(),z=W.ZONES['west-relay'];
 for(const [x,y,open] of [[53,31,false],[80,26,false],[77,21,true],[61,10,true],[35,29,true]])
  assert.equal(W.walkable(z,{x,y}),open,`${x},${y}`);
 for(const target of [...z.npcs,...z.encounters]){
  assert.ok(W.walkable(z,target),target.id);
  assert.ok(W.pathTo(z,z.spawn,target),target.id);
 }
 const state=W.normalize({zoneId:z.id,positions:{[z.id]:{x:53,y:31}},defeated:['west-pack-13']});
 assert.ok(W.walkable(z,state.positions[z.id]));
 assert.ok(state.defeated.includes('west-pack-13'));
});

test('Veyrath canal bends block movement except at the three timber bridges',()=>{
 const {W}=model(),z=W.ZONES.veyrath;
 for(const [x,y] of z.canal.slice(1,-1))assert.equal(W.walkable(z,{x,y}),false);
 for(const {x,y} of z.bridges){
  assert.ok(W.lineClear(z,{x:x-2.3,y},{x:x+2.3,y}));
  assert.ok(!W.walkable(z,{x,y:y+3}));
 }
});
