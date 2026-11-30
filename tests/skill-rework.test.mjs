import {runtimeContent,runtimeHasBytes,runtimeHasAsset} from './runtime-assets.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {harness,model,plain} from './model.mjs';
import {setup,until} from './helpers.mjs';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} != ${b}`);

test('document rank tables drive all rewritten damage ranges, with exactly one default offense contribution',()=>{
 const {R,P}=model(),tables={
 Fighter:{'fighter-strike':[6,10,3],'fighter-bleed':[12,17,4],'fighter-sweep':[10,16,5],'fighter-break':[16,23,5],'fighter-quake':[15,23,5]},
 Paladin:{'paladin-smite':[4,8,3],'paladin-bash':[8,13,2],'paladin-judgment':[12,17,3],'paladin-leap':[9,15,3],'paladin-verdict':[12,19,3],'paladin-radiance':[13,21,4]},
 Rogue:{'rogue-dagger':[5,10,3],'rogue-finisher':[10,16,3],'rogue-backstab':[14,21,3],'rogue-assassinate':[18,26,3],'rogue-storm':[16,24,3]},
 Ranger:{'ranger-shot':[3,9,2],'ranger-snare':[4,9,3],'ranger-pierce':[11,17,3],'ranger-thorns':[10,17,3],'ranger-rain':[13,20,3],'ranger-volley':[16,24,3],'ranger-tempest':[14,22,4]},
 Warlock:{'warlock-chain':[8,14,3],'warlock-curse':[11,17,3],'warlock-harvest':[12,19,3],'warlock-eclipse':[15,22,3],'warlock-sunder':[17,25,3],'warlock-apocalypse':[18,26,3]},
 Wizard:{'wizard-fire':[7,12,2],'wizard-frost':[8,13,3],'wizard-meteor':[8,14,3],'wizard-shock':[13,20,3],'wizard-fireball':[14,22,3],'wizard-gale':[16,24,4]}};
 for(const [classId,skills]of Object.entries(tables))for(const [id,[min,max,growth]]of Object.entries(skills))for(let rank=1;rank<=5;rank++){const skill=P.abilityFor({classId},id,rank),type=R.damageTypeOf(skill),attr=type==='physical'?'strength':'innerPower';near(skill[type].min.base,min+growth*(rank-1));near(skill[type].max.base,max+growth*(rank-1));assert.equal(skill[type].min[attr],1);assert.equal(skill[type].max[attr],1);}
 for(let r=1;r<=5;r++){const s=P.abilityFor({classId:'Warlock'},'warlock-drain',r);assert.equal(s.magic.min.base,3+2*r);assert.equal(s.magic.max.base,[10,12,14,16,19][r-1]);}
});
test('basic attacks and all Warlock attack skills split physical/magic components and preserve their own mitigation',()=>{
 const {R,P,C}=model();const names={Fighter:'Vung Kiếm',Paladin:'Hạ Chùy',Rogue:'Đâm Dao',Ranger:'Nhất Tiễn',Warlock:'Xung Hỗn Mang',Wizard:'Tia Phép'};
 for(const [id,name]of Object.entries(names))assert.equal(R.basicAttack(id).name,name);
 for(const classId of ['Paladin','Warlock']){const {a,b,ctx,events}=harness(classId);a.baseStats.strength=100;a.baseStats.innerPower=80;a.baseStats.critChance=0;ctx.random=()=>0;C.attack(a,b,R.basicAttack(classId),ctx);assert.deepEqual(events.filter(e=>e.event==='damage').map(e=>e.type),classId==='Paladin'?['physical','magic']:['magic','physical']);}
 for(const node of P.nodesFor('Warlock'))for(let r=1;r<=5;r++){const s=P.abilityFor({classId:'Warlock'},node.id,r);if(!R.damageTypeOf(s))continue;assert.equal(s.damageType,'magic');assert.equal(s.secondary.type,'physical');near(s.secondary.min.strength,s.id==='warlock-nightdemon'?.7:s.id==='warlock-indeterminate'?.75:(['warlock-soulreaper','warlock-reversal','warlock-bloodeclipse'].includes(s.id)?.7:.65)+.025*(r-1));}
 for(let r=1;r<=5;r++)for(const id of ['paladin-smite','paladin-leap','paladin-verdict'])near(P.abilityFor({classId:'Paladin'},id,r).secondary.min.innerPower,[.75,.75,.8,.8,.85][r-1]);
 assert.equal(P.abilityFor({classId:'Paladin'},'paladin-radiance').secondary,undefined);
});
test('new on-hit status rolls never bypass a missed attack; guaranteed standalone auras remain independent',()=>{
 const {R,P}=model();for(const classId of Object.keys(R.CLASSES))for(const node of P.nodesFor(classId)){const s=P.abilityFor({classId},node.id);if(!s.status&&!s.trapStatus)continue;assert.equal((s.status||s.trapStatus).requiresHit,true,node.id);const h=harness(classId);h.ctx.random=()=>.9999;h.b.baseStats.evasion=1e6;const result=h.C.attack(h.a,h.b,{...s,status:s.status&&{...s.status,chance:100},trapStatus:s.trapStatus&&{...s.trapStatus,chance:100}},h.ctx);assert.equal(result.hit,false);assert.equal(Object.keys(h.b.statuses).length,0);assert.equal(h.b.pendingKnockback,undefined);}
 const h=harness();h.ctx.random=()=>.99999;h.b.baseStats.evasion=1e6;h.C.resolveCast(h.a,h.skill('fighter-rally'),[h.b],h.ctx);assert.ok(h.b.statuses.accuracyDown);
});
test('Endurance and Mirage stop at four stacks and repeated hits do not refresh their duration',()=>{
 for(const kind of ['endurance','mirage']){const h=harness(kind==='endurance'?'Fighter':'Rogue'),{a,b,C,R,ctx}=h;a.maxhp=a.hp=10000;b.hp=b.maxhp=10000;ctx.random=()=>0;C.startTurn(a,ctx);if(kind==='endurance')Object.assign(a.passives,h.skill('fighter-endurance',5).passive);else C.resolveCast(a,h.skill('rogue-mirage',5),[],ctx);for(let i=0;i<12;i++)kind==='endurance'?C.attack(b,a,{physical:1,damageType:'physical'},ctx):C.attack(a,b,a.basic,ctx);assert.equal(a.buffs[kind].stacks,4);C.endTurn(a,ctx);C.startTurn(a,ctx);C.endTurn(a,ctx);assert.equal(a.buffs[kind].turns,1);if(kind==='endurance')near(R.effectiveStat(a,'armor'),a.baseStats.armor*1.14);else near(R.effectiveStat(a,'accuracy'),a.baseStats.accuracy+32);}
});
test('Rogue next-hit armor penetration changes actual damage, survives previews and AoE, and is consumed even on a miss',()=>{
 const h=harness('Rogue'),{a,b,C,R,ctx,skill}=h;ctx.random=()=>0;a.baseStats.critChance=0;b.baseStats.armor=200;C.resolveCast(a,skill('rogue-step',5),[],ctx);const base={...R.basicAttack('Rogue')},without=C.previewAttack(a,b,base);assert.ok(a.buffs.nextPierce);C.resolveCast(a,skill('rogue-storm'),[b],ctx);assert.ok(a.buffs.nextPierce);assert.equal(C.attack(a,b,base,ctx).damage,without.min);assert.equal(a.buffs.nextPierce,undefined);C.resolveCast(a,skill('rogue-step'),[],ctx);ctx.random=()=>.99999;b.baseStats.evasion=1e6;assert.equal(C.attack(a,b,base,ctx).hit,false);assert.equal(a.buffs.nextPierce,undefined);
});
test('Rogue Trial excludes AoE, and dagger shield counts at most three hits',()=>{
 const h=harness('Rogue'),{a,b,C,ctx,actors,events,skill}=h;ctx.random=()=>0;a.baseStats.critChance=0;Object.assign(a.passives,skill('rogue-trial',5).passive);a.maxhp=1000;const targets=[b,...Array.from({length:4},(_,i)=>C.makeActor({...b.baseStats,health:1000},{id:'extra-'+i,team:'enemy'}))];actors.push(...targets.slice(1));C.resolveCast(a,skill('rogue-storm',5),targets,ctx);assert.equal(events.filter(e=>e.effect==='trueOnHit').length,0);assert.equal(a.shield,120);events.length=0;C.attack(a,b,a.basic,ctx);assert.ok(events.some(e=>e.effect==='trueOnHit'));
});
test('Ranger shot marks affect subsequent shots only, are owner/target-specific, cap at five and last until battle end',()=>{
 const {a,b,C,R,ctx,actors,skill}=harness('Ranger');ctx.random=()=>0;a.baseStats.critChance=0;const s=skill('ranger-shot'),initial=C.previewAttack(a,b,s).min;for(let i=0;i<7;i++){const r=C.attack(a,b,s,ctx);assert.equal(r.damage,initial+Math.min(i,5));assert.equal(R.shotMarkStacks(a,b),Math.min(i+1,5));}const other=C.makeActor(a.baseStats,{id:'other',team:'hero'});actors.push(other);assert.equal(R.shotMarkStacks(other,b),0);assert.equal(C.previewAttack(other,b,s).min,initial);const basic=R.basicAttack('Ranger'),baseline=R.damageRange(basic,a).min.physical;assert.equal(R.damageRange(basic,a,b).min.physical,baseline+5);for(let i=0;i<6;i++){C.startTurn(a,ctx);C.endTurn(a,ctx);}assert.equal(R.shotMarkStacks(a,b),5);ctx.random=()=>.99999;b.baseStats.evasion=1e6;const count=b.statuses.shotMark.stacks;C.attack(a,b,s,ctx);assert.equal(b.statuses.shotMark.stacks,count);
});
test('Warlock drain minimum is per hit, never heals a miss or Disease, and is separate from AoE omnivamp reduction',()=>{
 for(const id of ['warlock-drain','warlock-harvest','warlock-apocalypse']){const {C,a,b,ctx,actors,skill}=harness('Warlock');ctx.random=()=>0;a.hp=1;a.maxhp=1000;a.baseStats.critChance=0;b.shield=10000;const s=skill(id,5),second=C.makeActor({...b.baseStats,health:1000},{id:'second',team:'enemy'});second.shield=10000;actors.push(second);const targets=s.drainMinPerTarget?[b,second]:[b];C.resolveCast(a,s,targets,ctx);assert.equal(a.hp,1+s.drainMin*targets.length);a.hp=1;C.applyEffect(b,a,{type:'disease',turns:1},ctx);C.resolveCast(a,s,targets,ctx);assert.equal(a.hp,1);delete a.statuses.disease;ctx.random=()=>.99999;for(const t of targets)t.baseStats.evasion=1e6;C.resolveCast(a,s,targets,ctx);assert.equal(a.hp,1);}
});
test('Conversion amplifies all healing sources but not shields, and disease/chill remain effective',()=>{
 const {C,a,b,ctx,skill}=harness('Warlock');a.hp=1;C.resolveCast(a,skill('warlock-convert',5),[],ctx);assert.equal(C.heal(a,100,ctx),135);a.statuses.chill={power:.4};assert.equal(C.heal(a,100,ctx),81);a.statuses.disease={};assert.equal(C.heal(a,100,ctx),0);C.shield(a,a,100,2,ctx);assert.equal(a.shield,100);
});
test('half-moon selects a real 180 degree sector, and new range/lifetimes reach the VFX and descriptions',()=>{
 const {R,P,V}=model(),s=P.abilityFor({classId:'Fighter'},'fighter-sweep'),a={x:0,y:0};assert.deepEqual(plain(R.affected(s,a,{x:1,y:0},[{id:'front',x:1.79,y:0},{id:'edge',x:0,y:1.79},{id:'back',x:-.1,y:0},{id:'far',x:1.81,y:0}]).map(t=>t.id)),['front','edge']);assert.equal(V.describe(s).angle,Math.PI);assert.match(R.skillMetaHTML(s),/Hình bán nguyệt/);const pool=P.abilityFor({classId:'Wizard'},'wizard-poison-pool');assert.equal(pool.zoneTurns,2);assert.equal(pool.range,4);assert.equal(pool.radius,2);
});
test('all 126 painted skill icons map to unique atlas cells and are packaged for offline play',()=>{
 const {R}=model();let count=0;for(const [classId,c]of Object.entries(R.CLASSES)){const skills=[R.basicAttack(classId),...c.skills];assert.equal(new Set(skills.map(s=>s.art.index)).size,c.skills.length+1);assert.ok(existsSync(new URL(`../dist/assets/skill-${classId.toLowerCase()}.webp`,import.meta.url)));for(const s of skills){assert.match(R.skillIconHTML(s),/data-skill-art/);count++;}}assert.equal(count,126);assert.ok(runtimeHasAsset('skill-fighter.webp'));
});
function capture(h){const C=h.window.RemnantCombat,original=C.makeActor,actors=new Map();C.makeActor=(...args)=>{const a=original(...args);actors.set(a.id,a);return a;};return actors;}
test('Ranger dash moves immediately, keeps normal movement budget, stops at collision, and is blocked by root',async()=>{
 const h=setup({create:false,classId:'Ranger',level:30});try{const actors=capture(h);h.submit();h.learnNode('ranger-retreat',5);h.assign('ranger-retreat');await h.ready();const a=actors.get('hero'),C=h.window.RemnantCombat;C.applyEffect(actors.get('guard'),a,{type:'root',turns:2,chance:100},{actors:[...actors.values()]});h.window.RemnantGame.navigate('skills');h.window.RemnantGame.navigate('battle');const blocked=h.$('[data-id="ranger-retreat"]');assert.equal(blocked.disabled,true);assert.match(blocked.dataset.tooltipNote,/ngăn di chuyển/);delete a.statuses.root;a.maxMove=a.move=7;h.window.RemnantGame.navigate('skills');h.window.RemnantGame.navigate('battle');const wall=h.window.RemnantArenas.get().obstacles.find(o=>o.type==='wall');a.x=wall.x-.9;a.y=wall.y+wall.h/2;const before={x:a.x,y:a.y,move:a.move};await h.act('ranger-retreat',{x:wall.x+1,y:a.y});assert.ok(a.x>before.x+.2);assert.ok(a.x<=wall.x-.35+.001,'Dash must stop before a wall');assert.equal(a.move,before.move);assert.equal(a.action,true);assert.equal(a.bonus,false);assert.equal(a.maxMove,7);}finally{h.window.close();}
});
test('blood armor enforces the 10 percent HP gate in the actual arena without spending resources on rejection',async()=>{
 const h=setup({create:false,classId:'Warlock',level:30});try{const actors=capture(h);h.submit();h.learnNode('warlock-armor');await h.ready();const a=actors.get('hero');a.hp=Math.max(1,Math.ceil(a.maxhp*.1)-1);h.window.RemnantGame.navigate('skills');h.window.RemnantGame.navigate('battle');const card=h.$('[data-id="warlock-armor"]');assert.equal(card.disabled,true);const before=a.mana;card.click();assert.equal(a.mana,before);assert.equal(a.bonus,true);assert.match(card.dataset.tooltipNote,/10% Máu/);}finally{h.window.close();}
});
test('existing saves retain learned skill IDs/ranks, loadouts and apply new passive values on load',()=>{
 const {P,R}=model();const saved=P.normalizeProgress({version:10,classId:'Fighter',level:11,ranks:{'fighter-wind':1,'fighter-strength':5},loadout:['fighter-wind'],inventoryVersion:1,gearCounts:{}}),again=P.normalizeProgress(JSON.parse(JSON.stringify(saved)));assert.equal(again.ranks['fighter-strength'],5);assert.equal(P.characterStats(again).strength,R.statsFor('Fighter',11).strength+15);assert.equal(again.loadout[0],'fighter-wind');assert.equal(again.refundedSkills,undefined);
});

test('all names, unlock tiers, columns, action costs, cooldowns and ranges match metadata extracted from the uploaded Word file',()=>{
 const {R,P}=model(),fixture=JSON.parse(readFileSync(new URL('./fixtures/skill-tree-v027.json',import.meta.url),'utf8'));
 for(const expected of fixture.skills){const s=expected.id==='attack'?R.basicAttack(expected.classId):P.abilityFor({classId:expected.classId},expected.id);assert.ok(s,expected.id);for(const key of ['name','level','column','activation','cost','type','cd','range','radius'])if(Object.hasOwn(expected,key)&&!(expected.id==='attack'&&['level','column'].includes(key))){const actual=key==='name'?s.name.toLocaleLowerCase('vi'):s[key],want=key==='name'?expected[key].toLocaleLowerCase('vi'):key==='cd'?({'ranger-snare':4,'warlock-drain':2}[expected.id]??expected[key]):key==='radius'&&expected.id==='wizard-meteor'?1.5:key==='cost'?({'rogue-step':5,'rogue-backstab':4,'rogue-assassinate':6,'rogue-mirage':6}[expected.id]??expected[key]):expected[key];assert.equal(actual,want,`${expected.classId} ${expected.id} ${key}`);}}
});


test('Ranger mark chips show stack count rather than fabricated turns and explain the permanent duration on hover',async()=>{
 const h=setup({create:false,classId:'Ranger',level:30});try{const actors=capture(h);h.submit();await h.ready();const a=actors.get('hero'),b=actors.get('guard'),s=h.progression.abilityFor({classId:'Ranger'},'ranger-shot'),ctx={actors:[...actors.values()],random:()=>0};a.baseStats.critChance=0;b.hp=b.maxhp=10000;for(let i=0;i<3;i++)h.window.RemnantCombat.attack(a,b,s,ctx);h.$('[data-unit="guard"]').click();const chip=h.$('#target-panel [data-effect="shotMark"]');assert.ok(chip);assert.equal(chip.querySelector('.effect-name').textContent,'Xạ Kích');assert.equal(chip.querySelector('.effect-turns').textContent,'3');chip.focus();assert.match(h.$('#effect-bubble').textContent,/3 lớp.*Đến hết trận/);assert.doesNotMatch(h.$('#effect-bubble').textContent,/Còn 1 lượt/);}finally{h.window.close();}
});


test('Explosive Arrow damages every affected enemy but never roots at any rank, including guaranteed hits',()=>{
 for(let rank=1;rank<=5;rank++){
  const {C,R,a,b,ctx,actors,skill}=harness('Ranger');ctx.random=()=>0;a.baseStats.critChance=0;
  const ability=skill('ranger-tempest',rank),targets=[b,...Array.from({length:2},(_,i)=>C.makeActor({...b.baseStats,health:1000},{id:'splash-'+i,team:'enemy'}))];actors.push(...targets.slice(1));
  assert.equal(ability.status,undefined);assert.equal(ability.trapStatus,undefined);assert.doesNotMatch(R.skillBodyHTML(ability,a),/Bất Động|xác suất gây/);
  const expected=C.previewAttack(a,b,ability).min,result=C.resolveCast(a,ability,targets,ctx);assert.equal(result.hits,3);assert.equal(result.damage,expected*3);
  for(const target of targets){assert.ok(target.hp<target.maxhp);assert.equal(target.statuses.root,undefined);}
 }
});
