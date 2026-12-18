// node scripts/simulate-tower-balance.mjs [level=70] [players=1] [trials=6] [--no-companion] [--twins | --mirrors | --keeper] [--high-gear] [--quick] [--companion=bruno | --all-companions]
// Repeatable comparison, not a forecast of live player win rates. Straight-line movement
// ignores collisions. Focus bosses, no potions, stop after 30 rounds. Parties rotate
// through the class list starting with the named class. Each member brings Bruno by default.
import {model} from './model.mjs';
const {R,P,K,C,N,W,CP,Tower:F,Party}=model();
const classes=Object.keys(R.CLASSES),rng=s=>()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);
const cat=P.standardItems();
function build(cls,level,rarity,plus,seed=16){
 const p=P.normalizeProgress({version:10,inventoryVersion:1,classId:cls,name:cls,level,ranks:{},gearCounts:{}}),r=rng(seed),main=K.equipmentFocus(cls).main,other=K.equipmentFocus(cls).other;
 for(const [j,slot] of P.SLOTS.entries()){
  const base=cat.filter(i=>i.slot===slot.id&&i.classes.includes(cls)&&i.requiredLevel<=level&&i.rarity===rarity&&(!i.primary[other]||i.primary[main])).sort((a,b)=>b.requiredLevel-a.requiredLevel)[0];
  if(!base)throw Error(slot.id);
  const item=P.rollCraftedItem(p,base,r),enh=P.enhancedItem(item.id+'~enh-'+(j+1)+'-'+plus);p.gearCounts[enh.id]=1;p.equipment[slot.id]=enh.id;
 }
 for(const node of P.nodesFor(cls))if(node.level<=level)P.learn(p,node.id);
 for(let i=0;i<5;i++)for(const node of [...P.nodesFor(cls)].reverse())if(P.skillPoints(p))P.learn(p,node.id);
 return p;
}
const picks={
 Fighter:['iron-aegis','blood-pact','thunderbreak','bloodstorm'],
 Paladin:['shield','purelight','divine-sentence','heavenhammer'],
 Rogue:['evasion','enchant','heartbreak','poison-twin'],
 Ranger:['hawkeye','ragearrow','twin','sovereign'],
 Warlock:['armor','drain','soulreaper','bloodeclipse'],
 Wizard:['shield','fire','iceprison','thundernova']
};
const kits={
 anastasia:['lock','veil','nightmare','chaos'],
 bruno:['flank','disarm','feint','shatter'],
 carlia:['dissonance','courage','shelter','concerto'],
 cynthia:['echo','pincer','aegis','bloodslash'],
 fleurdelys:['tide','wind','reflux','inscribe'],
 robin:['twin','darkblade','bloodseal','dart'],
 samaira:['shot','rose','slash','burst'],
 sativa:['poison','curse','vines','needle'],
 wrathnar:['dance','guard','blessing','suppress'],
 zagreus:['shock','armor','rain','storm'],
 irisha:['line','warmth','blessing','burst']
};
const cache=new Map(),profiles=new Map();
function player(cls,level,rarity,plus,seed,owner){
 const key=[cls,level,rarity,plus,seed,owner].join();
 if(cache.has(key))return cache.get(key);
 const baseKey=[cls,level,rarity,plus,seed].join();
 if(!profiles.has(baseKey))profiles.set(baseKey,build(cls,level,rarity,plus,seed));
 const p=structuredClone(profiles.get(baseKey));
 p.loadout=picks[cls].map(id=>cls.toLowerCase()+'-'+id);
 if(owner){
  p.companionTokens=1;
  CP.unlock(p,owner);
  Object.assign(CP.normalize(p).roster[owner],{level,basicRank:CP.MAX_BASIC_RANK});
  CP.normalize(p).activeId=owner;
  const ids=kits[owner].map(id=>owner+'-'+id);
  const passives=CP.nodesFor(owner).filter(n=>n.activation==='passive').map(n=>n.id);
  for(let i=0;i<5;i++)for(const id of [...ids,...passives])CP.learn(p,id);
  ids.forEach((id,i)=>{if(!CP.assign(p,id,i))throw Error(id);});
 }
 cache.set(key,p);
 return p;
}
function monster(member,j,size,n){
 const st=W.enemyStats(member,j,size);
 if(n>1)Party.scaleStats(st,n,st.rank==='boss');
 const u=C.makeActor(st,{...st,team:'enemy'});
 u.kit=N.kit(u);
 u.basic=u.kit[0];
 return u;
}
const distance=(u,t)=>Math.hypot(u.x-t.x,u.y-t.y);
function fight(seed,n,level,players,roll){
 const e=F.pack(W.ZONES[F.id].encounters[3],seed,level,n);
 const heroes=players.flatMap((p,seat)=>K.actors(p,'hero').map((a,j)=>Object.assign(a,{id:'h'+seat+'-'+j,seat})));
 const enemies=e.members.map((m,j)=>monster(m,j,e.members.length,n));
 const tower=F.start(e,heroes,enemies,players),all=[...heroes,...enemies];
 const ctx={random:rng(roll),actors:()=>all.filter(u=>!u.trappedUntil),tower};
 const order=R.rollInitiative(all,ctx.random);
 C.beginBattle(all,order,ctx);
 for(let turn=1;turn<=30;turn++){
  if(turn>1)F.advance(tower,turn,ctx);
  for(const u of order){
   if(!u.hp||u.trappedUntil)continue;
   C.startTurn(u,ctx);
   const foes=()=>ctx.actors().filter(t=>t.team!==u.team&&t.hp>0);
   const plan=F.planSpecial(tower,u,foes(),ctx);
   if(plan){N.spend(u,plan.skill,ctx);F.special(tower,u,plan.target,plan.skill,ctx);}
   if(u.action&&u.hp&&foes().length){
    const targets=foes();
    const nearest=targets.sort((a,b)=>distance(u,a)-distance(u,b));
    const target=u.team==='hero'?(nearest.find(a=>a.rank==='boss')||nearest[0]):nearest[0];
    const gap=distance(u,target),d=Math.min(u.move,Math.max(0,gap-(u.basic.range||1.5)+.01));
    if(d>0){u.x+=(target.x-u.x)*d/gap;u.y+=(target.y-u.y)*d/gap;u.move-=d;}
    const visible=(a,b)=>a.team!=='hero'||b.rank==='boss'||a.team===b.team;
    const attack=N.attackPlan(u,targets,ctx,{lookAhead:false,visible});
    const support=u.bonus&&N.supportPlan(u,ctx.actors(),targets,attack,()=>true,()=>null,()=>null,ctx);
    if(support){
     N.spend(u,support.skill,ctx);
     C.resolveCast(u,support.skill,[],{...ctx,castPoint:support.point||u},support.target||u);
    }
    if(attack&&N.usable(u,attack.skill)){
     N.spend(u,attack.skill,ctx);
     C.resolveCast(u,attack.skill,attack.targets,{...ctx,castPoint:attack.point});
    }
   }
   C.endTurn(u,ctx);
   const result=F.outcome(tower,heroes.some(h=>h.hp>0),ctx);
   if(result!=='wait')return {win:+(result==='win'),turn};
  }
 }
 return {win:0,turn:30};
}
const [level=70,n=1,trials=6]=process.argv.slice(2).filter(v=>!v.startsWith('--')).map(Number);
if(![level,n,trials].every(Number.isInteger)||level<70||level>R.MAX_LEVEL||n<1||n>5||trials<1)throw Error('Expected level, team size (1–5) and trials per class');
console.log('Lv.'+level,n+' player(s)',trials+' rolls per class',classes.join('/'));
const owners=process.argv.includes('--all-companions')?Object.keys(kits):[process.argv.includes('--no-companion')?null:process.argv.find(v=>v.startsWith('--companion='))?.slice(12)||'bruno'];
const finals=['--twins','--mirrors','--keeper'].flatMap((flag,i)=>process.argv.includes(flag)?[3+i]:[]);
const gear=process.argv.includes('--high-gear')?[['Epic',5],['Epic',10],['Epic',12],['Legendary',8],['Legendary',10]]:[['Epic',5],['Epic',7],['Legendary',5],['Legendary',7]];
for(const owner of owners)for(const [rarity,plus] of gear){
 if(process.argv.includes('--quick')&&plus!==(process.argv.includes('--high-gear')?(rarity==='Epic'?10:8):(rarity==='Epic'?5:7)))continue;
 for(const seed of finals.length?finals:[3,4,5]){
  const values=classes.map((_,index)=>{
   let wins=0,rounds=0;
   for(let k=0;k<trials;k++){
    const players=Array.from({length:n},(_,j)=>player(classes[(index+j)%classes.length],level,rarity,plus,16+317*k+91*j,owner));
    const {win,turn}=fight(seed,n,level,players,5323*(index+1)+77641*k);
    wins+=win;
    rounds+=turn;
   }
   return {wins,rounds};
  });
  const count=trials*classes.length;
  const name=W.FOES[F.bosses[seed%3]].name+(seed===3?' & Ngân Giác':'');
  console.log(owner||'solo',rarity+' +'+plus,name,values.map(v=>v.wins).join('/'),values.reduce((s,v)=>s+v.wins,0)+'/'+count,'mean rounds',(values.reduce((s,v)=>s+v.rounds,0)/count).toFixed(1));
 }
}
