import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {model,plain} from './model.mjs';
import {setup} from './helpers.mjs';
import {runtimeFiles} from '../scripts/runtime-assets.mjs';
const TYPES=['ironBoar','ashVulture','lostSentinel','waterEffigy','vaulden'];
const prior=J=>Object.values(J.CHAINS).filter(c=>c.number<9).flatMap(c=>c.ids);
const fixture=(m,level=40)=>({version:10,name:'Veyrath',classId:'Wizard',level,xp:0,inventoryVersion:1,gearCounts:{},opening:{completed:true,index:4},quests:{entries:Object.fromEntries(prior(m.J).map(id=>[id,{status:'completed',completed:1}]))},world:{zoneId:'arragona',positions:{arragona:{x:5.3,y:14.1}}}});
const make=(m,type)=>{const s=m.W.enemyStats({type,level:type==='vaulden'?45:m.W.FOES[type].minLevel});return m.C.makeActor(s,{...s,id:type,team:'enemy'});};
function load(h){for(const [prefix,atlas]of [['actor',h.window.RemnantActors.ATLAS],['world',h.window.RemnantWorldArt.ATLAS]])for(const [key,s]of Object.entries(atlas))Object.defineProperties(h.$(`#${prefix}-texture-${key}`),{complete:{value:true,configurable:true},naturalWidth:{value:s.width,configurable:true},naturalHeight:{value:s.height,configurable:true}});}
function graphics(){const calls=[],grad=()=>({addColorStop(){}});return {calls,g:new Proxy({globalAlpha:1,createLinearGradient:grad,createRadialGradient:grad,createPattern:()=>({})},{get:(o,k)=>k in o?o[k]:(...args)=>{for(const n of args)if(typeof n==='number')assert.ok(Number.isFinite(n),k);calls.push([k,...args]);},set:(o,k,v)=>(o[k]=v,true)})};}

test('Veyrath has reciprocal Arragona portals, level-only access, legal seeded encounters and traversable bridges',()=>{
 const {W}=model(),portal=W.ZONES.arragona.portals.find(p=>p.destination==='veyrath');assert.deepEqual([portal.x,portal.y],[3.4,14.1]);assert.equal(W.zoneAccess({level:39},'veyrath').allowed,false);assert.equal(W.zoneAccess({level:40},'veyrath').allowed,true);
 for(const seed of [0,1,42,377]){const z=W.generateZone('veyrath',seed);assert.deepEqual([z.width,z.height],[88,48]);assert.equal(z.encounters.length,18);assert.equal(z.portals[0].arrivalPortalId,portal.id);assert.equal(portal.arrivalPortalId,z.portals[0].id);const boss=z.encounters.find(e=>e.miniboss);assert.deepEqual(plain(boss.members),[{type:'vaulden',level:45},{type:'lostSentinel',level:45},{type:'lostSentinel',level:45}]);
  for(const p of [...z.encounters,...z.npcs,...z.resources,...W.QUEST_POINTS_BY_ZONE.veyrath]){assert.ok(W.walkable(z,p),p.id);assert.ok(W.pathTo(z,z.spawn,p),p.id);}for(const b of z.bridges)assert.ok(W.lineClear(z,{x:b.x-2,y:b.y},{x:b.x+2,y:b.y}));assert.ok(z.resources.some(r=>r.type==='sandal'));assert.ok(z.resources.some(r=>r.type==='copper'));
  for(const type of TYPES.slice(0,4)){const levels=z.encounters.flatMap(e=>e.miniboss?[]:e.members.filter(m=>m.type===type).map(m=>m.level));assert.equal(Math.min(...levels),W.FOES[type].minLevel);assert.equal(Math.max(...levels),W.FOES[type].maxLevel);}
 }
 assert.deepEqual(plain(W.generateZone('veyrath',42)),plain(W.generateZone('veyrath',42)));assert.notDeepEqual(plain(W.generateZone('veyrath',42).encounters),plain(W.generateZone('veyrath',43).encounters));
 const state=W.normalize({zoneId:'veyrath'});assert.ok(W.defeatMiniboss(state,'veyrath',100000));assert.equal(W.minibossRemaining(state,'veyrath',100000),600000);const saved=W.normalize(plain(state));assert.equal(saved.minibossRespawnAt.veyrath,state.minibossRespawnAt.veyrath);W.regenerate(saved,'veyrath',()=>.7);assert.equal(saved.minibossRespawnAt.veyrath,state.minibossRespawnAt.veyrath);
});

test('twelve main quests unlock after chain8 at40 and quest rewards alone take40/0 exactly to43/0 without a boss kill',()=>{
 const m=model(),{P,W,J,R}=m,p=P.normalizeProgress(fixture(m));p.world=W.normalize(p.world);assert.equal(J.VEYRATH_CHAIN.length,12);assert.equal(J.state(p,J.VEYRATH_CHAIN[0]).status,'available');const low=P.normalizeProgress(fixture(m,39));assert.equal(J.state(low,J.VEYRATH_CHAIN[0]).status,'locked');const incomplete=P.normalizeProgress({...fixture(m),quests:{}});assert.equal(J.state(incomplete,J.VEYRATH_CHAIN[0]).status,'locked');let total=0;
 for(const id of J.VEYRATH_CHAIN){const d=J.DEFINITIONS[id];assert.notEqual(d.kind,'boss');assert.ok(!d.eligible?.includes('vaulden'));assert.ok(J.accept(p,id,d.npcId));assert.equal(p.quests.tracked.main,id);
  if(d.kind==='talk')J.recordTalk(p,d.turnInNpcId||d.npcId);else if(d.kind==='interact')for(const o of d.objectives)assert.ok(J.recordInteract(p,'veyrath',o.point));else if(d.kind==='cull')for(const o of d.objectives)for(let i=0;i<o.required;i++)J.recordKill(p,'veyrath',o.target,()=>0);else if(d.kind==='drop')for(let i=0;i<d.required;i++)J.recordKill(p,'veyrath',d.eligible[0],()=>0);
  assert.equal(J.state(p,id).status,'ready',id);const rewards=J.claim(p,id,d.turnInNpcId||d.npcId);assert.ok(rewards,id);const xp=rewards.find(r=>r.type==='xp').amount;total+=xp;p.xp+=xp;while(p.xp>=R.xpRequired(p.level)){p.xp-=R.xpRequired(p.level);p.level++;}assert.equal(J.claim(p,id,d.turnInNpcId||d.npcId),null);
 }
 assert.equal(total,13476);assert.equal(total,J.VEYRATH_TOTAL_XP);assert.equal(p.level,43);assert.equal(p.xp,0);assert.ok(J.chainComplete(p,'veyrathFlow'));
});

test('Hannah and Maren side stories unlock only at42/44 and their chains do not gate the main campaign',()=>{
 const m=model(),{J,P}=m;for(const [level,npc,id]of [[42,'hannah','hannah-veyrath-seeds'],[44,'maren','maren-veyrath-rollcall']]){let p=P.normalizeProgress(fixture(m,level-1));assert.equal(J.state(p,id).status,'locked');p=P.normalizeProgress(fixture(m,level));assert.ok(J.forNPC(p,npc).some(d=>d.id===id));assert.equal(J.state(p,J.VEYRATH_CHAIN[0]).status,'available');assert.ok(J.accept(p,id,npc));assert.equal(p.quests.tracked.side,id);assert.equal(J.state(p,id).status,'active');}
});

test('Veyrath loot has the correct flesh, high-tier hide and independent boss fish/spirit variants',()=>{
 const {Q}=model();for(const [type,ids]of [['ironBoar',['meat','fine-hide']],['ashVulture',['bird-meat','fine-hide']],['lostSentinel',['fish']],['waterEffigy',['water-spirit']]]){
  for(const roll of [0,.999]){const drops=Q.materialDrops([{type}], 'veyrath',()=>roll);assert.deepEqual(plain(drops.map(d=>d.id).sort()),ids.sort());for(const d of drops)assert.ok(d.amount>=(['meat','bird-meat','fish'].includes(d.id)?1:2)&&d.amount<=(['meat','bird-meat','fish'].includes(d.id)?2:5));}
 }
 for(const [roll,ids]of [[0,['fish']],[.5,['water-spirit']],[.9,['fish','water-spirit']]]){const rolls=[roll,.999,.999],drops=Q.materialDrops([{type:'vaulden'}],'veyrath',()=>rolls.shift()??.999);assert.deepEqual(plain(drops.map(d=>d.id)),ids);assert.ok(drops.every(d=>d.amount===5));}
 assert.equal(Q.materialDrops([{type:'vaulden'}],'beast-vale',()=>0).length,0);
});

test('all five creatures have four distinct kit actions, square portraits/icons and180 actual animation frames',()=>{
 const m=model(),{W,F,N,Art:A,R,V}=m,files=runtimeFiles(),names=new Set(Object.values(R.CLASSES).flatMap(c=>c.skills.map(s=>s.name)));
 for(const type of TYPES){const a=make(m,type),def=F.forUnit(a);assert.ok(F.PACKS.find(p=>p.region==='veyrath').CLIPS[type]);assert.equal(def.sheet,'veyrath-'+type);assert.equal(A.ATLAS[def.sheet].rects.length,36);assert.ok(files.includes(`assets/actor-veyrath-${type}.webp`));const data=readFileSync(new URL('../dist/assets/actor-veyrath-'+type+'.webp',import.meta.url));assert.ok(data[20]&16);assert.equal(data.readUIntLE(24,3)+1,960);const kit=N.kit(a);assert.equal(kit.length,4);for(const skill of kit){assert.ok(!names.has(skill.name),skill.name);assert.match(R.skillIconHTML(skill),/art-veyrath/);const row=def.clip.skills[skill.id],poses=new Set();assert.ok(row>=2&&row<=5);a.fxCast={skillId:skill.id,start:1000,release:300,flight:300,duration:900};for(let t=1000;t<1900;t+=10){const sample=F.sample(a,t);assert.equal(sample.row,row);poses.add(sample.pose);}assert.equal(poses.size,6,skill.id);assert.ok(V.describe(skill,a).monsterAction);}
  delete a.fxCast;const idle=new Set(),moving=new Set();for(let i=0;i<80;i++){idle.add(F.sample(a,i*110).pose);a.walk=1;a.fxStride=i/60;moving.add(F.sample(a,i*110).pose);a.walk=0;}assert.equal(idle.size,6);assert.equal(moving.size,6);assert.equal(F.sample(a,1000,{state:'frozen'}).frame,0);assert.match(A.combatPortrait(a),/preserveAspectRatio="xMidYMid slice"/);
 }
 const a=make(m,'ashVulture');a.walk=1;a.fxStride=.2;assert.notEqual(F.sample(a,1000).frame,F.sample(a,1110).frame);
 const e=make(m,'waterEffigy'),ctx={actors:[e],random:()=>0,emit(){}};m.C.resolveCast(e,N.kit(e)[3],[],ctx);assert.ok(e.shield>=Math.floor(12+R.effectiveStat(e,'innerPower')*.4));
});

for(const standalone of [false,true])test(`Maren dialogue, map gates and real NPC combat casts work in Veyrath (${standalone?'packaged':'modules'})`,async()=>{
 const m=model(),h=setup({create:false,battle:false,saved:fixture(m),standalone});try{
  h.$('#continue-character').click();const G=h.window.RemnantGame;G.navigate('exploration');assert.ok(G.exploration.enterZone('veyrath'));assert.equal(G.exploration.zone.id,'veyrath');G.exploration.interact('maren');for(let i=0;i<600&&h.$('#world-modal').hidden;i++)G.exploration.step(.12);assert.match(h.$('#world-modal').textContent,/Maren/);assert.match(h.$('#world-modal svg').outerHTML,/icons-veyrath/);h.$('#close-world-modal').click();
  const V=h.window.RemnantVFX,entry=V.entry,casts=[],C=h.window.RemnantCombat;V.entry=(skill,source,target,phase,...args)=>{if(source.team==='enemy'&&phase==='cast')casts.push({type:source.foeType,id:source.fxCast?.skillId});return entry(skill,source,target,phase,...args);};h.rules.CLASSES.Wizard.base.health=1e7;h.rules.CLASSES.Wizard.base.agility=10000;
  const group=G.exploration.zone.encounters.find(e=>e.members[0].type==='waterEffigy');G.launchEncounter({...group,zoneId:'veyrath'});await h.ready();assert.ok(['veyrath-fields','veyrath-canal'].includes(G.arena.id));for(let i=0;i<3&&!casts.length;i++){h.$('#end-turn').click();await h.ready();}assert.ok(casts.some(c=>c.type==='waterEffigy'&&c.id?.startsWith('npc-waterEffigy-')),JSON.stringify(casts));
 }finally{h.window.close();}
});

test('detailed ponds are baked once and windmill sails change angle without consuming RNG or changing collisions',()=>{
 const h=setup({battle:false});try{load(h);h.window.Math.random=()=>{throw Error('Scenery used combat RNG');};const A=h.window.RemnantWorldArt,z=h.window.RemnantWorld.ZONES.veyrath,{g,calls}=graphics(),mill=z.obstacles.find(o=>o.type==='veyrathWindmill'),before=plain(mill);const a=A.veyrathBackdrop(z),b=A.veyrathBackdrop(z);assert.equal(a,b);A.obstacle(g,mill,{now:1000});A.obstacle(g,mill,{now:2000});const angles=calls.filter(c=>c[0]==='rotate').map(c=>c[1]);assert.equal(angles.length,2);assert.notEqual(angles[0],angles[1]);assert.deepEqual(plain(mill),before);
  const pond=h.window.RemnantVeyrathArt.pond(g,{x:2,y:3,w:6,h:4});assert.equal(pond,true);assert.ok(calls.some(c=>c[0]==='drawImage'));const vale=h.window.RemnantWorld.ZONES['beast-vale'];assert.ok(A.valeBackdrop(vale));assert.equal(A.valeBackdrop(vale),A.valeBackdrop(vale));
 }finally{h.window.close();}
});
