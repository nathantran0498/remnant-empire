import test from 'node:test';
import assert from 'node:assert/strict';
import {setup} from './helpers.mjs';
import {runtimeHasAsset} from './runtime-assets.mjs';
const names=['siphon','pressure','taunt','feint','opening','shatter','riposte'];
const fixture=()=>({version:10,inventoryVersion:1,name:'Thử Bruno',classId:'Fighter',level:105,opening:{completed:true},companions:{version:2,activeId:'bruno',roster:{bruno:{unlocked:true,level:65,xpVersion:2,ranks:Object.fromEntries(names.map(key=>['bruno-'+key,7])),loadout:['siphon','taunt','feint','riposte'].map(key=>'bruno-'+key)}}}});
for(const standalone of [false,true])test(`Bruno advanced tree, square icons, pure utility taunt, smoke and riposte work in actual combat (${standalone?'bundle':'modules'})`,async()=>{
 const h=setup({create:false,battle:false,standalone,saved:fixture()});try{
 const actors=[],C=h.window.RemnantCombat,make=C.makeActor;C.makeActor=(...args)=>{const unit=make(...args);actors.push(unit);return unit;};h.window.RemnantCompanions.CATALOG.bruno.base.agility=30000;h.rules.CLASSES.Fighter.base.agility=20000;
 h.$('#continue-character').click();h.window.RemnantGame.navigate('companions');h.$('.companion-open[data-companion="bruno"]').click();assert.equal(h.window.document.querySelectorAll('.companion-node').length,15);assert.ok(runtimeHasAsset('skill-bruno-extra.webp'));
 for(const key of names){const row=h.$(`[data-companion-skill="bruno-${key}"]`);assert.ok(row);const icon=row.querySelector('svg'),href=icon.querySelector('image').getAttribute('href'),view=icon.getAttribute('viewBox').split(' ').map(Number);assert.ok(href.endsWith('skill-bruno-extra.webp'));assert.equal(view[2],view[3]);row.click();assert.doesNotMatch(h.$('#companion-skill-detail').textContent,/NaN|undefined/);}
 h.window.RemnantGame.navigate('battle');await h.ready();const a=actors.findLast(a=>a.companionId==='bruno'),enemies=actors.filter(a=>a.team==='enemy').slice(-3),b=enemies[0],c=enemies[1];Object.assign(a,{x:3.2,y:9.5,mana:400,maxMana:400});a.baseStats.energy=400;a.baseStats.critChance=0;
 for(const [i,e]of enemies.entries()){Object.assign(e,{x:i===0?4.2:15,y:i===0?9.5:3+i,hp:100000,maxhp:100000,mana:100});e.baseStats.evasion=0;e.baseStats.internalEnergy=0;}h.window.Math.random=()=>0;h.window.RemnantGame.navigate('battle');assert.match(h.$('#hero-name').textContent,/Bruno/);assert.equal(h.$('#skills').children.length,6);
 const hp=b.hp;await h.act('bruno-taunt',b.id);assert.equal(b.hp,hp);assert.ok(b.statuses.brunoTaunt);assert.equal(a.bonus,false);assert.equal(a.mana,337);assert.match(h.$('#log').textContent||h.window.document.body.textContent,/Khiêu/);
 await h.act('bruno-siphon',b.id);assert.equal(b.mana,80);assert.equal(a.mana,300);
 a.action=true;h.window.RemnantGame.navigate('battle');await h.act('bruno-feint',b.id);assert.equal(a.brunoClouds.length,1);assert.ok(b.statuses.brunoBlur);
 a.bonus=true;h.window.RemnantGame.navigate('battle');await h.act('bruno-riposte',a.id);assert.ok(a.buffs.brunoRiposte);
 // The same targeting rule must disable a player's confirmation against another enemy.
 C.applyEffect(b,a,{type:'brunoTaunt',turns:2,power:.15}, {actors:[a,b,c]},{roll:false});a.action=true;delete a.cooldowns['bruno-siphon'];h.window.RemnantGame.navigate('battle');h.$('[data-id="bruno-siphon"]').click();h.$(`[data-unit="${c.id}"]`).click();h.$(`[data-unit="${c.id}"]`).click();assert.equal(h.$('#confirm').disabled,true);assert.match(h.$('#popover-detail').textContent,/Khiêu Khích/);
 }finally{h.window.close();}
});
