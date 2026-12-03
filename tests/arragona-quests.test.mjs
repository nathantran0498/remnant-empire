import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
import {setup,until} from './helpers.mjs';

const priorProgress=J=>Object.fromEntries(Object.values(J.CHAINS).filter(c=>c.number<8).flatMap(c=>c.ids.map(id=>{
 const d=J.DEFINITIONS[id];
 return [id,{status:'completed',completed:1,count:d.required,progress:Object.fromEntries((d.objectives||[]).map(o=>[o.point||o.target||o.material,o.required]))}];
})));
const fixture=(J,level=39)=>({version:10,inventoryVersion:1,name:'Arragona',classId:'Fighter',level,
 opening:{completed:true,index:4},quests:{entries:priorProgress(J)},world:{zoneId:'solgaard'},relz:100});
const sideIds=['kit-dog-collar','hannah-night-spores','regan-safe-pasture'];

test('chain eight and the village side quests unlock at their stated levels with exact reward totals',()=>{
 const {J,P,W}=model();
 const p=P.normalizeProgress(fixture(J,34));
 assert.equal(J.state(p,J.ARRAGONA_CHAIN[0]).status,'locked');
 p.level=35;
 assert.equal(J.state(p,J.ARRAGONA_CHAIN[0]).status,'available');
 const missing=P.normalizeProgress({version:10,classId:'Fighter',level:65});
 assert.equal(J.state(missing,J.ARRAGONA_CHAIN[0]).status,'locked');
 const chain=J.ARRAGONA_CHAIN.map(id=>J.DEFINITIONS[id]);
 assert.equal(chain.length,10);
 assert.equal(chain.reduce((sum,d)=>sum+d.rewards.find(r=>r.type==='xp').amount,0),11000);
 assert.equal(chain.reduce((sum,d)=>sum+d.rewards.find(r=>r.type==='relz').amount,0),7700);
 for(const [index,id] of sideIds.entries()){
  const d=J.DEFINITIONS[id],q=P.normalizeProgress({version:10,classId:'Fighter',level:36+index});
  assert.equal(J.state(q,id).status,'locked');
  q.level++;
  assert.equal(J.state(q,id).status,'available');
  assert.deepEqual(plain(d.rewards),[{type:'xp',amount:[800,1000,1200][index]},{type:'relz',amount:index===0?2100:2450}]);
 }
 for(const d of [...chain,...sideIds.map(id=>J.DEFINITIONS[id])]){
  assert.ok(Object.values(W.ZONES).some(z=>z.npcs.some(n=>n.id===d.npcId)));
  if(d.questItem)assert.doesNotMatch(model().I.quest(d.questItem.id),/data-item-art-fallback/);
 }
});

test('village, cave and valley objectives are reachable and only accepted quests count the proper zone',()=>{
 const {J,P,W}=model();
 for(const zoneId of ['arragona','mawles-cave','mawles-cave-depths','beast-vale']){
  for(const seed of [0,1,25,975,20261204]){
   const zone=W.generateZone(zoneId,seed);
   for(const point of W.QUEST_POINTS_BY_ZONE[zoneId]){
    assert.ok(W.walkable(zone,point),zoneId+' '+point.id);
    assert.ok(W.approach(zone,zone.spawn,point),zoneId+' '+point.id);
   }
  }
 }
 const p=P.normalizeProgress(fixture(J));
 assert.equal(J.recordInteract(p,'beast-vale','kit-torn-lead'),false);
 assert.ok(J.accept(p,sideIds[0],'kit'));
 assert.equal(p.quests.tracked.side,sideIds[0]);
 assert.equal(J.recordInteract(p,'mawles-cave','kit-torn-lead'),false);
 assert.ok(J.recordInteract(p,'beast-vale','kit-torn-lead'));
 assert.equal(J.recordInteract(p,'beast-vale','kit-torn-lead'),false);
 assert.equal(J.state(p,sideIds[0]).count,1);
 const loaded=P.normalizeProgress(plain(p));
 assert.equal(J.state(loaded,sideIds[0]).count,1);
 assert.equal(J.worldPoints(loaded,'beast-vale').length,2);
 assert.equal(J.claim(loaded,sideIds[0],'kit'),null);
 assert.ok(J.accept(loaded,sideIds[1],'hannah'));
 assert.equal(J.recordKill(loaded,'beast-vale','venomSpider',()=>0),false);
 assert.equal(J.recordKill(loaded,'mawles-cave-depths','venomSpider',()=>.66),false);
 assert.ok(J.recordKill(loaded,'mawles-cave-depths','venomSpider',()=>.64));
 assert.equal(J.questItems(loaded).find(i=>i.id==='hannah-spore-pouch').amount,1);
});

for(const standalone of [false,true])test(`complete all ten handoffs and all three side quests with persisted rewards (${standalone?'offline':'web'})`,async()=>{
 const {J}=model(),h=setup({create:false,battle:false,standalone,saved:fixture(J)});
 try{
  h.$('#continue-character').click();
  const Q=h.window.RemnantQuests,W=h.window.RemnantWorld,w=h.window.RemnantGame.exploration;
  const saved=()=>JSON.parse(h.window.localStorage.getItem('remnant-character-v4'));
  const absolute=p=>p.xp+Array.from({length:p.level-1},(_,i)=>h.rules.xpRequired(i+1)).reduce((a,b)=>a+b,0);
  const start=saved();
  function openQuest(d,npc){
   const zone=Object.values(W.ZONES).find(z=>z.npcs.some(n=>n.id===npc));
   h.window.RemnantGame.navigate('exploration');
   if(w.currentZone!==zone.id)w.enterZone(zone.id);
   w.interact(npc);
   for(let i=0;i<100&&h.$('#world-modal').hidden;i++)w.step(5);
   assert.equal(h.$('#world-modal').hidden,false,npc);
   const button=h.$(`[data-npc-quest="${d.id}"]`);
   assert.ok(button,d.id+' '+npc);
   button.click();
  }
  for(const id of [...Q.ARRAGONA_CHAIN,...sideIds]){
   const d=Q.DEFINITIONS[id],returnNpc=d.turnInNpcId||d.npcId;
   openQuest(d,d.npcId);
   h.$('#quest-accept').click();
   h.$('#close-quest-dialog').click();
   if(d.kind==='interact'){
    if(w.currentZone!==d.zoneId)w.enterZone(d.zoneId);
    const points=Q.worldPoints(saved(),d.zoneId).filter(p=>p.questId===id);
    assert.equal(points.length,d.required);
    h.$('#world-mini-button').click();
    assert.equal(h.window.document.querySelectorAll('[data-mini-point]').length,points.length);
    h.$('#close-minimap').click();
    for(const point of points){
     w.interact(point.id);
     for(let i=0;i<120&&h.$('#world-modal').hidden;i++)w.step(5);
     assert.ok(h.$('#world-quest-interact'),point.id);
     h.$('#world-quest-interact').click();
    }
   }else if(d.kind!=='talk'){
    const profile=saved();
    if(d.kind==='cull')for(const o of d.objectives)for(let n=0;n<o.required;n++)Q.recordKill(profile,d.zoneId,o.target,()=>0);
    else for(let n=0;n<d.required;n++)Q.recordKill(profile,d.zoneId,d.eligible[0],()=>0);
    // Import through the real saved-game flow; the home resume button preserves the current in-memory character.
    h.$('#game-home-button').click();
    Object.defineProperty(h.$('#save-file'),'files',{configurable:true,value:[{size:0,text:async()=>JSON.stringify(profile)}]});
    h.$('#save-file').dispatchEvent(new h.window.Event('change',{bubbles:true}));
    await until(()=>!h.$('#import-save').disabled);
    h.$('#continue-character').click();
   }
   openQuest(d,returnNpc);
   assert.ok(h.$('#quest-claim'),id);
   h.$('#quest-claim').click();
   assert.equal(saved().quests.entries[id].status,'completed',id);
   assert.equal(h.$('#quest-claim'),null);
   h.$('#close-quest-dialog').click();
  }
  assert.equal(absolute(saved())-absolute(start),14000);
  assert.equal(saved().relz-start.relz,14700);
  assert.equal(Q.questItems(saved()).length,0);
 }finally{h.window.close();}
});
