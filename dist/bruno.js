(function(root){
'use strict';
const R=root.RemnantRules,C=root.RemnantCombat,E=root.RemnantEffects;
const all=ctx=>typeof ctx?.actors==='function'?ctx.actors():ctx?.actors||[],distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),roll=ctx=>(ctx.random||Math.random)()*100;
const fx=(ctx,source,target,key)=>ctx.emit?.('companionSkillFX',{source,target,skill:{id:'bruno-'+key,ownerId:'bruno'},phase:'impact'});
const direct=skill=>!!R.damageTypeOf(skill)&&skill.kind!=='trap'&&!skill.brunoIndirect;
const single=skill=>direct(skill)&&!R.isArea(skill);
const hostile=skill=>skill.activation!=='item'&&!skill.brunoIndirect&&skill.type!=='reaction'&&(!!R.damageTypeOf(skill)||!!skill.casterField||skill.kind==='enemy'||skill.aura&&E.DEFINITIONS[skill.aura.type]?.polarity==='negative');
function onDodge(unit,ctx){
 if(!unit.passives.hookOpportunity||R.cooldownRemaining(unit.passiveCooldowns.hookOpportunity,unit.turnCount))return;
 const nodes=root.RemnantCompanions.nodesFor('bruno');
 const cooling=nodes.filter(n=>n.activation==='active'&&R.cooldownRemaining(unit.cooldowns[n.id],unit.turnCount)>0);
 if(!cooling.length)return;
 const skill=cooling.length===1?cooling[0]:cooling[R.rollInt(0,cooling.length-1,ctx.random)];
 const cd=unit.cooldowns[skill.id];
 // The displayed count is capped by duration on the turn the skill was cast.
 cd.readyTurn--;
 cd.duration--;
 const passive=nodes.find(n=>n.id==='bruno-opportunity');
 unit.passiveCooldowns.hookOpportunity=R.createCooldown(unit.turnCount,passive.get(1).cd);
 fx(ctx,unit,unit,'opportunity');
 ctx.log?.(`${unit.name} · ${passive.name} giảm 1 lượt hồi chiêu của ${skill.name}.`);
}
function stat(unit,key,value){const s=unit.statuses||{},b=unit.buffs||{};if(key==='accuracy'){const loss=Math.max(s.brunoIntimidate?.accuracy||0,s.brunoBlur?.accuracy||0);if(loss)value=Math.max(1,value-loss);}if(key==='speed'&&s.brunoIntimidate)value*=.75;if(key==='armor'&&s.brunoShatter)value*=1-s.brunoShatter.power;if(key==='evasion'&&s.brunoShatter)value=Math.max(0,value-s.brunoShatter.evasion);if(key==='strength'&&b.brunoVictory)value*=1+b.brunoVictory.power;if(key==='armorPenetration')value+=b.brunoPierce?.amount||0;return value;}
function skillFor(unit,skill){if(!skill||skill.brunoRangeFor===unit?.id||!unit?.statuses?.brunoBlur||!hostile(skill)||!skill.range||skill.kind==='self'&&!skill.shape)return skill;return {...skill,brunoRangeFor:unit.id,range:skill.range<1.5?skill.range:Math.max(1.5,skill.range*(1-unit.statuses.brunoBlur.power))};}
function singleReason(source,skill,target){const t=source?.statuses?.brunoTaunt;if(!t||!hostile(skill)||R.isArea(skill)||!target)return '';return target.id!==t.sourceId?'Khiêu Khích: chỉ có thể tấn công '+(t.sourceName||'Bruno de la Fluente')+'.':'';}
function castReason(source,raw,targets=[],ctx={}){if(!source||!raw)return '';const skill=skillFor(source,raw),taunt=source.statuses?.brunoTaunt;
 if(!hostile(skill))return '';
 if(!R.isArea(skill)){for(const target of targets){const reason=singleReason(source,skill,target);if(reason)return reason;if(taunt&&target&&(distance(source,target)>skill.range+1e-6||ctx.lineClear&&!skill.overWalls&&!ctx.lineClear(source,target)))return 'Khiêu Khích: người đặt dấu ngoài tầm hoặc bị che khuất.';if(source.statuses.brunoBlur&&target&&distance(source,target)>skill.range+1e-6)return 'Nhược Thị: mục tiêu ngoài tầm '+R.round2(skill.range)+' m.';}return '';}
 if(source.statuses.brunoBlur&&(skill.kind!=='self'||skill.shape)&&ctx.castPoint&&distance(source,ctx.castPoint)>skill.range+1e-6)return 'Nhược Thị: tâm vùng ngoài tầm '+R.round2(skill.range)+' m.';
 if(!taunt)return '';const owner=all(ctx).find(a=>a.id===taunt.sourceId&&a.hp>0);if(!owner)return '';
 const point=skill.kind==='self'&&!skill.shape?source:ctx.castPoint||targets[0];
 return point&&R.affected(skill,source,point,[owner]).length&&(!ctx.lineClear||skill.overWalls||ctx.lineClear(source,owner))?'':'Khiêu Khích: vùng tấn công phải bao gồm '+owner.name+'.';
}
// Reserve each observer's check at cast start; the result is only applied at cast completion.
function beginCast(source,skill,ctx){const scope={source,skill,observers:[],finished:false};if(skill.activation==='item'||skill.activation==='passive'||skill.id==='move'||skill.type==='reaction'||skill.brunoIndirect||root.RemnantMind?.skillReason(source,skill)||(skill.id==='attack'&&source.statuses.disarm))return scope;
 for(const owner of all(ctx)){const p=owner.passives?.brunoPressure;if(owner.hp<=0||source.hp<=0||source.team===owner.team||!p||distance(owner,source)>p.radius+1e-9)continue;const turns=owner.brunoPressureChecks||(owner.brunoPressureChecks={});if(turns[source.id]===source.turnCount)continue;turns[source.id]=source.turnCount;scope.observers.push({owner,...p});}return scope;}
function finishCast(scope,ctx){if(!scope||scope.finished)return;scope.finished=true;for(const {owner,chance,accuracy}of scope.observers){if(owner.hp<=0||scope.source.hp<=0)continue;if(roll(ctx)<chance&&C.applyEffect(owner,scope.source,{type:'brunoIntimidate',turns:1,durationClock:'target',accuracy},ctx,{roll:false})){fx(ctx,owner,scope.source,'pressure');ctx.log?.(`${owner.name}: Thị Uy làm giảm Chính xác và Tốc độ của ${scope.source.name}.`);}}}
function tauntBonus(source,target,skill){const t=target?.statuses?.brunoTaunt;return single(skill)&&t?.sourceId===source.id&&source.brunoTauntHitTurn!==source.turnCount?Math.max(0,Math.min((target.maxhp-target.hp)*t.missingRatio,R.effectiveStat(source,'strength')*.25)):0;}
function openingIgnore(source,target,skill){const mark=target?.statuses?.brunoOpening;if(!single(skill)||!mark||source.id===mark.sourceId||source.team!==mark.sourceTeam)return 0;const range=R.damageRange(skill,source,target),secondary=!skill.memoryCopy&&skill.secondary?.type==='physical'?R.coefficient(skill.secondary.min,source)+R.coefficient(skill.secondary.max,source):0;return range.min.physical+range.max.physical+secondary+R.foodAttackBonus(source,target,skill).physical>0?mark.power:0;}
function hitPrep(source,target,skill,ctx,{reaction=false}={}){if(!single(skill))return {};const bonus=reaction?0:tauntBonus(source,target,skill),ignore=openingIgnore(source,target,skill);if(!reaction&&target.statuses.brunoTaunt?.sourceId===source.id&&source.brunoTauntHitTurn!==source.turnCount)source.brunoTauntHitTurn=source.turnCount;if(ignore){delete target.statuses.brunoOpening;fx(ctx,source,target,'opening');ctx.log?.(`${source.name} tận dụng Sơ Hở, bỏ qua thêm ${R.round2(ignore*100)}% Giáp.`);}return {bonus,ignore};}
function defeated(target,killer,ctx){const mark=target.statuses?.brunoTaunt;if(!mark||!killer||killer.id!==mark.sourceId||killer.hp<=0)return;C.applyEffect(killer,killer,{type:'brunoVictory',turns:1,permanent:true,displayCount:'∞',durationLabel:'Đến hết trận',power:mark.killPower},ctx,{roll:false});fx(ctx,killer,killer,'taunt');ctx.log?.(`${killer.name} hạ ${target.name}: tăng ${R.round2(mark.killPower*100)}% Sức mạnh đến hết trận.`);}
function clearShields(target,ctx){const amount=target.shield;target.shield=0;delete target.buffs.ironAegis;for(const [key,b]of Object.entries(target.buffs))if(key==='shield'||key.startsWith('shield:')||b?.type==='shield'||b?.foodShield){if(b.foodShield){b.amount=0;}else delete target.buffs[key];}ctx.emit?.('shieldBreak',{target,amount});return amount;}
function afterHit(source,target,skill,ctx,{critical=false,reaction=false}={}){
 if(skill.brunoSiphon&&source.hp>0){const amount=Math.max(0,Math.min(skill.brunoSiphon,target.mana,source.maxMana-source.mana));target.mana=R.round2(target.mana-amount);const gained=C.restoreEnergy(source,amount,ctx);ctx.log?.(`${source.name} đoạt ${R.round2(gained)} Năng lượng từ ${target.name}.`);if(gained>0)fx(ctx,source,target,'siphon');}
 if(skill.brunoSmoke&&source.hp>0){const f={...skill.brunoSmoke,x:target.x,y:target.y,expires:source.turnCount+skill.brunoSmoke.turns,inside:new Set()};(source.brunoClouds||(source.brunoClouds=[])).push(f);if(source.brunoClouds.length>8)source.brunoClouds.shift();sync(ctx);ctx.log?.(`${skill.name}: mây Nhược Thị xuất hiện trong 2 lượt.`);}
 if(skill.brunoShatter&&target.hp>0&&roll(ctx)<skill.brunoShatter.chance){clearShields(target,ctx);C.applyEffect(source,target,{type:'brunoShatter',turns:1,durationClock:'target',power:skill.brunoShatter.power,evasion:skill.brunoShatter.evasion},ctx,{roll:false});fx(ctx,source,target,'shatter');ctx.log?.(`${source.name} phá toàn bộ Khiên Ảo còn lại của ${target.name}.`);}
 if(critical&&single(skill)&&source.passives?.brunoOpening&&source.brunoOpeningTurn!==source.turnCount){source.brunoOpeningTurn=source.turnCount;if(target.hp>0)C.applyEffect(source,target,{type:'brunoOpening',turns:1,power:source.passives.brunoOpening},ctx,{roll:false});fx(ctx,source,target,'opening');}
}
function intercept(source,target,skill,ctx,castState,{reaction=false}={}){const buff=target.buffs.brunoRiposte;if(!buff||reaction||skill.brunoIndirect||source.team===target.team||!single(skill))return null;const tried=castState.brunoRiposteTried||(castState.brunoRiposteTried=new Set());if(tried.has(target.id))return null;tried.add(target.id);if(roll(ctx)>=buff.chance)return null;return {source,target,buff,amount:0};}
function finishIntercept({source,target,buff,amount},ctx){const raw=amount*buff.reflect;if(source.hp>0&&raw>0){const part={physical:raw},n=R.finalDamageRange({min:part,max:part},target,source).min;C.damage(source,n,{source:target,type:'physical',effect:'brunoRiposte'},ctx);}if(target.hp>0){C.restoreEnergy(target,buff.energy,ctx);C.applyEffect(target,target,{type:'brunoPierce',turns:2,amount:buff.penetration},ctx,{roll:false});}fx(ctx,target,source,'riposte');ctx.log?.(`${target.name} chặn bằng Đoạt Kích, phản ${R.round2(raw)} sát thương Vật lý trước Giáp.`);ctx.emit?.('parry',{source:target,target:source,amount});}
function beginTurn(unit,ctx){for(const target of all(ctx))if(target.statuses?.brunoOpening?.sourceId===unit.id)delete target.statuses.brunoOpening;sync(ctx,{start:unit});}
function endTurn(unit,ctx){if(unit.brunoClouds)unit.brunoClouds=unit.brunoClouds.filter(f=>unit.turnCount<f.expires);sync(ctx);}
function sync(ctx,{start=null,moved=null,from=null}={}){const units=all(ctx);for(const target of units){const mark=target.statuses?.brunoTaunt;if(mark&&!units.some(u=>u.id===mark.sourceId&&u.hp>0))delete target.statuses.brunoTaunt;}
 for(const owner of units)for(const cloud of owner.brunoClouds||[])for(const unit of units){const eligible=unit.hp>0&&unit.team!==owner.team,inside=eligible&&distance(cloud,unit)<=cloud.radius+1e-9,was=cloud.inside.has(unit.id);let crossed=false;
  if(eligible&&moved===unit&&from){const dx=unit.x-from.x,dy=unit.y-from.y,len=dx*dx+dy*dy,t=len?Math.max(0,Math.min(1,((cloud.x-from.x)*dx+(cloud.y-from.y)*dy)/len)):0;crossed=distance(cloud,{x:from.x+t*dx,y:from.y+t*dy})<=cloud.radius+1e-9;}
  if(inside)cloud.inside.add(unit.id);else cloud.inside.delete(unit.id);
  if((inside||crossed)&&(!was||start===unit))C.applyEffect(owner,unit,{type:'brunoBlur',turns:2,durationClock:'target',expireThisTargetTurn:start===unit,power:cloud.power,accuracy:cloud.accuracy},ctx,{roll:false});
 }}
function aiValue(source,target,skill){if(skill.brunoSiphon)return Math.min(skill.brunoSiphon,target.mana,source.maxMana-source.mana+(skill.cost||0))*.35;if(skill.aura?.type==='brunoTaunt')return target.statuses.brunoTaunt?.sourceId===source.id?-8:8;if(skill.brunoSmoke)return target.statuses.brunoBlur?-1:4;if(skill.brunoShatter)return 3+Math.min(12,target.shield/Math.max(1,R.effectiveStat(source,'strength')));return 0;}
function effectDescription(type){return {brunoIntimidate:'Giảm Chính xác và Tốc độ di chuyển. Không cộng giảm Chính xác với Nhược Thị.',brunoBlur:'Giảm tầm chọn đòn tấn công và Chính xác. Rời mây vẫn giữ hiệu ứng; áp lại làm mới thời hạn.',brunoTaunt:'Chỉ được tấn công người đặt dấu; vùng tấn công phải bao gồm người đó. Vẫn được di chuyển và dùng kỹ năng hỗ trợ.',brunoVictory:'Tăng Sức mạnh đến hết trận, không cộng dồn.',brunoOpening:'Đồng minh khác tận dụng ở đòn Vật lý trực tiếp đơn mục tiêu đánh trúng kế tiếp. Hết ở đầu lượt Bruno de la Fluente.',brunoShatter:'Giảm Giáp và Né tránh sau cú chém Phá Thế.',brunoRiposte:'Có xác suất chặn riêng một hit trực tiếp đơn mục tiêu và phản sát thương Vật lý. Không tính là né.',brunoPierce:'Tăng Xuyên Giáp sau khi chặn bằng Đoạt Kích. Chỉ làm mới, không cộng dồn.'}[type];}
function body(skill,stats){const out=[],ref=type=>R.effectNameHTML({type},stats),pct=x=>R.round2(x*100);
 if(skill.brunoSiphon)out.push(`Đánh trúng cướp tối đa ${skill.brunoSiphon} Năng lượng hiện tại của mục tiêu để hồi cho Bruno de la Fluente.`);
 if(skill.passive?.brunoPressure){const p=skill.passive.brunoPressure;out.push(`Kẻ địch đánh thường hoặc dùng kỹ năng trong ${p.radius}m quanh Bruno de la Fluente có ${p.chance}% nhận ${ref('brunoIntimidate')} trong 1 lượt: giảm ${p.accuracy} Chính xác và 25% Tốc độ.<br>Mỗi kẻ địch kiểm tra một lần mỗi lượt.`);}
 if(skill.aura?.type==='brunoTaunt'){const t=skill.aura;out.push(`${t.chance}% gây ${ref('brunoTaunt')} trong ${t.turns} lượt, giảm ${pct(t.power)}% sát thương mục tiêu gây ra.<br>Mỗi lượt, đòn trực tiếp đầu tiên của Bruno de la Fluente gây thêm sát thương Vật lý bằng ${pct(t.missingRatio)}% Máu đã mất của mục tiêu, tối đa ${R.skillDamageHTML('physical',.25*R.effectiveStat(stats,'strength'),.25*R.effectiveStat(stats,'strength'))}.<br>Hạ mục tiêu nhận ${ref('brunoVictory')}: tăng ${pct(t.killPower)}% Sức mạnh đến hết trận, không cộng dồn.`);}
 if(skill.brunoSmoke){const f=skill.brunoSmoke;out.push(`Đánh trúng tạo mây khói R${f.radius}m trong ${f.turns} lượt. Địch trong mây nhận ${ref('brunoBlur')} trong 2 lượt: giảm ${pct(f.power)}% tầm tấn công, tối thiểu 1.5m, và ${f.accuracy} Chính xác.<br>${ref('brunoIntimidate')} và ${ref('brunoBlur')} chỉ áp dụng mức giảm Chính xác cao hơn.`);}
 if(skill.passive?.brunoOpening)out.push(`Chí mạng đơn mục tiêu đặt ${ref('brunoOpening')} đến lượt Bruno de la Fluente kế tiếp, tối đa một lần mỗi lượt.<br>Đòn Vật lý đơn mục tiêu tiếp theo của đồng minh khác bỏ qua thêm ${pct(skill.passive.brunoOpening)}% Giáp và tiêu dấu khi trúng.`);
 if(skill.brunoShatter){const s=skill.brunoShatter;out.push(`Đánh trúng có ${s.chance}% phá hết ${ref('shield')} còn lại và gây ${ref('brunoShatter')} trong 1 lượt: giảm ${pct(s.power)}% Giáp và ${s.evasion} Né tránh.`);}
 const p=skill.buffs?.find(b=>b.type==='brunoRiposte');if(p)out.push(`Nhận ${ref('brunoRiposte')} trong ${p.turns} lượt: ${p.chance}% chặn một hit trực tiếp đơn mục tiêu và phản ${R.skillValue('physical',pct(p.reflect)+'% sát thương Vật lý')}.<br>Chặn thành công hồi ${p.energy} Năng lượng và nhận ${ref('brunoPierce')}, tăng ${p.penetration} điểm % Xuyên Giáp trong 2 lượt. Mỗi lần thi triển của địch chỉ thử chặn một hit.`);
 return out.map(t=>'<p>'+t+'</p>').join('');}
function draw(g,ctx,S,now){
 const time=root.RemnantVFX?.reduced?.()?0:now/4300;
 for(const owner of all(ctx))for(const f of owner.brunoClouds||[]){
  const x=f.x*S,y=f.y*S,r=f.radius*S;
  g.save();g.translate(x,y);g.beginPath();g.arc(0,0,r,0,Math.PI*2);
  g.fillStyle='#192f4d66';g.fill();g.strokeStyle='#bbdfffaa';g.lineWidth=1.5;g.stroke();g.clip();
  for(let i=0;i<19;i++){
   const a=i*2.4+time*(i%2?1:-1),d=(.13+.14*(i%6))*r;
   const u=Math.cos(a)*d,v=Math.sin(a)*d;
   const mist=g.createRadialGradient(u,v,0,u,v,r*.53);
   if(!mist?.addColorStop)continue;
   mist.addColorStop(0,i%2?'#abc4ec63':'#e0edff4a');mist.addColorStop(1,'#899fda00');
   g.fillStyle=mist;g.fillRect(u-r*.54,v-r*.54,r*1.08,r*1.08);
  }
  g.restore();
 }
}
function renderFX(g,e,p,S){if(!e.brunoExtra)return;const key=e.brunoExtra,a={x:e.a.x*S,y:e.a.y*S-32},b={x:e.b.x*S,y:e.b.y*S-32},travel=e.phase==='travel',cast=e.phase==='cast',x=cast?a.x:travel?a.x+(b.x-a.x)*p:b.x,y=cast?a.y:travel?a.y+(b.y-a.y)*p:b.y,k=root.RemnantVFX?.reduced?.()?.75:Math.sin(Math.PI*p);g.save();g.translate(x,y);g.globalAlpha*=k*.9;g.lineWidth=2;g.lineCap='round';g.strokeStyle='#edcf86';g.fillStyle='#bce6ff';
 const ring=(r,from=0,to=Math.PI*2)=>{g.beginPath();g.arc(0,0,r,from,to);g.stroke();};
 if(key==='siphon'){for(let i=0;i<6;i++){const t=(p+i/6)%1,dx=(a.x-b.x)*t,dy=(a.y-b.y)*t;g.fillStyle=i%2?'#efcf85':'#80ccf7';g.beginPath();g.moveTo(dx,dy-4);g.lineTo(dx+3,dy);g.lineTo(dx,dy+4);g.lineTo(dx-3,dy);g.closePath();g.fill();}ring(16+12*p,-2.7,-.3);}
 else if(key==='pressure'){for(let i=0;i<3;i++){g.globalAlpha=k*(.65-i*.15);ring(12+9*i+8*p);}g.beginPath();g.moveTo(-16,0);g.quadraticCurveTo(0,-15,16,0);g.quadraticCurveTo(0,15,-16,0);g.stroke();g.fillRect(-2,-5,4,10);}
 else if(key==='taunt'||key==='opening'){ring(22+5*p);g.rotate(key==='taunt'?Math.PI/4:0);for(let i=0;i<4;i++){g.rotate(Math.PI/2);g.beginPath();g.moveTo(12,0);g.lineTo(30,0);g.moveTo(24,-4);g.lineTo(30,0);g.lineTo(24,4);g.stroke();}g.strokeStyle=key==='taunt'?'#d37a83':'#fff0ba';ring(12);}
 else if(key==='feint'){g.fillStyle='#97adca55';for(let i=0;i<7;i++){const angle=i*Math.PI*2/7;g.beginPath();g.ellipse(Math.cos(angle)*(10+20*p),Math.sin(angle)*(6+12*p),15+8*p,9+5*p,angle*.2,0,Math.PI*2);g.fill();}g.strokeStyle='#e2e9ed';for(let i=0;i<4;i++){g.rotate(Math.PI/2);g.beginPath();g.moveTo(5,-2);g.lineTo(17,-5);g.lineTo(10,4);g.stroke();}}
 else if(key==='shatter'){g.strokeStyle='#8dcff4';for(let i=0;i<8;i++){const angle=i*Math.PI/4,r=12+28*p;g.save();g.rotate(angle);g.beginPath();g.moveTo(r,0);g.lineTo(r+9,-5);g.lineTo(r+5,7);g.closePath();g.stroke();g.restore();}g.strokeStyle='#ffe0a0';g.beginPath();g.moveTo(-25,22);g.lineTo(26,-26);g.stroke();}
 else if(key==='riposte'){g.lineWidth=3;ring(25,-2.8,.4);g.strokeStyle='#a8defb';g.beginPath();g.moveTo(-24,18);g.quadraticCurveTo(7,-20,28,-17);g.moveTo(-17,-23);g.lineTo(19,24);g.stroke();for(let i=0;i<8;i++){g.rotate(Math.PI/4);g.strokeStyle='#f5d58c';g.beginPath();g.moveTo(9+10*p,0);g.lineTo(16+14*p,0);g.stroke();}}
 g.restore();}
root.RemnantBruno={onDodge,stat,skillFor,singleReason,castReason,beginCast,finishCast,tauntBonus,openingIgnore,hitPrep,afterHit,defeated,intercept,finishIntercept,beginTurn,endTurn,sync,aiValue,effectDescription,body,draw,renderFX};
})(globalThis);
