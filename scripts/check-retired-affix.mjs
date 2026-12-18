import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
const {P,Q}=model();
const retired='internalEnergy';
assert.ok(!P.AFFIX_POOL.some(d=>d.stat===retired));
function check(item,index){
 const stats=item.affixes.map(a=>a.stat);
 assert.ok(!stats.includes(retired));
 assert.equal(new Set(stats).size,stats.length);
 if(index===undefined)return;
 const line=item.affixes[index];
 assert.ok(!Object.hasOwn(item.primary,line.stat));
 const def=P.AFFIX_POOL.find(d=>d.stat===line.stat);
 const {min,max,scale}=P.affixBounds(def,item.rarity);
 assert.equal(line.kind,def.kind);
 assert.ok(line.value*scale>=min&&line.value*scale<=max);
}
for(const item of [...P.standardItems(),...P.tombSetItems()])check(item);
// Pre-removal IDs, with known secondary lines and special effects.
const base='gear-v2-weapon-paladin-10-Legendary';
const craft='gear-v2-weapon-fighter-5-Legendary~craft2-1-1a2b3c4d';
const refined=base+'~copy-3~ref-critDamage65-internalEnergy6-energy5';
const worn=refined+'~enh-5-12';
const ids=[base,base+'~copy-1',craft,craft+'~copy-2',worn];
const p=P.normalizeProgress({version:10,level:70,classId:'Paladin',relz:2000,inventoryVersion:1,
 gearCounts:Object.fromEntries(ids.map(id=>[id,1])),equipment:{weapon:worn}});
const owned=P.ownedItems(p);
assert.equal(owned.length,ids.length);
for(const item of owned){
 const crafted=item.id.startsWith(craft),isWorn=item.id===worn;
 check(item,isWorn?1:0);
 assert.deepEqual(plain(item.special),crafted?{effect:'silence',chance:3}:{effect:'energyRestore',chance:4});
 const rest=plain(item.affixes.filter((a,i)=>i!==(isWorn?1:0)).map(a=>[a.stat,a.value]));
 assert.deepEqual(rest,isWorn?[['critDamage',6.5],['energy',5]]:crafted?[['agility',7],['strength',5]]:[['evasion',5],['damageReduction',1.8]]);
}
assert.deepEqual(plain(P.ownedItems(P.normalizeProgress(plain(p)))),plain(owned));
const piece=P.equippedItems(p)[0];
assert.equal(piece.id,worn);
assert.equal(piece.enhancementLevel,12);
assert.equal(p.relz,2000);
assert.deepEqual(plain(P.enhancedItem(refined+'~enh-5-7').affixes),plain(piece.affixes));
const changed=Q.refine(p,worn,'replace',1,()=>.5).item;
check(changed);
assert.equal(changed.enhancementLevel,12);
assert.equal(p.equipment.weapon,changed.id);
assert.ok(!changed.id.includes(retired));
assert.ok(P.standardItems().some(i=>i.primary.internalEnergy>0));
console.log('Legacy affixes verified across catalog, crafted, copied, refined and equipped +12 gear.');
