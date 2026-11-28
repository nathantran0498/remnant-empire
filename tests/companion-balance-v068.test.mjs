import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';

const {CP,C,R,E}=model();
const near=(actual,expected)=>assert.ok(Math.abs(actual-expected)<1e-9,`${actual} != ${expected}`);
function arena(id,rank=1){
 const stats={health:1000,energy:100,strength:100,innerPower:100,accuracy:100,evasion:0,armor:0,magicResist:0,critChance:0,speed:6};
 const a=C.makeActor(stats,{id,team:'hero',x:0,y:0,basic:CP.basic(id,rank)});
 const b=C.makeActor(stats,{id:'target',team:'enemy',x:1,y:0});
 const actors=[a,b],events=[];
 const ctx={actors,random:()=>0,emit:(event,data)=>events.push({event,...data})};
 const skill=(name,rank=1)=>CP.ability({},id+'-'+name,rank);
 return {a,b,actors,events,ctx,skill};
}

test('all ten basic attacks use the edited rank coefficients, including separate ranged and secondary components',()=>{
 const curves={
  anastasia:['magic',[.85,1,.025],[0,2,4,7,10]],bruno:['physical',[.95,1,.025],[0,3,6,9,12]],
  carlia:['magic',[.8,.95,.025],[0,2,4,6,8]],cynthia:['physical',[.825,.975,.025],[0,2,4,6,8]],
  fleurdelys:['magic',[.75,.95,.025],[0,2,4,6,8]],robin:['physical',[.4,.5,.02],[0,2,4,6,8]],
  samaira:['physical',[.8,1,.025],[0,2,4,7,10]],sativa:['magic',[.75,1.025,.025],[0,2,4,6,8]],
  wrathnar:['physical',[.8,.95,.025],[0,2,4,6,8]],zagreus:['physical',[.825,.975,.025],[0,2,4,6,8]],
 };
 for(const [id,[type,[min,max,step],bases]] of Object.entries(curves))for(const [i,base] of bases.entries()){
  const s=CP.basic(id,i+1),stat=type==='magic'?'innerPower':'strength';
  near(s[type].min[stat],min+step*i);near(s[type].max[stat],max+step*i);
  assert.equal(s[type].min.base,base);assert.equal(s[type].max.base,base);
  if(id==='samaira'){
   near(s.rangedPhysical.min.strength,.72+.02*i);near(s.rangedPhysical.max.strength,.92+.02*i);
   assert.equal(s.rangedPhysical.min.base,2*i);
  }
  if(id==='cynthia'||id==='zagreus')assert.deepEqual(plain(s.secondary.min),{base:i+1,innerPower:.65});
  if(id==='fleurdelys'){
   near(s.secondary.min.strength,.50+.025*i);assert.equal(s.secondary.min.base,i);
   near(s.waterMarkBonus.innerPower,.35+.025*i);
  }
 }
});

test('adjusted skill coefficients follow the edited table through rank 7',()=>{
 const at=(id,rank)=>CP.ability({},id,rank);
 const magicCurve=[
  ['anastasia-lock',4,7,2,[1,1,1.025,1.025,1.05,1.05,1.075]],
  ['anastasia-charm',6,10,2,[1,1,1.025,1.025,1.05,1.05,1.075]],
  ['anastasia-push',16,21,3,[1.05,1.05,1.075,1.075,1.1,1.1,1.125]],
  ['anastasia-nightmare',23,27,3,[1.05,1.05,1.075,1.075,1.1,1.1,1.125]],
  ['fleurdelys-tidewind',18,22,2,[1.025,1.025,1.025,1.05,1.05,1.05,1.075]],
 ];
 const physicalScales={'bruno-flank':1.05,'bruno-disarm':1.075,'bruno-hook':1.075,'bruno-heist':1.075,'bruno-escape':1.1,'cynthia-wire':.65,'cynthia-pincer':1.025,'cynthia-sever':1.025,'samaira-burst':1.05,'samaira-hunt-order':1.05,'zagreus-storm':1.025};
 for(let i=0;i<7;i++){
  const rank=i+1;
  for(const [id,min,max,step,scales] of magicCurve){
   const {magic}=at(id,rank);
   assert.equal(magic.min.base,min+step*i);
   assert.equal(magic.max.base,max+step*i);
   near(magic.min.innerPower,scales[i]);near(magic.max.innerPower,scales[i]);
  }
  for(const [id,scale] of Object.entries(physicalScales)){
   const {physical}=at(id,rank);
   near(physical.min.strength,scale);near(physical.max.strength,scale);
  }
  const seal=at('robin-bloodseal',rank);
  assert.equal(seal.bloodSeal.threshold,.25);
  assert.equal(seal.physical.min.base,7+i);assert.equal(seal.physical.max.base,11+i);
  near(seal.physical.min.strength,.45+.025*i);
  const summon=at('samaira-summon',rank).summon;
  near(summon.health,[1.05,1.075,1.10,1.125,1.15,1.20,1.25][i]);
  near(summon.defense,[.75,.775,.8,.825,.85,.9,.95][i]);
  near(summon.evasion,[.5,.525,.55,.575,.6,.65,.7][i]);
  near(at('sativa-bind',rank).magic.min.innerPower,1.025);
  near(at('sativa-spore-transfer',rank).magic.min.innerPower,1.05);
 }
 const {cost,cd,buffTurns}=at('fleurdelys-rebirth',1);
 assert.deepEqual({cost,cd,buffTurns},{cost:50,cd:6,buffTurns:2});
});

test('Carlia rolls once per damaging cast, restores 10% of missing energy, and never triggers on a miss or healing',()=>{
 const {a,b,actors,events,ctx,skill}=arena('carlia',5);
 a.mana=30;
 const other=C.makeActor({...b.baseStats},{id:'second',team:'enemy',x:1.1,y:0});
 actors.push(other);
 C.resolveCast(a,skill('dissonance'),[b,other],{...ctx,castPoint:b});
 assert.equal(a.mana,37);
 assert.equal(events.filter(e=>e.event==='energy').length,1);
 b.baseStats.evasion=1e6;a.mana=30;ctx.random=()=>.99;
 C.resolveCast(a,a.basic,[b],ctx);
 C.resolveCast(a,skill('serenity'),[],ctx,a);
 assert.equal(a.mana,30);
 for(let rank=1;rank<=5;rank++){
  const {a,b,ctx}=arena('carlia',rank);
  a.mana=40;
  let count=0;ctx.random=()=>[0,.99,0,.10][count++]??.99;
  C.resolveCast(a,a.basic,[b],ctx);
  assert.equal(a.mana,rank>=3?46:40);
 }
});

test('Sativa stacks and refreshes Dị Độc after hits, amplifies Độc Chú only on a pre-existing effect and ticks per stack',()=>{
 const {a,b,ctx,skill}=arena('sativa');
 b.baseStats.magicResist=100;
 const poison=skill('poison');
 const expected=C.previewAttack(a,b,poison);
 near(R.attackMultiplier(a,poison,b),1);
 assert.equal(C.attack(a,b,poison,ctx).damage,expected.min);
 assert.equal(b.statuses.poison,undefined);
 near(R.attackMultiplier(a,poison,b),1.15);
 C.startTurn(a,ctx);
 for(let i=0;i<4;i++)C.attack(a,b,a.basic,ctx);
 assert.equal(b.statuses.mutantPoison.stacks,4);
 assert.equal(b.statuses.mutantPoison.turns,2);
 assert.equal(R.effectiveStat(b,'magicResist'),90);
 assert.match(E.details(b.statuses.mutantPoison),/4\/4 lớp.*8%.*10%/);
 const hp=b.hp;
 C.startTurn(b,ctx);
 assert.equal(hp-b.hp,Math.floor(80*80/(80+90)));
 C.endTurn(a,ctx);C.startTurn(a,ctx);C.endTurn(a,ctx);
 assert.equal(b.statuses.mutantPoison.turns,1);
 b.baseStats.evasion=1e6;ctx.random=()=>.99;
 assert.equal(C.attack(a,b,poison,ctx).hit,false);
 assert.equal(b.statuses.mutantPoison.turns,1);
 C.startTurn(a,ctx);C.endTurn(a,ctx);
 assert.equal(b.statuses.mutantPoison,undefined);
});

test('Zagreus keeps up to three Điện Tích stacks and uses enemy max health for extra damage',()=>{
 const {a,b,ctx,events,skill}=arena('zagreus');
 b.hp=b.maxhp=2000;
 C.startTurn(a,ctx);
 for(const [i,attack] of [a.basic,skill('shock'),a.basic,a.basic].entries()){
  const preview=C.previewAttack(a,b,attack);
  const result=C.attack(a,b,attack,ctx);
  assert.equal(result.damage,preview.min);
  assert.equal(a.buffs.electricCharge.stacks,Math.min(i+1,3));
  const procs=events.filter(e=>e.event==='damage'&&e.effect==='electricCharge');
  assert.equal(procs.length,i);
  if(i)assert.equal(procs.at(-1).amount,40*i);
 }
 C.endTurn(a,ctx);C.startTurn(a,ctx);C.endTurn(a,ctx);
 assert.equal(a.buffs.electricCharge.turns,1);
 b.baseStats.evasion=1e6;ctx.random=()=>.99;
 assert.equal(C.attack(a,b,a.basic,ctx).hit,false);
 assert.equal(a.buffs.electricCharge.turns,1);
 b.baseStats.evasion=0;ctx.random=()=>0;
 C.attack(a,b,a.basic,ctx);
 assert.equal(a.buffs.electricCharge.turns,2);
 assert.equal(a.buffs.electricCharge.stacks,3);
 for(let i=0;i<2;i++){C.startTurn(a,ctx);C.endTurn(a,ctx);}
 assert.equal(a.buffs.electricCharge,undefined);
});

test('Fleurdelys can roll a ranged Thủy Ấn bonus at all seven ranks and grants shields for two turns',()=>{
 const {a,b,actors,ctx,events,skill}=arena('fleurdelys');
 const ally=C.makeActor({...a.baseStats,health:500},{id:'ally',team:'hero',x:0,y:1});
 actors.push(ally);
 for(let rank=1;rank<=7;rank++){
  const i=rank-1;
  for(const [name,min,max] of [['tide',37+3.5*i,39+3.5*i],['wind',38+4.5*i,41+4.5*i],['reflux',46+5.5*i,50+5.5*i],['tidewind',46+5.5*i,50+5.5*i]]){
   near(C.waterMarkDamage(a,skill(name,rank)),min);
   near(C.waterMarkDamage(a,skill(name,rank),'max'),max);
  }
 }
 const spell=skill('tidewind',7);
 C.applyEffect(a,b,{type:'waterMark',turns:2},ctx);
 const preview=C.previewAttack(a,b,spell);
 const attack=C.attack(a,b,spell,ctx);
 assert.equal(attack.damage,preview.min);
 assert.equal(events.find(e=>e.event==='damage'&&e.effect==='waterMark').amount,79);
 assert.equal(ally.shield,80);
 assert.equal(Object.values(ally.buffs).find(e=>e.type==='shield').turns,2);
});

test('Màn Che hồi 5% năng lượng tối đa ở bậc 7 sau lần né đầu, không bị mất buff',()=>{
 const {a,b,ctx,skill}=arena('anastasia');
 const veil=skill('veil',7);
 C.resolveCast(a,veil,[],ctx);
 a.mana=35;a.baseStats.evasion=100000;ctx.random=()=>.99;
 const attack=R.basicAttack('Fighter');
 C.attack(b,a,attack,ctx);
 assert.equal(a.mana,40);assert.equal(a.buffs.mindVeil.amount,22);
 C.attack(b,a,attack,ctx);
 assert.equal(a.mana,40);
});
