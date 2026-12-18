// Facing-right eye centres in the 160 px class cells. Keep pose data out of battle state.
(function(root){
'use strict';
const eyes={
 'fighter-female':{
  charge:[100,41,97,39,93,30,87,27,96,32,101,34],
  guard:[98,42,98,44,95,36,92,39,92,39,102,39],
  heal:[100,41,101,41,97,39,91,36,96,40,101,38],
  hit:[107,30,103,29,90,27,106,43,102,43,91,30],
  idle:[102,33,107,33,108,31,108,30,107,35,108,36],
  overhead:[100,54,104,57,103,64,101,69,103,82,101,56],
  slash:[100,52,103,55,106,53,101,47,109,56,102,53],
  stun:[99,28,102,34,97,40,102,37,82,30,90,39],
  sweep:[100,52,98,53,102,53,100,54,112,53,102,52],
  walk:[100,49,102,48,103,46,106,46,104,44,102,48],
 },
 'fighter-male':{
  charge:[107,49,102,46,96,32,90,24,100,33,105,36],
  guard:[105,47,103,37,100,36,99,40,100,37,103,36],
  heal:[100,35,101,41,101,33,100,30,100,39,105,35],
  hit:[100,33,86,30,72,31,96,50,95,54,87,34],
  idle:[103,36,106,36,104,33,105,35,106,39,105,39],
  overhead:[103,48,101,42,99,40,107,55,101,68,105,42],
  slash:[104,38,107,39,104,37,103,38,109,40,105,38],
  stun:[94,28,99,39,95,49,98,38,93,34,91,47],
  sweep:[102,38,101,40,105,43,115,37,120,36,105,37],
  walk:[106,40,105,34,105,36,106,34,107,38,106,39],
 },
 'paladin-female':{
  bash:[103,32,101,39,99,43,108,42,113,53,104,34],
  guard:[103,38,104,43,99,38,101,49,102,41,103,32],
  hammer:[103,30,104,40,104,40,111,49,111,55,105,36],
  hit:[95,31,94,32,75,36,83,35,91,34,93,31],
  idle:[103,29,103,29,104,28,104,31,104,30,104,31],
  invoke:[102,32,101,31,97,31,93,30,101,32,104,32],
  leap:[108,61,105,38,98,64,108,66,109,79,103,45],
  prayer:[103,31,106,41,104,36,95,30,97,30,103,32],
  stun:[100,36,101,43,77,33,86,32,97,34,99,37],
  walk:[103,32,104,33,105,33,105,33,106,34,104,34],
 },
 'paladin-male':{
  bash:[101,38,103,42,102,37,109,42,118,43,101,39],
  guard:[100,41,101,44,99,34,99,48,101,44,98,39],
  hammer:[98,38,105,35,95,44,96,60,107,64,102,42],
  hit:[100,34,100,35,120,70,90,38,94,39,92,33],
  idle:[100,35,99,30,98,29,97,32,98,35,99,35],
  invoke:[99,42,94,34,87,33,86,33,92,35,99,38],
  leap:[105,65,103,49,94,72,103,69,101,75,103,48],
  prayer:[99,35,101,48,96,42,87,29,91,36,98,35],
  stun:[100,37,98,45,73,35,90,36,101,35,97,45],
  walk:[103,35,102,34,103,34,102,36,103,41,101,38],
 },
 'ranger-female':{
  focus:[103,35,104,34,102,34,101,32,102,37,102,35],
  hit:[103,35,89,32,65,25,97,54,100,42,102,36],
  idle:[98,30,99,31,98,29,100,32,99,34,99,34],
  power:[91,32,89,34,76,35,75,35,76,37,89,32],
  rain:[92,29,76,34,67,35,69,35,71,38,88,33],
  retreat:[94,30,92,45,86,41,85,47,83,48,89,30],
  shoot:[92,28,93,28,82,33,79,35,82,32,91,29],
  smoke:[93,29,89,31,88,35,97,34,94,39,90,29],
  stun:[104,41,102,48,96,32,93,29,99,34,98,42],
  trap:[93,29,92,52,97,70,95,83,89,47,87,29],
  twin:[102,35,100,35,96,33,100,35,98,35,102,35],
  walk:[98,27,99,29,99,25,100,29,99,27,100,30],
 },
 'ranger-male':{
  focus:[104,34,102,36,94,37,87,31,86,37,81,35],
  hit:[103,38,93,36,68,30,86,55,91,44,83,35],
  idle:[106,33,100,33,95,32,89,34,84,35,79,35],
  power:[103,35,89,42,76,45,71,45,70,46,81,38],
  rain:[103,36,86,44,72,37,70,38,67,41,79,37],
  retreat:[103,35,96,53,87,49,78,48,80,44,80,39],
  shoot:[103,37,95,42,83,43,78,43,73,40,80,38],
  smoke:[103,36,87,35,82,34,88,33,81,38,80,38],
  stun:[106,40,98,49,75,31,88,34,93,38,88,42],
  trap:[103,36,102,65,95,80,91,86,83,50,79,35],
  twin:[105,40,95,43,87,44,83,41,80,44,86,42],
  walk:[103,39,99,36,97,37,90,36,85,37,79,37],
 },
 'rogue-female':{
  dash:[97,65,105,70,109,79,123,88,108,76,101,59],
  enchant:[97,49,93,45,93,46,99,45,99,51,100,48],
  fan:[101,36,102,38,97,45,100,44,102,45,103,36],
  flurry:[101,36,109,47,109,36,101,35,108,53,104,37],
  hit:[101,36,92,37,76,32,105,58,104,57,103,36],
  idle:[98,33,99,31,100,29,101,33,101,33,101,34],
  slash:[99,38,100,45,98,40,101,48,107,53,101,41],
  smoke:[90,44,98,43,100,40,103,49,105,63,100,40],
  stun:[102,40,105,49,89,31,91,34,79,37,103,46],
  throw:[94,43,94,45,106,41,93,41,94,41,99,45],
  thrust:[100,45,100,57,102,49,104,59,100,53,101,44],
  walk:[100,33,102,31,103,32,105,32,106,35,104,33],
 },
 'rogue-male':{
  dash:[100,36,103,48,124,65,133,78,109,47,111,35],
  enchant:[102,34,96,35,96,32,95,29,98,34,107,35],
  fan:[107,36,107,37,108,36,107,40,113,38,108,35],
  flurry:[107,35,116,41,118,40,119,39,121,42,111,36],
  hit:[107,35,104,33,68,30,104,50,105,45,109,37],
  idle:[106,33,112,34,116,31,116,31,115,35,112,34],
  slash:[102,31,106,36,104,34,100,42,109,41,108,36],
  smoke:[100,36,95,40,88,32,100,45,101,65,106,35],
  stun:[106,41,109,49,67,35,91,36,111,38,108,46],
  throw:[99,34,92,35,91,33,99,43,104,48,110,36],
  thrust:[100,35,105,43,108,40,108,59,108,47,109,36],
  walk:[109,35,113,35,111,33,111,35,109,36,107,39],
 },
 'warlock-female':{
  bolt:[92,36,93,36,92,36,91,37,89,38,92,36],
  convert:[92,34,93,34,93,36,93,34,95,34,92,34],
  curse:[92,35,93,36,93,36,92,36,92,37,92,36],
  drain:[92,35,93,36,90,36,92,36,92,36,92,36],
  harvest:[92,36,94,36,92,35,93,36,94,36,92,36],
  hit:[92,36,84,37,76,32,93,42,91,39,92,36],
  idle:[92,32,92,32,93,32,93,32,94,33,92,32],
  reap:[92,34,91,34,91,34,92,34,92,34,92,34],
  ritual:[92,35,92,35,89,35,91,35,88,35,90,35],
  stun:[96,40,85,39,90,34,100,36,97,47,93,38],
  walk:[92,32,95,31,96,31,96,32,97,33,93,33],
  ward:[92,35,92,35,91,35,91,36,93,35,92,35],
 },
 'warlock-male':{
  bolt:[100,35,100,37,99,38,94,39,97,38,99,38],
  convert:[98,42,104,42,101,44,101,44,105,42,106,42],
  curse:[101,36,100,39,99,38,100,39,101,41,99,37],
  drain:[100,34,101,35,99,36,102,37,103,40,99,36],
  harvest:[101,38,97,39,101,37,98,38,100,41,103,38],
  hit:[98,39,90,37,66,33,106,50,105,41,105,39],
  idle:[105,35,109,36,109,36,109,36,108,36,108,37],
  reap:[98,38,104,40,107,39,106,40,103,39,106,40],
  ritual:[100,38,98,38,98,38,97,38,97,38,102,40],
  stun:[96,43,89,38,98,40,103,39,97,49,103,41],
  walk:[105,39,108,38,107,42,104,41,103,38,104,37],
  ward:[100,36,101,37,99,37,99,37,104,39,103,41],
 },
 'wizard-female':{
  blink:[90,35,92,46,93,57,95,62,96,52,89,37],
  bolt:[98,40,96,40,94,40,92,38,94,41,97,40],
  fire:[97,38,96,39,95,40,89,42,92,44,96,39],
  frost:[98,38,98,43,100,52,98,46,96,49,98,39],
  gale:[90,35,92,37,94,37,96,39,97,40,97,40],
  hit:[90,35,85,35,71,42,59,41,86,39,88,36],
  idle:[104,35,105,35,105,35,104,35,105,36,104,35],
  ritual:[98,42,96,41,97,42,97,41,96,42,98,43],
  storm:[97,40,96,39,95,37,94,39,94,41,98,40],
  stun:[90,35,92,41,91,53,92,63,90,49,89,36],
  walk:[99,36,101,35,100,31,100,33,102,36,101,36],
  ward:[97,40,96,39,97,39,96,40,98,40,98,40],
 },
 'wizard-male':{
  blink:[101,43,103,50,105,61,105,61,103,51,101,46],
  bolt:[96,34,90,36,85,34,84,41,82,43,92,36],
  fire:[96,35,96,36,95,36,92,39,92,40,96,36],
  frost:[96,35,94,36,94,36,88,42,87,43,93,36],
  gale:[101,43,103,45,101,46,98,47,99,47,99,46],
  hit:[101,43,91,48,75,47,59,55,93,58,100,42],
  idle:[96,34,96,35,96,33,95,34,96,36,96,37],
  ritual:[95,36,86,36,72,38,74,41,82,39,94,36],
  storm:[95,38,88,36,78,37,69,43,84,46,94,37],
  stun:[101,44,100,49,98,64,101,74,99,60,100,43],
  walk:[99,37,100,36,98,34,100,34,102,34,103,35],
  ward:[96,35,95,35,89,35,87,36,91,37,95,35],
 },
};
const TAU=2*Math.PI;
function anchor(unit,f){
 const table=eyes[unit.classId.toLowerCase()+'-'+(unit.gender==='female'?'female':'male')];
 if(!table||unit.fxRear)return null;
 const track=sheet=>table[sheet.split('-front-')[1]]||table.idle;
 const clip=track(f.def.sheet),stride=f.strideStrip!=null,index=stride?0:f.m.frame*2;
 let x=clip[index],y=clip[index+1];
 // The articulated run reuses the first torso for 24 steps.
 if(stride){
  const bob=Math.cos((4*f.m.frame+f.strideStrip)*TAU/12);
  if(unit.classId==='Fighter')y+=root.RemnantClassMotion.forUnit(unit).model.run.shift-3*bob;
  else{x+=4-.045*y;y+=2.3*bob-1;}
 }
 if(f.nextImage&&f.blend.mix){
  const b=track(f.blend.sheet),k=f.blend.frame*2;
  x+=(b[k]-x)*f.blend.mix;y+=(b[k+1]-y)*f.blend.mix;
 }
 // Use the same triangle and barycentric weights as the body mesh.
 const mesh=f.joints;
 if(mesh){
  const col=Math.floor(x/40),row=Math.floor(y/40),i=2*(row*5+col),s=x/40-col,t=y/40-row;
  const at=k=>mesh[k]*(1-Math.max(s,t))+mesh[k+12]*Math.min(s,t)+mesh[k+(s>t?2:10)]*Math.abs(s-t);
  x=at(i);y=at(i+1);
 }
 return [(x-80)*f.scale,(y-f.baseline)*f.scale];
}
function clock(u,now,still){
 return still?1.4:now*.001+(Number(u.id?.split('-')[1])||0)*1.83;
}
function circle(g,x,y,r){
 g.beginPath();g.arc(x,y,r,0,TAU);g.fill();
}
function glow(g,x,y,r,core,edge){
 const light=g.createRadialGradient(x,y,0,x,y,r);
 light.addColorStop(0,core);light.addColorStop(.4,edge);light.addColorStop(1,'#a0001500');
 g.fillStyle=light;circle(g,x,y,r);
}
// Ground pass, in world metres. The caller applies the arena projection once.
function aura(g,u,now){
 if(u.hp<=0)return;
 const t=clock(u,now,root.RemnantActors.reduced()),pulse=Math.sin(t*2.7);
 g.save();g.translate(u.x,u.y);
 const disk=g.createRadialGradient(0,0,0,0,0,1.09);
 disk.addColorStop(0,'#0e061ee6');disk.addColorStop(.56,'#380323ce');
 disk.addColorStop(.71,'#b31336b3');disk.addColorStop(1,'#60051b00');
 g.fillStyle=disk;circle(g,0,0,1.09);
 g.rotate(t*.32);g.lineWidth=.029;g.strokeStyle='#ff5766';
 g.globalAlpha*=.78+.13*pulse;
 for(let i=0;i<6;i++){
  g.rotate(TAU/6);
  g.beginPath();g.arc(0,0,.79,.1,.95);g.stroke();
  g.fillStyle=i%2?'#ff6c5a':'#ffb385';
  g.beginPath();g.moveTo(.62,0);g.lineTo(.78,-.053);g.lineTo(.94,0);g.lineTo(.78,.053);g.fill();
 }
 g.rotate(-t*.86);g.strokeStyle='#ff8782';g.lineWidth=.017;
 for(let j=0;j<3;j++){g.beginPath();g.arc(0,0,.6+.035*pulse,j*TAU/3,j*TAU/3+1.47);g.stroke();}
 g.restore();
}
// Two reusable local canvases. Never tint the shared class atlas or the hover hit mask.
let buffers;
function ink(g,f){
 if(!buffers){
  const layer=()=>{const c=root.document.createElement('canvas');c.width=c.height=200;return c.getContext('2d');};
  const shade=layer(),edge=layer(),wash=shade.createLinearGradient(0,25,0,172);
  wash.addColorStop(0,'#0b071ceb');wash.addColorStop(.47,'#100c23c4');wash.addColorStop(1,'#26061bf0');
  buffers={shade,edge,wash};
 }
 const {shade,edge,wash}=buffers;
 shade.clearRect(0,0,200,200);shade.save();shade.translate(100,20+f.baseline);shade.scale(1/f.scale,1/f.scale);
 return {shade,finish(){
  shade.restore();shade.globalCompositeOperation='source-atop';shade.fillStyle=wash;shade.fillRect(0,0,200,200);shade.globalCompositeOperation='source-over';
  edge.clearRect(0,0,200,200);edge.drawImage(shade.canvas,0,0);
  edge.globalCompositeOperation='source-in';edge.fillStyle='#e02746';edge.fillRect(0,0,200,200);edge.globalCompositeOperation='source-over';
  g.save();g.scale(f.scale,f.scale);g.translate(-100,-20-f.baseline);
  g.globalAlpha*=.72;g.drawImage(edge.canvas,-1.55,-.45);g.globalAlpha*=.65;g.drawImage(edge.canvas,1.05,-.95);
  g.restore();g.drawImage(shade.canvas,-100*f.scale,-(20+f.baseline)*f.scale,200*f.scale,200*f.scale);
 }};
}
function plume(g,t,x,y,h,w,sway){
 g.save();g.translate(x,y);g.scale(w,h);
 const wave=Math.sin(t*4.5),curl=Math.cos(t*3.4);
 g.beginPath();g.moveTo(0,0);
 g.bezierCurveTo(-1.2,-.12,-.22,-.38,-.63,-.62);
 g.bezierCurveTo(-.11,-.53,-.38,-.35,-.08,-.32);
 g.bezierCurveTo(.05,-.63,-.42+.3*wave,-.7,sway+.32*curl,-1);
 g.bezierCurveTo(-.03+.28*wave,-.57,1.1,-.21,0,0);
 g.fill();g.restore();
}
function fire(g,t,height){
 g.save();g.scale(height,height);
 // A single hearth behind the trailing shoulder. Tongues curl into one another
 // and fade at their tips, while cinders drift up from the base of the aura.
 const x=-.28+.022*Math.sin(t*3),y=-.46+.025*Math.sin(t*4.6);
 glow(g,x,y-.07,.34,'#f92e2db8','#d309354a');
 const burn=g.createLinearGradient(0,y+.075,0,y-.34);
 burn.addColorStop(0,'#70022200');burn.addColorStop(.3,'#ff771abe');
 burn.addColorStop(.54,'#f91235d6');burn.addColorStop(1,'#7b002500');
 g.fillStyle=burn;
 for(let j=0;j<5;j++){
  const q=t+j*1.79,a=.5+.5*Math.sin(q*4);
  plume(g,q,x+(j-2)*.026,y+.06,.2+.15*a,.082,-.7+.34*Math.sin(q*3));
 }
 g.fillStyle='#ffad52c9';plume(g,t,x,y+.016,.15+.042*Math.cos(t*5),.058,-.59);
 g.fillStyle='#ffe7a4dc';plume(g,t+.5,x-.023,y-.009,.071,.032,.35);
 const heat=g.createLinearGradient(0,0,0,-.4);
 heat.addColorStop(0,'#b3083000');heat.addColorStop(.32,'#e0093a97');heat.addColorStop(1,'#bc003b00');
 g.fillStyle=heat;
 for(let j=0;j<6;j++){
  const q=t+j*1.57,side=j%2?-1:1;
  plume(g,q,side*(.1+.04*j),0,.25+.14*Math.sin(q*3.6),.099,side*.47);
 }
 for(let j=0;j<13;j++){
  const a=(t*.62+j*.618)%1;
  g.fillStyle=j%2?'#ff9954':'#ff2449';
  circle(g,Math.cos(j*4)*(.29+.064*Math.sin(6*a+j))-.083*a,-.05-.84*a,.011*Math.sin(a*Math.PI));
 }
 g.restore();
}
function gaze(g,f,unit,t,height){
 const eye=anchor(unit,f);if(!eye)return;
 g.save();g.translate(...eye);g.scale(height/80,height/80);
 const length=f.m.state==='walk'?46:30;
 for(let j=0;j<10;j++){
  const a=(t*1.18+j*.1)%1;
  const x=-a*length*1.16,y=Math.sin(a*6-t*4)*a*4-10*a*a;
  g.save();g.globalAlpha*=.52*Math.sin(a*Math.PI);
  g.fillStyle=j%2?'#190b23':'#3e1633';circle(g,x,y,1.4+4.7*a);g.restore();
 }
 for(let j=0;j<3;j++){
  const phase=t*4+j*1.4;
  g.beginPath();g.moveTo(0,0);
  for(let i=1;i<=12;i++){
   const p=i/12;
   g.lineTo(-length*p,Math.sin(phase-7*p)*p*4.3-p*p*7+j*p*2.2);
  }
  const smoke=g.createLinearGradient(0,0,-length,0);
  smoke.addColorStop(0,j===2?'#fff0af':'#ff162e');
  smoke.addColorStop(.34,j===2?'#ff162d':'#680025cf');
  smoke.addColorStop(1,'#26011900');
  g.strokeStyle=smoke;g.lineWidth=[5.8,3.5,1.13][j];g.stroke();
 }
 glow(g,0,0,7.1+.65*Math.sin(t*5),'#fff5ce','#ff092de6');
 g.fillStyle='#ff183a';g.beginPath();g.ellipse(-.5,0,4.1,1.65,.14,0,TAU);g.fill();
 g.fillStyle='#fff4bd';g.beginPath();g.ellipse(-1,0,1.9,.78,.22,0,TAU);g.fill();
 circle(g,1.7,-.25,.65);g.restore();
}
function draw(g,f,unit,now,height,paint){
 const t=clock(unit,now,f.m.still);
 if(unit.hp>0)fire(g,t,height);
 const layer=ink(g,f);paint(layer.shade);layer.finish();
 if(unit.hp>0)gaze(g,f,unit,t,height);
}
// The portrait atlas has a different crop and eye line from the combat cells.
const portraitEyes=[[72,24,89,24],[78,23,94,23],[79,35,96,36],[74,130,91,130],[72,130,89,130],[78,133,94,133],
 [73,247,91,247],[78,247,95,247],[80,260,97,260],[77,357,94,357],[78,357,95,357],[83,362,98,362]];
function portrait(index,w,h){
 const [x,y,a,b]=portraitEyes[index],s=w/150;
 const spark=(cx,cy)=>`<g transform="translate(${cx} ${cy})"><ellipse rx="10" ry="8" fill="#eb032a" opacity=".48"/><path d="M-7 -2L8 0Q2 7 -7 -2" fill="#ff2733"/><ellipse rx="3.7" ry="1.65" fill="#ffded1"/></g>`;
 return `<rect x="${index%3*w}" y="${Math.floor(index/3)*h}" width="${w}" height="${h}" fill="#0b041b" opacity=".73"/><g transform="translate(${index%3*w} 0) scale(${s})">${spark(x,y)}${spark(a,b)}</g>`;
}
root.RemnantMirrorFX={aura,draw,anchor,portrait};
})(globalThis);
