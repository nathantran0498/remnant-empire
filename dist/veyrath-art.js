(function(root){
'use strict';
const A=root.RemnantWorldArt,W=root.RemnantWorld,TAU=Math.PI*2;
let texture=null;
const image=()=>{texture||=globalThis.RemnantTextures.get('world-texture-veyrath');return texture?.complete&&texture.naturalWidth?texture:null;};
const ready=()=>!!(image()&&A.image('ground')&&A.image('props')&&A.image('ridge')&&A.image('fields'));
const still=()=>!!root.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const seeded=(seed=183101)=>{let n=seed;return()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);};
const trace=(g,points)=>{g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));};
// Smooth farm lanes without moving the endpoints at bridge crossings.
function route(points){const out=[];for(let i=0;i<points.length-1;i++){const a=points[Math.max(0,i-1)],b=points[i],c=points[i+1],d=points[Math.min(points.length-1,i+2)];for(let j=0;j<8;j++){const t=j/8,t2=t*t,t3=t2*t;out.push([0,1].map(k=>.5*(2*b[k]+(-a[k]+c[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t2+(-a[k]+3*b[k]-3*c[k]+d[k])*t3)));}}out.push(points.at(-1));return out;}
function prop(g,index,x,y,width,{alpha=1,center=false,angle=0,squash=1}={}){
 const im=image();if(!im)return false;const r=A.ATLAS.veyrath.rects[index],height=width*r[3]/r[2];g.save();g.globalAlpha*=alpha;g.translate(x,y);g.scale(1,squash);if(angle)g.rotate(angle);g.drawImage(im,...r,-width/2,center?-height/2:-height,width,height);g.restore();return true;
}
function pond(g,p,S=1){if(!ready())return false;const im=image(),r=A.ATLAS.veyrath.rects[12+(p.art??Math.abs(Math.round(p.x+p.y))%3)];g.drawImage(im,...r,(p.x-.35)*S,(p.y-.38)*S,(p.w+.7)*S,(p.h+.76)*S);return true;}
const STYLE={veyrathWindmill:0,veyrathFarm:2,veyrathBarn:3,veyrathAqueduct:4,veyrathSluice:5,veyrathWagon:7,veyrathSacks:8,veyrathTree:9,veyrathScrub:10,veyrathReeds:11,veyrathStation:15};
const originalObstacle=A.obstacle,originalProp=A.frontierProp,originalArena=A.arena,originalMini=A.minimap;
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
function glow(g,x,y,rx,ry,color){g.save();g.translate(x,y);g.scale(1,ry/rx);const gradient=g.createRadialGradient(0,0,0,0,0,rx);gradient.addColorStop(0,color);gradient.addColorStop(1,color.slice(0,7)+'00');g.fillStyle=gradient;g.fillRect(-rx,-rx,rx*2,rx*2);g.restore();}
function stones(g,x,y,rx,rand){
 const ry=rx*(.45+rand()*.2),vertices=[[-1,0],[-.6,-1],[.5,-.75],[1,.1],[.5,.75],[-.7,1]];
 g.fillStyle='#2b30282b';g.beginPath();g.ellipse(x+.035,y+.04,rx*1.1,ry,0,0,TAU);g.fill();
 if(rx>.1){g.fillStyle='#494f3b';g.beginPath();vertices.forEach(([a,b],i)=>i?g.lineTo(x+a*rx,y+b*ry+.055):g.moveTo(x+a*rx,y+b*ry+.055));g.closePath();g.fill();}
 g.beginPath();vertices.forEach(([a,b],i)=>i?g.lineTo(x+a*rx,y+b*ry):g.moveTo(x+a*rx,y+b*ry));g.closePath();g.fillStyle=['#7c826c','#979582','#697260','#aaa18a'][Math.floor(rand()*4)];g.fill();
 if(rx>.1){g.save();g.clip();A.bitmap('props',10,g,x-rx*1.3,y-ry*1.7,rx*2.6,ry*3.4,.6);g.restore();}
 g.strokeStyle='#d5ceb33b';g.lineWidth=.014;g.beginPath();g.moveTo(x-rx*.8,y-.01);g.lineTo(x-rx*.5,y-ry*.8);g.lineTo(x+rx*.4,y-ry*.6);g.stroke();
}
function fence(g,points,rand){
 const r=route(points);g.save();g.lineCap='round';trace(g,r.map(([x,y])=>[x+.08,y+.08]));g.strokeStyle='#24392d28';g.lineWidth=.17;g.stroke();
 for(let i=1;i<r.length;i++){const [ax,ay]=r[i-1],[bx,by]=r[i];if(i%19<3)continue;for(const h of [.23,.45]){trace(g,[[ax,ay-h],[bx,by-h]]);g.strokeStyle='#6b563e';g.lineWidth=.055;g.stroke();g.strokeStyle='#b59b694f';g.lineWidth=.018;g.stroke();}}
 let length=0;for(let i=1;i<r.length;i++){const [x,y]=r[i];length+=Math.hypot(x-r[i-1][0],y-r[i-1][1]);if(length<1.15)continue;length=0;g.strokeStyle='#57462f';g.lineWidth=.085;g.beginPath();g.moveTo(x+.04,y+.05);g.lineTo(x+(rand()-.5)*.09,y-.59);g.stroke();g.strokeStyle='#c5aa72';g.lineWidth=.022;g.stroke();}g.restore();
}
function railway(g,points){
 const r=route(points),rand=seeded(51329);A.dirtRoad(g,r,1.95,1,'gravel');g.save();g.lineCap='round';trace(g,r);g.strokeStyle='#696f6236';g.lineWidth=1.6;g.stroke();
 // Weathered sleepers, iron clips and fractured ballast stay in the same ground plane.
 let spacing=0,serial=0;
 for(let i=1;i<r.length;i++){const [ax,ay]=r[i-1],[bx,by]=r[i],len=Math.hypot(bx-ax,by-ay);if(!len)continue;const dx=(bx-ax)/len,dy=(by-ay)/len;
  for(let t=spacing;t<len;t+=.52){const x=ax+dx*t,y=ay+dy*t;serial++;g.save();g.translate(x,y);g.transform(-dy,dx,dx,dy,0,0);
   if(serial%17!==0){g.fillStyle='#2f382c6b';g.fillRect(-.75,-.07,1.5,.19);const wood=g.createLinearGradient(0,-.08,0,.08);wood.addColorStop(0,'#ac9269');wood.addColorStop(.35,'#806549');wood.addColorStop(1,'#4a4431');g.fillStyle=wood;g.beginPath();g.moveTo(-.71,-.075);g.lineTo(.7,-.064);g.lineTo(.74,.065);g.lineTo(-.69,.078);g.closePath();g.fill();
    g.strokeStyle='#372f255c';g.lineWidth=.013;for(const h of [-.035,.01,.04]){g.beginPath();g.moveTo(-.65,h);g.bezierCurveTo(-.1,h+.018,.15,h-.014,.66,h+.008);g.stroke();}
    for(const u of [-.43,.43]){g.fillStyle='#454b3b';g.fillRect(u-.11,-.065,.22,.13);for(const yy of [-.047,.047]){g.fillStyle='#222e28';g.beginPath();g.ellipse(u+.075,yy,.022,.015,0,0,TAU);g.fill();g.fillStyle='#bbad87';g.fillRect(u+.069,yy-.006,.012,.009);}}
   }g.restore();
   for(let j=0;j<4;j++)stones(g,x+(rand()-.5)*2,y+(rand()-.5)*1.15,.025+rand()*.045,rand);
   if(serial%13===0)A.meadowProp(g,{x:x+.2,y:y+.1,type:'meadowGrass',size:.5});
  }spacing=(spacing-len)%.52;if(spacing<0)spacing+=.52;
 }
 for(const side of [-1,1]){const rail=r.map((p,i)=>{const a=r[Math.max(0,i-1)],b=r[Math.min(r.length-1,i+1)],len=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [p[0]-(b[1]-a[1])/len*.43*side,p[1]+(b[0]-a[0])/len*.43*side];});
  for(const section of [rail.slice(0,37),rail.slice(38,61),rail.slice(62)]){if(section.length<2)continue;trace(g,section.map(([x,y])=>[x+.012,y+.032]));g.strokeStyle='#1d2c26a6';g.lineWidth=.115;g.stroke();trace(g,section);g.strokeStyle='#77533b';g.lineWidth=.082;g.stroke();g.strokeStyle='#b3b5a0';g.lineWidth=.032;g.stroke();g.strokeStyle='#e0d2ac82';g.lineWidth=.009;g.stroke();}
 }g.restore();
}
function canalBanks(g,zone){
 const rand=seeded(51991);A.dirtRoad(g,zone.canal,3.35,1,'gravel');trace(g,zone.canal);g.strokeStyle='#4d5941a6';g.lineWidth=2.85;g.stroke();A.canalSurface(g,zone.canal,2.3);
 for(let i=1;i<zone.canal.length;i++){const [ax,ay]=zone.canal[i-1],[bx,by]=zone.canal[i],len=Math.hypot(bx-ax,by-ay),dx=(bx-ax)/len,dy=(by-ay)/len;
  for(let t=.14;t<len;t+=.38){const x=ax+dx*t,y=ay+dy*t;if(y<4.8||zone.bridges.some(b=>Math.abs(y-b.y)<1.35&&Math.abs(x-b.x)<2))continue;for(const side of [-1,1]){const xx=x-dy*side*1.22,yy=y+dx*side*1.22;stones(g,xx,yy,.16+rand()*.08,rand);if(rand()<.15)prop(g,11,xx-dy*side*.45,yy+dx*side*.45,.45+rand()*.35);}}
 }
}
const cache=new WeakMap();
function backdrop(zone){
 if(!ready())return null;if(cache.has(zone.obstacles))return cache.get(zone.obstacles);
 const S=28,c=root.document.createElement('canvas');c.width=zone.width*S;c.height=zone.height*S;const g=c.getContext('2d',{alpha:false});if(!g)return null;
 g.fillStyle='#7b8153';g.fillRect(0,0,c.width,c.height);A.terrain(g,'mawles',{x:0,y:0,w:c.width,h:c.height},S,.9);g.fillStyle='#a98b473b';g.fillRect(0,0,c.width,c.height);g.save();g.scale(S,S);g.lineCap='round';g.lineJoin='round';
 const rand=seeded();
 // Broad, soft terrain variations replace the uniform lawn. All detail is deterministic and baked.
 for(let i=0;i<55;i++){const x=rand()*zone.width,y=5+rand()*43,rx=2+rand()*6,ry=rx*(.45+rand()*.3);glow(g,x,y,rx,ry,['#4b604a64','#c8ae6b58','#a9ac7059','#65734d4d'][i%4]);}
 for(const o of zone.obstacles.filter(o=>o.type==='veyrathTree'||o.type==='tree'))glow(g,o.x,o.y+.2,2.2,1.1,'#4b60443d');
 for(const f of zone.fields){
  glow(g,f.x+f.w/2,f.y+f.h/2,f.w*.65,f.h*.68,'#a5905852');
  const r=A.ATLAS.fields.rects[f.art||0],w=Math.min(f.w,f.h*r[2]/r[3]),h=w*r[3]/r[2];g.save();g.globalAlpha=.9;A.bitmap('fields',f.art||0,g,f.x+(f.w-w)/2,f.y+(f.h-h)/2,w,h);g.restore();
  fence(g,[[f.x-.35,f.y+.4],[f.x-.5,f.y+f.h*.55],[f.x-.1,f.y+f.h+.15],[f.x+f.w*.4,f.y+f.h+.35]],rand);
 }
 for(const road of zone.roads)A.dirtRoad(g,route(road),1.85,1,'village');
 for(const trail of zone.trails||[])A.dirtRoad(g,route(trail),1.05,1,'forest');
 // Low aprons under structures integrate their roots and foundations with the earth.
 for(const o of zone.obstacles.filter(o=>['veyrathWindmill','veyrathFarm','veyrathBarn','veyrathStation'].includes(o.type))){const x=o.x+o.w/2,y=o.y+o.h;glow(g,x,y+.1,o.size*.7,o.size*.3,'#b0a0758c');for(let i=0;i<30;i++){const a=rand()*TAU,r=Math.sqrt(rand());stones(g,x+Math.cos(a)*o.w*.7*r,y+Math.sin(a)*o.w*.24*r,.06+rand()*.11,rand);}}
 canalBanks(g,zone);
 for(const p of zone.pools||[])pond(g,p);
 // Northern sandstone escarpment uses the existing painted ridge, with a darker, rooted toe.
 for(const [i,r]of (zone.ridge||[]).entries()){glow(g,r.x+r.w/2,4.8,r.w*.6,1.4,'#2d463d69');A.bitmap('ridge',i%3,g,r.x,4.65-r.h,r.w,r.h);}
 for(let i=0;i<155;i++){const x=rand()*88,y=4.4+rand()*1.5;if(Math.abs(x-50)<1.8)continue;stones(g,x,y,.07+rand()*.27,rand);if(i%4===0)prop(g,10,x,y,.5+rand()*.5);}
 for(const bridge of zone.bridges)A.timberBridge(g,bridge,1,4,2.6);
 if(zone.railway)railway(g,zone.railway);
 // Collapsed station foundations and salvage scattered around the industrial spur.
 for(const [x,y,w,h]of [[28,14,7.5,5.5],[35,15,6,5],[57,10.5,10,4.5]]){glow(g,x+w/2,y+h/2,w*.7,h*.7,'#8a8b727a');for(let i=0;i<w*h*4;i++){const xx=x+rand()*w,yy=y+rand()*h;if(rand()<.48)stones(g,xx,yy,.08+rand()*.13,rand);}}
 for(const [x,y]of [[29,18],[34,13],[39,18.8],[56.8,11.8],[69,12.8]]){prop(g,10,x,y,1.1);A.bitmap('props',14,g,x-.5,y-.5,1.1,.6,.7);}
 // Surface pipes link the old boilers and turbine house, with one consistent ground shadow.
 for(const line of [[[63.6,10.3],[65.2,10.2],[65.2,8.9]],[[65.5,9.8],[67.4,9.8],[67.4,10.9]]]){trace(g,line.map(([x,y])=>[x+.06,y+.06]));g.strokeStyle='#1e302948';g.lineWidth=.19;g.stroke();trace(g,line);g.strokeStyle='#5a4633';g.lineWidth=.15;g.stroke();g.strokeStyle='#b2915a';g.lineWidth=.075;g.stroke();g.strokeStyle='#dbc38a59';g.lineWidth=.024;g.stroke();}
 for(const p of zone.props||[])if(isGround(p)){if(['veyrathGrass','veyrathHedge'].includes(p.type))A.meadowProp(g,{...p,type:p.type==='veyrathHedge'?'shrub':'meadowGrass'});else prop(g,STYLE[p.type],p.x,p.y,p.size);}
 // Fine gravel, fallen leaves and broken grass blades bind the larger landscape pieces together.
 for(let i=0;i<5500;i++){const x=rand()*88,y=4.9+rand()*43;if(!W.walkable(zone,{x,y}))continue;g.strokeStyle=i%4?'#c9bc7a4d':'#425c4270';g.lineWidth=.018;g.beginPath();g.moveTo(x,y);g.lineTo(x+(rand()-.5)*.16,y-.04-rand()*.12);g.stroke();if(i%11===0)stones(g,x,y,.025+rand()*.035,rand);}
 const light=g.createLinearGradient(0,0,75,48);light.addColorStop(0,'#e9d7a30d');light.addColorStop(.6,'#bdd4ab00');light.addColorStop(1,'#374f391c');g.fillStyle=light;g.fillRect(0,0,88,48);
 g.restore();cache.set(zone.obstacles,c);return c;
}
A.veyrathBackdrop=backdrop;
function motion(g,zone,now,bounds){if(!ready()||still())return;const phase=now/1000;g.save();g.strokeStyle='#b2e7d036';g.lineWidth=.018;
 for(let i=1;i<zone.canal.length;i++){const [ax,ay]=zone.canal[i-1],[bx,by]=zone.canal[i],len=Math.hypot(bx-ax,by-ay),dx=(bx-ax)/len,dy=(by-ay)/len;for(let t=(phase*.38)%2.1;t<len;t+=2.1){const x=bx-t*dx,y=by-t*dy;if(y<5||bounds&&(x<bounds.x-1||x>bounds.x+bounds.w+1||y<bounds.y-1||y>bounds.y+bounds.h+1))continue;g.beginPath();g.moveTo(x-.15,y);g.quadraticCurveTo(x,y-.025,x+.22,y);g.stroke();}}
 for(const p of zone.pools||[]){const x=p.x+p.w*.5,y=p.y+p.h*.55;if(bounds&&(x<bounds.x-4||x>bounds.x+bounds.w+4||y<bounds.y-3||y>bounds.y+bounds.h+3))continue;const r=(phase*.12+p.x*.1)%1;g.globalAlpha=(1-r)*.24;g.beginPath();g.ellipse(x,y,r*.65+.08,(r*.65+.08)*.35,0,0,TAU);g.stroke();}g.restore();}
A.veyrathMotion=motion;
A.arena=(g,layout,S=60)=>{if(layout.theme!=='veyrath')return originalArena(g,layout,S);if(!A.terrain(g,'mawles',{x:0,y:0,w:20*S,h:12*S},S,.9))return false;g.save();g.fillStyle='#a38a4b35';g.fillRect(0,0,20*S,12*S);A.dirtRoad(g,A.cubicRoad([0,9],[7,7],[11,6],[20,3]),1.5,S,'village');g.restore();return ready();};
const miniCache=new WeakMap();
A.minimap=zone=>{if(zone.id!=='veyrath')return originalMini(zone);if(miniCache.has(zone.obstacles))return miniCache.get(zone.obstacles);const b=backdrop(zone);if(!b)return null;const S=10,c=root.document.createElement('canvas');c.width=zone.width*S;c.height=zone.height*S;const g=c.getContext('2d');g.drawImage(b,0,0,c.width,c.height);for(const o of [...zone.obstacles].sort((a,b)=>a.y+(a.h||0)-b.y-(b.h||0)))obstacle(g,o,{S});for(const p of zone.props||[])if(!isGround(p))A.frontierProp(g,p,S);try{const url=c.toDataURL('image/png');miniCache.set(zone.obstacles,url);return url;}catch{return null;}};
root.RemnantVeyrathArt={ready,pond,prop,backdrop,motion,route,isGround};
})(globalThis);
