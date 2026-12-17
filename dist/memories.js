(function(root){
'use strict';
const dialog=document.querySelector('#memory-film'),pick=s=>dialog.querySelector(s);
const canvas=pick('canvas'),g=canvas.getContext('2d',{alpha:false}),W=canvas.width,H=canvas.height;
const caption=pick('.film-caption'),pause=pick('[data-pause]'),cc=pick('[data-cc]');
const next=pick('.film-next'),line=pick('.film-line i');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const seconds=30;
// Start, sheet, row, zoom and optical centre at each end of the shot.
const shots=[
 [0,0,0,1.03,1.24,.5,.49,.58,.55],
 [5.55,0,1,1.27,1.04,.55,.53,.51,.48],
 [10.41,1,0,1.08,1.35,.51,.5,.63,.57],
 [13.42,2,0,1.02,1.16,.5,.5,.415,.41],
 [16.85,2,1,1.32,1.035,.48,.53,.5,.5],
 [20.74,1,1,1.38,1.01,.37,.53,.5,.5]
];
const words=[
 [.55,5.13,'Solgaard','Thành vẫn đứng vững. Đêm ấy, cổng thành chỉ mở để đón thương binh.'],
 [5.86,10.07,'Tướng quân Cedric','Ba mảnh mật báo… Quân địch đã tiến sát Solgaard đến thế rồi sao?'],
 [13.61,16.65,'Thợ rèn Arch','Vũ khí của ngươi đây. Còn thứ này…'],
 [16.99,20.52,'Thợ rèn Arch','Cầm lấy. Từ nay, ngươi không phải chiến đấu một mình.'],
 [21.33,25.56,'Lính giữ kho','Thưa bác Arch… Cả kho chỉ còn một thanh kiếm.']
];
const starts=[0,4.2,8.38,12.62,16.85,21.02],titleAt=25.9;
const films=new Map();
for(const [key,chapter] of Object.entries(root.RemnantMemoryScenes)){
 const chain=root.RemnantQuests.CHAINS[key],nextChain=root.RemnantQuests.CHAINS[chapter.next];
 const title=nextChain.name.replace(/(^|\s)\p{Ll}/gu,c=>c.toUpperCase());
 const cues=chapter.scenes?.map(([speaker,text],i)=>[
  starts[i]+(i===0 ? .4 : .18),(starts[i+1]||titleAt)-.16,speaker,text
 ])||words;
 films.set(chain.ids.at(-1),{...chapter,title,cues,name:chain.name,template:document.getElementById(chapter.library)});
}
function registerStory(key,story,library,credits={}){
 const cues=story.scenes.map(([speaker,text],i)=>[starts[i]+.29,(starts[i+1]||titleAt)-.15,speaker,text]);
 films.set(key,{...story,...credits,cues,template:document.getElementById(library)});
}
for(const [id,story] of Object.entries(root.RemnantBossIntro.stories)){
 registerStory('boss-'+id,story,'memory-'+id);
}
for(const [id,story] of Object.entries(root.RemnantCompanionStories)){
 const actor=root.RemnantCompanions.CATALOG[id];
 registerStory('ally-'+id,story,'memory-ally-'+id,{title:actor.name,eyebrow:actor.role});
}
let images,stems,ready,run,prepared;
const has=id=>films.has(id);
function setCover(button,id){
 const film=films.get(id),art=film.template.content.querySelectorAll('img');
 // Use the first frame of the chapter, or Arch for the prologue.
 const cover=new URL((art[2]||art[0]).getAttribute('src'),document.baseURI);
 button.style.setProperty('--memory-cover','url("'+cover.href+'")');
 if(film.scenes){
  button.style.setProperty('--memory-size','207% 312%');
  button.style.setProperty('--memory-position','1.5% 1%');
 }
}
function prepare(id,decode=image=>image.decode()){
 if(run||!has(id))return;
 if(prepared===id&&ready)return ready;
 // Keep one chapter warm, releasing the last pair of media decoders on a switch.
 for(const audio of stems||[]){
  audio.pause();audio.removeAttribute('src');audio.load();
 }
 prepared=id;
 const assets=document.importNode(films.get(id).template.content,true);
 images=[...assets.querySelectorAll('img')];stems=[...assets.querySelectorAll('audio')];
 for(const audio of stems)audio.load();
 // A failed party download must not poison the next attempt for this boss.
 const pending=Promise.all(images.map(decode)).then(()=>true,()=>{
  if(ready===pending)ready=null;
  return false;
 });
 ready=pending;
 return ready;
}
function clamp(x){return Math.max(0,Math.min(1,x));}
function ramp(x){x=clamp(x);return x*x*(3-2*x);}
function glow(x,y,r,color){
 const gradient=g.createRadialGradient(x,y,0,x,y,r);
 gradient.addColorStop(0,color);gradient.addColorStop(1,'rgba(0,0,0,0)');
 g.fillStyle=gradient;g.fillRect(x-r,y-r,r*2,r*2);
}
const rand=i=>Math.abs(Math.sin(i*492.887+5.64)*13819)%1;
const sparks=[10.41,11.48,12.57];
function impact(t){
 for(const start of sparks){
  const age=t-start;
  if(age<0||age>1.2)continue;
  const flash=Math.exp(-age*13);
  glow(983,507,690,'rgba(255,159,44,'+flash*.84+')');
  g.lineCap='round';
  for(let i=0;i<86;i++){
   const angle=rand(i)*3.02,speed=230+rand(i+91)*1000;
   const vx=speed*Math.cos(angle),vy=-speed*Math.sin(angle)+815*age;
   const x=972+vx*age,y=501+vy*age-407*age*age;
   const opacity=clamp(1-age/(.24+.95*rand(i+121)));
   g.strokeStyle='rgba(255,201,96,'+opacity+')';g.lineWidth=.7+rand(i+90)*3;
   g.beginPath();g.moveTo(x,y);g.lineTo(x-vx*.021,y-vy*.021);g.stroke();
  }
 }
}
function light(i,t){
 const fire=i===2||i===3,embers=fire||i===0;
 const flicker=.72+.11*Math.sin(t*11)+.08*Math.cos(t*27)+.08*Math.cos(t*33);
 g.globalCompositeOperation='lighter';
 if(i===0||i===1)glow(82,381,365,'rgba(237,102,26,'+flicker*.27+')');
 if(fire)glow(1220,350,530,'rgba(250,98,15,'+flicker*.29+')');
 if(i===2)impact(t);
 if(i===4){
  const shine=Math.exp(-Math.pow((t-17.38)*3,2));
  glow(755,205,183,'rgba(255,132,23,'+shine*.72+')');
  g.save();g.translate(755,205);g.scale(1,.027);
  glow(0,0,650,'rgba(255,225,146,'+shine*.79+')');g.restore();
 }
 if(i===5)glow(195,280,420,'rgba(97,164,215,.09)');
 for(let k=0;k<(embers?86:36);k++){
  const speed=rand(100+k),x=(rand(k)*W+Math.cos(t*1.7+k)*19+t*11)%W;
  const y=H-((t*(embers?34+102*speed:12+11*speed)+rand(k+220)*H)%H);
  const a=(.5+.43*Math.cos(t*3+k))*Math.sin(y*Math.PI/H);
  if(embers&&k%11===0)glow(x,y,5+speed*12,'rgba(247,101,16,'+a*.47+')');
  g.fillStyle='rgba(255,'+(embers?'159,52,':'219,161,')+a*.68+')';
  g.beginPath();g.arc(x,y,.4+speed*(embers?2:1.3),0,Math.PI*2);g.fill();
 }
 g.globalCompositeOperation='source-over';
}
// Scene effects are tied to the same clock as the camera and both sound tracks.
function atmosphere(kind,t,age){
 const sparks=kind==='fire'||kind==='forge',wet=kind==='water'||kind==='spray'||kind==='rain';
 const purple=kind==='veil'||kind==='crystal',wind=kind==='sand'||kind==='petals';
 g.save();
 g.globalCompositeOperation='lighter';
 if(sparks)glow(190,440,580,'rgba(255,112,32,'+(.12+.03*Math.sin(t*12)+.02*Math.cos(t*24))+')');
 if(purple)glow(695,360,400,'rgba(165,39,241,'+(.12+.08*Math.cos(t*5))+')');
 if(kind==='steam'||kind==='mist'||kind==='sand'){
  const color=kind==='sand'?'233,156,88':kind==='steam'?'193,207,199':'141,183,217';
  for(let k=0;k<7;k++){
   const u=(rand(k)+age*.11)%1;
   glow((k*371+t*54)%(W+420)-210,kind==='steam'?690-510*u:540+75*Math.sin(k+age),270,
    'rgba('+color+','+(.092*Math.sin(u*Math.PI))+')');
  }
 }
 if(kind==='signal'||kind==='beacon'){
  const a=age-(kind==='signal' ? .48 : .79);
  let light=0;
  for(const start of [0,.4,.8,1.4]){
   const d=a-start;
   if(d>=0)light+=Math.exp(-Math.max(0,d-(start===1.4 ? .86 : .1))*14);
  }
  if(light>0)glow(kind==='signal'?688:936,347,280,'rgba(255,161,40,'+light*.42+')');
 }
 if(kind==='arc'){
  for(const at of [.05,.68,.8,.93,2.35,3.56]){
   if(age>=at&&age-at<.42)glow(740,410,725,'rgba(94,171,255,'+.52*Math.exp(-(age-at)*14)+')');
  }
 }
 for(let k=0;k<(wet?100:kind==='petals'?27:50);k++){
  const v=rand(k+97),u=(rand(k+160)+t*(wet?.47+v*.43:.047+.11*v))%1;
  const x=(rand(k)*W+Math.sin(t*1.9+k)*21+t*(wind?115:15)+W)%W;
  const y=(wet||wind?u:1-u)*H;
  g.globalAlpha=Math.sin(Math.PI*u)*(.34+.4*v);
  if(kind==='petals'){
   g.fillStyle='#ffb7c4';g.beginPath();g.ellipse(x,y,3+6*v,1+2*Math.sin(k+t)**2,t+k,0,Math.PI*2);g.fill();
  }else if(wet){
   g.fillStyle='#a9d4eb66';
   g.fillRect(x,y,1+v,kind==='rain'?23:2+4*v);
  }else{
   g.fillStyle=sparks?'#ff8939':purple?'#d483ff':'#e8c89f80';
   g.fillRect(x,y,1+v*2,kind==='forge'?7:1+v*2);
  }
 }
 g.restore();
}
function campaignFrame(scenes,t){
 const i=starts.findLastIndex(s=>s<=t),start=starts[i],end=starts[i+1]||titleAt;
 const [,,kind,x,y]=scenes[i],age=t-start;
 const u=reduced.matches ? .5 : ramp(age/(end-start));
 const push=i===1||i===4?1-u:u;
 const image=images[0],cw=image.naturalWidth/2,ch=image.naturalHeight/3;
 // Leave a gutter around each of the six independent painted panels.
 const h=(ch-24)/(1+push*.155),w=h*W/H;
 const left=Math.max(6,Math.min(cw-w-6,(.5+(x-.5)*push)*cw-w/2));
 const top=Math.max(7,Math.min(ch-h-12,(.5+(y-.5)*push)*ch-h/2));
 g.drawImage(image,(i%2)*cw+left,Math.floor(i/2)*ch+top,w,h,0,0,W,H);
 if(!reduced.matches)atmosphere(kind,t,age);
 return ramp(age/(i===0 ? .52 : .22))*ramp((end-t)/(i===5 ? .62 : .23));
}
function dutyFrame(t){
 const i=shots.findLastIndex(s=>s[0]<=t);
 const [start,sheet,row,za,zb,xa,ya,xb,yb]=shots[i],end=shots[i+1]?.[0]||25.9;
 const u=reduced.matches ? .5 : ramp((t-start)/(end-start)),z=za+(zb-za)*u;
 const x=xa+(xb-xa)*u,y=ya+(yb-ya)*u;
 const img=images[sheet],sw=img.naturalWidth,sh=img.naturalHeight/2;
 const shake=i===2&&!reduced.matches?Math.sin(t*126)*sparks.reduce((a,s)=>a+(s<=t?Math.exp((s-t)*14)*9:0),0):0;
 const w=(sw-12)/z,h=(sh-12)/z;
 const sx=Math.max(5,Math.min(sw-w-5,x*sw-w/2)),sy=Math.max(5,Math.min(sh-h-5,y*sh-h/2+shake));
 g.drawImage(img,sx,row*sh+sy,w,h,0,0,W,H);
 if(!reduced.matches)light(i,t);
 const fadeIn=i===2?1:ramp((t-start)/(i===0 ? .68 : .35));
 const fadeOut=i===1?1:ramp((end-t)/(i===5 ? .84 : .33));
 return fadeIn*fadeOut;
}
function paint(t){
 const {scenes,cues}=run.film;
 const visibility=t>=titleAt?0:scenes?campaignFrame(scenes,t):dutyFrame(t);
 g.fillStyle='rgba(4,7,9,'+(1-visibility)+')';g.fillRect(0,0,W,H);
 const cue=cues.find(c=>c[0]<=t&&c[1]>t);
 if(cue&&cue!==run.cue){
  pick('.film-caption b').textContent=cue[2];pick('.film-caption p').textContent=cue[3];
 }
 run.cue=cue;
 caption.style.opacity=cue&&cc.getAttribute('aria-pressed')==='true'?Math.min(ramp((t-cue[0])/.2),ramp((cue[1]-t)/.25)):0;
 next.style.opacity=ramp((t-25.88)/.62)*ramp((seconds-t)/.53);
 if(!reduced.matches)next.style.transform='scale('+(1+.018*(t-26))+')';
 line.style.transform='scaleX('+t/seconds+')';
}
function stop(reason){
 if(!run)return;
 const session=run;run=null;
 cancelAnimationFrame(session.frame);clearTimeout(session.delay);
 session.closeReward?.();
 for(const track of stems)track.pause();
 if(session.started)root.RemnantSFX.filmAudio(null);
 dialog.close();dialog.classList.remove('show-film');
 session.focus?.focus?.({preventScroll:true});
 if(reason&&session.onEnd)queueMicrotask(()=>session.onEnd(reason));
}
function skip(){
 if(run?.started&&run.canSkip)stop('skip');
}
function alignTrack(track){
 // A non-seekable response may still be fully buffered. Seeking it repeatedly
 // makes some browsers restart at zero, so let it play through instead.
 if(track.seeking||Math.abs(track.currentTime-run.at)<.3)return;
 const ranges=track.seekable;
 for(let i=0;i<ranges.length;i++){
  if(ranges.start(i)<=run.at&&ranges.end(i)>=run.at){
   track.currentTime=run.at;break;
  }
 }
}
function playAudio(){
 for(const track of stems){
  if(run.at===0&&track.currentTime>0)track.currentTime=0;
  else alignTrack(track);
  track.play().catch(()=>{}); // The pictures and captions still run without audio.
 }
}
function tick(now){
 if(!run||run.paused)return;
 run.at=Math.max(0,(now-run.origin)/1000);
 if(run.at>=seconds)return stop('complete');
 if(run.at-run.last>=1/30){
  paint(run.at);run.last=run.at;
  for(const track of stems)if(!track.paused&&track.readyState>=3)alignTrack(track);
 }
 run.frame=requestAnimationFrame(tick);
}
function toggle(){
 if(!run?.started||run.party)return;
 run.paused=!run.paused;
 pause.classList.toggle('paused',run.paused);
 pause.setAttribute('aria-label',run.paused?'Tiếp tục':'Tạm dừng');
 if(run.paused){
  cancelAnimationFrame(run.frame);for(const track of stems)track.pause();
 }else{
  run.origin=performance.now()-run.at*1000;playAudio();tick(performance.now());
 }
}
async function play(id,closeReward,onError,onEnd,encounter){
 if(run||!has(id)){onError?.();return;}
 prepare(id);
 const canSkip=encounter?.canSkip??true,party=!!encounter?.party;
 pick('[data-skip]').hidden=!canSkip;
 pause.hidden=party;
 const session=run={film:films.get(id),party,canSkip,onEnd,closeReward,focus:closeReward?null:document.activeElement,at:0,last:-1};
 root.RemnantUI.hideTooltip();
 dialog.setAttribute('aria-label',(encounter?'Giới thiệu · ':'Hồi ức · ')+session.film.name);
 next.querySelector('span').textContent=encounter?.eyebrow||session.film.eyebrow||'TIẾP THEO';
 next.querySelector('strong').textContent=encounter?.title||session.film.title;
 dialog.showModal();
 pause.classList.remove('paused');pause.setAttribute('aria-label','Tạm dừng');
 const loaded=await Promise.race([ready,new Promise(resolve=>{session.delay=setTimeout(()=>resolve(false),4500);})]);
 clearTimeout(session.delay);
 if(run!==session)return;
 if(!loaded){ready=null;stop();onError?.();return;}
 if(closeReward)await new Promise(resolve=>{session.delay=setTimeout(resolve,1450);});
 if(run!==session)return;
 session.closeReward?.();session.closeReward=null;
 dialog.classList.add('show-film');session.started=true;
 root.RemnantSFX.filmAudio(stems);
 session.origin=performance.now();playAudio();tick(session.origin);
 // Party timers continue in background tabs. A cancelled session must never
 // acknowledge a later fight that happens to be playing the same film.
 if(party)root.RemnantClock.schedule(()=>{
  if(run===session&&performance.now()-session.origin>=seconds*1000)stop('complete');
 },seconds*1000+50);
 else if(document.hidden)toggle();
}
pause.onclick=toggle;pick('[data-skip]').onclick=skip;
cc.onclick=()=>{
 cc.setAttribute('aria-pressed',String(cc.getAttribute('aria-pressed')!=='true'));
 if(run?.started)paint(run.at);
};
dialog.oncancel=e=>{e.preventDefault();skip();};
dialog.onkeydown=e=>{e.stopPropagation();if(e.code==='Space'&&!e.repeat){e.preventDefault();toggle();}};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&run?.started&&!run.paused)toggle();});
root.RemnantMemories={prepare,has,setCover,play,stop,get active(){return !!run;}};
})(globalThis);
