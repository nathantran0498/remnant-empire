import test from 'node:test';
import assert from 'node:assert/strict';
import {setup,until} from './helpers.mjs';
const fixture=()=>({version:10,inventoryVersion:1,name:'Astra',classId:'Fighter',level:30,ranks:{},opening:{completed:true,index:4},companions:{activeId:'sativa',roster:{sativa:{level:30,ranks:{'sativa-poison':1,'sativa-curse':1,'sativa-parasite':1},loadout:['sativa-poison','sativa-curse','sativa-parasite']}}}});
for(const standalone of [false,true])test(`target chance uses current controlled actor, live stats, integer percent and independent100% effects (${standalone?'offline':'module'})`,async()=>{
 const h=setup({create:false,battle:false,standalone,saved:fixture()});try{
  const C=h.window.RemnantCombat,actors=[],make=C.makeActor,start=C.startTurn;let ctx;
  C.makeActor=(...args)=>{const a=make(...args);actors.push(a);return a;};C.startTurn=(a,c)=>{ctx=c;return start(a,c);};
  h.rules.CLASSES.Fighter.base.agility=30000;h.window.RemnantCompanions.CATALOG.sativa.base.agility=20000;
  h.$('#continue-character').click();h.window.RemnantGame.navigate('battle');await h.ready();
  const a=actors.findLast(a=>a.id==='hero'),sativa=actors.findLast(a=>a.companionId==='sativa'),b=actors.filter(a=>a.team==='enemy').slice(-3)[0];
  a.baseStats.accuracy=20;sativa.baseStats.accuracy=10;b.baseStats.evasion=10;
  const select=()=>h.$(`[data-initiative-unit="${b.id}"]`).click(),value=()=>h.$('[data-target-hit-chance]')?.textContent;
  select();assert.equal(value(),'66%');assert.equal(h.$('.target-hit-chance').hidden,false);
  C.applyEffect(b,a,{type:'blind',turns:2,power:.25},ctx,{roll:false});await until(()=>value()==='60%');
  C.applyEffect(b,b,{type:'evasionBuff',turns:2,amount:10},ctx);await until(()=>value()==='42%');
  delete b.buffs.evasionBuff;delete a.statuses.blind;b.baseStats.evasion=0;ctx.emit('stats',{target:b});await until(()=>value()==='100%');
  b.baseStats.evasion=1e9;ctx.emit('stats',{target:b});await until(()=>value()==='0%');
  b.baseStats.evasion=40;
  h.$('#end-turn').click();await h.ready();select();assert.equal(value(),'20%');
  h.$('[data-id="sativa-curse"]').click();assert.equal(value(),'100%');assert.equal(h.$('[data-target-hit-skill]').textContent,'Nguyền Rủa');
  h.$('[data-id="sativa-parasite"]').click();assert.equal(value(),'100%');
  // An attached guaranteed on-hit effect does not make the damaging attack guaranteed.
  const node=h.window.RemnantCompanions.SATIVA_NODES.find(n=>n.id==='sativa-poison'),get=node.get;node.get=r=>{const skill=get(r);return {...skill,status:{...skill.status,chance:100,requiresHit:true}};};
  h.$('[data-id="sativa-poison"]').click();assert.equal(value(),'20%');assert.equal(h.$('[data-target-hit-skill]').textContent,'Độc Chú');
  h.$('.target-close').click();assert.equal(h.$('#target-panel').hidden,true);assert.equal(h.$('[data-target-hit-chance]'),null);
 }finally{h.dom.window.close();}
});
