import test from 'node:test';
import assert from 'node:assert/strict';
import {setup} from './helpers.mjs';
import {model,plain} from './model.mjs';
const fixture=classId=>({version:10,name:'Skill QA',classId,level:65,opening:{completed:true,index:4},ranks:{'ranger-double':1},companions:{activeId:'fleurdelys',roster:{fleurdelys:{unlocked:true,level:65,ranks:{'fleurdelys-reflux':1},loadout:['fleurdelys-reflux',null,null,null]}}}});
for(const standalone of [false,true])test(`Fleurdelys returning blade opens confirmation and executes both passes (${standalone?'packaged':'modules'})`,async()=>{
 const h=setup({create:false,battle:false,standalone,saved:fixture('Fighter')});try{
  const actors=[],errors=[],C=h.window.RemnantCombat,make=C.makeActor;h.window.addEventListener('error',e=>{errors.push(e.error||e.message);e.preventDefault()});C.makeActor=(...args)=>{const a=make(...args);actors.push(a);return a};
  h.rules.CLASSES.Fighter.base.agility=20000;h.window.RemnantCompanions.CATALOG.fleurdelys.base.agility=10000;h.$('#continue-character').click();h.window.RemnantGame.navigate('battle');await h.ready();h.$('#end-turn').click();await h.ready();
  const a=actors.findLast(x=>x.companionId==='fleurdelys'),targets=actors.filter(x=>x.team==='enemy').slice(-3),[b,c]=targets;a.x=3.2;a.y=9.5;a.mana=a.maxMana=1000;a.baseStats.critChance=0;targets.forEach((u,i)=>{u.x=i===0?4.7:i===1?5.5:15;u.y=i<2?9.5:3;u.hp=u.maxhp=10000;u.baseStats.evasion=0});h.window.Math.random=()=>0;h.window.RemnantGame.navigate('battle');
  // Both choosing the skill first and choosing a target first must reach the same confirmation.
  h.$('[data-id="fleurdelys-reflux"]').click();h.$(`[data-initiative-unit="${b.id}"]`).click();h.$(`[data-initiative-unit="${b.id}"]`).click();assert.deepEqual(errors,[]);assert.equal(h.$('#action-popover').hidden,false);assert.equal(h.$('#confirm').disabled,false);assert.match(h.$('#popover-title').textContent,/Lưỡi Kiếm Hồi Lưu/);assert.match(h.$('#popover-detail').textContent,/2 mục tiêu/);h.$('#cancel').click();
  h.$(`[data-initiative-unit="${c.id}"]`).click();h.$('[data-id="fleurdelys-reflux"]').click();h.$(`[data-unit="${c.id}"]`).click();assert.equal(h.$('#action-popover').hidden,false);assert.equal(h.$('#confirm').disabled,false);h.$('#cancel').click();
  const before=[b.hp,c.hp],mana=a.mana;await h.act('fleurdelys-reflux',b.id);assert.deepEqual(errors,[]);assert.ok(b.hp<before[0]&&c.hp<before[1]);assert.equal(a.action,false);assert.equal(a.bonus,true);assert.equal(a.mana,mana-30);assert.equal(h.rules.cooldownRemaining(a.cooldowns['fleurdelys-reflux'],a.turnCount),4);assert.equal(b.statuses.waterMark,undefined);assert.equal(c.statuses.waterMark,undefined);
 }finally{h.window.close()}
});

test('all class and companion damage previews accept absent buff placeholders without mutating combat state',t=>{
 const {R,P,CP,C}=model(),target=C.makeActor({...R.statsFor('Fighter',65),health:100000},{id:'enemy',team:'enemy',x:1.5,y:0}),sources=[];let checked=0;
 for(const id of Object.keys(R.CLASSES)){const p=P.normalizeProgress(fixture(id)),a=C.makeActor(P.characterStats(p),{id,team:'hero',x:0,y:0});sources.push({a,skills:[R.basicAttack(id),...P.nodesFor(id).filter(n=>n.activation==='active').flatMap(n=>[1,5].map(r=>P.abilityFor(p,n.id,r)))]});}
 for(const id of Object.keys(CP.CATALOG)){const p=P.normalizeProgress({...fixture('Fighter'),companions:{activeId:id,roster:{[id]:{unlocked:true,level:65}}}}),a=CP.makeActor(p,id);a.x=0;a.y=0;sources.push({a,skills:[CP.basic(id),...CP.nodesFor(id).filter(n=>n.activation==='active').flatMap(n=>[1,CP.MAX_SKILL_RANK].map(r=>CP.ability(p,n.id,r)))]});}
 for(const {a,skills}of sources){
  a.buffs={...a.buffs,stalk:null,foodProbe:{food:true,statFlat:{accuracy:-4},statFloor:{accuracy:6}}};target.buffs.psychicSword=null;
  for(const skill of skills.filter(s=>R.damageTypeOf(s))){const before=plain({a,target}),preview=skill.rangerTwin||skill.projectiles||skill.strikes?C.previewVolley(a,[target],skill):C.previewAttack(a,target,skill);assert.ok(Number.isFinite(preview.min)&&Number.isFinite(preview.max),skill.id);assert.ok(preview.min>=0&&preview.max>=preview.min,skill.id);assert.deepEqual(plain({a,target}),before,skill.id);checked++;}
 }
 assert.ok(checked>200,checked);t.diagnostic(`${checked} damage previews checked across all six classes and every companion`);
});

for(const standalone of [false,true])for(const companion of [null,'robin'])test(`multi-hit confirmation works for ${companion||'Ranger twin arrows'} (${standalone?'packaged':'modules'})`,async()=>{
 const m=model(),saved=fixture(companion?'Fighter':'Ranger');if(companion)saved.companions={activeId:companion,roster:{[companion]:{unlocked:true,level:65}}};else{saved.companions={activeId:null,roster:{}};saved.ranks={};const visit=id=>{const n=m.P.nodesFor('Ranger').find(n=>n.id===id);for(const [parent,rank]of n.prereqs){visit(parent);saved.ranks[parent]=rank;}saved.ranks[id]=Math.max(saved.ranks[id]||0,1)};visit('ranger-twin');saved.loadout=['ranger-twin',null,null,null];}
 const h=setup({create:false,battle:false,standalone,saved});try{
  const all=[],errors=[],C=h.window.RemnantCombat,make=C.makeActor;C.makeActor=(...args)=>{const a=make(...args);all.push(a);return a};h.window.addEventListener('error',e=>{errors.push(e.error||e.message);e.preventDefault()});h.rules.CLASSES[saved.classId].base.agility=20000;if(companion)h.window.RemnantCompanions.CATALOG[companion].base.agility=10000;h.$('#continue-character').click();h.window.RemnantGame.navigate('battle');await h.ready();if(companion){h.$('#end-turn').click();await h.ready()}
  const a=all.findLast(a=>companion?a.companionId===companion:a.id==='hero'),enemies=all.filter(a=>a.team==='enemy').slice(-3),b=enemies[0];a.x=3.2;a.y=9.5;a.mana=a.maxMana=1000;a.baseStats.critChance=0;enemies.forEach((e,i)=>{e.x=i?15:4.6;e.y=i?3:9.5;e.hp=e.maxhp=10000;e.baseStats.evasion=0});h.window.Math.random=()=>0;h.window.RemnantGame.navigate('battle');const skillId=companion?'attack':'ranger-twin',hp=b.hp;await h.act(skillId,b.id);assert.deepEqual(errors,[]);assert.ok(b.hp<hp);assert.equal(a.action,false);
 }finally{h.window.close()}
});
