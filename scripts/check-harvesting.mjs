import assert from 'node:assert/strict';
import {model} from './model.mjs';

const {W,J}=model();
const quests={entries:Object.fromEntries(Object.keys(J.DEFINITIONS).map(id=>[id,{status:'active',progress:{}}]))};
for(const [zoneId,copper,sandal] of [['west-relay',12,6],['east-coast',6,12]]){
 const state=W.normalize({zoneId,seeds:{[zoneId]:75}});
 const zone=W.getZone(state),nodes=zone.resources;
 const landmarks=[zone.spawn,...zone.portals,...zone.npcs,...zone.encounters,...(zone.fires||[]),...J.worldPoints({quests},zoneId)];
 const ids=nodes.map(n=>n.id);
 assert.equal(new Set(ids).size,copper+sandal+(zoneId==='east-coast'?9:6));
 for(const [type,count] of Object.entries({copper,sandal})){
  assert.equal(nodes.filter(n=>n.type===type).length,count);
  assert.deepEqual([...W.RESOURCE_COUNTS[zoneId][type]],[count,count]);
 }
 for(const node of nodes){
  assert.ok(W.walkable(zone,node),node.id);
  for(const other of [...landmarks,...nodes]){
   if(other!==node)assert.ok(Math.hypot(node.x-other.x,node.y-other.y)>2.25,node.id+' near '+other.id);
  }
  for(const start of [zone.spawn,...zone.portals.map(p=>W.portalArrival(zone,p.id))]){
   const route=W.approach(zone,start,node);
   assert.ok(route,node.id);
   const end=route.at(-1)||start;
   assert.ok(Math.hypot(node.x-end.x,node.y-end.y)<=1.6,node.id);
  }
  assert.equal(W.collect(state,node.id,()=>.99).amount,node.id.startsWith('produce-')?2:3);
  assert.equal(W.collect(state,node.id),null);
 }
 const saved=W.normalize(JSON.parse(JSON.stringify(state)));
 assert.equal(saved.materials.copper,copper*3);
 assert.equal(saved.materials.sandal,sandal*3);
 assert.deepEqual(saved.collected,ids);
 const next=W.regenerate(saved,zoneId,()=>.5);
 assert.equal(saved.collected.length,0);
 assert.deepEqual(next.resources.map(n=>n.id),ids);
 assert.equal(W.collect(saved,ids[0],()=>0).amount,1);
}
// The moon tier uses the same independent ingredient rolls as copper and sandalwood.
for(const [zoneId,ore,timber] of [['east-coast','copper','sandal'],['south-outskirts','moonstone','bloodwood']]){
 const sample=W.normalize({zoneId});
 function harvest(type,rolls,expected){
  const state=structuredClone(sample),node=W.getZone(state).resources.find(r=>r.type===type);
  const loot=W.collect(state,node.id,()=>rolls.shift());
  assert.equal(loot.amount,3);
  assert.deepEqual(Object.fromEntries(loot.extras.map(e=>[e.type,e.amount])),expected);
  assert.equal(rolls.length,0);
  assert.equal(W.collect(state,node.id,()=>0),null);
  const saved=W.normalize(state);
  assert.equal(saved.materials[type],3);
  for(const e of loot.extras){
   assert.equal(e.name,W.MATERIALS[e.type].name);
   assert.equal(saved.materials[e.type],e.amount);
  }
 }
 harvest(ore,[.99,.249,.99,.249,.99],{'mineral-salt':2,pepper:2});
 harvest(ore,[.99,.25,0,0],{pepper:1});
 harvest(ore,[.99,0,0,.25],{'mineral-salt':1});
 harvest(ore,[.99,.25,.25],{});
 harvest(timber,[.99,.249,.99],{'energy-herb':2});
 harvest(timber,[.99,.25],{});
}
console.log('Harvest bonuses: independent rolls, quantities, repeat protection and persistence passed.');
console.log('West relay and east coast: 51 harvest sites, portal routes, quest clearance and repeat visits passed.');
