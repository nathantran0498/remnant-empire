import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
import {setup} from './helpers.mjs';
const id='irrawaThreat';
const fixture=level=>({version:10,name:'Tuần tra',classId:'Wizard',level,inventoryVersion:1,opening:{completed:true},world:{zoneId:'solgaard'}});
const kill=(J,p,level,zone='frontier',type='frontierInfantry')=>J.recordKill(p,zone,type,()=>0,level);

test('Von alone offers the level hunt at Lv10 without main-story requirements; rewards grow every decade',()=>{
 const {J,P}=model();assert.equal(Object.values(J.DEFINITIONS).filter(d=>d.repeatable).length,1);
 for(const level of [9,10,19,20,29,30,32,99,100,105]){
  const p=P.normalizeProgress(fixture(level)),d=J.forNPC(p,'von').find(d=>d.repeatable);
  assert.equal(J.state(p,id).status,level<10?'locked':'available');
  if(level<10){assert.equal(d,undefined);continue;}
  const band=Math.floor(level/10)*10,amount=150+(band/10-1)*50;
  assert.match(d.objective,new RegExp(`Lv${band}–${band+9}`));assert.equal(d.required,10);
  assert.deepEqual(plain(d.rewards),[{type:'xp',amount},{type:'relz',amount}]);
  for(const npc of ['mickey','ivan','elise','arch']){assert.ok(!J.forNPC(p,npc).some(d=>d.repeatable));assert.equal(J.accept(p,id,npc),false);}
 }
});

test('only actual monster levels in the accepted band count, in any world region; claims pay once and reset',()=>{
 const {J,P}=model(),p=P.normalizeProgress(fixture(20));assert.equal(kill(J,p,20),false);assert.ok(J.accept(p,id,'von'));assert.equal(J.accept(p,id,'von'),false);
 for(const level of [null,undefined,19,30,NaN,20.5])assert.equal(kill(J,p,level),false);
 assert.equal(kill(J,p,20,'unknown'),false);assert.equal(kill(J,p,20,'frontier','unknown'),false);
 for(let n=0;n<10;n++){assert.ok(kill(J,p,n%2?29:20,n%2?'lake-tomb':'frontier',n%2?'tombMage':'frontierInfantry'));assert.equal(J.state(p,id).count,n+1);}
 assert.equal(J.state(p,id).status,'ready');assert.equal(kill(J,p,20),false);assert.equal(J.claim(p,id,'mickey'),null);
 assert.deepEqual(plain(J.claim(p,id,'von')),[{type:'xp',amount:200},{type:'relz',amount:200}]);assert.equal(J.claim(p,id,'von'),null);assert.equal(p.quests.tracked.side,null);
 assert.ok(J.accept(p,id,'von'));assert.equal(J.state(p,id).count,0);assert.equal(J.state(p,id).completed,1);
});

test('accepted band and rewards survive level-ups and reloads; the next contract uses the new level',()=>{
 const {J,P}=model();let p=P.normalizeProgress(fixture(29));J.accept(p,id,'von');kill(J,p,20);p.level=32;
 for(let n=0;n<3;n++)p=P.normalizeProgress(plain(p));assert.equal(J.state(p,id).levelBand,20);assert.equal(J.state(p,id).count,1);
 assert.match(J.trackerHTML(p),/Lv20–29/);assert.match(J.journal(p,'side')[0].objective,/Lv20–29/);assert.equal(kill(J,p,30),false);
 for(let n=0;n<9;n++)kill(J,p,29);assert.equal(J.claim(p,id,'von')[0].amount,200);
 assert.match(J.forNPC(p,'von').find(d=>d.repeatable).objective,/Lv30–39/);J.accept(p,id,'von');assert.equal(J.state(p,id).levelBand,30);
});

test('old regional contracts disappear; the legacy Von contract restarts its incompatible kill count once',()=>{
 const {J,P}=model();let p=P.normalizeProgress({...fixture(32),quests:{entries:{irrawaThreat:{status:'ready',count:5,completed:7},taxorrThreat:{status:'active',count:3},bolspockThreat:{status:'ready',count:5},frontierThreat:{status:'active',count:1}},tracked:{side:id}}});
 assert.equal(J.state(p,id).status,'active');assert.equal(J.state(p,id).count,0);assert.equal(J.state(p,id).completed,7);assert.equal(J.state(p,id).levelBand,30);
 for(const old of ['taxorrThreat','bolspockThreat','frontierThreat'])assert.equal(p.quests.entries[old],undefined);
 kill(J,p,30);p=P.normalizeProgress(plain(p));assert.equal(J.state(p,id).count,1);assert.equal(p.quests.tracked.side,id);
});

for(const standalone of [false,true])test(`Von dialog, reward preview, auto-tracking and real combat levels (${standalone?'bundle':'modules'})`,async()=>{
 const h=setup({create:false,battle:false,standalone,saved:fixture(20)});
 try{
  Object.assign(h.rules.CLASSES.Wizard.base,{health:100000,agility:10000,accuracy:100000});h.rules.CLASSES.Wizard.basic={range:100,overWalls:true,damageType:'magic',magic:{min:{base:100000},max:{base:100000}}};
  h.$('#continue-character').click();h.window.RemnantGame.navigate('exploration');const w=h.window.RemnantGame.exploration;w.interact('von');for(let n=0;n<60;n++)w.step(1);
  h.$(`[data-npc-quest="${id}"]`).click();assert.match(h.$('#quest-dialog-content').textContent,/Lv20–29/);assert.equal(h.window.document.querySelectorAll('.quest-reward').length,2);h.$('#quest-accept').click();h.$('#quest-back').click();h.$('#close-world-modal').click();
  assert.match(h.$('#world-quest-tracker').textContent,/Lv20–29.*0 \/ 10/);
  w.enterZone('frontier');const group=w.zone.encounters.find(e=>!e.miniboss&&e.members.every(m=>m.level>=20&&m.level<=29));assert.ok(group);w.interact(group.id);for(let n=0;n<60;n++)w.step(1);h.$('#world-fight').click();await h.ready();
  const targets=[...h.window.document.querySelectorAll('[data-unit]')].map(e=>e.dataset.unit).filter(id=>id!=='hero');for(const target of targets){await h.act('attack',target);if(h.$('#result').hidden){h.$('#end-turn').click();await h.ready();}}
  const p=JSON.parse(h.window.localStorage.getItem('remnant-character-v4'));assert.equal(p.quests.entries[id].count,group.members.length);
 }finally{h.window.close();}
});
