(function(root){
'use strict';
// Ranger body animation is isolated by gender/view/action, including the two bow releases.
const row=n=>Array.from({length:6},(_,i)=>n*6+i),action=(n,shoot=false)=>({frames:row(n),windup:(shoot?[0,1,2,3]:[0,1,2]).map(i=>n*6+i),strike:(shoot?[4]:[3]).map(i=>n*6+i),recover:(shoot?[5]:[4,5]).map(i=>n*6+i)});
const bankNames=['idle','walk','shoot','power','rain','trap','smoke','retreat','focus','twin','hit','stun'];
const clips={idle:{frames:row(0)},walk:{frames:row(1)},shoot:action(2,true),power:action(3,true),rain:action(4,true),trap:action(5),smoke:action(6),retreat:action(7),focus:action(8),twin:{frames:row(9),windup:[54,55],strike:[56,57,58],recover:[59],burst:{windup:[54,55],steps:[[56,57],[58,59]],recover:[59]}},hit:{frames:row(10)},stun:{frames:row(11)},riposte:action(2,true)};
const skills={attack:'shoot','ranger-shot':'shoot','ranger-snare':'trap','ranger-retreat':'focus','ranger-focus':'focus','ranger-pierce':'power','ranger-thorns':'trap','ranger-hawkeye':'focus','ranger-rain':'rain','ranger-survival':'focus','ranger-volley':'power','ranger-tempest':'power','ranger-twin':'twin','ranger-starpursuit':'focus','ranger-venomtrap':'trap','ranger-bloodspirit':'focus','ranger-smokecloud':'smoke','ranger-ragearrow':'power','ranger-soulbreak':'focus','ranger-remnantbow':'focus','ranger-sovereign':'power'};
const pack={classId:'Ranger',genders:{male:root.RemnantRangerMaleMotion,female:root.RemnantRangerFemaleMotion},bankNames,clips,skills,defaultClip:'shoot',received:{heal:'focus',shield:'focus'},moves:{'ranger-retreat':'retreat'},reverseMoves:['ranger-retreat'],bursts:{'ranger-twin':2},styles:{arrow:'shoot',piercing:'power',precision:'focus',snare:'trap',thorns:'trap',explosiveArrow:'power',arrowrain:'rain',smoke:'smoke',evade:'retreat',step:'retreat',enchant:'focus',blessing:'focus',heal:'focus',energy:'focus',shield:'focus',armor:'focus'},effects:{precision:'focus',starPursuit:'focus',trapHaste:'focus',rangerFury:'focus',soulbreakCharge:'focus',remnantCharge:'focus',borrowedStats:'focus'},hitMs:280};
// Normalized keys: draw, release at 1, impact at 2, back to rest at 3.
// Twin uses two separate travel intervals and ends at 4.
const shot=[0,.31,.75,1,1.53,2.77,3];
pack.times={
 shoot:shot,riposte:shot,power:[0,.28,.66,.92,1.09,2.78,3],
 rain:[0,.35,.79,1,1.74,2.76,3],twin:[0,.78,1,1.79,2,3.61,4],
 trap:[0,.39,.8,1.12,2.12,2.85,3],smoke:[0,.29,.74,1.07,1.88,2.8,3],
 retreat:[0,.43,.99,1.51,2.23,2.89,3],focus:[0,.48,.88,1.52,2.22,2.83,3],
 hit:[0,.1,.25,.48,.72,.95,1],down:[0,.12,.25,.48,.71,1]
};
pack.samplePose=root.RemnantClassMotion.articulatedPose;
pack.strideImage=root.RemnantClassMotion.strideImage;
const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
pack.adjustPose=(p,name,phase,r)=>{
 if(name==='idle'){
  p.hip+=.9*Math.sin(phase-.7);p.nod+=.75*Math.cos(phase);
  p.twist+=1.7*Math.sin(phase-.38);p.raise+=.8*Math.cos(phase-.35);
 }else if(name==='walk'){
  p.twist*=.71;p.reach*=.8;p.raise*=.82;p.trail*=1.24;
 }else if(name==='hit'){p.twist-=3*p.hip;p.trail*=r.cloth;}
 else if(name==='stun'){p.bend*=1.25;p.raise-=2;p.nod*=1.32;}
};
pack.castPose=({p,r,cast,name,age,t,keys,u})=>{
 const id=cast.skillId;
 if(name==='twin'){
  const release=cast.release??cast.duration*.3;
  const span=(cast.flight??cast.duration*.45)*(cast.burstCount===2?2:1);
  if(age>=release)t=age<release+span?1+2*(age-release)/span:
   3+Math.min(1,(age-release-span)/Math.max(1,cast.duration-release-span));
 }else if(name==='retreat'&&cast.moveClip){
  t=3*Math.min(1,Math.max(0,((u.fxStride??cast.moveStride)-cast.moveStride)/cast.moveDistance));
 }
 keys(t,name==='trap'||name==='focus'?.93:.63);
 const pulse=(a,b,c)=>ease((t-a)/(b-a))*(1-ease((t-b)/(c-b)));
 const load=pulse(0,.78,1.37),extend=pulse(.68,1.38,2.94);
 if(name==='retreat'){
  const hop=pulse(.38,1.36,2.24),land=pulse(1.76,2.22,3);
  p.hip-=4*hop;p.bend+=3*load-4*hop+4*land;p.rise+=4*load-5*hop+5*land;
  p.nod+=2*land;p.reach+=4*hop;p.raise+=3*hop-3*land;p.trail+=7*hop*r.cloth;
 }else if(name==='trap'){
  const set=pulse(.3,1.08,2.43),press=pulse(.87,1.22,1.84);
  p.hip-=3*set;p.rise+=5*set;p.bend+=5*set;p.reach+=4*press;
  p.nod+=3*set;p.raise-=4*press;p.trail-=4*load*r.cloth;
 }else if(name==='smoke'){
  const toss=pulse(.68,1.12,2.09);
  p.hip+=3*toss;p.bend+=6*toss-3*load;p.reach+=8*toss-3*load;
  p.twist+=5*(toss-load);p.raise+=5*load-3*toss;p.rise+=3*extend;
 }else if(name==='focus'){
  const light=pulse(.72,1.61,2.98);
  p.bend+=2*load-2*light;p.raise+=(id==='ranger-hawkeye'?7:4)*light;
  p.reach+=4*light;p.twist+=4*light;p.nod-=2.5*light;p.rise-=3*light;
 }else{
  const high=name==='rain',twin=name==='twin';
  const weight=r.draw*({'ranger-sovereign':1.32,'ranger-ragearrow':1.21,'ranger-pierce':1.16,'ranger-tempest':1.14,attack:.82}[id]||1);
  const draw=pulse(.06,.84,1.1)+(twin?pulse(1.25,1.86,2.1):0);
  const recoil=pulse(.94,1.14,1.5)+(twin?pulse(1.94,2.14,2.6):0);
  const hold=ease(t/.78)*(1-ease((t-(twin?2:1))/1.77));
  p.hip-=weight*(2*draw+recoil);p.bend-=weight*(3*draw+4*recoil);
  p.twist+=weight*(6*draw-3*recoil);p.reach+=3*hold+2*recoil;
  p.raise+=(high?6:2)*hold+2*draw;p.nod-=high?3*hold:1.5*draw;
  p.rise+=2*draw-2*recoil;p.trail-=r.cloth*(3*draw+4*recoil);
 }
};
root.RemnantRangerMotion=pack;root.RemnantClassMotion.register('Ranger',pack);
})(globalThis);
