import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
const {W}=model();const counts=z=>z.resources.reduce((a,r)=>(a[r.type]=(a[r.type]||0)+1,a),{wood:0,sandal:0,stone:0,copper:0});
test('each region gets its requested resource mix, with rare Taxorr copper, equal Bolspock wood/stone and Thô Mộc concentrated in Frontier',()=>{
 let copperVisits=0;for(let seed=0;seed<=120;seed++){const all=Object.fromEntries(['irrowa','taxorr','bolspock','frontier'].map(id=>[id,W.generateZone(id,seed)])),c=Object.fromEntries(Object.entries(all).map(([id,z])=>[id,counts(z)]));assert.ok(c.irrowa.wood>c.irrowa.stone);assert.ok(c.taxorr.stone>c.taxorr.wood);assert.equal(c.bolspock.wood,c.bolspock.stone);assert.ok(c.bolspock.wood>=8);assert.equal(c.bolspock.copper,0);if(c.taxorr.copper)copperVisits++;assert.ok(c.frontier.sandal>=9&&c.frontier.sandal<=11);for(const type of ['stone','copper'])assert.ok(c.frontier[type]>=1&&c.frontier[type]<=2);assert.equal(c.frontier.wood,0);assert.ok(all.frontier.resources.length<all.bolspock.resources.length);assert.ok(all.frontier.resources.length<all.irrowa.resources.length);assert.ok(all.frontier.resources.length<all.taxorr.resources.length);for(const z of Object.values(all))for(const r of z.resources){assert.ok(W.walkable(z,r));if(seed<3)assert.ok(W.approach(z,z.spawn,r),r.id);}}
 assert.ok(copperVisits>20&&copperVisits<65,copperVisits);
});
test('Thô Mộc and common wood gather 1–3 once and keep separate counts and IDs',()=>{
 for(const id of ['taxorr','bolspock','frontier','mawles']){const s=W.normalize({zoneId:id,seeds:{[id]:2},materials:{wood:20,stone:30,copper:5}}),z=W.getZone(s);const hasSandal=['frontier','mawles'].includes(id);assert.equal(z.resources.some(r=>r.type==='sandal'),hasSandal);assert.equal(z.resources.some(r=>r.type==='wood'),id!=='frontier');for(const type of ['sandal','wood','stone'].filter(type=>z.resources.some(r=>r.type===type))){const r=z.resources.find(r=>r.type===type),before=s.materials[type];assert.equal(W.collect(s,r.id,()=>.99999).amount,3);assert.equal(s.materials[type],before+3);assert.equal(W.collect(s,r.id),null);}const before=plain(s.materials);W.regenerate(s,id,()=>.3);assert.deepEqual(plain(s.materials),before);assert.deepEqual(plain(s.collected),[]);}
});

test('Mawles concentrates Quặng đồng while retaining scarce wood and stone',()=>{
 for(let seed=0;seed<18;seed++){
  const z=W.generateZone('mawles',seed),c=counts(z);
  assert.ok(c.copper>=18&&c.copper<=22);
  assert.ok(c.sandal>=4&&c.sandal<=7);
  for(const type of ['stone','wood'])assert.ok(c[type]>=1&&c[type]<=2);
  assert.equal(new Set(z.resources.map(r=>r.id)).size,z.resources.length);
  assert.ok(z.resources.every(r=>W.walkable(z,r)));
  assert.ok(z.resources.some(r=>r.type==='wood'&&r.id==='mawles-common-wood-0'));
 }
 const saved=W.normalize({zoneId:'mawles',seeds:{mawles:2},collected:['mawles-wood-0']});
 assert.equal(W.collect(saved,'mawles-wood-0'),null);
 assert.equal(W.collect(saved,'mawles-common-wood-0',()=>0).type,'wood');
});
