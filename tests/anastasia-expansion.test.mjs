import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
const keys=['burden','insight','chaos','speech','dread','memory','surrogate'];
function scenario(){const m=model(),{P,CP,C,R}=m,p=P.normalizeProgress({version:10,classId:'Wizard',level:105,companions:{version:2,roster:{anastasia:{unlocked:true,level:65,xpVersion:CP.XP_VERSION}}}}),a=C.makeActor({...CP.stats(p,'anastasia'),health:5000,energy:1000,innerPower:100,strength:999,critChance:0,accuracy:1000,internalEnergy:1},{id:'A',name:'Anastasia',team:'hero',companionId:'anastasia',x:0,y:0}),enemy=(id,x=1)=>C.makeActor({...R.statsFor('Fighter',65),health:10000,energy:100,internalEnergy:20,magicResist:0,armor:0,evasion:0,critChance:0},{id,name:id,team:'enemy',x,y:0}),b=enemy('B'),c=enemy('C',2),d=enemy('D',3),events=[],logs=[],ctx={actors:[a,b,c,d],random:()=>0,emit:(event,data)=>events.push({event,...data}),log:msg=>logs.push(msg),terrainFree:()=>true,lineClear:()=>true},skill=(key,r=1)=>CP.ability(p,'anastasia-'+key,r);a.basic=CP.basic('anastasia');a.activeSkills=['burden','chaos','memory','surrogate'].map(key=>skill(key));a.kit=[a.basic,...a.activeSkills];return {...m,p,a,b,c,d,enemy,events,logs,ctx,skill};}
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-7,`${x} != ${y}`);
const sword={id:'foe-sword',name:'Kiếm Ký Ức',rank:4,activation:'active',type:'action',kind:'enemy',range:4.5,cost:12,cd:4,damageType:'physical',physical:{min:{base:100,strength:1},max:{base:105,strength:1}},secondary:{type:'magic',min:{innerPower:.65},max:{innerPower:.65}}};

test('seven new milestones have exact seven-rank data, unlock gates, four slots and no changes to other companions',()=>{
 const {CP,P,R,p,a,skill}=scenario();assert.deepEqual(Array.from(CP.ANASTASIA_EXTRA_NODES,n=>n.level),[35,40,45,50,55,60,65]);assert.equal(CP.nodesFor('anastasia').length,14);
 for(const [i,key]of keys.entries()){const node=CP.ANASTASIA_EXTRA_NODES[i],s=CP.state(p,'anastasia');s.level=node.level-1;s.ranks={};assert.match(CP.learnReason(p,node.id),/Yêu cầu cấp/);CP.state(p,'anastasia').level=node.level;for(let rank=1;rank<=7;rank++){CP.state(p,'anastasia').level=node.level+rank-1;assert.ok(CP.learn(p,node.id));assert.equal(CP.state(p,'anastasia').ranks[node.id],rank);const sk=skill(key,rank);assert.doesNotMatch(R.skillBodyHTML(sk,a),/undefined|NaN/);assert.equal(sk.art.atlas,'anastasia-extra');if([45,50,60].includes(node.level)){near(sk.magic.min.innerPower,1.05+.025*Math.floor((rank-1)/2));assert.equal(sk.magic.min.base,({45:41,50:48,60:66}[node.level])+3*(rank-1));}}assert.equal(CP.learn(p,node.id),false);}
 assert.equal(CP.state(p,'anastasia').loadout.length,4);for(const id of Object.keys(CP.CATALOG).filter(id=>id!=='anastasia'))assert.equal(CP.nodesFor(id).length,['bruno','carlia','cynthia','fleurdelys','robin','samaira','sativa','wrathnar','zagreus'].includes(id)?14:7);
 for(const [key,cost,cd,type]of [['burden',54,4,'bonus'],['chaos',58,4,'action'],['speech',64,6,'action'],['memory',70,6,'action'],['surrogate',78,8,'bonus']]){const s=skill(key,7);assert.equal(s.cost,cost);assert.equal(s.cd,cd);assert.equal(s.type,type);}
 for(let r=1;r<=7;r++){near(skill('burden',r).aura.power,.12+.02*(r-1));assert.equal(skill('burden',r).aura.fatigueChance,15+2*(r-1));assert.equal(skill('insight',r).passive.mindInsight,[6,7,7,8,8,9,10][r-1]);near(skill('dread',r).passive.mindDread.radius,2.5+.25*(r-1));near(skill('surrogate',r).aura.power,.1+.025*(r-1));}
 const old=P.normalizeProgress({classId:'Fighter',level:65,companions:{version:2,roster:{anastasia:{unlocked:true,level:65,xpVersion:CP.XP_VERSION,ranks:{'anastasia-lock':4},loadout:['anastasia-lock']}}}});assert.equal(CP.state(old,'anastasia').ranks['anastasia-lock'],4);assert.equal(CP.state(old,'anastasia').loadout[0],'anastasia-lock');
});

test('burden is guaranteed utility; cumulative voluntary metres roll separately, stop exactly, suppress unused BA and ignore forced/instant motion',()=>{
 const {C,M,R,a,b,ctx,skill}=scenario();C.startTurn(a,ctx);b.baseStats.evasion=1e9;ctx.random=()=>.9999;C.resolveCast(a,skill('burden',7),[b],ctx);assert.ok(b.statuses.mindBurden);near(R.effectiveStat(b,'internalEnergy'),15.2);assert.equal(b.mana,100);
 C.startTurn(b,ctx);ctx.random=()=>0;Object.assign(b,M.moveSegment(b,b,{x:1.6,y:0},ctx));near(b.x,1.6);near(b.mindMoveDistance,.6);const remaining=M.moveSegment(b,b,{x:2.4,y:0},ctx);near(remaining.x,2);Object.assign(b,remaining);assert.ok(b.statuses.mindFatigue);assert.equal(b.move,0);assert.equal(b.bonus,false);near(M.moveSegment(b,b,{x:3,y:0},ctx).x,2);
 Object.assign(b,M.moveSegment(b,b,{x:3,y:0},ctx,{forced:true}));near(b.x,3);Object.assign(b,M.moveSegment(b,b,{x:4,y:0},ctx,{teleport:true}));near(b.x,4);
 C.endTurn(a,ctx);assert.equal(b.statuses.mindBurden.turns,2);C.endTurn(b,ctx);assert.equal(b.statuses.mindFatigue,undefined);assert.equal(b.statuses.mindBurden.turns,1);
 C.startTurn(b,ctx);b.bonus=false;Object.assign(b,M.moveSegment(b,b,{x:5.5,y:0},ctx));near(b.x,5);assert.equal(b.bonus,false);C.endTurn(b,ctx);assert.equal(b.statuses.mindBurden,undefined);
});

test('burden rolls once for every crossed metre, respects immunity and never creates extra control',()=>{
 const {C,M,a,b,ctx,skill}=scenario();C.resolveCast(a,skill('burden'),[b],ctx);C.startTurn(b,ctx);let rolls=0;ctx.random=()=>{rolls++;return .999};Object.assign(b,M.moveSegment(b,b,{x:4.3,y:0},ctx));assert.equal(rolls,3);near(b.mindMoveDistance,.3);assert.equal(b.statuses.mindFatigue,undefined);
 const {C:C2,a:a2,b:b2,ctx:ctx2,skill:s2}=scenario();C2.applyEffect(b2,b2,{type:'controlImmunity',turns:2},ctx2);C2.resolveCast(a2,s2('burden'),[b2],ctx2);assert.equal(b2.statuses.mindBurden,undefined);
});

test('insight and veil can refund from the same direct dodge once per cycle; shields, DoT and blocked attacks cannot trigger it',()=>{
 const {C,M,a,b,ctx,skill}=scenario();a.passives.mindInsight=10;C.startTurn(a,ctx);C.utility(a,skill('veil',3),a,ctx);M.addThreat(a,b,ctx);a.mana=0;a.baseStats.evasion=1e10;ctx.random=()=>.99;const basic={id:'attack',damageType:'physical',physical:{min:10,max:10}};
 C.attack(b,a,basic,ctx);assert.equal(a.mana,40);C.attack(b,a,basic,ctx);assert.equal(a.mana,40);C.startTurn(a,ctx);a.mana=0;C.attack(b,a,basic,ctx);assert.equal(a.mana,10);
 a.baseStats.evasion=0;a.shield=1000;a.mana=0;C.attack(b,a,basic,ctx);assert.equal(a.mana,0);C.damage(a,5,{source:b,effect:'poison',type:'magic'},ctx);assert.equal(a.mana,0);C.applyEffect(a,b,{type:'charm',turns:1},ctx,{roll:false});C.attack(b,a,basic,ctx);assert.equal(a.mana,0);
});

test('chaos snapshots pre-hit Madness, boosts the whole spell, extends each instance at most once and never boosts newly triggered Madness',()=>{
 const {C,M,a,b,c,ctx,skill}=scenario();C.startTurn(a,ctx);C.applyEffect(a,b,{type:'madness',turns:1},ctx,{roll:false});const s=skill('chaos'),snapshot=b.statuses.madness;const normal=C.previewAttack(a,c,s).min,boosted=C.previewAttack(a,b,s).min;assert.equal(normal,146);assert.equal(boosted,175);assert.equal(C.resolveCast(a,s,[b],ctx).damage,175);assert.equal(snapshot.turns,2);assert.equal(snapshot.chaosExtended,true);C.resolveCast(a,s,[b],ctx);assert.equal(snapshot.turns,2);
 M.addThreat(a,c,ctx);M.addThreat(a,c,ctx);const result=C.resolveCast(a,s,[c],ctx);assert.equal(result.damage,146);assert.equal(c.statuses.madness.turns,1);assert.equal(c.statuses.madness.chaosExtended,undefined);
});

test('speech refunds exactly 14 at B7 for two new silences, not existing, immune or missed targets',()=>{
 const {C,a,b,c,d,enemy,ctx,skill}=scenario(),immune=enemy('immune',4);ctx.actors.push(immune);C.startTurn(a,ctx);C.applyEffect(a,d,{type:'silence',turns:2},ctx);C.applyEffect(immune,immune,{type:'controlImmunity',turns:2},ctx);a.mana=0;C.resolveCast(a,skill('speech',7),[b,c,d,immune],ctx);assert.equal(a.mana,14);assert.ok(b.statuses.silence&&c.statuses.silence);assert.equal(immune.statuses.silence,undefined);
 const x=enemy('miss',1);ctx.actors.push(x);x.baseStats.evasion=1e12;ctx.random=()=>.99;C.resolveCast(a,skill('speech',7),[x],ctx);assert.equal(a.mana,14);assert.equal(x.statuses.silence,undefined);
});

test('lurking dread fires after an enemy active support cast, once per observer cycle, and uses only its own exact two Threat stacks',()=>{
 const {C,M,a,b,c,ctx,events}=scenario();a.passives.mindDread={radius:4};C.startTurn(a,ctx);M.addThreat(a,b,ctx);M.addThreat(a,b,ctx);const buff={id:'foe-buff',name:'Trấn tĩnh',activation:'active',type:'bonus',kind:'self',buffs:[{type:'evasionBuff',turns:2,amount:5}]};events.length=0;C.resolveCast(b,buff,[],ctx,b);assert.ok(b.buffs.evasionBuff);assert.ok(b.statuses.madness);assert.ok(events.findIndex(e=>e.effect?.type==='evasionBuff')<events.findIndex(e=>e.effect?.type==='madness'));
 M.addThreat(a,c,ctx);M.addThreat(a,c,ctx);C.resolveCast(c,buff,[],ctx,c);assert.equal(M.threat(a,c).stacks,2);assert.equal(c.statuses.madness,undefined);C.startTurn(a,ctx);C.resolveCast(c,{...buff,activation:'passive'},[],ctx,c);assert.equal(c.statuses.madness,undefined);C.resolveCast(c,buff,[],ctx,c);assert.ok(c.statuses.madness);
});

test('memory locks one ready equipped active, preserves target cooldown, creates the exact 125% conversion for next turn and consumes once',()=>{
 const {C,M,N,R,a,b,ctx,skill}=scenario();C.startTurn(a,ctx);b.activeSkills=[copy(sword),{...sword,id:'cooling'}];b.cooldowns.cooling=R.createCooldown(b.turnCount,4);const before=plain(b.activeSkills),s=skill('memory',7);N.spend(a,s);const ready=a.cooldowns[s.id].readyTurn;C.resolveCast(a,s,[b],ctx);assert.ok(M.skillReason(b,sword));assert.equal(b.cooldowns[sword.id],undefined);assert.deepEqual(plain(b.activeSkills),before);assert.equal(M.skillList(a,a.activeSkills)[2].id,s.id);C.endTurn(a,ctx);assert.ok(b.statuses['mindSkillLock:'+sword.id]);C.startTurn(a,ctx);
 const copied=M.skillList(a,a.activeSkills)[2];assert.equal(copied.id,'anastasia-memory-copy');assert.equal(copied.rank,4);assert.equal(copied.type,'action');assert.equal(copied.cost,12);assert.equal(copied.range,4.5);near(R.damageRange(copied,a,b).min.magic,225);assert.equal(R.damageTypeOf(copied),'magic');assert.equal(copied.physical.min.base,100);assert.equal(copied.secondary.type,'magic');assert.ok(N.usable(a,copied));a.rankedAI=true;assert.ok(N.actionSkills(a).some(x=>x.memoryCopy));N.spend(a,copied);assert.equal(C.resolveCast(a,copied,[b],ctx).damage,225);assert.equal(a.buffs.stolenMemory,undefined);assert.equal(a.cooldowns[s.id].readyTurn,ready);assert.equal(C.resolveCast(a,copied,[b],ctx).blocked,true);
 C.startTurn(b,ctx);assert.ok(M.skillReason(b,sword));C.endTurn(b,ctx);assert.equal(M.skillReason(b,sword),'');
});
const copy=x=>JSON.parse(JSON.stringify(x));

test('memory has no copy without a lock; special skills are still copied; unused copies expire after the next full turn',()=>{
 for(const mode of ['none','immune','unsupported','expiry']){const {C,M,a,b,ctx,logs,skill}=scenario();C.startTurn(a,ctx);b.activeSkills=mode==='none'?[]:[mode==='unsupported'?{...sword,npcSummon:'tombMummy'}:sword];if(mode==='immune')C.applyEffect(b,b,{type:'controlImmunity',turns:2},ctx);C.resolveCast(a,skill('memory',7),[b],ctx);
 if(mode!=='expiry'){if(mode==='unsupported'){assert.ok(M.skillReason(b,sword));assert.ok(a.buffs.stolenMemory);assert.equal(a.buffs.stolenMemory.skill.npcSummon,'tombMummy');assert.ok(!logs.some(s=>s.includes('Không thể sao chép')));}else{assert.equal(a.buffs.stolenMemory,undefined);assert.equal(M.skillReason(b,sword),'');}continue;}
 C.endTurn(a,ctx);assert.ok(a.buffs.stolenMemory);C.startTurn(b,ctx);C.endTurn(b,ctx);assert.ok(a.buffs.stolenMemory);C.startTurn(a,ctx);assert.ok(M.skillList(a,a.activeSkills)[2].memoryCopy);C.endTurn(a,ctx);assert.equal(a.buffs.stolenMemory,undefined);assert.equal(M.skillList(a,a.activeSkills)[2].id,'anastasia-memory');}
});

test('surrogate divides post-shield damage exactly, bypasses secondary mitigation and shields, prevents chains and stops on death or expiration',()=>{
 for(const rank of [1,7]){const {C,a,b,c,ctx,skill}=scenario();C.startTurn(a,ctx);C.resolveCast(a,skill('surrogate',rank),[b],ctx);a.shield=20;b.shield=999;b.baseStats.damageReduction=95;C.resolveCast(b,{...skill('surrogate',rank),aura:{...skill('surrogate',rank).aura}},[c],ctx);const ahp=a.hp,bhp=b.hp,chp=c.hp,share=rank===1?10:25;C.damage(a,120,{source:c,type:'magic'},ctx);assert.equal(ahp-a.hp,100-share);assert.equal(bhp-b.hp,share);assert.equal(c.hp,chp);assert.equal(a.shield,0);assert.equal(b.shield,999);
 b.hp=1;C.damage(a,100,{source:c,type:'physical'},ctx);assert.equal(b.hp,0);const hp=a.hp;C.damage(a,100,{source:c,type:'physical'},ctx);assert.equal(hp-a.hp,100);assert.equal(a.buffs.nightmareLink,undefined);}
 const {C,a,b,c,ctx,skill}=scenario();C.startTurn(a,ctx);C.resolveCast(a,skill('surrogate'),[b],ctx);C.endTurn(a,ctx);for(let i=0;i<2;i++){C.startTurn(a,ctx);C.endTurn(a,ctx);}assert.equal(a.buffs.nightmareLink,undefined);const hp=b.hp;C.damage(a,100,{source:c,type:'magic'},ctx);assert.equal(b.hp,hp);
});

test('memory never selects an NPC basic with a custom ID; copied NPC secondary damage is rebuilt from Anastasia',()=>{
 const {C,M,N,a,b,ctx,skill}=scenario();C.startTurn(a,ctx);b.basic={...sword,id:'npc-custom-basic'};b.kit=[b.basic,{...sword,id:'npc-missing',secondary:null,secondaryMissing:{minimum:5,ratio:.1}}];delete b.activeSkills;assert.equal(M.lockableSkills(b).length,1);C.resolveCast(a,skill('memory',7),[b],ctx);assert.equal(b.statuses['mindSkillLock:npc-custom-basic'],undefined);assert.ok(b.statuses['mindSkillLock:npc-missing']);C.startTurn(a,ctx);const copy=M.skillList(a,a.activeSkills)[2],prepared=N.prepareAttack(a,b,copy,ctx);assert.equal(prepared.secondary.type,'magic');assert.ok(prepared.secondary.min>=5);
 assert.equal(M.copySkill({...sword,status:{type:'bleed',turns:2}}).status.type,'bleed');assert.equal(M.copySkill({...sword,factoryMissingHealth:.1}).factoryMissingHealth,.1);
});
