(function(root){
'use strict';
// Atlas-local joint transforms. Both rendering and pointer tests use the
// same parts, in painter order, without updating any combat state.
const sheets={},views=new Map(),packs=new Map();
function register(id,pack){
 packs.set(id,pack);
 for(const [name,view] of Object.entries(pack.views)){
  const sheet=view.sheet;
  sheets[sheet]=view.atlas;
  views.set(sheet,{pack,view,rear:name==='rear'});
 }
}
function identity(unit){
 const pack=packs.get(unit.companionId||unit.classId?.toLowerCase());
 if(!pack)return null;
 return {sheet:pack.views[unit.fxRear?'rear':'front'].sheet,index:0,frames:1};
}
function joint([a,b,x,y],u,v,angle){
 const c=Math.cos(angle),s=Math.sin(angle),A=a*c-b*s,B=a*s+b*c;
 return [A,B,x+u*(a-A)-v*(b-B),y+u*(b-B)+v*(a-A)];
}
function bone([x,y,u,v],X,Y,U,V){
 const len=Math.hypot(U-X,V-Y),k=len/Math.hypot(u-x,v-y);
 const a=Math.atan2(V-Y,U-X)-Math.atan2((v-y)*k,u-x),c=Math.cos(a),s=Math.sin(a);
 return [c,s,X-c*x+s*y*k,Y-s*x-c*y*k,k];
}
const clamp=t=>Math.max(0,Math.min(t,1));
function ease(q){const t=clamp(q);return t*t*(3-2*t);}
// One cycle is measured in metres. Match ground velocity on both sides
// of toe-off and contact, even when the simulation is running at 2x.
function stride(phase,index,gait,span,stance=.43){
 const t=(phase+index*.5)%1,q=clamp((t-stance)/(1-stance));
 const arc=Math.sin(q*Math.PI)**2*gait;
 const x=t<stance?stance/2-t:stance*(ease(q)-.5)-(1-stance)*q*(1-q)*(1-2*q);
 return {travel:x*span*gait,arc,q};
}
function castTiming(c,now){
 const t=now-c.start,d=c.duration,r=c.release??d*.3,h=c.flight??d*.5;
 const ramp=(a,b)=>ease((t-a)/Math.max(1,b-a));
 const release=Math.min(.66*d,Math.max(.18*d,r));
 const peak=Math.min(.75*d,release+.13*h);
 const hold=Math.max(peak,Math.min(.77*d,release+.5*h));
 return {
  load:ramp(0,.78*release)*(1-ramp(.78*release,peak)),
  strike:ramp(.58*release,peak)*(1-ramp(hold,d)),
  arc:Math.sin(Math.PI*ramp(release,d)),
  follow:ramp(.85*release,hold)*(1-ramp(hold,d))
 };
}
function pose(f,unit,now){
 const {pack,view,rear}=views.get(f.def.sheet);
 const {m}=f;
 const still=m.still||!!unit.statuses?.freeze;
 const gait=!still&&['walk','idle'].includes(m.state)?m.gait||0:0;
 const cycle=pack.cycle;
 const phase=(unit.fxStride??unit.walk??0)*2.2/cycle;
 const cast=!still&&['windup','attack','recover'].includes(m.state)?unit.fxCast:null;
 const dodge=m.state==='dodge',hit=m.state==='hit';
 const t=hit?(now-unit.hit)/240:dodge?(now-unit.fxDodge)/280:0;
 const recoil=still?0:ease(t/.24)*(1-ease((t-.24)/.76));
 m.offset=m.lean=0;m.lift=-(unit.fxLeapHeight||0);
 f.pivot=view.pivot;f.parts=[];
 pack.pose(f,{unit,view,rear,now:still?0:now,still,phase,cycle,gait,hit:hit?recoil:0,dodge:dodge?recoil:0,
  stunned:!still&&m.state==='frozen',action:cast?pack.actions[cast.skillId]:null,
  timing:cast?castTiming(cast,now):null});
}
root.RemnantCompanionMotion={register,identity,sheets,views,packs,pose,joint,bone,ease,stride};
})(globalThis);
