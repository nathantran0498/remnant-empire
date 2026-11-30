import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
import {setup,until} from './helpers.mjs';
const progress=h=>JSON.parse(h.window.localStorage.getItem('remnant-character-v4'));

test('enemy role curves scale through Lv30 without overwhelming hit rates or ordinary one-shots',()=>{
 const {R,W,C,N}=model();for(const level of [1,5,15,30])for(const type of ['wolf','bandit','archer','shaman']){
  const stats=W.enemyStats({type,level}),actor=C.makeActor(stats);actor.kit=N.kit(actor);assert.equal(stats.level,level);assert.ok(stats.health>0&&stats.internalEnergy>0);if(level>1)assert.ok(stats.health>W.enemyStats({type,level:level-1}).health);
  for(const cls of Object.keys(R.CLASSES)){const hero=C.makeActor(R.statsFor(cls,level)),chance=R.hitChance(actor,hero);assert.ok(chance>=.3&&chance<=.85,`${type} Lv${level} vs ${cls}: ${chance}`);for(const skill of actor.kit.filter(s=>R.damageTypeOf(s))){const burst=C.previewAttack(actor,hero,skill).max;assert.ok(burst<hero.maxhp*.4,`${type} ${skill.name} Lv${level} cannot delete ${cls} in one ordinary hit`);}}
 }
 const solo=W.enemyStats({type:'bandit',level:5}),pack=W.enemyStats({type:'bandit',level:5},0,3);assert.ok(pack.health<solo.health);assert.ok(pack.damageScale<solo.damageScale);assert.equal(W.enemyStats({type:'alpha',level:5},0,3).damageScale,1);
});
test('ordinary Irrawa packs ease solo Lv1 and increase pressure at every level through Lv5',()=>{
 const {R,W,C,N}=model(),types=['wolf','bandit','archer','shaman'];
 const growth=['health','damage','armor','magicResist','accuracy','evasion','internalEnergy','agility','critChance'];
 for(const type of types){
  const starter=W.FOES[type];
  const fresh=W.enemyStats({type,level:1},0,3);
  assert.ok(fresh.health<=starter.health*.45,type);
  assert.ok(fresh.damage<starter.strength&&fresh.accuracy<starter.accuracy&&fresh.evasion<starter.evasion,type);
  for(let level=1;level<=5;level++){
   const member={type,level},solo=W.enemyStats(member,0,1),pair=W.enemyStats(member,0,2),pack=W.enemyStats(member,0,3);
   assert.ok(solo.health>pair.health&&pair.health>pack.health,type);
   assert.ok(solo.damageScale>pair.damageScale&&pair.damageScale>pack.damageScale,type);
   assert.equal(pack.hp,pack.health);
   assert.equal(pack[pack.damageType==='magic'?'innerPower':'strength'],pack.damage);
   if(level>1){
    const previous=W.enemyStats({type,level:level-1},0,3);
    for(const key of growth)assert.ok(pack[key]>previous[key],type+' Lv'+level+' '+key);
    assert.ok(pack.energy>=previous.energy,type);
   }
   const foe=C.makeActor(pack),kit=N.kit(foe);
   assert.ok(kit.every(skill=>skill.cost<=foe.maxMana),type);
   for(const classId of Object.keys(R.CLASSES)){
    const hero=C.makeActor(R.statsFor(classId,level));
    const maxBurst=Math.max(...kit.filter(skill=>R.damageTypeOf(skill)).map(skill=>C.previewAttack(foe,hero,skill).max));
    assert.ok(maxBurst<=hero.maxhp*(level===1 ? .12 : .22),type+' Lv'+level+' vs '+classId+' burst '+maxBurst);
   }
  }
 }
 assert.deepEqual(Array.from({length:5},(_,i)=>W.enemyStats({type:'wolf',level:i+1},0,3).health),[13,18,22,28,34]);
});
test('later normal encounters increase their pressure within each species and across regional milestones',()=>{
 const {W}=model();
 const native=[
  ['bat',6,11],['crocodile',6,11],['lumberjack',7,11],['darktree',7,11],
  ['bird',12,18],['poisonSoldier',12,18],['darkSorcerer',13,18],
  ['frontierThief',19,22],['frontierInfantry',20,24],['frontierArcher',19,21],['leopard',22,25],
  ['flowerchomper',26,29],['silverlion',28,30],['monkey',30,32],['bandit',33,60]
 ];
 for(const [type,min,max]of native){
  let previous;
  for(let level=min;level<=max;level++){
   const member={type,level};
   const [single,pair,triple]=[1,2,3].map(count=>W.enemyStats(member,0,count));
   assert.ok(single.health>pair.health&&pair.health>triple.health,type);
   assert.ok(single.health<2*pair.health&&2*pair.health<3*triple.health,type);
   assert.ok(triple.damageScale<pair.damageScale&&pair.damageScale<single.damageScale,type);
   assert.ok(2*pair.damageScale<3*triple.damageScale,type);
   assert.equal(triple.damage,single.damage);
   if(previous){
    for(const key of ['health','damage','armor','magicResist','accuracy','evasion','damageScale']){
     assert.ok(triple[key]>=previous[key],type+' Lv'+level+' '+key);
    }
    assert.ok(triple.health>previous.health&&triple.damage>previous.damage,type+' Lv'+level);
   }
   previous=triple;
  }
 }
 const tierSamples=[
  ['crocodile',10,80,29.23,20.86,14.49],['crocodile',11,90,33.69,23.71,17.39],
  ['frontierInfantry',20,189,64.25,52.87,44.17],['frontierInfantry',21,207,69.66,57.52,48.75],
  ['monkey',30,305,121.54,86.88,93.71],['monkey',31,337,126.84,94.49,101.88],
  ['bandit',60,1394,325.19,270.77,237.27],
 ];
 for(const [type,level,...expected] of tierSamples){
  const {health,damage,armor,magicResist}=W.enemyStats({type,level},0,3);
  assert.deepEqual([health,damage,armor,magicResist],expected,type+' Lv'+level);
 }
 const milestones=[['wolf',5],['crocodile',10],['poisonSoldier',17],['frontierInfantry',24],['silverlion',30],['bandit',60]];
 let previous;
 for(const [type,level]of milestones){
  const foe=W.enemyStats({type,level},0,3);
  const pressure=foe.damage*foe.damageScale;
  if(previous)assert.ok(foe.health>previous.health&&pressure>previous.pressure,type);
  previous={health:foe.health,pressure};
 }
});
test('NPC skills match short melee and player-scale ranged distances and retain real action, mana and cooldown costs',()=>{
 const {W,C,N,R}=model();for(const level of [1,5,30])for(const type of ['wolf','bandit','archer','shaman','alpha']){const stats=W.enemyStats({type,level}),a=C.makeActor(stats),kit=N.kit(a);assert.equal(kit.length,4);assert.equal(kit[0].range,stats.range);for(const skill of kit){assert.ok(skill.cost<=stats.energy);assert.ok(['action','bonus'].includes(skill.type));if(skill.type==='action'){assert.ok(skill.range>0&&skill.range<=5);if(['wolf','bandit'].includes(type))assert.equal(skill.range,1.5);}assert.ok(R.skillBodyHTML(skill,a).length>0||skill.id==='attack');}}
});
test('miniboss always spawns, stays reachable and keeps its fixed location through reloads',()=>{
 const {W}=model();let spawned=0;for(let seed=1;seed<=1000;seed++){const z=W.generateZone('irrowa',seed),bosses=z.encounters.filter(e=>e.miniboss);assert.equal(bosses.length,1);assert.equal(z.encounters.filter(e=>!e.miniboss).length,W.ENCOUNTER_COUNTS.irrowa-1);if(bosses.length){spawned++;const boss=bosses[0];assert.equal(boss.members.length,3);assert.deepEqual(Array.from(boss.members,m=>m.type),['alpha','wolf','wolf']);assert.ok(boss.members.every(m=>m.level===5));assert.equal(boss.reward,102);if(seed<=60){assert.ok(W.walkable(z,boss));assert.ok(W.approach(z,z.spawn,boss));}assert.deepEqual(plain(W.getZone(W.normalize({zoneId:'irrowa',seeds:{irrowa:seed}}))),plain(z));}}
 assert.equal(spawned,1000);assert.equal(W.ZONES.solgaard.encounters.length,0);
});
test('Lv5 miniboss XP is exactly 2.25 times normal and its rank blocks Rogue execution',()=>{
 const {W,R,C}=model(),stats=W.enemyStats({type:'alpha',level:5}),boss=C.makeActor(stats,{id:'boss',x:1,y:0}),a=C.makeActor(R.statsFor('Rogue',5),{id:'hero',x:0,y:0}),ctx={actors:[a,boss],random:()=>.5};assert.equal(W.enemyXP({type:'alpha',level:5}),54);assert.equal(W.enemyXP({type:'alpha',level:5}),R.xpForMonster(5)*2.25);assert.equal(stats.rank,'miniboss');boss.hp=10;C.attack(a,boss,{damageType:'physical',physical:{min:{base:1},max:{base:1}},executeThreshold:.9},ctx);assert.equal(boss.hp,9);
});
test('miniboss equipment uses50/30/15/5 odds, nearest level and all classes',()=>{
 const {Q,P,W}=model(),members=W.MINIBOSS.members;for(const [roll,expected]of [[0,'Uncommon'],[.499999,'Uncommon'],[.5,'Rare'],[.799999,'Rare'],[.8,'Epic'],[.949999,'Epic'],[.95,'Legendary'],[.999999,'Legendary']]){const rolls=[0,roll,.5,roll,.5],drops=Q.minibossDrops(members,()=>rolls.shift());assert.equal(drops.length,2);for(const d of drops){const item=P.standardItems().find(i=>i.id===d.id);assert.equal(item.rarity,expected);assert.equal(item.requiredLevel,5);}}
 const pool=Q.equipmentDropPool(5,'Uncommon'),classes=new Set();for(let i=0;i<pool.length;i++){const rolls=[0,0,(i+.1)/pool.length,0,0],drop=Q.minibossDrops(members,()=>rolls.shift())[0],item=P.standardItems().find(s=>s.id===drop.id);for(const c of item.classes)classes.add(c);}assert.equal(classes.size,6);assert.equal(Q.minibossDrops([{type:'wolf',level:5}],()=>0).length,0);
});
async function openBoss(h){h.$('#continue-character').click();h.window.RemnantGame.navigate('exploration');const w=h.window.RemnantGame.exploration;assert.ok(w.zone.encounters.some(e=>e.id==='alpha-5'));w.interact('alpha-5');for(let i=0;i<35;i++)w.step(1);assert.equal(h.$('#world-modal').hidden,false);assert.match(h.$('#world-modal-content').textContent,/MINIBOSS.*Vargan/);assert.match(h.$('#world-modal-content').textContent,/102 XP/);assert.match(h.$('#world-modal-content').textContent,/2–4 trang bị/);assert.equal(h.window.document.querySelectorAll('.encounter-members>div').length,3);assert.match(h.$('.encounter-members').textContent,/300 Máu/);assert.equal((h.$('.encounter-members').textContent.match(/60 Máu/g)||[]).length,2);h.$('#world-fight').click();}
const bossSave={version:10,inventoryVersion:1,name:'Astra',classId:'Wizard',level:5,xp:0,relz:100,ranks:{},gearCounts:{},world:{zoneId:'irrowa',seeds:{irrowa:2}}};
test('the miniboss and both escorts must die to award102 XP and multiple saved drops; reload cannot claim them again',async()=>{
 const h=setup({create:false,battle:false,saved:bossSave});let saved;try{h.rules.CLASSES.Wizard.basic={range:20,overWalls:true,damageType:'magic',magic:{min:{base:10000},max:{base:10000}}};h.rules.CLASSES.Wizard.base.health=10000;h.rules.CLASSES.Wizard.base.accuracy=10000;await openBoss(h);await h.ready();assert.equal(h.window.document.querySelectorAll('#turns .turn-token').length,4);await h.act('attack','guard');assert.equal(h.$('#result').hidden,true);assert.equal(progress(h).xp,0);assert.equal(progress(h).relz,100);assert.equal(Object.keys(progress(h).gearCounts).length,0);h.$('#end-turn').click();await h.ready();await h.act('attack','archer');assert.equal(h.$('#result').hidden,true);h.$('#end-turn').click();await h.ready();await h.act('attack','mage');await until(()=>!h.$('#result').hidden);saved=progress(h);assert.equal(saved.xp,102);assert.equal(saved.relz,151);assert.equal(Object.values(saved.gearCounts).reduce((a,b)=>a+b,0),3);assert.equal(h.$('#result-loot').hidden,false);assert.equal(h.window.document.querySelectorAll('.battle-loot-item[data-loot-kind="equipment"]').length,3);assert.equal(saved.world.materials.hide,4);const card=h.$('.battle-loot-item[data-loot-kind="equipment"]');card.dispatchEvent(new h.window.MouseEvent('mouseover',{bubbles:true}));assert.match(h.$('#game-tooltip-content').textContent,/Rare/);assert.ok(saved.world.minibossRespawnAt.irrowa>h.window.Date.now());h.window.RemnantGame.launchEncounter({id:'alpha-5',zoneId:'irrowa'});assert.deepEqual(progress(h),saved);h.$('#next-battle').click();assert.equal(h.$('[data-world-entity="alpha-5"]'),null);}finally{h.dom.window.close();}
 const next=setup({create:false,battle:false,saved});try{next.$('#continue-character').click();next.window.RemnantGame.navigate('exploration');assert.equal(next.$('[data-world-entity="alpha-5"]'),null);assert.equal(Object.values(progress(next).gearCounts).reduce((a,b)=>a+b,0),3);}finally{next.dom.window.close();}
});
test('losing to the miniboss does not grant XP, money or equipment',async()=>{
 const h=setup({create:false,battle:false,saved:bossSave});try{h.rules.CLASSES.Wizard.base.health=1;h.rules.CLASSES.Wizard.growth.health=0;h.window.RemnantWorld.FOES.alpha.move=20;h.window.Math.random=()=>0;await openBoss(h);await until(()=>!h.$('#result').hidden);assert.match(h.$('#result-title').textContent,/gục ngã/);assert.equal(progress(h).xp,0);assert.equal(progress(h).relz,100);assert.equal(Object.keys(progress(h).gearCounts).length,0);assert.equal(h.$('#result-loot').hidden,true);assert.equal(progress(h).world.defeated.includes('alpha-5'),false);}finally{h.dom.window.close();}
});


test('Vargan uses the authored Lv5 balance table, with two full-strength escorts and safe spawns',()=>{
 const {W,A}=model(),wolf={level:5,health:60,strength:18.4,armor:10.6,magicResist:8.2,accuracy:22.6,evasion:13.8,energy:33,internalEnergy:3,agility:13.2,speed:6,range:1.5,damageScale:1},boss=W.enemyStats(W.MINIBOSS.members[0],0,3);assert.equal(boss.health,300);assert.equal(boss.strength,42);assert.equal(boss.armor,32);assert.equal(boss.magicResist,20);assert.equal(boss.accuracy,25);assert.equal(boss.critChance,12.5);assert.equal(boss.speed,6.5);assert.equal(boss.range,1.5);assert.equal(boss.damageScale,1);
 const stats=W.MINIBOSS.members.map((m,i)=>W.enemyStats(m,i,3));for(const escort of stats.slice(1)){for(const key of ['level','health','strength','armor','magicResist','accuracy','evasion','energy','internalEnergy','agility','speed','range','damageScale'])assert.equal(escort[key],wolf[key]);assert.notEqual(escort.rank,'miniboss');}
 for(const layout of Object.values(A.LAYOUTS))for(let i=0;i<stats.length;i++){assert.ok(W.walkable(layout,stats[i]),layout.id+' spawn '+i);for(let j=0;j<i;j++)assert.ok(Math.hypot(stats[i].x-stats[j].x,stats[i].y-stats[j].y)>1);}
});


test('standalone preview and arena load the same Lv5 miniboss and two escorts',async()=>{
 const h=setup({create:false,battle:false,standalone:true,saved:bossSave});try{h.rules.CLASSES.Wizard.base.health=10000;await openBoss(h);await h.ready();assert.equal(h.window.document.querySelectorAll('#turns .turn-token').length,4);assert.match(h.$('[data-unit="guard"]').getAttribute('aria-label'),/300 trên 300 HP/);for(const id of ['archer','mage'])assert.match(h.$(`[data-unit="${id}"]`).getAttribute('aria-label'),/60 trên 60 HP/);h.$('#leave-battle').click();assert.equal(progress(h).xp,0);assert.equal(Object.keys(progress(h).gearCounts).length,0);}finally{h.dom.window.close();}
});


test('miniboss quantity covers2–4 boundaries and each rarity is rolled independently',()=>{
 const {Q,P,W}=model(),members=W.MINIBOSS.members;for(const [roll,count]of [[0,2],[1/3-1e-9,2],[1/3,3],[2/3-1e-9,3],[2/3,4],[.999999,4]]){let calls=0;const drops=Q.minibossDrops(members,()=>{calls++;return roll;});assert.equal(drops.length,count);assert.equal(drops.reduce((sum,d)=>sum+d.amount,0),count);assert.equal(calls,1+2*count);}
 const rolls=[.999999,0,0,.5,0,.8,0,.95,0],drops=Q.minibossDrops(members,()=>rolls.shift());assert.deepEqual(Array.from(drops,d=>P.standardItems().find(i=>i.id===d.id).rarity),['Uncommon','Rare','Epic','Legendary']);assert.equal(rolls.length,0);assert.equal(Q.minibossDrops(members.slice(1),()=>{assert.fail('boss-only helper skips escorts');}).length,0);
});
