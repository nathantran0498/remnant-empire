import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {model,plain} from './model.mjs';
import {setup} from './helpers.mjs';
import {runtimeFiles} from '../scripts/runtime-assets.mjs';
const TYPES=['venomCobra','caveApe','venomSpider','venomScorpion','caveBear'];
function actor(m,type){const s=m.W.enemyStats({type,level:38});return m.C.makeActor(s,{...s,id:type,team:'enemy'});}
function load(h){const A=h.window.RemnantActors;for(const [key,s]of Object.entries(A.ATLAS)){const im=h.$('#actor-texture-'+key);Object.defineProperties(im,{complete:{value:true,configurable:true},naturalWidth:{value:s.width,configurable:true},naturalHeight:{value:s.height,configurable:true}});}}

test('four new cave atlases and the shared bear cover every actual cave skill',()=>{
 const m=model(),{F,Cave:T,N}=m,files=runtimeFiles();assert.deepEqual(Object.keys(T.SHEETS),TYPES.filter(t=>t!=='caveBear'));assert.equal(T.region,'cave');
 for(const type of TYPES){
  const a=actor(m,type),s=T.SHEETS[type]||m.Frontier.SHEETS.bearCub,rows=new Set();assert.equal(s.rects.length,36);assert.equal(s.width,960);assert.equal(s.height,960);
  const file=type==='caveBear'?'assets/actor-frontier-bearCub.webp':'assets/actor-cave-'+type+'.webp';assert.ok(files.includes(file));const data=readFileSync(new URL('../dist/'+file,import.meta.url));assert.equal(data.toString('ascii',8,12),'WEBP');assert.equal(data.readUIntLE(24,3)+1,s.width);assert.equal(data.readUIntLE(27,3)+1,s.height);assert.ok(data[20]&16);
  for(const [x,y,w,h]of s.rects)assert.ok(x>=0&&y>=0&&w>0&&h>0&&x+w<=s.width&&y+h<=s.height);
  for(const skill of N.kit(a)){
   const row=T.CLIPS[type].skills[skill.id];assert.ok(row>=2&&row<=5,skill.id);rows.add(row);a.fxCast={skillId:skill.id,start:1000,release:300,flight:300,duration:820};const poses=new Set();for(let now=1000;now<1820;now+=10){const p=F.sample(a,now);assert.equal(p.sheet,(type==='caveBear'?'frontier-bearCub':'cave-'+type));assert.equal(p.row,row);assert.equal(p.name,T.CLIPS[type].names[row]);poses.add(p.pose);}assert.equal(poses.size,6,skill.id);
  }
  assert.equal(rows.size,4,type);assert.equal(F.forUnit({...a,classId:'Wizard'}),null);assert.equal(F.forUnit({id:type,kind:'npc'}),null);
 }
 assert.equal(T.CLIPS.caveApe.names[T.CLIPS.caveApe.skills['npc-caveApe-stone']],'stone');assert.equal(T.CLIPS.venomScorpion.names[T.CLIPS.venomScorpion.skills['npc-venomScorpion-sting']],'sting');
});

test('Cave walking follows distance and projectile release, pauses and reduced motion select the proper frame',()=>{
 const {F,Cave:T}=model();for(const type of TYPES){
  const a={id:type,foeType:type,hp:100,walk:1,fxStride:0},poses=new Set();for(let i=0;i<100;i++){a.fxStride=i/60;poses.add(F.sample(a,1000).pose);}assert.equal(poses.size,6);a.fxStride=.4;assert.equal(F.sample(a,1000).frame,F.sample(a,2000).frame);a.walk=0;assert.equal(F.sample(a,1000,{state:'frozen'}).frame,0);assert.equal(F.sample(a,1000,{state:'down'}).frame,0);assert.equal(F.sample(a,1000,{still:true}).frame,0);
  for(const skillId of Object.keys(T.CLIPS[type].skills)){a.fxCast={skillId,start:1000,release:300,flight:400,duration:920};const p=F.sample(a,1300);assert.equal(p.row,T.CLIPS[type].skills[skillId]);if(T.CLIPS[type].projectiles?.includes(p.row)){assert.equal(F.sample(a,1299).pose,3);assert.equal(p.pose,4);assert.equal(F.sample(a,1699).pose,4);assert.equal(F.sample(a,1919).pose,5);}}
 }
});

test('both cave floors share the existing cub texture for bears, with distinct skill mappings and no duplicate asset',()=>{
 const {W,F,Cave:T,Frontier}=model(),files=runtimeFiles();assert.equal(T.SHEETS.caveBear,undefined);assert.ok(files.includes('assets/actor-frontier-bearCub.webp'));assert.equal(files.includes('assets/actor-cave-caveBear.webp'),false);
 for(const zoneId of ['mawles-cave','mawles-cave-depths'])assert.ok(W.generateZone(zoneId,1234).encounters.some(e=>e.members.some(m=>m.type==='caveBear')));
 const def=F.forUnit({foeType:'caveBear'});assert.equal(def.sheet,'frontier-bearCub');assert.equal(Frontier.SHEETS.bearCub.rects.length,36);
 for(const [id,name]of [['attack','claw'],['npc-caveBear-charge','bash'],['npc-caveBear-roar','roar'],['npc-caveBear-pelt','guard']])assert.equal(F.sample({foeType:'caveBear',hp:100,fxCast:{skillId:id,start:1000,release:300,flight:300,duration:820}},1400).name,name);
 assert.equal(F.forUnit({foeType:'monkey'}).sheet,'mawles-monkey');assert.equal(F.forUnit({foeType:'littleScorpion'}).sheet,'cave-venomScorpion');
});

test('the cave spider uses its airborne pose without doubling the engine leap height',()=>{
 const h=setup({battle:false});try{
  load(h);const {RemnantActors:A,RemnantWorld:W,RemnantCombat:C,RemnantNPCSkills:N}=h.window,s=W.enemyStats({type:'venomSpider',level:36}),u=C.makeActor(s,{...s,team:'enemy'}),skill=N.kit(u).find(s=>s.id==='npc-venomSpider-lunge');assert.equal(skill.leap,true);
  u.fxCast={skillId:skill.id,start:1000,release:0,flight:420,duration:520};u.fxLeapHeight=42;const f=A.layout(u,0,0,100,1210);assert.equal(f.m.clip,'pounce');assert.equal(f.m.lift,-42);assert.equal(f.mesh,null);
 }finally{h.window.close();}
});


for(const standalone of [false,true])test(`Cave uses one draw and exact frame picking; birds, Racule and bats retain their existing textures and motion (${standalone?'packaged':'modules'})`,()=>{
 const h=setup({battle:false,standalone});try{
  load(h);const A=h.window.RemnantActors,F=h.window.RemnantForestMotion;
  for(const type of TYPES){
   const a={id:type,foeType:type,hp:100,walk:1,fxStride:.32,fxFacing:1},before=plain(a),f=A.layout(a,100,180,100,1000),calls=[],g=new Proxy({globalAlpha:1},{get:(o,k)=>k in o?o[k]:(...v)=>{calls.push([k,...v]);},set:(o,k,v)=>{o[k]=v;return true;}});
   assert.equal(f.def.sheet,(type==='caveBear'?'frontier-bearCub':'cave-'+type));assert.equal(f.m.authored,true);assert.equal(f.mesh,null);assert.ok(A.draw(g,a,100,180,100,1000));assert.equal(calls.filter(c=>c[0]==='drawImage').length,1);assert.deepEqual(plain(a),before);
   const pixels=new Uint8ClampedArray(f.sheet.width*f.sheet.height*4),sx=f.r[0]+Math.floor(f.r[2]/2),sy=f.r[1]+Math.floor(f.r[3]/2);for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++)pixels[((sy+y)*f.sheet.width+sx+x)*4+3]=255;h.window.HTMLCanvasElement.prototype.getContext=()=>({drawImage(){},getImageData:()=>({data:pixels})});
   for(const facing of [-1,1]){a.fxFacing=facing;assert.equal(A.hitTest(a,100+facing*(f.dx+f.dw/2),180+f.dy+f.dh/2,100,180,100,1000),true);assert.equal(A.hitTest(a,100,200,100,180,100,1000),false);}
   a.walk=0;for(let now=0;now<1440;now+=240){const idle=A.layout(a,0,0,100,now);assert.ok(Math.abs(idle.dy+idle.dh)<1e-8,'feet/roots stay planted');}
   const im=h.$('#actor-texture-'+(type==='caveBear'?'frontier-bearCub':'cave-'+type));Object.defineProperty(im,'naturalWidth',{value:0,configurable:true});assert.notEqual(A.layout(a,0,0,80,0).def.sheet,(type==='caveBear'?'frontier-bearCub':'cave-'+type));
  }
  assert.equal(F.forUnit({foeType:'bat'}),null);assert.equal(F.forUnit({foeType:'racule'}),null);assert.equal(F.forUnit({foeType:'bird'}),null);assert.equal(A.ATLAS['cave-bat'],undefined);
  for(const type of ['bat','racule','bird']){const bat={foeType:type,hp:100,walk:1,fxStride:.32};const f=A.layout(bat,0,0,80,1000);assert.equal(f.m.authored,undefined);assert.equal(f.m.rig,type==='bird'?'bird':'flyer');assert.ok(f.mesh);assert.equal(f.def.sheet,type==='racule'?'foes':'wildlife');}
  h.window.matchMedia=()=>({matches:true});assert.equal(A.layout({foeType:'bat',hp:100,walk:1},0,0,80,1000).mesh,null);
 }finally{h.window.close();}
});

test('runtime bundle includes Cave pack before the shared pose sampler and source files match',()=>{
 const html=readFileSync(new URL('../dist/ROTE.html',import.meta.url),'utf8'),bundle=readFileSync(new URL('../dist/'+html.match(/src="(assets\/game-[^"]+)"/)[1],import.meta.url),'utf8');assert.ok(bundle.indexOf('/* cave-motion.js */')<bundle.indexOf('/* forest-motion.js */'));for(const name of ['cave-motion','forest-motion'])assert.ok(bundle.includes(readFileSync(new URL('../dist/'+name+'.js',import.meta.url),'utf8')));
});

for(const standalone of [false,true])test(`real Cave AI keeps each creature's exact skill identity through cast (${standalone?'packaged':'modules'})`,async()=>{
 const h=setup({classId:'Wizard',level:38,battle:false,standalone});try{
  const {RemnantWorld:W,RemnantGame:G,RemnantVFX:V,RemnantForestMotion:F,RemnantCaveMotion:T}=h.window,entry=V.entry,casts=[];
  h.rules.CLASSES.Wizard.base.health=1000000;h.rules.CLASSES.Wizard.base.agility=100000;
  V.entry=(def,source,target,phase,...rest)=>{if(T.CLIPS[source.foeType]&&phase==='cast'){const p=F.sample(source,h.window.performance.now());casts.push({type:source.foeType,id:source.fxCast.skillId,row:p.row,clip:p.name});}return entry(def,source,target,phase,...rest);};
  for(const type of TYPES){
   const zoneId=['venomSpider','venomScorpion'].includes(type)?'mawles-cave-depths':'mawles-cave';G.navigate('exploration');G.exploration.enterZone(zoneId);const group=G.exploration.zone.encounters.find(e=>e.members.some(m=>m.type===type));assert.ok(group,type);G.launchEncounter({...group,zoneId});await h.ready();
   for(let round=0;round<3&&!casts.some(c=>c.type===type);round++){h.$('#end-turn').click();await h.ready();}
   assert.ok(casts.some(c=>c.type===type&&T.CLIPS[type].skills[c.id]===c.row&&T.CLIPS[type].names[c.row]===c.clip),type);
   h.$('#leave-battle').click();
  }
 }finally{h.window.close();}
});
