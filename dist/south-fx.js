(function(root){
'use strict';
// Raw atlas rectangles. Align the contact point of each painted pose with the shadow.
const atlases={}, sheets=[];
function atlas(name,bodyHeight,boxes){
 const sheet='south-motion-'+name;
 sheets.push(sheet);
 atlases[sheet]={width:1254,height:1254,rows:4,cols:4,bodyHeight,baseline:0,
  rects:boxes.map(([x,y,w,h,pivot=w/2])=>[x,y,w,h,x+pivot-w/2,y+h,w,h])};
}
atlas('wolf',249,[
 [10,55,300,208],[331,59,274,189],[648,47,251,222],[953,54,266,215],
 [20,386,278,185],[330,344,283,216],[638,327,280,232],[949,369,288,219],
 [22,637,254,273,100],[327,641,292,265,113],[642,635,258,268],[957,638,258,266],
 [31,966,247,262,105],[331,990,255,221],[635,1035,292,171],[946,1068,297,130],
]);
atlas('boar',250,[
 [10,52,296,215],[332,58,282,206],[634,52,306,221],[965,56,270,210],
 [8,375,294,219],[325,350,277,248],[662,325,254,278,95],[954,369,293,233],
 [6,688,293,216],[324,689,286,219],[635,687,302,209],[954,642,274,266,117],
 [32,956,238,269,101],[324,983,275,232],[628,1025,286,184],[935,1054,317,147],
]);
atlas('eye',241,[
 [36,37,233,225],[346,37,251,221],[656,37,268,220],[973,37,263,221],
 [22,351,284,219],[339,351,262,217],[650,352,288,241,123],[977,352,271,214,124],
 [61,665,200,217],[364,657,221,210],[656,658,282,215],[983,657,236,225],
 [24,966,266,184],[349,986,239,218],[669,1020,264,194],[952,1079,296,130],
]);
atlas('guard',274,[
 [35,14,261,271],[350,20,250,261],[676,21,257,262],[1010,31,212,254],
 [29,333,259,265],[344,340,283,259,110],[659,306,254,293],[954,374,287,214],
 [33,645,254,268],[321,649,313,263,168],[659,652,284,259,113],[974,641,250,271],
 [14,952,285,268],[350,970,259,255],[628,1019,301,208],[939,1112,315,114],
]);
atlas('mother',286,[
 [37,0,254,296],[352,0,252,295],[669,6,262,290],[996,6,233,288],
 [18,308,269,298],[331,308,295,297,114],[656,306,263,300],[949,343,300,264],
 [23,621,272,302],[303,621,338,302],[645,621,294,302,119],[968,621,274,302],
 [9,932,294,297],[337,943,270,284],[619,1000,315,228],[934,1095,320,133]
]);
atlas('child',260,[
 [39,18,236,274],[349,18,242,272],[664,22,248,269],[990,20,226,270],
 [25,338,255,265],[336,342,282,261,118],[651,330,255,273],[950,376,289,227],
 [40,640,232,277],[315,640,309,277],[644,640,281,277,108],[966,640,254,277],
 [28,961,273,269],[332,965,252,265],[625,1010,284,218],[933,1080,317,150]
]);
// Each clip is split at the real release and contact times, including accelerated combat.
const packs={
 stoneMother:{row:4,color:'#ffb648',idle:0,walk:[1,2,3,0],moves:{
  attack:['heavy',360,210,[0,4],[4,5],[5,4]],
  slam:['quake',490,310,[4,6],[6,7],[7,7,4]],
  rock:['heavy',420,480,[8,4],[5,9],[9,4]],
  core:['shield',410,350,[0,8],[8,11],[11,8]]}},
 stoneChild:{row:5,color:'#ff9745',idle:0,walk:[1,2,3,0],moves:{
  attack:['heavy',260,185,[0,4],[4,5],[5,4]],
  rush:['bash',265,195,[11,4],[10,5],[5,4]],
  slam:['quake',335,240,[4,6],[6,7],[7,4]],
  armor:['armor',315,300,[0,8],[8,11],[11,8]]}},
 stormWolf:{row:0,color:'#70c6ff',idle:3,walk:[3,2,0,1],moves:{
  attack:['fang',270,195,[3,4],[5,6],[7,4]],
  claw:['claw',310,230,[4,8],[8,9],[9,7,4]],
  pounce:['lightning',245,195,[7,4],[6,7],[7,4]],
  howl:['howl',355,365,[4,3,11],[11,10],[10,11]]}},
 emberBoar:{row:1,color:'#ff9b59',idle:4,walk:[1,0,3,2],moves:{
  attack:['heavy',270,215,[4,8],[10,11],[11,5]],
  charge:['bash',245,200,[8,9],[10,11],[11,7]],
  stomp:['quake',390,255,[4,5,6],[6,5,7],[7,8]],
  armor:['armor',350,315,[8,9],[4,5],[5,7]]}},
 riftEye:{row:2,color:'#dc88ff',idle:0,walk:[1,2,3,2],moves:{
  attack:['darkbolt',290,375,[1,8],[6,7],[7,2]],
  rain:['tempest',380,510,[4,9,5],[5,10],[10,4]],
  focus:['beam',360,385,[2,8],[6,7],[7,8]],
  sweep:['beam',465,530,[8,9,5],[10,7,10],[4,8]],
  ward:['shield',365,320,[4,8],[11,8],[11,1]]}},
 thunderGuard:{row:3,color:'#7eeaff',idle:0,walk:[1,2,0,3],moves:{
  attack:['heavy',340,205,[0,4],[4,5],[5,4]],
  slam:['quake',410,275,[4,9,6],[6,7],[7,7,4]],
  bolt:['lightning',380,330,[8,9],[10,10],[10,8]],
  core:['shield',390,320,[0,8],[8,11],[11,8]]}}
};
function describe(skill,u){
 const id=skill?.id||'',parts=id.split('-'),species=id==='attack'?u.foeType||u.species||u.archetype:parts[0]==='npc'?parts[1]:null;
 const pack=packs[species],south=skill.annihilation?'sweep':parts.at(-1),move=pack?.moves?.[south];
 if(!move)return null;
 const {radius=0,shape,range=0,width=1}=skill,area=!!(radius||shape);
 return {south,species,skillId:id,style:move[0],color:pack.color,row:pack.row,self:skill.kind==='self',
  area,ground:area,radius,shape,range,width,angle:skill.angle,leap:!!skill.leap};
}
function duration(e,phase){
 const m=packs[e.species].moves[e.south];
 switch(phase){
  case 'transit':return 420;
  case 'cast':return m[1];
  case 'travel':return m[2];
  case 'recover':return e.row===3?300:245;
  default:return e.area||e.self?685:435;
 }
}
const clamp=x=>Math.max(0,Math.min(1,x)),pi=Math.PI,tau=2*pi;
const sample=(list,t)=>list[Math.min(list.length-1,Math.floor(clamp(t)*list.length))];
function pose(u,now,m){
 const pack=packs[u.foeType||u.species||u.archetype||u.id];
 if(!pack)return null;
 const {row,walk,idle}=pack,c=u.fxCast,eye=row===2;
 const out={sheet:sheets[row],frame:idle,lift:eye?-7:0,offset:0,lean:0,scaleY:1};
 if(m.state==='down'){
  out.frame=m.still||!Number.isFinite(u.hit)?15:sample([12,14,15],(now-u.hit)/385);
  out.lift=0;
 }else if(m.state==='frozen')out.frame=13;
 else if(!m.still){
  const phase=now/(eye?440:535)+(u.x||0);
  if(eye)out.lift+=3*Math.sin(phase);
  if(m.state==='hit'||m.state==='dodge'){
   const dodge=m.state==='dodge',p=clamp((now-(dodge?u.fxDodge:u.hit))/(dodge?280:240));
   out.frame=sample(dodge?[13,13,idle]:[12,12,13],p);
   out.offset=-(dodge?12:6)*Math.sin(pi*p)*m.facing;
  }else if(m.state==='walk'&&!u.fxForcedMove){
   const step=u.fxStride||u.walk||0;
   out.frame=sample(walk,step%1);
   if(!eye)out.lift-=Math.abs(Math.sin(tau*step))*(row===0?5:2);
  }else if(c&&['windup','attack','recover'].includes(m.state)){
   const move=pack.moves[c.annihilation?'sweep':c.skillId?.split('-').pop()]||pack.moves.attack;
   const elapsed=now-c.start,r=c.release,f=c.flight;
   if(c.transit){
    const p=clamp(elapsed/f);
    out.frame=row===0?sample([4,5,6,0,7],p):sample([8,1,0,3,2,1,10],p);
    out.lift-=u.fxLeapHeight||0;
   }else{
    const wind=elapsed<r,flying=!wind&&elapsed<r+f;
    const t=clamp(wind?elapsed/r:flying?(elapsed-r)/f:(elapsed-r-f)/Math.max(1,c.duration-r-f));
    out.frame=sample(move[wind?3:flying?4:5],t);
    const stretch=wind?-t:flying?-1+2*Math.sin(t*pi/2):1-t;
    out.offset=m.facing*stretch*(eye?2:4);
   }
  }else out.scaleY=1+.018*Math.sin(phase);
 }
 return out;
}

// All dimensions below are in arena metres. The battle renderer projects the floor once.
const palettes=[
 ['#234aff','#5acaff','#ecffff'],['#c03210','#ff9641','#fff2b5'],
 ['#6514c8','#db74ff','#ffedff'],['#116bb5','#38f5ff','#fff8d7'],
 ['#943707','#ffad32','#fff3bf'],['#713323','#f48a36','#ffe5a5']
];
function render(g,e,p,S,reduced){
 const {a,b,row,phase,south:key}=e,[dark,bright,white]=palettes[row];
 const cast=phase==='cast',flight=phase==='travel',hit=phase==='impact';
 const t=1-(1-p)**2,pulse=Math.sin(pi*p),dx=b.x-a.x,dy=b.y-a.y,angle=Math.atan2(dy,dx);
 const step=Math.floor(phase==='travel'?p*7:p*9);
 g.save();g.scale(S,S);g.lineJoin=g.lineCap='round';
 g.globalAlpha*=Math.min(1,p*12,(1-p)*4);
 function path(points,fill,stroke,w=.014){
  g.beginPath();for(const [x,y] of points)g.lineTo(x,y);
  if(fill){g.closePath();g.fillStyle=fill;g.fill();}
  if(stroke){g.lineWidth=w;g.strokeStyle=stroke;g.stroke();}
 }
 function ring(x,y,r,c,w=.025,start=0,end=tau){
  g.beginPath();g.arc(x,y,Math.max(.001,r),start,end);g.lineWidth=w;g.strokeStyle=c;g.stroke();
 }
 function glow(x,y,r){
  if(r<.001)return;
  const q=g.createRadialGradient(x,y,0,x,y,r);
  q.addColorStop(0,white);q.addColorStop(.17,bright+'dd');q.addColorStop(.48,dark+'77');q.addColorStop(1,dark+'00');
  g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2);
 }
 function prism(x,y,r,tilt=0){
  g.save();g.translate(x,y);g.rotate(tilt);
  path([[0,-r],[r*.41,0],[0,r],[-r*.41,0]],dark,white,.012);
  path([[0,-r],[r*.41,0],[0,r]],bright);
  path([[0,-r],[r*.15,-r*.05],[-r*.33,0]],white);
  g.restore();
 }
 function arc(x,y,X,Y,w=.035,jitter=.09){
  const points=[[x,y]];
  for(let i=1;i<9;i++){
   const u=i/9,n=i*18.46+step*5.93+Y*31;
   points.push([x+(X-x)*u+Math.sin(n*4)*jitter,y+(Y-y)*u+Math.sin(n)*jitter]);
  }
  points.push([X,Y]);path(points,null,dark+'88',w*3);path(points,null,bright,w*1.65);path(points,null,white,w*.55);
 }
 function sparks(x,y,r,count){
  for(let i=0;i<count;i++){
   const q=i*2.4,d=r*(.58+.41*Math.sin(17*i)),X=Math.cos(q)*d,Y=Math.sin(q)*d;
   path([[x+X*.74,y+Y*.74],[x+X,y+Y]],null,i%3?bright:white,.012+.018*(i%4)/3);
  }
 }
 function slash(x,y,tilt,length,w){
  g.save();g.translate(x,y);g.rotate(tilt);
  for(const [k,c] of [[1.6,dark+'99'],[1,bright],[.38,white]]){
   g.beginPath();g.moveTo(-length,0);g.quadraticCurveTo(0,-w*(2+k),length,0);
   g.quadraticCurveTo(0,-w*(2-k),-length,0);g.fillStyle=c;g.fill();
  }
  g.restore();
 }
 if(reduced){
  if(hit){
   if(e.shape==='line'){g.translate(a.x,a.y);g.rotate(angle);g.strokeStyle=bright;g.lineWidth=.04;g.strokeRect(0,-e.width/2,e.range,e.width);}
   else if(e.shape==='cone'){
    ring(a.x,a.y,e.range,bright,.035,angle-e.angle/2,angle+e.angle/2);
    for(const q of [angle-e.angle/2,angle+e.angle/2])path([[a.x,a.y],[a.x+Math.cos(q)*e.range,a.y+Math.sin(q)*e.range]],null,bright,.035);
   }
   else ring(b.x,b.y-(e.area?0:.52),e.radius||.45,bright,.05);
  }
 }else if(cast){
  const x=a.x+(e.self||!dx?0:Math.sign(dx)*.29),y=a.y-[.58,.39,.78,.77,1.12,.49][row];
  glow(x,y,.54*t);
  for(let i=0;i<6;i++){
   const q=i*tau/6+t*1.7,r=.65-.42*t;
   const X=x+Math.cos(q)*r,Y=y+Math.sin(q)*r;
   if(row===2||row>=4)prism(X,Y,.085,q);
   else if(row===1)slash(X,Y,q,.13,.04);
   else if(row===3)ring(x,y,r,bright,.055,q,q+.64);
   else arc(x,y,X,Y,.018,.055);
  }
 }else if(phase==='transit'){
  g.translate(a.x,a.y);g.rotate(angle);
  const d=Math.hypot(dx,dy)*p;
  for(const sign of [-1,1]){
   const y=sign*.24;
   if(!row)arc(0,y,d,y,.046,.13);
   else{
    path([[0,y],[d,y-.085],[d,y+.075]],'#673319',bright,.018);
    for(let j=0;j<8;j++)prism(d*j/8,y+sign*.13*Math.sin(j),.053+.044*Math.sin(j*4),j);
   }
  }
  glow(d,0,.46*pulse);
 }else if(e.self){
  const x=a.x,y=a.y-.62;
  const r=flight?.29+.43*t:.72+.07*p;
  if(key==='howl'){
   for(let j=0;j<3;j++){
    const R=r*(1-j*.22);
    ring(x,y-.33,R,bright,.045,-pi+.2,-.2);
    ring(x,y-.33,R+.043,white,.012,-pi+.2,-.2);
   }
   if(hit)sparks(x,y-.42,1.18*t,14);
  }else{
   const n=row===3?6:8;
   for(let j=0;j<n;j++){
    const q=tau*j/n+(flight?t-1:0),X=x+Math.cos(q)*r,Y=y+Math.sin(q)*r;
    if(row===2)prism(X,Y,.2,q+.6);
    else if(row===1||row>=4){
     g.save();g.translate(X,Y);g.rotate(q+pi/2);
     path([[-.22,.11],[-.16,-.1],[0,-.22],[.16,-.1],[.22,.11],[0,.19]],'#893822d9',bright,.024);
     path([[-.11,.08],[0,-.13],[.11,.08]],null,white);g.restore();
    }else{
     const Q=q+tau/n;
     path([[X,Y],[x+Math.cos(Q)*r,y+Math.sin(Q)*r],[x,y]],bright+'14');
     path([[X,Y],[x+Math.cos(Q)*r,y+Math.sin(Q)*r]],null,white,.032);
     glow(X,Y,.14);
    }
   }
   if(row===3)ring(x,y,r*.85,bright,.024);
   if(hit)glow(x,y,.65*(1-p));
  }
 }else if(key==='focus'||key==='sweep'){
  g.translate(a.x,a.y);g.rotate(angle);
  const sweep=key==='sweep',r=e.range,half=e.angle/2;
  if(sweep){
   g.beginPath();g.moveTo(0,0);g.arc(0,0,r,-half,half);g.closePath();
   g.fillStyle=bright+'40';g.fill();g.strokeStyle=bright;g.lineWidth=.022;g.stroke();
  }else{
   g.fillStyle=dark+'55';g.fillRect(0,-e.width/2,r,e.width);
   for(const side of [-1,1])path([[0,side*e.width/2],[r,side*e.width/2]],null,bright,.02);
  }
  // Keep the footprint on the floor, but launch plasma from the floating pupil.
  g.save();g.rotate(-angle);g.translate(0,-.87);g.rotate(angle);
  if(sweep&&flight)g.rotate((p-.5)*e.angle);
  const end=r*(sweep||hit?1:clamp(p*3)),w=(sweep?.18:.12)*(flight?1:1-t);
  if(flight||!sweep){
   path([[0,0],[end,0]],null,dark+'cc',w*3);
   path([[0,0],[end,0]],null,bright,w*1.8);
   path([[0,0],[end,0]],null,white,w*.66);
   for(const side of [-1,1])arc(0,0,end,w*side,.018,w*.7);
   glow(end,0,.39*(flight?1:1-t));
  }
  g.restore();
  if(hit)for(let j=1;j<=12;j++){
   const q=sweep?half*Math.sin(j*4):0,d=r*(j/13);
   prism(d*Math.cos(q),sweep?d*Math.sin(q):.36*Math.sin(j*7),.16*(1-p),j+p);
  }
 }else if(key==='rock'&&flight){
  const x=a.x+dx*p,y=a.y+dy*p-1.07+.47*p-3.6*p*(1-p);
  glow(x,y,.54);g.translate(x,y);g.rotate(p*5);
  path([[-.27,-.1],[-.12,-.24],[.15,-.2],[.28,.04],[.07,.26],[-.24,.16]],'#49372e',bright,.034);
  path([[-.12,-.24],[.05,-.07],[-.06,.04],[.07,.26]],null,white,.025);
 }else if(key==='bolt'){
  g.translate(a.x,a.y);g.rotate(angle);
  const end=e.range*(flight?t:1);
  for(const s of [-1,1]){
   const y=e.width*s*.25;
   path([[0,0],[end,y*2],[end,0]],bright+'26');
   g.save();g.rotate(-angle);g.translate(0,flight?-.78:-(1-t)*.78);g.rotate(angle);
   arc(0,y,end,y,hit?.038:.065,.105);
   if(hit)for(let j=1;j<=4;j++)glow(j*end/4,y,.28*(1-p));
   g.restore();
  }
 }else if(key==='rain'&&flight){
  for(let i=0;i<14;i++){
   const u=clamp(p*1.54-i*.038),r=Math.sqrt((i+.4)/14)*e.radius;
   const x=b.x+r*Math.sin(i*2.4),y=b.y+.8*r*Math.cos(i*2.4);
   if(u>0&&u<1){
    const Y=y-2.5*(1-u*u);
    path([[x,Y],[x,Y-.57]],null,bright+'88',.044);prism(x,Y,.185,.07);
   }else if(u===1)glow(x,y,.23);
  }
 }else if(e.radius){
  const r=e.radius*(flight?.28+.72*t:1);
  g.translate(b.x,b.y);ring(0,0,r,bright,.048);ring(0,0,r*.92,white,.016);
  if(hit){
   glow(0,0,r*.78*(1-p));
   ring(0,0,e.radius*t,bright,.06);
   for(let j=0;j<12;j++){
    g.rotate(pi/6);
    if(row===1||row>=4){
     const f=r*(.75+.23*Math.sin(j*4));
     const line=[[0,0],[f*.38,.12],[f*.54,-.055],[f*.64,.04],[f,0]];
     path(line,null,'#53180c',.093);path(line,null,bright,.041);
     prism(f,.11,.105,j);
    }else if(row===3){
     if(j%2===0)arc(.1,0,r-.04,0,.039,.11);
     ring(0,0,r*.68,white,.035,.05,.45);
    }else prism(r*.87,0,.16,j);
   }
  }
 }else if(flight){
  const x=a.x+dx*t,y=a.y+dy*t-.62;
  if(row===2){
   for(let j=1;j<9;j++)glow(x-dx*j*.026,y-dy*j*.026,.16-j*.015);
   glow(x,y,.45);prism(x,y,.2,angle+pi/2);
  }else{
   g.translate(x,y);g.rotate(angle);
   if(row===0&&key==='claw'){
    for(let i=-1;i<=1;i++)slash(0,i*.16,.58,.61,.065);
   }else if(row===0){
    const gap=.43*(1-p);
    for(let i=-1;i<=1;i++)for(const s of [-1,1])prism(i*.17,s*(gap+.095),.16,i*.2);
    arc(-.6,0,.13,0);
   }else if(row===1){
    for(let s of [-1,1])slash(0,s*.1,-.8,.58,.104);
   }else{
    for(let s of [-1,1])path([[-.8,s*.18],[0,s*.18]],null,bright,.048);
    ring(0,0,.25,white,.07);glow(0,0,.37);
   }
  }
 }else{
  const x=b.x,y=b.y-.59;
  glow(x,y,(1-p)*.83);sparks(x,y,.36+.52*t,15);
  if(row===0)for(let i=0;i<3;i++)arc(x,y,x+.5*Math.cos(i*2.1),y+.5*Math.sin(i*2.1),.021);
  if(row===2||row>=4)for(let j=0;j<7;j++)prism(x+.55*t*Math.cos(j*.9),y+.55*t*Math.sin(j*.9),.12,j);
  if(row===3)ring(x,y,.58*t,white,.045);
 }
 g.restore();
}
function sheetFor(u){return sheets[packs[u.foeType||u.species||u.archetype||u.id]?.row];}
// Shared crag atlas for the six solid obstacles and the falling boulders.
function crag(g,index,x,y,w){
 const im=root.RemnantWorldArt.image('stone-crags');
 if(!im)return false;
 const cell=im.naturalWidth/2;
 g.drawImage(im,index%2*cell,Math.floor(index/2)*cell,cell,cell,x-w/2,y-w*.91,w,w);
 return true;
}
const reduceMotion=root.matchMedia?.('(prefers-reduced-motion: reduce)');
function drawRockfall(g,state,now,S){
 const fall=state.fall,small=reduceMotion?.matches;
 const elapsed=fall?.impact==null?-1:(now-fall.impact)*fall.speed/650;
 const hit=elapsed>=0&&elapsed<1;
 if(!state.zones.length&&!hit)return;
 const t=fall&&fall.impact==null?Math.max(0,Math.min(1,(now-fall.start)*fall.speed/480)):0;
 const r=root.RemnantRockfall.radius,pulse=small?.6:.5+.5*Math.sin(now*.006),tau=Math.PI*2;
 function ring(size,ink,width,fill){
  g.beginPath();g.arc(0,0,size,0,tau);
  if(fill){g.fillStyle=fill;g.fill();}
  g.strokeStyle=ink;g.lineWidth=width;g.stroke();
 }
 g.save();g.scale(S,S);
 for(const p of hit?fall.zones:state.zones){
  g.save();g.translate(p.x,p.y);
  if(!hit){
   ring(r,'#45130d',.105,'rgba(178,28,8,'+(.34+pulse*.12)+')');
   ring(r,'#ff7740',.066);ring(r-.09,'#ffdf98',.02);
   g.setLineDash([.22,.18]);ring(r-.28+.12*pulse,'#ffc57f',.038);g.setLineDash([]);
   for(let i=0;i<4;i++){
    g.rotate(Math.PI/2);g.beginPath();g.moveTo(-.14,r);g.lineTo(0,r-.24);g.lineTo(.14,r);g.closePath();
    g.fillStyle='#fff3b4';g.fill();
   }
   g.fillStyle='#fff3bb';g.strokeStyle='#591606';g.lineWidth=.085;
   g.font='bold .94px "Be Vietnam Pro",sans-serif';g.textAlign='center';g.strokeText('!',0,.34);g.fillText('!',0,.34);
   if(t&&!small){
    const y=-6*(1-t*t);
    ring(.3+t*.65,'#0000',0,'#240d07aa');
    g.translate(0,y);g.strokeStyle='#ffde79aa';g.lineWidth=.052;
    for(let j=-2;j<=2;j++){g.beginPath();g.moveTo(j*.25,-.55);g.lineTo(j*.25,-2.7+Math.abs(j)*.52);g.stroke();}
    g.rotate((1-t)*1.2);
    const light=g.createRadialGradient(0,0,0,0,0,1.5);
    light.addColorStop(0,'#ffffcb');light.addColorStop(.53,'#ffa32ee0');light.addColorStop(1,'#ff800000');
    g.fillStyle=light;g.fillRect(-1.5,-1.5,3,3);
    crag(g,1,0,.95,2.1);
    for(let j=0;j<6;j++){
     g.rotate(tau/6);crag(g,j%4,1.04,.12,.28+.16*(j%2));
    }
   }
  }else{
   const a=1-elapsed;
   g.globalAlpha*=a;
   ring(r*(1-a*a)+.05,'#ffca67',.14*a,'#ff9b373e');ring(r,'#fff5b7',.045);
   // Split the surface from the contact point outwards, then scatter fragments.
   for(let i=0;i<9;i++){
    g.rotate(tau/9);g.beginPath();g.moveTo(0,0);
    g.lineTo(.18,.43);g.lineTo(-.05,.76);g.lineTo(.11,r*(.65+.15*(i%3)));
    g.strokeStyle='#381e0d';g.lineWidth=.1;g.stroke();g.strokeStyle='#ffd779';g.lineWidth=.039;g.stroke();
   }
   if(!small)for(let j=0;j<18;j++){
    const angle=j*tau/18,d=(.15+1-a*a)*(j%2?1.7:1.18);
    g.save();g.translate(d*Math.cos(angle),d*Math.sin(angle)-4*elapsed*a*(.48+j%3*.22));
    g.rotate(angle+elapsed*5);g.fillStyle=j%3?'#553323':'#ffdb78';
    if(j%3)crag(g,j%4,0,.14,.35+.14*(j%2));else g.fillRect(-.05,-.08,.1,.27);
    g.restore();
   }
  }
  g.restore();
 }
 if(hit)for(const p of fall.contacts){
  g.save();g.translate(p.x,p.y);
  const a=1-elapsed,hue=p.shield?'#ffdf6a':'#ff7037';
  g.globalAlpha*=Math.sqrt(a);
  ring(.58+.43*elapsed,hue,.06,hue+'50');
  // Shield lattice and upward amber rays vs. a sharp burst on a damaging hit.
  for(let i=0;i<12;i++){
   const angle=i*tau/12,dx=Math.cos(angle),dy=Math.sin(angle);
   g.beginPath();g.strokeStyle=i%2?hue:'#fff3cc';g.lineWidth=.064*a+.016;
   if(p.shield){
    g.moveTo(dx*.83,dy*.74);g.lineTo(dx*.83,dy*.74-(.6+elapsed*1.4)*(i%2?1:.61));
   }else{
    g.moveTo(dx*.36,dy*.36-.44);g.lineTo(dx*(1.2+elapsed),dy*(1.2+elapsed)-.44);
   }
   g.stroke();
  }
  g.restore();
 }
 g.restore();
}
root.RemnantSouthFX={drawRockfall,crag,atlases,sheets,sheetFor,pose,describe,duration,render};
})(globalThis);
