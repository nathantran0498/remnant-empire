import test from 'node:test';
import assert from 'node:assert/strict';
import {setup,until} from './helpers.mjs';
import {model,plain} from './model.mjs';

for(const standalone of [false,true])for(const legacy of [false,true])test(`ranked checkpoint restores Hoang Hon, HP bar and effect tooltip (${standalone?'bundle':'source'}, ${legacy?'legacy':'current'})`,async()=>{
 const {P,K,R,C}=model(),p=P.normalizeProgress({version:10,inventoryVersion:1,name:'Custody QA',classId:'Fighter',level:60,relz:10000,opening:{completed:true}});K.match(p,()=>.1);K.ready(p);
 const m=p.ranked.current,main=C.makeActor({...P.characterStats(m.player),health:1000},{id:'hero',name:p.name,classId:p.classId,team:'hero',x:3.5,y:6,hp:350}),enemies=K.actors(m.opponent.profile,'enemy'),source=enemies[0];main.basic=R.basicAttack(p.classId);main.turnCount=1;source.turnCount=1;
 if(legacy)main.statuses.soulShock=R.createTimedEffect(source,{type:'soulShock',turns:2,power:.4});
 else{C.applyEffect(source,main,{type:'soulShock',turns:2}, {actors:[main,...enemies]},{roll:false});C.damage(main,40,{source,type:'true'},{actors:[main,...enemies]});}
 m.snapshot=plain({mainHero:main,allies:[],enemies,order:[main,...enemies].map(a=>a.id),turnIndex:0,round:2,turn:main.id,turnStarted:true,traps:[],zones:[]});
 const h=setup({create:false,battle:false,standalone,saved:plain(p)});try{
  const restored=[];const original=h.window.RemnantCombat.restoreEffects;h.window.RemnantCombat.restoreEffects=unit=>{restored.push(unit);return original(unit);};h.$('#continue-character').click();await until(()=>h.$('#battle-loading').hidden);await h.ready();
  const unit=restored.find(u=>u.id==='hero');assert.ok(unit);assert.equal(unit.maxhp,700);assert.equal(unit.hp,legacy?100:60);const gray=h.$('#hero-hp-fill').parentElement.querySelector('.health-locked-fill');assert.equal(gray.hidden,false);assert.ok(Math.abs(parseFloat(gray.style.width)-30)<1e-8);assert.equal(h.$('#hero-hp').textContent,legacy?'100 / 700':'60 / 700');const button=h.$('[data-effect="soulShock"][data-effect-unit="hero"]');assert.ok(button);button.click();assert.match(h.$('#effect-bubble').textContent,/70%/);assert.match(h.$('#effect-bubble').textContent,/250/);assert.match(h.$('#effect-bubble').textContent,/không hồi sinh/);assert.doesNotMatch(h.$('#effect-bubble').textContent,/giảm lượng hồi|−40%|NaN|undefined/);
  h.window.RemnantCombat.cleanse(unit,1,{actors:restored},true);assert.equal(unit.maxhp,1000);assert.equal(unit.hp,legacy?350:310);
 }finally{h.window.close();}
});

for(const standalone of [false,true])test(`fractional Hoang Hon health and lethal damage display whole numbers (${standalone?'bundle':'source'})`,async()=>{
 const h=setup({create:false,battle:false,standalone,saved:{version:10,inventoryVersion:1,name:'Whole HP',classId:'Fighter',level:60,opening:{completed:true}}});
 try{
  const C=h.window.RemnantCombat,units=[],make=C.makeActor,start=C.startTurn;let ctx;
  C.makeActor=(...args)=>{const u=make(...args);units.push(u);return u;};C.startTurn=(u,c)=>{ctx=c;return start(u,c);};h.rules.CLASSES.Fighter.base.agility=10000;
  h.$('#continue-character').click();h.window.RemnantGame.navigate('battle');await h.ready();const hero=units.findLast(u=>u.id==='hero'),foe=units.findLast(u=>u.team==='enemy');
  foe.maxhp=101;foe.hp=35;C.applyEffect(hero,foe,{type:'soulShock',turns:2},ctx,{roll:false});h.$(`[data-unit="${foe.id}"]`).click();await until(()=>h.$('#target-panel').dataset.targetId===foe.id);
  assert.equal(h.$('[data-target-hp]').textContent,'10 / 70');assert.doesNotMatch(h.$(`[data-unit="${foe.id}"]`).getAttribute('aria-label'),/10\.1|70\.7/);
  const gray=h.$('#target-panel .health-locked-fill');assert.equal(gray.hidden,false);assert.ok(Math.abs(parseFloat(gray.style.width)-30)<1e-8);
  C.damage(foe,100,{source:hero,type:'true'},ctx);const number=h.$(`#damage-numbers [data-damage-unit="${foe.id}"]`);assert.ok(number);assert.match(number.textContent,/^[1-9]\d*$/);assert.equal(number.textContent,'10');assert.doesNotMatch(number.getAttribute('aria-label'),/10\.1/);await new Promise(resolve=>setImmediate(resolve));
 }finally{h.window.close();}
});
