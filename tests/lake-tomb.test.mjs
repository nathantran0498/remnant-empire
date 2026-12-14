import {runtimeContent,runtimeHasBytes,runtimeHasAsset} from './runtime-assets.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {model} from './model.mjs';
import {setup,until} from './helpers.mjs';

const questId='mawles-tomb-secret';
const point=(W,y)=>({x:W.tombCrossSection(y).x,y});
const saved=h=>JSON.parse(h.window.localStorage.getItem('remnant-character-v4'));
const fixture=(level=30)=>({version:10,name:'Astra',classId:'Wizard',level,inventoryVersion:1,
 opening:{completed:true,index:4},world:{zoneId:'mawles',positions:{mawles:{x:38.9,y:7.3}}}});
const walk=(w,id)=>{w.interact(id);for(let i=0;i<40;i++)w.step(1);};

test('Cổ Mộ has one winding route, six strict checkpoints and a reciprocal way out after the boss',()=>{
 const {W,R}=model(),id=W.TOMB_ID;
 const state=W.normalize({zoneId:id,seeds:{[id]:77}}),groups=W.getZone(state).encounters;
 assert.deepEqual([W.getZone(state).width,W.getZone(state).height],[20,65]);
 assert.equal(groups.length,7);
 assert.ok(groups.slice(0,6).every(g=>g.members.length===3));
 assert.notEqual(JSON.stringify(W.generateZone(id,77).encounters[0].members),JSON.stringify(W.generateZone(id,234).encounters[0].members));
 for(let i=0;i<groups.length;i++){
  const visit=W.visitZone(state),group=groups[i];
  assert.ok(W.encounterAvailable(state,id,group));
  assert.ok(W.approach(visit,visit.spawn,group),group.id);
  assert.equal(visit.portals.length,0);
  if(i<6){
   const next=groups[i+1],gate=visit.tombGate;
   assert.equal(W.encounterAvailable(state,id,next),false);
   assert.equal(W.pathTo(visit,visit.spawn,next),null);
   assert.ok(Array.from({length:37},(_,x)=>({x:x*.5+1,y:gate-.5})).every(p=>!W.walkable(visit,p)));
  }
  const scaled=W.encounterForLevel(visit,group,56);
  assert.ok(scaled.members.every(m=>m.level===56&&W.enemyStats(m).level===56));
  assert.equal(scaled.reward,3*group.members.length*R.xpForMonster(56));
  state.defeated.push(group.id);
 }
 const cleared=W.visitZone(state),exit=cleared.portals[0];
 assert.equal(exit.destination,'mawles');
 assert.ok(Math.hypot(exit.x-cleared.npcs[0].x,exit.y-cleared.npcs[0].y)<4);
 assert.ok(W.walkable(cleared,exit));
 assert.ok(W.pathTo(cleared,point(W,4.5),exit));
});

test('the boss, mummy and four regular foes retain authored roles under the decade growth curve',()=>{
 const {W}=model(),keys=['health','damage','armor','magicResist','accuracy','evasion','agility','energy','internalEnergy'];
 const read=(type,level,size)=>{
  const stats=W.enemyStats({type,level},0,size);
  assert.equal(stats.hp,stats.health);
  assert.equal(stats.resist,stats.magicResist);
  assert.equal(stats[stats.damageType==='magic'?'innerPower':'strength'],stats.damage);
  return keys.map(key=>stats[key]);
 };
 assert.deepEqual(read(W.TOMB_BOSS,30,1),[1322,109.25,75.9,75.9,63.25,26.45,28.75,109,13]);
 assert.deepEqual(read(W.TOMB_BOSS,45,1),[2165,220.57,152.03,149.96,126.96,87.57,91.43,190,74]);
 assert.deepEqual(read(W.TOMB_BOSS,60,1),[3180,355.67,251.16,247.02,213.67,171.7,177.1,295,159]);
 assert.deepEqual(read(W.TOMB_BOSS,65,1),[3587,409.81,291.87,287.04,250.24,207.4,213.33,338,195]);
 assert.deepEqual(read('tombMummy',30,1),[178,66,55,55,70.01,43.1,13,35,5]);
 assert.deepEqual(read('tombMummy',45,1),[390,143.61,139.37,133.28,132.86,98.64,67.5,106,58]);
 assert.deepEqual(read('tombMummy',65,1),[829,287.06,294.14,281.77,251.28,206.43,173.5,234,162]);
 const regular=[
  ['tombDigger',[347,120.88,88.02,74.37,77.01,47.14,19,60,8],[1192,335.35,270.77,249.33,213.19,175.64,146.2,214,133]],
  ['tombMage',[305,118.98,68.68,95.98,79.01,48.1,22,60,8],[1195,334.97,249.22,273.4,215.24,176.62,149.2,214,133]],
  ['tombBrawler',[407,111.89,93.71,83.47,76.01,46.19,20,60,8],[1196,333.2,277.11,259.46,212.51,174.68,147.2,214,133]],
  ['tombThief',[305,117.08,73.23,74.37,81.01,57.62,31,60,8],[1191,334.59,254.29,249.33,217.3,186.32,158.2,214,133]]
 ];
 for(const [type,base,cap] of regular){
  assert.deepEqual(read(type,30,3),base,type);
  assert.deepEqual(read(type,60,3),cap,type);
 }
 assert.deepEqual(read('tombDigger',45,3),[717,214.58,167.64,150.29,134.98,101.35,72.6,127,60]);
});

test('tomb loot respects the chest tiers, guarantees clear rewards, and applies the boss abilities',()=>{
 const {Q:E,W,P,N,C,R}=model(),levels=[30,45,60];
 for(const level of levels){
  const boss=E.tombBattleLoot(level,true,()=>.999);
  assert.equal(boss.filter(d=>d.kind==='gear').length,3);
  assert.ok(boss.filter(d=>d.kind==='gear').every(d=>P.standardItems().find(g=>g.id===d.id)?.rarity==='Legendary'));
  assert.equal(boss.filter(d=>d.id==='knowledge-scroll-4').length,3);
  assert.equal(boss.find(d=>d.id===W.TOMB_TOKEN).amount,10);
  assert.equal(E.tombBattleLoot(level,false,()=>0)[0].amount,1);
  for(const grade of ['silver','gold']){
   const gold=grade==='gold';
   let draws=0;
   const {drops,relz}=E.tombChestLoot(level,grade,()=>draws++<=(gold?5:4)?0:.999);
   assert.equal(relz,gold?210:65);
   const gear=drops.filter(d=>d.kind==='gear'),potions=drops.filter(d=>d.kind==='item'),scrolls=drops.filter(d=>d.kind==='scroll');
   const craft=drops.filter(d=>d.kind==='material'&&d.id!==W.TOMB_TOKEN);
   assert.equal(gear.length,gold?3:2);
   assert.ok(gear.every(d=>P.standardItems().find(g=>g.id===d.id).rarity===(gold?'Epic':'Rare')));
   assert.equal(potions.length,gold?3:2);
   assert.ok(potions.every(d=>d.id.startsWith('copper-')));
   assert.equal(scrolls.length,2);
   assert.ok(scrolls.every(d=>E.KNOWLEDGE_SCROLLS[d.id].tier===(gold?3:2)));
   assert.equal(craft.length,gold?3:0);
   assert.ok(craft.every(d=>W.MATERIALS[d.id].tier>=1&&W.MATERIALS[d.id].tier<=3));
   assert.equal(drops.find(d=>d.id===W.TOMB_TOKEN).amount,gold?4:2);
   assert.equal(E.tombChestLoot(level,grade,()=>.999).drops.length,1);
  }
 }
 const boss=C.makeActor(W.enemyStats({type:W.TOMB_BOSS,level:40}),{team:'enemy'});
 const victim=C.makeActor({...R.statsFor('Fighter',40),health:2000,evasion:1},{id:'target',x:boss.x+1.4,y:boss.y,team:'hero'});
 const [basic,pull,area,summon]=N.kit(boss),ctx={actors:[boss,victim],random:()=>.01};
 assert.equal(R.damageTypeOf(basic),'magic');
 assert.ok(R.damageRange(basic,boss,victim).min.physical>0);
 assert.match(R.skillBodyHTML(basic,boss),/sát thương vật lý.*sát thương phép/);
 C.resolveCast(boss,basic,[victim],ctx);assert.ok(victim.statuses.disease);
 assert.match(R.skillInfo(pull,boss),/35% xác suất gây Kéo Về.*Tối đa 2 m.*khi đánh trúng/);
 ctx.random=()=>.34999;
 assert.equal(C.resolveCast(boss,pull,[victim],ctx).hits,1);
 assert.equal(victim.pendingKnockback.fixedDistance,2);
 delete victim.pendingKnockback;
 ctx.random=()=>.35;
 assert.equal(C.resolveCast(boss,pull,[victim],ctx).hits,1);
 assert.equal(victim.pendingKnockback,undefined);
 victim.baseStats.evasion=1e6;
 ctx.random=()=>.01;
 assert.equal(C.resolveCast(boss,pull,[victim],ctx).hits,0);
 assert.equal(victim.pendingKnockback,undefined);
 victim.baseStats.evasion=1;
 C.resolveCast(boss,area,[victim],ctx);assert.ok(victim.statuses.stun);
 assert.equal(area.radius,2.2);
 assert.equal(summon.npcSummon,'tombMummy');
});

test('Isaac and all six tomb enemies have distinct portrait cells shared by both versions',()=>{
 const {W,Art}=model();
 const ids=['tombDigger','tombMage','tombBrawler','tombThief',W.TOMB_BOSS,'tombMummy'];
 const actorIds=ids.map(type=>W.enemyStats({type,level:30})).concat(W.ISAAC);
 const portraits=actorIds.map(actor=>Art.html(actor));
 assert.ok(portraits.every(html=>html.includes('data-actor-sheet="tomb-portraits"')));
 portraits.slice(0,6).forEach((html,i)=>{
  assert.ok(html.includes(`background-position:${i%4*100/3}% ${Math.floor(i/4)*100}%`));
 });
 for(const npc of [W.ISAAC,{...W.ISAAC,id:'isaac-tomb'}])
  assert.match(Art.html(npc),/viewBox="512 256 256 256"/);
 assert.ok(runtimeHasAsset('tomb-portraits.webp'));
});

for(const standalone of [false,true])test(`Isaac, six wins, chest, summon, boss exit and quest claim (${standalone?'offline':'web'})`,async()=>{
 const h=setup({create:false,battle:false,standalone,saved:fixture()});
 try{
  const {RemnantWorld:W,RemnantGame:G,RemnantCombat:C}=h.window;
  const w=G.exploration,begin=C.beginBattle,make=C.makeActor;
  let roster,latestMummy;
  C.beginBattle=(units,...args)=>{roster=units;return begin(units,...args);};
  C.makeActor=(...args)=>{const actor=make(...args);if(actor.foeType==='tombMummy')latestMummy=actor;return actor;};
  h.window.Math.random=()=>.13;
  h.rules.CLASSES.Wizard.base.agility=20000;
  h.rules.CLASSES.Wizard.base.health=100000;
  h.$('#continue-character').click();
  assert.ok(h.$('[data-world-entity="isaac"]'));
  walk(w,'isaac');assert.ok(h.$('.world-dialog-portrait [data-actor-sheet="tomb-portraits"]'));h.$(`[data-npc-quest="${questId}"]`).click();h.$('#quest-accept').click();h.$('#quest-back').click();
  assert.equal(h.$('#isaac-shop'),null);
  h.$('#isaac-enter').click();
  assert.equal(w.currentZone,W.TOMB_ID);
  walk(w,'isaac-tomb');h.$('#isaac-shop').click();
  assert.equal(h.$('#world-modal-content .eyebrow').textContent,'NHÀ KHẢO CỔ ISAAC');
  assert.equal(h.window.document.querySelectorAll('.shop-entry').length,6);
  const beforePurchase=saved(h);
  h.$('[data-trade="copper-energy"]').click();
  assert.equal(saved(h).consumables['copper-energy'],beforePurchase.consumables['copper-energy']+1);
  assert.equal(saved(h).relz,beforePurchase.relz-90);
  assert.equal(h.$('[data-trade="heal"]').disabled,true);
  h.$('#shop-back').click();assert.ok(h.$('#isaac-leave'));
  h.$('#isaac-shop').click();h.$('#shop-exit').click();
  assert.equal(saved(h).quests.tracked.side,questId);
  assert.equal(h.$('[data-world-entity="portal-tomb-mawles"]'),null);
  assert.equal(h.$('[data-world-entity="tomb-gold-1"]'),null);
  const groups=w.zone.encounters;
  G.launchEncounter({...groups.at(-1),zoneId:W.TOMB_ID});
  assert.ok(h.$('#battle-view').hidden);
  for(const [index,group] of groups.entries()){
   walk(w,group.id);
   assert.ok(h.$('.encounter-members [data-actor-sheet="tomb-portraits"]'));
   const openLevel=w.zone.tombLevel;
   h.$('#world-fight').click();await h.ready();
   assert.equal(roster.filter(u=>u.team==='enemy').length,index===6?1:3);
   assert.ok(roster.filter(u=>u.team==='enemy').every(u=>u.level===openLevel));
   const priorTokens=saved(h).world.materials[W.TOMB_TOKEN]||0;
   if(index===6){
    assert.equal(G.arena.id,'tomb-sanctum');
    h.$('#end-turn').click();await h.ready();
    assert.ok(latestMummy&&latestMummy.hp>0);
    assert.equal(latestMummy.level,openLevel);
    const mummyStats=W.enemyStats({type:'tombMummy',level:openLevel});
    assert.equal(latestMummy.maxhp,mummyStats.health);
    for(const key of ['strength','armor','magicResist'])assert.equal(latestMummy.baseStats[key],mummyStats[key]);
    assert.ok(!h.$('[data-world-entity="portal-tomb-mawles"]'));
   }
   for(const enemy of roster.filter(u=>u.team==='enemy'))enemy.hp=0;
   h.$('#end-turn').click();await until(()=>!h.$('#result').hidden);
   const state=saved(h);
   assert.equal(state.world.defeated.length,index+1);
   const delta=state.world.materials[W.TOMB_TOKEN]-priorTokens;
   assert.ok(delta>=(index===6?7:1)&&delta<=(index===6?10:2));
   if(index===6)assert.equal(latestMummy.hp,0);
   h.$('#next-battle').click();
   if(index===0){
    walk(w,'tomb-silver-1');const before=saved(h).relz;
    h.$('#tomb-open-chest').click();
    assert.ok(saved(h).relz>before);
    for(const kind of ['equipment','scroll','item','material'])assert.ok(h.$(`#world-modal-content [data-loot-kind="${kind}"]`));
    assert.ok(W.normalize(saved(h).world).collected.includes('tomb-silver-1'));
    h.$('[data-world-close]').click();
    assert.equal(h.$('[data-world-entity="tomb-silver-1"]'),null);
   }
  }
  assert.equal(saved(h).quests.entries[questId].status,'ready');
  assert.ok(h.$('[data-world-entity="portal-tomb-mawles"]'));
  walk(w,'isaac-tomb');h.$('#isaac-shop').click();
  assert.ok(h.$('[data-trade="copper-heal"]'));
  h.$('#shop-exit').click();
  walk(w,'portal-tomb-mawles');
  assert.equal(w.currentZone,'mawles');
  walk(w,'isaac');h.$(`[data-npc-quest="${questId}"]`).click();
  const before=saved(h);h.$('#quest-claim').click();const after=saved(h);
  assert.equal(after.relz-before.relz,425);
  assert.equal(after.xp-before.xp,500);
  assert.equal(after.quests.entries[questId].status,'completed');
 }finally{h.dom.window.close();}
});

test('Isaac offers the entry at Lv30 and an early return from the starting chamber',()=>{
 for(const level of [29,30]){
  const h=setup({create:false,battle:false,saved:fixture(level)});
  try{
   h.$('#continue-character').click();const w=h.window.RemnantGame.exploration;
   walk(w,'isaac');assert.equal(h.$('#isaac-enter').disabled,level===29);
   if(level===29)assert.equal(h.$(`[data-npc-quest="${questId}"]`),null);
   else{
    h.$('#isaac-enter').click();assert.equal(w.currentZone,'lake-tomb');
    walk(w,'isaac-tomb');h.$('#isaac-leave').click();assert.equal(w.currentZone,'mawles');
    assert.ok(!saved(h).world.defeated.length);
   }
  }finally{h.dom.window.close();}
 }
});
