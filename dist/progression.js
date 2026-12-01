(function(root){
'use strict';
const R=root.RemnantRules,E=root.RemnantEffects;
  const RARITIES=[
    {id:'Common',color:'#ffffff',multiplier:1,minFlat:0,minRate:0,basicLines:0,specialLines:0,lines:0},
    {id:'Uncommon',color:'#6ed88a',multiplier:1.10,minFlat:1,minRate:0.1,basicLines:1,specialLines:0,lines:1},
    {id:'Rare',color:'#65aaff',multiplier:1.15,minFlat:1,minRate:0.1,basicLines:2,specialLines:0,lines:2},
    {id:'Epic',color:'#c493ff',multiplier:1.21,minFlat:2,minRate:0.2,basicLines:2,specialLines:1,lines:3},
    {id:'Legendary',color:'#ffad53',multiplier:1.32,minFlat:2,minRate:0.2,basicLines:3,specialLines:1,lines:4},
    {id:'Mythic',color:'#ff7575',multiplier:1.45,minFlat:3,minRate:0.3,basicLines:4,specialLines:1,lines:5}
  ];
  const SLOTS=[['weapon','Vũ khí','⚔'],['helmet','Mũ','♜'],['armor','Áo giáp','◈'],['gloves','Găng tay','✋'],['boots','Giày','♟'],['ring','Nhẫn','◉'],['necklace','Dây chuyền','◇']].map(([id,name,icon])=>({id,name,icon}));
  const RATE_KEYS=new Set(['critChance','critDamage','damageReduction','omniVamp','magicPenetration','armorPenetration']);
  const labels=Object.fromEntries([...[...R.STAT_SCHEMA,...R.EXTRA_STATS].map(([key,name])=>[key,name]),['omniVamp','Hút máu toàn phần'],['magicPenetration','Xuyên Kháng phép'],['armorPenetration','Xuyên Giáp']]);
  const AFFIX_POOL=[...['strength','innerPower','armor','magicResist','accuracy','evasion','health'].map(stat=>({stat,kind:'percent',low:[1,5],high:[3,7]})),
    {stat:'critChance',kind:'points',low:[1,5],high:[3,7]},
    {stat:'critDamage',kind:'points',precision:1,low:[2.5,7.5],high:[4,10]},
    {stat:'agility',kind:'flat',low:[1,5],high:[3,7]},
    {stat:'damageReduction',kind:'points',precision:1,low:[.5,2.5],high:[1,3.5]},
    {stat:'omniVamp',kind:'points',precision:1,low:[.5,2.5],high:[1,3.5]}];
const CORE_EFFECTS={};
for(const id of ['freeze','poison','bleed','burn','armorBreak','resistBreak','reflect','silence','disease','energyRestore']){const extra=id==='armorBreak'?{power:.1}:{};const e=E.resolve({type:id,...extra});CORE_EFFECTS[id]={...e,id,status:e.instant?null:id,turns:e.instant?0:1,trigger:id==='reflect'?'receivedHit':'hit',chanceRange:[2,5],description:E.describe(e)};}
  function seeded(seed){let n=2166136261;for(const char of seed)n=Math.imul(n^char.charCodeAt(0),16777619);return ()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};}
  function rollAffixes(seed,rarity){
    const random=seeded(seed),pool=AFFIX_POOL.map(a=>({...a})),affixes=[];
    // Basic affixes and the guaranteed Epic+ special have separate budgets.
    const specials=Object.keys(CORE_EFFECTS),hasSpecial=rarity.specialLines===1;
    const special=hasSpecial?{effect:specials[Math.floor(random()*specials.length)],chance:R.rollInt(2,5,random)}:null;
    for(let i=0;i<rarity.basicLines;i++){const index=Math.floor(random()*pool.length),affix=pool.splice(index,1)[0],[min,max]=['Legendary','Mythic'].includes(rarity.id)?affix.high:affix.low;const scale=10**(affix.precision||0);affixes.push({stat:affix.stat,kind:affix.kind,value:R.rollInt(Math.round(min*scale),Math.round(max*scale),random)/scale});}
    return {affixes,special};
  }
  let standardCatalog=null,catalogIds=null;
  function standardItems(){if(!standardCatalog)standardCatalog=(root.RemnantGear?.TEMPLATES||[]).flatMap((t,index)=>RARITIES.map(r=>{
    // Fixed seeds keep affixes stable between menus; budgets follow rarity.
    const rolled=rollAffixes(`${t.classes[0]}-${t.slot}-${r.id}-${index+1}`,r);
    return {...rolled,id:`gear-${t.id}-${r.id}`,templateId:t.id,name:t.name,slot:t.slot,rarity:r.id,classes:[...t.classes],requiredLevel:t.requiredLevel,price:Math.floor(t.price*r.multiplier),primary:Object.fromEntries(Object.entries(t.primary).map(([k,v])=>[k,R.round2(Math.max(v*r.multiplier,v+(RATE_KEYS.has(k)?r.minRate:r.minFlat)))]))};
  }));return standardCatalog;}
  const TOMB_SET_BONUSES=[
    {count:2,kind:'percent',stats:['armor','magicResist'],value:2},
    {count:4,kind:'percent'},
    {count:6,kind:'percent',stats:['health','energy'],value:2},
    {count:7,kind:'points',stats:['damageReduction'],value:2}
  ];
  function tombSetBonuses(setId,setTier=30){
    const offense=setId==='wizard'?{stats:['innerPower'],value:4}
      :['paladin','warlock'].includes(setId)?{stats:['strength','innerPower'],value:2}
      :{stats:['strength'],value:4};
    return TOMB_SET_BONUSES.map(bonus=>{const result=bonus.count===4?{...bonus,...offense}:{...bonus};return {...result,value:result.value*(setTier>=50?1.5:1)};});
  }
  let tombSetCatalog=null;
  function tombSetItems(){
    if(!tombSetCatalog){
      const rarity=RARITIES.find(r=>r.id==='Mythic');
      tombSetCatalog=root.RemnantGear.TOMB_SET_TEMPLATES.map(template=>({
        ...template,...rollAffixes(template.id,rarity),id:`gear-${template.id}-${rarity.id}`,
        templateId:template.id,rarity:rarity.id,price:Math.floor(template.price*rarity.multiplier)
      }));
    }
    return tombSetCatalog;
  }
  function catalogItem(id){
    const catalog=typeof id==='string'&&id.startsWith('gear-tomb-')?tombSetItems():standardItems();
    return catalog.find(item=>item.id===id);
  }
  function craftedItem(id){
    if(typeof id!=='string')return null;
    const match=/^(gear-[a-z0-9-]+)~craft-([1-9][0-9]{0,8})-([0-9a-f]{8})$/i.exec(id);if(!match)return null;
    const base=catalogItem(match[1]);if(!base||base.rarity==='Common')return null;
    const rarity=RARITIES.find(r=>r.id===base.rarity);
    return {...base,...rollAffixes(id,rarity),id,baseId:base.id,crafted:true,craftSerial:Number(match[2])};
  }
  function rollCraftedItem(profile,base,random=Math.random){
    const item=catalogItem(base?.id);
    if(!item||item.rarity==='Common')return item||null;
    const serial=Object.keys(profile.gearCounts||{}).reduce((highest,id)=>Math.max(highest,(craftedItem(id)||enhancedItem(id))?.craftSerial||0),Math.max(0,Math.floor(Number(profile.craftSerial)||0)))+1;
    if(!Number.isSafeInteger(serial)||serial>999999999)return null;
    const value=Number(random());if(!Number.isFinite(value))return null;
    const seed=Math.floor(Math.max(0,Math.min(.999999999,value))*4294967296).toString(16).padStart(8,'0');
    return craftedItem(`${item.id}~craft-${serial}-${seed}`);
  }
  const ENHANCEMENT_LEVELS=[
    [1,0,0,0,0],[1.03,1,.05,100,25],[1.06,2,.1,95,45],[1.09,3,.15,90,70],
    [1.12,4,.2,85,100],[1.16,6,.3,80,130],[1.20,8,.4,70,165],[1.24,10,.5,55,200],
    [1.28,12,.6,35,250],[1.32,14,.7,17,375],[1.36,16,.8,10,500],
    [1.40,18,.9,6.5,750],[1.44,20,1,3,1000]
  ].map(([multiplier,minFlat,minRate,chance,cost],level)=>Object.freeze({level,multiplier,minFlat,minRate,chance,cost}));
  function enhancementPrimary(primary,level){const step=ENHANCEMENT_LEVELS[level]||ENHANCEMENT_LEVELS[0];return Object.fromEntries(Object.entries(primary).map(([key,value])=>[key,R.round2(Math.max(value*step.multiplier,value+(RATE_KEYS.has(key)?step.minRate:step.minFlat)))]));}
  function enhancedItem(id){
    const match=typeof id==='string'&&/^(gear-[a-z0-9~-]+)~enh-([1-9][0-9]{0,8})-([1-9]|1[0-2])$/i.exec(id);if(!match)return null;
    const base=catalogItem(match[1])||craftedItem(match[1]);if(!base)return null;
    const level=Number(match[3]);return {...base,id,baseId:base.baseId||base.id,enhancementBaseId:base.id,enhancementSerial:Number(match[2]),enhancementLevel:level,basePrimary:{...base.primary},name:`${base.name} +${level}`,primary:enhancementPrimary(base.primary,level)};
  }
  function inventoryFor(classId,profile){return R.CLASSES[classId]?[...standardItems(),...tombSetItems(),...Object.keys(profile?.gearCounts||{}).map(id=>craftedItem(id)||enhancedItem(id)).filter(Boolean)]:[];}
  function pruneEquipment(value){
    if(!value||typeof value!=='object'||Array.isArray(value))return value;
    if(!catalogIds)catalogIds=new Set([...standardItems(),...tombSetItems()].map(item=>item.id));
    const counts=Object.entries(value.gearCounts||{}),worn=Object.entries(value.equipment||{});
    const valid=id=>catalogIds.has(id)||!!craftedItem(id)||!!enhancedItem(id);
    const keptCounts=counts.filter(([id])=>valid(id)),keptWorn=worn.filter(([,id])=>valid(id));
    if(keptCounts.length===counts.length&&keptWorn.length===worn.length&&!Object.hasOwn(value,'soldEquipment'))return value;
    const cleaned={...value,gearCounts:Object.fromEntries(keptCounts),equipment:Object.fromEntries(keptWorn)};
    delete cleaned.soldEquipment;return cleaned;
  }
  function compatible(item,profile,slot=item.slot){return item.slot===slot&&item.classes.includes(profile.classId);}
  function quantity(profile,id){return Math.max(0,Math.floor(Number(profile.gearCounts?.[id])||0));}
  function ownedItems(profile){return inventoryFor(profile.classId,profile).filter(item=>quantity(profile,item.id)>0);}
  function equipReason(item,profile,slot=item?.slot){if(!item||!compatible(item,profile,slot))return 'Trang bị không phù hợp với class hoặc ô này.';if(!quantity(profile,item.id))return 'Trang bị không có trong túi.';if(profile.level<(item.requiredLevel||1))return `Cần cấp nhân vật ${item.requiredLevel}.`;return '';}
  function inventoryInSlot(profile,slot){return ownedItems(profile).filter(item=>compatible(item,profile,slot)).sort((a,b)=>Number(profile.equipment?.[slot]===b.id)-Number(profile.equipment?.[slot]===a.id)||RARITIES.findIndex(r=>r.id===b.rarity)-RARITIES.findIndex(r=>r.id===a.rarity));}
  function equippedItems(profile){return Object.entries(profile.equipment||{}).map(([slot,id])=>inventoryFor(profile.classId,profile).find(item=>item.id===id&&!equipReason(item,profile,slot))).filter(Boolean);}
const nodesFor=id=>R.CLASSES[id].skills;
const rankOf=(p,id)=>Math.min(5,Math.max(0,Math.floor(Number(p.ranks?.[id])||0)));
const spentPoints=p=>nodesFor(p.classId).reduce((sum,n)=>sum+rankOf(p,n.id),0);
const skillPoints=p=>p.testServer===true?0:Math.max(0,p.level-spentPoints(p));
const SKILL_RESET_COST=5000;
function resetSkillReason(p){if(p.testServer===true)return 'Server thử nghiệm đã học sẵn toàn bộ kỹ năng ở bậc tối đa.';if(!spentPoints(p))return 'Chưa có điểm kỹ năng đã cộng để hoàn lại.';if(!Number.isFinite(p.relz)||p.relz<SKILL_RESET_COST)return 'Cần 5,000 Relz để đặt lại kỹ năng.';return '';}
function resetSkills(p){if(resetSkillReason(p))return false;p.relz-=SKILL_RESET_COST;p.ranks={};p.loadout=[null,null,null,null];return true;}
const CLASS_CHANGE_COST=10000;
function classChanges(p){const n=Number(p.classChangeCount);return Number.isFinite(n)?Math.max(0,Math.min(Number.MAX_SAFE_INTEGER,Math.floor(n))):0;}
function classChangeCost(p){return classChanges(p)>0?CLASS_CHANGE_COST:0;}
function changeClassReason(p,classId){if(!Object.hasOwn(R.CLASSES,classId))return 'Hãy chọn class muốn chuyển sang.';if(classId===p.classId)return 'Bạn đang sử dụng class này.';if(classChangeCost(p)&&(!Number.isFinite(p.relz)||p.relz<CLASS_CHANGE_COST))return 'Cần 10,000 Relz để đổi class.';return '';}
function changeClass(p,classId){if(changeClassReason(p,classId))return false;const cost=classChangeCost(p);p.relz-=cost;p.classChangeCount=Math.min(Number.MAX_SAFE_INTEGER,classChanges(p)+1);p.classId=classId;p.equipment={};p.ranks=p.testServer===true?Object.fromEntries(nodesFor(classId).map(n=>[n.id,5])):{};p.loadout=[null,null,null,null];return true;}
function learnReason(p,node){if(!node)return 'Kỹ năng không thuộc class hiện tại.';if(rankOf(p,node.id)>=5)return 'Đã đạt bậc tối đa 5.';if(p.level<node.level)return `Cần cấp nhân vật ${node.level}.`;const missing=node.prereqs.filter(([id,r])=>rankOf(p,id)<r);if(missing.length)return 'Cần '+missing.map(([id,r])=>`${nodesFor(p.classId).find(n=>n.id===id).name} bậc ${r}`).join(', ')+'.';if(!skillPoints(p))return 'Không còn điểm kỹ năng.';return '';}
function learn(p,id){const node=nodesFor(p.classId).find(n=>n.id===id);if(learnReason(p,node))return false;p.ranks[id]=rankOf(p,id)+1;if(node.activation==='active'&&!p.loadout.includes(id)){const i=p.loadout.findIndex(x=>!x);if(i>=0)p.loadout[i]=id;}return true;}
function normalizeProgress(value){value=pruneEquipment(value);const p={...value,version:10,gender:value.gender==='female'?'female':'male',level:R.clampLevel(value.level),ranks:{},equipment:{},loadout:[null,null,null,null]};const desired=value.version===10?value.ranks||{}:{};
 p.classChangeCount=classChanges(value);
 if(p.testServer===true){p.level=R.MAX_LEVEL;p.xp=0;delete p.refundedSkills;}
 p.gearCounts={};for(const item of inventoryFor(p.classId,value)){const count=Math.max(0,Math.min(1e9,Math.floor(Number(value.gearCounts?.[item.id])||0)));if(count)p.gearCounts[item.id]=count;}
 if(Object.hasOwn(value,'craftSerial'))p.craftSerial=Math.max(0,Math.min(999999999,Math.floor(Number(value.craftSerial)||0)));
 if(Object.hasOwn(value,'enhancementSerial'))p.enhancementSerial=Math.max(0,Math.min(999999999,Math.floor(Number(value.enhancementSerial)||0)));
 p.inventoryVersion=1;
 p.xp=Math.max(0,Math.floor(Number(value.xp)||0));while(p.level<R.MAX_LEVEL&&p.xp>=R.xpRequired(p.level)){p.xp-=R.xpRequired(p.level);p.level++;}if(p.level===R.MAX_LEVEL)p.xp=0;
 if(p.testServer!==true&&value.version!==10&&(Object.keys(value.ranks||{}).length||(value.loadout||[]).some(Boolean)))p.refundedSkills=true;
 if(p.testServer===true)p.ranks=Object.fromEntries(nodesFor(p.classId).map(n=>[n.id,5]));else for(let pass=0;pass<5;pass++)for(const node of nodesFor(p.classId))if(rankOf(p,node.id)<Math.min(5,Math.floor(Number(desired[node.id])||0)))learn(p,node.id);
 if(p.testServer!==true&&value.version===10&&Object.entries(desired).some(([id,rank])=>rankOf(p,id)<Math.min(5,Math.max(0,Number(rank)||0))))p.refundedSkills=true;
 const seen=new Set();p.loadout=[0,1,2,3].map(i=>{const id=value.loadout?.[i];if(seen.has(id)||!rankOf(p,id)||!nodesFor(p.classId).some(n=>n.id===id&&n.activation==='active'))return null;seen.add(id);return id;});
 for(const [slot,id] of Object.entries(value.equipment||{})){const item=inventoryFor(p.classId,p).find(i=>i.id===id);if(item&&!equipReason(item,p,slot))p.equipment[slot]=id;}
 if(root.RemnantCompanions)root.RemnantCompanions.normalize(p);if(root.RemnantEconomy)root.RemnantEconomy.normalize(p);if(root.RemnantQuests)root.RemnantQuests.normalize(p);if(root.RemnantRanked)root.RemnantRanked.normalize(p);return p;
}
function sumStats(base,items){
 const flat={},percent={},points={},sets=new Map();
 for(const item of items){
  for(const [k,v] of Object.entries(item.primary))flat[k]=(flat[k]||0)+v;
  for(const a of item.affixes){const bucket=a.kind==='percent'?percent:points;bucket[a.stat]=(bucket[a.stat]||0)+a.value;}
  if(item.setId){
   const key=`${item.setId}:${item.setTier||30}`;
   if(!sets.has(key))sets.set(key,{id:item.setId,tier:item.setTier||30,slots:new Set()});
   sets.get(key).slots.add(item.slot);
  }
 }
 for(const {id:setId,tier,slots} of sets.values())for(const bonus of tombSetBonuses(setId,tier)){
  if(slots.size<bonus.count)break;
  const bucket=bonus.kind==='percent'?percent:points;
  for(const stat of bonus.stats)bucket[stat]=(bucket[stat]||0)+bonus.value;
 }
 const result={...base};for(const key of new Set([...Object.keys(base),...Object.keys(flat),...Object.keys(points)])){if(typeof base[key]!=='number'&&!Object.hasOwn(flat,key)&&!Object.hasOwn(points,key))continue;result[key]=R.round2(((base[key]||0)+(flat[key]||0))*(1+(percent[key]||0)/100)+(points[key]||0));}
 result.health=Math.max(1,Math.floor(result.health));result.energy=Math.max(1,Math.floor(result.energy));result.critChance=Math.min(100,result.critChance);result.damageReduction=Math.min(95,result.damageReduction||0);result.omniVamp=result.omniVamp||0;return result;
}
function passiveFlags(p){const flags={};for(const node of nodesFor(p.classId)){const rank=rankOf(p,node.id);if(rank&&node.activation==='passive')Object.assign(flags,node.at(rank).passive||{});}return flags;}
function characterStats(p){const base=R.statsFor(p.classId,p.level);for(const node of nodesFor(p.classId)){const rank=rankOf(p,node.id);if(rank&&node.activation==='passive')for(const [key,value] of Object.entries(node.at(rank).bonus||{}))base[key]=(base[key]||0)+value;}
 const flags=passiveFlags(p),s=sumStats(base,equippedItems(p));return {...R.aliases(s),healingBonus:flags.healingBonus||0,passiveFlags:flags};}
function abilityFor(p,id,previewRank){const node=nodesFor(p.classId).find(n=>n.id===id);if(!node)return null;const rank=Math.max(1,previewRank??rankOf(p,id));return {...node,...node.at(rank),rank};}
const learnedSkills=p=>nodesFor(p.classId).filter(n=>n.activation==='active'&&rankOf(p,n.id)>0).map(n=>abilityFor(p,n.id));
function passiveDescription(skill,stats){const parts=[];if(skill.passive?.psychicGuard)parts.push(`Khi bị đánh trúng và có ${R.effectNameHTML({type:'psychicSword'},stats)} trong 1.5 m: nhận ${R.round2(skill.passive.psychicGuard*100)}% Giảm thương cho cả đòn đánh, rồi tiêu hao Tâm Kiếm. Tối đa 1 lần mỗi chu kỳ lượt bản thân; làm mới giới hạn ở đầu lượt. Không kích hoạt bởi sát thương theo thời gian.`);if(skill.passive?.deathblade)parts.push(`Nếu bản thân đứng đầu thứ tự hành động ở đầu trận, nhận ${R.effectNameHTML({type:'deathblade'},stats)} tăng ${R.round2(skill.passive.deathblade*100)}% sát thương cho lần tấn công đầu tiên. Tiêu hao khi tung đòn, kể cả bị né; áp dụng cả lần thi triển nhiều nhát/nhiều mục tiêu.`);if(skill.passive?.houndCrit)parts.push(`Khi Quỷ Cẩu do bản thân triệu hồi còn cùng tham chiến, tăng ${R.round2(skill.passive.houndCrit)} điểm % Tỉ lệ chí mạng.`);if(skill.passive?.darkArts)parts.push(`Mỗi kẻ địch còn sống mang ít nhất một bất lợi do bản thân gây ra cho 1 lớp ${R.effectNameHTML({type:'darkArts'},stats)}, mỗi lớp +${skill.passive.darkArts} Nội lực, tối đa 3 lớp. Mất lớp khi kẻ địch không còn bất lợi của bản thân.`);if(skill.passive?.woundedRecovery)parts.push(`Mỗi 25% Máu đã mất tăng ${R.round2(skill.passive.woundedRecovery*100)}% hồi Máu nhận vào từ mọi nguồn, tối đa ${R.round2(skill.passive.woundedRecovery*300)}%. Không tăng Khiên Ảo.`);if(skill.passive?.waterHarmony)parts.push(`Tiêu hao ${R.effectNameHTML({type:'waterMark'},stats)} nhận ${R.effectReference({type:'waterHarmony',turns:2,stacks:1,...skill.passive.waterHarmony},stats)}. Tối đa 2 lớp và một lớp cho mỗi đòn thường hoặc lần thi triển, làm mới thời lượng chung khi nhận lớp.`);if(skill.passive?.hookOpportunity)parts.push('Né thành công một đòn tấn công giảm 1 lượt hồi còn lại của Dây Móc Đạo Chích. Tối đa một lần mỗi chu kỳ lượt bản thân, làm mới giới hạn ở đầu lượt. Không hoàn Bonus Action hoặc Năng lượng.');if(skill.passive?.supportOutput)parts.push(`Tăng ${R.round2(skill.passive.supportOutput*100)}% lượng hồi Máu và giá trị ${R.effectNameHTML({type:'shield'},stats)} do kỹ năng của bản thân tạo ra cho mình hoặc đồng minh. Không tăng hồi từ thuốc, Hút máu toàn phần hoặc kỹ năng của người khác.`);if(skill.passive?.singleTargetVampMin)parts.push(`Đánh thường và kỹ năng đơn mục tiêu khi đánh trúng hồi tối thiểu ${skill.passive.singleTargetVampMin} Máu từ Hút máu toàn phần, cộng riêng lượng hồi Máu của kỹ năng nếu có.`);for(const [key,value] of Object.entries(skill.bonus||{}))parts.push(`Tăng ${RATE_KEYS.has(key)?value.toFixed(1)+' điểm %':value} ${labels[key]}.`);if(skill.passive?.endurance)parts.push(`Khi bị đánh trúng, nhận ${R.effectReference({type:'endurance',turns:2,power:skill.passive.endurance,stacks:1,maxStacks:skill.passive.enduranceMaxStacks||4},stats)}.`);if(skill.passive?.healingBonus)parts.push(`Lượng hồi Máu và Khiên Ảo nhận vào tăng ${(skill.passive.healingBonus*100).toFixed(1)}%.`);if(skill.passive?.trueOnHit){const amount=Math.max(1,Math.floor(R.effectiveStat(stats,'strength')*skill.passive.trueOnHit));parts.push(`Đánh thường và kỹ năng${skill.passive.trueOnHitSingle?' đơn mục tiêu':''} gây thêm ${R.skillBodyHTML?`<span class="skill-damage skill-damage-true">${amount} sát thương chuẩn</span>`:amount+' sát thương Chuẩn'} khi trúng.`);}return parts.map(x=>`<p>${x}</p>`).join('');}
const formatStat=(key,value)=>RATE_KEYS.has(key)?`${Math.max(0,value||0).toFixed(1)}%`:`${Math.max(1,Math.floor(value||0))}${key==='speed'?' m':''}`;
const affixText=a=>`+${a.kind==='percent'||RATE_KEYS.has(a.stat)?Number(a.value).toFixed(1):Math.max(1,Math.floor(a.value))}${a.kind==='percent'||RATE_KEYS.has(a.stat)?'%':''} ${labels[a.stat]}`;
function specialText(s){const e=CORE_EFFECTS[s.effect];return `${s.chance}% ${e.trigger==='receivedHit'?'khi bị đánh trúng':'khi đánh trúng'}: ${e.description}${E.details(e)?' '+E.details(e)+'.':''}${e.turns?` Hiệu lực ${e.turns} lượt.`:''}`;}
function coreStatus(id,source,options={}){return R.createTimedEffect(source,{...CORE_EFFECTS[id],...options,type:id});}
function effectDetails(type,effect,unit){const e={...effect,type:effect.type||type};if(type==='shield')e.amount=unit.shield||0;if(type==='iceArmor')e.reflectAmount=e.scale*R.effectiveStat(unit,'innerPower');return E.info(e);}
root.RemnantProgression={RARITIES,SLOTS,RATE_KEYS,labels,AFFIX_POOL,CORE_EFFECTS,standardItems,tombSetItems,tombSetBonuses,ENHANCEMENT_LEVELS,enhancementPrimary,enhancedItem,craftedItem,rollCraftedItem,pruneEquipment,inventoryFor,quantity,ownedItems,equipReason,compatible,inventoryInSlot,equippedItems,nodesFor,rankOf,spentPoints,skillPoints,SKILL_RESET_COST,resetSkillReason,resetSkills,CLASS_CHANGE_COST,classChangeCost,changeClassReason,changeClass,learnReason,learn,normalizeProgress,sumStats,characterStats,abilityFor,learnedSkills,passiveFlags,passiveDescription,formatStat,affixText,specialText,coreStatus,effectDetails};
})(globalThis);
