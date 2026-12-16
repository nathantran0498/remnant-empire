(function(root){
'use strict';
const M=root.RemnantCompanionMotion,{joint,bone,stride,ease}=M,TAU=Math.PI*2;
// Work in the original 384 x 512 cells. Use the extended leg in the
// second row for the portions hidden by the long skirt at rest.
const front={
 head:[138,0,249,0,242,92,212,103,185,98,158,108,135,93],
 hair:[161,51,202,70,183,128,152,180,136,219,101,217,106,85],
 chest:[171,92,209,98,245,105,249,159,238,178,245,206,168,212,175,164,163,129],
 skirt:[172,189,242,190,256,245,265,317,279,425,238,433,209,438,162,435,100,425,107,326,139,260],
 train:[174,191,218,199,187,323,175,432,134,435,99,424,102,298,135,280,149,246],
 veil:[163,155,181,177,160,268,132,316,114,287,148,223],
 shoulder:[170,98,186,114,166,181,146,176,151,126],
 arm:[146,166,166,168,151,227,143,278,116,284,119,238,135,206],
 sleeve:[248,142,265,156,273,209,261,252,241,186],
 elbow:[223,116,245,126,262,148,251,172,237,164],
 wrist:[244,150,258,135,269,119,280,124,260,161,244,167],
 palm:[259,130,269,107,249,66,270,40,309,43,319,130,277,131,272,139],
 thigh:[220,260,235,258,265,278,279,295,275,310,259,317,237,307,207,301],
 shin:[253,291,276,286,302,417,278,422,253,340],
 sandal:[274,408,304,405,332,441,327,453,270,451],
 fallen:[1137,841,1536,841,1536,985,1137,985]
};
const rear={
 head:[132,0,228,0,220,85,206,108,153,114,133,76],
 hair:[150,66,208,54,216,124,194,184,168,205,136,191,111,159,116,91],
 chest:[144,89,201,87,222,116,218,154,206,180,226,209,137,225,134,153],
 skirt:[136,201,216,192,247,236,263,423,209,439,164,440,93,428,94,297,119,250],
 train:[135,203,178,206,161,438,95,428,88,282,112,279,116,254],
 veil:[128,138,151,166,124,260,110,276,112,234,98,210],
 shoulder:[121,119,148,114,137,181,111,194],
 arm:[111,170,131,179,116,237,111,281,87,286,84,240],
 sleeve:[214,143,241,165,264,265,233,304,205,181],
 elbow:[200,109,221,98,237,140,246,154,231,173,215,155],
 wrist:[228,150,253,118,268,125,247,168,235,179],
 palm:[244,129,252,109,237,87,241,42,294,40,302,124,268,128,261,138],
 thigh:[236,255,263,271,283,289,281,306,263,315,248,307,215,302],
 shin:[253,286,280,284,299,410,275,416,251,346],
 sandal:[269,401,297,397,331,437,327,448,269,448],
 fallen:[1109,839,1536,839,1536,988,1109,988]
};
const actions={
 attack:'orb','irisha-line':'throw','irisha-warmth':'prayer','irisha-steps':'hex','irisha-burst':'burst',
 'irisha-blessing':'bless','irisha-souls':'harvest','irisha-blink':'blink','irisha-fan':'fan',
 'irisha-vortex':'vortex','irisha-charm':'charm','irisha-claw':'claw'
};
function pose(f,{unit,view,rear,now,still,phase,cycle,gait,hit,dodge,stunned,action,timing}){
 const art=view.art,x=f.pivot,sole=f.baseline;
 const add=(name,pose,row=0)=>f.parts.push({name,poly:art[name],pose,row});
 const down=f.m.state==='down',age=now-unit.hit;
 const fall=down?(still||!Number.isFinite(age)?1:ease(age/430)):0;
 const buckle=Math.sin(fall*Math.PI);
 if(down)f.m.fall={depth:1,opacity:1-.35*fall};
 if(fall>=.98){
  add('fallen',[1,0,x-(rear?1322:1336),sole-(rear?988:985)]);
  return;
 }
 const {load=0,strike=0,arc=0,follow=0}=timing||{};
 const breath=still?0:Math.sin(now/560),sway=still?0:Math.sin(now/415-.55);
 const step=phase*TAU,swing=Math.sin(step)*gait,bounce=Math.sin(step*2-.55)*gait;
 const daze=stunned?1:0,roll=daze*Math.sin(now/185);
 const prayer=['prayer','bless','harvest','vortex'].includes(action);
 const sweep=action==='fan'||action==='claw';
 const force=action==='throw'||action==='claw'?1.35:action==='burst'?1.12:action==='charm' ? .45 : 1;
 // Pull in for the soul drain, sweep out for the fan and drop low at blink.
 const gather=action==='harvest'?follow:0;
 const flourish=action==='vortex'?Math.sin(TAU*arc*.5)*strike:0;
 const beckon=action==='charm'?arc:0;
 const blink=action==='blink'?strike:0;
 const drive=strike*force,reach=prayer?0:drive;
 const crouch=24*blink+22*buckle+load*10+hit*10+dodge*24+12*daze+4*roll;
 const drift=14*blink+14*reach-9*load-13*hit-30*dodge+2*swing;
 const drop=gait*2+6*bounce+crouch-6*arc-7*strike*prayer;
 const hip=[1,0,drift,drop],tilt=.15*blink-.08*beckon+.17*buckle+.012*breath+.19*gait+.17*reach-.13*load-.21*hit-.26*dodge+.13*daze+.04*roll-.075*strike*prayer;
 const torso=joint([1,0,drift,drop-3*breath],x,196,tilt);
 const head=joint(torso,x+6,94,-.62*tilt+.018*sway+.16*daze+.055*roll-.12*strike*prayer);
 const wind=.021*sway+gait*(.31+.055*Math.sin(step-.76))+.12*follow+.09*dodge;
 // Rotate about the centre of mass as the knees give way. The resting
 // drawing takes over only after the body is close to the floor.
 if(down){
  f.m.lean=1.55*fall;
  f.m.offset=-f.m.facing*fall*37;
  f.m.lift=-6.4*fall;
 }
 function leg(i){
  const {travel,arc:lift,q}=stride(phase,i,gait,cycle*60*475/160);
  const foot=x+(i?30:-37)*(1-gait)+travel+drift*.17;
  const height=sole-(rear?36:32)-lift*62;
  const knee=foot*.51+(x+drift)*.49+lift*48+19*crouch/24;
  const top=height-119+lift*13+drop*.45;
  const ankle=rear?286:290,y=rear?408:416;
  const boot=joint([1,0,foot-ankle,height-y],ankle,y,1.08*lift*(1-q)-.14*lift*q);
  const angle=Math.atan2(top+8-(244+drop),knee-x-drift)-Math.atan2(19,46);
  const a=Math.cos(angle),b=Math.sin(angle);
  add('thigh',[a,b,knee-267*a+301*b,top+8-267*b-301*a],512);
  add('shin',bone([266,296,ankle,y],knee,top,foot,height),512);
  add('sandal',boot,512);
 }
 leg(0);leg(1);
 const dress=joint(hip,x,203,wind*.49-.04*swing);
 add('skirt',dress);
 add('train',joint(hip,x,201,wind+.085*gait*Math.cos(step-.4)));
 const shoulder=rear?[215,119]:[234,125],elbow=rear?[238,159]:[251,157],wrist=rear?[257,126]:[268,127];
 const high=prayer?1.48*strike+.32*arc-.94*gather+.28*flourish:action==='hex'||action==='charm' ? .65*strike : 0;
 const aim=.8*reach-.4*load+.24*swing+.058*sway-.3*hit-.44*daze-.54*blink+.25*beckon;
 const upper=joint(torso,...shoulder,-aim-high);
 const lower=joint(upper,...elbow,aim*1.92+.52*high+.12*breath-.23*swing+.3*roll-(sweep?.73*arc:0));
 const palm=joint(lower,...wrist,-tilt-.92*aim+.48*high-.12*breath+.23*swing-.3*roll+(sweep?.73*arc:0));
 const flap=joint(torso,rear?124:164,rear?150:163,wind*1.65+.08*swing);
 const locks=joint(head,x,82,.07*sway+.22*gait+.1*follow+.13*hit);
 const circle=action==='bless'?-.86*strike:action==='hex' ? .6*follow:action==='claw'?-.42*arc:0;
 const free=joint(torso,rear?134:168,117,.45*swing+.3*gait+.045*breath+.15*hit+1.78*strike*prayer-(sweep?1.39:.87)*reach+.28*load-1.82*gather+circle-.52*flourish+.45*blink);
 const fore=joint(free,rear?122:154,173,-.47*gait-.28*swing-.24*hit-.55*load+.62*strike*prayer-.47*reach-.4*arc*sweep-.65*beckon-.84*gather);
 const orbArm=()=>{add('sleeve',joint(torso,...shoulder,1.12*wind));add('elbow',upper);add('wrist',lower);add('palm',palm);};
 const freeArm=()=>{add('veil',flap);add('shoulder',free);add('arm',fore);};
 if(rear)freeArm();else{add('hair',locks);orbArm();}
 add('chest',torso);
 if(rear){orbArm();add('hair',locks);}else freeArm();
 add('head',head);
}
function view(sheet,art,pivot,baseline){
 return {sheet,art,pivot,atlas:{width:1536,height:1024,cols:4,rows:2,bodyHeight:475,baseline,rects:[[82,0,242,481,0,0,384,512]]}};
}
M.register('irisha',{cycle:2.2,actions,pose,views:{front:view('irisha',front,192,473),rear:view('irisha-rear',rear,184,477)}});
})(globalThis);
