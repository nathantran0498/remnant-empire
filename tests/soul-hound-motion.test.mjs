import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {model,plain} from './model.mjs';
import {setup} from './helpers.mjs';
import {runtimeFiles} from '../scripts/runtime-assets.mjs';
const sheetId='summon-soulHound';
function load(h){const A=h.window.RemnantActors,im=h.$('#actor-texture-'+sheetId),s=A.ATLAS[sheetId];Object.defineProperties(im,{complete:{value:true,configurable:true},naturalWidth:{value:s.width,configurable:true},naturalHeight:{value:s.height,configurable:true}});return s;}
const dog=(extra={})=>({id:'hound',species:'soulHound',hp:100,x:0,y:0,team:'hero',...extra});
test('soul hound has 36 distinct authored poses, shared scale and grounded frame anchors',()=>{
 const {Art:A,F}=model(),s=A.ATLAS[sheetId];assert.equal(s.rects.length,36);assert.equal(new Set(s.rects.map(r=>r.slice(0,4).join(','))).size,36);assert.equal(s.cols,6);assert.equal(s.rows,6);
 for(const r of s.rects)assert.equal(r[1]-r[5]+r[3],s.baseline);
 assert.equal(F.forUnit(dog()).sheet,sheetId);const walk=new Set(),idle=new Set();for(let i=0;i<100;i++){walk.add(F.sample(dog({walk:1,fxStride:i/60}),1000).pose);idle.add(F.sample(dog(),i*100).pose);}assert.equal(walk.size,6);assert.equal(idle.size,6);
 for(const [skill,row]of [['attack',2],['samaira-commanded-pounce',4],['samaira-hound-landing',4],['samaira-cross-pounce',4]]){const poses=new Set();for(let now=1000;now<1900;now+=10){const p=F.sample(dog({fxCast:{skillId:skill,start:1000,release:300,flight:300,duration:900}}),now);assert.equal(p.row,row);poses.add(p.pose);}assert.equal(poses.size,6,skill);}
 assert.equal(F.sample(dog({hit:1000}),1120,{state:'hit'}).row,5);assert.equal(F.sample(dog({walk:1}),1000,{still:true}).frame,0);assert.equal(F.sample(dog(),1000,{state:'frozen'}).frame,0);
 const bytes=readFileSync(new URL('../dist/assets/actor-summon-soulHound.webp',import.meta.url));assert.ok(bytes.length<500000);assert.ok(runtimeFiles().includes('assets/actor-summon-soulHound.webp'));assert.notEqual(createHash('sha256').update(bytes).digest('hex'),createHash('sha256').update(readFileSync(new URL('../dist/assets/actor-samaira.webp',import.meta.url))).digest('hex'));
});
for(const standalone of [false,true])test(`new hound poses plant their feet, use one draw and match picking; leap shadow returns to ground (${standalone?'bundle':'source'})`,()=>{
 const h=setup({battle:false,standalone});try{
  const A=h.window.RemnantActors,F=h.window.RemnantForestMotion,s=load(h),u=dog(),before=plain(u);
  for(const team of ['hero','enemy'])for(const rear of [false,true])for(const mode of ['idle','walk','attack']){
   Object.assign(u,{team,fxRear:rear,walk:mode==='walk'?1:0});delete u.fxCast;if(mode==='attack')u.fxCast={skillId:'attack',action:'claw',start:1000,release:300,flight:300,duration:900};
   for(let i=0;i<6;i++){u.fxStride=i/6/1.05;const now=mode==='attack'?[1000,1101,1201,1480,1640,1840][i]:1000+i*180,f=A.layout(u,100,180,112,now);assert.equal(f.def.sheet,sheetId);assert.equal(f.m.authored,true);assert.equal(f.mesh,null);assert.equal(f.m.scaleX,1);assert.equal(f.m.scaleY,1);assert.ok(Math.abs(f.m.lift)<1e-8);assert.ok(Math.abs(f.dy+f.dh)<1e-8,'lowest paw touches its ground anchor');}
  }
  Object.assign(u,before);delete u.fxCast;delete u.walk;delete u.fxStride;
  const f=A.layout(u,100,180,112,1000),calls=[],g=new Proxy({globalAlpha:1},{get:(o,k)=>k in o?o[k]:(...args)=>calls.push([k,...args]),set:(o,k,v)=>(o[k]=v,true)});A.draw(g,u,100,180,112,1000);assert.equal(calls.filter(c=>c[0]==='drawImage').length,1);
  const pixels=new Uint8ClampedArray(s.width*s.height*4),sx=f.r[0]+Math.floor(f.r[2]/2),sy=f.r[1]+Math.floor(f.r[3]/2);for(let y=-3;y<=3;y++)for(let x=-3;x<=3;x++)pixels[((sy+y)*s.width+sx+x)*4+3]=255;
  h.window.HTMLCanvasElement.prototype.getContext=()=>({drawImage(){},getImageData:()=>({data:pixels})});
  for(const facing of [-1,1]){u.fxFacing=facing;assert.ok(A.hitTest(u,100+facing*(f.dx+f.dw/2),180+f.dy+f.dh/2,100,180,112,1000));assert.equal(A.hitTest(u,100,200,100,180,112,1000),false);}
  u.samairaMotion={start:1000,duration:400,from:{x:0,y:0},to:{x:2,y:1}};
  const leap=A.layout(u,100,180,112,1200);assert.equal(F.sample(u,1200).row,4);assert.equal(leap.groundX,-60);assert.equal(leap.groundY,-30);assert.ok(leap.m.lift<0);
  const landed=A.layout(u,100,180,112,1400);assert.equal(landed.groundX,undefined);assert.equal(landed.groundY,undefined);assert.ok(Math.abs(landed.m.lift)<1e-8);assert.ok(Math.abs(landed.dy+landed.dh)<1e-8);
  h.window.matchMedia=()=>({matches:true});assert.equal(A.layout(u,0,0,112,1200).m.frame,0);assert.equal(A.layout(u,0,0,112,1200).groundX,undefined);
  const image=h.$('#actor-texture-'+sheetId);Object.defineProperty(image,'naturalWidth',{value:0,configurable:true});assert.equal(A.layout(u,0,0,112,1600).def.sheet,'samaira','old image remains a loading fallback');
 }finally{h.window.close();}
});
