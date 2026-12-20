(function(root){
'use strict';
// Exploration uses painted interiors. Combat still draws its own floor and machinery.
const A=root.RemnantWorldArt,ID='abandoned-factory',TAU=Math.PI*2;
const INDEX={factoryWallPanel:0,factoryWall:0,factoryBeam:1,factoryBoiler:2,factoryConsole:3,factorySpiral:4,factoryLift:5,factoryTesla:6,factoryGenerator:7,factoryPipes:8,factoryCabinet:9,factoryLocker:10,factoryCrates:11,factoryPuddle:12,factoryPaper:13,factoryCable:14,factoryLamp:15};
const image=id=>{const im=globalThis.RemnantTextures.get('world-texture-'+id);return im?.complete&&im.naturalWidth?im:null;};
const still=()=>!!root.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const rect=(g,x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(x,y,w,h);};
function prop(g,index,x,y,w,alpha=1){const im=image('factory'),r=root.RemnantFactoryArt.rects[index];if(!im||!r)return false;const h=w*r[3]/r[2];g.save();g.globalAlpha*=alpha;g.drawImage(im,...r,x-w/2,y-h,w,h);g.restore();return true;}
function material(g,index,x,y,w,h,size=4,alpha=1){const im=image('factory-surfaces');if(!im)return false;g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.globalAlpha*=alpha;for(let yy=y;yy<y+h;yy+=size)for(let xx=x;xx<x+w;xx+=size)g.drawImage(im,index%3*256,Math.floor(index/3)*256,256,256,xx,yy,size,size);g.restore();return true;}
function floor(g,zone,S=1){const w=zone.width||20,h=zone.height||12;g.save();g.scale(S,S);rect(g,0,0,w,h,'#29363b');material(g,0,0,0,w,h,4);material(g,2,0,h*.64,w,h*.36,5,.58);material(g,5,0,0,w*.23,h,5,.5);material(g,1,0,5.1,w,2.1,2.5,.94);
 // Floor warning marks lie on the same ground plane; no diagonal/isometric floor geometry.
 for(const yy of [5.04,7.2])rect(g,0,yy,w,.04,'#bfa55b6b');
 material(g,4,0,0,w,.65,3,.85);material(g,4,0,0,.35,h,2,.75);material(g,4,w-.35,0,.35,h,2,.75);
 const light=g.createRadialGradient(w*.5,h*.5,1,w*.5,h*.5,w*.65);light.addColorStop(0,'#0b182000');light.addColorStop(.7,'#020a1022');light.addColorStop(1,'#02080f88');rect(g,0,0,w,h,light);g.restore();}
function backdrop(zone={}){return image(zone.backdropKey||'factory-interior');}
const oldObstacle=A.obstacle,oldArena=A.arena,oldMotion=A.arenaMotion;
const machinery={factoryBoiler:12,factoryGenerator:12,factoryTesla:13,factoryConsole:14,factoryCabinet:14,factoryCrates:15};
function obstacle(g,o,options={}){
 if(INDEX[o.type]===undefined)return oldObstacle(g,o,options);
 if(o.baked)return true; // Furnishings and walls are already in the overhead painting.
 const im=image('factory'),r=root.RemnantFactoryArt.rects[INDEX[o.type]];if(!im||!r)return true;
 // In the arena the machine base spans the full blocked rectangle.
 if(o.w&&o.h&&machinery[o.type]!=null&&A.structure(g,o,options.S||1,machinery[o.type],Math.min(.65,o.w*.32)))return true;
 const S=options.S||1,w=o.w||o.size||1,h=o.h||w*r[3]/r[2],dw=w,dh=h;
 g.save();g.shadowColor='#01070c44';g.shadowBlur=2;g.shadowOffsetY=1;g.drawImage(im,...r,(o.x+(w-dw)/2)*S,(o.y+(h-dh)/2)*S,dw*S,dh*S);g.restore();return true;
}
function glow(g,x,y,r,color,alpha){g.save();g.globalAlpha*=alpha;const grad=g.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,color);grad.addColorStop(1,color.slice(0,7)+'00');g.fillStyle=grad;g.fillRect(x-r,y-r,r*2,r*2);g.restore();}
// Paint in plate pixels so even narrow streams stay aligned after resizing.
function interiorMotion(g,zone,t,bounds){
 const sx=zone.width/1672,sy=zone.height/941;
 const visible=(x,y,r)=>!bounds||(x+r)*sx>bounds.x&&(x-r)*sx<bounds.x+bounds.w&&(y+r)*sy>bounds.y&&(y-r)*sy<bounds.y+bounds.h;
 g.save();g.scale(sx,sy);g.globalCompositeOperation='screen';
 if(zone.factoryControl){
  if(visible(1120,88,225)){
   const a=(1+Math.sin(t*2.4))*.5;
   glow(g,1116,84,180,'#23ecca',.14+.28*a);
   glow(g,1116,84,65,'#9dfffb',.18+.35*a);
   g.lineWidth=2;g.strokeStyle='#ffdf9299';g.beginPath();
   for(let i=0;i<4;i++) {
    const angle=t*.42+i*TAU/4;
    g.moveTo(1119+123*Math.cos(angle),83+114*Math.sin(angle));
    g.ellipse(1119,83,123,114,0,angle,angle+.32);
   }
   g.stroke();
  }
  if(visible(206,155,100)){
   for(const x of [159,205,257])for(let j=0;j<7;j++){
    const a=(t*.23+j/7+x*.13)%1;
    g.fillStyle='rgba(181,255,174,'+(.64*Math.sin(a*Math.PI))+')';
    g.beginPath();g.arc(x+Math.cos(j*2+a*9)*10,206-(x-159)*.2-a*64,1+j%3*.65,0,TAU);g.fill();
   }
  }
 }else if(zone.factoryDepths){
  if(visible(1248,154,104)){
   g.lineWidth=1.6;g.strokeStyle='#bcfffc96';g.beginPath();
   for(let i=0;i<12;i++){
    const a=(t*1.52+i*.371)%1,x=1234+i*2.65,y=111+a*33;
    g.moveTo(x,y);g.lineTo(x+(i-5)*.55,y+6+5*a);
   }
   g.stroke();
   for(let i=0;i<3;i++){
    const a=(t*.72+i/3)%1;
    g.strokeStyle='rgba(171,251,255,'+(.7*(1-a))+')';g.beginPath();
    g.ellipse(1248,157,17+58*a,4+20*a,.03,0,TAU);g.stroke();
   }
  }
  for(const [start,end] of [[75,134],[217,390],[485,679],[775,902]]){
   if(!visible(918,(start+end)/2,120))continue;
   g.lineWidth=1.5;
   for(let i=0;i<15;i++){
    const a=(t*45/(end-start)+i*.371)%1,x=920+Math.sin(i*42+start)*54,y=start+a*(end-start);
    g.strokeStyle='rgba(126,247,221,'+(.6*Math.sin(a*Math.PI))+')';
    g.beginPath();g.moveTo(x-8,y);g.quadraticCurveTo(x,y+4,x+7,y-1);g.stroke();
   }
  }
 }else{
  if(visible(1390,400,115))glow(g,1390,404,106,'#50b6ff',.3+.19*Math.sin(t*3.8));
  for(const x of [380,627,864,1107]){
   if(!visible(x,151,183))continue;
   for(let i=0;i<16;i++){
    const a=(t*.076+i*.363+x*.19)%1;
    g.fillStyle='rgba(255,225,149,'+(.78*Math.sin(a*Math.PI))+')';
    g.fillRect(x+Math.sin(i*2.2+t*.32)*54+a*81,68+a*205,1.8,1.8);
   }
  }
 }
 g.restore();
}
const arenaOutlets=new WeakMap();
function outlets(layout){
 if(!arenaOutlets.has(layout)){
  const signals={factoryTesla:'tesla',factoryGenerator:'spark',factoryConsole:'red',factoryBoiler:'steam',factoryPipes:'steam',factoryCabinet:'lamp'};
  arenaOutlets.set(layout,layout.obstacles.filter(o=>signals[o.type]).map(o=>[signals[o.type],o.x+o.w*.5,o.y+o.h*.25-.22]));
 }
 return arenaOutlets.get(layout);
}
function motion(g,zone,now=0,bounds=null,S=1){const t=still()?0:now/1000,points=zone.factory?zone.ambient:outlets(zone);g.save();g.scale(S,S);g.lineCap='round';
 for(let i=0;i<points.length;i++){const [kind,x,y]=points[i];if(bounds&&(x<bounds.x-2||x>bounds.x+bounds.w+2||y<bounds.y-3||y>bounds.y+bounds.h+2))continue;
  if(kind==='steam'){for(let j=0;j<5;j++){const p=(t*.27+j/5+i*.13)%1;g.fillStyle=`rgba(180,204,210,${.065*(1-p)})`;g.beginPath();g.ellipse(x+p*.3+Math.sin(t*.7+j)*.06,y-p*.95,.08+p*.29,.04+p*.14,0,0,TAU);g.fill();}}
  if(kind==='spark'||kind==='tesla'){const pulse=still()?.18:kind==='tesla'?.45+.35*Math.sin(t*3):Math.max(0,Math.sin(t*7+i*11)-.7);if(pulse>0){glow(g,x,y,.5,kind==='tesla'?'#ae83f93b':'#9ed8e837',pulse);g.globalAlpha=.2+pulse*.55;g.strokeStyle=kind==='tesla'?'#c6acff':'#b6eaff';g.lineWidth=.013;for(let k=0;k<3;k++){g.beginPath();g.moveTo(x,y);g.lineTo(x+.07+k*.04,y-.12-k*.04);g.lineTo(x+.18+k*.04,y+.03);g.lineTo(x+.3+k*.04,y-.16);g.stroke();}g.globalAlpha=1;}}
  if(kind==='lamp'||kind==='red'){const pulse=kind==='red'?(still()?.4:.18+.4*(Math.sin(t*2.5+i)>0)):still()?.4:.38+.05*Math.sin(t*7+i);glow(g,x,y,.7,kind==='red'?'#ec492e42':'#f1bf6436',pulse);}
 }
 if(zone.factory&&!still())interiorMotion(g,zone,t,bounds);
 g.restore();}
A.factoryFloor=(g,z)=>rect(g,0,0,z.width,z.height,'#24343a');A.factoryBackdrop=backdrop;A.factoryMotion=motion;A.isFactoryGround=o=>['factoryPaper','factoryPuddle','factoryCable'].includes(o.type);A.obstacle=obstacle;
A.arena=(g,layout,S=60)=>{if(layout.theme!=='factory')return oldArena(g,layout,S);if(!image('factory')||!image('factory-surfaces'))return false;floor(g,{width:20,height:12,seed:layout.seed},S);if(layout.factoryDepths){g.save();g.fillStyle=layout.factoryControl?'#0608116b':'#07151e44';g.fillRect(0,0,20*S,12*S);g.restore();}return true;};
A.arenaMotion=(g,layout,now=0,S=60)=>layout.theme==='factory'?motion(g,layout,now,null,S):oldMotion(g,layout,now,S);
root.RemnantFactoryArt={INDEX,rects:[[4,158,248,94],[293,20,181,232],[516,57,248,195],[772,80,248,172],[7,260,241,248],[260,266,248,242],[516,265,248,243],[772,323,248,185],[4,535,248,229],[260,527,248,237],[516,569,248,195],[772,549,248,215],[4,790,248,230],[261,772,246,248],[516,802,248,218],[772,849,248,171]],floor,backdrop,motion,obstacle,projection:'three-quarter'};
})(globalThis);
