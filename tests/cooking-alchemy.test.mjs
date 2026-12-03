import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain,harness} from './model.mjs';
import {setup} from './helpers.mjs';
const saved=(level=15)=>({version:10,name:'Astra',classId:'Fighter',level,relz:1000,opening:{completed:true,index:4},world:{zoneId:'solgaard',positions:{solgaard:{x:24.3,y:32.7}},materials:{...Object.fromEntries(['pepper','bird-meat','fish','honey','rice','corn','tomato','lettuce','sugarcane','ginger','rice-grain','refined-sugar'].map(id=>[id,30])),meat:30,carrot:30,potato:30,cabbage:30,garlic:30,'mineral-salt':30,'healing-herb':30,'energy-herb':30,gem:30,'water-spirit':30,wood:30}}});
const save=h=>JSON.parse(h.window.localStorage.getItem('remnant-character-v4'));
const walk=h=>{for(let i=0;i<600&&h.$('#world-modal').hidden;i++)h.window.RemnantGame.exploration.step(.12);assert.equal(h.$('#world-modal').hidden,false);};

test('shared Lv15 tutorials, exact recipes, atomic crafting, level gates and old-save persistence',()=>{
 const {P,Q,J,W,I}=model(),p=P.normalizeProgress(saved());p.world=W.normalize(p.world);Q.normalize(p);
 for(const kind of ['cooking','alchemy']){
  const id=kind+'-introduction',givers=J.DEFINITIONS[id].npcIds;
  assert.equal(Q.preparationUnlocked(p,kind),false);assert.equal(J.accept(p,id,givers[1]),true);assert.equal(Q.preparationUnlocked(p,kind),true);
  assert.equal(J.accept(p,id,givers[0]),false);
  for(const recipe of Q.PREPARATION_RECIPES.filter(r=>r.kind===kind)){
   const before=plain(p),allowed=recipe.requiredLevel<=p.level;
   assert.equal(Q.prepare(p,recipe.id),allowed,recipe.id);
   if(!allowed){assert.deepEqual(plain(p.world),before.world);continue;}
   for(const [id,amount]of Object.entries(recipe.ingredients))assert.equal(p.world.materials[id],before.world.materials[id]-amount);
   if(recipe.outputKind==='material')assert.equal(p.world.materials[recipe.id],(before.world.materials[recipe.id]||0)+1);else assert.equal(p.consumables[recipe.id],before.consumables[recipe.id]+1);assert.equal(p.relz,before.relz);
   assert.ok(!(recipe.outputKind==='material'?I.material(recipe.id):I.consumable(recipe.id)).includes('fallback'));
  }
  assert.equal(J.state(p,id).status,'ready');assert.deepEqual(plain(J.claim(p,id,givers[0])),[{type:'xp',amount:100},{type:'relz',amount:100}]);assert.equal(J.claim(p,id,givers[1]),null);
 }
 const reload=Q.normalize(P.normalizeProgress(plain(p)));reload.world=W.normalize(p.world);assert.equal(reload.consumables['vegetable-stew'],1);assert.equal(Q.preparationUnlocked(reload,'cooking'),true);
 const poor={...p,world:{materials:{}}};assert.equal(Q.prepare(poor,'heal'),false);assert.deepEqual(poor.world.materials,{});
 const low=P.normalizeProgress(saved(14));assert.equal(J.state(low,'cooking-introduction').status,'locked');
 assert.equal(Q.buy(p,'vegetable-stew'),false);const beforeSale=p.relz;assert.equal(Q.sell(p,'item:vegetable-stew'),true);assert.equal(p.relz,beforeSale+5);
 p.level=65;for(const recipe of Q.PREPARATION_RECIPES){p.world.materials=Object.fromEntries(Object.keys(W.MATERIALS).map(id=>[id,100]));assert.equal(Q.prepare(p,recipe.id),true,recipe.id);}
 for(const [id,food]of Object.entries(Q.FOODS)){assert.ok(Q.itemHTML(id).includes(food.description));assert.ok(Q.assign(p,0,id));assert.equal(Q.ability(p,0).type,'bonus');}
});

test('food buffs refresh their source-turn duration, replace other food and work on any controlled actor',()=>{
 const {Q,R,C,a,b,ctx,p}=harness();Q.normalize(p);p.itemLoadout=['vegetable-stew','stir-fried-greens','grilled-skewers',null];for(const id of p.itemLoadout.filter(Boolean))p.consumables[id]=3;
 const before={strength:R.effectiveStat(a,'strength'),innerPower:R.effectiveStat(a,'innerPower'),armor:R.effectiveStat(a,'armor'),critDamage:R.effectiveStat(a,'critDamage')};
 C.startTurn(a,ctx);C.resolveCast(a,Q.ability(p,0),[],ctx);assert.equal(R.effectiveStat(a,'strength'),before.strength+8);assert.equal(R.effectiveStat(a,'innerPower'),before.innerPower);
 C.endTurn(a,ctx);assert.equal(a.buffs.foodStew.turns,2);C.startTurn(b,ctx);C.endTurn(b,ctx);assert.equal(a.buffs.foodStew.turns,2);
 C.startTurn(a,ctx);C.endTurn(a,ctx);assert.equal(a.buffs.foodStew.turns,1);
 C.startTurn(a,ctx);C.resolveCast(a,Q.ability(p,0),[],ctx);assert.equal(a.buffs.foodStew.turns,2);assert.equal(R.effectiveStat(a,'strength'),before.strength+8);
 C.resolveCast(a,Q.ability(p,1),[],ctx);assert.equal(a.buffs.foodStew,undefined);assert.equal(R.effectiveStat(a,'strength'),before.strength);assert.equal(R.effectiveStat(a,'armor'),before.armor+7);
 C.resolveCast(a,Q.ability(p,2),[],ctx);assert.equal(a.buffs.foodGreens,undefined);assert.equal(R.effectiveStat(a,'armor'),before.armor);assert.equal(R.effectiveStat(a,'critDamage'),before.critDamage+10);
 C.endTurn(a,ctx);assert.equal(a.buffs.foodSkewers.turns,2);for(let i=0;i<2;i++){C.startTurn(a,ctx);C.endTurn(a,ctx);}assert.equal(a.buffs.foodSkewers,undefined);assert.equal(R.effectiveStat(a,'critDamage'),before.critDamage);
 C.resolveCast(b,Q.ability(p,0),[],ctx,b);assert.ok(b.buffs.foodStew);assert.ok(Q.consume(p,0,b.level));assert.equal(p.consumables['vegetable-stew'],2);
});

test('zone produce is deterministic, reachable and non-recollectable; gathering extras and combat drops respect their regions',()=>{
 const {W,Q,I}=model();
 for(const [id,types]of Object.entries(W.PRODUCE_BY_ZONE)){
  const zone=W.generateZone(id,123),plants=zone.resources.filter(r=>r.id.startsWith('produce-'));assert.equal(plants.length,types.length*3);
  for(const node of plants){assert.ok(types.includes(node.type));assert.ok(W.walkable(zone,node));assert.ok(W.pathTo(zone,zone.spawn,node));assert.ok(I.get('material:'+node.type));}
  assert.deepEqual(plain(plants),plain(W.generateZone(id,123).resources.filter(r=>r.id.startsWith('produce-'))));
  const state=W.normalize({zoneId:id,seeds:{[id]:123}}),node=plants[0],gain=W.collect(state,node.id,()=>.99);assert.equal(gain.amount,2);assert.equal(W.collect(state,node.id),null);assert.ok(W.normalize(state).collected.includes(node.id));
 }
 assert.ok(!W.generateZone('frontier',123).resources.some(r=>r.id.startsWith('produce-')));
 for(const [type,extra]of [['wood','energy-herb'],['sandal','energy-herb'],['stone','mineral-salt'],['copper','mineral-salt']]){
  const zoneId=type==='sandal'?'frontier':'irrowa',state=W.normalize({zoneId,seeds:{[zoneId]:12}}),node=W.getZone(state).resources.find(r=>r.type===type),gain=W.collect(state,node.id,()=>0);assert.equal(gain.extras[0].type,extra);assert.equal(state.materials[extra],1);
 }
 for(const [type,rules]of Object.entries(Q.COOKING_DROPS))for(const rule of rules){const drops=Q.materialDrops([{type}],rule.zone,()=>0);assert.ok(drops.some(d=>d.id===rule.id&&d.amount>=rule.min&&d.amount<=rule.max),type);}
 assert.equal(Q.materialDrops([{type:'wolf'}],'frontier',()=>0).length,0);
 const guarded=Q.materialDrops([{type:'wolf'}],'irrowa',()=>.99);assert.equal(guarded.find(d=>d.id==='meat').amount,2);
});

test('ranked opponents select recovery or useful food, respect control and share finite provision limits',()=>{
 const {K,Q,C,R,a,b,ctx}=harness();a.basic=R.basicAttack('Fighter');a.kit=[{cost:10}];a.team='enemy';b.team='hero';const match={};
 a.hp=1;a.mana=0;let choice=K.consumablePlan(a,[b],match);assert.ok(choice.healing);a.statuses.disease={};choice=K.consumablePlan(a,[b],match);assert.ok(choice.manaRestore);delete a.statuses.disease;
 a.hp=a.maxhp;a.mana=a.maxMana;choice=K.consumablePlan(a,[b],match);assert.equal(choice.itemId,'roasted-meat');assert.ok(K.spendConsumable(match,choice,true));C.resolveCast(a,choice,[],ctx,a);assert.equal(K.consumablePlan(a,[b],match),null);
 a.hp=a.maxhp*.6;assert.equal(K.consumablePlan(a,[b],match),null);delete a.buffs.foodRoast;choice=K.consumablePlan(a,[b],match);assert.equal(choice.itemId,'fried-cabbage');for(let i=0;i<3;i++)assert.ok(K.spendConsumable(match,choice,true));assert.equal(K.spendConsumable(match,choice,true),false);assert.equal(match.rivalItemUses['fried-cabbage'],3);assert.equal(K.consumablePlan(a,[b],match).itemId,'roasted-meat');
 a.hp=1;choice=K.consumablePlan(a,[b],match);assert.ok(choice.healing);for(let i=0;i<3;i++)assert.ok(K.spendConsumable(match,choice,true));assert.equal(K.spendConsumable(match,choice,true),false);
 a.statuses.stun={};assert.equal(K.consumablePlan(a,[b],{}),null);delete a.statuses.stun;a.bonus=false;assert.equal(K.consumablePlan(a,[b],{}),null);
 assert.equal(Q.ITEMS[K.medicineProfile(50).itemLoadout[1]].manaRestore.max,38);
 const heroItem=Q.ability(K.medicineProfile(30),2);assert.equal(K.consumableRemaining(match,heroItem),3);K.spendConsumable(match,heroItem);assert.equal(K.consumableRemaining(match,heroItem),2);
});

test('all NPC portrait cells use an aspect-preserving square viewport, including both Isaac and envoy locations',()=>{
 const {W,Art}=model();for(const zone of Object.values(W.ZONES))for(const npc of zone.npcs){const html=Art.html({...npc,kind:'npc'});assert.ok(html.includes('npc-square-portrait'),npc.id);assert.ok(html.includes('preserveAspectRatio="xMidYMid slice"'),npc.id);assert.ok(html.includes('<image href="assets/'),npc.id);}
 const village=W.ZONES.arragona;assert.ok(W.walkable(village,village.npcs.find(n=>n.id==='orton')));assert.ok(W.pathTo(village,village.spawn,village.npcs.find(n=>n.id==='orton')));
});

for(const standalone of [false,true])test(`cooking and alchemy dialogue, crafting, turn-in and shared village menus (${standalone?'packaged':'modules'})`,()=>{
 const h=setup({create:false,battle:false,standalone,saved:saved(35)});try{
  const G=h.window.RemnantGame;h.$('#continue-character').click();G.navigate('exploration');const w=G.exploration;
  w.interact('remy');walk(h);assert.ok(h.$('[data-npc-quest="cooking-introduction"]'));
  h.$('[data-npc-quest="cooking-introduction"]').click();h.$('#quest-accept').click();h.$('#quest-back').click();h.$('[data-chef="cook"]').click();
  assert.equal(h.$('.preparation-menu h2').textContent,'Nấu ăn');h.$('[data-preparation-recipe="vegetable-stew"]').click();h.$('[data-prepare]').click();assert.equal(save(h).consumables['vegetable-stew'],1);h.$('[data-preparation-back]').click();h.$('[data-npc-quest="cooking-introduction"]').click();h.$('#quest-claim').click();assert.equal(save(h).relz,1100);h.$('#quest-back').click();h.$('[data-chef="exit"]').click();
  w.interact('harrington');walk(h);h.$('[data-npc-quest="alchemy-introduction"]').click();h.$('#quest-accept').click();h.$('#quest-back').click();h.$('[data-harrington="alchemy"]').click();h.$('[data-prepare]').click();assert.equal(save(h).consumables.heal,1);assert.equal(save(h).quests.entries['alchemy-introduction'].status,'ready');
  h.$('[data-preparation-back]').click();h.$('[data-npc-quest="alchemy-introduction"]').click();h.$('#quest-claim').click();assert.equal(save(h).relz,1200);h.$('#quest-back').click();h.$('[data-harrington="exit"]').click();
  w.enterZone('arragona');w.interact('orton');walk(h);assert.ok(h.$('[data-chef="cook"]'));h.$('[data-chef="cook"]').click();h.$('[data-preparation-recipe="grilled-skewers"]').click();h.$('[data-prepare]').click();assert.equal(save(h).consumables['grilled-skewers'],1);h.$('[data-preparation-exit]').click();
  w.interact('tommo');walk(h);h.$('[data-harrington="alchemy"]').click();assert.equal(h.$('.preparation-recipes').querySelectorAll('button').length,8);h.$('[data-preparation-recipe="greater-heal"]').click();assert.equal(h.$('[data-prepare]').disabled,true);assert.ok(h.$('.preparation-notice').textContent.includes('50'));
 }finally{h.window.close();}
});
