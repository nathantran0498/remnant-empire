import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';

const {W,Q,I,Bestiary:B}=model(),moon=W.MOON,remnant=moon.residue.id;
const items=Object.values(moon.items),art=items.map(m=>I.get('material:'+m.id));
assert.equal(items.length,25);
assert.equal(new Set(art.map(a=>a.rect.join(','))).size,25);
assert.ok(art.every(a=>a.file===moon.atlas));
const dungeons=[W.TOMB_ID,'dungeon-50-5-sewer'];
const bossDrops=(zoneId,level,roll)=>Q.materialDrops([{type:W.ZONES[zoneId].dungeon.boss,level}],zoneId,()=>roll);
const legacy=plain(Q.craftRecipes().filter(r=>r.level<70));
if(!moon.enabled){
 assert.ok(!items.some(m=>W.MATERIALS[m.id]));
 assert.equal(Q.craftRecipes().length,legacy.length);
 for(const id of dungeons)assert.ok(!bossDrops(id,105,0).some(r=>r.id===remnant));
 W.registerZone({id:'fixture-dungeon',minLevel:70,dungeon:{},encounters:[]});
 assert.equal(moon.enabled,false);
 W.registerZone({id:'fixture-field',minLevel:70,encounters:[]});
}
assert.equal(moon.enabled,true);
assert.deepEqual(legacy,plain(Q.craftRecipes().filter(r=>r.level<70)));
assert.equal(Q.materialSellPrice(remnant),0);
for(const id of dungeons){
 const zone=W.ZONES[id],type=zone.dungeon.boss;
 for(const [level,roll,n] of [[69,0,0],[70,0,1],[70,.5,2],[105,.999,3]]){
  assert.equal(bossDrops(id,level,roll).find(d=>d.id===remnant)?.amount||0,n);
  assert.equal(B.drops({zone,type},level).some(d=>d.id===remnant),level>=70);
 }
 assert.ok(!Q.materialDrops([{type:zone.encounters[0].members[0].type,level:105}],id).some(d=>d.id===remnant));
}
assert.ok(!Q.materialDrops([{type:'orven',level:105}],'east-coast').some(d=>d.id===remnant));
const player=materials=>Q.normalize({classId:'Fighter',level:105,relz:100000,world:{materials}});
for(const family of Object.values(moon.families)){
 let input=family;
 for(let tier=1;tier<=5;tier++){
  const key='industrial-'+family+'-'+tier,p=player({[input]:3});
  assert.ok(Q.combine(p,key));
  assert.equal(p.world.materials[input],0);
  assert.equal(p.world.materials[key],1);
  input=key;
 }
}
const recipes=Q.craftRecipes().filter(r=>r.level>=70&&r.level<=105);
assert.equal(recipes.length,72);
for(const r of recipes){
 assert.equal(r.fixedCost.amount,10);
 for(const tier of [1,2,3,4,5]){
  const bag={[remnant]:9};
  for(const input of r.inputs){
   assert.ok(Object.values(moon.families).includes(input.family));
   bag['industrial-'+input.family+'-'+tier]=input.amount;
  }
  const p=player(bag),before=JSON.stringify(p);
  assert.equal(Q.craft(p,r.id,tier,tier,()=>.999,'faustino'),null);
  assert.equal(JSON.stringify(p),before);
  bag[remnant]=10;
  const result=Q.craft(p,r.id,tier,tier,()=>.999,'faustino');
  assert.equal(result?.rarity,['Common','Uncommon','Rare','Epic','Legendary'][tier-1],r.id);
  assert.ok(Object.values(bag).every(n=>n===0));
 }
}
console.log('Moon materials: 25 sprites, 20 upgrades, 72 recipes × 5 rarities, old dungeons and level gate passed.');
