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
 switch(name){
  case 'male':case 'female':case 'maleHurt':case 'femaleHurt':voice(name.startsWith('female'),name.endsWith('Hurt'));break;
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
  case 'dart':
   for(let i=0;i<4;i++){
    air(.046*i,.076,5200-i*440,1450,.62,.23);
    note(.046*i,1840-i*290,.09,.15,1720);
   }break;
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
  case 'click':air(0,.065,3600,590,.77,.02);note(.004,415,.093,.4,240);break;
  default:throw Error('Unknown SFX '+name);
 }
 const buffer=ctx.createBuffer(1,end,rate),out=buffer.getChannelData(0);
 let peak=.015;
 for(let i=0;i<end;i++)peak=Math.max(peak,Math.abs(a[i]));
 // Short early reflections, with no live reverb processor.
 for(let i=0;i<end;i++)out[i]=.78*Math.tanh(1.6*(a[i]+.13*(a[i-1089]||0)+.08*(a[i-1997]||0))/peak);
 return buffer;
}
const defaults={master:80,combat:80,ui:60,alerts:70,music:35,ambient:40,mute:false,grunts:true,quiet:true,notify:true};
const key='rote.audio.v1',settings={...defaults};
try{
 const saved=JSON.parse(localStorage.getItem(key));
 for(const [k,v] of Object.entries(defaults))if(typeof saved?.[k]===typeof v)settings[k]=typeof v==='boolean'?saved[k]:Math.min(100,Math.max(0,saved[k]));
}catch{}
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
 attack:{travel:[['edge',.54]],impact:[['needle',.43]]},
 dagger:{travel:[['dart',.49,1.15]],impact:[['needle',.47,1.27]]},
 evasion:{cast:[['veil',.35]],travel:[['slip',.49,1.23]]},
 finisher:{cast:[['pulse',.32]],travel:[['dart',.52,.83]],impact:[['needle',.58,.78],['blood',.33,1.29]]},
 step:{cast:[['slip',.28,1.36]],travel:[['edge',.33,.86],['veil',.27,1.16]]},
 backstab:{cast:[['veil',.23,.84]],travel:[['edge',.47,.81]],impact:[['needle',.6,.76],['pulse',.36]]},
 enchant:{cast:[['draw',.23,1.19]],travel:[['edge',.37],['edge',.34,1.5,.1],['magic',.28,1.33]]},
 assassinate:{transit:[['slip',.66,.86],['veil',.29]],cast:[['pulse',.32]],effort:true,
  travel:[['edge',.64,1.2],['edge',.56,.83,.072]],impact:[['needle',.62,.74],['blood',.48,.85]]},
 mirage:{cast:[['veil',.38]],travel:[['slip',.44],['slip',.32,1.27,.113]]},
 storm:{effort:true,travel:[['sweep',.45,1.28],['dart',.59],['dart',.46,1.24,.12]],impact:[['edge',.45,.78]]},
 opportunist:{travel:[['edge',.55,.88],['edge',.4,1.38,.065]],impact:[['needle',.53],['critical',.26,1.25]]},
 smoke:{travel:[['miss',.37,1.25]],impact:[['smoke',.79]]},
 'poison-twin':{travel:[['edge',.49,1.23],['edge',.51,.92,.09]],impact:[['needle',.43,1.15],['veil',.29,.8]]},
 'void-step':{transit:[['slip',.67,1.12],['veil',.34,.81]],travel:[['edge',.27,1.34]]},
 'blade-fan':{travel:[['dart',.57,1.27],['dart',.41,.82,.058],['sweep',.29,1.18]],impact:[['edge',.44]]},
 heartbreak:{cast:[['pulse',.48]],effort:true,travel:[['edge',.6,.75]],impact:[['needle',.64,.77],['blood',.48],['glass',.27,1.32,.05]]},
 'death-seal':{cast:[['veil',.43,.67]],travel:[['pulse',.5,.92],['edge',.26,.65,.12]]}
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
function mixer(ctx){
 let variant=0;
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
 const get=id=>{if(!cache.has(id))cache.set(id,instrument(ctx,id));return cache.get(id);};
 function play(id,at,gain=1,pitch=1,delay=0,channel='combat',gap=0,group=id,arrival=null){
  if(settings.mute||!settings.master||!settings[channel==='turn'?'alerts':channel]||playing.size>=22)return;
  if(document.hidden&&((settings.quiet&&channel!=='turn')||(channel==='turn'&&!settings.notify)))return;
  const now=ctx.currentTime;
  if(gap&&now-(recent.get(group)??-Infinity)<gap)return;
  if(gap)recent.set(group,now);
  const src=ctx.createBufferSource(),vol=ctx.createGain();
  src.buffer=get(id);src.playbackRate.value=pitch*([.961,.985,1,1.025,1.043][(variant++*3)%5]);
  vol.gain.value=gain;src.connect(vol);
  if(ctx.createStereoPanner){const stereo=ctx.createStereoPanner();stereo.pan.value=pan(at);
   if(arrival){
    stereo.pan.setValueAtTime(pan(at),now);
    stereo.pan.linearRampToValueAtTime(pan(arrival),now+.37/src.playbackRate.value);
   }
   vol.connect(stereo).connect(bus[channel]);}
  else vol.connect(bus[channel]);
  playing.add(src);src.onended=()=>playing.delete(src);
  src.start(ctx.currentTime+delay);
 }
 const layers=(list,u,speed)=>list?.forEach(([id,gain,pitch=1,delay=0])=>play(id,u,gain,pitch,delay/speed));
 function grunt(u,hurt,speed){
  if(!(fighter(u)||paladin(u)||rogue(u)||ranger(u)||warlock(u)||wizard(u))||!settings.grunts)return;
  const voice=u.gender==='female'?'female':'male';
  play(voice+(hurt?'Hurt':''),u,hurt ? 0.27:.34,1,0,'combat',.52/speed,'voice');
 }
 function phase(stage,u,skill,dest,speed){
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
  if(rogue(u)||paladin(u)){
   const cues=rogue(u)?rogueCues[skill.id?.replace(/^rogue-/,'')]:paladinCues[skill.id?.replace(/^paladin-/,'')];
   if(!cues)return;
   if(stage==='cast'&&!cues.cast)play('draw',u,.19,rogue(u)?1.42:.72);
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
 function event(type,d,speed){
  const u=d.target;
  if(!u)return;
  const once=(name,volume,pitch=1,gap=.115,group=name)=>play(name,u,volume,pitch,0,'combat',gap/speed,group);
  switch(type){
   case 'damage':{
    const arrowHit=ranger(d.source),darkHit=warlock(d.source),spell=wizard(d.source);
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
     if(spell){
      sample=d.effect==='burn'?'flame':'spellHit';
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
    if(u.hp<=0)once(arrowHit||darkHit||spell?'softFall':'fall',.65,1,.25);
    break;}
   case 'heal':
    if(!(d.amount>0))break;
    if(warlock(u)&&soulRecovery.has(d.kind)){
     const from=(d.sources||[d.source]).find(v=>v&&v.team!==u.team);
     if(from)play('reclaim',from,.46,speed===2?1.35:1,0,'combat',.18/speed,'reclaim',u);
    }else once('heal',.42,1,.26);
    break;
   case 'buffSteal':
    if(warlock(d.source))play('veil',u,.47,1.31,0,'combat',.15,'steal',d.source);
    break;
   case 'shield':once(warlock(u)&&warlock(d.source)?'veil':'shield',.45,1,.22);break;
   case 'revive':once('revive',.64);break;
   case 'miss':once('miss',.52);break;
   case 'collision':once('stone',.6,.68);break;
   case 'martialBurst':
    if(d.skillId==='rogue-death-seal'&&rogue(d.source))layers([['pulse',.58,.8],['glass',.43,1.23],['needle',.52,.72]],u,speed);
    if(d.skillId==='paladin-dragonquake'&&paladin(d.source))once('quake',.48,1.26,.18,'aftershock');
    break;
   case 'counter':
    if(d.skill?.id==='rogue-reprisal-hit')layers([['slip',.38,1.4],['dart',.54,1.2,.055]],d.source,speed);
    else layers(releases.riposte,d.source,speed);
    break;
   case 'comboReady':once('select',.24,1.18);break;
   case 'resist':once('guard',.25,1.47);break;
   case 'effect':if(d.effect.type==='darkShroud'&&warlock(u))once('hex',.22,.8+.09*(d.effect.stacks||1));
    if(d.effect.type==='endurance')once('guard',.26,.91);break;
  }
 }
 return {sync,play,event,phase,get,musicBus:bus.music};
}
let ctx,engine,disabled=false;
// Inert source tags keep the packaged asset list in sync without preloading songs.
const tracks=new Map(),battleSongs=new WeakMap();
let requested='',playingSong='',player,fade,changeTimer;
function loadTracks(){
 for(const node of document.querySelector('#music-library').content.querySelectorAll('source')){
  for(const scene of node.dataset.scene.split(' '))tracks.set(scene,node.getAttribute('src'));
 }
}
function battleMusic(battle,ranked){
 if(!battleSongs.has(battle)){
  const choice=ranked?'arena':'combat-'+(1+Math.floor(Math.random()*3));
  battleSongs.set(battle,choice);
 }
 music(battleSongs.get(battle));
}
function mapMusic(zone){
 music(zone?.dungeon?'dungeon':zone?.id);
}
function music(scene){
 const next=tracks.get(scene)||'';
 if(next===requested)return;
 requested=next;
 clearTimeout(changeTimer);
 if(player&&!player.paused&&playingSong!==requested){
  if(fade)fade.gain.setTargetAtTime(0,ctx.currentTime,.085);
  else player.pause();
  changeTimer=setTimeout(()=>{changeTimer=null;syncMusic();},fade?340:0);
 }else{
  changeTimer=null;syncMusic();
 }
}
function syncMusic(){
 if(!engine||changeTimer)return;
 try{
  if(!requested){
   if(player&&playingSong){player.pause();player.removeAttribute('src');player.load();playingSong='';}
   return;
  }
  if(settings.mute||!settings.master||!settings.music||document.hidden&&settings.quiet){
   player?.pause();return;
  }
  if(!player){
   player=new Audio();player.loop=true;
   // file URLs have opaque origins. Keep the native output for offline play.
   if(location.protocol!=='file:'&&ctx.createMediaElementSource){
    fade=ctx.createGain();fade.gain.value=0;
    ctx.createMediaElementSource(player).connect(fade).connect(engine.musicBus);
   }
  }
  if(!fade)player.volume=settings.master*settings.music/10000;
  if(playingSong!==requested){
   player.pause();player.src=requested;playingSong=requested;
   if(fade)fade.gain.setValueAtTime(0,ctx.currentTime);
  }
  if(fade)fade.gain.setTargetAtTime(1,ctx.currentTime,.16);
  if(player.paused&&!player.error)player.play().catch(error=>{
   if(!['AbortError','NotAllowedError'].includes(error.name))console.warn('Music',error);
  });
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
   const queue=['click','select','turn','draw','slash','hit','charge','sweep','female','male','guard'];
   function warm(){if(!engine||settings.mute)return;audio(m=>m.get(queue.shift()));if(queue.length)setTimeout(warm,90);}
   setTimeout(warm,90);
  }
  if(ctx.state==='suspended'||ctx.state==='interrupted')ctx.resume().catch(()=>{});
  if(!player||player.paused)syncMusic();
 }catch{disabled=true;engine=null;}
}
function audio(fn){
 if(!engine||ctx.state==='closed'||ctx.state==='interrupted'||(ctx.state==='suspended'&&document.hidden))return;
 try{fn(engine);}catch(error){console.warn('SFX',error);engine=null;disabled=true;}
}
function cue(id,u,speed=1){
 audio(m=>{
  if(id==='turn')m.play('turn',u,.51,1,0,'turn',.24);
  else if(id==='tick')m.play('tick',u,.37,1,0,'alerts',.6);
  else if(id==='equip'||id==='learn')m.play(id==='equip'?'guard':'turn',null,.38,1.14,0,'ui');
  else if(id==='click'||id==='select')m.play(id,u,id==='click' ? 0.29:.35,1,0,'ui',.038);
  else if(id==='level'||id==='win'||id==='loss')m.play(id,u,.56,1,id==='level' ? 0.65:0,'alerts',.8);

 });
}
// One gait cycle is 2.2 m. Sample both feet, never replay missed frames.
function footsteps(zone,previous,current,unit=null,speed=1){
 if(current<=previous||Math.floor(previous*2)===Math.floor(current*2))return;
 const surface=/factory|sewer/.test(zone)?'metal':
  /cave|tomb|dungeon|solgaard|ranked/.test(zone)?'stone':
  /irrowa|irrawa|forest|vale|mawles|west-relay/.test(zone)?'grass':'dirt';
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
 dialog.innerHTML=`<form method="dialog"><header><h2 id="audio-title">Cài đặt âm thanh</h2><button aria-label="Đóng">×</button></header>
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
  home.textContent=settings.mute||!settings.master?'Cài đặt âm thanh · Tắt':'Cài đặt âm thanh';
  status.textContent=disabled?'Trình duyệt chưa hỗ trợ phát âm thanh.':'';
 }
 function save(){
  render();unlock();engine?.sync();syncMusic();
  try{localStorage.setItem(key,JSON.stringify(settings));}catch{status.textContent='Cài đặt chỉ có hiệu lực trong phiên này.';}
 }
 render();
 home.onclick=button.onclick=e=>{render();root.RemnantUI.openModal(dialog,e.currentTarget);};
 dialog.oninput=e=>{
  const i=e.target;if(i.tagName!=='INPUT')return;
  settings[i.name]=i.type==='checkbox'?i.checked:i.valueAsNumber;save();
 };
 dialog.querySelector('[data-default]').onclick=()=>{Object.assign(settings,defaults);save();};
 dialog.querySelector('[data-test]').onclick=()=>audio(m=>{m.play('slash',null,.48);m.play('hit',null,.62,1,.19);});
 for(const event of ['pointerdown','keydown','touchend'])document.addEventListener(event,unlock,{capture:true,passive:true});
 document.addEventListener('click',e=>{if(e.target.closest('button:enabled')&&!e.target.closest('#field,[data-test]'))cue('click');},true);
 document.addEventListener('visibilitychange',()=>{engine?.sync();syncMusic();});
}
root.RemnantSFX={install,mapMusic,battleMusic,stopMusic:()=>music(null),cue,footsteps,phase:(...args)=>audio(m=>m.phase(...args)),event:(...args)=>audio(m=>m.event(...args))};
})(globalThis);
