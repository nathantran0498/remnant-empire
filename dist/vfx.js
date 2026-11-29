(function(root){
'use strict';
const TAU=Math.PI*2,clamp=n=>Math.max(0,Math.min(1,n));
const COLORS={steel:'#e5ddbd',gold:'#f4cd77',fire:'#ff914b',ice:'#8ddcf4',storm:'#c1c7ff',poison:'#96cf72',shadow:'#b998e8',blood:'#db7897',nature:'#b4d18a',heal:'#b6e4a0',energy:'#8bc6ff',white:'#f2f1e2'};
const GROUPS={
 Fighter:[['fighter-strike','heavy','steel'],['fighter-wind','heal','heal'],['fighter-golden','armor','gold'],['fighter-strength','passive','steel'],['fighter-bleed','rend','blood'],['fighter-sweep','cleave','steel'],['fighter-rally','warcry','gold'],['fighter-endurance','passive','gold'],['fighter-break','breaker','fire'],['fighter-counter','counter','gold'],['fighter-quake','quake','gold']],
 Paladin:[['paladin-smite','hammer','gold'],['paladin-shield','shield','gold'],['paladin-bash','bash','gold'],['paladin-blessing','passive','gold'],['paladin-judgment','holybeam','gold'],['paladin-leap','radiance','gold'],['paladin-resilience','passive','gold'],['paladin-verdict','verdict','gold'],['paladin-divine-blessing','blessing','gold'],['paladin-amplify','passive','gold'],['paladin-radiance','radiance','gold']],
 Rogue:[['rogue-dagger','dagger','steel'],['rogue-evasion','evade','shadow'],['rogue-finisher','arrow','blood'],['rogue-keen','passive','steel'],['rogue-step','step','shadow'],['rogue-backstab','stab','steel'],['rogue-enchant','enchant','shadow'],['rogue-assassinate','assassinate','shadow'],['rogue-trial','passive','white'],['rogue-mirage','mirage','shadow'],['rogue-storm','daggerstorm','steel']],
 Wizard:[['wizard-fire','firebolt','fire'],['wizard-shield','iceArmor','ice'],['wizard-frost','frost','ice'],['wizard-inner-fire','passive','fire'],['wizard-meteor','meteor','fire'],['wizard-shock','lightning','storm'],['wizard-poison-pool','poison','poison'],['wizard-fireball','fireball','fire'],['wizard-gale','gale','ice'],['wizard-breath','passive','energy'],['wizard-mastery','mastery','shadow']],
 Ranger:[['ranger-shot','arrow','nature'],['ranger-snare','snare','steel'],['ranger-retreat','step','nature'],['ranger-focus','passive','nature'],['ranger-pierce','piercing','ice'],['ranger-thorns','thorns','nature'],['ranger-hawkeye','precision','nature'],['ranger-rain','rain','nature'],['ranger-survival','passive','nature'],['ranger-volley','volley','steel'],['ranger-tempest','explosiveArrow','fire']],
 Warlock:[['warlock-drain','drain','blood'],['warlock-armor','bloodshield','blood'],['warlock-chain','chain','blood'],['warlock-covenant','passive','blood'],['warlock-curse','curse','poison'],['warlock-harvest','harvest','shadow'],['warlock-convert','convert','energy'],['warlock-eclipse','eclipse','shadow'],['warlock-mastery','passive','shadow'],['warlock-sunder','scythe','blood'],['warlock-apocalypse','bloodmoon','blood']]
};

const MARTIAL_EXTRA={
 Fighter:[['fighter-dusk','heavy','steel'],['fighter-iron-aegis','shield','gold'],['fighter-combination','passive','steel'],['fighter-combo','heavy','steel'],['fighter-blood-pact','bloodshield','blood'],['fighter-thunderbreak','breaker','fire'],['fighter-bloodstorm','cleave','blood'],['fighter-armybreaker','rend','blood'],['fighter-adamant','passive','gold'],['fighter-ascendance','warcry','gold']],
 Paladin:[['paladin-heavenhammer','hammer','gold'],['paladin-protection-seal','shield','gold'],['paladin-sanctuary','radiance','gold'],['paladin-edict','verdict','gold'],['paladin-purelight','heal','gold'],['paladin-sunlight','radiance','gold'],['paladin-divine-sentence','hammer','gold'],['paladin-celestial-dome','shield','gold'],['paladin-dragonquake','quake','gold'],['paladin-aftershock-hit','quake','gold']],
 Rogue:[['rogue-opportunist','stab','shadow'],['rogue-smoke','smoke','shadow'],['rogue-celestial-step','passive','shadow'],['rogue-poison-twin','dagger','poison'],['rogue-void-step','step','shadow'],['rogue-blade-fan','daggerstorm','steel'],['rogue-heartbreak','assassinate','blood'],['rogue-reprisal','passive','steel'],['rogue-reprisal-hit','dagger','steel'],['rogue-death-seal','curse','blood']]
};
for(const [family,entries]of Object.entries(MARTIAL_EXTRA))GROUPS[family].push(...entries);

const CASTER_EXTRA={
 Ranger:[['ranger-twin','piercing','nature'],['ranger-starpursuit','precision','nature'],['ranger-venomtrap','snare','poison'],['ranger-bloodspirit','passive','heal'],['ranger-smokecloud','smoke','nature'],['ranger-ragearrow','explosiveArrow','blood'],['ranger-soulbreak','enchant','ice'],['ranger-remnantbow','enchant','nature'],['ranger-sovereign','piercing','gold']],
 Warlock:[['warlock-soulpursuit','darkbolt','blood'],['warlock-nightdemon','harvest','shadow'],['warlock-soulreaper','scythe','blood'],['warlock-darkshroud','passive','shadow'],['warlock-soulfurnace','bloodshield','blood'],['warlock-reversal','eclipse','shadow'],['warlock-indeterminate','darkbolt','shadow'],['warlock-demonward','curse','poison'],['warlock-bloodeclipse','curse','blood']],
 Wizard:[['wizard-greatfire','fireball','fire'],['wizard-iceprison','frost','ice'],['wizard-fortified','armor','ice'],['wizard-exorcism','arcane','storm'],['wizard-fangshards','crystalVolley','ice'],['wizard-thundernova','lightning','storm'],['wizard-eternalmana','passive','ice'],['wizard-blink','mirage','ice'],['wizard-goldbind','chain','gold']]
};
for(const [family,entries]of Object.entries(CASTER_EXTRA))GROUPS[family].push(...entries);

const NPC=[['npc-wolf-bite','fang','blood'],['npc-wolf-pounce','claw','steel'],['npc-wolf-howl','howl','ice'],['npc-guard-slash','heavy','steel'],['npc-guard-bash','bash','gold'],['npc-guard-guard','armor','gold'],['npc-archer-aim','piercing','steel'],['npc-archer-snare','arrow','nature'],['npc-archer-focus','precision','nature'],['npc-mage-fire','firebolt','fire'],['npc-mage-pulse','arcane','shadow'],['npc-mage-ward','shield','shadow'],['npc-alpha-rend','fang','blood'],['npc-alpha-roar','howl','gold'],['npc-alpha-hunt','warcry','gold'],['npc-bat-drain','fang','blood'],['npc-bat-shriek','howl','shadow'],['npc-bat-wings','evade','shadow'],['npc-crocodile-venom','fang','poison'],['npc-crocodile-maul','fang','blood'],['npc-crocodile-hide','armor','nature'],['npc-lumberjack-cleave','heavy','steel'],['npc-lumberjack-bash','bash','gold'],['npc-lumberjack-rage','warcry','fire'],['npc-darktree-roots','chain','nature'],['npc-darktree-spores','poison','poison'],['npc-darktree-bark','shield','shadow'],['npc-krokk-maul','fang','blood'],['npc-krokk-tail','cleave','poison'],['npc-krokk-scales','armor','gold'],['npc-bird-peck','claw','blood'],['npc-bird-eyes','stab','steel'],['npc-bird-wings','evade','nature'],['npc-poisonSoldier-blade','rend','poison'],['npc-poisonSoldier-grip','bash','shadow'],['npc-poisonSoldier-guard','armor','steel'],['npc-darkSorcerer-curse','curse','shadow'],['npc-darkSorcerer-burst','arcane','shadow'],['npc-darkSorcerer-ward','shield','shadow'],['npc-racule-drain','fang','blood'],['npc-racule-screech','howl','shadow'],['npc-racule-night','evade','shadow']];
NPC.push(...[
 ['frontierThief','blink','assassinate','shadow'],['frontierThief','rend','rend','steel'],['frontierThief','veil','evade','shadow'],
 ['frontierInfantry','repel','heavy','steel'],['frontierInfantry','sweep','cleave','steel'],['frontierInfantry','guard','armor','gold'],
 ['frontierArcher','pierce','piercing','steel'],['frontierArcher','wound','arrow','blood'],['frontierArcher','focus','precision','gold'],
 ['leopard','bite','fang','blood'],['leopard','pounce','claw','steel'],['leopard','hunt','precision','gold'],
 ['greatBear','pounce','claw','gold'],['greatBear','roar','howl','gold'],['greatBear','hide','armor','nature'],
 ['bearCub','claw','claw','blood'],['bearCub','slam','bash','steel'],['bearCub','hide','armor','nature']
].map(([kind,id,style,color])=>[`npc-${kind}-${id}`,style,color]));
NPC.push(...[['flowerchomper','vines','thorns','nature'],['flowerchomper','mirage','heal','heal'],['flowerchomper','thorn','piercing','poison'],['silverlion','fang','fang','steel'],['silverlion','pack','howl','gold'],['silverlion','vengeance','passive','gold'],['monkey','spear','piercing','steel'],['monkey','banana','banana','gold'],['monkey','stride','step','nature']].map(([k,id,style,color])=>[`npc-${k}-${id}`,style,color]));
NPC.push(...[
 ['venomCobra','fang','firebolt','poison'],['venomCobra','cloud','poison','poison'],['venomCobra','coil','evade','nature'],
 ['caveApe','slam','hammer','ice'],['caveApe','stone','stone','steel'],['caveApe','guard','armor','ice'],
 ['caveBear','charge','bash','steel'],['caveBear','roar','howl','gold'],['caveBear','pelt','armor','nature'],
 ['venomSpider','web','web','storm'],['venomSpider','spit','firebolt','poison'],['venomSpider','lunge','web','ice'],
 ['venomScorpion','pinch','claw','ice'],['venomScorpion','sting','stab','poison'],['venomScorpion','shell','armor','ice']
].map(([kind,id,style,color])=>[`npc-${kind}-${id}`,style,color]));
NPC.push(...[
 ['tombDigger','shovel','heavy','gold'],['tombDigger','ram','bash','steel'],['tombDigger','brace','armor','gold'],
 ['tombMage','inscript','curse','energy'],['tombMage','sand','smoke','gold'],['tombMage','ward','shield','energy'],
 ['tombBrawler','fist','hammer','shadow'],['tombBrawler','smash','quake','shadow'],['tombBrawler','fury','warcry','shadow'],
 ['tombThief','ambush','assassinate','steel'],['tombThief','cut','cleave','steel'],['tombThief','smoke','evade','steel'],
 ['tattankhamun','bind','chain','gold'],['tattankhamun','wrath','quake','gold'],['tattankhamun','summon','curse','energy'],
 ['tombMummy','claw','claw','poison'],['tombMummy','shove','bash','steel'],['tombMummy','wrap','armor','gold']
].map(([kind,id,style,color])=>[`npc-${kind}-${id}`,style,color]));
const CATALOG=Object.fromEntries([...Object.values(GROUPS).flat(),...NPC].map(([id,style,color])=>[id,{style,color:COLORS[color]}]));
const VALE_BASIC={
 shadowLeopard:{style:'claw',color:'#7fe2af',valeLook:'claws'},
 blackWolf:{style:'fang',color:'#e78b9e',valeLook:'claws'},
 mutantCrab:{style:'claw',color:'#94e1e6',valeLook:'claws'},
 stormRaptor:{style:'arcane',color:'#7beeff',valeLook:'feathers'},
 greatScorpion:{style:'heavy',color:'#ffc47d',valeLook:'claws'},
 littleScorpion:{style:'stab',color:'#d5b5ff',valeLook:'claws'}
};
for(const [kind,variants]of Object.entries({
 shadowLeopard:[['pounce','claw','claws'],['rootclaw','cleave','claws'],['brush','evade','shell']],
 blackWolf:[['drain','fang','claws'],['bleed','rend','claws'],['howl','howl','shell']],
 mutantCrab:[['break','claw','claws'],['shell','shield','shell'],['repel','bash','claws']],
 stormRaptor:[['rain','tempest','feathers'],['bolt','lightning','feathers'],['gale','evade','feathers']],
 greatScorpion:[['sweep','cleave','fan'],['repel','bash','claws'],['carapace','shield','shell']],
 littleScorpion:[['sting','stab','claws'],['clamp','claw','claws'],['ward','armor','shell']]
}))for(const [id,style,valeLook]of variants)CATALOG[`npc-${kind}-${id}`]={style,color:VALE_BASIC[kind].color,valeLook};
const COMPANION_FINAL={
 'anastasia-nightmare':{style:'curse',color:'#c592ff',cue:'mirror'},
 'bruno-escape':{style:'stab',color:'#f9c885',cue:'rope'},
 'carlia-lifeline':{style:'melody',color:'#ffe199',cue:'song'},
 'cynthia-sever':{style:'cleave',color:'#cbb0ff',cue:'sever'},
 'fleurdelys-tidewind':{style:'gale',color:'#88f9dc',cue:'surf'},
 'fleurdelys-mark-shield':{style:'shield',color:'#88f9dc',cue:'song'},
 'robin-bloodseal':{style:'cleave',color:'#ff7098',cue:'seal'},
 'samaira-hunt-order':{style:'piercing',color:'#84efff',cue:'hunt'},
 'samaira-commanded-pounce':{style:'claw',color:'#a7d6ff',cue:'pounce'},
 'sativa-spore-transfer':{style:'poison',color:'#77e8a3',cue:'spores'},
 'wrathnar-vanguard':{style:'shield',color:'#ffe49e',cue:'oath'},
 'zagreus-storm-ring':{style:'lightning',color:'#c5aaff',cue:'storm'},
 'zagreus-storm-hit':{style:'lightning',color:'#c5aaff',cue:'storm'}
};
Object.assign(CATALOG,COMPANION_FINAL);
const STATUS={lifelineSong:['melody','heal'],vanguardOath:['shield','gold'],stormRing:['lightning','storm'],npcStats:['blessing','nature'],preyStrike:['precision','gold'],npcFury:['warcry','gold'],npcPredator:['enchant','blood'],npcVengeance:['warcry','gold'],lotusWeakness:['curse','poison'],thornScar:['bleed','blood'],threat:['curse','ice'],madness:['curse','ice'],mindLock:['chain','ice'],charm:['enchant','ice'],mindVeil:['mirage','ice'],mindField:['shield','ice'],fieldSlow:['slow','ice'],psychicSword:['shield','shadow'],psychicWire:['chain','shadow'],psychicPincer:['enchant','shadow'],deathblade:['enchant','blood'],houndBond:['precision','ice'],darkArts:['curse','nature'],woundedRecovery:['heal','gold'],waterMark:['frost','ice'],waterHarmony:['shield','ice'],lifeFlow:['heal','ice'],tidalForce:['blessing','ice'],disarm:['broken','steel'],challenge:['precision','gold'],elation:['enchant','gold'],courage:['blessing','gold'],controlImmunity:['armor','gold'],warriorBlessing:['blessing','gold'],pull:['chain','gold'],empower:['enchant','blood'],stalk:['enchant','blood'],deepWound:['bleed','blood'],hide:['mirage','shadow'],electricShock:['lightning','storm'],thunderArmor:['armor','storm'],stormStride:['step','storm'],sativaCurse:['curse','poison'],soulBind:['chain','nature'],parasite:['poison','poison'],entangle:['root','nature'],soulShock:['broken','ice'],soulFire:['burn','ice'],flourish:['precision','ice'],wounded:['bleed','blood'],slow:['slow','ice'],root:['root','nature'],stun:['stun','gold'],freeze:['freeze','ice'],bleed:['bleed','blood'],burn:['burn','fire'],poison:['poison','poison'],armorBreak:['broken','fire'],resistBreak:['broken','shadow'],silence:['silence','shadow'],disease:['disease','poison'],accuracyDown:['blind','gold'],blind:['blind','shadow'],offBalance:['slow','steel'],chill:['freeze','ice'],paralysis:['lightning','storm'],weakness:['broken','shadow'],divineDot:['holybeam','gold'],knockback:['gale','steel'],regen:['heal','heal'],shield:['shield','ice'],armorWard:['armor','gold'],endurance:['armor','gold'],counter:['counter','gold'],evasionBuff:['evade','shadow'],nextMove:['step','shadow'],nextStrike:['enchant','blood'],nextPierce:['enchant','shadow'],healingAmp:['convert','blood'],shotMark:['precision','nature'],enchant:['enchant','shadow'],mirage:['mirage','shadow'],iceArmor:['iceArmor','ice'],divineBlessing:['blessing','gold'],damageWard:['radiance','gold'],arcaneMastery:['mastery','shadow'],precision:['precision','nature'],reflect:['counter','gold'],energyRestore:['energy','energy'],trueOnHit:['stab','white']};
Object.assign(STATUS,{combination:['counter','steel'],ironAegis:['shield','gold'],bloodPact:['bloodshield','blood'],battleRage:['warcry','fire'],thunderBreak:['broken','fire'],ascendance:['blessing','gold'],guardianSeal:['shield','gold'],holyEdict:['precision','gold'],pureLight:['heal','gold'],sunlightWard:['armor','gold'],celestialDome:['shield','gold'],dragonAftershock:['quake','gold'],shortSight:['blind','shadow'],celestialStep:['step','shadow'],executionStep:['enchant','blood'],mortalWound:['bleed','blood'],deathSeal:['curse','blood']});
Object.assign(STATUS,{twinMark:['precision','nature'],starPursuit:['precision','nature'],trapHaste:['step','nature'],rangerSmoke:['blind','nature'],chokingSmoke:['blind','shadow'],rangerFury:['warcry','blood'],soulbreakCharge:['enchant','ice'],remnantCharge:['enchant','nature'],borrowedStats:['blessing','nature'],robbedStats:['broken','ice'],fear:['curse','shadow'],soulReap:['scythe','blood'],darkShroud:['armor','shadow'],soulFurnace:['bloodshield','blood'],demonWard:['curse','poison'],fortifiedMagic:['armor','ice'],fangBlood:['bleed','ice'],eternalMana:['mastery','ice'],goldBind:['chain','gold']});
const MELEE=new Set(['heavy','rend','cleave','breaker','hammer','bash','verdict','stab','assassinate','claw','fang']),SUPPORT=new Set(['melody','heal','armor','shield','bloodshield','counter','warcry','blessing','evade','step','enchant','mirage','iceArmor','mastery','precision','convert','howl','energy']);
const reduced=()=>!!root.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
function describe(skill,actor={}){let def=CATALOG[skill.id]||(skill.id==='attack'?VALE_BASIC[actor.foeType||actor.archetype]:null);if(skill.ownerId==='anastasia')def={style:skill.mindField?'shield':skill.mindCharm?'curse':skill.id==='anastasia-lock'?'chain':skill.id==='anastasia-veil'?'mirage':skill.id==='anastasia-push'?'gale':skill.activation==='passive'?'passive':'darkbolt',color:'#8ebaff'};if(skill.ownerId==='cynthia')def={style:skill.psychicForce?'gale':skill.psychicWire?'chain':skill.psychicSwap?'mirage':skill.activation==='passive'?'armor':skill.psychicPincer?'assassinate':'cleave',color:'#c5a5ff'};if(skill.ownerId==='fleurdelys')def={style:skill.returningBlade?'waterReflux':skill.tidalStep?'tidalDash':skill.revive?'heal':skill.element==='wind'?'gale':skill.activation==='passive'?'passive':'cleave',color:skill.element==='wind'?'#b7f2e2':'#6dcff3'};if(skill.ownerId==='bruno')def={style:skill.grapple?'chain':skill.challenge?'precision':skill.flank?'cleave':skill.hookCombo?'assassinate':skill.activation==='passive'?'passive':'stab',color:'#dfbf86'};if(skill.ownerId==='carlia')def={style:skill.id==='carlia-dissonance'?'sonicBurst':skill.id==='carlia-concerto'?'concerto':skill.id==='attack'?'musicBolt':'melody',color:skill.id==='carlia-serenity'?'#92e6b5':'#ebcd7c'};if(skill.ownerId==='wrathnar')def={style:{attack:'heavy','wrathnar-dance':'cleave','wrathnar-guard':'armor','wrathnar-blessing':'blessing','wrathnar-suppress':'chain','wrathnar-fate':'hammer','wrathnar-mastery':'passive'}[skill.id]||'heavy',color:'#e8c17a'};if(skill.ownerId==='robin')def={style:{attack:'cleave','robin-twin':'dagger','robin-step':'mirage','robin-darkblade':'assassinate','robin-hide':'evade','robin-dance':'daggerstorm','robin-deathblade':'passive'}[skill.id]||'dagger',color:'#f46783'};if(skill.ownerId==='zagreus')def={style:{attack:'cleave','zagreus-shock':'lightning','zagreus-armor':'armor','zagreus-windblade':'cleave','zagreus-rain':'healingRain','zagreus-storm':'stormVortex','zagreus-bloodline':'passive'}[skill.id]||'lightning',color:'#b598f3'};if(skill.ownerId==='sativa')def={style:{'attack':'darkbolt','sativa-poison':'firebolt','sativa-curse':'curse','sativa-vines':'chain','sativa-bind':'chain','sativa-parasite':'poison','sativa-dark':'passive'}[skill.id]||'arcane',color:'#69d9aa'};if(skill.ownerId==='samaira')def={style:{'samaira-shot':'piercing','samaira-rose':'precision','samaira-summon':'curse','samaira-slash':'cleave','samaira-burst':'fireball','samaira-agile':'passive'}[skill.id]||'arcane',color:'#77ebf1'};if(skill.dualAttack)def={style:actor.fxRanged?'arrow':'cleave',color:'#77ebf1'};if(actor.species==='soulHound')def={style:'claw',color:COLORS.shadow};if(!def&&skill.activation==='item')def={style:skill.healing?'heal':'energy',color:skill.healing?COLORS.heal:COLORS.energy};if(!def&&skill.id==='attack'){const role=actor.classId||actor.species||actor.archetype||actor.id;const v={flowerchomper:['fang','nature'],silverlion:['claw','steel'],monkey:['stone','steel'],venomCobra:['darkbolt','poison'],venomSpider:['darkbolt','poison'],venomScorpion:['claw','nature'],tombDigger:['heavy','steel'],tombMage:['arcane','energy'],tombBrawler:['hammer','shadow'],tombThief:['stab','steel'],tattankhamun:['heavy','gold'],tombMummy:['claw','steel'],caveApe:['heavy','steel'],caveBear:['claw','steel'],Fighter:['heavy','steel'],Paladin:['hammer','gold'],Rogue:['stab','steel'],Ranger:['arrow','nature'],Wizard:['arcane','ice'],Warlock:['darkbolt','shadow'],frontierThief:['stab','steel'],frontierInfantry:['heavy','steel'],frontierArcher:['arrow','steel'],leopard:['fang','blood'],bear:['claw','steel'],greatBear:['claw','steel'],bearCub:['claw','steel'],wolf:['fang','blood'],bat:['fang','blood'],bird:['claw','steel'],infected:['heavy','poison'],darkSorcerer:['darkbolt','shadow'],crocodile:['fang','poison'],lumberjack:['heavy','steel'],darktree:['darkbolt','nature'],guard:['heavy','steel'],archer:['arrow','nature'],mage:['arcane','shadow']}[role]||['heavy','steel'];def={style:v[0],color:COLORS[v[1]]};}def=COMPANION_FINAL[skill.id]||def||{style:skill.kind==='self'?'blessing':'arcane',color:COLORS.shadow};const casterFamily=Object.keys(CASTER_EXTRA).find(id=>skill.id?.startsWith(id.toLowerCase()+'-')||skill.id==='attack'&&actor.classId===id);const family=Object.keys(MARTIAL_EXTRA).find(id=>skill.id?.startsWith(id.toLowerCase()+'-')||skill.id==='attack'&&actor.classId===id);return {...def,...(casterFamily?{casterFamily,skillId:skill.id,variant:(GROUPS[casterFamily].findIndex(x=>x[0]===skill.id)+1)||0}:{}),...(family?{martialFamily:family,skillId:skill.id,variant:(GROUPS[family].findIndex(x=>x[0]===skill.id)+1)||0}:{}),passive:skill.activation==='passive',leap:!!skill.leap,radius:skill.radius||0,range:skill.range||0,width:skill.width||1,angle:skill.angle||Math.PI/3,shape:skill.shape||null,area:!!(skill.radius||skill.shape),self:skill.kind==='self'||skill.kind==='buff'||skill.activation==='item',ground:!!(skill.radius||skill.shape||['trap','zone'].includes(skill.kind))};}
function duration(def,phase){const ms=phase==='cast'?240:phase==='impact'?(['meteor','bloodmoon','quake'].includes(def.style)?760:520):def.style==='meteor'?500:def.style==='lightning'?170:MELEE.has(def.style)?280:SUPPORT.has(def.style)?300:420;return reduced()?Math.min(ms,110):ms;}
function entry(def,from,to,phase,now,speed=1){const point=(p,fallback)=>({x:Number.isFinite(p?.x)?p.x:Number.isFinite(fallback?.x)?fallback.x:0,y:Number.isFinite(p?.y)?p.y:Number.isFinite(fallback?.y)?fallback.y:0});return {...def,type:'skill-fx',phase,start:now,duration:duration(def,phase)/Math.max(.1,speed||1),a:point(from,to),b:point(to,from)};}
function statusDef(type,actor={}){if(type.startsWith('threat:'))type='threat';if(['waterMark','waterHarmony','lifeFlow','tidalForce'].includes(type))return {style:type==='lifeFlow'?'heal':type==='tidalForce'?'blessing':type==='waterHarmony'?'shield':'frost',color:'#7fdbea',radius:0,range:0,area:false,self:true,ground:false};const d=STATUS[type]||['arcane','white'];if(['electricShock','thunderArmor','stormStride','stormCollision'].includes(type))return {style:type==='thunderArmor'?'armor':type==='stormStride'?'step':'lightning',color:'#b598f3',radius:0,range:0,area:false,self:true,ground:false};return {style:type==='shield'&&actor.classId==='Warlock'?'bloodshield':type==='shield'&&actor.classId==='Paladin'?'shield':d[0],color:type==='shield'&&(actor.archetype==='mage'||actor.id==='mage')?COLORS.shadow:type==='shield'&&actor.classId==='Warlock'?COLORS.blood:type==='shield'&&actor.classId==='Paladin'?COLORS.gold:COLORS[d[1]],radius:0,range:0,width:1,angle:Math.PI/3,area:false,self:true,ground:false};}
function ring(g,x,y,r,color,width=2){g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.arc(x,y,Math.max(.1,r),0,TAU);g.stroke();}
function ellipse(g,x,y,rx,ry,color){g.fillStyle=color;g.beginPath();g.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),0,0,TAU);g.fill();}
function line(g,x1,y1,x2,y2,color,width=2){g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();}
function star(g,x,y,r,color,arms=4){g.fillStyle=color;g.beginPath();for(let i=0;i<arms*2;i++){const a=i*Math.PI/arms-Math.PI/2,rr=i%2?r*.28:r;i?g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr):g.moveTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}g.closePath();g.fill();}
function shard(g,x,y,r,color,angle=0){g.save();g.translate(x,y);g.rotate(angle);g.fillStyle=color;g.beginPath();g.moveTo(0,-r);g.lineTo(r*.38,0);g.lineTo(0,r*.65);g.lineTo(-r*.38,0);g.closePath();g.fill();g.restore();}
function arrow(g,x,y,angle,color,dagger=false){g.save();g.translate(x,y);g.rotate(angle);line(g,-22,0,7,0,dagger?'#8e8d8c':'#b99a67',dagger?3:2);g.fillStyle=color;g.beginPath();g.moveTo(15,0);g.lineTo(dagger?-2:4,-5);g.lineTo(dagger?-2:4,5);g.closePath();g.fill();if(!dagger){line(g,-17,0,-23,-5,color);line(g,-17,0,-23,5,color);}else line(g,-7,-6,-7,6,'#d8b07a',3);g.restore();}
function sigil(g,x,y,r,color,p=0){ring(g,x,y,r,color,1.5);ring(g,x,y,r*.76,color,1);for(let i=0;i<6;i++){const a=i*TAU/6+p;line(g,x+Math.cos(a)*r*.84,y+Math.sin(a)*r*.84,x+Math.cos(a)*r*1.1,y+Math.sin(a)*r*1.1,color,2);}}
function motes(g,x,y,r,p,color,n=14){for(let i=0;i<n;i++){const a=i*2.399963,z=.35+(i%5)/7,d=r*p*z;ellipse(g,x+Math.cos(a)*d,y+Math.sin(a)*d-p*(i%3)*7,1.4+(i%3),1.4+(i%3),color);}}
function shieldGlyph(g,x,y,r,color){g.strokeStyle=color;g.lineWidth=3;g.beginPath();g.moveTo(x-r*.7,y-r);g.lineTo(x+r*.7,y-r);g.lineTo(x+r*.6,y+r*.25);g.quadraticCurveTo(x,y+r*1.2,x-r*.6,y+r*.25);g.closePath();g.stroke();line(g,x,y-r*.65,x,y+r*.45,color,2);line(g,x-r*.38,y-r*.15,x+r*.38,y-r*.15,color,2);}
function glyph(g,style,x,y,r,color,p=0){g.save();if(['shield','bloodshield','armor','iceArmor'].includes(style)){shieldGlyph(g,x,y,r,color);if(style==='iceArmor')for(let i=0;i<6;i++)shard(g,x+Math.cos(i*TAU/6)*r,y+Math.sin(i*TAU/6)*r,7,color,i);if(style==='bloodshield')line(g,x-r*.3,y+r*.2,x+r*.35,y-r*.65,color,2);}else if(['heal','energy','convert','disease'].includes(style)){line(g,x-r*.5,y,x+r*.5,y,color,4);line(g,x,y-r*.5,x,y+r*.5,color,4);if(style==='disease')line(g,x-r*.7,y+r*.7,x+r*.7,y-r*.7,color,3);if(style==='convert')ring(g,x,y,r,color,2);}else if(['precision','blind'].includes(style)){g.strokeStyle=color;g.lineWidth=2;g.beginPath();g.moveTo(x-r,y);g.quadraticCurveTo(x,y-r*.9,x+r,y);g.quadraticCurveTo(x,y+r*.9,x-r,y);g.stroke();ring(g,x,y,r*.25,color,2);if(style==='blind')line(g,x-r,y+r*.7,x+r,y-r*.7,color,3);}else if(style==='silence'){ring(g,x,y,r,color);line(g,x-r*.7,y+r*.7,x+r*.7,y-r*.7,color,3);}else if(style==='counter'||style==='enchant'||style==='blessing'){line(g,x-r*.6,y+r*.6,x+r*.6,y-r*.6,color,3);line(g,x+r*.6,y+r*.6,x-r*.6,y-r*.6,color,3);star(g,x,y,r*.6,color);}else if(style==='step'||style==='slow'){for(let i=0;i<2;i++)ellipse(g,x+(i?1:-1)*r*.45,y+(i?-1:1)*r*.3,r*.25,r*.6,color);if(style==='slow')line(g,x-r,y+r,x+r,y+r,color,2);}else if(style==='broken'){line(g,x-r*.5,y-r,x-r*.1,y-r*.1,color,3);line(g,x-r*.1,y-r*.1,x-r*.5,y+r,color,3);line(g,x+r*.5,y-r,x+r*.1,y+r*.1,color,3);line(g,x+r*.1,y+r*.1,x+r*.5,y+r,color,3);}else if(style==='root'){for(let i=0;i<3;i++){g.strokeStyle=color;g.lineWidth=2;g.beginPath();g.moveTo(x-r+i*r,y+r*.6);g.bezierCurveTo(x-r+i*r-6,y-r,x-r+i*r+8,y-r*.8,x-r+i*r,y-r);g.stroke();}}else if(style==='freeze'){for(let i=0;i<6;i++){const a=i*TAU/6;line(g,x,y,x+Math.cos(a)*r,y+Math.sin(a)*r,color,2);}}else if(style==='stun'){for(let i=0;i<3;i++)star(g,x+Math.cos(p*TAU+i*TAU/3)*r,y+Math.sin(p*TAU+i*TAU/3)*r*.4,4,color);}else if(style==='bleed'||style==='burn'){shard(g,x,y,r,color,style==='bleed'?Math.PI:0);if(style==='burn')shard(g,x+5,y+3,r*.5,COLORS.gold,-.2);}else if(style==='poison'||style==='curse'){ring(g,x,y,r*.65,color,3);ellipse(g,x-r*.25,y-2,2,3,'#163025');ellipse(g,x+r*.25,y-2,2,3,'#163025');line(g,x-r*.3,y+r*.65,x+r*.3,y+r*.65,color,3);}else if(style==='mirage'||style==='evade'){for(let i=-1;i<=1;i++){g.globalAlpha=i===0?.8:.3;ellipse(g,x+i*10,y-r*.4,r*.3,r*.36,color);g.fillStyle=color;g.fillRect(x+i*10-r*.32,y,r*.64,r);}}else sigil(g,x,y,r,color,p);g.restore();}
function field(g,e,x,y,p,S){const r=(e.radius||1)*S,a=Math.atan2(e.b.y-e.a.y,e.b.x-e.a.x);g.save();g.globalAlpha*=Math.sin(Math.PI*clamp(p));g.strokeStyle=e.color;g.fillStyle=e.color+'20';g.lineWidth=2;
 if(e.shape){g.translate(e.a.x*S,e.a.y*S);g.rotate(a);const length=e.range*S;if(e.shape==='line'){g.fillRect(0,-e.width*S/2,length,e.width*S);g.strokeRect(0,-e.width*S/2,length,e.width*S);for(let i=0;i<8;i++){const xx=(i+p)*length/8;if(e.style==='volley')arrow(g,xx,Math.sin(i)*e.width*S*.3,0,e.color);else shard(g,xx,Math.sin(i*8)*e.width*S*.35,8+12*Math.sin(p*Math.PI),e.color,-.3);}}else{g.beginPath();g.moveTo(0,0);g.arc(0,0,length,-e.angle/2,e.angle/2);g.closePath();g.fill();g.stroke();for(let i=0;i<7;i++){const aa=-e.angle/2+e.angle*i/6;line(g,Math.cos(aa)*length*p*.35,Math.sin(aa)*length*p*.35,Math.cos(aa)*length*p,Math.sin(aa)*length*p,e.color,2);}}}
 else{ring(g,x,y,r*(.35+.65*p),e.color,3);ring(g,x,y,r,e.color,1);if(['frost','meteor','fireball','radiance','bloodmoon','eclipse','arcane'].includes(e.style)){g.beginPath();g.arc(x,y,r,0,TAU);g.fill();}for(let i=0;i<16;i++){const aa=i*TAU/16+.2*p,rr=['rain','tempest'].includes(e.style)?r*Math.sqrt((i+.5)/16)*(.7+.3*p):r*(.2+.7*p),xx=x+Math.cos(aa)*rr,yy=y+Math.sin(aa)*rr;if(['rain','tempest','daggerstorm'].includes(e.style))arrow(g,xx,e.style==='daggerstorm'?yy:yy-(1-p)*60,e.style==='daggerstorm'?aa:Math.PI*.65,e.color,e.style==='daggerstorm');else if(['cleave','harvest'].includes(e.style)){g.strokeStyle=e.color;g.lineWidth=4;g.beginPath();g.arc(x,y,rr,aa,aa+.27);g.stroke();}else if(e.style==='frost')shard(g,xx,yy,7+8*p,e.color,aa);else if(e.style==='bloodmoon'||e.style==='eclipse'){if(i<8)line(g,xx,yy-45*(1-p),xx,yy,e.color,3);}else if(e.style==='poison'){ellipse(g,xx,yy,4+6*p,3+4*p,e.color);}else star(g,xx,yy,3+3*p,e.color);}
 if(e.style==='radiance'||e.style==='bloodmoon'||e.style==='eclipse'){const yy=y-r*.38;ring(g,x,yy,r*.25,e.color,4);if(e.style==='bloodmoon'){g.fillStyle=e.color;g.beginPath();g.arc(x,yy,r*.24,0,TAU);g.fill();ellipse(g,x+r*.1,yy-r*.07,r*.22,r*.23,'#302235');}}}g.restore();}
function stormField(g,e,p,S){const dx=e.b.x-e.a.x,dy=e.b.y-e.a.y,angle=Math.atan2(dy,dx),length=e.range*S,t=clamp(p),x=e.a.x*S+Math.cos(angle)*length*t,y=e.a.y*S+Math.sin(angle)*length*t,r=e.width*S*.48;g.save();g.globalAlpha*=Math.sin(Math.PI*t);g.shadowColor=e.color;g.shadowBlur=12;for(let i=0;i<9;i++){const z=i/8,rx=r*(1-.65*z),yy=y-z*70;g.strokeStyle=i%2?e.color:'#e7dcff';g.lineWidth=i%2?2:1;g.beginPath();g.ellipse(x+Math.sin(t*20+i)*3,yy,rx,rx*.32,t*4+z,0,TAU);g.stroke();}for(let i=0;i<11;i++){const a=i*2.399+t*14,rr=r*(.4+.6*(i%3)/2);shard(g,x+Math.cos(a)*rr,y-15-(i%5)*10,3,e.color,a);}g.restore();}
function healingRain(g,e,p,S){const x=e.b.x*S,y=e.b.y*S,r=e.radius*S;g.save();g.globalAlpha*=Math.sin(Math.PI*clamp(p));g.shadowColor='#9cbbff';g.shadowBlur=7;for(let i=0;i<30;i++){const a=i*2.399,rr=r*Math.sqrt((i+.5)/30),xx=x+Math.cos(a)*rr,yy=y+Math.sin(a)*rr*.65,z=((p*2+i*.137)%1);line(g,xx,yy-100+z*100,xx-2,yy-90+z*100,i%3?'#aebfff':'#9ce7bf',1.3);if(z>.7){g.strokeStyle='#92d6be';g.lineWidth=1;g.beginPath();g.ellipse(xx,yy,(z-.7)*22,(z-.7)*8,0,0,TAU);g.stroke();}}g.strokeStyle='#9fdec1';g.lineWidth=2;g.beginPath();g.ellipse(x,y,r,r*.65,0,0,TAU);g.stroke();g.restore();}
function refluxFX(g,e,p,S){e={...e,color:p<.5?'#62c9ff':'#b9f3dc'};const dx=e.b.x-e.a.x,dy=e.b.y-e.a.y,d=Math.hypot(dx,dy)||1,travel=p<.5?p*2:2-p*2,x=(e.a.x+dx/d*e.range*travel)*S,y=(e.a.y+dy/d*e.range*travel)*S-25,a=Math.atan2(dy,dx);g.save();g.globalAlpha*=Math.sin(p*Math.PI);g.shadowBlur=12;g.shadowColor=e.color;for(let i=0;i<3;i++){g.strokeStyle=i?'#dcfcff':e.color;g.lineWidth=i?1.5:4;g.beginPath();g.ellipse(x,y,19-i*3,31-i*3,a+p*12,0,Math.PI*1.65);g.stroke();}shard(g,x,y,23,'#d8f8ff',a+Math.PI/2);for(let i=0;i<10;i++){const t=Math.max(0,travel-i*.022);ellipse(g,(e.a.x+dx/d*e.range*t)*S,(e.a.y+dy/d*e.range*t)*S-25+Math.sin(i+p*20)*7,2.5,2.5,e.color);}g.restore();}
function renderBase(g,e,progress,S=60){let p=clamp(progress);const ax=e.a.x*S,ay=e.a.y*S-33,bx=e.b.x*S,by=e.b.y*S-(e.ground?0:30),color=e.color,angle=Math.atan2(by-ay,bx-ax);g.save();g.lineCap='round';g.lineJoin='round';g.shadowColor=color;g.shadowBlur=10;
 if(reduced()){g.globalAlpha=.6*(1-p*.5);glyph(g,e.style,e.phase==='cast'?ax:bx,e.phase==='cast'?ay:by,17,color);g.restore();return;}
 if(e.phase==='cast'){g.globalAlpha=Math.sin(Math.PI*p);sigil(g,ax,e.a.y*S,20+7*p,color,p);motes(g,ax,ay,25,p,color,7);if(e.area){g.globalAlpha*=.45;if(e.shape)field(g,e,bx,by,p,S);else ring(g,bx,e.b.y*S,Math.max(8,e.radius*S),color,1);}}
 else if(e.phase==='transit'&&e.leap){g.globalAlpha=Math.sin(p*Math.PI)*.5;ring(g,ax,ay,12+p*15,color,2);motes(g,bx,by,28,p,color,6);}
 else if(e.phase==='transit'&&e.style==='tidalDash'){g.globalAlpha=Math.sin(p*Math.PI)*.85;line(g,ax,ay,ax+(bx-ax)*p,ay+(by-ay)*p,'#71d9ff',5);for(let i=0;i<8;i++){const t=clamp(p-i*.045);ellipse(g,ax+(bx-ax)*t,ay+(by-ay)*t+Math.sin(t*16+i)*6,4,2,'#b9efff');}ring(g,bx,by,10+12*p,'#b9f3dc',2);}
 else if(e.phase==='transit'){g.globalAlpha=(1-p)*.65;const x=ax+(bx-ax)*p,y=ay+(by-ay)*p;for(let i=0;i<4;i++){const t=clamp(p-i*.12);glyph(g,e.style==='radiance'?'blessing':'mirage',ax+(bx-ax)*t,ay+(by-ay)*t,14,color);}line(g,ax,ay,x,y,color,2);}
 else if(e.phase==='siphon'){for(let i=0;i<5;i++){const t=clamp(p-i*.08),x=ax+(bx-ax)*t,y=ay+(by-ay)*t-Math.sin(t*Math.PI)*25;ellipse(g,x,y,3+(i%2),3+(i%2),i===0?COLORS.white:color);}}
 else if(e.phase==='travel'){
 if(e.style==='waterReflux'){refluxFX(g,e,p,S);}else if(e.style==='stormVortex'){stormField(g,e,p,S);}else if(e.style==='healingRain'){healingRain(g,e,p,S);}else if(e.shape){field(g,e,bx,by,p,S);}else if(e.style==='meteor'){const x=bx+(1-p)*150,y=by-(1-p)*420;line(g,x+50,y-120,x,y,color,15);ellipse(g,x,y,17,21,COLORS.gold);motes(g,x,y,45,1-p,color,11);}
 else if(['rain','tempest','daggerstorm','frost','cleave','harvest','radiance','bloodmoon','eclipse'].includes(e.style)&&e.area)field(g,e,bx,by,p,S);
 else if(MELEE.has(e.style)){g.globalAlpha=Math.sin(p*Math.PI);g.translate(bx,by);g.rotate(angle);if(e.style==='fang'||e.style==='claw'){for(let i=-1;i<=1;i++){line(g,-15+i*8,-22,10+i*8,22,color,3);}}else if(['hammer','bash','verdict'].includes(e.style)){shieldGlyph(g,Math.sin(p*Math.PI)*10,0,20,color);line(g,-35*(1-p),-25,0,10,color,5);}else{for(let i=0;i<(e.style==='stab'||e.style==='assassinate'?2:1);i++){g.strokeStyle=color;g.lineWidth=e.style==='heavy'?7:4;g.beginPath();g.arc(0,i*9,27+i*5,-1.7+p*.7,1.4+p*.7);g.stroke();}if(e.style==='breaker'||e.style==='rend')motes(g,0,0,40,p,color,10);}}
 else if(SUPPORT.has(e.style)){g.globalAlpha=Math.sin(p*Math.PI);ring(g,bx,by,18+18*p,color);if(['howl','warcry'].includes(e.style)){ring(g,bx,by,12+50*p,color,2);ring(g,bx,by,6+35*p,color,1);}glyph(g,e.style,bx,by,17+5*p,color,p);motes(g,bx,by,42,p,color,9);}
 else if(e.style==='holybeam'){g.globalAlpha=Math.sin(p*Math.PI);line(g,bx,by-180,bx,by,color,12);line(g,bx-9,by-120,bx-9,by+4,COLORS.white,2);line(g,bx+9,by-140,bx+9,by+4,COLORS.white,2);sigil(g,bx,by+20,25,color,p);}
 else if(e.style==='lightning'){g.shadowBlur=18;for(let branch=0;branch<(e.style==='lightning'?2:1);branch++){g.strokeStyle=branch?COLORS.white:color;g.lineWidth=branch?2:5;g.beginPath();g.moveTo(ax,ay);for(let i=1;i<=9;i++){const t=i/9,offset=i===9?0:(i%2?1:-1)*(10+Math.sin(i*3+p*16+branch)*5);g.lineTo(ax+(bx-ax)*t-Math.sin(angle)*offset,ay+(by-ay)*t+Math.cos(angle)*offset);}g.stroke();}}
 else if(['banana','stone'].includes(e.style)){const x=ax+(bx-ax)*p,y=ay+(by-ay)*p-Math.sin(p*Math.PI)*28;g.save();g.translate(x,y);g.rotate(p*TAU*2);g.shadowBlur=4;g.strokeStyle=e.style==='banana'?'#785d2d':'#4d6262';g.fillStyle=e.style==='banana'?'#f8d96e':'#aebdb4';g.lineWidth=1.5;g.beginPath();if(e.style==='banana'){g.moveTo(-13,-8);g.bezierCurveTo(-7,7,7,12,14,-6);g.bezierCurveTo(12,16,-8,20,-13,-8);g.closePath();}else{g.moveTo(-9,-4);g.lineTo(-3,-10);g.lineTo(8,-7);g.lineTo(11,3);g.lineTo(2,9);g.lineTo(-9,5);g.closePath();}g.fill();g.stroke();g.restore();}
 else{const x=ax+(bx-ax)*p,y=ay+(by-ay)*p;line(g,x-Math.cos(angle)*40,y-Math.sin(angle)*40,x,y,color,['arrow','piercing','dagger','explosiveArrow'].includes(e.style)?2:7);if(e.style==='snare'||e.style==='thorns'){g.save();g.translate(x,y);g.rotate(p*TAU);if(e.style==='snare'){ring(g,0,0,11,color,3);for(let i=0;i<5;i++)shard(g,-10+i*5,-5,5,color);}else for(let i=0;i<6;i++)shard(g,Math.cos(i)*10,Math.sin(i)*10,8,color,i);g.restore();}else if(['arrow','piercing','dagger','explosiveArrow'].includes(e.style)){arrow(g,x,y,angle,color,e.style==='dagger');if(e.style==='piercing')line(g,x-Math.cos(angle)*65,y-Math.sin(angle)*65,x,y,COLORS.white,1);}else if(e.style==='chain'){for(let i=0;i<12;i++){const t=p*i/12;g.strokeStyle=color;g.lineWidth=2;g.beginPath();g.ellipse(ax+(bx-ax)*t,ay+(by-ay)*t,5,3,angle,0,TAU);g.stroke();}shard(g,x,y,10,COLORS.white,angle);}else if(e.style==='scythe'){g.strokeStyle=color;g.lineWidth=5;g.beginPath();g.arc(x,y,22,angle-1.6,angle+1.6);g.stroke();}else{motes(g,x,y,27,1-p,color,7);ellipse(g,x,y,e.style==='fireball'?13:7,e.style==='fireball'?13:7,color);ellipse(g,x-1,y-1,4,4,COLORS.white);}}}
 else{g.globalAlpha=1-p;if(e.style==='healingRain')healingRain(g,e,p,S);else if(e.style==='stormVortex')stormField(g,e,p,S);else if(e.area)field(g,e,bx,e.b.y*S,p,S);else{ring(g,bx,by,8+30*p,color,2.5);motes(g,bx,by,55,p,color,13);if(e.style==='frost'||e.style==='iceArmor')for(let i=0;i<7;i++)shard(g,bx+Math.cos(i)*30*p,by+Math.sin(i)*30*p,9*(1-p)+2,color,i);else if(SUPPORT.has(e.style)||e.status)glyph(g,e.style,bx,by-8*p,16,color,p);else if(['firebolt','fireball','darkbolt','curse'].includes(e.style)){for(let i=0;i<8;i++)shard(g,bx+Math.cos(i)*25*p,by+Math.sin(i)*25*p,10*(1-p),color,i);}else star(g,bx,by,14*(1-p)+2,COLORS.white);}}g.restore();}
// Textured light, vapour and debris sit over the deterministic geometry above.
function light(g,x,y,r,color,alpha=1){const gradient=g.createRadialGradient(x,y,0,x,y,r);if(!gradient?.addColorStop)return;gradient.addColorStop(0,color+'99');gradient.addColorStop(.3,color+'35');gradient.addColorStop(1,color+'00');g.save();g.globalAlpha*=alpha;g.globalCompositeOperation='screen';g.fillStyle=gradient;g.fillRect(x-r,y-r,r*2,r*2);g.restore();}
const FIRE=new Set(['firebolt','fireball','meteor','explosiveArrow']),ICE=new Set(['frost','iceArmor','freeze']),DARK=new Set(['darkbolt','curse','bloodmoon','bloodshield','eclipse','drain','scythe','harvest','chain','mirage','assassinate']);
function cinematic(g,e,p,S){const art=root.RemnantActors;if(!art?.texture('effects')||reduced())return;const ax=e.a.x*S,ay=e.a.y*S-38,bx=e.b.x*S,by=e.b.y*S-(e.ground?0:34),color=e.color,a=Math.atan2(by-ay,bx-ax),pulse=Math.sin(p*Math.PI),physical=MELEE.has(e.style)||['arrow','piercing','dagger','rain','volley','daggerstorm'].includes(e.style),fire=FIRE.has(e.style),ice=ICE.has(e.style),dark=DARK.has(e.style),support=SUPPORT.has(e.style),size=e.area?Math.max(48,(e.radius||e.range*.45||1)*S*1.6):70;
 g.save();g.shadowBlur=0;g.lineCap='round';
 if(e.phase==='cast'){
  light(g,ax,ay,42,color,pulse*.65);g.globalCompositeOperation='screen';art.fxTexture(g,support?14:dark?15:ice?4:fire?0:12,ax+(e.b.x-e.a.x)*2,ay-2,32+18*p,pulse*.55,-p*.4);
 }else if(e.phase==='travel'){
  if(!e.area&&!support&&!MELEE.has(e.style)&&e.style!=='holybeam'){
   const t=1-Math.pow(1-p,1.08),x=ax+(bx-ax)*t,y=ay+(by-ay)*t;
   light(g,x,y,fire?46:28,color,.7);g.globalCompositeOperation='screen';
   if(fire||ice||dark||e.style==='lightning'){
    const index=fire?1:ice?5:dark?15:13;
    for(let i=4;i>=0;i--){const tt=clamp(t-i*.035),xx=ax+(bx-ax)*tt,yy=ay+(by-ay)*tt;art.fxTexture(g,index,xx,yy,fire?32+i*2:23+i*2,(1-i/5)*.7,a+Math.PI/2+i*.35);}
   }
  }else if(e.style==='meteor'){
   const x=bx+(1-p)*150,y=by-(1-p)*420;g.globalCompositeOperation='screen';art.fxTexture(g,1,x,y,95,.9,a+p);art.fxTexture(g,3,x+30,y-70,110,.55,p);
  }else if(e.area&&(fire||ice||dark)){
   g.globalCompositeOperation='screen';const n=8;for(let i=0;i<n;i++){const angle=i*TAU/n,r=(e.radius||1)*S*.65*Math.sqrt((i+1)/n);art.fxTexture(g,fire?1:ice?5:15,bx+Math.cos(angle)*r,by+Math.sin(angle)*r*.7,44,pulse*.38,angle+p);}
  }
 }else if(e.phase==='impact'){
  const fade=Math.pow(1-p,1.2),index=fire?Math.min(3,Math.floor(p*4)):ice?4+Math.min(3,Math.floor(p*4)):dark?15:e.style==='lightning'?13:support?14:12;
  // Dust uses normal compositing; magic uses light blending only within this pass.
  if(physical||['quake','meteor','breaker','radiance'].includes(e.style)){art.fxTexture(g,8+Math.min(3,Math.floor(p*4)),bx,e.b.y*S-4,Math.min(150,size)*(1+.4*p),fade*.48,p*.3);}
  if(fire||ice||dark||support||e.style==='lightning'||physical){g.globalCompositeOperation='screen';art.fxTexture(g,index,bx,by,size*(.65+.5*p),fade*(e.area?.66:.88),e.style==='lightning'?0:p*.25);light(g,bx,by,size*.75,color,fade*.5);}
  if(physical){g.globalCompositeOperation='source-over';for(let i=0;i<9;i++){const theta=a+(i-4)*.24,r=(14+i%3*8)*p,xx=bx+Math.cos(theta)*r,yy=by+Math.sin(theta)*r+p*p*22;g.globalAlpha=fade*.8;line(g,xx,yy,xx-Math.cos(theta)*5*(1-p),yy-Math.sin(theta)*5*(1-p),i%2?'#efd6a3':'#b3aca0',1.2);}}
 }else if(e.phase==='siphon'){
  g.globalCompositeOperation='screen';for(let i=0;i<3;i++){const t=clamp(p-i*.1);art.fxTexture(g,15,ax+(bx-ax)*t,ay+(by-ay)*t-Math.sin(t*Math.PI)*25,23,(1-i/3)*.55,t*2);}
 }else if(e.phase==='transit'){art.fxTexture(g,10,ax,e.a.y*S,50,(1-p)*.3);art.fxTexture(g,10,bx,e.b.y*S,50,p*.3);}
 g.restore();
}
function companionFX(g,e,p,S){
 if(!e.cue||reduced())return;
 const ax=e.a.x*S,ay=e.a.y*S-32,bx=e.b.x*S,by=e.b.y*S-(e.ground?0:32);
 const dx=bx-ax,dy=by-ay,x=ax+dx*p,y=ay+dy*p,a=Math.atan2(dy,dx),pulse=Math.sin(p*Math.PI);
 g.save();g.globalAlpha=pulse;g.shadowColor=e.color;g.shadowBlur=12;
 switch(e.cue){
  case 'mirror':
   for(let i=0;i<6;i++){const angle=i*TAU/6+p;shard(g,bx+Math.cos(angle)*(12+22*p),by+Math.sin(angle)*(12+22*p),11-p*3,e.color,angle);}
   star(g,bx,by,17*pulse,'#e7cdff',4);
   break;
  case 'rope':
   if(e.phase==='transit'){
    line(g,ax,ay,bx,by,'#af8651',4);
    line(g,ax,ay,bx,by,'#ffe5b8',1.5);
    ring(g,bx,by+25,14,e.color,2);
    motes(g,x,y,30,p,e.color,9);
   }else star(g,bx,by,22*pulse,e.color,4);
   break;
  case 'song':
   for(let i=0;i<5;i++){
    const t=clamp(p-i*.11);ring(g,ax+dx*t,ay+dy*t+Math.sin(t*TAU)*18,3+i*.55,i%2?'#9ff4bc':e.color,2);
   }
   ellipse(g,bx,by+27,24+14*p,6+4*p,'#ffe0a455');
   break;
  case 'sever':
   if(e.phase!=='cast'){
    const width=e.width*S/2;
    g.save();g.translate(ax,e.a.y*S);g.rotate(Math.atan2(e.b.y-e.a.y,e.b.x-e.a.x));
    for(const side of [-1,1])line(g,0,side*width,e.range*S*p,side*width,side<0?'#88ceff':e.color,2.5);
    line(g,0,0,e.range*S*p,0,'#ede7ff',4);
    g.restore();
   }
   break;
  case 'surf':
   if(e.phase!=='cast'){
    const radius=e.range*S*(.45+.55*p);
    for(let i=0;i<3;i++){g.strokeStyle=i%2?'#b9fff1':'#62d1ff';g.lineWidth=4-i;g.beginPath();g.arc(ax,e.a.y*S,radius-i*6,a-e.angle/2,a+e.angle/2);g.stroke();}
   }
   break;
  case 'seal':
   ring(g,bx,by,17+11*p,e.color,2);
   g.save();g.translate(bx,by);g.rotate(e.waveIndex%2?-1.0:.95);line(g,-32,0,32,0,'#ffb1b6',4);g.restore();
   break;
  case 'hunt':
   if(e.phase==='travel'){
    ellipse(g,x,y,9,5,'#d6fcff');
    line(g,x-Math.cos(a)*29,y-Math.sin(a)*29,x,y,e.color,5);
   }else motes(g,bx,by,43,p,e.color,12);
   break;
  case 'pounce':
   for(const side of [-1,1]){g.strokeStyle=side<0?'#d7bfff':'#87ebff';g.lineWidth=3.5;g.beginPath();g.arc(bx,by+side*11,23,a+side*.5,a+Math.PI+side*.5);g.stroke();}
   break;
  case 'spores':
   for(let i=0;i<12;i++){const t=clamp(p-i*.06),r=2+(i%3);ellipse(g,ax+dx*t+Math.sin(i*4.4)*p*20,ay+dy*t+Math.cos(i*3.5)*p*20,r,r,i%2?e.color:'#b0ff8a');}
   break;
  case 'oath':
   line(g,ax,ay,bx,by,e.color,3);
   shieldGlyph(g,x,y,10+8*p,e.color);
   break;
  case 'storm':
   if(e.radius){ring(g,bx,e.b.y*S,e.radius*S,e.color,2+4*pulse);motes(g,bx,e.b.y*S,e.radius*S,p,'#eeecff',18);}
   else star(g,bx,by,24*pulse,'#ece0ff',5);
   break;
 }
 g.restore();
}
function companionFields(g,actors,now,S){
 const byId=new Map(actors.map(unit=>[unit.id,unit])),phase=reduced()?0:now/1300;
 g.save();
 for(const unit of actors){
  if(unit.hp<=0)continue;
  const field=unit.buffs?.stormRing;
  if(field){
   const x=field.x*S,y=field.y*S,r=field.radius*S;
   ellipse(g,x,y,r,r,'#32235a30');ring(g,x,y,r,'#bfaffb',2);
   g.strokeStyle='#f1d6ff';g.lineWidth=1.6;
   for(let i=0;i<10;i++){
    const a=i*TAU/10+phase;
    g.beginPath();g.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r);
    g.lineTo(x+Math.cos(a+.035)*(r-6),y+Math.sin(a+.035)*(r-6));
    g.lineTo(x+Math.cos(a+.065)*(r+4),y+Math.sin(a+.065)*(r+4));g.stroke();
   }
  }
  for(const [type,color] of [['lifelineSong','#d1f8a866'],['vanguardOath','#ffdc9066']]){
   const link=unit.buffs?.[type],owner=link&&byId.get(link.sourceId);
   if(owner?.hp>0&&(type==='lifelineSong'||Math.hypot(unit.x-owner.x,unit.y-owner.y)<=link.range)){
    g.setLineDash([5,6]);g.lineDashOffset=-phase*8;line(g,unit.x*S,unit.y*S-15,owner.x*S,owner.y*S-15,color,1.5);g.setLineDash([]);
   }
  }
 }
 g.restore();
}
function webFX(g,e,p,S){
 const ax=e.a.x*S,ay=e.a.y*S-22,bx=e.b.x*S,by=e.b.y*S-14;
 g.save();g.globalAlpha*=1-p*.65;
 if(e.phase==='travel'||e.phase==='transit'){
  const x=ax+(bx-ax)*p,y=ay+(by-ay)*p;
  for(const offset of [-4,0,4])line(g,ax,ay+offset,x,y+offset*.5,e.color,1.4);
  ring(g,x,y,4+p*7,e.color,1.7);
 }else{
  const x=e.phase==='cast'?ax:bx,y=e.phase==='cast'?ay:by,r=(e.phase==='cast'?12:24)*(.28+p*.72);
  g.strokeStyle=e.color;g.lineWidth=1.5;g.beginPath();
  for(let i=0;i<6;i++){const a=i*TAU/6;g.moveTo(x,y);g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r*.63);}
  for(const scale of [.45,.72,1]){
   g.moveTo(x+r*scale,y);
   for(let i=1;i<=6;i++){const a=i*TAU/6;g.lineTo(x+Math.cos(a)*r*scale,y+Math.sin(a)*r*scale*.63);}
  }
  g.stroke();
 }
 g.restore();
}
function valeFX(g,e,p,S){
 if(!e.valeLook||reduced())return;
 const {color,phase,a,b}=e,pulse=Math.sin(p*Math.PI),aa=Math.atan2(b.y-a.y,b.x-a.x);
 const x=(phase==='cast'?a.x:b.x)*S,y=(phase==='cast'?a.y:b.y)*S;
 g.save();g.strokeStyle=color;g.fillStyle=color;g.shadowColor=color;g.shadowBlur=8;g.globalAlpha*=pulse*.74;
 if(e.valeLook==='feathers'){
  const radius=(e.radius||.58)*S;
  for(let i=0;i<8;i++){
   const turn=i*TAU/8+p*.4,r=radius*(.29+p*.66),px=x+Math.cos(turn)*r,py=y+Math.sin(turn)*r*.55-42*(1-p);
   shard(g,px,py,6+i%3,color,turn);
   if(i%2===0)line(g,px-4,py-13,px,py-2,'#e7fdff',1.3);
  }
 }else if(e.valeLook==='fan'&&phase!=='cast'){
  g.translate(a.x*S,a.y*S);g.rotate(aa);g.lineWidth=3;
  for(const offset of [.2,.45,.7]){
   g.beginPath();g.arc(0,0,e.range*S*(offset+p*.28),-e.angle/2,e.angle/2);g.stroke();
  }
 }else if(e.valeLook==='shell'){
  const radius=18+13*p;
  for(let side=0;side<6;side++){
   const angle=side*TAU/6+p*.16;
   const fromX=x+Math.cos(angle)*radius,fromY=y-27+Math.sin(angle)*radius*.86;
   const toX=x+Math.cos(angle+TAU/6)*radius,toY=y-27+Math.sin(angle+TAU/6)*radius*.86;
   line(g,fromX,fromY,toX,toY,color,1.5);
  }
 }else if(phase!=='cast'){
  g.translate(x,y-17);g.rotate(aa);
  for(let i=-1;i<=1;i++){
   g.beginPath();g.moveTo(-28+p*9,i*9-14);g.quadraticCurveTo(-1,i*9-24,18+p*13,i*9+9);g.lineWidth=2.2;g.stroke();
  }
 }
 g.restore();
}
function render(g,e,progress,S=60){if(e.style==='web'){webFX(g,e,clamp(progress),S);return;}renderBase(g,e,progress,S);valeFX(g,e,clamp(progress),S);cinematic(g,e,clamp(progress),S);musicalFX(g,e,clamp(progress),S);martialFX(g,e,clamp(progress),S);casterFX(g,e,clamp(progress),S);companionFX(g,e,clamp(progress),S);}

function pose(unit,now,S=60){const dodge=Number.isFinite(unit.fxDodge)?clamp((now-unit.fxDodge)/260):0;if(dodge&&dodge<1)return {x:Math.sin(dodge*Math.PI)*11,y:0};const e=unit.fxCast;if(!e)return {x:0,y:0};const p=(now-e.start)/e.duration;if(p<0||p>1||reduced())return {x:0,y:0};const a=Math.atan2(e.point.y-unit.y,e.point.x-unit.x),n=Math.sin(p*Math.PI)*(MELEE.has(e.style)?7:3);return {x:Math.cos(a)*n,y:Math.sin(a)*n-(SUPPORT.has(e.style)?2:0)};}
function actor(g,unit,now,S=60){if(unit.hp<=0)return;const x=unit.x*S,y=unit.y*S,phase=reduced()?0:now/1300;g.save();g.shadowBlur=6;for(const [id,e]of Object.entries(unit.buffs||{})){if(id==='shield'&&!(unit.shield>0))continue;const def=statusDef(e.type||id,unit);g.shadowColor=def.color;g.globalAlpha=.27+.12*Math.sin(phase*2);if(['shield','iceArmor','armorWard','damageWard','endurance'].includes(id)){g.strokeStyle=def.color;g.lineWidth=id==='shield'?2:1;g.beginPath();g.ellipse(x,y-28,31,40,0,0,TAU);g.stroke();if(id==='iceArmor')for(let i=0;i<5;i++)shard(g,x+Math.cos(i*TAU/5+phase*.2)*32,y-28+Math.sin(i*TAU/5+phase*.2)*39,6,def.color,i);}else if(id==='mirage'||id==='evasionBuff'){g.globalAlpha=.16;glyph(g,'mirage',x,y-35,14,def.color,phase);}else if(id==='regen'){for(let i=0;i<3;i++){const a=i*TAU/3+phase;ellipse(g,x+Math.cos(a)*23,y-22+Math.sin(a)*12,2,3,def.color);}}else if(id==='nextMove'){sigil(g,x,y,23,def.color,phase*.3);}else{g.globalAlpha=.38;glyph(g,def.style,x+28,y-32,8,def.color,phase);}}
 const states=Object.entries(unit.statuses||{});for(let i=0;i<states.length;i++){const [id,e]=states[i],def=statusDef(e.type||id,unit);g.shadowColor=def.color;g.globalAlpha=.65;if(id==='waterMark'){g.globalAlpha=.5;sigil(g,x,y-3,17,'#6edbff',phase*.5);}else if(id==='burn'){for(let n=0;n<4;n++)shard(g,x-17+n*11,y-4-Math.sin(phase*5+n)*3,8+3*Math.sin(phase*7+n),def.color,-.1);}else if(id==='root'||id==='entangle'){glyph(g,'root',x,y-6,24,def.color,phase);}else if(id==='freeze'){g.globalAlpha=.35;g.fillStyle=def.color;g.beginPath();g.moveTo(x-25,y+3);g.lineTo(x-20,y-45);g.lineTo(x,y-63);g.lineTo(x+24,y-40);g.lineTo(x+26,y+3);g.closePath();g.fill();}else if(id==='goldBind'){g.globalAlpha=.6;for(let k=0;k<5;k++){const a=k*TAU/5+phase*.15;line(g,x+Math.cos(a)*27,y-3,x+Math.cos(a)*27,y-65,def.color,1.5);}sigil(g,x,y-3,28,def.color,phase*.1);ring(g,x,y-40,24,def.color,2);}else if(id==='fear'){for(let k=0;k<3;k++){const a=k*TAU/3+phase;glyph(g,'curse',x+Math.cos(a)*22,y-75+Math.sin(a)*5,6,def.color,phase);}}else if(id==='stun'){glyph(g,'stun',x,y-82,14,def.color,phase%1);}else if(i<4){glyph(g,def.style,x+33+(i%2)*17,y-53-Math.floor(i/2)*18,7,def.color,phase);}}
 g.restore();}
function ground(g,object,now,S=60){const def=describe(object.skill),x=object.x*S,y=object.y*S,r=object.radius*S,p=reduced()?0:now/1600;g.save();g.globalAlpha=.7;g.shadowColor=def.color;g.shadowBlur=5;if(object.visited){g.fillStyle=COLORS.poison+'28';g.beginPath();g.arc(x,y,r,0,TAU);g.fill();ring(g,x,y,r,COLORS.poison,1.5);for(let i=0;i<10;i++){const a=i*2.4,rr=(.2+(i%4)*.2)*r;ellipse(g,x+Math.cos(a+p*.1)*rr,y+Math.sin(a+p*.1)*rr,3+Math.sin(p+i)*1.5,3,COLORS.poison);}}else{ring(g,x,y,r,def.color,1);if(def.style==='snare'){for(let side of [-1,1]){g.strokeStyle=COLORS.steel;g.lineWidth=3;g.beginPath();g.arc(x,y,19,side<0?Math.PI:0,side<0?TAU:Math.PI);g.stroke();for(let i=0;i<5;i++)shard(g,x-16+i*8,y+side*12,6,COLORS.steel,side<0?0:Math.PI);}}else for(let i=0;i<9;i++){const a=i*TAU/9;shard(g,x+Math.cos(a)*19,y+Math.sin(a)*19,9,COLORS.nature,a);}}g.restore();}
function musicalFX(g,e,p,S){if(!['musicBolt','sonicBurst','concerto','melody'].includes(e.style))return;const area=e.area,travel=e.phase==='travel',cast=e.phase==='cast',x=cast?e.a.x*S:travel&&!area?e.a.x*S+(e.b.x-e.a.x)*S*p:e.b.x*S,y=cast?e.a.y*S-40:area?e.b.y*S:travel?(e.a.y+(e.b.y-e.a.y)*p)*S-40:e.b.y*S-40;g.save();g.globalAlpha*=Math.sin(Math.PI*clamp(p));g.strokeStyle=e.color;g.fillStyle=e.color;g.lineWidth=2;const radius=area?Math.max(22,e.radius*S):25;for(let i=0;i<(area?10:4);i++){const a=i*TAU/(area?10:4)+p*.8,rr=radius*(.35+.65*p),xx=x+Math.cos(a)*rr,yy=y+Math.sin(a)*rr*.65;ellipse(g,xx-3,yy+5,4,2.6,e.color);line(g,xx,yy+4,xx,yy-9,e.color,2);line(g,xx,yy-9,xx+6,yy-6,e.color,2);}for(let i=0;i<3;i++){g.globalAlpha*=.8;ring(g,x,y,radius*(.2+.8*((p+i/3)%1)),i%2?'#9be0b8':e.color,2);}g.restore();}


function martialFX(g,e,p,S){if(!e.martialFamily||e.passive||reduced())return;const ax=e.a.x*S,ay=e.a.y*S-32,bx=e.b.x*S,by=e.b.y*S-(e.ground?0:32),pulse=Math.sin(p*Math.PI),fade=1-p,variant=e.variant||0,angle=Math.atan2(by-ay,bx-ax),gold=e.martialFamily==='Paladin',rogue=e.martialFamily==='Rogue',support=SUPPORT.has(e.style),radius=Math.max(14,(e.radius||1)*S),x=e.phase==='cast'?ax:bx,y=e.phase==='cast'?ay:by;g.save();g.lineCap='round';g.lineJoin='round';g.shadowBlur=8;g.shadowColor=e.color;g.globalAlpha=pulse*.8;
 if(e.phase==='cast'){if(gold){for(let i=0;i<6;i++){const a=i*TAU/6+p*.4;line(g,ax+Math.cos(a)*17,ay+Math.sin(a)*17,ax+Math.cos(a)*22,ay+Math.sin(a)*22,'#fff1c8',1.5);}}else if(rogue){for(let i=0;i<3;i++)line(g,ax-16-i*4,ay+10-i*8,ax+17-i*3,ay-9-i*4,e.color,1.3);}else{g.strokeStyle='#fff0cc';g.lineWidth=2;g.beginPath();g.arc(ax,ay,18+p*8,-2.5,-.1+p*.5);g.stroke();}}
 else if(e.phase==='travel'){
  if(e.style==='smoke'){const t=1-(1-p)*(1-p),xx=ax+(bx-ax)*t,yy=ay+(by-ay)*t-Math.sin(t*Math.PI)*30;ellipse(g,xx,yy,7,7,'#abb2ca');for(let i=0;i<5;i++)ellipse(g,xx-10-i*5,yy+Math.sin(i+p*9)*4,3+i,3+i*.5,e.color);}
  else if(rogue&&['dagger','arrow'].includes(e.style)){const t=1-(1-p)*(1-p),xx=ax+(bx-ax)*t,yy=ay+(by-ay)*t;arrow(g,xx,yy,angle,'#edf1fc',true);for(let i=1;i<4;i++)line(g,xx-Math.cos(angle)*(12+i*7),yy-Math.sin(angle)*(12+i*7)+i,xx-Math.cos(angle)*(24+i*7),yy-Math.sin(angle)*(24+i*7)+i,e.color,1);}
  else if(e.shape==='cone'&&rogue){for(let i=0;i<9;i++){const a=angle-e.angle/2+i*e.angle/8,rr=(e.range||1.8)*S*p;arrow(g,ax+Math.cos(a)*rr,e.a.y*S+Math.sin(a)*rr-18,a,'#dfe5ef',true);}}
  else if(!e.area&&!support&&MELEE.has(e.style)){g.translate(bx,by);g.rotate(angle);if(gold){line(g,-30*(1-p),-42*(1-p),8,8,'#fff3c8',6);star(g,8,8,8+12*p,'#ffda86');}else{g.strokeStyle=variant%2?'#f5e8d4':e.color;g.lineWidth=5;g.beginPath();g.ellipse(0,0,33,19,-.5,-2+p*.6,.9+p*.6);g.stroke();line(g,-26*(1-p),20,-4,-7,'#fff8e5',1.5);}}
  else if(gold&&!e.area&&!support){line(g,bx,by-100*p,bx,by,'#fff4cf',3);}
 }
 else if(e.phase==='impact'){
  g.globalAlpha=fade*.75;
  if(e.style==='smoke'){for(let i=0;i<12;i++){const a=i*2.399,rr=radius*Math.sqrt((i+.5)/12)*(.3+.7*p);ellipse(g,bx+Math.cos(a)*rr,e.b.y*S+Math.sin(a)*rr*.55-10,12+20*p,8+13*p,i%2?'#66637f':'#a09eb7');}}
  else if(e.skillId==='rogue-death-seal'){for(let i=0;i<7;i++){const a=i*TAU/7;shard(g,bx+Math.cos(a)*36*p,by+Math.sin(a)*36*p,10*fade+2,e.color,a);}ring(g,bx,by,14+38*p,'#bf9ee8',2);}
  else if(gold){if(e.skillId==='paladin-dragonquake'||e.skillId==='paladin-aftershock-hit'){for(let i=0;i<12;i++){const a=i*TAU/12,rr=radius*p;line(g,bx+Math.cos(a)*rr*.35,e.b.y*S+Math.sin(a)*rr*.35,bx+Math.cos(a)*rr,e.b.y*S+Math.sin(a)*rr,'#e6bf78',2);}}else if(e.area){ring(g,bx,e.b.y*S,radius*(.3+.7*p),'#fff0bd',3);for(let i=0;i<8;i++){const a=i*TAU/8,xx=bx+Math.cos(a)*radius*.75,yy=e.b.y*S+Math.sin(a)*radius*.75;line(g,xx,yy-35*fade,xx,yy,'#f6dd9e',1.5);}}else{shieldGlyph(g,bx,by-6,18+6*p,'#fff0bf');for(let i=0;i<5;i++)star(g,bx+Math.cos(i*2.4)*36*p,by+Math.sin(i*2.4)*30*p,3,'#ffe9aa');}}
  else if(e.area){const centerY=e.b.y*S;for(let i=0;i<12;i++){const a=i*TAU/12+p*.3,rr=radius*(.45+.55*p);g.strokeStyle=i%2?e.color:'#eee4d0';g.lineWidth=2;g.beginPath();g.arc(bx,centerY,rr,a,a+.13);g.stroke();}}
  else{for(let i=0;i<7;i++){const a=angle+(i-3)*.38,rr=12+30*p;line(g,bx+Math.cos(a)*rr*.4,by+Math.sin(a)*rr*.4,bx+Math.cos(a)*rr,by+Math.sin(a)*rr+(rogue?0:p*p*13),i%2?e.color:'#fff3df',1.6);}}
 }
 else if(e.phase==='transit'&&rogue){for(let i=0;i<4;i++){const t=clamp(p-i*.09);g.globalAlpha=pulse*(.28-i*.05);glyph(g,'mirage',ax+(bx-ax)*t,ay+(by-ay)*t,16,e.color,p);}}
 g.restore();
}

function casterFX(g,e,p,S){if(!e.casterFamily||e.passive||reduced())return;const ax=e.a.x*S,ay=e.a.y*S-34,bx=e.b.x*S,by=e.b.y*S-(e.ground?0:32),a=Math.atan2(by-ay,bx-ax),pulse=Math.sin(p*Math.PI),variant=e.variant||0,r=Math.max(20,(e.radius||1)*S),travel=e.phase==='travel',impact=e.phase==='impact';g.save();g.lineCap='round';g.lineJoin='round';g.shadowBlur=10;g.shadowColor=e.color;g.globalAlpha=.8*pulse;
 if(e.phase==='cast'){const color=e.casterFamily==='Ranger'?'#b9e9a1':e.casterFamily==='Warlock'?'#dbb5ff':'#d4edff';for(let i=0;i<5;i++){const t=i*TAU/5+p,rr=20+7*p;shard(g,ax+Math.cos(t)*rr,ay+Math.sin(t)*rr*.6,3,color,t);}if(e.casterFamily==='Wizard')sigil(g,ax,ay,23,e.color,p*.5);}
 else if(e.casterFamily==='Ranger'){
  if(travel&&e.style==='smoke'){const t=1-(1-p)**2,x=ax+(bx-ax)*t,y=ay+(by-ay)*t-Math.sin(p*Math.PI)*40;ellipse(g,x,y,7,8,'#b7b3a2');line(g,x,y-7,x+3,y-12,'#f5d686',2);for(let i=1;i<8;i++)ellipse(g,x-i*5,y+Math.sin(i+p*8)*4,2+i*.8,2+i*.6,'#a5b29b');}
  else if(travel&&['arrow','piercing','explosiveArrow'].includes(e.style)){const x=ax+(bx-ax)*p,y=ay+(by-ay)*p,c=e.waveIndex===1?'#ffffff':e.color;arrow(g,x,y,a,c);for(let i=1;i<5;i++){const t=clamp(p-i*.025),xx=ax+(bx-ax)*t,yy=ay+(by-ay)*t;line(g,xx-Math.cos(a)*20,yy-Math.sin(a)*20+(i%2?2:-2),xx,yy,c,1);}if(e.skillId==='ranger-sovereign'){ring(g,x,y,12,'#f5da94',2);star(g,x,y,7,'#fff7d7');}}
  if(impact&&e.style==='smoke'){for(let i=0;i<20;i++){const aa=i*2.399,rr=r*Math.sqrt((i+.5)/20)*(.25+.75*p);ellipse(g,bx+Math.cos(aa)*rr,e.b.y*S+Math.sin(aa)*rr*.6-10,10+23*p,7+15*p,i%2?'#83917d':'#b9c1ab');}}
  else if(impact&&e.style==='snare'){for(let i=0;i<9;i++){const aa=i*TAU/9;shard(g,bx+Math.cos(aa)*27*p,by+Math.sin(aa)*20*p,6,e.color,aa);}ring(g,bx,by,14+20*p,e.color,2);}
 }
 else if(e.casterFamily==='Warlock'){
  if(travel&&e.shape==='cone'){const angle=Math.atan2(e.b.y-e.a.y,e.b.x-e.a.x),length=e.range*S*p;for(let i=0;i<7;i++){const aa=angle-e.angle/2+e.angle*i/6,x=ax+Math.cos(aa)*length,y=e.a.y*S+Math.sin(aa)*length-28;glyph(g,'curse',x,y,10+(i%2)*3,'#d4a6f5',p);line(g,ax+Math.cos(aa)*length*.5,e.a.y*S+Math.sin(aa)*length*.5-28,x,y,'#ac84cf',2);}}
  else if(travel&&!e.area&&!SUPPORT.has(e.style)){const x=ax+(bx-ax)*p,y=ay+(by-ay)*p;for(let i=0;i<3;i++){const offset=Math.sin(p*18+i*TAU/3)*9;line(g,x-Math.cos(a)*30-Math.sin(a)*offset,y-Math.sin(a)*30+Math.cos(a)*offset,x,y,i%2?'#cdb9f4':e.color,1.8);}if(e.style==='scythe'){g.strokeStyle='#fff0ef';g.lineWidth=2;g.beginPath();g.arc(x,y,20,a-1.8,a+.8);g.stroke();}else glyph(g,'curse',x,y,9,e.color,p);}
  if(impact){if(e.area){sigil(g,bx,e.b.y*S,r*(.65+.35*p),e.color,p*.4);for(let i=0;i<8;i++){const aa=i*TAU/8;line(g,bx+Math.cos(aa)*r*.7,e.b.y*S+Math.sin(aa)*r*.7,bx+Math.cos(aa)*r*.7,e.b.y*S+Math.sin(aa)*r*.7-35*(1-p),e.color,2);}}else{for(let i=0;i<3;i++){const aa=i*TAU/3+p;glyph(g,'curse',bx+Math.cos(aa)*25*p,by+Math.sin(aa)*25*p,8,e.color,p);}ring(g,bx,by,8+25*p,'#e5b8ed',1.5);}}
 }
 else if(e.casterFamily==='Wizard'){
  if(travel&&e.style==='crystalVolley'){const a=Math.atan2(e.b.y-e.a.y,e.b.x-e.a.x),length=e.range*S,half=e.width*S*.44;for(let i=0;i<7;i++){const side=(i-3)/3*half,t=clamp(p+(i%3)*.035),x=ax+Math.cos(a)*length*t-Math.sin(a)*side,y=e.a.y*S+Math.sin(a)*length*t+Math.cos(a)*side-22;line(g,x-Math.cos(a)*22,y-Math.sin(a)*22,x,y,'#b0e7ff',1.5);shard(g,x,y,9+i%3*2,i%2?'#e8fbff':'#69bcf5',a+Math.PI/2);}}
  else if(travel&&e.skillId==='wizard-thundernova'){for(let i=0;i<4;i++){const x=bx+(i-1.5)*12;line(g,x,by-150,x+Math.sin(p*22+i)*9,by-55,e.color,2);line(g,x+Math.sin(p*22+i)*9,by-55,bx,by,'#eef1ff',2);}}
  else if(travel&&e.skillId==='wizard-goldbind'){for(let i=0;i<4;i++){const aa=i*TAU/4+p;glyph(g,'chain',bx+Math.cos(aa)*28*(1-p),by+Math.sin(aa)*28*(1-p),9,'#ffdf8b',p);}}
  if(impact){if(e.skillId==='wizard-goldbind'){sigil(g,bx,e.b.y*S,29,'#ffdf8b',p*.2);for(let i=0;i<5;i++){const aa=i*TAU/5;line(g,bx+Math.cos(aa)*24,by-40*p,bx+Math.cos(aa)*24,by+30,'#ffe6a5',2);}}else if(e.style==='frost'||e.style==='armor'){for(let i=0;i<8;i++){const aa=i*TAU/8;shard(g,bx+Math.cos(aa)*(17+23*p),by+Math.sin(aa)*(17+23*p),8*(1-p)+2,'#d1f4ff',aa);}}else if(e.style==='fireball'){for(let i=0;i<12;i++){const aa=i*2.399,rr=r*Math.sqrt((i+.5)/12)*p;shard(g,bx+Math.cos(aa)*rr,by+Math.sin(aa)*rr-25*p,8*(1-p)+2,i%2?'#ffd890':e.color,aa);}}}
 }
 g.restore();}

root.RemnantVFX={companionFields,CATALOG,STATUS,COLORS,describe,statusDef,duration,entry,render,pose,actor,ground,reduced};
})(globalThis);
