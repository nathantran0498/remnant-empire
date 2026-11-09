(function(root){
  'use strict';
  const R=root.RemnantRules;
  const RARITIES=[
    {id:'Common',color:'#ffffff',multiplier:1,lines:0},
    {id:'Uncommon',color:'#6ed88a',multiplier:1.10,lines:0},
    {id:'Rare',color:'#65aaff',multiplier:1.21,lines:1},
    {id:'Epic',color:'#c493ff',multiplier:1.42,lines:2},
    {id:'Legendary',color:'#ffad53',multiplier:1.66,lines:3},
    {id:'Mythic',color:'#ff7575',multiplier:1.93,lines:4}
  ];
  const SLOTS=[['weapon','Vũ khí','⚔'],['helmet','Mũ','♜'],['armor','Áo giáp','◈'],['gloves','Găng tay','✋'],['boots','Giày','♟'],['ring','Nhẫn','◉'],['necklace','Dây chuyền','◇']].map(([id,name,icon])=>({id,name,icon}));
  const RATE_KEYS=new Set(['critChance','critDamage','damageReduction','omniVamp']);
  const labels=Object.fromEntries([...R.STAT_SCHEMA.map(([key,name])=>[key,name]),['omniVamp','Hút máu toàn phần']]);
  const AFFIX_POOL=[...['strength','innerPower','armor','magicResist','accuracy','evasion','health','energy','internalEnergy'].map(stat=>({stat,kind:'percent',low:[5,15],high:[10,20]})),
    {stat:'agility',kind:'percent',low:[10,20],high:[10,20]},
    {stat:'critChance',kind:'points',low:[5,15],high:[10,20]},
    {stat:'critDamage',kind:'points',low:[10,20],high:[15,30]},
    {stat:'omniVamp',kind:'points',low:[2,5],high:[2,5]}];
  // Shared vocabulary: skills may use {coreEffect:'freeze',turns:1}, equipment uses a proc ID.
  const CORE_EFFECTS={
    freeze:{name:'Đóng Băng',trigger:'hit',status:'freeze',turns:1,description:'Không thể di chuyển, dùng Action hoặc Bonus Action trong 1 lượt của người gây hiệu ứng.'},
    poison:{name:'Trúng Độc',trigger:'hit',status:'poison',turns:1,tickOn:'targetStart',damageType:'magic',healthRatio:.04,description:'Đầu lượt nạn nhân nhận sát thương phép bằng 4% Máu tối đa, chịu Kháng phép và Giảm thương.'},
    bleed:{name:'Chảy Máu',trigger:'hit',status:'bleed',turns:1,tickOn:'targetStart',damageType:'physical',healthRatio:.04,description:'Đầu lượt nạn nhân nhận sát thương vật lý bằng 4% Máu tối đa, chịu Giáp và Giảm thương.'},
    burn:{name:'Thiêu Đốt',trigger:'hit',status:'burn',turns:1,tickOn:'targetStart',damageType:'true',healthRatio:.01,description:'Đầu lượt nạn nhân mất 1% Máu tối đa; bỏ qua Giáp và Kháng phép, vẫn chịu Giảm thương.'},
    armorBreak:{name:'Ăn Mòn Giáp',trigger:'hit',status:'armorBreak',turns:1,power:.1,description:'Giảm 10% Giáp của mục tiêu trong 1 lượt của người gây hiệu ứng.'},
    resistBreak:{name:'Ăn Mòn Kháng Phép',trigger:'hit',status:'resistBreak',turns:1,power:.1,description:'Giảm 10% Kháng phép của mục tiêu trong 1 lượt của người gây hiệu ứng.'},
    reflect:{name:'Phản Chấn',trigger:'receivedHit',ratio:.15,description:'Khi bị đánh trúng, phản 15% sát thương thực mất Máu, giữ loại sát thương; không kích hoạt phản chấn tiếp.'},
    silence:{name:'Câm Lặng',trigger:'hit',status:'silence',turns:1,description:'Không thể dùng kỹ năng chủ động ngoài đánh thường trong 1 lượt của người gây hiệu ứng; vẫn di chuyển và dùng vật phẩm.'},
    disease:{name:'Bệnh Tật',trigger:'hit',status:'disease',turns:1,description:'Không thể hồi máu hoặc nhận hồi máu, bao gồm hút máu, trong 1 lượt của người gây hiệu ứng.'},
    energyRestore:{name:'Hồi Năng Lượng',trigger:'hit',ratio:.1,description:'Hồi ngay 10% Năng lượng đang thiếu khi đánh trúng.'}
  };
  for(const [id,entry] of Object.entries(CORE_EFFECTS)){entry.id=id;entry.chanceRange=[2,5];entry.durationClock='source';if(entry.status)R.STATUS_LABELS[entry.status]=entry.name;}
  const weaponNames={Fighter:'Trường kiếm',Paladin:'Chùy thánh',Rogue:'Song dao',Ranger:'Trường cung',Warlock:'Lưỡi hái huyết ước',Wizard:'Trượng tinh tú'};
  const magicClasses=['Warlock','Wizard'];
  function seeded(seed){let n=2166136261;for(const char of seed)n=Math.imul(n^char.charCodeAt(0),16777619);return ()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};}
  function createItem(classId,slot,rarityId,serial=0){
    const rarity=RARITIES.find(r=>r.id===rarityId);if(!rarity||!SLOTS.some(s=>s.id===slot)||!R.CLASSES[classId])throw Error('Trang bị không hợp lệ.');
    const magic=magicClasses.includes(classId),stat=magic?'innerPower':'strength';
    const primary={weapon:{[stat]:10},helmet:{magicResist:10},armor:{armor:10,health:20},gloves:{accuracy:10},boots:{evasion:10},ring:{[stat]:5},necklace:{health:30,energy:2}}[slot];
    const id=`${classId}-${slot}-${rarityId}-${serial}`,random=seeded(id),pool=AFFIX_POOL.map(a=>({...a})),affixes=[];
    // One special, when rolled, consumes one of the rarity's extra-line slots.
    const specials=Object.keys(CORE_EFFECTS),hasSpecial=rarity.lines>0&&random()<.45;
    const special=hasSpecial?{effect:specials[Math.floor(random()*specials.length)],chance:R.rollInt(2,5,random)}:null;
    for(let i=0;i<rarity.lines-Number(hasSpecial);i++){const index=Math.floor(random()*pool.length),affix=pool.splice(index,1)[0],[min,max]=['Legendary','Mythic'].includes(rarityId)?affix.high:affix.low;affixes.push({stat:affix.stat,kind:affix.kind,value:R.rollInt(min,max,random)});}
    const group=['Fighter','Paladin'].includes(classId)?['Fighter','Paladin']:['Rogue','Ranger'].includes(classId)?['Rogue','Ranger']:magicClasses;
    const classes=slot==='weapon'?[classId]:['helmet','armor','gloves','boots'].includes(slot)?group:Object.keys(R.CLASSES);
    const name=slot==='weapon'?weaponNames[classId]:{helmet:'Mũ viễn chinh',armor:magic?'Áo choàng đế chế':group[0]==='Fighter'?'Giáp hộ vệ':'Áo da lữ hành',gloves:'Găng tàn tích',boots:'Giày viễn hành',ring:'Nhẫn di sản',necklace:'Dây chuyền tro tàn'}[slot];
    return {id,name,slot,rarity:rarityId,classes,primary:Object.fromEntries(Object.entries(primary).map(([key,value])=>[key,R.round2(value*rarity.multiplier)])),affixes,special};
  }
  const catalogCache=new Map();
  function inventoryFor(classId){if(!catalogCache.has(classId)){const items=SLOTS.flatMap(slot=>RARITIES.map(r=>createItem(classId,slot.id,r.id)));const other=classId==='Wizard'?'Fighter':'Wizard';items.push(createItem(other,'weapon','Epic'));catalogCache.set(classId,items);}return catalogCache.get(classId);}
  function compatible(item,profile,slot=item.slot){return item.slot===slot&&item.classes.includes(profile.classId);}
  function inventoryInSlot(profile,slot){return inventoryFor(profile.classId).filter(item=>compatible(item,profile,slot)).sort((a,b)=>Number(profile.equipment?.[slot]===b.id)-Number(profile.equipment?.[slot]===a.id)||RARITIES.findIndex(r=>r.id===b.rarity)-RARITIES.findIndex(r=>r.id===a.rarity));}
  function equippedItems(profile){return Object.entries(profile.equipment||{}).map(([slot,id])=>inventoryFor(profile.classId).find(item=>item.id===id&&compatible(item,profile,slot))).filter(Boolean);}
  const training={
    Fighter:{name:'Cường lực nâng cao',icon:'⚔',bonus:{strength:5}},Paladin:{name:'Thân thể hộ vệ',icon:'♜',bonus:{health:12,armor:2}},Rogue:{name:'Phản xạ bóng tối',icon:'◈',bonus:{evasion:3,agility:1}},Ranger:{name:'Mắt ưng',icon:'➶',bonus:{accuracy:5,strength:2}},Warlock:{name:'Huyết mạch',icon:'☽',bonus:{innerPower:2,health:8}},Wizard:{name:'Tập trung pháp lực',icon:'✧',bonus:{innerPower:4,internalEnergy:.2}}
  };
  const masteryDescriptions={
    Fighter:['Đấu tay đôi tăng thêm 0,8 điểm % sát thương vật lý mỗi bậc (bậc 5: tổng 16%).','Hồi phục giảm 1 lượt hồi chiêu; từ bậc 2, mỗi bậc tăng thêm 4% lượng hồi.'],
    Paladin:['Khiên thánh tăng 4% lượng khiên mỗi bậc (bậc 5: +20%).','Lần khống chế đầu mỗi lượt gây thêm sát thương phép bằng 5% Nội lực mỗi bậc.'],
    Rogue:['Khai thác sơ hở tăng thêm 2 điểm % mỗi bậc (bậc 5: tổng 35%).','Tăng 5 điểm % sát thương chí mạng mỗi bậc (bậc 5: tổng cơ bản 150%).'],
    Ranger:['Giảm cự ly kích hoạt Thiện xạ 0,2 m mỗi bậc (bậc 5: từ 4 m).','Bẫy gây thêm 5% sát thương mỗi bậc.'],
    Warlock:['Hấp huyết tăng 0,8 điểm % mỗi bậc (bậc 5: tổng 14%).','Giới hạn Hấp huyết tăng 0,4 điểm % Máu tối đa mỗi bậc (bậc 5: tổng 10%).'],
    Wizard:['Giao thoa nguyên tố thêm 4% Nội lực mỗi bậc (bậc 5: tổng 45%).','AOE giảm 1 Năng lượng, tối thiểu 1; từ bậc 2, mỗi bậc tăng thêm 3% sát thương AOE.']
  };
  function nodesFor(classId){
    const cls=R.CLASSES[classId],ids=cls.skills.map(s=>s.id),levels=[1,1,5,10,10,15];
    const prereqs=[[],[],[[ids[1],1]],[[ids[0],2]],[[ids[2],1]],[[ids[3],2],[ids[4],1]]];
    return [...cls.skills.map((s,i)=>({...s,level:levels[i],activation:'active',prereqs:prereqs[i],starter:i<2})),
      {id:`${classId}-training`,...training[classId],activation:'passive',level:5,branch:cls.branches[1],prereqs:[[ids[0],1]]},
      {id:`${classId}-mastery15`,name:'Tinh thông',icon:'✦',activation:'passive',level:15,branch:cls.branches[0],description:masteryDescriptions[classId][0],prereqs:[[`${classId}-training`,2]]},
      {id:`${classId}-mastery20`,name:'Di sản đế chế',icon:'♛',activation:'passive',level:20,branch:cls.branches[2],description:masteryDescriptions[classId][1],prereqs:[[`${classId}-mastery15`,2],[ids[5],1]]}];
  }
  const rankOf=(profile,id)=>Math.min(5,Math.max(0,Math.floor(Number(profile.ranks?.[id])||0)));
  const masteryRank=(profile,tier)=>rankOf(profile,`${profile.classId}-mastery${tier}`);
  function spentPoints(profile){return nodesFor(profile.classId).reduce((sum,node)=>sum+Math.max(0,rankOf(profile,node.id)-(node.starter?1:0)),0);}
  const skillPoints=profile=>Math.max(0,profile.level-spentPoints(profile));
  function learnReason(profile,node){if(!node)return 'Kỹ năng không thuộc class hiện tại.';if(rankOf(profile,node.id)>=5)return 'Đã đạt cấp kỹ năng tối đa 5.';if(profile.level<node.level)return `Cần nhân vật cấp ${node.level}.`;const missing=node.prereqs.filter(([id,rank])=>rankOf(profile,id)<rank);if(missing.length)return 'Cần '+missing.map(([id,rank])=>`${nodesFor(profile.classId).find(n=>n.id===id).name} bậc ${rank}`).join(', ')+'.';if(!skillPoints(profile))return 'Không còn điểm kỹ năng.';return '';}
  function learn(profile,id){const node=nodesFor(profile.classId).find(n=>n.id===id);if(learnReason(profile,node))return false;profile.ranks[id]=rankOf(profile,id)+1;if(node.activation==='active'&&!profile.loadout.includes(id)){const slot=profile.loadout.findIndex(item=>!item);if(slot>=0)profile.loadout[slot]=id;}return true;}
  function normalizeProgress(value){
    const profile={...value,level:R.clampLevel(value.level),ranks:{},equipment:{},loadout:[null,null,null],version:6};
    const nodes=nodesFor(profile.classId);for(const node of nodes.filter(n=>n.starter))profile.ranks[node.id]=1;
    const desired=value.version===6&&value.ranks?value.ranks:Object.fromEntries((value.loadout||[]).map(id=>[id,1]));
    // Replay valid purchases in tier order; corrupt saves cannot bypass budgets or prerequisites.
    for(let pass=0;pass<5;pass++)for(const node of nodes.sort((a,b)=>a.level-b.level))if(rankOf(profile,node.id)<Math.min(5,Math.floor(Number(desired[node.id])||0)))learn(profile,node.id);
    const seen=new Set();profile.loadout=[0,1,2].map(index=>{const id=Array.isArray(value.loadout)?value.loadout[index]:null;if(seen.has(id)||!nodes.some(n=>n.id===id&&n.activation==='active')||!rankOf(profile,id))return null;seen.add(id);return id;});
    if(value.version!==6||!Array.isArray(value.loadout))for(const node of nodes.filter(n=>n.starter))if(!profile.loadout.includes(node.id)){const slot=profile.loadout.findIndex(id=>!id);if(slot>=0)profile.loadout[slot]=node.id;}
    for(const [slot,id] of Object.entries(value.equipment||{})){const item=inventoryFor(profile.classId).find(i=>i.id===id);if(item&&compatible(item,profile,slot))profile.equipment[slot]=id;}
    return profile;
  }
  function sumStats(base,items){
    const flat={},percent={},points={};
    for(const item of items){for(const [key,value] of Object.entries(item.primary))flat[key]=(flat[key]||0)+value;for(const affix of item.affixes){const bucket=affix.kind==='percent'?percent:points;bucket[affix.stat]=(bucket[affix.stat]||0)+affix.value;}}
    const result={...base};for(const key of new Set([...Object.keys(base),...Object.keys(flat),...Object.keys(points)])){if(typeof base[key]!=='number'&&!Object.hasOwn(flat,key)&&!Object.hasOwn(points,key))continue;result[key]=R.round2(((base[key]||0)+(flat[key]||0))*(1+(percent[key]||0)/100)+(points[key]||0));}
    result.health=Math.max(1,Math.floor(result.health));result.energy=Math.max(1,Math.floor(result.energy));result.critChance=Math.min(100,result.critChance);result.damageReduction=Math.min(95,result.damageReduction);return result;
  }
  function characterStats(profile){
    const base=R.statsFor(profile.classId,profile.level),trainingRank=rankOf(profile,`${profile.classId}-training`);
    // Legacy statsFor includes Rogue's old level-20 automatic milestone. The tree now owns it.
    if(profile.classId==='Rogue')base.critDamage=125+5*masteryRank(profile,20);
    if(trainingRank)for(const [key,value] of Object.entries(training[profile.classId].bonus))base[key]+=value*(1+.2*(trainingRank-1));
    const stats=sumStats(base,equippedItems(profile));
    return {...stats,hp:stats.health,ad:stats.strength,ap:stats.innerPower,resist:stats.magicResist,move:stats.speed,crit:stats.critChance,maxMana:stats.energy,manaRegen:stats.internalEnergy};
  }
  function scaleObject(value,factor){if(typeof value==='number')return value*factor;return Object.fromEntries(Object.entries(value).map(([key,part])=>[key,scaleObject(part,factor)]));}
  function passiveDescription(profile,node,rank){
    const n=value=>Number(value.toFixed(2));
    if(node.bonus)return Object.entries(node.bonus).map(([key,value])=>`+${n(value*(1+.2*(rank-1)))} ${labels[key]}`).join(' · ')+'. Cộng vĩnh viễn khi đã học.';
    const tier=node.id.endsWith('mastery15')?15:20;
    const descriptions=tier===15?{
      Fighter:`Đấu tay đôi tăng tổng sát thương vật lý thêm ${n(12+.8*rank)}% khi chỉ có một địch trong 2 m.`,
      Paladin:`Khiên thánh tạo thêm ${4*rank}% lượng khiên.`,
      Rogue:`Khai thác sơ hở tăng sát thương vật lý thêm tổng ${25+2*rank}%, một đòn đơn mục tiêu mỗi lượt.`,
      Ranger:`Cự ly tối ưu tăng 10% sát thương vật lý từ khoảng cách ${n(5-.2*rank)} m trở lên.`,
      Warlock:`Hấp huyết hồi ${n(10+.8*rank)}% Máu thực gây. Giới hạn hồi mỗi lượt do Di sản quyết định.`,
      Wizard:`Phép băng tiêu thụ Thiêu Đốt để gây thêm sát thương phép bằng ${25+4*rank}% Nội lực.`
    }:{
      Fighter:`Hồi phục giảm hồi chiêu từ 4 xuống 3 lượt và tăng thêm ${4*(rank-1)}% lượng hồi máu.`,
      Paladin:`Lần khống chế đầu mỗi lượt gây thêm một lần sát thương phép bằng ${5*rank}% Nội lực.`,
      Rogue:`Sát thương chí mạng cơ bản đạt tổng ${125+5*rank}% trước các bonus trang bị.`,
      Ranger:`Bẫy tăng thêm ${5*rank}% sát thương trực tiếp.`,
      Warlock:`Hấp huyết được hồi tối đa ${n(8+.4*rank)}% Máu tối đa mỗi lượt của bạn.`,
      Wizard:`Kỹ năng AOE giảm 1 Năng lượng, tối thiểu 1; sát thương AOE tăng thêm ${3*(rank-1)}%.`
    };
    return descriptions[profile.classId];
  }
  function abilityFor(profile,id,previewRank){
    const node=nodesFor(profile.classId).find(n=>n.id===id);if(!node||node.activation!=='active')return null;
    const skill={...node},rank=Math.max(1,previewRank??rankOf(profile,id)),factor=1+.12*(rank-1);
    for(const key of ['physical','magic','true','healing'])if(skill[key])skill[key]=scaleObject(skill[key],factor);
    if(skill.regen)skill.regen={...skill.regen,healing:scaleObject(skill.regen.healing,factor)};
    for(const key of ['shieldHP','shieldAP','healHP','healFlat','executeAD'])if(skill[key])skill[key]*=factor;
    if(skill.executeAD)skill.description=`Thêm ${R.round2(skill.executeAD*100)}% Sức mạnh nếu mục tiêu còn không quá ${skill.executeThreshold*100}% Máu. Không giết tức thì.`;
    if(skill.extraMove){skill.extraMove+=.5*(rank-1);skill.description=`Thêm ${skill.extraMove} m di chuyển trong lượt hiện tại.`;}
    if(skill.guard){skill.guard+=.025*(rank-1);skill.description=`Giảm ${R.round2(skill.guard*100)}% sát thương Vật lý và Phép nhận đến đầu lượt tiếp theo của người dùng.`;}
    if(skill.manaGain){skill.manaGain+=.5*(rank-1);skill.description=`Đổi ${skill.hpCost*100}% Máu tối đa lấy ${skill.manaGain} Năng lượng. Không thể tự hạ mình.`;}
    if(skill.ambush){skill.ambushDamage=.05*(rank-1);skill.description=`Đòn đơn mục tiêu kế tiếp trong lượt được xem là đánh vào sơ hở.${rank>1?` Đòn đó tăng thêm ${R.round2(skill.ambushDamage*100)}% sát thương vật lý.`:''}`;}
    if(skill.aura){skill.aura={...skill.aura,power:skill.aura.power+.025*(rank-1)};skill.description=`Làm chậm ${R.round2(skill.aura.power*100)}% địch trong ${skill.aura.radius} m, trong ${skill.aura.turns} lượt của người thi triển.`;}
    if(skill.shieldHP)skill.shieldMultiplier=profile.classId==='Paladin'?1+.04*masteryRank(profile,15):1;
    if(skill.status&&(skill.status.physical||skill.status.magic)){skill.status={...skill.status};for(const key of ['physical','magic'])if(skill.status[key])skill.status[key]=scaleObject(skill.status[key],factor);}
    if(skill.trapStatus&&(skill.trapStatus.physical||skill.trapStatus.magic)){skill.trapStatus={...skill.trapStatus};for(const key of ['physical','magic'])if(skill.trapStatus[key])skill.trapStatus[key]=scaleObject(skill.trapStatus[key],factor);}
    for(const key of ['status','trapStatus','aura'])if(skill[key])skill[key]={...skill[key],chance:Math.min(95,(skill[key].chance??50)+(skill[key].chancePerRank||0)*(rank-1))};
    if(profile.classId==='Fighter'&&id==='fighter-wind'&&masteryRank(profile,20)){skill.cd--;const extra=1+.04*(masteryRank(profile,20)-1);skill.healing=scaleObject(skill.healing,extra);skill.regen={...skill.regen,healing:scaleObject(skill.regen.healing,extra)};}
    if(profile.classId==='Wizard'&&skill.radius&&masteryRank(profile,20)){skill.cost=Math.max(1,skill.cost-1);if(skill.magic)skill.magic=scaleObject(skill.magic,1+.03*(masteryRank(profile,20)-1));}
    return {...skill,rank};
  }
  const learnedSkills=profile=>nodesFor(profile.classId).filter(n=>n.activation==='active'&&rankOf(profile,n.id)).map(n=>abilityFor(profile,n.id));
  const formatStat=(key,value)=>RATE_KEYS.has(key)?`${Math.max(0,value||0).toFixed(1)}%`:`${Math.max(1,Math.floor(value||0))}${key==='speed'?' m':''}`;
  const affixText=affix=>`+${affix.value}% ${labels[affix.stat]}`;
  function specialText(special){const effect=CORE_EFFECTS[special.effect];return `${special.chance}% ${effect.trigger==='receivedHit'?'khi bị đánh trúng':'khi đánh trúng'}: ${effect.description}`;}
  function coreStatus(effectId,source,options={}){const effect=CORE_EFFECTS[effectId];if(!effect?.status)return null;return R.createTimedEffect(source,{...effect,type:effect.status,coreEffect:effectId,...options});}
  function effectDetails(type,effect,unit){
    const percent=value=>`${R.round2((value||0)*100)}%`;
    const descriptions={
      slow:`Giảm ${percent(effect.power)} quãng đường di chuyển mỗi lượt.`,root:'Không thể di chuyển; vẫn được đánh thường và thi triển kỹ năng nếu đủ tầm.',stun:'Không thể di chuyển hoặc dùng Action và Bonus Action.',
      exposed:'Bị đánh dấu sơ hở; Rogue có thể tăng sát thương vật lý cho một đòn đơn mục tiêu mỗi lượt.',shred:`Giảm ${percent(effect.power)} Giáp.`,
      shield:`Còn ${Math.max(0,Math.floor(unit.shield||0))} khiên hấp thụ sát thương trước Máu.`,guard:`Giảm thêm ${percent(unit.guard||effect.power)} sát thương Vật lý và Phép nhận vào; không giảm sát thương Chuẩn.`,
      ambush:`Đòn đơn mục tiêu kế tiếp được xem là đánh vào sơ hở${effect.damageBonus?` và tăng thêm ${percent(effect.damageBonus)} sát thương vật lý`:''}.`,
      resolve:'Miễn nhiễm Choáng trong thời gian hiệu lực.',regen:`Hồi ${effect.healing?.min||0}–${effect.healing?.max||0} Máu ở đầu lượt của người thi triển.`
    };
    let description=descriptions[type];
    if(effect.coreEffect)description=CORE_EFFECTS[effect.coreEffect].description.replace(/ trong 1 lượt của người gây hiệu ứng/g,'');
    if(type==='curse'&&effect.range){const range=R.finalDamageRange(effect.range,unit);description=`Nhận ${range.min}–${range.max} sát thương Phép ở đầu lượt của người gây hiệu ứng.`;}
    return {name:R.STATUS_LABELS[type]||type,description:description||'Hiệu ứng đang có hiệu lực.',turns:Math.max(0,effect.turns),source:effect.sourceName||effect.sourceId||'Không rõ'};
  }
  root.RemnantProgression={effectDetails,passiveDescription,RARITIES,SLOTS,RATE_KEYS,labels,AFFIX_POOL,CORE_EFFECTS,createItem,inventoryFor,compatible,inventoryInSlot,equippedItems,nodesFor,rankOf,masteryRank,spentPoints,skillPoints,learnReason,learn,normalizeProgress,sumStats,characterStats,abilityFor,learnedSkills,formatStat,affixText,specialText,coreStatus,training};
})(globalThis);
