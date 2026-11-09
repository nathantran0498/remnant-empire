import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const sandbox={};runInNewContext(readFileSync(new URL('../dist/classes.js',import.meta.url),'utf8'),sandbox);
const {CLASSES,STAT_SCHEMA,statsFor,rawDamage,damageRange,mitigate,finalDamageRange,rollInt,hitChance,healingRange,targetAllowed,createTimedEffect,advanceSourceTurn,turnOrder,skillInfo,skillList,defaultLoadout,xpRequired}=sandbox.RemnantRules;

test('all classes expose 14 named attributes, with positive core stats and distinct growth',()=>{
  assert.equal(STAT_SCHEMA.length,14);assert.equal(Object.keys(CLASSES).length,6);
  for(const [id,cls] of Object.entries(CLASSES)){
    assert.equal(cls.branches.length,3);assert.equal(cls.skills.length,6);
    for(const level of [1,5,10,15,20]){
      const stats=statsFor(id,level);
      for(const [key] of STAT_SCHEMA.slice(0,11))assert.ok(stats[key]>0,`${id} Lv.${level} ${key}`);
      assert.ok(stats.critChance>0&&stats.critChance<=100);assert.ok(stats.damageReduction>=0);
      assert.equal(stats.critDamage,125);
      assert.ok(defaultLoadout(id,level).length<=3);
      for(const skill of skillList(id,level)){assert.ok(skill.cost<=stats.energy);assert.ok(cls.branches.includes(skill.branch));}
    }
    assert.ok(statsFor(id,20).health>statsFor(id,1).health);
  }
  assert.ok(statsFor('Paladin',20).health>statsFor('Fighter',20).health);
  assert.ok(statsFor('Rogue',1).speed>statsFor('Fighter',1).speed);
  assert.ok(statsFor('Wizard',20).internalEnergy>statsFor('Fighter',20).internalEnergy);
});

test('damage types use their own resistance before universal damage reduction',()=>{
  assert.equal(mitigate({physical:10},{armor:100,magicResist:0,damageReduction:0}),5);
  assert.equal(mitigate({magic:10},{armor:100,magicResist:0,damageReduction:0}),10);
  assert.equal(mitigate({magic:10},{armor:0,magicResist:100,damageReduction:20}),4);
  assert.equal(mitigate({true:100},{armor:10000,magicResist:10000,damageReduction:20,guard:.95,shield:500,classId:'Paladin'}),80);
  assert.ok(mitigate({physical:100,magic:0},{armor:100,magicResist:0},.4)>50);
  for(const id of ['Fighter','Rogue','Ranger'])assert.equal(rawDamage(CLASSES[id].basic,statsFor(id,20)).magic,0);
  assert.equal(rawDamage(CLASSES.Wizard.basic,statsFor('Wizard',20)).physical,0);
  for(const id of Object.keys(CLASSES))for(const skill of [CLASSES[id].basic,...CLASSES[id].skills]){
    const damage=rawDamage(skill,statsFor(id,20));assert.ok(Object.values(damage).filter(value=>value>0).length<=1,`${id} ${skill.id||'basic'} has one damage type per event.`);
  }
  for(const id of ['Paladin','Warlock']){
    assert.ok(CLASSES[id].skills.some(skill=>skill.physical));assert.ok(CLASSES[id].skills.some(skill=>skill.magic));
  }
});

test('all damaging skills have ordered min/max intervals and roll positive floor integers',()=>{
  for(const id of Object.keys(CLASSES))for(const level of [1,10,20])for(const skill of [CLASSES[id].basic,...skillList(id,level)]){
    const range=damageRange(skill,statsFor(id,level));if(range.max.physical+range.max.magic===0)continue;
    const final=finalDamageRange(range,{armor:30,magicResist:20,damageReduction:12});
    assert.ok(final.min>=1&&final.max>=final.min);
    for(const sample of [0,.1,.5,.9,.999999]){const value=rollInt(final.min,final.max,()=>sample);assert.ok(Number.isInteger(value)&&value>=final.min&&value<=final.max);}
  }
});

test('125% critical means total 125 from 100, with one final floor after all modifiers',()=>{
  const exact=value=>({min:{physical:value,magic:0},max:{physical:value,magic:0}});
  assert.equal(finalDamageRange(exact(100),{},0,1.25).min,125);
  assert.equal(finalDamageRange(exact(10.99),{},0,1.25).min,13);
  const mixed={min:{physical:1.9,magic:1.9},max:{physical:1.9,magic:1.9}};
  assert.equal(finalDamageRange(mixed,{}).min,3);
  assert.equal(finalDamageRange(exact(10.99),{damageReduction:25}).min,8);
  assert.equal(finalDamageRange(exact(.01),{armor:10000,damageReduction:100}).min,1);
});

test('accuracy and evasion form a single opposed hit chance',()=>{
  const ordinary=hitChance({accuracy:80},{evasion:20});assert.equal(ordinary,.8);
  assert.ok(hitChance({accuracy:100},{evasion:20})>ordinary);
  assert.ok(hitChance({accuracy:80},{evasion:40})<ordinary);
  assert.equal(hitChance({accuracy:100000},{evasion:1}),100000/100001);assert.equal(hitChance({accuracy:1},{evasion:100000}),1/100001);
});

test('random bounds are inclusive and direct healing supports self or allies in 3 metres',()=>{
  assert.equal(rollInt(10,13,()=>0),10);assert.equal(rollInt(10,13,()=>.99999),13);
  const heal=skillList('Fighter',1).find(skill=>skill.id==='fighter-wind'),source={id:'A',team:'hero'},ally={id:'B',team:'hero'};
  assert.equal(targetAllowed(heal,source,source,0),true);
  assert.equal(targetAllowed(heal,source,ally,3),true);
  assert.equal(targetAllowed(heal,source,ally,3.01),false);
  assert.equal(targetAllowed(heal,source,{id:'C',team:'enemy'},2),false);
  assert.match(skillInfo(heal,statsFor('Fighter',1)),/Kỹ năng Chủ động — Buff — S\/3 m/);
  const range=healingRange(heal,statsFor('Fighter',1));assert.ok(range.max>range.min&&range.min>0);
});

test('permanent Strength +5 is applied once and is never consumed by effect clocks',()=>{
  const cls=CLASSES.Fighter,stats=statsFor('Fighter',1);
  assert.equal(stats.strength,cls.base.strength+5);
  assert.match(skillInfo(cls.passives[0],stats),/Kỹ năng Bị động.*5 Sức mạnh/);
  const source={id:'A',name:'A',hp:100,turnCount:1,statuses:{},buffs:{},strength:stats.strength};
  for(let count=0;count<5;count++)advanceSourceTurn(source,[source]);
  assert.equal(source.strength,stats.strength);
});

test('stun duration decreases at the caster start, never on cast or recipient turns',()=>{
  const source={id:'A',name:'Caster',hp:100,turnCount:1,statuses:{},buffs:{}},target={id:'B',hp:100,turnCount:0,statuses:{},buffs:{}};
  target.statuses.stun=createTimedEffect(source,{turns:3});assert.equal(target.statuses.stun.turns,3);
  for(let index=0;index<3;index++)advanceSourceTurn(target,[source,target]);assert.equal(target.statuses.stun.turns,3);
  advanceSourceTurn(source,[source,target]);assert.equal(target.statuses.stun.turns,2);
  advanceSourceTurn(target,[source,target]);assert.equal(target.statuses.stun.turns,2);
  advanceSourceTurn(source,[source,target]);assert.equal(target.statuses.stun.turns,1);
  advanceSourceTurn(source,[source,target]);assert.equal(target.statuses.stun,undefined);
});

test('a 3-turn regeneration buff ticks on the next three owner turns and then expires',()=>{
  const source={id:'A',name:'A',hp:1,maxhp:100,turnCount:7,statuses:{},buffs:{}};
  source.buffs.regen=createTimedEffect(source,{turns:3,healing:{min:12,max:18}});
  assert.equal(source.hp,1);assert.equal(source.buffs.regen.turns,3);
  const values=[];const callbacks={tick(unit,key,effect){if(key==='regen'){unit.hp+=15;values.push(effect.turns);}}};
  advanceSourceTurn(source,[source],callbacks);assert.equal(source.hp,16);assert.equal(source.buffs.regen.turns,2);
  advanceSourceTurn(source,[source],callbacks);assert.equal(source.hp,31);
  advanceSourceTurn(source,[source],callbacks);assert.equal(source.hp,46);assert.equal(source.buffs.regen,undefined);
  assert.deepEqual(values,[3,2,1]);
});

test('different casters advance only their own effects; refreshing adopts the latest source',()=>{
  const a={id:'A',name:'A',hp:100,turnCount:1,statuses:{},buffs:{}},c={id:'C',name:'C',hp:100,turnCount:4,statuses:{},buffs:{}},b={id:'B',hp:100,statuses:{},buffs:{}};
  b.statuses.stun=createTimedEffect(a,{turns:3});b.statuses.slow=createTimedEffect(c,{turns:2});
  advanceSourceTurn(c,[a,b,c]);assert.equal(b.statuses.stun.turns,3);assert.equal(b.statuses.slow.turns,1);
  b.statuses.stun=createTimedEffect(c,{turns:2});advanceSourceTurn(a,[a,b,c]);assert.equal(b.statuses.stun.turns,2);
  advanceSourceTurn(c,[a,b,c]);assert.equal(b.statuses.stun.turns,1);assert.equal(b.statuses.slow,undefined);
});

test('agility determines initiative independently of metres of movement',()=>{
  const highSpeed={id:'slow-order',agility:5,speed:10},highAgility={id:'fast-order',agility:15,speed:3},tie={id:'tie',agility:15,speed:20};
  assert.deepEqual(Array.from(turnOrder([highSpeed,highAgility,tie]),actor=>actor.id),['fast-order','tie','slow-order']);
});

test('level alone does not grant unlearned masteries or change the critical baseline',()=>{
  assert.equal(skillList('Wizard',20).find(skill=>skill.id==='wizard-meteor').cost,5);
  assert.equal(skillList('Fighter',20).find(skill=>skill.id==='fighter-wind').cd,4);
  assert.equal(statsFor('Rogue',20).critDamage,125);assert.equal(statsFor('Rogue',19).critDamage,125);
  assert.equal(xpRequired(1),180);assert.equal(xpRequired(20),0);
});
