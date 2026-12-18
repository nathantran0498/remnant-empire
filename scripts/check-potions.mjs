import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
const {C,I,J,K,Q,R}=model();
const ids=['crimson-heal','crimson-energy'];
const player={level:69,classId:'Fighter',relz:440,world:{materials:{'healing-herb':7,'energy-herb':7,'void-crystal':6}}};
Q.normalize(player);
assert.ok(J.accept(player,'alchemy-introduction','harrington'));
for(const id of ids){
 assert.ok(Q.buy(player,id));
 assert.equal(Q.assign(player,0,id),false);
 assert.equal(Q.prepare(player,id),false);
 assert.match(Q.itemHTML(id),/6% .* đã mất/);
}
assert.equal(player.relz,0);
player.level=70;
for(const [i,id] of ids.entries()){
 assert.ok(Q.prepare(player,id));
 assert.equal(Q.prepare(player,id),false);
 assert.equal(player.consumables[id],2);
 assert.ok(Q.assign(player,i,id));
 assert.ok(Q.sell(player,'item:'+id));
 assert.equal(player.consumables[id],1);
 const skill=Q.ability(player,i);
 assert.equal(skill.type,'bonus');
 for(const [random,missing,expected] of [[0,200,i?38:62],[1,100,i?45:81],[0,10,10],[0,125,i?33.5:57]]){
  const actor=C.makeActor(R.statsFor('Fighter',70),{classId:'Fighter'});
  const [field,max]=i?['mana','maxMana']:['hp','maxhp'];
  actor[field]=actor[max]-missing;
  C.utility(actor,skill,actor,{actors:[actor],random:()=>random});
  assert.equal(actor[field],actor[max]-missing+expected,id);
 }
 assert.ok(Q.consume(player,i));
 assert.ok(!Q.consume(player,i));
}
assert.equal(player.relz,220);
assert.deepEqual(Object.values(player.world.materials),[0,0,0]);
assert.equal(J.state(player,'alchemy-introduction').status,'ready');
for(const [level,expected] of [[69,['greater-heal','greater-energy']],[70,ids]]){
 assert.deepEqual(plain(K.medicineProfile(level,R.statsFor('Fighter',level)).itemLoadout.slice(0,2)),expected);
}
const art=['heal','energy','iron-heal','iron-energy',...ids].map(id=>I.get('consumable:'+id));
assert.ok(art.every(a=>a.file==='item-potions.webp'));
assert.equal(new Set(art.map(a=>a.rect.join())).size,6);
console.log('Potion tiers, Lv70 recipes, prices, combat rolls, missing resources, caps and six sprites passed.');
