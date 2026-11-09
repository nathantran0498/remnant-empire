import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const context={};for(const file of ['classes','progression'])runInNewContext(readFileSync(new URL(`../dist/${file}.js`,import.meta.url),'utf8'),context);
const P=context.RemnantProgression,R=context.RemnantRules;
const make=(classId='Fighter',level=1)=>P.normalizeProgress({name:'Astra',classId,level,xp:0});
const plain=value=>JSON.parse(JSON.stringify(value));

test('all six rarity multipliers scale original primary stats and keep the exact combined affix counts',()=>{
  const multipliers=[1,1.1,1.21,1.42,1.66,1.93],counts=[0,0,1,2,3,4];
  for(const classId of Object.keys(R.CLASSES))for(const slot of P.SLOTS)for(const [index,rarity] of P.RARITIES.entries()){
    const common=P.createItem(classId,slot.id,'Common'),item=P.createItem(classId,slot.id,rarity.id);
    assert.equal(rarity.multiplier,multipliers[index]);assert.equal(item.affixes.length+Number(!!item.special),counts[index]);
    for(const [key,value] of Object.entries(common.primary))assert.equal(item.primary[key],R.round2(value*multipliers[index]));
    assert.equal(new Set(item.affixes.map(a=>a.stat)).size,item.affixes.length);
    for(const affix of item.affixes){const rule=P.AFFIX_POOL.find(r=>r.stat===affix.stat),[min,max]=index>=4?rule.high:rule.low;assert.equal(affix.kind,rule.kind);assert.ok(affix.value>=min&&affix.value<=max);}
    if(item.special){assert.ok(item.special.chance>=2&&item.special.chance<=5);assert.ok(P.CORE_EFFECTS[item.special.effect]);}
    assert.deepEqual(plain(P.createItem(classId,slot.id,rarity.id)),plain(item),'Opening a menu must never reroll an item.');
  }
});
test('percentage stats add to 115, avoid compounding, and percentage-point stats add directly',()=>{
  const item=affixes=>({primary:{},affixes});
  const base={strength:100,health:100,energy:10,critChance:8,critDamage:125,damageReduction:2};
  const totals=P.sumStats(base,[item([{stat:'strength',kind:'percent',value:10},{stat:'critChance',kind:'points',value:5}]),item([{stat:'strength',kind:'percent',value:5},{stat:'critChance',kind:'points',value:10},{stat:'omniVamp',kind:'points',value:3}])]);
  assert.equal(totals.strength,115);assert.equal(totals.critChance,23);assert.equal(totals.critDamage,125);assert.equal(totals.omniVamp,3);assert.equal(base.strength,100);
});
test('class restrictions and save validation reject a foreign weapon and a mismatched slot',()=>{
  const p=make('Wizard',10),foreign=P.inventoryFor('Wizard').find(i=>i.classes.length===1&&i.classes[0]==='Fighter');
  assert.equal(P.compatible(foreign,p),false);
  const valid=P.inventoryInSlot(p,'weapon')[0];p.equipment={weapon:foreign.id,boots:valid.id};
  assert.deepEqual(plain(P.normalizeProgress(p).equipment),{});
  for(const slot of P.SLOTS)assert.equal(P.inventoryInSlot(p,slot.id).length,6);
});
test('one point per level, free starting abilities, prerequisites, rank 5 cap, and save replay cannot overspend',()=>{
  const p=make('Wizard',5);assert.equal(P.skillPoints(p),5);assert.equal(P.rankOf(p,'wizard-fire'),1);assert.equal(P.rankOf(p,'wizard-shield'),1);
  assert.equal(P.learn(p,'wizard-meteor'),false);for(let i=0;i<4;i++)assert.equal(P.learn(p,'wizard-fire'),true);
  assert.equal(P.rankOf(p,'wizard-fire'),5);assert.equal(P.learn(p,'wizard-fire'),false);assert.equal(P.skillPoints(p),1);
  assert.equal(P.learn(p,'Wizard-training'),true);assert.equal(P.skillPoints(p),0);assert.equal(P.learn(p,'wizard-frost'),false);
  const invalid=P.normalizeProgress({...p,level:1,ranks:Object.fromEntries(P.nodesFor('Wizard').map(n=>[n.id,5]))});
  assert.ok(P.spentPoints(invalid)<=1);assert.equal(P.rankOf(invalid,'wizard-meteor'),0);assert.equal(P.rankOf(invalid,'Wizard-training'),0);
});
test('every class has only one or two new nodes at each five-level milestone and all ranks scale real abilities',()=>{
  for(const classId of Object.keys(R.CLASSES)){
    const p=make(classId,20),nodes=P.nodesFor(classId);assert.equal(nodes.length,9);
    for(const level of [1,5,10,15,20]){const count=nodes.filter(n=>n.level===level).length;assert.ok(count>=1&&count<=2);}
    const active=nodes.find(n=>n.activation==='active'),one=P.abilityFor(p,active.id,1),five=P.abilityFor(p,active.id,5),stats=P.characterStats(p);
    assert.equal(one.cost,five.cost);assert.equal(one.cd,five.cd);
    const a=R.rawDamage(one,stats),b=R.rawDamage(five,stats);assert.ok(b.physical+b.magic>a.physical+a.magic);
    const training=nodes.find(n=>n.bonus);p.ranks[training.id]=1;
    const raised=P.characterStats(p);assert.ok(Object.keys(training.bonus).some(key=>raised[key]>stats[key]));
  }
});
test('canonical core effects preserve source-owned duration and target-start periodic policy for use by skills or gear',()=>{
  const source={id:'hero',name:'Astra',turnCount:3},target={hp:100,statuses:{},buffs:{}};
  for(const id of ['freeze','poison','bleed','burn','armorBreak','resistBreak','silence','disease']){
    const effect=P.coreStatus(id,source);assert.equal(effect.sourceId,'hero');assert.equal(effect.turns,1);assert.equal(effect.lastSourceTurn,3);assert.equal(effect.coreEffect,id);
    if(['poison','bleed','burn'].includes(id))assert.equal(effect.tickOn,'targetStart');
    target.statuses[effect.type]=effect;
  }
  R.advanceSourceTurn(source,[target]);assert.equal(Object.keys(target.statuses).length,0);
  assert.equal(P.CORE_EFFECTS.poison.healthRatio,.04);assert.equal(P.CORE_EFFECTS.bleed.damageType,'physical');assert.equal(P.CORE_EFFECTS.burn.healthRatio,.01);assert.equal(P.CORE_EFFECTS.reflect.ratio,.15);assert.equal(P.CORE_EFFECTS.energyRestore.ratio,.1);
});
test('stat display floors positive points and meters, while all percentages use exactly one decimal',()=>{
  assert.equal(P.formatStat('strength',115.99),'115');assert.equal(P.formatStat('speed',5.99),'5 m');
  for(const key of P.RATE_KEYS)assert.match(P.formatStat(key,12.38),/^12\.4%$/);
  assert.equal(P.formatStat('omniVamp',0),'0.0%');
});
test('utility abilities improve by rank without making crowd-control last longer',()=>{
  for(const [classId,id,key] of [['Rogue','rogue-step','extraMove'],['Rogue','rogue-ambush','ambushDamage'],['Fighter','fighter-guard','guard'],['Warlock','warlock-convert','manaGain']]){
    const p=make(classId,20);assert.ok(P.abilityFor(p,id,5)[key]>P.abilityFor(p,id,1)[key]);
  }
  const p=make('Paladin',20);assert.ok(P.abilityFor(p,'paladin-aura',5).aura.power>P.abilityFor(p,'paladin-aura',1).aura.power);assert.equal(P.abilityFor(p,'paladin-bash',5).status.turns,1);
});
test('learned capstone ranks apply critical and resource advantages instead of granting them from level alone',()=>{
  function buy(p,id,rank=1){const node=P.nodesFor(p.classId).find(n=>n.id===id);for(const [required,n] of node.prereqs)buy(p,required,n);while(P.rankOf(p,id)<rank)assert.equal(P.learn(p,id),true,P.learnReason(p,node));}
  const rogue=make('Rogue',20);assert.equal(P.characterStats(rogue).critDamage,125);buy(rogue,'Rogue-mastery20',5);assert.equal(P.characterStats(rogue).critDamage,150);
  const wizard=make('Wizard',20);assert.equal(P.abilityFor(wizard,'wizard-meteor').cost,5);buy(wizard,'Wizard-mastery20');assert.equal(P.abilityFor(wizard,'wizard-meteor').cost,4);
  const fighter=make('Fighter',20);assert.equal(P.abilityFor(fighter,'fighter-wind').cd,4);buy(fighter,'Fighter-mastery20');assert.equal(P.abilityFor(fighter,'fighter-wind').cd,3);
});
