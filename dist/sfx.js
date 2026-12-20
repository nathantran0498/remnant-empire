// Original, mono procedural instruments. Cached independently of combat RNG and replays.
(function(root){
'use strict';
const rate=32000, tau=2*Math.PI;
function instrument(ctx,name){
 const a=new Float32Array(rate*2);
 let seed=718593,end=0;
 const noise=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/2147483648-1);
 function layer(start,duration,sample){
  const offset=Math.round(start*rate),n=Math.min(a.length-offset,Math.ceil(duration*rate));
  end=Math.max(end,offset+n);
  for(let i=0;i<n;i++)a[i+offset]+=sample(i/rate,i/n)*Math.min(1,i/32,(n-i)/180);
 }
 // A swept resonator for rushing air, grit and short metallic transients.
 function air(start,duration,lo,hi,gain,attack=.12,q=.72){
  let low=0,band=0;
  layer(start,duration,(t,x)=>{
   const f=2*Math.sin(Math.PI*(lo+(hi-lo)*x)/rate);
   low+=f*band;band+=f*(noise()-low-q*band);
   return band*gain*Math.min(1,x/attack)*Math.pow(1-x,2);
  });
 }
 function note(start,f,duration,gain,drop=0){
  layer(start,duration,(t,x)=>gain*Math.sin(tau*(f*t+drop*.035*(1-Math.exp(-t/.035))))*Math.exp(-5*x));
 }
 function chime(start,f,gain,len=.84){
  [1,2.008,2.73,4.16,5.43].forEach((k,i)=>note(start,f*k,len/(1+i*.46),gain/(1+i*1.6)));
 }
 function steel(start,f,gain){
  air(start,.09,5400,1450,gain,.02);
  [1,1.71,2.43,3.83,4.14,5.81,7.23].forEach((k,i)=>note(start,f*k,.25+.38*(i%3),gain*(i===2 ? 0.76:.35)/(1+i*.25),12));
 }
 function thump(start,f,gain){
  note(start,f,.48,gain,138);air(start,.24,690,98,gain*2,.028);air(start,.09,2850,1230,gain*.55,.04);
 }
 function cracks(start,n,gain){
  for(let i=0;i<n;i++)air(start+i*i*.43/(n*n),.018+.05*Math.abs(noise()),3600+noise()*2200,860,gain*(1-i/n),.015);
 }
 // Short rising resonances in the wake of individual drops. Spread a spray
 // over the receding phase so that a sheet of water breaks into fine foam.
 function droplet(start,f,len,gain){
  layer(start,len,(t,x)=>gain*Math.exp(-5*x)*Math.sin(tau*f*t*(1+.21*x+.38*x*x)));
  air(start,len*.42,Math.min(6100,f*2.7),f,.32*gain,.035);
 }
 function spray(start,duration,count,gain,pitch=1){
  for(let i=0;i<count;i++){
   const x=(i+.5+.48*noise())/count,at=start+duration*x*x;
   const f=pitch*(350+1050*x+260*noise());
   droplet(at,f,.043+.048*Math.abs(noise()),gain*(1-.74*x)*(.7+.3*noise()));
   air(at,.021+.029*Math.abs(noise()),2900+noise()*1900,690,gain*(1-x),.06);
  }
 }
 // Soft voiced harmonics, with a slow pitch drift and breath at the edges.
 function hum(at,f,len,gain,bend=0){
  layer(at,len,(t,x)=>{
   const p=tau*(f*t+bend*t*x*.5)+.11*Math.sin(tau*4.7*t);
   const envelope=Math.sin(Math.PI*x)**1.65;
   return gain*envelope*(Math.sin(p)+.36*Math.sin(2*p)+.18*Math.sin(3*p)+.05*Math.sin(6*p));
  });
 }
 // Breath through moving vowel resonances. The second voice drifts against
 // the first, then vanishes into the pitched wake of the projectile.
 function revenant(at,len,f,bend,gain,attack=.21){
  let phi=0,low=0,band=0;
  layer(at,len,(t,x)=>{
   const rise=Math.sin(Math.PI*x),sweep=Math.sin(Math.PI*Math.min(1,x/attack)*.5);
   const hz=f*(1+.014*Math.sin(t*31)+.006*Math.sin(t*43))+bend*(1-(1-x)**3);
   phi+=tau*hz/rate;
   const tone=Math.sin(phi)+.5*Math.sin(2*phi+.15*Math.sin(27*t))+.25*Math.sin(3*phi);
   const k=2*Math.sin(Math.PI*(810+1250*rise)/rate);
   low+=k*band;band+=k*(noise()-low-.23*band);
   return gain*sweep*sweep*(1-x)**1.6*(tone+.48*Math.sin(phi*1.028+.5)+.23*band);
  });
 }
 // Irisha's wordless, sliding vowel. The upper partials open as the
 // breath swells, then fade into a slightly detuned second voice.
 function foxVoice(at,len,from,to,gain,rise=.23){
  let phase=0;
  layer(at,len,(t,x)=>{
   const open=Math.sin(Math.PI*x),glide=1-.45*Math.exp(-9*x);
   phase+=tau*(from+(to-from)*glide)*(1+.006*open*Math.sin(32*t))/rate;
   const envelope=Math.sin(1.571*Math.min(1,x/rise))**2*(1-x)**1.75;
   return gain*envelope*(Math.sin(phase)+.43*Math.sin(phase*1.006+.8)
    +(.12+.15*open)*Math.sin(2*phase)+.085*open*Math.sin(3*phase+.22*Math.sin(19*t)));
  });
  air(at,len,1120,1550,gain*.54,rise,.28);
  air(at,len*.84,4750,2830,gain*.57,rise,.41);
 }
 // Bell-like droplets with a fine, beating overtone instead of a metal attack.
 function foxPearl(at,f,len,gain){
  layer(at,len,(t,x)=>gain*Math.min(1,t/.013)*Math.exp(-5*x)*
   (Math.sin(tau*f*t)+.45*Math.sin(tau*(f+3)*t)+.29*Math.sin(tau*f*2.012*t)+.12*Math.sin(tau*f*3.97*t)));
 }
 // Tiny air pockets bursting at different depths in a viscous brew.
 function ferment(at,len,n,base,gain){
  for(let i=0;i<n;i++){
   const p=(i+.45+.43*noise())/n,f=base*(1+.63*noise()+p*.47);
   const start=at+len*p,life=.038+.044*Math.abs(noise());
   layer(start,life,(t,x)=>gain*(1-.53*p)*Math.exp(-5*x)*
    Math.sin(tau*t*f*(.67+1.24*x-.51*x*x)+.36*Math.sin(tau*t*f*2.1)));
   air(start,life*.8,1350+f,450,gain*.42,.07,.42);
  }
 }
 // Sativa's close, low male invocation. A rough glottal pulse through
 // three moving vowel resonances, with a short exhaled consonant.
 function murmur(at,len,hz,bend,gain){
  let phase=0,jitter=0;
  const mouth=[[0,0],[0,0],[0,0]];
  function formant(i,input,f,bw){
   const m=mouth[i],k=2*Math.sin(Math.PI*f/rate);
   m[0]+=m[1]*k;m[1]+=k*(input-m[0]-bw*m[1]);return m[1];
  }
  layer(at,len,(t,x)=>{
   const v=Math.sin(Math.PI*x)**1.45,n=noise();
   jitter=.989*jitter+.011*n;
   phase+=tau*(hz+bend*x+5*v)*(1+.013*Math.sin(32*t)+.18*jitter)/rate;
   const pulse=Math.max(0,Math.sin(phase))**5;
   const glottis=(pulse-.17)*(1+.19*Math.cos(.5*phase))+.043*n;
   const throat=formant(0,glottis,325+315*v,.21)+.55*formant(1,glottis,815+310*v,.16)
    +.24*formant(2,glottis,2370-260*v,.12);
   return gain*Math.sin(Math.PI*x)**.85*Math.tanh(1.25*throat+.31*Math.sin(phase));
  });
  air(at,len*.28,3050,690,gain*.46,.26,.46);
  air(at+len*.63,len*.49,1870,380,gain*.35,.19,.34);
 }
 // A rough laryngeal pulse train with subharmonics, two mouth resonances
 // and turbulent breath. Pitch, throat opening and rasp vary by action.
 function houndVoice(at,len,pitch,open,rasp,gain){
  let phi=0,drift=0,l1=0,b1=0,l2=0,b2=0;
  layer(at,len,(t,x)=>{
   const v=open(x),n=noise();
   drift=.993*drift+.007*n;
   phi+=tau*pitch(x)*(1+drift*.9+.024*Math.sin(t*51))/rate;
   const pulse=Math.max(0,Math.sin(phi+.27*Math.sin(phi*.501)))**4;
   const throat=(pulse-.1875)*(1+rasp*(.65*Math.sin(phi*.498)+.44*Math.sin(phi*.328)+.58*n));
   const breath=throat+rasp*n*.14;
   l1+=(.056+.078*v)*b1;b1+=(.056+.078*v)*(breath-l1-.32*b1);
   l2+=(.18+.16*v)*b2;b2+=(.18+.16*v)*(breath-l2-.26*b2);
   return gain*Math.tanh(1.5*(b1+.55*b2+.22*Math.sin(phi)+.22*rasp*Math.sin(.5*phi)))*
    Math.min(1,30*x,7*(1-x));
  });
 }
 // Paired psionic edges: a moving harmonic centre, breath and a detuned
 // afterimage. The second blade bends in the opposite direction.
 function soul(at,len,low,high,gain,attack=.14){
  let phi=0;
  layer(at,len,(t,x)=>{
   const bend=1-(1-x)**4;
   phi+=tau*(low+(high-low)*bend)/rate;
   const env=Math.sin(Math.PI*.5*Math.min(1,x/attack))**2*(1-x)**2;
   const wave=phi+.15*Math.sin(37*t)+.9*(1-x)**5*Math.sin(phi*2);
   return env*gain*(Math.sin(wave)+.47*Math.sin(wave+15*t)+
    .38*Math.sin(2*wave-11*t)+.16*Math.sin(3*wave+6*t));
  });
 }
 // Voiced breath through three vocal-tract resonances. Separate contours for effort and pain.
 function voice(female,pain){
  const len=pain ? 0.32:.245,base=female?208:122,scale=female?1.22:1;
  const filters=[635,1160,2520].map(f=>({f,lo:0,b:0}));
  let phase=0,jitter=1;
  layer(0,len,(t,x)=>{
   phase+=base*jitter*(.86+.42*Math.sin(Math.min(1,x*2.2)*Math.PI)-.27*x+(pain ? 0.2:0))/rate;
   if(phase>=1){phase--;jitter=1+.064*noise();}
   const voiced=phase<.56?Math.sin(tau*phase/.56):0;
   const throat=voiced*(1-x)*(1+.19*Math.sin(t*275)) + noise()*(.13+.36*x);
   let v=0;
   for(const r of filters){
    const k=tau*scale*(r.f-175*x)/rate;
    r.lo+=k*r.b;r.b+=k*(throat-r.lo-.19*r.b);
    v+=r.b*(r.f===635?1:.44);
   }
   return Math.tanh(v*1.3)*Math.sin(Math.PI*Math.pow(x,.62))*(1-x*.62);
  });
  air(.07,len,1750,500,.37,.2);
 }
 // A short brass attack followed by a sustained, slightly wavering column of air.
 function brass(at,f,len,gain){
  air(at,.09,1800,525,.09*gain,.15);
  layer(at,len,(t,x)=>{
   const p=tau*f*(t-.0013*(1-Math.exp(-t*46)))+.06*Math.sin(32*t);
   const env=Math.min(1,t/.037)*Math.pow(1-x,1.1)*Math.min(1,(1-x)*5);
   return gain*env*(Math.sin(p)+.73*Math.sin(2*p)+.39*Math.sin(3*p)+.2*Math.sin(4*p)+.1*Math.sin(5*p));
  });
 }
 function choir(voices){
  voices.forEach((f,i)=>{
   const at=.105*i,len=1.43-.045*i;
   for(const offset of [-.004,.003]){
    layer(at,len,(t,x)=>{
     const p=tau*f*((1+offset)*t-.002*(1-Math.exp(-32*t)))+.135*Math.sin(31*t+i);
     const env=Math.sin(Math.PI*Math.pow(x,.78))**1.6;
     let vowel=0;
     for(let k=1;k<=8;k++){
      const hz=f*k;
      vowel+=Math.sin(p*k)*(.36/k+.48*Math.exp(-(((hz-760)/210)**2))+.19*Math.exp(-(((hz-1220)/235)**2)));
     }
     return env*vowel/voices.length;
    });
   }
  });
  air(.01,1.47,1350,3100,.075,.35);
  chime(.12,voices.at(-1)*2,.17,1.22);
 }
 switch(name){
  // Nam Thành Giao. Short attacks use separate approach and contact sounds.
  case 'southPaw':
   air(0,.103,920,223,.42,.05);thump(.014,161,.25);break;
  case 'southHoof':
   thump(0,91,.54);thump(.04,123,.39);air(0,.09,1370,340,.47,.03);break;
  case 'southDrift':
   hum(0,472,.35,.16,-160);air(0,.3,1230,390,.13,.4);break;
  case 'southTread':
   thump(0,62,.64);air(0,.15,1230,139,.5,.13);steel(.045,188,.16);break;
  case 'southSnarl':
   houndVoice(0,.32,x=>129+61*Math.sin(x*3),x=>.3+x*.65,.82,.69);cracks(.09,8,.13);break;
  case 'southJaws':
   air(0,.13,3300,520,.65,.04);thump(.025,132,.69);cracks(.03,5,.31);break;
  case 'southArc':
   for(const at of [0,.067,.13]){air(at,.15,680,4200,.39,.23);note(at+.042,547,.096,.2,1470);}
   cracks(.062,12,.42);break;
  case 'southGale':
   air(0,.56,400,2900,.67,.51);air(.17,.39,1700,195,.6,.07);cracks(.18,9,.28);break;
  case 'southHowl':
   houndVoice(0,1.19,x=>240+196*Math.sin(Math.PI*x**.61)+7*Math.sin(34*x),x=>.58+.26*Math.sin(x*3),.21,.74);
   hum(.16,396,1.15,.19,-89);air(.18,1.24,1800,300,.2,.26);break;
  case 'southBristle':
   for(const t of [0,.115]){houndVoice(t,.18,x=>92-31*x+7*Math.sin(x*29),x=>.18+.12*x,1,.72);air(t,.19,740,295,.49,.04,.32);}break;
  case 'southTusk':
   thump(0,83,.72);air(.04,.25,3600,720,.63,.13);note(.042,472,.17,.27,325);cracks(.03,7,.49);break;
  case 'southHooves':
   for(const [i,t] of [0,.065,.186,.235,.32,.36].entries()){thump(t,121-i*8,.44);air(t,.11,1850,460,.53,.02);}break;
  case 'valve-pump':
  case 'valve-alarm':
   thump(0,97,.78);steel(.075,247,.42);
   air(.09,.74,410,3520,.42,.21);hum(.07,128,.68,.37,105);
   for(const t of [.36,.51]){thump(t,76,.59);steel(t,362,.3);}
   if(name==='valve-alarm')for(const t of [.46,.89,1.32]){
    hum(t,535,.35,.38,145);hum(t,673,.34,.27,164);air(t,.31,1580,2460,.085);
   }
   break;
  case 'valve-vent':
   for(let i=0;i<6;i++){
    const t=i*.051+i*i*.003;steel(t,338-i*18,.26);thump(t,143-i*11,.33);
   }
   air(.18,1.38,5100,640,.51,.12);air(.27,1.13,2420,195,.42,.04);
   hum(.21,340,.69,.18,-231);spray(.41,.84,34,.16);break;
  case 'valve-break':
   thump(.01,98,.92);steel(.025,179,.82);steel(.18,289,.5);
   cracks(.025,24,.45);spray(.09,.57,35,.27);
   for(const t of [.31,.54,.69,.79])steel(t,397,.25*(1-t));break;
  case 'valve-blast':
   air(0,.19,140,3060,.6,.62);thump(.11,53,1.24);thump(.16,38,1.13);
   steel(.12,131,.61);cracks(.115,21,.52);hum(.08,87,1.22,.52,-59);
   air(.115,1.8,1120,78,.89,.04);air(.18,1.36,4600,690,.41,.13);
   spray(.17,1.57,108,.32,.73);break;
  case 'fallWarning':
   for(const t of [0,.28]){thump(t,79,.67);steel(t+.018,331,.26);cracks(t+.02,5,.18);}
   hum(.02,116,.85,.35,-39);break;
  case 'fallWhoosh':
   air(0,.48,1750,232,.83,.75);air(.095,.385,3100,690,.54,.82);
   hum(.04,302,.44,.31,-212);cracks(.25,9,.13);break;
  case 'fallImpact':
   thump(0,61,1.18);thump(.056,44,.86);cracks(0,16,.64);
   air(0,.98,540,68,.68,.012);air(.02,.34,2200,305,.42,.03);
   for(let j=0;j<14;j++)thump(.07+j*j*.004,170+noise()*73,.28*(1-j/15));break;
  case 'fallWard':
   for(const [i,f] of [329,494,659,988].entries())chime(.033*i,f,.36,.68);break;
  case 'southRupture':
   thump(0,58,1.1);thump(.085,43,.68);air(.02,.86,390,106,.51,.015);
   for(let j=0;j<12;j++)thump(.035+j*j*.003,156+noise()*67,.22*(1-j/14));break;
  case 'southBark':
   for(let i=0;i<6;i++){const t=i*.051;note(t,273+i*52,.15,.53,96);air(t,.09,2250,344,.57,.03);}
   thump(.28,91,.67);break;
  case 'southIris':
   hum(0,284,.43,.43,238);hum(.017,429,.39,.28,353);air(0,.36,425,3300,.16,.73);break;
  case 'southOrb':
   layer(0,.38,(t,x)=>.42*Math.sin(Math.PI*x)*Math.sin(tau*(638-622*x*.5)*t+2*Math.sin(96*t)));
   air(0,.44,2600,280,.22,.25);break;
  case 'southGlass':
   for(let j=0;j<10;j++)chime(j*j*.003,803+noise()*520,.19,.51);
   air(0,.3,5100,1570,.28,.03);thump(0,186,.35);break;
  case 'southShower':
   for(let j=0;j<8;j++){const t=j*.046;note(t,901-j*67,.31,.24,1900);air(t,.21,4200,1260,.17,.4);}break;
  case 'southLaser':
   note(0,1310,.32,.48,183);hum(.015,408,.39,.35,-230);air(0,.39,2800,850,.36,.35);break;
  case 'southSweep':
   thump(0,67,.73);hum(.015,324,.6,.44,-227);hum(.03,488,.55,.37,-341);
   for(let j=0;j<5;j++)note(j*.098,941-j*77,.22,.22,121);
   air(0,.58,4400,305,.49,.52);break;
  case 'southPrism':
   [370,554,740,1109].forEach((f,i)=>{chime(.053*i,f,.35,1.05);hum(.08,f/2,.76,.11);});break;
  case 'southServo':
   layer(0,.36,(t,x)=>Math.sin(x*Math.PI)*(.25+.1*Math.sin(t*192))*Math.sin(tau*(80+126*x)*t+1.6*Math.sin(515*t)));
   air(.03,.32,1400,450,.37,.31);steel(.25,192,.18);break;
  case 'southPiston':
   thump(0,66,.93);steel(.012,161,.46);thump(.072,95,.6);cracks(.029,7,.18);break;
  case 'southCoil':
   hum(0,99,.43,.49,299);hum(.04,201,.43,.21,595);cracks(.14,14,.38);break;
  case 'southBolt':
   for(const t of [0,.11]){cracks(t,14,.6);air(t,.25,4900,365,.48,.02);note(t,157,.18,.52,1295);}break;
  case 'southThunder':
   thump(0,53,.94);steel(.012,137,.43);cracks(.02,19,.42);air(.05,1.12,299,94,.82,.05);
   for(const t of [.11,.2,.34,.52])thump(t,46+27*noise(),.54*(1-t));break;
  case 'southCore':
   [98,147,196,294].forEach((f,i)=>{hum(i*.04,f,.95,.36);steel(.065*i,f*2,.17);});
   note(.23,784,.84,.21);break;
  // Short separate stems let windup, travel, hit and delayed events follow combat speed.
  // Lôi Đài Tháp. Articulated weapon attacks and three distinct magic timbres.
  case 'towerHaft':steel(.02,302,.23);air(0,.26,310,870,.38,.32);break;
  case 'towerRush':air(0,.34,360,2200,.72,.36);air(.06,.22,2700,240,.32);break;
  case 'towerAnvil':thump(0,76,.82);steel(.013,312,.57);note(.085,107,.37,.28);break;
  case 'towerCharge':
   air(0,.46,190,1890,.64,.5);for(let j=0;j<10;j++)air(j*.038,.032,4800,881,.21+j*.035);note(0,187,.51,.4,-121);break;
  case 'towerBolt':
   for(let i=0;i<8;i++){air(i*.035,.07,6900-i*230,470,.68,.06);note(.03*i,117+i*22,.1,.3,418);}break;
  case 'towerThunder':
   thump(0,58,.85);air(.04,1.18,650,82,.82);air(.005,.3,6800,841,.71,.02);
   for(const t of [.06,.15,.27])thump(t,74-t*60,.38);break;
  case 'towerShell':steel(.03,470,.44);steel(.12,705,.29);air(0,.56,260,1700,.67,.41);break;
  case 'towerShatter':
   for(let i=0;i<5;i++)chime(i*.046,952-i*155,.23,.43);
   air(.01,.41,3800,740,.39);thump(.04,109,.46);break;
  case 'towerSeal':chime(.01,439,.48);thump(.012,101,.61);note(.08,220,.64,.37);break;
  case 'towerHorn':
   for(const [t,f] of [[0,146.83],[.165,220]])for(let j=1;j<=6;j++)
    layer(t,t?.67:.2,(s,x)=>.37/j*Math.sin(tau*j*f*(s-.002*(1-Math.exp(-45*s))))*Math.min(1,x*13)*(1-x*x));
   break;
  case 'towerBell':chime(0,293.66,.54,1.2);thump(.02,110,.37);chime(.113,440,.19);break;
  case 'towerEdge':steel(0,782,.52);thump(.012,128,.69);air(.012,.16,4910,570,.48);break;
  case 'towerStars':for(let i=0;i<7;i++)chime(.043*i,[440,494,554,659,740,880,1108][i],.31,.43);break;
  case 'towerDrain':steel(0,634,.38);thump(.003,119,.57);air(.09,.54,2300,293,.55);note(.12,196,.47,.33,187);break;
  case 'towerHollow':note(.03,164,.59,.37,-119);note(.067,243,.61,.26,-75);air(0,.5,268,475,.51,.44,.31);break;
  case 'towerVortex':
   air(0,.78,1750,207,.49,.55,.29);air(.02,.63,460,2500,.41,.59);
   layer(.01,.6,(t,x)=>.4*Math.sin(tau*t*(87+170*x)+2*Math.sin(52*t))*Math.sin(Math.PI*x));break;
  case 'towerCork':note(.01,289,.18,.62,-205);thump(.02,119,.48);chime(.065,538,.21,.51);break;
  case 'towerBlade':air(.02,.47,3320,478,.61,.25);steel(.035,765,.32);note(0,357,.34,.23,721);break;
  case 'towerMoon':chime(0,587,.34,.63);chime(.135,880,.25,.57);air(.02,.42,400,1220,.31,.4);break;
  case 'towerWisp':air(0,.43,1750,760,.53,.36);note(.015,660,.4,.29,-281);note(.065,990,.32,.16,-185);break;
  case 'towerGlass':chime(0,1175,.21,.51);steel(.008,894,.23);thump(0,168,.47);break;
  case 'towerHymn':for(let i=0;i<4;i++){const f=[293.66,440,587.33,740][i];chime(i*.085,f,.16,1.12);note(.07*i,f,1.3,.27);}break;
  case 'towerCord':for(let i=0;i<6;i++)air(.036*i,.071,790+i*171,425,.37);note(.048,173,.29,.23,-104);break;
  case 'towerWhip':air(0,.33,760,6100,.65,.6);air(.192,.13,5300,945,.92,.013);note(.208,197,.19,.39,634);break;
  case 'towerKnot':thump(0,146,.62);air(.033,.26,2210,361,.49,.22);air(.116,.18,1968,509,.39);break;
  case 'towerFrost':
   thump(.003,86,.6);air(0,.49,5020,810,.51);
   for(let i=0;i<9;i++)chime(i*.026,780+((i*537)%1141),.19,.47);break;
  case 'coastCarapace':
   thump(.008,112,.53);cracks(.015,6,.3);thump(.071,176,.32);
   [384,637,1056].forEach((f,i)=>note(.006,f,.17-i*.025,.22/(1+i),-26));break;
  case 'coastSurge':
   air(0,.74,190,1780,.58,.31);air(.14,.67,3100,310,.39,.12);
   spray(.17,.56,21,.19,.74);thump(.15,64,.32);break;
  case 'coastBell':
   for(const [f,v] of [[311,.34],[622,.21],[827,.11],[1296,.08],[1730,.04]])chime(.008,f,v,1.46);
   thump(0,168,.26);air(.08,.93,520,170,.16);break;
  case 'coastChain':
   for(let i=0;i<7;i++){steel(.049*i,442+i%3*176,.18);air(.049*i,.057,2380,560,.17);}
   thump(.29,85,.28);break;
  case 'coastCannon':
   thump(.003,51,.67);thump(.044,90,.44);cracks(.02,13,.31);
   air(0,.25,2560,360,.58);air(.03,1.06,410,68,.63,.52);air(.23,.85,890,160,.31);break;
  case 'coastSignal':
   hum(0,146,.89,.38,-6);hum(.014,220,.88,.29,-6);hum(.02,440,.74,.09,7);
   air(.04,.68,235,990,.42);chime(.06,1174,.22,.81);break;
  case 'coastFoam':
   air(.01,.51,650,3200,.31,.48);spray(.026,.44,15,.22,1.16);
   droplet(.12,402,.21,.21);droplet(.26,618,.18,.14);break;
  case 'coastGrit':
   air(.009,.45,470,3700,.41,.23);air(.097,.42,3900,570,.22);
   for(let i=0;i<25;i++)air(.017+i*.014,.024,1600+1100*noise(),4600,.26*(1-i/28),.04);
   break;
  case 'coastSpine':
   air(0,.21,214,4900,.43,.64);air(.116,.18,3400,328,.45);cracks(.144,4,.31);thump(.152,112,.4);break;
  case 'coastConch':
   hum(0,242,.84,.36,54);hum(.035,485,.67,.12,104);air(0,.78,460,940,.22,.33);
   hum(.305,439,.82,.18,-7);chime(.43,882,.105,.65);break;
  case 'coastPearl':
   droplet(0,526,.22,.36);chime(.04,886,.32,.66);
   chime(.155,1329,.16,.46);spray(.03,.34,8,.07);break;
  case 'coastHaunt':
   soul(0,.7,224,77,.28);revenant(.022,.92,171,-52,.34);air(.05,.6,1100,285,.14);
   note(.19,413,.53,.12,-87);break;
  case 'coastCut':
   air(0,.225,260,3900,.51,.48);steel(.112,412,.37);thump(.12,84,.4);
   note(.12,1027,.265,.19,-138);break;
  case 'coastShatter':
   thump(.006,59,.45);cracks(.012,11,.28);air(.018,.53,3800,320,.48,.08);
   [1472,1976,935,2812,1278].forEach((f,i)=>note(.011+i*.024,f,.35,.13,-70));spray(.08,.45,18,.19);break;
  case 'bossOverture':case 'bossSeal':{
   const low=name==='bossOverture';
   const chord=low?[48.99,73.42,98,146.83]:[55,110,164.81,220,261.63];
   for(const f of chord)layer(0,1.98,(t,x)=>Math.min(1,t*4)*Math.pow(1-x,1.24)*(.23*Math.sin(tau*f*t)+.15*Math.sin(tau*(f+.83)*t)+.042*Math.sin(tau*3*f*t)));
   if(!low){thump(0,65,.7);chime(.02,660,.17,1.6);}
   air(0,1.93,157,690,.42,.52);break;
  }
  case 'bossWind':
   air(0,1.12,255,1530,2.1,.51);air(.14,1.22,1070,127,.86,.21);air(.22,.72,4300,970,.46,.3);break;
  case 'bossSurf':
   spray(0,1.37,84,.74,.76);air(0,1.62,1600,233,1.8,.095);air(.11,1.03,3400,1200,.94,.1);thump(.025,94,.6);break;
  case 'bossEngine':
   for(const f of [48,96,139,340,680])layer(0,1.93,(t,x)=>Math.sin(tau*f*t*(.36+.41*x))*Math.sin(Math.PI*x)**.65*(.15+.04*Math.sin(tau*t*(11+27*x))));
   steel(.02,158,.42);air(0,1.9,221,2370,1.1,.48);break;
  case 'bossShriek':
   for(const f of [650,842,1350])layer(.02,1.31,(t,x)=>Math.sin(tau*f*t*(1.2-.46*x)+2*Math.sin(t*91))*.11*Math.pow(1-x,2));
   air(0,1.5,2600,220,1.1,.11);break;
  case 'bossSnarl':case 'bossRoar':{
   const roar=name==='bossRoar';
   let phase=0,grit=0;
   layer(0,roar?1.92:1.2,(t,x)=>{
    const rise=1-Math.exp(-t*17),f=roar?66+100*rise*(1-x)**.68:53+12*Math.sin(5*x);
    grit=.81*grit+.19*noise();
    phase+=tau*f*(1+.3*grit+.061*Math.sin(89*t)+.056*Math.sin(41*t))/rate;
    const pulse=.78+.16*Math.sin(phase*.5)+.14*Math.sin(147*t);
    const voice=Math.tanh(2.5*Math.sin(phase)+.84*Math.sin(phase*2.04)+.57*Math.sin(phase*.51));
    return rise*Math.min(1,(1-x)*2)*pulse*(voice*.72+grit*1.85+Math.sin(phase*3+grit)*.26);
   });
   air(.012,1.7,890,170,1.2,.13);air(.04,1.43,2250,341,.53,.16);
   if(roar){thump(.018,59,.74);air(.22,1.6,670,220,1.13,.14);}
   break;
  }
  case 'uiTap':case 'menuIn':case 'menuOut':{
   const tap=name==='uiTap',up=name==='menuIn';
   note(0,tap?470:up?330:495,tap?.107:.19,.48,42);
   note(.013,tap?705:up?495:330,tap?.085:.24,.22,-27);
   air(0,tap?.055:.21,up?400:1300,up?1450:320,.26,.25);break;
  }
  case 'questStart':case 'questDone':case 'forgeWin':case 'forgeFail':{
   const win=name==='forgeWin',short=win||name==='forgeFail';
   const phrase=short?(win?[293.66,369.99,440]:[440,349.23,293.66]):
    name==='questStart'?[220,293.66,293.66,440]:[293.66,369.99,440,587.33,554.37,587.33];
   const beat=short?.126:.179,last=phrase.length-1;
   phrase.forEach((f,i)=>brass(i*beat,f,i===last?(short?.48:.79):beat*1.27,.46));
   brass(last*beat,short?(win?369.99:174.61):146.83,short?.47:.8,.23);
   break;
  }
  case 'skillLearn':case 'levelSoft':{
   const rise=name==='levelSoft';
   (rise?[293.66,440,587.33,739.99]:[392,493.88,587.33]).forEach((f,i)=>{
    note(.087*i,f,.77,.45);hum(.087*i,f*.5,.53,.11);
   });
   break;
  }
  case 'gather':
   air(0,.34,700,3150,.55,.41);air(.13,.35,2700,480,.44,.26);
   for(let i=0;i<27;i++)air(.01+i*.011,.028,1800+noise()*940,5300,.092,.21);
   note(.23,193,.13,.13,60);break;
  case 'attach':case 'detach':{
   const on=name==='attach';
   air(0,.18,on?520:1620,on?1690:430,.62,.38);
   for(const t of [0,.102]){
    const lock=on===(t>0);
    note(t,lock?148:438,.114,.63,95);air(t,.05,2950,810,.48,.04);
    note(t,lock?732:1080,.106,.17);
   }
   break;
  }
  case 'coins':case 'coins2':case 'coins3':{
   // A small set of discs, with shorter rings where cloth damps the edges.
   seed+=name==='coins2'?317:name==='coins3'?857:0;
   const discs=[1750,2130,2590,3140,3690,4410];
   function clink(at,gain,ring){
    const i=Math.floor((noise()+1)*3),j=(i+1+Math.floor((noise()+1)*2.5))%6;
    air(at,.013,5450,2300,gain*.32,.025);
    air(at,.031,1480,550,gain*.24,.045);
    for(const k of [i,j]){
     const f=discs[k]*(1+noise()*.009),g=gain*(k===i?1:.67);
     const len=ring*(k===i?1:.58);
     note(at,f,len,g*.49);
     note(at,f*1.714,len*.64,g*.32);
     note(at,f*2.36,len*.43,g*.14);
    }
   }
   // The contents slide, bunch up at each reversal, then settle one by one.
   const turn=.178+noise()*.021;
   for(const [at,weight] of [[0,.86],[turn,1]]){
    air(at,.195,580,1360,.19*weight,.24);
    air(at+.036,.098,370,165,.43*weight,.085);
    air(at+.044,.083,940,510,.24*weight,.12);
    for(const [offset,g] of [[.008,.16],[.027,.31],[.042,.74],[.047,.55],[.054,1],[.066,.58],[.081,.73],[.104,.39],[.132,.24]]){
     clink(at+offset+noise()*.004,weight*g*(1+noise()*.16),g===1 ? .175 : .077+noise()*.03);
    }
   }
   clink(turn+.174,.43,.14);
   clink(turn+.236+noise()*.015,.23,.106);
   clink(turn+.316+noise()*.02,.12,.074);
   break;
  }
  case 'forge':
   for(const [t,f] of [[0,358],[.205,420],[.415,352]]){
    thump(t,102,.52);steel(t,f,.51);note(t,f*2.09,.49,.21);
   }
   break;
  case 'chestSilver':choir([220,329.63,440]);break;
  case 'chestGold':choir([220,277.18,329.63,440,659.26]);break;
  case 'chestDivine':choir([196,293.66,392,493.88,587.33,783.99]);break;
  case 'friendPing':case 'partyPing':case 'matchPing':
   (name==='friendPing'?[494,659]:name==='partyPing'?[440,554,659]:[523,784,1046]).forEach((f,i)=>{
    note(i*.093,f,.235,.53,-f*.51);note(i*.093,f*2,.112,.076,-f);
   });break;

  case 'male':case 'female':case 'maleHurt':case 'femaleHurt':voice(name.startsWith('female'),name.endsWith('Hurt'));break;
  // Shared ailments: light onset for the emblem, stronger response for
  // actual HP loss. Each pulse is one voice even if all three trigger.
  case 'burnMark':case 'burnPulse':{
   const tick=name==='burnPulse',len=tick?.58:.38;
   // Flint catches, then a low rolling flare with a trail of embers.
   air(0,.11,4200,1380,tick?.31:.64,.09,.46);
   air(.012,len*.77,185,1120,tick?.83:1.13,.28,.43);
   air(.033,len,2360,480,.45,.21);
   for(let i=0;i<(tick?6:3);i++)
    air(.025+i*.042,len*.56,290+noise()*119,104,(tick?1.55:1)-i*.105,.29,.28);
   if(tick){air(.065,.48,390,103,1.4,.14,.32);note(.073,83,.42,.24,51);}
   for(let i=0;i<18;i++){
    const x=(i+.47*noise())/18;
    air(.037+x*len*.88,.009+.022*Math.abs(noise()),4200+noise()*1530,930,(1-x*.53)*(tick?.52:.68),.045,.52);
   }
   break;}
  case 'poisonMark':
   // Two drops with different cavity sizes, followed by a thin hiss.
   droplet(0,472,.095,.68);droplet(.093,715,.085,.45);
   ferment(.052,.27,7,387,.37);air(.036,.38,4550,1870,.32,.32);
   break;
  case 'poisonPulse':
   ferment(0,.31,15,289,.48);
   droplet(.047,226,.16,.53);droplet(.144,387,.118,.63);
   air(.098,.41,3730,1180,.53,.17,.61);
   ferment(.26,.21,9,587,.21);droplet(.355,870,.067,.17);
   break;
  case 'bleedMark':
   air(0,.135,1320,4410,.58,.34);air(.022,.159,3250,390,.79,.19);
   air(.03,.18,790,106,1.22,.11,.36);
   cracks(.036,6,.43);air(.109,.16,620,118,.76,.08,.37);
   break;
  case 'bleedPulse':
   // Three short cuts on the red streaks, then a wet, descending double beat.
   for(let i=0;i<3;i++){
    const t=i*.046;
    air(t,.094,3540-i*440,420,.72,.23,.45);
    air(t+.013,.15,867-i*156,118,1.15,.16,.35);
   }
   note(.041,89,.31,.52,66);note(.192,69,.26,.38,46);
   for(let i=0;i<13;i++){
    const at=.075+i*.018+noise()*.007;
    air(at,.032,1990+noise()*980,240,.66*(1-i/16),.05,.24);
   }
   air(.19,.19,435,92,.74,.1,.31);
   break;
  case 'flame':{
   // Turbulent roar beneath scattered crackles and embers.
   for(let i=0;i<10;i++)air(i*.087,.45,405+noise()*204,101,1.06-i*.068,.23,.32);
   air(0,1.16,1520,320,.54,.12);
   for(let i=0;i<46;i++){
    const t=(1+noise())*.53;
    air(t,.009+.03*Math.abs(noise()),3380+noise()*1860,530,(1-t*.76)*.91,.06);
   }
   break;}
  case 'ignition':
   air(0,.41,178,1070,1.2,.25,.39);air(.045,.48,2170,441,.69,.2);
   thump(.052,81,.62);cracks(.07,7,.52);break;
  case 'rime':
   air(0,.65,1770,4870,.49,.58);
   for(let i=0;i<8;i++){
    const f=1140+i*162+noise()*70;
    note(.018*i,f,.38,.15,-310);note(.018*i,f*1.52,.2,.079,-360);
   }
   break;
  case 'icebreak':
   // Deep fracture, then smaller fragments fall away.
   thump(0,141,.66);air(.012,.13,4640,880,1.11,.04);
   for(let i=0;i<22;i++){
    const t=i*i*.00115,f=1230+noise()*680+i*93,gain=1/(1+i*.13);
    air(t,.041,4100+noise()*1450,1150,gain,.02);
    note(t,f,.174,gain*.42,180);note(t,f*1.68,.21,gain*.23,53);
   }
   break;
  case 'arc':
   for(const [t,len] of [[0,.094],[.113,.052],[.202,.123]]){
    let v=0;
    layer(t,len,(s,x)=>{
     v+=tau*(730+420*noise()+230*Math.sin(93*s))/rate;
     return .49*Math.tanh(4*Math.sin(v))*(.5+.5*Math.cos(407*s))*(1-x);
    });
    air(t,len,4880,590,.94,.035);
   }
   break;
  case 'bolt':
   cracks(0,17,.89);air(0,.24,4340,185,1.07,.015);thump(.023,51,.94);
   for(let i=0;i<6;i++)air(.062+i*.106,.64,236+noise()*111,66,1.6-i*.21,.14,.26);
   break;
  case 'acid':
   air(0,.85,4750,1470,.46,.13);
   for(let i=0;i<23;i++){
    const f=220+Math.abs(noise())*720;
    layer((1+noise())*.36,.073,(t,x)=>.28*Math.sin(tau*f*t*(.68+x*.58))*Math.sin(Math.PI*x)**2);
   }
   break;
  case 'gust':
   air(0,.91,183,840,1.09,.34,.18);air(.14,.96,1710,154,.72,.27,.23);
   air(.24,.65,3530,731,.31,.36);break;
  case 'spellHit':
   thump(0,93,.75);air(.01,.18,1480,225,.67,.04);break;
  // Rogue: close, dry transients. No resonant metal or heavy impact tail.
  case 'rogueSleeve':
   for(let i=0;i<7;i++)air(.017*i,.058,1900+noise()*900,520,.38,.29);
   air(.018,.19,515,138,.52,.24);break;
  case 'rogueSlice':
   air(0,.145,660,4300,.62,.43);air(.042,.119,4120,580,.73,.18);
   air(.028,.155,950,172,.91,.41,.38);break;
  case 'rogueFlick':
   air(0,.051,3200,1150,.43,.06);
   air(.022,.23,4180,780,.45,.18,.28);
   layer(.018,.207,(t,x)=>.095*Math.sin(tau*t*(1980-650*x))*Math.sin(Math.PI*x)**2);
   break;
  case 'rogueSwarm':case 'rogueFan':{
   const count=name==='rogueFan'?7:12;
   for(let i=0;i<count;i++){
    const t=i*.31/count,high=3550+noise()*1200;
    air(t,.086,high,890,.48,.15,.31);
    air(t+.014,.095,1140+noise()*480,350,.37);
   }
   air(0,.43,420,1480,.51,.42);break;}
  case 'roguePierce':case 'rogueDeep':{
   // A small surface snap, a damped body, then a close cluster of wet clicks.
   const deep=name==='rogueDeep';
   air(0,.033,5100,1240,.49,.035);
   air(.005,.076,1830,320,.88,.04,.54);
   air(.013,deep ? .18:.123,575,105,.95,.065,.4);
   note(.008,deep?78:112,deep ? .21:.14,.49,124);
   for(let i=0;i<(deep?13:8);i++){
    const t=.012+i*.008+noise()*.003;
    air(t,.022+.014*Math.abs(noise()),830+noise()*500,245,.57,.055,.34);
    note(t+.003,180+noise()*88,.027,.25,350+noise()*210);
   }
   break;}
  case 'rogueFade':
   // A release of pressure and cloth settling, even for critical kills.
   air(0,.26,1520,380,.34,.38,.42);air(.078,.38,670,96,.51,.2);
   note(.044,89,.36,.19,58);break;
  case 'rogueShade':
   air(0,.39,310,2110,.52,.61,.31);air(.128,.41,1840,167,.46,.16,.3);
   for(const f of [163,170,247])layer(.055,.62,(t,x)=>
    .13*Math.sin(tau*f*t*(1.24-.33*x))*Math.sin(Math.PI*x)**2);
   break;
  case 'roguePowder':
   air(0,.059,1640,230,.8,.05);note(.004,93,.19,.32,153);
   air(.015,.52,680,194,.88,.16);air(.05,1.15,3560,394,.45,.13);
   for(let i=0;i<14;i++)air(.047+i*.039,.22,1800+noise()*1100,400,.27*(1-i/14),.31);
   break;
  case 'rogueBind':
   air(0,.32,510,2360,.34,.47,.28);
   for(const f of [291,295,438])layer(0,.58,(t,x)=>
    .17*Math.sin(tau*t*f*(.84+.17*x))*Math.sin(Math.PI*x)**2);
   break;
  case 'rogueSeal':
   for(const t of [0,.165]){
    note(t,73,.25,.38,47);air(t,.129,462,95,.56,.1,.42);
   }
   air(.045,.64,1400,176,.21,.45,.27);break;
  // Wrathnar: haft creak, broad air displacement, then the biting edge.
  case 'luteBass':case 'luteTreble':case 'luteHarmonic':{
   // Paired strings, short pick noise and the two low resonances of the soundboard.
   const bass=name==='luteBass',soft=name==='luteHarmonic',f=bass?146.832:soft?587.33:293.665;
   const duration=bass?1.18:soft?1.45:.91;
   air(0,.041,soft?2200:4700,810,soft?.08:.24,.03);
   note(0,185,.14,.19,14);note(.003,351,.09,.13);
   for(let k=1;k<=9;k++){
    const amp=Math.sin(.71*k)/k**(soft?1.95:1.23),hz=f*k*(1+.000056*k*k);
    const len=duration/(1+.22*(k-1));
    note(0,hz,len,amp,hz*.007);note(.006,hz*1.004,len,.48*amp,-hz*.003);
   }
   if(soft){air(0,.81,1280,3160,.058,.36);note(.087,f*2,1.18,.14);}
   break;
  }
  case 'luteStrike':
   thump(0,119,.52);air(0,.22,3100,510,.59,.045);
   note(.004,587.33,.43,.33,58);note(.016,880,.5,.21,-36);break;
  case 'axeGrip':
   air(0,.17,780,160,.92,.26);note(.008,146,.16,.23,85);
   steel(.032,338,.09);air(.073,.087,1920,450,.42);break;
  case 'axeArc':
   air(0,.42,210,740,2.9,.48,.58);air(.055,.29,480,2450,1.3,.42);
   air(.127,.21,3100,430,.79,.12);air(.153,.31,460,80,1.85);
   note(.122,83,.235,.19,180);break;
  case 'axeBite':
   air(0,.056,4700,910,.72,.018);cracks(.004,6,.41);
   thump(.009,71,.94);note(.01,154,.26,.47,126);
   air(.032,.21,1130,164,.83,.07);steel(.013,297,.24);
   note(.021,468,.46,.115);note(.025,473,.43,.09);break;
  case 'axeHook':
   for(let j=0;j<7;j++)air(.013*j,.064,2700-180*j,650,.53-j*.042,.04);
   steel(.015,394,.26);air(.04,.35,1230,136,1.02,.18);break;
  case 'axeRift':
   thump(0,48,1);cracks(.009,23,.6);air(.012,1.08,355,56,1.56,.04);
   for(let j=1;j<=8;j++)thump(.035*j+.007*noise(),68+j*7,.36/j);
   note(.02,62,.88,.42,45);break;
  case 'axeRampart':
   steel(0,216,.35);thump(.016,92,.62);steel(.093,322,.24);
   [146.83,220,440,663].forEach((f,j)=>note(.055+j*.025,f,.94,.24/(1+j*.6),8));break;
  case 'axeHorn':
   for(const f of [98,147])for(let j=1;j<=7;j++)
    note(.013*j,f*j,1.33,.42/Math.pow(j,.8),-f*j*.19);
   air(0,.83,790,185,.36,.27);note(.21,73.4,.91,.23);break;
  case 'axeOath':
   air(0,.57,290,1640,.5,.35);
   [293.66,440,587.33].forEach((f,j)=>chime(.073*j,f,.23-.036*j,1.15));break;
  // Foxfire motif centred on D, with a falling minor second and a bright third.
  case 'foxBreath':
   foxVoice(0,.89,277,293.66,.46,.22);air(0,.58,1350,3850,1.23,.31,.5);
   foxPearl(.09,1174.66,.89,.14);foxPearl(.182,1760,.65,.069);
   hum(.08,587.33,.56,.14,3);break;
  case 'foxPrayer':
   foxVoice(0,1.14,311.13,293.66,.6);foxVoice(.17,1.18,350,370,.31);
   foxPearl(.26,880,1.14,.19);break;
  case 'foxWisp':
   air(0,.58,3100,950,1.4,.24,.39);air(.07,.48,780,2650,.62,.25,.29);
   foxVoice(.02,.68,510,440,.34,.32);foxPearl(.124,1320,.8,.14);break;
  case 'foxVeil':
   for(let i=0;i<3;i++){
    air(i*.072,.43,2950-i*420,380,.92,.24,.36);
    foxVoice(i*.072,.48,460-i*45,197+i*32,.36);
   }
   break;
  case 'foxTouch':
   note(0,110,.46,.61,68);air(0,.4,1970,510,1.16,.08,.38);
   foxPearl(.025,880,1.17,.34);foxVoice(.018,1.05,311,293.66,.27);
   foxPearl(.135,1174.66,.91,.13);foxPearl(.24,1760,.79,.09);break;
  case 'foxNova':
   note(0,73.42,1.04,1,195);note(.04,146.83,.74,.48,41);
   air(0,.68,970,190,2.1,.07,.38);air(.01,.47,2230,610,.67,.11);
   foxVoice(.025,1.26,293.66,220,.49);hum(.12,146.83,.86,.16);
   for(let j=0;j<5;j++)foxPearl(.082*j+.03,[1174.66,932.33,880,1760,1480][j],1.18,.29-.042*j);break;
  case 'foxSpiral':
   air(0,.72,320,2600,1.2,.61,.29);foxVoice(0,.78,110,293.66,.52,.57);
   for(let i=0;i<4;i++)foxPearl(.09*i,[440,466.16,587.33,740][i],.57,.17+.04*i);
   break;
  case 'foxMark':
   foxPearl(0,932.33,.52,.41);foxPearl(.077,880,.93,.52);
   hum(.018,440,.42,.24);break;
  case 'foxBloom':
   // The mark flares at about 130 ms and settles in half a second.
   air(0,.49,480,1780,1.22,.29,.29);air(.11,.36,1960,290,.67,.08);
   foxVoice(0,.6,246,370,.49,.29);note(.12,146.83,.36,.55,66);
   foxPearl(.13,880,.69,.28);foxPearl(.2,1174.66,.61,.14);break;
  case 'foxBind':
   foxPearl(0,622.25,.52,.55);foxVoice(.025,.69,440,233.08,.64,.13);
   air(0,.22,2430,880,.85,.06);break;
  case 'foxGem':
   foxPearl(0,587.33,1,.57);hum(.02,293.66,.56,.19);
   foxPearl(.103,880,.83,.22);break;
  case 'foxGrace':
   foxVoice(0,1.18,370,440,.55,.37);foxVoice(.19,1.28,554.37,587.33,.34);
   foxPearl(.045,740,.93,.23);foxPearl(.24,880,1.12,.19);break;
  case 'foxDraw':
   air(0,.71,380,2250,1,.53,.33);foxVoice(0,.82,147,440,.47,.58);foxPearl(.32,1320,.88,.22);
   hum(.08,293.66,.68,.28);break;
  case 'foxCharm':
   foxVoice(0,1.28,466.16,440,.56);foxPearl(.16,1396.91,1.15,.18);foxVoice(.235,1.2,369.99,311.13,.43);
   foxVoice(.53,1.09,311.13,293.66,.36);foxPearl(.59,880,1,.23);break;
  case 'herbBrew':
   ferment(0,.3,15,550,.38);air(.01,.37,410,1720,.34,.34,.43);
   hum(.01,179,.38,.16,79);break;
  case 'herbMist':
   air(0,.43,490,3700,.52,.31,.4);air(.06,.36,3380,220,.43,.12,.49);
   ferment(.016,.23,9,782,.27);hum(0,289,.34,.22,-151);break;
  case 'herbSplash':
   note(0,96,.32,.55,143);air(0,.2,2200,320,.6,.04,.39);
   ferment(.008,.29,17,423,.49);air(.08,.38,5170,1040,.15,.2);break;
  case 'herbMark':
   droplet(0,624,.13,.51);note(.019,349.23,.48,.38,-24);
   note(.024,698.46,.34,.17);note(.039,1045,.25,.09);break;
  case 'herbFull':
   note(0,88,.79,.6,107);hum(.01,112,.74,.29,-28);hum(.04,153,.83,.23,-30);
   ferment(.025,.45,19,257,.35);air(.01,.65,2500,340,.29,.19,.35);break;
  case 'herbTick':
   ferment(0,.18,8,333,.46);air(0,.29,3620,915,.27,.06,.54);
   note(.03,124,.24,.25,48);break;
  case 'herbChant':
   murmur(0,.48,103,-15,.63);hum(.03,86,.61,.19,-10);break;
  case 'herbHex':
   air(0,.52,3700,360,.23,.19,.17);hum(0,147,.62,.28,-49);
   note(.018,211,.67,.34,73);note(.074,316,.53,.26,-35);
   note(.13,223,.64,.13,47);break;
  case 'herbRoot':
   // Roots tear through earth, followed by fibres tightening.
   thump(0,68,.51);
   for(let i=0;i<11;i++){
    const at=.025+.36*(i/11)**1.5;
    air(at,.045+.08*Math.abs(noise()),600+350*noise(),2300,.53,.035,.35);
    note(at,196+noise()*69,.18,.31,80);
   }
   air(.14,.55,560,2360,.3,.58,.22);break;
  case 'herbTether':
   for(let i=0;i<4;i++){
    const f=460+i*88;
    note(i*.052,f,.32,.31,117);note(i*.052,f*1.52,.25,.13);
    air(i*.052,.082,2790,470,.27,.035,.28);
   }
   hum(.02,246,.48,.22,-108);break;
  case 'herbSpore':
   for(let j=0;j<5;j++){
    const at=.043*j;
    air(at,.26,1600+j*650,640,.23,.24,.49);
    droplet(at,380+110*j,.097,.19);
   }
   cracks(.1,13,.12);break;
  case 'herbDart':
   air(0,.16,5100,740,.42,.06,.29);note(.004,524,.18,.27,560);
   air(.025,.19,830,3920,.29,.12,.33);break;
  case 'herbDraw':
   air(0,.46,2700,401,.36,.38,.35);hum(0,141,.42,.37,273);
   hum(.048,212,.43,.21,409);note(.31,586,.51,.22,-74);break;
  case 'herbSeal':
   for(const [i,f] of [196,293.66,392].entries()){
    note(.057*i,f,.81,.42,-14);note(.057*i,f*2,.47,.13);
   }
   air(.01,.52,770,3620,.25,.26,.38);break;
  case 'herbRebirth':
   note(0,61,.83,.49,89);air(0,.82,185,1770,.34,.42,.42);
   hum(.05,92,.86,.34,92);hum(.096,138,.92,.22,138);
   murmur(.15,.66,91,23,.31);hum(.45,370,.83,.13,14);break;
  case 'herbWilt':
   air(0,.65,2560,218,.29,.24,.35);hum(0,220,.6,.26,-158);
   ferment(.1,.52,12,231,.21);break;
  case 'herbRupture':
   thump(0,59,.57);air(.013,.42,1960,166,.59,.04,.27);
   ferment(.02,.53,32,341,.57);cracks(.056,15,.32);
   hum(.014,128,.84,.34,-63);murmur(.145,.52,98,-21,.24);break;
  case 'ravenWhisper':
   air(0,.45,670,3400,.45,.41,.45);air(.105,.47,4100,1200,.27,.3,.57);
   revenant(.025,.66,213,64,.31,.28);revenant(.094,.62,346,-55,.16,.23);break;
  case 'ravenShot':
   // The muzzle collapses inward; a high dissonant wail follows it.
   air(0,.13,3300,380,.9,.04,.48);note(0,79,.38,.87,240);
   revenant(.01,.3,770,-563,.67,.04);
   revenant(.052,.74,382,-116,.31,.16);hum(.061,324,.58,.1,-79);break;
  case 'ravenScythe':
   air(0,.36,610,3640,.65,.36,.45);air(.101,.24,2940,340,.49,.13);
   revenant(.015,.44,128,356,.42,.25);revenant(.09,.57,502,-303,.35,.16);break;
  case 'ravenPierce':
   note(0,84,.34,.71,132);air(0,.15,2450,255,.68,.046,.45);
   revenant(.006,.36,493,-344,.55,.05);air(.023,.3,1640,230,.38,.14);break;
  case 'ravenSeize':
   revenant(0,.87,468,-316,.5,.12);revenant(.045,1.04,566,-374,.32,.13);
   hum(.18,119,.76,.32,-47);air(.1,.72,1730,250,.42,.19,.36);break;
  case 'ravenRise':
   revenant(0,.73,116,246,.35,.4);revenant(.075,.79,178,309,.18,.31);
   air(0,.65,270,2140,.34,.57,.42);hum(.059,226,.82,.1,109);break;
  case 'ravenRose':
   air(0,.64,580,3200,.29,.3,.35);
   for(const [i,f] of [330,493,659,622].entries())hum(i*.095,f,.58,.22-i*.034,17);
   for(let j=0;j<10;j++)air(j*.047,.14,3700+800*noise(),1210,.18,.37);
   break;
  case 'ravenFire':
   air(0,.54,1480,115,.92,.12,.53);cracks(.005,13,.45);
   revenant(.045,.69,287,-186,.29,.12);note(.018,54,.56,.76,130);break;
  case 'ravenMark':
   revenant(0,.42,230,238,.45,.18);revenant(.08,.52,577,-119,.27,.125);
   hum(.04,482,.49,.14,-48);break;
  case 'houndHowl':
   houndVoice(.01,1.46,x=>135+174*Math.sin(Math.PI*x**.61)-65*x,x=>.34+.47*Math.sin(Math.PI*x),.29,.74);
   revenant(.19,1.65,210,83,.22,.29);air(0,1.5,810,211,.25,.17);break;
  case 'houndSnarl':
   houndVoice(0,.46,x=>62+34*Math.sin(x*Math.PI)+8*x,x=>.23+.31*x,1.15,.8);
   air(0,.47,590,310,.52,.13,.4);break;
  case 'houndBark':
   houndVoice(0,.326,x=>91+129*Math.sin(Math.PI*x**.54)-33*x,x=>.3+.7*Math.sin(Math.PI*x**.65),.83,.86);
   air(.026,.33,1770,320,.66,.07);note(.028,92,.25,.55,89);break;
  case 'houndRush':
   air(0,.32,453,2020,.67,.15,.49);air(.078,.26,2180,217,.62,.22);
   revenant(.014,.37,191,-109,.37,.15);break;
  case 'houndBite':
   air(0,.094,3120,850,.68,.035);cracks(.004,5,.36);
   note(0,89,.23,.86,167);air(.011,.172,980,232,.88,.06,.55);
   houndVoice(.016,.23,x=>129-58*x,x=>.48-.36*x,.98,.46);break;
  case 'houndLand':
   thump(0,52,.88);air(0,.57,750,121,.89,.078,.39);cracks(.033,10,.33);
   note(.032,42,.63,.67,41);revenant(.027,.62,227,-132,.29,.15);break;
  case 'houndPaws':
   for(const at of [0,.064]){
    note(at,114,.115,.48,97);air(at,.1,990,203,.78,.07);air(at,.062,3210,1510,.32,.09);
   }break;
  case 'houndHurt':
   houndVoice(0,.27,x=>166+158*Math.sin(Math.PI*x**.45)-54*x,x=>.59-.33*x,.58,.79);
   air(.04,.28,1220,467,.36);break;
  case 'houndFade':
   houndVoice(0,.71,x=>201+46*Math.sin(x*6)-103*x,x=>.55-.48*x,.43,.42);
   revenant(.097,1.22,344,-204,.44,.26);air(.19,.86,1430,251,.29,.27);break;
  case 'soulRise':
   air(0,.29,510,4450,.45,.33,.49);
   soul(.017,.33,125,590,.55,.23);soul(.062,.46,285,880,.18);
   hum(.09,438,.42,.078,9);break;
  case 'soulDive':
   air(0,.32,3300,320,.63,.25,.58);
   soul(.01,.29,825,148,.49,.19);soul(.045,.43,490,220,.3);
   hum(.046,334,.45,.09,-9);break;
  case 'soulTouch':
   // A hollow, pressure-like release, without a metal or flesh impact.
   air(0,.17,2200,185,.68,.055,.55);
   soul(0,.19,414,74,.85,.052);soul(.016,.38,660,329,.31,.065);
   note(.007,96,.27,.64,21);break;
  case 'soulKindle':
   air(0,.29,560,1840,.36,.44);
   soul(.006,.31,167,330,.45,.32);hum(.04,215,.31,.22,9);
   hum(.019,428,.36,.115,19);break;
  case 'soulFade':
   air(0,.52,1620,217,.41,.29,.4);
   soul(.015,.45,337,111,.33,.19);
   hum(.046,218,.65,.13,-56);hum(.095,328,.71,.083,-92);break;
  case 'soulVeil':
   air(0,.53,290,2400,.35,.62,.39);air(.14,.51,2380,214,.44,.22);
   hum(0,142,.62,.42,-38);hum(.058,215,.61,.23,-49);
   soul(.15,.69,662,167,.16,.18);break;
  case 'soulSever':
   soul(.005,.36,295,57,.8,.19);soul(.023,.38,1040,208,.37,.16);
   air(0,.35,3100,270,.64,.14,.58);
   note(.065,66,.43,.68,91);hum(.06,224,.75,.18,-59);break;
  case 'soulBloom':
   for(const [i,f] of [220,330,440,660].entries()){
    soul(.046*i,.43,f*.83,f,.27,.26);hum(.046*i,f+2,.69,.105,-3);
   }
   air(.03,.46,480,1750,.18,.52);break;
  case 'soulPulse':
   for(const at of [0,.143]){
    note(at,69,.32,.93,107);soul(at,.28,231,110,.41,.084);
    air(at,.21,830,195,.52,.09);
   }
   hum(.057,152,.41,.17,16);break;
  case 'soulDraw':
   air(0,.54,240,2150,.43,.55,.45);
   soul(.015,.48,82,331,.36,.48);hum(.06,299,.56,.125,36);
   soul(.2,.51,313,666,.15,.28);break;
  // Cynthia: a clear steel edge over a softer, pitched psychic resonance.
  case 'lionBlade':
   air(0,.21,530,4250,.81,.38);air(.052,.18,3460,390,.68,.24);
   layer(.039,.19,(t,x)=>.19*Math.sin(tau*(1470*t-1630*t*t))*Math.sin(Math.PI*x)**2);
   for(const [f,g] of [[735,.21],[1480,.13],[2513,.09],[4120,.055]])note(.076,f,.4,g,73);
   break;
  case 'lionContact':
   air(0,.083,5800,1010,.58,.03);air(.008,.174,770,150,.85,.06);
   note(.012,101,.25,.51,125);
   for(const [f,g] of [[490,.23],[983,.18],[2190,.12],[3530,.09]])note(.013,f,.42,g,-28);
   break;
  case 'lionFocus':
   air(0,.4,970,3350,.27,.37,.35);
   for(const f of [246.94,370,739.99])hum(0,f,.39,.14,32);
   break;
  case 'lionCrown':
   for(const [i,f] of [246.94,370,493.88,739.99].entries()){
    note(.061*i,f,.81,.22,-38);hum(.035*i,1.004*f,.86,.09,-2);
   }
   air(.065,.64,550,2240,.31,.42);break;
  case 'lionRoar':
   // A low, irregular growl under the mane and the blood-lion proc.
   for(const f of [73,78,147])layer(0,.78,(t,x)=>{
    const p=tau*f*t*(1.24-.32*x)+.36*Math.sin(96*t);
    return .24*Math.sin(p+1.6*Math.sin(2*p))*(.75+.25*Math.sin(127*t))*Math.sin(Math.PI*x)**1.3;
   });
   air(.055,.73,735,130,.64,.24,.29);air(.11,.57,2490,740,.33,.18);break;
  case 'lionPush':
   note(.013,79,.48,.6,187);air(0,.42,1100,128,.91,.06,.41);
   air(.024,.41,3970,740,.47,.14);note(.064,245,.56,.19,170);break;
  case 'lionPull':
   layer(0,.39,(t,x)=>.3*Math.sin(tau*t*(114+196*x))*Math.sin(Math.PI*x*x));
   air(0,.47,470,2450,.74,.61,.25);air(.075,.38,3150,477,.41,.56);
   note(.302,88,.26,.38,90);break;
  case 'lionThread':
   // Pluck, snap, and two halves of a string ringing out of tune.
   air(0,.038,5330,1520,.65,.04);
   for(const f of [659,665,1322,1975])note(0,f,.55,.19,340);
   for(const f of [328,371])note(.038,f,.62,.24,104);break;
  case 'lionDrift':
   air(0,.32,490,2410,.55,.39,.27);air(.076,.29,3200,346,.54,.31);
   for(const f of [415,421])layer(.02,.36,(t,x)=>
    .16*Math.sin(tau*t*f*(1.32-.41*x))*Math.sin(Math.PI*x)**2);
   break;
  case 'tideDrop':
   droplet(0,624,.135,.62);droplet(.065,1080,.105,.28);
   note(.055,1174.66,.52,.093,-69);air(0,.2,2200,630,.18);break;
  case 'tideCascade':
   // Falling column, low splash at the foot, then turbulent water and spray.
   air(0,.28,4500,530,.67,.57,.45);
   air(.026,.34,1300,145,1.04,.42,.34);
   layer(0,.185,(t,x)=>.21*Math.sin(tau*t*(460-184*x))*Math.sin(Math.PI*x)**2);
   air(.122,.52,352,78,1.32,.07,.44);note(.131,69,.47,.53,118);
   air(.125,.54,1550,390,.84,.065);air(.15,.97,5230,1050,.44,.16);
   for(let i=0;i<23;i++)air(.14+i*.035,.21,630+430*noise(),180,.62*(1-i/23),.16,.38);
   spray(.136,.89,142,.29);spray(.37,.79,60,.21,1.27);
   break;
  case 'tideStream':
   air(0,.53,1030,2950,.29,.35);air(.09,.55,720,228,.43,.18,.39);
   spray(0,.64,74,.18);break;
  case 'tideSurf':
   air(0,.88,175,445,.87,.34,.44);air(.12,.91,540,137,.73,.24);
   air(.23,1.09,2680,580,.47,.13);air(.36,.99,5750,1840,.26,.09);
   spray(.29,.76,97,.17);break;
  case 'tideDraw':
   air(0,.61,2650,370,.53,.41,.27);
   air(.07,.54,1340,145,.71,.45,.35);
   for(let i=0;i<39;i++){
    const x=i/39;
    droplet(.4*x,1390-1110*x+noise()*114,.068,.075+.12*x);
   }
   break;
  case 'tideBlade':
   air(0,.23,380,3150,.84,.37,.48);air(.058,.18,4530,510,.56,.31);
   spray(.066,.22,29,.24,1.19);break;
  case 'tideSplash':
   air(0,.084,2480,390,.61,.054);
   air(.017,.215,570,112,.98,.08,.43);note(.017,112,.18,.39,65);
   spray(.012,.32,47,.33,.89);break;
  case 'tideWind':
   air(0,.54,300,1460,.62,.38,.25);air(.105,.61,2120,287,.51,.25,.45);
   air(.13,.46,5080,1240,.18,.25);
   layer(.014,.51,(t,x)=>.12*Math.sin(tau*t*(564+75*Math.sin(Math.PI*x)))*Math.sin(Math.PI*x)**3);
   break;
  case 'tideBloom':
   for(const [at,f] of [[0,392],[.093,587.33],[.21,783.99]]){
    droplet(at,f,.11,.19);
    hum(at,f,.97,.11,3);hum(at+.054,f*1.007,.89,.064,-4);
   }
   air(.036,.9,690,2500,.18,.42);spray(.2,.78,31,.09);break;
  case 'scimitar':
   // Curved sweep with a brief singing edge as the blade passes.
   air(0,.21,430,2950,.92,.43);air(.06,.21,3800,510,.59,.23);
   layer(.04,.215,(t,x)=>.16*Math.sin(tau*(1820*t-2700*t*t))*Math.sin(Math.PI*x)**3);
   note(.098,105,.22,.29,128);break;
  case 'outlawCoin':
   // Spinning coin: inharmonic ringing, flutter, then a soft catch.
   for(const [f,g] of [[1262,.31],[2120,.14],[3195,.09],[4403,.034]]){
    layer(0,.59,(t,x)=>g*Math.sin(tau*f*t+.21*Math.sin(tau*18*t))*
     (.71+.29*Math.cos(tau*t*(27-18*t)))*Math.exp(-5*x));
   }
   air(0,.044,5300,1400,.26);note(.24,949,.32,.15,14);air(.24,.07,2250,670,.25);break;
  case 'hookLock':
   for(const t of [0,.062]){
    air(t,.045,4900,970,.52,.06);note(t,380+5200*t,.071,.36,105);
    note(t+.005,1810,.089,.16);
   }
   note(.065,121,.105,.41,100);break;
  case 'hookFlight':
   thump(0,116,.61);air(.018,.31,3520,710,.61,.13);
   for(let i=0;i<13;i++){
    const t=.021+i*.011+i*i*.00098;
    air(t,.02,4320,2110,.38,.02);note(t,1270-55*i,.032,.17,120);
   }
   break;
  case 'hookReel':
   // Take up slack, accelerating ratchet, abrupt stop.
   layer(0,.32,(t,x)=>Math.sin(tau*(112*t+453*t*t)+.54*Math.sin(194*t))*.23*Math.sin(Math.PI*x));
   air(0,.36,620,3150,.46,.47);
   for(let i=0;i<14;i++){
    const t=i*(.033-.00095*i);
    air(t,.026,2520+110*i,1090,.48,.05);note(t,430+i*31,.039,.21);
   }
   note(.304,129,.14,.43,98);air(.305,.1,2650,430,.6);break;
  case 'bladeCatch':
   steel(0,787,.43);note(.006,274,.29,.46,71);
   air(.027,.18,4900,980,.47,.23);note(.08,1105,.36,.13,264);break;
  case 'outlawDrain':
   for(let i=0;i<3;i++)layer(i*.064,.34,(t,x)=>
    .25*Math.sin(tau*((193+i*76)*t+875*t*t))*Math.sin(Math.PI*x)**2);
   air(0,.44,730,3190,.32,.47);break;
  case 'dreamBreath':
   air(0,.59,760,2350,.23,.46,.23);air(.08,.51,2500,740,.13,.34,.34);
   hum(0,294,.54,.085,55);break;
  case 'dreamVoice':
   hum(0,391.99,1.14,.21,-24);hum(.08,393.8,1.26,.16,-28);
   hum(.29,293.66,1.18,.13,-7);air(.05,1.3,1610,820,.09,.4);break;
  case 'dreamMirror':
   for(let i=0;i<4;i++){
    const f=[880,659.25,932.33,440][i];
    note(i*.108,f,.79,.26/(1+i*.6),-18);note(i*.108+.05,f*2.01,.54,.056);
   }
   air(.04,.73,3900,970,.09,.25);break;
  case 'dreamPull':
   hum(0,196,.65,.31,-117);hum(.06,201,.7,.21,-127);
   air(0,.7,1800,320,.28,.34,.28);note(.26,82,.68,.25,37);break;
  case 'dreamTouch':
   note(0,147,.54,.36,120);note(.022,440,.44,.085,-16);
   air(0,.31,1200,230,.35,.09);break;
  case 'dreamMark':
   note(0,587.33,.88,.35,-14);note(.012,1175,.53,.11);
   hum(.015,293.66,.67,.16,6);note(.19,585,.64,.07);break;
  case 'dreamMadness':
   // The two earlier pitches fracture into a falling tritone and a distant choir.
   for(const [at,f] of [[0,880],[.18,622.25],[.54,440]]){
    note(at,f,1.24,.28);note(at+.026,f*.991,1.35,.18);
    note(at+.12,f*2,.59,.045);
   }
   hum(0,311.13,1.78,.16,-35);hum(.09,309,1.85,.16,-45);
   hum(.14,146.83,1.78,.18,-8);air(0,1.59,2190,550,.12,.24);
   break;
  case 'zagPip':
   // Short arc into a tuned, glassy overtone. Pitch is fixed by the attained tier.
   air(0,.055,6200,1800,.18,.03);
   note(.008,370,.40,.57,-93);note(.011,740,.28,.25,-155);note(.017,1113,.16,.10);
   break;
  case 'zagOmen':
   // Two distant impacts behind a falling, beating minor second.
   thump(0,56,.65);thump(.38,47,.82);cracks(.36,9,.20);
   air(.02,1.74,480,62,.72,.25);
   for(const f of [73.4,146.8,155.56,220.2]){
    layer(.04,1.7,(t,x)=>{
     const p=tau*f*t*(1.065-.094*x);
     return .21*Math.sin(p+.45*Math.sin(2*p))*Math.min(1,x*9)*(1-x*x)**2;
    });
   }
   break;
  case 'zagCoil':
   layer(0,.39,(t,x)=>Math.sin(tau*(95*t+350*t*t)+(1+2*x)*Math.sin(tau*101*t))*
    Math.sin(Math.PI*x)*(.47+.22*Math.cos(tau*(12*t+37*t*t))));
   air(.04,.34,840,4300,.38,.52);cracks(.09,6,.18);
   break;
  case 'zagDischarge':
   for(const t of [0,.034,.098]){
    air(t,.093,5700,570,.52,.015);
    note(t,165,.135,.35,960);
   }
   cracks(.018,12,.48);thump(.024,76,.74);air(.08,.75,800,90,.48);
   break;
  case 'zagFlux':
   for(const f of [134,138,268])layer(0,.87,(t,x)=>
    Math.sin(tau*f*t*(1.84-x*.72)+1.2*Math.sin(tau*57*t))*.26*Math.sin(Math.PI*x)**2);
   air(0,.74,3400,240,.53,.36);note(.41,68,.51,.56,100);
   break;
  case 'zagRain':
   air(0,1.51,2900,1600,.2,.22);
   for(let i=0;i<76;i++){
    const t=.04+i*.014;
    note(t,950+620*noise(),.052,.13*(1-t*.8),-410);
    air(t,.035,4800,2500,.12*(1-t*.8));
   }
   break;
  case 'folio':
   air(0,.21,1100,4550,.65,.32);air(.064,.19,4020,630,.64,.55);
   for(let i=0;i<6;i++)air(.104+.018*i,.033,1750+noise()*700,650,.53,.1);
   air(.184,.081,610,190,.74);break;
  case 'murmur':case 'murmurHigh':{
   // Breathy, unvoiced syllables with drifting vowel resonances.
   const shift=name==='murmur'?1:1.28;
   for(const [start,len,open] of [[0,.35,1],[.23,.44,.61],[.55,.48,.84]]){
    air(start,len,620*shift*open,335*shift,.85,.36,.13);
    air(start,len,1220*shift,1770*shift*open,.51,.21,.15);
    air(start+.04,len*.85,2640,3980,.23,.43);
   }
   break;}
  case 'wraith':
   for(const f of [204,211,309,414]){
    layer(0,1.32,(t,x)=>Math.sin(tau*f*t*(1+.16*x-.32*x*x)+.61*Math.sin(31*t))
     *Math.sin(Math.PI*x)**2*(1-x)*.22);
   }
   air(.08,1.15,1110,290,.41,.34,.18);break;
  case 'abyss':
   for(const f of [52,78,80,109,155]){
    layer(0,1.62,(t,x)=>Math.sin(tau*f*t*(1-.13*x)+.21*Math.sin(18*t))
     *Math.min(1,x*7)*(1-x)**2*.27);
   }
   air(.07,1.35,274,98,.58,.27,.19);break;
  case 'hex':
   air(0,.58,260,1740,.71,.65,.25);air(.09,.53,2370,190,.53,.25);
   note(.077,131,.48,.42,276);note(.1,137,.43,.32,294);break;
  case 'voidHit':
   thump(0,62,.93);air(0,.42,1080,123,.95,.052,.21);
   note(.016,103,.65,.37,234);note(.044,107,.7,.29,286);break;
  case 'heal':case 'reclaim':{
   // A soft rising breath and water drops settle into a sustained vowel.
   // Soul drain carries the same resolution to the receiving end of the ray.
   const drain=name==='reclaim',start=drain ? .37:.025,root=drain?196:294;
   if(drain){
    air(0,.51,390,1580,.42,.62,.28);
    for(const f of [126,132])layer(0,.46,(t,x)=>
     .18*Math.sin(tau*f*t*(.82+.37*x))*Math.sin(Math.PI*x)**2);
   }
   air(start,.65,560,2140,.19,.31,.35);
   for(const [delay,ratio,gain] of [[0,1,.28],[.083,1.5,.21],[.164,2,.14]]){
    layer(start+delay,.83,(t,x)=>{
     const phase=tau*root*ratio*(t-.007*(1-Math.exp(-t/.052)));
     const envelope=(1-Math.exp(-t/.032))*(1-x)**2.7;
     return gain*envelope*(Math.sin(phase)+.28*Math.sin(phase*2.004)+.12*Math.sin(phase*3));
    });
   }
   for(const [delay,ratio] of [[.013,1.5],[.123,2.5],[.23,3]]){
    layer(start+delay,.16,(t,x)=>.14*Math.sin(tau*root*ratio*t*(.8+.47*x))
     *Math.sin(Math.PI*Math.sqrt(x))**2*(1-x)**2);
   }
   break;}
  case 'fetter':
   for(let i=0;i<4;i++){
    air(i*.067,.155,2100-i*350,240,.76,.1,.22);
    note(.018+i*.067,183-i*29,.21,.34,173);
   }break;
  case 'tension':
   // Short fibre creaks under a rising leather rub.
   air(0,.26,410,1580,.5,.48);
   for(let i=0;i<9;i++)air(i*.018,.03,640+95*i,330,.41,.07);
   break;
  case 'string':
   air(0,.041,2700,570,.63,.06);
   for(let h=1;h<=7;h++)note(0,162*h,.34/(1+h*.24),.54/h,48*h);
   air(.013,.1,550,190,.4);break;
  case 'flight':
   air(0,.31,980,4360,.75,.22);air(.055,.27,3800,450,.57,.19);break;
  case 'flesh':case 'deepHit':{
   // Damped body hit, short tearing noise and irregular soft pops. No ringing tail.
   const deep=name==='deepHit';
   thump(0,deep?54:79,.96);
   air(0,.056,2370,315,1.2,.04);air(.014,.127,970,188,1.02,.09);
   for(let i=0;i<(deep?13:8);i++){
    const start=.009+i*.009+noise()*.004;
    air(start,.018+.013*Math.abs(noise()),1320+noise()*850,270,.73/(1+i*.12),.05);
    note(start,150+noise()*65,.037,.19,270+noise()*110);
   }
   if(deep)thump(.063,69,.44);
   break;}
  case 'brush':
   for(let i=0;i<8;i++)air(i*.026,.083,2740+noise()*1330,380,.45,.24);
   air(.01,.28,440,160,.74);break;
  case 'roots':
   air(0,.092,860,210,.73,.07);thump(.036,114,.63);
   for(let i=0;i<7;i++)air(i*i*.004,.044,1450+noise()*690,400,.61,.06);
   break;
  case 'hiss':
   air(0,.59,1800,5200,.57,.18);air(.05,.71,4900,540,.42,.23);break;
  case 'breath':
   air(0,.58,560,1450,.68,.51);air(.17,.5,1650,330,.51,.19);break;
  case 'softFall':
   air(0,.46,770,174,.74,.28);thump(.16,71,.88);air(.19,.22,1230,330,.62);break;
  case 'edge':
   air(0,.145,1440,5650,.76,.26);air(.035,.15,3900,670,.63,.16);
   note(.033,1720,.18,.25,790);note(.038,3470,.12,.13,1580);break;
  case 'needle':
   air(0,.16,4700,820,.85,.05);note(.006,1180,.165,.41,2370);
   note(.018,2550,.22,.23,340);thump(.018,138,.62);break;
  case 'slip':
   air(0,.28,320,2700,.9,.58);air(.086,.27,2350,170,.86,.34);
   air(.15,.27,4700,1050,.36,.22);note(.086,86,.32,.25,230);break;
  case 'smoke':
   thump(0,81,.78);cracks(0,7,.4);
   air(.012,.96,2540,310,.94,.05);air(.045,.72,5500,2450,.33,.12);break;
  case 'veil':
   air(0,.49,3300,220,.52,.22);air(.063,.51,320,2450,.61,.32);
   for(const f of [392,405,784])note(.045,f,.68,.14,-210);break;
  case 'pulse':
   thump(0,61,.86);thump(.154,78,.48);note(.015,102,.68,.25,41);break;
  case 'maul':
   air(0,.32,460,128,.78,.4);steel(.045,266,.19);air(.071,.17,2230,540,.44,.36);break;
  case 'anvil':
   thump(0,64,1);steel(.008,213,.64);cracks(.018,7,.5);note(.044,97,.49,.42,72);break;
  case 'buckler':
   steel(0,368,.63);air(0,.1,4100,650,.95,.04);thump(.02,104,.86);steel(.072,550,.28);break;
  case 'belfry':
   // Bronze bell with a minor third and a slowly beating upper partial.
   for(const [ratio,gain] of [[.5,.27],[1,.49],[1.19,.21],[1.51,.17],[2,.31],[2.007,.19],[2.73,.1],[4.1,.09]])
    note(0,392*ratio,1.92/(1+.16*ratio),gain);
   air(0,.064,2700,510,.46,.01);break;
  case 'choir':
   for(const f of [196,294,392,494]){
    layer(0,1.52,(t,x)=>{
     const phase=tau*t*f+.18*Math.sin(t*29);
     return (.18*Math.sin(phase)+.11*Math.sin(phase*2.006)+.045*Math.sin(phase*3))
      *Math.min(1,x*6)*(1-x)**2;
    });
   }
   air(0,1.12,420,1950,.16,.4);break;
  case 'halo':
   air(0,.65,420,3920,.44,.4);
   [784,1175,1568,1976,2350].forEach((f,i)=>chime(.048*i,f,.26-i*.038,.89));break;
  case 'draw':air(0,.27,700,4100,.5,.37);steel(.06,665,.12);break;
  case 'slash':air(0,.265,380,2250,1,.28);air(.035,.21,1900,6100,.36,.21);note(.047,240,.18,.09,650);break;
  case 'sweep':air(0,.5,1610,210,.82,.35);air(.04,.35,4500,800,.3,.3);air(.15,.42,510,115,.8,.22);break;
  case 'hit':thump(0,94,.85);steel(.006,425,.4);cracks(.012,6,.35);break;
  case 'critical':thump(0,62,1);steel(0,756,.76);cracks(.01,12,.6);thump(.049,83,.45);break;
  case 'magic':note(0,135,.47,.59,680);air(0,.32,2600,370,.8);chime(.025,874,.24);break;
  case 'miss':air(0,.31,1320,300,1,.29);air(.04,.19,4600,990,.39,.42);break;
  case 'guard':steel(0,512,.52);thump(0,148,.52);steel(.086,786,.23);break;
  case 'glass':cracks(0,16,.7);for(let i=0;i<10;i++)chime(i*i*.004,1350+noise()*870,.19/(1+i*.26),.4);break;
  case 'stone':case 'grass':case 'metal':case 'dirt':
   // Heel contact, then a quieter toe scuff.
   thump(0,104,.38);air(.004,.085,1850,460,.61);
   air(.063,.105,1150,350,.36,.32);
   if(name==='metal')steel(.004,320,.32);
   if(name==='stone')cracks(.018,5,.39);
   if(name==='grass')air(0,.21,4900,1200,.48,.3);
   if(name==='dirt')air(.035,.19,2600,400,.27);
   break;
  case 'shield':case 'revive':case 'win':case 'loss':case 'level':{
   const chord={shield:[440,659,988],revive:[392,494,587,784,1175],win:[294,440,587,740,880],loss:[293,220,146],level:[523,659,784,1047]}[name];
   air(0,1.22,350,1900,.38,.38);
   chord.forEach((f,i)=>chime(i*(name==='loss' ? 0.22:.085),f,.32,1.38));break;}
  case 'charge':air(0,.59,145,960,.8,.62);note(0,88,.62,.38,-55);note(.08,164,.53,.16,-78);break;
  case 'quake':thump(0,52,1);thump(.08,74,.58);air(0,1.26,290,70,2.4,.08);cracks(.05,19,.6);break;
  case 'thunder':cracks(0,25,1);air(.01,.59,3400,211,.48,.01);thump(.026,65,1);air(.09,1.27,390,74,2,.08);break;
  case 'blood':thump(0,71,.46);thump(.13,83,.25);air(0,.43,930,265,.71);cracks(.03,9,.4);break;
  case 'fall':air(0,.46,770,174,.74,.28);thump(.16,71,.88);steel(.2,255,.21);break;
  case 'call':for(const f of [146.83,220,293.66])for(let j=1;j<=6;j++)note(.025*j,f*j,.94,.27/j,-f*j*.14);air(0,.8,1200,240,.25);break;
  case 'turn':chime(0,660,.34,.5);chime(.091,990,.27,.58);break;
  case 'tick':note(0,800,.115,.44);air(0,.048,4000,1850,.65);break;
  case 'select':steel(0,807,.36);chime(.045,1318,.22,.27);break;
  default:throw Error('Unknown SFX '+name);
 }
 // Diffuse the last syllable offline so repeated casts only play cached buffers.
 if(name.startsWith('fox')){
  // Unequal delay lines and two all-pass filters blur the early echoes.
  const tail=name==='foxBloom'||name==='foxBind'?.56:.93;
  end=Math.min(a.length,end+Math.round(tail*rate));
  const room=new Float32Array(end);
  for(const n of [1193,1559,1777,2081]){
   const line=new Float32Array(n);
   let soft=0;
   for(let i=0,j=0;i<end;i++,j=j+1===n?0:j+1){
    soft+=.66*(line[j]-soft);
    room[i]+=.22*soft;
    line[j]=a[i]+.74*soft;
   }
  }
  for(const n of [493,229]){
   const line=new Float32Array(n);
   for(let i=0,j=0;i<end;i++,j=j+1===n?0:j+1){
    const echo=line[j]-.6*room[i];
    line[j]=room[i]+.6*echo;
    room[i]=echo;
   }
  }
  for(let i=0;i<end;i++)a[i]=(a[i]+room[i])*Math.min(1,(end-i)/3200);
 }
 const buffer=ctx.createBuffer(1,end,rate),out=buffer.getChannelData(0);
 let peak=.015;
 for(let i=0;i<end;i++)peak=Math.max(peak,Math.abs(a[i]));
 // Short early reflections, with no live reverb processor.
 for(let i=0;i<end;i++)out[i]=.78*Math.tanh(1.6*(a[i]+.13*(a[i-1089]||0)+.08*(a[i-1997]||0))/peak);
 return buffer;
}
const defaults={master:80,combat:80,ui:60,alerts:70,music:35,ambient:40,mute:false,grunts:true,quiet:true,notify:true,weather:true,dayNight:true};
const key='rote.audio.v1',settings={...defaults};
try{
 const saved=JSON.parse(localStorage.getItem(key));
 for(const [k,v] of Object.entries(defaults))if(typeof saved?.[k]===typeof v)settings[k]=typeof v==='boolean'?saved[k]:Math.min(100,Math.max(0,saved[k]));
}catch{}
root.RemnantWeather?.configure(settings);
const clamp=x=>Math.min(1,Math.max(-1,x));
const pan=u=>clamp(((u?.x??10)-10)/13);
const fighter=u=>u?.classId==='Fighter'&&!u.companionId;
const heavy=new Set(['strike','break','quake','dusk','armybreaker','thunderbreak','bloodstorm']);
const support=new Set(['golden','wind','rally','iron-aegis','blood-pact','counter','ascendance']);
// A sound recipe can layer several instruments at distinct pitches and offsets.
const releases={
 attack:[['slash',.54]],strike:[['slash',.72,.79],['sweep',.36,1.3]],
 combo:[['slash',.57,1.32],['draw',.25,1.2,.04]],
 bleed:[['slash',.58,1.14],['blood',.35,1.3,.06]],
 sweep:[['sweep',.78,1.1],['slash',.44,1,.068]],
 break:[['sweep',.64,.88],['slash',.55,.71]],
 quake:[['sweep',.52,.74],['stone',.48,.65]],
 dusk:[['charge',.44,.63],['slash',.66,.88],['magic',.26,.65,.09]],
 thunderbreak:[['slash',.7,.85],['glass',.32,1.4]],
 bloodstorm:[['sweep',.6],['slash',.63,1.33,.05],['sweep',.45,1.2,.14]],
 armybreaker:[['draw',.54,1.22],['slash',.64,1.09],['sweep',.47,.96,.08]],
 wind:[['sweep',.28,1.21],['turn',.18,1.2]],
 golden:[['guard',.52,1.04],['shield',.31,.93]],
 rally:[['call',.49],['sweep',.31,.77]],
 counter:[['guard',.4,1.22],['select',.36,.8,.075]],
 'iron-aegis':[['guard',.52,.76],['charge',.4,1.33]],
 'blood-pact':[['blood',.61,.89],['magic',.3,.66,.085]],
 ascendance:[['call',.51,1.34],['shield',.39,.74],['quake',.28,1.2]],
 riposte:[['guard',.61],['slash',.48,1.25,.04]]
};
const impacts={
 strike:[['guard',.45,.86]],bleed:[['blood',.57]],sweep:[['draw',.39,.82]],
 break:[['guard',.54,.67],['glass',.35,.7]],quake:[['quake',.91],['stone',.57,.82,.15]],
 dusk:[['magic',.44,.7],['guard',.43,.74]],thunderbreak:[['thunder',.91],['critical',.36,1.16,.08]],
 bloodstorm:[['blood',.68],['sweep',.49,.84,.06]],armybreaker:[['critical',.46,.87],['quake',.58,1.13]],
 rally:[['guard',.29,.77]],ascendance:[['level',.32,.78]],combo:[['guard',.32,1.35]]
};
const paladin=u=>u?.classId==='Paladin'&&!u.companionId;
const paladinCues={
 attack:{travel:[['maul',.55]],impact:[['anvil',.45,1.12]]},
 smite:{effort:true,travel:[['maul',.68],['halo',.29]],impact:[['anvil',.59],['belfry',.33,1.5]]},
 shield:{cast:[['guard',.31]],travel:[['buckler',.46]],impact:[['choir',.25]]},
 bash:{effort:true,travel:[['sweep',.47,1.31]],impact:[['buckler',.81,.85],['stone',.45,.78]]},
 judgment:{cast:[['belfry',.3]],travel:[['halo',.52,.75]],impact:[['thunder',.52,1.2],['belfry',.45,.75]]},
 leap:{transit:[['sweep',.57,.78],['halo',.34]],effort:true,travel:[['maul',.52,.82]],impact:[['quake',.7],['buckler',.51,.78]]},
 verdict:{travel:[['maul',.6,1.17],['charge',.32]],impact:[['anvil',.62,.83],['halo',.42,1.33]]},
 'divine-blessing':{cast:[['choir',.39]],travel:[['belfry',.33,1.5],['halo',.36,1,.1]]},
 radiance:{cast:[['charge',.39]],travel:[['sweep',.54],['halo',.41]],impact:[['belfry',.5],['magic',.39]]},
 heavenhammer:{effort:true,cast:[['belfry',.33,.75]],travel:[['maul',.74,.8]],impact:[['anvil',.8,.71],['quake',.46,1.19,.08]]},
 'protection-seal':{cast:[['choir',.32]],travel:[['guard',.43,.78]],impact:[['belfry',.33],['belfry',.25,1.5,.13]]},
 sanctuary:{cast:[['belfry',.37]],travel:[['sweep',.45,.86],['halo',.44]],impact:[['choir',.45,.75]]},
 edict:{travel:[['maul',.47,1.19]],impact:[['buckler',.55,1.18],['belfry',.39,1,.065]]},
 purelight:{cast:[['choir',.25,1.5]],travel:[['halo',.47,1.33],['turn',.19,1.5,.12]]},
 sunlight:{cast:[['choir',.35]],travel:[['halo',.5,.9]],impact:[['magic',.44],['belfry',.35,1.5]]},
 'divine-sentence':{effort:true,cast:[['belfry',.4,.67]],travel:[['maul',.62,.76],['charge',.3]],impact:[['anvil',.66],['thunder',.48,.8,.07]]},
 'celestial-dome':{cast:[['belfry',.31]],travel:[['halo',.44,.75]],impact:[['guard',.37,.78],['choir',.47]]},
 dragonquake:{effort:true,cast:[['charge',.45,.8]],travel:[['maul',.57],['call',.38,.74]],impact:[['quake',.8,.81],['anvil',.49,.75],['belfry',.41,.5,.13]]}
};
const rogue=u=>u?.classId==='Rogue'&&!u.companionId;
const rogueCues={
 attack:{travel:[['rogueSlice',.42,1.21]]},
 dagger:{travel:[['rogueFlick',.47]]},
 evasion:{cast:[['rogueSleeve',.28]],travel:[['rogueShade',.37,1.37]]},
 finisher:{cast:[['rogueSeal',.18,1.37]],travel:[['rogueFlick',.4,.91],['rogueFlick',.23,1.32,.067]]},
 step:{travel:[['rogueSleeve',.41,.92],['rogueSleeve',.32,1.18,.136]]},
 backstab:{cast:[['rogueShade',.19,1.27]],travel:[['rogueSlice',.38,.79]]},
 enchant:{cast:[['rogueSleeve',.22]],travel:[['rogueBind',.34,1.15],['rogueBind',.24,1.51,.094]]},
 assassinate:{transit:[['rogueShade',.34,.91]],cast:[['rogueSleeve',.14,.79]],effort:true,
  travel:[['rogueSlice',.31,1.29],['rogueSlice',.28,.94,.08]]},
 mirage:{cast:[['rogueBind',.2,.87]],travel:[['rogueShade',.31,.87],['rogueShade',.22,1.21,.1]]},
 storm:{cast:[['rogueSleeve',.26]],travel:[['rogueSwarm',.61]]},
 opportunist:{travel:[['rogueSlice',.48,.92],['rogueSlice',.31,1.34,.082]]},
 smoke:{cast:[['rogueSleeve',.24]],travel:[['rogueFlick',.29,.7]],impact:[['roguePowder',.62]]},
 'poison-twin':{travel:[['rogueSlice',.4,1.22],['rogueSlice',.39,.99,.09]],second:[['roguePierce',.41,1.22,.09]]},
 'void-step':{transit:[['rogueShade',.42,1.25]],travel:[['rogueSleeve',.2,1.34]]},
 'blade-fan':{travel:[['rogueFan',.56,1.12]]},
 heartbreak:{cast:[['rogueSeal',.29,1.11]],travel:[['rogueSlice',.45,.76]]},
 'death-seal':{cast:[['rogueShade',.23,.87]],travel:[['rogueSeal',.42]]}
};
const ranger=u=>u?.classId==='Ranger'&&!u.companionId;
const arrow=[['string',.55],['flight',.46,1,.023]];
const rangerCues={
 attack:{travel:arrow},
 shot:{travel:[...arrow,['breath',.26,1.41]]},
 snare:{cast:[['brush',.28]],travel:[['miss',.34,1.22]],trigger:[['roots',.57,1.32]]},
 retreat:{cast:[],transit:[['brush',.42],['slip',.47,1.17]],travel:[['breath',.23,1.4]]},
 pierce:{travel:[['string',.69,.85],['flight',.62,1.36,.02]]},
 thorns:{cast:[['roots',.22]],travel:[['brush',.41,1.34]],trigger:[['roots',.53],['brush',.46,1.21]]},
 hawkeye:{cast:[['breath',.38]],travel:[['flight',.29,.75],['brush',.22,1.37]]},
 rain:{travel:[['string',.51],['flight',.47,.83],['flight',.41,1.3,.076],['flight',.38,1.1,.14]]},
 volley:{travel:[...arrow,['sweep',.46,1.21],['flight',.48,1.47,.074]]},
 tempest:{effort:true,travel:[...arrow,['slip',.38,.89]],impact:[['smoke',.42,1.4]]},
 twin:{travel:arrow,second:[['string',.49,1.22],['flight',.43,1.32,.014]]},
 starpursuit:{cast:[['brush',.28]],travel:[['slip',.37,1.19],['breath',.29]]},
 venomtrap:{cast:[['hiss',.21]],travel:[['brush',.34,.86]],trigger:[['roots',.38],['hiss',.52]]},
 smokecloud:{cast:[['brush',.21]],travel:[['miss',.4,.82]],impact:[['smoke',.69,.9]]},
 ragearrow:{effort:true,cast:[['tension',.41],['pulse',.37]],travel:[['string',.65,.74],['flight',.57,.93]]},
 soulbreak:{cast:[['breath',.35]],travel:[['veil',.36,.76],['tension',.29,.83]]},
 remnantbow:{cast:[['pulse',.36]],travel:[['breath',.44,.85],['veil',.32,1.27]]},
 sovereign:{effort:true,cast:[['tension',.41,.8],['breath',.35]],travel:[['string',.72,.7],['sweep',.39,.85],['flight',.58,1.28,.042]]}
};
const warlock=u=>u?.classId==='Warlock'&&!u.companionId;
const soulRecovery=new Set(['drain','lifesteal','soulReap','soulFurnace','soulBind']);
const warlockCues={
 attack:{travel:[['hex',.49,1.27]]},
 drain:{chant:true,travel:[['hex',.56,.84]]},
 armor:{cast:[['pulse',.39]],travel:[['fetter',.43,.81]],impact:[['abyss',.27,1.24]]},
 chain:{travel:[['slip',.42,.82]],impact:[['fetter',.66],['hex',.28,.69]]},
 curse:{chant:true,travel:[['veil',.41,.76]],impact:[['wraith',.42,1.31]]},
 harvest:{chant:true,cast:[['abyss',.34]],travel:[['sweep',.51,.77],['hex',.35]]},
 convert:{cast:[['pulse',.43]],travel:[['hex',.41,1.42],['breath',.27,.84]]},
 eclipse:{chant:true,travel:[['abyss',.55,.91]],impact:[['wraith',.38,.84]]},
 sunder:{travel:[['sweep',.54,1.18],['hex',.42]],impact:[['fetter',.34,1.4]]},
 apocalypse:{chant:true,cast:[['pulse',.45]],travel:[['wraith',.43,.77],['abyss',.52]],impact:[['blood',.46,.71]]},
 soulpursuit:{travel:[['wraith',.43,1.39],['hex',.39,1.34]]},
 nightdemon:{chant:true,travel:[['wraith',.59],['wraith',.31,.74,.14]],impact:[['abyss',.42]]},
 soulreaper:{travel:[['sweep',.56,.81],['wraith',.41,1.22]],impact:[['pulse',.37]]},
 soulfurnace:{chant:true,cast:[['blood',.3]],travel:[['abyss',.41,1.18],['smoke',.36,.72]]},
 reversal:{chant:true,travel:[['slip',.44,.74],['hex',.49,.81]],impact:[['abyss',.43,1.4]]},
 indeterminate:{travel:[['hex',.48,1.29],['hex',.39,.83,.083]],impact:[['fetter',.32,1.48]]},
 demonward:{chant:true,travel:[['slip',.4,.76]],impact:[['fetter',.44,.79],['abyss',.45]]},
 bloodeclipse:{chant:true,cast:[['pulse',.42,.83]],travel:[['wraith',.44,.91],['hex',.47]],impact:[['blood',.45,.82]]}
};
const wizard=u=>u?.classId==='Wizard'&&!u.companionId;
const wizardCues={
 attack:{cast:[['charge',.19,1.51]],travel:[['magic',.43,1.28]]},
 fire:{cast:[['flame',.28,1.44]],travel:[['ignition',.54]],impact:[['flame',.61]]},
 shield:{cast:[['rime',.28]],travel:[['icebreak',.32,1.38]],impact:[['rime',.36,.72]]},
 frost:{cast:[['rime',.32]],travel:[['flight',.37,1.24]],impact:[['icebreak',.69]]},
 meteor:{effort:true,cast:[['flame',.32]],travel:[['gust',.55,1.18]],impact:[['quake',.73],['flame',.61,.86]]},
 shock:{cast:[['arc',.29,1.56]],travel:[['bolt',.54,1.36]],impact:[['arc',.61]]},
 'poison-pool':{cast:[['acid',.27,1.52]],travel:[['slip',.4]],impact:[['acid',.64],['hiss',.36,.91]]},
 fireball:{cast:[['ignition',.39]],travel:[['sweep',.53]],impact:[['ignition',.6,.86],['flame',.56,1.12]]},
 gale:{cast:[['breath',.32]],travel:[['gust',.69],['sweep',.4,1.22,.085]]},
 mastery:{cast:[['charge',.35]],travel:[['halo',.45,.79],['magic',.32,.84]]},
 greatfire:{effort:true,cast:[['flame',.45]],travel:[['ignition',.59,.76]],impact:[['quake',.53,1.14],['flame',.75,.78]]},
 iceprison:{cast:[['rime',.39,.8]],travel:[['gust',.42,1.36]],impact:[['icebreak',.68,.79],['icebreak',.36,1.28,.106]]},
 fortified:{cast:[['charge',.25]],travel:[['rime',.47,1.11]],impact:[['icebreak',.33,1.24]]},
 exorcism:{cast:[['charge',.36]],travel:[['magic',.51,1.26]],impact:[['halo',.43],['arc',.32,1.42]]},
 fangshards:{cast:[['rime',.44]],wave:[['flight',.28,1.55],['icebreak',.41,1.42,.045]]},
 thundernova:{effort:true,cast:[['arc',.41,.87]],travel:[['bolt',.84]],impact:[['arc',.58,1.1],['arc',.43,.76,.137]]},
 blink:{transit:[['slip',.59],['rime',.28,1.24]],travel:[['halo',.27,1.29]]},
 goldbind:{cast:[['charge',.26]],travel:[['magic',.39]],impact:[['fetter',.52],['belfry',.39,1.2]]}
};
const sativa=u=>u?.companionId==='sativa'&&!u.sativaReanimated;
// Keep the four notes in tune across repeats, even at double speed.
const venomPitch=[1,1.189207,1.498307,1.887749];
// Semitones from D4. Negative notes use the lower course of the lute.
const carlia=u=>u?.companionId==='carlia';
const luteScore={
 attack:[[0],[7,12]],dissonance:[[-5,0],[6,7,13,12]],
 courage:[[-12,-5],[0,4,7,12]],serenity:[[4,7],[9,7,4,12]],
 shelter:[[-7,0],[5,9,12,17]],concerto:[[-12,-5,0],[4,7,12,16,19]],
 lifeline:[[-3,4],[9,12,16]],resonance:[[0,7],[12,7,12]],
 delay:[[7,4],[0,7,9]],tuning:[[-5,2],[7,14,7,19]],
 guidance:[[2,5],[9,12,14,21]],duet:[[0,4],[7,12,4,9]],
 coda:[[-12,-5,0],[12,9,7,4,0]]
};
// Syncopated answer in two groups of three, timed from the arrival of the melody.
const luteCadences={
 concerto:[12,16,19,21,19,16,12],lifeline:[9,12,16,9,4],
 resonance:[0,7,12,7,0],delay:[4,7,9,7,4],
 tuning:[7,14,19,14,7],guidance:[9,14,17,21,14],
 duet:[4,12,7,16,9,19,12],coda:[12,9,7,4,0,-5,0]
};
const luteReplies={lifeline:[9,16],delay:[7,4,0],guidance:[14,21],resonance:[12,7],duet:[4,7,12],tuning:[7,14],coda:[0,7,12,19]};
const wrathnar=u=>u?.companionId==='wrathnar';
const axeCues={
 attack:{cast:[['axeGrip',.26]],travel:[['axeArc',.55]],impact:[['axeBite',.65]]},
 dance:{cast:[['axeGrip',.34,.91]],travel:[['axeArc',.6,1.24],['axeArc',.51,.91,.145]],impact:[['axeBite',.59,.95]]},
 guard:{cast:[['axeGrip',.31,.77]],travel:[['axeRampart',.55]],impact:[['axeOath',.22,.83]]},
 blessing:{cast:[['axeHorn',.31,1.25]],travel:[['axeOath',.46]]},
 suppress:{cast:[['axeGrip',.36,.82]],travel:[['axeArc',.56,.82]],impact:[['axeHook',.44,.84],['axeBite',.51,.86]]},
 fate:{cast:[['axeHorn',.32]],transit:[['axeArc',.46,.78]],travel:[['axeArc',.63,1.07]],impact:[['axeBite',.74,.77],['axeRift',.39,1.23,.03]]},
 vanguard:{cast:[['axeRampart',.33,1.18]],travel:[['axeOath',.4,.74]]},
 hamstring:{cast:[['axeGrip',.29,1.2]],travel:[['axeArc',.47,1.35]],impact:[['axeBite',.62,1.14],['axeHook',.26,.71,.06]]},
 line:{cast:[['axeHorn',.26,1.48]],travel:[['axeRampart',.47,.93],['axeOath',.24,1.06,.075]]},
 disarm:{cast:[['axeGrip',.32]],travel:[['axeArc',.47,1.19]],impact:[['axeHook',.51,1.31],['axeBite',.54,.97,.025]]},
 crash:{cast:[['axeGrip',.38,.71]],travel:[['axeHorn',.32,.85]],impact:[['axeRift',.78,.86,.32]]},
 sovereign:{cast:[['axeRampart',.46,.72]],travel:[['axeHorn',.56,.97]],impact:[['axeOath',.28,.7],['axeRift',.34,1.25]]}
};
const herbalCues={
 attack:{cast:[['herbBrew',.22,1.38]],travel:[['herbMist',.41,1.25]]},
 poison:{cast:[['herbBrew',.42,.91]],travel:[['herbMist',.56,.86],['herbHex',.26,1.23]]},
 curse:{cast:[['herbChant',.4]],travel:[['herbHex',.41,.91]]},
 vines:{cast:[['herbChant',.33,1.06]],travel:[['herbRoot',.33,1.38]],impact:[['herbRoot',.58,.82]]},
 bind:{cast:[['herbChant',.39,.98]],travel:[['herbTether',.46,.82]]},
 parasite:{cast:[['herbBrew',.3,.87]],travel:[['herbSpore',.5,1.08]]},
 'spore-transfer':{cast:[['herbBrew',.34,1.18]],travel:[['herbSpore',.5,.74],['herbMist',.23,1.24,.08]]},
 needle:{cast:[['herbBrew',.33,1.6]],travel:[['herbDart',.56,1.22],['herbDart',.49,.92,.066]]},
 seal:{cast:[['herbChant',.33,1.09]],travel:[['herbDraw',.28,1.28]]},
 raise:{cast:[['herbChant',.46,.91],['herbHex',.22,.82]],travel:[['herbDraw',.39,.86]]},
 renew:{cast:[['herbChant',.32],['herbBrew',.21]],travel:[['herbMist',.42,1.04]],impact:[['herbSpore',.43,.85]]},
 final:{cast:[['herbChant',.51,.88],['herbHex',.34,.76]],
  travel:[['herbMist',.44,1.25],['herbMist',.47,1,.071],['herbMist',.5,.77,.142]],
  impact:[['herbHex',.48,.71]]}
};
const irisha=u=>u?.companionId==='irisha';
// Each phase is scheduled from the same combat animation as the visual.
// Tuples are instrument, gain, pitch ratio, optional offset in seconds.
const foxCues={
 attack:{cast:[['foxBreath',.31]],travel:[['foxWisp',.35]],impact:[['foxTouch',.49]]},
 line:{cast:[['foxBreath',.37,1.26]],travel:[['foxVeil',.45,1.26]],impact:[['foxTouch',.52,.75],['foxBind',.19,1.5,.08]]},
 warmth:{cast:[['foxPrayer',.32]],travel:[['foxBreath',.23,1.5]],impact:[['foxGem',.27,.75]]},
 steps:{cast:[['foxBreath',.32,.75]],travel:[['foxWisp',.36,.84]],impact:[['foxTouch',.41,.7937]]},
 burst:{cast:[['foxBreath',.36],['foxGem',.17,.75]],travel:[['foxWisp',.43,.75]],impact:[['foxNova',.57]]},
 blessing:{cast:[['foxPrayer',.33,1.333]],travel:[['foxWisp',.21,1.333]]},
 souls:{cast:[['foxPrayer',.29,.75]],travel:[['foxSpiral',.35,.75]],impact:[['foxNova',.49,1.26]]},
 blink:{transit:[['foxVeil',.38,1.5]],cast:[['foxGem',.26,1.5]],travel:[['foxBreath',.22,1.26]]},
 fan:{cast:[['foxBreath',.36,1.5]],travel:[['foxVeil',.48]],impact:[['foxTouch',.44,1.26],['foxTouch',.22,1.5,.083]]},
 vortex:{cast:[['foxBreath',.36,.75],['foxPrayer',.25]],travel:[['foxSpiral',.47]],impact:[['foxNova',.63,.89]]},
 charm:{cast:[['foxPrayer',.37]],travel:[['foxWisp',.27,1.5]],impact:[['foxTouch',.34]]},
 claw:{cast:[['foxPrayer',.34,.75],['foxGem',.18]],travel:[['foxVeil',.43,.89],['foxSpiral',.25]],
  impact:[['foxTouch',.41,1.5],['foxTouch',.43,1.26,.081],['foxNova',.61,1,.175]]}
};
const samaira=u=>u?.companionId==='samaira';
const hound=u=>u?.species==='soulHound';
const ravenCues={
 melee:{travel:[['ravenScythe',.52,1.17]]},
 ranged:{travel:[['ravenShot',.49,1.18]]},
 shot:{cast:[['ravenWhisper',.32,.93]],travel:[['ravenShot',.6,.95],['ravenRise',.21,1.44,.05]]},
 rose:{cast:[['ravenWhisper',.23,1.39]],travel:[['ravenRose',.45]],impact:[['ravenRise',.24,1.23]]},
 summon:{cast:[['ravenWhisper',.37,.76]],travel:[['ravenSeize',.43,.82]]},
 slash:{transit:[['ravenWhisper',.38,1.47]],travel:[['ravenScythe',.63,.83],['ravenScythe',.32,1.26,.12]]},
 burst:{cast:[['ravenWhisper',.31,.78]],travel:[['ravenShot',.63,.73]],impact:[['ravenFire',.61,.84]]},
 'hunt-order':{cast:[['ravenMark',.36,1.23]],travel:[['ravenShot',.55,1.05]]},
 guide:{cast:[['ravenWhisper',.28,1.25]],travel:[['ravenShot',.5,1.36],['ravenRise',.24,1.5,.084]]},
 landing:{cast:[['ravenWhisper',.33,.93]],travel:[['ravenMark',.4,.91]]},
 cross:{cast:[['ravenSeize',.25,1.47]],travel:[['ravenShot',.55,1.12],['ravenScythe',.31,1.46,.08]]},
 bind:{cast:[['ravenRose',.24,.88]],travel:[['ravenWhisper',.29,1.24]]},
 final:{cast:[['ravenSeize',.35,.88],['ravenWhisper',.27,1.17]],travel:[['ravenShot',.69,.68],['ravenScythe',.42,1.15,.078]],
  impact:[['ravenFire',.48,1.22],['ravenSeize',.42,.76,.05]]}
};
const soulGap=(root.RemnantVFX?.volleyInterval??90)/1000;
const robin=u=>u?.companionId==='robin';
const soulCues={
 attack:{travel:[['soulRise',.46],['soulDive',.48,1,soulGap]]},
 twin:{cast:[['soulKindle',.25]],travel:[['soulRise',.42,1.35],['soulDive',.39,1.38,soulGap]]},
 step:{transit:[['soulFade',.41,1.34]],cast:[['soulKindle',.24,1.35]],travel:[['soulDraw',.35,1.5]]},
 darkblade:{cast:[['soulVeil',.26,1.2]],travel:[['soulDive',.45,.78],['soulSever',.32,1.27,.091]]},
 hide:{cast:[['soulFade',.32,1.54]],travel:[['soulVeil',.47,.91]]},
 dance:{cast:[['soulKindle',.35,1.16]],travel:[['soulRise',.36,.87],['soulDraw',.27,1.3,.08]],
  impact:[['soulDive',.32,1.28],['soulRise',.36,1.25,.117],['soulDive',.37,.93,.234],['soulBloom',.27,1.12,.38]]},
 bloodseal:{cast:[['soulPulse',.39,1.16]],travel:[['soulRise',.42,.86],['soulDive',.49,.91,soulGap]]},
 dart:{cast:[['soulPulse',.26,1.53]],travel:[['soulRise',.39,1.72],['soulFade',.27,1.45,.073]]},
 shadow:{cast:[['soulKindle',.35,.78]],travel:[['soulVeil',.43,.96]]},
 pulse:{cast:[['soulPulse',.47]],travel:[['soulDive',.41,1.15],['soulPulse',.39,.87,.124]]},
 pursuit:{cast:[['soulPulse',.29,1.35]],travel:[['soulKindle',.27,1.16]]},
 final:{cast:[['soulDraw',.45,1.64]],travel:[['soulRise',.42,.83],['soulDive',.41,.81,.054],['soulSever',.63,.9,.139]]}
};
const cynthia=u=>u?.companionId==='cynthia';
const lionCues={
 attack:{travel:[['lionBlade',.56]]},
 echo:{cast:[['lionFocus',.25,1.26]],travel:[['lionBlade',.46,1.26],['lionBlade',.35,1.06,.067],['lionBlade',.29,.91,.135]]},
 force:{cast:[['lionFocus',.41]]},
 swap:{cast:[['lionFocus',.33,1.3]],travel:[['lionDrift',.34]]},
 pincer:{cast:[['lionFocus',.34]],travel:[['lionBlade',.56,.81],['lionBlade',.37,1.26,.117]]},
 aegis:{cast:[['lionFocus',.34,.91]],travel:[['lionCrown',.53,.89]]},
 sworddash:{cast:[['lionFocus',.35,1.22]],travel:[['lionBlade',.6,.84],['lionPush',.41,1.41,.064]]},
 bloodslash:{cast:[['lionRoar',.26,1.32]],travel:[['lionBlade',.61,.78],['lionBlade',.46,1.13,.102]]},
 confluence:{cast:[['lionFocus',.37,.79]],travel:[['lionPull',.45,.93]]},
 lionfist:{cast:[['lionFocus',.26]],travel:[['lionRoar',.48,1.27],['lionPush',.33,1.34,.19]]},
 liondance:{cast:[['lionRoar',.37]],travel:[['lionBlade',.53,.84],['lionBlade',.42,1.14,.08],['lionBlade',.4,1.3,.16],['lionPush',.37,.85,.22]]},
 goldmane:{cast:[['lionFocus',.34,.71]],travel:[['lionRoar',.55,.87],['lionCrown',.44,1.01,.126]]}
};
// Render once per source sample. The sword keeps the original attack contour
// with a rolled-off edge and increasingly diffuse, darker reflections.
function swordEcho(ctx,dry){
 const input=dry.getChannelData(0),buffer=ctx.createBuffer(1,input.length+Math.ceil(.55*rate),rate);
 const out=buffer.getChannelData(0);
 let lo=0,body=0,far=0;
 const taps=[[.069,.19],[.112,.28],[.178,.17],[.253,.14],[.324,.105],[.412,.067],[.514,.037]]
  .map(([time,level])=>[Math.round(time*rate),level]);
 for(let i=0;i<input.length;i++){
  lo+=.41*(input[i]-lo);body+=.41*(lo-body);far+=.23*(body-far);
  out[i]+=.79*body;
  for(const [delay,level] of taps)out[i+delay]+=level*far;
 }
 return buffer;
}
const fleurdelys=u=>u?.companionId==='fleurdelys';
const tideCues={
 attack:{travel:[['tideBlade',.45,1.15]]},
 tide:{cast:[['tideStream',.28,1.42]],travel:[['tideBlade',.56,.9],['tideSurf',.3,1.42]]},
 step:{transit:[['tideWind',.42,1.24],['tideStream',.27,1.54]],travel:[['tideBlade',.24,1.48]]},
 wind:{cast:[['tideWind',.26,1.38]],travel:[['tideBlade',.36,1.54],['tideWind',.38,1.76,.051],['tideBlade',.29,1.25,.115]]},
 reflux:{cast:[['tideDraw',.26,1.56]]},
 rebirth:{cast:[['tideWind',.24,.91]],travel:[['tideStream',.33,.87]]},
 tidewind:{cast:[['tideWind',.33,.81]],travel:[['tideSurf',.49,1.13],['tideBlade',.35,1.26,.07]]},
 edge:{cast:[['tideDraw',.33,1.42]],travel:[['tideBlade',.61,.78],['tideBlade',.35,1.21,.083]]},
 inscribe:{cast:[['tideDrop',.25,1.32]],travel:[['tideDraw',.41,1.13]]},
 undertow:{cast:[['tideSurf',.28,1.55]],travel:[['tideBlade',.42],['tideDraw',.46,1.06,.06]]},
 accord:{cast:[['tideStream',.27,1.26]],travel:[['tideWind',.3,1.12]]},
 twin:{cast:[['tideSurf',.36,1.43]],travel:[['tideBlade',.59,.92]]}
};
const tideEffects={
 waterMark:['tideDrop',.46],waterHarmony:['tideBloom',.16,1.26],
 lifeFlow:['tideBloom',.39,1.06],tideWave:['tideSurf',.23,1.51],
 tideAccord:['tideBloom',.29,1.33],tideUndertow:['tideDraw',.25,.86]
};
const bruno=u=>u?.companionId==='bruno';
const brunoCues={
 attack:{cast:[['draw',.17,1.25]],travel:[['scimitar',.58]]},
 flank:{travel:[['scimitar',.48,1.22],['scimitar',.55,.94,.094]],transit:[['slip',.51,1.18]]},
 challenge:{cast:[['outlawCoin',.48]],travel:[['brush',.24,1.26]],impact:[['outlawCoin',.34,.75],['pulse',.22]]},
 disarm:{cast:[['draw',.24,1.38]],travel:[['scimitar',.49,1.32]],impact:[['edge',.28,.84]]},
 hook:{cast:[['hookLock',.54]],travel:[['hookFlight',.65]],transit:[['bladeCatch',.48,.68],['slip',.39,1.11]]},
 heist:{cast:[['outlawCoin',.36,1.14]],travel:[['scimitar',.43,1.54],['scimitar',.46,1.29,.078],['scimitar',.53,1.03,.155]],impact:[['outlawCoin',.28,1.29,.07]]},
 escape:{travel:[['scimitar',.58,.91]],transit:[['hookLock',.34,1.32],['slip',.45,.88]]},
 siphon:{cast:[['tension',.24,1.25]],travel:[['scimitar',.51,1.08]]},
 taunt:{cast:[['edge',.31]],travel:[['flight',.32,1.44]],impact:[['pulse',.47,.88],['bladeCatch',.27,.75]]},
 feint:{cast:[['brush',.24]],travel:[['flight',.34,.9]],impact:[['smoke',.68,.88]]},
 shatter:{cast:[['draw',.33,.71]],travel:[['scimitar',.69,.72]],impact:[['deepHit',.41,.85]]},
 riposte:{cast:[['draw',.32]],travel:[['scimitar',.35,1.23],['edge',.27,1.14,.077]],impact:[['bladeCatch',.32,.83]]}
};
// Reaction sounds are separate from the initial cast. Only play on confirmed procs.
const brunoFX={
 'bruno-opportunity':[['hookLock',.37,1.43],['outlawCoin',.26,1.2,.08]],
 'bruno-pressure':[['pulse',.31,.83],['edge',.17,.82]],
 'bruno-opening':[['edge',.31,1.33],['outlawCoin',.19,1.45,.035]],
 'bruno-taunt':[['outlawCoin',.32],['outlawCoin',.27,1.26,.12]],
 'bruno-shatter':[['glass',.46,.72],['bladeCatch',.42,.62]],
 'bruno-riposte':[['bladeCatch',.62],['scimitar',.51,1.34,.096],['needle',.4,.92,.19]]
};
const anastasia=u=>u?.companionId==='anastasia'||!!u?.basic?.mindBasic;
const dreamCues={
 attack:{cast:[['dreamBreath',.23,1.42]],travel:[['dreamMirror',.17,1.33]]},
 lock:{cast:[['dreamBreath',.26]],travel:[['dreamVoice',.17,1.31]],impact:[['dreamMirror',.3,.88]]},
 charm:{cast:[['dreamVoice',.28,1.12]],travel:[['dreamBreath',.23,1.24]],impact:[['dreamVoice',.21,1.5]]},
 veil:{cast:[['dreamBreath',.25,.87]],impact:[['dreamVoice',.23],['dreamMirror',.18,1.5,.12]]},
 prison:{cast:[['dreamPull',.27]],travel:[['dreamBreath',.26,.84]],impact:[['dreamVoice',.29,.75],['dreamMirror',.21,.75,.13]]},
 push:{cast:[['dreamBreath',.29,1.17]],travel:[['dreamPull',.4,1.3]],impact:[['dreamVoice',.19,.88]]},
 nightmare:{cast:[['dreamMirror',.29]],travel:[['dreamPull',.25,.92]],impact:[['dreamMirror',.26,.69,.08]]},
 burden:{cast:[['dreamBreath',.25,.72]],impact:[['dreamPull',.33,.71],['dreamTouch',.26,.78,.31]]},
 chaos:{cast:[['dreamVoice',.24,.96]],travel:[['dreamMirror',.27,1.22]],impact:[['dreamVoice',.22,.7],['dreamMirror',.19,.81,.12]]},
 speech:{cast:[['dreamVoice',.24,1.4]],travel:[['dreamBreath',.33,.91]],impact:[['dreamPull',.37,1.65]]},
 memory:{cast:[['dreamMirror',.23,1.12]],travel:[['dreamPull',.28,1.36]]},
 'memory-copy':{cast:[['dreamMirror',.26,.9]],travel:[['dreamVoice',.25,1.33]]},
 surrogate:{cast:[['dreamVoice',.22,.76]],impact:[['dreamBreath',.27,.72],['dreamVoice',.24,1.02,.14]]}
};
const dreamFX={
 'anastasia-insight':['dreamMirror',.24,1.55],
 'anastasia-dread':['dreamBreath',.21,.81],
 'anastasia-memory':['dreamMirror',.28,1.41],
 'anastasia-surrogate':['dreamPull',.25,1.39]
};
// Offset the attacks by a few milliseconds so simultaneous ticks remain audible.
const ailmentSounds={
 __proto__:null,
 burn:{mark:'burnMark',pulse:'burnPulse',applyGain:.32,tickGain:.43,delay:.074},
 poison:{mark:'poisonMark',pulse:'poisonPulse',applyGain:.26,tickGain:.35,delay:.037},
 bleed:{mark:'bleedMark',pulse:'bleedPulse',applyGain:.31,tickGain:.36,delay:0}
};
const prioritySounds=new Set([...Object.values(ailmentSounds).flatMap(s=>[s.mark,s.pulse]),'foxMark','foxBloom','foxCharm','herbMark','herbFull','herbRupture','herbRebirth','houndBite','houndLand','houndFade','ravenSeize','tideCascade','zagPip','zagOmen','dreamMark','dreamMadness']);
const zagreus=u=>u?.companionId==='zagreus'||!!u?.basic?.electricCharge;
const chargePitch=[1,1.12246,1.25992,1.49831,1.68179,2];
const zagreusCues={
 attack:{cast:[['draw',.19]],travel:[['slash',.45,1.12],['arc',.29,1.41,.06]],impact:[['edge',.29]]},
 shock:{cast:[['zagCoil',.49]],travel:[['gust',.39,1.33]],impact:[['zagDischarge',.8,.83],['thunder',.48,.88,.07]]},
 armor:{cast:[['zagCoil',.34,.83]],impact:[['shield',.47,.85],['arc',.32,1.22,.13]]},
 windblade:{cast:[['arc',.31]],travel:[['sweep',.51],['gust',.51,1.3]],impact:[['bolt',.52,1.24]]},
 rain:{cast:[['gust',.29,.87]],travel:[['zagRain',.44]],impact:[['thunder',.23,.83],['halo',.29,1.38,.12]]},
 storm:{cast:[['zagCoil',.34,.9]],travel:[['gust',.6,.74],['arc',.44,.9,.07]],impact:[['zagDischarge',.54,1.13]]},
 'storm-ring':{cast:[['pulse',.33]],travel:[['gust',.37]],impact:[['zagFlux',.48,1.28],['arc',.36,.74,.14]]},
 thunderfield:{cast:[['thunder',.32,.73]],travel:[['zagCoil',.35,1.4]]},
 chain:{cast:[['zagCoil',.42,1.3]],impact:[['arc',.45,1.16],['arc',.3,1.49,.14]]},
 step:{cast:[['arc',.28,1.7]],dash:[['slip',.53,1.32],['bolt',.43,1.63]],impact:[['zagDischarge',.32,1.72]]},
 beam:{cast:[['zagCoil',.49,.83]],travel:[['bolt',.61,.85]],impact:[['zagDischarge',.64,.74],['thunder',.53,1.1,.09]]},
 tempest:{cast:[['zagFlux',.46,.83]],impact:[['gust',.45,.68],['thunder',.47,.76,.16]]},
 magnet:{cast:[['zagCoil',.43,.72]],travel:[['zagFlux',.53]],impact:[['zagDischarge',.57,.92]]}
};
// These follow actual secondary strikes, including the field's next-turn pulse.
const zagreusFX={
 'zagreus-chain':['bolt',.44,1.47],'zagreus-ring':['halo',.29,1.36],
 'zagreus-step':['pulse',.31,1.48],'zagreus-storm-hit':['zagDischarge',.41,1.28],
 'zagreus-thunderfield':['bolt',.73,.76],'zagreus-tempest':['zagDischarge',.51,1.08],
 'zagreus-magnet':['fetter',.45,.81]
};
// Each phrase is keyed by the actual move, never by an icon's position.
const southCues={
 stoneMother:{attack:['Bristle','Gale','Rupture'],slam:['Core','Thunder','Rupture'],rock:['Glass','Gale','Rupture'],core:['Glass','Core','Prism']},
 stoneChild:{attack:['Bristle','Gale','Piston'],rush:['Bristle','Hooves','Rupture'],slam:['Bristle','Glass','Rupture'],armor:['Glass','Bark','Prism']},
 stormWolf:{attack:['Snarl','Gale','Jaws'],claw:['Snarl','Arc','Bolt'],pounce:['Arc','Snarl','Jaws','Gale'],howl:['Coil','Howl','Arc']},
 emberBoar:{attack:['Bristle','Gale','Tusk'],charge:['Bristle','Tusk','Rupture','Hooves'],stomp:['Hooves','Bristle','Rupture'],armor:['Bristle','Bark','Tusk']},
 riftEye:{attack:['Iris','Orb','Glass'],rain:['Prism','Shower','Glass'],focus:['Iris','Laser','Glass'],sweep:['Prism','Sweep','Thunder'],ward:['Iris','Prism','Glass']},
 thunderGuard:{attack:['Servo','Gale','Piston'],slam:['Servo','Coil','Thunder'],bolt:['Coil','Bolt','Piston'],core:['Servo','Core','Bolt']}
};
const coastPhrases={
 cutlass:[['Haunt',.86,.26],['Cut',.72,.57],['Carapace',.75,.46]],
 anchor:[['Chain',.8,.46],['Surge',.87,.48],['Chain',.72,.6]],
 salvo:[['Spine',.58,.36],['Cannon',1.38,.51],['Cannon',.81,.75]],
 lantern:[['Haunt',.86,.32],['Bell',.74,.53],['Surge',.92,.38]],
 warning:[,,['Bell',1,.52]],beam:[,,['Signal',.98,.74]],collapse:[,,['Shatter',.57,.79]],
 clamp:[['Carapace',.91,.31],['Spine',1.33],['Carapace',1.24]],
 crush:[['Carapace',.75],['Spine',.78],['Carapace',.69,.69]],
 guard:[['Foam',.88],['Surge',1.19],['Pearl',.71,.33]],
 undertow:[['Foam'],['Surge',.82],['Foam',.69]],
 release:[,,['Surge',1.16,.56]],break:[,,['Shatter',.84,.78]],
 tail:[['Grit',1.38,.24],['Spine',1.18],['Carapace',1.43,.36]],
 dive:[['Grit',.85],['Grit',.61],['Spine',.58,.27]],
 spike:[,,['Spine',.75,.74]],sand:[['Spine',1.35,.28],['Grit'],['Grit',1.24,.35]],
 pearl:[['Pearl',1.12,.27],['Foam',1.21,.35],['Pearl',.93]],
 song:[['Conch',1.18],['Surge',1.21,.31],['Pearl',.72]],
 shell:[['Conch',.84],['Pearl',.84],['Foam',1.34,.31]],
 resonate:[,,['Conch',1.02,.56]],echo:[,,['Pearl',1.5,.32]],
 saber:[['Haunt',1.44,.19],['Cut',1.1],['Carapace',.84,.33]],
 rend:[['Haunt',1.03,.37],['Cut',.81],['Haunt',.81,.39]],
 wave:[['Cut',.87,.42],['Surge',.96],['Haunt',1.18,.33]],
 steal:[,,['Haunt',1.31,.52]]
};
function mixer(ctx){
 let variant=0,purseIndex=0;
 const cache=new Map(),recent=new Map(),bus={},playing=new Set(),master=ctx.createGain(),limiter=ctx.createDynamicsCompressor();
 limiter.threshold.value=-13;limiter.ratio.value=6;limiter.attack.value=.003;limiter.release.value=.18;
 master.connect(limiter).connect(ctx.destination);
 for(const k of ['combat','ui','alerts','music','ambient','turn']){bus[k]=ctx.createGain();bus[k].connect(master);}
 function sync(){
  const set=(node,value)=>node.gain.setTargetAtTime(value,ctx.currentTime,.012);
  set(master,settings.mute?0:settings.master/100);
  for(const [k,node] of Object.entries(bus)){
   const silent=document.hidden&&settings.quiet&&!(k==='turn'&&settings.notify);
   set(node,silent?0:settings[k==='turn'?'alerts':k]/100);
  }
 }
 sync();
 const get=id=>{
  if(!cache.has(id))cache.set(id,id.startsWith('sword/')?swordEcho(ctx,get(id.slice(6))):instrument(ctx,id));
  return cache.get(id);
 };
 function play(id,at,gain=1,pitch=1,delay=0,channel='combat',gap=0,group=id,arrival=null,flight=null){
  if(settings.mute||!settings.master||!settings[channel==='turn'?'alerts':channel]||playing.size>=(prioritySounds.has(id)?30:22))return;
  if(document.hidden&&((settings.quiet&&channel!=='turn')||(channel==='turn'&&!settings.notify)))return;
  const now=ctx.currentTime;
  if(gap&&now-(recent.get(group)??-Infinity)<gap)return;
  if(gap)recent.set(group,now);
  const src=ctx.createBufferSource(),vol=ctx.createGain();
  src.buffer=get(id==='coins'?['coins','coins2','coins3'][purseIndex++%3]:id);
  src.playbackRate.value=(id.startsWith('lute')||id.startsWith('fox')||id==='herbMark'||id==='zagPip'||id==='dreamMark'||id==='dreamMadness')?pitch:pitch*([.961,.985,1,1.025,1.043][(variant++*3)%5]);
  vol.gain.value=gain;src.connect(vol);
  if(ctx.createStereoPanner){const stereo=ctx.createStereoPanner();stereo.pan.value=pan(at);
   if(arrival){
    const start=flight==null?now:now+delay;
    stereo.pan.setValueAtTime(pan(at),start);
    stereo.pan.linearRampToValueAtTime(pan(arrival),start+(flight??.37/src.playbackRate.value));
   }
   vol.connect(stereo).connect(bus[channel]);}
  else vol.connect(bus[channel]);
  playing.add(src);src.onended=()=>playing.delete(src);
  src.start(ctx.currentTime+delay);
  return src;
 }
 const layers=(list,u,speed)=>list?.forEach(([id,gain,pitch=1,delay=0])=>play(id,u,gain,pitch,delay/speed));
 const swordLayers=(list,origin,speed)=>list?.forEach(([id,gain,pitch=1,delay=0])=>
  play('sword/'+id,origin,gain,pitch,delay/speed));
 function grunt(u,hurt,speed,gain=1){
  if(!(fighter(u)||paladin(u)||rogue(u)||ranger(u)||warlock(u)||wizard(u))||!settings.grunts)return;
  const voice=u.gender==='female'?'female':'male';
  play(voice+(hurt?'Hurt':''),u,gain*(hurt ? 0.27:.34),1,0,'combat',.52/speed,'voice');
 }
 // The shadow resolves damage immediately but its animation starts only then.
 // Schedule its original phrase once, from the shadow, at a lower register.
 function soulPhrase(stage,skill,origin,aim,speed,results=[],shadow=false,delay=0){
  const key=skill.id?.replace(/^robin-/,'');
  const cues=soulCues[key];
  if(!cues)return;
  const volume=shadow ? .63:1,register=shadow ? .76:1;
  const at=stage==='impact'?aim:origin;
  const hits=skill.radius?[results.find(h=>h.hit&&!h.parried)]:results;
  for(const [id,gain,pitch=1,time=0] of cues[stage]||[]){
   const index=time&&(skill.strikes||skill.projectiles)?1:0;
   if(shadow&&index&&!results[index])continue;
   const to=stage==='transit'||stage==='travel'?(results[index]?.target||aim):null;
   play(id,at,gain*volume,pitch*register,(delay+time)/speed,'combat',0,id,to);
  }
  if(stage!=='impact')return;
  hits.forEach((hit,i)=>{
   if(!hit?.hit||hit.parried)return;
   const when=(delay+i*soulGap)/speed;
   play('soulTouch',hit.target,(hit.critical ? .56:.39)*volume,(hit.critical ? .78:i?1.22:1)*register,when);
  });
 }
 function soulCopy(d,speed){
  if(!d.results.length)return;
  const V=root.RemnantVFX,def=V.describe(d.skill,d.source);
  const release=V.duration(def,'cast')/1000,impact=release+V.duration(def,'travel')/1000;
  for(const [stage,delay] of [['cast',0],['travel',release],['impact',impact]])
   soulPhrase(stage,d.skill,d.origin,d.aim,speed,d.results,true,delay);
  if(!def.area)d.results.forEach((hit,i)=>{
   if(!hit.hit)play('soulFade',hit.target,.14,1.24,(impact+i*soulGap)/speed);
  });
 }
 function arpeggio(notes,from,to,speed,volume,step,soft=false,offset=0){
  notes.forEach((n,i)=>{
   const harmonic=soft&&n>=7;
   const id=harmonic?'luteHarmonic':n<0?'luteBass':'luteTreble';
   const pitch=2**((n-(harmonic?12:n<0?-12:0))/12);
   play(id,from,volume*(1-.064*i),pitch,(offset+i*step)/speed,'combat',0,id,to);
  });
 }
 function phase(stage,u,skill,dest,speed,result){
  const cue=root.RemnantTowerFX?.sound(u,skill,stage,result);
  if(cue){
   const [id,volume,pitch]=cue;
   play(id,stage==='impact'?dest:u,volume,pitch*Math.min(1.28,Math.sqrt(speed||1)),0,'combat',.045,id,stage==='travel'?dest:null);
   return;
  }
  const south=southCues[u.foeType||u.species];
  if(south){
   const index=['cast','travel','impact','transit'].indexOf(stage);
   if(stage==='impact'&&skill.riftMissing&&!skill.annihilation&&u.riftCharges===2)
    play('southPrism',u,.37,1.16,.08,'combat');
   const voice=south[skill.annihilation?'sweep':skill.id.split('-').pop()]?.[index];
   if(voice&&(stage!=='impact'||result?.hits||skill.kind==='self')){
    const id='south'+voice,moving=!skill.radius&&skill.kind!=='self'&&(stage==='travel'||stage==='transit');
    const pitch=(u.foeType==='emberBoar'?.84:1)*Math.min(1.22,Math.sqrt(speed||1));
    play(id,stage==='impact'?dest:u,[.35,.43,.56,.55][index],pitch,0,'combat',.04,id,moving?dest:null);
   }
   return;
  }
  const coast=root.RemnantCoastFX?.describe(skill,u)?.coast;
  if(coast){
   const index=['cast','travel','impact'].indexOf(stage);
   const [id,pitch=1,level=.51]=coastPhrases[coast]?.[index]||[];
   if(id&&!(stage==='impact'&&result?.hits===0&&!result.prepared))
    play('coast'+id,stage==='impact'?dest:u,level,pitch*Math.min(1.28,Math.sqrt(speed||1)),0,'combat',.055,'coast'+id,stage==='travel'?dest:null);
   return;
  }
  if(irisha(u)&&(skill.id==='attack'||skill.id?.startsWith('irisha-'))){
   if(stage==='impact'&&skill.damageType&&!result?.hits)return;
   const key=skill.id.replace(/^irisha-/,''),moving=stage==='travel'||stage==='transit';
   const origin=stage==='impact'?dest||u:u;
   const flight=moving?(root.RemnantFoxArt?.duration({foxId:key},stage)??370)/(1000*speed):null;
   foxCues[key]?.[stage]?.forEach(([id,volume,pitch=1,offset=0])=>
    play(id,origin,volume,pitch,offset/speed,'combat',0,id,moving?dest:null,flight));
   return;
  }
  if(hound(u)){
   if(stage==='cast')play('houndSnarl',u,.4,1.26);
   if(stage==='travel')play('houndRush',u,.38,1.21,0,'combat',0,'houndRush',dest);
   return;
  }
  if(carlia(u)){
   const key=skill.id?.replace(/^carlia-/,''),score=luteScore[key];
   if(!score)return;
   if(stage==='cast')arpeggio(score[0],u,null,speed,.31,.061);
   if(stage==='travel'){
    const ending=luteCadences[key];
    arpeggio(score[1],u,dest,speed,.42,ending?.078:.054,skill.kind==='buff');
    if(ending){
     const V=root.RemnantVFX,arrival=V.duration(V.describe(skill,u),'travel')/1000;
     const beats=ending.length===7?[0,1,2,3,4.5,5,6]:[0,1,3,4,6];
     ending.forEach((n,i)=>{
      const beat=beats[i],accent=beat%3===0;
      arpeggio([n],key==='duet'&&i%2?u:dest,null,speed,accent?.31:.19,0,true,arrival+.15*beat);
     });
     arpeggio([score[0][0],ending.at(-1)+12],dest,null,speed,.145,.045,true,arrival+.92);
    }
   }
   if(stage==='impact'&&skill.damageType&&result?.hits)
    play('luteStrike',dest,skill.kind==='area'?.47:.36,key==='dissonance'?.75:1);
   return;
  }
  if(wrathnar(u)){
   const key=skill.id?.replace(/^wrathnar-/,'');
   const moving=stage==='travel'||stage==='transit';
   if(stage==='travel'&&settings.grunts&&['dance','fate','crash','suppress'].includes(key))
    play('male',u,.22,.79);
   const cues=axeCues[key]?.[stage]||[];
   if(stage==='impact'&&result?.hits===0&&cues.some(([sound])=>sound==='axeBite'))return;
   for(const [id,gain,pitch=1,time=0] of cues){
    play(id,stage==='impact'?dest||u:u,gain,pitch,time/speed,'combat',0,id,moving?dest:null);
   }
   return;
  }
  if(sativa(u)){
   const key=skill.id?.replace(/^sativa-/,'');
   if(stage==='impact'&&skill.sativaFinal&&!result?.hits)return;
   const from=stage==='impact'?dest||u:u;
   for(const [id,gain,pitch=1,time=0] of herbalCues[key]?.[stage]||[])
    play(id,from,gain,pitch,time/speed,'combat',0,id,stage==='travel'?dest:null);
   return;
  }
  if(samaira(u)){
   const key=skill.id==='attack'?(u.fxRanged?'ranged':'melee'):skill.id?.replace(/^samaira-/,'');
   const from=stage==='impact'?dest||u:u;
   for(const [id,gain,pitch=1,time=0] of ravenCues[key]?.[stage]||[])
    play(id,from,gain,pitch,time/speed,'combat',0,id,stage==='travel'||stage==='transit'?dest:null);
   if(stage==='travel'&&skill.samairaFinal&&root.RemnantSamaira?.bitten(u,dest))
    play('houndSnarl',dest,.29,.84);
   return;
  }
  if(robin(u)){
   soulPhrase(stage,skill,u,dest||u,speed,result?.results||skill.projectilePoints?.map(target=>({target})));
   return;
  }
  if(cynthia(u)){
   const key=skill.psychicFollow?'attack':skill.id?.replace(/^cynthia-/,'');
   const anchor=root.RemnantPsychic?.anchor(u);
   const fromSword=skill.psychicSourceKind==='anchor'||skill.psychicForce||skill.psychicDash||
    skill.psychicWard||(skill.psychicOrigin&&skill.sourceMode==='anchor');
   const origin=skill.castOrigin||(fromSword?anchor:u);
   if(!origin||!lionCues[key])return;
   const cues=lionCues[key][stage];
   if(fromSword)swordLayers(cues,origin,speed);
   else layers(cues,origin,speed);
   if(stage==='travel'&&key==='force'){
    const pull=skill.forceMode==='pull';
    play(pull?'sword/lionPull':'sword/lionPush',pull?dest:origin,.64,1,0,'combat',0,'force',pull?origin:dest);
   }
   if(stage==='travel'&&key==='confluence'&&anchor)
    play('sword/lionPull',anchor,.48,1.16,0,'combat',0,'joint',u);
   return;
  }
  if(fleurdelys(u)){
   const key=skill.id?.replace(/^fleurdelys-/,'');
   // Follow the actual turn-around of the blade, including reduced motion.
   if(key==='reflux'){
    if(stage==='travel')play('tideStream',u,.47,1.39,0,'combat',0,'outgoing',dest);
    if(stage==='return')play('tideWind',dest,.48,1.53,0,'combat',0,'returning',u);
   }
   layers(tideCues[key]?.[stage],u,speed);
   return;
  }
  if(bruno(u)){
   const key=skill.id?.replace(/^bruno-/,'');
   if(stage==='transit'&&(key==='escape'||key==='hook'))
    play('hookReel',u,.52,speed===2?1.42:1,0,'combat',0,'hookReel',dest);
   layers(brunoCues[key]?.[stage],stage==='impact'?dest||u:u,speed);
   return;
  }
  if(anastasia(u)){
   const cues=dreamCues[skill.id?.replace(/^anastasia-/,'')];
   layers(cues?.[stage],stage==='impact'?dest||u:u,speed);
   return;
  }
  if(zagreus(u)){
   const cues=zagreusCues[skill.id?.replace(/^zagreus-/,'')];
   layers(cues?.[stage],stage==='impact'?dest||u:u,speed);
   return;
  }
  if(wizard(u)){
   const cues=wizardCues[skill.id?.replace(/^wizard-/,'')];
   if(!cues)return;
   layers(cues[stage],stage==='impact'?dest||u:u,speed);
   if(stage==='travel'&&cues.effort)grunt(u,false,speed);
   return;
  }
  if(warlock(u)){
   const cues=warlockCues[skill.id?.replace(/^warlock-/,'')];
   if(!cues)return;
   if(stage==='cast'){
    play('folio',u,.26);
    if(cues.chant&&settings.grunts)play(u.gender==='female'?'murmurHigh':'murmur',u,.41);
   }
   layers(cues[stage],stage==='impact'?dest||u:u,speed);
   return;
  }
  if(ranger(u)){
   const cues=rangerCues[skill.id?.replace(/^ranger-/,'')];
   if(!cues)return;
   if(stage==='cast'&&!cues.cast)play('tension',u,.31);
   layers(cues[stage],stage==='impact'||stage==='trigger'?dest||u:u,speed);
   if(stage==='travel'&&cues.effort)grunt(u,false,speed);
   return;
  }
  if(rogue(u)){
   const key=skill.id?.replace(/^rogue-/,'');
   const cues=rogueCues[key];
   if(!cues)return;
   layers(cues[stage],stage==='impact'||stage==='second'?dest||u:u,speed);
   if(stage==='travel'&&cues.effort)grunt(u,false,speed,.19);
   // Two silhouettes for evasion, four for Mirage. Keep the centre clear for the strike.
   if(stage==='travel'&&(key==='mirage'||key==='evasion')){
    const count=key==='mirage'?4:2;
    for(let i=0;i<count;i++){
     const side=i%2?1:-1;
     play('rogueSleeve',u,.24-i*.026,1.23-i*.12,.064*i/speed,'combat',0,'shade',{x:u.x+side*6});
    }
   }
   if(stage==='transit')play('rogueSleeve',u,.32,1.06,0,'combat',0,'drift',dest);
   return;
  }
  if(paladin(u)){
   const cues=paladinCues[skill.id?.replace(/^paladin-/,'')];
   if(!cues)return;
   if(stage==='cast'&&!cues.cast)play('draw',u,.19,.72);
   layers(cues[stage],stage==='impact'?dest||u:u,speed);
   if(stage==='travel'&&cues.effort)grunt(u,false,speed);
   return;
  }
  if(!fighter(u))return;
  const id=skill.id?.replace(/^fighter-/,'');
  if(!releases[id])return;
  if(stage==='cast'){
   play(support.has(id)||heavy.has(id)?'charge':'draw',u,id==='attack' ? 0.19:.34,support.has(id)?1.32:.94);
  }else if(stage==='travel'){
   layers(releases[id],u,speed);
   if(heavy.has(id)||id==='rally'||id==='ascendance')grunt(u,false,speed);
  }else if(stage==='impact')layers(impacts[id],dest||u,speed);
 }
 function houndDelay(action,speed){
  if(action==='samaira-commanded-pounce'){
   const V=root.RemnantVFX;
   return V.duration(V.describe({id:action}),'travel')/1000/speed;
  }
  return action==='samaira-hound-landing'||action==='samaira-cross-pounce'?root.RemnantSamaira.leapMs/1000/speed:0;
 }
 function event(type,d,speed){
  if(type==='robinCopy'&&robin(d.source)){soulCopy(d,speed);return;}
  const u=d.target;
  if(!u)return;
  const once=(name,volume,pitch=1,gap=.115,group=name)=>play(name,u,volume,pitch,0,'combat',gap/speed,group);
  switch(type){
   case 'southStep':{
    const voice={stormWolf:'Paw',emberBoar:'Hoof',riftEye:'Drift',thunderGuard:'Tread',stoneMother:'Tread',stoneChild:'Hoof'}[u.foeType];
    if(voice)once('south'+voice,.39,d.left?.94:1.05,.105,'step/'+u.id);
    break;
   }
   case 'wrathLeap':play('axeArc',d.from,.62,.96,0,'combat',0,'axeLeap',d.to);break;
   case 'sativaRaised':once('herbRebirth',.55,speed===2?1.17:1);break;
   case 'sativaFade':once('herbWilt',.36);break;
   case 'expire':
    if(d.consumedBy==='sativa-final')once('herbRupture',.38+.065*d.effect.stacks,1.13-.07*d.effect.stacks);
    break;
   case 'houndArrival':
    play('houndHowl',u,.48,speed===2?1.23:1);
    if(d.source.passives?.houndCrit)play('ravenRose',d.source,.19,1.38,.16/speed);
    break;
   case 'houndDepart':
    play('houndFade',u,.43,d.expired?1.18:.86);break;
   case 'houndStep':
    once('houndPaws',.27,d.left ? .92:1.08,.11,'paws/'+u.id);break;
   case 'samairaLeap':
    play('houndBark',d.from,.41,1.04);
    play('houndRush',d.from,.42,speed===2?1.56:1,0,'combat',0,'leap',d.to);
    break;
   case 'healthHold':
    if(!d.released&&samaira(d.source))once('ravenSeize',.48,.94);
    else if(d.released&&u.hp>0&&d.amount>0)once('ravenRise',.26,.92);
    break;
   case 'robinMove':
    play('soulRise',d.from,.42,speed===2?1.52:1.12,0,'combat',0,'soulRush',d.to);
    play('soulTouch',d.to,.29,.89,.27/speed);break;
   case 'robinFX':
    switch(d.skill.id){
     case 'robin-shadow':play('soulFade',u,.45,.78);break;
     case 'robin-breath':play('soulDraw',u,.39,1.13,0,'combat',0,'breath',d.source);break;
     case 'robin-escape':play('soulFade',u,.39,1.46);break;
     case 'robin-siphon':play('soulDraw',d.origin,.46,speed===2?1.47:1,0,'combat',0,'siphon',u);break;
    }
    break;
   case 'psychicRefund':
    play('sword/lionFocus',d.from,.39,1.43,0,'combat',0,'refund',u);break;
   case 'psychicSwordMove':
    play('sword/lionDrift',d.from,.44,speed===2?1.43:1,0,'combat',0,'swordMove',d.to);
    break;
   case 'psychicSwap':
    play('lionDrift',d.from,.36,1.32,0,'combat',0,'swap',d.to);break;
   case 'psychicCircle':
    swordLayers(lionCues.pincer.travel,d.point,speed);break;
   case 'psychicTrip':
    play('sword/lionThread',u,.64);break;
   // A single burst event covers direct hits, Inscribe and an ally using Accord.
   case 'waterBurst':once('tideCascade',.79,speed===2?1.18:1,.085);break;
   case 'fleurReturn':once('tideWind',.23,1.72);break;
   case 'brunoPull':play('hookReel',u,.52,speed===2?1.42:1,0,'combat',0,'hookReel',d.source);break;
   case 'zagMove':layers(zagreusCues.step.dash,u,speed);break;
   case 'companionSkillFX':{
    if(d.skill?.id?.startsWith('carlia-')){
     const key=d.skill.id.slice(7),notes=luteReplies[key];
     const group='lute/'+key;
     if(notes&&ctx.currentTime-(recent.get(group)??-Infinity)>=.18/speed){
      recent.set(group,ctx.currentTime);
      arpeggio(notes,d.source,u,speed,.3,.075,true);
     }
     break;
    }
    switch(d.skill?.id){
     case 'wrathnar-steadfast':once('axeRampart',.34,.82);break;
     case 'wrathnar-dominion':once('axeHorn',.32,.68);break;
     case 'wrathnar-sovereign':once('axeRampart',.28,1.44);break;
     case 'wrathnar-vanguard':play('axeOath',d.source,.33,1.21,0,'combat',.15,'axeLink',u);break;
     case 'sativa-feed':play('herbDraw',d.source,.4,1.06,0,'combat',.12,'feed',u);break;
     case 'sativa-conduit':
     case 'sativa-spore-transfer':
      play('herbSpore',d.source,.34,1.36,0,'combat',.09/speed,'spread',u);break;
     case 'sativa-seal':play('herbTether',d.source,.42,1.25,0,'combat',.1,'reflectSeal',u);break;
     case 'sativa-renew':once('herbDraw',.31,1.42);break;
     case 'samaira-commanded-pounce':
      play('houndBark',d.source,.39,1.27);
      play('houndRush',d.source,.34,1.36,0,'combat',0,'command',u);break;
     case 'samaira-landing':play('houndLand',u,.68,.91,houndDelay('samaira-hound-landing',speed));break;
     case 'samaira-cross':play('houndLand',d.source,.31,1.32,houndDelay('samaira-cross-pounce',speed));break;
     case 'samaira-hunt':once('ravenSeize',.42,1.26);break;
     case 'samaira-bind':play('ravenRise',d.source,.48,1.14,0,'combat',0,'bind',u);break;
     case 'samaira-oath':play('ravenRise',d.source,.44,.82,.14/speed,'combat',0,'oath',u);break;
    }
    if(d.skill?.id==='cynthia-bloodlion')once(d.psychicSourceKind==='anchor'?'sword/lionRoar':'lionRoar',.38,1.44);
    if(d.skill?.id==='fleurdelys-twin-second'){
     // Match the delayed second blade in the combat renderer.
     play('tideBlade',d.source,.5,1.28,.16/speed,'combat',0,'secondBlade',u);
     if(d.phase==='impact')play('tideSplash',u,.39,1.17,.19/speed);
    }
    if(d.skill?.id==='fleurdelys-concord')once('tideDrop',.26,1.51);
    if(d.skill?.id==='bruno-siphon')
     play('outlawDrain',u,.43,1,0,'combat',.1/speed,'outlawDrain',d.source);
    const reaction=brunoFX[d.skill?.id];
    if(reaction)layers(reaction,u,speed);
    const cue=zagreusFX[d.skill?.id]||dreamFX[d.skill?.id];
    if(cue)once(...cue,.06,d.skill.id);
    break;}
   case 'damage':{
    // Resolve by status, even when the original caster is gone. Keep a
    // separate debounce key per sound so different marks never silence each other.
    const cue=ailmentSounds[d.effect];
    if(cue){
     if(d.absorbed>0)once(u.shield>0?'guard':'glass',.31);
     if(d.amount>0)play(cue.pulse,u,cue.tickGain,1,cue.delay/speed,'combat',.075/speed);
     if(u.hp<=0&&!hound(u))once('softFall',.44,1,.25);
     break;
    }
    if(southCues[u.foeType]&&d.amount>0&&!d.effect){
     const voice={stormWolf:'Snarl',emberBoar:'Bristle',riftEye:'Glass',thunderGuard:'Piston',stoneMother:'Rupture',stoneChild:'Glass'}[u.foeType];
     once('south'+voice,.26,u.hp>0?1.16:.63,.26,'hurt/'+u.id);
    }
    if(hound(u)&&d.amount>0&&u.hp>0&&!d.effect)once('houndHurt',.34,1,.34,'hurt/'+u.id);
    if(d.effect==='foxFire'||d.effect==='foxSteps'||(irisha(d.source)&&!d.effect)){
     if(d.amount>0){
      if(d.effect==='foxFire')once('foxBloom',.38);
      else if(d.effect==='foxSteps')once('foxBind',.28,1.26);
      else if(d.critical)once('foxGem',.21,1.5);
     }
     if(u.hp<=0)once('softFall',.36,1,.25);
     break;
    }
    if(hound(d.source)){
     // Pounce damage is resolved before the hound animation arrives.
     if(!d.effect&&d.houndAction!=='samaira-hound-landing')
      play('houndBite',u,d.critical ? .57:.46,d.critical ? .85:1,houndDelay(d.houndAction,speed),'combat',.06/speed,'bite/'+d.source.id);
     if(u.hp<=0)once('softFall',.44,1,.25);
     break;
    }
    if(carlia(d.source)&&(!d.effect||d.effect==='carliaResonance')){
     if(d.critical)once('luteHarmonic',.28,1.5);
     if(u.hp<=0)once('softFall',.37);
     break;
    }
    if(wrathnar(d.source)&&!d.effect){
     // Contact is voiced once by the impact phase, even on a group hit.
     if(d.absorbed>0)once('axeRampart',.25,1.41);
     if(d.critical&&d.amount>0)once('axeRift',.28,1.35);
     if(u.hp<=0)once('softFall',.4,.84,.25);
     else if(d.amount>0)grunt(u,true,speed,.43);
     break;
    }
    if(sativa(d.source)){
     if(!d.effect)once('herbSplash',d.critical ? .58:.41,d.critical ? .8:1,.09);
     if(d.effect==='mutantPoison')once('herbTick',.29,1.14);
     if(d.effect==='sativaCurse'||d.effect==='sativaSeal')once('herbHex',.43,.76);
     if(u.hp<=0)once('softFall',.42,.92,.25);
     break;
    }
    if(samaira(d.source)){
     if(!d.effect)once('ravenPierce',d.critical ? .54:.38,d.critical ? .78:1,.09);
     if(d.effect==='soulFire')once('ravenFire',.24,1.34,.14);
     if(u.hp<=0)once('softFall',.44,1,.25);
     break;
    }
    if(robin(d.source)){
     // Direct hits use the resolved strike list, not individual damage packets.
     if(d.effect==='deepWound')once('soulPulse',.2,1.25);
     if(u.hp<=0)once('soulFade',.35,.8,.25);
     break;
    }
    if(cynthia(d.source)){
     // Group mixed damage packets, but let both circles sound on a shared victim.
     const kind=d.psychicSourceKind||'self',prefix=kind==='anchor'?'sword/':'';
     if(d.effect==='lionFist')once(prefix+'lionPush',.28,1.48);
     else if(!d.effect&&(d.amount>0||d.absorbed>0)){
      const sample=kind==='joint'?'lionPush':'lionContact';
      once(prefix+sample,d.critical ? .58:.43,d.critical ? .82:1,.085,'lionContact/'+kind);
     }
     if(u.hp<=0)once('softFall',.45,1,.25);
     break;
    }
    if(fleurdelys(d.source)){
     // One contact per mixed hit. Mark damage has its own waterBurst cue.
     if(!d.effect&&(d.amount>0||d.absorbed>0))
      once('tideSplash',d.critical ? .56:.39,d.critical ? .81:1,.083,'tideContact');
     if(u.hp<=0)once('softFall',.44,1,.25);
     break;
    }
    if(rogue(d.source)){
     // A hit may emit several damage packets. Only the physical one pierces.
     if(d.amount>0&&!d.effect&&d.type==='physical')
      once(d.critical?'rogueDeep':'roguePierce',u.hp<=0 ? .30:d.critical ? .63:.54,1,.08,'rogueContact');
     else if(d.absorbed>0&&!d.amount)once('rogueBind',.26,1.36);
     if(u.hp<=0)play('rogueFade',u,.105,1.16,.066/speed,'combat',.16/speed);
     else if(d.amount>0&&!d.effect&&d.type==='physical')grunt(u,true,speed,.35);
     break;
    }
    if(anastasia(d.source)){
     if(d.amount>0||d.absorbed>0)once('dreamTouch',d.critical ? .47:.31,d.critical ? .72:1,.085,'dreamHit');
     if(d.amount>0&&!d.effect)grunt(u,true,speed);
     if(u.hp<=0)once('softFall',.53,1,.25);
     break;
    }
    const arrowHit=ranger(d.source),darkHit=warlock(d.source),spell=wizard(d.source)||zagreus(d.source);
    if(d.effect==='thunderArmor')once('zagDischarge',.5,1.36);
    if(d.absorbed>0){
     if(spell)once('spellHit',.29,1.4);
     else if(darkHit)once('veil',.37,.86);
     else if(arrowHit)once('brush',.39,.83);
     else once(u.shield>0?'guard':'glass',.47);
    }
    if(d.amount>0){
     // Wizard spell colour comes from the cast, with a short dry hit beneath it.
     let sample=d.critical?'critical':d.type==='magic'?'magic':'hit';
     let volume=d.critical ? .82:d.effect ? .28:.58,pitch=d.type==='true'?1.22:1;
     if(bruno(d.source)&&d.type==='physical'){
      sample=d.critical?'deepHit':'flesh';
      pitch=d.critical ? .93:1.19;volume=d.critical ? .72:d.effect ? .28:.48;
     }else if(spell){
      sample='spellHit';
      volume=d.critical ? .54:d.effect ? .31:.36;
      pitch=d.critical ? .73:1;
     }else if(darkHit){
      sample='voidHit';pitch=d.critical ? .71:d.effect?1.32:1;
     }else if(arrowHit){
      sample=d.critical?'deepHit':'flesh';pitch=d.type==='true'?1.16:1;
      volume=d.critical ? .86:d.effect ? .26:.68;
     }
     once(sample,volume,pitch,.085,'impact');
     if(!d.effect||u.hp<=0)grunt(u,true,speed);
    }
    if(u.hp<=0&&!hound(u))once(arrowHit||darkHit||spell?'softFall':'fall',.65,1,.25);
    break;}
   case 'heal':
    if(!(d.amount>0))break;
    if(d.foxHeal){
     const draw=d.foxHeal.team!==u.team;
     play(draw?'foxDraw':'foxGrace',d.foxHeal,.32,1,0,'combat',.14/speed,'foxHeal',u,.56/speed);
     play('foxGem',u,.2,draw?1:1.5,.48/speed,'combat',.14/speed,'foxArrival');
     break;
    }
    if(carlia(d.healer||d.source)){
     if(d.kind!=='lifeline'&&d.kind!=='carliaDelay')once('luteHarmonic',.36,1,.2);
     break;
    }
    if(d.kind==='soulBind'&&sativa(u)){
     play('herbDraw',d.source,.3,1.31,0,'combat',.17/speed,'bindDrain',u);break;
    }
    if(d.kind==='houndBind')break; // The bond already has an arrival cue.
    if(d.kind==='drain'&&samaira(u)){
     play('ravenRise',d.source,.32,1.28,0,'combat',.16,'soulDrain',u);break;
    }
    if(d.kind==='robinPulse'){once('soulBloom',.23,1.26);break;}
    if(d.kind==='madnessEcho'){once('dreamVoice',.16,1.5,.26);break;}
    if(warlock(u)&&soulRecovery.has(d.kind)){
     const from=(d.sources||[d.source]).find(v=>v&&v.team!==u.team);
     if(from)play('reclaim',from,.46,speed===2?1.35:1,0,'combat',.18/speed,'reclaim',u);
    }else once('heal',.42,1,.26);
    break;
   case 'buffSteal':
    if(warlock(d.source))play('veil',u,.47,1.31,0,'combat',.15,'steal',d.source);
    break;
   case 'shield':
    if(irisha(d.source)){once('foxGem',.35,1.26);break;}
    if(carlia(d.source)){once('luteHarmonic',.29,1.5,.2);break;}
    if(sativa(d.source)){once('herbSeal',.39,1.26);break;}
    if(samaira(d.source)){once('ravenRose',.31,1.45);break;}
    if(cynthia(d.source))once('sword/lionCrown',.33,1.13);
    else if(fleurdelys(d.source))once('tideBloom',.28,1.48,.21);
    else if(rogue(d.source))once('rogueBind',.3,.93,.22);
    else once(warlock(u)&&warlock(d.source)?'veil':'shield',.45,1,.22);
    break;
   case 'revive':
    if(fleurdelys(d.source))layers([['tideSurf',.35],['tideBloom',.46,.88,.08],['tideBloom',.25,1.31,.31]],u,speed);
    else once('revive',.64);
    break;
   case 'miss':
    if(irisha(d.source)){once('foxWisp',.15,1.5);break;}
    if(d.robinCopy)break;
    if(d.houndAction){
     play('houndRush',u,.17,1.66,houndDelay(d.houndAction,speed),'combat',.09/speed,'houndMiss');break;
    }
    if(robin(d.source)){once('soulFade',.17,1.63,.082);break;}
    if(d.psychicSourceKind==='anchor')once('sword/miss',.42);
    else if(rogue(u))once(u.buffs?.mirage?'rogueShade':'rogueSleeve',.32,1.3);
    else once('miss',.52);
    break;
   case 'collision':once('stone',.6,.68);break;
   case 'martialBurst':
    if(d.skillId==='rogue-death-seal'&&rogue(d.source))layers([['rogueDeep',.43,.84],['rogueShade',.23,1.24,.04]],u,speed);
    if(d.skillId==='paladin-dragonquake'&&paladin(d.source))once('quake',.48,1.26,.18,'aftershock');
    break;
   case 'counter':
    if(d.skill?.id==='rogue-reprisal-hit')layers([['rogueSleeve',.29,1.4],['rogueFlick',.45,1.22,.055]],d.source,speed);
    else layers(releases.riposte,d.source,speed);
    break;
   case 'comboReady':once('select',.24,1.18);break;
   case 'resist':once('guard',.25,1.47);break;
   case 'effect':{
    const cue=ailmentSounds[d.effect.type];
    if(cue)play(cue.mark,u,cue.applyGain,1,cue.delay/speed,'combat',.095/speed);
    if(irisha(d.source)){
     const e=d.effect;
     switch(e.type){
      case 'foxFire':once('foxMark',.23);break;
      case 'foxSteps':once('foxBind',.28);break;
      case 'foxCharm':once('foxCharm',.38);break;
      case 'foxBlessing':once('foxGrace',.33,1.333);break;
      case 'foxFocus':once('foxPrayer',.25,1.5);break;
      case 'foxSpirit':
       if(e.stacks>d.previousStacks){
        once('foxGem',.22,[0,1,1.26,1.5][e.stacks]);
        if(e.stacks===3)once('foxPrayer',.26);
       }
       break;
      case 'pull':once('foxDraw',.23,.75);break;
      case 'stun':case 'resistBreak':case 'offBalance':case 'disarm':case 'slow':
       once('foxBind',.17,.75);break;
     }
     break;
    }
    if(sativa(d.source)){
     const e=d.effect,dark=d.source.buffs?.darkArts?.stacks;
     if(dark>d.previousDarkArts)
      play('herbHex',d.source,.19,.74+.11*dark,.14/speed,'combat',.14/speed,'darkArts');
     if(e.type==='mutantPoison'&&e.stacks>d.previousStacks){
      // Sound only the attained tier, including a double application by Dị Độc Châm.
      const wait=(e.sativaSpread ? .25:.07)/speed;
      play('herbMark',u,.29+.042*e.stacks,venomPitch[e.stacks-1],wait,'combat',.09/speed,'venom'+e.stacks);
      if(e.stacks===4)play('herbFull',u,.54,1,wait+.106/speed,'combat',.26/speed);
     }
     if(e.type==='sativaCurse')once('herbHex',.36,1.32);
     if(e.type==='sativaSeal')once('herbSeal',.44);
     if(e.type==='entangle')once('herbTether',.32,.77);
     if(e.type==='parasite')once('herbBrew',.43,.72);
     if(e.type==='soulBind')once('herbTether',.34,1.25);
    }
    if(samaira(d.source)){
     if(d.effect.type==='soulGuide')once('ravenMark',.32,1.2);
     if(d.effect.type==='soulHunt')once('ravenMark',.32,.88);
     if(d.effect.type==='soulFire')once('ravenWhisper',.23,1.48);
    }
    if(robin(d.source)){
     if(d.effect.type==='deathblade')layers([['soulVeil',.33,.89],['soulBloom',.3,.72,.12]],u,speed);
     if(d.effect.type==='deepWound')once('soulPulse',.24,1.15);
    }
    if(cynthia(d.source)){
     if(d.effect.type==='psychicSword')play('sword/lionCrown',d.effect,.37,1.19);
     if(d.effect.type==='lionPride')once('lionCrown',.35,1.32);
    }
    if(fleurdelys(d.source)&&tideEffects[d.effect.type])once(...tideEffects[d.effect.type]);
    if(rogue(d.source)){
     if(d.effect.type==='deathSeal')once('rogueBind',.27,.72);
    }
    if(bruno(d.source)){
     if(d.effect.type==='disarm')layers([['bladeCatch',.55,1.18],['hookLock',.25,.85,.14]],u,speed);
     if(d.effect.type==='elation')once('outlawCoin',.31,1.28);
     if(d.effect.type==='pull'&&d.effect.fixedDistance)once('bladeCatch',.43,.81);
    }
    if(d.effect.type==='threat'){
     const tier=d.effect.stacks;
     play('dreamMark',u,tier===2 ? .35:.29,tier===2?1.49831:1,.06/speed,'combat',.12/speed,'dreamMark'+tier);
    }
    if(d.effect.type==='madness'&&d.newMadness)
     play('dreamMadness',u,.56,1,.04/speed,'combat',.36/speed);
    if(d.effect.type==='zagCharge'){
     const tier=d.effect.stacks;
     if(tier>d.previousStacks&&chargePitch[tier-1]){
      // Coalesce same-tier AoE hits. Refreshing a full mark is silent.
      play('zagPip',u,.31+.035*tier,chargePitch[tier-1],.075/speed,'combat',.09/speed,'zagPip'+tier);
      if(tier===6)play('zagOmen',u,.74,1,.21/speed,'combat',.32/speed);
     }
    }
    if(d.effect.type==='darkShroud'&&warlock(u))once('hex',.22,.8+.09*(d.effect.stacks||1));
    if(d.effect.type==='endurance')once('guard',.26,.91);break;
   }
  }
 }
 return {sync,play,event,phase,get,musicBus:bus.music,bus};
}
let ctx,engine,disabled=false;
// Inert source tags keep the packaged asset list in sync without preloading songs.
const tracks=new Map(),battleSongs=new WeakMap();
const decks=[];
let requested='',active=null,filmPlaying=false;
// Keep the selected map and its playback position while the chapter score takes over.
const movieSources=new WeakMap();
function filmAudio(stems){
 filmPlaying=!!stems;
 if(!stems){syncMusic();return;}
 unlock();
 if(active){const previous=active;active=null;fadeTo(previous,0,.48);}
 for(const track of stems){
  const bus=track.dataset.bus;
  if(engine&&ctx.createMediaElementSource&&location.protocol!=='file:'){
   if(!movieSources.has(track)){
    const source=ctx.createMediaElementSource(track);
    source.connect(engine.bus[bus]);movieSources.set(track,source);
   }
  }else track.volume=settings.mute?0:settings.master*settings[bus]/10000;
 }
}
function loadTracks(){
 for(const node of document.querySelector('#music-library').content.querySelectorAll('source')){
  for(const scene of node.dataset.scene.split(' '))tracks.set(scene,node.getAttribute('src'));
 }
}
function battleTrack(battle,ranked){
 if(!battleSongs.has(battle)){
  const choice=ranked?'arena':'combat-'+(1+Math.floor(Math.random()*3));
  battleSongs.set(battle,choice);
 }
 return tracks.get(battleSongs.get(battle));
}
function musicEnabled(){
 return !filmPlaying&&engine&&!settings.mute&&settings.master&&settings.music&&!(document.hidden&&settings.quiet);
}
function prepareBattleMusic(battle,ranked){
 prepareTrack(battleTrack(battle,ranked));
}
function prepareTrack(song){
 if(!song||!musicEnabled()||song===requested)return;
 try{
  // Never displace a map still starting up. Loading audio must not gate entry.
  if(active?.song===requested||!requested)stageTrack(song);
 }catch(error){console.warn('Music',error);}
}
function battleMusic(battle,ranked){
 music(battleTrack(battle,ranked));
}
function mapTrack(zone){
 return tracks.get(zone?.dungeon?'dungeon':zone?.id);
}
function prepareMapMusic(zone){
 prepareTrack(mapTrack(zone));
}
function mapMusic(zone){
 music(mapTrack(zone));
}
function music(song){
 requested=song||'';
 syncMusic();
}
// Equal-power cross-fade. Keep the music bus independent of the two track gains.
const crossfadeSeconds=.9;
function setLevel(deck,value){
 deck.level=value;
 deck.player.volume=value*settings.master*settings.music/10000;
}
function fadeTo(deck,target,duration){
 clearTimeout(deck.timer);deck.timer=null;
 const finish=()=>{
  deck.timer=null;
  if(!target&&active!==deck)deck.player.pause();
 };
 const from=deck.fade?deck.fade.value:deck.level;
 const a=Math.asin(Math.max(0,Math.min(1,from))),b=target*Math.PI/2;
 const level=t=>Math.sin(a+(b-a)*t);
 if(deck.fade){
  const now=ctx.currentTime;
  deck.fade.cancelScheduledValues(now);
  deck.fade.setValueAtTime(from,now);
  for(let i=1;i<=24;i++)deck.fade.linearRampToValueAtTime(level(i/24),now+duration*i/24);
  if(!target)deck.timer=setTimeout(finish,duration*1000+30);
 }else{
  // Native volume fallback for file://, where Web Audio may be blocked.
  const began=performance.now();
  function step(){
   const t=Math.min(1,(performance.now()-began)/(duration*1000));
   setLevel(deck,level(t));
   if(t<1)deck.timer=setTimeout(step,20);
   else finish();
  }
  step();
 }
}
function silence(deck){
 clearTimeout(deck.timer);deck.timer=null;
 deck.player.pause();
 if(deck.fade){
  deck.fade.cancelScheduledValues(ctx.currentTime);
  deck.fade.setValueAtTime(0,ctx.currentTime);
 }else setLevel(deck,0);
}
function startTrack(deck){
 if(deck.player.paused||requested!==deck.song||!musicEnabled())return;
 const previous=active;
 if(previous===deck)return;
 active=deck;
 // Start the overlap only when the incoming stream can actually play.
 fadeTo(deck,1,previous?crossfadeSeconds:.15);
 if(previous)fadeTo(previous,0,crossfadeSeconds);
}
function stageTrack(song){
 let deck=decks.find(d=>d.song===song)||decks.find(d=>d!==active);
 if(!deck){
  const player=new Audio();
  player.loop=true;player.preload='auto';
  deck={player,song:'',level:0};
  // file URLs have opaque origins. Keep the native output for offline play.
  if(location.protocol!=='file:'&&ctx.createMediaElementSource){
   const gain=ctx.createGain();gain.gain.value=0;
   ctx.createMediaElementSource(player).connect(gain).connect(engine.musicBus);
   deck.fade=gain.gain;
  }
  player.addEventListener('playing',()=>startTrack(deck));
  player.addEventListener('error',()=>{
   if(!player.error||!requested||deck.song!==requested)return;
   // A missing file must not leave the previous scene looping indefinitely.
   if(active)silence(active);
   active=null;
   console.warn('Music',deck.song,player.error.message);
  });
  decks.push(deck);
 }
 if(deck.song!==song||deck.player.error){
  silence(deck);
  if(active===deck)active=null;
  deck.song=song;deck.player.src=song;
 }
 return deck;
}
function syncMusic(){
 if(!engine)return;
 try{
  if(!requested||!musicEnabled()){
   for(const deck of decks){
    silence(deck);
    if(!requested&&deck.song){
     deck.song='';deck.player.removeAttribute('src');deck.player.load();
    }
   }
   active=null;return;
  }
  const deck=stageTrack(requested);
  // A rapid return can cancel a pending switch or reverse an unfinished fade.
  for(const other of decks)if(other!==deck&&other!==active&&!other.timer)silence(other);
  for(const d of decks)if(!d.fade)setLevel(d,d.level);
  if(deck.player.paused){
   deck.player.play().catch(error=>{
    if(!['AbortError','NotAllowedError'].includes(error.name))console.warn('Music',error);
   });
  }else if(deck.timer)startTrack(deck);
 }catch(error){console.warn('Music',error);}
}
function unlock(){
 if(disabled||settings.mute)return;
 try{
  if(!ctx){
   const Audio=root.AudioContext||root.webkitAudioContext;
   if(!Audio){disabled=true;return;}
   ctx=new Audio({latencyHint:'interactive'});engine=mixer(ctx);
   // Warm common sounds gradually, leaving less frequent cues lazy.
   const queue=['uiTap','menuIn','menuOut','select','turn','draw','slash','hit','charge','sweep','female','male','guard'];
   function warm(){if(!engine||settings.mute)return;audio(m=>m.get(queue.shift()));if(queue.length)setTimeout(warm,90);}
   setTimeout(warm,90);
  }
  if(ctx.state==='suspended'||ctx.state==='interrupted')ctx.resume().catch(()=>{});
  if(requested&&!decks.some(d=>d.song===requested&&!d.player.paused))syncMusic();
 }catch{disabled=true;engine=null;}
}
function audio(fn){
 if(!engine||ctx.state==='closed'||ctx.state==='interrupted'||(ctx.state==='suspended'&&document.hidden))return;
 try{fn(engine);}catch(error){console.warn('SFX',error);engine=null;disabled=true;}
}
// Button feedback yields to a more specific action in the same interaction.
const feedback={
 click:['uiTap',.19],menuOpen:['menuIn',.25],menuClose:['menuOut',.22],
 questStart:['questStart',.4,'alerts'],questDone:['questDone',.4,'alerts'],
 level:['levelSoft',.38,'alerts',.65],learn:['skillLearn',.36],
 pickup:['gather',.34],equip:['attach',.36],unequip:['detach',.33],
 coins:['coins',.37,'ui',.13],forge:['forge',.38],forgeWin:['forgeWin',.4],forgeFail:['forgeFail',.4],
 chestSilver:['chestSilver',.42],chestGold:['chestGold',.45],chestDivine:['chestDivine',.48],
 friendPing:['friendPing',.31,'alerts'],partyPing:['partyPing',.31,'alerts'],matchPing:['matchPing',.34,'alerts']
};
let clickTimer;
function rockCue(m,id,contacts,speed){
 if(id==='fallWarning')m.play(id,null,.56);
 if(id==='fallWhoosh')m.play(id,null,.69,speed);
 if(id==='fallImpact'){
  m.play(id,null,.86);
  const guard=contacts.find(p=>p.shield),hit=contacts.find(p=>!p.shield);
  if(guard)m.play('fallWard',guard,.48,1,.04);
  if(hit)m.play('southPiston',hit,.46,.85,.015);
 }
}
function cue(id,u,speed=1){
 if(id==='whistleShort'||id==='whistleLong'){
  clearTimeout(clickTimer);
  audio(m=>{
   const t=ctx.currentTime,long=id==='whistleLong',end=t+(long ? .56:.16);
   const tone=ctx.createOscillator(),gain=ctx.createGain();
   tone.frequency.setValueAtTime(long?638:855,t);
   tone.frequency.exponentialRampToValueAtTime(long?659:880,t+.03);
   gain.gain.setValueAtTime(0,t);
   gain.gain.linearRampToValueAtTime(.09,t+.02);
   gain.gain.exponentialRampToValueAtTime(.046,end-.06);
   gain.gain.linearRampToValueAtTime(0,end);
   tone.connect(gain).connect(m.bus.ui);tone.start(t);tone.stop(end);
  });
  return;
 }
 if(id?.startsWith?.('valve-')){
  const pitch=id==='valve-pump'&&u?.pressure>=60?1.14:1;
  audio(m=>m.play(id,u,id==='valve-blast'?.93:.72,pitch*(speed>1?1.12:1)));return;
 }
 if(id==='fallWarning'||id==='fallWhoosh'||id==='fallImpact'){audio(m=>rockCue(m,id,u,speed));return;}
 if(id==="orvenSurf"){audio(m=>m.play("bossSurf",null,.37,.85,0,"ambient",2.9));return;}
 if(Object.hasOwn(feedback,id)){
  clearTimeout(clickTimer);
  const [sample,gain,channel='ui',delay=0]=feedback[id];
  audio(m=>m.play(sample,null,gain,1,delay,channel,id==='click'?.038:id==='level'?.8:.105));
  return;
 }
 audio(m=>{
  if(id==='turn')m.play('turn',u,.51,1,0,'turn',.24);
  else if(id==='tick')m.play('tick',u,.37,1,0,'alerts',.6);
  else if(id==='select')m.play(id,u,.35,1,0,'ui',.038);
  else if(id==='win'||id==='loss')m.play(id,u,.56,1,0,'alerts',.8);

 });
}
// One gait cycle is 2.2 m. Sample both feet, never replay missed frames.
function footsteps(zone,previous,current,unit=null,speed=1){
 if(current<=previous||Math.floor(previous*2)===Math.floor(current*2))return;
 if(southCues[unit?.foeType]){
  audio(m=>m.event('southStep',{target:unit,left:Math.floor(current*2)%2},speed));return;
 }
 if(hound(unit)){
  audio(m=>m.event('houndStep',{target:unit,left:Math.floor(current*2)%2},speed));return;
 }
 const surface=/factory|sewer/.test(zone)?'metal':
  /cave|tomb|dungeon|solgaard|tebacia|ranked/.test(zone)?'stone':
  /irrowa|irrawa|forest|vale|mawles|west-relay|south-outskirts/.test(zone)?'grass':'dirt';
 const left=Math.floor(current*2)%2;
 audio(m=>m.play(surface,unit,left ? .27:.24,left ? .96:1.04,0,unit?'combat':'ambient',.11/speed,'step'));
}
function install(){
 loadTracks();
 const button=document.createElement('button');
 button.type='button';button.id='audio-toggle';button.innerHTML='<span aria-hidden="true">⚙</span> Cài đặt';button.setAttribute('aria-haspopup','dialog');
 document.querySelector('.nav-bottom .nav-save-actions').append(button);
 const home=button.cloneNode(true);home.id='audio-home';document.querySelector('#game-home').append(home);
 const dialog=document.createElement('dialog');dialog.id='audio-options';dialog.setAttribute('aria-labelledby','audio-title');
 const volumes={master:'Âm lượng tổng',music:'Nhạc nền',combat:'Hiệu ứng chiến đấu',ambient:'Âm thanh môi trường',ui:'Âm thanh giao diện',alerts:'Âm thanh thông báo'};
 const flags={quiet:'Tắt âm khi chuyển tab',notify:'Thông báo đến lượt khi chuyển tab',grunts:'Tiếng gắng sức, chịu đòn và niệm chú',mute:'Tắt toàn bộ âm thanh'};
 dialog.innerHTML=`<form method="dialog"><header><h2 id="audio-title">Cài đặt</h2><button aria-label="Đóng">×</button></header>
 <section class="world-settings" aria-labelledby="world-options-title">
 <h3 id="world-options-title">Thám hiểm</h3>
 <label>Hiệu ứng Thời tiết<input type="checkbox" role="switch" name="weather"></label>
 <label>Hiệu ứng Ngày/Đêm<input type="checkbox" role="switch" name="dayNight"></label>
 </section>
 <h3>Âm thanh</h3>
 <div class="audio-levels">${Object.entries(volumes).map(([k,label])=>`<label><span>${label}</span><input type="range" min="0" max="100" name="${k}" aria-label="${label}"><output></output></label>`).join('')}</div>
 <div class="audio-flags">${Object.entries(flags).map(([k,label])=>`<label>${label}<input type="checkbox" role="switch" name="${k}"></label>`).join('')}</div>
 <footer><button type="button" data-default>Mặc định</button><button type="button" data-test>Nghe thử</button><button class="primary">Xong</button></footer>
 <small role="status"></small></form>`;
 document.body.append(dialog);
 const status=dialog.querySelector('[role=status]');
 function render(){
  for(const input of dialog.querySelectorAll('input')){
   const v=settings[input.name];
   if(input.type==='checkbox')input.checked=v;
   else{
    input.value=v;input.nextElementSibling.textContent=v+'%';
    input.setAttribute('aria-valuetext',v+'%');
    input.style.setProperty('--level',v+'%');
   }
  }
  home.textContent=settings.mute||!settings.master?'Cài đặt · Âm thanh tắt':'Cài đặt';
  status.textContent=disabled?'Trình duyệt chưa hỗ trợ phát âm thanh.':'';
 }
 function save(visualOnly=false){
  root.RemnantWeather?.configure(settings);
  render();
  if(!visualOnly){unlock();engine?.sync();syncMusic();}
  try{localStorage.setItem(key,JSON.stringify(settings));}catch{status.textContent='Cài đặt chỉ có hiệu lực trong phiên này.';}
 }
 render();
 home.onclick=button.onclick=e=>{render();root.RemnantUI.openModal(dialog,e.currentTarget);};
 dialog.oninput=e=>{
  const i=e.target;if(i.tagName!=='INPUT')return;
  settings[i.name]=i.type==='checkbox'?i.checked:i.valueAsNumber;save(!!i.closest('.world-settings'));
 };
 dialog.querySelector('[data-default]').onclick=()=>{Object.assign(settings,defaults);save();};
 dialog.querySelector('[data-test]').onclick=()=>audio(m=>{m.play('slash',null,.48);m.play('hit',null,.62,1,.19);});
 for(const event of ['pointerdown','keydown','touchend'])document.addEventListener(event,unlock,{capture:true,passive:true});
 document.addEventListener('click',e=>{
  if(!e.target.closest('button:enabled')||e.target.closest('#field,[data-test]'))return;
  clearTimeout(clickTimer);clickTimer=setTimeout(()=>cue('click'),24);
 },true);
 document.addEventListener('toggle',e=>{
  if(e.target.tagName==='DIALOG')cue(e.target.open?'menuOpen':'menuClose');
 },true);
 const menus=new MutationObserver(records=>{
  for(const {target,oldValue} of records)if(target.hidden!==(oldValue!==null)){
   cue(target.hidden?'menuClose':'menuOpen');break;
  }
 });
 for(const el of document.querySelectorAll('.world-modal-overlay[role="dialog"]'))
  menus.observe(el,{attributes:true,attributeFilter:['hidden'],attributeOldValue:true});
 document.addEventListener('visibilitychange',()=>{engine?.sync();syncMusic();});
}
root.RemnantSFX={filmAudio,install,mapMusic,prepareMapMusic,prepareBattleMusic,battleMusic,stopMusic:()=>music(null),cue,footsteps,phase:(...args)=>audio(m=>m.phase(...args)),event:(...args)=>audio(m=>m.event(...args))};
})(globalThis);
