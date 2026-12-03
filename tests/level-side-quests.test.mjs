import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
import {setup,until} from './helpers.mjs';

const expected=[[12,'anderson'],[13,'von'],[15,'ivan'],[17,'ivan'],[18,'cedric'],[19,'harrington'],[21,'oren'],[23,'elise'],[25,'garrick'],[27,'cedric'],[29,'lukas'],[31,'von'],[33,'mickey'],[34,'anderson'],[36,'mustafa']];
test('all fifteen side stories unlock by level independently of main quests and enforce ordered stages',()=>{
 const {J,P,W,I}=model();
 assert.deepEqual(plain(J.SIDE_STORIES.map(s=>[s.minLevel,s.npcId])),expected);
 for(const story of J.SIDE_STORIES){
  assert.ok(story.stages.length>=1&&story.stages.length<=3);
  const p=P.normalizeProgress({version:10,classId:'Fighter',level:story.minLevel-1,world:{zoneId:'solgaard'}});
  const first=story.id+'-1';
  assert.equal(J.state(p,first).status,'locked');
  p.level++;
  assert.equal(J.state(p,first).status,'available');
  assert.equal(J.accept(p,first,'wrong-npc'),false);
  let xp=0,relz=0;
  for(let n=1;n<=story.stages.length;n++){
   const id=story.id+'-'+n,d=J.DEFINITIONS[id];
   if(n>1)assert.equal(J.state(p,id).status,'locked');
   assert.equal(d.type,'side');
   assert.equal(d.repeatable,false);
   xp+=d.rewards.find(r=>r.type==='xp').amount;
   relz+=d.rewards.find(r=>r.type==='relz').amount;
   assert.ok(Object.values(W.ZONES).some(z=>z.npcs.some(npc=>npc.id===d.npcId)));
   if(d.questItem)assert.doesNotMatch(I.quest(d.questItem.id),/data-item-art-fallback/);
   for(const reward of d.rewards.filter(r=>r.type==='material')){
    assert.equal(W.MATERIALS[reward.id].tier,2);
   }
  }
  assert.ok(xp>0&&xp<=1000);
  assert.ok(relz>0&&relz<=700);
 }
});
test('investigation sites remain reachable across map visits and only accepted objectives count',()=>{
 const {W,J,P}=model();
 for(const zoneId of ['bolspock','frontier','mawles','mawles-cave']){
  for(const seed of [0,1,25,500,9888]){
   const zone=W.generateZone(zoneId,seed);
   for(const point of W.QUEST_POINTS_BY_ZONE[zoneId].filter(p=>p.id.startsWith('side-'))){
    assert.ok(W.walkable(zone,point),point.id);
    assert.ok(W.approach(zone,zone.spawn,point),point.id);
   }
  }
 }
 const p=P.normalizeProgress({version:10,classId:'Fighter',level:40});
 const d=J.DEFINITIONS['von-remembrance-1'];
 assert.equal(J.recordKill(p,d.zoneId,d.eligible[0],()=>0),false);
 assert.ok(J.accept(p,d.id,d.npcId));
 assert.equal(J.recordKill(p,'frontier',d.eligible[0],()=>0),false);
 assert.equal(J.recordKill(p,d.zoneId,d.eligible[0],()=>.65),false);
 assert.ok(J.recordKill(p,d.zoneId,d.eligible[0],()=>.64));
 assert.equal(J.state(P.normalizeProgress(plain(p)),d.id).count,1);
});

for(const standalone of [false,true])test(`all 27 stages complete once through NPC dialogue, persist and award medicine and materials (${standalone?'offline':'web'})`,async()=>{
 const h=setup({create:false,battle:false,standalone,saved:{version:10,inventoryVersion:1,name:'Tuần tra',classId:'Fighter',level:40,relz:100,opening:{completed:true,index:4},world:{zoneId:'solgaard'}}});
 try{
  h.$('#continue-character').click();
  const G=h.window.RemnantGame,J=h.window.RemnantQuests,W=h.window.RemnantWorld,w=G.exploration;
  const saved=()=>JSON.parse(h.window.localStorage.getItem('remnant-character-v4'));
  const totalXP=p=>p.xp+Array.from({length:p.level-1},(_,n)=>h.rules.xpRequired(n+1)).reduce((a,b)=>a+b,0);
  const start=saved(),expectedRewards={};
  let xp=0,relz=0;
  function open(d,npc){
   G.navigate('exploration');
   const zone=Object.values(W.ZONES).find(z=>z.npcs.some(n=>n.id===npc));
   if(w.currentZone!==zone.id)w.enterZone(zone.id);
   w.interact(npc);
   for(let n=0;n<100&&h.$('#world-modal').hidden;n++)w.step(5);
   const button=h.$(`[data-npc-quest="${d.id}"]`);
   assert.ok(button,d.id+' '+npc);
   button.click();
  }
  for(const story of J.SIDE_STORIES)for(let n=1;n<=story.stages.length;n++){
   const d=J.DEFINITIONS[story.id+'-'+n],returnNPC=d.turnInNpcId||d.npcId;
   open(d,d.npcId);
   assert.ok(h.$('#quest-accept'));
   h.$('#quest-accept').click();
   h.$('#close-quest-dialog').click();
   if(d.kind==='interact'){
    if(w.currentZone!==d.zoneId)w.enterZone(d.zoneId);
    const points=J.worldPoints(saved(),d.zoneId).filter(p=>p.questId===d.id);
    assert.equal(points.length,d.required);
    for(const point of points){
     w.interact(point.id);
     for(let i=0;i<100&&h.$('#world-modal').hidden;i++)w.step(5);
     assert.ok(h.$('#world-quest-interact'),point.id);
     h.$('#world-quest-interact').click();
    }
   }else if(d.kind!=='talk'){
    const p=saved();
    if(d.kind==='cull')for(const o of d.objectives)for(let i=0;i<o.required;i++)J.recordKill(p,d.zoneId,o.target,()=>0);
    if(d.kind==='drop')for(let i=0;i<d.required;i++)J.recordKill(p,d.zoneId,d.eligible[0],()=>0);
    // Load the changed save through the current import flow; resuming the home screen keeps its in-memory character.
    h.$('#game-home-button').click();
    Object.defineProperty(h.$('#save-file'),'files',{configurable:true,value:[{size:0,text:async()=>JSON.stringify(p)}]});
    h.$('#save-file').dispatchEvent(new h.window.Event('change',{bubbles:true}));
    await until(()=>!h.$('#import-save').disabled);
    h.$('#continue-character').click();
   }
   open(d,returnNPC);
   assert.ok(h.$('#quest-claim'),d.id);
   assert.doesNotMatch(h.$('#quest-dialog-content').textContent,/undefined/);
   h.$('#quest-claim').click();
   assert.equal(saved().quests.entries[d.id].status,'completed',d.id);
   assert.equal(h.$('#quest-claim'),null);
   for(const r of d.rewards){
    if(r.type==='xp')xp+=r.amount;
    else if(r.type==='relz')relz+=r.amount;
    else expectedRewards[r.type+':'+r.id]=(expectedRewards[r.type+':'+r.id]||0)+r.amount;
   }
   h.$('#close-quest-dialog').click();
  }
  const after=saved();
  assert.equal(totalXP(after)-totalXP(start),xp);
  assert.equal(after.relz-start.relz,relz);
  for(const [key,count]of Object.entries(expectedRewards)){
   const [type,id]=key.split(':');
   assert.equal(type==='material'?after.world.materials[id]:after.consumables[id],count);
  }
  G.navigate('inventory');
  for(const id of ['wood','stone','hide','gem'])assert.ok(h.$(`[data-bag-item="material:industrial-${id}-2"]`));
  assert.ok(J.SIDE_STORIES.every(story=>J.state(after,story.id+'-1').status==='completed'));
 }finally{h.window.close();}
});
