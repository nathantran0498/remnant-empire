import assert from 'node:assert/strict';
import '../dist/town-life.js';
import {model,plain} from './model.mjs';

const {W,J}=model(), points=W.QUEST_POINTS_BY_ZONE.frontier;
globalThis.RemnantWorld=W;
globalThis.RemnantTextures={get:()=>({naturalWidth:1})};
const quests=Object.values(J.DEFINITIONS).filter(d=>d.zoneId==='frontier');
const interactions=quests.filter(d=>d.kind==='interact');
const foes=new Set();
assert.equal(points.length,19);
assert.equal(new Set(points.map(p=>p.id)).size,19);
assert.equal(interactions.length,6);
// Resume midway through each objective, including the moved stockade repairs.
for(const d of quests){
 const entries=Object.fromEntries(Object.keys(J.DEFINITIONS).map(k=>[k,{status:'completed'}]));
 delete entries[d.id];
 const player={level:65,classId:'Fighter',quests:{entries}};
 assert.ok(J.accept(player,d.id,d.npcId),d.id);
 if(d.kind==='talk'){
  J.recordTalk(player,d.turnInNpcId||d.npcId);
 }else if(d.kind==='interact'){
  const visible=()=>J.worldPoints(player,'frontier');
  assert.equal(visible().length,d.required,d.id);
  for(const point of visible()){
   assert.ok(J.recordInteract(player,'frontier',point.id),point.id);
   player.quests=plain(player.quests);
   J.normalize(player);
   assert.ok(!J.recordInteract(player,'frontier',point.id));
   assert.ok(!visible().some(p=>p.id===point.id));
  }
 }else{
  assert.ok(['drop','boss','cull'].includes(d.kind));
  for(const {target,required} of d.objectives||[{target:d.eligible[0],required:d.required}]){
   foes.add(target);
   for(let n=0;n<required;n++)assert.ok(J.recordKill(player,'frontier',target,()=>0),d.id);
  }
 }
 assert.equal(J.state(player,d.id).status,'ready');
 assert.ok(J.claim(player,d.id,d.turnInNpcId||d.npcId),d.id);
}
const count=Number(process.env.FRONTIER_SEEDS||5);
for(let i=0;i<count;i++){
 const seed=i===0?0:i*42;
 const z=W.generateZone('frontier',seed);
 const start=W.portalArrival(z,'portal-frontier-bolspock');
 assert.deepEqual(plain(z.portals.map(o=>[o.destination,o.x,o.y])),[['bolspock',8,45],['west-relay',94,26]]);
 assert.ok(start.x<W.frontierBoundary(start.y));
 assert.ok(W.coachArrival(z,'coach-frontier'));
 assert.equal(z.npcs.length,6);
 assert.equal(z.encounters.length,17);
 const roster=new Set(z.encounters.flatMap(e=>e.members.map(m=>m.type)));
 for(const type of foes)assert.ok(roster.has(type),type);
 const roles=globalThis.RemnantTownLife.prepare(z).residents.map(a=>a.role);
 assert.deepEqual(roles.sort(),[0,2,2,3,4,6]);
 assert.ok(z.encounters.some(e=>e.miniboss));
 for(const e of z.encounters)assert.ok(e.x>W.frontierBoundary(e.y),e.id);
 for(const p of [...points,...z.npcs,...z.encounters,...z.resources,...z.portals,start,z.spawn]){
  assert.ok(W.walkable(z,p),seed+' '+(p.id||JSON.stringify(p)));
 }
 for(let j=1;j<z.road.length;j++)assert.ok(W.lineClear(z,z.road[j-1],j===z.road.length-1?z.portals[1]:z.road[j]),'road '+j);
 if(i===1)for(const p of [...points,...z.npcs,...z.portals,...z.encounters.filter(e=>e.miniboss)])assert.ok(W.approach(z,start,p),p.id);
}
const old=W.normalize({zoneId:'frontier',positions:{frontier:{x:21,y:51}}});
assert.ok(W.walkable(W.getZone(old),old.positions.frontier));
console.log('Frontier OK · '+count+' layouts · '+points.length+' objectives · '+quests.length+' quests');
