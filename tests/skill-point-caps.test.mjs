import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
import {setup} from './helpers.mjs';
const m=model(),{P,CP,R,T}=m;
const raw=(level=105)=>({version:10,inventoryVersion:1,name:'Point cap QA',classId:'Fighter',level,xp:0,opening:{completed:true},ranks:{},loadout:[]});
const spent=s=>Object.values(s.ranks).reduce((a,b)=>a+b,0)+s.basicRank-1;
test('player earned points stop at 100 across all classes and remain separate from spent points',()=>{
 assert.equal(P.MAX_SKILL_POINTS,100);
 for(const classId of Object.keys(R.CLASSES))for(const level of [1,99,100,101,102,103,104,105]){
  const p=P.normalizeProgress({...raw(level),classId});
  assert.equal(P.earnedSkillPoints(p),Math.min(level,100));assert.equal(P.skillPoints(p),Math.min(level,100));
  assert.ok(P.learn(p,P.nodesFor(classId)[0].id));assert.equal(P.skillPoints(p),Math.min(level,100)-1);
 }
});
test('existing full class trees preserve all 100 spent points and stable loadouts after repeated loading',()=>{
 for(const classId of Object.keys(R.CLASSES)){
  const nodes=P.nodesFor(classId),p=P.normalizeProgress({...raw(),classId,ranks:Object.fromEntries(nodes.map(n=>[n.id,5])),loadout:nodes.filter(n=>n.activation==='active').slice(-4).map(n=>n.id)});
  assert.equal(P.spentPoints(p),100,classId);assert.equal(P.skillPoints(p),0);assert.equal(p.refundedSkills,undefined);
  for(const id of p.loadout.filter(Boolean))assert.ok(p.ranks[id]>0);
  const again=P.normalizeProgress(plain(p));assert.deepEqual(plain(again),plain(p));
  const ranks=plain(p.ranks),node=nodes.find(n=>P.rankOf(p,n.id)<5);if(node){assert.equal(P.learn(p,node.id),false);assert.deepEqual(plain(p.ranks),ranks);}
 }
});
test('level ups at 101 do not award points, and resets/class changes/test level edits refund only the capped budget',()=>{
 const p=P.normalizeProgress(raw(100));p.xp=R.xpRequired(100);const higher=P.normalizeProgress(p);assert.equal(higher.level,101);assert.equal(P.skillPoints(higher),100);
 assert.ok(P.learn(higher,'fighter-strike'));higher.relz=20000;assert.ok(P.resetSkills(higher));assert.equal(P.skillPoints(higher),100);assert.ok(P.changeClass(higher,'Wizard'));assert.equal(P.skillPoints(higher),100);
 const trial=P.normalizeProgress({...raw(99),testServer:true});assert.ok(T.setLevel(trial,105));assert.equal(P.skillPoints(trial),100);assert.ok(T.setLevel(trial,99));assert.equal(P.skillPoints(trial),99);
});
test('companions cap at 102 points including paid basic ranks; complete 14-node trees cost exactly 102',()=>{
 assert.equal(CP.MAX_SKILL_POINTS,102);
 for(const id of Object.keys(CP.CATALOG))for(const level of [1,100,101,102,103,104,105]){
  const p=P.normalizeProgress({...raw(),companions:{version:2,roster:{[id]:{unlocked:true,level,xpVersion:CP.XP_VERSION}}}});assert.equal(CP.points(CP.state(p,id)),Math.min(level,102));
  assert.ok(CP.learn(p,CP.nodesFor(id)[0].id));assert.equal(CP.points(CP.state(p,id)),Math.min(level,102)-1);
 }
 for(const id of ['cynthia','fleurdelys','anastasia','bruno','carlia']){
  const p=P.normalizeProgress({...raw(),companions:{version:2,roster:{[id]:{unlocked:true,kitVersion:1,level:105,xpVersion:CP.XP_VERSION,basicRank:5,ranks:Object.fromEntries(CP.nodesFor(id).map(n=>[n.id,7]))}}}}),s=CP.state(p,id);
  assert.equal(spent(s),102,id);assert.equal(CP.points(s),0);assert.deepEqual(plain(P.normalizeProgress(plain(p)).companions),plain(p.companions));
 }
});
test('companion XP rollover and test resets stop awarding points after 102 without restricting levels or XP',()=>{
 const p=P.normalizeProgress({...raw(),testServer:true});CP.setTestLevel(p,'fleurdelys',102);const s=CP.state(p,'fleurdelys');assert.equal(CP.points(s),102);CP.grantXP(p,'fleurdelys',CP.xpRequired(102));assert.equal(CP.state(p,'fleurdelys').level,103);assert.equal(CP.points(CP.state(p,'fleurdelys')),102);
 CP.learn(p,'fleurdelys-tide');assert.equal(CP.points(CP.state(p,'fleurdelys')),101);assert.ok(CP.setTestLevel(p,'fleurdelys',105));assert.equal(CP.points(CP.state(p,'fleurdelys')),102);assert.ok(CP.setTestLevel(p,'fleurdelys',101));assert.equal(CP.points(CP.state(p,'fleurdelys')),101);
});
for(const standalone of [false,true])test(`skill badges and reset confirmation show capped points (${standalone?'bundle':'modules'})`,()=>{
 const h=setup({create:false,battle:false,standalone,saved:{...raw(),relz:10000,ranks:{'fighter-strike':1},companions:{version:2,roster:{fleurdelys:{unlocked:true,level:105,xpVersion:2}}}}});
 try{h.$('#continue-character').click();assert.equal(h.$('#nav-points').textContent,'99');assert.equal(h.$('#nav-companion-points').textContent,'102');h.window.RemnantGame.navigate('companions');h.$('.companion-open[data-companion="fleurdelys"]').click();assert.equal(h.$('.companion-points').textContent,'102');h.window.RemnantGame.navigate('skills');h.$('#reset-skills').click();assert.match(h.$('#skill-reset-description').textContent,/100 điểm kỹ năng/);assert.doesNotMatch(h.$('#skill-reset-description').textContent,/105 điểm/);}finally{h.window.close();}
});
