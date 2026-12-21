function startRemnantGame(){
'use strict';
const $=selector=>document.querySelector(selector);
const {CLASSES,STAT_SCHEMA,statsFor,coefficient,rawDamage,damageRange,mitigate,finalDamageRange,rollInt,hitChance,healingRange,targetAllowed,createTimedEffect,turnOrder,skillInfo,skillList,defaultLoadout,xpRequired,clampLevel,STATUS_LABELS,round2}=globalThis.RemnantRules;
const CP=globalThis.RemnantCompanions,Y=globalThis.RemnantPsychic,M=globalThis.RemnantMind;
const achievements=globalThis.RemnantAchievements;
const K=globalThis.RemnantRanked,T=globalThis.RemnantTesting;
const P=globalThis.RemnantProgression,R=globalThis.RemnantRules,C=globalThis.RemnantCombat,E=globalThis.RemnantEconomy,N=globalThis.RemnantNPCSkills,Q=globalThis.RemnantQuests,A=globalThis.RemnantArenas,V=globalThis.RemnantVFX;
const {DAMAGE_TYPES,damageTypeOf,damageAppearance,statusSucceeds,createCooldown,cooldownRemaining}=globalThis.RemnantRules;
// Older cached documents used the player dock inside the battlefield.
// Upgrade that markup before registering listeners for the current sidebar.
function prepareCombatPanel(){const panel=$('.command-panel'),layout=$('#battle-view .game-layout');if(!panel||!layout)return;const legacy=!panel.classList.contains('combat-player-panel');panel.classList.add('combat-player-panel');if(panel.parentElement!==layout)layout.append(panel);let effects=panel.querySelector('.hero-effects');if(!effects){effects=document.createElement('section');effects.className='hero-effects';effects.setAttribute('aria-label','Hiệu ứng đang áp dụng');const title=document.createElement('h3');title.textContent='HIỆU ỨNG';effects.append(title);panel.append(effects);}for(const id of ['hero-buffs','hero-debuffs']){const rail=$('#'+id);if(rail&&rail.parentElement!==effects)effects.append(rail);}if(!$('#hero-effects-empty')){const empty=document.createElement('p');empty.id='hero-effects-empty';empty.textContent='Chưa có hiệu ứng.';effects.append(empty);}const items=$('#battle-items'),skills=$('#skills');if(items&&skills&&items.parentElement!==skills.parentElement)skills.after(items);if(legacy){const link=$('link[rel="stylesheet"]');if(link)link.href='style.css?v=0.26.0';}}
prepareCombatPanel();
function prepareBattleLootUI(){if($('#result-loot'))return;$('#result .result-buttons').insertAdjacentHTML('beforebegin','<div id="result-loot" class="result-loot" aria-label="Chiến lợi phẩm thu được" hidden></div>');}
prepareBattleLootUI();
// Also upgrade the old level-picker document when it loads current mutable scripts.
function prepareTestServerUI(){
 $('#character-level-options')?.remove();
 if(!$('#test-session-bar'))$('.topbar').insertAdjacentHTML('afterend',`<div id="test-session-bar" class="test-session-bar" hidden><span><b>SERVER THỬ NGHIỆM</b> · Kho đồ dùng chung · Relz cố định</span><form id="test-level-form" novalidate><label for="test-character-level">Cấp nhân vật</label><input id="test-character-level" type="number" min="1" max="${R.MAX_LEVEL}" step="1" inputmode="numeric"><button type="submit" id="test-apply-level">Áp dụng cấp</button></form><div><button id="test-switch-class" type="button">Đổi class</button><button id="test-return-normal" type="button">Chế độ thường</button></div></div>`);
 if(!$('#test-creation-level'))$('.creator-server-field').insertAdjacentHTML('beforeend',`<label id="test-creation-level-control" class="test-level-choice" hidden for="test-creation-level">Cấp thử nghiệm <input id="test-creation-level" type="number" min="1" max="${R.MAX_LEVEL}" step="1" value="1" inputmode="numeric"></label>`);
}
prepareTestServerUI();
const TEST_SAVE='remnant-test-characters-v1';
// Use the existing frame clock. Require two slow seconds after warm-up
// so that a single image decode or a background tab won't disable motion.
function homeMotionMonitor(screen,home,animate){
 let start=0,frames=0,slow=0,warming=true;
 return now=>{
  if(screen.hidden||home.hidden||document.hidden){
   start=0;warming=true;return;
  }
  const low=home.classList.contains('home-static');
  animate?.(now,low);
  if(low)return;
  if(!start||now-start>2000){start=now;frames=slow=0;return;}
  frames++;
  const elapsed=now-start;
  if(elapsed<1000)return;
  slow=!warming&&frames*1000/elapsed<45?slow+1:0;
  warming=false;
  if(slow>=2)home.classList.add('home-static');
  start=now;frames=0;
 };
}
// Anchor the moving details to the native 1672 × 941 paintings. Only the
// cloth, hair and spell near the hero need a transparent drawing surface.
const loginScenes={
 cedric:{detail:[582,398]},
 alaric:{y:65,anchor:[182,249],slope:-.63,width:12,colors:['#490712','#91190a','#ff9d39']},
 ivan:{y:330,anchor:[157,410],slope:.5,width:9,colors:['#8f7660','#d4b693','#fff3c1']},
 nathan:{detail:[611,536]},
 merlin:{detail:[517,172]},
 minh:{y:180,anchor:[222,278],slope:.51,width:2,colors:['#cdac96','#ffe3bf','#fffddf']},
 vanah:{y:124,anchor:[146,238],slope:.66,width:2,colors:['#32141a','#61331f','#efc295']},
 arch:{detail:[362,858]},
 harrington:{detail:[556,226]},
 von:{detail:[532,418]},
 fighter:{y:36,anchor:[229,244],slope:-.49,width:13,colors:['#500819','#ab211d','#ff9b42']},
 paladin:{y:230,anchor:[182,316],slope:.44,width:12,colors:['#101d46','#2f4373','#e7ac58']},
 rogue:{y:0,anchor:[264,240],slope:-.25,width:13,colors:['#4b071a','#a0172c','#ef6853']},
 ranger:{y:40,anchor:[176,145],slope:.55,width:2,colors:['#66200d','#a7470e','#ffc060']},
 warlock:{y:0,anchor:[199,148],slope:.18,width:2,colors:['#120e20','#312039','#ad70d2']},
 wizard:{y:75,anchor:[190,202],slope:.48,width:2,colors:['#678bb7','#b0cbea','#eefbff']}
};
// Locations are in painting pixels. Keep each overlay local to its light source.
function drawLoginDetail(g,id,t){
 g.save();
 g.translate(160,180);
 g.globalCompositeOperation='lighter';
 const dot=(x,y,r,color)=>{
  g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();
 };
 if(id==='merlin'){
  for(let i=0;i<3;i++){
   const a=t*(.72+i*.15)+i*2.09,x=96*Math.cos(a),y=54*Math.sin(a);
   g.save();g.rotate(i*Math.PI/3+t*.18);
   g.strokeStyle='#ffc24d84';g.lineWidth=1.4;g.beginPath();g.ellipse(0,0,96,54,0,a-1.6,a);g.stroke();
   dot(x,y,6,'#ff9f364d');dot(x,y,2.8,'#fff3c7');g.restore();
  }
 }else if(id==='arch'){
  dot(0,0,9+Math.sin(9*t)*3,'#ff932c80');
  for(let i=0;i<31;i++){
   const u=(t/2.1+i*.004)%1;
   if(u>.65)continue;
   const dx=Math.sin(i*7)*214,dy=-280-(i*53%210);
   g.globalAlpha=1-u/.65;g.strokeStyle=i%3?'#ffa14d':'#fff8ac';g.lineWidth=1+i%3;
   g.beginPath();g.moveTo(dx*u,dy*u+410*u*u);g.lineTo(dx*(u+.023),dy*(u+.023)+410*(u+.023)**2);g.stroke();
  }
 }else if(id==='harrington'){
  for(let i=0;i<20;i++){
   const u=(t*.49+i/20)%1;
   g.globalAlpha=.16*Math.sin(u*Math.PI);
   dot(32*u+u*28*Math.sin(9*u-t*2),-160*u,6+16*u,'#ffebb7');
   g.globalAlpha=.65;
   dot(17*Math.sin(i*8),119-33*u,1+u,'#69ffe1');
  }
 }else{
  const pulse=.5+.27*Math.sin(t*6)+.13*Math.cos(t*14);
  const light=g.createRadialGradient(0,0,0,0,0,82);
  light.addColorStop(0,'#ffcd70');light.addColorStop(1,'#ff731000');
  g.globalAlpha=pulse;g.fillStyle=light;g.fillRect(-82,-82,164,164);
  g.beginPath();g.moveTo(0,9);g.quadraticCurveTo(-9,-4,5*Math.sin(t*4),-20-10*pulse);
  g.quadraticCurveTo(9,-5,0,9);g.fillStyle='#fff2b0';g.fill();
  for(let i=0;i<10;i++){
   const u=(t*.38+i/10)%1;
   g.globalAlpha=.7*Math.sin(Math.PI*u);dot(18*Math.sin(i*11)+u*22*Math.cos(i+u*4),-130*u,1+i%2,'#ffbf73');
  }
 }
 g.restore();
}
function setupLoginScene(home){
 const ids=Object.keys(loginScenes), id=ids[Math.floor(Math.random()*ids.length)];
 home.dataset.scene=id;
 const scene=loginScenes[id];
 const land=home.querySelector('.home-land');
 const canvas=document.createElement('canvas');
 canvas.width=id==='warlock'?576:320;
 const [left,top]=scene.detail?[scene.detail[0]-160,scene.detail[1]-180]:[0,scene.y];
 canvas.height=356;
 canvas.style.cssText=`position:absolute;left:${left/1672*100}%;top:${top/941*100}%;width:${canvas.width/1672*100}%;height:auto`;
 land.prepend(canvas);
 const g=canvas.getContext('2d');
 if(!g)return;
 const motion=matchMedia('(prefers-reduced-motion:no-preference) and (update:fast)');
 const draw=scene.detail?t=>drawLoginDetail(g,id,t):createWind(g,scene,id);
 let last=0;
 return (now,low)=>{
  if(!motion.matches||home.classList.contains('home-paused')){
   if(last){g.clearRect(0,0,canvas.width,canvas.height);last=0;}
   return;
  }
  if(now-last<(low?100:39))return;
  last=now;g.clearRect(0,0,canvas.width,canvas.height);
  draw(now/1000);
 };
}
function createWind(g,scene,id){
 const [x,y]=scene.anchor, [dark,mid,light]=scene.colors;
 const cloth=scene.width>5;
 const stops=g.createLinearGradient(0,0,x,0);
 stops.addColorStop(0,mid);stops.addColorStop(.42,dark);stops.addColorStop(.76,mid);stops.addColorStop(1,dark+'00');
 // Wind travels from the pinned end to the free end. Keep the root still.
 function stream(t,n){
  const phase=t*2.7-n*.51;
  const base=y-scene.y+n*(cloth?20:6);
  const width=scene.width*(1-.11*n);
  const points=[];
  for(let j=0;j<=24;j++){
   const u=j/24, dx=u*x;
   const wave=Math.sin(phase-u*6.7)*27+Math.sin(phase*1.7-u*11)*7;
   points.push([x-dx,base+dx*(scene.slope+n*.08)+wave*u,Math.sin(u*Math.PI)*width]);
  }
  g.beginPath();g.moveTo(x,base);
  for(const [px,py,w] of points)g.lineTo(px,py-w);
  for(let j=24;j>=0;j--){const [px,py,w]=points[j];g.lineTo(px,py+w);}
  g.globalAlpha=cloth ? .72 : .55;g.fillStyle=stops;g.fill();
  g.globalAlpha=cloth ? .38 : .48;g.beginPath();g.moveTo(x,base);
  for(const [px,py,w] of points)g.lineTo(px,py-w*.84);
  g.lineWidth=cloth?1.35:.9;g.strokeStyle=light;g.stroke();g.globalAlpha=1;
 }
 function spirit(t){
  g.globalCompositeOperation='lighter';
  for(let i=0;i<7;i++){
   const u=(t*.52+i/7)%1, drift=35*Math.sin(7*u+i*4);
   g.globalAlpha=.64*Math.sin(Math.PI*u);
   g.beginPath();g.moveTo(500,231);
   g.bezierCurveTo(496-drift,205,500+drift*1.6,211-120*u,499+drift,228-u*180);
   g.strokeStyle='#ac4dff';g.lineWidth=3*(1-u);g.stroke();
   g.fillStyle='#ffbaff';g.beginPath();g.arc(499+drift,228-u*180,2,0,2*Math.PI);g.fill();
  }
  g.globalAlpha=1;g.globalCompositeOperation='source-over';
 }
 return t=>{
  for(let i=cloth?1:4;i>=0;i--)stream(t,i);
  if(id==='warlock')spirit(t);
 };
}
function prepareHomeUI(){
 const screen=$('#character-screen'),creator=screen.querySelector('.creator-wrap');creator.id='creator-panel';creator.hidden=true;
 const home=document.createElement('div');home.id='game-home';home.className='game-home';home.innerHTML=`
 <div class="home-scene" aria-hidden="true">
  <div class="home-land">
   <i class="home-sun"></i>
   <svg class="home-flock" viewBox="0 0 96 34" fill="#261f1c">
    <path d="M0 23Q9 17 15 22Q20 15 31 16Q21 18 16 26Q11 21 0 23"/>
    <path d="M35 7Q43 6 46 10Q49 4 56 2Q50 6 47 13Q43 9 35 7"/>
    <path d="M53 30Q59 25 64 29Q67 24 74 24Q68 26 65 32Q60 28 53 30"/>
    <path d="M77 16Q82 13 85 16Q89 12 95 13Q89 14 86 19Q82 16 77 16"/>
   </svg>
  </div>
  <i class="home-embers"></i><i class="home-embers"></i>
 </div>
 <div class="home-brand"></div>
 <section class="home-card" aria-labelledby="home-title">
 <h1 id="home-title">Hành trình đang chờ bạn</h1>
 <p class="home-intro">Trở về Solgaard. Viết tiếp câu chuyện của bạn.</p>
 <div class="home-actions"></div>
 <button type="button" id="new-character" hidden>Tạo nhân vật mới</button>
 <small class="home-local-note"></small></section>`;
 const animate=setupLoginScene(home);
 // Reuse the versioned logo already fetched by the loading screen.
 const logo=$('.boot-logo').cloneNode(true);logo.removeAttribute('class');
 home.querySelector('.home-brand').append(logo);
 const pauseHome=()=>home.classList.toggle('home-paused',document.hidden);
 document.addEventListener('visibilitychange',pauseHome);
 pauseHome();
 screen.prepend(home);const resume=$('#continue-character');resume.classList.add('home-play');home.querySelector('.home-actions').append(resume);
 const tools=document.createElement('div');tools.className='nav-save-actions';tools.innerHTML='<button type="button" id="game-home-button">Màn hình chính</button>';$('.nav-bottom').prepend(tools);
 return homeMotionMonitor(screen,home,animate);
}
const checkHomeMotion=prepareHomeUI();
const sound=globalThis.RemnantSFX;
sound.install();
const achievementBanners=achievements.createAnnouncements(
 ()=>activeView==='exploration'&&!battleTransition&&!openingActive&&!updating&&$('#character-screen').hidden,
 saveProfile
);
const SAVE_FORMAT='rote-character-save';
let homeChoice=null;
let updating=false;
const cloud=globalThis.RemnantCloud?.({
 onUpdate(){globalThis.RemnantMemories.stop();checkIn?.close();updating=true;epoch++;ended=true;busy=true;battleTransition=false;},
 decode:decodeSave,
 onLogin(choice){
  if(openingActive)closeOpening();
  achievementBanners.reset(null);exploration.reset();profile=null;playingTest=creatorTest=false;homeChoice=choice;
  $('#test-session-bar').hidden=true;
  $('#character-name').value='';
  renderHome();
  if(choice){menus.friends.start();queueMicrotask(()=>checkIn?.check());}
 },
 onDailySaved(receipt){
  const q=profile?.quests?.entries?.irrawaThreat;
  if(!q||q.completed!==receipt.completed||receipt.dailyDay!==globalThis.RemnantClock.day())return;
  q.dailyDay=receipt.dailyDay;q.dailyCount=receipt.dailyCount;
  Q.normalize(profile);menus.refresh();
 },
 onCreate:showCreator,
 onBalance:applyBalance,
 onDeveloper(ticket){
  testUnlocked=true;creatorTest=true;
  developer.start(ticket);showHome();
 }
});
 const B=globalThis.RemnantBalance;
 const developer=globalThis.RemnantDeveloper.create({cloud,create:showCreator,resume:startHomeSave});
 $('#test-return-normal').textContent='Dashboard';
 function applyBalance(){
  if(!B.pending||battleTransition||busy||partyFight||group.room?.phase==='battle'||battleLaunched&&!ended||
     (profile||homeChoice?.character)?.ranked?.current?.status==='active')return;
  if(!B.flush())return;
  if(profile){menus.refresh();notify('Đã cập nhật chỉ số nhân vật và kỹ năng.');}
  if(!$('#creator-panel').hidden)renderClassCards();
 }
 setInterval(()=>{if(B.pending)applyBalance();},500);

function renderHome(){
 const p=homeChoice?.character,button=$('#continue-character');button.hidden=!p;
 $('#home-title').textContent=p?'Tiếp nối hành trình':'Hành trình đang chờ bạn';
 if(p){button.innerHTML=`<span class="home-character-art">${globalThis.RemnantActors.portraitHTML(p)}</span><span class="home-play-copy"><b>Bắt đầu chơi</b><span>${escapeHTML(p.name+menus.friends.tag())} – ${escapeHTML(p.classId)} – Lv.${p.level}</span>${homeChoice.mode==='test'?'<small>SERVER THỬ NGHIỆM</small>':''}</span><span class="home-play-arrow" aria-hidden="true">→</span>`;}
 $('#new-character').classList.toggle('primary',!p);
 cloud?.render(!!p);
 if(!cloud)button.hidden=$('#new-character').hidden=true;
 if(testUnlocked){
  $('#game-home').hidden=true;
  developer.show(homeChoice?.mode==='test'?homeChoice.character:null);
 }
}
function showHome(keepSelection=false){
 if(profile&&group.room){group.open();return;}
 if(busy){notify('Hãy chờ hành động hiện tại kết thúc.');return;}
 leaveBattleFullscreen();
 sound.stopMusic();exploration?.setVisible(false);if(profile)saveProfile();
 if(!keepSelection)homeChoice=profile?{character:profile,mode:playingTest?'test':'normal',current:true}:cloud?.active?homeChoice:null;
 $('#character-screen').hidden=false;$('#character-screen').setAttribute('aria-label','Màn hình chính');$('#game-home').hidden=false;$('#creator-panel').hidden=true;renderHome();
}
function startHomeSave(){
 const choice=homeChoice;
 if(!choice || (choice.mode==='test' ? !testUnlocked||cloud?.active : !cloud?.active))return;
 developer.hide();
 if(choice.current&&profile===choice.character){$('#character-screen').hidden=true;menus.show(activeView);return;}
 enterGame(choice.character,{test:choice.mode==='test'});
}
function decodeSave(text){
 const data=JSON.parse(text,(key,value)=>{if(['__proto__','prototype','constructor'].includes(key))throw Error('File save có trường dữ liệu không hợp lệ.');return value;});
 if(!data||typeof data!=='object'||Array.isArray(data))throw Error('File không phải save nhân vật.');
 const wrapped=Object.hasOwn(data,'format');if(wrapped&&(data.format!==SAVE_FORMAT||data.version!==1))throw Error('Định dạng file save chưa được hỗ trợ.');
 const raw=wrapped?data.character:data,mode=wrapped?data.mode:raw.testServer===true?'test':'normal';
 if(!raw||typeof raw!=='object'||Array.isArray(raw)||!['normal','test'].includes(mode)||!Object.hasOwn(CLASSES,raw.classId)||typeof raw.name!=='string'||!validName(normalizeName(raw.name))||!Number.isInteger(raw.level)||raw.level<1||raw.level>R.MAX_LEVEL)throw Error('Tên, class hoặc cấp nhân vật trong file không hợp lệ.');
 for(const key of ['ranks','equipment','gearCounts','world','quests','companions'])if(raw[key]!==undefined&&(!raw[key]||typeof raw[key]!=='object'||Array.isArray(raw[key])))throw Error('Dữ liệu tiến trình trong file không hợp lệ.');
 const character=normalizeProfile(raw,{test:mode==='test'});if(!character)throw Error('Không thể đọc nhân vật trong file.');character.world=globalThis.RemnantWorld.normalize(character.world||{});return {character,mode};
}
// Legacy normal saves are read only by the opt-in migration after login.
try{
 const profiles=JSON.parse(localStorage.getItem(TEST_SAVE));
 if(profiles&&typeof profiles==='object'&&!Array.isArray(profiles)){
  const cleaned=Object.fromEntries(Object.entries(profiles).map(([id,p])=>[id,P.pruneEquipment(p)]));
  if(Object.entries(profiles).some(([id,p])=>cleaned[id]!==p))localStorage.setItem(TEST_SAVE,JSON.stringify(cleaned));
 }
}catch{/* Unavailable test storage must not prevent login. */}

let testUnlocked=false,creatorTest=false,playingTest=false,creationTestLevel=null;
function testProfiles(){return T.profiles(localStorage);}
function testProfile(classId,name,gender){return T.character(classId,name,gender,creationTestLevel??R.clampLevel(testProfiles()[classId]?.level),localStorage);}
function renderTestControls(){
 const input=$('#test-character-level'),button=$('#test-apply-level');if(!playingTest||!profile)return;
 if(document.activeElement!==input)input.value=profile.level;
 input.disabled=button.disabled=$('#test-switch-class').disabled=!canEquip();
}
function applyTestLevel(event){
 event.preventDefault();if(!playingTest||!canEquip())return notify('Kết thúc giao tranh để chỉnh cấp thử nghiệm.');
 const level=Number($('#test-character-level').value);if(!T.validLevel(level))return notify(`Chọn cấp nguyên từ 1 đến ${R.MAX_LEVEL}.`);
 if(!T.setLevel(profile,level))return;
 battleLaunched=false;encounterContext=null;epoch++;init();saveProfile();if(activeView==='battle')menus.show('exploration');menus.refresh();renderTestControls();notify(`Đã đặt cấp ${level}; hoàn lại toàn bộ điểm kỹ năng.`);
}
function returnToNormal(){showHome();}
const canvas=$('#battle'),ctx=canvas.getContext('2d'),field=$('#field');
const W=1200,H=720,ART_SCALE=60,STEP=.25;
let S=ART_SCALE,MW=20,MH=12,arenaScale=1;
// Project the entire floor, then restore upright sprites at their projected feet.
const FLOOR_Y=.8;let FLOOR_TOP=H*(1-FLOOR_Y)/2;
function upright(y,paint){ctx.save();ctx.translate(0,y);ctx.scale(1,1/FLOOR_Y);ctx.translate(0,-y);paint();ctx.restore();}
const UNIT_SPACING=.78;
const ARENA_PAN_LIMIT={x:90,y:132};
const arenaCamera={x:0,y:0};let arenaPointer=null,arenaSuppressClickUntil=0;
function cancelArenaPan(){if(arenaPointer&&field.hasPointerCapture?.(arenaPointer.id))field.releasePointerCapture(arenaPointer.id);arenaPointer=null;field.classList.remove('is-arena-panning');canvas.style.cursor='';}
function setArenaCamera(x,y,dragging=false){
 arenaCamera.x=clamp(x,-ARENA_PAN_LIMIT.x,ARENA_PAN_LIMIT.x);arenaCamera.y=clamp(y,-ARENA_PAN_LIMIT.y,ARENA_PAN_LIMIT.y);
 field.dataset.cameraX=String(arenaCamera.x);field.dataset.cameraY=String(arenaCamera.y);
 if(dragging)trackMovingNames(true);
 else renderUnitButtons();
 positionFloatingDamage();if(confirmOpen)renderActionPopover();
}
// Zoom the rendered surface only. arenaViewport() maps both taps and overlays
// through the transformed canvas bounds, leaving metre-based movement intact.
const arenaZoom={factor:1,x:0,y:0};
function zoomSurface(factor=1,x=0,y=0){
 const width=canvas.clientWidth,height=canvas.clientHeight;
 const scale=Math.min(width/W,height/H)*factor;
 const limitX=Math.max(0,(W*scale-width)/2),limitY=Math.max(0,(H*scale-height)/2);
 const changed=factor!==arenaZoom.factor;
 arenaZoom.factor=factor;
 arenaZoom.x=clamp(x,-limitX,limitX);
 arenaZoom.y=clamp(y,-limitY,limitY);
 canvas.style.transform=factor===1?'':`translate(${arenaZoom.x}px,${arenaZoom.y}px) scale(${factor})`;
 if(!changed&&zoomButton.hasAttribute('aria-pressed'))return;
 if(scale)field.style.setProperty('--scale-2m',(2*S*scale)+'px');
 zoomButton.setAttribute('aria-pressed',String(factor>1));
 zoomButton.textContent=factor===1?'+':'−';
 zoomButton.setAttribute('aria-label',factor===1?'Phóng to chiến trường':'Thu về toàn cảnh');
}
function resetArenaCamera(){cancelArenaPan();zoomSurface();setArenaCamera(0,0);}


let arena=A.get(A.DEFAULT),obstacles=arena.obstacles;
let mainHero=null,hero=null,enemies=[],allies=[],profile=null,skills=[],round=1,turn='hero',mode=null,selected=null,pending=null,hover=null,nav=null,busy=false,ended=false,started=false,confirmOpen=false,logEntries=[],effects=[],traps=[],zones=[],speed=1,epoch=0,cooldowns={},itemAbilities=[],toastTimer,creationClass='Fighter',creationGender='male',currentOrder=[],turnIndex=0,cycleRunning=false;
let openingActive=false,thinkingActorId=null;
let psychicSource='self',psychicForce='push';
let battleTransition=false;
let battleLaunched=false,lastAdventure=null,activeView='character',effectPinned=false,effectAnchor=null,combatInfoQueued=false,arenaResizeQueued=false,encounterContext=null,exploration=null,commerce=null,questUI=null,questKills=new Set();
// A room carries only equipped builds and ordered inputs. Rebuild actions locally
// using the same targeting checks as solo combat. Cosmetic RNG stays independent.
const TURN_MS=30000;
let localTurnDeadline=0,automaticTurn=false;
function startTurnTimer(automatic){
 automaticTurn=automatic;
 localTurnDeadline=automatic||!partyFight?globalThis.RemnantClock.now()+TURN_MS:0;
 tickTurnTimer();
}
function clearTurnTimer(){
 automaticTurn=false;localTurnDeadline=0;
 $('#turn-timer').hidden=true;
}
// Party AI is a deterministic replay. Only the server may expire a party
// command. Never branch its simulation on a particular client's wall clock.
function aiExpired(){
 return automaticTurn&&!partyFight&&globalThis.RemnantClock.now()>=localTurnDeadline;
}
let battleHonors=null;
let partyFight=null,applying=false,partyProfiles=[],partySeed=0;
const partyRand=()=>((partySeed=(Math.imul(1664525,partySeed)+1013904223)>>>0)/4294967296);
const fightRand=()=>partyFight?partyRand():Math.random();
// Pack HP, boss HP, damage, defenses, XP (against the original group).
const parties=globalThis.RemnantParty,groupScale=parties.scales;
const group=globalThis.RemnantParty.create({cloud,notify,active:()=>!!profile&&cloud?.active&&!playingTest&&$('#character-screen').hidden&&!openingActive,
 location:()=>({zone:exploration.currentZone,...exploration.position,battle:!!(battleLaunched&&!ended||battleTransition)}),
 config:()=>menus.show('companions'),available:id=>{
  const world=globalThis.RemnantWorld,d=world.ZONES[id]?.dungeon,boss=world.MINIBOSSES[id];
  if(boss){
   const reason=travelBlockReason()||world.zoneAccess(profile,id).reason;
   if(reason||exploration.zone.dungeon){notify(reason||'Hãy rời phụ bản trước.');return false;}
   if(!world.encounterAvailable(exploration.state,id,boss)){notify('Boss đang hồi sinh hoặc chưa xuất hiện.');return false;}
   return true;
  }
  if(!d||profile.level<d.minLevel||travelBlockReason()||exploration.zone.dungeon){notify(d?'Cần Lv'+d.minLevel+' và đang ở ngoài phụ bản, ngoài chiến đấu.':'Hãy cập nhật game để vào phụ bản này.');return false;}return true;},
 encounter:i=>{const e=partyEncounter(group.room,i);return {...e,html:e.members.map((m,j)=>exploration.encounterMember(m,j,e.members.length)).join('')};},
 update:updateGroup,exit:exitGroup});
group.preview=i=>partyEncounter(group.room,i);
group.createRoom=dungeon=>{
 if(!cloud?.active)return notify('Đăng nhập bằng email để lập tổ đội.');
 if(group.room)return group.open();
 if(!group.available(dungeon))return;
 if(globalThis.RemnantWorld.MINIBOSSES[dungeon])return group.act('create',{dungeon});
 const chests=Object.fromEntries(globalThis.RemnantWorld.ZONES[dungeon].chests.map(c=>[c.id,[c.stage,c.x,c.y]]));
 group.act('create',{dungeon,chests});
};
function exitGroup(){
 partyFight?.loading?.stopIntro?.();
 partyFight=null;partyProfiles=[];epoch++;cycleRunning=false;busy=false;encounterContext=null;battleLaunched=false;
 battleTransition=false;$('#battle-loading').hidden=true;delete profile.tombParty;delete profile.pendingDungeon;
 const exit=exploration.zone.dungeon?.exit;
 if(exit)exploration.enterZone(exit.destination,{...exit,partyExit:true});
 init();menus.show('exploration');saveProfile();
}
function partyEncounter(r,index){
 if(r.boss)return parties.bossEncounter(r);
 const w=globalThis.RemnantWorld,z=exploration.zone,base=z.encounters[index],n=r.size||r.members.length;
 if(z.tower)return {...Tower.pack(base,r.seed,z.tombLevel,n),tomb:true,party:true,zoneId:z.id,zoneName:z.name+' · Tổ đội'};
 const members=[...base.members];
 if(base.expand!==false&&index<z.dungeon.total-1)for(let j=1;j<n&&members.length<7;j++)members.push(base.members[(r.seed+index+j)%base.members.length]);
 let e=w.encounterForLevel(z,{...base,members},z.tombLevel);
 if(members.some(m=>m.type===z.dungeon.boss))e=parties.reinforce(z,e,n);
 // Keep XP based on the original group, independent of extra spawns.
 e.reward=Math.round(w.encounterForLevel(z,base,z.tombLevel).reward*(z.dungeon.fixedRewards?1:groupScale[n][4]));
 return {...e,tomb:true,party:true,zoneId:z.id,zoneName:z.name+' · Tổ đội',arenaId:base.arenaId||(index===z.dungeon.total-1&&z.dungeon.bossArena)||A.chooseForZone(z.id,()=>((r.seed+r.fight)%100)/100)};
}
function partyRoster(){
 const roster=partyProfiles.flatMap((p,i)=>K.actors(p,'hero').map((unit,j)=>{
  Object.assign(unit,{id:i===0&&!j?'hero':'team-'+i+'-'+j,seat:i,rankedAI:false,controllable:true,x:j?1.9:4.8,y:6+[0,-2.15,2.15,-4.3,4.3][i]});
  if(!j)unit.name=group.room.members[i].handle;
  return unit;
 }));
 mainHero=hero=roster.shift();allies=roster;
}
function partyAward(e){
 const w=globalThis.RemnantWorld,level=e.members[0].level,d=w.ZONES[e.zoneId].dungeon,boss=e.tower?e.tombStage===3:e.members.some(m=>m.type===d?.boss);
 const original=e.members.filter(m=>!m.reinforcement);
 if(e.miniboss){
  w.defeatMiniboss(exploration.state,e.zoneId);
  achievements.addCount(profile,'minis');
  for(let i=1;i<e.members.length;i++)achievements.addCount(profile,'kills');
 }

 const drops=e.miniboss?[...E.equipmentDrops(original),...E.scrollDrops(original)]:d.battleLoot(level,boss,e);
 drops.push(...E.materialDrops(original,e.zoneId));
 const coins=e.tower?Tower.coins(e):Math.round((d?.relz||1)*E.reward(d?.fixedRewards?d.stages[e.tombStage].foes.map(()=>({level})):original));
 const fought=partyFight?.result&&partyFight.id===group.room.fight&&encounterContext?.id===e.id?enemies:[];
 const kills=Tower.defeated(e,fought);
 if(e.tower){
  if(boss)achievements.addCount(profile,'dungeons');
  const regular=kills.members.filter(m=>!w.isMapBoss(m.type)).length;
  if(regular)achievements.addCount(profile,'kills',regular);
 }else if(d)achievements.dungeon(profile,e.members,d.boss);
 globalThis.RemnantBestiary.victory(profile,kills,fought);
 // Reconnected players can receive stage rewards without having replayed the fight.
 if(partyFight?.result&&encounterContext?.id===e.id&&partyFight.id===group.room.fight){
  const seat=group.room.members.findIndex(m=>m.self);
  const actor=[mainHero,...allies].find(a=>a.seat===seat&&!a.companionId&&!a.summonerId);
  achievements.victory(profile,actor,level,mainHero.usedMedicine);
 }
 for(const m of kills.members)Q.recordKill(profile,e.zoneId,m.type,Math.random,m.level);
 if(drops.length)sound.cue('pickup');
 if(globalThis.RemnantKitchen.victory(profile,e,drops))notify('Đã ghi thêm một trang vào sổ bếp!');
 E.grantLoot(profile,drops,coins);gainXP(e.reward);
 const id=group.room.members.find(m=>m.self).team.companion?.id;
 if(id)CP.grantXP(profile,id,e.reward);
 profile.tombParty.stage++;saveProfile();
 return {drops,coins};
}
let soloSpeed=1;
function battleSpeedLocked(){
 return !!(group.room||partyFight||encounterContext?.party||encounterContext?.tomb||encounterContext?.tower);
}
function syncBattleSpeed(){
 const locked=battleSpeedLocked(),button=$('#speed');
 speed=locked?1:soloSpeed;
 if(button.disabled===locked&&button.dataset.speed===String(speed))return;
 button.disabled=button.hidden=locked;
 button.dataset.speed=String(speed);
 button.textContent='×'+speed;
 button.title='Đổi tốc độ chiến đấu sang ×'+(speed===1?2:1);
 button.setAttribute('aria-label','Tốc độ ×'+speed+'. '+button.title);
}
function toggleSoloSpeed(){
 if(battleSpeedLocked())return;
 soloSpeed=soloSpeed===1?2:1;
 syncBattleSpeed();
}
function updateGroup(r,commands){
 if(updating)return;
 syncBattleSpeed();
 if(!r){if(profile.tombParty)exitGroup();return;}
 const world=globalThis.RemnantWorld;
 if(r.boss?world.MINIBOSSES[r.dungeon]?.id!==r.boss:world.ZONES[r.dungeon]?.dungeon?.total!==r.total)return;
 if(partyFight?.loading){
  if(r.phase==='battle'&&r.fight===partyFight.id){
   checkPartyLoading(r);
   return;
  }
  partyFight.loading.stopIntro?.();
  battleTransition=false;$('#battle-loading').hidden=true;
  partyFight=null;epoch++;ended=true;encounterContext=null;battleLaunched=false;
  menus.show('exploration');exploration.setVisible(true);
  notify('Chưa đủ người tải xong hoặc đã hết giờ. Hãy chọn lại bãi quái.');
 }
 if(r.phase==='lobby'){
  partyProfiles=[];
  if(r.boss&&profile.tombParty?.id===r.id){delete profile.tombParty;saveProfile();}
  return;
 }
 if(battleTransition||applying||busy||cycleRunning)return;
 if(!partyProfiles.length){
  partyProfiles=r.members.map(m=>K.rivalFromSnapshot(m,1).profile);
  if(profile.tombParty?.id!==r.id)profile.tombParty={id:r.id,stage:0,used:[],...(r.boss?{bossZone:r.dungeon}:{})};
  menus.show('exploration');
 }
 const level=globalThis.RemnantParty.dungeonLevel(r);
 if(partyFight&&partyFight.id===r.fight&&(r.phase==='battle'||partyFight.result==null&&partyFight.at<commands.length)){
  const f=partyFight;
  if(f.result!=null){
   if(r.control)group.act('finish',{win:f.result,ver:f.at,fight:r.fight});
   return;
  }
  if(!battleLaunched||activeView!=='battle')return;
  const unit=currentOrder[turnIndex];if(!unit||!isControlled(unit))return;
  const actor=partyKey(unit);
  if(f.at<commands.length){
   if(f.at>=f.history)f.history=0;
   const cmd=commands[f.at++];
   if(cmd.actor===actor)applyPartyCommand(unit,cmd).catch(err=>{console.error(err);notify('Không thể thực hiện lệnh tổ đội.');});
   return;
  }
  if(r.control&&actor!==r.actor)group.act('turn',{actor,previous:r.actor,target:r.members[unit.seat].handle,ver:f.at,fight:r.fight});
  else if(r.control&&r.absent&&r.seconds>0)submitParty({type:'auto'});
  const ok=partyAllows();
  if(f.at>=f.history)f.history=0;
  if(ok&&f.announced!==actor){f.announced=actor;sound.cue('turn');}
  if(f.enabled!==ok){f.enabled=ok;setControlled(unit);renderUI();}
  return;
 }
 if(!r.boss)exploration.teamMap(r,level);
 const ledger=r.flow?.paid;
 while(profile.tombParty.stage<(ledger?.length??r.stage)){
  const e=partyEncounter(r,ledger?.[profile.tombParty.stage]??profile.tombParty.stage),loot=partyAward(e);
  renderBattleLoot(loot.drops);$('#result-text').textContent='+'+e.reward+' XP · +'+loot.coins+' Relz · Chiến lợi phẩm cá nhân';
  notify(e.name+' · +'+e.reward+' XP · +'+loot.coins+' Relz');
 }
 if(r.phase==='map'){
  if(profile.pendingDungeon?.room===r.id){delete profile.pendingDungeon;saveProfile();}
  if(partyFight){
   if(r.boss&&!r.stage)$('#result-text').textContent='Chưa hạ được Boss. Hãy thử lại cùng đồng đội.';
   if(ledger&&ledger.length===partyFight.prior)$('#result-text').textContent=r.flow.expired?'Hết 10 phút. Hãy hạ lại hai đội bảo vệ.':partyFight.result?'Đã hạ nhóm bảo vệ. Phần thưởng mỗi chốt chỉ nhận một lần.':'Hãy thử lại.';
   if(!ended){epoch++;cycleRunning=false;busy=false;ended=true;presentResult(r.stage>partyFight.stage?'win':'loss');}
   partyFight=null;$('#next-battle').hidden=false;$('#next-battle').disabled=false;
   $('#again').hidden=true;$('#restart').hidden=true;menus.refresh();
  }else if(r.boss&&!encounterContext&&document.querySelector('#party-lobby')?.open===false)group.open();
  return;
 }
 if(r.phase==='battle'){
  if(encounterContext){partyFight=null;ended=true;returnExploration();}
  if(r.balanceSnapshot)B.pin(r.balanceSnapshot);
  partyFight={id:r.fight,history:r.ver||0,prior:ledger?.length,stage:r.stage,at:0,enabled:false};
  partySeed=(r.seed^Math.imul(r.fight,2654435761))>>>0;summonSerial=0;
  encounterContext=partyEncounter(r,r.flow?.target??r.stage);battleLaunched=false;init();showBattleLoading(()=>menus.show('battle'));
 }
}
function partyKey(unit){return unit.seat+':'+round+':'+unit.id;}
function turnDeadline(){
 if(!battleLaunched||ended||!hero)return 0;
 if(automaticTurn||!partyFight)return localTurnDeadline;
 const owner=currentOrder[turnIndex];
 if(!owner||turn!==owner.id)return 0;
 const r=group.room;
 if(!r||r.fight!==partyFight.id||r.actor!==partyKey(owner)||r.ver!==partyFight.at)return 0;
 return r.turnDeadline|| (r.seconds>0?r.now+r.seconds*1000:0);
}
function tickTurnTimer(){
 const until=turnDeadline(),timer=$('#turn-timer');
 if(!until){if(!timer.hidden)timer.hidden=true;return;}
 const left=Math.max(0,Math.ceil((until-globalThis.RemnantClock.now())/1000));
 timer.hidden=false;
 const label=(automaticTurn?'AI · ':'')+left+'s';
 if(timer.textContent!==label){
  timer.classList.toggle('ai-turn',automaticTurn);
  timer.setAttribute('aria-label',automaticTurn?'Thời gian hành động còn lại của AI':'Thời gian hành động còn lại');
  if(!automaticTurn&&left>0&&left<=5&&(!partyFight||group.mine))sound.cue('tick');
  timer.textContent=label;
  timer.classList.toggle('urgent',left<=5);
 }
 if(!left&&!automaticTurn&&!partyFight&&!busy&&!cycleRunning&&!battleTransition){
  // Inspecting a companion changes the selection, never the owner of this turn.
  const owner=currentOrder[turnIndex];
  if(owner?.id!==turn||!isControlled(owner))return;
  if(hero!==owner)setControlled(owner);
  endTurn(false,true);
 }
}
setInterval(tickTurnTimer,200);
globalThis.RemnantClock.onBackground(tickTurnTimer);
document.addEventListener('visibilitychange',tickTurnTimer);
function partyAllows(){
 if(!partyFight)return !localTurnDeadline||localTurnDeadline>globalThis.RemnantClock.now();
 return applying||!!(group.mine&&turnDeadline()>globalThis.RemnantClock.now()&&group.room.seconds>0&&currentOrder[turnIndex]===hero&&group.room.members[hero.seat]?.self&&group.room.actor===partyKey(hero)&&partyFight.at===group.room.ver);
}
function submitParty(cmd){
 if(applying||busy||cycleRunning||ended)return;
 const f=partyFight;if(!f||(!partyAllows()&&cmd.type!=='auto'))return;
 group.act('play',{cmd,actor:partyKey(currentOrder[turnIndex]),ver:f.at,fight:f.id});
}
async function applyPartyCommand(unit,cmd){
 applying=true;
 try{
  setControlled(unit);
  if(cmd.type==='end')return await endTurn(true,cmd.timedOut===true);
  if(cmd.type==='cast'&&cmd.skill==='vent-valve')return operateValve(cmd.target,true);
  if(cmd.type==='auto'){
   const t=opponents(unit).sort((a,b)=>dist(unit,a)-dist(unit,b))[0];
   if(t&&canUse(skillBy('attack'))){
    if(!targetPending(skillBy('attack'),t).valid&&canUse(skillBy('move'))){
     const map=navigate(unit);let route=null,best=dist(unit,t);
     for(let i=0;i<map.costs.length;i++)if(map.costs[i]<=unit.move){
      const p={x:i%map.nx*STEP,y:Math.floor(i/map.nx)*STEP},gap=dist(p,t);
      if(gap<best){const path=routeTo(p,map);if(path&&path.length<=unit.move){route=path;best=gap;}}
     }
     if(route){mode='move';pending={route,valid:true,point:route.path.at(-1)};confirmOpen=true;await execute(true);}
    }
    if(!ended&&turn===unit.id&&canUse(skillBy('attack'))){mode='attack';pending=targetPending(skillBy(mode),t);confirmOpen=true;if(pending.valid)await execute(true);}
   }
   if(!ended&&turn===unit.id)await endTurn(true);
   return;
  }
  psychicSource=cmd.source==='anchor'?'anchor':'self';psychicForce=cmd.force==='pull'?'pull':'push';
  const skill=skillBy(cmd.skill);if(!skill||!canUse(skill))return;
  const find=id=>units().find(a=>a.id===id),target=find(cmd.target);
  mode=skill.id;
  const p=cmd.point;
  if(!p||!Number.isFinite(p.x)||!Number.isFinite(p.y)||Math.abs(p.x)>40||Math.abs(p.y)>40)return;
  if(skill.swordMove)pending=Y.commandChoice(hero,p,combatContext);
  else if(mode==='move'){const route=routeTo(p,navigate(hero));if(!route||route.length>hero.move+.001)return;pending={kind:mode,point:p,route,valid:true};}
  else if(skill.kind==='self')pending=selfChoice(skill);
  else if(['enemy','corpse','buff'].includes(skill.kind)){
   if(!target)return;
   pending=targetPending(skill,target);
   if(skill.maxTargets&&Array.isArray(cmd.targets)){
    const targets=[...new Set(cmd.targets.map(find))];if(!targets.length||targets.length>skill.maxTargets||targets.some(a=>!a))return;
    pending.targets=targets;
   }
  }else pending=areaChoice(skill,p,target);
  pending=approachChoice(skill,pending);
  if(pending?.valid){confirmOpen=true;await execute(true);}
 }finally{applying=false;if(partyFight){partyFight.enabled=false;renderUI();}}
}

const companionUI=CP.createUI({profile:()=>profile,canEdit:()=>canEquip(),notify,changed(){saveProfile();if(!battleLaunched)init();menus.refresh();}});
const rankedUI=K.createUI({cloud,profile:()=>profile,save:saveProfile,notify,blocked:()=>travelBlockReason(),resume:resumeRanked,start:launchRanked,back:leaveRankedLobby});
const menus=globalThis.RemnantMenus.createMenus({cloud,profile:()=>profile,busy:()=>busy,canEdit:()=>canEquip(),notify,creator:showHome,
  canNavigate(next){if(group.room&&next==='ranked'){notify('Hãy rời đội trước khi ghép trận.');return false;}if(partyFight&&next!=='battle')return false;if(battleTransition)return false;if(next==='ranked'&&profile&&K.access(profile)){notify(K.access(profile));return false;}if(openingActive)return false;if(next==='exploration'&&encounterContext&&battleLaunched&&!ended){notify('Trận chiến đang diễn ra. Bấm Quay lại trận chiến để tiếp tục.');return false;}return true;},rankedOpened(){rankedUI.render();},inventoryOpened(){exploration?.bag();commerce?.inventory();},questsOpened(){questUI?.render();},companionsOpened(){companionUI.render();},
  viewChanged(next){cancelArenaPan();if(next!=='battle')leaveBattleFullscreen();if(next!=='ranked')rankedUI.close();questUI?.close();globalThis.RemnantUI.closeModal($('#battle-report'));if(['battle','exploration'].includes(next))lastAdventure=next;activeView=next;exploration?.setVisible(next==='exploration');
   if(next==='battle'||(battleLaunched&&!ended&&next!=='exploration'))sound.battleMusic(mainHero,encounterContext?.ranked);
   else sound.mapMusic(exploration?.zone);
   resetChoice();},enterBattle(){if(!battleLaunched){battleLaunched=true;currentOrder=R.rollInitiative(units(),fightRand);startEncounterEffects();turnIndex=0;turn=currentOrder[0].id;captureRanked(false);runTurnCycle(epoch);}else renderUI();},
  changed(kind){if(kind==='title'){saveProfile();return;}if(kind==='skill')sound.cue('learn');saveProfile();if(kind==='class-change'){const cls=CLASSES[profile.classId];Object.assign(mainHero,{classId:profile.classId,role:cls.role,icon:cls.icon,buffs:{},statuses:{},shield:0,turnMoveBonus:0});mainHero.cooldowns={};if(hero===mainHero)cooldowns=mainHero.cooldowns;traps=[];zones=[];selected=null;}refreshHeroStats();buildSkills();resetChoice();}
});
const checkIn=globalThis.RemnantCheckIn.create({
 cloud,current:()=>profile||homeChoice?.character,
 blocked:()=>updating||playingTest||openingActive||globalThis.RemnantMemories.active||battleTransition||partyFight||busy||
  (battleLaunched&&!ended)||(profile||homeChoice?.character)?.ranked?.current?.status==='active',
 refresh:p=>{if(profile===p)menus.refresh();}
});
let openingGift=false;
async function useGift(id,quantity=1){
 const gifts=globalThis.RemnantCheckIn,p=profile;
 if(!p||!gifts.amount(p,id))return;
 if(!canEquip())return notify('Hãy kết thúc trận hoặc bỏ sẵn sàng trước khi dùng vật phẩm.');
 if(id==='rename'){
  if(group.room)return notify('Hãy rời tổ đội trước khi đổi tên.');
  const dialog=document.createElement('dialog');
  dialog.id='rename-card';
  dialog.innerHTML='<form><h2>Đổi tên nhân vật</h2><p>Tiêu hao 1 Thẻ Đổi Tên và tạo mã # mới.</p><input required placeholder="Tên mới" aria-label="Tên mới"><p role="alert"></p><button type="button">Hủy</button> <button class="primary">Đổi tên</button></form>';
  document.body.append(dialog);
  const form=dialog.querySelector('form'),error=form.querySelector('[role=alert]');
  dialog.onclose=()=>dialog.remove();
  dialog.onkeydown=e=>e.stopPropagation();
  dialog.oncancel=e=>{if(form.inert)e.preventDefault();};
  form.querySelector('button').onclick=()=>dialog.close();
  form.onsubmit=async e=>{
   e.preventDefault();
   const name=normalizeName(form.querySelector('input').value);
   if(!validName(name)||name===p.name)return error.textContent='Chọn tên mới hợp lệ từ 2 đến 24 ký tự.';
   if(!cloud?.active||profile!==p||!canEquip()||group.room||!gifts.amount(p,id))return error.textContent='Chưa thể đổi tên lúc này.';
   form.inert=true;error.textContent='Đang cập nhật…';
   let handle;
   try{handle=await cloud.rename(p,name);}
   catch{form.inert=false;error.textContent='Chưa xác nhận được tên mới. Hãy kiểm tra đồng bộ trước khi thử lại.';return;}
   dialog.close();
   if(mainHero)mainHero.name=name;
   menus.friends.renamed(handle);menus.refresh();commerce.inventory();notify('Tên mới · '+handle);
  };
  dialog.showModal();return;
 }
 if(id==='reset'){
  if(!P.spentPoints(p))return notify('Chưa có điểm kỹ năng đã cộng.');
  if(!confirm('Dùng 1 Đá Tẩy Tuỷ để hoàn toàn bộ điểm kỹ năng nhân vật và gỡ các kỹ năng đang mang?'))return;
  if(!P.resetSkills(p,'stone'))return;
  refreshHeroStats();buildSkills();resetChoice();notify('Đã hoàn toàn bộ điểm kỹ năng.');
 }else{
  if(openingGift||updating||!Number.isInteger(quantity)||quantity<1||quantity>gifts.openLimit(p,id))return;
  openingGift=true;
  try{
   const prizes=p.testServer?Array.from({length:quantity},()=>gifts.rollPrize(p,id)):await cloud.prize(p,id,quantity);
   if(updating||profile!==p||!canEquip())return;
   const rows=gifts.applyPrizes(p,id,quantity,prizes);
   if(!rows)return notify('Chưa thể nhận đủ quà. Hãy kiểm tra số lượng trong túi.');
   saveProfile();menus.refresh();commerce.inventory();
   if(!p.testServer&&!await cloud.flush())return notify('Đang chờ máy chủ xác nhận phần thưởng.');
   if(profile!==p)return;
   sound.cue(id==='chest'?'chestDivine':'pickup');
   gifts.showPrizes(id,quantity,rows);
  }catch(err){console.error(err);notify('Chưa thể xác nhận quà. Thử lại khi kết nối ổn định.');}
  finally{openingGift=false;}
  return;
 }
 saveProfile();menus.refresh();commerce.inventory();
}
commerce=E.createUI({useGift,toggleEquipment:menus.toggleEquipment,profile:()=>profile,canEdit:()=>canEquip(),recallReason:travelBlockReason,recallStone:useRecallStone,openTestTeleport,openCompanions:()=>menus.show('companions'),openEquipment:id=>menus.openEquipment(id),changed(kind){saveProfile();if(kind==='equipment')refreshHeroStats();buildSkills();resetChoice();menus.refresh();}});
questUI=Q.createUI({profile:()=>profile,notify,
 playMemory(id,afterReward){
  if(!profile||profile.quests.entries[id]?.status!=='completed'||updating||battleTransition||partyFight||battleLaunched&&!ended){
   if(!afterReward)notify('Kết thúc trận đấu để xem hồi ức.');
   return;
  }
  globalThis.RemnantMemories.play(id,afterReward,()=>notify('Chưa tải được phim. Hãy mở Hồi ức để thử lại.'));
 },
 async confirmTime(){
  if(!cloud?.active)return;
  saveProfile();
  if(!await cloud.flush())throw Error('save');
  await cloud.syncTime();
 },
 beforeReward(){if(cloud?.active)cloud.save(profile,true);},
 flushDaily:()=>cloud?.active?cloud.flush():Promise.resolve(true),
 changed(){saveProfile();menus.refresh();},reward(rewards,questId){let weaponId;if(rewards.some(r=>r.type==='relz'&&r.amount>0))sound.cue('coins');for(const reward of rewards){if(reward.type==='relz')profile.relz=Math.min(E.MAX_RELZ,profile.relz+reward.amount);else if(reward.type==='item')profile.consumables[reward.id]=Math.min(1e9,(profile.consumables[reward.id]||0)+reward.amount);else if(reward.type==='material')E.grantLoot(profile,[{kind:'material',id:reward.id,amount:reward.amount}]);else if(reward.type==='companionToken')E.awardStarterToken(profile);else if(reward.type==='scroll')E.addScrolls(profile,reward.id,reward.amount);else if(reward.type==='gear'){
   const [id]=E.grantLoot(profile,[{kind:'gear',id:reward.id,amount:reward.amount}]);
   if(questId==='duty-arm')weaponId=id;
  }}
  if(weaponId&&rewards.some(r=>r.type==='companionToken'))tutorial.recruit(weaponId,rewards.find(r=>r.type==='scroll'&&r.id==='knowledge-scroll-1')?.amount||0);
  gainXP(rewards.filter(r=>r.type==='xp').reduce((n,r)=>n+r.amount,0));refreshHeroStats();buildSkills();menus.refresh();}});
exploration=globalThis.RemnantExplorer.create({party:group,clockServer:cloud,profile:()=>profile,travelReason:travelBlockReason,stats:()=>P.characterStats(profile),save:saveProfile,notify,inventory:()=>menus.show('inventory'),quest:(id,options)=>questUI.open(id,options),shop:(host,back,exit,vendor)=>commerce.shop(host,back,exit,vendor),tombExchange:(host,back,exit)=>commerce.tombExchange(host,back,exit),crafting:(host,back,exit,vendor)=>commerce.crafting(host,back,exit,vendor),enhancement:commerce.enhancement,preparation:(host,kind,back,exit,npc)=>commerce.preparation(host,kind,back,exit,npc),training:(host,back,trainer)=>companionUI.training(host,back,trainer),disassembly:(host,back,exit,vendor)=>commerce.disassembly(host,back,exit,vendor),inventoryChanged(){if(activeView==='inventory'){exploration.bag();commerce.inventory();}},ranked:()=>menus.show('ranked'),fight:launchEncounter});
function travelBlockReason(){if(group.room)return 'Hãy rời tổ đội trước khi dịch chuyển.';return battleTransition?'Đang chuẩn bị giao tranh.':!profile?'Chưa có nhân vật.':openingActive?'Hãy hoàn thành phần mở đầu.':busy||battleLaunched&&!ended?'Chỉ dùng ngoài chiến đấu.':'';}
function openTestTeleport(){if(profile?.testServer!==true)return false;const reason=travelBlockReason();if(reason){notify(reason);return false;}menus.show('exploration');return exploration.showTestLocations(id=>{if(!exploration.testTeleport(id))return;if(battleLaunched){encounterContext=null;battleLaunched=false;epoch++;init();}menus.show('exploration');menus.refresh();notify('Đã tới '+globalThis.RemnantWorld.ZONES[id].name+'.');});}
function useRecallStone(){const reason=travelBlockReason();if(reason){notify(reason);return false;}if(!exploration.recall())return false;if(battleLaunched){encounterContext=null;battleLaunched=false;epoch++;init();}menus.show('exploration');menus.refresh();return true;}
function arenaMatch(){return encounterContext?.ranked?profile?.ranked?.current:null;}
function battleProfile(){if(partyFight)return partyProfiles[hero?.seat??0];return arenaMatch()?.player||profile;}
function captureRanked(turnStarted=true){
 const m=arenaMatch();if(!m||ended)return;
 const clean=unit=>{const out={...unit};for(const key of ['fxCast','fxClassCue','walk','hit','fxLeapHeight','fxMoveStart','fxMoveStop','fxMoveStopGait','fxRobinRush','fxForcedMove','fxHoundArrival','fxHoundExit','samairaMotion','wrathMotion','zagMotion','zagCasting'])delete out[key];return out;};
 m.snapshot=JSON.parse(JSON.stringify({mainHero:clean(mainHero),allies:allies.map(clean),enemies:enemies.map(clean),order:currentOrder.map(a=>a.id),turnIndex,round,turn,turnStarted,turnDeadline:turnStarted?localTurnDeadline:null,traps,zones:zones.map(z=>({...z,visited:[...z.visited]})),totals:[...battleTotals],summonSerial,itemUses:{...K.consumableUses(m)},rivalItemUses:{...K.consumableUses(m,true)},medicineUses:m.medicineUses||0,rivalMedicineUses:m.rivalMedicineUses||0,foodUses:m.foodUses||0,rivalFoodUses:m.rivalFoodUses||0}));
 saveProfile();
}
function resumeRanked(){if(!arenaMatch()){launchRanked();return;}menus.show('battle');}
function launchRanked(){
 if(battleTransition)return;const m=K.normalize(profile).current;if(m?.status!=='active')return;
 encounterContext={ranked:true,id:m.id,name:'Đấu trường xếp hạng',zoneName:'ĐẤU TRƯỜNG TEBACIA',arenaId:'ranked-court'};
 battleLaunched=false;init();
 const snap=m.snapshot;
 if(snap){
  mainHero=snap.mainHero;allies=snap.allies;enemies=snap.enemies;
  battleHonors=achievements.battleHonors(mainHero,allies,enemies,CP.normalize(m.player||profile).activeId,null,true);
  for(const u of units())Y.restoreActor(u,u.team===mainHero.team?m.player||profile:m.opponent.profile,combatContext);
  for(const u of units())C.restoreEffects(u);
  traps=snap.traps||[];zones=(snap.zones||[]).map(z=>({...z,visited:new Set(z.visited)}));
  currentOrder=snap.order.map(id=>units().find(u=>u.id===id)).filter(Boolean);turnIndex=snap.turnIndex;round=snap.round;turn=snap.turn;
  summonSerial=snap.summonSerial||0;battleTotals.clear();for(const [id,data]of snap.totals||[])battleTotals.set(id,data);
  if(!m.itemUses&&snap.itemUses)m.itemUses={...snap.itemUses};if(!m.rivalItemUses&&snap.rivalItemUses)m.rivalItemUses={...snap.rivalItemUses};m.medicineUses=snap.medicineUses||0;m.rivalMedicineUses=snap.rivalMedicineUses||0;m.foodUses=snap.foodUses||0;m.rivalFoodUses=snap.rivalFoodUses||0;
  battleLaunched=true;const actor=currentOrder[turnIndex];setControlled(actor&&isControlled(actor)?actor:mainHero);
  if(snap.turnStarted)localTurnDeadline=snap.turnDeadline||globalThis.RemnantClock.now()+TURN_MS;
  showBattleLoading(()=>{menus.show('battle');if(!snap.turnStarted)runTurnCycle(epoch);});
 }else showBattleLoading(()=>menus.show('battle'));
}
function loadingRoster(list,enemy){
 const rows=list.map(unit=>({unit})),paired=new Set();
 for(const companion of list.filter(u=>u.companionId&&!u.summonerId)){
  const owner=rows.find(({unit})=>!unit.companionId&&!unit.summonerId&&
   (partyFight?unit.seat===companion.seat:unit===list[0]));
  if(owner&&!owner.partner){owner.partner=companion;paired.add(companion);}
 }
 function person(unit){
  const role=unit.companionId?'Đồng hành':unit.classId||(unit.rank==='miniboss'?'Boss':'Đối thủ');
  return `<div class="loading-person" data-loading-unit="${escapeHTML(unit.id)}"><span class="battle-loading-avatar">${globalThis.RemnantActors.combatPortrait(unit)}</span><div class="battle-loading-unit-copy"><b>${escapeHTML(unit.name)}</b><small>Lv.${unit.level} · ${escapeHTML(role)}</small></div></div>`;
 }
 return rows.filter(({unit})=>!paired.has(unit)).map(({unit,partner})=>
  `<article class="battle-loading-unit ${enemy?'battle-loading-opponent':''} ${partner?'loading-pair':''}">${person(unit)}${partner?person(partner):''}</article>`).join('');
}
function checkPartyLoading(room){
 const f=partyFight,loading=f?.loading;
 if(!loading||room?.fight!==f.id||room.phase!=='battle')return;
 if(!room.loadingUntil&&loading.ready){
  delete f.loading;
  loading.enter();
  return;
 }
 const count=room.members.filter(m=>m.loaded).length;
 const remaining=Math.max(0,Math.ceil((room.loadingUntil-room.now)/1000));
 const status=loading.failed?'Không tải được tài nguyên. Hãy tải lại trang.':loading.ready?'Chờ tổ đội':loading.intro?'Đang tải cảnh giới thiệu':'Đang tải chiến trường';
 $('#battle-loading-status').textContent=room.loadingUntil?`${status} · ${count}/${room.members.length} đã tải xong · ${remaining}s`:status;
 if(loading.ready&&room.loadingUntil>room.now&&(!room.members.some(m=>m.self&&m.loaded)||count===room.members.length))
  group.act('loaded',{fight:f.id});
}
async function preparePartyBattle(overlay,token,scene){
 const loading=partyFight.loading;
 const valid=()=>token===epoch&&partyFight?.loading===loading&&battleTransition;
 const images=new Set(overlay.querySelectorAll('img'));
 const keys=arena.textures|| (arena.theme==='tower'?['tower','tower-gate']:arena.id==='orven-court'?['orven-court','orven-sea','orven-lamp','orven-wreck']:arena.id==='stone-court'?['stone-court','stone-crags']:[]);
 for(const img of globalThis.RemnantTextures.world(keys))if(img)images.add(img);
 for(const u of units()){
  const sheet=globalThis.RemnantSouthFX.sheetFor(u)||globalThis.RemnantActors.identity(u).sheet;
  const img=globalThis.RemnantTextures.get('actor-texture-'+sheet);
  if(img)images.add(img);
 }
 const urls=new Set();
 for(const el of overlay.querySelectorAll('.battle-loading-avatar *')){
  if(el.localName==='image')urls.add(el.getAttribute('href'));
  for(const m of getComputedStyle(el).backgroundImage.matchAll(/url\("([^"]+)"\)/g))urls.add(m[1]);
 }
 for(const url of urls)if(url){const img=new Image();img.src=url;images.add(img);}
 try{
  async function decode(img){
   for(let attempt=0;valid();attempt++){
    try{await img.decode();return;}
    catch(error){
     if(performance.now()-loading.started>80000)throw error;
     $('#battle-loading-status').textContent='Đang thử tải lại tài nguyên…';
     await new Promise(done=>setTimeout(done,Math.min(4000,500*2**attempt)));
     if(valid()&&navigator.onLine!==false&&!img.naturalWidth&&img.complete)img.src=img.src;
    }
   }
  }
  const filmReady=scene?globalThis.RemnantMemories.prepare(scene.key,decode):true;
  await Promise.all([document.fonts.ready,...Array.from(images,decode),new Promise(done=>actionFrame(done,1400))]);
  if(!(await filmReady))throw Error('Boss film unavailable');
  while(valid()&&!terrain.artReady&&performance.now()-loading.started<85000){
   buildTerrain();
   if(!terrain.artReady)await new Promise(done=>actionFrame(done,400));
  }
  if(token!==epoch)return;
  if(!terrain.artReady)throw Error('Arena unavailable');
  await new Promise(done=>actionFrame(()=>actionFrame(done)));
  if(!valid())return;
  // 'loaded' is the server barrier for turn 1. Never acknowledge a running intro.
  if(scene){
   loading.stopIntro=()=>globalThis.RemnantMemories.stop();
   showBossIntro(scene,valid,()=>{
    loading.ready=true;
    checkPartyLoading(group.room);
   },()=>{loading.failed=true;checkPartyLoading(group.room);});
   return;
  }
  loading.ready=true;
 }catch{loading.failed=true;}
 if(valid())checkPartyLoading(group.room);
}
function encounterBoss(){
 const e=encounterContext;
 if(!e||e.ranked)return null;
 if(e.tower)return e.tombStage===3?enemies[0]:null;
 if(e.miniboss)return enemies.find(u=>u.rank==='miniboss')||enemies[0];
 const id=e.tomb&&globalThis.RemnantWorld.ZONES[e.zoneId]?.dungeon?.boss;
 return id&&enemies.find(u=>(u.dungeonType||u.foeType)===id);
}
function showBossIntro(scene,valid,finish,failed){
 globalThis.RemnantMemories.play(scene.key,null,()=>{if(valid())failed();},reason=>{
  if(!valid())return;
  if(reason==='complete'&&globalThis.RemnantBossIntro.remember(profile,scene.id))saveProfile();
  finish();
 },scene);
}
function showBattleLoading(continueBattle){
 if(arena.theme==='south-outskirts')globalThis.RemnantTextures.world(arena.id==='stone-court'?[arena.id,'stone-crags']:[arena.id]);
 sound.prepareBattleMusic(mainHero,encounterContext?.ranked);
 for(const unit of units()){
  if(unit.beacon)continue;
  if(unit.foeType==='orven')globalThis.RemnantTextures.world(['coast-motion-orven','orven-court','orven-lamp','orven-sea','orven-wreck']);
  else if(globalThis.RemnantCoastFX.has(unit)){
   globalThis.RemnantTextures.world([globalThis.RemnantCoastMotion.pack(unit).sheet,'coast-skills','coast-court','coast-faces']);
  }else globalThis.RemnantTextures.get('actor-texture-'+(globalThis.RemnantSouthFX.sheetFor(unit)||globalThis.RemnantActors.identity(unit).sheet));
 }
 globalThis.RemnantTextures.get('actor-texture-effects');
 const overlay=$('#battle-loading'),token=epoch;
 $('#battle-loading-status').textContent='Đang tiến vào chiến trường…';
 $('#battle-loading-map').textContent=encounterContext?.zoneName||arena.name;$('#battle-loading-arena').textContent=arena.name;
 $('#battle-loading-party').innerHTML=loadingRoster([mainHero,...allies],false);$('#battle-loading-opponents').innerHTML=loadingRoster(enemies,true);
 checkIn?.close();globalThis.RemnantUI.announcePopup('battle-loading');exploration.setVisible(false);rankedUI.close();battleTransition=true;overlay.hidden=false;overlay.focus({preventScroll:true});
 // Rejoining a live fight or an already acknowledged seat must not replay the intro.
 const replay=partyFight&&(!group.room?.loadingUntil||partyFight.history||group.room.actor||group.room.members.some(m=>m.self&&m.loaded));
 const boss=!replay&&encounterBoss();
 const scene=boss&&globalThis.RemnantBossIntro.encounter(boss,encounterContext.zoneName,profile,!!partyFight);
 let entered=false;
 const valid=()=>!entered&&token===epoch&&battleTransition;
 const enter=()=>{
  if(!valid())return;
  entered=true;overlay.hidden=true;
  battleTransition=false;continueBattle();
  if(mobileCombat.matches)requestAnimationFrame(frameMobileBattle);
  field.focus({preventScroll:true});
 };
 if(partyFight){
  partyFight.loading={enter,ready:false,intro:!!scene,started:performance.now()};
  checkPartyLoading(group.room);
  preparePartyBattle(overlay,token,scene);
 }else{
  if(scene)globalThis.RemnantMemories.prepare(scene.key);
  const start=()=>{
   if(!valid())return;
   if(!scene)return enter();
   showBossIntro(scene,valid,enter,()=>{
    // A failed download is neither a viewed intro nor a lost fight.
    battleTransition=false;overlay.hidden=true;leaveBattle();
    notify('Chưa tải được phim giới thiệu. Hãy thử lại khi kết nối ổn định.');
   });
  };
  actionFrame(()=>actionFrame(()=>actionFrame(start,1400)));
 }
}
function filmControl(event){
 return globalThis.RemnantMemories.active&&$('#memory-film').contains(event.target);
}
document.addEventListener('keydown',event=>{if(!battleTransition||filmControl(event))return;event.preventDefault();event.stopImmediatePropagation();},true);
document.addEventListener('click',event=>{if(battleTransition&&!filmControl(event)&&!$('#battle-loading').contains(event.target)){event.preventDefault();event.stopImmediatePropagation();}},true);
function finishRanked(outcome){globalThis.RemnantZagreus.cleanup(combatContext);
 if(ended||!arenaMatch())return;
 const alive=[mainHero,...allies.filter(a=>a.controllable&&!a.sativaReanimated)],dominance=outcome==='win'?alive.reduce((n,a)=>n+Math.max(0,a.hp)/a.maxhp,0)/alive.length*.1:0;
 if(cloud?.active&&cloud.season&&globalThis.RemnantClock.now()>=cloud.season.deadline){
  profile.relz=Math.min(E.MAX_RELZ,profile.relz+arenaMatch().stake);
  profile.ranked.current=null;
  ended=true;saveProfile();returnRanked();notify('Mùa giải đã kết thúc. Đã hoàn tiền cọc.');return;
 }
 const match=arenaMatch(),usedMedicine=Object.entries(K.consumableUses(match)).some(([id,n])=>n>0&&!E.ITEMS[id]?.food);
 const result=K.settle(profile,outcome,dominance);if(!result)return;
 achievements.settleBattle(profile,battleHonors,outcome==='win');
 if(outcome==='win')achievements.victory(profile,mainHero,match.opponent.profile.level,usedMedicine);
 if(result.payout)sound.cue('coins');if(outcome!=='draw')sound.cue(outcome);
 epoch++;ended=true;queueMicrotask(()=>{applyBalance();cloud?.checkBalance();});globalThis.RemnantZagreus.cleanup(combatContext);globalThis.RemnantSativa.cleanup(combatContext);busy=false;cycleRunning=false;mode=null;pending=null;confirmOpen=false;
 presentResult(outcome);
 $('#result-text').textContent=(result.placement?`Phân hạng ${result.placementCount}/3${result.placementCount===3?' · '+K.rankAt(result.rating).label:''}`:`${result.delta>0?'+':''}${result.delta} điểm · ${K.rankAt(result.rating).label}`)+` · Nhận ${E.format(result.payout)} Relz${result.payout?' (gồm tiền hoàn cọc)':''}.`;
 $('#next-battle').hidden=false;$('#next-battle').textContent='Về Đấu trường →';$('#again').hidden=true;$('#restart').hidden=true;renderBattleLoot([]);saveProfile();if(cloud?.active)cloud.flush();menus.refresh();renderUI();
}
function returnRanked(){epoch++;busy=false;cycleRunning=false;encounterContext=null;battleLaunched=false;lastAdventure='exploration';init();menus.show('ranked');}
function leaveRankedLobby(){const reason=travelBlockReason();if(reason){notify(reason);return false;}rankedUI.close();if(encounterContext?.ranked){encounterContext=null;battleLaunched=false;epoch++;init();}menus.show('exploration');menus.refresh();return true;}
function launchEncounter(encounter){
 if(!profile)return false;
 if(battleTransition||busy||battleLaunched&&!ended&&encounterContext){notify(battleTransition?'Đang chuẩn bị giao tranh.':'Hãy kết thúc hoặc rời trận chiến hiện tại.');return false;}
 const world=globalThis.RemnantWorld,zone=exploration.zone,pack=zone?.encounters.find(e=>e.id===encounter.id);
 if(!pack||zone.id!==encounter.zoneId){notify('Bãi quái không còn ở bản đồ hiện tại.');return false;}
 const access=world.zoneAccess(profile,zone.id);
 if(!access.allowed&&profile.testServer!==true){notify(access.reason);return false;}
 const admittedAt=globalThis.RemnantClock.now();
 if(pack.availableAt&&!pack.availableAt(admittedAt)){notify('Orven xuất hiện từ 19:00 đến trước 07:00.');return false;}
 if(!world.encounterAvailable(exploration.state,zone.id,pack,admittedAt)){notify(pack.miniboss?'Miniboss đang hồi sinh.':'Bãi quái này chưa thể giao chiến.');return false;}
 if(group.room){
  if(group.running&&group.room.leader&&zone.dungeon&&(zone.dungeon.flow||pack.tombStage===group.room.stage)&&group.room.phase==='map'){
   group.act('fight_request',{stage:pack.tombStage,fight:group.room.fight});return true;
  }
  notify(group.room.boss?'Hãy mở phòng đội để sẵn sàng đánh Boss.':'Chỉ trưởng nhóm có thể chọn chốt trong phụ bản tổ đội.');return false;
 }
 encounterContext={...world.encounterForLevel(zone,pack,profile.level),admittedAt,tomb:!!zone.dungeon,zoneId:zone.id,zoneName:zone.name,arenaId:pack.arenaId||(pack.members.some(m=>m.type===zone.dungeon?.boss)&&zone.dungeon?.bossArena||A.chooseForZone(zone.id))};
 if(cloud?.active){
  profile.rewardFight={id:pack.id,levels:encounterContext.members.map(m=>m.level)};
  saveProfile();
 }
 battleLaunched=false;init();showBattleLoading(()=>menus.show('battle'));return true;
}
function restartBattle(){if(encounterContext?.party)return;if(!profile)return;
 if(encounterContext?.tower){
  if(exploration.zone.id!==Tower.id||!globalThis.RemnantWorld.encounterAvailable(exploration.state,Tower.id,encounterContext))return;
  if(cloud?.active&&!profile.rewardFight){
   profile.rewardFight={id:encounterContext.id,levels:encounterContext.members.map(m=>m.level)};saveProfile();
  }
 }
 if(encounterContext?.ranked)return notify('Trận xếp hạng không thể chơi lại.');if(encounterContext?.miniboss&&!globalThis.RemnantWorld.encounterAvailable(exploration.state,encounterContext.zoneId,encounterContext)){const closed=encounterContext.availableAt&&!encounterContext.availableAt(globalThis.RemnantClock.now());returnExploration();notify(closed?'Orven chỉ xuất hiện từ 19:00 đến trước 07:00.':'Miniboss đang hồi sinh.');return;}init();sound.battleMusic(mainHero,false);notify('Đã bắt đầu lại giao tranh.');}
function leaveBattle(){if(profile?.rewardFight){delete profile.rewardFight;saveProfile();}if(encounterContext?.party){group.open();return;}if(profile?.pendingDungeon){delete profile.pendingDungeon;saveProfile();}if(!profile)return;if(encounterContext?.ranked){if(!ended)finishRanked('loss');returnRanked();return;}epoch++;busy=false;cycleRunning=false;encounterContext=null;battleLaunched=false;init();menus.show('exploration');menus.refresh();notify('Đã rời chiến đấu. Không nhận phần thưởng.');}
function returnExploration(){if(partyFight)return;
 if(group.room?.boss&&group.room.phase==='map'&&ended)return group.act('leave');
 if(encounterContext?.ranked){if(ended)returnRanked();return;}if(!encounterContext||!ended||busy)return;encounterContext=null;battleLaunched=false;epoch++;init();menus.show('exploration');menus.refresh();}
function refreshHeroStats(){if(!mainHero||!profile)return;const stats=P.characterStats(profile),unit=mainHero,hp=unit.hp,mana=unit.mana,move=unit.move;Object.assign(unit,stats,{baseStats:{...stats},equipmentItems:P.equippedItems(profile),passives:{...stats.passiveFlags},maxhp:stats.health,maxMana:stats.energy,hp:battleLaunched?Math.min(hp,stats.health):stats.health,mana:battleLaunched?Math.min(mana,stats.energy):stats.energy,baseMove:stats.speed,maxMove:stats.speed,move:battleLaunched?Math.min(move,stats.speed):stats.speed});if(!battleLaunched)currentOrder=turnOrder(units());}
function relocate(unit,point){const from={x:unit.x,y:unit.y};Object.assign(unit,point);if(bossField)BossField.touch(bossField,unit,combatContext);globalThis.RemnantIrisha.syncAura(units());globalThis.RemnantRobin.motion(unit,from,point,combatContext);M.sync(combatContext);globalThis.RemnantBruno.sync(combatContext);}
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const Tower=globalThis.RemnantTower;
const BossField=globalThis.RemnantBossField,Hydro=globalThis.RemnantHydraulics;
const valveHUD=document.createElement('div');
valveHUD.id='valve-hud';valveHUD.hidden=true;
valveHUD.innerHTML='<span role="status"></span><button hidden type="button">Vặn van · Bonus Action</button>';
field.append(valveHUD);
const valveButton=valveHUD.querySelector('button');
valveButton.onclick=()=>operateValve(bossField?.active?.id);
function operateValve(id,replay=false){
 const v=bossField?.active;
 if(!v||v.id!==id||!battleLaunched||busy||ended||turn!==hero?.id||!isControlled(hero)||!partyAllows()||!Hydro.canVent(bossField,hero,v))return;
 if(partyFight&&!replay)return submitParty({type:'cast',skill:'vent-valve',target:id});
 if(!Hydro.vent(bossField,hero,v,combatContext))return;
 started=true;resetChoice();
}
function renderValveHUD(){
 const v=bossField?.active;
 valveHUD.hidden=!v||bossField.boss.hp<=0||ended;
 if(valveHUD.hidden)return;
 const next=3-bossField.round%3,warning=v.pressure>=70;
 valveHUD.dataset.hot=String(warning);
 const label=v.name+' · '+v.pressure+'% · '+(warning?'Nổ sau ':'Tăng sau ')+next+' vòng';
 const text=valveHUD.firstElementChild;
 if(text.textContent!==label)text.textContent=label;
 valveButton.hidden=busy||turn!==hero.id||!partyAllows()||!isControlled(hero)||!Hydro.canVent(bossField,hero,v);
}
let unitHoverId=null,beacon=null,rockfall=null,tower=null,bossField=null;
function startEncounterEffects(){
 if(encounterContext?.miniboss&&!encounterContext.tomb&&!encounterContext.ranked){
  bossField=BossField.create(enemies,MW,MH,combatContext);
 }
 C.beginBattle(units(),currentOrder,combatContext);
 tickBeacon();
}
async function tickRockfall(token){
 const field=rockfall;
 if(round%3===0&&field.zones.length){
  busy=true;
  field.fall={zones:field.zones,start:performance.now(),speed};
  if(liveAudio())sound.cue('fallWhoosh',null,speed);
  renderUI();
  await delay(480);
  if(token!==epoch||ended)return;
  field.fall.impact=performance.now();
 }
 const contacts=globalThis.RemnantRockfall.advance(field,round,combatContext);
 if(contacts){
  field.fall.contacts=contacts;
  if(liveAudio())sound.cue('fallImpact',contacts,speed);
  renderUI();
  await delay(560);
 }else if(field.zones.length&&liveAudio())sound.cue('fallWarning');
}
function tickBeacon(){
 if(beacon&&enemies.some(u=>u.foeType==='orven'&&u.hp>0))globalThis.RemnantOrven.advance(beacon,round,combatContext);
}

const units=(includeTrapped=false)=>{
 const base=mainHero?[mainHero,...allies,...enemies,...Tower.objects(tower)].filter(a=>includeTrapped||!a.trappedUntil):[];
 if(bossField?.boss.hp>0)for(const s of bossField.valves||bossField.stones)if(s.hp>0)base.push(s);
 if(beacon?.hp>0&&base.some(u=>u.foeType==='orven'&&u.hp>0))base.push(beacon);
 for(const u of base)if(u.echoShell?.hp>0)base.push(u.echoShell);
 return base.some(u=>u.zagAnchors?.length)?[...base,...globalThis.RemnantZagreus.anchors(base)]:base;
},living=()=>units().filter(unit=>unit.team==='enemy'&&unit.hp>0);
const battleTotals=new Map();
function totalsFor(id){
 if(!battleTotals.has(id))battleTotals.set(id,{dealt:0,taken:0,healed:0});
 return battleTotals.get(id);
}
function recordBattleStats(type,{source,target,amount=0,absorbed=0,healer}){
 if(type==='damage'){
  const damage=amount+absorbed;
  const stats=totalsFor(target.id);stats.taken+=damage;stats.absorbed=(stats.absorbed||0)+absorbed;
  if(source?.id)totalsFor(source.id).dealt+=damage;
 }else if(type==='heal'||type==='revive')totalsFor((healer||source||target).id).healed+=amount;
}
const actionFrame=globalThis.RemnantClock.schedule;
const delay=ms=>new Promise(resolve=>actionFrame(resolve,ms/speed));
const escapeHTML=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
function notify(text){$('#toast').textContent=text;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2800);}
function log(text,important=false){logEntries.unshift({text,important,round});logEntries=logEntries.slice(0,40);$('#log').innerHTML=logEntries.map(entry=>`<div class="log-entry ${entry.important?'important':''}"><time>VÒNG ${String(entry.round).padStart(2,'0')}</time>${escapeHTML(entry.text)}</div>`).join('');}
function resourceIcon(type,available=true,tooltip=true){if(!['action','bonus'].includes(type))return '';const label=type==='action'?'Action':'Bonus Action';return `<span class="resource-icon ${type==='action'?'action-circle':'bonus-diamond'} ${available?'':'is-spent'}" role="img" aria-label="${label}" ${tooltip?`data-tooltip="${label}" data-tooltip-heading="Tài nguyên hành động"`:""}></span>`;}
function validName(value){return /^[\p{L}\p{N}][\p{L}\p{N}\p{M} _'-]{1,23}$/u.test(value);}
function normalizeName(value){return String(value||'').normalize('NFC').trim().replace(/\s+/g,' ');}
function normalizeProfile(value,{test=false}={}){if(!value||!Object.hasOwn(CLASSES,value.classId))return null;const name=normalizeName(value.name);if(!validName(name))return null;const {testServer,...stored}=value;return P.normalizeProgress({...stored,...(test?{testServer:true}:{}),name,xp:Math.max(0,Math.floor(Number(value.xp)||0))});}
function saveProfile(){
 if(updating||!profile)return;
 Q.normalize(profile);
 achievements.sync(profile);
 achievementBanners.collect(profile);
 if(playingTest){
  if(testUnlocked&&!cloud?.active)try{T.save(profile,localStorage);}catch{/* Test storage unavailable. */}
 }else if(cloud?.active)cloud.save(profile);
}
const energyDisplay=value=>Math.max(0,Math.floor(value||0));
function pretty(value){return Number(value.toFixed(2)).toString();}
function statMarkup(stats,cls,compact=false){
  const overrides=B.current.values['h/'+stats.classId];
  const growth=key=>overrides?.['growth.'+key]??cls.growth[key];
  const visible=compact?R.CREATION_STATS.map(key=>STAT_SCHEMA.find(([id])=>id===key)):STAT_SCHEMA;
  return `<div class="class-stat-grid ${compact?'compact-stats':'full-stats'}">${visible.map(([key,label,help])=>`<div data-tooltip="${help}" data-tooltip-heading="${label}" tabindex="0" data-tooltip-static><small>${label}</small><b>${P.formatStat(key,stats[key])}</b><span>${growth(key)?`+${growth(key)} / cấp`:key==='speed'?'Cố định theo class':key==='critDamage'?'Tổng khi chí mạng':key==='accuracy'||key==='evasion'?'Điểm đối kháng':'Chỉ số cơ bản'}</span></div>`).join('')}</div>`;
}
const creatorTreePreview=globalThis.RemnantMenus.createCreatorPreview();
const creationClasses=Object.keys(CLASSES);
const creationPanel=$('#creator-panel');
let pendingPainting=null;
function pickClass(id){
 if(id===creationClass)return;
 creationTestLevel=null;
 creationClass=id;
 renderClassCards();
}
for(const arrow of creationPanel.querySelectorAll('[data-step]')){
 arrow.onclick=()=>pickClass(creationClasses[(creationClasses.indexOf(creationClass)+Number(arrow.dataset.step)+creationClasses.length)%creationClasses.length]);
}
for(const button of creationPanel.querySelectorAll('[data-gender]')){
 button.onclick=()=>{creationGender=button.dataset.gender;renderClassCards();};
}
const creationTabs=creationPanel.querySelectorAll('.creation-tabs [aria-pressed]');
for(const tab of creationTabs)tab.onclick=()=>{
 for(const button of creationTabs){
  button.setAttribute('aria-pressed',String(button===tab));
  $('#'+button.getAttribute('aria-controls')).hidden=button!==tab;
 }
 if(!$('#creation-skills').hidden)renderClassCards();
};
$('#open-creator-tree').onclick=event=>creatorTreePreview.open({classId:creationClass,gender:creationGender},event.currentTarget);
$('#character-name').addEventListener('input',()=>{$('#character-error').textContent='';});
function paintCreationScene(){
 if(creationPanel.hidden)return;
 const motes=creationPanel.querySelector('.creation-motes');
 if(!motes.childElementCount){
  for(let i=0;i<26;i++){
   const mote=document.createElement('i');
   mote.style.cssText=`--x:${(i*43+5)%99}%;--y:${(i*61+9)%98}%;--time:${3+i%5}s;--delay:-${i*.39}s`;
   motes.append(mote);
  }
 }
 const stage=$('#creation-art'),key=creationClass.toLowerCase()+'-'+creationGender;
 if(stage.dataset.request===key)return;
 stage.dataset.request=key;
 const img=new Image();
 pendingPainting=img;
 const src=$('#creation-gallery').content.querySelector('[data-art="'+key+'"]').getAttribute('src');
 img.alt='';
 const show=()=>{
  if(pendingPainting!==img)return;
  pendingPainting=null;
  // Retain one backdrop while the incoming painting fades in.
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)stage.replaceChildren(img);
  else{
   if(stage.childElementCount>1)stage.firstElementChild.remove();
   stage.append(img);
   img.onanimationend=()=>img.previousElementSibling?.remove();
  }
 };
 img.onload=show;
 img.onerror=()=>{
  if(pendingPainting!==img)return;
  pendingPainting=null;
  delete stage.dataset.request;
  stage.innerHTML=globalThis.RemnantActors.portraitHTML({classId:creationClass,gender:creationGender});
 };
 img.src=src;
 creationPanel.dataset.hero=creationClass;
}
function renderClassCards(){
 const grid=$('#class-grid');
 if(grid.dataset.portraitGender!==creationGender){
  grid.dataset.portraitGender=creationGender;
  grid.innerHTML=creationClasses.map(id=>`<button type="button" data-class="${id}" aria-label="${id}, ${CLASSES[id].role}"><span class="creation-face">${globalThis.RemnantActors.portraitHTML({classId:id,gender:creationGender})}</span><strong>${id}</strong></button>`).join('');
  for(const button of grid.children)button.onclick=()=>pickClass(button.dataset.class);
 }
 for(const button of grid.children)button.setAttribute('aria-pressed',String(button.dataset.class===creationClass));
 for(const button of creationPanel.querySelectorAll('[data-gender]'))button.setAttribute('aria-pressed',String(button.dataset.gender===creationGender));
 $('#create-character').textContent=creatorTest?'Vào server thử nghiệm':'Bắt đầu hành trình';
 $('.local-save-note').textContent=creatorTest?`Cấp 1–${R.MAX_LEVEL} · Kho đồ dùng chung · Relz cố định 999,999,999. Thay cấp sẽ hoàn điểm kỹ năng.`:'Tiến trình sẽ tự động lưu vào tài khoản của bạn.';
 const cls=CLASSES[creationClass],level=creatorTest?(creationTestLevel??R.clampLevel(testProfiles()[creationClass]?.level)):1;
 $('#test-creation-level-control').hidden=!creatorTest;
 if(document.activeElement!==$('#test-creation-level'))$('#test-creation-level').value=level;
 paintCreationScene();
 $('#creation-title').textContent=creationClass;
 $('#creation-role').textContent=cls.role;
 $('.creation-branches').innerHTML=cls.branches.map(branch=>`<span>${branch}</span>`).join('');
 $('#creation-summary').innerHTML=`<strong>Lv.${level}</strong> ${cls.summary}. <span>${cls.weakness}</span>`;
 $('#creation-stats').innerHTML=statMarkup(statsFor(creationClass,level),cls,true);
 if($('#creation-skills').hidden)return;
 $('#creation-skills').innerHTML=`<b>${creatorTest?P.earnedSkillPoints({level})+' điểm kỹ năng theo cấp':'1 điểm kỹ năng khi khởi đầu'}</b>
  <p>${creatorTest?'Chọn học và gắn kỹ năng. Bản dựng thử được giữ khi đổi class.':'Chọn học một trong hai kỹ năng cấp 1. Kỹ năng bị động chỉ có tác dụng sau khi học.'}</p>
  <div class="starter-skills"><b>Có thể học ở cấp ${level}</b>${skillList(creationClass,level).filter(skill=>skill.level<=level).map(skill=>`<span>${R.skillIconHTML(skill)} ${skill.name}</span>`).join('')}</div>`;
}
function showCreator(){if(busy){notify('Hãy chờ hành động hiện tại kết thúc.');return;}if(!cloud?.active&&!testUnlocked)return;
 developer.hide();
 creatorTest=!cloud?.active;
 if(creatorTest&&!playingTest)$('#character-name').value='Nhân vật thử nghiệm';
 $('#character-screen').hidden=false;$('#character-screen').setAttribute('aria-label','Tạo nhân vật');$('#game-home').hidden=true;$('.creator-server-field').hidden=!creatorTest;creationPanel.hidden=false;$('#character-screen').scrollTop=0;$('#close-creator').hidden=false;$('#close-creator').textContent=creatorTest?'← Dashboard':'← Màn hình chính';$('#character-error').textContent='';if(profile&&playingTest===creatorTest){creationClass=profile.classId;creationGender=profile.gender;$('#character-name').value=profile.name;}renderClassCards();}

const openingPages=$('#opening-pages').content.children;
const openingScene=$('#opening-scene');
function lockOpeningUI(locked){for(const selector of ['.app-navigation','.topbar','#test-session-bar','#battle-return-bar','.exploration-topline'])$(selector)?.toggleAttribute('inert',locked);document.body.classList.toggle('opening-active',locked);exploration.setStoryLocked(locked);}
function renderOpening(){
 const index=profile.opening.index, page=openingPages[index].cloneNode(true);
 const img=new Image(), art=$('#opening-art');
 img.alt='';
 // Keep the previous painting visible until the browser can draw its replacement.
 img.onload=()=>{
  if(!openingActive||profile.opening.index!==index)return;
  const layer=document.createElement('div');
  layer.className='opening-painting';
  layer.dataset.page=index;
  layer.append(img);
  if(art.lastElementChild)art.replaceChildren(art.lastElementChild);
  art.append(layer);
  const previous=layer.previousElementSibling;
  if(previous){
   if(matchMedia('(prefers-reduced-motion: reduce)').matches)previous.remove();
   else layer.addEventListener('animationend',()=>previous.remove(),{once:true});
  }
 };
 img.onerror=()=>{if(openingActive&&profile.opening.index===index)art.replaceChildren();};
 const source=page.querySelector('img');
 img.src=source.getAttribute('src');
 source.remove();
 const next=openingPages[index+1];
 if(next)new Image().src=next.querySelector('img').getAttribute('src');
 const recruit=page.querySelector('[data-recruit]');
 if(recruit)recruit.textContent=profile.name;
 page.querySelector('h2').id='opening-title';
 $('#opening-text').replaceChildren(page);
 $('#opening-chapter').textContent='Khởi nguyên  ·  '+['I','II','III','IV','V'][index];
 const progress=$('#opening-progress');
 progress.setAttribute('aria-label',`Trang ${index+1} trên ${openingPages.length}`);
 progress.innerHTML=Array.from(openingPages,(_,i)=>`<i class="${i===index?'current':i<index?'read':''}"></i>`).join('');
 $('#opening-back').disabled=index===0;
 $('#opening-next').textContent=next?'Tiếp tục':'Vào Solgaard';
 $('.opening-reader').scrollTop=0;
 $('#opening-next').focus({preventScroll:true});
}
function closeOpening(){
 openingActive=false;openingScene.hidden=true;
 $('#opening-art').replaceChildren();
 lockOpeningUI(false);
}
function startOpening(){
 profile.world=globalThis.RemnantWorld.normalize(profile.world);
 profile.world.zoneId='solgaard';
 profile.world.positions.solgaard={x:52,y:20.3};
 profile.opening={completed:false,index:clamp(Math.floor(Number(profile.opening?.index)||0),0,openingPages.length-1)};
 exploration.reset();menus.show('exploration');
 openingActive=true;lockOpeningUI(true);openingScene.hidden=false;
 renderOpening();saveProfile();
}
function advanceOpening(step=1){
 if(!openingActive||updating)return;
 const index=profile.opening.index+step;
 if(index<0)return;
 if(index<openingPages.length){
  profile.opening.index=index;renderOpening();saveProfile();return;
 }
 profile.opening.completed=true;profile.opening.guide={};
 closeOpening();tutorial.start();saveProfile();exploration.step(0);$('#exploration-field').focus();
}
function enterGame(nextProfile,{test=false}={}){if(test ? !testUnlocked||cloud?.active : !cloud?.active)return;const next=normalizeProfile(nextProfile,{test});if(!next)return;playingTest=test;creatorTest=test;profile=next;globalThis.RemnantBestiary.initialize(profile);tutorial.start();
 achievementBanners.reset(profile);
 // A solo dungeon resumes at its map on an ordinary login.
 delete profile.rewardFight;
 if(profile.pendingDungeon&&!profile.pendingDungeon.room)delete profile.pendingDungeon;
 if(cloud?.active&&cloud.season){
  const reward=K.syncSeason(profile,cloud.season);if(reward)sound.cue('coins');
  if(reward)notify('Thưởng mùa giải +'+E.format(reward)+' Relz');
 }
 $('#test-session-bar').hidden=!test;const refunded=profile.refundedSkills;delete profile.refundedSkills;saveProfile();if(refunded)notify('Cây kỹ năng đã đổi: điểm cũ đã được hoàn lại. Hãy học và gắn kỹ năng mới.');$('#character-screen').hidden=true;battleLaunched=false;lastAdventure=null;encounterContext=null;exploration.reset();companionUI.reset();init();menus.reset();if(cloud?.active){menus.friends.start();group.start();}if(!test&&profile.opening?.completed===false)startOpening();else if(K.normalize(profile).current?.status==='active')launchRanked();else menus.show('exploration');}
const itemKeys=['7','8','9','0'];
function buildSkills(){const basic=hero.companionId||hero.sativaReanimated?hero.basic:R.basicAttack(battleProfile().classId);hero.basic=basic;if(!hero.companionId&&!hero.sativaReanimated){const active=P.learnedSkills(battleProfile());hero.activeSkills=[0,1,2,3].map(i=>active.find(skill=>skill.id===battleProfile().loadout[i])||null);}skills=[{id:'move',name:'Di chuyển',icon:'↗',type:'move',kind:'move'},basic,...M.skillList(hero,hero.activeSkills)].map((skill,index)=>skill?{...skill,key:String(index+1)}:null);itemAbilities=[0,1,2,3].map(i=>{const item=E.ability(partyFight?{itemLoadout:group.room.members[hero.seat??0].team.itemLoadout}:profile,i);return item?{...item,key:itemKeys[i]}:null;});}
function makeEnemy(member,index,count){
 // Extra guards must not reduce the boss's power through the regular pack-size curve.
 const baseCount=partyFight&&!member.reinforcement?encounterContext.members.filter(m=>!m.reinforcement).length:count;
 const stats=globalThis.RemnantWorld.enemyStats(member,index,baseCount);
 if(partyFight){
  const boss=encounterContext.tower?stats.rank==='boss':encounterContext.miniboss?index===0:member.type===globalThis.RemnantWorld.ZONES[encounterContext.zoneId].dungeon.boss;
  parties.scaleStats(stats,partyProfiles.length,boss);
  stats.x=boss?15:12.2+3.4*(index%2);stats.y=boss?6:[2.4,1.9,5,5.8,7.6,9.6,10][index];
 }
 const unit=C.makeActor(stats,{...stats,team:'enemy'});
 unit.kit=N.kit(unit);unit.basic=unit.kit[0];
 return unit;
}
function init(){
  syncBattleSpeed();
  clearTurnTimer();
  $('#next-battle').disabled=false;
  if(!profile)return;thinkingActorId=null;cancelArenaPan();zoomSurface();arenaCamera.x=0;arenaCamera.y=0;field.dataset.cameraX='0';field.dataset.cameraY='0';epoch++;questKills=new Set();battleTotals.clear();globalThis.RemnantUI.closeModal($('#battle-report'));arena=A.get(encounterContext?.arenaId);
  tower=null;bossField=null;
  const dungeonBoss=encounterContext?.tomb&&globalThis.RemnantWorld.ZONES[encounterContext.zoneId]?.dungeon?.boss;
  const bossFight=encounterContext?.miniboss||dungeonBoss&&encounterContext.members.some(m=>m.type===dungeonBoss);
  ({k:arenaScale,width:MW,height:MH,obstacles}=A.battleFloor(arena,bossFight));
  S=W/MW;FLOOR_TOP=(H-MH*S*FLOOR_Y)/2;
  if(encounterContext||activeView==='battle')buildTerrain();else terrain=null;$('#battle-view').dataset.arena=arena.id;const locked=battleProfile(),stats=P.characterStats(locked),cls=CLASSES[locked.classId];
  hero=C.makeActor(stats,{id:'hero',name:locked.name,classId:locked.classId,gender:locked.gender,role:cls.role,x:4.5,y:7.5,icon:cls.icon,team:'hero',equipmentItems:P.equippedItems(locked)});
  mainHero=hero;
  enemies=encounterContext?.ranked?K.actors(arenaMatch().opponent.profile,'enemy'):encounterContext?encounterContext.members.map((member,index)=>makeEnemy(member,index,encounterContext.members.length)):[{type:'bandit',level:hero.level},{type:'archer',level:hero.level},{type:'shaman',level:hero.level}].map((member,index)=>makeEnemy(member,index,3));
  allies=(encounterContext?.ranked?[]:Q.companions(profile,encounterContext)).map(id=>N.companion(id)).filter(Boolean);const party=CP.normalize(locked);if(party.activeId){const companion=CP.makeActor(locked,party.activeId);if(companion)allies.push(companion);}if(encounterContext?.ranked){const left=arenaMatch().side==='left';mainHero.x=left?3.5:16.5;mainHero.y=6;allies.forEach((a,i)=>Object.assign(a,{x:left?3.5:16.5,y:8+i}));enemies.forEach((a,i)=>Object.assign(a,{x:left?16.5:3.5,y:6+i*2}));}if(partyFight)partyRoster();

  if(arena.sheet&&!partyFight){
   // Keep the tutorial approach and authored starting ranges, centred on the larger field.
   const k=bossFight?globalThis.RemnantWorld.BOSS_SCALE:1;
   for(const unit of units()){
    unit.x=MW/2+(unit.x-10)*k;
    unit.y=MH/2+(unit.y-6)*k;
   }
  }else if(bossFight){
   const circle=arena.id==='orven-court';
   for(const unit of [mainHero,...allies]){
    if(partyFight||circle)Object.assign(unit,A.bossSpawn(circle,unit.seat??0,!!unit.companionId,false,arena));
    else{unit.x*=arenaScale;unit.y*=arenaScale;}
   }
   enemies.forEach((u,i)=>{
    if(partyFight||circle)Object.assign(u,A.bossSpawn(circle,i,false,true,arena));
    else{u.x*=arenaScale;u.y*=arenaScale;}
   });
  }
  if(encounterContext?.tower){
   tower=Tower.start(encounterContext,[mainHero,...allies],enemies,partyFight?partyProfiles:[locked]);
  }
  rockfall=arena.id==='stone-court'?globalThis.RemnantRockfall.create(obstacles,MW,MH):null;
  beacon=null;
  if(arena.id==='orven-court'){
   const captain=enemies.find(a=>a.foeType==='orven');
   beacon=globalThis.RemnantOrven.create(captain,partyFight?partyProfiles.length:1);
  }
  const reserved=encounterContext?.miniboss&&enemies[0].foeType==='vaulden'?Hydro.positions(MW,MH).map(p=>({...p,hp:1})):[];
  A.placeUnits([...reserved,mainHero,...enemies,...allies],MW,MH,STEP,UNIT_SPACING,terrainFree,arena.id,bossFight?2.15:1.1);
  battleHonors=achievements.battleHonors(mainHero,allies,enemies,party.activeId,partyFight?group.room.members:null,encounterContext?.ranked);
  const title=encounterContext?.name||arena.name||'Giao tranh';
  $('#battle-view').setAttribute('aria-label',title);
  $('#battle-countdown').hidden=true;
  $('#field .map-label').textContent=[encounterContext?.zoneName,encounterContext?.tower?'':arena.name,beacon?'Ø '+globalThis.RemnantOrven.radius*2+' m':MW+' × '+MH+' m'].filter(Boolean).join(' · ');
  $('#next-battle').textContent=encounterContext?.ranked?'Về Đấu trường →':encounterContext?'Tiếp tục thám hiểm →':'Trận tiếp theo →';
  $('#again').hidden=$('#restart').hidden=!!(partyFight||encounterContext?.party||encounterContext?.ranked);
  const leave=$('#leave-battle');
  leave.title=encounterContext?.party?'Mở tổ đội để rời chiến đấu':encounterContext?.ranked?'Rời chiến đấu và nhận thua':'Rời chiến đấu';
  leave.setAttribute('aria-label',leave.title);
  if(partyFight)$('#next-battle').hidden=true;
  round=1;currentOrder=battleLaunched?R.rollInitiative(units(),fightRand):turnOrder(units());turnIndex=0;cycleRunning=false;turn=currentOrder[0].id;unitHoverId=null;mode=null;selected=null;pending=null;hover=null;nav=null;busy=false;ended=false;started=false;confirmOpen=false;effects=[];$('#damage-numbers').replaceChildren();traps=[];zones=[];logEntries=[];cooldowns=hero.cooldowns;$('#result').hidden=true;$('#result-loot').replaceChildren();$('#result-loot').hidden=true;buildSkills();
  if(battleLaunched){startEncounterEffects();}
  log(`${hero.name} · ${hero.classId} cấp ${hero.level} tiến vào tàn tích.`,true);log(`Lượt của bạn: ${hero.baseMove} m di chuyển, 1 Action và 1 Bonus Action.`);if(beacon)log('Hai cầu phao nằm ngoài vùng chiếu. Orven và thủy thủ sẽ đánh cầu có người trên đó. Cầu hết Máu sẽ sập, hạ gục mọi đơn vị đứng trên cầu.');renderUI();if(battleLaunched)runTurnCycle(epoch);
}
function skillBy(id){if(!id)return null;if(id==='cynthia-follow')return Y.followSkill(hero,psychicSource);let skill=id==='fighter-combo'?globalThis.RemnantMartial.comboSkill(hero):[...skills,...itemAbilities].find(skill=>skill?.id===id);skill=globalThis.RemnantMartial.skillFor(hero,skill);
 if(id==='move'&&hero.companionId==='cynthia'&&psychicSource==='anchor')
 return {...skill,name:'Di chuyển Tâm Kiếm',range:Y.commandRange,sourceMode:'anchor',swordMove:true};
 return skill?.ownerId==='cynthia'?{...skill,sourceMode:psychicSource,forceMode:psychicForce}:skill;}
function itemRemaining(skill){return Math.max(0,Math.min(profile.consumables[skill.itemId]||0,encounterContext?.ranked?K.consumableRemaining(arenaMatch(),skill):Infinity));}
function itemReason(skill){if(partyFight&&applying)return '';return E.itemUseReason(profile,skill.itemId,hero.level)||(encounterContext?.ranked&&K.consumableRemaining(arenaMatch(),skill)<=0?`Đã dùng hết ${K.CONSUMABLE_LIMIT} ${skill.name} trong trận Đấu trường này.`:'');}
function canUse(skill){if(!partyAllows())return false;if(globalThis.RemnantSamaira.reason(hero,skill,combatContext))return false;if(globalThis.RemnantRobin.reason(hero,skill,combatContext))return false;if(globalThis.RemnantTide.reason(hero,skill,combatContext))return false;if(M.skillReason(hero,skill)||skill?.type==='bonus'&&hero?.statuses.mindFatigue)return false;if(hero?.statuses.madness||hero?.statuses.fear)return false;if(!hero||hero.hp<=0||!skill||busy||ended||!battleLaunched||activeView!=='battle'||turn!==hero?.id||!$('#character-screen').hidden)return false;if((skill.id==='attack'||skill.comboAttack)&&hero.statuses.disarm)return false;if(hero.statuses.silence&&skill.activation!=='item'&&!['attack','move','fighter-combo','cynthia-follow'].includes(skill.id))return false;if(Y.reason(hero,skill,combatContext))return false;if(skill.comboAttack&&!skill.psychicFollow&&!hero.comboReady)return false;if(skill.swordMove)return !Y.commandReason(hero);if(skill.id==='move')return hero.move>.04;if(skill.type==='action'&&!hero.action||skill.type==='bonus'&&!hero.bonus)return false;if(hero.mana<C.skillCost(hero,skill)||cooldownRemaining(cooldowns[skill.id],hero.turnCount)>0)return false;if(skill.hpCost&&hero.hp<=Math.max(1,Math.floor(hero.maxhp*skill.hpCost)))return false;if(skill.minHealthRatio&&hero.hp<hero.maxhp*skill.minHealthRatio)return false;if((skill.dash||skill.foxBlink)&&(hero.statuses.root||R.effectiveStat(hero,'speed')===0))return false;if(skill.activation==='item'&&(itemReason(skill)||skill.healing&&(hero.hp===hero.maxhp||hero.statuses.disease)||skill.manaRestore&&hero.mana===hero.maxMana))return false;return true;}
function reason(skill){if(globalThis.RemnantSamaira.reason(hero,skill,combatContext))return globalThis.RemnantSamaira.reason(hero,skill,combatContext);if(globalThis.RemnantRobin.reason(hero,skill,combatContext))return globalThis.RemnantRobin.reason(hero,skill,combatContext);if(globalThis.RemnantTide.reason(hero,skill,combatContext))return globalThis.RemnantTide.reason(hero,skill,combatContext);if(M.skillReason(hero,skill))return M.skillReason(hero,skill);if(skill?.type==='bonus'&&hero?.statuses.mindFatigue)return 'Đang Mệt: không thể sử dụng Bonus Action trong lượt này.';if((skill.id==='attack'||skill.comboAttack)&&hero?.statuses.disarm)return 'Đang Giải Giới: không thể đánh thường.';if(hero?.statuses.fear)return 'Đang Hoảng Sợ: nhân vật tự chạy ra xa nguồn gây hiệu ứng.';if(hero?.statuses.stun||hero?.statuses.freeze||hero?.statuses.goldBind)return 'Đang '+(hero.statuses.freeze?'Đóng Băng':hero.statuses.goldBind?'Định Thân':'Choáng')+': không thể thao tác trong lượt này.';if(skill.type==='bonus'&&(hero?.statuses.paralysis||hero?.statuses.electricShock))return `Đang ${hero.statuses.electricShock?'Sốc Điện':'Tê Liệt'}: không thể sử dụng Bonus Action.`;if(hero?.statuses.silence&&skill.activation!=='item'&&!['attack','move','fighter-combo','cynthia-follow'].includes(skill.id))return 'Đang Câm Lặng: chỉ được đánh thường, di chuyển hoặc dùng vật phẩm.';if(!hero||busy||turn!==hero?.id)return 'Hãy chờ tới lượt của bạn.';if(Y.reason(hero,skill,combatContext))return Y.reason(hero,skill,combatContext);if(skill.swordMove)return Y.commandReason(hero);if(skill.id==='move')return 'Đã dùng hết quãng đường di chuyển.';const cd=cooldownRemaining(cooldowns[skill.id],hero.turnCount);if(cd>0)return `Kỹ năng hồi sau ${cd} lượt.`;if(skill.comboAttack&&!skill.psychicFollow&&!hero.comboReady)return 'Cần gây sát thương bằng Action trong lượt này.';if(skill.type==='action'&&!hero.action)return 'Bạn đã dùng Action trong lượt này.';if(skill.type==='bonus'&&!hero.bonus)return 'Bạn đã dùng Bonus Action trong lượt này.';if(hero.mana<C.skillCost(hero,skill))return `Thiếu ${pretty(C.skillCost(hero,skill)-hero.mana)} năng lượng.`;if(skill.hpCost&&hero.hp<=Math.max(1,Math.floor(hero.maxhp*skill.hpCost)))return 'Không đủ HP để chuyển hóa an toàn.';if(skill.minHealthRatio&&hero.hp<hero.maxhp*skill.minHealthRatio)return `Cần còn ít nhất ${skill.minHealthRatio*100}% Máu để sử dụng.`;if((skill.dash||skill.foxBlink)&&(hero.statuses.root||R.effectiveStat(hero,'speed')===0))return 'Không thể lướt khi đang bị ngăn di chuyển.';if(skill.activation==='item')return itemReason(skill)||(skill.healing?hero.statuses.disease?'Bệnh Tật ngăn hồi máu.':'Máu đang đầy.':'Năng lượng đang đầy.');return 'Không thể sử dụng lúc này.';}
function stageChoice(choice,fromUnit=false){const tolerance=10/Math.max(1,S*mapBounds().scale);const same=pending&&pending.kind===choice.kind&&((pending.target&&choice.target&&pending.target.id===choice.target.id)||Math.hypot(pending.point.x-choice.point.x,(pending.point.y-choice.point.y)*FLOOR_Y)<=tolerance);if(same)confirmOpen=true;else{pending=approachChoice(skillBy(mode),choice);confirmOpen=mobileCombat.matches&&(fromUnit||!!choice.target);}renderUI();}
// Projections are synchronous. Keep actor identity for targeting, fields and summons.
function fromCastPoint(point,read){
 if(!point)return read();
 const {x,y}=hero;
 try{hero.x=point.x;hero.y=point.y;return read();}
 finally{hero.x=x;hero.y=y;}
}
function castAtCurrentPosition(skill,pick){
 if(skill.kind!=='enemy')return areaChoice(skill,pick.point,pick.target);
 const choice=targetPending(skill,pick.target);
 if(skill.flank)choice.flank=pick.flank;
 if(!pick.targets)return choice;
 for(const t of pick.targets){
  const check=targetPending(skill,t);
  if(!check.valid)return {...choice,valid:false,error:check.error,targets:pick.targets};
 }
 return {...choice,targets:pick.targets};
}
function approachChoice(skill,pick){
 if(!skill||!pick||!['enemy','area','zone','trap'].includes(skill.kind)||!(skill.range>0)
  ||skill.teleport||skill.summon||skill.dash||skill.foxBlink||skill.grapple||skill.wrathLeap
  ||skill.zagStep||skill.samairaLanding||skill.robinShadow||Y.sourcePoint(hero,skill)!==hero)return pick;
 const aims=skill.kind==='enemy'?pick.targets||[pick.target]:[pick.point];
 if(aims.some(t=>!t||skill.kind==='enemy'&&(t.team===hero.team||t.hp<=0)))return pick;
 const original=pick.targets||pick.approach?castAtCurrentPosition(skill,pick):pick;
 const range=skill.range,need=Math.max(...aims.map(p=>dist(hero,p)))-range;
 if(original.valid||need<=0)return original;
 const reject=error=>({...original,valid:false,error});
 const st=hero.statuses;
 if(st.root||st.entangle||st.freeze||st.stun||st.goldBind||R.effectiveStat(hero,'speed')<=0)return reject('Không thể di chuyển để vào tầm.');
 if(need>hero.move+.000001)return reject('Ngoài tầm · Cần đi ít nhất '+Math.ceil(need*100)/100+' m, còn '+pretty(hero.move)+' m.');
 // Nearest point on the range disk, or the intersection of two disks for split shots.
 let best=null,grid;
 function test(p){
  const d=dist(hero,p);
  if(d>hero.move+1e-6||best&&d>=best.approach.length||aims.some(t=>dist(p,t)>range)||!free(p,hero))return;
  const choice=fromCastPoint(p,()=>castAtCurrentPosition(skill,pick));
  if(!choice.valid)return;
  const route=lineFree(hero,p,hero)?{path:[{x:hero.x,y:hero.y},p],length:d}:routeTo(p,grid??=navigate(hero));
  if(!route||route.length>hero.move+1e-6||best&&route.length>=best.approach.length)return;
  best={...choice,approach:route};
 }
 const r=range-1e-8;
 for(const a of aims){
  const d=dist(hero,a);
  if(d>range)test({x:a.x+(hero.x-a.x)*r/d,y:a.y+(hero.y-a.y)*r/d});
 }
 if(aims.length===2){
  const [a,b]=aims,d=dist(a,b);
  if(d>0&&d<=2*range)for(const sign of [-1,1]){
   const h=sign*Math.sqrt(Math.max(0,r*r-d*d/4))/d;
   test({x:(a.x+b.x)/2+(a.y-b.y)*h,y:(a.y+b.y)/2+(b.x-a.x)*h});
  }
 }
 if(best?.approach.path.length===2)return best;
 // Search around blockers only on selection, never in the animation loop.
 for(const a of aims){
  const angle=Math.atan2(hero.y-a.y,hero.x-a.x),n=Math.ceil(Math.PI*r/.1);
  for(let i=1;i<=n;i++)for(const sign of [-1,1]){
   const theta=angle+sign*i*Math.PI/n;
   test({x:a.x+r*Math.cos(theta),y:a.y+r*Math.sin(theta)});
  }
 }
 grid??=navigate(hero);
 const nearby=gridTerrain.points.filter((p,i)=>Number.isFinite(grid.costs[i])&&dist(hero,p)<=hero.move&&aims.every(a=>dist(a,p)<=range));
 nearby.sort((a,b)=>dist(hero,a)-dist(hero,b));
 for(const p of nearby)test(p);
 return best||reject('Không có đường tới vị trí thi triển hợp lệ trong lượt này.');
}
function stageMultiTarget(skill,unit){
 const reason=globalThis.RemnantCoast.targetReason(skill,unit);if(reason)return notify(reason);
 const targets=pending?.kind===skill.id?(pending.targets||[pending.target].filter(Boolean)):[];
 const repeat=targets.includes(unit);
 if(!repeat&&targets.length>=skill.maxTargets){confirmOpen=true;notify('Đã chọn đủ mục tiêu. Dùng dấu × để bỏ một mục tiêu.');renderUI();return;}
 const choice=approachChoice(skill,{...targetPending(skill,unit),targets:repeat?targets:[...targets,unit]});
 if(!choice.valid){notify(choice.error);return;}
 pending=choice;confirmOpen=repeat||mobileCombat.matches;renderUI();
}
function selfChoice(skill){const choice=selfChoiceInner(skill),error=globalThis.RemnantBruno.castReason(hero,skill,choice.target?[choice.target]:[],{...combatContext,castPoint:choice.point});return error?{...choice,valid:false,error}:choice;}
function selfChoiceInner(skill){
 if(skill.foxWarmth)return {kind:skill.id,target:hero,point:{x:hero.x,y:hero.y},valid:true};if(skill.psychicKit)return Y.choice(hero,skill,null,combatContext);
 if(skill.kind==='buff')return targetPending(skill,hero);
 if(skill.psychicSever){
  const a=Y.usableAnchor(hero,skill.range),error=Y.reason(hero,skill,combatContext);
  return {kind:skill.id,point:{x:a?.x??hero.x,y:a?.y??hero.y},valid:!error,error};
 }
 if(skill.psychicSwap){const a=Y.usableAnchor(hero,2.5);return {kind:skill.id,target:hero,point:a?{x:a.x,y:a.y}:{x:hero.x,y:hero.y},valid:!Y.swapReason(hero,combatContext),error:Y.swapReason(hero,combatContext)};}const targets=skill.radius?living().filter(unit=>dist(hero,unit)<=skill.radius):[];return {kind:skill.id,target:hero,point:{x:hero.x,y:hero.y},valid:!skill.radius||targets.length>0,error:'Không có địch trong vùng ảnh hưởng.'};}
function targetPending(skill,target){const choice=targetPendingInner(skill,target),error=globalThis.RemnantCoast.targetReason(skill,target)||globalThis.RemnantIrisha.targetReason(hero,skill,target)||globalThis.RemnantBruno.castReason(hero,skill,choice.target?[choice.target]:[],{...combatContext,castPoint:choice.point});return error?{...choice,valid:false,error}:choice;}
function targetPendingInner(skill,target){if(skill.wrathExpansion){const error=globalThis.RemnantWrathnar.castReason(hero,skill,[target],combatContext);return {kind:skill.id,target,point:{x:target.x,y:target.y},valid:!error,error};}if(skill.sativaRaise||skill.sativaSeal){const error=globalThis.RemnantSativa.castReason(hero,skill,[target],combatContext);return {kind:skill.id,target,point:{x:target.x,y:target.y},valid:!error,error};}if(skill.samairaBind){const error=globalThis.RemnantSamaira.castReason(hero,skill,[target],combatContext);return {kind:skill.id,target,point:{x:target.x,y:target.y},valid:!error,error};}if(skill.robinExpansion){const error=globalThis.RemnantRobin.castReason(hero,skill,[target],combatContext);if(error)return {kind:skill.id,target,point:{x:target.x,y:target.y},valid:false,error};}if(skill.fleurExpansion){const error=globalThis.RemnantTide.castReason(hero,skill,[target],combatContext);if(error)return {kind:skill.id,target,point:{x:target.x,y:target.y},origin:{x:hero.x,y:hero.y},valid:false,error};}if(skill.psychicKit){const c=Y.choice(hero,skill,target,combatContext);return target?.team===hero.team?{...c,valid:false,error:'Chọn một kẻ địch.'}:c;}let error='';const origin=Y.sourcePoint(hero,skill),distance=dist(origin,target);if(skill.sourceMode==='anchor'&&skill.psychicOrigin&&!Y.usableAnchor(hero))error='Cần Tâm Kiếm trong 4 m.';else if(!targetAllowed(skill,hero,target,distance))error=skill.kind==='buff'?'Chỉ dùng lên bản thân hoặc đồng đội trong tầm.':`Mục tiêu ngoài tầm ${skill.range} m.`;else if(skill.teleportToTarget&&!landingNear(target))error='Không có chỗ trống để áp sát mục tiêu.';else if(target!==hero&&!skill.overWalls&&!lineOfSight(origin,target))error='Mục tiêu bị vật cản che khuất.';return {kind:skill.id,target,point:{x:target.x,y:target.y},flank:true,origin:{x:origin.x,y:origin.y},valid:!error,error};}
function dashChoice(skill,point){const distance=dist(hero,point),limit=Math.min(skill.range,distance);let landing={x:hero.x,y:hero.y};if(distance>.001)for(let i=1,steps=Math.ceil(limit/.05);i<=steps;i++){const d=limit*i/steps,p={x:hero.x+(point.x-hero.x)*d/distance,y:hero.y+(point.y-hero.y)*d/distance};if(!free(p,hero))break;landing=p;}return {kind:skill.id,point:landing,aim:{x:point.x-hero.x,y:point.y-hero.y},valid:dist(hero,landing)>.05,error:'Không có đường lướt trống theo hướng đã chọn.'};}
function areaChoice(skill,point,target){const choice=areaChoiceInner(skill,point,target),error=globalThis.RemnantBruno.castReason(hero,skill,choice.target?[choice.target]:[],{...combatContext,castPoint:choice.point});return error?{...choice,valid:false,error}:choice;}
function areaChoiceInner(skill,point,target){
 if(skill.foxBlink&&dist(hero,point)<.001)return {kind:skill.id,point,valid:false,error:'Chọn điểm dịch chuyển khác vị trí hiện tại.'};if(skill.zagStep||skill.zagField||skill.zagBeam){const error=globalThis.RemnantZagreus.castReason(hero,skill,[],{...combatContext,castPoint:point});return {kind:skill.id,point:{x:point.x,y:point.y},valid:!error,error};}if(skill.wrathLeap){const error=globalThis.RemnantWrathnar.castReason(hero,skill,[],{...combatContext,castPoint:point});return {kind:skill.id,point:{x:point.x,y:point.y},valid:!error,error};}if(skill.samairaLanding){const error=globalThis.RemnantSamaira.castReason(hero,skill,[],{...combatContext,castPoint:point});const dog=globalThis.RemnantSamaira.dogOf(hero,combatContext);return {kind:skill.id,point:{x:point.x,y:point.y},origin:dog&&{x:dog.x,y:dog.y},valid:!error,error};}if(skill.robinShadow){const error=globalThis.RemnantRobin.castReason(hero,skill,[],{...combatContext,castPoint:point});return {kind:skill.id,point:{x:point.x,y:point.y},valid:!error,error};}if(skill.psychicKit)return Y.choice(hero,skill,point,combatContext);if(skill.grapple){const plan=C.grapplePlan(hero,point,{actors:units(),terrainFree:p=>free(p,hero,false),free:p=>free(p,hero)});if(!plan.target&&(hero.statuses.root||R.effectiveStat(hero,'speed')===0)){plan.valid=false;plan.error='Không thể lướt khi đang bị ngăn di chuyển.';}return {kind:skill.id,point:{...point},...plan,aim:{...point}};}if(skill.dash)return dashChoice(skill,point);let error='';if(skill.shape&&dist(hero,point)<.01)error='Chọn một hướng khác vị trí nhân vật.';else if(dist(hero,point)>skill.range)error=`Tâm vùng ngoài tầm ${skill.range} m.`;else if(skill.teleport&&!M.segmentAllowed(hero,hero,point,combatContext))error='Không thể vượt Giới Hạn Tâm Linh.';else if((skill.teleport||skill.summon)&&!free(point,hero))error='Cần một vị trí dịch chuyển trống.';else if(skill.kind==='trap'&&!free(point,hero))error='Hãy đặt bẫy trên đất trống.';else if(skill.kind==='trap'&&traps.some(trap=>dist(trap,point)<1))error='Vị trí quá gần một bẫy khác.';else if(!skill.overWalls&&!lineOfSight(hero,point))error='Không có đường nhìn tới tâm vùng.';return {kind:skill.id,point:{x:point.x,y:point.y},target,valid:!error,error};}
function setMode(id){if(mode!==id){psychicForce='push';if(hero.companionId!=='cynthia')psychicSource='self';}const skill=skillBy(id);if(!skill||!canUse(skill)){if(skill)notify(reason(skill));return;}if(mode===id&&pending){confirmOpen=true;renderUI();return;}mode=id;unitHoverId=null;if(id==='move')selected=null;pending=null;confirmOpen=false;nav=id==='move'&&!skill.swordMove?navigate(hero):null;if(skill.kind==='buff'&&!skill.canSelf){selected=null;}else if(skill.kind==='self'||skill.kind==='buff'){selected=null;pending=selfChoice(skill);confirmOpen=true;}else if(!skill.maxTargets&&selected&&selected.id!=='hero'&&selected.hp>0&&skill.kind!=='move'){pending=['area','trap','zone','dash'].includes(skill.kind)?areaChoice(skill,selected,selected):targetPending(skill,selected);pending=approachChoice(skill,pending);if(mobileCombat.matches)confirmOpen=true;}renderUI();}
function resetChoice(){unitHoverId=null;mode=null;pending=null;confirmOpen=false;hover=null;nav=null;renderUI();}
function canTargetHero(){const skill=skillBy(mode);return !!skill&&!busy&&!ended&&turn===hero?.id&&(skill.kind==='self'||skill.kind==='buff'&&skill.canSelf);}
function heroSelfTargeted(){return canTargetHero()&&pending?.target===hero;}
function selectUnit(unit){
  if(ended||mode==='move')return;
  sound.cue('select',unit);
  if(!partyFight&&isControlled(unit)&&unit.hp>0&&unit!==hero&&!mode){setControlled(unit);renderUI();return;}
  if(unit===hero){if(!canTargetHero()){if(mobileCombat.matches&&!mode){selected=null;renderUI();}return;}selected=null;const skill=skillBy(mode);pending=skill.kind==='buff'?targetPending(skill,hero):selfChoice(skill);confirmOpen=true;renderUI();return;}
  if(selected===unit&&!mode){selected=null;renderUI();return;}selected=unit;if(busy||turn!==hero?.id){renderUI();return;}
  const skill=skillBy(mode);
  if(skill?.kind==='buff'){stageChoice(targetPending(skill,unit));return;}
  if(skill?.maxTargets){stageMultiTarget(skill,unit);return;}
  if(skill&&['enemy','corpse','area','trap','zone','dash'].includes(skill.kind))stageChoice(skill.kind==='enemy'||skill.kind==='corpse'?targetPending(skill,unit):areaChoice(skill,unit,unit),true);
  else{confirmOpen=false;renderUI();}
}
function arenaViewport(){const rect=canvas.getBoundingClientRect(),scale=Math.min(rect.width/canvas.width,rect.height/canvas.height);return {left:rect.left+(rect.width-W*scale)/2,top:rect.top+(rect.height-H*scale)/2,width:W*scale,height:H*scale,scale};}
function mapBounds(){const rect=arenaViewport();return {...rect,left:rect.left+arenaCamera.x*rect.scale,height:rect.scale*MH*S*FLOOR_Y,top:rect.top+(arenaCamera.y+FLOOR_TOP)*rect.scale};}
function mapPoint(event,allowSprite=false){const view=arenaViewport();if(!allowSprite&&(event.clientX<view.left||event.clientX>view.left+view.width||event.clientY<view.top||event.clientY>view.top+view.height))return null;const rect=mapBounds(),point={x:(event.clientX-rect.left)/rect.width*MW,y:(event.clientY-rect.top)/rect.height*MH};return allowSprite||point.x>=0&&point.x<=MW&&point.y>=0&&point.y<=MH?point:null;}
function affectedChoice(skill,choice){
 if(choice.approach)return fromCastPoint(choice.approach.path.at(-1),()=>affectedChoice(skill,{...choice,approach:null}));
 if(skill.foxWarmth)return R.affected(skill,hero,hero,units().filter(a=>a.hp>0&&a.team===hero.team&&!a.noSupport));if(skill.zagBeam)return globalThis.RemnantZagreus.targets(hero,skill,choice.point,living(),combatContext)||[];if(skill.psychicKit)return Y.targets(hero,skill,choice.point,living(),combatContext)||[];
 if(skill.psychicSever)return R.affected({...skill,range:dist(hero,choice.point)},hero,choice.point,living());
 const source=skill.dash?{...hero,x:choice.point.x,y:choice.point.y}:hero,point=skill.dash?{x:source.x+(choice.aim?.x||0),y:source.y+(choice.aim?.y||0)}:choice.point;return skill.returningBlade?C.bladeTargets(source,skill,point,living(),combatContext):R.affected(skill,source,point,living());}
function previewDamage(skill,target){return C.previewAttack(hero,target,skill,combatContext);}
function context(){
 const route=pending?.approach;
 const [icon,detail]=fromCastPoint(route?.path.at(-1),castContextText);
 return [icon,route?'Tự đi '+pretty(route.length)+' m · '+detail:detail];
}
function castContextText(){
 if(ended)return ['✧','Giao tranh kết thúc. Mở thống kê để xem đóng góp của từng đơn vị.'];
 if(busy||turn!==hero?.id)return ['◷',`${units().find(u=>u.id===turn)?.name||'Địch'} ${thinkingActorId===turn?'đang cân nhắc…':'đang hành động.'}`];
 if(!mode&&hero.companionId==='cynthia'&&psychicSource==='anchor')return ['◆',Y.commandReason(hero)||'Chọn Di chuyển để đặt Tâm Kiếm trong 4 m quanh Cynthia.'];
 if(!mode)return ['✧','Rê chuột hoặc chạm vào ảnh đại diện trong khung thông tin để xem chỉ số.'];
 const skill=skillBy(mode);if(pending){if(!pending.valid)return ['!',pending.error];if(skill.swordMove)return ['◆',`Tâm Kiếm · Cách Cynthia ${pretty(dist(hero,pending.point))} m · 1 lần mỗi lượt.`];if(skill.id==='move')return ['↗',`Đi ${pending.route.length.toFixed(1)} m · Còn ${(hero.move-pending.route.length).toFixed(1)} m.`];
 const targets=pending.targets|| (R.isArea(skill)?affectedChoice(skill,pending):pending.target&&pending.target!==hero?[pending.target]:[]);
 if(skill.rangerTwin){const preview=C.previewVolley(hero,targets,skill);return [skill.icon,`Hai mũi tên cùng đánh một mục tiêu · ${preview.min}–${preview.max} tổng sát thương nếu cả hai trúng · ${C.skillCost(hero,skill)} Năng lượng.`];}if(skill.projectiles||skill.strikes){const preview=C.previewVolley(hero,targets,skill);return [skill.icon,`${targets.length} mục tiêu · ${skill.projectiles||skill.strikes} ${skill.strikes?'nhát chém':'đao'} · ${preview.min}–${preview.max} tổng sát thương nếu cả hai trúng · ${C.skillCost(hero,skill)} Năng lượng. ${skill.strikes?'Hai nhát cùng đánh một mục tiêu.':targets.length===1?'Chọn thêm một địch để chia đao, hoặc bấm lại mục tiêu để dồn hai đao.':'Bấm lại một mục tiêu để xác nhận.'}`];}
 if(skill.foxWarmth)return [skill.icon,targets.length+' mục tiêu trong 2 m · Hồi '+R.round2(skill.foxWarmth.healingRatio*100)+'% Máu đã mất và '+R.round2(skill.foxWarmth.missingRatio*100)+'% Năng lượng đã mất · '+C.skillCost(hero,skill)+' Năng lượng.'];
 if(skill.foxBlink)return [skill.icon,'Lướt '+pretty(dist(hero,pending.point))+' m · Khiên Ảo '+skill.foxBlink.base+' + '+R.round2(100*skill.foxBlink.missingRatio)+'% Máu đã mất · '+C.skillCost(hero,skill)+' Năng lượng.'];
 if(skill.areaHealing){const allies=C.areaHealingTargets(hero,skill,pending.point,combatContext);return [skill.icon,`${targets.length} kẻ địch · Hồi phục ${allies.length} đồng minh${allies.length?' · '+allies.map(a=>`${a.name}: ${(()=>{const n=C.areaHealingAmount(skill,a,hero);return typeof n==='number'?n:n.min+'–'+n.max;})()} Máu`).join(', '):''} · ${C.skillCost(hero,skill)} Năng lượng.`];}
 if(skill.areaShield){const allies=C.areaHealingTargets(hero,skill,pending.point,combatContext);return [skill.icon,`${targets.length} kẻ địch · Khi đánh trúng: tạo Khiên cho ${allies.length} đồng minh trong vùng · ${C.skillCost(hero,skill)} Năng lượng.`];}
 if(skill.psychicWire)return [skill.icon,'Giăng tơ giữa bản thân và Tâm Kiếm · Tồn tại 3 lượt · '+skill.cost+' Năng lượng.'];
 if(skill.psychicSwap)return [skill.icon,'Hoán vị với Tâm Kiếm · Nhận '+Math.floor(R.shieldAmount(skill,hero))+' Khiên Ảo trong 2 lượt.'];
 if(skill.psychicPincer&&Y.isPincer(hero,pending.target,combatContext))return [skill.icon,'KẸP KIẾM · Chắc chắn trúng · Bỏ qua 25% Giáp · '+skill.cost+' Năng lượng.'];
 if(damageTypeOf(skill)&&skill.kind!=='trap'){const ranges=targets.map(t=>previewDamage(skill,t));const damageLabel=skill.returningBlade||skill.fleurTwin&&globalThis.RemnantTide.mark(hero,pending.target)?'tổng sát thương trước chí mạng nếu cả hai nhát trúng':'sát thương trước chí mạng';return [skill.icon,`${targets.length} mục tiêu${skill.radius?` · R: ${skill.radius} m`:skill.shape?` · ${skill.shape==='line'?'Đường thẳng':skill.shape==='semicircle'?'Hình bán nguyệt':'Hình nón'}`:''}${ranges.length?` · ${Math.min(...ranges.map(r=>r.min))}–${Math.max(...ranges.map(r=>r.max))} ${damageLabel}`:''} · ${C.skillCost(hero,skill)} năng lượng.`];}
 if(skill.summon)return [skill.icon,`Triệu hồi Quỷ Cẩu tại vị trí đã chọn · Tồn tại ${skill.summon.turns} lượt · ${skill.cost} Năng lượng.`];
 if(skill.activation==='item'){const detail=skill.food?E.FOODS[skill.itemId]?.description:skill.healing||skill.manaRestore?`Hồi phục ${E.potionEffect(skill)}.`:`Sử dụng ${skill.name}.`;return [skill.icon,`${detail} · Bonus Action.`];}
 return [skill.icon,`${skillInfo(skill,hero,pending.target)} · ${C.skillCost(hero,skill)} năng lượng.`];}
 if(skill.swordMove)return ['◆','Chọn điểm trống trong 4 m quanh Cynthia · 1 lần mỗi lượt.'];
 return [skill.icon,skill.kind==='move'?`Chọn điểm trống · Còn ${hero.move.toFixed(1)} m.`:['area','trap','zone','dash'].includes(skill.kind)?`Chọn vị trí hoặc hướng trong ${skill.dash?R.formatDashRange(skill.range):skill.range} m.`:`Chọn mục tiêu trong ${skill.range} m.`];
}
function skillDescription(skill){if(skill.id==='move')return `${pretty(hero.maxMove)} m / lượt`;if(skill.activation==='item')return `Còn ${itemRemaining(skill)}`;return `${C.skillCost(hero,skill)} NL · ${skill.kind==='buff'?`S/${skill.range} m`:skill.kind==='self'?'S':`${skill.range} m`}`;}
function resumeDestination(){if(battleLaunched&&!ended)return 'battle';if(exploration?.currentZone&&(!battleLaunched||lastAdventure==='exploration'))return 'exploration';return battleLaunched?'battle':null;}
// Avoid rebuilding SVG portraits, skill descriptions and item slots while
// other actors take their turns. Compare the full markup, including cooldowns.
const combatMarkup=new WeakMap();
function updateCombatPanel(host,html){
 if(host.firstChild&&combatMarkup.get(host)===html)return;
 host.innerHTML=html;
 combatMarkup.set(host,html);
}
function renderHeroVitals(){$('#hero-hp').textContent=globalThis.RemnantUI.healthText(hero);globalThis.RemnantUI.renderHealthMeter($('#hero-hp-fill').parentElement,hero);$('#hero-mp').textContent=`${energyDisplay(hero.mana)} / ${energyDisplay(hero.maxMana)}`;$('#hero-mp-fill').style.width=clamp(hero.mana/hero.maxMana*100,0,100)+'%';$('#mana-meter').setAttribute('aria-valuenow',String(energyDisplay(hero.mana)));$('#mana-meter').setAttribute('aria-valuemax',String(energyDisplay(hero.maxMana)));}
function renderUI(){if(!hero)return;buildSkills();renderTestControls();C.syncCompanionPassives(combatContext);const resume=resumeDestination();$('#battle-return-bar').hidden=!resume||activeView===resume||(activeView==='ranked'&&resume==='exploration');$('#battle-return-status').textContent=resume==='exploration'?`Thám hiểm ${exploration.zone.name} · Vị trí hiện tại được giữ`:ended?'Trận chiến đã kết thúc · Có thể quay lại xem kết quả':'Trận chiến đang diễn ra · Tiến trình vẫn được giữ';$('#resume-battle').textContent=resume==='exploration'?'← Quay lại thám hiểm':'← Quay lại trận chiến';globalThis.RemnantUI.hideTooltip($('#battle-view [data-tooltip-style="combat"][aria-describedby~="game-tooltip"]'));$('#round').textContent=String(round).padStart(2,'0');$('#phase').textContent=ended?'Kết thúc':thinkingActorId===turn?'Đang cân nhắc…':busy||turn!==hero?.id?'Đang hành động…':partyFight&&!group.room?.members[hero.seat]?.self?'Lượt đồng đội':'Lượt của bạn';$('#hero-name').textContent=hero.name;$('#hero-name').dataset.combatName=combatNameKind(hero);$('#hero-class-label').textContent=`${hero.classId||hero.role||'Đồng minh'}`;$('#hero-level-badge').textContent=hero.level;updateCombatPanel($('#portrait-icon'),combatPortraitHTML(hero));$('#hero-xp').textContent=hero.sativaReanimated?`Hồi sinh · Còn ${hero.sativaReanimated.remaining} lượt riêng`:hero.companionId?`${hero.level} · ${CP.state(profile,hero.companionId).xp} XP`:profile.level>=R.MAX_LEVEL?`Cấp ${R.MAX_LEVEL} · Đã đạt giới hạn`:`Lv.${profile.level} · ${profile.xp} / ${xpRequired(profile.level)} XP`;
  $('#turns').style.setProperty('--count',currentOrder.length);
  updateCombatPanel($('#turns'),currentOrder.map(unit=>`<button type="button" class="turn-token ${unit.id===turn?'current':''} ${unit.hp<=0?'dead':''}" data-team="${unit.team}" aria-label="Chọn ${escapeHTML(unit.name)}" aria-pressed="${selected===unit||unit===hero&&heroSelfTargeted()}" aria-disabled="${mode==='move'}" data-initiative-unit="${unit.id}" data-initiative-roll="${unit.initiative?.roll??''}" data-initiative-total="${unit.initiative?.total??''}" aria-description="${escapeHTML(unit.name)} · ${partyFight&&unit.companionId?escapeHTML(group.room?.members[unit.seat]?.handle||'')+' · ':''}${unit.role} · ${unit.initiative?`D20 ${unit.initiative.roll} + Nhanh nhẹn ${unit.initiative.agility} = ${unit.initiative.total}`:`Nhanh nhẹn ${Math.floor(unit.agility)} · Roll khi bắt đầu trận`}" tabindex="0"><span class="token-icon">${combatPortraitHTML(unit)}</span></button>`).join(''));
  const strip=$('#turns'),token=strip.querySelector('.current');
  if(token&&strip.dataset.active!==turn&&strip.clientWidth){
    strip.dataset.active=turn;
    const frame=strip.getBoundingClientRect(),box=token.getBoundingClientRect();
    if(box.left<frame.left||box.right>frame.right)strip.scrollLeft+=box.left-frame.left-(frame.width-box.width)/2;
  }
  renderHeroVitals();
  renderActionBudget($('.arena-actions'),hero);
  renderValveHUD();renderPartyTabs();renderSativaCorpses();renderPsychicControls();renderMartialControls();$('#battle-items').hidden=false;
  updateCombatPanel($('#skills'),skills.map((skill,index)=>skillCard(skill?.id==='move'?skillBy('move'):skill,index)).join(''));
  updateCombatPanel($('#battle-items'),itemAbilities.map((skill,index)=>skill?skillCard(skill,index,true):`<span class="battle-item-empty" tabindex="0" data-tooltip="Gắn thuốc vào ô ${itemKeys[index]} trong Túi đồ." data-tooltip-heading="Ô vật phẩm ${itemKeys[index]}">+<small>${itemKeys[index]}</small></span>`).join(''));
  document.querySelectorAll('#skills [data-id],#battle-items [data-id]').forEach(button=>button.onclick=()=>setMode(button.dataset.id));$('#end-turn').disabled=!partyAllows()||busy||ended||!battleLaunched||activeView!=='battle'||turn!==hero?.id;const [icon,detail]=context();$('#context-symbol').textContent=icon;$('#context-text').textContent=pending&&!confirmOpen?`${detail} Bấm lại vị trí hoặc mục tiêu để mở ✓ / ✕.`:detail;$('#map-hint').textContent=thinkingActorId===turn?'Đối thủ đang cân nhắc…':busy||turn!==hero?.id?'Nhân vật đang thực hiện lượt…':pending&&!confirmOpen?'Đã chọn · Bấm lại để mở ✓ / ✕':mode?skillBy(mode).name:'Chọn hành động trên thanh dưới';$('#map-hint').hidden=ended;const killed=enemies.filter(unit=>unit.hp<=0).length;$('#kill-count').textContent=`${killed} / ${enemies.length}`;$('#kill-fill').style.width=killed/enemies.length*100+'%';renderTarget();renderHeroEffects();renderUnitButtons();renderHeroCombatStats();renderActionPopover();scheduleArenaFit();
}
// Leave space for the soft border when the field is wider or taller than
// the arena. Padding only uses spare pixels, so the metre scale never changes.
function fitArenaBuffer(){
 const w=canvas.clientWidth,h=canvas.clientHeight,scale=Math.min(w/W,h/H);
 if(!scale)return;
 const padX=Math.min(ARENA_SKIRT+ARENA_PAN_LIMIT.x,Math.floor(Math.max(0,w/scale-W)/2));
 const padY=Math.min(ARENA_SKIRT+ARENA_PAN_LIMIT.y,Math.floor(Math.max(0,h/scale-H)/2));
 if(canvas.width!==W+2*padX)canvas.width=W+2*padX;
 if(canvas.height!==H+2*padY)canvas.height=H+2*padY;
}
function scheduleArenaFit(){
 if(arenaResizeQueued)return;
 arenaResizeQueued=true;
 requestAnimationFrame(()=>{
  arenaResizeQueued=false;
  if(activeView!=='battle'||$('#battle-view').hidden)return;
  fitArenaBuffer();
  field.style.setProperty('--scale-2m',(2*S*arenaViewport().scale)+'px');
  renderUnitButtons();positionFloatingDamage();if(confirmOpen)renderActionPopover();
 });
}
function statusText(unit){return [...Object.entries(unit.statuses||{}),...Object.entries(unit.buffs||{})].map(([type,status])=>`${status.name||STATUS_LABELS[status.type||type]||status.type||type} ${status.turns} (${status.sourceName||status.sourceId})`).join(' · ');}
function skillDescriptionTarget(skill,unit){
 if(unit!==hero||skill.areaHealing)return null;
 const target=pending?.target||selected;if(!target||target.hp<=0)return null;
 const recovery=!!(skill.missingHeal||skill.healing||skill.healHP||skill.healFlat||skill.samairaBind);
 return recovery?(target.team===unit.team?target:null):R.damageTypeOf(skill)&&target.team!==unit.team?target:null;
}
function skillTooltip(skill,unit){if(skill.swordMove)return '<p>Đặt Tâm Kiếm trong 4 m quanh Cynthia, một lần mỗi lượt. Không tốn Action, Bonus Action hay quãng đường đi bộ.</p>';skill=globalThis.RemnantMartial.skillFor(unit,skill);return skill.activation==='item'?encounterContext?.ranked?E.itemHTML(skill.itemId).replace('Tiêu hao 1 vật phẩm khi xác nhận sử dụng.',`Tiêu hao 1 vật phẩm trong Túi đồ. Cả đội còn ${itemRemaining(skill)} lần dùng ${skill.name} trong trận; tối đa ${K.CONSUMABLE_LIMIT} lần cho mỗi tên vật phẩm.`):E.itemHTML(skill.itemId):skill.id==='move'?R.formatSkillDescription(`<p>Di chuyển tối đa ${pretty(hero.maxMove)} m trong lượt; không tiêu hao Action.</p>`,unit):R.skillMetaHTML({...skill,cost:C.skillCost(unit,skill)})+R.skillBodyHTML(skill,unit,skillDescriptionTarget(skill,unit));}
function skillCard(skill,index,item=false){if(!skill)return `<span class="skill-slot" tabindex="0" data-tooltip="Học và gắn kỹ năng ở menu Kỹ năng." data-tooltip-heading="Ô kỹ năng"><button class="skill empty-skill" disabled><span class="key">${index+1}</span><span class="skill-icon">+</span></button></span>`;const cd=cooldownRemaining(cooldowns[skill.id],hero.turnCount),lock=M.skillReason(hero,skill),available=canUse(skill),tip=`data-tooltip="${escapeHTML(skill.name)}" data-tooltip-heading="${escapeHTML(skill.name)}" data-tooltip-html="${escapeHTML(skillTooltip(skill,hero))}" data-tooltip-note="${escapeHTML(available?'':reason(skill))}"`;return `<span class="skill-slot ${item?'item-slot':''}" tabindex="0" ${tip}><button class="skill ${mode===skill.id?'selected':''}" data-id="${skill.id}" data-cooldown="${cd}" aria-label="${escapeHTML(skill.name)}" ${available?'':'disabled'} ${tip}><span class="key">${skill.key}</span>${skill.swordMove?`<span class="sword-budget">${hero.swordMoveTurn===hero.turnCount?0:1}/1</span>`:`<span class="skill-resource">${resourceIcon(skill.type,true,false)}</span>`}<span class="skill-icon">${R.skillIconHTML(skill)}</span>${lock?'<span class="skill-lock-badge">Khóa</span>':''}${cd?`<span class="cooldown-badge">${cd}</span>`:''}${item?`<span class="item-count">${itemRemaining(skill)}</span>`:''}</button></span>`;}
function syncHTML(node,html){if(node.innerHTML!==html)node.innerHTML=html;}
function combatStatsHTML(unit){return (unit.companionId?CP.statSchema(unit.companionId):[...STAT_SCHEMA,...R.GEAR_STATS]).map(([key,label])=>{const value=R.effectiveStat(unit,key),formatted=P.RATE_KEYS.has(key)||key==='energy'||key==='internalEnergy'?P.formatStat(key,value):`${Math.max(0,Math.floor(value))}${key==='speed'?' m':''}`;return `<div class="target-stat-row" data-combat-stat="${key}"><span>${label}</span><b>${formatted}</b></div>`;}).join('');}
function combatPortraitHTML(unit){return globalThis.RemnantActors?.combatPortrait(unit)||globalThis.RemnantActors?.html(unit)||unit.icon;}
const budgetMarkup=`<span data-budget="action"></span><span data-budget="bonus"></span>
 <span data-budget="move"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 11 20 4l-7 16-2-7Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg><b></b></span>`;
$('.arena-actions').innerHTML=budgetMarkup;
for(const slot of $('.arena-actions').children)slot.id=slot.dataset.budget+'-state';
function renderActionBudget(row,unit){
 for(const key of ['action','bonus']){
  const slot=row.querySelector('[data-budget="'+key+'"]'),ready=!!unit[key];
  slot.classList.toggle('spent',!ready);
  updateCombatPanel(slot,resourceIcon(key,ready,false)+(key==='action'?'Action':'Bonus')+' <b>'+(ready?'1':'0')+'/1</b>');
 }
 const move=row.querySelector('[data-budget="move"]');
 move.hidden=!Number.isFinite(unit.move);
 if(!move.hidden){
  move.classList.toggle('spent',unit.move<=0);
  move.setAttribute('aria-label','Di chuyển còn '+unit.move.toFixed(1)+' mét');
  move.querySelector('b').textContent=unit.move.toFixed(1)+' m';
 }
}
function portraitStats(portrait,unit){
 portrait.dataset.tooltipHeading=Number.isFinite(unit.level)?`${unit.name} · Lv.${unit.level}`:unit.name;
 portrait.setAttribute('aria-label','Xem chỉ số '+portrait.dataset.tooltipHeading);
 portrait.dataset.tooltipHtml=combatStatsHTML(unit);
 globalThis.RemnantUI.refreshTooltip(portrait);
}
function renderHeroCombatStats(){
 if(wideBattle.matches)portraitStats($('.arena-portrait'),hero);
}
function targetHitInfo(unit){
 const chosen=skillBy(mode);if(chosen?.sativaRaise)return {skill:chosen,percent:100};if(chosen?.robinPursuit)return {skill:chosen,percent:100};const skill=chosen&&(R.damageTypeOf(chosen)||chosen.casterField||chosen.aura||chosen.zoneStatus||chosen.mindField)?chosen:skillBy('attack'),effect=skill.aura||skill.zoneStatus;
 let chance=hitChance(skill.samairaLanding?globalThis.RemnantSamaira.dogOf(hero,combatContext)||hero:hero,unit,skill.accuracyBonus||0,skill);
 if(!R.damageTypeOf(skill)&&(skill.mindField||effect&&!R.effectRequiresHit(effect)))chance=effect?Math.max(0,Math.min(100,effect.chance??100))/100:1;
 else if(Y.previewSkill(hero,unit,skill,combatContext).guaranteedHit)chance=1;
 return {skill,percent:Number.isFinite(chance)?Math.floor(Math.max(0,Math.min(1,chance))*100+1e-9):0};
}
// Keep one set of live controls and event handlers. Only move the information
// outside the field on touch layouts, leaving the two confirmation buttons there.
const wideBattle=matchMedia('(min-width:951px) and (min-height:541px), (min-width:1201px)');
function setupBattleInspector(){
 const panel=$('#target-panel'),popover=$('#action-popover');
 const dock=document.createElement('aside'),info=document.createElement('div');
 dock.id='battle-inspector';dock.setAttribute('aria-label','Thông tin chiến đấu');
 info.id='battle-aim';
 const empty=document.createElement('div');
 empty.className='target-empty';
 empty.innerHTML=`<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="25"/><circle cx="40" cy="40" r="30" stroke-dasharray="2 5"/><path d="M40 1v19m0 40v19M1 40h19m40 0h19M40 22l5 13 13 5-13 5-5 13-5-13-13-5 13-5Z"/><circle cx="40" cy="40" r="3"/></svg>
  <strong>Chọn mục tiêu</strong><span>Chọn nhân vật trên bản đồ hoặc chân dung trên thanh lượt.</span>`;
 dock.append(info,empty);
 const commands=$('.command-bottom'),side=$('.combat-player-panel');
 side.append(dock);dock.append(panel);
 for(const node of [...popover.children])if(!node.classList.contains('popover-buttons'))info.append(node);
 const wide=wideBattle;
 function sync(){
  const keys=$('#battle-view .bottom-note');
  if(wide.matches){$('.combat-column').append(commands);side.append(keys);}
  else{side.append(commands);$('.combat-column').append(keys);}
  delete panel.dataset.targetId;
  if(hero&&activeView==='battle'){renderUI();scheduleArenaFit();}
 }
 sync();
 wide.addEventListener('change',sync);
}
function renderTarget(){
 const panel=$('#target-panel'),skill=skillBy(mode);
 const chosen=selected&&selected!==hero&&(!selected.valve||bossField?.boss.hp>0)&&(selected.hp>0||skill?.sativaRaise&&selected.team!==hero.team||skill?.revive&&selected.team===hero.team);
 const unit=chosen?selected:wideBattle.matches?null:hero;
 panel.hidden=!unit;
 if(!unit||panel.dataset.targetId!==unit.id){
  if(panel.querySelector('[aria-describedby~="game-tooltip"]'))globalThis.RemnantUI.hideTooltip();
  if(panel.childNodes.length)panel.replaceChildren();
  delete panel.dataset.targetId;
 }
 if(!unit)return;
 const self=unit===hero;
 if(panel.dataset.targetId!==unit.id||panel.classList.contains('viewing-self')!==self){
  panel.dataset.targetId=unit.id;
  panel.classList.toggle('viewing-self',self);
  panel.dataset.team=unit.team;
  panel.parentElement.scrollTop=0;
  panel.innerHTML=`<div class="target-top">
   <span class="target-icon" role="button" tabindex="0" aria-label="Xem chỉ số" data-tooltip="Chỉ số hiện tại" data-tooltip-style="combat"><span class="target-face"></span><span class="combat-level"></span></span>
   <div><h3></h3><small></small></div>
   <button class="target-close" aria-label="Bỏ chọn mục tiêu">×</button>
  </div>
  <div class="target-health"><div><span>Máu</span><span data-target-hp></span></div><div class="meter hp"><i></i></div></div>
  <div class="target-health"><div><span>Năng lượng</span><span data-target-mana></span></div><div class="meter mana"><i></i></div></div>
  <div class="target-resource"></div>
  <div class="target-effect-groups"></div>
  <div class="target-hit-chance"><div><span>Tỉ lệ đánh trúng</span><b data-target-hit-chance></b></div><small data-target-hit-skill></small></div>
  <div class="target-kit"></div>`;
  panel.querySelector('.target-resource').innerHTML=budgetMarkup;
  panel.querySelector('.target-close').onclick=()=>{selected=null;if(pending)resetChoice();else renderUI();};
 }
 panel.querySelector('.target-close').hidden=!chosen;
 const hit=panel.querySelector('.target-hit-chance');
 hit.hidden=unit.team===hero.team;
 if(!hit.hidden){
  const info=targetHitInfo(unit);
  hit.querySelector('[data-target-hit-chance]').textContent=info.percent+'%';
  hit.querySelector('[data-target-hit-skill]').textContent=info.skill.name;
 }
 const icon=panel.querySelector('.target-icon');
 updateCombatPanel(icon.querySelector('.target-face'),combatPortraitHTML(unit));
 const level=icon.querySelector('.combat-level');
 level.hidden=!Number.isFinite(unit.level);
 level.textContent=unit.level??'';
 portraitStats(icon,unit);
 const name=panel.querySelector('h3');
 name.textContent=unit.name;
 name.dataset.combatName=combatNameKind(unit);
 panel.querySelector('.target-top small').textContent=unit.valve?'Áp suất '+unit.pressure+'% · Vặn van trong 1,5 m':unit.role||unit.classId||'';
 panel.querySelector('[data-target-mana]').closest('.target-health').hidden=!!unit.valve;
 panel.querySelector('.target-resource').hidden=!!unit.valve;
 panel.querySelector('[data-target-hp]').textContent=globalThis.RemnantUI.healthText(unit);
 globalThis.RemnantUI.renderHealthMeter(panel.querySelector('.meter.hp'),unit);
 panel.querySelector('[data-target-mana]').textContent=`${energyDisplay(unit.mana)} / ${energyDisplay(unit.maxMana)}`;
 panel.querySelector('.meter.mana i').style.width=(unit.maxMana>0?clamp(unit.mana/unit.maxMana*100,0,100):0)+'%';
 renderActionBudget(panel.querySelector('.target-resource'),unit);
 renderEffectGroups(panel.querySelector('.target-effect-groups'),unit,['positive','negative']);
 const kit=panel.querySelector('.target-kit'),ranked=!!encounterContext?.ranked;
 const list=unit.activeSkills&&unit.basic?[unit.basic,...unit.activeSkills]:unit.kit||[];
 const entries=M.skillList(unit,list),count=Math.max(ranked?5:0,entries.length);
 kit.classList.toggle('ranked-kit',ranked||count>=5);
 kit.setAttribute('aria-label',ranked?'Đánh thường và bốn kỹ năng mang vào Đấu trường':'Kỹ năng của mục tiêu');
 syncHTML(kit,Array.from({length:count},(_,i)=>targetSkillCard(entries[i],unit)).join(''));
}

function effectForDisplay(type,effect,unit){
 if(type==='poison'||type==='mutantPoison'){
  const e=globalThis.RemnantEffects.resolve({...effect,type});
  const source=units().find(a=>a.id===e.sourceId)||e.sourceOffense;
  if(source)e.dotAmount=C.periodicBase(unit,e,source);
  return e;
 }
 if(type==='foxFire')return {...effect,type,minimumDamage:globalThis.RemnantIrisha.markMinimum(effect,units().find(a=>a.id===effect.sourceId)||effect.sourceOffense||{})};
 return {...effect,type:effect.type||type,...(type==='shield'?{amount:unit.shield||0}:{}),...(type==='thunderArmor'?{reflectAmount:effect.scale*R.effectiveStat(unit,'innerPower')}: {}),...(type==='iceArmor'?{reflectAmount:effect.scale*R.effectiveStat(unit,'innerPower')}: {}),...(type==='sativaCurse'?{retaliationAmount:effect.retaliationPower*R.effectiveStat(units().find(a=>a.id===effect.sourceId)||effect.sourceOffense||{},'innerPower')}: {})};}
function targetSkillCard(skill,unit){
 if(!skill)return '<span class="target-skill">·</span>';
 const cd=cooldownRemaining((unit===hero?cooldowns:unit.cooldowns)?.[skill.id],unit.turnCount),lock=M.skillReason(unit,skill);
 return `<span class="target-skill${lock?' skill-locked':''}" tabindex="0" data-skill-locked="${!!lock}" data-skill-id="${skill.id}" data-cooldown="${cd}" data-tooltip="${escapeHTML(skill.name)}" data-tooltip-heading="${escapeHTML(skill.name)}" data-tooltip-html="${escapeHTML(skillTooltip(skill,unit)+(lock?`<p>${escapeHTML(lock)}</p>`:''))}"><span class="target-skill-icon">${R.skillIconHTML(skill)}</span>${skill.activation==='passive'?'':`<span class="skill-resource">${resourceIcon(skill.type,true,false)}</span>`}${lock?'<span class="skill-lock-badge">Khóa</span>':''}${cd?`<span class="cooldown-badge" aria-label="Còn ${cd} lượt hồi chiêu">${cd}</span>`:''}</span>`;
}
function renderEffectGroups(host,unit,kinds){const entries=globalThis.RemnantEffects.visibleStates(unit).filter(e=>kinds.includes(e.polarity));for(const kind of kinds){const list=entries.filter(e=>e.polarity===kind);let section=host.querySelector(`[data-effect-polarity="${kind}"]`);if(!list.length){section?.remove();continue;}if(!section){section=document.createElement('section');section.className='target-effects';section.dataset.effectPolarity=kind;section.innerHTML=`<small>${kind==='positive'?'Có lợi':'Bất lợi'}</small><div class="effect-tags"></div>`;kind==='positive'?host.prepend(section):host.append(section);}const tags=section.querySelector('.effect-tags');for(const button of tags.querySelectorAll('[data-effect]'))if(!list.some(e=>e.type===button.dataset.effect&&e.group===button.dataset.effectGroup))button.remove();for(const entry of list){let button=[...tags.children].find(b=>b.dataset.effect===entry.type&&b.dataset.effectGroup===entry.group);if(!button){button=document.createElement('button');button.type='button';button.innerHTML='<span class="effect-name"></span><span class="effect-turns"></span>';tags.append(button);}button.className='effect-tag effect-'+kind;button.dataset.effect=entry.type;button.dataset.effectGroup=entry.group;button.dataset.effectUnit=unit.id;button.setAttribute('aria-describedby','effect-bubble');button.querySelector('.effect-name').textContent=entry.name;const count=button.querySelector('.effect-turns');count.textContent=entry.effect.displayCount??(entry.permanent?entry.stacks:entry.turns);count.setAttribute('aria-label',entry.effect.durationLabel|| (entry.permanent?`${entry.stacks} lớp, đến hết trận`:`Còn ${entry.turns} lượt`));}}
 let empty=host.querySelector('.target-tip');if(!entries.length&&kinds.length===2){if(!empty){empty=document.createElement('p');empty.className='target-tip';empty.textContent='Không có hiệu ứng đang tác động.';host.append(empty);}}else empty?.remove();return entries.length;}
function renderHeroEffects(){for(const [id,kind]of [['hero-buffs','positive'],['hero-debuffs','negative']]){const rail=$('#'+id);rail.hidden=!renderEffectGroups(rail,hero,[kind]);if(rail.hidden&&rail.childNodes.length)rail.replaceChildren();}$('#hero-effects-empty').hidden=!$('#hero-buffs').hidden||!$('#hero-debuffs').hidden;refreshEffectBubble();}
function hideEffectBubble(){effectPinned=false;effectAnchor=null;$('#effect-bubble').hidden=true;}
function showEffectBubble(button,pin=false,refresh=false){const unit=units().find(u=>u.id===button.dataset.effectUnit),entry=globalThis.RemnantEffects.visibleStates(unit).find(e=>e.type===button.dataset.effect&&e.group===button.dataset.effectGroup);if(!entry)return hideEffectBubble();if(!refresh)globalThis.RemnantUI.announcePopup('effect-bubble');const effect=entry.effect,info=P.effectDetails(entry.type,effect,unit),bubble=$('#effect-bubble');effectPinned=pin;effectAnchor={unit:unit.id,type:entry.type,group:entry.group};bubble.className=`effect-bubble effect-${entry.polarity}`;const html=`<strong>${escapeHTML(info.name)}</strong><p>${escapeHTML(R.fullDamageNames(info.description))}</p><p class="effect-values">${escapeHTML(R.fullDamageNames(globalThis.RemnantEffects.details(effectForDisplay(entry.type,effect,unit))))}</p><div>${entry.effect.durationLabel?escapeHTML(entry.effect.durationLabel):entry.permanent?`<b>${entry.stacks} lớp</b> · Đến hết trận`:`Còn <b>${entry.turns} lượt</b>`} · Nguồn: ${escapeHTML(info.source)}</div>`;syncHTML(bubble,html);bubble.hidden=false;const rect=button.getBoundingClientRect(),width=Math.min(310,innerWidth-24);bubble.style.width=width+'px';const height=bubble.offsetHeight||170;bubble.style.left=Math.max(12,Math.min(rect.left,innerWidth-width-12))+'px';bubble.style.top=Math.max(12,Math.min(rect.top-height-10,innerHeight-height-12))+'px';}
function refreshEffectBubble(){if(activeView!=='battle'||!$('#character-screen').hidden)return hideEffectBubble();if(!effectAnchor)return;const button=[...$('#battle-view').querySelectorAll('[data-effect]')].find(b=>b.dataset.effectUnit===effectAnchor.unit&&b.dataset.effect===effectAnchor.type&&b.dataset.effectGroup===effectAnchor.group);if(!button)return hideEffectBubble();showEffectBubble(button,effectPinned,true);}
function scheduleCombatInfo(){if(combatInfoQueued)return;combatInfoQueued=true;const token=epoch;queueMicrotask(()=>{combatInfoQueued=false;if(token!==epoch||!hero)return;renderHeroVitals();renderTarget();renderHeroEffects();renderUnitButtons();renderHeroCombatStats();});}

function renderUnitButtons(){const holder=$('#unit-buttons'),rect=mapBounds(),bounds=field.getBoundingClientRect(),alive=units().filter(unit=>unit.hp>0||skillBy(mode)?.sativaRaise&&unit.hp<=0&&unit.team!==hero.team||skillBy(mode)?.revive&&unit.team===hero.team&&!unit.summonerId);holder.querySelectorAll('[data-unit]').forEach(button=>{if(!alive.some(unit=>unit.id===button.dataset.unit))button.remove();});for(const unit of alive){let button=holder.querySelector(`[data-unit="${unit.id}"]`);if(!button){button=document.createElement('button');button.type='button';button.className='unit-button';button.dataset.unit=unit.id;const name=document.createElement('span');name.className='unit-name';button.append(name);holder.append(button);}const name=button.querySelector('.unit-name');if(unit.beacon||unit.valve)name.style.setProperty('display','none','important');name.dataset.combatName=combatNameKind(unit);name.textContent=`${unit.name}${unit.hp<=0?' · Đã hạ gục':''}${globalThis.RemnantEffects.visibleStates(unit).length?' •':''}`;Object.assign(button.style,{left:`${rect.left-bounds.left+unit.x/MW*rect.width}px`,top:`${rect.top-bounds.top+unit.y/MH*rect.height+10*rect.scale}px`,width:`${Math.max(52,64*rect.scale)}px`,height:`${Math.max(Math.min(68,154*rect.scale),(80*(globalThis.RemnantActors?.heightFor(unit)||1)+44)*rect.scale)}px`,zIndex:String(Math.round(unit.y*10))});button.classList.toggle('is-revivable',unit.hp<=0);button.disabled=mode==='move'||unit===hero&&!canTargetHero();button.classList.toggle('is-self-target',unit===hero&&heroSelfTargeted());button.classList.toggle('is-selected',unit===hero?heroSelfTargeted():(selected===unit||!!pending?.targets?.includes(unit)));button.classList.toggle('is-hero',unit.team===hero.team);button.setAttribute('aria-pressed',String(unit===hero?heroSelfTargeted():(selected===unit||!!pending?.targets?.includes(unit))));button.setAttribute('aria-label',`${unit.name}, ${globalThis.RemnantUI.combatAmount(unit.hp)} trên ${globalThis.RemnantUI.combatAmount(unit.maxhp)} HP`);if(unit===hero){delete button.dataset.tooltip;delete button.dataset.tooltipHeading;continue;}button.dataset.tooltip=`${globalThis.RemnantUI.combatAmount(unit.hp)}/${globalThis.RemnantUI.combatAmount(unit.maxhp)} Máu${statusText(unit)?` · ${statusText(unit)}`:''}`;button.dataset.tooltipHeading=unit.name;}placeUnitNames(rect,bounds);}
function placeUnitNames(rect,bounds,actors=units()){
 const occupied=[],small=mobileCombat.matches;
 for(const unit of actors.filter(u=>u.hp>0).sort((a,b)=>a.y-b.y||a.x-b.x)){
  const button=$('#unit-buttons [data-unit="'+unit.id+'"]');
  if(!button)continue;
  const label=button.querySelector('.unit-name');
  const width=Math.min(small?110:160,Math.max(24,unit.name.length*(small?4.9:5.7)));
  const center=rect.left-bounds.left+unit.x/MW*rect.width;
  const x=small?clamp(center-width/2,3,bounds.width-width-3):center-width/2;
  const base=rect.top-bounds.top+unit.y/MH*rect.height+10*rect.scale-parseFloat(button.style.height);
  const step=small?11:15;
  let top=base;
  while(top>base-70&&occupied.some(r=>x<r.x+r.w+4&&x+width+4>r.x&&top<r.y+step-1&&top+step-1>r.y))top-=step;
  // Keep the label within the visible edge without pinning offscreen actors to it.
  const visible=small&&center>=0&&center<=bounds.width&&base+parseFloat(button.style.height)>0;
  label.style.left=visible?'calc(50% + '+(x+width/2-center)+'px)':'';
  top=visible?Math.max(1,top):top;
  label.style.top=top-base+'px';
  occupied.push({x,y:top,w:width});
 }
}
function trackMovingNames(all=false,actors=units()){
 if(!all&&!actors.some(u=>u.walk||u.fxLeapHeight))return;
 const rect=mapBounds(),bounds=field.getBoundingClientRect();let moved=false;for(const unit of actors)if(all||unit.walk||unit.fxLeapHeight){const button=$('#unit-buttons [data-unit="'+unit.id+'"]');if(button){button.style.left=rect.left-bounds.left+unit.x/MW*rect.width+'px';button.style.top=rect.top-bounds.top+unit.y/MH*rect.height+10*rect.scale+'px';moved=true;}}if(moved)placeUnitNames(rect,bounds,actors);}
function grappleReturnPoint(unit,skill){
 const point=unit.brunoHookStart;
 if(!point||point.turn!==unit.turnCount||dist(unit,point)<.05||dist(unit,point)>skill.grappleReturn+1e-9||R.effectiveStat(unit,'speed')===0)return null;
 return lineFree(unit,point,unit)?point:null;
}
// Prefer empty space near the selected point, even after panning or changing
// orientation. Use world positions rather than reading each label's DOM rect.
function placeCastActions(popover,rect,bounds){
 const width=popover.offsetWidth,height=popover.offsetHeight;
 const x=p=>rect.left-bounds.left+p.x/MW*rect.width;
 const y=p=>rect.top-bounds.top+p.y/MH*rect.height;
 const cx=x(pending.point),cy=y(pending.point);
 const occupied=units().filter(u=>u.hp>0||u===pending.target).map(u=>{
  const half=Math.max(21,34*rect.scale,Math.min(56,u.name.length*2.5));
  return {left:x(u)-half,right:x(u)+half,top:y(u)-Math.max(45,(80*(globalThis.RemnantActors?.heightFor(u)||1)+46)*rect.scale)-14,bottom:y(u)+12};
 });
 const above=cy-(pending.target?Math.max(54,130*rect.scale)+12:18)-height;
 const beside=cy-height/2-18;
 let score=Infinity;
 for(const [px,py] of [[cx,above],[cx,cy+18],[cx+width/2+40,beside],[cx-width/2-40,beside],[cx,above-32]]){
  const left=clamp(px-width/2,5,bounds.width-width-5),top=clamp(py,5,bounds.height-height-5);
  const overlap=occupied.reduce((area,r)=>area+Math.max(0,Math.min(left+width,r.right)-Math.max(left,r.left))*Math.max(0,Math.min(top+height,r.bottom)-Math.max(top,r.top)),0);
  if(overlap<score){
   score=overlap;
   popover.style.left=(left+width/2)+'px';popover.style.top=top+'px';
   if(!score)break;
  }
 }
}
function renderActionPopover(){const popover=$('#action-popover'),open=!!pending&&confirmOpen&&!busy&&!ended&&turn===hero?.id;popover.hidden=!open;
 const aim=$('#battle-aim');
 aim.hidden=!open;
 if(open){
  aim.classList.toggle('multiple',!!pending.targets);
  if(aim.dataset.skill!==pending.kind)aim.parentElement.scrollTop=0;
  aim.dataset.skill=pending.kind;
 }else delete aim.dataset.skill;
 $('#confirm').hidden=!open;$('#cancel').hidden=!open;if(!open)return;globalThis.RemnantUI.announcePopup('action-popover');const skill=skillBy(pending.kind),rect=mapBounds(),bounds=field.getBoundingClientRect();$('#confirm').disabled=!pending.valid;$('#popover-title').textContent=skill.name;$('#popover-resource').innerHTML=resourceIcon(skill.type);if(pending.targets){$('#popover-target').innerHTML=pending.targets.map(t=>`<button class="volley-pick" data-remove-pick="${escapeHTML(t.id)}" aria-label="Bỏ ${escapeHTML(t.name)}">${combatNameHTML(t)} <span aria-hidden="true">×</span></button>`).join('');}else if(pending.target)$('#popover-target').innerHTML=combatNameHTML(pending.target);else $('#popover-target').textContent=`${pending.point.x.toFixed(1)} m · ${pending.point.y.toFixed(1)} m`;$('#popover-detail').textContent=!pending.valid?pending.error:context()[1];let flank=$('#bruno-flank-choice');if(skill.flank){if(!flank){flank=document.createElement('button');flank.id='bruno-flank-choice';flank.type='button';$('#popover-detail').after(flank);}const landing=C.flankLanding(hero,pending.target,{actors:units(),free:p=>free(p,hero),terrainFree:p=>free(p,hero,false)});flank.textContent=landing?`${pending.flank!==false?'✓ Lướt':'Đứng yên'} · Điểm đáp ${landing.x.toFixed(1)}, ${landing.y.toFixed(1)}`:'Không có điểm đáp · Chém tại chỗ';flank.disabled=!landing;flank.onclick=()=>{pending.flank=pending.flank===false;renderActionPopover();};}else flank?.remove();
 let retreat=$('#bruno-return-choice');
 if(skill.grappleReturn&&hero.brunoHookStart?.turn===hero.turnCount){
  if(!retreat){retreat=document.createElement('button');retreat.id='bruno-return-choice';retreat.type='button';$('#popover-detail').after(retreat);}
  const point=grappleReturnPoint(hero,skill);
  retreat.textContent=point?(pending.retreat!==false?'✓ Giật dây về điểm bắn':'Đứng lại sau khi chém'):'Điểm bắn ngoài tầm hoặc bị chặn';
  retreat.disabled=!point;
  retreat.setAttribute('aria-pressed',String(!!point&&pending.retreat!==false));
  retreat.onclick=()=>{pending.retreat=pending.retreat===false;renderActionPopover();};
 }else retreat?.remove();
 popover.classList.toggle('invalid',!pending.valid);
 placeCastActions(popover,rect,bounds);
}
// One arrival cue per named buff. Step's second buff keeps its own indicator.
const rogueBuffCues={evasionBuff:'rogue-evasion',nextMove:'rogue-step',enchant:'rogue-enchant',mirage:'rogue-mirage',deathSeal:'rogue-death-seal'};
// Replay the original geometry from the stationary shadow. One disc covers all AoE victims.
function robinEcho({skill,origin,aim,source,results}){
 if(!results.length)return;
 const def={...V.describe(skill,source),shadowEcho:true};
 const flight=V.duration(def,'travel')/speed;
 const cast=pushFX(def,origin,aim,'cast');
 const release=cast.start+cast.duration;
 globalThis.RemnantRobin.animateShadow(source,aim,{skillId:skill.id,start:cast.start,release:cast.duration,flight,duration:cast.duration+flight+V.duration(def,'recover')/speed});
 const hits=def.area?[{target:aim,hit:true}]:results;
 hits.forEach(({target,hit},waveIndex)=>{
  const cue={...def,waveIndex},start=release+waveIndex*volleyInterval/speed;
  pushFX(cue,origin,target,'travel').start=start;
  if(hit)pushFX(cue,origin,target).start=start+flight;
 });
}
function tideCue(id,source,target,extra={}){
 pushFX({...V.describe({id:'fleurdelys-'+id,ownerId:'fleurdelys'},source),...extra},source,target);
}
const songBuffCues={courage:'courage',lifelineSong:'lifeline',carliaHarmony:'harmony',carliaDelay:'delay',carliaGuidance:'guidance',carliaDuet:'duet',carliaCoda:'coda'};
function songArrival(key,source,target){
 pushFX(V.describe({id:'carlia-'+key,ownerId:'carlia'},source),source,target);
}
// Historical party commands are replayed on rejoin. Only sonify live actions.
function liveAudio(){return !partyFight||!partyFight.history||partyFight.at>partyFight.history;}
function trackCompanion(type,data){
 if(battleLaunched&&!ended)achievements.companionEvent(battleHonors?.unit,type,data);
}
const combatContext={get ranked(){return !!encounterContext?.ranked;},trackCompanion,random:fightRand,get bossField(){return bossField;},get tower(){return tower;},get activeActorId(){return turn;},get battleEnded(){return ended;},addReanimated(unit){if(partyFight)unit.seat=units().find(a=>a.id===turn)?.seat;R.rollInitiative([unit],fightRand);if(unit.team==='hero')allies.push(unit);else enemies.push(unit);},actors:()=>units(),moveAllowed:(unit,from,to)=>M.segmentAllowed(unit,from,to,combatContext),lineClear:(a,b)=>lineOfSight(a,b),terrainFree:(p,unit=hero)=>free(p,unit,false),log:text=>log(text),emit(type,data){
 if(type==='hydraulic'){
  const {valve:v,kind,field:f}=data;
  v.fxKind=kind;v.fxTime=performance.now();v.fxSpeed=speed;
  if(kind==='pump'||kind==='alarm'||kind==='blast'){
   const b=f.boss;b.fxFacing=v.x<b.x?-1:1;b.fxRear=v.y<b.y;
   b.fxCast={skillId:'npc-vaulden-command',start:v.fxTime,release:380/speed,flight:150/speed,duration:860/speed,point:{x:v.x,y:v.y}};
  }
  if(liveAudio())sound.cue('valve-'+kind,v,speed);
  return;
 }
 if(type==='bossField'){
  if(bossField)bossField.burst={...data,start:performance.now()};
  floating(data.at,data.label,data.color);
  return;
 }
 if(type==='towerFreed'||type==='towerRevived'){
  const {source,target}=data;
  const def=globalThis.RemnantTowerFX.returnEffect(target,type==='towerRevived');
  pushFX(def,source||target,target);
  return;
 }
 if(type==='beacon'){
  const {tower,move,sector}=data,now=performance.now();
  if(move==='beam')Object.assign(tower,{previous:sector,flashStart:now,flashDuration:510/speed});
  if(move==='collapse')tower.fell=now;
  if(liveAudio())sound.phase('impact',tower,{id:'npc-orven-'+move},tower,speed);
  return;
 }
 if(type==='coast'){
  const {source,point,move}=data;
  const species=move==='spike'?'sandRay':['resonate','echo'].includes(move)?'reefSiren':move==='steal'?'ghostSailor':'tideCrab';
  const skill={id:'npc-'+species+'-'+move};
  pushFX(V.describe(skill,source),source,point);
  if(liveAudio())sound.phase('impact',source,skill,point,speed);
  globalThis.RemnantCoastMotion.cue(source,move,performance.now(),speed);
  return;
 }
 if(type==='resist'||type==='comboReady'){if(liveAudio())sound.event(type,data,speed);return;}if(type==='westSiphon')pushFX({lifeRay:true,westRay:true},data.target,data.source,'siphon');trackCompanion(type,data);recordBattleStats(type,data);if(liveAudio())sound.event(type,data,speed);scheduleCombatInfo();globalThis.RemnantClassMotion?.onEvent(type,data,performance.now(),speed);const unit=data.target;if(type==='damage'){
 if(tower&&unit.hp===0&&unit.team==='enemy'&&['towerRetainer','towerArbalist'].includes(unit.foeType)){
  const keeper=tower.enemies.find(a=>a.foeType==='towerKeeper'&&a.hp>0);
  const passive=keeper?.kit.find(s=>s.towerIcon==='bulwark');
  if(passive)skillImpact(keeper,passive,keeper);
 }
 if(data.effect==='thunderArmor'&&data.source)pushFX(V.describe({id:'zagreus-reflect'}),data.source,unit,'travel');
 // A boss death also despawns its living summons. Only count a recorded killing hit.
 if(unit.summonerId&&unit.foeType==='tombMummy'&&unit.team==='enemy'&&!unit.sativaReanimated&&unit.hp===0)unit.defeatedInCombat=true;
 if(!unit.structure&&unit.team==='enemy'&&!unit.sativaReanimated&&!unit.magnetAnchor&&!unit.coastShell&&!unit.beacon&&unit.hp===0&&encounterContext?.zoneId&&!partyFight&&!questKills.has(unit.id)){
  questKills.add(unit.id);
  const dungeonBoss=globalThis.RemnantWorld.ZONES[encounterContext.zoneId]?.dungeon?.boss;
  if(!unit.summonerId&&unit.rank!=='boss'&&unit.rank!=='miniboss'&&(!dungeonBoss||(unit.dungeonType||unit.foeType)!==dungeonBoss))achievements.addCount(profile,'kills');
  if(!encounterContext.tomb){
   const beforeItems=new Map(Q.questItems(profile).map(i=>[i.id,i.amount]));if(Q.recordKill(profile,encounterContext.zoneId,unit.foeType,Math.random,unit.level)){saveProfile();const gained=Q.questItems(profile).find(i=>i.amount>(beforeItems.get(i.id)||0));if(gained)notify(`+1 ${gained.name} · ${gained.amount} / ${gained.required}`);else if(unit.foeType==='alpha'&&Q.state(profile,'forest-vargan').status==='ready')notify('Đã tiêu diệt Sói Vương Vargan. Trở về Mickey để nhận thưởng.');else if(unit.foeType==='krokk'&&Q.state(profile,'rear-krokk').status==='ready')notify('Đã tiêu diệt Cá Sấu Chúa Krokk. Trở về Ivan để nhận thưởng.');else if(Q.state(profile,'irrawaThreat').status==='ready')notify('Đã hoàn thành Thanh trừ hiểm họa. Trở về Tu sĩ Von Schwarzer để nhận thưởng.');}
  }
 }
 unit.hit=performance.now();if(data.absorbed)floating(unit,`◇ ${data.absorbed}`,'#a6e2da');if(data.amount)floatingDamage(unit,data.amount,data.type,data.critical);if(data.effect==='foxFire'){
  if(data.amount>0)pushFX({...V.statusDef('foxFire'),foxTick:true,recipient:unit},unit,unit);
 }else if(data.effect){
  const def=V.statusDef(data.effect,data.source);
  if(def.periodicMark){
   if(data.amount>0)pushFX({...def,damagePulse:true},unit,unit);
  }else pushFX({...def,status:true},data.source||unit,unit);
 }
 if(data.critical)pushFX({style:'stab',color:'#ffb86b',radius:0,area:false,ground:false},unit,unit);}if(type==='waterBurst')tideCue('burst',data.source,unit);if(type==='fleurReturn'){floating(unit,`+${pretty(data.amount)}m`,'#92e8ed');tideCue('return',unit,unit);}if(type==='cooldownReset'){floating(unit,'HỒI CHIÊU','#a2e8ff');pushFX(V.statusDef('tidalForce',unit),unit,unit);}if(type==='revive'){floating(unit,`HỒI SINH +${data.amount}`,'#a8f0e6');if(data.source?.companionId==='fleurdelys')tideCue('rebirth',data.source,unit,{revive:true});else pushFX(V.statusDef('lifeFlow',unit),data.source||unit,unit);}if(type==='zagMove'){unit.zagMotion={projection:FLOOR_Y,from:data.from,to:data.to,start:performance.now(),duration:240/speed};pushFX(V.describe({id:'zagreus-step',ownerId:'zagreus',zagExpansion:true},unit),data.from,data.to,'transit');}
 if(type==='wrathLeap'){unit.wrathMotion={projection:FLOOR_Y,from:data.from,to:data.to,start:performance.now(),duration:320/speed};pushFX(V.describe(data.skill||{id:'wrathnar-crash',ownerId:'wrathnar',wrathExpansion:true,radius:1.8},unit),data.from,data.to,'transit');}
 if(type==='houndDepart')unit.fxHoundExit={start:performance.now(),duration:(data.expired?680:450)/speed,expired:data.expired};
 if(type==='samairaLeap'){
  unit.fxRear=data.to.y-data.from.y<-.02;
  const leap=pushFX(V.describe({id:'samaira-cross-pounce'},unit),data.from,data.to,'transit');
  leap.duration=globalThis.RemnantSamaira.leapMs/speed;
  unit.samairaMotion={projection:FLOOR_Y,from:data.from,to:data.to,start:performance.now(),duration:globalThis.RemnantSamaira.leapMs/speed};unit.fxFacing=data.to.x>=data.from.x?1:-1;}if(type==='healthHold'&&data.amount&&unit.hp>0)floating(unit,`${data.released?'Trả':'Giữ'} ${globalThis.RemnantUI.combatAmount(data.amount)} Máu`,'#9cd6f5');if(data.amount>0&&data.source?.companionId==='carlia'&&(type==='shield'||type==='heal'&&['heal','lifeline','concerto','carliaDelay'].includes(data.kind))){
 if(data.source.passives?.supportOutput)songArrival('echo',data.source,unit);
 if(type==='shield')songArrival('shelter',data.source,unit);
}
if(type==='heal'){floating(unit,`+${data.amount}`,data.kind==='drain'||data.kind==='lifesteal'?'#e5a0b4':'#c1e69e',{healAmount:data.amount});if(data.foxHeal&&data.amount>0){
 const ray=pushFX({foxId:'heal',area:false,ground:false},data.foxHeal,unit,'siphon');
 ray.recipient=unit;
}else if(data.source?.companionId==='carlia'&&['heal','concerto'].includes(data.kind))songArrival('serenity',data.source,unit);else if(unit.classId==='Warlock'&&['drain','lifesteal','soulReap','soulFurnace','soulBind'].includes(data.kind))warlockRecovery(unit,data);else if(data.kind==='madnessEcho')pushFX(V.describe({id:'anastasia-echo'},unit),unit,unit);else if(data.kind==='bloodSpirit')pushFX(V.describe({id:'ranger-bloodspirit'},unit),data.source||unit,unit);else if(data.source&&['drain','lifesteal','soulBind'].includes(data.kind)){for(const source of data.sources||[data.source])pushFX({style:'drain',color:data.kind==='soulBind'?'#69d9aa':V.COLORS.blood,area:false,ground:false},source,unit,'siphon');}else pushFX(V.statusDef('regen',unit),data.source||unit,unit);}if(type==='shield'){floating(unit,`+${data.amount} khiên`,'#a6e2da');if(data.source?.companionId!=='carlia')pushFX(V.statusDef('shield',unit),unit,unit);}if(type==='energy'&&unit.hp>0)pushFX({style:'energy',color:V.COLORS.energy,area:false,ground:false},unit,unit);if(type==='effect'){
 const rogueBuff=rogueBuffCues[data.effect.type];
 if(data.effect.type==='robbedStats'&&data.source?.classId==='Ranger')pushFX(V.describe({id:'ranger-transfer'},data.source),unit,data.source);
 const lionBuff={lionPride:'pride',lionFist:'lionfist',goldMane:'goldmane'}[data.effect.type];
 const tideBuff={waterMark:'mark',waterHarmony:'harmony',lifeFlow:'rebirth',tideWave:'wave',tideAccord:'accord'}[data.effect.type];
 if(data.effect.type==='deathblade'||data.effect.type==='hide'&&unit.companionId==='robin')
  pushFX(V.describe({id:'robin-'+data.effect.type,ownerId:'robin'}),unit,unit);
 else if(data.effect.type==='npcVengeance'&&unit.foeType==='silverlion')
  pushFX(V.describe({id:'npc-silverlion-vengeance',kind:'self'},unit),unit,unit);
 else if(tideBuff)tideCue(tideBuff,data.source||unit,unit);
 else if(lionBuff)pushFX(V.describe({id:'cynthia-'+lionBuff}),unit,unit);
 else if(songBuffCues[data.effect.type]&&data.source?.companionId==='carlia'&&!(data.effect.type==='carliaGuidance'&&data.effect.accuracy>data.effect.baseAccuracy))songArrival(songBuffCues[data.effect.type],data.source,unit);
 else if(data.effect.type==='mindBurden'||data.effect.type==='nightmareVessel'){
  pushFX(V.describe({id:data.effect.type==='mindBurden'?'anastasia-burden':'anastasia-surrogate'},data.source),data.source||unit,unit);
 }else if(rogueBuff&&data.source?.classId==='Rogue'){
  pushFX(V.describe({id:rogueBuff,kind:rogueBuff==='rogue-death-seal'?'enemy':'self'},data.source),data.source,unit);
 }else if(data.effect.type==='endurance'&&unit.classId==='Fighter')pushFX({...V.describe({id:'fighter-endurance'},unit),stacks:data.effect.stacks||1},unit,unit);else if(data.effect.type==='foxFire')pushFX({...V.statusDef('foxFire'),recipient:unit},unit,unit);
 else pushFX({...V.statusDef(data.effect.type,unit),status:true},data.source||unit,unit);globalThis.RemnantForestMotion?.onEffect(unit,data.effect,performance.now());}if(type==='miss'){floating(unit,'NÉ','#c9e8bc');unit.fxDodge=performance.now();}if(type==='psychicSwordMove'){data.source.psychicMotion={from:data.from,to:data.to,start:performance.now(),duration:260/speed};if(!V.reduced())pushFX({...V.describe({id:'cynthia-echo'}),swordRecall:true},data.from,data.to,'travel').duration=260/speed;}
 if(type==='psychicCircle')pushFX({...V.describe({id:'cynthia-pincer',radius:data.radius}),fromSword:true},data.point,data.point);
 if(type==='psychicSwap'){pushFX(V.describe({id:'cynthia-swap'}),data.from,data.to);renderUnitButtons();}
 if(type==='psychicTrip'){
  pushFX({...V.describe({id:'cynthia-thread'}),ground:true},data.wire.a,data.wire.b);
  if(data.result.hit)pushFX(V.statusDef('psychicSword',unit),unit,unit);
 }
 if(type==='psychicGuard'){pushFX(V.statusDef('psychicSword',unit),unit,unit);}if(type==='casterPulse'){pushFX({...V.describe(data.skill,data.source),pulse:true},data.source,unit);}if(type==='buffSteal'){pushFX(V.statusDef('soulReap',unit),unit,data.source,'siphon');}if(type==='martialBurst'){pushFX({...V.describe({id:data.skillId,radius:data.radius,kind:data.radius?'area':'enemy'},data.source),detonate:data.skillId==='rogue-death-seal'},data.source||unit,unit);}if(type==='robinCopy')robinEcho(data);
 if(type==='robinMove'){const def=V.describe({id:'robin-pursuit',ownerId:'robin'});
 const trail=pushFX(def,data.from,data.to,'transit');
 unit.fxRobinRush={from:data.from,to:data.to,start:trail.start,duration:trail.duration,projection:FLOOR_Y};
 pushFX(def,data.from,data.to).start=trail.start+trail.duration;renderUnitButtons();}if(type==='robinFX')pushFX(V.describe(data.skill,data.source),data.origin,data.target,data.phase);if(type==='companionSkillFX'){
 const def=V.describe(data.skill,data.source);
 // Song Tấu already carries the twin-note trail for this follow-up.
 if(!data.skill.carliaFollowup){
  const fx=pushFX({...def,triggered:true,area:false,ground:false,shape:null},data.source,unit,data.phase);
  if(def.talosId==='thunderfield')Object.assign(fx,{area:true,ground:true,radius:1.8});
  if(def.ravenId==='landing'){
   Object.assign(fx,{area:true,ground:true,radius:2});
   fx.start+=globalThis.RemnantSamaira.leapMs/speed;
  }
  if(def.ravenId==='guide')fx.guideShield=true;
  if(def.ravenId==='cross'&&data.source.species==='soulHound'){
   fx.ravenId='cross-pounce';fx.phase='impact';fx.start+=globalThis.RemnantSamaira.leapMs/speed;
  }
  if(def.tideId==='twin-second')fx.start+=160/speed;
 }
 if(data.skill.id==='samaira-commanded-pounce'||data.animateBasic){
  if(data.source.species==='soulHound')data.source.fxRear=unit.y-data.source.y<-.02;
  data.source.fxFacing=unit.x<data.source.x?-1:1;
  data.source.fxCast={style:def.style,action:def.monsterAction,skillId:(data.skill||data.source.basic)?.id,start:performance.now(),release:0,flight:V.duration(def,'travel')/speed,duration:V.duration(def,'travel')/speed,point:{x:unit.x,y:unit.y}};
 }
}if(type==='parry'){floating(data.source,'ĐOẠT KÍCH','#f4d294');const start=performance.now();data.source.fxFacing=unit.x<data.source.x?-1:1;data.source.fxCast={style:'counter',skillId:'bruno-riposte',start,release:80/speed,flight:100/speed,duration:420/speed,point:{x:unit.x,y:unit.y}};}if(type==='shieldBreak'){floating(unit,'PHÁ KHIÊN','#8ed7f4');}if(type==='carliaSave'){floating(unit,'MIỄN TỬ · 1 MÁU','#b9f0ce');}if(type==='counter'){const def=V.describe(data.skill||data.source.basic,data.source);data.source.fxFacing=unit.x<data.source.x?-1:1;data.source.fxRear=unit.y<data.source.y;data.source.fxCast={reaction:true,style:def.style,action:def.monsterAction,skillId:(data.skill||data.source.basic)?.id,start:performance.now(),release:0,flight:V.duration(def,'travel')/speed,duration:V.duration(def,'travel')/speed,point:{x:unit.x,y:unit.y}};pushFX({...def,riposte:true},data.source,unit,'travel');log(`${data.source.name} phản công ${unit.name}.`);}}};
function healUnit(unit,amount){return C.heal(unit,amount,combatContext);}
function healHero(amount){return healUnit(hero,amount);}
function floatingDamage(unit,amount,type,critical){
  const rect=mapBounds(),bounds=field.getBoundingClientRect(),appearance=damageAppearance(type,critical),node=document.createElement('span'),holder=$('#damage-numbers');
  const lane=holder.querySelectorAll(`[data-damage-unit="${unit.id}"]`).length;
  node.className=`damage-number damage-${type}${critical?' damage-critical':''}`;node.dataset.damageType=type;node.dataset.critical=String(critical);node.dataset.damageUnit=unit.id;
  node.dataset.worldX=String(unit.x);node.dataset.worldY=String(unit.y);node.dataset.damageLane=String(lane);node.textContent=String(globalThis.RemnantUI.combatAmount(amount));node.setAttribute('aria-label',`${unit.name} nhận ${globalThis.RemnantUI.combatAmount(amount)} sát thương ${DAMAGE_TYPES[type].label}${critical?' chí mạng':''}`);
  Object.assign(node.style,{left:`${rect.left-bounds.left+unit.x/MW*rect.width+(lane%2?16:0)}px`,top:`${rect.top-bounds.top+unit.y/MH*rect.height-45*rect.scale-lane*19}px`,color:appearance.color,fontWeight:String(appearance.weight),fontSize:`${Math.max(critical?21:17,(critical?29:24)*rect.scale)}px`,animationDuration:`${1100/speed}ms`});
  holder.append(node);setTimeout(()=>node.remove(),1100/speed);
}
function positionFloatingDamage(){
 const labels=$('#damage-numbers').querySelectorAll('[data-world-x]');
 if(!labels.length)return;
 const rect=mapBounds(),bounds=field.getBoundingClientRect();
 for(const node of labels){const lane=Number(node.dataset.damageLane)||0;node.style.left=`${rect.left-bounds.left+Number(node.dataset.worldX)/MW*rect.width+(lane%2?16:0)}px`;node.style.top=`${rect.top-bounds.top+Number(node.dataset.worldY)/MH*rect.height-45*rect.scale-lane*19}px`;}}
function landingNear(target,source=hero,maxDistance=Infinity){const candidates=[];for(let i=0;i<24;i++){const a=i*Math.PI/12,p={x:target.x+Math.cos(a),y:target.y+Math.sin(a)};if(free(p,source)&&M.segmentAllowed(source,source,p,combatContext)&&dist(source,p)<=maxDistance)candidates.push(p);}return candidates.sort((a,b)=>dist(source,a)-dist(source,b))[0]||null;}
function checkZones(unit,from={x:unit.x,y:unit.y}){globalThis.RemnantCaster.touch(unit,from,combatContext);if(unit.hp<=0)return;for(const zone of zones)if(units().find(a=>a.id===zone.sourceId)?.team!==unit.team&&!zone.visited.has(unit.id)&&crossingFraction(from,unit,zone)!==null){zone.visited.add(unit.id);C.applyEffect(units().find(a=>a.id===zone.sourceId)||mainHero,unit,zone.skill.zoneStatus,combatContext);}}
async function resolveKnockbacks(source,token){for(const target of units()){if(!target.pendingKnockback)continue;const raw=target.pendingKnockback;delete target.pendingKnockback;if(target.hp<=0)continue;const spec=typeof raw==='number'?{distance:raw,sourceId:source.id,origin:source}:raw,owner=units().find(a=>a.id===spec.sourceId)||source;if(globalThis.RemnantWrathnar.blocksMove(owner,target))continue;const plan=(spec.pull?C.pullPath:C.knockbackPath)(spec.origin||owner,target,spec.pull?(spec.fixedDistance?Math.max(.78,dist(spec.origin||owner,target)-spec.fixedDistance):spec.meleeRange):spec.distance,{actors:units(),terrainFree:p=>free(p,target,false),source:owner});if(dist(plan.point,plan.from)>.001){if(spec.pull&&spec.fixedDistance&&owner.companionId==='bruno'&&liveAudio())sound.event('brunoPull',{source:owner,target},speed);await animateMove(target,[plan.from,plan.point],token,true);globalThis.RemnantWrathnar.forcedMoved(owner,target,plan.from,combatContext);if(spec.fixedDistance)target.lastBrunoPull={sourceId:owner.id,turn:owner.turnCount};}if(token!==epoch)return;C.knockbackCollision(owner,target,plan.blocker,spec.collision,combatContext);}}
function crossingFraction(from,to,trap){
  const dx=to.x-from.x,dy=to.y-from.y,fx=from.x-trap.x,fy=from.y-trap.y;
  const c=fx*fx+fy*fy-trap.radius*trap.radius;if(c<=0)return 0;
  const a=dx*dx+dy*dy;if(a<1e-10)return null;
  const b=2*(fx*dx+fy*dy),discriminant=b*b-4*a*c;if(discriminant<0)return null;
  const t=(-b-Math.sqrt(discriminant))/(2*a);return t>=0&&t<=1?t:null;
}
function triggerTraps(unit,from={x:unit.x,y:unit.y}){
  if(unit.hp<=0)return false;
  const to={x:unit.x,y:unit.y};
  const crossings=traps.filter(trap=>units().find(a=>a.id===trap.sourceId)?.team!==unit.team).map(trap=>({trap,t:crossingFraction(from,to,trap)})).filter(item=>item.t!==null).sort((a,b)=>a.t-b.t);
  for(const {trap,t} of crossings){
    traps=traps.filter(item=>item!==trap);const owner=units().find(a=>a.id===trap.sourceId)||mainHero;
    if(liveAudio())sound.phase('trigger',owner,trap.skill,trap,speed);
    const result=C.attack(owner,unit,{...trap.skill,brunoIndirect:true},combatContext);if(result.hit)pushFX({...V.describe(trap.skill,owner),trigger:true},trap,trap);
    log(`${unit.name} kích hoạt ${trap.skill.name}: ${result.hit?`${result.damage} sát thương`:'địch đã né được'}.`,true);
    if(unit.hp<=0||unit.statuses.root||unit.statuses.entangle||unit.statuses.freeze){unit.x=from.x+(to.x-from.x)*t;unit.y=from.y+(to.y-from.y)*t;return true;}
  }
  return false;
}
async function animateMove(unit,path,token,forced=false,motionSkill=null){
 const surface=encounterContext?.ranked?'ranked':encounterContext?.zoneId;
 let travelled=0,interrupted=false;
 const shedRoses=forced?null:V.roseTrail(unit,(def,at)=>pushFX(def,at,at));
 if(!forced)globalThis.RemnantClassMotion?.beginMove(unit,motionSkill,path,performance.now(),speed);unit.fxMoveStart=performance.now();unit.fxForcedMove=forced;for(let index=1;index<path.length;index++){if(unit.hp<=0||!forced&&(unit.statuses.root||unit.statuses.entangle||unit.statuses.freeze||unit.statuses.stun||unit.statuses.goldBind))break;const from={x:unit.x,y:unit.y},to=path[index],distance=dist(from,to);if(distance<1e-9)continue;const duration=distance*165/speed,start=performance.now();let stopped=false;await new Promise(resolve=>{function tick(now){if(token!==epoch)return resolve();
 // Process identical collision samples at every refresh rate, including background wakes.
 const steps=Math.ceil(distance/.11),due=Math.min(steps,Math.floor((now-start)*60/1000));
 if(partyFight&&(tick.step||0)>=due)return actionFrame(tick);
 do{
 const previous={x:unit.x,y:unit.y};const progress=partyFight?Math.min(1,(tick.step=(tick.step||0)+1)/steps):Math.min(1,Math.max(0,(now-start)/duration));const desired={x:from.x+(to.x-from.x)*progress,y:from.y+(to.y-from.y)*progress},fieldClipped=M.clip(unit,previous,desired,combatContext),clipped=M.moveSegment(unit,previous,fieldClipped,combatContext,{forced});unit.x=clipped.x;unit.y=clipped.y;shedRoses?.(previous,unit);const fieldStopped=dist(clipped,desired)>.0001;M.sync(combatContext);globalThis.RemnantBruno.sync(combatContext,{moved:unit,from:previous});unit.fxRear=to.y-from.y<-.02;unit.fxFacing=to.x-from.x<-.01?-1:to.x-from.x>.01?1:unit.fxCast?.moveReverse?unit.fxCast.moveFacing:unit.fxFacing||1;if(unit.fxCast?.moveReverse){unit.fxFacing*=-1;unit.fxRear=!unit.fxRear;}
 const gait=unit.fxStride||0;
 unit.fxStride=gait+dist(previous,unit)/2.2;
 if(!forced&&!motionSkill&&liveAudio())sound.footsteps(surface,gait,unit.fxStride,unit,speed);
 unit.walk=unit.fxStride||.001;globalThis.RemnantIrisha.syncAura(units());checkZones(unit,previous);if(bossField)BossField.touch(bossField,unit,combatContext,previous);
 const blocked=fieldStopped||unit.hp<=0||unit.statuses.goldBind||unit.statuses.stun||unit.statuses.freeze||Y.triggerWires(unit,previous,combatContext)||triggerTraps(unit,previous);
 travelled+=dist(previous,unit);
 if(!forced&&!motionSkill)C.walked(unit,dist(previous,unit),combatContext);
 if(forced)CP.forcedStep(unit,previous,combatContext);
 if(blocked||unit.hp<=0){interrupted=true;stopped=true;return resolve();}if(progress>=1)return resolve();
 }while(partyFight&&tick.step<due);
 actionFrame(tick);}actionFrame(tick);});if(token!==epoch||stopped)break;}unit.fxMoveStopGait=globalThis.RemnantActors?.motion(unit,performance.now()).gait??1;unit.walk=0;unit.fxMoveStop=performance.now();delete unit.fxForcedMove;renderUnitButtons();return {travelled,interrupted};}
function warlockRecovery(unit,data){
 if(!(data.amount>0))return;
 const now=performance.now();
 for(const source of data.sources||[data.source]){
  if(!source||source.team===unit.team)continue;
  // Drain and omnivamp can heal independently from the same hit.
  if(effects.some(e=>e.lifeRay&&e.fromId===source.id&&e.toId===unit.id&&now-e.start<100/speed))continue;
  pushFX({lifeRay:true,fromId:source.id,toId:unit.id,area:false,ground:false},source,unit,'siphon');
 }
}
function pushFX(def,from,to,phase='impact'){const e=V.entry(def,from,to,phase,performance.now(),speed);effects.push(e);if(effects.length>180)effects=effects.slice(-180);return e;}
const volleyInterval=V.volleyInterval;
async function playSkill(source,skill,point,token,bladeCast=null){if(token!==epoch)return false;source.fxRanged=!!skill.dualAttack&&dist(source,point)>1.5;// Freeze both endpoints before a dash, recall or swap can move the live sword.
 const def=V.describe(skill,source),start=performance.now();
 if(def.foxId)def.foxCaster=source;
 if(skill.zagBeam)def.range=globalThis.RemnantZagreus.beamRange(source,point,combatContext);
 if(def.robinId&&!skill.projectilePoints&&(skill.strikes||skill.projectiles))skill={...skill,projectilePoints:C.volleyTargets(skill,[point])};
 if(skill.returningBlade)def.range=C.bladeRange(source,skill,point,combatContext);
 let swordCast;
 if(def.lionId){
  const a=Y.anchor(source),origin=skill.psychicCircles?source:skill.castOrigin||Y.sourcePoint(source,skill);
  if(skill.psychicCircles)point=source;
  if(!origin)return false;
  if((skill.psychicWard||skill.psychicSwap||skill.psychicConfluence)&&a)point={x:a.x,y:a.y};
  skill={...skill,castOrigin:{x:origin.x,y:origin.y}};
  swordCast={from:skill.castOrigin,to:{x:point.x,y:point.y}};
 }
 source.fxRear=def.talosId==='shock'?false:def.ravenId&&source.companionId==='samaira'?def.ravenGun:globalThis.RemnantClassMotion?.forUnit(source)?.pack.reverseMoves?.includes(skill.id)?source.fxRear:point.y-source.y<-.02;source.fxFacing=point.x-source.x<-.01?-1:point.x-source.x>.01?1:source.fxFacing||1;source.fxCast={swordCast,annihilation:skill.annihilation,style:def.style,action:def.monsterAction,skillId:skill.id,landed:source.classId==='Paladin'&&skill.id==='paladin-leap',start,release:V.duration(def,'cast')/speed,flight:V.duration(def,'travel')/speed,duration:(V.duration(def,'cast')+V.duration(def,'travel')+V.duration(def,'recover'))/speed,point:{x:point.x,y:point.y}};globalThis.RemnantClassMotion?.syncCast(source,skill,source.fxCast,bladeCast?.count);pushFX(def,skill.castOrigin||source,point,'cast');
 if(liveAudio())sound.phase('cast',source,skill,point,speed);
 await delay(V.duration(def,'cast'));if(token!==epoch)return false;
 if(liveAudio())sound.phase('travel',source,skill,point,speed);
 if(bladeCast?.count&&!skill.returningBlade){for(let i=0;i<bladeCast.count;i++){
 if(skill.shardWaves&&liveAudio())sound.phase('wave',source,skill,point,speed);
 if(i===1&&skill.rangerTwin&&liveAudio())sound.phase('second',source,skill,point,speed);
 pushFX({...def,...(skill.rangerTwin&&i===1?{color:'#ffffff'}:{}),waveIndex:i},skill.castOrigin||source,point,'travel');await delay(V.duration(def,'travel')/(bladeCast.count===4?2:1));if(token!==epoch)return false;const hit=bladeCast.strike();
 if(skill.rangerTwin&&hit?.hit)pushFX({...def,waveIndex:i},source,hit.target);
 }return token===epoch;}if(skill.projectilePoints){for(const [index,target]of skill.projectilePoints.entries()){if(index)await delay(volleyInterval);if(token!==epoch)return false;pushFX({...def,waveIndex:index},skill.castOrigin||source,target,'travel');}}else pushFX(def,skill.castOrigin||source,point,'travel');if(skill.psychicPincer&&Y.isPincer(source,point,combatContext))pushFX({...def,style:'cleave'},Y.anchor(source),point,'travel');if(bladeCast){await delay(V.duration(def,'travel')/2);if(token!==epoch)return false;bladeCast.strike();if(skill.returningBlade&&liveAudio())sound.phase('return',source,skill,point,speed);await delay(V.duration(def,'travel')/2);if(token!==epoch)return false;bladeCast.strike();}else await delay(V.duration(def,'travel'));return token===epoch;}
async function playTransit(source,skill,destination,token){
 if(liveAudio())sound.phase('transit',source,skill,destination,speed);
 source.fxFacing=destination.x<source.x?-1:1;source.fxRear=destination.y<source.y;const def=V.describe(skill,source);if(!globalThis.RemnantActors?.reduced())globalThis.RemnantClassMotion?.beginTransit(source,skill,performance.now(),V.duration(def,'travel')/speed);pushFX(def,source,destination,'transit');if((skill.leap||source.classId==='Paladin'&&skill.id==='paladin-leap')&&!globalThis.RemnantActors?.reduced()){const start=performance.now(),from={x:source.x,y:source.y},duration=420/speed;source.fxCast={transit:true,style:def.style,action:def.monsterAction,skillId:skill.id,start,release:source.classId==='Paladin'?duration*.25:0,flight:source.classId==='Paladin'?duration*.5:duration,duration:duration+100};await new Promise(resolve=>{function jump(now){if(token!==epoch)return resolve();const p=Math.min(1,(now-start)/duration);source.x=from.x+(destination.x-from.x)*p;source.y=from.y+(destination.y-from.y)*p;source.fxLeapHeight=def.south==='charge'?0:Math.sin(p*Math.PI)*42;if(p<1)actionFrame(jump);else resolve();}actionFrame(jump);});delete source.fxLeapHeight;if(source.classId==='Paladin'&&skill.id==='paladin-leap'){source.x=from.x;source.y=from.y;}}else await delay(V.duration(def,'travel'));if(token!==epoch)return false;if(!def.south&&def.ironId!=='fate'&&def.forestMove!=='stride'&&def.forestMove!=='coil')pushFX({...def,area:false,ground:false},destination,destination);return true;}
function skillImpact(source,skill,point,result){
 if(liveAudio()&&(result?.hits||skill.kind==='self'||skill.kind==='area'||skill.kind==='zone')){
  sound.phase('impact',source,skill,point,speed,result);
  // Both knives resolve in the same tick. Keep the second contact only for two real hits.
  if(skill.id==='rogue-poison-twin'&&result?.results?.filter(h=>h.hpDamage>0).length===2)
   sound.phase('second',source,skill,point,speed);
 }
 // Twin shots already resolve at each arrow's arrival.
 if(skill.rangerTwin)return;
 const def=V.describe(skill,source);
 if(def.towerMove){
  if(def.towerMove==='gourd')def.captured=!!point.trappedUntil;
  if(def.towerMove==='sword')def.draining=source.vampUntil>source.turnCount;
  if(def.towerMove==='rope')def.bound=!!result?.results?.some(r=>r.target?.hp>0&&r.target.statuses?.root);
  if(def.towerMove==='command'){
   for(const ally of Tower.guards(source,units()))pushFX(def,source,ally);
  }else if(result?.hits||skill.kind==='self'||skill.kind==='area')pushFX(def,source,point);
  return;
 }
 if(def.coast){pushFX(def,source,source.echoShell&&skill.coastDelay==='shell'?source.echoShell:point);return;}
 if(skill.returningBlade)def.range=C.bladeRange(source,skill,point,combatContext);
 if(def.foxId==='blessing'){pushFX(def,source,point);return;}
 if(def.lionId&&def.area){
  const endpoints=source.fxCast?.skillId===skill.id&&source.fxCast.swordCast;
  pushFX(def,endpoints?.from||skill.castOrigin||source,endpoints?.to||point);return;
 }
 if(skill.zagBeam)def.range=globalThis.RemnantZagreus.beamRange(source,point,combatContext);
 if(skill.zagField||skill.zagStep)return; // emitted at the actual field / dash location
 if((def.forestMove||def.south)&&def.self){
  pushFX(def,source,skill.npcAllyTarget?point:source);
  if(def.forestType==='greatBear'&&skill.npcAllies)for(const ally of units()){
   if(ally!==source&&ally.team===source.team&&ally.hp>0&&skill.allySpecies.includes(ally.foeType))pushFX(def,ally,ally);
  }
  return;
 }
 if(def.ironId==='crash'&&source.wrathMotion){
  const leap=source.wrathMotion;
  pushFX(def,leap.from,leap.to).start=leap.start+leap.duration;return;
 }
 if(def.ironId&&def.self&&!def.area){pushFX(def,source,skill.kind==='self'?source:point);return;}
 if(def.talosId&&def.self){
  if(skill.zagStorm)Object.assign(def,{ground:true,area:true,radius:1.8});
  pushFX(def,source,source);return;
 }
 if(def.ravenId==='landing'||def.ravenId==='bind')return; // emitted by the resolved hound action
 if(def.ravenId==='summon'||def.ravenId==='rose'){pushFX(def,source,skill.summon?point:source);return;}
 if(def.banditId&&['siphon','shatter'].includes(def.banditId))def.directStrike=true;if(def.area){if(skill.id==='paladin-sunlight')def.supportLanded=!!result?.results?.some(hit=>hit.hit);pushFX(def,source,skill.kind==='self'&&!skill.psychicSever&&!skill.psychicKit?source:point);return;}let wave=0;
for(const hit of result?.results||[]){
 const index=wave++;
 if(index&&skill.fleurTwin)continue;
 if(!hit.hit)continue;
 const twin=skill.id==='rogue-poison-twin'||def.robinId&&(skill.strikes||skill.projectiles);
 const fx=pushFX({...def,area:false,ground:false,...(twin?{waveIndex:index}:{})},skill.castOrigin||source,hit.target);
 if(def.forestType==='tattankhamun'&&def.forestMove==='bind'&&hit.target.pendingKnockback?.pull)fx.b=hit.target;
 if(def.forestType==='failedSubject'&&def.forestMove==='combo'){
  fx.waveIndex=index;
  fx.start+=index*110/speed;
 }
 if(twin&&index===0)fx.start-=volleyInterval/speed;
}if(!R.damageTypeOf(skill)&&(skill.extraMove||skill.dash||def.dreamId==='veil'||def.banditId==='riposte'||(def.casterFamily==='Ranger'||def.casterFamily==='Warlock'||def.casterFamily==='Wizard')&&def.self))pushFX(def,source,source);}
function floating(unit,text,color,options={}){
 const now=performance.now();
 if(options.healAmount){const previous=effects.find(e=>e.type==='text'&&e.healingUnit===unit.id&&e.color===color&&now-e.start<100/speed);if(previous){previous.healAmount+=options.healAmount;previous.text=`+${previous.healAmount}`;return;}}
 effects.push({...options,...(options.healAmount?{healingUnit:unit.id}:{}),type:'text',start:now,duration:1100/speed,a:{x:unit.x,y:unit.y-1},text,color});
}
function gainXP(amount){profile.xp+=amount;const previous=profile.level;while(profile.level<R.MAX_LEVEL&&profile.xp>=xpRequired(profile.level)){profile.xp-=xpRequired(profile.level);profile.level++;}if(profile.level===R.MAX_LEVEL)profile.xp=0;profile=normalizeProfile(profile,{test:playingTest});if(profile.level>previous)sound.cue('level');return profile.level-previous;}
const reportKeys=['dealt','taken','healed','absorbed'];
function teamTotals(members){
 return reportKeys.map(key=>members.reduce((sum,u)=>sum+(totalsFor(u.id)[key]||0),0));
}
function presentResult(outcome){
 const e=encounterContext,boss=encounterBoss(),panel=$('#result');
 if(e&&!partyFight){
  const leave=$('#leave-battle');
  leave.title=e.ranked?'Về Đấu trường':'Trở lại bản đồ';
  leave.setAttribute('aria-label',leave.title);
 }
 panel.hidden=false;
 panel.dataset.outcome=outcome;
 panel.dataset.battle=e?.ranked?'ranked':e?.tomb?'dungeon':e?.miniboss?'mini':'wild';
 const caption=e?.ranked?'Đấu trường':e?.tomb?(e.party?'Phụ bản tổ đội':'Phụ bản đơn')+(boss?' · Boss':' · Chốt '+(e.tombStage+1)):e?.miniboss?(e.party?'Boss thám hiểm · Tổ đội':'Boss thám hiểm'):'Thám hiểm';
 $('#result-mode').textContent=caption+'  ◆  Vòng '+round;
 $('#result-title').textContent={win:'Chiến thắng',loss:'Thất bại',draw:'Hòa trận'}[outcome];
 $('#result-place').textContent=e?.ranked?'Đối thủ · '+(enemies[0]?.name||'Đấu sĩ'): [e?.zoneName,boss?.name||(e?.tower?'':e?.name||arena.name)].filter(Boolean).join(' · ');
 const [dealt,taken,healed]=teamTotals([mainHero,...allies]);
 $('#result-summary').innerHTML=['Gây sát thương','Gánh chịu','Hồi máu'].map((label,i)=>`<span>${label}<b>${E.format(Math.round([dealt,taken,healed][i]))}</b></span>`).join('');
}
function renderBattleReport(){
 const own=[mainHero,...allies],all=[...own,...enemies];
 const peaks=reportKeys.map(k=>Math.max(1,...all.map(u=>totalsFor(u.id)[k]||0)));
 const group=(title,members)=>`<tbody><tr class="battle-report-team"><th scope="rowgroup">${title}</th>${teamTotals(members).map(n=>'<td>'+E.format(Math.round(n))+'</td>').join('')}</tr>${members.map(unit=>{
  const stats=totalsFor(unit.id),same=members.filter(other=>other.name===unit.name);
  const number=same.length>1?' #'+(same.indexOf(unit)+1):'';
  const portrait=globalThis.RemnantActors.combatPortrait(unit);
  const cells=reportKeys.map((key,i)=>{
   const n=stats[key]||0;
   return `<td><span style="--share:${100*n/peaks[i]}%">${E.format(Math.round(n))}</span></td>`;
  }).join('');
  return `<tr><th scope="row"><span class="battle-report-unit"><span class="battle-report-portrait">${portrait}</span><span data-combat-name="${combatNameKind(unit)}">${escapeHTML(unit.name)}${number}<small>Lv.${unit.level} · ${unit.hp>0?'Còn sống':'Đã gục'}</small></span></span></th>${cells}</tr>`;
 }).join('')}</tbody>`;
 $('#battle-report-title').textContent=$('#result-title').textContent+' · '+$('#result-mode').textContent;
 const table=$('#battle-report-table');
 for(const body of [...table.tBodies])body.remove();
 table.insertAdjacentHTML('beforeend',group('Phe của bạn',own)+group('Đối thủ',enemies));
}
function openBattleReport(){
 if(!ended)return;
 renderBattleReport();
 globalThis.RemnantUI.openModal($('#battle-report'),$('#open-battle-report'));
}
function renderBattleLoot(drops){
 const host=$('#result-loot');host.hidden=!drops.length;host.innerHTML=E.lootHTML(drops);
}
function finishCheck(){
 if(ended)return true;
 if(encounterContext?.ranked){const own=[mainHero,...allies.filter(a=>a.controllable)].some(a=>a.hp>0),foes=enemies.some(a=>!a.summonerId&&a.hp>0);if(own&&foes)return false;finishRanked(own?'win':'loss');return true;}
 const world=globalThis.RemnantWorld,tomb=encounterContext?.tomb,dungeon=tomb&&world.ZONES[encounterContext.zoneId].dungeon,boss=tomb&&encounterBoss();
 if(boss?.hp===0)for(const unit of enemies)if(unit.summonerId===boss.id)unit.hp=0;
 const alive=[mainHero,...allies.filter(a=>a.controllable)].some(a=>a.hp>0);
 const decision=tower&&Tower.outcome(tower,alive,combatContext);
 if(decision==='wait')return false;
 const win=decision?decision==='win':alive;
 if(!decision&&win&&living().some(a=>!a.magnetAnchor&&!a.coastShell&&!a.beacon&&!a.amber&&!a.valve))return false;
 sound.cue(win?'win':'loss');
 ended=true;queueMicrotask(()=>{applyBalance();cloud?.checkBalance();});globalThis.RemnantZagreus.cleanup(combatContext);globalThis.RemnantSativa.cleanup(combatContext);busy=false;mode=null;pending=null;confirmOpen=false;
 presentResult(win?'win':'loss');$('#next-battle').hidden=!win&&!encounterContext;
 renderBattleLoot([]);
 const honorChanged=achievements.settleBattle(profile,battleHonors,win,partyFight?.id);
 if(partyFight){
  if(honorChanged)saveProfile();
  partyFight.result=win;$('#next-battle').disabled=true;$('#result-text').textContent='Đang đồng bộ kết quả tổ đội…';renderUI();return true;
 }
 delete profile.rewardFight;
 if(tomb)delete profile.pendingDungeon;
 if(win){
  const firstWin=!encounterContext||exploration.complete(encounterContext.id,{save:false,admittedAt:encounterContext.admittedAt});
  if(firstWin&&encounterContext){
   const e=encounterContext;
   globalThis.RemnantBestiary.victory(profile,Tower.defeated(e,enemies),enemies);
   if(boss)achievements.addCount(profile,'dungeons');
   if(e.miniboss)achievements.addCount(profile,'minis');
   achievements.victory(profile,mainHero,Math.max(...e.members.map(m=>m.level)),mainHero.usedMedicine);
  }
  const relz=firstWin&&tower?Tower.coins(encounterContext):firstWin?Math.round((dungeon?.relz||1)*E.reward(encounterContext?.members||enemies.filter(a=>!a.sativaReanimated))):0;
  let drops=[];
  if(firstWin){
   if(tomb){drops=dungeon.battleLoot(encounterContext.members[0].level,!!boss,encounterContext);for(const member of Tower.defeated(encounterContext,enemies).members)Q.recordKill(profile,encounterContext.zoneId,member.type,Math.random,member.level);}
   else{
    if(encounterContext)drops.push(...E.equipmentDrops(encounterContext.members));
    drops.push(...E.scrollDrops(encounterContext?.members||enemies.filter(a=>!a.sativaReanimated)));
   }
   if(encounterContext)drops.push(...E.materialDrops(encounterContext.members,encounterContext.zoneId));
  }
  if(drops.length)sound.cue('pickup');
  if(firstWin&&encounterContext&&globalThis.RemnantKitchen.victory(profile,encounterContext,drops))notify('Đã ghi thêm một trang vào sổ bếp!');
  E.grantLoot(profile,drops,relz);renderBattleLoot(drops);
  const reward=firstWin?(encounterContext?.reward??enemies.filter(a=>!a.sativaReanimated).reduce((sum,enemy)=>sum+R.xpForMonster(enemy.level),0)):0;
  const levels=gainXP(reward),companionXP=allies.filter(a=>a.companionId).map(a=>({name:a.name,...CP.grantXP(profile,a.companionId,reward)}));
  saveProfile();
  const timedOut=dungeon?.flow&&!exploration.state.flow.won.includes(encounterContext.tombStage);
  const next=timedOut?' Hết 10 phút. Hãy hạ lại hai đội bảo vệ.':tomb&&encounterContext.tombStage===dungeon.total-1?' Cổng trở về đã mở.':dungeon?.flow?encounterContext.tombStage<2?' Nhận 1 Thẻ nhân viên.':' Kiểm tra bảng điều khiển.':tomb?' Lối sang đoạn đường tiếp theo đã mở.':' Tiếp tục giao tranh để mở kỹ năng mới.';
  $('#result-text').textContent=`+${reward} XP · +${E.format(relz)} Relz.${levels?` Lên cấp ${profile.level}!`:''}${next}${companionXP.filter(a=>a.xp>0).map(a=>` ${a.name}: +${a.xp} XP${a.levels?' · Lên cấp!':''}.`).join('')}`;
 }else $('#result-text').textContent='Thử đổi vị trí, kỹ năng trang bị hoặc tận dụng bình máu.';
 if(!win&&(tomb||questKills.size||honorChanged))saveProfile();
 if(tomb&&cloud?.active)cloud.flush();
 if(encounterContext){$('#again').hidden=win;$('#restart').hidden=win;}
 if(!win&&tower?.i===1){
  $('#again').hidden=$('#restart').hidden=true;
  $('#result-text').textContent='Thủ vệ thất bại. Hãy gặp Volta ở Nam Thành Giao để vào lại tháp.';
  exploration.enterZone(dungeon.exit.destination,{...dungeon.exit,partyExit:true});
 }
 log(win?'Chiến thắng!':'Thất bại. Hãy thử lại.',true);renderUI();return true;
}
async function execute(replay=false){
 if(!pending||!confirmOpen||!pending.valid||busy||ended||turn!==hero?.id)return;
 if(partyFight&&replay!==true){
  const p=pending.aim||pending.point||pending.target||hero;
  return submitParty({type:'cast',skill:mode,source:skillBy(mode)?.sourceMode||psychicSource,force:psychicForce,target:pending.target?.id,targets:pending.targets?.map(a=>a.id),point:{x:p.x,y:p.y}});
 }
 if(mode==='move'&&skillBy(mode)?.swordMove){
  if(!pending.swordMove||!canUse(skillBy(mode)))return resetChoice();
  if(!Y.command(hero,pending.point,combatContext)){notify('Vị trí của Tâm Kiếm không còn hợp lệ.');return resetChoice();}
  const token=epoch;
  busy=true;started=true;log('Cynthia di chuyển Tâm Kiếm.');resetChoice();
  await delay(260);
  if(token===epoch)return completeAction(token);
  return;
 }
 if(pending.approach){
  const actor=hero,token=epoch,skill=skillBy(mode);
  if(!skill||!canUse(skill))return resetChoice();
  const pick=approachChoice(skill,pending);
  if(!pick.valid){notify(pick.error);return resetChoice();}
  pending=pick;
  if(pick.approach){
   const route=pick.approach;
   busy=true;started=true;pending=null;confirmOpen=false;renderUI();
   const {travelled,interrupted}=await animateMove(actor,route.path,token);
   if(token!==epoch||actor!==hero||turn!==actor.id||ended)return;
   actor.move=Math.max(0,actor.move-travelled);
   log(actor.name+' di chuyển '+pretty(travelled)+' m.');
   busy=false;
   const current=skillBy(mode);
   if(interrupted||actor.hp<=0||!current||dist(actor,route.path.at(-1))>.00001||!canUse(current)||!living().length){
    notify('Dừng di chuyển, chưa thi triển kỹ năng.');
    return completeAction(token);
   }
   pending=castAtCurrentPosition(current,pick);
   if(!pending.valid){notify(pending.error);return completeAction(token);}
   confirmOpen=true;
  }
 }
 let choice=pending;let skill=skillBy(mode);if(skill&&choice?.target){const error=globalThis.RemnantCoast.targetReason(skill,choice.target)||globalThis.RemnantIrisha.targetReason(hero,skill,choice.target);if(error)return notify(error);}if(skill?.zagExpansion){const error=globalThis.RemnantZagreus.castReason(hero,skill,choice.target?[choice.target]:[],{...combatContext,castPoint:choice.point});if(error)return notify(error);}if(skill?.wrathExpansion){const error=globalThis.RemnantWrathnar.castReason(hero,skill,choice.target?[choice.target]:[],{...combatContext,castPoint:choice.point});if(error)return notify(error);}if(skill?.sativaExpansion){const error=globalThis.RemnantSativa.castReason(hero,skill,choice.target?[choice.target]:[],{...combatContext,castPoint:choice.point});if(error)return notify(error);}if(skill?.samairaExpansion){const error=globalThis.RemnantSamaira.castReason(hero,skill,skill.samairaBind?[choice.target]:choice.target?[choice.target]:[],{...combatContext,castPoint:choice.point});if(error)return notify(error);}if(skill?.psychicKit){const fresh=Y.choice(hero,skill,choice.aim||choice.target||choice.point,combatContext);if(!fresh.valid)return notify(fresh.error);choice=fresh;}if(skill?.grapple){const fresh=areaChoice(skill,choice.aim||choice.point);if(!fresh.valid)return notify(fresh.error||'Không có điểm móc hợp lệ.');choice=fresh;}if(!canUse(skill))return notify(reason(skill));const robinReason=globalThis.RemnantRobin.castReason(hero,skill,choice.target?[choice.target]:[],{...combatContext,castPoint:choice.point});if(robinReason)return notify(robinReason);const tideReason=globalThis.RemnantTide.castReason(hero,skill,choice.target?[choice.target]:[],combatContext);if(tideReason)return notify(tideReason);const brunoReason=globalThis.RemnantBruno.castReason(hero,skill,choice.target?[choice.target]:[],{...combatContext,castPoint:choice.point});if(brunoReason)return notify(brunoReason);if(skill.kind==='enemy'&&choice.target&&!targetPending(skill,choice.target).valid)return notify('Mục tiêu không còn hợp lệ. Hãy chọn lại.');if(skill.kind==='buff'&&!targetPending(skill,choice.target).valid)return notify('Mục tiêu không còn hợp lệ. Hãy chọn lại.');if(skill.revive&&choice.target.hp<=0&&!C.revivePoint(hero,choice.target,combatContext))return notify('Không có vị trí trống để hồi sinh đồng minh.');if(skill.maxTargets){for(const target of choice.targets||[choice.target])if(!target||target.hp<=0||!targetPending(skill,target).valid)return notify('Một mục tiêu đã không còn hợp lệ. Hãy chọn lại.');}
 // Revalidate a landing before consuming any resource.
 const destination=skill.dash?dashChoice(skill,choice.point).point:skill.teleportToTarget?landingNear(choice.target):skill.teleport?choice.point:null;
 if(skill.summon&&(!free(choice.point,hero)||dist(hero,choice.point)>skill.range))return notify('Chọn vị trí triệu hồi trống trong tầm.');
 if(skill.dash&&dist(hero,destination)<=.05)return notify('Không còn đường lướt trống.');
 if((skill.teleportToTarget||skill.teleport||skill.dash)&&(!destination||!free(destination,hero)||!M.segmentAllowed(hero,hero,destination,combatContext)))return notify('Không còn vị trí dịch chuyển hợp lệ.');
 skill={...skill,castManaSpent:C.skillCost(hero,skill)};const token=epoch;busy=true;started=true;pending=null;confirmOpen=false;
 if(skill.activation==='item'){
  function trackSpent(){
   if(!encounterContext?.tomb&&!partyFight)return;
   const room=partyFight?group.room.id:null,fight=partyFight?.id??null;
   if(!profile.pendingDungeon||profile.pendingDungeon.room!==room||profile.pendingDungeon.fight!==fight)
    profile.pendingDungeon={room,fight,items:{}};
   const bag=profile.pendingDungeon.items;
   bag[skill.itemId]=(bag[skill.itemId]||0)+1;
  }
  if(partyFight){
  const key=partyFight.id+'-'+partyFight.at;
  if(group.room.members[hero.seat].self&&!profile.tombParty.used.includes(key)){
   if(profile.consumables[skill.itemId]>0){profile.consumables[skill.itemId]--;trackSpent();}
   profile.tombParty.used.push(key);
  }
 }else if(encounterContext?.ranked){if(!K.consumeFromBag(profile,arenaMatch(),skill.itemSlot,hero.level)){busy=false;return resetChoice();}}else if(!E.consume(profile,skill.itemSlot,hero.level)){busy=false;return resetChoice();}else trackSpent();
 if(!E.ITEMS[skill.itemId]?.food&&(!partyFight||group.room.members[hero.seat].self))mainHero.usedMedicine=true;
 saveProfile();}
 if(skill.id!=='move'){C.paySkillCost(hero,skill,combatContext);if(skill.type==='action')hero.action=false;else hero.bonus=false;if(skill.cd)cooldowns[skill.id]=createCooldown(hero.turnCount,skill.cd);if(skill.hpCost){const cost=Math.max(1,Math.floor(hero.maxhp*skill.hpCost));hero.hp-=cost;floating(hero,`−${cost} Máu`,'#e3b2a5');}}
 if(skill.grapple)hero.brunoHookStart={x:hero.x,y:hero.y,turn:hero.turnCount};
 const brunoScope=globalThis.RemnantBruno.beginCast(hero,skill,combatContext),castContext={...combatContext,brunoCast:brunoScope};
 renderUI();
 if(skill.id==='move'){hero.move=Math.max(0,hero.move-choice.route.length);await animateMove(hero,choice.route.path,token);if(token!==epoch)return;log(`${hero.name} di chuyển ${choice.route.length.toFixed(1)} m.`);}
 else{
  if(destination){if(skill.dash){if(liveAudio())sound.phase('transit',hero,skill,destination,speed);pushFX(V.describe(skill,hero),hero,destination,'transit');await animateMove(hero,[{x:hero.x,y:hero.y},destination],token,false,skill);}else{await playTransit(hero,skill,destination,token);if(token!==epoch)return;relocate(hero,destination);}if(token!==epoch)return;renderUnitButtons();}
  const bladeCast=skill.returningBlade?C.returningBladeCast(hero,skill,affectedChoice(skill,choice),{...castContext,castPoint:choice.point}):globalThis.RemnantCaster.sequenceCast(hero,skill,choice.targets||(R.isArea(skill)?affectedChoice(skill,choice):[choice.target]),{...castContext,castPoint:choice.point});
  if(skill.psychicSever)skill={...skill,range:dist(hero,choice.point)};
  const visualPoint=skill.id==='samaira-slash'&&choice.aim?{x:hero.x+choice.aim.x,y:hero.y+choice.aim.y}:choice.point;
  await playSkill(hero,(skill.projectiles||skill.strikes)?{...skill,projectilePoints:C.volleyTargets(skill,choice.targets||[choice.target])}:{...skill,castOrigin:choice.origin||Y.sourcePoint(hero,skill),anchorGround:skill.grapple&&!choice.target},skill.kind==='self'&&!skill.psychicSever&&!skill.psychicKit?hero:visualPoint,token,bladeCast);if(token!==epoch)return;
  if(skill.grapple&&!choice.target){if(hero.statuses.root||R.effectiveStat(hero,'speed')===0){busy=false;return resetChoice();}if(liveAudio())sound.phase('transit',hero,skill,choice.point,speed);pushFX({...V.describe(skill,hero),anchorGround:true},hero,choice.point,'transit');await animateMove(hero,[{x:hero.x,y:hero.y},choice.point],token);M.afterCast(hero,skill,[],combatContext);log(`${hero.name} lướt theo dây móc.`,true);}
  else if(skill.summon){spawnCompanionSummon(hero,skill.summon,choice.point);skillImpact(hero,skill,choice.point);M.afterCast(hero,skill,[],combatContext);log(`${hero.name} triệu hồi Quỷ Cẩu.`,true);}
  else if(skill.kind==='trap'){traps.push({...choice.point,radius:skill.radius,skill:M.detachedSkill(skill),sourceId:hero.id,expiresOnEndTurn:hero.turnCount+(skill.trapTurns??3)});skillImpact(hero,skill,choice.point);M.afterCast(hero,skill,[],combatContext);log(`${hero.name} đặt ${skill.name}.`,true);}
  else if(skill.kind==='zone'){zones.push({...choice.point,radius:skill.radius,skill:M.detachedSkill(skill),sourceId:hero.id,visited:new Set(),expiresOnEndTurn:hero.turnCount+skill.zoneTurns});living().forEach(unit=>checkZones(unit));skillImpact(hero,skill,choice.point);M.afterCast(hero,skill,[],combatContext);log(`${hero.name} tạo ${skill.name}.`,true);}
  else{const center=skill.kind==='self'&&!skill.psychicSever&&!skill.psychicKit?hero:choice.point,targets=choice.targets||(R.isArea(skill)?affectedChoice(skill,{...choice,point:center}):choice.target&&choice.target!==hero?[choice.target]:[]);const result=bladeCast?bladeCast.finish():C.resolveCast(hero,skill,targets,{...castContext,castPoint:center},choice.target?.team===hero.team?choice.target:hero);skillImpact(hero,{...skill,castOrigin:choice.origin||Y.sourcePoint(hero,skill)},visualPoint,result);log(`${hero.name} dùng ${skill.name}${result.hits?`: ${result.damage} sát thương lên ${result.hits} ${skill.rangerTwin?'mũi tên trúng':skill.strikes?'nhát trúng':skill.projectiles?'đao trúng':'mục tiêu'}${result.criticals?` · ${result.criticals} chí mạng`:''}`:'.'}`,true);await resolveKnockbacks(hero,token);
   if(token!==epoch)return;
   if(skill.grappleReturn&&choice.retreat!==false&&result.hits&&hero.hp>0){
    const point=grappleReturnPoint(hero,skill);
    if(point){
     if(liveAudio())sound.phase('transit',hero,skill,point,speed);pushFX(V.describe(skill,hero),hero,point,'transit');
     await animateMove(hero,[{x:hero.x,y:hero.y},point],token);
    }
   }
   if(skill.flank&&choice.flank!==false&&result.hits&&hero.hp>0&&choice.target?.hp>0&&!hero.statuses.root&&R.effectiveStat(hero,'speed')>0){const landing=C.flankLanding(hero,choice.target,{actors:units(),free:p=>free(p,hero),terrainFree:p=>free(p,hero,false)});if(landing){if(liveAudio())sound.phase('transit',hero,skill,landing,speed);pushFX(V.describe(skill,hero),hero,landing,'transit');await animateMove(hero,[{x:hero.x,y:hero.y},landing],token);}}}
 }
 if(token!==epoch)return;globalThis.RemnantBruno.finishCast(brunoScope,castContext);globalThis.RemnantBruno.sync(combatContext);await delay(skill.id==='move'?160:Math.min(V.duration(V.describe(skill,hero),'impact'),380));if(token!==epoch)return;return completeAction(token);
}
async function completeAction(token){
 busy=false;resetChoice();captureRanked();if(!finishCheck()&&hero.hp>0&&(hero.statuses.madness||hero.statuses.fear)){busy=true;await (hero.statuses.fear?fearAction(hero,token):madnessAction(hero,token));if(token!==epoch)return;await finishActorTurn(hero);turnIndex++;await runTurnCycle(token);return;}if(!finishCheck()&&hero.hp<=0){await finishActorTurn(hero);turnIndex++;await runTurnCycle(token);}
}
// Spend movement on a clear firing line or make progress toward one beyond this turn's budget.
function bestEnemyMove(unit,targets,attack,grid=null){
 if(unit.move<.05||!N.canReposition(unit)||!targets.length)return null;
 const skills=N.actionSkills(unit).filter(skill=>!skill.teleportToTarget);
 const basicRange=unit.basic?.range??unit.range,ranged=basicRange>=3;
 const maxRange=Math.max(basicRange,...skills.map(skill=>skill.kind==='self'?skill.radius:skill.range));
 const safeDistance=ranged?Math.min(basicRange-.3,3.25):0;
 const gap=point=>Math.min(...targets.map(target=>dist(point,target)));
 const exposure=point=>targets.reduce((sum,target)=>{
  const range=target.basic?.range??target.range??1.5;
  const safe=range<3?safeDistance:Math.min(safeDistance,2.1);
  return sum+Math.max(0,safe-dist(point,target));
 },0);
 if(attack?.landing)return null;
 const betterRange=skills.some(skill=>skill.id!=='attack'&&!R.isArea(skill)&&skill.range<basicRange-.1&&targets.some(target=>dist(unit,target)>skill.range&&dist(unit,target)<=skill.range+Math.min(2,unit.move)));
 if(attack&&(!ranged||exposure(unit)<.1)&&!betterRange&&!(targets.length>1&&skills.some(R.isArea)))return null;
 if(!skills.length)return null;
 const canAttack=(point,target)=>skills.some(skill=>{
  const range=skill.kind==='self'?skill.radius:skill.range;
  return dist(point,target)<=range+.001&&(skill.overWalls||lineOfSight(point,target));
 });
 const value=(point,target,cost)=>cost*.19+(ranged?exposure(point)*5+Math.abs(dist(point,target)-(basicRange-.35))*.45:0);
 const map=grid||navigate(unit),open=[],later=[];
 for(let i=0;i<map.costs.length;i++){
  const cost=map.costs[i];
  if(!Number.isFinite(cost)||cost<.05)continue;
  const point={x:i%map.nx*STEP,y:Math.floor(i/map.nx)*STEP};
  if(gap(point)>maxRange+.001)continue;
  const usable=targets.filter(target=>canAttack(point,target));
  if(!usable.length)continue;
  const score=Math.min(...usable.map(target=>value(point,target,cost)));
  (cost<=unit.move+.001?open:later).push({point,score});
 }
 // Only a bounded shortlist receives full damage/effect previews, never every pathfinding cell.
 const seen=new Set(),origins=[];
 for(const point of N.repositionCandidates(unit,targets)){
  const x=Math.round(point.x/STEP),y=Math.round(point.y/STEP),index=y*map.nx+x,cost=map.costs[index],p={x:x*STEP,y:y*STEP};
  const key=x+':'+y;if(seen.has(key)||x<0||x>=map.nx||y<0||!Number.isFinite(cost)||cost<.05||cost>unit.move+.001||!free(p,unit))continue;
  seen.add(key);
  const actor={...unit,...p},potential=N.actionSkills(actor).reduce((best,skill)=>Math.max(best,R.isArea(skill)?N.areaAims(actor,skill,targets).reduce((n,aim)=>Math.max(n,R.affected(skill,actor,aim,targets).length),0):0),0);
  origins.push({point:p,cost,potential});
 }
 let tactical=null,tacticalScore=attack?attack.score-(ranged?exposure(unit)*5:0):-Infinity;
 for(const option of origins.sort((a,b)=>b.potential-a.potential||a.cost-b.cost).slice(0,12)){
  const candidate=N.attackPlan({...unit,...option.point},targets,combatContext,{visible:lineOfSight,landingNear:()=>null,lookAhead:false});
  if(!candidate)continue;
  const score=candidate.score-option.cost*.25-(ranged?exposure(option.point)*5:0);
  if(score>tacticalScore+.75){const route=routeTo(option.point,map);if(route&&route.length<=unit.move+.001){tactical=route;tacticalScore=score;}}
 }
 if(tactical)return tactical;
 if(attack&&(!ranged||exposure(unit)<.1))return null;
 const current=attack?value(unit,attack.target,0):Infinity;
 for(const option of open.sort((a,b)=>a.score-b.score)){
  if(option.score>=current-.15)break;
  const route=routeTo(option.point,map);
  if(route&&route.length<=unit.move+.001)return route;
 }
 if(attack)return null; // Preserve an attack already in range if the retreat is blocked.
 for(const option of later.sort((a,b)=>a.score-b.score).slice(0,20)){
  const route=routeTo(option.point,map);
  if(!route)continue;
  const step=limitEnemyRoute(unit,route);
  if(step)return step;
 }
 return null;
}
function limitEnemyRoute(unit,route){
  const path=[route.path[0]];
  let length=0;
  for(const point of route.path.slice(1)){
   const from=path.at(-1),step=dist(from,point);
   if(length+step>unit.move){
    const ratio=(unit.move-length)/step;
    const end={x:from.x+(point.x-from.x)*ratio,y:from.y+(point.y-from.y)*ratio};
    if(lineFree(from,end,unit)){path.push(end);length=unit.move;}
    break;
   }
   path.push(point);length+=step;
  }
 return length>.05?{path,length}:null;
}
async function retreatAfterAction(unit,token){
 if(token!==epoch||aiExpired()||unit.hp<=0||unit.move<.05||!N.canReposition(unit))return;
 const targets=opponents(unit),intent=N.positionIntent(unit,units(),targets);if(!intent.retreat||!targets.length)return;
 const danger=point=>targets.reduce((sum,t)=>{if(t.hp<=0||t.statuses.stun||t.statuses.freeze||t.statuses.goldBind)return sum;const threat=(t.basic?.range||t.range||1.5)+(t.move||0)*.25;return sum+Math.max(0,threat-dist(point,t))*(t.action?1.3:1);},0);
 const near=point=>Math.min(...targets.map(t=>dist(point,t))),current=danger(unit),map=navigate(unit),options=[];
 for(let i=0;i<map.costs.length;i++){
  const cost=map.costs[i];if(!Number.isFinite(cost)||cost<.05||cost>unit.move+.001)continue;
  const point={x:i%map.nx*STEP,y:Math.floor(i/map.nx)*STEP},gap=near(point);
  if(gap<near(unit)+.3)continue;
  // Stop near the next useful fighting distance rather than running to the arena edge.
  const score=(current-danger(point))*2+Math.min(gap,intent.desiredGap)-cost*.3-Math.max(0,gap-intent.desiredGap)*.8;
  if(score>.5)options.push({point,score});
 }
 for(const option of options.sort((a,b)=>b.score-a.score).slice(0,12)){const route=routeTo(option.point,map);if(!route||route.length>unit.move+.001)continue;unit.move=Math.max(0,unit.move-route.length);await animateMove(unit,route.path,token);if(token===epoch)log(`${unit.name} lùi về vị trí an toàn.`);break;}
}
function enemyDashPoint(unit,targets,budget,attack){
 const intent=N.positionIntent(unit,units(),targets);
 if(!attack&&!intent.retreat){
  const target=targets.slice().sort((a,b)=>dist(unit,a)-dist(unit,b))[0],distance=dist(unit,target),advance=Math.min(budget,Math.max(0,distance-(unit.basic?.range||unit.range||1.5)+.15));
  for(let d=advance;d>.1;d-=.15){const p={x:unit.x+(target.x-unit.x)/Math.max(.001,distance)*d,y:unit.y+(target.y-unit.y)/Math.max(.001,distance)*d};if(free(p,unit)&&lineFree(unit,p,unit)&&M.segmentAllowed(unit,unit,p,combatContext))return p;}
 }

 const safety=p=>Math.min(...targets.map(target=>dist(p,target)));
 let best=null,score=safety(unit)+.2;
 for(const length of [budget,budget*.75,budget*.5])for(let i=0;i<16;i++){
  const angle=i*Math.PI/8,point={x:unit.x+Math.cos(angle)*length,y:unit.y+Math.sin(angle)*length};
  const value=safety(point);
  const preservesAttack=!attack||targets.some(target=>dist(point,target)<=attack.skill.range
   &&(attack.skill.overWalls||lineOfSight(point,target)));
  if(value>score&&preservesAttack&&free(point,unit)&&lineFree(unit,point,unit)){best=point;score=value;}
 }
 return best;
}
function beginActorTurn(actor){
 if(bossField)BossField.touch(bossField,actor,combatContext);
 C.startTurn(actor,combatContext);
}
async function finishActorTurn(actor){const token=epoch;C.endTurn(actor,combatContext);if(bossField)BossField.touch(bossField,actor,combatContext);await resolveKnockbacks(actor,token);if(token!==epoch)return;expireSummons(actor);C.syncCompanionPassives(combatContext);traps=traps.filter(t=>t.sourceId!==actor.id||t.expiresOnEndTurn>actor.turnCount);zones=zones.filter(t=>t.sourceId!==actor.id||t.expiresOnEndTurn>actor.turnCount);}
const opponents=unit=>units().filter(target=>target.team!==unit.team&&target.hp>0&&!M.protectedTarget(unit,target)&&
 (!beacon||unit.team!=='enemy'||globalThis.RemnantOrven.inside(target)));
async function fearAction(unit,token){renderUI();await delay(300);if(token!==epoch||aiExpired()||unit.hp<=0||unit.statuses.goldBind||unit.statuses.stun||unit.statuses.freeze||unit.move<.05)return;const effect=unit.statuses.fear,source=units().find(a=>a.id===effect.sourceId)||effect.origin;if(!source)return;const map=navigate(unit),candidates=[];for(let i=0;i<map.costs.length;i++){const cost=map.costs[i];if(cost<.05||cost>unit.move+.001)continue;const point={x:i%map.nx*STEP,y:Math.floor(i/map.nx)*STEP};if(dist(point,source)>dist(unit,source)+.05)candidates.push({point,score:dist(point,source)-cost*.01});}candidates.sort((a,b)=>b.score-a.score);for(const item of candidates.slice(0,40)){const route=routeTo(item.point,map);if(!route||route.length>unit.move+.001)continue;unit.move=Math.max(0,unit.move-route.length);await animateMove(unit,route.path,token);break;}log(`${unit.name} Hoảng Sợ, chạy ra xa người gây hiệu ứng.`);}
async function madnessAction(unit,token){
 renderUI();await delay(420);if(token!==epoch||aiExpired()||unit.hp<=0||unit.statuses.stun||unit.statuses.freeze||unit.statuses.goldBind)return;
 const basic=globalThis.RemnantMartial.skillFor(unit,{...(unit.basic||unit.kit.find(s=>s.id==='attack')),madnessAttack:true});
 if(!basic.range)return;
 // Finite random steps, checked for a target after every segment. No extra Action is granted.
 for(let steps=0;steps<18&&!aiExpired()&&token===epoch&&unit.hp>0;steps++){
  const target=unit.action&&!unit.statuses.disarm?M.victims(unit,basic,combatContext)[0]:null;
  if(target){unit.action=false;await playSkill(unit,basic,target,token);if(token!==epoch)return;const result=C.resolveCast(unit,basic,[target],combatContext);skillImpact(unit,basic,target,result);await resolveKnockbacks(unit,token);log(`${unit.name} Điên Loạn, đánh thường ${target.name}.`);return;}
  if(unit.move<.05||unit.statuses.root||unit.statuses.entangle||R.effectiveStat(unit,'speed')===0)break;
  const angle=fightRand()*Math.PI*2,length=Math.min(.65,unit.move),map=navigate(unit);let route=null;
  for(let attempt=0;attempt<12&&!route;attempt++){const a=angle+attempt*Math.PI/6,p={x:unit.x+Math.cos(a)*length,y:unit.y+Math.sin(a)*length};const candidate=routeTo(p,map);if(candidate&&candidate.length>.04&&candidate.length<=unit.move+.001)route=candidate;}
  if(!route)break;unit.move=Math.max(0,unit.move-route.length);await animateMove(unit,route.path,token);if(unit.statuses.stun||unit.statuses.freeze||unit.statuses.goldBind)break;
 }
}
function rankedTactics(unit,targets){
 const hostile=[...traps,...zones].filter(h=>units().find(a=>a.id===h.sourceId)?.team!==unit.team);
 return K.createTactics(unit,targets,combatContext,{match:arenaMatch(),all:units(),order:currentOrder,visible:lineOfSight,free:(p,source)=>free(p,source,false),canTravel:(from,to,source)=>lineFree(from,to,source,false),hazards:hostile});
}
function bestRankedMove(unit,targets,attack,tactics,{afterAction=false}={}){
 if(unit.move<.05||!N.canReposition(unit)||!targets.length)return null;
 const map=navigate(unit),seen=new Set(),options=[],current=tactics.rate(unit,attack).score;
 const add=point=>{
  const p={x:Math.round(point.x/STEP)*STEP,y:Math.round(point.y/STEP)*STEP},key=p.x+':'+p.y;
  if(seen.has(key)||dist(unit,p)<.1||dist(unit,p)>unit.move+.01||!free(p,unit))return;seen.add(key);
  const route=routeTo(p,map);if(!route||route.length>unit.move+.001)return;
  options.push({point:p,route,rough:tactics.rate(p,null,route.length).score});
 };
 let approach=null;
 for(const p of K.tacticalPoints(unit,targets,units()))add(p);
 for(const p of N.repositionCandidates(unit,targets))add(p);
 if(!afterAction){
  const advance=bestEnemyMove(unit,targets,attack,map);
  // A melee fighter still needs to close the gap if every short step is
  // scored below waiting in place and neither sword can hit from here.
  if(unit.companionId==='cynthia'&&!attack&&unit.action)approach=advance;
  if(advance){add(advance.path.at(-1));let length=0;for(let i=1;i<advance.path.length;i++){const from=advance.path[i-1],to=advance.path[i],segment=dist(from,to);for(const limit of [.75,1.5,2.5])if(limit>length&&limit<=length+segment){const t=(limit-length)/segment;add({x:from.x+(to.x-from.x)*t,y:from.y+(to.y-from.y)*t});}length+=segment;}}
 }
 let best=null,bestScore=current+.25;
 const maxRange=Math.max(unit.basic?.range||1.5,...N.actionSkills(unit).map(s=>s.kind==='self'?s.radius||0:(s.range||0)+(s.radius||0)));
 options.sort((a,b)=>(b.rough+(targets.some(t=>dist(b.point,t)<=maxRange)?12:0))-(a.rough+(targets.some(t=>dist(a.point,t)<=maxRange)?12:0)));
 for(const option of options.slice(0,24)){
  const actor={...unit,...option.point},candidate=N.attackPlan(actor,targets,combatContext,{visible:lineOfSight,landingNear:()=>null,lookAhead:false,scorePlan:tactics.adjustAttack});
  const value=tactics.rate(option.point,candidate,option.route.length).score;
  if(value>bestScore){best=option.route;bestScore=value;}
 }
 return best||approach;
}
async function rankedAutomaticAction(unit,token){
 if(unit.hp<=0||unit.statuses.stun||unit.statuses.freeze||unit.statuses.goldBind)return;
 thinkingActorId=unit.id;renderUI();
 // Thinking is a real pause at normal speed, shortened by the existing animation-speed option.
 try{await delay(unit.mirror?420:unit.companionId==='cynthia'?600:K.thinkTime(arenaMatch()));}finally{if(token===epoch&&thinkingActorId===unit.id)thinkingActorId=null;}
 if(token!==epoch||aiExpired()||unit.hp<=0||ended)return;renderUI();
 let targets=opponents(unit);if(!targets.length)return;
 let tactics=rankedTactics(unit,targets);
 const plan=()=>N.attackPlan(unit,targets,combatContext,{visible:lineOfSight,landingNear,scorePlan:tactics.adjustAttack});
 const began={x:unit.x,y:unit.y,action:unit.action,bonus:unit.bonus};
 let attack=plan(),route=bestRankedMove(unit,targets,attack,tactics);
 if(aiExpired())return;
 if(route){unit.move=Math.max(0,unit.move-route.length);await animateMove(unit,route.path,token);if(token!==epoch)return;targets=opponents(unit);}
 const m=arenaMatch();
 if(aiExpired())return;
 attack=plan();let provision=unit.mirror?null:K.consumablePlan(unit,targets,m);
 if(provision?.food){const support=K.supportPlan(unit,units(),targets,combatContext,{free:(point,source)=>free(point,source),visible:lineOfSight,dashPoint:range=>enemyDashPoint(unit,targets,range,attack),attack,outlook:tactics.forecast(unit)});if(support&&support.value>=4)provision=null;}
 if(provision&&K.spendConsumable(m,provision,true)){
  unit.bonus=false;await playSkill(unit,provision,unit,token);if(token!==epoch)return;
  C.resolveCast(unit,provision,[],combatContext,unit);pushFX(V.describe(provision,unit),unit,unit);log(`${unit.name} dùng ${provision.name}.`);renderUI();
 }
 for(let cast=0;cast<3;cast++){
  if(token!==epoch||aiExpired()||unit.hp<=0||finishCheck())return;
  targets=opponents(unit);if(!targets.length)return;
  tactics=rankedTactics(unit,targets);
  const combo=globalThis.RemnantMartial.comboSkill(unit),oldKit=unit.kit;
  if(combo&&unit.comboReady)unit.kit=[...oldKit,combo];
  attack=plan();unit.kit=oldKit;
  const support=K.supportPlan(unit,units(),targets,combatContext,{free:(point,source)=>free(point,source),visible:lineOfSight,dashPoint:range=>{
   const p=enemyDashPoint(unit,targets,range,attack);if(!p)return null;
   return tactics.rate(p,null).score>=tactics.rate(unit,null).score-.5?p:null;
  },attack,outlook:tactics.forecast(unit)});
  const useSupport=support&&(support.skill.type==='bonus'||!attack||support.value>attack.score),choice=useSupport?support:attack;
  if(!choice||aiExpired())break;
  let {skill,point,target,landing}=choice;
  if(skill.psychicKit){
   if(!Number.isFinite(point?.x)||!Number.isFinite(point?.y)||
      Y.castReason(unit,skill,choice.targets||[],{...combatContext,castPoint:point}))break;
  }
  if(skill.dash&&skill.damageType){
   const delta=dist(unit,point),length=Math.min(delta,skill.range),goal={x:unit.x+(point.x-unit.x)*length/Math.max(.001,delta),y:unit.y+(point.y-unit.y)*length/Math.max(.001,delta)};
   for(let d=length;d>.1;d-=.1){const p={x:unit.x+(goal.x-unit.x)*d/Math.max(.001,length),y:unit.y+(goal.y-unit.y)*d/Math.max(.001,length)};if(free(p,unit)&&lineFree(unit,p,unit)&&M.segmentAllowed(unit,unit,p,combatContext)){landing=p;break;}}
  }
  if(skill.revive&&target?.hp<=0&&!C.revivePoint(unit,target,combatContext))break;
  if(globalThis.RemnantZagreus.castReason(unit,skill,choice.targets||[target],{...combatContext,castPoint:point}))break;
  if(globalThis.RemnantSativa.castReason(unit,skill,skill.sativaRaise||skill.sativaSeal?[target]:choice.targets||[target],{...combatContext,castPoint:point}))break;
  if(globalThis.RemnantWrathnar.castReason(unit,skill,skill.kind==='buff'?[target]:choice.targets||[target],{...combatContext,castPoint:point}))break;
  if(globalThis.RemnantSamaira.castReason(unit,skill,skill.samairaBind?[target]:choice.targets||[target],{...combatContext,castPoint:point}))break;
  const brunoScope=globalThis.RemnantBruno.beginCast(unit,skill,combatContext);N.spend(unit,skill,combatContext);if(skill.hpCost)unit.hp-=Math.max(1,Math.floor(unit.maxhp*skill.hpCost));
  if(skill.grapple)unit.brunoHookStart={x:unit.x,y:unit.y,turn:unit.turnCount};
  const destination=landing||(!skill.summon&&(skill.teleport||skill.dash)&&!skill.damageType?point:null);
  if(destination){await playTransit(unit,skill,destination,token);if(token!==epoch)return;relocate(unit,destination);}
  if(skill.summon){await playSkill(unit,skill,point,token);if(token!==epoch)return;spawnCompanionSummon(unit,skill.summon,point);}
  else if(['trap','zone'].includes(skill.kind)){
   await playSkill(unit,skill,point,token);if(token!==epoch)return;
   if(skill.kind==='trap')traps.push({...point,radius:skill.radius,skill:M.detachedSkill(skill),sourceId:unit.id,expiresOnEndTurn:unit.turnCount+(skill.trapTurns??3)});
   else{zones.push({...point,radius:skill.radius,skill:M.detachedSkill(skill),sourceId:unit.id,visited:new Set(),expiresOnEndTurn:unit.turnCount+skill.zoneTurns});units().forEach(a=>checkZones(a));}
   skillImpact(unit,skill,point);M.afterCast(unit,skill,[],combatContext);
  }else{
   const victims=useSupport?(skill.robinPursuit?[target]:[]):skill.psychicKit?choice.targets:skill.returningBlade?C.bladeTargets(unit,skill,point,targets,combatContext):R.isArea(skill)?R.affected(skill,unit,point,targets):choice.targets||[target];
   const castCtx={...combatContext,brunoCast:brunoScope,castPoint:point};
   const sequence=skill.returningBlade?C.returningBladeCast(unit,skill,victims,castCtx):globalThis.RemnantCaster.sequenceCast(unit,skill,victims,castCtx);
   await playSkill(unit,skill.ownerId==='robin'&&(skill.strikes||skill.projectiles)?{...skill,projectilePoints:C.volleyTargets(skill,victims)}:skill,point,token,sequence);if(token!==epoch)return;
   const result=sequence?sequence.finish():C.resolveCast(unit,skill,victims,castCtx,useSupport?target:unit);
   skillImpact(unit,skill,point,result);await resolveKnockbacks(unit,token);if(token!==epoch)return;
  }
  globalThis.RemnantBruno.finishCast(brunoScope,combatContext);globalThis.RemnantBruno.sync(combatContext);
  unit.lastTacticalSkill=skill.id;log(`${unit.name} dùng ${skill.name}.`);renderUI();await delay(220);if(aiExpired())return;if(unit.statuses.madness||unit.statuses.fear){await (unit.statuses.fear?fearAction(unit,token):madnessAction(unit,token));return;}
 }
 if(token!==epoch||aiExpired()||unit.hp<=0||finishCheck())return;
 targets=opponents(unit);tactics=rankedTactics(unit,targets);
 const retreat=!unit.action?bestRankedMove(unit,targets,plan(),tactics,{afterAction:true}):null;
 if(retreat){unit.move=Math.max(0,unit.move-retreat.length);await animateMove(unit,retreat.path,token);if(token!==epoch)return;log(`${unit.name} điều chỉnh vị trí.`);}
 const acted=unit.action!==began.action||unit.bonus!==began.bonus;
 unit.rankedStalls=acted?0:Math.min(3,(unit.rankedStalls||0)+1);
 if(!acted)log(`${unit.name} ${dist(unit,began)>.2?'tiến bước thận trọng và chờ thời cơ':'giữ vị trí, chờ thời cơ'}.`);
}

// Seek the closest reachable melee position on the disc. Do not use a ranged
// spell's reach to plan a basic attack on a mooring.
function bridgeRoute(unit,bridge){
 if(unit.move<.05||!N.canReposition(unit))return null;
 const map=navigate(unit),options=[];
 for(let i=0;i<map.costs.length;i++){
  const cost=map.costs[i];
  if(!Number.isFinite(cost)||cost<.05)continue;
  const p={x:i%map.nx*STEP,y:Math.floor(i/map.nx)*STEP};
  if(dist(p,bridge)<=unit.basic.range+.001&&lineOfSight(p,bridge))options.push({p,cost});
 }
 for(const {p} of options.sort((a,b)=>a.cost-b.cost)){
  const route=routeTo(p,map);
  if(route)return limitEnemyRoute(unit,route);
 }
 return null;
}
async function attackBridge(unit,bridge,token){
 const t=beacon,o=globalThis.RemnantOrven;
 if(!o.canStrike(t,unit,bridge,combatContext)){
  const route=bridgeRoute(unit,bridge);
  if(!route)return false;
  unit.move=Math.max(0,unit.move-route.length);
  await animateMove(unit,route.path,token);
  if(token!==epoch||unit.hp<=0||ended)return true;
  if(!o.canStrike(t,unit,bridge,combatContext))return false;
 }
 await playSkill(unit,unit.basic,bridge,token);
 if(token!==epoch||ended||t!==beacon)return true;
 const hit=o.bridgeStrike(t,unit,bridge,combatContext);
 if(!hit)return false;
 skillImpact(unit,unit.basic,bridge,{hits:Number(hit.hit),results:[hit],damage:hit.hpDamage});
 if(!bridge.hp){
  gridTerrain=null;nav=null;
  bridge.brokeAt=performance.now();bridge.breakDuration=1050/speed;
  if(liveAudio())sound.phase('impact',unit,{id:'npc-orven-collapse'},bridge,speed);
 }else if(hit.hit)log(unit.name+' đánh '+bridge.name+' mất '+hit.hpDamage+' Máu.');
 renderUI();await delay(bridge.hp?360:1050);
 return true;
}
async function automaticAction(unit,token){
 if(unit.rankedAI)return rankedAutomaticAction(unit,token);
 if(unit.foeType==='sandRay'&&!unit.action&&unit.coastLeap){await delay(480);return;}
 renderUI();await delay(420);if(token!==epoch||aiExpired())return;
 if(unit.statuses.stun||unit.statuses.freeze||unit.statuses.goldBind){log(`${unit.name} không thể thao tác.`);return;}
 if(unit.towerTwin){
  const special=Tower.planSpecial(tower,unit,opponents(unit),combatContext);
  if(special){
   const {skill,target}=special;
   N.spend(unit,skill,combatContext);
   if(!await playSkill(unit,skill,target,token))return;
   const result=Tower.special(tower,unit,target,skill,combatContext);
   skillImpact(unit,skill,target,result);
   renderUI();await delay(320);if(token!==epoch||aiExpired()||finishCheck()||unit.hp<=0||unit.statuses.stun||unit.statuses.freeze||unit.statuses.goldBind)return;
  }
 }
 const bridge=beacon&&globalThis.RemnantOrven.bridgeTarget(beacon,unit,combatContext);
 if(bridge&&await attackBridge(unit,bridge,token))return;
 let targets=opponents(unit);
 if(!targets.length)return;
 const plan=()=>N.attackPlan(unit,BossField.priority(bossField,unit,targets),combatContext,{visible:lineOfSight,landingNear});
 let attack=plan();
 const route=bestEnemyMove(unit,BossField.priority(bossField,unit,targets),attack);
 if(aiExpired())return;
 if(route){
  unit.move=Math.max(0,unit.move-route.length);
  await animateMove(unit,route.path,token);
  if(token!==epoch||aiExpired()||unit.hp<=0)return;
  log(`${unit.name} di chuyển.`);
  targets=opponents(unit);attack=plan();
 }
 if(!targets.length)return;
 const support=!attack?.skill.annihilation&&N.supportPlan(unit,units(),targets,attack,lineOfSight,range=>enemyDashPoint(unit,targets,range,attack),source=>landingNear(source,source),combatContext);
 if(support){
  const {skill,target,point,summonPoint}=support;
  if(globalThis.RemnantZagreus.castReason(unit,skill,[target],{...combatContext,castPoint:point}))return;
  if(globalThis.RemnantSativa.castReason(unit,skill,skill.sativaRaise||skill.sativaSeal?[target]:[],{...combatContext,castPoint:point}))return;
  if(globalThis.RemnantWrathnar.castReason(unit,skill,[target],{...combatContext,castPoint:point}))return;
  if(globalThis.RemnantSamaira.castReason(unit,skill,skill.samairaBind?[target]:[],{...combatContext,castPoint:point}))return;
  const brunoScope=globalThis.RemnantBruno.beginCast(unit,skill,combatContext);N.spend(unit,skill,combatContext);
  if(point&&!skill.psychicKit&&!skill.robinShadow&&!skill.zagStep){
   await playTransit(unit,{...skill,teleport:true},point,token);
   if(token!==epoch)return;
   relocate(unit,point);renderUnitButtons();
  }
  await playSkill(unit,skill,summonPoint||point||target,token);
  if(token!==epoch)return;
  if(summonPoint){
   const summon=makeEnemy({type:skill.npcSummon,level:unit.level},enemies.length,1);
   Object.assign(summon,summonPoint,{summonerId:unit.id,id:`tomb-summon-${++summonSerial}`});
   enemies.push(summon);queueSummon(summon);
   if(skill.npcSummon==='tombMummy')pushFX(V.describe(skill,unit),unit,summonPoint);
   else pushFX({style:'curse',color:'#79c7c1',radius:.8,area:true,ground:true},summonPoint,summonPoint);
  }else C.resolveCast(unit,skill,skill.robinPursuit?[target]:[],{...combatContext,brunoCast:brunoScope,castPoint:point},target);
  globalThis.RemnantBruno.finishCast(brunoScope,combatContext);globalThis.RemnantBruno.sync(combatContext);
  if(!summonPoint&&(skill.kind==='self'||skill.npcAllyTarget)){
   const visual=V.describe(skill,unit);
   if(visual.forestMove||visual.south||visual.towerMove)skillImpact(unit,skill,target||unit);
  }
  log(`${unit.name} dùng ${skill.name}.`);
  renderUI();await delay(280);
  if(token!==epoch||aiExpired())return;
  if(unit.statuses.madness||unit.statuses.fear){await (unit.statuses.fear?fearAction(unit,token):madnessAction(unit,token));return;}targets=opponents(unit);attack=plan();
 }
 if(!attack||unit.hp<=0){if(unit.foeType==='tideCrab')globalThis.RemnantCoast.release(unit,combatContext);return;}
 const {skill,point,landing}=attack;
 if(globalThis.RemnantZagreus.castReason(unit,skill,attack.targets,{...combatContext,castPoint:point}))return;
 if(globalThis.RemnantSativa.castReason(unit,skill,attack.targets,{...combatContext,castPoint:point}))return;
 if(globalThis.RemnantWrathnar.castReason(unit,skill,attack.targets,{...combatContext,castPoint:point}))return;
 if(globalThis.RemnantSamaira.castReason(unit,skill,attack.targets,{...combatContext,castPoint:point}))return;
 const brunoScope=globalThis.RemnantBruno.beginCast(unit,skill,combatContext);N.spend(unit,skill,combatContext);renderUI();
 if(landing){
  await playTransit(unit,skill,landing,token);
  if(token!==epoch)return;
  relocate(unit,landing);renderUnitButtons();
 }
 await playSkill(unit,skill,point,token);
 if(token!==epoch)return;
 const result=C.resolveCast(unit,skill,attack.targets,{...combatContext,brunoCast:brunoScope,castPoint:point});
 globalThis.RemnantBruno.finishCast(brunoScope,combatContext);globalThis.RemnantBruno.sync(combatContext);
 unit.lastTacticalSkill=skill.id;
 skillImpact(unit,skill,point,result);
 log(result.prepared?`${unit.name} dùng ${skill.name}.`:`${unit.name} dùng ${skill.name}: ${result.damage} sát thương.`);
 await resolveKnockbacks(unit,token);
 if(token!==epoch)return;
 if(unit.foeType==='tideCrab'&&globalThis.RemnantCoast.release(unit,combatContext))renderUI();
 await delay(Math.min(V.duration(V.describe(skill,unit),'impact'),360));
 await retreatAfterAction(unit,token);
}
function isControlled(actor){return actor===mainHero||!!actor?.controllable;}
function combatNameKind(unit){
 if(unit.team==='hero')return isControlled(unit)?'controlled':'ally';
 return unit.rank==='boss'||unit.rank==='miniboss'?'boss':'enemy';
}
function combatNameHTML(unit){
 return `<span data-combat-name="${combatNameKind(unit)}">${escapeHTML(unit.name)}</span>`;
}
function setControlled(actor){psychicSource='self';psychicForce='push';unitHoverId=null;hero=actor;cooldowns=actor.cooldowns;mode=null;pending=null;confirmOpen=false;selected=null;hover=null;nav=null;buildSkills();}
function renderMartialControls(){
 let host=$('#martial-controls');
 if(!host){
  host=document.createElement('section');
  host.id='martial-controls';
  host.className='martial-controls';
  $('#skills').after(host);
 }
 const follow=Y.followSkill(hero,psychicSource);
 if(follow){
  host.hidden=false;
  const cd=cooldownRemaining(cooldowns[follow.id],hero.turnCount),modes=Y.followModes(hero);
  const caption=cd?`Hồi sau ${cd} lượt`:!modes.length?'Chờ gây sát thương':!hero.bonus?'Đã dùng Bonus Action':modes.length===2?'Chọn nguồn':follow.sourceMode==='anchor'?(Y.usableAnchor(hero)?'Từ Tâm Kiếm':'Tâm Kiếm ngoài 4 m'):'Từ Cynthia';
  updateCombatPanel(host,`<button type="button" data-id="${follow.id}" data-cooldown="${cd}" data-tooltip-heading="${follow.name}" data-tooltip-html="${escapeHTML(skillTooltip(follow,hero))}" ${canUse(follow)?'':'disabled'}><span>${R.skillIconHTML(follow)}</span><i class="resource-icon bonus-diamond"></i>${follow.name}<small>${caption}</small></button>`);
  host.querySelector('button').onclick=()=>setMode(follow.id);
  return;
 }
 const skill=globalThis.RemnantMartial.comboSkill(hero);
 host.hidden=!skill;
 if(!skill){host.replaceChildren();return;}
 const cd=cooldownRemaining(cooldowns[skill.id],hero.turnCount);
 const caption=cd?`Hồi sau ${cd} lượt`:hero.comboReady?'Dùng Bonus Action':'Chờ đòn dùng Action trúng';
 updateCombatPanel(host,`<button type="button" id="fighter-combo-button" data-id="${skill.id}" data-cooldown="${cd}" data-tooltip-heading="Liên Kích" data-tooltip-html="${escapeHTML(skillTooltip(skill,hero))}" ${canUse(skill)?'':'disabled'}><span>${R.skillIconHTML(skill)}</span><i class="resource-icon bonus-diamond"></i>Liên Kích<small>${caption}</small></button>`);
 host.querySelector('button').onclick=()=>setMode(skill.id);
}
function renderPsychicControls(){
 let host=$('#psychic-controls');
 if(!host){
  host=document.createElement('section');host.id='psychic-controls';host.className='psychic-controls';
  $('#battle-items').before(host);
 }
 const skill=skillBy(mode),moving=mode==='move',force=skill?.psychicForce;
 const choose=hero.companionId==='cynthia'&&(!mode||moving||skill?.psychicOrigin&&(!skill.psychicFollow||Y.followModes(hero).length>1));
 host.hidden=ended||turn!==hero.id||!partyAllows()||!(choose||force);
 host.inert=busy;
 if(host.hidden){host.replaceChildren();return;}
 host.classList.toggle('sword-sources',!force);
 host.setAttribute('aria-label',force?'Hướng tác động':moving?'Đối tượng di chuyển':'Nguồn thi triển');
 const option=(id,label,art,disabled)=>`<button type="button" data-psychic-source="${id}" aria-pressed="${psychicSource===id}" ${disabled?'disabled':''}><span class="source-art" aria-hidden="true">${art}</span><span>${label}</span></button>`;
 const face='<span class="companion-portrait-art companion-portrait-cynthia"></span>';
 const sword=R.skillIconHTML({art:{atlas:'cynthia-rework',index:2,rows:4}});
 const blocked=moving?!!Y.commandReason(hero):mode?!Y.usableAnchor(hero):!Y.anchor(hero);
 host.innerHTML=force?`<small>TỪ TÂM KIẾM</small><div><button data-psychic-force="push" aria-pressed="${psychicForce==='push'}">Đẩy 1.5m</button><button data-psychic-force="pull" aria-pressed="${psychicForce==='pull'}">Kéo về mốc 1.5m</button></div>`:
  '<div>'+option('self','Cynthia',face,moving&&hero.move<=.04)+option('anchor','Tâm Kiếm',sword,blocked)+'</div>';
 host.querySelectorAll('button').forEach(b=>b.onclick=()=>{
  if(b.dataset.psychicSource){
   if(psychicSource===b.dataset.psychicSource)return;
   psychicSource=b.dataset.psychicSource;
   if(moving){
    pending=null;confirmOpen=false;hover=null;
    nav=psychicSource==='self'?navigate(hero):null;
   }
  }
  if(b.dataset.psychicForce)psychicForce=b.dataset.psychicForce;
  if(pending){
   const next=skillBy(mode);
   pending=approachChoice(next,Y.choice(hero,next,pending.aim||pending.target||pending.point,combatContext));
  }
  renderUI();
 });
}
function renderPartyTabs(){
 let host=$('#combat-party-tabs');if(!host){$('.command-panel').insertAdjacentHTML('afterbegin','<div id="combat-party-tabs" class="combat-party-tabs" aria-label="Nhân vật điều khiển"></div>');host=$('#combat-party-tabs');}
 const revive=skillBy(mode)?.revive,party=units().filter(u=>isControlled(u)&&(!partyFight||revive||group.room.members[u.seat]?.self));host.hidden=party.length<2;
 updateCombatPanel(host,party.map(a=>`<button data-control-actor="${a.id}" aria-pressed="${a===hero}" ${busy||a.hp<=0&&!revive?'disabled':''}>${a.companionId?CP.CATALOG[a.companionId].icon||'⚓':'♟'} ${combatNameHTML(a)}<small>${a.hp<=0?'Đã hạ gục':a.id===turn?'Đến lượt':'Chờ lượt'}</small></button>`).join(''));
 host.querySelectorAll('[data-control-actor]').forEach(b=>b.onclick=()=>{if(busy)return;const actor=party.find(a=>a.id===b.dataset.controlActor);if(!actor)return;if(revive){selectUnit(actor);return;}if(partyFight)return;if(actor.hp>0){setControlled(actor);renderUI();}});
 let targets=$('#revive-targets');if(!targets){host.insertAdjacentHTML('afterend','<section id="revive-targets" class="revive-targets" aria-label="Chọn đồng đội hồi sinh" hidden></section>');targets=$('#revive-targets');}
 targets.hidden=!revive||busy||ended||turn!==hero.id;if(targets.hidden){targets.replaceChildren();return;}
 const skill=skillBy(mode),allies=units().filter(a=>a.team===hero.team&&(a.hp>0||!a.summonerId));
 targets.innerHTML='<small>THỦY PHONG TÁI SINH · CHỌN ĐỒNG ĐỘI</small>'+allies.map(a=>{const choice=targetPending(skill,a);return `<button data-revive-target="${a.id}" ${choice.valid?'':'disabled'} aria-pressed="${pending?.target===a}">${combatNameHTML(a)}<small>${a.hp<=0?'Hồi sinh · '+Math.max(1,Math.floor(a.maxhp*skill.revive))+' Máu':'Sinh Lưu'}${choice.valid?'':' · Ngoài tầm / Bị che'}</small></button>`;}).join('');
 targets.querySelectorAll('[data-revive-target]').forEach(b=>b.onclick=()=>{const actor=allies.find(a=>a.id===b.dataset.reviveTarget);if(actor)selectUnit(actor);});
}

function renderSativaCorpses(){let host=$('#sativa-corpses');if(!host){host=document.createElement('section');host.id='sativa-corpses';host.className='revive-targets';host.setAttribute('aria-label','Chọn xác địch hồi sinh');$('#combat-party-tabs').after(host);}const skill=skillBy(mode);host.hidden=!skill?.sativaRaise||busy||ended||turn!==hero.id;if(host.hidden){host.replaceChildren();return;}const corpses=units().filter(a=>a.hp<=0&&a.team!==hero.team);host.innerHTML='<small>CẢI TỬ HOÀN SINH · CHỌN XÁC ĐỊCH</small>'+(!corpses.length?'<p>Chưa có xác địch.</p>':corpses.map(a=>{const choice=targetPending(skill,a);return `<button data-sativa-corpse="${a.id}" ${choice.valid?'':'disabled'} aria-pressed="${pending?.target===a}">${combatNameHTML(a)}<small>Lv.${a.level}${choice.valid?'':` · ${escapeHTML(choice.error)}`}</small></button>`;}).join(''));host.querySelectorAll('[data-sativa-corpse]').forEach(b=>b.onclick=()=>{const a=corpses.find(a=>a.id===b.dataset.sativaCorpse);if(a)selectUnit(a);});}

let summonSerial=0;
function queueSummon(unit){
 R.rollInitiative([unit],fightRand);currentOrder=[...currentOrder.slice(0,turnIndex+1),...turnOrder([...currentOrder.slice(turnIndex+1),unit])];
}
function spawnCompanionSummon(source,definition,point){for(const old of units().filter(a=>a.summonerId===source.id))old.hp=0;C.syncCompanionPassives(combatContext);const dog=CP.summon(source,definition,point);dog.id+='-'+(++summonSerial);dog.team=source.team;if(partyFight)dog.seat=source.seat;if(source.team==='enemy'){dog.rankedAI=!!encounterContext?.ranked;dog.kit=[dog.basic];enemies.push(dog);}else allies.push(dog);C.syncCompanionPassives(combatContext);queueSummon(dog);trackCompanion('houndArrival',{source,target:dog});dog.fxHoundArrival={start:performance.now(),duration:1350/(speed===2?1.23:1)};if(liveAudio())sound.event('houndArrival',{source,target:dog},speed);pushFX({style:'curse',color:'#bc86ee',radius:.8,area:true,ground:true},point,point);return dog;}
function expireSummons(actor){for(const dog of units().filter(a=>a.summonerId&&a.species==='soulHound'&&a.hp>0)){const owner=units().find(a=>a.id===dog.summonerId);if(actor===owner&&actor.hp>0&&actor.turnCount>dog.createdSourceTurn||actor===dog&&(!owner||owner.hp<=0)){dog.summonTurns--;if(dog.summonTurns<=0){dog.hp=0;globalThis.RemnantSamaira.departed(dog,combatContext,{expired:true});log('Quỷ Cẩu trở về dạng chó bông.');}}}}
async function runTurnCycle(token){
  if(cycleRunning)return;cycleRunning=true;clearTurnTimer();
  try{
    while(token===epoch&&!ended){
      if(turnIndex>=currentOrder.length){round++;
       if(bossField){
        const step=BossField.advance(bossField,round,combatContext);
        if(step){
         busy=true;renderUI();
         await delay(step==='blast'?540:850);
         if(token!==epoch||ended)return;
         if(step==='blast'){
          await resolveKnockbacks(bossField.boss,token);
          if(token!==epoch||ended||finishCheck())return;
         }
        }
       }
       if(tower){
        Tower.advance(tower,round,combatContext,makeEnemy);
        if(tower.gate?.hp>0){
         tower.volleyTime=performance.now();busy=true;renderUI();await delay(570);if(token!==epoch)return;
        }
        if(finishCheck())return;
       }
       if(rockfall){
        await tickRockfall(token);
        if(token!==epoch||ended||finishCheck())return;
       }
       if(beacon?.hp>0){
        tickBeacon();if(finishCheck())return;
        busy=true;renderUI();await delay(520);if(token!==epoch||ended)return;
       }
       if(encounterContext?.ranked&&round>K.ROUND_LIMIT){finishRanked('draw');return;}
       // Retain initiative while trapped. Skip only if still held when the slot arrives.
       currentOrder=turnOrder(units(true));turnIndex=0;}
      const actor=currentOrder[turnIndex];if(actor.trappedUntil){turnIndex++;continue;}if(actor.hp<=0){R.beginSourceTurn(actor,units());await finishActorTurn(actor);turnIndex++;continue;}turn=actor.id;busy=true;beginActorTurn(actor);renderUI();
      if(finishCheck())return;
      if(isControlled(actor)&&actor.hp>0&&!actor.statuses.madness&&!actor.statuses.fear&&!actor.statuses.goldBind){setControlled(actor);busy=false;if(!partyFight)sound.cue('turn');startTurnTimer(false);renderUI();captureRanked();if(hero.turnCount>1)log(`Lượt của bạn. Nội năng hồi ${pretty(hero.lastEnergyRegen||0)} năng lượng.`,true);return;}
      if(actor.hp>0){
       startTurnTimer(true);
       try{
        await (actor.statuses.fear?fearAction(actor,token):actor.statuses.madness?madnessAction(actor,token):automaticAction(actor,token));
        if(token===epoch&&aiExpired())log(actor.name+' hết thời gian hành động.');
       }finally{if(token===epoch)clearTurnTimer();}
      }
      if(token!==epoch)return;renderUI();if(finishCheck())return;
      await finishActorTurn(actor);turnIndex++;if(actor.hp>0)await delay(160);
    }
  }finally{if(token===epoch)cycleRunning=false;}
}
async function endTurn(replay=false,timedOut=false){
  if(partyFight&&replay!==true)return submitParty({type:'end'});
  if(!hero||busy||cycleRunning||ended||turn!==hero.id)return;
  if(!timedOut&&(activeView!=='battle'||!$('#character-screen').hidden))return;
  clearTurnTimer();
  const token=epoch;busy=true;resetChoice();started=true;hero.action=false;hero.bonus=false;log(timedOut?`${hero.name} hết thời gian hành động.`:`${hero.name} kết thúc lượt.`);await finishActorTurn(hero);turnIndex++;await runTurnCycle(token);
}
function canEquip(){if(group.locked)return false;if(battleTransition)return false;if(profile?.ranked?.current?.status==='active')return false;return hero&&(!battleLaunched||ended)&&!busy;}
// The bridge collapse invalidates gridTerrain. Moving blockers and fields are read afresh
// for each synchronous search, never retained across turns or animations.
function terrainFree(p){
 if(arena.theme==='tower'&&!Tower.open(tower,p))return false;
 if(arena.id==='orven-court'&&!globalThis.RemnantOrven.walkable(beacon,p))return false;
 return p.x>=.45&&p.x<=MW-.45&&p.y>=.6&&p.y<=MH-.55&&!A.blocksPoint(obstacles,p,.35);
}
function movementChecks(mover,includeUnits=true){
 const actors=units();
 return {fields:M.fields({actors}),blockers:includeUnits?actors.filter(u=>u!==mover&&u.hp>0&&!u.nonBlocking):[]};
}
function canOccupy(p,mover,checks){
 if(beacon&&mover?.team==='enemy'&&!globalThis.RemnantOrven.walkable(beacon,p,mover))return false;
 if(mover&&!M.pointAllowed(mover,p,combatContext,checks.fields))return false;
 for(const other of checks.blockers){
  if(other.beacon&&dist(p,other)<1.06)return false;
  if(Math.abs(other.x-p.x)<UNIT_SPACING&&Math.abs(other.y-p.y)<UNIT_SPACING&&dist(p,other)<UNIT_SPACING)return false;
 }
 return true;
}
function free(p,mover,includeUnits=true){
 return terrainFree(p)&&(!mover&&!includeUnits||canOccupy(p,mover,movementChecks(mover,includeUnits)));
}
function lineFree(a,b,mover,unitsToo=true){
 const checks=movementChecks(mover,unitsToo);
 if(!M.segmentAllowed(mover,a,b,combatContext,checks.fields))return false;
 const n=Math.ceil(dist(a,b)/.1);
 for(let i=1;i<=n;i++){
  const p={x:a.x+(b.x-a.x)*i/n,y:a.y+(b.y-a.y)*i/n};
  if(!terrainFree(p)||!canOccupy(p,mover,checks))return false;
 }
 return true;
}
function lineOfSight(a,b){if(globalThis.RemnantCaster.blocksSight(a,b,combatContext))return false;const n=Math.ceil(dist(a,b)/.12);for(let i=1;i<n;i++){const p={x:a.x+(b.x-a.x)*i/n,y:a.y+(b.y-a.y)*i/n};if(A.blocksPoint(obstacles,p))return false;}return true;}
class Heap{constructor(){this.a=[];}push(v){let i=this.a.length;this.a.push(v);while(i){const p=(i-1)>>1;if(this.a[p][0]<=v[0])break;this.a[i]=this.a[p];i=p;}this.a[i]=v;}pop(){const top=this.a[0],v=this.a.pop();if(this.a.length){let i=0;while(i*2+1<this.a.length){let j=i*2+1;if(j+1<this.a.length&&this.a[j+1][0]<this.a[j][0])j++;if(this.a[j][0]>=v[0])break;this.a[i]=this.a[j];i=j;}this.a[i]=v;}return top;}get length(){return this.a.length;}}
const gridDirections=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]
 .map(([dx,dy])=>[dx,dy,STEP*Math.hypot(dx,dy)]);
let gridTerrain=null;
function navigate(unit){
 const nx=MW/STEP+1,ny=MH/STEP+1,count=nx*ny,checks=movementChecks(unit);
 if(gridTerrain?.obstacles!==obstacles){
  const points=Array.from({length:count},(_,i)=>({x:i%nx*STEP,y:Math.floor(i/nx)*STEP}));
  gridTerrain={obstacles,points,open:Uint8Array.from(points,terrainFree)};
 }
 const {points,open}=gridTerrain;
 const costs=new Float64Array(count).fill(Infinity),prev=new Int32Array(count).fill(-1),valid=open.slice();
 for(let i=0;i<count;i++)if(valid[i]&&!canOccupy(points[i],unit,checks))valid[i]=0;
 const sx=Math.round(unit.x/STEP),sy=Math.round(unit.y/STEP),start=sy*nx+sx;
 valid[start]=1;costs[start]=dist(unit,points[start]);
 const q=new Heap();q.push([costs[start],start]);
 while(q.length){
  const [d,i]=q.pop();
  if(d>costs[i]+1e-8)continue;
  const x=i%nx,y=Math.floor(i/nx);
  for(const [dx,dy,length] of gridDirections){
   const xx=x+dx,yy=y+dy;
   if(xx<0||xx>=nx||yy<0||yy>=ny)continue;
   const j=yy*nx+xx,nd=d+length;
   if(!valid[j]||nd>=costs[j]-1e-8)continue;
   if(dx&&dy&&(!valid[y*nx+xx]||!valid[yy*nx+x]))continue;
   if(!M.segmentAllowed(unit,points[i],points[j],combatContext,checks.fields))continue;
   costs[j]=nd;prev[j]=i;q.push([nd,j]);
  }
 }
 return {nx,ny,costs,prev,start,unit};
}
// Paths and range checks use floor metres. Project only at the canvas boundary.
function routeTo(p,n=nav){
 if(!n||!free(p,n.unit))return null;
 const start={x:n.unit.x,y:n.unit.y};
 if(lineFree(start,p,n.unit))return {path:[start,p],length:dist(start,p)};
 const idx=Math.round(p.y/STEP)*n.nx+Math.round(p.x/STEP);
 if(!Number.isFinite(n.costs[idx]))return null;
 const nodes=[p];
 for(let i=idx;i!==-1;i=n.prev[i])nodes.push({x:(i%n.nx)*STEP,y:Math.floor(i/n.nx)*STEP});
 const path=[start];let length=0;
 // Skip grid zigzags only along a clear segment, and bill the actual path.
 for(let i=nodes.length-1;i>=0;){
  const from=path[path.length-1];
  let j=i;
  while(j>=0&&lineFree(from,nodes[j],n.unit))j--;
  if(j===i)return null;
  const to=nodes[j+1];length+=dist(from,to);path.push(to);i=j;
 }
 return {path,length};
}
function moveOverlay(n,budget){
 if(n.overlay&&n.budget===budget)return n.overlay;
 const tiles=[];
 for(let i=0;i<n.costs.length;i++){
  if(!Number.isFinite(n.costs[i]))continue;
  const point={x:i%n.nx*STEP,y:Math.floor(i/n.nx)*STEP},d=dist(n.unit,point);
  if(d<.03||d>budget+.001)continue;
  if(n.costs[i]<=budget+.001||routeTo(point,n)?.length<=budget+.001)tiles.push(point);
 }
 n.budget=budget;return n.overlay=tiles;
}
// Rasterize the reach overlay once per movement budget. Keep the route and
// target dynamic, and use the same floor projection as the main canvas.
function drawMoveOverlay(n,budget){
 const tiles=moveOverlay(n,budget);
 if(n.paintedTiles!==tiles){
  const layer=n.overlayLayer??=document.createElement('canvas');
  layer.width=W;layer.height=Math.ceil(MH*S*FLOOR_Y);
  const g=layer.getContext('2d');
  g.scale(1,FLOOR_Y);
  g.beginPath();g.arc(n.unit.x*S,n.unit.y*S,Math.max(0,budget)*S,0,Math.PI*2);g.clip();
  g.fillStyle='#79ddaa30';
  for(const tile of tiles)g.fillRect((tile.x-STEP/2)*S,(tile.y-STEP/2)*S,STEP*S+.5,STEP*S+.5);
  n.paintedTiles=tiles;
 }
 ctx.drawImage(n.overlayLayer,0,0,W,MH*S);
}
let terrain,arenaBackdrop,terrainDirty=false;
// Missing textures used to trigger a full redraw, including the blurred border,
// on every frame. Retry only after another piece of scenery has loaded.
document.addEventListener('load',event=>{
 if(!terrain?.artReady&&event.target.id?.startsWith('world-texture-'))terrainDirty=true;
},true);
const ARENA_SKIRT=144;
function buildTerrain(){
 if(arena.sheet){
  globalThis.RemnantTextures.world(arena.textures);
  const m=ARENA_SKIRT;
  terrain=arenaBackdrop=document.createElement('canvas');
  terrain.width=W+2*m;terrain.height=Math.ceil(MH*S)+2*m;
  terrainDirty=false;
  terrain.artReady=globalThis.RemnantWorldArt.fieldGround(terrain.getContext('2d'),arena,m,W,MH*S);
  return;
 }
 if(arena.theme==='tower'){
  const im=globalThis.RemnantWorldArt.image('tower');
  terrain=document.createElement('canvas');terrain.width=W;terrain.height=MH*S;
  terrain.artReady=!!im;terrainDirty=false;arenaBackdrop=null;
  if(im)terrain.getContext('2d').drawImage(im,0,0,W,MH*S);return;
 }
 if(arena.id==='orven-court'){
  globalThis.RemnantTextures.world(['orven-sea','orven-wreck','orven-lamp']);
  terrain=document.createElement('canvas');terrain.width=W;terrain.height=MH*S;
  terrain.artReady=globalThis.RemnantOrven.floor(terrain.getContext('2d'),S);
  terrainDirty=false;arenaBackdrop=null;return;
 }
 globalThis.RemnantTextures.world(['ground','props','resources','landscape-props',...(arena.theme==='cave'?['cave','caveprops','cavewalls']:[])]);
 terrainDirty=false;
 if(arena.theme==='cave'||arena.theme==='tomb'){
  terrain=document.createElement('canvas');
  terrain.width=W;terrain.height=H;
 }else buildLegacyTerrain();
 terrain.artReady=!!globalThis.RemnantWorldArt?.arena(terrain.getContext('2d'),arena,ART_SCALE);
 if(arena.id==='ranked-court'){drawRankedCourt(terrain.getContext('2d'));terrain.artReady=true;}
 if(terrain.artReady&&arena.id!=='ranked-court'&&arena.theme!=='cave')terrain.artReady=globalThis.RemnantWorldArt.landscapeArena(terrain.getContext('2d'),arena,ART_SCALE);
 buildArenaBackdrop();
}
function buildArenaBackdrop(){
 const m=ARENA_SKIRT;arenaBackdrop=document.createElement('canvas');arenaBackdrop.width=W+2*m;arenaBackdrop.height=H+2*m;const g=arenaBackdrop.getContext('2d');
 g.fillStyle='#030605';g.fillRect(0,0,arenaBackdrop.width,arenaBackdrop.height);
 // Bake a diffuse continuation once. Mirrored strips avoid the streaks
 // of stretching a single pixel row, including at the four corners.
 // Blur the assembled image once so adjoining strips don't form dark seams.
 // A small intermediate also softens the reflection on browsers without filter.
 const fringe=document.createElement('canvas');
 fringe.width=arenaBackdrop.width/4;fringe.height=arenaBackdrop.height/4;
 const f=fringe.getContext('2d');f.scale(.25,.25);
 for(const i of [-1,0,1])for(const j of [-1,0,1]){
  f.save();f.translate(m+(i>0?2*W:0),m+(j>0?2*H:0));f.scale(i?-1:1,j?-1:1);
  const x=i>0?W-m:0,y=j>0?H-m:0,w=i?m:W,h=j?m:H;
  f.drawImage(terrain,x,y,w,h,x,y,w,h);f.restore();
 }
 g.save();g.filter='blur(15px)';
 g.drawImage(fringe,0,0,arenaBackdrop.width,arenaBackdrop.height);
 g.restore();
 // Feather the sharp layer into the blurred continuation before fading to black.
 // Keep the original terrain untouched for subsequent rebuilds.
 const edge=document.createElement('canvas');edge.width=W;edge.height=H;
 const sharp=edge.getContext('2d');
 sharp.drawImage(terrain,0,0);
 sharp.globalCompositeOperation='destination-in';
 for(const [x,y,dx,dy] of [[0,0,1,0],[W,0,-1,0],[0,0,0,1],[0,H,0,-1]]){
  const mask=sharp.createLinearGradient(x,y,x+dx*44,y+dy*44);
  mask.addColorStop(0,'transparent');mask.addColorStop(1,'black');
  sharp.fillStyle=mask;sharp.fillRect(0,0,W,H);
 }
 g.drawImage(edge,m,m);
 // Start the vignette just inside the floor. Smoothstep has flat endpoints.
 const inset=80,veil=(x,y,dx,dy)=>{
  const grad=g.createLinearGradient(x-dx*inset,y-dy*inset,x+dx*m,y+dy*m);
  for(let i=0;i<=16;i++){
   const f=i/16;
   grad.addColorStop(f,'rgba(3,6,5,'+(f*f*(3-2*f))+')');
  }
  g.fillStyle=grad;g.fillRect(0,0,W+2*m,H+2*m);
 };
 veil(m,m,-1,0);veil(m+W,m,1,0);veil(m,m,0,-1);veil(m,m+H,0,1);
}
function drawRankedCourt(g){
 let seed=arena.seed;const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 g.fillStyle='#303a37';g.fillRect(0,0,W,H);
 for(let row=0;row<15;row++)for(let col=-1;col<20;col++){
  const x=col*72+(row%2)*36,y=row*50,shade=55+Math.floor(random()*19);
  g.fillStyle=`rgb(${shade+6},${shade+12},${shade+8})`;g.fillRect(x+1,y+1,70,48);
  g.strokeStyle='#b4bd9d22';g.lineWidth=1;g.beginPath();g.moveTo(x+3,y+47);g.lineTo(x+3,y+3);g.lineTo(x+68,y+3);g.stroke();
  if(random()<.28){g.strokeStyle='#1b272d80';g.beginPath();g.moveTo(x+18,y+1);g.lineTo(x+29,y+19);g.lineTo(x+25,y+35);g.stroke();}
 }
 g.strokeStyle='#c1a86177';g.lineWidth=3;g.strokeRect(35,35,W-70,H-70);
 g.strokeStyle='#152424b0';g.lineWidth=18;g.strokeRect(17,17,W-34,H-34);
 for(const r of [155,174]){g.beginPath();g.ellipse(W/2,H/2,r,r,0,0,Math.PI*2);g.strokeStyle='#c7ad6b88';g.lineWidth=r===155?2:5;g.stroke();}
 g.save();g.translate(W/2,H/2);g.strokeStyle='#d4bc7c99';g.fillStyle='#b39f6440';
 for(let i=0;i<8;i++){g.rotate(Math.PI/4);g.beginPath();g.moveTo(0,-125);g.lineTo(12,-35);g.lineTo(0,-12);g.lineTo(-12,-35);g.closePath();g.fill();g.stroke();}g.restore();
 for(const x of [130,W-130]){g.fillStyle='#719aad22';g.fillRect(x-40,190,80,340);g.strokeStyle='#cbb57688';g.lineWidth=2;g.strokeRect(x-40,190,80,340);}
 const shade=g.createRadialGradient(W/2,H/2,180,W/2,H/2,730);shade.addColorStop(0,'#0b161700');shade.addColorStop(1,'#081414b5');g.fillStyle=shade;g.fillRect(0,0,W,H);
}

function buildLegacyTerrain(){terrain=document.createElement('canvas');terrain.width=W;terrain.height=H;const g=terrain.getContext('2d');if(arena.theme==='war'||arena.theme==='frontier'){buildWarTerrain(g);return;}if(arena.theme==='swamp'){buildSwampTerrain(g);return;}if(arena.theme!=='ruins'){buildForestTerrain(g);return;}let seed=7143;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};g.fillStyle='#354d36';g.fillRect(0,0,W,H);for(let i=0;i<13000;i++){const x=rnd()*W,y=rnd()*H;g.fillStyle=['#53704b16','#a2aa6520','#1e3e2c30','#83946516'][i%4];g.fillRect(x,y,rnd()*9+1,rnd()*3+1);}const path=g.createLinearGradient(0,H,1000,0);path.addColorStop(0,'#6b705248');path.addColorStop(.5,'#8d87625c');path.addColorStop(1,'#79775b40');g.strokeStyle=path;g.lineWidth=150;g.beginPath();g.moveTo(70,650);g.bezierCurveTo(370,500,650,450,1090,160);g.stroke();for(let y=2;y<12;y++){for(let x=2;x<19;x++){if(rnd()>.7)continue;const xx=x*60+rnd()*10,yy=y*60+rnd()*10;if(Math.abs(yy-(700-xx*.48))>140)continue;g.beginPath();g.moveTo(xx,yy);g.lineTo(xx+33+rnd()*17,yy-3);g.lineTo(xx+41,yy+20+rnd()*14);g.lineTo(xx+2,yy+31);g.closePath();g.fillStyle=['#89907122','#bac1a31b','#646d552c'][x%3];g.fill();g.strokeStyle='#253e3038';g.lineWidth=2;g.stroke();}}for(let i=0;i<130;i++){const x=rnd()*W,y=rnd()*H;g.strokeStyle='#9bac5d50';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x-3,y-6);g.moveTo(x,y);g.lineTo(x+3,y-7);g.stroke();}for(const [x,y] of [[1,1],[18,1],[1,10.7],[18.7,10.6]]){for(let i=0;i<9;i++){const xx=x*S+(rnd()-.5)*90,yy=y*S+(rnd()-.5)*65;g.fillStyle=i%2?'#1e3929':'#284832';g.beginPath();g.ellipse(xx,yy,25+rnd()*24,15+rnd()*15,0,0,Math.PI*2);g.fill();}}const vignette=g.createRadialGradient(600,360,180,600,360,700);vignette.addColorStop(0,'#071e1300');vignette.addColorStop(.7,'#10291c22');vignette.addColorStop(1,'#07190fe8');g.fillStyle=vignette;g.fillRect(0,0,W,H);g.strokeStyle='#9cad6944';g.lineWidth=2;g.strokeRect(29,32,W-58,H-62);for(const [x,y]of [[30,32],[W-30,32],[30,H-30],[W-30,H-30]]){g.fillStyle='#b4b57c80';g.fillRect(x-4,y-4,8,8);}}
function ellipse(g,x,y,rx,ry,color){g.fillStyle=color;g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill();}
function buildWarTerrain(g){let seed=arena.seed;const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;},sky=g.createLinearGradient(0,0,W,H);sky.addColorStop(0,'#464b42');sky.addColorStop(1,'#242e34');g.fillStyle=sky;g.fillRect(0,0,W,H);for(let i=0;i<11000;i++){g.fillStyle=['#beb09a1b','#101e293e','#a07b581a'][i%3];g.fillRect(random()*W,random()*H,2+random()*7,1+random()*3);}for(let i=0;i<23;i++){ellipse(g,random()*W,random()*H,16+random()*45,6+random()*18,'#151b1c50');}g.strokeStyle='#93816932';g.lineWidth=100;g.beginPath();g.moveTo(0,H*.85);g.bezierCurveTo(W*.3,H*.9,W*.6,H*.4,W,H*.25);g.stroke();for(const f of arena.fires)ellipse(g,f.x*S,f.y*S,f.r*S*1.5,f.r*S*.7,'#211915aa');const shade=g.createRadialGradient(W/2,H/2,140,W/2,H/2,730);shade.addColorStop(0,'#151b2300');shade.addColorStop(1,'#08121bd9');g.fillStyle=shade;g.fillRect(0,0,W,H);}
function buildSwampTerrain(g){let seed=arena.seed;const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;},grass=g.createLinearGradient(0,H,W,0);grass.addColorStop(0,'#729d4b');grass.addColorStop(.5,'#426943');grass.addColorStop(1,'#183c33');g.fillStyle=grass;g.fillRect(0,0,W,H);for(let i=0;i<12000;i++){g.fillStyle=['#b8c87e1c','#132e2938','#477b6128'][i%3];g.fillRect(random()*W,random()*H,2+random()*7,1+random()*3);}for(let i=0;i<20;i++){const x=random()*W,y=random()*H;ellipse(g,x,y,18+random()*60,8+random()*20,'#244e4750');g.strokeStyle='#7f9c7244';g.lineWidth=2;g.beginPath();g.moveTo(x-12,y);g.lineTo(x+16,y);g.stroke();}for(let i=0;i<34;i++){const x=random()*W,y=random()*H;ellipse(g,x,y,5+random()*12,3+random()*5,'#9c62ba77');ellipse(g,x+3,y-1,3+random()*5,1+random()*3,'#b98bd044');}for(let i=0;i<110;i++){const x=random()*W,y=random()*H;g.strokeStyle='#bbca8270';g.lineWidth=1.5;g.beginPath();g.moveTo(x,y);g.lineTo(x-3,y-8);g.moveTo(x,y);g.lineTo(x+4,y-6);g.stroke();}const shade=g.createRadialGradient(W/2,H/2,180,W/2,H/2,730);shade.addColorStop(0,'#183c2200');shade.addColorStop(1,'#071d20bb');g.fillStyle=shade;g.fillRect(0,0,W,H);}
function buildForestTerrain(g){let seed=arena.seed;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;},brook=arena.theme==='brook';g.fillStyle=brook?'#304d43':'#40583b';g.fillRect(0,0,W,H);for(let i=0;i<14000;i++){g.fillStyle=['#94ab5a20','#172f2930','#b6ba6a16','#4c79632a'][i%4];g.fillRect(rnd()*W,rnd()*H,2+rnd()*8,1+rnd()*3);}for(let i=0;i<7;i++){const x=140+rnd()*900,y=100+rnd()*510,light=g.createRadialGradient(x,y,5,x,y,130+rnd()*100);light.addColorStop(0,'#d8d69320');light.addColorStop(1,'#d8d69300');g.fillStyle=light;g.fillRect(0,0,W,H);}g.strokeStyle=brook?'#b5ac7b44':'#b09d6555';g.lineWidth=115;g.beginPath();g.moveTo(0,580);g.bezierCurveTo(370,520,700,430,1200,190);g.stroke();if(brook){g.lineCap='round';g.strokeStyle='#233d3b99';g.lineWidth=98;g.beginPath();g.moveTo(30,50);g.bezierCurveTo(330,80,460,190,510,340);g.bezierCurveTo(560,500,750,590,1210,660);g.stroke();g.strokeStyle='#779a9755';g.lineWidth=68;g.stroke();for(let i=0;i<24;i++){g.strokeStyle='#d6e6d52c';g.lineWidth=1.5;g.beginPath();const x=80+i*45,y=75+590*i/24;g.moveTo(x,y);g.quadraticCurveTo(x+12,y-5,x+26,y-2);g.stroke();}}for(let i=0;i<190;i++){const x=rnd()*W,y=rnd()*H;g.strokeStyle=brook?'#82af8355':'#b9c16d55';g.lineWidth=1.5;g.beginPath();g.moveTo(x,y);g.lineTo(x-3,y-8);g.moveTo(x,y);g.lineTo(x+4,y-6);g.stroke();}for(const [x,y]of [[0,0],[300,0],[800,0],[1200,60],[0,650],[550,720],[1180,710]])for(let i=0;i<8;i++){g.fillStyle=i%2?'#183b2e':'#274c32';g.beginPath();g.ellipse(x+(rnd()-.5)*150,y+(rnd()-.5)*100,35+rnd()*45,24+rnd()*23,0,0,Math.PI*2);g.fill();}const shade=g.createRadialGradient(600,360,210,600,360,730);shade.addColorStop(0,'#102a1d00');shade.addColorStop(1,'#071d17c9');g.fillStyle=shade;g.fillRect(0,0,W,H);}

function drawObstacle(o,S=ART_SCALE,now=0){if(globalThis.RemnantWorldArt?.obstacle(ctx,o,{S,zoneId:arena.theme,now,viewer:null}))return;if(o.type==='deadTree'){A.drawDeadTree(ctx,o.x*S,o.y*S,50);return;}const x=o.x*S,y=o.y*S;ctx.save();if(o.type==='tree'){ellipse(ctx,x+10,y+9,o.r*S+10,21,'#081e1680');ctx.fillStyle='#5b5036';ctx.fillRect(x-7,y-45,14,48);ctx.strokeStyle='#88744b';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,y-1);ctx.lineTo(x+5,y-40);ctx.stroke();for(let i=0;i<7;i++){const a=i*Math.PI*2/7;ellipse(ctx,x+Math.cos(a)*22,y-57+Math.sin(a)*15,28,21,i%2?'#344f32':'#3f5b36');}ellipse(ctx,x-2,y-72,30,20,'#4d673d');ctx.strokeStyle='#6b7b4555';ctx.lineWidth=2;for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(x-18+i*8,y-74);ctx.lineTo(x-9+i*8,y-82);ctx.stroke();}}else if(o.type==='rock'){ellipse(ctx,x+6,y+5,o.r*S+8,14,'#0b231b66');ctx.fillStyle='#7f8d7a';ctx.beginPath();ctx.moveTo(x-o.r*S,y);ctx.lineTo(x-o.r*S*.6,y-o.r*S);ctx.lineTo(x+o.r*S*.45,y-o.r*S*1.1);ctx.lineTo(x+o.r*S,y-7);ctx.lineTo(x+o.r*S*.5,y+11);ctx.closePath();ctx.fill();ctx.fillStyle='#b0b8a0';ctx.beginPath();ctx.moveTo(x-o.r*S*.6,y-o.r*S);ctx.lineTo(x+o.r*S*.45,y-o.r*S*1.1);ctx.lineTo(x+3,y-6);ctx.closePath();ctx.fill();ellipse(ctx,x-6,y+7,14,5,'#4a7047');}else if(o.type==='log'){const w=o.w*S,h=o.h*S;ellipse(ctx,x+w/2+7,y+h,w/2+10,h*.45,'#0b231b66');ctx.fillStyle='#5d4831';ctx.fillRect(x,y-10,w,h);ctx.fillStyle='#897047';ctx.fillRect(x,y-10,w,9);ellipse(ctx,x+w,y+h/2-10,8,h/2,'#b39962');ctx.strokeStyle='#6a5133';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x+w,y+h/2-10,4,h/2-5,0,0,Math.PI*2);ctx.stroke();ctx.strokeStyle='#3a3829';for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(x+8,y+i*7);ctx.lineTo(x+w-7,y+i*6);ctx.stroke();}}else if(o.type==='pillar'){ellipse(ctx,x+8,y+3,37,15,'#122b1c80');ctx.fillStyle='#595e49';ctx.fillRect(x-22,y-64,44,64);ctx.fillStyle='#747a5b';ctx.fillRect(x-26,y-71,52,12);ctx.fillStyle='#919375';ctx.fillRect(x-24,y-73,48,5);ctx.fillStyle='#434f3e';ctx.fillRect(x+11,y-58,10,58);ctx.strokeStyle='#a4a18055';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-12,y-52);ctx.lineTo(x-12,y-10);ctx.moveTo(x+2,y-52);ctx.lineTo(x+2,y-10);ctx.stroke();ctx.fillStyle='#405c36';ctx.fillRect(x-28,y-5,50,8);}else{const w=o.w*S,h=o.h*S;ctx.fillStyle='#102a1d66';ctx.fillRect(x+10,y+8,w+10,h+4);ctx.fillStyle='#626850';ctx.fillRect(x,y-19,w,h+19);ctx.fillStyle='#83866a';ctx.fillRect(x-2,y-23,w+4,12);ctx.fillStyle='#4b5943';ctx.fillRect(x+w-10,y-12,10,h+12);ctx.strokeStyle='#354b36';ctx.lineWidth=3;for(let yy=y+9,j=0;yy<y+h;yy+=25,j++){ctx.beginPath();ctx.moveTo(x,yy);ctx.lineTo(x+w,yy);ctx.moveTo(x+(j%2?.3:.65)*w,yy);ctx.lineTo(x+(j%2?.3:.65)*w,yy+25);ctx.stroke();}ctx.fillStyle='#49643c';for(let i=0;i<6;i++)ellipse(ctx,x+(i*.173%1)*w,y+h-3-(i%3)*7,12,5,'#4c683d');}ctx.restore();}
function drawEffects(now,floor){
 for(const e of effects){
  if(now<e.start)continue;
  const p=clamp((now-e.start)/e.duration,0,1);
  if(e.type==='skill-fx'){
   if(e.area||e.ground){
    if(floor){
     // Keep airborne spells behind actors, but project only their ground coordinates.
     if(V.uprightArea(e)){
      const y=e.a.y;
      upright(y*S,()=>V.render(ctx,{...e,b:{...e.b,y:y+(e.b.y-y)*FLOOR_Y}},p,S));
     }else V.render(ctx,e,p,S);
    }
   }else if(floor){
    V.martialFloor(ctx,e,p,S);
   }else{
    // Project both endpoints, keeping only airborne effects upright.
    const y=e.a.y,b=e.recipient||e.b;
    upright(y*S,()=>V.render(ctx,{...e,b:{x:b.x,y:y+(b.y-y)*FLOOR_Y}},p,S));
   }
   continue;
  }
  if(floor)continue;
  if(e.type==='text'){ctx.save();ctx.globalAlpha=1-p*p;ctx.font=`${e.weight||600} 23px "Be Vietnam Pro",sans-serif`;ctx.textAlign='center';ctx.shadowBlur=5;ctx.shadowColor='#102117';ctx.fillStyle=e.color;ctx.fillText(e.text,e.a.x*S,e.a.y*S-25-p*40);ctx.restore();}}}

// Trace the animated silhouette without outlining the ground shadow or the HP bar.
let outlineLayer;
function drawHoverOutline(art,unit,x,y,height,time){
 if(!outlineLayer){
  const surface=document.createElement('canvas');
  surface.width=surface.height=384;
  outlineLayer=surface.getContext('2d');
 }
 const mask=outlineLayer;
 mask.clearRect(0,0,384,384);
 art.draw(mask,unit,192,246,height,time,{shadow:false});
 mask.save();mask.globalCompositeOperation='source-in';mask.fillStyle='#fffbd4';mask.fillRect(0,0,384,384);mask.restore();
 ctx.save();ctx.shadowColor='#ffc342';ctx.shadowBlur=10;
 ctx.drawImage(mask.canvas,x-192,y-246);
 ctx.shadowBlur=0;
 for(let i=0;i<8;i++){
  const a=i*Math.PI/4;
  ctx.drawImage(mask.canvas,x-192+2*Math.cos(a),y-246+2*Math.sin(a));
 }
 ctx.restore();
}
function drawUnit(unit,time,actors){
 if(unit.structure||unit.amber){
  const half=unit.amber?30/S:1.05,height=unit.amber?64/S/FLOOR_Y:2.36/FLOOR_Y;
  const behind=actors.some(a=>a!==unit&&a.hp>0&&!a.structure&&!a.amber&&a.y<unit.y&&a.y>unit.y-height&&Math.abs(a.x-unit.x)<half+.4);
  if(unit.valve)return Hydro.draw(ctx,unit,bossField,time,S,behind,unitHoverId===unit.id||selected===unit);
  if(unit.amber)return BossField.drawStone(ctx,unit,time,S,FLOOR_Y,behind);
  return Tower.structure(ctx,unit,tower,time,S,behind);
 }

 if(unit.beacon)return globalThis.RemnantOrven.tower(ctx,unit,time,S,unitHoverId===unit.id||selected===unit,units().some(a=>a!==unit&&a.hp>0&&Math.abs(a.x-unit.x)*S<globalThis.RemnantOrven.lamp.width*.5&&a.y<unit.y&&(unit.y-a.y)*S*FLOOR_Y<globalThis.RemnantOrven.lamp.top));
 if(unit.coastShell)return globalThis.RemnantCoastFX.shell(ctx,unit,time,S);
 if(unit.sandDive&&unit.foeType!=='sandRay')return;
 if(unit.magnetAnchor){globalThis.RemnantZagreus.drawAnchor(ctx,unit,unit.x*S,unit.y*S,time);ctx.fillStyle='#15231e';ctx.fillRect(unit.x*S-25,unit.y*S-56,50,5);globalThis.RemnantUI.drawHealthBar(ctx,unit,unit.x*S-25,unit.y*S-56);return;}const art=globalThis.RemnantActors,x=unit.x*S,y=unit.y*S;if(!globalThis.RemnantCoastFX.has(unit)&&!art?.texture(art.identity(unit).sheet))return drawLegacyUnit(unit,time);const active=unit.id===turn,isHero=unit===hero,height=80*art.heightFor(unit);
 // Keep indicators and HP attached to the moving sprite during pursuit.
 const rush=unit.fxRobinRush||unit.samairaMotion||unit.zagMotion||unit.wrathMotion;
 const pose=rush&&time<rush.start+rush.duration?art.layout(unit,x,y,height,time):null;
 const glide=unit.coastLeap&&globalThis.RemnantCoastMotion.travel(unit,time);
 const ox=pose?.groundX||0,oy=pose?.groundY||0;
 ctx.save();
 if(glide)ctx.translate(glide.x*S,glide.y*S*FLOOR_Y);
 if(pose)ctx.translate(ox,oy);
 if(unit.hp>0||skillBy(mode)?.revive&&unit.team===hero.team){if(isHero?heroSelfTargeted():active||selected===unit||pending?.targets?.includes(unit)||unitHoverId===unit.id){art.indicator(ctx,unit,x,y,height,time,{selected:selected===unit||pending?.targets?.includes(unit)||isHero&&heroSelfTargeted()});}const choice=skillBy(mode),point=choice?previewPoint(choice):null;if(choice&&R.isArea(choice)&&point&&R.affected(choice,hero,choice.kind==='self'?hero:point,[unit]).length&&(!isHero||choice.areaHealing||choice.areaShield)){art.indicator(ctx,unit,x,y,height,time,{selected:false,preview:true});}}
 if(unitHoverId===unit.id)drawHoverOutline(art,unit,x-ox,y-oy,height,time);
 art.draw(ctx,unit,x-ox,y-oy,height,time);if(unit.hp>0){const barY=y-height-9;ctx.fillStyle='#101c19dd';ctx.fillRect(x-26,barY-1,52,7);ctx.fillStyle='#25352c';ctx.fillRect(x-25,barY,50,5);globalThis.RemnantUI.drawHealthBar(ctx,unit,x-25,barY);}ctx.restore();}
function drawLegacyUnit(unit,time){if(unit.hp<=0){ctx.save();ctx.globalAlpha=.35;ellipse(ctx,unit.x*S,unit.y*S,21,10,'#201f18');ctx.restore();return;}const x=unit.x*S,y=unit.y*S,isHero=unit===hero,active=unit.id===turn,role=unit.classId||unit.archetype||unit.id;if(['bat','crocodile','darktree','bird','infected','darkSorcerer'].includes(unit.species)){const pose=V.pose(unit,time,S);ctx.save();ctx.translate(pose.x,pose.y);if(active||selected===unit||pending?.targets?.includes(unit)||unitHoverId===unit.id){ctx.strokeStyle='#e0c58b';ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(x,y+3,30,15,0,0,Math.PI*2);ctx.stroke();}A.drawCreature(ctx,unit.species,x,y,unit.rank==='miniboss'?(unit.foeType==='racule'?52:44):['infected','darkSorcerer'].includes(unit.species)?42:34,time,unit.rank==='miniboss');const barY=y-(unit.species==='crocodile'?48:68);ctx.fillStyle='#142a20';ctx.fillRect(x-25,barY,50,5);globalThis.RemnantUI.drawHealthBar(ctx,unit,x-25,barY);ctx.restore();return;}if(unit.species==='wolf'){const pose=V.pose(unit,time,S);ctx.save();ctx.translate(pose.x,pose.y);ellipse(ctx,x,y+4,28,11,'#10201680');if(isHero?heroSelfTargeted():active||selected===unit||pending?.targets?.includes(unit)||unitHoverId===unit.id){ctx.strokeStyle='#e0c58b';ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(x,y+3,30,15,0,0,Math.PI*2);ctx.stroke();}ctx.fillStyle='#969b8a';ctx.beginPath();ctx.ellipse(x,y-18,25,12,-.1,0,Math.PI*2);ctx.fill();ctx.fillRect(x-19,y-16,6,19);ctx.fillRect(x+11,y-16,6,19);ctx.beginPath();ctx.moveTo(x+14,y-23);ctx.lineTo(x+27,y-42);ctx.lineTo(x+35,y-21);ctx.fill();ctx.fillStyle='#273c30';ctx.fillRect(x-25,y-60,50,5);globalThis.RemnantUI.drawHealthBar(ctx,unit,x-25,y-60);ctx.restore();return;}ctx.save();ellipse(ctx,x+3,y+5,25,12,'#0a2019a0');if(isHero?heroSelfTargeted():active||selected===unit||pending?.targets?.includes(unit)||unitHoverId===unit.id){ctx.strokeStyle='#e0c58b';ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(x,y+3,29,14,0,0,Math.PI*2);ctx.stroke();}const choice=skillBy(mode),point=choice?previewPoint(choice):null;if(choice&&R.isArea(choice)&&point&&R.affected(choice,hero,choice.kind==='self'?hero:point,[unit]).length&&(!isHero||choice.areaHealing||choice.areaShield)){ctx.strokeStyle='#ffb382';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y+3,33,17,0,0,Math.PI*2);ctx.stroke();}const pose=V.pose(unit,time,S);ctx.translate(x+pose.x,y+pose.y+(unit.walk?Math.sin(unit.walk)*2:Math.sin(time/650+unit.x)));if(performance.now()-(unit.hit||0)<180)ctx.filter='brightness(1.7)';const color=unit.classId?(CLASSES[unit.classId]?.color||CP.CATALOG[unit.companionId]?.color||'#ad9ecc'):role==='mage'?'#8f739b':role==='archer'?'#84845b':'#a18059';ctx.fillStyle='#273c2b';ctx.fillRect(-10,-8,8,11);ctx.fillRect(4,-8,8,11);ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(-12,-35);ctx.lineTo(12,-35);ctx.lineTo(18,-5);ctx.lineTo(-18,-5);ctx.closePath();ctx.fill();ctx.fillStyle='#c9ba8b';ctx.fillRect(-12,-14,24,4);ellipse(ctx,0,-44,10,12,'#363f34');ellipse(ctx,1,-43,7,8,'#c6ac85');if(['Wizard','Warlock','mage'].includes(role)){ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(-13,-43);ctx.lineTo(0,-65);ctx.lineTo(13,-43);ctx.closePath();ctx.fill();ctx.strokeStyle='#bda372';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(20,-4);ctx.lineTo(20,-52);ctx.stroke();ctx.shadowColor=role==='Warlock'?'#cc93c9':'#9ecbd8';ctx.shadowBlur=13;ellipse(ctx,20,-54,5,6,role==='Warlock'?'#d19acb':'#b4ddea');ctx.shadowBlur=0;}else if(['Ranger','archer'].includes(role)){ctx.fillStyle='#63794d';ctx.beginPath();ctx.moveTo(-11,-43);ctx.lineTo(-4,-57);ctx.lineTo(10,-51);ctx.lineTo(13,-42);ctx.closePath();ctx.fill();ctx.strokeStyle='#ddc18b';ctx.lineWidth=3;ctx.beginPath();ctx.arc(16,-26,17,-1.3,1.3);ctx.stroke();ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(20,-42);ctx.lineTo(20,-10);ctx.stroke();}else{ctx.fillStyle=role==='Rogue'?'#77748a':'#a3a38d';ctx.fillRect(-10,-53,20,11);ctx.strokeStyle='#d4d8bd';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(15,-18);ctx.lineTo(27,-45);ctx.stroke();if(role==='Rogue'){ctx.beginPath();ctx.moveTo(-15,-18);ctx.lineTo(-24,-39);ctx.stroke();}else if(role==='Paladin'||role==='guard'){ctx.fillStyle=role==='Paladin'?'#cfc695':'#9c8a66';ctx.beginPath();ctx.moveTo(-24,-33);ctx.lineTo(-8,-31);ctx.lineTo(-10,-11);ctx.lineTo(-18,-6);ctx.lineTo(-26,-16);ctx.closePath();ctx.fill();}}ctx.filter='none';ctx.fillStyle='#142a20';ctx.fillRect(-25,-68,50,5);globalThis.RemnantUI.drawHealthBar(ctx,unit,-25,-68);ctx.restore();}
function drawTraps(){for(const object of [...traps,...zones])V.ground(ctx,object,performance.now(),S);}

function previewPoint(skill){
 if(skill.kind==='self')return hero;
 if(pending)return pending.point;
 // The portrait and sprite pickers already identify the unit. Anchor at its feet.
 if(skill.kind==='enemy')return living().find(unit=>unit.id===unitHoverId);
 return hover;
}
function previewLineRange(skill,point){
 if(skill.psychicSever)return dist(hero,point);
 if(!skill.zagBeam&&!skill.returningBlade)return skill.range;
 // Reuse the movement fields for all samples along this ray, as in lineFree.
 const checks=movementChecks(hero,false);
 const ray={terrainFree:p=>terrainFree(p)&&canOccupy(p,hero,checks)};
 return skill.zagBeam?globalThis.RemnantZagreus.beamRange(hero,point,ray):C.bladeRange(hero,skill,point,ray);
}
function drawShapePreview(skill,point){
 const dash=skill.dash&&(pending||dashChoice(skill,point));
 const origin=dash?dash.point:hero;
 const aim=dash?.aim||{x:point.x-origin.x,y:point.y-origin.y};
 if(Math.hypot(aim.x,aim.y)<1e-6)return;
 if(dash){
  ctx.strokeStyle='#7fe1e0';ctx.beginPath();ctx.moveTo(hero.x*S,hero.y*S);
  ctx.lineTo(origin.x*S,origin.y*S);ctx.stroke();
 }
 // Rotate in world space. The outer floor transform projects the entire path once.
 ctx.translate(origin.x*S,origin.y*S);ctx.rotate(Math.atan2(aim.y,aim.x));
 ctx.fillStyle='#e8a25d29';ctx.strokeStyle='#efc488';ctx.beginPath();
 if(skill.shape==='line')ctx.rect(0,-skill.width*S/2,previewLineRange(skill,point)*S,skill.width*S);
 else{
  ctx.moveTo(0,0);ctx.arc(0,0,(skill.length||skill.range)*S,-skill.angle/2,skill.angle/2);ctx.closePath();
 }
 ctx.fill();ctx.stroke();
}
function drawBrunoPreview(skill){
 if(skill.brunoSmoke){
  const target=pending?.target||units().find(u=>u.id===unitHoverId);
  if(target&&target.team!==hero.team){
   ctx.beginPath();ctx.arc(target.x*S,target.y*S,skill.brunoSmoke.radius*S,0,Math.PI*2);
   ctx.fillStyle='#94caea22';ctx.fill();ctx.strokeStyle='#c4e4fd';ctx.stroke();
  }
 }
 if(skill.flank&&pending?.valid&&pending.flank!==false&&pending.target){const landing=C.flankLanding(hero,pending.target,{actors:units(),free:p=>free(p,hero),terrainFree:p=>free(p,hero,false)});if(landing){ctx.save();ctx.strokeStyle='#eed18a';ctx.lineWidth=2;ctx.beginPath();ctx.arc(landing.x*S,landing.y*S,18,0,Math.PI*2);ctx.stroke();ctx.restore();}}
}
function drawRange(){
 const route=pending?.approach;
 if(!route||busy||turn!==hero?.id)return drawCastRange();
 const end=route.path.at(-1);
 fromCastPoint(end,drawCastRange);
 ctx.save();ctx.strokeStyle='#9dffda';ctx.lineWidth=3;ctx.setLineDash([7,5]);ctx.beginPath();
 route.path.forEach((p,i)=>i?ctx.lineTo(p.x*S,p.y*S):ctx.moveTo(p.x*S,p.y*S));ctx.stroke();
 ctx.setLineDash([]);ctx.fillStyle='#124b40';ctx.beginPath();ctx.arc(end.x*S,end.y*S,9,0,2*Math.PI);ctx.fill();ctx.stroke();
 ctx.fillStyle='#ecffda';ctx.textAlign='center';ctx.font='bold 17px "Be Vietnam Pro",sans-serif';ctx.strokeStyle='#10221e';ctx.lineWidth=5;
 const label=pretty(route.length)+' m';ctx.strokeText(label,end.x*S,end.y*S-17);ctx.fillText(label,end.x*S,end.y*S-17);ctx.restore();
}
function drawCastRange(){if(!hero||turn!==hero?.id||busy||!mode)return;const skill=skillBy(mode);if(!skill)return;ctx.save();if(globalThis.RemnantWrathnar.drawChoice(ctx,hero,skill,pending,hover,S,combatContext)||globalThis.RemnantSamaira.drawChoice(ctx,hero,skill,pending,hover,S,combatContext)||globalThis.RemnantRobin.drawChoice(ctx,hero,skill,pending,hover,S,combatContext)||Y.drawChoice(ctx,hero,skill,pending,hover,S,combatContext)){ctx.restore();return;}if(skill.ownerId==='bruno')drawBrunoPreview(skill);if(mode==='move'&&nav){drawMoveOverlay(nav,hero.move);const point=pending?.point||hover;if(point){const route=pending?.route||routeTo(point);if(route){ctx.strokeStyle=route.length<=hero.move+.001?'#c4e7b7':'#e59d7c';ctx.lineWidth=3;ctx.setLineDash([7,6]);ctx.beginPath();route.path.forEach((node,index)=>index?ctx.lineTo(node.x*S,node.y*S):ctx.moveTo(node.x*S,node.y*S));ctx.stroke();ctx.setLineDash([]);ctx.beginPath();ctx.arc(point.x*S,point.y*S,10,0,Math.PI*2);ctx.stroke();}}}else{if(skill.range>0){ctx.strokeStyle='#ffe3a8d9';ctx.lineWidth=2;ctx.setLineDash([10,5]);ctx.beginPath();const origin=Y.sourcePoint(hero,skill);ctx.arc(origin.x*S,origin.y*S,skill.range*S,0,Math.PI*2);ctx.fillStyle='#ffe4a510';ctx.fill();ctx.stroke();ctx.setLineDash([]);}if(skill.shape){
 const point=pending?.point||hover;
 if(point)drawShapePreview(skill,point);
}else if(skill.dash){const aim=pending?.point||hover;if(aim){const choice=dashChoice(skill,aim);ctx.strokeStyle=choice.valid?'#c4e7b7':'#e59d7c';ctx.lineWidth=3;ctx.setLineDash([6,5]);ctx.beginPath();ctx.moveTo(hero.x*S,hero.y*S);ctx.lineTo(choice.point.x*S,choice.point.y*S);ctx.stroke();ctx.setLineDash([]);ctx.beginPath();ctx.arc(choice.point.x*S,choice.point.y*S,12,0,Math.PI*2);ctx.stroke();}}else if(skill.radius){const point=previewPoint(skill);if(point){ctx.fillStyle=skill.kind==='trap'?'#e3bf7433':'#e8a25d29';ctx.strokeStyle='#efc488';ctx.lineWidth=2;ctx.beginPath();ctx.arc(point.x*S,point.y*S,skill.radius*S,0,Math.PI*2);ctx.fill();ctx.stroke();}}else if(pending?.target&&pending.target!==hero){ctx.strokeStyle=pending.valid?'#e6c788':'#d58272';ctx.setLineDash([5,5]);ctx.beginPath();ctx.moveTo(hero.x*S,hero.y*S);ctx.lineTo(pending.target.x*S,pending.target.y*S);ctx.stroke();}}ctx.restore();}
let nextClockUpdate=0;
function frame(now){
 checkHomeMotion(now);
 if(activeView==='character')menus.drawFigure(now);
 if(activeView!=='battle'){requestAnimationFrame(frame);return;}
 applyArenaPan();
 if(encounterContext?.tomb&&now>=nextClockUpdate){
  nextClockUpdate=now+250;
  const {flow,clockOffset}=exploration.state,s=partyFight?group.room?.flow:flow;
  if(s?.deadline||s?.expired){
   const left=Math.max(0,Math.ceil((s.deadline-globalThis.RemnantClock.now()-(clockOffset||0))/1000));
   const label=left?'Bảng '+(s.first==='w'?'Đông':'Tây')+' · '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0'):'Đã hết giờ đồng bộ';
   const el=$('#battle-countdown');
   if(el.textContent!==label)el.textContent=label;
   el.hidden=false;
  }
 }
 const art=globalThis.RemnantWorldArt;
 if(!terrain||terrainDirty&&!terrain.artReady)buildTerrain();
 const bakedCave=!arena.sheet&&arena.theme==='cave'&&terrain.artReady;
 const artScale=arena.sheet?S:ART_SCALE;
 ctx.fillStyle='#030605';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.save();
 ctx.translate((canvas.width-W)/2+arenaCamera.x,(canvas.height-H)/2+arenaCamera.y+FLOOR_TOP);ctx.scale(1,FLOOR_Y);
 if(beacon)globalThis.RemnantOrven.ocean(ctx,now,S);
 ctx.drawImage(arenaBackdrop||terrain,arenaBackdrop?-ARENA_SKIRT:0,arenaBackdrop?-ARENA_SKIRT:0);
 if(beacon){
  globalThis.RemnantOrven.surf(ctx,now,S);
  globalThis.RemnantOrven.bridges(ctx,beacon,now,S);
  if(!ended&&battleLaunched&&!document.hidden&&now>=(beacon.nextSurf??0)){beacon.nextSurf=now+3200;sound.cue("orvenSurf");}
 }
 else art?.arenaMotion(ctx,arena,now,artScale);
 if(!bakedCave)for(const prop of arena.props)if(prop.ground)art?.frontierProp(ctx,prop,ART_SCALE);
 for(const f of arena.fires)A.drawWarFire(ctx,f.x*artScale,f.y*artScale,f.r*artScale,now);
 if(hero){
  const actors=units();
  for(const owner of actors){
   globalThis.RemnantCoastFX.field(ctx,owner,now,S);
   const ward=owner.buffs?.demonWard;
   if(owner.hp>0&&ward?.turns>0)V.demonWard(ctx,ward.x*S,ward.y*S,ward.radius*S,now);
   const smoke=owner.buffs?.rangerSmoke;
   if(owner.hp>0&&smoke?.turns>0)V.rangerMist(ctx,smoke.x*S,smoke.y*S,smoke.radius*S,now);
  }
  if(beacon){
   ctx.save();globalThis.RemnantOrven.clip(ctx,beacon,S);
  }
  if(tower&&!ended)Tower.field(ctx,tower,now,S);
  if(bossField&&!ended)BossField.draw(ctx,bossField,now,S,FLOOR_Y);
  if(rockfall&&!ended)globalThis.RemnantSouthFX.drawRockfall(ctx,rockfall,now,S);
  if(beacon&&!ended)globalThis.RemnantOrven.field(ctx,beacon,now,S);
  trackMovingNames(false,actors);drawRange();drawTraps();V.companionFields(ctx,actors,now,S);globalThis.RemnantZagreus.draw(ctx,combatContext,S,now);M.draw(ctx,combatContext,S,now);globalThis.RemnantBruno.draw(ctx,combatContext,S,now);globalThis.RemnantCarlia.draw(ctx,combatContext,S,now);globalThis.RemnantMartial.draw(ctx,combatContext,S,now);
  const swords=Y.draw(ctx,actors,now,S,hero,skillBy(mode),pending,combatContext);
  effects=effects.filter(e=>now-e.start<e.duration);
  drawEffects(now,true);
  if(beacon)ctx.restore();
  const drawables=actors.map(unit=>({y:unit.y,unit}));
  for(const sword of swords)drawables.push({y:sword.y,sword});
  if(!bakedCave){
   for(const prop of arena.props)if(!prop.ground)drawables.push({y:prop.y*arenaScale,prop});
   obstacles.forEach((o,i)=>{
    if(!o.baked)drawables.push({y:A.depth(o),obstacle:arena.obstacles[i],collision:o});
   });
  }
  drawables.sort((a,b)=>a.y-b.y||Number(!!a.unit)-Number(!!b.unit));
  for(const {prop,obstacle,collision,unit,sword} of drawables){
   if(sword){V.drawPsychicAnchor(ctx,sword,now,S,FLOOR_Y);continue;}
   if(prop)art?.frontierProp(ctx,prop,ART_SCALE);
   else if(unit)upright(unit.y*S,()=>{V.behindActor(ctx,unit,now,S);drawUnit(unit,now,actors);});
   else{
    const alpha=arena.theme==='frontier'&&!arena.sheet?art?.frontierObstacleOpacity(collision,actors,S)??1:art?.sceneryOpacity(collision,actors)??1;
    if(alpha<1){ctx.save();ctx.globalAlpha*=alpha;}
    drawObstacle(obstacle,artScale,now);
    if(alpha<1)ctx.restore();
   }
  }
  globalThis.RemnantRobin.draw(ctx,combatContext,S,now,upright);
  drawEffects(now,false);
  const martialFields=globalThis.RemnantMartial.fields(combatContext);
  for(const owner of actors){
   const ward=owner.buffs?.swordWard,a=Y.anchor(owner);
   if(a&&ward?.turns>0)martialFields.push({type:'swordWard',owner,x:a.x,y:a.y,radius:ward.radius});
  }
  for(const unit of actors)upright(unit.y*S,()=>V.actor(ctx,unit,now,S,martialFields,effects));
  if(bossField?.valves&&!ended)Hydro.spray(ctx,bossField,now,S,FLOOR_Y);
  if(bossField&&!ended)BossField.badge(ctx,bossField,S,FLOOR_Y,now);
  if(beacon&&!ended)globalThis.RemnantOrven.bridgeWarning(ctx,beacon,now,S,FLOOR_Y,actors,mode==='move'&&(pending?.point||hover));
  art?.atmosphere(ctx,arena.theme,{x:0,y:0,w:MW,h:MH},now,S);
 }
 ctx.restore();
 requestAnimationFrame(frame);
}
function pickUnit(point){if(!point)return null;
 if(tower?.gate?.hp>0&&Math.abs(point.x-21)<1.05&&Math.abs(point.y-12)<1.55)return tower.gate;
 if(bossField?.boss.hp>0){
  const valve=bossField.valves?.find(v=>v.hp>0&&Math.abs(point.x-v.x)*S<42&&(v.y-point.y)*S*FLOOR_Y>=-8&&(v.y-point.y)*S*FLOOR_Y<=98);
  if(valve)return valve;
  const stone=bossField.stones.find(s=>s.hp>0&&Math.abs(point.x-s.x)*S<28&&(s.y-point.y)*S*FLOOR_Y>=-7&&(s.y-point.y)*S*FLOOR_Y<=67);
  if(stone)return stone;
 }
 if(tower?.stone?.hp>0&&!tower.gate?.hp&&Math.abs(point.x-tower.stone.x)<.95&&point.y>=9.6&&point.y<=12.4)return tower.stone;
 const now=performance.now(),art=globalThis.RemnantActors;return units().filter(unit=>unit.hp>0||skillBy(mode)?.sativaRaise&&unit.hp<=0&&unit.team!==hero.team||skillBy(mode)?.revive&&unit.team===hero.team&&!unit.summonerId).sort((a,b)=>Number(!!b.beacon)-Number(!!a.beacon)||a.y-b.y).reverse().find(unit=>art?.hitTest(unit,point.x*S,(unit.y+(point.y-unit.y)*FLOOR_Y)*S,unit.x*S,unit.y*S,80*art.heightFor(unit),now))||null;}
function stageMove(point){if(skillBy('move')?.swordMove)return stageChoice(Y.commandChoice(hero,point,combatContext));const route=routeTo(point);stageChoice({kind:'move',point,route,valid:!!route&&route.length<=hero.move+.001,error:!route?'Vị trí bị chặn hoặc không có đường đi.':`Cần ${route.length.toFixed(1)} m; còn ${hero.move.toFixed(1)} m.`});}
field.addEventListener('pointerdown',event=>{
 if(event.button!==0||event.isPrimary===false||arenaPointer||activeView!=='battle'||!battleLaunched||event.target!==canvas&&event.target!==field)return;
 arenaSuppressClickUntil=0;
 arenaPointer={id:event.pointerId,x:event.clientX,y:event.clientY,dx:0,dy:0,dragging:false};
});
field.addEventListener('pointermove',event=>{
 if(!arenaPointer||event.pointerId!==arenaPointer.id)return;
 const delta=globalThis.RemnantUI.panStep(arenaPointer,event);
 if(!delta)return;
 if(!arenaPointer.dragging){
  arenaPointer.dragging=true;field.setPointerCapture?.(arenaPointer.id);
  field.classList.add('is-arena-panning');hover=null;unitHoverId=null;
 }
 arenaPointer.dx+=delta.x;arenaPointer.dy+=delta.y;
 event.preventDefault();
});
// Apply the accumulated input once before drawing, including the last partial frame on release.
function applyArenaPan(){
 if(!arenaPointer||(!arenaPointer.dx&&!arenaPointer.dy))return;
 const scale=arenaViewport().scale;
 if(!scale)return;
 let {dx,dy}=arenaPointer;
 arenaPointer.dx=arenaPointer.dy=0;
 if(arenaZoom.factor>1){
  const x=arenaZoom.x+dx,y=arenaZoom.y+dy;
  zoomSurface(arenaZoom.factor,x,y);
  dx=x-arenaZoom.x;dy=y-arenaZoom.y;
 }
 setArenaCamera(arenaCamera.x+dx/scale,arenaCamera.y+dy/scale,true);
}
function finishArenaPan(event){
 if(!arenaPointer||event.pointerId!==arenaPointer.id)return;
 if(arenaPointer.dragging){
  applyArenaPan();
  arenaSuppressClickUntil=performance.now()+350;
 }
 cancelArenaPan();
}
field.addEventListener('pointerup',finishArenaPan);field.addEventListener('pointercancel',finishArenaPan);
field.addEventListener('lostpointercapture',event=>{if(event.target===field&&arenaPointer?.id===event.pointerId)cancelArenaPan();});
field.addEventListener('click',event=>{if(event.target!==canvas&&event.target!==field)return;if(performance.now()<arenaSuppressClickUntil){arenaSuppressClickUntil=0;event.preventDefault();event.stopImmediatePropagation();}},true);
let recenter=$('#arena-recenter');if(!recenter){recenter=document.createElement('button');recenter.id='arena-recenter';recenter.type='button';recenter.className='arena-camera-reset';recenter.textContent='◎';recenter.setAttribute('aria-label','Đưa camera arena về giữa');recenter.dataset.tooltip='Đưa camera về giữa · Giữ chuột trái và kéo để xem mép bản đồ.';field.append(recenter);}recenter.onclick=resetArenaCamera;
// Fullscreen the document so confirmations, combat reports and alerts stay visible.
const mobileCombat=matchMedia('(pointer:coarse) and (max-width:950px), (pointer:coarse) and (max-height:540px) and (max-width:1200px)');
function setupBattleFullscreen(){
 const root=document.documentElement;
 const mobile=mobileCombat;
 const toggle=document.createElement('button');
 toggle.type='button';
 toggle.id='battle-fullscreen';
 toggle.innerHTML='<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/><path d="M9 4v5H4m16 0h-5V4M4 15h5v5m6 0v-5h5"/></svg>';
 $('#battle-view .initiative').append(toggle);
 // Frame the starting formation once. During play only the user's drag or
 // zoom changes the camera, so walking to an edge never pulls it away.
 function fitFormation(){
  if(!mobile.matches||!hero||activeView!=='battle')return;
  const width=canvas.clientWidth,height=canvas.clientHeight;
  const base=Math.min(width/W,height/H);
  if(!base)return;
  let scale=base*1.5;
  for(const unit of units()){
   if(unit.hp<=0)continue;
   const x=(unit.x-MW/2)*S,y=(unit.y-MH/2)*S*FLOOR_Y;
   const head=80*(globalThis.RemnantActors?.heightFor(unit)||1)+25;
   scale=Math.min(scale,(width/2-8)/(Math.abs(x)+46),(height/2-14)/Math.max(head-y,y+24));
  }
  zoomSurface(clamp(scale/base,1,1.5));
  setArenaCamera(0,0);
 }
 function positionCameraTools(){
  if(expanded)toggle.before(recenter,zoomButton);
  else field.append(recenter,zoomButton);
 }
 const current=()=>document.fullscreenElement||document.webkitFullscreenElement;
 const request=root.requestFullscreen||root.webkitRequestFullscreen;
 const exit=document.exitFullscreen||document.webkitExitFullscreen;
 let expanded=false,owned=false;
 function display(on){
  expanded=on;
  root.classList.toggle('battle-expanded',on);
  toggle.setAttribute('aria-pressed',String(on));
  toggle.setAttribute('aria-label',on?'Thu nhỏ chiến trường':'Toàn màn hình chiến đấu');
  positionCameraTools();
  if(activeView==='battle'){
   cancelArenaPan();
   if(on)requestAnimationFrame(fitFormation);
   else if(hero)resetArenaCamera();
   scheduleArenaFit();
  }
 }
 function leave(){
  if(expanded)display(false);
  if(owned&&current()===root){
   owned=false;
   exit.call(document)?.catch(()=>{});
  }
 }
 function changed(){
  if(!owned)return;
  if(current()===root){
   if(!expanded)leave();
  }else{
   owned=false;
   if(expanded)display(false);
  }
 }
 function syncMobile(){
  toggle.hidden=!mobile.matches;
  if(toggle.hidden)leave();
 }
 toggle.onclick=async()=>{
  if(expanded)return leave();
  if(!mobile.matches||activeView!=='battle')return;
  display(true);
  // Keep the in-page layout on iPhone or when the browser denies fullscreen.
  if(!request||!exit||current()||document.fullscreenEnabled===false)return;
  owned=true;
  try{await request.call(root,{navigationUI:'hide'});}
  catch{owned=false;}
 };
 display(false);
 syncMobile();
 mobile.addEventListener('change',syncMobile);
 addEventListener('resize',()=>{
  if(expanded)requestAnimationFrame(fitFormation);
  else if(arenaZoom.factor>1)resetArenaCamera();
 });
 document.addEventListener('fullscreenchange',changed);
 document.addEventListener('webkitfullscreenchange',changed);
 return {leave,fitFormation};
}
const zoomButton=document.createElement('button');
zoomButton.id='arena-zoom';
zoomButton.type='button';
zoomButton.className='arena-camera-reset';
zoomButton.setAttribute('aria-label','Phóng to chiến trường');
setupBattleInspector();
const {leave:leaveBattleFullscreen,fitFormation:frameMobileBattle}=setupBattleFullscreen();
zoomButton.onclick=()=>{
 if(arenaZoom.factor>1)return resetArenaCamera();
 cancelArenaPan();
 const scale=arenaViewport().scale*1.6;
 zoomSurface(1.6,(MW/2-hero.x)*S*scale,(MH/2-hero.y)*S*scale*FLOOR_Y);
 setArenaCamera(0,0);
};
field.addEventListener('pointermove',event=>{if(arenaPointer?.dragging)return;const point=mapPoint(event),unit=mode==='move'?null:pickUnit(point||mapPoint(event,true)),skill=skillBy(mode);unitHoverId=unit?.id||null;hover=skill?.kind==='enemy'&&skill.radius&&unit&&unit!==hero?{x:unit.x,y:unit.y}:point;canvas.style.cursor=unit&&(unit!==hero||canTargetHero())?'pointer':mode==='move'?'crosshair':'default';});
field.addEventListener('pointerleave',()=>{hover=null;unitHoverId=null;});
canvas.addEventListener('click',event=>{if(!hero||busy||ended||turn!==hero.id)return;const point=mapPoint(event);if(!point){if(mode!=='move'){const edgeUnit=pickUnit(mapPoint(event,true));if(edgeUnit)selectUnit(edgeUnit);}return;}
 // Movement owns the entire battlefield, including pixels occupied by a sprite or label.
 if(mode==='move'){stageMove(point);return;}
 const actor=pickUnit(point),skill=skillBy(mode);if(actor){if(actor===hero&&skill&&['area','trap','zone','dash'].includes(skill.kind)){stageChoice(areaChoice(skill,point));return;}selectUnit(actor);return;}
 if(skill&&['area','trap','zone','dash'].includes(skill.kind))stageChoice(areaChoice(skill,point));else if(skill?.kind==='enemy')notify('Bấm đúng sprite hoặc ô thứ tự hành động để chọn mục tiêu.');else if(skill?.kind==='self'||skill?.kind==='buff'){pending=selfChoice(skill);confirmOpen=true;renderUI();}else{selected=null;renderUI();}
});
$('#unit-buttons').addEventListener('click',event=>{const button=event.target.closest('[data-unit]');if(!button)return;event.stopPropagation();const unit=units().find(item=>item.id===button.dataset.unit);if(unit)selectUnit(unit);});
const turnUnit=event=>{const id=event.target.closest('[data-initiative-unit]')?.dataset.initiativeUnit;return id?units().find(u=>u.id===id):null;};
$('#turns').addEventListener('click',event=>{const unit=turnUnit(event);if(unit)selectUnit(unit);});
for(const name of ['pointerover','focusin'])$('#turns').addEventListener(name,event=>{unitHoverId=turnUnit(event)?.id||null;});
for(const name of ['pointerout','focusout'])$('#turns').addEventListener(name,event=>{const next=event.relatedTarget?.closest?.('[data-initiative-unit]');unitHoverId=next?.dataset.initiativeUnit||null;});
$('#unit-buttons').addEventListener('focusin',event=>{unitHoverId=mode==='move'?null:event.target.closest('[data-unit]')?.dataset.unit||null;});
$('#unit-buttons').addEventListener('focusout',()=>{unitHoverId=null;});
$('#battle-view').addEventListener('mouseover',event=>{const button=event.target.closest('[data-effect]');if(button&&!button.contains(event.relatedTarget))showEffectBubble(button);});
$('#battle-view').addEventListener('mouseout',event=>{const button=event.target.closest('[data-effect]');if(button&&!button.contains(event.relatedTarget)&&!effectPinned)hideEffectBubble();});
$('#battle-view').addEventListener('focusin',event=>{const button=event.target.closest('[data-effect]');if(button)showEffectBubble(button);});
$('#battle-view').addEventListener('focusout',event=>{if(!event.target.closest('[data-effect]')?.contains(event.relatedTarget))hideEffectBubble();});
$('#battle-view').addEventListener('click',event=>{const button=event.target.closest('[data-effect]');if(button)showEffectBubble(button,true);});
document.addEventListener('click',event=>{if(!event.target.closest('[data-effect]'))hideEffectBubble();});
document.addEventListener('keydown',event=>{if(event.key==='Escape')hideEffectBubble();});
$('#popover-target').addEventListener('click',event=>{const button=event.target.closest('[data-remove-pick]');if(!button||!pending?.targets)return;event.stopPropagation();const targets=pending.targets.filter(t=>t.id!==button.dataset.removePick);if(!targets.length){resetChoice();return;}const target=targets[targets.length-1];pending=approachChoice(skillBy(pending.kind),{...targetPending(skillBy(pending.kind),target),targets});selected=target;confirmOpen=true;renderUI();});
$('#open-battle-report').addEventListener('click',openBattleReport);
$('#close-battle-report').addEventListener('click',()=>globalThis.RemnantUI.closeModal($('#battle-report')));
$('#action-popover').addEventListener('click',event=>event.stopPropagation());$('#confirm').addEventListener('click',execute);$('#cancel').addEventListener('click',resetChoice);$('#end-turn').addEventListener('click',endTurn);$('#restart').addEventListener('click',restartBattle);$('#again').addEventListener('click',restartBattle);$('#next-battle').addEventListener('click',()=>encounterContext?.ranked?returnRanked():encounterContext?returnExploration():init());$('#speed').addEventListener('click',toggleSoloSpeed);$('#guide').addEventListener('click',()=>globalThis.RemnantUI.openModal($('#help'),$('#guide')));$('#close-help').addEventListener('click',()=>globalThis.RemnantUI.closeModal($('#help')));$('#start-help').addEventListener('click',()=>{globalThis.RemnantUI.closeModal($('#help'));});$('#close-creator').addEventListener('click',()=>showHome(true));
$('#character-form').addEventListener('submit',event=>{event.preventDefault();const name=normalizeName($('#character-name').value);if(!validName(name)){$('#character-error').textContent='Tên gồm 2–24 ký tự, có thể dùng chữ, số, dấu cách, gạch nối hoặc dấu nháy.';$('#character-name').focus();return;}if(creatorTest){const level=Number($('#test-creation-level').value);if(!T.validLevel(level)){$('#character-error').textContent=`Chọn cấp nguyên từ 1 đến ${R.MAX_LEVEL}.`;return;}creationTestLevel=level;if(testUnlocked)enterGame(testProfile(creationClass,name,creationGender),{test:true});return;}const level=1;enterGame({version:10,name,classId:creationClass,gender:creationGender,level,xp:0,ranks:{},inventoryVersion:1,gearCounts:{},loadout:[null,null,null,null],opening:{completed:false,index:0}});});$('#continue-character').addEventListener('click',startHomeSave);
$('#new-character').addEventListener('click',showCreator);$('#game-home-button').addEventListener('click',()=>showHome());
document.addEventListener('keydown',event=>{if(!hero||!$('#character-screen').hidden||$('#help').open||$('#audio-options').open||$('#battle-report').open||$('#journey-menu').open||activeView!=='battle'||['INPUT','SELECT','TEXTAREA'].includes(document.activeElement.tagName))return;if(event.key==='Escape'){resetChoice();return;}if(event.key==='Enter'){if(document.activeElement.tagName==='BUTTON')return;event.preventDefault();if(pending&&!confirmOpen){confirmOpen=true;renderUI();}else execute();return;}if(event.code==='Space'&&document.activeElement.tagName!=='BUTTON'){event.preventDefault();endTurn();return;}if(event.key.toLowerCase()==='m')setMode('move');const skill=[...skills,...itemAbilities].find(item=>item?.key===event.key);if(skill)setMode(skill.id);});
$('.combat-player-panel')?.addEventListener('scroll',hideEffectBubble,{passive:true});
addEventListener('resize',scheduleArenaFit);globalThis.visualViewport?.addEventListener('resize',scheduleArenaFit);
if(typeof ResizeObserver!=='undefined'){const observer=new ResizeObserver(scheduleArenaFit);for(const selector of ['#field','.topbar','#battle-view .initiative','#battle-view .context-bar','#battle-view .bottom-note'])observer.observe($(selector));}
if(typeof ResizeObserver!=='undefined')new ResizeObserver(()=>{if(hero){renderUnitButtons();if(confirmOpen)renderActionPopover();}}).observe(field);
globalThis.RemnantUI.registerPopup('effect-bubble',hideEffectBubble);globalThis.RemnantUI.registerPopup('action-popover',resetChoice);
$('#test-level-form').addEventListener('submit',applyTestLevel);$('#test-creation-level').addEventListener('input',()=>{const level=Number($('#test-creation-level').value);if(T.validLevel(level)){creationTestLevel=level;renderClassCards();}});$('#test-switch-class').addEventListener('click',()=>{creationTestLevel=null;showCreator();});$('#test-return-normal').addEventListener('click',returnToNormal);

$('#resume-battle').addEventListener('click',()=>{const next=resumeDestination();if(next)menus.show(next);});
$('#explore-button')?.remove();
$('#leave-battle').addEventListener('click',()=>ended&&encounterContext&&!partyFight?returnExploration():leaveBattle());
globalThis.RemnantGame={get arenaCamera(){return {...arenaCamera,limit:{...ARENA_PAN_LIMIT}};},get arena(){return A.get(arena.id);},navigate:next=>menus.show(next),exploration,launchEncounter,ranked:rankedUI,launchRanked};
openingScene.addEventListener('click',event=>{
 if(event.target.closest('#opening-back'))advanceOpening(-1);
 else if(!event.target.closest('.opening-footer')||event.target.closest('#opening-next'))advanceOpening();
});
document.addEventListener('click',event=>{if(openingActive&&!updating&&!openingScene.contains(event.target)){event.preventDefault();event.stopImmediatePropagation();}},true);
document.addEventListener('keydown',event=>{
 if(!openingActive||updating)return;
 event.stopImmediatePropagation();
 if(event.altKey||event.metaKey||event.ctrlKey)return;
 if(!['ArrowLeft','ArrowRight','Enter',' ','Tab'].includes(event.key))return;
 event.preventDefault();
 if(event.key==='Tab'){
  const back=$('#opening-back');
  (!back.disabled&&document.activeElement!==back?back:$('#opening-next')).focus();
 }else if(!event.repeat){
  const backward=event.key==='ArrowLeft'||(event.key!=='ArrowRight'&&event.target.id==='opening-back');
  advanceOpening(backward?-1:1);
 }
},true);
const tutorial=globalThis.RemnantTutorial.create({
 state:()=>({
  profile,activeView,openingActive,battleTransition,partyFight,exploration,encounterContext,
  hero,mainHero,turn,mode,skills,ended,busy,pending,confirmOpen,enemies,
  canUse,targetPending,dist,nav,moveOverlay,routeTo,areaChoice,approachChoice,pretty,
  project(p){const r=mapBounds();return {x:r.left+p.x/MW*r.width,y:r.top+p.y/MH*r.height};}
 }),
 save:saveProfile
});
showHome();requestAnimationFrame(frame);globalThis.RemnantBoot?.ready();
}
function loadRemnantDependency(symbol,file,next){if(globalThis[symbol])return next();const loader=document.createElement('script');loader.src=file+'?v=0.54.1';loader.onload=next;document.head.append(loader);}
loadRemnantDependency('RemnantCompanionGear','companion-gear.js',()=>loadRemnantDependency('RemnantIrisha','irisha.js',()=>loadRemnantDependency('RemnantCompanions','companions.js',()=>loadRemnantDependency('RemnantPsychic','psychic.js',()=>loadRemnantDependency('RemnantMind','mind.js',()=>loadRemnantDependency('RemnantBruno','bruno.js',()=>loadRemnantDependency('RemnantCarlia','carlia.js',()=>loadRemnantDependency('RemnantTide','tide.js',()=>loadRemnantDependency('RemnantRobin','robin.js',()=>loadRemnantDependency('RemnantMartial','martial.js',()=>loadRemnantDependency('RemnantCaster','caster.js',()=>loadRemnantDependency('RemnantTesting','testing.js',()=>loadRemnantDependency('RemnantWrathnar','wrathnar.js',()=>loadRemnantDependency('RemnantZagreus','zagreus.js',startRemnantGame))))))))))))));
