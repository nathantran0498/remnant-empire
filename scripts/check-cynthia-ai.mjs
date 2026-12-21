import assert from 'node:assert/strict';
import {model} from './model.mjs';
const {R,CP,C,K,Y,N}=model();
function setup(names,gap=1.25,sword=1){
 const actor=(id,team,x)=>C.makeActor({...R.statsFor('Fighter',75),health:6000,accuracy:500,critChance:0},{id,name:id,team,x,y:6});
 const u=actor('cynthia','enemy',10),t=actor('player','hero',10-gap);
 u.companionId='cynthia';u.rankedAI=true;u.basic=CP.basic('cynthia');
 u.kit=[u.basic,...names.map(n=>CP.ability({},'cynthia-'+n,3))];
 Object.assign(u.passives,{psychicSword:true,psychicBloodlion:.45});
 const ctx={actors:[u,t],activeActorId:u.id,random:()=>.1,terrainFree:()=>true,lineClear:()=>true};
 C.beginBattle(ctx.actors,ctx.actors,ctx);C.startTurn(u,ctx);u.mana=u.maxMana=600;
 Object.assign(Y.anchor(u),{x:u.x-sword,y:6});
 return {u,t,ctx};
}
for(const name of ['lionfist','goldmane','swap','aegis']){
 const {u,t,ctx}=setup([name],2.3,1.2);
 const pick=K.supportPlan(u,ctx.actors,[t],ctx,{free:()=>true,visible:ctx.lineClear});
 assert.equal(pick?.skill.id,'cynthia-'+name);
 assert.ok(Number.isFinite(pick.point.x)&&Number.isFinite(pick.point.y));
 assert.equal(pick.point.x,name==='swap'||name==='aegis'?8.8:10);
 assert.equal(Y.castReason(u,pick.skill,[],{...ctx,castPoint:pick.point}),'');
 N.spend(u,pick.skill,ctx);
 C.resolveCast(u,pick.skill,[],{...ctx,castPoint:pick.point},u);
 assert.ok(!u.bonus&&u.action);
 assert.equal(u.x,name==='swap'?8.8:10);
}
{
 const {u,t,ctx}=setup(['liondance'],3.75,2);
 const plan=N.attackPlan(u,[t],ctx,{scorePlan:(_plan,actor)=>{assert.equal(actor,u);return 17;}});
 assert.equal(plan.score,17);
 assert.equal(plan.skill.sourceMode,'anchor');
 assert.equal(plan.targets[0],t);
 assert.equal(plan.skill.castOrigin.x,8);
 assert.equal(Y.castReason(u,plan.skill,plan.targets,{...ctx,castPoint:plan.point}),'');
 assert.equal(N.attackPlan(u,[t],{...ctx,lineClear:()=>false}),null);
 Y.anchor(u).x=5;
 assert.equal(N.attackPlan(u,[t],ctx),null);
}
{
 const {u,t,ctx}=setup(['echo']);
 t.x=11.25; // Recalled sword appears on the right with an open landing.
 const first=N.attackPlan(u,[t],ctx);
 N.spend(u,first.skill,ctx);
 C.resolveCast(u,first.skill,first.targets,{...ctx,castPoint:first.point});
 const next=N.attackPlan(u,[t],ctx);
 assert.ok(next?.skill.psychicFollow);
 assert.notEqual(next.skill.sourceMode,first.skill.sourceMode);
 N.spend(u,next.skill,ctx);
 assert.equal(N.attackPlan(u,[t],ctx),null);
}
console.log('Cynthia AI: four support endpoints, sword reach, line of sight, scoring and follow-up passed.');

// A sword command has its own budget. Targeting, recalls, swaps and source
// changes must never grant a second command or spend Cynthia's walk.
{
 const {u,t,ctx}=setup([],1.25,3.8);
 const a=Y.anchor(u),budget=()=>[u.x,u.y,u.action,u.bonus,u.move,u.mana];
 const before=budget();
 const far={x:u.x+4,y:u.y};
 for(const p of [u,t,a,{x:far.x+.001,y:u.y},{x:NaN,y:6},null])assert(!Y.command(u,p,ctx));
 assert(!Y.command(u,far,{...ctx,terrainFree:()=>false}));
 assert(!Y.command(u,far,{...ctx,lineClear:()=>false}));
 assert(Y.commandChoice(u,far,ctx).valid);
 assert(Y.command(u,far,ctx));
 assert.deepEqual(budget(),before);
 assert.equal(a.x,far.x);
 assert.equal(Y.sourcePoint(u,{psychicOrigin:true,sourceMode:'anchor'}),a);
 Y.recall(u,ctx);assert(!Y.command(u,far,ctx));
 C.endTurn(u,ctx);C.startTurn(u,ctx);
 u.move=0;u.action=u.bonus=false;
 assert(Y.command(u,far,ctx));
 assert(!Y.command(u,{x:12,y:6},ctx));
 assert.equal(u.move,0);assert(!u.action&&!u.bonus);
}
