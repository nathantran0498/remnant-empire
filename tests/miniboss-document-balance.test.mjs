import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {model} from './model.mjs';
import {setup} from './helpers.mjs';
const expected=JSON.parse(readFileSync(new URL('./fixtures/miniboss-v0.51.4.json',import.meta.url))).bosses;
// Preserve the original document as a fixture and record subsequent balance changes here.
const currentBalance={krokk:{critDamage:145},greatBear:{health:1109,strength:111.55,armor:80.5,magicResist:51.75,accuracy:26.45,evasion:21.85,agility:14.95}};
const energyBalance={alpha:[48,4],krokk:[54,6],racule:[72,7],greatBear:[62,7]};
for(const [type,values]of Object.entries(expected)){
 test(`${type} keeps its authored stats at its fixed level and receives the updated Internal Energy`,()=>{
  const {W,R,C,N}=model(),[energy,internalEnergy]=energyBalance[type];
  const finalValues={...values,...currentBalance[type],internalEnergy,energy};
  for(const level of [1,values.level,30])for(const size of [1,3]){
   const s=W.enemyStats({type,level},0,size),a=C.makeActor(s);
   assert.equal(s.internalEnergy,internalEnergy);
   a.mana=0;
   C.startTurn(a,{actors:[a]});
   assert.equal(a.mana,internalEnergy);
   assert.equal(a.maxMana,energy);
   for(const [key,value]of Object.entries(finalValues)){
    if(!['xp','encounterXP'].includes(key))assert.equal(key==='omniVamp'?R.effectiveStat(a,key):s[key],value,key);
   }
   assert.equal(s.damage,s.strength);
   assert.equal(s.damageScale,1);
   assert.equal(a.hp,finalValues.health);
   assert.ok(N.kit(a).every(skill=>skill.cost<=a.maxMana));
  }
 });
}
test('locations, full-strength escorts, XP and ten-minute saved respawn remain correct',()=>{const {W}=model(),health={wolf:60,crocodile:135,bat:141,bearCub:195},positions={irrowa:[53.4,29.8],taxorr:[58.9,5],bolspock:[57.1,13.4],frontier:[81,34.9]};for(const [zone,position]of Object.entries(positions)){const e=W.MINIBOSSES[zone];assert.deepEqual([e.x,e.y],position);assert.equal(e.members.length,3);const type=e.members[0].type;assert.equal(W.enemyXP(e.members[0]),expected[type].xp);assert.equal(e.reward,expected[type].encounterXP);for(const [i,m]of e.members.slice(1).entries()){assert.equal(m.level,expected[type].level);assert.equal(m.fullStrength,true);const a=W.enemyStats(m,i+1,3),solo=W.enemyStats(m);assert.equal(a.health,health[m.type]);assert.equal(a.strength,solo.strength);assert.equal(a.damageScale,1);}}assert.equal(W.MINIBOSS_RESPAWN_MS,600000);});
function combat(){const m=model(),{W,C,N,R}=m,a=C.makeActor(W.enemyStats({type:'racule',level:15}),{id:'racule',team:'enemy'}),targets=['A','B'].map((id,i)=>C.makeActor({...R.statsFor('Fighter',15),health:10000,armor:0,magicResist:0,evasion:0},{id,team:'hero',x:a.x+1,y:a.y+i})),events=[],ctx={actors:[a,...targets],random:()=>.5,emit:(event,data)=>events.push({event,...data})};a.hp=1;return {...m,a,targets,events,ctx,kit:N.kit(a)};}
test('Racule12.5 percent omnivamp heals real basic damage and AoE uses33 percent efficiency on2+ targets',()=>{for(const count of [1,2]){const {C,a,targets,events,ctx,kit}=combat(),skill=count===1?kit[0]:kit[2],r=C.resolveCast(a,skill,targets.slice(0,count),ctx),heal=Math.floor(r.hpDamage*.125*(count===1?1:.33));assert.ok(heal>0);assert.equal(a.hp,1+heal);assert.equal(events.filter(e=>e.event==='heal'&&e.kind==='lifesteal').reduce((sum,e)=>sum+e.amount,0),heal);}});
test('Racule intrinsic drain stays separate from omnivamp; dodge and Disease do not grant healing',()=>{const {C,a,targets,ctx,kit}=combat(),r=C.resolveCast(a,kit[1],[targets[0]],ctx);assert.equal(a.hp,1+Math.floor(r.hpDamage*.25)+Math.floor(r.hpDamage*.125));a.hp=1;a.statuses.disease={turns:1};C.resolveCast(a,kit[0],[targets[0]],ctx);assert.equal(a.hp,1);delete a.statuses.disease;targets[0].baseStats.evasion=1e10;ctx.random=()=>.9999;assert.equal(C.resolveCast(a,kit[0],[targets[0]],ctx).hits,0);assert.equal(a.hp,1);});
for(const [standalone,type,zone]of [[false,'racule','bolspock'],[true,'greatBear','frontier']])test(`existing saved encounter rebuilds ${type} with new stats in preview, arena and target bubble (${standalone?'offline':'module'})`,async()=>{const h=setup({create:false,battle:false,standalone,saved:{version:10,inventoryVersion:1,name:'Astra',classId:'Wizard',level:30,ranks:{},opening:{completed:true,index:4},world:{zoneId:zone,seeds:{[zone]:2}}}});try{const W=h.window.RemnantWorld,C=h.window.RemnantCombat,begin=C.beginBattle;let actors;C.beginBattle=(all,...args)=>{actors=all;return begin(all,...args);};h.rules.CLASSES.Wizard.base.agility=30000;h.$('#continue-character').click();const w=h.window.RemnantGame.exploration;if(w.zone.id!==zone)w.enterZone(zone);const encounter=w.zone.encounters.find(e=>e.members[0].type===type);w.interact(encounter.id);for(let i=0;i<90;i++)w.step(1);assert.match(h.$('.encounter-members').textContent,new RegExp((currentBalance[type]?.health??expected[type].health)+' Máu'));h.$('#world-fight').click();await h.ready();const boss=actors.find(a=>a.foeType===type);assert.equal(boss.maxhp,currentBalance[type]?.health??expected[type].health);assert.equal(boss.mana,energyBalance[type][0]);assert.equal(h.rules.effectiveStat(boss,'omniVamp'),expected[type].omniVamp);h.$(`[data-initiative-unit="${boss.id}"]`).click();assert.equal(h.$('[data-target-hp]').textContent,`${currentBalance[type]?.health??expected[type].health} / ${currentBalance[type]?.health??expected[type].health}`);const html=h.$('.target-icon').dataset.tooltipHtml;assert.match(html,new RegExp('data-combat-stat="accuracy"[^]*?<b>'+Math.floor(currentBalance[type]?.accuracy??expected[type].accuracy)+'</b>'));}finally{h.dom.window.close();}});
