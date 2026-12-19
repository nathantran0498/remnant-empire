import assert from 'node:assert/strict';
import {model} from './model.mjs';
const {Balance,CP,CG,C,E,R,V}=model();
const stats={...R.statsFor('Wizard',65),health:1000,accuracy:100};
for(let rank=1;rank<=7;rank++){
 const skill=id=>CP.ability({},'irisha-'+id,rank);
 const blink=skill('blink'),focus=skill('focus');
 const distance=[2,2.2,2.4,2.6,2.8,3,3.2][rank-1],base=[12,15,18,21,24,27,30][rank-1],percent=rank+5;
 const accuracy=[5,5.5,6,6.5,7,7.5,8][rank-1];
 const hero=()=>C.makeActor({...stats,passiveFlags:focus.passive},{id:'irisha',team:'ally',companionId:'irisha'});
 assert.equal(blink.range,distance);
 assert.equal(V.describe(blink,hero()).range,distance);
 assert.equal(blink.cd,4);
 assert.equal(blink.type,'bonus');
 assert.equal(Balance.skills.get('c/irisha/irisha-blink').defaults[rank]['foxBlink.base'],base);
 assert.ok(R.skillBodyHTML(blink,hero()).replace(/<[^>]*>/g,"").includes(base+' + '+percent+'%'));
 assert.ok(R.skillBodyHTML(focus,hero()).replace(/<[^>]*>/g,"").includes(accuracy+'%'));
 for(const lost of [0,100,213]){
  const s=hero();
  s.hp-=lost;
  C.utility(s,blink,s,{actors:[s]});
  assert.equal(s.shield,base+Math.floor(lost*percent/100));
  assert.equal(s.buffs.shield.turns,2);
 }
 const caster=hero();
 for(let i=0;i<3;i++){
  const target=C.makeActor(stats,{id:'t'+i,team:'enemy'});
  const ctx={actors:[caster,target],random:()=>0};
  if(i)C.applyEffect(caster,target,{type:'foxFire',turns:2},ctx,{roll:false});
  C.damage(target,2000,{type:'true',source:caster},ctx);
  assert.equal(caster.buffs.foxFocus?.stacks||0,i);
  assert.equal(R.round2(R.effectiveStat(caster,'accuracy')),100+accuracy*i);
 }
 assert.ok(caster.buffs.foxFocus.permanent);
 for(const id of ['souls','vortex']){
  const aoe=skill(id),center={x:0,y:0};
  assert.equal(aoe.range,id==='souls'?0:4);
  assert.equal(aoe.radius,2.2);
  assert.equal(V.describe(aoe,caster).radius,2.2);
  const targets=[2.19,2.2,2.21].map(x=>({x,y:0}));
  assert.equal(R.affected(aoe,caster,center,targets).length,2);
 }
}
console.log('Irisha: all seven ranks, shield, stacking accuracy, AoE edges and visual ranges passed.');
// With 400 inner power the floor is 60. Only missing HP should raise this damage.
for(const [lost,expected] of [[0,60],[100,60],[1200,90]]){
 const source=C.makeActor({...stats,innerPower:400},{id:'irisha',team:'ally',companionId:'irisha'});
 const target=C.makeActor({...stats,health:2000,magicResist:0,damageReduction:0},{id:'enemy',team:'enemy',hp:2000-lost});
 const ctx={actors:[source,target],random:()=>0};
 const basic=CP.basic('irisha');
 assert.equal(basic.foxFire.missingRatio,.075);
 assert.equal(basic.foxFire.scale,.15);
 C.applyEffect(source,target,{type:'foxFire',...basic.foxFire},ctx,{roll:false});
 const before=target.hp;
 C.startTurn(target,ctx);
 assert.equal(before-target.hp,expected);
}
// Check a refreshed mark and a saved mark with the source no longer present.
for(let rank=0;rank<=7;rank++){
 const sheet={...stats,innerPower:400,accuracy:500,critChance:0,passiveFlags:{}};
 CG.applyStats(sheet,'irisha',{'irisha-3':rank});
 const s=C.makeActor(sheet,{id:'irisha',team:'ally',companionId:'irisha',basic:CP.basic('irisha'),x:0,y:0});
 const t=C.makeActor({...stats,health:5000,magicResist:100,damageReduction:0},{id:'enemy',team:'enemy',x:1,y:0});
 const ctx={actors:[s,t],random:()=>0};
 C.attack(s,t,s.basic,ctx);C.attack(s,t,s.basic,ctx);
 const mark=JSON.parse(JSON.stringify(t.statuses.foxFire));
 const bypass=20+.25*rank,ratio=7.5+.25*rank;
 assert.equal(R.round2(mark.bypass.magic*100),bypass);
 assert.equal(R.round2(mark.missingRatio*100),ratio);
 assert.equal(mark.minimumBonus,rank);
 assert.ok(E.describe(mark).includes(bypass+'%'));
 assert.ok(R.skillBodyHTML(s.basic,s).includes(ratio+'%'));
 for(const lost of [0,2000]){
  t.hp=t.maxhp-lost;
  const before=t.hp,raw=Math.max(60+rank,lost*ratio/100);
  C.tickEffect(t,mark,{...ctx,actors:[t]});
  assert.equal(before-t.hp,Math.max(1,Math.floor(raw*raw/(raw+100-bypass)+1e-9)));
 }
 assert.equal(E.DEFINITIONS.foxFire.bypass.magic,.2);
}
console.log('Foxfire: missing HP, minimum, crown ranks 0–7, refresh and snapshot passed.');
