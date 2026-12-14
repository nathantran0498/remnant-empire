(function(root){
'use strict';
// Staff and free-hand casting are authored separately for each gender and view.
const row=n=>Array.from({length:6},(_,i)=>n*6+i),action=(n,{windup=[0,1,2],impact=[3],recovery=[4,5]}={})=>({frames:row(n),windup:windup.map(i=>n*6+i),strike:impact.map(i=>n*6+i),recover:recovery.map(i=>n*6+i)});
const bankNames=['idle','walk','bolt','fire','frost','storm','ritual','ward','gale','blink','hit','stun'];
const clips={idle:{frames:row(0)},walk:{frames:row(1)},bolt:action(2),fire:action(3),frost:action(4),storm:action(5),ritual:action(6),ward:action(7),gale:action(8,{impact:[3,4],recovery:[5]}),blink:action(9),hit:{frames:row(10)},stun:{frames:row(11)},riposte:action(2),volley:{...action(4,{windup:[0,1],impact:[2,3,4],recovery:[5]}),burst:{windup:[24,25],steps:[[26,27],[26,27],[26,27],[28,29]],recover:[29]}}};
const skills={attack:'bolt','wizard-fire':'fire','wizard-shield':'ward','wizard-inner-fire':'ritual','wizard-frost':'frost','wizard-meteor':'ritual','wizard-shock':'storm','wizard-poison-pool':'frost','wizard-fireball':'fire','wizard-gale':'gale','wizard-breath':'ward','wizard-mastery':'ritual','wizard-greatfire':'fire','wizard-iceprison':'frost','wizard-fortified':'ward','wizard-exorcism':'bolt','wizard-fangshards':'volley','wizard-thundernova':'storm','wizard-eternalmana':'ritual','wizard-blink':'blink','wizard-goldbind':'bolt'};
const pack={classId:'Wizard',genders:{male:root.RemnantWizardMaleMotion,female:root.RemnantWizardFemaleMotion},bankNames,clips,skills,defaultClip:'bolt',received:{heal:'ward',shield:'ward'},transits:{'wizard-blink':'blink'},bursts:{'wizard-fangshards':4},burstStepRatio:{'wizard-fangshards':.5},styles:{arcane:'bolt',fire:'fire',fireball:'fire',meteor:'ritual',ice:'frost',frost:'frost',lightning:'storm',shock:'storm',wind:'gale',shield:'ward',armor:'ward',heal:'ward',energy:'ritual',blessing:'ritual',teleport:'blink'},effects:{iceArmor:'ward',fortifiedMagic:'ward',arcaneMastery:'ritual'},hitMs:280};
// Release is at 1 on the effect clock. Shard waves each get a travel interval.
const bolt=[0,.36,.79,1,1.91,2.79,3];
clips.volley.frames=[24,25,26,27,26,27,26,27,26,28,29];
pack.times={
 bolt,riposte:bolt,fire:[0,.35,.74,1,1.87,2.85,3],
 frost:[0,.39,.8,1.08,2,2.88,3],storm:[0,.3,.68,1,1.88,2.82,3],
 ritual:[0,.39,.77,1,1.92,2.66,3],ward:[0,.44,.88,1.38,2.2,2.84,3],
 gale:[0,.3,.68,1,1.68,2.14,3],blink:[0,.44,.9,1.38,2.03,2.87,3],
 volley:[0,.38,.77,1,1.71,2,2.71,3,3.71,4,5.85,6],
 hit:[0,.12,.25,.5,.72,.95,1],down:[0,.13,.3,.49,.73,1]
};
pack.samplePose=root.RemnantClassMotion.articulatedPose;
pack.strideImage=root.RemnantClassMotion.strideImage;
const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
pack.adjustPose=(p,name,phase,r)=>{
 if(name==='idle'){
  p.twist+=1.2*Math.sin(phase-.36);p.hip+=.78*Math.sin(phase-.83);
  p.reach+=.65*Math.cos(phase);p.trail+=r.cloth*Math.sin(phase-1.24);
 }else if(name==='walk'){
  // A light staff hand and a slower, wider trailing hem.
  p.twist*=.48;p.reach*=.62;p.raise*=.55;p.trail*=1.28;
 }else if(name==='stun'){p.nod*=1.4;p.raise-=2;p.bend*=1.25;}
 else if(name==='hit'){p.twist-=2*p.hip;p.trail*=1.38;}
};
pack.castPose=({p,r,cast,name,age,t,keys})=>{
 const id=cast.skillId,volley=name==='volley';
 if(volley){
  const release=cast.release??cast.duration*.3;
  const span=(cast.flight??cast.duration*.45)*(cast.burstCount===4?4:1);
  if(age>=release)t=age<release+span?1+4*(age-release)/span:
   5+Math.min(1,(age-release-span)/Math.max(1,cast.duration-release-span));
 }
 // The transit ends on the crouch that starts the arrival cast.
 if(name==='blink')t=cast.transitClip?1.38*age/cast.duration:1.38+1.62*t/3;
 keys(t,volley||name==='fire'||name==='gale'?.63:.94);
 const pulse=(a,b,c)=>ease((t-a)/(b-a))*(1-ease((t-b)/(c-b)));
 const load=pulse(0,.74,1.25),release=pulse(.67,1.09,2.59);
 const force=r.force*({'wizard-greatfire':1.23,'wizard-thundernova':1.22,'wizard-iceprison':1.14,'wizard-goldbind':1.16,'wizard-meteor':1.15,attack:.78}[id]||1);
 if(volley){
  const hold=ease(t/.85)*(1-ease(t-5));
  let thrust=0;
  for(let i=1;i<=4;i++)thrust+=pulse(i-.29,i+.09,i+.7);
  p.reach+=5*thrust;p.bend+=2*hold+3*thrust;p.hip+=2*thrust;
  p.raise+=3*hold-2*thrust;p.twist+=4*thrust;p.trail-=r.cloth*(3*hold+2*thrust);
 }else if(name==='blink'){
  const sink=pulse(0,1.38,2.7),rise=pulse(1.38,2.29,3);
  p.rise+=6*sink-4*rise;p.bend+=5*sink-3*rise;p.raise+=6*rise-3*sink;
  p.nod+=3*sink;p.trail-=r.cloth*(6*sink+3*rise);
 }else if(name==='ward'){
  const open=pulse(.83,1.58,2.94);
  p.bend+=3*load-2*open;p.raise+=5*open;p.twist+=5*open-2*load;
  p.reach+=4*open;p.rise+=2*load-3*open;p.nod-=2*open;
 }else if(name==='storm'||name==='ritual'){
  const lift=pulse(.2,.97,2.93),strike=name==='storm'?pulse(.93,1.26,1.97):0;
  p.bend+=force*(5*strike-3*lift);p.raise+=force*(6*lift-4*strike);
  p.nod-=2.8*lift;p.rise-=4*lift-3*strike;p.twist+=4*lift;p.reach+=5*strike;
 }else{
  const low=name==='frost',sweep=name==='gale',push=force*(sweep?pulse(.64,1.51,2.96):release);
  p.hip+=3*push-1.5*load;p.bend+=5*push-3*load;p.reach+=7*push-3*load;
  p.raise+=3*load+(low?-4:2)*push;p.rise+=(low?5:2)*load-2*push;
  p.twist+=(sweep?8:4)*(push-load);p.nod+=load-push;
 }
 p.trail-=r.cloth*(2*load+3*release);
};
root.RemnantWizardMotion=pack;root.RemnantClassMotion.register('Wizard',pack);
})(globalThis);
