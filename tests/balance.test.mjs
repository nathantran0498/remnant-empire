import test from 'node:test';
import assert from 'node:assert/strict';
import {model,harness,plain} from './model.mjs';
const {R,P}=model();
test('six classes have 13 core stats, nine creation stats, fixed speed and modest class accuracy/evasion growth',()=>{
 assert.equal(R.STAT_SCHEMA.length,13);assert.equal(Object.keys(R.CLASSES).length,6);assert.deepEqual(plain(R.CREATION_STATS),['strength','innerPower','armor','magicResist','health','energy','speed','accuracy','evasion']);
 for(const [id,c] of Object.entries(R.CLASSES)){assert.equal(c.skills.length,11);assert.equal(c.passive,'');for(const node of c.skills)assert.ok(node.cost<=R.statsFor(id,node.level).energy,`${id} ${node.name} must be usable at its unlock level`);for(const level of [1,5,10,15,20,25,30]){const s=R.statsFor(id,level);for(const [key] of R.STAT_SCHEMA)assert.ok(s[key]>0,`${id} ${key}`);assert.equal(s.speed,c.base.speed);assert.equal(s.damageReduction,0);assert.equal(s.omniVamp,0);assert.equal(s.critDamage,125);}assert.ok(c.growth.accuracy>0&&c.growth.accuracy<=1);assert.ok(c.growth.evasion>0&&c.growth.evasion<=.5);}
 assert.equal(R.clampLevel(100),30);assert.equal(R.xpRequired(30),0);
});
test('typed mitigation and total 125% crit have one final floor and no armor reduction on true damage',()=>{
 assert.equal(R.mitigate({physical:100},{strength:100},{armor:100}),50);assert.equal(R.mitigate({magic:100},{innerPower:100},{magicResist:100,damageReduction:20}),40);assert.equal(R.mitigate({true:100},{strength:1,innerPower:1},{armor:10000,magicResist:10000,damageReduction:20}),80);
 const exact=n=>({min:{physical:n},max:{physical:n}});assert.equal(R.finalDamageRange(exact(100),{strength:100},{},0,1.25).min,125);assert.equal(R.finalDamageRange(exact(10.99),{strength:100},{},0,1.25).min,13);assert.equal(R.finalDamageRange(exact(.1),{strength:1},{armor:10000}).min,1);
 for(const x of [0,.5,.999999]){const n=R.rollInt(1.2,4.9,()=>x);assert.ok(Number.isInteger(n)&&n>=1&&n<=4);}
});
test('direct skills add Strength or Inner Power once; explicit basic/secondary scaling remains separate',()=>{
 const s={strength:100,innerPower:80};const f=R.CLASSES.Fighter.skills[0],w=R.CLASSES.Wizard.skills[0];assert.equal(R.damageRange(f,s).min.physical,106);assert.equal(R.damageRange(w,s).min.magic,87);
 assert.equal(R.damageRange(R.CLASSES.Paladin.basic,s).min.physical,75);assert.equal(R.damageRange(R.CLASSES.Paladin.basic,s).min.magic,0);
 for(const id of ['Fighter','Rogue','Ranger'])for(const n of R.CLASSES[id].skills)if(R.damageTypeOf(n))assert.equal(R.damageTypeOf(n),'physical');
 assert.deepEqual(new Set(R.CLASSES.Paladin.skills.map(R.damageTypeOf).filter(Boolean)),new Set(['physical','magic']));for(const node of R.CLASSES.Warlock.skills)if(R.damageTypeOf(node)){assert.equal(R.damageTypeOf(node),'magic');assert.equal(node.secondary.type,'physical');}
});
test('every damaging skill resolves ordered positive integer damage through all five ranks',()=>{
 for(const id of Object.keys(R.CLASSES)){const p=P.normalizeProgress({version:10,classId:id,level:30}),s=P.characterStats(p);for(const node of P.nodesFor(id))for(let rank=1;rank<=5;rank++){const skill=P.abilityFor(p,node.id,rank);if(!R.damageTypeOf(skill))continue;const range=R.finalDamageRange(R.damageRange(skill,s,{maxhp:1000}),s,{armor:30,magicResist:20,damageReduction:10});assert.ok(range.min>0&&range.max>=range.min,`${node.id} ${rank}`);assert.ok(Number.isInteger(range.min));}}
});
test('accuracy is ACC/(ACC+EVA), with independent status probabilities',()=>{
 assert.equal(R.hitChance({accuracy:30},{evasion:70}),.3);assert.equal(R.hitChance({accuracy:100},{evasion:0}),1);assert.equal(R.statusSucceeds({chance:25},()=>.249),true);assert.equal(R.statusSucceeds({chance:25},()=>.25),false);
});
test('target rules support self/allied healing and reject enemies or out-of-range casts',()=>{
 const a={id:'A',team:'hero'},b={id:'B',team:'hero'},e={id:'E',team:'enemy'},skill=R.CLASSES.Fighter.skills.find(x=>x.id==='fighter-wind');assert.ok(R.targetAllowed(skill,a,a,0));assert.ok(R.targetAllowed(skill,a,b,3));assert.equal(R.targetAllowed(skill,a,b,3.01),false);assert.equal(R.targetAllowed(skill,a,e,1),false);
});
test('circle, line and cone share exact preview/hit geometry',()=>{
 const a={x:0,y:0},point={x:5,y:0},targets=[{id:'in',x:3,y:.3},{id:'side',x:3,y:2},{id:'back',x:-1,y:0},{id:'far',x:6,y:0}];
 assert.deepEqual(plain(R.affected({shape:'line',range:5,width:1.2},a,point,targets).map(x=>x.id)),['in']);assert.deepEqual(plain(R.affected({shape:'cone',range:5,angle:Math.PI/3},a,point,targets).map(x=>x.id)),['in']);assert.equal(R.affected({radius:1},a,{x:3,y:0},targets).length,1);
});
test('all skills have metadata separated from body, concrete rank progression and typed final damage text',()=>{
 for(const id of Object.keys(R.CLASSES)){const p=P.normalizeProgress({version:10,classId:id,level:30}),stats=P.characterStats(p);for(const node of P.nodesFor(id)){const body=r=>R.skillBodyHTML(P.abilityFor(p,node.id,r),stats);for(let rank=1;rank<5;rank++){if(node.id==='rogue-trial')assert.ok(node.at(rank+1).passive.trueOnHit>node.at(rank).passive.trueOnHit);else assert.notEqual(body(rank),body(rank+1),node.id)};assert.doesNotMatch(body(1),/Kỹ năng Chủ động|Kỹ năng Bị động|Sức mạnh.*\+|công thức/);const type=R.damageTypeOf(node);if(type)assert.match(body(1),new RegExp(`skill-damage-${type}`));assert.match(R.skillMetaHTML(node),/Chủ động|Bị động/);}}
});

test('prerequisites only link consecutive odd tiers in one fixed column; even tiers are independent',()=>{
 for(const id of Object.keys(R.CLASSES)){const nodes=P.nodesFor(id);for(const node of nodes){if(node.level%2===0){assert.equal(node.prereqs.length,0);assert.equal(node.column,null);continue;}for(const [parent] of node.prereqs){const from=nodes.find(n=>n.id===parent);assert.equal(from.column,node.column);assert.ok(from.level<node.level);assert.equal(nodes.filter(n=>n.level%2&&n.column===node.column&&n.level>from.level&&n.level<node.level).length,0);}}for(const lv of [1,5,15,25])assert.deepEqual(plain(nodes.filter(n=>n.level===lv).map(n=>n.column).sort()),[0,1]);}
});
test('class roles retain distinct bulk, burst, accuracy and sustainable pools across progression',()=>{
 for(const lv of [1,10,20,30]){const all=Object.fromEntries(Object.keys(R.CLASSES).map(id=>[id,R.statsFor(id,lv)]));assert.ok(all.Paladin.health>all.Fighter.health);assert.ok(all.Fighter.armor>all.Rogue.armor);assert.ok(all.Wizard.health<all.Warlock.health);assert.ok(all.Rogue.evasion>all.Ranger.evasion);assert.ok(all.Ranger.accuracy>all.Rogue.accuracy);assert.ok(all.Wizard.innerPower>all.Warlock.innerPower);assert.equal(all.Warlock.internalEnergy,all.Fighter.internalEnergy);assert.ok(all.Wizard.internalEnergy>all.Warlock.internalEnergy);}
 const rogue=P.normalizeProgress({classId:'Rogue',level:30}),fighter=P.normalizeProgress({classId:'Fighter',level:30});const r=R.damageRange(P.abilityFor(rogue,'rogue-assassinate',5),P.characterStats(rogue));const f=R.damageRange(P.abilityFor(fighter,'fighter-strike',5),P.characterStats(fighter));assert.ok(r.max.physical>f.max.physical);
});

test('zero-length directional aim never includes any target, even across the battlefield',()=>{for(const shape of ['line','cone'])assert.equal(R.affected({shape,range:5,width:1,angle:Math.PI/3},{x:0,y:0},{x:0,y:0},[{x:1,y:0},{x:100,y:100}]).length,0);});
