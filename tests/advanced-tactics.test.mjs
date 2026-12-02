import test from 'node:test';
import assert from 'node:assert/strict';
import {harness,plain} from './model.mjs';
import {setup} from './helpers.mjs';
const basic={id:'attack',name:'Đánh thường',activation:'active',kind:'enemy',type:'action',damageType:'true',true:{min:10,max:10},cost:0,range:5,cd:0};
const opts={visible:()=>true,landingNear:()=>null};

test('AoE searches cast centers between enemies and still casts efficiently against one target',()=>{
 const {a,b,C,R,N,ctx,actors}=harness();Object.assign(a,{mana:40,maxMana:40,accuracy:1000,basic,kit:[]});b.x=3;b.y=-.9;b.evasion=0;
 const other=C.makeActor({...R.statsFor('Fighter',30),health:1000,evasion:0},{id:'third',team:'enemy',x:3,y:.9});actors.push(other);
 const area={...basic,id:'nova',kind:'area',range:4,radius:1,cost:1,true:{min:25,max:25}};a.kit=[basic,area];
 const before=plain([a,b,other]),plan=N.attackPlan(a,[b,other],ctx,opts);assert.equal(plan.skill.id,'nova');assert.equal(plan.targets.length,2);assert.ok(plan.point.y>-.3&&plan.point.y<.3);assert.deepEqual(plain([a,b,other]),before,'planning must not mutate combat');
 assert.equal(N.attackPlan(a,[b],ctx,opts).skill.id,'nova');
 b.x=4.8;b.y=0;const edge=N.attackPlan(a,[b],ctx,opts);assert.equal(edge.skill.id,'nova');assert.ok(Math.hypot(edge.point.x-a.x,edge.point.y-a.y)<=4.001);
});

test('line and cone aim between directions, and walls remove blocked victims',()=>{
 const {a,b,C,R,N,ctx,actors}=harness();b.x=2;b.y=-.35;b.evasion=0;a.accuracy=1000;
 const other=C.makeActor({...R.statsFor('Fighter',30),health:1000,evasion:0},{id:'third',team:'enemy',x:2,y:.35});actors.push(other);
 for(const geometry of [{shape:'line',width:.8},{shape:'cone',angle:Math.PI/7}]){
  a.kit=[basic,{...basic,id:'sweep',kind:'area',range:3,cost:0,true:{min:20,max:20},...geometry}];
  assert.equal(N.attackPlan(a,[b,other],ctx,opts).targets.length,2);
  const blocked=N.attackPlan(a,[b,other],ctx,{...opts,visible:(_,point)=>point.id!=='third'});assert.ok(blocked.targets.every(t=>t.id!=='third'));
 }
});

test('mana is reserved for a concrete next-turn finisher, but an immediate kill takes priority',()=>{
 const {a,b,N,ctx}=harness();Object.assign(a,{mana:6,maxMana:30,internalEnergy:2,accuracy:1000});a.baseStats.internalEnergy=2;b.evasion=0;b.hp=38;b.shield=0;b.x=2;
 a.basic=basic;a.kit=[basic,{...basic,id:'poke',cost:3,true:{min:17,max:17}},{...basic,id:'finisher',cost:8,true:{min:30,max:30}}];
 const reserve=N.energyReservation(a,[b],ctx,opts.visible);assert.equal(reserve,8);assert.equal(N.attackPlan(a,[b],ctx,opts).skill.id,'attack');
 b.hp=16;assert.equal(N.attackPlan(a,[b],ctx,opts).skill.id,'poke');
 a.mana=0;b.hp=100;assert.equal(N.attackPlan(a,[b],ctx,opts).skill.id,'attack');
});

test('relative strength and remaining health determine whether melee disengages',()=>{
 const {a,b,N,C,R}=harness();a.basic={...basic,range:1.5};b.basic={...basic,range:1.5};b.x=1.5;b.health=b.maxhp=a.maxhp;b.hp=b.maxhp;
 assert.equal(N.positionIntent(a,[a,b],[b]).retreat,false);
 a.hp=a.maxhp*.25;assert.equal(N.positionIntent(a,[a,b],[b]).retreat,true);
 const ally=C.makeActor(R.statsFor('Fighter',30),{id:'ally',team:a.team,x:1,y:1});a.hp=a.maxhp;assert.equal(N.positionIntent(a,[a,b,ally],[b]).retreat,false);
 a.basic.range=4;assert.equal(N.positionIntent(a,[a,b],[b]).retreat,true);
});

test('NPC actually attacks and then retreats with unused movement when injured',async()=>{
 const h=setup({classId:'Fighter',level:20,create:false,battle:false,saved:{version:10,name:'Astra',classId:'Fighter',level:20,opening:{completed:true,index:4},world:{zoneId:'irrowa'}}});
 try{
  const {RemnantGame:G,RemnantCombat:C,RemnantNPCSkills:N}=h.window,actors=[],casts=[],make=C.makeActor,resolve=C.resolveCast;
  C.makeActor=(...args)=>{const a=make(...args);actors.push(a);return a;};C.resolveCast=(...args)=>{if(args[0].team==='enemy')casts.push({x:args[0].x,y:args[0].y,unit:args[0]});return resolve(...args);};
  h.rules.CLASSES.Fighter.base.agility=10000;h.rules.CLASSES.Fighter.base.health=100000;
  h.$('#continue-character').click();G.navigate('exploration');const group={id:'melee-retreat',name:'Retreat',members:[{type:'wolf',level:10}],zoneId:'irrowa',arenaId:'forest-clearing'};G.exploration.zone.encounters.push(group);G.launchEncounter(group);await h.ready();
  const hero=actors.find(a=>a.id==='hero'),enemy=actors.findLast(a=>a.team==='enemy');enemy.x=hero.x+1.3;enemy.y=hero.y;enemy.hp=enemy.maxhp*.2;enemy.kit=enemy.kit.filter(s=>s.id==='attack');
  h.$('#end-turn').click();await h.ready();assert.ok(casts.length);const last=casts.at(-1);assert.ok(Math.hypot(enemy.x-last.x,enemy.y-last.y)>.3);assert.ok(h.$('#log').textContent.includes('lùi về vị trí an toàn'),h.$('#log').textContent+' '+JSON.stringify({x:enemy.x,y:enemy.y,hp:enemy.hp,move:enemy.move}));assert.equal(enemy.action,false);
 }finally{h.window.close();}
});
