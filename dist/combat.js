(function(root){
'use strict';
const R=root.RemnantRules,E=root.RemnantEffects,P=root.RemnantProgression;
const companionGear=()=>root.RemnantCompanionGear;
const emit=(ctx,type,data)=>{syncCompanionPassives(ctx);ctx.emit?.(type,data);},log=(ctx,text)=>ctx.log?.(text),rand=ctx=>ctx.random||Math.random;
let effectOrder=0;
const actors=ctx=>typeof ctx.actors==='function'?ctx.actors():ctx.actors||[];
function syncCompanionPassives(ctx){const all=actors(ctx);for(const unit of all){if(!unit.buffs)continue;const active=unit.hp>0,flags=unit.passives||{};
 const set=(type,values)=>{if(!values){delete unit.buffs[type];return;}const old=unit.buffs[type];if(!old||Object.entries(values).some(([key,value])=>old[key]!==value))unit.buffs[type]=R.createTimedEffect(unit,{type,turns:1,permanent:true,...values});};
 const affected=active&&flags.darkArts?all.filter(target=>target.hp>0&&target.team!==unit.team&&Object.entries(target.statuses||{}).some(([type,e])=>e.sourceId===unit.id&&(e.permanent||e.turns>0)&&(E.DEFINITIONS[type]?.polarity||e.polarity)==='negative')).length:0;
 set('darkArts',affected?{amount:flags.darkArts,stacks:Math.min(3,affected),durationLabel:'Khi kẻ địch còn bất lợi do bản thân gây ra'}:null);
 const hound=active&&flags.houndCrit&&all.some(a=>a.hp>0&&a.summonerId===unit.id&&a.species==='soulHound');set('houndBond',hound?{amount:flags.houndCrit,stacks:1,displayCount:'∞',durationLabel:'Khi Quỷ Cẩu còn cùng tham chiến'}:null);
 const tiers=active&&flags.woundedRecovery?R.missingHealthTiers(unit):0;set('woundedRecovery',tiers?{power:flags.woundedRecovery*tiers,stacks:tiers,durationLabel:'Theo Máu hiện tại'}:null);
}}
function beginBattle(all,order,ctx={actors:all}){for(const unit of all)delete unit.buffs.deathblade;const first=order.find(a=>a.hp>0);if(first?.passives?.deathblade)applyEffect(first,first,{type:'deathblade',power:first.passives.deathblade,turns:1,permanent:true,displayCount:'∞',durationLabel:'Đến khi tấn công'},ctx);syncCompanionPassives(ctx);}
function releaseAttack(source,skill,ctx){if(skill.openingPower!==undefined)return skill;const buff=source.buffs?.deathblade,power=source.hp>0&&!(skill.id==='attack'&&source.statuses.disarm)&&R.damageTypeOf(skill)?buff?.power||0:0;if(power){delete source.buffs.deathblade;emit(ctx,'expire',{target:source,type:'deathblade',effect:buff});}return {...skill,openingPower:power};}
function makeActor(stats,extra={}){return {...stats,...extra,baseStats:{...stats},hp:extra.hp??stats.health,maxhp:stats.health,mana:extra.mana??stats.energy,maxMana:stats.energy,baseMove:stats.speed,move:stats.speed,maxMove:stats.speed,turnMoveBonus:0,shield:0,turnCount:0,action:true,bonus:true,statuses:{},buffs:{},passives:{...(stats.passiveFlags||{})},passiveCooldowns:{},cooldowns:{},equipmentItems:extra.equipmentItems||[]};}
function heal(unit,amount,ctx,visual={}){if(unit.hp<=0||unit.statuses.disease)return 0;const bonus=1+R.receivedHealingBonus(unit),chill=1-Math.min(1,(unit.statuses.chill?.power||0)+(unit.statuses.wounded?.power||0)+(unit.statuses.soulShock?.power||0)+(unit.statuses.mortalWound ? .4 : 0)+(unit.statuses.fangBlood?.healingPenalty||0)),n=Math.max(0,Math.min(unit.maxhp-unit.hp,Math.floor(amount*bonus*chill+1e-9)));unit.hp+=n;if(n){emit(ctx,'heal',{target:unit,amount:n,...visual,healer:visual.healer||visual.source||unit});root.RemnantCaster?.healed(unit,n,visual,ctx);}return n;}
function damage(unit,amount,{source=null,type='physical',critical=false,effect=null,strike=null,redirected=false}={},ctx){if(unit.hp<=0||amount<=0)return 0;if(!redirected)amount*=root.RemnantMartial?.protection(source,unit,ctx)??1;
 const n=Math.max(1,Math.floor(amount)),absorbed=Math.min(unit.shield,n);
 unit.shield-=absorbed;
 let remaining=absorbed;
 for(const [key,layer] of Object.entries(unit.buffs)){
  if(!key.startsWith('shield:')||!remaining)continue;
  const spent=Math.min(layer.amount,remaining);
  layer.amount-=spent;
  remaining-=spent;
  if(layer.amount===0)delete unit.buffs[key];
 }
 const shared=root.RemnantCompanions?.redirectDamage(unit,n-absorbed,{source,type,strike,redirected},ctx)||0;
 const actual=Math.min(unit.hp,n-absorbed-shared);unit.hp-=actual;if(actual||absorbed)emit(ctx,'damage',{source,target:unit,amount:actual,absorbed,type,critical,...(effect?{effect}:{})});root.RemnantMartial?.afterDamage(unit,source,actual,absorbed,ctx,effect);if(actual>0&&unit.statuses.soulBind){const bind=unit.statuses.soulBind,owner=actors(ctx).find(a=>a.id===bind.sourceId);if(owner?.hp>0)heal(owner,Math.max(bind.healingMin,owner.maxhp*bind.healingRatio),ctx,{source:unit,healer:owner,kind:'soulBind'});}if(unit.hp===0){companionGear()?.defeated(unit,actors(ctx),ctx);root.RemnantNPCSkills?.afterDeath(unit,ctx);}if(unit.hp===0)log(ctx,`${unit.name} đã bị hạ.`);return actual;}
function shield(source,target,amount,turns,ctx,{separate=false}={}){
 const n=Math.max(1,Math.floor(amount*(1+(target.passives.healingBonus||0))*(1-(target.statuses.soulShock?.power||0))*(target.statuses.mortalWound ? .6 : 1)+1e-9));
 target.shield+=n;
 const key=separate?`shield:${source.id}:${source.turnCount}`:'shield';
 const value=separate?(target.buffs[key]?.amount||0)+n:target.shield;
 target.buffs[key]=R.createTimedEffect(source,{type:'shield',turns,amount:value});
 emit(ctx,'shield',{target,amount:n});
 return n;
}
function applyEffect(source,target,spec,ctx,{roll=true}={}){if(target.hp<=0)return false;const e=R.effectPrepared(spec,source);if(root.RemnantMartial?.permitted(target,e)===false)return false;if(target.buffs.controlImmunity&&E.CONTROL_EFFECTS.has(e.type)){log(ctx,`${target.name} miễn ${e.name}.`);return false;}if(roll&&(e.polarity==='negative'||e.applicationChance!==undefined)&&!R.statusSucceeds({...e,chance:(e.applicationChance??e.chance??100)*(root.RemnantMartial?.resistance(target,e)??1)},rand(ctx))){log(ctx,`${target.name} không bị ${e.name}.`);return false;}
 if(e.type==='pull'){target.pendingKnockback={pull:true,fixedDistance:e.fixedDistance,meleeRange:e.meleeRange,sourceId:source.id,origin:e.origin||{x:source.x,y:source.y}};emit(ctx,'effect',{source,target,effect:e});return true;}
 if(e.type==='knockback'){target.pendingKnockback={distance:e.distance,sourceId:source.id,origin:e.origin||{x:source.x,y:source.y},collision:e.collision||null};emit(ctx,'effect',{source,target,effect:e});return true;}
 if(['stun','freeze','goldBind','fear'].includes(e.type)&&!target.statuses.stun&&!target.statuses.freeze&&!target.statuses.goldBind&&!target.statuses.fear)target.controlAction=target.action;if(['stun','freeze','goldBind','fear','paralysis','electricShock'].includes(e.type)&&!target.statuses.stun&&!target.statuses.freeze&&!target.statuses.goldBind&&!target.statuses.fear&&!target.statuses.paralysis&&!target.statuses.electricShock)target.controlBonus=target.bonus;
 const previous=target.statuses[e.storageKey||e.type];if(e.type==='lotusWeakness')e.stacks=Math.min(e.maxStacks||4,(previous?.stacks||0)+1);const spentMove=Math.max(0,target.maxMove-target.move),effect=R.createTimedEffect(source,e),group=e.polarity==='positive'?'buffs':'statuses';if(group==='statuses'){for(const unit of actors(ctx))for(const old of Object.values(unit.statuses||{}))effectOrder=Math.max(effectOrder,old.appliedOrder||0);effect.appliedOrder=++effectOrder;}if(['root','entangle','stun','freeze','goldBind'].includes(e.type)&&target.maxMove>0)target.controlSpentMove=spentMove;if(group==='buffs'&&e.food)for(const [key,old]of Object.entries(target.buffs))if(old.food||E.DEFINITIONS[old.type||key]?.food)delete target.buffs[key];target[group][e.storageKey||e.type]=effect;
 emit(ctx,'effect',{source,target,effect});root.RemnantMind?.applied(source,target,effect,previous,ctx);root.RemnantMartial?.successfulEffect(source,target,effect,ctx);
 if(e.statFlat?.speed||['nextMove','flourish','stormStride','trapHaste','chokingSmoke','fear','slow','root','entangle','stun','freeze','goldBind'].includes(e.type)){target.maxMove=R.effectiveStat(target,'speed');target.move=Math.max(0,target.maxMove-spentMove);}if(['stun','freeze','goldBind','fear'].includes(e.type)){target.action=false;target.bonus=false;}if(['paralysis','electricShock'].includes(e.type))target.bonus=false;
 return true;
}
function tickEffect(unit,e,ctx){if(e.healthRatio||e.type==='divineDot'){const amount=e.healthRatio?unit.maxhp*e.healthRatio*(e.type==='mutantPoison'?e.stacks:1)+(e.levelDamage?(unit.level||1):0):e.dotAmount;const source=actors(ctx).find(a=>a.id===e.sourceId)||e.sourceOffense||{strength:1,innerPower:1},part={[e.damageType]:amount*(1-(source.statuses?.weakness?.power||0))*(companionGear()?.afflictedMultiplier(source,unit)??1)},total=R.finalDamageRange({min:part,max:part},source,unit).min;damage(unit,total,{type:e.damageType,source,effect:e.type},ctx);log(ctx,`${unit.name} chịu ${total} sát thương ${e.name} ở đầu lượt.`);}}
function restoreEnergy(unit,amount,ctx){root.RemnantCaster?.syncEnergy(unit);const before=unit.mana;unit.mana=R.round2(Math.min(unit.maxMana,unit.mana+amount));const gained=R.round2(unit.mana-before);if(gained>0)emit(ctx,'energy',{target:unit,gained});return gained;}
function startTurn(actor,ctx){root.RemnantMind?.sync(ctx);syncCompanionPassives(ctx);
 for(const e of Object.values(actor.statuses))if(e.tickOn==='targetStart'&&actor.hp>0)tickEffect(actor,e,ctx);
 R.beginSourceTurn(actor,actors(ctx),{tick(unit,key,e){if(key==='regen'){const amount=R.rollInt(e.healing.min,e.healing.max,rand(ctx));heal(unit,amount,ctx,{source:actor,kind:'regen'});}}});
 root.RemnantMartial?.beginTurn(actor,ctx);companionGear()?.beginTurn(actor,ctx);actor.manaRegen=R.energyRegen(actor);actor.lastEnergyRegen=restoreEnergy(actor,actor.manaRegen,ctx);
 actor.controlSpentMove=0;actor.turnMoveBonus=0;const move=R.effectiveStat(actor,'speed');
 actor.maxMove=move;actor.move=move;if(actor.statuses.stun||actor.statuses.freeze||actor.statuses.goldBind||actor.statuses.fear)actor.controlAction=true;else delete actor.controlAction;if(actor.statuses.stun||actor.statuses.freeze||actor.statuses.goldBind||actor.statuses.fear||actor.statuses.paralysis||actor.statuses.electricShock)actor.controlBonus=true;else delete actor.controlBonus;actor.action=!(actor.statuses.stun||actor.statuses.freeze||actor.statuses.goldBind||actor.statuses.fear);actor.bonus=actor.action&&!actor.statuses.paralysis&&!actor.statuses.electricShock;
}
function endTurn(actor,ctx){R.endSourceTurn(actor,actors(ctx),{expire(unit,key,e){root.RemnantMartial?.expire(unit,key,e,ctx);if(key==='shield')unit.shield=Object.entries(unit.buffs).reduce((sum,[name,layer])=>sum+(name.startsWith('shield:')?layer.amount:0),0);
 else if(key.startsWith('shield:'))unit.shield=Math.max(0,unit.shield-e.amount);if(key==='endurance')unit.passiveCooldowns.endurance=R.createCooldown(unit.turnCount,2);emit(ctx,'expire',{target:unit,type:key,effect:e});}});root.RemnantMind?.sync(ctx);syncCompanionPassives(ctx);}
function addMirage(actor){const e=actor.buffs.mirage;if(e)e.stacks=Math.min(e.maxStacks||4,e.stacks+1);}
function afterReceived(source,target,actualByType,ctx,reaction){
 if(target.passives.endurance&&target.hp>0&&R.cooldownRemaining(target.passiveCooldowns.endurance,target.turnCount)===0){if(target.buffs.endurance){target.buffs.endurance.stacks=Math.min(target.buffs.endurance.maxStacks||4,target.buffs.endurance.stacks+1);emit(ctx,'effect',{source:target,target,effect:target.buffs.endurance});}else applyEffect(target,target,{type:'endurance',turns:2,power:target.passives.endurance,stacks:1,maxStacks:target.passives.enduranceMaxStacks||4},ctx);}
 if(reaction)return;
 if(source.hp>0&&target.buffs.iceArmor){const part={magic:R.effectiveStat(target,'innerPower')*target.buffs.iceArmor.scale},n=R.finalDamageRange({min:part,max:part},target,source).min;damage(source,n,{source:target,type:'magic',effect:'iceArmor'},ctx);}
 const actual=Object.values(actualByType).reduce((a,b)=>a+b,0);
 const armor=target.buffs.thunderArmor;if(source.hp>0&&armor&&rand(ctx)()*100<armor.chance){const part={magic:actual*armor.ratio+R.effectiveStat(target,'innerPower')*armor.scale},n=R.finalDamageRange({min:part,max:part},target,source).min;damage(source,n,{source:target,type:'magic',effect:'thunderArmor'},ctx);if(source.hp>0)applyEffect(target,source,{type:'knockback',distance:armor.distance},ctx,{roll:false});}
 const curse=source.statuses.sativaCurse;if(source.hp>0&&curse?.sourceId===target.id){const part={magic:(actual*curse.ratio+source.maxhp*curse.retaliationHealth+R.effectiveStat(target,'innerPower')*curse.retaliationPower)*(companionGear()?.afflictedMultiplier(target,source)??1)},n=R.finalDamageRange({min:part,max:part},target,source).min;damage(source,n,{source:target,type:'magic',effect:'sativaCurse'},ctx);}
 for(const item of target.equipmentItems)if(source.hp>0&&actual>0&&item.special?.effect==='reflect'&&rand(ctx)()*100<item.special.chance){for(const [type,value] of Object.entries(actualByType))if(value>0){const part={[type]:value*.15},n=R.finalDamageRange({min:part,max:part},target,source).min;damage(source,n,{source:target,type,effect:'reflect'},ctx);}}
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
function gearHit(source,target,ctx){
 for(const item of source.equipmentItems){const s=item.special;if(!s||s.effect==='reflect'||rand(ctx)()*100>=s.chance)continue;if(s.effect==='energyRestore'){restoreEnergy(source,(source.maxMana-source.mana)*.1,ctx);}else if(target.hp>0)applyEffect(source,target,{...P.CORE_EFFECTS[s.effect],type:s.effect},ctx,{roll:false});}
}
function onDodge(source,target,ctx,reaction=false){root.RemnantMartial?.reactionDodge(source,target,ctx,reaction);root.RemnantMind?.dodge(target,ctx);companionGear()?.dodged(target,ctx);const mark=target.buffs.challenge;if(mark?.targetId===source.id)applyEffect(target,target,{type:'elation',turns:2,critBonus:mark.critBonus},ctx);if(target.passives.hookOpportunity&&target.passiveCooldowns.hookOpportunityTurn!==target.turnCount){target.passiveCooldowns.hookOpportunityTurn=target.turnCount;const cd=target.cooldowns['bruno-hook'];if(cd)cd.readyTurn=Math.max(target.turnCount,cd.readyTurn-1);}}
function attackEffects(source,target,skill,ctx,hit){for(const effect of [skill.status,skill.trapStatus,...(skill.statuses||[])])if(effect&&(hit||!R.effectRequiresHit(effect)))applyEffect(source,target,effect,ctx);}
function rollAttackDamage(range,type,source,target,ignore,crit,protection,ctx){
 if(type==='magic'){
  const rolled=R.rollInt(range.min.magic,range.max.magic,rand(ctx)),raw=range.min.magic===range.max.magic?range.min.magic:Math.max(range.min.magic>0?1:0,rolled),part={magic:raw};
  return R.finalDamageRange({min:part,max:part},source,target,ignore,crit,protection).min;
 }
 const resolved=R.finalDamageRange(range,source,target,ignore,crit,protection);return R.rollInt(resolved.min,resolved.max,rand(ctx));
}
function attack(source,target,skill,ctx,{reaction=false,deferLifesteal=false,deferReactions=false,castState={}}={}){
 if(root.RemnantMind?.protectedTarget(source,target))return {hit:false,damage:0,hpDamage:0,target,blocked:true};skill=root.RemnantMind?.prepare(source,target,skill)||skill;const single=!R.isArea(skill)&&skill.kind!=='trap';if((skill.id==='attack'||skill.comboAttack)&&source.statuses.disarm)return {hit:false,damage:0,hpDamage:0,target,blocked:true};if(source.hp<=0||target?.hp<=0)return {hit:false,damage:0,hpDamage:0};
 skill=root.RemnantPsychic?.release(source,skill,[target],ctx)||skill;if(skill.psychicInvalid)return {hit:false,damage:0,hpDamage:0,target,blocked:true};skill=root.RemnantMartial?.release(source,skill)||skill;skill=releaseAttack(source,R.damageSkillForTarget(skill,target),ctx);if(skill.executionCharge)skill={...skill,executionEligible:target.hp<target.maxhp*skill.executionCharge.threshold};const elation=single?source.buffs.elation:null;if(single&&elation)delete source.buffs.elation;const blessing=source.buffs.warriorBlessing,blessingDamage=blessing?Math.max(blessing.minimum,(target.maxhp-target.hp)*blessing.missingRatio):0;
 if(skill.guaranteedStatusBelow&&target.hp<target.maxhp*skill.guaranteedStatusBelow)skill={...skill,status:{...skill.status,chance:100}};const stalk=source.buffs.stalk;if(stalk)delete source.buffs.stalk;
 const half=n=>skill.madnessAttack&&n>0?Math.max(1,Math.floor(n*.5)):n;
 if(castState.soundColorEarned)skill={...skill,skipSoundColor:true};
 const initialIgnore=R.armorIgnore(source,skill),next=single?source.buffs.nextStrike:null,mult=R.attackMultiplier(source,skill,target);if(single&&next)delete source.buffs.nextStrike;if(single&&source.buffs.nextPierce)delete source.buffs.nextPierce;
 if(!skill.guaranteedHit&&rand(ctx)()>=R.hitChance(source,target)){addMirage(target);onDodge(source,target,ctx,reaction);root.RemnantMartial?.releaseEdict(source,target);emit(ctx,'miss',{target});log(ctx,`${target.name} né được ${skill.name||'đòn đánh'}.`);attackEffects(source,target,skill,ctx,false);return {hit:false,damage:0,hpDamage:0,target};}
 skill=root.RemnantNPCSkills?.prepareAttack(source,target,skill,ctx)||skill;skill=root.RemnantMartial?.hitPrep(source,target,skill,ctx)||skill;const ignore=Math.min(1,initialIgnore+(skill.npcPierceBonus||0)+(skill.procStatus?skill.ignoreArmor||0:0));const imprint=!!(source.passives.waterImprint||skill.waterImprint)&&(single||skill.waterMarkHits),consumedMark=skill.waterMarkBonus&&(castState.waterMarks||0)<(skill.waterMarkCap??Infinity)&&target.statuses.waterMark?.sourceId===source.id?target.statuses.waterMark:null;if(consumedMark)delete target.statuses.waterMark;
 const companionHit=root.RemnantCompanions?.hitState(source,target,skill);
 const strike={},deal=(n,meta)=>damage(target,n,{source,strike,...meta},ctx);
 const protection=attackProtection(target);root.RemnantPsychic?.guard(target,ctx);if(target.buffs.hide?.guardAvailable!==false&&target.buffs.hide){target.buffs.hide.guardAvailable=false;emit(ctx,'effect',{source:target,target,effect:target.buffs.hide});}
 const critical=!!root.RemnantMartial?.critical(source,target,skill)||(single&&rand(ctx)()*100<R.effectiveStat(source,'critChance')+(elation?.critBonus||0));root.RemnantMartial?.releaseEdict(source,target);
 const foodBonus=R.foodAttackBonus(source,target,skill),range=R.damageRange(skill,source,target);for(const edge of ['min','max'])for(const type of Object.keys(R.DAMAGE_TYPES))range[edge][type]*=mult;
 const type=R.damageTypeOf(skill),crit=critical?R.effectiveStat(source,'critDamage')/100:1,n=half(rollAttackDamage(range,type,source,target,ignore,crit,protection,ctx)),actualByType={physical:0,magic:0,true:0};
 let total=n,actual=deal(n,{type,critical});actualByType[type]+=actual;
 for(const [bonusType,raw]of Object.entries(foodBonus))if(raw>0&&target.hp>0){const part={[bonusType]:raw*mult},m=half(R.finalDamageRange({min:part,max:part},source,target,0,crit,protection).min),a=deal(m,{type:bonusType,critical,effect:'foodAttack'});total+=m;actual+=a;actualByType[bonusType]+=a;}
 if(skill.secondary&&target.hp>0){const p={min:{[skill.secondary.type]:R.coefficient(skill.secondary.min,source)*mult},max:{[skill.secondary.type]:R.coefficient(skill.secondary.max,source)*mult}},m=half(rollAttackDamage(p,skill.secondary.type,source,target,0,crit,protection,ctx)),a=deal(m,{type:skill.secondary.type,critical});total+=m;actual+=a;actualByType[skill.secondary.type]+=a;}
 if(consumedMark){
  castState.waterMarks=(castState.waterMarks||0)+1;
  root.RemnantCompanions?.markShield(source,skill,ctx);
  if(target.hp>0){const range=waterMarkDamageRange(source,skill,mult),m=half(range.min.magic===range.max.magic?R.finalDamageRange(range,source,target,0,1,protection).min:rollAttackDamage(range,'magic',source,target,0,1,protection,ctx)),a=deal(m,{type:'magic',effect:'waterMark'});total+=m;actual+=a;actualByType.magic+=a;}
  if(source.passives.waterHarmony&&!castState.waterHarmony){castState.waterHarmony=true;const prev=source.buffs.waterHarmony;applyEffect(source,source,{type:'waterHarmony',turns:2,...source.passives.waterHarmony,stacks:Math.min(2,(prev?.stacks||0)+1)},ctx);}
  if(skill.waterMarkStun&&target.hp>0)applyEffect(source,target,{type:'stun',turns:1,chance:skill.waterMarkStun,requiresHit:true},ctx);
  const force=source.buffs.tidalForce;if(force?.turns>0){force.turns+=2;emit(ctx,'effect',{source,target:source,effect:force});}
  const remark=companionGear()?.flags(source)?.remark;
  if(remark&&target.hp>0&&rand(ctx)()*100<remark)applyEffect(source,target,{type:'waterMark',turns:2},ctx,{roll:false});
 }else if(imprint&&target.hp>0)applyEffect(source,target,{type:'waterMark',turns:2},ctx,{roll:false});
 if(stalk&&target.hp>0){const part={magic:target.maxhp*stalk.healthRatio*mult},m=half(R.finalDamageRange({min:part,max:part},source,target,0,crit,protection).min),a=deal(m,{type:'magic',critical,effect:'stalk'});total+=m;actual+=a;actualByType.magic+=a;}
 if(actual>0&&skill.executeThreshold&&target.hp>0&&target.hp<source.maxhp*skill.executeThreshold&&!['boss','miniboss'].includes(target.rank)){const m=half(target.hp),a=deal(m,{type:'true'});total+=m;actual+=a;actualByType.true+=a;log(ctx,`${source.name} kết liễu ${target.name}.`);}
 if(target.hp>0&&source.passives.trueOnHit&&(!source.passives.trueOnHitSingle||single)){const part={true:R.effectiveStat(source,'strength')*source.passives.trueOnHit*mult},m=half(R.finalDamageRange({min:part,max:part},source,target,0,1,protection).min),a=deal(m,{type:'true',effect:'trueOnHit'});total+=m;actual+=a;actualByType.true+=a;}
 if(target.hp>0&&single&&source.buffs.divineBlessing){const part={magic:source.buffs.divineBlessing.amount*mult},m=half(R.finalDamageRange({min:part,max:part},source,target,0,1,protection).min),a=deal(m,{type:'magic'});total+=m;actual+=a;actualByType.magic+=a;}
 if(blessing&&target.hp>0){const part={magic:blessingDamage*mult},m=half(R.finalDamageRange({min:part,max:part},source,target,0,1,protection).min),a=deal(m,{type:'magic',effect:'warriorBlessing'});total+=m;actual+=a;actualByType.magic+=a;}
 const electricDamage=root.RemnantCompanions?.electricChargeDamage(source,target)||0;
 if(electricDamage&&target.hp>0){
  const part={magic:electricDamage*mult},m=half(R.finalDamageRange({min:part,max:part},source,target,0,1,protection).min),a=deal(m,{type:'magic',effect:'electricCharge'});
  total+=m;actual+=a;actualByType.magic+=a;
 }
 const proc=companionGear()?.spellProc(source,target,skill,rand(ctx));
 if(proc){const part={magic:proc},amount=half(R.finalDamageRange({min:part,max:part},source,target,0,1,protection).min),done=deal(amount,{type:'magic',effect:'stormGloves'});total+=amount;actual+=done;actualByType.magic+=done;}
 if(total>0)companionGear()?.attackHit(source,castState,ctx);
 if(skill.appliesShotMark&&target.hp>0){const prev=target.statuses.shotMark,sources={...(prev?.sources||{})};sources[source.id]=Math.min(5,(sources[source.id]||0)+1);applyEffect(source,target,{type:'shotMark',turns:1,sources,stacks:Math.max(...Object.values(sources)),maxStacks:5,permanent:true},ctx,{roll:false});}
 const martialExtra=root.RemnantMartial?.extraDamage(source,target,skill,ctx)||0;total+=martialExtra;actual+=martialExtra;actualByType.true+=martialExtra;root.RemnantMartial?.onHit(source,target,skill,ctx);root.RemnantMind?.onHit(source,target,skill,ctx,castState);if(companionHit)root.RemnantCompanions.onHit(source,target,skill,companionHit,ctx);root.RemnantPsychic?.onHit(source,target,skill,ctx);addMirage(source);attackEffects(source,target,skill,ctx,true);if(R.damageTypeOf(skill))root.RemnantCompanions?.basicPassiveHit(source,target,ctx,castState,rand(ctx));if(source.hp>0)for(const buff of skill.onHitBuffs||[])applyEffect(source,source,buff,ctx);
 if(source.buffs.enchant&&target.hp>0)applyEffect(source,target,{type:'weakness',turns:source.buffs.enchant.debuffTurns||2,chance:source.buffs.enchant.procChance||45,power:.15},ctx);
 if(skill.grapple&&target.hp>0)applyEffect(source,target,{type:'pull',fixedDistance:1,meleeRange:.78},ctx,{roll:false});if(skill.hookCombo&&target.lastBrunoPull?.sourceId===source.id&&target.lastBrunoPull.turn===source.turnCount)source.move=Math.min(source.maxMove,source.move+skill.hookCombo.restoreMove);root.RemnantNPCSkills?.onHit(source,target,skill,ctx);gearHit(source,target,ctx);root.RemnantCompanions?.lifelineAfterHit(target,ctx);if(!deferLifesteal){const results=[{hit:true,hpDamage:actual,target}];omniVamp(source,results,ctx,{single});skillDrain(source,skill,results,ctx);}if(!deferReactions)afterReceived(source,target,actualByType,ctx,reaction);
 if(skill.resetCooldownOnKill&&target.hp===0)delete source.cooldowns[skill.id];
 return {hit:true,damage:total,hpDamage:actual,critical,target,actualByType};
}
function cleanse(target,count,ctx,allTypes=false){const allowed=new Set(['poison','bleed','burn','slow','root','silence','disease']),candidates=Object.entries(target.statuses).filter(([key,e])=>allTypes?(E.DEFINITIONS[key]?.polarity||e.polarity)==='negative':allowed.has(key)).sort((a,b)=>(a[1].appliedOrder||0)-(b[1].appliedOrder||0)),removed=candidates.slice(0,count);const spent=target.maxMove>0?Math.max(0,target.maxMove-target.move):(target.controlSpentMove||0);
 for(const [type,effect]of removed){delete target.statuses[type];emit(ctx,'cleanse',{target,type,effect});}
 if(removed.some(([type])=>['root','slow','entangle','stun','freeze','goldBind','fear','chokingSmoke'].includes(type))){target.maxMove=R.effectiveStat(target,'speed');target.move=Math.max(0,target.maxMove-spent);if(!target.statuses.root&&!target.statuses.entangle&&!target.statuses.stun&&!target.statuses.freeze&&!target.statuses.goldBind&&!target.statuses.fear)delete target.controlSpentMove;}
 if(removed.some(([type])=>['stun','freeze','goldBind','fear'].includes(type))&&!target.statuses.stun&&!target.statuses.freeze&&!target.statuses.goldBind&&!target.statuses.fear&&target.controlAction!==undefined){target.action=target.controlAction;delete target.controlAction;}if(removed.some(([type])=>['stun','freeze','goldBind','fear','paralysis','electricShock'].includes(type))&&!target.statuses.stun&&!target.statuses.freeze&&!target.statuses.goldBind&&!target.statuses.fear&&!target.statuses.paralysis&&!target.statuses.electricShock&&target.controlBonus!==undefined){target.bonus=target.controlBonus;delete target.controlBonus;}syncCompanionPassives(ctx);root.RemnantCaster?.syncEnergy(target);
}
function utility(source,skill,target,ctx){if(root.RemnantNPCSkills?.utility(source,skill,target,ctx))return true;if(root.RemnantMind?.utility(source,skill,ctx)===false||root.RemnantCompanions?.utility(source,skill,target,ctx)===false)return false;if(root.RemnantPsychic?.utility(source,skill,ctx)===false)return false;if(skill.tidalStep)applyEffect(source,source,{type:'tidalForce',turns:1,...skill.tidalStep},ctx);if(skill.revive){if(!R.targetAllowed(skill,source,target,Math.hypot(source.x-target.x,source.y-target.y)))return false;if(target.hp<=0){const point=revivePoint(source,target,ctx);if(!point)return false;Object.assign(target,point);target.hp=Math.max(1,Math.floor(target.maxhp*skill.revive+1e-9));emit(ctx,'revive',{source,target,amount:target.hp});return true;}applyEffect(source,target,{type:'lifeFlow',turns:skill.buffTurns,amount:skill.lifeFlow},ctx);return true;}if(skill.cleanse)cleanse(target,skill.cleanse,ctx,skill.cleanseAllTypes);if(skill.missingHeal)heal(target,R.missingHealAmount(skill,source,target),ctx,{source,kind:'heal'});else if(skill.healing){const r=R.healingRange(skill,source,target);heal(target,R.rollInt(r.min,r.max,rand(ctx)),ctx,{source,kind:'heal'});}else if(skill.healHP||skill.healFlat){const r=R.healingRange(skill,source);heal(target,R.rollInt(r.min,r.max,rand(ctx)),ctx,{source,kind:'heal'});}
 if(skill.manaRestore){const {min,max}=skill.manaRestore,scale=Number.isInteger(min)&&Number.isInteger(max)?1:100;restoreEnergy(source,R.rollInt(Math.round(min*scale),Math.round(max*scale),rand(ctx))/scale,ctx);}
 if(skill.regen)applyEffect(source,target,{type:'regen',turns:skill.regen.turns,healing:R.healingRange(skill.regen,source)},ctx);
 if(skill.shieldFlat||skill.shieldHealth||skill.shieldInnerPower)shield(source,target,R.shieldAmount(skill,source),skill.shieldTurns,ctx);
 for(const buff of skill.buffs||[])applyEffect(source,target,buff,ctx);if(skill.foodHealing){const h=skill.foodHealing;heal(target,h.maxRatio?target.maxhp*h.maxRatio:R.rollInt(h.min,h.max,rand(ctx)),ctx,{source,kind:'food'});}if(skill.foodMana){const h=skill.foodMana;restoreEnergy(target,h.missingRatio?Math.max(0,target.maxMana-target.mana)*h.missingRatio:R.rollInt(h.min,h.max,rand(ctx)),ctx);}
 if(skill.extraMove){const before=R.effectiveStat(source,'speed');source.turnMoveBonus=(source.turnMoveBonus||0)+skill.extraMove;source.maxMove=R.effectiveStat(source,'speed');source.move+=source.maxMove-before;}
 if(skill.manaGainRatio)restoreEnergy(source,R.effectiveStat(source,'energy')*skill.manaGainRatio,ctx);root.RemnantMartial?.utility(source,skill,target,ctx);
}
function areaHealingAmount(skill,target,source=target){if(skill.areaHealing?.healing){const r=R.healingRange(skill.areaHealing,source);return {min:r.min,max:r.max};}return Math.max(0,Math.floor((skill.areaHealing?.base||0)+Math.max(0,target.maxhp-target.hp)*(skill.areaHealing?.missingRatio||0)+1e-9));}
function areaHealingTargets(source,skill,point,ctx){const eligible=actors(ctx).filter(a=>a.team===source.team&&a.hp>0),targets=R.affected(skill,source,point,eligible);if(skill.areaHealing?.alwaysSelf&&source.hp>0&&!targets.includes(source))targets.push(source);return targets;}
function knockbackPath(origin,target,distance,{actors:all=[],terrainFree=()=>true,gap=.78}={}){const from={x:target.x,y:target.y},d=Math.hypot(target.x-origin.x,target.y-origin.y);let point=from,blocker=null;if(d<1e-6)return {from,point,blocker};const dx=(target.x-origin.x)/d,dy=(target.y-origin.y)/d;for(let n=0;n<distance-1e-9;){n=Math.min(distance,n+.1);const p={x:from.x+dx*n,y:from.y+dy*n};if(!terrainFree(p)||root.RemnantMind&&!root.RemnantMind.segmentAllowed(target,point,p,{actors:all}))break;blocker=all.find(a=>a!==target&&a.hp>0&&Math.hypot(a.x-p.x,a.y-p.y)<gap)||null;if(blocker)break;point=p;}return {from,point,blocker};}
function pullPath(origin,target,meleeRange=1.5,options={}){const d=Math.hypot(target.x-origin.x,target.y-origin.y);return knockbackPath({x:2*target.x-origin.x,y:2*target.y-origin.y},target,Math.max(0,d-meleeRange),options);}
function knockbackCollision(source,target,blocker,spec,ctx){if(!spec||!source||target.hp<=0||!blocker||blocker.hp<=0||blocker.team!==target.team||blocker.team===source.team)return false;const part={magic:R.effectiveStat(source,'innerPower')*spec.innerScale};for(const unit of [target,blocker]){applyEffect(source,unit,{type:'stun',turns:spec.stunTurns,chance:100},ctx,{roll:false});const n=R.finalDamageRange({min:part,max:part},source,unit).min;damage(unit,n,{source,type:'magic',effect:'stormCollision'},ctx);}emit(ctx,'collision',{source,target,blocker});return true;}
function volleyTargets(skill,targets){const unique=[...new Set(targets.filter(t=>t&&t.hp>0))].slice(0,skill.strikes?1:skill.maxTargets||targets.length);return (skill.projectiles||skill.strikes)&&unique.length?Array.from({length:skill.projectiles||skill.strikes},(_,i)=>unique[i%unique.length]):unique;}
function resolveCast(source,skill,targets,ctx,recipient=source){skill=root.RemnantPsychic?.release(source,skill,targets,ctx)||skill;if(skill.psychicInvalid)return {results:[],hits:0,damage:0,hpDamage:0,criticals:0};if(R.damageTypeOf(skill)){skill=root.RemnantMartial?.release(source,skill)||skill;skill=releaseAttack(source,skill,ctx);}if(skill.rangerTwin||skill.shardWaves)return root.RemnantCaster.resolveSequence(source,skill,targets,ctx);if(skill.returningBlade)return resolveReturningBlade(source,skill,targets,ctx);skill={...skill,castTargetCount:new Set(targets.filter(t=>t&&t.hp>0)).size};if(skill.projectiles||skill.strikes)targets=volleyTargets(skill,targets);const results=[],castState={},deferLifesteal=targets.length>1;if(R.damageTypeOf(skill)){for(const target of targets){
  if(source.hp<=0)break;
  const seal=skill.bloodSeal;
  const strike=seal&&results[0]?.hit&&target.hp<target.maxhp*seal.threshold?{...skill,strikePower:seal.bonus}:skill;
  results.push(attack(source,target,strike,ctx,{deferLifesteal,deferReactions:deferLifesteal,castState}));
 }}else if(skill.aura){for(const target of targets){if(source.hp<=0)break;if(target.hp<=0)continue;if(!R.effectRequiresHit(skill.aura)||rand(ctx)()<R.hitChance(source,target))applyEffect(source,target,skill.aura,ctx);else{addMirage(target);onDodge(source,target,ctx,false);root.RemnantMartial?.releaseEdict(source,target);emit(ctx,'miss',{target});log(ctx,`${target.name} né được ${skill.name}.`);}}}
 if(source.hp>0){if(skill.fullHitEnergy&&results.length===skill.strikes&&results.every(r=>r.hit)&&new Set(results.map(r=>r.target)).size===1)restoreEnergy(source,source.maxMana*skill.fullHitEnergy,ctx);if(skill.areaHealing)for(const ally of areaHealingTargets(source,skill,ctx.castPoint||recipient,ctx)){const amount=areaHealingAmount(skill,ally,source);heal(ally,typeof amount==='number'?amount:R.rollInt(amount.min,amount.max,rand(ctx)),ctx,{source,kind:skill.ownerId==='carlia'?'concerto':'healingRain'});}if(deferLifesteal)omniVamp(source,results,ctx,{single:!!skill.projectiles&&new Set(targets).size===1});if(skill.challenge&&targets[0]?.hp>0)applyEffect(source,source,{type:'challenge',...skill.challenge,targetId:targets[0].id,targetName:targets[0].name},ctx);utility(source,skill,recipient,ctx);if(skill.areaShield&&(!skill.areaShield.requiresHit||results.some(r=>r.hit))){const d=skill.areaShield,amount=R.shieldAmount({shieldFlat:d.flat,shieldInnerPower:d.innerPower},source);for(const ally of areaHealingTargets(source,skill,ctx.castPoint||recipient,ctx))shield(source,ally,amount,d.turns,ctx);}if(deferLifesteal)skillDrain(source,skill,results,ctx);if(skill.shieldPerHit){const hits=Math.min(skill.shieldHitCap||Infinity,results.filter(r=>r.hit).length);if(hits)shield(source,source,source.maxhp*skill.shieldPerHit*hits,2,ctx);}}
 root.RemnantMartial?.afterCast(source,skill,results,ctx);
 // Resolve multi-target healing from the complete hit set before retaliation, just as for a single hit.
 if(deferLifesteal)for(const result of results)if(result.hit)afterReceived(source,result.target,result.actualByType,ctx,false);
 if(skill.houndOrder&&results[0]?.hit)root.RemnantCompanions?.houndFollowUp(source,skill,results[0].target,ctx);
 return {results,hits:results.filter(r=>r.hit).length,damage:results.reduce((n,r)=>n+r.damage,0),hpDamage:results.reduce((n,r)=>n+r.hpDamage,0),criticals:results.filter(r=>r.critical).length};
}
function waterMarkDamage(source,skill,edge='min'){const bonus=skill.waterMarkBonus;return R.coefficient(bonus?.[edge]??bonus,source)*(1+(companionGear()?.flags(source)?.markPower||0));}
function waterMarkDamageRange(source,skill,mult){return {min:{magic:waterMarkDamage(source,skill)*mult},max:{magic:waterMarkDamage(source,skill,'max')*mult}};}
function revivePoint(source,target,ctx={}){if(!target||target.hp>0||target.summonerId||target.team!==source.team||source.hp<=0||target===source)return null;const free=p=>(ctx.terrainFree?.(p)!==false)&&!actors(ctx).some(a=>a!==target&&a.hp>0&&Math.hypot(a.x-p.x,a.y-p.y)<.78);const origin={x:target.x,y:target.y};if(free(origin))return origin;for(let r=.1;r<=4;r+=.1){const count=Math.max(16,Math.ceil(2*Math.PI*r/.1));for(let i=0;i<count;i++){const p={x:origin.x+r*Math.cos(i*Math.PI*2/count),y:origin.y+r*Math.sin(i*Math.PI*2/count)};if(free(p))return p;}}return null;}
function bladeTargets(source,skill,point,targets,ctx={}){const dx=point.x-source.x,dy=point.y-source.y,d=Math.hypot(dx,dy);if(d<1e-6)return [];let range=skill.range;for(let n=.025;n<=range;n+=.025)if(ctx.terrainFree?.({x:source.x+dx/d*n,y:source.y+dy/d*n})===false){range=Math.max(0,n-.025);break;}return R.affected({...skill,range},source,point,targets.filter(t=>t.hp>0));}
function bladePass(skill,element){return {...skill,returningBlade:false,element};}
// Share one hit ledger across both animated passes, so lifesteal and Harmony apply once per cast.
function returningBladeCast(source,skill,targets,ctx){
 const point=ctx.castPoint||targets[0],eligible=point?bladeTargets(source,skill,point,targets,ctx):[],results=[],castState={};let next=0,finished=null;
 return {
  strike(){if(finished||next>=2)return;const pass=bladePass(skill,next++===0?'water':'wind');for(const target of eligible){if(source.hp<=0)break;results.push(attack(source,target,pass,ctx,{deferLifesteal:true,deferReactions:true,castState}));}},
  finish(){if(finished)return finished;if(source.hp>0){omniVamp(source,results,ctx);skillDrain(source,skill,results,ctx);}for(const result of results)if(result.hit)afterReceived(source,result.target,result.actualByType,ctx,false);
   finished={results,hits:results.filter(r=>r.hit).length,damage:results.reduce((n,r)=>n+(r.damage||0),0),hpDamage:results.reduce((n,r)=>n+(r.hpDamage||0),0),criticals:results.filter(r=>r.critical).length};return finished;}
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
function previewAttack(source,target,skill,ctx={}){skill=root.RemnantNPCSkills?.prepareAttack(source,target,skill,ctx,{preview:true})||skill;if(skill.shardWaves){const one=previewAttack(source,target,{...skill,shardWaves:0},ctx);return {min:one.min*skill.shardWaves,max:one.max*skill.shardWaves};}if(root.RemnantMind?.protectedTarget(source,target))return {min:0,max:0};skill=root.RemnantMind?.prepare(source,target,skill)||skill;skill=root.RemnantPsychic?.previewSkill(source,target,skill,ctx)||skill;if(skill.returningBlade){const out=previewAttack(source,target,bladePass(skill,'water'),ctx),statuses={...target.statuses};if(statuses.waterMark?.sourceId===source.id)delete statuses.waterMark;else statuses.waterMark={sourceId:source.id};const back=previewAttack({...source,buffs:{...source.buffs,stalk:null}},{...target,statuses},bladePass(skill,'wind'),ctx);return {min:out.min+back.min,max:out.max+back.max};}skill=R.damageSkillForTarget(skill,target);const range=R.projectedDamageRange(skill,source,target),primary=R.finalDamageRange(range,source,target,R.armorIgnore(source,skill),1,attackProtection(target)),mult=R.attackMultiplier(source,skill,target);const result={...primary};for(const [type,raw]of Object.entries(R.foodAttackBonus(source,target,skill)))if(raw>0){const part={[type]:raw*mult},n=R.finalDamageRange({min:part,max:part},source,target,0,1,attackProtection(target)).min;result.min+=n;result.max+=n;}
 if(skill.secondary){const r={min:{[skill.secondary.type]:R.coefficient(skill.secondary.min,source)*mult},max:{[skill.secondary.type]:R.coefficient(skill.secondary.max,source)*mult}},extra=R.finalDamageRange(r,source,target,0,1,attackProtection(target));result.min+=extra.min;result.max+=extra.max;}
 const single=!R.isArea(skill)&&skill.kind!=='trap';for(const [type,raw] of [['true',!source.passives?.trueOnHitSingle||single?R.effectiveStat(source,'strength')*(source.passives?.trueOnHit||source.passiveFlags?.trueOnHit||0):0],['magic',single?source.buffs?.divineBlessing?.amount||0:0]])if(raw){const p={[type]:raw*mult},amount=R.finalDamageRange({min:p,max:p},source,target,0,1,attackProtection(target)).min;result.min+=amount;result.max+=amount;}
 if(source.buffs?.warriorBlessing){const b=source.buffs.warriorBlessing,p={magic:Math.max(b.minimum,(target.maxhp-target.hp)*b.missingRatio)*mult},n=R.finalDamageRange({min:p,max:p},source,target,0,1,attackProtection(target)).min;result.min+=n;result.max+=n;}
 if(source.buffs?.stalk){const p={magic:target.maxhp*source.buffs.stalk.healthRatio*mult},n=R.finalDamageRange({min:p,max:p},source,target,0,1,attackProtection(target)).min;result.min+=n;result.max+=n;}
 if(skill.waterMarkBonus&&target.statuses?.waterMark?.sourceId===source.id){const mark=R.finalDamageRange(waterMarkDamageRange(source,skill,mult),source,target,0,1,attackProtection(target));result.min+=mark.min;result.max+=mark.max;}
 const electricDamage=root.RemnantCompanions?.electricChargeDamage(source,target)||0;
 if(electricDamage){const p={magic:electricDamage*mult},n=R.finalDamageRange({min:p,max:p},source,target,0,1,attackProtection(target)).min;result.min+=n;result.max+=n;}
 return result;
}
function grapplePlan(source,point,{actors:all=[],terrainFree=()=>true,free=()=>true}={}){const distance=Math.hypot(point.x-source.x,point.y-source.y);if(distance>2.5+1e-9||distance<.05)return {valid:false,error:'Chọn điểm trong tầm 2.5 m.'};let landing={x:source.x,y:source.y};for(let d=.025;d<=distance+.025;d+=.025){const t=Math.min(d,distance)/distance,p={x:source.x+(point.x-source.x)*t,y:source.y+(point.y-source.y)*t};if(!terrainFree(p))return {valid:Math.hypot(landing.x-source.x,landing.y-source.y)>.05,point:landing};const hit=all.find(a=>a!==source&&a.hp>0&&Math.hypot(a.x-p.x,a.y-p.y)<.4);if(hit){if(hit.team===source.team)return {valid:false,error:'Đồng minh chặn đường dây móc.'};if(Math.hypot(hit.x-source.x,hit.y-source.y)>2.5+1e-9)return {valid:false,error:'Địch ngoài tầm 2.5 m.'};return {valid:true,point:{x:hit.x,y:hit.y},target:hit};}if(free(p))landing=p;}return {valid:Math.hypot(landing.x-source.x,landing.y-source.y)>.05,point:landing};}
function flankLanding(source,target,{free=()=>true,terrainFree=()=>true,actors:all=[]}={}){const d=Math.hypot(target.x-source.x,target.y-source.y);if(d<.01)return null;const point={x:target.x+(target.x-source.x)/d*.85,y:target.y+(target.y-source.y)/d*.85},travel=Math.hypot(point.x-source.x,point.y-source.y);if(travel>2.5||!free(point))return null;for(let t=0;t<=1;t+=.025){const p={x:source.x+(point.x-source.x)*t,y:source.y+(point.y-source.y)*t};if(!terrainFree(p)||all.some(a=>a!==source&&a!==target&&a.hp>0&&Math.hypot(a.x-p.x,a.y-p.y)<.78))return null;}return point;}
function skillCost(actor,skill){const active=skill.activation==='active'&&!['attack','move'].includes(skill.id),cost=(skill.cost||0)+(actor.buffs.arcaneMastery&&active?actor.buffs.arcaneMastery.extraCost||1:0);return R.round2(cost*(active?1+(actor.statuses.parasite?.power||0):1));}
root.RemnantCombat={afterReceived,omniVamp,cleanse,restoreEnergy,beginBattle,syncCompanionPassives,returningBladeCast,waterMarkDamage,revivePoint,bladeTargets,grapplePlan,flankLanding,makeActor,heal,damage,shield,applyEffect,startTurn,endTurn,attack,resolveCast,utility,previewAttack,previewVolley,volleyTargets,skillCost,areaHealingAmount,areaHealingTargets,knockbackPath,pullPath,knockbackCollision};
})(globalThis);
