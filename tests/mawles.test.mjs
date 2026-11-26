import test from 'node:test';import assert from 'node:assert/strict';import {model,plain,harness} from './model.mjs';
const m=model(),{W,R,N,C,J,P}=m;
const enemy=(type,level,id=type,team='enemy')=>C.makeActor(W.enemyStats({type,level}),{id,team,x:1,y:1});
test('Mawles access, fixed entrances, seeded roster bands and reachable landmarks persist through reload',()=>{
 assert.deepEqual(plain(W.dimensions(W.ZONES.mawles)),{width:85,height:48});assert.equal(W.zoneAccess({level:25},'mawles').allowed,false);assert.equal(W.zoneAccess({level:26},'mawles').allowed,true);
 const portal=W.PORTALS.solgaard.find(p=>p.destination==='mawles');assert.equal(portal.x,3.3);assert.equal(portal.y,20.1);assert.ok(W.walkable(W.ZONES.solgaard,portal));
 for(let seed=0;seed<16;seed++){const zone=W.generateZone('mawles',seed);assert.equal(zone.encounters.length,17);assert.ok(zone.npcs.some(n=>n.id==='simon'));assert.ok(W.walkable(zone,W.portalArrival(zone,portal.arrivalPortalId)));for(const e of [...zone.encounters,...zone.resources,...zone.npcs,...W.MAWLES_QUEST_POINTS]){assert.ok(W.walkable(zone,e),`${seed} ${e.id} blocked`);if(seed<3)assert.ok(W.approach(zone,zone.spawn,e),`${seed} ${e.id} unreachable`);}for(const e of zone.encounters){assert.ok(e.members.length>=2&&e.members.length<=3);for(const member of e.members){const f=W.FOES[member.type];assert.ok(member.level>=f.minLevel&&member.level<=f.maxLevel);}}}
 const state=W.normalize({zoneId:'mawles',seeds:{mawles:321},positions:{mawles:{x:85,y:43}}});assert.equal(W.normalize(state).seeds.mawles,321);assert.equal(W.getZone(state).encounters[0].id,'mawles-pack-0');assert.notDeepEqual(plain(W.generateZone('mawles',1).encounters),plain(W.generateZone('mawles',2).encounters));
});
test('Mawles keeps distinct roles and applies the new health and damage budget once per combatant',()=>{
 const expected=[
  ['flowerchomper',26,205,54.4,23.4,30.6,34.85,16.56,162,.71],
  ['flowerchomper',29,249,70.31,29.61,38.16,36.98,18.77,199,.72],
  ['silverlion',28,257,71.1,51.92,39.6,36.27,18.4,204,.72],
  ['silverlion',30,294,75.6,55,42.3,37.68,20.24,236,.72],
  ['monkey',30,227,75.6,45,50.4,37.68,23.92,182,.72],
  ['monkey',32,269,78.84,51.84,57.96,39.1,26.5,218,.73]
 ];
 for(const [type,level,health,damage,armor,magicResist,accuracy,evasion,groupHealth,damageScale]of expected){
  const member={type,level},single=W.enemyStats(member),pack=W.enemyStats(member,0,3);
  for(const [key,value]of Object.entries({health,damage,armor,magicResist,accuracy,evasion}))assert.equal(single[key],value,type+' Lv'+level+' '+key);
  assert.equal(pack.health,groupHealth);
  assert.equal(pack.damage,damage);
  assert.equal(pack.damageScale,damageScale);
  const skill=N.kit(pack)[0],max=R.damageRange(skill,pack).max[pack.damageType];
  assert.ok(Math.abs(max-damage*(type==='silverlion'?1.05:1)*damageScale)<1e-9);
 }
 assert.equal(W.enemyStats({type:'greatBear',level:25}).strength,97);assert.equal(W.enemyStats({type:'greatBear',level:25}).magicResist,45);const bearEscort=W.enemyStats(W.FRONTIER_MINIBOSS.members[1],1,3);assert.equal(bearEscort.health,195);assert.equal(bearEscort.accuracy,18);assert.equal(W.enemyStats({type:'krokk',level:10}).critDamage,145);
});
test('lotus weakness stacks on hit and refreshes; thorn scar ticks physical damage and lowers accuracy',()=>{const a=enemy('flowerchomper',26),b=enemy('silverlion',28,'b','hero'),ctx={actors:[a,b],random:()=>0};const skill=N.kit(a)[0];for(let i=0;i<6;i++)C.attack(a,b,skill,ctx);assert.equal(b.statuses.lotusWeakness.stacks,4);assert.equal(b.statuses.lotusWeakness.turns,2);assert.ok(Math.abs(R.effectiveStat(b,'magicResist')-b.magicResist*.88)<1e-9);
 C.applyEffect(a,b,{type:'thornScar',turns:2},ctx,{roll:false});assert.equal(R.effectiveStat(b,'accuracy'),b.accuracy*.88);const hp=b.hp;C.startTurn(b,ctx);assert.ok(b.hp<hp);const fresh=enemy('silverlion',28,'fresh','hero');C.attack(a,fresh,skill,{actors:[a,fresh],random:()=>.999});assert.ok(!fresh.statuses.lotusWeakness);
});
test('Mawles support heals ally, grants real buffs, consumes prey strike only when hit, vengeance persists',()=>{
 const lion=enemy('silverlion',28),friend=enemy('monkey',30),foe=enemy('flowerchomper',26,'foe','hero'),flower=enemy('flowerchomper',26);friend.x=1.4;const ctx={actors:[lion,friend,foe,flower],random:()=>0};friend.hp=20;const heal=N.kit(flower)[2],target=N.supportTarget(flower,heal,ctx.actors);assert.equal(target,friend);C.resolveCast(flower,heal,[],ctx,target);assert.equal(friend.hp,Math.floor(20+(friend.maxhp-20)*.12));assert.equal(R.effectiveStat(friend,'magicResist'),friend.magicResist*1.12);
 const howl=N.kit(lion)[2];C.resolveCast(lion,howl,[],ctx);assert.ok(friend.buffs.preyStrike);C.attack(lion,foe,N.kit(lion)[0],{...ctx,random:()=>.999});assert.ok(lion.buffs.preyStrike);C.attack(lion,foe,N.kit(lion)[0],ctx);assert.ok(!lion.buffs.preyStrike);
 C.damage(friend,10000,{source:foe},ctx);assert.equal(lion.buffs.npcVengeance.stacks,1);assert.equal(R.effectiveStat(lion,'strength'),lion.strength*1.15);assert.equal(R.effectiveStat(lion,'critChance'),22);assert.ok(lion.buffs.npcVengeance.permanent);assert.equal(N.usable(lion,N.kit(lion)[3]),false);
});
test('monster revisions use actual mechanics including pierce proc, persistent fury and boss group buff',()=>{
 const a=enemy('frontierThief',22),b=enemy('silverlion',28,'b','hero'),ctx={actors:[a,b],random:()=>0};const skill=N.kit(a)[0],prepared=N.prepareAttack(a,b,skill,ctx);assert.ok(prepared.npcPierceBonus>0);assert.equal(N.kit(enemy('bat',10))[1].drain,.1);assert.equal(N.kit(enemy('alpha',5))[3].buffs.length,1);assert.equal(N.kit(enemy('alpha',5))[3].buffs[0].type,'npcFury');
 const boss=enemy('greatBear',25),cub=enemy('bearCub',25),other=enemy('wolf',5);const h={actors:[boss,cub,other],random:()=>0};C.resolveCast(boss,N.kit(boss)[3],[],h);assert.equal(R.effectiveStat(cub,'armorPenetration'),12);assert.ok(R.effectiveStat(cub,'accuracy')>cub.accuracy);assert.ok(!other.buffs.npcStats);
 for(const type of ['flowerchomper','silverlion','monkey'])for(const skill of N.kit(enemy(type,30))){assert.doesNotThrow(()=>R.skillBodyHTML(skill,enemy(type,30)));if(skill.id!=='attack')assert.ok(m.V.CATALOG[skill.id]);}
});
function completedProfile(){const p=P.normalizeProgress({name:'Explorer',classId:'Fighter',level:26});J.normalize(p);for(const ch of Object.values(J.CHAINS).filter(c=>c.number<7))for(const id of ch.ids)p.quests.entries[id]={...p.quests.entries[id],status:'completed',completed:1};return p;}
test('main chain 7 unlocks after 6 and level 26; every objective, turn-in, reward and save round trip works',()=>{
 const fresh=P.normalizeProgress({name:'Fresh',classId:'Fighter',level:60});assert.equal(J.state(fresh,'mawles-orders').status,'locked');const p=completedProfile();p.level=25;assert.equal(J.state(p,'mawles-orders').status,'locked');p.level=26;assert.equal(J.state(p,'mawles-orders').status,'available');assert.equal(J.journal(p,'main').some(d=>d.chain==='mawlesResearch'),false);
 let xp=0;for(const id of J.MAWLES_CHAIN){const d=J.DEFINITIONS[id];assert.ok(J.accept(p,id,d.npcId));if(d.kind==='talk')J.recordTalk(p,d.turnInNpcId||d.npcId);else if(d.kind==='cull')for(const o of d.objectives)for(let i=0;i<o.required;i++)J.recordKill(p,'mawles',o.target);else if(d.kind==='drop'){J.recordKill(p,'irrowa',d.eligible[0],()=>0);assert.equal(J.state(p,id).count,0);for(let i=0;i<d.required;i++)J.recordKill(p,'mawles',d.eligible[0],()=>0);}else for(const o of d.objectives){assert.ok(J.worldPoints(p,'mawles').some(v=>v.id===o.point));assert.equal(J.recordInteract(p,'mawles',o.point),true);assert.equal(J.recordInteract(p,'mawles',o.point),false);}
 assert.equal(J.state(p,id).status,'ready');const saved=JSON.parse(JSON.stringify(p));assert.equal(J.state(saved,id).status,'ready');const rewards=J.claim(p,id,d.turnInNpcId||d.npcId);assert.ok(rewards);xp+=rewards.find(r=>r.type==='xp').amount;assert.equal(J.claim(p,id,d.turnInNpcId||d.npcId),null);}
 for(const id of ['mawles-fur','mawles-stones','mawles-report'])assert.ok(m.I.get('quest:'+id));assert.equal(xp,6400);assert.ok(J.chainComplete(p,'mawlesResearch'));assert.equal(J.worldPoints(p,'mawles').length,0);
});
test('Mawles arenas are isolated from forests and all drops obey zone and level',()=>{for(const roll of [0,.999]){const id=m.A.chooseForZone('mawles',()=>roll);assert.ok(m.A.MAWLES_IDS.includes(id));assert.ok(!m.A.FOREST_IDS.includes(id));assert.equal(m.A.get(id).theme,'mawles');}assert.equal(m.Q.materialDrops([{type:'silverlion'}],'mawles',()=>0)[0].id,'hide');assert.equal(m.Q.materialDrops([{type:'flowerchomper'}],'mawles',()=>0)[0].id,'gem');assert.equal(m.Q.materialDrops([{type:'silverlion'}],'irrowa',()=>0).length,0);});

test('each defeated Mawles creature always drops three to five units of its material',()=>{
 for(const [roll,amount] of [[0,3],[.5,4],[.99999,5]]) {
  const members=['silverlion','monkey','flowerchomper'].map(type=>({type}));
  const drops=m.Q.materialDrops(members,'mawles',()=>roll);
  assert.equal(drops.find(drop=>drop.id==='hide').amount,2*amount);
  assert.equal(drops.find(drop=>drop.id==='gem').amount,amount);
 }
});
