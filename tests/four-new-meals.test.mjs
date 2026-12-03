import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
import {setup} from './helpers.mjs';
const recipes={
 'ginger-tea':{level:30,ingredients:{'energy-herb':3,ginger:2,'refined-sugar':1}},
 'honey-corn-cake':{level:35,ingredients:{corn:3,flour:2,honey:2}},
 'dried-fruit-cookie':{level:40,ingredients:{'dried-fruit':2,flour:2,'refined-sugar':1,honey:1}},
 'mushroom-porridge':{level:40,ingredients:{'rice-grain':2,'forest-mushroom':3,'healing-herb':2,'mineral-salt':1}}
};
const seed=()=>({version:10,name:'Bếp Mới',classId:'Fighter',level:45,inventoryVersion:1,opening:{completed:true,index:4},quests:{entries:{'cooking-introduction':{status:'active'}}},world:{zoneId:'solgaard',positions:{solgaard:{x:24.3,y:32.7}}}});
function actor(){const m=model(),a=m.C.makeActor({...m.R.statsFor('Fighter',45),health:1000,energy:100,internalEnergy:8,accuracy:25,magicResist:100,critDamage:125},{id:'a',team:'hero',x:0,y:0,hp:400,mana:20}),ctx={actors:[a],random:()=>0,emit(){}};return {...m,a,ctx};}
function eat(m,id){m.C.resolveCast(m.a,{...m.Q.ITEMS[id],id:'item-0',kind:'self',activation:'item'},[],m.ctx);}
function finish(m){m.C.endTurn(m.a,m.ctx);for(let i=0;i<2;i++){m.C.startTurn(m.a,m.ctx);m.C.endTurn(m.a,m.ctx);}}

test('four approved recipes consume exact inputs, enforce levels and persist as consumable meals',()=>{
 const m=model(),{Q,P,W}=m,p=Q.normalize(P.normalizeProgress(seed()));p.world=W.normalize(p.world);
 for(const [id,expected]of Object.entries(recipes)){const recipe=Q.PREPARATION_RECIPES.find(r=>r.id===id);assert.equal(recipe.requiredLevel,expected.level);assert.deepEqual(plain(recipe.ingredients),expected.ingredients);p.world.materials={...expected.ingredients};assert.ok(Q.prepare(p,id));assert.equal(p.consumables[id],1);for(const key of Object.keys(expected.ingredients))assert.equal(p.world.materials[key],0);assert.ok(Q.assign(p,0,id));assert.equal(Q.ability(p,0).type,'bonus');assert.match(m.I.consumable(id),/item-hearth-meals.webp/);p.level=expected.level-1;assert.match(Q.preparationReason(p,id),/Lv/);p.level=45;}
 const saved=Q.normalize(P.normalizeProgress(plain(p)));for(const id of Object.keys(recipes))assert.equal(saved.consumables[id],1);
});

test('tea, cookies and porridge recover immediately, replace the prior meal and expire their stat buffs',()=>{
 const m=actor(),{a,C,R,ctx}=m;eat(m,'ginger-tea');assert.equal(a.mana,28);assert.equal(R.effectiveStat(a,'internalEnergy'),10);eat(m,'dried-fruit-cookie');assert.equal(a.mana,38);assert.equal(R.effectiveStat(a,'internalEnergy'),8);assert.equal(R.effectiveStat(a,'critDamage'),135);eat(m,'mushroom-porridge');assert.equal(a.hp,425);assert.equal(R.effectiveStat(a,'critDamage'),125);assert.equal(R.effectiveStat(a,'magicResist'),115);assert.equal(Object.values(a.buffs).filter(e=>e.food).length,1);finish(m);assert.equal(R.effectiveStat(a,'magicResist'),100);assert.equal(a.buffs.foodMushroomPorridge,undefined);
 a.statuses.disease={};const hp=a.hp;eat(m,'mushroom-porridge');assert.equal(a.hp,hp);assert.equal(R.effectiveStat(a,'magicResist'),115);
});

test('corn shield refreshes without stacking, absorbs damage and keeps accuracy after the shield breaks',()=>{
 const m=actor(),{a,C,R,ctx}=m;eat(m,'honey-corn-cake');assert.equal(a.shield,80);assert.equal(a.buffs.foodCornCake.amount,80);assert.equal(R.effectiveStat(a,'accuracy'),30);eat(m,'honey-corn-cake');a.buffs.absent=null;assert.equal(a.shield,80);C.damage(a,30,{type:'true'},ctx);assert.equal(a.hp,400);assert.equal(a.shield,50);assert.equal(a.buffs.foodCornCake.amount,50);C.damage(a,70,{type:'true'},ctx);assert.equal(a.hp,380);assert.equal(a.shield,0);assert.equal(R.effectiveStat(a,'accuracy'),30);assert.match(m.E.details(a.buffs.foodCornCake),/Khiên 0/);delete a.buffs.absent;finish(m);assert.equal(R.effectiveStat(a,'accuracy'),25);
});

test('replacing food removes only its remaining shield; other shields and their expirations remain independent',()=>{
 let m=actor();m.C.shield(m.a,m.a,100,4,m.ctx);eat(m,'honey-corn-cake');assert.equal(m.a.shield,180);m.C.damage(m.a,30,{type:'true'},m.ctx);eat(m,'ginger-tea');assert.equal(m.a.shield,100);assert.equal(m.a.buffs.foodCornCake,undefined);assert.ok(m.a.buffs.shield);
 m=actor();m.C.shield(m.a,m.a,100,1,m.ctx);eat(m,'honey-corn-cake');m.C.endTurn(m.a,m.ctx);m.C.startTurn(m.a,m.ctx);m.C.endTurn(m.a,m.ctx);assert.equal(m.a.shield,80);m.C.startTurn(m.a,m.ctx);m.C.endTurn(m.a,m.ctx);assert.equal(m.a.shield,0);assert.equal(m.a.buffs.foodCornCake,undefined);
});

for(const standalone of [false,true])test(`all new meals remain usable at full HP/mana, consume Bonus Action and display the corn shield (${standalone?'packaged':'modules'})`,async()=>{
 const m=model(),p=m.Q.normalize(m.P.normalizeProgress(seed()));p.consumables=Object.fromEntries(Object.keys(recipes).map(id=>[id,1]));p.itemLoadout=['honey-corn-cake','ginger-tea','dried-fruit-cookie','mushroom-porridge'];const h=setup({create:false,battle:false,saved:plain(p),standalone});try{const actors=[],C=h.window.RemnantCombat,make=C.makeActor;C.makeActor=(...args)=>{const a=make(...args);actors.push(a);return a;};h.rules.CLASSES.Fighter.base.agility=100000;h.$('#continue-character').click();h.window.RemnantGame.navigate('battle');await h.ready();const a=actors.findLast(a=>a.id==='hero'),hp=a.hp;await h.act('item-0');assert.equal(a.bonus,false);assert.equal(a.shield,Math.floor(a.maxhp*.08));assert.equal(h.$('#hero-hp-fill').parentElement.querySelector('.shield-fill').hidden,false);a.bonus=true;h.window.RemnantGame.navigate('battle');await h.act('item-1');assert.equal(a.shield,0);assert.equal(h.$('#hero-hp-fill').parentElement.querySelector('.shield-fill').hidden,true);a.bonus=true;h.window.RemnantGame.navigate('battle');await h.act('item-2');a.bonus=true;h.window.RemnantGame.navigate('battle');await h.act('item-3');assert.equal(a.hp,hp);assert.ok(a.buffs.foodMushroomPorridge);const stored=JSON.parse(h.window.localStorage.getItem('remnant-character-v4'));for(const id of Object.keys(recipes))assert.equal(stored.consumables[id],0);}finally{h.window.close()}
});
