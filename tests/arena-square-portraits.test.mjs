import test from 'node:test';
import assert from 'node:assert/strict';
import {model} from './model.mjs';
import {setup} from './helpers.mjs';
test('every combat portrait has a real portrait source; companion splash art and creator 4:3 art remain intact',()=>{
 const {Art:A,CP,W,N}=model();
 for(const id of Object.keys(CP.CATALOG)){
  const s=A.combatPortrait({companionId:id,classId:CP.CATALOG[id].classId});assert.match(s,/companion-combat-portrait/);assert.ok(s.includes('companion-portrait-'+id));assert.doesNotMatch(s,/--actor-ratio:/);
 }
 for(const unit of [...Object.keys(W.FOES).map(foeType=>({foeType})),N.companion('mickey'),N.companion('ivan'),{id:'future-npc',kind:'npc'}]){
  const s=A.combatPortrait(unit);assert.match(s,/actor-portrait/);assert.doesNotMatch(s,/--actor-ratio:/);if(s.startsWith('<svg'))assert.match(s,/preserveAspectRatio="xMidYMid slice"/);
 }
 for(const classId of A.CLASS_ROWS)for(const gender of ['male','female']){const s=A.combatPortrait({classId,gender});const box=s.match(/viewBox="([^"]+)/)[1].split(' ').map(Number);assert.equal(box[2],box[3]);assert.ok(A.portraitHTML({classId,gender}).includes('class-portrait'));}
});
for(const standalone of [false,true])test(`companion, quest NPC and enemy portraits stay square in initiative, target and controlled panels (${standalone?'packaged':'modules'})`,async()=>{
 const m=model(),J=m.J,entries={};for(const id of [...J.CHAIN,...J.SUPPLY_CHAIN,...J.FOREST_CHAIN]){entries[id]={status:id==='forest-vargan'?'active':'completed',completed:id==='forest-vargan'?0:1,count:0};if(id==='forest-vargan')break;}
 const h=setup({create:false,battle:false,standalone,saved:{version:10,name:'Astra',classId:'Wizard',level:35,ranks:{},opening:{completed:true},quests:{entries},world:{zoneId:'irrowa',seeds:{irrowa:2}},companions:{activeId:'samaira',roster:{samaira:{unlocked:true,level:35,ranks:{},loadout:[]}}}}});try{
  const {RemnantGame:G,RemnantCombat:C,RemnantCompanions:CP}=h.window,all=[],make=C.makeActor;C.makeActor=(...args)=>{const a=make(...args);all.push(a);return a;};h.rules.CLASSES.Wizard.base.agility=100000;CP.CATALOG.samaira.base.agility=80000;
  h.$('#continue-character').click();G.navigate('exploration');const e=G.exploration.zone.encounters.find(e=>e.id==='alpha-5');G.launchEncounter({...e,zoneId:'irrowa'});await h.ready();
  const sam=all.findLast(a=>a.companionId==='samaira'),mickey=all.findLast(a=>a.id==='mickey'),boss=all.findLast(a=>a.foeType==='alpha');assert.ok(sam&&mickey&&boss);
  const square=node=>{const css=h.window.getComputedStyle(node);assert.equal(css.width,css.height);assert.ok(parseFloat(css.width)>0);};
  for(const unit of [sam,mickey,boss]){
   const token=h.$(`[data-initiative-unit="${unit.id}"]`);square(token.querySelector('.token-icon'));token.click();if(unit===sam){square(h.$('.arena-portrait'));assert.ok(h.$('#portrait-icon .companion-portrait-samaira'));h.$('[data-initiative-unit="hero"]').click();continue;}const target=h.$('#target-panel .target-icon');square(target);assert.ok(target.querySelector('.actor-portrait'));
   if(unit===mickey)assert.equal(target.querySelector('.actor-portrait').getAttribute('preserveAspectRatio'),'xMidYMid slice');
  }
  square(h.$('.arena-portrait'));h.$('#end-turn').click();await h.ready();assert.equal(h.$('#hero-name').textContent,'Samaira Raven');square(h.$('.arena-portrait'));assert.ok(h.$('#portrait-icon .companion-portrait-samaira'));const portrait=h.$('#portrait-icon .companion-portrait-art');assert.match(h.window.getComputedStyle(portrait).backgroundImage,/companion-samairaportrait/);
 }finally{h.window.close();}
});
