import test from 'node:test';
import assert from 'node:assert/strict';
import {setup} from './helpers.mjs';
import {model,plain} from './model.mjs';
import {runtimeHasAsset} from './runtime-assets.mjs';
const names=['burden','insight','chaos','speech','dread','memory','surrogate'];
const fixture=()=>({version:10,inventoryVersion:1,name:'Ký ức',classId:'Fighter',level:105,opening:{completed:true},companions:{version:2,activeId:'anastasia',roster:{anastasia:{unlocked:true,level:65,xpVersion:2,ranks:Object.fromEntries(names.map(key=>['anastasia-'+key,7])),loadout:['memory','burden','speech','surrogate'].map(key=>'anastasia-'+key)}}}});
const spell={id:'npc-memory-example',name:'Chém Linh Lực',rank:4,activation:'active',type:'action',kind:'enemy',range:4.5,cost:12,cd:4,damageType:'physical',physical:{min:{base:100,strength:1},max:{base:105,strength:1}},secondary:{type:'magic',min:{innerPower:.65},max:{innerPower:.65}},art:{atlas:'fighter',index:0,rows:3}};
for(const standalone of [false,true])test(`expanded skill tree, square art, slot copy lifecycle and lock preview (${standalone?'bundle':'modules'})`,async()=>{
 const h=setup({create:false,battle:false,standalone,saved:fixture()});
 try{
  const actors=[],C=h.window.RemnantCombat,make=C.makeActor;C.makeActor=(...args)=>{const unit=make(...args);actors.push(unit);return unit;};
  h.window.RemnantCompanions.CATALOG.anastasia.base.agility=30000;h.rules.CLASSES.Fighter.base.agility=20000;
  h.$('#continue-character').click();h.window.RemnantGame.navigate('companions');h.$('.companion-open[data-companion="anastasia"]').click();assert.equal(h.window.document.querySelectorAll('.companion-node').length,15);
  for(const key of names){const row=h.$(`[data-companion-skill="anastasia-${key}"]`);assert.ok(row);assert.ok(row.querySelector('image')?.getAttribute('href').endsWith('skill-anastasia-extra.webp'));row.click();assert.doesNotMatch(h.$('#companion-skill-detail').textContent,/NaN|undefined/);}
  h.window.RemnantGame.navigate('battle');await h.ready();const a=actors.findLast(a=>a.companionId==='anastasia'),enemies=actors.filter(a=>a.team==='enemy').slice(-3),b=enemies[0];Object.assign(a,{x:3.2,y:9.5,mana:400,maxMana:400});a.baseStats.energy=400;
  for(const [i,e]of enemies.entries()){Object.assign(e,{x:i===0?4.2:15,y:i===0?9.5:3+i,hp:100000,maxhp:100000});e.baseStats.evasion=0;e.baseStats.accuracy=0;e.baseStats.internalEnergy=0;e.mana=0;e.kit=[e.basic];}b.kit=[b.basic,plain(spell)];
  h.window.Math.random=()=>0;h.window.RemnantGame.navigate('battle');assert.match(h.$('#hero-name').textContent,/Anastasia/);
  await h.act('anastasia-memory',b.id);assert.ok(b.statuses['mindSkillLock:'+spell.id]);assert.equal(b.cooldowns[spell.id],undefined);assert.ok(h.$('[data-skill-id="npc-memory-example"]').classList.contains('skill-locked'));assert.match(h.$('[data-skill-id="npc-memory-example"]').textContent,/Khóa/);
  const ready=a.cooldowns['anastasia-memory'].readyTurn;assert.equal(h.$('[data-id="anastasia-memory-copy"]'),null);
  h.$('#end-turn').click();await h.ready();h.$('#end-turn').click();await h.ready();assert.match(h.$('#hero-name').textContent,/Anastasia/);
  const copy=h.$('[data-id="anastasia-memory-copy"]');assert.ok(copy);assert.equal(copy.closest('#skills').children.length,6);assert.equal(copy.closest('.skill-slot').parentElement.children[2].querySelector('[data-id]'),copy);
  await h.act('anastasia-memory-copy',b.id);assert.equal(h.$('[data-id="anastasia-memory-copy"]'),null);assert.ok(h.$('[data-id="anastasia-memory"]'));assert.equal(a.cooldowns['anastasia-memory'].readyTurn,ready);assert.equal(b.cooldowns[spell.id],undefined);
 }finally{h.window.close();}
});

test('new atlas is packaged; seven animated motifs and all six status bodies draw finite bounded geometry',()=>{
 const {V,CP,E}=model();assert.ok(runtimeHasAsset('skill-anastasia-extra.webp'));
 const calls=[],g=new Proxy({globalAlpha:1,createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})},{get:(obj,key)=>key in obj?obj[key]:(...args)=>{for(const v of args)if(typeof v==='number')assert.ok(Number.isFinite(v),String(key));calls.push(key);},set:(obj,key,value)=>{obj[key]=value;return true;}});
 for(const node of CP.ANASTASIA_EXTRA_NODES){const skill={...node,...node.get(7)},def=V.describe(skill);assert.equal(def.anastasiaExtra,node.id.slice(10));for(const phase of ['cast','travel','impact'])for(const time of [.1,.5,.9])V.render(g,V.entry(def,{x:1,y:1},{x:3,y:2},phase,0),time,44);}
 assert.ok(calls.length>100);assert.ok(calls.length<20000);
 for(const type of ['mindBurden','mindFatigue','mindSkillLock','stolenMemory','nightmareVessel','nightmareLink']){assert.ok(V.STATUS[type]);assert.ok(V.BODY_STATUS[type]||V.BUFF_BODY[type]);assert.ok(E.describe(type));assert.ok(E.details({type,power:.1,fatigueChance:15,skillName:'Test'}));}
});
