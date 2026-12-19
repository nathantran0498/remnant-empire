(function(root){
'use strict';
const W=root.RemnantWorld,R=root.RemnantRules,Q=root.RemnantQuests,$=s=>document.querySelector(s),esc=R.escapeHTML,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const NPC_SERVICES={harrington:'Dược Phẩm',tommo:'Dược Phẩm',arch:'Tiệm rèn',mustafa:'Tiệm rèn',remy:'Nấu nướng',orton:'Nấu nướng',anderson:'Huấn luyện',petersen:'Huấn luyện',isaac:'Phụ bản','isaac-tomb':'Phụ bản'};
// The tip and the ground ring share the interaction coordinate at every zoom.
const QUEST_PIN=`<svg class="quest-pin" aria-hidden="true" viewBox="0 0 32 42">
 <path d="M16 40C13 31 2 26 2 16a14 14 0 1 1 28 0c0 10-11 15-14 24Z" fill="#102720" stroke="#091c18" stroke-width="3"/>
 <path d="M16 39C13 30 2 26 2 16a14 14 0 1 1 28 0c0 10-11 14-14 23Z" fill="none" stroke="currentColor" stroke-width="2"/>
 <circle cx="16" cy="16" r="10.5" fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-opacity=".5"/>
 <path d="m16 4 3.2 9 6.8 3-6.8 3L16 29l-3.2-10L6 16l6.8-3Z" fill="currentColor"/>
 <path d="m16 10 2.5 6-2.5 5.5-2.5-5.5Z" fill="#fffbe0"/>
</svg>`;
function pointInfo(point){
 const quest=Q.DEFINITIONS[point.questId],type=quest.type;
 return {type,color:Q.COLORS[type],title:(type==='main'?'Chính tuyến':'Phụ tuyến')+' · '+quest.name,action:point.action+' · '+point.name};
}
const dialoguePaths={
next:'M9 5l7 7-7 7',ready:'M5 12l5 5L20 7',new:'M12 5v9M12 18v1',ongoing:'M5 4h14M5 20h14M7 4v4l10 8v4M17 4v4L7 16v4',
train:'M3 3l4 1 13 14-2 2L4 7zM16 21l5-5M3 21l6-6M15 9l5-5M17 4l4-1-1 4M4 16l4 4',trade:'M3 8h17l-4-4M21 16H4l4 4',
buy:'M4 9h16l1 12H3zM8 11V7a4 4 0 018 0v4',sell:'M5 9l4-3-2-3h10l-2 3 4 3c6 11 0 12-7 12S-1 20 5 9zM9 6h6M12 11v6M9 14h6',
alchemy:'M8 3h8M10 3v6l-6 9q-1 3 2 3h12q3 0 2-3l-6-9V3M8 14h8',
craft:'M3 7l5-5 9 8-5 5zM10 13l-7 7 2 2 7-7M16 10l5 2-1 3-5-2',disassemble:'M3 8l9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5',
enhance:'M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3z',refine:'M2 9l5-6h10l5 6-10 12zM2 9h20M7 9l5 12 5-12-5-6z',
arena:'M4 3l4 1 12 14-2 2L4 7zM16 21l5-5M3 21l6-6M15 9l5-5M17 4l4-1-1 4M4 16l4 4',
party:'M3 21v-3a5 5 0 0110 0v3M8 10a4 4 0 110-8 4 4 0 010 8M16 3a4 4 0 010 8M16 14a5 5 0 015 5v2',
enter:'M3 21V11a9 9 0 0118 0v10H3M8 21V11a4 4 0 018 0v10',
exit:'M11 3H3v18h8M9 12h12l-5-5M21 12l-5 5',
travel:'M3 10l18-7-7 18-3-8z',bind:'M2 11L12 3l10 8M5 10v11h14V10M10 21v-7h4v7',
cook:'M3 10h18v3a9 8 0 01-18 0zM7 7V3M12 7V3M17 7V3'};
dialoguePaths.shop=dialoguePaths.buy;
const dialogIcon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="'+dialoguePaths[k]+'"/></svg>';
function npcOverhead(npc){const service=npc.service||(npc.coach?'Xa phu':npc.arenaEnvoy?'Đấu trường':npc.envoy?'Trao đổi':NPC_SERVICES[npc.id]||'');const name=service?npc.name.replace(/^(Thầy thuốc|Thần y|Thợ rèn|Đầu bếp|Nhà khảo cổ|Dân quân)\s+/,''):npc.name;return {service,name};}
function artwork(id){const preview=root.RemnantWorldArt?.minimap(W.ZONES[id]);if(preview)return `<svg viewBox="0 0 220 140" aria-hidden="true"><image href="${preview}" width="220" height="140" preserveAspectRatio="xMidYMid slice"/></svg>`;if(id==='frontier')return `<svg viewBox="0 0 95 48" aria-hidden="true"><path fill="#704432" d="M0 0h95v48H0z"/><path fill="#ad8158" stroke="#493529" d="M0 21H37L44 29V48H0Z"/><path fill="none" stroke="#e3b875" stroke-width="2.8" d="M8 45L19 34 42 26 58 25 70 22 83 28 95 26"/><path fill="#eddab3" d="M12 26l4-6 4 6zm6 16l3-5 3 5zm7 0l3-5 3 5z"/></svg>`;if(id==='bolspock')return `<svg viewBox="0 0 220 140" aria-hidden="true"><defs><linearGradient id="bolspock-sky" x2="0" y2="1"><stop stop-color="#222b32"/><stop offset="1" stop-color="#65534a"/></linearGradient></defs><path fill="url(#bolspock-sky)" d="M0 0h220v140H0z"/><path fill="#333d37" d="M0 90l40-18 35 8 45-26 60 20 40-8v74H0z"/><path stroke="#34312d" stroke-width="8" d="M27 126L23 30M23 64L4 45M24 78L49 41M170 131L180 17M177 58L150 35M177 80L206 51"/><path fill="#5d6457" d="M68 105l16-48 32 51zM125 119l9-45 31 45z"/><path fill="#bd6033" d="M20 136l14-42 8 23 10-35 14 54zM149 132l15-54 7 20 12-33 20 67z"/><path fill="#efac50" d="M31 136l9-26 8 26zM163 132l10-29 10 29z"/><path fill="#202627" d="M0 134l43-5 42 7 52-9 83 7v6H0z"/></svg>`;if(id==='taxorr')return `<svg viewBox="0 0 220 140" aria-hidden="true"><defs><linearGradient id="taxorr-green"><stop stop-color="#91b968"/><stop offset="1" stop-color="#153d35"/></linearGradient></defs><path fill="url(#taxorr-green)" d="M0 0h220v140H0z"/><path fill="#5d877b" opacity=".55" d="M0 93q50-23 95 2t125-5v50H0z"/><path stroke="#535448" stroke-width="9" fill="none" d="M34 140L30 22M30 58L8 36M31 75L57 42M164 140L173 12M170 49L145 21M169 77L209 36M98 110L94 53M95 74L76 57"/><path stroke="#a09576" stroke-width="2" d="M34 135L30 27M166 133L173 17"/><g fill="#9462ad" opacity=".6"><ellipse cx="60" cy="121" rx="18" ry="5"/><ellipse cx="186" cy="110" rx="13" ry="5"/><ellipse cx="121" cy="100" rx="9" ry="3"/></g><path stroke="#666149" stroke-width="12" d="M8 123l57-11"/><path stroke="#9ba970" stroke-width="2" d="M77 125l-5-12m7 10 5-13m52 23 4-14"/></svg>`;return id==='solgaard'?`<svg viewBox="0 0 220 140" aria-hidden="true"><defs><linearGradient id="city-sky" x2="0" y2="1"><stop stop-color="#6e7e7d"/><stop offset="1" stop-color="#b7aa83"/></linearGradient></defs><path fill="url(#city-sky)" d="M0 0h220v140H0z"/><circle cx="168" cy="35" r="21" fill="#e5d5aa" opacity=".65"/><path fill="#344740" d="M0 83l40-38 35 32 56-30 41 33 48-17v77H0z"/><path fill="#8c8c73" d="M28 49h30v72H28zM157 37h32v84h-32zM58 83h99v38H58z"/><path fill="#b5ae8f" d="M24 46h10v-9h7v9h8v-9h8v9h6v10H24zM153 33h10V23h8v10h9V23h9v10h5v11h-41z"/><path fill="#23372f" d="M96 121V97q13-25 26 0v24zM39 69h10v16H39zM168 57h10v16h-10z"/><path fill="#5a6651" d="M0 120l30-10 23 11 12-13 27 22 56-11 35 9 37-21v33H0z"/><path fill="#a29470" d="M84 140l22-38 10 2 24 36z"/></svg>`:`<svg viewBox="0 0 220 140" aria-hidden="true"><defs><linearGradient id="forest-sky" x2="0" y2="1"><stop stop-color="#4b7774"/><stop offset="1" stop-color="#b1be8e"/></linearGradient></defs><path fill="url(#forest-sky)" d="M0 0h220v140H0z"/><circle cx="141" cy="36" r="24" fill="#e0d7a2" opacity=".6"/><path fill="#2c5343" d="M0 95l26-38 28 18 18-32 30 41 30-27 32 32 24-36 32 36v51H0z"/><path stroke="#594d36" stroke-width="13" d="M27 0l10 140M190 0l-9 140M78 0l-4 86"/><g fill="#234b39"><ellipse cx="30" cy="20" rx="60" ry="36"/><ellipse cx="190" cy="16" rx="64" ry="45"/><ellipse cx="76" cy="4" rx="56" ry="25"/></g><path fill="#50704a" d="M0 119q45-23 102 5t118-9v25H0z"/><path fill="#b0a77c" d="M93 140l34-55 8 1-15 54z"/><path fill="#b1b9aa" d="M151 126l6-14 20-4 10 18z"/><path fill="#a8805c" d="M165 116l10-6 5 9-11 4z"/></svg>`;}
function create(bridge){
 const canvas=$('#exploration-canvas'),g=canvas.getContext('2d'),frameEl=$('#exploration-field'),layer=$('#world-markers'),drawer=$('#location-drawer'),modal=$('#world-modal'),mini=$('#world-minimap');
 let miniBossReady=null,storyLocked=false,state=null,zone=null,player={x:36,y:31},camera={x:0,y:0},path=[],destination=null,pointer=null,visible=false,running=false,lastNow=0,saveClock=0,width=1200,height=720,scale=44,focusReturn=null,selectedEntity=null,walking=0,locationFocus=null,panGesture=null,suppressPanClick=false,manualCamera=false;
 let litResource=null;
 const art=root.RemnantWorldArt,markerButtons=new Map(),npcMarks=new Map();
 let weather=null,town=null,sceneZone=null,backdrop=null,vignette=null,scenery=[],sceneEntities=[],markerCamera=null,overlayAt=-Infinity,walkingSinceSave=false;
 function resetScene(){
  weather=null;town=null;sceneZone=null;backdrop=null;scenery=[];sceneEntities=[];markerCamera=null;
  litResource=null;markerButtons.clear();npcMarks.clear();layer.replaceChildren();overlayAt=-Infinity;
 }
 function prepareScene(){
  if(sceneZone===zone)return;
  if(visible)root.RemnantSFX.mapMusic(zone);
  root.RemnantTextures.scene(zone);
  root.RemnantActors.prepareNPCs(zone.npcs);
  town=root.RemnantTownLife.prepare(zone);
  layer.classList.toggle('city-markers',!!zone.directory);
  sceneZone=zone;backdrop=null;vignette=null;
  scenery=[...(zone.props||[]).map(prop=>({y:prop.y,prop})),
   ...zone.obstacles.filter(o=>o.type!=='arragonaWater').map(obstacle=>({y:obstacle.y+(obstacle.h||0),obstacle}))].sort((a,b)=>a.y-b.y);
  weather=root.RemnantWeather.prepare(zone,scenery);
 }
 const ensure=()=>{if(!bridge.profile())return false;if(!state){state=W.normalize(bridge.profile().world);const relocated=!W.zoneAccess(bridge.profile(),state.zoneId).allowed;if(relocated){state.zoneId='solgaard';state.collected=[];state.defeated=[];}if(W.ZONES[state.zoneId].dungeon&&!state.tombLevel)state.tombLevel=bridge.profile().level;bridge.profile().world=state;zone=W.visitZone(state);player={...state.positions[state.zoneId]};center();if(relocated)bridge.save();}return true;};
 function persist(){if(!state)return;state.positions[zone.id]={x:player.x,y:player.y};bridge.profile().world=state;bridge.save();walkingSinceSave=false;saveClock=0;}
 function viewport(){const d=W.dimensions(zone);return {w:Math.min(d.width,width/scale),h:Math.min(d.height,height/scale)};}
 function clampCamera(){const v=viewport(),d=W.dimensions(zone);if(zone.tower){camera.x=v.w>d.width?(d.width-v.w)/2:clamp(camera.x,0,d.width-v.w);camera.y=v.h>d.height?(d.height-v.h)/2:clamp(camera.y,0,d.height-v.h);return;}camera.x=clamp(camera.x,0,d.width-v.w);camera.y=clamp(camera.y,0,d.height-v.h);}
 function center(){manualCamera=false;const v=viewport();camera={x:player.x-v.w/2,y:player.y-v.h/2};clampCamera();}
 function resize(){const rect=frameEl.getBoundingClientRect();if(!rect.width||!rect.height)return;width=frameEl.clientWidth;height=frameEl.clientHeight;scale=zone?.tower?Math.max(32,Math.min(width/22,height/13)):zone?.tomb?width/W.dimensions(zone).width:zone?.backdropKey?(width<600?30:36):width<600?32:44;const dpr=Math.min(root.devicePixelRatio||1,2);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);vignette=null;g.setTransform(dpr,0,0,dpr,0,0);if(zone){if(manualCamera||!player)clampCamera();else center();render();}}
 function syncQuestBoss(){if(zone?.id!=='frontier')return;const active=bridge.profile().quests?.entries?.['frontier-bear']?.status==='active';zone.encounters=zone.encounters.map(e=>{if(e.id!==W.FRONTIER_MINIBOSS.id||!!e.questId===active)return e;const {questId,...boss}=e;return active?{...boss,questId:'frontier-bear'}:boss;});}
 function displayedEncounter(e){
  return zone.dungeon&&bridge.party?.running?bridge.party.preview(e.tombStage):W.encounterForLevel(zone,e,bridge.profile().level);
 }
 function entities(wallNow=globalThis.RemnantClock.now()){syncQuestBoss();return [...(zone.devices||[]),...Q.worldPoints(bridge.profile(),zone.id).map(e=>({...e,kind:'questpoint'})),...(zone.portals||[]).map(e=>({...e,kind:'portal'})),...zone.npcs.map(e=>({...e,kind:'npc'})),...zone.encounters.filter(e=>W.encounterAvailable(state,zone.id,e,wallNow)).map(e=>({...displayedEncounter(e),kind:'encounter'})),...(zone.chests||[]).filter(e=>!state.collected.includes(e.id)&&(!zone.tower||zone.floor+1===e.stage)&&e.stage<=W.dungeonStage(state)).map(e=>({...e,kind:'chest'})),...zone.resources.filter(e=>!state.collected.includes(e.id)).map(e=>({...e,kind:'resource'}))];}
 function setText(node,value){if(node.textContent!==value)node.textContent=value;}
 const BOSS_CROWN='<span class="miniboss-crown" aria-hidden="true"><svg viewBox="0 0 24 18"><path d="M3 13 1 3l6 5 5-7 5 7 6-5-2 10ZM3 15h18v2H3Z"/></svg></span>';
 function updateFallenMarker(boss){
  let marker=markerButtons.get(boss.id);
  if(!marker){
   marker=document.createElement('div');
   marker.className='world-fallen-miniboss';
   marker.dataset.worldFallenMiniboss=boss.encounterId;
   marker.innerHTML=`${BOSS_CROWN}<strong>${esc(W.encounterLabel(boss).text)}</strong><span>Hồi sinh sau <time role="timer"></time></span>`;
   layer.append(marker);markerButtons.set(boss.id,marker);
  }
  const seconds=Math.ceil(boss.remaining/1000),clock=marker.querySelector('time');
  const minutes=String(Math.floor(seconds/60)).padStart(2,'0'),remainder=String(seconds%60).padStart(2,'0');
  setText(clock,`${minutes}:${remainder}`);
  marker.style.setProperty('--fallen-head-height',1.15*(root.RemnantActors?.heightFor({foeType:boss.members[0].type})||1)*scale+'px');
 }
 function updateMarkers(list){
  const ids=new Set(list.map(entity=>entity.id)),profile=bridge.profile();
  for(const [id,button]of markerButtons)if(!ids.has(id)){button.remove();markerButtons.delete(id);}
  npcMarks.clear();
  for(const e of list){
   if(e.kind==='fallen-miniboss'){updateFallenMarker(e);continue;}
   const label=e.kind==='encounter'?W.encounterLabel(e):null;
   let button=markerButtons.get(e.id);
   if(!button){
    button=document.createElement('button');button.type='button';
    button.className=`world-marker world-${e.kind}`;
    button.dataset.worldEntity=e.id;button.setAttribute('aria-label',e.name);
    button.dataset.tooltipHeading=e.name;
    button.dataset.tooltip=e.kind==='mechanism'?'Đến gần để sử dụng.':e.kind==='questpoint'?e.action:e.kind==='npc'?'Nhấn để đến gần và trò chuyện.':label?'Nhấn để đến gần và xem nhóm đối thủ.':e.kind==='chest'?'Nhấn để đến gần và mở rương.':e.type==='wood'?'Nhặt 1–3 que gỗ.':'Khai thác 1–3 tài nguyên.';
    const icon=e.kind==='questpoint'?QUEST_PIN:e.kind==='npc'?'<span class="npc-quest-mark" aria-hidden="true" hidden></span>':'';
    const detail=e.kind==='portal'?'<small></small>':'';
    const npc=e.kind==='npc'?npcOverhead(e):null;
    button.innerHTML=`${icon}<span class="world-entity-label">${npc?`${npc.service?`<small class="npc-service">${esc(npc.service)}</small>`:''}<strong class="npc-name">${esc(npc.name)}</strong>`:esc(e.name)+detail}</span>`;
    if(e.kind==='resource'){
     const name=e.yieldName||W.MATERIALS[e.type]?.name||e.name;
     button.querySelector('.world-entity-label').textContent=name;
     button.setAttribute('aria-label',name);
     button.dataset.tooltipHeading=name;
     button.dataset.tooltip=e.id.startsWith('produce-')?'Thu thập 1–2 nguyên liệu.':'Thu thập 1–3 tài nguyên.';
     const light=()=>{litResource=button;},dim=()=>{if(litResource===button)litResource=null;};
     for(const key of ['pointerenter','pointerdown','focus'])button.addEventListener(key,light);
     for(const key of ['pointerleave','pointercancel','blur'])button.addEventListener(key,dim);
     button.addEventListener('pointerup',ev=>{if(ev.pointerType==='touch')dim();});
    }
    if(npc){button.style.setProperty('--npc-label-height',npc.service?'32px':'17px');button.setAttribute('aria-label',npc.name+(npc.service?' · '+npc.service:''));}
    button.addEventListener('click',()=>interact(e.id));layer.append(button);markerButtons.set(e.id,button);
   }
   if(label){
    // A regenerated group or a party preview may reuse the same marker ID.
    if(button.dataset.tooltipHeading!==label.text||button.classList.contains('world-miniboss')!==label.boss){
     button.classList.toggle('world-miniboss',label.boss);
     button.dataset.tooltipHeading=label.text;
     button.setAttribute('aria-label',(label.boss?'Boss · ':'')+label.text);
     button.querySelector('.world-entity-label').innerHTML=(label.boss?BOSS_CROWN:'')+esc(label.text);
     // Measure only when the pack changes. No layout reads while walking.
     g.save();g.font='700 '+(label.boss?12:11)+'px "Be Vietnam Pro",sans-serif';
     button.labelHalfWidth=Math.ceil(g.measureText(label.text).width/2)+3;g.restore();
    }
    const actor=encounterActor(e,1),art=root.RemnantActors;
    const height=1.65*(art?.heightFor(actor)||1)*(art?.groundMetrics(actor).flying?1.14:1)*scale;
    const dx=(e.x-player.x)*scale,dy=(e.y-player.y)*scale;
    const half=button.labelHalfWidth||55,clearance=half+.55*scale;
    const overlaps=dy<height+(label.boss?39:21)&&dy>height-2*scale-18;
    // Keep the name at head height. When standing directly behind the foe,
    // leave a gap beside the player without pushing the text off the map.
    let shift=0;
    if(overlaps&&Math.abs(dx)<clearance){
     const centre=(e.x-camera.x)*scale;
     const right=clearance-dx,left=-clearance-dx;
     shift=(dx>=0&&centre+right+half<=width)||centre+left<half?right:left;
    }
    button.style.setProperty('--foe-label-shift',shift+'px');
    button.style.setProperty('--foe-head-height',height+'px');
   }
   if(e.kind==='questpoint'){
    const {type,color,title,action}=pointInfo(e);
    if(button.dataset.questId!==e.questId){
     button.dataset.questId=e.questId;
     button.style.setProperty('--pin-color',color);
     button.dataset.tooltipHeading=title;
     button.dataset.tooltip=action;
     button.setAttribute('aria-label',title+' · '+action);
    }
    button.classList.toggle('is-tracked',profile.quests.tracked?.[type]===e.questId);
   }
   if(e.kind==='npc'){
    const wounded=e.pose==='wounded'&&!(e.id==='ivan'&&Q.ivanRecovered(profile));
    const mark=Q.marker(profile,e.id),badge=button.querySelector('.npc-quest-mark');
    npcMarks.set(e.id,{mark,wounded});
    button.style.setProperty('--npc-head-height',(wounded?1.2:1.65*(root.RemnantActors?.heightFor({...e,kind:'npc'})||1))*scale+'px');
    if(badge.hidden!==!mark)badge.hidden=!mark;
    if(mark){setText(badge,mark.symbol);badge.style.color=mark.color;badge.dataset.questStatus=mark.status;}
   }
   if(e.kind==='portal'){
    const access=W.zoneAccess(profile,e.destination);
    button.classList.toggle('portal-locked',!access.allowed);button.setAttribute('aria-disabled',String(!access.allowed));
    button.style.setProperty('--portal-color',access.allowed?e.color:'#a6b2ac');
    setText(button.querySelector('small'),access.allowed?'Dịch chuyển':'Đang khóa');
    button.dataset.tooltip=access.allowed?'Nhấn để đi đến cổng và dịch chuyển.':access.reason;
   }
  }
 }
 function positionMarkers(bounds,force){
  if(!force&&markerCamera?.x===camera.x&&markerCamera?.y===camera.y)return;
  markerCamera={...camera};
  for(const e of sceneEntities){
   const button=markerButtons.get(e.id),x=e.x-camera.x,y=e.y-camera.y;
   const offscreen=x < -1||x>bounds.w+1||y < -1||y>bounds.h+1;
   if(button.hidden!==offscreen)button.hidden=offscreen;
   if(offscreen)continue;
   button.style.left=x*scale+'px';button.style.top=y*scale+'px';
   if(e.kind==='resource')button.style.setProperty('--harvest-size',Math.round((art.RESOURCE_ART[e.type]?.width||1.2)*scale)+'px');
   if(e.kind==='questpoint'){
    button.classList.toggle('pin-above',(bounds.h-y)*scale<86);
    button.classList.toggle('pin-left',x*scale<95);
    button.classList.toggle('pin-right',(bounds.w-x)*scale<95);
   }
   if(e.kind==='portal')button.dataset.portalEdge=x>bounds.w-2?'right':x<2?'left':'center';
  }
 }
 function hud(){
  const {width,height}=W.dimensions(zone);
  const bar=$('.world-hud'),message=bar.lastElementChild;
  bar.classList.toggle('device-progress',!!zone.flow);
  const clock=zone.flow?root.RemnantClock.now()+(state.clockOffset||0):0;
  const flow=zone.flow&&zone.dungeon.flow;
  const statusItem=flow?.statusItem?.(zone.flow,clock);
  const previous=bar.querySelector('.dungeon-item-icon');
  if(previous?.dataset.item!==statusItem){
   previous?.remove();
   if(statusItem){
    const icon=document.createElement('i');
    icon.className='dungeon-item-icon';
    icon.dataset.item=statusItem;
    icon.innerHTML=root.RemnantItemArt.quest(statusItem);
    bar.insertBefore(icon,message);
   }
  }
  setText(message,flow?flow.status(zone.flow,clock):`${width} × ${height}m · Bấm trái để đi · Giữ trái và kéo để xem bản đồ`);
  const label=`${zone.name}, ${width} × ${height} mét`;
  if(canvas.getAttribute('aria-label')!==label)canvas.setAttribute('aria-label',label);
  setText($('#world-place-name'),zone.name);const band=zone.dungeon?`Quái Lv.${zone.tombLevel} · ${W.dungeonStage(state)}/${zone.dungeon.total} trận`:zone.levelLabel;
  setText($('#world-place-level'),band+(zone.width?` · ${width} × ${height}m`:''));
  setText($('#world-player-name'),bridge.profile().name);
  setText($('#world-bag-count'),String(Object.values(state.materials).reduce((a,b)=>a+b,0)));
 }
 function render(now=performance.now(),force=true){
  if(!zone)return;
  prepareScene();
  const refresh=force||now-overlayAt>=200;
  if(refresh){
   overlayAt=now;
   const wallNow=globalThis.RemnantClock.now(),remaining=W.minibossRemaining(state,zone.id,wallNow),boss=W.MINIBOSSES[zone.id];
   if(weather)root.RemnantWeather.sync(weather,wallNow);
   const inHours=!boss?.availableAt||boss.availableAt(wallNow);
   if(!inHours&&selectedEntity?.id===boss.id)closeModal();
   if(!mini.hidden&&(bridge.party?.near.length||miniBossReady!==(inHours&&remaining===0)))renderMini();
   Q.renderTracker?.(bridge.profile());sceneEntities=entities(wallNow);
   if(boss&&inHours&&remaining>0){
    sceneEntities.push({...boss,id:`fallen-${boss.id}`,encounterId:boss.id,kind:'fallen-miniboss',remaining,defeatedAt:wallNow+remaining-W.MINIBOSS_RESPAWN_MS});
   }
   updateMarkers(sceneEntities);hud();
  }
  const bounds=viewport();positionMarkers(bounds,refresh);
  setText($('#world-coordinates'),`${player.x.toFixed(1)}, ${player.y.toFixed(1)} m`);
  if(force||drawer.hidden&&modal.hidden&&mini.hidden)draw(now,bounds);
 }
 function closeLocations(restore=true){drawer.hidden=true;root.RemnantUI.hideTooltip();if(restore&&locationFocus?.isConnected&&!locationFocus.closest('[hidden]'))locationFocus.focus();}
 function regionMenu(){$('#location-list').classList.remove('test-teleport-list');const regions=Object.values(W.REGIONS);$('#location-title').textContent='Chọn vùng đất';$('#location-breadcrumb').textContent='THÁM HIỂM / VÙNG ĐẤT';$('#location-intro').textContent='Chọn vùng đất để xem những địa điểm có thể thám hiểm.';$('#location-back').hidden=true;$('#location-list').hidden=true;$('#location-list').replaceChildren();$('#region-list').hidden=false;$('#region-list').innerHTML=regions.map(r=>`<button class="location-card region-card" data-region="${r.id}"><span class="location-art">${artwork('solgaard')}</span><span class="location-copy"><b>${r.name}</b><small>${r.levelLabel}</small><span>Khám phá vùng đất →</span></span></button>`).join('');$('#region-list').querySelectorAll('[data-region]').forEach(b=>b.onclick=()=>showRegion(b.dataset.region));}
 function showRegion(id){const region=W.REGIONS[id];if(!region)return;$('#region-list').hidden=true;$('#location-list').hidden=false;$('#location-back').hidden=false;$('#location-title').textContent=region.name+' · '+region.levelLabel;$('#location-breadcrumb').textContent='THÁM HIỂM / '+region.name;$('#location-intro').textContent='Chọn địa điểm để tiếp tục hành trình.';$('#location-list').innerHTML=region.zones.map(id=>W.ZONES[id]).map(z=>{const access=W.zoneAccess(bridge.profile(),z.id),card=`<button class="location-card ${z.id===zone.id?'current-zone':''}" data-zone="${z.id}" ${access.allowed?'':'disabled aria-disabled="true"'}><span class="location-art">${artwork(z.id)}</span><span class="location-copy"><b>${z.name}</b><small>${z.levelLabel}</small><span>${access.allowed?z.subtitle+' →':'Đang khóa · '+access.reason}</span></span></button>`;return access.allowed?card:`<div class="locked-location" tabindex="0" data-tooltip-heading="${esc(z.name)}" data-tooltip="${esc(access.reason)}">${card}</div>`;}).join('');drawer.querySelectorAll('[data-zone]').forEach(b=>b.onclick=()=>enterZone(b.dataset.zone));$('#location-list button')?.focus();}
 function showLocations(){if(storyLocked||!ensure())return;cancelPan();path=[];destination=null;pointer=null;root.RemnantUI.announcePopup('location-drawer');locationFocus=document.activeElement;regionMenu();drawer.hidden=false;$('#close-locations').focus();}
 function enterZone(id,{arrivalPortalId=null,arrivalCoachId=null,arrivalNpcId=null,testTeleport=false,partyExit=false}={}){if(!partyExit&&bridge.party?.room){bridge.party.open();return false;}if(storyLocked||!W.ZONES[id]||!ensure())return;const p=bridge.profile(),bypass=testTeleport&&p.testServer===true;if(testTeleport&&(!bypass||bridge.travelReason?.()))return false;const access=W.zoneAccess(p,id);if(!access.allowed&&!bypass)return bridge.notify(access.reason);cancelPan();persist();const nextState={...state,towerFloor:id===state.zoneId?state.towerFloor:undefined,flow:id===state.zoneId?state.flow:undefined,clockOffset:0,tombLevel:W.ZONES[id].dungeon?(id===state.zoneId?state.tombLevel||p.level:p.level):null,seeds:{...state.seeds},positions:{...state.positions}},nextZone=id!==state.zoneId?W.regenerate(nextState,id):W.getZone(nextState,id),point=arrivalCoachId||arrivalNpcId?W.coachArrival(nextZone,arrivalCoachId||arrivalNpcId):arrivalPortalId?W.portalArrival(nextZone,arrivalPortalId):{...nextState.positions[id]};if(!point)return bridge.notify('Không có vị trí dịch chuyển an toàn.');if(visible)root.RemnantSFX.mapMusic(nextZone);state=nextState;state.zoneId=id;zone=W.visitZone(state);player=point;path=[];destination=null;drawer.hidden=true;mini.hidden=true;closeModal();root.RemnantUI.hideTooltip();resetScene();resize();center();persist();render();frameEl.focus();return true;}
 function showTestLocations(onTravel){
  if(bridge.profile()?.testServer!==true||storyLocked||bridge.travelReason?.()||!ensure())return false;
  cancelPan();path=[];destination=null;pointer=null;root.RemnantUI.announcePopup('location-drawer');locationFocus=document.activeElement;
  $('#location-title').textContent='Đá Dịch Chuyển Toàn Năng';$('#location-breadcrumb').textContent='TÀI KHOẢN THỬ NGHIỆM';$('#location-intro').textContent='Chọn bản đồ hoặc địa cung · Sắp xếp theo cấp';$('#location-back').hidden=true;$('#region-list').hidden=true;$('#location-list').hidden=false;
  $('#location-list').classList.add('test-teleport-list');$('#location-list').innerHTML=root.RemnantEconomy.testTeleportDestinations(bridge.profile()).map(z=>`<button class="location-card ${z.id===zone.id?'current-zone':''}" data-test-destination="${esc(z.id)}"><span class="location-copy"><b>${esc(z.name)}</b><small>Lv.${z.minLevel||1} · ${esc(z.levelLabel||'')}</small><span>${esc(z.subtitle||'')} →</span></span></button>`).join('');
  $('#location-list').querySelectorAll('[data-test-destination]').forEach(b=>b.onclick=()=>onTravel(b.dataset.testDestination));drawer.hidden=false;$('#location-list button')?.focus();return true;
 }
 function travelToCoach(id,fromId=null){if(storyLocked||!ensure())return false;const E=root.RemnantEconomy,p=bridge.profile(),target=W.COACHES[id],blocked=bridge.travelReason?.()||(zone.dungeon?'Hãy gặp người hướng dẫn hoặc dùng cổng để rời phụ bản.':!target?'Điểm dịch chuyển không hợp lệ.':fromId?E.coachTravelReason(p,fromId,id):E.recallUseReason(p));if(blocked){bridge.notify(blocked);return false;}if(fromId&&(!selectedEntity||selectedEntity.id!==fromId||W.COACHES[fromId]?.zoneId!==zone.id))return false;if(!enterZone(target.zoneId,{arrivalCoachId:id}))return false;if(fromId)p.relz-=E.COACH_FARE;else p.recallStones--;persist();bridge.inventoryChanged();bridge.notify(`Đã tới ${target.name}${fromId?' · −50 Relz.':' · Đã dùng 1 Đá Hồi Thành.'}`);return true;}

 function setVisible(value){cancelPan();visible=value;if(!value){path=[];destination=null;pointer=null;if(state)persist();closeModal();mini.hidden=true;drawer.hidden=true;return;}if(!ensure())return;resize();if(!running){running=true;lastNow=performance.now();requestAnimationFrame(frame);}}
 function closeModal(){modal.hidden=true;selectedEntity=null;if(focusReturn?.isConnected)focusReturn.focus();}
 function openModal(e){if(storyLocked)return;if(e.kind==='npc'&&Q.recordTalk(bridge.profile(),e.id))persist();cancelPan();path=[];destination=null;selectedEntity=e;modal.dataset.guideEntity=e.id;focusReturn=document.activeElement;root.RemnantUI.announcePopup('world-modal');modal.hidden=false;const body=$('#world-modal-content');body.parentElement.classList.remove('shop-wide');
  if(e.kind==='mechanism'){closeModal();triggerDevice(e.id);return;}
  if(e.kind==='chest'){dungeonChest(body,e);return;}
  if(e.kind==='npc'&&W.dungeonForNPC(e.id)){dungeonDialogue(body,e);return;}
  if(e.kind==='npc'&&e.arenaEnvoy){arenaEnvoyDialogue(body,e);return;}
  if(e.kind==='npc'&&e.envoy){signatureEnvoyDialogue(body,e);return;}
  if(e.kind==='npc'&&W.COACHES[e.id]){coach(body,e);return;}
  if(e.kind==='npc'&&['harrington','tommo','angus'].includes(e.id)){healer(body,e);return;}
  if(e.kind==='npc'&&['remy','orton'].includes(e.id)){chef(body,e);return;}
  if(e.kind==='npc'&&['arch','mustafa','faustino'].includes(e.id)){blacksmith(body,e);return;}
  if(e.kind==='npc'){
   const quote=e.id==='ivan'?(Q.ivanRecovered(bridge.profile())?'Nhờ thuốc của Ulricht, ta đã đủ sức trở lại chiến đấu. Hậu tuyến vẫn cần chúng ta bảo vệ.':'Ivan ngồi tựa vào tảng đá, một tay giữ vết thương ở bụng. Ngươi từ Solgaard tới sao? Hãy nói cho ta biết tình hình.'):e.quote;
   return npcDialogue(body,e,[],{quote});
  }
  else if(e.kind==='questpoint')return questPointDialogue(body,e);
  else body.innerHTML=`<span class="eyebrow">${W.encounterLabel(e).boss?'BOSS':'GIAO TRANH'} · ${esc(zone.name.toLocaleUpperCase('vi'))}</span><h2>${esc(W.encounterLabel(e).text)}</h2><p>${esc(e.hazard||'Nhóm đối thủ đang chặn con đường phía trước.')}</p><div class="encounter-members">${e.members.map((member,index)=>encounterMember(member,index,e.members.length)).join('')}</div><p class="encounter-reward">Thưởng chiến thắng: <b>${e.reward} XP · ${root.RemnantEconomy.format(e.tower?root.RemnantTower.coins(e):root.RemnantEconomy.reward(e.members))} Relz${e.tower&&e.tombStage===3?' · 7–10 Lôi Tháp Lệnh Bài':''}</b></p>${Q.companions(bridge.profile(),{...e,zoneId:zone.id}).map(id=>{const ally=root.RemnantNPCSkills.COMPANIONS[id];return `<p class="encounter-allies">${esc(ally.name)} · ${ally.role} Lv${ally.level} sẽ tự động tham chiến cùng bạn.</p>`;}).join('')}${e.miniboss?`<p>${esc(root.RemnantEconomy.minibossLootSummary(e.members))}</p>`:''}<div class="world-dialog-actions"><button data-world-close>Quay lại</button>${e.miniboss?'<button id="world-boss-party">Mời bạn bè</button>':''}<button class="primary" id="world-fight">${e.miniboss?'Đánh đơn':'⚔ Chiến đấu'}</button></div>`;
  body.querySelector('#world-boss-party')?.addEventListener('click',()=>{
   if(!selectedEntity?.miniboss||!W.encounterAvailable(state,zone.id,selectedEntity))return;
   persist();closeModal();bridge.party.createRoom(zone.id);
  });

  body.querySelectorAll('[data-world-close]').forEach(b=>b.addEventListener('click',closeModal));body.querySelector('#world-fight')?.addEventListener('click',()=>{const current=selectedEntity;if(!current||!W.encounterAvailable(state,zone.id,current))return;persist();if(bridge.fight({...current,zoneId:zone.id,zoneName:zone.name})!==false)closeModal();});body.querySelector('button')?.focus();
 }
 function questPointDialogue(body,e){
  const input=[],puzzle=e.puzzle;
  body.innerHTML=`<span class="eyebrow">NHIỆM VỤ · ${esc(zone.name.toUpperCase())}</span><h2>${esc(e.name)}</h2><p>${esc(e.description)}</p><div class="world-dialog-actions"><button data-world-close>Quay lại</button><button class="primary" id="world-quest-interact">${esc(e.action)}</button></div>`;
  const submit=body.querySelector('#world-quest-interact');
  const back=body.querySelector('[data-world-close]');
  back.onclick=closeModal;
  let output,refresh;
  if(puzzle){
   const panel=document.createElement('div');
   panel.className='quest-puzzle';
   panel.innerHTML=`<output aria-live="polite"></output><div>${puzzle.choices.map((label,i)=>`<button data-choice="${i}">${esc(label)}</button>`).join('')}<button data-clear>Nhập lại</button></div>`;
   submit.parentElement.before(panel);
   output=panel.querySelector('output');
   const choices=panel.querySelectorAll('[data-choice]');
   refresh=()=>{
    output.textContent=input.map(n=>puzzle.choices[n]).join('  ·  ')||'Chọn từng bước';
    output.textContent+='  ('+input.length+'/'+puzzle.answer.length+')';
    submit.disabled=input.length!==puzzle.answer.length;
    for(const b of choices)b.disabled=!submit.disabled;
   };
   for(const b of choices)b.onclick=()=>{
    const n=Number(b.dataset.choice);input.push(n);
    if(puzzle.whistle)root.RemnantSFX?.cue(n?'whistleLong':'whistleShort');
    refresh();
    if(!submit.disabled)submit.focus();
   };
   panel.querySelector('[data-clear]').onclick=()=>{input.length=0;refresh();choices[0].focus();};
   refresh();
  }
  submit.onclick=()=>{
   if(selectedEntity?.id!==e.id)return;
   if(!Q.recordInteract(bridge.profile(),zone.id,e.id,input)){
    if(puzzle){input.length=0;refresh();output.textContent='Thử lại nhé. '+puzzle.hint;}
    return;
   }
   if(e.group==='supplies')root.RemnantSFX?.cue('pickup');
   if(puzzle)root.RemnantSFX?.cue('learn');
   persist();bridge.inventoryChanged();closeModal();render();
   bridge.notify(e.group==='repairs'?'Đã gia cố một vị trí chiến lũy.':e.group==='supplies'?'+1 Kiện Quân Nhu.':puzzle?'Đã giải đúng.':'Đã ghi nhận dấu vết.');
  };
  body.querySelector('button').focus();
 }
 function arenaEnvoyDialogue(body,npc){
  const blocked=root.RemnantRanked.access(bridge.profile());
  npcDialogue(body,npc,[['arena','arena-envoy-enter',blocked||'Vào Đấu trường',!!blocked]]);
  body.querySelector('#arena-envoy-enter').onclick=()=>{if(blocked)return;closeModal();bridge.ranked();};
 }
 function dungeonDialogue(body,npc){
  const d=zone.dungeon?.insideNpc===npc.id?zone.dungeon:W.dungeonForNPC(npc.id),title=W.ZONES[d.id].name,inside=zone.id===d.id,cleared=inside&&zone.portals.length>0;
  const access=W.zoneAccess(bridge.profile(),d.id);
  const services=[];
  if(inside){
   if(d.shop)services.push(['buy','isaac-shop','Mua thuốc']);
   if(!cleared||zone.tower)services.push(['exit','isaac-leave','Kết thúc phụ bản sớm']);
  }else{
   services.push(['enter','isaac-enter','Vào Phụ bản – Đơn thể'+(access.allowed?'':' · Cần Lv'+d.minLevel),!access.allowed],
    ['party','isaac-party','Vào Phụ bản – Tổ đội',!access.allowed]);
  }
  npcDialogue(body,npc,services,{role:'Phụ bản',extra:inside?'':'<p>'+esc(title)+'</p>',inside});
  const shop=body.querySelector('#isaac-shop');
  if(shop)shop.onclick=()=>{
   body.parentElement.classList.add('shop-wide');
   bridge.shop(body,()=>dungeonDialogue(body,npc),closeModal,d.shop);
   body.querySelector('#shop-back').focus();
  };
  const travel=(id,options)=>{
   const blocked=bridge.travelReason?.();if(blocked)return bridge.notify(blocked);
   if(!enterZone(id,options))return;
   bridge.notify(inside?'Đã rời '+title+'.':'Đã vào '+title+'. Hạ từng chốt để mở đường.');
  };
  const enter=body.querySelector('#isaac-enter'),leave=body.querySelector('#isaac-leave');
  const team=body.querySelector('#isaac-party');
  if(team)team.onclick=()=>{closeModal();bridge.party.createRoom(d.id);};
  if(enter)enter.onclick=()=>travel(d.id);
  if(leave)leave.onclick=()=>bridge.party?.running?bridge.party.open():travel(d.exit.destination,d.exit);
  body.querySelector('button')?.focus();
 }
 function signatureEnvoyDialogue(body,npc){
  npcDialogue(body,npc,[['trade','signature-envoy-exchange','Trao đổi trang bị trấn phái']]);
  const exchange=body.querySelector('#signature-envoy-exchange');
  exchange.onclick=()=>{
   body.parentElement.classList.add('shop-wide');
   bridge.tombExchange(body,()=>signatureEnvoyDialogue(body,npc),closeModal);
  };
  exchange.focus();
 }
 // Store the receipt and inventory together in the same save revision.
 function grantChest(chest,receipt){
  if(state.collected.includes(chest.id))return;
  const p=bridge.profile(),reward=W.chestReward(zone,chest,p.level,receipt);
  root.RemnantEconomy.grantLoot(p,reward.drops,reward.relz);
  root.RemnantSFX?.cue(chest.grade==='gold'?'chestGold':'chestSilver');
  state.collected.push(chest.id);persist();bridge.inventoryChanged();render();
  if(!mini.hidden)renderMini();
  return reward;
 }
 function dungeonChest(body,chest){
  const E=root.RemnantEconomy,p=bridge.profile();
  body.innerHTML=`<span class="eyebrow">${esc(zone.name)}</span><h2>${esc(chest.name)}</h2><p>Rương chứa Relz và có thể cho nhiều nhóm vật phẩm trong cùng lần mở.</p><div class="world-dialog-actions"><button data-world-close>Quay lại</button><button class="primary" id="tomb-open-chest">Mở rương</button></div>`;
  body.querySelector('[data-world-close]').onclick=closeModal;
  body.querySelector('#tomb-open-chest').onclick=async({currentTarget:button})=>{
   if(!zone.dungeon||selectedEntity?.id!==chest.id||state.collected.includes(chest.id)||chest.stage>W.dungeonStage(state))return;
   let reward;
   if(bridge.party?.running){
    const room=bridge.party.room;
    button.disabled=true;
    try{
     if(!await bridge.party.act('chest',{chest:chest.id}))return;
     const current=bridge.party.room;
     if(room.id!==current?.id||selectedEntity?.id!==chest.id||!button.isConnected)return;
     const receipt=current.opened?.[chest.id];
     if(!receipt||!state.collected.includes(chest.id))return bridge.notify('Chưa đồng bộ rương. Hãy kiểm tra SQL phụ bản.');
     reward=W.chestReward(zone,chest,p.level,receipt);
    }finally{button.disabled=false;}
   }else reward=grantChest(chest);
   if(!reward)return;
   const {drops,relz}=reward;
   body.innerHTML=`<span class="eyebrow">${esc(zone.name)}</span><h2>${esc(chest.name)}</h2><p>+${E.format(relz)} Relz</p><div class="result-loot">${E.lootHTML(drops)}</div><div class="world-dialog-actions"><button class="primary" data-world-close>Tiếp tục</button></div>`;
   const close=body.querySelector('[data-world-close]');close.onclick=closeModal;close.focus();render();
  };
  body.querySelector('button').focus();
 }
 function drawTombChest(chest,now){
  g.save();
  if(chest.grade==='silver')g.filter='grayscale(.85) brightness(1.18)';
  if(!root.RemnantActors?.draw(g,{foeType:'tombChest',hp:1},chest.x,chest.y,.73,now)){
   g.fillStyle=chest.grade==='gold'?'#c69b53':'#99a8ad';g.fillRect(chest.x-.40,chest.y-.58,.8,.58);
  }
  g.restore();
 }
 function encounterMember(member,index,count){
  const slot=bridge.party?.running&&bridge.party.room.members[index];
  const mirror=member.type==='towerMirror'&&root.RemnantTower.mirror(slot?root.RemnantRanked.rivalFromSnapshot(slot,1).profile:bridge.profile(),index,member.level);
  const stats=mirror||W.enemyStats(member,index,count),portrait=root.RemnantActors?.html(stats)||stats.icon;
  const skills=(mirror?mirror.kit:root.RemnantNPCSkills.kit(stats)).map(skill=>{
   const title=esc(skill.name),details=esc(R.skillMetaHTML(skill)+R.skillBodyHTML(skill,stats));
   return `<span class="encounter-skill" tabindex="0" aria-label="${title}" data-tooltip="${title}" data-tooltip-heading="${title}" data-tooltip-html="${details}">${R.skillIconHTML(skill)}</span>`;
  }).join('');
  return `<div class="encounter-member-with-skills"><span class="foe-avatar">${portrait}</span><span><b>${esc(W.mapFoeName(member.type))}${mirror?' · '+esc(mirror.classId):''}</b><small>${esc(stats.role.replace(/^(Miniboss|Trùm) · /,'Boss · '))} · ${stats.damageType==='magic'?'Sát thương Phép':'Sát thương Vật lý'}</small><small>Giáp ${Math.floor(stats.armor)} · Kháng phép ${Math.floor(stats.magicResist)} · Tầm ${stats.range}m</small></span><strong>Lv.${stats.level}</strong><small>${stats.health} Máu</small><div class="encounter-skill-list" role="group" aria-label="Kỹ năng của ${esc(stats.name)}">${skills}</div></div>`;
 }
 function merchantDialogue(body,e,{options,key,choose}){
  npcDialogue(body,e,options.map(([action,label])=>[action,'',label]),{key});
  body.querySelectorAll(`[data-${key}]`).forEach(button=>button.onclick=()=>choose(button.dataset[key]));
 }
 function chef(body,e){
  merchantDialogue(body,e,{key:'chef',
   options:root.RemnantEconomy.preparationUnlocked(bridge.profile(),'cooking')?[['cook','Nấu ăn']]:[],
   choose(action){body.parentElement.classList.add('shop-wide');bridge.preparation(body,'cooking',()=>chef(body,e),closeModal,e);}});
 }
 function healer(body,e){
  const back=()=>healer(body,e);
  merchantDialogue(body,e,{key:'harrington',
   options:[['shop','Mua/Bán'],...(root.RemnantEconomy.preparationUnlocked(bridge.profile(),'alchemy')?[['alchemy','Chế thuốc']]:[])],
   choose(action){
    body.parentElement.classList.add('shop-wide');
    if(action==='alchemy')return bridge.preparation(body,'alchemy',back,closeModal,e);
    bridge.shop(body,back,closeModal,e.id);
   }});
 }
 function blacksmith(body,e){
  const back=()=>blacksmith(body,e);
  merchantDialogue(body,e,{key:'arch',
   options:[['shop','Mua/Bán'],['craft','Chế tạo'],['disassemble','Phân giải trang bị'],['enhance','Cường hóa'],['refine','Luyện hóa']],
   choose(action){
    body.parentElement.classList.add('shop-wide');
    if(action==='enhance'||action==='refine'){
     bridge.enhancement(body,back,closeModal,e.id,action==='refine');
     body.querySelector('[role=tab]')?.focus();
    }else if(action==='craft'){
     bridge.crafting(body,back,closeModal,e.id);
     body.querySelector('[role=tab]').focus();
    }else if(action==='disassemble'){
     bridge.disassembly(body,back,closeModal,e.id);
     body.querySelector('button')?.focus();
    }else bridge.shop(body,back,closeModal,e.id);
   }});
 }
 function coach(body,e){
  const E=root.RemnantEconomy,p=bridge.profile();
  npcDialogue(body,e,[['shop','','Mua bán'],['travel','','Dịch chuyển'],['bind','','Chọn điểm hồi thành'+(p.recallCoachId===e.id?' ✓':'')]],{
   key:'coach-option',role:e.service||'Xa phu',quote:'Đường dài luôn có chuyến xe chờ người lữ hành. Ngươi muốn đi đâu?',
   extra:`<div class="coach-heading"><p class="coach-home">Điểm hồi thành: <b>${esc(E.recallTarget(p).name)}</b></p><div class="shop-wallet coach-wallet">${E.walletHTML(p.relz)}</div></div>`
  });
  body.querySelectorAll('[data-coach-option]').forEach(b=>b.onclick=()=>{
   if(b.dataset.coachOption==='shop'){body.parentElement.classList.add('shop-wide');return bridge.shop(body,()=>coach(body,e),closeModal,e.id);}
   if(b.dataset.coachOption==='travel')return coachDestinations(body,e);
   p.recallCoachId=e.id;persist();bridge.notify('Đã chọn '+e.name+' làm điểm hồi thành.');coach(body,e);
  });
 }
 function coachDestinations(body,e){const E=root.RemnantEconomy,p=bridge.profile();body.innerHTML=`<div class="coach-heading"><div><span class="eyebrow">TRẠM XA PHU</span><h2>Dịch chuyển</h2></div><div class="shop-wallet coach-wallet">${E.walletHTML(p.relz)}</div></div><div class="coach-destinations">${Object.values(W.COACHES).map(to=>{const reason=E.coachTravelReason(p,e.id,to.id),z=W.ZONES[to.zoneId];return `<div class="coach-destination-wrap" ${reason?`tabindex="0" data-tooltip-heading="${esc(to.name)}" data-tooltip="${esc(reason)}"`:''}><button data-coach-destination="${to.id}" ${reason?'disabled':''}><span><b>${esc(to.name)}</b><small>${esc(z.name)} · Lv${z.minLevel||1}${to.id===e.id?' · Bạn đang ở đây':''}</small></span><strong>50 Relz</strong></button></div>`;}).join('')}</div><div class="world-dialog-actions"><button data-coach-back>← Quay lại</button><button data-coach-exit>Thoát</button></div>`;body.querySelector('[data-coach-back]').onclick=()=>coach(body,e);body.querySelector('[data-coach-exit]').onclick=closeModal;body.querySelectorAll('[data-coach-destination]').forEach(b=>b.onclick=()=>travelToCoach(b.dataset.coachDestination,e.id));body.querySelector('button:not(:disabled)')?.focus();}
 // Only the NPC reached on the map supplies quests and services for this dialogue.
 function npcDialogue(body,npc,services,{role,quote,extra='',key,inside=false}={}){
  const profile=bridge.profile(),overhead=npcOverhead(npc);
  const title=role||overhead.service,back=()=>openModal({...npc,kind:'npc'});
  const portrait=root.RemnantActors.html({...npc,kind:'npc',wounded:npc.id==='ivan'&&!Q.ivanRecovered(profile)});
  const quests=inside?[]:Q.forNPC(profile,npc.id);
  const rows=quests.map(q=>{
   const entry=profile.quests.entries[q.id];
   const ready=entry.status==='ready'&&Q.isReturn(q,npc.id),available=entry.status==='available';
   const state=ready?'ready':available?'new':'ongoing';
   const meta=[q.dailyLimit?'Hằng ngày':q.type==='main'?'Chính tuyến':'Phụ tuyến'];
   if(q.chainName)meta.push(q.chainName);
   if(q.minLevel)meta.push('Lv.'+q.minLevel);
   if(q.dailyLimit)meta.push('Còn '+(q.dailyLimit-entry.dailyCount)+'/'+q.dailyLimit+' lượt');
   if(available)meta.push('Có thể nhận');
   else if(!ready)meta.push(entry.status==='ready'?'Trả tại NPC khác':'Đang làm'+(q.required?' · '+entry.count+'/'+q.required:''));
   const html=`<button type="button" class="npc-entry ${state}" data-npc-quest="${esc(q.id)}">
     <i>${dialogIcon(state)}</i><span><b>${esc(q.name)}${ready?' <em>(Hoàn thành)</em>':''}</b><small>${esc(meta.join(' · '))}</small></span>${dialogIcon('next')}</button>`;
   return {priority:ready?0:available?1:2,html};
  }).sort((a,b)=>a.priority-b.priority);
  const daily=npc.id==='von'&&profile.quests.entries.irrawaThreat?.status==='completed';
  if(['anderson','petersen','jamison'].includes(npc.id)){
   if(profile.level>=root.RemnantCompanions.TRAINING_MIN_LEVEL)services.push(['train','open-companion-training','Huấn luyện Đồng Hành']);
   services.push(['trade','exchange-shards','Trao đổi']);
  }
  const actions=services.map(([action,id,label,disabled])=>`<button type="button" class="npc-entry" ${id?'id="'+id+'"':''} ${key?'data-'+key+'="'+action+'"':''} ${disabled?'disabled':''}>${dialogIcon(action)}<span>${esc(label)}</span>${dialogIcon('next')}</button>`);
  body.parentElement.classList.remove('shop-wide');
  body.innerHTML=`<div class="npc-dialogue">
   <header><div class="world-dialog-portrait">${portrait}</div><div>
    <div class="npc-role">${title?esc(title)+' · ':''}<span>${esc(zone.name)}</span></div>
    <h2>${esc(overhead.name)}</h2></div><p class="npc-speech">${esc(quote||npc.quote||W.NPC_QUOTES[npc.id]||'Hãy giữ vững hy vọng. Những người còn ở đây vẫn đang cùng nhau vượt qua bóng tối.')}</p></header>
   ${extra}
   ${rows.length||daily?'<h3>Nhiệm vụ</h3><div class="npc-quests">'+rows.map(row=>row.html).join('')+(daily?'<p>Thanh trừ hiểm họa · Đã trả 3/3 lượt. Đặt lại lúc 00:00 (giờ Việt Nam).</p>':'')+'</div>':''}
   ${actions.length?'<h3>Dịch vụ</h3><div class="npc-services">'+actions.join('')+'</div>':''}
   <footer><button type="button" data-world-close>Kết thúc hội thoại</button></footer></div>`;
  body.querySelector('[data-world-close]').onclick=closeModal;
  body.querySelectorAll('[data-npc-quest]').forEach(b=>b.onclick=()=>bridge.quest(b.dataset.npcQuest,{npcId:npc.id,onBack:back}));
  const exchange=body.querySelector('#exchange-shards'),train=body.querySelector('#open-companion-training');
  if(exchange)exchange.onclick=()=>root.RemnantCheckIn.exchangeUI(body,profile,back,persist);
  if(train)train.onclick=()=>{
   if(npc.id==='anderson'&&Q.recordTrainingVisit(bridge.profile())){persist();render();}
   bridge.training(body,back,npc.id);
  };
  body.parentElement.scrollTop=0;
  body.querySelector('button:not(:disabled)').focus({preventScroll:true});
 }
 function interact(id){if(bridge.party?.follower){const e=entities().find(a=>a.id===id);if(e?.kind==='chest'&&Math.hypot(e.x-player.x,e.y-player.y)<3)return openModal(e);if(e?.id===zone.dungeon?.insideNpc&&Math.hypot(e.x-player.x,e.y-player.y)<3)return openModal(e);return bridge.notify('Trưởng nhóm dẫn đường và chọn bãi quái.');}if(storyLocked||!ensure()||!visible||!drawer.hidden||!modal.hidden||!mini.hidden)return;const e=entities().find(e=>e.id===id);if(!e)return;if(e.kind==='portal'){const access=W.zoneAccess(bridge.profile(),e.destination);if(!access.allowed)return bridge.notify(access.reason);}const route=W.approach(zone,player,e);if(!route)return bridge.notify('Không có đường đi tới vị trí này.');path=route;destination=e;
  if(!path.length)arrive();
  else if(e.kind==='portal')root.RemnantSFX.prepareMapMusic(W.ZONES[e.destination]);
 }
 function arrive(){const e=destination;destination=null;if(!e)return;
  if(e.kind==='encounter'&&zone.dungeon&&bridge.party?.running){
   persist();bridge.fight({...e,zoneId:zone.id});return;
  }
  if(e.up&&zone.tower){
   if(bridge.party?.running)return bridge.party.act('ascend',{stage:zone.stage});
   state.towerFloor=zone.stage;zone=W.visitZone(state);player={...zone.spawn};
   resetScene();center();persist();render();bridge.notify(zone.subtitle);return;
  }
  if(e.kind==='mechanism'){triggerDevice(e.id);return;}if(e.kind==='portal'){if(zone.dungeon&&bridge.party?.running)return bridge.party.act('leave');const access=W.zoneAccess(bridge.profile(),e.destination);if(!access.allowed)return bridge.notify(access.reason);if(enterZone(e.destination,{arrivalPortalId:e.arrivalPortalId,arrivalNpcId:e.arrivalNpcId}))bridge.notify('Đã tới '+zone.name+'.');return;}if(e.kind==='resource'){const item=W.collect(state,e.id);if(item){const learned=root.RemnantKitchen.collect(bridge.profile(),zone.id,item.type);root.RemnantSFX?.cue('pickup');persist();bridge.notify(`+${item.amount} ${item.name}${item.extras?.map(extra=>' · +'+extra.amount+' '+extra.name).join('')||''} · ${learned?'Đã ghi thêm một trang vào sổ bếp!':'Đã thêm vào túi đồ.'}`);bridge.inventoryChanged();render();}}else openModal(e);}
 function go(point){if(bridge.party?.follower)return;if(storyLocked||!ensure()||!visible||!drawer.hidden||!modal.hidden||!mini.hidden)return;if(zone.tomb&&point.y<zone.tombGate)return bridge.notify('Hãy hạ nhóm canh giữ để mở đoạn đường tiếp theo.');const route=W.pathTo(zone,player,point);if(!route)return bridge.notify('Điểm đến bị chặn hoặc không có đường đi.');path=route;destination=null;}
 let dialogueDay;
 function update(dt){
  if(selectedEntity?.id==='von'&&!modal.hidden){
   const day=root.RemnantClock.day();
   if(dialogueDay&&day!==dialogueDay&&$('#quest-dialog').hidden)openModal(selectedEntity);
   dialogueDay=day;
  }
  if(zone?.flow&&!bridge.party?.running&&zone.dungeon.flow.tick(state.flow,globalThis.RemnantClock.now())){
   path=[];destination=null;closeModal();refreshFlow();bridge.notify('Hết 10 phút. Hai đội bảo vệ đã trở lại.');
  }
  if(storyLocked||!visible||!zone||!drawer.hidden||!modal.hidden||!mini.hidden)return;dt=Math.max(0,Math.min(dt,5));let budget=path.length?(bridge.stats().speed||5)*dt:0;
  if(town&&!root.RemnantActors.reduced())town.clock+=dt;
  const previousGait=walking;
  while(path.length&&budget>0){const p=path[0],d=Math.hypot(p.x-player.x,p.y-player.y),travelled=Math.min(d,budget);player.fxRear=p.y-player.y<-.02;player.fxFacing=p.x-player.x<-.001?-1:p.x-player.x>.001?1:player.fxFacing||1;if(d<=budget){player={...player,...p};path.shift();budget-=d;}else{player.x+=(p.x-player.x)/d*budget;player.y+=(p.y-player.y)/d*budget;budget=0;}walking+=travelled/2.2;if(travelled>0)walkingSinceSave=true;}
  if(walking>previousGait)root.RemnantSFX.footsteps(zone.id,previousGait,walking);
  if(!path.length&&destination)arrive();
  const v=viewport(),edge=40,pan=13*dt;let panning=!!panGesture?.dragging;if(pointer&&!panGesture){if(pointer.x<edge){camera.x-=pan*(1-pointer.x/edge);panning=true;}if(pointer.x>width-edge){camera.x+=pan*(1-(width-pointer.x)/edge);panning=true;}if(pointer.y<edge){camera.y-=pan*(1-pointer.y/edge);panning=true;}if(pointer.y>height-edge){camera.y+=pan*(1-(height-pointer.y)/edge);panning=true;}}
  if(path.length&&!manualCamera&&!panning&&(player.x<camera.x+2||player.x>camera.x+v.w-2||player.y<camera.y+2||player.y>camera.y+v.h-2))center();clampCamera();if(walkingSinceSave){saveClock+=dt;if(saveClock>=1||!path.length)persist();}
 }
 root.RemnantClock.onBackground(now=>{
  if(!visible||!running||now-lastNow<150)return;
  const dt=(now-lastNow)/1000;lastNow=now;
  if(path.length||destination||zone?.flow)update(dt);
 });
 function frame(now){if(!visible){running=false;return;}if(storyLocked||root.RemnantMemories?.active){lastNow=now;requestAnimationFrame(frame);return;}const dt=Math.min(.08,Math.max(0,(now-lastNow)/1000));lastNow=now;update(dt);render(now,false);requestAnimationFrame(frame);}
 function miniPoint(e,d){
  const {color,title,action}=pointInfo(e);
  return `<button type="button" class="mini-marker mini-questpoint" style="left:${e.x/d.width*100}%;top:${e.y/d.height*100}%;--pin-color:${color}" data-mini-point="${esc(e.id)}" data-tooltip-heading="${esc(title)}" data-tooltip="${esc(action)}" aria-label="${esc(title+' · '+action)}">${QUEST_PIN}</button>`;
 }
 const book=root.RemnantBestiary.create(mini,bridge,()=>({state,zone}),renderMini);
 function miniMarkup(){const d=W.dimensions(zone);const npc=zone.npcs.map(e=>{const mark=Q.marker(bridge.profile(),e.id);return `<button class="mini-marker mini-npc ${mark?'mini-quest':''}" style="left:${e.x/d.width*100}%;top:${e.y/d.height*100}%;${mark?`--quest-color:${mark.color}`:''}" data-mini-npc="${e.id}" ${mark?`data-quest-status="${mark.status}"`:''} data-tooltip="${mark?mark.label+' · ':''}Nhấn để đến gặp NPC." data-tooltip-heading="${esc(e.name)}" aria-label="${esc(e.name)}${mark?' · '+mark.label:''}">${mark?mark.symbol:e.number||''}</button>`;}).join('');const portals=(zone.portals||[]).map(e=>{const access=W.zoneAccess(bridge.profile(),e.destination);return `<button class="mini-marker mini-portal ${access.allowed?'':'portal-locked'}" style="left:${e.x/d.width*100}%;top:${e.y/d.height*100}%;--portal-color:${access.allowed?e.color:'#a6b2ac'}" data-mini-portal="${e.id}" aria-disabled="${!access.allowed}" data-tooltip-heading="${esc(e.name)}" data-tooltip="${esc(access.allowed?'Nhấn để đi tới cổng và dịch chuyển.':access.reason)}" aria-label="${esc(e.name)}">◎</button>`;}).join('');syncQuestBoss();const points=Q.worldPoints(bridge.profile(),zone.id).map(e=>miniPoint(e,d)).join('');const enemies=zone.encounters.filter(e=>W.encounterAvailable(state,zone.id,e)).map(e=>{
  const group=displayedEncounter(e),label=W.encounterLabel(group);
  return `<span class="mini-enemy ${book.marked(e)?'bk-pin ':''}${label.boss?'mini-miniboss':''}" style="left:${e.x/d.width*100}%;top:${e.y/d.height*100}%" data-tooltip="${label.boss?'Boss · ':''}${group.members.length} đối thủ" data-tooltip-heading="${esc(label.text)}" tabindex="0"></span>`;
 }).join('');const preview=root.RemnantWorldArt?.minimap(zone),shapes=preview?`<image href="${preview}" width="${d.width}" height="${d.height}" preserveAspectRatio="none"/>`:zone.obstacles.map(o=>o.r?`<circle cx="${o.x}" cy="${o.y}" r="${o.r*1.4}" fill="#416547"/>`:`<rect x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" fill="${o.type==='ruin'?'#8b8875':'#afa58b'}"/>`).join('');const v=viewport();return `<svg viewBox="0 0 ${d.width} ${d.height}" preserveAspectRatio="none" aria-hidden="true"><rect width="${d.width}" height="${d.height}" fill="${zone.id==='solgaard'?'#4c5a49':zone.id==='taxorr'?'#314c42':zone.id==='bolspock'?'#343a39':'#263f32'}"/><path d="${zone.id==='solgaard'?'M36 0V40M0 20H72':`M0 ${d.height-3}L${d.width} 8`}" fill="none" stroke="#ad9d6e" stroke-width="1.5" opacity=".6"/>${shapes}<rect x="${camera.x}" y="${camera.y}" width="${v.w}" height="${v.h}" fill="none" stroke="#f4e5ad" stroke-width=".25"/></svg>${npc}${portals}${points}${enemies}${(bridge.party?.positions(zone,performance.now())||[]).map(f=>`<span class="mini-friend" title="${esc(f.handle)}" style="left:${f.x/d.width*100}%;top:${f.y/d.height*100}%">${f.battle?'⚔':'●'}</span>`).join('')}<span class="mini-player" style="left:${player.x/d.width*100}%;top:${player.y/d.height*100}%" aria-label="Vị trí của bạn">◆</span>`;}
 function renderDirectory(){
  const list=$('#city-directory');
  if(list.dataset.zone===zone.id)return;
  list.dataset.zone=zone.id;
  list.hidden=!zone.directory;
  $('#bk-region').classList.toggle('city-map',!list.hidden);
  list.replaceChildren();
  if(list.hidden)return;
  list.innerHTML=zone.directory.map(([group,keys])=>`<section><h3>${esc(group)}</h3>${keys.map(id=>{
   const e=zone.npcs.find(n=>n.id===id);
   const label=e.name+(e.id==='angus'||e.id==='jamison'?' · '+e.service:'');
   return `<button type="button" data-visit="${esc(e.id)}"><b>${e.number}</b>${esc(label)}</button>`;
  }).join('')}</section>`).join('');
  for(const button of list.querySelectorAll('[data-visit]')){
   button.onclick=()=>{mini.hidden=true;interact(button.dataset.visit);};
  }
 }
 function renderMini(){renderDirectory();miniBossReady=!W.MINIBOSSES[zone.id]||W.encounterAvailable(state,zone.id,W.MINIBOSSES[zone.id]);$('#mini-map-title').textContent=zone.name;const d=W.dimensions(zone);$('#mini-map-surface').classList.toggle('tomb-minimap',!!zone.tomb);$('#mini-map-surface').style.aspectRatio=d.width+' / '+d.height;$('#mini-map-surface').innerHTML=miniMarkup();$('#mini-map-surface').querySelectorAll('[data-mini-npc]').forEach(b=>b.addEventListener('click',()=>{mini.hidden=true;interact(b.dataset.miniNpc);}));$('#mini-map-surface').querySelectorAll('[data-mini-portal]').forEach(b=>b.addEventListener('click',()=>{mini.hidden=true;interact(b.dataset.miniPortal);}));$('#mini-map-surface').querySelectorAll('[data-mini-point]').forEach(b=>b.addEventListener('click',()=>{mini.hidden=true;interact(b.dataset.miniPoint);}));}
 function toggleMini(){if(storyLocked||!visible||!ensure()||!modal.hidden)return;mini.hidden=!mini.hidden;if(!mini.hidden){drawer.hidden=true;cancelPan();pointer=null;root.RemnantUI.announcePopup('world-minimap');book.reset();renderMini();$('#close-minimap').focus();}}
 function bag(){if(!ensure())return;return state.materials;}
 function reset(){cancelPan();manualCamera=false;state=null;path=[];destination=null;resetScene();if(visible){ensure();render();}}
 function refreshFlow(save=true){
  state.defeated=state.flow.won.map(i=>zone.encounters[i].id);
  zone=W.visitZone(state);zone.clockOffset=state.clockOffset||0;
  resetScene();if(save)persist();render();
 }
 let checkingDevice=false;
 async function triggerDevice(key){
  const flow=zone.dungeon?.flow;if(!flow)return;
  if(bridge.party?.running){if(bridge.party.room.leader)bridge.party.act('device',{key});return;}
  if(checkingDevice)return;
  const visit=state;
  if(bridge.clockServer?.active){
   checkingDevice=true;
   try{await bridge.clockServer.syncTime();}
   catch{bridge.notify('Chưa xác nhận được giờ máy chủ. Hãy thử lại.');return;}
   finally{checkingDevice=false;}
   if(!visible||state!==visit||bridge.party?.running)return;
  }
  const now=root.RemnantClock.now();flow.tick(state.flow,now);
  const cutoff=state.flow.deadline;
  const error=flow.use(state.flow,key,now);if(error)bridge.notify(error);
  refreshFlow();
  if(!error&&bridge.clockServer?.active){
   const saved=await bridge.clockServer.flush();
   if(!saved&&state===visit&&cutoff&&state.flow.done){
    state.flow.done=false;state.flow.deadline=cutoff;
    flow.tick(state.flow,root.RemnantClock.now());refreshFlow();
    bridge.notify('Chưa xác nhận được bảng điều khiển. Kiểm tra lại thời gian và kết nối.');
   }
  }
 }
 function complete(id,{save=true,admittedAt}={}){if(!ensure())return false;const encounter=zone.encounters.find(e=>e.id===id);if(zone.dungeon?.flow&&encounter){
   const i=encounter.tombStage,s=state.flow,flow=zone.dungeon.flow;
   const expired=flow.tick(s,globalThis.RemnantClock.now());
   if((expired&&i>=2)||!flow.ready(s,i,globalThis.RemnantClock.now())){refreshFlow(save);return false;}
   const first=!s.paid.includes(i);if(first)s.paid.push(i);
   s.won.push(i);refreshFlow(save);return first;
  }
  // Admission is checked at entry. A night battle may finish after sunrise.
  if(!encounter||!W.encounterAvailable(state,zone.id,encounter,encounter.availableAt?admittedAt:undefined))return false;if(encounter?.miniboss){if(!W.defeatMiniboss(state,zone.id))return false;}else{if(state.defeated.includes(id))return false;state.defeated.push(id);}if(zone.dungeon){zone=W.visitZone(state);resetScene();}if(save)persist();return true;}
 // Canvas painting is viewport-cropped; the map is never a giant DOM grid.
 function oval(x,y,rx,ry,color){g.fillStyle=color;g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill();}
 function draw(now,v){g.clearRect(0,0,width,height);g.save();g.scale(scale,scale);g.translate(-camera.x,-camera.y);
  if(zone.backdropKey&&!backdrop)backdrop=art?.image(zone.backdropKey);
  if(zone.id==='west-relay'&&!backdrop)backdrop=art?.westBackdrop();
  if(zone.flow&&!backdrop)backdrop=root.RemnantSewer.backdrop();
  if(zone.factory&&!backdrop){backdrop=art?.factoryBackdrop(zone);if(backdrop)scenery=scenery.filter(item=>!item.prop||!art.isFactoryGround(item.prop));}
  if(zone.id==='veyrath'&&!backdrop){backdrop=art?.veyrathBackdrop(zone);if(backdrop)scenery=scenery.filter(item=>!item.prop||!art.isVeyrathGroundCover(item.prop));}
  if(zone.id==='arragona'&&!backdrop)backdrop=art?.arragonaBackdrop(zone);
  if(zone.id===W.VALE_ID&&!backdrop){
   backdrop=art?.valeBackdrop(zone);
   if(backdrop)scenery=scenery.filter(item=>item.obstacle&&item.obstacle.type!=='mountainWall'&&item.obstacle.type!=='valePool');
  }
  if(zone.tomb&&!backdrop)backdrop=art?.tombBackdrop(zone);
  if(zone.cave&&!backdrop){
   backdrop=art?.caveBackdrop(zone);
   if(backdrop)scenery=[]; // The cached cave bitmap already includes the rocks, pools and crystals.
  }
  if(!backdrop&&!zone.flow&&!zone.backdropKey)backdrop=art?.outdoorBackdrop(zone);
  if(backdrop){if(!zone.flow&&!zone.backdropKey)backdrop=art.landscapeBackdrop(zone,backdrop);const {width,height}=W.dimensions(zone),sx=backdrop.width/width,sy=backdrop.height/height;g.drawImage(backdrop,camera.x*sx,camera.y*sy,v.w*sx,v.h*sy,camera.x,camera.y,v.w,v.h);}
  else drawGround(v);
  drawScene(now,v);g.restore();
  if(weather||zone.factory||zone.cave||zone.tomb)return; // The baked background has its own lighting.
  if(!vignette){
   vignette=g.createRadialGradient(width/2,height/2,Math.min(width,height)*.25,width/2,height/2,Math.max(width,height)*.7);
   vignette.addColorStop(0,'#081b1400');vignette.addColorStop(1,zone.id==='mawles'?'#29482a33':'#081b1480');
  }
  g.fillStyle=vignette;g.fillRect(0,0,width,height);
 }
 function drawGround(v){
  if(zone.factory){art?.factoryFloor(g,zone);return;}
  if(zone.tomb){art?.tombGround(g,zone);return;}
  if(zone.cave){art?.caveGround(g,{x:camera.x,y:camera.y,w:v.w,h:v.h},zone.obstacles.filter(o=>o.type==='cavePool'),1,zone.deepCave);return;}
  const swamp=zone.id==='taxorr',war=['bolspock','frontier'].includes(zone.id),d=W.dimensions(zone);const grass=swamp?g.createLinearGradient(0,0,d.width,d.height):null;if(grass){grass.addColorStop(0,'#78a452');grass.addColorStop(.48,'#476d43');grass.addColorStop(1,'#183d34');}g.fillStyle=grass||(zone.id==='solgaard'?'#53604c':war?'#303a37':'#344f39');g.fillRect(camera.x,camera.y,v.w,v.h);
  if(!root.RemnantWorldArt?.terrain(g,zone.id,{x:camera.x,y:camera.y,w:v.w,h:v.h}))for(let y=Math.floor(camera.y);y<=camera.y+v.h;y++)for(let x=Math.floor(camera.x);x<=camera.x+v.w;x++){const n=(x*173+y*317)%19;g.fillStyle=zone.id==='solgaard'?['#87917818','#263c3020','#b9b08c18'][n%3]:war?['#b1aaa316','#0f1a2033','#654f431c'][n%3]:['#778d4d22','#172f2424','#9fa26a13'][n%3];if(swamp||war){g.beginPath();g.ellipse(x+.35,y+.3,.2+(n%4)*.06,.1,0,0,Math.PI*2);g.fill();}else g.fillRect(x+.05,y+.08,.82,.72);if(swamp&&n===7){g.fillStyle='#9d62be77';g.beginPath();g.moveTo(x+.12,y+.4);g.bezierCurveTo(x+.04,y+.15,x+.45,y+.25,x+.5,y+.38);g.bezierCurveTo(x+.85,y+.32,x+.7,y+.65,x+.4,y+.55);g.bezierCurveTo(x+.18,y+.7,x+.02,y+.52,x+.12,y+.4);g.fill();}if(swamp&&n===11)oval(x+.4,y+.5,.42,.25,'#244c4966');if(n<5){g.strokeStyle='#99a85c40';g.lineWidth=.025;g.beginPath();g.moveTo(x+.2,y+.6);g.lineTo(x+.15,y+.42);g.stroke();}}
  root.RemnantWorldArt?.frontierGround(g,zone);
  if(zone.id==='solgaard'){g.strokeStyle='#aba27f66';g.lineWidth=3;g.beginPath();g.moveTo(36,0);g.lineTo(36,40);g.moveTo(0,20);g.lineTo(72,20);g.stroke();}
 }
 function drawScene(now,v){
  const still=root.RemnantActors.reduced();
  if(!still&&backdrop)zone.ambientMotion?.(g,camera,v,now,weather?.lean);
  if(zone.whirlpool&&!W.MINIBOSSES[zone.id].availableAt(root.RemnantClock.now()))zone.whirlpool(g,camera,v,now,still);
  if(path.length){g.strokeStyle='#e3d4a0aa';g.lineWidth=.045;g.setLineDash([.15,.16]);g.beginPath();g.moveTo(player.x,player.y);for(const p of path)g.lineTo(p.x,p.y);g.stroke();g.setLineDash([]);const p=path.at(-1);g.strokeStyle='#f9e5a9';g.beginPath();g.arc(p.x,p.y,.22,0,Math.PI*2);g.stroke();}
  const left=camera.x-3,right=camera.x+v.w+3,top=camera.y-3,bottom=camera.y+v.h+9;
  const inView=point=>point.x>=left&&point.x<=right&&point.y>=top&&point.y<=bottom;
  for(const f of zone.fires||[])if(inView(f))root.RemnantArenas.drawWarFire(g,f.x,f.y,f.r,now);
  for(const portal of zone.portals||[])if(inView(portal))drawPortal(portal,now);
  if(zone.id==='mawles'&&backdrop&&!still&&camera.x<36&&camera.y<18)art?.valleyFalls(g,now,weather?.lean);
  if(zone.tower){
   const active=zone.stage>zone.floor;
   g.save();g.textAlign='center';g.font='bold .38px "Be Vietnam Pro",sans-serif';g.shadowColor='#021220';g.shadowBlur=6;
   if(active){g.fillStyle='#ffe2a1';g.fillText('✦  THỬ THÁCH HOÀN TẤT  ✦',12,8.93);}
   else for(const e of sceneEntities)if(e.members?.[0]?.type==='towerMirror'){
    g.save();g.translate(e.x,e.y);g.scale(1,.55);
    root.RemnantMirrorFX.aura(g,{x:0,y:0,hp:1},now);g.restore();
   }
   g.font='bold .29px "Be Vietnam Pro",sans-serif';g.fillStyle='#e3faff';g.fillText(active?(state.collected.includes('tower-chest-'+zone.floor)?zone.floor===3?'Qua cổng để về Nam Thành Giao.':'Qua cổng để lên tầng tiếp theo.':'Mở rương riêng của bạn trước khi qua cổng.'):zone.subtitle,12,9.42);
   g.restore();
  }
  if(zone.flow)root.RemnantSewer.overlay(g,zone,now);
  if(zone.factory)art?.factoryMotion(g,zone,now,{x:camera.x,y:camera.y,w:v.w,h:v.h});
  if(zone.id==='veyrath')art?.veyrathMotion(g,zone,now,{x:camera.x,y:camera.y,w:v.w,h:v.h});
  const actors=sceneEntities.filter(e=>inView(e)&&e.kind!=='portal').map(entity=>({y:entity.y,entity}));
  for(const entity of zone.sentries||[])if(inView(entity))actors.push({y:entity.y,entity});
  if(inView(player))actors.push({y:player.y,player:true});
  for(const friend of bridge.party?.positions(zone,now)||[])if(inView(friend))actors.push({friend,y:friend.y});
  root.RemnantTutorial.paint(g,zone,player,path,destination,now);
  const standing=actors.filter(a=>a.friend||a.player||a.entity.kind==='npc'||a.entity.kind==='encounter').map(a=>a.friend||a.entity||player);
  // Residents participate in depth ordering, never in quest targeting or prop fading.
  if(town&&!storyLocked)root.RemnantTownLife.collect(town,actors,camera,v,player,still,weather.hour);
  actors.sort((a,b)=>a.y-b.y);
  let actorIndex=0;
  function drawActor(item){
   const npc=item.entity;
   if(npc?.kind==='npc'&&(npc.x<camera.x-1.5||npc.x>camera.x+v.w+1.5||npc.y<camera.y-.5||npc.y>camera.y+v.h+2.25))return;
   if(zone.clipActor){g.save();zone.clipActor(g,item.resident?item:item.friend||item.entity||player);}
   if(item.resident)root.RemnantTownLife.draw(g,town,item,now,still);
   else if(item.friend)bridge.party.paint(g,item.friend,now);else if(item.entity)drawEntity(item.entity,now);else drawPerson(player,R.CLASSES[bridge.profile().classId].color,true,now);
   if(zone.clipActor)g.restore();
  }
  for(const item of scenery){
   const object=item.prop||item.obstacle;
   if(object.x+(object.w||0)<left||object.x>right||object.y+(object.h||0)<top||object.y>bottom)continue;
   while(actorIndex<actors.length&&actors[actorIndex].y<item.y)drawActor(actors[actorIndex++]);
   const opacity=art?.sceneryOpacity(object,standing)??1;
   item.opacity=opacity;
   if(opacity<1){g.save();g.globalAlpha*=opacity;}
   if(item.prop){if(zone.id==='arragona')art?.arragonaProp(g,item.prop,1,player,now);else art?.frontierProp(g,item.prop);}else drawObstacle(object,now);
   if(opacity<1)g.restore();
  }
  while(actorIndex<actors.length)drawActor(actors[actorIndex++]);
  if(zone.id==='solgaard'){g.font='.25px "Be Vietnam Pro",sans-serif';g.fillStyle='#e5d6a6';g.textAlign='center';for(const [name,x,y]of [['CỔNG BẮC',36,4],['CỔNG NAM',36,36.5],['CỔNG TÂY',5,19],['CỔNG ĐÔNG',67,19]])g.fillText(name,x,y);}
  if(!weather?.climate&&!zone.factory&&!zone.tomb&&zone.id!=='arragona')art?.atmosphere(g,zone.id,{x:camera.x,y:camera.y,w:v.w,h:v.h},now);
  if(weather)root.RemnantWeather.paint(g,weather,camera,v,now,still);
  // Emissive landmarks stay bright through the night tint, below overhead labels.
  if(!still&&backdrop)zone.lightMotion?.(g,camera,v,now,weather?.sun.night??0,weather?.lean);
  // Draw names after scenery so neither the name nor the title can be clipped by a prop.
  for(const item of actors){
   if(!item.player&&!item.friend)continue;
   const actor=item.friend||player;
   if(actor.x<camera.x||actor.x>camera.x+v.w||actor.y<camera.y||actor.y>camera.y+v.h+1.65)continue;
   const profile=item.player?bridge.profile():null;
   const top=root.RemnantAchievements.paint(g,item.player?profile.achievements?.title:actor.titleId,
    item.player?profile.name:actor.handle,actor.x,actor.y,scale,camera,v,item.player,item.friend?.battle,root.RemnantVFX?.reduced?.()?0:now);
   if(item.friend?.battle)bridge.party.paintBattle(g,actor.x,top,now);
  }
 }
 function drawPortal(e,now){const allowed=W.zoneAccess(bridge.profile(),e.destination).allowed,motion=!root.matchMedia?.('(prefers-reduced-motion: reduce)').matches,t=motion?now/1000:0,color=allowed?e.color:'#a5b2ac',texture=$('#portal-texture');g.save();g.translate(e.x,e.y);oval(0,.06,1.3,.64,'#092a2b88');g.shadowColor=color;g.shadowBlur=allowed?12:3;
  const aura=g.createRadialGradient(0,0,.08,0,0,1.65);aura.addColorStop(0,allowed?'#74eadc55':'#91a6a518');aura.addColorStop(1,'#74eadc00');g.save();g.scale(1,.5);g.fillStyle=aura;g.beginPath();g.arc(0,0,1.65,0,Math.PI*2);g.fill();g.rotate(t*.55);g.globalAlpha=allowed?.9:.28;if(!allowed)g.filter='grayscale(1)';if(texture?.complete&&texture.naturalWidth>0)g.drawImage(texture,-1.6,-1.6,3.2,3.2);else{g.strokeStyle=color;g.lineWidth=.075;for(let arm=0;arm<3;arm++){g.beginPath();for(let j=0;j<=40;j++){const a=arm*Math.PI*2/3+j*.11,r=.12+j*.026;j?g.lineTo(Math.cos(a)*r,Math.sin(a)*r):g.moveTo(Math.cos(a)*r,Math.sin(a)*r);}g.stroke();}}g.restore();
  g.strokeStyle=color;g.lineWidth=.035;for(let i=0;i<5;i++){const age=(t*.24+i/5)%1,a=t*(i%2?-.9:1.2)+i*2.4,r=.62+age*.9;g.globalAlpha=(allowed?.5:.2)*(1-age);g.beginPath();g.ellipse(0,-.07-(1-age)*.12,r,r*.42,0,a,a+.75);g.stroke();const x=Math.cos(a+.75)*r,y=Math.sin(a+.75)*r*.42-.1;oval(x,y,.025,.018,color);}g.globalAlpha=allowed?.7:.28;g.lineWidth=.02;g.beginPath();g.ellipse(0,.03,1.22, .59,0,t*.18,t*.18+Math.PI*1.6);g.stroke();g.restore();}
 function drawObstacle(o,now=0){if(root.RemnantWorldArt?.obstacle(g,o,{zoneId:zone.id,viewer:player,landmarks:zone.portals||[],now}))return;if(o.type==='rock'){root.RemnantArenas.drawBoulder(g,o.x,o.y,1,o.r);return;}if(['deadTree','deadTrunk'].includes(o.type)){root.RemnantArenas.drawDeadTree(g,o.x,o.y,1,o.type==='deadTrunk');return;}if(o.r){oval(o.x+.2,o.y+.2,o.r+1,.45,'#10261b70');g.fillStyle='#594b34';g.fillRect(o.x-.12,o.y-1,.24,1.1);oval(o.x,o.y-1.1,o.r+1,o.r+.6,['#294c34','#3e603b','#4c6a42'][o.variant]);oval(o.x-.2,o.y-1.45,o.r+.45,.5,'#6f835241');return;}const {x,y,w,h}=o;g.fillStyle='#152b2360';g.fillRect(x+.25,y+.25,w+.2,h+.2);g.fillStyle=o.type==='ruin'?'#777966':'#8b8b73';g.fillRect(x,y,w,h);if(o.type==='ruin'){g.fillStyle='#505e49';g.fillRect(x+.3,y+.3,w-.6,h-.6);g.fillStyle='#a89978';for(let i=0;i<8;i++)g.fillRect(x+.35+(i*.63)%(w-.7),y+.5+(i*.47)%(h-.8),.24,.16);g.fillStyle='#b0a68a';g.fillRect(x,y-.2,w,.3);g.fillRect(x,y,.3,h*.7);g.strokeStyle='#655b47';g.lineWidth=.03;for(let yy=y+.25;yy<y+h*.7;yy+=.3){g.beginPath();g.moveTo(x,yy);g.lineTo(x+.3,yy);g.stroke();}for(let xx=x+.45;xx<x+w;xx+=.45){g.beginPath();g.moveTo(xx,y-.2);g.lineTo(xx,y+.1);g.stroke();}}else{g.fillStyle='#c0b394';g.fillRect(x,y-.15,w,.22);g.strokeStyle='#585e4a';g.lineWidth=.035;for(let yy=y+.4;yy<y+h;yy+=.4){g.beginPath();g.moveTo(x,yy);g.lineTo(x+w,yy);g.stroke();}if(o.type==='tower'){g.fillStyle='#454f40';g.fillRect(x+.5,y+.5,w-1,h-1);g.fillStyle='#d2bd8e';for(let i=0;i<4;i++)g.fillRect(x+i*.7,y-.3,.4,.45);}}}
 function drawPerson(p,color,isPlayer=false,now=performance.now()){if(root.RemnantActors){const actor=isPlayer?{...p,classId:bridge.profile().classId,gender:bridge.profile().gender,hp:1,walk:path.length?walking:0,fxStride:walking,fxRear:player.fxRear,fxFacing:player.fxFacing||1}:{...p,kind:'npc',hp:1};if(isPlayer)root.RemnantActors.indicator(g,actor,p.x,p.y,1.65,now,{selected:false});if(root.RemnantActors.draw(g,actor,p.x,p.y,1.65*root.RemnantActors.heightFor(actor),now))return;}oval(p.x,p.y+.12,.38,.17,'#10261a88');if(isPlayer){g.strokeStyle='#e5d28f';g.lineWidth=.055;g.beginPath();g.ellipse(p.x,p.y+.12,.45,.23,0,0,Math.PI*2);g.stroke();}g.fillStyle='#28392c';g.fillRect(p.x-.2,p.y-.25,.15,.35+(isPlayer&&path.length?Math.sin(walking)*.1:0));g.fillRect(p.x+.08,p.y-.25,.15,.35-(isPlayer&&path.length?Math.sin(walking)*.1:0));g.fillStyle=color;g.beginPath();g.moveTo(p.x-.27,p.y-.85);g.lineTo(p.x+.27,p.y-.85);g.lineTo(p.x+.36,p.y-.18);g.lineTo(p.x-.36,p.y-.18);g.fill();oval(p.x,p.y-1,.2,.23,'#d4bc91');g.fillStyle=color;g.fillRect(p.x-.22,p.y-1.2,.44,.12);}
 function encounterActor(encounter,hp){
  const foeType=encounter.members[0].type,foe=W.FOES[foeType];
  if(foeType==='towerMirror'){
   const {classId,gender}=bridge.profile();
   return {id:encounter.id,classId,gender,hp,team:'enemy',fxFacing:-1,mirror:true};
  }
  return {...encounter,foeType:foe?.model||foeType,species:foe?.species,archetype:foe?.kind,rank:encounter.miniboss?'miniboss':null,hp};
 }
 function drawFallenMiniboss(e,now){
  const actor=encounterActor(e,0),height=1.65*(root.RemnantActors?.heightFor(actor)||1);
  const collapse=clamp((globalThis.RemnantClock.now()-e.defeatedAt)/380,0,1);
  if(root.RemnantActors?.draw(g,actor,e.x,e.y,height,now,{collapse}))return;
  oval(e.x,e.y+.06,height*.48,height*.17,'#24272188');
 }
 function drawEntity(e,now){if(e.kind==='mechanism')return;if(e.kind==='portal'||e.landmark)return;if(e.kind==='fallen-miniboss'){drawFallenMiniboss(e,now);return;}if(e.kind==='chest'){drawTombChest(e,now);return;}if(e.kind==='questpoint'){root.RemnantWorldArt?.frontierProp(g,{...e,type:e.prop,size:1.5});return;}if(e.kind==='resource'&&root.RemnantWorldArt?.resource(g,e,1,now,litResource?.dataset.worldEntity===e.id))return;if(e.kind==='npc'){if(npcMarks.get(e.id)?.wounded){if(!root.RemnantActors?.draw(g,{...e,kind:'npc',wounded:true,hp:1},e.x,e.y,1.2,now))root.RemnantArenas.drawWoundedIvan(g,e.x,e.y);}else drawPerson(e,e.color,false,now);}else if(e.kind==='encounter'){const actor=encounterActor(e,1);if(root.RemnantActors?.draw(g,actor,e.x,e.y,1.65*(root.RemnantActors?.heightFor(actor)||1),now))return;oval(e.x,e.y+.15,.45,.2,'#2e17187a');if(root.RemnantArenas.drawCreature(g,W.FOES[e.members[0].type]?.species,e.x,e.y,e.miniboss?1.15:.8,now,!!e.miniboss)){}else if(W.FOES[e.members[0].type]?.species==='wolf'){g.fillStyle=e.miniboss?'#d6cbb1':'#aaa995';g.beginPath();g.ellipse(e.x,e.y-.35,.5,.23,-.1,0,Math.PI*2);g.fill();g.fillRect(e.x-.36,e.y-.25,.1,.4);g.fillRect(e.x+.23,e.y-.25,.1,.4);g.beginPath();g.moveTo(e.x+.3,e.y-.4);g.lineTo(e.x+.55,e.y-.77);g.lineTo(e.x+.7,e.y-.35);g.fill();}else drawPerson(e,'#a67760');g.strokeStyle=e.miniboss?'#edc967':'#e49981';g.lineWidth=e.miniboss?.06:.035;g.beginPath();g.arc(e.x,e.y+.12,e.miniboss?.7:.56,0,Math.PI*2);g.stroke();}else if(e.type==='wood'){g.strokeStyle='#4c3928';g.lineWidth=.15;g.beginPath();g.moveTo(e.x-.5,e.y+.2);g.lineTo(e.x+.45,e.y-.25);g.stroke();g.strokeStyle='#b59b67';g.lineWidth=.07;g.stroke();}else{oval(e.x+.15,e.y+.13,.55,.25,'#172b2277');g.fillStyle='#b7c0ba';g.beginPath();g.moveTo(e.x-.5,e.y+.2);g.lineTo(e.x-.3,e.y-.42);g.lineTo(e.x+.18,e.y-.6);g.lineTo(e.x+.55,e.y);g.lineTo(e.x+.35,e.y+.3);g.fill();g.fillStyle=e.type==='copper'?'#a37b59':'#d9ded2';g.beginPath();g.moveTo(e.x-.15,e.y-.3);g.lineTo(e.x+.18,e.y-.5);g.lineTo(e.x+.31,e.y-.1);g.lineTo(e.x+.05,e.y+.1);g.fill();}}
 canvas.addEventListener('click',event=>{if(event.button!==0)return;const rect=canvas.getBoundingClientRect();go({x:camera.x+(event.clientX-rect.left)/rect.width*width/scale,y:camera.y+(event.clientY-rect.top)/rect.height*height/scale});});
 function canPan(){return !storyLocked&&visible&&zone&&drawer.hidden&&modal.hidden&&mini.hidden&&$('#character-screen').hidden;}
 function endPan(){const gesture=panGesture;panGesture=null;pointer=null;frameEl.classList.remove('map-dragging');if(gesture)try{if(frameEl.hasPointerCapture?.(gesture.id))frameEl.releasePointerCapture(gesture.id);}catch{/* The pointer may already have been released. */}}
 function cancelPan(){endPan();suppressPanClick=false;}
 frameEl.addEventListener('pointerdown',event=>{if(event.button!==0||event.isPrimary===false||!canPan()||panGesture)return;if(event.target!==canvas&&event.target!==frameEl&&!event.target.closest('[data-world-entity]'))return;suppressPanClick=false;panGesture={id:event.pointerId,x:event.clientX,y:event.clientY,dragging:false};});
 frameEl.addEventListener('pointermove',event=>{
  if(!panGesture){
   if(event.pointerType==='mouse'){
    const r=frameEl.getBoundingClientRect();
    pointer={x:event.clientX-r.left,y:event.clientY-r.top};
   }
   return;
  }
  if(event.pointerId!==panGesture.id)return;
  const delta=root.RemnantUI.panStep(panGesture,event);
  if(!delta)return;
  if(!panGesture.dragging){
   panGesture.dragging=true;suppressPanClick=true;manualCamera=true;
   root.RemnantUI.hideTooltip();frameEl.classList.add('map-dragging');
   try{frameEl.setPointerCapture?.(event.pointerId);}catch{/* Synthetic or cancelled pointer. */}
  }
  event.preventDefault();pointer=null;
  // The exploration frame already draws the terrain and repositions the markers.
  camera.x-=delta.x/scale;
  camera.y-=delta.y/scale;
  clampCamera();
 });
 frameEl.addEventListener('pointerup',event=>{if(panGesture&&event.pointerId===panGesture.id)endPan();});
 for(const type of ['pointercancel','lostpointercapture'])frameEl.addEventListener(type,event=>{if(event.type==='lostpointercapture'&&event.target!==frameEl)return;if(panGesture&&event.pointerId===panGesture.id)endPan();});
 frameEl.addEventListener('pointerleave',()=>{pointer=null;if(panGesture&&!panGesture.dragging)endPan();});
 frameEl.addEventListener('click',event=>{if(!suppressPanClick)return;suppressPanClick=false;if(event.detail!==0){event.preventDefault();event.stopImmediatePropagation();}},true);
 frameEl.addEventListener('dragstart',event=>event.preventDefault());addEventListener('blur',cancelPan);

 $('#close-locations').addEventListener('click',()=>closeLocations());$('#location-back').addEventListener('click',()=>{regionMenu();$('#region-list button')?.focus();});drawer.addEventListener('click',event=>{if(event.target===drawer)closeLocations();});$('#world-locations')?.remove();$('#world-recenter').addEventListener('click',()=>{center();render();});$('#world-mini-button').addEventListener('click',toggleMini);$('#close-minimap').addEventListener('click',()=>mini.hidden=true);$('#close-world-modal').addEventListener('click',closeModal);$('#world-bag').addEventListener('click',()=>bridge.inventory());
 for(const surface of [modal,mini])surface.addEventListener('click',event=>{if(event.target===surface){surface.hidden=true;root.RemnantUI.hideTooltip();}});
 document.addEventListener('keydown',event=>{if(storyLocked||!visible||!$('#character-screen').hidden||['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName))return;if(event.key.toLowerCase()==='m'){event.preventDefault();event.stopImmediatePropagation();if(drawer.hidden)toggleMini();return;}if(event.key==='Escape'){if(!mini.hidden)mini.hidden=true;else if(!modal.hidden)closeModal();else closeLocations();event.preventDefault();event.stopImmediatePropagation();}if(event.key==='Tab'){const surface=!modal.hidden?modal:!mini.hidden?mini:!drawer.hidden?drawer:null;if(!surface)return;const buttons=[...surface.querySelectorAll('button:not([disabled]),input:not([disabled]),[tabindex="0"]')].filter(b=>b.getClientRects().length),first=buttons[0],last=buttons.at(-1);if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}}},true);
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(resize).observe(frameEl);addEventListener('resize',resize);addEventListener('pagehide',()=>{if(state)persist();});root.RemnantUI.registerPopup('location-drawer',(restore=false)=>closeLocations(restore));root.RemnantUI.registerPopup('world-modal',closeModal);root.RemnantUI.registerPopup('world-minimap',()=>mini.hidden=true);
 function teamMap(room,level){
  ensure();const fresh=state.zoneId!==room.dungeon||state.seeds[room.dungeon]!==room.seed;
  if(fresh){
   persist();cancelPan();state.zoneId=room.dungeon;state.seeds[room.dungeon]=room.seed;state.tombLevel=level;
   state.defeated=[];state.collected=[];player={...W.getZone(state).spawn};state.positions[room.dungeon]={...player};
   drawer.hidden=true;mini.hidden=true;closeModal();path=[];destination=null;
  }
  const tower=W.ZONES[room.dungeon]?.tower,moved=tower&&(fresh||state.towerFloor!==room.floor);
  if(moved){
   state.towerFloor=room.floor||0;player={...W.getZone(state).spawn};path=[];destination=null;
   state.positions[room.dungeon]={...player};closeModal();
  }
  if(room.flow){
   if(state.flow?.deadline&&!room.flow.deadline&&!room.flow.done)bridge.notify("Hết 10 phút. Hai đội bảo vệ đã trở lại.");
   state.clockOffset=room.now-globalThis.RemnantClock.now();
   if(fresh||JSON.stringify(state.flow)!==JSON.stringify(room.flow)){
    state.flow=room.flow;state.defeated=room.flow.won.map(i=>W.getZone(state).encounters[i].id);
    zone=W.visitZone(state);resetScene();resize();center();persist();render();
   }
   zone.clockOffset=state.clockOffset;
  }else if(fresh||moved||state.defeated.length!==room.stage){
   state.defeated=W.getZone(state).encounters.slice(0,room.stage).map(e=>e.id);
   zone=W.visitZone(state);resetScene();resize();center();persist();render();
  }
  // If the previous response or save was lost, replay this player's stored roll.
  for(const chest of zone.chests||[]){
   const receipt=room.opened?.[chest.id];
   if(receipt&&chest.stage<=room.stage&&!state.collected.includes(chest.id))grantChest(chest,receipt);
  }
  const front=room.members[0];
  if(!moved&&!room.leader&&front.zone===room.dungeon&&Number.isFinite(front.x)&&Number.isFinite(front.y)){
   const at={x:front.x,y:front.y};if(Math.hypot(player.x-at.x,player.y-at.y)>5){player=at;center();}
   else if(Math.hypot(player.x-at.x,player.y-at.y)>.15){path=[at];destination=null;}
  }
 }
 return {get guideEntities(){return sceneEntities;},get walkingTo(){return destination?.id;},teamMap,encounterMember,setStoryLocked(value){storyLocked=value;cancelPan();path=[];destination=null;pointer=null;drawer.hidden=true;mini.hidden=true;closeModal();},flush:persist,showLocations,showTestLocations,enterZone,testTeleport(id){if(bridge.profile()?.testServer!==true||bridge.travelReason?.())return false;return enterZone(id,{testTeleport:true});},recall(){return travelToCoach(root.RemnantEconomy.recallTarget(bridge.profile()).id);},setVisible,bag,reset,complete,interact,go,step(dt){update(dt);render();},get state(){ensure();return state;},get position(){return {x:player.x,y:player.y};},get camera(){return {...camera};},get zone(){ensure();return zone;},get currentZone(){ensure();return zone?.id;}};
}
root.RemnantExplorer={create,artwork};
})(globalThis);
