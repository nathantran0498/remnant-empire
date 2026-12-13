import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
import {setup} from './helpers.mjs';

test('Bách Thú Cốc is a Lv35 map with reachable parties, resources and a fixed Lv35 miniboss',()=>{
 const {W,A}=model(),id=W.VALE_ID,hub=W.ZONES.arragona;
 const entrance=hub.portals.find(p=>p.destination===id);
 assert.deepEqual([entrance.x,entrance.y],[3.3,33]);
 assert.ok(W.approach(hub,hub.spawn,entrance));
 assert.equal(W.zoneAccess({level:34},id).allowed,false);
 assert.equal(W.zoneAccess({level:35},id).allowed,true);
 for(const seed of [0,1,42,123456]){
  const zone=W.generateZone(id,seed);
  assert.deepEqual([zone.minLevel,zone.maxLevel],[35,40]);
  assert.equal(zone.portals[0].arrivalPortalId,entrance.id);
  assert.equal(zone.encounters.length,17);
  assert.ok(zone.obstacles.some(o=>o.type==='mountainWall'));
  for(const entity of [...zone.encounters,...zone.resources]){
   assert.ok(W.walkable(zone,entity),entity.id);
   assert.ok(W.approach(zone,zone.spawn,entity),entity.id);
  }
  for(const [type,min,max]of [['shadowLeopard',35,38],['blackWolf',37,40],['mutantCrab',36,39],['stormRaptor',39,40]]){
   const packs=zone.encounters.filter(group=>group.members[0].type===type);
   assert.equal(packs.length,4);
   const levels=packs.flatMap(pack=>pack.members.map(m=>m.level));
   assert.equal(Math.min(...levels),min);
   assert.equal(Math.max(...levels),max);
  }
  const boss=zone.encounters.find(group=>group.miniboss);
  assert.deepEqual(plain(boss.members),[{type:'greatScorpion',level:35},{type:'littleScorpion',level:35},{type:'littleScorpion',level:35}]);
  assert.deepEqual([boss.x,boss.y],[42,13.4]);
  assert.ok(zone.resources.filter(r=>r.type==='sandal').length>=19);
  assert.ok(zone.resources.filter(r=>r.type==='copper').length<=5);
 }
 const state=W.normalize({zoneId:id}),time=2000000;
 assert.equal(W.defeatMiniboss(state,id,time),true);
 const boss=W.VALE_MINIBOSS,saved=W.normalize(plain(state));
 assert.equal(W.encounterAvailable(saved,id,boss,time+599999),false);
 assert.equal(W.encounterAvailable(saved,id,boss,time+600000),true);
 assert.deepEqual([A.chooseForZone(id,()=>0),A.chooseForZone(id,()=>.99)],plain(A.VALE_IDS));
});

test('enemy skills and their displayed effects have no class skill name collisions',()=>{
 const {R,P,W,N,E}=model(),normalize=s=>s.normalize('NFD').replace(/\p{M}/gu,'').trim().toLowerCase();
 const classNames=new Set(Object.keys(R.CLASSES).flatMap(classId=>P.nodesFor(classId).map(node=>normalize(node.name))));
 for(const [type,foe]of Object.entries(W.FOES)){
  for(const skill of N.kit(W.enemyStats({type,level:foe.bossLevel||foe.minLevel||30}))){
   assert.equal(classNames.has(normalize(skill.name)),false,skill.name);
   for(const spec of [skill.status,...(skill.statuses||[]),...(skill.buffs||[])].filter(Boolean)){
    const {name}=E.resolve(spec);
    assert.equal(classNames.has(normalize(name)),false,`${skill.id}: ${name}`);
   }
  }
 }
});

test('the six new kits use their authored art and reproduce leap, slow, drain, bleeding, shock, shields and knockback',()=>{
 const {C,W,N,V,R,Art}=model(),participants=[];
 const spawn=(type,level,x,y)=>{const stats=W.enemyStats({type,level});return C.makeActor(stats,{...stats,id:type,team:'enemy',x,y});};
 const hero=C.makeActor({...R.statsFor('Fighter',35),health:1800,evasion:0},{id:'hero',team:'hero',x:1.4,y:0});
 const ally=C.makeActor({...R.statsFor('Paladin',35),health:1800,evasion:0},{id:'ally',team:'hero',x:1.9,y:.4});
 const flank=C.makeActor(R.statsFor('Fighter',35),{id:'flank',team:'hero',x:-1,y:0});
 const ctx={actors:participants,random:()=>0,emit(){},log(){}};
 participants.push(hero,ally,flank);
 const artSlots=new Set(),spawned={};
 for(const [type,level,sheet]of [
  ['shadowLeopard',35,'frontier'],['blackWolf',37,'wildlife'],['mutantCrab',36,'beastvale'],
  ['stormRaptor',39,'beastvale'],['greatScorpion',35,'beastvale'],['littleScorpion',35,'arachnids']
 ]){
  const a=spawn(type,level,0,0),kit=N.kit(a);
  spawned[type]={a,kit};participants.push(a);
  assert.equal(Art.identity(a).sheet,sheet);
  const portrait=Art.html(a);
  assert.match(portrait,/actor-portrait/);
  if(sheet==='beastvale'){
   assert.match(portrait,/data-actor-sheet="valeportraits"/);
   const positions={mutantCrab:0,stormRaptor:50,greatScorpion:100};
   assert.ok(portrait.includes(`background-position:${positions[type]}% 50%`));
  }
  assert.equal(kit.length,4);
  for(const skill of kit){
   assert.equal(skill.art.atlas,'beastvale');
   artSlots.add(skill.art.index);
   assert.ok(V.describe(skill,a).valeLook,skill.id);
  }
 }
 assert.equal(artSlots.size,24);
 const {a:leopard,kit:cat}=spawned.shadowLeopard;
 assert.equal(cat[1].leap,true);
 assert.equal(cat[1].teleportToTarget,true);
 C.resolveCast(leopard,cat[2],[hero],ctx);
 assert.equal(hero.statuses.slow.power,.32);
 const {a:wolf,kit:wolfKit}=spawned.blackWolf;
 wolf.hp=Math.floor(wolf.maxhp/2);
 const before=wolf.hp,result=C.resolveCast(wolf,wolfKit[1],[hero],ctx);
 assert.ok(result.hpDamage>=4);
 assert.equal(wolf.hp-before,Math.floor(result.hpDamage*.30));
 C.resolveCast(wolf,wolfKit[2],[hero],ctx);
 assert.equal(hero.statuses.bleed.turns,2);
 const {a:bird,kit:birdKit}=spawned.stormRaptor;
 assert.equal(birdKit[0].range,4);
 assert.equal(birdKit[0].damageType,'magic');
 const around=R.affected(birdKit[1],bird,hero,[hero,ally,flank]);
 assert.equal(around.length,2);
 C.resolveCast(bird,birdKit[1],around,ctx);
 assert.equal(hero.statuses.electricShock.power,.25);
 assert.equal(ally.statuses.electricShock.turns,1);

 const {a:crab,kit:crabKit}=spawned.mutantCrab;
 C.resolveCast(crab,crabKit[2],[],ctx);
 assert.ok(crab.shield>36);
 assert.equal(crab.buffs.shield.turns,2);
 const {a:boss,kit:bossKit}=spawned.greatScorpion;
 const cone=R.affected(bossKit[1],boss,hero,[hero,ally,flank]);
 assert.equal(cone.length,2);assert.ok(!cone.includes(flank));
 C.resolveCast(boss,bossKit[1],cone,ctx);
 assert.equal(hero.pendingKnockback.distance,.85);
 C.resolveCast(boss,bossKit[2],[hero],ctx);
 assert.equal(hero.pendingKnockback.distance,1.5);
 C.resolveCast(boss,bossKit[3],[],ctx);
 assert.ok(boss.shield>150);
});

test('Arragona portal reaches the valley and opens a real boss encounter with the two escorts',async()=>{
 const saved={version:10,inventoryVersion:1,classId:'Fighter',level:35,name:'Astra',opening:{completed:true,index:4},
  world:{zoneId:'arragona',positions:{arragona:{x:4.6,y:33}}}};
 const h=setup({create:false,battle:false,saved});
 try{
  h.$('#continue-character').click();
  const game=h.window.RemnantGame,w=game.exploration,id=h.window.RemnantWorld.VALE_ID;
  h.$('[data-world-entity="portal-arragona-vale"]').click();w.step(1);
  assert.equal(w.currentZone,id);
  w.interact('great-scorpion-35');
  for(let i=0;i<45&&h.$('#world-modal').hidden;i++)w.step(1);
  assert.equal(h.$('#world-modal').hidden,false);
  assert.equal(h.window.document.querySelectorAll('.encounter-member-with-skills').length,3);
  assert.equal(h.window.document.querySelectorAll('.encounter-members [data-skill-art^="beastvale"]').length,12);
  assert.match(h.$('#world-modal-content').textContent,/Đại Hạt Tinh/);
  assert.equal(h.window.document.querySelectorAll('.encounter-members .cave-portrait').length,2);
  h.$('#world-fight').click();
  await h.ready();
  assert.equal(game.arena.theme,id);
  assert.equal(h.$('#battle-view').hidden,false);
 }finally{h.dom.window.close();}
});
