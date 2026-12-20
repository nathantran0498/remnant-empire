// One seeded instance. A cleared stage and the floor currently visited are distinct.
(function(root){
'use strict';
const W=root.RemnantWorld,R=root.RemnantRules,C=root.RemnantCombat,A=root.RemnantArenas;
const token='tower-token',arenaId='tower-court',bosses=['goldHorn','towerMirror','towerKeeper'];
const pool=[...new Set(Object.values(W.ZONES).filter(z=>!z.dungeon).flatMap(z=>z.encounters.flatMap(e=>e.members))
 .filter(m=>m.level<=76&&!W.isMapBoss(m.type)).map(m=>m.type))].sort();
const names=['Tầng 1','Tầng 2','Tầng 3','Tầng 4'];
const hints=['Hạ toàn bộ quái vật trong điện.','Bảo vệ linh thạch bên trái trong 10 lượt. Quái đến mỗi lượt lẻ.','Phá cổng, tránh mưa tên rồi đánh vỡ linh thạch.','Hạ thủ lĩnh để nhận 7–10 Lôi Tháp Lệnh Bài.'];
const volta=W.ZONES['south-outskirts'].npcs.find(n=>n.id==='volta');
volta.quote='Lôi Tháp đã mở. Bốn tầng, bốn phép thử. Từ Lv.70, ngươi có thể vào một mình hoặc cùng tổ đội.';
W.MATERIALS[token]={name:'Lôi Tháp Lệnh Bài',icon:'ϟ',color:'#83ddff',rarity:'Epic',description:'Nhận khi chinh phục Lôi Đài Tháp. Dùng để đổi trang bị trấn phái nhóm Lv70 tại Sứ Giả Trấn Phái.'};
A.LAYOUTS[arenaId]={id:arenaId,name:'Lôi Đài Tháp',theme:'tower',obstacles:[],seed:704};
// Match one keeper after the world pack multipliers (two horns vs keeper + guards).
// Split both the Lv70 budget and each level gain. Defences are per target.
const bossBudget={health:2700,strength:345,growth:36,powerGrowth:3.6};
const keeper={...bossBudget,armor:276,magicResist:119,accuracy:108,evasion:22};
function horn(share){
 const ratio=share*.78/.88;
 const split=Object.fromEntries(Object.entries(bossBudget).map(([key,value])=>[key,R.round2(value*ratio)]));
 return {...split,armor:285,magicResist:226,accuracy:166,evasion:25};
}
const rows=[
 ['towerLance','Thủ Vệ Linh Thạch','Thương vàng',{health:1850,strength:336},1.5],
 ['towerBow','Thủ Vệ Linh Thạch','Nỏ vàng',{health:1450,strength:310},5],
 ['towerKeeper','Thủ Tháp Nhân','Búa sấm',keeper,1.6],
 ['goldHorn','Kim Giác','Tử Kim Hồ Lô · Thất Tinh Bảo Kiếm',horn(.56),1.6],
 ['silverHorn','Ngân Giác','Hoàng Kim Thừng · Hồi máu',horn(.44),4.5],
 ['towerMirror','Bản Ngã','Phản chiếu người tham chiến',{health:2590,strength:392,growth:37,powerGrowth:5.7,evasion:29,accuracy:112,energy:45,regen:11},1.5],
 ['towerRetainer','Thủ Tháp Tuỳ Tùng','Thương vàng',{health:1600,strength:294,healthWeight:.45,powerWeight:.31},1.5],
 ['towerArbalist','Thủ Tháp Tuỳ Tùng','Nỏ vàng',{health:1350,strength:280,healthWeight:.45,powerWeight:.27},5],
];
for(const [id,name,role,stats,range] of rows){
 const boss=bosses.includes(id)||id==='silverHorn';
 W.FOES[id]={...W.FOES.thunderGuard,name,role,range,kind:id,species:id,icon:boss?'♛':'ϟ',type:'physical',
  rank:boss?'boss':undefined,minLevel:70,maxLevel:R.MAX_LEVEL,anchorLevel:70,growth:55,...stats};
}
function random(seed){
 let v=(seed^0x5bc9af)>>>0;
 return ()=>{v=(Math.imul(1664525,v)+1013904223)>>>0;return v/4294967296;};
}
function draw(seed,count){
 const rnd=random(seed),bag=pool.slice(),out=[];
 while(out.length<count)out.push(bag.splice(Math.floor(rnd()*bag.length),1)[0]);
 return out;
}
function group(seed,index,n){
 const tier=n===5?2:n>=3?1:0;
 if(index===0)return draw(seed,3+tier);
 if(index===1)return draw(seed^771,5*(2+tier));
 const guards=['towerLance','towerBow','towerLance','towerLance','towerBow'].slice(0,[2,3,5][tier]);
 if(index===2)return guards;
 const boss=bosses[seed%3];
 if(boss==='goldHorn')return [boss,'silverHorn'];
 if(boss==='towerMirror')return Array(n).fill(boss);
 return [boss,...guards.map(t=>t==='towerBow'?'towerArbalist':'towerRetainer')];
}
const tower=W.registerDungeon({
 slug:'thunder-tower',minLevel:70,entryNpc:'volta',insideNpc:'volta-tower',shop:'isaac',xp:2,relz:1.3,
 // The first two floors borrow exploration foes. The final floor only rolls one lineup.
 balanceRoster:rows.map(([id])=>id),
 generateFoes:(seed,i)=>group(seed,i,1).slice(0,i===1?2:7),
 zone:{tower:true,name:'Lôi Đài Tháp',width:24,height:16,backdropKey:'tower',color:'#669bcc',spawn:{x:12,y:11.7},
  npcs:[{...volta,id:'volta-tower',species:'volta',x:8.6,y:10}],
  chests:names.map((_,i)=>({id:'tower-chest-'+i,name:'Rương Lôi Đài · Tầng '+(i+1),x:14.7,y:6.5,stage:i+1,grade:i<2?'silver':'gold'}))},
 exit:{id:'tower-return',name:'Về Nam Thành Giao',x:12,y:3.8,destination:'south-outskirts',arrivalNpcId:'volta',color:'#89edff'},
 stages:names.map((name,i)=>({name,x:12,y:7.5,foes:group(0,i,1).slice(0,3),arenaId,expand:false,tower:true})),
 passable:(z,p)=>inside(p,24,16),
 decorate(z,state,stage){
  const floor=Math.max(0,Math.min(state.towerFloor||0,stage,3)),seed=state.seeds[z.id]||0;
  const portals=stage<=floor?[]:floor===3?[z.dungeon.exit]:[{...z.dungeon.exit,id:'tower-up',destination:z.id,up:true,name:'Lên tầng '+(floor+2)}];
  const encounters=z.encounters.map(e=>pack(e,seed,state.tombLevel||70,1));
  return {...z,floor,portals,seed,encounters,name:z.name+' · '+names[floor],subtitle:hints[floor],
   npcs:[{...z.npcs[0],quote:stage>floor?'Đừng quên rương của ngươi trước khi qua cổng.':hints[floor]}]};
 },
 battleLoot(level,boss,e,rnd=Math.random){return e.tombStage===3?[{id:token,kind:'material',amount:R.rollInt(7,10,rnd)}]:[];},
 chestLoot(level,grade,rnd){
  const loot=root.RemnantEconomy.tombChestLoot(level,grade,rnd);
  loot.drops=loot.drops.filter(item=>item.id!==W.TOMB_TOKEN);
  return loot;
 }
});
function objective(index,leader,wave){
 if(index===1)return 'Bảo vệ linh thạch trong 10 lượt. Có 5 đợt, mỗi đợt '+wave+' quái. Linh thạch vỡ, cả đội phải vào lại từ đầu.';
 if(index===2)return 'Phá cổng rồi phá linh thạch. Tránh 5 vòng đỏ trước khi mưa tên trút xuống ở lượt sau.';
 if(index===3){
  if(leader==='goldHorn')return 'Hồ Lô gây sát thương và có thể giam một người trong 2 lượt. Hạ Kim Giác để giải cứu ngay. Cẩn thận bị Choáng khi đang bị trói. Hạ cả hai trong vòng 6 lượt tính từ lúc một người gục, nếu không người đó sẽ hồi sinh với 50% Máu.';
  if(leader==='towerMirror')return 'Bản Ngã sao chép kỹ năng, có chỉ số riêng theo class và cấp phụ bản, không sao chép trang bị. Giảm 25% sát thương gây ra. Khi một bản sao vỡ, các bản sao khác mất 5% Máu tối đa.';
  return 'Hạ Thủ Tháp Nhân để vượt tháp. Mỗi tuỳ tùng còn sống giúp chủ tướng giảm 8% sát thương Vật lý và Phép. Tránh đòn búa trong bán kính 3 m.';
 }
 return hints[0];
}
function pack(base,seed,level,n){
 const i=base.tombStage,all=group(seed,i,n),wave=i===1?all.length/5:all.length;
 return {...base,hazard:objective(i,all[0],wave),name:i===3?(all[0]==='goldHorn'?'Kim Giác & Ngân Giác':W.FOES[all[0]].name):names[i],
  members:all.slice(0,wave).map(type=>({type,level})),all,wave,seed,
  reward:2*all.length*R.xpForMonster(level)};
}
function inside(p,w=32,h=24){return ((p.x/w-.5)/.435)**2+((p.y/h-.49)/.346)**2<=1;}
function coins(e){return Math.round(1.3*(2+3*e.members[0].level)*e.all.length);}
root.RemnantTower={id:tower.id,token,pool,group,pack,coins,bosses,names,hints,inside};
})(globalThis);

// Battle state belongs to the encounter, never to a save. All rolls use the battle stream.
(function(root){
'use strict';
const T=root.RemnantTower,C=root.RemnantCombat,R=root.RemnantRules;
const twins=u=>['goldHorn','silverHorn'].includes(u.foeType);
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const row=i=>[0,-2.45,2.45,-4.9,4.9,0][i];
function fixture(type,level,team,x,n){
 const gate=type==='towerGate',hp=Math.round((gate?47:team==='hero'?44:52)*level*(1+.36*(n-1)));
 const u=C.makeActor(root.RemnantWorld.enemyStats({type:'thunderGuard',level},0,1),{id:type,team,x,y:12,foeType:type});
 return Object.assign(u,{id:type,team,noSupport:true,name:gate?'Cổng Thành':'Linh Thạch',rank:'boss',structure:true,noTurn:true,archetype:type,species:type,
  x,y:12,foeType:type,hp,maxhp:hp,armor:0,magicResist:0,evasion:0,move:0,baseMove:0,kit:[]});
}
function marks(rand){
 const cells=[];
 for(let y=6;y<=18;y+=3)for(let x=5;x<=20;x+=3)if(T.inside({x,y}))cells.push({x,y});
 return Array.from({length:5},()=>cells.splice(Math.floor(rand()*cells.length),1)[0]);
}
// Each seat already adds an enemy. Use one full-strength monster per seat, without
// pack discounts or a second party multiplier. Hybrid basics use both attributes.
const mirrorRoles={
 Fighter:{health:1.08,strength:1,armor:1.08,magicResist:.92,speed:1.24},
 Paladin:{health:1.12,strength:.73,innerPower:.21,armor:1.15,magicResist:1.12,agility:.8,speed:1.15},
 Rogue:{health:.88,strength:1.01,armor:.78,magicResist:.8,evasion:1.9,agility:1.32,speed:1.4,critChance:2.2},
 Ranger:{health:1,strength:1.05,armor:.88,magicResist:.9,accuracy:1.3,evasion:1.45,agility:1.13,speed:1.25},
 Warlock:{health:1,strength:.18,innerPower:.88,armor:.8,magicResist:1.16,evasion:1.32,energy:1.1,internalEnergy:1.15},
 Wizard:{health:.93,innerPower:1.1,armor:.74,magicResist:1.19,accuracy:1.1,energy:1.18,internalEnergy:1.25}
};
function mirror(build,j,level){
 const role=mirrorRoles[build.classId],stats=root.RemnantWorld.enemyStats({type:'towerMirror',level},j,1);
 // Keep the class portrait and rig. The tower monster sprite is a placeholder.
 for(const key of ['foeType','species','archetype','balanceType','x','y'])delete stats[key];
 const power=stats.damage;
 stats.strength=stats.innerPower=1;
 for(const [key,factor] of Object.entries(role)){
  const value=key==='strength'||key==='innerPower'?power:stats[key];
  stats[key]=R.round2(value*factor);
 }
 stats.health=Math.floor(stats.health);
 stats.energy=Math.floor(stats.energy);
 stats.internalEnergy=Math.floor(stats.internalEnergy);
 stats.range=R.CLASSES[build.classId].range;
 stats.damageType=R.basicAttack(build.classId).damageType;
 stats.damage=Math.max(stats.strength,stats.innerPower);
 stats.passiveFlags=root.RemnantProgression.passiveFlags(build);
 stats.healingBonus=stats.passiveFlags.healingBonus||0;
 const copy=root.RemnantRanked.classActor(build,'enemy',R.aliases(stats));
 return Object.assign(copy,{id:'mirror-'+j,name:'Bản Ngã · '+build.name,dungeonType:'towerMirror',mirror:true});
}
function start(e,heroes,enemies,builds){
 const i=e.tombStage,n=builds.length,level=e.members[0].level;
 for(const a of enemies)if(twins(a))a.towerTwin=true;
 const t={i,n,e,level,heroes,enemies,round:1,charge:0,marks:[],held:[],wave:1};
 heroes.forEach((u,j)=>{u.x=(i===1?11:9)-(u.companionId?2:0);u.y=12+row(u.seat??0);});
 if(e.all[0]==='towerMirror'){
  enemies.splice(0,enemies.length,...builds.map((build,j)=>mirror(build,j,level)));
 }
 enemies.forEach((u,j)=>Object.assign(u,{x:u.mirror?[20,23,23,20,20][j]:(i===2?16.4:22)+(j===5?3.4:j%2?1.6:0),y:12+row(j)}));
 if(i===1)t.stone=fixture('towerStone',level,'hero',5.4,n);
 if(i===2){
  t.gate=fixture('towerGate',level,'enemy',21,n);
  t.stone=fixture('towerStone',level,'enemy',26,n);
  t.marks=marks(randomForMarks(t));
 }
 return t;
}
function randomForMarks(t){
 let s=(t.e.seed^Math.imul(t.round,9277))>>>0;
 return ()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);
}
function objects(t){return t?.stone?[t.gate?.hp>0?t.gate:t.stone]:[];}
function open(t,p){return T.inside(p)&&(!t?.gate?.hp||p.x<20.6);}
function emptySpot(t,preferred,actors){
 for(let ring=0;ring<38;ring++)for(let j=0;j<Math.max(1,ring*5);j++){
  const a=2*Math.PI*j/(ring*5||1);
  const p={x:preferred.x+Math.cos(a)*ring*.65,y:preferred.y+Math.sin(a)*ring*.65};
  if(open(t,p)&&actors.every(u=>u.hp<=0||dist(u,p)>1.32))return p;
 }
 throw Error('Lôi Đài Tháp: hết chỗ đứng');
}
function releaseGourd(t,ctx,defeated=false){
 if(!t.held.length)return;
 for(const u of t.held){
  if(!defeated&&t.round<u.trappedUntil)continue;
  const all=typeof ctx.actors==='function'?ctx.actors():ctx.actors;
  const at=emptySpot(t,u,all.filter(a=>a!==u));
  delete u.trappedUntil;Object.assign(u,at);
  ctx.log?.((defeated?'Kim Giác đã gục. ':'')+u.name+' thoát khỏi Tử Kim Hồ Lô.');
  ctx.emit?.('towerFreed',{target:u});
 }
 t.held=t.held.filter(u=>u.trappedUntil);
}
function deaths(t,ctx){
 for(const u of t.enemies){
  if(twins(u)&&u.hp<=0&&!u.returns){
   if(u.foeType==='goldHorn')releaseGourd(t,ctx,true);
   u.returns=t.round+6;
  }
  if(u.mirror&&u.hp<=0&&!u.shattered){
   u.shattered=true;
   for(const other of t.enemies)if(other.mirror&&other.hp>0)
    C.damage(other,Math.max(1,Math.floor(other.maxhp*.05)),{type:'true',source:u,exact:true},ctx);
   deaths(t,ctx);
  }
 }
}
// Defence and siege can end with enemies still alive. Only actual kills
// count for the bestiary, quests and hunter titles, unlike the floor payout.
function defeated(e,actors){
 if(!e?.tower||e.tombStage===0)return e;
 const members=actors.filter(u=>u.hp<=0&&!u.summonerId&&!u.sativaReanimated)
  .map(u=>({type:u.dungeonType||u.foeType,level:u.level})).filter(m=>e.all.includes(m.type));
 // A reconnect can prove a boss victory, but not optional guard kills.
 if(!actors.length&&e.tombStage===3)return {...e,members:e.members.filter(m=>root.RemnantWorld.FOES[m.type].rank==='boss')};
 return {...e,members};
}
function outcome(t,alive,ctx){
 deaths(t,ctx);
 if(!alive)return 'loss';
 if(t.i===1)return t.stone.hp<=0?'loss':t.charge>=100?'win':'wait';
 if(t.i===2)return t.stone.hp<=0?'win':'wait';
 if(t.i===3)return t.enemies.some(a=>a.hp>0&&a.rank==='boss')?'wait':'win';
 return null;
}
function advance(t,round,ctx,spawn){
 t.round=round;
 const log=ctx.log||(()=>{});
 releaseGourd(t,ctx);
 const survivor=t.enemies.find(a=>twins(a)&&a.hp>0);
 if(survivor)for(const u of t.enemies)if(u.hp<=0&&u.returns&&u.returns<=round){
  delete u.returns;u.statuses={};u.buffs={};u.shield=0;
  Object.assign(u,emptySpot(t,u,ctx.actors()));u.hp=Math.ceil(u.maxhp/2);
  ctx.emit?.('towerRevived',{source:survivor,target:u});
  log(u.name+' hồi sinh với 50% Máu.');
 }
 if(t.i===1){
  t.charge=Math.min(100,(round-1)*10);
  if(round%2===1&&round<=9){
   const first=t.wave*t.e.wave;t.wave++;
   for(let j=0;j<t.e.wave;j++){
    const index=first+j,u=spawn({type:t.e.all[index],level:t.level},j,t.e.wave);
    // Alternate lanes so a new wave remains legible even if the last one is still at spawn.
    const lane=[0,0,18.6,26.2,15.3,20.9][t.wave];
    const point={x:lane,y:12+(j-(t.e.wave-1)/2)*2.5};
    Object.assign(u,emptySpot(t,point,ctx.actors()),{id:'wave-'+index});
    R.rollInitiative([u],ctx.random);t.enemies.push(u);
   }
   log('Đợt '+t.wave+' · '+t.e.wave+' quái tiến vào điện.');
  }
 }
 if(t.gate?.hp>0){
  t.volley=t.marks;t.marks=marks(randomForMarks(t));
  for(const u of ctx.actors())if(u.team==='hero'&&u.hp>0&&t.volley.some(m=>dist(u,m)<=1.55)){
   const d={physical:5*t.level};
   C.damage(u,R.finalDamageRange({min:d,max:d},t.gate,u).min,{source:t.gate,type:'physical'},ctx);
  }
  log('Cổng Thành trút mưa tên xuống 5 vùng đã đánh dấu.');
 }
}
function guards(u,actors){
 return actors.filter(a=>a.team===u.team&&a.hp>0&&(a.foeType==='towerRetainer'||a.foeType==='towerArbalist'));
}
function protection(u,ctx){
 const all=typeof ctx?.actors==='function'?ctx.actors():ctx?.actors||[];
 return 1-.08*Math.min(5,guards(u,all).length);
}
function planSpecial(t,u,targets,ctx){
 if(!twins(u)||!targets.length)return;
 const skill=u.kit.find(s=>s.towerSpecial);
 if(!skill||!root.RemnantNPCSkills.usable(u,skill))return;
 if(u.foeType==='goldHorn'&&t.round%4===1&&!t.held.length){
  const pool=targets.filter(a=>a.hp>0&&!a.trappedUntil&&dist(u,a)<=skill.range);
  if(pool.length)return {skill,target:pool[Math.floor(ctx.random()*pool.length)]};
 }
 if(u.foeType==='silverHorn'&&t.round%3===0){
  const target=t.enemies.filter(a=>twins(a)&&a.hp>0&&a.hp<a.maxhp&&dist(u,a)<=skill.range).sort((a,b)=>a.hp/a.maxhp-b.hp/b.maxhp)[0];
  if(target)return {skill,target};
 }
}
function special(t,u,v,skill,ctx){
 if(skill.gourd)return C.resolveCast(u,skill,[v],{...ctx,tower:t,castPoint:v});
 if(skill.id==='npc-silverHorn-moon'){
  const gained=C.heal(v,Math.floor(v.maxhp*.15),ctx,{source:u,healer:u});
  if(gained)ctx.log?.('Ngân Giác hồi máu cho '+v.name+'.');
  return {hits:gained>0?1:0};
 }
}
function hit(source,target,skill,ctx,damage){
 if(!twins(source)||!source.towerTwin)return;
 if(target.hp>0&&target.statuses.root)C.applyEffect(source,target,{type:'stun',turns:1,chance:35},ctx);
 if(source.hp<=0)return;
 if(skill.gourd&&target.hp>0&&ctx.tower&&!ctx.tower.held.length){
  const control={polarity:'negative'},martial=root.RemnantMartial;
  const chance=skill.gourd.chance*(martial?.resistance(target,control)??1);
  if(!target.buffs.controlImmunity&&!target.structure&&martial?.permitted(target,control)!==false&&R.statusSucceeds({chance},ctx.random)){
   target.trappedUntil=ctx.tower.round+2;
   ctx.tower.held.push(target);
   ctx.log?.('Tử Kim Hồ Lô hút '+target.name+' đến lượt '+target.trappedUntil+'.');
  }else ctx.log?.(target.name+' trúng Tử Kim Hồ Lô nhưng không bị giam.');
 }
 if(skill.bladeVamp&&R.statusSucceeds(skill.bladeVamp,ctx.random)){
  source.vampUntil=source.turnCount+2;
  ctx.log?.('Thất Tinh Bảo Kiếm kích hoạt hút máu trong 2 lượt.');
 }
 if(source.vampUntil>source.turnCount&&damage>0)C.heal(source,Math.floor(damage*.25),ctx,{healer:source});
}
Object.assign(T,{twins,mirror,defeated,start,advance,outcome,objects,open,hit,special,releaseGourd,planSpecial,protection,guards});
})(globalThis);

// Render in unprojected metres. The combat canvas applies the same perspective to ranges and actors.
(function(root){
const T=root.RemnantTower;
function ring(g,x,y,r,color,width){
 g.beginPath();g.arc(x,y,r,0,2*Math.PI);g.strokeStyle=color;g.lineWidth=width;g.stroke();
}
function crystal(g,u,S,time,locked,behind=false){
 const img=root.RemnantTextures.get('actor-texture-tower');
 if(!img?.naturalWidth)return;
 g.save();g.globalAlpha*=behind?.32:locked?.55:1;
 g.shadowColor='#2ceaff';g.shadowBlur=10+4*Math.sin(time*.004);
 g.drawImage(img,1050,512,460,497,(u.x-1.05)*S,(u.y-2.36)*S,2.1*S,2.4*S);g.restore();
}
T.structure=function(g,u,t,time,S,behind=false){
 const gate=u===t.gate,x=u.x*S,y=u.y*S;
 g.save();
 if(!gate)crystal(g,u,S,time,false,behind);
 const bar=y-S*(gate?2.2:2.64),w=100;
 g.fillStyle='#0a1421';g.fillRect(x-w/2-2,bar-2,w+4,12);
 root.RemnantUI.drawHealthBar(g,u,x-w/2,bar,w,7);
 g.font='bold 14px "Be Vietnam Pro",sans-serif';g.textAlign='center';g.shadowColor='#030914';g.shadowBlur=5;g.fillStyle='#fff4d3';
 g.fillText(u.name+' · '+Math.ceil(u.hp),x,bar-7);
 if(t.i===1){
  g.fillStyle='#091525';g.fillRect(x-50,bar+11,100,6);g.fillStyle='#72f5ff';g.fillRect(x-50,bar+11,t.charge,6);
  g.fillText(t.charge+'%  ·  '+t.wave+'/5 đợt',x,bar+33);
 }
 g.restore();
};
T.field=function(g,t,time,S){
 g.save();g.scale(S,S);
 if(t.i===3)root.RemnantTowerFX.indicator(g,t,root.RemnantActors.reduced()?0:time);
 for(const u of t.enemies)if(u.mirror)root.RemnantMirrorFX.aura(g,u,time);
 if(t.gate?.hp>0){
  const x=t.gate.x;
  const wall=root.RemnantWorldArt.image('tower-gate');
  if(wall)g.drawImage(wall,x-1.65,4.1,4.8,15.35);
  else {g.fillStyle='#ac8955';g.fillRect(x-.38,4.1,.76,15.35);}
  crystal(g,t.stone,1,time,true);
  for(const p of t.marks){
   g.fillStyle='rgba(235,65,28,'+(.22+Math.sin(time/140)*.08)+')';ring(g,p.x,p.y,1.55,'#ffac61',.052);g.fill();
   ring(g,p.x,p.y,1.35,'#ff643a',.035);
   g.beginPath();g.moveTo(p.x-.27,p.y);g.lineTo(p.x+.27,p.y);g.moveTo(p.x,p.y-.27);g.lineTo(p.x,p.y+.27);g.stroke();
  }
  const a=Math.min(1,(time-t.volleyTime)/390);
  if(a<1)for(const p of t.volley)for(let j=0;j<7;j++){
   const px=p.x+Math.cos(j*2.4)*j*.18,py=p.y+Math.sin(j*2.4)*j*.18;
   const x1=x+(px-x)*a,y1=12+(py-12)*a-5*Math.sin(Math.PI*a);
   g.strokeStyle='#ffcf81';g.lineWidth=.055;g.beginPath();g.moveTo(x1,y1);g.lineTo(x1+.7,y1-.52);g.stroke();
  }
 }
 if(t.i===1&&t.stone.hp>0){
  const u=t.stone;ring(g,u.x,u.y,1.2,'#1ea1cd',.07);
  g.beginPath();g.arc(u.x,u.y,1.2,-Math.PI/2,(t.charge/50-.5)*Math.PI);g.strokeStyle='#b5ffff';g.lineWidth=.14;g.stroke();
 }
 for(const u of t.enemies)if(u.returns){
  ring(g,u.x,u.y,.87,'#ffd389',.06);g.textAlign='center';g.font='bold .48px "Be Vietnam Pro",sans-serif';g.fillStyle='#ffdf98';
  g.fillText('Hồi sinh · '+(u.returns-t.round),u.x,u.y-1.25);
 }
 for(const u of t.held){
  ring(g,u.x,u.y,.6,'#db97ff',.07);g.font='bold .45px "Be Vietnam Pro",sans-serif';g.fillStyle='#f7cfff';g.textAlign='center';g.fillText('Hồ Lô · '+(u.trappedUntil-t.round),u.x,u.y-.8);
 }
 g.restore();
};
})(globalThis);
