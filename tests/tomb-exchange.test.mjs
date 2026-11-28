import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
import {setup} from './helpers.mjs';

const saveKey='remnant-character-v4';
const token='tomb-token',copper='industrial-copper-5';

test('Isaac offers seven exclusive Lv30–35 Mythic pieces per class with regular item art',()=>{
 const {P,Q,R,I}=model(),items=P.tombSetItems(),regular=P.standardItems();
 assert.equal(new Set(items.map(i=>i.id)).size,42);
 for(const classId of Object.keys(R.CLASSES)){
  const set=items.filter(i=>i.classes[0]===classId);
  assert.deepEqual(plain(set.map(i=>i.slot)),plain(P.SLOTS.map(i=>i.id)));
  assert.deepEqual(plain(set.map(i=>i.requiredLevel)),[30,30,35,35,35,35,30]);
  for(const item of set){
   assert.equal(item.rarity,'Mythic');
   assert.equal(item.affixes.length,4);
   assert.ok(item.special);
   const original=regular.find(i=>i.templateId===item.artTemplateId&&i.rarity==='Common');
   assert.ok(original);
   assert.equal(I.gear(item),I.gear(original));
   assert.doesNotMatch(I.gear(item),/data-item-art-fallback/);
   assert.ok(!regular.some(i=>i.id===item.id));
  }
 }
 const costs=items.slice(0,7).map(i=>Q.tombExchangeRequirements(i).map(({id,amount})=>[id,amount]));
 assert.deepEqual(plain(costs),[
  [[token,30],[copper,2]],[[token,22],['industrial-hide-5',1]],
  [[token,30],['industrial-sandal-5',2]],[[token,18],['industrial-hide-5',1]],
  [[token,18],['industrial-hide-5',1]],[[token,12],['industrial-gem-5',1]],
  [[token,12],['industrial-gem-5',1]]
 ]);
 assert.deepEqual(plain(items.find(i=>i.setId==='paladin'&&i.slot==='necklace').primary),{innerPower:11,energy:12});
 assert.deepEqual(plain(items.find(i=>i.setId==='rogue'&&i.slot==='ring').primary),{strength:16,critDamage:1.7});
 assert.deepEqual(plain(items.find(i=>i.setId==='fighter'&&i.slot==='armor').primary),{armor:55,magicResist:31,health:55});
 assert.deepEqual(plain(items.find(i=>i.setId==='wizard'&&i.slot==='helmet').primary),{armor:22,magicResist:32});
});

test('set thresholds apply once to equipped slots, persist, and drop when a piece is removed',()=>{
 const {P}=model(),set=P.tombSetItems().filter(i=>i.setId==='fighter');
 const base={strength:100,innerPower:100,armor:100,magicResist:100,health:100,energy:100,damageReduction:0,critChance:0};
 const pieces=set.map(i=>({...i,primary:{},affixes:[]}));
 for(let count=0;count<=7;count++){
  const stats=P.sumStats(base,pieces.slice(0,count));
  assert.equal(stats.armor,count>=2?102:100);
  assert.equal(stats.magicResist,count>=2?102:100);
  assert.equal(stats.strength,count>=4?102:100);
  assert.equal(stats.innerPower,count>=4?102:100);
  assert.equal(stats.health,count>=6?102:100);
  assert.equal(stats.energy,count>=6?102:100);
  assert.equal(stats.damageReduction,count===7?2:0);
 }
 assert.equal(P.sumStats(base,[pieces[0],pieces[0]]).armor,100);
 const input={version:10,classId:'Fighter',level:35,gearCounts:Object.fromEntries(set.map(i=>[i.id,1])),equipment:Object.fromEntries(set.map(i=>[i.slot,i.id]))};
 const p=P.normalizeProgress(input);
 assert.equal(P.equippedItems(p).length,7);
 const full=P.characterStats(p);
 delete p.equipment.necklace;
 const partial=P.characterStats(p);
 const uncounted=P.sumStats({...base,damageReduction:0},[set.find(i=>i.slot==='necklace')]).damageReduction;
 assert.equal(full.damageReduction-partial.damageReduction-uncounted,2);
 assert.ok(P.equipReason(P.tombSetItems().find(i=>i.setId==='wizard'),p));
 assert.match(P.equipReason(set.find(i=>i.slot==='boots'),{...p,level:34}),/35/);
 assert.equal(P.equipReason(set.find(i=>i.slot==='necklace'),{...p,level:30}),'');
});

test('each exchange rolls Mythic affixes from the same pool as crafting and keeps them on reload',()=>{
 const {P,Q}=model(),offer=P.tombSetItems().find(i=>i.setId==='fighter'&&i.slot==='necklace');
 const p=P.normalizeProgress({version:10,classId:'Fighter',level:30,world:{materials:{[token]:24,'industrial-gem-5':2}}});
 const before=plain(p);
 assert.equal(Q.exchangeTombGear(p,offer.id,()=>NaN),null);
 assert.deepEqual(plain(p),before);
 const first=Q.exchangeTombGear(p,offer.id,()=>.15);
 const second=Q.exchangeTombGear(p,offer.id,()=>.85);
 assert.ok(first&&second);
 assert.notEqual(first.id,second.id);
 assert.notDeepEqual(plain(first.affixes),plain(second.affixes));
 assert.equal(p.world.materials[token],undefined);
 p.equipment.necklace=second.id;
 const saved=P.normalizeProgress(plain(p));
 for(const item of [first,second]){
  assert.equal(item.requiredLevel,30);
  assert.deepEqual(plain(item.primary),plain(offer.primary));
  assert.deepEqual(plain(P.ownedItems(saved).find(i=>i.id===item.id)),plain(item));
 }
 assert.equal(saved.equipment.necklace,second.id);
});

for(const standalone of [false,true])test(`Isaac's exchange validates both costs and updates materials and equipment (${standalone?'offline':'web'})`,()=>{
 const h=setup({create:false,battle:false,standalone,saved:{version:10,name:'Astra',classId:'Fighter',level:35,opening:{completed:true,index:4},world:{zoneId:'mawles',positions:{mawles:{x:38.9,y:7.3}},materials:{[token]:60,[copper]:2}}}});
 try{
  const {RemnantGame:G}=h.window;
  const {exploration:w}=G;
  const saved=()=>JSON.parse(h.window.localStorage.getItem(saveKey));
  const counts=id=>h.$(`[data-tomb-cost="${id}"] b`).textContent;
  h.$('#continue-character').click();
  w.interact('isaac');for(let i=0;i<40;i++)w.step(1);
  assert.match(h.$('#isaac-enter').textContent,/^1\. Vào phụ bản/);
  assert.equal(h.$('#isaac-exchange').textContent,'2. Đổi trang bị');
  assert.ok(h.$('[data-npc-quest="mawles-tomb-secret"]'));
  h.$('#isaac-exchange').click();
  assert.equal(h.$('[data-tomb-class][aria-selected="true"]').dataset.tombClass,'Fighter');
  h.$('[data-tomb-class="Wizard"]').click();
  assert.equal(h.window.document.querySelectorAll('[data-tomb-gear]').length,7);
  assert.ok(h.$('[data-tomb-gear="gear-tomb-wizard-weapon-Mythic"]'));
  h.$('[data-tomb-class="Fighter"]').click();
  const offerId='gear-tomb-fighter-weapon-Mythic';
  h.$(`[data-tomb-gear="${offerId}"]`).click();
  assert.equal(counts(token),'60 / 30');
  assert.equal(counts(copper),'2 / 2');
  h.$('#tomb-exchange-details').click();
  const preview=h.$('#game-tooltip-content');
  assert.match(preview.querySelector('.item-primary').textContent,/Sức mạnh\+58/);
  assert.match(preview.querySelector('.item-affixes').textContent,/CHỈ SỐ THÊM NGẪU NHIÊN.*4 chỉ số thêm.*1 chỉ số đặc biệt thêm/);
  assert.equal(preview.querySelector('.item-special b'),null);
  assert.ok(preview.querySelector('.tomb-set-bonuses'));
  const relz=saved().relz;
  h.$('#tomb-exchange-submit').click();
  assert.equal(counts(token),'30 / 30');
  assert.equal(counts(copper),'0 / 2');
  assert.ok(h.$('#tomb-exchange-submit').disabled);
  assert.equal(saved().world.materials[token],30);
  assert.equal(saved().world.materials[copper],undefined);
  const itemId=Object.keys(saved().gearCounts).find(id=>h.progression.craftedItem(id)?.baseId===offerId);
  assert.equal(saved().gearCounts[itemId],1);
  assert.equal(saved().relz,relz);
  h.$('#tomb-exchange-back').click();
  assert.equal(h.window.document.activeElement,h.$('#isaac-exchange'));
  h.$('#world-modal [data-world-close]').click();
  G.navigate('inventory');
  h.$(`[data-inspect-gear="${itemId}"]`).click();
  assert.match(h.$('#equipment-bubble .item-affixes').textContent,/5 DÒNG/);
  assert.ok(h.$('#equipment-bubble .item-special b'));
  assert.match(h.$('#equipment-bubble .tomb-set-bonuses').textContent,/7 món.*Giảm thương/);
  h.$(`[data-toggle-equipment="${itemId}"]`).click();
  assert.equal(saved().equipment.weapon,itemId);
 }finally{h.window.close();}
});
