(function(root){
'use strict';
const R=root.RemnantRules,P=root.RemnantProgression,E=root.RemnantEconomy;
const PROFILES_KEY='remnant-test-characters-v1',INVENTORY_KEY='remnant-test-inventory-v2',BACKUP_KEY='remnant-test-characters-before-shared-v2';
const BALANCE=999999999,fields=['gearCounts','consumables','knowledgeScrolls'];
const copy=value=>JSON.parse(JSON.stringify(value));
const count=value=>Math.max(0,Math.min(1e9,Math.floor(Number(value)||0)));
// Keep the current session usable when the browser blocks writes to local storage.
const sessions=new WeakMap();
function write(storage,key,value){const data=JSON.stringify(value);try{storage.setItem(key,data);sessions.get(storage)?.delete(key);}catch{let cache=sessions.get(storage);if(!cache)sessions.set(storage,cache=new Map());cache.set(key,data);}}
function read(storage,key){try{let data=sessions.get(storage)?.get(key);if(data===undefined)data=storage.getItem(key);const value=JSON.parse(data||'null');return value&&typeof value==='object'&&!Array.isArray(value)?value:{};}catch{return {};}}
function profiles(storage){return read(storage,PROFILES_KEY);}
function inventoryOf(p){return {version:2,...Object.fromEntries(fields.map(key=>[key,{...p[key]}])),materials:{...p.world?.materials},recallStones:count(p.recallStones),companionTokens:count(p.companionTokens),gearSerial:count(p.gearSerial),craftSerial:count(p.craftSerial),enhancementSerial:count(p.enhancementSerial)};}
function mergeInventory(bag,other){
 for(const field of [...fields,'materials'])for(const [id,value]of Object.entries(other[field]||{}))if(count(value))bag[field][id]=Math.max(count(bag[field][id]),count(value));
 for(const field of ['recallStones','companionTokens','gearSerial','craftSerial','enhancementSerial'])bag[field]=Math.max(count(bag[field]),count(other[field]));
}
function inventory(storage){
 const existing=read(storage,INVENTORY_KEY);if(existing.version===2)return existing;
 const saved=profiles(storage),bag=inventoryOf({});
 if(Object.keys(saved).length&&!Object.keys(read(storage,BACKUP_KEY)).length)write(storage,BACKUP_KEY,saved);
 for(const p of Object.values(saved)){
  if(!p||!R.CLASSES[p.classId])continue;
  const catalog=[...P.standardItems(),...P.tombSetItems()],ids=new Set(catalog.map(i=>i.id)),owned=catalog.filter(i=>i.classes.includes(p.classId)&&count(p.gearCounts?.[i.id]));
  const grant=p.testRulesVersion!==2&&owned.length>=80&&new Set(owned.map(i=>i.rarity)).size===6&&new Set(owned.map(i=>i.slot)).size>=5;
  const worn=new Set(Object.values(p.equipment||{})),gearCounts={};
  for(const [id,value]of Object.entries(p.gearCounts||{})){
   const keep=Math.max(0,count(value)-Number(grant&&ids.has(id)&&!worn.has(id)));
   if(keep)gearCounts[id]=keep;
  }
  mergeInventory(bag,{...inventoryOf(p),gearCounts});
  // Old test accounts had every skill granted. Refund them once for the configurable rules.
  if(p.testRulesVersion!==2){p.ranks={};p.loadout=[null,null,null,null];for(const s of Object.values(p.companions?.roster||{})){s.ranks={};s.basicRank=1;s.loadout=[null,null,null,null];}}p.testRulesVersion=2;
 }
 write(storage,INVENTORY_KEY,bag);write(storage,PROFILES_KEY,saved);return bag;
}
function hydrate(p,bag){for(const field of fields)p[field]=copy(bag[field]||{});p.world={...p.world,materials:{...bag.materials}};for(const field of ['recallStones','companionTokens','gearSerial','craftSerial','enhancementSerial'])p[field]=count(bag[field]);return p;}
function save(p,storage){if(p.testServer!==true)return false;p.testRulesVersion=2;E.normalize(p);const saved=profiles(storage),bag=inventoryOf(p);saved[p.classId]=p;write(storage,INVENTORY_KEY,bag);write(storage,PROFILES_KEY,saved);return true;}
function validLevel(level){return Number.isInteger(level)&&level>=1&&level<=R.MAX_LEVEL;}
function setLevel(p,level){
 if(p.testServer!==true||!validLevel(level)||level===p.level||p.ranked?.current?.status==='active')return false;
 p.level=level;p.xp=0;p.ranks={};p.loadout=[null,null,null,null];delete p.refundedSkills;
 for(const [slot,id]of Object.entries(p.equipment||{})){const item=P.ownedItems(p).find(i=>i.id===id);if(!item||item.requiredLevel>level)delete p.equipment[slot];}
 return true;
}
function character(classId,name,gender,level,storage){
 const bag=inventory(storage),stored=profiles(storage)[classId];
 const p=P.normalizeProgress(hydrate({...stored,version:10,classId,name:stored?.name||name,gender,testServer:true,testRulesVersion:2,level:stored?.level||level||1,ranks:stored?.ranks||{},loadout:stored?.loadout||[],equipment:stored?.equipment||{},opening:{completed:true,index:4}},bag));
 if(validLevel(level)&&level!==p.level)setLevel(p,level);return p;
}
root.RemnantTesting={PROFILES_KEY,INVENTORY_KEY,BACKUP_KEY,BALANCE,profiles,inventoryOf,inventory,hydrate,save,setLevel,character,validLevel};
})(globalThis);
