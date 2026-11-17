import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
const {R,P,C}=model();
test('turn regeneration is exactly 33% of effective Internal Energy, rounded to two decimals; the positive stat remains unchanged',()=>{
 for(const [internalEnergy,expected] of [[1.25,.41],[1.52,.5],[10,3.3],[100,33],[123.456,40.74],[1000,330]]){
  const stats=R.aliases({...R.statsFor('Warlock',10),internalEnergy,energy:1000}),a=C.makeActor(stats,{id:'a'}),events=[],ctx={actors:[a],emit:(type,data)=>events.push({type,...data})};a.mana=0;C.startTurn(a,ctx);assert.equal(a.mana,expected);assert.equal(a.manaRegen,expected);assert.equal(a.lastEnergyRegen,expected);assert.equal(a.internalEnergy,internalEnergy);assert.equal(a.baseStats.internalEnergy,internalEnergy);assert.ok(Number.parseFloat(P.formatStat('internalEnergy',a.internalEnergy))>0);C.endTurn(a,ctx);C.startTurn(a,ctx);assert.equal(a.mana,R.round2(expected*2));assert.equal(events.filter(e=>e.type==='energy').length,expected?2:0);
 }
});
test('all six classes use current gear-adjusted Internal Energy; regeneration occurs only for the actor starting its turn and never exceeds capacity',()=>{
 for(const classId of Object.keys(R.CLASSES)){
  const p=P.normalizeProgress({version:10,inventoryVersion:1,name:'Astra',classId,level:30,ranks:{}}),item=P.standardItems().find(i=>i.slot==='necklace'&&i.primary.internalEnergy&&i.requiredLevel<=30&&i.classes.includes(classId));p.gearCounts[item.id]=1;p.equipment.necklace=item.id;const stats=P.characterStats(p),a=C.makeActor(stats,{id:'a'}),b=C.makeActor(stats,{id:'b'}),ctx={actors:[a,b]};a.mana=0;b.mana=0;const regen=R.round2(stats.internalEnergy*.33);C.startTurn(a,ctx);assert.equal(a.mana,regen);assert.equal(b.mana,0);C.endTurn(a,ctx);assert.equal(a.mana,regen);a.mana=R.round2(a.maxMana-.01);C.startTurn(a,ctx);assert.equal(a.mana,a.maxMana);assert.equal(a.lastEnergyRegen,.01);assert.equal(a.internalEnergy,stats.internalEnergy);assert.equal(R.energyRegen(stats),regen);
 }
});
test('percentage equipment affixes affect the source stat before regeneration is rounded',()=>{
 const base=R.statsFor('Wizard',20),stats=P.sumStats(base,[{primary:{internalEnergy:20},affixes:[{stat:'internalEnergy',kind:'percent',value:15}]}]);assert.equal(R.energyRegen(stats),R.round2(stats.internalEnergy*.33));assert.deepEqual(plain(base),plain(R.statsFor('Wizard',20)));
});
