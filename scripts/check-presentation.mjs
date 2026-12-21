// Offline checks for character movement and VFX. Use the same rules and
// renderer modules as the built game. No canvas, account or live server needed.
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {model} from './model.mjs';
const {Art,ClassMotion,CompanionMotion,CP,R,V}=model();
const dist=new URL('../dist/',import.meta.url);
const html=readFileSync(new URL('ROTE.html',dist),'utf8');
const textures=new Map([...html.matchAll(/id="actor-texture-([^"]+)"[^>]*?src="([^"]+)"/g)].map(m=>[m[1],m[2]]));
const sheets=new Set();
let effects=0,poses=0;
function texture(name){
 if(sheets.has(name))return;
 const file=textures.get(name);
 assert(file&&existsSync(new URL(file,dist)),'Missing texture '+name);
 sheets.add(name);
}
function checkFX(skill,unit){
 const tag=(unit.companionId||unit.classId)+' / '+skill.id;
 const fx=V.describe(skill,unit);
 assert(fx.style&&fx.color,tag+' missing style or colour');
 for(const k of ['range','length','radius','width','angle','shape']){
  if(skill[k]!=null)assert.equal(fx[k],skill[k],tag+' '+k);
 }
 if(skill.radius||skill.shape)assert(fx.area&&fx.ground,tag+' needs a projected area');
 for(const phase of ['cast','travel','impact','recover']){
  const make=speed=>V.entry(fx,{x:1,y:2},{x:4,y:3},phase,500,speed);
  const a=make(1),b=make(2);
  assert(Number.isFinite(a.duration)&&a.duration>=0,tag+' '+phase);
  assert.equal(a.duration,b.duration*2,tag+' speed '+phase);
 }
 effects++;
 return fx;
}
// The visual projectile must travel the full line even when the cursor
// is close to the caster. A mark application is distinct from a damage tick.
{
 const caster={companionId:'irisha'};
 const line=V.describe(CP.ability({},'irisha-line',1),caster);
 const e=V.entry(line,{x:3,y:4},{x:3,y:3.8},'travel',0);
 assert.equal(e.b.x,3);
 assert.equal(e.b.y,4-line.range);
 assert(V.uprightArea(e));
 assert(!V.uprightArea({...e,phase:'impact'}));
 const mark=V.statusDef('foxFire');
 assert.equal(mark.foxId,'foxFire');
 const tick={...mark,foxTick:true};
 assert(V.duration(tick,'impact')>V.duration(mark,'impact'));
 assert.equal(V.entry(tick,e.a,e.b,'impact',0,2).duration*2,V.duration(tick,'impact'));
}
// The same target can carry all three marks. Attach both bursts to the
// moving target even when the original attacker has left the field.
for(const type of ['burn','poison','bleed']){
 const target={x:3,y:5},mark=V.statusDef(type);
 assert.equal(mark.statusType,type);
 assert(mark.periodicMark&&!mark.area&&!mark.ground);
 const apply=V.entry(mark,{x:2,y:1},target,'impact',0);
 const tick=V.entry({...mark,damagePulse:true},target,target,'impact',200);
 assert.equal(apply.recipient,target);
 assert.equal(tick.recipient,target);
 assert(tick.duration>apply.duration);
 assert.equal(V.entry(tick,target,target,'impact',200,2).duration*2,tick.duration);
}
for(const type of ['mutantPoison','deepWound','soulFire','foxFire'])assert(!V.statusDef(type).periodicMark);
for(const [classId,cls] of Object.entries(R.CLASSES)){
 const unit={classId},pack=ClassMotion.forUnit(unit)?.pack;
 assert(pack,'Missing motion for '+classId);
 for(const gender of ['male','female'])for(const view of ['front','rear']){
  const clips=pack.genders[gender].views[view].clips;
  for(const key of ['idle','walk','hit','stun'])assert(clips[key],classId+' '+gender+' '+view+' '+key);
  for(const clip of Object.values(clips))texture(clip.sheet);
 }
 const check=k=>{
  assert(pack.clips[pack.skills[k.id]],classId+' missing clip for '+k.id);
  const fx=checkFX(k,unit);
  if(k.id==='warlock-reversal'){
   assert.equal(k.kind,'enemy');
   assert.equal(k.range,4);
   assert(!fx.area&&!fx.self&&!fx.ground&&!fx.radius);
   assert(R.skillIconHTML(k).includes('skill-warlock-reversal.webp'));
   assert(html.includes('assets/'+k.art.file));
   const hit=V.entry(fx,{x:5,y:5},{x:5,y:9},'impact',0);
   assert.equal(hit.b.y,9);
  }
 };
 check(R.basicAttack(classId));
 for(const node of cls.skills)if(node.activation==='active')for(let r=1;r<=5;r++)check({...node,...node.at(r)});
}
// Exercise the real Warlock pose sampler, including the last step before wrap.
for(const gender of ['male','female'])for(const fxRear of [false,true]){
 const actor={classId:'Warlock',gender,fxRear,hp:100,statuses:{}};
 const {model,pack,view}=ClassMotion.forUnit(actor);
 const moving={...actor,walk:1};
 const stride=new Set();
 const tag='Warlock '+gender+' '+view;
 for(let i=0;i<24;i++){
  const pose=ClassMotion.sample({...moving,fxStride:(i+.01)/24/model.pace},1100);
  assert.equal(pose.name,'walk');
  assert.ok(ClassMotion.joints(pose.body).every(Number.isFinite));
  stride.add(pose.frame*4+pose.strideStrip);
 }
 assert.equal(stride.size,24,tag);
 const at=(p,now=1000)=>ClassMotion.sample({...actor,...p},now);
 assert.equal(at({walk:1,fxMoveStart:1000}).blend.mix,1);
 assert.equal(at({fxMoveStop:1000},1140).name,'idle');
 assert.equal(at({walk:1,fxForcedMove:true}).name,'idle');
 assert.equal(at({statuses:{freeze:1}}).body,null);
 assert.equal(at({statuses:{stun:1}}).name,'stun');
 assert.equal(at({hit:990}).name,'hit');
 assert.equal(at({hp:0,hit:500}).name,'down');
 assert.ok(at({hp:0,hit:500}).fall.angle<0);
 assert.equal(ClassMotion.sample(moving,1100,{still:true}).body,null);
 assert.equal(at({}).blend.mix,0);
 assert.notEqual(at({}).body.rise,at({},1300).body.rise);
 for(const [id,clip] of Object.entries(pack.skills)){
  const sampleCast=(speed,t)=>at({fxCast:{skillId:id,start:1000,release:240/speed,flight:420/speed,duration:820/speed}},1000+t/speed);
  for(const t of [0,120,240,450,660,819]){
   const slow=sampleCast(1,t),fast=sampleCast(2,t);
   assert.equal(slow.name,clip,tag+' '+id);
   assert.equal(slow.frame,fast.frame);
   assert.equal(slow.blend.mix,fast.blend.mix);
   assert.ok(ClassMotion.joints(slow.body).every(Number.isFinite));
   poses++;
  }
 }
 const strike=at({fxCast:{skillId:'warlock-soulreaper',start:760,release:240,flight:420,duration:820}});
 assert.equal(strike.blend.mix===1?strike.blend.frame:strike.frame,gender==='male'?4:3);
}
function sample(unit,patch,time){
 const f=Art.layout({...unit,...patch},0,0,80,time);
 const tag=f.def.sheet+' '+f.m.state;
 assert([f.m.offset,f.m.lift,f.m.lean,f.scale].every(Number.isFinite),tag);
 if(f.parts)for(const {poly,pose,row} of f.parts){
  assert(pose.every(Number.isFinite)&&poly.length>=6,tag+' invalid joint');
  assert(poly.every((p,i)=>p>=0&&((i%2)?p+row<=f.sheet.height:p<=f.sheet.width)),tag+' crop out of bounds');
 }
 if(f.joints)assert(f.joints.every(Number.isFinite),tag+' invalid mesh');
 poses++;
 return f;
}
for(const companionId of Object.keys(CP.CATALOG)){
 const pack=CompanionMotion.packs.get(companionId);
 const unit={companionId,hp:100,team:'hero',statuses:{}};
 const casts=[];
 for(let rank=1;rank<=CP.MAX_BASIC_RANK;rank++)casts.push(CP.basic(companionId,rank));
 for(const node of CP.nodesFor(companionId))if(node.activation==='active')
  for(let r=1;r<=CP.MAX_SKILL_RANK;r++)casts.push(CP.ability({},node.id,r));
 for(const skill of casts){
  const fx=checkFX(skill,unit);
  if(companionId==='irisha')assert.equal(fx.foxId,skill.id.replace(/^irisha-/,''),skill.id);
  if(!pack||skill.rank!==1)continue;
  assert(pack.actions[skill.id],companionId+' missing gesture for '+skill.id);
  const release=V.duration(fx,'cast'),flight=V.duration(fx,'travel'),duration=release+flight+V.duration(fx,'recover');
  const fxCast={skillId:skill.id,start:0,release,flight,duration};
  for(const fxRear of [false,true])for(const t of [0,release*.7,release,release+flight*.5,duration-1])
   sample(unit,{fxCast,fxRear},t);
 }
 for(const fxRear of [false,true]){
  const actor={...unit,fxRear};
  texture(Art.identity(actor).sheet);
  for(const state of [{},{hit:940},{fxDodge:900},{statuses:{stun:{}}},{statuses:{freeze:{}}},{hp:0,hit:800},{hp:0,hit:0}])
   sample(actor,state,1000);
  let last;
  for(let i=0;i<=60;i++){
   const f=sample(actor,{walk:1,fxStride:i/60},1000);
   assert(f.parts?.length||f.joints?.length||f.mesh?.length,companionId+' missing animated walk');
   if(!pack)continue;
   // Bound frame-to-frame travel of the extremities, including the wrap
   // from flight back to contact. Compare in atlas space, independent of zoom.
   const points=f.parts.flatMap(({pose:[a,b,x,y,k=1],poly})=>{
    const [u,v]=poly;
    return [x+a*u-b*k*v,y+b*u+a*k*v];
   });
   if(last)assert(points.every((p,j)=>Math.abs(p-last[j])<f.sheet.bodyHeight*.05),companionId+' discontinuous stride '+i);
   last=points;
  }
 }
}
// The blade and its name are a single depth-sorted drawable, including during movement.
for(const S of [32,40,60]){
 const sword={x:10,y:8,available:true},labels=[];
 const g=new Proxy({createLinearGradient:()=>({addColorStop(){}}),
  fillText:(text,x,y)=>labels.push({text,x,y})},{get:(obj,key)=>obj[key]??(()=>{})});
 function label(now){
  V.drawPsychicAnchor(g,sword,now,S,.8);
  assert.equal(labels.length,1);
  const result=labels.pop();
  assert.equal(result.x,sword.x*S);
  assert(result.y<sword.y*S*.8-66*1.18*S/60);
  return result;
 }
 const first=label(0);
 assert.equal(first.text,'Tâm Kiếm');
 sword.selected=true;
 assert.deepEqual(label(750),{...first,text:'◆ Tâm Kiếm'});
 sword.available=false;
 assert.deepEqual(label(1500),{...first,text:'Ngoài tầm'});
 sword.x+=.5;sword.y++;
 assert(Math.abs(label(2000).y-first.y-S*.8)<1e-6);
}
console.log(Object.keys(R.CLASSES).length,'classes,',Object.keys(CP.CATALOG).length,'companions,',sheets.size,'textures,',effects,'VFX configurations,',poses,'pose samples');
