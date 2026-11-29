import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
import {setup,until} from './helpers.mjs';

test('new material drops are region-specific, guaranteed per creature and keep scorpion and spider rewards separate',()=>{
 const {Q}=model();
 for(const [type,zone,ids,min,max] of [
  ['shadowLeopard','beast-vale',['fine-hide'],2,5],['blackWolf','beast-vale',['fine-hide'],2,5],
  ['venomScorpion','mawles-cave-depths',['fine-hide'],2,5],
  ['venomSpider','mawles-cave-depths',['water-spirit'],2,5],
  ['stormRaptor','beast-vale',['water-spirit'],2,5],
  ['caveBear','mawles-cave',['hide'],1,3],['caveBear','mawles-cave-depths',['hide'],1,3],
  ['caveApe','mawles-cave',['hide'],1,3],['venomCobra','mawles-cave',['gem'],1,3]
 ]){
  for(const [random,amount] of [[0,min],[.9999,max]]){
   assert.deepEqual(plain(Q.materialDrops([{type},{type}],zone,()=>random)),ids.map(id=>({kind:'material',id,amount:amount*2})));
  }
  assert.deepEqual(plain(Q.materialDrops([{type}],'solgaard',()=>0)),[]);
 }
});

test('raw and refined materials combine at 3:1 through tier five and preserve old inventory',()=>{
 const {Q,P,W,I}=model();
 const p=P.normalizeProgress({version:10,classId:'Fighter',level:40,relz:3000,world:{materials:{'fine-hide':243,'water-spirit':243,'industrial-hide-5':2,'industrial-gem-5':3}}});
 for(const family of ['fine-hide','water-spirit']){
  for(let tier=1;tier<=5;tier++){
   const id='industrial-'+family+'-'+tier;
   assert.equal(W.MATERIALS[id].tier,tier);
   assert.doesNotMatch(I.material(id),/data-item-art-fallback/);
   for(let n=0;n<3**(5-tier);n++)assert.ok(Q.combine(p,id));
  }
  assert.equal(p.world.materials['industrial-'+family+'-5'],1);
 }
 assert.equal(p.relz,1200);
 const saved=P.normalizeProgress(plain(p));
 for(const [id,amount] of [['industrial-fine-hide-5',1],['industrial-water-spirit-5',1],['industrial-hide-5',2],['industrial-gem-5',3]])assert.equal(saved.world.materials[id],amount);
});

test('all high-level recipes and disassembly use the new families while low-tier and Lv30 exchange retain their ingredients',()=>{
 const {P,Q}=model();
 for(const recipe of Q.craftRecipes()){
  const expected=Q.CRAFT_COSTS[recipe.slot].inputs.map(input=>({...input,family:recipe.level>=40?({wood:'sandal',stone:'copper',hide:'fine-hide',gem:'water-spirit'}[input.family]):input.family}));
  assert.deepEqual(plain(recipe.inputs),plain(expected),recipe.id);
  const p={gearCounts:{},relz:recipe.price,world:{materials:Object.fromEntries(expected.map(i=>['industrial-'+i.family+'-3',i.amount]))}};
  const result=Q.craft(p,recipe.id,3,3,()=>.999);
  assert.equal(result.templateId,recipe.id);
  assert.equal(p.relz,0);
  assert.ok(Q.disassemblyMaterials(result).every(id=>expected.some(i=>id==='industrial-'+i.family+'-3')));
 }
 for(const item of P.tombSetItems()){
  const materials=Q.tombExchangeRequirements(item).filter(r=>r.id.startsWith('industrial-'));
  if(item.slot==='helmet'||item.slot==='gloves'||item.slot==='boots')assert.ok(materials.some(r=>r.id==='industrial-'+(item.setTier===50?'fine-hide':'hide')+'-5'));
  if(item.slot==='ring'||item.slot==='necklace')assert.ok(materials.some(r=>r.id==='industrial-'+(item.setTier===50?'water-spirit':'gem')+'-5'));
 }
});

for(const standalone of [false,true])test(`victory grants both raw materials, shows their item art and persists through a reload (${standalone?'offline':'web'})`,async()=>{
 const h=setup({create:false,battle:false,standalone,saved:{version:10,inventoryVersion:1,name:'Nguyên liệu',classId:'Fighter',level:40,opening:{completed:true,index:4},world:{zoneId:'mawles-cave-depths'}}});
 let after;
 try{
  const actors=[],C=h.window.RemnantCombat,make=C.makeActor;
  C.makeActor=(...args)=>{const actor=make(...args);actors.push(actor);return actor;};
  h.rules.CLASSES.Fighter.base.agility=10000;
  h.$('#continue-character').click();
  const G=h.window.RemnantGame,w=G.exploration;
  const group={id:'new-material-test',name:'Mẫu vật',x:w.position.x,y:w.position.y,members:[{type:'venomScorpion',level:37},{type:'venomSpider',level:35},{type:'caveBear',level:34}],reward:10};
  w.zone.encounters.push(group);
  G.launchEncounter({...group,zoneId:w.currentZone});
  await h.ready();
  for(const a of actors.filter(a=>a.team==='enemy'))a.hp=0;
  h.window.Math.random=()=>0;
  h.$('#end-turn').click();await until(()=>!h.$('#result').hidden);
  after=JSON.parse(h.window.localStorage.getItem('remnant-character-v4'));
  assert.equal(after.world.materials['fine-hide'],2);
  assert.equal(after.world.materials['water-spirit'],2);
  assert.equal(after.world.materials.hide,1);
  for(const id of ['fine-hide','water-spirit'])assert.ok(h.$(`[data-loot-id="${id}"] [data-item-art="material:${id}"]`));
  G.navigate('inventory');
  assert.ok(h.$('[data-bag-item="material:fine-hide"]'));
  assert.ok(h.$('[data-bag-item="material:water-spirit"]'));
 }finally{h.window.close();}
 const loaded=setup({create:false,battle:false,standalone,saved:after});
 try{loaded.$('#continue-character').click();assert.equal(JSON.parse(loaded.window.localStorage.getItem('remnant-character-v4')).world.materials['water-spirit'],2);}
 finally{loaded.window.close();}
});
