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
  const unit=restored.find(u=>u.id==='hero');assert.ok(unit);assert.equal(unit.maxhp,700);assert.equal(unit.hp,legacy?100:60);const button=h.$('[data-effect="soulShock"][data-effect-unit="hero"]');assert.ok(button);button.click();assert.match(h.$('#effect-bubble').textContent,/70%/);assert.match(h.$('#effect-bubble').textContent,/250/);assert.match(h.$('#effect-bubble').textContent,/không hồi sinh/);assert.doesNotMatch(h.$('#effect-bubble').textContent,/giảm lượng hồi|−40%|NaN|undefined/);
  h.window.RemnantCombat.cleanse(unit,1,{actors:restored},true);assert.equal(unit.maxhp,1000);assert.equal(unit.hp,legacy?350:310);
 }finally{h.window.close();}
});
