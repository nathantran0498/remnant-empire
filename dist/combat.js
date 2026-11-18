(function(root){
'use strict';
const R=root.RemnantRules,E=root.RemnantEffects,P=root.RemnantProgression;
const emit=(ctx,type,data)=>ctx.emit?.(type,data),log=(ctx,text)=>ctx.log?.(text),rand=ctx=>ctx.random||Math.random;
const actors=ctx=>typeof ctx.actors==='function'?ctx.actors():ctx.actors||[];
function makeActor(stats,extra={}){return {...stats,...extra,baseStats:{...stats},hp:extra.hp??stats.health,maxhp:stats.health,mana:extra.mana??stats.energy,maxMana:stats.energy,baseMove:stats.speed,move:stats.speed,maxMove:stats.speed,turnMoveBonus:0,shield:0,turnCount:0,action:true,bonus:true,statuses:{},buffs:{},passives:{...(stats.passiveFlags||{})},passiveCooldowns:{},cooldowns:{},equipmentItems:extra.equipmentItems||[]};}
function heal(unit,amount,ctx,visual={}){if(unit.hp<=0||unit.statuses.disease)return 0;const bonus=1+(unit.passives.healingBonus||0)+(unit.buffs.healingAmp?.power||0),chill=1-Math.min(1,(unit.statuses.chill?.power||0)+(unit.statuses.wounded?.power||0)+(unit.statuses.soulShock?.power||0)),n=Math.max(0,Math.min(unit.maxhp-unit.hp,Math.floor(amount*bonus*chill+1e-9)));unit.hp+=n;if(n)emit(ctx,'heal',{target:unit,amount:n,...visual});return n;}
function damage(unit,amount,{source=null,type='physical',critical=false,effect=null}={},ctx){if(unit.hp<=0||amount<=0)return 0;const n=Math.max(1,Math.floor(amount)),absorbed=Math.min(unit.shield,n);unit.shield-=absorbed;const actual=Math.min(unit.hp,n-absorbed);unit.hp-=actual;if(actual||absorbed)emit(ctx,'damage',{source,target:unit,amount:actual,absorbed,type,critical,...(effect?{effect}:{})});if(actual>0&&unit.statuses.soulBind){const bind=unit.statuses.soulBind,owner=actors(ctx).find(a=>a.id===bind.sourceId);if(owner?.hp>0)heal(owner,Math.max(bind.healingMin,owner.maxhp*bind.healingRatio),ctx,{source:unit,kind:'soulBind'});}if(unit.hp===0)log(ctx,`${unit.name} đã bị hạ.`);return actual;}
function shield(source,target,amount,turns,ctx){const n=Math.max(1,Math.floor(amount*(1+(target.passives.healingBonus||0))*(1-(target.statuses.soulShock?.power||0))+1e-9));target.shield+=n;target.buffs.shield=R.createTimedEffect(source,{type:'shield',turns,amount:target.shield});emit(ctx,'shield',{target,amount:n});return n;}
function applyEffect(source,target,spec,ctx,{roll=true}={}){if(target.hp<=0)return false;const e=R.effectPrepared(spec,source);if(e.polarity==='negative'&&roll&&!R.statusSucceeds(e,rand(ctx))){log(ctx,`${target.name} không bị ${e.name}.`);return false;}
 if(e.type==='knockback'){target.pendingKnockback={distance:e.distance,sourceId:source.id,origin:{x:source.x,y:source.y},collision:e.collision||null};emit(ctx,'effect',{source,target,effect:e});return true;}
 const spentMove=Math.max(0,target.maxMove-target.move),effect=R.createTimedEffect(source,e),group=e.polarity==='positive'?'buffs':'statuses';target[group][e.type]=effect;
 emit(ctx,'effect',{source,target,effect});
 if(['nextMove','flourish','stormStride','slow','root','entangle','stun','freeze'].includes(e.type)){target.maxMove=R.effectiveStat(target,'speed');target.move=Math.max(0,target.maxMove-spentMove);}if(['stun','freeze'].includes(e.type)){target.action=false;target.bonus=false;}if(['paralysis','electricShock'].includes(e.type))target.bonus=false;
 return true;
}
function tickEffect(unit,e,ctx){if(e.healthRatio||e.type==='divineDot'){const amount=e.healthRatio?unit.maxhp*e.healthRatio+(e.levelDamage?(unit.level||1):0):e.dotAmount;const source=actors(ctx).find(a=>a.id===e.sourceId)||e.sourceOffense||{strength:1,innerPower:1},part={[e.damageType]:amount*(1-(source.statuses?.weakness?.power||0))},total=R.finalDamageRange({min:part,max:part},source,unit).min;damage(unit,total,{type:e.damageType,source,effect:e.type},ctx);log(ctx,`${unit.name} chịu ${total} sát thương ${e.name} ở đầu lượt.`);}}
function restoreEnergy(unit,amount,ctx){const before=unit.mana;unit.mana=R.round2(Math.min(unit.maxMana,unit.mana+amount));const gained=R.round2(unit.mana-before);if(gained>0)emit(ctx,'energy',{target:unit,gained});return gained;}
function startTurn(actor,ctx){
 for(const e of Object.values(actor.statuses))if(e.tickOn==='targetStart'&&actor.hp>0)tickEffect(actor,e,ctx);
 R.beginSourceTurn(actor,actors(ctx),{tick(unit,key,e){if(key==='regen'){const amount=R.rollInt(e.healing.min,e.healing.max,rand(ctx));heal(unit,amount,ctx,{source:actor,kind:'regen'});}}});
 actor.manaRegen=R.energyRegen(actor);actor.lastEnergyRegen=restoreEnergy(actor,actor.manaRegen,ctx);
 actor.turnMoveBonus=0;const move=R.effectiveStat(actor,'speed');
 actor.maxMove=move;actor.move=move;actor.action=!(actor.statuses.stun||actor.statuses.freeze);actor.bonus=actor.action&&!actor.statuses.paralysis&&!actor.statuses.electricShock;
}
function endTurn(actor,ctx){R.endSourceTurn(actor,actors(ctx),{expire(unit,key,e){if(key==='shield')unit.shield=0;if(key==='endurance')unit.passiveCooldowns.endurance=R.createCooldown(unit.turnCount,2);emit(ctx,'expire',{target:unit,type:key,effect:e});}});}
function addMirage(actor){const e=actor.buffs.mirage;if(e)e.stacks=Math.min(e.maxStacks||4,e.stacks+1);}
function afterReceived(source,target,actualByType,ctx,reaction){
 if(target.passives.endurance&&target.hp>0&&R.cooldownRemaining(target.passiveCooldowns.endurance,target.turnCount)===0){if(target.buffs.endurance){target.buffs.endurance.stacks=Math.min(target.buffs.endurance.maxStacks||4,target.buffs.endurance.stacks+1);emit(ctx,'effect',{source:target,target,effect:target.buffs.endurance});}else applyEffect(target,target,{type:'endurance',turns:2,power:target.passives.endurance,stacks:1,maxStacks:target.passives.enduranceMaxStacks||4},ctx);}
 if(reaction)return;
 if(source.hp>0&&target.buffs.iceArmor){const part={magic:R.effectiveStat(target,'innerPower')*target.buffs.iceArmor.scale},n=R.finalDamageRange({min:part,max:part},target,source).min;damage(source,n,{source:target,type:'magic',effect:'iceArmor'},ctx);}
 const actual=Object.values(actualByType).reduce((a,b)=>a+b,0);
 const armor=target.buffs.thunderArmor;if(source.hp>0&&armor&&rand(ctx)()*100<armor.chance){const part={magic:actual*armor.ratio+R.effectiveStat(target,'innerPower')*armor.scale},n=R.finalDamageRange({min:part,max:part},target,source).min;damage(source,n,{source:target,type:'magic',effect:'thunderArmor'},ctx);if(source.hp>0)applyEffect(target,source,{type:'knockback',distance:armor.distance},ctx,{roll:false});}
 const curse=source.statuses.sativaCurse;if(source.hp>0&&curse?.sourceId===target.id){const part={magic:actual*curse.ratio+source.maxhp*curse.retaliationHealth+R.effectiveStat(target,'innerPower')*curse.retaliationPower},n=R.finalDamageRange({min:part,max:part},target,source).min;damage(source,n,{source:target,type:'magic',effect:'sativaCurse'},ctx);}
 for(const item of target.equipmentItems)if(source.hp>0&&actual>0&&item.special?.effect==='reflect'&&rand(ctx)()*100<item.special.chance){for(const [type,value] of Object.entries(actualByType))if(value>0){const part={[type]:value*.15},n=R.finalDamageRange({min:part,max:part},target,source).min;damage(source,n,{source:target,type,effect:'reflect'},ctx);}}
 const counter=target.buffs.counter;if(source.hp>0&&target.hp>0&&counter&&Math.hypot(source.x-target.x,source.y-target.y)<=1.5&&rand(ctx)()*100<counter.chance){emit(ctx,'counter',{source:target,target:source});attack(target,source,target.basic,ctx,{reaction:true});}
}
function omniVamp(source,results,ctx,{single=false}={}){
 const hits=results.filter(result=>result.hit),actual=hits.reduce((sum,result)=>sum+result.hpDamage,0);
 const targets=[...new Set(hits.map(result=>result.target))],damaged=[...new Set(hits.filter(result=>result.hpDamage>0).map(result=>result.target))];
 const minimum=single&&hits.length?(source.passives?.singleTargetVampMin||0):0,amount=Math.max(minimum,actual*Math.max(0,source.omniVamp||0)/100*(targets.length>=2 ? .33 : 1));
 if(source.hp>0&&amount>0)heal(source,amount,ctx,{source:damaged[0]||hits[0]?.target,sources:damaged.length?damaged:targets,kind:'lifesteal'});
}
function skillDrain(source,skill,results,ctx){
 if(!skill.drain)return;
 const hits=results.filter(result=>result.hit),actual=hits.reduce((sum,result)=>sum+result.hpDamage,0);
 const amount=skill.drainMinPerTarget?hits.reduce((sum,result)=>sum+Math.max(result.hpDamage*skill.drain,skill.drainMin||0),0):hits.length?Math.max(actual*skill.drain,skill.drainMin||0):0;
 if(amount>0)heal(source,amount,ctx,{source:hits[0]?.target,sources:hits.map(result=>result.target),kind:'drain'});
}
function gearHit(source,target,ctx){
 for(const item of source.equipmentItems){const s=item.special;if(!s||s.effect==='reflect'||rand(ctx)()*100>=s.chance)continue;if(s.effect==='energyRestore'){restoreEnergy(source,(source.maxMana-source.mana)*.1,ctx);}else if(target.hp>0)applyEffect(source,target,{...P.CORE_EFFECTS[s.effect],type:s.effect},ctx,{roll:false});}
}
function attackEffects(source,target,skill,ctx,hit){for(const effect of [skill.status,skill.trapStatus])if(effect&&(hit||!R.effectRequiresHit(effect)))applyEffect(source,target,effect,ctx);}
function attack(source,target,skill,ctx,{reaction=false,deferLifesteal=false,deferReactions=false}={}){
 const single=!R.isArea(skill)&&skill.kind!=='trap';if(source.hp<=0||target?.hp<=0)return {hit:false,damage:0,hpDamage:0};
 if(skill.guaranteedStatusBelow&&target.hp<target.maxhp*skill.guaranteedStatusBelow)skill={...skill,status:{...skill.status,chance:100}};const stalk=source.buffs.stalk;if(stalk)delete source.buffs.stalk;
 const ignore=R.armorIgnore(source,skill),next=single?source.buffs.nextStrike:null,mult=R.attackMultiplier(source,skill,target);if(single&&next)delete source.buffs.nextStrike;if(single&&source.buffs.nextPierce)delete source.buffs.nextPierce;
 if(rand(ctx)()>=R.hitChance(source,target)){addMirage(target);emit(ctx,'miss',{target});log(ctx,`${target.name} né được ${skill.name||'đòn đánh'}.`);attackEffects(source,target,skill,ctx,false);return {hit:false,damage:0,hpDamage:0,target};}
 const protection=attackProtection(target);if(target.buffs.hide?.guardAvailable!==false&&target.buffs.hide){target.buffs.hide.guardAvailable=false;emit(ctx,'effect',{source:target,target,effect:target.buffs.hide});}
 const critical=single&&rand(ctx)()*100<R.effectiveStat(source,'critChance');
 const range=R.damageRange(skill,source,target);for(const edge of ['min','max'])for(const type of Object.keys(R.DAMAGE_TYPES))range[edge][type]*=mult;
 const resolved=R.finalDamageRange(range,source,target,ignore,(critical?R.effectiveStat(source,'critDamage')/100:1)*protection),n=R.rollInt(resolved.min,resolved.max,rand(ctx)),type=R.damageTypeOf(skill),actualByType={physical:0,magic:0,true:0};
 let total=n,actual=damage(target,n,{source,type,critical},ctx);actualByType[type]+=actual;
 if(skill.secondary&&target.hp>0){const p={min:{[skill.secondary.type]:R.coefficient(skill.secondary.min,source)*mult},max:{[skill.secondary.type]:R.coefficient(skill.secondary.max,source)*mult}},r=R.finalDamageRange(p,source,target,0,(critical?R.effectiveStat(source,'critDamage')/100:1)*protection),m=R.rollInt(r.min,r.max,rand(ctx)),a=damage(target,m,{source,type:skill.secondary.type,critical},ctx);total+=m;actual+=a;actualByType[skill.secondary.type]+=a;}
 if(stalk&&target.hp>0){const part={magic:target.maxhp*stalk.healthRatio*mult},m=R.finalDamageRange({min:part,max:part},source,target,0,(critical?R.effectiveStat(source,'critDamage')/100:1)*protection).min,a=damage(target,m,{source,type:'magic',critical,effect:'stalk'},ctx);total+=m;actual+=a;actualByType.magic+=a;}
 if(actual>0&&skill.executeThreshold&&target.hp>0&&target.hp<source.maxhp*skill.executeThreshold&&!['boss','miniboss'].includes(target.rank)){const m=target.hp,a=damage(target,m,{source,type:'true'},ctx);total+=m;actual+=a;actualByType.true+=a;log(ctx,`${source.name} kết liễu ${target.name}.`);}
 if(target.hp>0&&source.passives.trueOnHit&&(!source.passives.trueOnHitSingle||single)){const part={true:R.effectiveStat(source,'strength')*source.passives.trueOnHit*mult},m=R.finalDamageRange({min:part,max:part},source,target,0,protection).min,a=damage(target,m,{source,type:'true',effect:'trueOnHit'},ctx);total+=m;actual+=a;actualByType.true+=a;}
 if(target.hp>0&&single&&source.buffs.divineBlessing){const part={magic:source.buffs.divineBlessing.amount*mult},m=R.finalDamageRange({min:part,max:part},source,target,0,protection).min,a=damage(target,m,{source,type:'magic'},ctx);total+=m;actual+=a;actualByType.magic+=a;}
 if(skill.appliesShotMark&&target.hp>0){const prev=target.statuses.shotMark,sources={...(prev?.sources||{})};sources[source.id]=Math.min(5,(sources[source.id]||0)+1);applyEffect(source,target,{type:'shotMark',turns:1,sources,stacks:Math.max(...Object.values(sources)),maxStacks:5,permanent:true},ctx,{roll:false});}
 addMirage(source);attackEffects(source,target,skill,ctx,true);if(source.hp>0)for(const buff of skill.onHitBuffs||[])applyEffect(source,source,buff,ctx);
 if(source.buffs.enchant&&target.hp>0)applyEffect(source,target,{type:'weakness',turns:source.buffs.enchant.debuffTurns||2,chance:source.buffs.enchant.procChance||45,power:.15},ctx);
 gearHit(source,target,ctx);if(!deferLifesteal){const results=[{hit:true,hpDamage:actual,target}];omniVamp(source,results,ctx,{single});skillDrain(source,skill,results,ctx);}if(!deferReactions)afterReceived(source,target,actualByType,ctx,reaction);
 return {hit:true,damage:total,hpDamage:actual,critical,target,actualByType};
}
function utility(source,skill,target,ctx){if(skill.healing){const r=R.healingRange(skill,source);heal(target,R.rollInt(r.min,r.max,rand(ctx)),ctx,{source,kind:'heal'});}else if(skill.healHP||skill.healFlat){const r=R.healingRange(skill,source);heal(target,R.rollInt(r.min,r.max,rand(ctx)),ctx,{source,kind:'heal'});}
 if(skill.manaRestore){const {min,max}=skill.manaRestore,scale=Number.isInteger(min)&&Number.isInteger(max)?1:100;restoreEnergy(source,R.rollInt(Math.round(min*scale),Math.round(max*scale),rand(ctx))/scale,ctx);}
 if(skill.regen)applyEffect(source,target,{type:'regen',turns:skill.regen.turns,healing:R.healingRange(skill.regen,source)},ctx);
 if(skill.shieldFlat||skill.shieldHealth)shield(source,target,R.shieldAmount(skill,source),skill.shieldTurns,ctx);
 for(const buff of skill.buffs||[])applyEffect(source,target,buff,ctx);
 if(skill.extraMove){const before=R.effectiveStat(source,'speed');source.turnMoveBonus=(source.turnMoveBonus||0)+skill.extraMove;source.maxMove=R.effectiveStat(source,'speed');source.move+=source.maxMove-before;}
 if(skill.manaGain)restoreEnergy(source,skill.manaGain,ctx);
}
function areaHealingAmount(skill,target){return Math.max(0,Math.floor((skill.areaHealing?.base||0)+Math.max(0,target.maxhp-target.hp)*(skill.areaHealing?.missingRatio||0)+1e-9));}
function areaHealingTargets(source,skill,point,ctx){const eligible=actors(ctx).filter(a=>a.team===source.team&&a.hp>0),targets=R.affected(skill,source,point,eligible);if(skill.areaHealing?.alwaysSelf&&source.hp>0&&!targets.includes(source))targets.push(source);return targets;}
function knockbackPath(origin,target,distance,{actors:all=[],terrainFree=()=>true,gap=.78}={}){const from={x:target.x,y:target.y},d=Math.hypot(target.x-origin.x,target.y-origin.y);let point=from,blocker=null;if(d<1e-6)return {from,point,blocker};const dx=(target.x-origin.x)/d,dy=(target.y-origin.y)/d;for(let n=.1;n<=distance+.001;n+=.1){const p={x:from.x+dx*n,y:from.y+dy*n};if(!terrainFree(p))break;blocker=all.find(a=>a!==target&&a.hp>0&&Math.hypot(a.x-p.x,a.y-p.y)<gap)||null;if(blocker)break;point=p;}return {from,point,blocker};}
function knockbackCollision(source,target,blocker,spec,ctx){if(!spec||!source||target.hp<=0||!blocker||blocker.hp<=0||blocker.team!==target.team||blocker.team===source.team)return false;const part={magic:R.effectiveStat(source,'innerPower')*spec.innerScale};for(const unit of [target,blocker]){applyEffect(source,unit,{type:'stun',turns:spec.stunTurns,chance:100},ctx,{roll:false});const n=R.finalDamageRange({min:part,max:part},source,unit).min;damage(unit,n,{source,type:'magic',effect:'stormCollision'},ctx);}emit(ctx,'collision',{source,target,blocker});return true;}
function volleyTargets(skill,targets){const unique=[...new Set(targets.filter(t=>t&&t.hp>0))].slice(0,skill.maxTargets||targets.length);return skill.projectiles&&unique.length?Array.from({length:skill.projectiles},(_,i)=>unique[i%unique.length]):unique;}
function resolveCast(source,skill,targets,ctx,recipient=source){if(skill.projectiles)targets=volleyTargets(skill,targets);const results=[],deferLifesteal=targets.length>1;if(R.damageTypeOf(skill)){for(const target of targets){if(source.hp<=0)break;results.push(attack(source,target,skill,ctx,{deferLifesteal,deferReactions:deferLifesteal}));}}else if(skill.aura){for(const target of targets){if(source.hp<=0)break;if(target.hp<=0)continue;if(!R.effectRequiresHit(skill.aura)||rand(ctx)()<R.hitChance(source,target))applyEffect(source,target,skill.aura,ctx);else{addMirage(target);emit(ctx,'miss',{target});log(ctx,`${target.name} né được ${skill.name}.`);}}}
 if(source.hp>0){if(skill.areaHealing)for(const ally of areaHealingTargets(source,skill,ctx.castPoint||recipient,ctx))heal(ally,areaHealingAmount(skill,ally),ctx,{source,kind:'healingRain'});if(deferLifesteal)omniVamp(source,results,ctx,{single:!!skill.projectiles&&new Set(targets).size===1});utility(source,skill,recipient,ctx);if(deferLifesteal)skillDrain(source,skill,results,ctx);if(skill.shieldPerHit){const hits=Math.min(skill.shieldHitCap||Infinity,results.filter(r=>r.hit).length);if(hits)shield(source,source,source.maxhp*skill.shieldPerHit*hits,2,ctx);}}
 // Resolve multi-target healing from the complete hit set before retaliation, just as for a single hit.
 if(deferLifesteal)for(const result of results)if(result.hit)afterReceived(source,result.target,result.actualByType,ctx,false);
 return {results,hits:results.filter(r=>r.hit).length,damage:results.reduce((n,r)=>n+r.damage,0),hpDamage:results.reduce((n,r)=>n+r.hpDamage,0),criticals:results.filter(r=>r.critical).length};
}
function attackProtection(target){return target.buffs?.hide&&target.buffs.hide.guardAvailable!==false?1-target.buffs.hide.firstHitReduction:1;}
function previewVolley(source,targets,skill){const planned=volleyTargets(skill,targets),seen=new Set(),results=planned.map((t,i)=>{const a=i?{...source,buffs:{...source.buffs,stalk:null}}:source,b=seen.has(t)&&t.buffs?.hide?{...t,buffs:{...t.buffs,hide:{...t.buffs.hide,guardAvailable:false}}}:t;seen.add(t);return {target:t,...previewAttack(a,b,skill)};});return {min:results.reduce((n,r)=>n+r.min,0),max:results.reduce((n,r)=>n+r.max,0),results};}
function previewAttack(source,target,skill){const range=R.projectedDamageRange(skill,source,target),primary=R.finalDamageRange(range,source,target,R.armorIgnore(source,skill),attackProtection(target)),mult=R.attackMultiplier(source,skill,target);const result={...primary};
 if(skill.secondary){const r={min:{[skill.secondary.type]:R.coefficient(skill.secondary.min,source)*mult},max:{[skill.secondary.type]:R.coefficient(skill.secondary.max,source)*mult}},extra=R.finalDamageRange(r,source,target,0,attackProtection(target));result.min+=extra.min;result.max+=extra.max;}
 const single=!R.isArea(skill)&&skill.kind!=='trap';for(const [type,raw] of [['true',!source.passives?.trueOnHitSingle||single?R.effectiveStat(source,'strength')*(source.passives?.trueOnHit||source.passiveFlags?.trueOnHit||0):0],['magic',single?source.buffs?.divineBlessing?.amount||0:0]])if(raw){const p={[type]:raw*mult},amount=R.finalDamageRange({min:p,max:p},source,target,0,attackProtection(target)).min;result.min+=amount;result.max+=amount;}
 if(source.buffs?.stalk){const p={magic:target.maxhp*source.buffs.stalk.healthRatio*mult},n=R.finalDamageRange({min:p,max:p},source,target,0,attackProtection(target)).min;result.min+=n;result.max+=n;}
 return result;
}
function skillCost(actor,skill){const active=skill.activation==='active'&&!['attack','move'].includes(skill.id),cost=(skill.cost||0)+(actor.buffs.arcaneMastery&&active?actor.buffs.arcaneMastery.extraCost||1:0);return R.round2(cost*(active?1+(actor.statuses.parasite?.power||0):1));}
root.RemnantCombat={makeActor,heal,damage,shield,applyEffect,startTurn,endTurn,attack,resolveCast,utility,previewAttack,previewVolley,volleyTargets,skillCost,areaHealingAmount,areaHealingTargets,knockbackPath,knockbackCollision};
})(globalThis);
