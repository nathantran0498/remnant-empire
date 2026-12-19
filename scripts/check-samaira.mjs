import assert from 'node:assert/strict';
import {model} from './model.mjs';
const {R,CP,C,E,Soul}=model();
assert.equal(CP.CATALOG.bruno.name,'Bruno de la Fluente');
function fight(rank,distance=4){
 const actor=(id,team,x)=>C.makeActor({...R.statsFor('Ranger',65),strength:200,health:5000,armor:0,
  magicResist:0,critChance:0,evasion:0,accuracy:500,damageReduction:0},{id,team,x,y:0,name:id});
 const s=actor('sam','hero',0),t=actor('target','enemy',4),events=[];
 s.companionId='samaira';s.basic=CP.basic('samaira');
 const skill=(name,r=rank)=>CP.ability({},'samaira-'+name,r);
 const dog=CP.summon(s,skill('summon').summon,{x:4-distance,y:0});
 const ctx={actors:[s,dog,t],random:()=>.4,emit:(type,data)=>events.push({...data,type})};
 return {s,t,dog,ctx,skill,events};
}
for(let rank=1;rank<=7;rank++){
 for(const distance of [1.99,2.6,4,4.001]){
  const {s,t,dog,ctx,skill,events}=fight(rank,distance);
  const order=skill('hunt-order',8-rank),cross=skill('cross'),ready=distance<=4;
  assert.equal(order.range,4.5);
  assert.equal(cross.range,4.5);
  assert.equal(order.houndOrder.range,4);
  assert.equal(cross.samairaCross.range,4);
  assert.equal(cross.samairaCross.scale,.5);
  assert.ok(R.skillBodyHTML(cross,s).includes('50%'));
  // An owner's later stat change must not overwrite the summon-time damage roll.
  s.baseStats.strength=320;
  C.resolveCast(s,order,[t],ctx);
  const pounce=events.find(e=>e.skill?.id==='samaira-commanded-pounce')?.skill;
  assert.equal(!!pounce,ready);
  if(ready)for(const edge of ['min','max']){
   assert.equal(R.coefficient(pounce.physical[edge],dog),R.coefficient(dog.basic.physical[edge],dog)/2);
  }
  const prepared=Soul.prepare(s,t,cross,ctx);
  assert.equal(prepared.samairaCrossDogId,ready?dog.id:null);
  assert.equal(prepared.ignoreArmor,ready?cross.samairaCross.penetration/100:0);
  C.resolveCast(s,cross,[t],ctx);
  assert.equal(events.some(e=>e.type==='samairaLeap'),ready);
  // Identical rolls against an unarmored target must give the same damage for both commands.
  const bites=events.filter(e=>e.type==='damage'&&e.source===dog);
  assert.equal(bites.length,ready?2:0);
  if(ready)assert.equal(bites[0].amount,bites[1].amount);
 }
 for(const lost of [0,1000,2000])for(const setter of ['samaira','hound']){
  const {s,t,dog,ctx,skill,events}=fight(rank,1);
  const hunt=skill('hunt').passive.soulHunt;
  assert.equal(hunt.health,(5+rank)/100);
  t.hp-=lost;
  const attacker=setter==='samaira'?dog:s;
  const before=C.previewAttack(attacker,t,attacker.basic,ctx);
  C.applyEffect(s,t,{type:'soulHunt',turns:2,...hunt,setter},ctx,{roll:false});
  assert.ok(E.details(t.statuses.soulHunt).includes('Máu đã mất'));
  const preview=C.previewAttack(attacker,t,attacker.basic,ctx);
  const expected=lost*(5+rank)/100;
  for(const edge of ['min','max'])assert.equal(preview[edge]-before[edge],expected);
  C.attack(attacker,t,attacker.basic,ctx);
  assert.equal(events.find(e=>e.type==='damage'&&e.effect==='soulHunt')?.amount||0,expected);
  assert.ok(!t.statuses.soulHunt);
 }
}
for(const missing of ['dead','other','blocked']){
 const {s,t,dog,ctx,skill}=fight(1);
 if(missing==='dead')dog.hp=0;
 if(missing==='other')dog.summonerId='someone-else';
 if(missing==='blocked')ctx.lineClear=()=>false;
 assert.equal(CP.houndFollowUp(s,skill('hunt-order'),t,ctx),null);
}
console.log('Samaira: seven ranks, hound ownership, attack ranges, pounce, preview and both mark sources passed.');
