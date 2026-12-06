import test from 'node:test';
import assert from 'node:assert/strict';
import {setup,until} from './helpers.mjs';

test('HP and shields are contiguous, bounded and retain true HP threshold colors',()=>{
 const h=setup({battle:false});
 try{
  const U=h.window.RemnantUI;
  for(const [hp,maxhp,shield,health,barrier,color]of [
   [100,100,0,1,0,'#22c55e'],[50,100,30,.5,.3,'#86efac'],
   [100,100,100,.5,.5,'#22c55e'],[75,100,50,.6,.4,'#22c55e'],
   [30,100,10,.3,.1,'#f59e0b'],[20,100,180,.1,.9,'#ef4444'],
   [0,100,50,0,0,'#ef4444'],[0,0,0,0,0,'#ef4444']
  ]){
   const state=U.healthBarState({hp,maxhp,shield});
   assert.equal(state.health,health);assert.equal(state.barrier,barrier);assert.equal(state.color,color);
   const meter=h.window.document.createElement('div');meter.innerHTML='<i></i>';
   U.renderHealthMeter(meter,{hp,maxhp,shield});
   assert.equal(parseFloat(meter.querySelector('.shield-fill').style.left),health*100);
   assert.equal(parseFloat(meter.querySelector('.shield-fill').style.width),barrier*100);
   assert.equal(meter.querySelector('.shield-fill').hidden,!barrier);
   assert.equal(meter.getAttribute('aria-valuenow'),String(hp));
   const calls=[],g={fillStyle:'',fillRect(...args){calls.push({color:this.fillStyle,args});}};
   U.drawHealthBar(g,{hp,maxhp,shield},10,20,100,5);
   assert.equal(calls[0].color,color);assert.equal(calls[0].args[2],health*100);
   if(barrier){assert.equal(calls[1].color,'#54b6ff');assert.deepEqual(calls[1].args,[10+health*100,20,barrier*100,5]);}
   for(const call of calls)assert.ok(call.args[0]+call.args[2]<=110+1e-8);
  }
  for(const unit of [{hp:-10,maxhp:100,shield:-20},{hp:Infinity,maxhp:NaN,shield:Infinity}]){
   const state=U.healthBarState(unit);assert.ok(Number.isFinite(state.health)&&Number.isFinite(state.barrier));
  }
 }finally{h.dom.window.close();}
});

for(const standalone of [false,true])test(`live shield grants, absorption, breaks and expiry update hero, companion and target meters (${standalone?'packaged':'modules'})`,async()=>{
 const saved={version:10,inventoryVersion:1,name:'Astra',classId:'Wizard',level:30,ranks:{},opening:{completed:true,index:4},companions:{version:2,activeId:'samaira',roster:{samaira:{unlocked:true,level:30}}}};
 const h=setup({create:false,battle:false,saved,standalone});
 try{
  const C=h.window.RemnantCombat,make=C.makeActor,start=C.startTurn,actors=[];let ctx;
  C.makeActor=(...args)=>{const unit=make(...args);actors.push(unit);return unit;};C.startTurn=(unit,context)=>{ctx=context;return start(unit,context);};
  h.rules.CLASSES.Wizard.base.agility=10000;h.$('#continue-character').click();h.window.RemnantGame.navigate('battle');await h.ready();
  const hero=actors.findLast(a=>a.id==='hero'),enemy=actors.findLast(a=>a.team==='enemy'),ally=actors.findLast(a=>a.companionId==='samaira');
  hero.hp=80;hero.maxhp=100;C.shield(hero,hero,30,1,ctx);
  const heroMeter=h.$('#hero-hp-fill').parentElement,blue=()=>heroMeter.querySelector('.shield-fill');
  await until(()=>blue()&&!blue().hidden);assert.match(h.$('#hero-hp').textContent,/80 \/ 100.*30/);
  assert.ok(Math.abs(parseFloat(blue().style.left)-80/110*100)<1e-8);
  C.damage(hero,10,{source:enemy,type:'true'},ctx);
  await until(()=>parseFloat(blue().style.width)===20);assert.equal(hero.hp,80);
  C.damage(hero,25,{source:enemy,type:'true'},ctx);
  await until(()=>blue().hidden);assert.equal(hero.hp,75);assert.equal(h.$('#hero-hp-fill').style.width,'75%');
  for(const unit of [enemy,ally]){
   unit.hp=60;unit.maxhp=100;C.shield(unit,unit,25,1,ctx);
   h.$(`[data-unit="${unit.id}"]`).click();
   if(unit===ally)await until(()=>h.$('#hero-name').textContent==='Samaira Raven');
   else await until(()=>h.$('#target-panel').dataset.targetId===unit.id);
   const meter=unit===ally?heroMeter:h.$('#target-panel .meter.hp'),segment=meter.querySelector('.shield-fill');
   assert.equal(segment.hidden,false);assert.equal(segment.style.left,'60%');assert.equal(segment.style.width,'25%');
   assert.match(meter.getAttribute('aria-valuetext'),/25 Khiên Ảo/);
   C.damage(unit,25,{source:hero,type:'true'},ctx);await until(()=>segment.hidden);assert.equal(unit.hp,60);
  }
  h.$('[data-control-actor="hero"]').click();
  C.shield(hero,hero,30,1,ctx);await until(()=>!blue().hidden);
  C.endTurn(hero,ctx);C.startTurn(hero,ctx);C.endTurn(hero,ctx);await until(()=>blue().hidden);
  assert.equal(hero.shield,0);
  assert.equal(heroMeter.querySelectorAll('.shield-fill').length,1,'re-rendering never duplicates the shield segment');
 }finally{h.dom.window.close();}
});


test('Hoang Hon reserves the gray end of HP meters, including fractional HP and shield overflow',()=>{
 const h=setup({battle:false});try{
  const U=h.window.RemnantUI,unit={hp:10.1,maxhp:70.7,shield:0,statuses:{soulShock:{healthHold:{maxhp:101,amount:24.9,released:false}}}};
  const meter=h.window.document.createElement('div');meter.innerHTML='<i></i>';
  const before=JSON.stringify(unit),state=U.renderHealthMeter(meter,unit),gray=meter.querySelector('.health-locked-fill');
  assert.equal(U.healthText(unit),'10 / 70');assert.ok(Math.abs(state.locked-.3)<1e-8);
  assert.ok(Math.abs(parseFloat(gray.style.left)-70)<1e-8);assert.ok(Math.abs(parseFloat(gray.style.width)-30)<1e-8);assert.equal(gray.hidden,false);
  assert.match(meter.getAttribute('aria-valuetext'),/10 \/ 70 Máu.*30%/);
  const calls=[],g={fillStyle:'',fillRect(...args){calls.push({color:this.fillStyle,args});}};
  U.drawHealthBar(g,unit,10,20,100,5);const locked=calls.find(c=>c.color==='#80858f');assert.ok(Math.abs(locked.args[0]-80)<1e-8);assert.ok(Math.abs(locked.args[2]-30)<1e-8);
  assert.equal(JSON.stringify(unit),before,'presentation does not alter held HP');
  for(const shield of [20,200]){unit.shield=shield;const s=U.renderHealthMeter(meter,unit);assert.ok(s.health+s.barrier<=s.available+1e-8);assert.ok(Math.abs(s.locked-.3)<1e-8);}
  unit.hp=.01;assert.equal(U.healthBarState(unit).hp,1);assert.equal(U.combatAmount(.01),1);assert.equal(U.combatAmount(10.1),10);assert.equal(U.combatAmount(0),0);
  unit.hp=0;assert.equal(U.healthBarState(unit).hp,0);assert.equal(U.healthBarState(unit).barrier,0);
  unit.statuses.soulShock.healthHold.released=true;U.renderHealthMeter(meter,unit);assert.equal(gray.hidden,true);
  delete unit.statuses.soulShock;U.renderHealthMeter(meter,unit);assert.equal(gray.hidden,true);assert.equal(meter.querySelectorAll('.health-locked-fill').length,1);
 }finally{h.window.close();}
});
