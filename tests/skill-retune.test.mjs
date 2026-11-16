import test from 'node:test';
import assert from 'node:assert/strict';
import {model,harness} from './model.mjs';
import {setup} from './helpers.mjs';
function learned(P,classId,id,rank){const p=P.normalizeProgress({version:10,classId,level:30,inventoryVersion:1,gearCounts:{},ranks:{}});function learn(nodeId,n){for(const [parent,r]of P.nodesFor(classId).find(node=>node.id===nodeId).prereqs)learn(parent,r);while(P.rankOf(p,nodeId)<n)assert.ok(P.learn(p,nodeId));}learn(id,rank);return P.normalizeProgress(p);}

test('rank-one Counter uses the 70% threshold during actual melee reactions',()=>{
 for(const [roll,expected]of [[.699,true],[.7,false]]){const {C,a,b,ctx,events,skill}=harness();a.hp=a.maxhp=10000;b.baseStats.accuracy=1e6;C.resolveCast(a,skill('fighter-counter'),[],ctx);ctx.random=()=>roll;C.attack(b,a,{physical:1,damageType:'physical'},ctx);assert.equal(events.some(e=>e.event==='counter'),expected);}
});
test('Trial applies learned rank damage as true damage and still respects damage reduction',()=>{
 const {P,C}=model();for(const [rank,expected]of [[1,24],[2,36],[3,48],[4,60],[5,72]]){const {b,ctx,events}=harness('Rogue'),p=learned(P,'Rogue','rogue-trial',rank),stats=P.characterStats(p);stats.strength=1000;stats.critChance=0;const a=C.makeActor(stats,{id:'A',team:'hero',x:0,y:0});b.baseStats.damageReduction=20;ctx.actors=[a,b];C.attack(a,b,{physical:1,damageType:'physical'},ctx);assert.equal(events.find(e=>e.event==='damage'&&e.type==='true').amount,expected);}
});
test('Ranger passives update real accuracy and total critical damage at every learned rank',()=>{
 const {R,P,C}=model();for(let rank=1;rank<=5;rank++){const p=learned(P,'Ranger','ranger-survival',rank);assert.ok(P.learn(p,'ranger-shot'));for(let n=0;n<rank;n++)assert.ok(P.learn(p,'ranger-focus'));const base=R.statsFor('Ranger',30),stats=P.characterStats(P.normalizeProgress(p));assert.equal(stats.accuracy,base.accuracy+4*rank);assert.equal(stats.critDamage,125+3*rank);assert.equal(stats.health,base.health);assert.equal(stats.evasion,base.evasion);const {b,ctx}=harness('Ranger'),a=C.makeActor(stats,{id:'A',team:'hero',x:0,y:0});ctx.random=()=>0;ctx.actors=[a,b];assert.equal(C.attack(a,b,{physical:100,damageType:'physical'},ctx).damage,125+3*rank);}
});
test('Covenant heals from actual hits at learned ranks and Disease still blocks the recovery',()=>{
 const {R,P,C}=model();for(let rank=1;rank<=5;rank++){const p=learned(P,'Warlock','warlock-covenant',rank),stats=P.characterStats(p),base=R.statsFor('Warlock',30);assert.equal(stats.omniVamp,.5*rank);assert.equal(stats.health,base.health);assert.equal(stats.energy,base.energy);const {b,ctx}=harness('Warlock'),a=C.makeActor(stats,{id:'A',team:'hero',x:0,y:0,hp:100});ctx.actors=[a,b];C.attack(a,b,{physical:200,damageType:'physical'},ctx);assert.equal(a.hp,100+rank);a.statuses.disease={};C.attack(a,b,{physical:200,damageType:'physical'},ctx);assert.equal(a.hp,100+rank);}
});
test('Mirage consumes Bonus Action after a basic attack and the tree omits internal rounding notes',async()=>{
 const h=setup({classId:'Rogue',level:30,learned:['rogue-mirage']});try{await h.act('move',{x:9.75,y:5.5});await h.act('attack','guard');assert.match(h.$('#action-state').textContent,/0\/1/);assert.match(h.$('#bonus-state').textContent,/1\/1/);const card=h.$('[data-id="rogue-mirage"]');assert.ok(card.querySelector('.bonus-diamond'));assert.equal(card.disabled,false);await h.act('rogue-mirage');assert.match(h.$('#action-state').textContent,/0\/1/);assert.match(h.$('#bonus-state').textContent,/0\/1/);}finally{h.dom.window.close();}
 const tree=setup({classId:'Rogue',level:30,battle:false});try{tree.rules.CLASSES.Rogue.base.strength=1;tree.rules.CLASSES.Rogue.growth.strength=0;tree.$('[data-view="skills"]').click();tree.$('[data-talent="rogue-trial"]').click();assert.equal(tree.$('.skill-current p').textContent,tree.$('.skill-next p').textContent);assert.equal(tree.$('.rounding-note'),null);assert.doesNotMatch(tree.$('#skill-bubble').textContent,/làm tròn|Lợi ích ở hai bậc/);}finally{tree.dom.window.close();}
});
