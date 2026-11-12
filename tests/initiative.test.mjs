import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
import {setup,until} from './helpers.mjs';

test('each actor rolls an inclusive D20 once and adds combat Agility as displayed; a slower actor can win',()=>{
 const {R,C}=model(),fast=C.makeActor({...R.statsFor('Rogue',1),agility:18.8},{id:'fast'}),slow=C.makeActor({...R.statsFor('Paladin',1),agility:6.4},{id:'slow'}),actors=[fast,slow],rolls=[0,.999999];let calls=0;const order=R.rollInitiative(actors,()=>{calls++;return rolls.shift();});assert.equal(calls,2);assert.deepEqual(plain(fast.initiative),{roll:1,agility:18,total:19});assert.deepEqual(plain(slow.initiative),{roll:20,agility:6,total:26});assert.deepEqual(Array.from(order,a=>a.id),['slow','fast']);assert.deepEqual(actors.map(a=>a.id),['fast','slow']);
});
test('tied totals prefer higher Agility then stable actor order; sorting never rerolls or changes frozen scores',()=>{
 const {R}=model(),a={id:'a',agility:10},b={id:'b',agility:20},c={id:'c',agility:10},rolls=[.999999,.45,.999999];const order=R.rollInitiative([a,b,c],()=>rolls.shift());assert.equal(a.initiative.total,30);assert.equal(b.initiative.total,30);assert.equal(c.initiative.total,30);assert.deepEqual(Array.from(order,a=>a.id),['b','a','c']);a.agility=999;b.agility=1;assert.deepEqual(Array.from(R.turnOrder([a,b,c]),a=>a.id),['b','a','c']);assert.equal(a.initiative.agility,10);
});
test('before combat previews consume no initiative rolls; a battle rolls once, rounds and menus preserve it, restart rerolls',async()=>{
 const h=setup({battle:false});try{let calls=0;const roll=h.rules.rollInitiative;h.rules.rollInitiative=(...args)=>{calls++;return roll(...args);};const dice=[.999999,0,0,0];h.window.Math.random=()=>dice.shift()??.999999;
 h.$('[data-view="skills"]').click();h.$('[data-view="character"]').click();assert.equal(calls,0);await h.ready();assert.equal(calls,1);const tokens=()=>[...h.window.document.querySelectorAll('#turns .turn-token')],snapshot=()=>tokens().map(t=>[t.dataset.initiativeUnit,t.dataset.initiativeRoll,t.dataset.initiativeTotal]);const initial=snapshot();assert.equal(initial[0][0],'hero');assert.equal(initial[0][1],'20');assert.equal(initial[0][2],'30');assert.match(tokens()[0].dataset.tooltip,/D20 20 \+ Nhanh nhẹn 10 = 30/);
 for(const view of ['skills','inventory','quests','character']){h.$(`[data-view="${view}"]`).click();h.$('#resume-battle').click();assert.deepEqual(snapshot(),initial);assert.equal(calls,1);}for(let round=2;round<=3;round++){h.$('#end-turn').click();await until(()=>h.$('#round').textContent===String(round).padStart(2,'0')&&!h.$('#end-turn').disabled);assert.deepEqual(snapshot(),initial);assert.equal(calls,1);}
 h.$('#restart').click();await h.ready();assert.equal(calls,2);assert.ok(tokens().every(t=>t.dataset.initiativeRoll==='20'));assert.equal(tokens()[0].dataset.initiativeUnit,'archer');assert.notDeepEqual(snapshot(),initial);
 }finally{h.dom.window.close();}
});
test('standalone battle uses the same saved D20 totals while the effect section remains immediately after the action controls',async()=>{
 const h=setup({battle:false,standalone:true});try{await h.ready();const tokens=[...h.window.document.querySelectorAll('#turns .turn-token')];assert.ok(tokens.every(t=>Number(t.dataset.initiativeRoll)>=1&&Number(t.dataset.initiativeRoll)<=20));const totals=tokens.map(t=>Number(t.dataset.initiativeTotal));assert.deepEqual(totals,[...totals].sort((a,b)=>b-a));assert.equal(h.$('.hero-effects').previousElementSibling,h.$('.command-bottom'));assert.equal(h.window.getComputedStyle(h.$('.hero-effects')).marginTop,'0px');}finally{h.dom.window.close();}
});
