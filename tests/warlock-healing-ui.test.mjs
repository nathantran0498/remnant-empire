import test from 'node:test';
import assert from 'node:assert/strict';
import {setup} from './helpers.mjs';
for(const standalone of [false,true])test(`saved Warlock casts Hút Hồn and the combat HP display receives both heals (${standalone?'offline':'module'})`,async()=>{
 const p={version:10,inventoryVersion:1,name:'Huyết Ước',classId:'Warlock',level:30,ranks:{'warlock-armor':1,'warlock-covenant':5,'warlock-drain':5},opening:{completed:true,index:4},loadout:['warlock-drain',null,null,null]};const h=setup({create:false,battle:false,saved:p,standalone});
 try{const actors=[],C=h.window.RemnantCombat,make=C.makeActor,resolve=C.resolveCast,heals=[];let immediateHp;C.makeActor=(...args)=>{const actor=make(...args);actors.push(actor);return actor;};
  C.resolveCast=(a,s,t,ctx,...rest)=>{const result=resolve(a,s,t,{...ctx,emit(type,data){if(type==='heal'&&data.target.id==='hero')heals.push({amount:data.amount,kind:data.kind});ctx.emit(type,data);}},...rest);h.window.queueMicrotask(()=>{immediateHp=h.$('#hero-hp').textContent;});return result;};
  h.rules.CLASSES.Warlock.base.agility=10000;h.$('#continue-character').click();await h.ready();const hero=actors.findLast(a=>a.id==='hero'),target=actors.findLast(a=>a.id==='guard');hero.hp=20;hero.x=target.x-1.1;hero.y=target.y;target.shield=100000;
  await h.act('warlock-drain','guard');assert.deepEqual(heals,[{amount:3,kind:'lifesteal'},{amount:5,kind:'drain'}]);assert.equal(hero.hp,28);assert.ok(immediateHp.startsWith('28 /'),'HP must update immediately, before the impact animation finishes');assert.ok(h.$('#hero-hp').textContent.startsWith('28 /'));
 }finally{h.dom.window.close();}
});
