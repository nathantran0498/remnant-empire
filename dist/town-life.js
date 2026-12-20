// Ambient pedestrians live in the exploration renderer only. Coordinates are in
// map metres. Each route goes out and back, pausing at both ends.
(function(root){
'use strict';
const WATCH=0,VENDOR=1,PORTER=2,COURIER=3,SHIELD=4,HAWKER=5,MEDIC=6,COT=7;
const FARMER=8,GRANDMA=9,BOY=10,GIRL=11;
// Costume, start, end, initial fraction of the round trip.
const routes={
 frontier:[
  [WATCH,13,28.45,38.2,27.1,.31],
  [PORTER,24.65,39.3,30,36.6,.42],
  [PORTER,12.4,39.5,17.1,35.5,.82],
  [COURIER,15.5,27.5,23.5,32.55,.68],
  [MEDIC,17.15,39.2,17.15,42.45,.17]
 ],
 solgaard:[
  [WATCH,42,19.8,53.2,19.8,.21],
  [COURIER,38,21.4,53.8,21.6,.61],
  [PORTER,39,25.3,44.5,25.8,.35],
  [WATCH,62.5,20.7,66.6,20.7,.75],
  [HAWKER,28.9,27.7,35.4,30.6,.53],
  [PORTER,16.1,20.7,31.7,20.7,.16],
  [COURIER,23,16.6,35.3,18.7,.32],
  [WATCH,4.8,20,7.8,20,.47],
  [WATCH,34.9,7.2,37.2,15.3,.19],
  [VENDOR,17.5,32.8,22.6,32.2,.87],
  [MEDIC,6.7,32.1,8.6,33.5,.21],
  [COT,7.6,35.1,7.6,35.1,0],
  [COT,14.7,34.3,14.7,34.3,1]
 ],
 arragona:[
  [GRANDMA,12.1,33.1,12.1,33.1,0],
  [WATCH,56.1,24.8,70.4,24.6,.16],
  [HAWKER,43.5,18.6,51.7,18.55,.19],
  [PORTER,32.3,30.3,43.6,27.7,.57],
  [COURIER,37.6,20.8,44.1,23.7,.84],
  [PORTER,58,20.2,65.5,17.5,.12],
  [COURIER,48.5,27.3,56.4,27.3,.7],
  [HAWKER,57.8,29.9,64.6,29.7,.38],
  [PORTER,7.9,15.1,16.3,15.1,.96],
  [PORTER,17.9,34.3,25.8,34.2,.26]
 ],
 'west-relay':[
  [WATCH,5,26.9,11.5,26.8,.18],
  [PORTER,18.3,24.9,24.6,24.1,.52],
  [COURIER,22.8,28.7,30.6,28.9,.27],
  [WATCH,29.6,24.8,34.3,25.3,.64],
  [HAWKER,23.1,26.3,26.6,26.1,.47]
 ]
};
const heights=[1.69,1.56,1.63,1.58,1.73,1.56,1.57],speeds=[1.12,1.01,.94,1.58,1.12,.92,1.05];
// Atlas cell heights vary slightly. Keep boots on the same baseline.
const soles=[[126,124,125,124],[254,251,252,251],[380,377,379,378],[508,505,507,505],
 [631,629,630,629],[759,757,758,757],[888,887,887,887]];

// A single continuous circuit via both bridges. Distance, not waypoint count,
// determines speed, so neither child slows down on bends.
const circuit=[
 [62,24.5],[60,27.1],[53.5,28.7],[39.5,29.4],[33.6,30.5],[29.7,30.9],[29.1,34.1],
 [24,33.8],[18.5,34.1],[18.4,31.5],[18.3,27.1],[18,23.7],[17.7,20.2],[17.2,15.3],
 [23,14.95],[27.8,15.3],[28.6,17.8],[30.4,19],[34,21.7],[39,23],
 [42.8,20],[51.4,19.6],[57.1,20.8],[62,24.5]
];
function villageLife(zone,residents){
 const image=root.RemnantTextures.get('arragona-life');
 const {left,right,y}=zone.furrow,lengthM=right-left,travel=lengthM/.52;
 residents.push({resident:true,role:FARMER,startX:left,startY:y,dx:lengthM,dy:0,length:lengthM,travel,half:travel+3.1,phase:.1});
 const legs=[];
 let length=0;
 for(let i=1;i<circuit.length;i++){
  const [x,y]=circuit[i-1],[u,v]=circuit[i],dx=u-x,dy=v-y,d=Math.hypot(dx,dy);
  if(!root.RemnantWorld.lineClear(zone,{x,y},{x:u,y:v}))return image;
  legs.push({x,y,dx,dy,d,from:length});length+=d;
 }
 for(const role of [BOY,GIRL])residents.push({resident:true,role,legs,length,index:0});
 return image;
}
function run(a,clock){
 const distance=(clock*2.68+(a.role===BOY?3.4:0))%a.length;
 if(distance<a.legs[a.index].from)a.index=0;
 while(a.index+1<a.legs.length&&distance>=a.legs[a.index+1].from)a.index++;
 const leg=a.legs[a.index],p=(distance-leg.from)/leg.d;
 a.x=leg.x+p*leg.dx;a.y=leg.y+p*leg.dy;
 a.facing=leg.dx>0?1:-1;
 a.frame=Math.floor(distance*4/1.54)%4;
}
// The wind direction is shared. String and tail bend independently of turns.
function kite(g,a,clock){
 const red=a.role===BOY,t=clock*2.1+(red?0:2.3),wind=Math.sin(t);
 const x=1.67+.38*wind,y=(red?-3.95:-3.35)+.21*Math.cos(t*1.3);
 g.strokeStyle='#fff4cecc';g.lineWidth=.021;g.beginPath();
 g.moveTo(.24*a.facing,-1.06);g.quadraticCurveTo(x*.7,y*.48,x,y);g.stroke();
 g.save();g.translate(x,y);g.rotate(.26+.18*wind);
 const color=red?'#da4532':'#127da6';
 g.strokeStyle=color;g.lineWidth=.04;g.beginPath();g.moveTo(0,.36);
 g.bezierCurveTo(-.18,.75,.42+.25*wind,.84,.16+.3*wind,1.29);g.stroke();
 g.fillStyle=color;g.strokeStyle='#ffe2a1';g.lineWidth=.035;g.beginPath();
 g.moveTo(0,-.43);g.lineTo(.34,-.09);g.lineTo(0,.43);g.lineTo(-.34,-.09);g.closePath();g.fill();g.stroke();
 g.fillStyle=red?'#ffca58':'#87f1d4';g.beginPath();g.moveTo(0,-.43);g.lineTo(.34,-.09);g.lineTo(-.34,-.09);g.lineTo(0,.43);g.fill();
 g.restore();
}
function drawVillage(g,town,a){
 const child=a.role>=BOY,farmer=a.role===FARMER;
 const row=farmer?0:child?a.role-BOY+2:1;
 let frame=a.frame;
 if(child)kite(g,a,town.clock);
 if(a.role===GRANDMA)frame=GREENS[Math.floor(town.clock*2.2)%GREENS.length];
 const x=farmer?PLOW_X[frame]:128*frame,w=farmer?PLOW_X[frame+1]-x:128;
 const height=farmer?1.68:child?1.2:1.14;
 const bounce=child&&frame%2===0 ? .065 : 0;
 g.scale(a.facing||1,1);
 g.drawImage(town.village,x,row*128,w,128,-height*.5,-height-bounce,height,height);
}
const GREENS=[0,0,1,1,2,2,3,3,1,3,0],PLOW_X=[0,126,245,387,512];
// Two walkers meet at a stall or promenade, pause for an exchange, then
// return home. The two ends of a rendezvous always share a shift and clock.
const pairs=[
 // Costume A, costume B, left, right, baseline, phase, activity.
 [2,1,19.4,22.2,31.6,.36,'trade'],
 [3,0,32.2,36.2,30.1,.13,'trade'],
 [2,0,26.7,29.2,35.6,.52,'trade'],
 [0,3,48.3,52.1,22.9,.74,'talk'],
 [1,2,46.7,53.5,36.2,.19,'talk'],
 [3,1,69.6,73.9,35.9,.46,'talk']
];
function prepareCity(){
 const residents=[];
 function add(row,x,y,u,v,phase,activity,side=0){
  const length=Math.hypot(u-x,v-y);
  const duration=activity==='walk'?length/1.16:Math.max(2.3,length/.94);
  residents.push({resident:true,row,x,y,dx:u-x,dy:v-y,startX:x,startY:y,phase,activity,side,duration});
 }
 for(const [a,b,x,u,y,phase,activity] of pairs){
  const mid=(x+u)/2;
  add(a,x,y,mid-.59,y,phase,activity,1);
  add(b,u,y,mid+.59,y,phase,activity,-1);
 }
 add(1,49.3,24.3,49.3,26.9,.19,'walk');
 add(2,80.5,28.9,80.5,31.6,.65,'walk');
 add(3,49.9,39,49.9,45.7,.23,'walk');
 for(let i=0;i<4;i++)residents.push({resident:true,child:true,row:4+i%2,phase:i%2*.49,south:i>=2});
 return {image:root.RemnantTextures.get('tebacia-life'),residents,clock:0,city:true};
}
function cityPose(a,clock){
 if(a.child){
  const angle=clock*(a.south?.71:.49)+a.phase;
  a.x=50+(a.south?.95:5.93)*Math.cos(angle);
  const sine=Math.sin(angle);
  a.y=a.south?41.6+3.42*sine:32.18+(sine<0?5.43:5.04)*sine;
  a.facing=sine>0?-1:1;
  a.frame=Math.floor((clock+a.phase)*(a.south?6:8))%4;
  return;
 }
 const pause=a.side?5:2,period=2*a.duration+pause+2;
 const t=(clock+a.phase*period)%period;
 const back=t>=a.duration+pause;
 const frac=back?Math.max(0,1-(t-a.duration-pause)/a.duration):Math.min(1,t/a.duration);
 a.x=a.startX+frac*a.dx;a.y=a.startY+frac*a.dy;
 a.facing=(a.dx<0?-1:1)*(back?-1:1);
 a.resting=frac===1||frac===0;
 a.beat=frac===1?t-a.duration:-1;
 a.frame=a.resting?0:Math.floor(frac*Math.hypot(a.dx,a.dy)*4/1.53)%4;
}
// Foot contact varies between strides, especially the two running rows.
// Coordinates are source texels, measured to the last opaque boot pixel.
const citySoles=[[123,122,123,122],[124,124,124,124],[124,124,124,123],
 [125,124,124,124],[123,119,120,117],[121,120,120,115]];
function drawCity(g,town,a,now,still){
 g.imageSmoothingQuality='medium';
 const height=a.child?1.06:1.56;
 const frame=still?0:a.frame;
 const size=height*128/(a.child?114:120);
 const beat=still?-1:a.beat;
 g.scale(a.facing,1);
 if(!still&&a.resting)root.RemnantActors.breathe(g,now,a.startX,a.startY);
 const speaking=beat>=0&&a.side===(beat<2.5?1:-1);
 if(speaking)g.transform(1,0,-.035*Math.sin(beat*6),1,0,0);
 g.drawImage(town.image,frame*128,a.row*128,128,128,-size/2,-size*citySoles[a.row][frame]/128+.016,size,size);
 if(!speaking)return;
 // Brief hand-to-hand coin or a quiet three-dot exchange, no DOM labels.
 const t=beat%2.5;
 g.globalAlpha*=Math.min(1,t*4,(2.5-t)*4);
 if(a.activity==='trade'){
  g.fillStyle='#965421';g.beginPath();
  g.arc(.42+t*.14,-1-.16*Math.sin(t*1.26),.098,0,Math.PI*2);g.fill();
  g.fillStyle='#ffdb64';g.beginPath();
  g.arc(.42+t*.14,-1.02-.16*Math.sin(t*1.26),.07,0,Math.PI*2);g.fill();
 }else{
  g.fillStyle='#172e29de';g.beginPath();g.ellipse(.16,-1.81,.32,.16,0,0,Math.PI*2);g.fill();
  g.fillStyle='#ffe7b3';
  for(let i=0;i<3;i++){g.beginPath();g.arc(.02+.14*i,-1.8-.036*Math.sin(t*6-i),.039,0,Math.PI*2);g.fill();}
 }
}
function prepare(zone){
 if(zone.id==='tebacia')return prepareCity();
 const paths=routes[zone.id];
 if(!paths)return null;
 const image=root.RemnantTextures.get('town-residents'),residents=[];
 for(const [role,x,y,u,v,phase] of paths){
  // Ruins can shift between visits. Never run navigation inside a frame.
  const clear=(ox,oy)=>root.RemnantWorld.walkable(zone,{x:x+ox,y:y+oy})&&
   root.RemnantWorld.lineClear(zone,{x:x+ox,y:y+oy},{x:u+ox,y:v+oy});
  if(!clear(0,0))continue;
  if(role===COT||role===GRANDMA){residents.push({resident:true,role,x,y,variant:phase});continue;}
  const dx=u-x,dy=v-y,length=Math.hypot(dx,dy),travel=length/(role===FARMER ? .52 : speeds[role]),half=travel+2.8+phase*3;
  const path={resident:true,role,startX:x,startY:y,dx,dy,length,travel,half,phase};
  // Both lanes share a clock and turn as a pair, with a slight offset in footfall.
  if(role===WATCH){
   if(!clear(.99,-.48))continue;
   residents.push({...path,role:SHIELD,startX:x+.99,startY:y-.48});
  }
  residents.push(path);
 }
 const village=zone.id==='arragona'?villageLife(zone,residents):null;
 return {image,village,residents,clock:0};
}
// Cosmetic residents only. Guards, medics and patients stay through the night.
// Stagger shifts and fade at their boundaries without restarting a walking route.
const shifts={
 [FARMER]:[[5.25,11.5],[14,17.75]], [GRANDMA]:[[6,10],[15,18]],
 [BOY]:[[7,11],[15,18.5]], [GIRL]:[[7,11],[15,18.5]],
 [PORTER]:[[5.5,12],[13,18]], [COURIER]:[[6,21]],
 [VENDOR]:[[6,19]], [HAWKER]:[[8,13],[15.5,20]]
};
function attendance(role,hour){
 const periods=shifts[role];
 if(!periods)return 1;
 for(const [start,end] of periods){
  if(hour>start&&hour<end)return Math.min(1,(hour-start)*12,(end-hour)*12);
 }
 return 0;
}
function collect(town,actors,camera,view,player,still,hour){
 if(!town.image?.naturalWidth)return;
 for(const a of town.residents){
  const present=town.city?attendance(a.child?BOY:a.activity==='trade'?VENDOR:COURIER,hour):attendance(a.role,hour);
  if(!present)continue;
  if(a.role>=FARMER&&!town.village?.naturalWidth)continue;
  const child=a.role>=BOY;
  if(town.city)cityPose(a,town.clock);
  else if(child)run(a,town.clock);
  else if(a.travel){
   const time=(town.clock+a.phase*2*a.half)%(2*a.half),back=time>=a.half;
   const leg=back?time-a.half:time,t=Math.min(1,leg/a.travel),fraction=back?1-t:t;
   a.x=a.startX+a.dx*fraction;a.y=a.startY+a.dy*fraction;
   a.facing=back?-1:1;
   a.resting=still||t>=1;
   a.frame=a.resting?0:Math.floor(t*a.length*4/(a.role===FARMER ? .68 : 1.26)+(a.role===SHIELD ? .6 : 0))%4;
  }
  if(a.x<camera.x-(child?2.6:1.25)||a.x>camera.x+view.w+1.25||a.y<camera.y-.2||a.y>camera.y+view.h+(child?4.8:1.85))continue;
  // Leave the player and their selection ring visible even at a crossing.
  a.opacity=present*Math.min(1,Math.max(0,(Math.hypot(player.x-a.x,(player.y-a.y)*.65)-.45)*1.55));
  if(a.opacity>0)actors.push(a);
 }
}
function draw(g,town,a,now,still){
 g.save();g.translate(a.x,a.y);g.globalAlpha*=a.opacity;
 const patient=a.role===COT;
 g.fillStyle='#110e0c62';g.beginPath();
 if(town.city){
  const stride=a.frame%2&&!still;
  g.fillStyle='#24190c66';
  g.ellipse(0,0,(a.child?.24:.36)+(stride?.12:0),a.child?.072:.098,0,0,Math.PI*2);
 }else if(patient)g.ellipse(0,-.22,1.14,.31,.15,0,Math.PI*2);
 else g.ellipse(0,0,.37,.12,0,0,Math.PI*2);
 g.fill();
 if(town.city)drawCity(g,town,a,now,still);
 else if(a.role>=FARMER)drawVillage(g,town,a);
 else if(patient){
  if(!still)g.scale(1,1+.012*Math.sin(now/680+a.x));
  g.drawImage(town.image,a.variant*256,904,256,120,-1.2,-1.08,2.4,1.125);
 }else{
  const row=a.role*128,sole=soles[a.role][a.frame],h=heights[a.role];
  const scale=h/(soles[a.role][0]-row);
  g.scale(a.facing,1);
  if(!still&&a.resting)root.RemnantActors.breathe(g,now,a.startX,a.startY);
  g.drawImage(town.image,a.frame*128,row,128,128,-64*scale,(row-sole)*scale,128*scale,128*scale);
 }
 g.restore();
}
root.RemnantTownLife={prepare,collect,draw,attendance};
})(globalThis);
