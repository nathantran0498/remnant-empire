import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {model,plain} from './model.mjs';
import {setup} from './helpers.mjs';

const id='mawles-cave';
const bands={venomCobra:[31,32,33],caveApe:[32,33,34],caveBear:[33,34]};
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);

test('every cave chamber is reachable around solid walls and has a seeded mix of all three monster bands and ores',()=>{
 const {W}=model(),base=W.ZONES[id];
 assert.deepEqual(plain(W.dimensions(base)),{width:54,height:30});
 assert.ok(!W.lineClear(base,{x:10,y:6},{x:18,y:6}));
 assert.equal(W.walkable(base,{x:13,y:5}),false);
 assert.ok(W.pathTo(base,{x:10,y:6},{x:18,y:6}).length>1);
 for(const seed of [0,1,2,42,82468,4294967294]){
  const cave=W.generateZone(id,seed),exit=cave.portals[0];
  assert.equal(cave.encounters.length,9);
  for(const [type,levels] of Object.entries(bands)){
   const actual=new Set(cave.encounters.flatMap(e=>e.members.filter(m=>m.type===type).map(m=>m.level)));
   assert.deepEqual([...actual].sort(),levels);
  }
  for(const [ore,min,max] of [['copper',2,3],['stone',3,5]]){
   const count=cave.resources.filter(r=>r.type===ore).length;
   assert.ok(count>=min&&count<=max);
  }
  assert.ok(cave.resources.every(r=>r.type==='stone'||r.type==='copper'));
  const entry=W.portalArrival(cave,exit.id);
  for(const p of [...cave.encounters,...cave.resources]){
   assert.ok(W.walkable(cave,p),p.id);
   assert.ok(W.pathTo(cave,entry,p),p.id);
  }
  assert.ok(W.approach(cave,cave.encounters.at(-1),exit));
 }
 assert.notDeepEqual(plain(W.generateZone(id,42).resources),plain(W.generateZone(id,84).resources));
});

test('cave monsters have distinct combat roles, skills and the expected reused portraits and sprites',()=>{
 const {W,N,Art,C,A}=model();
 const a=Object.fromEntries(Object.keys(bands).map(type=>[type,C.makeActor(W.enemyStats({type,level:33}),{id:type})]));
 assert.equal(a.venomCobra.damageType,'magic');
 assert.ok(N.kit(a.venomCobra)[0].range>=4.5);
 for(const type of ['caveApe','caveBear']){
  assert.equal(a[type].damageType,'physical');
  assert.equal(N.kit(a[type])[0].range,1.5);
 }
 assert.ok(a.caveBear.health>a.caveApe.health);
 assert.ok(a.caveBear.damage<a.caveApe.damage);
 const bearArt=Art.identity(a.caveBear);
 assert.deepEqual(plain(bearArt),plain(Art.identity({foeType:'bearCub'})));
 assert.ok(Art.ATLAS[bearArt.sheet].rects.slice(bearArt.index,bearArt.index+bearArt.frames).every(([,y])=>y>=1350));
 assert.match(Art.html(a.caveBear),/data-actor-sheet="foe-portraits"/);
 assert.equal(Art.identity(a.caveApe).index,Art.identity({foeType:'monkey'}).index);
 assert.match(Art.identity(a.caveApe).filter,/grayscale/);
 assert.match(Art.html(a.caveApe),/data-actor-sheet="cave-portraits"/);
 assert.equal(Art.identity(a.venomCobra).frames,4);
 assert.match(Art.html(a.venomCobra),/data-actor-sheet="cave-portraits"/);
 const choices=[0,.999].map(n=>A.get(A.chooseForZone(id,()=>n)));
 assert.equal(new Set(choices.map(a=>a.id)).size,2);
 assert.ok(choices.every(a=>a.theme==='cave'&&!A.FOREST_IDS.includes(a.id)));
});

const depthsId='mawles-cave-depths';
test('the lower cavern has connected chambers, solid crystal formations and more copper every visit',()=>{
 const {W,A}=model(),expected={caveBear:[33,34],venomSpider:[35,36,37],venomScorpion:[37,38]};
 const upper=W.ZONES[id],stairs=upper.portals.find(p=>p.destination===depthsId);
 assert.deepEqual([stairs.x,stairs.y],[44,27.3]);
 assert.ok(W.approach(upper,upper.spawn,stairs));
 for(const seed of [0,1,2,42,82468,4294967294]){
  const cave=W.generateZone(depthsId,seed),back=cave.portals[0],arrival=W.portalArrival(cave,back.id);
  assert.equal(back.destination,id);
  assert.equal(cave.encounters.length,11);
  assert.ok(cave.obstacles.filter(o=>o.type==='caveSpire').length>=6);
  for(const [type,levels] of Object.entries(expected)){
   assert.deepEqual([...new Set(cave.encounters.flatMap(e=>e.members.filter(m=>m.type===type).map(m=>m.level)))],levels);
  }
  const copper=cave.resources.filter(o=>o.type==='copper').length;
  assert.ok(copper>=6&&copper<=9);
  for(const point of [...cave.encounters,...cave.resources,back]){
   assert.ok(W.walkable(cave,point),point.id);
   assert.ok(W.pathTo(cave,arrival,point),point.id);
   assert.ok(W.approach(cave,arrival,point),point.id);
  }
 }
 const arenas=[0,.999].map(n=>A.get(A.chooseForZone(depthsId,()=>n)));
 assert.equal(new Set(arenas.map(a=>a.id)).size,2);
 assert.ok(arenas.every(a=>a.theme==='cave'&&a.deepCave&&a.obstacles.some(o=>o.type==='caveSpire')));
});

test('the spider can close distance and apply hit-gated effects, and Độc Hạt Tử deals magic based on target maximum HP',()=>{
 const {W,N,C,R,Art,V}=model();
 const make=(type,level,x)=>C.makeActor(W.enemyStats({type,level}),{id:type,team:'enemy',x,y:0});
 const spider=make('venomSpider',35,0),scorpion=make('venomScorpion',38,0);
 const victim=C.makeActor({...R.statsFor('Paladin',38),health:1000,evasion:1},{id:'hero',team:'hero',x:5.1,y:0});
 const [basic,web,spit,lunge]=N.kit(spider),[claws,pinch,sting,shell]=N.kit(scorpion);
 spider.kit=[basic,web,spit,lunge];spider.basic=basic;
 const ctx={actors:[spider,victim],random:()=>.01};
 const approach={x:4.1,y:0};
 assert.equal(N.attackPlan(spider,[victim],ctx,{visible:()=>true,landingNear:()=>null}),null);
 assert.equal(N.attackPlan(spider,[victim],ctx,{visible:()=>true,landingNear:()=>approach}).skill.id,lunge.id);
 assert.ok(lunge.leap);
 assert.equal(V.describe(web,spider).style,'web');
 victim.x=4;
 C.resolveCast(spider,web,[victim],{...ctx,random:()=>.999});
 assert.equal(victim.statuses.root,undefined,'a missed web cannot apply root');
 C.resolveCast(spider,web,[victim],ctx);
 assert.ok(victim.statuses.root);
 C.resolveCast(spider,spit,[victim],ctx);
 assert.ok(victim.statuses.poison);
 assert.equal(scorpion.name,'Độc Hạt Tử');
 assert.equal(claws.range,1.5);
 const lowHealth={...victim,hp:20};
 const without=R.damageRange({...claws,targetHealthDamage:0},scorpion,lowHealth),withMax=R.damageRange(claws,scorpion,lowHealth);
 assert.equal(withMax.min.physical,0);
 assert.ok(Math.abs(withMax.min.magic-without.min.magic-40)<1e-9);
 victim.x=1;
 const scorpionContext={...ctx,actors:[scorpion,victim]};
 C.resolveCast(scorpion,pinch,[victim],scorpionContext);
 assert.equal(victim.statuses.slow.power,.3);
 assert.equal(sting.status.type,'poison');
 C.resolveCast(scorpion,shell,[],scorpionContext,scorpion);
 assert.ok(scorpion.buffs.npcStats);
 for(const foe of [spider,scorpion]){
  assert.equal(Art.identity(foe).frames,4);
  assert.match(Art.html(foe),/data-actor-sheet="cave-portraits"/);
  assert.ok(N.kit(foe).every(s=>s.art.atlas==='deepcave'));
 }
});

for(const standalone of [false,true])test(`stairs enforce Lv33 and connect both floors with saved loot (${standalone?'offline':'web'})`,async()=>{
 const fixture=level=>({version:10,inventoryVersion:1,name:'Mawles Explorer',classId:'Wizard',level,ranks:{},
  opening:{completed:true,index:4},world:{zoneId:id,positions:{[id]:{x:42.8,y:27.3}}}});
 const low=setup({create:false,battle:false,standalone,saved:fixture(32)});
 try{
  low.$('#continue-character').click();
  const link=low.$('[data-world-entity="portal-cave-depths"]');
  assert.equal(link.getAttribute('aria-disabled'),'true');
  link.click();low.window.RemnantGame.exploration.step(1);
  assert.equal(low.window.RemnantGame.exploration.currentZone,id);
 }finally{low.window.close();}
 const h=setup({create:false,battle:false,standalone,saved:fixture(33)});
 try{
  h.$('#continue-character').click();
  const game=h.window.RemnantGame,w=game.exploration,W=h.window.RemnantWorld;
  h.$('[data-world-entity="portal-cave-depths"]').click();w.step(1);
  assert.equal(w.currentZone,depthsId);
  assert.ok(W.walkable(w.zone,w.position));
  const ore=w.zone.resources.find(o=>o.type==='copper');w.interact(ore.id);
  for(let i=0;i<70&&!w.state.collected.includes(ore.id);i++)w.step(1);
  assert.ok(w.state.collected.includes(ore.id));
  const copper=w.state.materials.copper;
  const save=JSON.parse(h.window.localStorage.getItem('remnant-character-v4'));
  assert.equal(save.world.zoneId,depthsId);
  assert.equal(save.world.materials.copper,copper);
  assert.equal(W.normalize(save.world).zoneId,depthsId);
  h.$('#world-mini-button').click();
  h.$('[data-mini-portal="portal-depths-cave"]').click();
  for(let i=0;i<70&&w.currentZone===depthsId;i++)w.step(1);
  assert.equal(w.currentZone,id);
  assert.ok(distance(w.position,{x:44,y:27.3})<=2.21);
  assert.equal(w.state.materials.copper,copper);
  if(standalone){
   const file=readFileSync(new URL('../dist/Remnant-of-the-Empire.html',import.meta.url),'utf8');
   assert.ok(file.includes('.actor-art.cave-portrait{background-image:url(data:image/webp;base64,'));
   assert.ok(file.includes('"assets/actor-arachnids.webp":"data:image/webp;base64,'));
  }
 }finally{h.window.close();}
});

for(const standalone of [false,true])test(`the waterfall portal checks Lv31, enters the cave, saves ore and returns to the valley (${standalone?'offline':'web'})`,async()=>{
 const fixture=level=>({version:10,inventoryVersion:1,name:'Mawles Explorer',classId:'Wizard',level,xp:17,ranks:{},
  opening:{completed:true,index:4},world:{zoneId:'mawles',positions:{mawles:{x:43,y:8}}}});
 const h=setup({create:false,battle:false,standalone,saved:fixture(31)});
 let save;
 try{
  h.$('#continue-character').click();
  h.window.RemnantGame.navigate('exploration');
  const w=h.window.RemnantGame.exploration,W=h.window.RemnantWorld;
  assert.equal(h.$('[data-world-entity="mawles-cave"]'),null);
  h.$('[data-world-entity="portal-mawles-cave"]').click();
  for(let i=0;i<10&&w.currentZone!==id;i++)w.step(1);
  assert.equal(w.currentZone,id);
  assert.ok(distance(w.position,w.zone.portals[0])<=2.21);
  const ore=w.zone.resources.find(r=>r.type==='copper');
  w.interact(ore.id);
  for(let i=0;i<55&&!w.state.collected.includes(ore.id);i++)w.step(1);
  assert.ok(w.state.collected.includes(ore.id));
  save=JSON.parse(h.window.localStorage.getItem('remnant-character-v4'));
  assert.equal(save.world.zoneId,id);
  assert.ok(W.walkable(w.zone,w.position));
  if(standalone){
   const file=new URL('../dist/Remnant-of-the-Empire.html',import.meta.url);
   assert.ok(readFileSync(file,'utf8').includes('"assets/actor-venom.webp":"data:image/webp;base64,'));
  }
 }finally{h.window.close();}
 const next=setup({create:false,battle:false,standalone,saved:save});
 try{
  next.$('#continue-character').click();
  next.window.RemnantGame.navigate('exploration');
  const w=next.window.RemnantGame.exploration;
  assert.equal(w.currentZone,id);
  assert.deepEqual(plain(w.state.collected),save.world.collected);
  next.$('#world-mini-button').click();
  next.$('[data-mini-portal="portal-cave-mawles"]').click();
  for(let i=0;i<60&&w.currentZone===id;i++)w.step(1);
  assert.equal(w.currentZone,'mawles');
  assert.ok(distance(w.position,{x:43,y:6.1})<=2.21);
  assert.equal(w.state.materials.copper,save.world.materials.copper);
 }finally{next.window.close();}
 const low=setup({create:false,battle:false,standalone,saved:fixture(30)});
 try{
  low.$('#continue-character').click();
  low.window.RemnantGame.navigate('exploration');
  const entry=low.$('[data-world-entity="portal-mawles-cave"]'),w=low.window.RemnantGame.exploration;
  assert.equal(entry.getAttribute('aria-disabled'),'true');
  assert.match(entry.dataset.tooltip,/cấp 31/);
  entry.click();w.step(1);
  assert.equal(w.currentZone,'mawles');
 }finally{low.window.close();}
});
