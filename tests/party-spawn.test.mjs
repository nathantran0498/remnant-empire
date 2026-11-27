import test from 'node:test';
import assert from 'node:assert/strict';
import {model} from './model.mjs';
import {setup} from './helpers.mjs';
function fixture(quest){const {J}=model(),entries={};for(const id of [...J.CHAIN,...J.SUPPLY_CHAIN,...J.FOREST_CHAIN,...J.REAR_CHAIN]){const d=J.DEFINITIONS[id];entries[id]=id===quest?{status:'active',count:0}:{status:'completed',completed:1,count:d.required,progress:d.objectives?Object.fromEntries(d.objectives.map(o=>[o.material||o.target,o.required])):{}};if(id===quest)break;}return {version:10,inventoryVersion:1,name:'Astra',classId:'Wizard',level:15,ranks:{},opening:{completed:true,index:4},quests:{entries},companions:{activeId:'samaira',roster:{samaira:{level:15,ranks:{'samaira-shot':1},loadout:['samaira-shot']}}}};}
for(const standalone of [false,true])for(const [npc,quest,zone,boss]of [['mickey','forest-vargan','irrowa','alpha-5'],['ivan','rear-krokk','taxorr','krokk-10']])test(`${npc} and companion spawn separately and both player-controlled units can move (${standalone?'offline':'modules'})`,async()=>{
 const h=setup({create:false,battle:false,standalone,saved:fixture(quest)});try{
  const C=h.window.RemnantCombat,begin=C.beginBattle,A=h.window.RemnantArenas,get=A.get,arenaId=npc==='mickey'?(standalone?'forest-brook':'forest-clearing'):(standalone?'taxorr-roots':'taxorr-mire');A.get=()=>get(arenaId);let initial;
  C.beginBattle=(units,...args)=>{initial=units;return begin(units,...args);};
  h.rules.CLASSES.Wizard.base.agility=30000;h.window.RemnantCompanions.CATALOG.samaira.base.agility=20000;h.window.Math.random=()=>.1;
  h.$('#continue-character').click();const w=h.window.RemnantGame.exploration;w.enterZone(zone);w.interact(boss);for(let i=0;i<65;i++)w.step(1);assert.equal(h.$('#world-modal').hidden,false);h.$('#world-fight').click();await h.ready();
  const main=initial.find(a=>a.id==='hero'),companion=initial.find(a=>a.companionId==='samaira'),ally=initial.find(a=>a.id===npc);
  assert.equal(h.window.RemnantGame.arena.id,arenaId);assert.ok(ally);assert.ok(companion);for(const unit of [main,companion,ally])for(const o of h.window.RemnantGame.arena.obstacles)assert.ok(o.r?Math.hypot(unit.x-o.x,unit.y-o.y)>=o.r+.35:!(unit.x>o.x-.35&&unit.x<o.x+o.w+.35&&unit.y>o.y-.35&&unit.y<o.y+o.h+.35),unit.id+' spawns in terrain');for(let i=0;i<initial.length;i++)for(const other of initial.slice(i+1))assert.ok(Math.hypot(initial[i].x-other.x,initial[i].y-other.y)>=.78,`${initial[i].id} overlaps ${other.id}`);
  const before={x:main.x,y:main.y};await h.act('move',{x:5.5,y:7.5});assert.ok(Math.hypot(main.x-before.x,main.y-before.y)>.9);h.$('#end-turn').click();await h.ready();assert.match(h.$('#hero-name').textContent,/Samaira/);
  const start={x:companion.x,y:companion.y},distance=Math.hypot(start.x-ally.x,start.y-ally.y),dx=(start.x-ally.x)/distance,dy=(start.y-ally.y)/distance;
  await h.act('move',{x:start.x+dx,y:start.y+dy});assert.ok(Math.hypot(companion.x-start.x,companion.y-start.y)>.9);assert.equal(companion.action,true);
  // The NPC must also find a route on its automatic turn.
  const npcStart={x:ally.x,y:ally.y};for(let i=0;i<3&&ally.turnCount===0;i++){h.$('#end-turn').click();await h.ready();}assert.ok(ally.turnCount>0);assert.ok(Math.hypot(ally.x-npcStart.x,ally.y-npcStart.y)>.1);h.$('#restart').click();await h.ready();const freshCompanion=initial.find(a=>a.companionId==='samaira'),freshNPC=initial.find(a=>a.id===npc);assert.ok(Math.hypot(freshCompanion.x-freshNPC.x,freshCompanion.y-freshNPC.y)>=1.1);
 }finally{h.dom.window.close();}
});

for(const standalone of [false,true])test(`a cave encounter spawns outside rock walls and the enemy can act (${standalone?'offline':'web'})`,async()=>{
 const zoneId='mawles-cave',arenaId='cave-veins';
 const saved={version:10,inventoryVersion:1,name:'Astra',classId:'Wizard',level:34,ranks:{},
  opening:{completed:true,index:4},world:{zoneId}};
 const h=setup({create:false,battle:false,standalone,saved});
 try{
  const {RemnantGame:game,RemnantArenas:A,RemnantCombat:C}=h.window;
  const begin=C.beginBattle;
  let party;
  C.beginBattle=(units,...args)=>{party=units;return begin(units,...args);};
  A.chooseForZone=()=>arenaId;
  h.rules.CLASSES.Wizard.base.agility=30000;
  h.window.Math.random=()=>.01;
  h.$('#continue-character').click();
  const group=game.exploration.zone.encounters.find(e=>e.id==='cave-pack-0');
  game.launchEncounter({...group,zoneId});
  await h.ready();

  assert.equal(game.arena.id,arenaId);
  const blocked=A.blocksPoint(game.arena.obstacles,{x:10.5,y:5},.35);
  assert.ok(blocked,'the original enemy slot is inside a rock wall');
  const enemy=party.find(unit=>unit.team==='enemy');
  const start={x:enemy.x,y:enemy.y};
  assert.equal(A.blocksPoint(game.arena.obstacles,start,.35),false,'enemy spawns outside the wall');
  h.$('[data-initiative-unit="'+enemy.id+'"]').click();
  assert.match(h.$('#target-panel').textContent,/Độc Khổng Xà/);
  await h.act('move',{x:9.5,y:7.5});
  const health=enemy.hp;
  await h.act('attack',enemy.id);
  assert.ok(enemy.hp<health,'the player can hit the relocated enemy');

  h.$('#restart').click();
  await h.ready();
  const freshEnemy=party.find(unit=>unit.team==='enemy');
  assert.equal(A.blocksPoint(game.arena.obstacles,freshEnemy,.35),false,'restart also places the enemy safely');
  h.$('#end-turn').click();
  await h.ready();
  assert.ok(freshEnemy.turnCount>0);
  assert.ok(Math.hypot(freshEnemy.x-start.x,freshEnemy.y-start.y)>.1,'enemy can move from its spawn');
 }finally{h.dom.window.close();}
});
