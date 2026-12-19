(function(root){
'use strict';
const R=root.RemnantRules,esc=R.escapeHTML;
const cost=(level,relz,...materials)=>({level,relz,materials});
const plans=[
 [cost(1,100,['stone',1,1]),cost(10,200,['stone',2,3]),cost(20,450,['stone',3,3]),cost(30,750,['copper',2,3]),cost(40,1000,['copper',3,3]),cost(50,1500,['copper',4,3]),cost(60,2000,['copper',5,3])],
 [cost(5,150,['wood',1,1]),cost(15,250,['wood',2,3]),cost(25,500,['wood',3,3]),cost(35,850,['sandal',2,3]),cost(45,1200,['sandal',3,3]),cost(55,1675,['sandal',4,3]),cost(65,2250,['sandal',5,3])],
 [[5,150,1,1],[15,250,2,2],[25,500,3,2],[35,850,3,4],[45,1200,4,2],[55,1675,4,4],[65,2250,5,2]]
  .map(([level,relz,tier,amount])=>cost(level,relz,['hide',tier,amount],['gem',tier,amount]))
];
const crown={foxMissingRatio:.0025,foxMinimum:1,foxBypass:.0025};
const sets={
 anastasia:[
  ['Dây Chuyền Ma Mị',{innerPower:2.5},{internalEnergy:.4}],
  ['Áo Choàng Tâm Linh',{armor:2,magicResist:3}],
  ['Vòng Tay Ác Mộng',null,null,{nightmare:2},r=>`Đánh thường gây thêm ${2*r}% sát thương, tăng thành ${3*r}% lên mục tiêu đang Điên Loạn.`]
 ],
 bruno:[
  ['Dao Móc Linh Động',{strength:3},{critChance:.5}],
  ['Phi Phong Đạo Chích',{armor:3}],
  ['Mặt Nạ Hóa Trang',null,null,{duelist:2.5,nearbyHeal:.02},r=>`Đánh thường gây thêm ${R.round2(2.5*r)}% sát thương. Khi một kẻ địch trong bán kính 2.2 m bị hạ, hồi 2% Máu đã mất.`]
 ],
 carlia:[
  ['Đàn Cổ Đại',{innerPower:2},null,{supportOutput:.02},r=>`Tăng ${2*r}% lượng hồi Máu và Khiên Ảo do kỹ năng tạo.`],
  ['Trang Phục Tinh Linh',{magicResist:2.5,evasion:2.5}],
  ['Vòng Cổ Âm Sắc',null,null,{tone:2},r=>`Mỗi đòn đánh thường hoặc lần thi triển kỹ năng gây sát thương thành công cộng 1 Âm Sắc. Đủ 3 lớp, lần đánh trúng kế tiếp gây thêm ${2*r}% sát thương và hồi ${2*r}% Năng lượng đã mất.`]
 ],
 cynthia:[
  ['Nộ Sư Kiếm',{strength:3,innerPower:2}],
  ['Hoàng Sư Mao Giáp',{armor:2.5,magicResist:2.5}],
  ['Hạng Liên Kim Hống',null,null,{swordFocus:2},r=>`Khi có Tâm Kiếm, tăng ${2*r}% Chính xác và ${2*r} điểm % Tỉ lệ chí mạng.`]
 ],
 fleurdelys:[
  ['Thủy Ma Kiếm',{innerPower:2.5},null,{markPower:.025},r=>`Tăng ${R.round2(2.5*r)}% sát thương từ Thủy Ấn.`],
  ['Thủy Ngư Tâm Y',{magicResist:3,accuracy:3}],
  ['Vương Miện Ngọc Nữ',null,null,{remark:2.5},r=>`Khi kích hoạt Thủy Ấn, có ${R.round2(2.5*r)}% xác suất đặt lại Thủy Ấn trên mục tiêu còn sống.`]
 ],
 robin:[
  ['Song Đao Ma Quái',{strength:3},{armorPenetration:.5}],
  ['Phi Phong Tử Thần',{evasion:3}],
  ['Bao Ám Khí',null,null,{dodgeKit:1},r=>`Mỗi lần né thành công, hồi ${r}% Năng lượng đã mất và nhận thêm ${R.round2(1.5*r)} điểm % Sát thương chí mạng trong lượt kế tiếp.`]
 ],
 samaira:[
  ['Vũ Khí Linh Hồn',{strength:3},{omniVamp:.5}],
  ['Phục Trang Thuyền Trưởng',{armor:2.5,magicResist:2.5}],
  ['Tiểu Cẩu Kỳ Lạ',null,{critDamage:2},null,r=>`Quỷ Cẩu cũng nhận ${2*r} điểm % Sát thương chí mạng từ món này.`]
 ],
 sativa:[
  ['Độc Dược Tàn Quyển',{innerPower:3},{energy:.75}],
  ['Áo Tà Thuật Sư',{magicResist:2.5},{internalEnergy:.25}],
  ['Bình Độc Dược',null,null,{afflicted:2},r=>`Gây thêm ${2*r}% sát thương lên mục tiêu đang mang bất lợi do Sativa gây ra.`]
 ],
 wrathnar:[
  ['Chiến Rìu Ngàn Cân',{strength:3}],
  ['Hoàng Kim Chiến Giáp',{armor:2.5,health:2.5},null,{turnHeal:.005},r=>`Đầu lượt, hồi ${R.round2(.5*r)}% Máu đã mất.`],
  ['Đầu Khôi Vinh Quang',null,{damageReduction:.25},{lowHealthWard:.25},r=>`Khi còn dưới 35% Máu, Giảm thương từ món này tăng thành ${R.round2(.5*r)}%.`]
 ],
 zagreus:[
  ['Tử Tinh Lôi Kiếm',{strength:2.5,innerPower:1.5}],
  ['Thiểm Lôi Giáp',{armor:2,magicResist:1.5}],
  ['Găng Tay Pháp Thuật',null,null,{lightning:2.5},r=>`Đánh trúng bằng kỹ năng sát thương có ${R.round2(2.5*r)}% xác suất gây thêm sát thương Phép bằng 1% Máu tối đa mục tiêu.`]
 ],
 irisha:[
  ['Hồ Ly Pháp Cầu',{innerPower:2.5,accuracy:2.5}],
  ['Môn Đồ Sekhmet',{armor:1,magicResist:2.5}],
  ['Vương Miện Nữ Hồ',null,null,crown,r=>`Mỗi lượt, Hoả Hồ gây thêm sát thương bằng ${R.round2(r*crown.foxMissingRatio*100)}% Máu đã mất của mục tiêu. Tăng ${r*crown.foxMinimum} Sát thương Phép tối thiểu và bỏ qua thêm ${R.round2(r*crown.foxBypass*100)}% Kháng Phép của mục tiêu.`]
 ]
};
const itemsByOwner=Object.fromEntries(Object.entries(sets).map(([owner,defs],row)=>[
 owner,defs.map(([name,percent,flat,flags,describe],slot)=>({
  id:owner+'-'+(slot+1),name,percent,flat,flags,describe,exactPercent:owner==='irisha',plans:plans[slot],art:{atlas:Math.floor(row/5)+1,row:row%5,col:slot}
 }))
]));
const items=id=>itemsByOwner[id]||[];
function normalize(id,old,level){
 return Object.fromEntries(items(id).map(item=>[
  item.id,Math.max(0,Math.min(item.plans.filter(step=>step.level<=level).length,Math.floor(Number(old?.[item.id])||0)))
 ]));
}
const minimum=key=>root.RemnantProgression.RATE_KEYS.has(key)?.1:1;
function statBonus(item,key,rank,base=0){
 const percent=item.percent?.[key],flat=item.flat?.[key];
 // At low levels a one-point floor would turn 1% armour into up to 14%.
 if(item.exactPercent&&percent)return R.round2(base*percent*rank/100);
 return R.round2((percent>0?Math.max(base*percent/100,minimum(key))*rank:0)
  +(flat>0?Math.max(flat,minimum(key))*rank:0));
}
function applyStats(stats,owner,ranks){
 const flags={};
 for(const item of items(owner)){
  const rank=ranks[item.id];
  if(!rank)continue;
  for(const key of new Set([...Object.keys(item.percent||{}),...Object.keys(item.flat||{})]))
   stats[key]=R.round2((stats[key]||0)+statBonus(item,key,rank,stats[key]||0));
  for(const [key,amount] of Object.entries(item.flags||{}))flags[key]=(key==='nearbyHeal'?amount:amount*rank);
 }
 if(flags.supportOutput)stats.passiveFlags.supportOutput=(stats.passiveFlags.supportOutput||0)+flags.supportOutput;
 if(Object.keys(flags).length)stats.passiveFlags.companionGear=flags;
}
const count=value=>Math.max(0,Math.floor(Number(value)||0));
function requirements(profile,member,item){
 const rank=member.gearRanks[item.id];
 const step=item.plans[rank];
 const materials=step?.materials.map(([family,tier,need])=>{
  const id=`industrial-${family}-${tier}`;
  return {id,need,have:count(profile.world?.materials?.[id])};
 })||[];
 return {rank,step,materials,relz:count(profile.relz)};
}
function reason(member,{step,materials,relz}){
 if(!member.unlocked)return 'Đồng Hành chưa mở khóa.';
 if(!step)return 'Đã đạt bậc tối đa.';
 if(member.level<step.level)return `Cần Đồng Hành đạt Lv.${step.level}.`;
 if(materials.some(({have,need})=>have<need))return 'Chưa đủ nguyên liệu.';
 if(relz<step.relz)return 'Chưa đủ Relz.';
 return '';
}
function upgrade(profile,owner,itemId){
 const item=items(owner).find(piece=>piece.id===itemId);
 if(!item)return false;
 const member=root.RemnantCompanions.state(profile,owner),needed=requirements(profile,member,item);
 if(reason(member,needed))return false;
 for(const {id,have,need} of needed.materials)profile.world.materials[id]=have-need;
 profile.relz=needed.relz-needed.step.relz;
 member.gearRanks[item.id]=needed.rank+1;
 return true;
}
function setTestRank(profile,owner,itemId,rank){
 if(profile.testServer!==true||!Number.isInteger(rank)||profile.ranked?.current?.status==='active')return false;
 const item=items(owner).find(i=>i.id===itemId);if(!item||rank<0||rank>item.plans.length)return false;
 const member=root.RemnantCompanions.state(profile,owner);if(!member.unlocked||member.gearRanks[itemId]===rank)return false;
 member.gearRanks[itemId]=rank;return true;
}
const artHTML=({art})=>`<span class="companion-gear-art companion-gear-atlas-${art.atlas}" style="--gear-x:${art.col*50}%;--gear-y:${art.row*25}%" aria-hidden="true"></span>`;
function bonusHTML(item,rank){
 if(!rank)return '<p>Chưa có chỉ số cộng thêm.</p>';
 const P=root.RemnantProgression;
 const entries=[
  ...Object.entries(item.percent||{}).map(([key,value])=>[key,`+${(value*rank).toFixed(1)}%`]),
  ...Object.entries(item.flat||{}).map(([key])=>[key,`+${P.formatStat(key,statBonus({flat:item.flat},key,rank))}`])
 ];
 return `${entries.length?`<div class="item-primary">${entries.map(([key,value])=>`<div><span>${P.labels[key]}</span><b>${value}</b></div>`).join('')}</div>`:''}${item.describe?`<p>${esc(item.describe(rank))}</p>`:''}`;
}
function detailHTML(member,item,needed){
 const {rank,step,materials,relz}=needed,format=root.RemnantEconomy.format;
 const req=(name,have,need)=>`<li class="${have<need?'is-short':''}"><span>${esc(name)}</span><b>${format(have)} / ${format(need)}</b></li>`;
 return `<div class="item-details companion-gear-details">
  <div class="companion-gear-tip-heading">${artHTML(item)}<div><strong>${esc(item.name)}</strong><small>Trang bị Đồng Hành</small></div></div>
  <h4>Hiện tại · Bậc ${rank}</h4>${bonusHTML(item,rank)}
  ${member.testServer?`<p>Điều chỉnh bậc 0–${item.plans.length} trong server thử nghiệm.</p>${step?`<h4>Bậc tiếp theo · ${rank+1}</h4>${bonusHTML(item,rank+1)}`:''}`:step?`<h4>Bậc tiếp theo · ${rank+1}</h4>${bonusHTML(item,rank+1)}
   <h4>Yêu cầu nâng bậc · Lv.${step.level}</h4>
   <ul>${materials.map(({id,have,need})=>req(root.RemnantWorld.MATERIALS[id].name,have,need)).join('')}${req('Relz',relz,step.relz)}</ul>`:'<p>Đã đạt bậc tối đa.</p>'}
  ${!member.testServer&&step&&reason(member,needed)?`<small>${esc(reason(member,needed))}</small>`:''}</div>`;
}
function panel(profile,owner,member,canEdit){
 return `<section class="companion-gear-panel" aria-labelledby="companion-gear-heading"><h2 id="companion-gear-heading">Trang Bị Đồng Hành</h2>
  <div class="companion-gear-grid">${items(owner).map(item=>{
   const needed=requirements(profile,member,item);
   const blocked=reason(member,needed)||(!canEdit?'Chỉ nâng bậc ngoài chiến đấu.':'');
   return `<article class="companion-gear-card" data-companion-gear="${item.id}">
    <button type="button" class="companion-gear-info" data-companion-gear-info="${item.id}" data-tooltip-style="item" data-tooltip-heading="${esc(item.name)}" data-tooltip="${esc(item.name)}" data-tooltip-html="${esc(detailHTML(member,item,needed))}" aria-label="Xem ${esc(item.name)}, bậc ${needed.rank}">${artHTML(item)}<span><strong>${esc(item.name)}</strong><small>Bậc ${needed.rank} / ${item.plans.length}</small></span></button>
    ${profile.testServer?`<div class="companion-test-rank" aria-label="Bậc ${esc(item.name)}"><button type="button" data-companion-gear-rank="${item.id}" data-rank-delta="-1" aria-label="Giảm bậc ${esc(item.name)}" ${!canEdit||needed.rank===0?'disabled':''}>−</button><b>${needed.rank}</b><button type="button" data-companion-gear-rank="${item.id}" data-rank-delta="1" aria-label="Tăng bậc ${esc(item.name)}" ${!canEdit||needed.rank===item.plans.length?'disabled':''}>+</button></div>`:`<button type="button" class="companion-gear-upgrade" data-companion-gear-upgrade="${item.id}" aria-label="Nâng ${esc(item.name)}" ${blocked?`disabled aria-description="${esc(blocked)}"`:''}>${needed.step?'Nâng bậc':'Tối đa'}</button>`}
   </article>`;
  }).join('')}</div></section>`;
}
const flags=unit=>unit.passives?.companionGear||unit.passiveFlags?.companionGear;
const affliction=(source,target)=>source.id&&Object.values(target?.statuses||{}).some(e=>e.sourceId===source.id&&(e.permanent||e.turns>0)&&e.polarity==='negative');
function afflictedBonus(source,target){
 const bonus=flags(source)?.afflicted;
 return bonus&&affliction(source,target)?bonus:0;
}
const afflictedMultiplier=(source,target)=>1+afflictedBonus(source,target)/100;
function multiplier(source,skill,target){
 const g=flags(source);
 if(!g)return 1;
 const basic=skill.id==='attack',power=(basic?(g.duelist||0)+(g.nightmare||0)*(target?.statuses?.madness?1.5:1):0)
  +afflictedBonus(source,target)
  +(!skill.skipSoundColor&&source.buffs?.soundColor?.stacks===3?g.tone||0:0);
 return 1+power/100;
}
function stat(unit,key,value){
 const g=flags(unit);
 if(!g)return value;
 if(g.swordFocus&&unit.buffs?.psychicSword?.turns>0){
  if(key==='accuracy')return value*(1+g.swordFocus/100);
  if(key==='critChance')return value+g.swordFocus;
 }
 if(key==='damageReduction'&&g.lowHealthWard&&unit.maxhp>0&&unit.hp<unit.maxhp*.35)return value+g.lowHealthWard;
 if(key==='critDamage')return value+(unit.buffs?.hiddenBlades?.amount||0);
 return value;
}
function attackHit(source,castState,ctx){
 const power=flags(source)?.tone;
 if(!power||source.hp<=0||castState.soundColorEarned||castState.soundColorUsed)return;
 const C=root.RemnantCombat,stacks=source.buffs.soundColor?.stacks||0;
 if(stacks>=3){
  delete source.buffs.soundColor;
  ctx.emit?.('expire',{target:source,type:'soundColor'});
  C.restoreEnergy(source,(source.maxMana-source.mana)*power/100,ctx);
  castState.soundColorUsed=true;
 }else{
  castState.soundColorEarned=true;
  C.applyEffect(source,source,{type:'soundColor',turns:1,permanent:true,stacks:stacks+1,displayCount:String(stacks+1),amount:power,durationLabel:'Đến khi kích hoạt'},ctx,{roll:false});
 }
}
function beginTurn(unit,ctx){
 const g=flags(unit);
 if(!g||unit.hp<=0)return;
 const C=root.RemnantCombat;
 if(g.turnHeal)C.heal(unit,(unit.maxhp-unit.hp)*g.turnHeal,ctx,{source:unit,kind:'equipment'});
 if(unit.nextHiddenBlades){
  if(C.applyEffect(unit,unit,{type:'hiddenBlades',turns:1,amount:unit.nextHiddenBlades},ctx,{roll:false})){
   // An effect armed before this turn expires when this turn ends.
   unit.buffs.hiddenBlades.createdSourceTurn=unit.turnCount-1;
   unit.buffs.hiddenBlades.lastSourceEndTurn=unit.turnCount-1;
  }
  delete unit.nextHiddenBlades;
 }
}
function dodged(unit,ctx){
 const rank=flags(unit)?.dodgeKit;
 if(!rank||unit.hp<=0)return;
 root.RemnantCombat.restoreEnergy(unit,(unit.maxMana-unit.mana)*rank/100,ctx);
 unit.nextHiddenBlades=(unit.nextHiddenBlades||0)+1.5*rank;
}
function defeated(unit,others,ctx){
 for(const ally of others){
  const ratio=flags(ally)?.nearbyHeal;
  if(ratio&&ally.hp>0&&ally.team!==unit.team&&Math.hypot(ally.x-unit.x,ally.y-unit.y)<=2.2+1e-9)
   root.RemnantCombat.heal(ally,(ally.maxhp-ally.hp)*ratio,ctx,{source:ally,kind:'equipment'});
 }
}
function spellProc(source,target,skill,random){
 const chance=flags(source)?.lightning;
 return chance&&skill&&skill.id!=='attack'&&target.hp>0&&random()*100<chance?target.maxhp*.01:0;
}
root.RemnantCompanionGear={items,normalize,applyStats,requirements,reason,upgrade,setTestRank,panel,flags,afflictedMultiplier,multiplier,stat,attackHit,beginTurn,dodged,defeated,spellProc};
})(globalThis);
