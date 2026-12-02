import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
import {setup} from './helpers.mjs';

test('slanted paddock fences block their visible segments while both gates and village NPC routes stay accessible',()=>{
 const {W}=model(),z=W.ZONES.arragona;
 for(const pen of z.pens){
  const gate={x:pen.x+4,y:pen.y};assert.ok(W.walkable(z,gate));assert.ok(W.pathTo(z,z.spawn,gate));
  for(const side of [0,pen.w]){
   const y=pen.y+pen.h*.6,x=pen.x+side+pen.shear*(y-pen.y);
   assert.equal(W.walkable(z,{x,y}),false);
   assert.equal(W.walkable(z,{x:x+(side?-.65:.65),y}),true);
  }
 }
 for(const npc of z.npcs)assert.ok(W.approach(z,z.spawn,npc),npc.name);
 const animals=z.props.filter(p=>p.type==='arragonaLivestock');assert.equal(animals.length,8);
 for(const animal of ['cow','goat']){const herd=animals.filter(p=>p.animal===animal),pen=z.pens[animal==='cow'?0:1];assert.equal(new Set(herd.map(p=>p.coat)).size,4);for(const p of herd){const left=pen.x+pen.shear*(p.y-pen.y);assert.ok(p.x>left+.35&&p.x<left+pen.w-.35);assert.ok(p.y>pen.y+.5&&p.y<pen.y+pen.h-.5);assert.ok(W.walkable(z,p));}}
 assert.equal(new Set(z.fields.map(f=>f.fieldArt)).size,5);
 const scarecrow=z.props.filter(p=>p.type==='arragonaFarmProp'&&p.artIndex===4);assert.equal(scarecrow.length,1);assert.ok(z.fields.some(f=>f.crop==='greens'&&scarecrow[0].x>f.x&&scarecrow[0].x<f.x+f.w&&scarecrow[0].y>f.y&&scarecrow[0].y<f.y+f.h));
});

test('each livestock coat plays all six painted poses with planted feet, independent timing and reduced-motion support',()=>{
 const h=setup({battle:false});try{
  const {RemnantWorldArt:A,RemnantWorld:W}=h.window;for(const key of ['livestock','farm'])Object.defineProperties(h.$('#world-texture-'+key),{complete:{value:true},naturalWidth:{value:A.ATLAS[key].width}});
  const animals=W.ZONES.arragona.props.filter(p=>p.type==='arragonaLivestock'),before=plain(animals);h.window.Math.random=()=>{throw Error('Animation consumed gameplay RNG')};
  const calls=[],g=new Proxy({globalAlpha:1,createRadialGradient:()=>({addColorStop(){}})},{get:(o,k)=>k in o?o[k]:(...args)=>{for(const x of args)if(typeof x==='number')assert.ok(Number.isFinite(x));if(k==='drawImage')calls.push(args)}});
  for(const p of animals){const frames=new Set();for(let now=0;now<9000;now+=65){frames.add(A.livestockPose(p,now));assert.ok(A.arragonaProp(g,p,44,null,now));}assert.equal(frames.size,6);const draws=calls.slice(-10);assert.ok(draws.every(args=>args[6]<0&&args[8]>0));}
  assert.deepEqual(plain(animals),before);assert.notEqual(A.livestockPose(animals[0],200),A.livestockPose(animals[3],200));
  h.window.matchMedia=()=>({matches:true});for(const p of animals)assert.equal(A.livestockPose(p,3000),0);
 }finally{h.window.close();}
});
