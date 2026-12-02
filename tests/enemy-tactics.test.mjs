import test from 'node:test';
import assert from 'node:assert/strict';
import {model} from './model.mjs';

test('enemy considers target health, available mana, area coverage, existing effects and line of sight',()=>{
 const {C,R,W,N}=model();
 const caster=C.makeActor(W.enemyStats({type:'darkSorcerer',level:18}),{id:'caster',team:'enemy',x:0,y:0});
 const target=(id,x,y)=>C.makeActor({...R.statsFor('Fighter',18),health:500},{id,team:'hero',x,y});
 const first=target('first',3,0),second=target('second',3,-.9);
 caster.kit=N.kit(caster);caster.basic=caster.kit[0];
 const plan=(enemies,visible=()=>true)=>N.attackPlan(caster,enemies,{actors:[caster,...enemies]},{visible,landingNear:()=>null});
 assert.notEqual(plan([first]).skill.id,'npc-darkSorcerer-burst');
 assert.equal(plan([first,second]).skill.id,'npc-darkSorcerer-burst');
 assert.equal(plan([first,second]).targets.length,2);
 caster.mana=15; // An affordable, useful silence should not be hoarded without a concrete follow-up.
 assert.equal(plan([first]).skill.id,'npc-darkSorcerer-curse');
 caster.mana=14;
 assert.equal(plan([first]).skill.id,'attack');
 caster.mana=caster.maxMana;
 const fresh=plan([first]);
 first.statuses.silence={turns:2};
 assert.ok(plan([first]).score<fresh.score,'an existing silence adds no control value; higher direct damage can still justify the spell');
 assert.equal(plan([first,second],()=>false),null);
 first.hp=1;second.x=3.9;second.y=0;
 const finishingPlan=plan([second,first]);
 assert.ok(finishingPlan.targets.includes(first));
});

test('Huyễn Thảo chooses a wounded ally in range and preserves the spell when no ally needs it',()=>{
 const {C,R,W,N}=model();
 const flower=C.makeActor(W.enemyStats({type:'flowerchomper',level:26}),{id:'flower',team:'enemy',x:0,y:0});
 const ally=C.makeActor(W.enemyStats({type:'flowerchomper',level:26}),{id:'ally',team:'enemy',x:2,y:0});
 const opponent=C.makeActor(R.statsFor('Fighter',26),{id:'hero',team:'hero',x:6,y:0});
 flower.kit=N.kit(flower);
 const plan=()=>N.supportPlan(flower,[flower,ally,opponent],[opponent],null,()=>true,()=>null);
 assert.equal(plan(),null);
 ally.hp=30;
 assert.equal(plan().target,ally);
 ally.statuses.disease={turns:2};
 assert.equal(plan(),null);
});
