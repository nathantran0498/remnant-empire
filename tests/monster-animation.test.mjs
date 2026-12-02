import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
import {setup} from './helpers.mjs';

function actor(m,type){const a=m.C.makeActor(m.W.enemyStats({type,level:m.W.FOES[type].bossLevel||35},0,1),{id:type,foeType:type,team:'enemy'});a.kit=m.N.kit(a);return a;}
function cast(m,a,skill,start=1000){const def=m.V.describe(skill,a),release=m.V.duration(def,'cast'),flight=m.V.duration(def,'travel');return {style:def.style,action:def.monsterAction,start,release,flight,duration:release+flight+m.V.duration(def,'recover')};}
function load(h){const A=h.window.RemnantActors;for(const [key,atlas]of Object.entries(A.ATLAS))Object.defineProperties(h.$('#actor-texture-'+key),{complete:{value:true,configurable:true},naturalWidth:{value:atlas.width,configurable:true},naturalHeight:{value:atlas.height,configurable:true}});return A;}
function graphics(){const calls=[],values={globalAlpha:1,createRadialGradient:()=>({addColorStop(){}})};return {calls,g:new Proxy(values,{get:(o,k)=>k in o?o[k]:(...args)=>{for(const n of args)if(typeof n==='number')assert.ok(Number.isFinite(n),k);calls.push([k,...args]);},set:(o,k,v)=>{o[k]=v;return true;}})};}

test('all forty-five monsters and their real kits have body-specific movement and skill actions',()=>{
 const m=model(),{Art:A,V}=m;
 assert.equal(Object.keys(m.W.FOES).length,45);
 const rigs=new Set(),actions=new Set();
 for(const type of Object.keys(m.W.FOES)){
  const a=actor(m,type);assert.ok(A.monsterRig(a),type);rigs.add(A.monsterRig(a));
  for(const skill of a.kit){const def=V.describe(skill,a);assert.ok(def.monsterAction,skill.id);assert.equal(def.monsterAction,A.actionFor(a,skill,def));actions.add(def.monsterAction);assert.ok(V.duration(def,'cast')>=200);}
 }
 for(const action of ['bite','roar','tail','shoot','throw','cast','channel','guard','slam','claw','sting','slash'])assert.ok(actions.has(action),action);
 assert.ok(rigs.size>=15);
 assert.equal(A.monsterRig(m.N.companion('mickey')),null);
 assert.equal(A.monsterRig({classId:'Ranger',team:'enemy'}),null);
 assert.equal(A.monsterRig({id:'arch',kind:'npc'}),null);
 assert.equal(V.duration(V.describe(m.R.basicAttack('Fighter'),{classId:'Fighter'}),'cast'),240);
});

test('movement and every skill have continuous poses, bounded non-folding meshes, and leave combat data untouched',()=>{
 const m=model(),A=m.Art;
 for(const type of Object.keys(m.W.FOES)){
  const a=actor(m,type);a.fxFacing=1;
  for(const skill of a.kit){
   a.fxCast=cast(m,a,skill);const before=plain(a),{start,release,flight,duration}=a.fxCast;
   for(const boundary of [start+release,start+release+flight,start+duration]){
    const left=A.motion(a,boundary-.001),right=A.motion(a,boundary+.001);
    for(const key of ['offset','lean','scaleX','scaleY'])assert.ok(Math.abs(left[key]-right[key])<.001,`${type} ${skill.id} ${key}`);
   }
   for(const now of [start+release*.5,start+release+flight*.6,start+release+flight+80]){
    const f=A.layout(a,0,0,80,now);assert.ok(f.mesh,`${type} ${skill.id}`);
    assert.ok(Array.from(f.mesh).every(Number.isFinite));
    const cols=4,rows=4;
    for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
     const i=row*(cols+1)+col;
     for(const [a,b,c]of [[i,i+1,i+cols+2],[i,i+cols+2,i+cols+1]]){
      const p=f.mesh,area=(p[b*2]-p[a*2])*(p[c*2+1]-p[a*2+1])-(p[b*2+1]-p[a*2+1])*(p[c*2]-p[a*2]);
      assert.ok(area>0,`${type} ${skill.id}: folded triangle`);
     }
    }
   }
   assert.deepEqual(plain(a),before);
  }
  delete a.fxCast;a.walk=1;a.fxStride=.18;
  const first=A.layout(a,0,0,80,1000);a.fxStride=.19;
  assert.notDeepEqual(Array.from(A.layout(a,0,0,80,A.monsterRig(a)==='flyer'?1010:1000).mesh),Array.from(first.mesh),type+' in-between stride');
  a.fxForcedMove=true;assert.equal(A.motion(a,1000).gait,0);
 }
});

test('render cost is bounded, idle grounded monsters use one sprite, and reduced/frozen/down poses do not animate meshes',()=>{
 const h=setup({battle:false});
 try{
  const A=load(h),m={W:h.window.RemnantWorld,N:h.window.RemnantNPCSkills,C:h.window.RemnantCombat};
  h.window.Math.random=()=>{throw Error('Visuals must never roll combat RNG');};
  for(const type of Object.keys(m.W.FOES)){
   const a=actor(m,type),before=plain(a),idle=graphics();A.draw(idle.g,a,0,0,80,1000);
   if(A.monsterRig(a)!=='flyer')assert.equal(idle.calls.filter(c=>c[0]==='drawImage').length,1,type);
   assert.deepEqual(plain(a),before);
   a.walk=1;a.fxStride=.3;const moving=graphics();A.draw(moving.g,a,0,0,80,1000);
   assert.equal(moving.calls.filter(c=>c[0]==='drawImage').length,A.layout(a,0,0,80,1000).m.authored?1:32,type);
   for(const flags of [{hp:0},{statuses:{freeze:{}}},{statuses:{stun:{}}}]){
    const stopped={...a,...flags},f=A.layout(stopped,0,0,80,1000);assert.equal(f.mesh,null,type);
   }
  }
  h.window.matchMedia=()=>({matches:true});
  for(const type of Object.keys(m.W.FOES)){
   const a=actor(m,type);a.walk=1;a.fxStride=.3;
   const g=graphics();A.draw(g.g,a,0,0,80,1000);assert.equal(g.calls.filter(c=>c[0]==='drawImage').length,1,type);
  }
 }finally{h.dom.window.close();}
});

test('sprite selection samples the same warped triangles, facing and alpha pixels that are actually drawn',()=>{
 const h=setup({battle:false});
 try{
  const A=load(h),context=h.window.HTMLCanvasElement.prototype.getContext;
  // Exercise the legacy mesh fallback while the shared scorpion frame atlas loads.
  Object.defineProperty(h.$('#actor-texture-cave-venomScorpion'),'complete',{value:false,configurable:true});
  for(const type of ['tombDigger','littleScorpion','bat']){
   const unit={foeType:type,hp:100,walk:1,fxStride:.31,fxFacing:1,x:0,y:0},f=A.layout(unit,100,160,80,1000),pixels=new Uint8ClampedArray(f.sheet.width*f.sheet.height*4);
   const row=1,col=2,i=row*5+col,a=i,b=i+1,c=i+6,p=f.mesh;
   const u=(col+2/3)/4,v=(row+1/3)/4,sx=f.r[0]+Math.floor(u*f.r[2]),sy=f.r[1]+Math.floor(v*f.r[3]);
   for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)pixels[((sy+dy)*f.sheet.width+sx+dx)*4+3]=255;
   h.window.HTMLCanvasElement.prototype.getContext=()=>({drawImage(){},getImageData(){return {data:pixels};}});
   const lx=(p[a*2]+p[b*2]+p[c*2])/3,ly=(p[a*2+1]+p[b*2+1]+p[c*2+1])/3,m=f.m;
   for(const facing of [-1,1]){
    unit.fxFacing=facing;
    const x=100+m.offset+facing*(lx*m.scaleX*Math.cos(m.lean)-ly*m.scaleY*Math.sin(m.lean));
    const y=160+m.lift-(f.flying?80*(.12+.025*f.flap):0)+lx*m.scaleX*Math.sin(m.lean)+ly*m.scaleY*Math.cos(m.lean);
    assert.equal(A.hitTest(unit,x,y,100,160,80,1000),true,type);
    assert.equal(A.hitTest(unit,100,185,100,160,80,1000),false,type+' ground is not sprite');
   }
  }
  h.window.HTMLCanvasElement.prototype.getContext=context;
 }finally{h.dom.window.close();}
});

for(const [zoneId,type]of [['irrowa','wolf'],['mawles-cave','venomCobra'],['mawles-cave-depths','venomScorpion']])for(const standalone of [false,true])test(`${type} AI starts the correct cast pose before the projectile (${standalone?'packaged':'modules'})`,async()=>{
 const h=setup({classId:'Wizard',level:35,battle:false,standalone});
 try{
  const V=h.window.RemnantVFX,A=h.window.RemnantActors,entry=V.entry,casts=[];
  V.entry=(def,source,target,phase,...rest)=>{if(source.team==='enemy'&&phase==='cast')casts.push({type:source.foeType,action:source.fxCast.action,expected:def.monsterAction,state:A.motion(source,h.window.performance.now()).state,skillId:source.fxCast.skillId});return entry(def,source,target,phase,...rest);};
  h.rules.CLASSES.Wizard.base.health=100000;h.rules.CLASSES.Wizard.base.agility=10000;
  h.window.RemnantGame.navigate('exploration');const world=h.window.RemnantGame.exploration;world.enterZone(zoneId);
  const group=world.zone.encounters.find(e=>e.members.some(member=>member.type===type));assert.ok(group,type);
  h.window.RemnantGame.launchEncounter({...group,zoneId});await h.ready();
  for(let round=0;round<3&&!casts.some(c=>c.type===type);round++){h.$('#end-turn').click();await h.ready();}
  assert.ok(casts.some(c=>c.type===type&&c.action===c.expected&&c.state==='windup'),type+' '+JSON.stringify(casts));if(type==='wolf')assert.ok(casts.filter(c=>c.type===type).every(c=>Number.isInteger(h.window.RemnantForestMotion.CLIPS.wolf.skills[c.skillId])),'real AI casts must retain the exact skill identity');
 }finally{h.dom.window.close();}
});

test('attacks use anatomical actions rather than guard/caster fallbacks, including self AoE',()=>{
 const m=model(),A=m.Art;
 for(const [type,skillId,expected]of [
  ['tombBrawler','attack','punch'],['tombBrawler','npc-tombBrawler-smash','slam'],
  ['tattankhamun','npc-tattankhamun-wrath','slam'],['tombDigger','attack','dig'],
  ['venomCobra','attack','spit'],['venomSpider','npc-venomSpider-spit','spit'],
  ['venomSpider','npc-venomSpider-web','channel'],['shadowLeopard','npc-shadowLeopard-pounce','pounce'],
  ['venomScorpion','attack','claw'],['venomScorpion','npc-venomScorpion-sting','sting'],['bird','attack','peck']]){
  const a=actor(m,type),skill=a.kit.find(s=>s.id===skillId);assert.ok(skill,skillId);assert.equal(m.V.describe(skill,a).monsterAction,expected,skillId);
 }
});
test('short movement eases to a stop and attack recovery blends into walking with no pose jump',()=>{
 const m=model(),A=m.Art,a=actor(m,'tombDigger');a.walk=1;a.fxStride=.1;a.fxMoveStart=1000;
 const moving=A.motion(a,1060);a.fxMoveStopGait=moving.gait;a.walk=0;a.fxMoveStop=1060;
 assert.ok(Math.abs(A.motion(a,1060.001).gait-moving.gait)<.001);assert.equal(A.motion(a,1210).gait,0);
 a.walk=1;a.fxMoveStart=1000;a.fxCast=cast(m,a,a.kit[0],650);
 const blended=A.motion(a,1130);assert.equal(blended.windup,0);assert.equal(blended.strike,0);
});
