import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
import {setup} from './helpers.mjs';

const saveKey='remnant-character-v4';
const token='tomb-token',moon='nightmoon-token',copper='industrial-copper-5',stone='industrial-stone-5';

test('each exchange tier has seven Mythic pieces per class with persistent names and art',()=>{
 const {P,Q,R,I}=model(),catalog=P.tombSetItems(),items=catalog.filter(i=>i.setTier===30),regular=P.standardItems();
 assert.equal(new Set(catalog.map(i=>i.id)).size,84);
 assert.equal(items.length,42);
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
   const high=catalog.find(i=>i.exchangeBase===item.id);
   assert.equal(high.setTier,50);
   assert.equal(high.requiredLevel,item.requiredLevel+20);
   assert.equal(high.name,item.name);
   assert.equal(high.setId,item.setId);
   assert.equal(I.gear(high),I.gear(item));
  }
 }
 const costs=items.slice(0,7).map(i=>Q.tombExchangeRequirements(i).map(({id,amount})=>[id,amount]));
 assert.deepEqual(plain(costs),[
  [[token,30],[stone,2]],[[token,22],['industrial-hide-5',1]],
  [[token,30],['industrial-wood-5',2]],[[token,18],['industrial-hide-5',1]],
  [[token,18],['industrial-hide-5',1]],[[token,12],['industrial-gem-5',1]],
  [[token,12],['industrial-gem-5',1]]
 ]);
 const highCosts=items.slice(0,7).map(i=>Q.tombExchangeRequirements(catalog.find(high=>high.exchangeBase===i.id)));
 const affinities=[[30,copper,3],[22,'industrial-fine-hide-5',2],[30,'industrial-sandal-5',3],
  [18,'industrial-fine-hide-5',2],[18,'industrial-fine-hide-5',2],[12,'industrial-water-spirit-5',2],[12,'industrial-water-spirit-5',2]];
 assert.deepEqual(plain(highCosts),affinities.map(([amount,id,quantity],index)=>[
  {id:moon,amount},{id:items[index].id,amount:1,gear:true},{id,amount:quantity}
 ]));
 assert.deepEqual(plain(catalog.find(i=>i.setTier===50&&i.setId==='paladin'&&i.slot==='weapon').primary),{strength:68,innerPower:22});
 assert.deepEqual(plain(catalog.find(i=>i.setTier===50&&i.setId==='warlock'&&i.slot==='necklace').primary),{strength:30,health:62});
 assert.deepEqual(plain(catalog.find(i=>i.setTier===50&&i.setId==='ranger'&&i.slot==='armor').primary),{armor:70,magicResist:70,critChance:7.5});
 assert.deepEqual(plain(items.find(i=>i.setId==='paladin'&&i.slot==='necklace').primary),{innerPower:11,energy:12});
 assert.deepEqual(plain(items.find(i=>i.setId==='rogue'&&i.slot==='ring').primary),{strength:16,critDamage:1.7});
 assert.deepEqual(plain(items.find(i=>i.setId==='fighter'&&i.slot==='armor').primary),{armor:55,magicResist:31,health:55});
 assert.deepEqual(plain(items.find(i=>i.setId==='wizard'&&i.slot==='helmet').primary),{armor:22,magicResist:32});
});

test('Lv30–35 weapons and armor consume industrial stone and wood for every class',()=>{
 const {P,Q,R}=model();
 for(const classId of Object.keys(R.CLASSES))for(const [slot,family,highFamily] of [['weapon','stone','copper'],['armor','wood','sandal']]){
  const offer=P.tombSetItems().find(i=>i.setTier===30&&i.classes.includes(classId)&&i.slot===slot);
  const lowId=`industrial-${family}-5`,highId=`industrial-${highFamily}-5`;
  const p=P.normalizeProgress({version:10,classId,level:35,world:{materials:{[token]:30,[highId]:9}}});
  const before=plain(p);
  assert.equal(Q.exchangeTombGear(p,offer.id,()=>.5),null);
  assert.deepEqual(plain(p),before);
  p.world.materials[lowId]=2;
  const item=Q.exchangeTombGear(p,offer.id,()=>.5);
  assert.ok(item);
  assert.equal(item.baseId,offer.id);
  assert.equal(p.world.materials[lowId],undefined);
  assert.equal(p.world.materials[token],undefined);
  assert.equal(p.world.materials[highId],9);
 }
});

test('set thresholds apply once to equipped slots, persist, and drop when a piece is removed',()=>{
 const {P}=model(),catalog=P.tombSetItems(),set=catalog.filter(i=>i.setId==='fighter'&&i.setTier===30);
 const base={strength:100,innerPower:100,armor:100,magicResist:100,health:100,energy:100,damageReduction:0,critChance:0};
 const pieces=set.map((i,index)=>({...((index%2&&catalog.find(high=>high.exchangeBase===i.id))||i),primary:{},affixes:[]}));
 for(let count=0;count<=7;count++){
  const stats=P.sumStats(base,pieces.slice(0,count));
  assert.equal(stats.armor,count>=2?102:100);
  assert.equal(stats.magicResist,count>=2?102:100);
  assert.equal(stats.strength,count>=4?104:100);
  assert.equal(stats.innerPower,100);
  assert.equal(stats.health,count>=6?102:100);
  assert.equal(stats.energy,count>=6?102:100);
  assert.equal(stats.damageReduction,count===7?2:0);
 }
 assert.equal(P.sumStats(base,[pieces[0],pieces[0]]).armor,100);
 for(const [classId,strength,magic] of [['paladin',102,102],['warlock',102,102],['wizard',100,104],['rogue',104,100],['ranger',104,100]]){
  const gear=catalog.filter(i=>i.setId===classId&&i.setTier===50).slice(0,4).map(i=>({...i,primary:{},affixes:[]}));
  const stats=P.sumStats(base,gear);
  assert.deepEqual([stats.strength,stats.innerPower],[strength,magic]);
 }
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

test('Lv50 exchange consumes one matching unequipped piece atomically, including a rolled piece',()=>{
 const {P,Q,W}=model(),items=P.tombSetItems();
 const offer=items.find(i=>i.setId==='warlock'&&i.slot==='weapon'&&i.setTier===50);
 const lower=items.find(i=>i.id===offer.exchangeBase),wrong=items.find(i=>i.setId==='wizard'&&i.slot==='weapon'&&i.setTier===30);
 const p=P.normalizeProgress({version:10,classId:'Warlock',level:55,world:{materials:{[moon]:30,[copper]:3,[token]:30}}});
 const worn=P.rollCraftedItem(p,lower,()=>.3),spare=P.rollCraftedItem(p,lower,()=>.4);
 p.gearCounts={[worn.id]:1,[wrong.id]:1};p.equipment.weapon=worn.id;
 let before=plain(p);
 assert.equal(Q.exchangeTombGear(p,offer.id),null);
 assert.deepEqual(plain(p),before);
 p.gearCounts[spare.id]=1;
 before=plain(p);
 for(const id of [worn.id,wrong.id])assert.equal(Q.exchangeTombGear(p,offer.id,()=>.5,id),null);
 assert.equal(Q.exchangeTombGear(p,offer.id,()=>NaN,spare.id),null);
 assert.deepEqual(plain(p),before);
 assert.equal(W.normalize(p.world).materials[moon],30);
 const item=Q.exchangeTombGear(p,offer.id,()=>.75,spare.id);
 assert.equal(item.baseId,offer.id);
 assert.equal(p.gearCounts[spare.id],undefined);
 assert.equal(p.gearCounts[worn.id],1);
 assert.equal(p.equipment.weapon,worn.id);
 assert.equal(p.gearCounts[wrong.id],1);
 assert.deepEqual(plain(p.world.materials),{[token]:30});
 assert.ok(P.ownedItems(P.normalizeProgress(plain(p))).some(i=>i.id===item.id));
});

for(const standalone of [false,true])test(`both envoys share the tier exchange and Isaac keeps his dungeon access (${standalone?'offline':'web'})`,()=>{
 const low='gear-tomb-fighter-weapon-Mythic',high='gear-tomb-fighter-weapon-50-Mythic';
 const h=setup({create:false,battle:false,standalone,saved:{version:10,name:'Astra',classId:'Fighter',level:55,
  opening:{completed:true,index:4},world:{zoneId:'solgaard',positions:{
   solgaard:{x:56.5,y:14.9},arragona:{x:46,y:14.7},mawles:{x:38.9,y:7.3}
  },materials:{[token]:30,[moon]:30,[copper]:3,[stone]:2}}}});
 try{
  const {RemnantGame:G,RemnantActors:A}=h.window;
  const w=G.exploration,saved=()=>JSON.parse(h.window.localStorage.getItem(saveKey));
  const counts=id=>h.$(`[data-tomb-cost="${id}"] b`).textContent;
  const talk=id=>{w.interact(id);for(let i=0;i<30&&h.$('#world-modal').hidden;i++)w.step(4);assert.equal(h.$('#world-modal').hidden,false);};
  h.$('#continue-character').click();
  const relz=saved().relz;
  for(const [zone,x,y] of [['solgaard',57.6,14.4],['arragona',47.1,13.9]]){
   if(w.currentZone!==zone)w.enterZone(zone);
   const npc=w.zone.npcs.find(n=>n.envoy);
   assert.deepEqual([npc.x,npc.y],[x,y]);
   assert.equal(A.identity({...npc,kind:'npc'}).sheet,'envoy');
   talk(npc.id);
   assert.equal(h.$('.world-dialog-portrait .envoy-portrait').dataset.actorId,'signature-envoy');
   h.$('#signature-envoy-exchange').click();
   assert.equal(h.$('[data-tomb-tier][aria-selected="true"]').dataset.tombTier,'30');
   assert.equal(h.$('[data-tomb-class][aria-selected="true"]').dataset.tombClass,'Fighter');
   if(zone==='solgaard'){
    h.$(`[data-tomb-gear="${low}"]`).click();
    assert.equal(counts(token),'30 / 30');
    assert.equal(counts(stone),'2 / 2');
    assert.equal(h.$(`[data-tomb-cost="${copper}"]`),null);
   }else{
    h.$('[data-tomb-tier="50"]').click();
    h.$('[data-tomb-class="Wizard"]').click();
    assert.equal(h.window.document.querySelectorAll('[data-tomb-gear]').length,7);
    assert.ok(h.$('[data-tomb-gear="gear-tomb-wizard-weapon-50-Mythic"]'));
    h.$('[data-tomb-class="Fighter"]').click();
    h.$(`[data-tomb-gear="${high}"]`).click();
    assert.equal(counts(moon),'30 / 30');
    assert.equal(counts(low),'1 / 1');
    assert.equal(counts(copper),'3 / 3');
    h.$('#tomb-exchange-details').click();
    const preview=h.$('#game-tooltip-content');
    assert.match(preview.querySelector('.item-primary').textContent,/Sức mạnh\+90/);
    assert.match(preview.querySelector('.item-affixes').textContent,/CHỈ SỐ THÊM NGẪU NHIÊN.*4 chỉ số thêm.*1 chỉ số đặc biệt thêm/);
    assert.equal(preview.querySelector('.item-special b'),null);
    assert.match(preview.querySelector('.tomb-set-bonuses').textContent,/4 món \+4% Sức mạnh/);
   }
   h.$('#tomb-exchange-submit').click();
   const id=zone==='solgaard'?low:high;
   assert.ok(Object.keys(saved().gearCounts).some(gear=>h.progression.craftedItem(gear)?.baseId===id));
   assert.ok(h.$('#tomb-exchange-submit').disabled);
   h.$('#tomb-exchange-back').click();
   assert.equal(h.window.document.activeElement,h.$('#signature-envoy-exchange'));
   h.$('#world-modal [data-world-close]').click();
  }
  assert.equal(Object.keys(saved().gearCounts).some(id=>h.progression.craftedItem(id)?.baseId===low),false);
  for(const id of [token,moon,copper,stone])assert.equal(saved().world.materials[id],undefined);
  assert.equal(saved().relz,relz);
  w.enterZone('mawles');talk('isaac');
  assert.equal(h.$('#isaac-enter').textContent,'Vào phụ bản');
  assert.equal(h.$('#isaac-exchange'),null);
  assert.ok(h.$('[data-npc-quest="mawles-tomb-secret"]'));
 }finally{h.window.close();}
});
