// Cinematics use a separate clock, read-only actor art and a deterministic particle field.
(function(root){
'use strict';
const duration=4500;
const scenes={
 alpha:{tile:0,light:'#92daff',size:326,impact:1.14,voice:1.68,
  line:'Một tiếng tru xé rừng. Cả bầy im bặt.',sounds:[[.17,'bossSnarl',.35,.85],[.58,'bossWind',.43,1.25],[1.14,'quake',.63],[1.64,'bossRoar',.8,1.05]]},
 krokk:{tile:1,light:'#9fffe1',size:280,impact:1.75,
  line:'Mặt đầm phẳng lặng. Dưới chân ngươi, hàm răng đã mở.',sounds:[[.02,'bossSurf',.42,.72],[.9,'bossSnarl',.45,.72],[1.47,'bossSurf',.69,1.19],[1.75,'blood',.6,.8],[1.83,'bossRoar',.6,.85]]},
 racule:{tile:2,light:'#ff6952',size:330,impact:1.48,
  line:'Đôi cánh khép lại, nuốt chửng ánh trăng.',sounds:[[.03,'bossWind',.42,1.5],[.55,'bossWind',.46,1.28],[1.1,'bossWind',.63],[1.48,'soulDive',.7,.67],[1.58,'bossShriek',.54]]},
 greatBear:{tile:3,light:'#ffe0ad',size:339,impact:1.27,voice:1.92,
  line:'Đất rung dưới từng bước chân của chúa tể biên giới.',sounds:[[.14,'stone',.55,.62],[.56,'stone',.65,.6],[1.26,'quake',.8,.87],[1.89,'bossRoar',.86,.76]]},
 greatScorpion:{tile:4,light:'#ffb953',size:320,impact:1.24,
  line:'Trong cát bụi, chiếc đuôi độc cong lên chờ đợi.',sounds:[[.08,'bossWind',.65,.55],[.54,'stone',.45],[1.23,'quake',.64,1.3],[1.98,'slash',.62,.72],[2.13,'bossShriek',.34,.68]]},
 vaulden:{tile:5,light:'#ffc470',size:340,impact:1.76,
  line:'“Qua trạm của ta, ngươi định trả giá bằng gì?”',sounds:[[.2,'metal',.42],[.63,'metal',.53,.91],[1.08,'charge',.42],[1.73,'guard',.54,.58],[1.76,'tideCascade',.55,.86]]},
 transcendentMachine:{tile:6,light:'#6decff',size:298,impact:1.62,
  line:'Cảnh báo xâm nhập. Kích hoạt chế độ hủy diệt.',sounds:[[.08,'bossEngine',.67],[1.54,'zagDischarge',.63],[1.62,'thunder',.64,.8],[2.16,'metal',.54,.53]]},
 tattankhamun:{tile:7,light:'#ffce63',size:369,impact:1.86,
  line:'“Kẻ đánh thức ta sẽ ngủ vùi trong ngôi mộ này.”',sounds:[[.09,'bossWind',.47,.58],[.47,'soulRise',.53,.66],[1.83,'quake',.46,.87],[1.88,'soulBloom',.65,.72]]},
 metalWarden:{tile:8,light:'#e594ff',size:300,impact:1.36,
  line:'Cửa cống khép lại. Tiếng kim loại nghiến vang trong bóng tối.',sounds:[[.08,'bossEngine',.54,.77],[.49,'bossSurf',.55,.86],[1.35,'bossSurf',.62],[1.36,'quake',.7],[2.06,'zagDischarge',.58,.69]]}
};
const tau=2*Math.PI,clamp=t=>Math.max(0,Math.min(1,t)),ramp=(t,a,b)=>clamp((t-a)/(b-a));
const smooth=t=>t*t*(3-2*t),ease=(t,a,b)=>smooth(ramp(t,a,b));
const wave=(t,start,len)=>Math.sin(Math.PI*ramp(t,start,start+len));
function prepare(boss,party=false){
 const id=boss.dungeonType||boss.foeType,scene=scenes[id];
 if(!scene)return null;
 const motion=root.RemnantForestMotion.forUnit(boss),sheet=motion?.sheet||root.RemnantActors.identity(boss).sheet;
 const actor=root.RemnantTextures.get('actor-texture-'+sheet),bg=root.RemnantTextures.get('boss-scenes');
 // Party images use the same strict decoding and retry path as the arena.
 root.RemnantSFX.prepareBossAudio(score(scene).map(cue=>cue[1]));
 const ready=party ? null : Promise.race([
  Promise.allSettled([actor,bg].map(img=>img?.decode?.())),
  new Promise(done=>root.RemnantClock.schedule(done,2250))
 ]);
 return {...scene,id,actor,bg,sheet,party,ready};
}
// Poses are sampled from the same authored six-frame rows as the combat actors.
function pose(s,t){
 let x=400,y=571,jump=0,row=0,frame=Math.floor(t*5)%6,depth=1,buried=0,light=1;
 function walk(hz){row=1;frame=Math.floor(t*hz)%6;}
 function cast(track,start,length,hold=0){
  const age=t-start;
  if(age<0||age>=length+hold)return;
  row=track;frame=Math.min(5,Math.floor((age<length/2?age:Math.max(length/2,age-hold))*6/length));
 }
 function leap(start,end,height){
  const p=ramp(t,start,end);
  jump=height*4*p*(1-p);
 }
 switch(s.id){
  case 'alpha':{
   const p=ease(t,.47,1.18);
   x=64+330*p;depth=.42+.58*p;light=.05+.95*ease(t,.47,1.04);
   if(t<1.21)walk(10);
   leap(.55,1.14,170);cast(3,.5,.67);cast(4,1.32,.85,1.12);
   break;
  }
  case 'krokk':
   x=145+212*ease(t,.18,1.79)+47*ease(t,1.54,1.82);
   depth=.58+.42*ease(t,.24,1.93);buried=.95*(1-ease(t,.12,1.98));
   if(t<1.42)walk(7);cast(3,1.42,.84,.64);
   if(t>=1.7&&t<2.48)frame=2;break;
  case 'racule':
   x=225+171*ease(t,.53,1.64)+Math.sin(t*4)*12;
   y=178+330*ease(t,.39,1.42)-42*ease(t,1.52,2.28)+Math.sin(9*t)*18;
   depth=.09+.91*ease(t,.49,1.58);light=.31+.69*ease(t,1,1.64);break;
  case 'greatBear':
   x=68+156*ease(t,0,.84)+175*ease(t,.83,1.29);
   depth=.54+.46*ease(t,0,1.29);
   if(t<.78)walk(7);leap(.82,1.27,65);cast(3,.73,.81);cast(4,1.54,.93,.93);break;
  case 'greatScorpion':
   buried=1.05*(1-ease(t,.49,1.38));x=296+89*ease(t,.67,1.52)+36*wave(t,1.8,.8);
   if(t<1.44)walk(9);cast(3,1.62,.95,.3);break;
  case 'vaulden':
   x=115+267*ease(t,.02,1.32);depth=.77+.23*ease(t,0,1.27);
   if(t<1.18)walk(9);cast(4,1.26,1,.38);cast(5,2.71,1.15,.27);break;
  case 'transcendentMachine':
   y-=66*(1-ease(t,.67,1.62));light=.035+.965*ease(t,.65,1.65);
   cast(5,.63,1.06,.53);cast(4,2.34,1,.37);break;
  case 'tattankhamun':
   buried=1.04*(1-ease(t,.11,1.69));jump=18*ease(t,1.42,2.31)+Math.sin(t*3)*6;
   cast(4,1.2,1.31,.81);
   if(t>1.63&&t<2.66)frame=2;break;
  case 'metalWarden':
   x=232+168*ease(t,.02,1.46);depth=.35+.65*ease(t,.06,1.46);
   if(t<1.53)walk(7);leap(.78,1.36,98);cast(3,1.64,1,.25);break;
 }
 return {x,y:y-68*(1-depth),jump,h:s.size*depth,row,frame,buried,light};
}
function renderer(canvas,boss,s,terrain){
 const g=canvas.getContext('2d',{alpha:false}),art=root.RemnantActors,atlas=art.ATLAS[s.sheet];
 const film=document.createElement('canvas');film.width=film.height=384;
 const ink=film.getContext('2d'),bat={...boss,fxFacing:1,x:0,y:0};
 const tint=s.light;
 const rand=i=>{const n=Math.sin(i*832.19+11.38)*18739;return n-Math.floor(n);};
 const grains=Array.from({length:100},(_,i)=>[rand(i),rand(100+i),rand(200+i),rand(300+i)]);
 function oval(x,y,w,h,color,alpha=1){
  if(alpha<=0||w<=0||h<=0)return;
  g.save();g.globalAlpha*=clamp(alpha);g.fillStyle=color;g.beginPath();g.ellipse(x,y,w,h,0,0,tau);g.fill();g.restore();
 }
 function halo(x,y,r,color,alpha,flat=1){
  if(alpha<=.001)return;
  g.save();g.translate(x,y);g.scale(1,flat);
  const shade=g.createRadialGradient(0,0,0,0,0,r);
  shade.addColorStop(0,color);shade.addColorStop(1,color+'00');
  g.globalAlpha*=clamp(alpha);g.fillStyle=shade;g.fillRect(-r,-r,r*2,r*2);g.restore();
 }
 function ring(x,y,r,flat,alpha,width=2,color=tint){
  if(r<1||alpha<=0)return;
  g.save();g.globalAlpha*=clamp(alpha);g.lineWidth=width;g.strokeStyle=color;
  g.beginPath();g.ellipse(x,y,r,flat*r,0,0,tau);g.stroke();g.restore();
 }
 function burst(x,y,age,color,power=1){
  if(age<0||age>1.6)return;
  g.save();g.strokeStyle=color;g.lineCap='round';
  for(const [a,b,c,d]of grains){
   const v=(a-.5)*760*power,vy=(95+b*442)*power,dt=age-.14*c;
   if(dt<=0||dt>vy/445)continue;
   const u=x+v*dt+(a-.5)*220,z=y+dt*(445*dt-vy)+19*(d-.5);
   g.globalAlpha=.85*(1-dt*445/vy);g.lineWidth=1+3*d;
   g.beginPath();g.moveTo(u,z);g.lineTo(u-v*.021,z-(890*dt-vy)*.021);g.stroke();
  }
  g.restore();
 }
 function shock(x,y,age,flat){
  for(let i=0;i<3;i++){
   const p=ramp(age-i*.15,0,.85);
   if(!p)continue;
   ring(x,y,28+430*p,flat,.52*(1-p)**2,5-4*p);
  }
 }
 function arc(x,y,u,v,t){
  g.save();g.globalCompositeOperation='lighter';g.beginPath();g.moveTo(x,y);
  for(let i=1;i<14;i++){
   const p=i/14,n=Math.floor(t*16)+i*19+u;
   g.lineTo(x+(u-x)*p+rand(n)*32-16,y+(v-y)*p+rand(n+1)*46-23);
  }
  g.lineTo(u,v);g.strokeStyle=tint;
  for(const [w,alpha]of [[13,.1],[5,.26],[1.6,.96]]){g.lineWidth=w;g.globalAlpha=alpha;g.stroke();}
  g.restore();
 }
 function body(p,t){
  const {x,y,h,jump,buried,frame,row,light}=p;
  const base=y-jump+buried*h;
  if(!s.actor?.naturalWidth)return;
  if(s.id==='racule'){
   art.draw(g,bat,x,base+h*.52,h,t*1760,{shadow:false});
   return;
  }
  let [ax,ay,w,k,cx,cy,cell]=atlas.rects[row*6+frame];
  // Three cells include stray pixels from the adjacent bear pose at the row boundary.
  if(s.id==='greatBear'){
   if(row===4&&(frame===2||frame===3)){ay=640;k=138;cy=630;}
   if(row===3&&frame===3){k=116;cy=448;}
  }
  const scale=h/atlas.bodyHeight;
  const left=x+(ax-cx-cell/2)*scale,top=base+(ay-cy-atlas.baseline)*scale;
  ink.clearRect(0,0,384,384);
  ink.drawImage(s.actor,ax,ay,w,k,0,0,w,k);
  ink.globalCompositeOperation='source-atop';
  ink.fillStyle=s.id==='transcendentMachine'?'#00adb744':tint+'18';ink.fillRect(0,0,w,k);
  ink.fillStyle='rgba(2,6,12,'+(1-light)+')';ink.fillRect(0,0,w,k);
  ink.globalCompositeOperation='source-over';
  function paint(){
   const lift=s.voice?wave(t,s.voice,1.21)*h*.048:0;
   g.drawImage(film,0,0,w,k,left,top-lift,w*scale,k*scale+lift);
  }
  g.save();
  if(buried>0){
   g.beginPath();g.rect(-200,-200,1800,200+y);g.clip();
  }
  g.shadowColor=tint+'bb';g.shadowOffsetX=-3;g.shadowBlur=8;paint();g.restore();
  if(s.id==='krokk'||s.id==='metalWarden'){
   g.save();g.globalAlpha=.19;g.translate(0,1.42*y);g.scale(1,-.42);
   g.beginPath();g.rect(-200,-200,1800,200+y);g.clip();paint();g.restore();
  }
 }
 function scenery(t){
  const im=s.bg;
  if(im?.naturalWidth){
   const w=im.naturalWidth/3,h=im.naturalHeight/3;
   g.drawImage(im,w*(s.tile%3)+3,h*Math.floor(s.tile/3)+3,w-6,h-6,-36,-20,1352,760);
  }else if(terrain)g.drawImage(terrain,-36,-20,1352,760);
  const shade=g.createLinearGradient(0,0,1280,0);
  shade.addColorStop(0,'#03040833');shade.addColorStop(.37,'#00000000');shade.addColorStop(.67,'#040709aa');shade.addColorStop(1,'#040608ca');
  g.fillStyle=shade;g.fillRect(-36,-20,1352,760);
  for(const [a,b,c]of grains.slice(0,8)){
   halo((a*1530+56*t)%1530-140,445+65*b,200+c*200,tint,.09,.16);
  }
 }
 function action(p,t){
  const {x,y,h,buried}=p,age=t-s.impact;
  if(s.id==='krokk'||s.id==='metalWarden'){
   for(let i=0;i<6;i++){
    const f=(t*.76+i/6)%1;
    ring(x,y,55+f*335,.13,.58*(1-f),2.4-f);
   }
   burst(x,y,age,tint,1.15);burst(x,y,t-.56,'#d5fff8',.58);
   halo(x,y,278,tint,.28+buried*.21,.09);
  }else if(s.id==='racule'){
   for(const [a,b,c,d]of grains.slice(0,26)){
    const f=ramp(t,a*.67,.87+1.5*c);
    if(!f||f===1)continue;
    const dx=225+f*(960*b-280),dy=165+f*(620*d-250),wing=11*Math.sin(t*31+d*33);
    g.fillStyle='#1c0c15';g.beginPath();g.moveTo(dx-16,dy+wing);g.lineTo(dx,dy);g.lineTo(dx+16,dy+wing);g.lineTo(dx,dy+5);g.fill();
   }
   shock(x,y-h*.12,age,.88);
  }else if(s.id==='greatScorpion'){
   for(const [a,b,c]of grains.slice(0,18)){
    const f=ramp(t,.15+c*.74,1.9+c);
    halo(x+(a-.5)*(115+750*f),y-146*f*b,68+85*f,'#de9447',.44*Math.sin(f*Math.PI),.55);
   }
   burst(x,y,t-.72,'#ffd181',.92);burst(x,y,age,'#fba845',.8);
  }else if(s.id==='tattankhamun'){
   for(let i=0;i<3;i++)ring(x,y,245-i*35,.21,ease(t,0,.8)*.82,2);
   for(const [a,b,c]of grains){
    const f=(t*.46+a)%1,u=x+Math.cos(b*tau+.65*t)*200,v=y-f*440;
    oval(u,v,1+c,2+c*7,tint,Math.sin(f*Math.PI)*.72);
   }
   shock(x,y,age,.22);
  }else{
   shock(x,y,age,.2);burst(x,y,age,tint,.76);
  }
  if(s.id==='vaulden')burst(x+113,y,age,'#90e3ff',1);
  if(s.voice){
   const howl=t-s.voice;
   const muzzle=x+(s.id==='alpha' ? .54 : .36)*h;
   shock(muzzle,y-h,howl,.8);
   halo(muzzle,y-h,155,tint,.25*wave(howl,0,1.15));
  }
  if(s.id==='transcendentMachine'||s.id==='metalWarden'){
   const offset=s.id==='metalWarden' ? .62 : 0;
   if(age>offset-.29&&age<offset+.78){
    const core=y-.61*h;
    for(let i=0;i<5;i++){
     const angle=tau*i/5+t*.49;
     arc(x,core,x+335*Math.cos(angle),core+215*Math.sin(angle),t);
    }
    halo(x,core,154,tint,.76);halo(x,core,48,'#ffffff',.92);
   }
  }
  for(const [a,b,c,d]of grains){
   const snow=s.id==='greatBear',speed=32+52*c;
   const u=(a*1440+t*speed*(snow?2:.62))%1440-72,v=(b*810+810+t*speed*(snow?1:-.77))%810-44;
   oval(u,v,1+2*c*c,1+c,tint,(.24+d*.55)*(.62+.38*Math.sin(4*t+70*a)));
  }
 }
 return function draw(t){
  const p=pose(s,t),{x,y,h}=p,age=t-s.impact;
  const quake=age<0?0:11*Math.exp(-age*6);
  const shake=quake+(s.voice?5*wave(t,s.voice,1.15):0);
  const zoom=1+.08*ease(t,.4,4.4)+.038*wave(t,s.impact,.39);
  g.setTransform(canvas.width/1280,0,0,canvas.height/720,0,0);
  g.fillStyle='#050709';g.fillRect(0,0,1280,720);g.save();
  g.translate(390+shake*Math.sin(t*105),400+shake*Math.sin(t*81));g.scale(zoom,zoom);g.translate(-390,-400);
  scenery(t);
  halo(x,y,Math.max(110,h*.87),'#020308',.96,.17);
  halo(x,y-h*.55,h,tint,.31*p.light);
  if(s.id==='transcendentMachine'&&t<1.7){
   for(const sign of [-1,1])arc(x,y-h*.62,x+sign*240,-15,t);
  }
  if(s.id==='tattankhamun'){
   g.fillStyle='rgba(255,216,109,'+(.25*wave(t,0,2.3))+')';
   g.beginPath();g.moveTo(x-55,-20);g.lineTo(x+55,-20);g.lineTo(x+160,y);g.lineTo(x-160,y);g.fill();
  }
  body(p,t);action(p,t);
  if(s.id==='alpha'&&t<.9){
   const dark=1-ease(t,.4,.9);
   g.fillStyle='rgba(0,3,10,'+(.68*dark)+')';g.fillRect(-36,-20,1352,760);
   halo(x+.39*h,y-p.jump-.64*h,24,'#ffc36b',dark,.35);
  }
  g.restore();
  const mask=g.createRadialGradient(510,355,145,580,355,770);
  mask.addColorStop(0,'#00000000');mask.addColorStop(1,'#000305cf');g.fillStyle=mask;g.fillRect(0,0,1280,720);
  if(quake>.2){g.globalAlpha=quake*.028;g.fillStyle=tint;g.fillRect(0,0,1280,720);g.globalAlpha=1;}
  g.fillStyle='rgba(3,5,7,'+(1-ease(t,0,.44)+(s.party?0:ease(t,4.16,4.5)))+')';g.fillRect(0,0,1280,720);
 };
}
function score(s){return [[0,'bossOverture',.46],...s.sounds,[2.34,'bossSeal',.32]];}
function play(panel,boss,s,terrain,valid){
 const reduced=root.RemnantActors.reduced();
 const canvas=panel.querySelector('canvas'),draw=renderer(canvas,boss,s,terrain);
 const start=performance.now(),sounds=score(s);
 let last=-1,scheduled=-1,raf,stopped=false;
 const sources=[];
 function stop(){
  if(stopped)return;
  stopped=true;cancelAnimationFrame(raf);
  for(const source of sources)source.stop();
 }
 function frame(now){
  if(!valid()||stopped)return stop();
  const t=Math.max(0,(now-start)/1000);
  if(t>=duration/1000)return stop();
  if(last<0||t-last>=.029){
   if(!reduced||last<0)draw(reduced?2.23:t);
   // Schedule on the audio clock just ahead of the canvas, including the opening splash.
   const horizon=t+.3;
   for(const [time,key,gain,pitch]of sounds)if(time>scheduled&&time<=horizon&&t-time<.25){
    const source=root.RemnantSFX.bossCue(key,gain,pitch,Math.max(0,time-t));
    if(source)sources.push(source);
   }
   scheduled=horizon;last=t;
  }
  raf=requestAnimationFrame(frame);
 }
 frame(start);return stop;
}
root.RemnantBossIntro={duration,prepare,play};
})(globalThis);
