import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
import {setup} from './helpers.mjs';

function graphics(){const calls=[],values={globalAlpha:1,createRadialGradient:()=>({addColorStop(){}}),createLinearGradient:()=>({addColorStop(){}})};return {calls,g:new Proxy(values,{get:(o,k)=>k in o?o[k]:(...args)=>{for(const n of args)if(typeof n==='number')assert.ok(Number.isFinite(n),k);calls.push([k,...args]);},set:(o,k,v)=>{o[k]=v;return true;}})};}

test('all current effects have intentional visuals and the core debuffs have dedicated body art',()=>{
 const {E,V}=model();for(const [type,effect]of Object.entries(E.DEFINITIONS)){
  assert.ok(V.STATUS[type],type);
  if(effect.polarity==='positive')assert.ok(V.BUFF_BODY[type],type);
  if(effect.polarity==='negative')assert.ok(V.BODY_STATUS[type],type);
 }
 for(const type of ['bleed','root','entangle','burn','soulFire','poison','mutantPoison','freeze','stun','silence','disease','slow','paralysis','electricShock','blind','fear','goldBind'])assert.ok(V.BODY_STATUS[type],type);
 assert.notEqual(V.BODY_STATUS.poison,V.BODY_STATUS.disease);
 assert.notEqual(V.BODY_STATUS.burn,V.BODY_STATUS.soulFire);
 assert.notEqual(V.BODY_STATUS.armorBreak,V.BODY_STATUS.resistBreak);
 const m=model();for(const id of Object.keys(m.CP.CATALOG)){
  const unit=m.CP.makeActor({companions:{version:2,roster:{[id]:{unlocked:true,level:35}}}},id);
  assert.equal(m.Art.identity(unit).sheet,id,id+' uses its own combat sprite');
 }
});

test('status art fits every monster and hero, is deterministic, and reuses its painted motifs across frames',()=>{
 const h=setup({battle:false});
 try{
  const {RemnantVFX:V,RemnantActors:A,RemnantWorld:W,RemnantEffects:E}=h.window;
  h.window.Math.random=()=>{throw Error('Status art consumed combat RNG');};
  let canvases=0;const create=h.window.document.createElement.bind(h.window.document);
  h.window.document.createElement=(name,...args)=>{if(name==='canvas')canvases++;return create(name,...args);};
  const units=[...A.CLASS_ROWS.map(classId=>({classId,hp:100,shield:50,x:3,y:4,buffs:{},statuses:{}})),...Object.keys(h.window.RemnantCompanions.CATALOG).map(companionId=>({companionId,hp:100,shield:50,x:3,y:4,buffs:{},statuses:{}})),...Object.keys(W.FOES).map(foeType=>({foeType,hp:100,shield:50,x:3,y:4,buffs:{},statuses:{}}))];
  for(const unit of units){
   const before=plain(unit),height=80*A.heightFor(unit),box=V.statusGeometry(unit,1000,60);
   assert.ok(box.scale>0&&box.w>0&&box.h>0);assert.ok(Math.abs(box.h*box.scale-A.layout(unit,0,0,height,1000).dh)<.001);
   for(const [group,table]of [['statuses',V.BODY_STATUS],['buffs',V.BUFF_BODY]])for(const type of Object.keys(table)){
    const a={...unit,[group]:{[type]:E.resolve({type,turns:2})}},snapshot=plain(a),g=graphics();
    V.actor(g.g,a,1000);assert.ok(g.calls.length>4,type);assert.deepEqual(plain(a),snapshot);
   }
   assert.deepEqual(plain(unit),before);
  }
  const warmed=canvases;assert.ok(warmed>0&&warmed<=40);
  const unit={...units[0],statuses:Object.fromEntries(Object.keys(V.BODY_STATUS).map(type=>[type,E.resolve({type,turns:2})])),buffs:Object.fromEntries(Object.keys(V.BUFF_BODY).map(type=>[type,E.resolve({type,turns:2})]))};
  for(let i=0;i<30;i++)V.actor(graphics().g,unit,1000+i*17);
  assert.equal(canvases,warmed,'motifs are painted only once, with no per-frame canvases');
 }finally{h.dom.window.close();}
});

test('companion stacks, water mark bursts, psychic anchors/wires and mind fields retain distinct art without changing their data',()=>{
 const h=setup({battle:false});
 try{
  const V=h.window.RemnantVFX,Y=h.window.RemnantPsychic,M=h.window.RemnantMind;
  for(const type of ['soundColor','electricCharge','darkArts']){
   const unit={hp:100,x:1,y:1,buffs:{[type]:{type,turns:2,stacks:1}}},one=graphics();V.actor(one.g,unit,1000);
   unit.buffs[type].stacks=3;const three=graphics();V.actor(three.g,unit,1000);assert.ok(three.calls.length>one.calls.length,type);
  }
  const def=V.statusDef('waterMark'),g=graphics();assert.equal(def.statusType,'waterMark');
  V.render(g.g,V.entry(def,{x:1,y:1},{x:2,y:1},'impact',0),.5);assert.ok(g.calls.some(c=>c[0]==='drawImage'));
  const unit={id:'cynthia',hp:100,x:1,y:1,buffs:{psychicSword:{type:'psychicSword',turns:2,x:2,y:1},psychicWire:{type:'psychicWire',turns:2,a:{x:1,y:1},b:{x:2,y:1}}}},before=plain(unit);
  Y.draw(graphics().g,[unit],1000,60,null,null,null,{});assert.deepEqual(plain(unit),before);
  const field={x:3,y:2,radius:5,turns:2,entered:[]};unit.buffs.mindField=field;const prior=plain(unit);
  M.draw(graphics().g,{actors:[unit]},60,1000);assert.deepEqual(plain(unit),prior);
 }finally{h.dom.window.close();}
});

test('expiry, cleansing, source clocks and defeat remove persistent art immediately',()=>{
 const m=model(),{C,V,E,R}=m,a=C.makeActor(R.statsFor('Wizard',30),{id:'a',team:'hero',x:1,y:1}),b=C.makeActor(R.statsFor('Fighter',30),{id:'b',team:'enemy',x:2,y:1}),ctx={actors:[a,b],random:()=>0};
 for(const type of ['burn','bleed','poison','root','freeze','stun']){
  b.statuses={};C.startTurn(a,ctx);C.applyEffect(a,b,{type,turns:1},ctx,{roll:false});
  const active=graphics();V.actor(active.g,b,1000);assert.ok(active.calls.length>2,type);
  C.endTurn(a,ctx);C.startTurn(a,ctx);C.endTurn(a,ctx);
  const expired=graphics();V.actor(expired.g,b,1000);assert.deepEqual(expired.calls.map(c=>c[0]),['save','restore'],type);
 }
 b.statuses={burn:{type:'burn',turns:0},freeze:{type:'freeze',turns:0}};
 let g=graphics();V.actor(g.g,b,1000);assert.deepEqual(g.calls.map(c=>c[0]),['save','restore']);
 b.hp=0;b.statuses={burn:E.resolve({type:'burn',turns:2})};g=graphics();V.actor(g.g,b,1000);assert.equal(g.calls.length,0);
});

test('reduced motion keeps static, readable status art without changing its geometry over time',()=>{
 const h=setup({battle:false});
 try{
  h.window.matchMedia=()=>({matches:true});const V=h.window.RemnantVFX;
  const unit={classId:'Fighter',hp:100,x:2,y:3,statuses:{burn:{type:'burn',turns:2},stun:{type:'stun',turns:2},root:{type:'root',turns:2}}};
  const a=graphics(),b=graphics();V.actor(a.g,unit,1000);V.actor(b.g,unit,9000);
  assert.deepEqual(a.calls,b.calls);assert.ok(a.calls.length>5);
 }finally{h.dom.window.close();}
});
