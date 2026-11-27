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
 assert.match(Art.html(a.caveApe),/data-actor-sheet="mawles-portraits"/);
 assert.equal(Art.identity(a.venomCobra).frames,4);
 assert.match(Art.html(a.venomCobra),/data-actor-sheet="venom"/);
 const choices=[0,.999].map(n=>A.get(A.chooseForZone(id,()=>n)));
 assert.equal(new Set(choices.map(a=>a.id)).size,2);
 assert.ok(choices.every(a=>a.theme==='cave'&&!A.FOREST_IDS.includes(a.id)));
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
