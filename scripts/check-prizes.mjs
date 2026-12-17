import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {model} from './model.mjs';

const {Q,W,P,R}=model();
const context={RemnantEconomy:Q,RemnantWorld:W,RemnantProgression:P,RemnantRules:R};
runInNewContext(readFileSync(new URL('../dist/checkin.js',import.meta.url),'utf8'),context);
const {openLimit,rollPrize,applyPrizes}=context.RemnantCheckIn;
const player=()=>Q.normalize({classId:'Fighter',level:65,gifts:{gift:61,chest:10},world:{materials:{}}});
const p=player();
for(const [count,limit] of [[0,0],[1,1],[9,1],[10,10],[49,49],[50,50],[61,50]]){
 p.gifts.gift=count;
 assert.equal(openLimit(p,'gift'),limit);
}
for(const id of ['rename','reset','shard'])assert.equal(openLimit({gifts:{[id]:20}},id),0);
const coins={kind:'coins',amount:500};
const before=JSON.stringify(p);
for(const [n,list] of [[1,[]],[2,[coins,null]],[2,[coins,{kind:'gear',id:'?',amount:1}]],[51,Array(51).fill(coins)]]){
 assert.equal(applyPrizes(p,'gift',n,list),undefined);
 assert.equal(JSON.stringify(p),before);
}
const gear=rollPrize(p,'gift',()=>0.55);
assert.equal(gear.kind,'gear');
const receipt=applyPrizes(p,'gift',50,[gear,gear,...Array(48).fill(coins)]);
assert.equal(p.relz,24100);
assert.equal(receipt.length,2);
assert.equal(receipt[0].amount,2);
assert.equal(Object.keys(p.gearCounts).length,2);
assert.equal(p.gifts.gift,11);
const shard={kind:'gifts',id:'shard',amount:2};
assert.equal(applyPrizes(p,'chest',1,[shard])[0].amount,2);
assert.equal(applyPrizes(p,'chest',2,[shard,shard]),undefined);
assert.equal(p.gifts.chest,9);
assert.equal(p.gifts.shard,2);
for(const box of ['gift','chest']){
 for(let i=0;i<100;i++){
  const a=player(),prize=rollPrize(a,box,()=>i/100);
  assert.ok(applyPrizes(a,box,1,[prize])?.[0].name);
 }
}
console.log('Gift boxes: batch limits, receipt validation, separate gear copies, all reward categories passed.');
