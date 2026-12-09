import test from 'node:test';
import assert from 'node:assert/strict';
import {harness} from './model.mjs';
const cases=[
 ['paladin-smite','physical',4,8,3,'magic','innerPower',.75,0],
 ['paladin-bash','magic',8,13,2,'magic','health',.03,.005],
 ['paladin-judgment','magic',12,17,3,'magic','health',.03,.005],
 ['paladin-leap','physical',9,15,3,'magic','innerPower',.75,0],
 ['paladin-verdict','physical',12,19,3,'magic','innerPower',.75,0],
 ['paladin-radiance','magic',13,21,4,'magic','health',.04,.005]
];
function prepare(){const h=harness('Paladin');Object.assign(h.a.baseStats,{strength:200,innerPower:160,critChance:0});h.a.hp=70;h.a.maxhp=2000;Object.assign(h.b.baseStats,{armor:100,magicResist:240,damageReduction:20,evasion:20});h.b.hp=h.b.maxhp=100000;h.ctx.random=()=>0;return h;}
// Calculate expectations independently of the game preview/mitigation helpers.
const mitigate=(amount,type,crit=1)=>{return Math.max(1,Math.floor(amount*(type==='physical'?200/300:amount/(amount+240))*.8*crit+1e-9));};
test('all six Paladin skills use rank-scaled bonus damage, source maxHP and the matching defense; preview agrees with actual damage',()=>{
 for(const [id,type,lo,hi,growth,bonusType,stat,base,step]of cases)for(let rank=1;rank<=5;rank++){
  const {C,R,a,b,ctx,skill,events}=prepare(),s=skill(id,rank),source=stat==='health'?a.maxhp:a.baseStats[stat],bonus=source*(stat==='innerPower'?[.75,.75,.8,.8,.85][rank-1]:base+step*(rank-1)),primary=type==='physical'?200:160,same=type===bonusType,minRaw=lo+growth*(rank-1)+primary+(same?bonus:0),maxRaw=hi+growth*(rank-1)+primary+(same?bonus:0),extra=same?0:mitigate(bonus,bonusType),preview=C.previewAttack(a,b,s),result=C.attack(a,b,s,ctx),hits=events.filter(e=>e.event==='damage');
  assert.equal(preview.min,mitigate(minRaw,type)+extra,`${id} rank ${rank} min`);assert.equal(preview.max,mitigate(maxRaw,type)+extra,`${id} rank ${rank} max`);assert.equal(result.damage,preview.min);assert.deepEqual(hits.map(e=>e.type),same?[type]:[type,bonusType]);assert.deepEqual(hits.map(e=>e.amount),same?[mitigate(minRaw,type)]:[mitigate(minRaw,type),extra]);
  const html=R.skillBodyHTML(s,a),text=html.replace(/<[^>]+>/g,'');assert.match(html,new RegExp(`skill-damage-${bonusType}`));if(!same)assert.match(text,new RegExp(`Gây thêm ${Math.floor(bonus)} Sát thương Phép`));else{assert.match(text,new RegExp(`${Math.floor(minRaw-bonus)}–${Math.floor(maxRaw-bonus)} Sát thương Phép`));assert.match(text,/% Máu tối đa của bản thân/);}assert.doesNotMatch(text,/Nội lực|Sức mạnh|công thức/);
 }
});
test('Paladin area bonuses hit every target without criticals, while single-target bonuses share critical and miss outcomes',()=>{
 for(const id of ['paladin-leap','paladin-radiance']){const {C,a,b,ctx,skill,events}=prepare(),other={...b,id:'other',baseStats:{...b.baseStats},statuses:{},buffs:{}};ctx.actors=[a,b,other];a.baseStats.critChance=100;const result=C.resolveCast(a,skill(id,5),[b,other],ctx);assert.equal(result.hits,2);assert.equal(result.criticals,0);assert.equal(events.filter(e=>e.event==='damage').length,id==='paladin-leap'?4:2);assert.equal(events.filter(e=>e.event==='damage'&&e.target===b).reduce((n,e)=>n+e.amount,0),events.filter(e=>e.event==='damage'&&e.target===other).reduce((n,e)=>n+e.amount,0));}
 for(const id of ['paladin-smite','paladin-verdict']){const {C,a,b,ctx,skill,events}=prepare();a.baseStats.critChance=100;const s=skill(id,5),result=C.attack(a,b,s,ctx);assert.equal(result.critical,true);const raw=s.physical.min.base+200,bonus=160*s.secondary.min.innerPower;assert.equal(result.damage,mitigate(raw,'physical',1.25)+mitigate(bonus,'magic',1.25));assert.ok(events.filter(e=>e.event==='damage').every(e=>e.critical));events.length=0;ctx.random=()=>.99999;assert.equal(C.attack(a,b,s,ctx).hit,false);assert.equal(events.filter(e=>e.event==='damage').length,0);}
});
