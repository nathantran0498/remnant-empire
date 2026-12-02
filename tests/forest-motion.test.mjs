import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {model,plain} from './model.mjs';
import {setup} from './helpers.mjs';
import {runtimeFiles} from '../scripts/runtime-assets.mjs';
const TYPES=['wolf','bandit','archer','shaman','alpha'];
function actor(m,type){const s=m.W.enemyStats({type,level:5});return m.C.makeActor(s,{...s,id:type,team:'enemy'});}
function load(h){for(const [type,s]of Object.entries(h.window.RemnantForestMotion.SHEETS)){const im=h.$('#actor-texture-irrawa-'+type);Object.defineProperties(im,{complete:{value:true,configurable:true},naturalWidth:{value:s.width,configurable:true},naturalHeight:{value:s.height,configurable:true}});}}

test('five Irrawa creatures have 180 individually packed poses and one distinct row for every real attack and skill',()=>{
 const m=model(),{F,N,Art:A}=m,files=runtimeFiles();assert.deepEqual(Object.keys(F.SHEETS),TYPES);
 for(const type of TYPES){
  const a=actor(m,type),s=F.SHEETS[type],keys=new Set(),rows=new Set();assert.equal(s.rects.length,36);assert.equal(s.cols,6);assert.equal(s.rows,6);assert.ok(s.bodyHeight>60&&s.bodyHeight<=160);
  const file='assets/actor-irrawa-'+type+'.webp';assert.ok(files.includes(file));const bytes=readFileSync(new URL('../dist/'+file,import.meta.url));assert.equal(bytes.toString('ascii',8,12),'WEBP');assert.equal(bytes.readUIntLE(24,3)+1,s.width);assert.equal(bytes.readUIntLE(27,3)+1,s.height);assert.ok(bytes[20]&16,'transparent alpha');
  for(const [x,y,w,h]of s.rects){assert.ok(x>=0&&y>=0&&w>0&&h>0&&x+w<=s.width&&y+h<=s.height);keys.add([x,y,w,h].join());}assert.equal(keys.size,36);
  for(const skill of N.kit(a)){const row=F.CLIPS[type].skills[skill.id];assert.ok(row>=2&&row<=5,skill.id);rows.add(row);a.fxCast={skillId:skill.id,action:A.actionFor(a,skill),start:1000,release:300,flight:300,duration:820};const frames=new Set();for(let now=1000;now<1820;now+=10){const p=F.sample(a,now);assert.equal(p.row,row);assert.ok(p.frame>=row*6&&p.frame<row*6+6);frames.add(p.pose);}assert.equal(frames.size,6,skill.id+' must use all six poses');}
  assert.equal(rows.size,4,type);assert.equal(F.forUnit({classId:'Wizard',foeType:type}),null);assert.equal(F.forUnit({kind:'npc',id:type}),null);
 }
});

test('walk cycle follows traveled distance, idle breathes, interruption and release timing use the right painted pose',()=>{
 const {F}=model();for(const type of TYPES){
  const a={id:type,foeType:type,hp:100,walk:1,fxStride:0},frames=new Set();for(let i=0;i<60;i++){a.fxStride=i/60;const p=F.sample(a,1000);assert.equal(p.name,'walk');frames.add(p.pose);}assert.equal(frames.size,6);a.fxStride=.24;assert.equal(F.sample(a,1000).frame,F.sample(a,2000).frame,'stationary distance cannot advance feet');a.walk=0;delete a.fxMoveStop;const idle=new Set();for(let time=0;time<1440;time+=240)idle.add(F.sample(a,time).pose);assert.equal(idle.size,6);
  const old=plain(a);assert.equal(F.sample(a,1000,{state:'frozen'}).frame,0);assert.equal(F.sample(a,1000,{state:'down'}).frame,0);assert.equal(F.sample(a,1000,{still:true}).frame,0);assert.deepEqual(plain(a),old);
 }
 for(const [type,skill]of [['archer','attack'],['archer','npc-archer-aim'],['archer','npc-archer-snare'],['shaman','attack'],['shaman','npc-mage-fire']]){
  const a={foeType:type,hp:100,fxCast:{skillId:skill,start:1000,release:300,flight:400,duration:920}};assert.equal(F.sample(a,1299).pose,3);assert.equal(F.sample(a,1300).pose,4);assert.equal(F.sample(a,1699).pose,4);assert.equal(F.sample(a,1919).pose,5);
 }
 assert.equal(F.forUnit({foeType:'blackWolf'}).sheet,'vale-blackWolf','forest and vale wolves retain distinct motion packs');
});

for(const standalone of [false,true])test(`painted poses use one sprite draw, stable planted feet, actual frame alpha picking, and graceful loading fallback (${standalone?'packaged':'modules'})`,()=>{
 const h=setup({battle:false,standalone});try{
  const A=h.window.RemnantActors,F=h.window.RemnantForestMotion;load(h);let activePixels;
  for(const type of TYPES){
   const a={foeType:type,id:type,hp:100,walk:1,fxStride:.31,fxFacing:1},before=plain(a),f=A.layout(a,100,180,100,1000),calls=[];
   assert.equal(f.m.authored,true);assert.equal(f.def.sheet,'irrawa-'+type);assert.equal(f.mesh,null);assert.equal(f.m.scaleX,1);assert.equal(f.m.scaleY,1);
   const g=new Proxy({globalAlpha:1},{get:(o,k)=>k in o?o[k]:(...args)=>{calls.push([k,...args]);},set:(o,k,v)=>{o[k]=v;return true;}});assert.ok(A.draw(g,a,100,180,100,1000));assert.equal(calls.filter(c=>c[0]==='drawImage').length,1);assert.deepEqual(plain(a),before);
   const pixels=new Uint8ClampedArray(f.sheet.width*f.sheet.height*4),sx=f.r[0]+Math.floor(f.r[2]/2),sy=f.r[1]+Math.floor(f.r[3]/2);for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++)pixels[((sy+y)*f.sheet.width+sx+x)*4+3]=255;activePixels=pixels;
   h.window.HTMLCanvasElement.prototype.getContext=()=>({drawImage(){},getImageData:()=>({data:activePixels})});
   for(const facing of [-1,1]){a.fxFacing=facing;const x=100+facing*(f.dx+f.dw/2),y=180+f.dy+f.dh/2;assert.equal(A.hitTest(a,x,y,100,180,100,1000),true,type);assert.equal(A.hitTest(a,100,200,100,180,100,1000),false);}
   a.walk=0;const bottoms=[];for(let t=0;t<1440;t+=240){const p=A.layout(a,0,0,100,t);bottoms.push(p.dy+p.dh);}assert.ok(bottoms.every(v=>Math.abs(v)<1e-8),'idle feet must stay planted');
   for(const statuses of [{freeze:{}},{stun:{}}])assert.equal(A.layout({...a,statuses},0,0,100,1000).m.frame,0);
  }
  const im=h.$('#actor-texture-irrawa-wolf');Object.defineProperty(im,'naturalWidth',{value:0,configurable:true});assert.equal(A.layout({foeType:'wolf',hp:10},0,0,80,0).def.sheet,'wildlife');
  h.window.matchMedia=()=>({matches:true});assert.equal(A.layout({foeType:'archer',hp:10,walk:1,fxStride:.6},0,0,80,1000).m.frame,0);
 }finally{h.window.close();}
});

test('clip data and source sprites are original files in both the modular and fingerprinted runtime',()=>{
 const html=readFileSync(new URL('../dist/ROTE.html',import.meta.url),'utf8'),bundle=readFileSync(new URL('../dist/'+html.match(/src="(assets\/game-[^"]+)"/)[1],import.meta.url),'utf8');assert.ok(bundle.includes('/* forest-motion.js */'));assert.ok(bundle.includes('skillId:skill.id'));assert.ok(bundle.includes(readFileSync(new URL('../dist/forest-motion.js',import.meta.url),'utf8')));
 const hashes=TYPES.map(type=>createHash('sha256').update(readFileSync(new URL('../dist/assets/actor-irrawa-'+type+'.webp',import.meta.url))).digest('hex'));assert.equal(new Set(hashes).size,5);
});
