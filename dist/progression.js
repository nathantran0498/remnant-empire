(function(root){
'use strict';
const R=root.RemnantRules,E=root.RemnantEffects;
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
  const labels=Object.fromEntries([...[...R.STAT_SCHEMA,...R.EXTRA_STATS].map(([key,name])=>[key,name]),['omniVamp','Hút máu toàn phần']]);
  const AFFIX_POOL=[...['strength','innerPower','armor','magicResist','accuracy','evasion','health','energy','internalEnergy'].map(stat=>({stat,kind:'percent',low:[5,15],high:[10,20]})),
    {stat:'agility',kind:'percent',low:[10,20],high:[10,20]},
    {stat:'critChance',kind:'points',low:[5,15],high:[10,20]},
    {stat:'critDamage',kind:'points',low:[10,20],high:[15,30]},
    {stat:'omniVamp',kind:'points',low:[2,5],high:[2,5]}];
const CORE_EFFECTS={};
for(const id of ['freeze','poison','bleed','burn','armorBreak','resistBreak','reflect','silence','disease','energyRestore']){const extra=id==='armorBreak'?{power:.1}:{};const e=E.resolve({type:id,...extra});CORE_EFFECTS[id]={...e,id,status:e.instant?null:id,turns:e.instant?0:1,trigger:id==='reflect'?'receivedHit':'hit',chanceRange:[2,5],description:E.describe(e)};}
  const weaponNames={Fighter:'Trường kiếm',Paladin:'Chùy thánh',Rogue:'Song dao',Ranger:'Trường cung',Warlock:'Lưỡi hái huyết ước',Wizard:'Trượng tinh tú'};
  const magicClasses=['Warlock','Wizard'];
  function seeded(seed){let n=2166136261;for(const char of seed)n=Math.imul(n^char.charCodeAt(0),16777619);return ()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};}
  function createItem(classId,slot,rarityId,serial=0){
    const rarity=RARITIES.find(r=>r.id===rarityId);if(!rarity||!SLOTS.some(s=>s.id===slot)||!R.CLASSES[classId])throw Error('Trang bị không hợp lệ.');
    const magic=magicClasses.includes(classId),stat=magic?'innerPower':'strength';
    const primary={weapon:{[stat]:10},helmet:{magicResist:10},armor:{armor:10,health:20},gloves:{accuracy:10},boots:{evasion:10},ring:{[stat]:5},necklace:{health:30,energy:2,damageReduction:1}}[slot];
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
  let standardCatalog=null;
  function standardItems(){if(!standardCatalog)standardCatalog=(root.RemnantGear?.TEMPLATES||[]).flatMap((t,index)=>RARITIES.map(r=>{const rolled=createItem(t.classes[0],t.slot,r.id,index+1);return {...rolled,id:`gear-${t.id}-${r.id}`,templateId:t.id,name:t.name,classes:[...t.classes],requiredLevel:t.requiredLevel,price:t.price,primary:Object.fromEntries(Object.entries(t.primary).map(([k,v])=>[k,R.round2(v*r.multiplier)]))};}));return standardCatalog;}
  function inventoryFor(classId){if(!catalogCache.has(classId)){const items=SLOTS.flatMap(slot=>RARITIES.map(r=>createItem(classId,slot.id,r.id)));const other=classId==='Wizard'?'Fighter':'Wizard';items.push(createItem(other,'weapon','Epic'));catalogCache.set(classId,[...items,...standardItems()]);}return catalogCache.get(classId);}
  function compatible(item,profile,slot=item.slot){return item.slot===slot&&item.classes.includes(profile.classId);}
  function quantity(profile,id){return Math.max(0,Math.floor(Number(profile.gearCounts?.[id])||0));}
  function ownedItems(profile){return inventoryFor(profile.classId).filter(item=>quantity(profile,item.id)>0);}
  function equipReason(item,profile,slot=item?.slot){if(!item||!compatible(item,profile,slot))return 'Trang bị không phù hợp với class hoặc ô này.';if(!quantity(profile,item.id))return 'Trang bị không có trong túi.';if(profile.level<(item.requiredLevel||1))return `Cần cấp nhân vật ${item.requiredLevel}.`;return '';}
  function inventoryInSlot(profile,slot){return ownedItems(profile).filter(item=>compatible(item,profile,slot)).sort((a,b)=>Number(profile.equipment?.[slot]===b.id)-Number(profile.equipment?.[slot]===a.id)||RARITIES.findIndex(r=>r.id===b.rarity)-RARITIES.findIndex(r=>r.id===a.rarity));}
  function equippedItems(profile){return Object.entries(profile.equipment||{}).map(([slot,id])=>inventoryFor(profile.classId).find(item=>item.id===id&&!equipReason(item,profile,slot))).filter(Boolean);}
const nodesFor=id=>R.CLASSES[id].skills;
const rankOf=(p,id)=>Math.min(5,Math.max(0,Math.floor(Number(p.ranks?.[id])||0)));
const spentPoints=p=>nodesFor(p.classId).reduce((sum,n)=>sum+rankOf(p,n.id),0);
const skillPoints=p=>Math.max(0,p.level-spentPoints(p));
const SKILL_RESET_COST=5000;
function resetSkillReason(p){if(!spentPoints(p))return 'Chưa có điểm kỹ năng đã cộng để hoàn lại.';if(!Number.isFinite(p.relz)||p.relz<SKILL_RESET_COST)return 'Cần 5,000 Relz để đặt lại kỹ năng.';return '';}
function resetSkills(p){if(resetSkillReason(p))return false;p.relz-=SKILL_RESET_COST;p.ranks={};p.loadout=[null,null,null,null];return true;}
function learnReason(p,node){if(!node)return 'Kỹ năng không thuộc class hiện tại.';if(rankOf(p,node.id)>=5)return 'Đã đạt bậc tối đa 5.';if(p.level<node.level)return `Cần cấp nhân vật ${node.level}.`;const missing=node.prereqs.filter(([id,r])=>rankOf(p,id)<r);if(missing.length)return 'Cần '+missing.map(([id,r])=>`${nodesFor(p.classId).find(n=>n.id===id).name} bậc ${r}`).join(', ')+'.';if(!skillPoints(p))return 'Không còn điểm kỹ năng.';return '';}
function learn(p,id){const node=nodesFor(p.classId).find(n=>n.id===id);if(learnReason(p,node))return false;p.ranks[id]=rankOf(p,id)+1;if(node.activation==='active'&&!p.loadout.includes(id)){const i=p.loadout.findIndex(x=>!x);if(i>=0)p.loadout[i]=id;}return true;}
function normalizeProgress(value){const p={...value,version:10,level:R.clampLevel(value.level),ranks:{},equipment:{},loadout:[null,null,null,null]};const desired=value.version===10?value.ranks||{}:{};
 const catalog=inventoryFor(p.classId),oldSold=Array.isArray(value.soldEquipment)?value.soldEquipment:[];p.gearCounts={};
 if(value.inventoryVersion!==1){for(const item of catalog)if(!item.templateId&&!oldSold.includes(item.id))p.gearCounts[item.id]=1;}
 else for(const item of catalog){const count=Math.max(0,Math.min(1e9,Math.floor(Number(value.gearCounts?.[item.id])||0)));if(count)p.gearCounts[item.id]=count;}
 p.inventoryVersion=1;
 p.xp=Math.max(0,Math.floor(Number(value.xp)||0));while(p.level<R.MAX_LEVEL&&p.xp>=R.xpRequired(p.level)){p.xp-=R.xpRequired(p.level);p.level++;}if(p.level===R.MAX_LEVEL)p.xp=0;
 if(value.version!==10&&(Object.keys(value.ranks||{}).length||(value.loadout||[]).some(Boolean)))p.refundedSkills=true;
 for(let pass=0;pass<5;pass++)for(const node of nodesFor(p.classId))if(rankOf(p,node.id)<Math.min(5,Math.floor(Number(desired[node.id])||0)))learn(p,node.id);
 if(value.version===10&&Object.entries(desired).some(([id,rank])=>rankOf(p,id)<Math.min(5,Math.max(0,Number(rank)||0))))p.refundedSkills=true;
 const seen=new Set();p.loadout=[0,1,2,3].map(i=>{const id=value.loadout?.[i];if(seen.has(id)||!rankOf(p,id)||!nodesFor(p.classId).some(n=>n.id===id&&n.activation==='active'))return null;seen.add(id);return id;});
 for(const [slot,id] of Object.entries(value.equipment||{})){const item=inventoryFor(p.classId).find(i=>i.id===id);if(item&&!equipReason(item,p,slot))p.equipment[slot]=id;}
 if(root.RemnantEconomy)root.RemnantEconomy.normalize(p);if(root.RemnantQuests)root.RemnantQuests.normalize(p);return p;
}
function sumStats(base,items){const flat={},percent={},points={};for(const item of items){for(const [k,v] of Object.entries(item.primary))flat[k]=(flat[k]||0)+v;for(const a of item.affixes){const bucket=a.kind==='percent'?percent:points;bucket[a.stat]=(bucket[a.stat]||0)+a.value;}}
 const result={...base};for(const key of new Set([...Object.keys(base),...Object.keys(flat),...Object.keys(points)])){if(typeof base[key]!=='number'&&!Object.hasOwn(flat,key)&&!Object.hasOwn(points,key))continue;result[key]=R.round2(((base[key]||0)+(flat[key]||0))*(1+(percent[key]||0)/100)+(points[key]||0));}
 result.health=Math.max(1,Math.floor(result.health));result.energy=Math.max(1,Math.floor(result.energy));result.critChance=Math.min(100,result.critChance);result.damageReduction=Math.min(95,result.damageReduction||0);result.omniVamp=result.omniVamp||0;return result;
}
function passiveFlags(p){const flags={};for(const node of nodesFor(p.classId)){const rank=rankOf(p,node.id);if(rank&&node.activation==='passive')Object.assign(flags,node.at(rank).passive||{});}return flags;}
function characterStats(p){const base=R.statsFor(p.classId,p.level);for(const node of nodesFor(p.classId)){const rank=rankOf(p,node.id);if(rank&&node.activation==='passive')for(const [key,value] of Object.entries(node.at(rank).bonus||{}))base[key]=(base[key]||0)+value;}
 const flags=passiveFlags(p),s=sumStats(base,equippedItems(p));return {...R.aliases(s),healingBonus:flags.healingBonus||0,passiveFlags:flags};}
function abilityFor(p,id,previewRank){const node=nodesFor(p.classId).find(n=>n.id===id);if(!node)return null;const rank=Math.max(1,previewRank??rankOf(p,id));return {...node,...node.at(rank),rank};}
const learnedSkills=p=>nodesFor(p.classId).filter(n=>n.activation==='active'&&rankOf(p,n.id)>0).map(n=>abilityFor(p,n.id));
function passiveDescription(skill,stats){const parts=[];for(const [key,value] of Object.entries(skill.bonus||{}))parts.push(`Tăng ${RATE_KEYS.has(key)?value.toFixed(1)+' điểm %':value} ${labels[key]}.`);if(skill.passive?.endurance)parts.push(`Khi bị đánh trúng, nhận ${R.effectReference({type:'endurance',turns:2,power:skill.passive.endurance,stacks:1},stats)}.`);if(skill.passive?.healingBonus)parts.push(`Lượng hồi Máu và Khiên Ảo nhận vào tăng ${(skill.passive.healingBonus*100).toFixed(1)}%.`);if(skill.passive?.trueOnHit){const amount=Math.max(1,Math.floor(R.effectiveStat(stats,'strength')*skill.passive.trueOnHit));parts.push(`Đánh thường và kỹ năng gây thêm ${R.skillBodyHTML?`<span class="skill-damage skill-damage-true">${amount} sát thương chuẩn</span>`:amount+' sát thương Chuẩn'} khi trúng.`);}return parts.map(x=>`<p>${x}</p>`).join('');}
const formatStat=(key,value)=>RATE_KEYS.has(key)?`${Math.max(0,value||0).toFixed(1)}%`:`${Math.max(1,Math.floor(value||0))}${key==='speed'?' m':''}`;
const affixText=a=>`+${a.value}% ${labels[a.stat]}`;
function specialText(s){const e=CORE_EFFECTS[s.effect];return `${s.chance}% ${e.trigger==='receivedHit'?'khi bị đánh trúng':'khi đánh trúng'}: ${e.description}${E.details(e)?' '+E.details(e)+'.':''}${e.turns?` Hiệu lực ${e.turns} lượt.`:''}`;}
function coreStatus(id,source,options={}){return R.createTimedEffect(source,{...CORE_EFFECTS[id],...options,type:id});}
function effectDetails(type,effect,unit){const e={...effect,type};if(type==='shield')e.amount=unit.shield||0;if(type==='iceArmor')e.reflectAmount=e.scale*R.effectiveStat(unit,'innerPower');return E.info(e);}
root.RemnantProgression={RARITIES,SLOTS,RATE_KEYS,labels,AFFIX_POOL,CORE_EFFECTS,createItem,standardItems,inventoryFor,quantity,ownedItems,equipReason,compatible,inventoryInSlot,equippedItems,nodesFor,rankOf,spentPoints,skillPoints,SKILL_RESET_COST,resetSkillReason,resetSkills,learnReason,learn,normalizeProgress,sumStats,characterStats,abilityFor,learnedSkills,passiveFlags,passiveDescription,formatStat,affixText,specialText,coreStatus,effectDetails};
})(globalThis);
