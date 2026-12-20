(function(root){
'use strict';
// The open grimoire replaces the old dagger base model as well as all animated actions.
const row=n=>Array.from({length:6},(_,i)=>n*6+i),action=(n,{windup=[0,1,2],impact=[3],recovery=[4,5]}={})=>({frames:row(n),windup:windup.map(i=>n*6+i),strike:impact.map(i=>n*6+i),recover:recovery.map(i=>n*6+i)});
const bankNames=['idle','walk','bolt','curse','drain','ward','harvest','ritual','reap','convert','hit','stun'];
const clips={idle:{frames:row(0)},walk:{frames:row(1)},bolt:action(2,{windup:[0,1,2,3],impact:[4],recovery:[5]}),curse:action(3,{windup:[0,1,2,3],impact:[4],recovery:[5]}),drain:action(4,{windup:[0,1],impact:[2,3,4],recovery:[5]}),ward:action(5),harvest:action(6),ritual:action(7),reap:action(8,{impact:[3,4],recovery:[5]}),convert:action(9),hit:{frames:row(10)},stun:{frames:row(11)},riposte:action(2,{windup:[0,1,2,3],impact:[4],recovery:[5]})};
const skills={attack:'bolt','warlock-drain':'drain','warlock-armor':'ward','warlock-chain':'curse','warlock-covenant':'convert','warlock-curse':'curse','warlock-harvest':'harvest','warlock-convert':'convert','warlock-eclipse':'ritual','warlock-mastery':'ritual','warlock-sunder':'reap','warlock-apocalypse':'ritual','warlock-soulpursuit':'drain','warlock-nightdemon':'harvest','warlock-soulreaper':'reap','warlock-darkshroud':'ward','warlock-soulfurnace':'convert','warlock-reversal':'harvest','warlock-indeterminate':'bolt','warlock-demonward':'ritual','warlock-bloodeclipse':'curse'};
const casting=new Set(['bolt','curse','drain','ward','harvest','ritual','reap','convert','riposte']);
function drawOverlay(g,unit,height,now,m){if(m.still||unit.hp<=0||!casting.has(m.clip))return;const cast=unit.fxCast&&now>=unit.fxCast.start&&now<unit.fxCast.start+unit.fxCast.duration?unit.fxCast:unit.fxClassCue;if(!cast||now<cast.start||now>=cast.start+cast.duration)return;const p=(now-cast.start)/cast.duration,pulse=Math.sin(p*Math.PI);if(pulse<=0)return;const bx=height*.13,by=-height*.58,reach=Math.sin(Math.min(1,p*2)*Math.PI/2),tx=bx+height*(m.clip==='ward'?.04:m.clip==='ritual'?-.05:.26)*reach,ty=by-height*(m.clip==='ritual'?.32:m.clip==='ward'?.16:.05)*reach;
 g.save();g.globalAlpha*=pulse*.55;g.strokeStyle='#c7a9f2';g.lineWidth=Math.max(.65,height*.012);g.shadowColor='#ac83e4';g.shadowBlur=height*.055;g.beginPath();g.moveTo(bx,by);g.bezierCurveTo(bx+height*.08,by-height*.12,tx-height*.08,ty-height*.08,tx,ty);g.stroke();g.fillStyle='#eadbff';for(let i=0;i<3;i++){const t=(p*2+i/3)%1,x=bx+(tx-bx)*t,y=by+(ty-by)*t-height*.08*Math.sin(t*Math.PI);g.beginPath();g.arc(x,y,Math.max(.5,height*.008),0,Math.PI*2);g.fill();}g.restore();
}
const pack={classId:'Warlock',drawOverlay,genders:{male:root.RemnantWarlockMaleMotion,female:root.RemnantWarlockFemaleMotion},bankNames,clips,skills,defaultClip:'bolt',received:{heal:'convert',shield:'ward'},styles:{darkbolt:'bolt',arcane:'bolt',curse:'curse',chain:'curse',drain:'drain',harvest:'harvest',scythe:'reap',bloodshield:'ward',shield:'ward',armor:'ward',convert:'convert',heal:'convert',energy:'convert',blessing:'convert',eclipse:'ritual',bloodmoon:'ritual'},effects:{darkShroud:'ward',healingAmp:'convert',soulFurnace:'convert',armorWard:'ward'},hitMs:280};
// The second female walking cell exposes the boot and the inside of the hem.
// Keep these cuts beside the choreography, independent of the atlas packer.
pack.genders.male.rhythm={
 breath:2820,cloth:1.13,force:1.07,fall:780,stride:24,lift:16,
 front:{hip:91,boot:'walk',
  torso:[0,0,160,0,160,128,115,128,107,130,98,134,83,130,76,129,66,132,60,126,0,124],
  thigh:[86,86,100,88,114,117,101,128,91,110],upper:[94,91,106,122],
  shin:[101,119,113,119,113,134,124,142,124,149,102,149,103,132],lower:[107,122,116,148]},
 rear:{hip:83,boot:'walk',
  torso:[0,0,160,0,160,116,111,117,101,124,82,122,72,127,63,124,52,118,0,120],
  thigh:[75,87,91,90,77,120,63,126,61,115],upper:[82,91,69,121],
  shin:[61,115,75,119,64,138,69,143,68,149,46,148,51,132],lower:[67,119,55,146]}
};
pack.genders.female.rhythm={
 breath:2580,cloth:1.34,force:.96,fall:735,stride:23,lift:16,
 front:{hip:88,boot:'walk',cell:1,
  torso:[0,0,160,0,160,122,109,122,104,126,96,119,88,117,82,120,75,125,62,122,53,126,0,124],
  thigh:[78,90,94,91,100,119,84,124,77,111],upper:[86,94,92,120],
  shin:[81,114,94,115,96,136,102,142,100,149,85,149,86,135],lower:[88,118,92,146]},
 rear:{hip:86,boot:'walk',cell:1,
  torso:[0,0,160,0,160,110,104,116,94,112,84,114,75,120,69,132,51,126,0,120],
  thigh:[81,88,97,93,92,119,77,125,69,111],upper:[88,92,85,119],
  shin:[79,114,94,115,87,135,93,144,91,149,74,148,74,139],lower:[86,117,80,146]}
};
const bolt=[0,.33,.63,.84,1,2.43,3];
pack.times={
 bolt,riposte:bolt,curse:[0,.34,.67,.86,1,2.58,3],
 drain:[0,.48,1,1.61,2.07,2.73,3],ward:[0,.36,.79,1,2.11,2.76,3],
 harvest:[0,.47,1,1.81,2.35,2.82,3],ritual:[0,.35,.73,1,1.98,2.74,3],
 reap:[0,.39,.74,1,1.89,2.62,3],convert:[0,.42,.85,1.35,2,2.76,3],
 hit:[0,.1,.24,.46,.72,.94,1],down:[0,.13,.32,.5,.73,1]
};
// The male reaping gesture finishes one cell later, with the arm extended.
pack.genders.male.rhythm.times={reap:[0,.3,.57,.83,1,2.47,3]};
// The idle cells change which hand holds the page. Breathe on a single
// silhouette so the lettering and face stay sharp throughout the cycle.
pack.steadyIdle=true;
pack.samplePose=root.RemnantClassMotion.articulatedPose;
pack.strideImage=root.RemnantClassMotion.strideImage;
pack.adjustPose=(p,name,phase,r)=>{
 if(name==='idle'){
  p.rise-=.88*Math.sin(phase);p.reach+=1.1*Math.sin(phase-.52);
  p.hip+=.85*Math.sin(phase-.7);p.nod+=1.5*Math.sin(phase-1.1);
  p.raise+=.86*Math.sin(phase-.36);p.twist+=1.15*Math.cos(phase);
  p.trail+=r.cloth*1.25*Math.sin(phase-1.4);
 }else if(name==='walk'){
  // Steady the book while the shoulders counter-rotate and the coat swings.
  p.reach*=.46;p.twist*=.49;p.raise*=.58;p.trail*=1.32;
 }else if(name==='hit'){p.twist-=2*p.hip;p.trail*=1.28;}
 else if(name==='stun'){p.raise-=2;p.bend*=1.22;p.nod*=1.43;}
};
const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
pack.castPose=({p,r,cast,name,t,keys})=>{
 // t=1 is the actual spell release, t=2 the end of its travel.
 const pulse=(a,b,c)=>ease((t-a)/(b-a))*(1-ease((t-b)/(c-b)));
 const load=pulse(0,.67,1.06),open=pulse(.58,1.04,2.9),echo=pulse(1.05,1.9,3);
 const force=r.force*({attack:.78,'warlock-apocalypse':1.23,'warlock-soulreaper':1.18,
  'warlock-nightdemon':1.15,'warlock-bloodeclipse':1.2}[cast.skillId]||1);
 keys(t,name==='reap'||name==='harvest'?.54:.8);
 p.trail-=r.cloth*(2.5*load+4*open-2*echo);
 if(name==='bolt'||name==='riposte'||name==='curse'){
  const push=force*pulse(.68,1,2.48);
  p.bend+=6*push-3*load;p.hip+=3*push-2*load;p.reach+=7*push-2*load;
  p.raise+=3*load+(name==='curse'?5:1)*push;p.rise+=2*load-push;
  p.twist+=5*push;p.nod-=2*push;
 }else if(name==='drain'||name==='harvest'){
  const draw=force*pulse(1,2.03,2.98),out=name==='harvest'?-1:1;
  p.reach+=out*(7*open-5*draw);p.twist+=out*(6*open-4*draw);
  p.hip+=2*open-3*draw;p.bend+=out*4*open-4*draw;
  p.raise+=5*open+2*draw;p.nod-=3*draw;p.rise+=3*load-3*draw;
 }else if(name==='reap'){
  const sweep=force*pulse(.64,1.15,2.58);
  p.bend+=5*sweep-3*load;p.twist+=9*sweep-6*load;
  p.hip+=4*sweep-3*load;p.reach+=4*sweep;p.raise+=4*load-3*echo;
  p.rise+=3*load-2*sweep+2*echo;p.trail-=4*r.cloth*sweep;
 }else{
  const ritual=name==='ritual',ward=name==='ward';
  const lift=force*pulse(.31,ritual?1:1.29,2.96);
  p.raise+=(ritual?8:5)*lift;p.bend+=4*load-3*lift;
  p.nod+=3*load-(ritual?5:2)*lift;p.rise+=3*load-(ritual?6:3)*lift;
  p.reach+=(ward?6:ritual?2:-4)*lift;p.twist+=5*lift-2*load;
  p.trail-=r.cloth*3*echo;
 }
};
root.RemnantWarlockMotion=pack;root.RemnantClassMotion.register('Warlock',pack);
})(globalThis);
