(function(root){
'use strict';
const R=root.RemnantRules,E=root.RemnantEffects,P=root.RemnantProgression;
const companionGear=()=>root.RemnantCompanionGear;
const emit=(ctx,type,data)=>{syncCompanionPassives(ctx);ctx.emit?.(type,data);},log=(ctx,text)=>ctx.log?.(text),rand=ctx=>ctx.random||Math.random;
let effectOrder=0;
const actors=ctx=>typeof ctx.actors==='function'?ctx.actors():ctx.actors||[];
function syncCompanionPassives(ctx){const all=actors(ctx);root.RemnantIrisha?.syncAura(all);for(const unit of all){if(!unit.buffs)continue;const active=unit.hp>0,flags=unit.passives||{};
 const set=(type,values)=>{if(!values){delete unit.buffs[type];return;}const old=unit.buffs[type];if(!old||Object.entries(values).some(([key,value])=>old[key]!==value))unit.buffs[type]=R.createTimedEffect(unit,{type,turns:1,permanent:true,...values});};
 const affected=active&&flags.darkArts?all.filter(target=>target.hp>0&&target.team!==unit.team&&Object.entries(target.statuses||{}).some(([type,e])=>e.sourceId===unit.id&&(e.permanent||e.turns>0)&&(E.DEFINITIONS[type]?.polarity||e.polarity)==='negative')).length:0;
 set('darkArts',affected?{amount:flags.darkArts,stacks:Math.min(3,affected),durationLabel:'Khi kẻ địch còn bất lợi do bản thân gây ra'}:null);
 const hound=active&&flags.houndCrit&&all.some(a=>a.hp>0&&a.summonerId===unit.id&&a.species==='soulHound');set('houndBond',hound?{amount:flags.houndCrit,stacks:1,displayCount:'∞',durationLabel:'Khi Quỷ Cẩu còn cùng tham chiến'}:null);
 const tiers=active&&flags.woundedRecovery?R.missingHealthTiers(unit):0;set('woundedRecovery',tiers?{power:flags.woundedRecovery*tiers,stacks:tiers,durationLabel:'Theo Máu hiện tại'}:null);
}root.RemnantPsychic?.sync(ctx);root.RemnantWrathnar?.sync(ctx);root.RemnantZagreus?.sync(ctx);}
function beginBattle(all,order,ctx={actors:all}){for(const unit of all)delete unit.buffs.deathblade;const first=order.find(a=>a.hp>0);if(first?.passives?.deathblade)applyEffect(first,first,{type:'deathblade',power:first.passives.deathblade,turns:1,permanent:true,displayCount:'∞',durationLabel:'Đến khi tấn công'},ctx);root.RemnantPsychic?.beginBattle(all,ctx);syncCompanionPassives(ctx);}
function healthHoldReturned(target,effect,ctx){const hold=effect?.healthHold;if(effect?.type!=='soulShock'||!hold?.released)return;log(ctx,`${target.name}: Hoảng Hồn kết thúc, trả ${R.round2(hold.returned||0)} Máu và khôi phục trần Máu.`);emit(ctx,'healthHold',{target,amount:hold.returned||0,released:true});}
function restoreEffects(unit){root.RemnantZagreus?.restore(unit);root.RemnantWrathnar?.watch(unit);const appearanceRestored=!!unit.sativaReanimated&&unit.classId==='Hồi sinh';if(appearanceRestored)delete unit.classId;const effect=unit.statuses?.soulShock;if(!effect)return appearanceRestored;if(effect.healthHold){if(!effect.healthHold.released)unit.maxhp=effect.healthHold.maxhp*.7;return appearanceRestored;}delete effect.power;R.applyHealthHold(unit,effect);return true;}
function releaseAttack(source,skill,ctx){if(skill.openingPower!==undefined)return skill;const buff=source.buffs?.deathblade,power=source.hp>0&&!(skill.id==='attack'&&source.statuses.disarm)&&R.damageTypeOf(skill)?buff?.power||0:0;if(power){delete source.buffs.deathblade;emit(ctx,'expire',{target:source,type:'deathblade',effect:buff});}return {...skill,openingPower:power};}
function makeActor(stats,extra={}){return {...stats,...extra,baseStats:{...stats},hp:extra.hp??stats.health,maxhp:stats.health,mana:extra.mana??stats.energy,maxMana:stats.energy,baseMove:stats.speed,move:stats.speed,maxMove:stats.speed,turnMoveBonus:0,shield:0,turnCount:0,action:true,bonus:true,statuses:{},buffs:{},passives:{...(stats.passiveFlags||{})},passiveCooldowns:{},cooldowns:{},equipmentItems:extra.equipmentItems||[]};}
function heal(unit,amount,ctx,visual={}){if(unit.hp<=0||unit.statuses.disease)return 0;const bonus=1+R.receivedHealingBonus(unit),chill=1-Math.min(1,(unit.statuses.chill?.power||0)+(unit.statuses.wounded?.power||0)+(unit.statuses.mortalWound ? .4 : 0)+(unit.statuses.fangBlood?.healingPenalty||0)),n=Math.max(0,Math.min(unit.maxhp-unit.hp,Math.floor(amount*bonus*chill*(root.RemnantTide?.recovery(unit)??1)+1e-9)));unit.hp+=n;if(n){emit(ctx,'heal',{target:unit,amount:n,...visual,healer:visual.healer||visual.source||unit});root.RemnantCaster?.healed(unit,n,visual,ctx);}return n;}
// Meal state lives on the timed buff, so replacement, replays and battle snapshots agree.
const mealOf=unit=>Object.values(unit.buffs||{}).find(e=>e?.mealId);
function mealShield(unit,e,ratio,ctx){
 if(unit.hp<=0||e.used)return;
 e.used=true;e.foodShield=ratio;
 e.amount=Math.max(1,Math.floor(unit.maxhp*ratio+1e-9));
 unit.shield+=e.amount;emit(ctx,'shield',{target:unit,amount:e.amount});
}
function walked(unit,metres,ctx){
 unit.walkedMetres=(unit.walkedMetres||0)+metres;
 const e=unit.buffs?.['meal:captain']||unit.buffs?.['meal:shrimp-roll'];
 if(!e||e.used||unit.hp<=0)return;
 if(e.mealId==='captain'&&unit.walkedMetres>=2-1e-8)mealShield(unit,e,.06,ctx);
 if(e.mealId==='shrimp-roll'&&unit.walkedMetres>=1.5-1e-8){e.statFlat={evasion:10};e.used=true;}
}
function mealEnd(unit,ctx){
 const e=mealOf(unit);
 if(!e||unit.hp<=0||e.lastMealTurn===unit.turnCount)return;
 e.lastMealTurn=unit.turnCount;
 const restore=ratio=>heal(unit,(unit.maxhp-unit.hp)*ratio,ctx,{source:unit,kind:'food'});
 switch(e.mealId){
  case 'pepper-soup':restoreEnergy(unit,4,ctx);break;
  case 'shrimp-soup':restoreEnergy(unit,3,ctx);restore(.05);break;
  case 'soup':restore(.05);break;
  case 'stew':if(!unit.walkedMetres&&unit.hp<unit.maxhp*.5)restore(.08);break;
  case 'night-shift':if(unit.mealAction&&unit.mealBonus)restore(.06);break;
 }
}
function mealHit(source,target,skill,ctx){
 const e=mealOf(source);
 if(!e||e.used||skill.kind==='trap')return 1;
 const moved=source.walkedMetres||0;
 switch(e.mealId){
  case 'spicy-egg':if(moved>=1-1e-8){e.used=true;return 1.06;}break;
  case 'ash':if(target.hp>target.maxhp*.8){e.used=true;return 1.07;}break;
  case 'fish-butter':if(!moved&&R.damageTypeOf(skill)==='magic'&&e.lastHit!==source.turnCount){e.lastHit=source.turnCount;return 1.05;}break;
  case 'pan':if(moved>=2-1e-8&&Math.hypot(source.x-target.x,source.y-target.y)<=1.5){e.used=true;return 1.08;}break;
  case 'spark-boar':if(e.primed){e.used=true;return 1.08;}break;
 }
 return 1;
}
function mealAim(source,target,ctx){
 const e=source.buffs['meal:coast'];
 if(!e||source.walkedMetres||e.aimTurn===source.turnCount||Math.hypot(source.x-target.x,source.y-target.y)<=1.5)return 0;
 e.aimTurn=source.turnCount;return 10;
}
function damage(unit,amount,{source=null,type='physical',critical=false,effect=null,strike=null,redirected=false,exact=false}={},ctx){if(unit.hp<=0||amount<=0)return 0;if(source?.mirror&&!exact)amount*=.75;if(!redirected&&!exact)amount*=(root.RemnantMartial?.protection(source,unit,ctx)??1)*(root.RemnantPsychic?.protection(source,unit,ctx)??1);
 if(!exact&&!redirected&&ctx?.bossField){
  const fieldFactor=root.RemnantBossField.multiplier(ctx.bossField,source,unit,type);
  if(fieldFactor!==1)amount=amount*fieldFactor+1e-9;
 }
 if(!exact&&!redirected&&type!=='true'&&unit.foeType==='towerKeeper')amount*=root.RemnantTower.protection(unit,ctx);
 if(!exact)amount*=root.RemnantCoast?.protection(unit)??1;
 let shattered=false;
 const n=Math.max(1,Math.floor(amount)),absorbed=exact?0:Math.min(unit.shield,n);if(strike)strike.mitigated=(strike.mitigated||0)+n;
 unit.shield-=absorbed;
 let remaining=absorbed;
 for(const [key,layer] of Object.entries(unit.buffs)){
  if(!layer||(!key.startsWith('shield:')&&!layer.foodShield)||!remaining)continue;
  const spent=Math.min(layer.amount,remaining);
  layer.amount-=spent;
  remaining-=spent;
  if(layer.amount===0&&!layer.foodShield){
   if(key===root.RemnantCoast?.layer)shattered=true;
   delete unit.buffs[key];
  }
 }
 const nightmare=root.RemnantMind?.redirectDamage(unit,n-absorbed,{source,type,strike,redirected:redirected||exact},ctx)||0;
 const shared=nightmare+(root.RemnantCompanions?.redirectDamage(unit,n-absorbed-nightmare,{source,type,strike,redirected:redirected||exact},ctx)||0);
 if(strike)strike.absorbed=(strike.absorbed||0)+absorbed;const incoming=root.RemnantCarlia?.preventDeath(unit,n-absorbed-shared,{source,strike,type,effect,redirected:redirected||exact},ctx)??(n-absorbed-shared);const actual=Math.min(unit.hp,incoming);unit.hp-=actual;root.RemnantPsychic?.received(unit,source,actual,ctx,{strike,redirected:redirected||exact});if(actual||absorbed)emit(ctx,'damage',{source,target:unit,amount:actual,absorbed,type,critical,...(strike?.houndAction?{houndAction:strike.houndAction}:{}),...(strike?.psychicSourceKind?{psychicSourceKind:strike.psychicSourceKind}:{}),...(effect?{effect}:{})});if(shattered)root.RemnantCoast.wave(unit,ctx,false);
 if(unit.hp>0&&(actual||absorbed)&&source&&source.team!==unit.team){
  const meal=mealOf(unit);
  if(meal&&!meal.used){
   if(absorbed&&unit.shield===0){
    if(meal.mealId==='hotpot'){meal.used=true;heal(unit,(unit.maxhp-unit.hp)*.1,ctx,{source:unit,kind:'food'});}
    if(meal.mealId==='spark-boar')meal.primed=true;
   }
   if(strike&&meal.mealId==='electric-fish'){meal.used=true;meal.statFlat={accuracy:8};}
   if(strike&&meal.mealId==='worker'&&type==='magic'){meal.used=true;restoreEnergy(unit,8,ctx);}
  }
 }
 if(unit.hp===0&&ctx?.bossField)root.RemnantBossField.death(ctx.bossField,unit,ctx);
 if(unit.hp===0&&unit.foeType==='goldHorn'&&ctx?.tower?.enemies.includes(unit))root.RemnantTower.releaseGourd(ctx.tower,ctx,true);
 if(unit.hp===0&&unit.beacon)root.RemnantOrven.extinguish(unit,ctx);
 if(unit.hp===0)root.RemnantCoast?.sync(ctx);
 root.RemnantMartial?.afterDamage(unit,source,actual,absorbed,ctx,effect);if(actual>0&&unit.statuses.soulBind){const bind=unit.statuses.soulBind,owner=actors(ctx).find(a=>a.id===bind.sourceId);if(owner?.hp>0)heal(owner,Math.max(bind.healingMin,owner.maxhp*bind.healingRatio),ctx,{source:unit,healer:owner,kind:'soulBind'});}if(unit.hp===0&&!unit.magnetAnchor&&!unit.coastShell&&!unit.beacon&&!unit.bridge&&!unit.amber){root.RemnantIrisha?.defeated(unit,source,ctx);root.RemnantSamaira?.departed(unit,ctx);root.RemnantCarlia?.defeated(unit,source,ctx);root.RemnantBruno?.defeated(unit,source,ctx);companionGear()?.defeated(unit,actors(ctx),ctx);root.RemnantNPCSkills?.afterDeath(unit,ctx);}if(unit.hp===0)log(ctx,`${unit.name} đã bị hạ.`);return actual;}
function shield(source,target,amount,turns,ctx,{separate=false,layerKey=null,fixed=false}={}){
 const n=Math.max(1,Math.floor(amount*(fixed?1:(1+(target.passives.healingBonus||0)+(target.buffs.carliaTuning?.received||0))*(target.statuses.mortalWound ? .6 : 1)*(root.RemnantTide?.recovery(target)??1))+1e-9));
 target.shield+=n;
 const key=layerKey||(separate?`shield:${source.id}:${source.turnCount}`:'shield');
 const value=separate?(target.buffs[key]?.amount||0)+n:target.shield;
 target.buffs[key]=R.createTimedEffect(source,{type:'shield',turns,amount:value});
 emit(ctx,'shield',{source,target,amount:n});
 return n;
}
function applyEffect(source,target,spec,ctx,{roll=true,qualified=false,prepared=false,skipDelay=false,sourceOffense=null}={}){if(target.hp<=0||target.sandDive||target.coastShell||target.beacon||target.amber)return false;if(spec.type==='mutantPoison'&&source.sativaReanimated){const owner=root.RemnantSativa?.ownerOf(source,ctx);if(owner){const p=owner.basic?.mutantPoison||root.RemnantCompanions.basic('sativa').mutantPoison,old=target.statuses.mutantPoison;source=owner;spec={...spec,...p,chance:spec.chance??p.chance,sativaPoisonLayers:spec.sativaPoisonLayers||spec.stacks||1,stacks:Math.min(4,(old?.sourceId===owner.id?old.stacks||0:0)+(spec.stacks||1))};}}const e=prepared?E.resolve(spec):R.effectPrepared(spec,source);if(!qualified&&root.RemnantMartial?.permitted(target,e)===false)return false;if(target.magnetAnchor&&E.CONTROL_EFFECTS.has(e.type))return false;if(!qualified&&target.buffs.controlImmunity&&E.CONTROL_EFFECTS.has(e.type)){log(ctx,`${target.name} miễn ${e.name}.`);return false;}if(roll&&(e.polarity==='negative'||e.applicationChance!==undefined)){
 if(target.structure)return false;
 const base=e.applicationChance??e.chance??100,resistance=root.RemnantMartial?.resistance(target,e)??1,random=rand(ctx);
 let draw=Infinity;
 if(!R.statusSucceeds({...e,chance:base*resistance},()=>draw=random())){
  if(resistance<1&&draw*100<base)ctx.emit?.('resist',{target});
  log(ctx,`${target.name} không bị ${e.name}.`);return false;
 }
}
 const previous=target.statuses[e.storageKey||e.type];if(e.type==='waterMark')root.RemnantTide?.decorateMark(source,previous,e);if(e.type==='lotusWeakness'&&!prepared)e.stacks=Math.min(e.maxStacks||4,(previous?.stacks||0)+1);
 if(!skipDelay&&root.RemnantCarlia?.delay(source,target,e,ctx))return true;if(e.type==='zagCharge')e.stacks=e.zagChargeForce?6:Math.min(6,(previous?.turns>0?previous.stacks||0:0)+(e.zagChargeIncrement||0));if(e.type==='mutantPoison'&&e.sativaPoisonLayers)e.stacks=Math.min(e.maxStacks||4,(previous?.sourceId===source.id?previous.stacks||0:0)+e.sativaPoisonLayers);
 if(['pull','knockback'].includes(e.type)&&root.RemnantWrathnar?.blocksMove(source,target))return false;
 if(e.type==='pull'){target.pendingKnockback={pull:true,fixedDistance:e.fixedDistance,meleeRange:e.meleeRange,sourceId:source.id,origin:e.origin||(e.pullToCastPoint?{x:(ctx.castPoint||target).x,y:(ctx.castPoint||target).y}:{x:source.x,y:source.y})};emit(ctx,'effect',{source,target,effect:e});return true;}
 if(e.type==='knockback'){target.pendingKnockback={distance:e.distance,sourceId:source.id,origin:e.origin||{x:source.x,y:source.y},collision:e.collision||null};emit(ctx,'effect',{source,target,effect:e});return true;}
 if(['stun','freeze','goldBind','fear'].includes(e.type)&&!target.statuses.stun&&!target.statuses.freeze&&!target.statuses.goldBind&&!target.statuses.fear)target.controlAction=target.action;if(['stun','freeze','goldBind','fear','paralysis','electricShock'].includes(e.type)&&!target.statuses.stun&&!target.statuses.freeze&&!target.statuses.goldBind&&!target.statuses.fear&&!target.statuses.paralysis&&!target.statuses.electricShock)target.controlBonus=target.bonus;
 const spentMove=Math.max(0,target.maxMove-target.move),effect=R.createTimedEffect(source,e),group=e.polarity==='positive'?'buffs':'statuses';if(e.durationClock==='target'){effect.createdSourceTurn=(target.turnCount||0)-(e.expireThisTargetTurn?1:0);effect.lastSourceEndTurn=effect.createdSourceTurn;}if(sourceOffense)effect.sourceOffense={...sourceOffense};if(group==='statuses'){for(const unit of actors(ctx))for(const old of Object.values(unit.statuses||{}))effectOrder=Math.max(effectOrder,old.appliedOrder||0);effect.appliedOrder=++effectOrder;}if(['root','entangle','stun','freeze','goldBind'].includes(e.type)&&target.maxMove>0)target.controlSpentMove=spentMove;if(group==='buffs'&&e.food)for(const [key,old]of Object.entries(target.buffs))if(old?.food||E.DEFINITIONS[old?.type||key]?.food){if(old?.foodShield)target.shield=Math.max(0,target.shield-(old.amount||0));delete target.buffs[key];}if(e.foodShield){effect.amount=Math.max(1,Math.floor(target.maxhp*e.foodShield*(1+(target.passives.healingBonus||0)+(target.buffs.carliaTuning?.received||0))*(target.statuses.mortalWound ? .6 : 1)*(root.RemnantTide?.recovery(target)??1)+1e-9));target.shield+=effect.amount;}R.applyHealthHold(target,effect,previous);if(e.food){effect.createdSourceTurn--;effect.lastSourceEndTurn--;}
 target[group][e.storageKey||e.type]=effect;
 if(target.buffs['meal:guard']&&['root','entangle','slow','goldBind'].includes(e.type))mealShield(target,target.buffs['meal:guard'],.06,ctx);
 root.RemnantZagreus?.applied(source,target,effect,ctx,previous);if(e.foodShield)emit(ctx,'shield',{target,amount:effect.amount});
 if(e.type==='soulShock'){const refreshed=previous?.healthHold&&!previous.healthHold.released;log(ctx,`${target.name}: Hoảng Hồn ${refreshed?'được làm mới, vẫn':'tạm'} giữ ${R.round2(effect.healthHold.amount)} Máu; trần Máu còn ${R.round2(target.maxhp)}.`);if(!refreshed)emit(ctx,'healthHold',{source,target,amount:effect.healthHold.amount,released:false});}emit(ctx,'effect',{source,target,effect,
  ...(source.passives?.darkArts?{previousDarkArts:source.buffs?.darkArts?.stacks||0}:{}),
  ...(effect.type==='mutantPoison'?{previousStacks:previous?.turns>0&&previous.sourceId===source.id?previous.stacks||0:0}:effect.type==='zagCharge'||effect.type==='foxSpirit'?{previousStacks:previous?.turns>0?previous.stacks||0:0}:effect.type==='madness'?{newMadness:!previous}: {})});root.RemnantWrathnar?.applied(source,target,effect,ctx);root.RemnantSativa?.applied(source,target,effect,ctx);root.RemnantSamaira?.applied(source,target,effect);root.RemnantMind?.applied(source,target,effect,previous,ctx);root.RemnantRobin?.applied(source,target,effect,ctx);root.RemnantMartial?.successfulEffect(source,target,effect,ctx);
 if(e.statFlat?.speed||['nextMove','flourish','stormStride','trapHaste','chokingSmoke','fear','brunoIntimidate','slow','bog','tideUndertow','root','entangle','stun','freeze','goldBind'].includes(e.type)){target.maxMove=R.effectiveStat(target,'speed');target.move=Math.max(0,target.maxMove-spentMove);}if(['stun','freeze','goldBind','fear'].includes(e.type)){target.action=false;target.bonus=false;}if(['paralysis','electricShock'].includes(e.type))target.bonus=false;
 return true;
}
// The AI and the actual tick use the same raw damage and defense rules.
function periodicBase(unit,e,source){
 if(e.type==='poison')return R.poisonBase(source);
 if(e.type==='mutantPoison')return (unit.maxhp*e.healthRatio+R.effectiveStat(source,'innerPower')*e.innerScale)*(e.stacks||1);
 if(e.healthRatio)return unit.maxhp*e.healthRatio+(e.levelDamage?(unit.level||1):0);
 return e.dotAmount;
}
function periodicDamage(unit,e,source){
 const amount=periodicBase(unit,e,source)*(unit.buffs?.['meal:storm-cake']&&e.damageType!=='true'?.9:1);
 const part={[e.damageType]:amount*(1-(source.statuses?.weakness?.power||0))*(companionGear()?.afflictedMultiplier(source,unit)??1)};
 return R.finalDamageRange({min:part,max:part},source,unit,e.bypass).min;
}
function tickEffect(unit,e,ctx,{extra=false}={}){
 if(e.type==='foxFire')return root.RemnantIrisha.tick(unit,e,ctx);
 // Ranked snapshots can contain the previous damage type and health ratio.
 if(E.DEFINITIONS[e.type]?.bypass)e=E.resolve(e);
 if(!e.healthRatio&&e.type!=='poison'&&e.type!=='divineDot')return 0;
 const source=actors(ctx).find(a=>a.id===e.sourceId)||e.sourceOffense||{strength:1,innerPower:1};
 const total=periodicDamage(unit,e,source);
 const actual=damage(unit,total,{type:e.damageType,source,effect:e.type},ctx);
 log(ctx,`${unit.name} chịu ${total} sát thương ${e.name}${extra?' bổ sung':' ở đầu lượt'}.`);
 return actual;
}
function restoreEnergy(unit,amount,ctx){root.RemnantCaster?.syncEnergy(unit);const before=unit.mana;unit.mana=R.round2(Math.min(unit.maxMana,unit.mana+amount));const gained=R.round2(unit.mana-before);if(gained>0)emit(ctx,'energy',{target:unit,gained});return gained;}
function startTurn(actor,ctx){actor.walkedMetres=0;actor.mealAction=actor.mealBonus=false;root.RemnantBruno?.sync(ctx);root.RemnantMind?.sync(ctx);syncCompanionPassives(ctx);
 for(const e of Object.values(actor.statuses))if(e.tickOn==='targetStart'&&actor.hp>0)tickEffect(actor,e,ctx);
 if(actor.hp>0&&actor.buffs.foxBlessing)root.RemnantIrisha.tick(actor,actor.buffs.foxBlessing,ctx);
 R.beginSourceTurn(actor,actors(ctx),{tick(unit,key,e){if(key==='regen'){const amount=R.rollInt(e.healing.min,e.healing.max,rand(ctx));heal(unit,amount,ctx,{source:actor,kind:'regen'});}}});
 root.RemnantZagreus?.beginTurn(actor,ctx);root.RemnantWrathnar?.beginTurn(actor,ctx);root.RemnantRobin?.beginTurn(actor,ctx);root.RemnantPsychic?.beginTurn(actor,ctx);root.RemnantCarlia?.beginTurn(actor,ctx);root.RemnantBruno?.beginTurn(actor,ctx);root.RemnantMind?.beginTurn(actor,ctx);root.RemnantMartial?.beginTurn(actor,ctx);companionGear()?.beginTurn(actor,ctx);actor.manaRegen=R.energyRegen(actor);actor.lastEnergyRegen=restoreEnergy(actor,actor.manaRegen,ctx);
 actor.controlSpentMove=0;actor.turnMoveBonus=0;const move=R.effectiveStat(actor,'speed');
 actor.maxMove=move;actor.move=move;root.RemnantTide?.beginTurn(actor);if(actor.statuses.stun||actor.statuses.freeze||actor.statuses.goldBind||actor.statuses.fear)actor.controlAction=true;else delete actor.controlAction;if(actor.statuses.stun||actor.statuses.freeze||actor.statuses.goldBind||actor.statuses.fear||actor.statuses.paralysis||actor.statuses.electricShock)actor.controlBonus=true;else delete actor.controlBonus;actor.action=!(actor.statuses.stun||actor.statuses.freeze||actor.statuses.goldBind||actor.statuses.fear);actor.bonus=actor.action&&!actor.statuses.paralysis&&!actor.statuses.electricShock&&!actor.statuses.mindFatigue;
 if(actor.sandDive||actor.echoShell)root.RemnantCoast.begin(actor,ctx);
}
function endTurn(actor,ctx){
 mealEnd(actor,ctx);
 if(actor.riftDue!=null)root.RemnantNPCSkills.expireBeam(actor);
 root.RemnantZagreus?.endTurn(actor,ctx);root.RemnantWrathnar?.endTurn(actor,ctx);root.RemnantSativa?.endTurn(actor,ctx);root.RemnantBruno?.endTurn(actor,ctx);R.endSourceTurn(actor,actors(ctx),{expire(unit,key,e){healthHoldReturned(unit,e,ctx);root.RemnantMartial?.expire(unit,key,e,ctx);root.RemnantPsychic?.expire(unit,key,e,ctx);if(key==='shield')unit.shield=Object.entries(unit.buffs).reduce((sum,[name,layer])=>sum+(name.startsWith('shield:')||layer?.foodShield?layer?.amount||0:0),0);
 else if(key.startsWith('shield:')||e.foodShield)unit.shield=Math.max(0,unit.shield-e.amount);if(key==='endurance')unit.passiveCooldowns.endurance=R.createCooldown(unit.turnCount,2);emit(ctx,'expire',{target:unit,type:key,effect:e});}});root.RemnantCoast?.sync(ctx);root.RemnantCarlia?.endTurn(actor,ctx);root.RemnantMind?.sync(ctx);root.RemnantBruno?.sync(ctx);syncCompanionPassives(ctx);}
function addMirage(actor){const e=actor.buffs.mirage;if(e)e.stacks=Math.min(e.maxStacks||4,e.stacks+1);}
function afterReceived(source,target,actualByType,ctx,reaction,skill=null){const sativaSealed=skill&&root.RemnantSativa?.received(source,target,Object.values(actualByType).reduce((a,b)=>a+b,0),skill,ctx);
 if(target.passives.endurance&&target.hp>0&&R.cooldownRemaining(target.passiveCooldowns.endurance,target.turnCount)===0){if(target.buffs.endurance){target.buffs.endurance.stacks=Math.min(target.buffs.endurance.maxStacks||4,target.buffs.endurance.stacks+1);emit(ctx,'effect',{source:target,target,effect:target.buffs.endurance});}else applyEffect(target,target,{type:'endurance',turns:2,power:target.passives.endurance,stacks:1,maxStacks:target.passives.enduranceMaxStacks||4},ctx);}
 if(reaction)return;
 if(source.hp>0&&target.buffs.iceArmor){const part={magic:R.effectiveStat(target,'innerPower')*target.buffs.iceArmor.scale},n=R.finalDamageRange({min:part,max:part},target,source).min;damage(source,n,{source:target,type:'magic',effect:'iceArmor'},ctx);}
 const actual=Object.values(actualByType).reduce((a,b)=>a+b,0);
 const armor=target.buffs.thunderArmor;if(source.hp>0&&armor&&rand(ctx)()*100<armor.chance){const part={magic:actual*armor.ratio+R.effectiveStat(target,'innerPower')*armor.scale},n=R.finalDamageRange({min:part,max:part},target,source).min;damage(source,n,{source:target,type:'magic',effect:'thunderArmor'},ctx);if(source.hp>0)applyEffect(target,source,{type:'knockback',distance:armor.distance},ctx,{roll:false});}
 const curse=source.statuses.sativaCurse;if(!sativaSealed&&source.hp>0&&curse?.sourceId===target.id){const part={magic:(actual*curse.ratio+source.maxhp*curse.retaliationHealth+R.effectiveStat(target,'innerPower')*curse.retaliationPower)*(companionGear()?.afflictedMultiplier(target,source)??1)},n=R.finalDamageRange({min:part,max:part},target,source).min;damage(source,n,{source:target,type:'magic',effect:'sativaCurse'},ctx);}
 if(source.hp>0&&actual>0&&gearProc(target,'reflect',ctx)){for(const [type,value] of Object.entries(actualByType))if(value>0){const part={[type]:value*.15},n=R.finalDamageRange({min:part,max:part},target,source).min;damage(source,n,{source:target,type,effect:'reflect'},ctx);}}
 const counter=target.buffs.counter;if(source.hp>0&&target.hp>0&&counter&&Math.hypot(source.x-target.x,source.y-target.y)<=1.5&&rand(ctx)()*100<counter.chance){emit(ctx,'counter',{source:target,target:source});attack(target,source,target.basic,ctx,{reaction:true});}
}
function omniVamp(source,results,ctx,{single=false}={}){
 const hits=results.filter(result=>result.hit),actual=hits.reduce((sum,result)=>sum+result.hpDamage,0);
 const targets=[...new Set(hits.map(result=>result.target))],damaged=[...new Set(hits.filter(result=>result.hpDamage>0).map(result=>result.target))];
 const minimum=single&&hits.length?(source.passives?.singleTargetVampMin||0):0,amount=Math.max(minimum,actual*Math.max(0,R.effectiveStat(source,'omniVamp'))/100*(targets.length>=2 ? .33 : 1));
 if(source.hp>0&&amount>0)heal(source,amount,ctx,{source:damaged[0]||hits[0]?.target,sources:damaged.length?damaged:targets,healer:source,kind:'lifesteal'});
}
function skillDrain(source,skill,results,ctx){
 if(!skill.drain)return;
 const hits=results.filter(result=>result.hit),actual=hits.reduce((sum,result)=>sum+result.hpDamage,0);
 const amount=skill.drainMinPerTarget?hits.reduce((sum,result)=>sum+Math.max(result.hpDamage*skill.drain,skill.drainMin||0),0):hits.length?Math.max(actual*skill.drain,skill.drainMin||0):0;
 if(amount>0)heal(source,amount,ctx,{source:hits[0]?.target,sources:hits.map(result=>result.target),healer:source,kind:'drain'});
}
// Roll once per distinct effect, including copies from older equipment.
function gearChances(unit,trigger){
 const chances=new Map();
 for(const {special:s} of unit.equipmentItems||[]){
  if(!s||P.CORE_EFFECTS[s.effect]?.trigger!==trigger)continue;
  chances.set(s.effect,Math.min(100,(chances.get(s.effect)||0)+s.chance));
 }
 return chances;
}
function gearProc(unit,id,ctx){
 const chance=gearChances(unit,P.CORE_EFFECTS[id].trigger).get(id);
 return !!chance&&rand(ctx)()*100<chance;
}
function gearAccuracy(source,ctx){
 if(!gearProc(source,'gearFocus',ctx))return 0;
 log(ctx,`${source.name} kích hoạt Khoá Mục Tiêu (+10 Chính xác).`);
 return 10;
}
function gearDodge(target,ctx){
 for(const [type,chance] of gearChances(target,'dodge')){
  if(rand(ctx)()*100>=chance)continue;
  if(type==='gearAgile'){
   if(heal(target,(target.maxhp-target.hp)*.04,ctx)>0)log(ctx,`${target.name} kích hoạt Linh Động.`);
  }else applyEffect(target,target,{type,turns:1},ctx,{roll:false});
 }
}
function gearHit(source,target,ctx){
 for(const [type,chance] of gearChances(source,'hit')){
  if(rand(ctx)()*100>=chance)continue;
  if(type==='energyRestore')restoreEnergy(source,(source.maxMana-source.mana)*.1,ctx);
  else if(target.hp>0)applyEffect(source,target,{...P.CORE_EFFECTS[type],type},ctx,{roll:false});
 }
}
function onDodge(source,target,ctx,reaction=false){
 const meal=mealOf(target);
 if(meal&&!meal.used&&source.team!==target.team){
  if(meal.mealId==='border'){meal.used=true;restoreEnergy(target,6,ctx);}
  if(meal.mealId==='captains-pot')meal.primed=true;
 }
 gearDodge(target,ctx);root.RemnantMartial?.reactionDodge(source,target,ctx,reaction);root.RemnantMind?.dodge(target,ctx,source);companionGear()?.dodged(target,ctx);const mark=target.buffs.challenge;if(mark?.targetId===source.id)applyEffect(target,target,{type:'elation',turns:2,critBonus:mark.critBonus},ctx);root.RemnantBruno?.onDodge(target,ctx);}
function attackEffects(source,target,skill,ctx,hit){for(const effect of [skill.status,skill.trapStatus,...(skill.statuses||[])])if(effect&&(hit||!R.effectRequiresHit(effect)))applyEffect(source,target,effect,ctx);}
function rollAttackDamage(range,type,source,target,ignore,crit,protection,ctx){
 if(type==='magic'){
  const rolled=R.rollInt(range.min.magic,range.max.magic,rand(ctx)),raw=range.min.magic===range.max.magic?range.min.magic:Math.max(range.min.magic>0?1:0,rolled),part={magic:raw};
  return R.finalDamageRange({min:part,max:part},source,target,ignore,crit,protection).min;
 }
 const resolved=R.finalDamageRange(range,source,target,ignore,crit,protection);return R.rollInt(resolved.min,resolved.max,rand(ctx));
}
function attack(source,target,skill,ctx,options={}){
 const B=root.RemnantBruno;B?.sync(ctx);skill=root.RemnantMartial?.skillFor(source,skill)||skill;const reason=root.RemnantZagreus?.castReason(source,skill,[target],ctx)||root.RemnantWrathnar?.castReason(source,skill,[target],ctx)||root.RemnantSativa?.castReason(source,skill,[target],ctx)||root.RemnantSamaira?.castReason(source,skill,[target],ctx)||root.RemnantRobin?.castReason(source,skill,[target],ctx)||B?.castReason(source,skill,[target],ctx);if(reason)return {hit:false,damage:0,hpDamage:0,target,blocked:true,error:reason};
 const zagScope=root.RemnantZagreus?.beginCast(source,skill,ctx),scope=!ctx.brunoCast&&!options.reaction?B?.beginCast(source,skill,ctx):null,castCtx={...(scope?{...ctx,brunoCast:scope}:ctx),...(zagScope?{zagCast:zagScope}:{})};
 try{const ownLedger=!options.castState,castState=options.castState||{},result=attackHit(source,target,skill,castCtx,{...options,castState});if(ownLedger){root.RemnantWrathnar?.afterCast(source,skill,[result],castCtx);root.RemnantSamaira?.afterCast(source,skill,[result],castCtx);root.RemnantRobin?.afterCast(source,skill,[result],castCtx,{reaction:!!options.reaction});root.RemnantPsychic?.afterCast(source,skill,[result],castCtx);root.RemnantCarlia?.finishTriggers(source,skill,[result],castCtx,castState);}return result;}finally{root.RemnantZagreus?.finishCast(zagScope,castCtx);if(scope)B.finishCast(scope,castCtx);}
}
function attackHit(source,target,skill,ctx,{reaction=false,deferLifesteal=false,deferReactions=false,castState={}}={}){
 if(target.sandDive&&(!R.isArea(skill)||skill.kind==='enemy'&&target===ctx.castPoint))return {hit:false,blocked:true,damage:0,hpDamage:0,target};
 const priorFire=!!target.statuses?.foxFire,lowerHP=target.hp/target.maxhp<source.hp/source.maxhp;
 if((!skill.radius||!ctx.castPoint||Math.hypot(ctx.castPoint.x-target.x,ctx.castPoint.y-target.y)<1e-6)&&root.RemnantIrisha?.targetReason(source,skill,target))return {hit:false,blocked:true,damage:0,hpDamage:0,target};
 if(root.RemnantMind?.skillReason(source,skill))return {hit:false,damage:0,hpDamage:0,target,blocked:true};if(root.RemnantMind?.protectedTarget(source,target))return {hit:false,damage:0,hpDamage:0,target,blocked:true};skill=root.RemnantMind?.prepare(source,target,skill)||skill;skill=root.RemnantRobin?.prepare(source,target,skill)||skill;skill=root.RemnantSativa?.prepare(source,target,skill,ctx)||skill;skill=root.RemnantWrathnar?.prepare(source,target,skill)||skill;const sativaHit=root.RemnantSativa?.capture(source,target,skill,ctx);skill=root.RemnantSamaira?.prepare(source,target,skill,ctx)||skill;const samairaHit=root.RemnantSamaira?.capture(source,target,skill,ctx);const single=!R.isArea(skill)&&skill.kind!=='trap';if((skill.id==='attack'||skill.comboAttack)&&source.statuses.disarm)return {hit:false,damage:0,hpDamage:0,target,blocked:true};if(source.hp<=0||target?.hp<=0)return {hit:false,damage:0,hpDamage:0};
 if(root.RemnantTide?.castReason(source,skill,[target],ctx))return {hit:false,damage:0,hpDamage:0,target,blocked:true};skill=root.RemnantPsychic?.release(source,skill,[target],ctx)||skill;if(skill.psychicInvalid)return {hit:false,damage:0,hpDamage:0,target,blocked:true};skill=root.RemnantPsychic?.prepareHit(source,target,skill,ctx)||skill;skill=root.RemnantTide?.prepareAccuracy(source,target,skill,ctx)||skill;skill=root.RemnantMartial?.release(source,skill)||skill;skill=releaseAttack(source,R.damageSkillForTarget(skill,target),ctx);if(skill.executionCharge)skill={...skill,executionEligible:target.hp<target.maxhp*skill.executionCharge.threshold};const elation=single?source.buffs.elation:null;if(single&&elation)delete source.buffs.elation;const blessing=source.buffs.warriorBlessing,blessingDamage=blessing?Math.max(blessing.minimum,(target.maxhp-target.hp)*blessing.missingRatio):0;
 if(skill.guaranteedStatusBelow&&target.hp<target.maxhp*skill.guaranteedStatusBelow)skill={...skill,status:{...skill.status,chance:100}};const stalk=source.buffs.stalk;if(stalk)delete source.buffs.stalk;
 const half=n=>skill.madnessAttack&&n>0?Math.max(1,Math.floor(n*.5)):n;
 if(castState.soundColorEarned)skill={...skill,skipSoundColor:true};
 const initialIgnore=Math.min(1,R.armorIgnore(source,skill)+(root.RemnantRobin?.ignore(source,target,skill)||0)),next=single?source.buffs.nextStrike:null;let mult=R.attackMultiplier(source,skill,target);if(single&&next)delete source.buffs.nextStrike;if(single&&source.buffs.nextPierce)delete source.buffs.nextPierce;
 const focus=mealAim(source,target,ctx)+(!skill.guaranteedHit&&skill.psychicHitResult===undefined?gearAccuracy(source,ctx):0);
 const pot=source.buffs['meal:captains-pot'],mealCrit=pot?.primed&&!pot.used?15:0;
 if(mealCrit)pot.used=true;
 const houndAction=source.species==='soulHound'?skill.id:null;
 const psychicSourceKind=skill.psychicThreadHit?'anchor':skill.psychicSourceKind;
 if(!skill.guaranteedHit&&(skill.psychicHitResult===undefined?rand(ctx)()>=R.hitChance(source,target,(skill.accuracyBonus||0)+focus,skill):!skill.psychicHitResult)){addMirage(target);onDodge(source,target,ctx,reaction);root.RemnantMartial?.releaseEdict(source,target);emit(ctx,'miss',houndAction?{target,houndAction}:psychicSourceKind?{target,psychicSourceKind}:source.companionId==='robin'?{source,target}:{target});log(ctx,`${target.name} né được ${skill.name||'đòn đánh'}.`);attackEffects(source,target,skill,ctx,false);return {hit:false,damage:0,hpDamage:0,target};}
 skill=root.RemnantNPCSkills?.prepareAttack(source,target,skill,ctx)||skill;skill=root.RemnantMartial?.hitPrep(source,target,skill,ctx)||skill;const brunoHit=root.RemnantBruno?.hitPrep(source,target,skill,ctx,{reaction});const ignore=Math.min(1,initialIgnore+(brunoHit?.ignore||0)+(skill.npcPierceBonus||0)+(skill.procStatus?skill.ignoreArmor||0:0));let imprint=!skill.fleurNoMark&&!root.RemnantTide?.accordOwner(source,ctx)&&!!(source.passives.waterImprint||skill.waterImprint)&&(single||skill.waterMarkHits),consumedMark=!skill.fleurNoMark&&!root.RemnantTide?.accordOwner(source,ctx)&&skill.waterMarkBonus&&(castState.waterMarks||0)<(skill.waterMarkCap??Infinity)&&target.statuses.waterMark?.sourceId===source.id?target.statuses.waterMark:null;if(consumedMark)delete target.statuses.waterMark;
 const companionHit=root.RemnantCompanions?.hitState(source,target,skill);
 const wrathGuard=root.RemnantWrathnar?.incoming(source,target,skill),strike={castState,psychicSourceKind,houndAction},parry=root.RemnantBruno?.intercept(source,target,skill,ctx,castState,{reaction}),deal=(n,meta)=>{if(parry){parry.amount+=Math.max(1,Math.floor(n*(root.RemnantMartial?.protection(meta.source||source,target,ctx)??1)));return 0;}return damage(target,n*(wrathGuard?.factor??1),{source,strike,...meta},ctx);};
 if(parry&&skill.fleurExpansion){if(consumedMark)target.statuses.waterMark=consumedMark;consumedMark=null;imprint=false;}const defenseTarget=root.RemnantCarlia?.defenseTarget(target)||target,protection=attackProtection(target);root.RemnantPsychic?.guard(target,ctx);if(target.buffs.hide?.guardAvailable!==false&&target.buffs.hide){target.buffs.hide.guardAvailable=false;emit(ctx,'effect',{source:target,target,effect:target.buffs.hide});}
 mult*=mealHit(source,target,skill,ctx);
 const critical=source.buffs.westRage?.stacks===3||!!root.RemnantMartial?.critical(source,target,skill)||(single&&rand(ctx)()*100<R.effectiveStat(source,'critChance')+mealCrit+(elation?.critBonus||0));root.RemnantMartial?.releaseEdict(source,target);
 const foodBonus=R.foodAttackBonus(source,target,skill),range=R.damageRange(skill,source,target);for(const edge of ['min','max'])for(const type of Object.keys(R.DAMAGE_TYPES))range[edge][type]*=mult;
 const fleurRaw=root.RemnantTide?.rawSnapshot(source,skill,range,mult);const type=R.damageTypeOf(skill),crit=critical?R.effectiveStat(source,'critDamage')/100:1,n=half(rollAttackDamage(range,type,source,defenseTarget,ignore,crit,protection,ctx)),actualByType={physical:0,magic:0,true:0};
 let total=n,actual=deal(n,{type,critical});actualByType[type]+=actual;
 if(critical&&source.buffs['meal:lion'])mealShield(source,source.buffs['meal:lion'],.05,ctx);
 const attackMeal=source.buffs.foodCurry||source.buffs.foodSandwich;
 if(attackMeal&&(foodBonus.magic||foodBonus.physical))attackMeal.lastHit=source.turnCount;
 const bonusCap=ctx.ranked?.15:target.boss||target.miniboss||['boss','miniboss'].includes(root.RemnantWorld?.FOES[target.foeType]?.rank)?.30:Infinity;
 for(const [bonusType,raw]of Object.entries(foodBonus))if(raw>0&&target.hp>0){const part={[bonusType]:raw*mult},m=Math.min(Number.isFinite(bonusCap)?Math.floor(n*bonusCap):Infinity,half(R.finalDamageRange({min:part,max:part},source,defenseTarget,bonusType==='physical'?Math.min(1,(brunoHit?.ignore||0)+(root.RemnantRobin?.ignore(source,target,skill)||0)):0,crit,protection).min)),a=deal(m,{type:bonusType,critical,effect:'foodAttack'});total+=m;actual+=a;actualByType[bonusType]+=a;}
 if(skill.secondary&&!skill.memoryCopy&&target.hp>0){const p={min:{[skill.secondary.type]:(fleurRaw?.min[skill.secondary.type]??R.coefficient(skill.secondary.min,source)*mult)},max:{[skill.secondary.type]:(fleurRaw?.max[skill.secondary.type]??R.coefficient(skill.secondary.max,source)*mult)}},m=half(rollAttackDamage(p,skill.secondary.type,source,defenseTarget,skill.secondary.type==='physical'?Math.min(1,(brunoHit?.ignore||0)+(root.RemnantRobin?.ignore(source,target,skill)||0)):0,crit,protection,ctx)),a=deal(m,{type:skill.secondary.type,critical});total+=m;actual+=a;actualByType[skill.secondary.type]+=a;}
 if(brunoHit?.bonus&&target.hp>0){const p={physical:brunoHit.bonus*mult},m=R.finalDamageRange({min:p,max:p},source,defenseTarget,ignore,1,protection).min,a=deal(m,{type:'physical',effect:'brunoTaunt'});total+=m;actual+=a;actualByType.physical+=a;}
 if(consumedMark){
  castState.waterMarks=(castState.waterMarks||0)+1;
  root.RemnantCompanions?.markShield(source,skill,ctx);
  if(target.hp>0){const range=waterMarkDamageRange(source,skill,mult*(root.RemnantTide?.burstMultiplier(source,target,skill,ctx)??1)),m=half(range.min.magic===range.max.magic?R.finalDamageRange(range,source,defenseTarget,0,1,protection).min:rollAttackDamage(range,'magic',source,target,0,1,protection,ctx)),a=deal(m,{type:'magic',effect:'waterMark',...(skill.fleurExpansion?{strike:null}:{})});total+=m;actual+=a;actualByType.magic+=a;}
  waterMarkTriggered(source,target,skill,ctx,castState,true);
 }else if(imprint&&target.hp>0)applyEffect(source,target,{type:'waterMark',turns:2},ctx,{roll:false});
 if(stalk&&target.hp>0){const part={magic:target.maxhp*stalk.healthRatio*mult},m=half(R.finalDamageRange({min:part,max:part},source,defenseTarget,0,crit,protection).min),a=deal(m,{type:'magic',critical,effect:'stalk'});total+=m;actual+=a;actualByType.magic+=a;}
 if(actual>0&&skill.executeThreshold&&target.hp>0&&target.hp<source.maxhp*skill.executeThreshold&&!['boss','miniboss'].includes(target.rank)){const m=half(target.hp),a=deal(m,{type:'true'});total+=m;actual+=a;actualByType.true+=a;log(ctx,`${source.name} kết liễu ${target.name}.`);}
 if(target.hp>0&&source.passives.trueOnHit&&(!source.passives.trueOnHitSingle||single)){const part={true:R.effectiveStat(source,'strength')*source.passives.trueOnHit*mult},m=half(R.finalDamageRange({min:part,max:part},source,defenseTarget,0,1,protection).min),a=deal(m,{type:'true',effect:'trueOnHit'});total+=m;actual+=a;actualByType.true+=a;}
 if(target.hp>0&&single&&source.buffs.divineBlessing){const part={magic:source.buffs.divineBlessing.amount*mult},m=half(R.finalDamageRange({min:part,max:part},source,defenseTarget,0,1,protection).min),a=deal(m,{type:'magic'});total+=m;actual+=a;actualByType.magic+=a;}
 if(blessing&&target.hp>0){const part={magic:blessingDamage*mult},m=half(R.finalDamageRange({min:part,max:part},source,defenseTarget,0,1,protection).min),a=deal(m,{type:'magic',effect:'warriorBlessing'});total+=m;actual+=a;actualByType.magic+=a;}
 const electricDamage=root.RemnantCompanions?.electricChargeDamage(source,target,skill)||0;
 if(electricDamage&&target.hp>0){
  const part={magic:electricDamage*mult},m=half(R.finalDamageRange({min:part,max:part},source,defenseTarget,0,1,protection).min),a=deal(m,{type:'magic',effect:'electricCharge'});
  total+=m;actual+=a;actualByType.magic+=a;
 }
 const zagExtra=root.RemnantZagreus?.extraHit(source,target,skill,ctx,{deal,defenseTarget});if(zagExtra){total+=zagExtra.damage;actual+=zagExtra.hpDamage;actualByType.magic+=zagExtra.hpDamage;}
 const proc=companionGear()?.spellProc(source,target,skill,rand(ctx));
 if(proc){const part={magic:proc},amount=half(R.finalDamageRange({min:part,max:part},source,defenseTarget,0,1,protection).min),done=deal(amount,{type:'magic',effect:'stormGloves'});total+=amount;actual+=done;actualByType.magic+=done;}
 if(!parry&&source.towerTwin)root.RemnantTower.hit(source,target,skill,ctx,actual);
 if(total>0)companionGear()?.attackHit(source,castState,ctx);
 if(skill.appliesShotMark&&target.hp>0){const prev=target.statuses.shotMark,sources={...(prev?.sources||{})};sources[source.id]=Math.min(5,(sources[source.id]||0)+1);applyEffect(source,target,{type:'shotMark',turns:1,sources,stacks:Math.max(...Object.values(sources)),maxStacks:5,permanent:true},ctx,{roll:false});}
 const soulExtra=root.RemnantSamaira?.extraHit(source,target,skill,ctx,castState,samairaHit,{deal,defenseTarget,parried:!!parry,reaction});if(soulExtra){total+=soulExtra.physical+soulExtra.magic;actual+=soulExtra.physical+soulExtra.magic;actualByType.physical+=soulExtra.physical;actualByType.magic+=soulExtra.magic;}const martialExtra=root.RemnantMartial?.extraDamage(source,target,skill,ctx,(n,meta)=>deal(n,meta),defenseTarget)||0;total+=martialExtra;actual+=martialExtra;actualByType.true+=martialExtra;const accord=root.RemnantTide?.allyHit(source,target,skill,ctx,castState,{parried:!!parry});if(accord){total+=accord.damage;actual+=accord.hpDamage;actualByType.magic+=accord.hpDamage;}const psychicExtra=root.RemnantPsychic?.extraHit(source,target,skill,ctx,castState,{deal,defenseTarget,parried:!!parry})||0;total+=psychicExtra;actual+=psychicExtra;actualByType.magic+=psychicExtra;root.RemnantCarlia?.extraHit(source,target,skill,ctx,castState,{deal,defenseTarget});if(parry){root.RemnantBruno.finishIntercept(parry,ctx);total=0;}root.RemnantMartial?.onHit(source,target,skill,ctx);root.RemnantMind?.onHit(source,target,skill,ctx,castState);if(companionHit)root.RemnantCompanions.onHit(source,target,skill,companionHit,ctx);root.RemnantPsychic?.onHit(source,target,skill,ctx,castState,{parried:!!parry});addMirage(source);attackEffects(source,target,skill,ctx,true);root.RemnantMind?.afterHit(source,target,skill,ctx);root.RemnantBruno?.afterHit(source,target,skill,ctx,{critical,reaction});root.RemnantCarlia?.onHit(source,target,skill,ctx,castState,{reaction,parried:!!parry,strike,defenseTarget});if(R.damageTypeOf(skill))root.RemnantCompanions?.basicPassiveHit(source,target,ctx,castState,rand(ctx),skill);root.RemnantZagreus?.onHit(source,target,skill,ctx,{parried:!!parry});root.RemnantWrathnar?.onHit(source,target,skill,ctx);root.RemnantSativa?.onHit(source,target,skill,ctx,castState,sativaHit);if(source.hp>0)for(const buff of skill.onHitBuffs||[])applyEffect(source,source,buff,ctx);
 if(!parry&&(source.companionId==='irisha'||skill.ownerId==='irisha'))root.RemnantIrisha.impact(source,target,skill,ctx,castState,priorFire,lowerHP);
 if(source.buffs.enchant&&target.hp>0)applyEffect(source,target,{type:'weakness',turns:source.buffs.enchant.debuffTurns||2,chance:source.buffs.enchant.procChance??45,power:.15},ctx);
 if(skill.grapple&&target.hp>0)applyEffect(source,target,{type:'pull',fixedDistance:1,meleeRange:.78},ctx,{roll:false});if(skill.hookCombo&&target.lastBrunoPull?.sourceId===source.id&&target.lastBrunoPull.turn===source.turnCount)source.move=Math.min(source.maxMove,source.move+skill.hookCombo.restoreMove);root.RemnantNPCSkills?.onHit(source,target,skill,ctx);gearHit(source,target,ctx);root.RemnantCompanions?.lifelineAfterHit(target,ctx);if(!deferLifesteal){const results=[{hit:true,hpDamage:actual,target}];omniVamp(source,results,ctx,{single});skillDrain(source,skill,results,ctx);}if(!deferReactions&&!parry)afterReceived(source,target,actualByType,ctx,reaction,skill);
 if(critical&&!parry&&source.companionId==='bruno')ctx.trackCompanion?.('criticalHit',{source,target});
 if(skill.resetCooldownOnKill&&target.hp===0)delete source.cooldowns[skill.id];
 if(!parry){if(wrathGuard)total=strike.mitigated||0;root.RemnantWrathnar?.consumed(source,wrathGuard,ctx);}return {hit:true,damage:total,hpDamage:actual,postMitigationDamage:strike.mitigated||0,critical,target,samairaCrossDogId:skill.samairaCrossDogId,psychicSourceKind:skill.psychicSourceKind,waterMarkConsumed:!!consumedMark,fleurRaw,actualByType,shieldDamage:strike.absorbed||0,...(parry?{parried:true}: {})};
}
function cleanse(target,count,ctx,allTypes=false){const allowed=new Set(['poison','bleed','burn','slow','root','silence','disease']),candidates=Object.entries(target.statuses).filter(([key,e])=>(e.permanent||e.turns>0)&&e.dispellable!==false&&!e.cannotCleanse&&(allTypes?(E.DEFINITIONS[key]?.polarity||e.polarity)==='negative':allowed.has(key))).sort((a,b)=>(a[1].appliedOrder||0)-(b[1].appliedOrder||0)),removed=candidates.slice(0,count);const spent=target.maxMove>0?Math.max(0,target.maxMove-target.move):(target.controlSpentMove||0);
 for(const [type,effect]of removed){delete target.statuses[type];R.releaseHealthHold(target,effect);healthHoldReturned(target,effect,ctx);emit(ctx,'cleanse',{target,type,effect});}
 if(removed.some(([type])=>type==='shadowLost'))root.RemnantCoast.sync(ctx);
 if(removed.some(([type])=>['root','slow','tideUndertow','entangle','stun','freeze','goldBind','fear','chokingSmoke','brunoIntimidate'].includes(type))){target.maxMove=R.effectiveStat(target,'speed');target.move=Math.max(0,target.maxMove-spent);if(!target.statuses.root&&!target.statuses.entangle&&!target.statuses.stun&&!target.statuses.freeze&&!target.statuses.goldBind&&!target.statuses.fear)delete target.controlSpentMove;}
 if(removed.some(([type])=>['stun','freeze','goldBind','fear'].includes(type))&&!target.statuses.stun&&!target.statuses.freeze&&!target.statuses.goldBind&&!target.statuses.fear&&target.controlAction!==undefined){target.action=target.controlAction;delete target.controlAction;}if(removed.some(([type])=>['stun','freeze','goldBind','fear','paralysis','electricShock'].includes(type))&&!target.statuses.stun&&!target.statuses.freeze&&!target.statuses.goldBind&&!target.statuses.fear&&!target.statuses.paralysis&&!target.statuses.electricShock&&target.controlBonus!==undefined){target.bonus=target.controlBonus;delete target.controlBonus;}syncCompanionPassives(ctx);root.RemnantCaster?.syncEnergy(target);
}
function utility(source,skill,target,ctx){if(skill.ownerId==='irisha')root.RemnantIrisha.utility(source,skill,target,ctx);if(root.RemnantZagreus?.utility(source,skill,target,ctx)===false)return false;if(root.RemnantSativa?.utility(source,skill,target,ctx)===false)return false;if(root.RemnantSamaira?.utility(source,skill,target,ctx)===false)return false;if(root.RemnantRobin?.utility(source,skill,target,ctx)===false)return false;if(root.RemnantCarlia?.utility(source,skill,target,ctx)===false)return false;if(root.RemnantMind?.skillReason(source,skill))return false;if(root.RemnantTide?.utility(source,skill,target,ctx)===false)return false;if(skill.psychicKit&&root.RemnantPsychic?.reason(source,skill,ctx))return false;if(root.RemnantNPCSkills?.utility(source,skill,target,ctx))return true;if(root.RemnantMind?.utility(source,skill,ctx)===false||root.RemnantCompanions?.utility(source,skill,target,ctx)===false)return false;if(root.RemnantPsychic?.utility(source,skill,ctx)===false)return false;if(skill.tidalStep)applyEffect(source,source,{type:'tidalForce',turns:1,...skill.tidalStep},ctx);if(skill.revive){if(!R.targetAllowed(skill,source,target,Math.hypot(source.x-target.x,source.y-target.y)))return false;if(target.hp<=0){const point=revivePoint(source,target,ctx);if(!point)return false;Object.assign(target,point);target.hp=Math.max(1,Math.floor(target.maxhp*skill.revive+1e-9));emit(ctx,'revive',{source,target,amount:target.hp});return true;}applyEffect(source,target,{type:'lifeFlow',turns:skill.buffTurns,amount:skill.lifeFlow},ctx);return true;}if(skill.cleanse)cleanse(target,skill.cleanse,ctx,skill.cleanseAllTypes);if(skill.missingHeal)heal(target,R.missingHealAmount(skill,source,target),ctx,{source,kind:'heal'});else if(skill.healing){
  const r=R.healingRange(skill,source,target);
  const bonus=skill.healing.missingRatio?Math.max(0,target.maxhp-target.hp)*skill.healing.missingRatio:0;
  heal(target,R.rollInt(r.min,r.max,rand(ctx))+bonus,ctx,{source,kind:'heal'});
 }else if(skill.healHP||skill.healFlat){const r=R.healingRange(skill,source);heal(target,R.rollInt(r.min,r.max,rand(ctx)),ctx,{source,kind:'heal'});}
 if(skill.manaRestore){
  const {min,max,missingRatio}=skill.manaRestore,scale=Number.isInteger(min)&&Number.isInteger(max)?1:100;
  if(missingRatio)root.RemnantCaster?.syncEnergy(source);
  const bonus=missingRatio?Math.max(0,source.maxMana-source.mana)*missingRatio:0;
  restoreEnergy(source,R.rollInt(Math.round(min*scale),Math.round(max*scale),rand(ctx))/scale+bonus,ctx);
 }
 if(skill.regen)applyEffect(source,target,{type:'regen',turns:skill.regen.turns,healing:R.healingRange(skill.regen,source)},ctx);
 if(skill.shieldFlat||skill.shieldHealth||skill.shieldInnerPower||skill.shieldMana)shield(source,target,R.shieldAmount(skill,source),skill.shieldTurns,ctx);
 for(const buff of skill.buffs||[])applyEffect(source,target,buff,ctx);if(skill.foodHealing){const h=skill.foodHealing;heal(target,h.missingRatio?(target.maxhp-target.hp)*h.missingRatio:h.maxRatio?target.maxhp*h.maxRatio:R.rollInt(h.min,h.max,rand(ctx)),ctx,{source,kind:'food'});}if(skill.foodMana){const h=skill.foodMana;restoreEnergy(target,h.missingRatio?Math.max(0,target.maxMana-target.mana)*h.missingRatio:R.rollInt(h.min,h.max,rand(ctx)),ctx);}
 if(skill.extraMove){const before=R.effectiveStat(source,'speed');source.turnMoveBonus=(source.turnMoveBonus||0)+skill.extraMove;source.maxMove=R.effectiveStat(source,'speed');source.move+=source.maxMove-before;}
 if(skill.manaGainRatio)restoreEnergy(source,R.effectiveStat(source,'energy')*skill.manaGainRatio,ctx);root.RemnantMartial?.utility(source,skill,target,ctx);
}
function areaHealingAmount(skill,target,source=target){if(skill.areaHealing?.healing){const r=R.healingRange(skill.areaHealing,source);return {min:r.min,max:r.max};}return Math.max(0,Math.floor((skill.areaHealing?.base||0)+Math.max(0,target.maxhp-target.hp)*(skill.areaHealing?.missingRatio||0)+1e-9));}
function areaHealingTargets(source,skill,point,ctx){const eligible=actors(ctx).filter(a=>a.team===source.team&&a.hp>0&&!a.noSupport),targets=R.affected(skill,source,point,eligible);if(skill.areaHealing?.alwaysSelf&&source.hp>0&&!targets.includes(source))targets.push(source);return targets;}
function knockbackPath(origin,target,distance,{actors:all=[],terrainFree=()=>true,gap=.78,source=origin}={}){const from={x:target.x,y:target.y};if(target.beacon||root.RemnantWrathnar?.blocksMove(source,target))return {from,point:from,blocker:null};const d=Math.hypot(target.x-origin.x,target.y-origin.y);let point=from,blocker=null;if(d<1e-6)return {from,point,blocker};const dx=(target.x-origin.x)/d,dy=(target.y-origin.y)/d;for(let n=0;n<distance-1e-9;){n=Math.min(distance,n+.1);const p={x:from.x+dx*n,y:from.y+dy*n};if(!terrainFree(p)||root.RemnantMind&&!root.RemnantMind.segmentAllowed(target,point,p,{actors:all}))break;blocker=all.find(a=>a!==target&&a.hp>0&&!a.nonBlocking&&Math.hypot(a.x-p.x,a.y-p.y)<gap)||null;if(blocker)break;point=p;}return {from,point,blocker};}
function pullPath(origin,target,meleeRange=1.5,options={}){const d=Math.hypot(target.x-origin.x,target.y-origin.y);return knockbackPath({...origin,x:2*target.x-origin.x,y:2*target.y-origin.y},target,Math.max(0,d-meleeRange),options);}
function knockbackCollision(source,target,blocker,spec,ctx){if(!spec||!source||target.hp<=0||!blocker||blocker.hp<=0||blocker.team!==target.team||blocker.team===source.team)return false;const part={magic:R.effectiveStat(source,'innerPower')*spec.innerScale};for(const unit of [target,blocker]){applyEffect(source,unit,{type:'stun',turns:spec.stunTurns,chance:100},ctx,{roll:false});const n=R.finalDamageRange({min:part,max:part},source,unit).min;damage(unit,n,{source,type:'magic',effect:'stormCollision'},ctx);}emit(ctx,'collision',{source,target,blocker});return true;}
function volleyTargets(skill,targets){const unique=[...new Set(targets.filter(t=>t&&t.hp>0))].slice(0,skill.strikes?1:skill.maxTargets||targets.length);return (skill.projectiles||skill.strikes)&&unique.length?Array.from({length:skill.projectiles||skill.strikes},(_,i)=>unique[i%unique.length]):unique;}
function resolveCast(source,skill,targets,ctx,recipient=source){
 const B=root.RemnantBruno;B?.sync(ctx);skill=root.RemnantMartial?.skillFor(source,skill)||skill;const reason=root.RemnantIrisha?.castReason(source,skill,targets,ctx)||root.RemnantZagreus?.castReason(source,skill,targets,ctx)||B?.castReason(source,skill,targets,ctx);if(reason)return {results:[],hits:0,damage:0,hpDamage:0,criticals:0,blocked:true,error:reason};
 const zagScope=root.RemnantZagreus?.beginCast(source,skill,ctx),scope=!ctx.brunoCast?B?.beginCast(source,skill,ctx):null,castCtx={...(scope?{...ctx,brunoCast:scope}:ctx),...(zagScope?{zagCast:zagScope}:{})};
 try{return resolveCastInner(source,skill,targets,castCtx,recipient);}finally{root.RemnantZagreus?.finishCast(zagScope,castCtx);if(scope)B.finishCast(scope,castCtx);}
}
function resolveCastInner(source,skill,targets,ctx,recipient=source){
 if(skill.id==='npc-riftEye-focus'&&!root.RemnantNPCSkills.beamAvailable(source,skill))
  return {results:[],hits:0,damage:0,hpDamage:0,criticals:0,blocked:true};
 if(skill.coastDelay)return root.RemnantCoast.prepare(source,skill,ctx.castPoint||targets[0],ctx);
 const zagResolve=root.RemnantZagreus?.resolve(source,skill,targets,ctx);if(zagResolve)return zagResolve;const wrathReason=root.RemnantWrathnar?.castReason(source,skill,skill.kind==='buff'?[recipient]:targets,ctx);if(wrathReason)return {results:[],hits:0,damage:0,hpDamage:0,criticals:0,blocked:true,error:wrathReason};if(skill.wrathLeap)return root.RemnantWrathnar.resolveLeap(source,skill,ctx);if(skill.sativaRaise)recipient=targets[0]||recipient;const sativaError=root.RemnantSativa?.castReason(source,skill,skill.sativaRaise||skill.kind==='buff'?[recipient]:targets,ctx);if(sativaError)return {results:[],hits:0,damage:0,hpDamage:0,criticals:0,blocked:true,error:sativaError};const soulReason=root.RemnantSamaira?.castReason(source,skill,skill.kind==='buff'?[recipient]:targets,ctx);if(soulReason)return {results:[],hits:0,damage:0,hpDamage:0,criticals:0,blocked:true,error:soulReason};if(skill.samairaLanding)return root.RemnantSamaira.resolveLanding(source,skill,ctx);const robinReason=root.RemnantRobin?.castReason(source,skill,targets,ctx);if(robinReason)return {results:[],hits:0,damage:0,hpDamage:0,criticals:0,blocked:true,error:robinReason};if(skill.robinPursuit)ctx={...ctx,robinTarget:targets[0]};if(root.RemnantMind?.skillReason(source,skill))return {results:[],hits:0,damage:0,hpDamage:0,criticals:0,blocked:true};const tideReason=root.RemnantTide?.castReason(source,skill,skill.kind==='buff'?[recipient]:targets,ctx);if(tideReason)return {results:[],hits:0,damage:0,hpDamage:0,criticals:0,blocked:true,error:tideReason};const tide=root.RemnantTide?.resolve(source,skill,targets,ctx);if(tide)return tide;skill=root.RemnantPsychic?.release(source,skill,targets,ctx)||skill;if(skill.psychicInvalid)return {results:[],hits:0,damage:0,hpDamage:0,criticals:0};if(R.damageTypeOf(skill)){skill=root.RemnantMartial?.release(source,skill)||skill;skill=releaseAttack(source,skill,ctx);}if(skill.rangerTwin||skill.shardWaves)return root.RemnantCaster.resolveSequence(source,skill,targets,ctx);if(skill.returningBlade)return resolveReturningBlade(source,skill,targets,ctx);skill={...skill,castTargetCount:new Set(targets.filter(t=>t&&t.hp>0)).size};if(skill.projectiles||skill.strikes)targets=volleyTargets(skill,targets);const plans=root.RemnantPsychic?.hitPlans(source,skill,targets,ctx)||targets.map(target=>({target,skill})),results=[],castState={},deferLifesteal=plans.length>1||!!skill.fleurTwin;if(R.damageTypeOf(skill)){for(const plan of plans){const target=plan.target,hitSkill=plan.skill;
  if(source.hp<=0)break;
  const seal=skill.bloodSeal;
  const strike=seal&&results[0]?.hit&&target.hp<target.maxhp*seal.threshold?{...hitSkill,strikePower:seal.bonus}:hitSkill;
  const first=attack(source,target,strike,ctx,{deferLifesteal,deferReactions:deferLifesteal,castState});results.push(first);const follow=root.RemnantTide?.secondHit(strike,first);if(follow&&source.hp>0&&target.hp>0){const second=attack(source,target,follow,ctx,{deferLifesteal:true,deferReactions:true,castState});results.push(second);root.RemnantTide.secondFX(source,target,follow,second,ctx);}
 }}else if(skill.aura){for(const target of targets){if(source.hp<=0)break;if(target.hp<=0)continue;if(!R.effectRequiresHit(skill.aura)||rand(ctx)()<R.hitChance(source,target,0,skill))applyEffect(source,target,skill.aura,ctx);else{addMirage(target);onDodge(source,target,ctx,false);root.RemnantMartial?.releaseEdict(source,target);emit(ctx,'miss',{target});log(ctx,`${target.name} né được ${skill.name}.`);}}}
 if(source.hp>0){if(skill.fullHitEnergy&&results.length===skill.strikes&&results.every(r=>r.hit)&&new Set(results.map(r=>r.target)).size===1)restoreEnergy(source,source.maxMana*skill.fullHitEnergy,ctx);if(skill.areaHealing)for(const ally of areaHealingTargets(source,skill,ctx.castPoint||recipient,ctx)){const amount=areaHealingAmount(skill,ally,source);heal(ally,typeof amount==='number'?amount:R.rollInt(amount.min,amount.max,rand(ctx)),ctx,{source,kind:skill.ownerId==='carlia'?'concerto':'healingRain'});}if(deferLifesteal)omniVamp(source,results,ctx,{single:!!skill.projectiles&&new Set(targets).size===1});if(skill.challenge&&targets[0]?.hp>0)applyEffect(source,source,{type:'challenge',...skill.challenge,targetId:targets[0].id,targetName:targets[0].name},ctx);castState.utilitySucceeded=utility(source,skill,recipient,ctx)!==false;if(skill.areaShield&&(!skill.areaShield.requiresHit||results.some(r=>r.hit))){const d=skill.areaShield,amount=R.shieldAmount({shieldFlat:d.flat,shieldInnerPower:d.innerPower},source);for(const ally of areaHealingTargets(source,skill,ctx.castPoint||recipient,ctx))shield(source,ally,amount,d.turns,ctx);}if(deferLifesteal)skillDrain(source,skill,results,ctx);if(skill.shieldPerHit){const hits=Math.min(skill.shieldHitCap||Infinity,results.filter(r=>r.hit).length);if(hits)shield(source,source,source.maxhp*skill.shieldPerHit*hits,2,ctx);}}
 root.RemnantWrathnar?.afterCast(source,skill,results,ctx);root.RemnantSamaira?.afterCast(source,skill,results,ctx);root.RemnantRobin?.afterCast(source,skill,results,ctx);root.RemnantPsychic?.afterCast(source,skill,results,ctx);root.RemnantMartial?.afterCast(source,skill,results,ctx);root.RemnantMind?.afterCast(source,skill,results,ctx,{successful:castState.utilitySucceeded!==false});
 // Resolve multi-target healing from the complete hit set before retaliation, just as for a single hit.
 if(deferLifesteal)for(const result of results)if(result.hit&&!result.parried)afterReceived(source,result.target,result.actualByType,ctx,false,skill);
 root.RemnantCarlia?.afterCast(source,skill,results,ctx,castState);
 if(source.foeType==='riftEye'&&skill.id==='npc-riftEye-focus')root.RemnantNPCSkills.resolveBeam(source,skill,results);
 if(skill.houndOrder&&results[0]?.hit)root.RemnantCompanions?.houndFollowUp(source,skill,results[0].target,ctx);
 return {results,hits:results.filter(r=>r.hit).length,damage:results.reduce((n,r)=>n+r.damage,0),hpDamage:results.reduce((n,r)=>n+r.hpDamage,0),criticals:results.filter(r=>r.critical).length};
}
function waterMarkTriggered(source,target,skill,ctx,castState={},attack=true){
  emit(ctx,'waterBurst',{source,target});
  if(source.passives.waterHarmony&&!castState.waterHarmony){castState.waterHarmony=true;const prev=source.buffs.waterHarmony;applyEffect(source,source,{type:'waterHarmony',turns:2,...source.passives.waterHarmony,stacks:Math.min(2,(prev?.stacks||0)+1)},ctx);}
  if(skill.waterMarkStun&&target.hp>0)applyEffect(source,target,{type:'stun',turns:1,chance:skill.waterMarkStun,requiresHit:true},ctx);
  const force=source.buffs.tidalForce;if(force?.turns>0){force.turns+=2;emit(ctx,'effect',{source,target:source,effect:force});}
  const remark=companionGear()?.flags(source)?.remark;
  if(remark&&target.hp>0&&rand(ctx)()*100<remark)applyEffect(source,target,{type:'waterMark',turns:2},ctx,{roll:false});
 root.RemnantTide?.consumed(source,target,skill,ctx,castState,{attack});
}
function waterMarkDamage(source,skill,edge='min'){const bonus=skill.waterMarkBonus;return R.coefficient(bonus?.[edge]??bonus,source)*(1+(companionGear()?.flags(source)?.markPower||0));}
function waterMarkDamageRange(source,skill,mult){return {min:{magic:waterMarkDamage(source,skill)*mult},max:{magic:waterMarkDamage(source,skill,'max')*mult}};}
function revivePoint(source,target,ctx={}){if(!target||target.hp>0||target.summonerId||target.team!==source.team||source.hp<=0||target===source)return null;const free=p=>(ctx.terrainFree?.(p)!==false)&&!actors(ctx).some(a=>a!==target&&a.hp>0&&!a.nonBlocking&&Math.hypot(a.x-p.x,a.y-p.y)<.78);const origin={x:target.x,y:target.y};if(free(origin))return origin;for(let r=.1;r<=4;r+=.1){const count=Math.max(16,Math.ceil(2*Math.PI*r/.1));for(let i=0;i<count;i++){const p={x:origin.x+r*Math.cos(i*Math.PI*2/count),y:origin.y+r*Math.sin(i*Math.PI*2/count)};if(free(p))return p;}}return null;}
function bladeRange(source,skill,point,ctx={}){const dx=point.x-source.x,dy=point.y-source.y,d=Math.hypot(dx,dy);if(d<1e-6)return 0;let range=skill.range;for(let n=.025;n<=range;n+=.025)if(ctx.terrainFree?.({x:source.x+dx/d*n,y:source.y+dy/d*n})===false){range=Math.max(0,n-.025);break;}return range;}
function bladeTargets(source,skill,point,targets,ctx={}){
 const range=bladeRange(source,skill,point,ctx);
 return range>0?R.affected({...skill,range},source,point,targets.filter(t=>t.hp>0)):[];
}
function bladePass(skill,element){return {...skill,returningBlade:false,element};}
// Share one hit ledger across both animated passes, so lifesteal and Harmony apply once per cast.
function returningBladeCast(source,skill,targets,ctx){
 const zagScope=root.RemnantZagreus?.beginCast(source,skill,ctx);if(zagScope)ctx={...ctx,zagCast:zagScope};const scope=!ctx.brunoCast?root.RemnantBruno?.beginCast(source,skill,ctx):null;if(scope)ctx={...ctx,brunoCast:scope};const invalid=root.RemnantBruno?.castReason(source,skill,targets,ctx);const point=ctx.castPoint||targets[0],eligible=!invalid&&point?bladeTargets(source,skill,point,targets,ctx):[],results=[],castState={};let next=0,finished=null;
 return {
  strike(){if(finished||next>=2)return;const pass=bladePass(skill,next++===0?'water':'wind');for(const target of eligible){if(source.hp<=0)break;results.push(attack(source,target,pass,ctx,{deferLifesteal:true,deferReactions:true,castState}));}},
  finish(){if(finished)return finished;if(source.hp>0){omniVamp(source,results,ctx);skillDrain(source,skill,results,ctx);}for(const result of results)if(result.hit&&!result.parried)afterReceived(source,result.target,result.actualByType,ctx,false,skill);
   root.RemnantMind?.afterCast(source,skill,results,ctx);root.RemnantCarlia?.afterCast(source,skill,results,ctx,castState);root.RemnantZagreus?.finishCast(zagScope,ctx);if(scope)root.RemnantBruno.finishCast(scope,ctx);finished={results,hits:results.filter(r=>r.hit).length,damage:results.reduce((n,r)=>n+(r.damage||0),0),hpDamage:results.reduce((n,r)=>n+(r.hpDamage||0),0),criticals:results.filter(r=>r.critical).length};return finished;}
 };
}
function resolveReturningBlade(source,skill,targets,ctx){const cast=returningBladeCast(source,skill,targets,ctx);cast.strike();cast.strike();return cast.finish();}

function attackProtection(target){return (target.buffs?.hide&&target.buffs.hide.guardAvailable!==false?1-target.buffs.hide.firstHitReduction:1)*(root.RemnantPsychic?.guardMultiplier(target)??1);}
function previewVolley(source,targets,skill){
 if(skill.rangerTwin)return root.RemnantCaster.previewTwin(source,targets.find(t=>t?.hp>0),skill);
 skill={...skill,castTargetCount:new Set(targets.filter(t=>t&&t.hp>0)).size};
 const results=[],seen=new Set();
 for(const target of volleyTargets(skill,targets)){
  const next=results.length>0;
  const a=next?{...source,buffs:{...source.buffs,stalk:null}}:source;
  const b=seen.has(target)?{...target,buffs:{...target.buffs,psychicSword:null,...(target.buffs?.hide?{hide:{...target.buffs.hide,guardAvailable:false}}:{})}}:target;
  const estimate=previewAttack(a,b,skill);
  if(next&&skill.bloodSeal){
   const {threshold,bonus}=skill.bloodSeal,boosted=previewAttack(a,b,{...skill,strikePower:bonus});
   for(const edge of ['min','max']){
    const remaining=target.hp-Math.max(0,results[0][edge]-target.shield);
    if(remaining<target.maxhp*threshold)estimate[edge]=boosted[edge];
   }
  }
  results.push({target,...estimate});
  seen.add(target);
 }
 return {min:results.reduce((n,r)=>n+r.min,0),max:results.reduce((n,r)=>n+r.max,0),results};
}
function previewAttack(source,target,skill,ctx={}){skill=root.RemnantSativa?.prepare(source,target,skill,ctx)||skill;if(skill.samairaLanding){const dog=root.RemnantSamaira?.dogOf(source,ctx);return dog?previewAttack(dog,target,root.RemnantSamaira.landingStrike(source,skill),ctx):{min:0,max:0};}const tide=root.RemnantTide?.preview(source,target,skill,ctx);if(tide)return tide;const psychic=root.RemnantPsychic?.previewAttack(source,target,skill,ctx);if(psychic)return psychic;const ward=root.RemnantPsychic?.protection(source,target,ctx)??1,previewFinal=(...args)=>{const r=R.finalDamageRange(...args);
 let factor=target.foeType==='towerKeeper'&&!args[0].min.true?ward*root.RemnantTower.protection(target,ctx):ward;
 if(ctx.bossField)factor*=root.RemnantBossField.multiplier(ctx.bossField,source,target,args[0].max.magic?'magic':args[0].max.physical?'physical':'true');
 return {min:r.min?Math.max(1,Math.floor(r.min*factor+1e-9)):0,max:r.max?Math.max(1,Math.floor(r.max*factor+1e-9)):0};};skill=root.RemnantNPCSkills?.prepareAttack(source,target,skill,ctx,{preview:true})||skill;if(skill.shardWaves){const one=previewAttack(source,target,{...skill,shardWaves:0},ctx);return {min:one.min*skill.shardWaves,max:one.max*skill.shardWaves};}if(root.RemnantMind?.protectedTarget(source,target))return {min:0,max:0};skill=root.RemnantSamaira?.prepare(source,target,skill,ctx)||skill;skill=root.RemnantMind?.prepare(source,target,skill)||skill;skill=root.RemnantRobin?.prepare(source,target,skill)||skill;skill=root.RemnantPsychic?.previewSkill(source,target,skill,ctx)||skill;skill=root.RemnantPsychic?.prepareHit(source,target,skill,ctx)||skill;if(skill.returningBlade){const out=previewAttack(source,target,bladePass(skill,'water'),ctx),statuses={...target.statuses};if(statuses.waterMark?.sourceId===source.id)delete statuses.waterMark;else statuses.waterMark={sourceId:source.id};const back=previewAttack({...source,buffs:{...source.buffs,stalk:null}},{...target,statuses},bladePass(skill,'wind'),ctx);return {min:out.min+back.min,max:out.max+back.max};}skill=R.damageSkillForTarget(skill,target);const range=R.projectedDamageRange(skill,source,target),openingIgnore=(root.RemnantBruno?.openingIgnore(source,target,skill)||0)+(root.RemnantRobin?.ignore(source,target,skill)||0),primary=previewFinal(range,source,target,Math.min(1,R.armorIgnore(source,skill)+openingIgnore),1,attackProtection(target)),mult=R.attackMultiplier(source,skill,target);const result={...primary};for(const [type,raw]of Object.entries(R.foodAttackBonus(source,target,skill)))if(raw>0){const part={[type]:raw*mult},n=previewFinal({min:part,max:part},source,target,type==='physical'?openingIgnore:0,1,attackProtection(target)).min;result.min+=n;result.max+=n;}
 if(skill.secondary&&!skill.memoryCopy){const r={min:{[skill.secondary.type]:R.coefficient(skill.secondary.min,source)*mult},max:{[skill.secondary.type]:R.coefficient(skill.secondary.max,source)*mult}},extra=previewFinal(r,source,target,skill.secondary.type==='physical'?openingIgnore:0,1,attackProtection(target));result.min+=extra.min;result.max+=extra.max;}
 const brunoBonus=root.RemnantBruno?.tauntBonus(source,target,skill)||0;if(brunoBonus){const p={physical:brunoBonus*mult},n=previewFinal({min:p,max:p},source,target,Math.min(1,R.armorIgnore(source,skill)+openingIgnore),1,attackProtection(target)).min;result.min+=n;result.max+=n;}
 const single=!R.isArea(skill)&&skill.kind!=='trap';for(const [type,raw] of [['true',!source.passives?.trueOnHitSingle||single?R.effectiveStat(source,'strength')*(source.passives?.trueOnHit||source.passiveFlags?.trueOnHit||0):0],['magic',single?source.buffs?.divineBlessing?.amount||0:0]])if(raw){const p={[type]:raw*mult},amount=previewFinal({min:p,max:p},source,target,0,1,attackProtection(target)).min;result.min+=amount;result.max+=amount;}
 if(source.buffs?.warriorBlessing){const b=source.buffs.warriorBlessing,p={magic:Math.max(b.minimum,(target.maxhp-target.hp)*b.missingRatio)*mult},n=previewFinal({min:p,max:p},source,target,0,1,attackProtection(target)).min;result.min+=n;result.max+=n;}
 if(source.buffs?.stalk){const p={magic:target.maxhp*source.buffs.stalk.healthRatio*mult},n=previewFinal({min:p,max:p},source,target,0,1,attackProtection(target)).min;result.min+=n;result.max+=n;}
 if(skill.waterMarkBonus&&target.statuses?.waterMark?.sourceId===source.id){const mark=previewFinal(waterMarkDamageRange(source,skill,mult*(root.RemnantTide?.burstMultiplier(source,target,skill,ctx)??1)),source,target,0,1,attackProtection(target));result.min+=mark.min;result.max+=mark.max;}
 const electricDamage=root.RemnantCompanions?.electricChargeDamage(source,target,skill)||0;
 if(electricDamage){const p={magic:electricDamage*mult},n=previewFinal({min:p,max:p},source,target,0,1,attackProtection(target)).min;result.min+=n;result.max+=n;}
 const psychicExtra=root.RemnantPsychic?.previewExtra(source,target,skill,ctx)||0;result.min+=psychicExtra;result.max+=psychicExtra;const wrathGuard=root.RemnantWrathnar?.incoming(source,target,skill);if(wrathGuard){result.min=Math.max(1,Math.floor(result.min*wrathGuard.factor));result.max=Math.max(1,Math.floor(result.max*wrathGuard.factor));}if(target.sandDive||target.buffs?.['shield:tide']){
  for(const key of ['min','max'])if(result[key]>0)result[key]=Math.max(1,Math.floor(result[key]*root.RemnantCoast.protection(target)));
 }
 root.RemnantZagreus?.preview(source,target,skill,result);return root.RemnantSamaira?.preview(source,target,skill,ctx,root.RemnantTide?.previewTwin(source,target,skill,ctx,result)||result)||result;
}
function grapplePlan(source,point,{actors:all=[],terrainFree=()=>true,free=()=>true}={}){const distance=Math.hypot(point.x-source.x,point.y-source.y);if(distance>2.5+1e-9||distance<.05)return {valid:false,error:'Chọn điểm trong tầm 2.5 m.'};let landing={x:source.x,y:source.y};for(let d=.025;d<=distance+.025;d+=.025){const t=Math.min(d,distance)/distance,p={x:source.x+(point.x-source.x)*t,y:source.y+(point.y-source.y)*t};if(!terrainFree(p))return {valid:Math.hypot(landing.x-source.x,landing.y-source.y)>.05,point:landing};const hit=all.find(a=>a!==source&&a.hp>0&&Math.hypot(a.x-p.x,a.y-p.y)<.4);if(hit){if(hit.team===source.team)return {valid:false,error:'Đồng minh chặn đường dây móc.'};if(Math.hypot(hit.x-source.x,hit.y-source.y)>2.5+1e-9)return {valid:false,error:'Địch ngoài tầm 2.5 m.'};return {valid:true,point:{x:hit.x,y:hit.y},target:hit};}if(free(p))landing=p;}return {valid:Math.hypot(landing.x-source.x,landing.y-source.y)>.05,point:landing};}
function flankLanding(source,target,{free=()=>true,terrainFree=()=>true,actors:all=[]}={}){const d=Math.hypot(target.x-source.x,target.y-source.y);if(d<.01)return null;const point={x:target.x+(target.x-source.x)/d*.85,y:target.y+(target.y-source.y)/d*.85},travel=Math.hypot(point.x-source.x,point.y-source.y);if(travel>2.5||!free(point))return null;for(let t=0;t<=1;t+=.025){const p={x:source.x+(point.x-source.x)*t,y:source.y+(point.y-source.y)*t};if(!terrainFree(p)||all.some(a=>a!==source&&a!==target&&a.hp>0&&!a.nonBlocking&&Math.hypot(a.x-p.x,a.y-p.y)<.78))return null;}return point;}
function paySkillCost(actor,skill,ctx={}){const paid=Math.min(Math.max(0,actor.mana),skillCost(actor,skill));actor.mana=R.round2(actor.mana-paid);root.RemnantZagreus?.paid(actor,skill,paid,ctx);root.RemnantSativa?.paid(actor,skill,paid,ctx);
 if(skill.type==='action')actor.mealAction=true;
 if(skill.type==='bonus')actor.mealBonus=true;
 const meal=mealOf(actor);
 if(meal&&!meal.used&&!skill.itemId&&skill.activation!=='item'){
  if(meal.mealId==='relay'&&skill.type==='bonus'){meal.used=true;restoreEnergy(actor,6,ctx);}
  if(meal.mealId==='spark-tea'&&paid>=20){meal.used=true;restoreEnergy(actor,5,ctx);}
 }
 return paid;}
function skillCost(actor,skill){const active=skill.activation==='active'&&!['attack','move'].includes(skill.id),cost=(skill.cost||0)+(actor.buffs.arcaneMastery&&active?actor.buffs.arcaneMastery.extraCost??1:0);return R.round2(cost*(active?1+(actor.statuses.parasite?.power||0):1));}
root.RemnantCombat={walked,paySkillCost,restoreEffects,periodicBase,periodicDamage,tickEffect,attackProtection,onDodge,afterReceived,omniVamp,cleanse,restoreEnergy,beginBattle,syncCompanionPassives,returningBladeCast,waterMarkTriggered,waterMarkDamage,revivePoint,bladeRange,bladeTargets,grapplePlan,flankLanding,makeActor,heal,damage,shield,applyEffect,startTurn,endTurn,attack,resolveCast,utility,previewAttack,previewVolley,volleyTargets,skillCost,areaHealingAmount,areaHealingTargets,knockbackPath,pullPath,knockbackCollision};
})(globalThis);
