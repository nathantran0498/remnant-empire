import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';

const {W,J,R}=model(),chapter=J.CHAINS.tebaciaSeal,quests=J.DEFINITIONS;
const main=chapter.ids.map(id=>quests[id]);
const sides=Object.values(quests).filter(d=>d.type==='side'&&d.zoneId==='tebacia'&&d.id.startsWith('teb-'));
const zones=new Map(['tebacia','east-coast'].map(id=>[id,W.generateZone(id,175)]));
const profile=level=>({classId:'Fighter',level,xp:0});
const player=profile(65);
assert.equal(chapter.minLevel,65);
assert.equal(main.length,14);
assert.equal(main[0].name,'Hành quân về Vương Thành');
assert.equal(main[0].previous,J.CHAINS.westConvoy.ids.at(-1));
assert.equal(J.state(player,main[0].id).status,'locked');
// A save from the previous release has no entries for this chapter.
player.quests={entries:Object.fromEntries(Object.values(J.CHAINS).filter(c=>c.number<13)
 .flatMap(c=>c.ids.map(id=>[id,{status:'completed'}])))};
player.level=64;
assert.equal(J.state(player,main[0].id).status,'locked');
assert.match(J.trackerHTML(player),/65.*Cedric/);
player.level=65;
let earned=0,combat=0,anchors=0;
function play(p,d){
 const {id,npcId,turnInNpcId,zoneId}=d,zone=zones.get(zoneId);
 assert.ok(d.npcName&&d.turnInNpcName&&d.intro&&d.readyText,id);
 assert.equal(J.state(p,id).status,'available',id);
 assert.ok(J.forNPC(p,npcId).some(q=>q.id===id),id);
 assert.ok(J.accept(p,id,npcId),id);
 assert.equal(J.claim(p,id,turnInNpcId),null);
 let battleXP=0;
 if(d.kind==='talk'){
  assert.ok(zone.npcs.some(n=>n.id===turnInNpcId));
  assert.ok(J.recordTalk(p,turnInNpcId));
 }else if(d.kind==='interact'){
  const points=()=>J.worldPoints(p,zoneId).filter(point=>point.questId===id);
  assert.equal(points().length,d.required);
  for(const point of points()){
   assert.ok(W.walkable(zone,point)&&W.pathTo(zone,zone.spawn,point),point.id);
   assert.ok(J.recordInteract(p,zoneId,point.id));
   p.quests=plain(p.quests);
   J.normalize(p);
   assert.ok(!J.recordInteract(p,zoneId,point.id));
   assert.ok(!points().some(active=>active.id===point.id));
   anchors++;
  }
 }else{
  assert.equal(d.kind,'cull');
  assert.ok(!J.recordKill(p,'tebacia',d.objectives[0].target));
  for(const o of d.objectives){
   const packs=zone.encounters.filter(e=>!e.miniboss&&e.members.every(m=>m.type===o.target));
   for(const pack of packs){
    if(p.quests.entries[id].progress[o.target]===o.required)break;
    for(const m of pack.members)J.recordKill(p,zoneId,m.type);
    battleXP+=pack.reward;
   }
  }
 }
 assert.equal(J.state(p,id).status,'ready',id);
 assert.equal(J.claim(p,id,'not-the-recipient'),null);
 const rewards=J.claim(p,id,turnInNpcId);
 assert.ok(rewards&&rewards.some(r=>r.type==='relz'&&r.amount>0));
 assert.equal(J.claim(p,id,turnInNpcId),null);
 const xp=rewards.find(r=>r.type==='xp').amount;
 if(d.type==='main'){
  earned+=xp;combat+=battleXP;p.xp+=xp+battleXP;
  while(p.xp>=R.xpRequired(p.level))p.xp-=R.xpRequired(p.level++);
 }
}
for(const [i,d] of main.entries()){
 assert.equal(d.stage,i+1);
 if(i)assert.equal(d.npcId,main[i-1].turnInNpcId);
 if(main[i+1])assert.equal(J.state(player,main[i+1].id).status,'locked');
 play(player,d);
}
assert.equal(player.level,67);
assert.ok(Math.abs(player.xp/R.xpRequired(67)-2/3)<.005);
assert.deepEqual(sides.map(d=>d.minLevel),[65,66,67,68,69]);
for(const d of sides){
 assert.equal(J.state(profile(d.minLevel-1),d.id).status,'locked');
 play(profile(d.minLevel),d);
}
console.log('Tebacia · 14 main, 5 side, '+anchors+' landmarks · '+earned+' quest + '+combat+' combat XP · Lv67 '+player.xp+'/'+R.xpRequired(67));
