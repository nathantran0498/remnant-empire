import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {model,plain} from './model.mjs';
import {setup,until} from './helpers.mjs';
import {runtimeHasAsset} from './runtime-assets.mjs';

const NEW=['bird-meat','fish','honey','pepper','rice','corn','tomato','lettuce','sugarcane','ginger'];
const PLANTS=NEW.slice(4);
const fixture=()=>({version:10,name:'Thu thập',classId:'Wizard',level:40,inventoryVersion:1,gearCounts:{},opening:{completed:true,index:4},world:{zoneId:'mawles',materials:{meat:7,...Object.fromEntries(NEW.map((id,i)=>[id,i+1]))}}});

test('ground and flying foes have separate meat drops, with correct normal/miniboss quantities and no duplicates',()=>{
 const {Q,W}=model();
 const zones={irrowa:['wolf','alpha'],taxorr:['crocodile','krokk','bat'],bolspock:['bird','bat','racule'],frontier:['leopard','bearCub','greatBear'],mawles:['monkey','silverlion'],'mawles-cave':['caveBear','caveApe','venomCobra'],'mawles-cave-depths':['caveBear','venomScorpion','venomSpider'],'beast-vale':['shadowLeopard','blackWolf','littleScorpion','greatScorpion','stormRaptor']};
 for(const [zone,types]of Object.entries(zones))for(const type of types){
  const bird=['bird','bat','racule','stormRaptor'].includes(type),id=bird?'bird-meat':'meat',boss=W.FOES[type].rank==='miniboss';
  for(const [roll,expected]of [[0,boss?2:1],[.999,boss?5:2]]){
   const drops=Q.materialDrops([{type}],zone,()=>roll),flesh=drops.filter(d=>['meat','bird-meat','fish'].includes(d.id));
   assert.deepEqual(plain(flesh),[{kind:'material',id,amount:expected}],`${zone}/${type}/${roll}`);
  }
 }
 const group=Q.materialDrops([{type:'blackWolf'},{type:'blackWolf'},{type:'blackWolf'}],'beast-vale',()=>.999);
 assert.equal(group.find(d=>d.id==='meat').amount,6);
 assert.equal(Q.materialDrops([{type:'wolf'}],'frontier',()=>0).length,0);
 assert.ok(Q.materialDrops([{type:'venomSpider'}],'mawles-cave-depths',()=>0).some(d=>d.id==='water-spirit'));
 assert.ok(Q.materialDrops([{type:'venomSpider'}],'mawles-cave-depths',()=>0).some(d=>d.id==='energy-herb'));
});

test('crabs and melee humans can drop fish; honey is additive only on the requested foes',()=>{
 const {Q}=model();
 for(const [zone,type]of [['beast-vale','mutantCrab'],['irrowa','bandit'],['taxorr','lumberjack'],['bolspock','poisonSoldier'],['frontier','frontierInfantry'],['frontier','frontierThief'],['lake-tomb','tombDigger'],['lake-tomb','tombBrawler'],['lake-tomb','tombThief']]){
  assert.equal(Q.materialDrops([{type}],zone,()=>0).find(d=>d.id==='fish')?.amount,1,type);
  assert.ok(!Q.materialDrops([{type}],zone,()=>.99).some(d=>d.id==='fish'),type);
 }
 for(const [zone,type]of [['mawles-cave','caveBear'],['mawles-cave-depths','caveBear'],['beast-vale','shadowLeopard'],['beast-vale','stormRaptor']]){
  const drops=Q.materialDrops([{type}],zone,()=>0);assert.equal(drops.find(d=>d.id==='honey')?.amount,1,type);assert.ok(drops.some(d=>d.id==='meat'||d.id==='bird-meat'));
  assert.ok(!Q.materialDrops([{type}],zone,()=>.99).some(d=>d.id==='honey'));
 }
 for(const [type,rules]of Object.entries(Q.COOKING_DROPS))for(const rule of rules.filter(r=>r.id==='honey'))assert.ok(['caveBear','shadowLeopard','stormRaptor'].includes(type));
});

test('high-level outdoor plants stay reachable, deterministic and single-use, while pepper rolls independently from salt',()=>{
 const {W}=model();
 for(const zoneId of ['mawles','arragona','beast-vale']){
  const state=W.normalize({zoneId,seeds:{[zoneId]:42}}),zone=W.getZone(state),plants=zone.resources.filter(r=>PLANTS.includes(r.type));
  assert.equal(plants.length,18,zoneId);
  for(const plant of plants){assert.ok(W.walkable(zone,plant));assert.ok(W.pathTo(zone,zone.spawn,plant));assert.ok(!zone.portals.some(p=>Math.hypot(p.x-plant.x,p.y-plant.y)<1.8));}
  assert.deepEqual(plain(plants),plain(W.generateZone(zoneId,42).resources.filter(r=>PLANTS.includes(r.type))));
  for(const type of PLANTS){const node=plants.find(p=>p.type===type);assert.equal(W.collect(state,node.id,()=>.999).amount,2);assert.equal(W.collect(state,node.id),null);assert.equal(W.normalize(plain(state)).materials[type],2);}
 }
 for(const id of ['solgaard','irrowa','taxorr','bolspock','frontier','mawles-cave','mawles-cave-depths','lake-tomb'])assert.ok(!W.generateZone(id,42).resources.some(r=>PLANTS.includes(r.type)),id);
 for(const type of ['stone','copper'])for(const [rolls,expected]of [[[0,0,0,0,0],['mineral-salt','pepper']],[[0,.9,0,.99],['pepper']],[[0,0,.99,.9],['mineral-salt']],[[0,.9,.9],[]]]){
  const state=W.normalize({zoneId:'irrowa',seeds:{irrowa:42}}),node=W.getZone(state).resources.find(r=>r.type===type),queue=[...rolls],gain=W.collect(state,node.id,()=>queue.shift()??.99);
  assert.deepEqual(plain(gain.extras.map(e=>e.type)),expected);for(const extra of gain.extras)assert.ok(extra.amount>=1&&extra.amount<=2);
  assert.equal(W.collect(state,node.id),null);
 }
});

test('new materials survive save normalization with exact artwork crops, bag quantities and no new recipes',()=>{
 const {P,Q,W,I,WorldArt}=model(),p=Q.normalize(P.normalizeProgress(fixture()));p.world=W.normalize(p.world);
 assert.equal(Q.PREPARATION_RECIPES.length,11);
 for(const id of NEW){assert.ok(!Q.PREPARATION_RECIPES.some(r=>id in r.ingredients));const entry=Q.inventoryEntries(p).find(e=>e.id===id);assert.equal(entry.count,NEW.indexOf(id)+1);assert.equal(entry.name,W.MATERIALS[id].name);assert.doesNotMatch(entry.html,/fallback/);assert.match(entry.html,/item-harvest.webp/);const art=I.get('material:'+id);assert.equal(art.index,NEW.indexOf(id));assert.match(I.material(id),new RegExp(`viewBox="${art.index%4*256} ${Math.floor(art.index/4)*256} 256 256"`));}
 const reload=W.normalize(plain(p.world));for(const id of NEW)assert.equal(reload.materials[id],p.world.materials[id]);
 p.world.materials.honey=0;assert.ok(!Q.inventoryEntries(p).some(e=>e.id==='honey'));
 for(const [i,type]of PLANTS.entries()){assert.equal(WorldArt.RESOURCE_ART[type].sheet,'produce');assert.equal(WorldArt.RESOURCE_ART[type].index,i);}
 for(const file of ['item-harvest.webp','world-produce.webp']){assert.ok(runtimeHasAsset(file));assert.equal(readFileSync(new URL('../dist/assets/'+file,import.meta.url)).toString('ascii',8,12),'WEBP');}
});

for(const standalone of [false,true])test(`new ingredient icons and quantities render in the bag; Cổ Mộ victories award melee fish once (${standalone?'packaged':'modules'})`,async()=>{
 const h=setup({create:false,battle:false,saved:fixture(),standalone});try{
  h.$('#continue-character').click();h.$('[data-view="inventory"]').click();
  for(const id of NEW){const icon=h.$(`[data-bag-item="material:${id}"] [data-item-art="material:${id}"]`);assert.ok(icon,id);assert.equal(icon.querySelector('svg').getAttribute('preserveAspectRatio'),'xMidYMid slice');assert.equal(h.window.getComputedStyle(icon).inset,'2px');}
  const C=h.window.RemnantCombat,original=C.makeActor,actors=[];C.makeActor=(...args)=>{const a=original(...args);actors.push(a);return a;};h.rules.CLASSES.Wizard.base.agility=10000;
  const Q=h.window.RemnantEconomy,originalDrops=Q.materialDrops,calls=[];Q.materialDrops=(members,zone)=>{calls.push({members,zone});return originalDrops(members,zone,()=>0);};
  const G=h.window.RemnantGame,W=h.window.RemnantWorld;G.navigate('exploration');G.exploration.enterZone('lake-tomb');const z=G.exploration.zone,group={...z.encounters[0],members:[{type:'tombDigger',level:40},{type:'tombBrawler',level:40},{type:'tombThief',level:40}]};
  G.launchEncounter({...group,zoneId:'lake-tomb',tomb:true});await h.ready();for(const foe of actors.filter(a=>a.team==='enemy'))C.damage(foe,1e8,{},{});h.$('#end-turn').click();await until(()=>!h.$('#result').hidden);
  assert.equal(calls.length,1);assert.equal(calls[0].zone,'lake-tomb');const saved=JSON.parse(h.window.localStorage.getItem('remnant-character-v4'));const melee=calls[0].members.filter(m=>['tombDigger','tombBrawler','tombThief'].includes(m.type)).length;assert.ok(melee>0);assert.equal(saved.world.materials.fish,fixture().world.materials.fish+melee);
 }finally{h.window.close();}
});
