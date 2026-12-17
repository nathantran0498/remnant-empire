// Coast encounter state belongs to individual actors, never to the zone or the UI.
(function(root){
'use strict';
const C=root.RemnantCombat,R=root.RemnantRules;
const actors=ctx=>typeof ctx.actors==='function'?ctx.actors():ctx.actors||[];
const enemies=(a,ctx)=>actors(ctx).filter(t=>t.team!==a.team&&t.hp>0);
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const layer='shield:tide';
const guard=a=>a.buffs?.[layer];
const points=(a,ctx)=>enemies(a,ctx).filter(t=>distance(a,t)<=2.5&&ctx.lineClear?.(a,t)!==false);
const cue=(ctx,source,move,point=source)=>ctx.emit?.('coast',{source,move,point});
const protection=a=>a.sandDive ? .25 : guard(a)?.amount>0 ? .5 : 1;
function targetReason(skill,t){
 if(t?.beacon&&skill.sativaRaise)return 'Không thể hồi sinh Hải Đăng.';
 if(t?.coastShell&&skill.sativaRaise)return 'Không thể hồi sinh Vỏ Ốc.';
 if(t?.sandDive&&(!R.isArea(skill)||skill.kind==='enemy'))return 'Cá Đuối Cát đang lặn. Hãy dùng đòn diện rộng.';
 return '';
}
function shield(a,s,ctx){
 C.shield(a,a,R.shieldAmount(s,a),s.shieldTurns,ctx,{separate:true,layerKey:layer,fixed:true});
 guard(a).name='Giáp Triều';
}
function wave(a,ctx,early){
 const ratio=early ? .12 : .20;
 cue(ctx,a,early?'release':'break');
 ctx.log?.(a.name+(early?' xả Giáp Triều.':' tung Sóng Vỡ Mai.'));
 for(const t of points(a,ctx)){
  if((ctx.random||Math.random)()>=R.hitChance(a,t,0,{kind:'area',radius:2.5,damageType:'magic'})){
   C.onDodge(a,t,ctx,true);ctx.emit?.('miss',{source:a,target:t});ctx.log?.(t.name+' né được sóng.');continue;
  }
  const raw={magic:(t.maxhp-t.hp)*ratio};
  if(raw.magic>0)C.damage(t,R.finalDamageRange({min:raw,max:raw},a,t).min,{source:a,type:'magic',effect:'tideWave'},ctx);
 }
}
// Recast after the pull resolves. Prefer keeping a fresh shield against healthy targets.
function release(a,ctx){
 const e=guard(a);
 if(!e?.amount||a.hp<=0||!a.bonus||a.statuses.silence||a.turnCount<=e.createdSourceTurn)return false;
 const wounded=points(a,ctx).filter(t=>t.hp<t.maxhp);
 if(!wounded.length||e.turns>1&&wounded.length<2&&!wounded.some(t=>t.hp/t.maxhp<=.65))return false;
 a.bonus=false;a.shield=Math.max(0,a.shield-e.amount);delete a.buffs[layer];
 wave(a,ctx,true);return true;
}
function prepare(a,s,p,ctx){
 if(!p)return {blocked:true,results:[],hits:0,damage:0,hpDamage:0};
 if(s.coastDelay==='dive'){
  const d=distance(a,p)||1;
  a.sandDive={spike:s.coastSpike,x:a.x,y:a.y,dx:(p.x-a.x)/d,dy:(p.y-a.y)/d};
 }else{
  const shell=C.makeActor({health:1,energy:1,strength:1,innerPower:1,armor:0,magicResist:0,accuracy:1,evasion:0,speed:0,agility:0,critChance:0,critDamage:100,damageReduction:0},
   {id:'echo:'+a.id+':'+a.turnCount,team:a.team,name:'Vỏ Ốc',level:a.level,role:'Phá bằng một đòn trúng',x:p.x,y:p.y,noTurn:true,noSupport:true,nonBlocking:true,summonerId:a.id,coastShell:true,kit:[],activeSkills:[]});
  // Keep the shell selectable even if the aim point was a character's feet.
  for(let i=0;i<12;i++){
   const angle=i*Math.PI/6,q={x:p.x+.85*Math.cos(angle),y:p.y+.85*Math.sin(angle)};
   if(distance(a,q)<=s.range&&ctx.terrainFree?.(q,a)!==false&&ctx.lineClear?.(a,q)!==false&&actors(ctx).every(t=>t.hp<=0||distance(q,t)>.72)){Object.assign(shell,q);break;}
  }
  shell.echoSkill=root.RemnantMind.detachedSkill(s);
  a.echoShell=shell;
 }
 return {hits:0,damage:0,hpDamage:0,results:[],prepared:true};
}
function begin(a,ctx){
 if(a.sandDive){
  const from=a.sandDive;delete a.sandDive;
  if(a.hp<=0||!a.action)return;
  a.move=0;a.action=false;
  const s=from.spike||a.kit?.find(s=>s.id==='npc-sandRay-spike');
  if(!s)return;
  let end=from,landing=from;
  for(let i=1;i<=40;i++){
   const p={x:from.x+from.dx*i/10,y:from.y+from.dy*i/10};
   if(ctx.terrainFree?.(p,a)===false||ctx.lineClear?.(from,p)===false)break;
   end=p;
   if(actors(ctx).every(t=>t===a||t.hp<=0||t.nonBlocking||distance(p,t)>=.78))landing=p;
  }
  const skill={...s,range:distance(from,end)};
  a.fxFacing=from.dx<0?-1:1;
  const victims=R.affected(skill,from,end,enemies(a,ctx));
  ctx.log?.(a.name+' dùng Phóng Gai.');cue(ctx,a,'spike',end);
  C.resolveCast(a,skill,victims,{...ctx,castPoint:end});
  if(a.hp>0&&!a.statuses.root){a.x=landing.x;a.y=landing.y;}
 }
 const shell=a.echoShell;delete a.echoShell;
 if(!shell?.hp||a.hp<=0)return;
 const skill={...shell.echoSkill,coastDelay:null};
 shell.hp=0;cue(ctx,a,'resonate',shell);ctx.log?.('Dư Âm Vỏ Ốc vang lên.');
 const targets=R.affected(skill,a,shell,enemies(a,ctx)).filter(t=>ctx.lineClear?.(shell,t)!==false);
 const result=C.resolveCast(a,skill,targets,{...ctx,castPoint:shell});
 if(result.hits&&a.hp>0){C.shield(a,a,a.maxhp*.08,1,ctx,{fixed:true});cue(ctx,a,'echo');}
}
function steal(a,t,s,ctx){
 if(!['npc-ghostSailor-rend','npc-ghostSailor-wave'].includes(s.id)||a.hp<=0||t.hp<=0||t.coastShell||a.buffs.shadowTaken||t.statuses.shadowLost)return;
 const amount=Math.min(10,Math.max(0,R.effectiveStat(t,'evasion')));
 if(amount&&C.applyEffect(a,t,{type:'shadowLost',chance:35,turns:2,amount},ctx)){
  C.applyEffect(a,a,{type:'shadowTaken',turns:2,amount,targetId:t.id},ctx,{roll:false});
  cue(ctx,a,'steal',t);
 }
}
function sync(ctx){
 const all=actors(ctx);
 for(const a of all){
  if(a.hp<=0){delete a.echoShell;delete a.sandDive;}
  const e=a.buffs?.shadowTaken;
  if(!e)continue;
  const t=all.find(t=>t.id===e.targetId);
  if(a.hp>0&&t?.hp>0&&t.statuses.shadowLost?.sourceId===a.id)continue;
  if(t?.statuses.shadowLost?.sourceId===a.id)delete t.statuses.shadowLost;
  delete a.buffs.shadowTaken;
 }
}
root.RemnantCoast={layer,guard,shield,wave,release,prepare,begin,steal,sync,protection,targetReason};
})(globalThis);
