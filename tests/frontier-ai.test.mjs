import test from 'node:test';
import assert from 'node:assert/strict';
import {setup,until} from './helpers.mjs';
for(const type of ['frontierThief','greatBear'])test(`${type} actually relocates next to its target before resolving its attack, pays mana and starts cooldown`,async()=>{
 const h=setup({create:false,battle:false,saved:{version:10,inventoryVersion:1,name:'Kiểm Tra',classId:'Wizard',level:25,xp:0,ranks:{},opening:{completed:true,index:4},world:{zoneId:'frontier'}}});
 try{const C=h.window.RemnantCombat,N=h.window.RemnantNPCSkills,actors=[],casts=[],make=C.makeActor,resolve=C.resolveCast;C.makeActor=(...args)=>{const a=make(...args);actors.push(a);return a;};C.resolveCast=(source,skill,targets,ctx,...args)=>{const result=resolve(source,skill,targets,ctx,...args);if(skill.teleportToTarget)casts.push({source,skill,result,mana:source.mana,distance:Math.hypot(source.x-targets[0].x,source.y-targets[0].y),stun:targets[0].statuses.stun});return result;};h.rules.CLASSES.Wizard.base.agility=10000;h.rules.CLASSES.Wizard.base.health=10000;h.$('#continue-character').click();h.window.RemnantGame.navigate('exploration');const w=h.window.RemnantGame.exploration,group={id:'frontier-ai',name:'Thử kỹ năng',x:w.position.x,y:w.position.y,members:[{type,level:25,fullStrength:true}]};w.zone.encounters.push(group);h.window.RemnantGame.launchEncounter({...group,zoneId:'frontier'});await h.ready();const hero=actors.findLast(a=>a.id==='hero'),enemy=actors.findLast(a=>a.id==='guard'),before=enemy.mana;hero.x=12;hero.y=6;enemy.x=8.5;enemy.y=6;enemy.baseStats.accuracy=100000;h.window.Math.random=()=>.001;h.$('#end-turn').click();await until(()=>casts.length>0);const cast=casts[0];assert.ok(cast.distance<=1.01);assert.ok(enemy.x>10);const support=enemy.kit.find(skill=>skill.type==='bonus');const supportPaid=enemy.bonus?0:support.cost;assert.equal(cast.mana,before-supportPaid-cast.skill.cost);assert.ok(h.rules.cooldownRemaining(enemy.cooldowns[cast.skill.id],enemy.turnCount)>0);assert.equal(cast.result.hits,1);assert.equal(cast.skill.leap,type==='greatBear'?true:undefined);if(type==='greatBear')assert.ok(cast.stun);assert.equal(N.usable(enemy,cast.skill),false);
 }finally{h.dom.window.close();}
});

test('ranged enemies step out of melee and cast from within their own firing range',async()=>{
 const h=setup({create:false,battle:false,saved:{version:10,inventoryVersion:1,name:'Kiểm Tra',classId:'Fighter',level:25,ranks:{},opening:{completed:true,index:4},world:{zoneId:'frontier'}}});
 try{
  const C=h.window.RemnantCombat,make=C.makeActor,resolve=C.resolveCast,actors=[],casts=[];
  C.makeActor=(...args)=>{const a=make(...args);actors.push(a);return a;};
  C.resolveCast=(source,skill,targets,ctx,...args)=>{
   if(source.foeType==='frontierArcher'&&targets.length)casts.push({skill,distance:Math.hypot(source.x-targets[0].x,source.y-targets[0].y)});
   return resolve(source,skill,targets,ctx,...args);
  };
  h.rules.CLASSES.Fighter.base.agility=10000;
  h.rules.CLASSES.Fighter.base.health=10000;
  h.$('#continue-character').click();
  h.window.RemnantGame.navigate('exploration');
  const w=h.window.RemnantGame.exploration;
  const group={id:'ranged-ai',name:'Thử giữ tầm',x:w.position.x,y:w.position.y,members:[{type:'frontierArcher',level:21}]};
  w.zone.encounters.push(group);
  h.window.RemnantGame.launchEncounter({...group,zoneId:'frontier'});
  await h.ready();
  const hero=actors.findLast(a=>a.id==='hero'),archer=actors.findLast(a=>a.foeType==='frontierArcher');
  Object.assign(hero,{x:12,y:6});Object.assign(archer,{x:11,y:6});
  h.$('#end-turn').click();
  await until(()=>casts.length>0);
  assert.ok(casts[0].distance>2.5,'the archer moved out of melee');
  assert.ok(casts[0].distance<=casts[0].skill.range,'the archer stayed in firing range');
 }finally{h.dom.window.close();}
});
