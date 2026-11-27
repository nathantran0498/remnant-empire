import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
const {R,P,C}=model();
test('turn regeneration is exactly 100% of effective Internal Energy, rounded to two decimals; the positive stat remains unchanged',()=>{
 for(const [internalEnergy,expected] of [[1.25,1.25],[1.52,1.52],[10,10],[100,100],[123.456,123.46],[400,400]]){
  const stats=R.aliases({...R.statsFor('Warlock',10),internalEnergy,energy:1000}),a=C.makeActor(stats,{id:'a'}),events=[],ctx={actors:[a],emit:(type,data)=>events.push({type,...data})};a.mana=0;C.startTurn(a,ctx);assert.equal(a.mana,expected);assert.equal(a.manaRegen,expected);assert.equal(a.lastEnergyRegen,expected);assert.equal(a.internalEnergy,internalEnergy);assert.equal(a.baseStats.internalEnergy,internalEnergy);assert.ok(Number.parseFloat(P.formatStat('internalEnergy',a.internalEnergy))>0);C.endTurn(a,ctx);C.startTurn(a,ctx);assert.equal(a.mana,R.round2(expected*2));assert.equal(events.filter(e=>e.type==='energy').length,expected?2:0);
 }
});
test('all six classes use current gear-adjusted Internal Energy; regeneration occurs only for the actor starting its turn and never exceeds capacity',()=>{
 for(const classId of Object.keys(R.CLASSES)){
  const p=P.normalizeProgress({version:10,inventoryVersion:1,name:'Astra',classId,level:30,ranks:{}}),item=P.standardItems().find(i=>i.slot==='necklace'&&i.primary.internalEnergy&&i.requiredLevel<=30&&i.classes.includes(classId));p.gearCounts[item.id]=1;p.equipment.necklace=item.id;const stats=P.characterStats(p),a=C.makeActor(stats,{id:'a'}),b=C.makeActor(stats,{id:'b'}),ctx={actors:[a,b]};a.mana=0;b.mana=0;const regen=R.round2(stats.internalEnergy);C.startTurn(a,ctx);assert.equal(a.mana,regen);assert.equal(b.mana,0);C.endTurn(a,ctx);assert.equal(a.mana,regen);a.mana=R.round2(a.maxMana-.01);C.startTurn(a,ctx);assert.equal(a.mana,a.maxMana);assert.equal(a.lastEnergyRegen,.01);assert.equal(a.internalEnergy,stats.internalEnergy);assert.equal(R.energyRegen(stats),regen);
 }
});
test('percentage equipment affixes affect the source stat before regeneration is rounded',()=>{
 const base=R.statsFor('Wizard',20),stats=P.sumStats(base,[{primary:{internalEnergy:20},affixes:[{stat:'internalEnergy',kind:'percent',value:15}]}]);assert.equal(R.energyRegen(stats),R.round2(stats.internalEnergy));assert.deepEqual(plain(base),plain(R.statsFor('Wizard',20)));
});

test('Chuyển Hoá restores its rank percentage of effective maximum energy',()=>{
 const p=P.normalizeProgress({classId:'Warlock',level:30}),a=C.makeActor(P.characterStats(p)),ctx={actors:[a]};
 for(const [rank,ratio] of [[1,.05],[2,.055],[3,.06],[4,.065],[5,.07]]){
  a.mana=0;a.hp=a.maxhp;
  C.utility(a,P.abilityFor(p,'warlock-convert',rank),a,ctx);
  assert.equal(a.mana,R.round2(a.maxMana*ratio));
 }
});
