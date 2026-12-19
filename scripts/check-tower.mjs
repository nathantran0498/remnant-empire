import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
import {runtimeFiles} from './runtime-assets.mjs';
const {Balance,I,Party,V,TowerFX,TowerMotion,MirrorFX,ClassMotion,Art,Tower:t,W,R,N,A,C,K,Q,T,P,CP}=model(),z=W.ZONES[t.id],d=z.dungeon;
assert.equal(d.minLevel,70);
assert.equal(d.entryNpc,'volta');
assert.equal(d.total,4);
assert.equal(Q.materialSellPrice(t.token),0);
assert.equal(I.get('material:'+t.token).file,'material-tower-token.webp');
assert.ok(runtimeFiles().includes('assets/'+I.get('material:'+t.token).file));
assert.deepEqual(plain(t.names),['Tầng 1','Tầng 2','Tầng 3','Tầng 4']);
// The Developer roster is the union of all native lineups, independent of the initial roll.
{
 const expected=new Set(),towerCells=new Set();
 assert.ok(runtimeFiles().includes('assets/skill-tower.webp'));
 for(let seed=0;seed<3;seed++)for(let size=1;size<=5;size++)
  for(const stage of [2,3])for(const type of t.group(seed,stage,size))expected.add('m/'+type);
 const ids=Balance.regions.get(t.id).ids;
 assert.equal(expected.size,8);
 assert.deepEqual([...ids].sort(),[...expected].sort());
 assert.equal(new Set([...ids].map(key=>Balance.actors.get(key).name)).size,ids.size);
 for(const type of t.pool){
  assert.ok(!ids.has('m/'+type));
  assert.ok(Balance.actors.has('m/'+type));
 }
 for(const key of ids){
  const a=Balance.actors.get(key);
  assert.deepEqual([a.min,a.max],[d.minLevel,R.MAX_LEVEL]);
  const stats=Balance.preview(a,75,{'base.health':a.base.health+100});
  assert.equal(stats.health,Balance.preview(a,75,{}).health+100);
  if(key==='m/towerMirror'){
   assert.equal(a.skills.length,0);
   assert.ok(!('innerPower' in a.base));
   continue;
  }
  const kit=N.kit(stats);
  assert.deepEqual(plain(a.skills.map(s=>s.id)),plain(kit.map(s=>s.id)));
  for(const [i,s] of a.skills.entries()){
   const preview=Balance.previewSkill(s,1,stats,{});
   assert.equal(preview.id,s.id);
   const art=kit[i].art;
   assert.equal(art.file,'skill-tower.webp');
   assert.ok(art.index>=0&&art.index<art.cols*art.rows);
   towerCells.add(art.index);
   for(const skill of [kit[i],s.raw(1),preview])
    assert.ok(R.skillIconHTML(skill).includes('data-skill-art="tower-'+art.index+'"'),key+' '+s.id);
  }
 }
 assert.equal(towerCells.size,21);
}
// Every front-view cell must have a usable eye socket. A rear pose has no visible eyes.
for(const classId of Art.CLASS_ROWS)for(const gender of ['male','female']){
 const unit={classId,gender,mirror:true};
 const {model}=ClassMotion.forUnit(unit);
 assert(Art.combatPortrait(unit).includes('#ff2733'));
 assert(!Art.combatPortrait({...unit,mirror:false}).includes('#ff2733'));
 for(const clip of Object.values(model.views.front.clips))for(let frame=0;frame<6;frame++){
  const f={def:clip,m:{frame},baseline:clip.baseline,scale:80/clip.bodyHeight};
  const [x,y]=MirrorFX.anchor(unit,f);
  assert(Number.isFinite(x)&&Number.isFinite(y)&&y<0,clip.sheet);
  assert.equal(MirrorFX.anchor({...unit,fxRear:true},f),null);
 }
}
const heroes=['Fighter','Paladin','Wizard','Ranger','Rogue'].map((c,i)=>T.character(c,'Hero'+i,'male',74,{getItem:()=>null}));
for(const p of heroes){
 const id=P.nodesFor(p.classId).find(node=>node.activation==='active').id;
 p.loadout[0]=id;p.ranks[id]=1;
 p.companionTokens=1;CP.unlock(p,'bruno');CP.setTestLevel(p,'bruno',74);
 CP.normalize(p).activeId='bruno';
}
function spawn(member,j,n){
 const stats=W.enemyStats(member,j,n),u=C.makeActor(stats,{...stats,team:'enemy'});
 u.kit=N.kit(u);
 return u;
}
// The hit roll precedes the independent effect roll, including the bonus gourd.
// Choose draws on both sides of each threshold while keeping the target hittable.
function twinStrike(type,suffix,draw,{root=false,immune=false,hp}={}){
 const foe=spawn({type,level:74},0,2),target=K.actors(heroes[0],'hero')[0];
 const tower={round:1,held:[],enemies:[foe]};
 Object.assign(foe,{towerTwin:true,hp:500,turnCount:1,action:true,bonus:true});
 if(root)target.statuses.root={type:'root',turns:2};
 if(immune)target.buffs.controlImmunity={turns:1};
 if(hp)target.hp=hp;
 const ctx={tower,random:()=>draw,actors:()=>[foe,target]};
 const skill=foe.kit.find(s=>suffix==='attack'?s.id==='attack':s.id.endsWith('-'+suffix));
 N.spend(foe,skill,ctx);
 const result=skill.gourd?t.special(tower,foe,target,skill,ctx):C.resolveCast(foe,skill,[target],ctx);
 if(skill.gourd){
  assert(!foe.bonus&&foe.action&&foe.cooldowns[skill.id]);
  assert.equal(tower.held.length,Number(!!target.trappedUntil));
 }
 return {foe,target,result,skill};
}
for(const [type,key,chance,status] of [
 ['goldHorn','gourd',50],['goldHorn','sword',50],['goldHorn','ray',40,'armorBreak'],
 ['silverHorn','rope',65,'root'],['silverHorn','crescent',40,'slow']
]){
 for(const draw of [chance/100-.001,chance/100,.99999]){
  const {foe,target,result,skill}=twinStrike(type,key,draw);
  const hit=draw<.99,proc=draw*100<chance;
  assert.equal(result.hits,Number(hit));assert.equal(result.hpDamage>0,hit);
  assert.match(R.skillBodyHTML(skill,foe),new RegExp(chance+'%'));
  if(key==='gourd'){
   assert.equal(!!target.trappedUntil,proc);
   if(hit)assert.equal(TowerFX.sound(foe,skill,'impact',result)[0],proc?'towerCork':'towerEdge');
  }else if(key==='sword'){
   assert.equal(foe.vampUntil,proc?3:undefined);
   assert.equal(foe.hp,500+(proc?Math.floor(result.hpDamage*.25):0));
  }else assert.equal(!!target.statuses[status],proc);
  if(key==='rope')assert(!target.statuses.stun);
 }
}
for(const type of ['goldHorn','silverHorn']){
 for(const draw of [.349,.35,.99999]){
  const {target}=twinStrike(type,'attack',draw,{root:true});
  assert.equal(!!target.statuses.stun,draw<.35);
 }
}
for(const opts of [{immune:true},{hp:1}]){
 const {target,result}=twinStrike('goldHorn','gourd',.1,opts);
 assert(result.hpDamage>0&&!target.trappedUntil);
}
// The mirror copies the selected skill ranks and appearance, never gear or procs.
const mirrors={};
for(const id of Object.keys(R.CLASSES)){
 const p=T.character(id,'Player','female',70,{getItem:()=>null});
 const skill=P.nodesFor(id).find(node=>node.activation==='active');
 p.loadout=[null,skill.id,null,null];p.ranks[skill.id]=4;
 const plainMirror=t.mirror(p,0,70);
 const base=P.standardItems().find(v=>v.slot==='weapon'&&v.rarity==='Legendary'&&v.classes.includes(id)&&v.requiredLevel===70);
 const item=P.enhancedItem(base.id+'~enh-1-7');
 p.gearCounts[item.id]=1;p.equipment.weapon=item.id;
 assert(P.equippedItems(p).some(v=>v.id===item.id&&v.special));
 const u=t.mirror(p,0,70),higher=t.mirror(p,0,76);
 mirrors[id]=u;
 assert.deepEqual(plain(u.baseStats),plain(plainMirror.baseStats));
 assert.equal(u.equipmentItems.length,0);
 assert.equal(u.gender,'female');
 assert.equal(u.classId,id);
 assert.equal(u.kit.length,2);
 assert.equal(u.activeSkills[1].id,skill.id);
 assert.equal(u.activeSkills[1].rank,4);
 assert.equal(u.hp,u.baseStats.health);
 assert.equal(u.basic.damageType,u.damageType);
 assert.equal(u.basic.range,u.range);
 assert.equal(u.rank,'boss');
 assert(Art.combatPortrait(u).includes('#ff2733'));
 assert(higher.hp>u.hp&&higher.damage>u.damage&&higher.level===76);
 assert.equal(K.actors(p,'enemy')[0].equipmentItems.length,1);
}
const {Fighter,Paladin,Rogue,Ranger,Warlock,Wizard}=mirrors;
assert(Paladin.hp>Fighter.hp&&Fighter.hp>Rogue.hp);
assert(Paladin.armor>Fighter.armor&&Paladin.innerPower>1);
assert(Rogue.evasion>Ranger.evasion&&Rogue.agility>Ranger.agility);
assert(Ranger.accuracy>Fighter.accuracy);
assert(Warlock.innerPower>Warlock.strength&&Warlock.strength>1);
assert(Wizard.innerPower>Warlock.innerPower&&Wizard.armor<Warlock.armor);
// The 56/44 budget is a native default. The Dashboard can tune each twin separately.
// Exercise party scaling for both snapshots and compare live stats with the editor.
function checkBossScaling(native){
 for(const level of new Set([70,76,R.MAX_LEVEL])){
  const previous=new Map();
  for(let n=1;n<=5;n++){
   function boss(type,count){
    const stats=W.enemyStats({type,level},0,count);
    if(!native){
     const preview=Balance.preview(Balance.actors.get('m/'+type),level);
     assert.equal(stats.strength,preview.strength);
     assert.equal(W.enemyStats({type,level}).health,preview.health);
    }
    if(n>1)Party.scaleStats(stats,n,true);
    const hp=stats.health,power=stats.strength*stats.damageScale;
    assert.equal(hp,stats.hp);
    if(n>1){
     const before=previous.get(type);
     assert(hp>before.hp&&power>before.power);
     assert(hp/n<before.hp/(n-1),type+' HP per player must decrease as the party grows');
    }
    previous.set(type,{hp,power});
    return {hp,power};
   }
   const gold=boss('goldHorn',2),silver=boss('silverHorn',2),keeper=boss('towerKeeper',3);
   if(native)for(const stat of ['hp','power']){
    const sum=gold[stat]+silver[stat];
    assert(Math.abs(gold[stat]/sum-.56)<.005);
    if(n===1)assert(Math.abs(sum/keeper[stat]-1)<.005);
   }
  }
 }
}
checkBossScaling(false);
const live=Balance.current;
try{
 Balance.pin({revision:0,values:{}});
 checkBossScaling(true);
}finally{
 Balance.pin(live);
}
// A newly thrown rope cannot stun on its own hit. Subsequent hits can.
{
 const [gold,silver,keeper,guard,hero]=['goldHorn','silverHorn','towerKeeper','towerRetainer','towerKeeper'].map((type,j)=>spawn({type,level:74},j,5));
 const all=[gold,silver,keeper,guard,hero],ctx={actors:()=>all,random:()=>0};
 for(const u of all)Object.assign(u,{x:10,y:10,action:true,bonus:true,towerTwin:t.twins(u)});
 Object.assign(hero,{team:'hero',id:'hero',x:9,hp:50000,maxhp:50000});
 const cast=(u,key)=>C.resolveCast(u,u.kit.find(s=>s.towerIcon===key),[hero],{...ctx,castPoint:hero});
 assert.equal(cast(silver,'rope').hits,1);
 assert(hero.statuses.root&&!hero.statuses.stun);
 gold.hp=Math.ceil(gold.maxhp*.5);
 const hp=gold.hp,result=cast(gold,'sword');
 assert.equal(gold.hp-hp,Math.floor(result.hpDamage*.25));assert(hero.statuses.stun);
 cast(gold,'ray');assert(hero.statuses.armorBreak);
 cast(silver,'crescent');assert(hero.statuses.slow);
 const attack=N.attackPlan(keeper,[hero],ctx);
 assert.equal(attack.skill.towerIcon,'smash');
 const plan=N.supportPlan(keeper,all,[hero],attack,()=>true,()=>null,null,ctx);
 assert.equal(plan.skill.towerIcon,'command');
 const before=R.effectiveStat(guard,'accuracy');
 C.resolveCast(keeper,plan.skill,[],ctx,keeper);
 assert(Math.abs(R.effectiveStat(guard,'accuracy')-before*1.15)<.001);
 guard.hp=0;keeper.hp=Math.ceil(keeper.maxhp*.3);
 const defend=N.supportPlan(keeper,all,[hero],attack,()=>true,()=>null,null,ctx);
 assert.equal(defend.skill.towerIcon,'aegis');
 C.resolveCast(keeper,defend.skill,[],ctx,keeper);assert(keeper.shield>0);
}
// Playback and hit testing must share the same joints at both combat speeds.
for(const type of ['goldHorn','silverHorn','towerKeeper']){
 const u=spawn({type,level:74},0,1);
 for(const skill of u.kit.filter(s=>s.activation!=='passive')){
  const fx=V.describe(skill,u),key=fx.towerMove;
  assert(TowerMotion.clips[key],skill.id);
  const release=V.duration(fx,'cast'),flight=V.duration(fx,'travel');
  const duration=release+flight+V.duration(fx,'recover');
  const samples=new Set();
  for(let elapsed=0;elapsed<=duration;elapsed+=16){
   let normal;
   for(const speed of [1,2]){
    u.fxCast={skillId:skill.id,start:2000-elapsed/speed,release:release/speed,flight:flight/speed,duration:duration/speed};
    const f=Art.layout(u,0,0,98,2000),grip=f.parts.at(-1);
    assert(f.parts.length>=13&&f.parts.every(part=>part.pose.every(Number.isFinite)));
    assert(Art.hitTest(u,0,-45,0,0,98,2000),skill.id);
    if(speed===1)normal=grip.pose;else assert.deepEqual(normal,grip.pose);
    samples.add(Math.round(100*grip.pose[1]));
   }
  }
  assert(samples.size>10,skill.id);
 }
 delete u.fxCast;
 for(const test of [{walk:1,fxStride:.65},{fxForcedMove:true,walk:1},{hit:1980},{fxDodge:1900},{statuses:{stun:{turns:1}}},{hp:0,hit:1700}]){
  const pose=Art.layout({...u,...test},0,0,98,2000);
  assert(pose.parts.every(part=>part.pose.every(Number.isFinite)));
 }
}
for(const type of t.pool){
 assert(!W.isMapBoss(type));
 const u=spawn({type,level:74},0,3);
 assert.equal(u.level,74);
 assert(u.kit.length>0);
}
assert(t.pool.includes('wolf')&&t.pool.includes('thunderGuard'));
for(const seed of [3,4,5]){
 const state=W.normalize({zoneId:z.id,tombLevel:74,seeds:{[z.id]:seed}});
 for(let i=0;i<4;i++){
  state.towerFloor=i;
  const floor=W.visitZone(state),e=floor.encounters[i];
  assert.equal(floor.floor,i);
  assert.equal(floor.portals.length,0);
  assert.equal(floor.npcs[0].id,d.insideNpc);
  assert.equal(floor.encounters.filter(a=>W.encounterAvailable(state,z.id,a)).length,1);
  assert.equal(e.all.join(),t.group(seed,i,1).join());
  assert.equal(W.encounterForLevel(floor,e,80).members[0].level,74);
  state.defeated.push(e.id);
  const next=W.visitZone(state);
  assert.equal(next.portals[0].destination,i<3?z.id:'south-outskirts');
  assert.equal(next.encounters.filter(a=>W.encounterAvailable(state,z.id,a)).length,0);
  for(const rnd of [0,.9999]){
   const loot=d.battleLoot(74,i===3,e,()=>rnd);
   assert.equal(loot.length,i===3?1:0);
   if(i===3)assert.equal(loot[0].amount,rnd?10:7);
  }
 }
}
for(let n=1;n<=5;n++)for(const seed of [3,4,5])for(let i=0;i<4;i++){
 const builds=heroes.slice(0,n),e=t.pack(z.encounters[i],seed,74,n);
 if(i===3){
  assert.match(e.hazard,[/Hồ Lô/,/Bản Ngã/,/Thủ Tháp Nhân/][seed-3]);
  assert.doesNotMatch(e.hazard,/Khuyến nghị|Epic|Legendary/i);
 }
 const {width,height}=A.battleFloor(A.LAYOUTS[e.arenaId],true);
 assert(width>=32&&height>=24);
 const team=builds.flatMap((p,seat)=>K.actors(p,'hero').map(u=>Object.assign(u,{seat})));
 assert.equal(team.length,2*n);
 const enemies=e.members.map((m,j)=>spawn(m,j,e.members.length)),b=t.start(e,team,enemies,builds);
 const events=[];
 const ctx={tower:b,emit:(type,data)=>events.push({type,...data}),random:()=>0,actors:()=>[...team,...enemies,...t.objects(b)].filter(a=>!a.trappedUntil)};
 function positions(){
  const live=ctx.actors().filter(a=>a.hp>0);
  live.forEach((u,j)=>{
   assert(t.inside(u),u.name);
   for(const v of live.slice(j+1))assert(Math.hypot(u.x-v.x,u.y-v.y)>1.25);
  });
 }
 positions();
 assert.equal(e.reward,2*R.xpForMonster(74)*e.all.length);
 assert.equal(t.coins(e),Math.round(1.3*224*e.all.length));
 const tier=n===5?2:n>=3?1:0;
 if(i===0)assert.equal(enemies.length,3+tier);
 if(i===1){
  assert.equal(t.outcome(b,true,ctx),'wait');
  for(let turn=2;turn<=11;turn++){
   t.advance(b,turn,ctx,spawn);positions();
   assert.equal(b.charge,10*(turn-1));
   assert.equal(enemies.length,Math.min(5,Math.ceil(turn/2))*(tier+2));
   assert.equal(t.outcome(b,true,ctx),turn===11?'win':'wait');
  }
  assert.equal(t.defeated(e,enemies).members.length,0);
  enemies.at(-1).hp=0;
  assert.equal(t.defeated(e,enemies).members[0].type,e.all.at(-1));
  b.stone.hp=0;assert.equal(t.outcome(b,true,ctx),'loss');
 }
 if(i===2){
  assert.equal(enemies.filter(a=>a.foeType==='towerLance').length,tier+1);
  assert.equal(enemies.filter(a=>a.foeType==='towerBow').length,tier===2?2:1);
  assert.equal(t.objects(b)[0],b.gate);assert(!t.open(b,b.stone));
  assert.equal(new Set(b.marks.map(a=>a.x+','+a.y)).size,5);
  Object.assign(team[0],b.marks[0]);const hp=team[0].hp;
  t.advance(b,2,ctx,spawn);assert(team[0].hp<hp);
  b.gate.hp=0;assert(t.open(b,b.stone));assert.equal(t.objects(b)[0],b.stone);
  b.stone.hp=0;assert.equal(t.outcome(b,true,ctx),'win');
 }
 if(i!==3)continue;
 const first=enemies[0];
 if(seed===3){
  assert.equal(enemies.length,2);
  first.bonus=true;
  first.statuses.silence={turns:1};assert(!t.planSpecial(b,first,team,ctx));delete first.statuses.silence;
  const plan=t.planSpecial(b,first,team,ctx);
  assert.equal(plan.skill.towerIcon,'gourd');N.spend(first,plan.skill,ctx);
  assert(t.special(b,first,plan.target,plan.skill,ctx));assert(team[0].trappedUntil);
  assert(!first.bonus&&first.cooldowns[plan.skill.id]);
  // Reclaim the original spot if possible, otherwise avoid the new occupant.
  const held=team[0],at={x:held.x,y:held.y},before=held.hp;
  if(n>1)Object.assign(team[1],at);
  if(n===5)first.hp=0; // Also cover deaths resolved outside the damage pipeline.
  else{
   C.damage(first,first.hp-1,{type:'true',exact:true},ctx);
   assert(held.trappedUntil);
   C.damage(first,1,{type:'true',exact:true},ctx);
   assert(!held.trappedUntil); // before the next outcome/round check
  }
  assert.equal(t.outcome(b,true,ctx),'wait');
  assert(!held.trappedUntil&&ctx.actors().includes(held)&&!b.held.length);
  assert.equal(held.hp,before);positions();
  if(n===1)assert.deepEqual({x:held.x,y:held.y},at);
  assert.equal(events.filter(ev=>ev.type==='towerFreed'&&ev.target===held).length,1);
  t.advance(b,3,ctx,spawn);assert(!team[0].trappedUntil);
  const silver=enemies[1];silver.hp=Math.ceil(silver.maxhp*.5);silver.bonus=true;
  const moon=t.planSpecial(b,silver,team,ctx);
  assert.equal(moon.target,silver);assert.equal(moon.skill.towerIcon,'moon');
  const hp=silver.hp;assert(t.special(b,silver,silver,moon.skill,ctx));assert.equal(silver.hp,Math.min(hp+Math.floor(silver.maxhp*.15),silver.maxhp));
  t.advance(b,6,ctx,spawn);assert.equal(first.hp,0);
  t.advance(b,7,ctx,spawn);assert.equal(first.hp,Math.ceil(first.maxhp/2));
  assert.equal(events.filter(ev=>ev.type==='towerFreed').length,1);
  assert.equal(events.filter(ev=>ev.type==='towerRevived'&&ev.target===first&&ev.source===silver).length,1);
  assert(!held.trappedUntil&&!b.held.length);
  // Losing Silver cannot release a prisoner. The ordinary two-round timeout still applies.
  t.special(b,first,held,plan.skill,ctx);silver.hp=0;t.outcome(b,true,ctx);
  t.advance(b,8,ctx,spawn);assert(held.trappedUntil);
  t.advance(b,9,ctx,spawn);assert(!held.trappedUntil);
  t.advance(b,13,ctx,spawn);
  assert.equal(silver.hp,Math.ceil(silver.maxhp/2));
  assert.equal(events.filter(ev=>ev.type==='towerRevived'&&ev.target===silver&&ev.source===first).length,1);
  for(const ev of events.filter(ev=>ev.type==='towerRevived')){
   const def=TowerFX.returnEffect(ev.target,true);
   const e=V.entry(def,ev.source,ev.target,'impact',0,2);
   assert.equal(e.duration,740);assert.equal(e.recipient,ev.target);
   assert.equal(e.gold,ev.target===first);
  }
  assert(first.kit.some(a=>a.id==='npc-goldHorn-sword'));
  assert(enemies[1].kit.some(a=>a.id==='npc-silverHorn-rope'));
 }else if(seed===4){
  assert.equal(enemies.length,n);
  enemies.forEach((u,j)=>{
   assert.equal(u.classId,builds[j].classId);
   assert(u.hp>team[2*j].hp);
   assert.deepEqual(plain(u.kit.map(s=>s.id)),plain(team[2*j].kit.map(s=>s.id)));
  });
  first.hp=0;t.outcome(b,true,ctx);t.outcome(b,true,ctx);
  for(const a of enemies.slice(1))assert.equal(a.hp,a.maxhp-Math.floor(a.maxhp*.05));
 }else{
  assert.equal(enemies.length,[3,4,6][tier]);
  const command=first.kit.find(s=>s.towerIcon==='command');
  C.resolveCast(first,command,[],ctx,first);
  assert(!first.buffs.npcStats);
  for(const a of enemies.slice(1)){
   assert.equal(a.buffs.npcStats.turns,2);
   assert.equal(a.buffs.npcStats.statPercent.strength,.2);
   assert.equal(a.buffs.npcStats.statPercent.accuracy,.15);
  }
  assert.equal(C.damage(first,100,{type:'true'},ctx),100);
  for(let j=enemies.length-1;j>=0;j--){
   assert.equal(C.damage(first,100,{type:'magic'},ctx),100-8*j);
   assert.equal(C.damage(first,100,{type:'physical'},ctx),100-8*j);
   if(j)enemies[j].hp=0;
  }
 }
 if(seed!==4)for(const a of enemies){
  if(a.rank==='boss'){
   assert.equal(a.kit.filter(s=>s.id!=='attack'&&s.activation==='active').length,3);
   assert.equal(a.kit.filter(s=>s.activation==='passive').length,seed===5?1:0);
   assert.equal(a.kit[0].id,'attack');
  }
  for(const skill of a.kit){
   const fx=V.describe(skill,a);
   assert(fx.towerMove&&fx.towerMove===skill.towerIcon);
   assert(!R.skillIconHTML(skill).includes('undefined'));
   assert(R.skillBodyHTML(skill,a).length>0,skill.id);
   if(!fx.passive)for(const phase of ['cast','travel','impact']){
    assert(TowerFX.sound(a,skill,phase)?.[0]);assert(V.duration(fx,phase)>0);
   }
  }
 }
 for(const a of enemies)a.hp=0;
 assert.equal(t.outcome(b,true,ctx),'win');
 if(seed===3){
  t.advance(b,19,ctx,spawn);
  assert.equal(events.filter(ev=>ev.type==='towerRevived').length,2);
  assert(enemies.every(a=>!a.hp));
 }
}
console.log('Tower: four floors, '+t.pool.length+' exploration enemies, three finales, parties 1–5.');
