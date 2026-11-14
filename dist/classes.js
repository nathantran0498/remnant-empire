(function(root){
'use strict';
const E=root.RemnantEffects,MAX_LEVEL=30;
const STAT_SCHEMA=[['strength','Sức mạnh','Tăng sát thương Vật lý.'],['innerPower','Nội lực','Tăng sát thương Phép.'],['armor','Giáp','Giảm sát thương Vật lý.'],['magicResist','Kháng phép','Giảm sát thương Phép.'],['accuracy','Chính xác','Đối kháng với Né tránh.'],['evasion','Né tránh','Đối kháng với Chính xác.'],['health','Máu','Máu tối đa; về 0 sẽ bị hạ gục.'],['energy','Năng lượng','Năng lượng tối đa để dùng kỹ năng.'],['internalEnergy','Nội năng','Năng lượng hồi ở đầu lượt.'],['agility','Nhanh nhẹn','Ưu tiên thứ tự lượt.'],['speed','Tốc độ','Quãng đường mỗi lượt; không tăng theo cấp.'],['critChance','Tỉ lệ chí mạng','Xác suất chí mạng của đòn đơn mục tiêu.'],['critDamage','Sát thương chí mạng','Tổng sát thương khi chí mạng; cơ bản 125%.']];
const EXTRA_STATS=[['damageReduction','Giảm thương','Nhận từ trang bị hoặc kỹ năng đã học, không có tăng trưởng gốc.'],['omniVamp','Hút máu toàn phần','Hồi Máu theo sát thương thực gây ra của đòn đánh hoặc kỹ năng. Nếu trúng từ 2 mục tiêu trở lên, lượng hồi chỉ còn 33%; trúng 1 mục tiêu hồi đủ.']];
const CREATION_STATS=['strength','innerPower','armor','magicResist','health','energy','speed','accuracy','evasion'];
const CLASSES={};
const data={
 Fighter:{icon:'⚔',color:'#b58b53',role:'Đấu sĩ cận chiến',summary:'Đấu sĩ tay đôi, cân bằng giữa công - thủ',weakness:'Cần áp sát; tầm kỹ năng ngắn.',branches:['Kiếm thuật','Bảo hộ','Chiến trận'],base:[75,12,1,12,9,18,9,6,1.25,10,7,8],growth:[7,1.9,0,1.35,0.9,0.55,0.3,0.35,0.25,0.45]},
 Paladin:{icon:'♜',color:'#c4b779',role:'Hộ vệ và khống chế',summary:'Đỡ đòn và gây hiệu ứng khống chế bất lợi',weakness:'Di chuyển chậm; quản lý năng lượng để khống chế.',branches:['Thánh chiến','Chúc phúc','Thần thuật'],base:[83,6,4,14,11,14,11,6,1.3,8,6,5],growth:[8,0.8,0.65,1.5,1.15,0.5,0.45,0.4,0.25,0.35]},
 Rogue:{icon:'◈',color:'#aa9bba',role:'Cơ động và kết liễu',summary:'Sát thủ thầm lặng, kết liễu kẻ địch sơ hở',weakness:'Máu và phòng thủ thấp.',branches:['Ám khí','Ảnh thuật','Ám sát'],base:[62,10,1,7,7,17,13,7,1.1,15,8,15],growth:[6,1.65,0,0.9,0.9,0.55,0.5,0.4,0.2,0.6]},
 Ranger:{icon:'➶',color:'#91b278',role:'Thiện xạ và cạm bẫy',summary:'Đối chiến tầm xa và cạm bẫy',weakness:'Cần giữ khoảng cách và đường nhìn.',branches:['Thiện xạ','Cạm bẫy','Sinh tồn'],proposed:true,base:[68,9,1,9,9,20,8,7,1.2,12,7,10],growth:[6,1.55,0,0.9,0.9,0.6,0.3,0.35,0.2,0.5]},
 Warlock:{icon:'☽',color:'#ac82a8',role:'Pháp sư duy trì giao tranh',summary:'Khả năng duy trì giao tranh cao',weakness:'Phải cân nhắc đổi Máu lấy tài nguyên.',branches:['Huyết ước','Nguyền rủa','Hư không'],proposed:true,base:[70,5,8,9,13,14,10,8,1.25,10,7,5],growth:[7,0.75,1.35,0.9,1.2,0.5,0.4,0.35,0.25,0.4]},
 Wizard:{icon:'✧',color:'#7da8bb',role:'Pháp sư tầm xa',summary:'Pháp sư tầm xa, sử dụng nguyên tố chiến đấu',weakness:'Ít Máu và Giáp; kỹ năng mạnh tốn nhiều năng lượng.',branches:['Nguyên tố','Bảo hộ','Thuật pháp'],base:[66,1,13,6,11,13,7,9,1.35,11,6,5],growth:[6,0,1.9,0.65,1.1,0.45,0.3,0.4,0.3,0.45]}
};
const keys=['health','strength','innerPower','armor','magicResist','accuracy','evasion','energy','internalEnergy','agility','speed','critChance'];
const growthKeys=keys.slice(0,10);
for(const [id,c] of Object.entries(data)){const base=Object.fromEntries(keys.map((k,i)=>[k,c.base[i]]));Object.assign(base,{critDamage:125,damageReduction:0,omniVamp:0});const growth=Object.fromEntries(growthKeys.map((k,i)=>[k,c.growth[i]]));Object.assign(growth,{speed:0,critChance:0,critDamage:0,damageReduction:0,omniVamp:0});CLASSES[id]={...c,base,growth,skills:[],passives:[],passive:'',range:['Wizard','Ranger'].includes(id)?4.5:id==='Warlock'?4:1.5};}
const round2=x=>Math.round(x*100)/100,clampLevel=x=>Math.max(1,Math.min(MAX_LEVEL,Math.floor(Number(x)||1)));
const DAMAGE_TYPES={physical:{label:'Vật lý',color:'#f16d68'},magic:{label:'Phép',color:'#70b6ff'},true:{label:'Chuẩn',color:'#ffffff'}};
const escapeHTML=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function aliases(s){return {...s,hp:s.health,ad:s.strength,ap:s.innerPower,resist:s.magicResist,move:s.speed,maxMana:s.energy,manaRegen:s.internalEnergy,crit:s.critChance};}
function basicAttack(id){const cls=CLASSES[id];return {id:'attack',name:id==='Wizard'?'Tia phép':id==='Warlock'?'Xung hỗn mang':id==='Ranger'?'Bắn thường':'Đánh thường',icon:cls.icon,activation:'active',type:'action',kind:'enemy',cost:0,cd:0,range:cls.range,...cls.basic};}
function statsFor(id,level=1){if(!CLASSES[id])throw Error('Class không hợp lệ');level=clampLevel(level);const c=CLASSES[id],s={};for(const [k,v] of Object.entries(c.base))s[k]=round2(v+(c.growth[k]||0)*(level-1));s.health=Math.floor(s.health);s.energy=Math.floor(s.energy);return aliases({...s,level,range:c.range,classId:id});}
function effectiveStat(actor,key){let value=actor.baseStats?.[key]??actor[key]??({health:actor.maxhp,magicResist:actor.resist}[key])??0;const b=actor.buffs||{},s=actor.statuses||{};
 if(['armor','magicResist'].includes(key))value*=1+(b.armorWard?.power||0)+(b.endurance?.power||0)*(b.endurance?.stacks||0);
 if(key==='speed'){value=(value+(b.nextMove?.amount||0))*(1-(s.slow?.power||0))+(actor.turnMoveBonus||0);if(s.root||s.stun||s.freeze)value=0;}
 if(key==='innerPower')value*=1+(b.arcaneMastery?.power||0);
 if(key==='evasion')value=(value+(b.evasionBuff?.amount||0)+(b.mirage?.amount||0)*(b.mirage?.stacks||0))*(1-(s.offBalance?.power||0));
 if(key==='accuracy'){value=(value+(b.precision?.accuracy||0)+(b.mirage?.amount||0)*(b.mirage?.stacks||0))*(1-(s.blind?.power||0));if(s.accuracyDown)value=Math.max(5,value-s.accuracyDown.amount);}
 if(key==='critChance')value+=b.precision?.critBonus||0;if(key==='critDamage')value+=b.enchant?.critBonus||0;if(key==='damageReduction')value+=b.damageWard?.amount||0;
 if(key==='armor')value*=1-(s.armorBreak?.power||0);if(key==='magicResist')value*=1-(s.resistBreak?.power||0);
 return ['damageReduction','omniVamp','critChance','armor','magicResist','accuracy','evasion','speed'].includes(key)?Math.max(0,Math.min(key==='damageReduction'?95:key==='critChance'?100:Infinity,value)):Math.max(1,value);
}
function coefficient(f,s){if(!f)return 0;if(typeof f==='number')return f;return Math.max(0,(f.base||0)+(f.strength||0)*effectiveStat(s,'strength')+(f.innerPower||0)*effectiveStat(s,'innerPower')+(f.health||0)*(s.maxhp||s.health||s.hp||1));}
function damageTypeOf(skill){return skill.damageType||Object.keys(DAMAGE_TYPES).find(type=>!!skill[type])||null;}
function damageRange(skill,stats,target){const r={min:{physical:0,magic:0,true:0},max:{physical:0,magic:0,true:0}};for(const type of Object.keys(DAMAGE_TYPES))for(const edge of ['min','max'])r[edge][type]=coefficient(skill[type]?.[edge]??skill[type],stats);if(target&&skill.targetHealthDamage)for(const edge of ['min','max'])r[edge][skill.damageType]+=target.maxhp*skill.targetHealthDamage;return r;}
function attackMultiplier(source,skill,target){const single=!isArea(skill)&&skill.kind!=='trap';return (1-(source.statuses?.weakness?.power||0))*(1+(single?source.buffs?.nextStrike?.power||0:0))*(skill.bonusBelow&&target&&target.hp<target.maxhp*skill.bonusBelow.threshold?1+skill.bonusBelow.power:1);}
function projectedDamageRange(skill,source,target){const range=damageRange(skill,source,target),mult=attackMultiplier(source,skill,target);for(const edge of ['min','max'])for(const type of Object.keys(DAMAGE_TYPES))range[edge][type]*=mult;return range;}
function rawDamage(skill,s,target){const r=damageRange(skill,s,target);return Object.fromEntries(Object.keys(DAMAGE_TYPES).map(k=>[k,(r.min[k]+r.max[k])/2]));}
function mitigate(parts,source,target,ignoreArmor=0){
 const strength=effectiveStat(source,'strength'),power=effectiveStat(source,'innerPower');
 const armor=effectiveStat(target,'armor')*(1-Math.max(0,Math.min(1,ignoreArmor))),mr=effectiveStat(target,'magicResist');
 const dr=1-effectiveStat(target,'damageReduction')/100,weak=1+(target.statuses?.weakness?.power||0);
 return ((parts.physical||0)*strength/(strength+armor)+(parts.magic||0)*power/(power+mr)+(parts.true||0))*dr*weak;
}
function finalDamageRange(r,source,target,ignore=0,crit=1){const calc=p=>{const scaled=Object.fromEntries(Object.keys(DAMAGE_TYPES).map(k=>[k,(p[k]||0)*crit]));return Object.values(scaled).some(x=>x>0)?Math.max(1,Math.floor(mitigate(scaled,source,target,ignore)+1e-9)):0;};return {min:calc(r.min),max:calc(r.max)};}
function damageAppearance(type,critical=false){return {color:critical?'#ffab45':DAMAGE_TYPES[type]?.color||'#fff',weight:critical||type==='true'?800:500};}
function rollInt(min,max,random=Math.random){min=Math.floor(min);max=Math.max(min,Math.floor(max));return min+Math.floor(Math.max(0,Math.min(.999999999999,random()))*(max-min+1));}
function hitChance(a,b){const acc=effectiveStat(a,'accuracy'),eva=effectiveStat(b,'evasion');return acc/(acc+eva);}
function statusSucceeds(status,random=Math.random){if(!status)return false;const chance=Math.max(0,Math.min(100,status.chance??100));return chance>=100||chance>0&&random()*100<chance;}
function effectRequiresHit(effect){return effect?.requiresHit===true;}
function createCooldown(turn,turns){const duration=Math.max(0,Math.floor(turns||0));return {duration,readyTurn:turn+duration+(duration?1:0)};}
function cooldownRemaining(c,turn){return c?Math.max(0,Math.min(c.duration,c.readyTurn-turn)):0;}
function createTimedEffect(source,definition){return {...E.resolve(definition),sourceId:source.id,sourceName:source.name,sourceOffense:{strength:effectiveStat(source,'strength'),innerPower:effectiveStat(source,'innerPower')},createdSourceTurn:source.turnCount||0,lastSourceEndTurn:source.turnCount||0,lastSourceTick:source.turnCount||0};}
function beginSourceTurn(source,actors,{tick=()=>{}}={}){source.turnCount=(source.turnCount||0)+1;for(const target of actors)for(const [key,e] of Object.entries(target.buffs||{}))if(e.sourceId===source.id&&e.tickOn==='sourceStart'&&e.lastSourceTick<source.turnCount&&target.hp>0){e.lastSourceTick=source.turnCount;tick(target,key,e,'buffs');}return source.turnCount;}
function endSourceTurn(source,actors,{expire=()=>{}}={}){for(const target of actors)for(const group of ['statuses','buffs'])for(const [key,e] of Object.entries(target[group]||{})){if(e.sourceId!==source.id||e.createdSourceTurn>=source.turnCount||e.lastSourceEndTurn>=source.turnCount)continue;e.lastSourceEndTurn=source.turnCount;e.turns--;if(e.turns<=0){delete target[group][key];expire(target,key,e,group);}}}
function turnOrder(actors){const score=actor=>actor.initiative?.total??effectiveStat(actor,'agility'),agility=actor=>actor.initiative?.agility??effectiveStat(actor,'agility');return actors.map((actor,index)=>({actor,index})).sort((a,b)=>score(b.actor)-score(a.actor)||agility(b.actor)-agility(a.actor)||a.index-b.index).map(x=>x.actor);}
function rollInitiative(actors,random=Math.random){for(const actor of actors){const roll=rollInt(1,20,random),agility=Math.floor(effectiveStat(actor,'agility'));actor.initiative={roll,agility,total:roll+agility};}return turnOrder(actors);}
function shieldAmount(skill,stats){return (skill.shieldFlat||0)+(skill.shieldHealth||0)*(stats.maxhp||stats.health||stats.hp);}
function healingRange(skill,stats){const h=skill.healing;if(h)return {min:Math.max(1,Math.floor(coefficient(h.min,stats))),max:Math.max(1,Math.floor(coefficient(h.max,stats)))};const n=(stats.maxhp||stats.health||stats.hp)*(skill.healHP||0)+(skill.healFlat||0);return {min:Math.max(1,Math.floor(n*.9)),max:Math.max(1,Math.floor(n*1.1))};}
function targetAllowed(skill,source,target,distance){return skill.kind==='buff'?source.team===target.team&&(source.id===target.id?!!skill.canSelf:distance<=skill.range):skill.kind==='self'?source.id===target.id:source.team!==target.team&&distance<=skill.range;}
function isArea(skill){return !!(skill.radius||skill.shape);}
function affected(skill,source,point,actors){if(skill.shape){const dx=point.x-source.x,dy=point.y-source.y,n=Math.hypot(dx,dy);if(n<1e-6)return [];const ux=dx/n,uy=dy/n;return actors.filter(t=>{const x=t.x-source.x,y=t.y-source.y,projection=x*ux+y*uy;if(skill.shape==='line')return projection>=0&&projection<=skill.range&&Math.abs(x*uy-y*ux)<=skill.width/2;const d=Math.hypot(x,y);return d<=skill.range&&projection/Math.max(d,.001)>=Math.cos(skill.angle/2);});}return actors.filter(t=>Math.hypot(t.x-point.x,t.y-point.y)<=skill.radius);}
function effectPrepared(spec,stats){const e=E.resolve(spec);if(e.type==='divineDot')e.dotAmount=.1*effectiveStat(stats,'strength')+.1*effectiveStat(stats,'innerPower');if(e.type==='iceArmor')e.reflectAmount=e.scale*effectiveStat(stats,'innerPower');return e;}
function definitionLink(e){return `<span class="effect-reference" tabindex="0" role="button" data-definition-title="${escapeHTML(e.name)}" data-definition="${escapeHTML(E.describe(e))}">${escapeHTML(e.name)}</span>`;}
function effectReference(spec,stats){const e=effectPrepared(spec,stats);let values=escapeHTML(E.details(e));if(e.type==='enchant')values=values.replace('Suy Yếu',definitionLink(effectPrepared({type:'weakness',power:.15},stats)));return e.type==='enchant'?`${definitionLink(e)} trong ${e.turns} lượt${values?` — ${values}`:''}`:`${definitionLink(e)}${values?` — ${values}`:''}${e.turns?` trong ${e.turns} lượt`:''}`;}

function skillMetadata(skill){const active=skill.activation!=='passive',method=skill.shape==='line'?'Định hướng · Đường thẳng':skill.shape==='cone'?'Định hướng · Hình nón':skill.kind==='trap'?'Đặt bẫy':skill.kind==='zone'?'Đặt vùng':skill.kind==='buff'?'Bản thân / Đồng đội':skill.kind==='self'?(skill.radius?'Bản thân · AoE':'Bản thân'):skill.radius?'Chọn mục tiêu · AoE':skill.teleportToTarget?'Chọn mục tiêu · Dịch chuyển':'Chọn mục tiêu';const range=skill.kind==='buff'?`S / ${skill.range} m`:skill.kind==='self'?(skill.radius?`R: ${skill.radius} m`:'S'): `${skill.range||0} m${skill.radius?` / R: ${skill.radius} m`:''}`;return {activation:active?'Chủ động':'Bị động',method:active?method:'Vĩnh viễn sau khi học',range:active?range:'',resource:skill.type==='bonus'?'Bonus Action':'Action',cost:skill.cost||0,cd:skill.cd||0};}
function skillMetaHTML(skill){const m=skillMetadata(skill);return `<div class="skill-meta-chips"><span>${m.activation}</span><span>${m.method}${skill.teleport?' · Dịch chuyển':''}</span>${m.range?`<span>${m.range}</span>`:''}</div>${skill.activation!=='passive'?`<div class="skill-cost-line"><i class="resource-icon ${skill.type==='bonus'?'bonus-diamond':'action-circle'}"></i>${m.cost} Năng lượng · Hồi ${m.cd} lượt</div>`:''}`;}
function damageHTML(type,min,max){const label=DAMAGE_TYPES[type].label.toLowerCase(),text=`${Math.max(1,Math.floor(min))}${Math.floor(min)===Math.floor(max)?'':'–'+Math.max(1,Math.floor(max))} sát thương ${label}`;return `<span class="skill-damage skill-damage-${type}">${text}</span>`;}
function skillBodyHTML(skill,stats,target=null){const out=[],type=damageTypeOf(skill),range=projectedDamageRange(skill,stats,target);if(skill.activation==='passive')return root.RemnantProgression.passiveDescription(skill,stats);
 if(type){out.push(`Gây ${damageHTML(type,range.min[type],range.max[type])} khi trúng.`);if(skill.targetHealthDamage&&!target)out.push(`Kèm phần sát thương theo ${round2(skill.targetHealthDamage*100)}% Máu tối đa của mục tiêu; chọn địch để xem tổng sát thương.`);}
 if(skill.secondary){const mult=attackMultiplier(stats,skill,target),lo=coefficient(skill.secondary.min,stats)*mult,hi=coefficient(skill.secondary.max,stats)*mult;out.push(`Gây thêm ${damageHTML(skill.secondary.type,lo,hi)}.`);}
 if(skill.executeThreshold){const threshold=Math.max(0,Math.ceil((stats.maxhp||stats.health)*skill.executeThreshold)-1);out.push(`Nếu đòn này làm mục tiêu còn ${threshold} Máu hoặc ít hơn, kết liễu ngay bằng sát thương Chuẩn. Không kết liễu Miniboss/Boss.`);}
 if(skill.bonusBelow)out.push(`Khi địch dưới ${skill.bonusBelow.threshold*100}% Máu, sát thương thành ${damageHTML(type,damageRange(skill,stats,target).min[type]*attackMultiplier(stats,{...skill,bonusBelow:null},target)*(1+skill.bonusBelow.power),damageRange(skill,stats,target).max[type]*attackMultiplier(stats,{...skill,bonusBelow:null},target)*(1+skill.bonusBelow.power))}.`);
 if(skill.healing||skill.healHP||skill.healFlat){const h=healingRange(skill,stats);out.push(`Hồi ${h.min}–${h.max} Máu.`);}
 if(skill.regen)out.push(`Nhận ${effectReference({...skill.regen,type:'regen',healing:healingRange(skill.regen,stats)},stats)}.`);
 if(skill.shieldFlat||skill.shieldHealth)out.push(`Nhận ${effectReference({type:'shield',turns:skill.shieldTurns,amount:Math.floor(shieldAmount(skill,stats)*(1+(stats.healingBonus||0))+1e-9)},stats)}.`);
 if(skill.hpCost)out.push(`Tiêu hao ${Math.max(1,Math.floor((stats.maxhp||stats.health)*skill.hpCost))} Máu; không thể tự hạ gục.`);
 if(skill.extraMove)out.push(`Thêm ${skill.extraMove} m di chuyển trong lượt này.`);
 if(skill.ignoreArmor)out.push(`Bỏ qua ${round2(skill.ignoreArmor*100)}% Giáp của mục tiêu.`);
 if(skill.shieldPerHit)out.push(`Mỗi địch trúng chiêu giúp bản thân nhận ${effectReference({type:'shield',turns:2,amount:Math.max(1,Math.floor((stats.maxhp||stats.health)*skill.shieldPerHit*(1+(stats.healingBonus||0))+1e-9))},stats)}.`);
 if(skill.manaGain)out.push(`Hồi ${skill.manaGain} Năng lượng.`);
 if(skill.drain)out.push(`Hồi Máu bằng ${round2(skill.drain*100)}% sát thương thực gây ra.`);
 for(const spec of skill.buffs||[])out.push(`Nhận ${effectReference(spec,stats)}.`);
 const bad=skill.status||skill.trapStatus||skill.aura||skill.zoneStatus;if(bad)out.push(`${bad.chance??100}% xác suất gây ${effectReference(bad,stats)}${skill.kind==='zone'?' khi địch bước vào vùng':effectRequiresHit(bad)?' khi đánh trúng':''}.`);
 if(skill.kind==='trap')out.push('Bẫy tồn tại 3 lượt; tối đa 2 bẫy.');if(skill.kind==='zone')out.push(`Vùng tồn tại ${skill.zoneTurns} lượt; mỗi địch chịu hiệu ứng một lần từ vùng này.`);
 if(skill.teleport||skill.teleportToTarget)out.push('Dịch chuyển tới vị trí hợp lệ, không tiêu hao quãng đường di chuyển.');
 return out.map(x=>`<p>${x}</p>`).join('');}
function skillInfo(skill,stats,target){return skillBodyHTML(skill,stats,target).replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>');}
const STATUS_LABELS=Object.fromEntries(Object.entries(E.DEFINITIONS).map(([id,e])=>[id,e.name]));
function skillList(id,level){return CLASSES[id].skills.map(s=>({...s}));}
function xpThreshold(level){const lv=Math.max(1,Math.floor(Number(level)||1));return 100+45*(lv-1+Math.floor(lv/10));}
function xpRequired(level){return level>=MAX_LEVEL?0:xpThreshold(level);}
function xpForMonster(level){const lv=Math.max(0,Math.floor(Number(level)||0));return 3*Math.max(1,Math.floor(4*Math.sqrt(lv)));}
root.RemnantRules={MAX_LEVEL,CLASSES,STAT_SCHEMA,EXTRA_STATS,CREATION_STATS,DAMAGE_TYPES,escapeHTML,round2,clampLevel,basicAttack,statsFor,aliases,effectiveStat,coefficient,damageTypeOf,damageRange,attackMultiplier,projectedDamageRange,rawDamage,mitigate,finalDamageRange,damageAppearance,rollInt,hitChance,statusSucceeds,effectRequiresHit,createCooldown,cooldownRemaining,createTimedEffect,beginSourceTurn,endSourceTurn,turnOrder,rollInitiative,shieldAmount,healingRange,targetAllowed,isArea,affected,effectPrepared,effectReference,skillMetadata,skillMetaHTML,skillBodyHTML,skillInfo,STATUS_LABELS,skillList,xpThreshold,xpRequired,xpForMonster,defaultLoadout:()=>[]};
})(globalThis);
