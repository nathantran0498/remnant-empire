import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
import {setup,until} from './helpers.mjs';
import {readFileSync} from 'node:fs';
const fixture=(trial=false)=>({version:10,inventoryVersion:1,name:'Traveler',classId:'Fighter',level:1,ranks:{},testServer:trial,relz:100,opening:{completed:true,index:4},world:{zoneId:'solgaard',materials:{'nightmoon-token':30,wood:3,stone:3,'industrial-copper-5':3}},consumables:{heal:2,'vegetable-stew':2}});

test('test-only permanent teleport stone covers all maps sorted by minimum level and cannot sell or equip',()=>{
 const {P,Q,W,I}=model(),normal=P.normalizeProgress(fixture()),trial=P.normalizeProgress(fixture(true));
 assert.equal(Q.inventoryEntries(normal).some(i=>i.omniTeleport),false);assert.equal(Q.testTeleportDestinations(normal).length,0);
 const entry=Q.inventoryEntries(trial).find(i=>i.omniTeleport);assert.ok(entry);assert.equal(entry.count,1);assert.equal(entry.price,0);assert.equal(Q.sell(trial,entry.key),false);assert.equal(Q.assign(trial,0,entry.id),false);assert.match(I.consumable(entry.id),/item-silverwater-teleport.webp/);
 const zones=Q.testTeleportDestinations(trial);assert.equal(zones.length,Object.keys(W.ZONES).length);assert.ok(zones.some(z=>z.id===W.TOMB_ID));assert.ok(zones.some(z=>z.id==='abandoned-factory-control'));for(let i=1;i<zones.length;i++)assert.ok((zones[i-1].minLevel||1)<=(zones[i].minLevel||1));
 assert.ok(Q.inventoryEntries(P.normalizeProgress(plain(trial))).some(i=>i.omniTeleport));
});

test('every raw, cooking and refined material sells for1; foods5, potions unchanged, exchange tokens preserved',()=>{
 const {P,Q,W,I}=model(),p=P.normalizeProgress(fixture());p.world=W.normalize(p.world);p.relz=100;
 for(const id of Object.keys(W.MATERIALS)){
  p.world.materials[id]=1;const token=[W.TOMB_TOKEN,W.NIGHTMOON_TOKEN].includes(id),before=p.relz;
  assert.equal(Q.sell(p,'material:'+id),!token,id);assert.equal(p.relz,before+(token?0:1),id);assert.equal(p.world.materials[id],token?1:0,id);
  if(!token)assert.match(Q.materialDetails(id,W.MATERIALS[id]),/1 Relz/);
 }
 for(const id of Object.keys(Q.FOODS)){p.consumables[id]=1;const before=p.relz;assert.ok(Q.sell(p,'item:'+id));assert.equal(p.relz,before+5);}
 for(const [id,price]of [['heal',7],['energy',7],['iron-heal',20],['copper-energy',45],['greater-heal',75]]){p.consumables[id]=1;const before=p.relz;assert.ok(Q.sell(p,'item:'+id));assert.equal(p.relz,before+price);}
 assert.equal(W.MATERIALS[W.NIGHTMOON_TOKEN].name,'Ngân Thủy Lệnh Bài');assert.match(I.material(W.NIGHTMOON_TOKEN),/item-silverwater-teleport.webp/);assert.notEqual(I.material(W.TOMB_TOKEN),I.material(W.NIGHTMOON_TOKEN));
 const gear=P.tombSetItems().find(i=>i.setTier===50&&i.slot==='weapon');assert.ok(Q.tombExchangeRequirements(gear).some(c=>c.id===W.NIGHTMOON_TOKEN));
 p.world.materials[W.NIGHTMOON_TOKEN]=30;const reloaded=P.normalizeProgress(plain(p));reloaded.world=W.normalize(p.world);assert.equal(reloaded.world.materials[W.NIGHTMOON_TOKEN],30);assert.match(Q.inventoryEntries(reloaded).find(i=>i.id===W.NIGHTMOON_TOKEN).name,/Ngân Thủy/);
});

for(const standalone of [false,true])test(`test teleport picker travels to every dungeon below level gates and blocks combat (${standalone?'bundle':'source'})`,async()=>{
 const p=fixture(true),h=setup({create:false,battle:false,standalone,testSaved:{Fighter:p},lastPlayed:{mode:'test',classId:'Fighter'}});
 try{
  h.$('#continue-character').click();const hash=readFileSync(new URL('../dist/game.js',import.meta.url),'utf8').match(/TEST_PASSWORD_HASH='([a-f0-9]{64})'/)[1];h.window.TextEncoder=TextEncoder;Object.defineProperty(h.window.crypto,'subtle',{configurable:true,value:{digest:async()=>Uint8Array.from(Buffer.from(hash,'hex')).buffer}});h.$('#test-server-password').value='test-only';h.$('#test-server-form').dispatchEvent(new h.window.Event('submit',{bubbles:true,cancelable:true}));await until(()=>h.$('#character-screen').hidden);const G=h.window.RemnantGame,W=h.window.RemnantWorld,Q=h.window.RemnantEconomy,w=G.exploration;
  assert.equal(h.$('#test-session-bar').hidden,false);
  h.$('[data-view="inventory"]').click();assert.ok(h.$('[data-use-omni-teleport]'));h.$('[data-use-omni-teleport]').click();assert.equal(h.$('#location-drawer').hidden,false);
  const buttons=[...h.window.document.querySelectorAll('[data-test-destination]')];assert.equal(buttons.length,Object.keys(W.ZONES).length);assert.ok(buttons.every(b=>!b.disabled));assert.match(h.$('#location-title').textContent,/Toàn Năng/);
  h.$('[data-test-destination="abandoned-factory-control"]').click();assert.equal(w.currentZone,'abandoned-factory-control');assert.ok(W.walkable(w.zone,w.position));assert.equal(h.$('#location-drawer').hidden,true);
  for(const z of Q.testTeleportDestinations({testServer:true})){assert.equal(w.testTeleport(z.id),true,z.id);assert.equal(w.currentZone,z.id);assert.ok(W.walkable(w.zone,w.position),z.id);}
  assert.equal(w.testTeleport('does-not-exist'),undefined);assert.notEqual(w.enterZone('abandoned-factory'),true);assert.equal(w.testTeleport('solgaard'),true);
  h.$('[data-view="inventory"]').click();assert.equal(h.$('[data-bag-item="utility:omni-teleport-stone"] .bag-quantity').textContent,'1');
  G.navigate('battle');await h.ready();h.$('[data-view="inventory"]').click();assert.equal(h.$('[data-use-omni-teleport]').disabled,true);assert.equal(w.testTeleport('taxorr'),false);
  h.$('#resume-battle').click();h.$('#leave-battle').click();await until(()=>!h.$('#exploration-view').hidden);
  h.$('[data-view="inventory"]').click();h.$('[data-use-omni-teleport]').click();h.$('[data-test-destination="lake-tomb"]').click();assert.equal(w.currentZone,'lake-tomb');assert.ok(W.walkable(w.zone,w.position));
 }finally{h.dom.window.close();}
});

test('all NPC selling menus include materials and cooked food, without adding them to buy stock',()=>{
 const h=setup({create:false,battle:false,saved:fixture()});try{h.$('#continue-character').click();const w=h.window.RemnantGame.exploration;assert.equal(w.testTeleport('abandoned-factory'),false);h.window.RemnantGame.navigate('exploration');w.interact('harrington');for(let n=0;n<120&&h.$('#world-modal').hidden;n++)w.step(1);
 const host=h.$('#world-modal-content'),Q=h.window.RemnantEconomy,p=h.window.RemnantProgression.normalizeProgress(fixture());
 const commerce=Q.createUI({profile:()=>p,canEdit:()=>true,changed(){}});
 for(const vendor of ['arch','mustafa','harrington','tommo','coach-solgaard']){commerce.shop(host,'sell',()=>{},()=>{},vendor);assert.ok(host.querySelector('[data-trade="material:wood"]'),vendor);assert.ok(host.querySelector('[data-trade="material:industrial-copper-5"]'),vendor);assert.ok(host.querySelector('[data-trade="item:vegetable-stew"]'),vendor);assert.equal(host.querySelector('[data-trade="material:nightmoon-token"]'),null);}
 commerce.shop(host,'sell',()=>{},()=>{},'arch');host.querySelector('[data-trade="material:wood"]').click();assert.equal(p.world.materials.wood,2);assert.equal(p.relz,101);host.querySelector('[data-trade="item:vegetable-stew"]').click();assert.equal(p.consumables['vegetable-stew'],1);assert.equal(p.relz,106);
 }finally{h.dom.window.close();}
});
