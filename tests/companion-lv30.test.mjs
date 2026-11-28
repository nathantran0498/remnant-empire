import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {model} from './model.mjs';
import {setup} from './helpers.mjs';

const names={anastasia:'nightmare',bruno:'escape',carlia:'lifeline',cynthia:'sever',fleurdelys:'tidewind',robin:'bloodseal',samaira:'hunt-order',sativa:'spore-transfer',wrathnar:'vanguard',zagreus:'storm-ring'};
const moveFixture=(id,loadout=[id+'-'+names[id]])=>({
 version:10,inventoryVersion:1,classId:'Fighter',level:30,name:'Astra',opening:{completed:true,index:4},
 companions:{version:2,activeId:id,roster:{[id]:{unlocked:true,level:30,ranks:{[id+'-'+names[id]]:1,'bruno-hook':1},loadout}}}
});
const data=model();
test('companions use even base cooldowns at every rank',()=>{
 const {CP}=data;
 const expected={'carlia-dissonance':2,'cynthia-sever':4,'anastasia-prison':6,'samaira-summon':10};
 for(const id of Object.keys(CP.CATALOG)){
  for(let rank=1;rank<=CP.MAX_BASIC_RANK;rank++)assert.equal(CP.basic(id,rank).cd,0,id);
  for(const node of CP.nodesFor(id))for(let rank=1;rank<=CP.MAX_SKILL_RANK;rank++){
   const skill=CP.ability({},node.id,rank);
   const cooldown=skill.cd??0;
   assert.equal(cooldown%2,0,node.id);
   assert.equal(cooldown===0,skill.activation==='passive',node.id);
   if(Object.hasOwn(expected,node.id))assert.equal(cooldown,expected[node.id],node.id);
  }
 }
});
function battle(id){
 const {R,P,C,CP}=data,p=P.normalizeProgress(moveFixture(id)),a=CP.makeActor(p,id),actors=[a],events=[];
 Object.assign(a,{x:0,y:0});
 const unit=(id,x=1,y=0,team='enemy')=>{
  const t=C.makeActor({...R.statsFor('Fighter',30),health:1000,armor:0,magicResist:0,accuracy:1000,evasion:5,critChance:0},{id,team,x,y});
  actors.push(t);
  return t;
 };
 a.baseStats.critChance=0;
 const ctx={actors,random:()=>0,emit:(type,e)=>events.push({type,...e})};
 return {...data,p,a,unit,ctx,events,skill:CP.ability(p,id+'-'+names[id])};
}
test('all ten Lv30 skills honor level gates and render unique embedded icons, descriptions and animation phases at ranks 1–7',()=>{
 const {R,P,CP,V}=data,seen=new Set();
 const canvas=new Proxy({globalAlpha:1,createRadialGradient:()=>({addColorStop(){}})},{get:(o,k)=>k in o?o[k]:(...args)=>{for(const n of args)if(typeof n==='number')assert.ok(Number.isFinite(n),String(k));},set:(o,k,v)=>{if(typeof v==='number')assert.ok(Number.isFinite(v),String(k));o[k]=v;return true;}});
 for(const id of Object.keys(names)){
  const raw=moveFixture(id),key=id+'-'+names[id];
  raw.companions.roster[id].level=29;
  let p=P.normalizeProgress(raw);
  assert.match(CP.learnReason(p,key),/cấp 30/);
  raw.companions.roster[id].level=30;
  p=P.normalizeProgress(raw);
  for(let rank=1;rank<=7;rank++){
   if(rank>1)assert.ok(CP.learn(p,key));
   const skill=CP.ability(p,key),stats=CP.stats(p,id);
   assert.equal(skill.rank,rank);
   assert.ok(skill.cost>0&&skill.cd>0&&skill.range>0);
   assert.match(R.skillIconHTML(skill),/art-companionfinal/);
   assert.doesNotMatch(R.skillBodyHTML(skill,stats),/undefined|NaN/);
   seen.add(skill.art.index);
   const fx=V.describe(skill);
   assert.ok(fx.cue,key);
   for(const phase of ['cast','travel','impact','transit'])V.render(canvas,V.entry(fx,{x:1,y:2},{x:2,y:2},phase,0),.45);
  }
  assert.equal(CP.learn(p,key),false);
  assert.ok(CP.assign(p,key,1));
 }
 assert.equal(seen.size,10);
 const html=readFileSync(new URL('../dist/Remnant-of-the-Empire.html',import.meta.url),'utf8');
 assert.match(html,/\.art-companionfinal\{background-image:url\(data:image\/webp;base64,/);
});
test('Anastasia adds Threat only after a hit on an already haunted target and spreads to at most two eligible enemies',()=>{
 const {a,unit,skill,C,M,ctx}=battle('anastasia'),t=unit('main'),b=unit('near',1.3),d=unit('other',1.6),e=unit('third',2.7),far=unit('far',4);
 for(const x of [b,d,e,far]){M.addThreat(a,x,ctx);M.addThreat(a,x,ctx);}
 C.resolveCast(a,skill,[t],ctx);
 assert.equal(M.threat(a,t).stacks,1);
 assert.ok(!b.statuses.madness);
 ctx.random=()=>.99999;
 C.resolveCast(a,skill,[t],ctx);
 assert.ok(!b.statuses.madness);
 ctx.random=()=>0;
 C.resolveCast(a,skill,[t],ctx);
 assert.equal(M.threat(a,t).stacks,2);
 assert.ok(b.statuses.madness&&d.statuses.madness);
 assert.ok(M.threat(a,e)&&M.threat(a,far));
});
test('Carlia heals after the first hit in a recipient turn cycle, with healing amplification and no on-death proc',()=>{
 const {a,unit,skill,C,ctx,events}=battle('carlia'),ally=unit('ally',1,0,'hero'),e=unit('enemy');
 ally.hp=500;
 a.passives.supportOutput=.15;
 assert.equal(C.utility(a,skill,a,ctx),false);
 C.resolveCast(a,skill,[],ctx,ally);
 const attack={id:'test',kind:'enemy',type:'action',damageType:'true',true:{min:{base:25},max:{base:25}}};
 C.attack(e,ally,attack,ctx);
 assert.equal(events.find(e=>e.kind==='lifeline').amount,33);
 assert.equal(ally.hp,508);
 C.attack(e,ally,attack,ctx);
 assert.equal(ally.hp,483);
 C.startTurn(ally,ctx);
 C.attack(e,ally,attack,ctx);
 assert.equal(events.filter(e=>e.kind==='lifeline').length,2);
 C.startTurn(ally,ctx);
 ally.hp=1;C.attack(e,ally,attack,ctx);
 assert.equal(ally.hp,0);
 assert.equal(events.filter(e=>e.kind==='lifeline').length,2);
});
test('Cynthia needs an unobstructed anchor, consumes it once, and applies a one-turn armor break only on hit',()=>{
 const {a,unit,skill,C,Y,ctx}=battle('cynthia'),b=unit('enemy',1);
 assert.match(Y.reason(a,skill,ctx),/Cần Tâm Kiếm/);
 Y.create(a,ctx,{x:3,y:0});
 ctx.lineClear=()=>false;
 assert.equal(C.resolveCast(a,skill,[b],ctx).hits,0);
 assert.ok(Y.anchor(a));
 ctx.lineClear=()=>true;
 assert.equal(C.resolveCast(a,skill,[b],ctx).hits,1);
 assert.equal(Y.anchor(a),null);
 assert.equal(b.statuses.armorBreak.power,.15);
 assert.equal(b.statuses.armorBreak.turns,1);
});
test('Fleurdelys consumes at most two of her own water marks, shields the nearest ally and preserves an earlier shield',()=>{
 const {a,unit,skill,C,ctx}=battle('fleurdelys'),b=unit('first',1),d=unit('second',2),e=unit('third',2.4),p=unit('near ally',1,0,'hero'),q=unit('far ally',2,0,'hero');
 for(const target of [b,d,e])C.applyEffect(a,target,{type:'waterMark',turns:2},ctx);
 C.shield(q,p,9,3,ctx);
 C.startTurn(a,ctx);
 const result=C.resolveCast(a,skill,[b,d,e],ctx);
 assert.equal(result.hits,3);
 assert.ok(!b.statuses.waterMark&&!d.statuses.waterMark);
 assert.ok(e.statuses.waterMark);
 const shieldPerMark=Math.floor(6+.05*a.maxhp);
 assert.equal(p.shield,9+2*shieldPerMark);
 assert.equal(q.shield,0);
 C.damage(p,5,{source:e},ctx);
 C.endTurn(a,ctx);C.startTurn(a,ctx);C.endTurn(a,ctx);
 assert.equal(p.shield,4+2*shieldPerMark);
 C.startTurn(a,ctx);C.endTurn(a,ctx);
 assert.equal(p.shield,9);
});
test('Robin checks the low-health bonus after the first hit and does not gain it if the first strike misses',()=>{
 const {a,unit,skill,C,ctx}=battle('robin'),b=unit('marked');
 b.hp=255;
 const normal={...skill,bloodSeal:null};
 const single=C.previewAttack(a,b,normal).min;
 assert.ok(single>5);
 let result=C.resolveCast(a,skill,[b],ctx);
 assert.equal(result.results[0].damage,single);
 assert.ok(result.results[1].damage>single);
 b.hp=240;
 let first=true;ctx.random=()=>{if(first){first=false;return .999999;}return 0;};
 result=C.resolveCast(a,skill,[b],ctx);
 assert.equal(result.results[0].hit,false);
 assert.equal(result.results[1].damage,single);
});
test('Samaira triggers only her living hound in melee range after a successful shot',()=>{
 const {a,unit,skill,C,CP,ctx,events}=battle('samaira'),target=unit('enemy',3);
 const dog=CP.summon(a,CP.ability({},'samaira-summon',1).summon,{x:4,y:0});
 ctx.actors.push(dog);
 let result=C.resolveCast(a,skill,[target],ctx);
 assert.equal(result.hits,1);
 assert.ok(events.some(e=>e.skill?.id==='samaira-commanded-pounce'&&e.source===dog));
 dog.x=5;let n=events.length;
 C.resolveCast(a,skill,[target],ctx);
 assert.ok(events.slice(n).every(e=>e.skill?.id!=='samaira-commanded-pounce'));
 dog.x=4;ctx.random=()=>.999999;n=events.length;
 C.resolveCast(a,skill,[target],ctx);
 assert.ok(events.slice(n).every(e=>e.skill?.id!=='samaira-commanded-pounce'));
});
test('Sativa checks ownership and rolls separately for the two closest enemies',()=>{
 const {a,unit,skill,C,ctx}=battle('sativa'),b=unit('main'),d=unit('neighbor',1.5),e=unit('neighbor2',2),f=unit('neighbor3',2.5);
 const guaranteed={...skill,guaranteedHit:true};
 C.resolveCast(a,guaranteed,[b],ctx);
 assert.ok(!d.statuses.poison);
 C.applyEffect(a,b,{type:'parasite',turns:2,chance:100},ctx);
 const rolls=[0,0,0,.99];
 ctx.random=()=>rolls.shift()??0;
 C.resolveCast(a,guaranteed,[b],ctx);
 assert.ok(d.statuses.poison);
 assert.ok(!e.statuses.poison&&!f.statuses.poison&&!b.statuses.poison);
 assert.equal(d.statuses.poison.turns,1);
});
test('Wrathnar shares the first incoming strike after the ally shield, preserving type and covering both damage components',()=>{
 const {a,unit,skill,C,ctx,events}=battle('wrathnar'),ally=unit('protected',2,0,'hero'),e=unit('enemy');
 C.resolveCast(a,skill,[],ctx,ally);
 C.shield(ally,ally,5,3,ctx);
 const attack={id:'test',kind:'enemy',type:'action',damageType:'true',true:{min:{base:55},max:{base:55}},secondary:{type:'magic',min:{base:100},max:{base:100}}};
 C.attack(e,ally,attack,ctx);
 assert.equal(ally.hp,880);
 assert.equal(ally.buffs.vanguardOath,undefined);
 assert.deepEqual(events.filter(e=>e.effect==='vanguardOath').map(e=>[e.type,e.amount+e.absorbed]),[['true',10],['magic',20]]);
 assert.equal(a.hp,a.maxhp-4);
 C.attack(e,ally,attack,ctx);
 assert.equal(ally.hp,725);
});
test('Zagreus reacts to a forced boundary crossing once per source turn, expires on the two-turn clock and ignores tangency',()=>{
 const {a,unit,skill,C,CP,ctx}=battle('zagreus'),b=unit('enemy',2),c=unit('other',2);
 C.startTurn(a,ctx);ctx.castPoint={x:2,y:0};
 C.resolveCast(a,skill,[],ctx);
 assert.ok(a.buffs.stormRing);
 Object.assign(b,{x:4,y:1.8});
 CP.forcedStep(b,{x:0,y:1.8},ctx);
 assert.equal(b.hp,1000);
 Object.assign(b,{x:2,y:0});
 // A genuine crossing from outside to the field center.
 const before=b.hp;
 CP.forcedStep(b,{x:0,y:0},ctx);
 assert.ok(b.hp<before);
 assert.equal(b.statuses.slow.power,.25);
 CP.forcedStep(c,{x:0,y:0},ctx);
 assert.equal(c.hp,1000);
 C.endTurn(a,ctx);C.startTurn(a,ctx);
 CP.forcedStep(c,{x:0,y:0},ctx);
 assert.ok(c.hp<1000);
 C.endTurn(a,ctx);C.startTurn(a,ctx);C.endTurn(a,ctx);
 assert.equal(a.buffs.stormRing,undefined);
});

async function arena(id,loadout,run,standalone=false){
 const h=setup({create:false,battle:false,saved:moveFixture(id,loadout),standalone});
 try{
  const C=h.window.RemnantCombat,make=C.makeActor,units=new Map();
  C.makeActor=(...args)=>{
   const u=make(...args);
   if(u.companionId===id)u.baseStats.agility=10000;
   units.set(u.id,u);
   return u;
  };
  h.$('#continue-character').click();
  h.window.RemnantGame.navigate('battle');
  await h.ready();
  const a=units.get('companion-'+id),foe=units.get('guard');
  assert.equal(h.$('#hero-name').textContent,a.name);
  assert.ok(h.$('[data-id="'+id+'-'+names[id]+'"] .art-companionfinal'));
  return await run(h,a,foe,units);
 }finally{h.dom.window.close();}
}
test('Cynthia selects her anchor directly, and the arena damages only the segment up to the blade (offline)',async()=>{
 await arena('cynthia',undefined,async(h,a,t,units)=>{
  Object.assign(a,{x:2,y:6});Object.assign(t,{x:4,y:6});
  const beyond=units.get('archer');Object.assign(beyond,{x:5.5,y:6});const hp=beyond.hp;
  h.window.Math.random=()=>0;
  h.window.RemnantPsychic.create(a,{actors:[a]},{x:5,y:6});
  h.window.RemnantGame.navigate('battle');
  await h.act('cynthia-sever');
  assert.ok(t.hp<t.maxhp);
  assert.equal(beyond.hp,hp);
  assert.equal(a.buffs.psychicSword,undefined);
  assert.equal(h.rules.cooldownRemaining(a.cooldowns['cynthia-sever'],a.turnCount),4);
 },true);
});
test('Bruno can use the optional return after a grounded grapple in the arena',async()=>{
 await arena('bruno',['bruno-hook','bruno-escape'],async(h,a,t)=>{
  Object.assign(a,{x:3,y:6});Object.assign(t,{x:6,y:6});
  h.window.Math.random=()=>0;
  await h.act('bruno-hook',{x:5,y:6});
  assert.equal(a.x,5);
  assert.equal(a.brunoHookStart.x,3);
  h.$('[data-id="bruno-escape"]').click();
  h.$('[data-unit="guard"]').click();h.$('[data-unit="guard"]').click();
  const toggle=h.$('#bruno-return-choice');
  assert.equal(toggle.disabled,false);
  toggle.click();assert.equal(toggle.getAttribute('aria-pressed'),'false');
  toggle.click();assert.equal(toggle.getAttribute('aria-pressed'),'true');
  h.$('#confirm').click();
  await h.ready();
  assert.equal(a.x,3);
  assert.ok(t.hp<t.maxhp);
 });
});
