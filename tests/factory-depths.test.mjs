import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {model,plain} from './model.mjs';
import {setup} from './helpers.mjs';
import {runtimeFiles} from '../scripts/runtime-assets.mjs';
const ID='abandoned-factory-depths',TYPES=['scrapMachine','mutantHound','primordialMachine','electricPython'];
const actor=(m,type,level=55)=>m.C.makeActor(m.W.enemyStats({type,level},0,2),{id:type,team:'enemy',x:3,y:3});

test('factory floors have no gathering nodes, and floor 2 has a gated reciprocal entrance and connected irregular rooms',()=>{
 const {W}=model(),entry=W.PORTALS['abandoned-factory'].find(p=>p.destination===ID),back=W.PORTALS[ID][0];
 assert.deepEqual([entry.x,entry.y],[48.1,5]);assert.equal(back.arrivalPortalId,entry.id);assert.equal(entry.arrivalPortalId,back.id);
 assert.equal(W.zoneAccess({level:48},ID).allowed,false);assert.equal(W.zoneAccess({level:49},ID).allowed,true);
 for(const seed of [0,1,55,999]){
  for(const id of ['abandoned-factory',ID])assert.deepEqual(plain(W.generateZone(id,seed).resources),[]);
  const z=W.generateZone(ID,seed);assert.deepEqual([z.width,z.height],[50,34]);assert.equal(z.encounters.length,15);assert.ok(z.obstacles.every(o=>o.baked));assert.equal(z.props.length,0);
  assert.equal(W.walkable(z,{x:10,y:5}),false);assert.equal(W.walkable(z,{x:21.3,y:30}),false);
  for(const p of [z.spawn,...z.rooms,...z.portals,...z.encounters]){assert.ok(W.walkable(z,p),p.name||p.id);assert.ok(W.pathTo(z,z.spawn,p),p.name||p.id);}
  for(const type of TYPES){const levels=z.encounters.flatMap(e=>e.members.filter(m=>m.type===type).map(m=>m.level));assert.equal(Math.min(...levels),W.FOES[type].minLevel);assert.equal(Math.max(...levels),W.FOES[type].maxLevel);}
 }
 assert.deepEqual(plain(W.generateZone(ID,55)),plain(W.generateZone(ID,55)));assert.notDeepEqual(plain(W.generateZone(ID,55).encounters),plain(W.generateZone(ID,56).encounters));
 const saved=W.normalize({zoneId:ID,materials:{copper:7,'water-spirit':3}});W.regenerate(saved,ID,()=>.7);const restored=W.normalize(plain(saved));assert.equal(restored.materials.copper,7);assert.equal(restored.materials['water-spirit'],3);assert.deepEqual(plain(W.getZone(restored).resources),[]);
});

test('scrap shielding, dog armor bite and piercing, and electrical weakening use the actual combat engine',()=>{
 const m=model(),{C,N,R}=m,scrap=actor(m,'scrapMachine'),dog=actor(m,'mutantHound'),python=actor(m,'electricPython'),target=C.makeActor({...R.statsFor('Fighter',55),health:10000,evasion:0},{id:'hero',team:'hero',x:4,y:3}),ctx={actors:[scrap,dog,python,target],random:()=>0,emit(){}};
 const tank=N.kit(scrap),hound=N.kit(dog),snake=N.kit(python);
 C.resolveCast(scrap,tank[3],[],ctx);assert.ok(scrap.shield>=25+Math.floor(scrap.maxhp*.12));C.attack(scrap,target,tank[1],ctx);assert.ok(target.statuses.slow);C.attack(scrap,target,tank[2],ctx);assert.ok(target.statuses.stun);
 C.attack(dog,target,hound[1],ctx);assert.ok(target.statuses.armorBreak);assert.ok(R.effectiveStat(target,'armor')<target.baseStats.armor);assert.equal(hound[2].teleportToTarget,true);assert.equal(hound[2].leap,true);assert.equal(hound[2].range,3.5);
 assert.ok(C.previewAttack(dog,target,hound[3],ctx).min>C.previewAttack(dog,target,{...hound[3],ignoreArmor:0},ctx).min);
 C.attack(python,target,snake[1],ctx);assert.ok(target.statuses.weakness);assert.equal(snake[0].range,4.5);assert.equal(snake[2].shape,'line');assert.equal(R.damageTypeOf(snake[0]),'magic');
 assert.equal(N.kit(dog).every(s=>R.damageTypeOf(s)==='physical'),true);
});

test('primordial magnetic attacks deal both damage types and pull each hit victim to the chosen field center',()=>{
 const m=model(),{C,N,R}=m,machine=actor(m,'primordialMachine'),make=(id,x,y)=>C.makeActor({...R.statsFor('Fighter',55),health:10000,evasion:0},{id,team:'hero',x,y}),a=make('A',5.3,3),b=make('B',4.7,4),point={x:4.8,y:3.3},damage=[],ctx={actors:[machine,a,b],castPoint:point,random:()=>0,emit:(kind,e)=>{if(kind==='damage')damage.push(e.type)}};
 const skills=N.kit(machine);assert.ok(machine.innerPower>1);const result=C.resolveCast(machine,skills[2],[a,b],ctx);assert.equal(result.hits,2);assert.ok(damage.includes('physical'));assert.ok(damage.includes('magic'));
 for(const target of [a,b]){assert.deepEqual(plain(target.pendingKnockback.origin),point);assert.equal(target.pendingKnockback.meleeRange,.4);const p=C.pullPath(target.pendingKnockback.origin,target,.4,{actors:ctx.actors});assert.ok(Math.hypot(p.point.x-point.x,p.point.y-point.y)<Math.hypot(target.x-point.x,target.y-point.y));const blocked=C.pullPath(point,target,.4,{terrainFree:()=>false});assert.deepEqual(plain(blocked.point),plain(blocked.from));}
 C.attack(machine,a,skills[1],ctx);assert.ok(a.statuses.silence);
 delete a.pendingKnockback;a.baseStats.evasion=100000;assert.equal(C.attack(machine,a,skills[2],{...ctx,random:()=>.999}).hit,false);assert.equal(a.pendingKnockback,undefined);
 C.applyEffect(machine,b,{type:'pull',turns:0,chance:100},ctx);assert.deepEqual(plain(b.pendingKnockback.origin),{x:machine.x,y:machine.y});
});

test('floor 2 robots retain raw loot; only the new animals yield meat',()=>{
 const {Q}=model();for(const type of ['scrapMachine','primordialMachine']){assert.deepEqual(plain(Q.materialDrops([{type}],ID,()=>0)),[{kind:'material',id:'copper',amount:1}]);assert.deepEqual(plain(Q.materialDrops([{type}],ID,()=>.99)),[]);}
 for(const type of ['mutantHound','electricPython']){assert.ok(Q.COOKING_DROPS[type].some(d=>d.id==='meat'&&d.min===1&&d.max===2));assert.deepEqual(plain(Q.materialDrops([{type}],ID,()=>0)),[{kind:'material',id:'fine-hide',amount:1},{kind:'material',id:'meat',amount:1}]);assert.deepEqual(plain(Q.materialDrops([{type}],ID,()=>.99)),[{kind:'material',id:'fine-hide',amount:3},{kind:'material',id:'meat',amount:2}]);assert.deepEqual(plain(Q.materialDrops([{type}],'veyrath',()=>0)),[]);}
});

test('all four creatures have square portraits and skill art, dedicated VFX and all authored animation clips',()=>{
 const m=model(),{N,F,Art,R,V,A}=m,files=runtimeFiles(),names=new Set(Object.values(R.CLASSES).flatMap(c=>c.skills.map(s=>s.name)));
 for(const type of TYPES){const a=actor(m,type),def=F.forUnit(a),kit=N.kit(a),sheet=type==='electricPython'?'cave-venomCobra':'factory-depths-'+type;
  assert.equal(def.sheet,sheet);assert.equal(Art.ATLAS[sheet].rects.length,36);assert.ok(files.includes('assets/actor-'+sheet+'.webp'));assert.match(Art.combatPortrait(a),/factory-depths-portraits/);assert.match(Art.combatPortrait(a),/xMidYMid slice/);assert.equal(kit.length,4);
  for(const skill of kit){assert.ok(!names.has(skill.name),skill.name);assert.match(R.skillIconHTML(skill),/art-factory-depths/);a.fxCast={skillId:skill.id,start:1000,release:300,flight:300,duration:900};const poses=new Set();for(let t=1000;t<1900;t+=10){const p=F.sample(a,t);assert.equal(p.row,def.clip.skills[skill.id]);poses.add(p.pose);}assert.equal(poses.size,6);assert.ok(V.describe(skill,a).monsterAction);assert.ok(V.describe(skill,a).style);}
  delete a.fxCast;const idle=new Set(),walk=new Set();for(let i=0;i<60;i++){idle.add(F.sample(a,i*200).frame);a.walk=1;a.fxStride=i/30;walk.add(F.sample(a,i*110).frame);a.walk=0;}assert.equal(idle.size,6);assert.equal(walk.size,6);
 }
 assert.ok(!files.includes('assets/actor-factory-depths-electricPython.webp'));
 for(const n of [0,.99]){const layout=A.get(A.chooseForZone(ID,()=>n));assert.equal(layout.factoryDepths,true);assert.equal(A.blocksPoint(layout.obstacles,{x:3,y:6},.4),false);}
 const html=readFileSync(new URL('../dist/ROTE.html',import.meta.url),'utf8');assert.match(html,/world-texture-factory-depths-interior/);
});

for(const standalone of [false,true])test(`travel between factory floors, saved state and real AI work in ${standalone?'packaged':'module'} runtime`,async()=>{
 const h=setup({create:false,battle:false,standalone,saved:{version:10,name:'QA',classId:'Wizard',level:55,relz:1000,opening:{completed:true},world:{zoneId:'abandoned-factory',positions:{'abandoned-factory':{x:48.1,y:5}}}}});try{
  h.$('#continue-character').click();const G=h.window.RemnantGame;G.exploration.interact('portal-factory-depths');for(let i=0;i<500&&G.exploration.currentZone!==ID;i++)G.exploration.step(.1);assert.equal(G.exploration.currentZone,ID);assert.equal(G.exploration.zone.resources.length,0);
  h.rules.CLASSES.Wizard.base.health=1e7;h.rules.CLASSES.Wizard.base.agility=100000;
  const casts=[],V=h.window.RemnantVFX,entry=V.entry;V.entry=(def,source,target,phase,...rest)=>{if(TYPES.includes(source.foeType)&&phase==='cast')casts.push(source.foeType);return entry(def,source,target,phase,...rest);};
  for(const type of TYPES){const e=G.exploration.zone.encounters.find(e=>e.members[0].type===type);G.launchEncounter({...e,zoneId:ID});await h.ready();assert.equal(G.arena.factoryDepths,true);h.$('[data-initiative-unit="guard"]').click();assert.match(h.$('#target-panel').innerHTML,/icons-factory-depths/);h.$('#end-turn').click();await h.ready();assert.ok(casts.includes(type),type);h.$('#leave-battle').click();}
  G.exploration.interact('portal-depths-factory');for(let i=0;i<1000&&G.exploration.currentZone===ID;i++)G.exploration.step(.12);assert.equal(G.exploration.currentZone,'abandoned-factory');assert.equal(G.exploration.zone.resources.length,0);
 }finally{h.window.close();}
});
