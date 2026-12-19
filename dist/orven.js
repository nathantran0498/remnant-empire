// The floor, movement boundary and the four light sectors share world metres.
// The battle renderer applies its own perspective once, outside these routines.
(function(root){
'use strict';
const scale=root.RemnantWorld.BOSS_SCALE*1.5,center={x:24.375,y:8*scale},radius=7*scale,quarter=Math.PI/2;
const directions=['Đông','Nam','Tây','Bắc'];
const inside=p=>Math.hypot(p.x-center.x,p.y-center.y)<=radius+1e-7;
const angle=i=>(i-.5)*quarter;
function sector(p){
 if(!inside(p))return -1;
 return (Math.floor(Math.atan2(p.y-center.y,p.x-center.x)/quarter+.5)+4)%4;
}
// Each pontoon has its own mooring on the rim. Only the stone disc is lit.
const deckStart=radius-.65,walkEnd=center.x-.8,raftLength=4,raftStart=walkEnd-raftLength;
// Half extents along Y. Each landing has five 4.5 m bays with an open centre.
const walkWidth=2.15,bays=5,baySpan=4.5,raftWidth=bays*baySpan/2;
function bridgeAt(t,p){
 if(!t||inside(p))return null;
 const x=Math.abs(p.x-center.x),y=Math.abs(p.y-center.y);
 if(x<deckStart||x>walkEnd||y>(x>=raftStart?raftWidth:walkWidth))return null;
 return t.bridges[p.x<center.x?0:1];
}
const crew=u=>u?.team==='enemy'&&(u.foeType==='orven'||u.foeType==='ghostSailor');
function walkable(t,p,mover){
 return inside(p)||(!crew(mover)&&bridgeAt(t,p)?.hp>0);
}
function clip(g,t,S){
 g.beginPath();g.arc(center.x*S,center.y*S,radius*S,0,quarter*4);
 for(const {sign,hp} of t.bridges)if(hp>0){
  for(const [start,w] of [[deckStart,walkWidth],[raftStart,raftWidth]]){
   g.rect((center.x+(sign<0?-walkEnd:start))*S,(center.y-w)*S,(walkEnd-start)*S,2*w*S);
  }
 }
 g.clip();
}
const roster=ctx=>typeof ctx.actors==='function'?ctx.actors():ctx.actors;
const disabled=u=>['stun','freeze','goldBind','madness','fear','disarm'].some(k=>u.statuses[k]);
function occupied(t,bridge,all){
 return bridge.hp>0&&all.some(a=>a.hp>0&&a.team==='hero'&&!a.summonerId&&!a.sativaReanimated&&
  (a.id==='hero'||a.controllable||a.companionId)&&bridgeAt(t,a)===bridge);
}
function bridgeTarget(t,u,ctx){
 if(!t||!crew(u)||!u.action||u.hp<=0||disabled(u)||!inside(u))return null;
 const all=roster(ctx);
 let best=null;
 for(const b of t.bridges)if(occupied(t,b,all)&&(!best||Math.abs(u.x-b.x)<Math.abs(u.x-best.x)))best=b;
 return best;
}
function canStrike(t,u,b,ctx){
 return b&&bridgeTarget(t,u,ctx)===b&&Math.hypot(b.x-u.x,b.y-u.y)<=u.basic.range+.001&&ctx.lineClear?.(u,b)!==false;
}
function bridgeStrike(t,u,b,ctx){
 if(!canStrike(t,u,b,ctx))return null;
 const skill=u.basic;
 root.RemnantNPCSkills.spend(u,skill,ctx);
 const hit=root.RemnantCombat.attack(u,b,skill,ctx);
 if(!hit.hit||b.hp>0)return hit;
 ctx.log?.('Cầu '+(b.sign<0?'trái':'phải')+' đã sập!');
 // Take the occupants at impact, never those on the other bridge or disc.
 const fallen=roster(ctx).filter(a=>a.hp>0&&bridgeAt(t,a)===b);
 for(const a of fallen)if(a.hp>0)root.RemnantCombat.damage(a,Math.ceil(a.hp),{source:u,type:'true',effect:'bridgeFall',exact:true},ctx);
 root.RemnantCombat.syncCompanionPassives(ctx);
 return hit;
}
function makeBridge(sign){
 return root.RemnantCombat.makeActor({health:1000,energy:0,strength:0,innerPower:0,armor:0,magicResist:0,accuracy:0,evasion:0,speed:0,agility:0,critChance:0,critDamage:100,damageReduction:0},
  {id:'pier-'+sign,sign,bridge:true,name:sign<0?'Cầu trái':'Cầu phải',level:65,team:'hero',noTurn:true,noSupport:true,
   x:center.x+sign*radius,y:center.y,kit:[],activeSkills:[]});
}
function create(owner,size=1){
 const hp=Math.round(900*(root.RemnantParty.scales[size]?.[1]??1));
 return root.RemnantCombat.makeActor({health:hp,energy:0,strength:0,innerPower:0,armor:80,magicResist:80,accuracy:0,evasion:0,speed:0,agility:0,critChance:0,critDamage:100,damageReduction:0},
  {...center,id:'orven-light',name:'Hải Đăng',level:owner.level,team:owner.team,noTurn:true,noSupport:true,beacon:true,
   bridges:[makeBridge(-1),makeBridge(1)],role:'Chiếu mỗi vòng · 20% Máu tối đa thành Sát thương Chuẩn. Phá tháp để tắt đèn. Khi cầu sập, mọi đơn vị trên cầu đó chết ngay.',kit:[],activeSkills:[],lastRound:0});
}
function extinguish(t,ctx){
 if(t.extinguished)return;
 t.extinguished=true;t.mark=null;
 ctx.log?.('Hải đăng sụp đổ. Vùng chiếu đã tắt.');
 ctx.emit?.('beacon',{tower:t,move:'collapse'});
}
function advance(t,round,ctx){
 if(!t||t.hp<=0||t.extinguished||round<=t.lastRound)return;
 const all=roster(ctx);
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
 g.save();g.translate((center.x-10*scale)*S,0);g.scale(S*scale,S*scale);
 g.drawImage(sea,-3,-3,26,22);
 if(!still){
  g.globalAlpha=.35+.21*Math.sin(t*1.67);
  g.drawImage(sea,-3.2+.34*Math.sin(t*1.13),-3+.49*Math.cos(t*1.76),26.4,22.4);
 }
 g.globalAlpha=.32;g.fillStyle='#001e2c';g.fillRect(-3,-3,26,22);
 g.translate(10,8);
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
 g.scale(scale,scale);g.beginPath();g.rect(-13,-11,26,22);g.moveTo(7.04,0);g.arc(0,0,7.04,0,quarter*4);g.clip('evenodd');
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
// Draw a plank bed once. Rope, buoys and the warning move independently.
const timberScale=48;
let pier;
function timber(){
 const c=document.createElement('canvas'),s=timberScale;
 c.width=Math.ceil((walkEnd-deckStart+1.1)*s);c.height=(raftWidth+.5)*2*s;
 const g=c.getContext('2d');
 g.scale(s,s);g.translate(.55-deckStart,raftWidth+.5);
 const board=(x,y,w,h,i)=>{
  g.fillStyle='#130f0e';g.fillRect(x-.02,y-.025,w+.04,h+.12);
  const a=g.createLinearGradient(x,y,x+w,y);
  a.addColorStop(0,'#c19967');a.addColorStop(.13,['#76503a','#98603c','#734d35','#8e6449'][i%4]);a.addColorStop(.88,'#553626');a.addColorStop(1,'#281f1b');
  g.fillStyle=a;g.fillRect(x,y,w,h);
  g.fillStyle='#f9d6a688';g.fillRect(x,y,w,.035);
  for(let j=1;j<10;j++){
   g.fillStyle=j%2?'#1c0e0a5c':'#efd5a534';
   g.fillRect(x+j*w/10,y+(.18+.15*Math.sin(2*j+i))*h,.011,h*(.44+.15*Math.sin(j*7)));
  }
  for(const v of [y+.19,y+h-.2]){
   g.fillStyle='#15232c';g.beginPath();g.arc(x+w*.5,v,.055,0,Math.PI*2);g.fill();
   g.fillStyle='#ffdfa4';g.fillRect(x+w*.5-.025,v-.035,.048,.035);
  }
 };
 const len=(raftStart-deckStart)/15;
 for(let i=0;i<15;i++)board(deckStart+i*len,-walkWidth+.06*Math.sin(i*6.7),len-.016,walkWidth*2,i);
 for(let bay=0;bay<bays;bay++){
  const y=bay*baySpan-raftWidth;
  for(let i=0;i<10;i++)board(raftStart+i*.4,y,.39,baySpan-.04,i+bay*3);
  if(bay){
   g.fillStyle='#272522';g.fillRect(raftStart,y-.1,raftLength,.2);
   g.fillStyle='#96764e';g.fillRect(raftStart,y-.09,raftLength,.04);
  }
  for(const x of [raftStart+.1,walkEnd-.1]){
   // Leave the entrance from the stone disc free of posts and ropes.
   if(x<walkEnd-1&&Math.abs(y+baySpan/2)<walkWidth)continue;
   g.fillStyle='#30261e';g.fillRect(x-.09,y,.18,baySpan);
   g.fillStyle='#ac8356';g.fillRect(x-.04,y,.05,baySpan);
   for(const v of [y+.26,y+baySpan-.26]){
    g.fillStyle='#1d1816';g.beginPath();g.arc(x,v,.17,0,quarter*4);g.fill();
    g.fillStyle='#c09768';g.beginPath();g.arc(x,v,.11,0,quarter*4);g.fill();
   }
  }
 }
 for(const sign of [-1,1]){
  g.save();g.scale(1,sign);
  for(const [x,end,w] of [[deckStart,raftStart,walkWidth],[raftStart,walkEnd,raftWidth]]){
   g.fillStyle='#262e31';g.fillRect(x,w-.38,end-x,.18);
   g.fillStyle='#8a9899';g.fillRect(x,w-.38,end-x,.03);
   const count=x===deckStart?2:1;
   for(let i=0;i<=count;i++){
    const px=x+.12+(end-x-.24)*i/count;
    g.fillStyle='#181713';g.fillRect(px-.13,w-.23,.26,.37);
    for(const [r,col] of [[.16,'#221715'],[.132,'#d79650'],[.092,'#65422b']]){
     g.beginPath();g.arc(px,w-.22,r,0,quarter*4);g.fillStyle=col;g.fill();
    }
    if(!i)continue;
    for(const [line,col] of [[.104,'#302116'],[.052,'#f4c485']]){
     const prev=px-(end-x-.24)/count;
     g.beginPath();g.moveTo(prev,w-.22);g.quadraticCurveTo((prev+px)/2,w+.21,px,w-.22);
     g.strokeStyle=col;g.lineWidth=line;g.stroke();
    }
   }
  }
  g.restore();
 }
 return c;
}
function buoy(g,x,y,f){
 g.save();g.translate(x,y+.08*Math.sin(f));
 g.strokeStyle='#c3fbffaa';g.lineWidth=.038;
 g.beginPath();g.arc(0,0,.56+.05*Math.sin(f),f,f+4.9);g.stroke();
 for(const [r,w,col] of [[.36,.38,'#131e22'],[.36,.27,'#ca381d'],[.41,.065,'#ff9761']]){
  g.beginPath();g.arc(0,0,r,0,quarter*4);g.strokeStyle=col;g.lineWidth=w;g.stroke();
 }
 g.strokeStyle='#fff2ce';g.lineWidth=.25;
 for(let i=0;i<4;i++){g.beginPath();g.arc(0,0,.36,i*quarter-.25,i*quarter+.25);g.stroke();}
 g.restore();
}
function bridges(g,t,now,S){
 const still=root.RemnantActors.reduced(),f=still?0:now*.003;

 pier||=timber();
 g.save();g.scale(S,S);g.translate(center.x,center.y);
 for(const b of t.bridges){
  const sign=b.sign,p=b.hp>0?0:still||b.brokeAt==null?1:Math.min(1,Math.max(0,(now-b.brokeAt)/b.breakDuration));
  g.save();g.scale(sign,1);
  if(p<1){
   const bob=.055*Math.sin(f+sign);
   g.save();g.globalAlpha=1-p;
   g.translate(p*.75,p*p*2+bob);g.rotate(.047*p);
   g.fillStyle='#071820aa';g.fillRect(deckStart,-walkWidth+.28,raftStart-deckStart,walkWidth*2);
   g.fillRect(raftStart,-raftWidth+.32,raftLength,raftWidth*2);
   g.drawImage(pier,deckStart-.55,-raftWidth-.5,pier.width/timberScale,pier.height/timberScale);
   for(const side of [-1,1])buoy(g,walkEnd-raftLength/2,side*raftWidth,f+side);
   if(b.hp>0&&b.hp<=b.maxhp*.4){
    g.fillStyle='rgba(255,50,15,'+(.32+.12*Math.sin(2*f))+')';
    g.fillRect(radius,-walkWidth,raftStart-radius,walkWidth*2);
    g.fillRect(raftStart,-raftWidth,raftLength,raftWidth*2);
    for(let i=0;i<3;i++){
     const x=radius+.6+1.5*i+.28*Math.cos(f*2);
     g.beginPath();g.moveTo(x+.55,-.75);g.lineTo(x,0);g.lineTo(x+.55,.75);
     g.lineWidth=.15;g.strokeStyle='#ffe8ba';g.stroke();
    }
   }
   g.restore();
  }
  if(b.hp>0){
   // Keep the bar below the deck, away from occupants’ overhead labels.
   const mid=walkEnd-raftLength/2;
   g.fillStyle='#08151b';g.fillRect(mid-2.62,raftWidth+.95,5.24,.52);
   root.RemnantUI.drawHealthBar(g,b,mid-2.53,raftWidth+1.05,5.06,.32);
  }
  if(p>0&&p<1){
   g.save();g.globalAlpha=1-p;
   g.lineWidth=.1;g.strokeStyle='#fcffff';
   g.beginPath();g.moveTo(radius-1,-2.5);g.lineTo(radius+1,2.5);g.stroke();
   for(let i=0;i<58;i++){
    const x=radius+.18+i%11*.85+Math.sin(7*i)*p;
    const span=x>=raftStart?raftWidth:walkWidth;
    const y=span*.92*Math.cos(i*3.67)*(1+p*.22)-4*p*(1-p)*(1+i%4*.45);
    g.save();g.translate(x,y);g.rotate(6*p+i*8);
    g.fillStyle=i%4?'#c2f7ff':i%8?'#713f25':'#d5965b';
    g.fillRect(-.15,0,i%4?.38:1.1,i%4?.1:.23);g.restore();
   }
   g.restore();
  }
  g.restore();
 }
 g.restore();
}
function bridgeWarning(g,t,now,S,projection,actors,preview){
 const broken=t.bridges.find(b=>b.hp<=0&&now-b.brokeAt<1800);
 const danger=t.bridges.some(b=>b.hp<=b.maxhp*.4&&occupied(t,b,actors));
 const exposed=preview&&bridgeAt(t,preview)?.hp>0;
 if(!broken&&!danger&&!exposed)return;
 const text=broken?'CẦU '+(broken.sign<0?'TRÁI':'PHẢI')+' ĐÃ SẬP':danger?'CẦU SẮP SẬP  ·  VÀO SÂN TRÒN':'KẺ ĐỊCH CÓ THỂ ĐÁNH SẬP CẦU';
 g.save();g.scale(1,1/projection);g.translate(t.x*S,(t.y-radius+1.4)*S*projection);
 g.font='bold 19px "Be Vietnam Pro",sans-serif';g.textAlign='center';g.textBaseline='middle';
 const w=g.measureText(text).width/2+22;
 g.fillStyle='#390e0bf2';g.strokeStyle='#ffb269';g.lineWidth=1.5;
 g.beginPath();g.moveTo(-w-12,0);g.lineTo(-w,-18);g.lineTo(w,-18);g.lineTo(w+12,0);g.lineTo(w,18);g.lineTo(-w,18);g.closePath();g.fill();g.stroke();
 g.fillStyle='#ffebc2';g.fillText(text,0,1);g.restore();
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
 g.translate(4.36,0);g.rotate(-a-quarter/2);g.fillStyle='#fff6cb';g.font='bold .43px "Be Vietnam Pro",sans-serif';g.textAlign='center';g.fillText('!',0,.15);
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
// Use the same fixed canvas units as the combat sprites. Changing floor metres
// must not shrink the lighthouse, its health bar or its pointer target.
const lamp={width:138,height:181,top:147};
function towerHit(dx,dy,sample){
 const x=dx/lamp.width+.5,y=(dy+lamp.top)/lamp.height;
 if(x<0||y<0||x>=1||y>=1)return false;
 const im=texture('lamp'),alpha=im?.naturalWidth&&sample(im);
 if(!alpha)return Math.abs(x-.5)<(y>.65?.37:.2);
 const px=Math.floor(x*alpha.width),py=Math.floor(y*im.naturalHeight);
 return alpha.pixels[(py*alpha.width+px)*4+3]>=32;
}
function tower(g,t,now,S,selected,behind){
 const im=texture('lamp');if(!im?.naturalWidth||t.hp<=0)return;
 g.save();g.translate(t.x*S,t.y*S);g.scale(lamp.width/1.68,lamp.height/2.21);
 const still=root.RemnantActors.reduced(),f=still?0:now/280;
 if(selected){g.shadowBlur=12;g.shadowColor='#ffe692';}
 if(behind)g.globalAlpha=selected?.62:.38;
 g.drawImage(im,-.84,-lamp.top*2.21/lamp.height,1.68,2.21);
 g.shadowBlur=0;
 const glow=g.createRadialGradient(0,-1.16,0,0,-1.16,.58+.08*Math.sin(f));
 glow.addColorStop(0,'#fffde5');glow.addColorStop(.32,'#ffb41e9c');glow.addColorStop(1,'#ffa32300');
 g.fillStyle=glow;g.fillRect(-.72,-1.88,1.44,1.44);
 g.globalAlpha=1;
 g.fillStyle='#0a141b';g.fillRect(-.77,-2,1.54,.15);
 root.RemnantUI.drawHealthBar(g,t,-.74,-1.97,1.48,.09);
 g.font='bold 15px "Be Vietnam Pro",sans-serif';g.scale(1.68/lamp.width,2.21/lamp.height);g.textAlign='center';g.lineWidth=3;g.strokeStyle='#061222';g.fillStyle='#fff3cc';
 const label=Math.ceil(t.hp)+' / '+t.maxhp;
 g.strokeText(label,0,-lamp.top-23);g.fillText(label,0,-lamp.top-23);g.restore();
}
root.RemnantOrven={lamp,towerHit,scale,bridges,bridgeWarning,walkable,clip,bridgeAt,bridgeTarget,canStrike,bridgeStrike,center,radius,inside,sector,create,advance,extinguish,floor,ocean,surf,field,tower};
})(globalThis);
