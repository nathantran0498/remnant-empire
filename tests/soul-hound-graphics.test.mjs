import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {model,plain} from './model.mjs';
import {setup} from './helpers.mjs';
import {runtimeFiles} from '../scripts/runtime-assets.mjs';
const fixture={version:10,name:'Astra',classId:'Wizard',level:35,opening:{completed:true},ranks:{},companions:{activeId:'samaira',roster:{samaira:{unlocked:true,level:35,ranks:{'samaira-summon':1},loadout:['samaira-summon',null,null,null]}}}};
test('actual summoned hounds have a dedicated portrait and an upright two-legged claw rig on both teams',()=>{
 const {P,CP,Art:A,V}=model(),p=P.normalizeProgress(plain(fixture)),sam=CP.makeActor(p,'samaira'),def=CP.ability(p,'samaira-summon').summon,dog=CP.summon(sam,def,{x:3,y:7});
 for(const team of ['hero','enemy']){
  dog.team=team;const before=plain(dog);assert.equal(A.monsterRig(dog),'houndBrute');assert.equal(A.actionFor(dog,dog.basic,V.describe(dog.basic,dog)),'claw');assert.match(A.html(dog),/soul-hound-portrait/);assert.doesNotMatch(A.html(dog),/background-position/);
  for(const rear of [false,true]){const pose=A.layout({...dog,fxRear:rear},0,0,100,1000),foot=rear?274:258;assert.equal(pose.baseline,foot);assert.ok(Math.abs(pose.dy+(foot-(pose.r[1]-pose.r[5]))*pose.scale)<1e-8,'painted paws meet the ground anchor');}
  assert.equal(A.identity(dog).sheet,'samaira');assert.equal(A.identity({...dog,fxRear:true}).index,12);assert.equal(A.groundMetrics(dog,100).rx,34);assert.deepEqual(plain(dog),before);
  dog.walk=1;dog.fxStride=.2;const first=A.layout(dog,0,0,100,1000);dog.fxStride=.23;assert.notDeepEqual(Array.from(first.mesh),Array.from(A.layout(dog,0,0,100,1000).mesh));delete dog.walk;
  const visual=V.describe(dog.basic,dog),release=V.duration(visual,'cast'),flight=V.duration(visual,'travel');dog.fxCast={start:1000,action:visual.monsterAction,style:visual.style,release,flight,duration:release+flight+V.duration(visual,'recover')};
  for(const now of [1000+release*.5,1000+release+flight*.7,1000+release+flight+80]){
   const f=A.layout(dog,0,0,100,now);assert.equal(f.m.action,'claw');assert.ok(f.mesh);
   for(let row=0;row<4;row++)for(let col=0;col<4;col++){
    const i=row*5+col,p=f.mesh;for(const [a,b,c]of [[i,i+1,i+6],[i,i+6,i+5]])assert.ok((p[b*2]-p[a*2])*(p[c*2+1]-p[a*2+1])-(p[b*2+1]-p[a*2+1])*(p[c*2]-p[a*2])>0);
   }
  }
  assert.equal(A.layout({...dog,hp:0},0,0,100,1500).mesh,null);delete dog.fxCast;
 }
 assert.ok(runtimeFiles().includes('assets/soul-hound-portrait.webp'));assert.ok(readFileSync(new URL('../dist/assets/soul-hound-portrait.webp',import.meta.url)).length<100000);
});
for(const standalone of [false,true])test(`summon portrait appears in initiative and target panel; autonomous hound moves and starts a claw attack (${standalone?'packaged':'modules'})`,async()=>{
 const h=setup({create:false,battle:false,standalone,saved:fixture});try{
  const {RemnantCombat:C,RemnantGame:G,RemnantVFX:V,RemnantActors:A}=h.window,actors=[],casts=[],make=C.makeActor,entry=V.entry;
  C.makeActor=(...args)=>{const a=make(...args);actors.push(a);return a;};
  V.entry=(def,source,target,phase,...args)=>{if(source.species==='soulHound'&&phase==='cast')casts.push({action:source.fxCast.action,state:A.motion(source,h.window.performance.now()).state});return entry(def,source,target,phase,...args);};
  h.rules.CLASSES.Wizard.base.agility=100000;h.$('#continue-character').click();G.navigate('battle');await h.ready();
  h.$('#end-turn').click();await h.ready();assert.equal(h.$('#hero-name').textContent,'Samaira Raven');await h.act('samaira-summon',{x:3.2,y:9.5});
  const dog=actors.findLast(a=>a.species==='soulHound'),enemies=actors.filter(a=>a.team==='enemy');assert.ok(dog);enemies.forEach((a,i)=>{a.hp=a.maxhp=10000;a.kit=[];a.x=i?15:dog.x+2.5;a.y=i?2+i*2:dog.y;});
  assert.ok(h.$(`[data-initiative-unit="${dog.id}"] .soul-hound-portrait`));h.$(`[data-initiative-unit="${dog.id}"]`).click();assert.ok(h.$('#target-panel .soul-hound-portrait'));
  h.$('#end-turn').click();await h.ready();assert.ok(dog.fxStride>0);assert.ok(casts.some(e=>e.action==='claw'&&e.state==='windup'));
 }finally{h.window.close();}
});
