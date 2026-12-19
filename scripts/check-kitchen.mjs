import assert from 'node:assert/strict';
import {model} from './model.mjs';
const {Kitchen:K,Q,C,I,R,W,J,WorldArt}=model();
const player={classId:'Fighter',level:15,world:{materials:{}}};
Q.normalize(player);
assert.ok(J.accept(player,'cooking-introduction','remy'));
const meals=Object.keys(K.dishes);
assert.equal(K.raw.length,31);
assert.equal(Object.keys(K.prep).length,12);
assert.equal(meals.length,56);
const cells=new Set();
for(const [group,items] of [['material',K.materials],['consumable',K.dishes],['kitchen',{locked:1}]]){
 for(const key in items){
  const art=I.get(group+':'+key);
  assert.ok(art.file.startsWith('kitchen-'),key);
  cells.add(art.file+art.rect);
 }
}
assert.equal(cells.size,100);
assert.equal(meals.filter(k=>K.unlocked(player,k)).length,8);
assert.equal(K.collect(player,'mawles','chili'),false);
assert.ok(K.collect(player,'frontier','chili'));
assert.equal(K.unlocked(player,'soup'),false);
player.level=75;
assert.ok(K.unlocked(player,'soup'));
for(const [id,g]of Object.entries(K.gates)){
 if(g.foe){
  const fight={zoneId:g.zone,members:[{type:g.foe},{type:g.foe}]};
  for(let i=1;i<g.limit;i++)K.victory(player,fight,[],()=>.999);
  assert.ok(!K.unlocked(player,id));
  K.victory(player,fight,[],()=>.999);
 }else K.collect(player,g.zones[0],g.material);
 assert.ok(K.unlocked(player,id),id);
}
const stock=player.world.materials;
for(const id of K.raw)stock[id]=999;
for(const id in K.prep){
 assert.ok(Object.keys(K.prep[id].ingredients).every(k=>K.raw.includes(k)));
 assert.ok(Q.prepare(player,id,2));
}
assert.equal(J.state(player,'cooking-introduction').status,'active');
assert.equal(Q.prepare(player,'vegetable-stew',51),false);
const before=JSON.stringify(stock);
stock.carrot=0;
assert.equal(Q.prepare(player,'vegetable-stew',3),false);
stock.carrot=JSON.parse(before).carrot;
assert.equal(JSON.stringify(stock),before);
assert.ok(Q.prepare(player,'vegetable-stew',3));
assert.equal(stock.red,0);
assert.equal(stock.meat,JSON.parse(before).meat-2);
assert.equal(J.state(player,'cooking-introduction').status,'ready');
for(const id of meals){
 assert.equal(Q.preparationReason(player,id),'',id);
 assert.ok(Q.prepare(player,id));
 assert.ok(Q.assign(player,0,id),id);
 const skill=Q.ability(player,0);
 const a=C.makeActor(R.statsFor('Fighter',75),{classId:'Fighter',team:'ally',id:'hero'});
 a.hp-=50;a.mana-=50;a.turnCount=1;
 const ctx={actors:[a],random:()=>.1};
 C.utility(a,skill,a,ctx);
 assert.ok(a.buffs[K.dishes[id].effect]?.food,id);
 assert.ok(Number.isFinite(a.hp+a.shield+a.mana),id);
 C.endTurn(a,ctx);a.turnCount++;C.endTurn(a,ctx);
 assert.equal(a.buffs[K.dishes[id].effect],undefined,id);
}
for(const [zoneId,types]of Object.entries(K.gather)){
 const z=W.getZone({zoneId,seeds:{[zoneId]:75}});
 for(const type of types){
  assert.ok(WorldArt.RESOURCE_ART[type]);
  assert.equal(z.resources.filter(r=>r.type===type).length,3,zoneId+'/'+type);
 }
}
console.log('Kitchen: 100 atlas cells, 12 preparations, 56 meals, unlocks, inventory and harvest sites passed.');

for(const seed of [0,1,23,75,111,981]){
 for(const id of ['abandoned-factory','abandoned-factory-depths','abandoned-factory-control']){
  assert.equal(W.getZone({zoneId:id,seeds:{[id]:seed}}).resources.length,0,id);
 }
 for(const [id,lo,hi]of [['mawles-cave',2,3],['mawles-cave-depths',6,9]]){
  const {resources}=W.getZone({zoneId:id,seeds:{[id]:seed}});
  assert.ok(resources.length>=lo&&resources.length<=hi&&resources.every(r=>r.type==='copper'),id);
 }
}
assert.ok(K.gather.mawles.includes('honey')&&K.gather.veyrath.includes('cress'));
for(const [id,g]of Object.entries(K.gates))if(g.material){
 assert.ok(g.zones.some(zoneId=>W.getZone({zoneId}).resources.some(r=>r.type===g.material)),id);
}
