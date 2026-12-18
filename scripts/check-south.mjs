import assert from 'node:assert/strict';
import {model} from './model.mjs';

const {W,Q,N,V,A,R,Art,Bestiary,C,Rockfall,SouthFX:FX}=model();
const id='south-outskirts',state=W.normalize({zoneId:id}),zone=W.getZone(state),city=W.ZONES.tebacia;
const gate=city.portals.find(p=>p.destination===id),back=zone.portals[0];
assert.ok(gate.y>city.height*.95);
assert.equal(W.zoneAccess({level:69},id).allowed,false);
assert.equal(W.zoneAccess({level:70},id).allowed,true);
for(const [map,p,q] of [[city,gate,back],[zone,back,gate]]){
 assert.equal(p.arrivalPortalId,q.id);
 assert.ok(W.walkable(map,p)&&W.pathTo(map,map.spawn,p));
 assert.ok(W.pathTo(map,W.portalArrival(map,p.id),map.spawn));
}
const [npc]=zone.npcs;
assert.equal(npc.service,'Phụ bản');
assert.match(npc.quote,/Lôi Tháp/);
assert.equal(W.dungeonForNPC(npc.id).minLevel,70);
assert.match(Art.html(npc),/actor-south/);
assert.equal(A.chooseForZone(id),'south-court');
assert.equal(zone.encounters.filter(e=>!e.miniboss).length,20);
const boss=W.MINIBOSSES[id];
assert.equal(zone.encounters.length,21);
assert.equal(zone.encounters.find(e=>e.miniboss),boss);
assert.equal(W.encounterLabel(boss).text,'Tử Mẫu Thạch Quái - Lv.75');
assert.deepEqual(Array.from(boss.members,m=>[m.type,m.level]),[['stoneMother',75],['stoneChild',75],['stoneChild',75]]);
assert.equal(boss.reward,boss.members.reduce((xp,m)=>xp+W.enemyXP(m),0));
assert.equal(boss.arenaId,'stone-court');
assert.equal(A.get(boss.arenaId).theme,id);
const crags=A.get(boss.arenaId).obstacles;
assert.equal(crags.length,6);
assert.equal(A.get('south-court').obstacles.length,0);
for(const o of crags)assert.ok(A.blocksPoint(crags,o));
for(const [x,y] of [[4.5,7.5],[10.5,5],[15,8],[15,3.8]])assert.ok(!A.blocksPoint(crags,{x,y},.65));
for(let x=.5;x<20;x+=.25)assert.ok(!A.blocksPoint(crags,{x,y:6},.4));
assert.ok(zone.encounters.every(e=>e===boss||e.arenaId!=='stone-court'));
assert.ok(W.encounterAvailable(state,id,boss,1000));
assert.ok(W.defeatMiniboss(state,id,1000));
const respawning=W.normalize(JSON.parse(JSON.stringify(state)));
assert.ok(!W.encounterAvailable(respawning,id,boss,1000+W.MINIBOSS_RESPAWN_MS-1));
assert.ok(W.encounterAvailable(respawning,id,boss,1000+W.MINIBOSS_RESPAWN_MS));
for(const roll of [0,.5,.99]){
 const drops=Q.materialDrops(boss.members,id,()=>roll);
 assert.equal(drops.find(d=>d.id===W.MOON.residue.id).amount,1+Math.floor(3*roll));
 assert.equal(drops.find(d=>d.id==='void-crystal').amount,2*(1+Math.floor(3*roll)));
 assert.equal(Q.bossRemnant(id,'stoneChild',75),null);
}
assert.ok(Math.hypot(boss.x-npc.x,boss.y-npc.y)>30,"Boss away from Volta and the tower");
for(const p of [...zone.resources,...zone.encounters])if(p!==boss)assert.ok(Math.hypot(boss.x-p.x,boss.y-p.y)>5,"Clear space around the boss");
const targets=[...zone.resources,...zone.npcs,...zone.encounters];
assert.equal(new Set(targets.map(p=>p.id)).size,targets.length);
const start=W.portalArrival(zone,back.id);
for(const p of targets){
 assert.ok(W.walkable(zone,p)&&W.pathTo(zone,start,p)&&W.approach(zone,start,p),p.id);
 for(const q of targets)if(p!==q)assert.ok(Math.hypot(p.x-q.x,p.y-q.y)>2.25,p.id);
}
for(const [x,y] of [[1530,500],[140,366],[440,484],[894,251],[967,428]]){
 assert.ok(!W.walkable(zone,{x:x*96/1672,y:y*54/941}));
}
for(const n of zone.resources){
 assert.equal(W.collect(state,n.id,()=>.99)?.amount,n.id.startsWith('produce-')?2:3);
 assert.equal(W.collect(state,n.id),null);
}
const saved=W.normalize(JSON.parse(JSON.stringify(state)));
assert.equal(saved.materials.moonstone,30);
assert.equal(saved.materials.bloodwood,30);
assert.equal(saved.collected.length,26);
W.regenerate(saved,id);
assert.equal(saved.collected.length,0);
const seen=new Set(),levels=new Set();
for(const e of zone.encounters){
 for(const m of e.members){
  levels.add(m.level);
  const stone=m.type==='stoneMother'||m.type==='stoneChild';
  const material=m.type==='stoneMother'?W.MOON.residue.id:['stormWolf','emberBoar'].includes(m.type)?'beast-hide':'void-crystal';
  for(const roll of [0,.99]){
   const [drop]=Q.materialDrops([m],id,()=>roll);
   assert.equal(drop.id,material);assert.equal(drop.amount,roll?3:1);
  }
  assert.ok(Bestiary.drops({zone,type:m.type},m.level).some(d=>d.id===material));
  assert.equal(Q.materialDrops([m],'east-coast').length,0);
  if(seen.has(m.type))continue;
  seen.add(m.type);
  const stats=W.enemyStats(m);
  assert.equal(Art.identity(stats).sheet,stone?FX.sheetFor(stats):'south');
  assert.match(Art.combatPortrait(stats),/actor-south/);
  assert.equal(N.kit(stats).length,4);
  for(let i=0;i<4;i++){
   const a=C.makeActor(stats,{team:'enemy',x:5,y:5,id:'enemy'});
   const b=C.makeActor(W.enemyStats({type:'westBreaker',level:70}),{team:'hero',x:6,y:5,id:'hero'});
   a.kit=N.kit(a);a.basic=a.kit[0];
   const skill=a.kit[i],ctx={actors:[a,b],random:()=>0,emit:()=>{},castPoint:b};
   assert.ok(R.skillInfo(skill,stats)&&V.describe(skill,stats).style);
   assert.equal(skill.art.atlas,stone?'stone':'south');
   C.startTurn(a,ctx);
   const before=b.hp;
   C.resolveCast(a,skill,i===3?[a]:[b],ctx);
   if(i!==3)assert.ok(b.hp<before,skill.id);
   else assert.ok(Object.keys(a.buffs).length||a.shield>0,skill.id);
  }
 }
}
assert.equal(seen.size,6);
assert.deepEqual([...levels].sort(),[70,71,72,73,74,75,76]);
console.log('South outskirts: both gates, Volta, 26 nodes, 20 packs, one boss with two escorts, 24 skills and drops passed.');

// Per-unit clips, scaled timings and the two forms of the same skill slot.
for(const type of seen){
 const a=C.makeActor(W.enemyStats({type,level:73}),{team:'enemy',x:1,y:2});
 const sheet=FX.sheetFor(a),atlas=FX.atlases[sheet];
 assert.equal(atlas.rects.length,16);
 for(const [x,y,w,h,,anchor] of atlas.rects){
  assert.ok(x>=0&&y>=0&&x+w<=atlas.width&&y+h<=atlas.height);
  assert.equal(y+h,anchor);
 }
 for(const facing of [-1,1]){
  const pose=(time,state,still=false)=>FX.pose(a,time,{state,still,facing});
  a.hit=0;
  assert.equal(pose(20,'hit').frame,12);
  assert.equal(pose(30,'frozen').frame,13);
  assert.equal(pose(180,'down').frame,14);
  assert.equal(pose(400,'down').frame,15);
  assert.equal(pose(0,'walk',true).frame,pose(0,'idle').frame);
  for(const skill of N.kit(a)){
   const def=V.describe(skill,a),release=V.duration(def,'cast'),flight=V.duration(def,'travel');
   assert.equal(def.species,type);
   a.fxCast={skillId:skill.id,start:0,release,flight,duration:release+flight+V.duration(def,'recover')};
   assert.ok(pose(release+.6*flight,'attack').frame<12);
   for(const phase of ['cast','travel','impact',...(skill.leap?['transit']:[])]){
    const event=V.entry(def,a,{x:3,y:4},phase,0,2);
    assert.equal(event.duration*2,V.duration(def,phase));
    if(def.self||def.radius&&!def.range)assert.equal(event.b.x,a.x);
    if(phase==='transit')assert.ok(event.ground&&event.duration===210);
   }
  }
 }
}
function setupEye(){
 const make=(id,type,x)=>C.makeActor(W.enemyStats({type,level:73}),{id,team:id==='eye'?'enemy':'hero',x,y:4});
 const eye=make('eye','riftEye',3),targets=[make('t1','stormWolf',5),make('t2','emberBoar',6)];
 const ctx={actors:[eye,...targets],castPoint:targets[0],random:()=>0,emit:()=>{}};
 eye.kit=N.kit(eye);eye.basic=eye.kit[0];C.startTurn(eye,ctx);
 const cast=(list=targets)=>{
  const skill=eye.kit[2];
  assert.ok(N.usable(eye,skill));N.spend(eye,skill,ctx);
  return C.resolveCast(eye,skill,list,ctx);
 };
 const next=()=>{C.endTurn(eye,ctx);C.startTurn(eye,ctx);};
 return {eye,targets,ctx,cast,next};
}
for(const control of ['stun','silence','none','miss']){
 const {eye,targets,ctx,cast,next}=setupEye();
 const beam=eye.kit[2],slot=beam.id;
 assert.equal(beam.cd,2);assert.equal(beam.range,3.5);
 assert.equal(beam.shape,'line');assert.equal(beam.art.index,0);
 assert.equal(cast().hits,2);
 assert.equal(eye.riftCharges,2);assert.ok(!eye.cooldowns[slot]);
 const sweep=eye.kit[2];
 assert.equal(sweep.id,slot);assert.equal(sweep.angle,Math.PI/6);
 assert.equal(sweep.art.index,1);assert.equal(V.describe(sweep,eye).south,'sweep');
 assert.notEqual(R.skillIconHTML(beam),R.skillIconHTML(sweep));
 assert.ok(!N.usable({...eye,action:true},sweep));
 assert.ok(C.resolveCast(eye,sweep,targets,ctx).blocked);
 assert.ok(C.resolveCast(eye,beam,targets,ctx).blocked);
 if(control==='stun'||control==='silence')eye.statuses[control]={turns:1};
 next();
 assert.equal(eye.kit[2].name,'Tia Hủy Diệt');
 if(control==='stun'||control==='silence'){
  assert.ok(!N.usable(eye,sweep));
 }else{
  assert.equal(N.attackPlan(eye,targets,ctx).skill.name,'Tia Hủy Diệt');
  const pt=(deg,d)=>({x:eye.x+d*Math.cos(deg*Math.PI/180),y:eye.y+d*Math.sin(deg*Math.PI/180)});
  assert.equal(R.affected(sweep,eye,targets[0],[pt(-15,3),pt(15,3),pt(15.1,3),pt(0,3.51)]).length,2);
  const raw=sweep.magic.min.base;
  for(const [i,t] of targets.entries()){
   t.hp=t.maxhp-i*400;
   assert.equal(N.prepareAttack(eye,t,sweep,ctx).magic.min.base,raw+i*40);
  }
  assert.equal(sweep.magic.min.base,raw);
  if(control==='miss')ctx.random=()=>.999999;
  const result=cast();
  assert.equal(result.hits,control==='miss'?0:2);assert.equal(eye.riftCharges,0);
 }
 C.endTurn(eye,ctx);
 assert.equal(eye.riftCharges,0);assert.equal(eye.kit[2].art.index,0);
 assert.ok(C.resolveCast(eye,sweep,targets,ctx).blocked);
 assert.equal(eye.kit[2].name,'Tia Hội Tụ');
 assert.equal(R.cooldownRemaining(eye.cooldowns[slot],eye.turnCount),2);
}
{
 const {eye,ctx,targets,cast,next}=setupEye();
 ctx.random=()=>.999999;
 assert.equal(cast().hits,0);assert.equal(eye.riftCharges,0);
 ctx.random=()=>0;
 for(let i=0;i<2;i++){
  next();next();next();cast([targets[0]]);
  assert.equal(eye.riftCharges,i+1);
  assert.equal(eye.kit[2].art.index,i);
 }
}
console.log('South: 96 poses, timing, two beam icons, charge, control, damage and cooldown passed.');

// Warnings are snapshots of ground positions, never a list of targets.
{
 let seed=97;
 const random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
 const state=Rockfall.create(crags),ctx={actors:()=>[],random};
 for(let n=1;n<=300;n++){
  Rockfall.advance(state,n,ctx);
  assert.equal(state.zones.length,n%3===2?5:0);
  for(const p of state.zones){
   assert.ok(Math.min(p.x,p.y,20-p.x,12-p.y)>=Rockfall.radius-1e-7);
   assert.ok(!A.blocksPoint(crags,p,.55));
   for(const q of state.zones)if(q!==p)assert.ok(Math.hypot(p.x-q.x,p.y-q.y)>2*Rockfall.radius);
  }
 }
}
{
 const state=Rockfall.create(crags),actors=[],ctx={actors:()=>actors,random:()=>0};
 const actor=(id,extra)=>{const a=C.makeActor({health:1000,energy:100,armor:160,speed:5},{id,name:id,team:'hero',...extra});actors.push(a);return a;};
 const player=actor('player',{classId:'Fighter',x:4,y:5}),comp=actor('ally',{companionId:'bruno'}),
  mother=actor('m',{foeType:'stoneMother',team:'enemy'}),child=actor('c',{foeType:'stoneChild',team:'enemy'}),
  dead=actor('dead',{foeType:'stoneChild',team:'enemy',hp:0}),dog=actor('dog',{summonerId:'ally'}),
  immune=actor('protected',{classId:'Fighter'}),miss=actor('resist',{companionId:'robin'});
 Rockfall.advance(state,2,ctx);
 assert.equal(state.zones.length,5);
 const [a,b,c,d,e]=state.zones;
 Object.assign(player,{x:a.x+Rockfall.radius+.01,y:a.y});
 Object.assign(comp,b,{x:b.x+Rockfall.radius});
 Object.assign(child,c);Object.assign(mother,d);Object.assign(dead,e);
 Object.assign(immune,a);immune.buffs.controlImmunity={turns:2};
 Object.assign(dog,e);Object.assign(miss,a);miss.passives.statusResistance=1;
 const impacts=Rockfall.advance(state,3,ctx);
 assert.equal(impacts.length,6);
 assert.equal(player.hp,1000);assert.equal(comp.hp,920);
 assert.ok(comp.statuses.stun);assert.equal(immune.hp,920);assert.equal(dog.hp,920);
 assert.ok(!dog.statuses.stun&&!immune.statuses.stun&&!miss.statuses.stun);
 assert.equal(child.shield,100);assert.equal(mother.shield,100);assert.equal(mother.hp,1000);assert.equal(dead.shield,0);
 Rockfall.advance(state,3,ctx);
 assert.equal(child.shield,100);assert.equal(comp.hp,920);
 C.startTurn(comp,ctx);assert.equal(comp.move,0);assert.ok(!comp.action&&!comp.bonus);
 C.endTurn(comp,ctx);assert.ok(!comp.statuses.stun);
 for(const value of [100,0]){C.startTurn(child,ctx);C.endTurn(child,ctx);assert.equal(child.shield,value);}
 ctx.random=()=>.25;Rockfall.advance(state,5,ctx);Object.assign(player,state.zones[0]);
 Rockfall.advance(state,6,ctx);assert.equal(player.hp,920);assert.ok(!player.statuses.stun);
}
console.log('Stone court: 100 rockfall cycles, terrain, movement, stun, immunity, shield and expiry passed.');
