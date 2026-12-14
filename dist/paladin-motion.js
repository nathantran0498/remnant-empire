(function(root){
'use strict';
// Paladin owns its body poses and timings; painted gender/view/action files are independent.
const row=n=>Array.from({length:6},(_,i)=>n*6+i),action=(n,{impact=[3],recovery=[4,5]}={})=>({frames:row(n),windup:[n*6,n*6+1,n*6+2],strike:impact.map(i=>n*6+i),recover:recovery.map(i=>n*6+i)});
const bankNames=['idle','walk','hammer','bash','prayer','guard','invoke','leap','hit','stun'];
const clips={idle:{frames:row(0)},walk:{frames:row(1)},hammer:action(2),slam:action(2,{impact:[3,4],recovery:[5]}),bash:action(3),prayer:action(4),guard:action(5),invoke:action(6),leap:{frames:row(7),windup:[42,43],strike:[44,45],recover:[46,47]},landing:{frames:[45,46,47],windup:[45],strike:[45,46],recover:[47]},hit:{frames:row(8)},stun:{frames:row(9)},riposte:{frames:[32,33,20,21,22,23],windup:[32,33,20],strike:[21],recover:[22,23]}};
const skills={attack:'hammer','paladin-smite':'hammer','paladin-shield':'guard','paladin-bash':'bash','paladin-blessing':'prayer','paladin-judgment':'invoke','paladin-leap':'leap','paladin-resilience':'guard','paladin-verdict':'hammer','paladin-divine-blessing':'prayer','paladin-amplify':'prayer','paladin-radiance':'invoke','paladin-heavenhammer':'slam','paladin-protection-seal':'guard','paladin-sanctuary':'invoke','paladin-edict':'hammer','paladin-purelight':'prayer','paladin-sunlight':'invoke','paladin-divine-sentence':'slam','paladin-celestial-dome':'guard','paladin-dragonquake':'slam','paladin-aftershock-hit':'slam'};
const pack={classId:'Paladin',genders:{male:root.RemnantPaladinMaleMotion,female:root.RemnantPaladinFemaleMotion},bankNames,clips,skills,defaultClip:'hammer',received:{heal:'prayer',shield:'guard'},styles:{hammer:'hammer',heavy:'hammer',bash:'bash',verdict:'hammer',quake:'slam',radiance:'invoke',holybeam:'invoke',blessing:'prayer',heal:'prayer',energy:'prayer',shield:'guard',armor:'guard',counter:'guard'},effects:{divineBlessing:'prayer',damageWard:'guard',guardianSeal:'guard',pureLight:'prayer',sunlightWard:'guard',celestialDome:'guard'},hitMs:300};
const clamp=t=>Math.min(1,Math.max(0,t)),ease=t=>{t=clamp(t);return t*t*(3-2*t);};
// 0 preparation, 1 release, 2 impact, 3 rest. Leap and landing share
// the same contact key across the transit / cast boundary.
const times={
 hammer:[0,.46,.94,1.62,2,2.87,3],slam:[0,.54,.97,1.78,2,2.94,3],
 bash:[0,.6,.95,1.39,2.23,2.84,3],riposte:[0,.43,.95,1.26,2,2.85,3],
 prayer:[0,.52,1,1.54,2.28,2.85,3],invoke:[0,.55,1,1.87,2.38,2.83,3],
 guard:[0,.43,.93,1.44,2.24,2.9,3],leap:[0,.82,1.47,2.85],landing:[0,.54,2.84,3],
 hit:[0,.12,.24,.48,.69,.95,1],down:[0,.12,.28,.51,.74,1]
};
pack.times=times;
pack.castPose=function({p,r,cast,name,age,t,keys}){
  const w=r.weight;
  const load=ease(t)*(1-ease((t-1)/.55)),rest=1-ease(t-2),drive=ease((t-.96)/.8)*rest;
  const power=w*({'paladin-dragonquake':1.32,'paladin-divine-sentence':1.22,'paladin-heavenhammer':1.15,'paladin-verdict':1.1,'paladin-edict':1.14,attack:.8}[cast.skillId]||1);
  keys(t,['hammer','slam','bash','riposte'].includes(name)?.59:1);
  if(name==='leap'||name==='landing'){
   const airborne=name==='leap',lift=airborne?Math.sin(Math.PI*clamp(age/cast.duration)):0;
   const brace=airborne?ease((t-1.6)/1.4):1-ease((t-.42)/2.48);
   p.rise+=4*brace-3*lift;p.bend+=6*brace+3*lift;p.raise+=6*lift-4*brace;
   p.trail-=r.cloth*(6*lift+4*brace);p.nod+=3*brace;
  }else if(name==='guard'||name==='bash'||name==='riposte'){
   const push=name==='guard'?drive:ease((t-.9)/.43)*rest;
   p.bend+=5*push;p.hip+=(name==='guard'?0:4)*push-2*load;p.rise+=3*(load+push);
   p.reach+=7*push;p.raise+=4*load;p.twist-=4*push;p.nod+=2*push;
  }else if(name==='invoke'||name==='prayer'){
   const high=name==='invoke',light=ease((t-.28)/1.36)*rest;
   p.rise+=3*load-4*light;p.bend+=(high?-3:2)*light;p.raise+=(high?8:5)*light;
   p.reach+=(high?2:5)*light;p.nod-=2*light;p.twist+=3*light;
  }else{
   const heavy=name==='slam',strike=ease((t-1.17)/(heavy?.78:.5))*rest;
   p.bend+=power*(7*strike-4*load);p.hip+=power*(4*strike-2*load);
   p.raise+=(heavy?8:5)*load-5*strike;p.reach+=power*(6*strike-3*load);
   p.rise+=(heavy?6:3)*strike-2*load;p.twist+=5*(load-strike);p.nod+=2*strike;
  }
  p.trail-=r.cloth*(3*load+5*drive);
};
pack.samplePose=root.RemnantClassMotion.articulatedPose;
pack.strideImage=root.RemnantClassMotion.strideImage;
root.RemnantPaladinMotion=pack;root.RemnantClassMotion.register('Paladin',pack);
})(globalThis);
