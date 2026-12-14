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

test('Cynthia has 15 distinct cues, using actual sword endpoints, circle radii and cone angle',()=>{
 const {CP,V}=model(),a={x:4,y:6},b={x:6,y:6},poses=new Set();
 for(const s of [CP.basic('cynthia'),...CP.nodesFor('cynthia').map(n=>CP.ability({},n.id,3))]){
  const def=V.describe(s,a);
  assert.ok(def.lionId,s.id);
  if(s.psychicOrigin)assert.ok(V.describe({...s,sourceMode:'anchor'},a).fromSword);
  const {ctx,calls}=graphics();
  for(const phase of def.passive?['impact']:['cast','travel','impact']){
   const e=V.entry({...def,passive:false},a,b,phase,0);
   const before=calls.length;
   V.martialFloor(ctx,e,.55);
   if(def.area)assert.equal(calls.length,before);
   const start=calls.length;
   V.render(ctx,e,.55);
   const ops=calls.slice(start);
   assert.ok(ops.some(([op])=>op==='fill'||op==='stroke'),s.id+' '+phase);
   if(phase!=='impact')continue;
   if(s.psychicWard||s.psychicCircles){
    assert.ok(ops.some(([op,x,y])=>op==='translate'&&x===360&&y===360));
    assert.ok(ops.some(([op,x,y,r])=>op==='arc'&&r===(s.psychicWard?120:90)));
   }
   if(s.shape==='line')assert.ok(ops.some(([op,x,y,w,h])=>op==='rect'&&w===120&&h===60));
   if(s.shape==='cone')assert.ok(ops.some(([op,x,y,r,l,h])=>op==='arc'&&r===150&&Math.abs(h-l-s.angle)<1e-7));
  }
  poses.add(JSON.stringify(calls));
 }
 assert.equal(poses.size,15);
});

test('Sword ward badge follows the anchor and checks team and actual radius',()=>{
 const {V}=model(),owner={team:'hero'},unit={team:'hero',hp:100,x:4,y:4,buffs:{},statuses:{}};
 const field={type:'swordWard',owner,x:6,y:4,radius:2};
 const badge=()=>{
  const {ctx,calls}=graphics();
  V.actor(ctx,unit,500,60,[field]);
  return calls.some(([op])=>op==='stroke');
 };
 assert.ok(badge());
 field.x+=.01;assert.equal(badge(),false);
 field.x=4;unit.team='enemy';assert.equal(badge(),false);
});

test('Fleurdelys uses distinct water and wind cues, clipping both legs of the blade and the cone',()=>{
 const {CP,V,C}=model(),a={x:4,y:6},b={x:6,y:6},poses=new Set();
 for(const s of [CP.basic('fleurdelys'),...CP.nodesFor('fleurdelys').map(n=>CP.ability({},n.id,3))]){
  const def=V.describe(s,a);
  assert.ok(def.tideId,s.id);
  if(s.returningBlade){
   const wall={terrainFree:p=>p.x<5.3};
   def.range=C.bladeRange(a,s,b,wall);
   assert.ok(def.range>=1.25&&def.range<=1.31);
   assert.equal(C.bladeRange(a,s,a,wall),0);
   assert.equal(C.bladeTargets(a,s,b,[{...b,hp:1}],wall).length,0);
  }
  const {ctx,calls}=graphics();
  for(const phase of def.passive?['impact']:['cast','travel','impact']){
   const e=V.entry({...def,passive:false},a,b,phase,0);
   for(const p of [.23,.72]){
    const start=calls.length;
    V.martialFloor(ctx,e,p);
    if(def.area)assert.equal(calls.length,start);
    V.render(ctx,e,p);
    const ops=calls.slice(start);
    assert.ok(ops.some(([op])=>['fill','stroke'].includes(op)),s.id+' '+phase);
    if(phase==='cast')continue;
    if(s.returningBlade)assert.ok(ops.some(([op,x,y,w,h])=>op==='rect'&&w===def.range*60&&h===s.width*60));
    if(s.shape==='cone')assert.ok(ops.some(([op,x,y,r,l,h])=>op==='arc'&&r===s.range*60&&Math.abs(h-l-s.angle)<1e-7));
   }
  }
  poses.add(JSON.stringify(calls));
 }
 assert.equal(poses.size,15);
});

test('Fleurdelys badges expire with the effect and distinguish both Harmony stacks',()=>{
 const {V}=model(),unit={hp:100,x:4,y:4,buffs:{},statuses:{}};
 function badges(){
  const {ctx,calls}=graphics();
  V.actor(ctx,unit,500,60);
  return calls.filter(([op,x,y])=>op==='moveTo'&&x===-9&&Math.abs(y)===6).length;
 }
 for(const type of ['waterMark','tideUndertow','lifeFlow','tidalForce','waterHarmony','tideWave','tideAccord']){
  const table=['waterMark','tideUndertow'].includes(type)?unit.statuses:unit.buffs;
  table[type]={type,turns:2,stacks:1};
  assert.equal(badges(),1,type);
  if(type==='waterHarmony'){
   for(const stacks of [1,2]){
    table[type].stacks=stacks;
    const {ctx,calls}=graphics();
    V.actor(ctx,unit,500,60);
    assert.equal(calls.filter(([op,x,y,r])=>op==='ellipse'&&y===5&&r===1.6).length,stacks);
   }
  }
  table[type].turns=0;
  assert.equal(badges(),0,type);
 }
});

test('Robin and her shadow share geometry across all attack phases, with different palettes',()=>{
 const {CP,V}=model(),a={x:5,y:6},b={x:6,y:5},poses=new Set();
 for(const skill of [CP.basic('robin'),...CP.nodesFor('robin').map(n=>CP.ability({},n.id,3))]){
  const d=V.describe(skill,a);
  assert.ok(d.robinId,skill.id);
  function trace(shadowEcho,waveIndex=0){
   const {ctx,calls}=graphics();
   for(const phase of d.passive?['impact']:['cast','travel','impact']){
    const e=V.entry({...d,passive:false,shadowEcho,waveIndex},a,b,phase,0);
    for(const p of [.28,.73]){
     const start=calls.length;
     V.martialFloor(ctx,e,p);
     if(d.area)assert.equal(calls.length,start);
     V.render(ctx,e,p);
     assert.ok(calls.slice(start).some(([op])=>op==='stroke'||op==='fill'),skill.id);
     if(d.robinId==='dance'&&phase==='impact')assert.ok(calls.slice(start).some(([op,x,y,r])=>op==='arc'&&r===skill.radius*60));
    }
   }
   return {path:JSON.stringify(calls),color:ctx.shadowColor};
  }
  const normal=trace(false);
  poses.add(normal.path);
  if(skill.damageType){
   const echo=trace(true);
   assert.equal(echo.path,normal.path);
   assert.notEqual(echo.color,normal.color);
   if(skill.projectiles||skill.strikes){
    assert.notEqual(trace(false,1).path,normal.path);
    assert.equal(trace(false,1).path,trace(true,1).path);
   }
  }
 }
 assert.equal(poses.size,15);
});

test('Samaira keeps sword and gun separate and projects the cone and explosions at combat scale',()=>{
 const {CP,V}=model(),a={x:4,y:5},b={x:6,y:4};
 const basic=CP.basic('samaira');
 assert.equal(V.describe(basic,a).ravenGun,false);
 assert.equal(V.describe(basic,{...a,fxRanged:true}).ravenGun,true);
 const skills=[basic,...CP.nodesFor('samaira').map(n=>CP.ability({},n.id,4))];
 assert.equal(skills.length,15);
 for(const skill of skills){
  const d=V.describe(skill,a);
  assert.ok(d.ravenId,skill.id);
  for(const phase of ['cast','travel','impact']){
   const {ctx,calls}=graphics(),e=V.entry({...d,passive:false},a,b,phase,0);
   V.martialFloor(ctx,e,.5);
   if(d.area)assert.equal(calls.length,0);
   const start=calls.length;
   for(const p of [0,.35,.85,1])V.render(ctx,e,p);
   assert.ok(calls.slice(start).some(([op])=>op==='stroke'||op==='fill'),skill.id);
   if(d.ravenId==='slash'&&phase==='travel')assert.ok(calls.some(([op,x,y,r])=>op==='arc'&&r===108));
   if(['landing','burst'].includes(d.ravenId)&&phase==='impact')assert.ok(calls.some(([op,x,y,r])=>op==='arc'&&r===120));
  }
 }
 for(const id of ['attack','samaira-commanded-pounce','samaira-cross-pounce','samaira-hound-landing']){
  const d=V.describe({id},{species:'soulHound'}),{ctx,calls}=graphics();
  assert.ok(d.ravenId);
  V.render(ctx,V.entry(d,a,b,'impact',0),.5);
  assert.ok(calls.some(([op])=>op==='stroke'));
 }
});
test('Samaira displays exactly one marker per active effect and removes expired markers',()=>{
 const {V}=model();
 for(const type of ['flourish','houndBond','soulOath','soulGuide','soulHunt','soulFire','soulShock']){
  const group=['flourish','houndBond','soulOath'].includes(type)?'buffs':'statuses';
  for(const turns of [2,0]){
   const {ctx,calls}=graphics();
   V.actor(ctx,{hp:100,x:4,y:5,[group]:{[type]:{type,turns}}},500);
   assert.equal(calls.filter(([op,x,y])=>op==='moveTo'&&x===-9&&Math.abs(y)===6).length,turns?1:0,type);
  }
 }
});
test('Flourish leaves world-space roses at equal spacing until Samaira stops or loses the buff',()=>{
 const {V}=model(),s={companionId:'samaira',hp:100,buffs:{}};
 assert.equal(V.roseTrail(s,()=>{}),null);
 s.buffs.flourish={turns:2};
 assert.equal(V.roseTrail({...s,companionId:'robin'},()=>{}),null);
 function run(n){
  const events=[],step=V.roseTrail(s,(def,p)=>events.push(V.entry(def,p,p,'impact',0)));
  for(let i=0;i<n;i++)step({x:3*i/n,y:2},{x:3*(i+1)/n,y:2});
  step({x:3,y:2},{x:3,y:2});
  return events;
 }
 const trail=run(1);
 assert.deepEqual(run(90).map(e=>e.a.x.toFixed(5)),trail.map(e=>e.a.x.toFixed(5)));
 assert.equal(trail.length,10);
 const {ctx,calls}=graphics();
 V.render(ctx,trail[0],.4);assert.ok(calls.some(([op])=>op==='fill'));
 calls.length=0;V.render(ctx,trail[0],1);assert.equal(calls.length,0);
 const stop=V.roseTrail(s,()=>assert.fail('expired'));
 s.buffs.flourish.turns=0;stop({x:0,y:1},{x:2,y:1});
});

test('Zagreus Điện Tích lights six sectors progressively and arcs only at full charge',()=>{
 const {V}=model(),unit={hp:100,x:5,y:4,buffs:{},statuses:{}};
 function sample(time){
  const {ctx,calls}=graphics(),radii=[];
  let arcs=0;
  const g=new Proxy(ctx,{set(o,k,v){
   if(k==='fillStyle'&&['#4f9efb','#927aff'].includes(v)){
    const point=calls.findLast(c=>c[0]==='lineTo');
    radii.push(Math.hypot(...point.slice(1)));
   }
   if(k==='strokeStyle'&&v==='#affaff')arcs++;
   o[k]=v;return true;
  }});
  V.actor(g,unit,time);
  return {radii,arcs};
 }
 for(let n=1;n<=6;n++){
  unit.statuses['zagCharge:z']={type:'zagCharge',turns:2,stacks:n};
  const t=n*300;
  assert.equal(sample(t).radii.length,n-1);
  const mid=sample(t+110),end=sample(t+220);
  assert.ok(Math.abs(mid.radii.at(-1)-7.5)<.001);
  assert.equal(end.radii.length,n);
  assert.ok(end.radii.every(r=>Math.abs(r-15)<.001));
  assert.equal(end.arcs,n===6?2:0);
 }
 unit.statuses={};assert.deepEqual(sample(2100),{radii:[],arcs:0});
});
test('Zagreus VFX covers the basic attack and every skill with finite geometry',()=>{
 const {CP,V}=model(),a={companionId:'zagreus',x:5,y:5},b={x:7,y:4};
 for(const s of [CP.basic('zagreus'),...CP.nodesFor('zagreus').map(n=>CP.ability({},n.id,4))]){
  const d=V.describe(s,a);
  assert.equal(d.talosId,s.id.replace(/^zagreus-/,''));
  for(const phase of ['cast','travel','impact','transit'])for(const t of [0,.35,.75,.99]){
   V.render(graphics().ctx,V.entry(d,a,b,phase,0),t);
  }
 }
});

test('Sativa shows one orbiting skull per live Dị Độc stack, independent of ordinary poison and curse',()=>{
 const {V}=model(),unit={hp:100,x:4,y:5,buffs:{},statuses:{poison:{turns:1},sativaCurse:{turns:2}}};
 function positions(t){
  const {ctx,calls}=graphics(),points=[];
  const g=new Proxy(ctx,{set(o,k,v){
   if(k==='fillStyle'&&v==='#b5ff91')points.push(calls.findLast(c=>c[0]==='translate').slice(1));
   o[k]=v;return true;
  }});
  V.behindActor(g,unit,t);
  const rear=points.length;
  V.actor(g,unit,t);
  if(unit.statuses.mutantPoison?.stacks===4&&unit.statuses.mutantPoison.turns>0){
   assert.equal(rear,2);
   assert.equal(points.length-rear,2);
  }
  return points;
 }
 assert.equal(positions(0).length,0);
 for(const stacks of [1,2,4,3]){
  unit.statuses.mutantPoison={stacks,turns:2};
  const points=positions(100);
  assert.equal(new Set(points.map(p=>p.join())).size,stacks);
  assert.notDeepEqual(points,positions(400));
 }
 unit.statuses.mutantPoison.turns=0;assert.equal(positions(500).length,0);
 delete unit.statuses.mutantPoison;assert.equal(positions(600).length,0);
});
test('Sativa casts, area spells and passive reactions produce finite effects',()=>{
 const {CP,V}=model(),a={companionId:'sativa',x:3,y:4},b={x:5,y:5};
 for(const skill of [CP.basic('sativa'),...CP.nodesFor('sativa').map(n=>CP.ability({},n.id,4))]){
  const def=V.describe(skill,a);
  assert.equal(def.somnusId,skill.id.replace(/^sativa-/,''));
  for(const phase of ['cast','travel','impact'])for(const p of [0,.3,.7,.99]){
   const e=V.entry({...def,passive:false},a,b,phase,0),{ctx,calls}=graphics();
   V.martialFloor(ctx,e,p);V.render(ctx,e,p);
   assert.ok(calls.length>0,skill.id+" "+phase+" "+p);
  }
 }
});

test('Wrathnar projects all skills, impact circles and reaction marks without changing combat state',()=>{
 const {CP,V}=model(),a={companionId:'wrathnar',x:4,y:4,hp:100,buffs:{},statuses:{}},b={x:6,y:5};
 for(const skill of [CP.basic('wrathnar'),...CP.nodesFor('wrathnar').map(n=>CP.ability({},n.id,4))]){
  const d=V.describe(skill,a);
  assert.equal(d.ironId,skill.id.replace(/^wrathnar-/,''));
  for(const phase of ['cast','travel','impact','transit'])for(const p of [0,.4,.9,1]){
   const e=V.entry({...d,passive:false},a,b,phase,0),{ctx,calls}=graphics();
   V.martialFloor(ctx,e,p);V.render(ctx,e,p);
   assert.ok(calls.length>0);
   if(phase==='impact'&&p===1&&['dance','crash'].includes(d.ironId))
    assert.ok(calls.some(([op,x,y,r])=>op==='arc'&&r===skill.radius*60));
  }
 }
 for(const type of ['wrathStand','wrathMight','wrathLine','controlImmunity','warriorBlessing','vanguardOath'])a.buffs[type]={type,turns:2};
 a.statuses.wrathDread={turns:2};
 const before=plain(a);
 V.actor(graphics().ctx,a,400);assert.deepEqual(plain(a),before);
});

for(const [region,types] of Object.entries({Irrawa:['wolf','bandit','archer','shaman','alpha'],Taxorr:['bat','crocodile','lumberjack','darktree','krokk'],Bolspock:['bird','poisonSoldier','darkSorcerer','bat','racule'],Frontier:['frontierThief','frontierInfantry','frontierArcher','leopard','bearCub','greatBear'],Mawles:['flowerchomper','silverlion','monkey'],Cave:['venomCobra','caveApe','caveBear','venomSpider','venomScorpion'],Vale:['shadowLeopard','blackWolf','mutantCrab','stormRaptor','greatScorpion','littleScorpion'],Veyrath:['ironBoar','ashVulture','lostSentinel','waterEffigy','vaulden'],Factory:['hydraulicMachine','madMachine','arcaneMachine'],Depths:['scrapMachine','mutantHound','primordialMachine','electricPython'],Control:['mutantSpider','failedSubject','bronzeAutomaton','transcendentMachine'],Tomb:['tombDigger','tombMage','tombBrawler','tombThief','tattankhamun','tombMummy']}))
test(region+': '+types.length*4+' authored effects track the actual pose, range and buff on either side',()=>{
 const {C,W,N,V,F,Taxorr,Bolspock,Frontier,Mawles,Cave,Vale,Veyrath,Factory,Depths,Control}=model(),seen=new Set();
 for(const type of types){
  const stats=W.enemyStats({type,level:region==='Tomb'?40:region==='Control'?(type==='transcendentMachine'?55:58):region==='Depths'?W.FOES[type].maxLevel:region==='Factory'?46:region==='Veyrath'?(W.FOES[type].maxLevel||45):region==='Vale'?(W.FOES[type].maxLevel||35):region==='Cave'||region==='Mawles'||region==='Frontier'?(W.FOES[type].maxLevel||25):region==='Bolspock'?15:region==='Taxorr'?10:5}),a=C.makeActor(stats,{...stats,id:type,team:'enemy',x:5,y:5});
  for(const sk of N.kit(a)){
   const clip=region==='Tomb'?null:({Irrawa:F,Taxorr,Bolspock,Frontier,Mawles,Cave,Vale,Veyrath,Factory,Depths,Control})[region].CLIPS[type];
   const basic={bat:'bite',racule:'bite',bird:'claw'}[type];
   const move=region==='Tomb'?sk.id.split('-').pop():basic?(sk.id==='attack'?basic:sk.id.split('-').pop()):clip.names[clip.skills[sk.id]];
   for(const sign of [-1,1]){
    a.fxFacing=sign;
    const d=V.describe(sk.npcPassive?{id:sk.id,kind:'self'}:sk,a),b=d.self&&!sk.npcAllyTarget&&!sk.npcDash?a:{x:5+sign*(sk.npcDash||sk.range),y:5};
    assert.equal(d.forestType,type);assert.equal(d.forestMove,move);
    seen.add(type+'/'+move);
    const before=plain(a);
    for(const phase of ['cast','travel','impact',...(sk.teleportToTarget||sk.npcDash?['transit']:[])])for(const p of [0,.25,.64,1]){
     const {ctx,calls}=graphics(),e=V.entry(d,a,b,phase,0);
     if(phase==='transit'&&sk.leap)assert.equal(e.duration,420);
     V.martialFloor(ctx,e,p);V.render(ctx,e,p);
     assert.ok(calls.length>0,sk.id);
     if(sk.shape==='cone'&&phase==='impact')
      assert.ok(calls.some(([op,x,y,r,start,end])=>op==='arc'&&r===60*sk.range&&Math.abs(end-start-sk.angle)<1e-6));
     if(sk.radius&&phase==='impact'&&p===1)
      assert.ok(calls.some(([op,x,y,r])=>op==='arc'&&r===60*sk.radius),sk.id);
    }
    assert.deepEqual(plain(a),before);
   }
   if(sk.buffs?.length||sk.shieldFlat){
    const buffs=Object.fromEntries((sk.buffs?.length?sk.buffs:[{type:'shield',turns:2}]).map(e=>[e.type,e]));
    const {ctx,calls}=graphics();V.actor(ctx,{...a,buffs,shield:sk.shieldFlat},300);
    assert.ok(calls.some(([op])=>op==='stroke'),sk.id);
   }
  }
 }
 assert.equal(seen.size,types.length*4);
 for(const actor of [{foeType:'unregisteredWolf',species:'wolf'},{classId:'Fighter'},{kind:'npc',archetype:'archer'},{foeType:'unregisteredArcher',archetype:'archer'}])
  assert.equal(V.describe({id:'attack'},actor).forestMove,undefined);
});

for(const [type,level,move,radius] of [['silverlion',30,'pack',132],['vaulden',45,'command',150],['madMachine',46,'slam',108],['failedSubject',58,'roar',120],['transcendentMachine',55,'pulse',2.3*60],['tattankhamun',40,'wrath',132],['tombBrawler',40,'smash',99]])
test(type+' '+move+' projects the entire expanding ring onto the floor and keeps its rotation on impact',()=>{
 const {W,N,C,V}=model(),stats=W.enemyStats({type,level});
 const lion=C.makeActor(stats,{...stats,x:5,y:4,team:'enemy'});
 const d=V.describe(N.kit(lion).find(sk=>sk.id==='npc-'+type+'-'+move),lion);
 const sample=(phase,p)=>{
  const e=V.entry(d,lion,lion,phase,0);
  assert.equal(V.uprightArea(e),phase==='cast');
  const {ctx,calls}=graphics();V.render(ctx,e,p);
  return calls;
 };
 sample('cast',.5);
 const edge=sample('travel',1);
 assert.deepEqual(edge,sample('impact',0));
 assert.ok(edge.some(([op,x,y,r])=>op==='arc'&&x===300&&y===240&&r===radius));
 assert.equal(V.uprightArea({phase:'travel',forestMove:'spores'}),true);
});
