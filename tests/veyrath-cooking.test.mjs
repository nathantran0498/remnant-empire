import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {model,plain} from './model.mjs';
import {setup} from './helpers.mjs';
import {runtimeHasAsset} from './runtime-assets.mjs';
const ids=['chicken-curry','meat-sandwich','fried-potatoes','battered-fish','gin','grape-wine','mushroom-chicken','sashimi'];
const seed=()=>({version:10,name:'Đầu Bếp',classId:'Fighter',level:45,inventoryVersion:1,opening:{completed:true,index:4},quests:{entries:{'cooking-introduction':{status:'active',count:0,completed:0}}},world:{zoneId:'solgaard',positions:{solgaard:{x:24.3,y:32.7}},materials:{}}});
function actors(){const m=model(),s={...m.R.statsFor('Fighter',40),health:1000,energy:100,strength:100,innerPower:80,armor:100,magicResist:100,accuracy:100,evasion:40,internalEnergy:10,critChance:0,omniVamp:0},a=m.C.makeActor(s,{id:'a',team:'hero',x:0,y:0}),b=m.C.makeActor({...s,armor:0,magicResist:20,evasion:0},{id:'b',team:'enemy',x:1.5,y:0,hp:500}),events=[],ctx={actors:[a,b],random:()=>0,emit:(type,data)=>events.push({type,...data})};return {...m,a,b,ctx,events};}
function eat(m,id){m.C.resolveCast(m.a,{...m.Q.ITEMS[id],id:'item-0',activation:'item',kind:'self'},[],m.ctx,m.a);}
const attack={id:'attack',name:'Đánh thường',kind:'enemy',damageType:'physical',range:1.5,cost:0,physical:100};

test('Veyrath spawns only the four new produce types, gives 1–2, rare leaves and persistent single collection',()=>{
 const {W,I}=model(),types=['lemon','juniper','grapes','forest-mushroom'];assert.deepEqual(plain(W.PRODUCE_BY_ZONE.veyrath),types);
 for(const seed of [0,5,42]){const z=W.generateZone('veyrath',seed),nodes=z.resources.filter(r=>r.id.startsWith('produce-'));assert.equal(nodes.length,12);assert.deepEqual([...new Set(nodes.map(n=>n.type))].sort(),types.slice().sort());for(const n of nodes){assert.ok(W.walkable(z,n));assert.ok(W.pathTo(z,z.spawn,n));assert.match(I.material(n.type),/item-veyrath-cooking.webp/);}}
 for(const type of types)for(const roll of [0,.099,.1,.999]){const state=W.normalize({zoneId:'veyrath'}),node=W.getZone(state).resources.find(n=>n.type===type),gain=W.collect(state,node.id,()=>roll);assert.equal(gain.amount,roll<.5?1:2);assert.equal(gain.extras.length,type==='lemon'&&roll<.1?1:0);if(gain.extras.length){assert.equal(gain.extras[0].type,'lemon-leaf');assert.equal(gain.extras[0].amount,1);}assert.equal(W.collect(state,node.id),null);assert.ok(W.normalize(plain(state)).collected.includes(node.id));}
 assert.ok(runtimeHasAsset('world-veyrathharvest.webp'));assert.ok(runtimeHasAsset('item-veyrath-cooking.webp'));
});

test('new dishes and dried fruit have exact recipes, requirements, artwork and save persistence',()=>{
 const m=model(),{P,Q,W}=m,p=Q.normalize(P.normalizeProgress(seed()));p.world=W.normalize(p.world);const expected={
 'chicken-curry':{'bird-meat':3,carrot:2,potato:2,'rice-grain':2,'mineral-salt':2,pepper:2},'meat-sandwich':{meat:3,carrot:1,lettuce:2,tomato:1,'mineral-salt':1,pepper:1},'fried-potatoes':{potato:6,'mineral-salt':2},'battered-fish':{fish:4,flour:2,'mineral-salt':1,pepper:1,wood:3},gin:{juniper:5,'lemon-leaf':3,'refined-sugar':2},'grape-wine':{grapes:5,'refined-sugar':2},'mushroom-chicken':{'bird-meat':5,carrot:3,'forest-mushroom':3,garlic:2,'mineral-salt':1},sashimi:{fish:4,lemon:4,carrot:1,ginger:2},'dried-fruit':{juniper:3,grapes:3}};
 for(const [id,ingredients]of Object.entries(expected)){const recipe=Q.PREPARATION_RECIPES.find(r=>r.id===id);assert.deepEqual(plain(recipe.ingredients),ingredients);assert.equal(recipe.requiredLevel,id==='fried-potatoes'?15:['chicken-curry','meat-sandwich','battered-fish'].includes(id)?30:40);p.world.materials=Object.fromEntries(Object.entries(ingredients));p.world.materials[id]=0;assert.ok(Q.prepare(p,id));for(const key of Object.keys(ingredients))assert.equal(p.world.materials[key],0);assert.equal(id==='dried-fruit'?p.world.materials[id]:p.consumables[id],1);assert.match(id==='dried-fruit'?m.I.material(id):m.I.consumable(id),/item-veyrath-cooking.webp/);}
 const reload=Q.normalize(P.normalizeProgress(plain(p)));reload.world=W.normalize(p.world);assert.equal(reload.world.materials['dried-fruit'],1);assert.equal(reload.consumables.gin,1);
});

test('curry and sandwich proc only on successful direct attacks at their specified distances; previews match',()=>{
 let m=actors();eat(m,'chicken-curry');assert.deepEqual(plain(m.C.previewAttack(m.a,m.b,attack,m.ctx)),{min:130,max:130});const result=m.C.attack(m.a,m.b,attack,m.ctx);assert.equal(result.actualByType.physical,130);assert.equal(m.b.hp,370);
 m=actors();eat(m,'chicken-curry');assert.equal(m.C.attack(m.a,m.b,{...attack,id:'skill'},m.ctx).damage,100);
 m=actors();eat(m,'meat-sandwich');m.b.x=3;assert.equal(m.C.previewAttack(m.a,m.b,{...attack,range:5},m.ctx).min,131);assert.equal(m.C.attack(m.a,m.b,{...attack,range:5},m.ctx).actualByType.magic,31);
 m=actors();eat(m,'meat-sandwich');assert.equal(m.C.attack(m.a,m.b,attack,m.ctx).actualByType.magic,0);m.ctx.random=()=>.999;m.b.baseStats.evasion=1e9;const hp=m.b.hp;assert.equal(m.C.attack(m.a,m.b,{...attack,range:5},m.ctx).hit,false);assert.equal(m.b.hp,hp);
});

test('instant recovery, healing received, food replacement, energy floor and two-source-turn duration work for every actor',()=>{
 const m=actors(),{a,b,C,R,ctx}=m;a.mana=50;eat(m,'fried-potatoes');assert.equal(a.mana,55);assert.equal(R.effectiveStat(a,'evasion'),45);C.endTurn(a,ctx);assert.equal(a.buffs.foodFries.turns,2);C.startTurn(b,ctx);C.endTurn(b,ctx);assert.equal(a.buffs.foodFries.turns,2);C.startTurn(a,ctx);C.endTurn(a,ctx);assert.equal(a.buffs.foodFries.turns,1);
 eat(m,'battered-fish');assert.equal(a.buffs.foodFries,undefined);assert.equal(R.effectiveStat(a,'omniVamp'),2.5);a.hp=100;assert.equal(C.heal(a,100,ctx),110);
 eat(m,'grape-wine');assert.equal(a.hp,360);assert.equal(R.effectiveStat(a,'internalEnergy'),7);a.baseStats.internalEnergy=6;assert.equal(R.effectiveStat(a,'internalEnergy'),5);a.baseStats.internalEnergy=4;assert.equal(R.effectiveStat(a,'internalEnergy'),4);
 eat(m,'mushroom-chicken');assert.equal(a.hp,380);assert.equal(R.effectiveStat(a,'strength'),118);a.mana=30;eat(m,'sashimi');assert.equal(a.mana,40);assert.equal(R.effectiveStat(a,'innerPower'),98);assert.equal(Object.values(a.buffs).filter(e=>e.food).length,1);
 eat(m,'gin');assert.equal(R.effectiveStat(a,'armor'),115);assert.equal(R.effectiveStat(a,'magicResist'),115);assert.equal(R.effectiveStat(a,'evasion'),46);assert.equal(R.effectiveStat(a,'strength'),92.5);assert.equal(R.effectiveStat(a,'innerPower'),74);
 a.statuses.disease={};const hp=a.hp;eat(m,'mushroom-chicken');assert.equal(a.hp,hp);assert.equal(R.effectiveStat(a,'strength'),118);
});

for(const standalone of [false,true])test(`chef tabs sort recipes by level then Vietnamese name and expose every new icon (${standalone?'packaged':'modules'})`,()=>{
 const m=model(),p=m.Q.normalize(m.P.normalizeProgress(seed()));p.world=m.W.normalize(p.world);p.world.materials=Object.fromEntries(Object.keys(m.W.MATERIALS).map(k=>[k,100]));const h=setup({create:false,battle:false,saved:plain(p),standalone});try{h.$('#continue-character').click();const w=h.window.RemnantGame.exploration;w.interact('remy');for(let i=0;i<600&&h.$('#world-modal').hidden;i++)w.step(.12);h.$('[data-chef="cook"]').click();for(const tab of ['material','cooking']){h.$(`[data-preparation-tab="${tab}"]`).click();const ids=[...h.window.document.querySelectorAll('[data-preparation-recipe]')].map(b=>b.dataset.preparationRecipe),recipes=ids.map(id=>m.Q.PREPARATION_RECIPES.find(r=>r.id===id));assert.deepEqual(ids,recipes.slice().sort((a,b)=>a.requiredLevel-b.requiredLevel||(tab==='material'?m.W.MATERIALS[a.id].name:m.Q.ITEMS[a.id].name).localeCompare(tab==='material'?m.W.MATERIALS[b.id].name:m.Q.ITEMS[b.id].name,'vi')).map(r=>r.id));assert.equal(ids.length,tab==='material'?4:19);for(const id of ids){h.$(`[data-preparation-recipe="${id}"]`).click();assert.doesNotMatch(h.$('.preparation-detail').innerHTML,/undefined|NaN|data-item-art-fallback/);}}}finally{h.window.close()}
});
