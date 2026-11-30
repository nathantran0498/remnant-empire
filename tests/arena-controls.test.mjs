import test from 'node:test';
import assert from 'node:assert/strict';
import {setup} from './helpers.mjs';
const saveKey='remnant-character-v4';
const fixture=()=>({version:10,name:'Astra',classId:'Fighter',level:35,relz:10000,ranks:{},opening:{completed:true,index:4},consumables:{'vegetable-stew':3,'stir-fried-greens':2,'grilled-skewers':2},itemLoadout:['vegetable-stew','stir-fried-greens','grilled-skewers',null],companions:{activeId:'samaira',roster:{samaira:{unlocked:true,level:35,ranks:{},loadout:[null,null,null,null]}}}});
function capture(h){const all=[],C=h.window.RemnantCombat,make=C.makeActor;C.makeActor=(...args)=>{const a=make(...args);all.push(a);return a;};return all;}
function pointer(h,type,x,y,target=h.$('#battle')){const e=new h.window.MouseEvent(type,{bubbles:true,cancelable:true,button:0,clientX:x,clientY:y});Object.defineProperty(e,'pointerId',{value:1});target.dispatchEvent(e);}
for(const standalone of [false,true]){
 test(`all three foods confirm, consume Bonus Action and refresh correctly on player and companion (${standalone?'packaged':'modules'})`,async()=>{
  const h=setup({create:false,battle:false,standalone,saved:fixture()});try{
   const all=capture(h);h.rules.CLASSES.Fighter.base.agility=30000;h.window.RemnantCompanions.CATALOG.samaira.base.agility=20000;h.$('#continue-character').click();h.window.RemnantGame.navigate('battle');await h.ready();
   const a=all.findLast(a=>a.id==='hero'),sam=all.findLast(a=>a.companionId==='samaira'),R=h.window.RemnantRules,base=R.effectiveStat(a,'strength'),mana=a.mana;
   h.$('[data-id="item-0"]').click();assert.equal(h.$('#action-popover').hidden,false);assert.match(h.$('#popover-detail').textContent,/Tăng 10% Sức mạnh/);h.$('#cancel').click();assert.equal(a.bonus,true);assert.equal(JSON.parse(h.window.localStorage.getItem(saveKey)).consumables['vegetable-stew'],3);
   await h.act('item-0');assert.equal(a.action,true);assert.equal(a.bonus,false);assert.equal(a.mana,mana);assert.equal(R.effectiveStat(a,'strength'),base*1.1);assert.equal(a.buffs.foodStew.turns,2);
   a.bonus=true;h.window.RemnantGame.navigate('battle');await h.act('item-0');assert.equal(R.effectiveStat(a,'strength'),base*1.1);assert.equal(a.buffs.foodStew.turns,2);
   a.bonus=true;h.window.RemnantGame.navigate('battle');await h.act('item-1');assert.ok(a.buffs.foodGreens);a.bonus=true;h.window.RemnantGame.navigate('battle');await h.act('item-2');assert.ok(a.buffs.foodSkewers);
   h.$('#end-turn').click();await h.ready();assert.equal(h.$('#hero-name').textContent,'Samaira Raven');const str=R.effectiveStat(sam,'strength');await h.act('item-0');assert.equal(R.effectiveStat(sam,'strength'),str*1.1);assert.equal(sam.bonus,false);assert.equal(a.buffs.foodStew.turns,2);assert.equal(JSON.parse(h.window.localStorage.getItem(saveKey)).consumables['vegetable-stew'],0);
  }finally{h.window.close();}
 });
 test(`ranked target panels show basic plus every carried skill, including the fifth tile's hover and cooldown (${standalone?'packaged':'modules'})`,async()=>{
  const h=setup({create:false,battle:false,standalone,saved:fixture()});try{
   const all=capture(h),{RemnantGame:G,RemnantRanked:K}=h.window;h.rules.CLASSES.Fighter.base.agility=100000;h.$('#continue-character').click();const p=JSON.parse(h.window.localStorage.getItem(saveKey));K.match(p,()=>.1);h.window.localStorage.setItem(saveKey,JSON.stringify(p));h.$('#continue-character').click();G.navigate('ranked');h.$('#ranked-match').click();await h.ready();
   for(const unit of all.filter(a=>a.rankedAI&&a.team==='enemy')){
    h.$(`[data-initiative-unit="${unit.id}"]`).click();const tiles=[...h.$('#target-panel').querySelectorAll('.target-skill')];assert.equal(tiles.length,5);assert.equal(tiles[0].dataset.skillId,'attack');assert.deepEqual(tiles.map(t=>t.dataset.skillId).filter(Boolean),[...unit.kit].map(s=>s.id));
    const last=unit.kit[4];if(last){unit.cooldowns[last.id]={duration:4,readyTurn:unit.turnCount+5};h.window.RemnantGame.navigate('battle');const tile=h.$('#target-panel .target-skill:last-child');assert.equal(tile.dataset.skillId,last.id);assert.ok(tile.querySelector('.cooldown-badge'));tile.dispatchEvent(new h.window.MouseEvent('mouseover',{bubbles:true}));assert.equal(h.$('#game-tooltip-heading').textContent,last.name);assert.equal(h.$('#game-tooltip').hidden,false);}
   }
   const supplied=K.medicineProfile(35,{classId:'Fighter'}).itemLoadout[2],stock=JSON.parse(h.window.localStorage.getItem(saveKey)).consumables[supplied];await h.act('item-2');const active=JSON.parse(h.window.localStorage.getItem(saveKey));assert.equal(active.ranked.current.foodUses,1);assert.equal(active.consumables[supplied],stock);assert.ok(all.findLast(a=>a.id==='hero').buffs[h.window.RemnantEconomy.FOODS[supplied].effect]);
  }finally{h.window.close();}
 });
 test(`arena drag is bounded and view-only; translated terrain clicks, edge health and reset remain aligned (${standalone?'packaged':'modules'})`,async()=>{
  const calls=[],g=new Proxy({globalAlpha:1,createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})},{get:(o,k)=>k in o?o[k]:(...args)=>{calls.push([k,...args]);},set:(o,k,v)=>(o[k]=v,true)});
  const h=setup({create:false,battle:false,standalone,saved:fixture(),battleContext:g});try{
   const all=capture(h);h.rules.CLASSES.Fighter.base.agility=100000;h.$('#continue-character').click();const G=h.window.RemnantGame;G.navigate('battle');await h.ready();const a=all.findLast(a=>a.id==='hero'),before={x:a.x,y:a.y,move:a.move,mana:a.mana,action:a.action,bonus:a.bonus},save=h.window.localStorage.getItem(saveKey);
   h.$('[data-id="move"]').click();pointer(h,'pointerdown',500,220);pointer(h,'pointermove',900,620,h.$('#field'));pointer(h,'pointerup',900,620,h.$('#field'));h.$('#battle').dispatchEvent(new h.window.MouseEvent('click',{bubbles:true,clientX:600,clientY:280}));
   assert.equal(G.arenaCamera.x,G.arenaCamera.limit.x);assert.equal(G.arenaCamera.y,G.arenaCamera.limit.y);assert.deepEqual({x:a.x,y:a.y,move:a.move,mana:a.mana,action:a.action,bonus:a.bonus},before);assert.equal(h.$('#action-popover').hidden,true);assert.equal(h.window.localStorage.getItem(saveKey),save);
   const p=G.arenaCamera;pointer(h,'pointerdown',500,220);pointer(h,'pointerup',500,220);const x=3.8,y=9.1;h.$('#battle').dispatchEvent(new h.window.MouseEvent('click',{bubbles:true,clientX:250+x*30+p.x*.5,clientY:100+y*30+p.y*.5}));h.$('#battle').dispatchEvent(new h.window.MouseEvent('click',{bubbles:true,clientX:250+x*30+p.x*.5,clientY:100+y*30+p.y*.5}));assert.match(h.$('#popover-target').textContent,/3.8 m · 9.1 m/);h.$('#cancel').click();
   a.y=.3;G.navigate('battle');const top=parseFloat(h.$('[data-unit="hero"]').style.top);assert.ok(top>60);h.renderFrame(1000);assert.ok(calls.some(c=>c[0]==='translate'&&c[1]===p.x&&c[2]===p.y));assert.ok(calls.some(c=>c[0]==='fillRect'&&c[1]===0&&c[2]===0&&c[3]===1200&&c[4]===720));
   const barY=a.y*60-80*h.window.RemnantActors.heightFor(a)-9;assert.ok(barY<0);assert.ok(barY+p.y>0,'top-edge health bar fits after bounded pan');
   G.navigate('inventory');G.navigate('battle');assert.equal(G.arenaCamera.y,p.y);h.$('#arena-recenter').click();assert.equal(G.arenaCamera.x,0);assert.equal(G.arenaCamera.y,0);
   pointer(h,'pointerdown',500,220);pointer(h,'pointermove',-500,-800,h.$('#field'));pointer(h,'pointerup',-500,-800,h.$('#field'));assert.equal(G.arenaCamera.x,-p.limit.x);assert.equal(G.arenaCamera.y,-p.limit.y);assert.equal(a.move,before.move);
  }finally{h.window.close();}
 });
}

for(const standalone of [false,true])test(`camera belongs to every existing arena and to newly registered arenas (${standalone?'packaged':'modules'})`,async()=>{
 const h=setup({create:false,battle:false,standalone,saved:fixture()});try{
  const {RemnantGame:G,RemnantArenas:A}=h.window;h.rules.CLASSES.Fighter.base.agility=100000;h.$('#continue-character').click();G.navigate('exploration');G.exploration.enterZone('irrowa');
  A.LAYOUTS['future-arena']={id:'future-arena',name:'Future arena',theme:'ruins',seed:123,obstacles:[]};
  const group=G.exploration.zone.encounters[0];
  for(const id of Object.keys(A.LAYOUTS)){
   A.chooseForZone=()=>id;G.launchEncounter({...group,zoneId:G.exploration.currentZone});await h.ready();assert.equal(G.arena.id,id);assert.equal(G.arenaCamera.y,0);
   pointer(h,'pointerdown',550,240);pointer(h,'pointermove',550,440,h.$('#field'));pointer(h,'pointerup',550,440,h.$('#field'));assert.equal(G.arenaCamera.y,G.arenaCamera.limit.y,id);
   h.$('#arena-recenter').click();assert.equal(G.arenaCamera.y,0,id);h.$('#leave-battle').click();
  }
 }finally{h.window.close();}
});
