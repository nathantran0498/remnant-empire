(function(root){
'use strict';
// Fighter's own action vocabulary; neither its poses nor its skill mapping affect other classes.
const row=n=>Array.from({length:6},(_,i)=>n*6+i),action=(n,{impact=[3],recovery=[4,5]}={})=>({frames:row(n),windup:[n*6,n*6+1,n*6+2],strike:impact.map(i=>n*6+i),recover:recovery.map(i=>n*6+i)});
const clips={idle:{frames:row(0)},walk:{frames:row(1)},slash:action(2),overhead:action(3,{impact:[3,4],recovery:[5]}),sweep:action(4),heal:action(5),guard:action(6),charge:action(7),hit:{frames:row(8)},stun:{frames:row(9)},riposte:{frames:[38,39,14,15,16,17],windup:[38,39,14],strike:[15],recover:[16,17]}};
const skills={attack:'slash','fighter-strike':'overhead','fighter-wind':'heal','fighter-golden':'guard','fighter-strength':'charge','fighter-bleed':'slash','fighter-sweep':'sweep','fighter-rally':'charge','fighter-endurance':'guard','fighter-break':'overhead','fighter-counter':'guard','fighter-quake':'overhead','fighter-dusk':'slash','fighter-iron-aegis':'guard','fighter-combination':'slash','fighter-combo':'slash','fighter-blood-pact':'charge','fighter-thunderbreak':'overhead','fighter-bloodstorm':'sweep','fighter-armybreaker':'overhead','fighter-adamant':'guard','fighter-ascendance':'charge'};
const pack={classId:'Fighter',genders:{male:root.RemnantFighterMaleMotion,female:root.RemnantFighterFemaleMotion},clips,skills,styles:{heal:'heal',armor:'guard',shield:'guard',counter:'guard',bloodshield:'charge',warcry:'charge',quake:'overhead',heavy:'overhead',rend:'slash',breaker:'overhead',cleave:'sweep'},effects:{armorWard:'guard',endurance:'guard',counter:'guard',ironAegis:'guard',bloodPact:'charge',battleRage:'charge',ascendance:'charge'},hitMs:280};
// Sample authored keys on the same windup, flight and recovery clock as VFX.
// Values are clip-local indices. Short transitions keep fast blade arcs legible.
const banks=Object.keys(clips).slice(0,10),tau=2*Math.PI;
const clamp=t=>Math.max(0,Math.min(1,t));
const smooth=t=>{t=clamp(t);return t*t*(3-2*t);};
const tracks={
 slash:   [[0,0],[.50,1],[1,2],[1.38,3],[1.92,4],[2.74,5],[3,0]],
 overhead:[[0,0],[.43,1],[.91,2],[1.17,2],[1.64,3],[2,4],[2.28,4],[2.9,5],[3,0]],
 sweep:   [[0,0],[.76,1],[1.27,2],[1.71,3],[2.08,4],[2.87,5],[3,0]],
 riposte: [[0,0],[.62,1],[1,2],[1.26,3],[1.78,4],[2.8,5],[3,0]],
 guard:   [[0,0],[.5,1],[.94,2],[1.42,3],[1.96,4],[2.36,4],[2.9,5],[3,0]],
 channel: [[0,0],[.55,1],[1.05,2],[1.69,3],[2.13,3],[2.54,4],[2.88,5],[3,0]],
 hit:     [[0,0],[.12,1],[.28,2],[.61,3],[.76,4],[1,5]],
 down:    [[0,0],[.13,1],[.25,2],[.52,3],[.74,4],[1,4]]
};
function samplePose(def,u,now,name,cast,still,offset){
 const {model,view,gender}=def,r=model.rhythm,images=model.views[view].clips;
 const time=now+offset,phase=time*tau/r.breath,breathe=still?0:Math.sin(phase);
 const p={gait:0,phase:0,step:0,hip:0,bend:.85*breathe,rise:-2*breathe,
  reach:.75*breathe,raise:breathe,twist:0,trail:still?0:r.cloth*1.8*Math.sin(phase-.73),nod:-.75*breathe};
 let a=0,b=0,mix=0,fall=null,strideStrip=null;
 function key(track,t,sequence,width=1){
  let i=1;
  while(i<track.length-1&&t>track[i][0])i++;
  const [start,f]=track[i-1],[end,next]=track[i];
  a=sequence[f];b=sequence[next];
  mix=smooth(((t-start)/(end-start)-1+width)/width);
 }
 function cycle(seq,t){
  const q=(t-Math.floor(t))*seq.length,i=Math.floor(q);
  a=seq[i];b=seq[(i+1)%seq.length];mix=smooth(q-i);
 }
 if(name==='down'){
  const t=still||!Number.isFinite(u.hit)?1:clamp((now-u.hit)/r.fall);
  key(tracks.down,t,clips.hit.frames);
  // Knees buckle before the hip rolls back. Project the final silhouette onto the floor.
  const knees=smooth((t-.18)/.35),roll=smooth((t-.4)/.47),settle=Math.sin(Math.PI*clamp((t-.86)/.14));
  fall={angle:-.12*knees-1.36*roll+.046*settle,shift:34*roll,drop:1.5*roll-2*settle,
   depth:1-.21*knees-.27*roll,opacity:1-.44*smooth((t-.68)/.32)};
  Object.assign(p,{rise:6*knees,bend:-6*knees,trail:-4*roll,nod:3*knees,raise:-3*knees,reach:0});
 }else if(name==='stun'){
  const t=still?2:(time/model.stunMs)%6;
  cycle(clips.stun.frames,t/6);
  Object.assign(p,{bend:4*Math.sin(t*tau/6),rise:2-2*Math.cos(t*tau/6),nod:2.5*Math.sin(t*tau/6-.53),raise:-2});
 }else if(name==='hit'){
  const t=clamp((now-u.hit)/pack.hitMs),shock=smooth(t/.22)*(1-smooth((t-.22)/.78));
  key(tracks.hit,t,clips.hit.frames);
  p.bend-=9*shock;p.hip-=3*shock;p.nod-=3*shock;p.twist+=4*shock;p.trail+=4*shock;
  if(t>.92){b=0;mix=smooth((t-.92)/.08);a=clips.hit.frames[5];}
 }else if(name==='walk'){
  const moving=!!u.walk,stop=moving?0:smooth((now-u.fxMoveStop)/140);
  const gait=moving?(Number.isFinite(u.fxMoveStart)?smooth((now-u.fxMoveStart)/110):1):(u.fxMoveStopGait??1)*(1-stop);
  const stride=(u.fxStride??u.walk)*model.pace+.08*stop,theta=tau*stride;
  cycle(clips.walk.frames,stride);
  if(model.run&&view==='front'){
   const sub=Math.floor((stride-Math.floor(stride))*24);
   strideStrip=sub%4;a=6+Math.floor(sub/4);b=a;mix=0;
  }else mix=smooth((mix-.33)/.34);
  if(gait<.92){a=mix<.5?a:b;b=0;mix=1-smooth(gait/.92);}
  p.gait=gait;p.phase=theta;p.step=gait*Math.sin(theta);
  p.hip=1.8*p.step;p.bend+=gait*(4+1.4*Math.sin(theta-.55));
  p.rise+=gait*(2*Math.cos(2*theta)-1)*r.step;p.twist=4*p.step*r.turn;
  p.raise+=1.7*gait*Math.cos(theta);p.reach-=2.4*p.step;
  p.trail+=r.cloth*gait*(-4+2.7*Math.sin(theta-.9));p.nod+=gait*Math.sin(2*theta-.5);
 }else if(cast){
  const age=now-cast.start,release=cast.release??cast.duration*.3,flight=cast.flight??cast.duration*.45;
  const t=age<release?age/release:age<release+flight?1+(age-release)/flight:2+clamp((age-release-flight)/Math.max(1,cast.duration-release-flight));
  const id=cast.skillId,heavy=name==='overhead',wide=name==='sweep',brace=name==='guard',channel=name==='heal'||name==='charge';
  const power=({'fighter-quake':1.32,'fighter-thunderbreak':1.21,'fighter-armybreaker':1.28,'fighter-bloodstorm':1.24,'fighter-combo':.84,'fighter-dusk':1.15})[id]||1;
  const load=smooth(t)*(1-smooth((t-1)/.55)),drive=smooth((t-.94)/(heavy?.85:.61))*(1-smooth((t-2)/.98));
  const turn=Math.sin(Math.PI*clamp((t-.54)/1.95)),force=power*r.drive;
  key(tracks[name]||tracks.channel,t,clips[name].frames,channel||brace?1:.7);
  if(channel){
   const lift=smooth((t-.35)/1.22)*(1-smooth((t-2)/.97)),heal=name==='heal';
   p.rise+=4*load-4*lift;p.bend+=2*load+(heal?3:-4)*lift;p.raise+=7*lift;
   p.reach+=(heal?6:2)*lift;p.twist+=4*r.turn*lift;p.nod-=2.4*lift;
  }else if(brace){
   p.rise+=3*(load+drive);p.bend+=4*drive;p.hip-=2*load;p.raise+=4*load;
   p.reach+=5*drive;p.twist-=3*drive;p.nod+=2*drive;
  }else{
   p.hip+=force*(4*drive-2*load);p.bend+=force*((wide?5:7)*drive-4*load);
   p.reach+=force*(7*drive-4*load);p.raise+=(heavy?7:3)*load-(heavy?5:2)*drive;
   p.twist+=r.turn*(wide?10:5)*(load-drive);p.rise+=heavy?5*drive-2*load:2*turn;
   p.nod+=2*load-2*drive;
  }
  p.trail-=r.cloth*(5*turn+2*drive);
 }else if(!still&&name==='idle'){
  // The first two resting keys preserve the stance; the chest carries the breath.
  a=0;b=1;mix=.5-.5*Math.cos(phase);
 }
 const sheet=i=>images[banks[Math.floor(i/6)]].sheet;
 const blend=a!==b&&mix>0?{sheet:sheet(b),frame:b%6,mix}:{mix:0};
 return {classId:'Fighter',gender,view,name,pose:a,frame:a%6,frames:6,sheet:sheet(a),blend,fall,strideStrip,body:still?null:p};
}
// Build a complete stride from the forward-leaning torso and the two intact
// articulated legs. Cache 24 poses in four strips so picking shares the art.
const strides=new WeakMap();
function strideImage(source,model,n){
 const rig=model.run;
 const legs=globalThis.RemnantTextures.get('actor-texture-fighter-'+model.gender+'-front-hit');
 const torso=globalThis.RemnantTextures.get('actor-texture-fighter-'+model.gender+'-front-walk');
 if(!legs?.naturalWidth||!torso?.naturalWidth)return source;
 if(strides.has(source))return strides.get(source)[n];
 const strips=Array.from({length:4},(_,group)=>{
  const sheet=root.document.createElement('canvas');
  sheet.width=960;sheet.height=160;
  const g=sheet.getContext('2d');
  function part(points,ax,ay,bx,by,x,y,u,v){
   const len=Math.hypot(u-x,v-y)/Math.hypot(bx-ax,by-ay);
   g.save();g.translate(x,y);g.rotate(Math.atan2(v-y,u-x));g.scale(len,1);g.rotate(-Math.atan2(by-ay,bx-ax));g.translate(-ax,-ay);
   g.beginPath();for(let j=0;j<points.length;j+=2)g.lineTo(points[j],points[j+1]);g.closePath();g.clip();
   g.drawImage(legs,0,0);g.restore();
  }
  for(let i=0;i<6;i++){
   g.save();g.translate(160*i,0);
   const phase=(i*4+group)*Math.PI/12,bob=-3*Math.cos(2*phase);
   for(const far of [true,false]){
    const q=phase+(far?Math.PI:0),swing=Math.max(0,Math.cos(q));
    const hip=rig.hip+(far?10:0),ankle=rig.hip+28*Math.sin(q)+(far?4:-2),sole=147-17*swing*swing;
    const knee=hip+6+10*Math.sin(q)+12*swing,ky=110+bob*.6-10*swing;
    const [shin,lower,thigh,upper]=far?rig.far:rig.near;
    part(shin,...lower,knee,ky,ankle,sole);
    part(thigh,...upper,hip,87+bob,knee,ky);
   }
   g.translate(0,bob+rig.shift);
   g.beginPath();
   for(let j=0;j<rig.torso.length;j+=2)g.lineTo(rig.torso[j],rig.torso[j+1]);
   g.closePath();g.save();g.clip();g.drawImage(torso,0,0);g.restore();
   // The blade is foreground geometry, independent of which knee is raised.
   g.translate(...rig.grip);g.rotate(.16*Math.sin(phase-.5));
   g.beginPath();g.moveTo(-2,1);g.lineTo(3,-1);g.lineTo(38,43);g.closePath();
   const steel=g.createLinearGradient(-2,1,2,-2);steel.addColorStop(0,'#716765');steel.addColorStop(.6,'#eee2d9');steel.addColorStop(1,'#90868a');g.fillStyle=steel;g.fill();g.strokeStyle='#ede2d4';g.lineWidth=.75;g.stroke();
   g.restore();
  }
  return sheet;
 });
 strides.set(source,strips);return strips[n];
};
pack.strideImage=strideImage;
pack.samplePose=samplePose;
root.RemnantFighterMotion=pack;root.RemnantClassMotion.register('Fighter',pack);
})(globalThis);
