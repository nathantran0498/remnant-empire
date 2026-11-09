import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const sandbox={};runInNewContext(readFileSync(new URL('../dist/classes.js',import.meta.url),'utf8'),sandbox);const {CLASSES,statsFor,rawDamage,mitigate,skillList,defaultLoadout,xpRequired}=sandbox.RemnantRules;

test('six classes have distinct growth, three branches, and skills opening at intended levels',()=>{
  assert.equal(Object.keys(CLASSES).length,6);
  for(const [id,cls] of Object.entries(CLASSES)){
    assert.equal(cls.branches.length,3);assert.equal(cls.skills.length,6);assert.equal(new Set(cls.skills.map(skill=>skill.id)).size,6);
    for(const level of [1,5,10,15,20]){const stats=statsFor(id,level);assert.ok(stats.hp>0&&stats.ad>=0&&stats.ap>=0);assert.ok(stats.armor>=0&&stats.resist>=0);assert.equal(stats.maxMana,6);assert.equal(stats.manaRegen,2);assert.ok(defaultLoadout(id,level).length<=3);for(const skill of skillList(id,level)){assert.ok(skill.cost<=6);assert.ok(cls.branches.includes(skill.branch));}}
    const initial=statsFor(id,1),end=statsFor(id,20);assert.ok(end.hp>initial.hp);for(const key of ['ad','ap','armor','resist'])assert.equal(end[key],Math.round((cls.base[key]+19*cls.growth[key])*10)/10);
  }
  assert.ok(statsFor('Paladin',20).hp>statsFor('Fighter',20).hp);assert.ok(statsFor('Rogue',1).move>statsFor('Fighter',1).move);assert.ok(statsFor('Wizard',1).range>statsFor('Warlock',1).range);assert.ok(statsFor('Wizard',20).ap>statsFor('Warlock',20).ap);
});

test('physical and magical portions are resisted independently, including penetration',()=>{
  assert.equal(mitigate({physical:10,magic:10},{armor:100,resist:0}),15);
  assert.equal(mitigate({physical:10,magic:10},{armor:0,resist:100}),15);
  assert.ok(mitigate({physical:100,magic:0},{armor:100,resist:0},.4)>50);
  for(const id of ['Fighter','Rogue','Ranger'])assert.equal(rawDamage(CLASSES[id].basic,statsFor(id,20)).magic,0);
  assert.equal(rawDamage(CLASSES.Wizard.basic,statsFor('Wizard',20)).physical,0);
  const hybrid=rawDamage(CLASSES.Warlock.basic,statsFor('Warlock',20));assert.ok(hybrid.physical>0&&hybrid.magic>0);
});

test('masteries change intended resource rules without exponential base-stat growth',()=>{
  const wizard=skillList('Wizard',20).find(skill=>skill.id==='wizard-meteor');assert.equal(wizard.cost,4);
  assert.equal(skillList('Wizard',10).find(skill=>skill.id==='wizard-meteor').cost,5);
  assert.equal(skillList('Fighter',20).find(skill=>skill.id==='fighter-wind').cd,3);
  assert.equal(statsFor('Rogue',20).critDamage,1.75);assert.equal(statsFor('Rogue',19).critDamage,1.5);
  assert.equal(xpRequired(1),180);assert.equal(xpRequired(20),0);
});
