import {openLocations} from './helpers.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {model} from './model.mjs';
import {setup} from './helpers.mjs';
const {R,P}=model();
test('XP gaps increase every five levels and accelerate at each ten-level band',()=>{
 for(const [lv,threshold,reward] of [[1,100,12],[5,280,24],[6,340,27],[10,580,36],[11,657,39],[20,1435,51],[30,2660,63],[40,4295,75],[50,6380,84],[59,8685,90],[64,10143,96]]){
  assert.equal(R.xpRequired(lv),threshold);
  assert.equal(R.xpForMonster(lv),reward);
 }
 const gaps=[45,60,77,94,113,132,153,174,197,220,245,270,297,324,353,382,413,444,477,510,545];
 for(let lv=2;lv<R.MAX_LEVEL;lv++){
  assert.equal(R.xpRequired(lv)-R.xpRequired(lv-1),gaps[Math.floor((lv-1)/5)],`Lv${lv}`);
 }
 assert.equal(R.xpRequired(R.MAX_LEVEL),0);
 assert.equal(R.xpForMonster(0),3);
});
test('every legacy within-level XP value still fits the current threshold',()=>{
 for(let level=1;level<R.MAX_LEVEL;level++){
  const xp=100+45*(level-1+Math.floor(level/10))-1;
  const p=P.normalizeProgress({version:10,classId:'Fighter',level,xp});
  assert.equal(p.level,level);
  assert.equal(p.xp,xp);
 }
});
test('old saved XP carries through the new thresholds without loss and awards the appropriate skill budget',()=>{
 const p=P.normalizeProgress({version:10,classId:'Fighter',level:1,xp:280,ranks:{'fighter-strike':1},loadout:['fighter-strike',null,null],equipment:{weapon:'Fighter-weapon-Common-0'},world:{materials:{wood:2}}});
 assert.equal(p.level,3);assert.equal(p.xp,35);assert.equal(P.skillPoints(p),2);assert.equal(p.ranks['fighter-strike'],1);assert.equal(p.equipment.weapon,undefined);assert.equal(p.world.materials.wood,2);assert.equal(P.normalizeProgress(p).xp,35);
});
test('every sidebar menu offers return to the same ongoing arena without resetting combat state',async()=>{
 const h=setup({classId:'Wizard',level:5,battle:false});try{
 h.learnNode('wizard-fire');openLocations(h);h.$('[data-region="solgaard"]').click();h.$('[data-zone="irrowa"]').click();const world=h.window.RemnantGame.exploration;world.interact('chief-5');for(let i=0;i<30;i++)world.step(1);h.$('#world-fight').click();await h.ready();await h.act('move',{x:8,y:7.5});await h.act('wizard-fire','guard');
 const snapshot=()=>JSON.stringify({hp:h.$('#hero-hp').textContent,mana:h.$('#hero-mp').textContent,move:h.$('#move-state').textContent,action:h.$('#action-state').textContent,bonus:h.$('#bonus-state').textContent,round:h.$('#round').textContent,cooldown:h.$('[data-id="wizard-fire"]').dataset.cooldown,position:h.pointOf('hero'),foes:[...h.window.document.querySelectorAll('[data-unit]')].map(n=>n.getAttribute('aria-label')),xp:JSON.parse(h.window.localStorage.getItem('remnant-character-v4')).xp});
 const before=snapshot();for(const menu of ['character','skills','inventory','quests']){h.$(`[data-view="${menu}"]`).click();assert.equal(h.$(`#${menu}-view`).hidden,false);assert.equal(h.$('#battle-return-bar').hidden,false);assert.equal(h.$('#battle-view').hidden,true);openLocations(h);assert.equal(h.$('#exploration-view').hidden,true);assert.equal(h.$('#battle-return-bar').hidden,false);h.$('#resume-battle').click();assert.equal(h.$('#battle-view').hidden,false);assert.equal(h.$('#battle-return-bar').hidden,true);assert.equal(snapshot(),before);}
 h.$('[data-view="character"]').click();h.$('#workspace-change-character').click();assert.equal(h.$('#close-creator').textContent,'Quay lại trận chiến');h.$('#close-creator').click();assert.equal(h.$('#battle-view').hidden,false);assert.equal(snapshot(),before);
 }finally{h.dom.window.close();}
});
test('return control resumes Solgaard after the opening and works for combat in the offline build',async()=>{
 const h=setup({battle:false,standalone:true});try{assert.equal(h.$('#battle-return-bar').hidden,false);assert.match(h.$('#resume-battle').textContent,/thám hiểm/);h.window.RemnantGame.navigate('battle');await h.ready();h.$('[data-view="quests"]').click();assert.equal(h.$('#battle-return-bar').hidden,false);h.$('#resume-battle').click();assert.equal(h.$('#battle-view').hidden,false);assert.equal(h.$('#battle-return-bar').hidden,true);}finally{h.dom.window.close();}
});

test('every sidebar menu resumes the current exploration zone without reopening locations or changing visit progress',()=>{
 for(const zone of ['solgaard','irrowa']){const h=setup({battle:false});try{openLocations(h);h.$('[data-region="solgaard"]').click();h.$(`[data-zone="${zone}"]`).click();const world=h.window.RemnantGame.exploration;
 if(zone==='irrowa'){world.interact('wood-0');for(let n=0;n<30;n++)world.step(1);assert.ok(world.state.collected.includes('wood-0'));world.complete('wolves-1');}
 const p=world.position;world.go({x:p.x+.5,y:p.y});world.step(1.1);const snapshot=()=>JSON.stringify({zone:world.currentZone,position:world.position,camera:world.camera,seeds:world.state.seeds,collected:world.state.collected,defeated:world.state.defeated,materials:world.state.materials,relz:JSON.parse(h.window.localStorage.getItem('remnant-character-v4')).relz});const before=snapshot();
 for(const menu of ['character','skills','inventory','quests']){h.$(`[data-view="${menu}"]`).click();assert.equal(h.$('#exploration-view').hidden,true);assert.equal(h.$('#battle-return-bar').hidden,false);assert.match(h.$('#resume-battle').textContent,/Quay lại thám hiểm/);assert.ok(h.$('#battle-return-status').textContent.includes(world.zone.name));h.$('#resume-battle').click();assert.equal(h.$('#exploration-view').hidden,false);assert.equal(h.$('#battle-return-bar').hidden,true);assert.equal(h.$('#location-drawer').hidden,true);assert.equal(h.$('#world-modal').hidden,true);assert.equal(h.$('#world-minimap').hidden,true);assert.equal(snapshot(),before);}
 }finally{h.dom.window.close();}}
});
test('offline menus resume exploration directly after leaving a battle, rather than returning to the old arena',()=>{
 const h=setup({battle:false,standalone:true});try{openLocations(h);h.$('[data-region="solgaard"]').click();h.$('[data-zone="irrowa"]').click();const world=h.window.RemnantGame.exploration;world.interact('wolves-1');for(let n=0;n<30;n++)world.step(1);h.$('#world-fight').click();h.$('#leave-battle').click();assert.equal(h.$('#exploration-view').hidden,false);const seed=world.state.seeds.irrowa,position=JSON.stringify(world.position);h.$('[data-view="quests"]').click();assert.match(h.$('#resume-battle').textContent,/thám hiểm/);h.$('#resume-battle').click();assert.equal(h.$('#battle-view').hidden,true);assert.equal(h.$('#exploration-view').hidden,false);assert.equal(h.$('#location-drawer').hidden,true);assert.equal(world.state.seeds.irrowa,seed);assert.equal(JSON.stringify(world.position),position);}finally{h.dom.window.close();}
});
