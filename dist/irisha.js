(function(root){
'use strict';
const R=root.RemnantRules,C=root.RemnantCombat;
const definition={id:'irisha',name:'Irisha Nefares',role:'HỒNG DIỄM LINH HỒ',icon:'✦',color:'#ffaf90',portrait:'assets/companion-irisha.webp',
 base:{strength:1,innerPower:14,armor:7,magicResist:12,health:63,energy:48,internalEnergy:4,accuracy:16,evasion:12,agility:11,speed:6.5,critChance:5,critDamage:125,damageReduction:0,omniVamp:0},
 growth:{strength:0,innerPower:2.1,armor:1.05,magicResist:1.65,health:6.6,energy:3.4,internalEnergy:.25,accuracy:1.1,evasion:.8,agility:.35}};
const basic={name:'Hoả Hồ',range:4.5,rows:4,damageType:'magic',scaling:[.8,1,.025,2]};
const spell=(r,base,scale)=>({damageType:'magic',magic:{
 min:{base:base+3*(r-1),innerPower:scale+.025*(r-1)},max:{base:base+4+3*(r-1),innerPower:scale+.025*(r-1)}}});
const nodes=[
 ['line','Tâm Hoả Chú',1,r=>({kind:'area',shape:'line',width:1,range:2.1,cd:2,cost:11,...spell(r,4,.95),foxBreak:{power:.25,turns:2}})],
 ['warmth','Hoả Nguyện',5,r=>({kind:'self',type:'bonus',range:0,radius:2,cd:4,cost:15,foxWarmth:{healingRatio:.12+.02*(r-1),missingRatio:.08+.01*(r-1)}})],
 ['steps','Bước Chân Bỏng Cháy',10,r=>({kind:'enemy',range:3.5,cd:4,cost:21,...spell(r,12,1.05),foxSteps:{chance:40+5*(r-1),turns:2,procChance:40+5*(r-1),scale:.15+.025*(r-1)}})],
 ['burst','Hoả Cuồng',15,r=>({kind:'enemy',range:4.5,radius:1.8,cd:4,cost:27,...spell(r,17,.95)})],
 ['blessing','Chúc Phúc Linh Hồ',20,r=>({kind:'buff',type:'bonus',canSelf:true,range:3,cd:6,cost:33,foxBlessing:{turns:2,healingRatio:.04+.005*(r-1),power:.1+.02*(r-1)}})],
 ['spirit','Hồng Hoả Hồ Ly',25,r=>({bonus:{innerPower:r*3},passive:{foxSpirit:{turns:2}}}),true],
 ['souls','Hoả Diệm Điệp Gia',30,r=>({kind:'self',range:0,radius:2.2,cost:45,cd:6,...spell(r,32,1),foxSouls:{chance:25+5*(r-1),procChance:45+5*(r-1),healingRatio:.02+.005*(r-1)}})],
 ['blink','Phi Hồ',35,r=>({kind:'area',type:'bonus',range:(20+2*(r-1))/10,teleport:true,overWalls:true,cd:4,cost:50,foxBlink:{base:12+3*(r-1),missingRatio:(6+r-1)/100,turns:2}})],
 ['fan','Phong Vĩ Hồ Địch',40,r=>({kind:'area',shape:'cone',range:2.5,length:2.5,angle:70*Math.PI/180,cd:2,cost:55,...spell(r,44,.95),foxFan:{chance:35+5*(r-1),turns:2,power:.25}})],
 ['vortex','Luyện Hoả Quyết',45,r=>({kind:'area',range:4,radius:2.2,cd:6,cost:62,...spell(r,50,1),foxStun:{chance:25+5*(r-1),turns:1},foxPull:{chance:35+5*(r-1)}})],
 ['focus','Tâm Hoả Tinh Khí',50,r=>({passive:{foxFocus:{power:(5+.5*(r-1))/100}}}),true],
 ['charm','Huyền Diệu Tinh Di',55,r=>({kind:'enemy',range:4.5,cost:72,cd:4,...spell(r,62,1.1),foxCharm:{chance:30+5*(r-1),turns:2}})],
 ['aura','Kỳ Hồ Dị Hoặc',60,r=>({passive:{foxAura:{omniVamp:3+.5*(r-1)}}}),true],
 ['claw','Vĩ Hoả Hồ Trảo',65,r=>({kind:'enemy',range:4.5,cost:84,cd:6,...spell(r,78,1.25),foxShred:{power:.25,chance:40+5*(r-1),turns:2},foxSlow:{power:.3,chance:35+5*(r-1),turns:2},foxDisarm:{chance:25+5*(r-1),turns:1},foxKill:{healingRatio:.08+.01*(r-1)}})]
].map(([key,name,level,get,passive],i)=>({id:'irisha-'+key,ownerId:'irisha',name,level,get,activation:passive?'passive':'active',icon:'✦',art:{atlas:'irisha',index:i+1,rows:4},prereqs:[]}));
const all=ctx=>typeof ctx.actors==='function'?ctx.actors():ctx.actors||[];
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const allies=(s,r,ctx)=>all(ctx).filter(t=>t.team===s.team&&t.hp>0&&!t.noSupport&&distance(s,t)<=r+1e-8);
const marked=t=>t?.statuses?.foxFire?.turns>0;
const roll=(chance,ctx)=>(ctx.random||Math.random)()*100<chance;
const owner=(e,ctx)=>all(ctx).find(a=>a.id===e.sourceId)||e.sourceOffense;
function targetReason(s,k,t){
 if(!t||!s||!k||s.team===t.team)return '';
 if(s.statuses?.foxCharm?.sourceId===t.id&&(k.kind==='enemy'||!R.isArea(k)))return 'Quyến Rũ ngăn chọn trực tiếp Irisha.';
 if(k.foxSteps&&!marked(t))return 'Chỉ chọn kẻ địch đang chịu Hoả Hồ.';
 return '';
}
function castReason(s,k,targets,ctx){
 if(!s.statuses?.foxCharm&&!k.foxSteps&&k.id!=='irisha-burst')return '';
 const primary=ctx.primaryTarget||targets[0];
 if(k.foxSteps&&(!primary||primary.hp<=0||primary.team===s.team))return 'Cần mục tiêu đang chịu Hoả Hồ.';
 if(k.id==='irisha-burst'&&(!primary||primary.hp<=0||primary.team===s.team))return 'Cần chọn một kẻ địch.';
 if(k.kind==='enemy'&&k.radius&&!ctx.primaryTarget&&ctx.castPoint){
  const aim=targets.find(t=>distance(t,ctx.castPoint)<1e-6);
  if(k.id==='irisha-burst'&&!aim)return 'Cần chọn một kẻ địch.';
  return aim?targetReason(s,k,aim):'';
 }
 return targetReason(s,k,primary);
}
// Apply the crown once when creating the mark. Refreshes use the base
// skill plus the current caster's gear, never the previous target effect.
function markFor(source,base){
 const gear=root.RemnantCompanionGear.flags(source);
 return {...base,missingRatio:base.missingRatio+(gear?.foxMissingRatio||0),minimumBonus:gear?.foxMinimum||0,foxBypass:gear?.foxBypass||0};
}
function markMinimum(effect,source){
 return R.effectiveStat(source,'innerPower')*effect.scale+(effect.minimumBonus||0);
}
function impact(s,t,k,ctx,state,prior,weaker){
 if(s.hp<=0||s.team===t.team)return;
 if(prior&&s.passives?.foxSpirit&&!state.foxSpirit){
  state.foxSpirit=true;
  C.applyEffect(s,s,{type:'foxSpirit',turns:s.passives.foxSpirit.turns,stacks:Math.min(3,(s.buffs.foxSpirit?.stacks||0)+1)},ctx);
 }
 if(k.foxSouls&&roll(prior?k.foxSouls.procChance:k.foxSouls.chance,ctx)){
  C.heal(s,t.maxhp*k.foxSouls.healingRatio*(prior?2:1),ctx,{source:s,foxHeal:t});
 }
 if(t.hp<=0){
  if(k.foxKill){
   const weak=allies(s,3.5,ctx).filter(a=>a!==s).sort((a,b)=>a.hp/a.maxhp-b.hp/b.maxhp)[0];
   for(const a of [s,weak])if(a)C.heal(a,a.maxhp*k.foxKill.healingRatio,ctx,{source:s,foxHeal:t});
  }
  return;
 }
 // One mark roll per hit. Other effects always see the state before this hit.
 const put=(type,data)=>C.applyEffect(s,t,{type,...data},ctx);
 const fire=s.basic?.foxFire||k.foxFire;
 if(fire)put('foxFire',markFor(s,fire));
 if(prior&&k.foxBreak)C.applyEffect(s,t,{type:'resistBreak',...k.foxBreak},ctx,{roll:false});
 if(k.foxSteps)put('foxSteps',{...k.foxSteps,meter:t.statuses.foxSteps?.sourceId===s.id?t.statuses.foxSteps.meter:0});
 if(k.foxFan)put('offBalance',k.foxFan);
 if(k.foxStun)put('stun',k.foxStun);
 if(k.foxPull)put('pull',{...k.foxPull,pullToCastPoint:true,meleeRange:0});
 if(k.foxCharm)put('foxCharm',k.foxCharm);
 if(k.foxShred)put('resistBreak',k.foxShred);
 if(weaker&&k.foxSlow)put('slow',k.foxSlow);
 if(weaker&&k.foxDisarm)put('disarm',k.foxDisarm);
}
function defeated(t,s,ctx){
 if(s?.hp>0&&s.team!==t.team&&R.cooldownRemaining(s.cooldowns?.['irisha-blink'],s.turnCount)>0){
  delete s.cooldowns['irisha-blink'];ctx.log?.(s.name+' đã hồi Phi Hồ.');
 }
 if(!marked(t))return;
 for(const a of all(ctx))if(a.hp>0&&a.team!==t.team&&a.passives?.foxFocus){
  const stacks=(a.buffs.foxFocus?.stacks||0)+1;
  C.applyEffect(a,a,{type:'foxFocus',stacks,permanent:true,turns:1,power:a.passives.foxFocus.power,durationLabel:'Đến hết trận'},ctx);
 }
}
function utility(s,k,t,ctx){
 if(k.foxWarmth)for(const ally of allies(s,k.radius,ctx)){
  C.heal(ally,(ally.maxhp-ally.hp)*k.foxWarmth.healingRatio,ctx,{source:s,foxHeal:s});
  C.restoreEnergy(ally,(ally.maxMana-ally.mana)*k.foxWarmth.missingRatio,ctx);
 }
 if(k.foxBlessing)C.applyEffect(s,t,{type:'foxBlessing',...k.foxBlessing},ctx);
 if(k.foxBlink)C.shield(s,s,k.foxBlink.base+Math.max(0,s.maxhp-s.hp)*k.foxBlink.missingRatio,k.foxBlink.turns,ctx);
}
function tick(t,e,ctx){
 const s=owner(e,ctx);
 if(e.type==='foxBlessing')return C.heal(t,t.maxhp*e.healingRatio,ctx,{source:s,foxHeal:s?.hp>0?s:t});
 const magic=e.type==='foxFire'?Math.max((t.maxhp-t.hp)*e.missingRatio,markMinimum(e,s)):R.effectiveStat(s,'innerPower')*e.scale;
 if(magic<=0)return;
 const bypass=e.type==='foxFire'?root.RemnantEffects.resolve(e).bypass:undefined;
 const amount=R.finalDamageRange({min:{magic},max:{magic}},s,t,bypass).min;
 C.damage(t,t.buffs?.['meal:storm-cake']&&e.type==='foxFire'?amount*.9:amount,{source:s,type:'magic',effect:e.type},ctx);
}
function move(t,from,to,ctx,options){
 const e=t.statuses?.foxSteps;
 if(!e||options.teleport||t.hp<=0)return to;
 const len=distance(from,to);if(!len)return to;
 let next=1-(e.meter||0);
 while(next<=len+1e-8){
  if(roll(e.procChance,ctx))tick(t,e,ctx);
  if(t.hp<=0)return {x:from.x+(to.x-from.x)*next/len,y:from.y+(to.y-from.y)*next/len};
  next++;
 }
 e.meter=Math.max(0,1+len-next);
 return to;
}
const auraRadius=3.5;
function aura(unit,list){
 let best=0;
 for(const a of list)if(a!==unit&&a.hp>0&&a.team===unit.team&&a.passives?.foxAura&&distance(a,unit)<=auraRadius+1e-8)best=Math.max(best,a.passives.foxAura.omniVamp);
 return best;
}
function syncAura(list){
 if(!list.some(a=>a.passives?.foxAura||a.buffs?.foxAura))return;
 for(const a of list){
  if(!a.buffs)continue;
  const amount=a.hp>0?aura(a,list):0;
  if(!amount){if(a.buffs.foxAura)delete a.buffs.foxAura;continue;}
  if(a.buffs.foxAura?.amount!==amount)a.buffs.foxAura=R.createTimedEffect(a,{type:'foxAura',amount,turns:1,permanent:true,durationLabel:'Trong vùng 3,5 m'});
 }
}
function support(s,t,k,ctx){
 if(k.foxBlessing&&!t.buffs.foxBlessing)return 3+6*(1-t.hp/t.maxhp);
 if(k.foxWarmth)return allies(s,k.radius,ctx).reduce((v,a)=>v+8*(1-a.hp/a.maxhp)+3*(1-a.mana/Math.max(1,a.maxMana)),0);
 return 0;
}
function body(k,stats){
 const ref=type=>R.effectNameHTML({type},stats),pct=v=>R.round2(v*100)+'%',heal=v=>R.skillValue('heal',pct(v)),magic=v=>R.skillValue('magic',Math.max(1,Math.floor(v+1e-9))+' Sát thương Phép');
 const mark=markFor(stats,k.foxFire||stats.basic?.foxFire||{missingRatio:0});
 const fire=R.effectNameHTML({type:'foxFire',...mark},stats),p=k.passive;
 let text='';
 if(k.foxFire){const a=mark;text='Đánh thường hoặc kỹ năng gây sát thương trúng địch có '+a.chance+'% đặt '+fire+' trong 2 lượt.<br>Mỗi lượt gây '+R.skillValue('health',pct(a.missingRatio)+' Máu đã mất')+' thành Sát thương Phép, tối thiểu '+pct(a.scale)+' Nội lực'+(a.minimumBonus?' + '+a.minimumBonus:'')+' ('+magic(markMinimum(a,stats))+'). Bỏ qua '+pct(root.RemnantEffects.resolve({type:'foxFire',...a}).bypass.magic)+' Kháng Phép.';}
 if(k.foxBreak)text='Ném cầu lửa theo đường thẳng. Địch đã có '+fire+' chắc chắn bị '+ref('resistBreak')+' '+pct(k.foxBreak.power)+' trong '+k.foxBreak.turns+' lượt.';
 if(k.foxWarmth)text='Bản thân và đồng minh trong vùng hồi '+heal(k.foxWarmth.healingRatio)+' Máu đã mất và '+pct(k.foxWarmth.missingRatio)+' Năng lượng đã mất.';
 if(k.foxSteps)text='Chỉ chọn địch có '+fire+'. '+k.foxSteps.chance+'% gây '+ref('foxSteps')+' '+k.foxSteps.turns+' lượt.<br>Mỗi 1 m di chuyển có '+k.foxSteps.procChance+'% chịu '+magic(k.foxSteps.scale*R.effectiveStat(stats,'innerPower'))+'.';
 if(k.id==='irisha-burst')text='Cầu lửa phát nổ trên mục tiêu và gây sát thương cho địch xung quanh.';
 if(k.foxBlessing)text=ref('foxBlessing')+' '+k.foxBlessing.turns+' lượt. Mỗi lượt hồi '+heal(k.foxBlessing.healingRatio)+' Máu tối đa. Tăng '+pct(k.foxBlessing.power)+' sát thương lên địch có '+fire+'.';
 if(p?.foxSpirit)text='Tăng '+k.bonus.innerPower+' Nội lực. Đánh trúng địch đã có '+fire+' tăng 1 Nội năng trong '+p.foxSpirit.turns+' lượt, tối đa 3 điểm. Mỗi đòn chỉ tăng một lần.';
 if(k.foxSouls)text=k.foxSouls.chance+'% hút hồn mỗi địch trúng đòn, hồi '+heal(k.foxSouls.healingRatio)+' Máu tối đa của địch.<br>Với địch đã có '+fire+', xác suất tăng lên '+k.foxSouls.procChance+'% và hồi gấp đôi.';
 if(k.foxBlink)text='Lướt tối đa '+k.range+' m và nhận '+ref('shield')+' bằng '+R.skillValue('shield',k.foxBlink.base+' + '+pct(k.foxBlink.missingRatio)+' Máu đã mất')+' trong '+k.foxBlink.turns+' lượt. Hạ địch lập tức hồi Phi Hồ.';
 if(k.foxFan)text=k.foxFan.chance+'% gây '+ref('offBalance')+' trong '+k.foxFan.turns+' lượt, giảm '+pct(k.foxFan.power)+' Né tránh.';
 if(k.foxStun)text=k.foxStun.chance+'% gây '+ref('stun')+' '+k.foxStun.turns+' lượt và '+k.foxPull.chance+'% '+ref('pull')+' địch vào tâm vụ nổ.';
 if(p?.foxFocus)text='Mỗi khi một kẻ địch mang '+fire+' bị hạ, Irisha tăng '+pct(p.foxFocus.power)+' Chính xác. Hiệu ứng cộng dồn đến hết trận.';
 if(k.foxCharm)text=k.foxCharm.chance+'% gây '+ref('foxCharm')+' '+k.foxCharm.turns+' lượt. Địch không thể chọn tấn công trực tiếp Irisha.';
 if(p?.foxAura)text='Đồng minh trong 3,5 m tăng '+R.round2(p.foxAura.omniVamp)+'% Hút máu toàn phần.';
 if(k.foxKill)text=k.foxShred.chance+'% gây '+ref('resistBreak')+' '+pct(k.foxShred.power)+' trong '+k.foxShred.turns+' lượt.<br>Nếu tỉ lệ Máu địch thấp hơn Irisha, '+k.foxSlow.chance+'% gây '+ref('slow')+' '+pct(k.foxSlow.power)+' trong '+k.foxSlow.turns+' lượt và '+k.foxDisarm.chance+'% gây '+ref('disarm')+' '+k.foxDisarm.turns+' lượt.<br>Hạ địch hồi '+heal(k.foxKill.healingRatio)+' Máu tối đa cho Irisha và đồng minh có tỉ lệ Máu thấp nhất trong 3,5 m.';
 if(k.damageType&&k.id!=='attack')text+=' '+(stats.basic?.foxFire?stats.basic.foxFire.chance+'% đặt ':'Có thể đặt ')+fire+' trong 2 lượt.';
 return text?'<p>'+text+'</p>':'';
}
root.RemnantIrisha={definition,basic,nodes,auraRadius,marked,markMinimum,targetReason,castReason,impact,defeated,utility,tick,move,syncAura,support,body};
})(globalThis);
