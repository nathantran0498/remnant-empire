import test from 'node:test';
import assert from 'node:assert/strict';
import {model} from './model.mjs';
const {Art,CP}=model();
const robin={companionId:'robin',hp:10,buffs:{},statuses:{},team:'hero'};
const pose=(u,t)=>Art.layout(u,0,0,80,t);
const joint=(f,name)=>Array.from(f.parts.find(p=>p.name===name).pose);
test('Robin breathes, plants her feet and eases out of either stride without changing combat state',()=>{
 for(const fxRear of [true,false]){
  const u={...robin,fxRear},idle=pose(u,0);
  assert.notDeepEqual(joint(idle,'head'),joint(pose(u,800),'head'));
  assert.deepEqual(joint(idle,'nearBoot'),joint(pose(u,800),'nearBoot'));
  const walking={...u,walk:1,fxStride:.18},before=JSON.stringify(walking);
  assert.notDeepEqual(joint(pose(walking,0),'nearBoot'),joint(idle,'nearBoot'));
  const stop={...walking,walk:0,fxMoveStop:500};
  assert.deepEqual(joint(pose(stop,500),'nearBoot'),joint(pose(walking,500),'nearBoot'));
  assert.deepEqual(joint(pose(stop,700),'nearBoot'),joint(idle,'nearBoot'));
  assert.equal(JSON.stringify(walking),before);
 }
});
test('Robin skills blend back to resting joints and her two hands strike independently',()=>{
 const poses=new Set();
 for(const skill of [CP.basic('robin'),...CP.nodesFor('robin').map(n=>CP.ability({},n.id,3))]){
  if(skill.activation==='passive')continue;
  const u={...robin,fxCast:{skillId:skill.id,start:0,release:240,flight:280,duration:680}};
  const frames=[];
  for(let t=0;t<=680;t+=10){
   const f=pose(u,t);
   for(const part of f.parts)assert.ok(part.pose.every(Number.isFinite));
   frames.push(joint(f,'nearHand'));
  }
  assert.deepEqual(frames.at(-1),joint(pose(robin,680),'nearHand'));
  poses.add(JSON.stringify(frames));
 }
 assert.ok(poses.size>=6);
});
test('Robin reactions, frozen pose, dash offsets and target picking follow the drawn body',()=>{
 assert.ok(Art.hitTest(robin,0,-60,0,0,80,0));
 assert.equal(Art.hitTest(robin,70,-60,0,0,80,0),false);
 const idle=joint(pose(robin,100),'body');
 for(const state of [{hit:0},{fxDodge:0},{statuses:{stun:{turns:1}}}]){
  assert.notDeepEqual(joint(pose({...robin,...state},100),'body'),idle);
 }
 assert.ok(!pose({...robin,statuses:{freeze:{turns:1}}},100).parts);
 const rush={...robin,fxRobinRush:{start:0,duration:300,projection:.7,from:{x:1,y:2},to:{x:3,y:3}}};
 assert.ok(pose(rush,0).groundX<pose(rush,100).groundX);
 assert.equal(pose(rush,300).groundX||0,0);
});
