import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
import {setup} from './helpers.mjs';

function profile(m,id,level=65,ranks=[0,0,0],extra={}){
 return m.P.normalizeProgress({
  version:10,name:'Astra',classId:'Fighter',level:65,relz:5000,
  opening:{completed:true,index:4},
  companions:{version:2,activeId:id,roster:{[id]:{
   unlocked:true,level,gearRanks:Object.fromEntries(ranks.map((rank,i)=>[id+'-'+(i+1),rank]))
  }}},...extra
 });
}

test('all 30 items start at rank zero and use distinct art with seven data-driven costs each',()=>{
 const {CP,CG,W}=model(),coordinates=new Set();
 for(const id of Object.keys(CP.CATALOG)){
  const legacy={classId:'Fighter',companions:{roster:{[id]:{level:25}}}};
  const member=CP.state(legacy,id),items=CG.items(id);
  assert.equal(items.length,3);
  assert.deepEqual(Object.values(member.gearRanks),[0,0,0]);
  for(const [slot,item] of items.entries()){
   coordinates.add(JSON.stringify(item.art));
   assert.deepEqual(plain(item.plans.map(s=>s.level)),slot?[5,15,25,35,45,55,65]:[1,10,20,30,40,50,60]);
   for(const step of item.plans)for(const [family,tier,amount] of step.materials){
    assert.ok(W.MATERIALS[`industrial-${family}-${tier}`]);
    assert.ok(amount>0);
   }
  }
 }
 assert.equal(coordinates.size,30);
});

test('upgrades gate on companion level, unlock, materials and Relz before charging; all ranks persist',()=>{
 const m=model(),{CP,CG}=m,id='anastasia',itemId=id+'-3';
 const p=profile(m,id,64,[0,0,6],{world:{materials:{'industrial-hide-5':2,'industrial-gem-5':2}},relz:2250});
 const before=plain(p);
 assert.equal(CG.upgrade(p,id,itemId),false);
 assert.deepEqual(plain(p),before);
 CP.state(p,id).level=65;
 p.relz=2249;
 assert.equal(CG.upgrade(p,id,itemId),false);
 p.relz=2250;
 p.world.materials['industrial-gem-5']=1;
 assert.equal(CG.upgrade(p,id,itemId),false);
 assert.equal(p.relz,2250);
 assert.equal(p.world.materials['industrial-hide-5'],2);
 p.world.materials['industrial-gem-5']=2;
 CP.state(p,id).unlocked=false;
 assert.equal(CG.upgrade(p,id,itemId),false);
 CP.state(p,id).unlocked=true;
 assert.ok(CG.upgrade(p,id,itemId));
 assert.equal(p.relz,0);
 assert.deepEqual(plain(p.world.materials),{'industrial-hide-5':0,'industrial-gem-5':0});
 assert.equal(CG.upgrade(p,id,itemId),false);
 const saved=m.P.normalizeProgress(plain(p));
 assert.equal(CP.state(saved,id).gearRanks[itemId],7);
 assert.equal(CG.flags(CP.makeActor(saved,id)).nightmare,14);
});

test('gear modifies actual combat stats, healing, shielding, summons and temporary thresholds',()=>{
 const m=model(),{CP,C,R}=m;
 const actor=(id,ranks,level=65)=>CP.makeActor(profile(m,id,level,ranks),id);
 const near=(a,b)=>assert.ok(Math.abs(a-b)<.011,`${a} != ${b}`);
 const plainSativa=actor('sativa',[0,0,0],20),sativa=actor('sativa',[1,1,0],20);
 near(sativa.innerPower,plainSativa.innerPower*1.03);
 near(sativa.maxMana,plainSativa.maxMana+1);
 near(R.energyRegen(sativa),R.energyRegen(plainSativa)+1);
 const sam=actor('samaira',[0,0,4]),hound=CP.summon(sam,{health:1,turns:1,defense:1,evasion:1,min:1,max:1,chance:0},{x:0,y:0});
 assert.equal(sam.critDamage,133);
 assert.equal(hound.critDamage,133);
 const carlia=actor('carlia',[3,0,0]),baseCarlia=actor('carlia',[0,0,0]);
 near(R.shieldAmount({shieldFlat:100},carlia),106);
 assert.equal(R.healingRange({healing:{min:100,max:100}},carlia).min,106);
 assert.deepEqual(plain(R.healingRange({activation:'item',healing:{min:100,max:100}},carlia)),plain(R.healingRange({healing:{min:100,max:100}},baseCarlia)));
 const cynthia=actor('cynthia',[0,0,2]),cBase=R.effectiveStat(cynthia,'accuracy'),ctx={actors:[cynthia],random:()=>.5};
 C.applyEffect(cynthia,cynthia,{type:'psychicSword',turns:2,x:1,y:1},ctx);
 near(R.effectiveStat(cynthia,'accuracy'),cBase*1.04);
 assert.equal(R.effectiveStat(cynthia,'critChance'),cynthia.critChance+4);
 const wrathnar=actor('wrathnar',[0,4,4]);
 wrathnar.hp=200;
 const missing=wrathnar.maxhp-wrathnar.hp;
 assert.equal(R.effectiveStat(wrathnar,'damageReduction'),2);
 C.startTurn(wrathnar,{actors:[wrathnar]});
 assert.equal(wrathnar.hp,200+Math.floor(missing*.02));
 wrathnar.hp=Math.ceil(wrathnar.maxhp*.35);
 assert.equal(R.effectiveStat(wrathnar,'damageReduction'),1);
});

test('every stat line gains at least one displayed point or 0.1 percentage points per gear rank',()=>{
 const {CP,CG,P}=model();
 for(const owner of Object.keys(CP.CATALOG))for(const level of [1,5,10,30,65])for(const item of CG.items(owner)){
  const p={companions:{version:2,roster:{[owner]:{unlocked:true,level}}}};
  const keys=new Set([...Object.keys(item.percent||{}),...Object.keys(item.flat||{})]);
  const ungeared=CP.stats(p,owner);
  let previous=ungeared;
  const max=item.plans.filter(plan=>plan.level<=level).length;
  for(let rank=1;rank<=max;rank++){
   CP.state(p,owner).gearRanks[item.id]=rank;
   const current=CP.stats(p,owner),actor=CP.makeActor(p,owner);
   for(const key of keys){
    const rate=P.RATE_KEYS.has(key),delta=current[key]-(previous[key]||0);
    assert.ok(delta>=(rate?.1:1)-1e-8,`${owner} Lv${level} ${item.id} rank ${rank} ${key}: ${delta}`);
    if(rate)assert.ok(Number.parseFloat(P.formatStat(key,current[key]))-Number.parseFloat(P.formatStat(key,previous[key]))>=.1-1e-8);
    else assert.ok(Math.floor(current[key])-Math.floor(previous[key])>=1);
    assert.equal(actor.baseStats[key],current[key]);
   }
   previous=current;
  }
 }
 // Exercise a sub-minimum percentage stat line as well as the existing flat % lines.
 const item=CG.items('samaira')[2],old=item.flat.critDamage;
 try{
  item.flat.critDamage=.01;
  const stats={critDamage:125,passiveFlags:{}};
  CG.applyStats(stats,'samaira',{'samaira-3':7});
  assert.equal(stats.critDamage,125.7);
 }finally{item.flat.critDamage=old;}
});

test('landed attacks, kills, dodges, Thủy Ấn, Âm Sắc and spell procs honor their conditions',()=>{
 const m=model(),{R,C,CP}=m;
 const actor=(id,ranks)=>CP.makeActor(profile(m,id,65,ranks),id);
 const enemy=(id='target',x=1)=>C.makeActor({health:4000,energy:100,strength:10,innerPower:1,accuracy:100,evasion:0,armor:0,magicResist:0,critChance:0,critDamage:125,damageReduction:0},{id,team:'enemy',x,y:0});
 const hit={id:'attack',name:'Đòn thường',kind:'enemy',guaranteedHit:true,damageType:'true',true:{min:100,max:100}};
 const skill={...hit,id:'skill',name:'Kỹ năng',kind:'area',radius:3};
 const a=actor('anastasia',[0,0,5]),target=enemy();
 let ctx={actors:[a,target],random:()=>.99};
 assert.equal(C.attack(a,target,hit,ctx).damage,110);
 C.applyEffect(a,target,{type:'madness',turns:1},ctx,{roll:false});
 assert.equal(C.attack(a,target,hit,ctx).damage,115);
 assert.equal(C.attack(a,target,skill,ctx).damage,100);

 const sativa=actor('sativa',[0,0,4]);ctx={actors:[sativa,target],random:()=>.99};
 assert.equal(C.attack(sativa,target,hit,ctx).damage,100);
 C.applyEffect(sativa,target,{type:'poison',turns:1},ctx,{roll:false});
 assert.equal(C.attack(sativa,target,hit,ctx).damage,108);

 const fleur=actor('fleurdelys',[2,0,7]),target2=enemy();
 ctx={actors:[fleur,target2],random:()=>0};
 const marked={...hit,waterMarkBonus:{base:100}};
 C.applyEffect(fleur,target2,{type:'waterMark',turns:2},ctx,{roll:false});
 assert.equal(C.waterMarkDamage(fleur,marked),105);
 C.attack(fleur,target2,marked,ctx);
 assert.equal(target2.statuses.waterMark.sourceId,fleur.id);

 const robin=actor('robin',[3,0,4]);
 robin.mana=10;ctx={actors:[target,robin],random:()=>.9999};
 const crit=robin.critDamage,missing=robin.maxMana-robin.mana;
 assert.equal(C.attack(target,robin,{...hit,guaranteedHit:false},ctx).hit,false);
 assert.equal(robin.mana,R.round2(10+missing*.04));
 assert.equal(R.effectiveStat(robin,'critDamage'),crit);
 C.startTurn(robin,ctx);
 assert.equal(R.effectiveStat(robin,'critDamage'),crit+6);
 C.endTurn(robin,ctx);
 assert.equal(R.effectiveStat(robin,'critDamage'),crit);

 const bruno=actor('bruno',[0,0,3]),nearby=enemy('nearby',2);
 Object.assign(bruno,{x:0,y:0,hp:100});nearby.hp=1;
 C.damage(nearby,1,{source:target}, {actors:[bruno,nearby]});
 assert.equal(bruno.hp,100+Math.floor((bruno.maxhp-100)*.02));

 const carlia=actor('carlia',[0,0,4]),targets=[enemy('first'),enemy('second')];
 carlia.mana=10;ctx={actors:[carlia,...targets],random:()=>.99};
 for(let i=0;i<3;i++)C.resolveCast(carlia,skill,targets,ctx);
 assert.equal(carlia.buffs.soundColor.stacks,3);
 const mana=carlia.mana,expected=R.round2(mana+(carlia.maxMana-mana)*.08);
 const cast=C.resolveCast(carlia,skill,targets,ctx);
 assert.deepEqual(plain(cast.results.map(r=>r.damage)),[108,100]);
 assert.equal(carlia.mana,expected);
 assert.equal(carlia.buffs.soundColor,undefined);

 const zag=actor('zagreus',[0,0,7]),victim=enemy();
 ctx={actors:[zag,victim],random:()=>0};
 assert.equal(C.attack(zag,victim,skill,ctx).damage,140);
 ctx.random=()=>.9999;
 assert.equal(C.attack(zag,victim,skill,ctx).damage,100+.02*victim.maxhp);
});

for(const standalone of [false,true])test(`gear panel previews, upgrades and saves in the ${standalone?'offline':'web'} client`,()=>{
 const m=model(),id='anastasia',raw=profile(m,id,1,[0,0,0],{world:{materials:{'industrial-stone-1':1}}});
 const h=setup({create:false,battle:false,standalone,saved:plain(raw)});
 try{
  h.$('#continue-character').click();
  h.$('[data-view="companions"]').click();
  h.$('.companion-open[data-companion="anastasia"]').click();
  const panel=h.$('.companion-gear-panel');
  assert.equal(panel.querySelectorAll('.companion-gear-card').length,3);
  assert.ok(panel.compareDocumentPosition(h.$('.companion-loadout-panel'))&h.window.Node.DOCUMENT_POSITION_FOLLOWING);
  h.$('[data-companion-gear-info="anastasia-1"]').click();
  const preview=h.$('#game-tooltip-content').textContent;
  assert.match(preview,/Hiện tại · Bậc 0/);
  assert.match(preview,/Bậc tiếp theo · 1/);
  assert.match(preview,/Nội lực\s*\+2.5%/);assert.doesNotMatch(preview,/tối thiểu/);
  assert.match(preview,/Nội năng\s*\+1/);
  assert.match(preview,/Đá công nghiệp cấp 1\s*1 \/ 1/);
  assert.match(preview,/Relz\s*5,000 \/ 100/);
  assert.ok(h.$('[data-companion-gear-upgrade="anastasia-2"]').disabled);
  h.$('[data-companion-gear-upgrade="anastasia-1"]').click();
  const saved=JSON.parse(h.window.localStorage.getItem('remnant-character-v4'));
  assert.equal(saved.companions.roster[id].gearRanks['anastasia-1'],1);
  assert.equal(saved.world.materials['industrial-stone-1'],0);
  assert.equal(saved.relz,4900);
  assert.equal(h.$('[data-companion-stat="innerPower"]').textContent,'14');
  assert.equal(h.$('[data-companion-stat="internalEnergy"]').textContent,'5');
  assert.equal(h.window.RemnantCompanions.stats(saved,'anastasia').internalEnergy,5);
  assert.match(h.$('[data-companion-gear-info="anastasia-1"]').textContent,/Bậc 1 \/ 7/);
  assert.ok(h.$('[data-companion-gear-upgrade="anastasia-1"]').disabled);
 }finally{h.window.close();}
});
