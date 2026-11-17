import test from 'node:test';
import assert from 'node:assert/strict';
import {harness} from './model.mjs';
function scenario(amount=50){const h=harness('Warlock'),{a,b,C,ctx,actors}=h;a.hp=100;a.maxhp=1000;a.omniVamp=10;a.baseStats.critChance=0;ctx.random=()=>.5;b.hp=b.maxhp=1000;const other=C.makeActor({...b.baseStats,health:1000},{id:'other',name:'Other',team:'enemy',x:1,y:1});actors.push(other);return {...h,other,ability:{id:'vamp-test',name:'Thử hút máu',activation:'active',kind:'area',radius:3,range:4,damageType:'true',true:{min:{base:amount},max:{base:amount}}}};}
const healing=h=>h.events.filter(e=>e.event==='heal'&&e.kind==='lifesteal');

test('10% omni-vamp has full efficiency for one target and 33% for two or more',()=>{
 for(const count of [1,2,3,4]){const h=scenario(),{C,a,b,other,ability,ctx,actors}=h,targets=[b,other];while(targets.length<count){const t=C.makeActor({...b.baseStats,health:1000},{id:'extra-'+targets.length,team:'enemy'});targets.push(t);actors.push(t);}const r=C.resolveCast(a,ability,targets.slice(0,count),ctx),expected=Math.floor(count*50*.1*(count>=2?.33:1));assert.equal(r.hpDamage,count*50);assert.equal(healing(h).length,1);assert.equal(healing(h)[0].amount,expected);assert.equal(a.hp,100+expected);assert.equal(healing(h)[0].sources.length,count);}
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
 const h=scenario(),{C,a,b,other,ability,ctx}=h,third=C.makeActor({...b.baseStats,health:1000},{id:'third',team:'enemy'});h.actors.push(third);ability.drain=.25;const r=C.resolveCast(a,ability,[b,other,third],ctx);assert.equal(r.hpDamage,150);assert.equal(healing(h)[0].amount,4);assert.equal(h.events.find(e=>e.event==='heal'&&e.kind==='drain').amount,37);assert.equal(a.hp,141);
});
test('omni-vamp respects Disease, healing reduction, healing bonuses, maximum HP and a fallen caster',()=>{
 for(const mode of ['disease','chill','bonus','full','dead','zero-vamp']){const h=scenario(),{C,a,b,ability,ctx}=h;if(mode==='disease')a.statuses.disease={turns:1};if(mode==='chill')a.statuses.chill={power:.5};if(mode==='bonus')a.passives.healingBonus=.5;if(mode==='full')a.hp=a.maxhp;if(mode==='dead')a.hp=0;if(mode==='zero-vamp')a.omniVamp=0;const before=a.hp;C.resolveCast(a,ability,[b],ctx);const expected=mode==='chill'?2:mode==='bonus'?7:0;assert.equal(a.hp-before,expected,mode);}
});

test('a single-target cast still heals before its target counterattacks, without double healing',()=>{
 const h=scenario(),{C,a,b,ability,ctx}=h;a.hp=2;a.omniVamp=100;ability.kind='enemy';delete ability.radius;ctx.random=()=>0;b.baseStats.critChance=0;b.buffs.counter={chance:100};b.basic={damageType:'true',true:{min:{base:30},max:{base:30}}};C.resolveCast(a,ability,[b],ctx);assert.equal(healing(h).length,1);assert.equal(healing(h)[0].amount,50);assert.equal(a.hp,22);
});

// Use the actual learned ability: its own 15% drain and per-target minimum must stay separate from omnivamp.
test('Thu Thap Hac Am rank 1 drains 15% of all HP damage plus independent omnivamp for 1/2/3 hits',()=>{
 for(const count of [1,2,3]){const h=scenario(),{C,a,b,other,ctx,actors}=h,third=C.makeActor({...b.baseStats,health:1000},{id:'third',team:'enemy'});actors.push(third);const ability=h.skill('warlock-harvest',1),r=C.resolveCast(a,ability,[b,other,third].slice(0,count),ctx);assert.equal(ability.drain,.15);assert.ok(r.results.every(x=>x.hpDamage*.15>=ability.drainMin));const drain=Math.floor(r.hpDamage*.15),vamp=Math.floor(r.hpDamage*.1*(count>=2?.33:1));assert.equal(h.events.find(e=>e.event==='heal'&&e.kind==='drain').amount,drain);assert.equal(healing(h)[0].amount,vamp);assert.equal(a.hp,100+drain+vamp);}
});
test('complete AoE damage and both healing channels settle before counter or reflected damage, once per cast',()=>{
 for(const mode of ['counter','iceArmor','reflect']){const h=scenario(),{C,a,b,other,ability,ctx}=h;a.hp=2;a.omniVamp=10;ability.drain=.15;ctx.random=()=>0;if(mode==='counter'){b.buffs.counter={chance:100};b.basic={damageType:'true',true:{min:{base:10},max:{base:10}}};}if(mode==='iceArmor'){b.buffs.iceArmor={scale:1};b.innerPower=b.baseStats.innerPower=10;a.magicResist=a.baseStats.magicResist=0;}if(mode==='reflect')b.equipmentItems=[{special:{effect:'reflect',chance:100}}];const r=C.resolveCast(a,ability,[b,other],ctx);assert.equal(r.hits,2);assert.equal(r.hpDamage,100);assert.equal(healing(h).length,1);assert.equal(healing(h)[0].amount,3);assert.equal(h.events.filter(e=>e.event==='heal'&&e.kind==='drain').length,1);assert.equal(h.events.find(e=>e.event==='heal'&&e.kind==='drain').amount,15);assert.ok(a.hp>0);const retaliation=h.events.findIndex(e=>e.event==='damage'&&e.target===a),lastHeal=h.events.findLastIndex(e=>e.event==='heal'&&e.target===a);assert.ok(retaliation>lastHeal);}
});
test('intrinsic AoE healing may exceed 20% max HP and never inherits the omnivamp penalty',()=>{
 const h=scenario(),{C,a,b,other,ctx,actors}=h;a.hp=1;a.omniVamp=0;for(const key of ['strength','innerPower'])a[key]=a.baseStats[key]=500;const third=C.makeActor({...b.baseStats,health:10000},{id:'third',team:'enemy'});actors.push(third);for(const t of [b,other])t.hp=t.maxhp=10000;const r=C.resolveCast(a,h.skill('warlock-harvest',1),[b,other,third],ctx),expected=Math.floor(r.hpDamage*.15);assert.ok(expected>a.maxhp*.2);assert.ok(expected<a.maxhp-1);assert.equal(healing(h).length,0);assert.equal(h.events.find(e=>e.event==='heal'&&e.kind==='drain').amount,expected);assert.equal(a.hp,1+expected);
});
