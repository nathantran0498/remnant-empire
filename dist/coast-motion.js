// One sprite sheet per species. Pivots are the ground contact (the
// snout projection for the ray) inside each 360 px cell, not its image centre.
(function(root){
'use strict';
const cell=360,pi=Math.PI,clamp=x=>Math.min(1,Math.max(0,x));
const smooth=x=>{const t=clamp(x);return t*t*(3-2*t);};
const at=(clip,t)=>clip[Math.min(clip.length-1,Math.floor(clamp(t)*clip.length))];
const loop=(clip,t)=>at(clip,t-Math.floor(t));
const packs={
 orven:{
  sheet:'coast-motion-orven',height:300,span:.36,idle:4,stun:13,hit:12,
  anchors:[[193,331],[183,329],[196,325],[184,326],[193,328],[170,328],[218,301],[215,304],[184,326],[197,325],[194,328],[192,313],[150,317],[179,319],[183,274],[164,237]],
  gait:[0,1,2,3],cycle:2.32,fall:[12,13,14,15],
  actions:{
   attack:[[4,5,5],[6,6,7],[7,0,4]],
   anchor:[[4,8,10],[10,11,11,7],[7,6,4]],
   salvo:[[4,8,9],[9,9,10],[10,8,4]],
   lantern:[[4,8,8],[9,10,10],[10,9,8]]
  }
 },
 tideCrab:{
  sheet:'coast-motion-crab',height:211,span:.57,idle:0,stun:11,hit:14,
  anchors:[[175,267],[172,272],[174,276],[179,269],[170,260],[179,270],[202,265],[189,258],[175,274],[174,280],[172,274],[169,266],[176,291],[176,275],[180,272],[180,256]],
  gait:[0,1,2,3],cycle:1.32,fall:[14,13,15],
  // Anticipation, action, follow-through. The clamp shuts at contact.
  actions:{
   attack:[[0,4,5],[5,6,6,7],[7,4,0]],
   crush:[[0,5,9,12],[12,12,9,13],[13,13,4]],
   guard:[[0,8,9],[9,10,11],[11,10]],
   undertow:[[4,5,9],[12,9,6,7],[7,8,4]]
  }
 },
 sandRay:{
  sheet:'coast-motion-ray',height:215,span:.56,idle:0,stun:6,hit:13,
  anchors:[[151,269],[155,271],[157,273],[155,278],[149,277],[152,270],[161,261],[157,267],[158,280],[158,281],[161,264],[151,272],[153,305],[153,260],[153,254],[163,239]],
  gait:[0,1,2,3,4,5,6,7],cycle:2.65,fall:[13,12,15],
  actions:{
   attack:[[0,1,8,9],[9,10,10,11],[11,0,1]],
   sand:[[1,2,3,4],[4,5,6,7],[7,0,1]],
   dive:[[0,2,3],[13,13,12,12],[12]]
  }
 },
 reefSiren:{
  sheet:'coast-motion-siren',height:300,span:.35,idle:4,stun:13,hit:12,
  anchors:[[152,324],[139,319],[136,304],[131,284],[139,320],[131,320],[139,321],[130,320],[131,318],[132,318],[135,320],[132,321],[145,318],[150,305],[153,284],[178,249]],
  gait:[0,1,2,3,2,1],cycle:2.86,fall:[12,13,14,15],
  actions:{
   attack:[[4,5,8],[8,9,10,10],[9,8,5]],
   song:[[4,5,6],[6,7,7],[7,6,5]],
   shell:[[4,5,6],[7,8,9,10],[10,9,5]]
  }
 },
 ghostSailor:{
  sheet:'coast-motion-sailor',height:271,span:.33,idle:4,stun:14,hit:12,
  anchors:[[206,313],[199,314],[183,312],[189,313],[204,307],[183,319],[175,326],[212,309],[193,308],[204,308],[225,309],[193,311],[201,313],[192,311],[183,272],[173,232]],
  gait:[0,1,2,3],cycle:2.2,fall:[12,13,14,15],
  actions:{
   attack:[[4,8,9],[9,10,10],[11,8,4]],
   rend:[[4,5,6],[6,6,5,7],[7,7,4]],
   wave:[[4,8,5],[5,9,10,7],[7,11,4]]
  }
 }
};
const pack=u=>packs[u.foeType||u.species||u.archetype];
const recoil={break:[11,14,13,4],release:[10,9,12,13,4],resonate:[6,7,7,6,5]};
function cue(u,key,start,speed){
 if(!pack(u))return;
 if(key==='spike')u.coastLeap={x:u.x,y:u.y,start,duration:390/speed};
 else if(recoil[key])u.coastReaction={key,start,duration:480/speed};
}
function leap(u,now){
 const l=u.coastLeap;
 return l&&now>=l.start&&now<l.start+l.duration?(now-l.start)/l.duration:null;
}
// Combat has already moved the actor. Interpolate the display along the
// actual, possibly shortened path and leave the contact shadow on the sand.
function travel(u,now){
 const f=leap(u,now);
 if(f==null||root.RemnantActors.reduced())return null;
 const k=1-smooth(f);
 return {x:(u.coastLeap.x-u.x)*k,y:(u.coastLeap.y-u.y)*k};
}
function pose(u,now,m){
 const p=pack(u),c=u.fxCast,ray=p===packs.sandRay;
 const state=m.state,guard=u.buffs?.['shield:tide'],rest=guard?10:p.idle;
 const q={frame:rest,forward:0,lift:ray ? .095 : 0,tilt:0,alpha:1};
 if(state==='down'){
  const f=m.still||!Number.isFinite(u.hit)?1:clamp((now-u.hit)/510);
  q.frame=at(p.fall,f);q.alpha=1-.55*smooth(f);q.lift*=1-f;return q;
 }
 if(m.still||u.statuses?.freeze)return q;
 const time=now*.001+(u.y||0)*.14;
 const jump=leap(u,now),reaction=u.coastReaction;
 if(state==='frozen'){
  q.frame=p.stun;q.tilt=.036*Math.sin(5*time);
 }else if(jump!=null){
  q.frame=at([13,14,14,14,7,0],jump);q.lift+=.47*Math.sin(jump*pi);
  q.tilt=-.16*Math.cos(jump*pi);
 }else if(reaction&&now>=reaction.start&&now<reaction.start+reaction.duration){
  const f=(now-reaction.start)/reaction.duration;
  q.frame=at(recoil[reaction.key],f);q.forward=-.075*Math.sin(f*pi);
 }else if(state==='hit'||state==='dodge'){
  const dodging=state==='dodge',f=clamp(dodging?(now-u.fxDodge)/280:(now-u.hit)/240);
  const weight=Math.sin(f*pi);
  q.frame=f<.75?(dodging?p.gait[1]:p.hit):rest;
  q.forward=-(dodging ? .19 : .088)*weight;q.tilt=-.096*weight;
  if(dodging)q.lift+=.046*weight;
 }else if(c&&['windup','attack','recover'].includes(state)){
  const key=c.skillId?.split('-').pop(),clip=p.actions[key]||p.actions.attack;
  const t=now-c.start,r=c.release,fly=c.flight;
  const phase=t<r?0:t<r+fly?1:2;
  const f=clamp(phase===0?t/Math.max(1,r):phase===1?(t-r)/Math.max(1,fly):(t-r-fly)/Math.max(1,c.duration-r-fly));
  q.frame=at(clip[phase],f);
  const pull=phase===0?smooth(f):phase===1?1-smooth(f*2):0;
  const reach=phase===1?smooth(f*1.35):phase===2?1-smooth(f):0;
  const advance=key==='guard'?0:p===packs.ghostSailor ? .18 : p===packs.reefSiren ? .045 : .11;
  q.forward=advance*(reach-.4*pull);
  q.tilt=-.045*pull+.055*reach;
  if(key==='dive'){
   const sink=phase===1?smooth((f-.49)*2):0;
   q.lift+=.15*pull-.31*sink;q.alpha*=1-sink;
  }else if(ray)q.lift+=.12*pull+.045*reach;
  else if(key==='crush')q.lift=.082*pull;
 }else if(state==='walk'&&!u.fxForcedMove){
  const stride=(u.fxStride??u.walk??0)*2.2/p.cycle;
  q.frame=loop(p.gait,stride);
  const weight=smooth((now-(u.fxMoveStart??now-110))/110);
  q.tilt=.024*weight*Math.sin(stride*pi*2);
  if(ray)q.lift+=.058*weight*Math.sin(stride*pi*2-.6);
  if(p===packs.reefSiren)q.lift=.04*weight*(1-Math.cos(stride*pi*2));
 }else{
  const breath=Math.sin(time*2.7);
  if(p===packs.orven){
   q.frame=loop([4,4,0,0],time*.38);q.lift=.007*breath;
  }else if(ray){
   q.frame=loop(p.gait,time*.66);q.lift+=.045*breath;
  }else if(p===packs.tideCrab){
   if(!guard)q.frame=loop([0,0,1,2,2,1],time*.4);
  }else if(p===packs.reefSiren){
   q.frame=loop([0,0,4,4,4,0],time*.36);
  }
  q.tilt=.015*breath;
  if(state==='walk')q.frame=p.hit;
 }
 return q;
}
function layout(u,now,h,m){
 const p=pack(u),q=pose(u,now,m),[ax,ay]=p.anchors[q.frame];
 const flip=p===packs.reefSiren&&[6,7,8,9,10,12].includes(q.frame);
 const face=u.team||u.fxFacing?m.facing:-1;
 const k=h/p.height;
 return {...q,p,ax,ay,k,mirror:face*(flip?1:-1),angle:face*q.tilt,x:face*q.forward*h,y:-q.lift*h};
}
function draw(g,u,x,y,h,now,m,shadow){
 const f=layout(u,now,h,m),im=root.RemnantTextures.get('world-texture-'+f.p.sheet);
 if(!im?.naturalWidth||u.sandDive)return;
 if(shadow){
  g.save();g.translate(x,y);g.scale(h*f.p.span,h*.1);
  const shade=g.createRadialGradient(0,0,0,0,0,1);
  shade.addColorStop(0,'#190e10a6');shade.addColorStop(1,'#28141500');
  g.globalAlpha*=f.alpha*Math.max(.3,1-f.lift);g.fillStyle=shade;g.fillRect(-1,-1,2,2);g.restore();
 }
 g.save();g.translate(x+f.x,y+f.y);g.rotate(f.angle);g.scale(f.mirror,1);
 g.globalAlpha*=f.alpha;
 g.drawImage(im,f.frame%4*cell,Math.floor(f.frame/4)*cell,cell,cell,-f.ax*f.k,-f.ay*f.k,cell*f.k,cell*f.k);
 g.restore();
}
function hitTest(u,px,py,x,y,h,now,m){
 if(u.sandDive||u.hp<=0)return false;
 const f=layout(u,now,h,m);
 return Math.abs(px-x-f.x)<=h*f.p.span&&py>=y+f.y-h&&py<=y+f.y;
}
root.RemnantCoastMotion={pack,pose,cue,travel,draw,hitTest};
})(globalThis);
