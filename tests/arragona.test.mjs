import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
import {setup} from './helpers.mjs';

const fixture=(level=35)=>({
 version:10,inventoryVersion:1,name:'Lữ Khách',classId:'Fighter',level,relz:5000,
 opening:{completed:true,index:4},world:{zoneId:'mawles',positions:{mawles:{x:5,y:27.5}}}
});
const profile=h=>JSON.parse(h.window.localStorage.getItem('remnant-character-v4'));

test('Arragona opens at Lv35, with routes to its services and across both bridges',()=>{
 const {W,Art}=model(),village=W.ZONES.arragona,exit=village.portals[0];
 assert.deepEqual(plain(W.dimensions(village)),{width:80,height:46});
 assert.equal(W.zoneAccess({level:34},village.id).allowed,false);
 assert.equal(W.zoneAccess({level:35},village.id).allowed,true);
 assert.equal(village.encounters.length,0);
 for(const seed of [0,57,31721]){
  const mawles=W.generateZone('mawles',seed),entrance=mawles.portals.find(p=>p.id===exit.arrivalPortalId);
  assert.deepEqual([entrance.x,entrance.y,entrance.destination,entrance.arrivalPortalId],[3.8,27.5,village.id,exit.id]);
  assert.ok(W.approach(mawles,mawles.spawn,entrance),`Blocked entrance on seed ${seed}`);
  assert.equal(W.walkable(mawles,W.portalArrival(mawles,entrance.id)),true);
  assert.equal(W.generateZone(village.id,seed),village);
 }
 const arrival=W.portalArrival(village,exit.id);
 assert.equal(W.walkable(village,arrival),true);
 assert.equal(village.npcs.length,11);
 for(const npc of village.npcs){
  assert.ok(W.approach(village,arrival,npc),`Unreachable: ${npc.name}`);
  assert.match(Art.html({...npc,kind:'npc'}),/actor-portrait/);
  const sheet=npc.envoy||npc.arenaEnvoy?'envoy':npc.coach?'coach':npc.id==='orton'?'npcs':'arragona';
  assert.equal(Art.identity({...npc,kind:'npc'}).sheet,sheet);
 }
 for(const {x,y} of village.bridges){
  assert.equal(W.lineClear(village,{x:x-3,y},{x:x+3,y}),true);
  assert.equal(W.walkable(village,{x:village.canal[y+3].x,y:y+3}),false);
 }
});

test('Mustafa sells Common high-level equipment at the existing catalog prices',()=>{
 const {P,Q,I}=model(),p=P.normalizeProgress({...fixture(),relz:20000}),items=P.standardItems();
 for(const [id,stats] of Object.entries({
  'armor-heavy-65':{armor:73,magicResist:37},'armor-light-65':{armor:55,magicResist:55},
  'armor-cloth-65':{armor:37,magicResist:73},'gloves-65':{accuracy:62},
  'ring-soul':{strength:35,critDamage:3},'ring-auspice':{innerPower:35,internalEnergy:6},
  'boots-55-tu-vi':{evasion:49}
 })){
  const item=items.find(i=>i.templateId===id&&i.rarity==='Common');
  assert.deepEqual(plain(item.primary),stats);
  assert.ok(I.get('gear:'+id));
  assert.equal(item.price,15*(item.requiredLevel+1));
  assert.equal(Q.buyGear(p,item.id,'arch'),false);
  assert.equal(Q.buyGear(p,item.id,'mustafa'),true);
  const rare=items.find(i=>i.templateId===id&&i.rarity==='Rare');
  assert.equal(Q.buyGear(p,rare.id,'mustafa'),false);
 }
 assert.equal(Q.buyGear(p,items.find(i=>i.rarity==='Common'&&i.requiredLevel===35).id,'mustafa'),false);
});

test('Arragona dialogue keeps vendor context and uses the shared services',()=>{
 const h=setup({create:false,battle:false,saved:fixture()});
 try{
  h.$('#continue-character').click();
  const game=h.window.RemnantGame,world=game.exploration,body=h.$('#world-modal-content'),visit=id=>{
   world.interact(id);
   for(let i=0;i<60&&h.$('#world-modal').hidden;i++)world.step(1);
   assert.equal(h.$('#world-modal').hidden,false,id);
  };
  world.interact('portal-mawles-arragona');world.step(1);
  assert.equal(profile(h).world.zoneId,'arragona');
  visit('mustafa');
  assert.ok(body.querySelector('.arragona-portrait[data-actor-id="mustafa"]'));
  h.$('[data-arch="buy"]').click();
  assert.match(body.textContent,/THỢ RÈN MUSTAFA/);
  assert.match(body.textContent,/Găng tay Xích Hồn/);
  assert.match(body.textContent,/Giày Xích Hồn/);
  assert.doesNotMatch(body.textContent,/Tinh thiết kiếm/);
  h.$('#shop-back').click();
  h.$('[data-arch="craft"]').click();
  assert.match(body.textContent,/THỢ RÈN MUSTAFA · LÀNG ARRAGONA/);
  h.$('#craft-back').click();
  h.$('[data-arch="disassemble"]').click();
  assert.match(body.textContent,/THỢ RÈN MUSTAFA · LÀNG ARRAGONA/);
  h.$('#disassembly-exit').click();

  visit('tommo');
  h.$('[data-harrington="buy"]').click();
  assert.match(body.textContent,/THẦN Y TOMMO/);
  assert.match(body.textContent,/Đồng Hoàn Đan/);
  h.$('#shop-exit').click();

  visit('petersen');
  h.$('#open-companion-training').click();
  assert.match(body.textContent,/DÂN QUÂN PETERSEN · LÀNG ARRAGONA/);
  h.$('#training-back').click();
  assert.match(body.textContent,/Dân quân Petersen/);
  h.$('[data-world-close]').click();

  visit('coach-arragona');
  h.$('[data-coach-option="bind"]').click();
  assert.equal(profile(h).recallCoachId,'coach-arragona');
  h.$('[data-coach-option="travel"]').click();
  assert.equal(h.$('[data-coach-destination="coach-frontier"]').disabled,false);
  h.$('[data-coach-destination="coach-solgaard"]').click();
  assert.equal(profile(h).world.zoneId,'solgaard');
  assert.equal(profile(h).relz,4950);
 }finally{h.dom.window.close();}
});
