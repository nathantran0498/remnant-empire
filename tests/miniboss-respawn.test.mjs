import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
import {setup,until} from './helpers.mjs';
const points={irrowa:[53.4,29.8],taxorr:[58.9,5],bolspock:[57.1,13.4],frontier:[81,34.9]},start=1800000000000;
const respawnPoints={...points,'beast-vale':[42,13.4]};
const fallenMarker=(h,id)=>h.$(`[data-world-fallen-miniboss="${id}"]`);
const save=h=>JSON.parse(h.window.localStorage.getItem('remnant-character-v4'));
const fixture=(zoneId='irrowa')=>({version:10,inventoryVersion:1,name:'Astra',classId:'Wizard',level:35,ranks:{},opening:{completed:true,index:4},world:{zoneId,seeds:{irrowa:1,taxorr:1,bolspock:1,frontier:1}}});
test('all maps always have exactly one fixed miniboss with two escorts and an unobstructed approach across generated visits',()=>{
 const {W}=model();for(const [id,point]of Object.entries(points))for(const seed of [0,1,2,3,17,73,100,1234,4294967295]){const z=W.generateZone(id,seed),bosses=z.encounters.filter(e=>e.miniboss);assert.equal(bosses.length,1,id+' '+seed);const b=bosses[0];assert.deepEqual([b.x,b.y],point);assert.equal(b.members.length,3);assert.ok(W.walkable(z,b));assert.ok(W.approach(z,z.spawn,b),id+' '+seed);assert.equal(z.encounters.length,W.ENCOUNTER_COUNTS[id]);for(const e of [...z.encounters.filter(e=>e!==b),...z.resources])assert.ok(Math.hypot(e.x-b.x,e.y-b.y)>2,id+' crowded spawn');}
});
test('absolute ten-minute deadlines survive regeneration, normalization and elapsed offline time independently per map',()=>{
 const {W,P}=model();let state=W.normalize(fixture().world);assert.equal(W.MINIBOSS_RESPAWN_MS,600000);for(const [i,id]of Object.keys(points).entries()){const at=start+i*1000;assert.ok(W.defeatMiniboss(state,id,at));assert.equal(state.minibossRespawnAt[id],at+600000);assert.equal(W.defeatMiniboss(state,id,at+1),false);assert.equal(W.encounterAvailable(state,id,W.MINIBOSSES[id],at+599999),false);assert.equal(W.encounterAvailable(state,id,W.MINIBOSSES[id],at+600000),true);}
 const deadlines=plain(state.minibossRespawnAt);for(const id of ['solgaard',...Object.keys(points),'solgaard']){W.regenerate(state,id,()=>.25);state.zoneId=id;state=W.normalize(plain(state));assert.deepEqual(plain(state.minibossRespawnAt),deadlines);}const p=P.normalizeProgress({...fixture(),world:plain(state)});assert.deepEqual(plain(p.world.minibossRespawnAt),deadlines);for(const id of Object.keys(points))assert.equal(W.minibossRemaining(p.world,id,start+86400000),0);
 const old=W.normalize({zoneId:'irrowa',defeated:['alpha-5','wolves-1'],materials:{wood:22}});assert.deepEqual(plain(old.defeated),['wolves-1']);assert.equal(old.materials.wood,22);assert.equal(W.encounterAvailable(old,'irrowa',W.MINIBOSS,start),true);
});
for(const standalone of [false,true]){
 test(`fixed crowns and saved cooldowns survive leaving/reloading every map; an open minimap refreshes at the exact respawn boundary (${standalone?'offline':'module'})`,()=>{
  let now=start,progress;
  const h=setup({create:false,battle:false,standalone,saved:fixture()});
  try{
   h.window.Date.now=()=>now;
   h.$('#continue-character').click();
   const w=h.window.RemnantGame.exploration;
   for(const [id,point] of Object.entries(respawnPoints)){
    w.enterZone(id);
    const boss=w.zone.encounters.find(e=>e.miniboss),normal=w.zone.encounters.find(e=>!e.miniboss);
    assert.deepEqual([boss.x,boss.y],point);
    assert.ok(h.$(`[data-world-entity="${boss.id}"] .miniboss-crown svg`));
    h.$('#world-mini-button').click();
    assert.equal(h.window.document.querySelectorAll('.mini-miniboss').length,1);
    assert.equal(w.complete(boss.id),true);
    assert.equal(w.complete(boss.id),false);
    w.step(0);
    assert.equal(h.$(`[data-world-entity="${boss.id}"]`),null);
    const fallen=fallenMarker(h,boss.id);
    assert.equal(fallen?.querySelector('time')?.textContent,'10:00');
    assert.equal(fallen.tagName,'DIV');
    assert.equal(h.window.document.querySelectorAll('.mini-miniboss').length,0);
    assert.equal(save(h).world.minibossRespawnAt[id],start+600000);
    h.$('#close-minimap').click();
    w.interact(boss.id);
    assert.equal(h.$('#world-modal').hidden,true);
    assert.equal(w.complete(normal.id),true);
    assert.equal(w.complete(normal.id),false);
    w.enterZone('solgaard');
    assert.equal(fallenMarker(h,boss.id),null);
    w.enterZone(id);
    assert.equal(h.$(`[data-world-entity="${boss.id}"]`),null);
    assert.ok(h.$(`[data-world-entity="${normal.id}"]`));
    assert.equal(save(h).world.minibossRespawnAt[id],start+600000);
   }
   progress=save(h);
  }finally{h.dom.window.close();}
  now=start+599999;
  const next=setup({create:false,battle:false,standalone,saved:progress});
  try{
   next.window.Date.now=()=>now;
   next.$('#continue-character').click();
   const w=next.window.RemnantGame.exploration;
   for(const id of Object.keys(respawnPoints)){
    w.enterZone(id);
    const boss=next.window.RemnantWorld.MINIBOSSES[id];
    assert.equal(next.$(`[data-world-entity="${boss.id}"]`),null);
    assert.equal(fallenMarker(next,boss.id)?.querySelector('time')?.textContent,'00:01');
   }
   w.enterZone('frontier');
   next.$('#world-mini-button').click();
   assert.equal(next.window.document.querySelectorAll('.mini-miniboss').length,0);
   now=start+600000;
   w.step(0);
   assert.equal(next.window.document.querySelectorAll('.mini-miniboss').length,1);
   assert.ok(next.$('[data-world-entity="great-bear-25"] .miniboss-crown'));
   assert.equal(fallenMarker(next,'great-bear-25'),null);
   next.$('#close-minimap').click();
   assert.equal(w.complete('great-bear-25'),true);
   assert.equal(save(next).world.minibossRespawnAt.frontier,start+1200000);
  }finally{next.dom.window.close();}
 });
 test(`winning starts one deadline, replay cannot bypass it and a later respawn grants fresh rewards (${standalone?'offline':'module'})`,async()=>{
  const h=setup({create:false,battle:false,standalone,saved:fixture()});let now=start;try{h.window.Date.now=()=>now;Object.assign(h.rules.CLASSES.Wizard.base,{health:100000,accuracy:100000,agility:10000});h.rules.CLASSES.Wizard.basic={kind:'area',range:30,radius:30,overWalls:true,damageType:'magic',magic:{min:{base:100000},max:{base:100000}}};h.$('#continue-character').click();const w=h.window.RemnantGame.exploration,boss=w.zone.encounters.find(e=>e.miniboss);h.window.RemnantGame.launchEncounter({...boss,zoneId:'irrowa'});await h.ready();assert.equal(save(h).world.minibossRespawnAt.irrowa,undefined);h.$('#leave-battle').click();assert.equal(save(h).world.minibossRespawnAt.irrowa,undefined);assert.ok(h.$('[data-world-entity="alpha-5"]'));h.window.RemnantGame.launchEncounter({...boss,zoneId:'irrowa'});await h.ready();await h.act('attack','guard');await until(()=>!h.$('#result').hidden);const first=save(h);assert.equal(first.world.minibossRespawnAt.irrowa,start+600000);h.$('#restart').click();assert.equal(h.$('#exploration-view').hidden,false);assert.equal(h.$('[data-world-entity="alpha-5"]'),null);h.window.RemnantGame.launchEncounter({...boss,zoneId:'irrowa'});assert.equal(h.$('#exploration-view').hidden,false);assert.deepEqual(save(h),first);now=start+600000;w.step(0);assert.ok(h.$('[data-world-entity="alpha-5"]'));h.window.RemnantGame.launchEncounter({...boss,zoneId:'irrowa'});await h.ready();await h.act('attack','guard');await until(()=>!h.$('#result').hidden);assert.equal(save(h).world.minibossRespawnAt.irrowa,start+1200000);assert.ok(save(h).relz>first.relz);
  }finally{h.dom.window.close();}
 });
}
test('accepting the frontier boss quest uses the fixed boss and cannot create a second encounter or bypass an existing cooldown',()=>{
 const {J}=model(),p=fixture('frontier'),entries={};outer:for(const c of Object.values(J.CHAINS))for(const id of c.ids){if(id==='frontier-bear')break outer;const d=J.DEFINITIONS[id];entries[id]={status:'completed',completed:1,count:d.required,progress:Object.fromEntries((d.objectives||[]).map(o=>[o.point||o.target||o.material,o.required]))};}p.quests={entries};p.world.minibossRespawnAt={frontier:start+600000};const h=setup({create:false,battle:false,saved:p});try{let now=start;h.window.Date.now=()=>now;h.$('#continue-character').click();const w=h.window.RemnantGame.exploration;w.interact('alaric');for(let i=0;i<65&&h.$('#world-modal').hidden;i++)w.step(1);h.$('[data-npc-quest="frontier-bear"]').click();h.$('#quest-accept').click();h.$('#close-quest-dialog').click();w.step(0);assert.equal(w.zone.encounters.filter(e=>e.miniboss).length,1);assert.equal(w.zone.encounters.find(e=>e.questId).id,'great-bear-25');assert.equal(h.$('[data-world-entity="great-bear-25"]'),null);assert.equal(save(h).world.minibossRespawnAt.frontier,start+600000);w.enterZone('solgaard');w.enterZone('frontier');assert.equal(w.zone.encounters.filter(e=>e.questId).length,1);assert.equal(h.$('[data-world-entity="great-bear-25"]'),null);assert.equal(h.window.RemnantWorld.getZone(w.state).encounters.some(e=>e.questId),false);now=start+600000;w.step(0);assert.ok(h.$('[data-world-entity="great-bear-25"] .miniboss-crown'));assert.deepEqual([w.zone.encounters.find(e=>e.questId).x,w.zone.encounters.find(e=>e.questId).y],points.frontier);
 }finally{h.dom.window.close();}
});
