(function(root){
'use strict';
const ATLAS={"props": {"width": 1274, "height": 1235, "rects": [[11, 36, 302, 265], [367, 86, 236, 193], [700, 9, 200, 300], [1054, 42, 140, 250], [9, 330, 302, 276], [370, 323, 215, 284], [673, 309, 250, 279], [980, 392, 279, 190], [29, 644, 271, 264], [355, 637, 256, 271], [677, 684, 221, 194], [994, 696, 236, 181], [18, 957, 265, 249], [382, 934, 190, 274], [665, 1023, 258, 144], [974, 959, 286, 234]]}, "resources": {"width":1774,"height":887,"rects":[[14,27,415,364],[912,14,400,391],[1354,19,394,371],[452,24,427,362],[18,456,404,398],[456,451,412,410],[899,467,428,373],[1367,444,376,426]]}, "ground": {"width": 1254, "height": 1254, "rects": [[0, 0, 627, 627], [627, 0, 627, 627], [0, 627, 627, 627], [627, 627, 627, 627]]}};
ATLAS.moon={width:1254,height:1254,rects:[[0,40,248,195],[251,18,248,229]]};
ATLAS.frontier={"width":1448,"height":1086,"cols":4,"rows":3,"rects":[[13,37,340,315],[372,26,345,326],[757,11,292,343],[1099,15,336,332],[7,387,352,314],[373,405,338,290],[755,433,298,257],[1090,380,349,333],[5,764,350,299],[378,768,331,282],[732,779,346,274],[1095,757,347,297]]};
ATLAS.mawles={width:1254,height:1254,rects:[[0, 752, 1254, 502]]};
ATLAS.ridge={"width":1774,"height":887,"rects":[[8,84,873,258],[897,150,869,188],[8,562,874,199],[880,453,883,384]]};
ATLAS.cave={width:512,height:512,rects:[[0,0,512,512]]};
ATLAS.cavewalls={"width":576,"height":576,"rects":[[4,78,280,131],[292,74,280,139],[60,292,167,280],[348,292,168,280]]};
ATLAS.caveprops={"width":576,"height":576,"rects":[[4,26,280,235],[292,27,280,234],[4,304,280,256],[292,300,280,264]]};
ATLAS.produce={"width":768,"height":512,"rects":[[14,12,228,232],[284,12,199,232],[532,12,216,232],[12,290,232,210],[270,268,227,232],[524,268,231,232]]};
ATLAS.veyrath={"width":1024,"height":1024,"rects":[[21,4,214,248],[260,11,248,241],[516,50,248,202],[772,16,248,236],[4,267,248,241],[260,269,248,239],[529,260,222,248],[772,314,248,194],[4,578,248,186],[260,516,247,248],[516,573,248,191],[778,516,235,248],[4,792,248,228],[260,776,248,244],[516,808,248,212],[772,772,247,248]]};
ATLAS.farm={"width":1536,"height":768,"rects":[[4,98,376,282],[388,133,376,247],[772,151,376,229],[1156,152,376,228],[15,388,354,376],[390,497,371,267],[772,546,376,218],[1156,449,376,315]]};
ATLAS.livestock={"width":1024,"height":768,"cols":8,"rows":6,"baseline":123,"bodyHeights":[115,115,115,114,89,88,88,86],"rects":[[0,0,128,128],[128,0,128,128],[256,0,128,128],[384,0,128,128],[512,0,128,128],[640,0,128,128],[768,0,128,128],[896,0,128,128],[0,128,128,128],[128,128,128,128],[256,128,128,128],[384,128,128,128],[512,128,128,128],[640,128,128,128],[768,128,128,128],[896,128,128,128],[0,256,128,128],[128,256,128,128],[256,256,128,128],[384,256,128,128],[512,256,128,128],[640,256,128,128],[768,256,128,128],[896,256,128,128],[0,384,128,128],[128,384,128,128],[256,384,128,128],[384,384,128,128],[512,384,128,128],[640,384,128,128],[768,384,128,128],[896,384,128,128],[0,512,128,128],[128,512,128,128],[256,512,128,128],[384,512,128,128],[512,512,128,128],[640,512,128,128],[768,512,128,128],[896,512,128,128],[0,640,128,128],[128,640,128,128],[256,640,128,128],[384,640,128,128],[512,640,128,128],[640,640,128,128],[768,640,128,128],[896,640,128,128]]};
ATLAS.fields={"width":1774,"height":887,"rects":[[3,54,634,328],[637,4,464,399],[1101,32,670,350],[2,425,642,419],[652,404,401,479],[1068,455,703,381]]};
for(let i=0;i<3;i++)ATLAS['garden'+i]={width:1774,height:887,rects:Array.from({length:8},(_,j)=>[Math.round(j%4*443.5)+3,Math.floor(j/4)*444+3,437,437])};
ATLAS.kitchen={width:1448,height:1086,rects:Array.from({length:12},(_,i)=>[i%4*362,Math.floor(i/4)*362,362,362])};
ATLAS.veyrathharvest={"width": 1024, "height": 256, "rects": [[0, 0, 256, 256], [256, 0, 256, 256], [512, 0, 256, 256], [768, 0, 256, 256]]};
const TAU=Math.PI*2,GROUND={solgaard:0,ruins:0,irrowa:1,clearing:1,brook:1,taxorr:2,swamp:2,bolspock:3,war:3,frontier:3,mawles:1},RESOURCE={wood:0,stone:1,copper:2,sandal:3};
const tiles=new Map(),patterns=new WeakMap();
const reduced=()=>!!root.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
function image(key){const im=globalThis.RemnantTextures.get('world-texture-'+key);return im?.complete&&im.naturalWidth>0?im:null;}
function ready(){return !!(image('ground')&&image('props')&&image('resources'));}
function bitmap(key,index,g,x,y,w,h,alpha=1){const im=image(key),r=key==='landscape-props'?landscapeRects[index]:ATLAS[key]?.rects[index];if(!im||!r)return false;g.save();g.globalAlpha*=alpha;g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(im,...r,x,y,w,h);g.restore();return true;}
function tile(index){if(tiles.has(index))return tiles.get(index);const im=image('ground');if(!im)return null;const c=root.document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d'),r=ATLAS.ground.rects[index];for(let row=0;row<2;row++)for(let col=0;col<2;col++){g.save();g.translate(col?512:0,row?512:0);g.scale(col?-1:1,row?-1:1);g.drawImage(im,...r,0,0,256,256);g.restore();}tiles.set(index,c);return c;}
function terrain(g,theme,bounds,S=1,alpha=.92){if(theme==='cave'||theme==='mawles-cave'||theme==='mawles-cave-depths')return caveTexture(g,bounds,S,alpha);const index=GROUND[theme]??1,t=tile(index);if(!t)return false;let byTheme=patterns.get(g);if(!byTheme){byTheme=new Map();patterns.set(g,byTheme);}let pat=byTheme.get(index);if(!pat){pat=g.createPattern(t,'repeat');if(pat)byTheme.set(index,pat);}if(!pat)return false;const size=8*S;g.save();g.globalAlpha*=alpha;g.scale(size/512,size/512);g.fillStyle=pat;g.fillRect(bounds.x*512/size,bounds.y*512/size,bounds.w*512/size,bounds.h*512/size);g.restore();if(theme==='mawles'){g.save();g.fillStyle='#b7dc7959';g.fillRect(bounds.x,bounds.y,bounds.w,bounds.h);g.restore();}return true;}
// Shared, deterministic landscape surfaces. Raster detail is baked into scenery, never drawn per frame.
const surfaceCache=new Map(),SURFACE_LIMIT=16;let surfacePixels=0;
const clamp01=n=>Math.max(0,Math.min(1,n));
function grain(x,y,seed=0){let n=Math.imul(x^seed,374761393)+Math.imul(y,668265263);n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967295;}
function noise(x,y,seed){const ix=Math.floor(x),iy=Math.floor(y),u=x-ix,v=y-iy,a=u*u*(3-2*u),b=v*v*(3-2*v);return (grain(ix,iy,seed)*(1-a)+grain(ix+1,iy,seed)*a)*(1-b)+(grain(ix,iy+1,seed)*(1-a)+grain(ix+1,iy+1,seed)*a)*b;}
function roundedRoute(input,width){
 const p=input.map(v=>Array.isArray(v)?v:[v.x,v.y]),out=[p[0]];
 for(let i=1;i<p.length-1;i++){const a=p[i-1],b=p[i],c=p[i+1],ab=Math.hypot(b[0]-a[0],b[1]-a[1]),bc=Math.hypot(c[0]-b[0],c[1]-b[1]);if(ab<.001||bc<.001)continue;const r=Math.min(width*.30,ab*.22,bc*.22),s=[b[0]+(a[0]-b[0])*r/ab,b[1]+(a[1]-b[1])*r/ab],e=[b[0]+(c[0]-b[0])*r/bc,b[1]+(c[1]-b[1])*r/bc];out.push(s);for(let j=1;j<=6;j++){const t=j/6;out.push([(1-t)**2*s[0]+2*(1-t)*t*b[0]+t*t*e[0],(1-t)**2*s[1]+2*(1-t)*t*b[1]+t*t*e[1]]);}}
 out.push(p.at(-1));return out;
}
function surface(points,width,theme,water=false){
 const key=JSON.stringify([points,width,theme,water]);if(surfaceCache.has(key))return surfaceCache.get(key);
 const route=roundedRoute(points,width),P=40,pad=width*.84+.3,x=Math.floor((Math.min(...route.map(p=>p[0]))-pad)*P)/P,y=Math.floor((Math.min(...route.map(p=>p[1]))-pad)*P)/P,
 w=Math.ceil((Math.max(...route.map(p=>p[0]))+pad-x)*P),h=Math.ceil((Math.max(...route.map(p=>p[1]))+pad-y)*P),c=root.document?.createElement('canvas');if(!c)return null;c.width=w;c.height=h;
 const ctx=c.getContext('2d'),data=ctx?.createImageData(w,h);if(!data?.data)return null;
 const dist=new Float32Array(w*h).fill(1e6),signed=new Float32Array(w*h),along=new Float32Array(w*h);let run=0;
 for(let i=1;i<route.length;i++){
  const a=route[i-1],b=route[i],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy);if(!len)continue;
  const steps=Math.ceil(len/.65);
  for(let k=0;k<steps;k++){const ax=a[0]+dx*k/steps,ay=a[1]+dy*k/steps,bx=a[0]+dx*(k+1)/steps,by=a[1]+dy*(k+1)/steps,ux=bx-ax,uy=by-ay,dd=ux*ux+uy*uy,
   left=Math.max(0,Math.floor((Math.min(ax,bx)-pad-x)*P)),right=Math.min(w,Math.ceil((Math.max(ax,bx)+pad-x)*P)),top=Math.max(0,Math.floor((Math.min(ay,by)-pad-y)*P)),bottom=Math.min(h,Math.ceil((Math.max(ay,by)+pad-y)*P));
   for(let py=top;py<bottom;py++)for(let px=left;px<right;px++){const wx=x+(px+.5)/P,wy=y+(py+.5)/P,t=clamp01(((wx-ax)*ux+(wy-ay)*uy)/dd),ex=wx-ax-t*ux,ey=wy-ay-t*uy,d=ex*ex+ey*ey,j=py*w+px;if(d<dist[j]){dist[j]=d;signed[j]=(ux*ey-uy*ex)/Math.sqrt(dd);along[j]=run+len*(k+t)/steps;}}
  }run+=len;
 }
 const rgb={forest:[143,125,87],swamp:[96,92,67],war:[125,111,91],gravel:[163,147,112],village:[158,133,95],dirt:[157,132,93]}[theme]||[151,130,94],half=width/2;
 for(let py=0;py<h;py++)for(let px=0;px<w;px++){
  const j=py*w+px,d=Math.sqrt(dist[j]);if(d>pad)continue;const wx=x+px/P,wy=y+py/P,fine=grain(px,py,631),broad=noise(wx*1.8,wy*1.8,719),mottle=noise(wx*6,wy*6,991),jitter=(broad-.5)*width*.14+(mottle-.5)*.10,edge=half+jitter,n=d/edge,offset=j*4;
  let alpha=0,r=0,g=0,b=0;
  if(water){
   const bank=edge+.38;if(d>bank+.18)continue;
   if(d>edge){const q=clamp01((d-edge)/.38),shade=(fine-.5)*22+(mottle-.5)*25;r=106+q*18+shade;g=102+q*13+shade;b=76+q*10+shade;alpha=255*clamp01((bank+.17-d)/.17);}
   else{const shallow=clamp01((n-.52)/.48),ripple=Math.sin(along[j]*19+noise(wx*2,wy*2,42)*5)*2+(fine-.5)*9,reflection=(noise(wx*.7,wy*1.4,182)-.5)*18;
    r=32+shallow*36+ripple+reflection*.25;g=76+shallow*42+ripple+reflection;b=76+shallow*20+ripple+reflection*.7;alpha=255;}
  }else{
   alpha=238*clamp01((1.23-n)/.30);if(alpha<=0)continue;
   const wheelTracks=['village','war','dirt'].includes(theme),rut=(wheelTracks?1:0)*Math.exp(-Math.pow((Math.abs(signed[j])-width*.265)/(.055+noise(along[j]*.7,0,22)*.04),2)),ridge=Math.exp(-Math.pow((Math.abs(signed[j])-width*.23)/.05,2)),shade=(fine-.5)*27+(mottle-.5)*22+(broad-.5)*25-rut*13+ridge*6;
   r=rgb[0]+shade;g=rgb[1]+shade;b=rgb[2]+shade*.8;
  }
  data.data[offset]=r;data.data[offset+1]=g;data.data[offset+2]=b;data.data[offset+3]=alpha;
 }
 ctx.putImageData(data,0,0);
 // Irregular gravel chips and grass roots, with restrained contrast rather than dotted outlines.
 let seed=829;const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 ctx.save();ctx.scale(P,P);ctx.translate(-x,-y);
 for(let i=1;i<route.length;i++){
  const a=route[i-1],b=route[i],len=Math.hypot(b[0]-a[0],b[1]-a[1]);if(!len)continue;const dx=(b[0]-a[0])/len,dy=(b[1]-a[1])/len;
  for(let t=random()*.15;t<len;t+=.10+random()*.19){const side=random()<.5?-1:1,off=water?side*(half+.08+random()*.25):(random()-.5)*width*1.14,xx=a[0]+dx*t-dy*off,yy=a[1]+dy*t+dx*off;
   if(water||random()<.45){const rx=water?.065+random()*.12:.018+random()*.044,ry=rx*(.45+random()*.4);ctx.fillStyle=water?'#253f363d':'#453d303d';ctx.beginPath();ctx.ellipse(xx+.025,yy+.035,rx*1.18,ry*1.15,random()*3,0,TAU);ctx.fill();ctx.fillStyle=(water?['#8b9274','#a2a68b','#777f66','#b5b294']:['#aa9773','#796d54','#c6b18a'])[Math.floor(random()*(water?4:3))];ctx.beginPath();if(water){ctx.moveTo(xx-rx,yy);ctx.lineTo(xx-rx*.55,yy-ry);ctx.lineTo(xx+rx*.4,yy-ry*.85);ctx.lineTo(xx+rx,yy+ry*.1);ctx.lineTo(xx+rx*.4,yy+ry);ctx.lineTo(xx-rx*.55,yy+ry*.8);ctx.closePath();}else ctx.ellipse(xx,yy,rx,ry,random()*3,0,TAU);ctx.fill();if(water){ctx.strokeStyle='#d1cfa333';ctx.lineWidth=.012;ctx.beginPath();ctx.moveTo(xx-rx*.8,yy-ry*.1);ctx.lineTo(xx-rx*.5,yy-ry*.8);ctx.lineTo(xx+rx*.3,yy-ry*.65);ctx.stroke();}}
   if((water||Math.abs(off)>width*.45)&&random()<.35){ctx.strokeStyle=water?'#4c704e8c':'#6d794a8c';ctx.lineWidth=.018;ctx.beginPath();for(let j=0;j<3;j++){ctx.moveTo(xx,yy);ctx.quadraticCurveTo(xx+(j-1)*.035,yy-.055,xx+(j-1)*.08,yy-.09-random()*.11);}ctx.stroke();}
  }
 }
 ctx.restore();const result={canvas:c,x,y,w:w/P,h:h/P};surfaceCache.set(key,result);surfacePixels+=w*h;while(surfaceCache.size>1&&(surfaceCache.size>SURFACE_LIMIT||surfacePixels>5000000)){const first=surfaceCache.keys().next().value,old=surfaceCache.get(first);surfacePixels-=old.canvas.width*old.canvas.height;surfaceCache.delete(first);}return result;
}
function dirtRoad(g,points,width=1.8,S=1,theme='dirt'){
 if(!points?.length)return false;const s=surface(points,width,theme);if(s){g.drawImage(s.canvas,s.x*S,s.y*S,s.w*S,s.h*S);return true;}
 // Readback-free fallback for canvas-limited clients.
 g.save();g.lineJoin='round';g.lineCap='round';g.strokeStyle='#a18d6359';g.lineWidth=width*S;g.beginPath();points.forEach((p,i)=>{const [x,y]=Array.isArray(p)?p:[p.x,p.y];i?g.lineTo(x*S,y*S):g.moveTo(x*S,y*S);});g.stroke();g.restore();return true;
}
function stoneWalk(g,points,width=2.1,S=1){
 dirtRoad(g,points,width,S,'gravel');const route=roundedRoute(points,width);g.save();g.scale(S,S);
 for(let i=1;i<route.length;i++){
  const a=route[i-1],b=route[i],length=Math.hypot(b[0]-a[0],b[1]-a[1]);if(length<.2)continue;const dx=(b[0]-a[0])/length,dy=(b[1]-a[1])/length;
  for(let t=.15,row=0;t<length;t+=.42,row++)for(let col=-1;col<=1;col++){
   const shift=col*width*.25+(grain(row,col,i)-.5)*.10,x=a[0]+dx*t-dy*shift,y=a[1]+dy*t+dx*shift,rx=.17+grain(col,row,9)*.06,ry=.09+grain(col,row,7)*.035;
   g.beginPath();g.moveTo(x-rx,y-ry*.25);g.lineTo(x-rx*.6,y-ry);g.lineTo(x+rx*.6,y-ry*.9);g.lineTo(x+rx,y);g.lineTo(x+rx*.65,y+ry);g.lineTo(x-rx*.6,y+ry*.85);g.closePath();g.fillStyle=['#999782a0','#b5ac91ad','#8c8e7ca1','#b0a58b9c'][(row+col+5)%4];g.fill();g.strokeStyle='#454b3b45';g.lineWidth=.018;g.stroke();g.strokeStyle='#e6d5a635';g.lineWidth=.014;g.beginPath();g.moveTo(x-rx*.8,y-ry*.35);g.lineTo(x-rx*.5,y-ry*.8);g.lineTo(x+rx*.5,y-ry*.75);g.stroke();
  }
 }
 g.restore();
}

function canalSurface(g,points,width=2.3,S=1){const s=surface(points,width,'canal',true);if(!s)return false;g.drawImage(s.canvas,s.x*S,s.y*S,s.w*S,s.h*S);return true;}
const wetCache=new Map();
function wetPatch(g,p,S=1,kind='swamp'){
 const {x,y,w,h}=p,key=[w,h,kind,Math.round(x*17+y*31)].join(':');let c=wetCache.get(key);
 if(!c){
  const P=40;c=root.document.createElement('canvas');c.width=Math.ceil((w+.4)*P);c.height=Math.ceil((h+.4)*P);const ctx=c.getContext('2d'),data=ctx?.createImageData(c.width,c.height);if(!data?.data)return false;
  const seed=Math.round(x*17+y*31),palette={swamp:[[58,76,61],[78,76,54],[55,55,41]],mud:[[76,72,58],[93,79,58],[61,57,44]],cave:[[33,71,77],[67,84,82],[44,51,53]],clear:[[49,99,96],[92,115,83],[66,82,60]]}[kind]||[[58,76,61],[78,76,54],[55,55,41]],rx=w/2,ry=h/2;
  for(let py=0;py<c.height;py++)for(let px=0;px<c.width;px++){
   const xx=px/P-.2-rx,yy=py/P-.2-ry,nx=xx/rx,ny=yy/ry,angle=Math.atan2(ny,nx),shape=1+.055*Math.sin(angle*7+seed)+.045*Math.sin(angle*11+seed*.7)+(noise(xx*3,yy*3,seed)-.5)*.1,r=Math.hypot(nx,ny)/shape;if(r>1.10)continue;
   const edge=clamp01((r-.70)/.30),water=palette[0],bank=palette[1],shadow=palette[2],dark=clamp01((r-.90)/.17),rough=(grain(px,py,seed)-.5)*(r>.8?24:10)+(noise(xx*9,yy*10,seed)-.5)*15,
   reflection=(noise(xx*2,yy*6,seed+8)-.5)*12+Math.sin(xx*12+yy*48)*1.5,i=(py*c.width+px)*4;
   for(let j=0;j<3;j++)data.data[i+j]=(water[j]*(1-edge)+bank[j]*edge)*(1-dark*.45)+shadow[j]*dark*.45+rough+reflection*(1-edge);
   data.data[i+3]=255*clamp01((1.1-r)/.12);
  }
  ctx.putImageData(data,0,0);ctx.save();ctx.scale(P,P);ctx.translate(.2+rx,.2+ry);let n=seed;const random=()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
  // Low, horizontal reflections and flattened stones establish the same camera pitch as the actors' feet.
  for(let i=0;i<Math.ceil(w*3);i++){const xx=(random()-.5)*w*.75,yy=(random()-.5)*h*.6;if((xx/rx)**2+(yy/ry)**2>.7)continue;ctx.strokeStyle=kind==='mud'?'#cbb99c21':'#c8e5d42d';ctx.lineWidth=.012+random()*.012;ctx.beginPath();ctx.moveTo(xx-.04-random()*.15,yy);ctx.quadraticCurveTo(xx,yy-.018,xx+.08+random()*.12,yy);ctx.stroke();}
  for(let i=0;i<Math.ceil(w*5);i++){const a=random()*TAU,xx=Math.cos(a)*rx*.98,yy=Math.sin(a)*ry*.98,rr=.025+random()*.045;ctx.fillStyle=kind==='cave'?'#a3aba76b':'#a2a17a5c';ctx.beginPath();ctx.ellipse(xx,yy,rr,rr*.48,a*.2,0,TAU);ctx.fill();if(kind!=='cave'&&random()<.25){ctx.strokeStyle='#485f3d80';ctx.lineWidth=.014;ctx.beginPath();ctx.moveTo(xx,yy);ctx.lineTo(xx-.06,yy-.13);ctx.moveTo(xx,yy);ctx.lineTo(xx+.04,yy-.10);ctx.stroke();}}
  ctx.restore();wetCache.set(key,c);if(wetCache.size>90)wetCache.delete(wetCache.keys().next().value);
 }
 g.drawImage(c,(x-.2)*S,(y-.2)*S,(w+.4)*S,(h+.4)*S);return true;
}
function outdoorWetlands(g,zone,S){
 if(zone.id!=='frontier')return;
 const {width,height}=root.RemnantWorld.dimensions(zone);
 for(let i=0;i<13;i++){
  const x=2+(i*13.733+7.1)%(width-7),y=2+(i*7.331+4.7)%(height-7),w=.7+(i%3)*.45,h=w*(.43+(i%3)*.055);
  if(!root.RemnantWorld.walkable(zone,{x:x+w/2,y:y+h/2}))continue;
  wetPatch(g,{x,y,w,h},S,'mud');
 }
}
function timberBridge(g,bridge,S=1,width=3.8,depth=2.6){
 const {x,y}=bridge,w=width/2,h=depth/2;g.save();g.translate(x*S,y*S);g.scale(S,S);
 const quad=(inset,drop)=>{g.beginPath();g.moveTo(-w,-h+inset);g.lineTo(w,-h+.13+inset);g.lineTo(w,h+drop);g.lineTo(-w,h-.13+drop);g.closePath();};
 quad(.05,.15);g.fillStyle='#28362a60';g.fill();quad(0,0);g.fillStyle='#5f4d35';g.fill();
 let seed=161;const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let xx=-w+.04;xx<w-.05;xx+=.22){const t=(xx+w)/width,top=-h+t*.13,bottom=h-.13+t*.13,shade=Math.round(random()*15);g.fillStyle=`rgb(${149+shade},${121+shade},${78+shade})`;g.beginPath();g.moveTo(xx,top);g.lineTo(xx+.2,top+.006);g.lineTo(xx+.2,bottom+.006);g.lineTo(xx,bottom);g.closePath();g.fill();g.strokeStyle='#51412c55';g.lineWidth=.016;for(let j=0;j<2;j++){g.beginPath();g.moveTo(xx+.04+j*.09,top+.1);g.bezierCurveTo(xx+.12,top+.8,xx+.02,bottom-.4,xx+.06+j*.06,bottom-.08);g.stroke();}g.fillStyle='#534a3780';for(const yy of [top+.13,bottom-.13]){g.beginPath();g.arc(xx+.1,yy,.018,0,TAU);g.fill();}}
 for(const side of [-1,1]){const yy=side*h-.15;g.strokeStyle='#493d2a';g.lineWidth=.10;g.beginPath();g.moveTo(-w,yy-.28);g.lineTo(w,yy-.15);g.stroke();g.strokeStyle='#c3a876';g.lineWidth=.036;g.stroke();for(let xx=-w+.08;xx<=w;xx+=.9){const py=yy+(xx+w)/width*.13;g.fillStyle='#705638';g.fillRect(xx-.055,py-.4,.11,.46);g.fillStyle='#c0a372';g.fillRect(xx-.055,py-.4,.11,.035);}}
 g.restore();
}

function cubicRoad(a,b,c,d,steps=28){return Array.from({length:steps+1},(_,i)=>{const t=i/steps,u=1-t;return [u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c[0]+t*t*t*d[0],u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c[1]+t*t*t*d[1]];});}
const outdoorGrounds=new WeakMap();
// Paint the material once per cached map, before live scenery and actors.
const surfaceCells={solgaard:0,irrowa:1,taxorr:2,bolspock:3,frontier:4,mawles:5,'mawles-cave':6,'mawles-cave-depths':7,'lake-tomb':8,'dungeon-30-4-lake-tomb':8,arragona:5,'beast-vale':1,veyrath:9,'abandoned-factory':10,'abandoned-factory-depths':11,'abandoned-factory-control':10};
const surfaced=new WeakSet();
function dressLandscape(g,zone,S,cell){
 const {width,height}=root.RemnantWorld.dimensions(zone);
 let seed=717+cell;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 if(cell===0){
  for(const [x,y] of [[36,20],[26.1,20],[36,30]]){
   for(const [r,color] of [[2,'#30221399'],[1.92,'#d3b072'],[1.84,'#443e35'],[1.55,'#ab9562'],[1.5,'#58544b']]){
    g.fillStyle=color;g.beginPath();g.arc(x*S,y*S,r*S,0,TAU);g.fill();
   }
   g.fillStyle='#cbb377';g.beginPath();
   for(let i=0;i<16;i++){const a=TAU*i/16,r=i%2?.37:i%4?.99:1.43;g.lineTo((x+r*Math.cos(a))*S,(y+r*Math.sin(a))*S);}
   g.closePath();g.fill();
  }
  for(const o of zone.obstacles.filter(o=>['ruin','chapel','rubble'].includes(o.type))){
   for(let j=0;j<32;j++){
    const x=o.x+rand()*o.w,y=o.y+o.h+rand()*.6;
    if(o.type==='chapel'&&Math.abs(x-26.1)<1.35)continue;
    g.fillStyle=j%2?'#221e18aa':'#c6b491aa';g.fillRect(x*S,y*S,S*rand()*.23,.09*S);
   }
   for(const side of [-1,1]){
    const x=o.x+(side>0?o.w:0);
    for(let j=0;j<4;j++)meadowProp(g,{type:j===0?'flowerBush':'shrub',variant:j,x:x+side*(.18+rand()*.48),y:o.y+o.h-j*.65,size:.48+rand()*.52},S);
   }
  }
 }
 // Dress existing footprints, leaving traversable space and sightlines free.
 if(cell>=1&&cell<=5&&cell!==4||cell===9){
  for(const o of zone.obstacles){
   if(!['tree','deadTree','rock','log','deadTrunk','tent','medicalTent','palisade'].includes(o.type))continue;
   const x=o.x+(o.w||0)/2,y=o.y+(o.h||0);
   if(cell===1||cell===2||cell===5){
    shade(g,x*S,y*S,1.4*S,.52*S,.42);
    for(const side of [-1,1])if(rand()>.25){
     meadowProp(g,{x:x+side*(.4+rand()*.55),y:y+.12,type:cell!==2&&rand()<.2?'flowerBush':'shrub',variant:Math.floor(rand()*4),size:.36+rand()*.39},S);
    }
   }else{
    frontierProp(g,{x:x+.32,y:y+.07,type:o.type==='tent'?'grain':'rubble',size:1.45},S);
   }
  }
 }
 if(cell>0&&cell<=5||cell===9){
  for(let k=0;k<width*height/12;k++){
   const x=rand()*width,y=rand()*height;
   if(zone.obstacles.some(o=>o.w&&x>o.x&&x<o.x+o.w&&y>o.y&&y<o.y+o.h))continue;
   if(cell===3||cell===4||cell===9){
    shade(g,x*S,y*S,.7*S,.24*S,.32);
    for(let i=0;i<6;i++){
     const u=(x+rand()-.5)*S,v=(y+rand()*.3)*S;
     g.fillStyle='#241b18a6';g.fillRect(u,v,.15*S,.09*S);
     g.fillStyle='#d6b9889e';g.fillRect(u,v-1,.12*S,.04*S);
    }
   }else if(cell!==5||zone.id==='mawles'){
    meadowProp(g,{x,y,type:k%5?'meadowGrass':'flowers',size:.6+rand()*.45},S);
   }
  }
 }
}
const courtCells={ruins:0,clearing:0,brook:0,swamp:1,war:2,frontier:3,mawles:4,'beast-vale':5,veyrath:6,tomb:7,cave:8};
// Low ground cover outside the centres of walkable cells, baked with the floor.
function courtEdge(g,layout){
 const {theme,seed}=layout;
 const lush=['clearing','brook','mawles','swamp','beast-vale','west-relay','ruins'].includes(theme);
 for(let side=0;side<2;side++){
  const y=side?12:0,sign=side?-1:1;
  const shadow=g.createLinearGradient(0,y,0,y+sign*1.25);
  shadow.addColorStop(0,'#08161570');shadow.addColorStop(1,'#08161500');
  g.fillStyle=shadow;g.fillRect(0,y,20,sign*1.25);
  if(theme==='factory'){
   for(let i=0;i<20;i++){
    g.fillStyle='#141e25';g.fillRect(i,y,.985,sign*.24);
    g.fillStyle=i%4?'#835439':'#bb8e4c';g.fillRect(i+.03,y+sign*.03,.92,sign*.07);
    g.fillStyle='#99a6a1';g.fillRect(i+.1,y+sign*.13,.05,sign*.04);
   }
   continue;
  }
  if(theme==='tomb'){
   for(let i=0;i<10;i++)structure(g,{x:i*2,y:y-(side?.12:.01),w:2,h:.32},1,8,.54);
   continue;
  }
  for(let i=0;i<38;i++){
   const x=grain(i,side+5,seed)*20,r=grain(i,side+1,seed);
   if(!side&&((layout.waterfallBackdrop&&x<9)||(layout.id==='mawles-lotus'&&x<4)||(theme==='brook'&&x<4)))continue;
   if(lush){
    meadowProp(g,{type:theme==='mawles'&&i%4===0?'flowerBush':'shrub',size:.41+r*.52,x,y:y+(side?.48:.45*r),variant:i%5});
   }else if(theme==='cave'){
    bitmap('cavewalls',i%2,g,x-.65,y-(side?.32:.53),1.4,.7);
   }else if(theme==='veyrath'){
    if(layout.id==='veyrath-canal'&&Math.abs(x-(side?13.35:7.7))<1.6)continue;
    if(i%3===0)bitmap('fields',0,g,x-1.4,y-(side?.24+r*.52:1.12-r*.48),2.8,1.44);
   }else if(i%3===0)frontierProp(g,{x,y:y+(side?.35:.27),type:i%4?'rubble':'wheel',size:.55+r*.52});
  }
 }
}
// Keep the painted floor, cutting away the distant horizon and non-playable scenery.
// Project the painted apron beyond the movement bounds. Only compositing and
// edge shading run here, once per loaded court. Solids are sorted with actors.
function fieldGround(g,layout,m,w,h){
 const atlas=image(layout.sheet),{left,top,right,bottom}=layout.frame;
 const W=g.canvas.width,H=g.canvas.height;
 g.fillStyle='#07140f';g.fillRect(0,0,W,H);
 if(!atlas)return false;
 const sw=atlas.naturalWidth,sh=atlas.naturalHeight/2;
 const sx=w/(right-left),sy=h/(bottom-top);
 const x=m-left*sx,y=m-top*sy,dw=1254*sx,dh=627*sy;
 g.imageSmoothingQuality='high';
 g.drawImage(atlas,0,layout.panel*sh+2,sw,sh-4,x,y,dw,dh);
 const shade=g.createRadialGradient(W*.5,H*.5,0,W*.5,H*.5,w*.62);
 shade.addColorStop(0,'#07131217');shade.addColorStop(.68,'#06171122');shade.addColorStop(1,'#050e104d');
 g.fillStyle=shade;g.fillRect(0,0,W,H);
 // Match the fade to the physical extent of each painted margin, even during panning.
 for(const [px,py,dx,dy] of [[m,0,-left*sx,0],[m+w,0,(1254-right)*sx,0],[0,m,0,-top*sy],[0,m+h,0,(627-bottom)*sy]]){
  const grad=g.createLinearGradient(px-dx*.45,py-dy*.45,px+dx,py+dy);
  grad.addColorStop(0,'#03060500');grad.addColorStop(.32,'#03060536');
  grad.addColorStop(.7,'#03060594');grad.addColorStop(1,'#030605');
  g.fillStyle=grad;g.fillRect(0,0,W,H);
 }
 return true;
}
function landscapeArena(g,layout,S){
 if(layout.id==='orven-court')return root.RemnantOrven.floor(g,S);
 if(layout.theme==='east-coast'||layout.theme==='south-outskirts'){
  const court=image(layout.theme==='east-coast'?'coast-court':layout.id);if(!court)return false;
  g.drawImage(court,0,0,S*20,S*12);return true;
 }
 const theme=layout.theme,west=theme==='west-relay';
 const cell=theme==='factory'?(layout.factoryControl?11:layout.factoryDepths?10:9):courtCells[theme];
 if(!west&&cell==null)return true;
 const im=image(west?'west-court':'courts-'+(1+Math.floor(cell/4)));
 if(!im)return false;
 const w=S*20,h=S*12,sw=im.naturalWidth/(west?1:2),sh=im.naturalHeight/(west?1:2);
 const sx=west?0:cell%2*sw,sy=west?0:Math.floor(cell%4/2)*sh;
 const crop=west?.12:theme==='mawles'?.33:theme==='veyrath'?.27:theme==='factory'?.22:theme==='tomb'?.2:.17;
 g.save();
 if(layout.seed%2===0){g.translate(w,0);g.scale(-1,1);}
 if(layout.deepCave)g.filter='hue-rotate(36deg) saturate(1.4)';
 g.globalAlpha=layout.waterfallBackdrop?.08:({brook:.23,swamp:.42,frontier:.46,war:.49,mawles:.35,veyrath:.38,cave:.29,factory:.74,tomb:.72,'west-relay':.93})[theme]??.51;
 g.drawImage(im,sx+3,sy+sh*crop,sw-6,sh*(1-crop)-6,0,0,w,h);g.restore();
 g.save();g.scale(S,S);
 if(theme==='brook'){
  // A shallow ford skirts both tree bases; stones mark traversable water.
  canalSurface(g,[[-1,.85],[3,1.15],[5.1,2.4],[5.7,3.2],[8.4,4.6],[9.1,7],[10.4,8.6],[14,8.4],[16,10.2],[21,11]],.86);
  for(let i=0;i<5;i++)landscapeObject(g,{type:'rock',x:8.47+i*.31,y:6.85-i*.085,r:.15},1,theme,[]);
 }
 if(layout.id==='veyrath-canal'){
  canalSurface(g,[[7.7,-1],[7.7,2.8],[9,4.1],[10,6],[11.1,7.5],[13.25,9.8],[13.35,13]],1.03);
  timberBridge(g,{x:10,y:6,vertical:true},1,3.75,2.28);
 }
 if(layout.id==='mawles-lotus'){
  root.RemnantVeyrathArt?.pond(g,{x:-1.12,y:-.6,w:5.15,h:3.74});
  for(let i=0;i<6;i++)meadowProp(g,{type:'lotus',x:.35+i*.5,y:1.2+Math.sin(i*1.7)*.48,size:.56});
 }
 if(theme==='mawles'||theme==='beast-vale'||theme==='clearing'||theme==='brook'||west){
  for(let i=0;i<72;i++){
   const x=grain(i,2,layout.seed)*20,y=i%2?11.94-grain(i,7,layout.seed)*.55:grain(i,13,layout.seed)*.8;
   if(layout.waterfallBackdrop&&x<9&&y<3)continue;
   meadowProp(g,{type:i%7?'meadowGrass':'flowers',x,y,variant:i%5,size:.5+grain(i,6,layout.seed)});
  }
 }
 courtEdge(g,layout);
 for(const o of layout.obstacles){
  if(['caveWall','lotusLake'].includes(o.type))continue;
  const x=o.x+(o.w||0)/2,y=o.y+(o.h||0),r=o.w/2||o.r||.6;
  shade(g,x+.08,y,r*1.46,.42,.43);
  if(theme==='factory'||theme==='tomb'||theme==='cave')continue;
  for(let i=0;i<12;i++){
   const u=x+(grain(i,x*100,layout.seed)-.5)*r*2.5,v=y+grain(i,y*100,layout.seed)*.38;
   if(i%4===0&&['clearing','mawles','brook','beast-vale','swamp'].includes(theme))meadowProp(g,{type:'meadowGrass',x:u,y:v,size:.54});
   else{g.fillStyle=i%3?'#291d1770':'#ecd7a462';g.fillRect(u,v,.035+i*.006,.044);}
  }
 }
 g.restore();return true;
}
function landscapeBackdrop(zone,base){
 const cell=surfaceCells[zone.id],sheet=image('landscape-floor');
 if(cell==null||!sheet||surfaced.has(base))return base;
 let c=base;
 if(!base.getContext){
  c=root.document.createElement('canvas');c.width=base.naturalWidth;c.height=base.naturalHeight;
  c.getContext('2d').drawImage(base,0,0);
 }
 const g=c.getContext('2d'),w=c.width,h=c.height,S=w/root.RemnantWorld.dimensions(zone).width;
 const size=Math.round(S*(cell===0?5:cell>=10?6:8));
 const tile=root.document.createElement('canvas');tile.width=tile.height=size*2;
 const t=tile.getContext('2d');
 for(const i of [1,-1])for(const j of [1,-1]){
  t.setTransform(i,0,0,j,i<0?size*2:0,j<0?size*2:0);
  t.drawImage(sheet,cell%4*362+3,Math.floor(cell/4)*362+3,356,356,0,0,size,size);
 }
 g.save();g.resetTransform();
 g.fillStyle=g.createPattern(tile,'repeat');
 g.globalAlpha=cell===0?.72:cell===4?.18:cell<5?.32:cell>=10?.08:cell===9?.12:.16;g.fillRect(0,0,w,h);
 g.globalAlpha=1;
 if(cell===0){
  // Worn paving and gold edging on the two city axes and church approach.
  for(const [color,width] of [['#241e19aa',3.45],['#d3b976aa',3.28],['#706550',3.1],['#c5ab784a',2.7]]){
   g.strokeStyle=color;g.lineWidth=width*S;g.beginPath();g.moveTo(36*S,0);g.lineTo(36*S,h);g.moveTo(0,20*S);g.lineTo(w,20*S);g.moveTo(26.1*S,13*S);g.lineTo(26.1*S,20*S);g.stroke();
  }
  g.strokeStyle=g.createPattern(tile,'repeat');g.globalAlpha=.46;g.stroke();g.globalAlpha=1;
 }
 // Diffuse pools of light break up repetition without a per-frame lighting pass.
 const lit=cell===6||cell===7||cell>=10?'#5de4ff28':cell===8?'#ffbd4933':'#ffe17b31';
 for(let i=0;i<24;i++){
  const x=((i*37+cell*5)%101)/101*w,y=((i*71+cell*19)%103)/103*h,r=(3+i%6)*S;
  const glow=g.createRadialGradient(x,y,0,x,y,r);glow.addColorStop(0,i%3?lit:'#09162156');glow.addColorStop(1,'transparent');
  g.fillStyle=glow;g.fillRect(x-r,y-r,2*r,2*r);
 }
 dressLandscape(g,zone,S,cell);
 g.restore();surfaced.add(c);return c;
}
const landscapeRects=[[33,1,307,361],[379,54,334,306],[723,128,357,202],[1153,0,236,362],[0,371,361,346],[408,371,278,346],[724,377,355,333],[1107,376,331,341],[0,784,358,244],[365,770,348,263],[765,740,270,320],[1090,814,355,187]];
// South-facing overhead props. Only the roof or crown extends past the footprint.
const structures=[
 [30,2,254,310],[320,16,297,295],[628,128,309,137],[971,9,251,301],
 [5,327,301,286],[315,322,309,296],[632,353,304,246],[942,331,311,268],
 [1,700,311,187],[388,633,164,295],[625,680,313,222],[942,678,311,211],
 [5,955,302,285],[342,936,255,305],[625,956,313,281],[945,950,301,290]
];
function structure(g,o,S,i,rise,alpha=1){
 const atlas=image('terrain-structures');
 if(!atlas)return false;
 const w=(o.w||o.r*2)*S,depth=(o.h||o.r*1.55)*S,h=depth+rise*S;
 const x=(o.w?o.x:o.x-o.r)*S,y=o.h?(o.y+o.h)*S:o.y*S+depth*.5;
 g.save();g.globalAlpha*=alpha;
 shade(g,x+w*.56,y-depth*.38,w*.72,depth*.77,.59);
 shade(g,x+w*.52,y,w*.59,.18*S,.42);
 // Long machinery banks are assembled from adjacent units, never a stretched panel.
 const count=i>=12?Math.max(1,Math.round(w/h)):1;
 for(let k=0;k<count;k++)g.drawImage(atlas,...structures[i],x+k*w/count,y-h,w/count,h);
 g.restore();return true;
}
function builtProp(g,o,S,zone){
 switch(o.type){
  case 'chapel':return structure(g,o,S,0,1.54);
  case 'tower':return structure(g,o,S,3,1.03);
  case 'rubble':return zone==='solgaard'&&structure(g,o,S,2,.86);
  case 'ruin':return o.w&&structure(g,o,S,o.h>=2?1:zone==='beast-vale'?10:2,o.h>=2?.83:.72);
  case 'wall':return zone==='tomb'?structure(g,o,S,8,.91):zone==='ruins'&&o.w>o.h&&structure(g,o,S,10,.65);
  case 'pillar':return zone==='tomb'&&structure(g,o,S,9,1.02);
  case 'palisade':return o.w&&structure(g,o,S,11,.94);
  default:return false;
 }
}
function landscapeObject(g,o,S,zoneId,landmarks){
 if(builtProp(g,o,S,zoneId))return true;
 if(!image('landscape-props'))return false;
 const kind=o.type,v=o.variant??Math.floor(o.x*7+o.y*11);
 let i,w,h;
 switch(kind){
  case 'chapel':i=0;w=o.w;break;
  case 'ruin':if(!o.w)return false;i=1;w=o.w;h=o.h+1.25;break;
  case 'rubble':if(zoneId!=='solgaard')return false;i=2;w=o.w;break;
  case 'tower':i=3;w=o.w+.35;break;
  case 'tree':i=v%3===1?5:zoneId==='mawles'&&v%2?6:4;h=o.height||2.6+(o.r||.6)*1.25;break;
  case 'deadTree':i=zoneId==='taxorr'&&v%3===0?6:7;h=2.6+(o.r||.6);break;
  case 'rock':i=['frontier','war','bolspock','west-relay'].includes(zoneId)?9:8;w=(o.r||.6)*2.14;break;
  case 'pillar':i=10;h=1.8;break;
  case 'deadTrunk':case 'log':i=11;w=o.w||1.9;break;
  default:return false;
 }
 const [,,sw,sh]=landscapeRects[i];
 w??=h*sw/sh;h??=w*sh/sw;
 const x=o.x+(o.w||0)/2,y=o.y+(o.h||(kind==='rock'?h*.48:kind==='deadTrunk'?h*.4:0));
 const faded=landmarks.some(p=>Math.abs(p.x-x)<w/2+.55&&p.y<y&&p.y>y-h);
 shade(g,x*S,y*S,w*S*.59,w*S*.14,.4);
 return bitmap('landscape-props',i,g,(x-w/2)*S,(y-h)*S,w*S,h*S,faded?.32:1);
}
function sceneryOpacity(o,actors){
 const x=o.x+(o.w||0)/2,y=o.y+(o.h||0);
 const extent=o.w||o.size||o.height||(o.type==='tree'||o.type==='deadTree'?3.6:(o.r||.55)*2);
 const height=o.type==='wall'?o.h+.48:o.h?Math.max(o.h+1.6,o.size||0):extent*1.25;
 return actors.some(a=>a.hp!==0&&a.y<y&&a.y>y-height&&Math.abs(a.x-x)<extent*.55+.4)?.28:1;
}

function outdoorBackdrop(zone){
 if(!['solgaard','frontier'].includes(zone.id)||!ready())return null;
 if(outdoorGrounds.has(zone.obstacles))return outdoorGrounds.get(zone.obstacles);
 const S=26,{width,height}=root.RemnantWorld.dimensions(zone),c=root.document.createElement('canvas');c.width=width*S;c.height=height*S;const g=c.getContext('2d',{alpha:false});if(!g)return null;
 g.fillStyle='#344b3a';g.fillRect(0,0,c.width,c.height);terrain(g,zone.id,{x:0,y:0,w:c.width,h:c.height},S);frontierGround(g,zone,S);
 outdoorWetlands(g,zone,S);
 outdoorGrounds.set(zone.obstacles,c);return c;
}

function shade(g,x,y,rx,ry,alpha=.28){g.save();g.translate(x,y);g.scale(1,ry/rx);const grad=g.createRadialGradient(0,0,0,0,0,rx);if(grad?.addColorStop){grad.addColorStop(0,`rgba(4,12,11,${alpha})`);grad.addColorStop(.6,`rgba(4,12,11,${alpha*.6})`);grad.addColorStop(1,'#040c0b00');g.fillStyle=grad;}else g.fillStyle='#08130c55';g.beginPath();g.arc(0,0,rx,0,TAU);g.fill();g.restore();}
function caveTexture(g,{x,y,w,h},S,alpha){
 const source=image('cave');
 if(!source)return false;
 const key='cave';
 let cache=patterns.get(g);
 if(!cache){cache=new Map();patterns.set(g,cache);}
 let pattern=cache.get(key);
 if(!pattern){pattern=g.createPattern(source,'repeat');if(pattern)cache.set(key,pattern);}
 if(!pattern)return false;
 const unit=7*S/source.naturalWidth;
 g.save();g.globalAlpha*=alpha;g.scale(unit,unit);g.fillStyle=pattern;
 g.fillRect(x/unit,y/unit,w/unit,h/unit);g.restore();
 return true;
}
function cavePool(g,p,S){if(bitmap('caveprops',Math.floor(p.x+p.y)%2,g,p.x*S,p.y*S,p.w*S,p.h*S))return;wetPatch(g,p,S,'cave');}
function caveGround(g,bounds,pools,S=1,deep=false){
 g.fillStyle=deep?'#3f3e55':'#335454';g.fillRect(bounds.x,bounds.y,bounds.w,bounds.h);
 const textured=caveTexture(g,bounds,S,.84);
 const {x,y,w,h}=bounds,light=g.createLinearGradient(x,y,x+w,y+h);
 light.addColorStop(0,deep?'#151432a0':'#0b172c70');light.addColorStop(.48,deep?'#49386e91':'#133b3918');light.addColorStop(1,deep?'#241834ad':'#070c2163');
 g.fillStyle=light;g.fillRect(x,y,w,h);
 for(const pool of pools)cavePool(g,pool,S);
 return textured;
}
function caveReady(){return !!(image('cave')&&image('cavewalls')&&image('caveprops')&&image('props'));}
function tombStone(g,w,h,S){
 g.fillStyle='#594d40';g.fillRect(0,0,w,h);
 terrain(g,'solgaard',{x:0,y:0,w,h},S,.73);
 g.fillStyle='#85624162';g.fillRect(0,0,w,h);
 g.save();g.scale(S,S);
 for(let row=0,y=.2;y<h/S;y+=.61,row++)for(let x=-.6+(row%2)*.52;x<w/S;x+=1.09){
  const j=grain(Math.round(x*17),row,517),cx=x+(j-.5)*.08,cy=y+(j-.5)*.05,ww=.46+j*.04,hh=.245;
  g.beginPath();g.moveTo(cx-ww,cy-hh*.8);g.lineTo(cx-ww*.7,cy-hh);g.lineTo(cx+ww*.92,cy-hh*.94);g.lineTo(cx+ww,cy+hh*.64);g.lineTo(cx+ww*.7,cy+hh);g.lineTo(cx-ww*.9,cy+hh*.9);g.closePath();g.fillStyle=j<.5?'#b9a38315':'#332e291c';g.fill();g.strokeStyle='#2e2a2648';g.lineWidth=.024;g.stroke();g.strokeStyle='#ceb68e23';g.lineWidth=.016;g.beginPath();g.moveTo(cx-ww*.7,cy-hh*.87);g.lineTo(cx+ww*.85,cy-hh*.81);g.stroke();
 }
 g.restore();
}
function tombGround(g,zone,S=1){
 const world=root.RemnantWorld,{width,height}=world.dimensions(zone),w=width*S,h=height*S;
 g.fillStyle='#19191f';g.fillRect(0,0,w,h);
 terrain(g,'cave',{x:0,y:0,w,h},S,.28);
 const edge=(y,side)=>{const {x,halfWidth}=world.tombCrossSection(y);return (x+side*halfWidth)*S;};
 g.save();g.beginPath();g.moveTo(edge(1,-1),S);
 for(let i=1;i<=height;i+=.25)g.lineTo(edge(i,-1),i*S);
 for(let i=height;i>=1;i-=.25)g.lineTo(edge(i,1),i*S);
 g.closePath();g.clip();tombStone(g,w,h,S);g.restore();
 for(const side of [-1,1]){
  g.beginPath();g.moveTo(edge(1,side),S);
  for(let y=1;y<=height;y+=.25)g.lineTo(edge(y,side),y*S);
  g.lineWidth=.42*S;g.strokeStyle='#211f1b77';g.stroke();
  for(let y=.8;y<height;y+=.42){
   const x=edge(y,side),j=grain(Math.round(y*19),side,113),w=(.12+j*.035)*S,h=(.17+j*.025)*S,yy=y*S;
   g.beginPath();g.moveTo(x-w,yy-h*.7);g.lineTo(x-w*.6,yy-h);g.lineTo(x+w*.85,yy-h*.86);g.lineTo(x+w,yy+h*.7);g.lineTo(x+w*.6,yy+h);g.lineTo(x-w*.8,yy+h*.87);g.closePath();g.fillStyle=j<.5?'#726851':'#84785e';g.fill();g.strokeStyle='#28272188';g.lineWidth=.018*S;g.stroke();g.strokeStyle='#cab38a59';g.lineWidth=.024*S;g.beginPath();g.moveTo(x-w*.75,yy-h*.6);g.lineTo(x-w*.45,yy-h*.8);g.lineTo(x+w*.68,yy-h*.68);g.stroke();
  }
 }
 for(const [i,y] of [4.3,13.8,21.1,29.4,37.8,45.6,53.5,60.3].entries()){
  const {x,halfWidth}=world.tombCrossSection(y);
  for(const side of [-1,1]){
   const bx=(x+side*(halfWidth-.45))*S,by=y*S;
   const glow=g.createRadialGradient(bx,by,0,bx,by,2.3*S);
   glow.addColorStop(0,i%2?'#dcaf5959':'#80c8ac4a');glow.addColorStop(1,'#3b332800');
   g.fillStyle=glow;g.fillRect(bx-2.3*S,by-2.3*S,4.6*S,4.6*S);
   shade(g,bx,by,.43*S,.24*S,.62);g.fillStyle='#40362e';g.fillRect(bx-.14*S,by-.41*S,.28*S,.44*S);
   g.fillStyle='#b79758';g.beginPath();g.ellipse(bx,by-.36*S,.20*S,.11*S,0,0,TAU);g.fill();
   g.fillStyle=i%2?'#f5cc82':'#b5ecd6';g.beginPath();g.ellipse(bx,by-.45*S,.09*S,.13*S,0,0,TAU);g.fill();
  }
 }
 g.save();g.translate(10*S,4.5*S);g.scale(S,S);g.strokeStyle='#d5af6a83';g.lineWidth=.055;
 for(const r of [1.2,1.9,2.7]){g.beginPath();g.arc(0,0,r,0,TAU);g.stroke();}
 g.rotate(Math.PI/4);g.strokeRect(-1.5,-1.5,3,3);g.restore();
}
let tombBitmap=null;
function tombBackdrop(zone){
 if(!ready()||!image('cave'))return null;
 if(!tombBitmap){
  const {width,height}=root.RemnantWorld.dimensions(zone),scale=28;
  tombBitmap=root.document.createElement('canvas');tombBitmap.width=width*scale;tombBitmap.height=height*scale;
  tombGround(tombBitmap.getContext('2d',{alpha:false}),zone,scale);
 }
 return tombBitmap;
}
function caveScenery(g,bounds,pools,items,S){
 caveGround(g,bounds,pools,S,items.deepCave);
 if(items.theme==='cave'&&!landscapeArena(g,items,S))return false;
 if(items.deepCave){
  const groundOrder=o=>o.y+(o.h||0);
  for(const o of [...items.obstacles,...items.props].sort((a,b)=>groundOrder(a)-groundOrder(b))){
   if(o.type==='caveCrystal')caveCrystal(g,o,S);else obstacle(g,o,{S,zoneId:'cave'});
  }
  return;
 }
 for(const o of items.obstacles)obstacle(g,o,{S,zoneId:'cave'});
 for(const p of items.props||[])frontierProp(g,p,S);
}
// Motion is painted below the actors in the same coordinates as the banks.
// Each short channel ends before the next bridge or rock shelf.
const grottoStreams=[[819,190,812,231,29],[807,305,761,363,23],[761,370,807,423,18],
 [811,425,852,464,18],[852,464,838,506,19],[822,515,778,553,16],[775,558,808,632,21],
 [799,720,790,789,21],[790,790,856,845,21],[856,846,842,918,16]];
const grottoVeins=[[519,211,32],[809,388,82],[856,135,161],[1240,249,53],[986,666,38],[1556,521,42],[378,149,32],[726,499,42]];
function grottoMotion(w,h,deep,g,camera,v,now,lean){
 const sx=w/1672,sy=h/941,t=now*.001;
 const visible=(x,y,r)=> (x+r)*sx>camera.x&&(x-r)*sx<camera.x+v.w&&(y+r)*sy>camera.y&&(y-r)*sy<camera.y+v.h;
 g.save();g.scale(sx,sy);g.lineCap='round';g.globalCompositeOperation='screen';
 function rings(x,y,r){
  if(!visible(x,y,r))return;
  for(let i=0;i<3;i++){
   const phase=(t*.68+i/3)%1;
   g.globalAlpha=.62*Math.sin(phase*Math.PI);g.lineWidth=1.35;
   g.beginPath();g.ellipse(x,y,r*(.14+phase),r*(.05+.19*phase),0,0,TAU);g.stroke();
  }
 }
 g.strokeStyle='#c3fbff';
 const fx=deep?226:826,fy=deep?191:162,spread=deep?28:82;
 if(visible(fx,fy,177)){
  const n=lean?12:deep?18:36;
  for(let i=0;i<n;i++){
   const a=(t*(.92+i%5*.091)+i*.618)%1;
   const x=fx+((i+.5)/n-.5)*spread-(deep?21*(1-a)**3:0);
   const y=(deep?77:0)+(fy-(deep?77:0))*a*a;
   g.globalAlpha=.62*Math.sin(a*Math.PI);g.lineWidth=.8+i%4*.52;
   g.beginPath();g.moveTo(x,y);g.lineTo(x+(deep?3*(1-a):Math.sin(i)),y+(13+i%10)*a);g.stroke();
  }
  rings(fx,fy+5,deep?56:72);
  g.fillStyle='#deffff';
  for(let i=0;i<(lean?7:20);i++){
   const a=(i*.712+t*1.6)%1;
   g.globalAlpha=.48*(1-a);
   g.beginPath();g.arc(fx+Math.sin(i*8.5)*(spread*.47+22*a),fy+3-72*a*(1-a),1+i%3,0,TAU);g.fill();
  }
 }
 if(deep){
  rings(1399,651,33);rings(1292,717,41);rings(212,247,23);
  for(const [x,y,r] of grottoVeins){
   if(!visible(x,y,r))continue;
   const pulse=.5+.5*Math.sin(t*1.73+x);
   const glow=g.createRadialGradient(x,y,0,x,y,r);
   glow.addColorStop(0,'#ffa2ff');glow.addColorStop(1,'#8936ff00');
   g.globalAlpha=.16+.37*pulse;g.fillStyle=glow;g.fillRect(x-r,y-r,r*2,r*2);
   g.globalAlpha=pulse**7;g.fillStyle='#fffaff';g.beginPath();
   g.moveTo(x,y-10);g.lineTo(x+1,y-1);g.lineTo(x+6,y);g.lineTo(x+1,y+1);
   g.lineTo(x,y+10);g.lineTo(x-1,y+1);g.lineTo(x-6,y);g.lineTo(x-1,y-1);g.fill();
  }
 }else{
  g.lineWidth=1.25;
  for(const [u,b,x,y,r] of grottoStreams){
   if(!visible(x,y,100))continue;
   for(let i=0;i<(lean?3:7);i++){
    const a=(t*47/(y-b)+i*.618)%1,c=u+(x-u)*a+Math.cos(i*15+b)*r,d=b+(y-b)*a;
    g.globalAlpha=.54*Math.sin(a*Math.PI);
    g.beginPath();g.moveTo(c-6,d);g.quadraticCurveTo(c,d+3,c+6,d);g.stroke();
   }
  }
 }
 g.restore();
}
function caveWall(g,o,S){
 const {x,y,w,h}=o,horizontal=w>=h,length=horizontal?w:h,width=horizontal?h:w;
 const count=Math.max(1,Math.ceil(length/(width*1.42))),slice=length/count;
 for(let i=0;i<count;i++){
  const random=Math.sin((x+1.3)*7.98+(y+.28)*4.52+i*2.17);
  const start=Math.max(0,i*slice-.23*width),end=Math.min(length,(i+1)*slice+.26*width);
  const crossInset=(1-Math.abs(random))*.11*width;
  const xx=(x+(horizontal?start:crossInset))*S,yy=(y+(horizontal?crossInset:start))*S;
  const ww=(horizontal?end-start:width-2*crossInset)*S,hh=(horizontal?width-2*crossInset:end-start)*S;
  const variant=(horizontal?0:2)+Number(random>.05);
  if(image('cavewalls')){
   if(Math.abs(random)>.55){
    g.save();g.translate(xx+ww,yy);g.scale(-1,1);
    bitmap('cavewalls',variant,g,0,0,ww,hh);g.restore();
   }else bitmap('cavewalls',variant,g,xx,yy,ww,hh);
   continue;
  }
  // Keep the fallback ragged even while the sprite atlas loads.
  const ramp=g.createLinearGradient(xx,yy,xx+ww*.25,yy+hh);
  ramp.addColorStop(0,'#778685');ramp.addColorStop(.55,'#526669');ramp.addColorStop(1,'#1c3139');
  g.beginPath();g.moveTo(xx,yy+hh*.34);g.lineTo(xx+ww*.19,yy+hh*.07);
  g.lineTo(xx+ww*.43,yy+hh*.03);g.lineTo(xx+ww*.62,yy+hh*.18);g.lineTo(xx+ww*.83,yy+hh*.09);
  g.lineTo(xx+ww,yy+hh*.44);g.lineTo(xx+ww*.94,yy+hh*.85);g.lineTo(xx+ww*.64,yy+hh*.97);
  g.lineTo(xx+ww*.31,yy+hh*.88);g.lineTo(xx+ww*.09,yy+hh*.94);g.closePath();
  g.fillStyle=ramp;g.fill();
 }
 return true;
}
function caveCrystal(g,p,S){
 const size=S*(p.size||1);
 g.save();g.translate(p.x*S,p.y*S);g.scale(size,size);shade(g,.05,.07,.6,.23,.52);
 const glow=g.createRadialGradient(0,-.22,.02,0,-.22,.93);
 glow.addColorStop(0,p.size&&p.variant%2?'#b693fd55':'#88ffe755');glow.addColorStop(1,'#61f2d800');
 g.fillStyle=glow;g.fillRect(-1,-1.2,2,2);
 if(bitmap('caveprops',2+(p.variant||0)%2,g,-.67,-.97,1.34,1.15)){g.restore();return true;}
 for(const [x,h,lean] of [[-.22,.44,-.16],[.16,.61,.13],[0,.93+(p.variant||0)*.035,-.045]]){
  g.fillStyle='#3c999b';g.beginPath();g.moveTo(x-.15,0);g.lineTo(x-.13,-h*.7);
  g.lineTo(x+lean,-h);g.lineTo(x+.16,-h*.66);g.lineTo(x+.12,-.02);g.closePath();g.fill();
  g.fillStyle='#a0f0d2b8';g.beginPath();g.moveTo(x+.02,-.05);g.lineTo(x+lean,-h);
  g.lineTo(x+.16,-h*.66);g.lineTo(x+.12,-.02);g.closePath();g.fill();
 }
 g.restore();return true;
}
function wall(g,o,S){const x=o.x*S,y=o.y*S,w=o.w*S,h=o.h*S,rise=.48*S;g.save();shade(g,x+w/2+.3*S,y+h+.18*S,w*.65,h*.55+.25*S,.32);g.fillStyle='#514c42';g.fillRect(x,y-rise,w,h+rise);g.save();g.beginPath();g.rect(x,y-rise,w,h+rise);g.clip();terrain(g,'solgaard',{x,y:y-rise,w,h:h+rise},S,.85);g.restore();const cap=g.createLinearGradient(x,y-rise,x,y+h);if(cap?.addColorStop){cap.addColorStop(0,'#c0b59c55');cap.addColorStop(.5,'#38372e28');cap.addColorStop(1,'#101c1777');g.fillStyle=cap;g.fillRect(x,y-rise,w,h+rise);}g.strokeStyle='#1c272359';g.lineWidth=.025*S;const block=.44*S;for(let yy=y-rise;yy<y+h;yy+=block){g.beginPath();g.moveTo(x,yy);g.lineTo(x+w,yy);g.stroke();for(let xx=x+(Math.round(yy/block)%2)*block;xx<x+w;xx+=block*1.8){g.beginPath();g.moveTo(xx,yy);g.lineTo(xx,Math.min(y+h,yy+block));g.stroke();}}g.fillStyle='#c7bda255';g.fillRect(x,y-rise,w,.065*S);g.restore();return true;}
// Anchors match the bottom of each sprite, independently of its collision depth.
ATLAS.garrison={rects:[
 [0,0,443,422],[452,10,427,412],[883,90,450,291],[1341,8,433,415],
 [94,430,284,457],[449,460,428,418],[905,478,408,387],[1335,514,435,331]
]};
const postArt={command:0,infirmary:1,horseCart:2,commissary:3,watch:4,supplyStack:5,bunk:6,burntCart:7};
// A side view needs upright posts. Cache a two-metre section with braces.
let eastPalisade;
function eastWall(){
 if(eastPalisade)return eastPalisade;
 const c=root.document.createElement('canvas');c.width=128;c.height=400;
 const g=c.getContext('2d');g.translate(64,0);
 for(let i=0;i<10;i++){
  const x=(i%2)*37-18.5,y=214+(i>>1)*40+i%2*13,h=142+(i*17)%26;
  const wood=g.createLinearGradient(x-16,0,x+16,0);
  ['#3b241b','#aa8058','#815638','#5e3a27','#2e1c19'].forEach((color,j)=>wood.addColorStop(j/4,color));
  g.fillStyle=wood;g.fillRect(x-16,y-h,32,h);
  g.fillStyle=i%3?'#ad835c':'#c5996f';g.beginPath();g.moveTo(x-16,y-h);g.lineTo(x-2,y-h-30);g.lineTo(x+16,y-h);g.fill();
  g.fillStyle='#8b5837';g.beginPath();g.moveTo(x-2,y-h-30);g.lineTo(x+16,y-h);g.lineTo(x,y-h+4);g.fill();
  for(const shift of [-8,-2,6]){g.fillStyle='#311f195e';g.fillRect(x+shift,y-h+7,2,h*.72);}
  for(const shift of [16,20,h-24]){
   g.fillStyle='#33231b';g.fillRect(x-17,y-h+shift,34,5);
   g.fillStyle='#b08557';g.fillRect(x-13,y-h+shift,19,2);
  }
 }
 eastPalisade=c;return c;
}
function garrison(g,o,S){
 const i=postArt[o.type],x=o.x*S,y=(o.y+o.h)*S,w=o.w*S;
 if(i!==undefined){
  const r=ATLAS.garrison.rects[i],h=w*r[3]/r[2];
  shade(g,x+w*.55,y-.11*S,w*.65,Math.max(.4*S,o.h*S*.44),.56);
  shade(g,x+w*.51,y-.05*S,w*.51,.23*S,.62);
  return bitmap('garrison',i,g,x,y-h,w,h);
 }
 if(o.type==='stockade'||o.type==='stockadeSide'){
  const side=o.type==='stockadeSide';
  shade(g,x+w*.52,y-.18*S,w*.8,side?1.37*S:.52*S,.56);
  if(side){
   // Low end caps leave the towers' doors and banners visible.
   const h=o.atTower?2.45:4;
   g.drawImage(eastWall(),x+w*.5-.64*S,y-h*S,1.28*S,h*S);
  }else{
   g.save();g.translate(x,y);g.transform(1,.18,0,1,0,0);
   bitmap('frontier',3,g,-w*.12,-2.47*S,w*1.24,2.28*S);g.restore();
  }
  return true;
 }
 return false;
}
function fieldDetail(g,p,S){
 g.save();g.translate(p.x*S,p.y*S);g.scale(S,S);
 if(p.type==='bearTrack'){
  g.fillStyle='#28190cc9';
  for(let j=0;j<3;j++){
   const x=(j%2)*.8-.3,y=-j*1.07;
   g.beginPath();g.ellipse(x,y,.33,.24,.13,0,TAU);g.fill();
   for(let k=-2;k<=2;k++){g.beginPath();g.ellipse(x+k*.173,y-.35+k*k*.031,.067,.114,k*.12,0,TAU);g.fill();}
  }
 }else if(p.type==='stretcher'){
  shade(g,0,.04,1.39,.39,.55);
  g.rotate(-.16);g.fillStyle='#412415';
  for(const x of [-.72,.68])g.fillRect(x,-.57,.105,.66);
  g.fillStyle='#856440';g.fillRect(-1.23,-.61,2.46,.11);g.fillRect(-1.23,-.22,2.46,.11);
  g.fillStyle='#e0c598';g.fillRect(-.92,-.57,1.84,.39);
  g.fillStyle='#ae9370';g.fillRect(-.92,-.23,1.84,.1);g.fillStyle='#fff4d8';g.fillRect(-.87,-.55,.37,.32);
 }else{
  shade(g,0,0,.77,.23,.61);
  g.fillStyle='#51301e';g.fillRect(-.49,-.76,.98,.77);
  g.fillStyle='#93683c';g.fillRect(-.46,-.72,.92,.16);
  g.fillStyle='#d9b076';for(const x of [-.41,.34])g.fillRect(x,-.74,.074,.73);
  g.fillStyle='#ecdab2';g.fillRect(-.24,-.51,.48,.45);
  g.fillStyle='#ae3320';g.fillRect(-.055,-.46,.11,.34);g.fillRect(-.17,-.34,.34,.11);
 }
 g.restore();
}
// Road edges, cart tracks, scorch marks and windblown grasses are baked once.
function outpostGround(g,zone,S){
 const {width,height}=zone;
 g.save();g.scale(S,S);
 let seed=590;
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 function stain(x,y,w,h,color){
  g.save();g.translate(x,y);g.scale(w,h);
  const fill=g.createRadialGradient(0,0,0,0,0,1);
  fill.addColorStop(0,color);fill.addColorStop(1,'transparent');g.fillStyle=fill;
  g.fillRect(-1,-1,2,2);g.restore();
 }
 g.fillStyle='#982d0a38';g.fillRect(0,0,width,height);
 for(let i=0;i<250;i++){
  const x=width*rand(),y=height*rand();
  stain(x,y,2+rand()*8,1+rand()*4,['#3f251aac','#c57c465e','#1d1a1c9e','#d491503e'][i%4]);
 }
 g.fillStyle='#b6895085';g.beginPath();g.moveTo(0,20.8);g.lineTo(37.4,20.8);g.lineTo(43.7,28);
 g.lineTo(43.7,height);g.lineTo(0,height);g.closePath();g.fill();
 stain(20,33,24,15,'#c79c567d');
 for(const o of zone.obstacles){
  if(o.type==='burntCart'||o.type==='ruin'||o.type==='deadTree')stain(o.x+(o.w||0)*.5,o.y,4.1,2.4,'#170e0bde');
 }
 for(let i=0;i<525;i++){
  const x=width*rand(),y=height*rand();
  if(x<43.7&&y>20.8&&rand()>.2)continue;
  g.strokeStyle=rand()<.5?'#9d713784':'#37220f80';g.lineWidth=.034;g.beginPath();
  for(let k=0;k<14;k++){
   const px=x+rand()*1.1,py=y+rand()*.38;
   g.moveTo(px,py);g.lineTo(px+rand()*.26-.08,py-rand()*.31);
  }g.stroke();
 }
 function road(points,w,main=false){
  const route=roundedRoute(points,w);
  g.lineCap='round';g.lineJoin='round';
  g.beginPath();for(const [x,y] of route)g.lineTo(x,y);
  for(const [factor,col] of [[1.38,'#45231126'],[1.19,'#dfa45e46'],[1,'#e7b36f51'],[.8,'#f1c88c3d']]){
   g.strokeStyle=col;g.lineWidth=w*factor;g.stroke();
  }
  for(let i=1;i<route.length;i++){
   const [x,y]=route[i-1],dx=route[i][0]-x,dy=route[i][1]-y,len=Math.hypot(dx,dy);
   if(!len)continue;
   g.save();g.translate(x,y);g.rotate(Math.atan2(dy,dx));
   for(const side of [-1,1]){
    if(main){
     g.fillStyle='#47240d64';g.fillRect(0,side*.67,len,.083);
     g.fillStyle='#f6cd864d';g.fillRect(0,side*.67+.087,len,.052);
    }
    for(let d=0;d<len;d+=.055){
     const offset=side*w*(rand()*.35+.32);
     g.fillStyle=rand()>.5?'#43231350':'#f1cf954c';
     g.fillRect(d,offset,.04+rand()*.19,.025+rand()*.082);
    }
   }
   g.restore();
  }
 }
 road([[3,28],[16,28.3],[24,28],[32,30]],1.92);
 road([[20.8,22],[21.1,29],[19.2,34],[16,38],[16,44.8],[25,45],[38,45]],1.82);
 road([[23,33.5],[28,37],[25,41],[25,45]],2.15);
 road([[28,37],[37,37],[41,39],[40,43]],1.6);
 road([[50,24.6],[45,16],[29,9],[15,13],[1,10]],1.52);
 road([[66,23],[69,32],[78,37],[91,40]],1.33);
 road(zone.road,3.16,true);
 for(let i=0;i<28;i++){
  const x=rand()*95,y=rand()*48;
  if(x<45&&y>19||Math.abs(y-25)<5)continue;
  stain(x,y,2.6,1.65,'#281b19bf');
  for(let j=0;j<16;j++){
   g.save();g.translate(x+(rand()-.5)*3.2,y+(rand()-.5)*1.82);g.rotate(rand()*Math.PI);
   const l=.13+rand()*.98;g.fillStyle='#261916c7';g.fillRect(0,0,l,.1);g.fillStyle='#ba825895';g.fillRect(0,0,l,.031);g.restore();
  }
 }
 g.restore();
}

const FRONTIER_PROPS={tent:0,medicalTent:1,guardhouse:2,palisade:3,gate:4,wagon:5,wheel:6,frontierDeadTree:7,grain:8,barrels:9,crater:10,rubble:11};
function frontierPropBox(o){
 const index=FRONTIER_PROPS[o.type];
 if(index===undefined)return null;
 const w=o.w||(o.r?Math.min(o.size||2,o.r*2.55):o.size)||(o.type==='palisade'?1.65:2),r=ATLAS.frontier.rects[index],h=w*r[3]/r[2];
 return {index,x:o.x+(o.w||0)/2-w/2,y:o.y+(o.h||o.r*.6||0)-h,w,h};
}
function frontierObstacleOpacity(o,actors,S=60){
 let box=frontierPropBox(o);
 if(!box&&o.type==='deadTree'){
  const h=2.5+(o.r||.6),w=h*.95;
  box={x:o.x-w/2,y:o.y-h,w,h};
 }else if(!box&&o.type==='rock'){
  const w=(o.r||.6)*2.15,h=w*.9;
  box={x:o.x-w/2,y:o.y-h,w,h};
 }
 if(!box)return 1;
 const coversActor=actors.some(actor=>{
  if(actor.hp<=0||actor.y<=box.y||actor.y>=box.y+box.h)return false;
  const art=root.RemnantActors,height=80*art.heightFor(actor)/S,{rx}=art.groundMetrics(actor,height);
  return actor.x+rx>box.x&&actor.x-rx<box.x+box.w;
 });
 return coversActor ? .22 : 1;
}
function frontierProp(g,o,S=1){
 if(o.type==='caveCrystal')return caveCrystal(g,o,S);
 if(o.type==='aidBox'||o.type==='stretcher'||o.type==='bearTrack'){fieldDetail(g,o,S);return true;}
 if(meadowProp(g,o,S))return true;
 const box=frontierPropBox(o);
 if(!box)return false;
 const {index}=box,w=box.w*S,h=box.h*S,x=(box.x+box.w/2)*S,y=(box.y+box.h)*S;
 if(o.r||o.w)shade(g,x+.08*S,y-.06*S,w*.63,Math.max(.18*S,w*.21),.39);
 if(bitmap('frontier',index,g,box.x*S,box.y*S,w,h))return true;
 g.save();g.fillStyle=o.type==='medicalTent'?'#c4b9a1':o.type==='crater'?'#202321':'#75694f';g.strokeStyle='#302d24';g.lineWidth=.04*S;if(o.type==='palisade'){for(let i=0;i<5;i++){const xx=x-w/2+i*w/5;g.beginPath();g.moveTo(xx,y);g.lineTo(xx,y-h*.8);g.lineTo(xx+w/10,y-h);g.lineTo(xx+w/5,y-h*.8);g.lineTo(xx+w/5,y);g.closePath();g.fill();g.stroke();}}else if(o.type==='wheel'){g.beginPath();g.ellipse(x,y,w/2,w/3,0,0,TAU);g.stroke();for(let i=0;i<6;i++){g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(i*TAU/6)*w/2,y+Math.sin(i*TAU/6)*w/3);g.stroke();}}else{g.fillRect(x-w/2,y-h,w,h);g.strokeRect(x-w/2,y-h,w,h);}g.restore();return true;}
function frontierGround(g,zone,S=1){if(zone.id==='frontier')outpostGround(g,zone,S);}
// Bronze fire basket. Draw it in the scenery depth pass so foreground
// characters cover both the ironwork and the flame. Weather adds the spill.
function valeTorch(g,o,S,now,lit){
 g.save();g.translate(o.x*S,o.y*S);g.scale(S,S);
 shade(g,0,0,.34,.115,.55);
 g.fillStyle='#302222';g.fillRect(-.087,-o.height,.174,o.height);
 g.fillStyle='#86522b';g.fillRect(-.05,-o.height,.067,o.height);
 for(const y of [-.12,-.32,-.91]){
  g.fillStyle='#352729';g.fillRect(-.12,y,.24,.1);
  g.fillStyle='#c08b48';g.fillRect(-.11,y,.22,.036);
 }
 g.translate(0,-o.height);
 g.fillStyle='#382426';g.beginPath();g.moveTo(-.255,0);g.lineTo(.255,0);
 g.lineTo(.125,.345);g.lineTo(-.125,.345);g.closePath();g.fill();
 g.fillStyle=lit?'#ff8c26':'#85512c';
 for(const x of [-.145,0,.145])g.fillRect(x-.021,.067,.042,.156);
 g.fillStyle='#d2a053';g.fillRect(-.277,-.035,.554,.062);g.fillRect(-.155,.26,.31,.055);
 if(lit){
  const t=now*.001+o.x*1.37,wind=Math.sin(t*5.2)*.11;
  for(let i=0;i<3;i++){
   const a=t*10+i*2.1,w=.235-i*.054,h=(.83-i*.2)*(1+.13*Math.sin(a)+.06*Math.cos(a*1.7));
   const tip=wind+.11*Math.sin(a*.7);
   g.fillStyle=['#ff5810','#ffb91c','#fffcd0'][i];g.beginPath();g.moveTo(0,.04);
   g.bezierCurveTo(-w*1.7,0,-w*.65,-h*.55,tip,-h);
   g.bezierCurveTo(tip*.4,-h*.53,w*2,-h*.22,w*.7,-.04);
   g.quadraticCurveTo(w*.42,.045,0,.04);g.fill();
  }
  for(let i=0;i<3;i++){
   const f=(t*.82+i*.34)%1;
   g.fillStyle='#ffda6c';g.beginPath();g.arc(.19*Math.sin(i*3+t*4)+wind*f,-.51-f*.79,.035*(1-f),0,TAU);g.fill();
  }
 }
 g.restore();
}
function obstacle(g,o,{S=1,zoneId='irrowa',viewer=null,landmarks=[],now=0,torchesLit=false}={}){
 if(o.type==='valeTorch'){valeTorch(g,o,S,now,torchesLit);return true;}
 if(o.crag!=null){
  shade(g,o.x*S,o.y*S,o.r*S*1.15,o.r*S*.56,.54);
  if(root.RemnantSouthFX.crag(g,o.crag,o.x*S,(o.y+o.r*.32)*S,o.r*S*2.35))return true;
 }
 if(o.type==='valleyFence')return penFence(g,o,S);
 if(zoneId==='frontier'&&garrison(g,o,S))return true;
 if(landscapeObject(g,o,S,zoneId,landmarks))return true;
 if(zoneId==='arragona'&&arragonaProp(g,o,S,viewer))return true;
 if(o.type==='caveWall')return caveWall(g,o,S);
 if(o.type==='caveSpire')return caveCrystal(g,o,S);
 if(o.type==='cavePool'||o.type==='valePool')return true; // Painted with the ground, below wall faces and actors.
 if(['lotusLake','cliff','cliffBank','mountainWall'].includes(o.type))return true;if(meadowProp(g,o,S))return true;
 if(Object.hasOwn(FRONTIER_PROPS,o.type))return frontierProp(g,o,S);if(!image('props'))return false;const type=o.type||'tree',x=o.x*S,y=o.y*S;let index=4,w,h,dx=x,dy=y;
 if(type==='wall')return wall(g,o,S);
 if(type==='ruin'){w=o.w*S;h=(o.h+1.15)*S;dx=x;dy=(o.y+o.h)*S;index=0;}
 else if(type==='tower'){w=(o.w+.25)*S;h=(o.h+2.1)*S;dx=x+o.w*S/2;dy=(o.y+o.h)*S;index=2;}
 else if(type==='pillar'){h=1.8*S;w=1.05*S;index=3;}
 else if(type==='log'||type==='deadTrunk'){w=(o.w||1.9)*S;h=(o.h||.8)*S+.32*S;dx=x+(o.w||0)*S/2;dy=y+(o.h||0)*S;index=7;}
 else if(type==='rock'){w=(o.r||.6)*2.15*S;h=w*.9;index=(o.variant||0)%2?11:10;}
 else if(type==='deadTree'){h=(2.5+(o.r||.6))*S;w=h*.95;index=['bolspock','war','frontier'].includes(zoneId)?13:(o.variant||0)%2?9:8;}
 else{h=(o.height||2.6+(o.r||.6)*1.25)*S;w=h*((o.variant||0)%3===1?.7:1.05);index=(o.variant||0)%3===1?5:4;}
 if(type==='ruin'){shade(g,dx+w*.55,dy+.18*S,w*.62,o.h*S*.45,.32);return bitmap('props',index,g,dx,dy-h,w,h);}
 shade(g,dx+w*.13,dy+.12*S,w*.57,Math.max(.18*S,w*.18),.3);let alpha=1;
 if(['tree','deadTree'].includes(type)){if(viewer&&Math.abs(viewer.x*S-dx)<w*.48&&viewer.y*S<dy&&viewer.y*S>dy-h*.8)alpha=.43;if(landmarks.some(p=>Math.abs(p.x*S-dx)<w*.5+.7*S&&p.y*S<dy+.3*S&&p.y*S>dy-h*.85))alpha=Math.min(alpha,.28);}
 return bitmap('props',index,g,dx-w/2,dy-h,w,h,alpha);
}
// Baked at most once per resource type. All map instances share the same transparent bitmap.
const RESOURCE_ART=Object.freeze({
 moonstone:{sheet:'moon',index:0,width:1.48},bloodwood:{sheet:'moon',index:1,width:1.64},
 wood:{index:0,width:1.38},stone:{index:1,width:1.18},copper:{index:2,width:1.2},sandal:{index:3,width:1.4},
 'potato':{sheet:'garden0',index:0,width:1.24,plant:true},
 'carrot':{sheet:'garden0',index:1,width:1.22,plant:true},
 'cabbage':{sheet:'garden0',index:2,width:1.26,plant:true},
 'garlic':{sheet:'garden0',index:3,width:1.12,plant:true},
 'rice':{sheet:'garden0',index:4,width:1.39,plant:true},
 'corn':{sheet:'garden0',index:5,width:1.53,plant:true},
 'tomato':{sheet:'garden0',index:6,width:1.35,plant:true},
 'lettuce':{sheet:'garden0',index:7,width:1.12,plant:true},
 'sugarcane':{sheet:'garden1',index:0,width:1.58,plant:true},
 'ginger':{sheet:'garden1',index:1,width:1.2,plant:true},
 'lemon':{sheet:'garden1',index:2,width:1.92,plant:true},
 'juniper':{sheet:'garden1',index:3,width:1.55,plant:true},
 'grapes':{sheet:'garden1',index:4,width:1.64,plant:true},
 'forest-mushroom':{sheet:'garden1',index:5,width:1.17,plant:true},
 'lotus':{sheet:'garden1',index:6,width:1.52,plant:true},
 'honey':{sheet:'garden1',index:7,width:1.37,plant:true,still:true},
 'egg':{sheet:'garden2',index:0,width:1.05,plant:true,still:true},
 'milk':{sheet:'garden2',index:1,width:1.38,plant:true,still:true},
 'shrimp':{sheet:'garden2',index:2,width:1.25,plant:true,still:true},
 'fish':{sheet:'garden2',index:3,width:1.26,plant:true,still:true},
 'chili':{sheet:'garden2',index:4,width:1.19,plant:true},
 'cress':{sheet:'garden2',index:5,width:1.26,plant:true,still:true},
 'kelp':{sheet:'garden2',index:6,width:1.18,plant:true,still:true},
 'spark':{sheet:'garden2',index:7,width:1.3,plant:true},
 'healing-herb':{sheet:'kitchen',index:10,width:1.15,plant:true},
 'energy-herb':{sheet:'kitchen',index:11,width:1.15,plant:true},

});
const resourceSprites=new Map();
function resourceSprite(type){
 const spec=RESOURCE_ART[type];if(!spec)return null;const sheet=spec.sheet||'resources',source=image(sheet);if(!source)return null;
 const cached=resourceSprites.get(type);if(cached?.source===source)return cached;
 const rect=ATLAS[sheet].rects[spec.index],scale=176/Math.max(rect[2],rect[3]),w=Math.ceil(rect[2]*scale)+16,h=Math.ceil(rect[3]*scale)+16;
 const canvas=root.document.createElement('canvas');canvas.width=w;canvas.height=h;const c=canvas.getContext('2d');
 if(!c)return null;c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
 // A soft ground contact is part of the cached image, not rebuilt for every item or animation frame.
 shade(c,w*.5,h-10,w*(spec.plant?.3:.34),Math.max(4,h*.065),.24);
 c.drawImage(source,...rect,8,4,w-16,h-16);
 const sprite={canvas,source,aspect:h/w,foot:(h-10)/h};resourceSprites.set(type,sprite);return sprite;
}
function resource(g,object,S=1,now=0,lit=false){
 const spec=RESOURCE_ART[object.type];if(!spec)return false;
 const sprite=resourceSprite(object.type);if(!sprite)return true; // Avoid flashing the primitive fallback while textures load.
 const w=spec.width*S,h=w*sprite.aspect,x=object.x*S,y=object.y*S,still=reduced();
 g.save();g.translate(x,y);
 if(spec.plant&&!spec.still&&!still)g.rotate(Math.sin(now/1800+object.x*.71+object.y*.37)*.008);
 if(lit&&!sprite.highlight){
  const glow=root.document.createElement('canvas');
  glow.width=sprite.canvas.width;glow.height=sprite.canvas.height;
  const c=glow.getContext('2d');
  c.shadowColor='#83ff87';c.shadowBlur=12;
  c.drawImage(sprite.canvas,0,0);c.globalCompositeOperation='screen';c.globalAlpha=.55;
  c.drawImage(sprite.canvas,0,0);sprite.highlight=glow;
 }
 g.drawImage(lit?sprite.highlight:sprite.canvas,-w/2,-h*sprite.foot,w,h);
 // Copper catches a brief, restrained glint. Wood and vegetables keep their natural material finish.
 const glint=still?0:Math.sin(now/1350+object.x*.51+object.y*.83);
 if((object.type==='copper'||object.type==='moonstone')&&glint>.9){g.globalAlpha*=Math.min(.45,(glint-.9)*4);g.fillStyle='#ffebc5';g.beginPath();g.arc(w*.15,-h*.54,.022*S,0,TAU);g.fill();}
 g.restore();return true;
}
function frontierArenaRoad(g,points,S){dirtRoad(g,points,1.95,S,'war');}
function arena(g,layout,S=60){const {theme}=layout,w=20*S,h=12*S;if(theme==='tomb'){
 tombStone(g,w,h,S);
 g.save();g.translate(10*S,6*S);g.scale(S,S);g.strokeStyle='#d5b47b68';g.lineWidth=.05;
 for(const r of layout.tombBoss?[1.9,2.5,3.6,4.2]:[1.8,2.5]){g.beginPath();g.ellipse(0,0,r,r*.67,0,0,TAU);g.stroke();}
 g.restore();return ready();
}if(theme==='cave'){
 const bounds={x:0,y:0,w,h};
 if(!caveReady()){caveGround(g,bounds,layout.cavePools||[],S,layout.deepCave);return false;}
 return caveScenery(g,bounds,layout.cavePools||[],layout,S)!==false;
}if(theme==='beast-vale'){
 const bounds={x:0,y:0,w,h};
 if(!terrain(g,'mawles',bounds,S,.86))return false;
 valeGround(g,{width:20,height:12,pools:[],ridge:[],trails:layout.trails},S,layout.seed);
 for(let i=0;i<28;i++)meadowProp(g,{x:(i*7.31)%20,y:.76+(i*2.37)%10.5,type:i%4?'meadowGrass':'flowers',size:.6,variant:i%5},S);
 return true;
}if(layout.waterfallBackdrop&&!image('mawles'))return false;if(!terrain(g,theme,{x:0,y:0,w,h},S,.86))return false;if(theme!=='frontier'||!layout.road)dirtRoad(g,cubicRoad([0,10.2],[6,9],[14,6.6],[20,3]),theme==='frontier'?1.2:1.65,S,theme==='swamp'?'swamp':theme==='war'?'war':'forest');

 if(['swamp','war','frontier'].includes(theme))for(let i=0;i<(theme==='swamp'?9:4);i++){const x=1+(i*7.31)%17,y=1+(i*3.77)%9;wetPatch(g,{x,y,w:theme==='swamp'?1.1+i%3*.4:.8+i%3*.3,h:.5+i%3*.13},S,theme==='swamp'?'swamp':'mud');}
 if(theme==='war'||theme==='frontier'){for(let i=0;i<12;i++)shade(g,((i*7.9)%19+.5)*S,((i*3.7)%10+1)*S,(.3+i%3*.2)*S,.2*S,.45);}
 if(theme==='frontier'&&layout.road)frontierArenaRoad(g,layout.road,S);
 if(theme==='mawles'){mawlesArenaGround(g,layout,S);for(let i=0;i<32;i++){
  const x=grain(i,2,layout.seed)*20,y=grain(i,7,layout.seed)*12;
  if(layout.waterfallBackdrop&&x<9&&y<3.6)continue;
  meadowProp(g,{x,y,type:i%3?'meadowGrass':'flowers',size:.48,variant:i%5},S);
 }}
 const vignette=g.createRadialGradient(w/2,h/2,2*S,w/2,h/2,12*S);if(vignette?.addColorStop){vignette.addColorStop(0,'#071b1300');vignette.addColorStop(1,theme==='mawles'?'#46683b33':'#071b1388');g.fillStyle=vignette;g.fillRect(0,0,w,h);}return true;}
function fire(g,x,y,size=1,now=0){const A=root.RemnantActors;if(!A?.texture('effects'))return false;const t=reduced()?0:now/1000;shade(g,x,y,size*.9,size*.4,.4);for(let i=0;i<3;i++){const phase=(t*.9+i*.31)%1;A.fxTexture(g,phase<.35?0:phase<.75?1:2,x+(i-1)*size*.24,y-size*(.8+.18*Math.sin(t*3+i)),size*(1.55+.2*phase),.84,(i-1)*.15);}if(!reduced())A.fxTexture(g,10,x+Math.sin(t)*size*.2,y-size*(1.5+(t*.3)%1),size*2.2,.2);return true;}
function atmosphere(g,zoneId,{x,y,w,h},now,S=1){if(!root.RemnantActors?.texture('effects'))return;const still=reduced(),t=still?0:now/1000,war=['bolspock','war','frontier'].includes(zoneId),swamp=zoneId==='taxorr'||zoneId==='swamp';g.save();g.globalAlpha=.16;const count=war?5:swamp?4:2;for(let i=0;i<count;i++){const px=x+((i*.327+.13+t*.006)%1)*w,py=y+((i*.419+.27)%1)*h;root.RemnantActors.fxTexture(g,10,px*S,py*S,(swamp?5:war?3:4)*S,war?.55:swamp?.4:.2,i*.5);}g.restore();}

function petal(g,x,y,r,color,rotation=0){g.save();g.translate(x,y);g.rotate(rotation);const grad=g.createLinearGradient(0,-r,0,r);grad.addColorStop(0,'#fffbeb');grad.addColorStop(.35,color);grad.addColorStop(1,'#94765a');g.fillStyle=grad;g.beginPath();g.moveTo(0,r*.7);g.bezierCurveTo(-r,-r*.1,-r*.5,-r,0,-r);g.bezierCurveTo(r*.5,-r,r,-r*.1,0,r*.7);g.fill();g.restore();}
const shrubSprites=new Map();
function shrubSprite(prop){
 if(!image('props'))return null;
 const key=prop.type==='shrub'?'shrub':(prop.variant||0);
 if(shrubSprites.has(key))return shrubSprites.get(key);
 const canvas=root.document.createElement('canvas');
 canvas.width=128;canvas.height=112;
 const ctx=canvas.getContext('2d');if(!ctx)return null;
 const scale=64,anchorX=64,anchorY=91,width=1.35*scale,height=width*.95;
 shade(ctx,anchorX,anchorY+.05*scale,width*.5,width*.16,.23);
 bitmap('props',6,ctx,anchorX-width/2,anchorY-height,width,height);
 if(prop.type==='flowerBush')for(let i=0;i<5;i++)meadowProp(ctx,{x:1+(i%3-1)*.24,y:anchorY/scale-(.2+Math.floor(i/3)*.23),type:'flowers',size:.55,variant:prop.variant||0},scale);
 shrubSprites.set(key,canvas);return canvas;
}
let lampSprite;
function streetLamp(){
 if(lampSprite)return lampSprite;
 const canvas=document.createElement('canvas');canvas.width=100;canvas.height=200;
 const g=canvas.getContext('2d');g.setTransform(80,0,0,80,40,180);
 shade(g,.08,.08,.4,.14,.27);g.strokeStyle='#3e4d42';g.lineWidth=.075;g.beginPath();g.moveTo(0,.05);g.lineTo(0,-1.85);g.quadraticCurveTo(0,-2.25,.4,-2.05);g.stroke();g.fillStyle='#445443';g.fillRect(-.15,-.07,.3,.16);g.fillStyle='#b6b098';g.fillRect(.23,-2,.3,.36);g.strokeStyle='#6d694b';g.lineWidth=.04;g.strokeRect(.23,-2,.3,.36);g.beginPath();g.moveTo(.15,-2);g.lineTo(.38,-2.18);g.lineTo(.61,-2);g.closePath();g.fillStyle='#495a49';g.fill();g.stroke();g.beginPath();g.moveTo(.38,-2);g.lineTo(.38,-1.64);g.stroke();
 lampSprite=canvas;return canvas;
}
function meadowProp(g,o,S=1){const type=o.type;
 if(type==='shrub'||type==='flowerBush'){
  const sprite=shrubSprite(o);if(!sprite)return false;
  const size=(o.size||1)*S;
  g.drawImage(sprite,o.x*S-size,o.y*S-91/64*size,2*size,112/64*size);return true;
 }
 if(!['flowers','meadowGrass','antiqueLamp','twigFence','lotus','crystal'].includes(type))return false;g.save();g.translate(o.x*S,o.y*S);g.scale(S,S);const size=o.size||1;
 if(type==='flowers'||type==='meadowGrass'){g.strokeStyle='#537c35';g.lineWidth=.027;for(let i=0;i<7;i++){const x=(i%3-1)*size*.17,y=-((i*7%5)*.06);g.beginPath();g.moveTo(x,.07);g.quadraticCurveTo(x-.08,-.2*size,x+.06,-(.25+(i%3)*.12)*size);g.stroke();if(type==='flowers'){const cy=-(.25+(i%3)*.12)*size,cx=x+.06,r=.055*size;g.fillStyle=['#fff3c4','#eebaca','#cbbcf7','#e5edff','#f6d2a0'][o.variant||0];for(let j=0;j<5;j++){g.beginPath();g.ellipse(cx+Math.cos(j*TAU/5)*r,cy+Math.sin(j*TAU/5)*r,r*.8,r*.6,j,0,TAU);g.fill();}g.fillStyle='#e7b74d';g.beginPath();g.arc(cx,cy,.028*size,0,TAU);g.fill();}}}
 if(type==='twigFence'){shade(g,(o.w||1.35)/2,.04,(o.w||1.35)*.65,.18,.44);g.strokeStyle='#4e392a';g.lineCap='round';g.lineWidth=.095;for(const y of [-.4,-.7]){g.beginPath();g.moveTo(0,y);g.lineTo(o.w||1.35,y+.07);g.stroke();}g.lineWidth=.12;for(const x of [.1,(o.w||1.35)-.1]){g.beginPath();g.moveTo(x,.1);g.lineTo(x,-.95);g.stroke();g.strokeStyle='#b69665';g.lineWidth=.026;g.beginPath();g.moveTo(x-.04,-.65);g.lineTo(x+.04,-.45);g.moveTo(x+.04,-.65);g.lineTo(x-.04,-.45);g.stroke();g.strokeStyle='#4e392a';g.lineWidth=.12;}}
 if(type==='antiqueLamp')g.drawImage(streetLamp(),-.5,-2.25,1.25,2.5);
 if(type==='lotus'){g.fillStyle='#7aa864';g.beginPath();g.ellipse(0,0,size*.43,size*.2,-.3,0,TAU);g.fill();g.strokeStyle='#c0d38c';g.lineWidth=.012;g.beginPath();g.moveTo(0,0);g.lineTo(-size*.35,-size*.1);g.stroke();for(let i=-2;i<=2;i++)petal(g,0,-size*.08,size*.18,['#df91b2','#f4b4ce','#fbd5db'][Math.abs(i)%3],i*.55);g.fillStyle='#f0cc69';g.beginPath();g.ellipse(0,-size*.05,size*.1,size*.04,0,0,TAU);g.fill();}
 if(type==='crystal'){g.fillStyle='#c8a0e9';g.strokeStyle='#eee0ff';g.lineWidth=.015;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-.18+i*.17,.04);g.lineTo(-.21+i*.17,-.25-i%2*.2);g.lineTo(-.1+i*.17,-.45-i%2*.2);g.lineTo(-.01+i*.17,-.25-i%2*.2);g.lineTo(0+i*.17,.04);g.closePath();g.fill();g.stroke();}}
 g.restore();return true;
}
// Lip, foot and curtain width of each fall in the exploration painting.
// The combat arena uses a separate projection and its own cascade atlas.
const valleyStreams=[[138,168,158,251,29],[215,139,229,207,13],[271,108,302,210,29],
 [312,79,318,208,20],[427,71,441,169,33],[467,64,479,164,11]];
const lotusChannels=[[175,277,27,14],[282,239,51,9],[390,213,41,21],[405,272,50,22],
 [359,314,32,13],[507,223,26,14],[625,251,29,9]];
const lotusRings=[[300,304,44],[245,264,33],[486,249,32],[586,224,44],[157,254,18],[431,170,27]];
function valleyFalls(g,now,lean){
 const t=now*.001;
 g.save();g.scale(85/1672,48/941);
 g.lineCap='round';g.strokeStyle='#eeffff';
 for(const [u,v,x,y,w] of valleyStreams){
  const n=Math.ceil(w/(lean?4:2));
  for(let i=0;i<n;i++){
   const age=(t*(1.1+.09*(i%5))+i*.618+u*.017)%1;
   const offset=w*((i+.5)/n-.5);
   const a=u+offset+(x-u)*age*(2-age),b=v+(y-v)*age*age;
   g.globalAlpha=.54*Math.sin(age*Math.PI);g.lineWidth=.9+i%3*.45;
   g.beginPath();g.moveTo(a,b);g.lineTo(a+(1-age)*(x-u)*.14,b+age*(8+i%7));g.stroke();
  }
  for(let i=0;i<3;i++){
   const a=(t*.87+i/3+v*.137)%1;
   g.globalAlpha=.65*Math.sin(a*Math.PI);g.lineWidth=1.3;
   g.beginPath();g.ellipse(x,y+3+a*7,(.3+a)*w,2+a*6,-.12,0,Math.PI);g.stroke();
  }
 }
 // Draw on the open channels between the lotus pads, leaving the blooms still.
 g.lineWidth=.9;
 for(const [x,y,w,h] of lotusChannels){
  for(let i=0;i<(lean?5:13);i++){
   const phase=t*(1.7+i%3*.4)+i*5.91+x;
   const u=x+w*Math.sin(i*2.395+y)*.78+4*Math.sin(phase*.31);
   const v=y+h*Math.cos(i*4.582)*.72-3*Math.sin(phase*.56);
   const shine=(.5+.5*Math.sin(phase))**3,r=2+shine*6;
   g.globalAlpha=.18+shine*.68;g.strokeStyle=i%2?'#fff8cb':'#b4ffff';
   g.beginPath();g.moveTo(u-r,v+1);g.quadraticCurveTo(u,v-1,u+r,v);g.stroke();
   if(shine>.75&&i%4===0){g.beginPath();g.moveTo(u,v-3);g.lineTo(u,v+3);g.stroke();}
  }
 }
 g.strokeStyle='#eeffff';
 for(const [x,y,r] of lotusRings){
  for(let i=0;i<(lean?1:2);i++){
   const a=(t*.42+i*.46+x*.07)%1;
   g.globalAlpha=.58*Math.sin(a*Math.PI);
   g.beginPath();g.ellipse(x,y,r+a*25,5+r*.2+a*7,-.12,.17,Math.PI-.24);g.stroke();
  }
 }
 g.restore();
}

function valeGround(g,{width,height,pools,ridge,trails},S,seed=61493){
 g.save();g.scale(S,S);
 const tide=g.createLinearGradient(0,0,width,height);
 tide.addColorStop(0,'#284d3b6b');tide.addColorStop(.55,'#74974a32');tide.addColorStop(1,'#a9ac5359');
 g.fillStyle=tide;g.fillRect(0,0,width,height);
 const path=points=>{
  g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));
 };
 const stroke=(points,w,color)=>{path(points);g.strokeStyle=color;g.lineWidth=w;g.stroke();};
 g.lineJoin='round';g.lineCap='round';
 for(const trail of trails)dirtRoad(g,trail,1.75,1,'forest');
 const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 const oval=(x,y,rx,ry,color)=>{
  g.fillStyle=color;g.beginPath();g.ellipse(x,y,rx,ry,0,0,TAU);g.fill();
 };
 for(const {x,y,w,h}of pools){
  if(root.RemnantVeyrathArt?.pond(g,{x,y,w,h},1)){
   const water=g.createRadialGradient(x+w*.48,y+h*.5,0,x+w*.48,y+h*.5,w*.47);
   water.addColorStop(0,'#156975c9');water.addColorStop(1,'#478d9300');
   oval(x+w/2,y+h/2,w*.44,h*.4,water);
   for(let j=0;j<15;j++){
    const px=x+w*(.24+grain(j,1,73)*.52),py=y+h*(.32+grain(j,2,51)*.36);
    stroke([[px,py],[px+.24,py-.017]],.032,'#bbf8e899');
   }
   continue;
  }
  const cx=x+w/2,cy=y+h/2;
  oval(cx,cy,w/2+.35,h/2+.24,'#a2ad75');
  const water=g.createLinearGradient(x,y,x+w,y+h);
  water.addColorStop(0,'#47867c');water.addColorStop(.64,'#255f60');water.addColorStop(1,'#163c48');
  oval(cx,cy,w/2,h/2,water);
  for(let i=0;i<26;i++){
   const a=random()*TAU,r=Math.sqrt(random())*.9,px=cx+w/2*Math.cos(a)*r,py=cy+h/2*Math.sin(a)*r;
   if(i%6===0){oval(px,py,.21,.12,'#6f9b62');oval(px+.04,py-.03,.047,.05,'#dbd3a3');}
   else stroke([[px-.13,py],[px+.01,py-.025],[px+.16,py]],.028,'#c4ebc077');
  }
 }
 if(ridge.length){
  const edge=ridge.flatMap(({x,w,h})=>[[x,h-.48],[x+w*.35,h-.1],[x+w*.68,h+.15],[x+w,h-.35]]);
  path([[-1,-1],[width+1,-1],...[...edge].reverse()]);g.closePath();g.fillStyle='#465950';g.fill();
  stroke(edge,1.4,'#344d388c');stroke(edge,.24,'#b4b39a91');
  g.save();path([[-1,-1],[width+1,-1],...[...edge].reverse()]);g.closePath();g.clip();
  for(const [i,{x,w,h}]of ridge.entries())bitmap('ridge',i%3,g,x-.36,h-9,w+.8,9.3,.93);
  g.restore();
  for(const [x,y]of edge){
   meadowProp(g,{x,y:y+.34,type:'shrub',size:.75,variant:1});
   if(random()<.5)meadowProp(g,{x:x+.8,y:y+.43,type:'flowerBush',size:.37,variant:3});
  }
 }
 const vignette=g.createRadialGradient(width*.55,height*.6,Math.min(width,height)*.26,width*.55,height*.6,width*.73);
 vignette.addColorStop(0,'#25412a00');vignette.addColorStop(1,'#172d2868');g.fillStyle=vignette;g.fillRect(0,0,width,height);
 g.restore();
}
// Arragona is static. Share its baked terrain across revisits and minimap renders.
const LIVESTOCK_CLIP=[950,750,450,1600,500,850],LIVESTOCK_LOOP=LIVESTOCK_CLIP.reduce((a,b)=>a+b,0);
function livestockPose(p,now=0){
 if(reduced())return 0;const seed=p.phase??Math.round(p.x*139+p.y*71),duration=p.tempo||1;let time=((now/duration+seed)%LIVESTOCK_LOOP+LIVESTOCK_LOOP)%LIVESTOCK_LOOP;
 for(let row=0;row<6;row++){if(time<LIVESTOCK_CLIP[row])return row;time-=LIVESTOCK_CLIP[row];}return 0;
}
function livestock(g,p,S=1,now=0){
 const im=image('livestock');if(!im)return false;const sheet=ATLAS.livestock,col=(p.animal==='goat'?4:0)+Math.max(0,Math.min(3,p.coat||0)),row=livestockPose(p,now),r=sheet.rects[row*8+col],height=p.height||(p.animal==='goat'?.91:1.43),scale=height*S/sheet.bodyHeights[col];
 const x=p.x*S,y=p.y*S;shade(g,x+.06*S,y+.045*S,(p.animal==='goat'?.35:.59)*S,(p.animal==='goat'?.11:.18)*S,.26);
 g.save();g.translate(x,y);g.scale(p.facing===-1?-1:1,1);g.imageSmoothingEnabled=true;g.drawImage(im,...r,-64*scale,-sheet.baseline*scale,128*scale,128*scale);g.restore();return true;
}
const fenceSprites=new Map();
function penFence(g,p,S=1){
 const start=p.start||p,w=p.end?p.end.x-start.x:p.w>.3?p.w:0,h=p.end?p.end.y-start.y:w?0:p.h,left=Math.min(0,w)-.25,top=Math.min(0,h)-.9,key=w+','+h;let c=fenceSprites.get(key);
 if(!c){const P=64;c=root.document.createElement('canvas');c.width=Math.ceil((Math.abs(w)+.55)*P);c.height=Math.ceil((Math.abs(h)+1.14)*P);const ctx=c.getContext('2d');if(!ctx)return false;ctx.scale(P,P);ctx.translate(-left,-top);ctx.lineCap='round';const beam=(a,b,width,color)=>{ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.lineWidth=width;ctx.strokeStyle=color;ctx.stroke();};
  beam([.12,.12],[w+.12,h+.12],.18,'#35452d38');
  for(const z of [.29,.59]){beam([0,-z],[w,h-z],.085,'#634932');beam([0,-z-.022],[w,h-z-.022],.029,'#b09565');const n=Math.ceil(Math.max(w,h)/.55);for(let i=0;i<n;i++){const t=(i+.1)/n,e=Math.min(1,t+.65/n);beam([w*t,-z+h*t+.017],[w*e,-z+h*e+.017],.009,'#352e2452');}}
  const n=Math.ceil(Math.max(w,h)/1.12);for(let i=0;i<=n;i++){const xx=w*i/n,yy=h*i/n;beam([xx,yy],[xx,yy-.79],.115,'#5a432e');beam([xx-.025,yy-.05],[xx-.025,yy-.76],.027,'#ad8d5c');ctx.beginPath();ctx.moveTo(xx-.064,yy-.79);ctx.lineTo(xx-.024,yy-.825);ctx.lineTo(xx+.063,yy-.79);ctx.lineTo(xx+.021,yy-.755);ctx.closePath();ctx.fillStyle='#c2a570';ctx.fill();for(const z of [.29,.59]){ctx.fillStyle='#453829';ctx.beginPath();ctx.ellipse(xx,yy-z,.016,.012,0,0,TAU);ctx.fill();}}
  fenceSprites.set(key,c);
 }
 g.drawImage(c,(start.x+left)*S,(start.y+top)*S,c.width/64*S,c.height/64*S);return true;
}

ATLAS.arragona={width:1280,height:640,rects:[[8,4,296,309],[323,4,306,310],[644,3,312,314],[961,38,314,252],
 [10,327,282,307],[320,349,312,265],[697,357,229,278],[1063,422,131,147]]};
function arragonaProp(g,p,S=1,viewer=null,now=0){
 if(p.type==='arragonaLivestock')return livestock(g,p,S,now);
 const {type}=p,x=p.x*S,y=p.y*S;
 if(type==='arragonaAnimal'){
  const r=ATLAS.arragona.rects[p.artIndex],w=p.size*S,h=w*r[3]/r[2];
  shade(g,x,y-.06*S,w*.46,w*.12,.28);
  return bitmap('arragona',p.artIndex,g,x-w/2,y-h,w,h);
 }
 if(type!=='arragonaLamp')return false;
 g.save();g.translate(x,y);g.scale(S,S);g.lineCap='round';
 const beam=(ax,ay,bx,by,width,color)=>{
  g.beginPath();g.moveTo(ax,ay);g.lineTo(bx,by);g.lineWidth=width;g.strokeStyle=color;g.stroke();
 };
  shade(g,.13,.04,.34,.17,.28);
  beam(0,0,0,-1.25,.076,'#453c2b');
  beam(-.018,-.18,-.018,-1.23,.024,'#a1865b');
  g.fillStyle='#55462e';g.fillRect(-.14,-1.19,.28,.24);
  g.fillStyle='#b6ab89';g.fillRect(-.09,-1.15,.18,.15);
  beam(-.17,-1.21,0,-1.35,.05,'#483829');beam(0,-1.35,.17,-1.21,.05,'#483829');
 g.restore();
 return true;
}

// All moving layers share a 4.8-second phase; the original waterfall/shore art stays fixed.
const MAWLES_FLOW_MS=4800;
const MAWLES_CASCADES=[
 {x:13,y:4.6,w:2.9,h:6.1,lean:-1.4,source:[442,924,80,160]},
 {x:16.5,y:1,w:3.3,h:9.8,lean:-2,source:[556,836,90,180]},
 {x:21.4,y:.9,w:3.8,h:9.9,lean:-2.5,source:[675,842,90,180]},
 {x:26.7,y:2.2,w:2.1,h:8.5,lean:-1.8,source:[875,884,65,160]}
];
// Feathered, overlapping strips avoid hard rectangular seams in the flowing water.
const waterTiles=new WeakMap();
function waterTile(im,source){let tiles=waterTiles.get(im);if(!tiles){tiles=new Map();waterTiles.set(im,tiles);}const key=source.join(',');if(tiles.has(key))return tiles.get(key);const canvas=root.document?.createElement('canvas');if(!canvas)return null;canvas.width=128;canvas.height=256;const g=canvas.getContext('2d');if(!g)return null;g.drawImage(im,...source,0,0,128,256);g.globalCompositeOperation='destination-in';for(const vertical of [true,false]){const fade=g.createLinearGradient(0,0,vertical?0:128,vertical?256:0);fade.addColorStop(0,'#ffffff00');fade.addColorStop(.2,'#ffffffff');fade.addColorStop(.8,'#ffffffff');fade.addColorStop(1,'#ffffff00');g.fillStyle=fade;g.fillRect(0,0,128,256);}tiles.set(key,canvas);return canvas;}
function mawlesMotion(g,zone,now=0,S=1){
 if(zone.id!=='mawles'||reduced())return;
 const phase=((now%MAWLES_FLOW_MS)+MAWLES_FLOW_MS)%MAWLES_FLOW_MS/MAWLES_FLOW_MS,im=image('mawles');g.save();g.scale(S,S);
 for(const [index,f]of MAWLES_CASCADES.entries()){
  g.save();g.beginPath();g.moveTo(f.x,f.y);g.lineTo(f.x+f.w,f.y);g.bezierCurveTo(f.x+f.w-.2,f.y+f.h*.4,f.x+f.w+f.lean,f.y+f.h*.8,f.x+f.w+f.lean,f.y+f.h);g.lineTo(f.x+f.lean,f.y+f.h);g.bezierCurveTo(f.x+f.lean,f.y+f.h*.8,f.x+.2,f.y+f.h*.4,f.x,f.y);g.closePath();g.clip();
  // Scroll the water texture vertically inside the cascade mask, rather than moving the landscape.
  if(im){const tile=waterTile(im,f.source);if(tile){g.globalAlpha=.18;for(let row=-7;row<7;row++)g.drawImage(tile,f.x+f.lean,f.y+row*2+phase*12,f.w-f.lean,4);}}
  for(let i=0;i<18;i++){
   const p=(phase*3+i*.61803398875+index*.17)%1,y=f.y+p*f.h,x=f.x+(.12+(i*.381966011%1)*.76)*f.w+f.lean*p;
   g.globalAlpha=Math.sin(p*Math.PI)*.32;g.strokeStyle=i%3?'#efffff':'#9bdae8';g.lineWidth=.026+i%3*.014;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x-.05,y+.35,x-.1,y+.8+i%3*.18);g.stroke();
  }g.restore();
 }
 // Spray and expanding foam fade at both ends of their cycle, so no layer jumps at the seam.
 for(let i=0;i<12;i++){const p=(phase+i/12)%1,angle=i*2.39996323,x=21.4+Math.cos(angle)*p*4.3,y=10.8+Math.sin(angle)*p*.8-p*(1-p)*1.6,alpha=Math.sin(p*Math.PI)*.32,r=.25+p*.7;g.globalAlpha=alpha;const mist=g.createRadialGradient(x,y,0,x,y,r);mist.addColorStop(0,'#edffff');mist.addColorStop(1,'#edffff00');g.fillStyle=mist;g.fillRect(x-r,y-r,r*2,r*2);}
 g.strokeStyle='#ecffff';g.lineWidth=.028;
 for(let i=0;i<8;i++){const p=(phase+i/8)%1;g.globalAlpha=Math.sin(p*Math.PI)*.36;g.beginPath();g.ellipse(21.2,11.15,.5+p*4.2,.12+p*.55,0,0,TAU);g.stroke();}
 for(let i=0;i<7;i++){const p=(phase+i/7)%1,x=10+i*2.5,y=12.2+(i%2)*.7;g.globalAlpha=Math.sin(p*Math.PI)*.22;g.beginPath();g.ellipse(x,y,.3+p*.9,.04+p*.12,0,Math.PI*.08,Math.PI*.92);g.stroke();}
 g.restore();
}
function mawlesArenaGround(g,layout,S=60){g.save();g.scale(S,S);
 if(layout.meadowStyle==='stone'){const glow=g.createRadialGradient(13,4,0,13,4,13);glow.addColorStop(0,'#f5df8d35');glow.addColorStop(1,'#f5df8d00');g.fillStyle=glow;g.fillRect(0,0,20,12);for(const o of layout.obstacles.filter(o=>o.type==='rock')){g.fillStyle='#c8b88932';g.beginPath();g.ellipse(o.x,o.y,.9+o.r,.35+o.r*.35,-.3,0,TAU);g.fill();for(let i=0;i<12;i++){g.fillStyle=i%2?'#e8dbb477':'#58664e44';g.beginPath();g.ellipse(o.x+Math.cos(i*2.4)*(o.r+.4),o.y+Math.sin(i*2.4)*(o.r+.3),.05,.03,i,0,TAU);g.fill();}}}
 if(layout.meadowStyle==='garden'){dirtRoad(g,cubicRoad([0,8.6],[7,7.2],[12,4.5],[20,3]),1,1,'gravel');for(let i=0;i<7;i++)for(const side of [-1,1])meadowProp(g,{x:4.5+i*1.7,y:6.8-i*.33+side*1.2,type:'flowers',size:.7,variant:i%3});}
 const b=layout.waterfallBackdrop;if(b)bitmap('mawles',0,g,b.x,b.y,b.w,b.h);g.restore();}
function arenaMotion(g,layout,now=0,S=60){const b=layout.waterfallBackdrop;if(!b)return;const scale=b.w/36;g.save();g.translate((b.x-2*scale)*S,(b.y+.6*scale)*S);mawlesMotion(g,{id:'mawles'},now,scale*S);g.restore();}
// Water glints use source-pixel anchors inside each pool. Never repaint or
// displace the banks, where the player, the skiff and bridge meet the water.
const wildPools={
 'beast-vale':[[220,247,39,9],[268,226,27,6],[273,281,34,6],[214,306,16,4],[326,246,24,5],[343,295,19,4],
  [967,777,34,6],[991,751,18,4],[924,791,15,3]],
 arragona:[[530,31,16,4],[478,148,22,6],[466,221,21,4],[482,375,19,5],[509,451,17,4],[495,529,28,6],[498,615,25,5],[480,768,17,4],[467,858,21,5],[439,914,18,4]],
 bolspock:[[111,320,25,6],[71,384,18,5],[165,354,16,4]],
 irrawa:[[291,221,34,9],[329,260,24,6],[261,259,14,4],[114,338,13,3]],
 taxorr:[[106,109,29,7],[306,224,26,7],[427,166,21,6],[277,519,14,4],[314,594,16,4],
  [768,390,17,5],[878,527,19,5],[955,582,17,4],[1368,724,28,7],[1561,817,30,9],[1431,849,21,5]]
};
function wildWater(key,width,height,g,camera,v,now,lean){
 const sx=1672/width,sy=941/height,t=now*.001;
 const l=camera.x*sx-42,r=(camera.x+v.w)*sx+42,top=camera.y*sy-42,b=(camera.y+v.h)*sy+42;
 const forest=key==='irrawa';
 if(forest&&(l>370||top>359)||key==='bolspock'&&(l>200||top>405||b<209))return;
 g.save();g.scale(1/sx,1/sy);g.lineWidth=1.15;g.lineCap='round';
 g.strokeStyle=forest?'#e2ffff':'#a7eddb';
 for(const [x,y,w,h] of wildPools[key]){
  if(x<l||x>r||y<top||y>b)continue;
  const spray=forest&&x===291;
  for(let i=0;i<(spray?3:lean?1:2);i++){
   const phase=(t*(spray?.63:.31)+x*.151+i/(spray?3:2))%1;
   const k=.15+phase*.85;
   g.globalAlpha=Math.sin(phase*Math.PI)*(spray?.65:forest?.4:.26);
   g.beginPath();g.ellipse(x,y+phase*h,w*k,h*k,-.12,i%2?-.8:.3,i%2?1.8:3.3);g.stroke();
  }
 }
 // Two descending ribbons and spray. The lower pond only needs ripples.
 if(key==='beast-vale'&&l<335&&r>162&&top<278&&b>65){
  g.strokeStyle='#edffff';
  for(let i=0;i<(lean?9:22);i++){
   const right=i%2,u=(t*1.17+i*.38196)%1,a=u*u*.7+.3*u;
   const x=(right?244:177)+(right?24:32)*(1-Math.exp(-5*a))+(i%11-5)*1.85;
   const y=70+a*(right?142:159);
   g.globalAlpha=.46*Math.sin(u*Math.PI);g.beginPath();
   g.moveTo(x,y);g.quadraticCurveTo(x+2,y+6,x+2+Math.sin(i+u*5),y+9+a*14);g.stroke();
  }
  g.fillStyle='#e7ffff';
  for(let i=0;i<(lean?7:18);i++){
   const a=(t*1.36+i*.618)%1,x=(i%2?268:214)+Math.cos(i*4)*a*45;
   const y=(i%2?222:239)-Math.sin(a*Math.PI)*(11+i%5*3)+a*10;
   g.globalAlpha=.74*(1-a);g.beginPath();g.arc(x,y,1.1+i%3*.4,0,TAU);g.fill();
  }
 }
 if(forest&&l<315&&r>253&&top<221&&b>115){
  for(let i=0;i<(lean?5:12);i++){
   const a=(t*1.7+i*.381)%1,x=270+i*2.37+Math.sin(i*2+a*4)*2;
   const y=133+a*71;
   g.globalAlpha=.52*Math.sin(a*Math.PI);g.beginPath();g.moveTo(x,y);
   g.quadraticCurveTo(x-1,y+5,x+2,y+10);g.stroke();
  }
 }
 g.restore();
}

// Pool of violet light at the chapel threshold, amber light at the burnt carts.
// Cull per source and composite after the night tint, without another frame loop.
const bolspockBeacons=[[606,376,42],[1084,559,46],[741,64,30],[1206,130,30],[1121,921,40],[1650,371,31],[1534,724,52]];
function bolspockLights(g,camera,v,now,night,lean){
 const sx=1672/65,sy=941/35,t=now*.001;
 g.save();g.scale(1/sx,1/sy);g.globalCompositeOperation='screen';
 for(const [x,y,r] of bolspockBeacons){
  if(x+r<camera.x*sx||x-r>(camera.x+v.w)*sx||y+r<camera.y*sy||y-r>(camera.y+v.h)*sy)continue;
  const shrine=x===1534,phase=t*(shrine?2.2:6.5)+x;
  g.globalAlpha=(.23+.36*night)*(.82+.18*Math.sin(phase));
  const light=g.createRadialGradient(x,y,0,x,y,r);
  light.addColorStop(0,shrine?'#f871ff':'#ffbc54');
  light.addColorStop(1,shrine?'#a52dff00':'#ff501100');
  g.fillStyle=light;g.fillRect(x-r,y-r,r*2,r*2);
  if(lean)continue;
  g.fillStyle=shrine?'#ffbcfe':'#ffd076';
  for(let i=0;i<6;i++){
   const a=(t*(shrine?.37:.61)+i*.618+x*.04)%1;
   g.globalAlpha=Math.sin(a*Math.PI)*.92;
   g.fillRect(x+Math.sin(phase*.29+i*13+a*2)*r*.29+(shrine?0:12*a),y-r*a,1.45,2.1);
  }
 }
 g.restore();
}
const mapPreviews=new WeakMap();
function minimap(zone){if(zone.backdropKey||zone.id==='west-relay'){
 const im=image(zone.backdropKey||'world-west');if(!im)return null;
 if(!mapPreviews.has(im)){
  const preview=root.document.createElement('canvas');preview.width=zone.backdropKey?1024:576;preview.height=Math.round(preview.width*zone.height/zone.width);
  preview.getContext('2d').drawImage(im,0,0,preview.width,preview.height);
  try{mapPreviews.set(im,preview.toDataURL('image/png'));}catch{return im.src;}
 }
 return mapPreviews.get(im);
}if(!ready()||zone.id==='frontier'&&(!image('frontier')||!image('garrison')))return null;if(mapPreviews.has(zone))return mapPreviews.get(zone);const d=root.RemnantWorld.dimensions(zone),S=12,c=root.document.createElement('canvas');c.width=Math.round(d.width*S);c.height=Math.round(d.height*S);const g=c.getContext('2d');g.fillStyle='#293d32';g.fillRect(0,0,c.width,c.height);const bounds={x:0,y:0,w:c.width,h:c.height};if(zone.tomb){const background=tombBackdrop(zone);if(!background)return null;g.drawImage(background,0,0,c.width,c.height);}else if(zone.cave){if(!caveReady())return null;caveScenery(g,bounds,zone.obstacles.filter(o=>o.type==='cavePool'),zone,S);}else{const background=outdoorBackdrop(zone);if(background)g.drawImage(background,0,0,c.width,c.height);else{if(!terrain(g,zone.id,bounds,S))return null;frontierGround(g,zone,S);}for(const p of zone.props||[])frontierProp(g,p,S);for(const o of [...zone.obstacles].sort((a,b)=>a.y+(a.h||0)-b.y-(b.h||0)))obstacle(g,o,{S,zoneId:zone.id});}let url=null;try{url=c.toDataURL('image/png');}catch{/* Some file:// browsers disallow canvas readback; use the existing vector minimap. */}mapPreviews.set(zone,url);return url;}
root.RemnantWorldArt={fieldGround,wildWater,bolspockLights,structure,image,westBackdrop:()=>image('world-west'),landscapeBackdrop,landscapeArena,sceneryOpacity,livestockPose,LIVESTOCK_LOOP,wetPatch,timberBridge,dirtRoad,canalSurface,cubicRoad,outdoorBackdrop,arragonaProp,tombGround,tombBackdrop,caveGround,grottoMotion,caveReady,valleyFalls,arenaMotion,mawlesArenaGround,MAWLES_FLOW_MS,meadowProp,mawlesMotion,ATLAS,GROUND,RESOURCE,RESOURCE_ART,image,ready,minimap,bitmap,terrain,frontierGround,frontierProp,frontierObstacleOpacity,FRONTIER_PROPS,obstacle,resource,arena,fire,atmosphere};
})(globalThis);
