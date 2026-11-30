import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
import {setup,until} from './helpers.mjs';
const key='remnant-character-v4';
const base=(level=30)=>({version:10,name:'Astra',classId:'Fighter',level,relz:10000,inventoryVersion:1,gearCounts:{},opening:{completed:true}});

test('rank gates, 28 divisions, three placements, escrow, season rollover and exactly-once settlement',()=>{
 const {P,K}=model(),p=P.normalizeProgress(base()),low=P.normalizeProgress(base(29));
 assert.match(K.access(low),/30/);assert.equal(K.match(low),null);assert.equal(low.relz,10000);
 assert.equal(K.USER_NAMES.length,200);assert.equal(new Set(K.USER_NAMES).size,200);assert.ok(K.USER_NAMES.includes(K.match(p,()=>.1).opponent.profile.name));K.cancel(p);
 assert.equal(K.RANKS.length,10);assert.equal(K.rankAt(0).label,'Sắt III');assert.equal(K.rankAt(299).label,'Sắt I');assert.equal(K.rankAt(300).label,'Đồng III');assert.equal(K.rankAt(2700).label,'Thách Đấu');
 for(const outcome of ['win','loss','draw']){
  const m=K.match(p,()=>.1),before=p.relz;
  assert.equal(K.match(p,()=>.9).id,m.id);assert.equal(p.relz,before);
  assert.ok(K.ready(p));assert.equal(p.relz,before-50);assert.equal(K.ready(p),false);
  const saved=P.normalizeProgress(plain(p));assert.equal(saved.ranked.current.opponent.profile.name,m.opponent.profile.name);
  assert.equal(K.cancel(p),false);
  const result=K.settle(p,outcome);assert.ok(result);assert.equal(K.settle(p,outcome),null);
  assert.equal(result.payout,outcome==='win'?110:outcome==='draw'?50:0);
 }
 assert.equal(p.ranked.placements.length,3);assert.equal(p.ranked.rating,p.ranked.seed);
 const rating=p.ranked.rating,m=K.match(p,()=>.5);assert.equal(m.placement,false);K.ready(p);
 assert.equal(K.settle(p,'win',100).delta,Math.floor(K.rankAt(rating).win*1.1));
 K.match(p,()=>.5);K.ready(p);const stake=p.ranked.current.stake,relz=p.relz;p.ranked.season='old-season';K.normalize(p);
 assert.equal(p.relz,relz+stake);assert.equal(p.ranked.placements.length,0);K.normalize(p);assert.equal(p.relz,relz+stake);
});

test('arena introduction is one shared once-only quest at either envoy, including late acceptance',()=>{
 const {P,J:Q,K,W}=model(),p=P.normalizeProgress(base()),ids=Q.ARENA_NPCS,id=Q.ARENA_QUEST;
 assert.ok(Q.forNPC(p,ids[0]).some(d=>d.id===id));assert.ok(Q.forNPC(p,ids[1]).some(d=>d.id===id));
 assert.equal(Q.accept(p,id,ids[1]),true);assert.equal(Q.accept(p,id,ids[0]),false);
 assert.equal(p.quests.tracked.side,id);
 for(let i=0;i<3;i++){K.match(p,()=>.1);K.ready(p);K.settle(p,'loss');}
 assert.equal(Q.state(p,id).status,'ready');assert.equal(Q.marker(p,ids[0]).status,'ready');assert.equal(Q.marker(p,ids[1]).status,'ready');
 assert.deepEqual(plain(Q.claim(p,id,ids[0])),[{type:'xp',amount:200},{type:'relz',amount:300}]);
 assert.equal(Q.claim(p,id,ids[1]),null);assert.equal(Q.forNPC(p,ids[1]).some(d=>d.id===id),false);
 assert.equal(Q.state(P.normalizeProgress(base(29)),id).status,'locked');
 const later=P.normalizeProgress(base());for(let i=0;i<3;i++){K.match(later,()=>.1);K.ready(later);K.settle(later,'draw');}
 Q.accept(later,id,ids[0]);assert.equal(Q.state(later,id).status,'ready');
 for(const [zone,npc]of [['solgaard',ids[0]],['arragona',ids[1]]])assert.ok(W.ZONES[zone].npcs.find(n=>n.id===npc)?.arenaEnvoy);
});

test('opponents use legal class skill budgets, latest usable gear and upgraded companion stats',()=>{
 const {P,K,CP,CG,R,C}=model(),p=P.normalizeProgress(base(65));CP.normalize(p);p.companions.roster.samaira.unlocked=true;p.companions.activeId='samaira';
 for(let sample=0;sample<18;sample++){
  p.ranked.current=null;p.ranked.placements=['win','win','win'];p.ranked.rating=(sample%10)*300;
  let seed=sample+1;const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const m=K.match(p,random),rival=m.opponent.profile,stats=P.characterStats(rival),actors=K.actors(rival,'enemy');
  assert.equal(P.equippedItems(rival).length,7);assert.ok(P.equippedItems(rival).every(i=>i.requiredLevel<=rival.level&&i.classes.includes(rival.classId)));
  assert.ok(P.spentPoints(rival)<=rival.level);assert.equal(rival.loadout.filter(Boolean).length,4);
  for(const node of P.nodesFor(rival.classId))if(P.rankOf(rival,node.id))for(const [id,rank]of node.prereqs)assert.ok(P.rankOf(rival,id)>=rank);
  assert.equal(actors[0].strength,stats.strength);assert.equal(actors[0].armor,stats.armor);
  const member=CP.state(rival,rival.companions.activeId);assert.equal(actors.length,2);assert.equal(actors[1].controllable,false);
  assert.ok(CP.points(member)>=0);assert.ok(Object.values(member.gearRanks).some(r=>r>0));
  for(const item of CG.items(rival.companions.activeId))assert.ok(item.plans[member.gearRanks[item.id]-1]?.level<=member.level);
  assert.equal(actors[1].health,CP.stats(rival,rival.companions.activeId).health);
  assert.ok(actors.every(a=>a.team==='enemy'&&a.kit.every(s=>s.activation!=='passive')));
 }
});

for(const standalone of [false,true])test(`envoys, crest lobby, ready, combat checkpoint, reload, surrender (${standalone?'offline':'web'})`,async()=>{
 const h=setup({create:false,battle:false,standalone,saved:base()}),G=h.window.RemnantGame,K=h.window.RemnantRanked;
 let resumed;
 try{
  h.$('#continue-character').click();G.navigate('ranked');assert.equal(h.$('#ranked-view').hidden,false);assert.equal(h.$('.ranked-rank-list').querySelectorAll('.rank-crest').length,10);
  const p=JSON.parse(h.window.localStorage.getItem(key));K.match(p,()=>.1);h.window.localStorage.setItem(key,JSON.stringify(p));h.$('#continue-character').click();G.navigate('ranked');
  h.$('#ranked-inspect').click();assert.ok(h.$('.ranked-rival-details'));
  h.$('#ranked-match').click();await until(()=>!h.$('#end-turn').disabled||!h.$('#result').hidden);
  h.$('#end-turn').click();await until(()=>!h.$('#end-turn').disabled||!h.$('#result').hidden);
  const active=JSON.parse(h.window.localStorage.getItem(key));assert.equal(active.relz,9950);assert.ok(active.ranked.current.snapshot);
  assert.equal(active.xp,0);assert.equal(h.$('#restart').hidden,true);
  resumed=setup({create:false,battle:false,standalone,saved:active});resumed.$('#continue-character').click();
  assert.equal(resumed.$('#battle-view').hidden,false);assert.equal(resumed.$('#round').textContent,String(active.ranked.current.snapshot.round).padStart(2,'0'));
  assert.equal(JSON.parse(resumed.window.localStorage.getItem(key)).relz,9950);
  resumed.$('#leave-battle').click();assert.equal(resumed.$('#ranked-view').hidden,false);
  const final=JSON.parse(resumed.window.localStorage.getItem(key));assert.equal(final.ranked.placements.length,1);assert.equal(final.ranked.history.length,1);assert.equal(final.relz,9950);assert.equal(final.xp,0);
  assert.deepEqual(final.consumables,active.consumables);
 }finally{h.window.close();resumed?.window.close();}
});

test('combat victory settles escrow without PvE loot, and both envoy dialogues share the introduction',async()=>{
 const h=setup({create:false,battle:false,saved:{...base(35),world:{zoneId:'solgaard',positions:{solgaard:{x:48.5,y:18.3}}}}});
 try{
  const {RemnantGame:G,RemnantRanked:K,RemnantQuests:J,RemnantCombat:C}=h.window,actors=new Map(),make=C.makeActor;
  C.makeActor=(...args)=>{const a=make(...args);actors.set(a.id,a);return a;};
  h.$('#continue-character').click();const w=G.exploration;w.interact('arena-envoy-solgaard');for(let i=0;i<30&&h.$('#world-modal').hidden;i++)w.step(4);
  assert.ok(h.$('#arena-envoy-enter'));h.$('[data-npc-quest="arena-introduction"]').click();h.$('#quest-accept').click();h.$('#quest-back').click();h.$('#arena-envoy-enter').click();
  assert.equal(h.$('#ranked-view').hidden,false);
  const p=JSON.parse(h.window.localStorage.getItem(key));assert.equal(J.state(p,J.ARENA_QUEST).status,'active');K.match(p,()=>.1);h.window.localStorage.setItem(key,JSON.stringify(p));h.$('#continue-character').click();G.navigate('ranked');h.$('#ranked-match').click();await h.ready();
  const hero=actors.get('hero'),enemy=actors.get('ranked-rival');hero.baseStats.accuracy=100000;enemy.baseStats.evasion=0;enemy.hp=1;enemy.shield=0;enemy.x=hero.x+1;enemy.y=hero.y;
  h.window.Math.random=()=>.01;await h.act('attack','ranked-rival');
  assert.equal(h.$('#result').hidden,false);assert.match(h.$('#result-title').textContent,/Chiến thắng Đấu trường/);
  const saved=JSON.parse(h.window.localStorage.getItem(key));assert.equal(saved.relz,10060);assert.equal(saved.xp,0);assert.equal(saved.ranked.placements.length,1);assert.deepEqual(saved.gearCounts,{});assert.equal(saved.quests.entries[J.ARENA_QUEST].count,1);
  h.$('#next-battle').click();assert.equal(h.$('#ranked-view').hidden,false);
  G.navigate('exploration');w.enterZone('arragona');w.interact('arena-envoy-arragona');for(let i=0;i<100&&h.$('#world-modal').hidden;i++)w.step(4);
  assert.ok(h.$('#arena-envoy-enter'));h.$('[data-npc-quest="arena-introduction"]').click();assert.equal(h.$('#quest-accept'),null);assert.match(h.$('#quest-dialog-content').textContent,/1 \/ 3/);
 }finally{h.window.close();}
});


test('restored effects keep their application order for oldest-effect cleanses',()=>{
 const {C,R}=model(),a=C.makeActor(R.statsFor('Fighter',30),{id:'a',team:'hero'}),b=C.makeActor(R.statsFor('Fighter',30),{id:'b',team:'enemy'}),ctx={actors:[a,b],random:()=>0};
 b.statuses.slow={type:'slow',turns:2,appliedOrder:5000};
 C.applyEffect(a,b,{type:'bleed',turns:2,chance:100},ctx);
 assert.ok(b.statuses.bleed.appliedOrder>5000);
});

test('a simulated class and its Samaira spend real resources and summon an enemy-team hound',async()=>{
 const h=setup({create:false,battle:false,saved:base(65)});
 try{
  const {RemnantGame:G,RemnantRanked:K,RemnantProgression:P,RemnantCompanions:CP,RemnantCombat:C}=h.window,actors=new Map(),make=C.makeActor;
  C.makeActor=(...args)=>{const a=make(...args);actors.set(a.id,a);return a;};
  h.rules.CLASSES.Fighter.base.agility=10000;h.rules.CLASSES.Fighter.base.health=100000;
  h.$('#continue-character').click();let p=JSON.parse(h.window.localStorage.getItem(key));
  p.ranked={season:K.SEASON,rating:1800,placements:['win','win','win']};const m=K.match(p,()=>.1);
  const rival=P.normalizeProgress({...base(65),classId:'Wizard',ranks:{'wizard-fire':3,'wizard-shield':3},loadout:['wizard-fire','wizard-shield',null,null]});
  CP.normalize(rival);const sam=rival.companions.roster.samaira;sam.unlocked=true;sam.level=65;sam.ranks={'samaira-shot':3,'samaira-rose':3,'samaira-summon':3};sam.loadout=['samaira-shot','samaira-rose','samaira-summon',null];rival.companions.activeId='samaira';
  m.opponent.profile=rival;h.window.localStorage.setItem(key,JSON.stringify(p));h.$('#continue-character').click();G.navigate('ranked');h.$('#ranked-match').click();await h.ready();
  const enemy=actors.get('ranked-rival'),samaira=[...actors.values()].find(a=>a.id==='ranked-rival-samaira'),mana=samaira.mana;
  const hero=actors.get('hero');enemy.x=hero.x+3;enemy.y=hero.y;samaira.x=hero.x+3;samaira.y=hero.y+2;
  h.$('#end-turn').click();await h.ready();
  assert.ok([...actors.values()].some(a=>a.species==='soulHound'&&a.team==='enemy'&&a.summonerId===samaira.id));
  assert.ok(samaira.mana<mana);assert.ok(samaira.cooldowns['samaira-summon']);
  assert.equal(enemy.rankedAI,true);assert.ok(enemy.cooldowns['wizard-fire']||!enemy.action);
 }finally{h.window.close();}
});
