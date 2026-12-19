// Only numerical leaves defined by the shipped kit can be overridden.
// Keep the original functions around for previews, resets and NPC level curves.
(function(root){
'use strict';
const R=root.RemnantRules,C=root.RemnantCompanions,W=root.RemnantWorld,N=root.RemnantNPCSkills;
const actors=new Map(),regions=new Map(),skills=new Map();
const names=Object.fromEntries([...R.STAT_SCHEMA,...R.GEAR_STATS].map(([key,text])=>[key,text]));
const stats=['health','energy','internalEnergy','strength','innerPower','armor','magicResist','accuracy','evasion','agility','speed','critChance','critDamage','damageReduction','omniVamp'];
const nativeStats=W.enemyStats,nativeKit=N.kit;
const copy=n=>Math.round(n*1e6)/1e6;
const numeric=new Set(('turns shieldTurns debuffTurns trapTurns zoneTurns buffTurns markShieldTurns stunTurns accuracy accuracyLoss agility amount anchorHealth anyDebuffBonus applicationChance armor armorPenetration base bonus brunoOpening brunoSiphon cap cd celestialStep chance cost crit critBonus critChance critDamage damage damageReduction darkArts darkShroud deathblade defense drain drainMin endurance energy eternalMana evasion evasionIgnore evasionLoss evasionPercent executePower executeThreshold extendChance extendDebuffChance extraCost factoryEnergySiphon factoryMissingHealth fatigueChance fireChance firstHitReduction flat fleurConcord fleurIsolation fleurReturn fleurTwin fullHitEnergy guaranteedStatusBelow heal healHealth healing healingBonus healingMin healingRatio health healthRatio houndCrit hpCost ignore ignoreArmor innerPower innerScale internalEnergy killHeal killPower lifeFlow madnessBonus magicPenetration magicResist manaGainRatio markShield markShieldHealth max min minHealthRatio mindInsight minimum missingRatio mutantPoisonBonus omniVamp other own ownedDebuffBonus penetration per perThreat power procChance psychicBloodlion psychicDisarm ratio received recovery reduction reflect reflectRatio refund refundRatio resistLoss retaliationHealth retaliationPower revive robinBleed robinEscape robinFinal robinPulse robinPursuit robinShadow samairaFinal sativaConduit sativaFinal sativaNeedle sativaRaise scale shield shieldFlat shieldHealth shieldInner shieldInnerPower shieldMana shieldPerHit shieldRatio singleTargetVampMin slow slowChance speed statusResistance stealBuffChance strength supportOutput targetHealth targetHealthDamage targetMissingDamage threshold trueDamageBelow trueOnHit waterMarkStun woundedRecovery woundedVamp wrathDisarm wrathDread zagRing zagStep zagStride').split(' '));
function fields(skill){
 const result={};
 function visit(obj,path){
  for(const [key,v] of Object.entries(obj)){
   if(['art','prereqs','icon','range','shape','movement'].includes(key))continue;
   if(v&&typeof v==='object')visit(v,path+key+'.');
   else if(Number.isFinite(v)&&numeric.has(key)){
    if(/turns$/i.test(key)&&v<=0)continue;
    if((key==='cost'||key==='cd')&&(skill.activation==='passive'||skill.id==='attack'||key==='cd'&&!v))continue;
    result[path+key]=copy(v);
   }
  }
 }
 visit(skill,'');return result;
}
function addActor(key,name,base,growth,min=1,max=R.MAX_LEVEL){
 const entry={key,name,min,max,base:{},growth:{},skills:[]};
 for(const k of stats)if(Number.isFinite(base[k])){
  entry.base[k]=base[k];if(max>min)entry.growth[k]=copy(growth[k]||0);
 }
 actors.set(key,entry);return entry;
}
function register(entry,node,ranks,raw){
 const key=entry.key+'/'+node.id,skill={key,id:node.id,name:node.name,level:node.level||1,ranks,raw,defaults:[]};
 entry.skills.push(skill);skills.set(key,skill);
 for(let r=1;r<=ranks;r++)skill.defaults[r]=fields(raw(r));
 return skill;
}
// The packaged revision is a complete set of overrides. Never layer it under
// another revision: missing keys in a later snapshot are deliberate resets.
// Keep native defaults intact for SQL validation and already-started fights.
const packaged=root.RemnantBalanceDefaults;
for(const row of Object.values(packaged.values))Object.freeze(row);
Object.freeze(packaged.values);
Object.freeze(packaged);
let current=packaged,latest=current,queued=false;

function applySkill(key,rank,obj,scale=1,changes=current.values[key+'/'+rank]){
 if(!changes)return obj;
 const original=skills.get(key)?.defaults[rank];if(!original)return obj;
 const out={...obj};
 for(const [field,value] of Object.entries(changes)){
  if(!Object.hasOwn(original,field)||!Number.isFinite(value))continue;
  const keys=field.split('.'),leaf=keys.pop();
  let dst=out;
  for(const k of keys){
   if(!dst[k]){dst=null;break;}
   dst=dst[k]=Array.isArray(dst[k])?dst[k].slice():{...dst[k]};
  }
  if(!dst)continue;
  // Preserve native per-level damage and pack/party multipliers.
  if(key.startsWith('m/')&&/^(physical|magic|secondary)\.(min|max)\./.test(field))
   dst[leaf]=Math.max(0,copy(dst[leaf]+(value-original[field])*scale));
  else dst[leaf]=value;
  // Per-skill overrides for fixed DoTs must survive effect resolution.
  if(field==='status.healthRatio'&&root.RemnantEffects.DEFINITIONS[dst.type]?.fixedDamage)dst.healthRatioOverride=value;
 }
 return out;
}
for(const [type,catalog] of [['h',R.CLASSES],['c',C.CATALOG]])for(const [id,def] of Object.entries(catalog)){
 const hero=type==='h',entry=addActor(type+'/'+id,hero?id:def.name,def.base,def.growth);
 const basic=r=>hero?R.basicAttack(id,true):C.basic(id,r,true);
 register(entry,basic(1),hero?1:5,basic);
 for(const node of hero?def.skills:C.nodesFor(id)){
  const getter=hero?'at':'get',original=node[getter];
  const s=register(entry,node,hero?5:7,r=>({...node,...original(r)}));
  node[getter]=r=>applySkill(s.key,r,original(r));
 }
}
// Group reused species by their canonical ID, including summons and dungeon pools.
const levels=new Map();
for(const [id,z] of Object.entries(W.ZONES)){
 if(id==='lake-tomb')continue;
 const include=(type,level)=>{
  if(!W.FOES[type])return;
  if(!regions.has(id))regions.set(id,{name:z.name,ids:new Set()});
  regions.get(id).ids.add('m/'+type);
  const bounds=levels.get(type)||[Infinity,0];
  levels.set(type,[Math.min(level,bounds[0]),Math.max(bounds[1],z.dungeon?R.MAX_LEVEL:level)]);
 };
 // A seeded dungeon visit is not an exhaustive list of its native monsters.
 if(z.dungeon?.balanceRoster){
  for(const type of z.dungeon.balanceRoster)include(type,z.minLevel);
  continue;
 }
 for(const e of z.encounters||[])for(const m of e.members||[])include(m.type,m.level);
 if(z.dungeon?.boss==='tattankhamun')for(const type of ['tombThief','tombMage','tombBrawler','tombDigger','tombMummy'])include(type,z.minLevel);
}
for(const [type,[min,max]] of levels){
 const base=nativeStats({type,level:min}),next=nativeStats({type,level:min+1});
 const growth=Object.fromEntries(stats.map(k=>[k,Math.max(0,(next[k]||0)-(base[k]||0))]));
 const variant=['towerLance','towerBow','towerRetainer','towerArbalist'].includes(type);
 const entry=addActor('m/'+type,variant?base.name+' · '+base.role:base.name,base,growth,min,max);
 if(type==='towerMirror'){
  // mirror() derives both offensive attributes from physical power and uses the player's kit.
  delete entry.base.innerPower;delete entry.growth.innerPower;
  continue;
 }
 for(const skill of nativeKit(base))register(entry,skill,1,()=>skill);
}
function adjustStats(key,level,out,values=current.values,healthFactor=1){
 const row=values[key];if(!row)return out;
 const entry=actors.get(key);if(!entry)return out;
 const monster=key.startsWith('m/'),n=level-entry.min;
 for(const k of Object.keys(entry.base)){
  const base=row['base.'+k],growth=row['growth.'+k];
  if(base==null&&growth==null)continue;
  const factor=monster&&k==='health'?healthFactor:1;
  const v=growth==null?out[k]+(base-entry.base[k])*factor:((base??entry.base[k])+growth*n)*factor;
  out[k]=R.round2(Math.max(['health','energy','speed'].includes(k)?1:0,v));
  if(k==='health'||k==='energy'||monster&&k==='internalEnergy')out[k]=Math.floor(out[k]);
 }
 if(monster){
  out.hp=out.health;out.move=out.speed;out.resist=out.magicResist;
  out.damage=out[out.damageType==='magic'?'innerPower':'strength'];
 }
 return out;
}
// Install after the regional and dungeon adapters so their custom kits and
// alternate models use the same catalog as ordinary encounters.
N.kit=actor=>{
 const kit=nativeKit(actor),type=actor.balanceType||actor.dungeonType||actor.foeType;
 if(!type)return kit;
 return kit.map(s=>applySkill('m/'+type+'/'+s.id,1,s,actor.damageScale||1));
};
W.enemyStats=(member,...args)=>{
 const out=nativeStats(member,...args);
 out.balanceType=member.type;
 const key='m/'+member.type,row=current.values[key];
 // Some maps reduce pack health differently from outgoing damage.
 const pack=args[1]>1&&row&&(row['base.health']!=null||row['growth.health']!=null);
 return adjustStats(key,out.level,out,current.values,pack?out.health/nativeStats(member).health:1);
};
function preview(entry,level,changes=current.values[entry.key]){
 const raw=entry.key.startsWith('m/')?nativeStats({type:entry.key.slice(2),level}):Object.fromEntries(Object.entries(entry.base).map(([k,v])=>[k,R.round2(v+entry.growth[k]*(level-1))]));
 adjustStats(entry.key,level,raw,{[entry.key]:changes});
 raw.health=Math.floor(raw.health);raw.energy=Math.floor(raw.energy);return raw;
}
// NPC fields are stored relative to the lowest level. Preview the same
// native level curve and patch as combat, even before publishing a draft.
function previewSkill(s,rank,stats,changes){
 const monster=s.key.startsWith('m/');
 const unit=monster?nativeKit(stats).find(n=>n.id===s.id):s.raw(rank);
 return applySkill(s.key,rank,{...unit,rank},monster?stats.damageScale||1:1,changes);
}
function bounds(key,path,base){
 if(/turns$/i.test(path))return [1,100,1];
 if(path==='westDrain.ratio'||path==='factoryEnergySiphon'||path.endsWith('.statusResistance'))return [0,1,0];
 if(path==='zagStep')return [0.000001,1,0];
 if(path==='cost')return [0,9999,1];
 if(path==='cd')return key.startsWith('m/')?[1,100,1]:[2,100,2];
 if(/chance$|^psychicDisarm$|^wrathDisarm$|^waterMarkStun$/i.test(path))return [0,100,0];
 if(path==='base.speed')return [1,30,0];
 if(path==='base.health'||path==='base.energy')return [1,1000000,0];
 if(path==='base.critChance'||path==='base.omniVamp')return [0,100,0];
 if(path==='base.damageReduction')return [0,95,0];
 if(path==='growth.speed')return [0,1,0];
 if(path.startsWith('growth.'))return [0,10000,0];
 if(key.split('/').length>2&&/\.(min|max)\.(strength|health|innerPower)$/.test(path))return [0,100,0];
 return [base<0?-10000:0,1000000,0];
}
function accept(data){
 if(!Number.isSafeInteger(data?.revision)||!data.values||data.revision<latest.revision)return;
 latest=data;queued=latest.revision!==current.revision;
}
function flush(){
 if(!queued)return false;
 current=latest;queued=false;return true;
}
function pin(data){
 current=data;queued=current.revision!==latest.revision;
}
root.RemnantBalance={packaged,actors,regions,skills,names,preview,previewSkill,adjustStats,applySkill,bounds,accept,flush,pin,
 get current(){return current;},get revision(){return current.revision;},get latest(){return latest;},get pending(){return queued;}};
})(globalThis);
