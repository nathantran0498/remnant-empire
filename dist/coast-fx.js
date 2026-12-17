// Coastal portraits, fields and skill effects.
(function(root){
'use strict';
const types=['tideCrab','sandRay','reefSiren','ghostSailor','orven'],pi=Math.PI,tau=pi*2;
const index=u=>types.indexOf(u.foeType||u.species||u.archetype);
function portrait(u){
 const i=index(u);
 if(i===4||u.beacon)return '<svg class="actor-art actor-portrait foe-portrait" viewBox="0 0 288 288"><image href="assets/orven-'+(u.beacon?'lamp':'face')+'.webp" width="288" height="288"/></svg>';
 if(u.coastShell)return '<svg class="actor-art actor-portrait" viewBox="384 384 192 192"><image href="assets/skill-coast.webp" width="768" height="768"/></svg>';
 if(i<0)return '';
 return '<svg class="actor-art actor-portrait foe-portrait" data-actor-sheet="coast-faces" viewBox="'+i*192+' 0 192 192" preserveAspectRatio="xMidYMid slice"><image href="assets/coast-faces.webp" width="768" height="192"/></svg>';
}
function draw(g,u,x,y,h,now,m,shadow){
 if(u.sandDive)return true;
 root.RemnantCoastMotion.draw(g,u,x,y,h,now,m,shadow);
 const i=index(u);
 if(u.hp>0&&shadow&&(u.buffs?.['shield:tide']||(i===2||i===4)&&u.shield>0)){
  g.save();g.translate(x,y-h*.48);g.scale(h*.82,h*.69);
  const glass=g.createRadialGradient(0,0,.42,0,0,1);
  glass.addColorStop(0,'#19bcff08');glass.addColorStop(.88,i===2?'#f694ff82':'#4bcfff68');glass.addColorStop(1,'#abffffc4');
  dot(g,0,0,1,glass);ring(g,0,0,.98,'#056db6',.025);ring(g,0,0,.94,'#d9ffff',.04,3.52,4.95);
  g.restore();
 }
 return true;
}
const palettes=[['#a52e0a','#ff8e30','#fff4b5'],['#8a4008','#ffbb3c','#fff1ac'],['#872576','#ff87d9','#fff2fb'],['#014748','#17eebd','#d3fffa'],['#7c210a','#ffb442','#fff1b3']];
const water=['#005177','#37cfff','#e2ffff'];
function describe(skill,u){
 const id=skill?.copiedFromId||skill?.id;
 const i=id==='attack'?index(u):id?.startsWith('npc-')?types.indexOf(id.split('-')[1]):-1;
 if(i<0)return null;
 const key=id==='attack'?['clamp','tail','pearl','saber','cutlass'][i]:id.split('-').pop();
 const area=!!(skill.shape||skill.radius||['break','release','spike','resonate','dive','guard','echo'].includes(key));
 return {coast:key,row:i,style:'cast',skillId:skill.id,color:palettes[i][1],radius:skill.radius||0,range:skill.range||0,width:skill.width||1,angle:skill.angle,area,ground:area,self:skill.kind==='self'};
}
function ring(g,x,y,r,c,w,start=0,end=tau){
 g.beginPath();g.arc(x,y,Math.max(.001,r),start,end);g.lineWidth=w;g.strokeStyle=c;g.stroke();
}
function dot(g,x,y,r,c){g.beginPath();g.arc(x,y,r,0,tau);g.fillStyle=c;g.fill();}
function halo(g,x,y,r,c){
 const grad=g.createRadialGradient(x,y,0,x,y,r);
 grad.addColorStop(0,c+'ee');grad.addColorStop(.48,c+'73');grad.addColorStop(1,c+'00');g.fillStyle=grad;g.fillRect(x-r,y-r,r*2,r*2);
}
function foam(g,r,a,pal,k=1){
 ring(g,0,0,r,pal[0]+'98',.12*k);ring(g,0,0,r,pal[1],.062*k);
 for(let i=0;i<14;i++){
  const t=i*tau/14+a;
  ring(g,0,0,r*(1+.025*Math.cos(5*t+a)),pal[2],.029*k,t,t+.28);
  dot(g,Math.cos(t)*r,Math.sin(t)*r,.038*k,pal[2]);
 }
}
function shell(g,u,now,S){
 if(u.hp<=0)return;
 const im=root.RemnantTextures.get('world-texture-coast-skills');
 g.save();g.translate(u.x*S,u.y*S-19);halo(g,0,0,29,'#ff46dc');
 ring(g,0,0,17,'#ffe1ff',2);g.beginPath();g.arc(0,0,16,0,tau);g.clip();
 if(im?.naturalWidth)g.drawImage(im,384,384,192,192,-16,-16,32,32);
 g.restore();
}
function field(g,u,now,S){
 if(!u.hp||!(u.sandDive||u.coastShell||u.buffs?.['shield:tide']))return;
 const t=now*.001;
 g.save();g.translate(u.x*S,u.y*S);g.scale(S,S);
 if(u.sandDive){
  const d=u.sandDive;g.translate(d.x-u.x,d.y-u.y);g.rotate(Math.atan2(d.dy,d.dx));
  g.fillStyle='#6e260f59';g.strokeStyle='#fff2a1';g.lineWidth=.031;
  g.fillRect(0,-.5,4,1);g.strokeRect(0,-.5,4,1);
  for(let i=0;i<4;i++){const x=i+t%1;g.beginPath();g.moveTo(x-.18,-.23);g.lineTo(x,0);g.lineTo(x-.18,.23);g.stroke();}
  dot(g,0,0,.55,'#79431e');foam(g,.48,2*t,palettes[1],.66);
  ring(g,0,0,.29,'#45edff',.07,t*4,t*4+4);
 }else if(u.coastShell){
  dot(g,0,0,2,'#ad005930');foam(g,2,-t*.35,palettes[2],.61);
  ring(g,0,0,2-(t%1.5),'#fff2fbb5',.04);
 }else{
  dot(g,0,0,2.5,'#097bb523');foam(g,2.5,t*.3,water,.55);
 }
 g.restore();
}
// Bronze cutlass, spectral anchor, explosive shell and the captain's lantern.
function captain(g,e,p,cast,flight){
 const k=e.coast,a=e.a,b=e.b,dir=Math.atan2(b.y-a.y,b.x-a.x),side=b.x<a.x?-1:1;
 const gold=['#783010','#ffac32','#fff9ce'],sea=['#054865','#42ebdb','#d8fff2'];
 if(cast){
  const x=a.x+side*.35,y=a.y-1.14;
  halo(g,x,y,.24+.54*p,gold[1]);
  for(let i=0;i<8;i++){
   const z=i*pi/4+p*3,r=.72*(1-p);
   dot(g,x+Math.cos(z)*r,y+Math.sin(z)*r,.045,gold[2]);
  }
 }else if(k==='anchor'){
  g.translate(a.x,a.y);g.rotate(dir);
  const h=e.angle/2,r=e.range,R=r*(flight?p:1-p);
  g.beginPath();g.moveTo(0,0);g.arc(0,0,r,-h,h);g.closePath();
  g.fillStyle='#23ccb435';g.fill();g.clip();
  for(let i=0;i<4;i++)ring(g,0,0,Math.max(.02,R-.09*i),sea[i%3],.044,-h,h);
  for(const z of [-.5,0,.5]){
   g.save();g.rotate(z);
   for(let j=.15;j<R-.22;j+=.18){
    g.beginPath();g.ellipse(j,0,.115,.047,0,0,tau);g.strokeStyle='#fce6a7';g.lineWidth=.026;g.stroke();
   }
   g.translate(Math.max(0,R-.37),0);
   ring(g,-.24,0,.084,'#e1fff7',.036);
   g.strokeStyle='#fff6d5';g.lineWidth=.067;g.beginPath();
   g.moveTo(-.18,0);g.lineTo(.24,0);g.moveTo(-.08,-.17);g.lineTo(-.08,.17);
   g.moveTo(.09,-.32);g.quadraticCurveTo(.42,0,.09,.32);g.stroke();g.restore();
  }
 }else if(k==='salvo'&&flight){
  for(let i=14;i>=0;i--){
   const f=Math.max(0,p-i*.012),x=a.x+(b.x-a.x)*f,y=a.y+(b.y-a.y)*f-(1-f)*1.15-Math.sin(pi*f)*1.2;
   halo(g,x,y,(16-i)*.025,gold[1]);dot(g,x,y,.157-i*.01,i?gold[2]:'#442213');
  }
 }else if(k==='cutlass'){
  if(flight){
   g.translate(a.x,a.y-.86);g.rotate(dir);
   for(let i=0;i<6;i++)ring(g,0,0,1.52-i*.063,gold[i%3],.065,-1.2+p*1.4,2.55*p-.91);
  }else{
   g.translate(b.x,b.y-.76);halo(g,0,0,.55,gold[1]);
   for(let i=0;i<14;i++){g.rotate(2.4);g.fillStyle=gold[2];g.fillRect(.08+p*.75,0,.34*(1-p),.029);}
  }
 }else{
  const lantern=k==='lantern',x=lantern?a.x:b.x,y=lantern?a.y:b.y;
  g.translate(x,y);
  const r=lantern ? .96 : e.radius;
  halo(g,0,0,r*(1.12-p*.45),lantern?sea[1]:gold[1]);
  foam(g,r*(1-(1-p)**4),p*3,lantern?sea:gold);
  for(let i=0;i<32;i++){
   g.rotate(2.4);const f=((i%5)*.15+p*.87)%1;
   g.fillStyle=gold[2];g.fillRect(r*(lantern?1-f:f),0,r*.12,.023);
  }
 }
}
function render(g,e,p,S,reduced){
 const key=e.coast,cast=e.phase==='cast',flight=e.phase==='travel',hit=!cast&&!flight;
 const pal=['guard','undertow','release','break','pearl'].includes(key)?water:palettes[e.row];
 const dx=e.b.x-e.a.x,dy=e.b.y-e.a.y,a=Math.atan2(dy,dx),d=Math.hypot(dx,dy);
 const t=1-(1-p)**2,glint=Math.sin(pi*p),cx=e.a.x,cy=e.a.y,tx=e.b.x,ty=e.b.y;
 g.save();g.scale(S,S);g.lineCap='round';g.globalAlpha=Math.min(1,p*12,(1-p)*4);
 if(reduced){ring(g,tx,ty,e.radius||.48,pal[1],.06);g.restore();return;}
 if(e.row===4){captain(g,e,p,cast,flight);g.restore();return;}
 if(cast){
  g.translate(cx,cy-.53);halo(g,0,0,.48*t,pal[1]);
  for(let i=0;i<3;i++){const th=i*tau/3+t*3;ring(g,0,0,.67-.4*t,pal[2],.04,th,th+1.2);}
 }else if(key==='steal'||(flight&&['pearl','shell','song'].includes(key))){
  const back=key==='steal';
  for(let i=12;i>=0;i--){
   const z=Math.max(0,p-i*.023),f=back?1-z:z;
   const x=cx+f*dx,y=cy+f*dy-.6-.49*Math.sin(pi*f),k=1-i/13;
   if(back){
    for(const side of [-1,1]){
     const bend=y+side*.21*Math.sin(z*pi*3+i*.14);
     dot(g,x,bend,.068*k,pal[0]);dot(g,x,bend,.035*k,pal[2]);
    }
   }
   halo(g,x,y,.27*k,pal[1]);dot(g,x,y,.106*k,pal[2]);
   if(i%4===0)ring(g,x,y,.22*k,pal[2],.018);
  }
 }else if(['undertow','sand','wave','spike'].includes(key)){
  g.translate(cx,cy);g.rotate(a);
  const cone=key==='undertow'||key==='sand',r=key==='spike'?d:e.range,half=cone?e.angle/2:0;
  if(cone){
   g.beginPath();g.moveTo(0,0);g.arc(0,0,r,-half,half);g.closePath();g.fillStyle=pal[0]+'48';g.fill();g.clip();
   for(let i=0;i<5;i++){
    const x=((key==='undertow'?1-p:p)+i/5)%1*r;
    ring(g,0,0,x,pal[0],.16);ring(g,0,0,x,pal[1],.102);ring(g,0,0,x+.04,pal[2],.036);
   }
  }else{
   const x=r*(flight?p:Math.min(1,1.7*p));
   for(let i=0;i<3;i++){const y=(i-1)*.31;g.beginPath();g.moveTo(0,y);g.quadraticCurveTo(x*.65,y+.18,x,y);g.strokeStyle=pal[0];g.lineWidth=.16;g.stroke();g.strokeStyle=pal[1];g.lineWidth=.094;g.stroke();g.strokeStyle=pal[2];g.lineWidth=.028;g.stroke();}
   ring(g,x-.44,0,.6,pal[2],.084,-1,1);
  }
  for(let i=0;i<32;i++){
   const u=(i*.618+p)%1*r,v=Math.sin(74*i+3*p)*(cone?u*.68:.48);
   dot(g,u,v,.015+.031*(i%4)/4,pal[i%3]);
  }
 }else if(['clamp','crush','saber','tail','rend'].includes(key)){
  g.translate(tx,ty-.55);g.rotate(a);
  if(flight){
   for(const side of key==='clamp'||key==='rend'?[1,-1]:[1]){
    g.save();g.scale(1,side);
    const angle=-2.3+2*t,span=1.3*glint;
    for(const [width,col] of [[.22,pal[0]],[.135,pal[1]],[.05,pal[2]]])ring(g,-.58,0,.8,col,width,angle-span,angle+.76);
    g.restore();
   }
  }else{
   halo(g,0,0,.8*glint,pal[1]);
   for(let i=0;i<15;i++){
    const th=i*2.4,r=(.4+.36*(i%3))*t;
    g.save();g.rotate(th);g.fillStyle=pal[1+i%2];g.fillRect(r,-.02,.4*(1-p),.043);g.restore();
   }
  }
 }else{
  const local=['guard','break','release','echo','dive'].includes(key);
  g.translate(local?cx:tx,local?cy:ty-(e.area?0:.58));
  const r=['break','release'].includes(key)?2.5:key==='resonate'?2:key==='song'?1.5:key==='shell'?.42:.79;
  halo(g,0,0,r*1.1*glint,pal[1]);
  const waves=key==='break'?4:key==='release'?2:3;
  for(let i=0;i<waves;i++){
   const z=Math.max(0,(p-.1*i)/(1-.1*i));
   const f=key==='dive'?1-z:1-(1-z)**2;
   foam(g,.03+(r-.03)*f,z*1.3+i,pal,key==='break'?1.35:.76);
  }
  if(key==='break'){
   for(let i=0;i<18;i++){
    const th=i*2.4,span=.63+t*(.7+.91*(i%4)/3);
    g.save();g.translate(span*Math.cos(th),span*Math.sin(th)-.8*glint);
    g.rotate(th+p*5);g.beginPath();g.moveTo(0,-.11);g.lineTo(.11,.07);g.lineTo(-.065,.18);g.closePath();
    g.fillStyle=pal[1];g.fill();g.strokeStyle='white';g.lineWidth=.019;g.stroke();g.restore();
   }
  }
  if(hit)for(let i=0;i<36;i++){
   const th=2.4*i,z=r*t*(.61+.39*Math.sin(i*3)**2);
   dot(g,z*Math.cos(th),z*Math.sin(th)-glint*(i%5)*.092,.034+.011*(i%3),pal[2]);
  }
 }
 g.restore();
}
root.RemnantCoastFX={has:u=>index(u)>=0,draw,portrait,field,shell,describe,render};
})(globalThis);
