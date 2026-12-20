// Vaulden's arena. Only combat logic consumes the shared fight random stream.
(function(root){
'use strict';
const C=root.RemnantCombat,R=root.RemnantRules;
const names=['Tây Bắc','Tây Nam','Đông Bắc','Đông Nam'];
const reach=1.5;
const art={file:'skill-valve.webp',atlas:'valve',index:0,cols:1,rows:1,width:256,height:256};
const description='Bốn Van Thuỷ Lực ở bốn góc, mỗi van có 15% Máu tối đa của Vaulden. Mỗi 3 vòng, Vaulden tăng 30 điểm phần trăm áp suất cho cùng một van. Ở 100%, van nổ toàn sân, gây sát thương Vật lý bằng 25% Máu tối đa của từng mục tiêu bên người chơi trước giảm trừ. Mỗi mục tiêu có 50% khả năng bị đẩy xa van 2 m và 50% khả năng bị Làm Chậm 30% trong 2 lượt. Sau khi nổ, áp suất về 0% và Vaulden chọn lại van. Nhân vật hoặc Đồng Hành trong 1,5 m có thể dùng Bonus Action giảm 50 điểm phần trăm áp suất. Phá huỷ van để vô hiệu vĩnh viễn.';
function positions(w,h){
 return [3.5,w-3.5].flatMap(x=>[4,h-3.5].map(y=>({x,y})));
}
function choose(f,ctx,previous){
 const available=f.valves.filter(v=>v.hp>0&&v!==previous);
 f.active=available.length?available[Math.floor(ctx.random()*available.length)]:previous?.hp>0?previous:null;
}
function create(f,ctx){
 root.RemnantTextures.get('hydraulic-valve');
 const b=f.boss;
 // Use the hydraulic attacker's spell power as the physical impact strength.
 // Vaulden's personal Strength is 1, which would negate the burst against armour.
 const stats={health:Math.ceil(b.maxhp*.15),level:b.level,strength:Math.max(1,R.effectiveStat(b,'innerPower')),innerPower:1,
  agility:0,energy:0,speed:0,accuracy:0,evasion:0,armor:0,magicResist:0};
 f.valves=positions(f.w,f.h).map((p,i)=>C.makeActor(stats,{...p,id:'valve-'+i,name:'Van '+names[i],
  valve:true,pressure:0,team:'enemy',foeType:'valve',structure:true,noTurn:true,noSupport:true,rank:'boss',kit:[]}));
 choose(f,ctx);
}
function signal(f,ctx,valve,kind,text){
 ctx.log?.(valve.name+' · '+text);
 ctx.emit?.('hydraulic',{valve,kind,field:f});
}
function broken(f,v,ctx){
 if(!f.valves.includes(v)||v.destroyed)return;
 v.destroyed=true;v.pressure=0;
 if(v===f.active)choose(f,ctx);
 signal(f,ctx,v,'break',f.active?'Đã phá huỷ':'Đã vô hiệu toàn bộ van');
}
function canVent(f,actor,v){
 return !!(v&&v===f?.active&&f.boss.hp>0&&v.hp>0&&v.pressure>0&&actor?.team==='hero'&&actor.hp>0&&actor.bonus&&
  (actor.classId||actor.companionId)&&!actor.summonerId&&!actor.sativaReanimated&&
  !['stun','freeze','goldBind','madness','fear','mindFatigue'].some(k=>actor.statuses[k])&&
  Math.hypot(actor.x-v.x,actor.y-v.y)<=reach+1e-6);
}
function vent(f,actor,v,ctx){
 if(!canVent(f,actor,v))return false;
 actor.bonus=false;
 v.pressure=Math.max(0,v.pressure-50);
 signal(f,ctx,v,'vent',actor.name+' xả áp còn '+v.pressure+'%');
 return true;
}
function advance(f,ctx){
 const v=f.active;
 if(!v||f.round%3)return;
 v.pressure=Math.min(100,v.pressure+30);
 if(v.pressure<100){
  signal(f,ctx,v,v.pressure>=70?'alarm':'pump','Tăng áp '+v.pressure+'%');
  return 'pump';
 }
 signal(f,ctx,v,'blast','Quá áp • Nổ toàn sân!');
 v.pressure=0;
 choose(f,ctx,v);
 for(const u of ctx.actors().slice()){
  if(u.team!=='hero'||u.hp<=0||u.structure||u.magnetAnchor||u.coastShell)continue;
  const n=R.mitigate({physical:u.maxhp*.25},v,u);
  C.damage(u,n,{source:v,type:'physical',effect:'valveBlast'},ctx);
  if(u.hp<=0)continue;
  C.applyEffect(f.boss,u,{type:'knockback',chance:50,distance:2,origin:{x:v.x,y:v.y}},ctx);
  C.applyEffect(f.boss,u,{type:'slow',chance:50,power:.3,turns:2,durationClock:'target'},ctx);
 }
 return 'blast';
}

// Drawing and sound never advance the simulation. Coordinates below the
// upright pass stay in floor metres, including the interaction radius.
const tau=Math.PI*2;
function disk(g,x,y,r,fill,edge,width=1){
 g.beginPath();g.arc(x,y,r,0,tau);
 if(fill){g.fillStyle=fill;g.fill();}
 if(edge){g.strokeStyle=edge;g.lineWidth=width;g.stroke();}
}
// The handwheel and gauge sit at different angles on the casting.
// Animate each in its local plane, leaving the pipe feet planted.
function housing(g,img,p,turn){
 g.save();
 g.scale(1,.36);
 const shadow=g.createRadialGradient(0,0,3,0,0,45);
 shadow.addColorStop(0,'#170e09e0');shadow.addColorStop(1,'#200f0200');
 disk(g,0,0,45,shadow);g.restore();
 if(!img?.naturalWidth)return;
 g.drawImage(img,-43,-72,86,86);
 if(turn){
  g.save();g.translate(-7.6,-22.7);g.scale(.9,1);
  g.beginPath();g.arc(0,0,18.3,0,tau);g.clip();
  g.rotate(turn);g.scale(1/.9,1);g.drawImage(img,-35.4,-49.3,86,86);g.restore();
 }
 g.save();g.translate(21.5,-54.5);g.scale(.94,1);
 disk(g,0,0,3.76,p>=70?'#ffa77a':'#dfc799');
 const a=(.8+p*.014)*Math.PI;
 g.beginPath();g.moveTo(0,0);g.lineTo(4.1*Math.cos(a),4.1*Math.sin(a));
 g.strokeStyle='#650d04';g.lineWidth=1;g.stroke();disk(g,0,0,.95,'#302017');g.restore();
}
let steam;
function mist(g,x,y,r){
 if(!steam){
  steam=root.document.createElement('canvas');steam.width=steam.height=64;
  const k=steam.getContext('2d'),a=k.createRadialGradient(32,32,0,32,32,32);
  a.addColorStop(0,'#f5ffff');a.addColorStop(.55,'#d4efff8c');a.addColorStop(1,'#b8e8ff00');
  disk(k,32,32,32,a);
 }
 g.drawImage(steam,x-r,y-r,2*r,2*r);
}
function draw(g,v,f,time,S,behind,highlight){
 const active=v===f.active,p=v.pressure,hot=p>=70;
 const t=(time-v.fxTime)*(v.fxSpeed||1);
 const vent=v.fxKind==='vent'&&t<980;
 const color=hot?'#ff5542':p>=60?'#ffc04f':'#70edff';
 g.save();g.translate(v.x*S,v.y*S);
 if(behind)g.globalAlpha*=.3;
 const shake=hot?.7*Math.sin(time*.056):0;
 g.save();g.translate(shake,0);
 const spin=t>=0&&t<820?(vent?-1:1)*Math.PI*(1-t/820)**2:0;
 if(highlight){g.shadowBlur=9;g.shadowColor='#ffedac';}
 housing(g,root.RemnantTextures.get('hydraulic-valve'),p,spin);
 g.shadowBlur=0;
 if(active){
  const x=21.5,y=-54.5;
  g.shadowColor=color;g.shadowBlur=9;
  disk(g,x,y,5.8,null,color,1.5);
 }
 g.restore();
 if(vent||active&&p>0){
  g.save();
  const count=vent?26:hot?15:p>=60?10:6;
  for(let i=0;i<count;i++){
   const u=(time/(vent?480:960)+i*.618)%1,side=i%2?1:-1;
   g.globalAlpha=(behind?.21:1)*Math.sin(u*Math.PI)*(vent?.65:.4);
   mist(g,side*(26+(vent?57:19)*u+4*Math.cos(i+5*u)),-23-u*(20+i%5*7),3+u*14);
  }
  g.restore();
 }
 g.fillStyle='#14181b';g.fillRect(-27,-79,54,8);root.RemnantUI.drawHealthBar(g,v,-25,-77);
 g.fillStyle='#111c21ed';g.beginPath();g.roundRect(-22,-101,44,20,5);g.fill();
 g.strokeStyle=active?color:'#ae8755';g.lineWidth=1.3;g.stroke();
 g.textAlign='center';g.font='bold 13px "Be Vietnam Pro",sans-serif';g.fillStyle=active?color:'#f1dfaf';
 g.fillText(p+'%',0,-86);g.restore();
}
function floor(g,f,time,S,F){
 for(const v of f.valves){
  const x=v.x*S,y=v.y*S,T=(time-v.fxTime)*(v.fxSpeed||1);
  if(!v.hp){
   const img=root.RemnantTextures.get('hydraulic-valve');
   g.save();g.translate(x,y);g.rotate(.38);
   const ash=g.createRadialGradient(0,0,7,0,0,43);
   ash.addColorStop(0,'#190d08ed');ash.addColorStop(1,'#27110900');disk(g,0,0,43,ash);
   if(img?.naturalWidth){
    g.globalAlpha=.82;
    g.drawImage(img,0,185,113,240,-29,-19,17,36);
    g.drawImage(img,335,167,177,345,11,-9,24,39);
    g.rotate(-1);g.drawImage(img,110,180,200,221,-9,-17,26,26);
   }
   g.restore();
  }
  if(v===f.active){
   const hot=v.pressure>=70,c=hot?'#ff4e32':v.pressure>=60?'#ffba49':'#60f1ff';
   g.save();g.globalAlpha=.67+.3*Math.sin(time*(hot?.015:.005));
   disk(g,x,y,reach*S,c+'23',c,2.7);
   g.setLineDash([8,8]);g.lineDashOffset=-time*.032;
   disk(g,x,y,reach*S-5,null,'#ffefbe',1.6);g.restore();
  }
  if(T>=0&&T<990&&(v.fxKind==='pump'||v.fxKind==='alarm')){
   const b=f.boss,p=Math.min(1,T/540);
   g.save();g.globalAlpha=1-T/990;
   for(let j=0;j<20;j++){
    const k=Math.max(0,p-j*.009);
    disk(g,(b.x+(v.x-b.x)*k)*S,(b.y+(v.y-b.y)*k)*S-(40+65*Math.sin(k*Math.PI))*F,6-j*.28,j<4?'#fff8cb':'#64ecff');
   }
   disk(g,x,y,(.8+p)*S,null,'#fff1b0',3);g.restore();
  }
  if(T>=0&&T<1450&&(v.fxKind==='blast'||v.fxKind==='break')){
   const blast=v.fxKind==='blast',u=T/1450;
   g.save();
   if(blast){
    const far=Math.hypot(Math.max(v.x,f.w-v.x),Math.max(v.y,f.h-v.y))*S;
    for(let i=0;i<3;i++){
     const r=(u-i*.075)*1.55;
     if(r<=0||r>1.1)continue;
     g.globalAlpha=(1-r/1.1)*.85;
     disk(g,x,y,r*far,'#44bbdd28','#98eeff80',32);
     disk(g,x,y,r*far,null,'#fffadd',5);
    }
   }
   g.globalAlpha=(1-u)**2;disk(g,x,y,(2+u*3)*S,blast?'#d2ffff':'#ffb045','#fff0ad',3);
   g.restore();
  }
 }
}
// Raised droplets, steam and fragments are drawn after the depth-sorted units.
function spray(g,f,time,S,F){
 for(const v of f.valves){
  const p=(time-v.fxTime)*(v.fxSpeed||1)/1300;
  if(!(p>=0&&p<1)||!['break','blast'].includes(v.fxKind))continue;
  const water=v.fxKind==='blast';
  g.save();g.translate(v.x*S,v.y*S);
  for(let i=0;i<(water?80:36);i++){
   const a=i*2.4,r=(35+i%12*13)*p,h=4*p*(1-p)*(35+i%7*18);
   const x=r*Math.cos(a),y=r*F*Math.sin(a)-h;
   g.globalAlpha=(1-p)*.92;
   if(water&&i%3===0){mist(g,x,y,11+24*p);continue;}
   g.save();g.translate(x,y);g.rotate(a+p*6);
   g.fillStyle=water?(i%2?'#81deff':'#fff'):(i%2?'#ea933a':'#682019');
   g.fillRect(-2,-4,4,7+i%7);g.restore();
  }
  g.restore();
 }
}
root.RemnantHydraulics={description,art,positions,reach,create,vent,canVent,advance,broken,draw,floor,spray};
})(globalThis);
