// The floor, movement boundary and the four light sectors share world metres.
// The battle renderer applies its own perspective once, outside these routines.
(function(root){
'use strict';
const center={x:10,y:8},radius=7,quarter=Math.PI/2;
const directions=['Đông','Nam','Tây','Bắc'];
const inside=p=>Math.hypot(p.x-center.x,p.y-center.y)<=radius+1e-7;
const angle=i=>(i-.5)*quarter;
function sector(p){
 if(!inside(p))return -1;
 return (Math.floor(Math.atan2(p.y-center.y,p.x-center.x)/quarter+.5)+4)%4;
}
function create(owner){
 return root.RemnantCombat.makeActor({health:900,energy:0,strength:0,innerPower:0,armor:80,magicResist:80,accuracy:0,evasion:0,speed:0,agility:0,critChance:0,critDamage:100,damageReduction:0},
  {...center,id:'orven-light',name:'Hải Đăng',level:owner.level,team:owner.team,noTurn:true,noSupport:true,beacon:true,
   role:'Chiếu mỗi vòng · 20% Máu tối đa thành Sát thương Chuẩn. Phá tháp để tắt đèn.',kit:[],activeSkills:[],lastRound:0});
}
function extinguish(t,ctx){
 if(t.extinguished)return;
 t.extinguished=true;t.mark=null;
 ctx.log?.('Hải đăng sụp đổ. Vùng chiếu đã tắt.');
 ctx.emit?.('beacon',{tower:t,move:'collapse'});
}
function advance(t,round,ctx){
 if(!t||t.hp<=0||t.extinguished||round<=t.lastRound)return;
 const all=typeof ctx.actors==='function'?ctx.actors():ctx.actors;
 const old=t.mark;
 t.lastRound=round;
 if(old!=null){
  ctx.emit?.('beacon',{tower:t,move:'beam',sector:old});
  ctx.log?.('Hải đăng chiếu hướng '+directions[old]+'.');
  for(const u of all){
   if(u.hp<=0||u===t||u.foeType==='orven'||u.team===t.team||u.noTurn||sector(u)!==old)continue;
   const amount=root.RemnantCombat.damage(u,u.maxhp*.2,{source:t,type:'true',effect:'beacon'},ctx);
   ctx.log?.(u.name+' nhận '+amount+' Sát thương Chuẩn từ hải đăng.');
  }
 }
 if(t.hp<=0||t.extinguished)return;
 // Draw uniformly from the remaining sectors, so the warning always changes.
 const draw=Math.floor((ctx.random||Math.random)()*(old==null?4:3));
 t.mark=old!=null&&draw>=old?draw+1:draw;
 ctx.emit?.('beacon',{tower:t,move:'warning',sector:t.mark});
 ctx.log?.('Hải đăng sắp chiếu hướng '+directions[t.mark]+' · Rời vùng sáng trước vòng '+(round+1)+' hoặc phá tháp.');
}
const texture=id=>root.RemnantTextures.get('world-texture-orven-'+id);
function floor(g,S){
 const im=texture('court');
 if(!im?.naturalWidth)return false;
 g.save();g.translate(center.x*S,center.y*S);
 const k=S*radius/562;
 g.beginPath();g.arc(0,0,599*k,0,quarter*4);g.clip();
 g.drawImage(im,-627*k,-610*k,1254*k,1254*k);g.restore();return true;
}
// A bounded set of sea swells, crests and flotsam. No particle history.
const drift=[
 [0,1,0,14,1.7],[1,-1,5,17,1.12],[2,1,11,18,1.34],[3,-1,16,20,2.18]
];
function ocean(g,now,S){
 const sea=texture('sea'),wreck=texture('wreck');
 if(!sea?.naturalWidth)return;
 const still=root.RemnantActors.reduced(),t=still?0:now*.001;
 g.save();g.scale(S,S);
 g.drawImage(sea,-3,-3,26,22);
 if(!still){
  g.globalAlpha=.35+.21*Math.sin(t*1.67);
  g.drawImage(sea,-3.2+.34*Math.sin(t*1.13),-3+.49*Math.cos(t*1.76),26.4,22.4);
 }
 g.globalAlpha=.32;g.fillStyle='#001e2c';g.fillRect(-3,-3,26,22);
 g.translate(center.x,center.y);
 if(wreck?.naturalWidth)for(const [id,side,offset,period,size] of drift){
  const elapsed=(t+offset)%period,f=elapsed/(period*.69);
  if(f>=1)continue;
  const y=(f-.5)*20*side,r=Math.max(0,7.6**2-y*y);
  const x=side*(Math.sqrt(r)+1.35+.48*Math.cos(f*10+id)+.17*Math.sin(t*3+id));
  g.save();g.translate(x,y+.12*Math.sin(t*4+id));
  g.rotate(t*.22*side+Math.sin(t*2+id)*.18);
  g.globalAlpha=Math.min(.95,6*f,6*(1-f));
  g.drawImage(wreck,(id%2)*256,(id>>1)*256,256,256,-size/2,-size/2,size,size);
  g.strokeStyle='#b7fbff94';g.lineWidth=.034;
  for(let n=0;n<3;n++){
   g.beginPath();g.arc(0,0,size*(.38+n*.08),t+n,t+.8+n);g.stroke();
  }
  g.restore();
 }
 g.restore();
}
// Build the foam once and reuse it for each breaker, including mobile.
let crest;
function foamTexture(){
 const c=document.createElement('canvas');c.width=464;c.height=192;
 const g=c.getContext('2d');
 let seed=724;
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 for(let i=0;i<5600;i++){
  const x=rnd()*464,z=x/232-1,edge=Math.sqrt(1-z*z),foam=rnd()**2;
  const y=109-57*z*z-foam*67+7*Math.sin(x*.063)+3*Math.sin(x*.32)+14*(rnd()-.5);
  g.fillStyle=i<1350?'#65d9ec':i%5?'#eaffff':'#a4e2ea';
  g.globalAlpha=edge*(1-foam)*(.11+rnd()*.45);
  g.beginPath();g.arc(x,y,i<1350?5+rnd()*7:.4+rnd()*2.6,0,Math.PI*2);g.fill();
 }
 for(let i=0;i<460;i++){
  g.fillStyle='#edfaff';g.globalAlpha=rnd();
  g.fillRect(40+rnd()*384,97+55*rnd()**2,1+rnd()*2,rnd()*3);
 }
 return c;
}
function surf(g,now,S){
 if(root.RemnantActors.reduced())return;
 crest||=foamTexture();
 const t=now*.001;
 g.save();g.scale(S,S);g.translate(center.x,center.y);
 g.beginPath();g.rect(-13,-11,26,22);g.moveTo(radius+.04,0);g.arc(0,0,radius+.04,0,quarter*4);g.clip('evenodd');
 for(let i=0;i<17;i++){
  const f=(t*(.31+.035*(i%5))+i*.379)%1;
  const r=9.55-2.08*Math.sin(Math.min(1,f*1.6)*Math.PI/2)+Math.max(0,f-.69)*1.65;
  g.save();g.rotate(i*2.4+.12*Math.sin(3*f+i));g.translate(0,-r);
  g.globalAlpha=Math.sin(Math.PI*f)*.94;g.rotate(.07*Math.sin(i*7+f*2));
  const w=(3.4+.67*Math.cos(i*51))*(1+f*.28),h=1.65+.58*Math.sin(f*4-i);
  g.drawImage(crest,-w/2,-h*.55,w,h);g.restore();
 }
 g.restore();
}
function wedge(g,index,t,flash){
 const a=angle(index);
 g.save();g.rotate(a);
 g.beginPath();g.moveTo(0,0);g.arc(0,0,radius,0,quarter);g.closePath();
 const color=g.createRadialGradient(0,0,0,0,0,radius);
 color.addColorStop(0,flash?'#fffddd':'#fff8b996');
 color.addColorStop(.62,flash?'#ffca44d9':'#f5852480');
 color.addColorStop(1,flash?'#ff8438':'#df381e88');
 g.fillStyle=color;g.fill();g.strokeStyle=flash?'#fffbe7':'#ffde76';g.lineWidth=.042;g.stroke();g.clip();
 g.strokeStyle='#fff1bc';g.lineWidth=.012;
 for(let i=0;i<22;i++){
  const dir=quarter*(i+.5)/22,f=(i*.317+t*.68)%1;
  g.save();g.rotate(dir);g.globalAlpha*=flash ? .92 : .48;
  g.fillStyle=i%2?'#fff6cb':'#ffc872';
  g.fillRect(.4+f*(radius-1.1),0,flash?2:.68,i%3 ? .014 : .034);g.restore();
 }
 g.beginPath();g.arc(0,0,radius-.16,0,quarter);g.stroke();
 g.rotate(quarter/2);g.translate(radius-5.35,0);
 g.fillStyle='#461c11';g.strokeStyle='#fff2b9';g.lineWidth=.04;
 g.beginPath();g.moveTo(4.8,0);g.lineTo(4.14,-.39);g.lineTo(4.14,.39);g.closePath();g.fill();g.stroke();
 g.translate(4.36,0);g.rotate(-a-quarter/2);g.fillStyle='#fff6cb';g.font='bold .43px sans-serif';g.textAlign='center';g.fillText('!',0,.15);
 g.restore();
}
function field(g,t,now,S){
 if(!t)return;
 const still=root.RemnantActors.reduced(),time=still?0:now/1000;
 g.save();g.scale(S,S);g.translate(center.x,center.y);
 if(t.hp>0&&t.mark!=null){
  wedge(g,t.mark,time,false);
  const p=(now-t.flashStart)/t.flashDuration;
  if(!still&&p>=0&&p<1){g.globalAlpha=1-p;wedge(g,t.previous,time,true);}
 }
 if(t.hp<=0&&!still){
  const f=(now-t.fell)/740;
  if(f>=0&&f<1){
   g.globalAlpha=1-f;g.strokeStyle='#91e5ed';g.lineWidth=.08;
   g.beginPath();g.arc(0,0,.45+f*1.64,0,quarter*4);g.stroke();
   for(let i=0;i<24;i++){
    g.rotate(2.4);g.fillStyle=i%2?'#ffc36d':'#a1abae';
    g.fillRect(.2+f*(1+i%6*.3),0,.09,.12);
   }
  }
 }
 g.restore();
}
function tower(g,t,now,S,selected,behind){
 const im=texture('lamp');if(!im?.naturalWidth||t.hp<=0)return;
 g.save();g.translate(t.x*S,t.y*S);g.scale(S*1.5,S*1.5);
 const still=root.RemnantActors.reduced(),f=still?0:now/280;
 if(selected){g.shadowBlur=12;g.shadowColor='#ffe692';}
 if(behind&&!selected)g.globalAlpha=.48;
 g.drawImage(im,-.84,-1.8,1.68,2.21);
 g.shadowBlur=0;
 const glow=g.createRadialGradient(0,-1.16,0,0,-1.16,.58+.08*Math.sin(f));
 glow.addColorStop(0,'#fffde5');glow.addColorStop(.32,'#ffb41e9c');glow.addColorStop(1,'#ffa32300');
 g.fillStyle=glow;g.fillRect(-.72,-1.88,1.44,1.44);
 g.globalAlpha=1;
 g.fillStyle='#0a141b';g.fillRect(-.77,-2,1.54,.15);
 root.RemnantUI.drawHealthBar(g,t,-.74,-1.97,1.48,.09);
 g.font='bold 13px sans-serif';g.scale(1/(1.5*S),1/(1.5*S));g.textAlign='center';g.lineWidth=3;g.strokeStyle='#061222';g.fillStyle='#fff3cc';
 const label=Math.ceil(t.hp)+' / '+t.maxhp;
 g.strokeText(label,0,-3.12*S);g.fillText(label,0,-3.12*S);g.restore();
}
root.RemnantOrven={center,radius,inside,sector,create,advance,extinguish,floor,ocean,surf,field,tower};
})(globalThis);
