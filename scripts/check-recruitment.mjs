import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {model,plain} from './model.mjs';
const {CP,J,Q:E,Balance}=model();
const first='knowledge-scroll-1';
const p={level:5,classId:'Fighter',opening:{completed:true},knowledgeScrolls:{},
 quests:{entries:Object.fromEntries(J.CHAIN.slice(0,-1).map(id=>[id,{status:'completed'}]))}};
assert(J.accept(p,'duty-arm','cedric'));
assert(J.recordTalk(p,'arch'));
const rewards=J.claim(p,'duty-arm','arch');
assert(!J.claim(p,'duty-arm','arch'));
assert.deepEqual(plain(rewards.filter(r=>r.type==='scroll')),[{type:'scroll',id:first,amount:3}]);
assert(rewards.some(r=>r.type==='gear')&&rewards.some(r=>r.type==='companionToken'));
const rules=readFileSync(new URL('../supabase/operations.sql',import.meta.url),'utf8');
assert.equal(JSON.parse(rules.match(/\('scrolls','(.*?)'::jsonb/)[1])['duty-arm'],3);
for(const id of Object.keys(CP.CATALOG)){
 const player=plain(p);
 E.addScrolls(player,first,3);
 E.awardStarterToken(player);
 player.opening.recruit={scrollsLeft:3};
 assert(CP.unlock(player,id));
 for(let i=0;i<3;i++){
  const result=CP.useScroll(player,id,first);
  assert.equal(result.xp,25);
  assert.equal(player.opening.recruit.scrollsLeft,2-i);
 }
 const m=player.companions.roster[id];
 assert.equal(m.level,2);assert.equal(m.xp,8);
 assert(CP.points(m)>0);
 assert.equal(CP.useScroll(player,id,first),null);
}
p.opening.recruit={scrollsLeft:3};
p.companionTokens=2;
assert(CP.unlock(p,'bruno')&&CP.unlock(p,'cynthia'));
E.addScrolls(p,first,1);E.addScrolls(p,'knowledge-scroll-2',1);
CP.useScroll(p,'cynthia',first);CP.useScroll(p,'bruno','knowledge-scroll-2');
assert.equal(CP.useScroll(p,'bruno',first),null);
assert.equal(p.opening.recruit.scrollsLeft,3);
for(const [id,min,max] of [['lumberjack',6,8],['crocodile',7,9]]){
 const entry=Balance.actors.get('m/'+id);
 assert.deepEqual([entry.min,entry.max],[min,max]);
}
console.log('Arch: one reward, starter scrolls, companion XP, tutorial ownership and Taxorr levels passed.');
