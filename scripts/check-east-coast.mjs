import assert from 'node:assert/strict';
import {model} from './model.mjs';
const {W,Art,N,C,R,V,Coast,Orven,CoastMotion:motion}=model(),city=W.generateZone('tebacia',421),shore=W.generateZone('east-coast',438);
assert.deepEqual([shore.width,shore.height],[96,54]);
assert.equal(W.zoneAccess({level:64},shore.id).allowed,false);
assert.equal(W.zoneAccess({level:65},shore.id).allowed,true);
const gate=city.portals.find(p=>p.destination===shore.id),back=shore.portals.find(p=>p.destination===city.id);
assert.deepEqual([gate.x,gate.y],[98.1,30.8]);
for(const [zone,p,q] of [[city,gate,back],[shore,back,gate]]){
 assert.equal(p.arrivalPortalId,q.id);
 assert.ok(W.walkable(zone,p));
 const arrival=W.portalArrival(zone,p.id);
 assert.ok(W.walkable(zone,arrival));
 assert.ok(W.pathTo(zone,zone.spawn,p));
 assert.ok(W.pathTo(zone,arrival,zone.spawn));
}
const toWorld=([x,y])=>({x:x*shore.width/1672,y:y*shore.height/941});
const arrival=W.portalArrival(shore,back.id);
const [mira,edrik]=['mira','edrik'].map(id=>shore.npcs.find(n=>n.id===id));
const [fire]=shore.fires;
assert.ok(mira.x<fire.x&&fire.x<edrik.x);
assert.ok(!W.walkable(shore,fire));
const faces=new Set();
for(const npc of [mira,edrik]){
 assert.ok(W.walkable(shore,npc));
 assert.ok(npc.quote);
 const unit={...npc,kind:'npc'},portrait=Art.html(unit);
 assert.ok(portrait.includes('assets/coast-portraits.webp'));
 faces.add(portrait.match(/viewBox="([^"]+)"/)[1]);
 assert.equal(Art.heightFor(unit),npc===edrik ? .76 : 1);
 for(const from of [arrival,toWorld([674,806]),toWorld([830,811])]){
  const route=W.approach(shore,from,npc);
  assert.ok(route,npc.id);
  const end=route.at(-1)||from;
  assert.ok(Math.hypot(npc.x-end.x,npc.y-end.y)<=1.6);
 }
}
assert.equal(faces.size,2);
// The open beach, tide pools, rear alleys, tower circuit and end of the pier.
for(const xy of [[590,451],[692,451],[786,462],[743,508],[662,340],[776,279],[852,352],[916,417],
 [1046,706],[978,783],[1055,851],[1160,912],[978,497],[1114,547],[1142,355],[1297,643],[1022,176],
 [267,612],[363,576],[420,536],[393,626],[345,637],[1230,133],[1280,150],[1214,230],[607,713],
 [705,726],[597,768],[674,806],[1440,672]]){
 assert.ok(W.pathTo(shore,arrival,toWorld(xy))?.length,'Disconnected destination '+xy);
}
for(const xy of [[50,30],[338,485],[330,412],[450,570],[354,612],[281,646],[402,621],
 [1240,180],[1135,451],[735,762],[1095,510],[1454,730],[1540,340],[1065,790],[839,771]]){
 assert.ok(!W.walkable(shore,toWorld(xy)),'Walkable prop or water '+xy);
}
// Sample the actual even-odd clips at fixed art coordinates, including at
// the same x on opposite sides of a building. No canvas dependency in CI.
function covered(foot,pixel){
 let v,hidden=false;
 const {x,y}=toWorld(pixel);
 shore.clipActor({
  beginPath(){v=[];},rect(){},moveTo(a,b){v.push([a,b]);},lineTo(a,b){v.push([a,b]);},closePath(){},
  clip(rule){
   assert.equal(rule,'evenodd');
   let inside=false;
   for(let i=0,j=v.length-1;i<v.length;j=i++){
    const [a,b]=v[i],[c,d]=v[j];
    if((b>y)!==(d>y)&&x<a+(y-b)*(c-a)/(d-b))inside=!inside;
   }
   hidden||=inside;
  }
 },toWorld(foot));
 return hidden;
}
for(const [foot,pixel] of [
 [[450,535],[450,532]],[[355,576],[355,573]],[[267,612],[265,604]],
 [[1239,133],[1239,129]],[[704,725],[703,720]],[[1171,357],[1170,348]],
 [[1225,380],[1225,357]],[[1372,674],[1372,673]],[[344,440],[344,438]]
])assert.ok(covered(foot,pixel),'Missing foreground at '+pixel);
for(const [foot,pixel] of [
 [[450,602],[450,580]],[[1239,229],[1239,189]],[[343,433],[343,419]],[[430,535],[430,510]],
 [[1340,673],[1340,656]],[[1109,547],[1109,517]]
])assert.ok(!covered(foot,pixel),'Unexpected foreground at '+pixel);
// Exercise the same drawing hook as exploration. The waves must move while
// the gull stays on its perch. No canvas work at the inland spawn.
function sample(ms,x=64,y=30,lean=false){
 let depth=0,strokes=0;
 const translations=[],lines=[];
 const canvas=new Proxy({
  save(){depth++;},restore(){assert.ok(--depth>=0);},stroke(){strokes++;},
  translate(x,y){translations.push([x,y]);},lineTo(x,y){lines.push([x,y]);}
 },{get(obj,key){return obj[key]??(()=>{});}});
 shore.ambientMotion(canvas,{x,y},{w:32,h:17},ms,lean);
 assert.equal(depth,0);
 assert.ok([...translations,...lines].flat().every(Number.isFinite));
 return {strokes,lines,perch:translations[0]};
}
assert.equal(sample(3500,0).strokes,0);
const landing=sample(4000);
assert.ok(landing.strokes>0);
assert.notDeepEqual(landing.lines,sample(5000).lines);
assert.deepEqual(landing.perch,sample(6200).perch);
assert.ok(!W.walkable(shore,toWorld(landing.perch)));
assert.ok(sample(2500).perch[0]>landing.perch[0]);
assert.ok(sample(8200).perch[0]<landing.perch[0]);
assert.ok(sample(4000,64,30,true).strokes<landing.strokes);
assert.equal(sample(14300).perch,undefined);
for(const [ms,y] of [[27500,11],[16000,0]])assert.ok(!W.walkable(shore,toWorld(sample(ms,64,y).perch)));
console.log('East coast: portals, level gate, navigation, foreground, surf and gull landings passed.');

const ids=new Set(),heads=new Set();
for(const pack of shore.encounters){
 assert.ok(W.walkable(shore,pack)&&W.pathTo(shore,arrival,pack),pack.name);
 ids.add(pack.id);
 for(const member of pack.members){
  const stats=W.enemyStats(member),kit=N.kit(stats);
  assert.ok(member.level>=65&&member.level<=69);
  assert.equal(kit.length,4);
  heads.add(Art.combatPortrait(stats).match(/viewBox="([^"]+)"/)[1]);
  for(const skill of kit){
   assert.equal(skill.art.atlas,member.type==='orven'?'orven':'coast');
   assert.ok(R.skillInfo(skill,stats),skill.name);
   assert.ok(V.describe(skill,stats).coast,skill.name);
  }
 }
}
assert.equal(ids.size,17);assert.equal(heads.size,5);
function fight(type){
 const unit=(kind,x,id,team)=>{
  const stats=W.enemyStats({type:kind,level:66});
  const a=C.makeActor(stats,{team,x,y:5,id});
  a.kit=N.kit(a);a.basic=a.kit[0];return a;
 };
 const a=unit(type,5,'enemy','enemy'),b=unit('westBreaker',7,'hero','hero');
 const cues=[],ctx={actors:[a,b],random:()=>0,emit:(key,data)=>{if(key==='coast')cues.push(data.move);}};
 C.startTurn(a,ctx);
 const cast=(i,target=b)=>C.resolveCast(a,a.kit[i],i===2&&type==='tideCrab'?[]:[target],{...ctx,castPoint:target});
 const next=()=>{C.endTurn(a,ctx);C.startTurn(a,ctx);};
 return {a,b,ctx,cast,next,cues};
}
{
 const {a,b,ctx,cast,next,cues}=fight('tideCrab');
 const s=a.kit[2];N.spend(a,s,ctx);cast(2);
 assert.ok(s.shieldHealth>0);
 const n=Math.floor(a.maxhp*s.shieldHealth);
 assert.equal(a.shield,n);
 C.damage(a,20,{source:b},ctx);assert.equal(a.shield,n-10);
 b.hp-=800;const before=b.hp;
 assert.equal(Coast.release(a,ctx),false);
 next();assert.equal(Coast.release(a,ctx),true);
 assert.equal(a.shield,0);assert.equal(a.bonus,false);
 assert.ok(R.cooldownRemaining(a.cooldowns[s.id],a.turnCount)>0);
 const raw={magic:96};
 assert.equal(before-b.hp,R.finalDamageRange({min:raw,max:raw},a,b).min);
 assert.equal(Coast.release(a,ctx),false);
 assert.deepEqual(cues,['release']);
}
{
 const {a,b,ctx,cast,next,cues}=fight('tideCrab');
 cast(2);next();assert.equal(Coast.release(a,ctx),false);
 next();next();assert.equal(a.shield,0);assert.deepEqual(cues,[]);
 const ordinary=a.hp;C.damage(a,20,{source:b},ctx);assert.equal(a.hp,ordinary-20);
}
{
 const {a,b,ctx,cast,cues}=fight('tideCrab');cast(2);
 const c={...b,id:'c',x:6},d={...b,id:'d',x:8};
 ctx.actors.push(c,d);b.hp=c.hp=d.hp=500;
 let i=0;ctx.random=()=>i++===0?0:.99999;
 C.damage(a,a.shield*2,{source:b},ctx);
 const raw={magic:(b.maxhp-500)*.2};
 assert.equal(500-b.hp,R.finalDamageRange({min:raw,max:raw},a,b).min);
 assert.equal(c.hp,500);assert.equal(d.hp,500);assert.equal(i,2);
 C.damage(a,10,{source:b},ctx);assert.deepEqual(cues,['break']);
}
{
 const {a,b,ctx,cast,next,cues}=fight('sandRay');
 cast(2);assert.ok(a.sandDive);const hp=a.hp;
 assert.equal(R.targetAllowed(b.basic,b,a,1),false);
 assert.equal(C.attack(b,a,b.basic,ctx).blocked,true);
 assert.equal(C.applyEffect(b,a,{type:'stun',turns:1},ctx),false);
 const area={...b.basic,kind:'area',radius:1,guaranteedHit:true};
 const hit=C.attack(b,a,area,ctx);
 assert.ok(hit.hit&&hp-a.hp===Math.floor(hit.damage*.25));
 b.y+=1;next();assert.equal(b.hp,b.maxhp);assert.equal(a.action,false);
 assert.equal(a.sandDive,undefined);assert.deepEqual(cues,['spike']);
 assert.match(R.skillInfo(a.kit[3],a),/Chảy Máu/);
}
for(const destroy of [true,false]){
 const {a,b,ctx,cast,next,cues}=fight('reefSiren');
 cast(2);assert.equal(b.hp,b.maxhp);
 if(destroy)C.attack(b,a.echoShell,{...b.basic,guaranteedHit:true},ctx);
 next();assert.equal(a.echoShell,undefined);
 assert.equal(a.shield,destroy?0:Math.floor(a.maxhp*.08));
 assert.equal(b.hp===b.maxhp,destroy);assert.deepEqual(cues,destroy?[]:['resonate','echo']);
}
for(const kill of [true,false]){
 const {a,b,ctx,cast,next,cues}=fight('ghostSailor');
 const stat=u=>R.effectiveStat(u,'evasion'),old=stat(b),base=stat(a);
 cast(0);assert.equal(stat(b),old);
 cast(1);assert.equal(stat(b),old-10);assert.equal(stat(a),base+10);
 assert.deepEqual(cues,['steal']);
 if(kill)C.damage(a,a.hp,{source:b},ctx);else{next();next();next();}
 assert.equal(stat(b),old);assert.equal(stat(a),base);
}
console.log('Coast combat: 17 packs, five portraits, guard / release / break, dive, echo and evasion passed.');
{
 // The guard is a bonus action. Recheck range after displacement, never on aim.
 const {a,b,ctx,cast,next,cues}=fight('tideCrab');
 const plan=N.supportPlan(a,ctx.actors,[b],null,()=>true,null,null,ctx);
 assert.equal(plan?.skill.name,'Giáp Triều');
 N.spend(a,plan.skill,ctx);cast(2);next();
 b.x=8.2;b.hp-=770;
 const attack=N.attackPlan(a,[b],ctx);
 assert.equal(attack?.skill.name,'Triều Rút');
 assert.equal(Coast.release(a,ctx),false);
 N.spend(a,attack.skill,ctx);cast(3);
 assert.equal(b.pendingKnockback?.fixedDistance,1.5);
 const pull=C.pullPath(a,b,b.x-a.x-1.5,{actors:ctx.actors,source:a});
 b.x=pull.point.x;b.y=pull.point.y;
 assert.equal(Coast.release(a,ctx),true);assert.deepEqual(cues,['release']);
}

// Sample the same motion clock as the renderer at both combat speeds.
const poseAt=(u,t)=>motion.pose(u,t,Art.motion(u,t));
const sheets=new Set();
for(const type of ['tideCrab','sandRay','reefSiren','ghostSailor','orven']){
 const {a}=fight(type),p=motion.pack(a);
 sheets.add(p.sheet);
 assert.equal(p.anchors.length,16);
 assert.equal(poseAt({...a,hit:900},1000).frame,p.hit);
 assert.ok(poseAt({...a,fxDodge:860},1000).forward<0);
 assert.equal(poseAt({...a,statuses:{stun:{}}},1000).frame,p.stun);
 assert.equal(poseAt({...a,hit:0,hp:0},1000).frame,p.fall.at(-1));
 assert.equal(poseAt({...a,walk:1,fxForcedMove:true},1000).frame,p.hit);
 assert.equal(motion.pose(a,1000,{still:true,state:'walk'}).frame,p.idle);
 for(const [i,frame] of p.gait.entries()){
  const fxStride=(i+.5)/p.gait.length*p.cycle/2.2;
  assert.equal(poseAt({...a,walk:1,fxStride},1000).frame,frame);
 }
 for(const s of a.kit){
  if(!p.actions[s.id.split('-').pop()])continue; // Triggered skills use event cues.
  const sample=speed=>{
   const v=V.describe(s,a),[release,flight,recover]=['cast','travel','recover'].map(k=>V.duration(v,k)/speed);
   const duration=release+flight+recover,fxCast={skillId:s.id,start:1000,release,flight,duration};
   return Array.from({length:40},(_,i)=>{
    const q=poseAt({...a,fxCast},1000+duration*(i+.5)/40);
    assert.ok(p.anchors[q.frame]&&Object.values(q).every(Number.isFinite),s.name);
    return q.frame;
   });
  };
  const seq=sample(1);
  assert.ok(new Set(seq).size>=3,s.name);
  assert.deepEqual(sample(2),seq,s.name);
 }
}
assert.equal(sheets.size,5);
for(const speed of [1,2]){
 const {a,ctx,cast,next}=fight('sandRay');
 ctx.terrainFree=p=>p.x<=6;
 ctx.emit=(key,data)=>{if(key==='coast')motion.cue(a,data.move,1000,speed);};
 cast(2);
 assert.equal(motion.hitTest(a,0,-50,0,0,100,900,Art.motion(a,900)),false);
 next();
 assert.equal(a.x,6);
 assert.equal(motion.travel(a,1000).x,-1);
 assert.equal(motion.travel(a,1000+195/speed).x,-.5);
 assert.ok(poseAt(a,1000+195/speed).lift>.5);
 assert.equal(motion.travel(a,1000+390/speed),null);
}
{
 const {a,cast}=fight('tideCrab');cast(2);
 assert.equal(poseAt(a,1000).frame,10);
 motion.cue(a,'release',1000,1);
 assert.equal(poseAt(a,1240).frame,12);
}
console.log('Coast motion: contact poses, combat cues, shortened leap and x1/x2 timing passed.');

{
 const boss=shore.encounters.find(p=>p.miniboss);
 assert.equal(boss.arenaId,'orven-court');
 assert.deepEqual(Array.from(boss.members,m=>[m.type,m.level]),[['orven',65],['ghostSailor',65],['ghostSailor',65]]);
 assert.equal(W.MINIBOSSES[shore.id].id,boss.id);
 const {a,b,ctx}=fight('orven'),tower=Orven.create(a);
 const {x:cx,y:cy}=Orven.center;
 assert.equal(Orven.radius,7*W.BOSS_SCALE*1.5);
 Object.assign(b,{x:cx+2,y:cy,hp:630,maxhp:1000,armor:10000,magicResist:10000});
 Object.assign(a,{x:cx+3,y:cy});
 const friend={...b,id:'ally',x:cx+1,hp:400,maxhp:500};
 ctx.actors.push(tower,friend);
 assert.ok(!R.rollInitiative(ctx.actors,ctx.random).includes(tower));
 assert.equal(Orven.inside({x:cx+Orven.radius+.001,y:cy}),false);
 assert.equal(Orven.sector({x:cx+Orven.radius,y:cy}),0);
 for(const [i,[x,y]] of [[cx+5,cy],[cx,cy+6],[cx-6,cy],[cx,cy-6]].entries())assert.equal(Orven.sector({x,y}),i);
 for(let i=0;i<4;i++){
  const theta=(i+.5)*Math.PI/2;
  for(const eps of [-.001,.001]){
   const p={x:cx+5*Math.cos(theta+eps),y:cy+5*Math.sin(theta+eps)};
   assert.equal(Orven.sector(p),(i+Number(eps>0))%4);
  }
 }
 const initial=a.hp;
 Orven.advance(tower,1,ctx);
 assert.deepEqual([tower.mark,b.hp,friend.hp,a.hp],[0,630,400,initial]);
 Orven.advance(tower,2,ctx);Orven.advance(tower,2,ctx);
 assert.deepEqual([tower.mark,b.hp,friend.hp,a.hp],[1,430,300,initial]);
 Orven.advance(tower,3,ctx);
 assert.equal(b.hp,430);assert.equal(tower.mark,0);
 assert.equal(C.applyEffect(b,tower,{type:'stun',turns:1},ctx),false);
 assert.equal(C.knockbackPath(b,tower,3,{actors:ctx.actors}).point.x,cx);
 b.x=cx+1.25;
 assert.ok(R.targetAllowed(b.basic,b,tower,1.25));
 assert.ok(C.attack(b,tower,{...b.basic,guaranteedHit:true},ctx).hit);
 assert.ok(tower.hp>0&&tower.hp<tower.maxhp);
 C.damage(tower,tower.hp,{source:b},ctx);
 assert.equal(tower.mark,null);
 Orven.advance(tower,4,ctx);
 assert.equal(b.hp,430);
 assert.equal(tower.mark,null);
}
console.log('Orven: all sectors, one-round warning, owner immunity, companion, tower destruction passed.');

{
 const boss=W.MINIBOSSES[shore.id],state={defeated:[],minibossRespawnAt:{}};
 const vn=(hour,min=0,sec=0)=>Date.UTC(2026,11,17,hour-7,min,sec);
 for(const [time,expected] of [[vn(6,59,59),true],[vn(7),false],[vn(18,59,59),false],[vn(19),true],[vn(23,59,59),true],[vn(24),true]]){
  assert.equal(W.encounterAvailable(state,shore.id,boss,time),expected);
  assert.ok(W.encounterAvailable(state,shore.id,shore.encounters[0],time));
 }
 // A fight admitted before dawn can still be rewarded after dawn.
 assert.ok(W.defeatMiniboss(state,shore.id,vn(7,1)));
 state.minibossRespawnAt[shore.id]=vn(19,15);
 assert.equal(W.encounterAvailable(state,shore.id,boss,vn(19)),false);
 assert.equal(W.encounterAvailable(state,shore.id,boss,vn(19,15)),true);
}
console.log('Orven: Vietnam night window, midnight, respawn and daytime regular packs passed.');

for(const kind of ['orven','ghostSailor']){
 const {a,b,ctx,next}=fight(kind);
 const {x,y}=Orven.center;
 for(const [i,hp] of [900,1710,2430,3150,3870].entries()){
  const t=Orven.create(a,i+1);
  assert.equal(t.maxhp,hp);assert.equal(t.hp,hp);
 }
 const t=Orven.create(a),[west,east]=t.bridges,left={x:2,y},right={x:x*2-2,y};
 Object.assign(a,{x:x+4,y});Object.assign(b,{x:x-4,y});
 assert.equal(Orven.bridgeTarget(t,a,ctx),null);
 for(const p of [left,right,{x:8,y:y+2},{x:2,y:y+3}]){
  assert.ok(Orven.walkable(t,p));assert.equal(Orven.sector(p),-1);
  assert.ok(!Orven.walkable(t,p,a));
  assert.ok(!Orven.walkable(t,{...p,y:y+11.5}));
 }
 // Reach five well-spaced positions on either landing, without walking on water.
 for(const end of [left,right]){
  const dir=Math.sign(end.x-x);
  for(let d=Orven.radius-1;d<=Math.abs(end.x-x);d+=.25)assert.ok(Orven.walkable(t,{x:x+dir*d,y},b));
  for(let dy=-9;dy<=9;dy+=.25){
   const p={x:end.x,y:y+dy};
   assert.ok(Orven.walkable(t,p,b));
   assert.ok(!Orven.walkable(t,p,a));
   assert.equal(Orven.sector(p),-1);
  }
  for(const dy of [-9,-4.5,0,4.5,9]){
   assert.equal(Orven.bridgeAt(t,{x:end.x,y:y+dy}),end===left?west:east);
  }
  for(const dy of [-3,3])assert.ok(!Orven.walkable(t,{x:x+dir*(Orven.radius+2),y:y+dy}));
 }
 const summoned={...b,id:'dog',summonerId:b.id,controllable:true,...left};
 ctx.actors.push(summoned);
 assert.equal(Orven.bridgeTarget(t,a,ctx),null);
 ctx.actors.pop();
 Object.assign(b,left);
 assert.equal(Orven.bridgeTarget(t,a,ctx),west);
 assert.equal(Orven.bridgeStrike(t,a,west,ctx),null);
 assert.equal(west.hp,west.maxhp);
 Object.assign(a,{x:west.x+1});
 const stopped=C.knockbackPath({x:a.x+1,y},a,4,{terrainFree:p=>Orven.walkable(t,p,a)});
 assert.ok(Orven.inside(stopped.point));
 a.statuses.stun={turns:1};assert.equal(Orven.bridgeTarget(t,a,ctx),null);delete a.statuses.stun;
 const ally={...b,id:'companion',companionId:'cynthia',...right,buffs:{},statuses:{}};
 ctx.actors.push(ally);
 assert.equal(Orven.bridgeTarget(t,a,ctx),west);
 const hit=Orven.bridgeStrike(t,a,west,ctx);
 assert.ok(hit.hit&&hit.hpDamage>0&&west.hp>0&&!a.action);
 assert.equal(west.maxhp-hit.hpDamage,west.hp);
 assert.equal(Orven.bridgeStrike(t,a,west,ctx),null);
 next();Object.assign(b,{x,y});
 assert.equal(Orven.bridgeTarget(t,a,ctx),east);
 assert.equal(Orven.bridgeStrike(t,a,west,ctx),null);
 assert.equal(west.maxhp-hit.hpDamage,west.hp);
 Object.assign(b,{...left,shield:100000});
 const group=[-9,-4.5,4.5,9].map((dy,i)=>({...b,id:'player'+i,controllable:true,y:y+dy,buffs:{},statuses:{}}));
 ctx.actors.push(...group);
 Orven.extinguish(t,ctx);t.hp=0;
 for(let i=0;i<8&&west.hp;i++){Orven.bridgeStrike(t,a,west,ctx);next();}
 assert.equal(b.hp,0);assert.equal(west.hp,0);
 assert.ok(group.every(u=>u.hp===0&&!Orven.walkable(t,u)));
 assert.ok(ally.hp>0&&a.hp>0&&east.hp===east.maxhp);
 assert.equal(Orven.walkable(t,left),false);assert.ok(Orven.walkable(t,right));
 assert.equal(Orven.bridgeTarget(t,a,ctx),east);
 assert.ok(Orven.walkable(Orven.create(a),left));
}
console.log('Orven: independent bridge attacks, reach, retreat, circle, forced movement, collapse and 5 HP tiers passed.');
