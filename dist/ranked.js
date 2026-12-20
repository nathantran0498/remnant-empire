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
const MIN_LEVEL=30,SEASON='tebacia-1',PLACEMENTS=3,ROUND_LIMIT=25,CONSUMABLE_LIMIT=3;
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
// Clock anchored to the server response. Wall-clock changes on the client are ignored.
function calendar(data,at=Date.parse(data.now)){
 const duration=Date.parse(data.ends)-Date.parse(data.now);
 if(!Number.isSafeInteger(data.number)||data.number<1||!(duration>0&&duration<=32*86400000))throw Error('Mốc mùa giải không hợp lệ');
 return {...data,deadline:at+duration,season:'live-'+data.number};
}
function remaining(live,at=root.RemnantClock.now()){
 const seconds=Math.max(0,Math.ceil((live.deadline-at)/1000));
 const pad=x=>String(Math.floor(x)).padStart(2,'0');
 return Math.floor(seconds/86400)+' ngày '+pad(seconds%86400/3600)+':'+pad(seconds%3600/60)+':'+pad(seconds%60);
}
function syncSeason(p,live){
 if(!live||p.testServer)return 0;
 root.RemnantAchievements.arena(p,live);
 const s=normalize(p);
 if(s.season!==live.season){
  if(s.current?.status==='active')p.relz=Math.min(root.RemnantEconomy.MAX_RELZ,p.relz+s.current.stake);
  p.ranked={...s,season:live.season,current:null,placements:[],rating:0,seed:null};
 }
 let sum=0;
 for(const row of [...live.past].sort((a,b)=>a.number-b.number)){
  if(row.number>=(live.number)||row.number<=int(p.lastArenaReward))continue;
  sum+=int(row.reward);p.lastArenaReward=row.number;
 }
 if(sum)p.relz=Math.min(root.RemnantEconomy.MAX_RELZ,p.relz+sum);
 return sum;
}
function top50(board=[],number=1){
 const rows=board.slice(0,50).map(x=>({...x,bot:false}));
 const names=new Set(rows.map(x=>x.name)),classes=Object.keys(R.CLASSES);
 // A season has one stable roster. Only missing places are filled by bots.
 for(let i=0;rows.length<50&&i<USER_NAMES.length;i++){
  const name=USER_NAMES[(i*37+number*13)%USER_NAMES.length];if(names.has(name))continue;
  const slot=rows.length-board.length,rating=Math.max(0,2870-57*slot+(number*31+i*17)%47);
  const rank=rankAt(rating);
  rows.push({name,bot:true,rating,classId:classes[(i+number)%classes.length],level:rank.min+(i*7+number)%(rank.max-rank.min+1)});
 }
 return rows.sort((a,b)=>b.rating-a.rating);
}
function rivalFromSnapshot(row,minLevel=MIN_LEVEL){
 const t=row.team;
 if(!t||!Object.hasOwn(R.CLASSES,t.classId)||!Number.isInteger(t.level)||t.level<minLevel||t.level>R.MAX_LEVEL||
    !/^[\p{L}\p{N}][\p{L}\p{N}\p{M} _'-]{1,23}$/u.test(t.name))return null;
 const equipment=Object.fromEntries(P.SLOTS.map(s=>[s.id,t.equipment?.[s.id]]).filter(([,v])=>typeof v==='string'&&v.startsWith('gear-')&&v.length<200));
 const c=t.companion,companions={version:2,activeId:null,roster:{}};
 if(c&&Object.hasOwn(CP.CATALOG,c.id)){
  companions.activeId=c.id;
  companions.roster[c.id]={kitVersion:1,xpVersion:CP.XP_VERSION,unlocked:true,level:Math.min(t.level,int(c.level)),ranks:c.ranks,gearRanks:c.gearRanks,basicRank:c.basicRank,loadout:c.loadout};
 }
 const profile=P.normalizeProgress({version:10,inventoryVersion:1,name:t.name,classId:t.classId,gender:t.gender,level:t.level,
  ranks:t.ranks,loadout:t.loadout,companions,equipment,gearCounts:Object.fromEntries(Object.values(equipment).map(id=>[id,1]))});
 delete profile.ranked;
 return {profile,rating:int(row.rating),rank:row.placed?rankAt(row.rating).label:'Đang phân hạng',real:true};
}
function selectRival(p,rivals,random){
 const rating=p.ranked.placements.length===PLACEMENTS?p.ranked.rating:p.ranked.seed;
 const pool=rivals.filter(r=>Math.abs(r.rating-rating)<=300&&Math.abs(r.team?.level-p.level)<=8);
 if(!pool.length||random()>=.7)return null;
 const recent=new Set(p.ranked.history.slice(0,3).map(x=>x.opponent));
 const fresh=pool.filter(r=>!recent.has(r.team.name));
 try{return rivalFromSnapshot(pick(fresh.length?fresh:pool,random));}catch{return null;}
}
function normalize(p){
 const old=p.ranked||{},same=old.season===SEASON||/^live-[1-9][0-9]*$/.test(old.season);
 if(old.season&&!same&&old.current?.status==='active')p.relz=Math.min(root.RemnantEconomy.MAX_RELZ,(p.relz||0)+int(old.current.stake));
 p.ranked={season:same?old.season:SEASON,rating:same?int(old.rating):0,placements:same?(old.placements||[]).slice(0,3).filter(x=>['win','loss','draw'].includes(x)):[],seed:same&&Number.isFinite(old.seed)?int(old.seed):null,serial:int(old.serial),history:(old.history||[]).slice(0,20),current:same&&old.current?.opponent&&['matched','active'].includes(old.current.status)?old.current:null};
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
const EQUIPMENT_RARITY_WEIGHTS=[
 [65,30,5,0,0,0],[30,50,18,2,0,0],[10,45,35,10,0,0],
 [0,25,50,23,2,0],[0,10,40,40,10,0],[0,0,25,50,23,2],
 [0,0,10,45,40,5],[0,0,0,25,55,20],[0,0,0,10,50,40],[0,0,0,0,35,65]
];
// Low ranks favor modest upgrades; the best rolls remain uncommon even at Challenger.
const ENHANCEMENT_RANGES=[[0,2],[0,3],[1,4],[2,5],[3,6],[4,7],[5,8],[6,9],[7,11],[8,12]];
const ENHANCEMENT_WEIGHTS={3:[45,40,15],4:[35,35,22,8],5:[30,30,24,12,4]};
const SIGNATURE_CHANCE=[0,0,.06,.10,.16,.25,.34,.44,.55,.65];
const SIGNATURE_COUNTS=[
 [1,0,0,0],[1,0,0,0],[1,0,0,0],[.7,.3,0,0],[.55,.4,.05,0],
 [.35,.5,.15,0],[.25,.45,.25,.05],[.15,.4,.35,.10],[.1,.25,.4,.25],[.05,.2,.4,.35]
];
const equipmentRoll=random=>Math.max(0,Math.min(.999999999,Number(random())||0));
function weightedEquipment(values,weights,random){let roll=equipmentRoll(random)*weights.reduce((sum,n)=>sum+n,0);for(let i=0;i<values.length;i++){roll-=weights[i];if(roll<0)return values[i];}return values.at(-1);}
function equipmentFocus(classId){return ['Warlock','Wizard'].includes(classId)?{main:'innerPower',other:'strength',label:'Nội lực'}:{main:'strength',other:'innerPower',label:'Sức mạnh'};}
function usefulPrimary(item,classId){const focus=equipmentFocus(classId);return !(item.primary[focus.other]>0&&!item.primary[focus.main]);}
function equipmentValue(item,classId){
 const focus=equipmentFocus(classId),weights={health:.08,armor:.6,magicResist:.6,accuracy:.5,evasion:.5,energy:.4,internalEnergy:1.2,critChance:2,critDamage:.5,[focus.main]:1,[focus.other]:.1};
 return Object.entries(item?.primary||{}).reduce((sum,[stat,value])=>sum+value*(weights[stat]||.2),0);
}
function rollOpponentItem(build,template,random){
 if(template.rarity==='Common')return template;
 const focus=equipmentFocus(build.classId),allowSecondary=build.classId==='Warlock'&&equipmentRoll(random)<.1;
 const seed=equipmentRoll(random),acceptable=item=>item.affixes.every(a=>a.stat!==focus.other||allowSecondary);
 // Search real, persistent item seeds instead of editing affixes after generation.
 // The irrational offset also keeps constant test RNGs from retrying the same item.
 for(let attempt=0;attempt<128;attempt++){
  const item=P.rollCraftedItem(build,template,()=> (seed+attempt*.6180339887498949)%1);
  if(item&&acceptable(item))return item;
 }
 // A legal lower-rarity item is preferable to inventing stats or equipping an unusable roll.
 return P.standardItems().find(i=>i.templateId===(template.artTemplateId||template.templateId)&&i.rarity==='Common')||template;
}
function enhanceOpponentItem(build,item,rankIndex,random){
 const [min,max]=ENHANCEMENT_RANGES[rankIndex],values=Array.from({length:max-min+1},(_,i)=>min+i);
 const level=weightedEquipment(values,ENHANCEMENT_WEIGHTS[values.length],random);if(!level)return item;
 const serial=(build.enhancementSerial||0)+1,enhanced=P.enhancedItem(`${item.id}~enh-${serial}-${level}`);
 if(!enhanced)return item;
 build.enhancementSerial=serial;return enhanced;
}
function equipOpponent(build,rankIndex,random=Math.random){
 const index=Math.max(0,Math.min(9,Math.floor(rankIndex)||0)),choices=new Map();
 for(const slot of P.SLOTS){
  const rarity=weightedEquipment(P.RARITIES.map(r=>r.id),EQUIPMENT_RARITY_WEIGHTS[index],random);
  const options=P.standardItems().filter(i=>i.slot===slot.id&&i.classes.includes(build.classId)&&i.rarity===rarity&&i.requiredLevel<=build.level&&usefulPrimary(i,build.classId));
  if(!options.length)continue;
  const newest=Math.max(...options.map(i=>i.requiredLevel)),item=pick(options.filter(i=>i.requiredLevel===newest),random);
  if(item)choices.set(slot.id,item);
 }
 if(equipmentRoll(random)<SIGNATURE_CHANCE[index]){
  const groups=[50,30].map(tier=>P.tombSetItems().filter(i=>i.setTier===tier&&i.classes.includes(build.classId)&&i.requiredLevel<=build.level&&usefulPrimary(i,build.classId)));
  const wanted=weightedEquipment([2,4,6,7],SIGNATURE_COUNTS[index],random),maximum=Math.max(...groups.map(items=>items.length)),desired=Math.min(wanted,maximum);
  const group=groups.find(items=>items.length>=desired)||[];
  const options=[];
  for(const slot of P.SLOTS){
   const legal=group.filter(i=>i.slot===slot.id);
   const newest=Math.max(...legal.map(i=>i.requiredLevel)),item=legal.find(i=>i.requiredLevel===newest);
   if(item)options.push({item,score:equipmentValue(item,build.classId)/Math.max(1,equipmentValue(choices.get(slot.id),build.classId))+equipmentRoll(random)*.35});
  }
  const count=Math.min(options.length,desired);
  // Choose a coherent 2/4/6/7-piece group, preferring slots with the least stat sacrifice.
  if(count>=2)for(const {item}of options.sort((a,b)=>b.score-a.score).slice(0,count))choices.set(item.slot,item);
 }
 for(const slot of P.SLOTS){
  const template=choices.get(slot.id);if(!template)continue;
  const item=enhanceOpponentItem(build,rollOpponentItem(build,template,random),index,random);build.gearCounts[item.id]=1;build.equipment[slot.id]=item.id;if(item.crafted)build.craftSerial=item.craftSerial;
 }
}
function equipmentSummary(build){
 const items=P.equippedItems(build),rarities=new Set(items.map(i=>i.rarity)),sets=items.filter(i=>i.setId).length,levels=items.map(i=>i.enhancementLevel||0),high=Math.max(0,...levels),upgrades=high?` · Cường hóa +${Math.min(...levels)}${Math.min(...levels)===high?'':`–+${high}`}`:'';
 return `Ưu tiên ${equipmentFocus(build.classId).label} · ${rarities.size} độ hiếm${sets?` · Trấn phái ${sets}/7`:''}${upgrades}`;
}
function opponent(p,rating,random){
 const rank=rankAt(rating),classId=pick(Object.keys(R.CLASSES),random),level=R.rollInt(rank.min,rank.max,random);
 const recent=new Set((p.ranked?.history||[]).slice(0,10).map(h=>h.opponent));
 const name=pick(USER_NAMES.filter(name=>!recent.has(name)),random);
 const build=P.normalizeProgress({version:10,name,classId,gender:random()<.5?'female':'male',level,inventoryVersion:1,gearCounts:{},ranks:{},loadout:[],equipment:{}});
 learnBuild(build,random);
 equipOpponent(build,rank.index,random);
 if(rank.index>=2||CP.normalize(p).activeId){
  const id=pick(Object.keys(CP.CATALOG),random),member=build.companions.roster[id];
  member.unlocked=true;member.level=level;member.xp=0;
  const nodes=CP.nodesFor(id).filter(n=>n.level<=level),actives=nodes.filter(n=>n.activation==='active'),chosen=[];
  while(chosen.length<4&&chosen.length<actives.length)chosen.push(pick(actives.filter(n=>!chosen.includes(n)),random));
  const priority=[...chosen,...nodes.filter(n=>n.activation==='passive')];
  for(let pass=0;pass<CP.MAX_SKILL_RANK;pass++)for(const n of priority)if(CP.points(member)&&CP.skillRankLevel(n.id,(member.ranks[n.id]||0)+1)<=member.level)member.ranks[n.id]=(member.ranks[n.id]||0)+1;
  member.basicRank=1+Math.min(4,CP.points(member),member.level-1);member.loadout=chosen.map(n=>n.id);
  const upgrades=Math.min(7,Math.floor(rank.index/2)+1);
  member.gearRanks=root.RemnantCompanionGear.normalize(id,Object.fromEntries(root.RemnantCompanionGear.items(id).map(i=>[i.id,upgrades])),level);
  build.companions.activeId=id;
 }
 return {profile:build,rating,rank:rank.label};
}
function match(p,random=Math.random,rivals=[]){
 if(access(p))return null;
 const s=normalize(p);if(s.current)return s.current;
 s.seed??=seedRating(p);
 const rating=s.placements.length<PLACEMENTS?s.seed:s.rating;
 const rivalRating=Math.max(0,rating+R.rollInt(-1,1,random)*100),rank=rankAt(rating);
 const current={id:s.season+'-'+(++s.serial),status:'matched',placement:s.placements.length<PLACEMENTS,opponent:selectRival(p,rivals,random)||opponent(p,rivalRating,random),stake:s.placements.length<PLACEMENTS?50:rank.stake,side:random()<.5?'left':'right',created:globalThis.RemnantClock.now()};
 s.current=current;return current;
}
function readyReason(p){const s=normalize(p);return access(p)||(!s.current?'Hãy ghép trận trước.':s.current.status==='active'?'Trận đấu đã bắt đầu.':p.relz<s.current.stake?'Không đủ Relz để đặt cọc.':'');}
function ready(p){if(readyReason(p))return false;const s=p.ranked;s.current.status='active';s.current.balanceRevision=root.RemnantBalance.revision;s.current.player=copy(p);if(p.testServer===true)root.RemnantEconomy.normalize(s.current.player);delete s.current.player.ranked;s.current.player.relz-=s.current.stake;p.relz-=s.current.stake;return true;}
function cancel(p){const s=normalize(p);if(s.current?.status!=='matched')return false;s.current=null;return true;}
function settle(p,outcome,dominance=0){
 const s=normalize(p),m=s.current;if(m?.status!=='active'||!['win','loss','draw'].includes(outcome))return null;
 const before=s.rating,rank=rankAt(before),difference=Math.max(-4,Math.min(4,Math.floor(m.opponent.rating/100)-Math.floor(before/100)));
 const delta=outcome==='draw'?0:outcome==='win'?Math.floor(rank.win*(1+difference*.05)*(1+Math.max(0,Math.min(.1,dominance)))):-Math.ceil(rank.loss*(1-difference*.05));
 const payout=outcome==='win'?m.stake*2+Math.floor(m.stake*.2):outcome==='draw'?m.stake:0;
 p.relz=Math.min(root.RemnantEconomy.MAX_RELZ,p.relz+payout);
 if(m.placement){s.placements.push(outcome);s.seed=Math.max(0,Math.min(2399,s.seed+(outcome==='win'?150:outcome==='loss'?-150:0)));if(s.placements.length===PLACEMENTS)s.rating=s.seed;}
 else s.rating=Math.max(0,before+delta);
 const result={id:m.id,real:!!m.opponent.real,season:s.season,outcome,placement:m.placement,placementCount:s.placements.length,delta:m.placement?null:s.rating-before,rating:s.rating,payout,stake:m.stake,opponent:m.opponent.profile.name,opponentClass:m.opponent.profile.classId,time:globalThis.RemnantClock.now()};
 s.history.unshift(result);s.history=s.history.slice(0,20);s.current=null;
 root.RemnantQuests?.recordArenaPlacement(p);
 return result;
}
function classActor(build,team,stats,equipmentItems=[]){
 const cls=R.CLASSES[build.classId],main=root.RemnantCombat.makeActor(stats,{id:'ranked-rival',name:build.name,classId:build.classId,gender:build.gender,role:cls.role,icon:cls.icon,team,equipmentItems});
 main.basic=R.basicAttack(build.classId);main.activeSkills=build.loadout.map(id=>id?P.abilityFor(build,id):null);main.kit=[main.basic,...main.activeSkills.filter(Boolean)];main.range=main.basic.range;main.damageType=main.basic.damageType;main.rankedAI=true;
 return main;
}
function actors(build,team){
 const main=classActor(build,team,P.characterStats(build),P.equippedItems(build));
 const id=CP.normalize(build).activeId,companion=id?CP.makeActor(build,id):null;
 if(companion)Object.assign(companion,{id:'ranked-rival-'+id,team,controllable:false,rankedAI:true,range:companion.basic.range,damageType:companion.basic.damageType});
 return [main,...(companion?[companion]:[])];
}
function medicineProfile(level,unit={}){const prefix=level>=70?'crimson':level>=50?'greater':level>=30?'copper':level>=10?'iron':null,heal=prefix?prefix+'-heal':'heal',energy=prefix?prefix+'-energy':'energy',precise=['Rogue','Ranger','Robin','Bruno','Samaira'].includes(unit.classId),caster=root.RemnantRules.effectiveStat(unit,'innerPower')>root.RemnantRules.effectiveStat(unit,'strength'),food=precise?(level>=30?'pepper-fish':'grilled-skewers'):caster?(level>=30?'honey-chicken':'cabbage-chicken'):(level>=30?'roasted-meat':'vegetable-stew'),guard=level>=30?'fried-cabbage':'stir-fried-greens',foods=level>=15?[food,guard]:[null,null];return {level,itemLoadout:[heal,energy,...foods],consumables:{[heal]:CONSUMABLE_LIMIT,[energy]:CONSUMABLE_LIMIT,...Object.fromEntries(foods.filter(Boolean).map(id=>[id,CONSUMABLE_LIMIT]))}};}
// Both teammates share these per-item counters. Legacy saves only tracked category totals.
function consumableUses(match,rival=false){
 if(!match)return {};const key=rival?'rivalItemUses':'itemUses';
 if(match[key]&&typeof match[key]==='object'&&!Array.isArray(match[key]))return match[key];
 const uses={},legacyMedicine=int(match[rival?'rivalMedicineUses':'medicineUses'],CONSUMABLE_LIMIT),legacyFood=int(match[rival?'rivalFoodUses':'foodUses'],CONSUMABLE_LIMIT);if(!legacyMedicine&&!legacyFood)return uses;
 const build=rival?match.opponent?.profile:match.player,level=build?.level||MIN_LEVEL,bag=medicineProfile(level,{...R.statsFor(build?.classId||'Fighter',level),classId:build?.classId||'Fighter'});
 for(const [food,legacy]of [[false,legacyMedicine],[true,legacyFood]]){const id=bag.itemLoadout.find(id=>id&&!!root.RemnantEconomy.ITEMS[id]?.food===food);if(legacy&&id)uses[id]=legacy;}
 return uses;
}
function consumableRemaining(match,item,rival=false){const id=item?.itemId||item?.id;if(!Object.hasOwn(root.RemnantEconomy.ITEMS,id))return 0;return Math.max(0,CONSUMABLE_LIMIT-int(consumableUses(match,rival)[id],CONSUMABLE_LIMIT));}
function spendConsumable(match,item,rival=false){if(!match||!consumableRemaining(match,item,rival))return false;const id=item.itemId||item.id,uses=consumableUses(match,rival);uses[id]=int(uses[id],CONSUMABLE_LIMIT)+1;match[rival?'rivalItemUses':'itemUses']=uses;return true;}
function consumeFromBag(profile,match,slot,level=profile.level){if(!match)return false;const E=root.RemnantEconomy,item=E.ability(profile,slot);if(!item||E.itemUseReason(profile,item.itemId,level)||consumableRemaining(match,item)<=0)return false;if(!E.consume(profile,slot,level))return false;if(!spendConsumable(match,item)){profile.consumables[item.itemId]++;return false;}return true;}
function consumablePlan(unit,targets,match){
 if(unit.hp<=0||!unit.bonus||['stun','freeze','goldBind','madness','fear','paralysis','electricShock'].some(type=>unit.statuses?.[type]))return null;
 const E=root.RemnantEconomy,bag=medicineProfile(unit.level,unit),items=bag.itemLoadout.map((_,slot)=>E.ability(bag,slot)).filter(Boolean).filter(item=>consumableRemaining(match,item,true)>0);
 const heal=items.find(i=>i.healing),mana=items.find(i=>i.manaRestore),missing=unit.maxhp-unit.hp;
 if(heal&&!unit.statuses?.disease&&unit.hp/unit.maxhp<.4&&missing>=heal.healing.min)return heal;
 const costs=(unit.kit||[]).filter(s=>s.activation!=='passive').map(s=>root.RemnantCombat.skillCost(unit,s)).filter(c=>c>0);
 if(mana&&unit.maxMana-unit.mana>=mana.manaRestore.min&&(unit.mana<unit.maxMana*.25||costs.length&&unit.mana<Math.min(...costs)))return mana;
 const near=Math.min(...targets.filter(t=>t.hp>0).map(t=>Math.hypot(t.x-unit.x,t.y-unit.y)));
 if(!Number.isFinite(near)||near>Math.max(unit.basic?.range||1.5,unit.move||0)+2)return null;
 const foods=Object.values(unit.buffs||{}).some(e=>e.food)?[]:items.filter(i=>i.food);
 if(unit.hp<unit.maxhp*.65){const guard=foods.find(i=>['stir-fried-greens','fried-cabbage'].includes(i.itemId));if(guard)return guard;}
 return unit.action?foods.find(i=>!['stir-fried-greens','fried-cabbage'].includes(i.itemId))||null:null;
}
// Ranked decisions use only visible combat state. No rolls, resources or actors are changed by planning.
function aiProfile(match){
 const index=rankAt(match?.opponent?.rating||0).index;
 return {index,caution:.18+index*.075,thinkMin:2000,thinkMax:3000};
}
function thinkTime(match,random=Math.random){const p=aiProfile(match);return p.thinkMin+Math.floor(Math.max(0,Math.min(1,random()))*(p.thinkMax-p.thinkMin));}
function tacticalPoints(unit,targets,all){
 const points=[],add=(x,y)=>points.push({x,y}),range=unit.basic?.range||unit.range||1.5,budget=unit.move||0;
 for(const radius of [...new Set([.5,1.25,Math.min(2.5,budget),budget].filter(n=>n>.05&&n<=budget))])for(let i=0;i<8;i++)add(unit.x+Math.cos(i*Math.PI/4)*radius,unit.y+Math.sin(i*Math.PI/4)*radius);
 for(const target of targets.slice(0,4))for(const radius of [Math.max(.85,range-.15),range+1])for(let i=0;i<8;i++)add(target.x+Math.cos(i*Math.PI/4)*radius,target.y+Math.sin(i*Math.PI/4)*radius);
 for(const ally of all.filter(a=>a!==unit&&a.team===unit.team&&a.hp>0).slice(0,3))for(let i=0;i<4;i++)add(ally.x+Math.cos(i*Math.PI/2)*2.5,ally.y+Math.sin(i*Math.PI/2)*2.5);
 return points;
}
function createTactics(unit,targets,ctx,{match=null,all=[],order=[],visible=()=>true,free=()=>true,canTravel=()=>true,hazards=[]}={}){
 const C=root.RemnantCombat,N=root.RemnantNPCSkills,policy=aiProfile(match),distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 const power=Math.max(7,R.effectiveStat(unit,'strength'),R.effectiveStat(unit,'innerPower')),range=unit.basic?.range||unit.range||1.5;
 const stalled=Math.min(3,unit.rankedStalls||0),caution=policy.caution*(1-stalled*.12),cache=new Map();
 const near=p=>Math.min(...targets.map(t=>distance(p,t))),initialGap=near(unit);
 const friends=all.filter(a=>a!==unit&&a.team===unit.team&&a.hp>0),at=order.findIndex(a=>a.id===unit.id);
 const turnDistance=a=>{const i=order.findIndex(t=>t.id===a.id);return i<0||at<0?999:(i-at+order.length)%order.length;};
 function forecast(point){
  const key=point.x.toFixed(3)+':'+point.y.toFixed(3);if(cache.has(key))return cache.get(key);
  const victim={...unit,x:point.x,y:point.y},threats=[];let incoming=0,opening=0,cluster=0;
  for(const enemy of targets){
   if(enemy.hp<=0||root.RemnantMind?.protectedTarget(enemy,unit))continue;
   const disabled=['stun','freeze','goldBind','madness','fear'].some(s=>enemy.statuses?.[s]);
   const mover={...enemy,kit:enemy.kit||[enemy.basic,...(enemy.activeSkills||[])].filter(Boolean),action:true,bonus:true,turnCount:(enemy.turnCount||0)+1,mana:Math.min(enemy.maxMana,enemy.mana+R.energyRegen(enemy))};
   const move=enemy.statuses?.root||enemy.statuses?.entangle?0:R.effectiveStat(enemy,'speed');
   let best=0;
   for(const skill of N.actionSkills(mover)){
    const reach=skill.kind==='self'?skill.radius||0:(skill.range||0)+(skill.shape?0:skill.radius||0);
    const gap=distance(point,enemy);if(gap>reach+move+.001)continue;
    const origins=[enemy];
    if(move>.05&&gap>.001){
     const step=Math.min(move,Math.max(0,gap-reach+.04));
     origins.push({x:enemy.x+(point.x-enemy.x)/gap*step,y:enemy.y+(point.y-enemy.y)/gap*step});
     // Limited lateral samples account for firing lanes without running a second pathfinder.
     for(const offset of [-.65,.65]){const angle=Math.atan2(enemy.y-point.y,enemy.x-point.x)+offset;origins.push({x:point.x+Math.cos(angle)*Math.max(.8,reach-.1),y:point.y+Math.sin(angle)*Math.max(.8,reach-.1)});}
    }
    const origin=origins.filter(p=>distance(enemy,p)<=move+.001&&distance(p,point)<=reach+.001&&(p===enemy||free(p,enemy)&&canTravel(enemy,p,enemy))&&(skill.overWalls||visible(p,point))).sort((a,b)=>distance(enemy,a)-distance(enemy,b))[0];
    if(!origin)continue;
    const preview=C.previewAttack(mover,victim,skill,ctx),hits=skill.strikes||skill.projectiles||1,chance=R.hitChance(mover,victim,skill.accuracyBonus||0,skill);
    const control=[skill.status,skill.aura,...(skill.statuses||[])].filter(e=>e&&['stun','freeze','silence','disarm','root'].includes(e.type)).reduce((n,e)=>n+(e.chance??100)/100*(R.effectRequiresHit(e)?chance:1),0);
    const commitment=1-.4*Math.min(1,distance(enemy,origin)/Math.max(.01,move));
    best=Math.max(best,((preview.min+preview.max)/2*hits*chance+control*power*.35)*commitment*(disabled?.15:1));
    if(R.isArea(skill)&&friends.some(a=>distance(a,point)<(skill.radius||1.4)*1.7))cluster=Math.max(cluster,power*.25);
   }
   const backup=friends.some(a=>turnDistance(a)<turnDistance(enemy)&&distance(a,enemy)<=(a.basic?.range||a.range||1.5)+R.effectiveStat(a,'speed'));
   const amount=best*(backup?.85:1);incoming+=amount;threats.push({id:enemy.id,amount});
   if(range<3&&(enemy.basic?.range||enemy.range||1.5)>=3&&best>0){
    const gap=distance(point,enemy),firing=enemy.basic?.range||enemy.range;
    // Walking into a ready ranged attack without reaching melee concedes a free shot and kite.
    if(gap>range+.1&&gap<=firing+.4)opening+=power*(.45+.2*Math.min(1,move/Math.max(1,range)));
   }
  }
  let hazard=0;
  for(const h of hazards)if(distance(point,h)<=(h.radius||.7)+.3)hazard+=power*.9;
  const result={incoming,opening,cluster,hazard,threats};cache.set(key,result);return result;
 }
 function rate(point,attack=null,cost=0){
  const position=attack?.landing||point,f=forecast(position),health=unit.hp+(unit.shield||0);
  let prevented=0;
  if(attack)for(const victim of attack.targets||[]){
   const preview=C.previewAttack({...unit,...position},victim,attack.skill,ctx),hits=attack.skill.strikes||(attack.targets.length===1?attack.skill.projectiles:1)||1;
   if(preview.min*hits>=victim.hp+(victim.shield||0))prevented+=(f.threats.find(t=>t.id===victim.id)?.amount||0)*R.hitChance(unit,victim,attack.skill.accuracyBonus||0,attack.skill)**hits;
  }
  const remaining=Math.max(0,f.incoming-prevented),lethal=remaining>=health;
  const effective=Math.max(0,remaining-(unit.shield||0)),risk=(effective+f.cluster+f.hazard)/power*10;
  const progress=Math.max(-2,Math.min(3,Math.max(range,initialGap)-Math.max(range,near(position))))*(.5+stalled*.6);
  const kills=attack?.kills||0,opening=attack?0:f.opening/power*10;
  const isolation=friends.length&&!attack?Math.max(0,Math.min(...friends.map(a=>distance(a,position)))-5)*.6:0;
  const score=(attack?.score||0)+progress-cost*.2-caution*(risk*(unit.hp<unit.maxhp*.4?1.35:1)+opening+isolation+(lethal?12:0))+(kills?Math.min(14,kills*7):0);
  return {score,...f,lethal};
 }
 function adjustAttack(plan,origin){
  let score=plan.score;
  if(plan.landing){const from=forecast(origin),to=forecast(plan.landing);score-=Math.max(0,to.incoming+to.hazard-from.incoming-from.hazard)/power*10*caution;}
  if(plan.skill.hpCost&&unit.hp/unit.maxhp<.4)score-=plan.skill.hpCost*30*(1+caution);
  return score;
 }
 return {policy,forecast,rate,adjustAttack};
}
function supportPlan(unit,all,targets,ctx,{free,visible,dashPoint,attack=null,outlook=null}){if(unit.companionId==='cynthia')return root.RemnantPsychic.supportPlan(unit,all,targets,attack,{...ctx,actors:all,terrainFree:ctx.terrainFree||(p=>free(p,unit)),lineClear:visible});
 const N=root.RemnantNPCSkills,C=root.RemnantCombat,near=Math.min(...targets.map(t=>Math.hypot(t.x-unit.x,t.y-unit.y)));
 let best=root.RemnantSativa?.supportPlan(unit,targets,{...ctx,actors:all,lineClear:visible,terrainFree:ctx.terrainFree||(p=>free(p,unit))})||root.RemnantSamaira?.supportPlan(unit,targets,{...ctx,actors:all,lineClear:visible,terrainFree:ctx.terrainFree||(p=>free(p,unit))})||root.RemnantRobin?.supportPlan(unit,targets,{...ctx,actors:all,lineClear:visible,terrainFree:ctx.terrainFree||(p=>free(p,unit))})||null;
 for(const skill of root.RemnantMind?.skillList(unit,unit.kit)||unit.kit){
  if(skill.sativaSeal||skill.sativaRaise||skill.samairaBind||skill.robinExpansion||!N.usable(unit,skill)||skill.kind==='enemy'||skill.damageType&&!['trap','dash'].includes(skill.kind))continue;
  let candidates=skill.kind==='buff'?all.filter(t=>t.team===unit.team&&(t.hp>0||skill.revive)&&Math.hypot(t.x-unit.x,t.y-unit.y)<=skill.range&&(t===unit||visible(unit,t))):[unit];
  for(const target of candidates){
   if(skill.kind==='buff'&&!R.targetAllowed(skill,unit,target,Math.hypot(unit.x-target.x,unit.y-target.y)))continue;
   let value=root.RemnantIrisha?.support(unit,target,skill,{actors:all})||0,point=null;
   if(skill.summon){
    if(all.some(a=>a.summonerId===unit.id&&a.hp>0))continue;
    for(let ring=.9;ring<=skill.range&&!point;ring+=.5)for(let i=0;i<12&&!point;i++){const p={x:unit.x+Math.cos(i*Math.PI/6)*ring,y:unit.y+Math.sin(i*Math.PI/6)*ring};if(free(p,unit))point=p;}
    if(!point)continue;value=10;
   }
   if(skill.kind==='trap'||skill.kind==='zone'){
    const target=targets.find(t=>Math.hypot(t.x-unit.x,t.y-unit.y)<=skill.range&&visible(unit,t));
    if(!target)continue;point={x:target.x,y:target.y};value=skill.kind==='trap'?5:6;
   }
   value+=(root.RemnantCarlia?.supportValue(unit,target,skill,targets)||0)+(root.RemnantTide?.supportValue(unit,target,skill,targets)||0);
   if(skill.revive&&target.hp<=0)value=14;
   if((skill.healing||skill.healArea||skill.missingHeal||skill.healHP||skill.healFlat)&&target.hp>0&&!target.statuses.disease&&target.hp<target.maxhp*.75)value+=6+(1-target.hp/target.maxhp)*5;
   const threatened=near<4||outlook?.incoming>0;
   if((skill.shieldFlat||skill.shieldHealth||skill.shieldInnerPower)&&!target.shield&&threatened)value+=5+(outlook?.incoming>unit.hp*.4?3:0);
   if(skill.cleanse&&Object.keys(target.statuses).length)value+=5;
   for(const buff of skill.buffs||[])if(!target.buffs[buff.type]&&(near<5||threatened)){
    if(/healing|regeneration/i.test(buff.type)&&(target.statuses.disease||target.hp>target.maxhp*.75))continue;
    const defensive=/armor|ward|evasion|counter|mirage|guard|blessing|brunoRiposte/i.test(buff.type)||buff.statFlat?.armor||buff.statPercent?.magicResist;
    value+=defensive&&threatened?5:attack?3:0;
   }
   if(skill.manaGainRatio&&unit.mana<unit.maxMana*.6)value+=Math.min(7,(unit.maxMana-unit.mana)*skill.manaGainRatio);
   if(skill.hpCost)value-=skill.hpCost*(unit.hp<unit.maxhp*.4?45:10);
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
 let preview=false,live=null,refreshing=false,clock=null,generation=0,failed=false,ticks=0;
 const online=()=>!!bridge.cloud?.active;
 const expired=()=>live&&root.RemnantClock.now()>=live.deadline;
 function badge(n){return n===1?'<span class="season-icon" role="img" aria-label="S1"></span>':'<b class="season-number">S'+n+'</b>';}
 function dates(n){
  const start=Date.UTC(2026,11,14)+(n===1?0:32+(n-2)*30)*86400000;
  const date=t=>new Date(t).toISOString().slice(0,10).split('-').reverse().join('/');
  return date(start)+' – '+date(start+(n===1?31:29)*86400000);
 }
 function historyRow(row,current=false){
  const rate=row.games?(row.wins*100/row.games).toLocaleString('vi-VN',{maximumFractionDigits:1})+'%':'—';
  const position=current?row.position:root.RemnantAchievements.finalPosition(row);
  return `<article class="season-record">${badge(row.number)}<div><b>Mùa ${row.number}${current?' (hiện tại)':''} · ${row.placed?rankAt(row.rating).label:'Chưa phân hạng'}</b><small>${dates(row.number)}</small></div>
   <span>Thứ hạng<b>${row.placed?'#'+position:'—'}</b></span><span>Điểm<b>${row.placed?E.format(row.rating):'—'}</b></span>
   <span>Thắng / Trận<b>${row.wins} / ${row.games}</b></span><span>Tỉ lệ thắng<b>${rate}</b></span><span>Thưởng<b>${current?'—':E.format(row.reward)+' Relz'}</b></span></article>`;
 }
 const icons={
  duel:'M3 3l4 1 12 13-2 2L4 7ZM13 19l6-6m-1 5 3 3M14 7l3-3 4-1-1 4-3 3M4 13l7 7m-4-5-4 4m7-7-4 4',
  crown:'m2 6 5 5 5-8 5 8 5-5-3 12H5ZM6 21h12',
  clock:'M3 12a9 9 0 1 0 9-9 9 9 0 0 0-9 9M12 7v5l4 2',
  history:'M3 10a9 9 0 1 1 2 8M3 4v6h6m3-3v5l3 2',
  book:'M2 5q5-3 10 0 5-3 10 0v15q-5-3-10 0-5-3-10 0ZM12 5v15',
  back:'M20 12H4m7-7-7 7 7 7',refresh:'M4 10a8 8 0 1 1 1 7M4 4v6h6',
 };
 const icon=k=>`<svg class="arena-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="${icons[k]}"/></svg>`;
 const pop=doc.createElement('dialog'),sheet=doc.createElement('section');
 pop.append(sheet);
 pop.className='arena-pop';pop.setAttribute('aria-labelledby','arena-pop-title');doc.body.append(pop);
 const dismiss=()=>root.RemnantUI.closeModal(pop);
 pop.addEventListener('click',e=>{if(e.target===pop||e.target.closest('[data-dismiss]'))dismiss();});
 function bubble(button,title,content){
  sheet.innerHTML=`<header><h2 id="arena-pop-title">${title}</h2><button data-dismiss autofocus aria-label="Đóng">×</button></header><div class="arena-pop-body" tabindex="0">${content}</div>`;
  root.RemnantUI.openModal(pop,button);
 }
 function recent(history){
  if(!history.length)return '<p>Chưa có trận đấu nào được ghi nhận.</p>';
  return history.slice(0,20).map(h=>{
   const result={win:'Chiến thắng',loss:'Thất bại',draw:'Hòa'}[h.outcome]||'—';
   const points=h.placement?`Phân hạng ${int(h.placementCount)}/3`:`${h.delta>0?'+':''}${esc(String(h.delta))} điểm`;
   const time=Number.isFinite(h.time)?new Date(h.time).toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}):'';
   return `<article class="arena-result" data-outcome="${esc(h.outcome)}"><div><b>${result}</b><small>${time}</small></div><div>${esc(h.opponent)}<small>${esc(h.opponentClass)} · ${h.real?'Người chơi':'BOT'}</small></div><div>${points}<small>Cọc ${E.format(h.stake)} · Nhận ${E.format(h.payout)} Relz</small></div></article>`;
  }).join('');
 }
 function rules(){
  return `<p>Đội hình gồm một nhân vật và tối đa một Đồng Hành. Đối thủ do AI điều khiển. Chỉ kết quả của bạn thay đổi. Bot được phối trang bị ngẫu nhiên theo class và hạng đấu.</p>
  <p>Mỗi lượt có 30 giây. Hết giờ sẽ tự qua lượt. Trận đấu hòa sau ${ROUND_LIMIT} vòng nếu chưa phân thắng bại.</p>
  <p>Chỉ trừ cọc khi bạn sẵn sàng. Thắng nhận 2 lần tiền cọc cộng 20% tiền thưởng. Thua hoặc đầu hàng mất cọc. Hòa hoàn cọc.</p>
  <p>Vật phẩm lấy từ các ô đã cài trong Túi đồ và tiêu hao thật. Mỗi loại dùng tối đa ${CONSUMABLE_LIMIT} lần mỗi trận, tính chung cả Đồng Hành.</p>
  <div class="arena-ranks">${RANKS.map(r=>`<span>${crest(r)}<b>${r.name}</b><small>${r.index===9?'Một bậc':'III → II → I'}</small></span>`).join('')}</div>`;
 }
 function records(){
  const mine=live?.mine,number=live?.number||1,own=top50(live?.board,number).findIndex(r=>r.self);
  return (mine?historyRow({...mine,number,position:own>=0?own+1:mine.position},true):'')+
   (live?.past||[]).map(row=>historyRow(row)).join('')||'<p>Chưa có kết quả mùa giải cho nhân vật này.</p>';
 }
 function leaderboard(){
  const rows=top50(live?.board,live?.number||1),own=rows.findIndex(row=>row.self),mine=live?.mine;
  const position=own>=0?'#'+(own+1):mine?.placed?'#'+mine.position:'—';
  const board=online()&&!live&&!preview?'<p>Đang chờ bảng xếp hạng máy chủ.</p>':rows.map((row,i)=>{
   const rank=rankAt(row.rating);
   return `<div class="board-line${row.self?' board-self':''}"><b>${i+1}</b><div><strong>${esc(row.name)}</strong><small>${esc(row.classId)} · Lv.${int(row.level)}${row.bot?' · BOT':row.self?' · Bạn':''}</small></div><span>${crest(rank)}${rank.label}</span><b>${E.format(row.rating)}</b></div>`;
  }).join('');
  return `<aside class="season-board"><header>${icon('crown')}<h2>Top 50</h2><small>${live?'Bạn · '+position:online()&&!preview?'Máy chủ':'Mô phỏng'}</small>${online()?`<button id="season-refresh" aria-label="Làm mới bảng xếp hạng">${icon('refresh')}</button>`:''}</header>
   <div class="board-line board-label"><b>#</b><div>Nhân vật</div><span>Hạng</span><b>Điểm</b></div>
   <div class="board-scroll" tabindex="0" aria-label="Bảng xếp hạng">${board}</div>
   <footer>${mine?`Thắng ${mine.wins}/${mine.games} trận · ${Math.round(100*mine.wins/Math.max(1,mine.games))}%`:'Hoàn tất 3 trận phân hạng để lên bảng.'}</footer></aside>`;
 }
 async function refresh(){
  if(refreshing||!online())return;
  const id=generation,p=bridge.profile();
  refreshing=true;
  try{
   const next=await bridge.cloud.arena();
   if(id!==generation||p!==bridge.profile())return;
   const reward=syncSeason(p,next);
   if(reward)bridge.notify('Thưởng mùa giải +'+E.format(reward)+' Relz');
   live=next;failed=preview=false;bridge.save();
  }catch(e){
   if(id===generation){
    preview=e.status===404&&!live&&p.ranked.season===SEASON;
    failed=!preview;
   }
  }
  finally{
   if(id===generation){
    refreshing=false;
    const scroll=host.querySelector('.board-scroll')?.scrollTop||0;
    render();host.querySelector('.board-scroll').scrollTop=scroll;
   }
  }
 }
 function tick(){
  const label=host.querySelector('#season-clock');
  if(live&&label){label.textContent=remaining(live);label.classList.toggle('urgent',live.deadline-root.RemnantClock.now()<86400000);}
  if(expired()&&!failed){
   if(searchTimer){root.clearInterval(searchTimer);searchTimer=null;}
   host.querySelector('#ranked-match').disabled=true;refresh();
  }else if(++ticks%60===0&&!searchTimer)refresh();
 }
 function details(m){const p=m.opponent.profile,stats=P.characterStats(p);return `<div class="ranked-rival-details"><h3>${esc(p.name)} · ${esc(p.classId)} Lv${p.level}</h3><div class="ranked-detail-stats">${[...R.STAT_SCHEMA,...R.GEAR_STATS].map(([key,label])=>`<span>${label}<b>${P.formatStat(key,stats[key])}</b></span>`).join('')}</div><h3>Trang bị</h3><p class="ranked-gear-summary">${esc(equipmentSummary(p))}</p><div class="ranked-equipment">${P.equippedItems(p).map(i=>`<span tabindex="0" data-tooltip="${esc(i.name)}" data-tooltip-heading="${esc(i.name)}" data-tooltip-style="item" data-tooltip-html="${esc(E.gearHTML(i))}">${root.RemnantItemArt.gear(i)}<span><b style="color:${P.RARITIES.find(r=>r.id===i.rarity).color}">${esc(i.name)}</b><small>Lv.${i.requiredLevel} · ${i.rarity}${i.setId?' · Trấn phái':''}</small></span></span>`).join('')}</div></div>`;}
 function team(p,opponent=false,real=false){
  const companions=p&&CP.normalize(p),id=companions?.activeId,member=id&&companions.roster[id];
  const label=!opponent?'Đội của bạn':!p?'Đối thủ':real?'Người chơi · AI':'Đối thủ · BOT';
  const title=p?esc(p.name):searchTimer?'Đang tìm…':'Chờ đối thủ';
  const stats=p&&P.characterStats(p);
  const slots=p?p.loadout.map(key=>{
   const skill=key&&P.abilityFor(p,key);
   return skill?`<span tabindex="0" data-tooltip="${esc(skill.name)}" data-tooltip-html="${esc(R.skillBodyHTML(skill,stats))}" data-tooltip-heading="${esc(skill.name)}" aria-label="${esc(skill.name)}">${R.skillIconHTML(skill)}</span>`:'<span class="empty-skill">·</span>';
  }).join(''):'';
  return `<article class="arena-team${opponent?' rival':''}${!p?' awaiting':''}">
   <div class="arena-portraits">
    <div class="arena-face">${p?root.RemnantActors.combatPortrait(p):'<b>?</b>'}</div>
    ${member?`<div class="arena-partner">${CP.portrait(id)}</div>`:''}
   </div>
   <div class="arena-banner">${label}</div>
   <h3>${title}</h3><p>${p?esc(p.classId)+' · Lv.'+p.level:'AI điều khiển'}</p>
   <div class="arena-mate">${member?`${esc(CP.CATALOG[id].name)} · Lv.${member.level}<small>Trang bị ${Object.values(member.gearRanks).join(' / ')}</small>`:p?'Không mang Đồng Hành':''}</div>
   <div class="arena-kit">${slots}</div>
  </article>`;
 }
 function render(){
  const p=bridge.profile();if(!p)return;
  const s=normalize(p),placed=s.placements.length===PLACEMENTS,rank=rankAt(s.rating),m=s.current,locked=access(p);
  if(online()&&!clock){clock=root.setInterval(tick,1000);refresh();}
  const unavailable=online()&&!preview&&(!live||expired()||failed);
  const number=live?.number||1,stake=m?.stake??(placed?rank.stake:50);
  const status=locked||(unavailable?failed?'Chưa đồng bộ mùa giải. Hãy làm mới bảng xếp hạng.':'Đang đồng bộ mùa giải…':'')||
   (searchTimer?`Đang tìm đối thủ · 00:0${elapsed}`:m?m.status==='active'?'Đang giao đấu · Đã giữ tiền cọc':`Đã ghép trận · ${esc(m.opponent.rank)}`:online()&&!preview?'Ghép với đội hình gần hạng hoặc bot · AI điều khiển':'Đấu thử với bot · Không tính hạng máy chủ');
  const progress=placed?rank.progress:s.placements.length/PLACEMENTS*100;
  const caption=placed?rank.next?`Còn ${rank.next-s.rating} điểm tới ${rankAt(rank.next).label}`:'Đã đạt bậc Thách Đấu':s.placements.map(x=>({win:'Thắng',loss:'Thua',draw:'Hòa'}[x])).join(' · ')||'Hoàn tất 3 trận để xếp hạng';
  host.innerHTML=`<header class="arena-top">
   <button id="ranked-back" aria-label="Quay lại thám hiểm" ${m?.status==='active'?'disabled':''}>${icon('back')}</button>
   <div><h1>Đấu Trường Tebacia</h1><small>Mùa ${number}${number===1?' · Kỷ nguyên khởi đầu':''}${live?'<span class="arena-dates">'+dates(number)+'</span>':''}</small></div>
   <div class="shop-wallet" data-amount="${E.format(p.relz)}">${E.walletHTML(p.relz)}</div>
  </header>
  <div class="season-grid">
   <section class="arena-stage">
    <div class="arena-meta">
     ${placed?crest(rank,true):badge(number)}
     <div class="arena-rating"><strong>${placed?rank.label:'Phân hạng'} <em>${placed?E.format(s.rating)+' điểm':s.placements.length+' / '+PLACEMENTS}</em></strong>
      <div class="ranked-progress" role="progressbar" aria-label="Tiến độ hạng đấu" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(progress)}"><i style="width:${progress}%"></i></div><small>${caption}</small></div>
     <div class="season-clock"><small>${icon('clock')}${live?'Mùa giải còn lại':'Chế độ'}</small><b id="season-clock">${live?remaining(live):online()&&!preview?failed?'Mất kết nối':'Đang tải…':'Mô phỏng'}</b></div>
    </div>
    <div class="arena-versus ${searchTimer?'is-searching':''}">
     ${team(p)}<div class="arena-vs">${icon('duel')}<strong>VS</strong></div>${team(m?.opponent.profile,true,m?.opponent.real)}
    </div>
    <div class="arena-orders">
     <div role="status" aria-live="polite">${status}</div>
     <div class="arena-stakes"><span>Đặt cọc<b>${E.format(stake)} Relz</b></span>
      <button id="ranked-match" ${locked||searchTimer||unavailable?'disabled':''}>${icon('duel')}${searchTimer?'Đang tìm…':m?m.status==='active'?'Tiếp tục':'Sẵn sàng · Đặt cọc':'Ghép trận'}</button>
      <span>Thưởng thắng<b>${E.format(stake*2+Math.floor(stake*.2))} Relz</b></span>
     </div>
     ${m?.status==='matched'||searchTimer?`<div class="arena-choice"><button id="ranked-cancel">${searchTimer?'Hủy tìm':'Hủy ghép trận'}</button>${m?'<button id="ranked-inspect" aria-haspopup="dialog">Xem đối thủ</button>':''}</div>`:''}
    </div>
    <footer class="arena-links"><button id="arena-recent" aria-haspopup="dialog">${icon('history')}20 trận gần nhất</button><button id="season-history" aria-haspopup="dialog">${icon('crown')}Lịch sử mùa</button><button id="arena-rules" aria-haspopup="dialog">${icon('book')}Thể lệ & hạng đấu</button></footer>
   </section>
   ${leaderboard()}
  </div>`;
  host.querySelector('#season-refresh')?.addEventListener('click',refresh);
  host.querySelector('#arena-recent').onclick=e=>bubble(e.currentTarget,'20 trận gần nhất',recent(s.history));
  host.querySelector('#season-history').onclick=e=>bubble(e.currentTarget,'Lịch sử mùa giải',records());
  host.querySelector('#arena-rules').onclick=e=>bubble(e.currentTarget,'Thể lệ & hạng đấu',rules());
  host.querySelector('#ranked-inspect')?.addEventListener('click',e=>bubble(e.currentTarget,'Thông tin đối thủ',details(m)));
  host.querySelector('#ranked-back').onclick=()=>bridge.back?.();
  host.querySelector('#ranked-match').onclick=()=>{
   if(access(p)||unavailable||expired())return;
   if(m?.status==='active')return bridge.resume();
   if(m){const reason=readyReason(p)||bridge.blocked();if(reason)return bridge.notify(reason);if(ready(p)){bridge.save();bridge.start();}return;}
   if(bridge.blocked())return bridge.notify(bridge.blocked());
   elapsed=0;searchTimer=root.setInterval(()=>{
    elapsed++;
    if(elapsed<3){
     host.querySelector('.arena-orders [role=status]').textContent='Đang tìm đối thủ · 00:0'+elapsed;
     return;
    }
    root.clearInterval(searchTimer);searchTimer=null;
    if(!expired()&&!failed){
     if(match(p,Math.random,live?.rivals))root.RemnantSFX?.cue('matchPing');
     bridge.save();
    }
    render();
   },1000);render();
  };
  host.querySelector('#ranked-cancel')?.addEventListener('click',()=>{if(searchTimer)root.clearInterval(searchTimer);searchTimer=null;cancel(p);bridge.save();render();});
 }
 function close(){dismiss();generation++;refreshing=failed=preview=false;live=null;if(clock)root.clearInterval(clock);clock=null;if(searchTimer)root.clearInterval(searchTimer);searchTimer=null;}
 return {render,close};
}
root.RemnantRanked={calendar,remaining,syncSeason,top50,rivalFromSnapshot,USER_NAMES,MIN_LEVEL,SEASON,PLACEMENTS,ROUND_LIMIT,RANKS,normalize,access,rankAt,currentRank,crest,seedRating,match,readyReason,ready,cancel,settle,actors,classActor,equipOpponent,equipmentFocus,aiProfile,thinkTime,tacticalPoints,createTactics,CONSUMABLE_LIMIT,medicineProfile,consumableUses,consumableRemaining,spendConsumable,consumeFromBag,consumablePlan,supportPlan,createUI};
})(globalThis);
