import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
import {setup} from './helpers.mjs';

function encounter(type='wolf',distance=1.4){
 const m=model(),{W,C,R,N}=m,level=W.FOES[type].bossLevel||W.FOES[type].minLevel||10,stats=W.enemyStats({type,level});
 const unit=C.makeActor(stats,{...stats,id:'foe',team:'enemy',x:0,y:0});unit.kit=N.kit(unit);unit.basic=unit.kit[0];
 const peer=R.statsFor('Fighter',level),target=C.makeActor({...peer,health:Math.max(500,peer.health*4)},{id:'target',team:'hero',x:distance,y:0});target.basic=R.basicAttack('Fighter');
 const all=[unit,target],ctx={actors:all,random:()=>.1},options={visible:()=>true,landingNear:t=>({x:t.x-.8,y:t.y})};
 return {...m,unit,target,all,ctx,options,plan:()=>N.attackPlan(unit,[target],ctx,options)};
}

test('a real wolf uses both attacks and its buff over several turns while respecting mana and cooldowns',()=>{
 const {C,N,R,unit,target,all,ctx,plan}=encounter(),used=[];
 for(let turn=0;turn<10;turn++){
  C.startTurn(unit,ctx);target.hp=target.maxhp;C.startTurn(target,ctx);
  const support=N.supportPlan(unit,all,[target],plan(),()=>true,()=>null);
  if(support){assert.ok(N.usable(unit,support.skill));N.spend(unit,support.skill);C.resolveCast(unit,support.skill,[],ctx,unit);used.push(support.skill.id);}
  const action=plan();assert.ok(action);assert.ok(N.usable(unit,action.skill));N.spend(unit,action.skill);C.resolveCast(unit,action.skill,action.targets,ctx);unit.lastTacticalSkill=action.skill.id;used.push(action.skill.id);
  assert.ok(unit.mana>=0&&unit.mana<=unit.maxMana);if(action.skill.cd)assert.ok(R.cooldownRemaining(unit.cooldowns[action.skill.id],unit.turnCount)>0);
  C.endTurn(unit,ctx);C.endTurn(target,ctx);
 }
 for(const id of ['attack','npc-wolf-bite','npc-wolf-pounce','npc-wolf-howl'])assert.ok(used.includes(id),id);
});

test('a buff plus a basic is considered when the buff cannot be combined with the strongest attack',()=>{
 const {C,N,unit,target,all,ctx,plan}=encounter();unit.mana=18;
 const attack=plan();assert.equal(attack.skill.id,'npc-wolf-bite');
 const before=plain(all),support=N.supportPlan(unit,all,[target],attack,()=>true,()=>null);assert.equal(support.skill.id,'npc-wolf-howl');assert.deepEqual(plain(all),before);
 N.spend(unit,support.skill);C.resolveCast(unit,support.skill,[],ctx,unit);assert.equal(plan().skill.id,'attack');
 unit.mana=unit.maxMana;unit.bonus=true;unit.cooldowns={};assert.equal(N.supportPlan(unit,all,[target],plan(),()=>true,()=>null),null,'do not recast a buff still active');
});

test('generic offensive stat buffs can prepare an approach, while irrelevant defenses and premature buffs are saved',()=>{
 const {N,R,unit,target,all,ctx,plan}=encounter('greatBear',3.5);unit.mana=unit.maxMana=100;
 assert.equal(N.supportPlan(unit,all,[target],plan(),()=>true,()=>null).skill.id,'npc-greatBear-hide');
 const flower=encounter('flowerchomper',2.8);flower.target.basic=R.basicAttack('Fighter');
 assert.equal(flower.N.supportPlan(flower.unit,flower.all,[flower.target],flower.plan(),()=>true,()=>null),null,'pure magic resistance is not useful against a physical-only opponent');
 flower.target.basic=R.basicAttack('Wizard');assert.equal(flower.N.supportPlan(flower.unit,flower.all,[flower.target],flower.plan(),()=>true,()=>null).skill.id,'npc-flowerchomper-mirage');
 const far=encounter('wolf',12);assert.equal(far.N.supportPlan(far.unit,far.all,[far.target],far.plan(),()=>true,()=>null),null);
});

test('finishing with a basic and waiting for a real mana shortage still beat spending; reusing a ready skill is not penalized',()=>{
 const {N,unit,target,all,plan}=encounter();const first=plan();unit.lastTacticalSkill=first.skill.id;assert.equal(plan().score,first.score);
 target.hp=1;assert.equal(plan().skill.id,'attack');assert.equal(N.supportPlan(unit,all,[target],plan(),()=>true,()=>null),null);
 target.hp=target.maxhp;unit.mana=0;assert.equal(plan().skill.id,'attack');
});

for(const standalone of [false,true])test(`an archer moves into its ready control skill's range instead of staying at basic range (${standalone?'packaged':'modules'})`,async()=>{
 const h=setup({create:false,battle:false,standalone,saved:{version:10,name:'Astra',classId:'Fighter',level:20,opening:{completed:true},world:{zoneId:'irrowa'}}});try{
  const {RemnantGame:G,RemnantCombat:C,RemnantRules:R}=h.window,actors=[],casts=[],make=C.makeActor,resolve=C.resolveCast;
  C.makeActor=(...args)=>{const a=make(...args);actors.push(a);return a;};C.resolveCast=(unit,skill,targets,...rest)=>{if(unit.foeType==='archer'&&targets.length)casts.push({id:skill.id,distance:Math.hypot(unit.x-targets[0].x,unit.y-targets[0].y)});return resolve(unit,skill,targets,...rest);};
  h.rules.CLASSES.Fighter.base.agility=100000;h.rules.CLASSES.Fighter.base.health=100000;h.$('#continue-character').click();G.navigate('exploration');G.launchEncounter({id:'archer-control',zoneId:'irrowa',arenaId:'forest-clearing',members:[{type:'archer',level:5}]});await h.ready();
  const hero=actors.findLast(a=>a.id==='hero'),archer=actors.findLast(a=>a.foeType==='archer');Object.assign(hero,{x:12,y:6});Object.assign(archer,{x:7.8,y:6});archer.cooldowns['npc-archer-aim']=R.createCooldown(archer.turnCount,4);
  h.$('#end-turn').click();await h.ready();assert.ok(casts.some(c=>c.id==='npc-archer-snare'&&c.distance<=4.001),JSON.stringify(casts));
 }finally{h.window.close();}
});
