import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const context={};for(const file of ['effects','classes','skills','gear-data','progression','combat'])runInNewContext(readFileSync(new URL(`../dist/${file}.js`,import.meta.url),'utf8'),context);
const P=context.RemnantProgression,R=context.RemnantRules;
const make=(classId='Fighter',level=1)=>P.normalizeProgress({name:'Astra',classId,level,xp:0});
const plain=value=>JSON.parse(JSON.stringify(value));

test('all six rarity multipliers scale original primary stats and keep the exact combined affix counts',()=>{
  const multipliers=[1,1.1,1.21,1.42,1.66,1.93],counts=[0,1,2,3,4,5];
  const catalog=P.standardItems();
  for(const item of catalog){
    const index=P.RARITIES.findIndex(r=>r.id===item.rarity),rarity=P.RARITIES[index],common=catalog.find(i=>i.templateId===item.templateId&&i.rarity==='Common');
    assert.equal(rarity.multiplier,multipliers[index]);assert.equal(item.affixes.length+Number(!!item.special),counts[index]);assert.equal(item.affixes.length,[0,1,2,2,3,4][index]);assert.equal(Number(!!item.special),Number(index>=3));
    for(const [key,value] of Object.entries(common.primary))assert.equal(item.primary[key],R.round2(value*multipliers[index]));
    assert.equal(new Set(item.affixes.map(a=>a.stat)).size,item.affixes.length);
    for(const affix of item.affixes){const rule=P.AFFIX_POOL.find(r=>r.stat===affix.stat),[min,max]=index>=4?rule.high:rule.low;assert.equal(affix.kind,rule.kind);assert.ok(affix.value>=min&&affix.value<=max);}
    if(item.special){assert.ok(item.special.chance>=2&&item.special.chance<=5);assert.ok(P.CORE_EFFECTS[item.special.effect]);}
    assert.deepEqual(plain(P.inventoryFor('Fighter').find(i=>i.id===item.id)),plain(item),'Opening a menu must never reroll an item.');
  }
});
test('percentage stats add to 115, avoid compounding, and percentage-point stats add directly',()=>{
  const item=affixes=>({primary:{},affixes});
  const base={strength:100,health:100,energy:10,critChance:8,critDamage:125,damageReduction:2};
  const totals=P.sumStats(base,[item([{stat:'strength',kind:'percent',value:10},{stat:'critChance',kind:'points',value:5}]),item([{stat:'strength',kind:'percent',value:5},{stat:'critChance',kind:'points',value:10},{stat:'omniVamp',kind:'points',value:3}])]);
  assert.equal(totals.strength,115);assert.equal(totals.critChance,23);assert.equal(totals.critDamage,125);assert.equal(totals.omniVamp,3);assert.equal(base.strength,100);
});
test('class restrictions and save validation reject a foreign weapon and a mismatched slot',()=>{
  const p=make('Wizard',10);p.gearCounts=Object.fromEntries(P.standardItems().filter(i=>i.classes.includes('Wizard')).map(i=>[i.id,1]));const foreign=P.inventoryFor('Wizard').find(i=>i.classes.length===1&&i.classes[0]==='Fighter');
  assert.equal(P.compatible(foreign,p),false);
  const valid=P.inventoryInSlot(p,'weapon')[0];p.equipment={weapon:foreign.id,boots:valid.id};
  assert.deepEqual(plain(P.normalizeProgress(p).equipment),{});
  for(const slot of P.SLOTS){assert.ok(P.inventoryInSlot(p,slot.id).length>=6);assert.ok(P.inventoryInSlot(p,slot.id).every(i=>P.compatible(i,p,slot.id)));}
});
test('level 1 starts with exactly one point and neither starting skill learned; learning one spends it',()=>{
 for(const id of Object.keys(R.CLASSES)){const p=make(id),first=P.nodesFor(id)[0],second=P.nodesFor(id)[1];assert.equal(P.skillPoints(p),1);assert.equal(P.rankOf(p,first.id),0);assert.equal(P.rankOf(p,second.id),0);assert.ok(P.learn(p,second.id));assert.equal(P.skillPoints(p),0);assert.equal(P.learn(p,first.id),false);assert.equal(p.loadout[0],second.id);}
});
test('rank cap, prerequisites, point budget and save replay resist overspending',()=>{
 const p=make('Wizard',5);assert.equal(P.learn(p,'wizard-frost'),false);for(let n=0;n<5;n++)assert.ok(P.learn(p,'wizard-fire'));assert.equal(P.learn(p,'wizard-fire'),false);assert.equal(P.skillPoints(p),0);assert.equal(P.learn(p,'wizard-frost'),false);
 const restored=P.normalizeProgress({...p,level:1,ranks:Object.fromEntries(P.nodesFor('Wizard').map(n=>[n.id,5]))});assert.ok(P.spentPoints(restored)<=1);assert.equal(P.rankOf(restored,'wizard-meteor'),0);
});
test('level30 tree has 11 nodes, one or two at every milestone; no innate stat passive',()=>{
 for(const id of Object.keys(R.CLASSES)){const p=make(id,30),base=R.statsFor(id,30),stats=P.characterStats(p);assert.equal(P.nodesFor(id).length,11);for(const lv of [1,5,10,15,20,25,30]){const count=P.nodesFor(id).filter(n=>n.level===lv).length;assert.ok(count>=1&&count<=2);}assert.equal(stats.strength,base.strength);assert.equal(stats.innerPower,base.innerPower);assert.equal(stats.damageReduction,0);assert.equal(stats.omniVamp,0);}
});
test('learned passives alone grant permanent Strength, Inner Power, health, regeneration and Paladin DR',()=>{
 const cases=[['Fighter','fighter-wind','fighter-strength','strength',5],['Wizard','wizard-fire','wizard-inner-fire','innerPower',5],['Paladin','paladin-shield','paladin-blessing','health',20]];
 for(const [id,required,passive,key,delta] of cases){const p=make(id,30),before=P.characterStats(p)[key];P.learn(p,required);P.learn(p,passive);assert.equal(P.characterStats(p)[key],before+delta);assert.equal(P.characterStats(P.normalizeProgress(p))[key],before+delta);}
 const p=make('Paladin',30);for(const id of ['paladin-shield','paladin-blessing','paladin-resilience'])assert.ok(P.learn(p,id));assert.equal(P.characterStats(p).damageReduction,.5);
});
test('old saves refund all old skills and preserve identity and XP while removing prototype gear; new saves keep exact nullable loadout',()=>{
 const old={version:6,name:'Astra',classId:'Rogue',level:15,xp:12,ranks:{'rogue-expose':5},loadout:['rogue-expose','rogue-ambush'],equipment:{weapon:'Rogue-weapon-Epic-0'}},p=P.normalizeProgress(old);assert.equal(p.refundedSkills,true);assert.equal(p.xp,12);assert.equal(p.equipment.weapon,undefined);assert.equal(P.skillPoints(p),15);assert.deepEqual(plain(p.loadout),[null,null,null,null]);P.learn(p,'rogue-dagger');p.loadout=[null,null,'rogue-dagger',null];assert.deepEqual(plain(P.normalizeProgress(p).loadout),[null,null,'rogue-dagger',null]);
});
test('stat display floors ordinary values and uses one decimal for percentages; equipment is the source of OmniVamp',()=>{
 assert.equal(P.formatStat('strength',115.99),'115');assert.equal(P.formatStat('speed',5.99),'5 m');for(const key of P.RATE_KEYS)assert.equal(P.formatStat(key,12.38),'12.4%');assert.equal(P.formatStat('omniVamp',0),'0.0%');const p=make('Fighter',30),item=P.standardItems().find(i=>i.classes.includes('Fighter')&&i.affixes.some(a=>a.stat==='omniVamp'));p.gearCounts[item.id]=1;p.equipment[item.slot]=item.id;assert.equal(P.characterStats(p).omniVamp,item.affixes.find(a=>a.stat==='omniVamp').value);assert.equal(P.characterStats(p).damageReduction,0);
});

test('Wizard branch changes preserve valid learned builds and refund incompatible old ranks without charging Relz',()=>{
 const old={version:10,inventoryVersion:1,classId:'Wizard',level:15,xp:12,relz:5800,ranks:{'wizard-fire':1,'wizard-frost':3,'wizard-shock':1},loadout:['wizard-fire','wizard-frost','wizard-shock',null]};
 const refunded=P.normalizeProgress(old);assert.equal(refunded.refundedSkills,true);assert.equal(refunded.relz,5800);assert.equal(refunded.xp,12);assert.deepEqual(plain(refunded.ranks),{'wizard-fire':1});assert.equal(P.skillPoints(refunded),14);assert.deepEqual(plain(refunded.loadout),['wizard-fire',null,null,null]);assert.equal(P.learn(refunded,'wizard-frost'),false);assert.ok(P.learn(refunded,'wizard-shield'));assert.ok(P.learn(refunded,'wizard-frost'));
 const valid={...old,ranks:{'wizard-fire':1,'wizard-shield':1,'wizard-frost':2,'wizard-inner-fire':2,'wizard-shock':1,'wizard-poison-pool':1},loadout:['wizard-fire','wizard-frost','wizard-shock','wizard-poison-pool']},restored=P.normalizeProgress(valid);assert.deepEqual(plain(restored.ranks),valid.ranks);assert.deepEqual(plain(restored.loadout),valid.loadout);assert.equal(restored.relz,5800);assert.equal(P.skillPoints(restored),7);
});
