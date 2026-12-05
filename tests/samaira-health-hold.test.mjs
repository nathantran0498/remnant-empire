import test from 'node:test';
import assert from 'node:assert/strict';
import {harness,plain} from './model.mjs';

const near=(actual,expected)=>assert.ok(Math.abs(actual-expected)<1e-8,`${actual} != ${expected}`);
function scene(hp=350){const h=harness();h.b.hp=hp;h.C.startTurn(h.a,h.ctx);return {...h,apply:(source=h.a)=>h.C.applyEffect(source,h.b,{type:'soulShock',turns:2,chance:100},h.ctx),expire:()=>{for(let i=0;i<2;i++){h.C.startTurn(h.a,h.ctx);h.C.endTurn(h.a,h.ctx);}}};}

test('350/1000 becomes 100/700, takes 40 damage, and expires as 310/1000 on the original source clock',()=>{
 const {a,b,C,R,ctx,apply,expire,events}=scene();apply();assert.equal(b.maxhp,700);assert.equal(b.hp,100);assert.equal(R.effectiveStat(b,'health'),700);assert.equal(b.statuses.soulShock.healthHold.amount,250);
 C.endTurn(a,ctx);assert.equal(b.statuses.soulShock.turns,2);C.startTurn(b,ctx);C.endTurn(b,ctx);assert.equal(b.statuses.soulShock.turns,2);
 C.damage(b,40,{source:a,type:'true'},ctx);expire();assert.equal(b.hp,310);assert.equal(b.maxhp,1000);assert.equal(R.effectiveStat(b,'health'),1000);assert.equal(b.statuses.soulShock,undefined);
 assert.equal(events.filter(e=>e.event==='damage').length,1);assert.equal(events.filter(e=>e.event==='heal').length,0);C.endTurn(a,ctx);assert.equal(b.hp,310);
});

test('the application floor never prevents a lethal hit and expiry never resurrects',()=>{
 const {a,b,C,ctx,apply,expire}=scene();apply();C.damage(b,100,{source:a,type:'true'},ctx);assert.equal(b.hp,0);expire();assert.equal(b.hp,0);assert.equal(b.maxhp,1000);assert.equal(b.statuses.soulShock,undefined);
});

test('the floor applies only during placement, including targets already below ten percent',()=>{
 for(const [hp,remaining,held]of [[1000,700,300],[800,500,300],[400,100,300],[350,100,250],[100,100,0],[80,80,0],[1,1,0]]){
  const {b,C,ctx,apply}=scene(hp);apply();assert.equal(b.hp,remaining);assert.equal(b.maxhp,700);assert.equal(b.statuses.soulShock.healthHold.amount,held);C.cleanse(b,1,ctx,true);assert.equal(b.hp,hp);assert.equal(b.maxhp,1000);
 }
});

test('fractional thresholds conserve the exact amount without rounding extra health away',()=>{
 const {b,C,ctx,apply}=scene(35);b.maxhp=101;apply();near(b.maxhp,70.7);near(b.hp,10.1);near(b.statuses.soulShock.healthHold.amount,24.9);C.cleanse(b,1,ctx,true);near(b.hp,35);assert.equal(b.maxhp,101);
});

test('dispel returns custody through disease and healing penalties, without a heal event or heal proc',()=>{
 const {a,b,C,ctx,apply,events}=scene();apply();C.damage(b,40,{source:a,type:'true'},ctx);C.applyEffect(a,b,{type:'disease',turns:3},ctx,{roll:false});C.applyEffect(a,b,{type:'chill',turns:3,power:.9},ctx,{roll:false});b.passives.healingBonus=2;
 C.cleanse(b,1,ctx,true);assert.equal(b.hp,310);assert.equal(b.maxhp,1000);assert.ok(b.statuses.disease&&b.statuses.chill);assert.equal(events.filter(e=>e.event==='heal').length,0);C.cleanse(b,1,ctx,true);assert.equal(b.hp,310);
});

test('ordinary restricted cleanses do not remove Hoang Hon; all-negative cleanses do',()=>{
 const {b,C,ctx,apply}=scene();apply();C.cleanse(b,99,ctx);assert.ok(b.statuses.soulShock);assert.equal(b.hp,100);C.cleanse(b,99,ctx,true);assert.equal(b.hp,350);
});

test('healing and all shield sources lose the former forty-percent penalty',()=>{
 const {a,b,C,ctx,apply}=scene();apply();assert.equal(C.heal(b,100,ctx),100);assert.equal(C.shield(a,b,100,2,ctx),100);C.applyEffect(a,b,{type:'foodCornCake',turns:2,foodShield:.1},ctx,{roll:false});assert.equal(b.shield,170);C.cleanse(b,1,ctx,true);assert.equal(b.hp,450);assert.equal(b.shield,170);
});

test('healing can fill the reduced cap; return adds only what was held and respects the restored cap',()=>{
 const {b,C,ctx,apply}=scene();apply();assert.equal(C.heal(b,10000,ctx),600);assert.equal(b.hp,700);C.cleanse(b,1,ctx,true);assert.equal(b.hp,950);assert.equal(b.maxhp,1000);
});

test('refresh from either source preserves custody and damage, adopting only the new source clock',()=>{
 const {a,b,C,R,ctx,apply}=scene();apply();const hold=b.statuses.soulShock.healthHold;C.damage(b,40,{source:a,type:'true'},ctx);C.startTurn(a,ctx);C.endTurn(a,ctx);assert.equal(b.statuses.soulShock.turns,1);apply();assert.equal(b.statuses.soulShock.turns,2);assert.equal(b.hp,60);assert.equal(b.maxhp,700);assert.equal(b.statuses.soulShock.healthHold,hold);
 const other=C.makeActor(R.statsFor('Wizard',30),{id:'other',name:'Other',team:'hero'});ctx.actors.push(other);C.startTurn(other,ctx);apply(other);assert.equal(b.hp,60);assert.equal(b.maxhp,700);for(let i=0;i<3;i++){C.startTurn(a,ctx);C.endTurn(a,ctx);}assert.ok(b.statuses.soulShock);for(let i=0;i<2;i++){C.startTurn(other,ctx);C.endTurn(other,ctx);}assert.equal(b.hp,310);assert.equal(b.maxhp,1000);
});

test('failed application or an already dead target never reserves health',()=>{
 const {a,b,C,ctx}=scene();ctx.random=()=>.99;assert.equal(C.applyEffect(a,b,{type:'soulShock',turns:2,chance:25},ctx),false);assert.equal(b.hp,350);assert.equal(b.maxhp,1000);b.hp=0;assert.equal(C.applyEffect(a,b,{type:'soulShock',turns:2,chance:100},ctx),false);assert.equal(b.maxhp,1000);
});

test('custody is serialized and restored repeatedly without taking more health or losing the return amount',()=>{
 const {a,b,C,ctx,apply}=scene();apply();C.damage(b,40,{source:a,type:'true'},ctx);const restored=plain(b);for(let i=0;i<3;i++)assert.equal(C.restoreEffects(restored),false);assert.equal(restored.hp,60);assert.equal(restored.maxhp,700);ctx.actors=[a,restored];C.cleanse(restored,1,ctx,true);assert.equal(restored.hp,310);assert.equal(restored.maxhp,1000);C.cleanse(restored,1,ctx,true);assert.equal(restored.hp,310);
});

test('legacy in-battle Hoang Hon migrates once without resetting its remaining duration or source clock',()=>{
 const {a,b,C,ctx}=scene();b.statuses.soulShock={type:'soulShock',polarity:'negative',turns:1,power:.4,sourceId:a.id,createdSourceTurn:0,lastSourceEndTurn:0};assert.equal(C.restoreEffects(b),true);assert.equal(b.hp,100);assert.equal(b.maxhp,700);assert.equal(C.restoreEffects(b),false);assert.equal(b.hp,100);assert.equal(b.statuses.soulShock.turns,1);assert.equal(b.statuses.soulShock.power,undefined);C.endTurn(a,ctx);assert.equal(b.hp,350);assert.equal(b.maxhp,1000);
});

test('a delayed debuff reserves only when it actually lands, using health at that time',()=>{
 const {a,b,C,ctx,apply}=scene();C.applyEffect(b,b,{type:'carliaDelay',turns:2,flat:0,innerPower:0},ctx,{roll:false});apply();assert.equal(b.hp,350);assert.equal(b.maxhp,1000);assert.equal(b.statuses.soulShock,undefined);b.hp=200;C.startTurn(b,ctx);C.endTurn(b,ctx);assert.equal(b.maxhp,700);assert.equal(b.hp,100);assert.equal(b.statuses.soulShock.healthHold.amount,100);C.cleanse(b,1,ctx,true);assert.equal(b.hp,200);
});

test('source death still expires custody; the low-level rules expiration also restores it',()=>{
 const {a,b,C,R,ctx,apply}=scene();apply();a.hp=0;for(let i=0;i<2;i++){R.beginSourceTurn(a,ctx.actors);R.endSourceTurn(a,ctx.actors);}assert.equal(b.maxhp,1000);assert.equal(b.hp,350);C.endTurn(a,ctx);assert.equal(b.hp,350);
});

test('all seven shot ranks retain physical damage and proc chances; concise tooltips describe the new effect',()=>{
 const {CP,R,E,P}=harness();for(let rank=1;rank<=7;rank++){
  const s=CP.ability({},'samaira-shot',rank);assert.equal(s.status.chance,25+2.5*(rank-1));assert.equal(s.status.turns,2);assert.equal(s.status.requiresHit,true);assert.equal(s.physical.min.base,4+3*(rank-1));assert.equal(s.physical.max.base,7+3*(rank-1));assert.equal(s.physical.min.strength,1);assert.equal(s.cost,12);assert.equal(s.cd,2);assert.equal(s.status.power,undefined);
  const html=R.skillBodyHTML(s,CP.stats(P.normalizeProgress({level:30,classId:'Fighter'}),'samaira'));assert.match(html,/70%/);assert.doesNotMatch(html,/giảm.*hồi Máu|−40%|undefined|NaN/);
 }assert.match(E.describe({type:'soulShock'}),/không hồi sinh/);assert.match(E.details({type:'soulShock'}),/10%/);
});
