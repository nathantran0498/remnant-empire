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
