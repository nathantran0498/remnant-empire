import assert from 'node:assert/strict';
import {model} from './model.mjs';
const {Q,T,P}=model(),mem=new Map(),storage={setItem:(k,v)=>mem.set(k,v),getItem:k=>mem.get(k)};
const p=T.character('Fighter','Roy','male',65,storage);
assert.equal(Q.inventoryEntries(p)[0].id,Q.OMNI_TELEPORT_ITEM.id);
p.gearCounts=Object.fromEntries(P.standardItems().slice(0,60).map(i=>[i.id,1]));
T.save(p,storage);
const next=T.character('Wizard','Rose','female',1,storage);
for(let i=0;i<2;i++){
 const items=Q.inventoryEntries(next);
 assert.ok(items.length>40);
 assert.equal(items[0].omniTeleport,true);
 assert.equal(items.filter(i=>i.omniTeleport).length,1);
 assert.ok(Q.testTeleportDestinations(next).some(z=>z.id==='east-coast'));
}
const normal={...next,testServer:false};
assert.ok(!Q.inventoryEntries(normal).some(i=>i.omniTeleport));
assert.equal(Q.testTeleportDestinations(normal).length,0);
console.log('Test teleport stone: fresh, shared, reloaded and regular bags passed.');
