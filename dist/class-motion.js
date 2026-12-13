(function(root){
'use strict';
// Only presentation data is registered here. Each class owns separate gender/view atlases.
const packs=new Map(),atlases={},clamp=n=>Math.max(0,Math.min(1,n));
function register(classId,pack){packs.set(classId,pack);for(const gender of Object.values(pack.genders))for(const view of Object.values(gender.views))for(const clip of Object.values(view.clips))atlases[clip.sheet]=clip;}
function sheets(){return atlases;}
function forUnit(unit={}){if(unit.companionId||unit.npc||unit.kind==='npc')return null;const pack=packs.get(unit.classId);if(!pack)return null;const gender=unit.gender==='female'?'female':'male',model=pack.genders[gender],view=unit.fxRear?'rear':'front';return {pack,model,gender,view,sheet:model.views[view].sheet};}
function phaseOffset(unit){let value=0;for(const char of String(unit.id||unit.name||''))value=(value*31+char.charCodeAt(0))%997;return value;}
function active(cast,now){return cast&&now>=cast.start&&now<cast.start+cast.duration;}
// Continuous joint offsets in the authored 160px cell, independent of combat speed.
const profiles={
 // torso travel, arm travel, trailing cloth, breathing
 Fighter:[1,1,.75,1],Paladin:[.78,.85,.72,.82],Rogue:[1.24,1.15,1.18,1.06],
 Ranger:[.86,1.08,.98,1],Warlock:[.74,.9,1.12,.92],Wizard:[.7,.96,1.24,.97]
};
const ease=t=>{t=clamp(t);return t*t*(3-2*t);};
function bodyPose(def,unit,name,now,cast){
 const cls=unit.classId,[weight,reach,cloth,breath]=profiles[cls]||profiles.Fighter;
 const time=now+phaseOffset(unit),osc=Math.sin(time*Math.PI/(3*def.model.idleMs));
 const stride=(unit.fxStride??unit.walk??0)*def.model.pace*Math.PI*2;
 const moving=!!unit.walk&&!unit.fxForcedMove;
 const settle=Number.isFinite(unit.fxMoveStop)?(unit.fxMoveStopGait??1)*(1-ease((now-unit.fxMoveStop)/140)):0;
 const gait=moving?(Number.isFinite(unit.fxMoveStart)?ease((now-unit.fxMoveStart)/115):1):settle;
 const step=gait*Math.sin(stride),bounce=gait*Math.sin(2*stride);
 const pose={gait,step,phase:stride,hip:step*1.5,bend:weight*(gait*3+step),rise:-1.35*breath*osc+1.6*bounce,
  reach:0,raise:0,twist:step*2.8,trail:cloth*(Math.sin(time/420)*1.4-gait*3+2*gait*Math.sin(stride-.8)),nod:0};
 if(name==='stun'){
  const sway=Math.sin(time*Math.PI/(3*def.model.stunMs));
  return {...pose,gait:0,step:0,hip:0,bend:sway*4,rise:1.5*Math.cos(time/180),nod:2*sway,twist:0};
 }
 if(name==='hit'){
  const p=(now-unit.hit)/def.pack.hitMs,jolt=ease(p/.22)*(1-ease((p-.22)/.78));
  pose.bend-=7*weight*jolt;pose.hip-=2*jolt;pose.nod-=3*jolt;pose.twist+=3*jolt;
 }else if(cast){
  const age=now-cast.start,release=cast.release??cast.duration*.3,flight=Math.max(1,cast.flight??cast.duration*.45);
  const waves=cast.burstCount||1;
  const load=ease(age/Math.max(1,release))*(1-ease((age-release)/(.28*flight)));
  const wave=Math.max(0,Math.min(waves-1,Math.floor((age-release)/flight)));
  const p=(age-release)/flight-wave,finish=release+flight*waves;
  const recover=1-ease((age-finish)/Math.max(1,cast.duration-finish));
  const drive=ease((p+.12)/.42)*(1-.5*ease((p-.38)/.62))*recover;
  const recoil=Math.sin(Math.PI*clamp(p)),lift=load+drive;
  let bend=drive*6-load*3,arm=drive*6-load*3,up=0,turn=0;
  switch(name){
   case 'overhead':case 'slam':case 'hammer':case 'reap':
    up=8*load-6*drive;pose.rise+=3*drive-2*load;break;
   case 'sweep':case 'fan':case 'flurry':case 'slash':case 'riposte':
    turn=5*load-6*drive;up=3*load-2*drive;break;
   case 'dash':case 'leap':case 'landing':case 'retreat':case 'blink':
    bend=(name==='retreat'?-6:7)*lift;pose.rise+=4*load;arm=-3*lift;break;
   case 'shoot':case 'power':case 'twin':case 'rain':
    bend=2*load-3*recoil;arm=3*load+2*drive;turn=4*load-2*recoil;up=name==='rain'?5*lift:0;break;
   case 'guard':case 'ward':case 'bash':case 'trap':case 'smoke':
    bend=3*lift;pose.rise+=3*lift;arm=3*drive;up=name==='trap'?-4*lift:2*load;break;
   case 'prayer':case 'invoke':case 'heal':case 'charge':case 'ritual':case 'focus':case 'enchant':case 'convert':
    bend=-2*lift;arm=1.5*lift;up=5*lift;pose.rise-=2*lift;break;
   case 'bolt':case 'curse':case 'fire':case 'frost':case 'storm':case 'gale':case 'drain':case 'harvest':case 'volley':
    // The book hand stays steady while the casting hand follows through.
    bend=3*drive-2*load;arm=4*drive;turn=cls==='Warlock'?arm*.8:1.5*load;
    up=(name==='storm'||name==='frost'?5:2)*lift;break;
  }
  pose.bend+=weight*bend;pose.hip+=weight*bend*.32;pose.reach=reach*arm;
  pose.raise=up;pose.twist+=turn;pose.trail-=cloth*(load+4*recoil+2*drive);
  pose.nod=-bend*.32;
 }
 return pose;
}
// Separate hip, shoulders, hands, trailing fabric and opposite feet. The
// bottom edge remains planted except for the swinging foot of the stride.
function joints(pose){
 const mesh=new Float64Array(50);
 for(let j=0;j<=4;j++)for(let i=0;i<=4;i++){
  const side=(i-2)/2,arm=[.1,1,.78,0,0][j]*Math.abs(side),upper=[1,.88,.36,0,0][j];
  const foot=j===4?Math.sign(side):0;
  const dx=pose.hip*[.9,1,1,.45,0][j]+upper*pose.bend+arm*(pose.reach+side*pose.twist)
   +(j===0?pose.nod:0)+(i<2&&j>=2&&j<4?pose.trail*(-side):0)+foot*pose.step*3;
  const dy=pose.rise*[1,.8,.35,.12,0][j]-pose.raise*arm-3*Math.max(0,foot*Math.cos(pose.phase))*pose.gait;
  const k=2*(j*5+i);mesh[k]=i*40+dx;mesh[k+1]=j*40+dy;
 }
 return mesh;
}

function segment(frames,p,next,blend,width=.46){
 const q=clamp(p)*frames.length,i=Math.min(frames.length-1,Math.floor(q));
 blend.next=frames[i+1]??next??frames[i];
 blend.mix=ease((q-i-1+width)/width);
 return frames[i];
}
function stageFrame(clip,cast,now,blend){const elapsed=now-cast.start,release=Math.max(0,cast.release??cast.duration*.3),flight=Math.max(1,cast.flight??cast.duration*.45);let stage,p;
 if(clip.burst&&cast.burstCount===clip.burst.steps.length){if(elapsed<release){stage=clip.burst.windup;p=elapsed/Math.max(1,release);}else if(elapsed<release+flight*cast.burstCount){const wave=Math.floor((elapsed-release)/flight);stage=clip.burst.steps[wave];p=(elapsed-release-wave*flight)/flight;}else{stage=clip.burst.recover;p=(elapsed-release-flight*cast.burstCount)/Math.max(1,cast.duration-release-flight*cast.burstCount);}const wave=Math.floor((elapsed-release)/flight);
  const next=elapsed<release?clip.burst.steps[0]:clip.burst.steps[wave+1]||clip.burst.recover;
  return segment(stage,p,stage===clip.burst.recover?0:next[0],blend,.23);}
 if(elapsed<release){stage=clip.windup;p=elapsed/Math.max(1,release);}else if(elapsed<release+flight){stage=clip.strike;p=(elapsed-release)/flight;}else{stage=clip.recover;p=(elapsed-release-flight)/Math.max(1,cast.duration-release-flight);}
 return segment(stage,p,stage===clip.windup?clip.strike[0]:stage===clip.strike?clip.recover[0]:0,blend,stage===clip.strike?.18:.4);
}
function sample(unit,now=0,m={}){const def=forUnit(unit);if(!def)return null;const {pack,model}=def,cast=unit.fxCast,cue=unit.fxClassCue,hitAge=Number.isFinite(unit.hit)?now-unit.hit:Infinity,still=!!m.still;
 const blend={mix:0};
 function loop(frames,t,width){return segment(frames,t-Math.floor(t),frames[0],blend,width);}
 let name='idle',frame=0,action=null;
 if(unit.hp<=0){name='down';}
 else if(unit.statuses?.freeze){name='frozen';}
 else if(unit.statuses?.stun||unit.statuses?.goldBind){name='stun';frame=still?pack.clips.stun.frames[2]:loop(pack.clips.stun.frames,(now+phaseOffset(unit))/model.stunMs/6,.95);}
 else if(!still){
  // A newly commanded action (including an immediate riposte) wins over an earlier flinch.
  if(hitAge>=0&&hitAge<pack.hitMs&&(!active(cast,now)||cast.start<(unit.hit||0))){name='hit';frame=segment(pack.clips.hit.frames,hitAge/pack.hitMs,0,blend);}
  else if(unit.walk&&active(cast,now)&&cast.moveClip&&pack.clips[cast.moveClip]){name=cast.moveClip;const p=clamp(((unit.fxStride||0)-cast.moveStride)/cast.moveDistance);action=cast;frame=segment(pack.clips[name].frames,p,null,blend);}
  else if(active(cast,now)){name=cast.reaction?(pack.reactions?.[cast.skillId]||'riposte'):cast.landed&&pack.clips.landing?'landing':pack.skills[cast.skillId]||pack.styles[cast.style]||pack.defaultClip||'slash';const clip=pack.clips[name];action=cast.reaction?{...cast,release:cast.duration*.2,flight:cast.duration*.45}:cast;frame=stageFrame(clip,action,now,blend);}
  else if(active(cue,now)){name=cue.clip;action=cue;frame=stageFrame(pack.clips[name],cue,now,blend);}
  else if(unit.walk&&!unit.fxForcedMove){name='walk';const stride=(unit.fxStride??unit.walk)*model.pace;frame=loop(pack.clips.walk.frames,stride,.62);}
  else if(!unit.fxForcedMove&&Number.isFinite(unit.fxMoveStop)&&now>=unit.fxMoveStop&&now-unit.fxMoveStop<140){name='walk';const stride=(unit.fxStride||0)*model.pace,t=clamp((now-unit.fxMoveStop)/140),finish=stride+.09*ease(t);frame=loop(pack.clips.walk.frames,finish,.62);if(t>.35){blend.next=0;blend.mix=ease((t-.35)/.65);}}
  else {frame=loop(pack.clips.idle.frames,(now+phaseOffset(unit))/model.idleMs/6,1);}
 }
 const banks=(pack.bankNames||['idle','walk','slash','overhead','sweep','heal','guard','charge','hit','stun']),bank=banks[Math.floor(frame/6)],image=model.views[def.view].clips[bank];
 // Ease between the actual resting frame and the distance-driven stride.
 if(name==='walk'&&unit.walk&&Number.isFinite(unit.fxMoveStart)&&now-unit.fxMoveStart<100){
  blend.next=0;blend.mix=1-ease((now-unit.fxMoveStart)/100);
 }
 if(blend.next===0&&name!=='idle')blend.next=pack.clips.idle.frames[Math.floor((now+phaseOffset(unit))/model.idleMs)%6];
 const body=!still&&name!=='down'&&name!=='frozen'?bodyPose(def,unit,name,now,action):null;
 if(blend.mix>0&&blend.next!==frame){
  blend.sheet=model.views[def.view].clips[banks[Math.floor(blend.next/6)]].sheet;
  blend.frame=blend.next%6;
 }
 return {body,blend,classId:unit.classId,sheet:image.sheet,frames:6,frame:frame%6,pose:frame,name,gender:def.gender,view:def.view};
}
function onEvent(type,data,now=0,speed=1){const unit=data.target,def=forUnit(unit);if(!def||unit.hp<=0||active(unit.fxCast,now)||unit.statuses?.stun||unit.statuses?.freeze)return false;
 let clip=null;if(type==='heal'&&data.amount>0&&!['drain','lifesteal','bloodstorm'].includes(data.kind))clip=def.pack.received?.heal||'heal';if(type==='shield'&&data.amount>0)clip=def.pack.received?.shield||'guard';if(type==='effect')clip=def.pack.effects[data.effect?.type]||null;if(!clip)return false;
 const duration=620/Math.max(.1,speed);unit.fxClassCue={clip,start:now,release:duration*.28,flight:duration*.42,duration};return true;
}
function beginMove(unit,skill,path,now=0,speed=1){const def=forUnit(unit),clip=def?.pack.moves?.[skill?.id];if(!clip)return false;const distance=path.slice(1).reduce((sum,p,i)=>sum+Math.hypot(p.x-path[i].x,p.y-path[i].y),0);if(!(distance>0))return false;const duration=distance*165/Math.max(.1,speed);unit.fxCast={skillId:skill.id,moveClip:clip,moveReverse:!!def.pack.reverseMoves?.includes(skill.id),moveFacing:unit.fxFacing||1,moveStride:unit.fxStride||0,moveDistance:distance/2.2,start:now,release:0,flight:duration,duration:duration+100};return true;}
function syncCast(unit,skill,cast,count){const def=forUnit(unit),expected=def?.pack.bursts?.[skill?.id];if(!cast||count!==expected||!(count>1))return false;if(cast.burstCount===count)return true;const originalFlight=cast.flight;cast.flight=originalFlight*(def.pack.burstStepRatio?.[skill.id]??1);cast.burstCount=count;cast.duration+=cast.flight*count-originalFlight;return true;}
function beginTransit(unit,skill,now,duration){const def=forUnit(unit),clip=def?.pack.transits?.[skill?.id];if(!clip||!(duration>0))return false;unit.fxCast={skillId:skill.id,start:now,release:duration*.3,flight:duration*.4,duration};return true;}
function drawOverlay(g,unit,height,now,m){forUnit(unit)?.pack.drawOverlay?.(g,unit,height,now,m);}
root.RemnantClassMotion={register,sheets,forUnit,sample,joints,onEvent,beginMove,beginTransit,syncCast,drawOverlay};
})(globalThis);
