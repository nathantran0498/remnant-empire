(function(root){
'use strict';
const R=root.RemnantRules,P=root.RemnantProgression,CP=root.RemnantCompanions;
const USER_NAMES=Object.freeze([
 'AsterVale','AsterBlade','AsterWarden','AsterFox','AsterWalker',
 'RavenVale','RavenBlade','RavenWarden','RavenFox','RavenWalker',
 'KaelVale','KaelBlade','KaelWarden','KaelFox','KaelWalker',
 'LunaVale','LunaBlade','LunaWarden','LunaFox','LunaWalker',
 'EmberVale','EmberBlade','EmberWarden','EmberFox','EmberWalker',
 'AshVale','AshBlade','AshWarden','AshFox','AshWalker',
 'SilverVale','SilverBlade','SilverWarden','SilverFox','SilverWalker',
 'CrimsonVale','CrimsonBlade','CrimsonWarden','CrimsonFox','CrimsonWalker',
 'FrostVale','FrostBlade','FrostWarden','FrostFox','FrostWalker',
 'StormVale','StormBlade','StormWarden','StormFox','StormWalker',
 'DuskVale','DuskBlade','DuskWarden','DuskFox','DuskWalker',
 'DawnVale','DawnBlade','DawnWarden','DawnFox','DawnWalker',
 'IronVale','IronBlade','IronWarden','IronFox','IronWalker',
 'GoldenVale','GoldenBlade','GoldenWarden','GoldenFox','GoldenWalker',
 'AzureVale','AzureBlade','AzureWarden','AzureFox','AzureWalker',
 'JadeVale','JadeBlade','JadeWarden','JadeFox','JadeWalker',
 'OnyxVale','OnyxBlade','OnyxWarden','OnyxFox','OnyxWalker',
 'ScarletVale','ScarletBlade','ScarletWarden','ScarletFox','ScarletWalker',
 'IvoryVale','IvoryBlade','IvoryWarden','IvoryFox','IvoryWalker',
 'AmberVale','AmberBlade','AmberWarden','AmberFox','AmberWalker',
 'VioletVale','VioletBlade','VioletWarden','VioletFox','VioletWalker',
 'ShadowVale','ShadowBlade','ShadowWarden','ShadowFox','ShadowWalker',
 'SolarVale','SolarBlade','SolarWarden','SolarFox','SolarWalker',
 'NovaVale','NovaBlade','NovaWarden','NovaFox','NovaWalker',
 'OrionVale','OrionBlade','OrionWarden','OrionFox','OrionWalker',
 'LyraVale','LyraBlade','LyraWarden','LyraFox','LyraWalker',
 'AtlasVale','AtlasBlade','AtlasWarden','AtlasFox','AtlasWalker',
 'CinderVale','CinderBlade','CinderWarden','CinderFox','CinderWalker',
 'ThornVale','ThornBlade','ThornWarden','ThornFox','ThornWalker',
 'WinterVale','WinterBlade','WinterWarden','WinterFox','WinterWalker',
 'AutumnVale','AutumnBlade','AutumnWarden','AutumnFox','AutumnWalker',
 'HollowVale','HollowBlade','HollowWarden','HollowFox','HollowWalker',
 'WilderVale','WilderBlade','WilderWarden','WilderFox','WilderWalker',
 'EchoVale','EchoBlade','EchoWarden','EchoFox','EchoWalker',
 'FlintVale','FlintBlade','FlintWarden','FlintFox','FlintWalker',
 'SableVale','SableBlade','SableWarden','SableFox','SableWalker',
 'FalconVale','FalconBlade','FalconWarden','FalconFox','FalconWalker',
 'WillowVale','WillowBlade','WillowWarden','WillowFox','WillowWalker',
 'RuneVale','RuneBlade','RuneWarden','RuneFox','RuneWalker',
 'VesperVale','VesperBlade','VesperWarden','VesperFox','VesperWalker',
]);
const MIN_LEVEL=30,SEASON='tebacia-1',PLACEMENTS=3,ROUND_LIMIT=25;
const RANKS=[
 ['iron','Sắt',30,34,32,8,50],['bronze','Đồng',30,39,30,10,100],
 ['silver','Bạc',35,44,28,12,200],['gold','Vàng',40,49,24,14,300],
 ['platinum','Bạch Kim',45,54,22,16,400],['diamond','Kim Cương',50,59,20,18,500],
 ['emerald','Lục Bảo',55,64,18,20,650],['master','Cao Thủ',60,65,16,22,800],
 ['grandmaster','Đại Cao Thủ',65,65,14,24,1000],['challenger','Thách Đấu',65,65,12,26,1200]
].map(([id,name,min,max,win,loss,stake],index)=>({id,name,min,max,win,loss,stake,index}));
const int=(v,max=1e9)=>Math.max(0,Math.min(max,Math.floor(Number(v)||0)));
const copy=v=>JSON.parse(JSON.stringify(v)),pick=(items,random)=>items[R.rollInt(0,items.length-1,random)];
function rankAt(points){const total=int(points),division=Math.min(27,Math.floor(total/100)),rank=RANKS[Math.floor(division/3)];return {...rank,division,points:total,step:rank.index===9?null:['III','II','I'][division%3],label:rank.name+(rank.index===9?'':' '+['III','II','I'][division%3]),progress:rank.index===9?100:total%100,next:rank.index===9?null:(division+1)*100};}
function normalize(p){
 const old=p.ranked||{},same=old.season===SEASON;
 if(old.season&&!same&&old.current?.status==='active')p.relz=Math.min(root.RemnantEconomy.MAX_RELZ,(p.relz||0)+int(old.current.stake));
 p.ranked={season:SEASON,rating:same?int(old.rating):0,placements:same?(old.placements||[]).slice(0,3).filter(x=>['win','loss','draw'].includes(x)):[],seed:same&&Number.isFinite(old.seed)?int(old.seed):null,serial:int(old.serial),history:(old.history||[]).slice(0,20),current:same&&old.current?.opponent&&['matched','active'].includes(old.current.status)?old.current:null};
 return p.ranked;
}
function access(p){return p?.level>=MIN_LEVEL?'':`Đấu trường mở từ cấp ${MIN_LEVEL}.`;}
function seedRating(p){const gear=P.equippedItems(p),quality=gear.reduce((n,i)=>n+P.RARITIES.findIndex(r=>r.id===i.rarity),0)/Math.max(1,gear.length);return Math.min(1900,Math.floor(300+(p.level-30)*40+quality*60));}
function currentRank(p){const s=normalize(p);return rankAt(s.placements.length===PLACEMENTS?s.rating:s.seed??seedRating(p));}
function crest(rank,large=false){return `<span class="rank-crest ${large?'rank-crest-large':''}" role="img" aria-label="Huy hiệu ${R.escapeHTML(rank.name)}" style="--crest-x:${rank.index%4*100/3}%;--crest-y:${Math.floor(rank.index/4)*100/3}%"></span>`;}
function learnBuild(p,random){
 const nodes=P.nodesFor(p.classId),active=nodes.filter(n=>n.activation==='active'&&n.level<=p.level),chosen=[];
 const bonus=active.filter(n=>P.abilityFor(p,n.id,1).type==='bonus');
 if(bonus.length)chosen.push(pick(bonus,random));
 while(chosen.length<4&&chosen.length<active.length){const remaining=active.filter(n=>!chosen.includes(n));chosen.push(pick(remaining,random));}
 const priorities=[...chosen,...nodes.filter(n=>n.activation==='passive'&&n.level<=p.level)];
 function ensure(n){for(const [id,rank]of n.prereqs||[]){const parent=nodes.find(x=>x.id===id);if(!parent)return false;while(P.rankOf(p,id)<rank){if(!ensure(parent)||!P.learn(p,id))return false;}}return true;}
 for(let pass=0;pass<5;pass++)for(const node of priorities)if(P.skillPoints(p)&&ensure(node))P.learn(p,node.id);
 for(let pass=0;pass<5&&P.skillPoints(p);pass++)for(const node of nodes)if(node.level<=p.level&&ensure(node))P.learn(p,node.id);
 p.loadout=chosen.filter(n=>P.rankOf(p,n.id)).map(n=>n.id);while(p.loadout.length<4)p.loadout.push(null);
}
function opponent(p,rating,random){
 const rank=rankAt(rating),classId=pick(Object.keys(R.CLASSES),random),level=R.rollInt(rank.min,rank.max,random);
 const recent=new Set((p.ranked?.history||[]).slice(0,10).map(h=>h.opponent));
 const name=pick(USER_NAMES.filter(name=>!recent.has(name)),random);
 const build=P.normalizeProgress({version:10,name,classId,gender:random()<.5?'female':'male',level,inventoryVersion:1,gearCounts:{},ranks:{},loadout:[],equipment:{}});
 learnBuild(build,random);
 const rarity=['Common','Uncommon','Uncommon','Rare','Rare','Epic','Epic','Legendary','Legendary','Mythic'][rank.index];
 for(const slot of P.SLOTS){
  const options=P.standardItems().filter(i=>i.slot===slot.id&&i.classes.includes(classId)&&i.rarity===rarity&&i.requiredLevel<=level);
  const newest=Math.max(...options.map(i=>i.requiredLevel));
  const template=pick(options.filter(i=>i.requiredLevel===newest),random);
  if(!template)continue;
  const item=P.rollCraftedItem(build,template,random);build.gearCounts[item.id]=1;build.equipment[slot.id]=item.id;if(item.crafted)build.craftSerial=item.craftSerial;
 }
 if(rank.index>=2||CP.normalize(p).activeId){
  const id=pick(Object.keys(CP.CATALOG),random),member=build.companions.roster[id];
  member.unlocked=true;member.level=level;member.xp=0;
  const nodes=CP.nodesFor(id).filter(n=>n.level<=level),actives=nodes.filter(n=>n.activation==='active'),chosen=[];
  while(chosen.length<4&&chosen.length<actives.length)chosen.push(pick(actives.filter(n=>!chosen.includes(n)),random));
  const priority=[...chosen,...nodes.filter(n=>n.activation==='passive')];
  for(let pass=0;pass<CP.MAX_SKILL_RANK;pass++)for(const n of priority)if(CP.points(member))member.ranks[n.id]=(member.ranks[n.id]||0)+1;
  member.basicRank=1+Math.min(4,CP.points(member));member.loadout=chosen.map(n=>n.id);
  const upgrades=Math.min(7,Math.floor(rank.index/2)+1);
  member.gearRanks=root.RemnantCompanionGear.normalize(id,Object.fromEntries(root.RemnantCompanionGear.items(id).map(i=>[i.id,upgrades])),level);
  build.companions.activeId=id;
 }
 return {profile:build,rating,rank:rank.label};
}
function match(p,random=Math.random){
 if(access(p))return null;
 const s=normalize(p);if(s.current)return s.current;
 s.seed??=seedRating(p);
 const rating=s.placements.length<PLACEMENTS?s.seed:s.rating;
 const rivalRating=Math.max(0,rating+R.rollInt(-1,1,random)*100),rank=rankAt(rating);
 const current={id:SEASON+'-'+(++s.serial),status:'matched',placement:s.placements.length<PLACEMENTS,opponent:opponent(p,rivalRating,random),stake:s.placements.length<PLACEMENTS?50:rank.stake,side:random()<.5?'left':'right',created:Date.now()};
 s.current=current;return current;
}
function readyReason(p){const s=normalize(p);return access(p)||(!s.current?'Hãy ghép trận trước.':s.current.status==='active'?'Trận đấu đã bắt đầu.':p.relz<s.current.stake?'Không đủ Relz để đặt cọc.':'');}
function ready(p){if(readyReason(p))return false;const s=p.ranked;s.current.status='active';s.current.player=copy(p);delete s.current.player.ranked;s.current.player.relz-=s.current.stake;p.relz-=s.current.stake;return true;}
function cancel(p){const s=normalize(p);if(s.current?.status!=='matched')return false;s.current=null;return true;}
function settle(p,outcome,dominance=0){
 const s=normalize(p),m=s.current;if(m?.status!=='active'||!['win','loss','draw'].includes(outcome))return null;
 const before=s.rating,rank=rankAt(before),difference=Math.max(-4,Math.min(4,Math.floor(m.opponent.rating/100)-Math.floor(before/100)));
 const delta=outcome==='draw'?0:outcome==='win'?Math.floor(rank.win*(1+difference*.05)*(1+Math.max(0,Math.min(.1,dominance)))):-Math.ceil(rank.loss*(1-difference*.05));
 const payout=outcome==='win'?m.stake*2+Math.floor(m.stake*.2):outcome==='draw'?m.stake:0;
 p.relz=Math.min(root.RemnantEconomy.MAX_RELZ,p.relz+payout);
 if(m.placement){s.placements.push(outcome);s.seed=Math.max(0,Math.min(2399,s.seed+(outcome==='win'?150:outcome==='loss'?-150:0)));if(s.placements.length===PLACEMENTS)s.rating=s.seed;}
 else s.rating=Math.max(0,before+delta);
 const result={id:m.id,season:SEASON,outcome,placement:m.placement,placementCount:s.placements.length,delta:m.placement?null:s.rating-before,rating:s.rating,payout,stake:m.stake,opponent:m.opponent.profile.name,opponentClass:m.opponent.profile.classId,time:Date.now()};
 s.history.unshift(result);s.history=s.history.slice(0,20);s.current=null;
 root.RemnantQuests?.recordArenaPlacement(p);
 return result;
}
function actors(build,team){
 const cls=R.CLASSES[build.classId],main=root.RemnantCombat.makeActor(P.characterStats(build),{id:'ranked-rival',name:build.name,classId:build.classId,gender:build.gender,role:cls.role,icon:cls.icon,team,equipmentItems:P.equippedItems(build)});
 main.basic=R.basicAttack(build.classId);main.activeSkills=build.loadout.map(id=>id?P.abilityFor(build,id):null);main.kit=[main.basic,...main.activeSkills.filter(Boolean)];main.range=main.basic.range;main.damageType=main.basic.damageType;main.rankedAI=true;
 const id=CP.normalize(build).activeId,companion=id?CP.makeActor(build,id):null;
 if(companion)Object.assign(companion,{id:'ranked-rival-'+id,team,controllable:false,rankedAI:true,range:companion.basic.range,damageType:companion.basic.damageType});
 return [main,...(companion?[companion]:[])];
}
function medicineProfile(level,unit={}){const prefix=level>=50?'greater':level>=30?'copper':level>=10?'iron':null,heal=prefix?prefix+'-heal':'heal',energy=prefix?prefix+'-energy':'energy',precise=['Rogue','Ranger','Robin','Bruno','Samaira'].includes(unit.classId),food=precise?'grilled-skewers':'vegetable-stew';return {level,itemLoadout:[heal,energy,food,'stir-fried-greens'],consumables:{[heal]:2,[energy]:2,[food]:2,'stir-fried-greens':2}};}
function consumableRemaining(match,item,rival=false){const key=(rival?'rival':'')+(item.food?(rival?'FoodUses':'foodUses'):(rival?'MedicineUses':'medicineUses'));return Math.max(0,2-(match?.[key]||0));}
function spendConsumable(match,item,rival=false){if(!match||!consumableRemaining(match,item,rival))return false;const key=(rival?'rival':'')+(item.food?(rival?'FoodUses':'foodUses'):(rival?'MedicineUses':'medicineUses'));match[key]=(match[key]||0)+1;return true;}
function consumablePlan(unit,targets,match){
 if(unit.hp<=0||!unit.bonus||['stun','freeze','goldBind','madness','fear','paralysis','electricShock'].some(type=>unit.statuses?.[type]))return null;
 const E=root.RemnantEconomy,bag=medicineProfile(unit.level,unit),items=bag.itemLoadout.map((_,slot)=>E.ability(bag,slot)).filter(item=>consumableRemaining(match,item,true)>0);
 const heal=items.find(i=>i.healing),mana=items.find(i=>i.manaRestore),missing=unit.maxhp-unit.hp;
 if(heal&&!unit.statuses?.disease&&unit.hp/unit.maxhp<.4&&missing>=heal.healing.min)return heal;
 const costs=(unit.kit||[]).filter(s=>s.activation!=='passive').map(s=>root.RemnantCombat.skillCost(unit,s)).filter(c=>c>0);
 if(mana&&unit.maxMana-unit.mana>=mana.manaRestore.min&&(unit.mana<unit.maxMana*.25||costs.length&&unit.mana<Math.min(...costs)))return mana;
 const near=Math.min(...targets.filter(t=>t.hp>0).map(t=>Math.hypot(t.x-unit.x,t.y-unit.y)));
 if(!Number.isFinite(near)||near>Math.max(unit.basic?.range||1.5,unit.move||0)+2)return null;
 const foods=items.filter(i=>i.food&&!i.buffs.some(e=>unit.buffs?.[e.type]));
 if(unit.hp<unit.maxhp*.65){const guard=foods.find(i=>i.itemId==='stir-fried-greens');if(guard)return guard;}
 return unit.action?foods.find(i=>i.itemId!=='stir-fried-greens')||null:null;
}
function supportPlan(unit,all,targets,ctx,{free,visible,dashPoint,attack=null}){
 const N=root.RemnantNPCSkills,C=root.RemnantCombat,near=Math.min(...targets.map(t=>Math.hypot(t.x-unit.x,t.y-unit.y)));
 let best=null;
 for(const skill of unit.kit){
  if(!N.usable(unit,skill)||skill.kind==='enemy'||skill.damageType&&!['trap','dash'].includes(skill.kind))continue;
  let candidates=skill.kind==='buff'?all.filter(t=>t.team===unit.team&&(t.hp>0||skill.revive)&&Math.hypot(t.x-unit.x,t.y-unit.y)<=skill.range&&(t===unit||visible(unit,t))):[unit];
  for(const target of candidates){
   let value=0,point=null;
   if(skill.summon){
    if(all.some(a=>a.summonerId===unit.id&&a.hp>0))continue;
    for(let ring=.9;ring<=skill.range&&!point;ring+=.5)for(let i=0;i<12&&!point;i++){const p={x:unit.x+Math.cos(i*Math.PI/6)*ring,y:unit.y+Math.sin(i*Math.PI/6)*ring};if(free(p,unit))point=p;}
    if(!point)continue;value=10;
   }
   if(skill.kind==='trap'||skill.kind==='zone'){
    const target=targets.find(t=>Math.hypot(t.x-unit.x,t.y-unit.y)<=skill.range&&visible(unit,t));
    if(!target)continue;point={x:target.x,y:target.y};value=skill.kind==='trap'?5:6;
   }
   if(skill.revive&&target.hp<=0)value=14;
   if((skill.healing||skill.healArea||skill.missingHeal||skill.healHP||skill.healFlat)&&target.hp>0&&!target.statuses.disease&&target.hp<target.maxhp*.75)value+=6+(1-target.hp/target.maxhp)*5;
   if((skill.shieldFlat||skill.shieldHealth||skill.shieldInnerPower)&&!target.shield&&near<4)value+=5;
   if(skill.cleanse&&Object.keys(target.statuses).length)value+=5;
   for(const buff of skill.buffs||[])if(!target.buffs[buff.type]&&near<5)value+=3;
   if(skill.aura&&near<(skill.radius||3)+2)value+=4;
   if((skill.dash||skill.teleport)&&!skill.damageType&&N.canReposition(unit)&&(near<2.5||!attack&&near>(unit.basic?.range||unit.range||1.5))){point=dashPoint(skill.range);if(!point)continue;value=5;}
   if(skill.areaHealing){
    const wounded=all.filter(a=>a.hp>0&&a.team===unit.team&&!a.statuses.disease&&a.hp<a.maxhp*.8);
    let most=0;for(const aim of N.areaAims(unit,skill,wounded)){if(Math.hypot(aim.x-unit.x,aim.y-unit.y)>skill.range||!visible(unit,aim))continue;const recipients=R.affected(skill,unit,aim,wounded),gain=recipients.reduce((sum,a)=>{const h=C.areaHealingAmount(skill,a,unit),heal=typeof h==='number'?h:(h.min+h.max)/2;return sum+Math.min(a.maxhp-a.hp,heal);},0);if(gain>most){most=gain;point=aim;}}
    value+=Math.min(20,most/Math.max(7,R.effectiveStat(unit,'innerPower'))*8);
   }
   const cost=C.skillCost(unit,skill),reserve=attack?.reserveCost||0;
   if(unit.hp>unit.maxhp*.35&&unit.mana-cost+R.energyRegen(unit)<reserve)value-=6;
   if(attack&&unit.mana-cost<C.skillCost(unit,attack.skill)&&target.hp>target.maxhp*.3&&!skill.revive)value-=6;
   if(value>0)value-=cost/Math.max(1,unit.mana)*2;
   if(value>1.5&&(!best||value>best.value))best={skill,target,point:point||target,value};
  }
 }
 return best;
}
function createUI(bridge){
 const doc=root.document,esc=R.escapeHTML,E=root.RemnantEconomy;
 let host=doc.querySelector('#ranked-view'),searchTimer=null,elapsed=0;
 if(!host){host=doc.createElement('section');host.id='ranked-view';host.className='workspace-view ranked-view';host.hidden=true;doc.querySelector('#battle-view').before(host);}
 const nav=doc.querySelector('.nav-pages');if(!nav.querySelector('[data-view="ranked"]'))nav.insertAdjacentHTML('beforeend','<button data-view="ranked"><span>⚔</span>Đấu trường</button>');
 function details(m){const p=m.opponent.profile,stats=P.characterStats(p);return `<div class="ranked-rival-details"><h3>${esc(p.name)} · ${esc(p.classId)} Lv${p.level}</h3><div class="ranked-detail-stats">${[...R.STAT_SCHEMA,...R.EXTRA_STATS].map(([key,label])=>`<span>${label}<b>${P.formatStat(key,stats[key])}</b></span>`).join('')}</div><h3>Trang bị</h3><div class="ranked-equipment">${P.equippedItems(p).map(i=>`<span tabindex="0" data-tooltip-html="${esc(E.gearHTML(i))}">${root.RemnantItemArt.gear(i)}<span style="color:${P.RARITIES.find(r=>r.id===i.rarity).color}">${esc(i.name)}</span></span>`).join('')}</div></div>`;}
 function team(p,opponent=false){
  const cls=R.CLASSES[p.classId],id=CP.normalize(p).activeId,member=id?CP.state(p,id):null;
  return `<div class="ranked-team"><span class="eyebrow">${opponent?'ĐỐI THỦ MÔ PHỎNG':'ĐỘI CỦA BẠN'}</span><div class="ranked-team-identity">${root.RemnantActors.html(p)}<div><h3>${esc(p.name)}</h3><p>${esc(p.classId)} · Lv${p.level}</p></div></div><div class="ranked-loadout">${p.loadout.map(id=>{const skill=id?P.abilityFor(p,id):null;return skill?`<span tabindex="0" class="ranked-loadout-icon" data-tooltip-html="${esc(P.passiveDescription?R.skillBodyHTML(skill,P.characterStats(p)):'')}" data-tooltip-heading="${esc(skill.name)}">${R.skillIconHTML(skill)}<small>${esc(skill.name)}</small></span>`:'<span class="ranked-loadout-icon ranked-slot-empty">—</span>';}).join('')}</div><div class="ranked-companion">${id?CP.portrait(id):''}<div>${id?`<b>${esc(CP.CATALOG[id].name)}</b><p>Lv${member.level} · Trang bị ${Object.values(member.gearRanks).join(' / ')}</p>`:'Không mang Đồng Hành'}</div></div></div>`;
 }
 function render(){
  const p=bridge.profile();if(!p)return;const s=normalize(p),placed=s.placements.length===PLACEMENTS,rank=rankAt(s.rating),m=s.current,locked=access(p);
  host.innerHTML=`<div class="workspace-topline"><span class="eyebrow">TEBACIA / ĐẤU TRƯỜNG</span><div class="shop-wallet">${E.walletHTML(p.relz)}</div></div><div class="ranked-center"><span class="eyebrow">MÙA GIẢI I</span>${placed?crest(rank,true):'<div class="rank-unplaced" aria-label="Chưa xếp hạng">?</div>'}<h1>${placed?rank.label:'Phân hạng đầu mùa'}</h1><p>${placed?`${E.format(s.rating)} điểm xếp hạng`:`Hoàn thành ${PLACEMENTS} trận để xác định hạng khởi đầu`}</p><div class="ranked-progress" role="progressbar" aria-label="${placed?'Tiến độ xếp hạng':'Tiến độ phân hạng'}" aria-valuemin="0" aria-valuemax="${placed?100:3}" aria-valuenow="${placed?rank.progress:s.placements.length}"><i style="width:${placed?rank.progress:s.placements.length/3*100}%"></i></div><p class="ranked-progress-caption">${placed?rank.next?`Còn ${rank.next-s.rating} điểm tới ${rankAt(rank.next).label}`:'Thách Đấu · Tiếp tục tích lũy điểm':`${s.placements.length} / 3 trận · ${s.placements.map(x=>({win:'Thắng',loss:'Thua',draw:'Hòa'}[x])).join(' · ')||'Chưa thi đấu'}`}</p></div>
  <div class="ranked-duel">${team(p)}<span class="ranked-vs">VS</span>${m?team(m.opponent.profile,true):'<div class="ranked-team ranked-team-wait"><h3>Chờ đối thủ</h3><p>Nhân vật và đội hình được máy mô phỏng.</p></div>'}</div>
  <div class="ranked-match-status" role="status" aria-live="polite">${locked|| (searchTimer?`Đang ghép trận · ${String(Math.floor(elapsed/60)).padStart(2,'0')}:${String(elapsed%60).padStart(2,'0')}`:m?m.status==='active'?'Trận đấu đang diễn ra · Tiền cọc đã được giữ':`Đã ghép với ${esc(m.opponent.profile.name)} · ${esc(m.opponent.rank)}`:'Sẵn sàng ghép trận')}</div>
  <div class="ranked-stakes"><span>Đặt cọc<b>${E.format(m?.stake??(placed?rank.stake:50))} Relz</b></span><span>Nhận khi thắng<b>${E.format(Math.floor((m?.stake??(placed?rank.stake:50))*2.2))} Relz</b></span><span>Thể thức<b>1 nhân vật + tối đa 1 Đồng Hành</b></span></div>
  <div class="ranked-actions">${m&&m.status==='matched'?'<button id="ranked-cancel">Hủy ghép trận</button><button id="ranked-inspect">Xem đối thủ</button>':''}${searchTimer?'<button id="ranked-cancel">Hủy tìm trận</button>':''}<button class="primary" id="ranked-match" ${locked||searchTimer?'disabled':''}>${searchTimer?'Đang tìm đối thủ…':m?m.status==='active'?'Tiếp tục giao đấu':'Sẵn sàng · Đặt cọc':'Ghép trận'}</button></div><p class="ranked-note">Chỉ trừ cọc khi sẵn sàng. Thắng nhận 2 lần cọc + 20% tiền thưởng. Thua hoặc đầu hàng mất cọc. Hòa hoàn cọc. Mỗi đội dùng chung 2 lần thuốc và 2 lần món ăn được cấp sẵn. Giới hạn 25 vòng.</p>
  <details class="ranked-rank-list"><summary>Các hạng đấu</summary><div>${RANKS.map(r=>`<span>${crest(r)}<b>${r.name}</b><small>${r.index===9?'Một bậc':'III → II → I'}</small></span>`).join('')}</div></details>
  <details class="ranked-history"><summary>Lịch sử giao đấu (${s.history.length})</summary>${s.history.length?s.history.map(h=>`<div><b>${{win:'Chiến thắng',loss:'Thất bại',draw:'Hòa'}[h.outcome]}</b><span>${esc(h.opponent)} · ${esc(h.opponentClass)}</span><span>${h.placement?'Phân hạng '+h.placementCount+'/3':`${h.delta>0?'+':''}${h.delta} điểm`} · ${E.format(h.payout)} Relz</span></div>`).join(''):'<p>Chưa có trận đấu.</p>'}</details>`;
  host.querySelector('#ranked-match').onclick=()=>{
   if(access(p))return;
   if(m?.status==='active')return bridge.resume();
   if(m){const reason=readyReason(p)||bridge.blocked();if(reason)return bridge.notify(reason);if(ready(p)){bridge.save();bridge.start();}return;}
   if(bridge.blocked())return bridge.notify(bridge.blocked());
   elapsed=0;searchTimer=root.setInterval(()=>{elapsed++;if(elapsed>=3){root.clearInterval(searchTimer);searchTimer=null;match(p);bridge.save();}render();},1000);render();
  };
  host.querySelector('#ranked-cancel')?.addEventListener('click',()=>{if(searchTimer)root.clearInterval(searchTimer);searchTimer=null;cancel(p);bridge.save();render();});
  host.querySelector('#ranked-inspect')?.addEventListener('click',()=>{let box=host.querySelector('.ranked-rival-details');if(box)box.remove();else host.querySelector('.ranked-duel').insertAdjacentHTML('afterend',details(m));});
 }
 function close(){if(searchTimer)root.clearInterval(searchTimer);searchTimer=null;}
 return {render,close};
}
root.RemnantRanked={USER_NAMES,MIN_LEVEL,SEASON,PLACEMENTS,ROUND_LIMIT,RANKS,normalize,access,rankAt,currentRank,crest,seedRating,match,readyReason,ready,cancel,settle,actors,medicineProfile,consumableRemaining,spendConsumable,consumablePlan,supportPlan,createUI};
})(globalThis);
