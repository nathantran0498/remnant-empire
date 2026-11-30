import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
import {setup} from './helpers.mjs';
function duel(){
 const m=model(),{R,C}=m;
 const a=C.makeActor({...R.statsFor('Fighter',35),health:200},{id:'a',team:'enemy',x:2,y:6,rankedAI:true});a.basic=R.basicAttack('Fighter');a.kit=[a.basic];
 const b=C.makeActor({...R.statsFor('Ranger',35),health:300},{id:'b',team:'hero',x:12,y:6});b.basic=R.basicAttack('Ranger');b.kit=[b.basic];
 const all=[a,b],ctx={actors:all};return {...m,a,b,all,ctx};
}
test('high ranks prefer a short approach over conceding a free ranged shot; kills still beat waiting',()=>{
 const {K,N,a,b,all,ctx}=duel(),before=plain(all);
 const high=K.createTactics(a,[b],ctx,{match:{opponent:{rating:2700}},all,order:all}),low=K.createTactics(a,[b],ctx,{match:{opponent:{rating:0}},all,order:all});
 const short=high.rate({x:4.5,y:6},null,2.5),rush=high.rate({x:8.5,y:6},null,6.5);
 assert.ok(short.score>rush.score+3);assert.ok(low.rate({x:8.5,y:6},null,6.5).score>rush.score);assert.ok(high.forecast({x:8.5,y:6}).opening>0);
 b.hp=1;const at={...a,x:10.6},kill=N.attackPlan(at,[b],ctx);assert.equal(kill.kills,1);assert.ok(high.rate(at,kill,6).score>high.rate(a).score);
 b.hp=300;assert.deepEqual(plain(all),before,'planning does not mutate or roll combat');
});
test('forecast observes cooldowns, mana, control, cover, dangerous zones and intervening allied turns',()=>{
 const {K,a,b,all,ctx}=duel();b.x=6;
 const burst={...b.basic,id:'burst',cost:10,physical:{min:{base:150},max:{base:150}}};b.kit=[b.basic,burst];b.mana=30;b.internalEnergy=0;b.baseStats.internalEnergy=0;
 const make=(options={})=>K.createTactics(a,[b],ctx,{all,order:all,...options}),full=make().forecast(a).incoming;
 b.activeSkills=[burst];delete b.kit;assert.equal(make().forecast(a).incoming,full,'player basic and loadout are forecast even without an NPC kit');b.kit=[b.basic,burst];
 b.mana=0;assert.ok(make().forecast(a).incoming<full);b.mana=30;
 b.cooldowns.burst={duration:6,readyTurn:20};assert.ok(make().forecast(a).incoming<full);delete b.cooldowns.burst;
 b.statuses.stun={turns:2};assert.ok(make().forecast(a).incoming<full*.3);delete b.statuses.stun;
 b.statuses.charm={turns:1,sourceId:a.id};assert.equal(make().forecast(a).incoming,0);delete b.statuses.charm;
 assert.equal(make({visible:()=>false}).forecast(a).incoming,0);
 const exposed=make().rate(a).score,trap=make({hazards:[{x:a.x,y:a.y,radius:1}]}).rate(a);assert.ok(trap.score<exposed);assert.ok(trap.hazard>0);
 const ally={...a,id:'friend',x:5,y:7};const supported=make({all:[a,ally,b],order:[a,ally,b]}).forecast(a).incoming;assert.ok(supported<full);
});
test('preparation works outside immediate attack range, duplicate buffs are saved, and waiting becomes less attractive over time',()=>{
 const {K,a,b,all,ctx}=duel();b.x=9;a.mana=a.maxMana=100;
 const ward={id:'ward',name:'Ward',activation:'active',type:'bonus',kind:'self',range:0,cost:10,cd:4,buffs:[{type:'armorWard',turns:2,power:.2}]};a.kit.push(ward);
 const opts={free:()=>true,visible:()=>true,dashPoint:()=>null,attack:null,outlook:{incoming:80}};
 assert.equal(K.supportPlan(a,all,[b],ctx,opts).skill.id,'ward');a.buffs.armorWard={turns:2};assert.equal(K.supportPlan(a,all,[b],ctx,opts),null);delete a.buffs.armorWard;
 const make=()=>K.createTactics(a,[b],ctx,{all,match:{opponent:{rating:2700}}}),diff=()=>make().rate({x:3.5,y:6},null,1.5).score-make().rate(a).score,first=diff();a.rankedStalls=3;assert.ok(diff()>first);
 const sacrifice={...ward,id:'blood-ward',hpCost:.1,minHealthRatio:.1};a.kit=[sacrifice];a.hp=10;assert.equal(K.supportPlan(a,all,[b],ctx,opts),null,'cannot sacrifice more health than remains');
 for(const random of [()=>0,()=>.5,()=>1])assert.ok(K.thinkTime(null,random)>=2000&&K.thinkTime(null,random)<=3000);
});
for(const standalone of [false,true])test(`ranked melee really prepares or takes a short step, pauses first, and snapshots its decision (${standalone?'packaged':'modules'})`,async()=>{
 const h=setup({create:false,battle:false,standalone,saved:{version:10,name:'Astra',classId:'Ranger',level:35,relz:10000,opening:{completed:true},ranks:{}}});
 try{
  const {RemnantGame:G,RemnantRanked:K,RemnantCombat:C}=h.window,actors=[],make=C.makeActor,timers=[],schedule=h.window.setTimeout;
  C.makeActor=(...args)=>{const a=make(...args);actors.push(a);return a;};h.rules.CLASSES.Ranger.base.agility=100000;
  h.window.setTimeout=(fn,ms)=>{timers.push({ms,phase:h.$('#phase').textContent});return schedule(fn,ms);};
  h.$('#continue-character').click();const key='remnant-character-v4',p=JSON.parse(h.window.localStorage.getItem(key));K.match(p,()=>.1);p.ranked.current.opponent.rating=2700;h.window.localStorage.setItem(key,JSON.stringify(p));h.$('#continue-character').click();G.navigate('ranked');h.$('#ranked-match').click();await h.ready();
  const hero=actors.findLast(a=>a.id==='hero'),rival=actors.findLast(a=>a.id==='ranked-rival');
  Object.assign(hero,{x:15,y:6,maxhp:1000,hp:1000});hero.basic={id:'attack',activation:'active',kind:'enemy',type:'action',range:4.5,cost:0,damageType:'true',true:{min:100,max:100}};hero.kit=[hero.basic];
  Object.assign(rival,{x:2,y:6,maxhp:200,hp:200,move:7,maxMove:7,baseMove:7});rival.basic.range=1.5;rival.kit=[rival.basic,{id:'ward',name:'Ward',activation:'active',kind:'self',type:'bonus',range:0,cost:0,cd:4,shieldFlat:30,shieldTurns:2}];
  h.$('#end-turn').click();await h.ready();
  assert.ok(timers.some(t=>t.ms>=2000&&t.ms<=3000&&t.phase==='Đang cân nhắc…'));
  assert.ok(Math.hypot(rival.x-2,rival.y-6)<6.5,'does not spend all movement on a reckless approach');assert.ok(rival.shield>0||rival.rankedStalls>0);
  const saved=JSON.parse(h.window.localStorage.getItem(key));assert.ok(saved.ranked.current.snapshot.enemies.some(e=>e.id===rival.id&&e.x===rival.x));
 }finally{h.window.close();}
});
