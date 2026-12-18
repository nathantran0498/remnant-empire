import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
const {Bestiary:B,W,N,Q,P}=model();
// Exploration labels follow the actor at the head of the pack, even when adds are weaker.
const labelOf=group=>plain(W.encounterLabel(group));
assert.deepEqual(labelOf({members:[{type:'wolf',level:1}]}),{text:'Sói Hoang - Lv.1',boss:false});
assert.deepEqual(labelOf({members:[{type:'alpha',level:5}]}),{text:'Nanh Vương Vargan - Lv.5',boss:true});
assert.deepEqual(labelOf({members:[{type:'wolf',level:4},{type:'bat',level:2}]}),{text:'Sói Hoang - Lv.4',boss:false});
assert.deepEqual(labelOf(W.ZONES.taxorr.encounters.find(e=>e.id==='krokk-10')),{text:'Cá Sấu Chúa Krokk - Lv.10',boss:true});
for(const zone of Object.values(W.ZONES)){
 for(const pack of zone.encounters||[]){
  const group=W.encounterForLevel({...zone,tombLevel:73},pack,1);
  const {type,level}=pack.members[0],foe=W.FOES[type];
  assert.deepEqual(labelOf(group),{
   text:`${foe.mapName||foe.name} - Lv.${zone.dungeon?73:level}`,
   boss:!!pack.miniboss||foe.rank==='boss'||foe.rank==='miniboss'
  },pack.id);
 }
}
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
// Check each cooking drop against both the bestiary and actual inventory credit.
const ingredients=new Set(Q.PREPARATION_RECIPES.filter(r=>r.kind==='cooking').flatMap(r=>Object.keys(r.ingredients)));
for(const zone of ['east-coast','south-outskirts']){
 for(const {type,min:level} of entries.filter(e=>e.zone.id===zone)){
  const rules=Q.COOKING_DROPS[type].filter(r=>r.zone===zone);
  assert.ok(rules.length,type);
  const member={type,level},book=drops(type,zone);
  const loot=Q.materialDrops([member,member],zone,()=>0);
  const player={relz:0,world:{materials:{}}};
  Q.grantLoot(player,loot);
  for(const rule of rules){
   const {id,min,max,chance=1}=rule;
   assert.ok(ingredients.has(id),id);
   const row=book.find(r=>r.id===id);
   assert.equal(row.chance,chance);
   assert.equal(row.quantity,min+'–'+max);
   assert.equal(player.world.materials[id],2*min);
   const roll=value=>Q.materialDrops([member],zone,()=>value).find(d=>d.id===id);
   if(chance<1)assert.equal(roll(chance),undefined);
   else assert.equal(roll(.999).amount,max);
   assert.ok(roll(chance-.001));
  }
  assert.equal(Q.materialDrops([member],zone==='east-coast'?'south-outskirts':'east-coast',()=>0).length,0);
 }
}
console.log('Bestiary OK:',catalog.length,'areas,',entries.length,'profiles,',Object.keys(W.FOES).length,'species');
