import test from 'node:test';
import assert from 'node:assert/strict';
import {harness} from './model.mjs';
function scenario(amount=50){const h=harness('Warlock'),{a,b,C,ctx,actors}=h;a.hp=100;a.maxhp=1000;a.omniVamp=10;a.baseStats.critChance=0;ctx.random=()=>.5;b.hp=b.maxhp=1000;const other=C.makeActor({...b.baseStats,health:1000},{id:'other',name:'Other',team:'enemy',x:1,y:1});actors.push(other);return {...h,other,ability:{id:'vamp-test',name:'Thử hút máu',activation:'active',kind:'area',radius:3,range:4,damageType:'true',true:{min:{base:amount},max:{base:amount}}}};}
const healing=h=>h.events.filter(e=>e.event==='heal'&&e.kind==='lifesteal');

test('user example: 10% omni-vamp heals 3 from 50+50 damage, but 5 from an AOE hitting only one target',()=>{
 for(const count of [1,2]){const h=scenario(),{C,a,b,other,ability,ctx}=h,r=C.resolveCast(a,ability,count===1?[b]:[b,other],ctx);assert.equal(r.hpDamage,count*50);assert.equal(healing(h).length,1);assert.equal(healing(h)[0].amount,count===1?5:3);assert.equal(a.hp,count===1?105:103);assert.equal(healing(h)[0].sources.length,count);}
});
test('sum and floor once per cast rather than once per target; three targets still use 33%, not repeated reductions',()=>{
 const h=scenario(19),{C,a,b,other,ability,ctx,actors}=h,third=C.makeActor({...b.baseStats,health:1000},{id:'third',team:'enemy'});actors.push(third);let r=C.resolveCast(a,ability,[b,other],ctx);assert.equal(r.hpDamage,38);assert.equal(healing(h)[0].amount,1);h.events.length=0;r=C.resolveCast(a,ability,[b,other,third],ctx);assert.equal(r.hpDamage,57);assert.equal(healing(h)[0].amount,1);assert.equal(healing(h).length,1);
});
test('missed targets do not trigger the penalty; successfully hitting a shielded second target does',()=>{
 for(const mode of ['miss','shield','dead']){const h=scenario(),{C,a,b,other,ability,ctx}=h;if(mode==='miss')other.evasion=other.baseStats.evasion=10000;if(mode==='shield')other.shield=1000;if(mode==='dead')other.hp=0;const r=C.resolveCast(a,ability,[b,other],ctx);assert.equal(r.hpDamage,50);assert.equal(r.hits,mode==='shield'?2:1);assert.equal(healing(h)[0].amount,mode==='shield'?1:5);}
});
test('omni-vamp uses HP actually lost, excluding shields, overkill and damage prevented by defenses',()=>{
 for(const mode of ['partial-shield','shield','overkill','defense']){const h=scenario(),{C,a,b,ability,ctx}=h;if(mode==='partial-shield')b.shield=30;if(mode==='shield')b.shield=1000;if(mode==='overkill')b.hp=10;if(mode==='defense'){ability.damageType='magic';delete ability.true;ability.magic={min:{base:50},max:{base:50}};b.magicResist=b.baseStats.magicResist=1000;}
 const r=C.resolveCast(a,ability,[b],ctx);assert.equal(a.hp-100,Math.floor(r.hpDamage*.1));if(mode==='partial-shield')assert.equal(a.hp,102);if(mode==='shield')assert.equal(a.hp,100);if(mode==='overkill')assert.equal(a.hp,101);if(mode==='defense')assert.ok(r.hpDamage<50);}
});
test('basic attacks, standalone trap hits and counterattacks retain full single-target healing',()=>{
 for(const mode of ['basic','trap','counter']){const h=scenario(),{C,a,b,ability,ctx}=h;ability.kind=mode==='trap'?'trap':'enemy';delete ability.radius;const r=C.attack(a,b,ability,ctx,{reaction:mode==='counter'});assert.equal(r.hpDamage,50);assert.equal(a.hp,105);assert.equal(healing(h).length,1);}
});
test('damage types in the same attack count as one target and all actual HP damage contributes',()=>{
 const h=scenario(),{C,a,b,ctx}=h,skill={kind:'enemy',damageType:'physical',physical:{min:{base:30},max:{base:30}},secondary:{type:'magic',min:{base:20},max:{base:20}}},r=C.resolveCast(a,skill,[b],ctx);assert.equal(r.hpDamage,50);assert.equal(a.hp,105);assert.equal(healing(h).length,1);
});
test('Warlock skill drain remains separate and unreduced while omni-vamp receives the multi-target factor',()=>{
 const h=scenario(),{C,a,b,other,ability,ctx}=h;ability.drain=.25;const r=C.resolveCast(a,ability,[b,other],ctx);assert.equal(r.hpDamage,100);assert.equal(healing(h)[0].amount,3);assert.equal(h.events.find(e=>e.event==='heal'&&e.kind==='drain').amount,25);assert.equal(a.hp,128);
});
test('omni-vamp respects Disease, healing reduction, healing bonuses, maximum HP and a fallen caster',()=>{
 for(const mode of ['disease','chill','bonus','full','dead','zero-vamp']){const h=scenario(),{C,a,b,ability,ctx}=h;if(mode==='disease')a.statuses.disease={turns:1};if(mode==='chill')a.statuses.chill={power:.5};if(mode==='bonus')a.passives.healingBonus=.5;if(mode==='full')a.hp=a.maxhp;if(mode==='dead')a.hp=0;if(mode==='zero-vamp')a.omniVamp=0;const before=a.hp;C.resolveCast(a,ability,[b],ctx);const expected=mode==='chill'?2:mode==='bonus'?7:0;assert.equal(a.hp-before,expected,mode);}
});

test('a single-target cast still heals before its target counterattacks, without double healing',()=>{
 const h=scenario(),{C,a,b,ability,ctx}=h;a.hp=2;a.omniVamp=100;ability.kind='enemy';delete ability.radius;ctx.random=()=>0;b.baseStats.critChance=0;b.buffs.counter={chance:100};b.basic={damageType:'true',true:{min:{base:30},max:{base:30}}};C.resolveCast(a,ability,[b],ctx);assert.equal(healing(h).length,1);assert.equal(healing(h)[0].amount,50);assert.equal(a.hp,22);
});
