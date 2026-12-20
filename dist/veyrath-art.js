(function(root){
'use strict';
const A=root.RemnantWorldArt,TAU=Math.PI*2;
let texture=null;
const image=()=>{texture||=globalThis.RemnantTextures.get('world-texture-veyrath');return texture?.complete&&texture.naturalWidth?texture:null;};
const ready=()=>!!(image()&&A.image('ground')&&A.image('props')&&A.image('ridge')&&A.image('fields'));
const still=()=>!!root.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const seeded=(seed=183101)=>{let n=seed;return()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);};
function prop(g,index,x,y,width,{alpha=1,center=false,angle=0,squash=1}={}){
 const im=image();if(!im)return false;const r=A.ATLAS.veyrath.rects[index],height=width*r[3]/r[2];g.save();g.globalAlpha*=alpha;g.translate(x,y);g.scale(1,squash);if(angle)g.rotate(angle);g.drawImage(im,...r,-width/2,center?-height/2:-height,width,height);g.restore();return true;
}
function pond(g,p,S=1){if(!ready())return false;const im=image(),r=A.ATLAS.veyrath.rects[12+(p.art??Math.abs(Math.round(p.x+p.y))%3)];g.drawImage(im,...r,(p.x-.35)*S,(p.y-.38)*S,(p.w+.7)*S,(p.h+.76)*S);return true;}
const STYLE={veyrathWindmill:0,veyrathFarm:2,veyrathBarn:3,veyrathAqueduct:4,veyrathSluice:5,veyrathWagon:7,veyrathSacks:8,veyrathTree:9,veyrathScrub:10,veyrathReeds:11,veyrathStation:15};
const originalObstacle=A.obstacle,originalProp=A.frontierProp,originalArena=A.arena;
function shade(g,x,y,w,S){const r=w*.7,gradient=g.createRadialGradient(x+w*.1,y,0,x+w*.1,y,r);gradient.addColorStop(0,'#18281e4d');gradient.addColorStop(.6,'#18281e1e');gradient.addColorStop(1,'#18281e00');g.save();g.translate(0,y*.68);g.scale(1,.32);g.fillStyle=gradient;g.fillRect(x-r,y-r,w*1.6,r*2);g.restore();}
function paintMachinery(g,o,S){
 const x=o.x*S,y=o.y*S,s=(o.size||2)*S;g.save();g.translate(x,y);g.scale(s,s);g.lineJoin='round';
 if(o.type==='veyrathBoiler'){
  const body=g.createLinearGradient(-.4,0,.4,0);body.addColorStop(0,'#3e4738');body.addColorStop(.20,'#a58a56');body.addColorStop(.39,'#d0ae72');body.addColorStop(.57,'#8c754e');body.addColorStop(1,'#34473e');
  g.fillStyle='#15282045';g.beginPath();g.ellipse(.12,.04,.5,.16,0,0,TAU);g.fill();g.fillStyle=body;g.fillRect(-.36,-.76,.72,.72);g.beginPath();g.ellipse(0,-.76,.36,.17,0,Math.PI,TAU);g.lineTo(.36,-.04);g.ellipse(0,-.04,.36,.17,0,0,Math.PI);g.closePath();g.fill();
  g.fillStyle='#a49a6b';g.beginPath();g.ellipse(0,-.76,.36,.17,0,0,TAU);g.fill();const lid=g.createRadialGradient(-.09,-.82,.01,0,-.77,.34);lid.addColorStop(0,'#d7c08b');lid.addColorStop(.65,'#9d9167');lid.addColorStop(1,'#5f6e52');g.fillStyle=lid;g.beginPath();g.ellipse(0,-.77,.29,.125,0,0,TAU);g.fill();g.strokeStyle='#514c35';g.lineWidth=.012;g.beginPath();g.ellipse(0,-.77,.2,.085,0,0,TAU);g.stroke();
  for(const yy of [-.61,-.19]){g.strokeStyle='#343c31';g.lineWidth=.035;g.beginPath();g.ellipse(0,yy,.37,.15,0,0,Math.PI);g.stroke();g.strokeStyle='#b99e6a80';g.lineWidth=.012;g.stroke();}
  g.strokeStyle='#533f2d';g.lineWidth=.085;g.beginPath();g.moveTo(.24,-.78);g.lineTo(.24,-1);g.lineTo(.52,-1);g.stroke();g.strokeStyle='#bc9767';g.lineWidth=.033;g.stroke();
  g.fillStyle='#1c2928';g.fillRect(-.14,-.53,.26,.19);g.strokeStyle='#b49c69';g.lineWidth=.02;g.strokeRect(-.14,-.53,.26,.19);g.strokeStyle='#d9cfa0';g.lineWidth=.013;g.beginPath();g.moveTo(-.01,-.39);g.lineTo(.035,-.47);g.stroke();
  for(const yy of [-.61,-.19])for(let i=0;i<7;i++){const a=Math.PI*i/6;g.fillStyle='#2a332b';g.beginPath();g.ellipse(Math.cos(a)*.33,yy+Math.sin(a)*.13,.013,.018,0,0,TAU);g.fill();g.fillStyle='#dcc59a';g.fillRect(Math.cos(a)*.33-.007,yy+Math.sin(a)*.13-.012,.009,.009);}
  g.strokeStyle='#374538';g.lineWidth=.009;for(const x of [-.2,.16]){g.beginPath();g.moveTo(x,-.7);g.lineTo(x,-.1);g.stroke();}
  const rand=seeded(Math.round(o.x*121));for(let i=0;i<160;i++){g.fillStyle=i%3?'#87512e61':'#c2a27738';g.fillRect((rand()-.5)*.62,-.7+rand()*.6,.01+rand()*.045,.015+rand()*.08);}
 }else{
  const body=g.createLinearGradient(-.3,0,.3,0);body.addColorStop(0,'#514939');body.addColorStop(.45,'#988066');body.addColorStop(1,'#3c3e33');g.fillStyle=body;g.fillRect(-.24,-2.7,.48,2.65);g.beginPath();g.ellipse(0,-.05,.33,.14,0,0,TAU);g.fill();g.fillStyle='#b7a181';g.beginPath();g.ellipse(0,-2.7,.29,.12,0,0,TAU);g.fill();g.fillStyle='#26312b';g.beginPath();g.ellipse(0,-2.71,.19,.07,0,0,TAU);g.fill();
  g.save();g.beginPath();g.rect(-.24,-2.67,.48,2.6);g.clip();const rand=seeded(7581);for(let row=0,y=-2.6;y<-.1;y+=.13,row++)for(let col=-1;col<4;col++){const x=-.24+col*.17+(row%2)*.08;g.fillStyle=['#87664782','#a18a6077','#684e3c85','#b6a37a5c'][(row*5+col+10)%4];g.fillRect(x,y,.155,.112);g.strokeStyle='#302e253f';g.lineWidth=.006;g.strokeRect(x,y,.155,.112);}for(let i=0;i<450;i++){g.fillStyle=i%2?'#252a2538':'#d9c39c26';g.fillRect((rand()-.5)*.48,-2.67+rand()*2.6,.005+rand()*.014,.008+rand()*.025);}g.restore();
  g.strokeStyle='#2d352a';g.lineWidth=.018;for(const x of [-.1,.11]){g.beginPath();g.moveTo(x,-.18);g.lineTo(x,-2.56);g.stroke();}for(let y=-2.45;y<-.2;y+=.14){g.beginPath();g.moveTo(-.1,y);g.lineTo(.11,y);g.stroke();}g.strokeStyle='#6e443543';g.lineWidth=.06;g.beginPath();g.moveTo(.12,-2.5);g.lineTo(.1,-.4);g.stroke();
 }
 g.restore();return true;
}
const machinerySprites=new Map();
function machinery(g,o,S){let c=machinerySprites.get(o.type);if(!c){c=root.document.createElement('canvas');c.width=160;c.height=384;const ctx=c.getContext('2d');if(!ctx)return false;paintMachinery(ctx,{...o,x:80,y:360,size:100},1);machinerySprites.set(o.type,c);}const size=(o.size||2)*S;g.drawImage(c,o.x*S-.8*size,o.y*S-3.6*size,1.6*size,3.84*size);return true;}
function obstacle(g,o,options={}){
 if(['veyrathCanal','veyrathRidge','veyrathPool'].includes(o.type))return true;
 const S=options.S||1;if(['veyrathBoiler','veyrathChimney'].includes(o.type)){const viewer=options.viewer,size=o.size||2;g.save();if(viewer&&Math.abs(viewer.x-o.x)<size*.45&&viewer.y<o.y&&viewer.y>o.y-size*(o.type==='veyrathChimney'?2.7:1.15))g.globalAlpha*=.42;machinery(g,o,S);g.restore();return true;}
 if(o.type==='veyrathBarn'&&A.structure(g,o,S,5,1.48))return true;
 if(o.type==='veyrathFarm'&&A.structure(g,o,S,4,1.32))return true;
 const index=STYLE[o.type];if(index===undefined)return originalObstacle(g,o,options);if(!ready())return true;
 const x=(o.r?o.x:o.x+(o.w||0)/2)*S,y=(o.r?o.y:o.y+(o.h||0))*S,w=(o.w?Math.min(o.size||o.w,o.w*1.16):o.size||1)*S,r=A.ATLAS.veyrath.rects[index],h=w*r[3]/r[2];
 shade(g,x,y,w,S);
 prop(g,index,x,y,w,{alpha:options.viewer&&['veyrathTree','veyrathWindmill'].includes(o.type)&&Math.abs(options.viewer.x*S-x)<w*.35&&options.viewer.y*S<y&&options.viewer.y*S>y-h*.8?.48:1});
 const time=still()?0:(options.now||0)/1000;
 if(o.type==='veyrathWindmill')prop(g,1,x+w*.12,y-h*.61,w*.88,{center:true,squash:.85,angle:time*.23+(o.x||0)});
 if(o.type==='veyrathSluice')prop(g,6,x-w*.56,y-h*.43,w*.72,{center:true,squash:.88,angle:-time*.35});
 return true;
}
const isGround=o=>['veyrathScrub','veyrathHedge','veyrathGrass','veyrathReeds'].includes(o.type);
A.obstacle=obstacle;A.isVeyrathGroundCover=isGround;
A.frontierProp=(g,o,S=1)=>STYLE[o.type]!==undefined?obstacle(g,o,{S}):['veyrathGrass','veyrathHedge'].includes(o.type)?A.meadowProp(g,{...o,type:o.type==='veyrathHedge'?'shrub':'meadowGrass'},S):originalProp(g,o,S);
// Cache only the moving parts. The wheel turns behind the stone bearing,
// while the four lattice sails pass in front of the north farm track.
const rotors=new Map();
function rotor(mill){
 if(rotors.has(mill))return rotors.get(mill);
 const canvas=root.document.createElement('canvas'),size=mill?240:160;
 canvas.width=canvas.height=size*2;
 const c=canvas.getContext('2d');c.scale(2,2);c.translate(size/2,size/2);
 function ring(radius,weight,ink){
  c.lineWidth=weight;c.strokeStyle=ink;c.beginPath();c.arc(0,0,radius,0,TAU);c.stroke();
 }
 function beam(x,y,w,h){
  const wood=c.createLinearGradient(x,y,x+w,y);
  for(const [s,color]of [[0,'#27150d'],[.13,'#e8ad5e'],[.34,'#995123'],[.79,'#673014'],[1,'#25160f']])wood.addColorStop(s,color);
  c.fillStyle=wood;c.fillRect(x,y,w,h);c.lineWidth=.85;c.strokeStyle='#31190f';c.strokeRect(x,y,w,h);
 }
 function bolt(x,y){
  c.fillStyle='#331b10';c.fillRect(x-1.8,y-1.5,3.6,3.6);c.fillStyle='#efbb76';c.fillRect(x-1,y-1,2,2);
 }
 const count=mill?4:16;
 for(let i=0;i<count;i++){
  c.rotate(TAU/count);
  if(mill){
   c.fillStyle='#ffda9688';c.fillRect(-19,33,20,76);
   beam(-21,29,3,83);beam(-11,30,2,80);
   for(let j=0;j<10;j++)beam(-21,30+j*8.8,24,2.5);
   beam(-3,0,6,115);
   for(const y of [18,32,75,109])bolt(0,y);
  }else{
   beam(-2.8,6,5.6,61);beam(-10,61,21,11);
   bolt(-6,66);bolt(6,66);
  }
 }
 if(!mill){
  ring(60,11,'#2e180e');ring(60,8,'#824422');ring(64,1.4,'#e59850');ring(56,1.6,'#cc8042');
  for(let i=0;i<32;i++){c.rotate(TAU/32);bolt(0,60);}
 }
 ring(8,12,'#381f12');ring(11,3,'#ce8240');ring(7,3,'#965123');ring(4,2,'#ffcc76');bolt(0,0);
 rotors.set(mill,canvas);return canvas;
}
function motion(g,zone,now,bounds){
 const t=now/1000,sx=zone.width/1698,sy=zone.height/926;
 const visible=(x,y,r)=>!bounds||((x+r)*sx>bounds.x&&(x-r)*sx<bounds.x+bounds.w&&(y+r)*sy>bounds.y&&(y-r)*sy<bounds.y+bounds.h);
 g.save();g.scale(sx,sy);
 for(const mill of [true,false]){
  const x=mill?178:1362,y=mill?282:166,size=mill?240:160;
  if(!visible(x,y,size/2))continue;
  g.save();g.translate(x,y);
  if(!mill){
   g.beginPath();g.rect(-80,-80,160,160);g.moveTo(-26,80);g.lineTo(-17,11);g.lineTo(17,11);g.lineTo(26,80);g.closePath();g.clip('evenodd');
  }
  g.scale(mill?.94:1,mill?.92:.99);
  g.rotate(mill?.73+t*.29:-t*.47);
  const shape=rotor(mill),r=size/2;
  g.globalAlpha=.38;g.drawImage(shape,4-r,5-r,size,size);
  g.globalAlpha=1;g.drawImage(shape,-r,-r,size,size);
  g.restore();
 }
 // Upstream glints stop at the underside of each timber deck.
 if(now&&(!bounds||bounds.x<48&&bounds.x+bounds.w>35)){
  g.lineWidth=1.15;
  for(const [x,y,u,v] of [[845,0,845,155],[845,224,840,403],[827,491,807,717],[795,807,767,865],[764,870,720,914]]){
   for(let i=0;i<9;i++){
    const a=(i*.111+t*19/(v-y))%1,b=u+(x-u)*a+Math.sin(i*34+y)*11,h=v-(v-y)*a;
    g.strokeStyle='rgba(189,255,231,'+(.43*Math.sin(a*Math.PI))+')';
    g.beginPath();g.moveTo(b-6,h);g.quadraticCurveTo(b,h-2,b+5,h);g.stroke();
   }
  }
 }
 g.restore();
}
A.veyrathMotion=motion;
A.arena=(g,layout,S=60)=>{if(layout.theme!=='veyrath')return originalArena(g,layout,S);if(!A.terrain(g,'mawles',{x:0,y:0,w:20*S,h:12*S},S,.9))return false;g.save();g.fillStyle='#a38a4b35';g.fillRect(0,0,20*S,12*S);A.dirtRoad(g,A.cubicRoad([0,9],[7,7],[11,6],[20,3]),1.5,S,'village');g.restore();return ready();};
root.RemnantVeyrathArt={ready,pond,prop,motion,isGround};
})(globalThis);
