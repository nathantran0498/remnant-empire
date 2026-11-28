import test from 'node:test';
import assert from 'node:assert/strict';
import {harness,model,plain} from './model.mjs';
test('class cooldowns are even at every rank, and former one-turn skills wait two turns',()=>{
 const {R,P}=model();
 const expected={
  Fighter:{'fighter-strike':2,'fighter-wind':2,'fighter-counter':4,'fighter-ascendance':8},
  Paladin:{'paladin-smite':2,'paladin-bash':2,'paladin-radiance':4},
  Rogue:{'rogue-dagger':2,'rogue-storm':4},
  Ranger:{'ranger-shot':2,'ranger-pierce':2,'ranger-rain':4},
  Warlock:{'warlock-chain':2,'warlock-eclipse':4,'warlock-apocalypse':6},
  Wizard:{'wizard-fire':2,'wizard-frost':2,'wizard-poison-pool':4},
 };
 for(const [classId,cooldowns] of Object.entries(expected)){
  assert.equal(R.basicAttack(classId).cd,0);
  for(const node of P.nodesFor(classId))for(let rank=1;rank<=5;rank++){
   const {cd}=P.abilityFor({classId},node.id,rank);
   assert.equal(cd%2,0,node.id);
   if(Object.hasOwn(cooldowns,node.id))assert.equal(cd,cooldowns[node.id],node.id);
   assert.equal(cd===0,node.activation==='passive',node.id);
  }
 }
});
test('learned Endurance stacks without refreshing duration and waits two whole turns after expiry',()=>{
 const {C,R,a,b,ctx,skill}=harness();a.passives.endurance=skill('fighter-endurance').passive.endurance;C.startTurn(a,ctx);C.attack(b,a,b.basic||{damageType:'physical',physical:1},ctx);assert.equal(a.buffs.endurance.stacks,1);C.endTurn(a,ctx);C.startTurn(a,ctx);C.attack(b,a,{damageType:'physical',physical:1},ctx);assert.equal(a.buffs.endurance.stacks,2);assert.equal(a.buffs.endurance.turns,2);C.endTurn(a,ctx);assert.equal(a.buffs.endurance.turns,1);C.startTurn(a,ctx);C.endTurn(a,ctx);assert.equal(a.buffs.endurance,undefined);assert.equal(R.cooldownRemaining(a.passiveCooldowns.endurance,a.turnCount),2);for(let n=0;n<2;n++){C.startTurn(a,ctx);C.attack(b,a,{damageType:'physical',physical:1},ctx);assert.equal(a.buffs.endurance,undefined);C.endTurn(a,ctx);}C.startTurn(a,ctx);C.attack(b,a,{damageType:'physical',physical:1},ctx);assert.ok(a.buffs.endurance);
});
test('counter only procs within1.5m and reactions cannot recurse; ice armor uses magic mitigation',()=>{
 const {C,a,b,ctx,events}=harness('Paladin');a.hp=a.maxhp=500;a.baseStats.health=500;b.basic={physical:10,damageType:'physical'};a.buffs.counter={chance:100};b.buffs.counter={chance:100};C.applyEffect(a,a,{type:'iceArmor',turns:2,scale:.5},ctx);C.attack(b,a,b.basic,ctx);assert.equal(events.filter(e=>e.type==='counter').length,1);assert.ok(events.some(e=>e.event==='damage'&&e.target===b&&e.type==='magic'));events.length=0;b.x=2;C.attack(b,a,b.basic,ctx);assert.equal(events.filter(e=>e.type==='counter').length,0);
});
test('Rogue step grants 3m immediately without restoring spent movement; next-hit penetration is consumed on attack',()=>{
 const {C,a,b,ctx,skill}=harness('Rogue');C.startTurn(a,ctx);const initial=a.move;a.move-=2;C.resolveCast(a,skill('rogue-step'),[],ctx);assert.equal(a.maxMove,initial+3);assert.equal(a.move,initial+1);C.resolveCast(a,skill('rogue-step'),[],ctx);assert.equal(a.move,initial+1);C.endTurn(a,ctx);C.startTurn(a,ctx);assert.equal(a.move,initial+3);assert.equal(a.buffs.nextMove.turns,1);C.attack(a,b,a.basic,ctx);assert.equal(a.buffs.nextPierce,undefined);C.endTurn(a,ctx);C.startTurn(a,ctx);assert.equal(a.move,initial);
});
test('Mirage stacks on hit and dodge up to four stacks and vanishes with its buff',()=>{
 const {C,R,a,b,ctx,skill}=harness('Rogue');a.hp=a.maxhp=10000;C.startTurn(a,ctx);C.resolveCast(a,skill('rogue-mirage'),[],ctx);for(let n=0;n<30;n++){b.hp=b.maxhp;C.attack(a,b,a.basic,ctx);}assert.equal(a.buffs.mirage.stacks,4);assert.equal(R.effectiveStat(a,'accuracy'),a.baseStats.accuracy+16);ctx.random=()=>.9999;C.attack(b,a,{damageType:'physical',physical:1},ctx);assert.equal(a.buffs.mirage.stacks,4);C.endTurn(a,ctx);for(let n=0;n<2;n++){C.startTurn(a,ctx);C.endTurn(a,ctx);}assert.equal(a.buffs.mirage,undefined);
});
test('execute uses hero maxHP threshold, only after HP damage and excludes Boss/Miniboss',()=>{
 for(const rank of [undefined,'boss','miniboss']){const {C,a,b,ctx,skill}=harness('Rogue');a.maxhp=1000;b.hp=140;b.rank=rank;const result=C.attack(a,b,skill('rogue-finisher'),ctx);assert.ok(result.hit);assert.equal(b.hp===0,!rank);}
 const {C,a,b,ctx,skill}=harness('Rogue');a.maxhp=1000;b.hp=140;b.shield=1000;C.attack(a,b,skill('rogue-finisher'),ctx);assert.equal(b.hp,140);
});
test('Paladin Thần Phạt produces separate physical and magic events and applies no unlearned on-hit bonus',()=>{const {C,a,b,ctx,events,skill}=harness('Paladin');C.attack(a,b,skill('paladin-verdict'),ctx);const damage=events.filter(e=>e.amount&&e.target===b);assert.deepEqual(damage.map(e=>e.type),['physical','magic']);});
test('arcane mastery updates final spell damage and charges only learned active spells',()=>{const {C,R,a,ctx,skill}=harness('Wizard');const fire=skill('wizard-fire'),before=R.damageRange(fire,a).min.magic;C.resolveCast(a,skill('wizard-mastery'),[],ctx);assert.ok(R.damageRange(fire,a).min.magic>before);assert.equal(C.skillCost(a,fire),3);assert.equal(C.skillCost(a,a.basic),0);assert.equal(C.skillCost(a,R.basicAttack('Wizard')),0);assert.equal(C.skillCost(a,{id:'potion',cost:2}),2);});
test('drain heals once per cast; trueOnHit and divine blessing use their explicit flat/scaled exceptions',()=>{const {C,a,b,ctx,skill,events}=harness('Warlock');a.hp=1;C.resolveCast(a,skill('warlock-drain',5),[b],ctx);assert.ok(a.hp>1);assert.equal(events.filter(e=>e.event==='heal'&&e.kind==='drain').length,1);a.passives.trueOnHit=.02;C.applyEffect(a,a,{type:'divineBlessing',turns:3,amount:16},ctx);events.length=0;C.attack(a,b,a.basic,ctx);assert.deepEqual(events.filter(e=>e.amount&&e.target===b).map(e=>e.type),['magic','physical','true','magic']);});
test('equipment procs share definitions, heal actual HP damage, restore missing energy and reflect without chains',()=>{
 for(const effect of ['freeze','poison','bleed','burn','armorBreak','resistBreak','silence','disease']){const {C,E,a,b,ctx}=harness();a.equipmentItems=[{special:{effect,chance:100}}];C.attack(a,b,a.basic,ctx);assert.ok(b.statuses[effect],effect);assert.equal(b.statuses[effect].sourceId,a.id);assert.equal(b.statuses[effect].name,E.DEFINITIONS[effect].name);}
 const {C,a,b,ctx,events}=harness();a.hp=1;a.omniVamp=5;a.mana=0;a.equipmentItems=[{special:{effect:'energyRestore',chance:100}},{special:{effect:'reflect',chance:100}}];b.equipmentItems=[{special:{effect:'reflect',chance:100}}];const r=C.attack(a,b,a.basic,ctx);assert.ok(events.some(e=>e.event==='heal'&&e.target===a));assert.equal(a.mana,a.maxMana*.1);assert.ok(events.filter(e=>e.amount).length<=3);assert.ok(r.hpDamage>0);
});

test('movement buffs share the real speed stat, respect slow/root and expire without compounding',()=>{
 const {C,R,a,b,ctx,skill}=harness('Rogue');C.startTurn(a,ctx);C.resolveCast(a,skill('rogue-step'),[],ctx);assert.equal(R.effectiveStat(a,'speed'),11);assert.equal(a.maxMove,11);assert.equal(a.move,11);C.endTurn(a,ctx);C.startTurn(a,ctx);assert.equal(R.effectiveStat(a,'speed'),11);assert.equal(a.maxMove,11);assert.equal(a.move,11);a.statuses.slow={power:.5};assert.equal(R.effectiveStat(a,'speed'),5.5);delete a.statuses.slow;C.endTurn(a,ctx);C.startTurn(a,ctx);assert.equal(a.move,8);
 a.move=6;C.applyEffect(b,a,{type:'slow',turns:2,chance:100,power:.5},ctx);assert.equal(a.maxMove,4);assert.equal(a.move,2);C.applyEffect(b,a,{type:'root',turns:2,chance:100},ctx);C.resolveCast(a,{extraMove:3},[],ctx);assert.equal(a.move,0);assert.equal(R.effectiveStat(a,'speed'),0);
});
test('Rogue step adds only the effective movement delta under slow and cannot bypass root',()=>{
 for(const control of ['slow','root']){const {C,R,a,b,ctx,skill}=harness('Rogue');C.startTurn(a,ctx);C.applyEffect(b,a,{type:control,turns:2,chance:100,power:.5},ctx);a.move=Math.max(0,a.move-1);const before=a.move;C.resolveCast(a,skill('rogue-step'),[],ctx);assert.equal(a.maxMove,control==='slow'?5.5:0);assert.equal(a.move,before+(control==='slow'?1.5:0));assert.equal(a.baseStats.speed,8);assert.equal(R.effectiveStat(a,'speed'),a.maxMove);}
});
test('buffed damage preview equals resolved non-critical damage and never consumes a buff during preview',()=>{
 for(const [classId,id] of [['Rogue','rogue-assassinate'],['Paladin','paladin-verdict'],['Wizard','wizard-fire']]){const {C,a,b,ctx,skill}=harness(classId);ctx.random=()=>0;a.baseStats.critChance=0;b.hp=300;a.buffs.nextStrike={power:.15};a.statuses.weakness={power:.15};a.passives.trueOnHit=.02;C.applyEffect(a,a,{type:'divineBlessing',turns:3,amount:16},ctx);const preview=C.previewAttack(a,b,skill(id));assert.ok(a.buffs.nextStrike);const result=C.attack(a,b,skill(id),ctx);assert.equal(result.damage,preview.min,id);assert.equal(a.buffs.nextStrike,undefined);}
});
test('all 120 skill nodes apply their advertised damage, buffs, healing, shields or learned passives at every rank',()=>{
 const base=harness(),ids=Object.keys(base.R.CLASSES);let checked=0;
 for(const classId of ids)for(const node of base.P.nodesFor(classId))for(let rank=1;rank<=5;rank++){
  const {C,R,P,p,a,b,ctx,skill}=harness(classId,60);ctx.random=()=>0;a.baseStats.critChance=0;a.hp=Math.floor(a.maxhp/2);const resolved=skill(node.id,rank),before=a.hp;
  if(node.activation==='passive'){const buy=id=>{const n=P.nodesFor(classId).find(n=>n.id===id);for(const [required] of n.prereqs)if(!P.rankOf(p,required))buy(required);assert.ok(P.learn(p,id));};for(let n=0;n<rank;n++)buy(node.id);const stats=P.characterStats(p);for(const key of Object.keys(resolved.bonus||{}))assert.ok(stats[key]>R.statsFor(classId,30)[key]);for(const key of Object.keys(resolved.passive||{}))assert.deepEqual(plain(stats.passiveFlags[key]),plain(resolved.passive[key]));}
  else if(resolved.kind==='zone'){C.applyEffect(a,b,resolved.zoneStatus,ctx);assert.ok(b.statuses[resolved.zoneStatus.type]);}
  else{const result=C.resolveCast(a,resolved,[b],ctx);if(R.damageTypeOf(resolved)){assert.equal(result.hits,resolved.shardWaves||resolved.strikes||1,node.id);assert.ok(b.hp<b.maxhp,node.id);}if(resolved.healing)assert.ok(a.hp>before,node.id);if(resolved.shieldFlat||resolved.shieldHealth||resolved.shieldPerHit)assert.ok(a.shield>0,node.id);if(resolved.regen)assert.ok(a.buffs.regen);for(const e of resolved.buffs||[])assert.ok(a.buffs[e.type],node.id);for(const e of [resolved.status,resolved.trapStatus,resolved.aura].filter(Boolean))if(e.type==='knockback')assert.ok(b.pendingKnockback);else assert.ok(b.statuses[e.type],node.id);}
  checked++;
 }
 assert.equal(checked,600);
});


test('all Warlock drain skills exceed the former 20% maxHP cap at every rank and heal once per cast',()=>{
 for(const id of ['warlock-drain','warlock-harvest','warlock-apocalypse'])for(let rank=1;rank<=5;rank++){
  const {C,R,a,b,ctx,events,actors,skill}=harness('Warlock');a.hp=1;a.maxhp=500;a.innerPower=a.baseStats.innerPower=1000;a.baseStats.critChance=0;ctx.random=()=>0;b.hp=b.maxhp=10000;
  const ability=skill(id,rank),targets=[b];if(id!=='warlock-drain'){const other=C.makeActor({...b.baseStats,health:10000},{id:'other',name:'Other',team:'enemy',x:1,y:1});actors.push(other);targets.push(other);}
  const result=C.resolveCast(a,ability,targets,ctx),healing=events.filter(e=>e.event==='heal'&&e.kind==='drain');assert.equal(result.hits,targets.length);assert.equal(healing.length,1);assert.equal(healing[0].amount,Math.min(499,Math.floor(result.hpDamage*ability.drain)));assert.ok(healing[0].amount>100,id+' rank '+rank);assert.equal(ability.drainCap,undefined);assert.match(R.skillBodyHTML(ability,a),/sát thương thực gây ra/);assert.doesNotMatch(R.skillBodyHTML(ability,a),/tối đa .*Máu mỗi lần/);
 }
});
test('Warlock drain uses actual damage plus its per-hit minimum, excludes misses and respects disease and maxHP',()=>{
 for(const id of ['warlock-drain','warlock-harvest','warlock-apocalypse'])for(const state of ['shield','overkill','miss','disease','almost-full']){
  const {C,a,b,ctx,skill}=harness('Warlock');a.hp=1;a.maxhp=500;a.innerPower=a.baseStats.innerPower=1000;a.baseStats.critChance=0;ctx.random=()=>0;b.hp=b.maxhp=10000;if(state==='shield')b.shield=100000;if(state==='overkill')b.hp=1;if(state==='miss'){ctx.random=()=>.99999;b.evasion=b.baseStats.evasion=10000;}if(state==='disease')C.applyEffect(b,a,{type:'disease',turns:1,chance:100},ctx);if(state==='almost-full')a.hp=499;const before=a.hp,ability=skill(id,5),result=C.resolveCast(a,ability,[b],ctx);assert.equal(a.hp-before,state==='disease'||state==='miss'?0:Math.min(500-before,Math.floor(Math.max(result.hpDamage*ability.drain,ability.drainMin))),id+' '+state);assert.ok(a.hp<=a.maxhp);if(state==='miss')assert.equal(result.hits,0);if(state==='shield')assert.equal(result.hpDamage,0);if(state==='overkill')assert.equal(result.hpDamage,1);
 }
});
