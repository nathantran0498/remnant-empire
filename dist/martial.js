(function(root){
'use strict';
const R=root.RemnantRules,C=root.RemnantCombat,E=root.RemnantEffects;
const COMBO_COOLDOWN=2;
const all=ctx=>typeof ctx.actors==='function'?ctx.actors():ctx.actors||[],distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),random=ctx=>ctx.random||Math.random;
const descriptions={
 combination:['Liên Kích','positive','Cho phép dùng Bonus Action còn lại để đánh thường thêm sau khi đòn dùng Action gây sát thương thành công trong lượt.'],bloodPact:['Hấp Huyết','positive','Tăng Hút máu toàn phần và Giảm thương.'],battleRage:['Cuồng Nộ','positive','Tăng Sức mạnh và Sát thương chí mạng.'],thunderBreak:['Lôi Phá','negative','Giảm Giáp và Né tránh.'],ascendance:['Thiên Địa Quyết','positive','Tăng Sức mạnh, Chính xác, Tỉ lệ chí mạng và Sát thương chí mạng.'],ironAegis:['Hộ Thể Cương Khí','positive','Lớp Khiên Ảo phát nổ gây sát thương Phép quanh người tạo khi bị sát thương phá vỡ. Hết thời hạn không phát nổ.'],guardianSeal:['Hộ Pháp','positive','Tăng Giáp và Né tránh.'],holyEdict:['Định Ấn','negative','Đòn đánh tiếp theo của đồng minh người đặt dấu được tăng Chính xác và chắc chắn chí mạng nếu trúng. Người đặt dấu không tiêu hao dấu.'],pureLight:['Tịnh Quang','positive','Tăng Giảm thương và ngăn nhận mới mọi hiệu ứng bất lợi.'],sunlightWard:['Phổ Chiếu','positive','Tăng Giáp, Kháng phép và Né tránh.'],celestialDome:['Cửu Thiên Hộ Giá','positive','Vùng bảo hộ cố định giảm sát thương nhận vào cho đồng minh bên trong từ kẻ địch bên ngoài vùng. Không giảm sát thương có nguồn nằm trong vùng.'],dragonAftershock:['Dư Chấn','positive','Vùng cố định gây sát thương Phép lên kẻ địch bên trong vào đầu lượt kế tiếp của người tạo, kèm xác suất Mất Thăng Bằng.'],shortSight:['Cận Thị','negative','Giảm tầm đánh thường và kỹ năng, không giảm dưới tầm cận chiến. Không giảm bán kính vùng ảnh hưởng.'],celestialStep:['Thiên Cơ','positive','Tăng Xuyên Giáp và Tỉ lệ chí mạng theo số lớp; tồn tại đến hết trận.'],executionStep:['Hư Vô Bộ Pháp','positive','Đòn đánh tiếp theo chắc chắn chí mạng và gây thêm sát thương Chuẩn nếu mục tiêu dưới ngưỡng Máu. Tiêu hao khi tung đòn, kể cả bị né.'],mortalWound:['Trọng Thương','negative','Giảm lượng hồi Máu và Khiên Ảo nhận vào, tăng sát thương nhận vào.'],deathSeal:['Tuyệt Mệnh','negative','Người đặt dấu bỏ qua một phần Né tránh của mục tiêu. Tích trữ một phần sát thương thực vào Máu từ mọi nguồn; khi hết thời hạn, phát nổ gây sát thương Phép.']
};
for(const [type,[name,polarity]]of Object.entries(descriptions))E.DEFINITIONS[type]={name,polarity};
const describe=E.describe,details=E.details,info=E.info;E.info=spec=>({...info(spec),description:E.describe(spec)});
E.describe=spec=>{const type=typeof spec==='string'?spec:spec.type;return descriptions[type]?.[2]||describe(spec);};
E.details=spec=>{const e=E.resolve(spec);if(e.food||e.type==='factoryWard')return details(spec);const labels=root.RemnantProgression.labels,pct=x=>R.round2(x*100)+'%',parts=[];for(const [k,v]of Object.entries(e.statFlat||{}))parts.push('+'+(root.RemnantProgression.RATE_KEYS.has(k)?v.toFixed(1)+'%':R.round2(v))+' '+labels[k]);for(const [k,v]of Object.entries(e.statPercent||{}))parts.push((v<0?'−':'+')+pct(Math.abs(v))+' '+labels[k]);if(parts.length)return parts.join(' · ');
 if(e.type==='ironAegis')return Math.floor(e.remaining)+' Khiên · '+e.radius+' m · '+Math.floor(e.burst)+' sát thương Phép';if(e.type==='holyEdict')return '+'+pct(e.power)+' Chính xác · Chắc chắn chí mạng cho đòn kế tiếp của đồng minh';if(e.type==='celestialDome')return 'Giảm '+pct(e.reduction)+' sát thương từ ngoài vùng · R '+e.radius+' m';if(e.type==='dragonAftershock')return 'R '+e.radius+' m · '+e.chance+'% Mất Thăng Bằng';if(e.type==='shortSight')return '−'+pct(e.power)+' tầm · Tối thiểu 1.5 m';if(e.type==='celestialStep')return '+'+(e.power*e.stacks).toFixed(1)+'% Xuyên Giáp và Tỉ lệ chí mạng · '+e.stacks+'/5 lớp';if(e.type==='executionStep')return 'Mục tiêu dưới '+pct(e.threshold)+' Máu · Thêm '+pct(e.healthRatio)+' Máu tối đa mục tiêu sát thương Chuẩn';if(e.type==='mortalWound')return '−40% hồi Máu và Khiên · +20% sát thương nhận vào';if(e.type==='deathSeal')return 'Bỏ qua '+pct(e.evasionIgnore)+' Né tránh · Tích '+pct(e.ratio)+' sát thương · Đã tích '+Math.floor(e.stored||0);return details(spec);};
function stat(unit,key,value){const b=unit.buffs||{},s=unit.statuses||{};let flat=0,percent=0;for(const e of [...Object.values(b),...Object.values(s)]){if(!e)continue;if(!(e.food&&e.statFloor?.[key]!==undefined&&(e.statFlat?.[key]||0)<0))flat+=e.statFlat?.[key]||0;percent+=e.statPercent?.[key]||0;}value=(value+flat)*Math.max(0,1+percent);if(['critChance','armorPenetration'].includes(key)&&b.celestialStep)value+=b.celestialStep.power*b.celestialStep.stacks;return value;}
function skillFor(source,skill){skill=root.RemnantBruno?.skillFor(source,skill)||skill;if(!skill||skill.rangeAdjustedFor&&skill.rangeAdjustedFor===source?.id||!source?.statuses?.shortSight||!skill.range||skill.range<1.5||skill.activation==='item'||skill.kind==='self'||skill.kind==='passive')return skill;return {...skill,rangeAdjustedFor:source.id,range:Math.max(1.5,skill.range*(1-source.statuses.shortSight.power))};}
function multiplier(source,skill,target){return skill.debuffDamage&&target?1+Math.min(skill.debuffDamage.max,Object.values(target.statuses||{}).filter(e=>e.polarity==='negative').length*skill.debuffDamage.per):1;}
function hitModifiers(source,target){const edict=target.statuses?.holyEdict,seal=target.statuses?.deathSeal,owner=!!edict&&edict.sourceId!==source.id&&edict.sourceTeam===source.team;return {accuracy:owner?1+edict.power:1,evasion:seal&&seal.sourceId===source.id?1-seal.evasionIgnore:1};}
function successfulEffect(source,target,e,ctx){if(e.polarity==='negative'&&source!==target)stack(source,ctx);}
function stack(source,ctx){const power=source.passives?.celestialStep;if(!power||source.hp<=0)return;const prev=source.buffs.celestialStep;C.applyEffect(source,source,{type:'celestialStep',turns:1,power,stacks:Math.min(5,(prev?.stacks||0)+1),permanent:true,displayCount:Math.min(5,(prev?.stacks||0)+1),durationLabel:'Đến hết trận'},ctx,{roll:false});}
function afterDamage(target,source,actual,absorbed,ctx,effect){const mark=target.statuses.deathSeal;if(mark&&effect!=='deathSeal')mark.stored=(mark.stored||0)+actual*mark.ratio;
 const aegis=target.buffs.ironAegis;if(aegis&&absorbed>0){const protectedByOthers=Math.min(aegis.otherShield||0,absorbed);aegis.otherShield=Math.max(0,(aegis.otherShield||0)-protectedByOthers);aegis.remaining=Math.max(0,aegis.remaining-(absorbed-protectedByOthers));if(aegis.remaining<=0){delete target.buffs.ironAegis;ctx.emit?.('martialBurst',{source:target,target,skillId:'fighter-iron-aegis',radius:aegis.radius});const results=[];for(const enemy of all(ctx).filter(a=>a!==target&&a.hp>0&&a.team!==target.team&&distance(a,target)<=aegis.radius)){const part={magic:aegis.burst},n=R.finalDamageRange({min:part,max:part},target,enemy).min;const actual=C.damage(enemy,n,{source:target,type:'magic',effect:'ironAegis'},ctx);results.push({hit:true,hpDamage:actual,target:enemy});}C.omniVamp(target,results,ctx);}}
 if(actual>0&&target.hp<=0&&source&&source.team!==target.team)stack(source,ctx);
}
function resistance(target,spec){return spec.polarity==='negative'?1-(target.passives?.statusResistance||0):1;}
function permitted(target,spec){return !(spec.polarity==='negative'&&target.buffs?.pureLight);}
function reactionDodge(source,target,ctx,reaction){const p=target.passives?.dodgeDagger;if(reaction||!p||source.hp<=0||target.hp<=0||distance(source,target)>p.range||ctx.lineClear?.(target,source)===false)return;const skill={id:'rogue-reprisal-hit',name:'Phản Ánh Truy Mệnh',activation:'active',type:'bonus',kind:'enemy',range:p.range,damageType:'physical',physical:{min:{strength:p.min},max:{strength:p.max}},art:root.RemnantRules.CLASSES.Rogue.skills.find(n=>n.id==='rogue-reprisal').art};ctx.emit?.('counter',{source:target,target:source,skill});C.attack(target,source,skill,ctx,{reaction:true});}
function hitPrep(source,target,skill,ctx){if(!skill.penetrationProc)return skill;const p=skill.penetrationProc;return random(ctx)()*100<p.chance?{...skill,ignoreArmor:p.ignore,procStatus:p.status}:skill;}
function critical(source,target,skill){const edict=target.statuses.holyEdict,step=skill.executionCharge;return !!(edict&&edict.sourceTeam===source.team&&edict.sourceId!==source.id||step&&target.hp<target.maxhp*step.threshold);}
function release(source,skill){if(!R.damageTypeOf(skill))return skill;const buff=source.buffs.executionStep;if(buff){delete source.buffs.executionStep;return {...skill,executionCharge:buff};}return skill;}
function releaseEdict(source,target){const e=target.statuses.holyEdict;if(e&&e.sourceId!==source.id&&e.sourceTeam===source.team)delete target.statuses.holyEdict;}
function onHit(source,target,skill,ctx){
 if(skill.statusGroup&&target.hp>0){const g=skill.statusGroup,chance=g.chance*(1-(target.passives?.statusResistance||0));if(R.statusSucceeds({chance},random(ctx)))for(const e of g.effects)C.applyEffect(source,target,e,ctx,{roll:false});}
 if(skill.procStatus&&target.hp>0)C.applyEffect(source,target,skill.procStatus,ctx);
 if(skill.mortalWound&&target.hp>0&&target.hp<target.maxhp*skill.mortalWound.threshold)C.applyEffect(source,target,{type:'mortalWound',turns:1,chance:100,requiresHit:true},ctx);
 if(skill.extendDebuffChance&&target.hp>0&&permitted(target,{polarity:'negative'})&&random(ctx)()*100<skill.extendDebuffChance*(1-(target.passives.statusResistance||0))){const statuses=Object.values(target.statuses).filter(e=>e.polarity==='negative'&&!e.permanent&&e.turns>0);if(statuses.length){const e=statuses[R.rollInt(0,statuses.length-1,random(ctx))];e.turns++;ctx.emit?.('effect',{source,target,effect:e});}}
}
function extraDamage(source,target,skill,ctx,deal=null,defenseTarget=target){const e=skill.executionCharge;if(!e||!skill.executionEligible||target.hp<=0)return 0;const part={true:target.maxhp*e.healthRatio},n=R.finalDamageRange({min:part,max:part},source,defenseTarget).min;return deal?deal(n,{type:'true',effect:'executionStep'}):C.damage(target,n,{source,type:'true',effect:'executionStep'},ctx);}
function afterCast(source,skill,results,ctx){
 if(source.hp<=0)return;
 if(source.passives?.combination&&skill.type==='action'&&!R.cooldownRemaining(source.cooldowns['fighter-combo'],source.turnCount)&&results.some(r=>r.hit&&r.damage>0)){source.comboReady=true;if(source.bonus)ctx.emit?.('comboReady',{target:source});}
 if(skill.comboAttack)source.comboReady=false;
 if(skill.poisonVolley){const hits=results.filter(r=>r.hit),target=hits[0]?.target;if(target?.hp>0)C.applyEffect(source,target,{type:'poison',turns:skill.poisonVolley.turns,chance:hits.length>=2?100:skill.poisonVolley.chance,requiresHit:true},ctx);}
 if(skill.missingHealPerHit){const hits=results.filter(r=>r.hit).length,h=skill.missingHealPerHit,missing=source.maxhp-source.hp;if(hits)C.heal(source,Math.max(hits*h.minimum,Math.min(hits*h.ratio,h.cap)*missing),ctx,{source,kind:'bloodstorm'});}
 if(skill.areaSupport&&(!skill.areaSupport.requiresHit||results.some(r=>r.hit))){const a=skill.areaSupport,center=a.center==='source'?source:ctx.castPoint||source;for(const ally of all(ctx).filter(t=>t.hp>0&&t.team===source.team&&distance(t,center)<=a.radius&&(!a.excludeSelf||t!==source))){if(a.healHealth)C.heal(ally,ally.maxhp*a.healHealth,ctx,{source,kind:'sanctuary'});if(a.shield)C.shield(source,ally,R.shieldAmount({shieldFlat:a.shield.flat,shieldHealth:a.shield.health},source),a.shield.turns,ctx);if(a.buff)C.applyEffect(source,ally,a.buff,ctx,{roll:false});}}
 if(skill.killCooldownReduction&&results.some(r=>r.hit&&r.target.hp<=0)){const cd=source.cooldowns[skill.id];if(cd){cd.readyTurn=Math.max(source.turnCount,cd.readyTurn-skill.killCooldownReduction);cd.duration=Math.max(0,cd.duration-skill.killCooldownReduction);}}
}
function utility(source,skill,target,ctx){if(skill.shieldBurst){const b=skill.shieldBurst,ownShield=Math.min(source.shield,Math.floor(R.shieldAmount(skill,source)*(1+(source.passives.healingBonus||0))*(source.statuses.mortalWound ? .6 : 1)));C.applyEffect(source,source,{type:'ironAegis',turns:skill.shieldTurns,remaining:ownShield,otherShield:source.shield-ownShield,radius:b.radius,burst:b.base+b.health*source.maxhp},ctx,{roll:false});}
 if(skill.randomCleanse){const candidates=Object.values(target.statuses).filter(e=>e.polarity==='negative');if(candidates.length){candidates[R.rollInt(0,candidates.length-1,random(ctx))].appliedOrder=-1;C.cleanse(target,1,ctx,true);}}
 if(skill.protectiveField){const p=ctx.castPoint||source;C.applyEffect(source,source,{type:'celestialDome',...skill.protectiveField,x:p.x,y:p.y},ctx,{roll:false});}
 if(skill.aftershock){C.applyEffect(source,source,{type:'dragonAftershock',...skill.aftershock,x:source.x,y:source.y},ctx,{roll:false});}
}
function beginTurn(source,ctx){source.comboReady=false;const e=source.buffs.dragonAftershock;if(e&&e.createdSourceTurn<source.turnCount&&source.hp>0){const skill={id:'paladin-aftershock-hit',name:'Dư Chấn',activation:'active',type:'reaction',kind:'self',radius:e.radius,range:0,damageType:'magic',magic:{min:{base:e.min,innerPower:e.innerPower},max:{base:e.max,innerPower:e.innerPower}},targetHealthDamage:e.targetHealth,status:{type:'offBalance',turns:1,chance:e.chance,requiresHit:true,power:.25},guaranteedHit:true};ctx.emit?.('martialBurst',{source,target:e,skillId:'paladin-dragonquake',radius:e.radius});C.resolveCast(source,skill,all(ctx).filter(t=>t.hp>0&&t.team!==source.team&&distance(t,e)<=e.radius),ctx);}}
function expire(unit,key,e,ctx){if(key==='deathSeal'&&unit.hp>0&&e.stored>0){const source=all(ctx).find(a=>a.id===e.sourceId)||{...e.sourceOffense,id:e.sourceId,name:e.sourceName,team:e.sourceTeam,buffs:{},statuses:{}},part={magic:e.stored};const amount=R.finalDamageRange({min:part,max:part},source,unit).min;const actual=C.damage(unit,amount,{source,type:'magic',effect:'deathSeal'},ctx);C.omniVamp(source,[{hit:true,hpDamage:actual,target:unit}],ctx,{single:true});ctx.emit?.('martialBurst',{source,target:unit,skillId:'rogue-death-seal',radius:0});}}
function protection(source,target,ctx){if(!source||source.team===target.team)return 1;let multiplier=1;for(const owner of all(ctx)){const e=owner.hp>0&&owner.buffs.celestialDome;if(e&&owner.team===target.team&&distance(target,e)<=e.radius+1e-9&&distance(source,e)>e.radius+1e-9)multiplier=Math.min(multiplier,1-e.reduction);}return multiplier;}
function comboSkill(source){const c=source?.passives?.combination;if(!c)return null;return {id:'fighter-combo',name:'Liên Kích',activation:'active',type:'bonus',kind:'enemy',range:1.5,cost:0,cd:COMBO_COOLDOWN,comboAttack:true,damageType:'physical',physical:{min:{strength:c.min},max:{strength:c.max}},art:R.CLASSES.Fighter.skills.find(n=>n.id==='fighter-combination').art};}
function fields(ctx){return all(ctx).flatMap(owner=>owner.hp<=0?[]:['celestialDome','dragonAftershock'].flatMap(type=>owner.buffs[type]?[{owner,type,...owner.buffs[type]}]:[]));}
function draw(g,ctx,S,now){
 if(root.RemnantVFX?.reduced())now=0;
 for(const e of fields(ctx)){
  const r=e.radius*S,dome=e.type==='celestialDome',tau=Math.PI*2;
  g.save();g.translate(e.x*S,e.y*S);
  g.strokeStyle=dome?'#88dfff':'#ff9e4c';g.fillStyle=dome?'#4cbaff18':'#ee652518';
  g.lineWidth=1.8;g.beginPath();g.arc(0,0,r,0,tau);g.fill();g.stroke();
  g.globalAlpha=.63;g.lineWidth=1;
  if(dome){
   g.beginPath();g.arc(0,0,r*.91,0,tau);g.stroke();
   for(let i=-3;i<=3;i++){
    const x=r*i/3;
    g.beginPath();g.moveTo(x,Math.sqrt(Math.max(0,r*r-x*x))*.68);
    g.quadraticCurveTo(x,-r*.93,0,-r*1.11);g.stroke();
   }
   g.strokeStyle='#ffe195';
   for(let i=0;i<12;i++){
    const b=now/4200+i*tau/12,x=Math.cos(b)*r*.955,y=Math.sin(b)*r*.955;
    g.beginPath();g.moveTo(x-3,y);g.lineTo(x,y-6);g.lineTo(x+3,y);g.lineTo(x,y+6);g.closePath();g.stroke();
   }
  }else{
   for(let i=0;i<10;i++){
    g.rotate(tau/10);const d=r*(.48+.38*Math.sin(i*19)**2);
    g.beginPath();g.moveTo(0,0);g.lineTo(d*.36,-5);g.lineTo(d*.54,4);g.lineTo(d,0);
    g.strokeStyle='#492726';g.lineWidth=4;g.stroke();
    g.strokeStyle='#ffbb50';g.lineWidth=1+.65*Math.sin(now/260+i);g.stroke();
   }
  }
  g.restore();
 }
}
const body=(skill,stats)=>{const out=[],ref=(type)=>R.effectNameHTML({type},stats),number=R.round2,percent=x=>number(x*100)+'%',p=skill.passive;
 if(p?.combination)out.push(`Đánh thường hoặc kỹ năng Action gây sát thương mở ${ref('combination')} trong lượt: dùng Bonus Action để đánh thêm, gây <span class="skill-damage skill-damage-physical">${Math.floor(R.effectiveStat(stats,'strength')*p.combination.min)}–${Math.floor(R.effectiveStat(stats,'strength')*p.combination.max)} sát thương vật lý</span>. <br>Đòn đánh thêm hồi ${COMBO_COOLDOWN} lượt.`);
 if(p?.statusResistance)out.push(`Giảm ${percent(p.statusResistance)} xác suất nhận hiệu ứng bất lợi.`);
 if(p?.celestialStep)out.push(`Gây một bất lợi thành công hoặc hạ kẻ địch nhận 1 lớp ${ref('celestialStep')}, mỗi lớp +${p.celestialStep.toFixed(1)}% Xuyên Giáp và Tỉ lệ chí mạng, tối đa 5 lớp đến hết trận.`);
 if(p?.dodgeDagger)out.push(`Né thành công phản lại một phi đao vào người tấn công trong ${p.dodgeDagger.range} m, gây <span class="skill-damage skill-damage-physical">${Math.floor(R.effectiveStat(stats,'strength')*p.dodgeDagger.min)}–${Math.floor(R.effectiveStat(stats,'strength')*p.dodgeDagger.max)} sát thương vật lý</span> khi trúng. `);
 if(skill.shieldBurst){const b=skill.shieldBurst;out.push(`Khi ${ref('ironAegis')} bị phá vỡ do sát thương, gây ${R.skillSelfHealthDamageHTML('magic',{base:b.base,health:b.health},{base:b.base,health:b.health},stats)} lên kẻ địch trong ${b.radius} m. Hết hạn không phát nổ.`);}
 if(skill.missingHealPerHit){const h=skill.missingHealPerHit;out.push(`Mỗi địch trúng hồi ${percent(h.ratio)} Máu đã mất, tối thiểu ${h.minimum} Máu; phần hồi theo % cộng tối đa ${percent(h.cap)} Máu đã mất.`);}
 if(skill.penetrationProc)out.push(`Khi đánh trúng, ${skill.penetrationProc.chance}% xác suất bỏ qua ${percent(skill.penetrationProc.ignore)} Giáp cho đòn này và gây ${R.effectReference(skill.penetrationProc.status,stats)}.`);
 if(skill.statusGroup)out.push(`Khi đánh trúng, ${skill.statusGroup.chance}% xác suất gây đồng thời ${skill.statusGroup.effects.map(e=>R.effectReference(e,stats)).join(' và ')}.`);
 if(skill.debuffDamage)out.push(`Mỗi hiệu ứng bất lợi có sẵn trên mục tiêu tăng ${percent(skill.debuffDamage.per)} sát thương, tối đa ${percent(skill.debuffDamage.max)}.`);
 if(skill.poisonVolley)out.push(`Trúng cả hai dao gây ${ref('poison')} ${skill.poisonVolley.turns} lượt, trúng một dao có ${skill.poisonVolley.chance}% xác suất. <br>Đầu lượt mục tiêu nhận sát thương Phép bằng 4% Máu tối đa.`);
 if(skill.randomCleanse)out.push('Giải ngẫu nhiên 1 bất lợi trên mục tiêu.');
 if(skill.areaSupport){const a=skill.areaSupport,parts=[];if(a.healHealth)parts.push('hồi '+R.skillValue('heal',percent(a.healHealth)+' Máu tối đa của họ'));if(a.shield)parts.push(ref('shield')+' '+R.skillValue('shield',Math.floor(a.shield.flat+a.shield.health*(stats.maxhp||stats.health))+' điểm')+' trong '+a.shield.turns+' lượt');if(a.buff)parts.push(R.effectReference(a.buff,stats));out.push(`Đồng minh trong ${a.radius} m quanh ${a.center==='source'?'bản thân':'điểm chọn'}${a.excludeSelf?', trừ bản thân':''}${a.requiresHit?' khi kỹ năng trúng ít nhất một địch':''}: ${parts.join('; ')}.`);}
 if(skill.extendDebuffChance)out.push(`Mỗi kẻ địch trúng có ${skill.extendDebuffChance}% xác suất kéo dài 1 lượt cho một bất lợi ngẫu nhiên đang có.`);
 if(skill.protectiveField)out.push(`Tạo ${ref('celestialDome')} cố định trong ${skill.protectiveField.turns} lượt, giảm ${percent(skill.protectiveField.reduction)} sát thương từ kẻ địch ngoài vùng cho bản thân và đồng minh bên trong.`);
 if(skill.aftershock){const a=skill.aftershock,lo=a.min+a.innerPower*R.effectiveStat(stats,'innerPower'),hi=a.max+a.innerPower*R.effectiveStat(stats,'innerPower');out.push(`Tạo ${ref('dragonAftershock')} ${a.turns} lượt tại vị trí thi triển. <br>Đầu lượt bản thân gây <span class="skill-damage skill-damage-magic">${Math.floor(lo)}–${Math.floor(hi)} sát thương phép</span> cộng ${percent(a.targetHealth)} Máu tối đa từng kẻ địch trong vùng; ${a.chance}% gây ${R.effectReference({type:'offBalance',power:.25,turns:1},stats)} khi gây sát thương.`);}
 if(skill.mortalWound)out.push(`Mục tiêu dưới ${percent(skill.mortalWound.threshold)} Máu sau khi trúng nhận ${ref('mortalWound')} 1 lượt, giảm ${R.skillValue('heal','40% hồi Máu')} và ${R.skillValue('shield','40%')} ${ref('shield')}, tăng 20% sát thương nhận vào. <br>Hạ địch giảm 4 lượt hồi kỹ năng này.`);
 return out.map(x=>'<p>'+x+'</p>').join('');};
root.RemnantMartial={stat,skillFor,multiplier,hitModifiers,successfulEffect,afterDamage,resistance,permitted,reactionDodge,hitPrep,critical,release,releaseEdict,onHit,extraDamage,afterCast,utility,beginTurn,expire,protection,comboSkill,fields,draw,body};
})(globalThis);
