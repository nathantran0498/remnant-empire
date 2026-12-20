// Exploration-only passives. All coordinates are in combat metres. No drawing code consumes fight RNG.
(function(root){
'use strict';
const C=root.RemnantCombat,N=root.RemnantNPCSkills,R=root.RemnantRules;
const V=root.RemnantHydraulics;
const descriptions={
 vaulden:[0,'Van Thuỷ Lực',V.description],
 alpha:[0,'Lang Tử Ấn','Mỗi 3 vòng từ vòng 1, đánh dấu một người chơi trong 2 vòng. Bầy sói ưu tiên săn người đó. Khi ít nhất 2 sói (kể cả Vargan) ở cách mục tiêu không quá 1,5 m, sát thương của chúng lên mục tiêu tăng 15%.'],
 krokk:[1,'Đầm Lầy Nuốt Chửng','Có 4–6 vũng bùn, bán kính 1–1,5 m. Một số vũng đổi chỗ sau mỗi 3 vòng. Người chơi và Đồng Hành chạm bùn giảm 50% tốc độ di chuyển trong 2 lượt. Đứng trong bùn làm mới thời gian.'],
 racule:[2,'Huyết Nguyệt Tận Thế','Từ vòng 2, đầu mỗi vòng có 30% xác suất xuất hiện Huyết Nguyệt trong 2 vòng. Racule tăng 15 điểm Hút Máu Toàn Phần, dơi tăng 20 điểm. Cả đàn tăng 5% Chính Xác. Chờ 3 vòng sau khi kết thúc.'],
 greatBear:[3,'Bản Năng Hộ Tử','Mỗi gấu con bị hạ tăng 10% Sức Mạnh và 5% tốc độ di chuyển đến hết trận, tối đa 4 tầng. Khi mất con cuối cùng, gầm gây Mất Thăng Bằng trong 1 lượt cho địch trong 2,5 m.'],
 greatScorpion:[4,'Mạch Nguồn Hổ Phách','Mỗi tinh thể trong 3 tinh thể còn nguyên giảm 10% sát thương nhận vào. Khi vỡ, tinh thể gây sát thương Phép bằng 10% Máu tối đa của mỗi đơn vị trong 1,5 m, kể cả Đại Hạt Tinh. Mọc lại sau 5 vòng.'],
 transcendentMachine:[5,'Lõi Chuyển đổi','Đổi lõi mỗi 2 vòng. Vật lý giảm 40% sát thương Vật lý nhận vào và tăng 20% sát thương Phép nhận vào. Ma thuật đảo ngược hai loại. Quá tải tăng 25% sát thương gây ra và nhận vào. Khi kết thúc Quá tải, xung điện trong 3 m có 35% xác suất gây Sốc Điện trong 1 lượt.']
};
const phases=['Vật lý','Ma thuật','Quá tải'];
function passive(type,phase=0){
 const [index,name,description]=descriptions[type],core=type==='transcendentMachine';
 return {id:'npc-'+type+'-field',name:core?name+': '+phases[phase]:name,description,fieldPassive:true,
  activation:'passive',npcPassive:true,type:'passive',kind:'self',range:0,cost:0,cd:0,
  art:type==='vaulden'?V.art:{file:'skill-boss-field.webp',atlas:'boss-field',index:index+phase,cols:3,rows:3,width:576,height:576}};
}
const previousKit=N.kit;
N.kit=actor=>{
 const kit=previousKit(actor),type=actor.balanceType||actor.dungeonType||actor.foeType||actor.species||actor.archetype;
 if(Object.hasOwn(descriptions,type))return [...kit,passive(type,actor.corePhase??0)];
 return kit;
};
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const heroes=ctx=>ctx.actors().filter(a=>a.team==='hero'&&a.hp>0&&!a.structure&&!a.magnetAnchor&&!a.coastShell);
const wolves=f=>f.pack.filter(u=>u.hp>0&&(u.foeType==='wolf'||u===f.boss));
function announce(f,ctx,at,label,radius,color){
 ctx.log?.(label);
 ctx.emit?.('bossField',{at,label,radius,color});
}
function create(pack,w,h,ctx){
 const boss=pack[0],type=boss?.balanceType||boss?.dungeonType||boss?.foeType;
 if(!Object.hasOwn(descriptions,type))return null;
 const f={type,boss,pack,w,h,round:0,stones:[],mud:[],nextMoon:2};
 if(type==='vaulden')V.create(f,ctx);
 if(type==='greatScorpion'){
  for(let i=0;i<3;i++){
   const point=spot(f,ctx,f.stones,1.3);
   if(!point)continue;
   const health=Math.ceil(boss.maxhp*.08);
   f.stones.push(C.makeActor({health,energy:0,speed:0,armor:0,magicResist:0,agility:0,accuracy:0,evasion:0,strength:1,innerPower:1,level:boss.level},
    {...point,id:'amber-'+i,name:'Tinh Thể Hổ Phách',noSupport:true,structure:true,noTurn:true,amber:true,foeType:'amber',rank:'boss',team:'enemy',kit:[]}));
  }
 }
 advance(f,1,ctx);
 return f;
}
function spot(f,ctx,others,gap){
 const all=ctx.actors();
 for(let i=0;i<128;i++){
  const p={x:1.6+ctx.random()*(f.w-3.2),y:1.6+ctx.random()*(f.h-3.2)};
  if(ctx.terrainFree(p)&&!others.some(o=>distance(o,p)<2.7)&&!all.some(u=>u.hp>0&&distance(u,p)<gap))return p;
 }
}
function swamp(f,ctx){
 const count=f.mud.length||4+Math.floor(ctx.random()*3);
 if(f.mud.length)f.mud.splice(0,Math.ceil(count/2));
 for(let i=f.mud.length;i<count;i++){
  const p=spot(f,ctx,f.mud,1.6);
  if(p)f.mud.push({...p,r:1+.5*ctx.random()});
 }
}
function touch(f,u,ctx,from=u){
 if(f?.type!=='krokk'||f.boss.hp<=0||u.team!=='hero'||u.hp<=0||u.structure)return;
 const dx=u.x-from.x,dy=u.y-from.y;
 const wet=f.mud.some(p=>{
  const k=Math.max(0,Math.min(1,((p.x-from.x)*dx+(p.y-from.y)*dy)/(dx*dx+dy*dy||1)));
  return Math.hypot(from.x+k*dx-p.x,from.y+k*dy-p.y)<=p.r;
 });
 if(!wet)return;
 const e=u.statuses.bog;
 if(e){e.turns=2;e.createdSourceTurn=u.turnCount;return;}
 C.applyEffect(f.boss,u,{type:'bog',turns:2,durationClock:'target',power:.5},ctx,{roll:false});
}
// Round-based effects use the field clock instead of advancing on one particular actor's turn.
function roundEffect(type,sourceId,turns){
 return {type,sourceId,turns,permanent:true,displayCount:turns,durationLabel:'Còn '+turns+' vòng'};
}
function clear(f){
 if(f.mark)delete f.mark.statuses.wolfMark;
 for(const u of f.pack)delete u.buffs.bloodMoon;
 f.mark=null;f.moonUntil=0;
}
function advance(f,round,ctx){
 if(!f||round<=f.round||f.boss.hp<=0)return;
 f.round=round;
 if(f.valves)return V.advance(f,ctx);
 const b=f.boss,first=(round-1)%3===0;
 if(f.type==='alpha'){
  clear(f);
  if(first){
   const choices=heroes(ctx).filter(a=>a.classId&&!a.companionId&&!a.summonerId);
   f.prey=choices[Math.floor(ctx.random()*choices.length)];
  }
  if(round%3&&f.prey?.hp>0){
   f.mark=f.prey;
   f.mark.statuses.wolfMark=roundEffect('wolfMark',b.id,3-round%3);
   if(first)announce(f,ctx,f.mark,'Lang Tử Ấn · '+f.mark.name,1.5,'#ff5947');
  }
 }
 if(f.type==='krokk'&&first)swamp(f,ctx);
 if(f.type==='racule'){
  if(round>=f.nextMoon&&ctx.random()<.30){
   f.moonUntil=round+2;f.nextMoon=round+5;
   announce(f,ctx,b,'Huyết Nguyệt Tận Thế',3,'#fb405c');
  }
  if(round<f.moonUntil){
   for(const u of f.pack)if(u===b||u.foeType==='bat')u.buffs.bloodMoon={...roundEffect('bloodMoon',b.id,f.moonUntil-round),amount:u===b?15:20};
  }else clear(f);
 }
 if(f.type==='greatScorpion'){
  for(const s of f.stones)if(s.hp<=0&&round>=s.regrow){
   if(ctx.actors().some(a=>a.hp>0&&distance(a,s)<1)){
    const point=spot(f,ctx,f.stones.filter(a=>a!==s),1.2);
    if(!point)continue;
    Object.assign(s,point);
   }
   s.hp=s.maxhp;delete s.regrow;
   announce(f,ctx,s,'Hổ Phách tái sinh',1.5,'#ffd459');
  }
 }
 if(f.type==='transcendentMachine'&&round%2){
  const phase=Math.floor((round-1)/2)%3;
  b.corePhase=phase;
  const skill=passive(f.type,phase);
  b.kit=b.kit.map(s=>s.fieldPassive?skill:s);
  const pulse=phase===0&&round>1;
  announce(f,ctx,b,skill.name,pulse?3:1.4,pulse?'#c480ff':colors[phase]);
  if(pulse)for(const u of heroes(ctx))if(distance(u,b)<=3)C.applyEffect(b,u,{type:'electricShock',turns:1,chance:35},ctx);
 }
}
function death(f,u,ctx){
 if(!f)return;
 const b=f.boss;
 if(u===b){clear(f);return;}
 if(b.hp<=0)return;
 if(f.valves&&u.valve)V.broken(f,u,ctx);
 if(f.type==='greatBear'&&u.foeType==='bearCub'&&f.pack.includes(u)&&!u.cubCounted){
  u.cubCounted=true;
  const stacks=Math.min(4,(b.buffs.maternalRage?.stacks||0)+1);
  b.buffs.maternalRage={type:'maternalRage',turns:1,stacks,permanent:true,sourceId:b.id};
  const roar=!f.pack.some(a=>a.foeType==='bearCub'&&a.hp>0);
  announce(f,ctx,b,'Bản Năng Hộ Tử ×'+stacks,roar?2.5:1.2,'#ff9944');
  if(roar)for(const a of heroes(ctx))if(distance(b,a)<=2.5)C.applyEffect(b,a,{type:'offBalance',turns:1},ctx,{roll:false});
 }
 if(u.amber&&!u.regrow&&f.stones.includes(u)){
  u.regrow=f.round+5;
  announce(f,ctx,u,'Hổ Phách vỡ',1.5,'#ffce62');
  for(const a of ctx.actors())if(a.hp>0&&!a.structure&&!a.magnetAnchor&&distance(u,a)<=1.5){
   const n=R.mitigate({magic:a.maxhp*.1},u,a);
   C.damage(a,n,{source:u,type:'magic',effect:'amberBurst'},ctx);
  }
 }
}
function multiplier(f,source,target,type){
 if(!f||f.boss.hp<=0)return 1;
 const b=f.boss;
 if(f.type==='alpha'&&f.mark===target){
  const pack=wolves(f);
  if(pack.includes(source)&&pack.filter(u=>distance(u,target)<=1.5).length>=2)return 1.15;
 }
 if(target===b&&f.type==='greatScorpion')return 1-.1*f.stones.filter(s=>s.hp>0).length;
 if(b.corePhase===2&&(target===b||source===b))return 1.25;
 if(b.corePhase!=null&&target===b&&['physical','magic'].includes(type))return type===(b.corePhase?'magic':'physical') ? .6 : 1.2;
 return 1;
}
function priority(f,u,targets){
 return f?.mark?.hp>0&&targets.includes(f.mark)&&wolves(f).includes(u)?[f.mark]:targets;
}
const colors=['#ff5540','#50caff','#cf76ff'];
// The caller has applied FLOOR_Y once. Ground radii stay in metres, portraits stay upright.
function portrait(){
 return '<svg class="actor-art actor-portrait" viewBox="387 387 186 186" aria-hidden="true"><image href="assets/skill-boss-field.webp" width="576" height="576"/></svg>';
}
function drawStone(g,s,time,S,F,behind=false){
 if(s.hp<=0)return;
 g.save();g.translate(s.x*S,s.y*S);g.scale(1,1/F);
 g.save();if(behind)g.globalAlpha*=.32;
 const glow=9+Math.sin(time*.004)*3;
 g.shadowColor='#ffb12a';g.shadowBlur=glow;
 for(const [x,h,w] of [[-14,31,10],[15,37,9],[0,63,15]]){
  const gradient=g.createLinearGradient(x-w,0,x+w,0);
  gradient.addColorStop(0,'#a95210');gradient.addColorStop(.48,'#ffbd33');gradient.addColorStop(.52,'#fff6bb');gradient.addColorStop(1,'#ff7920');
  g.fillStyle=gradient;g.strokeStyle='#ffeaa4';g.beginPath();g.moveTo(x,0);
  g.lineTo(x-w,-h*.42);g.lineTo(x-w*.8,-h*.72);g.lineTo(x,-h);
  g.lineTo(x+w,-h*.65);g.lineTo(x+w*.7,-h*.3);g.closePath();g.fill();g.stroke();
 }
 g.restore();g.fillStyle='#15231e';g.fillRect(-25,-77,50,5);root.RemnantUI.drawHealthBar(g,s,-25,-77);
 g.restore();
}
function draw(g,f,time,S,F){
 if(!f||f.boss.hp<=0)return;
 const b=f.boss;
 g.save();
 const circle=(u,r,fill,line)=>{
  g.beginPath();g.arc(u.x*S,u.y*S,r*S,0,Math.PI*2);
  if(fill){g.fillStyle=fill;g.fill();}
  if(line){g.strokeStyle=line;g.lineWidth=2;g.stroke();}
 };
 if(f.valves)V.floor(g,f,time,S,F);
 if(f.mark?.hp>0){
  circle(f.mark,1.5,'#c129201c','#fd7352aa');
  for(const u of wolves(f))if(distance(u,f.mark)<=1.5)circle(u,.44,'#ff371532','#ff8966');
 }
 for(const p of f.mud){
  const x=p.x*S,y=p.y*S,r=p.r*S;
  const grad=g.createRadialGradient(x,y,0,x,y,r);
  grad.addColorStop(0,'#26180de6');grad.addColorStop(.66,'#453019ee');grad.addColorStop(1,'#735932b8');
  circle(p,p.r,grad,'#ba9846bc');
  for(let j=0;j<6;j++){
   const a=j*2.4+p.x,v=(time*.00045+j*.37+p.y)%1;
   g.beginPath();g.arc(x+Math.cos(a)*r*(.24+j*.095),y+Math.sin(a)*r*(.24+j*.095),1+v*9,0,Math.PI*2);
   g.strokeStyle='rgba(233,197,107,'+(.85*(1-v))+')';g.stroke();
  }
 }
 if(f.moonUntil>f.round){
  g.fillStyle='#a306223d';g.fillRect(-f.w*S,-f.h*S,3*f.w*S,3*f.h*S);
  g.save();g.translate(f.w*S*.78,f.h*S*.21);g.scale(1,1/F);
  const r=S*.87;
  const moon=g.createRadialGradient(-.35*r,-.4*r,0,0,0,r);
  moon.addColorStop(0,'#ffac72');moon.addColorStop(.6,'#ef3d32');moon.addColorStop(1,'#991331');
  g.shadowBlur=25;g.shadowColor='#ff1530';g.fillStyle=moon;g.globalAlpha=.8;
  g.beginPath();g.arc(0,0,r,0,Math.PI*2);g.fill();
  g.shadowBlur=0;g.fillStyle='#380b21';
  for(let j=0;j<4;j++){
   const x=Math.sin(time*.0008+2*j)*r,y=Math.cos(time*.001+j*3)*r*.62,flap=6*Math.sin(time*.014+j);
   g.beginPath();g.moveTo(x-12,y+flap);g.quadraticCurveTo(x-4,y-4,x,y);
   g.quadraticCurveTo(x+5,y-5,x+12,y+flap);g.lineTo(x,y+5);g.fill();
  }
  g.restore();
  for(const u of f.pack)if(u.hp>0)circle(u,.64,'#a500354a','#ff4466');
 }
 for(const s of f.stones)if(s.hp>0){
  circle(s,1.5,'#e9a02e12','#ffdc7c81');
  g.strokeStyle='#ffda6cad';g.lineWidth=2;g.setLineDash([8,6]);g.lineDashOffset=-time*.018;
  g.beginPath();g.moveTo(s.x*S,s.y*S);g.lineTo(b.x*S,b.y*S);g.stroke();g.setLineDash([]);
 }
 if(b.corePhase!=null){
  const color=colors[b.corePhase];
  circle(b,.85,color+'44',color);
  if(b.corePhase===2)circle(b,3,'#b550f418','#d299ffbb');
 }
 if(b.buffs.maternalRage)circle(b,1,'#e141192b','#ff9149');
 if(f.burst){
  const {at,radius,color,start}=f.burst,k=Math.min(1,Math.max(0,(time-start)/820));
  if(k<1){
   g.globalAlpha=1-k;circle(at,radius*(.4+.6*k),color+'40',color);
  }
 }
 g.restore();
}
function badge(g,f,S,F,time){
 if(!f||f.boss.hp<=0)return;
 const b=f.boss, u=f.mark||b;
 if(!u.hp||!(f.mark||b.corePhase!=null||b.buffs.maternalRage||b.buffs.bloodMoon))return;
 const img=root.RemnantTextures.get('world-texture-skill-boss-field');
 if(!img?.naturalWidth)return;
 const index=descriptions[f.type][0]+(b.corePhase??0);
 g.save();g.translate(u.x*S,u.y*S);g.scale(1,1/F);
 g.translate(34,-75+Math.sin(time*.003)*2);
 g.beginPath();g.arc(0,0,14,0,Math.PI*2);g.strokeStyle='#ffdb87';g.lineWidth=2;g.stroke();g.clip();
 g.drawImage(img,index%3*192,Math.floor(index/3)*192,192,192,-14,-14,28,28);g.restore();
}
root.RemnantBossField={create,advance,touch,death,multiplier,priority,draw,drawStone,badge,portrait};
})(globalThis);
