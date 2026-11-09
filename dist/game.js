(()=>{
'use strict';
const $=selector=>document.querySelector(selector);
const {CLASSES,STAT_SCHEMA,statsFor,coefficient,rawDamage,damageRange,mitigate,finalDamageRange,rollInt,hitChance,healingRange,targetAllowed,createTimedEffect,advanceSourceTurn,turnOrder,skillInfo,skillList,defaultLoadout,xpRequired,clampLevel,STATUS_LABELS,round2}=globalThis.RemnantRules;
const P=globalThis.RemnantProgression;
const {DAMAGE_TYPES,damageTypeOf,damageAppearance,statusSucceeds,createCooldown,cooldownRemaining}=globalThis.RemnantRules;
const canvas=$('#battle'),ctx=canvas.getContext('2d'),field=$('#field');
const W=1200,H=720,S=60,MW=20,MH=12,STEP=.25;
const obstacles=[{x:8.1,y:3.4,w:1.05,h:2.65,type:'wall'},{x:10.8,y:8,w:2.1,h:.9,type:'wall'},{x:4,y:3.2,r:.65,type:'tree'},{x:16.9,y:9.2,r:.78,type:'tree'},{x:12.8,y:2.3,r:.55,type:'pillar'}];
let hero=null,enemies=[],profile=null,skills=[],round=1,turn='hero',mode=null,selected=null,pending=null,hover=null,nav=null,busy=false,ended=false,started=false,confirmOpen=false,logEntries=[],effects=[],traps=[],speed=1,epoch=0,cooldowns={},pots=3,toastTimer,creationClass='Fighter',currentOrder=[],turnIndex=0,cycleRunning=false;
let battleLaunched=false,activeView='character',effectPinned=false;
const menus=globalThis.RemnantMenus.createMenus({profile:()=>profile,busy:()=>busy,canEdit:()=>canEquip(),notify,creator:showCreator,
  viewChanged(next){activeView=next;resetChoice();},enterBattle(){if(!battleLaunched){battleLaunched=true;runTurnCycle(epoch);}else renderUI();},
  changed(){saveProfile();refreshHeroStats();buildSkills();resetChoice();}
});
function refreshHeroStats(){if(!hero||!profile)return;const stats=P.characterStats(profile),hp=hero.hp,mana=hero.mana,move=hero.move;Object.assign(hero,stats,{maxhp:stats.hp,hp:battleLaunched?Math.min(hp,stats.hp):stats.hp,mana:battleLaunched?Math.min(mana,stats.energy):stats.energy,baseMove:stats.move,move:battleLaunched?Math.min(move,stats.move):stats.move});if(!battleLaunched)currentOrder=turnOrder(units());}
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const units=()=>hero?[hero,...enemies]:[],living=()=>enemies.filter(unit=>unit.hp>0);
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms/speed));
const escapeHTML=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
function notify(text){$('#toast').textContent=text;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2800);}
function log(text,important=false){logEntries.unshift({text,important,round});logEntries=logEntries.slice(0,40);$('#log').innerHTML=logEntries.map(entry=>`<div class="log-entry ${entry.important?'important':''}"><time>VÒNG ${String(entry.round).padStart(2,'0')}</time>${escapeHTML(entry.text)}</div>`).join('');}
function resourceIcon(type,available=true){if(!['action','bonus'].includes(type))return '';const label=type==='action'?'Action':'Bonus Action';return `<span class="resource-icon ${type==='action'?'action-circle':'bonus-diamond'} ${available?'':'is-spent'}" role="img" aria-label="${label}" data-tooltip="${label}" data-tooltip-heading="Tài nguyên hành động"></span>`;}
function validName(value){return /^[\p{L}\p{N}][\p{L}\p{N}\p{M} _'-]{1,23}$/u.test(value);}
function normalizeName(value){return String(value||'').normalize('NFC').trim().replace(/\s+/g,' ');}
function normalizeProfile(value){if(!value||!Object.hasOwn(CLASSES,value.classId))return null;const name=normalizeName(value.name);if(!validName(name))return null;return P.normalizeProgress({...value,name,xp:Math.max(0,Math.floor(Number(value.xp)||0))});}
function savedProfile(){try{return normalizeProfile(JSON.parse(localStorage.getItem('remnant-character-v4')));}catch{return null;}}
function saveProfile(){try{localStorage.setItem('remnant-character-v4',JSON.stringify(profile));}catch{/* Private/offline browsers can still play without persistent storage. */}}
function pretty(value){return Number(value.toFixed(2)).toString();}
function statMarkup(stats,cls,compact=false){
  const visible=compact?STAT_SCHEMA.filter(([key])=>['health','strength','innerPower','armor','magicResist','speed'].includes(key)):STAT_SCHEMA;
  return `<div class="class-stat-grid ${compact?'compact-stats':'full-stats'}">${visible.map(([key,label,help])=>`<div data-tooltip="${help}" data-tooltip-heading="${label}" tabindex="0" data-tooltip-static><small>${label}</small><b>${P.formatStat(key,stats[key])}</b><span>${cls.growth[key]?`+${cls.growth[key]} / cấp`:key==='critDamage'?'Tổng khi chí mạng':key==='accuracy'||key==='evasion'?'Điểm đối kháng':'Chỉ số cơ bản'}</span></div>`).join('')}</div><div class="stat-foot">Năng lượng ${stats.energy} · Nội năng ${stats.internalEnergy} / lượt · Nhanh nhẹn ${stats.agility} · Tầm đánh ${stats.range} m<br>Chính xác / Né tránh là điểm; sát thương chí mạng là tổng ${stats.critDamage}%.</div>`;
}
function renderClassCards(){
  globalThis.RemnantUI.syncSelect('character-level');
  $('#class-grid').innerHTML=Object.entries(CLASSES).map(([id,cls])=>`<button type="button" class="class-card ${creationClass===id?'selected':''}" data-class="${id}" aria-pressed="${creationClass===id}"><span class="class-emblem" style="--class-color:${cls.color}">${cls.icon}</span><strong>${id}</strong><small>${cls.role}</small></button>`).join('');
  $('#class-grid').querySelectorAll('[data-class]').forEach(button=>button.addEventListener('click',()=>{creationClass=button.dataset.class;renderClassCards();}));
  const cls=CLASSES[creationClass],level=clampLevel($('#character-level').value),stats=statsFor(creationClass,level);
  $('#class-preview').innerHTML=`<div class="eyebrow">${cls.role}</div><h2>${cls.icon} ${creationClass} <small>Lv.${level}</small></h2><p>${cls.summary}</p>${statMarkup(stats,cls,true)}<div class="class-passive"><b>Kỹ năng Bị động</b><p>${cls.passives.map(passive=>skillInfo(passive,stats)).join(' ')} ${cls.passive}</p></div><p class="class-weakness">${cls.weakness}</p><div class="branch-chips">${cls.branches.map(branch=>`<span>${branch}</span>`).join('')}</div><div class="starter-skills"><b>Kỹ năng mở ở cấp ${level}</b>${skillList(creationClass,level).filter(skill=>skill.level<=level).map(skill=>`<span>${skill.icon} ${skill.name}</span>`).join('')}</div>`;
}
function showCreator(){if(busy){notify('Hãy chờ hành động hiện tại kết thúc.');return;}$('#character-screen').hidden=false;$('#close-creator').hidden=!hero;$('#character-error').textContent='';if(profile){creationClass=profile.classId;$('#character-name').value=profile.name;$('#character-level').value=String([1,5,10,15,20].includes(profile.level)?profile.level:1);}const saved=savedProfile();$('#continue-character').hidden=!saved;$('#continue-character').textContent=saved?`Tiếp tục ${saved.name} · ${saved.classId} Lv.${saved.level}`:'Tiếp tục nhân vật đã lưu';renderClassCards();}
function enterGame(nextProfile){profile=normalizeProfile(nextProfile);if(!profile)return;saveProfile();$('#character-screen').hidden=true;battleLaunched=false;init();menus.reset();}
function buildSkills(){const cls=CLASSES[profile.classId];const basic={id:'attack',name:profile.classId==='Wizard'?'Tia phép':profile.classId==='Warlock'?'Xung hỗn mang':profile.classId==='Ranger'?'Bắn thường':'Đánh thường',icon:cls.icon,type:'action',kind:'enemy',cost:0,cd:0,range:cls.range,description:'Đòn cơ bản không tiêu hao năng lượng.',...cls.basic};const active=P.learnedSkills(profile);skills=[{id:'move',name:'Di chuyển',icon:'↗',type:'move',kind:'move'},basic,...[0,1,2].map(index=>active.find(skill=>skill.id===profile.loadout[index])||null),{id:'potion',name:'Bình hồi máu',icon:'✚',type:'bonus',kind:'self',range:0,cost:2,cd:0,healHP:.2,healFlat:12}].map((skill,index)=>skill?{...skill,key:String(index+1)}:null);}
function init(){
  if(!profile)return;epoch++;const stats=P.characterStats(profile),cls=CLASSES[profile.classId];
  hero={...stats,id:'hero',name:profile.name,classId:profile.classId,role:cls.role,x:4.5,y:7.5,maxhp:stats.hp,mana:stats.energy,baseMove:stats.move,action:true,bonus:true,shield:0,guard:0,ambush:false,rogueProcUsed:false,holyProcUsed:false,vampUsed:0,statuses:{},icon:cls.icon,team:'hero',turnCount:0,buffs:{}};
  const n=hero.level-1;
  enemies=[{id:'guard',name:'Gã giữ cổng',role:'Cận chiến',x:10.5,y:5,hp:Math.floor(38+8.5*n),damage:9+1.6*n,range:1.5,move:3.5,armor:10+.8*n,resist:6+.7*n,damageType:'physical',icon:'⚔'},{id:'archer',name:'Xạ thủ tro tàn',role:'Đánh xa',x:15,y:8,hp:Math.floor(32+7*n),damage:8+1.4*n,range:7,move:3,armor:6+.7*n,resist:7+.8*n,damageType:'physical',icon:'➶'},{id:'mage',name:'Pháp sư lưu đày',role:'Pháp thuật',x:15,y:3.8,hp:Math.floor(32+7.5*n),damage:10+1.7*n,range:7.5,move:3,armor:5+.6*n,resist:12+1.1*n,damageType:'magic',icon:'♧'}].map(unit=>({...unit,level:hero.level,maxhp:unit.hp,health:unit.hp,strength:unit.damageType==='physical'?unit.damage:1,innerPower:unit.damageType==='magic'?unit.damage:1,magicResist:unit.resist,accuracy:82+1.4*n,evasion:(unit.id==='archer'?12:8)+.5*n,energy:6,internalEnergy:2,agility:(unit.id==='archer'?12:unit.id==='mage'?10:9)+.3*n,speed:unit.move,critChance:5,critDamage:125,damageReduction:1,turnCount:0,statuses:{},buffs:{},team:'enemy'}));
  round=1;currentOrder=turnOrder(units());turnIndex=0;cycleRunning=false;turn=currentOrder[0].id;mode=null;selected=null;pending=null;hover=null;nav=null;busy=false;ended=false;started=false;confirmOpen=false;effects=[];$('#damage-numbers').replaceChildren();traps=[];logEntries=[];cooldowns={};pots=3;$('#result').hidden=true;buildSkills();
  log(`${hero.name} · ${hero.classId} cấp ${hero.level} tiến vào tàn tích.`,true);log(`Lượt của bạn: ${hero.baseMove} m di chuyển, 1 Action và 1 Bonus Action.`);renderUI();if(battleLaunched)runTurnCycle(epoch);
}
function skillBy(id){return skills.find(skill=>skill?.id===id);}
function canUse(skill){if(!hero||!skill||busy||ended||!battleLaunched||activeView!=='battle'||turn!=='hero'||!$('#character-screen').hidden)return false;if(hero.statuses.silence&&!['attack','move','potion'].includes(skill.id))return false;if(skill.id==='move')return hero.move>.04;if(skill.type==='action'&&!hero.action||skill.type==='bonus'&&!hero.bonus)return false;if(hero.mana<skill.cost||cooldownRemaining(cooldowns[skill.id],hero.turnCount)>0)return false;if(skill.hpCost&&hero.hp<=Math.max(1,Math.floor(hero.maxhp*skill.hpCost)))return false;if(skill.kind==='trap'&&traps.length>=2)return false;if(skill.id==='potion'&&(pots===0||hero.hp===hero.maxhp))return false;return true;}
function reason(skill){if(hero?.statuses.silence&&!['attack','move','potion'].includes(skill.id))return 'Đang Câm Lặng: chỉ được đánh thường, di chuyển hoặc dùng vật phẩm.';if(!hero||busy||turn!=='hero')return 'Hãy chờ tới lượt của bạn.';if(skill.id==='move')return 'Đã dùng hết quãng đường di chuyển.';if(cooldownRemaining(cooldowns[skill.id],hero.turnCount)>0)return `Kỹ năng hồi sau ${cooldownRemaining(cooldowns[skill.id],hero.turnCount)} lượt.`;if(skill.type==='action'&&!hero.action)return 'Bạn đã dùng Action trong lượt này.';if(skill.type==='bonus'&&!hero.bonus)return 'Bạn đã dùng Bonus Action trong lượt này.';if(hero.mana<skill.cost)return `Thiếu ${skill.cost-hero.mana} năng lượng.`;if(skill.hpCost&&hero.hp<=Math.max(1,Math.floor(hero.maxhp*skill.hpCost)))return 'Không đủ HP để chuyển hóa an toàn.';if(skill.kind==='trap'&&traps.length>=2)return 'Tối đa 2 bẫy cùng lúc.';if(skill.id==='potion')return pots?'HP đang đầy.':'Đã dùng hết bình máu.';return 'Không thể sử dụng lúc này.';}
function stageChoice(choice){const tolerance=10/Math.max(1,S*mapBounds().scale);const same=pending&&pending.kind===choice.kind&&((pending.target&&choice.target&&pending.target.id===choice.target.id)||dist(pending.point,choice.point)<=tolerance);if(same)confirmOpen=true;else{pending=choice;confirmOpen=false;}renderUI();}
function selfChoice(skill){const targets=skill.radius?living().filter(unit=>dist(hero,unit)<=skill.radius):[];return {kind:skill.id,target:hero,point:{x:hero.x,y:hero.y},valid:!skill.radius||targets.length>0,error:'Không có địch trong vùng ảnh hưởng.'};}
function targetPending(skill,target){let error='';const distance=dist(hero,target);if(!targetAllowed(skill,hero,target,distance))error=skill.kind==='buff'?'Chỉ dùng lên bản thân hoặc đồng đội trong tầm.':`Mục tiêu ngoài tầm ${skill.range} m.`;else if(target!==hero&&!skill.overWalls&&!lineOfSight(hero,target))error='Mục tiêu bị vật cản che khuất.';return {kind:skill.id,target,point:{x:target.x,y:target.y},valid:!error,error};}
function areaChoice(skill,point,target){let error='';if(dist(hero,point)>skill.range)error=`Tâm vùng ngoài tầm ${skill.range} m.`;else if(skill.kind==='trap'&&!free(point,hero))error='Hãy đặt bẫy trên đất trống.';else if(skill.kind==='trap'&&traps.some(trap=>dist(trap,point)<1))error='Vị trí quá gần một bẫy khác.';else if(!skill.overWalls&&!lineOfSight(hero,point))error='Không có đường nhìn tới tâm vùng.';return {kind:skill.id,point:{x:point.x,y:point.y},target,valid:!error,error};}
function setMode(id){const skill=skillBy(id);if(!skill||!canUse(skill)){if(skill)notify(reason(skill));return;}if(mode===id&&pending){confirmOpen=true;renderUI();return;}mode=id;pending=null;confirmOpen=false;nav=id==='move'?navigate(hero):null;if(skill.kind==='self'||skill.kind==='buff'){selected=hero;pending=selfChoice(skill);confirmOpen=true;}else if(selected&&selected.id!=='hero'&&selected.hp>0&&skill.kind!=='move'){pending=skill.kind==='area'||skill.kind==='trap'?areaChoice(skill,selected,selected):targetPending(skill,selected);}renderUI();}
function resetChoice(){mode=null;pending=null;confirmOpen=false;hover=null;nav=null;renderUI();}
function selectUnit(unit){
  if(ended)return;selected=unit;if(busy||turn!=='hero'){renderUI();return;}
  const skill=skillBy(mode);
  if(skill?.kind==='buff'){
    const choice=targetPending(skill,unit);
    if(unit===hero){pending=choice;confirmOpen=true;renderUI();}else stageChoice(choice);
    return;
  }
  if(unit===hero){if(skill?.kind==='self'){pending=selfChoice(skill);confirmOpen=true;}else{pending=null;confirmOpen=false;}renderUI();return;}
  if(skill&&['enemy','area','trap'].includes(skill.kind))stageChoice(skill.kind==='enemy'?targetPending(skill,unit):areaChoice(skill,unit,unit));
  else{confirmOpen=false;renderUI();}
}
function mapBounds(){const rect=canvas.getBoundingClientRect(),scale=Math.min(rect.width/W,rect.height/H);return {left:rect.left+(rect.width-W*scale)/2,top:rect.top+(rect.height-H*scale)/2,width:W*scale,height:H*scale,scale};}
function mapPoint(event){const rect=mapBounds();if(event.clientX<rect.left||event.clientX>rect.left+rect.width||event.clientY<rect.top||event.clientY>rect.top+rect.height)return null;return {x:(event.clientX-rect.left)/rect.width*MW,y:(event.clientY-rect.top)/rect.height*MH};}
function partsFor(skill,target,edge='mid'){const range=damageRange(skill,hero);const parts=edge==='mid'?rawDamage(skill,hero):{...range[edge]};if(skill.executeAD&&target.hp<=target.maxhp*skill.executeThreshold)parts.physical+=skill.executeAD*hero.ad;let rogueProc=false,iceCombo=false;if(hero.classId==='Fighter'&&living().filter(unit=>dist(hero,unit)<=2).length===1)parts.physical*=1.12+.008*P.masteryRank(profile,15);if(hero.classId==='Rogue'&&!skill.radius&&!hero.rogueProcUsed&&(hero.ambush||target.hp<=target.maxhp*.35||['exposed','stun','root','slow'].some(key=>target.statuses[key]))){parts.physical*=1.25+.02*P.masteryRank(profile,15);rogueProc=parts.physical>0;}if(hero.classId==='Ranger'&&skill.kind!=='trap'){const distance=dist(hero,target);parts.physical*=distance<2?.8:distance>=(5-.2*P.masteryRank(profile,15))?1.1:1;}if(hero.classId==='Ranger'&&skill.kind==='trap')parts.physical*=1+.05*P.masteryRank(profile,20);if(hero.classId==='Wizard'&&skill.element==='ice'&&target.statuses.burn){parts.magic+=hero.ap*(.25+.04*P.masteryRank(profile,15));iceCombo=true;}if(hero.ambush)parts.physical*=1+(hero.buffs.ambush?.damageBonus||0);return {parts,rogueProc,iceCombo};}
function previewDamage(skill,target){return finalDamageRange({min:partsFor(skill,target,'min').parts,max:partsFor(skill,target,'max').parts},target,skill.ignoreArmor||0);}
function context(){
  if(ended)return ['✧','Giao tranh kết thúc. Chọn Trận tiếp theo hoặc chơi lại.'];
  if(busy||turn!=='hero')return ['◷',`${units().find(unit=>unit.id===turn)?.name||'Địch'} đang hành động.`];
  if(!mode)return ['✧','Chọn Di chuyển hoặc kỹ năng ở thanh dưới. Bấm nhân vật chỉ để xem thông tin.'];
  const skill=skillBy(mode),status=skill?.status||skill?.trapStatus||skill?.aura,statusHint=status?` · ${status.chance}% ${STATUS_LABELS[status.type]} nếu trúng`:'';
  if(pending){
    if(!pending.valid)return ['!',pending.error];
    if(skill.id==='move')return ['↗',`Đi ${pending.route.length.toFixed(1)} m · Còn ${(hero.move-pending.route.length).toFixed(1)} m.`];
    if(skill.kind==='trap'){const range=finalDamageRange(damageRange(skill,hero),{});return [skill.icon,`Bẫy ${range.min}–${range.max} sát thương cơ bản${statusHint} · 3 lượt người tạo · ${skill.cost} năng lượng.`];}
    if(skill.radius){const targets=living().filter(unit=>dist(unit,pending.point)<=skill.radius);const ranges=targets.length?targets.map(unit=>previewDamage(skill,unit)):[finalDamageRange(damageRange(skill,hero),{})];const low=Math.min(...ranges.map(range=>range.min)),high=Math.max(...ranges.map(range=>range.max));return [skill.icon,`${targets.length} mục tiêu · ${low}–${high} sát thương / mục tiêu${statusHint} · R: ${skill.radius} m · ${skill.cost} năng lượng.`];}
    if(skill.kind==='self'||skill.kind==='buff'){
      const heal=healingRange(skill,hero),regen=skill.regen?healingRange(skill.regen,hero):null;
      const effect=skill.healing||skill.healHP?`Hồi ${heal.min}–${heal.max} Máu${regen?` · ${regen.min}–${regen.max} / lượt × ${skill.regen.turns}`:''}`:skill.shieldHP?`Tạo ${Math.floor((hero.maxhp*skill.shieldHP+hero.ap*(skill.shieldAP||0))*(skill.shieldMultiplier||1))} khiên · 1 lượt người tạo`:skill.extraMove?`Thêm ${skill.extraMove} m trong lượt`:skill.guard?`Giảm ${skill.guard*100}% sát thương · 1 lượt`:skill.manaGain?`Hồi ${skill.manaGain} năng lượng`:skill.ambush?'Đòn kế tiếp có sơ hở':skill.aura?`${skill.aura.chance}% ${STATUS_LABELS[skill.aura.type]} nếu trúng · R: ${skill.aura.radius} m · ${skill.aura.turns} lượt người tạo`:skill.name;
      return [skill.icon,`${effect} · ${skill.cost} năng lượng.`];
    }
    const damage=previewDamage(skill,pending.target);
    return [skill.icon,`${pending.target.name} · ${damage.min}–${damage.max} sát thương trước chí mạng · Trúng ${(hitChance(hero,pending.target)*100).toFixed(1)}%${statusHint} · ${skill.cost} năng lượng.`];
  }
  return [skill.icon,skill.kind==='move'?`Chọn điểm trống · Còn ${hero.move.toFixed(1)} m.`:skill.kind==='area'||skill.kind==='trap'?`Chọn vị trí trong ${skill.range} m.`:`Chọn mục tiêu trong ${skill.range} m.`];
}
function skillDescription(skill){if(skill.id==='move')return `${pretty(hero.baseMove)} m / lượt`;if(skill.id==='potion')return `2 NL · Còn ${pots}`;return `${skill.cost} NL · ${skill.kind==='buff'?`S/${skill.range} m`:skill.kind==='self'?'S':`${skill.range} m`}`;}
function renderUI(){if(!hero)return;globalThis.RemnantUI.hideTooltip();$('#round').textContent=String(round).padStart(2,'0');$('#phase').textContent=ended?'Kết thúc':busy||turn!=='hero'?'Đang hành động…':'Lượt của bạn';$('#hero-name').textContent=hero.name;$('#hero-class-label').textContent=`${hero.classId} · Lv.${hero.level}`;$('#hero-level-badge').textContent=hero.level;$('#portrait-icon').textContent=hero.icon;$('#hero-xp').textContent=profile.level>=20?'Cấp 20 · Đã đạt giới hạn':`Lv.${profile.level} · ${profile.xp} / ${xpRequired(profile.level)} XP`;
  $('#turns').innerHTML=currentOrder.map((unit,index)=>`<div class="turn-token ${unit.id===turn?'current':''} ${unit.hp<=0?'dead':''}" data-tooltip="${escapeHTML(unit.name)} · ${unit.role} · Nhanh nhẹn ${Math.floor(unit.agility)}" data-tooltip-heading="Thứ tự hành động" tabindex="0"><span class="token-icon">${unit.icon}</span><span><b>${unit.id==='hero'?escapeHTML(unit.name):unit.role}</b><small>${unit.id==='hero'?hero.classId:`${index+1} · ĐỊCH`} · NN ${Math.floor(unit.agility)}</small></span></div>`).join('');$('#hero-hp').textContent=`${hero.hp} / ${hero.maxhp}${hero.shield?` +${hero.shield}`:''}`;$('#hero-hp-fill').style.width=hero.hp/hero.maxhp*100+'%';$('#hero-mp').textContent=`${pretty(hero.mana)} / ${hero.maxMana}`;$('#mana-pips').innerHTML=Array.from({length:hero.maxMana},(_,index)=>`<i class="${index<Math.floor(hero.mana)?'filled':''}" style="${index===Math.floor(hero.mana)&&hero.mana%1?`background:linear-gradient(to right,#82b5c2 ${hero.mana%1*100}%,#354a4a 0)`:''}"></i>`).join('');$('#action-state').innerHTML=`${resourceIcon('action',hero.action)} Action ${hero.action?'1/1':'0/1'}`;$('#bonus-state').innerHTML=`${resourceIcon('bonus',hero.bonus)} Bonus ${hero.bonus?'1/1':'0/1'}`;$('#move-state').innerHTML=`<b>↗</b> ${hero.move.toFixed(1)} / ${hero.baseMove} m`;$('#action-state').className=hero.action?'':'spent';$('#bonus-state').className=hero.bonus?'':'spent';
  $('#skills').innerHTML=skills.map((skill,index)=>{
    if(!skill){const help='Học kỹ năng trong menu Kỹ năng để gắn vào ô';return `<span class="skill-slot" tabindex="0" role="group" aria-label="Ô kỹ năng chưa gắn" data-tooltip="${help}" data-tooltip-heading="Ô kỹ năng"><button class="skill empty-skill" disabled><span class="key">${index+1}</span><span class="skill-icon">⌑</span><strong>Ô kỹ năng</strong><small>Chưa gắn kỹ năng</small></button></span>`;}
    const cd=cooldownRemaining(cooldowns[skill.id],hero.turnCount),available=canUse(skill),description=skill.id==='move'?'Di chuyển theo đường đi thực tế.':skillInfo(skill,hero),note=available?'':reason(skill),tip=`data-tooltip="${escapeHTML(description)}" data-tooltip-heading="${escapeHTML(skill.name)}" data-tooltip-note="${escapeHTML(note)}"`;
    return `<span class="skill-slot" ${available?'':`tabindex="0" role="group" aria-label="${escapeHTML(skill.name)} · Chưa thể dùng" ${tip}`}><button class="skill ${mode===skill.id?'selected':''}" data-id="${skill.id}" data-cooldown="${cd}" ${available?'':'disabled'} ${tip}><span class="key">${skill.key}</span><span class="skill-resource">${resourceIcon(skill.type)}</span><span class="skill-icon">${skill.icon}</span><strong>${skill.name}</strong><small>${cd>0?`Hồi ${cd} lượt`:skillDescription(skill)}</small></button></span>`;
  }).join('');$('#skills').querySelectorAll('[data-id]').forEach(button=>button.addEventListener('click',()=>setMode(button.dataset.id)));$('#end-turn').disabled=busy||ended||!battleLaunched||activeView!=='battle'||turn!=='hero';const [icon,detail]=context();$('#context-symbol').textContent=icon;$('#context-text').textContent=pending&&!confirmOpen?`${detail} Bấm lại vị trí hoặc mục tiêu để mở ✓ / ✕.`:detail;$('#map-hint').textContent=busy||turn!=='hero'?'Địch đang thực hiện lượt…':pending&&!confirmOpen?'Đã chọn · Bấm lại để mở ✓ / ✕':mode?skillBy(mode).name:'Dùng các nút hành động ở thanh dưới';$('#map-hint').hidden=ended;const killed=enemies.filter(unit=>unit.hp<=0).length;$('#kill-count').textContent=`${killed} / 3`;$('#kill-fill').style.width=killed/3*100+'%';renderTarget();renderUnitButtons();renderActionPopover();
}
function statusText(unit){return [...Object.entries(unit.statuses||{}),...Object.entries(unit.buffs||{})].map(([type,status])=>`${STATUS_LABELS[type]||type} ${status.turns} (${status.sourceName||status.sourceId})`).join(' · ');}
function renderTarget(){hideEffectBubble();const unit=selected?.hp>0?selected:null;if(!unit){$('#target-panel').innerHTML='<div class="panel-heading"><span>⌖</span> THÔNG TIN MỤC TIÊU</div><p class="target-tip">Bấm nhân vật hoặc bảng tên để xem chỉ số. Chọn kỹ năng ở thanh dưới để ra lệnh.</p>';return;}const isHero=unit===hero;$('#target-panel').innerHTML=`<div class="panel-heading"><span>⌖</span> ${isHero?'NHÂN VẬT CỦA BẠN':'THÔNG TIN MỤC TIÊU'}</div><div class="target-top"><div class="target-icon">${unit.icon}</div><div><h3>${escapeHTML(unit.name)}</h3><small>${isHero?hero.classId:unit.role} · Lv.${unit.level}</small></div></div><div class="target-health"><div><span>Sinh lực</span><span>${unit.hp} / ${unit.maxhp}</span></div><div class="meter"><i style="width:${unit.hp/unit.maxhp*100}%"></i></div></div><div class="target-stats"><span>Giáp <b>${Math.floor(unit.armor*(1-Math.max(unit.statuses.shred?.power||0,unit.statuses.armorBreak?.power||0)))}</b></span><span>Kháng phép <b>${Math.floor(unit.resist*(1-(unit.statuses.resistBreak?.power||0)))}</b></span></div><div class="target-stats"><span>Chính xác <b>${Math.floor(unit.accuracy)}</b></span><span>Né tránh <b>${Math.floor(unit.evasion)}</b></span></div><div class="target-stats"><span>Nhanh nhẹn <b>${Math.floor(unit.agility)}</b></span><span>Tốc độ <b>${Math.floor(unit.speed)} m</b></span></div><div class="intent"><small>${isHero?'TRẠNG THÁI':'Ý ĐỊNH'}</small><span>${isHero?`${hero.move.toFixed(1)} m còn lại · ${hero.mana} năng lượng`:unit.statuses.freeze?'Đang Đóng Băng, sẽ bỏ lượt':unit.statuses.stun?'Đang choáng, sẽ bỏ lượt':unit.statuses.root?'Không thể di chuyển; vẫn tấn công nếu đủ tầm':dist(unit,hero)<=unit.range&&lineOfSight(unit,hero)?`Chuẩn bị tấn công · ${unit.damageType==='magic'?'Phép':'Vật lý'} · Tầm ${unit.range} m`:'Áp sát để tìm mục tiêu trong tầm'}</span></div>${renderEffectChips(unit)}`;}
function renderEffectChips(unit){
  const groups=[['statuses','Bất lợi','negative'],['buffs','Có lợi','positive']];
  const content=groups.filter(([group])=>Object.keys(unit[group]||{}).length).map(([group,label,kind])=>`<section class="target-effects"><small>${label}</small><div class="effect-tags">${Object.entries(unit[group]).map(([type,effect])=>`<button class="effect-tag effect-${kind}" data-effect="${type}" data-effect-group="${group}" data-effect-unit="${unit.id}" aria-describedby="effect-bubble">${escapeHTML(STATUS_LABELS[type]||type)} <span>${effect.turns}</span><span class="sr-only"> (${escapeHTML(effect.sourceName||effect.sourceId)})</span></button>`).join('')}</div></section>`).join('');
  return content||'<p class="target-tip">Không có hiệu ứng đang tác động.</p>';
}
function hideEffectBubble(){effectPinned=false;$('#effect-bubble').hidden=true;}
function showEffectBubble(button,pin=false){
  const unit=units().find(u=>u.id===button.dataset.effectUnit),effect=unit?.[button.dataset.effectGroup]?.[button.dataset.effect];if(!effect)return;
  globalThis.RemnantUI.announcePopup('effect-bubble');
  const info=P.effectDetails(button.dataset.effect,effect,unit),bubble=$('#effect-bubble'),positive=button.dataset.effectGroup==='buffs';effectPinned=pin;
  bubble.className=`effect-bubble ${positive?'effect-positive':'effect-negative'}`;bubble.innerHTML=`<strong>${escapeHTML(info.name)}</strong><p>${escapeHTML(info.description)}</p><div>Còn <b>${info.turns} lượt</b> · Nguồn: ${escapeHTML(info.source)}</div><small>Giảm 1 ở đầu lượt tiếp theo của ${escapeHTML(info.source)}.</small>`;bubble.hidden=false;
  const rect=button.getBoundingClientRect(),width=Math.min(310,innerWidth-24);bubble.style.width=width+'px';const height=bubble.offsetHeight||170;
  bubble.style.left=Math.max(12,Math.min(rect.left,innerWidth-width-12))+'px';bubble.style.top=Math.max(12,Math.min(rect.top-height-10,innerHeight-height-12))+'px';
}
function renderUnitButtons(){const holder=$('#unit-buttons'),rect=mapBounds(),bounds=field.getBoundingClientRect(),alive=units().filter(unit=>unit.hp>0);holder.querySelectorAll('[data-unit]').forEach(button=>{if(!alive.some(unit=>unit.id===button.dataset.unit))button.remove();});for(const unit of alive){let button=holder.querySelector(`[data-unit="${unit.id}"]`);if(!button){button=document.createElement('button');button.type='button';button.className='unit-button';button.dataset.unit=unit.id;const name=document.createElement('span');name.className='unit-name';button.append(name);holder.append(button);}button.querySelector('.unit-name').textContent=`${unit.name}${(Object.keys(unit.statuses).length+Object.keys(unit.buffs).length)?' •':''}`;Object.assign(button.style,{left:`${rect.left-bounds.left+unit.x/MW*rect.width}px`,top:`${rect.top-bounds.top+unit.y/MH*rect.height+10*rect.scale}px`,width:`${Math.max(52,64*rect.scale)}px`,height:`${Math.max(68,116*rect.scale)}px`,zIndex:String(Math.round(unit.y*10))});button.classList.toggle('is-selected',selected===unit);button.classList.toggle('is-hero',unit===hero);button.setAttribute('aria-pressed',String(selected===unit));button.setAttribute('aria-label',`${unit.name}, ${unit.hp} trên ${unit.maxhp} HP`);button.dataset.tooltip=`${unit.hp}/${unit.maxhp} Máu${statusText(unit)?` · ${statusText(unit)}`:''}`;button.dataset.tooltipHeading=unit.name;}}
function renderActionPopover(){const popover=$('#action-popover'),open=!!pending&&confirmOpen&&!busy&&!ended&&turn==='hero';popover.hidden=!open;$('#confirm').hidden=!open;$('#cancel').hidden=!open;if(!open)return;globalThis.RemnantUI.announcePopup('action-popover');const skill=skillBy(pending.kind),rect=mapBounds(),bounds=field.getBoundingClientRect();$('#confirm').disabled=!pending.valid;$('#popover-title').textContent=skill.name;$('#popover-resource').innerHTML=resourceIcon(skill.type);$('#popover-target').textContent=pending.target?.name||`${pending.point.x.toFixed(1)} m · ${pending.point.y.toFixed(1)} m`;$('#popover-detail').textContent=!pending.valid?pending.error:context()[1];popover.classList.toggle('invalid',!pending.valid);const width=popover.offsetWidth||224,height=popover.offsetHeight||132,anchorX=rect.left-bounds.left+pending.point.x/MW*rect.width,anchorY=rect.top-bounds.top+pending.point.y/MH*rect.height-(pending.target?Math.max(76,120*rect.scale):12),left=clamp(anchorX,width/2+8,bounds.width-width/2-8);let top=anchorY-height,below=false;if(top<8){top=rect.top-bounds.top+pending.point.y/MH*rect.height+20;below=true;}popover.style.left=`${left}px`;popover.style.top=`${clamp(top,8,Math.max(8,bounds.height-height-8))}px`;popover.style.setProperty('--arrow-x',`${clamp(anchorX-left+width/2,16,width-16)}px`);popover.dataset.placement=below?'below':'above';}
function healUnit(unit,amount){if(unit.statuses.disease||unit.hp<=0)return 0;const healed=Math.max(0,Math.min(unit.maxhp-unit.hp,Math.floor(amount)));unit.hp+=healed;if(healed)floating(unit,`+${healed}`,'#c1e69e');return healed;}
function healHero(amount){return healUnit(hero,amount);}
function tickTargetEffects(unit){
  for(const effect of Object.values(unit.statuses)){
    if(!effect.coreEffect||effect.tickOn!=='targetStart'||unit.hp<=0)continue;
    const raw=unit.maxhp*effect.healthRatio,parts={[effect.damageType]:raw};
    const total=finalDamageRange({min:parts,max:parts},unit).min;
    const actual=damage(unit,total,{type:effect.damageType});if(effect.sourceId==='hero')vamp(actual);
    log(`${unit.name} chịu ${total} sát thương ${P.CORE_EFFECTS[effect.coreEffect].name} ở đầu lượt.`);
  }
}
function equipmentHit(source,target,actual,parts){
  if(source===hero){
    if(actual>0)healHero(actual*(hero.omniVamp||0)/100);
    for(const item of P.equippedItems(profile)){
      const special=item.special,definition=special&&P.CORE_EFFECTS[special.effect];
      if(!definition||definition.trigger!=='hit'||Math.random()*100>=special.chance)continue;
      if(special.effect==='energyRestore'){
        const gain=(hero.maxMana-hero.mana)*definition.ratio;hero.mana=round2(Math.min(hero.maxMana,hero.mana+gain));if(gain>0)log(`${item.name}: hồi ${pretty(gain)} Năng lượng.`);
      }else if(target.hp>0){const effect=P.coreStatus(special.effect,source);target.statuses[effect.type]=effect;log(`${item.name} gây ${definition.name} lên ${target.name}.`);}
    }
  }
  if(target===hero&&actual>0&&source.hp>0){
    for(const item of P.equippedItems(profile)){
      if(item.special?.effect!=='reflect'||Math.random()*100>=item.special.chance)continue;
      const totalParts=Object.keys(DAMAGE_TYPES).reduce((sum,type)=>sum+(parts[type]||0),0);if(!totalParts)continue;
      const reflected=Object.fromEntries(Object.keys(DAMAGE_TYPES).map(type=>[type,actual*.15*(parts[type]||0)/totalParts]));
      const amount=finalDamageRange({min:reflected,max:reflected},source).min;damage(source,amount,{type:damageTypeOf({physical:parts.physical,magic:parts.magic,true:parts.true})});log(`${item.name} phản lại ${amount} sát thương lên ${source.name}.`);
    }
  }
}
function floatingDamage(unit,amount,type,critical){
  const rect=mapBounds(),bounds=field.getBoundingClientRect(),appearance=damageAppearance(type,critical),node=document.createElement('span'),holder=$('#damage-numbers');
  const lane=holder.querySelectorAll(`[data-damage-unit="${unit.id}"]`).length;
  node.className=`damage-number damage-${type}${critical?' damage-critical':''}`;node.dataset.damageType=type;node.dataset.critical=String(critical);node.dataset.damageUnit=unit.id;
  node.textContent=String(amount);node.setAttribute('aria-label',`${unit.name} nhận ${amount} sát thương ${DAMAGE_TYPES[type].label}${critical?' chí mạng':''}`);
  Object.assign(node.style,{left:`${rect.left-bounds.left+unit.x/MW*rect.width+(lane%2?16:0)}px`,top:`${rect.top-bounds.top+unit.y/MH*rect.height-45*rect.scale-lane*19}px`,color:appearance.color,fontWeight:String(appearance.weight),fontSize:`${Math.max(critical?21:17,(critical?29:24)*rect.scale)}px`,animationDuration:`${1100/speed}ms`});
  holder.append(node);setTimeout(()=>node.remove(),1100/speed);
}
function damage(unit,amount,{type='physical',critical=false}={}){if(unit.hp<=0||amount<=0)return 0;amount=Math.max(1,Math.floor(amount));const absorbed=Math.min(unit.shield||0,amount);unit.shield=(unit.shield||0)-absorbed;const dealt=Math.min(unit.hp,Math.max(0,amount-absorbed));unit.hp-=dealt;unit.hit=performance.now();if(absorbed)floating(unit,`◇ ${absorbed}`,'#a6e2da');if(dealt)floatingDamage(unit,dealt,type,critical);if(!unit.hp)log(`${unit.name} đã bị hạ.`,true);return dealt;}
function vamp(actual){if(hero.classId!=='Warlock'||actual<=0)return;const cap=Math.floor(hero.maxhp*(.08+.004*P.masteryRank(profile,20))),gain=Math.min(Math.floor(actual*(.1+.008*P.masteryRank(profile,15))),Math.max(0,cap-hero.vampUsed));hero.vampUsed+=gain;healHero(gain);}
function applyStatus(unit,status,source=hero){
  if(!status||unit.hp<=0)return false;
  if(status.type==='stun'&&unit.buffs.resolve){log(`${unit.name} đang kháng choáng.`);return false;}
  if(!statusSucceeds(status)){log(`${unit.name} không bị ${STATUS_LABELS[status.type]||status.type}.`);return false;}
  if(status.coreEffect){const effect=P.coreStatus(status.coreEffect,source,status);if(effect)unit.statuses[effect.type]=effect;return !!effect;}
  unit.statuses[status.type]=createTimedEffect(source,{...status,range:damageRange(status,source)});
  if(status.type==='stun')unit.buffs.resolve=createTimedEffect(unit,{turns:Math.max(2,status.turns+1)});
  if(source===hero&&hero.classId==='Paladin'&&P.masteryRank(profile,20)>0&&!hero.holyProcUsed&&['stun','root','slow'].includes(status.type)){
    hero.holyProcUsed=true;const parts={physical:0,magic:hero.ap*.05*P.masteryRank(profile,20)};const extra=finalDamageRange({min:parts,max:parts},unit).min;damage(unit,extra,{type:'magic'});log(`${hero.name} gây thêm ${extra} sát thương Phép từ Di sản đế chế.`);
  }
}
function hitWithSkill(skill,target){
  if(Math.random()>=hitChance(hero,target)){floating(target,'NÉ','#c9e8bc');log(`${target.name} né được ${skill.name}.`);if(skill.kind!=='trap'&&!skill.radius)hero.ambush=false;return {hit:false,damage:0,hpDamage:0};}
  const calculation=partsFor(skill,target,'min'),maximum=partsFor(skill,target,'max');
  const critical=!skill.radius&&skill.kind!=='trap'&&Math.random()*100<hero.critChance;
  const range=finalDamageRange({min:calculation.parts,max:maximum.parts},target,skill.ignoreArmor||0,critical?hero.critDamage/100:1);
  const total=rollInt(range.min,range.max),actual=damage(target,total,{type:damageTypeOf(skill),critical});
  if(calculation.rogueProc)hero.rogueProcUsed=true;if(calculation.iceCombo)delete target.statuses.burn;
  if(skill.kind!=='trap'&&!skill.radius)hero.ambush=false;vamp(actual);applyStatus(target,skill.status);equipmentHit(hero,target,actual,calculation.parts);
  return {hit:true,damage:total,hpDamage:actual,critical};
}
function tickSourceEffects(source){
  advanceSourceTurn(source,units(),{
    tick(unit,type,effect,group){
      if(group==='statuses'&&!effect.coreEffect&&['burn','bleed','curse'].includes(type)){
        const range=finalDamageRange(effect.range,unit),total=rollInt(range.min,range.max),actual=damage(unit,total,{type:damageTypeOf(effect)||Object.keys(DAMAGE_TYPES).find(type=>(effect.range.max[type]||0)>0)||'magic'});
        if(source===hero)vamp(actual);log(`${unit.name} chịu ${total} sát thương ${STATUS_LABELS[type].toLowerCase()} từ ${source.name}.`);
      }
      if(group==='buffs'&&type==='regen'){
        const healed=healUnit(unit,rollInt(effect.healing.min,effect.healing.max));
        if(healed)log(`${unit.name} hồi ${healed} Máu theo lượt của ${source.name}.`);
      }
    },
    expire(unit,type,effect,group){if(group!=='buffs')return;if(type==='shield')unit.shield=0;if(type==='guard')unit.guard=0;if(type==='ambush')unit.ambush=false;}
  });
}
function crossingFraction(from,to,trap){
  const dx=to.x-from.x,dy=to.y-from.y,fx=from.x-trap.x,fy=from.y-trap.y;
  const c=fx*fx+fy*fy-trap.radius*trap.radius;if(c<=0)return 0;
  const a=dx*dx+dy*dy;if(a<1e-10)return null;
  const b=2*(fx*dx+fy*dy),discriminant=b*b-4*a*c;if(discriminant<0)return null;
  const t=(-b-Math.sqrt(discriminant))/(2*a);return t>=0&&t<=1?t:null;
}
function triggerTraps(unit,from={x:unit.x,y:unit.y}){
  if(unit===hero||unit.hp<=0)return false;
  const to={x:unit.x,y:unit.y};
  const crossings=traps.map(trap=>({trap,t:crossingFraction(from,to,trap)})).filter(item=>item.t!==null).sort((a,b)=>a.t-b.t);
  for(const {trap,t} of crossings){
    traps=traps.filter(item=>item!==trap);const result=hitWithSkill(trap.skill,unit);if(result.hit)applyStatus(unit,trap.skill.trapStatus);
    log(`${unit.name} kích hoạt ${trap.skill.name}: ${result.hit?`${result.damage} sát thương`:'địch đã né được'}.`,true);
    if(unit.hp<=0||unit.statuses.root||unit.statuses.freeze){unit.x=from.x+(to.x-from.x)*t;unit.y=from.y+(to.y-from.y)*t;return true;}
  }
  return false;
}
async function animateMove(unit,path,token){for(let index=1;index<path.length;index++){if(unit.hp<=0||unit.statuses.root||unit.statuses.freeze)break;const from={x:unit.x,y:unit.y},to=path[index],distance=dist(from,to);if(distance<.005)continue;const duration=distance*165/speed,start=performance.now();let stopped=false;await new Promise(resolve=>{function tick(now){if(token!==epoch)return resolve();const previous={x:unit.x,y:unit.y};const progress=Math.min(1,(now-start)/duration);unit.x=from.x+(to.x-from.x)*progress;unit.y=from.y+(to.y-from.y)*progress;unit.walk=now/85;if(triggerTraps(unit,previous)){stopped=true;return resolve();}if(progress<1)requestAnimationFrame(tick);else resolve();}requestAnimationFrame(tick);});if(token!==epoch||stopped)break;}unit.walk=0;renderUnitButtons();}
async function projectile(from,to,type,token){const duration=type==='meteor'?650:420;effects.push({type,start:performance.now(),duration:duration/speed,a:{x:from.x,y:from.y},b:{x:to.x,y:to.y}});await delay(duration);return token===epoch;}
function floating(unit,text,color,options={}){effects.push({...options,type:'text',start:performance.now(),duration:1100/speed,a:{x:unit.x,y:unit.y-1},text,color});}
function gainXP(amount){profile.xp+=amount;const previous=profile.level;while(profile.level<20&&profile.xp>=xpRequired(profile.level)){profile.xp-=xpRequired(profile.level);profile.level++;}if(profile.level===20)profile.xp=0;profile=normalizeProfile(profile);saveProfile();return profile.level-previous;}
function finishCheck(){if(ended)return true;if(hero.hp>0&&living().length)return false;ended=true;busy=false;mode=null;pending=null;confirmOpen=false;const win=hero.hp>0;$('#result').hidden=false;$('#next-battle').hidden=!win;$('#result-title').textContent=win?'Tàn tích đã được giải phóng':`${hero.name} đã gục ngã`;if(win){const reward=100+30*(hero.level-1),levels=gainXP(reward);$('#result-text').textContent=`+${reward} XP.${levels?` Lên cấp ${profile.level}! Chỉ số và kỹ năng mới áp dụng ở trận tiếp theo.`:' Tiếp tục giao tranh để mở kỹ năng mới.'}`;}else $('#result-text').textContent='Thử đổi vị trí, kỹ năng trang bị hoặc tận dụng bình máu.';log(win?'Chiến thắng!':'Thất bại. Hãy thử lại.',true);renderUI();return true;}
async function execute(){
  if(!pending||!confirmOpen||!pending.valid||busy||ended||turn!=='hero')return;
  const choice=pending,skill=skillBy(mode);if(!canUse(skill))return notify(reason(skill));
  const token=epoch;busy=true;started=true;pending=null;confirmOpen=false;
  if(skill.id!=='move'){
    hero.mana=round2(hero.mana-skill.cost);if(skill.type==='action')hero.action=false;else hero.bonus=false;
    if(skill.cd)cooldowns[skill.id]=createCooldown(hero.turnCount,skill.cd);
    if(skill.hpCost){const cost=Math.max(1,Math.floor(hero.maxhp*skill.hpCost));hero.hp-=cost;floating(hero,`−${cost} Máu`,'#e3b2a5');}
  }
  renderUI();
  if(skill.id==='move'){
    hero.move=Math.max(0,hero.move-choice.route.length);await animateMove(hero,choice.route.path,token);if(token!==epoch)return;log(`${hero.name} di chuyển ${choice.route.length.toFixed(1)} m.`);
  }else if(skill.kind==='trap'){
    await projectile(hero,choice.point,'shield',token);if(token!==epoch)return;traps.push({...choice.point,radius:skill.radius,skill,sourceId:hero.id,expiresOnTurn:hero.turnCount+3});log(`${hero.name} đặt ${skill.name}.`,true);
  }else if((skill.kind==='self'||skill.kind==='buff')&&!skill.physical&&!skill.magic&&!skill.true){
    const recipient=choice.target||hero;
    await projectile(hero,recipient,skill.healing||skill.healHP?'heal':'shield',token);if(token!==epoch)return;
    if(skill.healing||skill.healHP||skill.healFlat){
      if(skill.id==='potion')pots--;const range=healingRange(skill,hero);const healed=healUnit(recipient,rollInt(range.min,range.max));
      if(healed)log(`${hero.name} dùng ${skill.name}: hồi ${healed} Máu cho ${recipient.name}.`);
    }
    if(skill.regen)recipient.buffs.regen=createTimedEffect(hero,{turns:skill.regen.turns,healing:healingRange(skill.regen,hero)});
    if(skill.shieldHP){recipient.shield=Math.max(1,Math.floor((hero.maxhp*skill.shieldHP+hero.ap*(skill.shieldAP||0))*(skill.shieldMultiplier||1)));recipient.buffs.shield=createTimedEffect(hero,{turns:1});floating(recipient,`+${recipient.shield} khiên`,'#a6e2da');}
    if(skill.guard){recipient.guard=skill.guard;recipient.buffs.guard=createTimedEffect(hero,{turns:1});}
    if(skill.ambush){recipient.ambush=true;recipient.buffs.ambush=createTimedEffect(hero,{turns:1,damageBonus:skill.ambushDamage||0});}
    if(skill.extraMove)recipient.move+=skill.extraMove;
    if(skill.manaGain)hero.mana=round2(Math.min(hero.maxMana,hero.mana+skill.manaGain));
    if(skill.aura)living().filter(unit=>dist(hero,unit)<=skill.aura.radius).forEach(unit=>{if(Math.random()<hitChance(hero,unit))applyStatus(unit,skill.aura);else log(`${unit.name} né được ${skill.name}.`);});
    log(`${hero.name} thi triển ${skill.name}.`);
  }else{
    const animation=skill.id==='wizard-meteor'?'meteor':skill.radius?'arcane':skill.range<=2?'attack':hero.classId==='Ranger'?'arrow':hero.classId==='Wizard'?'fire':'arcane';
    await projectile(hero,choice.point,animation,token);if(token!==epoch)return;
    const targets=skill.radius?living().filter(unit=>dist(unit,choice.point)<=skill.radius):[choice.target];
    let hpDamage=0,total=0,hits=0,criticals=0;
    for(const target of targets){const result=hitWithSkill(skill,target);hpDamage+=result.hpDamage;total+=result.damage;if(result.hit)hits++;if(result.critical)criticals++;}
    if(skill.drain)healHero(Math.min(hero.maxhp*.2,hpDamage*skill.drain));
    if(hits)log(`${hero.name} dùng ${skill.name}: ${total} sát thương lên ${hits} mục tiêu${criticals?` · ${criticals} chí mạng`: ''}.${hpDamage?'':' Khiên đã hấp thụ toàn bộ.'}`,true);
  }
  if(token!==epoch)return;await delay(160);if(token!==epoch)return;busy=false;resetChoice();finishCheck();
}
function bestEnemyMove(unit){const budget=unit.statuses.root||unit.statuses.freeze?0:unit.move*(1-(unit.statuses.slow?.power||0));if(budget<=0)return null;const map=navigate(unit),candidates=[];for(let index=0;index<map.costs.length;index++){const cost=map.costs[index];if(cost<.05||cost>budget)continue;const point={x:index%map.nx*STEP,y:Math.floor(index/map.nx)*STEP},distance=dist(point,hero),visible=lineOfSight(point,hero);const score=unit.id==='guard'?distance+cost*.025:(distance<=unit.range&&visible?0:12)+Math.abs(distance-Math.min(5.5,unit.range))*.3+cost*.08;candidates.push({point,score});}candidates.sort((a,b)=>a.score-b.score);for(const candidate of candidates.slice(0,30)){const route=routeTo(candidate.point,map);if(route&&route.length<=budget+.001)return route;}return null;}
function beginActorTurn(actor){
  if(actor===hero){hero.rogueProcUsed=false;hero.holyProcUsed=false;hero.vampUsed=0;}
  tickTargetEffects(actor);tickSourceEffects(actor);
  if(actor===hero){
    hero.mana=round2(Math.min(hero.maxMana,hero.mana+hero.manaRegen));
    hero.move=hero.baseMove*(1-(hero.statuses.slow?.power||0));if(hero.statuses.root||hero.statuses.stun||hero.statuses.freeze)hero.move=0;
    hero.action=!(hero.statuses.stun||hero.statuses.freeze);hero.bonus=hero.action;
    traps=traps.filter(trap=>trap.expiresOnTurn>hero.turnCount);
  }
}
async function enemyAction(unit,token){
  renderUI();await delay(420);if(token!==epoch)return;
  if(unit.statuses.stun||unit.statuses.freeze){log(`${unit.name} bị ${unit.statuses.freeze?'Đóng Băng':'choáng'}, bỏ lượt.`);return;}
  if(!(dist(unit,hero)<=unit.range&&lineOfSight(unit,hero))){const route=bestEnemyMove(unit);if(route){await animateMove(unit,route.path,token);if(token!==epoch)return;log(`${unit.name} di chuyển.`);}}
  if(unit.hp<=0||unit.statuses.freeze||unit.statuses.stun||dist(unit,hero)>unit.range||!lineOfSight(unit,hero))return;
  await projectile(unit,hero,unit.id==='guard'?'attack':unit.id==='mage'?'arcane':'arrow',token);if(token!==epoch)return;
  if(Math.random()>=hitChance(unit,hero)){floating(hero,'NÉ','#c9e8bc');log(`${hero.name} né được đòn đánh của ${unit.name}.`);return;}
  const critical=Math.random()*100<unit.critChance;
  const minimum={physical:unit.damageType==='physical'?unit.damage*.9:0,magic:unit.damageType==='magic'?unit.damage*.9:0};
  const maximum={physical:unit.damageType==='physical'?unit.damage*1.1:0,magic:unit.damageType==='magic'?unit.damage*1.1:0};
  const range=finalDamageRange({min:minimum,max:maximum},hero,0,critical?unit.critDamage/100:1),amount=rollInt(range.min,range.max),actual=damage(hero,amount,{type:unit.damageType,critical});
  equipmentHit(unit,hero,actual,minimum);log(`${unit.name} tấn công ${hero.name}: ${amount} sát thương${critical?' · Chí mạng':''}.${actual?'':' Khiên đã hấp thụ toàn bộ.'}`);
}
async function runTurnCycle(token){
  if(cycleRunning)return;cycleRunning=true;
  try{
    while(token===epoch&&!ended){
      if(turnIndex>=currentOrder.length){round++;currentOrder=turnOrder(units());turnIndex=0;}
      const actor=currentOrder[turnIndex];turn=actor.id;busy=true;beginActorTurn(actor);renderUI();
      if(finishCheck())return;
      if(actor===hero){busy=false;renderUI();if(hero.turnCount>1)log(`Lượt của bạn. Nội năng hồi ${hero.manaRegen} năng lượng.`,true);return;}
      if(actor.hp>0)await enemyAction(actor,token);
      if(token!==epoch)return;renderUI();if(finishCheck())return;
      turnIndex++;if(actor.hp>0)await delay(160);
    }
  }finally{if(token===epoch)cycleRunning=false;}
}
async function endTurn(){
  if(!hero||busy||cycleRunning||ended||activeView!=='battle'||turn!=='hero'||!$('#character-screen').hidden)return;
  const token=epoch;resetChoice();busy=true;started=true;hero.action=false;hero.bonus=false;log(`${hero.name} kết thúc lượt.`);turnIndex++;await runTurnCycle(token);
}
function canEquip(){return hero&&(!battleLaunched||ended)&&!busy;}
function openTree(){menus.show('skills');}
function free(p,mover,includeUnits=true){if(p.x<.45||p.x>MW-.45||p.y<.6||p.y>MH-.55)return false;for(const o of obstacles){if(o.r){if(Math.hypot(p.x-o.x,p.y-o.y)<o.r+.35)return false;}else if(p.x>o.x-.35&&p.x<o.x+o.w+.35&&p.y>o.y-.35&&p.y<o.y+o.h+.35)return false;}return !includeUnits||!units().some(u=>u!==mover&&u.hp>0&&dist(p,u)<.78);}
function lineFree(a,b,mover,unitsToo=true){const d=dist(a,b),n=Math.ceil(d/.1);for(let i=1;i<=n;i++){const p={x:a.x+(b.x-a.x)*i/n,y:a.y+(b.y-a.y)*i/n};if(!free(p,mover,unitsToo))return false;}return true;}
function lineOfSight(a,b){const n=Math.ceil(dist(a,b)/.12);for(let i=1;i<n;i++){const p={x:a.x+(b.x-a.x)*i/n,y:a.y+(b.y-a.y)*i/n};for(const o of obstacles){if(o.r){if(dist(p,o)<o.r)return false;}else if(p.x>o.x&&p.x<o.x+o.w&&p.y>o.y&&p.y<o.y+o.h)return false;}}return true;}
class Heap{constructor(){this.a=[];}push(v){let i=this.a.length;this.a.push(v);while(i){const p=(i-1)>>1;if(this.a[p][0]<=v[0])break;this.a[i]=this.a[p];i=p;}this.a[i]=v;}pop(){const top=this.a[0],v=this.a.pop();if(this.a.length){let i=0;while(i*2+1<this.a.length){let j=i*2+1;if(j+1<this.a.length&&this.a[j+1][0]<this.a[j][0])j++;if(this.a[j][0]>=v[0])break;this.a[i]=this.a[j];i=j;}this.a[i]=v;}return top;}get length(){return this.a.length;}}
function navigate(unit){const nx=81,ny=49,count=nx*ny,costs=new Float64Array(count).fill(Infinity),prev=new Int32Array(count).fill(-1),valid=new Uint8Array(count);for(let y=0;y<ny;y++)for(let x=0;x<nx;x++)valid[y*nx+x]=free({x:x*STEP,y:y*STEP},unit)?1:0;const sx=Math.round(unit.x/STEP),sy=Math.round(unit.y/STEP),start=sy*nx+sx;valid[start]=1;costs[start]=dist(unit,{x:sx*STEP,y:sy*STEP});const q=new Heap();q.push([costs[start],start]);while(q.length){const [d,i]=q.pop();if(d>costs[i]+1e-8)continue;const x=i%nx,y=Math.floor(i/nx);for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){const xx=x+dx,yy=y+dy;if(xx<0||xx>=nx||yy<0||yy>=ny)continue;const j=yy*nx+xx;if(!valid[j])continue;if(dx&&dy&&(!valid[y*nx+xx]||!valid[yy*nx+x]))continue;const nd=d+STEP*Math.hypot(dx,dy);if(nd<costs[j]-1e-8){costs[j]=nd;prev[j]=i;q.push([nd,j]);}}}return {nx,ny,costs,prev,start,unit};}
function routeTo(p,n=nav){if(!n||!free(p,n.unit))return null;if(lineFree(n.unit,p,n.unit))return {path:[{x:n.unit.x,y:n.unit.y},p],length:dist(n.unit,p)};const x=Math.round(p.x/STEP),y=Math.round(p.y/STEP),idx=y*n.nx+x;if(!Number.isFinite(n.costs[idx]))return null;const nodes=[];let i=idx;while(i!==n.start&&i!==-1){nodes.push({x:(i%n.nx)*STEP,y:Math.floor(i/n.nx)*STEP});i=n.prev[i];}nodes.push({x:n.unit.x,y:n.unit.y});nodes.reverse();if(!lineFree(nodes[nodes.length-1],p,n.unit))return null;nodes.push(p);return {path:nodes,length:n.costs[idx]+dist(nodes[nodes.length-2],p)};}
let terrain;function buildTerrain(){terrain=document.createElement('canvas');terrain.width=W;terrain.height=H;const g=terrain.getContext('2d');let seed=7143;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};g.fillStyle='#354d36';g.fillRect(0,0,W,H);for(let i=0;i<13000;i++){const x=rnd()*W,y=rnd()*H;g.fillStyle=['#53704b16','#a2aa6520','#1e3e2c30','#83946516'][i%4];g.fillRect(x,y,rnd()*9+1,rnd()*3+1);}const path=g.createLinearGradient(0,H,1000,0);path.addColorStop(0,'#6b705248');path.addColorStop(.5,'#8d87625c');path.addColorStop(1,'#79775b40');g.strokeStyle=path;g.lineWidth=150;g.beginPath();g.moveTo(70,650);g.bezierCurveTo(370,500,650,450,1090,160);g.stroke();for(let y=2;y<12;y++){for(let x=2;x<19;x++){if(rnd()>.7)continue;const xx=x*60+rnd()*10,yy=y*60+rnd()*10;if(Math.abs(yy-(700-xx*.48))>140)continue;g.beginPath();g.moveTo(xx,yy);g.lineTo(xx+33+rnd()*17,yy-3);g.lineTo(xx+41,yy+20+rnd()*14);g.lineTo(xx+2,yy+31);g.closePath();g.fillStyle=['#89907122','#bac1a31b','#646d552c'][x%3];g.fill();g.strokeStyle='#253e3038';g.lineWidth=2;g.stroke();}}for(let i=0;i<130;i++){const x=rnd()*W,y=rnd()*H;g.strokeStyle='#9bac5d50';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x-3,y-6);g.moveTo(x,y);g.lineTo(x+3,y-7);g.stroke();}for(const [x,y] of [[1,1],[18,1],[1,10.7],[18.7,10.6]]){for(let i=0;i<9;i++){const xx=x*S+(rnd()-.5)*90,yy=y*S+(rnd()-.5)*65;g.fillStyle=i%2?'#1e3929':'#284832';g.beginPath();g.ellipse(xx,yy,25+rnd()*24,15+rnd()*15,0,0,Math.PI*2);g.fill();}}const vignette=g.createRadialGradient(600,360,180,600,360,700);vignette.addColorStop(0,'#071e1300');vignette.addColorStop(.7,'#10291c22');vignette.addColorStop(1,'#07190fe8');g.fillStyle=vignette;g.fillRect(0,0,W,H);g.strokeStyle='#9cad6944';g.lineWidth=2;g.strokeRect(29,32,W-58,H-62);for(const [x,y]of [[30,32],[W-30,32],[30,H-30],[W-30,H-30]]){g.fillStyle='#b4b57c80';g.fillRect(x-4,y-4,8,8);}}
function ellipse(g,x,y,rx,ry,color){g.fillStyle=color;g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill();}
function drawObstacle(o){const x=o.x*S,y=o.y*S;ctx.save();if(o.type==='tree'){ellipse(ctx,x+10,y+9,o.r*S+10,21,'#081e1680');ctx.fillStyle='#5b5036';ctx.fillRect(x-7,y-45,14,48);ctx.strokeStyle='#88744b';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,y-1);ctx.lineTo(x+5,y-40);ctx.stroke();for(let i=0;i<7;i++){const a=i*Math.PI*2/7;ellipse(ctx,x+Math.cos(a)*22,y-57+Math.sin(a)*15,28,21,i%2?'#344f32':'#3f5b36');}ellipse(ctx,x-2,y-72,30,20,'#4d673d');ctx.strokeStyle='#6b7b4555';ctx.lineWidth=2;for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(x-18+i*8,y-74);ctx.lineTo(x-9+i*8,y-82);ctx.stroke();}}else if(o.type==='pillar'){ellipse(ctx,x+8,y+3,37,15,'#122b1c80');ctx.fillStyle='#595e49';ctx.fillRect(x-22,y-64,44,64);ctx.fillStyle='#747a5b';ctx.fillRect(x-26,y-71,52,12);ctx.fillStyle='#919375';ctx.fillRect(x-24,y-73,48,5);ctx.fillStyle='#434f3e';ctx.fillRect(x+11,y-58,10,58);ctx.strokeStyle='#a4a18055';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-12,y-52);ctx.lineTo(x-12,y-10);ctx.moveTo(x+2,y-52);ctx.lineTo(x+2,y-10);ctx.stroke();ctx.fillStyle='#405c36';ctx.fillRect(x-28,y-5,50,8);}else{const w=o.w*S,h=o.h*S;ctx.fillStyle='#102a1d66';ctx.fillRect(x+10,y+8,w+10,h+4);ctx.fillStyle='#626850';ctx.fillRect(x,y-19,w,h+19);ctx.fillStyle='#83866a';ctx.fillRect(x-2,y-23,w+4,12);ctx.fillStyle='#4b5943';ctx.fillRect(x+w-10,y-12,10,h+12);ctx.strokeStyle='#354b36';ctx.lineWidth=3;for(let yy=y+9,j=0;yy<y+h;yy+=25,j++){ctx.beginPath();ctx.moveTo(x,yy);ctx.lineTo(x+w,yy);ctx.moveTo(x+(j%2?.3:.65)*w,yy);ctx.lineTo(x+(j%2?.3:.65)*w,yy+25);ctx.stroke();}ctx.fillStyle='#49643c';for(let i=0;i<6;i++)ellipse(ctx,x+(i*.173%1)*w,y+h-3-(i%3)*7,12,5,'#4c683d');}ctx.restore();}
function drawEffects(now){effects=effects.filter(e=>now-e.start<e.duration);for(const e of effects){const p=clamp((now-e.start)/e.duration,0,1),ax=e.a.x*S,ay=e.a.y*S-25,bx=e.b?.x*S,by=e.b?e.b.y*S-25:0;ctx.save();if(e.type==='text'){ctx.globalAlpha=1-p*p;ctx.font=`${e.weight||600} 23px "Be Vietnam Pro",sans-serif`;ctx.textAlign='center';ctx.shadowBlur=5;ctx.shadowColor='#102117';ctx.fillStyle=e.color;ctx.fillText(e.text,ax,ay-p*40);}else if(e.type==='meteor'){const impact=p>.7;const x=bx+(1-Math.min(1,p/.7))*120,y=by-(1-Math.min(1,p/.7))*360;ctx.shadowBlur=25;ctx.shadowColor='#efb261';if(!impact){ctx.strokeStyle='#f0b56c99';ctx.lineWidth=15;ctx.beginPath();ctx.moveTo(x+35,y-75);ctx.lineTo(x,y);ctx.stroke();ellipse(ctx,x,y,17,20,'#ffe4a0');}else{ctx.globalAlpha=(1-p)/.3;ctx.fillStyle='#edb36565';ctx.beginPath();ctx.arc(bx,by+25,(p-.7)/.3*150,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#ffe0a3';ctx.lineWidth=5;ctx.stroke();}}else if(e.type==='shield'||e.type==='heal'){ctx.globalAlpha=Math.sin(p*Math.PI);ctx.strokeStyle=e.type==='shield'?'#b8f6e9':'#cdeba5';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(ax,ay,20+p*28,30+p*28,0,0,Math.PI*2);ctx.stroke();}else if(e.type==='attack'){ctx.strokeStyle='#f3e0a6';ctx.shadowColor='#f3ce8c';ctx.shadowBlur=20;ctx.lineWidth=6;ctx.globalAlpha=Math.sin(p*Math.PI);ctx.beginPath();ctx.arc(bx,by,35,-2+p,1+p);ctx.stroke();}else{const x=ax+(bx-ax)*p,y=ay+(by-ay)*p;ctx.strokeStyle=e.type==='arcane'?'#bc9dd0':e.type==='arrow'?'#c9c9a3':'#e8a262';ctx.lineWidth=e.type==='arrow'?2:6;ctx.shadowBlur=e.type==='arrow'?0:20;ctx.shadowColor=ctx.strokeStyle;ctx.beginPath();ctx.moveTo(x-(bx-ax)*.09,y-(by-ay)*.09);ctx.lineTo(x,y);ctx.stroke();ellipse(ctx,x,y,e.type==='arrow'?3:7,e.type==='arrow'?2:7,e.type==='arcane'?'#ead5fa':'#f8d697');}ctx.restore();}}
function drawUnit(unit,time){if(unit.hp<=0){ctx.save();ctx.globalAlpha=.35;ellipse(ctx,unit.x*S,unit.y*S,21,10,'#201f18');ctx.restore();return;}const x=unit.x*S,y=unit.y*S,isHero=unit===hero,active=unit.id===turn,role=isHero?hero.classId:unit.id;ctx.save();ellipse(ctx,x+3,y+5,25,12,'#0a2019a0');if(active||selected===unit){ctx.strokeStyle='#e0c58b';ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(x,y+3,29,14,0,0,Math.PI*2);ctx.stroke();}const choice=skillBy(mode),point=pending?.point||hover;if(choice?.radius&&point&&dist(unit,point)<=choice.radius&&!isHero){ctx.strokeStyle='#ffb382';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y+3,33,17,0,0,Math.PI*2);ctx.stroke();}ctx.translate(x,y+(unit.walk?Math.sin(unit.walk)*2:Math.sin(time/650+unit.x)));if(performance.now()-(unit.hit||0)<180)ctx.filter='brightness(1.7)';const color=isHero?CLASSES[hero.classId].color:unit.id==='mage'?'#8f739b':unit.id==='archer'?'#84845b':'#a18059';ctx.fillStyle='#273c2b';ctx.fillRect(-10,-8,8,11);ctx.fillRect(4,-8,8,11);ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(-12,-35);ctx.lineTo(12,-35);ctx.lineTo(18,-5);ctx.lineTo(-18,-5);ctx.closePath();ctx.fill();ctx.fillStyle='#c9ba8b';ctx.fillRect(-12,-14,24,4);ellipse(ctx,0,-44,10,12,'#363f34');ellipse(ctx,1,-43,7,8,'#c6ac85');if(['Wizard','Warlock','mage'].includes(role)){ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(-13,-43);ctx.lineTo(0,-65);ctx.lineTo(13,-43);ctx.closePath();ctx.fill();ctx.strokeStyle='#bda372';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(20,-4);ctx.lineTo(20,-52);ctx.stroke();ctx.shadowColor=role==='Warlock'?'#cc93c9':'#9ecbd8';ctx.shadowBlur=13;ellipse(ctx,20,-54,5,6,role==='Warlock'?'#d19acb':'#b4ddea');ctx.shadowBlur=0;}else if(['Ranger','archer'].includes(role)){ctx.fillStyle='#63794d';ctx.beginPath();ctx.moveTo(-11,-43);ctx.lineTo(-4,-57);ctx.lineTo(10,-51);ctx.lineTo(13,-42);ctx.closePath();ctx.fill();ctx.strokeStyle='#ddc18b';ctx.lineWidth=3;ctx.beginPath();ctx.arc(16,-26,17,-1.3,1.3);ctx.stroke();ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(20,-42);ctx.lineTo(20,-10);ctx.stroke();}else{ctx.fillStyle=role==='Rogue'?'#77748a':'#a3a38d';ctx.fillRect(-10,-53,20,11);ctx.strokeStyle='#d4d8bd';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(15,-18);ctx.lineTo(27,-45);ctx.stroke();if(role==='Rogue'){ctx.beginPath();ctx.moveTo(-15,-18);ctx.lineTo(-24,-39);ctx.stroke();}else if(role==='Paladin'||role==='guard'){ctx.fillStyle=role==='Paladin'?'#cfc695':'#9c8a66';ctx.beginPath();ctx.moveTo(-24,-33);ctx.lineTo(-8,-31);ctx.lineTo(-10,-11);ctx.lineTo(-18,-6);ctx.lineTo(-26,-16);ctx.closePath();ctx.fill();}}if(unit.shield){ctx.strokeStyle='#a6e7d5a0';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,-28,31,40,0,0,Math.PI*2);ctx.stroke();}if(unit.statuses.stun){ctx.fillStyle='#ffe8a0';ctx.font='20px sans-serif';ctx.fillText('✧',-5,-63);}ctx.filter='none';ctx.fillStyle='#142a20';ctx.fillRect(-25,-68,50,5);ctx.fillStyle=isHero?'#a7c986':'#c18a6b';ctx.fillRect(-25,-68,50*unit.hp/unit.maxhp,5);ctx.restore();}
function drawTraps(){for(const trap of traps){ctx.save();ctx.fillStyle='#eab56424';ctx.strokeStyle='#e7bc73';ctx.lineWidth=2;ctx.beginPath();ctx.arc(trap.x*S,trap.y*S,trap.radius*S,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.strokeStyle='#e9d9ad';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(trap.x*S-10,trap.y*S-7);ctx.lineTo(trap.x*S+10,trap.y*S+7);ctx.moveTo(trap.x*S+10,trap.y*S-7);ctx.lineTo(trap.x*S-10,trap.y*S+7);ctx.stroke();ctx.restore();}}
function drawRange(){if(!hero||turn!=='hero'||busy||!mode)return;const skill=skillBy(mode);if(!skill)return;ctx.save();if(mode==='move'&&nav){ctx.fillStyle='#8bc5a12b';for(let index=0;index<nav.costs.length;index++)if(nav.costs[index]<=hero.move&&nav.costs[index]>.03)ctx.fillRect(index%nav.nx*STEP*S-STEP*S/2,Math.floor(index/nav.nx)*STEP*S-STEP*S/2,STEP*S+.5,STEP*S+.5);const point=pending?.point||hover;if(point){const route=pending?.route||routeTo(point);if(route){ctx.strokeStyle=route.length<=hero.move+.001?'#c4e7b7':'#e59d7c';ctx.lineWidth=3;ctx.setLineDash([7,6]);ctx.beginPath();route.path.forEach((node,index)=>index?ctx.lineTo(node.x*S,node.y*S):ctx.moveTo(node.x*S,node.y*S));ctx.stroke();ctx.setLineDash([]);ctx.beginPath();ctx.arc(point.x*S,point.y*S,10,0,Math.PI*2);ctx.stroke();}}}else{if(skill.range>0){ctx.strokeStyle='#dbcf9488';ctx.lineWidth=1.5;ctx.setLineDash([7,7]);ctx.beginPath();ctx.arc(hero.x*S,hero.y*S,skill.range*S,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);}if(skill.radius){const point=skill.kind==='self'?hero:pending?.point||hover;if(point){ctx.fillStyle=skill.kind==='trap'?'#e3bf7433':'#e8a25d29';ctx.strokeStyle='#efc488';ctx.lineWidth=2;ctx.beginPath();ctx.arc(point.x*S,point.y*S,skill.radius*S,0,Math.PI*2);ctx.fill();ctx.stroke();}}else if(pending?.target&&pending.target!==hero){ctx.strokeStyle=pending.valid?'#e6c788':'#d58272';ctx.setLineDash([5,5]);ctx.beginPath();ctx.moveTo(hero.x*S,hero.y*S-25);ctx.lineTo(pending.target.x*S,pending.target.y*S-25);ctx.stroke();}}ctx.restore();}
function frame(now){ctx.clearRect(0,0,W,H);ctx.drawImage(terrain,0,0);if(hero){drawRange();drawTraps();const drawables=[...obstacles.map(obstacle=>({y:obstacle.y+(obstacle.h||0),obstacle})),...units().map(unit=>({y:unit.y,unit}))].sort((a,b)=>a.y-b.y);for(const item of drawables)item.obstacle?drawObstacle(item.obstacle):drawUnit(item.unit,now);drawEffects(now);}requestAnimationFrame(frame);}
field.addEventListener('pointermove',event=>hover=mapPoint(event));field.addEventListener('pointerleave',()=>hover=null);
canvas.addEventListener('click',event=>{if(!hero||busy||ended||turn!=='hero')return;const point=mapPoint(event);if(!point)return;const scale=Math.max(.2,mapBounds().scale),actor=units().filter(unit=>unit.hp>0).find(unit=>Math.abs(unit.x-point.x)<Math.max(.65,26/(S*scale))&&point.y>unit.y-Math.max(1.8,64/(S*scale))&&point.y<unit.y+.35);if(actor){selectUnit(actor);return;}const skill=skillBy(mode);if(mode==='move'){const route=routeTo(point);stageChoice({kind:'move',point,route,valid:!!route&&route.length<=hero.move+.001,error:!route?'Vị trí bị chặn hoặc không có đường đi.':`Cần ${route.length.toFixed(1)} m; còn ${hero.move.toFixed(1)} m.`});}else if(skill?.kind==='area'||skill?.kind==='trap')stageChoice(areaChoice(skill,point));else if(skill?.kind==='enemy')notify('Bấm vào địch hoặc bảng tên để chọn mục tiêu.');else if(skill?.kind==='self'||skill?.kind==='buff'){pending=selfChoice(skill);confirmOpen=true;renderUI();}else{selected=null;renderUI();}});
$('#unit-buttons').addEventListener('click',event=>{const button=event.target.closest('[data-unit]');if(!button)return;event.stopPropagation();const unit=units().find(item=>item.id===button.dataset.unit);if(unit)selectUnit(unit);});
$('#target-panel').addEventListener('mouseover',event=>{const button=event.target.closest('[data-effect]');if(button&&!button.contains(event.relatedTarget))showEffectBubble(button);});
$('#target-panel').addEventListener('mouseout',event=>{const button=event.target.closest('[data-effect]');if(button&&!button.contains(event.relatedTarget)&&!effectPinned)hideEffectBubble();});
$('#target-panel').addEventListener('focusin',event=>{const button=event.target.closest('[data-effect]');if(button)showEffectBubble(button);});
$('#target-panel').addEventListener('focusout',event=>{if(!event.target.closest('[data-effect]')?.contains(event.relatedTarget))hideEffectBubble();});
$('#target-panel').addEventListener('click',event=>{const button=event.target.closest('[data-effect]');if(button)showEffectBubble(button,true);});
document.addEventListener('click',event=>{if(!event.target.closest('[data-effect]'))hideEffectBubble();});
document.addEventListener('keydown',event=>{if(event.key==='Escape')hideEffectBubble();});
$('#action-popover').addEventListener('click',event=>event.stopPropagation());$('#confirm').addEventListener('click',execute);$('#cancel').addEventListener('click',resetChoice);$('#end-turn').addEventListener('click',endTurn);$('#restart').addEventListener('click',()=>{if(profile){init();notify('Đã bắt đầu lại giao tranh.');}});$('#again').addEventListener('click',init);$('#next-battle').addEventListener('click',init);$('#speed').addEventListener('click',()=>{speed=speed===1?2:1;$('#speed span').textContent=`Tốc độ ×${speed}`;});$('#guide').addEventListener('click',()=>globalThis.RemnantUI.openModal($('#help'),$('#guide')));$('#close-help').addEventListener('click',()=>globalThis.RemnantUI.closeModal($('#help')));$('#start-help').addEventListener('click',()=>{globalThis.RemnantUI.closeModal($('#help'));menus.show('battle');});$('#character-menu').addEventListener('click',showCreator);$('#close-creator').addEventListener('click',()=>$('#character-screen').hidden=true);$('#character-level').addEventListener('change',renderClassCards);$('#open-tree').addEventListener('click',openTree);
$('#character-form').addEventListener('submit',event=>{event.preventDefault();const name=normalizeName($('#character-name').value);if(!validName(name)){$('#character-error').textContent='Tên gồm 2–24 ký tự: chữ, số, dấu cách, gạch nối hoặc dấu nháy.';return;}const level=clampLevel($('#character-level').value);enterGame({name,classId:creationClass,level,xp:0,loadout:CLASSES[creationClass].skills.slice(0,2).map(skill=>skill.id)});});$('#continue-character').addEventListener('click',()=>{const saved=savedProfile();if(saved)enterGame(saved);});
document.addEventListener('keydown',event=>{if(!hero||!$('#character-screen').hidden||$('#help').open||activeView!=='battle'||['INPUT','SELECT','TEXTAREA'].includes(document.activeElement.tagName))return;if(event.key==='Escape'){resetChoice();return;}if(event.key==='Enter'){if(document.activeElement.tagName==='BUTTON')return;event.preventDefault();if(pending&&!confirmOpen){confirmOpen=true;renderUI();}else execute();return;}if(event.code==='Space'&&document.activeElement.tagName!=='BUTTON'){event.preventDefault();endTurn();return;}if(event.key.toLowerCase()==='m')setMode('move');const skill=skills.find(item=>item?.key===event.key);if(skill)setMode(skill.id);});
if(typeof ResizeObserver!=='undefined')new ResizeObserver(()=>{if(hero){renderUnitButtons();if(confirmOpen)renderActionPopover();}}).observe(field);
globalThis.RemnantUI.registerPopup('effect-bubble',hideEffectBubble);globalThis.RemnantUI.registerPopup('action-popover',resetChoice);
buildTerrain();showCreator();requestAnimationFrame(frame);
})();
