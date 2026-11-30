import {runtimeContent,runtimeHasBytes,runtimeHasAsset} from './runtime-assets.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {model,plain} from './model.mjs';
import {setup,until} from './helpers.mjs';
const fixture=JSON.parse(readFileSync(new URL('./fixtures/item-catalog.json',import.meta.url),'utf8'));
const art=JSON.parse(readFileSync(new URL('../docs/LEVEL60_GEAR_ART.json',import.meta.url),'utf8'));
const saved=h=>JSON.parse(h.window.localStorage.getItem('remnant-character-v4'));
test('Lv65 cap uses the current XP curve and preserves Lv30 saves and companion builds',()=>{
 const {R,P,CP}=model();assert.equal(R.MAX_LEVEL,65);assert.equal(R.clampLevel(999),65);assert.equal(R.xpRequired(30),2660);assert.equal(R.xpRequired(59),8685);assert.equal(R.xpRequired(60),8955);assert.equal(R.xpRequired(64),10143);assert.equal(R.xpRequired(65),0);
 assert.equal(R.statsFor('Fighter',60).health,488);assert.equal(R.statsFor('Fighter',60).strength,124.1);assert.equal(R.statsFor('Wizard',60).innerPower,125.1);
 const p=P.normalizeProgress({version:10,inventoryVersion:1,name:'Legacy',classId:'Fighter',level:30,xp:1539,relz:1234,ranks:{'fighter-strike':3},gearCounts:{'gear-weapon-fighter-30-Epic':1},equipment:{weapon:'gear-weapon-fighter-30-Epic'},companions:{activeId:'samaira',roster:{samaira:{level:30,xp:1539,ranks:{'samaira-shot':3},loadout:['samaira-shot']}}}});
 assert.equal(p.level,30);assert.equal(p.xp,1539);assert.equal(p.relz,1234);assert.equal(p.ranks['fighter-strike'],3);assert.equal(p.equipment.weapon,'gear-weapon-fighter-30-Epic');
 assert.equal(p.companions.roster.samaira.xp,1539);
 assert.equal(CP.gainXP(p,'samaira',R.xpRequired(30)),0);assert.equal(p.companions.roster.samaira.level,30);assert.equal(p.companions.roster.samaira.xp,R.xpRequired(30)-1);
 p.level=31;assert.equal(CP.gainXP(p,'samaira',12),1);assert.equal(p.companions.roster.samaira.level,31);assert.equal(p.companions.roster.samaira.xp,11);assert.equal(p.companions.roster.samaira.ranks['samaira-shot'],3);
 p.level=65;p.companions.roster.samaira.level=64;p.companions.roster.samaira.xp=R.xpRequired(64)-1;CP.gainXP(p,'samaira',12);assert.equal(p.companions.roster.samaira.level,65);assert.equal(p.companions.roster.samaira.xp,0);
 assert.equal(P.normalizeProgress({...plain(p),level:64,xp:R.xpRequired(64)}).level,65);
});
test('all 129 document Common definitions produce 774 correctly priced/scaled variants without changing legacy order',()=>{
 const {P,R}=model(),items=P.standardItems(),common=items.filter(i=>i.rarity==='Common');assert.equal(items.length,774);assert.equal(common.length,129);assert.equal(new Set(items.map(i=>i.id)).size,774);
 assert.deepEqual(plain(common.slice(0,75).map(i=>i.templateId)),fixture.legacyIds);
 for(const expected of fixture.items){for(const rarity of P.RARITIES){const item=items.find(i=>i.templateId===expected.id&&i.rarity===rarity.id);assert.ok(item,expected.id);assert.equal(item.name,expected.name);assert.equal(item.requiredLevel,expected.requiredLevel);assert.deepEqual(plain(item.classes),expected.classes);assert.equal(item.price,Math.floor(15*(expected.requiredLevel+1)*rarity.multiplier));
  const primary=Object.fromEntries(Object.entries(expected.primary).map(([key,value])=>[key,Math.round(Math.max(value*rarity.multiplier,value+(P.RATE_KEYS.has(key)?rarity.minRate:rarity.minFlat))*100)/100]));assert.deepEqual(plain(item.primary),primary,item.id);assert.equal(item.affixes.length,rarity.basicLines);assert.equal(Number(!!item.special),rarity.specialLines);
 }}
 const x=items.find(i=>i.templateId==='weapon-fighter-60'&&i.rarity==='Mythic');assert.equal(x.primary.strength,102.95);assert.equal(x.price,1326);
 for(const id of Object.keys(R.CLASSES)){const levels=common.filter(i=>i.slot==='weapon'&&i.classes.includes(id)).map(i=>i.requiredLevel);assert.deepEqual([...levels].sort((a,b)=>a-b),[1,5,10,20,30,40,50,60]);}
});
test('revised legacy rings and necklaces use their existing save IDs and new Common stats',()=>{
 const {P}=model(),p=P.normalizeProgress({version:10,inventoryVersion:1,classId:'Wizard',level:60,gearCounts:{'gear-necklace-agate-Common':1,'gear-ring-gem-Common':1},equipment:{necklace:'gear-necklace-agate-Common',ring:'gear-ring-gem-Common'}}),equipped=P.equippedItems(p);
 assert.equal(equipped.find(i=>i.templateId==='necklace-agate').name,'Dây Chuyền Thiên Sa');assert.deepEqual(plain(equipped.find(i=>i.templateId==='necklace-agate').primary),{strength:9,health:22});assert.deepEqual(plain(equipped.find(i=>i.templateId==='ring-gem').primary),{strength:9,critDamage:1});assert.equal(P.formatStat('internalEnergy',.5),'1');assert.equal(P.formatStat('critChance',1.55),'1.6%');assert.equal(P.formatStat('energy',1.5),'1');
 assert.deepEqual(plain(P.standardItems().find(i=>i.templateId==='ring-green'&&i.rarity==='Common').primary),{innerPower:9,internalEnergy:2});
 const weapon=P.standardItems().find(i=>i.templateId==='weapon-wizard-60'&&i.rarity==='Common');p.gearCounts[weapon.id]=1;assert.equal(P.equipReason(weapon,{...p,level:59},'weapon'),'Cần cấp nhân vật 60.');
});
test('new equipment art covers every template and keeps all rarity/crafted variants on one specific cell',()=>{
 const {I,P}=model(),cells=new Set(),items=P.standardItems();
 const ensembles=[[40,45,'17',18],[50,55,'18',18],[60,65,'19',18]];
 for(const [row,[min,max,atlas,count]]of ensembles.entries()){
  const group=items.filter(i=>i.rarity==='Common'&&i.requiredLevel>=min&&i.requiredLevel<=max);
  assert.equal(group.length,count);
  for(const item of group){
   const key='gear:'+item.templateId,icon=I.get(key);
   const jewelry=item.slot==='ring'||item.slot==='necklace';
   assert.equal(icon.key,key);
   assert.equal(icon.atlas,jewelry?'20':atlas,key);
   assert.equal(icon.premium,true,key);
   if(jewelry)assert.equal(Math.floor(icon.index/4),row,key);
   else if(row>0)assert.ok(item.name.includes(row===1?'Huyễn Ảnh':'Xích Hồn'),item.name);
   assert.ok(art.some(a=>a.key===key),key);
  }
 }
 for(const a of art){
  const actual=I.get(a.key),cell=a.atlas+':'+a.index;
  assert.equal(actual.atlas,a.atlas,a.key);
  assert.equal(actual.index,a.index,a.key);
  assert.equal(actual.premium,a.requiredLevel>=40,a.key);
  assert.ok(!cells.has(cell),a.key);
  cells.add(cell);
  assert.ok(existsSync(new URL('../dist/assets/item-atlas-'+a.atlas+'.webp',import.meta.url)));
 }
 for(const item of items){
  assert.doesNotMatch(I.gear(item),/data-item-art-fallback/);
  assert.equal(I.gear(item),I.gear({...item,id:item.id+'~craft-9-deadbeef'}));
 }
 const html=runtimeContent();
 for(const atlas of new Set(art.map(a=>a.atlas))){
  const bytes=readFileSync(new URL('../dist/assets/item-atlas-'+atlas+'.webp',import.meta.url));
  assert.equal(runtimeHasBytes(bytes),true);
 }
});
test('Xích Hồn boots require Lv65 and retain legacy and rolled inventory IDs',()=>{
 const {P}=model(),id='gear-boots-55-tu-vi-Common';
 const common=P.standardItems().find(item=>item.id===id),rare=P.standardItems().find(item=>item.templateId===common.templateId&&item.rarity==='Rare');
 assert.deepEqual([common.name,common.requiredLevel,common.primary.evasion,common.price],['Giày Xích Hồn',65,49,990]);
 const rolled=P.rollCraftedItem({},rare,()=>.5);
 const oldSave={version:10,name:'Legacy',classId:'Fighter',level:55,gearCounts:{[id]:1,[rolled.id]:1},equipment:{boots:rolled.id}};
 const p=P.normalizeProgress(oldSave);
 assert.equal(P.quantity(p,rolled.id),1);
 assert.equal(P.quantity(p,id),1);
 assert.equal(p.equipment.boots,undefined);
 assert.equal(P.equipReason(rolled,p),'Cần cấp nhân vật 65.');
 assert.equal(P.normalizeProgress({...oldSave,level:65}).equipment.boots,rolled.id);
 for(const [templateId,name] of [
  ['ring-soul','Nhẫn Ma Phách'],['ring-auspice','Nhẫn Tường Thụy'],
  ['necklace-soul','Dây Chuyền Ma Phách'],['necklace-auspice','Dây chuyền Tường Thụy']
 ])assert.equal(P.standardItems().find(item=>item.templateId===templateId).name,name);
});
test('higher-level crafting uses Đàn Mộc and Đồng Thỏi while Arch stocks Common gear through Lv35',()=>{
 const {Q,P}=model(),p=P.normalizeProgress({version:10,inventoryVersion:1,classId:'Fighter',level:60,relz:10000,world:{materials:{'industrial-sandal-5':10,'industrial-copper-5':10}}});
 const recipes=Q.craftRecipes();
 assert.equal(recipes.length,122);
 for(const recipe of recipes)assert.equal(recipe.price,Math.floor(15*(recipe.level+1)*.75));
 assert.equal(Math.max(...recipes.map(recipe=>recipe.level)),65);
 assert.ok(Q.buyGear(p,'gear-armor-heavy-35-Common'));
 for(const level of [40,50,60])assert.equal(Q.buyGear(p,`gear-weapon-fighter-${level}-Common`),false);
 const before=plain(p);
 assert.match(Q.craftReason(p,'weapon-fighter-30',5,5),/Không đủ nguyên liệu/);
 assert.equal(Q.craft(p,'weapon-fighter-30',5,5),null);
 assert.deepEqual(plain(p),before);
 for(const id of ['weapon-fighter-50','weapon-fighter-60']){
  assert.equal(Q.craftReason(p,id,5,5),'');
  assert.equal(Q.craft(p,id,5,5,()=>0).templateId,id);
 }
 assert.equal(p.world.materials['industrial-sandal-5'],4);
 assert.equal(p.world.materials['industrial-copper-5'],4);
});
for(const standalone of [false,true])for(const level of [30,59,64])test(`combat XP crosses Lv${level} to ${level+1} and keeps companion progression (${standalone?'offline':'module'})`,async()=>{
 const {R}=model(),raw={version:10,inventoryVersion:1,name:'Level test',classId:'Fighter',level,xp:R.xpRequired(level)-1,ranks:{},opening:{completed:true,index:4},companions:{activeId:'samaira',roster:{samaira:{level,xp:R.xpRequired(level)-1,ranks:{'samaira-shot':1},loadout:['samaira-shot']}}}},h=setup({create:false,battle:false,saved:raw,standalone});
 try{const actors=[],C=h.window.RemnantCombat,make=C.makeActor;C.makeActor=(...args)=>{const a=make(...args);actors.push(a);return a;};h.$('#continue-character').click();const w=h.window.RemnantGame.exploration;w.enterZone('irrowa');const group={id:'level-cap-'+level,name:'Level XP',x:w.position.x,y:w.position.y,members:[{type:'wolf',level:1}],reward:12,zoneId:'irrowa'};w.zone.encounters.push(group);h.window.RemnantGame.launchEncounter(group);await h.ready();for(const enemy of actors.filter(a=>a.team==='enemy'))enemy.hp=0;h.$('#end-turn').click();await until(()=>!h.$('#result').hidden);const p=saved(h);assert.equal(p.level,level+1);assert.equal(p.xp,level===64?0:11);assert.equal(p.companions.roster.samaira.level,level+1);assert.equal(p.companions.roster.samaira.xp,level===64?0:11);h.$('[data-view="character"]').click();assert.equal(h.$('.profile-progress b').textContent.includes('Cấp tối đa'),level===64);h.$('[data-view="companions"]').click();h.$('[data-companion="samaira"]').click();assert.equal(h.$('.companion-progress').textContent.includes('Cấp tối đa'),level===64);}finally{h.dom.window.close();}
});
for(const standalone of [false,true])test(`Lv60 gear equips with real stats and themed item art (${standalone?'offline':'module'})`,()=>{
 const raw={version:10,inventoryVersion:1,name:'Gear test',classId:'Fighter',level:65,ranks:{},gearCounts:{'gear-weapon-fighter-60-Mythic':1},opening:{completed:true,index:4}},h=setup({create:false,battle:false,saved:raw,standalone});try{h.$('#continue-character').click();h.$('[data-view="character"]').click();const card=h.$('[data-item="gear-weapon-fighter-60-Mythic"]');assert.ok(card);assert.ok(card.querySelector('[data-item-art="gear:weapon-fighter-60"]'));card.click();assert.ok(h.$('#equipment-bubble [data-item-art="gear:weapon-fighter-60"]'));assert.equal(h.$('#equipment-bubble .item-primary b').textContent,'+102');h.$('[data-toggle-equipment]').click();const p=saved(h);assert.equal(p.equipment.weapon,'gear-weapon-fighter-60-Mythic');assert.equal(h.$('[data-stat="strength"]').textContent,String(Math.floor(h.progression.characterStats(p).strength)));assert.match(h.$('.profile-progress').textContent,/Cấp tối đa/);}finally{h.dom.window.close();}
});
