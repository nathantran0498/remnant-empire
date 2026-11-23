import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {model,plain} from './model.mjs';
import {setup} from './helpers.mjs';
const fixture=JSON.parse(readFileSync(new URL('./fixtures/item-catalog.json',import.meta.url),'utf8'));
const fields=item=>({name:item.name,slot:item.slot,requiredLevel:item.requiredLevel,classes:plain(item.classes).sort(),primary:plain(item.primary)});
const ordered=items=>items.map(fields).sort((a,b)=>(a.slot+a.name).localeCompare(b.slot+b.name));

test('all 126 Common templates match the revised document and every class has exactly one weapon per level and rarity',()=>{
 const {P}=model(),common=P.standardItems().filter(i=>i.rarity==='Common');assert.equal(common.length,126);assert.deepEqual(ordered(Array.from(common)),ordered(fixture.items));
 for(const cls of ['Fighter','Paladin','Rogue','Ranger','Warlock','Wizard']){
  const catalog=P.inventoryFor(cls);assert.equal(catalog.length,756);assert.ok(catalog.every(i=>i.templateId&&i.id.startsWith('gear-')));
  for(const rarity of P.RARITIES){const weapons=catalog.filter(i=>i.slot==='weapon'&&i.classes.includes(cls)&&i.rarity===rarity.id);assert.deepEqual(plain(weapons.map(i=>i.requiredLevel)),[1,5,10,20,30,40,50,60]);assert.equal(weapons.filter(i=>i.requiredLevel===1).length,1);}
 }
});
test('normalization deletes outside-file gear without conversion, compensation or changing valid counts and progress',()=>{
 const {P}=model(),input={version:10,name:'Astra',classId:'Fighter',level:30,xp:0,relz:4321,inventoryVersion:1,gearCounts:{'Fighter-weapon-Common-0':3,'gear-weapon-fighter-1-Common':2,'gear-armor-heavy-1-Legendary':1,'Fighter-ring-Epic-0':1,'Wizard-weapon-Epic-0':2,'unknown-item':5},equipment:{weapon:'Fighter-weapon-Common-0',armor:'gear-armor-heavy-1-Legendary',ring:'Fighter-ring-Epic-0'},ranks:{'fighter-strike':2},loadout:['fighter-strike',null,null,null],world:{materials:{wood:3}}},p=P.normalizeProgress(input);
 assert.deepEqual(plain(p.gearCounts),{'gear-weapon-fighter-1-Common':2,'gear-armor-heavy-1-Legendary':1});assert.deepEqual(plain(p.equipment),{armor:'gear-armor-heavy-1-Legendary'});assert.equal(p.relz,4321);assert.equal(p.ranks['fighter-strike'],2);assert.equal(p.world.materials.wood,3);assert.deepEqual(plain(P.normalizeProgress(p)),plain(p));assert.equal(input.gearCounts['Fighter-weapon-Common-0'],3);
});
test('all former sample classes, slots and rarities are deleted; ancient saves never grant prototype or replacement gear',()=>{
 const {P,R}=model();for(const cls of Object.keys(R.CLASSES))for(const rarity of P.RARITIES){const gearCounts=Object.fromEntries(P.SLOTS.map(s=>[`${cls}-${s.id}-${rarity.id}-0`,1])),equipment=Object.fromEntries(P.SLOTS.map(s=>[s.id,`${cls}-${s.id}-${rarity.id}-0`])),p=P.normalizeProgress({version:10,inventoryVersion:1,classId:cls,level:30,gearCounts,equipment});assert.equal(P.ownedItems(p).length,0);assert.deepEqual(plain(p.equipment),{});}
 const old=P.normalizeProgress({version:6,classId:'Wizard',level:30,equipment:{weapon:'Wizard-weapon-Epic-0'},soldEquipment:['Wizard-boots-Mythic-0']});assert.deepEqual(plain(old.gearCounts),{});assert.deepEqual(plain(old.equipment),{});assert.equal(old.soldEquipment,undefined);assert.deepEqual(plain(P.normalizeProgress(old).gearCounts),{});
});
test('startup cleans normal and every saved test class even before unlocking; valid item counts and profile fields stay intact',()=>{
 const normal={version:10,inventoryVersion:1,name:'Astra',classId:'Fighter',level:30,relz:700,xp:0,ranks:{},gearCounts:{'Fighter-weapon-Common-0':1,'gear-weapon-fighter-1-Common':1,'gear-weapon-fighter-30-Mythic':1},equipment:{weapon:'Fighter-weapon-Common-0'}},tests={};for(const id of ['Fighter','Paladin','Rogue','Ranger','Warlock','Wizard'])tests[id]={...normal,classId:id,gearCounts:{[id+'-weapon-Mythic-0']:1,['gear-weapon-'+id.toLowerCase()+'-30-Mythic']:1},equipment:{weapon:id+'-weapon-Mythic-0'}};
 const h=setup({create:false,battle:false,saved:normal,testSaved:tests});try{const saved=JSON.parse(h.window.localStorage.getItem('remnant-character-v4'));assert.equal(saved.gearCounts['gear-weapon-fighter-1-Common'],1);assert.equal(saved.gearCounts['Fighter-weapon-Common-0'],undefined);assert.deepEqual(saved.equipment,{});assert.equal(saved.relz,700);for(const p of Object.values(JSON.parse(h.window.localStorage.getItem('remnant-test-characters-v1')))){assert.equal(Object.keys(p.gearCounts).length,1);assert.deepEqual(p.equipment,{});assert.equal(p.relz,700);}h.$('#continue-character').click();assert.equal(h.window.document.querySelectorAll('#equipment-list [data-item]').length,2);assert.doesNotMatch(h.$('#equipment-list').textContent,/Trường kiếm/);h.$('[data-view="inventory"]').click();assert.equal(h.window.document.querySelectorAll('.bag-item').length,2);const Q=h.window.RemnantEconomy;assert.equal(Q.sell(saved,'gear:Fighter-weapon-Common-0'),false);for(const i of Q.inventoryEntries(saved).filter(i=>i.kind==='equipment'))assert.ok(i.key.startsWith('gear:gear-'));}finally{h.dom.window.close();}
});
test('raw save cleanup leaves already valid profiles unchanged and never mutates caller-owned data',()=>{
 const {P}=model(),p={name:'Valid Save',classId:'Rogue',level:25,relz:999,gearCounts:{'gear-weapon-rogue-20-Epic':2},equipment:{weapon:'gear-weapon-rogue-20-Epic'}};assert.equal(P.pruneEquipment(p),p);const dirty={...p,gearCounts:{...p.gearCounts,'Rogue-weapon-Epic-0':1}},copy=P.pruneEquipment(dirty);assert.notEqual(copy,dirty);assert.deepEqual(plain(copy),p);assert.equal(dirty.gearCounts['Rogue-weapon-Epic-0'],1);
});
