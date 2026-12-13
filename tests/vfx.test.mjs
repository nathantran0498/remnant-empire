import {openLocations} from './helpers.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {model,harness,plain} from './model.mjs';
import {setup,until} from './helpers.mjs';
function graphics(){const calls=[],values={globalAlpha:1},ctx=new Proxy(values,{get:(o,k)=>k in o?o[k]:(...args)=>{for(const n of args)if(typeof n==='number')assert.ok(Number.isFinite(n),`${k}: finite coordinates`);if(k==='arc')assert.ok(args[2]>=0);if(k==='ellipse'){assert.ok(args[2]>=0);assert.ok(args[3]>=0);}calls.push([k,...args]);},set:(o,k,v)=>{if(typeof v==='number')assert.ok(Number.isFinite(v),String(k));o[k]=v;return true;}});return {ctx,calls};}
test('every class skill and NPC skill has an intentional visual, with distinct physical, elemental and support styles',()=>{
 const {R,P,N,C,V}=model();for(const [id,cls]of Object.entries(R.CLASSES)){for(const node of cls.skills){assert.ok(V.CATALOG[node.id],node.id);assert.equal(V.describe(node,{classId:id}).passive,node.activation==='passive');}const basic=V.describe({id:'attack',...cls.basic},{classId:id});assert.ok(basic.style);}
 for(const kind of ['guard','archer','mage','wolf']){const actor=C.makeActor(R.statsFor('Fighter',5),{id:kind,archetype:kind,species:kind==='wolf'?'wolf':null,basic:R.CLASSES.Fighter.basic,range:kind==='guard'||kind==='wolf'?1.5:6,damageType:kind==='mage'?'magic':'physical'});for(const skill of N.kit(actor))if(skill.id!=='attack')assert.ok(V.CATALOG[skill.id],skill.id);}
 assert.notEqual(V.describe(P.abilityFor({classId:'Wizard'},'wizard-fire')).style,V.describe(P.abilityFor({classId:'Wizard'},'wizard-shock')).style);assert.equal(V.describe(P.abilityFor({classId:'Ranger'},'ranger-snare')).style,'snare');assert.equal(V.describe(P.abilityFor({classId:'Ranger'},'ranger-thorns')).style,'thorns');
});
test('all animation phases and status auras render with finite geometry without consuming combat RNG',()=>{
 const h=setup({battle:false});try{const {RemnantVFX:V,RemnantRules:R,RemnantProgression:P}=h.window;h.window.Math.random=()=>{throw Error('Visuals must not consume combat RNG');};const {ctx,calls}=graphics(),a={x:4.5,y:7.5},b={x:10.5,y:5};for(const [classId,cls]of Object.entries(R.CLASSES))for(const node of cls.skills){if(node.activation==='passive')continue;const skill=P.abilityFor({classId},node.id,3),def=V.describe(skill,{classId});for(const phase of ['cast','travel','impact','transit','siphon'])for(const p of [0,.25,.6,.99]){ctx.globalAlpha=1;V.render(ctx,V.entry(def,a,b,phase,0),p);}}
 for(const type of Object.keys(h.window.RemnantEffects.DEFINITIONS))assert.ok(V.STATUS[type]||V.statusDef(type).style!=='arcane',type);const actor={...a,classId:'Wizard',hp:100,turnCount:3,buffs:{},statuses:{}};for(const [type,e]of Object.entries(h.window.RemnantEffects.DEFINITIONS)){actor[e.polarity==='positive'?'buffs':'statuses'][type]={...e,createdSourceTurn:1};}V.actor(ctx,actor,1200);for(const id of ['ranger-snare','ranger-thorns','wizard-poison-pool'])V.ground(ctx,{x:8,y:5,radius:2,skill:P.abilityFor({classId:id.startsWith('ranger')?'Ranger':'Wizard'},id),...(id==='wizard-poison-pool'?{visited:new Set()}: {})},1000);assert.ok(calls.length>1000);const dot=V.entry(V.statusDef('poison'),{strength:1,innerPower:1},b,'impact',0);assert.equal(dot.a.x,b.x);assert.equal(dot.a.y,b.y);
 }finally{h.dom.window.close();}
});
test('AOE and directional visual geometry uses the skill geometry and reduced motion shortens every phase',()=>{
 const h=setup({battle:false});try{const V=h.window.RemnantVFX,P=h.window.RemnantProgression;for(const [classId,id]of [['Fighter','fighter-quake'],['Ranger','ranger-volley'],['Wizard','wizard-gale'],['Wizard','wizard-meteor']]){const skill=P.abilityFor({classId},id),v=V.describe(skill,{classId});assert.equal(v.radius,skill.radius||0);assert.equal(v.range,skill.range);assert.equal(v.shape,skill.shape||null);if(skill.shape==='line')assert.equal(v.width,skill.width);if(skill.shape==='cone')assert.equal(v.angle,skill.angle);}
 h.window.matchMedia=()=>({matches:true});const d=V.describe(P.abilityFor({classId:'Wizard'},'wizard-meteor'));for(const phase of ['cast','travel','impact'])assert.ok(V.duration(d,phase)<=110);const {ctx}=graphics();V.render(ctx,V.entry(d,{x:0,y:0},{x:8,y:3},'travel',0,2),.5);assert.ok(V.entry(d,{x:0,y:0},{x:8,y:3},'travel',0,2).duration<=55);
 }finally{h.dom.window.close();}
});
test('visual events reflect only successful status applications, actual healing and typed periodic damage',()=>{
 const {C,a,b,ctx,events}=harness('Warlock');assert.equal(C.applyEffect(a,b,{type:'freeze',turns:1,chance:0},ctx),false);assert.equal(events.filter(e=>e.event==='effect').length,0);assert.ok(C.applyEffect(a,b,{type:'poison',turns:2,chance:100},ctx));assert.equal(events.filter(e=>e.event==='effect').length,1);C.startTurn(b,ctx);assert.ok(events.some(e=>e.event==='damage'&&e.effect==='poison'&&e.type==='magic'));a.hp=1;a.omniVamp=5;events.length=0;C.attack(a,b,{physical:200,damageType:'physical'},ctx);assert.ok(events.some(e=>e.event==='heal'&&e.kind==='lifesteal'&&e.source===b));a.statuses.disease={};events.length=0;C.attack(a,b,{physical:200,damageType:'physical'},ctx);assert.equal(events.filter(e=>e.event==='heal').length,0);
});
test('expired buffs stop rendering and renderer leaves actor state untouched',()=>{
 const {C,V,a,ctx}=harness('Rogue');C.startTurn(a,ctx);C.applyEffect(a,a,{type:'evasionBuff',turns:1,amount:15},ctx);const before=plain(a),g=graphics();V.actor(g.ctx,a,500);assert.deepEqual(plain(a),before);assert.ok(g.calls.some(c=>c[0]==='ellipse'));C.endTurn(a,ctx);C.startTurn(a,ctx);C.endTurn(a,ctx);const empty=graphics();V.actor(empty.ctx,a,5000);assert.deepEqual(empty.calls.map(c=>c[0]),['save','restore']);
});
test('leaving during the windup cancels subsequent projectiles and damage from the old cast',async()=>{
 const h=setup({classId:'Wizard',battle:false});try{h.learnNode('wizard-fire');openLocations(h);h.$('[data-region="solgaard"]').click();h.$('[data-zone="irrowa"]').click();const x=h.window.RemnantGame.exploration;x.interact('wolves-1');for(let i=0;i<30;i++)x.step(1);h.$('#world-fight').click();await h.ready();await h.act('move',{x:8,y:7.5});const V=h.window.RemnantVFX,original=V.entry,phases=[];V.entry=(...args)=>{if(args[0].style==='firebolt')phases.push(args[3]);return original(...args);};h.$('[data-id="wizard-fire"]').click();h.$('[data-unit="guard"]').click();h.$('[data-unit="guard"]').click();assert.equal(h.$('#confirm').disabled,false);h.$('#confirm').click();assert.deepEqual(phases,['cast']);h.$('#leave-battle').click();await new Promise(r=>setTimeout(r,80));assert.deepEqual(phases,['cast']);assert.equal(h.$('#exploration-view').hidden,false);assert.equal(x.state.defeated.length,0);assert.equal(JSON.parse(h.window.localStorage.getItem('remnant-character-v4')).xp,0);
 }finally{h.dom.window.close();}
});

test('Fighter attacks have distinct visuals and use the actual footprint of each area',()=>{
 const {V,R,P}=model(),actor={classId:'Fighter'},a={x:5,y:5},b={x:6,y:6};
 const skills=[R.basicAttack('Fighter'),...R.CLASSES.Fighter.skills.filter(n=>n.activation!=='passive').map(n=>P.abilityFor(actor,n.id,3))];
 const seen=new Set();
 for(const skill of skills){
  const def=V.describe(skill,actor),{ctx,calls}=graphics();
  for(const phase of ['travel','impact'])V.render(ctx,V.entry(def,a,b,phase,0),.4,60);
  assert.ok(calls.length,skill.id);
  const fingerprint=JSON.stringify(calls);
  assert.ok(!seen.has(fingerprint),skill.id);
  seen.add(fingerprint);
  if(skill.id==='fighter-quake')assert.ok(calls.some(([op,x,y,w,h])=>op==='rect'&&w===skill.range*60&&h===skill.width*60));
  if(skill.id==='fighter-sweep')assert.ok(calls.some(([op,x,y,r,start,end])=>op==='arc'&&r===skill.range*60&&end-start===skill.angle&&(end+start)/2===Math.PI/4));
  if(skill.id==='fighter-bloodstorm')assert.ok(calls.some(([op,x,y,r])=>op==='arc'&&r===skill.radius*60));
 }
 assert.equal(seen.size,17);
});

test('Fighter marks follow live buffs and debuffs independently of shared auras',()=>{
 const {V}=model(), unit={classId:'Fighter',hp:100,x:5,y:4,shield:20,buffs:{},statuses:{}};
 const count=()=>{
  const g=graphics();V.actor(g.ctx,unit,500);
  return g.calls.filter(([op,x,y])=>op==='lineTo'&&x===0&&Math.abs(y)===11).length;
 };
 const buffIds=['regen','armorWard','endurance','counter','ironAegis','bloodPact','battleRage','ascendance'];
 const debuffIds=['bleed','armorBreak','accuracyDown','thunderBreak'];
 for(const id of [...buffIds,...debuffIds]){
  const group=buffIds.includes(id)?unit.buffs:unit.statuses;
  group[id]={type:id,turns:2,stacks:3};
  assert.equal(count(),1,id);
  group[id].turns=0;
  assert.equal(count(),0,id);
 }
 unit.buffs.armorWard.turns=unit.buffs.ironAegis.turns=unit.statuses.bleed.turns=2;
 assert.equal(count(),3);
 delete unit.buffs.ironAegis;
 assert.equal(count(),2);
 unit.fxForcedMove=true;
 assert.equal(count(),3);
 unit.hp=0;
 assert.equal(count(),0);
});

test('Paladin attacks and support skills render distinct trails, including tiny expanding radii and delayed tremors',()=>{
 const {R,P,V}=model(),actor={classId:'Paladin'},a={x:4,y:5},b={x:6,y:4};
 const visuals=new Set();
 for(const skill of [R.basicAttack('Paladin'),...R.CLASSES.Paladin.skills.filter(n=>n.activation==='active').map(n=>P.abilityFor(actor,n.id,3))]){
  const def=V.describe(skill,actor),{ctx,calls}=graphics();
  for(const phase of ['travel','impact'])for(const p of [0,.001,.42,.95])V.render(ctx,V.entry(def,a,b,phase,0),p);
  assert.ok(calls.length,skill.id);
  visuals.add(JSON.stringify(calls));
  if(skill.id==='paladin-leap')assert.equal(V.duration(def,'transit'),420);
 }
 assert.equal(visuals.size,18);
 const burst=V.describe({id:'paladin-dragonquake',kind:'area',radius:1.5},actor),{ctx,calls}=graphics();
 V.render(ctx,V.entry(burst,a,b,'impact',0),.3);
 assert.ok(calls.some(([op,x,y,r])=>op==='arc'&&x===360&&y===240&&r===90));
});

test('Paladin marks track the real shield, independent debuffs and allies inside a fixed dome',()=>{
 const {V}=model(),unit={x:3,y:2,classId:'Paladin',hp:10,team:'hero',buffs:{shield:{type:'shield',turns:2}},statuses:{}};
 const field={owner:unit,x:4.7,y:2,type:'celestialDome',turns:2,radius:1.7};
 const count=()=>{
  const {ctx,calls}=graphics();V.actor(ctx,unit,100,60,[field]);
  return calls.filter(([op,x,y])=>op==='lineTo'&&x===0&&Math.abs(y)===11).length;
 };
 assert.equal(count(),1);
 unit.shield=8;assert.equal(count(),2);
 unit.x=2.99;assert.equal(count(),1);
 unit.statuses={stun:{turns:1},resistBreak:{turns:2}};
 assert.equal(count(),3);
 unit.shield=0;unit.statuses.stun.turns=0;assert.equal(count(),1);
 unit.x=4.7;field.owner={team:'enemy'};assert.equal(count(),1);
});

test('area impact is drawn once before sprites and live marks are drawn above them',async()=>{
 const h=setup({classId:'Paladin',level:60,battle:false});
 try{
  const V=h.window.RemnantVFX,A=h.window.RemnantActors,entry=V.entry;
  const layers=[];
  let impact;
  V.entry=(...args)=>{
   const e=entry(...args);
   if(e.skillId==='paladin-leap'&&e.phase==='impact'&&e.area)impact=e;
   return e;
  };
  h.learnNode('paladin-leap');h.assign('paladin-leap',0);
  h.window.RemnantGame.navigate('battle');await h.ready();
  const hero=h.pointOf('hero');
  await h.act('paladin-leap',{x:hero.x,y:hero.y+1.2});
  assert.ok(impact);
  V.render=(_ctx,e)=>{if(e===impact)layers.push('area');};
  A.texture=()=>true; // JSDOM does not decode the sprite atlas.
  A.draw=()=>layers.push('sprite');
  V.actor=()=>layers.push('marks');
  h.renderFrame(impact.start+1);
  assert.equal(layers.filter(l=>l==='area').length,1);
  assert.equal(layers[0],'area');
  assert.ok(layers.indexOf('marks')>layers.lastIndexOf('sprite')&&layers.includes('sprite'));
 }finally{h.window.close();}
});

test('Rogue has distinct attacks, two blade directions, ground-only smoke and fan, and a separate delayed seal burst',()=>{
 const {V,R,P}=model(),actor={classId:'Rogue'},a={x:4,y:6},b={x:6,y:5};
 const draws=(def,phase,p=.48)=>{
  const {ctx,calls}=graphics(),e=V.entry(def,a,b,phase,0);
  V.martialFloor(ctx,e,p);const floor=calls.splice(0);
  V.render(ctx,e,p);
  return {floor,main:calls};
 };
 const skill=id=>V.describe(P.abilityFor(actor,'rogue-'+id,3),actor);
 const signatures=new Set();
 for(const s of [R.basicAttack('Rogue'),...R.CLASSES.Rogue.skills.filter(n=>n.activation==='active').map(n=>P.abilityFor(actor,n.id,3))]){
  const def=V.describe(s,actor);
  const phases=['cast','travel','impact'].map(phase=>draws(def,phase));
  assert.ok(phases[1].main.length,s.id);
  if(def.area)for(const pair of phases)assert.equal(pair.floor.length,0,s.id);
  signatures.add(JSON.stringify(phases));
 }
 assert.equal(signatures.size,17);
 const fan=skill('blade-fan'),angle=Math.atan2(-1,2);
 assert.ok(draws(fan,'impact').main.some(([op,x,y,r,start,end])=>op==='arc'&&x===240&&y===360&&r===fan.radius*60&&Math.abs(end-start-fan.angle)<1e-8&&Math.abs((end+start)/2-angle)<1e-8));
 const smoke=skill('smoke');
 assert.ok(draws(smoke,'impact',1).main.some(([op,x,y,r])=>op==='arc'&&x===360&&y===300&&r===smoke.radius*60));
 for(const id of ['void-step','assassinate'])assert.ok(draws(skill(id),'transit').floor.some(([op])=>op==='lineTo'));
 const twin=skill('poison-twin'),seal=skill('death-seal');
 assert.notDeepEqual(draws(twin,'travel'),draws({...twin,waveIndex:1},'travel'));
 assert.notDeepEqual(draws(seal,'impact'),draws({...seal,detonate:true},'impact'));
 const reaction=V.describe({id:'rogue-reprisal-hit'},actor);
 assert.ok(draws({...reaction,riposte:true},'travel').main.some(([op])=>op==='rotate'));
});

test('Rogue status badges follow each active effect and represent zero to five stacks',()=>{
 const {V}=model(),u={classId:'Rogue',x:5,y:5,hp:80,buffs:{},statuses:{}};
 const draw=()=>{const {ctx,calls}=graphics();V.actor(ctx,u,500);return calls;};
 for(const id of ['evasionBuff','nextMove','nextPierce','enchant','weakness','mirage','shortSight','celestialStep','poison','executionStep','mortalWound','deathSeal']){
  const table=['weakness','shortSight','poison','mortalWound','deathSeal'].includes(id)?u.statuses:u.buffs;
  table[id]={type:id,turns:1,stacks:0};
  const first=draw();
  assert.ok(first.some(([op,x,y])=>op==='lineTo'&&x===0&&y===(table===u.buffs?-11:11)),id);
  if(id==='mirage'||id==='celestialStep'){
   const max=id==='mirage'?4:5;
   table[id].stacks=max-1;const previous=draw();
   table[id].stacks=max;assert.ok(draw().length>previous.length,id);
  }
  table[id].turns=0;
  assert.deepEqual(draw().map(c=>c[0]),['save','restore']);
  delete table[id];
 }
});

test('Ranger draws distinct casts, twin arrows and separate placement, armed and triggered traps',()=>{
 const {V,R,P}=model(),actor={classId:'Ranger'},a={x:4,y:6},b={x:6,y:5};
 const signatures=new Set(),traps=new Set();
 for(const skill of [R.basicAttack('Ranger'),...R.CLASSES.Ranger.skills.filter(n=>n.activation==='active').map(n=>P.abilityFor(actor,n.id,3))]){
  const def=V.describe(skill,actor);
  const draw=(phase,extra={})=>{
   const {ctx,calls}=graphics(),e=V.entry({...def,...extra},a,b,phase,0);
   V.martialFloor(ctx,e,.48);const floor=calls.splice(0);
   V.render(ctx,e,.48);
   return {floor,main:calls};
  };
  const phases=['cast','travel','impact'].map(p=>draw(p));
  assert.ok(phases[2].main.length,skill.id);
  if(skill.rangerTwin)assert.notDeepEqual(phases[1],draw('travel',{waveIndex:1}));
  if(skill.kind==='trap'){
   const {ctx,calls}=graphics();
   V.ground(ctx,{...b,radius:skill.radius,skill},650);
   traps.add(JSON.stringify(calls));
   phases.push(calls);
   assert.notDeepEqual(phases[2],draw('impact',{trigger:true}));
  }
  signatures.add(JSON.stringify(phases));
  if(skill.dash)assert.ok(draw('transit').floor.some(([op])=>op==='lineTo'));
 }
 assert.equal(traps.size,3);
 assert.equal(signatures.size,18);
 const {ctx,calls}=graphics();
 V.rangerMist(ctx,360,300,108,1000);
 assert.ok(calls.some(([op,x,y,r])=>op==='arc'&&x===0&&y===0&&r===108));
});

test('Ranger badges appear on the affected unit only while the effect is active',()=>{
 const {V}=model(),unit={classId:'Ranger',x:5,y:5,hp:80,buffs:{},statuses:{}};
 const draw=()=>{const {ctx,calls}=graphics();V.actor(ctx,unit,500);return calls;};
 for(const id of ['shotMark','twinMark','root','precision','starPursuit','trapHaste','chokingSmoke','rangerFury','soulbreakCharge','remnantCharge','robbedStats','borrowedStats']){
  const negative=['shotMark','twinMark','root','chokingSmoke','robbedStats'].includes(id);
  const table=negative?unit.statuses:unit.buffs;
  table[id]={type:id,turns:1,stacks:1};
  const first=draw();
  assert.ok(first.some(([op,x,y])=>op==='lineTo'&&x===0&&y===(negative?11:-11)),id);
  if(id.endsWith('Mark')){table[id].stacks=5;assert.ok(draw().length>first.length,id);}
  table[id].turns=0;
  assert.deepEqual(draw().map(c=>c[0]),['save','restore'],id);
  delete table[id];
 }
});

test('Warlock grimoire distinguishes all active casts and uses the real area geometry',()=>{
 const {V,R,P}=model(),actor={classId:'Warlock'},a={x:4,y:6},b={x:6,y:5};
 const signatures=new Set();
 const skills=R.CLASSES.Warlock.skills.filter(n=>n.activation==='active').map(n=>P.abilityFor(actor,n.id,3));
 for(const s of [R.basicAttack('Warlock'),...skills]){
  const def=V.describe(s,actor);
  const phases=['cast','travel','impact'].map(phase=>{
   const {ctx,calls}=graphics(),e=V.entry(def,a,def.self?a:b,phase,0);
   V.martialFloor(ctx,e,.48);
   if(def.area)assert.equal(calls.length,0,s.id);
   calls.length=0;
   V.render(ctx,e,.48);
   assert.ok(calls.some(([op])=>op==='stroke'||op==='fill'),s.id+' '+phase);
   return calls;
  });
  signatures.add(JSON.stringify(phases));
  if(s.shape==='cone'){
   assert.ok(phases[2].some(([op,x,y,r,start,end])=>op==='arc'&&r===s.range*60&&Math.abs(end-start-s.angle)<1e-7));
  }else if(def.area){
   assert.ok(phases[2].some(([op,x,y,r])=>op==='arc'&&r===s.radius*60),s.id);
  }
 }
 assert.equal(signatures.size,18);
 const {ctx,calls}=graphics();
 V.demonWard(ctx,215,310,108,3500);
 assert.ok(calls.some(([op,x,y])=>op==='translate'&&x===215&&y===310));
 assert.ok(calls.some(([op,x,y,r])=>op==='arc'&&r===108));
});

test('Warlock live positive and negative marks expire and shroud counts up to five',()=>{
 const {V}=model(),u={classId:'Warlock',x:5,y:5,hp:80,buffs:{},statuses:{}};
 const draw=()=>{const {ctx,calls}=graphics();V.actor(ctx,u,500);return calls;};
 for(const id of ['disease','healingAmp','fear','soulReap','darkShroud','soulFurnace','demonWard']){
  const negative=['disease','fear','soulReap'].includes(id);
  const table=negative?u.statuses:u.buffs;
  table[id]={type:id,turns:1,stacks:4};
  const first=draw();
  assert.ok(first.some(([op,x,y])=>op==='lineTo'&&x===0&&y===(negative?11:-11)),id);
  if(id==='darkShroud'){table[id].stacks=5;assert.ok(draw().length>first.length);}
  table[id].turns=0;
  assert.deepEqual(draw().map(c=>c[0]),['save','restore'],id);
  delete table[id];
 }
});

test('Warlock recovery starts at the victim and converges on the caster without a floor aura',()=>{
 const {V}=model(),e=V.entry({lifeRay:true},{x:7,y:4},{x:3,y:6},'siphon',0);
 const {ctx,calls}=graphics();
 V.martialFloor(ctx,e,.5);
 assert.equal(calls.length,0);
 V.render(ctx,e,0);
 assert.ok(calls.some(([op,x,y])=>op==='moveTo'&&x===420&&y===202));
 calls.length=0;
 V.render(ctx,e,.82);
 assert.ok(calls.some(([op,x,y])=>op==='lineTo'&&Math.abs(x-180)<.01&&Math.abs(y-318)<.01));
});

test('Wizard elemental spells have distinct phases, precise ground areas and four half-flight shard waves',()=>{
 const {V,R,P}=model(),actor={classId:'Wizard'},a={x:4,y:6},b={x:6,y:5};
 const signatures=new Set();
 const skills=R.CLASSES.Wizard.skills.filter(n=>n.activation==='active').map(n=>P.abilityFor(actor,n.id,3));
 for(const s of [R.basicAttack('Wizard'),...skills]){
  const def=V.describe(s,actor);
  const draw=(phase,waveIndex=0)=>{
   const {ctx,calls}=graphics(),e=V.entry({...def,waveIndex},a,def.self?a:b,phase,0);
   V.martialFloor(ctx,e,.48);
   if(def.area)assert.equal(calls.length,0,s.id);
   calls.length=0;
   V.render(ctx,e,.48);
   assert.ok(calls.some(([op])=>op==='stroke'||op==='fill'),s.id+' '+phase);
   return calls;
  };
  const phases=['cast','travel','impact'].map(p=>draw(p));
  signatures.add(JSON.stringify(phases));
  if(s.teleport)assert.ok(draw('transit').some(([op,x,y])=>op==='translate'&&x===360&&y===300));
  if(s.shape==='cone'){
   assert.ok(phases[1].some(([op,x,y,r,start,end])=>op==='arc'&&r===s.range*60&&Math.abs(end-start-s.angle)<1e-7));
  }else if(s.shardWaves){
   assert.ok(phases[1].some(([op,x,y,w,h])=>op==='rect'&&w===s.range*60&&h===s.width*60));
   assert.equal(new Set([0,1,2,3].map(i=>JSON.stringify(draw('travel',i)))).size,4);
   assert.equal(V.entry(def,a,b,'travel',0,2).duration,V.duration(def,'travel')/4);
  }else if(s.zoneTurns){
   const ripple=s.radius*60*(1-(1-.48)**3);
   assert.ok(phases[2].some(([op,x,y,r])=>op==='arc'&&x===360&&y===300&&Math.abs(r-ripple)<1e-7));
  }else if(s.radius){
   assert.ok(phases[2].some(([op,x,y,r])=>op==='arc'&&r===s.radius*60),s.id);
  }
  if(s.zoneTurns){
   const {ctx,calls}=graphics();
   V.ground(ctx,{...b,skill:s,radius:s.radius,visited:new Set()},600);
   assert.ok(calls.some(([op,x,y])=>op==='translate'&&x===360&&y===300));
   assert.ok(calls.some(([op,x,y,r])=>op==='arc'&&r===120));
  }
 }
 assert.equal(signatures.size,18);
});

test('Wizard indicators reflect live effects, including three stacks of eternal mana',()=>{
 const {V}=model(),unit={classId:'Wizard',x:5,y:5,hp:80,buffs:{},statuses:{}};
 const draw=()=>{const {ctx,calls}=graphics();V.actor(ctx,unit,500);return calls;};
 for(const id of ['burn','iceArmor','chill','freeze','paralysis','arcaneMastery','fortifiedMagic','fangBlood','disarm','eternalMana','goldBind']){
  const negative=!['iceArmor','arcaneMastery','fortifiedMagic','eternalMana'].includes(id);
  const table=negative?unit.statuses:unit.buffs;
  table[id]={type:id,turns:1,stacks:2};
  const first=draw();
  assert.ok(first.some(([op,x,y])=>op==='lineTo'&&x===0&&y===(negative?11:-11)),id);
  if(id==='eternalMana'){table[id].stacks=3;assert.ok(draw().length>first.length);}
  table[id].turns=0;
  assert.deepEqual(draw().map(c=>c[0]),['save','restore'],id);
  delete table[id];
 }
});

test('Anastasia displays real threat counts, a crowned third mark only during madness, and no stale badge',()=>{
 const {M,C,R,V}=model();
 const make=(id,team,x)=>C.makeActor(R.statsFor('Fighter',40),{id,team,x,y:5});
 const a=make('A','hero',2),b=make('B','enemy',4),ctx={actors:[a,b],random:()=>0};
 const read=()=>{
  const {ctx:g,calls}=graphics(),before=plain(b);
  V.actor(g,b,500);
  assert.deepEqual(plain(b),before);
  return calls.filter(([op])=>op==='fillText').map(c=>c[1]);
 };
 for(const n of [1,2,3]){
  M.addThreat(a,b,ctx);
  assert.deepEqual(read(),[String(n)]);
 }
 assert.equal(M.threat(a,b),undefined);
 assert.ok(b.statuses.madness);
 M.addThreat(a,b,ctx);
 assert.deepEqual(read(),['3','1']);
 delete b.statuses.madness;
 assert.deepEqual(read(),['1']);
 M.addThreat(a,b,ctx);
 C.applyEffect(b,b,{type:'controlImmunity',turns:2},ctx);
 M.addThreat(a,b,ctx);
 assert.deepEqual(read(),[]);
 delete b.buffs.controlImmunity;
 M.addThreat(a,b,ctx);
 M.threat(a,b).turns=0;
 assert.deepEqual(read(),[]);
 b.hp=0;assert.deepEqual(read(),[]);
});

test('Anastasia has distinct casts, a projected cone, fixed areas and visible reactive passives',()=>{
 const {CP,V}=model(),a={x:4,y:6},b={x:6,y:5},poses=new Set();
 for(const s of [CP.basic('anastasia'),...CP.nodesFor('anastasia').map(n=>CP.ability({},n.id,3))]){
  const def=V.describe(s,a);
  assert.ok(def.dreamId,s.id);
  const draw=phase=>{
   const {ctx,calls}=graphics(),e=V.entry({...def,passive:false},a,def.self?a:b,phase,0);
   V.martialFloor(ctx,e,.46);
   if(def.area)assert.equal(calls.length,0,s.id);
   calls.length=0;V.render(ctx,e,.46);
   assert.ok(calls.some(([op])=>op==='fill'||op==='stroke'),s.id+' '+phase);
   return calls;
  };
  const impact=draw('impact');
  if(s.shape==='cone')assert.ok(impact.some(([op,x,y,r,l,h])=>op==='arc'&&r===s.range*60&&Math.abs(h-l-s.angle)<1e-7));
  if(s.mindSilence)assert.ok(impact.some(([op,x,y,r])=>op==='arc'&&r===120));
  poses.add(JSON.stringify(def.passive?impact:[draw('cast'),draw('travel'),impact]));
 }
 assert.equal(poses.size,15);
 const {ctx,calls}=graphics();
 V.drawMindField(ctx,a,{...b,radius:5,turns:2},500,60);
 assert.ok(calls.some(([op,x,y])=>op==='translate'&&x===360&&y===300));
 assert.ok(calls.some(([op,x,y,r])=>op==='arc'&&r===300));
});

test('Bruno uses distinct scimitar, grapple, mark and triggered skill visuals',()=>{
 const {CP,V,B}=model(),a={x:6,y:7},b={x:7,y:6},renders=new Set();
 for(const s of [CP.basic('bruno'),...CP.nodesFor('bruno').map(n=>CP.ability({},n.id,3))]){
  const def=V.describe(s,a);
  assert.ok(def.banditId,s.id);
  const {ctx,calls}=graphics();
  const phases=def.passive?['impact']:['cast','travel','impact'];
  if(s.grapple||s.flank||s.grappleReturn)phases.push('transit');
  for(const phase of phases){
   const e=V.entry({...def,passive:false},a,def.self?a:b,phase,0);
   V.martialFloor(ctx,e,.6);
   const start=calls.length;
   V.render(ctx,e,.6);
   assert.ok(calls.slice(start).some(([op])=>op==='fill'||op==='stroke'),s.id+' '+phase);
  }
  renders.add(JSON.stringify(calls));
 }
 assert.equal(renders.size,15);
 const {ctx,calls}=graphics();
 const f={x:7,y:5,radius:1.8};
 B.draw(ctx,{actors:[{brunoClouds:[f]}]},60,900);
 assert.ok(calls.some(([op,x,y,r])=>op==='arc'&&r===108));
});

test('Carlia draws fifteen musical cues and projects each area exactly once',()=>{
 const {CP,V}=model(),a={x:4,y:6},b={x:6,y:5},poses=new Set();
 for(const s of [CP.basic('carlia'),...CP.nodesFor('carlia').map(n=>CP.ability({},n.id,3))]){
  const def=V.describe(s,a);
  assert.ok(def.songId,s.id);
  const {ctx,calls}=graphics();
  for(const phase of def.passive?['impact']:['cast','travel','impact']){
   const e=V.entry({...def,passive:false},a,b,phase,0);
   const before=calls.length;
   V.martialFloor(ctx,e,.56);
   if(s.radius)assert.equal(calls.length,before);
   const start=calls.length;
   V.render(ctx,e,.56);
   assert.ok(calls.slice(start).some(([op])=>op==='fill'||op==='stroke'),s.id+' '+phase);
   if(s.radius&&phase==='impact')assert.ok(calls.slice(start).some(([op,x,y,r])=>op==='arc'&&x===360&&y===300&&Math.abs(r-s.radius*60)<1e-5));
  }
  poses.add(JSON.stringify(calls));
 }
 assert.equal(poses.size,15);
});

test('Carlia guidance draws one staff per live pair and clears it on expiry or death',()=>{
 const {L}=model(),actors=['a','b'].map((id,i)=>({id,x:3+i,y:6,hp:5,buffs:{carliaGuidance:{turns:1,pairId:1,members:['a','b']}}}));
 const draw=()=>{
  const {ctx,calls}=graphics();
  L.draw(ctx,{actors},60,810);
  return calls.filter(([op])=>op==='quadraticCurveTo').length;
 };
 assert.equal(draw(),5);
 actors[1].buffs.carliaGuidance.turns=0;assert.equal(draw(),0);
 actors[1].buffs.carliaGuidance.turns=1;actors[0].hp=0;assert.equal(draw(),0);
});
