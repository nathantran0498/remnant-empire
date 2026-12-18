// Articulated silhouettes of the three tower bosses. Coordinates are relative
// to their 512px cells. Each layer has a stable polygon for the actor cache.
(function(root){
'use strict';
const tau=Math.PI*2,clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>clamp(x)**2*(3-2*clamp(x));
const rect=(x,y,w,h)=>[x,y,w,y,w,h,x,h];
const models={
 towerKeeper:{
  cell:2,origin:[274,477],waist:[265,248],neck:[286,105],
  front:[[226,142],[184,196],[137,177]],
  arm:[144,181,179,133,208,111,234,119,237,162,220,203,188,228,163,218],
  sleeve:[146,151,185,154,202,177,202,210,181,227,143,209,134,185],
  weapon:[0,0,242,0,242,88,214,133,169,156,157,200,144,215,117,316,114,402,0,411],
  skull:[251,0,410,0,436,106,379,94,345,98,310,125,277,126,241,142,251,95,246,52],
  flap:[226,222,299,223,323,391,275,420,239,393],
  cloth:[394,232,472,244,475,455,428,453,409,353,420,328],
  legs:[
   [[220,290],[197,368],[189,439],[141,293,246,283,244,374,212,409,157,386],[139,340,198,353,230,400,222,433,202,455,136,452],rect(130,420,230,471)],
   [[322,293],[365,363],[381,445],[292,282,385,277,412,359,398,406,328,396],[326,348,403,334,409,410,408,451,365,460],rect(337,418,423,483)]
  ]
 },
 goldHorn:{
  cell:3,origin:[263,490],waist:[260,236],neck:[244,112],
  front:[[197,149],[154,208],[137,270]],
  arm:[136,172,163,121,195,114,213,128,205,173,180,210,154,222,125,212],
  sleeve:[107,191,130,181,178,208,166,247,148,272,116,267],
  weapon:[0,281,109,267,119,246,151,248,177,233,183,247,158,268,158,277,170,310,139,332,80,426,22,507,0,507],
  skull:[150,0,379,0,336,64,304,74,277,108,234,125,201,119,157,76],
  pack:[374,0,512,0,512,272,375,260,324,221,371,215,390,165,353,117,322,90],
  flap:[227,228,278,222,326,344,315,407,290,442,275,391,236,358],
  cloth:[317,244,411,235,502,262,503,403,449,440,414,374,340,301],
  legs:[
   [[224,297],[183,370],[148,457],[150,305,234,282,252,351,208,392,164,401,134,369],[128,365,178,338,212,367,206,400,161,475,120,470],rect(106,436,181,501)],
   [[307,302],[354,369],[366,440],[280,297,381,295,419,355,373,401,324,402],[312,364,378,341,384,432,407,456,344,456],rect(332,421,415,485)]
  ]
 },
 silverHorn:{
  cell:4,origin:[250,488],waist:[260,204],neck:[253,95],
  front:[[222,132],[186,159],[151,116]],
  arm:[183,123,207,101,244,115,222,153,195,180,167,171],
  sleeve:[151,130,161,110,203,150,198,171,167,178,149,157],
  weapon:[0,70,152,69,169,108,165,135,148,178,121,241,50,253,0,213],
  skull:[184,0,424,0,426,134,335,123,296,106,268,114,226,103,208,68],
  pack:[361,201,383,203,456,218,476,431,378,440,395,368,343,344,323,273,330,240,344,217],
  flap:[237,202,282,195,312,341,238,398,244,305],
  cloth:[45,175,156,164,187,180,219,238,160,326,122,452,46,395],
  legs:[
   [[229,283],[205,348],[166,452],[156,306,241,262,248,339,204,385,172,383],[136,430,180,349,231,307,226,358,180,458,150,485],rect(127,432,193,500)],
   [[277,285],[292,351],[301,445],[274,281,317,291,314,374,264,390],[259,371,306,333,320,445,288,462],rect(273,423,347,482)]
  ]
 }
};
for(const model of Object.values(models)){
 const col=model.cell%3*512,row=model.cell>2?512:0;
 model.col=col;model.row=row;
 const poly=arr=>arr.map((v,j)=>j%2?v:v+col);
 for(const name of ['arm','sleeve','weapon','skull','flap','pack','cloth'])if(model[name])model[name]=poly(model[name]);
 model.upper=poly(rect(0,0,512,model.waist[1]+115));
 model.cuts=[model.weapon,model.arm,model.sleeve,model.skull,model.pack,model.cloth].filter(Boolean);
 model.legCuts=[model.weapon,model.pack,model.cloth].filter(Boolean);
 model.clothCuts=model.legCuts.slice(0,-1);
 for(const leg of model.legs)for(let j=3;j<6;j++)leg[j]=poly(leg[j]);
}
// Poses specify weight transfer (px), spine, upper arm, forearm, wrist and
// trailing accessory (degrees), then the distance of the leading step (px).
// Times 0..1 are anticipation, 1..2 follow the projectile, 2..3 recover.
const clips={
 blade:[
  [.76,17,9,-9,13,39,78,4,0],[1,6,3,-5,32,71,119,7,8],
  [1.64,-52,22,16,22,33,59,-6,49],[1.91,-60,28,17,14,18,39,-8,54],[2.32,-34,18,8,5,9,12,-6,41]],
 sword:[
  [.48,12,16,-7,11,25,41,4,0],[.94,25,-5,-12,42,100,134,8,17],
  [1.23,7,-9,-5,57,101,129,9,49],[1.69,-66,24,18,29,42,68,-9,76],
  [1.99,-78,41,21,13,10,21,-12,82],[2.27,-62,34,15,5,7,14,-8,76],[2.75,-5,2,-2,-4,4,9,1,0]],
 ray:[
  [.7,24,28,-13,-19,-7,31,8,0],[.98,9,15,-6,16,45,68,4,25],
  [1.25,-60,19,17,41,49,65,-7,72],[1.76,-62,22,13,36,43,61,-8,77],[2.44,-14,8,1,7,23,30,0,16]],
 gourd:[
  [.58,15,21,-9,4,16,11,8,0],[1,-3,-7,3,12,29,26,-18,16],
  [1.46,-23,3,8,19,35,38,-29,25],[1.96,-18,6,7,13,32,31,-24,26],[2.4,8,12,-5,2,11,9,7,10]],
 star:[
  [.82,13,9,-9,-8,21,32,8,0],[1.24,-33,6,12,39,-26,-36,-9,42],
  [1.75,-26,10,7,28,-18,-17,-6,37],[2.42,4,4,-1,-7,3,6,3,0]],
 rope:[
  [.63,19,14,-12,0,30,90,8,0],[.96,19,-4,-9,35,52,151,11,13],
  [1.26,-54,11,19,50,-35,50,-14,69],[1.62,-61,19,17,38,-53,17,-19,73],
  [2,-44,21,11,24,-39,-14,-11,70],[2.37,13,23,-9,-6,15,-38,8,31],[2.67,7,8,-5,-4,14,7,3,9]],
 moon:[
  [.52,4,20,6,-11,-16,-29,5,0],[1,0,-8,-7,80,26,51,-11,20],
  [1.64,-7,-10,-9,92,36,58,-17,20],[2.14,-13,0,-3,69,18,28,-15,18],[2.6,1,9,4,14,-16,-12,0,5]],
 crescent:[
  [.69,19,18,-8,-11,34,84,11,0],[1,9,-2,-7,64,32,147,3,19],
  [1.43,-42,10,14,70,-21,72,-13,55],[1.85,-46,21,16,17,-49,-31,-18,56],
  [2.23,-29,19,10,0,-25,-71,-9,46],[2.66,1,4,-1,-4,11,-18,4,0]],
 hammer:[
  [.82,14,9,-9,17,28,-8,1,0],[1,8,2,-6,28,35,-19,5,6],
  [1.61,-39,26,14,2,-23,-83,-4,42],[1.96,-48,33,16,-3,-36,-107,-6,51],[2.39,-25,17,8,0,-23,-65,-2,31]],
 smash:[
  [.46,14,25,-6,-12,-25,-25,-2,0],[.98,19,-8,-11,53,76,-16,5,17],
  [1.26,12,-10,-6,62,87,-24,4,43],[1.74,-56,44,23,-17,-45,-119,-9,75],
  [1.96,-65,75,24,-24,-84,-151,-13,82],[2.18,-61,65,20,-23,-76,-148,-11,81],
  [2.55,-28,22,7,-10,-30,-76,-6,46],[2.89,0,0,-1,3,5,-2,2,0]],
 aegis:[
  [.76,11,-5,-7,26,34,-6,4,0],[1.33,-8,11,3,4,-18,-14,0,13],
  [1.77,-15,38,11,-21,-47,-26,-7,27],[2.17,-15,36,10,-20,-45,-24,-4,26],[2.69,0,3,1,0,-9,-5,1,0]],
 command:[
  [.57,14,20,2,-20,-34,-27,1,0],[1,11,1,-8,28,51,0,1,8],
  [1.43,-8,-12,-7,81,90,-19,5,20],[1.93,-11,-11,-6,78,89,-23,7,21],
  [2.47,-9,14,4,18,22,-32,-3,10]]
};
const rest=[0,0,0,0,0,0,0,0,0];
for(const keys of Object.values(clips))keys.push([3,...rest.slice(1)]);
// Monotone cubic segments carry momentum through neighbouring poses without
// overextending joints at a planted foot or the contact of a weapon.
function sample(keys,time){
 if(!keys||time<=0||time>=3)return rest;
 const i=keys.findIndex(k=>k[0]>=time),a=keys[i-1]||rest,b=keys[i];
 const prev=keys[i-2]||rest,next=keys[i+1]||b,h=b[0]-a[0],t=(time-a[0])/h;
 const slope=(x,y)=>x*y<=0?0:2*x*y/(x+y);
 return a.map((v,j)=>{
  const delta=(b[j]-v)/h;
  const m0=a===prev?0:slope((v-prev[j])/(a[0]-prev[0]),delta);
  const m1=b===next?0:slope(delta,(next[j]-b[j])/(next[0]-b[0]));
  return v+(b[j]-v)*ease(t)+h*t*(1-t)*((1-t)*m0-t*m1);
 });
}
const rad=Math.PI/180;
// The same socket drives the airborne bottle and its intake stream.
function bottle(t){
 const lift=ease(t<1?t:(3-t)),sway=Math.sin((t-1)*Math.PI);
 return [53-sway*11,92-19*sway,-1.71,lift];
}
function nozzle(p,height){
 const [x,y,a]=bottle(1+p),k=height/494;
 const [X,Y]=rotate([421,35],[386,143],[x,y],a);
 return [(263-X)*k,(Y-490)*k/.8];
}

function rotate([x,y],[x0,y0],[x1,y1],a){
 const c=Math.cos(a),s=Math.sin(a);
 return [x1+c*(x-x0)-s*(y-y0),y1+s*(x-x0)+c*(y-y0)];
}
function pose(f,u,now,gait){
 const id=u.foeType||u.species,rig=models[id],m=f.m;
 if(!rig)return;
 const {origin,col,row,waist,front:[shoulder,elbow,hand]}=rig;
 m.facing*=-1;
 if(m.still||u.statuses?.freeze)return;
 const heavy=id==='towerKeeper',gold=id==='goldHorn',silver=id==='silverHorn';
 const cast=u.fxCast,elapsed=cast?now-cast.start:-1;
 const live=cast&&elapsed>=0&&elapsed<cast.duration&&u.hp>0&&!u.statuses?.stun;
 const key=live?(cast.skillId==='attack'?(heavy?'hammer':gold?'blade':'star'):cast.skillId?.split('-').pop()):null;
 const t=!live?0:elapsed<cast.release?elapsed/cast.release:elapsed<cast.release+cast.flight?
  1+(elapsed-cast.release)/cast.flight:2+(elapsed-cast.release-cast.flight)/Math.max(1,cast.duration-cast.release-cast.flight);
 const [,shift,dip,lean,upper,lower,grip,lag,step]=sample(clips[key],t);
 const breathe=Math.sin(now/(heavy?580:486)+rig.cell),phase=u.fxStride||0;
 const stride=Math.sin(tau*phase)*gait;
 const hit=Number.isFinite(u.hit)?clamp((now-u.hit)/280):1,flinch=live?0:Math.sin(Math.PI*Math.sqrt(hit));
 const dodge=Number.isFinite(u.fxDodge)?Math.sin(Math.PI*clamp((now-u.fxDodge)/300)):0;
 const stun=u.statuses?.stun?1:0,down=u.hp<=0?ease(hit):0;
 const sway=stun*Math.sin(now*.005);
 const dx=shift+32*flinch+46*dodge+9*sway+4*stride;
 const dy=dip+4*breathe+gait*(6+10*Math.cos(phase*tau*2))+24*dodge+13*stun+down*38;
 const angle=rad*(lean+stride*2+gait*7-flinch*14-dodge*16+stun*7+4*sway+down*11+.92*breathe);
 f.pivot=origin[0]+col;f.baseline=origin[1];f.parts=[];
 m.lift=m.offset=0;m.scaleX=m.scaleY=1;
 if(!down)m.lean=0;
 const center=[waist[0]+dx,waist[1]+dy];
 const body=p=>rotate(p,waist,center,angle);
 function part(poly,[x,y],[X,Y],a,cuts=null,scale=1){
  const c=Math.cos(a)*scale,s=Math.sin(a)*scale;
  f.parts.push({poly,row,cuts,retouch:gold&&poly===rig.pack?restoreGourd:silver&&(poly===rig.flap||poly===rig.upper||poly===rig.cloth)?eraseCord:null,pose:[c,s,X+col-c*(x+col)+s*y,Y-s*(x+col)-c*y]});
 }
 function bone(poly,p,q,to,end,cuts){
  const x=q[0]-p[0],y=q[1]-p[1],X=end[0]-to[0],Y=end[1]-to[1];
  part(poly,p,to,Math.atan2(Y,X)-Math.atan2(y,x),cuts,Math.hypot(X,Y)/Math.hypot(x,y));
 }
 const tail=Math.sin(now*.004+rig.cell)*3+Math.sin(phase*tau-.9)*gait*9+lag+flinch*11;
 const seam=silver?[181,203]:[350,267];
 const clothRoot=body(seam);
 if(heavy)clothRoot[1]-=Math.max(0,dy)*.8;
 part(rig.cloth,seam,clothRoot,angle*.55+rad*tail,rig.clothCuts);
 // Two-link leg solve. The foot travels back at floor speed in support,
 // lifts and passes the other boot during the return half of the stride.
 for(const j of [1,0]){
  const [hip,knee,ankle,thigh,shin,boot]=rig.legs[j],side=j?1:-1;
  const v=(phase+.5*j)%1,contact=v<.5,lift=contact?0:Math.sin((v-.5)*tau);
  const glide=contact?v*2-0.5:.5-ease((v-.5)*2);
  const toe=gait*lift*Math.cos((v-.5)*tau);
  const foot=[ankle[0]+(hip[0]+side*16-ankle[0]+glide*195)*gait-(j?0:step),
   ankle[1]-gait*lift*59-(j?0:Math.sin(Math.PI*clamp(step/76))*10)];
  const root=[hip[0]+dx*.72,hip[1]+dy*.78];
  const X=foot[0]-root[0],Y=foot[1]-root[1],len=Math.hypot(X,Y)||1;
  const L=Math.hypot(knee[0]-hip[0],knee[1]-hip[1]),M=Math.hypot(knee[0]-ankle[0],knee[1]-ankle[1]);
  const straight= Math.hypot(hip[0]-ankle[0],hip[1]-ankle[1]);
  const along=len*L/(L+M),bend=Math.min(66,Math.sqrt(Math.max(0,straight-len)*65));
  const K=[root[0]+along*X/len-bend*Y/len,root[1]+along*Y/len+bend*X/len];
  bone(thigh,hip,knee,root,K,rig.legCuts);
  bone(shin,knee,ankle,K,foot,rig.legCuts);
  part(boot,ankle,foot,-toe*.38,rig.legCuts);
 }
 if(rig.pack){
  const pivot=gold?[386,143]:[353,226],at=body(pivot);
  let spin=angle+rad*(lag+stride*6+breathe*2);
  if(key==='gourd'){
   const [x,y,a,w]=bottle(t);
   at[0]+=(x-at[0])*w;
   at[1]+=(y-at[1])*w-138*Math.sin(w*Math.PI);
   spin+=(a-spin)*w;
  }
  part(rig.pack,pivot,at,spin);
 }
 part(rig.upper,waist,center,angle,rig.cuts);
 part(rig.flap,waist,center,angle*.48+rad*(stride*8+tail*.53));
 part(rig.skull,rig.neck,body(rig.neck),angle*.5+rad*(breathe*1.2-flinch*11+stun*(15+sway*5)+down*13));
 const A=body(shoulder);
 const armAngle=angle*.57+rad*(upper+stride*18+breathe*1.5-flinch*9-stun*9);
 const elbowAngle=angle*.37+rad*(lower+stride*15+breathe*3-flinch*15-stun*13);
 const wristAngle=rad*(grip+(gold?6:0)+stride*7+gait*(heavy?-9:10)+breathe*2-flinch*13-stun*6);
 const B=rotate(elbow,shoulder,A,armAngle),H=rotate(hand,elbow,B,elbowAngle);
 part(rig.arm,shoulder,A,armAngle);
 part(rig.sleeve,elbow,B,elbowAngle);
 part(rig.weapon,hand,H,wristAngle);
 if(silver){
  const P=body([353,226]);
  f.cord=[H[0]+col,H[1],P[0]+col,P[1],88+breathe*6+stride*22+lag*1.35];
 }
}
// Restore the part of the vessel normally hidden behind the shoulder.
// It sits behind the arm when carried and follows the same transform in flight.
function restoreGourd(g,im,x,y){
 g.save();g.translate(-x,-y);g.globalCompositeOperation='destination-over';
 g.translate(378,166);g.rotate(.31);
 const grad=g.createRadialGradient(-21,-21,3,0,0,85);
 grad.addColorStop(0,'#b675c0');grad.addColorStop(.5,'#804389');grad.addColorStop(1,'#321337');
 g.fillStyle=grad;g.beginPath();g.ellipse(0,0,72,82,0,0,tau);g.fill();
 g.globalCompositeOperation='source-atop';
 for(const [c,w] of [['#4b203c',10],['#cf8747',6],['#ffd980',2]]){
  g.beginPath();g.ellipse(0,-32,66,15,0,0,Math.PI);g.strokeStyle=c;g.lineWidth=w;g.stroke();
 }
 g.beginPath();g.moveTo(0,-14);g.bezierCurveTo(-4,14,-69,11,-41,39);
 g.bezierCurveTo(-20,51,-25,17,-37,32);g.moveTo(0,-14);
 g.bezierCurveTo(4,14,69,11,41,39);g.bezierCurveTo(20,51,25,17,37,32);g.stroke();
 g.fillStyle='#a92150';g.beginPath();g.ellipse(0,20,13,24,0,0,tau);g.fill();g.stroke();
 g.restore();
}
// The rope across the tunic is redrawn between moving hands. Repair only
// the narrow original braid once when caching the garment layers.
function eraseCord(ctx,im,x,y){
 const points=[[165,128],[177,151],[191,185],[202,207],[218,224],[241,241],[263,250],[286,255],[304,256],[321,252],[341,242],[352,229]];
 ctx.save();ctx.translate(512-x,-y);ctx.beginPath();
 for(const [a,b] of points)ctx.lineTo(a-7,b+7);
 for(const [a,b] of points.slice().reverse())ctx.lineTo(a+7,b-7);
 ctx.closePath();ctx.clip();ctx.clearRect(140,115,220,160);
 ctx.drawImage(im,512+148,512+132,209,144,148,115,209,144);ctx.restore();
}
function drawCord(g,[x,y,X,Y,sag]){
 g.save();g.beginPath();g.moveTo(x,y);
 g.bezierCurveTo(x+(X-x)*.24,y+sag*1.65,X-(X-x)*.42,Y+sag*.93,X,Y);
 for(const [color,w] of [['#80411b',10],['#f5af32',8],['#ffe599',4]]){
  g.lineWidth=w;g.strokeStyle=color;g.stroke();
 }
 g.setLineDash([2,5]);g.lineWidth=6;g.strokeStyle='#ffe997';g.stroke();g.restore();
}
// Sample the casting hand in metres. The loop itself continues along
// its ballistic arc while the anchored end follows the wrist.
function ropeHand(p,height){
 const rig=models.silverHorn,[shoulder,elbow,hand]=rig.front;
 const [,x,y,spine,upper,lower]=sample(clips.rope,1+p);
 const A=rotate(shoulder,rig.waist,[rig.waist[0]+x,rig.waist[1]+y],spine*rad);
 const B=rotate(elbow,shoulder,A,(upper+spine*.57)*rad);
 const H=rotate(hand,elbow,B,(lower+spine*.37)*rad);
 return [(rig.origin[0]-H[0])*height/494,(H[1]-rig.origin[1])*height/494/.8];
}
root.RemnantTowerMotion={pose,clips,drawCord,nozzle,ropeHand};
})(globalThis);
