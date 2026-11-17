import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
const {P,R}=model();
function fixture(classId='Fighter',relz=20000){
 const p=P.normalizeProgress({version:10,inventoryVersion:1,name:'Astra',classId,level:11,xp:156,relz,ranks:{},opening:{completed:true,index:4},world:{zoneId:'solgaard',materials:{wood:20,stone:20}},consumables:{heal:3},itemLoadout:['heal',null,null,null]});
 for(const slot of P.SLOTS){const item=P.standardItems().find(i=>i.slot===slot.id&&i.classes.includes(classId)&&i.requiredLevel<=p.level&&i.rarity==='Common');if(item){p.gearCounts[item.id]=2;p.equipment[slot.id]=item.id;}}
 const node=P.nodesFor(classId)[0];assert.ok(P.learn(p,node.id));return p;
}
test('first change is free for existing saves, returns every skill point and unequips without losing or duplicating gear',()=>{
 for(const from of Object.keys(R.CLASSES))for(const to of Object.keys(R.CLASSES).filter(id=>id!==from)){
  const p=fixture(from,0),before=plain(p);assert.equal(P.classChangeCost(p),0);assert.ok(P.changeClass(p,to));assert.equal(p.classId,to);assert.equal(p.relz,0);assert.equal(p.classChangeCount,1);assert.equal(P.classChangeCost(p),10000);assert.equal(P.skillPoints(p),11);assert.equal(P.spentPoints(p),0);assert.deepEqual(plain(p.ranks),{});assert.deepEqual(plain(p.loadout),[null,null,null,null]);assert.deepEqual(plain(p.equipment),{});
  for(const key of Object.keys(before).filter(k=>!['classId','ranks','loadout','equipment','classChangeCount'].includes(k)))assert.deepEqual(plain(p[key]),before[key],key);
  assert.deepEqual(plain(P.characterStats(p)),plain(P.characterStats({...p,ranks:{},equipment:{}})));const loaded=P.normalizeProgress(plain(p));assert.equal(loaded.classId,to);assert.equal(loaded.classChangeCount,1);assert.deepEqual(plain(loaded.gearCounts),before.gearCounts);
 }
});
test('subsequent changes cost exactly 10,000, survive reload and skill resets, and returning to an earlier class never restores ranks',()=>{
 let p=fixture();P.changeClass(p,'Warlock');p=P.normalizeProgress(plain(p));assert.ok(P.learn(p,'warlock-drain'));assert.ok(P.resetSkills(p));assert.equal(p.relz,15000);assert.equal(P.classChangeCost(p),10000);assert.ok(P.changeClass(p,'Fighter'));assert.equal(p.relz,5000);assert.equal(p.classChangeCount,2);assert.deepEqual(plain(p.ranks),{});assert.equal(P.skillPoints(p),11);
 const before=plain(p);assert.equal(P.changeClass(p,'Paladin'),false);assert.deepEqual(plain(p),before);p.relz=10000;assert.ok(P.changeClass(p,'Wizard'));assert.equal(p.relz,0);assert.equal(p.classChangeCount,3);
});
test('same or invalid class never charges or consumes the free change; migration preserves used-change count',()=>{
 const p=fixture(),before=plain(p);for(const id of ['Fighter','unknown','__proto__',null]){assert.equal(P.changeClass(p,id),false);assert.deepEqual(plain(p),before);}for(const [input,expected] of [[undefined,0],[-1,0],['2',2],[2.8,2],[null,0],[Infinity,0]])assert.equal(P.normalizeProgress({...before,classChangeCount:input}).classChangeCount,expected);
});
