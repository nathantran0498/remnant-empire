(function(root){
'use strict';
// Only presentation data is registered here. Each class owns separate gender/view atlases.
const packs=new Map(),atlases={},clamp=n=>Math.max(0,Math.min(1,n));
function register(classId,pack){packs.set(classId,pack);for(const gender of Object.values(pack.genders))for(const view of Object.values(gender.views))for(const clip of Object.values(view.clips))atlases[clip.sheet]=clip;}
function sheets(){return atlases;}
function forUnit(unit={}){if(unit.companionId||unit.npc||unit.kind==='npc')return null;const pack=packs.get(unit.classId);if(!pack)return null;const gender=unit.gender==='female'?'female':'male',model=pack.genders[gender],view=unit.fxRear?'rear':'front';return {pack,model,gender,view,sheet:model.views[view].sheet};}
function phaseOffset(unit){let value=0;for(const char of String(unit.id||unit.name||''))value=(value*31+char.charCodeAt(0))%997;return value;}
function active(cast,now){return cast&&now>=cast.start&&now<cast.start+cast.duration;}
function stageFrame(clip,cast,now){const elapsed=now-cast.start,release=Math.max(0,cast.release??cast.duration*.3),flight=Math.max(1,cast.flight??cast.duration*.45);let stage,p;
 if(clip.burst&&cast.burstCount===clip.burst.steps.length){if(elapsed<release){stage=clip.burst.windup;p=elapsed/Math.max(1,release);}else if(elapsed<release+flight*cast.burstCount){const wave=Math.floor((elapsed-release)/flight);stage=clip.burst.steps[wave];p=(elapsed-release-wave*flight)/flight;}else{stage=clip.burst.recover;p=(elapsed-release-flight*cast.burstCount)/Math.max(1,cast.duration-release-flight*cast.burstCount);}return stage[Math.min(stage.length-1,Math.floor(clamp(p)*stage.length))];}
 if(elapsed<release){stage=clip.windup;p=elapsed/Math.max(1,release);}else if(elapsed<release+flight){stage=clip.strike;p=(elapsed-release)/flight;}else{stage=clip.recover;p=(elapsed-release-flight)/Math.max(1,cast.duration-release-flight);}
 return stage[Math.min(stage.length-1,Math.floor(clamp(p)*stage.length))];
}
function sample(unit,now=0,m={}){const def=forUnit(unit);if(!def)return null;const {pack,model}=def,cast=unit.fxCast,cue=unit.fxClassCue,hitAge=Number.isFinite(unit.hit)?now-unit.hit:Infinity,still=!!m.still;
 let name='idle',frame=0;
 if(unit.hp<=0){name='down';}
 else if(unit.statuses?.freeze){name='frozen';}
 else if(unit.statuses?.stun||unit.statuses?.goldBind){name='stun';frame=pack.clips.stun.frames[still?2:Math.floor((now+phaseOffset(unit))/model.stunMs)%6];}
 else if(!still){
  // A newly commanded action (including an immediate riposte) wins over an earlier flinch.
  if(hitAge>=0&&hitAge<pack.hitMs&&(!active(cast,now)||cast.start<(unit.hit||0))){name='hit';frame=pack.clips.hit.frames[Math.min(5,Math.floor(hitAge/pack.hitMs*6))];}
  else if(unit.walk&&active(cast,now)&&cast.moveClip&&pack.clips[cast.moveClip]){name=cast.moveClip;const p=clamp(((unit.fxStride||0)-cast.moveStride)/cast.moveDistance);frame=pack.clips[name].frames[Math.min(5,Math.floor(p*6))];}
  else if(active(cast,now)){name=cast.reaction?(pack.reactions?.[cast.skillId]||'riposte'):cast.landed&&pack.clips.landing?'landing':pack.skills[cast.skillId]||pack.styles[cast.style]||pack.defaultClip||'slash';const clip=pack.clips[name];frame=stageFrame(clip,cast.reaction?{...cast,release:cast.duration*.2,flight:cast.duration*.45}:cast,now);}
  else if(active(cue,now)){name=cue.clip;frame=stageFrame(pack.clips[name],cue,now);}
  else if(unit.walk&&!unit.fxForcedMove){name='walk';const stride=(unit.fxStride??unit.walk)*model.pace;frame=pack.clips.walk.frames[Math.floor(((stride%1+1)%1)*6)];}
  else if(!unit.fxForcedMove&&Number.isFinite(unit.fxMoveStop)&&now>=unit.fxMoveStop&&now-unit.fxMoveStop<140){name='walk';const stride=(unit.fxStride||0)*model.pace,t=clamp((now-unit.fxMoveStop)/140),finish=stride+(Math.ceil(stride)-stride)*t;frame=pack.clips.walk.frames[Math.floor(((finish%1+1)%1)*6)];}
  else {frame=pack.clips.idle.frames[Math.floor((now+phaseOffset(unit))/model.idleMs)%6];}
 }
 const bank=(pack.bankNames||['idle','walk','slash','overhead','sweep','heal','guard','charge','hit','stun'])[Math.floor(frame/6)],image=model.views[def.view].clips[bank];
 return {classId:unit.classId,sheet:image.sheet,frames:6,frame:frame%6,pose:frame,name,gender:def.gender,view:def.view};
}
function onEvent(type,data,now=0,speed=1){const unit=data.target,def=forUnit(unit);if(!def||unit.hp<=0||active(unit.fxCast,now)||unit.statuses?.stun||unit.statuses?.freeze)return false;
 let clip=null;if(type==='heal'&&data.amount>0&&!['drain','lifesteal','bloodstorm'].includes(data.kind))clip=def.pack.received?.heal||'heal';if(type==='shield'&&data.amount>0)clip=def.pack.received?.shield||'guard';if(type==='effect')clip=def.pack.effects[data.effect?.type]||null;if(!clip)return false;
 const duration=620/Math.max(.1,speed);unit.fxClassCue={clip,start:now,release:duration*.28,flight:duration*.42,duration};return true;
}
function beginMove(unit,skill,path,now=0,speed=1){const def=forUnit(unit),clip=def?.pack.moves?.[skill?.id];if(!clip)return false;const distance=path.slice(1).reduce((sum,p,i)=>sum+Math.hypot(p.x-path[i].x,p.y-path[i].y),0);if(!(distance>0))return false;const duration=distance*165/Math.max(.1,speed);unit.fxCast={skillId:skill.id,moveClip:clip,moveReverse:!!def.pack.reverseMoves?.includes(skill.id),moveFacing:unit.fxFacing||1,moveStride:unit.fxStride||0,moveDistance:distance/2.2,start:now,release:0,flight:duration,duration:duration+100};return true;}
function syncCast(unit,skill,cast,count){const def=forUnit(unit),expected=def?.pack.bursts?.[skill?.id];if(!cast||count!==expected||!(count>1))return false;if(cast.burstCount===count)return true;const originalFlight=cast.flight;cast.flight=originalFlight*(def.pack.burstStepRatio?.[skill.id]??1);cast.burstCount=count;cast.duration+=cast.flight*count-originalFlight;return true;}
function beginTransit(unit,skill,now,duration){const def=forUnit(unit),clip=def?.pack.transits?.[skill?.id];if(!clip||!(duration>0))return false;unit.fxCast={skillId:skill.id,start:now,release:duration*.3,flight:duration*.4,duration};return true;}
function drawOverlay(g,unit,height,now,m){forUnit(unit)?.pack.drawOverlay?.(g,unit,height,now,m);}
root.RemnantClassMotion={register,sheets,forUnit,sample,onEvent,beginMove,beginTransit,syncCast,drawOverlay};
})(globalThis);
