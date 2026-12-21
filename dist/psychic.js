(function(root){
'use strict';
const R=root.RemnantRules,C=root.RemnantCombat,E=root.RemnantEffects;
const distance=(a,b)=>a&&b?Math.hypot(a.x-b.x,a.y-b.y):Infinity,point=a=>({x:a.x,y:a.y}),all=ctx=>typeof ctx?.actors==='function'?ctx.actors():ctx?.actors||[],random=ctx=>ctx.random||Math.random,emit=(ctx,type,data)=>ctx.emit?.(type,data);
const owner=u=>!!u?.passives?.psychicSword,live=e=>e&&(e.permanent||e.turns>0),enemy=(a,b)=>b.hp>0&&a.team!==b.team&&!root.RemnantMind?.protectedTarget(a,b);
function anchor(unit){const a=unit?.buffs?.psychicSword;return unit?.hp>0&&live(a)?a:null;}
function usableAnchor(unit,limit=4){const a=anchor(unit);return a&&distance(unit,a)<=limit+1e-9?a:null;}
function sourcePoint(unit,skill){return skill&&(skill.psychicForce||skill.psychicDash||skill.psychicWard||skill.psychicOrigin&&skill.sourceMode==='anchor')?anchor(unit):unit;}
function clear(a,b,ctx){return !ctx.lineClear||ctx.lineClear(a,b)!==false;}
function landing(unit,p,ctx){return !!p&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&ctx.terrainFree?.(p,unit)!==false&&!all(ctx).some(u=>u!==unit&&u.hp>0&&!u.nonBlocking&&distance(u,p)<.78-1e-9);}
function nearby(unit,ctx){for(const r of [.85,1.1,1.4])for(let i=0;i<16;i++){const t=i*Math.PI/8,p={x:unit.x+r*Math.cos(t),y:unit.y+r*Math.sin(t)};if(landing(unit,p,ctx)&&clear(unit,p,ctx))return p;}return null;}
function beginBattle(units,ctx){for(const unit of units)if(owner(unit)){delete unit.swordMoveTurn;delete unit.passives.psychicGuard;delete unit.buffs.psychicWire;const p=nearby(unit,ctx);if(p){C.applyEffect(unit,unit,{type:'psychicSword',turns:1,permanent:true,displayCount:'∞',...p},ctx,{roll:false});unit.psychicPrideActive=false;}}}
function create(unit,ctx,origin=null){if(!owner(unit)||unit.hp<=0||anchor(unit))return false;const p=origin&&landing(unit,origin,ctx)?point(origin):nearby(unit,ctx);return !!p&&C.applyEffect(unit,unit,{type:'psychicSword',turns:1,permanent:true,displayCount:'∞',...p},ctx,{roll:false});}
// Ranked checkpoints contain actors as well as the profile. Upgrade only old
// Cynthia actors, retaining battle identity, health, action state and positions.
function restoreActor(unit,profile,ctx){if(unit?.companionId!=='cynthia'||unit.psychicKitVersion===1&&unit.passives?.psychicBloodlion!==true)return false;const fresh=root.RemnantCompanions.makeActor(profile,'cynthia');if(!fresh)return false;const spent=Math.max(0,unit.maxMove-unit.move);for(const key of Object.keys(fresh.baseStats))unit[key]=fresh[key];for(const key of ['baseStats','passives','basic','activeSkills','kit','maxhp','maxMana','baseMove'])unit[key]=fresh[key];unit.hp=Math.min(unit.hp,unit.maxhp);unit.mana=Math.min(unit.mana,unit.maxMana);unit.cooldowns=Object.fromEntries(Object.entries(unit.cooldowns||{}).filter(([id])=>fresh.kit.some(s=>s.id===id)));delete unit.passiveCooldowns.psychicGuardTurn;delete unit.buffs.psychicWire;delete unit.psychicHits;delete unit.psychicPrideActive;const a=unit.buffs.psychicSword;if(a&&Number.isFinite(a.x)&&Number.isFinite(a.y)&&landing(unit,a,ctx)){unit.buffs.psychicSword=R.createTimedEffect(unit,{type:'psychicSword',turns:1,permanent:true,displayCount:'∞',...point(a)});}else{delete unit.buffs.psychicSword;create(unit,ctx);}unit.maxMove=R.effectiveStat(unit,'speed');unit.move=Math.max(0,unit.maxMove-spent);unit.psychicKitVersion=1;sync(ctx);return true;}
function consume(){return false;}
function moved(unit,to,ctx){const a=anchor(unit);if(!a||distance(a,to)<1e-7)return false;const from=point(a);Object.assign(a,point(to));emit(ctx,'psychicSwordMove',{source:unit,target:unit,from,to:point(a)});const p=unit.passives.psychicPride;if(p&&!live(unit.buffs.lionPride)&&R.cooldownRemaining(unit.passiveCooldowns.psychicPride,unit.turnCount)===0){C.applyEffect(unit,unit,{type:'lionPride',turns:2,statFlat:{critChance:p.critChance,critDamage:p.critDamage}},ctx,{roll:false});unit.psychicPrideActive=true;}return true;}
// A manual command belongs to Cynthia's own turn, not to the sword buff.
const commandRange=4;
function commandReason(unit){
 if(!owner(unit)||unit.companionId!=='cynthia'||!anchor(unit))return 'Cần có Tâm Kiếm.';
 if(unit.swordMoveTurn===unit.turnCount)return 'Tâm Kiếm đã di chuyển trong lượt này.';
 if(['stun','freeze','goldBind','fear','madness'].some(k=>unit.statuses[k]))return 'Cynthia đang bị khống chế.';
 return '';
}
function commandChoice(unit,p,ctx){
 let error=commandReason(unit);
 if(!error){
  if(!p||!Number.isFinite(p.x)||!Number.isFinite(p.y)||distance(unit,p)>commandRange+1e-9)
   error='Chọn vị trí trong bán kính 4 m quanh Cynthia.';
  else if(distance(anchor(unit),p)<.05)error='Tâm Kiếm đang ở vị trí này.';
  else if(distance(unit,p)<.78||!landing(unit,p,ctx))error='Chọn điểm trống cho Tâm Kiếm.';
  else if(!clear(unit,p,ctx))error='Vị trí bị vật cản che khuất.';
 }
 return {kind:'move',swordMove:true,point:p&&point(p),valid:!error,error};
}
function command(unit,p,ctx){
 if(!commandChoice(unit,p,ctx).valid||!moved(unit,p,ctx))return false;
 unit.swordMoveTurn=unit.turnCount;
 return true;
}
function drawCommand(g,unit,p,S,ctx){
 const a=anchor(unit);
 if(!a)return;
 g.save();g.lineWidth=2;g.strokeStyle='#e2c5ff';g.fillStyle='#c597ff20';
 g.beginPath();g.arc(unit.x*S,unit.y*S,commandRange*S,0,Math.PI*2);g.fill();g.stroke();
 if(p){
  g.strokeStyle=commandChoice(unit,p,ctx).valid?'#e5d5ff':'#ff8463';
  g.setLineDash([6,4]);g.beginPath();g.moveTo(a.x*S,a.y*S);g.lineTo(p.x*S,p.y*S);g.stroke();
  g.setLineDash([]);g.beginPath();g.arc(p.x*S,p.y*S,10,0,Math.PI*2);g.stroke();
 }
 g.restore();
}
function recall(unit,ctx){if(!owner(unit))return;const p=nearby(unit,ctx);if(p)moved(unit,p,ctx);else ctx.log?.('Không có điểm trống để gọi Tâm Kiếm về.');}
const immobilized=u=>['root','entangle','freeze','stun','goldBind','fear','mindFatigue'].some(k=>u.statuses[k])||R.effectiveStat(u,'speed')<=0;
function swapReason(unit,ctx){const a=usableAnchor(unit);if(!a)return 'Cần Tâm Kiếm trong 4 m.';if(immobilized(unit))return 'Không thể hoán vị khi bị ngăn di chuyển.';if(distance(unit,a)<.05)return 'Hai vị trí phải khác nhau.';if(!landing(unit,a,ctx)||!landing(unit,unit,ctx))return 'Điểm hoán vị bị chiếm hoặc có vật cản.';if(!clear(unit,a,ctx)||ctx.moveAllowed?.(unit,unit,a)===false)return 'Đường hoán vị bị chặn.';return '';}
// The opportunity lasts for this turn only. A double circle can unlock both
// origins, but the two choices spend the same bonus action and cooldown.
function followModes(unit){
 const ready=unit?.psychicFollowReady;
 return ready&&ready.turn===unit.turnCount?ready.modes:[];
}
function followSkill(unit,mode){
 const power=unit?.passives?.psychicBloodlion;
 if(!power||!unit.basic?.psychicBasic)return null;
 const modes=followModes(unit),sourceMode=modes.length===1?modes[0]:mode||'self';
 return {...unit.basic,id:'cynthia-follow',name:'Huyết Sư Toàn Kích',type:'bonus',cost:0,cd:2,
  psychicFollow:true,comboAttack:true,psychicOrigin:true,sourceMode,psychicScale:power,
  art:{atlas:'cynthia-rework',rows:4,index:7}};
}
function followAfter(unit,skill,results,ctx){
 if(!unit.passives?.psychicBloodlion)return;
 if(skill.psychicFollow){delete unit.psychicFollowReady;return;}
 if(skill.psychicThreadHit||skill.psychicConfluence||skill.kind==='trap'||skill.madnessAttack||unit.hp<=0||
    (ctx.activeActorId&&ctx.activeActorId!==unit.id)||
    R.cooldownRemaining(unit.cooldowns?.['cynthia-follow'],unit.turnCount))return;
 const modes=new Set(followModes(unit));
 for(const r of results){
  if(!r.hit||r.parried||!(r.damage>0))continue;
  if(r.psychicSourceKind==='self')modes.add('anchor');
  if(r.psychicSourceKind==='anchor')modes.add('self');
 }
 if(modes.size)unit.psychicFollowReady={turn:unit.turnCount,modes:[...modes]};
}
function reason(unit,skill,ctx={}){if(!skill)return '';
 if(skill.psychicFollow&&!followModes(unit).includes(skill.sourceMode))return 'Cần gây sát thương từ nguồn còn lại trong lượt này.';
if(!skill.psychicKit)return skill.psychicSwap?swapReason(unit,ctx):skill.psychicWire||skill.psychicSever?'Cần Tâm Kiếm để sử dụng.':'';if(['cynthia-wire','cynthia-guard','cynthia-sever'].includes(skill.id))return 'Kỹ năng đã được thay thế.';const needs=skill.psychicForce||skill.psychicDash||skill.psychicWard||skill.psychicConfluence||skill.psychicOrigin&&skill.sourceMode==='anchor';if(needs&&!usableAnchor(unit))return 'Cần Tâm Kiếm trong 4 m.';if(skill.psychicSwap)return swapReason(unit,ctx);if(skill.psychicConfluence){const a=usableAnchor(unit),limit=Math.min(4,(root.RemnantMartial?.skillFor(unit,skill)||skill).range);if(a&&distance(unit,a)>limit+1e-9)return `Cần Tâm Kiếm trong ${R.round2(limit)} m.`;if(!a||distance(unit,a)<.05)return 'Hai nguồn phải khác vị trí.';if(!clear(unit,a,ctx))return 'Đường nối Tâm Kiếm bị tường chặn.';}return '';}
function dashPlan(unit,skill,aim,ctx){const a=anchor(unit),error=reason(unit,skill,ctx);if(error||!aim||!a)return {valid:false,error:error||'Chọn điểm đáp cho Tâm Kiếm.',point:a?point(a):point(unit)};const length=distance(a,aim),budget=Math.min(length,skill.range);if(length<.05)return {valid:false,error:'Chọn điểm đáp khác vị trí kiếm.',point:point(a)};let end=point(a);for(let i=1,n=Math.ceil(budget/.05);i<=n;i++){const p={x:a.x+(aim.x-a.x)*budget*i/n/length,y:a.y+(aim.y-a.y)*budget*i/n/length};if(ctx.terrainFree?.(p,unit)===false||!clear(a,p,ctx)||ctx.moveAllowed?.(unit,a,p)===false)break;if(landing(unit,p,ctx))end=p;}return {kind:skill.id,origin:point(a),point:end,aim:point(aim),valid:distance(a,end)>.05,error:'Không có điểm đáp hợp lệ cho Tâm Kiếm.'};}
function choice(unit,skill,p,ctx={}){if(!skill?.psychicKit)return null;const error=reason(unit,skill,ctx),a=anchor(unit);if(skill.psychicDash)return dashPlan(unit,skill,p,ctx);if(skill.kind==='self')return {kind:skill.id,target:unit,point:skill.psychicConfluence||skill.psychicWard||skill.psychicSwap?a?point(a):point(unit):point(unit),valid:!error,error};const origin=sourcePoint(unit,skill);let problem=error;if(!problem&&(!p||distance(origin,p)>skill.range+1e-9))problem=`Mục tiêu ngoài tầm ${R.round2(skill.range)} m.`;if(!problem&&(!origin||!clear(origin,p,ctx)))problem='Đường ngắm bị vật cản chặn.';if(!problem&&skill.shape&&distance(origin,p)<.05)problem='Chọn hướng chém.';return {kind:skill.id,point:p?point(p):point(unit),origin:origin?point(origin):null,target:p?.id?p:null,valid:!problem,error:problem};}
function inLine(t,a,b,width){const dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy);if(l<1e-7)return false;const x=t.x-a.x,y=t.y-a.y,p=(x*dx+y*dy)/l;return p>=-1e-9&&p<=l+1e-9&&Math.abs(x*dy-y*dx)/l<=width/2+1e-9;}
// World coordinates only. The arena projects both rings onto the floor once.
function pincerCircles(unit,skill){
 const radius=skill.radius||1.5,sword=skill.psychicSwordStart||anchor(unit);
 const circles=[{kind:'self',origin:unit,radius,power:1}];
 if(sword&&distance(unit,sword)<=2+1e-9)
  circles.push({kind:'anchor',origin:sword,radius,power:skill.psychicCircles.power});
 return circles;
}
function inCircle({origin,radius},target,ctx){
 return distance(origin,target)<=radius+1e-9&&clear(origin,target,ctx);
}
function targets(unit,skill,p,units,ctx={}){if(!skill?.psychicKit)return null;const a=anchor(unit),from=sourcePoint(unit,skill),foes=units.filter(t=>enemy(unit,t));if(skill.psychicCircles){
 const circles=pincerCircles(unit,skill);
 return foes.filter(t=>circles.some(c=>inCircle(c,t,ctx)));
}
if(skill.psychicConfluence)return a?foes.filter(t=>inLine(t,unit,a,1)&&clear(unit,t,ctx)):[];if(skill.psychicDash){const plan=skill.psychicLanding?{valid:true,origin:skill.castOrigin,point:skill.psychicLanding}:dashPlan(unit,skill,p,ctx);return plan.valid?foes.filter(t=>inLine(t,plan.origin,plan.point,1)&&clear(plan.origin,t,ctx)):[];}if(skill.shape)return from?R.affected(skill,from,p,foes).filter(t=>clear(from,t,ctx)):[];return null;}
function castReason(unit,skill,list,ctx={}){if(!skill?.psychicKit)return '';const e=reason(unit,skill,ctx);if(e)return e;const p=ctx.castPoint||list?.[0],c=choice(unit,skill,p,ctx);if(!c?.valid)return c?.error||'Mục tiêu không hợp lệ.';if(skill.kind==='enemy'&&(!list?.length||list.some(t=>!(skill.madnessAttack?t?.hp>0&&t!==unit:enemy(unit,t))||!choice(unit,skill,t,ctx).valid)))return 'Mục tiêu ngoài tầm hoặc bị che khuất.';return '';}
function previewSkill(unit,target,skill,ctx={}){if(!skill?.psychicKit||skill.psychicPrepared)return skill;const origin=sourcePoint(unit,skill);return {...skill,castOrigin:origin?point(origin):null,psychicSourceKind:skill.psychicConfluence?'joint':skill.psychicDash||skill.psychicForce||skill.psychicOrigin&&skill.sourceMode==='anchor'?'anchor':'self'};}
function release(unit,skill,list,ctx){if(!skill?.psychicKit||skill.psychicPrepared)return skill;const error=castReason(unit,skill,list,ctx);if(error)return {...skill,psychicPrepared:true,psychicInvalid:true};const a=anchor(unit),s=previewSkill(unit,list[0],skill,ctx);if(skill.psychicOrigin||skill.psychicForce||skill.psychicDash)ctx.log?.(`${unit.name}: ${skill.name} · Nguồn ${s.psychicSourceKind==='anchor'?'Tâm Kiếm':'Cynthia'}.`);return {...s,...(s.psychicFollow?{id:'attack'}:{}),psychicPrepared:true,psychicSwordStart:a?point(a):null,...(skill.psychicDash?{psychicLanding:dashPlan(unit,skill,ctx.castPoint,ctx).point}:{})};}
function ledger(unit){return unit.psychicHits?.turn===unit.turnCount?unit.psychicHits.targets:{};}
function prepareHit(unit,target,skill){if(!skill?.psychicKit)return skill;const kind=skill.psychicSourceKind||(skill.id==='attack'?'self':null),prior=ledger(unit)[target.id],other=kind==='self'?'anchor':kind==='anchor'?'self':null,bonus=unit.passives.psychicBloodlion&&other&&prior?.[other]&&!prior.spent?Math.min(3,Math.floor((1-target.hp/target.maxhp)*4+1e-9))*.1:0;const a=skill.psychicSwordStart||anchor(unit),close=a&&distance(unit,target)<=2+1e-9&&distance(a,target)<=2+1e-9;return {...skill,psychicPower:1+bonus,psychicDisarmChance:skill.psychicDisarm?skill.psychicDisarm+(close?15:0):0};}
function hitPlans(unit,skill,list,ctx){if(!skill?.psychicKit)return null;const foes=all(ctx).filter(t=>enemy(unit,t)),p=ctx.castPoint||list[0];
 if(skill.psychicCircles){
  const plans=[];
  for(const circle of pincerCircles(unit,skill)){
   const {kind,origin,radius,power}=circle;
   if(kind==='anchor'&&!ctx.psychicPreview)emit(ctx,'psychicCircle',{source:unit,target:unit,point:point(origin),radius});
   for(const t of foes)if(inCircle(circle,t,ctx))plans.push({target:t,skill:{...skill,castOrigin:point(origin),psychicSourceKind:kind,psychicScale:power}});
  }
  return plans;
 }
 if(skill.psychicConfluence){const set=targets(unit,skill,p,foes,ctx),rolls=set.map(target=>({target,hit:random(ctx)()<R.hitChance(unit,target,skill.accuracyBonus||0)})),n=rolls.filter(x=>x.hit).length;return rolls.map(({target,hit})=>({target,skill:{...skill,psychicSourceKind:'joint',psychicHitResult:hit,psychicScale:1+.1*Math.max(0,n-1)}}));}const set=targets(unit,skill,p,foes,ctx);return set?set.map(target=>({target,skill})):null;}
function onHit(unit,target,skill,ctx,state={},meta={}){if(!skill?.psychicKit||meta.parried)return;if(skill.psychicForce&&target.hp>0){const pull=skill.forceMode==='pull';C.applyEffect(unit,target,{type:pull?'pull':'knockback',meleeRange:pull?1.5:undefined,distance:1.5,origin:skill.castOrigin||point(anchor(unit))},ctx,{roll:false});}if(skill.psychicDisarm&&target.hp>0)C.applyEffect(unit,target,{type:'disarm',turns:1,chance:skill.psychicDisarmChance},ctx);if(!unit.passives.psychicBloodlion||skill.psychicThreadHit)return;const kind=skill.psychicSourceKind||(skill.id==='attack'?'self':null);if(!['self','anchor'].includes(kind))return;if(unit.psychicHits?.turn!==unit.turnCount)unit.psychicHits={turn:unit.turnCount,targets:{}};const seen=unit.psychicHits.targets[target.id]||(unit.psychicHits.targets[target.id]={}),other=kind==='self'?'anchor':'self';if(seen[other]){
 if(!seen.spent&&skill.psychicPower>1)emit(ctx,'companionSkillFX',{source:unit,target,psychicSourceKind:kind,skill:{id:'cynthia-bloodlion'},phase:'impact'});
 seen.spent=true;
}seen[kind]=true;}
function extraHit(unit,target,skill,ctx,state,{deal,defenseTarget=target,parried=false}={}){const buff=unit.buffs?.lionFist;if(!skill?.psychicKit||skill.psychicThreadHit||!live(buff)||target.hp<=0||parried)return 0;const seen=state.psychicLionFist||(state.psychicLionFist=new Set());if(seen.has(target.id))return 0;seen.add(target.id);const parts={magic:target.maxhp*buff.power},n=R.finalDamageRange({min:parts,max:parts},unit,defenseTarget).min;return deal(n,{type:'magic',effect:'lionFist'});}
function afterCast(unit,skill,results,ctx){if(!skill?.psychicKit)return;
 if(skill.psychicOrigin&&!skill.psychicFollow&&skill.sourceMode==='anchor')ctx.trackCompanion?.('anchorCast',{source:unit});
 followAfter(unit,skill,results,ctx);if(skill.psychicCircles){const masks=new Map();for(const r of results)if(r.hit&&!r.parried)masks.set(r.target,(masks.get(r.target)||0)|(r.psychicSourceKind==='anchor'?2:1));let heal=false;for(const [target,mask]of masks)if(mask===3){heal=true;if(target.hp>0)C.applyEffect(unit,target,{type:'armorBreak',turns:2,power:skill.psychicCircles.armor},ctx,{roll:false});}if(heal&&unit.hp>0)C.heal(unit,(unit.maxhp-unit.hp)*skill.psychicCircles.heal,ctx,{source:unit,kind:'psychicCircles'});}if(unit.hp<=0)return;if(skill.psychicDash){const plan=skill.psychicLanding?{valid:true,point:skill.psychicLanding}:dashPlan(unit,skill,ctx.castPoint,ctx);if(plan.valid)moved(unit,plan.point,ctx);}if(skill.psychicOrigin&&!skill.psychicFollow&&skill.sourceMode!=='anchor')recall(unit,ctx);}
function utility(unit,skill,ctx){if(!skill?.psychicKit)return true;if(reason(unit,skill,ctx))return false;if(skill.psychicSwap){const a=anchor(unit),from=point(unit),to=point(a);Object.assign(unit,to);moved(unit,from,ctx);emit(ctx,'psychicSwap',{source:unit,target:unit,from,to});}if(skill.psychicWard)C.applyEffect(unit,unit,{type:'swordWard',...skill.psychicWard},ctx,{roll:false});return true;}
function expire(unit,key,e){if(e.type==='lionPride'&&e.sourceId===unit.id&&unit.psychicPrideActive){unit.psychicPrideActive=false;unit.passiveCooldowns.psychicPride=R.createCooldown(unit.turnCount,4);}}
function sync(ctx){for(const unit of all(ctx))if(owner(unit)){if(unit.psychicPrideActive&&!live(unit.buffs.lionPride))expire(unit,'lionPride',{type:'lionPride',sourceId:unit.id});const t=unit.passives.psychicThread;if(t){const cooldown=R.cooldownRemaining(unit.passiveCooldowns.psychicThread,unit.turnCount);unit.buffs.spatialThread=R.createTimedEffect(unit,{type:'spatialThread',turns:1,permanent:true,...t,cooldown,displayCount:cooldown||'∞',durationLabel:cooldown?'Đang hồi':'Tơ tự động khi đủ điều kiện'});}const rest=R.cooldownRemaining(unit.passiveCooldowns.psychicPride,unit.turnCount);if(rest)unit.buffs.lionPrideRest=R.createTimedEffect(unit,{type:'lionPrideRest',turns:1,permanent:true,cooldown:rest,displayCount:rest,durationLabel:'Đang hồi'});else delete unit.buffs.lionPrideRest;}}
function beginTurn(unit,ctx){sync(ctx);if(owner(unit)&&!anchor(unit))create(unit,ctx);}
function protection(source,target,ctx){let factor=1;for(const unit of all(ctx)){const a=anchor(unit),ward=unit.buffs?.swordWard;if(unit.hp>0&&unit.team===target.team&&a&&live(ward)&&distance(a,target)<=ward.radius+1e-9)factor=Math.min(factor,1-ward.power);}return factor;}
function received(unit,source,amount,ctx,{strike,redirected=false}={}){const b=unit.buffs?.goldMane;if(unit.hp<=0||!live(b)||amount<=0||!strike||redirected||!source||source.team===unit.team||!usableAnchor(unit,2)||unit.psychicRefundTurn===unit.turnCount||unit.mana>=unit.maxMana)return;const state=strike.castState||(strike.castState={}),seen=state.psychicRefundChecked||(state.psychicRefundChecked=new Set());if(seen.has(unit.id))return;seen.add(unit.id);if(R.statusSucceeds({chance:b.chance},random(ctx))&&C.restoreEnergy(unit,b.energy,ctx)>0){unit.psychicRefundTurn=unit.turnCount;emit(ctx,'psychicRefund',{source:unit,target:unit,from:point(anchor(unit))});}}
function segmentHit(from,to,a,b){const dx=to.x-from.x,dy=to.y-from.y,sx=b.x-a.x,sy=b.y-a.y,den=dx*sy-dy*sx;if(Math.hypot(dx,dy)<1e-6||Math.hypot(sx,sy)<.05)return null;const cross=(from.x-a.x)*sy-(from.y-a.y)*sx;if(Math.abs(den)<1e-9)return null;const t=((a.x-from.x)*sy-(a.y-from.y)*sx)/den,u=((a.x-from.x)*dy-(a.y-from.y)*dx)/den;return t>=-1e-9&&t<=1+1e-9&&u>=-1e-9&&u<=1+1e-9&&Math.abs(cross)>.0001?Math.max(0,t):null;}
function wire(unit,ctx){const a=usableAnchor(unit),p=unit.passives?.psychicThread;if(!a||!p||distance(unit,a)<.05||!clear(unit,a,ctx)||R.cooldownRemaining(unit.passiveCooldowns.psychicThread,unit.turnCount)>0)return null;return {a:point(unit),b:point(a),...p};}
function triggerWires(target,from,ctx,{teleport=false}={}){if(teleport||target.hp<=0)return false;const hits=all(ctx).filter(u=>enemy(u,target)&&u.hp>0).map(owner=>({owner,wire:wire(owner,ctx)})).filter(o=>o.wire).map(o=>({...o,t:segmentHit(from,target,o.wire.a,o.wire.b)})).filter(o=>o.t!==null).sort((a,b)=>a.t-b.t);for(const {owner,wire:w}of hits){if(target.hp<=0)break;owner.passiveCooldowns.psychicThread=R.createCooldown(owner.turnCount,4);const skill={id:'cynthia-thread-hit',name:'Sợi Tơ Không Gian',ownerId:'cynthia',activation:'passive',kind:'trap',type:'reaction',damageType:'magic',magic:{min:{base:target.maxhp*w.health},max:{base:target.maxhp*w.health}},psychicThreadHit:true,psychicPrepared:true,status:{type:'slow',turns:1,power:.3,chance:w.chance,requiresHit:true}};const result=C.attack(owner,target,skill,ctx,{reaction:true});emit(ctx,'psychicTrip',{source:owner,target,wire:w,result});ctx.log?.(`${owner.name}: Sợi Tơ Không Gian ${result.hit?'gây '+result.damage+' sát thương':'bị né'}.`);}return target.hp<=0;}
function previewExtra(unit,target,skill,ctx){const buff=unit.buffs?.lionFist;if(!skill.psychicKit||skill.psychicThreadHit||skill.psychicPreviewSkipExtra||!live(buff))return 0;const p={magic:target.maxhp*buff.power},n=R.finalDamageRange({min:p,max:p},unit,target).min;return Math.max(1,Math.floor(n*protection(unit,target,ctx)));}
function previewAttack(unit,target,skill,ctx){if(!skill.psychicCircles||skill.psychicCirclePreview)return null;const plans=hitPlans(unit,{...skill,psychicPrepared:true,psychicSwordStart:anchor(unit)},[target],{...ctx,psychicPreview:true,actors:all(ctx).length?all(ctx):[unit,target]}).filter(p=>p.target===target),totals={};for(const edge of ['min','max']){const actor={...unit,psychicHits:unit.psychicHits?JSON.parse(JSON.stringify(unit.psychicHits)):{turn:unit.turnCount,targets:{}}},victim={...target};let total=0;for(const [index,p]of plans.entries()){const hit={...p.skill,psychicCirclePreview:true,psychicPreviewSkipExtra:index>0},q=C.previewAttack(actor,victim,hit,ctx),damage=q[edge];total+=damage;victim.hp=Math.max(0,victim.hp-Math.max(0,damage-(victim.shield||0)));victim.shield=Math.max(0,(victim.shield||0)-damage);if(actor.psychicHits.turn!==actor.turnCount)actor.psychicHits={turn:actor.turnCount,targets:{}};const seen=actor.psychicHits.targets[target.id]||(actor.psychicHits.targets[target.id]={}),kind=hit.psychicSourceKind,other=kind==='self'?'anchor':'self';if(seen[other])seen.spent=true;seen[kind]=true;if(victim.hp<=0)break;}totals[edge]=total;}return totals;}
function attackPlan(unit,foes,ctx,{scorePlan=null}={}){let best=null;const follow=followSkill(unit);for(const raw of [...(unit.kit||[]),...(follow?followModes(unit).map(mode=>followSkill(unit,mode)):[])]){if(!raw||raw.activation==='passive'||!R.damageTypeOf(raw)||!root.RemnantNPCSkills.usable(unit,raw))continue;for(const mode of raw.psychicFollow?[raw.sourceMode]:raw.psychicOrigin?['self','anchor']:raw.psychicForce?['pull','push']:['self']){const skill={...raw,sourceMode:raw.psychicForce?'anchor':mode,...(raw.psychicForce?{forceMode:mode}:{})};if(reason(unit,skill,ctx))continue;const a=anchor(unit),aims=raw.kind==='self'?[a||unit]:raw.psychicDash?foes.map(t=>{const d=distance(a,t),l=Math.min(skill.range,d+1);return d>.001?{x:a.x+(t.x-a.x)*l/d,y:a.y+(t.y-a.y)*l/d}:point(t);}):foes;for(const aim of aims){const c=choice(unit,skill,aim,ctx);if(!c.valid)continue;const list=targets(unit,skill,c.point,foes,ctx)||[aim];if(!list.length||castReason(unit,skill,list,{...ctx,castPoint:c.point}))continue;let score=0,kills=0;for(const t of list){const q=C.previewAttack(unit,t,skill,ctx),value=(q.min+q.max)/2;score+=R.hitChance(unit,t)*Math.min(value,t.hp+(t.shield||0))/Math.max(7,R.effectiveStat(unit,'strength'))*10;if(value>=t.hp+(t.shield||0))kills++;}if(skill.psychicForce&&list[0]){const t=list[0],options={actors:all(ctx),terrainFree:p=>ctx.terrainFree?.(p,t)!==false},plan=(skill.forceMode==='pull'?C.pullPath:C.knockbackPath)(a,t,1.5,options);score+=(distance(unit,t)-distance(unit,plan.point))*(unit.hp<unit.maxhp*.35?-1:1)*2;}score+=kills*6;score-=C.skillCost(unit,skill)/Math.max(1,unit.mana)*2;const plan={skill:{...skill,castOrigin:point(sourcePoint(unit,skill))},point:c.point,targets:list,target:list[0],score,kills};if(scorePlan)plan.score=scorePlan(plan,unit);if(!best||plan.score>best.score)best=plan;}}}return best;}
function supportPlan(unit,units,foes,attack,ctx){
 let best=null;
 const near=foes.some(t=>distance(unit,t)<6),a=anchor(unit);
 for(const skill of unit.kit||[]){
  if(!skill||skill.activation==='passive'||R.damageTypeOf(skill)||!root.RemnantNPCSkills.usable(unit,skill))continue;
  // Use the same endpoint as a manual cast, before swap can move the sword.
  const pick=choice(unit,skill,null,ctx);
  if(!pick?.valid)continue;
  let value=0;
  if(skill.psychicSwap&&a&&foes.some(t=>distance(a,t)<distance(unit,t)-.5))value=5;
  if(skill.psychicWard&&!live(unit.buffs.swordWard)&&units.some(t=>t.hp>0&&t.team===unit.team&&distance(a,t)<=2))value=near?6:0;
  if(skill.buffs?.some(b=>!live(unit.buffs[b.type])))value=near?5:0;
  if(value&&(!best||value>best.value))best={skill,target:unit,point:pick.point,value};
 }
 return best;
}
function body(skill,stats){if(!skill.psychicKit)return '';const ref=t=>R.effectNameHTML({type:t},stats),pct=n=>R.round2(n*100),out=[];if(skill.buffs?.some(b=>b.type==='goldMane')){const b=skill.buffs.find(b=>b.type==='goldMane');out.push(`Tâm Kiếm trong 2m: bị đánh mất Máu có ${b.chance}% hồi ${b.energy} Năng lượng, tối đa một lần thành công mỗi lượt.`);}
 if(skill.psychicFollow)out.push(`Đánh thường từ ${skill.sourceMode==='anchor'?ref('psychicSword'):'Cynthia'} với ${pct(skill.psychicScale)}% sát thương Sư Hồng Kiếm.`);else if(skill.psychicBasic)out.push(`Nội tại — ${ref('psychicSword')}: bắt đầu trận có một kiếm, tồn tại suốt trận.<br>Điều khiển kiếm trong 4m. Kỹ năng chọn nguồn từ Cynthia gọi kiếm về; từ kiếm giữ nguyên vị trí.`);else if(skill.psychicOrigin)out.push(`Chọn nguồn Cynthia hoặc ${ref('psychicSword')}. Đánh từ Cynthia gọi kiếm về sau đòn.`);if(skill.psychicForce)out.push(`Từ ${ref('psychicSword')}, đánh trúng kéo địch về cách kiếm 1.5m hoặc đẩy ra xa 1.5m.`);if(skill.psychicSwap)out.push(`Đổi vị trí với ${ref('psychicSword')} trong 4m.`);if(skill.passive?.psychicThread){const p=skill.passive.psychicThread;out.push(`Tơ nối Cynthia và ${ref('psychicSword')} trong 4m.<br>Địch đầu tiên di chuyển qua chịu sát thương Phép bằng ${pct(p.health)}% Máu tối đa; ${p.chance}% gây ${ref('slow')} 30% trong 1 lượt. Tơ hồi sau 4 lượt.`);}if(skill.psychicCircles){const p=skill.psychicCircles;out.push(`Xoay kiếm quanh bản thân. ${ref('psychicSword')} trong 2m xoay thêm một vòng, gây ${pct(p.power)}% sát thương.<br>Trúng cả hai vòng: ${ref('armorBreak')} ${pct(p.armor)}% trong 2 lượt và hồi ${pct(p.heal)}% Máu đã mất một lần.`);}if(skill.psychicWard)out.push(`Tạo vùng R2m theo ${ref('psychicSword')} trong ${skill.psychicWard.turns} lượt. Đồng minh bên trong giảm ${pct(skill.psychicWard.power)}% sát thương nhận.`);if(skill.passive?.psychicBloodlion)out.push(`Sau khi Cynthia hoặc ${ref('psychicSword')} gây sát thương trực tiếp, dùng Bonus Action trong lượt để đánh thường từ nguồn còn lại với ${pct(skill.passive.psychicBloodlion)}% sát thương Sư Hồng Kiếm. Hồi 2 lượt.<br>Hai nguồn cùng đánh trúng một địch trong lượt: đòn thứ hai tăng 10/20/30% sát thương khi địch mất ít nhất 25/50/75% Máu. Mỗi địch một lần mỗi lượt.`);if(skill.psychicDash)out.push(`Cho ${ref('psychicSword')} lướt tối đa ${R.round2(skill.range)}m, chém địch dọc đường.`);if(skill.psychicConfluence)out.push(`Tấn công dải rộng 1m giữa Cynthia và ${ref('psychicSword')}. Mỗi địch trúng thêm tăng 10% sát thương cho cả dải.`);if(skill.psychicDisarm)out.push(`Đánh trúng: ${skill.psychicDisarm}% gây ${ref('disarm')} 1 lượt. Tăng thêm 15 điểm % nếu mục tiêu cách cả hai nguồn tối đa 2m.`);if(skill.passive?.psychicPride){const p=skill.passive.psychicPride;out.push(`Kỹ năng đổi vị trí ${ref('psychicSword')} nhận ${ref('lionPride')} trong 2 lượt: +${p.critChance} điểm % Tỉ lệ chí mạng và +${p.critDamage} điểm % Sát thương chí mạng.<br>Nội tại hồi 4 lượt sau khi buff hết.`);}return out.map(t=>'<p>'+t+'</p>').join('');}
function guardMultiplier(){return 1;}function guard(){return 1;}function isPincer(){return false;}function wireReason(){return 'Sợi Tơ Không Gian là nội tại.';}function severReason(unit,ctx){return reason(unit,{psychicKit:1,psychicConfluence:true},ctx);}
function drawChoice(g,unit,skill,pending,hover,S,ctx){if(skill?.swordMove){drawCommand(g,unit,pending?.point||hover,S,ctx);return true;}if(!skill?.psychicKit)return false;const a=anchor(unit),origin=sourcePoint(unit,skill),p=pending?.point||hover;g.save();g.strokeStyle='#c8b2ff99';g.fillStyle='#c2a0f522';g.lineWidth=1.5;const circle=(o,r)=>{if(!o)return;g.beginPath();g.arc(o.x*S,o.y*S,r*S,0,Math.PI*2);g.fill();g.stroke();};if(skill.psychicForce&&pending?.target&&origin){const to=pending.target,plan=skill.forceMode==='pull'?C.pullPath(origin,to,1.5,ctx):C.knockbackPath(origin,to,1.5,ctx);g.beginPath();g.moveTo(to.x*S,to.y*S);g.lineTo(plan.point.x*S,plan.point.y*S);g.stroke();circle(plan.point,.2);}if(skill.psychicSwap){circle(unit,.35);circle(a,.35);}if(skill.psychicCircles){
 for(const {kind,origin,radius} of pincerCircles(unit,skill)){
  const color=kind==='self'?'#ffcc71':'#af95ff';
  g.strokeStyle=color+'ed';g.fillStyle=color+'24';
  circle(origin,radius);
 }
}else if(skill.psychicWard)circle(a,skill.psychicWard.radius);else if(skill.psychicConfluence||skill.psychicDash){const c=skill.psychicDash&&p?dashPlan(unit,skill,p,ctx):null,from=skill.psychicDash?a:unit,to=c?.point||a;if(from&&to){g.save();g.translate(from.x*S,from.y*S);g.rotate(Math.atan2(to.y-from.y,to.x-from.x));g.beginPath();g.rect(0,-S/2,distance(from,to)*S,S);g.fill();g.stroke();g.restore();if(c)circle(to,.2);}if(skill.psychicDash)circle(a,skill.range);}else{if(skill.range)circle(origin,skill.range);if(skill.shape==='cone'&&origin&&p){g.save();g.translate(origin.x*S,origin.y*S);g.rotate(Math.atan2(p.y-origin.y,p.x-origin.x));g.beginPath();g.moveTo(0,0);g.arc(0,0,(skill.length||skill.range)*S,-skill.angle/2,skill.angle/2);g.closePath();g.fill();g.stroke();g.restore();}}g.restore();return true;}
function draw(g,units,now,S,controlled,skill,pending,ctx){
 const V=root.RemnantVFX,swords=[];
 for(const u of units){
  const a=anchor(u);if(!a)continue;
  const motion=u.psychicMotion,t=motion&&!V.reduced()?Math.min(1,Math.max(0,(now-motion.start)/motion.duration)):1;
  const shown=t<1?{x:motion.from.x+(motion.to.x-motion.from.x)*t*t*(3-2*t),y:motion.from.y+(motion.to.y-motion.from.y)*t*t*(3-2*t)}:a;
  const ward=u.buffs.swordWard;
  if(live(ward)){
   g.save();g.translate(shown.x*S,shown.y*S);
   const r=ward.radius*S;
   g.strokeStyle='#99dbffbb';g.fillStyle='#729bff21';g.lineWidth=1.8;
   g.beginPath();g.arc(0,0,r,0,Math.PI*2);g.fill();g.stroke();
   g.rotate(V.reduced()?0:now/4700);g.strokeStyle='#d5b7ffb0';
   for(let i=0;i<12;i++){
    g.rotate(Math.PI/6);g.beginPath();g.arc(0,0,r-6,.045,.478);g.stroke();
    g.beginPath();g.moveTo(r-2,0);g.lineTo(r-10,4);g.lineTo(r-16,0);g.lineTo(r-10,-4);g.closePath();g.stroke();
   }
   g.restore();
  }
  const w=wire(u,ctx);if(w)V.drawPsychicWire(g,{...w,b:point(shown)},now,S);
  const selected=u===controlled&&(skill?.swordMove||skill?.psychicKit&&sourcePoint(u,skill)===a);
  // Sort the blade with actors at its interpolated feet. Wards and wires stay on the floor.
  swords.push({x:shown.x,y:shown.y,selected,available:!!usableAnchor(u)});
 }
 return swords;
}
root.RemnantPsychic={commandReason,commandChoice,command,commandRange,followSkill,followModes,anchor,usableAnchor,sourcePoint,beginBattle,create,restoreActor,consume,moved,recall,reason,choice,dashPlan,targets,castReason,previewSkill,release,prepareHit,hitPlans,onHit,extraHit,afterCast,utility,expire,sync,beginTurn,protection,received,segmentHit,wire,triggerWires,previewAttack,previewExtra,attackPlan,supportPlan,body,draw,drawChoice,guardMultiplier,guard,isPincer,wireReason,swapReason,severReason,basicDescription:()=>''};
})(globalThis);
