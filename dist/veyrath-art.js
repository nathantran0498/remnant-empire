(function(root){
'use strict';
const A=root.RemnantWorldArt,W=root.RemnantWorld,TAU=Math.PI*2;
let texture=null;
const image=()=>{texture||=root.document?.getElementById('world-texture-veyrath');return texture?.complete&&texture.naturalWidth?texture:null;};
const ready=()=>!!image();
const still=()=>!!root.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
function prop(g,index,x,y,width,{alpha=1,center=false,angle=0}={}){
 const im=image();if(!im)return false;const r=A.ATLAS.veyrath.rects[index],height=width*r[3]/r[2];g.save();g.globalAlpha*=alpha;g.translate(x,y);if(angle)g.rotate(angle);g.drawImage(im,...r,-width/2,center?-height/2:-height,width,height);g.restore();return true;
}
function pond(g,p,S=1){if(!ready())return false;const im=image(),r=A.ATLAS.veyrath.rects[12+Math.abs(Math.round(p.x+p.y))%3];g.drawImage(im,...r,(p.x-.35)*S,(p.y-.38)*S,(p.w+.7)*S,(p.h+.76)*S);return true;}
const STYLE={veyrathWindmill:0,veyrathFarm:2,veyrathBarn:3,veyrathAqueduct:4,veyrathSluice:5,veyrathWagon:7,veyrathSacks:8,veyrathTree:9,veyrathScrub:10,veyrathReeds:11,veyrathStation:15};
const originalObstacle=A.obstacle,originalProp=A.frontierProp,originalArena=A.arena,originalMini=A.minimap;
function obstacle(g,o,options={}){
 if(o.type==='veyrathCanal')return true;const index=STYLE[o.type];if(index===undefined)return originalObstacle(g,o,options);
 if(!ready())return true;const S=options.S||1,x=(o.r?o.x:o.x+(o.w||0)/2)*S,y=(o.r?o.y:o.y+(o.h||0))*S,w=(o.size||o.w||1)*S,r=A.ATLAS.veyrath.rects[index],h=w*r[3]/r[2];
 g.save();g.fillStyle='#122c2636';g.beginPath();g.ellipse(x+w*.08,y+.07*S,w*.38,Math.max(.12*S,w*.12),0,0,TAU);g.fill();g.restore();
 prop(g,index,x,y,w,{alpha:options.viewer&&['veyrathTree','veyrathWindmill'].includes(o.type)&&Math.abs(options.viewer.x*S-x)<w*.35&&options.viewer.y*S<y&&options.viewer.y*S>y-h*.8?.48:1});
 const time=still()?0:(options.now||0)/1000;
 if(o.type==='veyrathWindmill')prop(g,1,x+w*.12,y-h*.61,w*.88,{center:true,angle:time*.23+(o.x||0)});
 if(o.type==='veyrathSluice')prop(g,6,x-1.3*S,y-1*S,2.05*S,{center:true,angle:-time*.35});
 return true;
}
A.obstacle=obstacle;
A.frontierProp=(g,o,S=1)=>STYLE[o.type]!==undefined?obstacle(g,o,{S}):originalProp(g,o,S);
const cache=new WeakMap();
function backdrop(zone){
 if(!ready())return null;if(cache.has(zone.obstacles))return cache.get(zone.obstacles);
 const S=24,c=root.document.createElement('canvas');c.width=zone.width*S;c.height=zone.height*S;const g=c.getContext('2d',{alpha:false});if(!g)return null;
 A.terrain(g,'mawles',{x:0,y:0,w:c.width,h:c.height},S,.9);g.fillStyle='#b29d553d';g.fillRect(0,0,c.width,c.height);g.save();g.scale(S,S);
 let n=183101;const random=()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
 g.lineCap='round';g.lineJoin='round';
 for(const field of zone.fields){
  g.fillStyle='#8c805147';g.fillRect(field.x,field.y,field.w,field.h);
  for(let y=field.y+.2;y<field.y+field.h;y+=.28){g.strokeStyle='#594f383d';g.lineWidth=.055;g.beginPath();g.moveTo(field.x,y);g.lineTo(field.x+field.w,y);g.stroke();for(let x=field.x+.1;x<field.x+field.w;x+=.22){const h=.1+random()*.17;g.strokeStyle=random()<.2?'#d8be6aab':'#a89d548a';g.lineWidth=.025;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x-.05,y-h,x+.03,y-h-.08);g.stroke();}}
  for(let x=field.x;x<field.x+field.w;x+=1.4){g.fillStyle='#5e513d';g.fillRect(x,field.y+field.h,.07,.18);}g.strokeStyle='#a08956a3';g.lineWidth=.045;g.beginPath();g.moveTo(field.x,field.y+field.h+.07);g.lineTo(field.x+field.w,field.y+field.h+.07);g.stroke();
 }
 const trace=points=>{g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));};
 for(const road of zone.roads)A.dirtRoad(g,road,2.25,1,'village');
 A.canalSurface(g,zone.canal,2.3);
 for(const bridge of zone.bridges)A.timberBridge(g,bridge);
 for(let i=0;i<1150;i++){const x=random()*zone.width,y=random()*zone.height;if(!W.walkable(zone,{x,y}))continue;g.strokeStyle=random()<.25?'#e4d59e60':'#56704d75';g.lineWidth=.025;g.beginPath();g.moveTo(x,y);g.lineTo(x+(random()-.5)*.18,y-.08-random()*.12);g.stroke();}
 for(const o of zone.props)if(o.type==='veyrathScrub')prop(g,10,o.x,o.y,o.size);
 g.restore();cache.set(zone.obstacles,c);return c;
}
A.veyrathBackdrop=backdrop;
function motion(g,zone,now,bounds){if(!ready()||still())return;const phase=now/1000;g.save();g.strokeStyle='#b2e7d029';g.lineWidth=.018;
 for(let i=1;i<zone.canal.length;i++){const [ax,ay]=zone.canal[i-1],[bx,by]=zone.canal[i],len=Math.hypot(bx-ax,by-ay),dx=(bx-ax)/len,dy=(by-ay)/len;for(let t=(phase*.38)%2;t<len;t+=2){const x=bx-t*dx,y=by-t*dy;if(bounds&&(x<bounds.x-1||x>bounds.x+bounds.w+1||y<bounds.y-1||y>bounds.y+bounds.h+1))continue;g.beginPath();g.moveTo(x-dx*.22-dy*.14,y-dy*.22+dx*.14);g.quadraticCurveTo(x,y,x+dx*.34-dy*.12,y+dy*.34+dx*.12);g.stroke();}}
 g.restore();}
A.veyrathMotion=motion;
A.arena=(g,layout,S=60)=>{
 if(layout.theme!=='veyrath')return originalArena(g,layout,S);
 if(!A.terrain(g,'mawles',{x:0,y:0,w:20*S,h:12*S},S,.9))return false;g.save();g.fillStyle='#a38a4b35';g.fillRect(0,0,20*S,12*S);A.dirtRoad(g,A.cubicRoad([0,9],[7,7],[11,6],[20,3]),1.5,S,'village');g.restore();return ready();
};
const miniCache=new WeakMap();
A.minimap=zone=>{if(zone.id!=='veyrath')return originalMini(zone);if(miniCache.has(zone.obstacles))return miniCache.get(zone.obstacles);const b=backdrop(zone);if(!b)return null;const c=root.document.createElement('canvas');c.width=880;c.height=480;const g=c.getContext('2d');g.drawImage(b,0,0,c.width,c.height);for(const o of [...zone.obstacles].sort((a,b)=>a.y+(a.h||0)-b.y-(b.h||0)))obstacle(g,o,{S:10});try{const url=c.toDataURL('image/png');miniCache.set(zone.obstacles,url);return url;}catch{return null;}};
root.RemnantVeyrathArt={ready,pond,prop,backdrop,motion};
})(globalThis);
