import test from 'node:test';
import assert from 'node:assert/strict';
import '../dist/effects.js';
import '../dist/classes.js';
import '../dist/world-data.js';

const W=globalThis.RemnantWorld;
const maps={
 irrowa:{count:15,types:['wolf','bandit','archer','shaman']},
 taxorr:{count:16,types:['bat','crocodile','lumberjack','darktree']},
 bolspock:{count:14,types:['bird','poisonSoldier','darkSorcerer']},
 frontier:{count:17,types:['frontierThief','frontierInfantry','frontierArcher','leopard']},
 mawles:{count:17,types:['flowerchomper','silverlion','monkey']}
};
const seeds=[0,1,2,17,73,117,123456,2147483647,4294967295];
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);

test('every visit covers all native regular monsters and all levels in its region',()=>{
 assert.equal(W.ZONES.solgaard.encounters.length,0);
 for(const [id,{count,types}]of Object.entries(maps)){
  const [min,max]=W.ZONE_LEVELS[id];
  const levels=Array.from({length:max-min+1},(_,i)=>i+min);
  for(const seed of seeds){
   const zone=W.generateZone(id,seed),label=id+' seed '+seed;
   assert.equal(zone.encounters.length,count,label);
   assert.equal(new Set(zone.encounters.map(e=>e.id)).size,count,label);
   assert.equal(zone.encounters.filter(e=>e.miniboss).length,Number(!!W.MINIBOSSES[id]),label);
   const normal=zone.encounters.filter(e=>!e.miniboss);
   const leads=normal.map(e=>e.members[0]);
   assert.deepEqual(new Set(leads.map(m=>m.type)),new Set(types),label);
   assert.deepEqual(new Set(leads.map(m=>m.level)),new Set(levels),label);
   for(const e of normal){
    assert.equal(e.reward,e.members.reduce((sum,m)=>sum+W.enemyXP(m),0),e.id);
    for(const m of e.members){
     assert.ok(types.includes(m.type),e.id+' '+m.type);
     const f=W.FOES[m.type];
     assert.ok(m.level>=(f.minLevel??min)&&m.level<=(f.maxLevel??max),e.id+' Lv'+m.level);
    }
    if(['wolf','crocodile','bat','leopard'].includes(e.members[0].type)){
     assert.equal(e.members.length,3,e.id);
     assert.ok(e.members.every(m=>m.type===e.members[0].type&&m.level===e.members[0].level),e.id);
    }
   }
   for(const type of types){
    const f=W.FOES[type];
    if(f.minLevel==null)continue;
    for(let level=f.minLevel;level<=f.maxLevel;level++){
     assert.ok(leads.some(m=>m.type===type&&m.level===level),label+' '+type+' Lv'+level);
    }
   }
  }
 }
});

test('additional encounters have walkable, separate placement and preserve defeat state after reload',()=>{
 for(const id of Object.keys(maps)){
  const zone=W.generateZone(id,73),bonus=zone.encounters.filter(e=>e.id.startsWith(id+'-roaming-'));
  assert.ok(bonus.length>0,id);
  for(const e of bonus){
   assert.ok(W.walkable(zone,e),e.id);
   assert.ok(W.approach(zone,zone.spawn,e),e.id);
   assert.ok(zone.encounters.every(other=>other===e||distance(e,other)>=4.2),e.id);
   assert.ok([...zone.npcs,...zone.portals].every(other=>distance(e,other)>=3.8),e.id);
   if(id==='frontier')assert.ok(e.x>W.frontierBoundary(e.y)+4,e.id);
  }
  const original=zone.encounters.find(e=>!e.miniboss&&!bonus.includes(e));
  const defeated=[original.id,bonus[0].id],collected=[zone.resources[0].id];
  const save=W.normalize({zoneId:id,seeds:{[id]:73},positions:{[id]:zone.spawn},defeated,collected});
  assert.deepEqual(save.defeated,defeated,id);
  assert.deepEqual(save.collected,collected,id);
  assert.equal(W.encounterAvailable(save,id,bonus[0]),false);
  const changed=W.regenerate(save,id,()=>.321);
  assert.deepEqual(save.defeated,[]);
  assert.equal(changed.encounters.length,maps[id].count);
  assert.notDeepEqual(changed.encounters,zone.encounters);
 }
});
