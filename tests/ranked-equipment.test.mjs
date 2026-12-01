import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
import {setup} from './helpers.mjs';
const rng=seed=>()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const fresh=(P,classId,level)=>P.normalizeProgress({version:10,name:'Test',classId,level,inventoryVersion:1,gearCounts:{},equipment:{},ranks:{},opening:{completed:true}});
test('every class receives seven legal items with suitable primary stats and persistent, class-aware real affixes',()=>{
 const {P,K,R}=model(),catalogBefore=JSON.stringify([P.standardItems(),P.tombSetItems()]);
 for(const classId of Object.keys(R.CLASSES))for(const rank of [0,2,5,9])for(const random of [rng(rank+31),()=>0,()=>.999999999]){
  const p=fresh(P,classId,rank<2?30:rank<5?40:65);K.equipOpponent(p,rank,random);const items=P.equippedItems(p),focus=K.equipmentFocus(classId);
  assert.equal(items.length,7,classId);assert.equal(new Set(items.map(i=>i.slot)).size,7);
  for(const i of items){
   assert.ok(i.classes.includes(classId));assert.ok(i.requiredLevel<=p.level);assert.ok(!i.primary[focus.other]||i.primary[focus.main],classId+' '+i.name);
   if(classId!=='Warlock')assert.ok(i.affixes.every(a=>a.stat!==focus.other),classId+' wrong affix');
   const rarity=P.RARITIES.find(r=>r.id===i.rarity);assert.equal(i.affixes.length,rarity.basicLines);assert.equal(!!i.special,!!rarity.specialLines);if(i.setId)assert.equal(i.setId,classId.toLowerCase());
  }
  const saved=P.normalizeProgress(plain(p));assert.deepEqual(plain(saved.equipment),plain(p.equipment));assert.deepEqual(plain(P.characterStats(saved)),plain(P.characterStats(p)));
 }
 assert.equal(JSON.stringify([P.standardItems(),P.tombSetItems()]),catalogBefore,'opponent bias must not change player catalogs');
});
test('ranked outfits mix rarities, improve with rank, include coherent signature groups and retain set bonuses',()=>{
 const {P,K,R}=model(),random=rng(9108),averages=[],seenRarities=new Set(),seenGroups=new Set();let mixed=0,signature=0,hybrid=0;
 for(let rank=0;rank<10;rank++){
  let total=0;
  for(let n=0;n<40;n++){
   const p=fresh(P,n%2?'Wizard':'Paladin',rank<2?30:rank<5?40:65);K.equipOpponent(p,rank,random);const items=P.equippedItems(p),sets=items.filter(i=>i.setId);
   total+=items.reduce((s,i)=>s+P.RARITIES.findIndex(r=>r.id===i.rarity),0)/7;
   for(const i of items)seenRarities.add(i.rarity);
   if(new Set(items.map(i=>i.rarity)).size>1)mixed++;
   if(sets.length){signature++;seenGroups.add(sets.length);assert.ok([2,4,6,7].includes(sets.length));if(sets.length<7)hybrid++;const base=R.statsFor(p.classId,p.level),actual=P.sumStats(base,items),without=P.sumStats(base,items.map(i=>({...i,setId:null})));assert.ok(actual.armor>without.armor);assert.ok(actual.magicResist>without.magicResist);}
  }
  averages.push(total/40);
 }
 assert.equal(seenRarities.size,6);assert.ok(mixed>250);assert.ok(signature>50&&hybrid>30);assert.deepEqual([...seenGroups].sort(),[2,4,6,7]);assert.ok(averages[9]>averages[0]+3);assert.ok(averages[7]>averages[3]);
});
for(const standalone of [false,true])test(`match inspection describes randomized, class-focused mixed gear and keeps the saved opponent (${standalone?'packaged':'modules'})`,async()=>{
 const h=setup({create:false,battle:false,standalone,saved:{version:10,name:'Astra',classId:'Wizard',level:65,relz:10000,ranks:{},opening:{completed:true}}});try{
  const {RemnantRanked:K,RemnantGame:G,RemnantProgression:P}=h.window,key='remnant-character-v4';h.$('#continue-character').click();let p=JSON.parse(h.window.localStorage.getItem(key));p.ranked={season:K.SEASON,rating:2700,placements:['win','win','win']};const m=K.match(p,rng(720));
  const original=plain(m.opponent);h.window.localStorage.setItem(key,JSON.stringify(p));h.$('#continue-character').click();G.navigate('ranked');assert.match(h.$('.ranked-gear-explanation').textContent,/ngẫu nhiên theo class và hạng/);h.$('#ranked-inspect').click();
  assert.match(h.$('.ranked-gear-summary').textContent,/Ưu tiên.*Cường hóa \+\d/);assert.match(h.$('.ranked-gear-explanation').textContent,/cường hóa ngẫu nhiên/);assert.equal(h.window.document.querySelectorAll('.ranked-equipment>span').length,7);assert.ok([...h.window.document.querySelectorAll('.ranked-equipment small')].every(e=>/Lv\./.test(e.textContent)));
  const actual=JSON.parse(h.window.localStorage.getItem(key)).ranked.current.opponent;assert.deepEqual(plain(actual),original);assert.deepEqual(plain(P.equippedItems(actual.profile)),plain(P.equippedItems(original.profile)));
 }finally{h.window.close();}
});

test('opponent enhancement increases with rank, stays legal, and survives saves with unchanged rolls and full combat stats',()=>{
 const {P,K,R}=model(),ranges=[[0,2],[0,3],[1,4],[2,5],[3,6],[4,7],[5,8],[6,9],[7,11],[8,12]],means=[];
 const before=JSON.stringify([P.standardItems(),P.tombSetItems()]);
 for(let rank=0;rank<10;rank++){
  let total=0,count=0;
  for(const classId of Object.keys(R.CLASSES))for(const random of [rng(700+rank),()=>0,()=>.999999999]){
   const p=fresh(P,classId,65);K.equipOpponent(p,rank,random);const items=P.equippedItems(p);
   assert.equal(items.length,7);assert.equal(Object.keys(p.gearCounts).length,7);
   for(const item of items){
    const level=item.enhancementLevel||0;assert.ok(level>=ranges[rank][0]&&level<=ranges[rank][1]);total+=level;count++;
    const base=P.enhancedItem(item.id)?P.craftedItem(item.enhancementBaseId)||[...P.standardItems(),...P.tombSetItems()].find(i=>i.id===item.enhancementBaseId):item;
    assert.ok(base);assert.deepEqual(plain(item.affixes),plain(base.affixes));assert.deepEqual(plain(item.special),plain(base.special));assert.deepEqual(plain(item.primary),plain(P.enhancementPrimary(base.primary,level)));
   }
   const saved=P.normalizeProgress(plain(p));assert.deepEqual(plain(saved.equipment),plain(p.equipment));assert.deepEqual(plain(P.characterStats(saved)),plain(P.characterStats(p)));
   const actor=K.actors(saved,'enemy')[0],stats=P.characterStats(saved);for(const key of ['strength','innerPower','armor','magicResist','accuracy','evasion'])assert.equal(actor[key],stats[key]);
  }
  means.push(total/count);
 }
 for(let i=1;i<means.length;i++)assert.ok(means[i]>means[i-1]);
 assert.equal(JSON.stringify([P.standardItems(),P.tombSetItems()]),before);
});
test('ranked ready and reload keep the same upgraded opponent without spending the player inventory',()=>{
 const {P,K}=model(),p=fresh(P,'Wizard',65);p.relz=10000;p.ranked={season:K.SEASON,rating:2700,placements:['win','win','win']};
 const m=K.match(p,rng(8192)),gear=plain(m.opponent.profile.equipment),stats=plain(P.characterStats(m.opponent.profile));
 assert.ok(P.equippedItems(m.opponent.profile).some(i=>(i.enhancementLevel||0)>0));assert.deepEqual(plain(p.gearCounts),{});assert.equal(p.relz,10000);K.ready(p);
 const reloaded=P.normalizeProgress(plain(p));assert.deepEqual(plain(reloaded.ranked.current.opponent.profile.equipment),gear);assert.deepEqual(plain(P.characterStats(reloaded.ranked.current.opponent.profile)),stats);assert.deepEqual(plain(reloaded.gearCounts),{});assert.equal(reloaded.relz,10000-m.stake);
});
