import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
const {W,J,R}=model(),chain=J.CHAINS.southEcho;
const main=chain.ids.map(id=>J.DEFINITIONS[id]);
const side=Object.values(J.DEFINITIONS).filter(d=>d.type==='side'&&d.id.startsWith('south-'));
const zones=new Map(['tebacia','south-outskirts'].map(id=>[id,W.generateZone(id,175)]));
const player={classId:'Fighter',level:69,xp:0};
assert.equal(main.length,12);
assert.equal(main[0].previous,J.CHAINS.tebaciaSeal.ids.at(-1));
assert.equal(J.state({...player,level:70},main[0].id).status,'locked');
player.quests={entries:Object.fromEntries(Object.values(J.CHAINS).filter(c=>c.number<14)
 .flatMap(c=>c.ids.map(id=>[id,{status:'completed'}])))};
assert.equal(J.state(player,main[0].id).status,'locked');
assert.match(J.trackerHTML(player),/70.*Nathan/);
player.level=70;
let xp=0,combat=0,anchors=0,puzzles=0;
function play(p,d){
 const {id,npcId,turnInNpcId,zoneId}=d,zone=zones.get(zoneId);
 assert.ok(d.npcName&&d.turnInNpcName&&d.intro&&d.readyText,id);
 assert.ok(J.forNPC(p,npcId).some(q=>q.id===id),id);
 assert.ok(J.accept(p,id,npcId),id);
 assert.equal(J.claim(p,id,turnInNpcId),null);
 if(d.kind==='talk')assert.ok(J.recordTalk(p,turnInNpcId));
 else if(d.kind==='interact'){
  const visible=()=>J.worldPoints(p,zoneId).filter(point=>point.questId===id);
  if(d.ordered){
   assert.equal(visible().length,1);
   assert.ok(!J.recordInteract(p,zoneId,d.objectives[1].point));
  }
  for(const o of d.objectives){
   const pt=visible().find(e=>e.id===o.point);
   assert.ok(pt&&W.walkable(zone,pt)&&W.pathTo(zone,zone.spawn,pt),o.point);
   if(pt.puzzle){
    assert.ok(!J.recordInteract(p,zoneId,pt.id));
    assert.ok(!J.recordInteract(p,zoneId,pt.id,pt.puzzle.answer.map(n=>n+1)));
    assert.ok(pt.puzzle.answer.every(n=>pt.puzzle.choices[n]));
    puzzles++;
   }
   assert.ok(J.recordInteract(p,zoneId,pt.id,pt.puzzle?.answer));
   p.quests=plain(p.quests);J.normalize(p);
   assert.ok(!J.recordInteract(p,zoneId,pt.id,pt.puzzle?.answer));
   assert.ok(!visible().some(point=>point.id===pt.id));
   anchors++;
  }
 }else{
  assert.equal(d.kind,'cull');
  for(const o of d.objectives){
   assert.ok(!J.recordKill(p,'tebacia',o.target));
   for(const pack of zone.encounters.filter(e=>e.members.some(m=>m.type===o.target))){
    if(p.quests.entries[id].progress[o.target]===o.required)break;
    if(d.type==='main'){assert.ok(!pack.miniboss);combat+=pack.reward;}
    for(const m of pack.members)J.recordKill(p,zoneId,m.type);
   }
  }
 }
 assert.equal(J.state(p,id).status,'ready',id);
 assert.ok(!J.claim(p,id,'wrong-npc'));
 const rewards=J.claim(p,id,turnInNpcId);
 assert.ok(rewards.some(r=>r.type==='relz'&&r.amount>0));
 assert.equal(J.claim(p,id,turnInNpcId),null);
 if(d.type==='main')xp+=rewards.find(r=>r.type==='xp').amount;
}
for(const [i,d] of main.entries()){
 assert.equal(d.stage,i+1);
 if(i)assert.equal(d.npcId,main[i-1].turnInNpcId);
 if(main[i+1])assert.equal(J.state(player,main[i+1].id).status,'locked');
 play(player,d);
}
player.xp=xp+combat;
while(player.xp>=R.xpRequired(player.level))player.xp-=R.xpRequired(player.level++);
assert.equal(player.level,73);
assert.ok(player.xp/R.xpRequired(73)<.1);
assert.deepEqual(side.map(d=>d.minLevel),[70,71,72,73,74,75]);
const helper={classId:'Fighter'};
for(const d of side){
 helper.level=d.minLevel-1;
 assert.equal(J.state(helper,d.id).status,'locked');
 helper.level++;
 if(d.previous)assert.equal(J.state({level:75},d.id).status,'locked');
 play(helper,d);
}
console.log('South · 12 main, 6 side, '+anchors+' landmarks, '+puzzles+' puzzles · '+xp+' quest + '+combat+' combat XP · Lv73 '+player.xp+'/'+R.xpRequired(73));
