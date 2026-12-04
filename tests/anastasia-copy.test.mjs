import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
function scene(m=model()){
 const {C,R,CP}=m,a=C.makeActor({...R.statsFor('Wizard',65),health:50000,energy:10000,strength:999,innerPower:100,critChance:0,accuracy:1e6},{id:'A',name:'Anastasia',companionId:'anastasia',team:'hero',x:1,y:1}),unit=(id,team,x)=>C.makeActor({...R.statsFor('Fighter',65),health:100000,energy:10000,armor:0,magicResist:0,critChance:0,evasion:0},{id,name:id,team,x,y:1}),b=unit('B','enemy',2),c=unit('C','hero',1.5),events=[],ctx={actors:[a,b,c],random:()=>0,terrainFree:()=>true,lineClear:()=>true,emit:(event,data)=>events.push({event,...data})};a.basic=CP.basic('anastasia');a.kit=[a.basic];b.basic=R.basicAttack('Fighter');b.kit=[b.basic];C.startTurn(a,ctx);return {...m,a,b,c,ctx,events};
}
function ready(m,skill){const copy=m.M.copySkill(skill);m.a.buffs.stolenMemory=m.R.createTimedEffect(m.a,{type:'stolenMemory',turns:1,skill:copy,availableTurn:m.a.turnCount,skillName:skill.name});return copy;}
const strike={id:'foreign-strike',name:'Nhát Chém',activation:'active',type:'action',kind:'enemy',range:4.5,cost:12,cd:4,damageType:'physical',physical:{min:{base:100,strength:1},max:{base:105,strength:1}},secondary:{type:'magic',min:{innerPower:.65},max:{innerPower:.65}}};

test('copied direct components merge into magic before mitigation; attached bleed retains its true damage and original data',()=>{
 const m=scene(),{M,R,C,a,b,ctx,events}=m,original={...strike,status:{type:'bleed',turns:2,chance:100,requiresHit:true}},before=plain(original),copy=ready(m,original);b.baseStats.magicResist=100;
 assert.equal(R.damageRange(copy,a,b).min.magic,225);assert.equal(R.damageRange(copy,a,b).min.physical,0);assert.equal(C.previewAttack(a,b,copy).min,155);assert.equal(C.resolveCast(a,copy,[b],ctx).damage,155);assert.deepEqual(plain(original),before);assert.equal(b.statuses.bleed.damageType,'true');
 const hp=b.hp;events.length=0;C.startTurn(b,ctx);assert.equal(hp-b.hp,2000);assert.ok(events.some(e=>e.event==='damage'&&e.type==='true'&&e.effect==='bleed'));assert.equal(a.buffs.stolenMemory,undefined);
});

test('locked special skills always give a copy; missing psychic prerequisites stay missing and the slot expires normally',()=>{
 const m=scene(),{M,Y,C,CP,P,N,a,b,ctx}=m,p=P.normalizeProgress({classId:'Wizard',level:105}),memory=CP.ability(p,'anastasia-memory',7),original={...strike,id:'foreign-swap',name:'Hoán Vị Tâm Kiếm',ownerId:'cynthia',damageType:undefined,physical:undefined,secondary:undefined,kind:'self',type:'bonus',psychicSwap:true,range:2.5};b.activeSkills=[original];C.resolveCast(a,memory,[b],ctx);assert.ok(a.buffs.stolenMemory);assert.equal(a.buffs.stolenMemory.skill.psychicSwap,true);C.endTurn(a,ctx);C.startTurn(a,ctx);const copy=a.buffs.stolenMemory.skill;
 assert.ok(Y.reason(a,copy,ctx));assert.equal(a.buffs.psychicSword,undefined);N.spend(a,copy);assert.doesNotThrow(()=>C.resolveCast(a,copy,[],ctx));assert.equal(a.buffs.psychicSword,undefined);C.endTurn(a,ctx);assert.equal(a.buffs.stolenMemory,undefined);
 const summon=M.copySkill({...strike,summon:{turns:3,health:1.1}});assert.ok(summon.summon);assert.equal(summon.summon.health,1.1);
});

test('multi-stage projectiles and returning blades convert every direct pass and consume their copy exactly once',()=>{
 for(const family of ['twin','waves','blade']){const m=scene(),{C,R,a,b,ctx}=m,extra=family==='twin'?{rangerTwin:{trueMin:{base:20,strength:.5},trueMax:{base:20,strength:.5}}}:family==='waves'?{shardWaves:4}:{returningBlade:true,shape:'line',width:1,range:2.5};const copy=ready(m,{...strike,secondary:undefined,...extra});ctx.castPoint={x:3,y:1};const result=C.resolveCast(a,copy,[b],ctx);assert.equal(result.results.length,family==='waves'?4:2);for(const r of result.results){assert.ok(r.actualByType.magic>0);assert.equal(r.actualByType.physical,0);assert.equal(r.actualByType.true,0);}assert.equal(a.buffs.stolenMemory,undefined);assert.equal(C.resolveCast(a,copy,[b],ctx).blocked,true);}
});

test('a placed copied trap survives slot consumption but attached statuses keep their native types',()=>{
 const m=scene(),{M,C,a,b,ctx}=m,copy=ready(m,{...strike,kind:'trap',radius:1.5,trapStatus:{type:'bleed',turns:2,chance:100}}),trap=M.detachedSkill(copy);M.afterCast(a,copy,[],ctx);assert.equal(a.buffs.stolenMemory,undefined);const result=C.attack(a,b,trap,ctx);assert.equal(result.hit,true);assert.ok(result.actualByType.magic>0);assert.equal(b.statuses.bleed.damageType,'true');assert.equal(C.attack(a,b,copy,ctx).blocked,true);
});

test('NPC late damage preparation remains safe and is included in converted damage',()=>{
 const m=scene(),{C,a,b,ctx}=m;b.hp-=1000;const copy=ready(m,{...strike,secondary:undefined,factoryMissingHealth:.1});assert.equal(C.previewAttack(a,b,copy,ctx).min,260);assert.equal(C.resolveCast(a,copy,[b],ctx).damage,260);
});

test('every current class, companion and monster active can be copied and resolved without editing its template or inventing owner state',()=>{
 const m=model(),{P,R,CP,N,W,M}=m,skills=[];
 for(const id of Object.keys(R.CLASSES)){const p=P.normalizeProgress({classId:id,level:105});for(const node of P.nodesFor(id)){const s=P.abilityFor(p,node.id,1);if(s?.activation==='active')skills.push(s);}}
 const p=P.normalizeProgress({classId:'Wizard',level:105});for(const id of Object.keys(CP.CATALOG))for(const node of CP.nodesFor(id)){if(node.activation==='active')skills.push(CP.ability(p,node.id,1));}
 for(const type of Object.keys(W.FOES))skills.push(...N.kit(W.enemyStats({type,level:65})).slice(1).filter(s=>s.activation==='active'));
 assert.ok(skills.length>200);
 for(const original of skills){const state=scene(m),before=plain(original),copy=ready(state,original);state.ctx.castPoint={x:2,y:1};assert.ok(copy,original.id);assert.doesNotThrow(()=>{const result=state.C.resolveCast(state.a,copy,[state.b],state.ctx,copy.kind==='buff'?state.c:state.a);assert.ok(Number.isFinite(result.damage),original.id);},original.id);assert.deepEqual(plain(original),before,original.id);}
});
