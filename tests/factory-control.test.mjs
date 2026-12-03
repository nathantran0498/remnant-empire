import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {model,plain} from './model.mjs';
import {setup} from './helpers.mjs';
import {runtimeFiles} from '../scripts/runtime-assets.mjs';
const ID='abandoned-factory-control',TYPES=['mutantSpider','failedSubject','bronzeAutomaton','transcendentMachine'];
const actor=(m,type,level=59)=>m.C.makeActor(m.W.enemyStats({type,level},0,3),{id:type,team:'enemy',x:3,y:3});

test('third floor has the exact entrance and dimensions, connected irregular rooms, all local levels and a reserved boss chamber',()=>{
 const {W}=model(),entry=W.PORTALS['abandoned-factory-depths'].find(p=>p.destination===ID),back=W.PORTALS[ID][0];assert.deepEqual([entry.x,entry.y],[42.5,3]);assert.equal(back.arrivalPortalId,entry.id);assert.equal(entry.arrivalPortalId,back.id);assert.equal(W.zoneAccess({level:55},ID).allowed,false);assert.equal(W.zoneAccess({level:56},ID).allowed,true);
 assert.ok(W.walkable(W.ZONES['abandoned-factory-depths'],entry));
 for(const seed of [0,1,59,999]){const z=W.generateZone(ID,seed);assert.deepEqual([z.width,z.height],[46,28]);assert.deepEqual(plain(z.resources),[]);assert.equal(z.encounters.length,13);assert.ok(z.obstacles.every(o=>o.baked));assert.equal(z.props.length,0);
  for(const p of [z.spawn,...z.portals,...z.rooms,...z.encounters]){assert.ok(W.walkable(z,p),p.name||p.id);assert.ok(W.pathTo(z,z.spawn,p),p.name||p.id);}
  assert.equal(W.walkable(z,{x:4,y:12}),false);assert.equal(W.walkable(z,{x:16.4,y:10}),false);assert.equal(W.walkable(z,{x:1497*46/1606,y:794*28/979}),false);
  const bosses=z.encounters.filter(e=>e.miniboss);assert.equal(bosses.length,1);assert.deepEqual(plain(bosses[0].members),[{type:'transcendentMachine',level:55},{type:'hydraulicMachine',level:55,fullStrength:true},{type:'hydraulicMachine',level:55,fullStrength:true}]);assert.equal(bosses[0].arenaId,'factory-control-command');
  for(const e of z.encounters.filter(e=>!e.miniboss))assert.ok(!(e.x>22.2&&e.y<18.2));
  for(const type of TYPES.slice(0,3)){const levels=z.encounters.flatMap(e=>e.members.filter(m=>m.type===type).map(m=>m.level));assert.equal(Math.min(...levels),W.FOES[type].minLevel);assert.equal(Math.max(...levels),W.FOES[type].maxLevel);}
 }
 assert.deepEqual(plain(W.generateZone(ID,59)),plain(W.generateZone(ID,59)));assert.notDeepEqual(plain(W.generateZone(ID,59).encounters),plain(W.generateZone(ID,60).encounters));
});

test('miniboss keeps Lv55, mixed damage, original hydraulic guards, improved loot and the saved ten-minute respawn',()=>{
 const m=model(),{W,C,N,Q}=m,boss=W.MINIBOSSES[ID],unit=actor(m,'transcendentMachine'),stats=W.enemyStats({type:'transcendentMachine',level:105});assert.equal(unit.level,55);assert.equal(stats.level,55);assert.equal(unit.rank,'miniboss');assert.ok(unit.innerPower>1);assert.equal(unit.damageScale,1);assert.ok(unit.maxhp>actor(m,'failedSubject',56).maxhp*2);
 for(const skill of N.kit(unit).filter(s=>s.damageType))assert.equal(skill.secondary.type,'magic');
 for(const guard of boss.members.slice(1)){const a=C.makeActor(W.enemyStats(guard,1,3));assert.equal(a.level,55);assert.equal(a.damageScale,1);assert.equal(m.F.forUnit(a).sheet,'factory-hydraulicMachine');assert.ok(N.kit(a).some(s=>s.id==='npc-hydraulicMachine-pierce'));}
 assert.equal(boss.reward,boss.members.reduce((sum,m)=>sum+W.enemyXP(m),0));assert.equal(W.enemyXP(boss.members[0]),Math.floor(m.R.xpForMonster(55)*2.25));assert.ok(Q.equipmentDrops([boss.members[0]],()=>0).length>=2);
 const now=1800000000000,state=W.normalize({zoneId:ID,materials:{copper:5}});assert.equal(W.defeatMiniboss(state,ID,now),true);assert.equal(W.encounterAvailable(state,ID,boss,now+599999),false);W.regenerate(state,ID,()=>.7);const restored=W.normalize(plain(state));assert.equal(restored.minibossRespawnAt[ID],now+600000);assert.equal(W.encounterAvailable(restored,ID,boss,now+600000),true);assert.equal(restored.materials.copper,5);
});

test('spider meat and hide, bronze single or combined material drops and old hydraulic loot use independent quantities',()=>{
 const {Q}=model(),rolls=values=>()=>values.shift()??0;
 assert.deepEqual(plain(Q.materialDrops([{type:'mutantSpider'}],ID,()=>0)),[{kind:'material',id:'fine-hide',amount:1},{kind:'material',id:'meat',amount:1}]);assert.deepEqual(plain(Q.materialDrops([{type:'mutantSpider'}],ID,()=>.99)),[{kind:'material',id:'fine-hide',amount:3},{kind:'material',id:'meat',amount:2}]);
 for(const [numbers,expected]of [[[0,0],[['water-spirit',1]]],[[.4,.99],[['copper',2]]],[[.99,0,.99],[['water-spirit',1],['copper',2]]]])assert.deepEqual(plain(Q.materialDrops([{type:'bronzeAutomaton'}],ID,rolls([...numbers]))),expected.map(([id,amount])=>({kind:'material',id,amount})));
 assert.deepEqual(plain(Q.materialDrops([{type:'bronzeAutomaton'}],'veyrath',()=>0)),[]);
 for(const zone of ['abandoned-factory',ID])assert.deepEqual(plain(Q.materialDrops([{type:'hydraulicMachine'}],zone,()=>0)),[{kind:'material',id:'copper',amount:1}]);
 assert.deepEqual(plain(Q.materialDrops([{type:'bronzeAutomaton'},{type:'bronzeAutomaton'}],ID,rolls([0,0,.99,.99,0]))),[{kind:'material',id:'water-spirit',amount:3},{kind:'material',id:'copper',amount:1}]);
});

test('new kits actually poison, root, pierce, fire three punches, shield and apply mixed magical damage',()=>{
 const m=model(),{C,R,N}=m,spider=actor(m,TYPES[0]),subject=actor(m,TYPES[1]),bronze=actor(m,TYPES[2]),boss=actor(m,TYPES[3]),target=C.makeActor({...R.statsFor('Fighter',59),health:1e5,evasion:0},{id:'hero',team:'hero',x:4,y:3}),events=[],ctx={actors:[spider,subject,bronze,boss,target],random:()=>0,emit:(event,e)=>events.push({event,...e})};
 const s=N.kit(spider),f=N.kit(subject),b=N.kit(bronze),t=N.kit(boss);C.attack(spider,target,s[1],ctx);assert.ok(target.statuses.poison);C.attack(spider,target,s[3],ctx);assert.ok(target.statuses.root);assert.equal(s[2].teleportToTarget,true);assert.equal(R.damageTypeOf(s[0]),'magic');
 const combo=C.resolveCast(subject,f[1],[target],ctx);assert.equal(combo.hits,3);C.attack(subject,target,f[2],ctx);assert.ok(target.statuses.armorBreak);C.attack(subject,target,f[3],ctx);assert.ok(target.statuses.accuracyDown);
 assert.equal(b[0].range,4.5);assert.ok(C.previewAttack(bronze,target,b[1],ctx).min>C.previewAttack(bronze,target,{...b[1],ignoreArmor:0},ctx).min);C.resolveCast(bronze,b[3],[],ctx);assert.ok(bronze.shield>0);assert.ok(bronze.buffs.npcStats);
 events.length=0;C.attack(boss,target,t[0],ctx);assert.ok(events.some(e=>e.event==='damage'&&e.type==='physical'));assert.ok(events.some(e=>e.event==='damage'&&e.type==='magic'));C.attack(boss,target,t[2],ctx);assert.ok(target.statuses.electricShock);C.resolveCast(boss,t[3],[],ctx);assert.ok(boss.shield>0);
});

test('all new enemies have square portrait and skill art, 144 authored poses and working VFX for every skill',()=>{
 const m=model(),{F,N,Art,V,R}=m,files=runtimeFiles(),names=new Set(Object.values(R.CLASSES).flatMap(c=>c.skills.map(s=>s.name)));
 for(const type of TYPES){const a=actor(m,type),def=F.forUnit(a),sheet='factory-control-'+type,kit=N.kit(a);assert.equal(def.sheet,sheet);assert.equal(Art.ATLAS[sheet].rects.length,36);assert.ok(files.includes('assets/actor-'+sheet+'.webp'));assert.match(Art.combatPortrait(a),/factory-control-portraits/);assert.match(Art.combatPortrait(a),/xMidYMid slice/);
  for(const skill of kit){assert.ok(!names.has(skill.name),skill.name);assert.match(R.skillIconHTML(skill),/art-factory-control/);a.fxCast={skillId:skill.id,start:1000,release:300,flight:300,duration:900};const poses=new Set();for(let now=1000;now<1900;now+=10){const p=F.sample(a,now);assert.equal(p.row,def.clip.skills[skill.id]);poses.add(p.pose);}assert.equal(poses.size,6);assert.ok(V.describe(skill,a).monsterAction);assert.ok(V.describe(skill,a).style);}
  delete a.fxCast;const idle=new Set(),walk=new Set();for(let i=0;i<60;i++){idle.add(F.sample(a,i*200).frame);a.walk=1;a.fxStride=i/30;walk.add(F.sample(a,i*110).frame);a.walk=0;}assert.equal(idle.size,6);assert.equal(walk.size,6);
 }
 const html=readFileSync(new URL('../dist/ROTE.html',import.meta.url),'utf8');assert.match(html,/world-texture-factory-control-interior/);
});

for(const standalone of [false,true])test(`third-floor travel, all real AI kits, boss arena, crown and fallen timer work in ${standalone?'packaged':'module'} runtime`,async()=>{
 const h=setup({create:false,battle:false,standalone,saved:{version:10,name:'QA',classId:'Wizard',level:59,opening:{completed:true},world:{zoneId:'abandoned-factory-depths',positions:{'abandoned-factory-depths':{x:42.5,y:3}}}}});try{
  h.$('#continue-character').click();const G=h.window.RemnantGame,w=G.exploration,V=h.window.RemnantVFX,entry=V.entry,casts=[];w.interact('portal-depths-control');for(let i=0;i<500&&w.currentZone!==ID;i++)w.step(.1);assert.equal(w.currentZone,ID);const boss=w.zone.encounters.find(e=>e.miniboss);assert.ok(h.$(`[data-world-entity="${boss.id}"] .miniboss-crown`));
  h.rules.CLASSES.Wizard.base.health=1e7;h.rules.CLASSES.Wizard.base.agility=100000;V.entry=(def,source,target,phase,...rest)=>{if(TYPES.includes(source.foeType)&&phase==='cast')casts.push(source.foeType);return entry(def,source,target,phase,...rest);};
  for(const type of TYPES){const e=w.zone.encounters.find(e=>e.members[0].type===type);G.launchEncounter({...e,zoneId:ID});await h.ready();assert.equal(G.arena.factoryControl,true);if(e.miniboss)assert.equal(G.arena.id,'factory-control-command');h.$('[data-initiative-unit="guard"]').click();assert.match(h.$('#target-panel').innerHTML,/icons-factory-control/);h.$('#end-turn').click();await h.ready();assert.ok(casts.includes(type),type);h.$('#leave-battle').click();}
  const now=1800000000000;h.window.Date.now=()=>now;assert.equal(w.complete(boss.id),true);w.step(0);assert.equal(h.$(`[data-world-entity="${boss.id}"]`),null);assert.equal(h.$(`[data-world-fallen-miniboss="${boss.id}"] time`).textContent,'10:00');
  w.interact('portal-control-depths');for(let i=0;i<1000&&w.currentZone===ID;i++)w.step(.12);assert.equal(w.currentZone,'abandoned-factory-depths');
 }finally{h.window.close();}
});
