import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
const {W}=model();const counts=z=>z.resources.reduce((a,r)=>(a[r.type]=(a[r.type]||0)+1,a),{wood:0,stone:0,copper:0});
test('each region gets its requested resource mix, with rare Taxorr copper, equal Bolspock wood/stone and sparse frontier nodes',()=>{
 let copperVisits=0;for(let seed=0;seed<=120;seed++){const all=Object.fromEntries(['irrowa','taxorr','bolspock','frontier'].map(id=>[id,W.generateZone(id,seed)])),c=Object.fromEntries(Object.entries(all).map(([id,z])=>[id,counts(z)]));assert.ok(c.irrowa.wood>c.irrowa.stone);assert.ok(c.taxorr.stone>c.taxorr.wood);assert.equal(c.bolspock.wood,c.bolspock.stone);assert.ok(c.bolspock.wood>=8);assert.equal(c.bolspock.copper,0);if(c.taxorr.copper)copperVisits++;for(const type of ['wood','stone','copper'])assert.ok(c.frontier[type]>0);assert.ok(all.frontier.resources.length<all.bolspock.resources.length);assert.ok(all.frontier.resources.length<all.irrowa.resources.length);assert.ok(all.frontier.resources.length<all.taxorr.resources.length);for(const z of Object.values(all))for(const r of z.resources){assert.ok(W.walkable(z,r));if(seed<3)assert.ok(W.approach(z,z.spawn,r),r.id);}}
 assert.ok(copperVisits>20&&copperVisits<65,copperVisits);
});
test('new nodes share existing wood, stone and copper counters and collect 1–3 once; visits reset nodes without clearing the bag',()=>{
 for(const id of ['taxorr','bolspock','frontier']){const s=W.normalize({zoneId:id,seeds:{[id]:2},materials:{wood:20,stone:30,copper:5}}),z=W.getZone(s);for(const type of ['wood','stone']){const r=z.resources.find(r=>r.type===type),before=s.materials[type];assert.equal(W.collect(s,r.id,()=>.99999).amount,3);assert.equal(s.materials[type],before+3);assert.equal(W.collect(s,r.id),null);}const before=plain(s.materials);W.regenerate(s,id,()=>.3);assert.deepEqual(plain(s.materials),before);assert.deepEqual(plain(s.collected),[]);}
});
