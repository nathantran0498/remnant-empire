import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
const keys=['siphon','pressure','taunt','feint','opening','shatter','riposte'];
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} != ${b}`);
const basic={id:'attack',name:'Chém',kind:'enemy',activation:'active',type:'action',range:1.5,cost:0,cd:0,damageType:'physical',physical:100};
function scenario(){const m=model(),{CP,P,R,C}=m,p=P.normalizeProgress({version:10,classId:'Fighter',level:105,companions:{version:2,roster:{bruno:{unlocked:true,level:65,xpVersion:CP.XP_VERSION}}}}),unit=(id,x=1,team='enemy')=>C.makeActor({...R.statsFor('Fighter',65),health:10000,energy:200,internalEnergy:0,strength:100,armor:0,magicResist:0,accuracy:100,evasion:0,critChance:0,armorPenetration:0},{id,name:id,team,x,y:0,basic}),a=unit('Bruno',0,'hero'),b=unit('B'),c=unit('C',1.5),ally=unit('ally',.5,'hero'),events=[],logs=[],ctx={actors:[a,b,c,ally],random:()=>0,emit:(event,data)=>events.push({event,...data}),log:t=>logs.push(t),lineClear:()=>true,terrainFree:()=>true},skill=(id,r=1)=>CP.ability(p,'bruno-'+id,r);a.companionId='bruno';return {...m,p,a,b,c,ally,unit,events,logs,ctx,skill};}

test('seven milestones/ranks preserve old saves and four slots; all costs, cooldowns and damage edges match final table',()=>{
 const {CP,P,R,p,a,skill}=scenario();assert.deepEqual(Array.from(CP.BRUNO_EXTRA_NODES,n=>n.level),[35,40,45,50,55,60,65]);assert.equal(CP.nodesFor('bruno').length,14);
 for(const [i,key]of keys.entries()){const s=CP.state(p,'bruno'),node=CP.BRUNO_EXTRA_NODES[i];s.ranks={};s.level=node.level-1;assert.match(CP.learnReason(p,node.id),/Yêu cầu cấp/);CP.state(p,'bruno').level=node.level;for(let rank=1;rank<=7;rank++){CP.state(p,'bruno').level=node.level+rank-1;assert.ok(CP.learn(p,node.id));const sk=skill(key,rank);assert.doesNotMatch(R.skillBodyHTML(sk,a),/NaN|undefined/);assert.equal(sk.art.atlas,'bruno-extra');if([35,50,60].includes(node.level)){assert.equal(sk.damageType,'physical');assert.equal(sk.magic,undefined);close(sk.physical.min.strength,1.1+.025*Math.floor((rank-1)/2));assert.equal(sk.physical.min.base,({35:19,50:38,60:56}[node.level])+3*(rank-1));}}assert.equal(CP.learn(p,node.id),false);}
 for(const [id,cost,cd,type]of [['siphon',57,4,'action'],['taunt',63,4,'bonus'],['feint',68,6,'action'],['shatter',74,6,'action'],['riposte',82,8,'bonus']])for(let r=1;r<=7;r++){const s=skill(id,r);assert.equal(s.cost,cost);assert.equal(s.cd,cd);assert.equal(s.type,type);assert.equal(s.activation,'active');}
 const old=P.normalizeProgress({version:10,classId:'Fighter',level:65,companions:{version:2,roster:{bruno:{unlocked:true,level:65,xpVersion:CP.XP_VERSION,ranks:{'bruno-hook':5},loadout:['bruno-hook']}}}});assert.equal(CP.state(old,'bruno').ranks['bruno-hook'],5);assert.equal(CP.state(old,'bruno').loadout.length,4);assert.equal(CP.state(old,'bruno').loadout[0],'bruno-hook');assert.equal(CP.nodesFor('anastasia').length,14);
});

test('siphon pays full cost first, transfers the exact min of rank/target/current deficit and never drains regen',()=>{
 for(const [mana,target,wanted]of [[200,200,20],[100,3,3],[256,200,1]]){const {C,N,a,b,ctx,skill}=scenario();a.mana=mana;a.maxMana=200;b.mana=target;const before=b.mana,s=skill('siphon',7),regen=b.baseStats.internalEnergy;N.spend(a,s);const afterPay=a.mana;C.resolveCast(a,s,[b],ctx);close(a.mana,Math.min(200,afterPay+wanted));close(b.mana,before-wanted);assert.equal(b.baseStats.internalEnergy,regen);}
 const {C,N,a,b,ctx,skill}=scenario();b.baseStats.evasion=1e8;ctx.random=()=>.9;N.spend(a,skill('siphon'));const mana=a.mana;C.resolveCast(a,skill('siphon'),[b],ctx);assert.equal(a.mana,mana);assert.equal(b.mana,200);
});

test('pressure snapshots caster location, applies after resolution, reserves failed checks and checks enemy turns separately',()=>{
 const {B,C,R,a,b,c,ally,ctx,events,skill}=scenario();a.passives.brunoPressure=skill('pressure',7).passive.brunoPressure;C.startTurn(b,ctx);let count=0;ctx.random=()=>{count++;return 0;};const hp=ally.hp;C.resolveCast(b,basic,[ally],ctx);assert.equal(hp-ally.hp,100);assert.ok(b.statuses.brunoIntimidate);close(R.effectiveStat(b,'accuracy'),86);close(R.effectiveStat(b,'speed'),b.baseStats.speed*.75);const at=events.findIndex(e=>e.effect?.type==='brunoIntimidate');assert.ok(at>events.findIndex(e=>e.event==='damage'));
 delete b.statuses.brunoIntimidate;C.resolveCast(b,basic,[ally],ctx);assert.equal(b.statuses.brunoIntimidate,undefined);C.startTurn(b,ctx);ctx.random=()=>.999;C.resolveCast(b,{id:'buff',kind:'self',activation:'active',buffs:[]},[],ctx);ctx.random=()=>0;C.resolveCast(b,basic,[ally],ctx);assert.equal(b.statuses.brunoIntimidate,undefined);
 C.startTurn(b,ctx);b.x=3;ally.x=0;C.resolveCast(b,{...basic,range:5},[ally],ctx);assert.equal(b.statuses.brunoIntimidate,undefined);
 C.startTurn(c,ctx);const scope=B.beginCast(c,basic,ctx);c.x=8;B.finishCast(scope,ctx);assert.ok(c.statuses.brunoIntimidate);B.finishCast(scope,ctx);assert.equal(c.statuses.brunoIntimidate.turns,1);
});

test('taunt is guaranteed utility; shared UI/core/AI target rules permit support and only AoE containing Bruno',()=>{
 const {B,C,R,N,a,b,c,ally,ctx,skill}=scenario();b.baseStats.evasion=1e9;C.resolveCast(a,skill('taunt'),[b],ctx);assert.ok(b.statuses.brunoTaunt);assert.equal(b.hp,b.maxhp);assert.equal(R.targetAllowed(basic,b,ally,.5),false);assert.equal(R.targetAllowed(basic,b,a,1),true);
 const hp=ally.hp;assert.equal(C.resolveCast(b,{...basic,madnessAttack:true},[c],ctx).blocked,true);assert.equal(C.resolveCast(b,basic,[ally],ctx).blocked,true);assert.equal(ally.hp,hp);b.baseStats.evasion=0;assert.equal(C.resolveCast(b,basic,[a],ctx).damage,85);
 const aoe={...basic,id:'area',kind:'area',range:4,radius:1};assert.ok(B.castReason(b,aoe,[ally],{...ctx,castPoint:{x:4,y:0}}));assert.equal(C.resolveCast(b,aoe,[ally],{...ctx,castPoint:{x:4,y:0}}).blocked,true);assert.equal(B.castReason(b,aoe,[a,ally],{...ctx,castPoint:{x:0,y:0}}),'');
 const support={id:'buff',kind:'self',activation:'active',type:'bonus',buffs:[{type:'evasionBuff',turns:2,amount:5}]};C.resolveCast(b,support,[],ctx);assert.ok(b.buffs.evasionBuff);
 b.kit=[basic,aoe];b.mana=200;const plan=N.attackPlan(b,[a,ally],ctx);assert.ok(plan);assert.equal(B.castReason(b,plan.skill,plan.targets,{...ctx,castPoint:plan.point}),'');if(!R.isArea(plan.skill))assert.equal(plan.target.id,a.id);
 a.hp=0;B.sync(ctx);assert.equal(b.statuses.brunoTaunt,undefined);
});

test('taunt bonus snapshots missing HP before hit, caps at 25% Strength, once per Bruno turn; only owner kill grants nonstacking combat buff',()=>{
 const {C,R,a,b,c,ally,ctx,skill}=scenario();C.startTurn(a,ctx);C.resolveCast(a,skill('taunt',7),[b],ctx);b.hp=b.maxhp-1000;assert.equal(C.previewAttack(a,b,basic).min,125);assert.equal(C.resolveCast(a,basic,[b],ctx).damage,125);assert.equal(C.resolveCast(a,basic,[b],ctx).damage,100);C.startTurn(a,ctx);b.hp=b.maxhp;assert.equal(C.resolveCast(a,basic,[b],ctx).damage,100);assert.equal(C.resolveCast(a,basic,[b],ctx).damage,100);
 C.startTurn(a,ctx);b.hp=1;C.resolveCast(ally,basic,[b],ctx);assert.equal(a.buffs.brunoVictory,undefined);C.resolveCast(a,skill('taunt',7),[c],ctx);c.hp=1;C.resolveCast(a,basic,[c],ctx);close(R.effectiveStat(a,'strength'),112);assert.equal(a.buffs.brunoVictory.permanent,true);assert.equal(C.makeActor(a.baseStats,{id:'fresh'}).buffs.brunoVictory,undefined);
});

test('physical feint creates non-damaging cloud only on hit; enter/start refresh blur, exit retains it; expiry and range/accuracy max are shared',()=>{
 const {B,C,R,N,a,b,c,ctx,skill}=scenario();C.startTurn(a,ctx);const feint=skill('feint',7);c.x=5;const hp=b.hp;assert.equal(C.resolveCast(a,feint,[b],ctx).damage,173);assert.equal(hp-b.hp,173);assert.equal(a.brunoClouds.length,1);assert.ok(b.statuses.brunoBlur);assert.equal(c.statuses.brunoBlur,undefined);
 c.x=2;B.sync(ctx);assert.ok(c.statuses.brunoBlur);C.startTurn(c,ctx);assert.equal(c.statuses.brunoBlur.turns,2);c.x=8;B.sync(ctx);assert.ok(c.statuses.brunoBlur);C.endTurn(c,ctx);C.startTurn(c,ctx);C.endTurn(c,ctx);assert.equal(c.statuses.brunoBlur,undefined);
 C.applyEffect(a,b,{type:'brunoIntimidate',turns:1,accuracy:14},ctx);close(R.effectiveStat(b,'accuracy'),86);b.baseStats.accuracy=5;assert.equal(R.effectiveStat(b,'accuracy'),1);b.baseStats.accuracy=100;const ranged={...basic,range:4.5},area={...ranged,kind:'area',radius:2};close(B.skillFor(b,ranged).range,3.15);close(B.skillFor(b,{...basic,range:1}).range,1);close(B.skillFor(b,basic).range,1.5);assert.equal(B.skillFor(b,area).radius,2);assert.equal(B.skillFor(b,{id:'heal',kind:'buff',range:4}).range,4);assert.equal(R.targetAllowed(ranged,b,a,4),false);b.kit=[ranged];assert.equal(N.actionSkills(b)[0].range,3.15);assert.ok(C.resolveCast(b,ranged,[{...a,x:5}],ctx).blocked);
 C.endTurn(a,ctx);C.startTurn(a,ctx);C.endTurn(a,ctx);C.startTurn(a,ctx);C.endTurn(a,ctx);assert.equal(a.brunoClouds.length,0);
 const miss=scenario();miss.b.baseStats.evasion=1e8;miss.ctx.random=()=>.99;miss.C.resolveCast(miss.a,miss.skill('feint'),[miss.b],miss.ctx);assert.equal(miss.a.brunoClouds,undefined);
});

test('opening is placed by first single-target direct crit, only an allied physical hit consumes it, expires on owner start',()=>{
 const {C,R,a,b,ally,ctx,skill}=scenario();a.passives.brunoOpening=skill('opening',7).passive.brunoOpening;a.baseStats.critChance=100;C.startTurn(a,ctx);C.resolveCast(a,basic,[b],ctx);assert.ok(b.statuses.brunoOpening);C.resolveCast(a,basic,[b],ctx);assert.ok(b.statuses.brunoOpening);b.baseStats.armor=100;const magic={...basic,damageType:'magic',physical:null,magic:100};C.resolveCast(ally,magic,[b],ctx);assert.ok(b.statuses.brunoOpening);
 b.baseStats.evasion=1e8;ctx.random=()=>.99;C.resolveCast(ally,basic,[b],ctx);assert.ok(b.statuses.brunoOpening);b.baseStats.evasion=0;ctx.random=()=>0;assert.equal(C.previewAttack(ally,b,basic).min,56);assert.equal(C.resolveCast(ally,basic,[b],ctx).damage,56);assert.equal(b.statuses.brunoOpening,undefined);C.resolveCast(a,basic,[b],ctx);assert.equal(b.statuses.brunoOpening,undefined);C.startTurn(a,ctx);C.resolveCast(a,basic,[b],ctx);assert.ok(b.statuses.brunoOpening);C.startTurn(a,ctx);assert.equal(b.statuses.brunoOpening,undefined);
});

test('shatter resolves original hit against current defense/shield first, then removes all remaining layers on one roll; no shield still debuffs',()=>{
 const {C,R,a,b,ctx,skill,events}=scenario();C.startTurn(a,ctx);b.baseStats.armor=100;C.shield(b,b,500,2,ctx);C.shield(b,b,100,2,ctx,{separate:true});C.applyEffect(b,b,{type:'foodCornCake',food:true,foodShield:.1,turns:2},ctx);const hp=b.hp,result=C.resolveCast(a,skill('shatter',7),[b],ctx);assert.equal(result.damage,95);assert.equal(b.hp,hp);assert.equal(b.shield,0);assert.ok(b.statuses.brunoShatter);close(R.effectiveStat(b,'armor'),70);assert.equal(Object.keys(b.buffs).some(k=>k==='shield'||k.startsWith('shield:')),false);assert.equal(b.buffs.foodCornCake.amount,0);assert.ok(events.findIndex(e=>e.event==='shieldBreak')>events.findIndex(e=>e.event==='damage'));
 delete b.statuses.brunoShatter;C.resolveCast(a,skill('shatter'),[b],ctx);assert.ok(b.statuses.brunoShatter);
 const fail=scenario();fail.ctx.random=()=>.99;fail.C.shield(fail.b,fail.b,500,2,fail.ctx);fail.C.resolveCast(fail.a,fail.skill('shatter'),[fail.b],fail.ctx);assert.ok(fail.b.shield>0);assert.equal(fail.b.statuses.brunoShatter,undefined);
 const miss=scenario();miss.b.baseStats.evasion=1e8;miss.ctx.random=()=>.99;miss.C.shield(miss.b,miss.b,500,2,miss.ctx);miss.C.resolveCast(miss.a,miss.skill('shatter'),[miss.b],miss.ctx);assert.equal(miss.b.shield,500);assert.equal(miss.b.statuses.brunoShatter,undefined);
});

test('riposte B7 blocks full post-mitigation 100 before shields, reflects raw 70 through enemy armor; no critical/dodge/reaction loops',()=>{
 const {C,R,a,b,ctx,skill,events}=scenario();C.startTurn(a,ctx);a.mana=10;C.resolveCast(a,skill('riposte',7),[],ctx);C.shield(a,a,100,2,ctx);const hp=a.hp,bhp=b.hp;b.baseStats.armor=100;b.buffs.counter={chance:100};a.buffs.counter={chance:100};const result=C.resolveCast(b,basic,[a],ctx);assert.equal(result.results[0].parried,true);assert.equal(a.hp,hp);assert.equal(a.shield,100);assert.equal(bhp-b.hp,35);assert.equal(a.mana,22);assert.equal(a.buffs.brunoPierce.amount,22);assert.equal(events.some(e=>e.event==='miss'||e.event==='counter'),false);assert.equal(a.buffs.brunoRiposte.turns,2);
 C.resolveCast(b,basic,[a],ctx);assert.equal(a.mana,34);assert.equal(a.buffs.brunoPierce.amount,22);assert.equal(a.buffs.brunoPierce.turns,2);assert.equal(R.effectiveStat(a,'armorPenetration'),22);
 const area={...basic,kind:'area',radius:2};C.resolveCast(b,area,[a],{...ctx,castPoint:a});assert.equal(a.shield,0);C.damage(a,20,{source:b,type:'true',effect:'bleed'},ctx);assert.equal(a.hp,hp-20);
});

test('riposte tries only the first eligible landed hit per cast; failed first check cannot retry, misses/AoE/DoT do not reserve',()=>{
 for(const success of [true,false]){const {C,a,b,ctx,skill}=scenario();C.resolveCast(a,skill('riposte',7),[],ctx);const hp=a.hp;let checks=0;// instrument RNG: hit, parry, crit, damage per first hit; then normal hit/crit/damage
 const rolls=success?[0,0,.99,0,0,.99,0]:[0,.99,.99,0,0,.99,0];ctx.random=()=>rolls.shift()??0;
 const result=C.resolveCast(b,{...basic,id:'double',strikes:2},[a],ctx);assert.equal(result.results.filter(r=>r.parried).length,success?1:0);assert.equal(hp-a.hp,success?100:200);}
 const {C,a,b,ctx,skill}=scenario();C.resolveCast(a,skill('riposte'),[],ctx);a.baseStats.evasion=1e8;ctx.random=()=>.99;assert.equal(C.resolveCast(b,basic,[a],ctx).results[0].hit,false);a.baseStats.evasion=0;ctx.random=()=>0;assert.equal(C.resolveCast(b,basic,[a],ctx).results[0].parried,true);
});

test('pressure is after a complete multihit cast, not between hits; reflection uses complete mixed hit before shields',()=>{
 const {C,a,b,ally,ctx,skill}=scenario();a.passives.brunoPressure=skill('pressure',7).passive.brunoPressure;C.startTurn(b,ctx);const hp=ally.hp;const result=C.resolveCast(b,{...basic,strikes:2},[ally],ctx);assert.equal(result.damage,200);assert.equal(hp-ally.hp,200);assert.ok(b.statuses.brunoIntimidate);
 delete a.passives.brunoPressure;delete b.statuses.brunoIntimidate;C.resolveCast(a,skill('riposte',7),[],ctx);const hpA=a.hp,hpB=b.hp;C.resolveCast(b,{...basic,secondary:{type:'magic',min:100,max:100}},[a],ctx);assert.equal(a.hp,hpA);assert.equal(hpB-b.hp,140);
});

test('all seven icon motifs and all new effect bodies render finite bounded geometry',()=>{
 const {V,CP,B,E}=model(),calls=[],g=new Proxy({globalAlpha:1,createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})},{get:(o,k)=>k in o?o[k]:(...args)=>{for(const n of args)if(typeof n==='number')assert.ok(Number.isFinite(n),String(k));calls.push(k);},set:(o,k,v)=>{o[k]=v;return true;}});
 for(const node of CP.BRUNO_EXTRA_NODES){const skill={...node,...node.get(7)},def=V.describe(skill);assert.equal(def.brunoExtra,node.id.slice(6));for(const phase of ['cast','travel','impact'])for(const p of [.1,.5,.9])V.render(g,V.entry(def,{x:1,y:1},{x:2,y:2},phase,0),p,44);}
 assert.ok(calls.length>100&&calls.length<20000);for(const type of ['brunoIntimidate','brunoTaunt','brunoVictory','brunoBlur','brunoOpening','brunoShatter','brunoRiposte','brunoPierce']){assert.ok(E.describe(type));assert.ok(E.details({type,accuracy:10,power:.2,evasion:10,amount:22,chance:40,reflect:.7,energy:12,penetration:22}));assert.ok(V.STATUS[type]);assert.ok(V.BODY_STATUS[type]||V.BUFF_BODY[type]);}
});

test('riposte includes direct execution and proc damage in the blocked hit, without losing HP or shield',()=>{
 const {C,a,b,ctx,skill}=scenario();C.resolveCast(a,skill('riposte',7),[],ctx);a.hp=2000;C.shield(a,a,200,2,ctx);const hp=b.hp;C.resolveCast(b,{...basic,executionCharge:{threshold:.3,healthRatio:.1}},[a],ctx);assert.equal(a.hp,2000);assert.equal(a.shield,200);assert.equal(hp-b.hp,787);const after=b.hp;C.resolveCast(b,{...basic,trueProc:{chance:100,health:.01}},[a],ctx);assert.equal(a.hp,2000);assert.equal(a.shield,200);assert.equal(after-b.hp,140);
});

test('cloud entry detects a whole segment crossing and never produces damage or an accuracy NaN',()=>{
 const {B,C,a,b,c,ctx,skill}=scenario();C.resolveCast(a,skill('feint'),[b],ctx);c.x=-3;B.sync(ctx);delete c.statuses.brunoBlur;const hp=c.hp;c.x=5;B.sync(ctx,{moved:c,from:{x:-3,y:0}});assert.ok(c.statuses.brunoBlur);assert.equal(c.hp,hp);
});
