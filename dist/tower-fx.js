// Lôi Đài Tháp – guard poses and combat effects.
// The atlas faces left. All joints are in local 512px cell coordinates.
(function(root){
'use strict';
const tau=Math.PI*2,clamp=v=>Math.min(1,Math.max(0,v)),ease=v=>clamp(v)**2*(3-2*clamp(v));
const rigs=[
 // [foot pivot, baseline, hips, weapon shoulder, outside silhouette of weapon arm, opposing shoulder]
 [241,469,302,[205,157],[0,0,193,0,181,128,224,160,207,217,174,236,175,390,171,451,159,463,0,466]],
 [232,459,303,[251,176],[0,0,148,0,163,152,268,160,286,191,262,225,212,230,154,290,0,290]],
].map(([cx,base,hips,arm,left],i)=>{
 const col=i%3*512,row=i<3?0:512;
 const poly=a=>a.map((v,k)=>v+(k%2?0:col));
 const cuts=[poly(left)];
 const body=poly([0,0,512,0,512,hips+32,0,hips+32]);
 const legs=[poly([0,hips,cx+5,hips,cx,512,0,512]),poly([cx-5,hips,512,hips,512,512,cx,512])];
 return {cuts,cx,base,hips,arm,left:poly(left),body,legs,col,row};
});
function pose(f,u,now){
 const i=f.def.index,rig=rigs[i],m=f.m;
 if(!rig)return;
 m.facing*=-1;
 if(m.still||m.state==='down'||m.state==='frozen')return;
 const {cx,base,hips,arm,left,body,legs,col,row}=rig;
 const cast=u.fxCast,t=cast?now-cast.start:-1,k=cast?.skillId?.split('-').pop();
 const live=cast&&t>=0&&t<cast.duration,phase=live?(t-cast.release)/cast.flight:0;
 const settle=live?1-ease((t-cast.release-cast.flight)/Math.max(1,cast.duration-cast.release-cast.flight)):0;
 const raise=live?ease(t/cast.release)*settle:0,swing=raise*ease(phase*1.7),wind=raise-swing;
 const walk=m.state==='walk',step=walk?m.step:0,breath=Math.sin(now*.0032+i*1.5);
 const shift=wind*18-swing*36+step*5,bob=breath*3-6*Math.abs(step)-wind*8+swing*11;
 const tilt=-wind*.085+swing*.14+breath*.009+step*.024;
 const reach=k==='pierce'?.63:k==='bolt'?.23:i?.16:.48;
 const spin=step*.07+breath*.017-wind*.19+swing*reach;
 f.pivot=col+cx;f.baseline=base;f.parts=[];m.lift=0;m.scaleX=m.scaleY=1;
 if(!['hit','dodge'].includes(m.state))m.lean=m.offset=0;
 function part(poly,x,y,angle,dx,dy,stretch=1){
  const c=Math.cos(angle),s=Math.sin(angle);x+=col;
  f.parts.push({poly,row,cuts:poly===body||legs.includes(poly)?rig.cuts:null,pose:[c,s,x+dx-c*x+s*stretch*y,y+dy-s*x-c*stretch*y,stretch]});
 }
 for(let j=0;j<2;j++){
  const gait=j?-step:step,lift=walk?Math.max(0,Math.cos((u.fxStride||0)*tau)*(j?-1:1)):0;
  part(legs[j],cx,hips,gait*.22,0,-lift*10,1-lift*.07);
 }
 const stretch=1-bob/(hips-45);
 function limb(poly,[x,y],a){
  const dx=x-cx,dy=(y-hips)*stretch;
  part(poly,x,y,a+tilt,Math.cos(tilt)*dx-Math.sin(tilt)*dy-dx+shift*.32,
   Math.sin(tilt)*dx+Math.cos(tilt)*dy+hips-y);
 }
 part(body,cx,hips,tilt,shift*.32,0,stretch);
 limb(left,arm,spin);
}
const basics={towerKeeper:'hammer',goldHorn:'blade',silverHorn:'star',towerLance:'spear',towerRetainer:'spear',towerBow:'bow',towerArbalist:'bow'};
function key(u,s){
 const id=u.foeType||u.archetype||u.species;
 if(!basics[id])return;
 return s.id==='attack'?basics[id]:s.id?.startsWith('npc-'+id+'-')?s.id.split('-').pop():undefined;
}
const shades={gold:'#ffb42f',blue:'#42caff',moon:'#9f96ff',plum:'#cc59ff',red:'#ff5139'};
function tint(k){
 return shades[['hammer','smash','aegis','bulwark','bolt','bow'].includes(k)?'blue':k==='gourd'?'plum':k==='sword'?'red':['crescent','moon','star'].includes(k)?'moon':'gold'];
}
const glyph={
 hammer:'M7 5L12 2L22 12L17 17Z M12 11L3 21',smash:'M15 1L4 14H11L9 23L20 9H13Z',
 aegis:'M12 2L21 6Q21 17 12 22Q3 17 3 6Z M12 5V18',command:'M5 22V3Q10 0 14 4L22 3L19 9L21 14Q15 16 12 12L5 12',
 bulwark:'M3 20H21L18 9H6Z M6 9L3 4L9 6L12 2L15 6L21 4L18 9 M11 20V14H13V20',
 blade:'M5 18L14 4L22 2L19 10L7 20 M3 13L11 21 M7 17L2 22',
 sword:'M5 18L16 4L22 2L20 8L7 20 M3 13L11 21 M7 17L2 22 M4 3V9 M1 6H7 M17 14V22 M13 18H21',
 gourd:'M9 2H15L14 5Q20 8 15 12C25 24 -1 24 9 12Q4 8 10 5Z M8 11L19 13',
 ray:'M2 19L22 2L7 21Z M2 14L14 4 M10 22L22 10',
 rope:'M9 4C-6 18 21 24 21 11C21 -1 5 4 6 12C7 20 19 15 16 10Q13 7 12 12L20 22',
 crescent:'M19 3A10 10 0 1 0 21 18Q5 19 19 3Z',
 moon:'M10 3H14V10H21V14H14V21H10V14H3V10H10Z',
 star:'M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9Z',
 spear:'M3 21L15 9L12 8L22 2L17 12L15 9',pierce:'M2 22L16 8 M10 9L22 2L16 14Z M2 15L8 9',
 bow:'M4 4Q20 4 20 20L4 4 M6 18L20 4',bolt:'M2 22L21 3H14 M21 3V10 M5 13L11 19 M2 16L8 22'
};
function icon(k){
 const c=tint(k);
 return `<svg class="skill-art" width="100%" height="100%" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" fill="#101328"/><circle cx="16" cy="16" r="14" fill="${c}" fill-opacity=".16" stroke="${c}" stroke-opacity=".55"/><path transform="translate(4 4)" d="${glyph[k]}" stroke="${c}" fill="${c}" fill-opacity=".22" stroke-width="2.8" stroke-linejoin="round"/><path transform="translate(4 4)" d="${glyph[k]}" stroke="#fff7d3" stroke-width="1" fill="none" stroke-linecap="round"/></svg>`;
}
function describe(s,u){
 const k=key(u,s);if(!k)return;
 return {towerMove:k,skillId:s.id,style:'lightning',monsterAction:k,color:tint(k),area:true,ground:true,
  self:s.kind==='self',passive:s.activation==='passive',radius:s.radius||0,range:s.range||0,shape:s.shape,width:s.width};
}
function duration(d,stage){
 if(d.towerMove==='revive')return 1480;
 if(d.towerMove==='freed')return 580;
 const k=d.towerMove,quick=['hammer','blade','star','spear','bow'].includes(k);
 if(stage==='recover')return quick?190:250;
 if(stage==='cast')return quick?245:['smash','gourd','command'].includes(k)?460:360;
 if(stage==='travel')return k==='gourd'?610:quick?260:k==='smash'?300:425;
 return quick?380:690;
}
// World-space drawing stays in the floor pass. Keep radii in metres and
// compensate vertical travel for the arena's foreshortening.
function ring(g,x,y,r,c,w=.025,a=0,end=tau){
 g.beginPath();g.arc(x,y,r,a,end);g.lineWidth=w;g.strokeStyle=c;g.stroke();
}
function spark(g,x,y,r,c='#fff9de'){
 g.fillStyle=c;g.beginPath();
 for(let j=0;j<8;j++){const a=j*tau/8,s=j%2?r*.22:r;g.lineTo(x+Math.cos(a)*s,y+Math.sin(a)*s*1.45);}
 g.fill();
}
function indicator(g,t,now){
 for(const u of t.enemies){
  if(u.hp<=0)continue;
  const n=u.foeType==='towerKeeper'?root.RemnantTower.guards(u,t.enemies).length:0;
  const command=u.buffs?.npcStats?.name==='Hiệu Lệnh Thủ Tháp',vamp=u.vampUntil>u.turnCount;
  if(!n&&!command&&!vamp)continue;
  g.save();g.translate(u.x,u.y);g.lineCap='round';
  const r=.76+.02*Math.sin(now*.006);
  if(n)for(let i=0;i<n;i++){
   const a=i*tau/n+now*.00055;
   ring(g,0,0,r,'#448eff88',.095,a+.16,a+tau/n-.16);
   ring(g,0,0,r,'#b5faff',.026,a+.16,a+tau/n-.16);
   spark(g,r*Math.cos(a),r*Math.sin(a),.08);
  }
  if(command||vamp){
   const c=vamp?'#ff3741':'#ffce45';
   for(let j=0;j<3;j++){
    const a=now*.002+j*tau/3;
    ring(g,0,0,.55,c,.049,a,a+1.5);
    spark(g,.55*Math.cos(a),.55*Math.sin(a),.09,c);
   }
  }
  g.restore();
 }
}
// Revival starts only after the surviving twin has brought the other one back.
// Retain the origin of the pulse, but let the seal follow a moving recipient.
function returnEffect(target,revived){
 const gold=target.foeType==='goldHorn';
 return {towerMove:revived?'revive':'freed',area:true,ground:true,recipient:target,
  gold,color:revived?(gold?'#ffa52b':'#88cdff'):'#d88aff',radius:revived?1.32:.86};
}
function drawReturn(g,e,p,S,still){
 if(e.recipient?.hp<=0)return;
 const target=e.recipient||e.b,c=e.color,free=e.towerMove==='freed';
 const x=e.a.x-target.x,y=e.a.y-target.y;
 const opening=ease(p/.34),fade=1-ease((p-.56)/.44);
 g.save();g.scale(S,S);g.translate(target.x,target.y);g.lineCap='round';
 g.globalAlpha*=fade;g.globalCompositeOperation='lighter';
 if(still){ring(g,0,0,e.radius,c,.06);g.restore();return;}
 if(free){
  for(let j=0;j<6;j++){
   const angle=j*tau/6+p*.48,r=.44+.72*ease(p);
   ring(g,0,0,r,c,.042,angle,angle+.71*(1-p));
   spark(g,r*Math.cos(angle),r*Math.sin(angle)-p*.92,.09*(1-p));
  }
  g.restore();return;
 }
 // A short tether runs from the living brother to the resurrection circle.
 if(p<.45){
  const t=ease(p/.36),from=ease((p-.16)/.29);
  g.beginPath();
  for(let j=0;j<=24;j++){
   const v=from+(t-from)*j/24;
   g.lineTo(x*(1-v),y*(1-v)-.24-.48*(1-v)-Math.sin(v*Math.PI)*.79);
  }
  for(const [w,color] of [[.13,c+'44'],[.047,c],[.019,'#fffbe7']]){
   g.lineWidth=w;g.strokeStyle=color;g.stroke();
  }
  spark(g,x*(1-t),y*(1-t)-.24-.48*(1-t)-Math.sin(t*Math.PI)*.79,.13);
 }
 const rise=ease((p-.13)/.32),r=.52+.68*opening;
 const halo=g.createRadialGradient(0,0,0,0,0,1.82*r);
 halo.addColorStop(0,c+'ac');halo.addColorStop(.6,c+'4d');halo.addColorStop(1,c+'00');
 g.fillStyle=halo;g.fillRect(-2*r,-2*r,4*r,4*r);
 ring(g,0,0,r,c,.038);ring(g,0,0,.91*r,'#fffbea',.016);
 for(let i=0;i<8;i++){
  const a=i*tau/8+p*(e.gold?1:-1);
  ring(g,0,0,r*.74,c,.034,a,a+.56);
  spark(g,r*Math.cos(a),r*Math.sin(a),.077);
 }
 if(rise>0){
  const height=(e.bodyHeight||97.6)/S/.8;
  const h=height*1.44*rise;
  const column=g.createLinearGradient(0,0,0,-h);
  column.addColorStop(0,c+'a8');column.addColorStop(.52,c+'41');column.addColorStop(1,c+'00');
  g.fillStyle=column;g.fillRect(-.65,-h,1.3,h);
  // Gold fans out like seven sword blades. Silver coils into two crescents.
  if(e.gold){
   for(let i=-3;i<=3;i++){
    const x=i*.45*rise,y=-h*(1-.13*Math.abs(i));
    g.beginPath();g.moveTo(x*.37,0);g.lineTo(x-.084,y+.4);g.lineTo(x,y);g.lineTo(x+.084,y+.4);g.closePath();
    g.fillStyle='#ffb5396b';g.fill();g.lineWidth=.018;g.strokeStyle='#ffdd8c';g.stroke();
   }
  }else{
   for(const side of [-1,1]){
    g.beginPath();g.moveTo(0,0);
    g.bezierCurveTo(side*1.7,-h*.19,side*1.6,-h*.69,side*.22,-h*.96);
    g.bezierCurveTo(side*1.24,-h*.61,side*1.28,-h*.27,0,0);
    g.fillStyle='#b8eaff8a';g.fill();g.strokeStyle='#dbfdff';g.lineWidth=.026;g.stroke();
   }
  }
  for(let i=0;i<17;i++){
   const v=(p*1.28+i*.618)%1,a=2.4*i+p*3;
   spark(g,Math.cos(a)*(1.12-v*.29),.29*Math.sin(a)-v*h,.071*Math.sin(v*Math.PI));
  }
 }
 g.restore();
}
function render(g,e,p,S,still){
 if(e.towerMove==='revive'||e.towerMove==='freed')return drawReturn(g,e,p,S,still);
 const height=(e.bodyHeight||80*1.22)/S;
 const k=e.towerMove,c=e.color,cast=e.phase==='cast',travel=e.phase==='travel',impact=e.phase==='impact';
 const x=e.a.x,y=e.a.y,dx=e.b.x-x,dy=e.b.y-y,d=Math.hypot(dx,dy),a=Math.atan2(dy,dx),q=1-(1-p)**2;
 g.save();g.scale(S,S);g.translate(x,y);g.lineCap='round';g.lineJoin='round';
 g.globalAlpha*=Math.min(1,p*10,(1-p)*5);g.globalCompositeOperation='lighter';
 function light(x,y,r,color=c){
  const grad=g.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,color+'ab');grad.addColorStop(.46,color+'45');grad.addColorStop(1,color+'00');
  g.fillStyle=grad;g.fillRect(x-r,y-r,r*2,r*2);
 }
 function trail(fn,w=.038,col=c){
  g.beginPath();for(let j=0;j<=26;j++)g.lineTo(...fn(j/26));
  for(const [m,color] of [[4,col+'37'],[1.8,col+'92'],[.65,'#fff7dc']]){g.lineWidth=w*m;g.strokeStyle=color;g.stroke();}
 }
 function seal(r,spin){
  ring(g,0,0,r,c,.032);ring(g,0,0,r*.91,c+'9a',.017);
  for(let j=0;j<8;j++){
   const t=j*tau/8+spin;
   ring(g,0,0,r*.79,c,.032,t,t+.42);spark(g,r*Math.cos(t),r*Math.sin(t),.067);
  }
 }
 if(still){ring(g,cast?0:dx,cast?0:dy,e.radius||.64,c,.06);g.restore();return;}
 if(cast){
  seal(.43+q*.28,p*.9);light(0,-.72,.7*p);
  const tx=(dx===0?-1:Math.sign(dx))*.52;
  for(let i=0;i<8;i++){
   const t=tau*i/8+p*2,r=.95*(1-q);
   spark(g,tx+Math.cos(t)*r,-.85+Math.sin(t)*r,.036+.039*p,c);
  }
  light(tx,-.85,.46*q);spark(g,tx,-.85,.17*q);
 }else if(k==='bulwark'){
  for(let j=0;j<12;j++){
   const t=j*tau/12,r=.68+q*(j%2?.33:.63);
   spark(g,r*Math.cos(t),r*Math.sin(t)-Math.sin(p*Math.PI)*.56,.13*(1-p),c);
   ring(g,0,0,r,c,.055*(1-p),t,t+.24);
  }
 }else if(k==='gourd'){
  const side=dx>0?1:-1;
  if(travel){
   const [offset,ty]=root.RemnantTowerMotion.nozzle(p,height),tx=side*offset;
   light(tx,ty,.87);
   for(let j=0;j<3;j++)trail(t=>{
    const v=t,r=.63*(1-v)*Math.sin(v*Math.PI);
    return [dx+(tx-dx)*v,dy-.44+(ty-dy+.44)*v+Math.sin(13*v+j*2.1+p*8)*r];
   },.025);
   spark(g,tx,ty,.12+.06*Math.sin(tau*p*3));
  }else if(e.captured){g.translate(dx,dy);seal(.84*(1-p),p*4);light(0,-p,1-q);}
  else{light(dx,dy-.55,.6*(1-p));ring(g,dx,dy,.24+.48*q,c,.06*(1-p));}
 }else if(k==='smash'||k==='aegis'||k==='crescent'||k==='moon'||k==='command'){
  if(travel&&d>.05){
   trail(t=>[dx*t*p,dy*p*t-.85-Math.sin(t*p*Math.PI)*.75],.045);
   light(dx*p,dy*p-.85-Math.sin(p*Math.PI)*.75,.44);
  }else{
   g.translate(dx,dy);
   const r=e.radius||.92;
   if(travel){
    if(k==='smash')trail(t=>[Math.sin(26*t)*.12*t,-3.6*(1-p*t)],.063);
    seal(r*(.35+.65*p),p*1.3);light(0,0,1.1);
   }else{
    seal(r*(.73+.27*q),p*.75);light(0,0,r*.89);
    if(k==='aegis'){
     for(let i=0;i<8;i++){
      const t=i*tau/8+p*.8;
      trail(s=>[r*Math.cos(t+s*.61),r*Math.sin(t+s*.61)-Math.sin(s*Math.PI)*1.3*q],.024);
     }
    }else if(k==='smash'){
     for(let j=0;j<9;j++){
      const t=j*tau/9;
      trail(s=>{const v=(q*.6+s*.4)*r,w=Math.sin(s*29+j)*.11;return [Math.cos(t)*v+Math.sin(t)*w,Math.sin(t)*v-Math.cos(t)*w];},.033);
     }
    }else if(k==='crescent'){
     for(let j=0;j<3;j++)trail(s=>{const t=s*1.9+p*3+j*tau/3,v=r*(.4+s*.53);return [v*Math.cos(t),v*Math.sin(t)-.28];},.069);
    }else{
     for(let j=0;j<7;j++){
      const t=j*tau/7+p,h=(p*1.9+j*.3)%2;
      spark(g,.68*Math.cos(t),.6*Math.sin(t)-h,.093);light(.68*Math.cos(t),.6*Math.sin(t)-h,.21);
     }
     if(k==='command')for(let j=0;j<2;j++)trail(s=>[s*.69-.345,-1.65-p*.42+j*.24+Math.abs(s-.5)*.49],.044);
    }
   }
  }
 }else if(k==='rope'){
  if(travel){
   const [offset,hy]=root.RemnantTowerMotion.ropeHand(p,height),hx=(dx>0?1:-1)*offset;
   const t=ease((p-.12)/.88),X=hx+(dx-hx)*t,Y=hy+(dy-.67-hy)*t-.43*Math.sin(t*Math.PI);
   for(const side of [-1,1])trail(s=>[hx+(X-hx)*s,hy+(Y-hy)*s+side*Math.sin(s*17-p*5)*Math.sin(s*Math.PI)*.16*t],.029);
   ring(g,X,Y,.34*q,c,.067);
  }else if(e.bound!==false)trail(t=>[dx+Math.cos(20*t+p*4)*.47,dy-.05-t*1.12+Math.sin(20*t+p*4)*.22],.041);
  else{light(dx,dy-.68,.52*(1-p));ring(g,dx,dy-.68,q*.62,c,.04);}
 }else if(k==='ray'){
  g.rotate(a);
  if(travel)for(const i of [-1,0,1])trail(s=>[s*p*e.range,i*.24*Math.sin(s*3)-.25],.052);
  else for(let j=0;j<13;j++){const v=e.range*(j+.5)/13;spark(g,v,Math.sin(4*j)*.33-q*.42,.09*(1-p));light(v,0,.39*(1-p));}
 }else if(travel){
  if(['star','bolt','bow','pierce','spear'].includes(k)){
   trail(s=>{const v=p*(.35+.65*s);return [v*dx,v*dy-.79+.24*v];},.044);spark(g,p*dx,p*dy-.55,.17);
   light(p*dx,p*dy-.55,.38);
  }else{
   g.translate(0,-.45);g.rotate(a);
   for(let j=0;j<(k==='sword'?3:1);j++)trail(s=>{const t=-1.5+q*2.25+s*1.19-.18*j,r=d*(.52+.42*s)+.16;return [Math.cos(t)*r,Math.sin(t)*r*.68];},.06);
  }
 }else{
  g.translate(dx,dy-.58);light(0,0,.85*(1-p));
  for(let i=0;i<11;i++){
   const t=i*tau/11+p*.25,r=q*(i%2?.65:1.08);
   trail(s=>[Math.cos(t)*r*(.65+.35*s),Math.sin(t)*r*(.65+.35*s)],.026*(1-p));
  }
  if(k==='sword'&&e.draining)for(let j=0;j<7;j++)spark(g,-dx*p,-dy*p+Math.sin(p*4+j)*.38,.079,c);
 }
 g.restore();
}
const score={
 bulwark:[,,'Shatter'],hammer:['Haft','Rush','Anvil'],smash:['Charge','Bolt','Thunder'],aegis:['Charge','Shell','Seal'],
 command:['Haft','Horn','Bell'],blade:['Haft','Rush','Edge'],sword:['Stars','Rush','Drain'],
 gourd:['Hollow','Vortex','Cork'],ray:['Stars','Blade','Edge'],star:['Moon','Wisp','Glass'],
 moon:['Moon','Wisp','Hymn'],rope:['Cord','Whip','Knot'],crescent:['Moon','Blade','Frost'],
 spear:['Haft','Rush','Edge'],pierce:['Cord','Blade','Anvil'],bow:['Cord','Whip','Knot'],bolt:['Cord','Wisp','Edge']
};
function sound(u,s,stage,result){
 const k=key(u,s),i=['cast','travel','impact'].indexOf(stage),name=score[k]?.[i];
 if(stage==='impact'&&result){
  const captured=k==='gourd'&&result.results?.some(r=>r.target.trappedUntil);
  const bound=k==='rope'&&result.results?.some(r=>r.target.hp>0&&r.target.statuses?.root);
  if((k==='gourd'&&!captured)||(k==='rope'&&!bound)||(k==='sword'&&!(u.vampUntil>u.turnCount)))return ['towerEdge',.36,1];
 }
 if(name)return ['tower'+name,[.25,.36,.45][i],['hammer','smash','aegis'].includes(k)?.85:k==='sword'?1.13:1];
}
root.RemnantTowerFX={key,icon,pose,describe,duration,render,indicator,sound,returnEffect};
})(globalThis);
