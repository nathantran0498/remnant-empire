(function(root){
'use strict';
const B=root.RemnantBalance,R=root.RemnantRules,esc=x=>R.escapeHTML(String(x)),fmt=x=>Number(x).toLocaleString('vi-VN',{maximumFractionDigits:6});
const labels={foxFire:'Hoả Hồ',foxSteps:'Bỏng Chân',foxWarmth:'Hoả Nguyện',foxBlessing:'Chúc Phúc',foxSpirit:'Tăng Nội năng',foxSouls:'Hút hồn',foxBlink:'Khiên Phi Hồ',foxFan:'Mất Thăng Bằng',foxPull:'Kéo',foxStun:'Choáng',foxFocus:'Tăng Chính xác',foxCharm:'Quyến Rũ',foxAura:'Hào quang',foxBreak:'Giảm Kháng',foxShred:'Giảm Kháng',foxKill:'Hồi Máu khi hạ địch',foxSlow:'Làm Chậm',foxDisarm:'Giải Giới',...B.names,base:'Gốc',growth:'Mỗi cấp',physical:'Vật lý',magic:'Phép',secondary:'Sát thương kèm',rangedPhysical:'Vật lý tầm xa',healing:'Hồi máu',min:'Tối thiểu',max:'Tối đa',cost:'Năng lượng',cd:'Hồi chiêu',shieldFlat:'Khiên gốc',shieldHealth:'Khiên theo Máu',shieldInnerPower:'Khiên theo Nội lực',shieldMana:'Khiên theo năng lượng',aura:'Hào quang',status:'Hiệu ứng',statuses:'Hiệu ứng',buffs:'Có lợi',passive:'Nội tại',bonus:'Cộng thêm',onHitBuffs:'Khi đánh trúng',statFlat:'Điểm',statPercent:'Tỉ lệ',amount:'Lượng',minimum:'Tối thiểu',ratio:'Tỉ lệ',chance:'Xác suất (%)',power:'Cường độ',scale:'Hệ số',healthRatio:'Tỉ lệ Máu',innerScale:'Hệ số Nội lực',threshold:'Ngưỡng',missingRatio:'Tỉ lệ đã mất',damage:'Sát thương',drain:'Hút',targetHealthDamage:'Theo Máu tối đa địch',targetMissingDamage:'Theo Máu đã mất của địch',ignoreArmor:'Bỏ qua Giáp',heal:'Hồi máu',critBonus:'Chí mạng cộng thêm',revive:'Hồi sinh',flat:'Cố định',summon:'Triệu hồi',defense:'Phòng thủ',shield:'Khiên',onHitEnergy:'Hồi năng lượng',cap:'Giới hạn',procChance:'Xác suất kích hoạt (%)',applicationChance:'Xác suất áp dụng (%)',crit:'Chí mạng',waterMarkBonus:'Thủy Ấn',slowChance:'Xác suất làm chậm (%)',psychicBloodlion:'Huyết Sư Toàn Kích',psychicDisarm:'Giải giới (%)',robinBleed:'Chảy máu (%)',sativaRaise:'Hồi sinh',trueOnHit:'Sát thương Chuẩn',healHealth:'Hồi theo Máu',hpCost:'Máu tiêu hao',reflect:'Phản sát thương',penetration:'Xuyên',per:'Mỗi lớp',turns:'Số lượt',shieldTurns:'Lượt khiên',stunTurns:'Lượt choáng',buffTurns:'Lượt có lợi',trapTurns:'Lượt bẫy',zoneTurns:'Số lượt vùng',debuffTurns:'Lượt bất lợi'};
Object.assign(labels,{
 vengeance:'Báo Thù',westDrain:'Hút Năng lượng',woundedVamp:'Hút máu thêm tối đa (%)',regen:'Hồi phục mỗi lượt',healthRatioOverride:'Tỉ lệ Máu thay thế',endurance:'Bền bỉ',shieldBurst:'Khiên phát nổ',combination:'Phối hợp',missingHealPerHit:'Hồi theo Máu đã mất mỗi đòn',penetrationProc:'Kích hoạt xuyên giáp',ignore:'Bỏ qua',statusResistance:'Kháng hiệu ứng',healingBonus:'Hồi máu cộng thêm',statusGroup:'Nhóm hiệu ứng',effects:'Hiệu ứng',areaSupport:'Hỗ trợ vùng',buff:'Có lợi',extendDebuffChance:'Xác suất kéo dài bất lợi (%)',protectiveField:'Vùng bảo vệ',reduction:'Mức giảm',aftershock:'Dư chấn',targetHealth:'Theo Máu mục tiêu',executeThreshold:'Ngưỡng kết liễu',bonusBelow:'Thưởng dưới ngưỡng',shieldPerHit:'Khiên mỗi đòn',debuffDamage:'Sát thương theo bất lợi',celestialStep:'Chí mạng mỗi lớp',poisonVolley:'Loạt độc',mortalWound:'Vết thương',dodgeDagger:'Né đòn',evasionIgnore:'Bỏ qua Né tránh',trapStatus:'Hiệu ứng bẫy',rangerTwin:'Mũi tên thứ hai',trueMin:'Chuẩn tối thiểu',trueMax:'Chuẩn tối đa',bloodSpirit:'Huyết linh',casterField:'Vùng phép',ownedDebuffBonus:'Theo bất lợi tự gây',drainMin:'Hút tối thiểu',minHealthRatio:'Ngưỡng Máu tối thiểu',singleTargetVampMin:'Hút máu đơn tối thiểu',manaGainRatio:'Tỉ lệ hồi Năng lượng',healingRatio:'Tỉ lệ hồi máu',healingMin:'Hồi tối thiểu',reflectRatio:'Tỉ lệ phản',darkShroud:'Áo choàng bóng tối',killHeal:'Hồi khi hạ địch',trueProc:'Kích hoạt sát thương Chuẩn',anyDebuffBonus:'Theo bất lợi bất kỳ',stealBuffChance:'Xác suất cướp hiệu ứng (%)',zoneStatus:'Hiệu ứng vùng',extraCost:'Tiêu hao thêm',eternalMana:'Nội năng cộng thêm',
 mindCharm:'Quyến Rũ',perThreat:'Mỗi lớp Đe Dọa',madnessBonus:'Thưởng Điên Loạn',refundRatio:'Tỉ lệ hoàn trả',mindField:'Giới Hạn Tâm Linh',shieldInner:'Khiên theo Nội lực',madnessEcho:'Dư âm',fatigueChance:'Xác suất kiệt sức (%)',mindInsight:'Tâm linh',mindChaos:'Kịch Bản Hỗn Loạn',extendChance:'Xác suất kéo dài (%)',mindSilence:'Đoạt Ngôn',refund:'Hoàn lại',mindMemory:'Đánh Cắp Ký Ức',psychicThread:'Sợi Tơ Không Gian',psychicCircles:'Song Kiếm Khoá Mệnh',psychicWard:'Linh Kiếm Hộ Thân',psychicPride:'Kiếm Sư Kiêu Hãnh',tidalStep:'Vũ Phong Hồi Bộ',waterMarkStun:'Xác suất Choáng (%)',lifeFlow:'Sinh lực',waterHarmony:'Thủy Phong Giao Hòa',markShield:'Khiên từ ấn',markShieldHealth:'Khiên theo Máu',markShieldTurns:'Lượt khiên từ ấn',fleurIsolation:'Thưởng đơn mục tiêu',fleurReturn:'Hoàn di chuyển (m)',fleurUndertow:'Nghịch Triều Kiếm',recovery:'Hồi phục',slow:'Làm Chậm',evasionLoss:'Giảm Né tránh',fleurConcord:'Cộng hưởng',fleurAccord:'Hiệp Triều',fleurTwin:'Đòn thứ hai',challenge:'Canh Bạc Kiêu Ngạo',hookCombo:'Cú Cướp Ngoạn Mục',brunoSiphon:'Hút Năng lượng',brunoPressure:'Áp chế',killPower:'Thưởng khi hạ địch',brunoSmoke:'Hư Chiêu',brunoOpening:'Đòn mở đầu',brunoShatter:'Phá Thế',
 energyRefrain:'Âm Ba',areaShield:'Khiên vùng',missingHeal:'Hồi theo Máu đã mất',areaHealing:'Hồi máu vùng',supportOutput:'Hỗ trợ',carliaResonance:'Cộng Âm',carliaHarmony:'Hòa âm',carliaDelay:'Lưu Phách',carliaTuning:'Định Âm',received:'Nhận vào',carliaGuidance:'Thanh Âm Dẫn Lối',carliaDuet:'Song Tấu',carliaCoda:'Vãn Khúc Hộ Thân',houndCrit:'Chí mạng cùng Quỷ Cẩu',houndOrder:'Lệnh Săn Hồn',samairaGuide:'Dẫn Hồn Đạn',soulHunt:'Liệp Tức',fireChance:'Xác suất gây Lửa Hồn (%)',samairaCross:'Giao Tuyến Kinh Hoàng',soulOath:'Khế ước',samairaBind:'Dương Gian Trói Buộc',samairaFinal:'Đòn cuối',mutantPoison:'Dị Độc',resistLoss:'Giảm kháng',mutantPoisonBonus:'Thưởng độc biến dị',retaliationHealth:'Phản đòn theo Máu',retaliationPower:'Phản đòn theo sức công',darkArts:'Bí Thuật Hắc Ám',sporeTransfer:'Chuyển bào tử',sativaNeedle:'Kim độc',sativaFeed:'Hấp thu',sativaSeal:'Phong ấn',sativaConduit:'Dẫn truyền',sativaRefresh:'Làm mới',own:'Bản thân',other:'Đối tượng khác',sativaFinal:'Đòn cuối',
 electricCharge:'Điện Tích',collision:'Va chạm',stormRing:'Vòng sét',zagField:'Điện trường',zagStep:'Tỉ lệ hồi Máu',zagRing:'Vòng sét',zagStride:'Nhanh nhẹn',zagStorm:'Bão Điện Từ',zagMagnet:'Từ trường',anchorHealth:'Mốc Máu',trueDamageBelow:'Ngưỡng sát thương Chuẩn',woundedRecovery:'Hồi khi bị thương',shieldRatio:'Tỉ lệ khiên',wrathStand:'Trụ vững',wrathDisarm:'Xác suất Giải Giới (%)',wrathDread:'Kinh hãi',fullHitEnergy:'Hồi Năng lượng khi trúng đủ',accuracyLoss:'Giảm Chính xác',guaranteedStatusBelow:'Ngưỡng chắc chắn áp dụng',evasionPercent:'Tỉ lệ Né tránh',firstHitReduction:'Giảm sát thương đầu tiên',deathblade:'Lưỡi Đao Tử Thần',bloodSeal:'Huyết ấn',robinEscape:'Né tránh',robinShadow:'Bóng đen',robinPulse:'Xung lực',robinBreath:'Vận khí',robinPursuit:'Truy kích',robinFinal:'Đòn cuối',pierceProc:'Kích hoạt xuyên giáp',secondaryMissing:'Sát thương kèm theo Máu đã mất',executePower:'Kết liễu',npcHeal:'Hồi máu',npcHitHeal:'Hồi khi đánh trúng',factoryEnergySiphon:'Hút Năng lượng',factoryMissingHealth:'Theo Máu đã mất'
});
const describe=path=>path.split('.').map(k=>labels[k]||(/^\d+$/.test(k)?Number(k)+1:k.replace(/([a-z])([A-Z])/g,'$1 $2'))).join(' · ');
const pathLabels={
 'gourd.chance':'Hồ Lô · Xác suất giam (%)','bladeVamp.chance':'Bảo Kiếm · Xác suất hút máu (%)',
 'foxFire.scale':'Hoả Hồ · Tối thiểu theo Nội lực','foxFire.missingRatio':'Hoả Hồ · Máu đã mất của địch',
 'foxSteps.procChance':'Bỏng Chân · Xác suất mỗi mét (%)','foxSteps.scale':'Bỏng Chân · Nội lực',
 'foxWarmth.healingRatio':'Hồi theo Máu đã mất','foxWarmth.missingRatio':'Hồi theo Năng lượng đã mất',
 'foxBlessing.healingRatio':'Hồi mỗi lượt theo Máu tối đa','foxBlessing.power':'Tăng sát thương lên địch có Hoả Hồ',
 'foxSouls.chance':'Hút hồn · Xác suất cơ bản (%)','foxSouls.procChance':'Hút hồn · Xác suất khi có Hoả Hồ (%)',
 'foxSouls.healingRatio':'Hút hồn · Hồi theo Máu tối đa của địch','foxBlink.base':'Khiên Ảo cơ bản','foxBlink.missingRatio':'Khiên theo Máu đã mất',
 'foxFan.power':'Mất Thăng Bằng · Giảm Né tránh','passive.foxFocus.power':'Tỉ lệ tăng Chính xác mỗi lần',
 'foxKill.healingRatio':'Hạ địch · Hồi theo Máu tối đa',
 'passive.combination.min':'Đánh thêm · Tỉ lệ tối thiểu','passive.combination.max':'Đánh thêm · Tỉ lệ tối đa',
 'penetrationProc.ignore':'Tỉ lệ Giáp bỏ qua','debuffDamage.per':'Tăng sát thương mỗi bất lợi','debuffDamage.max':'Tăng sát thương tối đa',
 'mindCharm.perThreat':'Quyến Rũ · Xác suất mỗi lớp Đe Doạ (điểm %)','passive.mindInsight':'Năng lượng hồi khi địch trượt','mindChaos.power':'Tăng sát thương khi Điên Loạn','mindSilence.refund':'Năng lượng hồi mỗi địch Câm Lặng',
 'psychicCircles.power':'Vòng Tâm Kiếm · Tỉ lệ sát thương','psychicCircles.armor':'Phá Giáp · Tỉ lệ','psychicCircles.heal':'Hồi theo Máu đã mất','psychicWard.power':'Giảm sát thương nhận',
 'passive.psychicBloodlion':'Đánh thêm · Tỉ lệ Sư Hồng Kiếm','passive.psychicThread.health':'Phép · Tỉ lệ Máu tối đa địch','passive.psychicThread.chance':'Xác suất Làm Chậm (%)',
 'passive.fleurConcord':'Chính xác đồng minh','fleurTwin':'Nhát hai · Tỉ lệ sát thương','fleurIsolation':'Thủy Ấn · Tăng sát thương khi đơn độc',
 'brunoSmoke.power':'Nhược Thị · Giảm tầm đánh','brunoSmoke.accuracy':'Nhược Thị · Giảm Chính xác','passive.brunoOpening':'Tỉ lệ Giáp bỏ qua',
 'carliaCoda.power':'Miễn Tử · Tăng Giáp và Kháng phép','carliaTuning.penetration':'Xuyên Giáp và Kháng phép (điểm %)','carliaTuning.received':'Tăng hồi Máu và Khiên Ảo nhận vào',
 'summon.evasion':'Quỷ Cẩu · Hệ số Né tránh','summon.defense':'Quỷ Cẩu · Hệ số Giáp, Kháng phép, Chính xác','summon.chance':'Quỷ Cẩu · Chảy Máu (%)',
 'samairaGuide.scale':'Dẫn Hồn · Hệ số Sức mạnh','samairaGuide.health':'Khiên theo Máu tối đa','samairaCross.scale':'Vồ · Hệ số sát thương cơ bản của Quỷ Cẩu','houndOrder.scale':'Vồ · Hệ số sát thương cơ bản của Quỷ Cẩu','passive.soulHunt.health':'Liệp Tức · Tỉ lệ Máu địch đã mất','samairaBind.ratio':'Hồi theo Máu đã mất','samairaFinal':'Tăng sát thương sau khi cắn',
 'mutantPoison.healthRatio':'Dị Độc · Máu tối đa địch mỗi tầng','mutantPoison.innerScale':'Dị Độc · Nội lực Sativa mỗi tầng','mutantPoison.resistLoss':'Dị Độc · Giảm Kháng Phép mỗi tầng',
 'sativaRaise':'Hồi sinh · Tỉ lệ chỉ số','passive.sativaConduit':'Xác suất lây (%)','sativaFinal':'Tăng sát thương mỗi lớp Dị Độc','sativaNeedle':'Tăng sát thương khi đủ lớp',
 'stormRing.scale':'Phép · Hệ số Nội lực','stormRing.slow':'Làm Chậm · Giảm Tốc độ','electricCharge.healthRatio':'Điện Tích · Máu tối đa địch mỗi lớp',
 'zagStorm.min':'Phép mỗi nhịp · Gốc tối thiểu','zagStorm.max':'Phép mỗi nhịp · Gốc tối đa','zagStorm.scale':'Phép mỗi nhịp · Hệ số Nội lực','zagStorm.chance':'Phá Giáp / Giảm Kháng (%)',
 'zagField.bonus':'Phép trong vùng · Hệ số Nội lực','zagMagnet.healthRatio':'Phép mỗi lượt · Máu tối đa địch','zagMagnet.anchorHealth':'Máu mốc · Máu tối đa Zagreus','passive.zagRing':'Điện Hoàn · Tăng Sức mạnh',
 'robinShadow':'Bóng Đen · Tỉ lệ sát thương','robinPulse':'Hồi theo Máu địch thực mất','robinPursuit':'Xuyên Giáp (điểm %)','robinFinal':'Tăng sát thương sau áp sát',
 'passive.wrathDread':'Giảm sát thương lên đồng minh','passive.wrathStand.defense':'Thủ Thế · Tăng Giáp và Kháng phép',
 'secondaryMissing.ratio':'Phép kèm · Máu đã mất của địch','secondaryMissing.minimum':'Phép kèm · Tối thiểu','factoryMissingHealth':'Vật lý · Máu đã mất của địch'
};
const effectLabels={
 mindLock:{power:'Giảm Kháng phép và Chính xác'},mindBurden:{power:'Giảm Nội năng'},nightmareVessel:{power:'Tỉ lệ chuyển sát thương'},
 goldMane:{chance:'Xác suất hồi Năng lượng (%)',energy:'Năng lượng hồi'},brunoTaunt:{power:'Giảm sát thương gây ra',missingRatio:'Máu đã mất của địch',killPower:'Tăng Sức mạnh khi hạ địch'},
 slow:{power:'Giảm Tốc độ'},offBalance:{power:'Giảm Né tránh'},armorBreak:{power:'Giảm Giáp'},resistBreak:{power:'Giảm Kháng phép'},
 zagChain:{chance:'Xác suất thêm Điện Tích (%)'},lifelineSong:{ratio:'Hồi theo Máu đã mất'},vanguardOath:{ratio:'Tỉ lệ chuyển sát thương'},
 wrathMight:{defense:'Tăng Giáp và Kháng phép',ratio:'Khiên theo sát thương',cap:'Giới hạn theo Máu tối đa'}
};
const categories={h:'Class',c:'Đồng hành',m:'Quái vật'};
function portrait(a){
 const [type,id]=a.key.split('/');
 return root.RemnantActors.combatPortrait(type==='h'?{classId:id}:type==='c'?{companionId:id}:{foeType:WModel(id),archetype:root.RemnantWorld.FOES[id].kind});
}
function WModel(id){return root.RemnantWorld.FOES[id].model||id;}
function create({cloud,create:play,resume}){
 const screen=document.querySelector('#character-screen'),host=document.createElement('section');
 host.hidden=true;host.id='dev-desk';screen.append(host);
 const $=sel=>host.querySelector(sel);
 let ticket,source,changes={},type='h',region=B.regions.keys().next().value,actor,skill,previewRank=1,level=1,search='',saving=false;
 function entities(){return [...B.actors.values()].filter(a=>a.key.startsWith(type+'/')&&(type!=='m'||B.regions.get(region).ids.has(a.key)));}
 function nativeValue(key,path){
  const a=B.actors.get(key);
  if(a){const [block,k]=path.split('.');return a[block][k];}
  const i=key.lastIndexOf('/');return B.skills.get(key.slice(0,i)).defaults[+key.slice(i+1)][path];
 }
 const shippedValue=(key,path)=>B.packaged.values[key]?.[path]??nativeValue(key,path);
 const was=(key,path)=>source.values[key]?.[path]??nativeValue(key,path);
 const value=(key,path)=>changes[key]?.[path]??was(key,path);
 function edit(key,path,v){
  if(v===was(key,path)){
   if(changes[key]){delete changes[key][path];if(!Object.keys(changes[key]).length)delete changes[key];}
  }else (changes[key]??={})[path]=v;
 }
 function rows(){return Object.entries(changes).flatMap(([key,fields])=>Object.entries(fields).map(([path,v])=>({key,path,v})));}
 function field(key,path){
  const initial=nativeValue(key,path),v=value(key,path),[min,max,step]=B.bounds(key,path,initial);
  const rank=B.actors.has(key)?'':' · Bậc '+key.split('/').at(-1);
  const label=rank?fieldLabel(path,skill.raw(Number(key.split('/').at(-1)))):describe(path);
  return `<input type="number" inputmode="decimal" min="${min}" max="${max}" step="${step||'any'}" data-key="${key}" data-path="${path}" class="${v!==was(key,path)?'edited':''}" aria-label="${esc(label+rank)}" title="Máy chủ · ${fmt(was(key,path))}   /   Mặc định v${B.packaged.revision} · ${fmt(shippedValue(key,path))}" value="${v}">`;
 }
 function feedback(text,error=false){const el=$('[role=status]');el.textContent=text;el.classList.toggle('error',error);}
 function footer(){
  const count=rows().length;
  $('#dev-count').textContent=count?count+' thay đổi chưa lưu':'Đã đồng bộ · v'+source.revision;
  $('#dev-review').disabled=$('#dev-undo').disabled=!count;
 }
 function drawList(){
  const list=entities().filter(a=>root.RemnantUI.fold(a.name).includes(root.RemnantUI.fold(search)));
  $('#dev-roster').innerHTML=list.map(a=>`<button data-actor="${a.key}" aria-pressed="${a===actor}"><i>${portrait(a)}</i><span>${esc(a.name)}<small>${a.skills.length?a.skills.length+' kỹ năng':'Sao chép kỹ năng'}${type==='m'?' · Lv.'+a.min+(a.max>a.min?'–'+a.max:''):''}</small></span></button>`).join('')||'<p>Không có kết quả.</p>';
 }
 function sidebar(){
  $('#dev-branch').innerHTML=Object.entries(categories).map(([key,name])=>`<button data-type="${key}" aria-pressed="${key===type}">${name}</button>`).join('');
  $('#dev-region').hidden=type!=='m';$('#dev-filter').value=search;
  drawList();
 }
 function drawStats(){
  const a=actor;
  const hint=a.key==='m/towerMirror'?'Chỉ số chung trước khi áp dụng hệ số từng class. Sức Mạnh gốc dùng để tính cả Sức Mạnh và Nội Lực. Bản Ngã sao chép kỹ năng người chơi mang vào trận.':
   type==='m'?'Quái đơn lẻ · Mặc định hiển thị mức tăng của cấp đầu. Mức tăng tự đặt áp dụng đều mỗi cấp.':'Chưa tính trang bị và nội tại đã học.';
  return `<div class="dev-section"><div><h3>Chỉ số cơ bản</h3><small>${hint}</small></div>
   <label>Xem ở cấp <input type="number" id="dev-level" min="${a.min}" max="${a.max}" value="${level}" ${a.min===a.max?'disabled':''}></label></div>
   <div class="dev-scroll"><table><thead><tr><th>Chỉ số</th><th>Gốc · Lv.${a.min}</th>${a.min===a.max?'':'<th>Mỗi cấp</th>'}<th id="dev-preview"></th></tr></thead>
   <tbody>${Object.keys(a.base).map(k=>`<tr><th>${esc(describe(k))}</th><td>${field(a.key,'base.'+k)}</td>${a.min===a.max?'':'<td>'+field(a.key,'growth.'+k)+'</td>'}<td data-stat="${k}"></td></tr>`).join('')}</tbody></table></div>`;
 }
 // Build previews from the immutable catalog, server revision and unsaved inputs.
 // Never switch the balance revision of a running test battle for the editor.
 function previewSkill(draft){
  const rank=previewRank,s=skill,key=s.key+'/'+rank;
  const required=type==='m'?actor.min:s.level+rank-1;
  const at=Math.max(level,required);
  const stats=B.preview(actor,at,draft);
  const id=actor.key.slice(2);
  if(type==='h')stats.classId=id;
  if(type==='c')stats.companionId=id;
  Object.assign(stats,{level:at,maxhp:stats.health,hp:stats.health,maxMana:stats.energy,mana:stats.energy});
  const unit=B.previewSkill(s,rank,stats,{...source.values[key],...changes[key]});
  const meta=R.skillMetadata(unit);
  const info=[meta.method];
  if(type!=='m'&&s.ranks>1)info.push('Bậc '+rank+' cần Lv.'+required);
  if(meta.range&&meta.range!=='S')info.push(rangeText(unit));
  if(unit.activation!=='passive')info.push(fmt(meta.cost)+' Năng lượng',meta.cd?'Hồi '+fmt(meta.cd)+' lượt':'Không hồi chiêu');
  else if(meta.cd)info.push('Hồi nội tại '+fmt(meta.cd)+' lượt');
  $('#dev-cast').textContent=info.join(' · ');
  $('#dev-reference').textContent='Lv.'+at+' · '+['strength','innerPower','health'].map(k=>describe(k)+' '+fmt(stats[k])).join(' · ');
  $('#dev-description').innerHTML=R.skillBodyHTML(unit,stats);
  for(const b of host.querySelectorAll('[data-rank]'))b.setAttribute('aria-pressed',Number(b.dataset.rank)===rank);
  for(const col of host.querySelectorAll('[data-rank-column]'))col.classList.toggle('dev-selected-rank',Number(col.dataset.rankColumn)===rank);
  const selected=$('thead .dev-selected-rank'),scroll=$('.dev-scroll');
  if(selected&&scroll.scrollWidth>scroll.clientWidth){
   const cell=selected.getBoundingClientRect(),left=$('thead th').getBoundingClientRect().right,right=scroll.getBoundingClientRect().right;
   if(cell.right>right)scroll.scrollLeft+=Math.ceil(cell.right-right);
   else if(cell.left<left)scroll.scrollLeft-=Math.ceil(left-cell.left);
  }
 }
 function rangeText(unit){
  const {range}=R.skillMetadata(unit);
  return range.replace(/^S(?= |$)/,'Bản thân').replace(/R: /g,'Bán kính ').replace(/(\d)\.(\d)/g,'$1,$2');
 }
 function fieldLabel(path,unit){
  if(path.startsWith('secondary.')){
   const type={physical:'Vật lý',magic:'Phép',true:'Chuẩn'}[unit.secondary?.type];
   return (type?type+' kèm':'Sát thương kèm')+' · '+describe(path.slice(10));
  }
  if(pathLabels[path])return pathLabels[path];
  const keys=path.split('.');
  let part=unit;
  for(let i=0;i<keys.length-1;i++){
   part=part?.[keys[i]];
   if(root.RemnantEffects.DEFINITIONS[part?.type]){
    const name=part.name||root.RemnantEffects.DEFINITIONS[part.type].name;
    const tail=keys.slice(i+1).join('.');
    const label=effectLabels[part.type]?.[tail]||({healthRatioOverride:'Máu tối đa mỗi lượt',healthRatio:'Tỉ lệ Máu tối đa',applicationChance:'Xác suất nhận (%)',scale:'Hệ số Nội lực',killHeal:'Hồi theo Máu tối đa khi hạ địch'})[tail]||describe(tail);
    return name+' · '+label;
   }
  }
  return describe(path);
 }
 function preview(){
  const k=actor.key,draft={...source.values[k]};
  for(const [path,v] of Object.entries(changes[k]||{})){
   if(v===nativeValue(k,path))delete draft[path];
   else draft[path]=v;
  }
  if(skill)return previewSkill(draft);
  const after=B.preview(actor,level,draft);
  const before=B.preview(actor,level,source.values[k]||{});
  $('#dev-preview').textContent='Lv.'+level;
  for(const td of host.querySelectorAll('[data-stat]')){
   const id=td.dataset.stat;td.innerHTML=(before[id]!==after[id]?'<del>'+fmt(before[id])+'</del> ':'')+fmt(after[id]);
  }
 }
 function drawSkills(){
  const s=skill,ranks=Array.from({length:s.ranks},(_,i)=>i+1);
  const unit=s.raw(1);
  // Legacy fields remain in older server snapshots but have no combat effect.
  const paths=[...new Set(ranks.flatMap(i=>Object.keys(s.defaults[i])))].filter(k=>
   !(k==='buffs.0.power'&&unit.buffs?.[0]?.type==='goldMane')&&
   !(k==='shieldTurns'&&unit.id==='npc-darkSorcerer-ward'));
  const order=k=>k==='cost'?0:k==='cd'?1:2;paths.sort((a,b)=>order(a)-order(b));
  const action=unit.activation==='passive'?'Nội tại':R.skillMetadata(unit).resource;
  const ranges=ranks.map(i=>rangeText(s.raw(i)));
  return `<div class="dev-skills">${actor.skills.map(n=>`<button data-skill="${n.key}" title="${esc(n.name)}" aria-label="${esc(n.name)}" aria-pressed="${n===s}">${R.skillIconHTML(n.raw(1))}<small>${n.id==='attack'?'Đánh':type==='m'?n.raw(1).activation==='passive'?'NT':'Kỹ năng':'Lv.'+n.level}</small></button>`).join('')}</div>
   <div class="dev-section"><div><h3>${esc(s.name)}</h3><small>${esc(action)} · ${type==='m'?'Gốc Lv.'+actor.min:s.id==='attack'?'Đánh thường':'Mở tại Lv.'+s.level}</small></div><small>Khóa tầm, cơ chế và cấp yêu cầu</small></div>
   <section class="dev-description-card" aria-label="Mô tả kỹ năng">
    <div class="dev-description-heading"><h4>${esc(s.name)}</h4>
    ${s.ranks>1?`<nav aria-label="Bậc xem trước">${ranks.map(i=>`<button data-rank="${i}" aria-label="Xem bậc ${i}">${i}</button>`).join('')}</nav>`:''}
    ${actor.min===actor.max?'':`<label>Cấp xem thử <input type="number" id="dev-level" min="${actor.min}" max="${actor.max}" value="${level}"></label>`}
    <small id="dev-reference"></small></div>
    <div id="dev-cast"></div><div id="dev-description"></div>
   </section>
   <div class="dev-scroll"><table><thead><tr><th>Thông số</th>${ranks.map(i=>`<th data-rank-column="${i}">${type==='m'?'Giá trị':'Bậc '+i}</th>`).join('')}</tr></thead>
   <tbody>${ranges.some(Boolean)?`<tr><th>Tầm hoạt động</th>${ranges.map((text,i)=>'<td data-rank-column="'+(i+1)+'">'+esc(text)+'</td>').join('')}</tr>`:''}
   ${paths.map(k=>`<tr><th>${esc(fieldLabel(k,unit))}</th>${ranks.map(i=>`<td data-rank-column="${i}">${k in s.defaults[i]?field(s.key+'/'+i,k):'—'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
   <p>${type==='m'&&actor.min!==actor.max?'Các ô sửa là giá trị gốc ở Lv.'+actor.min+'. Mô tả tính theo cấp xem thử. ':''}${paths.length?'Hệ số và tỉ lệ dùng số thập phân (0,65 = 65%). Điểm và ô ghi (%) nhập trực tiếp.':'Kỹ năng này chỉ có cơ chế cố định.'}</p>`;
 }
 function body(){
  $('#dev-main').innerHTML=`<div class="dev-person"><i>${portrait(actor)}</i><h2>${esc(actor.name)}</h2>
   <nav><button data-mode="stats" aria-pressed="${!skill}">Chỉ số</button>${actor.skills.length?`<button data-mode="skills" aria-pressed="${!!skill}">Kỹ năng</button>`:''}</nav></div>
   ${skill?drawSkills():drawStats()}
   <div class="dev-tools"><button data-clear="current">Bỏ sửa mục này</button><button data-clear="default">Về mặc định v${B.packaged.revision}</button></div>`;
  preview();footer();
 }
 function select(a){actor=a;level=Math.max(a.min,Math.min(level,a.max));skill=null;sidebar();body();}
 function security(){
  const labels={mailbox_bound:'Cài đặt email xác thực',challenge:'Yêu cầu OTP',login:'Đăng nhập thành công',logout:'Đăng xuất',password_changed:'Đã đổi mật khẩu',delivery_error:'Gửi OTP thất bại',password_denied:'Sai mật khẩu',code_denied:'Xác thực OTP thất bại',balance:'Cập nhật chỉ số',gift_list:'Xem danh sách Giftcode',gift_toggle:'Đổi trạng thái Giftcode',gift_delete:'Xóa Giftcode',gift_create:'Tạo Giftcode',gift_history:'Xem lịch sử nhận',rate_limit:'Quá nhiều yêu cầu',rejected:'Từ chối thay đổi',large_gain:'Biến động tài sản',fast_battles:'Tần suất giao chiến cao'};
  const button=$('#dev-security'),box=$('#dev-log'),list=box.querySelector('section'),note=box.querySelector('p');
  const form=box.querySelector('form'),reload=box.querySelector('[data-refresh]');
  async function load(password){
   reload.disabled=true;note.textContent='Đang đọc nhật ký…';
   try{
    if(password)ticket=await cloud.devLogin(password);
    const checked=ticket,result=checked?await cloud.devAudit(checked):{error:'expired'};
    if(ticket!==checked||!host.contains(box))return;
    if(result.error==='expired'){
     ticket=null;form.hidden=false;list.replaceChildren();note.textContent='Hãy xác thực lại để xem nhật ký.';return;
    }
    if(!result.events)throw Error('Chưa tải được nhật ký.');
    form.hidden=true;
    const events=result.events,alerts=events.filter(e=>e.warning).length;
    button.textContent=alerts?'Bảo mật · '+alerts:'Bảo mật';
    button.classList.toggle('security-alert',!!alerts);
    note.textContent=events.length+' sự kiện gần nhất · '+alerts+' cảnh báo · Giờ Việt Nam';
    list.innerHTML=events.map(e=>`<article class="${e.warning?'security-alert':''}"><time>${esc(new Date(e.time).toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh'}))}</time><div><b>${e.warning?'⚠ ':''}${esc(labels[e.event]||e.event)}</b><small>${esc([e.player,e.detail].filter(Boolean).join(' · '))}</small></div></article>`).join('');
   }catch(err){note.textContent=err.message;}
   finally{reload.disabled=false;}
  }
  form.onsubmit=e=>{e.preventDefault();if(reload.disabled)return;load(form.elements.password.value);form.reset();};
  button.onclick=()=>{box.showModal();load();};
  box.querySelector('[data-close]').onclick=()=>box.close();
  box.onclose=()=>form.reset();
  reload.onclick=()=>load();
  load();
 }
 function show(saved){
  if(!rows().length)source=B.latest;
  host.hidden=false;screen.scrollTop=0;
  host.innerHTML=`<header><div><small>REMNANT OF THE EMPIRE</small><h1>Developer</h1></div>
   <div class="dev-tools"><button id="dev-security">Bảo mật</button><button id="dev-gift-open">Giftcode</button>${saved?'<button id="dev-resume">Tiếp tục · '+esc(saved.name)+'</button>':''}<button id="dev-play">Chơi thử</button><button id="dev-out">Đăng xuất</button></div></header>
   <div class="dev-note">Chơi thử lưu riêng trên thiết bị. Dev Tool cập nhật máy chủ chính sau khi xác nhận. Trận đang diễn ra giữ chỉ số cũ.</div>
   <div class="dev-layout"><aside><h3>Dev Tool</h3><nav id="dev-branch"></nav>
    <select aria-label="Khu vực" id="dev-region">${[...B.regions].map(([id,r])=>`<option value="${id}">${esc(r.name)}</option>`).join('')}</select>
    <input type="search" placeholder="Tìm theo tên…" aria-label="Tìm theo tên" id="dev-filter"><div id="dev-roster"></div></aside>
   <article id="dev-main"></article></div>
   <footer><strong id="dev-count"></strong><span role="status"></span><button id="dev-reload">Tải lại</button><button id="dev-undo">Hủy sửa</button><button class="primary" id="dev-review">Xem và lưu</button></footer>
   <dialog class="hub-dialog" id="dev-log" aria-label="Nhật ký bảo mật">
    <div class="hub-head"><h2>Nhật ký bảo mật</h2><button data-refresh>Làm mới</button><button data-close aria-label="Đóng">×</button></div>
    <p role="status"></p><form hidden><input name="password" autocomplete="current-password" type="password" placeholder="Mật khẩu Developer" required><button>Xác thực</button></form><section></section>
   </dialog>
   <dialog class="hub-dialog" id="dev-confirm"><h2>Cập nhật máy chủ chính</h2><p>Nhân vật đang giao chiến sẽ nhận thông số mới sau trận.</p><div class="dev-diff"></div>
    <p id="dev-save-message" role="alert"></p>
    <label id="dev-reauth" hidden>Mật khẩu Developer<input type="password" autocomplete="current-password" id="dev-password"></label>
    <div class="dev-tools"><button id="dev-cancel">Quay lại</button><button id="dev-save" class="primary">Xác nhận lưu</button></div></dialog>`;
  security();
  let giftAdmin;
  $('#dev-gift-open').onclick=()=>{
   giftAdmin??=root.RemnantGiftcodeAdmin.create(host,async(op,payload,password)=>{
    if(password)ticket=await cloud.devLogin(password);
    if(!ticket)return {error:'expired'};
    const result=await cloud.devGiftcodes(ticket,op,payload);
    if(result.error==='expired')ticket=null;
    return result;
   });
   giftAdmin();
  };
  $('#dev-confirm').addEventListener('close',()=>{$('#dev-password').value='';});
  $('#dev-confirm').addEventListener('cancel',e=>{if(saving)e.preventDefault();});
  $('#dev-password').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();publish();}};
  $('#dev-region').value=region;actor??=entities()[0];sidebar();body();
 }
 function review(message=''){
  if(!rows().length)return;
  const dialog=$('#dev-confirm');
  dialog.querySelector('.dev-diff').innerHTML=rows().map(({key,path,v})=>{
   const [t,a,s,r]=key.split('/'),person=B.actors.get(t+'/'+a);
   const node=s&&B.skills.get(t+'/'+a+'/'+s);
   const desc=[person.name,node?node.name+' · B'+r:'',node?fieldLabel(path,node.raw(+r)):describe(path)].filter(Boolean).join(' · ');
   return `<div><span>${esc(desc)}</span><strong>${fmt(was(key,path))} → ${fmt(v)}</strong></div>`;
  }).join('');
  $('#dev-save-message').textContent=message||(!ticket?'Phiên đã hết hạn. Nhập lại mật khẩu để lưu các thay đổi đang giữ.':'');
  $('#dev-reauth').hidden=!!ticket;
  $('#dev-save').textContent=ticket?'Xác nhận lưu':'Đăng nhập và lưu';
  if(!dialog.open)dialog.showModal();
  if(!ticket)$('#dev-password').focus();
 }
 async function publish(){
  if(saving)return;
  const dialog=$('#dev-confirm'),patch={};
  // The server deletes an override on null. Restoring a shipped value
  // different from the native formula must therefore send the actual number.
  for(const {key,path,v} of rows())(patch[key]??={})[path]=v===nativeValue(key,path)?null:v;
  const password=$('#dev-password');
  if(!ticket&&!password.value){password.focus();return;}
  saving=true;password.disabled=true;dialog.querySelectorAll('button').forEach(b=>b.disabled=true);
  try{
   if(!ticket){const login=cloud.devLogin(password.value);password.value='';ticket=await login;}
   const result=await cloud.saveBalance(ticket,source.revision,patch);
   if(result.error==='expired'){ticket=null;review();return;}
   if(result.error==='stale'){
    // Rebase pending inputs only. Require a fresh confirmation before overwriting anything.
    const draft=rows();
    source=await cloud.refreshBalance();changes={};
    for(const {key,path,v} of draft)edit(key,path,v);
    body();
    if(rows().length)review('Máy chủ vừa thay đổi. Kiểm tra lại giá trị mới bên trái trước khi xác nhận.');
    else{dialog.close();feedback('Các thay đổi đã có trên máy chủ.');}
    return;
   }
   if(!result.values)throw Error('Không thể lưu. Vui lòng thử lại.');
   source=result;changes={};body();dialog.close();feedback('Đã lưu lên máy chủ.');
  }catch(e){
   const errors={invalid_range:'Giá trị tối đa phải lớn hơn hoặc bằng giá trị tối thiểu.',invalid_number:'Giá trị ngoài giới hạn cho phép.',invalid_field:'Thông số bị khóa hoặc danh mục máy chủ chưa cập nhật.',invalid_path:'Máy chủ chưa có dữ liệu cho mục này.'};
   review(errors[e.reason]||e.message);
  }
  finally{
   saving=false;password.disabled=false;password.value='';
   dialog.querySelectorAll('button').forEach(b=>b.disabled=false);
   if(dialog.open&&!ticket)password.focus();
  }
 }
 host.addEventListener('focusin',e=>{
  if(skill&&e.target.dataset.key){
   const rank=Number(e.target.dataset.key.split('/').at(-1));
   if(rank!==previewRank){previewRank=rank;preview();}
  }
 });
 host.addEventListener('input',e=>{
  const el=e.target;
  if(el.id==='dev-filter'){search=el.value;drawList();return;}
  if(el.id==='dev-level'){if(el.validity.valid&&el.value!==''){level=el.valueAsNumber;preview();}return;}
  if(!el.dataset.key)return;
  const {key,path}=el.dataset;
  if(!el.validity.valid||el.value===''||Math.abs(el.valueAsNumber*1e6-Math.round(el.valueAsNumber*1e6))>.00001){
   el.setAttribute('aria-invalid','true');feedback('Kiểm tra giới hạn và số thập phân.',true);return;
  }
  el.removeAttribute('aria-invalid');edit(key,path,el.valueAsNumber);
  el.classList.toggle('edited',el.valueAsNumber!==was(key,path));feedback('');preview();footer();
 });
 host.addEventListener('change',e=>{
  if(e.target.id==='dev-level'){e.target.value=level;return;}
  if(e.target.id==='dev-region'){
   const bad=$('[aria-invalid=true]');if(bad){e.target.value=region;bad.focus();return;}
   region=e.target.value;search='';select(entities()[0]);}
 });
 host.addEventListener('click',async e=>{
  const b=e.target.closest('button');if(!b||saving||b.closest('#dev-gifts,#dev-log,#dev-security')||b.id==='dev-gift-open')return;
  const d=b.dataset;
  if(b.id==='dev-out'){
   if(rows().length&&!confirm('Đăng xuất và bỏ các thay đổi chưa lưu?'))return;
   saving=true;
   try{if(ticket)await cloud.devLogout(ticket);}finally{ticket=null;location.reload();}return;
  }
  if(d.clear||b.id==='dev-undo'){
   if(b.id==='dev-undo')changes={};
   else for(const el of host.querySelectorAll('input[data-key]')){
    const {key,path}=el.dataset;edit(key,path,d.clear==='default'?shippedValue(key,path):was(key,path));
   }
   feedback('');body();return;
  }
  if(b.id==='dev-reload'){
   if(rows().length&&!confirm('Tải lại và bỏ các thay đổi chưa lưu?'))return;
   saving=true;
   try{source=await cloud.refreshBalance();changes={};body();feedback('Đã tải lại.');}
   catch(err){feedback(err.message,true);}finally{saving=false;}return;
  }
  const bad=$('[aria-invalid=true]');if(bad){bad.focus();return;}
  if(b.id==='dev-review')return review();
  if(b.id==='dev-cancel')return $('#dev-confirm').close();
  if(b.id==='dev-save')return publish();
  if(b.id==='dev-resume')return resume();
  if(b.id==='dev-play')return play();
  if(d.rank){previewRank=Number(d.rank);preview();return;}
  if(d.type){type=d.type;search='';level=1;select(entities()[0]);}
  if(d.actor)select(B.actors.get(d.actor));
  if(d.mode||d.skill){previewRank=1;skill=d.skill?B.skills.get(d.skill):d.mode==='skills'?actor.skills[0]:null;body();}
 });
 return {start(token){ticket=token;source=B.latest;},show,hide(){host.hidden=true;}};
}
root.RemnantDeveloper={create};
})(globalThis);
