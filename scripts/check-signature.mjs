import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';

const {R,P,Q,W,Tower,I}=model(),catalog=P.tombSetItems();
const costs={
 weapon:[70,30,'moonstone',3],helmet:[70,22,'beast-hide',2],armor:[75,30,'bloodwood',3],
 gloves:[75,18,'beast-hide',2],boots:[75,18,'beast-hide',2],
 necklace:[70,12,'void-crystal',2],ring:[75,12,'void-crystal',2]
};
assert.equal(new Set(catalog.map(i=>i.id)).size,catalog.length);
for(const classId of Object.keys(R.CLASSES)){
 const set=catalog.filter(i=>i.setTier===70&&i.classes.includes(classId));
 assert.equal(set.length,7);
 const p={classId,level:75,version:10,world:{materials:{}},gearCounts:{},equipment:{}};
 for(const [slot,[level,tokens,family,amount]] of Object.entries(costs)){
  const offer=set.find(i=>i.slot===slot),material='industrial-'+family+'-5';
  const old=catalog.find(i=>i.setTier===50&&i.classes.includes(classId)&&i.slot===slot);
  assert.equal(offer.requiredLevel,level);
  assert.equal(offer.rarity,'Mythic');
  assert.ok(I.get('gear:'+offer.artTemplateId)&&W.MATERIALS[material]);
  const firstTier=catalog.find(i=>i.id===old.exchangeBase);
  assert.equal(offer.artTemplateId,firstTier.artTemplateId);
  assert.equal(amount,Q.tombExchangeRequirements(old).at(-1).amount);
  const common=P.standardItems().find(i=>i.rarity==='Common'&&i.requiredLevel===level&&i.slot===slot
   &&i.classes.includes(classId)&&Object.keys(old.primary).every(k=>k in i.primary));
  assert.ok(common);
  assert.deepEqual(plain(offer.primary),Object.fromEntries(Object.entries(common.primary).map(([k,v])=>[k,P.RATE_KEYS.has(k)?Math.round(v*1.52*10)/10:Math.round(v*1.52)])));
  for(const [key,value] of Object.entries(offer.primary)){
   const label=P.RATE_KEYS.has(key)?value.toFixed(1)+'%':String(value);
   assert.ok(Q.gearHTML(offer,{preview:true}).includes('<b>+'+label+'</b>'));
  }
  assert.deepEqual(plain(Q.tombExchangeRequirements(offer)),[
   {id:Tower.token,amount:tokens},{id:old.id,amount:1,gear:true},{id:material,amount}
  ]);
  const rejected=()=>{
   const before=plain(p);
   assert.equal(Q.exchangeTombGear(p,offer.id),null);
   assert.deepEqual(plain(p),before);
  };
  p.world.materials={[Tower.token]:tokens,[material]:amount};
  p.gearCounts[old.exchangeBase]=1;
  rejected(); // A Lv30 piece cannot skip a tier.
  delete p.gearCounts[old.exchangeBase];
  const first=P.rollCraftedItem(p,old,()=>0),second=P.rollCraftedItem(p,old,()=>.5);
  p.gearCounts[first.id]=1;
  p.equipment[slot]=first.id;
  rejected();
  delete p.equipment[slot];
  for(const key of [Tower.token,material]){
   p.world.materials[key]--;rejected();p.world.materials[key]++;
  }
  p.gearCounts[second.id]=1;
  const result=Q.exchangeTombGear(p,offer.id,()=>.25,second.id);
  assert.equal(result.baseId,offer.id);
  assert.equal(result.affixes.length,4);
  for(let n=1;n<=12;n++){
   const upgraded=P.enhancedItem(result.id+'~enh-1-'+n);
   assert.deepEqual(upgraded.primary,Q.enhancementPreview(result,n).primary);
   for(const [k,v]of Object.entries(upgraded.primary))assert.ok(Number.isInteger(v*(P.RATE_KEYS.has(k)?10:1)));
   assert.deepEqual(upgraded.affixes,result.affixes);
  }
  assert.ok(result.special);
  assert.equal(p.gearCounts[first.id],1);
  assert.ok(!p.gearCounts[second.id]);
  assert.deepEqual(p.world.materials,{});
  assert.ok(P.equipReason(result,{...p,level:level-1}));
  assert.equal(P.equipReason(result,{...p,level}),'');
  p.equipment[slot]=result.id;
 }
 const restored=P.normalizeProgress(plain(p));
 assert.equal(P.equippedItems(restored).filter(i=>i.setTier===70).length,7);
 const pieces=set.map(i=>({...i,affixes:[],primary:{}}));
 const stats=P.sumStats({strength:100,innerPower:100,armor:100,magicResist:100,health:100,energy:100},pieces);
 assert.equal(stats.armor,104);assert.equal(stats.magicResist,104);
 assert.equal(stats.health,104);assert.equal(stats.energy,104);assert.equal(stats.damageReduction,4);
 assert.equal(stats.strength+stats.innerPower,208);
 assert.equal(P.sumStats({armor:100},[pieces[0],{...pieces[1],setTier:50}]).armor,100);
}
console.log('Signature exchange: 42 upgrades, inputs, slot selection, level gates, set bonuses and reload passed.');
