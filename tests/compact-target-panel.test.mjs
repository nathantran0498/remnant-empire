import test from 'node:test';
import assert from 'node:assert/strict';
import {setup} from './helpers.mjs';

for(const standalone of [false,true])for(const ranked of [false,true])test(`compact target panel keeps resources, hit chance, both effect groups and all skill tooltips (${ranked?'ranked':'world'}, ${standalone?'packaged':'modules'})`,async()=>{
 const h=setup({create:false,battle:false,standalone,saved:{version:10,name:'Astra',classId:'Fighter',level:35,relz:10000,ranks:{},opening:{completed:true,index:4}}});try{
  const C=h.window.RemnantCombat,G=h.window.RemnantGame,all=[],make=C.makeActor,start=C.startTurn;let ctx;
  C.makeActor=(...args)=>{const a=make(...args);all.push(a);return a;};C.startTurn=(a,c)=>{ctx=c;return start(a,c);};h.rules.CLASSES.Fighter.base.agility=100000;
  h.$('#continue-character').click();
  if(ranked){const p=JSON.parse(h.window.localStorage.getItem('remnant-character-v4'));h.window.RemnantRanked.match(p,()=>.1);h.window.localStorage.setItem('remnant-character-v4',JSON.stringify(p));h.$('#continue-character').click();G.navigate('ranked');h.$('#ranked-match').click();}else G.navigate('battle');
  await h.ready();const enemy=all.findLast(a=>a.team==='enemy'),hero=all.findLast(a=>a.id==='hero');assert.ok(enemy&&ctx);
  C.applyEffect(enemy,enemy,{type:'armorWard',power:.15,turns:2},ctx,{roll:false});C.applyEffect(hero,enemy,{type:'poison',turns:3},ctx,{roll:false});enemy.shield=17;
  h.$(`[data-initiative-unit="${enemy.id}"]`).click();const panel=h.$('#target-panel'),style=h.window.getComputedStyle(panel);assert.equal(panel.hidden,false);assert.equal(style.width,'236px');assert.equal(style.padding,'10px');
  const portrait=h.$('#target-panel .target-icon'),square=h.window.getComputedStyle(portrait);assert.equal(square.width,'36px');assert.equal(square.height,'36px');
  assert.equal(h.$('#target-panel h3').textContent,enemy.name);assert.match(h.$('#target-panel .target-top small').textContent,new RegExp('Lv\\.\\s*'+enemy.level));assert.match(h.$('[data-target-hp]').textContent,new RegExp(enemy.hp+' / '+enemy.maxhp+' \\+17'));assert.ok(h.$('[data-target-mana]').textContent.includes('/'));
  assert.equal(panel.querySelectorAll('.target-resource .resource-icon').length,2);assert.match(h.$('[data-target-hit-chance]').textContent,/^\d+%$/);
  assert.ok(panel.querySelector('[data-effect-polarity="positive"] [data-effect="armorWard"]'));assert.ok(panel.querySelector('[data-effect-polarity="negative"] [data-effect="poison"]'));
  const tiles=[...panel.querySelectorAll('.target-skill')];assert.equal(tiles.length,ranked?5:4);for(const tile of tiles.filter(t=>t.dataset.skillId)){tile.dispatchEvent(new h.window.MouseEvent('mouseover',{bubbles:true}));assert.equal(h.$('#game-tooltip').hidden,false);assert.ok(h.$('#game-tooltip-content').textContent.length>15);tile.dispatchEvent(new h.window.MouseEvent('mouseout',{bubbles:true}));}
  portrait.dispatchEvent(new h.window.MouseEvent('mouseover',{bubbles:true}));assert.equal(h.$('#game-tooltip').hidden,false);assert.match(h.$('#game-tooltip-content').textContent,/Sức mạnh/);portrait.dispatchEvent(new h.window.MouseEvent('mouseout',{bubbles:true}));h.$('.target-close').click();assert.equal(panel.hidden,true);
 }finally{await new Promise(resolve=>setTimeout(resolve,20));h.window.close();}
});
