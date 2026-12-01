import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {model,plain} from './model.mjs';
import {setup} from './helpers.mjs';
const reference=JSON.parse(readFileSync(new URL('./fixtures/enemy-growth-v0.76.5.json',import.meta.url)));
const baseline=new Map(reference.rows.map(([level,...v])=>[level,Object.fromEntries(reference.keys.map((k,i)=>[k,v[i]]))]));
const near=(actual,expected,tolerance=.021)=>assert.ok(Math.abs(actual-expected)<=tolerance,`${actual} != ${expected}`);
test('each Lv10 band adds eight percentage points relative to the original growth',()=>{
 const {W}=model();
 for(let level=11;level<=65;level++){
  const previous=W.enemyStats({type:'bandit',level:level-1}),current=W.enemyStats({type:'bandit',level}),bands=Math.floor((level-1)/10);
  for(const key of reference.keys){
   const original=baseline.get(level)[key]-baseline.get(level-1)[key];const expectedExtra=original*.08*bands;
   near(current[key]-previous[key],original+expectedExtra,['health','energy','internalEnergy'].includes(key)?1.001:.021);
  }
 }
 assert.equal(W.enemyStats({type:'bandit',level:10}).damage,baseline.get(10).damage);
 for(const key of ['health','damage','armor','magicResist','accuracy','evasion']){const amount=baseline.get(11)[key]+(baseline.get(11)[key]-baseline.get(10)[key])*.08;near(W.enemyStats({type:'bandit',level:11})[key],key==='health'?Math.floor(amount):amount);}
});
test('linear original growth receives 100/108/116 percent through180 percent at Lv101–105',()=>{
 const {W}=model();W.FOES.linearProbe={...W.FOES.bandit,anchorLevel:1,health:500,growth:20,strength:40,powerGrowth:10,armor:20,armorGrowth:10,magicResist:20,resistGrowth:10,accuracy:100,accuracyGrowth:10,evasion:100,evasionGrowth:10,agility:10,agilityGrowth:10};
 for(let level=2;level<=105;level++){
  const before=W.enemyStats({type:'linearProbe',level:level-1,fullStrength:true}),after=W.enemyStats({type:'linearProbe',level,fullStrength:true}),expected=10*(1+.08*Math.floor((level-1)/10));
  for(const key of ['damage','armor','magicResist','accuracy','evasion','agility'])near(after[key]-before[key],expected);
 }
});
test('all foes keep valid stats and aliases, unchanged skill rules, and stable results regardless of cache order',()=>{
 const {W,N,C}=model();
 for(const type of Object.keys(W.FOES)){
  const definition=W.FOES[type],min=definition.rank==='miniboss'?definition.bossLevel:Math.max(11,definition.minLevel||definition.anchorLevel||11);
  for(const size of [1,2,3]){
   const high=W.enemyStats({type,level:65},2,size),low=W.enemyStats({type,level:min},0,size),again=W.enemyStats({type,level:65},0,size);
   for(const key of reference.keys)assert.equal(high[key],again[key],type+' '+key);
   for(const s of [low,high]){
    for(const key of reference.keys)assert.ok(Number.isFinite(s[key])&&s[key]>0,type+' '+key);
    assert.equal(s.hp,s.health);assert.equal(s.resist,s.magicResist);assert.equal(s[s.damageType==='magic'?'innerPower':'strength'],s.damage);
    assert.equal(s.speed,definition.move);assert.equal(s.range,definition.range);
    assert.equal(s.critChance,definition.critChance??(definition.rank==='miniboss'?8:5));
    const a=C.makeActor(s);assert.ok(N.kit(a).every(skill=>skill.cost<=s.energy),type);
   }
  }
 }
 const member={type:'bandit',level:40},s=W.enemyStats(member);s.health=1;s.damage=1;assert.notEqual(W.enemyStats(member).health,1);
 const before=W.enemyStats({type:'greatBear',level:25}).speed;W.FOES.greatBear.move+=1;assert.equal(W.enemyStats({type:'greatBear',level:25}).speed,before+1);
});
test('high-level fixed minibosses and scalable tomb boss receive the extra 15% without changing lower minibosses',()=>{
 const {W}=model();
 for(const [type,hp,damage,armor,resist]of [['alpha',300,42,32,20],['krokk',525,67,60,32],['racule',700,85,45,67],['greatBear',1109,111.55,80.5,51.75],['greatScorpion',1805,178.25,97.75,78.2]]){
  const a=W.enemyStats({type,level:65});assert.deepEqual([a.health,a.damage,a.armor,a.magicResist],[hp,damage,armor,resist],type);
 }
 assert.deepEqual(['health','damage','armor','magicResist','accuracy','evasion','energy','internalEnergy'].map(k=>W.enemyStats({type:W.TOMB_BOSS,level:30})[k]),[1322,109.25,75.9,75.9,63.25,26.45,109,13]);
 for(const type of ['tombDigger','tombMage','tombBrawler','tombThief','tombMummy',W.TOMB_BOSS]){
  const first=W.enemyStats({type,level:30}),last=W.enemyStats({type,level:65});for(const key of reference.keys)assert.ok(last[key]>first[key],type+' '+key);
 }
});
for(const standalone of [false,true])test(`saved world encounters use updated stats consistently in preview and battle (${standalone?'packaged':'modules'})`,async()=>{
 const h=setup({create:false,battle:false,standalone,saved:{version:10,name:'Astra',classId:'Wizard',level:40,ranks:{},opening:{completed:true},world:{zoneId:'frontier',seeds:{frontier:2}}}});try{
  const {RemnantWorld:W,RemnantGame:G,RemnantCombat:C}=h.window;h.rules.CLASSES.Wizard.base.agility=100000;
  const actors=[],make=C.makeActor;C.makeActor=(...args)=>{const a=make(...args);actors.push(a);return a;};h.$('#continue-character').click();G.navigate('exploration');
  const e=G.exploration.zone.encounters.find(e=>e.members[0].type==='greatBear'),expected=W.enemyStats(e.members[0],0,e.members.length);G.exploration.interact(e.id);for(let i=0;i<90;i++)G.exploration.step(1);
  assert.match(h.$('.encounter-members').textContent,new RegExp(expected.health+' Máu'));h.$('#world-fight').click();await h.ready();const boss=actors.findLast(a=>a.foeType==='greatBear');assert.equal(boss.maxhp,1109);assert.equal(boss.strength,111.55);
  h.$(`[data-initiative-unit="${boss.id}"]`).click();assert.equal(h.$('[data-target-hp]').textContent,'1109 / 1109');
 }finally{h.window.close();}
});
