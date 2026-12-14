import test from 'node:test';
import assert from 'node:assert/strict';
import {model} from './model.mjs';

test('Western relay: all skill cues, on-hit rolls, charge consumption and resource transfer',()=>{
 const {R,C,N,V}=model();
 for(const type of ['westTamer','westHexer','westBreaker']){
  const mage=type==='westHexer';
  const a=C.makeActor(R.statsFor(mage?'Wizard':'Fighter',63),{classId:null,id:type,foeType:type,archetype:type,damageType:mage?'magic':'physical',team:'enemy',level:63,hp:120,mana:0});
  const b=C.makeActor({...R.statsFor('Fighter',62),health:50000},{id:'b',team:'hero',classId:'Fighter'});
  const kit=N.kit(a),events=[];
  const cast=(slot,roll)=>C.resolveCast(a,kit[slot],slot===3?[]:[b],{actors:[a,b],random:()=>roll,emit:id=>events.push(id)},a);
  assert.equal(kit.length,4);
  for(const sk of kit)assert.equal(V.describe(sk,a).forestType,type);
  if(type==='westTamer'){
   for(const [i,key] of [[1,'offBalance'],[2,'bleed']]){
    assert.equal(cast(i,.55).hits,1);
    assert.ok(!b.statuses[key]);
    assert.equal(cast(i,.12).hits,1);
    assert.ok(b.statuses[key]);
   }
   cast(3,0);assert.equal(a.buffs.npcStats.statFlat.armorPenetration,25);
  }else if(mage){
   const mana=b.mana;
   cast(1,.55);assert.equal(b.mana,mana);assert.ok(!events.includes('westSiphon'));
   cast(1,.12);assert.equal(a.mana,R.round2(mana*.12));assert.equal(a.mana+b.mana,mana);
   assert.ok(events.includes('westSiphon'));
   cast(3,0);assert.ok(a.shield>0&&a.buffs.factoryWard);
  }else{
   for(let n=1;n<=3;n++){cast(0,.12);assert.equal(a.buffs.westRage.stacks,n);}
   assert.equal(cast(0,.99999).hits,0);assert.equal(a.buffs.westRage.stacks,3);
   assert.equal(cast(0,.55).criticals,1);assert.ok(!a.buffs.westRage);
   cast(1,.55);assert.ok(!b.statuses.stun);
   cast(1,.12);assert.ok(b.statuses.stun);
   a.hp=a.maxhp/2;cast(3,0);assert.equal(a.buffs.npcStats.statFlat.omniVamp,20);
  }
 }
});
