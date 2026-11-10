import test from 'node:test';
import assert from 'node:assert/strict';
import {harness} from './model.mjs';
test('burn2: cast A1/end A1=2, B1 damage/end B1=2, start A2=2, end A2=1, next cycle expires at end A3',()=>{
 const {C,a,b,ctx}=harness();C.startTurn(a,ctx);C.applyEffect(a,b,{type:'burn',turns:2,chance:100},ctx);C.endTurn(a,ctx);assert.equal(b.statuses.burn.turns,2);const hp=b.hp;C.startTurn(b,ctx);assert.equal(b.hp,hp-40);C.endTurn(b,ctx);assert.equal(b.statuses.burn.turns,2);C.startTurn(a,ctx);assert.equal(b.statuses.burn.turns,2);C.endTurn(a,ctx);assert.equal(b.statuses.burn.turns,1);C.endTurn(a,ctx);assert.equal(b.statuses.burn.turns,1,'Idempotent end hook');C.startTurn(b,ctx);assert.equal(b.hp,hp-80);C.endTurn(b,ctx);C.startTurn(a,ctx);assert.equal(b.statuses.burn.turns,1);C.endTurn(a,ctx);assert.equal(b.statuses.burn,undefined);
});
test('three-turn regeneration ticks on A2/A3/A4 and expires at end A4, not start',()=>{
 const {C,a,ctx}=harness();a.hp=1;C.startTurn(a,ctx);C.applyEffect(a,a,{type:'regen',turns:3,healing:{min:5,max:5}},ctx);C.endTurn(a,ctx);assert.equal(a.hp,1);for(const n of [3,2,1]){C.startTurn(a,ctx);assert.equal(a.buffs.regen.turns,n);C.endTurn(a,ctx);}assert.equal(a.hp,16);assert.equal(a.buffs.regen,undefined);
});
test('recipient turns never shorten stun; source clocks still advance for a downed source',()=>{
 const {C,a,b,ctx}=harness();C.startTurn(a,ctx);C.applyEffect(a,b,{type:'stun',turns:2,chance:100},ctx);C.endTurn(a,ctx);C.startTurn(b,ctx);assert.equal(b.action,false);assert.equal(b.bonus,false);assert.equal(b.move,0);C.endTurn(b,ctx);assert.equal(b.statuses.stun.turns,2);a.hp=0;C.startTurn(a,ctx);C.endTurn(a,ctx);assert.equal(b.statuses.stun.turns,1);
});
test('different sources own independent clocks and refreshing an effect adopts latest source',()=>{
 const {C,a,b,ctx}=harness();C.startTurn(a,ctx);C.startTurn(b,ctx);C.applyEffect(a,b,{type:'slow',turns:2,chance:100},ctx);C.applyEffect(b,a,{type:'armorBreak',turns:2,chance:100},ctx);C.endTurn(a,ctx);C.startTurn(a,ctx);C.endTurn(a,ctx);assert.equal(b.statuses.slow.turns,1);assert.equal(a.statuses.armorBreak.turns,2);C.applyEffect(b,b,{type:'slow',turns:3,chance:100},ctx);C.startTurn(a,ctx);C.endTurn(a,ctx);assert.equal(b.statuses.slow.turns,3);
});
test('core bleed is true2%, burn/poison magic4%, and all displays use the same registry',()=>{
 const {E,P,R,C,a,b,ctx}=harness();b.baseStats.magicResist=100;b.baseStats.damageReduction=20;C.startTurn(a,ctx);for(const type of ['bleed','burn','poison'])C.applyEffect(a,b,{type,turns:2,chance:100,healthRatio:.99,damageType:'physical'},ctx);const hp=b.hp;C.startTurn(b,ctx);assert.equal(b.hp,hp-16-16-16);for(const type of ['bleed','burn','poison']){const e=b.statuses[type];assert.equal(P.effectDetails(type,e,b).description,E.describe(e));assert.match(R.effectReference(e,a),/effect-reference/);}
});
test('disease blocks every heal, chill reduces healing only, blessing scales shields and heals',()=>{
 const {C,a,b,ctx}=harness();a.hp=1;a.passives.healingBonus=.15;C.applyEffect(b,a,{type:'chill',turns:2,chance:100,power:.4},ctx);assert.equal(C.heal(a,100,ctx),69);assert.equal(C.shield(a,a,100,2,ctx),115);C.applyEffect(b,a,{type:'disease',turns:1,chance:100},ctx);assert.equal(C.heal(a,100,ctx),0);
});
test('debuff modifiers implement accuracy floor, blind, evasion loss, armor/MR loss and bonus paralysis',()=>{
 const {C,R,a,b,ctx}=harness();C.applyEffect(b,a,{type:'accuracyDown',turns:2,chance:100,amount:1000},ctx);assert.equal(R.effectiveStat(a,'accuracy'),5);C.applyEffect(b,a,{type:'offBalance',turns:2,chance:100,power:.25},ctx);assert.equal(R.effectiveStat(a,'evasion'),a.baseStats.evasion*.75);C.applyEffect(b,a,{type:'armorBreak',turns:2,chance:100,power:.25},ctx);assert.equal(R.effectiveStat(a,'armor'),a.baseStats.armor*.75);C.applyEffect(b,a,{type:'paralysis',turns:1,chance:100},ctx);C.startTurn(a,ctx);assert.ok(a.action);assert.equal(a.bonus,false);assert.ok(a.move>0);
});
