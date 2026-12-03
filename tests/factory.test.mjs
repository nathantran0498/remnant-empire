import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {model,plain} from './model.mjs';
import {setup} from './helpers.mjs';
import {runtimeFiles} from '../scripts/runtime-assets.mjs';
const ID='abandoned-factory',types=['hydraulicMachine','madMachine','arcaneMachine'];
const actor=(m,type,level=46)=>m.C.makeActor(m.W.enemyStats({type,level},0,2),{id:type,team:'enemy',x:3,y:3});

test('factory has reciprocal Lv43 entrance, connected rooms and repeatable reachable encounters across all local levels',()=>{
 const {W}=model(),portal=W.PORTALS.veyrath.find(p=>p.destination===ID);assert.deepEqual([portal.x,portal.y],[57.5,10.3]);assert.equal(W.zoneAccess({level:42},ID).allowed,false);assert.equal(W.zoneAccess({level:43},ID).allowed,true);
 for(const seed of [0,1,12,43,999]){const z=W.generateZone(ID,seed);assert.deepEqual([z.width,z.height],[54,30]);assert.equal(z.encounters.length,15);assert.equal(z.rooms.length,6);assert.ok(z.obstacles.every(o=>o.baked));assert.equal(z.props.length,0);assert.ok(z.floorAreas.length>10);assert.equal(W.walkable(z,{x:25,y:12.4}),false);assert.equal(W.walkable(z,{x:26,y:29.3}),false);assert.equal(z.portals[0].arrivalPortalId,portal.id);assert.equal(portal.arrivalPortalId,z.portals[0].id);assert.ok(W.walkable(W.generateZone('veyrath',seed),portal));
  for(const p of [z.spawn,...z.encounters,...z.resources,...z.portals]){assert.ok(W.walkable(z,p),p.id);assert.ok(W.pathTo(z,z.spawn,p),p.id);}
  for(const type of types){const levels=z.encounters.flatMap(e=>e.members.filter(m=>m.type===type).map(m=>m.level));assert.equal(Math.min(...levels),W.FOES[type].minLevel);assert.equal(Math.max(...levels),W.FOES[type].maxLevel);}
  assert.ok(z.resources.every(r=>['stone','copper'].includes(r.type)));assert.ok(z.resources.filter(r=>r.type==='copper').length>=4);
  for(const room of z.rooms)assert.ok(W.pathTo(z,z.spawn,{x:room.x,y:room.y}));
 }
 assert.deepEqual(plain(W.generateZone(ID,43)),plain(W.generateZone(ID,43)));assert.notDeepEqual(plain(W.generateZone(ID,43).encounters),plain(W.generateZone(ID,44).encounters));
 const state=W.normalize({zoneId:ID});W.regenerate(state,ID,()=>.63);const restored=W.normalize(plain(state));assert.equal(restored.zoneId,ID);assert.equal(restored.seeds[ID],state.seeds[ID]);
});

test('each defeated machine independently rolls one of two raw materials, and loot reaches the inventory',()=>{
 const {Q,P,W}=model(),sequence=values=>()=>values.shift()??.99;
 for(const type of types){
  for(const [rolls,id,amount]of [[[0,0,0],'copper',1],[[.49,.99,.99],'water-spirit',2],[[0,0,.99],'copper',2],[[0,.99,0],'water-spirit',1]]){
   const loot=Q.materialDrops([{type}],ID,sequence([...rolls]));assert.deepEqual(plain(loot),[{kind:'material',id,amount}]);
  }
  assert.deepEqual(plain(Q.materialDrops([{type}],ID,()=>.5)),[]);
  assert.deepEqual(plain(Q.materialDrops([{type}],'veyrath',()=>0)),[]);
 }
 const loot=Q.materialDrops(types.map(type=>({type})),ID,sequence([0,0,.99, .9, .1,.99,0]));
 assert.deepEqual(plain(loot),[{kind:'material',id:'copper',amount:2},{kind:'material',id:'water-spirit',amount:1}]);
 const p=P.normalizeProgress({version:10,name:'Loot',classId:'Fighter',level:46});p.world=W.normalize({zoneId:ID});Q.grantLoot(p,loot);
 const reloaded=W.normalize(plain(p.world));assert.equal(reloaded.materials.copper,2);assert.equal(reloaded.materials['water-spirit'],1);
 const entries=Q.inventoryEntries(p);for(const id of ['copper','water-spirit'])assert.ok(entries.some(e=>e.key==='material:'+id&&e.count===reloaded.materials[id]));
});

test('factory kits have genuine piercing, missing-health damage, energy theft, allied ward and resisted debuffs',()=>{
 const m=model(),{N,C,R,E}=m,water=actor(m,types[0]),fist=actor(m,types[1]),magic=actor(m,types[2]),target=C.makeActor({...R.statsFor('Fighter',46),health:2000,evasion:0},{id:'hero',team:'hero',x:4,y:3}),ctx={actors:[water,fist,magic,target],random:()=>0,emit(){}};
 assert.ok(water.critChance>fist.critChance);assert.ok(water.accuracy<fist.accuracy);
 const w=N.kit(water),p=N.kit(fist),s=N.kit(magic);assert.equal(w[1].ignoreArmor,.22);assert.equal(w[2].status.type,'offBalance');assert.equal(p[1].status.type,'knockback');assert.equal(p[2].radius,1.8);assert.equal(p[3].status.type,'stun');assert.equal(s[1].status.type,'electricShock');
 const full=C.previewAttack(fist,target,p[0],ctx);target.hp=1000;const injured=C.previewAttack(fist,target,p[0],ctx);assert.ok(injured.min>full.min);const prepared=N.prepareAttack(fist,target,p[0],ctx);assert.equal(prepared.physical.min.base,25);
 magic.mana=magic.maxMana-5;target.mana=1.5;const stock=magic.mana;C.attack(magic,target,s[2],ctx);assert.equal(target.mana,0);assert.equal(magic.mana,stock+1.5);
 target.mana=10;magic.mana=magic.maxMana;C.attack(magic,target,s[2],ctx);assert.equal(target.mana,10);
 ctx.random=()=>.999;magic.mana=0;target.baseStats.evasion=10000;assert.equal(C.attack(magic,target,s[2],ctx).hit,false);assert.equal(target.mana,10);assert.equal(magic.mana,0);
 ctx.random=()=>0;const resist=R.effectiveStat(water,'magicResist');C.resolveCast(magic,s[3],[],ctx,water);assert.ok(water.buffs.factoryWard);assert.equal(R.effectiveStat(water,'magicResist'),resist*1.25);
 assert.equal(C.applyEffect(target,water,{type:'stun',turns:1,chance:100}, {...ctx,random:()=>.7}),false);assert.equal(C.applyEffect(target,water,{type:'stun',turns:1,chance:100},ctx),true);
 assert.match(E.describe(water.buffs.factoryWard),/Kháng phép/);assert.match(E.details(water.buffs.factoryWard),/35%/);
});

test('all factory skills use square original art, 108 authored poses and dedicated combat visuals',()=>{
 const m=model(),{F,N,R,Art,V,A}=m,files=runtimeFiles(),classNames=new Set(Object.values(R.CLASSES).flatMap(c=>c.skills.map(s=>s.name)));
 for(const type of types){const a=actor(m,type),def=F.forUnit(a),kit=N.kit(a);assert.equal(def.sheet,'factory-'+type);assert.equal(Art.ATLAS[def.sheet].rects.length,36);assert.ok(files.includes(`assets/actor-factory-${type}.webp`));assert.equal(kit.length,4);assert.match(Art.combatPortrait(a),/factory-portraits/);assert.match(Art.combatPortrait(a),/xMidYMid slice/);
  for(const skill of kit){assert.ok(!classNames.has(skill.name));assert.match(R.skillIconHTML(skill),/art-factory/);const row=def.clip.skills[skill.id],poses=new Set();a.fxCast={skillId:skill.id,start:1000,release:300,flight:300,duration:900};for(let t=1000;t<1900;t+=10){const sample=F.sample(a,t);assert.equal(sample.row,row);poses.add(sample.pose);}assert.equal(poses.size,6);assert.ok(V.describe(skill,a).style);assert.ok(V.describe(skill,a).monsterAction);}
  delete a.fxCast;const walking=new Set(),idle=new Set();for(let i=0;i<60;i++){idle.add(F.sample(a,i*200).frame);a.walk=1;a.fxStride=i/30;walking.add(F.sample(a,i*110).frame);a.walk=0;}assert.equal(idle.size,6);assert.equal(walking.size,6);
  const file=readFileSync(new URL(`../dist/assets/actor-factory-${type}.webp`,import.meta.url));assert.ok(file[20]&16);assert.equal(file.readUIntLE(24,3)+1,960);
 }
 for(const x of [0,.99]){const arena=A.get(A.chooseForZone(ID,()=>x));assert.equal(arena.theme,'factory');for(const p of [{x:3,y:6},{x:17,y:6}])assert.equal(A.blocksPoint(arena.obstacles,p,.4),false);}
});

for(const standalone of [false,true])test(`factory portal travel, minimap, cache and combat execute in ${standalone?'packaged':'module'} runtime`,async()=>{
 const h=setup({create:false,battle:false,standalone,saved:{version:10,name:'Astra',classId:'Wizard',level:46,relz:1000,opening:{completed:true},world:{zoneId:'veyrath',positions:{veyrath:{x:57.5,y:10.3}}}}});try{
  h.$('#continue-character').click();const G=h.window.RemnantGame,W=h.window.RemnantWorld;assert.equal(G.exploration.currentZone,'veyrath');G.exploration.interact('portal-veyrath-factory');for(let i=0;i<500&&G.exploration.currentZone!==ID;i++)G.exploration.step(.1);assert.equal(G.exploration.currentZone,ID);
  h.rules.CLASSES.Wizard.base.health=1e7;h.rules.CLASSES.Wizard.base.agility=100000;
  const group=G.exploration.zone.encounters.find(e=>e.members[0].type==='arcaneMachine');G.launchEncounter({...group,zoneId:ID});await h.ready();assert.equal(G.arena.theme,'factory');h.$('[data-initiative-unit="guard"]').click();assert.match(h.$('#target-panel').innerHTML,/icons-factory/);h.$('#end-turn').click();await h.ready();assert.equal(h.$('#battle-view').hidden,false);
  h.$('#leave-battle').click();G.exploration.interact('portal-factory-veyrath');for(let i=0;i<1000&&G.exploration.currentZone===ID;i++)G.exploration.step(.12);assert.equal(G.exploration.currentZone,'veyrath');assert.ok(W.walkable(G.exploration.zone,G.exploration.position));
 }finally{h.window.close();}
});
