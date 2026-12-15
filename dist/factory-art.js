(function(root){
'use strict';
// Strict 90-degree overhead projection: no upright furniture planes or isometric props.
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
function backdrop(zone={}){return image(zone.factoryControl?'factory-control-interior':zone.factoryDepths?'factory-depths-interior':'factory-interior');}
const oldObstacle=A.obstacle,oldArena=A.arena,oldMotion=A.arenaMotion,oldMinimap=A.minimap;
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
const anchors=[['steam',9.8,2.8],['steam',16.6,2.8],['spark',48.5,11.1],['tesla',40.8,10.2],['lamp',12.9,.8],['red',47.8,1.2],['lamp',11.5,13.7],['spark',28,19.8],['steam',9.5,9.4],['red',52.7,10.6]];
const arenaOutlets=new WeakMap();
function outlets(layout){
 if(!arenaOutlets.has(layout)){
  const signals={factoryTesla:'tesla',factoryGenerator:'spark',factoryConsole:'red',factoryBoiler:'steam',factoryPipes:'steam',factoryCabinet:'lamp'};
  arenaOutlets.set(layout,layout.obstacles.filter(o=>signals[o.type]).map(o=>[signals[o.type],o.x+o.w*.5,o.y+o.h*.25-.22]));
 }
 return arenaOutlets.get(layout);
}
function motion(g,zone,now=0,bounds=null,S=1){const t=still()?0:now/1000,points=zone.factoryControl&&zone.factory?root.RemnantFactoryControl.ambient:zone.factoryDepths&&zone.factory?root.RemnantFactoryDepths.ambient:zone.factory?anchors:outlets(zone);g.save();g.scale(S,S);g.lineCap='round';
 for(let i=0;i<points.length;i++){const [kind,x,y]=points[i];if(bounds&&(x<bounds.x-2||x>bounds.x+bounds.w+2||y<bounds.y-3||y>bounds.y+bounds.h+2))continue;
  if(kind==='steam'){for(let j=0;j<5;j++){const p=(t*.27+j/5+i*.13)%1;g.fillStyle=`rgba(180,204,210,${.065*(1-p)})`;g.beginPath();g.ellipse(x+p*.3+Math.sin(t*.7+j)*.06,y-p*.95,.08+p*.29,.04+p*.14,0,0,TAU);g.fill();}}
  if(kind==='spark'||kind==='tesla'){const pulse=still()?.18:kind==='tesla'?.45+.35*Math.sin(t*3):Math.max(0,Math.sin(t*7+i*11)-.7);if(pulse>0){glow(g,x,y,.5,kind==='tesla'?'#ae83f93b':'#9ed8e837',pulse);g.globalAlpha=.2+pulse*.55;g.strokeStyle=kind==='tesla'?'#c6acff':'#b6eaff';g.lineWidth=.013;for(let k=0;k<3;k++){g.beginPath();g.moveTo(x,y);g.lineTo(x+.07+k*.04,y-.12-k*.04);g.lineTo(x+.18+k*.04,y+.03);g.lineTo(x+.3+k*.04,y-.16);g.stroke();}g.globalAlpha=1;}}
  if(kind==='lamp'||kind==='red'){const pulse=kind==='red'?(still()?.4:.18+.4*(Math.sin(t*2.5+i)>0)):still()?.4:.38+.05*Math.sin(t*7+i);glow(g,x,y,.7,kind==='red'?'#ec492e42':'#f1bf6436',pulse);}
 }
 if(zone.factory){for(let j=0;j<6;j++){g.fillStyle=(still()||Math.sin(t*(1+j*.2)+j)>-.3)?'#9ec5aa77':'#493a32';g.fillRect((zone.factoryControl?30.1:zone.factoryDepths?11.3:42)+j*.32,zone.factoryControl?2.8:zone.factoryDepths?26.8:2.55,.035,.025);}}
 g.restore();}
A.factoryFloor=(g,z)=>rect(g,0,0,z.width,z.height,'#24343a');A.factoryBackdrop=backdrop;A.factoryMotion=motion;A.isFactoryGround=o=>['factoryPaper','factoryPuddle','factoryCable'].includes(o.type);A.obstacle=obstacle;
A.arena=(g,layout,S=60)=>{if(layout.theme!=='factory')return oldArena(g,layout,S);if(!image('factory')||!image('factory-surfaces'))return false;floor(g,{width:20,height:12,seed:layout.seed},S);if(layout.factoryDepths){g.save();g.fillStyle=layout.factoryControl?'#0608116b':'#07151e44';g.fillRect(0,0,20*S,12*S);g.restore();}return true;};
A.arenaMotion=(g,layout,now=0,S=60)=>layout.theme==='factory'?motion(g,layout,now,null,S):oldMotion(g,layout,now,S);
const minis=new WeakMap();A.minimap=zone=>{if(!zone.factory)return oldMinimap(zone);if(minis.has(zone))return minis.get(zone);const back=backdrop(zone);if(!back||!image('factory'))return null;const c=root.document.createElement('canvas');c.width=zone.width*12;c.height=zone.height*12;const g=c.getContext('2d');g.drawImage(back,0,0,c.width,c.height);for(const o of zone.obstacles)obstacle(g,o,{S:12});minis.set(zone,c);return c;};
root.RemnantFactoryArt={INDEX,rects:[[4,158,248,94],[293,20,181,232],[516,57,248,195],[772,80,248,172],[7,260,241,248],[260,266,248,242],[516,265,248,243],[772,323,248,185],[4,535,248,229],[260,527,248,237],[516,569,248,195],[772,549,248,215],[4,790,248,230],[261,772,246,248],[516,802,248,218],[772,849,248,171]],floor,backdrop,motion,obstacle,projection:'top-down-90'};
})(globalThis);
