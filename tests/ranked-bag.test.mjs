import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
import {setup} from './helpers.mjs';
const key='remnant-character-v4';
const fixture=()=>({version:10,name:'Astra',classId:'Fighter',level:35,relz:10000,inventoryVersion:1,gearCounts:{},opening:{completed:true},consumables:{heal:8,energy:1,'ginger-tea':6},itemLoadout:['heal','heal','ginger-tea','energy'],companions:{activeId:'samaira',roster:{samaira:{unlocked:true,level:35,ranks:{},loadout:[null,null,null,null]}}}});

test('ranked uses actual slots and stock, with independent per-name team limits',()=>{
 const {P,Q,K}=model(),p=Q.normalize(P.normalizeProgress(fixture())),m={};
 assert.equal(K.CONSUMABLE_LIMIT,3);
 for(const slot of [0,1,0])assert.equal(K.consumeFromBag(p,m,slot),true);
 assert.equal(p.consumables.heal,5);assert.equal(m.itemUses.heal,3);
 assert.equal(K.consumeFromBag(p,m,1),false);assert.equal(p.consumables.heal,5);
 assert.equal(K.consumeFromBag(p,m,3),true);assert.equal(K.consumeFromBag(p,m,3),false);
 assert.equal(p.consumables.energy,0);assert.equal(m.itemUses.energy,1);
 assert.equal(K.consumeFromBag(p,m,2,29),false);assert.equal(p.consumables['ginger-tea'],6);
 for(let i=0;i<3;i++)assert.equal(K.consumeFromBag(p,m,2,35),true);
 assert.equal(K.consumeFromBag(p,m,2),false);assert.equal(p.consumables['ginger-tea'],3);
 assert.equal(K.consumeFromBag(p,null,0),false);
 assert.equal(K.consumeFromBag(p,{},8),false);
 const empty=Q.normalize(P.normalizeProgress({...fixture(),consumables:{},itemLoadout:[null,null,null,null]}));
 assert.equal(Q.ability(empty,0),null);assert.equal(K.consumeFromBag(empty,{},0),false);
 // The usual PvE inventory consumption has no ranked allowance.
 for(let i=0;i<4;i++)assert.equal(Q.consume(p,0),true);
 assert.equal(p.consumables.heal,1);
});

test('planning is read-only, rival allowances are separate, legacy uses survive serialization',()=>{
 const {P,Q,K,R,C}=model(),p=Q.normalize(P.normalizeProgress(fixture())),m={player:p},item=Q.ability(p,0);
 const a=C.makeActor(R.statsFor('Fighter',35),{id:'a',team:'enemy',x:1,y:0}),b=C.makeActor(R.statsFor('Fighter',35),{id:'b',team:'hero',x:0,y:0});
 a.basic=R.basicAttack('Fighter');a.hp=1;a.bonus=true;
 const before=plain(m);assert.ok(K.consumablePlan(a,[b],m));assert.deepEqual(plain(m),before);
 for(let i=0;i<3;i++)assert.equal(K.spendConsumable(m,item,true),true);
 assert.equal(K.spendConsumable(m,item,true),false);assert.equal(K.consumableRemaining(m,item),3);
 assert.equal(K.spendConsumable(m,{itemId:'unknown'}),false);
 const legacy={player:p,medicineUses:2,foodUses:1},bag=K.medicineProfile(p.level,{...R.statsFor(p.classId,p.level),classId:p.classId});
 assert.equal(K.consumableRemaining(legacy,Q.ability(bag,0)),1);
 assert.equal(K.consumableRemaining(legacy,Q.ability(bag,2)),2);
 assert.equal(K.spendConsumable(legacy,Q.ability(bag,0)),true);
 assert.equal(K.consumableRemaining(plain(legacy),Q.ability(bag,0)),0);
});

for(const standalone of [false,true])test(`ranked bag slots, shared companion cap and reload persistence (${standalone?'packaged':'modules'})`,async()=>{
 const m=model(),saved=m.Q.normalize(m.P.normalizeProgress(fixture()));m.K.match(saved,()=>.1);
 const h=setup({create:false,battle:false,standalone,saved:plain(saved)});let resumed;
 try{
  const {RemnantGame:G,RemnantRanked:K,RemnantCombat:C}=h.window,actors=[],make=C.makeActor;
  C.makeActor=(...args)=>{const a=make(...args);actors.push(a);return a;};
  h.rules.CLASSES.Fighter.base.agility=100000;h.window.RemnantCompanions.CATALOG.samaira.base.agility=90000;
  h.$('#continue-character').click();G.navigate('ranked');
  assert.match(h.$('#ranked-view').textContent,/Túi đồ/);h.$('#ranked-match').click();await h.ready();
  const hero=actors.findLast(a=>a.id==='hero');hero.hp=1;G.navigate('battle');
  assert.equal(h.$('[data-id="item-0"] .item-count').textContent,'3');
  assert.equal(h.$('[data-id="item-3"] .item-count').textContent,'1');
  await h.act('item-0');hero.bonus=true;hero.hp=1;G.navigate('battle');await h.act('item-1');
  let current=JSON.parse(h.window.localStorage.getItem(key));assert.equal(current.consumables.heal,6);assert.equal(current.ranked.current.itemUses.heal,2);
  h.$('#end-turn').click();await h.ready();assert.equal(h.$('#hero-name').textContent,'Samaira Raven');
  const sam=actors.findLast(a=>a.companionId==='samaira'&&a.team==='hero');sam.hp=1;G.navigate('battle');await h.act('item-0');
  sam.bonus=true;G.navigate('battle');assert.equal(h.$('[data-id="item-1"]').disabled,true);assert.equal(h.$('[data-id="item-1"] .item-count').textContent,'0');
  assert.match(h.$('[data-id="item-1"]').dataset.tooltipNote,/Đã dùng hết 3/);
  await h.act('item-2');current=JSON.parse(h.window.localStorage.getItem(key));
  assert.equal(current.consumables.heal,5);assert.equal(current.consumables['ginger-tea'],5);
  assert.equal(current.ranked.current.snapshot.itemUses.heal,3);assert.equal(current.ranked.current.snapshot.itemUses['ginger-tea'],1);
  // A checkpoint just before the last use must not restore its older allowance.
  current.ranked.current.snapshot.itemUses.heal=2;
  resumed=setup({create:false,battle:false,standalone,saved:current});resumed.$('#continue-character').click();await resumed.ready();
  assert.equal(resumed.$('[data-id="item-0"] .item-count').textContent,'0');assert.equal(resumed.$('[data-id="item-2"] .item-count').textContent,'2');
  resumed.$('#leave-battle').click();const settled=JSON.parse(resumed.window.localStorage.getItem(key));
  assert.equal(settled.consumables.heal,5);assert.equal(settled.consumables['ginger-tea'],5);
  const next=K.match(settled,()=>.2);assert.equal(K.consumableRemaining(next,{itemId:'heal'}),3);
 }finally{h.window.close();resumed?.window.close();}
});

test('a missing ranked loadout stays empty instead of receiving free supplies',async()=>{
 const {P,Q,K}=model(),p=Q.normalize(P.normalizeProgress({...fixture(),consumables:{},itemLoadout:[null,null,null,null]}));K.match(p,()=>.1);K.ready(p);
 const h=setup({create:false,battle:false,saved:plain(p)});try{h.$('#continue-character').click();await h.ready();assert.equal(h.$('.item-slot button[data-id]'),null);}finally{h.window.close();}
});
