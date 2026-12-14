import test from 'node:test';
import assert from 'node:assert/strict';
import {webcrypto} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {setup,until} from './helpers.mjs';
import {model,plain} from './model.mjs';
const NORMAL='remnant-character-v4',TEST='remnant-test-characters-v1',BAG='remnant-test-inventory-v2';
const source=readFileSync(new URL('../dist/game.js',import.meta.url),'utf8');
const expectedHash=source.match(/TEST_PASSWORD_HASH='([a-f0-9]{64})'/)[1];
// UI test credential only; the configured password is never committed to fixtures.
function cryptoFor(h,{deferred=false}={}){let complete;Object.defineProperty(h.window.crypto,'subtle',{configurable:true,value:{digest:async(algorithm,data)=>{const value=new TextDecoder().decode(data);if(deferred)await new Promise(resolve=>{complete=resolve;});return value==='test-access'?Uint8Array.from(Buffer.from(expectedHash,'hex')).buffer:webcrypto.subtle.digest(algorithm,data);}}});h.window.TextEncoder=TextEncoder;return ()=>complete?.();}
function sendPassword(h,value='test-access'){if(!h.$('#game-home').hidden)h.$('#new-character').click();h.$('#test-server-button').click();h.$('#test-server-password').value=value;h.$('#test-server-form').dispatchEvent(new h.window.Event('submit',{bubbles:true,cancelable:true}));}
async function unlock(h){cryptoFor(h);sendPassword(h);await until(()=>h.$('#test-server-dialog').hidden);assert.equal(h.$('#test-creation-level-control').hidden,false);}
function choose(h,classId,level){h.$(`[data-class="${classId}"]`).click();if(level!==undefined){const input=h.$('#test-creation-level');input.value=level;input.dispatchEvent(new h.window.Event('input',{bubbles:true}));}h.$('#character-form').dispatchEvent(new h.window.Event('submit',{bubbles:true,cancelable:true}));assert.equal(h.$('#character-screen').hidden,true);assert.match(h.$('#hero-class-label').textContent,new RegExp(classId+' · Lv.'));}
function profile(h,id){return JSON.parse(h.window.localStorage.getItem(TEST))[id];}
function memory(){const entries=new Map();return {getItem:key=>entries.get(key)??null,setItem:(key,value)=>entries.set(key,value)};}
const weapon='gear-weapon-fighter-5-Common';

test('shared bag persists bought, crafted, enhanced, consumed and sold items across classes without duplicating them',()=>{
 const {T,P,Q,W}=model(),storage=memory();let f=T.character('Fighter','Tester','male',25,storage);
 assert.equal(f.level,25);assert.equal(P.skillPoints(f),25);assert.deepEqual(plain(f.gearCounts),{});assert.equal(f.relz,T.BALANCE);
 assert.ok(Q.buyGear(f,weapon));assert.ok(Q.buyGear(f,weapon));assert.ok(Q.buy(f,'heal'));assert.ok(Q.buy(f,'energy'));Q.addScrolls(f,'knowledge-scroll-1',3);f.world.materials.wood=9;f.recallStones=2;f.companionTokens=2;
 const recipe=Q.craftRecipes().find(r=>r.templateId==='weapon-fighter-10');for(const input of recipe.inputs)f.world.materials[`industrial-${input.family}-1`]=input.amount;
 const crafted=Q.craft(f,recipe.id,1,1,()=>.5);assert.ok(crafted);const enhanced=Q.enhance(f,weapon,()=>0);assert.ok(enhanced.success);T.save(f,storage);
 let w=T.character('Wizard','Mage','female',10,storage);assert.deepEqual(plain(w.gearCounts),plain(f.gearCounts));assert.equal(w.world.materials.wood,9);assert.equal(w.knowledgeScrolls['knowledge-scroll-1'],3);assert.equal(w.recallStones,2);assert.equal(w.companionTokens,2);assert.equal(w.craftSerial,f.craftSerial);assert.equal(w.enhancementSerial,f.enhancementSerial);
 assert.ok(Q.sell(w,'gear:'+weapon));assert.ok(Q.assign(w,0,'heal'));assert.ok(Q.consume(w,0));w.world.materials.wood-=3;w.knowledgeScrolls['knowledge-scroll-1']--;w.recallStones--;w.companionTokens--;T.save(w,storage);
 f=T.character('Fighter','Tester','male',25,storage);assert.equal(P.quantity(f,weapon),0);assert.equal(P.quantity(f,enhanced.item.id),1);assert.equal(P.quantity(f,crafted.id),1);assert.equal(f.consumables.heal,0);assert.equal(f.consumables.energy,1);assert.equal(f.world.materials.wood,6);assert.equal(f.knowledgeScrolls['knowledge-scroll-1'],2);assert.equal(f.recallStones,1);assert.equal(f.companionTokens,1);assert.equal(f.relz,T.BALANCE);assert.equal(Object.keys(f.gearCounts).length,2);for(const id of Object.keys(model().R.CLASSES)){const other=T.character(id,'Tester','male',105,storage);assert.deepEqual(plain(other.gearCounts),plain(f.gearCounts));assert.equal(P.skillPoints(other),100);assert.equal(other.relz,T.BALANCE);}
 for(const op of [()=>f.relz-=5000,()=>f.relz+=100000,()=>f.relz=0,()=>Q.sell(f,'item:energy'),()=>Q.buy(f,'heal'),()=>P.resetSkills(f)]){op();assert.equal(f.relz,T.BALANCE);}
 assert.equal(P.normalizeProgress(plain(f)).relz,T.BALANCE);assert.equal(W.normalize(f.world).materials.wood,6);
});

test('fixed money also covers combining, companion training, skill/class reset and ranked escrow/rewards',()=>{
 const {T,Q,CP,P,K}=model(),p=T.character('Fighter','Tester','male',65,memory());
 p.world.materials.wood=3;assert.ok(Q.combine(p,'industrial-wood-1'));assert.equal(p.relz,T.BALANCE);
 assert.ok(CP.train(p,'samaira',100));assert.equal(p.relz,T.BALANCE);P.learn(p,'fighter-strike');assert.ok(P.resetSkills(p));assert.equal(p.relz,T.BALANCE);
 assert.ok(P.changeClass(p,'Wizard'));assert.ok(P.changeClass(p,'Fighter'));assert.equal(p.relz,T.BALANCE);
 for(const outcome of ['win','loss','draw']){assert.ok(K.match(p,()=>.1));assert.ok(K.ready(p));assert.equal(p.relz,T.BALANCE);assert.equal(p.ranked.current.player.relz,T.BALANCE);assert.ok(K.settle(p,outcome));assert.equal(p.relz,T.BALANCE);}
});

test('migration backs up old test saves once, removes recognizable catalog grants, preserves worn/custom/extra gear and refunds old auto skills',()=>{
 const {T,P,CP,Q}=model(),storage=memory(),p=P.normalizeProgress({version:10,classId:'Fighter',name:'Legacy Tester',testServer:true,level:105,ranks:{'fighter-strike':5}});
 p.gearCounts=Object.fromEntries(P.standardItems().filter(i=>i.classes.includes('Fighter')).map(i=>[i.id,1]));p.gearCounts[weapon]=2;p.equipment.weapon=weapon;
 const spare='gear-weapon-fighter-10-Common';p.gearCounts[spare]=2;
 const enhanced=Q.enhance(p,spare,()=>0);assert.ok(enhanced.success);p.gearCounts[spare]=2;
 p.companions.roster.samaira.ranks={'samaira-shot':7};p.companions.roster.samaira.basicRank=5;p.companions.roster.samaira.level=105;p.companions.activeId='samaira';
 storage.setItem(TEST,JSON.stringify({Fighter:p,Wizard:{version:10,classId:'Wizard',name:'Old mage',level:105,consumables:{heal:5},world:{materials:{wood:8}}}}));
 const before=storage.getItem(TEST),bag=T.inventory(storage);assert.equal(storage.getItem(T.BACKUP_KEY),before);assert.equal(bag.gearCounts[weapon],2);assert.equal(bag.gearCounts[spare],1);assert.equal(bag.gearCounts[enhanced.item.id],1);assert.equal(Object.keys(bag.gearCounts).length,3);assert.equal(bag.consumables.heal,5);assert.equal(bag.materials.wood,8);
 const f=T.character('Fighter','Test','male',105,storage);assert.equal(P.spentPoints(f),0);assert.equal(P.skillPoints(f),100);assert.equal(CP.points(CP.state(f,'samaira')),102);assert.equal(CP.state(f,'samaira').basicRank,1);assert.equal(f.companions.activeId,'samaira');assert.equal(f.equipment.weapon,weapon);T.save(f,storage);
 assert.deepEqual(plain(T.inventory(storage).gearCounts),plain(bag.gearCounts));assert.equal(T.inventory(storage).consumables.heal,5);assert.equal(storage.getItem(T.BACKUP_KEY),before);
});

test('level editing refunds class and companion allocations; arbitrary test gear ranks survive lower levels and save roundtrips',()=>{
 const {T,P,CP,CG}=model(),storage=memory(),p=T.character('Fighter','Tester','male',50,storage);P.learn(p,'fighter-strike');P.learn(p,'fighter-strike');p.gearCounts['gear-weapon-fighter-20-Common']=1;p.equipment.weapon='gear-weapon-fighter-20-Common';assert.equal(P.spentPoints(p),2);
 assert.ok(T.setLevel(p,5));assert.equal(p.xp,0);assert.equal(P.skillPoints(p),5);assert.deepEqual(plain(p.ranks),{});assert.deepEqual(plain(p.loadout),[null,null,null,null]);assert.equal(p.equipment.weapon,undefined);assert.equal(p.gearCounts['gear-weapon-fighter-20-Common'],1);
 for(const n of [0,106,2.5,NaN,5])assert.equal(T.setLevel(p,n),false);
 assert.ok(CP.setTestLevel(p,'samaira',65));assert.ok(CP.learn(p,'samaira-shot'));assert.ok(CP.learn(p,'attack','samaira'));const items=CG.items('samaira');for(const item of items)assert.ok(CG.setTestRank(p,'samaira',item.id,7));const equippedStats=CP.stats(p,'samaira');assert.ok(CP.setTestLevel(p,'samaira',1));let s=CP.state(p,'samaira');assert.equal(CP.points(s),1);assert.equal(s.basicRank,1);assert.ok(Object.values(s.ranks).every(r=>r===0));assert.deepEqual(plain(s.loadout),[null,null,null,null]);assert.deepEqual(plain(Object.values(s.gearRanks)),[7,7,7]);assert.ok(CP.stats(p,'samaira').strength>CP.CATALOG.samaira.base.strength);assert.ok(equippedStats.health>CP.stats(p,'samaira').health);
 assert.ok(CG.setTestRank(p,'samaira',items[0].id,0));for(const rank of [-1,8,2.5])assert.equal(CG.setTestRank(p,'samaira',items[0].id,rank),false);T.save(p,storage);const restored=T.character('Fighter','Tester','male',5,storage);assert.deepEqual(plain(CP.state(restored,'samaira').gearRanks),plain(CP.state(p,'samaira').gearRanks));assert.equal(CP.state(restored,'samaira').level,1);assert.equal(restored.relz,T.BALANCE);assert.deepEqual(plain(restored.world.materials),{});
 p.ranked={current:{status:'active'}};assert.equal(T.setLevel(p,50),false);assert.equal(CP.setTestLevel(p,'samaira',50),false);assert.equal(CG.setTestRank(p,'samaira',items[0].id,4),false);
 const normal=P.normalizeProgress({version:10,classId:'Fighter',name:'Normal',level:30,relz:200,ranks:{}});assert.equal(T.setLevel(normal,50),false);assert.equal(CP.setTestLevel(normal,'samaira',50),false);assert.equal(CG.setTestRank(normal,'samaira',items[0].id,7),false);assert.equal(T.save(normal,storage),false);assert.equal(normal.relz,200);
});

test('test session still shares inventory when persistent storage writes are unavailable',()=>{
 const {T,Q}=model(),storage={getItem(){throw Error('Unavailable');},setItem(){throw Error('Unavailable');}},p=T.character('Rogue','Offline Tester','male',10,storage);Q.buy(p,'heal');T.save(p,storage);const next=T.character('Wizard','Offline Tester','female',15,storage);assert.equal(next.consumables.heal,1);assert.equal(next.level,15);assert.equal(next.relz,T.BALANCE);
});

test('normal creation hides test controls and starts Lv1 without test currency or equipment',()=>{
 const h=setup({create:false,battle:false});try{assert.equal(h.$('#test-creation-level-control').hidden,true);h.submit('Rogue',1,'Normal Hero');const p=JSON.parse(h.window.localStorage.getItem(NORMAL));assert.equal(p.level,1);assert.equal(p.relz,100);assert.equal(Object.keys(p.gearCounts).length,0);assert.equal(h.window.localStorage.getItem(TEST),null);assert.equal(h.$('#test-session-bar').hidden,true);h.$('[data-view="companions"]').click();h.$('[data-companion="samaira"]').click();assert.equal(h.$('#companion-test-level'),null);assert.equal(h.$('[data-companion-gear-rank]'),null);}finally{h.dom.window.close();}
});
test('password gate rejects wrong credentials, clears input and does not retain access in saved profiles',async()=>{
 const h=setup({create:false,battle:false});try{cryptoFor(h);sendPassword(h,'wrong-password');await until(()=>!h.$('#unlock-test-server').disabled);assert.equal(h.$('#test-server-dialog').hidden,false);assert.match(h.$('#test-server-error').textContent,/chưa đúng/);assert.equal(h.$('#test-server-password').value,'');assert.equal(h.window.localStorage.length,0);h.$('#cancel-test-server').click();await unlock(h);assert.equal(h.$('#test-server-password').value,'');assert.equal(h.window.localStorage.length,0);h.$('#test-creation-level').value=106;h.$('#character-form').dispatchEvent(new h.window.Event('submit',{bubbles:true,cancelable:true}));assert.equal(h.$('#character-screen').hidden,false);assert.match(h.$('#character-error').textContent,/1 đến 105/);choose(h,'Rogue',10);assert.equal(h.window.localStorage.getItem(TEST).includes('test-access'),false);}finally{h.dom.window.close();}
});
for(const standalone of [false,true])test(`test UI keeps shared purchases across classes, configurable levels/gear and normal-save isolation (${standalone?'packaged':'modules'})`,async()=>{
 const normal={version:10,inventoryVersion:1,name:'Normal Save',classId:'Rogue',level:8,xp:17,relz:1234,ranks:{'rogue-feint':1}},h=setup({create:false,battle:false,standalone,saved:normal});
 try{const original=h.window.localStorage.getItem(NORMAL);await unlock(h);assert.match(h.$('#class-preview').textContent,/Lv.1/);choose(h,'Fighter',25);let p=profile(h,'Fighter');assert.equal(p.level,25);assert.equal(h.progression.skillPoints(p),25);assert.equal(Object.keys(p.gearCounts).length,0);for(const c of Object.values(p.companions.roster)){assert.equal(c.level,1);assert.equal(c.unlocked,true);assert.equal(h.window.RemnantCompanions.points(c),1);}
 h.$('[data-view="skills"]').click();h.$('[data-learn="fighter-strike"]').click();assert.equal(profile(h,'Fighter').ranks['fighter-strike'],1);
 // Use the real shop and game bridge so transactions are persisted to the shared bag.
 h.window.RemnantGame.navigate('exploration');h.window.RemnantGame.exploration.interact('arch');for(let i=0;i<100&&h.$('#world-modal').hidden;i++)h.window.RemnantGame.exploration.step(1);assert.equal(h.$('#world-modal').hidden,false);h.$('[data-arch="buy"]').click();assert.ok(h.$(`[data-trade="${weapon}"]`));h.$(`[data-trade="${weapon}"]`).click();assert.equal(profile(h,'Fighter').gearCounts[weapon],1);assert.equal(profile(h,'Fighter').relz,999999999);
 h.$('#shop-exit').click();h.$('#test-switch-class').click();choose(h,'Wizard',12);assert.equal(profile(h,'Wizard').gearCounts[weapon],1);assert.equal(profile(h,'Wizard').level,12);h.$('#test-switch-class').click();choose(h,'Fighter');assert.equal(profile(h,'Fighter').level,25);assert.equal(profile(h,'Fighter').ranks['fighter-strike'],1);assert.equal(profile(h,'Fighter').gearCounts[weapon],1);
 const input=h.$('#test-character-level');input.value=10;h.$('#test-level-form').dispatchEvent(new h.window.Event('submit',{bubbles:true,cancelable:true}));p=profile(h,'Fighter');assert.equal(p.level,10);assert.equal(h.progression.skillPoints(p),10);assert.deepEqual(p.ranks,{});assert.equal(p.gearCounts[weapon],1);assert.match(h.$('#hero-class-label').textContent,/Lv.10/);
 h.$('[data-view="companions"]').click();h.$('[data-companion="samaira"]').click();h.$('#companion-test-level').value=50;h.$('[data-companion-test-level]').click();assert.equal(profile(h,'Fighter').companions.roster.samaira.level,50);h.$('[data-companion-tab="skills"]').click();const learn=h.$('[data-companion-skill="samaira-shot"]');learn.click();h.$('[data-companion-learn="samaira-shot"]').click();assert.equal(profile(h,'Fighter').companions.roster.samaira.ranks['samaira-shot'],1);
 const gear=h.$('[data-companion-gear-rank][data-rank-delta="1"]'),gearId=gear.dataset.companionGearRank;for(let rank=1;rank<=7;rank++){h.$(`[data-companion-gear-rank="${gearId}"][data-rank-delta="1"]`).click();assert.equal(profile(h,'Fighter').companions.roster.samaira.gearRanks[gearId],rank);}assert.equal(h.$(`[data-companion-gear-rank="${gearId}"][data-rank-delta="1"]`).disabled,true);h.$(`[data-companion-gear-rank="${gearId}"][data-rank-delta="-1"]`).click();assert.equal(profile(h,'Fighter').companions.roster.samaira.gearRanks[gearId],6);
 h.$('[data-companion-tab="profile"]').click();h.$('#companion-test-level').value=1;h.$('[data-companion-test-level]').click();const s=profile(h,'Fighter').companions.roster.samaira;assert.equal(s.level,1);assert.equal(h.window.RemnantCompanions.points(s),1);assert.equal(s.gearRanks[gearId],6);assert.equal(Object.values(s.ranks).some(Boolean),false);assert.equal(s.basicRank,1);assert.equal(profile(h,'Fighter').relz,999999999);
 assert.equal(h.window.localStorage.getItem(NORMAL),original);h.$('#test-return-normal').click();assert.equal(h.$('#test-session-bar').hidden,true);assert.equal(h.$('#hero-name').textContent,'Normal Save');assert.equal(JSON.parse(h.window.localStorage.getItem(NORMAL)).relz,1234);
 }finally{await new Promise(resolve=>setTimeout(resolve,25));h.dom.window.close();}
});

test('in-combat level/class controls and companion editors are disabled without changing allocations',async()=>{
 const h=setup({create:false,battle:false});try{await unlock(h);choose(h,'Fighter',20);h.rules.CLASSES.Fighter.base.agility=30000;h.window.RemnantGame.navigate('battle');await h.ready();assert.equal(h.$('#test-character-level').disabled,true);assert.equal(h.$('#test-apply-level').disabled,true);assert.equal(h.$('#test-switch-class').disabled,true);h.$('#test-character-level').value=105;h.$('#test-level-form').dispatchEvent(new h.window.Event('submit',{bubbles:true,cancelable:true}));assert.equal(profile(h,'Fighter').level,20);h.$('[data-view="companions"]').click();h.$('[data-companion="samaira"]').click();assert.equal(h.$('#companion-test-level').disabled,true);h.$('[data-companion-tab="skills"]').click();assert.ok([...h.window.document.querySelectorAll('[data-companion-gear-rank]')].every(b=>b.disabled));}finally{await new Promise(resolve=>setTimeout(resolve,25));h.dom.window.close();}
});

test('saved test levels/allocations survive reload but saved profiles do not unlock the password gate',async()=>{
 const trial={version:10,inventoryVersion:1,testRulesVersion:2,name:'Trial',classId:'Fighter',level:30,ranks:{'fighter-strike':2},loadout:['fighter-strike'],gearCounts:{[weapon]:1},companions:{version:2,activeId:'samaira',roster:{samaira:{unlocked:true,level:20,ranks:{'samaira-shot':3},basicRank:2,gearRanks:{'samaira-1':7},loadout:['samaira-shot']}}}},h=setup({create:false,battle:false,testSaved:{Fighter:trial}});try{assert.equal(h.$('#test-creation-level-control').hidden,true);assert.match(h.$('#class-preview').textContent,/Lv.1/);await unlock(h);assert.match(h.$('#class-preview').textContent,/Lv.30/);choose(h,'Fighter');const p=profile(h,'Fighter');assert.equal(p.level,30);assert.equal(p.ranks['fighter-strike'],2);assert.equal(p.loadout[0],'fighter-strike');assert.equal(p.companions.roster.samaira.level,20);assert.equal(p.companions.roster.samaira.ranks['samaira-shot'],3);assert.equal(p.companions.roster.samaira.basicRank,2);assert.equal(p.companions.roster.samaira.gearRanks['samaira-1'],7);assert.equal(p.gearCounts[weapon],1);assert.equal(JSON.parse(h.window.localStorage.getItem(BAG)).gearCounts[weapon],1);}finally{h.dom.window.close();}
});
test('cancel invalidates a pending password attempt, and unavailable crypto leaves normal gameplay usable',async()=>{
 const h=setup({create:false,battle:false});try{const complete=cryptoFor(h,{deferred:true});sendPassword(h);h.$('#cancel-test-server').click();complete();await new Promise(resolve=>setTimeout(resolve,20));assert.equal(h.$('#test-creation-level-control').hidden,true);Object.defineProperty(h.window.crypto,'subtle',{value:undefined,configurable:true});sendPassword(h);await until(()=>!h.$('#unlock-test-server').disabled);assert.match(h.$('#test-server-error').textContent,/HTTPS/);h.$('#cancel-test-server').click();h.submit();assert.equal(h.$('#character-screen').hidden,true);}finally{h.dom.window.close();}
});
test('normal saves cannot inherit test overrides from a persisted marker',()=>{const normal={version:10,inventoryVersion:1,name:'Normal Hero',classId:'Fighter',testServer:true,level:8,xp:17,relz:100,ranks:{'fighter-strike':5},companions:{activeId:'samaira',roster:{samaira:{testServer:true,level:3,xp:19,ranks:{'samaira-shot':2}}}}},h=setup({create:false,battle:false,saved:normal});try{h.$('#continue-character').click();const p=JSON.parse(h.window.localStorage.getItem(NORMAL));assert.equal(p.testServer,undefined);assert.equal(p.relz,100);assert.equal(p.level,8);assert.equal(p.ranks['fighter-strike'],5);assert.equal(p.companions.roster.samaira.level,3);assert.equal(p.companions.roster.samaira.testServer,undefined);}finally{h.dom.window.close();}});

for(const standalone of [false,true])test('web home opens password gate directly and keeps the test creator isolated '+standalone,async()=>{
 const h=setup({online:true,create:false,battle:false,standalone});
 try{
  const {$}=h;
  assert.equal($('#new-character').textContent,'Vào Server Thử nghiệm');
  $('#new-character').click();
  assert.equal($('#test-server-dialog').hidden,false);
  assert.equal($('#creator-panel').hidden,true);
  $('#cancel-test-server').click();
  assert.equal(h.window.document.activeElement,$('#new-character'));
  cryptoFor(h);
  $('#new-character').click();
  for(const password of ['bad','test-access']){
   $('#test-server-password').value=password;
   $('#test-server-form').dispatchEvent(new h.window.Event('submit',{cancelable:true}));
   await until(()=>!$('#unlock-test-server').disabled);
   if(password==='bad'){
    assert.ok($('#test-server-error').textContent);
    assert.equal($('#creator-panel').hidden,true);
   }
  }
  assert.equal($('#creator-panel').hidden,false);
  assert.equal($('#test-server-button').hidden,true);
  assert.equal($('#test-creation-level-control').hidden,false);
  choose(h,'Wizard',50);
  assert.equal(profile(h,'Wizard').level,50);
  $('#test-return-normal').click();
  assert.equal($('#game-home').hidden,false);
  assert.equal(h.window.localStorage.getItem(NORMAL),null);
 }finally{h.window.close();}
});
