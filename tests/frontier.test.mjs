import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
import {setup} from './helpers.mjs';
const m=model(),{W,N,R,C,Q:E,Art:A,V}=m;
test('frontier is a 96x52 Solgaard map with level19 access, a reciprocal Bolspock portal and an open diagonal camp gate',()=>{
 const z=W.ZONES.frontier;assert.deepEqual(plain(W.dimensions(z)),{width:96,height:52});assert.ok(W.REGIONS.solgaard.zones.includes('frontier'));assert.equal(W.zoneAccess({level:18},'frontier').allowed,false);assert.equal(W.zoneAccess({level:19},'frontier').allowed,true);
 const out=W.PORTALS.bolspock.find(p=>p.destination==='frontier'),back=z.portals[0];assert.deepEqual(plain([out.x,out.y]),[62.8,8.7]);assert.equal(out.arrivalPortalId,back.id);assert.equal(back.arrivalPortalId,out.id);assert.equal(back.destination,'bolspock');assert.ok(W.walkable(z,W.FRONTIER_GATE));assert.ok(z.obstacles.filter(o=>o.type==='palisade').length>60);for(const type of ['tent','medicalTent','guardhouse'])assert.ok(z.obstacles.some(o=>o.type===type));assert.ok(z.road.length>=4);
 const from={x:36,y:26},to={x:49,y:26};assert.ok(W.lineClear(z,from,to));assert.equal(W.lineClear(z,{x:31,y:15},{x:39,y:15}),false);
});
test('random frontier visits keep every fight outside the camp and all targets reachable; leopard packs always contain three leopards',()=>{
 let bosses=0;const ranges={frontierThief:[19,22],frontierInfantry:[20,24],frontierArcher:[19,21],leopard:[22,25]};
 for(let seed=0;seed<=120;seed++){const z=W.generateZone('frontier',seed);assert.equal(z.encounters.length,17);assert.equal(new Set(z.encounters.map(e=>e.id)).size,17);assert.ok(W.walkable(z,z.spawn));for(const e of z.encounters){assert.ok(e.x>W.frontierBoundary(e.y)+4);if(e.miniboss){bosses++;assert.deepEqual(Array.from(e.members,m=>[m.type,m.level]),[['greatBear',25],['bearCub',25],['bearCub',25]]);continue;}for(const member of e.members){const [min,max]=ranges[member.type];assert.ok(member.level>=min&&member.level<=max);}if(e.members[0].type==='leopard'){assert.equal(e.members.length,3);assert.ok(e.members.every(m=>m.type==='leopard'));}}
 for(const entity of [...z.encounters,...z.resources,...z.portals]){assert.ok(W.walkable(z,entity),`${seed} ${entity.id}`);if(seed<5)assert.ok(W.approach(z,z.spawn,entity),`${seed} ${entity.id} unreachable`);}assert.ok(z.fires.length>=5);assert.ok(z.props.some(p=>p.type==='grain'));assert.ok(z.props.some(p=>p.type==='wheel'));assert.ok(z.obstacles.some(p=>p.type==='wagon'));
 }
 assert.equal(bosses,121);const boss=W.enemyStats({type:'greatBear',level:1}),cub=W.enemyStats({type:'bearCub',level:25});assert.equal(boss.level,25);assert.equal(boss.health,1109);assert.equal(boss.strength,111.55);assert.equal(boss.armor,80.5);assert.equal(boss.magicResist,51.75);assert.equal(W.enemyXP({type:'greatBear',level:25}),Math.floor(R.xpForMonster(25)*2.25));
});
test('frontier kits have physical damage, intentional skill art and actual teleport, leap, bleed, armor penetration, knockback and healing reduction',()=>{
 for(const type of ['frontierThief','frontierInfantry','frontierArcher','leopard','greatBear','bearCub']){const stats=W.enemyStats({type,level:25}),a=C.makeActor(stats),kit=N.kit(a);assert.equal(kit.length,4);assert.equal(A.identity({foeType:type}).sheet,'frontier');assert.equal(A.identity({foeType:type}).frames,4);assert.ok(kit.every(s=>s.art.atlas==='frontier'));assert.ok(kit.filter(s=>s.id!=='attack').every(s=>V.CATALOG[s.id]));assert.ok(kit.filter(s=>R.damageTypeOf(s)).every(s=>s.damageType==='physical'));}
 const kit=type=>N.kit(W.enemyStats({type,level:25}));assert.ok(kit('frontierThief').some(s=>s.teleportToTarget));assert.ok(kit('frontierThief').some(s=>s.status?.type==='armorBreak'));assert.ok(kit('frontierInfantry').some(s=>s.status?.type==='knockback'));assert.equal(kit('frontierArcher')[1].ignoreArmor,.12);assert.equal(kit('frontierArcher')[2].status.type,'wounded');assert.equal(kit('leopard')[1].status.type,'bleed');assert.ok(kit('greatBear')[1].leap);assert.equal(kit('greatBear')[1].status.type,'stun');assert.equal(kit('greatBear')[1].range,4);assert.ok(A.motion({hp:1,fxLeapHeight:42},0).lift<0);
 const a=C.makeActor(R.statsFor('Fighter',25),{id:'a'}),b=C.makeActor(R.statsFor('Wizard',25),{id:'b'}),ctx={actors:[a,b],random:()=>0};b.hp=1;C.applyEffect(a,b,kit('frontierArcher')[2].status,ctx);assert.equal(C.heal(b,100,ctx),70);C.applyEffect(a,b,{type:'chill',power:.4,turns:2,chance:100},ctx);b.hp=1;assert.equal(C.heal(b,100,ctx),30);assert.equal(C.shield(b,b,100,2,ctx),100);assert.match(m.E.describe('wounded'),/Giảm lượng hồi máu/);assert.match(m.E.details({type:'wounded',power:.3}),/30%/);
});
test('leopards and each bear roll their own bounded raw-hide drops; existing drops are unchanged and wrong zones award none',()=>{
 for(const [type,max,chance]of [['leopard',4,.75],['bearCub',5,.8],['greatBear',5,.8]]){assert.deepEqual(plain(E.materialDrops([{type}],'frontier',()=>0)),[{kind:'material',id:'hide',amount:2}]);const seq=[0,.99999];assert.equal(E.materialDrops([{type}],'frontier',()=>seq.shift())[0].amount,max);assert.deepEqual(plain(E.materialDrops([{type}],'frontier',()=>chance)),[]);assert.deepEqual(plain(E.materialDrops([{type}],'irrowa',()=>0)),[]);}
 const group=['greatBear','bearCub','bearCub'].map(type=>({type})),rolls=[.1,0,.9,.2,.999];assert.equal(E.materialDrops(group,'frontier',()=>rolls.shift())[0].amount,7);assert.equal(E.materialDrops([{type:'wolf'}],'irrowa',()=>.5)[0].amount,2);assert.ok(W.FRONTIER_MINIBOSS.members.length===3);
});
test('frontier selects four arena layouts only for Biên giới',()=>{
 const {A}=m;
 const ids=['frontier-convoy','frontier-craters','frontier-breach','frontier-watchpost'];
 assert.deepEqual(plain(A.FRONTIER_IDS),ids);
 for(const [i,id]of ids.entries()){
  const a=A.get(id);
  assert.equal(A.chooseForZone('frontier',()=>i/ids.length),id);
  assert.equal(a.theme,'frontier');
  assert.ok(a.props.some(p=>p.type==='crater'&&p.ground));
  assert.ok(a.fires.length>=3);
  assert.ok(!A.FOREST_IDS.includes(id));
 }
 assert.equal(A.chooseForZone('frontier',()=>.999999),ids.at(-1));
});

test('frontier solid footprints block movement and leave every combat spawn approachable',()=>{
 const {A,W}=m,start={x:4.5,y:7.5};
 const spawns=[start,{x:3.2,y:7.5},{x:10.5,y:5},{x:15,y:8},{x:15,y:3.8}];
 for(const id of A.FRONTIER_IDS){
  const a=A.get(id),zone={...a,width:20,height:12};
  for(const o of a.obstacles){
   const point=o.r?o:{x:o.x+o.w/2,y:o.y+o.h/2};
   assert.equal(A.blocksPoint([o],point,.35),true,id+' '+o.type);
  }
  for(const point of [...spawns,...a.props]){
   assert.equal(A.blocksPoint(a.obstacles,point,.35),false,id);
   assert.ok(W.pathTo(zone,start,point),id+' '+point.x+' '+point.y);
  }
 }
});

test('an overlapping solid becomes translucent only for a living unit behind it',()=>{
 const {A,WorldArt}=m;
 for(const id of A.FRONTIER_IDS){
  const obstacle=A.get(id).obstacles.find(o=>o.w>=2);
  assert.ok(obstacle,id);
  const actor={x:obstacle.x+obstacle.w/2,y:obstacle.y-.4,hp:10};
  assert.equal(A.blocksPoint([obstacle],actor,.35),false);
  assert.ok(WorldArt.frontierObstacleOpacity(obstacle,[actor])<.4,id);
  assert.equal(WorldArt.frontierObstacleOpacity(obstacle,[{...actor,y:obstacle.y+obstacle.h+.5}]),1,id);
  assert.equal(WorldArt.frontierObstacleOpacity(obstacle,[{...actor,x:obstacle.x-2}]),1,id);
  assert.equal(WorldArt.frontierObstacleOpacity(obstacle,[{...actor,hp:0}]),1,id);
 }
});

test('movement mode routes around a convoy wheel and can cross a crater',async()=>{
 const saved={version:10,inventoryVersion:1,classId:'Fighter',name:'Astra',level:25,opening:{completed:true,index:4},world:{zoneId:'frontier'}};
 const h=setup({create:false,battle:false,saved});
 try{
  const combat=h.window.RemnantCombat,makeActor=combat.makeActor;
  let hero;
  combat.makeActor=(...args)=>{
   const actor=makeActor(...args);
   if(actor.id==='hero')hero=actor;
   return actor;
  };
  h.rules.CLASSES.Fighter.base.agility=10000;
  h.$('#continue-character').click();
  const game=h.window.RemnantGame;
  const encounter=game.exploration.zone.encounters.find(group=>!group.miniboss);
  h.window.Math.random=()=>0;
  game.launchEncounter({...encounter,zoneId:'frontier'});
  await h.ready();
  assert.equal(game.arena.id,'frontier-convoy');
  await h.act('move',{x:10,y:6});
  assert.deepEqual([hero.x,hero.y],[10,6]);

  hero.x=4.2;
  hero.y=9.5;
  hero.move=7;
  h.$('[data-id="move"]').click();
  h.clickMap(6,9.45);
  h.clickMap(6,9.45);
  assert.equal(h.$('#confirm').disabled,true);
  assert.match(h.$('#popover-detail').textContent,/bị chặn/);
  h.$('#cancel').click();
  await h.act('move',{x:7.5,y:9.45});
  assert.deepEqual([hero.x,hero.y],[7.5,9.45]);
  assert.ok(7-hero.move>Math.hypot(7.5-4.2,9.45-9.5));
 }finally{h.dom.window.close();}
});

test('Elise uses her own exploration sprite and the matching dialogue portrait',()=>{
 const elise=W.ZONES.frontier.npcs.find(npc=>npc.id==='elise');
 assert.equal(A.identity({...elise,kind:'npc'}).sheet,'elise');
 assert.match(A.html(elise),/data-actor-sheet="npc-portraits" data-actor-id="elise"/);
});
