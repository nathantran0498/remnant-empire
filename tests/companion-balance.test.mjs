import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
import {setup} from './helpers.mjs';

const keys=['strength','innerPower','health','armor','magicResist','accuracy','evasion','energy'];
// Approved Lv65 targets include all three rank-7 items, with no learned passives.
const targets={
 anastasia:[1,165,478,84,124,86,71,264],
 bruno:[179,1,476,101,83,95,76,219],
 carlia:[1,154,476,63,178,86,56,259],
 cynthia:[200,51,550,138,138,89,49,217],
 fleurdelys:[58,150,517,98,144,99,57,232],
 robin:[195,1,475,88,88,99,83,219],
 samaira:[179,1,514,124,129,93,50,207],
 sativa:[1,204,513,77,158,92,51,263],
 wrathnar:[165,1,749,174,144,73,47,217],
 zagreus:[145,56,622,183,123,86,62,219]
};
const starts={
 anastasia:[1,13,62,7,10,16,14,40],bruno:[14,1,60,7,7,19,16,40],
 carlia:[1,11,60,6,14,16,10,42],cynthia:[12,4,70,9,9,16,8,45],
 fleurdelys:[4,10,69,9,11,15,9,40],robin:[14,1,59,8,8,19,15,40],
 samaira:[14,1,66,10,11,20,12,35],sativa:[1,15,65,7,13,16,10,54],
 wrathnar:[12,1,82,14,13,9,9,45],zagreus:[9,6,78,14,9,16,11,40]
};
function saved(m,level=65){
 return m.P.normalizeProgress({version:10,inventoryVersion:1,name:'Astra',classId:'Fighter',level:65,xp:123,relz:7890,
  opening:{completed:true,index:4},companions:{version:2,activeId:'cynthia',roster:Object.fromEntries(Object.keys(targets).map(id=>[id,{
   unlocked:true,level,xp:0,gearRanks:Object.fromEntries(m.CG.items(id).map(i=>[i.id,level===65?7:0])),ranks:{},loadout:[]
  }]))}});
}

test('approved growth retains Lv1 stats and reaches all ten geared Lv65 targets',()=>{
 const m=model(),p=saved(m),fresh=saved(m,1);
 for(const id of Object.keys(targets)){
  assert.deepEqual(keys.map(k=>Math.floor(m.CP.stats(fresh,id)[k])),starts[id],id+' Lv1');
  assert.deepEqual(keys.map(k=>Math.floor(m.CP.stats(p,id)[k])),targets[id],id+' Lv65');
  if(['bruno','robin','samaira','wrathnar'].includes(id))assert.equal(m.CP.stats(p,id).innerPower,1);
 }
});

test('existing progress reloads with current stats; gear and learned passives apply only once in combat',()=>{
 const m=model(),{CP,P,C,R}=m,p=saved(m,30);
 p.level=40;p.xp=123;
 for(const id of Object.keys(targets)){
  const member=CP.state(p,id),nodes=CP.nodesFor(id);
  member.xp=17;member.basicRank=3;
  member.gearRanks=Object.fromEntries(m.CG.items(id).map(item=>[item.id,item.plans.filter(plan=>plan.level<=member.level).length]));
  member.ranks=Object.fromEntries(nodes.map(n=>[n.id,2]));
  member.loadout=nodes.filter(n=>n.activation==='active').slice(0,4).map(n=>n.id);
 }
 const progress=plain(p),reloaded=P.normalizeProgress(JSON.parse(JSON.stringify(progress)));
 assert.equal(reloaded.relz,7890);assert.equal(reloaded.xp,123);
 assert.deepEqual(plain(reloaded.companions),progress.companions);
 for(const id of Object.keys(targets)){
  const stats=plain(CP.stats(reloaded,id)),actor=CP.makeActor(reloaded,id);
  for(const key of ['strength','innerPower','armor','magicResist','accuracy','evasion','internalEnergy'])assert.equal(actor.baseStats[key],stats[key],id+' '+key);
  assert.equal(actor.maxhp,stats.health);assert.equal(actor.maxMana,stats.energy);
  actor.mana=0;C.startTurn(actor,{actors:[actor]});
  assert.equal(actor.mana,R.round2(stats.internalEnergy),id+' full regeneration');
  for(let i=0;i<3;i++)assert.deepEqual(plain(CP.stats(reloaded,id)),stats,id+' stable recomputation');
 }
 assert.deepEqual(plain(reloaded.companions),progress.companions);
});

for(const standalone of [false,true])test(`old save shows updated companion stats and uses them in battle (${standalone?'packaged':'modules'})`,()=>{
 const m=model(),p=saved(m),h=setup({create:false,battle:false,saved:p,standalone});
 try{
  const actors=[],make=h.window.RemnantCombat.makeActor;
  h.window.RemnantCombat.makeActor=(...args)=>{const actor=make(...args);actors.push(actor);return actor;};
  h.$('#continue-character').click();
  h.$('[data-view="companions"]').click();
  for(const id of Object.keys(targets)){
   h.$(`[data-companion="${id}"]`).click();
   for(const [i,key]of keys.entries())assert.equal(Number(h.$(`[data-companion-stat="${key}"]`).textContent),targets[id][i],id+' '+key);
   h.$('[data-companion-back]').click();
  }
  h.window.RemnantGame.navigate('battle');
  const companion=actors.findLast(a=>a.companionId==='cynthia');
  assert.ok(companion);assert.equal(Math.floor(companion.strength),200);assert.equal(Math.floor(companion.accuracy),89);
  const stored=JSON.parse(h.window.localStorage.getItem('remnant-character-v4'));
  assert.equal(stored.relz,7890);assert.deepEqual(stored.companions,plain(p.companions));
 }finally{h.dom.window.close();}
});
