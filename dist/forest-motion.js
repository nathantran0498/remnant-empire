(function(root){
'use strict';
// Six rows of six independently drawn poses per creature; no sprite deformation.
const SHEETS=/* FOREST_SHEETS_START */{"wolf":{"width":960,"height":960,"cols":6,"rows":6,"baseline":148,"bodyHeight":118,"rects":[[9,26,142,118,0,-4,160,160],[172,25,138,118,160,-5,160,160],[328,22,143,122,320,-4,160,160],[490,25,139,118,480,-5,160,160],[651,27,138,118,640,-3,160,160],[812,26,138,118,800,-4,160,160],[6,185,149,113,0,150,160,160],[166,187,151,111,160,150,160,160],[327,185,146,114,320,151,160,160],[487,188,148,110,480,150,160,160],[647,186,150,112,640,150,160,160],[808,186,147,114,800,152,160,160],[9,347,143,117,0,316,160,160],[166,348,147,116,160,316,160,160],[327,345,146,115,320,312,160,160],[487,349,149,110,480,311,160,160],[648,350,145,109,640,311,160,160],[809,347,142,117,800,316,160,160],[10,507,142,118,0,477,160,160],[167,511,150,116,160,479,160,160],[330,515,145,111,320,478,160,160],[487,512,146,112,480,476,160,160],[646,507,145,113,640,472,160,160],[810,506,142,119,800,477,160,160],[11,666,141,117,0,635,160,160],[165,681,148,103,160,636,160,160],[325,662,151,111,320,637,160,160],[487,658,152,89,480,611,160,160],[646,672,146,110,640,634,160,160],[810,668,142,116,800,636,160,160],[10,827,142,118,0,797,160,160],[165,834,150,110,160,796,160,160],[325,819,136,125,320,796,160,160],[487,808,124,136,480,796,160,160],[645,829,136,115,640,796,160,160],[808,828,142,117,800,797,160,160]]},"bandit":{"width":960,"height":960,"cols":6,"rows":6,"baseline":148,"bodyHeight":130,"rects":[[25,27,107,130,0,9,160,160],[191,23,100,134,160,9,160,160],[352,19,97,135,320,6,160,160],[507,25,99,130,480,7,160,160],[673,30,98,124,640,6,160,160],[828,27,103,130,800,9,160,160],[28,180,96,133,0,165,160,160],[189,175,102,137,160,164,160,160],[354,175,101,138,320,165,160,160],[508,180,107,133,480,165,160,160],[677,178,97,131,640,161,160,160],[826,180,109,130,800,162,160,160],[25,340,102,130,0,322,160,160],[183,335,110,135,160,322,160,160],[337,334,117,136,320,322,160,160],[494,339,146,130,480,321,160,160],[640,342,160,130,640,324,160,160],[800,341,129,129,800,322,160,160],[26,502,99,133,0,487,160,160],[178,498,123,137,160,487,160,160],[335,484,128,152,320,488,160,160],[495,493,117,143,480,488,160,160],[654,523,146,114,640,489,160,160],[800,507,131,127,800,486,160,160],[32,659,91,132,0,643,160,160],[185,657,104,134,160,643,160,160],[341,658,108,133,320,643,160,160],[496,660,144,131,480,643,160,160],[640,665,134,126,640,643,160,160],[830,659,97,132,800,643,160,160],[27,819,101,132,0,803,160,160],[189,817,95,134,160,803,160,160],[340,816,105,135,320,803,160,160],[495,822,108,129,480,803,160,160],[661,823,109,128,640,803,160,160],[824,819,103,132,800,803,160,160]]},"archer":{"width":960,"height":960,"cols":6,"rows":6,"baseline":148,"bodyHeight":133,"rects":[[36,21,109,134,0,7,160,160],[191,19,110,134,160,5,160,160],[348,14,114,137,320,3,160,160],[506,21,118,132,480,5,160,160],[666,25,117,128,640,5,160,160],[837,21,109,132,800,5,160,160],[31,177,108,130,0,159,160,160],[192,174,109,130,160,156,160,160],[350,173,108,132,320,157,160,160],[514,174,101,135,480,161,160,160],[672,172,108,137,640,161,160,160],[831,178,105,128,800,158,160,160],[33,338,110,134,0,324,160,160],[190,337,111,134,160,323,160,160],[343,327,121,143,320,322,160,160],[499,323,136,147,480,322,160,160],[665,323,130,148,640,323,160,160],[826,339,116,132,800,323,160,160],[23,504,122,128,0,484,160,160],[184,502,117,130,160,484,160,160],[332,487,134,145,320,484,160,160],[491,482,139,148,480,482,160,160],[653,483,137,146,640,481,160,160],[823,503,120,128,800,483,160,160],[26,657,117,134,0,643,160,160],[180,664,122,127,160,643,160,160],[335,671,125,120,320,643,160,160],[489,675,130,116,480,643,160,160],[652,676,132,114,640,642,160,160],[823,662,119,130,800,644,160,160],[34,817,107,135,0,804,160,160],[191,821,109,131,160,804,160,160],[350,822,111,130,320,804,160,160],[507,821,114,131,480,804,160,160],[673,816,107,136,640,804,160,160],[833,816,108,136,800,804,160,160]]},"shaman":{"width":960,"height":960,"cols":6,"rows":6,"baseline":148,"bodyHeight":135,"rects":[[27,24,124,136,0,12,160,160],[187,20,118,140,160,12,160,160],[345,18,117,142,320,12,160,160],[499,26,117,134,480,12,160,160],[658,29,116,131,640,12,160,160],[814,29,124,131,800,12,160,160],[21,160,128,154,0,166,160,160],[180,160,129,154,160,166,160,160],[337,175,126,134,320,161,160,160],[492,160,124,154,480,166,160,160],[655,160,117,155,640,167,160,160],[807,160,124,154,800,166,160,160],[23,332,124,138,0,322,160,160],[181,328,123,142,160,322,160,160],[331,326,128,143,320,321,160,160],[480,327,141,143,480,322,160,160],[641,328,136,142,640,322,160,160],[802,332,129,138,800,322,160,160],[23,487,127,141,0,480,160,160],[179,488,125,140,160,480,160,160],[328,485,135,143,320,480,160,160],[484,486,146,142,480,480,160,160],[643,490,135,138,640,480,160,160],[809,491,127,137,800,480,160,160],[22,648,121,138,0,638,160,160],[178,648,123,138,160,638,160,160],[326,642,154,144,320,638,160,160],[480,643,160,143,480,638,160,160],[640,646,147,140,640,638,160,160],[807,650,127,136,800,638,160,160],[25,805,119,141,0,798,160,160],[182,803,122,143,160,798,160,160],[335,804,125,142,320,798,160,160],[492,803,127,143,480,798,160,160],[646,804,134,142,640,798,160,160],[812,806,124,140,800,798,160,160]]},"alpha":{"width":960,"height":960,"cols":6,"rows":6,"baseline":148,"bodyHeight":110,"rects":[[11,34,135,109,0,-5,160,160],[171,30,135,113,160,-5,160,160],[331,26,136,117,320,-5,160,160],[492,32,135,110,480,-6,160,160],[653,38,132,104,640,-6,160,160],[811,36,136,106,800,-6,160,160],[8,188,141,107,0,147,160,160],[167,187,146,108,160,147,160,160],[326,190,147,104,320,146,160,160],[483,190,151,105,480,147,160,160],[648,189,145,102,640,143,160,160],[810,189,143,102,800,143,160,160],[11,350,134,109,0,311,160,160],[167,345,145,114,160,311,160,160],[325,332,135,127,320,311,160,160],[482,349,152,109,480,310,160,160],[647,347,144,110,640,309,160,160],[813,351,133,108,800,311,160,160],[11,506,136,112,0,470,160,160],[163,516,148,101,160,469,160,160],[324,522,145,94,320,468,160,160],[484,520,152,95,480,467,160,160],[646,514,148,104,640,470,160,160],[810,507,137,111,800,470,160,160],[7,671,141,108,0,631,160,160],[167,663,146,116,160,631,160,160],[324,653,145,126,320,631,160,160],[482,657,145,122,480,631,160,160],[645,664,147,115,640,631,160,160],[809,671,140,108,800,631,160,160],[10,832,137,108,0,792,160,160],[164,833,143,107,160,792,160,160],[329,825,141,116,320,793,160,160],[485,826,154,114,480,792,160,160],[646,830,146,110,640,792,160,160],[811,830,136,110,800,792,160,160]]}}/* FOREST_SHEETS_END */;
const CLIPS={
 wolf:{names:['idle','walk','bite','rend','pounce','howl'],pace:1.35,skills:{attack:2,'npc-wolf-bite':3,'npc-wolf-pounce':4,'npc-wolf-howl':5},actions:{bite:2,pounce:4,roar:5}},
 bandit:{names:['idle','walk','slash','cleave','bash','guard'],pace:1.05,skills:{attack:2,'npc-guard-slash':3,'npc-guard-bash':4,'npc-guard-guard':5},actions:{slash:2,slam:4,guard:5}},
 archer:{names:['idle','walk','shoot','aim','snare','focus'],pace:1.05,projectiles:[2,3,4],skills:{attack:2,'npc-archer-aim':3,'npc-archer-snare':4,'npc-archer-focus':5},actions:{shoot:2,guard:5}},
 shaman:{names:['idle','walk','bolt','fire','pulse','ward'],pace:.85,projectiles:[2,3],skills:{attack:2,'npc-mage-fire':3,'npc-mage-pulse':4,'npc-mage-ward':5},actions:{cast:2,guard:5}},
 alpha:{names:['idle','walk','bite','rend','roar','hunt'],pace:1.1,skills:{attack:2,'npc-alpha-rend':3,'npc-alpha-roar':4,'npc-alpha-hunt':5},actions:{bite:2,roar:4,guard:5}}
};
const PACKS=[{region:'irrawa',SHEETS,CLIPS},...(root.RemnantMotionPacks||[])];
const clamp=n=>Math.max(0,Math.min(1,n));
const active=(cast,now)=>cast&&now>=cast.start&&now<cast.start+cast.duration;
const phaseOffset=(unit,type)=>Array.from(String(unit.id||type)).reduce((n,c)=>n+c.charCodeAt(0),0)*19;
function forUnit(unit={}){
 if(unit.classId||unit.companionId||(unit.kind==='npc'||unit.npc)&&unit.id!=='isaac-tomb')return null;
 const type=unit.foeType||unit.species||unit.archetype||unit.id;
 const pack=PACKS.find(p=>p.CLIPS[type]&&(p.SHEETS[type]||p.CLIPS[type].sheet));
 return pack?{type,clip:pack.CLIPS[type],sheet:pack.CLIPS[type].sheet||pack.region+'-'+type}:null;
}
function sample(unit,now=0,{still=false,state='idle'}={}){
 const def=forUnit(unit);if(!def)return null;
 const {clip}=def,cast=active(unit.fxCast,now)?unit.fxCast:!unit.walk&&active(unit.fxProc,now)?unit.fxProc:unit.fxCast,elapsed=cast?now-cast.start:-1;
 let row=0,frame=0;
 if(clip.stationary){
  const pose=still?0:Math.floor((now+phaseOffset(unit,def.type))/clip.idleMs)%6;
  return {...def,row:0,frame:pose,pose,name:clip.names[0],frames:6};
 }
 if(clip.reactions&&!still&&state==='frozen'&&unit.statuses?.stun&&!unit.statuses.freeze){
  row=7;frame=Math.floor((now+phaseOffset(unit,def.type))/180)%6;
 }else if(clip.reactions&&!still&&state==='hit'){
  row=6;frame=Math.min(5,Math.floor(clamp((now-unit.hit)/240)*6));
 }else if(!still&&!['down','frozen'].includes(state)){
  if(cast&&elapsed>=0&&elapsed<cast.duration){
   row=clip.skills[cast.skillId]??clip.actions[cast.action]??2;
   const release=Math.max(0,cast.release??cast.duration*.3),flight=Math.max(0,cast.flight??cast.duration*.5),projectile=clip.projectiles?.includes(row);
   if(elapsed<release){const phases=projectile?[0,1,2,3]:[0,1,2];frame=phases[Math.min(phases.length-1,Math.floor(elapsed/Math.max(1,release)*phases.length))];}
   else if(elapsed<release+flight){const p=clamp((elapsed-release)/Math.max(1,flight));frame=projectile?4:row===5||clip.holds?.includes(row)||clip.names[row]==='roar'?3:p<.6?2:3;}
   else {const phases=projectile?[4,5]:[3,4,5],p=clamp((elapsed-release-flight)/Math.max(1,cast.duration-release-flight));frame=phases[Math.min(phases.length-1,Math.floor(p*phases.length))];}
  }else if(unit.walk&&!unit.fxForcedMove){
   row=1;const stride=(unit.fxStride??unit.walk)*clip.pace;frame=clip.flightMs?Math.floor((now+phaseOffset(unit,def.type))/clip.flightMs)%6:Math.floor(((stride%1+1)%1)*6);
  }else if(!clip.flightMs&&!unit.fxForcedMove&&Number.isFinite(unit.fxMoveStop)&&now>=unit.fxMoveStop&&now-unit.fxMoveStop<140){
   row=1;const stride=(unit.fxStride||0)*clip.pace,p=clamp((now-unit.fxMoveStop)/140),end=Math.ceil(stride);frame=Math.floor((((stride+(end-stride)*p)%1+1)%1)*6);
  }else{
   frame=Math.floor((now+phaseOffset(unit,def.type))/(clip.idleMs||240))%6;
  }
 }
 return {...def,row,pose:frame,frame:row*6+frame,name:clip.names[row],frames:clip.names.length*6};
}
function onEffect(unit,effect,now=0){
 const skillId=forUnit(unit)?.clip.effects?.[effect?.type];if(!skillId||unit.hp<=0)return false;
 // Visual reaction only: never spend resources or replace an attack already in progress.
 unit.fxProc={skillId,start:now,release:200,flight:260,duration:680};return true;
}
root.RemnantForestMotion={SHEETS,CLIPS,PACKS,forUnit,sample,onEffect};
})(globalThis);
