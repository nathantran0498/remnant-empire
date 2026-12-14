(function(root){
'use strict';
// Rogue's independently painted gender/view/action strips. These are presentation-only mappings.
const row=n=>Array.from({length:6},(_,i)=>n*6+i),action=(n,{windup=[0,1,2],impact=[3],recovery=[4,5]}={})=>({frames:row(n),windup:windup.map(i=>n*6+i),strike:impact.map(i=>n*6+i),recover:recovery.map(i=>n*6+i)});
const bankNames=['idle','walk','slash','thrust','throw','smoke','dash','enchant','flurry','fan','hit','stun'];
const clips={idle:{frames:row(0)},walk:{frames:row(1)},slash:action(2),thrust:action(3),throw:action(4),smoke:action(5),dash:action(6),enchant:action(7),flurry:action(8,{windup:[0,1],impact:[2,3],recovery:[4,5]}),fan:action(9),hit:{frames:row(10)},stun:{frames:row(11)},riposte:{frames:[37,38,14,15,16,17],windup:[37,38,14],strike:[15],recover:[16,17]}};
const skills={attack:'slash','rogue-dagger':'throw','rogue-evasion':'dash','rogue-finisher':'throw','rogue-keen':'enchant','rogue-step':'dash','rogue-backstab':'thrust','rogue-enchant':'enchant','rogue-assassinate':'thrust','rogue-trial':'enchant','rogue-mirage':'enchant','rogue-storm':'fan','rogue-opportunist':'thrust','rogue-smoke':'smoke','rogue-celestial-step':'dash','rogue-poison-twin':'flurry','rogue-void-step':'enchant','rogue-blade-fan':'fan','rogue-heartbreak':'thrust','rogue-reprisal':'throw','rogue-reprisal-hit':'throw','rogue-death-seal':'enchant'};
const pack={classId:'Rogue',genders:{male:root.RemnantRogueMaleMotion,female:root.RemnantRogueFemaleMotion},bankNames,clips,skills,defaultClip:'slash',received:{heal:'enchant',shield:'enchant'},moves:{'rogue-void-step':'dash'},reactions:{'rogue-reprisal-hit':'throw'},styles:{stab:'thrust',heavy:'thrust',cleave:'slash',dagger:'throw',daggerstorm:'fan',smoke:'smoke',step:'dash',evade:'dash',assassinate:'thrust',enchant:'enchant',mirage:'enchant',curse:'enchant',heal:'enchant',energy:'enchant',blessing:'enchant',shield:'enchant',armor:'enchant'},effects:{evasionBuff:'dash',nextMove:'dash',enchant:'enchant',mirage:'enchant',executionStep:'enchant',celestialStep:'enchant'},hitMs:260};
// Key times on the VFX clock: windup 0–1, travel 1–2, recovery 2–3.
pack.times={
 slash:[0,.53,.96,1.3,1.76,2.86,3],thrust:[0,.48,.96,1.6,2.11,2.89,3],
 throw:[0,.32,.68,1,1.65,2.78,3],smoke:[0,.32,.67,1,1.81,2.85,3],
 dash:[0,.42,.86,1.46,2.19,2.87,3],enchant:[0,.54,.96,1.48,2.16,2.85,3],
 flurry:[0,.66,1.24,1.55,1.98,2.87,3],fan:[0,.42,.76,1,1.73,2.89,3],
 riposte:[0,.41,.81,1.09,1.7,2.82,3],hit:[0,.1,.24,.46,.7,.95,1],down:[0,.11,.24,.44,.69,1]
};
const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
pack.transits={'rogue-assassinate':'dash'};
pack.samplePose=root.RemnantClassMotion.articulatedPose;
pack.strideImage=root.RemnantClassMotion.strideImage;
pack.adjustPose=(p,name,phase,r)=>{
 if(name==='idle'){
  p.bend+=1.4*Math.sin(phase-.52);p.hip+=1.15*Math.sin(phase-.9);
  p.twist+=2*Math.sin(phase+.3);p.rise+=1.5;
 }else if(name==='walk'){
  const lean=Math.min(1,Math.abs(p.trail)/4);p.bend+=3.2*lean;p.twist*=1.45;p.reach*=1.46;p.trail-=2*r.cloth*lean;
 }else if(name==='hit'){p.bend*=1.32;p.nod*=1.22;}
 else if(name==='stun'){p.bend*=1.4;p.nod*=1.25;p.rise+=1.6;}
};
pack.castPose=({p,r,cast,name,t,keys,u})=>{
 const id=cast.skillId;
 // The movement path, including short dashes, determines the takeoff and landing.
 if(cast.moveClip)t=3*Math.min(1,Math.max(0,((u.fxStride??cast.moveStride)-cast.moveStride)/cast.moveDistance));
 const pulse=(start,peak,end)=>ease((t-start)/(peak-start))*(1-ease((t-peak)/(end-peak)));
 const load=pulse(0,.83,1.32),drive=pulse(.91,1.63,2.96),flick=pulse(.56,1.02,2.43);
 const power=r.weight*({'rogue-heartbreak':1.21,'rogue-assassinate':1.15,'rogue-finisher':1.17,'rogue-opportunist':1.1,'rogue-reprisal-hit':.84}[id]||1);
 keys(t,name==='enchant'||name==='smoke'?.94:.61);
 if(name==='dash'){
  const leap=pulse(.68,1.44,2.21),land=pulse(1.65,2.2,3);
  p.bend+=6*leap+3*load;p.hip+=4*leap-2*load;p.rise+=5*load-4*leap+5*land;
  p.reach+=5*leap;p.raise-=3*land;p.nod+=2*land;p.trail-=8*leap*r.cloth;
 }else if(name==='throw'||name==='smoke'||name==='fan'){
  const spread=name==='fan',duck=name==='smoke'?pulse(1.13,1.8,2.85):0;
  p.bend+=power*(6*flick-3*load);p.hip+=3*flick-2*load;
  p.twist+=(spread?10:5)*(flick-load);p.raise+=5*load-3*duck;
  p.reach+=(spread?3:8)*flick-4*load;p.rise+=5*duck-2*flick;
 }else if(name==='enchant'){
  const open=pulse(.87,1.64,2.95);
  p.bend+=2*load-3*open;p.rise+=3*load-4*open;p.twist+=7*open-3*load;
  p.raise+=6*open;p.nod-=2*open;p.reach+=(id==='rogue-death-seal'?6:2)*open;
 }else if(name==='flurry'){
  const first=pulse(.77,1.25,1.6),second=pulse(1.48,1.97,2.9);
  p.twist+=9*(first-second);p.reach+=7*(first+second);p.raise+=4*first-5*second;
  p.bend+=5*first+7*second;p.hip+=3*drive;p.rise+=4*second-2*first;
 }else{
  const stab=name==='thrust',force=power*drive;
  p.bend+=7*force-4*load;p.hip+=5*force-2*load;p.reach+=(stab?9:5)*force-4*load;
  p.twist+=(stab?4:9)*(load-force);p.raise+=3*load-2*force;p.rise+=4*load+2*force;
 }
 p.trail-=r.cloth*(3*load+4*drive);p.nod+=load-drive;
};
root.RemnantRogueMotion=pack;root.RemnantClassMotion.register('Rogue',pack);
})(globalThis);
