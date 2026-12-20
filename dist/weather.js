// Exploration only. The server clock drives daylight, the existing frame drives motion.
(function(root){
'use strict';
const weather={irrowa:'rain',taxorr:'mist','west-relay':'mist',mawles:'petals','south-outskirts':'leaves',tebacia:'petals',frontier:'sand',veyrath:'sand'};
const options={weather:true,dayNight:true};
function configure({weather,dayNight}){
 options.weather=weather!==false;
 options.dayNight=dayNight!==false;
}
const clamp=n=>Math.max(0,Math.min(1,n));
const wrap=(n,m)=>n-m*Math.floor(n/m);
const hour=ms=>wrap(ms/3600000+7,24);
function smooth(n){n=clamp(n);return n*n*(3-2*n);}
function daylight(h){
 const dawn=smooth((h-5)/2),dusk=smooth((h-17)/2);
 return {hour:h,night:1-dawn+dusk,lamps:1-smooth((h-5.4)/.9)+smooth((h-17.6)/.9),
  sunrise:4*dawn*(1-dawn),sunset:4*dusk*(1-dusk)};
}
function surface(w,h){
 const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d');
}
// A single small colour plate replaces the old full-size radial vignette.
// Its colours only change during twilight, at most once per server minute.
function sky(s,w,h){
 const g=s.sky||(s.sky=surface(224,128)),{night,sunrise,sunset}=s.sun;
 g.clearRect(0,0,224,128);
 if(night){
  g.globalAlpha=night;
  const blue=g.createLinearGradient(0,0,30,128);
  blue.addColorStop(0,'#10235782');blue.addColorStop(1,'#040f3290');
  g.fillStyle=blue;g.fillRect(0,0,224,128);
 }
 if(sunrise||sunset){
  g.globalAlpha=sunrise+sunset;
  const sun=g.createLinearGradient(sunrise?0:224,0,sunrise?224:0,94);
  sun.addColorStop(0,sunrise?'#ffdc8e99':'#ff943396');
  sun.addColorStop(.48,sunrise?'#ffb68342':'#f969453f');
  sun.addColorStop(1,sunrise?'#b57fad28':'#7b346449');
  g.fillStyle=sun;g.fillRect(0,0,224,128);
 }
 g.globalAlpha=1;
 const tint=s.kind==='rain'?'#447ab020':s.kind==='mist'?'#ccedeb18':s.kind==='sand'?'#e896402b':null;
 if(tint){g.fillStyle=tint;g.fillRect(0,0,224,128);}
 if(!s.baked||night){
  const r=Math.min(w,h),edge=Math.max(w,h)*.7;
  g.save();g.scale(224/w,128/h);
  const v=g.createRadialGradient(w/2,h/2,r*.25,w/2,h/2,edge);
  v.addColorStop(0,'#07122200');v.addColorStop(1,s.baked?'#04102c66':s.kind==='petals'?'#29482a33':'#08152485');
  if(s.baked)g.globalAlpha=night;
  g.fillStyle=v;g.fillRect(0,0,w,h);g.restore();
 }
 s.w=w;s.h=h;s.dirty=false;s.bankFrame=-1;s.litFrame=-1;
}
function glow(g,x,y,w,h,center,mid){
 g.save();g.translate(x,y);g.scale(w,h);
 const grad=g.createRadialGradient(0,0,0,0,0,1);
 grad.addColorStop(0,center);grad.addColorStop(.39,mid);grad.addColorStop(1,'#ff8c2300');
 g.fillStyle=grad;g.fillRect(-1,-1,2,2);g.restore();
}
const halos=new Map();
function halo(type){
 if(halos.has(type))return halos.get(type);
 const street=type==='street',lamp=street||type==='village',glass=type==='glass';
 const g=surface(192,192),d=street?1.82:lamp?1.075:1.09;
 g.translate(96,68);g.scale(48,48);
 if(type==='torch'){
  glow(g,0,1.15,1.95,.73,'#ffb84798','#ff7e232f');
  glow(g,0,0,1.69,1.4,'#ff912680','#ff6b153d');
  glow(g,0,0,.48,.65,'#fff6aaad','#ffad2c61');
  halos.set(type,g.canvas);return g.canvas;
 }
 if(type==='towerDoor'){
  // The entrance faces southwest. Keep the light on the arched doors and fan it down the steps.
  glow(g,0,0,1.58,1.39,'#ffca60cb','#fa862970');
  for(const x of [-.18,.18])glow(g,x,0,.25,.62,'#ffffd6','#ffdf76cc');
  g.save();g.transform(1,.29,-.63,1,0,.38);
  const spill=g.createLinearGradient(0,0,0,1.76);
  spill.addColorStop(0,'#ffefabde');spill.addColorStop(.42,'#ffbf5389');spill.addColorStop(1,'#ff982300');
  g.fillStyle=spill;
  for(let i=0;i<9;i++){
   g.globalAlpha=.095;
   g.beginPath();g.moveTo(-.24-i*.022,0);g.lineTo(.24+i*.022,0);
   g.lineTo(.59+i*.071,1.76);g.lineTo(-.59-i*.071,1.76);g.fill();
  }
  g.globalAlpha=1;
  glow(g,0,.5,1,.59,'#ffdb6994','#ffac4839');
  g.restore();
  halos.set(type,g.canvas);return g.canvas;
 }
 if(type==='towerGlass'||type==='towerCrystal'){
  const crystal=type==='towerCrystal';
  glow(g,0,0,crystal?1.96:1.03,1.4,'#95faffb8','#16ccff50');
  glow(g,0,0,crystal?.56:.17,crystal?1.3:.66,'#efffffef','#6eefffcc');
  halos.set(type,g.canvas);return g.canvas;
 }
 if(type==='beacon'){
  // Follow the lantern room's painted panes, leaving the balcony and roof dark.
  glow(g,0,0,1.99,1.34,'#ffb54c69','#ffae392e');
  for(const x of [-.85,0,.85]){
   glow(g,x,0,x===0 ? .59 : .42,.68,'#ffce65e6','#ffae3891');
   glow(g,x,0,.32,.37,'#fff4bfed','#ffe59c80');
  }
  halos.set(type,g.canvas);return g.canvas;
 }
 if(type==='hearth'){
  glow(g,0,0,2,1.04,'#ffb0498f','#ff8b2534');
  glow(g,0,-.43,.95,.93,'#ffcb6b97','#ff742523');
  halos.set(type,g.canvas);return g.canvas;
 }
 glow(g,0,d,1.98,.56,lamp?'#ffbf568c':'#ffb2515c','#ffac3635');
 const ray=g.createLinearGradient(0,0,0,d+.18);
 ray.addColorStop(0,'#ffcf6c35');ray.addColorStop(1,'#ffb34700');
 g.fillStyle=ray;g.beginPath();g.moveTo(-.12,0);g.lineTo(.12,0);g.lineTo(1.1,d+.15);g.lineTo(-1.1,d+.15);g.fill();
 glow(g,0,0,1.42,1.39,'#ffdf84d5','#ff98283e');
 glow(g,0,0,.54,.54,'#fff6c3','#ffb33385');
 // Leave the central mullion and window frames visible.
 const w=street?.133:lamp?.081:glass?.093:.151,h=street?.16:lamp?.065:glass?.235:.155;
 g.fillStyle='#fff2ae';
 g.fillRect(-w,-h,w-.017,h*2);g.fillRect(.017,-h,w-.017,h*2);
 if(!lamp){g.fillStyle='#9d491f';g.fillRect(-w,-.023,2*w,.037);}
 halos.set(type,g.canvas);return g.canvas;
}
// Window anchors are fractions of the terrain-structures sprite, including its rise.
function lightSources(scenery){
 const lights=[];
 for(const item of scenery){
  const p=item.prop||item.obstacle;
  const add=(x,y,type)=>lights.push({x,y,type,item});
  const windowAt=(u,v,rise,type='window')=>add(p.x+p.w*u,p.y-rise+(p.h+rise)*v,type);
  if(p.type==='valeTorch')add(p.x,p.y-p.height-.28,'torch');
  if(p.type==='antiqueLamp')add(p.x+.38,p.y-1.82,'street');
  if(p.type==='arragonaLamp')add(p.x,p.y-1.075,'village');
  if(p.type==='chapel'){
   windowAt(.2,.85,1.54,'glass');windowAt(.8,.85,1.54,'glass');
   windowAt(.5,.81,1.54,'glass');
  }
  if(p.type==='arragonaBuilding'){
   if(p.artIndex===0){windowAt(.284,.789,1.6);windowAt(.766,.789,1.6);}
   if(p.artIndex===1){windowAt(.22,.817,1.6);windowAt(.921,.817,1.6);}
  }
 }
 return lights;
}
function illuminate(g,s,x,y,w,h,t){
 const amount=s.sun.lamps;
 if(!amount)return;
 for(const a of s.lights){
  if(a.x<x-3.5||a.x>x+w+3.5||a.y<y-4.6||a.y>y+h+2.5)continue;
  if(a.type==='torch'&&!s.torchesLit)continue;
  const pulse=a.type==='torch' ? .89+.09*Math.sin(t*10+a.x)+.02*Math.cos(t*17+a.y) :
   a.type==='towerCrystal' ? .58+.07*Math.sin(t*3.6) :
   a.type==='beacon' ? .84+.12*Math.sin(t*.96) : .94+.06*Math.sin(t*3.2+a.x);
  g.globalAlpha=amount*(a.item.opacity??1)*pulse;
  const size=a.type==='torch'?6:a.type==='towerDoor'?7:a.type==='towerCrystal'?6:a.type==='towerGlass'?3:4;
  g.drawImage(halo(a.type),a.x-size/2,a.y-size*68/192,size,size);
 }
 g.globalAlpha=1;
}
// Soft, irregular banks of vapour shared by the mist and sand. No live blur.
const banks=new Map();
function cloud(sand){
 if(banks.has(sand))return banks.get(sand);
 const g=surface(256,80),rgb=sand?'255,189,107':'213,239,244';
 for(let i=0;i<40;i++){
  const x=30+wrap(i*73.317,196),y=39+Math.sin(i*7.4)*9+7*Math.cos(x*.037);
  g.save();g.translate(x,y);g.scale(Math.min(x,256-x,44+i%6*10),6+i%5*4);
  const grad=g.createRadialGradient(0,0,0,0,0,1);
  grad.addColorStop(0,'rgba('+rgb+',.27)');grad.addColorStop(1,'rgba('+rgb+',0)');
  g.fillStyle=grad;g.fillRect(-1,-1,2,2);g.restore();
 }
 banks.set(sand,g.canvas);return g.canvas;
}
function haze(g,s,w,h,t,sand){
 const bank=cloud(sand),gust=sand?2.9*t+1.7*Math.sin(t*1.25):.39*t;
 const n=s.lean?3:5;
 for(let i=0;i<n;i++){
  const span=w*(.73+.09*(i%3)),height=Math.min(h*.4,5.8);
  const x=wrap((.24+i*.37)*(w+span)+gust*(1+i*.17),w+span)-span;
  const y=h*(.04+wrap(i*.41+.34,1)*.93)+.55*Math.sin(i+t*.68);
  g.globalAlpha=(sand?.44:s.id==='taxorr'?.41:.33)*(1-s.sun.night*.35);
  g.drawImage(bank,x,y-height*.5,span,height);
 }
 g.globalAlpha=1;
}
// Unlike screen-space weather, sea mist stays over the water while panning.
// Use the existing soft texture and cull each bank before any canvas work.
function seaMist(g,s,x,y,w,h,t){
 const banks=s.mistBanks;
 for(let i=0;i<banks.length;i++){
  const [cx,cy,span]=banks[i];
  if(cy<y-4||cy>y+h+4||cx<x-span/2-3||cx>x+w+span/2+3)continue;
  const phase=i*2.37+t*(.13+i%3*.023);
  const left=cx-span/2+2.8*Math.sin(phase),top=cy-3+.62*Math.cos(phase*.81);
  g.globalAlpha=s.mistAmount*(.31+.09*Math.cos(phase*1.38));
  g.drawImage(cloud(false),left,top,span,6);
 }
 g.globalAlpha=1;
}
// Composite translucent clouds at the size of the sky, never at device resolution.
// The camera, characters and the fine grains of sand still update every frame.
function skyLayer(s,w,h,t){
 const base=s.sky.canvas;
 if(s.kind!=='mist'&&s.kind!=='sand')return base;
 const sand=s.kind==='sand',frame=Math.floor(t*(sand?30:15));
 const g=s.banks||(s.banks=surface(base.width,base.height));
 if(s.bankFrame!==frame){
  g.resetTransform();g.clearRect(0,0,base.width,base.height);
  g.drawImage(base,0,0);g.scale(base.width/w,base.height/h);
  haze(g,s,w,h,t,sand);s.bankFrame=frame;
 }
 return g.canvas;
}
function streaks(g,s,w,h,t,sand){
 const density=Math.min(1,w*h/350)*(s.lean?.54:1);
 const gust=1+.28*Math.cos(t*1.5);
 for(let layer=0;layer<2;layer++){
  const speed=layer?15:10,n=Math.ceil(density*(layer?30:62));
  g.strokeStyle=sand?layer?'#ffde94ab':'#ffcb7378':layer?'#ddf4ff8a':'#b8ddff69';
  g.lineWidth=layer?.028:.019;g.beginPath();
  for(let i=0;i<n;i++){
   const a=i*1.618+layer*3.72,b=i*2.391+layer*.31;
   const travel=(speed+i%5)*t;
   if(sand){
    const x=wrap(w*a+travel+1.6*Math.sin(t*1.5),w+1)-1;
    const y=wrap(h*b+Math.sin(i*.45+t*3)*.32-t*1.3,h);
    g.moveTo(x,y);g.lineTo(x+gust*(i%4===0?.56:.1),y-.04);
   }else{
    const x=wrap(w*a-travel*.29,w+.25),y=wrap(h*b+travel,h+.6)-.6;
    const length=layer?.49:.28;
    g.moveTo(x,y);g.lineTo(x-length*.29,y+length);
   }
  }
  g.stroke();
 }
 if(sand||s.lean)return;
 g.lineWidth=.018;g.strokeStyle='#d2f0ff73';g.beginPath();
 for(let i=0;i<12*density;i++){
  const p=wrap(t*1.8+i*.39,1);
  if(p>.56)continue;
  const k=Math.floor(t*1.8+i*.39);
  const x=w*wrap(i*.63+k*.301,1),y=h*wrap(i*.387+k*.69,1);
  g.moveTo(x+p*.34,y);g.ellipse(x,y,p*.34,p*.105,0,0,Math.PI*2);
 }
 g.stroke();
}
function petals(g,s,w,h,t){
 const leaves=s.kind==='leaves';
 const wind=t*2.4+1.3*Math.sin(t*1.35);
 const count=Math.min(38,Math.ceil(w*h*.107))*(s.lean?.52:1);
 for(let i=0;i<count;i++){
  const a=t*2.8+i*4.3,x=wrap(w*i*.627+wind*(.7+i%5*.14),w+.5)-.25;
  const y=wrap(h*i*.415+t*(.55+i%4*.23)+.34*Math.cos(a*.76),h+.5)-.25;
  const r=(leaves?.09:.063)+.018*(i%4);
  g.fillStyle=leaves?(i%3===0?'#ffcb61':i%3===1?'#f07632':'#bc4326'):i%3===0?'#ffedd5':i%3===1?'#ffaac3':'#ffd4de';
  g.beginPath();g.ellipse(x,y,r,r*(.16+.43*Math.abs(Math.cos(a))),a,0,Math.PI*2);g.fill();
 }
 g.lineWidth=.024;g.strokeStyle='#fffadc61';g.beginPath();
 for(let i=0;i<3;i++){
  const x=wrap(i*.38*(w+6)+wind*2,w+6)-6,y=h*(.17+.32*i)+Math.sin(t*1.2+i);
  g.moveTo(x,y);g.bezierCurveTo(x+2,y+.7,x+3,y-.7,x+5,y-.4);
 }
 g.stroke();
}
function prepare(zone,scenery){
 if(zone.dungeon||zone.factory||zone.cave||zone.tomb||zone.flow)return null;
 return {id:zone.id,mistBanks:zone.mistBanks,climate:weather[zone.id],kind:weather[zone.id],baked:!!zone.backdropKey||zone.id==='arragona'||zone.id===root.RemnantWorld.VALE_ID,
  lights:zone.lamps?.map(([x,y,type='street'])=>({x,y,type,item:{}}))||lightSources(scenery),average:17,lean:false};
}
function sync(s,ms){
 const minute=Math.floor(ms/60000),kind=options.weather?s.climate:undefined;
 if(minute===s.minute&&s.kind===kind&&s.dayNight===options.dayNight&&s.weather===options.weather)return;
 if(s.kind!==kind)s.dirty=true;
 s.kind=kind;s.weather=options.weather;s.dayNight=options.dayNight;s.hour=hour(ms);
 const previous=s.sun,sun=daylight(s.dayNight?s.hour:12);
 s.minute=minute;s.sun=sun;
 // Only the fully dark phase, excluding both twilight transitions.
 s.torchesLit=sun.hour>=19||sun.hour<5;
 s.mistAmount=s.mistBanks&&s.weather ? Math.min(1,sun.night+.35*sun.sunset) : 0;
 if(!previous||previous.night!==sun.night||previous.sunrise!==sun.sunrise)s.dirty=true;
}
// Solgaard has tightly clustered lamps. Combine their overlapping light on dense phone screens.
// Only one translucent texture is scaled to the device's full pixel density.
function litSky(s,x,y,w,h,t){
 const frame=Math.floor(t*12);
 if(s.litFrame===frame&&x===s.litX&&y===s.litY)return s.lit.canvas;
 s.litFrame=frame;s.litX=x;s.litY=y;
 const width=Math.ceil(w*24),height=Math.ceil(h*24);
 if(!s.lit||s.lit.canvas.width!==width||s.lit.canvas.height!==height)s.lit=surface(width,height);
 const g=s.lit;
 g.resetTransform();g.clearRect(0,0,width,height);
 g.drawImage(s.sky.canvas,0,0,width,height);
 g.scale(width/w,height/h);g.translate(-x,-y);
 illuminate(g,s,x,y,w,h,t);
 return g.canvas;
}
function paint(g,s,camera,v,now,still){
 const {w,h}=v,{x,y}=camera,t=still?0:now/1000;
 if(s.last&&now>s.last&&now-s.last<120){
  s.average+=(now-s.last-s.average)*.055;
  if(s.average>19.5)s.lean=true;
  else if(s.average<18)s.lean=false;
 }
 s.last=now;
 if(s.dirty||w!==s.w||h!==s.h)sky(s,w,h);
 g.save();
 if(s.sun.lamps&&s.id==='solgaard'&&g.canvas.width/w>=60&&w*h<420){
  g.drawImage(litSky(s,x,y,w,h,t),x,y,w,h);
 }else{
  if(!s.baked||s.sun.night||s.kind)g.drawImage(skyLayer(s,w,h,t),x,y,w,h);
  if(s.mistAmount)seaMist(g,s,x,y,w,h,t);
  illuminate(g,s,x,y,w,h,t);
 }
 g.translate(x,y);
 switch(s.kind){
  case 'rain':streaks(g,s,w,h,t,false);break;
  case 'sand':streaks(g,s,w,h,t,true);break;
  case 'leaves':
  case 'petals':petals(g,s,w,h,t);break;
 }
 g.restore();
}
root.RemnantWeather={configure,prepare,sync,paint,hour,daylight};
})(globalThis);
