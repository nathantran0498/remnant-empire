import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {model,harness,plain} from './model.mjs';
import {setup} from './helpers.mjs';
import {runtimeHasAsset} from './runtime-assets.mjs';
const document=JSON.parse(readFileSync(new URL('./fixtures/cooking-recipes-089.json',import.meta.url)));
const profile=(level=30)=>({version:10,name:'Bếp thử',classId:'Wizard',level,inventoryVersion:1,gearCounts:{},opening:{completed:true,index:4},quests:{entries:{'cooking-introduction':{status:'active',count:0,completed:0}}},world:{zoneId:'solgaard',positions:{solgaard:{x:24.3,y:32.7}},materials:{}}});
function ready(m,level=30){const p=m.Q.normalize(m.P.normalizeProgress(profile(level)));p.world=m.W.normalize(p.world);p.world.materials=Object.fromEntries(Object.keys(m.W.MATERIALS).map(id=>[id,200]));return p;}
const foodKeys=unit=>Object.values(unit.buffs).filter(e=>e.food);
const baseline={strength:100,innerPower:80,armor:50,magicResist:40,accuracy:35,evasion:25,critChance:10,critDamage:125,internalEnergy:6,omniVamp:2,damageReduction:0};

test('legacy meals and processed materials retain their document ingredients alongside the expanded cooking catalog',()=>{
 const m=model(),{Q}=m;assert.equal(Object.keys(Q.FOODS).length,19);assert.equal(Q.PREPARATION_RECIPES.filter(r=>r.kind==='cooking').length,23);
 for(const [id,food]of Object.entries(document.foods)){
  assert.deepEqual(plain(Q.FOODS[id]),food,id);const item=Q.ITEMS[id],recipe=Q.PREPARATION_RECIPES.find(r=>r.id===id);assert.equal(recipe.requiredLevel,food.requiredLevel);assert.deepEqual(plain(recipe.ingredients),food.ingredients);assert.equal(item.type,'bonus');assert.equal(item.requiredLevel,food.requiredLevel);assert.equal(item.buffs[0].turns,2);
  const p=ready(m,food.requiredLevel-1),before=plain(p);assert.equal(Q.prepare(p,id),false);assert.deepEqual(plain(p),before);p.level=food.requiredLevel;p.quests.entries['cooking-introduction']={status:'active',count:0,completed:0};assert.equal(Q.prepare(p,id),true);assert.equal(p.consumables[id],1);for(const [key,n]of Object.entries(food.ingredients))assert.equal(p.world.materials[key],200-n);assert.match(Q.itemUseReason(p,id,food.requiredLevel-1),/cấp/);assert.equal(Q.itemUseReason(p,id,food.requiredLevel),'');
 }
 for(const material of document.materials){const recipe=Q.PREPARATION_RECIPES.find(r=>r.id===material.id);assert.equal(recipe.outputKind,'material');assert.deepEqual(plain(recipe.ingredients),material.ingredients);assert.equal(m.W.MATERIALS[material.id].name,material.name);}
});

test('processing rice and sugar produces bag materials atomically, persists and feeds the dependent recipes',()=>{
 const m=model(),{Q,W}=m,p=ready(m);p.world.materials['refined-sugar']=0;p.world.materials['rice-grain']=0;
 assert.equal(Q.prepare(p,'refined-sugar'),true);assert.equal(p.world.materials.sugarcane,190);assert.equal(p.world.materials['refined-sugar'],1);assert.equal(p.consumables['refined-sugar'],undefined);assert.equal(m.J.state(p,'cooking-introduction').status,'active');
 assert.equal(Q.prepare(p,'honey-wine'),true);assert.equal(p.world.materials['refined-sugar'],0);assert.equal(m.J.state(p,'cooking-introduction').status,'ready');
 assert.equal(Q.prepare(p,'rice-grain'),true);assert.equal(Q.prepare(p,'rice-grain'),true);assert.equal(p.world.materials.rice,180);assert.equal(Q.prepare(p,'field-ration'),true);assert.equal(p.world.materials['rice-grain'],0);
 for(const id of ['refined-sugar','rice-grain']){assert.equal(Q.assign(p,0,id),false);p.world.materials[id]=1e9;const before=plain(p);assert.equal(Q.prepare(p,id),false);assert.deepEqual(plain(p),before);}
 p.world.materials['refined-sugar']=0;p.world.materials.sugarcane=9;const before=plain(p);assert.equal(Q.prepare(p,'refined-sugar'),false);assert.deepEqual(plain(p),before);
 p.world=W.normalize(plain(p.world));assert.equal(p.world.materials['rice-grain'],1e9);assert.equal(Q.inventoryEntries(p).find(i=>i.id==='rice-grain').kind,'material');
});

test('every meal applies the documented stats for two turns, replaces only food and leaves other buffs intact',()=>{
 for(const [id,food]of Object.entries(document.foods)){
  const {Q,R,C,a,b,p,ctx,E}=harness();a.baseStats={...a.baseStats,...baseline};a.omniVamp=baseline.omniVamp;Q.normalize(p);p.itemLoadout=[id,'vegetable-stew',null,null];C.applyEffect(a,a,{type:'npcStats',turns:3,statFlat:{armor:2}},ctx,{roll:false});
  C.resolveCast(a,Q.ability(p,1),[],ctx);C.resolveCast(a,Q.ability(p,0),[],ctx);assert.equal(foodKeys(a).length,1,id);assert.ok(a.buffs.npcStats);
  for(const [key,base]of Object.entries(baseline)){let expected=(base+(key==='armor'?2:0)+(food.statFloor?.[key]===undefined?food.statFlat?.[key]||0:0))*(1+(food.statPercent?.[key]||0));if(food.statFloor?.[key]!==undefined)expected=Math.max(Math.min(expected,food.statFloor[key]),expected+food.statFlat[key]);assert.ok(Math.abs(R.effectiveStat(a,key)-expected)<1e-8,`${id}/${key}: ${R.effectiveStat(a,key)} vs ${expected}`);}
  const info=E.info(a.buffs[food.effect]);assert.equal(info.name,food.name);assert.doesNotMatch(E.describe(a.buffs[food.effect]),/\d/);assert.match(E.details(a.buffs[food.effect]),/\d/);
  C.startTurn(b,ctx);C.endTurn(b,ctx);assert.equal(a.buffs[food.effect].turns,2);C.startTurn(a,ctx);C.endTurn(a,ctx);assert.equal(a.buffs[food.effect].turns,1);C.resolveCast(a,Q.ability(p,0),[],ctx);assert.equal(foodKeys(a).length,1);assert.equal(a.buffs[food.effect].turns,2);for(let i=0;i<2;i++){C.startTurn(a,ctx);C.endTurn(a,ctx);}assert.equal(foodKeys(a).length,0,id);
 }
});

test('wine penalties stay at ten points with other modifiers, never push below ten or raise an already-lower stat',()=>{
 const {Q,R,C,a,p,ctx}=harness();Q.normalize(p);a.baseStats={...a.baseStats,...baseline};
 for(const [id,key]of [['honey-wine','accuracy'],['bourbon','evasion']])for(const value of [5,9,10,12,19,20,35]){
  a.buffs={};a.statuses={};a.baseStats[key]=value;p.itemLoadout=[id];C.resolveCast(a,Q.ability(p,0),[],ctx);assert.equal(R.effectiveStat(a,key),value<10?value:Math.max(10,value-10));
 }
 a.buffs={};a.baseStats.accuracy=25;C.applyEffect(a,a,{type:'npcStats',turns:2,statFlat:{accuracy:5},statPercent:{accuracy:.2}},ctx,{roll:false});p.itemLoadout=['honey-wine'];C.resolveCast(a,Q.ability(p,0),[],ctx);assert.equal(R.effectiveStat(a,'accuracy'),26);
});

for(const standalone of [false,true])test(`cooking UI separates meals/materials and square icons work at both chefs (${standalone?'packaged':'modules'})`,()=>{
 const m=model(),p=ready(m,35),h=setup({create:false,battle:false,saved:plain(p),standalone});try{
  h.$('#continue-character').click();const G=h.window.RemnantGame;G.navigate('exploration');const w=G.exploration;w.interact('remy');for(let i=0;i<600&&h.$('#world-modal').hidden;i++)w.step(.12);h.$('[data-chef="cook"]').click();assert.equal(h.window.document.querySelectorAll('[data-preparation-recipe]').length,19);
  const ids=[...Object.keys(document.foods),...document.materials.map(m=>m.id)];for(const id of ids){h.$(`[data-preparation-tab="${Object.hasOwn(document.foods,id)?'cooking':'material'}"]`).click();h.$(`[data-preparation-recipe="${id}"]`).click();const avatar=h.$('.preparation-detail .item-detail-heading .item-art');assert.ok(avatar,id);assert.equal(avatar.querySelector('svg').getAttribute('preserveAspectRatio'),'xMidYMid slice');assert.match(avatar.innerHTML,/item-meals.webp/);assert.equal(h.window.getComputedStyle(avatar).inset,'2px');assert.doesNotMatch(h.$('.preparation-detail').innerHTML,/undefined|NaN|data-item-art-fallback/);}
  h.$('[data-preparation-recipe="refined-sugar"]').click();h.$('[data-prepare]').click();assert.match(h.$('.preparation-notice').textContent,/Đã nhận 1 Đường Tinh Luyện/);
  assert.equal(h.window.document.querySelectorAll('[data-preparation-recipe]').length,4);h.$('[data-preparation-recipe="flour"]').click();assert.match(h.$('.preparation-detail').innerHTML,/item-flour.webp/);assert.equal(h.$('[data-prepare]').textContent,'Chế biến');
  h.$('.preparation-recipes').scrollTop=47;h.$('[data-preparation-tab="cooking"]').click();assert.equal(h.window.document.querySelectorAll('[data-preparation-recipe]').length,19);assert.equal(h.$('[data-preparation-recipe="flour"]'),null);h.$('[data-preparation-tab="material"]').click();assert.equal(h.$('[data-preparation-recipe="flour"]').getAttribute('aria-pressed'),'true');assert.equal(h.$('.preparation-recipes').scrollTop,47);
  const before=JSON.parse(h.window.localStorage.getItem('remnant-character-v4')).world.materials;h.$('[data-prepare]').click();const after=JSON.parse(h.window.localStorage.getItem('remnant-character-v4')).world.materials;assert.equal(after.flour,before.flour+1);assert.equal(after.rice,before.rice-5);assert.equal(after['mineral-salt'],before['mineral-salt']-2);assert.match(h.$('.preparation-notice').textContent,/Đã nhận 1 Bột Mì/);
  h.$('[data-preparation-tab="material"]').dispatchEvent(new h.window.KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}));assert.equal(h.window.document.activeElement.id,'preparation-tab-cooking');assert.equal(h.$('#preparation-panel').getAttribute('aria-labelledby'),'preparation-tab-cooking');h.$('[data-preparation-exit]').click();G.navigate('inventory');assert.ok(h.$('[data-bag-item="material:refined-sugar"]'));assert.match(h.$('[data-bag-item="material:flour"]').innerHTML,/item-flour.webp/);assert.equal(h.$('[data-equip-consumable="flour"]'),null);assert.equal(h.$('[data-equip-consumable="refined-sugar"]'),null);
  G.navigate('exploration');w.enterZone('arragona');w.interact('orton');for(let i=0;i<600&&h.$('#world-modal').hidden;i++)w.step(.12);h.$('[data-chef="cook"]').click();h.$('[data-preparation-tab="material"]').click();assert.ok(h.$('[data-preparation-recipe="flour"]'));h.$('[data-preparation-tab="cooking"]').click();h.$('[data-preparation-recipe="bourbon"]').click();assert.ok(h.$('.preparation-detail').textContent.includes('Rượu Bourbon'));h.$('[data-prepare]').click();assert.equal(JSON.parse(h.window.localStorage.getItem('remnant-character-v4')).consumables.bourbon,1);
 }finally{h.window.close();}
});

test('all thirteen meal icons have unique inset crops and the packaged atlas is present',()=>{
 const {I}=model(),keys=[...Object.keys(document.foods).map(id=>'consumable:'+id),...document.materials.map(m=>'material:'+m.id)],cells=new Set();
 for(const key of keys){const art=I.get(key);assert.equal(art.atlas,'meals');cells.add(art.index);const html=I.html(key);assert.match(html,new RegExp(`viewBox="${art.index%4*256+1} ${Math.floor(art.index/4)*256+1} 254 254"`));assert.doesNotMatch(html,/fallback/);}
 assert.equal(cells.size,13);assert.ok(runtimeHasAsset('item-meals.webp'));
});

test('arena rivals choose food for their damage role and respect minimum food levels',()=>{
 const {K,R,C,Q}=model();
 for(const [classId,id]of [['Wizard','honey-chicken'],['Fighter','roasted-meat'],['Rogue','pepper-fish']]){const unit=C.makeActor(R.statsFor(classId,35),{id:classId,classId}),bag=K.medicineProfile(35,unit);assert.equal(bag.itemLoadout[2],id);assert.equal(bag.itemLoadout[3],'fried-cabbage');for(const food of bag.itemLoadout.slice(2))assert.ok(Q.ITEMS[food].requiredLevel<=35);}
 assert.deepEqual(plain(K.medicineProfile(10).itemLoadout.slice(2)),[null,null]);
});


test('flour consumes exactly five rice and two salt, preserves tutorial progress, caps atomically and persists as a material',()=>{
 const m=model(),{Q,W,I,J}=m,p=ready(m,15);p.world.materials={rice:5,'mineral-salt':2};
 assert.equal(Q.prepare(p,'flour'),true);assert.deepEqual(plain(p.world.materials),{rice:0,'mineral-salt':0,flour:1});assert.equal(J.state(p,'cooking-introduction').status,'active');assert.equal(p.consumables.flour,undefined);assert.equal(Q.assign(p,0,'flour'),false);
 p.world=W.normalize(plain(p.world));assert.equal(p.world.materials.flour,1);assert.equal(Q.inventoryEntries(p).find(i=>i.id==='flour').kind,'material');assert.match(I.material('flour'),/item-flour.webp/);assert.doesNotMatch(I.material('flour'),/fallback/);assert.ok(runtimeHasAsset('item-flour.webp'));
 for(const materials of [{rice:4,'mineral-salt':2},{rice:5,'mineral-salt':1},{rice:5,'mineral-salt':2,flour:1e9}]){p.world.materials=materials;const before=plain(p);assert.equal(Q.prepare(p,'flour'),false);assert.deepEqual(plain(p),before);}
 p.world.materials={rice:5,'mineral-salt':2};p.level=14;J.normalize(p);const before=plain(p);assert.equal(Q.prepare(p,'flour'),false);assert.deepEqual(plain(p),before);
});
