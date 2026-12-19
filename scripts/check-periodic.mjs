// Test through real effect application and turn starts, including snapshot fallback.
import assert from 'node:assert/strict';
import {model} from './model.mjs';
const {C,CP,R,P,Spore,E,Shade}=model();
function fight(pen=0,def=100){
 const stats={...R.statsFor('Wizard',50),strength:200,innerPower:400,armorPenetration:pen,magicPenetration:pen};
 const s=C.makeActor(stats,{id:'caster',team:'hero',name:'Caster'}),t=C.makeActor({...stats,armor:def,magicResist:def,health:2000,damageReduction:0},{id:'target',name:'Target',team:'enemy',level:40});
 const hits=[];
 const ctx={actors:[s,t],random:()=>0,emit:(kind,data)=>{if(kind==='damage')hits.push(data);}};
 return {s,t,ctx,hits};
}
const expected=(raw,type,mr)=>Math.max(1,Math.floor(raw*(type==='physical'?200/(200+mr):raw/(raw+mr))+1e-9));
const cases=[
 ['burn','magic',150,.2],['bleed','physical',150,.2],['poison','magic',30,.25],
 ['soulFire','magic',190,.25],['foxFire','magic',90,.2]
];
for(const [id,type,raw,bypass] of cases)for(const defense of [0,100])for(const pen of [0,15,90]){
 const {s,t,ctx,hits}=fight(pen,defense);
 if(id==='foxFire')t.hp=800;
 const spec=id==='foxFire'?{...CP.basic('irisha').foxFire,chance:100}:{healthRatioOverride:.03,damageType:'true'};
 C.applyEffect(s,t,{...spec,type:id,turns:2},ctx,{roll:false});
 const actual=t.statuses[id];
 assert.equal(actual.damageType,type);
 assert.equal(hits.length,0);
 const n=expected(raw,type,defense*Math.max(0,1-bypass-pen/100));
 if(id!=='foxFire')assert.equal(C.periodicDamage(t,actual,s),n);
 C.startTurn(t,ctx);
 assert.equal(hits.length,1,id);
 assert.equal(hits[0].amount,n,id+' '+defense+' '+pen);
 assert.equal(hits[0].type,type);
 assert.equal(hits[0].effect,id);
 assert.equal(hits[0].source,s);
 assert.equal(R.effectiveStat(t,'magicResist'),defense);
 assert.equal(R.effectiveStat(t,'armor'),defense);
}
for(let layers=1;layers<=4;layers++){
 const {s,t,ctx,hits}=fight(10);
 s.companionId='sativa';s.basic=CP.basic('sativa');
 Spore.poison(s,t,layers,ctx);
 if(layers===4)Spore.poison(s,t,2,ctx);
 const e=t.statuses.mutantPoison;
 assert.equal(e.stacks,layers);
 assert.equal(R.effectiveStat(t,'magicResist'),100-2.5*layers);
 assert.equal(C.periodicBase(t,e,s),60*layers);
 C.startTurn(t,ctx);
 assert.equal(hits[0].amount,expected(60*layers,'magic',(100-2.5*layers)*.65));
 assert.equal(hits[0].type,'magic');
}
{
 const {s,t,ctx,hits}=fight(0,0);
 s.companionId='sativa';s.basic=CP.basic('sativa');
 const pet=C.makeActor({...s.baseStats,innerPower:10},{team:s.team,id:'pet',sativaReanimated:true,sativaOwnerId:s.id});
 ctx.actors.push(pet);
 C.applyEffect(pet,t,{type:'mutantPoison',stacks:1},ctx,{roll:false});
 const e=t.statuses.mutantPoison;
 assert.equal(e.sourceId,s.id);
 assert.equal(C.periodicBase(t,e,s),60);
 ctx.actors=[t];
 C.startTurn(t,ctx);
 assert.equal(hits[0].amount,60);
}
{
 const {s,t,ctx,hits}=fight(0,0);
 const poison=P.coreStatus('poison',s);
 t.maxhp=3200;
 C.tickEffect(t,poison,ctx);
 s.buffs.courage={power:.5};
 C.tickEffect(t,poison,ctx);
 ctx.actors=[t];
 C.tickEffect(t,{...poison,healthRatio:.04},ctx);
 assert.deepEqual(hits.map(h=>h.amount),[30,45,30]);
}
{
 const {s,t,ctx,hits}=fight(0,0);
 const old={type:'bleed',damageType:'true',healthRatio:.03,sourceId:s.id};
 C.tickEffect(t,old,ctx,{extra:true});
 C.tickEffect(t,{...old,type:'deepWound',healthRatio:.04},ctx);
 assert.deepEqual(hits.map(h=>[h.type,h.amount]),[['physical',150],['true',80]]);
 assert.equal(E.resolve({type:'soulFire',healthRatio:.04}).healthRatio,.075);
 assert.equal(R.finalDamageRange({min:{magic:100},max:{magic:100}},s,{...t,baseStats:{...t.baseStats,magicResist:100}},.25).min,50);
}
for(const defense of [0,1000]){
 const {s,t,ctx}=fight(0,defense);
 for(const type of ['bleed','deepWound'])C.applyEffect(s,t,{type,turns:2},ctx,{roll:false});
 assert.equal(Shade.wound(s,t).type,defense?'deepWound':'bleed');
}
console.log('Periodic damage verified for six effects, four stack counts, penetration, summons and snapshots.');
