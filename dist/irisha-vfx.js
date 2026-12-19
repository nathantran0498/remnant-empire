(function(root){
'use strict';
// Foxfire uses a rose outer flame, tangerine body and a hot ivory thread.
const pink='#ff397e',coral='#ff7541',gold='#ffcb70',cream='#fff6ca',rose='#ff98a2';
const pi=Math.PI,tau=pi*2,{cos,sin}=Math,cap=x=>Math.min(1,Math.max(0,x));
const statuses=new Set(['foxFire','foxCharm','foxSteps','foxSpirit','foxFocus','foxBlessing','foxAura']);
function describe(k){
 const foxId=k.id==='attack'?'attack':k.id.slice(7),area=!!(k.shape||k.radius);
 return {foxId,skillId:k.id,style:'fox-'+foxId,color:coral,passive:k.activation==='passive',
  shape:k.shape,range:k.range||0,length:k.length||k.range,width:k.width,angle:k.angle,radius:k.radius||0,
  area,ground:area,self:k.kind==='self'||k.kind==='buff'};
}
function status(type){
 return {foxId:type,statusType:type,style:'fox-mark',color:pink,self:true,area:false,ground:false};
}
function duration(e,phase){
 const id=e.foxId;
 if(e.foxTick)return 570;
 if(phase==='impact')return e.statusType||id==='attack'?470:id==='claw'||id==='vortex'?970:e.area?820:600;
 if(phase==='recover')return 240;
 if(phase==='siphon')return 820;
 if(phase==='cast')return id==='claw'||id==='vortex'?440:id==='attack'||id==='blink'?240:320;
 return id==='blink'?300:id==='attack'||id==='line'?350:id==='claw'||id==='vortex'?540:430;
}
function gradient(g,x,y,X,Y,...colors){
 const grad=g.createLinearGradient(x,y,X,Y);
 colors.forEach((c,i)=>grad.addColorStop(i/(colors.length-1),c));return grad;
}
function glow(g,x,y,r,c,alpha=1){
 const fill=g.createRadialGradient(x,y,0,x,y,r);
 fill.addColorStop(0,c);fill.addColorStop(.38,c+'66');fill.addColorStop(1,c+'00');
 g.save();g.globalCompositeOperation='screen';g.globalAlpha*=alpha;g.fillStyle=fill;g.fillRect(x-r,y-r,r*2,r*2);g.restore();
}
function stroke(g,c,w){
 g.lineWidth=w;g.strokeStyle=c;g.stroke();
}
function arc(g,r,c,w,a=0,b=tau){
 g.beginPath();g.arc(0,0,r,a,b);stroke(g,c,w);
}
function star(g,x,y,r,c=cream){
 g.save();g.translate(x,y);g.fillStyle=c;g.beginPath();
 for(let i=0;i<4;i++){g.lineTo(0,-r);g.quadraticCurveTo(0,0,r,0);g.rotate(pi/2);}
 g.fill();g.restore();
}
// Tapered flame trails. Each path is drawn from the tip to the root.
function silk(g,path,head,span,width,c=pink){
 const lo=Math.max(0,head-span),hi=Math.min(1,head);
 if(hi<=lo)return;
 const pts=[];
 for(let i=0;i<=18;i++)pts.push(path(hi+(lo-hi)*i/18));
 const [x,y]=pts[0],[u,v]=pts[18];
 g.save();g.lineJoin='round';g.lineCap='round';g.beginPath();
 for(const [X,Y] of pts)g.lineTo(X,Y);
 stroke(g,gradient(g,x,y,u,v,c+'55',c+'22',c+'00'),width*2.1);
 // Paired edges taper to the tip rather than terminating in a round cap.
 g.beginPath();
 for(const side of [1,-1])for(let i=0;i<=18;i++){
  const j=side===1?i:18-i,[a,b]=pts[j],[m,n]=pts[Math.max(0,j-1)],[h,k]=pts[Math.min(18,j+1)];
  const dx=h-m,dy=k-n,w=side*width*.76*sin(pi*j/18)**.68/(Math.hypot(dx,dy)||1);
  g.lineTo(a-w*dy,b+w*dx);
 }
 g.fillStyle=gradient(g,x,y,u,v,gold,c,c+'00');g.fill();
 g.beginPath();for(const [a,b] of pts)g.lineTo(a,b);
 stroke(g,gradient(g,x,y,u,v,cream,gold+'be',rose+'00'),Math.max(1,width*.23));
 g.restore();
}
function flame(g,x,y,r,p){
 g.save();g.translate(x,y);g.scale(r,r);
 const k=.38*sin(p*9);
 g.beginPath();g.moveTo(0,1);g.bezierCurveTo(-1.45,.7,-.87,-.5,-.95,-.85);
 g.quadraticCurveTo(-.65,-.36,-.5,-.48);g.bezierCurveTo(-.85,-1.14,.3+k,-1.6,k,-2.2);
 g.bezierCurveTo(1+k,-1.46,.25,-.62,.62,-.28);g.lineTo(.88,-.75);
 g.quadraticCurveTo(1.36,.85,0,1);
 g.fillStyle=gradient(g,0,-2,0,1,pink,coral,gold);g.fill();stroke(g,'#ffcca1',.09);
 g.beginPath();g.moveTo(0,-1.13);g.bezierCurveTo(-.28,-.36,-1,.46,0,.85);
 g.bezierCurveTo(.84,.54,.26,-.42,0,-1.13);g.fillStyle=cream;g.fill();g.restore();
}
function mask(g,x,y,r){
 g.save();g.translate(x,y);g.scale(r,r);g.lineJoin='round';
 g.beginPath();g.moveTo(-1,-1);g.lineTo(-.25,-.58);g.lineTo(.25,-.58);g.lineTo(1,-1);
 g.lineTo(.82,-.04);g.lineTo(.98,.22);g.quadraticCurveTo(.52,.32,0,.95);
 g.quadraticCurveTo(-.55,.32,-.98,.22);g.lineTo(-.82,-.04);g.closePath();
 g.fillStyle=gradient(g,0,-1,0,1,'#991245',pink,coral);g.fill();stroke(g,gold,.13);
 for(const side of [-1,1]){
  g.save();g.scale(side,1);g.fillStyle=cream;g.beginPath();g.moveTo(.15,.23);
  g.quadraticCurveTo(.53,.26,.68,-.15);g.quadraticCurveTo(.33,-.12,.15,.23);g.fill();g.restore();
 }
 star(g,0,-.25,.3);g.restore();
}
function heart(g,x,y,r){
 g.save();g.translate(x,y);g.scale(r,r);
 g.beginPath();g.moveTo(0,1);g.bezierCurveTo(-2,-.18,-.7,-1.5,0,-.55);
 g.bezierCurveTo(.7,-1.5,2,-.18,0,1);g.fillStyle=pink;g.fill();stroke(g,cream,.16);g.restore();
}
function embers(g,p,r,n=18,rise=0){
 for(let i=0;i<n;i++){
  const t=cap(p*1.3-(i%5)*.075),a=i*2.4+.46*t,d=r*(.3+(i%7)*.1)*(1-(1-t)**3);
  const x=d*cos(a),y=d*sin(a)-rise*t;
  star(g,x,y,(2+i%5)*sin(pi*t),i%3?cream:rose);
 }
}
// A ring of lotus petals with counter-rotating broken gold rails.
function lotus(g,r,p,n){
 glow(g,0,0,r,pink,.55);
 arc(g,r,pink+'66',6);arc(g,r,gold,1.4);arc(g,r*.92,rose,1);
 g.save();g.rotate(.53*p);
 for(let j=0;j<n;j++){
  g.rotate(tau/n);const w=r*2.4/n;
  g.beginPath();g.moveTo(0,-r*.25);g.bezierCurveTo(-w,-r*.55,-w,-r*.66,0,-r*.88);
  g.bezierCurveTo(w,-r*.66,w,-r*.55,0,-r*.25);
  g.fillStyle=gradient(g,0,0,0,-r,pink+'00',pink+'66',coral+'c0');g.fill();stroke(g,gold+'cf',1.1);
  star(g,0,-r*.92,4+j%3);
 }
 g.restore();g.save();g.rotate(-p);
 for(let j=0;j<4;j++){g.rotate(pi/2);arc(g,r*.78,cream,2,0,1.1);star(g,r*.78,0,6);}
 g.restore();
}
// Follow the orb painted in the moving palm, including the rear atlas and facing.
function palm(e,t){
 const u=e.foxCaster,art=root.RemnantActors,h=u&&art?80*art.heightFor(u):80;
 const f=u?.companionId==='irisha'&&art?.layout(u,0,0,h,t);
 const hand=f?.parts?.find(part=>part.name==='palm');
 if(!hand)return [0,-.67*h];
 const [a,b,dx,dy]=hand.pose,X=u.fxRear?269:284,Y=81,m=f.m;
 const x=(a*X-b*Y+dx-f.pivot)*f.scale*(m.scaleX||1),y=(b*X+a*Y+dy-f.baseline)*f.scale*(m.scaleY||1);
 return [m.offset*h/80+m.facing*(x*cos(m.lean)-y*sin(m.lean)),m.lift*h/80+x*sin(m.lean)+y*cos(m.lean)];
}
function charge(g,e,p){
 const [x,y]=palm(e,e.start+p*e.duration),r=e.foxId==='claw'?23:14;
 g.translate(x,y);glow(g,0,0,r*2.2,pink,p);glow(g,0,0,r,coral,p);
 g.rotate(p*2);
 for(let j=0;j<3;j++){
  g.rotate(tau/3);const d=r*(1.65-.9*p);
  arc(g,d,gold,1.1,.12,1.5);star(g,d,0,4*p);
 }
 star(g,0,0,r*p*.9);
}
function bolt(g,e,p,x,y){
 const id=e.foxId,[X,Y]=palm(e,e.start),tall=id==='vortex',heavy=id==='burst'||id==='claw';
 const endY=y-(tall?0:id==='steps'?5:39),bend=tall?112:heavy?42:15;
 const path=t=>[X+(x-X)*t,Y+(endY-Y)*t-bend*sin(t*pi)];
 const [u,v]=path(p),r=(heavy?18:tall?15:9)*(1+.12*sin(p*15));
 for(const s of [-1,1]){
  silk(g,t=>{const [a,b]=path(t);return [a,b+s*(heavy?18:10)*sin(9*t)*sin(pi*t)];},p,.46,4,s===1?pink:coral);
 }
 silk(g,path,p,.65,r*.9);glow(g,u,v,3*r,pink);glow(g,u,v,1.6*r,coral);
 if(id==='charm')heart(g,u,v,10);
 else if(heavy){
  for(const side of [-1,1]){
   silk(g,t=>[u+(X>u?1:-1)*r*(1-t)*2.25,v+side*r*(sin(pi*t)+.6*(1-t))],1,1,6);
  }
  if(id==='claw')mask(g,u,v,r);
  else flame(g,u,v,.84*r,p);
 }
 else flame(g,u,v,r*.68,p);
 star(g,u,v,r*.6);
}
// Healing is emitted only by successful restores. Self-heals curl up from the feet.
function healing(g,p,x,y){
 const loop=Math.hypot(x,y)<5;
 const path=t=>[x*t+(loop?28*sin(t*tau):0),y*t-(loop?3+46*t:29+38*sin(t*pi))];
 for(const s of [-1,1]){
  silk(g,t=>{const [u,v]=path(t);return [u+s*5*sin(t*10),v+s*9*sin(t*9)];},p*1.46,.46,3,s===1?pink:coral);
 }
 silk(g,path,p*1.46,.59,6,coral);
 const t=cap(p*1.46),[u,v]=path(t);
 for(let i=0;i<7;i++){
  const q=t-i*.046;if(q<0)break;
  const [a,b]=path(q);star(g,a+6*cos(i*3),b+9*sin(i*4+p*9),3*sin(pi*q),i%2?gold:rose);
 }
 glow(g,u,v,30,pink);glow(g,u,v,18,coral);star(g,u,v,8);
 if(t===1){
  g.translate(x,y-34);const q=(p*1.46-1)/.46;
  glow(g,0,0,43,coral,.9);embers(g,q,26,12,25);
  g.fillStyle=cream;g.fillRect(-8,-2,16,4);g.fillRect(-2,-8,4,16);
 }
}
function fan(g,e,p,S,travel){
 const r=e.length*S*(travel?.24+.76*p:1),a=e.angle/2;
 g.rotate(Math.atan2(e.b.y-e.a.y,e.b.x-e.a.x));
 g.beginPath();g.moveTo(0,0);g.arc(0,0,r,-a,a);g.closePath();
 g.fillStyle=gradient(g,0,0,r,0,pink+'00',pink+'99',coral+'60');g.fill();
 stroke(g,gold,1.3);g.clip();
 for(let i=-4;i<=4;i++){
  const angle=i*a/4.45;
  g.save();g.rotate(angle);
  const path=t=>[r*t,sin(t*7-p*4)*r*.06*t];
  silk(g,path,1,1,r*.082,i%2?pink:coral);
  if(!travel)star(g,r*.94,0,8*Math.abs(sin(pi*p)));
  g.restore();
 }
}
function field(g,e,p,S){
 const id=e.foxId,r=e.radius*S;
 if(id==='line'){
  g.rotate(Math.atan2(e.b.y-e.a.y,e.b.x-e.a.x));
  const w=e.width*S/2,d=e.range*S;
  g.fillStyle=gradient(g,0,-w,0,w,pink+'00',coral+'ba',pink+'00');g.fillRect(0,-w,d,2*w);
  for(let j=-2;j<=2;j++)silk(g,t=>[d*t,w*(.39*j+.16*sin(7*t+5*p))],1,.94,4);
  g.translate(d,0);embers(g,p,w,11);return;
 }
 if(id==='fan')return fan(g,e,p+1,S,false);
 const center=id==='burst'||id==='vortex';
 if(center)g.translate((e.b.x-e.a.x)*S,(e.b.y-e.a.y)*S);
 const q=cap(p*3),bloom=1-(1-q)**3;
 glow(g,0,0,r*bloom+1,coral,.9);
 if(id==='warmth'||id==='souls')lotus(g,r,1+p,id==='souls'?9:6);
 else{
  arc(g,r*bloom,gold,2);arc(g,r,pink+'b0',3);
  for(let i=0;i<9;i++){
   g.rotate(tau/9);
   const vortex=id==='vortex',start=i%2*.055;
   const path=t=>{
    const d=r*(vortex?1-t:t),a=t*(vortex?2.9:1.3)+p*(vortex?1.6:.48);
    return [d*cos(a),d*sin(a)];
   };
   silk(g,path,(p-start)*1.66,.76,12,i%2?pink:coral);
   if(!vortex)star(g,r*bloom,0,9*(1-p));
  }
  if(id==='vortex'){
   glow(g,0,0,r*.5,pink);mask(g,0,0,25*sin(pi*p));
  }
 }
 embers(g,p,r,30);
}
function claw(g,p){
 // Three staggered arcs rake through the target before the fox seal opens.
 for(let i=-1;i<=1;i++){
  const t=cap((p-.07*(i+1))*2.15);
  const path=q=>[49-92*q+i*13-21*sin(pi*q),-55+113*q+i*6];
  silk(g,path,t+.56*cap((p-.62)*2.7),1,10,i?pink:coral);
  const [x,y]=path(t);
  star(g,x,y,14*sin(pi*t));
 }
 const b=cap((p-.3)/.7);
 if(b>0){
  glow(g,0,0,66,coral,1-b);
  g.save();g.translate(0,-16*b);g.globalAlpha*=sin(pi*b);
  mask(g,0,0,20+12*b);g.restore();embers(g,b,75,28);
 }
}
function hit(g,e,p){
 const id=e.foxId,feet=id==='steps'||id==='foxSteps',support=id==='blessing'||id==='blink';
 g.translate(0,feet?-4:-37);
 if(id==='claw')return claw(g,p);
 const size=e.statusType?16:id==='attack'?21:32;
 glow(g,0,0,size*1.8,pink);glow(g,0,0,size,coral);
 if(support){
  for(const s of [-1,1])silk(g,t=>[s*31*sin(pi*t),36-84*t],p*1.6,.6,6,s===1?coral:pink);
  star(g,0,-39*p,12);
 }else if(id==='charm'||id==='foxCharm'){
  for(const i of [-1,0,1])heart(g,i*22*p,-p*(i?22:38),6+4*(1-p));
 }else if(feet){
  for(let i=-1;i<=1;i++)flame(g,i*12,0,5+5*sin(pi*p+i*.45),p+i);
 }else if(id==='attack'){
  flame(g,0,-8*p,size*.42,p);
 }else star(g,0,0,16,cream,6);
 embers(g,p,size*1.35,e.statusType?7:16,18);
}
// Both the persistent mark and its short flare use the same shoulder socket.
// A hit refreshes the mark. Only a damage tick lights the full plume.
function markPosition(g,w,h,time){
 g.translate(-w*.86,-.62*h+sin(time*5)*1.2);
}
function flare(g,e,p,S){
 const u=e.recipient,now=e.start+p*e.duration;
 const box=root.RemnantVFX.statusGeometry(u,now,S);
 g.translate(box.x-u.x*S,box.y-u.y*S);g.scale(box.scale,box.scale);
 markPosition(g,Math.min(29,box.w*.44),box.h,now/1300);
 const surge=sin(pi*Math.pow(p,.47))**1.5;
 g.globalAlpha*=surge;
 glow(g,0,0,(e.foxTick?29:12)*surge+.1,pink);
 if(e.foxTick){
  for(const side of [-1,1])flame(g,side*6*surge,-2,4*surge,p+side);
  flame(g,0,-3-3*surge,3.7+6.2*surge,p);
  mask(g,0,0,4.5+1.8*surge);
  embers(g,p,16,10,18);
 }else star(g,0,0,8*surge);
}
function render(g,e,p,S,still){
 if(e.passive)return;
 const x=(e.b.x-e.a.x)*S,y=(e.b.y-e.a.y)*S;
 g.save();g.translate(e.a.x*S,e.a.y*S);
 if(e.foxId==='foxFire'&&e.recipient){
  if(!still){g.translate(x,y);flare(g,e,p,S);}
  g.restore();return;
 }
 if(still){
  if(e.phase==='impact'||e.phase==='siphon'){
   if(e.area)field(g,e,.48,S);
   else{g.translate(x,y-34);star(g,0,0,10,cream);glow(g,0,0,22,coral);}
  }
  g.restore();return;
 }
 const id=e.foxId;
 if(e.phase==='cast')charge(g,e,p);
 else if(e.phase==='transit'){
  g.globalAlpha*=sin(pi*p);
  for(const s of [-1,1])silk(g,t=>[x*t,y*t-32+s*18*sin(7*t)],p,.78,10,s===1?pink:coral);
  mask(g,p*x,p*y-32,14);
 }else if(e.phase==='travel'){
  if(id==='fan')fan(g,e,p,S,true);
  else if(id==='warmth'||id==='souls'){
   g.globalAlpha*=cap(p*2);lotus(g,e.radius*S*(.05+.95*p),p,id==='souls'?9:6);
  }else if(id==='blink'){
   g.translate(0,-36);glow(g,0,0,46,pink,sin(pi*p));embers(g,p,33,15,21);
  }else bolt(g,e,p,x,y);
 }else{
  g.globalAlpha*=cap((1-p)*2.3);
  if(id==='heal')healing(g,p,x,y);
  else if(e.area)field(g,e,p,S);
  else{g.translate(x,y);hit(g,e,p);}
 }
 g.restore();
}
function aura(g,u,time,S){
 const r=root.RemnantIrisha.auraRadius*S;
 g.save();g.translate(u.x*S,u.y*S);g.rotate(time*.14);
 arc(g,r,rose+'49',1);
 for(let i=0;i<6;i++){
  g.rotate(pi/3);arc(g,r,coral+'97',1.6,0,.26);
  star(g,r,0,4+sin(time*3+i),gold+'c9');
 }
 g.restore();
}
function body(g,box,type,e,time){
 const w=Math.min(29,box.w*.44),h=box.h,bob=sin(time*5)*1.6;
 g.save();g.translate(box.x,box.y);g.scale(box.scale,box.scale);
 if(type==='foxFire'){
  markPosition(g,w,h,time);glow(g,0,0,9,pink,.72);
  flame(g,0,-2.5,3.7,time);mask(g,0,0,4.5);
 }else if(type==='foxSteps'){
  for(const s of [-1,1])flame(g,s*10,-4,3.5+.55*s*bob,time+s);
 }else if(type==='foxCharm')heart(g,w,-h*.74+bob,7);
 else if(type==='foxBlessing'){
  for(const s of [-1,1]){star(g,s*w,-.57*h+bob,7,gold);star(g,s*(w+3),-.43*h-bob,3,cream);}
 }else if(type==='foxAura'){
  g.translate(-w,-.25*h);glow(g,0,0,10,coral);heart(g,0,0,4);
 }else if(type==='foxSpirit'){
  const n=Math.min(3,e.stacks||1);
  for(let j=0;j<n;j++){
   const x=(j-1)*10,y=-.27*h+Math.abs(j-1)*3+bob;
   glow(g,x,y,10,n===3?pink:coral);flame(g,x,y,n===3?3.9:3,time+j);
  }
 }else if(type==='foxFocus'){
  g.translate(w,-.48*h);glow(g,0,0,15,pink);
  arc(g,8,gold,1.3);g.font='bold 11px "Be Vietnam Pro",sans-serif';g.textAlign='center';
  g.fillStyle='#501333';g.fill();g.fillStyle=cream;g.fillText(String(e.stacks||1),0,4);
 }
 g.restore();
}
root.RemnantFoxArt={describe,statuses,status,duration,render,aura,body};
})(globalThis);
