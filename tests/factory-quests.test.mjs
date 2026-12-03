import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
import {setup,until} from './helpers.mjs';
const previous=(J,number)=>Object.fromEntries(Object.values(J.CHAINS).filter(c=>c.number<number).flatMap(c=>c.ids.map(id=>{const d=J.DEFINITIONS[id];return [id,{status:'completed',completed:1,count:d.required,progress:Object.fromEntries((d.objectives||[]).map(o=>[o.point||o.target||o.material,o.required]))}]})));
const fixture=(J,number,level)=>({version:10,inventoryVersion:1,name:'Điều tra viên',classId:'Wizard',level,xp:0,relz:100,opening:{completed:true},quests:{entries:previous(J,number)},world:{zoneId:'solgaard'}});
test('two ordered twelve-stage chains gate by level and previous storyline, with exact XP-to-level budgets and relevant targets',()=>{
 const {J,P,R,W,I}=model();
 for(const [key,number,start,end,total,zoneId]of [['factoryInvestigation',10,45,48,16500,'abandoned-factory'],['factoryDeepSignal',11,52,54,13985,'abandoned-factory-depths']]){
  const c=J.CHAINS[key],ds=c.ids.map(id=>J.DEFINITIONS[id]);assert.equal(c.number,number);assert.equal(c.minLevel,start);assert.equal(ds.length,12);assert.equal(ds.reduce((sum,d)=>sum+d.rewards.find(r=>r.type==='xp').amount,0),total);assert.equal(Array.from({length:end-start},(_,i)=>R.xpRequired(start+i)).reduce((a,b)=>a+b,0),total);
  const p=P.normalizeProgress(fixture(J,number,start-1));assert.equal(J.state(p,c.ids[0]).status,'locked');assert.ok(J.trackerHTML(p).includes(`Sau khi đạt cấp ${start}`));p.level=start;assert.equal(J.state(p,c.ids[0]).status,'available');assert.equal(J.accept(p,c.ids[1],ds[1].npcId),false);
  assert.equal(J.state(P.normalizeProgress({version:10,classId:'Wizard',level:105}),c.ids[0]).status,'locked');
  for(const [i,d]of ds.entries()){assert.equal(d.type,'main');assert.equal(d.stage,i+1);assert.equal(d.repeatable,false);if(i)assert.equal(d.previous,ds[i-1].id);const npcZone=Object.values(W.ZONES).find(z=>z.npcs.some(n=>n.id===d.npcId));assert.ok(npcZone);assert.ok(start>=(npcZone.minLevel||1));assert.ok(start>=(W.ZONES[d.zoneId].minLevel||1));assert.notEqual(d.zoneId,'abandoned-factory-control');
   for(const type of d.eligible||d.objectives?.filter(o=>o.target).map(o=>o.target)||[])assert.ok(W.ZONES[zoneId].encounters.some(e=>e.members.some(m=>m.type===type)),type);
   if(d.kind==='drop'){assert.equal(d.dropChance,.65);assert.doesNotMatch(I.quest(d.questItem.id),/data-item-art-fallback/);}
  }
 }
 assert.equal(J.DEFINITIONS[J.FACTORY_CHAIN[0]].previous,J.VEYRATH_CHAIN.at(-1));assert.equal(J.DEFINITIONS[J.FACTORY_DEPTHS_CHAIN[0]].previous,J.FACTORY_CHAIN.at(-1));
});
test('factory investigations use painted landmarks with clear approaches and reserve encounter spacing on every visit',()=>{
 const {J,W,P}=model();for(const id of ['abandoned-factory','abandoned-factory-depths'])for(const seed of [0,1,45,52,999]){const z=W.generateZone(id,seed);assert.deepEqual(plain(z.resources),[]);for(const p of W.QUEST_POINTS_BY_ZONE[id]){assert.equal(p.landmark,true);assert.ok(W.walkable(z,p),p.id);assert.ok(W.pathTo(z,z.spawn,p),p.id);for(const e of z.encounters)assert.ok(Math.hypot(e.x-p.x,e.y-p.y)>=1.79,p.id);}}
 const p=P.normalizeProgress(fixture(J,10,45));assert.equal(J.recordKill(p,'abandoned-factory','hydraulicMachine',()=>0),false);assert.equal(J.recordInteract(p,'abandoned-factory','factory-entry-ledger'),false);
});
for(const standalone of [false,true])test(`all 24 stages work through actual NPC dialogs, investigation markers, save import and exact final levels (${standalone?'packaged':'modules'})`,async()=>{
 const m=model(),h=setup({create:false,battle:false,standalone,saved:fixture(m.J,10,45)});try{
  h.$('#continue-character').click();const G=h.window.RemnantGame,J=h.window.RemnantQuests,W=h.window.RemnantWorld,w=G.exploration,saved=()=>JSON.parse(h.window.localStorage.getItem('remnant-character-v4'));
  async function load(p){h.$('#game-home-button').click();Object.defineProperty(h.$('#save-file'),'files',{configurable:true,value:[{size:0,text:async()=>JSON.stringify(p)}]});h.$('#save-file').dispatchEvent(new h.window.Event('change',{bubbles:true}));await until(()=>!h.$('#import-save').disabled);assert.doesNotMatch(h.$('#save-message').textContent,/không hợp lệ|Không thể/);h.$('#continue-character').click();}
  function open(d,npc){G.navigate('exploration');const zone=Object.values(W.ZONES).find(z=>z.npcs.some(n=>n.id===npc));if(w.currentZone!==zone.id)w.enterZone(zone.id);w.interact(npc);for(let i=0;i<100&&h.$('#world-modal').hidden;i++)w.step(5);const button=h.$(`[data-npc-quest="${d.id}"]`);assert.ok(button,d.id+' '+npc);button.click();}
  for(const [ids,start,end,total,money]of [[J.FACTORY_CHAIN,45,48,16500,11000],[J.FACTORY_DEPTHS_CHAIN,52,54,13985,9850]]){
   if(start===52){assert.match(J.trackerHTML(saved()),/Sau khi đạt cấp 52, đến gặp Tướng Quân Cedric tại Thành Solgaard/);assert.equal(J.state(saved(),ids[0]).status,'locked');const p=saved();p.level=52;p.xp=0;await load(p);}
   const relz=saved().relz;
   for(const id of ids){const d=J.DEFINITIONS[id],returnId=d.turnInNpcId||d.npcId;open(d,d.npcId);assert.ok(h.$('#quest-accept'),id);h.$('#quest-accept').click();assert.equal(saved().quests.tracked.main,id);h.$('#close-quest-dialog').click();
    if(d.kind==='interact'){if(w.currentZone!==d.zoneId)w.enterZone(d.zoneId);const points=J.worldPoints(saved(),d.zoneId).filter(p=>p.questId===id);assert.equal(points.length,d.required);for(const point of points){w.interact(point.id);for(let i=0;i<100&&h.$('#world-modal').hidden;i++)w.step(5);assert.ok(h.$('#world-quest-interact'),point.id);h.$('#world-quest-interact').click();}}
    else if(d.kind!=='talk'){const p=saved();if(d.kind==='cull')for(const o of d.objectives)for(let i=0;i<o.required;i++)J.recordKill(p,d.zoneId,o.target,()=>0);else{assert.equal(J.recordKill(p,'irrowa',d.eligible[0],()=>0),false);for(let i=0;i<d.required;i++)J.recordKill(p,d.zoneId,d.eligible[0],()=>0);assert.ok(J.questItems(p).some(i=>i.id===d.questItem.id&&i.amount===d.required));}await load(p);}
    open(d,returnId);assert.ok(h.$('#quest-claim'),id);assert.doesNotMatch(h.$('#quest-dialog-content').textContent,/undefined/);h.$('#quest-claim').click();assert.equal(saved().quests.entries[id].status,'completed');assert.equal(h.$('#quest-claim'),null);h.$('#close-quest-dialog').click();
   }
   assert.equal(saved().level,end);assert.equal(saved().xp,0);assert.equal(saved().relz-relz,money);assert.ok(ids.every(id=>J.state(saved(),id).status==='completed'));assert.equal(J.questItems(saved()).length,0);
  }
 }finally{h.window.close();}
});
