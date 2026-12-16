import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
const {Bestiary:B,W,N,Q,P}=model();
const catalog=B.catalog(),entries=catalog.flatMap(a=>a.list);
assert.equal(catalog.filter(a=>a.zone.dungeon?.slug==='lake-tomb').length,1);
assert.deepEqual(new Set(entries.map(e=>e.type)),new Set(Object.keys(W.FOES)));
const entry=(type,id)=>entries.find(e=>e.type===type&&(!id||id===e.zone.id));
const drops=(type,id)=>B.drops(entry(type,id),entry(type,id).min);
for(const e of entries){
 assert.ok(B.lore[e.type],e.type);
 assert.ok(e.min>0&&e.min<=e.max,e.type);
 for(const level of [e.min,e.max]){
  const unit=W.enemyStats({type:e.type,level});
  assert.equal(unit.level,level);
  assert.ok(N.kit(unit).length);
  for(const row of B.drops(e,level)){
   assert.ok(row.name&&row.chance>0&&row.chance<=1,e.type);
   if(row.weights)assert.ok(Math.abs(row.weights.reduce((n,r)=>n+r.weight,0)-100)<.001);
  }
 }
}
const old={world:{zoneId:'irrowa',minibossRespawnAt:{irrowa:1},defeated:['wolves-1'],seeds:{}}};
assert.equal(B.visited(old,old.world,'taxorr'),false);
assert.equal(B.visited(old,old.world,'irrowa'),true);
assert.equal(B.visited({}, {seeds:{'lake-tomb':74}}, W.TOMB_ID),true);
B.initialize(old);B.initialize(old);
assert.deepEqual(plain(old.bestiary),{wolf:1,alpha:1});
const fight={zoneId:'irrowa',members:[{type:'wolf'},{type:'wolf'}]};
B.victory(old,{...fight,ranked:true});
assert.equal(old.bestiary.wolf,1);
B.victory(old,fight);
assert.equal(old.bestiary.wolf,3);
const p=P.normalizeProgress({...plain(old),level:5,classId:'Fighter',version:10});
assert.equal(B.initialize(p).wolf,3);
B.victory(p,{zoneId:W.TOMB_ID,members:[{type:W.TOMB_BOSS}]},[
 {foeType:'tombMummy',summonerId:'boss'},{foeType:'tombMummy',summonerId:'boss',defeatedInCombat:true}
]);
assert.equal(p.bestiary.tombMummy,1);
assert.equal(drops('tombMummy').length,0);
assert.equal(drops('alpha').find(d=>d.weights).quantity,'2–4');
assert.equal(drops('alpha').find(d=>d.id==='knowledge-scroll-2').chance,.35);
assert.equal(drops('bat','taxorr').some(d=>d.id==='hide'),true);
assert.equal(drops('bat','bolspock').some(d=>d.id==='hide'),false);
assert.equal(drops('metalWarden').find(d=>d.weights).chance,.65);
assert.equal(drops('hydraulicMachine','abandoned-factory').find(d=>d.id==='copper').chance,.25);
assert.equal(Q.tombBattleLoot(35,true,()=>0).length,4);
assert.equal(entry('metalWarden').zone.dungeon.battleLoot(50,true,{},()=>0).length,2);
console.log('Bestiary OK:',catalog.length,'areas,',entries.length,'profiles,',Object.keys(W.FOES).length,'species');
