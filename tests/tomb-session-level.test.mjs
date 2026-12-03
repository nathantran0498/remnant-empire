import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
import {setup,until} from './helpers.mjs';

test('every tomb pack, boss and XP reward use the saved entry level after reload',()=>{
 const {W,R}=model();let state=W.normalize({zoneId:W.TOMB_ID,tombLevel:30,seeds:{[W.TOMB_ID]:777},defeated:['tomb-pack-1']});
 for(let n=0;n<3;n++)state=W.normalize(plain(state));const zone=W.visitZone(state);
 for(const group of zone.encounters){const battle=W.encounterForLevel(zone,group,35);assert.ok(battle.members.every(m=>m.level===30));assert.equal(battle.reward,group.members.length*R.xpForMonster(30)*3);}
 assert.ok(!W.normalize({zoneId:'mawles',tombLevel:30}).tombLevel);
 for(const value of [0,-1,NaN,'30',106,31.5])assert.equal(W.normalize({zoneId:W.TOMB_ID,tombLevel:value}).tombLevel,undefined);
});

for(const standalone of [false,true])test(`level-up, checkpoint refresh, reload and fresh tomb entry (${standalone?'bundle':'modules'})`,async()=>{
 const {R}=model(),id='irrawaThreat',raw={version:10,inventoryVersion:1,name:'Tomb level',classId:'Wizard',level:30,xp:R.xpRequired(30)-1,opening:{completed:true},world:{zoneId:'mawles'},quests:{entries:{[id]:{status:'active',count:0,huntVersion:1,levelBand:30}}}};
 let h=setup({create:false,battle:false,standalone,saved:raw});
 const save=()=>JSON.parse(h.window.localStorage.getItem('remnant-character-v4'));
 try{
  h.$('#continue-character').click();h.window.RemnantGame.navigate('exploration');let w=h.window.RemnantGame.exploration;w.enterZone('lake-tomb');assert.equal(w.zone.tombLevel,30);
  let roster;const C=h.window.RemnantCombat,begin=C.beginBattle;C.beginBattle=(units,...args)=>{roster=units;return begin(units,...args)};h.rules.CLASSES.Wizard.base.agility=20000;h.rules.CLASSES.Wizard.base.health=100000;
  h.window.RemnantGame.launchEncounter({...w.zone.encounters[0],zoneId:'lake-tomb'});await h.ready();for(const unit of roster.filter(u=>u.team==='enemy'))unit.hp=0;h.$('#end-turn').click();await until(()=>!h.$('#result').hidden);
  assert.ok(save().level>30);assert.equal(save().quests.entries[id].count,3);h.$('#next-battle').click();assert.equal(w.zone.tombLevel,30);assert.match(h.$('#world-place-level').textContent,/Quái Lv.30/);
  const resumed=save();h.window.close();h=setup({create:false,battle:false,standalone,saved:resumed});h.$('#continue-character').click();h.window.RemnantGame.navigate('exploration');w=h.window.RemnantGame.exploration;
  assert.equal(w.zone.tombLevel,30);assert.ok(h.window.RemnantWorld.encounterForLevel(w.zone,w.zone.encounters[1],resumed.level).members.every(m=>m.level===30));assert.equal(save().world.tombLevel,30);
  w.enterZone('mawles');w.enterZone('lake-tomb');assert.equal(w.zone.tombLevel,resumed.level);assert.equal(w.state.defeated.length,0);
 }finally{h.window.close();}
});
