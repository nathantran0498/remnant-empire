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
const STATUS={sativaSeal:['shield','nature'],sativaReanimation:['curse','nature'],soulGuide:['precision','ice'],soulHunt:['curse','ice'],soulOath:['enchant','ice'],foodGingerTea:["blessing", "nature"],foodCornCake:["shield", "nature"],foodFruitCookie:["blessing", "nature"],foodMushroomPorridge:["blessing", "nature"],foodCurry:["blessing", "nature"],foodSandwich:["blessing", "nature"],foodFries:["blessing", "nature"],foodBatteredFish:["blessing", "nature"],foodGin:["blessing", "nature"],foodWine:["blessing", "nature"],foodMushroomChicken:["blessing", "nature"],foodSashimi:["blessing", "nature"],foodStew:["blessing", "nature"],foodChicken:["blessing", "nature"],foodSkewers:["precision", "gold"],foodGreens:["shield", "nature"],foodRoast:["blessing", "nature"],foodHoneyChicken:["blessing", "nature"],foodPepperFish:["precision", "gold"],foodCabbage:["shield", "nature"],foodRation:["energy", "energy"],foodHoneyWine:["blessing", "nature"],foodBourbon:["shield", "nature"],mutantPoison:['poison','poison'],electricCharge:['lightning','storm'],soundColor:['melody','gold'],hiddenBlades:['dagger','steel'],lifelineSong:['melody','heal'],vanguardOath:['shield','gold'],stormRing:['lightning','storm'],npcStats:['blessing','nature'],preyStrike:['precision','gold'],npcFury:['warcry','gold'],npcPredator:['enchant','blood'],npcVengeance:['warcry','gold'],lotusWeakness:['curse','poison'],thornScar:['bleed','blood'],threat:['curse','ice'],madness:['curse','ice'],mindLock:['chain','ice'],charm:['enchant','ice'],mindVeil:['mirage','ice'],mindField:['shield','ice'],fieldSlow:['slow','ice'],psychicSword:['shield','shadow'],psychicWire:['chain','shadow'],psychicPincer:['enchant','shadow'],deathblade:['enchant','blood'],houndBond:['precision','ice'],darkArts:['curse','nature'],woundedRecovery:['heal','gold'],waterMark:['frost','ice'],waterHarmony:['shield','ice'],lifeFlow:['heal','ice'],tidalForce:['blessing','ice'],disarm:['broken','steel'],challenge:['precision','gold'],elation:['enchant','gold'],courage:['blessing','gold'],controlImmunity:['armor','gold'],warriorBlessing:['blessing','gold'],pull:['chain','gold'],empower:['enchant','blood'],stalk:['enchant','blood'],deepWound:['bleed','blood'],hide:['mirage','shadow'],electricShock:['lightning','storm'],thunderArmor:['armor','storm'],stormStride:['step','storm'],sativaCurse:['curse','poison'],soulBind:['chain','nature'],parasite:['poison','poison'],entangle:['root','nature'],soulShock:['broken','ice'],soulFire:['burn','ice'],flourish:['precision','ice'],wounded:['bleed','blood'],slow:['slow','ice'],root:['root','nature'],stun:['stun','gold'],freeze:['freeze','ice'],bleed:['bleed','blood'],burn:['burn','fire'],poison:['poison','poison'],armorBreak:['broken','fire'],resistBreak:['broken','shadow'],silence:['silence','shadow'],disease:['disease','poison'],accuracyDown:['blind','gold'],blind:['blind','shadow'],offBalance:['slow','steel'],chill:['freeze','ice'],paralysis:['lightning','storm'],weakness:['broken','shadow'],divineDot:['holybeam','gold'],knockback:['gale','steel'],regen:['heal','heal'],shield:['shield','ice'],gearArmor:['armor','gold'],gearResist:['armor','ice'],armorWard:['armor','gold'],endurance:['armor','gold'],counter:['counter','gold'],evasionBuff:['evade','shadow'],nextMove:['step','shadow'],nextStrike:['enchant','blood'],nextPierce:['enchant','shadow'],healingAmp:['convert','blood'],shotMark:['precision','nature'],enchant:['enchant','shadow'],mirage:['mirage','shadow'],iceArmor:['iceArmor','ice'],divineBlessing:['blessing','gold'],damageWard:['radiance','gold'],arcaneMastery:['mastery','shadow'],precision:['precision','nature'],reflect:['counter','gold'],energyRestore:['energy','energy'],trueOnHit:['stab','white']};
Object.assign(STATUS,{factoryWard:['shield','storm'],combination:['counter','steel'],ironAegis:['shield','gold'],bloodPact:['bloodshield','blood'],battleRage:['warcry','fire'],thunderBreak:['broken','fire'],ascendance:['blessing','gold'],guardianSeal:['shield','gold'],holyEdict:['precision','gold'],pureLight:['heal','gold'],sunlightWard:['armor','gold'],celestialDome:['shield','gold'],dragonAftershock:['quake','gold'],shortSight:['blind','shadow'],celestialStep:['step','shadow'],executionStep:['enchant','blood'],mortalWound:['bleed','blood'],deathSeal:['curse','blood']});
Object.assign(STATUS,{twinMark:['precision','nature'],starPursuit:['precision','nature'],trapHaste:['step','nature'],rangerSmoke:['blind','nature'],chokingSmoke:['blind','shadow'],rangerFury:['warcry','blood'],soulbreakCharge:['enchant','ice'],remnantCharge:['enchant','nature'],borrowedStats:['blessing','nature'],robbedStats:['broken','ice'],fear:['curse','shadow'],soulReap:['scythe','blood'],darkShroud:['armor','shadow'],soulFurnace:['bloodshield','blood'],demonWard:['curse','poison'],fortifiedMagic:['armor','ice'],fangBlood:['bleed','ice'],eternalMana:['mastery','ice'],goldBind:['chain','gold']});
const MELEE=new Set(['heavy','rend','cleave','breaker','hammer','bash','verdict','stab','assassinate','claw','fang']),SUPPORT=new Set(['melody','heal','armor','shield','bloodshield','counter','warcry','blessing','evade','step','enchant','mirage','iceArmor','mastery','precision','convert','howl','energy']);
const reduced=()=>!!root.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
Object.assign(STATUS,{tideWave:['blessing','ice'],tideUndertow:['slow','ice'],tideAccord:['enchant','ice'],swordWard:['shield','ice'],spatialThread:['chain','ice'],lionPrideRest:['mastery','gold'],lionPride:['precision','gold'],lionFist:['enchant','gold'],goldMane:['armor','gold'],carliaResonance:['mark','nature'],carliaHarmony:['blessing','gold'],carliaDelay:['shield','nature'],carliaStored:['mastery','gold'],carliaTuning:['precision','nature'],carliaGuidance:['step','gold'],carliaDuet:['blessing','gold'],carliaCoda:['shield','nature'],brunoIntimidate:['precision','gold'],brunoBlur:['blind','steel'],brunoTaunt:['mark','blood'],brunoOpening:['mark','gold'],brunoShatter:['armor','steel'],brunoVictory:['blessing','gold'],brunoRiposte:['counter','gold'],brunoPierce:['precision','gold'],mindBurden:['chain','ice'],mindFatigue:['slow','ice'],mindSkillLock:['silence','ice'],stolenMemory:['mastery','ice'],nightmareVessel:['curse','ice'],nightmareLink:['shield','ice']});
const ravenColors={attack:'#80ffef',shot:'#a89cff',rose:'#ff5378',summon:'#cc8aff',slash:'#39ffe2',
 burst:'#ff9861',agile:'#e4c7ff','hunt-order':'#ffd27a',guide:'#7ceaff',hunt:'#de77ff',landing:'#bc84ff',
 cross:'#ff577b',oath:'#ffc077',bind:'#63ffc9',final:'#ffce70',claw:'#d67aff','commanded-pounce':'#cc88ff',
 'cross-pounce':'#ff87c4','hound-landing':'#bb80ff'};
const ironColors={attack:'#ffbd67',dance:'#ff9d36',guard:'#ffe88b',blessing:'#ffda79',suppress:'#ff754d',fate:'#ff572b',
 mastery:'#ffd477',vanguard:'#ffc760',hamstring:'#ed7848',steadfast:'#ffe37f',line:'#86dfff',disarm:'#ffb261',
 dominion:'#ff5c4c',crash:'#ff8b24',sovereign:'#ffd32f'};
const somnusColors={attack:'#54f2be',poison:'#acff56',curse:'#c990ff',vines:'#8de958',bind:'#65dadf',parasite:'#ff96cd',dark:'#9775ef',
 'spore-transfer':'#68e59b',needle:'#baff63',feed:'#67deff',seal:'#6fffe2',raise:'#87ffbf',conduit:'#affc80',renew:'#67ebc1',final:'#c283ff'};
const talosColors={attack:'#b996ff',shock:'#74eaff',armor:'#978dff',windblade:'#81fff6',rain:'#7effc4',
 storm:'#90dcff',bloodline:'#ffd377','storm-ring':'#ce94ff','storm-hit':'#deb6ff',thunderfield:'#9a80ff',
 chain:'#ffae63',step:'#8effff',ring:'#ffd781',beam:'#9fa2ff',tempest:'#d99aff',magnet:'#ff79ba',reflect:'#dae4ff'};
// Index colours by the authored combat rows, after idle and walk.
const forestPalette={
 wolf:['#e3f3ff','#ff534a','#86d7ff','#79d7ff'],
 bandit:['#ffdba6','#ff883c','#fff096','#ffc56b'],
 archer:['#b8eeac','#ffdd70','#74eca6','#ffdf89'],
 shaman:['#c580ff','#ff7126','#be8cff','#85e6ff'],
 alpha:['#ffca54','#ff532c','#ffad43','#ff7337']
};
// Taxorr bats retain their airborne rig. Other rows come from painted action sheets.
const batClip={skills:{attack:2,'npc-bat-drain':3,'npc-bat-shriek':4,'npc-bat-wings':5},names:[null,null,'bite','drain','shriek','wings']};
const swampPalette={
 bat:['#d1a2ff','#ff3366','#c891ff','#b086ff'],
 crocodile:['#8ee8cd','#94ff41','#eed349','#66efbc'],
 lumberjack:['#ffd79d','#ff5322','#ffda60','#ff8238'],
 darktree:['#ac67ff','#c591ff','#afff38','#7df1ad'],
 krokk:['#ffbf49','#ecd844','#b4ff4c','#ffd166']
};
const bolspockPalette={
 bird:['#ffd497','#ff534a','#fff39b','#7de7ff'],
 poisonSoldier:['#ffd38b','#96ff49','#e2cf43','#9cf0e2'],
 darkSorcerer:['#bf7aff','#ee70ff','#a964ff','#95bcff'],
 racule:['#ff945d','#ff275a','#ff4192','#fd557c']
};
const frontierPalette={
 frontierThief:['#bbaaff','#965aff','#ff7047','#ee87ff'],
 frontierInfantry:['#ffd89a','#ff8f38','#ffbd50','#96daff'],
 frontierArcher:['#b6edff','#ffbd51','#fa4564','#ffe081'],
 leopard:['#ffcc74','#ff4a49','#58f0cf','#ffdb5d'],
 bearCub:['#ffde9a','#fa544c','#eaa455','#ff7653'],
 greatBear:['#ffca71','#ff7825','#ffac43','#ff4427']
};
const mawlesPalette={
 flowerchomper:['#ff88bc','#73dc81','#6affba','#9ffc41'],
 silverlion:['#b4edff','#ffe18b','#ffda6e','#ff6036'],
 monkey:['#ffc78b','#f97a47','#ffce36','#71ffcc']
};
const cavePalette={
 venomCobra:['#92f458','#ecfa52','#92ef55','#67f6ca'],
 caveApe:['#f0c789','#ff9537','#ffbf76','#9adaff'],
 caveBear:['#ffde9a','#ffae56','#eaa455','#e5c297'],
 venomSpider:['#db80ff','#a6e7ff','#bcff42','#bde4ff'],
 venomScorpion:['#6af3d7','#72c8ff','#d2ff3c','#54efd4']
};
const beastValePalette={
 shadowLeopard:['#8bfacd','#4debaa','#aad96c','#8ef79b'],
 blackWolf:['#bea4ff','#ff4169','#f64152','#a285ff'],
 mutantCrab:['#6cf5e0','#cf93ff','#54f8ff','#4cb7ff'],
 stormRaptor:['#8bedff','#63cfff','#cfabff','#7affe0'],
 greatScorpion:['#ffd38e','#ff943d','#f86631','#ffb42e'],
 littleScorpion:['#6af3d7','#72c8ff','#d2ff3c','#54efd4']
};
const veyrathPalette={
 ironBoar:['#ffc877','#ff5464','#ff973d','#ffe49c'],
 ashVulture:['#ffe0a1','#ff8957','#d6b79c','#a7ebff'],
 lostSentinel:['#ffcd76','#ff985a','#74dfff','#ffd883'],
 waterEffigy:['#75f5ff','#38cffe','#52baff','#80fff0'],
 vaulden:['#91f9ff','#55dcff','#32bcff','#ffce68']
};
const factoryPalette={
 hydraulicMachine:['#72eaff','#60bcff','#4bcaff','#59fbdc'],
 madMachine:['#ffb350','#ff7634','#ff923a','#ff5045'],
 arcaneMachine:['#b797ff','#7bbcff','#62ffe4','#ad9aff']
};
const depthsPalette={
 scrapMachine:['#ffca75','#66c6ff','#ff7339','#77e8ff'],
 mutantHound:['#c5ed78','#ff6955','#ad85ff','#fff4a3'],
 primordialMachine:['#77e4ff','#ff8ee6','#ba83ff','#85ffdd'],
 electricPython:['#6ceeff','#ffe65a','#98b5ff','#7dfff6']
};
const controlPalette={
 mutantSpider:['#e0a2ff','#92fc53','#ff76ce','#bbf6ff'],
 failedSubject:['#ff965e','#ff5456','#ffb842','#fa596f'],
 bronzeAutomaton:['#ffa943','#fff6ad','#ff9845','#7edfff'],
 transcendentMachine:['#aaf8ff','#b485ff','#67ccff','#ffb649']
};
const tombPalette={
 tombDigger:{attack:'#ffd096',shovel:'#ff993c',ram:'#aad6ff',brace:'#ffce6a'},
 tombMage:{attack:'#79eaff',inscript:'#d694ff',sand:'#ffc975',ward:'#61efd8'},
 tombBrawler:{attack:'#caa2ff',fist:'#ae6bff',smash:'#eb79ff',fury:'#ff7055'},
 tombThief:{attack:'#c5ebff',ambush:'#9b9bff',cut:'#ff536d',smoke:'#a3bdd8'},
 tattankhamun:{attack:'#f9cc56',bind:'#ffc772',wrath:'#ffbb38',summon:'#51ffcf'},
 tombMummy:{attack:'#eddbac',claw:'#ace64c',shove:'#ffad66',wrap:'#ffdb8e'}
};
const regionalPacks=[
 [controlPalette,'RemnantFactoryControlMotion'],
 [depthsPalette,'RemnantFactoryDepthsMotion'],
 [factoryPalette,'RemnantFactoryMotion'],
 [veyrathPalette,'RemnantVeyrathMotion'],
 [beastValePalette,'RemnantValeMotion'],
 [cavePalette,'RemnantCaveMotion'],
 [mawlesPalette,'RemnantMawlesMotion'],[frontierPalette,'RemnantFrontierMotion'],
 [bolspockPalette,'RemnantBolspockMotion'],[swampPalette,'RemnantTaxorrMotion'],
 [forestPalette,'RemnantForestMotion']
];
const airborneClips={
 bat:batClip,
 bird:{skills:{attack:2,'npc-bird-peck':3,'npc-bird-eyes':4,'npc-bird-wings':5},names:[null,null,'claw','peck','eyes','wings']},
 racule:{skills:{attack:2,'npc-racule-drain':3,'npc-racule-screech':4,'npc-racule-night':5},names:[null,null,'bite','drain','screech','night']}
};
const westPalette={
 westTamer:{attack:'#ffae48',sweep:'#ff9826',fang:'#fa623e',howl:'#ffcf59'},
 westHexer:{attack:'#be75ff',siphon:'#3bfdea',lance:'#dc69ff',ward:'#ac78ff'},
 westBreaker:{attack:'#ff5839',smash:'#ff461e',rage:'#ff4330',thirst:'#ff2143'}
};
function forestVisual(skill,actor){
 const type=actor.foeType||actor.species||actor.archetype;
 if(actor.classId||actor.companionId||actor.npc||actor.kind==='npc')return;
 const keyed=Object.hasOwn(westPalette,type)?westPalette:tombPalette;
 if(Object.hasOwn(keyed,type)){
  const prefix='npc-'+type+'-',move=skill.id==='attack'?'attack':skill.id?.startsWith(prefix)?skill.id.slice(prefix.length):null;
  if(Object.hasOwn(keyed[type],move))return {forestType:type,forestMove:move,forestColor:keyed[type][move],forestFacing:actor.fxFacing||1};
  return;
 }
 const region=regionalPacks.find(([colors])=>Object.hasOwn(colors,type));
 if(!region)return;
 const [palette,packName]=region,pack=root[packName];
 const clip=airborneClips[type]||pack?.CLIPS[type],row=clip?.skills[skill.id];
 if(!(row>=2&&row<=5))return;
 return {forestType:type,forestMove:clip.names[row],forestColor:palette[type][row-2],forestFacing:actor.fxFacing||1};
}
function describe(skill,actor={}){
 const tower=root.RemnantTowerFX?.describe(skill,actor);if(tower)return tower;
 const south=root.RemnantSouthFX.describe(skill,actor);if(south)return south;
 const coast=root.RemnantCoastFX?.describe(skill,actor);if(coast)return coast;
 if(skill?.psychicFollow)skill={...skill,id:'attack'};
 const ironId=skill.id?.startsWith('wrathnar-')?skill.id.slice(9):skill.id==='attack'&&(skill.ownerId==='wrathnar'||actor.companionId==='wrathnar')?'attack':null;
 const somnusId=skill.id?.startsWith('sativa-')?skill.id.slice(7):skill.id==='attack'&&(skill.ownerId==='sativa'||skill.mutantPoison)?'attack':null;
 const talosId=skill.id?.startsWith('zagreus-')?skill.id.slice(8):skill.id==='attack'&&(skill.ownerId==='zagreus'||skill.electricCharge)?'attack':null;

 const ravenId=skill.id?.startsWith('samaira-')?skill.id.slice(8):skill.id==='attack'?
  actor.species==='soulHound'?'claw':skill.ownerId==='samaira'||skill.dualAttack?'attack':null:null;
 const ravenGun=ravenId==='attack'?!!actor.fxRanged:['shot','burst','hunt-order','guide','cross','final'].includes(ravenId);

 // A stolen skill retains its original visual geometry.
 if(skill.memoryCopy&&skill.copiedFromId)return describe({...skill,id:skill.copiedFromId,memoryCopy:false},actor);
 if(skill.id?.startsWith('irisha-')||skill.id==='attack'&&(skill.ownerId==='irisha'||actor.companionId==='irisha'))
  return root.RemnantFoxArt.describe(skill);
 const robinId=skill.id?.startsWith('robin-')?skill.id.slice(6):skill.id==='attack'&&skill.ownerId==='robin'?'attack':null;
 const tideId=skill.id?.startsWith('fleurdelys-')?skill.id.slice(11):skill.id==='attack'&&(skill.ownerId==='fleurdelys'||skill.waterImprint)?'attack':null;
 const lionId=skill.id?.startsWith('cynthia-')?skill.id.slice(8):skill.id==='attack'&&(skill.ownerId==='cynthia'||skill.psychicBasic)?'attack':null;
 const songId=skill.id?.startsWith('carlia-')?skill.id.slice(7):skill.id==='attack'&&skill.ownerId==='carlia'?'attack':null;
 const banditId=skill.id?.startsWith('bruno-')?skill.id.slice(6):skill.id==='attack'&&skill.ownerId==='bruno'?'attack':null;
 const dreamId=skill.id?.startsWith('anastasia-')?skill.id.slice(10):skill.mindBasic?'attack':null;
 let def=root.RemnantFactoryControl?.skillVFX(skill,actor)||root.RemnantFactoryDepths?.skillVFX(skill,actor)||root.RemnantFactory?.skillVFX(skill,actor)||root.RemnantVeyrath?.skillVFX(skill,actor)||CATALOG[skill.id]||(skill.id==='attack'?VALE_BASIC[actor.foeType||actor.archetype]:null);if(skill.ownerId==='anastasia')def={style:skill.mindField?'shield':skill.mindCharm?'curse':skill.id==='anastasia-lock'?'chain':skill.id==='anastasia-veil'?'mirage':skill.id==='anastasia-push'?'gale':skill.activation==='passive'?'passive':'darkbolt',color:'#8ebaff'};if(skill.ownerId==='cynthia')def={style:skill.psychicForce?'gale':skill.psychicThreadHit?'chain':skill.psychicSwap?'mirage':skill.psychicWard?'shield':skill.psychicConfluence?'beam':skill.psychicDash?'stab':skill.activation==='passive'?'armor':skill.psychicCircles?'cleave':'cleave',color:skill.id==='cynthia-goldmane'||skill.id==='cynthia-lionfist'||skill.id==='cynthia-pride'?'#f5d184':'#c5a5ff'};if(skill.ownerId==='fleurdelys')def={style:skill.fleurTwin?'waterReflux':skill.fleurDetonate?'tideBurst':skill.fleurAccord?'enchant':skill.fleurIsolation?'waterReflux':skill.returningBlade?'waterReflux':skill.tidalStep?'tidalDash':skill.revive?'heal':skill.element==='wind'?'gale':skill.activation==='passive'?'passive':'cleave',color:skill.element==='wind'?'#b7f2e2':'#6dcff3'};if(skill.ownerId==='bruno')def={style:skill.grapple?'chain':skill.challenge?'precision':skill.flank?'cleave':skill.hookCombo?'assassinate':skill.activation==='passive'?'passive':'stab',color:'#dfbf86'};if(skill.ownerId==='carlia')def={style:skill.id==='carlia-dissonance'?'sonicBurst':skill.id==='carlia-concerto'?'concerto':skill.id==='attack'?'musicBolt':'melody',color:skill.id==='carlia-serenity'?'#92e6b5':'#ebcd7c'};if(skill.ownerId==='wrathnar')def={style:{attack:'heavy','wrathnar-dance':'cleave','wrathnar-guard':'armor','wrathnar-blessing':'blessing','wrathnar-suppress':'chain','wrathnar-fate':'hammer','wrathnar-mastery':'passive'}[skill.id]||'heavy',color:'#e8c17a'};if(skill.ownerId==='robin')def={style:{attack:'cleave','robin-twin':'dagger','robin-step':'mirage','robin-darkblade':'assassinate','robin-hide':'evade','robin-dance':'daggerstorm','robin-deathblade':'passive','robin-dart':'dagger','robin-escape':'evade','robin-shadow':'mirage','robin-pulse':'assassinate','robin-breath':'chain','robin-pursuit':'mirage','robin-final':'assassinate'}[skill.id]||'dagger',color:'#f46783'};if(skill.ownerId==='zagreus')def={style:{attack:'cleave','zagreus-shock':'lightning','zagreus-armor':'armor','zagreus-windblade':'cleave','zagreus-rain':'healingRain','zagreus-storm':'stormVortex','zagreus-bloodline':'passive'}[skill.id]||'lightning',color:'#b598f3'};if(skill.ownerId==='sativa')def={style:{'attack':'darkbolt','sativa-poison':'firebolt','sativa-curse':'curse','sativa-vines':'chain','sativa-bind':'chain','sativa-parasite':'poison','sativa-dark':'passive'}[skill.id]||'arcane',color:'#69d9aa'};if(skill.ownerId==='samaira')def={style:{'samaira-shot':'piercing','samaira-rose':'precision','samaira-summon':'curse','samaira-slash':'cleave','samaira-burst':'fireball','samaira-agile':'passive'}[skill.id]||'arcane',color:'#77ebf1'};if(skill.dualAttack)def={style:actor.fxRanged?'arrow':'cleave',color:'#77ebf1'};if(actor.species==='soulHound')def={style:'claw',color:COLORS.shadow};if(!def&&skill.activation==='item')def=skill.food?{style:'blessing',color:COLORS.nature}:{style:skill.healing?'heal':'energy',color:skill.healing?COLORS.heal:COLORS.energy};if(!def&&skill.id==='attack'){const role=actor.classId||actor.species||actor.archetype||actor.id;const v={flowerchomper:['fang','nature'],silverlion:['claw','steel'],monkey:['stone','steel'],venomCobra:['darkbolt','poison'],venomSpider:['darkbolt','poison'],venomScorpion:['claw','nature'],tombDigger:['heavy','steel'],tombMage:['arcane','energy'],tombBrawler:['hammer','shadow'],tombThief:['stab','steel'],tattankhamun:['heavy','gold'],tombMummy:['claw','steel'],caveApe:['heavy','steel'],caveBear:['claw','steel'],Fighter:['heavy','steel'],Paladin:['hammer','gold'],Rogue:['stab','steel'],Ranger:['arrow','nature'],Wizard:['arcane','ice'],Warlock:['darkbolt','shadow'],frontierThief:['stab','steel'],frontierInfantry:['heavy','steel'],frontierArcher:['arrow','steel'],leopard:['fang','blood'],bear:['claw','steel'],greatBear:['claw','steel'],bearCub:['claw','steel'],wolf:['fang','blood'],bat:['fang','blood'],bird:['claw','steel'],infected:['heavy','poison'],darkSorcerer:['darkbolt','shadow'],crocodile:['fang','poison'],lumberjack:['heavy','steel'],darktree:['darkbolt','nature'],guard:['heavy','steel'],archer:['arrow','nature'],mage:['arcane','shadow']}[role]||['heavy','steel'];def={style:v[0],color:COLORS[v[1]]};}def=COMPANION_FINAL[skill.id]||def||{style:skill.kind==='self'?'blessing':'arcane',color:COLORS.shadow};const casterFamily=Object.keys(CASTER_EXTRA).find(id=>skill.id?.startsWith(id.toLowerCase()+'-')||skill.id==='attack'&&actor.classId===id);const family=Object.keys(MARTIAL_EXTRA).find(id=>skill.id?.startsWith(id.toLowerCase()+'-')||skill.id==='attack'&&actor.classId===id);const monsterAction=root.RemnantActors?.actionFor(actor,skill,def);return {...def,...forestVisual(skill,actor),...(ironId?{ironId}:{}),...(somnusId?{somnusId}:{}),...(talosId?{talosId}:{}),...(ravenId?{ravenId,ravenGun,ravenLength:skill.length||1.8}:{}),...(robinId?{robinId}:{}),...(tideId?{tideId}:{}),...(lionId?{lionId,fromSword:!!(skill.psychicForce||skill.psychicDash||skill.psychicWard||skill.sourceMode==='anchor'),pull:skill.forceMode==='pull'}:{}),...(songId?{songId}:{}),...(banditId?{banditId,anchorGround:!!skill.anchorGround}:{}),...(dreamId?{dreamId}:{}),...(skill.zagExpansion?{zagExtra:skill.id.slice(8),style:skill.zagStep?'mirage':skill.id==='zagreus-magnet'?'chain':'lightning',color:'#b49af6'}:{}),...(skill.wrathExpansion?{wrathExtra:skill.id.slice(9),style:skill.id==='wrathnar-crash'?'quake':skill.id==='wrathnar-hamstring'?'cleave':skill.id==='wrathnar-disarm'?'hammer':'shield',color:'#f2cf82'}:{}),...(skill.sativaExpansion?{sativaExtra:skill.id.slice(7),style:skill.sativaSeal?'shield':skill.sativaRaise?'curse':skill.sativaRefresh?'poison':'darkbolt',cue:skill.sativaRefresh?'spores':def.cue,color:'#86e7a8'}:{}),...(skill.samairaExpansion?{samairaExtra:skill.id.slice(8),style:skill.samairaBind?'heal':skill.samairaLanding?'quake':'bullet',color:'#7ee9e4'}:{}),...(skill.ownerId==='robin'&&['dart','escape','shadow','pulse','breath','pursuit','final','copy'].some(key=>skill.id==='robin-'+key)?{robinExtra:skill.id.slice(6)}:{}),...(skill.ownerId==='carlia'&&['resonance','harmony','delay','tuning','guidance','duet','coda'].some(key=>skill.id==='carlia-'+key)?{carliaExtra:skill.id.slice(7),style:skill.id==='carlia-tuning'?'sonicBurst':def.style}:{}),...(skill.ownerId==='bruno'&&['siphon','pressure','taunt','feint','opening','shatter','riposte'].some(key=>skill.id==='bruno-'+key)?{brunoExtra:skill.id.slice(6),style:skill.id==='bruno-feint'?'smoke':skill.id==='bruno-riposte'?'counter':def.style}:{}),...(skill.ownerId==='anastasia'&&['burden','insight','chaos','speech','dread','memory','surrogate'].some(key=>skill.id==='anastasia-'+key)?{anastasiaExtra:skill.id.slice(10)}:{}),...(monsterAction?{monsterAction}:{}),...(casterFamily?{casterFamily,skillId:skill.id,variant:(GROUPS[casterFamily].findIndex(x=>x[0]===skill.id)+1)||0}:{}),...(family?{martialFamily:family,skillId:skill.id,variant:(GROUPS[family].findIndex(x=>x[0]===skill.id)+1)||0}:{}),passive:skill.activation==='passive',leap:!!skill.leap,radius:skill.psychicWard?.radius||skill.radius||0,range:skill.range||0,length:skill.length,width:skill.width||1,angle:skill.angle||Math.PI/3,shape:skill.shape||null,area:!!(skill.psychicWard||skill.radius||skill.shape),self:skill.kind==='self'||skill.kind==='buff'||skill.activation==='item',ground:!!(skill.radius||skill.shape||['trap','zone'].includes(skill.kind))};}
function duration(def,phase){
 if(def.towerMove)return reduced()?104:root.RemnantTowerFX.duration(def,phase);
 if(def.south)return reduced()?104:root.RemnantSouthFX.duration(def,phase);
 if(def.coast&&def.row===4)return reduced()?110:phase==='cast'?415:phase==='recover'?250:phase==='travel'?(def.coast==='salvo'?580:355):610;
 if(def.coast)return reduced()?104:phase==='cast'?305:phase==='recover'?205:phase==='travel'?(def.row===2?390:264):def.area?680:460;
 if(def.periodicMark)return reduced()?110:def.damagePulse?590:410;
 if(def.foxId){
  const ms=root.RemnantFoxArt.duration(def,phase);
  return reduced()?Math.min(110,ms):ms;
 }
 const anticipation={bite:200,claw:220,slash:240,slam:320,tail:290,shoot:280,throw:260,cast:330,channel:360,guard:260,roar:330,spit:280,pounce:280,charge:300,peck:220,punch:240,dig:310};
 const ms=(def.forestMove==='pounce'||def.forestMove==='dive')&&phase==='transit'?420:def.ironId&&phase==='transit'?(def.ironId==='crash'?320:420):def.ironId&&phase==='recover'?260:def.talosId==='shock'&&phase==='travel'?300:def.talosId==='step'&&phase==='transit'?240:def.rosePetals?910:def.robinId==='dance'&&phase==='impact'?820:def.lifeRay?680:def.tideId==='reflux'&&phase==='travel'?620:phase==='transit'&&def.skillId==='paladin-leap'?420:phase==='recover'?(def.monsterAction?220:160):phase==='cast'?(anticipation[def.monsterAction]||240):phase==='impact'?(['meteor','bloodmoon','quake'].includes(def.style)?760:520):def.style==='meteor'?500:def.style==='lightning'?170:MELEE.has(def.style)?280:SUPPORT.has(def.style)?300:420;
 return reduced()?Math.min(ms,110):ms;
}
const lingeringSongs=new Set(['concerto','lifeline','resonance','delay','tuning','guidance','duet','coda']);
function entry(def,from,to,phase,now,speed=1){
 if(def.south){
  if(phase==='transit')def={...def,ground:true};
  if(def.self||def.radius&&!def.range)to=from;
 }
 if(def.periodicMark)def={...def,recipient:to};
 if(def.foxId&&phase==='travel'&&def.shape==='line'){
  const dx=to.x-from.x,dy=to.y-from.y,k=def.range/(Math.hypot(dx,dy)||1);
  to={x:from.x+k*dx,y:from.y+k*dy};
 }
 // Extend only the visual lifetime, never the turn or the cast animation.
 if(phase==='impact'&&lingeringSongs.has(def.songId)&&!reduced())def={...def,songTail:true};
 // Each pincer sweep is centred on its own source, even with a separate aim point.
 if(def.lionId==='pincer'){
  def={...def,area:true,ground:true};
  to=from||to;
 }
 const point=(p,fallback)=>({x:Number.isFinite(p?.x)?p.x:Number.isFinite(fallback?.x)?fallback.x:0,y:Number.isFinite(p?.y)?p.y:Number.isFinite(fallback?.y)?fallback.y:0});return {...def,type:'skill-fx',phase,start:now,duration:(def.songTail?1500:(def.banditId||def.ravenId==='slash'||def.tideId==='step')&&phase==='transit'?Math.hypot(to.x-from.x,to.y-from.y)*165:duration(def,phase))/Math.max(.1,speed||1)/(phase==='travel'&&def.skillId==='wizard-fangshards'?2:1),a:point(from,to),b:point(to,from)};}
function statusDef(type,actor={}){
 if(Object.hasOwn(periodicColors,type))return {statusType:type,periodicMark:true,style:STATUS[type][0],color:periodicColors[type],area:false,ground:false,self:true};
 if(root.RemnantFoxArt.statuses.has(type))return root.RemnantFoxArt.status(type);
 if(['zagCharge','zagRing','zagField','zagChain','zagStorm','zagMagnet'].includes(type))return {statusType:type,style:type==='zagMagnet'?'chain':'lightning',color:'#b49af6',radius:0,area:false,self:true,ground:false};if(['wrathStand','wrathLine','wrathDread','wrathMight'].includes(type))return {statusType:type,style:type==='wrathDread'?'curse':type==='wrathStand'?'armor':'shield',color:'#f2cf82',radius:0,range:0,area:false,self:true,ground:false};if(['robinEscape','robinBreath','robinShadow','robinPursuit'].includes(type))return {statusType:type,style:type==='robinShadow'?'mirage':type==='robinEscape'?'evade':type==='robinBreath'?'blessing':'precision',color:'#f47e9f',radius:0,area:false,self:true,ground:false};if(['mindBurden','mindFatigue','mindSkillLock','stolenMemory','nightmareVessel','nightmareLink'].includes(type))return {statusType:type,style:{mindBurden:'chain',mindFatigue:'slow',mindSkillLock:'silence',stolenMemory:'mastery',nightmareVessel:'curse',nightmareLink:'shield'}[type],color:'#99baff',radius:0,range:0,area:false,self:true,ground:false};if(type.startsWith('threat:'))type='threat';if(['waterMark','waterHarmony','lifeFlow','tidalForce'].includes(type))return {statusType:type,style:type==='lifeFlow'?'heal':type==='tidalForce'?'blessing':type==='waterHarmony'?'shield':'frost',color:'#7fdbea',radius:0,range:0,area:false,self:true,ground:false};const d=STATUS[type]||['arcane','white'];if(['electricShock','thunderArmor','stormStride','stormCollision'].includes(type))return {statusType:type,style:type==='thunderArmor'?'armor':type==='stormStride'?'step':'lightning',color:'#b598f3',radius:0,range:0,area:false,self:true,ground:false};return {statusType:type,style:type==='shield'&&actor.classId==='Warlock'?'bloodshield':type==='shield'&&actor.classId==='Paladin'?'shield':d[0],color:type==='shield'&&(actor.archetype==='mage'||actor.id==='mage')?COLORS.shadow:type==='shield'&&actor.classId==='Warlock'?COLORS.blood:type==='shield'&&actor.classId==='Paladin'?COLORS.gold:COLORS[d[1]],radius:0,range:0,width:1,angle:Math.PI/3,area:false,self:true,ground:false};}
function ring(g,x,y,r,color,width=2){g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.arc(x,y,Math.max(.1,r),0,TAU);g.stroke();}
function ellipse(g,x,y,rx,ry,color){g.fillStyle=color;g.beginPath();g.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),0,0,TAU);g.fill();}
function line(g,x1,y1,x2,y2,color,width=2){g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();}
function star(g,x,y,r,color,arms=4){g.fillStyle=color;g.beginPath();for(let i=0;i<arms*2;i++){const a=i*Math.PI/arms-Math.PI/2,rr=i%2?r*.28:r;i?g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr):g.moveTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}g.closePath();g.fill();}
function shard(g,x,y,r,color,angle=0){g.save();g.translate(x,y);g.rotate(angle);g.fillStyle=color;g.beginPath();g.moveTo(0,-r);g.lineTo(r*.38,0);g.lineTo(0,r*.65);g.lineTo(-r*.38,0);g.closePath();g.fill();g.restore();}
function arrow(g,x,y,angle,color,dagger=false){g.save();g.translate(x,y);g.rotate(angle);line(g,-22,0,7,0,dagger?'#8e8d8c':'#b99a67',dagger?3:2);g.fillStyle=color;g.beginPath();g.moveTo(15,0);g.lineTo(dagger?-2:4,-5);g.lineTo(dagger?-2:4,5);g.closePath();g.fill();if(!dagger){line(g,-17,0,-23,-5,color);line(g,-17,0,-23,5,color);}else line(g,-7,-6,-7,6,'#d8b07a',3);g.restore();}
function sigil(g,x,y,r,color,p=0){ring(g,x,y,r,color,1.5);ring(g,x,y,r*.76,color,1);for(let i=0;i<6;i++){const a=i*TAU/6+p;line(g,x+Math.cos(a)*r*.84,y+Math.sin(a)*r*.84,x+Math.cos(a)*r*1.1,y+Math.sin(a)*r*1.1,color,2);}}
function motes(g,x,y,r,p,color,n=14){for(let i=0;i<n;i++){const a=i*2.399963,z=.35+(i%5)/7,d=r*p*z;ellipse(g,x+Math.cos(a)*d,y+Math.sin(a)*d-p*(i%3)*7,1.4+(i%3),1.4+(i%3),color);}}
function shieldGlyph(g,x,y,r,color){g.strokeStyle=color;g.lineWidth=3;g.beginPath();g.moveTo(x-r*.7,y-r);g.lineTo(x+r*.7,y-r);g.lineTo(x+r*.6,y+r*.25);g.quadraticCurveTo(x,y+r*1.2,x-r*.6,y+r*.25);g.closePath();g.stroke();line(g,x,y-r*.65,x,y+r*.45,color,2);line(g,x-r*.38,y-r*.15,x+r*.38,y-r*.15,color,2);}
function tideBurst(g,e,p,S){const x=e.b.x*S,y=e.b.y*S-20,r=(.3+.65*p)*S;g.save();g.globalAlpha*=Math.max(0,1-p);ellipse(g,x,y,r,r*.48,e.color,2);ring(g,x,y-r*.2,r*.55,e.color,2);for(let i=0;i<10;i++){const a=i*TAU/10+p*.8,px=x+Math.cos(a)*r,py=y+Math.sin(a)*r*.58-p*S*.25;line(g,x+Math.cos(a)*r*.35,y+Math.sin(a)*r*.2,px,py,e.color,1.5);ellipse(g,px,py,2.5,5,'#d7faff');}g.restore();}
function glyph(g,style,x,y,r,color,p=0){g.save();if(['shield','bloodshield','armor','iceArmor'].includes(style)){shieldGlyph(g,x,y,r,color);if(style==='iceArmor')for(let i=0;i<6;i++)shard(g,x+Math.cos(i*TAU/6)*r,y+Math.sin(i*TAU/6)*r,7,color,i);if(style==='bloodshield')line(g,x-r*.3,y+r*.2,x+r*.35,y-r*.65,color,2);}else if(['heal','energy','convert','disease'].includes(style)){line(g,x-r*.5,y,x+r*.5,y,color,4);line(g,x,y-r*.5,x,y+r*.5,color,4);if(style==='disease')line(g,x-r*.7,y+r*.7,x+r*.7,y-r*.7,color,3);if(style==='convert')ring(g,x,y,r,color,2);}else if(['precision','blind'].includes(style)){g.strokeStyle=color;g.lineWidth=2;g.beginPath();g.moveTo(x-r,y);g.quadraticCurveTo(x,y-r*.9,x+r,y);g.quadraticCurveTo(x,y+r*.9,x-r,y);g.stroke();ring(g,x,y,r*.25,color,2);if(style==='blind')line(g,x-r,y+r*.7,x+r,y-r*.7,color,3);}else if(style==='silence'){ring(g,x,y,r,color);line(g,x-r*.7,y+r*.7,x+r*.7,y-r*.7,color,3);}else if(style==='counter'||style==='enchant'||style==='blessing'){line(g,x-r*.6,y+r*.6,x+r*.6,y-r*.6,color,3);line(g,x+r*.6,y+r*.6,x-r*.6,y-r*.6,color,3);star(g,x,y,r*.6,color);}else if(style==='step'||style==='slow'){for(let i=0;i<2;i++)ellipse(g,x+(i?1:-1)*r*.45,y+(i?-1:1)*r*.3,r*.25,r*.6,color);if(style==='slow')line(g,x-r,y+r,x+r,y+r,color,2);}else if(style==='broken'){line(g,x-r*.5,y-r,x-r*.1,y-r*.1,color,3);line(g,x-r*.1,y-r*.1,x-r*.5,y+r,color,3);line(g,x+r*.5,y-r,x+r*.1,y+r*.1,color,3);line(g,x+r*.1,y+r*.1,x+r*.5,y+r,color,3);}else if(style==='root'){for(let i=0;i<3;i++){g.strokeStyle=color;g.lineWidth=2;g.beginPath();g.moveTo(x-r+i*r,y+r*.6);g.bezierCurveTo(x-r+i*r-6,y-r,x-r+i*r+8,y-r*.8,x-r+i*r,y-r);g.stroke();}}else if(style==='freeze'){for(let i=0;i<6;i++){const a=i*TAU/6;line(g,x,y,x+Math.cos(a)*r,y+Math.sin(a)*r,color,2);}}else if(style==='stun'){for(let i=0;i<3;i++)star(g,x+Math.cos(p*TAU+i*TAU/3)*r,y+Math.sin(p*TAU+i*TAU/3)*r*.4,4,color);}else if(style==='bleed'||style==='burn'){shard(g,x,y,r,color,style==='bleed'?Math.PI:0);if(style==='burn')shard(g,x+5,y+3,r*.5,COLORS.gold,-.2);}else if(style==='poison'||style==='curse'){ring(g,x,y,r*.65,color,3);ellipse(g,x-r*.25,y-2,2,3,'#163025');ellipse(g,x+r*.25,y-2,2,3,'#163025');line(g,x-r*.3,y+r*.65,x+r*.3,y+r*.65,color,3);}else if(style==='mirage'||style==='evade'){for(let i=-1;i<=1;i++){g.globalAlpha=i===0?.8:.3;ellipse(g,x+i*10,y-r*.4,r*.3,r*.36,color);g.fillStyle=color;g.fillRect(x+i*10-r*.32,y,r*.64,r);}}else sigil(g,x,y,r,color,p);g.restore();}
function field(g,e,x,y,p,S){const r=(e.radius||1)*S,a=Math.atan2(e.b.y-e.a.y,e.b.x-e.a.x);g.save();g.globalAlpha*=Math.sin(Math.PI*clamp(p));g.strokeStyle=e.color;g.fillStyle=e.color+'20';g.lineWidth=2;
 if(e.shape){g.translate(e.a.x*S,e.a.y*S);g.rotate(a);const length=(e.length||e.range)*S;if(e.shape==='line'){g.fillRect(0,-e.width*S/2,length,e.width*S);g.strokeRect(0,-e.width*S/2,length,e.width*S);for(let i=0;i<8;i++){const xx=(i+p)*length/8;if(e.style==='volley')arrow(g,xx,Math.sin(i)*e.width*S*.3,0,e.color);else shard(g,xx,Math.sin(i*8)*e.width*S*.35,8+12*Math.sin(p*Math.PI),e.color,-.3);}}else{g.beginPath();g.moveTo(0,0);g.arc(0,0,length,-e.angle/2,e.angle/2);g.closePath();g.fill();g.stroke();for(let i=0;i<7;i++){const aa=-e.angle/2+e.angle*i/6;line(g,Math.cos(aa)*length*p*.35,Math.sin(aa)*length*p*.35,Math.cos(aa)*length*p,Math.sin(aa)*length*p,e.color,2);}}}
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
 if(e.style==='tideBurst'){tideBurst(g,e,p,S);}else if(e.style==='waterReflux'){refluxFX(g,e,p,S);}else if(e.style==='stormVortex'){stormField(g,e,p,S);}else if(e.style==='healingRain'){healingRain(g,e,p,S);}else if(e.shape){field(g,e,bx,by,p,S);}else if(e.style==='meteor'){const x=bx+(1-p)*150,y=by-(1-p)*420;line(g,x+50,y-120,x,y,color,15);ellipse(g,x,y,17,21,COLORS.gold);motes(g,x,y,45,1-p,color,11);}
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
  if(unit.passives?.foxAura)root.RemnantFoxArt.aura(g,unit,phase,S);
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
function statusBurst(g,e,p,S){
 if(e.phase!=='impact'||!['waterMark','threat','madness','electricCharge','darkArts'].includes(e.statusType))return;
 const x=e.b.x*S,y=e.b.y*S,water=e.statusType==='waterMark',c=water?'#8cebf6':e.statusType==='darkArts'?'#a8e6b4':'#c7b1fa';
 g.save();g.globalAlpha=(1-p)*.7;g.strokeStyle=c;g.lineWidth=1.3;g.beginPath();g.ellipse(x,y,12+25*p,5+10*p,0,0,TAU);g.stroke();
 for(let i=0;i<5;i++){const a=i*2.4,xx=x+Math.cos(a)*26*p,yy=y-10-Math.sin(p*Math.PI)*(12+i*3);if(water)motif(g,'drop',c,xx,yy,6,10,1-p,a*.08);else shard(g,xx,yy,2.5,c,a);}
 g.restore();
}
function drawPsychicAnchor(g,anchor,now,S,floorY){
 const {available,selected}=anchor;
 const t=reduced()?0:now/1000,scale=1.18*S/60,lit=available&&selected;
 const tint=!available?'#f49776':lit?'#ffde84':'#b398ff',core=lit?'#fff4bf':'#c3faff';
 g.save();g.translate(anchor.x*S,anchor.y*S);
 // Cancel the arena projection before drawing the upright sword and actor-style footprint.
 g.scale(scale,scale/floorY);g.shadowBlur=0;
 g.save();g.scale(1,.5);
 g.fillStyle='#140d30ad';g.beginPath();g.arc(0,0,19,0,TAU);g.fill();
 light(g,0,0,30,tint);ring(g,0,0,15,tint+'99',.9);
 g.rotate(t*.45);g.shadowColor=tint;g.shadowBlur=4*scale;
 for(let i=0;i<4;i++){
  g.rotate(TAU/4);g.strokeStyle=tint;g.lineWidth=lit?2.2:1.5;
  g.beginPath();g.arc(0,0,19,.14,TAU/4-.14);g.stroke();
  shard(g,19,0,lit?5:3.8,lit?'#fff8cb':'#f4eaff',Math.PI/2);
 }
 g.restore();
 light(g,0,0,8,tint);
 g.translate(0,-6+1.7*Math.sin(t*2.2));
 light(g,0,-27,28,tint,.8);
 for(let i=0;i<6;i++){
  const p=(i/6+t*.32)%1;
  g.save();g.globalAlpha*=Math.sin(p*Math.PI)*.9;
  shard(g,(i%2?1:-1)*(6+7*p+Math.sin(i+t*2)*2),-p*44,1.8,core);g.restore();
 }
 const facet=(color,...pts)=>{
  g.fillStyle=color;g.beginPath();g.moveTo(pts[0],pts[1]);
  for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);
  g.closePath();g.fill();
 };
 const blade=g.createLinearGradient(0,-40,0,0);
 blade.addColorStop(0,'#393084');blade.addColorStop(.38,'#8262f4');blade.addColorStop(.8,'#93dcff');blade.addColorStop(1,'#ffffff');
 g.shadowColor=tint;g.shadowBlur=7*scale;
 facet('#f4fcff',0,0,-4,-19,-5,-33,0,-41,5,-33,4,-19);
 g.shadowBlur=0;
 facet(blade,0,-1,-3,-20,-4,-33,0,-40,4,-33,3,-20);
 facet('#38267799',0,-2,0,-39,4,-33,3,-20);
 facet(core,0,-3,-.7,-25,0,-32,.7,-25);
 line(g,0,-41,0,-54,'#30204c',4);
 line(g,-.6,-42,-.6,-54,'#b8b2e2',1.3);
 for(let i=0;i<3;i++)line(g,-2,-46-i*2.5,2,-47-i*2.5,tint,.9);
 shard(g,0,-54,5,tint);shard(g,0,-54,2.7,core);
 for(const side of [-1,1]){
  g.save();g.scale(side,1);
  facet('#261942',0,-42,8,-43,16,-49,13,-40,7,-37,10,-31,1,-37);
  facet(lit?'#d69742':'#8577ba',1,-41,9,-42,15,-48,12,-40,6,-38,9,-32,2,-37);
  facet('#fff9ef',1,-41,9,-42,15,-48,11,-41,5,-39);
  facet('#e5dfff',2,-39,9,-32,3,-36,6,-29,0,-34);
  g.restore();
 }
 shard(g,0,-39,8,'#39275c');shard(g,0,-39,6.5,lit?'#ffbf56':'#83acff');
 light(g,0,-40,9,core);shard(g,0,-40,4,'#ffffff');
 g.restore();
 // Paint the name at the same depth as the blade, independent of its idle bob.
 const text=!available?'Ngoài tầm':lit?'◆ Tâm Kiếm':'Tâm Kiếm';
 const size=Math.max(14,Math.round(12*scale)),x=anchor.x*S,y=anchor.y*S*floorY-70*scale-size*.75;
 g.save();g.scale(1,1/floorY);g.font='bold '+size+'px "Be Vietnam Pro",sans-serif';
 g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=3;g.strokeStyle='#180c32';
 g.fillStyle=!available?'#ffab90':lit?'#ffde84':'#d7c5ff';
 g.strokeText(text,x,y);g.fillText(text,x,y);
 g.restore();
}
function drawPsychicWire(g,wire,now,S){
 const phase=reduced()?0:now/1600,ax=wire.a.x*S,ay=wire.a.y*S,bx=wire.b.x*S,by=wire.b.y*S;
 g.save();g.shadowBlur=0;line(g,ax,ay,bx,by,'#675e9b',3);line(g,ax,ay,bx,by,'#d4d1f5',.8);
 for(const [x,y]of [[ax,ay],[bx,by]]){motif(g,'glow','#c4b4fa',x,y,18,18,.5);shard(g,x,y,3.5,'#def1ff');}
 for(let i=0;i<3;i++){const p=(phase+i/3)%1;star(g,ax+(bx-ax)*p,ay+(by-ay)*p,2.2,'#d8f6ff');}g.restore();
}
const dreamColors={
 attack:'#81dcff',lock:'#8794ff',charm:'#ff96d2',veil:'#86f5ea',prison:'#79caff',
 push:'#879fff',echo:'#6fffd3',nightmare:'#bb85ff',burden:'#698cff',insight:'#8affe6',
 chaos:'#ff609f',speech:'#ce9fff',dread:'#ff6998',memory:'#75edff',surrogate:'#a78eff'
};
function dreamEye(g,x,y,r,c,open=1){
 g.save();g.translate(x,y);
 g.beginPath();g.moveTo(-r,0);
 for(const side of [1,-1])g.quadraticCurveTo(0,-side*r*open,side*r,0);
 g.fillStyle='#100e32';g.fill();g.strokeStyle=c;g.lineWidth=1.8;g.stroke();
 ellipse(g,0,0,.29*r,.38*r*open,c);
 ellipse(g,0,0,.105*r,.32*r*open,'#16092b');
 ellipse(g,-.11*r,-.14*r*open,.076*r,.076*r,'#ffffff');g.restore();
}
// Anchor to the health bar, independent of bobbing, flying and body auras.
function dreamMark(g,x,y,stage,now){
 const mad=stage===3,c=mad?'#ff548f':stage===2?'#cc9aff':'#79deff';
 const phase=reduced()?0:now/330,pulse=mad?Math.sin(phase)*1.5:0;
 g.save();g.translate(x,y);g.globalAlpha=1;
 if(mad){
  light(g,0,0,32+pulse,c);
  for(let i=0;i<8;i++){
   const b=i*TAU/8+phase*.24;
   shard(g,Math.cos(b)*16,Math.sin(b)*16,i%2?4:7+pulse,i%2?c:'#ffb276',b+1.57);
  }
 }
 const r=mad?13:10;
 ellipse(g,0,0,r,r,'#120e2b');ring(g,0,0,r,c,2);
 if(mad)ring(g,0,0,r-3,'#ffb18d',1);
 g.font='900 '+(mad?16:14)+'px "Be Vietnam Pro",sans-serif';g.textAlign='center';g.textBaseline='middle';
 g.fillStyle='#ffffff';g.fillText(String(stage),0,.5);
 if(mad)dreamEye(g,0,-19,13+pulse,c);
 else for(let i=0;i<stage;i++)shard(g,(i-(stage-1)/2)*8,12,4,c);
 g.restore();
}
function drawMindField(g,owner,field,now,S){
 const phase=reduced()?0:now/3000,x=field.x*S,y=field.y*S,r=field.radius*S,c='#85caff';
 g.save();g.translate(x,y);
 ellipse(g,0,0,r,r,'#534cb222');ring(g,0,0,r,c,2.5);ring(g,0,0,r-14,'#c3caff99',1);
 for(let i=0;i<32;i++){
  const b=TAU*i/32+phase*.22;
  g.save();g.rotate(b);
  g.beginPath();g.arc(0,0,r-6,0,.145);g.strokeStyle=i%2?c:'#bd99ff';g.lineWidth=2;g.stroke();
  shard(g,r-7,0,i%4?5:11,'#edeeff',1.57);
  if(i%4===0){
   line(g,r-14,0,r-30,0,c,1);
   dreamEye(g,r-36,0,12,c,.88+.12*Math.cos(phase*4+i));
  }
  g.restore();
 }
 g.font='bold 11px "Be Vietnam Pro",sans-serif';g.textAlign='center';g.fillStyle='#c8dcff';
 g.fillText('Giới Hạn Tâm Linh · '+field.turns,0,-r-9);g.restore();
}

// All floor geometry is expressed in world pixels. The arena camera projects it once.
// The strands converge on the caster, followed by a small healing cross.
function lifeRay(g,e,p,S){
 const x=e.a.x*S,y=e.a.y*S-38,X=e.b.x*S,Y=e.b.y*S-42;
 const c=e.westRay?'#31ffec':'#4effaf',gold=e.westRay?'#bcffff':'#ffe58f';
 g.save();
 if(!reduced()){
  const a=Math.atan2(Y-y,X-x),bend=Math.min(49,Math.hypot(X-x,Y-y)*.32);
  for(const side of [-1,0,1]){
   const f=clamp(p*1.42-.09*Math.abs(side)),tint=side===1?gold:c;
   let u=x,v=y;
   for(let i=0;i<=20;i++){
    const q=Math.max(0,f-(20-i)*.026);
    const d=bend*Math.sin(q*Math.PI)*(.86*side+.24*Math.sin(q*TAU*1.5));
    const h=x+(X-x)*q-Math.sin(a)*d,k=y+(Y-y)*q+Math.cos(a)*d-20*Math.sin(q*Math.PI);
    if(i){
     line(g,u,v,h,k,tint+'44',i*.46);
     line(g,u,v,h,k,tint,i*.15);
     line(g,u,v,h,k,'#f6fff1',i*.052);
     if(i%6===0&&q>0)shard(g,h,k+side*7,3,tint,a);
    }
    u=h;v=k;
   }
   light(g,u,v,24,tint);star(g,u,v,6,'#ffffff');
  }
 }
 const q=reduced()?.5:clamp((p-.57)/.43);
 if(q>0){
  const k=Y-14-17*q;
  g.globalAlpha*=Math.sin(q*Math.PI);
  light(g,X,k,34,c);ring(g,X,k,9+9*q,c,1.4);
  line(g,X-7,k,X+7,k,'#ddffed',4);line(g,X,k-7,X,k+7,'#ddffed',4);
 }
 g.restore();
}
const wizardColors={
 attack:'#b894ff',fire:'#ff7927',shield:'#7aebff',frost:'#58c6ff',meteor:'#ff572a',shock:'#9288ff',
 'poison-pool':'#a2fb44',fireball:'#ffab37',gale:'#66ffcd',mastery:'#d284ff',greatfire:'#ff4425',
 iceprison:'#77f4ff',fortified:'#538bff',exorcism:'#fff5ad',fangshards:'#8bceff',
 thundernova:'#b599ff',blink:'#48e7ff',goldbind:'#ffc243'
};
function acidPool(g,x,y,r,now){
 const p=reduced()?0:now/980;
 g.save();g.translate(x,y);
 g.beginPath();g.arc(0,0,r,0,TAU);g.clip();
 ellipse(g,0,0,r,r,'#18321ebb');
 for(let i=0;i<25;i++){
  const b=i*2.4+p*.13,d=r*Math.sqrt((i+.5)/25)*.9,u=d*Math.cos(b),v=d*Math.sin(b);
  const q=(p*.7+i*.618)%1;
  ellipse(g,u,v,r*.28,r*.23,i%2?'#78dd183a':'#20cd8f44');
  g.globalAlpha=1-q;
  ring(g,u,v,2+12*q,'#cdff67',1.5);
  ellipse(g,u+2,v-3-q*8,2,2,'#f2ffae');
  g.globalAlpha=1;
 }
 ring(g,0,0,r,'#beff4d',4);
 for(let i=0;i<8;i++){
  const a=i*TAU/8+p*.4;
  g.beginPath();g.arc(0,0,r*.94,a,a+.42);g.strokeStyle='#bcff76';g.lineWidth=1.6;g.stroke();
 }
 g.restore();
}
const warlockColors={
 attack:'#c681ff',drain:'#f34d88',armor:'#ff435f',chain:'#b69dff',curse:'#b9f454',
 harvest:'#b95aff',convert:'#57defe',eclipse:'#ffbb63',sunder:'#929dff',apocalypse:'#ff345a',
 soulpursuit:'#4effce',nightdemon:'#c478ff',soulreaper:'#76e8ff',soulfurnace:'#ff813a',
 reversal:'#ec8bff',indeterminate:'#dbabff',demonward:'#9781ff',bloodeclipse:'#ff3174'
};
// One projected circle, with alternating bands of runes and a rotating inner lattice.
function grimoireCircle(g,x,y,r,c,phase,n){
 g.save();g.translate(x,y);g.rotate(phase);
 ellipse(g,0,0,r,r,'#190d36a0');
 ring(g,0,0,r,c,2);ring(g,0,0,r*.94,c+'99',1);ring(g,0,0,r*.73,c,1);
 for(let i=0;i<n;i++){
  g.rotate(TAU/n);
  const angle=TAU*2/n;
  line(g,r*.72,0,r*.72*Math.cos(angle),r*.72*Math.sin(angle),c+'87',1.2);
  shard(g,r*.73,0,r*.07,'#fff2dd',0);
  for(let j=-1;j<=1;j++){
   const u=r*.83,v=r*.14*j,k=r*.04;
   line(g,u-k,v,u+k,v,c,1.6);
   line(g,u+k,v,u,v+(i%2?1:-1)*k,c,1.4);
   if(j===0)line(g,u-k,v,u,v-k,c,1.3);
  }
 }
 g.restore();
}
function demonWard(g,x,y,r,now){
 const phase=reduced()?0:now/2600,c=warlockColors.demonward;
 grimoireCircle(g,x,y,r,c,phase,8);
 g.save();g.translate(x,y);g.rotate(-phase);
 for(let i=0;i<4;i++){
  g.rotate(TAU/4);
  const d=r*(.46+.05*Math.cos(phase*5));
  light(g,d,0,21,c);shard(g,d,0,10,'#e4ebff',1.57);
  line(g,d-10,0,d-21,0,c,2);
 }
 ring(g,0,0,r*.23,c);star(g,0,0,12,'#eedcff');g.restore();
}
const rangerColors={
 attack:'#a3ffcb',shot:'#68febe',snare:'#f2cb88',retreat:'#80fbdc',pierce:'#70dfff',thorns:'#addf65',
 hawkeye:'#ffdf83',rain:'#7ee2ff',volley:'#78ffbe',tempest:'#ff873d',twin:'#63ffde',starpursuit:'#90aaff',
 venomtrap:'#c9ff47',smokecloud:'#78daba',ragearrow:'#ff4757',soulbreak:'#52dcff',remnantbow:'#da88ff',
 sovereign:'#ffcc50',bloodspirit:'#ff657d',transfer:'#90ebff'
};
// The persistent footprint and the trigger use the same trap center and radius.
function rangerTrap(g,id,x,y,r,phase,snap=0){
 const c=rangerColors[id],teeth=id==='snare',venom=id==='venomtrap';
 g.save();g.translate(x,y);
 ellipse(g,0,0,r,r,c+'12');ring(g,0,0,r,c+'ba',1.4);
 ring(g,0,0,20,'#12201f',5);ring(g,0,0,20,c,1.4);
 for(let i=0;i<8;i++){
  const a=i*TAU/8;
  shard(g,(r-4)*Math.cos(a),(r-4)*Math.sin(a),4,c,a+1.57);
 }
 if(teeth){
  for(const d of [-1,1]){
   g.save();g.scale(1,d);
   g.beginPath();g.moveTo(-22,0);g.quadraticCurveTo(0,39*(1-snap),22,0);
   g.strokeStyle='#33211b';g.lineWidth=6;g.stroke();g.strokeStyle=c;g.lineWidth=3;g.stroke();
   for(let i=-2;i<=2;i++)shard(g,i*7,(14-i*i*2)*(1-snap),8,'#fff0d3',i*.23);
   g.restore();
  }
 }else if(venom){
  for(let i=0;i<3;i++){
   const a=phase*.3+i*TAU/3;
   ring(g,Math.cos(a)*10,Math.sin(a)*10,7+snap*8,c,2);
  }
  for(let i=0;i<10;i++){
   const f=(phase*.63+i*.31)%1;
   ellipse(g,Math.sin(i*7)*19,-22*f,2,2,c);
  }
 }else{
  for(let i=0;i<10;i++){
   const a=i*TAU/10;
   g.save();g.rotate(a);g.translate(0,-14-12*snap);
   shard(g,0,0,12+snap*15,c,.29);line(g,0,0,2,-9,'#eefbc1',1);g.restore();
  }
 }
 star(g,0,0,6+Math.sin(phase)*2,'#fff8d9');g.restore();
}
function rangerMist(g,x,y,r,now){
 const phase=reduced()?0:now/2300;
 g.save();g.translate(x,y);g.beginPath();g.arc(0,0,r,0,TAU);g.clip();
 ellipse(g,0,0,r,r,'#132e3d75');
 for(let i=0;i<22;i++){
  const b=i*2.4+phase*.4,d=r*Math.sqrt((i+.5)/22)*.88,R=r*(.23+.08*Math.sin(i+phase));
  const u=Math.cos(b)*d,v=Math.sin(b)*d;
  ellipse(g,u,v,R,R*.84,i%2?'#92d5c842':'#27596172');
  g.beginPath();g.arc(u,v,R*.82,b,b+1.8);g.strokeStyle='#b4ffe76e';g.lineWidth=1.3;g.stroke();
 }
 ring(g,0,0,r,'#9bfedb',3);g.restore();
}
const fighterColors={
 endurance:'#ffe293',attack:'#b5e6ff',strike:'#70dbff',combo:'#ffce71',bleed:'#ff4966',break:'#ffa446',
 dusk:'#ac8bff',thunderbreak:'#72caff',armybreaker:'#ff6943',sweep:'#88eaff',
 quake:'#ffb54c',bloodstorm:'#ff395b',wind:'#65f7ae',golden:'#ffcc53',
 rally:'#ffab4f',counter:'#b4eaff','iron-aegis':'#61dfff','blood-pact':'#f93263',
 ascendance:'#ffe081',riposte:'#fff098'
};
const paladinColors={
 attack:'#ffe291',smite:'#ffb945',shield:'#6adcff',bash:'#ffc161',judgment:'#ff8a39',
 leap:'#ffda70',verdict:'#fff094','divine-blessing':'#ffe672',radiance:'#ffbe42',
 heavenhammer:'#ffa23c','protection-seal':'#68e8ff',sanctuary:'#73ffd8',edict:'#ffb652',
 purelight:'#77ffe2',sunlight:'#ffdb69','divine-sentence':'#c1aaff','celestial-dome':'#86caff',
 dragonquake:'#ff7333','aftershock-hit':'#ff9e4f'
};
const rogueColors={
 attack:'#c5eaff',dagger:'#86e5ff',evasion:'#bb9cff',finisher:'#ff4669',step:'#72eeff',
 backstab:'#ffab77',enchant:'#cb79ff',assassinate:'#ff437f',mirage:'#a696ff',
 storm:'#8cddff',opportunist:'#ec81ff',smoke:'#cb99ff','poison-twin':'#93ff66',
 'void-step':'#9772ff','blade-fan':'#73ffdf',heartbreak:'#ff3e65','reprisal-hit':'#ffcf75','death-seal':'#ff367c'
};
// Direct hits can also have a floor component. Draw it once in unprojected
// arena coordinates, separate from the upright hit flash and weapon trail.
const crimsonColors={
 attack:'#ff496e',twin:'#ff365c',step:'#ff6996',darkblade:'#dc3369',hide:'#ac80ed',dance:'#ff376b',
 deathblade:'#ffbb61',bloodseal:'#ff2345',dart:'#ff7651',escape:'#db8aff',shadow:'#ca649f',
 pulse:'#ff2855',breath:'#ffc07c',pursuit:'#ff4479',final:'#ff3154',siphon:'#ff7199'
};
const tideColors={
 attack:'#53dfff',tide:'#50acff',step:'#83ffda',wind:'#a7ffcf',reflux:'#63ecff',rebirth:'#62ffc6',harmony:'#9cebff',tidewind:'#62ffd4',
 edge:'#48a7ff',return:'#afffea',inscribe:'#55eeff',undertow:'#848aff',concord:'#ffe58e',accord:'#60ffcb',twin:'#65cbff',
 'twin-second':'#aeffdb',mark:'#73dbff',burst:'#a7fbff',wave:'#94ffd9','mark-shield':'#7feaff'
};
const lionColors={
 attack:'#ffe1a0',echo:'#cdb3ff',force:'#8eeaff',swap:'#bea1ff',thread:'#bbd6ff',
 pincer:'#ffcc71',aegis:'#7bcdff',bloodlion:'#ff5464',sworddash:'#82eaff',bloodslash:'#ff597f',
 confluence:'#c57aff',lionfist:'#ff9a41',liondance:'#ffce66',pride:'#ffd66a',goldmane:'#fff19b'
};
const songColors={
 attack:'#ffe589',dissonance:'#ff9487',courage:'#ffb03e',serenity:'#71ffbb',shelter:'#87e5ff',
 concerto:'#ffb0e4',echo:'#7affd8',lifeline:'#cbff87',resonance:'#ff809f',harmony:'#ffe988',
 delay:'#bb9fff',tuning:'#70efff',guidance:'#aeff97',duet:'#ff99cd',coda:'#fff3ae'
};
const outlawColors={
 attack:'#ffdb99',flank:'#79edfe',challenge:'#ffd36a',disarm:'#ffa47c',hook:'#bbecff',
 heist:'#ffc151',opportunity:'#fbe081',escape:'#82caff',siphon:'#44edea',pressure:'#b7a3ff',
 taunt:'#ff6671',feint:'#98d5ff',opening:'#ff9656',shatter:'#ff8039',riposte:'#88deff'
};
function martialFloor(g,e,p,S=60){
 if(e.area||e.ground||e.passive||reduced()||(!e.forestMove&&!e.ironId&&!e.somnusId&&!e.talosId&&!e.ravenId&&!e.robinId&&!e.tideId&&!e.lionId&&!e.songId&&!e.banditId&&!e.dreamId&&e.casterFamily!=='Wizard'&&e.casterFamily!=='Warlock'&&e.casterFamily!=='Ranger'&&!['Fighter','Paladin','Rogue'].includes(e.martialFamily)))return;
 martialTrails(g,e,p,S,true);
}
function martialTrails(g,e,p,S,floor=false){
 const paladin=e.martialFamily==='Paladin',rogue=e.martialFamily==='Rogue',ranger=e.casterFamily==='Ranger',warlock=e.casterFamily==='Warlock',wizard=e.casterFamily==='Wizard';
 const anastasia=e.dreamId;
 const id=e.ironId||e.somnusId||e.talosId||e.ravenId||e.robinId|| (e.tideId?e.tideId:e.lionId?e.lionId:e.songId?e.songId:e.banditId?e.banditId:anastasia?anastasia:e.riposte&&!rogue&&!ranger?'riposte':e.skillId?.replace(/^(fighter|paladin|rogue|ranger|warlock|wizard)-/,''));
 const spectral=e.lionId&&e.fromSword&&['echo','pincer','liondance','bloodslash'].includes(id);
 const c=e.forestMove?e.forestColor:e.ironId?ironColors[id]:e.somnusId?somnusColors[id]:e.talosId?talosColors[id]:e.ravenId?ravenColors[id]:e.robinId?(e.shadowEcho?'#b54179':crimsonColors[id]):spectral?'#af95ff':ranger&&id==='twin'&&e.waveIndex===1?'#ffffff':(e.tideId?tideColors:e.lionId?lionColors:e.songId?songColors:e.banditId?outlawColors:anastasia?dreamColors:wizard?wizardColors:warlock?warlockColors:ranger?rangerColors:rogue?rogueColors:paladin?paladinColors:fighterColors)[id];
 const movement=e.forestMove==='ambush'||e.forestMove==='coil'||e.forestMove==='stride'||e.forestMove==='blink'||e.forestMove==='pounce'||e.forestMove==='charge'||e.forestMove==='dive'||!!e.ironId||!!e.talosId||!!e.ravenId||!!e.robinId||!!e.tideId||!!e.banditId||wizard&&id==='blink'||ranger&&id==='retreat'||paladin&&id==='leap'||rogue&&(id==='void-step'||id==='assassinate');
 if(!c||!['cast','travel','impact'].includes(e.phase)&&!(movement&&e.phase==='transit'))return false;
 const x=e.a.x*S,y=e.a.y*S,X=e.b.x*S,Y=e.b.y*S,a=Math.atan2(Y-y,X-x);
 const travel=e.phase==='travel',cast=e.phase==='cast',impact=e.phase==='impact';
 const t=1-(1-p)**3,shine=Math.sin(Math.PI*p),r=e.radius*S;
 g.save();g.lineCap='round';g.lineJoin='round';g.shadowColor=c;g.shadowBlur=0;
 g.globalAlpha*=impact?1-p*p:cast?Math.min(1,p*4):1;
 // Deterministic particles keep a continuous trajectory across frames.
 const seed=i=>Math.abs(Math.sin(17.837*i+9.83)*1597)%1;
 const white=e.shadowEcho?'#ecb3d8':'#fff9df';
 function flare(u,v,size,rotation=0){
  light(g,u,v,size*1.6,c,.95);
  g.save();g.translate(u,v);g.rotate(rotation);
  for(const [length,width,tint] of [[size,3,c],[size*.85,1.3,white],[size*.4,2,e.shadowEcho?'#ffdbea':'#ffffff']]){
   g.fillStyle=tint;g.beginPath();g.moveTo(-length,0);g.lineTo(0,-width);
   g.lineTo(length,0);g.lineTo(0,width);g.closePath();g.fill();g.rotate(Math.PI/2);
  }
  star(g,0,0,size*.21,white);g.restore();
 }
 function seal(u,v,R,tilt,count=12,rotation=p*.36){
  g.save();g.translate(u,v);g.scale(1,tilt);g.rotate(rotation);
  ring(g,0,0,R,c,1.4);ring(g,0,0,R*.87,c+'99',1);
  for(let i=0;i<count;i++){
   g.rotate(TAU/count);
   shard(g,R*.94,0,i%3?3:6,i%3?c:white,Math.PI/2);
   arc(0,0,R*.79,.06,TAU/count-.06,1,c);
  }
  g.restore();
 }
 function embers(u,v,R,n,up){
  for(let i=0;i<n;i++){
   const h=seed(i)*TAU,f=(p*.8+seed(i+1))%1,d=R*(.3+.7*seed(i+3));
   const dx=Math.cos(h)*d,dy=Math.sin(h)*d*.4-up*f;
   shard(g,u+dx,v+dy,(2+4*seed(i+7))*Math.sin(f*Math.PI),i%3?c:white,dx*.006);
  }
 }
 function wings(u,v,size){
  for(const side of [-1,1]){
   g.save();g.translate(u,v);g.scale(size*side,size);
   for(let i=0;i<6;i++){
    const w=72-i*7,h=-54+i*14;
    g.beginPath();g.moveTo(6,8+i*2);g.quadraticCurveTo(w*.68,h+21,w,h);
    g.quadraticCurveTo(w-9,h+25,6,16+i*2);
    g.fillStyle=i%2?c+'aa':c+'65';g.fill();g.strokeStyle=white;g.lineWidth=1;g.stroke();
   }
   g.restore();
  }
 }
 function bolt(u,v,height,lean){
  const step=Math.floor(9*p);
  g.beginPath();g.moveTo(u,v);
  for(let i=1;i<=12;i++){
   const dx=(seed(step*17+i)-.5)*26+lean*i/12;
   const bx=u+dx,by=v-height*i/12;g.lineTo(bx,by);
   if(i%4===1){g.lineTo(bx+dx*.6,by-12);g.lineTo(bx+(dx<0?-23:23),by-23);g.moveTo(bx,by);}
  }
  for(const [w,tint]of [[10,c+'47'],[4,c],[1.6,'#ffffff']]){g.strokeStyle=tint;g.lineWidth=w;g.stroke();}
 }
 function shatter(u,v,reach){
  for(let i=0;i<11;i++){
   const h=TAU*i/11,d=reach*(.5+.5*seed(i))*t;
   g.save();g.translate(u,v);g.rotate(h);
   g.beginPath();g.moveTo(0,0);g.lineTo(d*.38,3);g.lineTo(d*.59,-5);g.lineTo(d,1);
   g.strokeStyle='#311816';g.lineWidth=4;g.stroke();g.strokeStyle=c;g.lineWidth=1.4;g.stroke();
   g.restore();
   const dx=Math.cos(h)*d,dy=Math.sin(h)*d*.58;
   shard(g,u+dx,v+dy-32*shine,4+seed(i)*9,'#543b33',h+p*6);
   shard(g,u+dx,v+dy-32*shine,2+seed(i)*5,c,h+p*6);
  }
 }
 function arc(u,v,R,b,end,w,color){
  g.strokeStyle=color;g.lineWidth=w;g.beginPath();g.arc(u,v,R,b,end);g.stroke();
 }
 // Tapered double-edged trails with a bright leading edge.
 function blade(u,v,R,b,end,w){
  const low=Math.min(b,end),high=Math.max(b,end);
  arc(u,v,R-w*.4,low,high,w*1.55,c+'32');
  arc(u,v,R-w*.25,low,high,w*.95,c+'55');
  g.beginPath();
  for(let i=0;i<=24;i++){
   const f=i/24,h=b+(end-b)*f,d=R-w*Math.sin(f*Math.PI);
   g.lineTo(u+d*Math.cos(h),v+d*Math.sin(h));
  }
  g.arc(u,v,R,end,b,end>b);g.closePath();g.fillStyle=c+'c9';g.fill();
  arc(u,v,R,Math.min(b,end),Math.max(b,end),1.7,e.shadowEcho?'#e9aacb':'#fffceb');
  arc(u,v,R-w*.45,low+(high-low)*.18,high,1,c);
  flare(u+R*Math.cos(end),v+R*Math.sin(end),Math.max(7,w*1.3),end+.6);
 }
 function sparks(u,v,R,n,angle=0){
  for(let i=0;i<n;i++){
   const b=i*2.4+angle,d=R*(.4+.6*((i*7)%11)/10)*t;
   const dx=Math.cos(b),dy=Math.sin(b);
   shard(g,u+dx*d*1.28,v+dy*d*1.28+p*p*13,(3+seed(i)*9)*(1-p),i%3?c:white,b+1.57);
   line(g,u+dx*d,v+dy*d,u+dx*(d+9*(1-p)),v+dy*(d+9*(1-p)),i%3?c:'#fff6ce',1+i%2);
  }
 }
 // Robin and her shadow share every path, blade and particle seed.
 function crimson(){
  const h=y-41,k=Y-41,second=e.waveIndex===1,side=second?-1:1;
  const glint=e.shadowEcho?'#f7c0dc':'#fff3d8',ruby=e.shadowEcho?'#85234f':'#f41649';
  function knife(u,v,b,l){
   g.save();g.translate(u,v);g.rotate(b);
   g.fillStyle=ruby;g.beginPath();g.moveTo(-l*.8,0);g.lineTo(-l*.28,-l*.23);
   g.quadraticCurveTo(0,-l*.3,l,0);g.lineTo(-l*.24,l*.16);g.closePath();g.fill();
   line(g,-l*.46,0,l,0,glint,1.6);line(g,-l*.34,-l*.28,-l*.34,l*.28,c,2);
   shard(g,-l*.38,0,l*.16,glint);g.restore();
  }
  function petals(u,v,R,n){
   for(let i=0;i<n;i++){
    const b=seed(i)*TAU+.55*p,d=R*(.18+.82*seed(i+4))*t;
    const U=u+d*Math.cos(b),W=v+d*Math.sin(b)*.8+p*12;
    shard(g,U,W,(3+seed(i+6)*7)*(1-p),i%3?c:ruby,b+4*p);
    if(i%4===0)line(g,U,W,U-10*Math.cos(b),W-8*Math.sin(b),glint,1);
   }
  }
  function sigil(u,v,R,n){
   for(let i=0;i<n;i++){
    const b=TAU*i/n+p;
    g.beginPath();g.moveTo(u,v);
    for(const sign of [1,-1]){
     const m=b+sign*.52;
     g.quadraticCurveTo(u+R*.78*Math.cos(m),v+R*.78*Math.sin(m),u+(sign>0?R*Math.cos(b):0),v+(sign>0?R*Math.sin(b):0));
    }
    g.fillStyle=c+'40';g.fill();g.strokeStyle=c;g.lineWidth=1.4;g.stroke();
   }
   flare(u,v,R*.5,p);
  }
  if(floor){
   if(cast)ring(g,x,y,24-10*p,c,1.3);
   if(impact){
    g.globalAlpha*=1-p;
    if(['hide','shadow','step','escape'].includes(id))sigil(X,Y,39*t,6);
    else ring(g,X,Y,9+22*t,c,1.7);
   }
   return;
  }
  if(cast){
   light(g,x,h,33,c);
   for(const j of [-1,1]){
    const b=a+j*(2.4-1.5*p);
    knife(x+28*Math.cos(b),h+21*Math.sin(b),a-j*(1-p),14+5*p);
    arc(x,h,30,b-.55,b+.55,1.4,c);
   }
   flare(x,h,15*p,p*2);return;
  }
  if(id==='dance'&&impact){
   // One projected disc per cast, including the copied dance.
   g.save();g.translate(X,Y);g.beginPath();g.arc(0,0,r,0,TAU);g.clip();
   light(g,0,0,r,c);ring(g,0,0,r,c,4);ring(g,0,0,r*.93,glint,1);
   sigil(0,0,r*(.28+.35*t),8);
   for(let i=0;i<12;i++){
    const b=i*TAU/12+p*2.6,d=r*(.86-.54*p);
    blade(0,0,d,b-.47,b,7);
    knife(Math.cos(b)*d,Math.sin(b)*d,b+2.12,15);
   }
   petals(0,0,r,35);g.restore();return;
  }
  if(travel||e.phase==='transit'){
   const flight=['twin','dart','dance'].includes(id);
   const bend=id==='twin'?side*33:id==='dart'?0:id==='siphon'?-19:12;
   const curve=f=>{const z=Math.sin(f*Math.PI)*bend;return [x+(X-x)*f-z*Math.sin(a),h+(k-h)*f+z*Math.cos(a)];};
   const [u,v]=curve(p);
   if(id==='hide'){
    const open=1-p;
    for(const sign of [-1,1]){
     g.beginPath();g.moveTo(u-37,v);g.quadraticCurveTo(u,v+sign*44*open,u+37,v);
     g.strokeStyle=c;g.lineWidth=3;g.stroke();
    }
    shard(g,u,v,16*open,glint);petals(u,v,38,18);return;
   }
   if(id==='step'&&travel){petals(u,v,38,18);return;}
   if(flight||['step','pursuit','shadow','siphon','escape'].includes(id)){
    for(const j of [-1,0,1]){
     g.beginPath();
     for(let i=0;i<=20;i++){
      const f=Math.max(0,p-i*.028),[U,W]=curve(f),w=j*Math.sin(i*.13)*(flight?5:14);
      g.lineTo(U-w*Math.sin(a),W+w*Math.cos(a));
     }
     g.lineWidth=j?1.5:5;g.strokeStyle=j?glint:c+'af';g.stroke();
    }
    light(g,u,v,22,c);
    if(flight)knife(u,v,a+(id==='dart'?0:side*TAU*p),id==='dart'?21:17);
    else flare(u,v,id==='siphon'?13:21,a);
    return;
   }
   const b=a+side*(3.9*p-2.05);
   blade(u,v,id==='darkblade'?45:33,b-side*2.48,b,id==='bloodseal'?13:8);
   if(id==='final'||id==='pulse')blade(u,v,26,-b+2.1,-b,6);
   return;
  }
  light(g,X,k,42,c);
  if(id==='hide'||id==='shadow'||id==='escape'||id==='step'){
   const n=id==='escape'?3:id==='shadow'?5:2;
   for(let j=0;j<n;j++){
    const b=j*TAU/n+3*p;
    blade(X,k+27-50*t,23+12*t,b,b+TAU/n*.86,6);
   }
   petals(X,k,48,21);return;
  }
  if(id==='deathblade'||id==='breath'){
   for(const j of [-1,1])knife(X+j*19*(1-t),k,j*.78+1.57,32);
   if(id==='deathblade')sigil(X,k,33*t,7);
   else{ring(g,X,k,33-26*t,c,2);petals(X,k,45,12);}
   return;
  }
  if(id==='pulse'){
   const points=[-41,0,-19,0,-10,-11,-2,18,6,-23,13,0,41,0];
   g.beginPath();for(let i=0;i<points.length;i+=2)g.lineTo(X+points[i]*t,k+points[i+1]*shine);
   g.strokeStyle=c;g.lineWidth=5;g.stroke();g.strokeStyle=glint;g.lineWidth=1.5;g.stroke();
   ring(g,X,k,34*t,c,2);return;
  }
  const b=id==='dart'?a:id==='darkblade'?2.34:id==='pursuit'?a+.25:side*.8;
  const size=id==='final'?76:id==='darkblade'?57:39;
  if(id==='bloodseal')sigil(X,k,34*t,second?8:4);
  if(id==='twin'||id==='dart')knife(X,k,a,23*(1-p));
  if(id==='final'){
   sigil(X,k,45*t,9);
   for(let i=0;i<6;i++)flare(X+Math.cos(i*TAU/6)*47*t,k+Math.sin(i*TAU/6)*47*t,19,i*TAU/6);
  }
  flare(X,k,size*shine,b);
  for(const j of [-1,1]){
   const U=X+j*size*Math.cos(b)*t,W=k+j*size*Math.sin(b)*t;
   line(g,X,k,U,W,c,6*(1-p)+.3);line(g,X,k,U,W,glint,1.5);
  }
  petals(X,k,size,16);
 }
 // Roses, compass bearings and violet claw trails belong to the same soul bond.
 function raven(){
  const h=y-47,k=Y-39,gun=e.ravenGun,fin=id==='final';
  const paw=['claw','commanded-pounce','cross-pounce','hound-landing'].includes(id);
  const petals=(u,v,R,n)=>{
   for(let i=0;i<n;i++){
    const b=TAU*i/n+p*.9,d=R*(.3+.7*seed(i+3))*t;
    g.save();g.translate(u+d*Math.cos(b),v+d*Math.sin(b)-shine*12);g.rotate(b+p*4);
    g.beginPath();g.moveTo(-6,0);g.quadraticCurveTo(1,-7,7,0);g.quadraticCurveTo(2,5,-6,0);
    g.fillStyle=i%3?'#e33159':'#ffa99c';g.fill();g.restore();
   }
  };
  const compass=(u,v,R)=>{
   seal(u,v,R,1,16);
   for(let i=0;i<8;i++){
    const b=i*TAU/8+p*.36;
    shard(g,u+R*.69*Math.cos(b),v+R*.69*Math.sin(b),R*(i%2?.13:.27),i%2?c:white,b+Math.PI/2);
   }
   star(g,u,v,R*.38,c);
  };
  const claws=(u,v,size)=>{
   for(let i=-1;i<=1;i++)blade(u-24+i*9,v+i*6,size+i*3,-1.18+.5*p,-.9+1.8*t,6);
  };
  if(floor){
   const u=impact?X:x,v=impact?Y:y;
   if(e.phase==='transit'||travel&&paw){
    const q=x+(X-x)*p,w=y+(Y-y)*p;
    for(let i=-1;i<=1;i++)line(g,x-i*8*Math.sin(a),y+i*8*Math.cos(a),q,w,c+'95',2);
   }else if(id==='summon'||id==='oath'||id==='rose'||id==='bind'||fin){
    compass(u,v,(fin?46:32)*(.5+.5*shine));
   }else ring(g,u,v,9+17*shine,c+'77',1.6);
   return;
  }
  if(e.phase==='transit'){
   for(let i=-1;i<=1;i++)line(g,x,h+i*6,x+(X-x)*p,h+(Y-y)*p+i*6,c+'ac',2);
   return;
  }
  if(cast){
   const u=x+Math.cos(a)*20,v=h+Math.sin(a)*10;
   if(gun||id==='summon')compass(u,v,(fin?34:18)*(.4+.6*p));
   else blade(x,h,20+12*p,a-1.4,a-1.35+1.8*p,5);
   embers(u,v,24,9,24);flare(u,v,6+12*p,a);return;
  }
  if(id==='slash'){
   const R=e.ravenLength*S,b=a-e.angle/2;
   if(travel){
    g.fillStyle=c+'25';g.beginPath();g.moveTo(x,y);g.arc(x,y,R,b,b+e.angle);g.closePath();g.fill();
    blade(x,y,R,b,b+e.angle*(.02+.98*t),14);
   }else for(let j=0;j<3;j++)arc(x,y,R*(.45+.25*j)*t,b,b+e.angle,3-j,c);
   return;
  }
  if(impact&&(id==='burst'||id==='landing'||id==='hound-landing')){
   const R=r||2*S;
   ring(g,X,Y,R,c,1.5);compass(X,Y,R*(.25+.74*t));
   if(id==='burst'){sparks(X,Y,R*.75,24);petals(X,Y,R,16);}
   else {shatter(X,Y,R);claws(X,Y,45);}
   flare(X,Y,28*shine);return;
  }
  if(id==='rose'){
   for(let i=0;i<6;i++){
    const b=i*TAU/6+p;blade(x+12*Math.cos(b),h+12*Math.sin(b),14+shine*13,b-1,b+1,8);
   }
   petals(x,h,69,19);flare(x,h,14*shine);return;
  }
  if(id==='summon'||id==='landing'||id==='bind'||id==='oath'||e.guideShield||id==='agile'){
   if(id==='oath'){
    const q=x+(X-x)*t,w=h+(k-h)*t-36*shine;
    flare(q,w,12*shine);petals(q,w,24,8);
   }
   const u=travel?x+(X-x)*p:X,v=travel?h+(k-h)*p-32*shine:k;
   if(travel)for(let j=-1;j<=1;j++){
    g.beginPath();g.moveTo(x,h);g.quadraticCurveTo((x+u)/2,(h+v)/2-32+j*17,u,v);
    g.strokeStyle=j?c:white;g.lineWidth=j?2:3;g.stroke();
   }
   compass(u,v,(id==='summon'?38:25)*(.5+.5*shine));embers(u,v,38,15,46);
   if(id==='summon')claws(u,v,31);
   if(id==='bind'||e.guideShield)star(g,u,v,15,white);
   return;
  }
  if(paw||id==='attack'&&!gun){
   const u=travel?x+(X-x)*t:X,v=travel?h+(k-h)*t:k;
   if(paw)claws(u,v,31);else blade(u,v,34,a-2,a-1.85+3.6*t,10);
   if(impact)sparks(u,v,32,9);return;
  }
  if(travel){
   const u=x+(X-x)*p,v=h+(k-h)*p;
   g.save();g.translate(u,v);g.rotate(Math.atan2(k-h,X-x));
   const L=Math.min(Math.hypot(X-x,k-h)*p,fin?160:82);
   for(const [w,color]of [[fin?22:12,c+'42'],[5,c],[2,white]])line(g,-L,0,0,0,color,w);
   if(id==='cross'||fin)for(const side of [-1,1]){
    g.beginPath();g.moveTo(-L,side*17);g.quadraticCurveTo(-L*.5,-side*24,0,0);
    g.strokeStyle=side>0?'#ff7183':c;g.lineWidth=3;g.stroke();
   }
   if(id==='guide'||id==='hunt-order')compass(0,0,15);
   flare(0,0,fin?23:11);g.restore();return;
  }
  if(fin||id==='shot'||id==='guide')compass(X,k,(fin?54:31)*t);
  if(id==='hunt'||id==='hunt-order'||id==='cross')claws(X,k,32);
  if(id==='cross'||fin)for(const b of [-.74,.74])blade(X,k,39,b-1.3,b+1.3,8);
  sparks(X,k,fin?79:36,fin?24:11);flare(X,k,fin?40:16,a);
  if(fin||id==='shot')petals(X,k,fin?85:48,fin?22:9);
 }
 function talos(){
  const h=y-42,k=Y-42,ray=id==='storm'||id==='beam';
  const self=['armor','chain','ring','tempest','bloodline'].includes(id)&&!e.triggered;
  const u=self?x:X,v=self?y:Y;
  function hex(cx,cy,R,b){
   for(let j=0;j<6;j++){
    const q=b+j*TAU/6,l=q+TAU/6;
    line(g,cx+R*Math.cos(q),cy+R*Math.sin(q),cx+R*Math.cos(l),cy+R*Math.sin(l),c,2);
    shard(g,cx+R*Math.cos(q),cy+R*Math.sin(q),5,white,q);
   }
  }
  function flash(x1,y1,x2,y2,w=2){
   const dx=x2-x1,dy=y2-y1,D=Math.hypot(dx,dy)||1;
   g.beginPath();g.moveTo(x1,y1);
   for(let j=1;j<12;j++){
    const f=j/12,z=Math.sin(f*Math.PI)*(seed(j+Math.floor(p*10)*17)-.5)*Math.min(28,D*.45);
    g.lineTo(x1+dx*f-z*dy/D,y1+dy*f+z*dx/D);
   }
   g.lineTo(x2,y2);
   for(const [width,tint]of [[w*5,c+'36'],[w*2,c],[w*.75,'#faffff']]){
    g.lineWidth=width;g.strokeStyle=tint;g.stroke();
   }
  }
  if(floor){
   const U=impact?u:x,W=impact?v:y;
   if(id==='step'&&e.phase==='transit'){flash(x,y,X,Y);return;}
   if(self||id==='magnet'||id==='step')seal(U,W,14+21*shine,1,6);
   else if(id==='shock'&&impact){shatter(X,Y,38);hex(X,Y,39*t,.5);}
   else ring(g,U,W,8+18*shine,c+'88',1.4);
   return;
  }
  if(cast){
   if(id==='shock'){embers(x,h,21,10,37);return;}
   if(id==='attack'||id==='windblade')blade(x,h,30,a+.5,a+.55+p*1.2,6);
   else{hex(x,h,9+p*18,p*.67);flare(x,h,6+p*9);embers(x,h,30,11,32);}
   return;
  }
  if(ray){
   const reach=e.range*S,half=e.width*S/2;
   g.save();g.translate(x,y);g.rotate(a);
   if(id==='beam'){
    const L=reach*(travel?Math.min(1,p*2.8):1);
    g.fillStyle='#6758ff33';g.fillRect(0,-half,L,half*2);
    for(const side of [-1,1]){
     line(g,0,half*side,L,half*side,c,1.4);
     flash(0,0,L,half*.7*side,1.6);
    }
    flash(0,0,L,0,4);flare(L,0,21);
   }else{
    const q=reach*(travel?p:1),R=half*(impact?1-p:1);
    for(let j=0;j<5;j++){
     const b=p*TAU+j*1.3;
     blade(q-j*5,0,Math.max(6,R*(1-j*.13)),b,b+2.6,5);
    }
    sparks(q,0,R,12);
   }
   g.restore();return;
  }
  if(id==='rain'||id==='storm-ring'||id==='thunderfield'||id==='tempest'&&!e.triggered){
   const R=r||1.8*S;
   if(travel){
    flash(x,h,u,v-40,1.4);flare(u,v-40,12);return;
   }
   ring(g,u,v,R,c,1.6);seal(u,v,R*(.4+.6*t),1,12);
   if(id==='rain'){
    for(let j=0;j<27;j++){
     const q=j*2.4,d=R*Math.sqrt(j/28),f=(p+seed(j))%1;
     const U=u+Math.cos(q)*d,W=v+Math.sin(q)*d;
     line(g,U+6*(1-f),W-64*(1-f),U+6*(1-f)+2,W-64*(1-f)-13,c,1.6);
     if(f>.64)star(g,U,W,7*f,'#a3ffd3');
    }
   }else{
    hex(u,v,R*.82,p*.45);
    for(let j=0;j<6;j++){
     const q=j*TAU/6+p*.45,U=u+Math.cos(q)*R*.82,W=v+Math.sin(q)*R*.82;
     if(id==='storm-ring')flash(U,W,u+Math.cos(q+TAU/6)*R*.82,v+Math.sin(q+TAU/6)*R*.82,1);
     else if(id==='tempest')blade(u,v,R*.65,q,q+.8,7);
     else if(j%2===0)bolt(U,W,90+30*shine,22);
    }
    if(id==='thunderfield'){bolt(u,v,170,-25);shatter(u,v,R*.7);}
   }
   return;
  }
  if(id==='shock'){
   if(travel){
    const q=1-(1-Math.min(1,p*1.85))**2;
    flash(x+Math.cos(a)*24,h-31,X+(x-X)*.5*(1-q),k-32+q*48,2.8);
    flare(X+(x-X)*.5*(1-q),k-32+q*48,13+shine*8);
   }else{bolt(X,k+15,83,15);sparks(X,k,36,15);flare(X,k,22*shine);}
   return;
  }
  if(id==='attack'||id==='windblade'){
   const U=travel?x+(X-x)*t:X,W=travel?h+(k-h)*t:k;
   if(travel){blade(U,W,34,a-1.8,a-1.6+3.5*p,9);
    if(id==='windblade'){blade(U,W,45,a-2.1,a-2+3.8*p,6);flash(x,h,U,W);}}
   else{sparks(X,k,33,12);if(id==='windblade')bolt(X,k,86,-18);}
   return;
  }
  if(id==='step'){
   if(e.phase==='transit'){
    flash(x,h,X,k,3);flare(x+(X-x)*p,h+(k-h)*p,20);
   }else{hex(u,v-38,24*shine,p);embers(u,v,31,12,58);}
   return;
  }
  if(self||id==='ring'){
   const R=25+11*shine;
   hex(u,v-40,R,p*.68);embers(u,v,32,12,56);
   if(id==='armor'){
    for(const side of [-1,1])blade(u,v-40,R+6,side*1.57-1.2,side*1.57+1.2,6);
   }else if(id==='ring'||id==='bloodline'){ring(g,u,v-40,R*.75,white,2);star(g,u,v-40,16,c,6);}
   else for(let j=0;j<3;j++)flash(u,v-40,u+R*Math.cos(j*2.1+p),v-40+R*Math.sin(j*2.1+p),1.3);
   return;
  }
  if(travel){
   flash(x,h,X,k,id==='magnet'?3:2);
   flare(x+(X-x)*p,h+(k-h)*p,14);
  }else{
   if(id==='magnet'){hex(X,k,34,p);for(const side of [-1,1])blade(X,k,40,side*1.57+p,side*1.57+p+2.1,8);}
   else bolt(X,k,75,10);
   sparks(X,k,31,11);
  }
 }
 function somnus(){
  const h=y-48,k=Y-38,aoe=e.area||e.ground;
  const final=id==='final',vine=id==='vines',raise=id==='raise',needle=id==='needle';
  function bloom(u,v,R,n){
   for(let i=0;i<n;i++){
    const b=i*TAU/n+p*.64;
    g.beginPath();g.ellipse(u+Math.cos(b)*R*.53,v+Math.sin(b)*R*.53,R*.48,R*.16,b,0,TAU);
    g.strokeStyle=c;g.lineWidth=1.5;g.stroke();
    shard(g,u+R*Math.cos(b),v+R*Math.sin(b),4,white,b+Math.PI/2);
   }
  }
  if(floor){
   if(cast)seal(x,y,13+15*t,1,5);
   if(impact){seal(X,Y,(raise||final?49:30)*t,1,final?3:7);if(raise)bloom(X,Y,44*t,8);}
   return;
  }
  if(cast){
   const u=x+Math.sign(X-x)*20*t,v=h-20*t;
   embers(u,v,22,11,30);bloom(u,v,15*t,5);flare(u,v,5+9*t);
   if(final)venomSkull(g,u,v,1.4*t);
   return;
  }
  if(travel){
   const spectral=['feed','conduit','spore-transfer','parasite'].includes(id);
   const n=final?3:needle?2:spectral?5:1;
   for(let i=0;i<n;i++){
    const pos=q=>[x+(X-x)*q,h+(k-h)*q+Math.sin(q*Math.PI)*((i-(n-1)/2)*(needle?14:21)-(needle?0:21))];
    for(let j=9;j>0;j--){
     const q=Math.max(0,p-j*.022);
     line(g,...pos(q),...pos(Math.min(p,q+.023)),j<3?white:c,(10-j)*(needle?.24:.45));
    }
    const [u,v]=pos(p);
    if(needle)shard(g,u,v,13,white,Math.atan2(k-h,X-x)+Math.PI/2);
    else if(final||id==='poison')venomSkull(g,u,v,1.25);
    else{flare(u,v,spectral?6:10,p*3);embers(u,v,10,4,12);}
   }
   return;
  }
  if(aoe){
   const R=r*t;
   seal(X,Y,R,1,12);bloom(X,Y,R*.89,vine?7:9);
   for(let i=0;i<9;i++){
    const a=TAU*i/9;
    for(let j=1;j<=10;j++){
     const q=j/10,b=a+q*(vine?1.1:-1.8)+p;
     const u=X+R*q*Math.cos(b),v=Y+R*q*Math.sin(b);
     shard(g,u,v,(vine?11:6)*(1-q*.55),j%2?c:white,b+1.9);
    }
   }
   flare(X,Y,23*shine);return;
  }
  if(raise){
   for(let i=-2;i<=2;i++)blade(X,Y-66*p,12+i*4,p*4+i,p*4+i+2,3);
   embers(X,Y,32,23,91);flare(X,Y-65*t,22*shine);return;
  }
  if(id==='bind'||id==='curse'||id==='seal'){
   seal(X,k,27*t,1,id==='seal'?6:3);
   for(const sign of [-1,1]){
    if(id==='bind')for(let j=-4;j<=4;j++){
     g.beginPath();g.ellipse(X+sign*j*5,k+j*4,5,2.8,sign*.67,0,TAU);g.strokeStyle=c;g.lineWidth=2;g.stroke();
    }
    else blade(X,k,3+28*t,sign*p*4,sign*p*4+2.8,3);
   }
   if(id==='curse')venomSkull(g,X,k,1.6);
  }else if(final){
   for(let i=0;i<3;i++){
    const a=TAU*i/3+p*2,R=50*(1-Math.min(1,p*2.5));
    blade(X,k,R+13,a,a+1.8,6);venomSkull(g,X+R*Math.cos(a),k+R*Math.sin(a),1.6);
   }
   if(p>.35){ring(g,X,k,(p-.35)*100,c,3);flare(X,k,44*shine);}
  }else if(id==='parasite'||id==='spore-transfer'){
   bloom(X,k,30*t,7);embers(X,k,35,24,42);
  }else if(needle){
   for(const sign of [-1,1])line(g,X-26,k-sign*19,X+26,k+sign*19,c,3);
  }else if(id==='poison')venomSkull(g,X,k,2*shine);
  else ring(g,X,k,25*t,c,2);
  flare(X,k,10*shine);embers(X,k,28,12,26);
 }
 // Irrawa uses the same clip key as the painted pose. Airborne points
 // are already upright here; ground impacts use unprojected map metres.
 function irrawa(){
  const {forestType:kind,forestMove:move}=e;
  const king=kind==='alpha',wolf=kind==='wolf'||kind==='blackWolf'||king,bow=kind==='archer'||kind==='frontierArcher',magic=kind==='shaman';
  const aim=move==='aim'||move==='pierce',snare=move==='snare',fire=move==='fire',roar=move==='roar';
  const dir=X<x?-1:X>x?1:e.forestFacing;
  const h=y-(king?46:wolf?28:bow?53:magic?56:43),k=Y-(snare?16:39);
  const radius=king?40:wolf?28:31;
  function reticle(u,v,R){
   ring(g,u,v,R,c+'a0',1);
   for(let j=0;j<4;j++){
    const b=j*TAU/4;
    arc(u,v,R*.82,b+.27,b+1.3,2,c);
    line(g,u+.52*R*Math.cos(b),v+.52*R*Math.sin(b),u+1.2*R*Math.cos(b),v+1.2*R*Math.sin(b),white,1.6);
   }
  }
  function wolfHead(u,v,size){
   g.save();g.translate(u,v);g.scale(size,size);
   g.fillStyle=king?'#431525de':'#102b45de';g.lineWidth=1.5;g.strokeStyle=c;
   g.beginPath();
   for(const [dx,dy] of [[0,-11],[7,-9],[16,-20],[14,-3],[18,4],[12,3],[7,11],[0,17],[-7,11],[-12,3],[-18,4],[-14,-3],[-16,-20],[-7,-9]])g.lineTo(dx,dy);
   g.closePath();g.fill();g.stroke();
   for(const side of [-1,1]){
    line(g,side*10,-3,side*3,1,white,2.4);
    line(g,side*12,1,side*5,8,c,1);
    shard(g,side*5,10,4,white,Math.PI);
   }
   shard(g,0,6,4,c);
   if(king)for(let i=-1;i<=1;i++)shard(g,i*5,-14+Math.abs(i)*2,8-2*Math.abs(i),'#ffe58a',i*.4);
   g.restore();
  }
  function wave(u,v,R){
   for(let i=0;i<3;i++){
    const q=clamp(p*1.55-i*.24);
    if(q<=0||q>=1)continue;
    g.save();g.globalAlpha*=1-q;
    ring(g,u,v,R*q,c,5-3*q);ring(g,u,v,R*q*.93,white,1);
    g.restore();
   }
  }
  if(floor){
   if(e.self){
    if(cast||impact)seal(x,y,radius*(cast?.5+.5*p:1+.24*t),1,king?9:6);
    if(impact&&wolf)wave(x,y,king?73:55);
   }else if(cast&&move==='pounce')shatter(x,y,23);
   else if(impact&&(move==='bash'||move==='rend'))shatter(X,Y,32);
   else if(impact&&snare)seal(X,Y,28*t,1,5);
   return;
  }
  if(e.self){
   const v=h-(wolf?13:2);
   if(cast){embers(x,y,radius,12,68);light(g,x,h,43,c,t);return;}
   if(wolf){
    wave(x,v,radius*1.45);
    if(impact){wolfHead(x,v-17*t,.9+.24*shine);embers(x,y,radius,19,70);}
    else for(const s of [-1,1])blade(x,h,20+16*t,s*1.57-p,s*1.57+.9-p,4);
   }else if(bow){
    reticle(x,v-14,travel?35-18*t:18+6*t);
    flare(x,v-14,14*shine);embers(x,y,24,9,70);
   }else if(magic){
    const R=travel?18+t*26:44;
    light(g,x,h,R,c,.75);
    for(let i=0;i<6;i++){
     const b=i*TAU/6+.55*p;
     arc(x,y-39,R,b,b+.9,2,c);
     shard(g,x+R*Math.cos(b),y-39+R*Math.sin(b),6,white,b);
    }
    if(impact)seal(x,y-39,25,.99,6);
   }else{
    const R=18+9*shine;
    g.beginPath();g.moveTo(x,h+R);
    g.lineTo(x-.8*R,h+.14*R);g.lineTo(x-.86*R,h-R*.74);
    g.lineTo(x,h-R);g.lineTo(x+.86*R,h-R*.74);g.lineTo(x+.8*R,h+.14*R);
    g.closePath();g.fillStyle=c+'44';g.fill();g.strokeStyle=white;g.lineWidth=2;g.stroke();
    for(const s of [-1,1])line(g,x,h+8,x+s*12,h-6,c,4);
    sparks(x,h,27,8);
   }
   return;
  }
  if(cast){
   if(bow){
    if(aim)reticle(X,k,37-23*t);
    const u=x+dir*27;
    flare(u,h,12*t);line(g,u,h,u+dir*20*t,h,c,1.5);
   }else if(magic){
    seal(x+dir*23,h,17*t,1,6);flare(x+dir*23,h,15*t,p);embers(x+dir*23,h,13,9,22);
   }else if(wolf){
    const u=x+dir*(king?27:19);
    flare(u,h,king?14*t:8*t);if(roar)wave(u,h,32);
   }else blade(x,h,29,a-2.2,a-2.2+p*1.25,4);
   return;
  }
  if(e.area&&impact){
   wave(X,Y,r);
   if(roar){
    shatter(X,Y,r);seal(X,Y,r*t,1,9);
    for(let j=0;j<12;j++)shard(g,X+r*t*Math.cos(j*TAU/12),Y+r*t*Math.sin(j*TAU/12),9,c,j*TAU/12+1.57);
   }else{
    seal(X,Y,r*t,1,8);
    for(let j=0;j<4;j++)blade(X,Y,10+(r-10)*t,j*1.57+p,j*1.57+p+1.2,7);
    flare(X,Y,28*shine);
   }
   return;
  }
  if(travel&&(bow||magic||roar)){
   const u=x+dir*Math.min(king?34:26,Math.abs(X-x)*.45),v=roar?h-10:h;
   const path=q=>[u+(X-u)*q,v+((e.area?Y:k)-v)*q-(bow?5:magic?23:0)*Math.sin(q*Math.PI)];
   const [px,py]=path(p),[tx,ty]=path(Math.max(0,p-.02));
   const angle=Math.atan2(py-ty,px-tx);
   if(roar){
    for(let j=0;j<4;j++){
     const q=clamp(p-j*.1),[cx,cy]=path(q);
     arc(cx,cy,10+21*q,angle-.88,angle+.88,j?2:4,j?c:white);
    }
    return;
   }
   for(let j=10;j>0;j--){
    const q=clamp(p-j*.028);
    line(g,...path(q),...path(clamp(q+.029)),j<3?white:c,(11-j)*(bow?.26:.62));
   }
   if(bow){
    g.save();g.translate(px,py);g.rotate(angle);
    line(g,-27,0,0,0,white,2);
    for(const s of [-1,1])line(g,-19,0,-27,4*s,c,2.5);
    shard(g,0,0,aim?10:7,c,Math.PI/2);g.restore();
    if(aim)flare(px,py,9,angle);
    if(snare)embers(px,py,7,5,9);
    if(move==='wound')for(const side of [-1,1])line(g,px,py,px-12*Math.cos(angle+side*.6),py-12*Math.sin(angle+side*.6),c,3);
    if(move==='pierce')line(g,px,py,px-44*Math.cos(angle),py-44*Math.sin(angle),c,3);
   }else{
    light(g,px,py,29,c,.9);flare(px,py,13,p*4);
    for(const s of [-1,1])blade(px,py,11,s*1.57+p*5,s*1.57+p*5+2,3);
    if(fire)embers(px,py,12,12,30);
   }
   return;
  }
  if(travel){
   const q=p*p*(3-2*p),u=x+(X-x)*q,v=h+(k-h)*q;
   if(wolf){
    if(move==='pounce'||move==='rend'){
     for(let j=-1;j<=1;j++)blade(u,v+j*8,23,a-1.75+p,a-.7+p,4);
    }else{
     for(const side of [-1,1])for(let i=-1;i<=1;i++)
      shard(g,u+i*10,v+side*(23-17*q),i?9:6,c,side<0?Math.PI:0);
    }
   }else if(move==='bash'){
    line(g,x,h,u,v,c,6);flare(u,v,14);
   }else{
    const strong=move==='cleave';
    blade(u,v,strong?43:29,a-2.1+q*2,a-.75+q*2,strong?10:5);
   }
   return;
  }
  if(move==='pounce'||move==='rend'||move==='cleave'){
   for(let j=-1;j<=1;j++)line(g,X-18*dir+j*8,k+23,X+18*dir+j*8,k-23,c,j?2:4);
  }else if(move==='bash'||fire)wave(X,k,38);
  else if(snare)for(const s of [-1,1])blade(X,k,18,s*1.57+p,s*1.57+p+2.7,4);
  else if(aim)reticle(X,k,12+20*t);
  else if(wolf){
   for(const s of [-1,1])arc(X,k,13+8*t,s*1.57-.8,s*1.57+.8,3,c);
   if(king)for(let i=-1;i<=1;i++)shard(g,X+i*11,k-18+5*Math.abs(i),12*shine,'#ffcf63',i*.38);
  }
  flare(X,k,(king||fire||aim?22:13)*shine,a);
  sparks(X,k,king||fire?36:22,king?16:9,a);
  if(move==='pierce')for(const side of [-1,1])arc(X+side*13*t,k,15,side>0?-1.4:1.74,side>0?1.4:4.54,2,white);
  if(move==='wound')for(let i=-1;i<=1;i++)line(g,X-13+i*7,k+18*t,X+12+i*7,k-18*t,c,3);
  if(fire||move==='rend'||move==='wound')embers(X,k,22,14,33);
 }
 function taxorr(){
  const {forestType:kind,forestMove:m}=e;
  const bat=kind==='bat',tree=kind==='darktree',king=kind==='krokk',axe=kind==='lumberjack';
  const dir=X===x?e.forestFacing:Math.sign(X-x);
  const h=y-(bat?54:tree?49:axe?45:king?29:19),k=Y-36,R=king?48:tree?39:31;
  function mist(u,v,size,n){
   for(let i=0;i<n;i++){
    const b=TAU*seed(i),d=size*(.2+.8*seed(i+1))*t;
    const U=u+d*Math.cos(b),V=v+d*Math.sin(b)-size*.24*p,w=(2+seed(i+3)*8)*shine;
    light(g,U,V,w*2,c,.46);ring(g,U,V,w*.55,i%4?c:white,1);
   }
  }
  function thorn(u,v,b,L,w){
   g.save();g.translate(u,v);g.rotate(b);
   g.beginPath();g.moveTo(-w,0);g.quadraticCurveTo(w,L*.33,0,L);
   g.quadraticCurveTo(2*w,L*.47,w,0);g.closePath();
   g.fillStyle=c+'bf';g.fill();g.lineWidth=1;g.strokeStyle=white;g.stroke();g.restore();
  }
  if(floor){
   if(e.self)seal(x,y,R*(cast?.45+.55*t:1+.14*shine),1,king?12:6);
   if(impact&&(axe||m==='maul'))shatter(X,Y,R);
   if(m==='roots'){
    if(travel)for(let i=0;i<3;i++){
     g.beginPath();g.moveTo(x,y);
     for(let j=1;j<=24;j++){
      const q=p*j/24;
      g.lineTo(x+(X-x)*q,y+(Y-y)*q+Math.sin(q*15+i*2)*Math.sin(Math.PI*q)*12);
     }
     g.strokeStyle=i?c:'#40293f';g.lineWidth=i?2:6;g.stroke();
    }
    if(impact)seal(X,Y,31*t,1,7);
   }
   return;
  }
  if(e.self){
   if(cast){embers(x,y,R,12,72);light(g,x,h,45,c,t);return;}
   const f=travel?.25+.75*t:1+.13*shine;
   if(bat)for(const s of [-1,1]){
    g.save();g.translate(x,h-10*p);g.scale(f*s,f);
    g.beginPath();g.moveTo(0,0);g.lineTo(14,-22);g.lineTo(45,-30);
    g.quadraticCurveTo(32,-16,37,6);g.quadraticCurveTo(23,-2,23,12);
    g.quadraticCurveTo(14,4,10,17);g.closePath();
    g.fillStyle='#491571a6';g.fill();g.lineWidth=1.6;g.strokeStyle=c;g.stroke();
    for(const dx of [10,23,37])line(g,14,-22,dx,21-dx*.4,c,1);
    line(g,2,-2,14,-22,white,1.4);g.restore();
   }else if(axe){
    for(const s of [-1,1]){
     line(g,x-14*s,h+15,x+s*13,h-13,white,2.6);
     blade(x,h,23*f,s*1.57-2.07,s*1.57-.93,9*f);
    }
    embers(x,y,29,20,86);
   }else if(tree){
    for(let i=-2;i<=2;i++)thorn(x+i*13,y-5,Math.PI-i*.12,(72-7*Math.abs(i))*f,8);
    arc(x,h,40*f,.1,Math.PI-.1,2,c);embers(x,y,39,12,75);
   }else{
    for(let j=0;j<3;j++)for(let i=-2;i<=2;i++){
     const u=x+i*R*.34+(j%2)*6,v=h+12*j-13-8*f+Math.abs(i)*3;
     g.beginPath();g.moveTo(u-6,v);g.lineTo(u+6,v);g.quadraticCurveTo(u+6,v+9,u,v+13);
     g.quadraticCurveTo(u-6,v+9,u-6,v);g.fillStyle=c+'65';g.fill();g.strokeStyle=c;g.lineWidth=1.4;g.stroke();
    }
    if(king)for(let i=-2;i<=2;i++)thorn(x+i*10,h-25,Math.PI+i*.3,(20-4*Math.abs(i))*f,4);
   }
   flare(x,h,14*shine,p);return;
  }
  const u=x+dir*Math.min(Math.abs(X-x)*.4,king?44:tree?20:26);
  if(cast){
   if(tree){seal(u,h,19*t,1,5);embers(u,h+18,16,10,38);}
   if(axe)blade(x,h,34,dir>0?-3:0,(dir>0?-3:0)+1.6*p,6);
   else flare(u,h,(king?19:12)*t,p);
   return;
  }
  if(e.area&&impact){
   ring(g,X,Y,r,c,1.4);ring(g,X,Y,r*t,white,1.6);
   if(tree){
    light(g,X,Y,r,c,.65);mist(X,Y,r,32);
    for(let j=0;j<8;j++)thorn(X,Y,j*TAU/8+p,r*t,5);
   }else{
    shatter(X,Y,r);
    for(let j=0;j<2;j++){
     const b=a+j*Math.PI+dir*t*4;
     blade(X,Y,r*.94,b-dir*2.7,b,16);
     for(let i=0;i<7;i++)shard(g,X+r*.9*Math.cos(b-i*dir*.23),Y+r*.9*Math.sin(b-i*dir*.23),9-i,c,b-i*dir*.23+1.57);
    }
    mist(X,Y,r,14);
   }
   return;
  }
  if(travel){
   if(m==='roots')return;
   if(axe){
    if(m==='bash')line(g,u,h,u+(X-u)*p,h+(k-h)*p,white,5);
    else blade(x,h,Math.max(23,Math.hypot(X-x,k-h)),a-dir*(m==='cleave'?2.3:1.35),a-dir*(1-t)*(m==='cleave'?2.3:1.35),m==='cleave'?14:7);
    return;
   }
   if(m==='tail'){blade(x,h,42,a-dir*2,a-dir*2+dir*3*t,10);return;}
   for(let i=0;i<(m==='shriek'?4:9);i++){
    const q=clamp(p-i*(m==='shriek'?.13:.036)),U=u+(X-u)*q,V=h+((e.area?Y:k)-h)*q-(tree?32:9)*Math.sin(Math.PI*q);
    if(m==='shriek')arc(U,V,8+23*q,a-.95,a+.95,i?2:4,i?c:white);
    else if(!i)flare(U,V,tree?18:11,p*3);
    else shard(g,U,V+Math.sin(i+p*6)*5,9-i,c,a);
   }
   return;
  }
  if(tree){
   if(m==='roots'){
    for(let i=-2;i<=2;i++)thorn(X+i*12,Y,Math.PI-i*.2,t*(49+seed(i)*25),6);
    for(let i=0;i<3;i++)arc(X,Y-10-i*11,23-i*2,p+i,p+i+4,2.3,c);
   }else{mist(X,k,35,12);sparks(X,k,40,15);}
  }else if(axe){
   if(m==='bash'){ring(g,X,k,31*t,c,3);sparks(X,k,40,17);}
   else for(let i=0;i<(m==='cleave'?3:1);i++)blade(X-dir*17,k,32+i*6,a-dir*1.2,a+dir*1.35,8-i);
  }else if(m==='shriek'){
   for(let i=0;i<3;i++)ring(g,X,k,8+24*t+i*7,i?c:white,2);
  }else{
   const w=king?32:bat?14:23;
   for(const s of [-1,1]){
    const v=k+s*w*(1.35-.62*t);
    arc(X,v,w,s>0?.13:Math.PI+.13,s>0?3:TAU-.13,2,c);
    for(let i=-2;i<=2;i++)thorn(X+i*w*.39,v+s*w*.33,s>0?Math.PI:0,w*(i%2?1:.58),w*.12);
   }
   if(!bat)mist(X,k,w*1.6,m==='bite'?6:17);
   if(m==='drain')for(let i=0;i<15;i++){
    const q=clamp(p*1.38-i*.025);
    const U=X+(x-X)*q,V=k+(h-k)*q+Math.sin(Math.PI*q)*(i%2?21:-27);
    light(g,U,V,8,c,.68);shard(g,U,V,5-i*.21,i%3?c:white,a);
   }
  }
  flare(X,k,22*(1-p),a+.66);
 }
 function bolspock(){
  const {forestType:kind,forestMove:m}=e;
  const bird=kind==='bird',boss=kind==='racule',mage=kind==='darkSorcerer';
  const dir=X===x?e.forestFacing:Math.sign(X-x);
  const h=y-(boss?66:bird?55:mage?54:42),k=Y-(m==='eyes'?61:40);
  const u=x+dir*Math.min(Math.abs(X-x)*.44,boss?31:21);
  const theta=Math.atan2(k-h,X-u);
  function feathers(U,V,R,n){
   for(let i=0;i<n;i++){
    const b=i*2.4+p,d=R*(.4+.6*seed(i))*t;
    g.save();g.translate(U+Math.cos(b)*d,V+Math.sin(b)*d+14*p*p);g.rotate(b+p*3);
    g.beginPath();g.moveTo(-10,0);g.quadraticCurveTo(-3,-6,9,0);
    g.quadraticCurveTo(1,4,-10,0);g.fillStyle=c+'cb';g.fill();
    line(g,-12,0,7,0,white,1);g.restore();
   }
  }
  function eclipse(U,V,R){
   light(g,U,V,2*R,c,.87);
   g.fillStyle='#160c29';g.beginPath();g.arc(U,V,R,0,TAU);g.fill();
   ring(g,U,V,R,c,2);arc(U,V,R*.92,p*4,p*4+2.5,1.3,white);
   for(let i=0;i<6;i++){
    const b=i*TAU/6-2*p;
    shard(g,U+Math.cos(b)*R*1.2,V+Math.sin(b)*R*1.2,R*.35,c,b+1.57);
   }
  }
  if(floor){
   if(e.self)seal(x,y,(boss?47:33)*(cast?.4+.6*t:1+.14*shine),1,boss?10:6);
   if(impact&&m==='grip')shatter(X,Y,32);
   if(impact&&m==='curse')seal(X,Y,29*t,1,6);
   return;
  }
  if(e.self){
   if(cast){embers(x,y,30,13,67);light(g,x,h,46,c,t);return;}
   const f=travel?.3+.7*t:1+.13*shine;
   if(bird){
    wings(x,h,.63*f);feathers(x,h,54,10);
   }else if(boss){
    eclipse(x,h,19*f);
    for(const s of [-1,1]){
     g.save();g.translate(x,h);g.scale(s*f,f);
     g.beginPath();g.moveTo(4,0);g.lineTo(26,-29);g.lineTo(64,-36);
     g.quadraticCurveTo(43,-15,53,9);g.quadraticCurveTo(32,-5,33,19);
     g.quadraticCurveTo(17,5,15,24);g.closePath();
     g.fillStyle='#3e092ec2';g.fill();g.strokeStyle=c;g.lineWidth=1.7;g.stroke();
     for(const [dx,dy]of [[53,9],[33,19],[15,24]])line(g,26,-29,dx,dy,c,1.1);
     line(g,4,0,26,-29,white,1.7);g.restore();
    }
    embers(x,y,44,16,98);
   }else if(mage){
    seal(x,h+11,40*f,1,8);
    for(let j=0;j<3;j++)blade(x,h+11,43*f,p+j*2.1,p+j*2.1+1.18,6);
    embers(x,y,34,14,80);
   }else{
    g.save();g.translate(x,h);g.scale(f,f);
    g.beginPath();g.moveTo(0,-25);g.lineTo(23,-16);g.lineTo(18,10);
    g.lineTo(0,28);g.lineTo(-18,10);g.lineTo(-23,-16);g.closePath();
    g.strokeStyle=white;g.lineWidth=2;g.stroke();g.fillStyle=c+'50';g.fill();
    for(const s of [-1,1])for(let i=0;i<3;i++)line(g,0,i*9-4,s*(16-i*3),i*9-13,c,3);
    g.restore();embers(x,y,24,9,55);
   }
   return;
  }
  if(cast){
   if(mage)eclipse(u,h,12*t);
   else if(bird||boss){
    flare(u,h,15*t,theta);
    if(m==='eyes')ring(g,X,k,23-16*t,c,1.6);
    if(m==='screech')arc(u,h,24*t,theta-1,theta+1,2,c);
   }else blade(x,h,30,theta-dir*2.6,theta-dir*(2.6-1.4*t),6);
   return;
  }
  if(e.area&&impact){
   ring(g,X,Y,r,c,1.5);
   if(mage){
    seal(X,Y,r*t,1,12);eclipse(X,Y,r*.36*shine);
    for(let i=0;i<6;i++){
     const b=TAU*i/6+p*2;
     blade(X,Y,r*(.18+.7*t),b,b+.94,12);
    }
    sparks(X,Y,r*.8,23);
   }else{
    for(let i=0;i<4;i++){
     const q=clamp(p*1.72-i*.24);
     if(q>0&&q<1){ring(g,X,Y,r*q,c,6*(1-q));ring(g,X,Y,r*q*.96,white,1);}
    }
    for(let i=0;i<12;i++){
     const b=i*TAU/12,dx=Math.cos(b),dy=Math.sin(b);
     line(g,X+dx*r*.6*t,Y+dy*r*.6*t,X+dx*r*t,Y+dy*r*t,c,2);
     shard(g,X+dx*r*t,Y+dy*r*t,8,white,b+1.57);
    }
   }
   return;
  }
  if(travel){
   const v=e.area?Y:k;
   if(mage){
    const path=q=>[u+(X-u)*q,h+(v-h)*q-26*Math.sin(Math.PI*q)];
    for(let j=-1;j<=1;j++){
     g.beginPath();
     for(let i=0;i<16;i++){
      const q=clamp(p-.3+i*.02),[U,V]=path(q);
      g.lineTo(U,V+j*Math.sin(q*18)*8*(1-i/15));
     }
     g.strokeStyle=j?c:white;g.lineWidth=j?2:3;g.stroke();
    }
    eclipse(...path(p),m==='bolt'?7:12);
   }else if(m==='screech'){
    const b=Math.atan2(v-h,X-u);
    for(let j=0;j<5;j++){
     const q=clamp(p-j*.09);
     arc(u+(X-u)*q,h+(v-h)*q,12+21*q,b-.84,b+.84,j?2:4,j?c:white);
    }
   }else if(m==='slash'||m==='blade'){
    blade(x,h,Math.max(20,Math.hypot(X-x,k-h)),theta-dir*2.1,theta-dir*2.1*(1-t),m==='blade'?14:7);
   }else{
    const U=u+(X-u)*p,V=h+(v-h)*p;
    for(let i=-1;i<=1;i++)line(g,U-(X-u)*p*.48,V-(v-h)*p*.48+i*9,U,V+i*2,i?c:white,i?2:3);
    flare(U,V,15,theta);
   }
   return;
  }
  if(mage){
   if(m==='curse'){
    seal(X,k,26*t,1,6);
    for(const s of [-1,1])line(g,X-14*t,k+s*14*t,X+14*t,k-s*14*t,white,2);
   }else{eclipse(X,k,17*shine);sparks(X,k,34,14);}
  }else if(boss){
   for(const s of [-1,1]){
    g.save();g.translate(X,k);g.scale(s,1);
    for(let i=0;i<2;i++){
     const b=19+i*8,D=(i?28:44)*t;
     g.beginPath();g.moveTo(b,-28);g.quadraticCurveTo(b+7,D-17,b-14,D-21);
     g.lineTo(b-9,-26);g.fillStyle=c+'bc';g.fill();g.strokeStyle=white;g.lineWidth=1.2;g.stroke();
    }
    g.restore();
   }
   if(m==='drain')for(let i=0;i<19;i++){
    const q=clamp(p*1.4-i*.022),U=X+(x-X)*q,V=k+(h-k)*q+(i%2?1:-1)*24*Math.sin(q*Math.PI);
    light(g,U,V,10,c,.65);shard(g,U,V,6-i*.21,i%3?c:white,theta);
   }
   else sparks(X,k,28,10);
  }else if(bird){
   feathers(X,k,38,8);
   if(m==='eyes'){
    for(const s of [-1,1])arc(X,k+s*10,21,s>0?3.65:.51,s>0?5.77:2.63,2,c);
    line(g,X-16,k+16,X+16,k-16,white,2.6);
   }else for(let i=-1;i<=1;i++)line(g,X-15*dir+i*6,k-20*t,X+14*dir+i*6,k+18*t,i?c:white,m==='peck'?3:1.6);
  }else if(m==='grip'){
   ring(g,X,k,28*t,c,2);sparks(X,k,35,14);
   for(let i=0;i<7;i++)ring(g,X+20*Math.cos(i),k+20*Math.sin(i)-14*t,4*shine,c,1.5);
  }else{
   blade(X-18*dir,k,35,theta-dir*1.4,theta+dir*1.25,9);
   if(m==='blade'){embers(X,Y,27,17,60);sparks(X,k,30,10);}
  }
  flare(X,k,19*(1-p),theta+.45);
 }
 function frontier(){
  const {forestType:kind,forestMove:m}=e;
  const thief=kind==='frontierThief',soldier=kind==='frontierInfantry',cat=kind==='leopard'||kind==='shadowLeopard',boss=kind==='greatBear';
  const bear=boss||kind==='bearCub'||kind==='caveBear',dir=X===x?e.forestFacing:Math.sign(X-x);
  const h=y-(boss?51:cat?27:bear?34:43),k=Y-38,R=boss?47:cat?36:32;
  const transit=e.phase==='transit',landing=impact&&!e.self&&X===x&&Y===y&&(m==='blink'||m==='pounce');
  function paw(u,v,size){
   g.save();g.translate(u,v);g.scale(size,size);
   for(let i=0;i<5;i++){
    const s=i-1.5;
    g.beginPath();g.ellipse(i===4?0:s*10,i===4?6:-14+Math.abs(s)*5,i===4?13:4,i===4?9:6,i===4?0:s*.32,0,TAU);
    g.fillStyle=c+'ac';g.fill();g.strokeStyle=white;g.lineWidth=1.25;g.stroke();
    if(i!==4)shard(g,s*11,-25+Math.abs(s)*5,5,c,s*.24);
   }
   g.restore();
  }
  function cuts(u,v,size,angle){
   g.save();g.translate(u,v);g.rotate(angle);g.scale(dir*size,size);
   for(let i=-1;i<=1;i++){
    const d=i*9;
    g.beginPath();g.moveTo(-20+d,-24);g.quadraticCurveTo(2+d,-14,16+d,24);
    g.quadraticCurveTo(5+d,-4,-20+d,-24);g.fillStyle=c;g.fill();g.strokeStyle=white;g.lineWidth=.95;g.stroke();
   }
   g.restore();
  }
  if(floor){
   if(e.self)seal(x,y,R*(cast?.45+.55*t:1+.18*shine),1,boss?10:6);
   if(transit){
    ring(g,x,y,12+22*p,c+'91',2);ring(g,X,Y,R*(1.1-.53*p),c,1.5);
    if(!thief)for(let j=0;j<3;j++){
     const q=clamp(p-j*.08);
     line(g,x+(X-x)*q,y+(Y-y)*q-5,x+(X-x)*p,y+(Y-y)*p+5,c+'62',4);
    }
   }
   if(landing){if(thief)seal(x,y,32*t,1,4);else shatter(x,y,R*1.17);}
   else if(impact&&['bash','repel','pounce'].includes(m))shatter(X,Y,R);
   return;
  }
  if(transit){
   const q=thief?p*p*(3-2*p):p;
   for(let j=-1;j<=1;j++){
    g.beginPath();
    for(let i=0;i<=12;i++){
     const f=clamp(q-(12-i)*.028),lift=Math.sin(Math.PI*f);
     g.lineTo(x+(X-x)*f,h+(Y-y)*f+j*9-lift*(thief?j*17:42));
    }
    g.strokeStyle=j?c:white;g.lineWidth=j?1.6:3;g.stroke();
   }
   if(thief)flare(x+(X-x)*q,h+(Y-y)*q,19*shine,a);
   return;
  }
  if(landing){embers(x,y,R,14,42);return;}
  if(e.self){
   if(cast){light(g,x,h,R,c,t);embers(x,y,R,14,72);return;}
   const f=travel?.2+.8*t:1+.12*shine;
   if(bear){
    paw(x,h-10*t,f*(boss?1.3:.83));
    if(m==='fury')for(let i=0;i<3;i++)blade(x,h,36*f,i*2.094+p,i*2.094+p+1.48,5);
    else for(const s of [-1,1])arc(x,h,26*f,s*1.57-1,s*1.57+1,2,c);
   }else if(cat){
    for(const s of [-1,1]){
     g.save();g.translate(x,h-14);g.scale(s*f,f);
     g.beginPath();g.moveTo(3,4);g.quadraticCurveTo(15,-10,30,-7);g.quadraticCurveTo(16,10,3,4);
     g.fillStyle=c;g.fill();line(g,15,-5,14,4,'#271317',3);g.restore();
    }
   }else if(thief){
    for(let i=0;i<4;i++){
     const b=i*TAU/4+p;
     blade(x,h,29*f,b,b+1.16,6);
     shard(g,x+19*f*Math.cos(b),h+19*f*Math.sin(b),9,white,b+1.57);
    }
   }else{
    for(let i=-1;i<=1;i++){
     const u=x+i*19*f,v=h+Math.abs(i)*6;
     g.beginPath();g.moveTo(u,v-26*f);g.lineTo(u+11*f,v-19*f);g.lineTo(u+9*f,v+10*f);
     g.lineTo(u,v+22*f);g.lineTo(u-9*f,v+10*f);g.lineTo(u-11*f,v-19*f);g.closePath();
     g.fillStyle=c+'63';g.fill();g.strokeStyle=white;g.lineWidth=1.4;g.stroke();
     line(g,u,v-17*f,u,v+13*f,c,3);
    }
   }
   if(impact)embers(x,y,R,13,65);
   return;
  }
  const b=Math.atan2(k-h,X-x);
  if(cast){
   if(soldier||thief)blade(x,h,31,b-dir*2.3,b-dir*(2.3-t*1.5),5);
   else flare(x+dir*R*.65,h,16*t,b);
   return;
  }
  if(m==='sweep'&&impact){
   ring(g,X,Y,r,c,1.4);ring(g,X,Y,r*t,white,1);
   for(let i=0;i<2;i++){
    const start=a+i*Math.PI+dir*4*t;
    blade(X,Y,r*.94,start-dir*2.6,start,13);
   }
   sparks(X,Y,r*.71,16,a);return;
  }
  if(m==='roar'){
   if(travel)for(let i=0;i<5;i++){
    const q=clamp(p-i*.11);
    arc(x+(X-x)*q,h+(k-h)*q,10+q*25,b-1,b+1,i?2:4,i?c:white);
   }
   else{ring(g,X,k,40*t,c,2);sparks(X,k,39,13);paw(X,k,.73*shine);}
   return;
  }
  if(travel){
   const q=p*p*(3-2*p),U=x+(X-x)*q,V=h+((e.area?Y:k)-h)*q;
   if(thief||soldier){
    const edge=b+dir*(q*2.4-1.9);
    blade(U,V,thief?23:37,edge-dir*1.6,edge,thief?5:10);
    if(m==='blink'||m==='rend')blade(U,V,29,b+dir*1.1,b-dir*q,4);
    if(m==='repel')line(g,x,h,U,V,white,3);
   }else if(m==='bite'||m==='bash'){
    for(const s of [-1,1])arc(U,V,27-15*q,b+s*1.57-.91,b+s*1.57+.91,3,c);
   }else cuts(U,V,(boss?1.2:.74)*(.4+.6*q),b);
   return;
  }
  if(m==='bash'||m==='repel'){
   for(const s of [-1,1])for(let j=0;j<3;j++){
    const u=X+dir*(39*t-j*12);
    line(g,u,k,u-dir*13,k+s*17,j?c:white,3);
   }
   ring(g,X,k,28*t,c,2);
  }else if(bear||cat){
   if(m==='bite')for(const s of [-1,1])for(let i=-1;i<=1;i++)shard(g,X+i*11,k+s*(25-12*t),i?14:8,c,s<0?Math.PI:0);
   else cuts(X,k,(boss?1.47:.93)*(.6+.4*t),dir*.12);
   if(m==='pounce')ring(g,X,k,R*t,c,2.5);
   if(m==='rend')embers(X,Y,20,12,52);
  }else{
   for(const s of m==='slash'?[1]:[-1,1])line(g,X-dir*22,k-s*27,X+dir*22,k+s*27,c,4);
   if(m==='rend')for(const s of [-1,1])arc(X+s*14*t,k,17,s>0?-1.45:1.69,s>0?1.45:4.59,3,white);
  }
  flare(X,k,24*(1-p),b+.48);sparks(X,k,boss?42:28,boss?18:10,b);
 }
 function mawles(){
  const {forestType:kind,forestMove:m}=e;
  const flower=kind==='flowerchomper',lion=kind==='silverlion',dir=X===x?e.forestFacing:Math.sign(X-x);
  const h=y-(flower?47:lion?35:48),k=Y-38,u=x+dir*Math.min(24,Math.abs(X-x)*.36);
  const transit=e.phase==='transit';
  function lotus(U,V,R,n,spin){
   g.save();g.translate(U,V);g.rotate(spin);
   for(let i=0;i<n;i++){
    g.rotate(TAU/n);
    g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-R*.41,-R*.45,0,-R);
    g.quadraticCurveTo(R*.41,-R*.45,0,0);
    g.fillStyle=c+(i%2?'66':'a4');g.fill();g.lineWidth=1;g.strokeStyle=white;g.stroke();
   }
   g.restore();light(g,U,V,R*.62,c,.8);
  }
  function mane(U,V,R){
   light(g,U,V,R*1.4,c,.72);
   for(let i=0;i<13;i++){
    const b=i*TAU/13-1.57;
    shard(g,U+Math.cos(b)*R*.82,V+Math.sin(b)*R*.82,R*.35,i%3?c:white,b+1.57);
   }
   g.save();g.translate(U,V);g.scale(R/29,R/29);
   g.beginPath();
   for(const [dx,dy] of [[0,-16],[8,-14],[17,-17],[15,-7],[17,3],[8,14],[0,17],[-8,14],[-17,3],[-15,-7],[-17,-17],[-8,-14]])g.lineTo(dx,dy);
   g.closePath();g.fillStyle='#2b2036df';g.fill();g.strokeStyle=c;g.lineWidth=1.6;g.stroke();
   for(const s of [-1,1]){line(g,11*s,-5,4*s,-2,white,2.3);line(g,s*3,6,s*7,11,c,1.6);}
   shard(g,0,4,6,c,Math.PI);g.restore();
  }
  if(floor){
   if(m==='mirage'&&impact){lotus(X,Y,37*t,9,p*.55);ring(g,X,Y,44*t,c,1.5);}
   if(m==='vengeance'&&impact)shatter(x,y,49);
   if(m==='stride'){
    if(transit)for(let j=0;j<4;j++){
     const q=clamp(p-j*.13);
     ring(g,x+(X-x)*q,y+(Y-y)*q,9+j*4,c+'9d',1.4);
    }
    else if(impact)seal(x,y,29*t,1,5);
   }
   if(impact&&m==='stone')shatter(X,Y,26);
   return;
  }
  // The cone and the pride's aura are painted in the projected ground pass.
  if(m==='vines'){
   if(cast){lotus(x,h,20*t,6,p);return;}
   const L=e.range*S,half=e.angle/2;
   if(impact){
    arc(x,y,L,a-half,a+half,1.6,c);
    for(const b of [a-half,a+half])line(g,x,y,x+L*Math.cos(b),y+L*Math.sin(b),c+'89',1);
   }
   for(let i=-2;i<=2;i++){
    const b=a+i*half*.43,extent=impact?1:t;
    g.save();g.translate(x,y);g.rotate(b);
    for(const [w,tint]of [[6,'#17352c'],[3,c],[1,white]]){
     g.beginPath();
     for(let j=0;j<=24;j++){
      const q=j/24*extent;
      g.lineTo(L*q,Math.sin(13*q+i)*q*6);
     }
     g.strokeStyle=tint;g.lineWidth=w;g.stroke();
    }
    for(let j=1;j<=5;j++){
     const q=j/5*extent,v=Math.sin(q*13+i)*q*6;
     shard(g,L*q,v+(j%2?4:-4),7*extent,'#ff8da9',j%2?2.7:.45);
    }
    g.restore();
   }
   return;
  }
  if(m==='pack'||m==='command'){
   if(cast){mane(x,h,24*t);return;}
   // Keep both rings and their ornaments continuous at the travel/impact boundary.
   const R=travel?r*t:r;
   const elapsed=travel?p*duration(e,'travel'):duration(e,'travel')+p*duration(e,'impact');
   const rotation=elapsed*.00072;
   if(travel)g.globalAlpha*=Math.min(1,p*6);
   ring(g,x,y,R,c,2);ring(g,x,y,R*.94,white,1);
   for(let j=0;j<8;j++){
    const b=j*TAU/8+rotation;
    arc(x,y,R*.83,b,b+.56,3,c);shard(g,x+Math.cos(b)*R*.9,y+Math.sin(b)*R*.9,9*(travel?t:1),c,b+1.57);
   }
   seal(x,y,R*.35,1,8,rotation);
   return;
  }
  if(m==='vengeance'){
   mane(x,h-28*t,28+9*shine);embers(x,y,44,21,94);
   for(const s of [-1,1])blade(x,h,37+12*t,s*1.57+p,s*1.57+p+1.6,6);
   return;
  }
  if(m==='stride'){
   if(transit){
    for(let i=-1;i<=1;i++){
     g.beginPath();
     for(let j=0;j<=12;j++){
      const q=clamp(p-j*.035);
      g.lineTo(x+(X-x)*q,h+(Y-y)*q+i*9-25*Math.sin(q*Math.PI));
     }
     g.lineWidth=i?1.7:3;g.strokeStyle=i?c:white;g.stroke();
    }
    return;
   }
   for(let j=0;j<3;j++)blade(x,h,21+9*shine,p*4+j*2.1,p*4+j*2.1+1.7,5);
   embers(x,y,21,9,50);return;
  }
  if(cast){
   if(flower)lotus(u,h,16*t,7,p*.6);
   else flare(u,h,14*t,a);
   return;
  }
  if(travel){
   const height=lion||m==='bite'?5:m==='spear'||m==='thorn'?11:41;
   const path=q=>[u+(X-u)*q,h+(k-h)*q-height*Math.sin(q*Math.PI)];
   const [U,V]=path(p),angle=Math.atan2(k-h-height*Math.PI*Math.cos(Math.PI*p),X-u);
   if(lion){
    if(m==='claw')for(let j=-1;j<=1;j++)blade(U,V+j*8,24,a-1.95+p*2,a-.82+p*2,4);
    else for(const s of [-1,1])arc(U,V,23-8*t,a+s*1.57-.9,a+s*1.57+.9,3,c);
    return;
   }
   for(let j=1;j<=9;j++){
    const q=clamp(p-j*.033);
    line(g,...path(q),...path(clamp(q+.033)),j<3?white:c,(10-j)*.29);
   }
   if(m==='mirage'||m==='bite'){lotus(U,V,13,6,p*2);return;}
   g.save();g.translate(U,V);g.rotate(angle);
   if(m==='spear'||m==='thorn'){
    line(g,-31,0,0,0,m==='spear'?'#cb8754':c,3);
    for(let j=0;j<3;j++)shard(g,-j*6,0,12-j*3,j?c:white,1.57);
    if(flower)embers(0,0,10,7,8);
   }else if(m==='banana'){
    g.rotate(9*p);blade(0,0,14,-.2,2.45,8);line(g,13,-2,14,-6,'#915321',3);
   }else{
    g.rotate(7*p);g.beginPath();
    for(const [dx,dy] of [[-9,0],[-3,-8],[6,-6],[9,2],[3,8],[-6,6]])g.lineTo(dx,dy);
    g.closePath();g.fillStyle='#887562';g.fill();g.strokeStyle=white;g.stroke();
    line(g,-6,-1,2,-4,c,2);
   }
   g.restore();return;
  }
  if(m==='mirage'){
   lotus(X,k,25*shine,8,p);embers(X,Y,32,17,80);
   line(g,X-9,k,X+9,k,white,3);line(g,X,k-9,X,k+9,white,3);
  }else if(m==='bite')lotus(X,k,31*t,8,t);
  else if(m==='claw')for(let i=-1;i<=1;i++)line(g,X-dir*19+i*8,k-24,X+dir*19+i*8,k+23,i?c:white,3);
  else if(m==='fang'){
   for(const s of [-1,1])for(let i=-1;i<=1;i++)shard(g,X+i*12,k+s*(28-15*t),i?17:9,c,s<0?Math.PI:0);
   for(let i=0;i<12;i++){
    const q=clamp(p*1.45-i*.038);
    light(g,X+(x-X)*q,k+(h-k)*q-27*Math.sin(q*Math.PI),9,'#67ffaf',.85);
   }
  }else if(m==='banana'){
   for(let j=0;j<3;j++)star(g,X+Math.cos(p*5+j*2.1)*23,k-25+Math.sin(p*5+j*2.1)*7,6,c);
  }else if(m==='spear'){
   for(const s of [-1,1])arc(X+s*16*t,k,17,s>0?-1.4:1.74,s>0?1.4:4.88,3,c);
  }else if(m==='thorn')embers(X,Y,22,19,58);
  else ring(g,X,k,25*t,c,2);
  flare(X,k,17*(1-p),a+.4);sparks(X,k,24,10);
 }
 function cave(m=e.forestMove){
  const kind=e.forestType;
  const snake=kind==='venomCobra',spider=kind==='venomSpider',ape=kind==='caveApe',bear=kind==='caveBear';
  if(bear&&(m==='claw'||m==='bash'))return frontier();
  if(ape&&m==='stone')return mawles();
  const dir=X===x?e.forestFacing:Math.sign(X-x),h=y-(snake?48:spider?19:ape?42:bear?34:23);
  const k=Y-(m==='web'?14:37),u=x+dir*Math.min(23,Math.abs(X-x)*.4);
  const transit=e.phase==='transit',landing=m==='pounce'&&impact&&x===X&&y===Y;
  function silk(U,V,R){
   for(let i=0;i<8;i++){
    const b=i*TAU/8;
    line(g,U,V,U+Math.cos(b)*R,V+Math.sin(b)*R,white,1);
    for(let j=1;j<=3;j++){
     const d=R*j/3;
     g.beginPath();g.moveTo(U+d*Math.cos(b),V+d*Math.sin(b));
     g.quadraticCurveTo(U+d*.72*Math.cos(b+TAU/16),V+d*.72*Math.sin(b+TAU/16),U+d*Math.cos(b+TAU/8),V+d*Math.sin(b+TAU/8));
     g.strokeStyle=c;g.lineWidth=1.4;g.stroke();
    }
   }
  }
  function venom(U,V,R,n){
   light(g,U,V,R,c,.68);
   for(let i=0;i<n;i++){
    const b=i*2.4+p*.3,d=R*t*(.24+.68*seed(i)),w=(2+seed(i+8)*6)*shine;
    const dx=U+d*Math.cos(b),dy=V+d*Math.sin(b);
    light(g,dx,dy,w*2,c,.6);ring(g,dx,dy,w,c,1.3);
    shard(g,dx-w*.4,dy-w*.4,w*.45,white,b);
   }
  }
  if(floor){
   if(transit){
    if(snake)for(let i=0;i<9;i++){
     const q=clamp(p-i*.06),b=Math.sin(q*TAU)*13;
     ring(g,x+(X-x)*q-Math.sin(a)*b,y+(Y-y)*q+Math.cos(a)*b,11-i,c+'9a',1.5);
    }
    else silk(X,Y,23*t);
   }else if(landing||m==='web'&&impact)silk(X,Y,(landing?27:34)*t);
   else if(e.self)seal(x,y,32*(cast?.4+.6*t:1+.15*shine),1,6);
   else if(m==='slam'&&impact)shatter(X,Y,40);
   return;
  }
  if(transit){
   if(spider){
    const U=x+(X-x)*p,V=h+(Y-y)*p-42*Math.sin(Math.PI*p);
    for(const s of [-1,1])line(g,U,V,X+s*8,Y-5,c,1.6);
    flare(U,V,13*shine,a);
   }else{
    for(let j=-1;j<=1;j++){
     g.beginPath();
     for(let i=12;i>=0;i--){
      const q=clamp(p-i*.031);
      g.lineTo(x+(X-x)*q,h+(Y-y)*q+Math.sin(q*TAU)*13+j*6);
     }
     g.strokeStyle=j?c:white;g.lineWidth=j?2:3;g.stroke();
    }
   }
   return;
  }
  if(landing){embers(X,Y,23,12,35);return;}
  if(e.self){
   if(cast){light(g,x,h,35,c,t);embers(x,y,26,14,60);return;}
   const f=travel?.25+.75*t:1+.09*shine;
   if(snake){
    for(let i=0;i<3;i++){
     g.save();g.translate(x,y-12-17*i);g.scale(1,.45);
     blade(0,0,(32-4*i)*f,i*2+p*4,i*2+p*4+4.5,6);g.restore();
    }
   }else if(m==='shell'){
    for(let i=0;i<7;i++){
     const b=i*TAU/6,D=i?19*f:0;
     g.beginPath();
     for(let j=0;j<6;j++){
      const q=j*TAU/6+TAU/12;
      g.lineTo(x+D*Math.cos(b)+11*f*Math.cos(q),h+D*Math.sin(b)+11*f*Math.sin(q));
     }
     g.closePath();g.fillStyle=c+'62';g.fill();g.strokeStyle=white;g.lineWidth=1.25;g.stroke();
    }
    flare(x,h,20*shine,p);
   }else{
    for(const s of [-1,1]){
     if(ape)line(g,x-s*16*f,h-17*f,x+s*18*f,h+15*f,white,4);
     arc(x,h,32*f,s*1.57-1.27,s*1.57+1.27,3,c);
     for(let i=0;i<4;i++)shard(g,x+s*(25-i*3)*f,h+(i*10-11)*f,9*f,i?c:white,s*.5);
    }
    if(bear)for(let j=-1;j<=1;j++)line(g,x-12+j*9,h-12,x+2+j*9,h+10,white,2.5);
    embers(x,y,28,11,60);
   }
   return;
  }
  if(cast){
   if(m==='web')silk(u,h,15*t);
   else if(m==='sting')flare(x-dir*15,y-51,16*t,a);
   else flare(u,h,13*t,a+p);return;
  }
  if(impact&&e.area){
   ring(g,X,Y,r,c,1.5);
   if(bear){
    for(let j=0;j<4;j++){
     const q=clamp(p*1.9-j*.29);
     if(q>0&&q<1){ring(g,X,Y,r*q,c,6*(1-q));ring(g,X,Y,r*q*.95,white,1);}
    }
    shatter(X,Y,r*.85);
   }else{
    venom(X,Y,r,24);
    for(let j=0;j<3;j++)blade(X,Y,r*(.3+.64*t),j*2.1+p*2,j*2.1+p*2+1.7,7);
   }
   return;
  }
  if(travel){
   const v=e.area?Y:k;
   if(bear){
    const b=Math.atan2(v-h,X-u);
    for(let j=0;j<5;j++){
     const q=clamp(p-j*.11);
     arc(u+(X-u)*q,h+(v-h)*q,10+23*q,b-.95,b+.95,j?2:4,j?c:white);
    }
   }else if(m==='web'){
    const U=u+(X-u)*p,V=h+(v-h)*p;
    for(const s of [-1,1])line(g,u,h,U,V+s*7,c,1.4);
    silk(U,V,5+13*p);
   }else if(snake||spider&&m!=='pounce'||m==='sting'){
    const start=m==='sting'?x-dir*15:u,top=m==='sting'?y-51:h;
    const lift=m==='cloud'?42:m==='sting'?22:m==='spit'?26:6;
    const path=q=>[start+(X-start)*q,top+(v-top)*q-lift*Math.sin(q*Math.PI)];
    for(let j=10;j>0;j--){
     const q=clamp(p-j*.028);
     line(g,...path(q),...path(clamp(q+.028)),j<3?white:c,(11-j)*(m==='fang'?.51:.3));
    }
    const [U,V]=path(p),b=Math.atan2(v-top-lift*Math.PI*Math.cos(p*Math.PI),X-start);
    if(m==='cloud'||m==='spit')venom(U,V,17,7);
    else{
     shard(g,U,V,m==='fang'?20:13,white,b+1.57);
     if(m==='fang'||m==='sting')for(const s of [-1,1])line(g,U,V,U-16*Math.cos(b+s*.52),V-16*Math.sin(b+s*.52),c,3);
     if(spider)for(const s of [-1,1])shard(g,U,V+s*7,8,c,b+1.57);
    }
   }else{
    const U=u+(X-u)*t,V=h+(v-h)*t;
    if(ape){
     line(g,u,h,U,V,c,6);ring(g,U,V,m==='slam'?15:9,white,2);
    }else for(const s of [-1,1])blade(U,V+s*(25-18*t),18,a-s*2,a-s*.2,6);
   }
   return;
  }
  if(m==='web'){silk(X,k,26*t);return;}
  if(ape){
   ring(g,X,k,(m==='slam'?36:22)*t,c,3);
   sparks(X,k,m==='slam'?39:22,13);
  }else if(m==='pinch'||m==='claw'||m==='pounce'){
   for(const s of [-1,1]){
    blade(X,k+s*(24-19*t),26,s*.25,s*2.89,m==='pinch'?10:6);
    if(m==='pinch')line(g,X-16,k+s*8,X+16,k+s*8,c,1.6);
   }
   if(spider)sparks(X,k,26,12);
  }else{
   venom(X,k,m==='dart'?19:33,m==='dart'?6:14);
   if(m==='fang'||m==='sting')line(g,X-23*dir,k+13,X+23*dir,k-13,white,3);
  }
  flare(X,k,19*(1-p),a+.42);
 }
 function beastVale(){
  const {forestType:kind,forestMove:m}=e;
  const cat=kind==='shadowLeopard',wolf=kind==='blackWolf',bird=kind==='stormRaptor',boss=kind==='greatScorpion';
  const dir=X===x?e.forestFacing:Math.sign(X-x),h=y-(bird?61:boss?38:26),k=Y-37;
  const u=x+dir*Math.min(Math.abs(X-x)*.42,boss?40:24);
  function plume(U,V,b,size){
   g.save();g.translate(U,V);g.rotate(b);g.scale(size,size);
   g.beginPath();g.moveTo(-13,0);g.quadraticCurveTo(-6,-8,12,0);g.quadraticCurveTo(-4,7,-13,0);
   g.fillStyle=c+'c2';g.fill();line(g,-15,0,10,0,white,1.1);g.restore();
  }
  function current(U,V,B,D,w,phase){
   for(const [width,tint]of [[w*3,c+'55'],[w,c],[w*.42,white]]){
    g.beginPath();g.moveTo(U,V);
    for(let j=1;j<=12;j++){
     const q=j/12,z=j===12?0:Math.sin(q*Math.PI)*Math.sin(j*8.4+phase+p*19)*8;
     g.lineTo(U+(B-U)*q+z,V+(D-V)*q-z*.8);
    }
    g.strokeStyle=tint;g.lineWidth=width;g.stroke();
   }
  }
  if(kind==='littleScorpion')return cave(m==='clamp'?'pinch':m==='ward'?'shell':m);
  if(cat){
   frontier();
   if(floor&&impact&&m==='rake')seal(X,Y,28*t,1,5);
   if(!floor&&impact&&m==='rake')for(let j=-2;j<=2;j++){
    g.beginPath();g.moveTo(X+j*11,Y);g.quadraticCurveTo(X-j*8,Y-25*t,X+j*6,Y-(34+7*Math.abs(j))*t);
    g.lineWidth=2;g.strokeStyle=c;g.stroke();
   }
   if(!floor&&(m==='brush'||m==='pounce')&&!cast)for(let j=0;j<8;j++){
    const b=j*TAU/8+p*2;
    const q=e.phase==='transit'?p:0;
    plume(x+(X-x)*q+33*Math.cos(b),h+(Y-y)*q+16*Math.sin(b)-28*p-42*Math.sin(Math.PI*q),b+1,.5+.4*shine);
   }
   return;
  }
  if(wolf){
   irrawa();
   if(!floor&&impact&&m==='drain')for(let j=0;j<18;j++){
    const q=clamp(p*1.5-j*.03),U=X+(x-X)*q,V=k+(h-k)*q+(j%2?1:-1)*Math.sin(q*Math.PI)*23;
    light(g,U,V,10,c,.74);shard(g,U,V,6-j*.22,j%4?c:white,a);
   }
   return;
  }
  if(floor){
   if(e.self)seal(x,y,(boss?51:34)*(cast?.35+.65*t:1+.12*shine),1,boss?10:6);
   if(impact&&m==='repel')shatter(X,Y,boss?43:30);
   if(impact&&kind==='mutantCrab')ring(g,X,Y,33*t,c,1.4);
   return;
  }
  if(e.self){
   if(cast){light(g,x,h,40,c,t);embers(x,y,34,12,72);return;}
   const f=travel?.22+.78*t:1+.10*shine;
   if(bird){
    wings(x,h,.78*f);
    for(let j=0;j<9;j++){
     const b=j*TAU/9+p*3;
     plume(x+46*Math.cos(b),h+23*Math.sin(b)-8*p,b+1.5,.7);
    }
   }else{
    const R=(boss?52:36)*f;
    light(g,x,h,R,c,.58);
    for(let j=0;j<6;j++){
     const b=j*TAU/6-Math.PI/2;
     const point=(a,d)=>[x+R*Math.cos(a)*d,h+R*Math.sin(a)*d];
     g.beginPath();g.moveTo(...point(b,.5));g.lineTo(...point(b-.47,.88));
     g.lineTo(...point(b,1.06));g.lineTo(...point(b+.47,.88));g.closePath();
     g.fillStyle=c+'57';g.fill();g.lineWidth=1.3;g.strokeStyle=white;g.stroke();
     shard(g,...point(b,.82),R*.17,c,b+1.57);
    }
    seal(x,h,R*.43,1,6);
    if(boss)for(let j=-2;j<=2;j++)shard(g,x+j*10,h-R*.97+Math.abs(j)*3,13-3*Math.abs(j),c,j*.23);
   }
   return;
  }
  if(cast){
   flare(u,h,17*t,a+p);
   if(bird)for(const s of [-1,1])current(x+s*33,h-20,u,h,2*t+.1,s);
   else for(const s of [-1,1])arc(u,h,19*t,a+s*1.4-.73,a+s*1.4+.73,2,c);
   return;
  }
  if(m==='sweep'){
   const L=e.range*S,half=e.angle/2,extent=travel?t:1;
   const low=a-half,high=a+half;
   g.beginPath();g.moveTo(x,y);g.arc(x,y,L*extent,low,high);g.closePath();
   g.fillStyle=c+'22';g.fill();g.strokeStyle=c;g.lineWidth=1.6;g.stroke();
   if(L*extent>16)blade(x,y,L*extent,low,high,13);
   for(let j=0;j<9;j++){
    const b=low+(j+.5)*e.angle/9,D=extent*L*(.62+.26*seed(j));
    line(g,x+D*.43*Math.cos(b),y+D*.43*Math.sin(b),x+D*Math.cos(b),y+D*Math.sin(b),c,1.6);
    shard(g,x+D*Math.cos(b),y+D*Math.sin(b),extent*(5+seed(j)*10),j%2?c:white,b+1.57);
   }
   return;
  }
  if(bird){
   if(travel){
    const rain=m==='rain',v=rain?Y:k;
    const U=u+(X-u)*p,V=h+(v-h)*p-(rain?56:11)*shine;
    if(m==='surge')current(u,h,U,V,3.6,0);
    else for(const s of [-1,0,1]){
     const dy=s*shine*19;
     current(U-(X-u)*.19*p,V+dy-9,U,V+dy,2,s);
     plume(U,V+dy,a,1);
    }
    flare(U,V,14,p*3);
   }else if(m==='rain'){
    ring(g,X,Y,r,c,1.7);ring(g,X,Y,r*t,white,1.2);
    for(let j=0;j<10;j++){
     const b=j*TAU/10,dx=Math.cos(b),dy=Math.sin(b),D=r*(.56+.32*seed(j));
     current(X,Y,X+D*dx,Y+D*dy,2,j);
     plume(X+D*dx,Y+D*dy,b,shine);
    }
   }else{
    if(m==='surge')for(let j=-1;j<=1;j++)current(X-11+j*14,k-74,X,k+6,3,j);
    else for(let j=0;j<4;j++)plume(X+Math.cos(j*1.57)*27*t,k+Math.sin(j*1.57)*27*t,j*1.57,shine);
    sparks(X,k,28,13);
   }
   return;
  }
  if(travel){
   const U=u+(X-u)*t,V=h+(k-h)*t;
   for(const s of [-1,1])blade(U,V+s*(29-19*t),boss?29:20,a-s*2.3,a-s*.18,boss?10:6);
   if(m==='repel')line(g,u,h,U,V,white,3);
   return;
  }
  if(m==='repel'){
   for(let j=0;j<3;j++)arc(X,k,12+j*11+15*t,a-1.14,a+1.14,4-j,c);
  }else{
   for(const s of [-1,1])blade(X,k+s*(24-19*t),boss?35:24,s*.25,s*2.89,boss?12:7);
   if(m==='break')for(let i=0;i<6;i++){
    const b=i*TAU/6;
    shard(g,X+Math.cos(b)*32*t,k+Math.sin(b)*32*t,10,white,b);
   }
  }
  sparks(X,k,boss?41:26,14);flare(X,k,20*(1-p),a);
 }
 function west(){
  const m=e.forestMove,beast=e.forestType==='westTamer',mage=e.forestType==='westHexer';
  const dir=X===x?e.forestFacing:Math.sign(X-x),u=x+dir*24,h=y-46,k=Y-38;
  const roar=m==='howl'||m==='thirst',ward=m==='ward',sweep=m==='sweep',slam=m==='smash';
  function flash(B,D,size){
   flare(B,D,size,a+p);
   for(let i=0;i<21;i++){
    const ang=seed(i)*TAU,d=size*(.3+seed(i+8))*t;
    shard(g,B+Math.cos(ang)*d,D+Math.sin(ang)*d,2+seed(i+4)*6,i%4?c:white,ang+Math.PI/2);
   }
  }
  if(floor){
   if(cast||e.self)seal(x,y,(cast?15+18*t:33+9*p),1,10,p);
   else if(impact)ring(g,X,Y,5+31*t,c,2*(1-p)+.25);
   return;
  }
  if(cast){
   const b=roar||ward||slam?x:u,d=slam?h-29:h;
   if(mage||ward)seal(b,d,22*t,1,8,p*2);
   embers(b,d,24,16,26);flare(b,d,5+14*t,p);
   return;
  }
  if(sweep){
   const R=e.range*S,b=a-e.angle/2,end=b+e.angle*(impact?1:t);
   g.beginPath();g.moveTo(x,y);g.arc(x,y,R,b,end);g.closePath();
   g.fillStyle=c+'24';g.fill();
   for(let i=0;i<4;i++){
    const d=R*(1-i*.09);
    arc(x,y,d,Math.max(b,end-1.65+i*.19),end,i?2:6,c);
    arc(x,y,d,Math.max(b,end-1.25+i*.16),end,1.5,white);
   }
   for(let i=0;i<36;i++){
    const angle=b+seed(i)*(end-b),d=R*(.63+seed(i+5)*.37);
    shard(g,x+d*Math.cos(angle),y+d*Math.sin(angle),2+4*seed(i),i%3?c:white,angle);
   }
   flare(x+R*Math.cos(end),y+R*Math.sin(end),24,end);
  }else if(slam){
   if(travel){ring(g,x,y,r,c+'99',1.5);ring(g,x,y,r*(1-p),c,2);return;}
   light(g,x,y,r*1.2,c);ring(g,x,y,r*t,c,4);
   for(let i=0;i<14;i++){
    let B=x,D=y;
    for(let j=1;j<=5;j++){
     const angle=i*TAU/14+.24*seed(i+j),d=r*t*j/5;
     const b=x+Math.cos(angle)*d,v=y+Math.sin(angle)*d;
     line(g,B,D,b,v,'#5a110d',9-j);line(g,B,D,b,v,c,7-j);line(g,B,D,b,v,white,1);B=b;D=v;
    }
    shard(g,B,D,shine*10,c,i);
   }
  }else if(ward){
   const R=travel?48*t:48;
   light(g,x,h,R,c);seal(x,h,R,1,12,(travel?p:1+p)*.75);
   shieldGlyph(g,x,h,17,c);embers(x,y,37,18,93);
  }else if(roar){
   for(let i=0;i<3;i++){
    const f=((travel?p:p+1)+i/3)%1;
    g.save();g.globalAlpha*=1-f;
    if(beast)ring(g,x,h-17,16+f*67,c,3);
    else arc(x,h,54-29*f,i*2.1+f,i*2.1+f+1.85,4,c);
    g.restore();
   }
   embers(x,y,39,28,92);flare(x,h-6,18*shine,p);
  }else if(travel&&mage){
   const B=u+(X-u)*p,D=h+(k-h)*p;
   for(let i=-2;i<=2;i++){
    g.beginPath();
    for(let j=0;j<=18;j++){
     const f=Math.max(0,p-j*.027),v=h+(k-h)*f+Math.sin(j*.28)*i*5*Math.cos(i+p*6);
     g.lineTo(u+(X-u)*f,v);
    }
    g.strokeStyle=i?c:white;g.lineWidth=i?2:4;g.stroke();
   }
   flare(B,D,m==='lance'?37:21,a);
   if(m==='lance')shard(g,B,D,35,white,a+Math.PI/2);
   else ring(g,B,D,10,c,2);
  }else if(travel&&m==='fang'){
   for(let j=-1;j<=1;j++)line(g,x+(X-x)*p,y-9+j*6,X*t+x*(1-t),k+j*6,c,2);
  }else if(travel&&beast){
   for(const [color,w] of [['#632a10',6],[c,4],[white,1.4]]){
    g.beginPath();g.moveTo(u,h);g.quadraticCurveTo(u+dir*40,h-65*shine,u+(X-u)*t,h+(k-h)*t);
    g.strokeStyle=color;g.lineWidth=w;g.stroke();
   }
  }else if(travel){
   for(let j=-2;j<=2;j++)line(g,u,h+j*9,u+(X-u)*t,k+j*3,j?c:white,3);
  }else{
   flash(X,k,m==='lance'?54:34);
   if(m==='fang')for(let i=-2;i<=2;i++)for(const sign of [-1,1])
    shard(g,X+i*9,k+sign*(12+13*(1-t)-Math.abs(i)*2),12,white,sign>0?0:Math.PI);
  }
 }
 function tomb(){
  const {forestType:kind,forestMove:m}=e;
  const boss=kind==='tattankhamun',mage=kind==='tombMage',thief=kind==='tombThief';
  const dir=X===x?e.forestFacing:Math.sign(X-x),h=y-(boss?66:41),k=Y-37;
  const u=x+dir*Math.min(boss?33:21,Math.abs(X-x)*.45);
  // The royal eye and sun disc share a centre with the actual cast point.
  function eye(B,D,R){
   g.beginPath();g.moveTo(B-R,D);
   g.quadraticCurveTo(B,D-R,B+R,D);g.quadraticCurveTo(B,D+R,B-R,D);
   g.fillStyle='#10152bd9';g.fill();g.strokeStyle=c;g.lineWidth=2;g.stroke();
   ring(g,B,D,R*.35,white,1.5);shard(g,B,D,R*.31,c,0);
   line(g,B-R*.42,D+R*.4,B-R*.2,D+R*.85,c,2);
  }
  function dust(B,D,R,n){
   for(let j=0;j<n;j++){
    const b=seed(j+4)*TAU+p*.75,d=R*(.26+.74*seed(j+11));
    const U=B+Math.cos(b)*d,V=D+Math.sin(b)*d*.54-20*p;
    light(g,U,V,11+seed(j)*17,c,.35);
    shard(g,U,V,2+3*seed(j),j%3?c:white,b);
   }
  }
  if(e.phase==='transit'){
   if(floor){ring(g,x,y,33*t,c,1.5);ring(g,X,Y,33*(1-p),c,1.5);}
   else{
    dust(x,h,32,12);dust(X,k,32*t,10);
    for(let j=-1;j<=1;j++)line(g,x+(X-x)*p,h+(Y-y)*p+j*6,x+(X-x)*t,h+(Y-y)*t-j*6,c,2);
   }
   return;
  }
  if(floor){
   if(m==='summon'){
    if(cast)seal(x,y,42*t,1,10);
    else {seal(X,Y,47*(travel?t:1),1,12,(travel?p:1+p)*.55);light(g,X,Y,52,c,.7);}
   }else if(e.self)seal(x,y,36*(cast?t:1),1,6);
   else if(impact){
    if(m==='shovel'||m==='ram')shatter(X,Y,33);
    ring(g,X,Y,29*t,c,1.5);
   }
   return;
  }
  if(cast){
   if(boss||mage){seal(u,h,22*t,1,8);eye(u,h,13*t);}
   else if(thief)for(const s of [-1,1])flare(u,h+s*12,11*t,s*.8);
   else {embers(u,h+17,21,10,36);flare(u,h,13*t,a);}
   return;
  }
  if(m==='wrath'||m==='smash'){
   const q=travel?t:1,R=r*q,clock=travel?p:p+1;
   ring(g,x,y,R,c,2);light(g,x,y,R,c,.48);
   if(boss){
    seal(x,y,R*.88,1,12,clock*.52);eye(x,y+R*.48,23*q);
    for(let j=0;j<12;j++){
     const b=j*TAU/12-clock*.35;
     arc(x,y,R*.95,b,b+.36,3,white);
     shard(g,x+R*.66*Math.cos(b),y+R*.66*Math.sin(b),12*q,c,b+1.57);
    }
   }else for(let j=0;j<9;j++){
    const b=j*TAU/9;
    let B=x,D=y;
    for(let i=1;i<=4;i++){
     const z=b+(seed(j*5+i)-.5)*.36,U=x+R*i*.24*Math.cos(z),V=y+R*i*.24*Math.sin(z);
     line(g,B,D,U,V,'#281836',7-i);line(g,B,D,U,V,c,3-i*.5);B=U;D=V;
    }
    shard(g,B,D,8*q,white,b);
   }
   ring(g,x,y,R*((clock*.78)%1),white,1.3);return;
  }
  if(m==='sand'){
   if(travel){flare(u+(X-u)*p,h+(Y-h)*p-55*shine,18,p*4);return;}
   light(g,X,Y,r,c,.67);ring(g,X,Y,r,c,2);
   for(let j=0;j<4;j++){
    const b=j*TAU/4+p*4;
    arc(X,Y,r*.85,b,b+1.16,3,c);
   }
   for(let j=0;j<36;j++){
    const b=j*2.4+p*3,d=r*(.15+.78*seed(j));
    const U=X+Math.cos(b)*d,V=Y+Math.sin(b)*d;
    light(g,U,V,20,c,.32);shard(g,U,V,5,white,b);
   }
   return;
  }
  if(m==='summon'){
   if(travel)flare(u+(X-u)*p,h+(Y-h)*p-42*shine,21,p*3);
   else{
    for(let j=-2;j<=2;j++)line(g,X+j*14,Y,X+j*14,Y-(98-Math.abs(j)*17)*t,c+'aa',2);
    embers(X,Y,43,19,109);eye(X,Y-95*t,19*t);
   }
   return;
  }
  if(e.self){
   const q=travel?t:1;
   if(m==='smoke'){dust(x,h,47*q,26);for(const s of [-1,1])arc(x,h,34*q,s*1.57+p*2,s*1.57+p*2+2,2,c);}
   if(m==='brace')for(const s of [-1,1]){
    line(g,x+s*32*q,y,x+s*24*q,h-16*q,c,4);
    line(g,x+s*24*q,h-16*q,x,h-30*q,white,2);
    shard(g,x+s*32*q,y-6,12,c,0);
   }
   if(m==='fury')for(const s of [-1,1]){
    const B=x+s*29*q;seal(B,h,14*q,1,5);flare(B,h,16*q,p);embers(B,h+8,15,8,34);
   }
   if(m==='ward'){seal(x,h,38*q,1,8);eye(x,h,19*q);embers(x,y,41,16,85);}
   if(m==='wrap')for(let j=0;j<5;j++){
    const z=j*.65+p*3;
    arc(x,y-10-j*12,23*q,z,z+2.7,5,c);
    arc(x,y-10-j*12,20*q,z,z+2.7,1,white);
   }
   return;
  }
  if(m==='bind'){
   const q=travel?p:1,B=u+(X-u)*q,D=h+(k-h)*q;
   for(const s of [-1,1]){
    g.beginPath();g.moveTo(u,h);
    for(let j=1;j<=24;j++){
     const f=j/24;
     g.lineTo(u+(B-u)*f,h+(D-h)*f+s*9*Math.sin(f*15-p*5)*Math.sin(f*Math.PI));
    }
    g.strokeStyle=s===1?c:white;g.lineWidth=s===1?6:3;g.stroke();
   }
   if(impact)for(let j=-1;j<=1;j++)arc(X,k+j*8,19,p*3+j,p*3+j+3.8,4,c);
   flare(B,D,13,a);return;
  }
  if(travel){
   const B=u+(X-u)*t,D=h+(k-h)*t;
   if(mage){
    line(g,u,h,B,D,c,2);seal(B,D,m==='inscript'?19:11,1,6);
    if(m==='inscript')eye(B,D,10);else flare(B,D,14,a);
   }else if(thief){
    for(const s of [-1,1])blade(B-dir*25,D+s*7,31,a+s*1.28,a+s*(1.28-2.45*t),5);
   }else if(kind==='tombDigger'){
    const z=m==='shovel'?1:m==='ram'?0:-1;
    line(g,u,h,B,D-z*48*shine,c,4);
    if(z)blade(X-dir*40,k,44,a-z*dir*1.55,a+z*dir*(2.2*t-1.55),8);
    else flare(B,D,19,a);
   }else if(kind==='tombBrawler'||m==='shove'){
    for(const s of [-1,1])line(g,u,h+s*9,B,D+s*4,c,3);
    if(m==='fist')light(g,B,D,36,c,.9);
    seal(B,D,m==='fist'?22:13,1,5);
   }else if(boss){
    blade(X-dir*38,k,49,a-dir*1.67,a+dir*(2.8*t-1.67),10);flare(B,D,16,a);
   }else for(let j=-1;j<=1;j++)line(g,u+j*9,h-14,B+j*9,D+18,c,3);
   return;
  }
  if(m==='ambush'&&x===X&&y===Y){dust(X,k,37,12);return;}
  if(m==='inscript'||boss){seal(X,k,33*t,1,8);eye(X,k,20*t);}
  if(m==='shovel'||m==='ram')dust(X,Y,39*t,15);
  if(m==='cut'||m==='ambush')line(g,X-29*dir,k+24,X+29*dir,k-24,c,3);
  if(m==='claw'||m==='fist')embers(X,Y,31,17,70);
  if(m==='fist')ring(g,X,k,37*t,c,3);
  sparks(X,k,34,16,a);flare(X,k,22*(1-p),a);
 }
 function factory(){
  const {forestType:kind,forestMove:m}=e;
  const hydraulic=kind==='hydraulicMachine',mad=kind==='madMachine';
  const dir=X===x?e.forestFacing:Math.sign(X-x);
  const h=y-(mad?45:hydraulic?44:53),k=Y-40,u=x+dir*Math.min(30,Math.abs(X-x)*.44);
  // Toothed pressure gauge. All ground geometry is projected by the arena.
  function rotor(U,V,R,q){
   ring(g,U,V,R,c,2);ring(g,U,V,R*.8,c+'aa',1);
   for(let j=0;j<12;j++){
    const b=q+j*TAU/12;
    arc(U,V,R*.91,b,b+.27,j%3?2:5,j%3?c:white);
   }
  }
  function voltage(U,V,B,D,n,w){
   const b=Math.atan2(D-V,B-U);
   for(const [width,tint] of [[w*4,c+'36'],[w*2,c],[w,white]]){
    g.beginPath();g.moveTo(U,V);
    for(let i=1;i<=16;i++){
     const q=i/16,z=Math.sin(Math.PI*q)*(Math.sin(i*14.5+p*32+n)*8+Math.sin(q*8+n+p*6)*9);
     g.lineTo(U+(B-U)*q-Math.sin(b)*z,V+(D-V)*q+Math.cos(b)*z);
    }
    g.lineWidth=width;g.strokeStyle=tint;g.stroke();
   }
  }
  if(Object.hasOwn(controlPalette,kind)){
   const spider=kind==='mutantSpider',boss=kind==='transcendentMachine',brass=kind==='bronzeAutomaton';
   const H=y-(spider?23:boss?62:brass?47:40),U=x+dir*(boss?38:24);
   const wave=e.waveIndex??0;
   function web(B,D,R){
    for(let i=0;i<8;i++){
     const b=i*TAU/8;
     line(g,B,D,B+R*Math.cos(b),D+R*Math.sin(b),c,1.2);
     for(let j=1;j<=3;j++){
      const d=R*j/3;
      g.beginPath();g.moveTo(B+d*Math.cos(b),D+d*Math.sin(b));
      g.quadraticCurveTo(B+d*.68*Math.cos(b+TAU/16),D+d*.68*Math.sin(b+TAU/16),B+d*Math.cos(b+TAU/8),D+d*Math.sin(b+TAU/8));
      g.strokeStyle=j===3?white:c;g.lineWidth=1;g.stroke();
     }
    }
   }
   if(e.phase==='transit'){
    const B=x+(X-x)*p,D=y+(Y-y)*p;
    if(floor)ring(g,B,D,10+12*shine,c,1);
    else for(const s of [-1,1]){
     g.beginPath();g.moveTo(x,y-12);
     g.quadraticCurveTo((x+B)/2,(y+D)/2-12-84*p, B,D-14-42*shine+s*8);
     g.strokeStyle=c+'aa';g.lineWidth=2;g.stroke();
    }
    return;
   }
   if(floor){
    if(e.self)rotor(x,y,(boss?55:40)*(cast?t:1),p);
    else if(impact&&m==='web')web(X,Y,35*t);
    else if(impact)ring(g,X,Y,(boss?48:26)*t,c,2);
    return;
   }
   if(cast){
    const B=e.self?x:U;
    if(spider)web(B,H,14*t);
    else if(brass||boss)rotor(B,H,(boss?29:16)*t,p*2);
    else embers(B,H+20,23,13,46);
    flare(B,H,(boss?24:14)*t,a);
    return;
   }
   // The control room's two radial attacks expand on the floor in world coordinates.
   if(m==='roar'||m==='pulse'){
    const q=travel?t:1,R=r*q,clock=travel?p:1+p;
    ring(g,x,y,R,c,2);light(g,x,y,R,c,.45);
    for(let i=0;i<3;i++)ring(g,x,y,R*((clock*.84+i/3)%1),white,1.3);
    if(boss)rotor(x,y,R*.94,clock*.7);
    for(let j=0;j<10;j++){
     const b=j*TAU/10;
     if(boss){
      const B=x+R*.8*Math.cos(b),D=y+R*.8*Math.sin(b);
      const mid=R*(.48+.08*Math.sin(clock*25+j));
      line(g,x,y,x+mid*Math.cos(b+.2),y+mid*Math.sin(b+.2),c,3);
      line(g,x+mid*Math.cos(b+.2),y+mid*Math.sin(b+.2),B,D,white,1.5);
      shard(g,B,D,10*q,c,b+1.57);
     }else{
      arc(x,y,R*.92,b,b+.41,5,c);
      shard(g,x+R*.78*Math.cos(b),y+R*.78*Math.sin(b),11*q,white,b+1.57);
     }
    }
    return;
   }
   if(e.shape==='cone'){
    const R=e.range*S,b=e.angle/2,q=travel?t:1;
    g.translate(x,y);g.rotate(a);
    g.beginPath();g.moveTo(0,0);g.arc(0,0,R*q,-b,b);g.closePath();g.fillStyle=c+'30';g.fill();
    arc(0,0,R*q,-b,b,2,c);
    for(const s of [-1,1])line(g,0,0,R*q*Math.cos(b),s*R*q*Math.sin(b),c,1.3);
    if(boss){
     const z=travel?-b+2*b*p:b;
     for(let j=0;j<3;j++)blade(0,0,R*(.94-j*.16),-b,z,10-j*2);
     if(travel)voltage(0,0,R*Math.cos(z),R*Math.sin(z),1,1);
    }else for(let j=-5;j<=5;j++){
     const z=j*b/5.4,d=R*(travel?Math.pow(p,1+seed(j+6)):1);
     const B=d*Math.cos(z),D=d*Math.sin(z);
     line(g,B*.32,D*.32,B,D,c+'aa',2);
     if(travel)shard(g,B,D,12,white,z+1.57);
     else flare(B,D,10*(1-p),z);
    }
    return;
   }
   if(e.self){
    const q=travel?t:1,R=(boss?56:39)*q;
    rotor(x,H,R,travel?p:1+p);
    light(g,x,H,R,c,.38);
    if(boss){
     for(let j=0;j<6;j++){
      const b=j*TAU/6;
      voltage(x,H,x+R*Math.cos(b),H+R*Math.sin(b),j,1);
     }
     flare(x,H,25*q,p);embers(x,y,52,24,120);
    }else for(const s of [-1,1]){
     line(g,x+s*R,H,x+s*R,y,c,3);
     line(g,x+s*R,y,x+s*R*.55,y,white,4);
     arc(x,H,R*.65,s*1.57-.7,s*1.57+.7,3,white);
    }
    return;
   }
   if(spider){
    if(impact){
     if(m==='web')web(X,k,35*t);
     else if(m==='venom')for(let i=0;i<12;i++){
      const b=i*TAU/12;
      ring(g,X+Math.cos(b)*28*t,k+Math.sin(b)*22*t-18*p,2+4*seed(i),c,1.8);
     }
     else if(m==='pounce'&&X===x&&Y===y)web(x,y-8,26*t);
     else sparks(X,k,35,14,a);
     return;
    }
    const B=U+(X-U)*t,D=H+(k-H)*t;
    if(m==='web'){
     for(const s of [-1,1])line(g,U,H+s*4,B,D+s*12,c,1);
     web(B,D,9+12*t);
    }else for(const s of [-1,1]){
     const b=a+s*(1-t);
     blade(B-17*Math.cos(a),D-17*Math.sin(a),23,b+s*.9,b,6);
     if(m==='venom')light(g,B,D+s*9,17,c,.52);
    }
    return;
   }
   if(brass){
    if(travel){
     const B=U+(X-U)*p,D=H+(k-H)*p;
     for(const s of [-1,1])line(g,U,H+s*5,B,D,c+'90',2);
     line(g,B-(X-U)*.24,D-(k-H)*.24,B,D,white,3);
     if(m==='pierce')for(let j=1;j<=4;j++)rotor(U+(B-U)*j/5,H+(D-H)*j/5,5+j,p);
     flare(B,D,15,a);
    }else{
     if(m==='pierce')line(g,X,k,X+Math.cos(a)*48*t,k+Math.sin(a)*48*t,white,3);
     sparks(X,k,41,22,a);
    }
    return;
   }
   if(travel){
    const B=U+(X-U)*t,D=H+(k-H)*t;
    if(boss){voltage(U,H,B,D,0,2);rotor(B,D,22,p*3);}
    else if(m==='crush')for(const s of [-1,1])blade(B,D,27,s*1.55-.95,s*1.55+.95,7);
    else line(g,U,H,B,D,c,6);
    flare(B,D,17,a);
   }else{
    const B=X+(m==='combo'?(wave-1)*13*dir:0),D=k+(m==='combo'?[10,-15,0][wave]:0);
    if(m==='crush')shatter(B,D,44);
    if(boss)rotor(B,D,44*t,p*2);
    sparks(B,D,boss?55:31,15,a+wave);
    flare(B,D,(boss?33:23)*(1-p),a+wave);
   }
   return;
  }
  if(kind==='mutantHound'){
   const leap=m==='pounce',jaw=y-24;
   if(e.phase==='transit'){
    const U=x+(X-x)*p,V=y+(Y-y)*p;
    if(floor){
     line(g,x,y,U,V,'#161829b0',14);
     for(const s of [-1,1])line(g,x,y+5*s,U,V+5*s,c+'72',1);
    }else for(let i=0;i<10;i++){
     const q=Math.max(0,p-seed(i)*.32);
     shard(g,x+(X-x)*q,y+(Y-y)*q-24-42*Math.sin(Math.PI*q)+18*(seed(i+5)-.5),10*shine,c,a+1.57);
    }
    return;
   }
   if(floor){
    if(impact)ring(g,X,Y,(leap?42:24)*t,c,1.5);
    return;
   }
   if(cast){flare(u,jaw,13*t);embers(u,jaw+8,15,7,21);return;}
   if(impact){
    sparks(X,k,34,14,a);
    if(m==='rend')shatter(X,k,39);
    if(leap)for(let i=-1;i<=1;i++)line(g,X-19*dir+i*9,k-21,X+19*dir+i*9,k+19,c,2);
    flare(X,k,20*(1-p));return;
   }
   const U=u+(X-u)*t,V=jaw+(k-jaw)*t;
   if(m==='pierce'){
    for(const s of [-1,1])line(g,u,jaw+s*12,U+dir*14*t,V+s*2,white,2);
    flare(U,V,19,a);return;
   }
   for(const s of [-1,1]){
    const b=a+s*(1-t)*.94;
    blade(U-22*Math.cos(a),V-22*Math.sin(a),25,b+s*.67,b,5);
    for(let j=0;j<3;j++)shard(g,U-9*dir*j,V+s*(7+(1-t)*(10+j*5)),7,white,s*.4);
   }
   return;
  }
  if(kind==='scrapMachine'){
   if(floor){
    if(m==='shield')rotor(x,y,43*(cast?t:1),p);
    else if(impact){
     rotor(X,Y,35*t,-p);
     if(m==='slow')for(let j=0;j<8;j++){
      const b=j*TAU/8;
      shard(g,X+Math.cos(b)*(38-19*t),Y+Math.sin(b)*(38-19*t),9,c,b+1.57);
     }
    }
    return;
   }
   if(cast){rotor(m==='shield'?x:u,h,19*t,p);flare(u,h,12*t);return;}
   if(m==='shield'){
    const R=travel?65-21*t:44;
    light(g,x,h,53,c,.43);
    for(let i=0;i<8;i++){
     const b=i*TAU/8+(travel?t:1)*1.57;
     arc(x,h,R,b,b+.68,9,'#426679');arc(x,h,R+4,b,b+.68,2,c);
     shard(g,x+R*Math.cos(b+.34),h+R*Math.sin(b+.34),5,white,b+.34);
    }
    if(impact)embers(x,y,40,14,84);
   }else if(travel){
    const U=u+(X-u)*t,V=h+((m==='slow'?Y-6:k)-h)*t-(m==='stun'?53:9)*shine;
    for(const s of [-1,1]){
     line(g,u,h+s*6,U,V+s*6,c,3);
     const b=a+s*(1.24-t*.7);
     blade(U-dir*19,V,26,b,b-s*.51,8);
    }
    if(m==='stun')rotor(U,V,22,p*3);
   }else{
    const V=m==='slow'?Y-6:k;
    flare(X,V,26*(1-p));sparks(X,V,44,20,a);
    if(m==='stun')shatter(X,V,42);
   }
   return;
  }
  if(kind==='primordialMachine'||kind==='electricPython'){
   const snake=kind==='electricPython',H=snake?y-48:h;
   if(floor){
    if(e.self)seal(x,y,39*(cast?t:1),1,8);
    else if(impact)ring(g,X,Y,29*t,c,2);
    return;
   }
   if(cast){
    flare(u,H,16*t);rotor(u,H,22*t,p*2);
    if(snake)voltage(x,H+22,u,H,1,1);
    return;
   }
   if(m==='arc'){
    const L=e.range*S*(travel?p:1),w=e.width*S*.5;
    g.translate(x,y);g.rotate(a);
    light(g,L,0,w,c,.55);
    for(const s of [-1,1])line(g,0,s*w,L,s*w,c+'95',1.5);
    voltage(0,0,L,0,0,1.6);voltage(0,0,L,0,3,.85);
    for(let j=0;j<5;j++)flare(L*j/5,0,7+j,a);
    flare(L,0,18);return;
   }
   if(m==='magnet'&&impact){
    ring(g,X,Y,r,c,2);light(g,X,Y,r,c,.55);
    for(let i=0;i<6;i++){
     const b=i*TAU/6+t*1.8;
     arc(X,Y,r*.93,b,b+.84,3,i%2?white:c);
     g.beginPath();
     for(let j=0;j<=20;j++){
      const q=j/20,d=r*(.9-.82*q),z=b+q*1.9;
      g.lineTo(X+d*Math.cos(z),Y+d*Math.sin(z));
     }
     g.strokeStyle=c+'ad';g.lineWidth=2;g.stroke();
     const d=r*(.9-.82*t),z=b+t*1.9;
     shard(g,X+d*Math.cos(z),Y+d*Math.sin(z),10,white,z);
    }
    rotor(X,Y,r*(1-.84*t),-p);flare(X,Y,22,p);return;
   }
   if(e.self){
    const R=travel?t:1;
    if(snake){
     for(let j=0;j<3;j++){
      const b=p*4+j*2.1;
      voltage(x-32*R,H+j*14,x+32*R,H+j*14,b,1);
      arc(x,H+8,35*R,b,b+1.46,2,c);
     }
    }else{
     rotor(x,H,33*R,p);seal(x,H,21*R,1,4,-p);
     for(let j=0;j<4;j++){
      const b=j*TAU/4;
      line(g,x+25*R*Math.cos(b),H+25*R*Math.sin(b),x+43*R*Math.cos(b),H+43*R*Math.sin(b),white,2);
     }
    }
    embers(x,y,38,16,82);return;
   }
   if(travel){
    const U=u+(X-u)*p,V=H+((m==='magnet'?Y:k)-H)*p;
    if(snake){
     voltage(u,H,U,V,0,1.3);
     if(m==='bolt')voltage(u,H,U,V,3,1);
    }else{
     for(let j=0;j<4;j++){
      const q=Math.max(0,p-j*.09);
      ring(g,u+(X-u)*q,H+((m==='magnet'?Y:k)-H)*q,8+j*3,c,2);
     }
     if(m==='silence')rotor(U,V,23,t*3);
    }
    flare(U,V,16,a);return;
   }
   if(snake){
    for(let j=0;j<4;j++)voltage(X,k,X+29*Math.cos(j*1.57+p),k+31*Math.sin(j*1.57+p),j,1);
    if(m==='bolt')for(let j=0;j<3;j++)shard(g,X+14*(j-1),k+32*t,12,c,Math.PI);
   }else{
    rotor(X,k,30*t,p);
    if(m==='silence')line(g,X-21*t,k+21*t,X+21*t,k-21*t,white,3);
   }
   sparks(X,k,29,12,a);return;
  }
  if(floor){
   if(m==='pressure')rotor(x,y,36*(cast?t:1),p*1.4);
   else if(m==='ward'&&impact)seal(X,Y,39*t,1,6);
   else if(impact)ring(g,X,Y,34*t,c,2);
   return;
  }
  if(cast){
   const B=m==='pressure'||m==='slam'?x:u;
   rotor(B,h,18*t,p*1.7);flare(B,h,6+12*t,a);
   if(!mad&&!hydraulic)for(const s of [-1,1])voltage(B+s*26,h-21,B,h,s,.9);
   if(mad)embers(B,h+20,19,10,38);
   return;
  }
  if(m==='slam'){
   const R=travel?r*t:r;
   ring(g,x,y,R,c,2);light(g,x,y,R,c,.38);
   for(let i=0;i<12;i++){
    const b=i*TAU/12;
    arc(x,y,R*.84,b,b+.39,4,white);
    let U=x,V=y;
    for(let j=1;j<=5;j++){
     const d=R*j*.19,q=b+(seed(6*i+j)-.5)*.28,B=x+d*Math.cos(q),D=y+d*Math.sin(q);
     line(g,U,V,B,D,'#381e16',6-j);line(g,U,V,B,D,c,3-j*.5);
     U=B;V=D;
    }
    shard(g,U,V,8*(travel?t:1-p),c,b);
   }
   return;
  }
  if(m==='pressure'){
   const R=travel?t:1;
   for(const s of [-1,1]){
    const U=x+s*31;
    for(let j=0;j<7;j++)if(j<7*R)line(g,U-4,y-9-j*8,U+4,y-9-j*8,j<5?c:'#ffae49',4);
    for(let j=0;j<6;j++)light(g,U+s*j*2,h-16-j*7,6+j,'#b6faff',.23*shine);
   }
   rotor(x,h-24,21*R,-p);flare(x,h-24,15*R);
   return;
  }
  if(m==='ward'&&impact){
   const R=42*t;
   for(let j=0;j<6;j++){
    const b=j*TAU/6+p*.5;
    line(g,X+R*Math.cos(b),k+R*Math.sin(b),X+R*Math.cos(b+TAU/6),k+R*Math.sin(b+TAU/6),c,2);
   }
   seal(X,k,R*.87,1,6,p*.5);light(g,X,k,54,c,.35);embers(X,Y,40,14,85);
   return;
  }
  if(mad){
   if(travel){
    const U=u+(X-u)*t,V=h+(k-h)*t+(m==='uppercut'?24:m==='stun'?-46:0)*shine;
    for(const s of [-1,1])line(g,u,h+s*7,U,V+s*7,c,3);
    if(m==='uppercut'||m==='stun'){
     const b=dir===1?0:Math.PI,z=(m==='uppercut'?1:-1)*dir;
     blade(X-dir*34,k,46,b+z*1.5,b+z*(1.5-2.7*t),10);
    }
    rotor(U,V,15,p*3);flare(U,V,16,a);
   }else{
    sparks(X,k,46,23,a);flare(X,k,30*(1-p),a);
    if(m==='stun')rotor(X,k,37*t,p);
    if(m==='uppercut')for(const s of [-1,1])line(g,X+s*9,k+21,X+s*18+dir*23*t,k-45*t,c,2);
   }
   return;
  }
  if(travel){
   const U=u+(X-u)*p,V=h+(k-h)*p-(m==='unbalance'?54*shine:0);
   if(hydraulic){
    const pierce=m==='pierce';
    for(const s of [-1,1]){
     g.beginPath();g.moveTo(u,h);
     for(let j=1;j<=24;j++){
      const q=p*j/24;
      g.lineTo(u+(X-u)*q,h+(k-h)*q-(m==='unbalance'?54*Math.sin(q*Math.PI):0)+s*(pierce?3:7)*Math.sin(q*24));
     }
     g.strokeStyle=c;g.lineWidth=pierce?3:2;g.stroke();
    }
    if(pierce)line(g,u,h,U,V,white,3);
    else ring(g,U,V,m==='water'?9:16,c,3);
    for(let j=0;j<10;j++)shard(g,U-dir*seed(j)*28,V+22*(seed(j+3)-.5),5,c,a+1.57);
   }else{
    voltage(u,h,U,V,0,1.6);
    if(m==='shock')for(const s of [-1,1])voltage(u,h+s*17,U,V,s*3,1.2);
    if(m==='ward')seal(U,V,16,1,6);
   }
   flare(U,V,17,a);
   return;
  }
  if(m==='unbalance'){
   ring(g,X,Y,r,c,2);light(g,X,Y,r,c,.45);
   for(let i=0;i<3;i++){
    const b=i*TAU/3+t*3;
    blade(X,Y,14+(r-15)*t,b,b+1.65,8);
    ring(g,X,Y,r*((i/3+p)%1),white,1);
   }
   return;
  }
  if(m==='siphon'){
   for(let i=0;i<3;i++){
    const q=Math.min(1,Math.max(0,p*1.4-i*.2));
    const U=X+(u-X)*q,V=k+(h-k)*q-26*Math.sin(q*Math.PI)*(i-1);
    voltage(U,V,u,h,i,.8);flare(U,V,12);
   }
   return;
  }
  if(m==='shock')for(let i=0;i<5;i++)voltage(X,k,X+38*Math.cos(i*1.26+p),k+43*Math.sin(i*1.26+p),i,1);
  if(m==='pierce')line(g,X-dir*25,k,X+dir*37*t,k,c,4);
  sparks(X,k,36,16,a);flare(X,k,22*(1-p),a);
 }
 function veyrath(){
  const {forestType:kind,forestMove:m}=e;
  const bird=kind==='ashVulture',boar=kind==='ironBoar',boss=kind==='vaulden';
  const dir=X===x?e.forestFacing:Math.sign(X-x),h=y-(bird?62:boar?24:42),k=Y-36;
  const u=x+dir*21;
  if(m==='command'&&!cast)return mawles();
  if(e.phase==='transit'){
   const U=x+(X-x)*p,V=y+(Y-y)*p;
   if(floor){ring(g,U,V,9+12*shine,c,1);return;}
   const H=V-(bird?62+42*shine:22);
   if(bird)wings(U,H,.73*shine);
   for(let i=0;i<13;i++){
    const q=Math.max(0,p-seed(i)*.45);
    shard(g,x+(X-x)*q,y+(Y-y)*q-(bird?55+42*Math.sin(q*Math.PI):14)+32*(seed(i+4)-.5),9*shine,c,a+1.57);
   }
   return;
  }
  if(floor){
   if(e.self)seal(x,y,37*(cast?t:1),1,8);
   else if(impact)ring(g,X,Y,40*t,c,2);
   else if(travel&&boar)line(g,x,y,x+(X-x)*p,y+(Y-y)*p,c+'88',4);
   return;
  }
  if(cast){
   flare(u,h,6+13*t,a);embers(u,h+18,19,9,36);
   if(m==='command'||m==='watch'||m==='ward')seal(x,h-26,20*t,1,6);
   return;
  }
  if(m==='dust'){
   const R=e.range*S,b=e.angle/2,q=travel?t:1;
   g.translate(x,y);g.rotate(a);
   g.beginPath();g.moveTo(0,0);g.arc(0,0,R*q,-b,b);g.closePath();g.fillStyle=c+'42';g.fill();
   arc(0,0,R*q,-b,b,2,c);
   for(let i=0;i<43;i++){
    const theta=(seed(i)-.5)*e.angle,d=q*R*(.2+.77*seed(i+11));
    const U=d*Math.cos(theta),V=d*Math.sin(theta);
    if(i%4)light(g,U,V,15,c,.24);else shard(g,U,V,8,white,theta+p*3);
   }
   return;
  }
  if(m==='jet'||m==='lance'){
   const L=e.range*S*(travel?t:1),w=e.width*S/2;
   g.translate(x,y);g.rotate(a);
   g.fillStyle=c+'44';g.fillRect(0,-w,L,w*2);
   for(const s of [-1,1]){
    line(g,0,s*w,L,s*w,c,1.4);
    for(let j=0;j<3;j++){
     g.beginPath();g.moveTo(0,0);
     for(let i=1;i<=32;i++){
      const q=i/32;
      g.lineTo(q*L,s*w*Math.sin(q*Math.PI)*(.48+.44*Math.sin(q*(boss?8:19)+j-p*9)));
     }
     g.strokeStyle=j===0?white:c;g.lineWidth=j===0?2:4;g.stroke();
    }
    if(boss)line(g,L*.82,s*w*.68,L,0,'#ffe093',3);
   }
   flare(L,0,21);sparks(L,0,23,9,a);
   return;
  }
  if(m==='burst'||m==='pool'||m==='sweep'){
   if(travel){
    const U=x+(X-x)*p,V=h+(Y-h)*p-39*shine;
    if(m==='sweep')blade(x,h,46,a-1.8+p,a+.4+p,8);
    else {flare(U,V,17,p*4);ring(g,U,V,11,c,2);}
    return;
   }
   light(g,X,Y,r,c,.47);ring(g,X,Y,r,c,2);
   if(m==='sweep'){
    seal(X,Y,r*t,1,8);
    for(let i=0;i<4;i++)blade(X,Y,r*.72,t*2+i*1.57,t*2+i*1.57+1.3,6);
   }else{
    for(let j=0;j<3;j++)ring(g,X,Y,r*((p+j/3)%1),white,1.4);
    for(let i=0;i<16;i++){
     const b=i*TAU/16+(boss?0:t*2),d=r*(.6+.36*seed(i))*t;
     if(boss)line(g,X,Y,X+d*Math.cos(b),Y+d*Math.sin(b),c,3);
     shard(g,X+d*Math.cos(b),Y+d*Math.sin(b),10,c,b+(boss?1.57:0));
    }
   }
   return;
  }
  if(e.self){
   const R=travel?t:1;
   if(m==='wings')wings(x,h,R);
   else if(m==='bristle'){
    for(let j=-5;j<=5;j++)shard(g,x+j*6,h-12-(26-j*j*.65)*R,17*R,c,j*.17);
   }else{
    const U=m==='watch'?u:x;
    seal(U,h,39*R,m==='watch'?1.25:1,6);
    if(m==='ward')light(g,U,h,55*R,c,.35);
    else for(const s of [-1,1])line(g,U,h+23*R,U+19*s*R,h-13*R,white,3);
   }
   embers(x,y,40,17,85);
   return;
  }
  if(travel){
   const U=u+(X-u)*t,V=h+(k-h)*t;
   if(m==='bolt'){
    for(let j=0;j<9;j++)light(g,U-(X-u)*j*.032,V-(k-h)*j*.032,14-j,c,.52);
    ring(g,U,V,10,c,2);shard(g,U,V,13,white,p*5);
   }else if(m==='thrust'||m==='peck'){
    line(g,u,h,U,V,c,7);line(g,u,h,U,V,white,2);
    if(boss)for(let j=0;j<5;j++)ring(g,u+(U-u)*j/5,h+(V-h)*j/5,5+j,c,1);
   }else if(m==='shove'||m==='charge'){
    for(let j=0;j<3;j++)blade(U-dir*(25+j*10),V,28,a-.96,a+.96,5);
   }else{
    for(const s of [-1,1]){
     const l=m==='gore'?29*(1-2*t):s*(1-t)*23;
     blade(U-dir*19,V+l+s*5,24,a-1.15,a+1.15,5);
    }
   }
   flare(U,V,13,a);
  }else{
   flare(X,k,27*shine,a);sparks(X,k,47,17,a);
   if(m==='gore'||m==='dive')for(let j=-1;j<=1;j++)line(g,X-22*dir+j*10,k+24,X+22*dir+j*10,k-24,c,3);
   if(m==='bolt'||boss)ring(g,X,k,31*t,c,2);
  }
 }
 if(e.forestMove){
  if(Object.hasOwn(westPalette,e.forestType))west();
  else if(Object.hasOwn(tombPalette,e.forestType))tomb();
  else if(Object.hasOwn(factoryPalette,e.forestType)||Object.hasOwn(depthsPalette,e.forestType)||Object.hasOwn(controlPalette,e.forestType))factory();
  else if(Object.hasOwn(veyrathPalette,e.forestType))veyrath();
  else if(Object.hasOwn(beastValePalette,e.forestType))beastVale();
  else if(Object.hasOwn(cavePalette,e.forestType))cave();
  else if(Object.hasOwn(mawlesPalette,e.forestType))mawles();
  else if(e.forestType==='frontierArcher')irrawa();
  else if(Object.hasOwn(frontierPalette,e.forestType))frontier();
  else if(Object.hasOwn(bolspockPalette,e.forestType))bolspock();
  else if(Object.hasOwn(swampPalette,e.forestType))taxorr();
  else irrawa();
  g.restore();return true;
 }
 function iron(){
  const dance=id==='dance',crash=id==='crash',cone=id==='suppress',fate=id==='fate';
  const ward=['guard','blessing','line','vanguard','steadfast','sovereign','mastery'].includes(id);
  const high=y-43,low=Y-(id==='hamstring'?14:42);
  function rays(u,v,R,count){
   for(let i=0;i<count;i++){
    const b=TAU*(i+seed(i)*.45)/count,L=(.48+.52*seed(i+1))*R;
    const dx=L*Math.cos(b),dy=L*Math.sin(b);
    line(g,u+dx*t*.5,v+dy*t*.5,u+dx*t,v+dy*t,c+'aa',2);
    shard(g,u+dx*t,v+dy*t,3+5*shine,white,b+Math.PI/2);
   }
  }
  function aegis(u,v,height){
   g.save();g.translate(u,v);g.scale(height,height);
   g.beginPath();g.moveTo(0,-22);g.lineTo(19,-15);g.lineTo(16,7);
   g.lineTo(0,22);g.lineTo(-16,7);g.lineTo(-19,-15);g.closePath();
   g.fillStyle=c+'48';g.fill();g.lineWidth=2;g.strokeStyle=white;g.stroke();
   for(const side of [-1,1])for(let i=0;i<3;i++){
    const b=side*(18+i*5);
    line(g,b,-9+i*6,b+side*(21-4*i),-19+i*7,c,4-i);
   }
   shard(g,0,0,15,white);flare(0,-5,10);g.restore();
  }
  if(floor){
   if(cast)seal(x,y,11+16*t,1,8);
   if(impact){
    if(ward||id==='dominion')seal(X,Y,(id==='sovereign'?60:35)*t,1,8);
    else shatter(X,Y,fate?52:29);
   }
   return;
  }
  if(cast){
   light(g,x,high,55,c,.8);embers(x,y,30,15,75);
   if(ward)seal(x,high,26*t,1,6);
   else{blade(x,high,37,-2.7,-2.7+1.9*p,5);flare(x+28*Math.cos(-2.7+1.9*p),high+28*Math.sin(-2.7+1.9*p),10);}
   return;
  }
  if(e.phase==='transit'){
   const u=x+(X-x)*p,v=y+(Y-y)*p;
   if(crash){seal(u,v,13+9*shine,1,6);embers(u,v,16,9,23);}
   else{blade(u,v-40-42*shine,39,-2.5+p,-1+p,6);embers(u,v-40*shine,13,10,26);}
   return;
  }
  if(dance){
   const R=r*(travel?.27+.73*t:1);
   seal(x,y,R,1,12);
   for(let i=0;i<3;i++){
    const b=TAU*(i/3+p*.86);
    blade(x,y,R*.94,b,b+1.8,12);flare(x+R*.9*Math.cos(b+1.8),y+R*.9*Math.sin(b+1.8),13);
   }
   if(impact){shatter(x,y,R*.7);rays(x,y,R,24);}
   return;
  }
  if(cone){
   const R=(e.length||e.range)*S,H=e.angle/2;
   g.save();g.translate(x,y);g.rotate(a);
   g.beginPath();g.moveTo(0,0);g.arc(0,0,R,-H,H);g.closePath();g.fillStyle=c+'32';g.fill();
   for(let j=-2;j<=2;j++){
    const b=H*j/2;
    const L=R*(travel?t:1-p*.74);
    line(g,0,0,L*Math.cos(b),L*Math.sin(b),c,1.3);
    for(let k=1;k<=8;k++){
     const q=L*k/8;
     g.beginPath();g.ellipse(q*Math.cos(b),q*Math.sin(b),6,k%2?2:4,b,0,TAU);
     g.strokeStyle=k%2?white:c;g.lineWidth=1.5;g.stroke();
    }
   }
   arc(0,0,R,-H,H,2,white);g.restore();return;
  }
  if(crash){
   if(travel){seal(X,Y,r*.95,1,8);ring(g,X,Y,r*(1-p),c,2);return;}
   shatter(X,Y,r);rays(X,Y,r,19);seal(X,Y,r*t,1,12);
   for(let j=0;j<4;j++)blade(X,Y,12+(r-12)*t,j*Math.PI/2+p,j*Math.PI/2+p+1.35,10);
   flare(X,Y,48*shine);return;
  }
  if(ward){
   if(travel){
    for(const side of [-1,1]){
     const u=x+(X-x)*p,v=high+(low-high)*p+side*18*shine;
     flare(u,v,10);embers(u,v,11,7,17);
    }
    return;
   }
   if(id==='blessing'||id==='mastery'){
    star(g,X,low-20,24*shine,c,8);flare(X,low-20,15);
    for(const s of [-1,1])blade(X,low,30,s*1.57+p,s*1.57+p+2.1,4);
   }else if(id==='sovereign'){
    for(let j=-2;j<=2;j++)shard(g,X+j*11,low-24-20*t+Math.abs(j)*4,18-Math.abs(j)*3,white,j*.22);
    aegis(X,low,.92*t);
   }else if(id==='line'){
    for(let j=-1;j<=1;j++)aegis(X+j*31,low+Math.abs(j)*7,(j?.41:.75)*t);
   }else aegis(X,low,(id==='guard'?1.22:.91)*t);
   embers(X,Y,32,18,82);return;
  }
  if(id==='dominion'){
   for(let j=0;j<3;j++)blade(X,low,48-29*t,j*TAU/3-p,j*TAU/3-p+1.8,6);
   star(g,X,low,18*shine,c,6);return;
  }
  if(travel){
   const u=x+(X-x)*t,v=high+(low-high)*t;
   const b=a+(id==='hamstring'?-.4:fate?-2.1:-1.55)+p*2.3;
   blade(u,v,fate?52:34,b-1.9,b,fate?11:8);flare(u+30*Math.cos(b),v+30*Math.sin(b),12);
   return;
  }
  if(fate){
   line(g,X,Y-124,X,Y,c+'65',19);line(g,X,Y-124,X,Y,white,4);
   for(const s of [-1,1])blade(X,low,38,s*1.57+p,s*1.57+p+2.4,8);
  }else if(id==='disarm'){
   for(const s of [-1,1])line(g,X-30,low+30*s,X+30,low-30*s,c,5);
  }else if(id==='hamstring')blade(X,low,28,0,5,5);
  rays(X,low,fate?64:40,13);flare(X,low,25*shine);embers(X,low,24,14,34);
 }
 if(e.ironId){iron();g.restore();return true;}
 if(e.somnusId){somnus();g.restore();return true;}
 if(e.talosId){talos();g.restore();return true;}
 if(e.ravenId){raven();g.restore();return true;}
 if(e.robinId){crimson();g.restore();return true;}
 function tide(){
  const h=y-41,k=Y-41,sea='#39ccff',wind='#8fffe0',pearl='#eeffff';
  function drop(u,v,size,b,tint){
   g.save();g.translate(u,v);g.rotate(b);g.scale(size,size);
   g.beginPath();g.moveTo(0,-1.5);g.bezierCurveTo(-.12,-.83,-.89,-.41,-.72,.36);
   g.bezierCurveTo(-.58,1.22,.58,1.22,.72,.36);g.bezierCurveTo(.89,-.41,.12,-.83,0,-1.5);
   g.fillStyle=tint;g.fill();ellipse(g,-.24,.29,.16,.29,pearl);g.restore();
  }
  function spray(u,v,R,n){
   for(let i=0;i<n;i++){
    const b=seed(i)*TAU,d=R*t*(.5+.5*seed(i+3));
    drop(u+Math.cos(b)*d,v+Math.sin(b)*d*.62-26*shine+9*p,1+5*seed(i+6)*(1-p),b-1.57,i%3?c:pearl);
   }
  }
  function lotus(u,v,R,n){
   for(let j=0;j<n;j++){
    const b=j*TAU/n+p*.65;
    drop(u+Math.cos(b)*R*.5,v+Math.sin(b)*R*.5,R*.31,b+Math.PI/2,j%2?c:wind);
   }
   flare(u,v,R*.6,p);
  }
  function surf(u,v,R,n){
   for(let j=0;j<n;j++){
    const b=j*TAU/n+p*2.4;
    blade(u,v,R,b,b+TAU/n*.86,R*.16);
    arc(u,v,R*.68,b+.21,b+TAU/n,1,pearl);
   }
  }
  if(floor){
   if(e.phase==='transit'){
    for(let i=0;i<4;i++){
     const f=Math.max(0,p-i*.09);
     ring(g,x+(X-x)*f,y+(Y-y)*f,10+i*5,i%2?wind:sea,1.7);
    }
   }else if(cast)ring(g,x,y,27-11*p,c,2);
   else if(impact&&id!=='mark'){
    g.globalAlpha*=1-p;
    ring(g,X,Y,11+34*t,c,2);ring(g,X,Y,7+28*t,pearl,1);
    if(id==='rebirth'||id==='harmony'||id==='wave')lotus(X,Y,42*t,10);
   }
   return;
  }
  if(cast){
   light(g,x,h,39,c);
   for(let j=0;j<6;j++){
    const b=j*TAU/6+p*2,d=39-27*p;
    drop(x+d*Math.cos(b),h+d*Math.sin(b),5,b+Math.PI/2,j%2?c:pearl);
   }
   flare(x,h,8+13*p,a);return;
  }
  if(id==='reflux'){
   const L=e.range*S,w=e.width*S;
   if(L<.1)return;
   g.save();g.translate(x,y);g.rotate(a);
   g.beginPath();g.rect(0,-w/2,L,w);g.clip();
   const back=p>=.5,f=back?2-2*p:2*p,u=L*f,dir=back?-1:1;
   if(travel){
    const tint=back?wind:sea;
    g.fillStyle=tint+'38';g.fillRect(back?u:0,-w/2,back?L-u:u,w);
    for(let j=-3;j<=3;j++){
     g.beginPath();
     for(let i=0;i<=24;i++){
      const q=i/24;g.lineTo(u-dir*L*.7*q,j*q*w*.15+Math.sin(9*q+p*TAU+j)*4);
     }
     g.lineWidth=j===0?6:1.6;g.strokeStyle=j%2?tint:pearl;g.stroke();
    }
    light(g,u,0,w,tint);shard(g,u,0,26,tint,dir*Math.PI/2);shard(g,u,0,18,pearl,dir*Math.PI/2);
    for(let j=0;j<16;j++)drop(u-dir*seed(j)*45,(seed(j+5)-.5)*w,1+seed(j+4)*3,dir*1.57,pearl);
   }else{
    g.globalAlpha*=1-p;
    for(let i=0;i<10;i++)ring(g,L*seed(i),0,6+18*t,i%2?wind:sea,1.5);
   }
   g.restore();return;
  }
  if(id==='tidewind'){
   const R=(e.length||e.range)*S,b=e.angle/2;
   g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(0,0);g.arc(0,0,R,-b,b);g.closePath();g.clip();
   light(g,R*.6,0,R,wind);
   for(let j=0;j<4;j++){
    const d=R*(.97-j*.19)*(travel?.1+.9*t:1);
    blade(0,0,d,j%2?b:-b,j%2?-b:b,d*.13);
    for(let i=0;i<10;i++){
     const theta=(seed(i+j*3)*2-1)*b;
     drop(d*Math.cos(theta),d*Math.sin(theta),3,theta+1.57,j%2?sea:pearl);
    }
   }
   g.restore();return;
  }
  if(travel||e.phase==='transit'){
   const u=x+(X-x)*p,v=h+(k-h)*p;
   if(['accord','mark-shield','rebirth','concord','step'].includes(id)){
    for(const side of [-1,1]){
     const tint=side>0?wind:sea;
     for(let j=0;j<20;j++){
      const f=Math.max(0,p-j*.018),d=side*Math.sin(f*Math.PI)*24*Math.cos(f*TAU);
      ellipse(g,x+(X-x)*f,h+(k-h)*f+d,6-j*.25,4-j*.17,tint+'b5');
     }
    }
    flare(u,v,19,p*4);return;
   }
   if(id==='inscribe'){
    ring(g,X,k,44-25*p,c,2);drop(X,k-32*(1-p),12*p,0,c);
    line(g,x,h,X,k,c+'99',2);return;
   }
   const sign=id==='wind'||id==='undertow'?-1:1;
   const count=id==='attack'?1:id==='wind'?3:2;
   for(let j=0;j<count;j++){
    const f=clamp(p*1.45-j*.19),b=a+sign*(f*3.65-1.9)+j*.38;
    blade(x+(X-x)*f,h+(k-h)*f,26+7*j,b-sign*2.3,b,id==='edge'?13:7);
   }
   if(id==='twin')flare(u,v,20,a);
   return;
  }
  light(g,X,k,44,c);
  if(id==='mark'){
   ring(g,X,k,28-12*t,c,2);drop(X,k,11,0,c);
  }else if(id==='burst'||id==='inscribe'){
   spray(X,k,57,20);flare(X,k,36*shine,p);ring(g,X,k,10+33*t,pearl,1.6);
  }else if(id==='rebirth'){
   if(e.revive)wings(X,k,.96*shine);
   lotus(X,k-19*t,26,8);embers(X,k+20,35,18,73);
  }else if(id==='accord'||id==='concord'){
   for(const side of [-1,1]){
    const b=p*3+side*Math.PI/2;
    blade(X,k,30,b,b+2.65,10);
    drop(X+17*Math.cos(b),k+17*Math.sin(b),7,b,side>0?wind:sea);
   }
  }else if(id==='return'||id==='step'){
   for(let i=0;i<3;i++)blade(X,k+28-i*13,27+i*5,p*3+i,p*3+i+3.8,6);
   spray(X,Y,39,9);
  }else if(id==='harmony'||id==='wave'){
   surf(X,k,24+13*t,id==='wave'?4:2);lotus(X,k,16,6);
  }else if(id==='undertow'){
   surf(X,k,46-25*t,3);drop(X,k+22*t,9,Math.PI,c);
  }else if(id==='edge'||id==='twin'||id==='twin-second'){
   const b=a+(id==='twin-second'?-1:1)*.86;
   for(const side of [-1,1])flare(X+side*30*t*Math.cos(b),k+side*30*t*Math.sin(b),26,b);
   line(g,X-39*Math.cos(b),k-39*Math.sin(b),X+39*Math.cos(b),k+39*Math.sin(b),pearl,3);
   spray(X,k,41,10);
  }else{
   if(id==='wind')surf(X,k,32,3);
   else if(id==='tide')blade(X,k,36,a-2+p,a+1.8+p,13);
   flare(X,k,21,a+.78);spray(X,k,35,10);
  }
 }
 if(e.tideId){tide();g.restore();return true;}
 function lion(){
  const h=y-40,k=Y-40,silver='#e6faff',gold='#ffcf68',violet='#bb93ff';
  const length=Math.hypot(X-x,Y-y);
  function crest(u,v,z){
   g.save();g.translate(u,v);g.scale(z,z);
   for(const side of [-1,1]){
    g.save();g.scale(side,1);
    for(let j=0;j<7;j++){
     const angle=-1.3+j*.46;
     shard(g,Math.cos(angle)*23,Math.sin(angle)*23,j===6?19:13,j%2?c:gold,angle+Math.PI/2);
    }
    g.beginPath();g.moveTo(0,-19);g.lineTo(19,-14);g.lineTo(13,6);g.lineTo(6,18);g.lineTo(-.5,22);
    g.lineTo(-.5,-19);g.fillStyle='#402539';g.fill();
    line(g,side*.5,-16,13,-11,gold,2);
    line(g,4,-3,13,-7,white,3);line(g,4,-3,6,6,gold,1.7);
    line(g,0,12,7,14,white,1.6);g.restore();
   }
   shard(g,0,-14,8,white);shard(g,0,8,5,gold);g.restore();
  }
  function strip(){
   const w=e.width*S,L=length;
   if(L<.01)return;
   g.save();g.translate(x,y);g.rotate(a);
   g.beginPath();g.rect(0,-w/2,L,w);g.clip();
   g.fillStyle=c+'35';g.fillRect(0,-w/2,L,w);
   for(const side of [-1,1]){
    line(g,0,side*w*.47,L,side*w*.47,c,2);
    for(let i=0;i<15;i++){
     const f=(i/15+p)%1,d=side*w*.34*Math.sin(f*TAU*2);
     const u=L*(side>0||id==='sworddash'?f:1-f);
     shard(g,u,d,4+seed(i)*7,i%3?c:white,Math.PI/2);
    }
   }
   const u=id==='sworddash'?L*t:L/2;
   line(g,0,0,L,0,c,9*shine+.3);line(g,0,0,L,0,white,2);
   flare(u,0,27*shine,0);g.restore();
  }
  if(floor){
   if(cast)seal(x,y,14+p*13,1,6);
   if(impact&&id!=='bloodlion'){
    for(let j=0;j<3;j++)arc(X,Y,13+t*24,j*TAU/3+p,j*TAU/3+p+1.6,2,c);
   }
   return;
  }
  if(cast){
   light(g,x,h,38,c);flare(x,h,10+10*p,p*1.3);
   for(let j=0;j<6;j++){
    const b=j*TAU/6+p,d=44-28*p;
    shard(g,x+Math.cos(b)*d,h+Math.sin(b)*d,8,j%2?c:white,b-Math.PI/2);
   }
   return;
  }
  if(id==='pincer'||id==='aegis'){
   const R=e.radius*S*(travel?.4+.6*t:1);
   if(id==='pincer'&&travel)ring(g,x,y,e.radius*S,c+'a8',1.5);
   g.save();g.translate(X,Y);g.beginPath();g.arc(0,0,R,0,TAU);g.clip();
   light(g,0,0,R,c);seal(0,0,R,1,16);
   if(id==='pincer'){
    const sign=e.fromSword?-1:1;
    for(let j=0;j<3;j++){
     const b=sign*(j*TAU/3+p*4);
     blade(0,0,R*.86,b,b+sign*1.93,R*.19);
    }
   }else{
    for(let i=0;i<8;i++){g.rotate(TAU/8);shard(g,0,-R*.67,14,i%2?silver:c);}
   }
   g.restore();return;
  }
  if(id==='liondance'){
   const R=(e.length||e.range)*S,half=e.angle/2;
   g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(0,0);
   g.arc(0,0,R,-half,half);g.closePath();g.clip();
   light(g,R*.55,0,R,c);
   for(let j=0;j<4;j++){
    const f=travel?clamp(p*1.65-j*.16):1;
    if(f<=0)continue;
    const radius=R*(.97-j*.19),b=j%2?half:-half;
    blade(0,0,radius,b,b*(1-2*f),11);
    if(impact)line(g,0,0,R,Math.tan(half*(j/1.5-1))*R,c,2);
   }
   if(impact)crest(R*.62,0,.76*shine);
   g.restore();return;
  }
  if(id==='confluence'||id==='sworddash'){strip();return;}
  if(id==='thread'){
   for(const side of [-1,1]){
    const u=side===1?X:x,v=side===1?Y:y;
    line(g,u,v,u+((X+x)/2-u)*(1-t),v+((Y+y)/2-v)*(1-t),c,3);
    sparks(u,v,25,7);
   }
   flare((X+x)/2,(Y+y)/2,22*shine,a);return;
  }
  if(travel){
   if(e.swordRecall){
    const f=p*p*(3-2*p);
    for(let j=0;j<10;j++){
     const q=Math.max(0,f-j*.035);
     shard(g,x+(X-x)*q,h+(k-h)*q,(11-j)*shine,j%2?silver:violet,a+Math.PI/2);
    }
    flare(x+(X-x)*f,h+(k-h)*f,16*shine,a);return;
   }
   if(id==='lionfist'||id==='goldmane'){
    crest(x,h-18*p,.38+.52*t);embers(x,h,32,13,40);return;
   }
   if(id==='force'){
    const f=e.pull?1-p:p,u=x+(X-x)*f,v=h+(k-h)*f;
    for(let j=0;j<3;j++){
     const b=a+(e.pull?Math.PI:0);
     arc(u,v,8+j*9,b-1.1,b+1.1,3,j===1?white:c);
    }
    line(g,x,h,X,k,c+'88',2);flare(u,v,16*shine,a);return;
   }
   if(id==='swap'){
    for(const side of [-1,1]){
     const f=side>0?p:1-p,u=x+(X-x)*f,v=h+(k-h)*f+side*shine*29;
     blade(u,v,21,a+side*p*4,a+side*p*4+3,7);
     flare(u,v,18,p);
    }
    return;
   }
   const count=id==='echo'?3:id==='bloodslash'?2:1;
   for(let j=0;j<count;j++){
    const f=clamp(p*1.6-j*.26),sign=j%2?-1:1;
    blade(x+(X-x)*f,h+(k-h)*f,30+6*j,a-sign*1.65,a+sign*(f*3.8-1.65),id==='bloodslash'?14:8);
   }
   return;
  }
  if(id==='goldmane'||id==='lionfist'||id==='pride'||id==='bloodlion'){
   if(id==='goldmane')wings(X,k,.86*shine);
   if(id==='pride')for(let i=-2;i<=2;i++)shard(g,X+i*14,k-42*t+Math.abs(i)*7,15,gold,i*.28);
   crest(X,k-(id==='pride'?20*t:0),shine*(id==='bloodlion'?.85:1.12));
  }else if(id==='force'){
   for(let j=0;j<3;j++)ring(g,X,k,8+12*j+(e.pull?1-t:t)*15,c,2);
  }else if(id==='swap')seal(X,k,37*t,1,8);
  else if(id==='echo'||id==='bloodslash'){
   for(const side of [-1,1])blade(X,k,36+7*t,a+side*p,a+side*(p+2.6),8);
  }else flare(X,k,24,a+.7);
  sparks(X,k,id==='attack'?23:42,12,a);
 }
 if(e.lionId){lion();g.restore();return true;}
 function bard(){
  const h=y-42,k=Y-(e.area?0:42),gold='#ffcf74';
  function note(u,v,size,angle,tint){
   g.save();g.translate(u,v);g.rotate(angle);g.scale(size,size);
   ellipse(g,-2,4,4.8,3.1,tint);line(g,2,4,2,-9,tint,1.9);
   g.beginPath();g.moveTo(2,-10);g.quadraticCurveTo(11,-6,8,0);
   g.quadraticCurveTo(7,-4,2,-5);g.fillStyle=tint;g.fill();g.restore();
  }
  // The lyre is played upright. The staff and its moving notes lie on the floor.
  function lyre(u,v,z){
   g.save();g.translate(u,v);g.scale(z,z);
   for(let j=-2;j<=2;j++)line(g,4*j,-11,4*j+2*Math.sin(p*19+j),13-Math.abs(j)*2,white,1);
   for(const sign of [-1,1]){
    g.save();g.scale(sign,1);
    g.beginPath();g.moveTo(0,16);g.bezierCurveTo(26,10,4,-7,17,-18);
    g.quadraticCurveTo(7,-18,11,-1);g.quadraticCurveTo(14,8,0,11);
    g.fillStyle=gold;g.fill();g.strokeStyle=white;g.lineWidth=1;g.stroke();
    flare(16,-17,6,p);g.restore();
   }
   line(g,-14,-11,14,-11,gold,3);shard(g,0,15,7,c);g.restore();
  }
  function staff(u,v,R,count,spin){
   for(let j=0;j<5;j++)ring(g,u,v,R*(.74+j*.065),j===4?gold:c+'99',j===4?1.7:.9);
   for(let j=0;j<count;j++){
    const b=j*TAU/count+spin,d=R*(.77+.063*(j%4));
    note(u+d*Math.cos(b),v+d*Math.sin(b),.84,.22*Math.sin(b),j%2?white:gold);
   }
  }
  if(e.songTail&&!floor){
   // Notes drift out on the 150 ms subdivisions of the lute cadence.
   for(let j=0;j<7;j++){
    const q=(p-j*.1)/.4;
    if(q<=0||q>=1)continue;
    const b=j*2.4+.55*q,accent=j%3===0;
    const dx=e.area?r*(.25+.55*q):17+21*q;
    const u=X+Math.cos(b)*dx,v=k+(e.area?Math.sin(b)*dx:-55*q);
    g.save();g.globalAlpha*=Math.sin(Math.PI*q);
    light(g,u,v,accent?18:10,gold);
    note(u,v,(accent?1.25:.83)*(1-.33*q),.35*Math.sin(b+3*q),accent?gold:white);
    g.restore();
   }
   g.globalAlpha*=1-.64*p;
  }
  if(floor){
   if(cast)seal(x,y,16+13*p,1,6);
   if(impact){
    g.globalAlpha*=1-p;
    if(id==='guidance'||id==='harmony'||id==='coda')seal(X,Y,20+26*t,1,8);
    else if(id!=='echo')ring(g,X,Y,12+25*t,c,2);
   }
   return;
  }
  if(cast){
   light(g,x,h,47,c);
   for(let j=-2;j<=2;j++){
    const d=22*j*p;note(x+d,h-34*p+Math.abs(d)*.46,.45+p*.5,j*.25,j%2?c:gold);
   }
   if(e.area||id==='coda')lyre(x,h-27*p,.35+.55*p);
   else flare(x+14,h,7+14*p,p);
   return;
  }
  if(travel){
   const duet=id==='duet',rise=e.area?64:id==='attack'?14:35;
   const path=(f,j)=>[x+(X-x)*f,h+(k-h)*f-Math.sin(Math.PI*f)*rise+
     j*(duet?15:5)*Math.sin(Math.PI*f)*Math.cos(TAU*f)];
   for(let j=-2;j<=2;j++){
    g.beginPath();
    for(let i=0;i<=18;i++){
     const f=Math.max(0,p-.51+.51*i/18);
     g.lineTo(...path(f,j));
    }
    g.strokeStyle=j===0?white:j%2?c:gold+'a6';g.lineWidth=j===0?2.6:1;g.stroke();
   }
   for(let i=1;i<5;i++)note(...path(Math.max(0,p-i*.095),i%3-1),1-i*.12,.35,i%2?gold:c);
   const [u,v]=path(p,0);
   light(g,u,v,27,c);
   if(id==='resonance')for(let j=0;j<3;j++)arc(u,v,12+6*j,a-.94,a+.94,2,c);
   if(duet)for(const j of [-2,2])note(...path(p,j),1.22,.2,j<0?gold:c);
   else if(id==='attack')flare(u,v,16,a);
   else note(u,v,1.4,.26,white);
   return;
  }
  if(e.area){
   const R=r*(.45+.55*Math.min(1,t*1.65));
   light(g,X,Y,R,c,.68);staff(X,Y,R,id==='concerto'?16:10,p*(id==='tuning'?-1:1));
   g.save();g.beginPath();g.arc(X,Y,R,0,TAU);g.clip();
   if(id==='dissonance'){
    for(let i=0;i<16;i++){
     const b=i*TAU/16,reach=R*(.55+.4*seed(i));
     shard(g,X+Math.cos(b)*reach,Y+Math.sin(b)*reach,18*shine,i%2?white:c,b+Math.PI/2);
    }
    ring(g,X,Y,R*t,white,2);
   }else if(id==='concerto'){
    for(let j=0;j<8;j++){
     const b=j*TAU/8+p;
     arc(X+Math.cos(b)*R*.32,Y+Math.sin(b)*R*.32,R*.34,0,TAU,1.4,j%2?gold:c);
    }
    lyre(X,Y,1.5*shine);
   }else{
    for(let j=0;j<6;j++)blade(X,Y,R*.61,j*TAU/6-p,j*TAU/6-p+.88,6);
    seal(X,Y,R*.37,1,6);
   }
   g.restore();return;
  }
  light(g,X,k,48,c);
  if(id==='attack'||id==='resonance'){
   for(let j=0;j<3;j++)ring(g,X,k,7+(t+j*.24)*(id==='attack'?17:29),j===1?white:c,2);
   sparks(X,k,43,11,a);
   if(id==='resonance')note(X,k,1.6,-.25,white);
  }else if(id==='echo'){
   for(let j=0;j<4;j++)note(X+Math.cos(j*1.6+p)*26,k-8-52*p,1-p*.65,.24,j%2?c:gold);
  }else if(id==='delay'){
   g.save();g.translate(X,k);g.rotate(e.triggered?p*Math.PI:0);
   ring(g,0,0,26,c);line(g,-11,-16,11,-16,white,3);line(g,-11,16,11,16,white,3);
   line(g,-10,-15,10,15,gold,2);line(g,10,-15,-10,15,gold,2);shard(g,0,0,8,c);g.restore();
  }else if(id==='coda'||id==='courage'){
   const rescue=id==='coda'&&e.triggered;
   wings(X,k,(rescue?1.18:.72)*shine);
   if(id==='coda')seal(X,k,24+14*t,1,10);
   else shard(g,X,k-27*t,17,white);
   flare(X,k,rescue?47:19,p);
  }else if(id==='shelter'||id==='lifeline'){
   for(let i=0;i<3;i++)arc(X,k,29+7*i,p*4+i*2,p*4+i*2+3,2,i===1?white:c);
   if(id==='shelter')seal(X,k,25,1,6);
   else for(const side of [-1,1])note(X+side*10,k,1.25,side*.45,gold);
  }else if(id==='serenity'){
   for(let j=0;j<7;j++){
    const b=j*TAU/7+p;
    shard(g,X+Math.cos(b)*25*t,k+Math.sin(b)*25*t,16*shine,c,b+Math.PI/2);
   }
   flare(X,k,24);
  }else if(id==='guidance'){
   for(let j=0;j<3;j++)blade(X,k,23+9*j,j*2+p,j*2+p+2,6);
  }else if(id==='duet'){
   for(const sign of [-1,1]){ring(g,X+sign*13,k,21,sign>0?c:gold,2);note(X+sign*15,k,1.4,sign*.3,white);}
  }else if(id==='harmony')lyre(X,k-30*t,1.2);
  else staff(X,k,25+15*t,6,p);
  embers(X,k+15,32,11,56);
 }
 if(e.songId){bard();g.restore();return true;}
 function outlaw(){
  const h=y-41,k=Y-(e.anchorGround?3:40),dir=X<x?-1:1;
  const transit=e.phase==='transit',rope=id==='hook'||transit&&id==='escape';
  const bet=id==='challenge'||id==='taunt',counter=id==='riposte',self=X===x&&Y===y;
  function coin(u,v,R,spin){
   g.save();g.translate(u,v);g.scale(.24+.76*Math.abs(Math.cos(spin)),1);
   ellipse(g,0,0,R,R,'#693c20');ring(g,0,0,R,'#ffd477',2);ring(g,0,0,R*.76,white,1);
   shard(g,0,1,R*.68,'#ffa936',0);star(g,-R*.6,-R*.76,4,white);g.restore();
  }
  function cable(u,v,U,V){
   const angle=Math.atan2(V-v,U-u),d=Math.hypot(U-u,V-v);
   g.save();g.translate(u,v);g.rotate(angle);
   for(const [color,w] of [['#241b26',5],['#c08c59',3],[white,1]]){
    g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(d*.48,13*shine,d,0);
    g.lineWidth=w;g.strokeStyle=color;g.stroke();
   }
   g.translate(d,0);ring(g,-7,0,4,white,2);
   for(const sign of [-1,1]){
    g.save();g.scale(1,sign);g.beginPath();g.moveTo(-5,0);g.lineTo(10,1);
    g.quadraticCurveTo(8,12,-6,10);g.lineTo(-1,6);g.lineTo(4,6);g.closePath();
    g.fillStyle='#6295a6';g.fill();g.strokeStyle=white;g.stroke();g.restore();
   }
   g.restore();flare(U,V,9,angle);
  }
  if(floor){
   if(cast||impact){
    const u=cast?x:X,v=cast?y:Y,R=(cast?20+10*p:20+29*t);
    g.globalAlpha*=cast?.68:1-p;
    for(let j=0;j<3;j++)arc(u,v,R,j*TAU/3+p,j*TAU/3+p+1.62,2,c);
    if(bet||counter||id==='pressure')seal(u,v,R*.86,1,8);
    if(id==='shatter'&&!e.directStrike)shatter(u,v,46);
   }else if(transit){
    line(g,x,y,X,Y,c+'44',12);line(g,x,y,X,Y,c,1);
    sparks(x+(X-x)*p,y+(Y-y)*p,14,7);
   }
   return;
  }
  if(cast){
   const u=x+dir*19;
   light(g,u,h,33,c);flare(u,h,8+p*11,p*2);
   if(id==='challenge'||id==='heist')coin(u,h-20*p,10,p*5);
   else blade(x,h,29,a-2.6,a-2.6+2.4*t,5);
   return;
  }
  if(rope&&!impact){
   if(transit)cable(x+(X-x)*p,h+(Y-y)*p,X,Y-3);
   else cable(x+dir*12,h,x+dir*12+(X-x-dir*12)*t,h+(k-h)*t);
   return;
  }
  if(transit){
   for(let i=0;i<3;i++){
    const f=Math.max(0,p-.14*i);
    blade(x+(X-x)*f,h+(k-h)*f,28-i*4,a-1.1,a+1.1,6-i);
   }
   return;
  }
  if(travel){
   const u=x+(X-x)*p,v=h+(k-h)*p;
   if(bet||id==='feint'){
    const rise=shine*42;
    for(let j=0;j<10;j++){
     const f=Math.max(0,p-j*.024);
     ellipse(g,x+(X-x)*f,h+(k-h)*f-42*Math.sin(f*Math.PI),5-j*.45,4-j*.34,c+'99');
    }
    if(id==='taunt')shard(g,u,v-rise,16,c,a+Math.PI/2);
    else if(bet)coin(u,v-rise,11,p*9);
    else {ellipse(g,u,v-rise,10,10,'#243449');ring(g,u,v-rise,10,c);flare(u-6,v-rise-9,9,p);}
   }else if(counter){
    for(let i=0;i<2;i++)blade(x,h,38,i*Math.PI+p*3,i*Math.PI+p*3+2.6,7);
   }else{
    const sign=id==='disarm'||id==='escape'?-1:1;
    const count=id==='heist'?3:id==='flank'?2:1;
    for(let i=0;i<count;i++){
     const f=clamp(p*1.35-i*.17),b=a+sign*(i%2?1.6:-1.6);
     blade(x+(X-x)*f,h+(k-h)*f,29+6*i,b,b+sign*(i%2?-1:1)*f*3.65,id==='shatter'?16:9);
    }
   }
   return;
  }
  if(id==='siphon'&&!e.directStrike){
   for(let j=0;j<3;j++)for(let i=0;i<16;i++){
    const f=clamp(p*1.45-j*.14-i*.018),u=X+(x-X)*f,v=k+(h-k)*f+Math.sin(f*Math.PI)*(j-1)*42;
    if(i)ellipse(g,u,v,4-i*.21,4-i*.21,c+'91');else flare(u,v,12,f*3);
   }
   return;
  }
  light(g,X,k,52*shine+5,c);
  if(bet||id==='opening'||id==='pressure'||id==='opportunity'){
   seal(X,k,19+12*t,1,id==='opening'?4:8);
   if(id==='taunt'){
    for(const side of [-1,1]){
     g.save();g.translate(X,k);g.rotate(side*.76);
     const offset=14*(1-t);
     shard(g,0,offset-3,28,c);shard(g,0,offset-4,20,white);
     line(g,-10,offset+14,10,offset+14,c,3);line(g,0,offset+15,0,offset+23,white,3);
     g.restore();
    }
   }else if(bet||id==='opportunity')coin(X,k-22*t,12,p*6);
   else for(let i=0;i<4;i++)shard(g,X+Math.cos(i*TAU/4)*(49-32*t),k+Math.sin(i*TAU/4)*(49-32*t),11,c,i*TAU/4-Math.PI/2);
  }else if(counter||id==='disarm'){
   for(const side of [-1,1])blade(X,k,34,side*(-2.9+p),side*(.3+p),7);
   if(counter&&self)seal(X,k,38,1,6);
  }else if(id==='shatter'&&!e.directStrike){
   for(let j=0;j<16;j++){
    const angle=j*TAU/16;
    shard(g,X+Math.cos(angle)*63*t,k+Math.sin(angle)*63*t+25*p*p,8+seed(j)*11,j%2?'#9af6ff':white,angle+p*6);
   }
  }else if(id==='feint'){
   for(let i=0;i<13;i++)ellipse(g,X+Math.sin(5*i)*t*53,k+Math.cos(5*i)*t*30-p*22,13+17*t,11+14*t,'#c6e8fc50');
  }else{
   if(id==='heist')for(let j=0;j<6;j++)coin(X+(j-2.5)*20*t,k-(40+36*seed(j))*shine,7,p*9+j);
   flare(X,k,id==='attack'?24:39,a+.73);
   if(id==='flank'||id==='escape')blade(X,k,43,a-2+p,a+1+p,8);
  }
  sparks(X,k,id==='attack'?26:46,id==='attack'?7:16,a);
 }
 if(e.banditId){outlaw();g.restore();return true;}
 function dream(){
  const h=y-42,k=Y-40,dir=X<x?-1:1,ox=x+dir*17;
  const silver='#eafaff';
  function mirror(h,k,size,b){
   g.save();g.translate(h,k);g.rotate(b);
   shard(g,0,0,size,c);shard(g,0,0,size*.8,'#1d2154');
   line(g,0,-size*.74,-size*.24,0,silver,1.4);
   shard(g,0,0,size*.33,silver);g.restore();
  }
  function heart(h,k,R){
   g.save();g.translate(h,k);g.scale(R,R);
   g.beginPath();g.moveTo(0,.84);
   for(const side of [1,-1]){
    if(side<0)g.moveTo(0,.84);
    g.bezierCurveTo(side*2,-.28,side*.56,-1.36,0,-.34);
   }
   g.fillStyle=c;g.fill();g.strokeStyle=silver;g.lineWidth=.09;g.stroke();g.restore();
  }
  if(floor){
   if(cast||e.self)seal(x,y,19+11*shine,1,6);
   if(impact&&!e.self)seal(X,Y,14+15*t,1,id==='burden'?4:8);
   return;
  }
  if(cast){
   const R=26-14*p;
   light(g,ox,h,42,c);
   for(let i=0;i<5;i++){
    const b=i*TAU/5+p*2;
    mirror(ox+R*Math.cos(b),h+R*Math.sin(b),7,b);
   }
   dreamEye(g,ox,h,12*p,c);return;
  }
  if(id==='push'){
   const L=(e.length||e.range)*S,half=e.angle/2;
   g.save();g.translate(x,y);g.rotate(a);
   g.beginPath();g.moveTo(0,0);g.arc(0,0,L,-half,half);g.closePath();
   g.fillStyle='#6550bc36';g.fill();g.strokeStyle=c;g.lineWidth=1.6;g.stroke();g.clip();
   for(let i=0;i<3;i++){
    const f=travel?clamp(p*1.4-i*.2):1-i*.2*(1-p);
    if(f>.08)blade(0,0,L*f,-half,half,11*f);
   }
   for(let i=0;i<19;i++){
    const b=(seed(i)-.5)*e.angle,d=L*((p+seed(i+1))%1);
    shard(g,d*Math.cos(b),d*Math.sin(b),8,i%2?c:white,b+1.57);
   }
   g.restore();return;
  }
  if(id==='veil'){
   for(let i=0;i<3;i++){
    const b=i*TAU/3+p*2;
    blade(x,h,34+5*shine,b,b+1.7,7);
    mirror(x+32*Math.cos(b),h+32*Math.sin(b),12,b);
   }
   dreamEye(g,x,h-36,14,c);embers(x,y,27,11,71);return;
  }
  if(travel){
   const count=id==='chaos'?3:id==='surrogate'||id==='nightmare'?2:1;
   for(let i=0;i<count;i++){
    const off=(i-(count-1)/2)*35;
    for(let j=0;j<9;j++){
     const f=clamp(p-j*.035),d=Math.sin(f*Math.PI)*(off+12*Math.sin(f*TAU));
     const A=ox+(X-ox)*f-d*Math.sin(a),B=h+((e.area?Y:k)-h)*f+d*Math.cos(a);
     if(j)shard(g,A,B,8-j*.86,j%2?c:silver,a+1.57);
     else{
      light(g,A,B,26,c);
      if(id==='charm')heart(A,B,13);
      else if(id==='memory'||id==='nightmare'||id==='surrogate')mirror(A,B,16,p*4);
      else if(id==='lock'||id==='burden')seal(A,B,12,1,4);
      else dreamEye(g,A,B,11,c);
     }
    }
   }
   return;
  }
  if(id==='prison'||id==='speech'){
   const R=r*(id==='prison'?t:1);
   seal(X,Y,R,1,id==='prison'?16:8);
   if(id==='speech'){
    for(let i=1;i<=3;i++)ring(g,X,Y,r*(1-p*i/3),i===2?white:c,2);
    ring(g,X,Y,24,c,3);line(g,X-17,Y+17,X+17,Y-17,white,4);
    for(let i=-4;i<=4;i++)line(g,X+i*4,Y-9*seed(i),X+i*4,Y+9*seed(i),c,2);
   }else{
    dreamEye(g,X,Y,32*shine,c);
    for(let i=0;i<8;i++){
     const b=i*TAU/8;
     mirror(X+R*.87*Math.cos(b),Y+R*.87*Math.sin(b),17,b+1.57);
    }
   }
   return;
  }
  light(g,X,k,46,c);
  if(id==='lock'){
   for(let i=0;i<4;i++){
    const b=i*TAU/4+.78;
    for(let j=0;j<5;j++){
     const d=9+j*8+22*(1-t);
     ring(g,X+d*Math.cos(b),k+d*Math.sin(b),4,j%2?c:silver,1.7);
    }
   }
   dreamEye(g,X,k,16,c,1-.85*t);
  }else if(id==='charm'){
   for(let i=-1;i<=1;i++)heart(X+i*20*shine,k-38*p+Math.abs(i)*16,i?9:17);
  }else if(id==='burden'){
   for(let i=-2;i<=2;i++){const A=X+i*12,B=Y-64+48*t-Math.abs(i)*6;line(g,A,B-28,A,B,c,2);mirror(A,B,12,Math.PI);}
  }else if(id==='chaos'){
   for(let i=-2;i<=2;i++){
    const A=X+i*14,B=k-25-Math.cos(i+p*6)*10;
    mirror(A,B,9,i*.3);line(g,A,B,X+i*8,k+19,silver,1.4);
   }
   dreamEye(g,X,k,19,c);
  }else if(id==='nightmare'||id==='memory'){
   const n=id==='memory'?5:8;
   for(let i=0;i<n;i++){
    const b=i*TAU/n+p*2,d=id==='memory'?40-25*t:12+32*t;
    mirror(X+d*Math.cos(b),k+d*Math.sin(b),14,b+1.57);
   }
   flare(X,k,22*shine,a);
  }else if(id==='surrogate'){
   for(const side of [-1,1]){
    const A=X+side*(12+15*shine);
    mirror(A,k,31,side*.24);dreamEye(g,A,k,11,c);
   }
  }else if(id==='insight'||id==='dread'||id==='echo'){
   dreamEye(g,X,k-26,23*shine,c);embers(X,Y,29,16,76);
   if(id==='echo'){line(g,X-8,k,X+8,k,c,4);line(g,X,k-8,X,k+8,c,4);}
   else if(id==='dread')seal(X,k,34,1,7);
  }else{dreamEye(g,X,k,21*shine,c);sparks(X,k,34,13);}
 }
 if(anastasia){dream();g.restore();return true;}
 function spellcraft(){
  const hand=['fire','fireball','greatfire'].includes(id),storm=['shock','thundernova'].includes(id);
  const face=X<x?-1:1,ox=x+face*(hand?9:storm?25:34),oy=y-(hand?52:storm?73:56);
  const yHit=Y-(e.area?0:38),u=ox+(X-ox)*p,v=oy+(yHit-oy)*p;
  const gold='#ffe990',ice='#cbffff',blue='#54aaff';
  function prism(h,k,size,b){
   g.save();g.translate(h,k);g.rotate(b);
   shard(g,0,0,size,c);
   g.beginPath();g.moveTo(0,-size);g.lineTo(-size*.37,0);g.lineTo(0,size*.62);
   g.fillStyle=white;g.fill();
   line(g,0,-size,0,size*.6,blue,1);
   g.restore();
  }
  function arcBolt(h,k,H,K,n){
   const b=Math.atan2(K-k,H-h),tick=Math.floor(p*8);
   let A=h,B=k;
   for(let i=1;i<=12;i++){
    const f=i/12,d=(seed(n*27+tick*17+i)-.5)*23*Math.sin(f*Math.PI);
    const dx=h+(H-h)*f-Math.sin(b)*d,dy=k+(K-k)*f+Math.cos(b)*d;
    line(g,A,B,dx,dy,c+'55',7);line(g,A,B,dx,dy,c,3);line(g,A,B,dx,dy,white,1.3);
    if(i%4===2)line(g,dx,dy,dx+13*Math.cos(b+i),dy+13*Math.sin(b+i),ice,1);
    A=dx;B=dy;
   }
  }
  function comet(h,k,R,b,rock=false){
   g.save();g.translate(h,k);g.rotate(b);
   light(g,0,0,R*3,c);
   for(let i=0;i<18;i++){
    const f=(seed(i)+p*2)%1,H=-R*4*f,K=R*(seed(i+3)-.5)*1.6*(1-f);
    shard(g,H,K,R*(1-f),i%3?c:gold,4.71);
   }
   ellipse(g,0,0,R,R,c);ellipse(g,0,0,R*.72,R*.72,rock?'#4a2026':white);
   if(rock)for(let i=0;i<6;i++)shard(g,R*.4*Math.cos(i),R*.4*Math.sin(i),R*.32,i%2?gold:c,i);
   g.restore();
  }
  function snow(h,k,R){
   g.save();g.translate(h,k);g.rotate(p*.42);
   for(let i=0;i<6;i++){
    g.rotate(TAU/6);line(g,0,0,R,0,ice,2);
    for(const s of [-1,1])line(g,R*.5,0,R*.72,s*R*.22,c,2.4);
    prism(R*.79,0,R*.17,1.57);
   }
   g.restore();
  }
  if(floor){
   if(e.self||cast||id==='blink')seal(x,y,22+10*shine,1,6);
   if(impact&&!e.self&&id!=='blink')seal(X,Y,17+15*t,1,id==='goldbind'?8:5);
   return;
  }
  if(e.phase==='transit'){
   for(const [h,k,f] of [[x,y,1-p],[X,Y,p]]){
    seal(h,k,10+21*f,1,6);
    for(let i=0;i<7;i++)shard(g,h+21*Math.cos(i*2.4),k+16*Math.sin(i*2.4),10*shine,white,i+p);
   }
   for(let i=0;i<7;i++){
    const q=clamp(p*1.5-i*.08);
    star(g,x+(X-x)*q,y+(Y-y)*q+11*Math.sin(i*2.4)*shine,7*shine,i%2?c:white);
   }
   return;
  }
  if(cast){
   if(e.self||id==='blink'){embers(x,y,26,12,67);return;}
   light(g,ox,oy,38*p,c);
   for(let i=0;i<6;i++){
    const b=i*TAU/6+p*3,d=4+21*(1-p);
    shard(g,ox+d*Math.cos(b),oy+d*Math.sin(b),5,c,b+1.57);
   }
   flare(ox,oy,15*p,p);return;
  }
  if(e.self||id==='blink'){
   const h=y-38;
   light(g,x,h,52,c);
   if(id==='shield'){
    for(let i=0;i<8;i++){
     const b=i*TAU/8+p;
     prism(x+30*Math.cos(b),h+30*Math.sin(b),6+10*shine,b+1.57);
    }
    snow(x,h,16*shine);
   }else if(id==='mastery'){
    for(let i=0;i<3;i++){
     g.save();g.translate(x,h);g.rotate(i*TAU/3+p);g.scale(1,.38);
     ring(g,0,0,44,c,2);star(g,44*Math.cos(p*6),44*Math.sin(p*6),7,white);g.restore();
    }
    flare(x,h-43,16*shine);
   }else if(id==='fortified'){
    for(let i=0;i<6;i++){
     const b=i*TAU/6+p*.5;
     line(g,x+35*Math.cos(b),h+35*Math.sin(b),x+35*Math.cos(b+TAU/6),h+35*Math.sin(b+TAU/6),ice,2);
     shard(g,x+35*Math.cos(b),h+35*Math.sin(b),8,c,b);
    }
    blade(x,h,41,p*4,p*4+2,6);
   }else{
    embers(x,y,28,19,85);
    for(let i=-1;i<=1;i++)line(g,x+i*15,y,x+i*15,y-90*shine,ice,2);
   }
   return;
  }
  if(id==='gale'||id==='fangshards'){
   const L=e.range*S,B=e.width*S,half=e.angle/2;
   g.save();g.translate(x,y);g.rotate(a);g.beginPath();
   if(id==='gale'){g.moveTo(0,0);g.arc(0,0,L,-half,half);g.closePath();}
   else g.rect(0,-B/2,L,B);
   g.fillStyle=c+'28';g.fill();g.strokeStyle=c;g.lineWidth=1.6;g.stroke();g.clip();
   if(id==='gale'){
    for(let i=0;i<4;i++){
     const q=travel?clamp(1.45*p-i*.14):1-i*.13*(1-p);
     if(q>.04)blade(0,0,L*q,-half,half,9*q);
    }
    for(let i=0;i<19;i++){
     const b=(seed(i)-.5)*e.angle,d=L*((p+seed(i+3))%1);
     shard(g,d*Math.cos(b),d*Math.sin(b),7,ice,b+1.57);
    }
   }else{
    const wave=e.waveIndex||0;
    for(let i=-2;i<=2;i++){
     const h=travel?L*clamp(p*1.25-.18*seed(wave*5+i)):L,k=B*(i*.17+(wave%2?1:-1)*.04);
     line(g,h-46,k,h,k,c+'77',4);prism(h,k,travel?12+wave*2:8*shine,1.57);
    }
    if(impact)sparks(L-15,0,38,18);
   }
   g.restore();return;
  }
  if(storm){
   if(travel){arcBolt(ox,oy,X,yHit,1);flare(X,yHit,21*shine);return;}
   if(id==='shock'){
    arcBolt(X-20,Y-114,X,yHit,3);sparks(X,yHit,38,12);
   }else{
    seal(X,Y,r,1,9);
    for(let i=0;i<9;i++){
     const b=i*TAU/9+p*.7;
     arcBolt(X,Y,X+r*t*Math.cos(b),Y+r*t*Math.sin(b),i);
    }
    flare(X,Y,45*shine);
   }
   return;
  }
  if(travel){
   if(id==='meteor'){comet(X-77*(1-p*p),Y-182*(1-p*p),20,1.17,true);return;}
   if(hand){comet(u,v-32*shine,id==='greatfire'?23:id==='fireball'?15:10,Math.atan2(yHit-oy-100*Math.cos(p*Math.PI),X-ox));return;}
   if(id==='frost'||id==='iceprison'){
    snow(u,v,id==='frost'?20:12);
    if(id==='iceprison')for(let i=-1;i<=1;i++)prism(u,v+i*14,17,a+1.57);
    return;
   }
   const count=id==='goldbind'?4:id==='exorcism'?3:id==='attack'?2:1;
   for(let i=0;i<count;i++){
    const b=p*6+i*TAU/count,h=u+12*Math.cos(b)*shine,k=v+18*Math.sin(b)*shine;
    light(g,h,k,22,c);shard(g,h,k,11,white,a+1.57);ring(g,h,k,9,c);
   }
   return;
  }
  if(e.area){
   if(id==='poison-pool'){ring(g,X,Y,r*t,c,3);sparks(X,Y,r*.84,22);return;}
   seal(X,Y,r,1,id==='frost'?6:12);
   if(id==='frost'){snow(X,Y,r*.98);sparks(X,Y,r*.65,16);return;}
   if(id==='meteor'){
    shatter(X,Y,r*.93);sparks(X,Y,r*.8,26);flare(X,Y,47*shine);
   }else{
    const big=id==='greatfire';
    for(let i=0;i<(big?8:4);i++){
     const b=i*TAU/(big?8:4)+p*2;
     blade(X,Y,r*(.65+.29*t),b,b+(big?.71:1.46),12);
     if(big)comet(X+r*.8*t*Math.cos(b),Y+r*.8*t*Math.sin(b),10,b);
    }
    light(g,X,Y,r,c);
   }
   ring(g,X,Y,r*t,gold,2.7);return;
  }
  if(id==='iceprison'){
   for(let i=0;i<7;i++)prism(X+(i-3)*10,Y-16,shine*(34-5*Math.abs(i-3)),(i-3)*.19);
  }else if(id==='goldbind'){
   seal(X,yHit,36,1,8);
   for(let i=0;i<4;i++){const b=i*TAU/4+p;blade(X,yHit,43-20*t,b,b+1.4,7);}
  }else if(id==='exorcism'){
   for(let i=0;i<3;i++)flare(X+(i-1)*18,yHit-24+Math.abs(i-1)*16,33*shine,.78);
  }else if(id==='fire'){embers(X,Y,28,23,85);flare(X,yHit,42*shine);}
  else{sparks(X,yHit,33,13);flare(X,yHit,27*shine,a);}
 }
 if(wizard){spellcraft();g.restore();return true;}
 function grimoire(){
  const crimson='#ff3857',dark='#160d2c',gold='#ffe4a4',u=x+(X-x)*p,v=y+(Y-y)*p-40;
  const home=e.self||id==='harvest'||id==='apocalypse';
  const cx=home?x:X,cy=home?y:Y;
  function moon(h,k,R){
   light(g,h,k,R*2.8,c);
   ellipse(g,h,k,R,R,dark);ring(g,h,k,R,c,3);
   arc(h,k,R+.5,p*4,p*4+2,2,white);
   for(let i=0;i<16;i++){
    const b=i*TAU/16+p,d=R*(1.2+.26*seed(i));
    shard(g,h+d*Math.cos(b),k+d*Math.sin(b),R*(i%2?.14:.28),i%2?gold:c,b+1.57);
   }
  }
  function wraith(h,k,R){
   g.save();g.translate(h,k);g.scale(R,R);
   for(const side of [-1,1]){
    g.save();g.scale(side,1);
    g.beginPath();g.moveTo(0,-.58);g.quadraticCurveTo(.8,-.38,1,-1.22);
    g.quadraticCurveTo(1.1,-.35,.63,.14);g.lineTo(.27,.44);g.lineTo(0,.95);
    g.fillStyle=dark;g.fill();g.strokeStyle=c;g.lineWidth=.07;g.stroke();
    line(g,.13,0,.49,-.19,white,.1);
    g.restore();
   }
   g.restore();
  }
  function stream(h,k,H,K,f,bend,tint){
   const theta=Math.atan2(K-k,H-h);
   let A=h,B=k;
   for(let i=0;i<=16;i++){
    const q=Math.max(0,f-(16-i)*.022),d=Math.sin(q*Math.PI)*bend;
    const m=h+(H-h)*q-Math.sin(theta)*d,n=k+(K-k)*q+Math.cos(theta)*d;
    if(i){line(g,A,B,m,n,tint+'67',i*.52);line(g,A,B,m,n,tint,i*.16);}
    A=m;B=n;
   }
   light(g,A,B,23,tint);star(g,A,B,5,white);
  }
  if(id==='reversal'){
   // A pair of opposing currents converge on the selected enemy alone.
   const violet='#b755ff',sx=x+(X<x?-1:1)*14,sy=y-58;
   if(floor){
    if(impact)seal(X,Y,13+6*shine,1,6,-p*2);
    return;
   }
   if(cast){
    for(const sign of [-1,1]){
     const b=p*4+sign*Math.PI/2,d=23-18*t;
     const h=sx+d*Math.cos(b),k=sy+d*Math.sin(b),tint=sign>0?violet:crimson;
     arc(sx,sy,d,b-1.7,b,3,tint);light(g,h,k,12,tint);star(g,h,k,3,white);
    }
    flare(sx,sy,12*p);return;
   }
   if(travel){
    const bend=Math.min(32,Math.hypot(X-sx,Y-40-sy)*.25);
    stream(sx,sy,X,Y-40,p,bend,crimson);
    stream(sx,sy,X,Y-40,p,-bend,violet);
    return;
   }
   // The inverted shade rises as its crimson reflection spirals down.
   const h=Y-40-15*t,spin=5*p;
   for(const sign of [-1,1]){
    const tint=sign<0?violet:crimson;
    let lastX=X,lastY=h;
    for(let i=1;i<=20;i++){
     const q=i/20,d=Math.sin(q*Math.PI)*29*(.6+.4*shine);
     const nx=X+sign*d*Math.sin(spin+q*5),ny=h+sign*q*(19+29*t);
     const w=1+5*Math.sin(q*Math.PI);
     line(g,lastX,lastY,nx,ny,tint+'50',w*2);
     line(g,lastX,lastY,nx,ny,tint,w);
     if(i%4===0)shard(g,nx,ny,3,tint,spin+q*5);
     lastX=nx;lastY=ny;
    }
    light(g,X,h+sign*24,27,tint,.6);
   }
   g.save();g.translate(X,h-10-28*t);g.scale(1,-1);
   wraith(0,0,9+11*shine);g.restore();
   flare(X,h,13+24*shine);return;
  }
  if(floor){
   if(e.self||cast)seal(x,y,23+9*shine,1,7);
   if(impact&&!e.self)seal(X,Y,12+16*t,1,6);
   return;
  }
  if(cast){
   // The sprite overlay follows the book. The sigil releases from just above it.
   if(e.area){seal(x,y,18+19*p,1,8);return;}
   const h=x+(X<x?-1:1)*14,k=y-45-13*p;
   for(let i=0;i<3;i++){
    const b=i*TAU/3+4*p;
    arc(h,k,7+14*p,b,b+1.4,1.6,c);
    shard(g,h+17*p*Math.cos(b),k+17*p*Math.sin(b),5,white,b);
   }
   flare(h,k,17*p,p);return;
  }
  if(id==='nightdemon'){
   const R=e.range*S,half=e.angle/2;
   g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(0,0);g.arc(0,0,R,-half,half);g.closePath();
   g.fillStyle='#260c47ba';g.fill();g.strokeStyle=c;g.lineWidth=2;g.stroke();g.clip();
   const reach=travel?p:1;
   for(let i=-1;i<=1;i++){
    g.save();g.rotate(i*half*.62);
    const d=R*reach*(i?.67:.8);
    line(g,0,0,d,0,c+'77',9);light(g,d,0,32,c);
    wraith(d,0,(i?10:16)*reach);g.restore();
   }
   arc(0,0,R*reach,-half,half,3,white);g.restore();return;
  }
  if(e.area){
   if(e.pulse){seal(X,Y,9+22*t,1,5);sparks(X,Y,26,9);return;}
   if(travel&&!home){stream(x,y,X,Y,p,-34,c);return;}
   const size=r*(travel?.32+.68*t:1);
   grimoireCircle(g,cx,cy,size,c,p,id==='harvest'?7:id==='apocalypse'?9:8);
   if(id==='demonward'){flare(X,Y,40*shine);return;}
   if(id==='eclipse'||id==='apocalypse'){
    const blood=id==='apocalypse';
    moon(cx,cy,size*(blood?.37:.48));
    for(let i=0;i<(blood?9:4);i++){
     const b=i*TAU/(blood?9:4)+p*.6;
     blade(cx,cy,size*.88,b,b+(blood?.46:1.14),blood?9:13);
    }
    if(blood)wraith(cx,cy,size*.24);
   }else{
    for(let i=0;i<7;i++){
     const b=i*TAU/7+p*3;
     stream(cx+size*Math.cos(b),cy+size*Math.sin(b),cx,cy,p,28,i%2?c:crimson);
    }
    flare(cx,cy,24*shine,p);
   }
   return;
  }
  if(e.self){
   const k=y-38;
   if(id==='armor'){
    for(let i=0;i<6;i++){
     const b=i*TAU/6+p*.9;
     blade(x,k,34+6*shine,b,b+.76,9);
    }
    if(impact){ring(g,x,k,35,c,2);flare(x,k-27,18);}
   }else if(id==='convert'){
    for(const side of [-1,1]){
     const f=travel?p*.52:.52+p*.48;
     stream(x,y-6,x,y-85,f,side*26,travel?crimson:c);
    }
    flare(x,k,17*shine);
   }else{
    embers(x,y,31,26,87);moon(x,k,18+5*shine);wraith(x,k,14);
   }
   return;
  }
  if(travel){
   if(id==='chain'){
    const length=Math.hypot(X-x,Y-y)*p;
    g.save();g.translate(x,y-40);g.rotate(a);
    for(let i=0;i<length;i+=9){
     g.save();g.translate(i,Math.sin(i*.08)*shine*6);g.scale(1,i%18?.34:.7);
     ring(g,0,0,6,dark,5);ring(g,0,0,6,c,2);g.restore();
    }
    flare(length,0,19);g.restore();return;
   }
   if(id==='sunder'||id==='soulreaper'){
    const reap=id==='soulreaper',b=a+(reap?p*5:0);
    blade(u,v,reap?35:26,b-1.6,b+1.45,12);
    if(reap)line(g,u-35*Math.cos(b),v-35*Math.sin(b),u+30*Math.cos(b),v+30*Math.sin(b),white,3);
    return;
   }
   const fan=id==='soulpursuit'||id==='indeterminate';
   for(let i=fan?-1:0;i<=(fan?1:0);i++)stream(x,y-44,X,Y-40,p,i*(id==='indeterminate'?58:31),i?gold:c);
   if(id==='curse'||id==='soulpursuit')wraith(u,v,id==='curse'?17:12);
   if(id==='bloodeclipse')moon(u,v,14);
   if(id==='attack')blade(u,v,12,a+p*5,a+p*5+3,4);
   return;
  }
  const k=Y-40;
  if(id==='drain'||id==='soulpursuit'){
   if(id==='drain')ring(g,X,k,8+22*t,c,2);else wraith(X,k,20*shine);
  }else if(id==='chain'){
   for(let i=0;i<3;i++)arc(X,k,18+i*5,p*5+i*2,p*5+i*2+3,3,c);
  }else if(id==='curse'){light(g,X,k,48,c);wraith(X,k,24+7*shine);}
  else if(id==='bloodeclipse'){moon(X,k,25+6*shine);blade(X,k,43,p*4,p*4+4,10);}
  else if(id==='indeterminate'){
   for(let i=0;i<6;i++){const b=i*TAU/6+p,d=48*(1-t);shard(g,X+Math.cos(b)*d,k+Math.sin(b)*d,21,c,b+1.57);}
   flare(X,k,58*shine,p);
  }else if(id==='sunder'||id==='soulreaper'){
   const b=a+4*p;
   blade(X,k,36,b-2.4,b+1,14);
   if(id==='soulreaper')blade(X,k,45,b+1,b+3,7);
  }else flare(X,k,29*shine,a);
  sparks(X,k,31,11,a);
 }
 if(warlock){grimoire();g.restore();return true;}
 function archery(){
  const pass=e.waveIndex||0,flight=e.phase==='transit',charging=id==='soulbreak'||id==='remnantbow';
  const U=x+(X-x)*p,W=y+(Y-y)*p,fade=impact?1-p*p:t;
  const gold='#ffe196';
  function arrow(u,v,h,k,length){
   g.save();g.translate(u,v);g.rotate(h);g.scale(k,k);
   if(length>0){
    for(const [w,col] of [[10,c+'33'],[4,c+'9a'],[1.5,white]])line(g,-length,0,-4,0,col,w);
    for(const side of [-1,1]){
     g.beginPath();g.moveTo(-length,side*7);
     g.quadraticCurveTo(-length*.35,-side*6,0,0);
     g.strokeStyle=c;g.lineWidth=1;g.stroke();
    }
   }
   line(g,-28,0,0,0,'#231f2a',4);line(g,-28,0,0,0,white,1.8);
   for(const side of [-1,1]){
    line(g,-19,0,-29,side*5,c,3);line(g,-14,0,-23,side*5,c,1.5);
    g.beginPath();g.moveTo(5,0);g.lineTo(-9,side*6);g.lineTo(-5,0);
    g.fillStyle=side>0?c:white;g.fill();
   }
   g.restore();
  }
  function plumage(u,v,k,rot){
   for(const side of [-1,1]){
    g.save();g.translate(u,v);g.rotate(rot);g.scale(side*k,k);
    for(let i=0;i<6;i++){
     const w=65-i*6,h=-29+i*9;
     g.beginPath();g.moveTo(2,i*2);g.quadraticCurveTo(w*.68,h+15,w,h);
     g.quadraticCurveTo(w-6,h+21,6,i*2+5);g.fillStyle=c+'95';g.fill();
     g.strokeStyle=white;g.lineWidth=1;g.stroke();
    }
    g.restore();
   }
  }
  function target(u,v,R){
   for(let i=0;i<4;i++){
    const h=i*TAU/4;arc(u,v,R,h+.12,h+1.45,1.6,c);
    line(g,u+(R-6)*Math.cos(h),v+(R-6)*Math.sin(h),u+(R+4)*Math.cos(h),v+(R+4)*Math.sin(h),white,1.4);
   }
  }
  if(floor){
   if(flight){
    for(let i=0;i<6;i++){
     const f=clamp(p-i*.11),h=2.5*f;
     blade(x+(X-x)*f,y+(Y-y)*f,18+i*2,a+1.7+h,a+3.4+h,4);
    }
   }else if(e.self||id==='retreat')seal(x,y,25+12*shine,1,8);
   else if(impact&&id==='sovereign')shatter(X,Y,58);
   return;
  }
  if(flight){
   g.globalAlpha*=shine;plumage(U,W-36,.65*shine,a+Math.PI/2);embers(U,W,32,12,48);
   return;
  }
  if(cast){
   light(g,x,y-36,48,c,p);
   if(e.self||id==='retreat')plumage(x,y-45,p*.58,0);
   else{
    const u=x+Math.cos(a)*24,v=y-38+Math.sin(a)*21;
    arc(x,y-37,27,a-1.07,a+1.07,2,c);flare(u,v,18*p,a);
    for(let i=-1;i<=1;i+=2)line(g,x+27*Math.cos(a+i*1.07),y-37+27*Math.sin(a+i*1.07),x-12*p*Math.cos(a),y-37-12*p*Math.sin(a),white,1);
   }
   return;
  }
  if(id==='bloodspirit'||id==='transfer'){
   const f=1-(1-p)**2;
   for(let i=-1;i<=1;i++){
    const h=i*shine*25,u=x+(X-x)*f-h*Math.sin(a),v=y+(Y-y)*f-35+h*Math.cos(a);
    light(g,u,v,22,c);shard(g,u,v,9,white,a+1.57);
   }
   if(id==='bloodspirit'){
    const v=Y-40-22*p;
    line(g,X-7,v,X+7,v,'#6cffb3',3);line(g,X,v-7,X,v+7,'#6cffb3',3);
   }
   return;
  }
  if(['snare','thorns','venomtrap','smokecloud'].includes(id)){
   if(travel){
    const v=W-38*(1-p)-69*shine;
    light(g,U,v,24,c);shard(g,U,v,12,c,p*8);ring(g,U,v,8,white,1.4);return;
   }
   if(e.pulse){embers(X,Y,22,10,39);return;}
   if(e.trigger){
    rangerTrap(g,id,X,Y,r,p,t);
    for(let i=0;i<12;i++){
     const b=i*TAU/12,d=(r-12)*t;
     shard(g,X+d*Math.cos(b),Y+d*Math.sin(b),shine*(id==='thorns'?18:10),i%3?c:white,b+1.57);
    }
   }else{
    ring(g,X,Y,r*t,c,3);sparks(X,Y,r*.63,14);
   }
   return;
  }
  if(id==='rain'){
   const f=travel?p*.56:.56+p*.44;
   ring(g,X,Y,r,c+'bb',1.6);
   for(let i=0;i<19;i++){
    const b=i*2.4,d=.86*r*Math.sqrt((i+.5)/19),u=X+Math.cos(b)*d,v=Y+Math.sin(b)*d;
    const progress=clamp((f-seed(i)*.59)*3.25);
    if(!progress)continue;
    const h=124*(1-progress);
    arrow(u+h*.32,v-h,1.88,.72,42*(1-progress));
    if(h===0)star(g,u,v,4+shine*3,white);
   }
   return;
  }
  if(id==='volley'){
   const L=e.range*S,B=e.width*S;
   g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.rect(0,-B/2,L,B);g.clip();
   const reach=travel?p*L:L;
   for(let i=-2;i<=2;i++){
    const dx=Math.max(0,reach-10*Math.abs(i)),dy=i*B*.17;
    line(g,0,dy,dx,dy,c+'6f',3);
    if(travel)arrow(dx,dy,0,1,48);
    else for(let j=0;j<7;j++)shard(g,((j+p)/7)*L,dy+Math.sin(j*4+i)*6,6,c,1.57);
   }
   g.restore();return;
  }
  if(id==='tempest'&&impact){
   light(g,X,Y,r,c);shatter(X,Y,r*.86);sparks(X,Y,r*.66,19);
   ring(g,X,Y,r*t,white,2.4);
   for(let i=0;i<9;i++){const b=i*TAU/9;blade(X,Y,Math.max(9,r*t),b,b+.58,11*shine);}
   return;
  }
  if(e.self||id==='retreat'){
   const v=y-42;
   light(g,x,v,63,c,.84);embers(x,y,36,13,81);
   if(id==='hawkeye'){
    plumage(x,v,fade,0);target(x,v,20+4*shine);flare(x,v,16);
   }else if(id==='starpursuit'){
    for(let i=0;i<5;i++){
     const b=i*TAU/5+(travel?t:1+p)*2;
     blade(x,v,38,b-.83,b,5);star(g,x+38*Math.cos(b),v+38*Math.sin(b),8,white);
    }
   }else if(charging){
    const n=id==='soulbreak'?1:2;
    for(let i=0;i<n;i++){
     const b=n===1?-1.57:i*.84-1.99;
     arrow(x+Math.cos(b)*34,v-24,b,1.37,42);
     blade(x,v,33+i*8,b-p*2,b-p*2+2.7,6);
    }
    flare(x,v+9,24*shine);
   }else plumage(x,v,fade*.8,0);
   return;
  }
  const royal=id==='sovereign',fire=id==='ragearrow',twin=id==='twin';
  if(travel){
   const h=id==='tempest'?38*(1-p)+42*shine:twin?(pass?-14:14)*shine+37:37;
   const v=W-h,scale=royal?1.62:fire?1.28:1;
   const length=Math.min(Math.hypot(U-x,W-y)/scale,royal?99:fire?83:57);
   light(g,U,v,29*scale,c);
   if(royal||fire)plumage(U,v,royal ? .7 : .43,a+1.57);
   if(id==='pierce')for(let i=0;i<3;i++){
    const f=clamp(p*4-i),u=x+(X-x)*f,v=y+(Y-y)*f-37;
    g.save();g.translate(u,v);g.rotate(a);g.scale(.38,1);ring(g,0,0,17,c);g.restore();
   }
   if(id==='shot')target(X,Y-37,33-18*p);
   arrow(U,v,a,scale,length);
   if(fire)embers(U,v,24,10,27);
  }else{
   const v=Y-37,size=royal?69:fire?53:id==='attack'?26:38;
   flare(X,v,size*(1-p),twin&&pass?a+.7:a);sparks(X,v,size,royal?23:12,a);
   if(id==='shot')target(X,v,16+18*p);
   if(id==='pierce')line(g,X-24*Math.cos(a),v-24*Math.sin(a),X+45*t*Math.cos(a),v+45*t*Math.sin(a),white,2.5);
   if(royal){plumage(X,v,1-p,0);for(let i=-2;i<=2;i++)shard(g,X+i*9,v-33-Math.abs(i)*3,12,gold,i*.35);}
   if(fire)embers(X,Y,37,21,79);
  }
 }
 if(ranger){archery();g.restore();return true;}
 // Rogue uses blades with a silver bevel and violet shadows. Area skills
 // stay in world space, while thrown blades run between projected chests.
 function rogueArt(){
  const transit=e.phase==='transit',side=X<x?-1:1;
  const q=impact?1-p*p:t,second=e.waveIndex===1;
  function knife(u,v,b,k=1){
   g.save();g.translate(u,v);g.rotate(b);g.scale(k,k);
   line(g,-13,0,9,0,'#20142c',4);line(g,-11,0,-5,0,c,2);
   shard(g,-13,0,3,white,1.57);
   g.beginPath();g.moveTo(-4,-4);g.lineTo(18,0);g.lineTo(-4,4);g.closePath();
   g.fillStyle=c;g.fill();g.strokeStyle=white;g.lineWidth=1;g.stroke();
   g.beginPath();g.moveTo(-4,0);g.lineTo(17,0);g.lineTo(-4,4);g.fillStyle='#23112cbb';g.fill();
   line(g,-4,-7,-4,7,white,1.8);g.restore();
  }
  function wisp(u,v,k){
   g.save();g.translate(u,v);g.scale(k,k);
   g.beginPath();g.moveTo(-18,0);g.quadraticCurveTo(-8,-21,-16,-39);
   g.quadraticCurveTo(-13,-63,4,-71);g.lineTo(15,-49);g.lineTo(13,-39);
   g.quadraticCurveTo(25,-28,18,-11);g.lineTo(6,-26);g.closePath();
   g.fillStyle='#160e30a8';g.fill();g.strokeStyle=c;g.lineWidth=1.3;g.stroke();
   line(g,-7,-50,0,-47,white);line(g,4,-47,11,-51,c);
   g.restore();
  }
  function sigil(u,v,R){
   for(let i=0;i<3;i++){
    const h=i*TAU/3+p*1.4;
    arc(u,v,R,h,h+1.5,2,c);
    shard(g,u+R*Math.cos(h),v+R*Math.sin(h),7,white,h);
   }
   ring(g,u,v,R*.78,c+'8c',1);
  }
  if(floor){
   if(transit){
    const u=x+(X-x)*p,v=y+(Y-y)*p;
    for(const offset of [-7,0,7]){
     const dx=Math.sin(a)*offset,dy=-Math.cos(a)*offset;
     line(g,x+dx,y+dy,u+dx,v+dy,offset?c+'80':white,offset?2:1);
    }
    sigil(X,Y,17+8*shine);
   }else if(e.self||id==='void-step'){
    sigil(x,y,cast?26-9*p:28+8*shine);
   }else if(id==='death-seal'||id==='assassinate'||id==='heartbreak'){
    sigil(X,Y,impact?20+18*t:27+6*shine);
   }
   return;
  }
  if(transit){
   const u=x+(X-x)*p,v=y+(Y-y)*p;
   g.save();g.globalAlpha*=shine;
   for(let i=0;i<3;i++){
    const f=clamp(p-i*.19);
    wisp(x+(X-x)*f,y+(Y-y)*f,1-i*.09);g.globalAlpha*=.58;
   }
   g.restore();light(g,u,v-34,46,c,.8);embers(u,v,26,9,56);return;
  }
  if(cast){
   light(g,x,y-36,44,c,.78*p);
   for(const sign of [-1,1]){
    const h=sign*(.7+1.4*p);
    blade(x,y-31,27,h,h+sign*1.27,5);
   }
   return;
  }
  if(id==='storm'||id==='blade-fan'){
   const fan=id==='blade-fan',n=fan?7:12,span=fan?e.angle:TAU;
   const base=fan?a-span/2:(travel?t:1+p*.24)*1.7;
   const reach=(fan?e.range*S:r)*(travel?t:1);
   if(fan){
    for(const b of [base,base+span])line(g,x,y,x+reach*Math.cos(b),y+reach*Math.sin(b),c+'aa',1.5);
    arc(x,y,reach,base,base+span,2,c);
   }else{
    ring(g,x,y,reach,c,1.7);
    if(impact)ring(g,x,y,r*(1-p),c+'a8',2);
   }
   for(let i=0;i<n;i++){
    const b=base+(i+.5)*span/n,dx=Math.cos(b),dy=Math.sin(b);
    const d=Math.max(0,reach-17),U=x+dx*d,W=y+dy*d;
    g.beginPath();g.moveTo(x+dx*d*.14,y+dy*d*.14);
    g.quadraticCurveTo(x+d*.6*Math.cos(b-.28),y+d*.6*Math.sin(b-.28),U,W);
    g.strokeStyle=c+'73';g.lineWidth=5;g.stroke();g.lineWidth=1;g.strokeStyle=white;g.stroke();
    knife(U,W,b,Math.min(1,reach/24)*q);
    if(impact)shard(g,U+dx*12,W+dy*12,shine*9,c,b+1.57);
   }
   return;
  }
  if(id==='smoke'){
   if(travel){
    const u=x+(X-x)*p,v=y+(Y-y)*p-38*(1-p)-57*shine;
    light(g,u,v,22,c);ring(g,u,v,6,white);star(g,u,v,7,c);
    for(let i=1;i<=6;i++){const f=clamp(p-.025*i);shard(g,x+(X-x)*f,y+(Y-y)*f-38*(1-f)-57*Math.sin(f*Math.PI),5-i*.6,c,a);}
   }else{
    ring(g,X,Y,r*t,c,1.6);
    for(let i=0;i<27;i++){
     const h=i*2.4+p*.4,d=r*t*(.17+.54*seed(i));
     const u=X+Math.cos(h)*d,v=Y+Math.sin(h)*d,R=r*(.09+.18*seed(i+3))*t;
     g.beginPath();g.arc(u,v,R,0,TAU);g.fillStyle=i%3?'#24173e99':'#564274aa';g.fill();
     arc(u,v,R,h-1,h+.65,1.4,c+'96');
    }
    sparks(X,Y,r*.66,18);
   }
   return;
  }
  if(e.self||id==='void-step'){
   light(g,x,y-37,54,c,.7);
   if(id==='evasion'||id==='mirage'){
    const n=id==='evasion'?2:4;
    for(let i=0;i<n;i++){
     const h=i*TAU/n+(id==='mirage'?q*1.4:0);
     wisp(x+Math.cos(h)*46*q,y+Math.sin(h)*17,.87);
    }
   }else if(id==='enchant'){
    for(const sign of [-1,1]){
     knife(x+sign*20*q,y-44,-Math.PI/2+sign*(1-q+.42),1.6);
     flare(x+sign*30*q,y-65,17*shine,sign*.6);
    }
   }else{
    for(let i=0;i<3;i++){
     const h=i*TAU/3+q*2;
     blade(x,y-32,26+i*5,h,h+1.52,6);
    }
    if(id==='void-step')flare(x,y-32,44*shine,-.62);
   }
   embers(x,y,28,12,66);return;
  }
  const u=X,v=Y-37;
  if(id==='death-seal'){
   const burst=e.detonate;
   const R=burst?12+52*t:travel?53-27*t:26+6*shine;
   light(g,u,v,R*1.45,c);sigil(u,v,R);
   for(let i=0;i<4;i++){
    const b=i*TAU/4+q*1.4;
    knife(u+Math.cos(b)*R,v+Math.sin(b)*R,burst?b:b+Math.PI,.83);
   }
   if(burst){flare(u,v,69*q,.74);sparks(u,v,65,22);}
   else star(g,u,v,12,c,4);
   return;
  }
  if(travel&&['dagger','finisher','reprisal-hit'].includes(id)){
   const U=x+(u-x)*p,W=y-37+(Y-y)*p;
   const L=Math.min(62,Math.hypot(X-x,Y-y)*p);
   g.save();g.translate(U,W);g.rotate(a);
   for(let i=-1;i<=1;i++)line(g,-L,7*i,0,0,i?c+'a0':white,i?2:1);
   light(g,0,0,26,c);
   if(id==='finisher')for(let i=0;i<4;i++)knife(0,0,i*TAU/4+p*7,.89);
   else knife(0,0,id==='dagger'?0:TAU*p,1.18);
   g.restore();return;
  }
  if(travel){
   const angle=({attack:-.4,backstab:.13,assassinate:-1.07,opportunist:.84,heartbreak:-.74,'poison-twin':second ? .83 : -.83})[id]||0;
   g.save();g.translate(u,v);g.scale(side,1);g.rotate(angle);
   if(id==='backstab'||id==='heartbreak'){
    line(g,-58,0,36*t,0,c,6);line(g,-51,0,36*t,0,white,1.6);
    knife(-48+77*t,0,0,1.42);flare(0,0,46*shine);
   }else{
    const L=id==='attack'?32:48;
    blade(0,23,L,-2.78,-2.78+2.52*t,11);
    if(id==='assassinate'||id==='opportunist')blade(0,-26,L,.28,.28+2.55*t,7);
   }
   g.restore();return;
  }
  const size=id==='attack'?26:id==='assassinate'||id==='heartbreak'?61:42;
  const tilt=second ? .82 : -.82;
  flare(u,v,size*q,tilt);sparks(u,v,size,13,a);
  if(id==='poison-twin')embers(u,v+18,31,10,45);
  if(id==='heartbreak'||id==='finisher')for(let i=0;i<6;i++){
   const b=i*TAU/6;shard(g,u+Math.cos(b)*size*t,v+Math.sin(b)*size*t,14*q,c,b+1.57);
  }
 }
 if(rogue){rogueArt();g.restore();return true;}
 if(floor){
  const U=x+(X-x)*t,W=y+(Y-y)*t;
  if(cast){
   if(paladin)seal(x,y,20+16*p,1,8);
   else{
    if(e.self)seal(x,y,22+17*p,1,8);
    const h=e.self?0:a;
    for(let i=0;i<3;i++)arc(x,y,28-9*p,h+i*TAU/3+p,h+i*TAU/3+p+1.3,1.6,c);
   }
  }else if(paladin){
   if(id==='shield')seal(x,y,39,1);
   if(id==='divine-blessing'||id==='purelight')seal(travel?U:X,travel?W:Y,36,1);
   if(['edict','verdict','divine-sentence','judgment'].includes(id))seal(X,Y,36,1,10);
   if(impact&&id==='heavenhammer')shatter(X,Y,61);
   if(impact&&id==='divine-sentence')shatter(X,Y,49);
  }else if(id==='wind')seal(travel?U:X,travel?W:Y,35,1);
  else if(e.self&&id!=='endurance')seal(x,y,34+shine*7,1);
  else if(impact){
   if(id==='break'||id==='armybreaker')shatter(X,Y,67.5);
   if(id==='thunderbreak'&&p<.7)shatter(X,Y,47);
   if(id==='break'||id==='thunderbreak')ring(g,X,Y,32*t,c);
  }
  g.restore();return true;
 }
 // Paladin motifs use the same world coordinates and light primitives as Fighter.
 function cathedral(){
  const gold='#ffd575',sky='#86ebff',ivory='#fffde9';
  const center=e.self||id==='sunlight',u=center?x:X,v=center?y:Y;
  const rise=travel?t:1-p*p;
  function polygon(points,fill,edge=ivory){
   g.beginPath();for(let i=0;i<points.length;i+=2)g.lineTo(points[i],points[i+1]);
   g.closePath();g.fillStyle=fill;g.fill();g.strokeStyle=edge;g.lineWidth=1.25;g.stroke();
  }
  function cross(U,V,k,angle=0){
   g.save();g.translate(U,V);g.rotate(angle);g.scale(k,k);
   polygon([0,-30,6,-23,3,-10,17,-13,23,-7,17,-2,3,-5,5,16,0,29,-5,16,-3,-5,-17,-2,-23,-7,-17,-13,-3,-10,-6,-23],c+'bd');
   shard(g,0,-7,9,ivory);g.restore();
  }
  function hammer(U,V,k,angle){
   g.save();g.translate(U,V);g.rotate(angle);g.scale(k,k);
   light(g,0,0,49,c);
   polygon([-3,7,-4,-47,0,-55,4,-47,3,7],'#95522c',gold);
   for(let i=0;i<4;i++)line(g,-4,-21-i*6,4,-24-i*6,gold,2);
   polygon([-26,-12,-14,-9,0,-14,14,-9,26,-12,26,12,13,10,0,16,-13,10,-26,12],'#814332',gold);
   for(const side of [-1,1]){
    g.save();g.scale(side,1);
    polygon([16,-10,25,-15,30,-10,30,11,24,16,16,10,20,0],c+'ce');
    line(g,6,-5,16,-2,gold,2);line(g,6,5,16,2,gold,2);g.restore();
   }
   polygon([-10,0,0,-12,10,0,0,12],c);star(g,0,0,8,ivory);g.restore();
  }
  function beam(U,V,w,h){
   const grad=g.createLinearGradient(U,V-h,U,V);
   if(grad?.addColorStop){
    grad.addColorStop(0,c+'00');grad.addColorStop(.58,c+'55');grad.addColorStop(1,c+'be');
    g.fillStyle=grad;g.beginPath();g.moveTo(U-w*.6,V);g.lineTo(U-w,V-h);g.lineTo(U+w,V-h);g.lineTo(U+w*.6,V);g.fill();
   }
   for(let i=-2;i<=2;i++){
    const dx=w*i*.39,dy=h*(.56+seed(i+5)*.4);
    line(g,U+dx,V,U+dx,V-dy,i===0?ivory:c+'90',i===0?2.7:1.2);
    star(g,U+dx,V-dy*((seed(i+4)+p)%1),i===0?6:3,ivory);
   }
   light(g,U,V-25,w*2+26,c,.85);
  }
  function bulwark(U,V,k){
   g.save();g.translate(U,V);g.scale(k,k);
   polygon([0,-34,15,-25,29,-24,27,1,20,17,0,34,-20,17,-27,1,-29,-24,-15,-25],'#1748909c',gold);
   polygon([0,-29,23,-19,20,5,16,14,0,27,-16,14,-20,5,-23,-19],c+'44',sky);
   cross(0,-1,.76);flare(0,-6,19,.6);g.restore();
  }
  function sun(U,V,R,n){
   for(let i=0;i<n;i++){
    const b=i*TAU/n+p*.4,d=R*(i%2?.78:1);
    shard(g,U+Math.cos(b)*d,V+Math.sin(b)*d,R*(i%2?.22:.4),i%2?gold:ivory,b+1.57);
   }
   ring(g,U,V,R*.65,c,2);light(g,U,V,R*1.6,c);flare(U,V,R*.83);
  }
  function dragon(h){
   // A curved spine, paired horns and a hinged jaw follow the same moving head.
   g.save();g.translate(u,v);g.rotate(h);
   for(let i=19;i>=0;i--){
    const b=-i*.111,d=r*(.78-.018*i),w=(20-i)*.57+1;
    g.save();g.rotate(b);g.translate(d,0);
    shard(g,w*.85,-2,w*1.7,gold,-.66);
    polygon([-w,-w*.56,0,-w,w,-w*.56,w*.65,w*.6,0,w,-w*.65,w*.6],i%2?'#b53b17':'#e66027',gold);
    g.restore();
   }
   g.translate(r*.78,0);
   for(const side of [-1,1]){
    g.save();g.scale(side,1);
    polygon([2,-1,19,-27,11,-6,19,-9,10,8,4,15,0,10],'#be4315',gold);
    line(g,4,3,10,-1,ivory,2);g.restore();
   }
   polygon([-6,7,6,7,7,15,0,19,-7,15],c,gold);flare(0,21,13,.4);g.restore();
  }
  if(e.phase==='transit'){
   const U=x+(X-x)*p,V=y+(Y-y)*p-52.5*shine;
   wings(U,V-37,.9*shine);light(g,U,V-34,55,c);embers(U,V,38,12,43);
   seal(X,Y,r,1,12);return;
  }
  if(cast){
   light(g,x,y-34,60,c,p);
   if(e.area)seal(x,y,20+16*p,1,8);
   if(e.self||id==='purelight'||id==='celestial-dome')cross(x,y-42,p*.8);
   else flare(x+Math.cos(a)*22,y-38+Math.sin(a)*18,31*p,.65);
   embers(x,y,32,9,48);return;
  }
  if(id==='leap'&&!e.area){wings(u,v-42,.85*(1-p));embers(u,v,40,15,70);return;}
  if(id==='dragonquake'||id==='aftershock-hit'){
   const after=id==='aftershock-hit'||!e.self;
   const spin=travel?3*t:3+p*1.8;
   light(g,u,v,r*1.16,c);ring(g,u,v,r,c,2);
   if(!after){dragon(spin);dragon(spin+Math.PI);}
   if(impact){
    shatter(u,v,r*.92);ring(g,u,v,r*t,ivory,3);sparks(u,v,r*.69,20);
    for(let i=0;i<8;i++){const b=i*TAU/8;beam(u+r*.57*Math.cos(b),v+r*.57*Math.sin(b),7,shine*(after?38:63));}
   }
   return;
  }
  if(id==='celestial-dome'){
   const h=r*rise;
   seal(u,v,r,1,16);
   g.beginPath();g.moveTo(u-r,v);g.bezierCurveTo(u-r,v-h*1.48,u+r,v-h*1.48,u+r,v);
   g.strokeStyle=ivory;g.lineWidth=2;g.stroke();
   g.strokeStyle=c+'99';g.lineWidth=1;
   for(let i=-3;i<=3;i++){
    const dx=r*i/3;
    g.beginPath();g.moveTo(u+dx,v+Math.sqrt(Math.max(0,r*r-dx*dx))*.68);
    g.quadraticCurveTo(u+dx,v-h*.93,u,v-h*1.11);g.stroke();
   }
   cross(u,v-h*1.11,.65);embers(u,v,r,19,r);return;
  }
  if(r>0){
   const R=travel?r*t:r;
   seal(u,v,R,1,16);light(g,u,v,r,c,.8);
   if(id==='protection-seal'){
    for(let i=0;i<6;i++){const b=i*TAU/6+p*.32;bulwark(u+R*.81*Math.cos(b),v+R*.81*Math.sin(b)-17,.51*rise);}
   }else if(id==='sanctuary'){
    wings(u,v-43,rise*1.25);cross(u,v-40,1.35*rise);beam(u,v,26,150*rise);
    for(let i=0;i<8;i++){const b=i*TAU/8;cross(u+R*.85*Math.cos(b),v+R*.85*Math.sin(b)-18*rise,.4);}
   }else if(id==='sunlight'){
    beam(X,Y,16,135*rise);sun(X,Y-83,26*rise,14);
    if(impact&&e.supportLanded!==false)for(let i=0;i<10;i++){const b=i*TAU/10;beam(x+R*.85*Math.cos(b),y+R*.85*Math.sin(b),5,60*shine);}
   }else if(id==='radiance'){
    sun(u,v-42,36*rise,16);if(R>1)for(let i=0;i<8;i++){const b=i*TAU/8+rise;blade(u,v,R*.92,b,b+.55,Math.min(11,R*.5));}
   }else if(id==='leap'){
    wings(u,v-43,1.3*rise);beam(u,v,25,150*rise);
    if(impact){shatter(u,v,r*.92);sparks(u,v,r*.85,17);}
   }
   return;
  }
  const side=u<x?-1:1;
  if(id==='shield'||id==='bash'){
   const U=id==='bash'&&travel?x+(X-x)*t:u;
   if(id==='shield'){wings(u,v-42,rise);embers(u,v,36,13,69);}
   else if(impact){sparks(u,v-38,55,16);ring(g,u,v-38,44*t,ivory,2);}
   bulwark(U,v-38,id==='bash'?.86*rise:rise);return;
  }
  if(id==='divine-blessing'||id==='purelight'){
   const U=travel?x+(u-x)*t:u,V=travel?y+(v-y)*t:v;
   beam(U,V,17,112*rise);embers(U,V,34,14,77);
   if(id==='purelight'){wings(U,V-36,.73*rise);cross(U,V-40,.88);}
   else{sun(U,V-73,26*rise,12);hammer(U,V-30,.63,-.56);}
   return;
  }
  if(id==='attack'||id==='smite'||id==='heavenhammer'){
   const big=id==='heavenhammer',L=big?64:id==='attack'?31:45;
   if(travel){
    const U=x+(u-x)*t,V=y+(v-y)*t-38-(big?95*(1-t):40*shine);
    blade(u,v-12,L,side>0?-2.9:-.24,(side>0?-2.9:-.24)+side*2.56*t,11);
    if(id!=='attack')hammer(U,V,big?1.12:.6,side*(t-1)*1.38);
   }else{
    if(big){beam(u,v,24,144*(1-p));hammer(u,v-38,1-p,.18);}
    if(id==='smite')cross(u,v-42,1-p);
    flare(u,v-38,L*(1-p),.6);sparks(u,v-38,L,14);
   }
   return;
  }

  const height=travel?153*t:153*(1-p*p);
  if(id==='edict'){
   seal(u,v-42,35*rise,1,8);cross(u,v-42,rise);
   for(let i=0;i<4;i++){const b=i*TAU/4+.78;shard(g,u+Math.cos(b)*46*rise,v-42+Math.sin(b)*46*rise,13,gold,b+1.57);}
  }else if(id==='verdict'){
   sun(u,v-48,43*rise,18);wings(u,v-41,.64*rise);
  }else if(id==='divine-sentence'){
   for(const side of [-1,1]){
    g.save();g.translate(u,v-37);g.rotate(side*.55);beam(0,0,12,height);
    cross(0,-69*(1-rise),1.32);g.restore();
   }

  }else{
   beam(u,v,23,height);cross(u,v-39-(1-rise)*75,1.05);
  }
  if(impact){flare(u,v-37,41*(1-p));sparks(u,v-37,53,14);}
 }
 if(paladin){cathedral();g.restore();return true;}
 if(cast){
  const h=e.self?0:a;
  light(g,x,y-35,62,c,.65*p);
  if(e.area&&e.self)seal(x,y,22+17*p,1,8);
  else flare(x+Math.cos(h)*22,y-40+Math.sin(h)*15,25*p,h-.6);
  if(e.area)for(let i=0;i<3;i++)arc(x,y,28-9*p,h+i*TAU/3+p,h+i*TAU/3+p+1.3,1.6,c);
  for(let i=0;i<7;i++){
   const b=i*TAU/7,d=36*(1-p)+8;
   shard(g,x+Math.cos(b)*d,y-30+Math.sin(b)*d,2+3*p,i%2?c:'#fff6de',b+1.57);
  }
 }else if(id==='quake'){
  const L=e.range*S,w=e.width*S/2;
  g.translate(x,y);g.rotate(a);g.beginPath();g.rect(0,-w,L,2*w);g.clip();
  const front=travel?L*t:L;
  g.fillStyle='#33180d66';g.fillRect(0,-w,front,w*2);
  for(let i=0;i<9;i++){
   const d=L*(i+.5)/9;if(d>front)break;
   light(g,d,0,w*1.4,c,.7);
   for(const side of [-1,1]){
    const h=(9+seed(i)*17)*(travel?clamp((front-d)/20):1-p);
    shard(g,d,side*15,h,'#39221c',side*.53);
    shard(g,d-2,side*13,h*.72,'#ca6534',side*.53);
   }
  }
  flare(front,0,w*1.25,1.57);
  for(let j=-1;j<=1;j++){
   g.beginPath();g.moveTo(0,0);
   for(let i=1;i<=18;i++){const d=L*i/18;g.lineTo(Math.min(front,d),j*w*.58*(1-i%3*.13)+Math.sin(i*19+j)*8);if(d>=front)break;}
   for(const [col,size]of [['#341c17',8],[c,3],['#fff9bd',1]]){g.strokeStyle=col;g.lineWidth=size;g.stroke();}
  }
  for(let i=0;i<12;i++){const d=L*(i+.4)/12;if(d<front)shard(g,d,Math.sin(i*7)*w*.75,4+shine*7,i%2?'#915738':c,i);}
  if(travel)line(g,front,-w,front,w,'#fffac3',3);
 }else if(id==='sweep'){
  const half=e.angle/2,L=e.range*S;
  const tip=a-half+2*half*t;
  light(g,x+Math.cos(a)*L*.52,y+Math.sin(a)*L*.52,L*.75,c,.65);
  for(let i=0;i<24;i++){
   const h=a-half+i*2*half/24;if(travel&&h>tip)break;
   const d=L*(.35+.6*seed(i))*(impact?1-.38*p:1);
   shard(g,x+Math.cos(h)*d,y+Math.sin(h)*d,3+seed(i)*6,i%3?c:white,h+1.57);
  }
  if(impact)blade(x,y,L*(1-.23*p),a-half,a+half,16*(1-p));
  if(travel){const h=a-half+2*half*t;blade(x,y,L,a-half,h,19);arc(x,y,L*.73,a-half,h,2,c);}
  else{arc(x,y,L,a-half,a+half,2,c);for(let i=0;i<13;i++){const h=a-half+i*half/6;shard(g,x+Math.cos(h)*L*t,y+Math.sin(h)*L*t,6*(1-p),c,h+1.57);}}
 }else if(id==='bloodstorm'){
  const spin=travel?3*t:3+p*1.3;
  light(g,x,y,r,c,.85);
  for(let i=0;i<8;i++){
   const h=spin+i*TAU/8;
   g.beginPath();g.moveTo(x+r*.92*Math.cos(h),y+r*.92*Math.sin(h));
   g.quadraticCurveTo(x+r*.6*Math.cos(h-.8),y+r*.6*Math.sin(h-.8),x+18*Math.cos(h-1.3),y+18*Math.sin(h-1.3));
   g.strokeStyle=c+'ab';g.lineWidth=5;g.stroke();g.lineWidth=1;g.strokeStyle='#ffd1b1';g.stroke();
   const d=r*(impact?1-t:t);
   star(g,x+d*Math.cos(h),y+d*Math.sin(h),5,white);
  }
  if(impact)flare(x,y-32,34*shine);
  for(let i=0;i<8;i++){const h=i*TAU/8+spin;blade(x,y,r*(travel?.34+.66*t:1),h-.72,h,travel?14:6);if(impact)shard(g,x+Math.cos(h)*r*(1-p),y+Math.sin(h)*r*(1-p)-25*p,6,c,h);}
 }else if(id==='endurance'){
  for(let i=0;i<(e.stacks||1);i++){
   const v=y-48-i*8-18*t;
   line(g,x-14,v+7,x,v,c,3);line(g,x,v,x+14,v+7,c,3);
   star(g,x,v,4,'#fffbdc');
  }
  sparks(x,y-30,38,10);
 }else if(id==='iron-aegis'&&e.self){
  light(g,x,y-38,64,c);seal(x,y,42,.68,10);
  g.save();g.translate(x,y-38);g.scale(1,1.23);
  for(let i=0;i<6;i++){g.rotate(TAU/6);arc(0,0,39,.06,.98,4,c+'bb');shard(g,39,0,7,white,1.57);}
  g.restore();
  shieldGlyph(g,x,y-39,18+5*shine,c);
  for(let i=0;i<3;i++)arc(x,y-37,30,i*TAU/3+t,i*TAU/3+t+1.8,2,c);
 }else if(id==='rally'||id==='iron-aegis'){
  const wave=travel?r*t:r;
  light(g,x,y,r,c,.55);
  if(id==='rally'){
   seal(x,y,wave,1,16);
   for(let i=0;i<12;i++){
    const h=i*TAU/12;
    shard(g,x+wave*.75*Math.cos(h),y+wave*.75*Math.sin(h),16*shine,c,h+1.57);
   }
  }else{
   for(let i=0;i<26;i++){
    const h=i*2.4,d=r*t*(.35+.65*seed(i));
    shard(g,x+Math.cos(h)*d,y+Math.sin(h)*d-23*shine,shine*(8+13*seed(i)),i%3?c:white,h+p*5);
   }
   flare(x,y-15,62*(1-p));
  }
  ring(g,x,y,r*t,c,travel?3:1.5);
  for(let i=0;i<8;i++){const h=i*TAU/8,u=x+Math.cos(h)*r*t,v=y+Math.sin(h)*r*t;
   if(id==='rally')arc(u,v,8,h-1,h+1,2,'#ffebac');
   else shard(g,u,v,5+shine*5,'#c3faff',h);}
  if(id==='iron-aegis')sparks(x,y,r,18);
  else for(let i=0;i<3;i++)arc(x,y-44,12+i*8+8*p,3.6,5.82,2,c);
 }else if(id==='wind'){
  const u=travel?x+(X-x)*t:X,v=travel?y+(Y-y)*t:Y;
  light(g,u,v-37,61,c);
  for(let i=0;i<3;i++){
   const h=i*TAU/3+5*p;
   g.beginPath();g.moveTo(u+Math.cos(h)*32,v);g.bezierCurveTo(u+56,v-27,u-56,v-52,u+Math.cos(h)*22,v-86);
   g.strokeStyle=c+'aa';g.lineWidth=2;g.stroke();
  }
  if(impact)wings(u,v-43,shine*.62);
  for(let i=0;i<10;i++){const b=i*2.4+p*4;star(g,u+Math.cos(b)*21,v-8-((i/10+p)%1)*61,2+i%4,i%2?c:'#dcffdb');}
  line(g,u-8,v-40,u+8,v-40,c,4);line(g,u,v-48,u,v-32,c,4);
 }else if(e.self){
  const R=25+shine*7;
  light(g,x,y-37,67,c,.8);
  embers(x,y,R+7,15,85);
  if(id==='golden'||id==='ascendance'){
   wings(x,y-38,(id==='golden'?.76:1.04)*(travel?t:1-p*p));
   if(id==='ascendance')flare(x,y-80,36,0);
  }
  if(id==='counter'){blade(x,y-39,R+8,1+p,3+p,6);blade(x,y-39,R+8,4+p,6+p,6);}
  if(id==='blood-pact')for(let i=0;i<6;i++){
   const h=i*TAU/6+3*p,d=48*(1-p);
   shard(g,x+Math.cos(h)*d,y-35+Math.sin(h)*d,8,'#ff5273',h);
  }
  if(id==='golden'){for(let i=-1;i<=1;i++)shieldGlyph(g,x+i*21,y-35+Math.abs(i)*8,17-Math.abs(i)*6,c);}
  else if(id==='counter'){for(const side of [-1,1]){line(g,x-17*side,y-16,x+17*side,y-62,c,4);line(g,x-14*side,y-19,x+17*side,y-62,'#fff',1);}star(g,x,y-39,10,c);}
  else if(id==='blood-pact'){for(let i=0;i<3;i++){const h=i*TAU/3+4*p;blade(x,y-34,R*(1-.6*p),h,h+1.7,6);}}
  else{for(let i=-3;i<=3;i++){const u=x+i*9;line(g,u,y-4,u,y-12-(88-15*Math.abs(i))*shine,i%2?c:'#fff4bd',2);star(g,u,y-12-(88-15*Math.abs(i))*shine,5,c);}arc(x,y-79,15,0,Math.PI,2,c);}
 }else{
  const u=X,v=Y-38;
  const heavy=id==='break'||id==='armybreaker'||id==='thunderbreak';
  const size=heavy?75:id==='attack'?35:53;
  light(g,u,v,size,c,travel?.75:1-p);
  if(travel){
   const h=({strike:-.95,bleed:.85,break:1.48,dusk:-.2,thunderbreak:1.62,armybreaker:.52,combo:-.72,riposte:-1.25})[id]??.32;
   g.translate(u,v);g.rotate((Math.atan2(Y-y,Math.abs(X-x))+h)*(X<x?-1:1));
   const L=id==='armybreaker'?65:id==='attack'?34:48;
   if(id==='armybreaker'||id==='combo')blade(0,-21,L*.91,.22,.22+2.72*t,12);
   if(id==='dusk')for(let i=0;i<5;i++)shard(g,(i-2)*17,-50+60*t,17,c,.48);
   if(id==='riposte'||id==='strike')flare(0,0,54*shine,-.78);
   blade(0,28,L,-2.85,-2.85+2.65*t,id==='break'?17:10);
   if(['dusk','combo','bleed','armybreaker'].includes(id))for(let i=1;i<=(id==='armybreaker'?3:2);i++)blade(-i*5,28+i*7,L*.9,-2.8,-2.8+2.5*t,4);
   if(id==='thunderbreak')for(let j=0;j<2;j++){g.beginPath();g.moveTo(-80,j*8);for(let i=1;i<=8;i++)g.lineTo(-80+i*10,Math.sin(i*9+j)*9);g.strokeStyle=j?c:'#fff';g.lineWidth=2;g.stroke();}
  }else{

   if(id==='thunderbreak'&&p<.7){bolt(u,v,120,24);bolt(u,v,91,-46);}
   if(id==='dusk'){
    for(let i=0;i<4;i++)blade(u,v,23+24*t,i*1.57+p,i*1.57+p+1.35,9);
   }
   if(id==='armybreaker'||id==='combo'||id==='riposte')flare(u,v,size*(1-p),.72);
   flare(u,v,size*(1-p),id==='break'?1.54:-.5);
   sparks(u,v,size,id==='armybreaker'?22:12,a);
   star(g,u,v,19*(1-p),'#fff7de',id==='break'?7:4);

   if(id==='bleed')for(let i=0;i<6;i++)shard(g,u+Math.sin(i*8)*21,v+p*36-i*2,5,c,.2);
   if(id==='dusk')arc(u,v,28*t,-2.9,1.3,3,c);
  }
 }
 g.restore();return true;
}
// Emit by distance along the clipped path, independent of frame rate.
// The sampler lives only for one move. Petals retain their world positions.
function roseTrail(unit,emit){
 if(unit.companionId!=='samaira'||!liveEffect(unit.buffs?.flourish)||reduced())return null;
 let next=.05,serial=0;
 return (from,to)=>{
  if(!liveEffect(unit.buffs?.flourish)||unit.hp<=0||reduced())return;
  const dx=to.x-from.x,dy=to.y-from.y,len=Math.hypot(dx,dy);
  if(!len)return;
  for(;next<=len;next+=.32){
   const point={x:from.x+dx*next/len,y:from.y+dy*next/len};
   emit({rosePetals:true,ground:true,heading:Math.atan2(dy,dx),serial:serial++},point);
  }
  next-=len;
 };
}
function rosePetals(g,e,p,S){
 if(reduced()||p>=1)return;
 const a=e.heading,cos=Math.cos(a),sin=Math.sin(a);
 for(let j=0;j<3;j++){
  const seed=(e.serial*3+j)*2.39996,wind=Math.sin(seed),t=clamp(p*(1.1+.1*wind));
  const back=6+(1-(1-t)**2)*(18+7*wind);
  const side=wind*8+Math.sin(t*5+seed)*t*19;
  const lift=(1-t)*(16+10*Math.cos(seed))+Math.sin(t*Math.PI)*(12+7*wind);
  g.save();g.translate(e.a.x*S-back*cos-side*sin,e.a.y*S-back*sin+side*cos-lift);
  g.rotate(seed+t*(4+wind*3));g.scale(1,.24+.76*Math.abs(Math.cos(seed+6*t)));
  g.globalAlpha*=Math.min(1,t*9)*(1-t*t);
  g.fillStyle=['#ff4167','#cd1342','#ff8e9c'][j];
  g.beginPath();g.moveTo(-6,0);g.quadraticCurveTo(1,-7,6,-2);g.quadraticCurveTo(6,6,-6,0);g.fill();
  g.strokeStyle='#ffd0b6';g.lineWidth=.9;g.beginPath();g.moveTo(-5,0);g.quadraticCurveTo(0,-4,5,-2);g.stroke();
  g.restore();
 }
}
function render(g,e,progress,S=60){
 if(e.towerMove)return root.RemnantTowerFX.render(g,e,clamp(progress),S,reduced());
 if(e.south)return root.RemnantSouthFX.render(g,e,clamp(progress),S,reduced());
 if(e.coast)return root.RemnantCoastFX.render(g,e,clamp(progress),S,reduced());
 if(e.periodicMark){
  if(e.recipient&&(e.damagePulse||liveEffect(e.recipient.statuses?.[e.statusType])))periodicImpact(g,e,clamp(progress),S);
  return;
 }
 if(e.foxId)return root.RemnantFoxArt.render(g,e,clamp(progress),S,reduced());
 if(e.rosePetals)return rosePetals(g,e,clamp(progress),S);if(e.lifeRay)return lifeRay(g,e,clamp(progress),S);if((e.forestMove||e.ironId||e.somnusId||e.talosId||e.ravenId||e.robinId||e.tideId||e.lionId||e.songId||e.banditId||e.dreamId||e.martialFamily==='Fighter'||e.martialFamily==='Paladin'||e.martialFamily==='Rogue'||e.casterFamily==='Ranger'||e.casterFamily==='Warlock'||e.casterFamily==='Wizard')&&!e.passive&&!reduced()&&martialTrails(g,e,clamp(progress),S))return;if(e.style==='web'){webFX(g,e,clamp(progress),S);return;}renderBase(g,e,progress,S);valeFX(g,e,clamp(progress),S);cinematic(g,e,clamp(progress),S);musicalFX(g,e,clamp(progress),S);martialFX(g,e,clamp(progress),S);casterFX(g,e,clamp(progress),S);companionFX(g,e,clamp(progress),S);statusBurst(g,e,clamp(progress),S);root.RemnantZagreus?.renderFX(g,e,clamp(progress),S);root.RemnantWrathnar?.renderFX(g,e,clamp(progress),S);root.RemnantSativa?.renderFX(g,e,clamp(progress),S);root.RemnantSamaira?.renderFX(g,e,clamp(progress),S);root.RemnantRobin?.renderFX(g,e,clamp(progress),S);root.RemnantBruno?.renderFX(g,e,clamp(progress),S);root.RemnantCarlia?.renderFX(g,e,clamp(progress),S);}

function pose(unit,now,S=60){const leap=unit.samairaMotion;if(leap){const t=clamp((now-leap.start)/leap.duration);if(t<1)return {x:(leap.from.x-leap.to.x)*(1-t)*S,y:(leap.from.y-leap.to.y)*(1-t)*S*(leap.projection??1)-Math.sin(t*Math.PI)*45};delete unit.samairaMotion;}const dodge=Number.isFinite(unit.fxDodge)?clamp((now-unit.fxDodge)/260):0;if(dodge&&dodge<1)return {x:Math.sin(dodge*Math.PI)*11,y:0};const e=unit.fxCast;if(!e)return {x:0,y:0};const p=(now-e.start)/e.duration;if(p<0||p>1||reduced())return {x:0,y:0};const a=Math.atan2(e.point.y-unit.y,e.point.x-unit.x),n=Math.sin(p*Math.PI)*(MELEE.has(e.style)?7:3);return {x:Math.cos(a)*n,y:Math.sin(a)*n-(SUPPORT.has(e.style)?2:0)};}
// Persistent status art uses a tiny lazily painted motif cache shared by all units.
// No particle objects, timers, random rolls or new textures are added to the game.
const motifCache=new Map();
function paintMotif(g,type,color){
 const glow=g.createRadialGradient?.(48,48,2,48,48,46);
 if(glow?.addColorStop){glow.addColorStop(0,color+'99');glow.addColorStop(.45,color+'38');glow.addColorStop(1,color+'00');g.fillStyle=glow;g.fillRect(0,0,96,96);}
 g.fillStyle=color;g.lineCap='round';g.lineJoin='round';
 if(type==='ember'){
  // A curling tongue with a translucent root. Change the bend per layer.
  const bend=color==='#ff5b16'?1:-1;
  const grad=g.createLinearGradient(0,8,0,91);
  grad.addColorStop(0,'#ff4a0b88');grad.addColorStop(.45,color);
  grad.addColorStop(.72,'#ffad1c');grad.addColorStop(1,'#ff450000');
  g.translate(48,0);g.scale(bend,1);
  g.beginPath();g.moveTo(-28,90);g.bezierCurveTo(-49,65,-8,61,-24,39);
  g.bezierCurveTo(-3,42,-16,22,21,3);g.bezierCurveTo(-10,37,41,29,15,55);
  g.quadraticCurveTo(31,54,34,42);g.bezierCurveTo(47,67,16,71,26,91);
  g.fillStyle=grad;g.fill();
  g.beginPath();g.moveTo(-12,83);g.bezierCurveTo(-37,67,10,61,-6,38);
  g.bezierCurveTo(28,57,-2,63,12,80);g.fillStyle='#fff7a4bb';g.fill();
 }else if(type==='flame'){
  const soul=color==='#75dcff',gradient=g.createLinearGradient?.(0,12,0,91);
  if(gradient?.addColorStop){gradient.addColorStop(0,soul?'#b9f7ff':'#fff2a6');gradient.addColorStop(.4,soul?'#65cfff':'#ffc44f');gradient.addColorStop(.8,soul?'#3a8dc6':'#f16827');gradient.addColorStop(1,soul?'#23447900':'#a32c1300');g.fillStyle=gradient;}
  g.beginPath();g.moveTo(45,92);g.bezierCurveTo(2,91,12,62,27,46);g.bezierCurveTo(39,33,34,20,47,5);g.bezierCurveTo(47,33,70,34,66,58);g.bezierCurveTo(76,50,75,42,79,37);g.bezierCurveTo(96,70,88,92,45,92);g.fill();
  g.fillStyle=soul?'#ddfcffbb':'#fff3b8cc';g.beginPath();g.moveTo(47,83);g.bezierCurveTo(31,78,38,63,49,44);g.bezierCurveTo(49,62,66,70,55,83);g.fill();
 }else if(type==='drop'){
  g.fillStyle='#57172c';g.beginPath();g.moveTo(48,11);g.bezierCurveTo(39,35,24,47,27,64);g.bezierCurveTo(30,91,69,90,71,64);g.bezierCurveTo(73,48,55,32,48,11);g.fill();
  g.fillStyle=color;g.beginPath();g.moveTo(48,17);g.bezierCurveTo(45,39,32,49,33,64);g.bezierCurveTo(35,80,59,81,63,65);g.bezierCurveTo(65,49,52,35,48,17);g.fill();line(g,39,58,37,66,'#f59b9d',3);
 }else if(type==='crystal'){
  g.fillStyle='#6cbce988';g.beginPath();g.moveTo(48,8);g.lineTo(72,40);g.lineTo(62,83);g.lineTo(34,87);g.lineTo(23,43);g.closePath();g.fill();
  g.fillStyle='#d7f6ffb8';g.beginPath();g.moveTo(48,8);g.lineTo(48,76);g.lineTo(23,43);g.closePath();g.fill();
  g.fillStyle='#397eae88';g.beginPath();g.moveTo(48,76);g.lineTo(72,40);g.lineTo(62,83);g.lineTo(34,87);g.closePath();g.fill();line(g,48,8,48,76,'#efffff',1.5);line(g,23,43,48,76,'#beebff',1);
 }else if(type==='star'){star(g,48,48,24,color,5);star(g,48,48,12,'#fff4c9',5);}
 else if(type==='skull'){
  ellipse(g,48,41,22,24,color);g.fillRect(36,53,24,15);ellipse(g,39,40,5,6,'#263b3b');ellipse(g,57,40,5,6,'#263b3b');g.fillStyle='#263b3b';g.beginPath();g.moveTo(48,45);g.lineTo(44,52);g.lineTo(52,52);g.fill();for(let i=0;i<3;i++)line(g,41+i*7,60,41+i*7,67,'#263b3b',2);
 }
}
function motif(g,type,color,x,y,w,h,alpha=1,angle=0){
 const key=type+color;let canvas=motifCache.get(key);
 if(!canvas&&root.document){canvas=root.document.createElement('canvas');canvas.width=canvas.height=96;const context=canvas.getContext('2d');if(context){paintMotif(context,type,color);motifCache.set(key,canvas);}else canvas=null;}
 g.save();g.globalAlpha*=alpha;g.translate(x,y);g.rotate(angle);
 if(canvas)g.drawImage(canvas,-w/2,-h/2,w,h);
 else {g.scale(w/96,h/96);g.translate(-48,-48);paintMotif(g,type,color);}
 g.restore();
}
const BODY_STATUS={bleed:'blood',thornScar:'blood',deepWound:'wound',wounded:'wound',burn:'fire',soulFire:'soulfire',poison:'poison',mutantPoison:'poison',parasite:'disease',disease:'disease',root:'roots',entangle:'vines',freeze:'ice',stun:'stun',paralysis:'shock',electricShock:'shock',silence:'silence',blind:'blind',accuracyDown:'blind',slow:'slow',chill:'slow',fieldSlow:'slow',fear:'fear',madness:'fear',armorBreak:'broken',resistBreak:'broken',goldBind:'gold'};
const BUFF_BODY={"foodGingerTea":"power","foodCornCake":"ward","foodFruitCookie":"power","foodMushroomPorridge":"ward","foodCurry":"power","foodSandwich":"power","foodFries":"power","foodBatteredFish":"ward","foodGin":"ward","foodWine":"power","foodMushroomChicken":"power","foodSashimi":"power","foodStew":"power","foodChicken":"power","foodSkewers":"precision","foodGreens":"ward","foodRoast":"power","foodHoneyChicken":"power","foodPepperFish":"precision","foodCabbage":"ward","foodRation":"power","foodHoneyWine":"power","foodBourbon":"ward"};
for(const [family,types]of Object.entries({
 ward:['shield','gearArmor','gearResist','armorWard','iceArmor','damageWard','endurance','controlImmunity','mindField','vanguardOath','thunderArmor','ironAegis','guardianSeal','sunlightWard','celestialDome','fortifiedMagic','demonWard','soulFurnace'],
 heal:['regen','healingAmp','woundedRecovery','pureLight','eternalMana'],
 power:['nextStrike','enchant','empower','courage','warriorBlessing','divineBlessing','arcaneMastery','nextPierce','preyStrike','npcFury','npcPredator','npcVengeance','combination','bloodPact','battleRage','ascendance','rangerFury','soulbreakCharge','remnantCharge','borrowedStats','npcStats','dragonAftershock'],
 precision:['precision','elation','psychicPincer'],haste:['nextMove','stormStride','flourish','celestialStep','executionStep','starPursuit','trapHaste'],
 veil:['evasionBuff','mirage','hide','stalk','mindVeil','hiddenBlades','rangerSmoke','darkShroud'],
 psychic:['psychicSword','psychicWire'],sound:['soundColor','lifelineSong'],charge:['electricCharge','stormRing'],
 waterHarmony:['waterHarmony'],lifeFlow:['lifeFlow'],tide:['tidalForce'],darkArts:['darkArts'],spiritHound:['houndBond'],deathblade:['deathblade'],challenge:['challenge'],retaliate:['counter']
}))for(const type of types)BUFF_BODY[type]=family;
Object.assign(BUFF_BODY,{zagField:'charge',zagRing:'charge',zagChain:'charge',zagStorm:'charge',wrathStand:'ward',wrathLine:'ward',wrathMight:'ward',carliaHarmony:'power',carliaDelay:'ward',carliaStored:'precision',carliaTuning:'precision',carliaGuidance:'power',carliaDuet:'precision',carliaCoda:'ward',brunoVictory:'power',brunoRiposte:'ward',brunoPierce:'precision',stolenMemory:'power',nightmareLink:'ward'});
Object.assign(BODY_STATUS,{zagCharge:'charge',zagMagnet:'chains',wrathDread:'mark',sativaReanimation:'curse',soulGuide:'mark',soulHunt:'mark',carliaResonance:'mark',brunoIntimidate:'weaken',brunoBlur:'blind',brunoTaunt:'mark',brunoOpening:'mark',brunoShatter:'armorCrack',mindBurden:'chains',mindFatigue:'slow',mindSkillLock:'silence',nightmareVessel:'mark',armorBreak:'armorCrack',resistBreak:'resistCrack',lotusWeakness:'resistCrack',robbedStats:'resistCrack',thunderBreak:'armorCrack',waterMark:'waterSeal',threat:'threat',madness:'madness',charm:'charm',mindLock:'chains',soulBind:'chains',sativaCurse:'curse',deathSeal:'curse',soulReap:'curse',soulShock:'fear',offBalance:'slow',weakness:'weaken',divineDot:'holyfire',shotMark:'mark',holyEdict:'mark',twinMark:'mark',disarm:'disarm',shortSight:'blind',chokingSmoke:'blind',mortalWound:'wound',fangBlood:'blood',pull:'chains',knockback:'slow'});
function specialBody(g,family,{w,h},phase,still,effect){
 const rx=Math.min(58,Math.max(17,w*.39)),color=effect.color||'#dfcc88',count=Math.max(1,Math.min(3,effect.stacks||1)),pulse=still?1:.85+.15*Math.sin(phase*1.8);
 if(family==='ward'){
  g.globalAlpha=.11;g.fillStyle=color;g.beginPath();g.ellipse(0,-h*.48,rx*1.1,h*.56,0,0,TAU);g.fill();g.globalAlpha=.55*pulse;g.strokeStyle=color;g.lineWidth=1.1;g.stroke();
  g.globalAlpha=.7;g.strokeStyle='#e7f6f2';g.lineWidth=.6;g.beginPath();g.ellipse(0,-h*.48,rx*1.04,h*.55,-.12,Math.PI*1.07,Math.PI*1.65);g.stroke();
  for(let i=0;i<3;i++){const a=i*TAU/3+phase*.2;shard(g,Math.cos(a)*rx,-h*.45+Math.sin(a)*h*.43,2.5,color,a);}
 }else if(family==='heal'||family==='lifeFlow'){
  const c=family==='lifeFlow'?'#85e4d6':'#b2e79c';motif(g,'glow',c,0,-10,rx*2.3,28,.3);
  for(let i=0;i<3;i++){const p=still?.35:(phase*.24+i/3)%1,x=Math.sin(i*2.4+phase*.3)*rx*.7,y=-8-p*h*.75;g.globalAlpha=.65*(1-p);line(g,x-3,y,x+3,y,c,1.3);line(g,x,y-3,x,y+3,c,1.3);if(family==='lifeFlow')motif(g,'drop','#75dcff',x+5,y+5,6,9,.5);}
 }else if(family==='power'||family==='precision'||family==='challenge'||family==='retaliate'){
  const x=rx*.65,y=-h*.5;motif(g,'glow',color,x,y,27,37,.3);g.globalAlpha=.65*pulse;
  if(family==='precision'){ring(g,x,y,9,color,1);for(let i=0;i<4;i++){const a=i*TAU/4;line(g,x+Math.cos(a)*11,y+Math.sin(a)*11,x+Math.cos(a)*14,y+Math.sin(a)*14,color,1);}}
  else if(family==='retaliate'){g.strokeStyle=color;g.lineWidth=1.5;g.beginPath();g.arc(0,-h*.5,rx*.8,phase*.35,phase*.35+Math.PI*1.5);g.stroke();shard(g,Math.cos(phase*.35)*rx*.8,-h*.5+Math.sin(phase*.35)*rx*.8,4,color,phase*.35);}
  else {for(let i=0;i<3;i++){const t=i/3+(still?0:phase*.2%1),a=t*TAU;shard(g,x+Math.cos(a)*11,y+Math.sin(a)*17,3.5,color,a);}line(g,x-2,y+13,x+3,y-16,'#fff1c8',1);}
 }else if(family==='haste'||family==='veil'||family==='tide'){
  const c=family==='tide'?'#7ce9e7':family==='veil'?'#b59ddb':'#bddad7';g.globalAlpha=.38*pulse;
  for(let i=0;i<2;i++){g.strokeStyle=c;g.lineWidth=i?1:2;g.beginPath();g.ellipse(0,-8-i*h*.25,rx*(1.1-i*.12),7+i*5,-.12,-Math.PI*.1+phase*.2,Math.PI*1.6+phase*.2);g.stroke();}
  if(family==='tide')for(let i=0;i<3;i++)motif(g,'drop',c,Math.sin(phase*.7+i*2.4)*rx,-h*.2-i*13,7,11,.55,.2);
 }else if(family==='waterSeal'||family==='waterHarmony'){
  const c=family==='waterSeal'?'#71d9f5':'#a0f4e7';g.globalAlpha=.6*pulse;g.strokeStyle=c;g.lineWidth=1.2;g.beginPath();g.ellipse(0,0,rx+2,rx*.35,0,0,TAU);g.stroke();g.globalAlpha=.28;g.beginPath();g.ellipse(0,0,rx+7,rx*.48,0,0,TAU);g.stroke();
  g.globalAlpha=.75;for(let i=0;i<(family==='waterHarmony'?2:3);i++){const a=i*TAU/3+phase*.38,x=Math.cos(a)*rx*.8,y=Math.sin(a)*rx*.28;motif(g,'drop',c,x,y-7,8,13,.7,-.2*Math.sin(a));}
  if(family==='waterSeal'){motif(g,'drop','#b4f5ff',0,-h*.48,12,18,.7);g.strokeStyle=c;g.lineWidth=.8;g.beginPath();g.arc(0,-h*.48,11,phase*.3,phase*.3+Math.PI*1.5);g.stroke();}
 }else if(family==='sound'){
  const c='#f3d99a';for(let i=0;i<count;i++){const a=i*TAU/count+phase*.65,x=Math.cos(a)*rx*.8,y=-h*.5+Math.sin(a)*h*.25;g.globalAlpha=.65;ellipse(g,x-2,y+3,3,1.7,c);line(g,x+1,y+3,x+1,y-7,c,1.2);line(g,x+1,y-7,x+6,y-5,c,1.2);}
 }else if(family==='charge'||family==='darkArts'){
  const c=family==='charge'?'#bdadff':'#8fdaaa';for(let i=0;i<count;i++){const a=i*TAU/count+phase*.65,x=Math.cos(a)*rx*.8,y=-h*.6+Math.sin(a)*h*.23;motif(g,'glow',c,x,y,17,17,.6);g.globalAlpha=.8;ellipse(g,x,y,1.6,1.6,c);if(family==='charge')line(g,x-2,y-3,x+2,y+3,'#e9e4ff',.8);}
 }else if(family==='spiritHound'){
  g.globalAlpha=.5;for(let i=0;i<3;i++)shard(g,(i-1)*5,-h*.7,3,'#8ff1ee',.2);motif(g,'glow','#75dcff',0,-h*.7,35,24,.35);
 }else if(family==='deathblade'||family==='psychic'||family==='disarm'){
  const c=family==='deathblade'?'#ef7eab':family==='disarm'?'#c4bdac':'#cbb7ff',x=rx*.8,y=-h*.55;g.globalAlpha=.65;g.save();g.translate(x,y);g.rotate(-.35);shard(g,0,-2,12,c);line(g,-5,6,5,6,c,1.7);line(g,0,6,0,12,c,2);g.restore();
  if(family==='disarm')line(g,x-8,y+11,x+8,y-13,'#eb987e',2);else motif(g,'glow',c,x,y,24,42,.22);
 }else if(family==='charm'){
  const a=phase*.7,x=Math.sin(a)*12,y=-h-9+Math.cos(a)*3;g.globalAlpha=.7;g.fillStyle='#eba9c7';g.beginPath();g.moveTo(x,y+5);g.bezierCurveTo(x-13,y-2,x-5,y-12,x,y-4);g.bezierCurveTo(x+5,y-12,x+13,y-2,x,y+5);g.fill();
 }else if(family==='curse'||family==='chains'||family==='weaken'||family==='mark'||family==='holyfire'){
  const c=family==='holyfire'?'#f5d998':family==='mark'?'#dabd84':'#ad99d5';g.globalAlpha=.55*pulse;sigil(g,0,-h*.45,12,c,phase*.12);
  if(family==='chains'){for(let i=0;i<5;i++){g.save();g.translate((i-2)*rx*.4,-h*.32+(i%2?3:0));g.rotate(-.4);g.strokeStyle=c;g.lineWidth=1.2;g.beginPath();g.ellipse(0,0,5,2.8,0,0,TAU);g.stroke();g.restore();}}
  else if(family==='holyfire')for(let i=0;i<3;i++)motif(g,'flame','#ff9c42',(i-1)*rx*.45,-h*.35,11,h*.5,.4);
  else {for(let i=0;i<3;i++){const p=still?.35:(phase*.22+i/3)%1;shard(g,(i-1)*rx*.4,-h*.2-p*h*.5,2,c,p);}}
 }else return false;
 return true;
}

const liveEffect=e=>!!e&&(e.permanent||e.turns===undefined||e.turns>0);
// Shared ailments have two independent layers. A badge follows its live
// status slot, while a brief hit can finish even on a lethal or final tick.
const periodicColors={burn:'#ff922b',poison:'#a2fa49',bleed:'#ff3558'};
function periodicBadge(g,type,unit,now,effects){
 const color=periodicColors[type],still=reduced();
 let flash=0;
 for(const fx of effects){
  if(!fx.periodicMark||fx.statusType!==type||fx.recipient!==unit)continue;
  const p=(now-fx.start)/fx.duration;
  if(p>=0&&p<1)flash=Math.max(flash,still?.35:Math.sin(Math.PI*Math.sqrt(p))**2*(fx.damagePulse?1:.62));
 }
 const pulse=still?0:Math.sin(now*.004);
 g.save();
 motif(g,'glow',color,0,0,32+flash*20,32+flash*20,.55+.13*pulse+.4*flash);
 g.scale(1+.13*flash,1+.13*flash);
 // Enamel setting with two open arcs leaves space between adjacent marks.
 ellipse(g,0,0,9.5,9.5,'#130e1d');
 ring(g,0,0,8.65,color+'7a',1.25);
 for(const sign of [-1,1]){
  g.beginPath();g.arc(0,0,9,sign*1.57-1.05,sign*1.57+1.05);
  g.strokeStyle=flash>.65?'#fff9cf':color;g.lineWidth=1.4;g.stroke();
  shard(g,sign*9,0,2.3,color,Math.PI/2);
 }
 if(type==='burn'){
  motif(g,'flame',color,0,-.5,15,16+pulse,1,.06*pulse);
  motif(g,'flame','#ffe26c',0,1,8,10);
 }else if(type==='poison'){
  venomSkull(g,0,0,.94);
  ellipse(g,-5,-5,1.4,1.4,'#eeff89');
 }else{
  motif(g,'drop',color,0,0,23,20);
  g.beginPath();g.arc(0,2.5,3,.4,1.9);g.strokeStyle='#ff9093';g.lineWidth=1;g.stroke();
  ellipse(g,-1.5,1.8,1,1.35,'#fff6d5');
 }
 if(flash>0)star(g,5,-6,6*flash,'#fffbc8');
 g.restore();
}
function venomBubble(g,x,y,r,alpha){
 g.save();g.globalAlpha*=alpha;
 ellipse(g,x,y,r,r,'#224319aa');ring(g,x,y,r,'#b5ff3c',1);
 ellipse(g,x-r*.32,y-r*.38,r*.31,r*.24,'#f4ffbc');
 g.restore();
}
function periodicBody(g,type,rx,h,phase,cycle){
 // Keep the three idle trails on different parts of the silhouette.
 if(type==='burn'){
  for(let i=-2;i<=2;i++){
   const x=i*rx*.4,height=h*(.17+.063*Math.sin(phase*5+i*2)+.068*Math.abs(i));
   motif(g,'ember',i%2?'#ff5b16':'#ff851e',x,-height*.43,rx*.83,height,.76,.23*Math.sin(phase*4+i));
   const p=cycle(.89,.21*i);
   shard(g,x+Math.sin(i+phase*3)*4,-h*(.19+p*.39),2.2*(1-p),'#ffdc77',.25);
  }
 }else if(type==='poison'){
  for(let i=0;i<4;i++){
   const p=cycle(.54,i*.25),x=-rx*(.65+.24*Math.sin(i*2+phase*2)),y=-h*(.18+p*.55);
   const alpha=Math.sin(Math.PI*p);
   motif(g,'glow','#82ff35',x,y,rx*1.28,h*.44,alpha*.7);
   venomBubble(g,x,y,1.7+p*2.4,alpha);
  }
 }else{
  for(let i=0;i<2;i++){
   const p=cycle(.82,i*.5),x=rx*(.33+.18*i);
   line(g,x-5,-h*.43+i*4,x+4,-h*.55+i*4,'#6e0027',3);
   line(g,x-5,-h*.43+i*4,x+4,-h*.55+i*4,'#ff4860',1.4);
   motif(g,'drop','#ff2446',x-4,-h*(.43-.36*p*p),12,10+7*p,.96*(1-p**5));
  }
 }
}
function periodicImpact(g,e,p,S){
 const unit=e.recipient,box=statusGeometry(unit,e.start+p*e.duration,S);
 const type=e.statusType,color=periodicColors[type],still=reduced(),tick=e.damagePulse;
 const rx=Math.min(34,Math.max(17,box.w*.39)),h=Math.min(100,box.h);
 const mixed=Object.keys(periodicColors).some(id=>id!==type&&liveEffect(unit.statuses?.[id]));
 // b is already projected by the airborne pass. Only add the animated pose offset.
 g.save();g.translate(e.b.x*S+box.x-unit.x*S,e.b.y*S+box.y-unit.y*S);g.scale(box.scale,box.scale);
 g.lineCap='round';g.shadowBlur=0;
 const surge=still?.4:Math.sin(Math.PI*Math.sqrt(p))**1.4;
 g.globalAlpha*=surge;
 if(still){
  motif(g,'glow',color,0,-h*.36,rx*2,h*.6);
 }else if(type==='burn'){
  const height=h*(tick?.68:.4)*(mixed?.63:1);
  motif(g,'glow','#ff6514',0,-height*.4,rx*3.7,height*1.7);
  for(let i=-3;i<=3;i++){
   const x=i*rx*.33,tall=height*(.51+.25*Math.cos(i*2.2+p*10)+.14*Math.abs(i)+.15*surge);
   motif(g,'ember',i%2?'#ff5b16':'#ff851e',x,-tall*.46,rx,tall,.84,.32*Math.sin(i*2+p*9));
  }
  for(let i=0;i<14;i++){
   const x=Math.sin(i*4.1)*(rx+10*p),y=-height*(.2+p*(.65+i%4*.26));
   shard(g,x,y,2+i%3,i%2?'#fff39e':color,.3*Math.cos(i));
  }
 }else if(type==='poison'){
  g.translate(-rx*(mixed?.99:.53),-h*.49);
  if(mixed)g.scale(.78,.78);
  const spread=tick?1:.62;
  motif(g,'glow','#72fa1e',0,0,rx*3.2,h*.92);
  for(let i=0;i<10;i++){
   const a=i*2.4,r=(.25+Math.sqrt(p))*(15+i%4*4)*spread;
   const x=r*Math.cos(a),y=r*Math.sin(a)-18*p;
   const t=clamp(p*2.5-i%4*.25);
   if(t<1)venomBubble(g,x,y,1+(3+i%3)*Math.sin(t*Math.PI),1);
   else star(g,x,y,3*(1-p),'#dbff71');
  }
  venomSkull(g,0,-6*p,(tick?1.65:1.05)*(.55+.45*surge));
 }else{
  g.translate(rx*.26,-h*.45);
  if(mixed)g.scale(.72,.72);
  for(let i=0;i<(tick?3:1);i++){
   const t=clamp(p*3.6-i*.26),y=(i-1)*6,len=(tick?rx:rx*.8)*Math.sin(t*1.57);
   if(!len)continue;
   g.save();g.translate(0,y);g.rotate(-.72);
   g.beginPath();g.moveTo(-len,0);g.quadraticCurveTo(-len*.12,-7,len,0);
   g.quadraticCurveTo(-len*.25,4,-len,0);g.fillStyle='#b50033';g.fill();
   line(g,-len*.8,0,len*.75,-1,'#ff4158',2.3);
   line(g,-len*.45,-1,len*.75,-1,'#ffddd0',1);g.restore();
  }
  for(let i=0;i<(tick?8:4);i++){
   const x=Math.sin(i*4.36+1)*Math.sqrt(p)*rx*1.74;
   const y=h*(p*p*.53-p*(i%4)*.19);
   shard(g,x,y,2.4+i%4,i%2?'#ff2b53':'#960127',x*.036*(1-p));
   ellipse(g,x-.45,y-.35,.65,.95,'#ff9a99');
  }
 }
 g.restore();
}
function statusBody(g,family,box,time,still,effect={}){
 const {w,h}=box,rx=Math.min(58,Math.max(16,w*.39)),phase=still?0:time/1000;
 const cycle=(speed,offset=0)=>still?.35:((phase*speed+offset)%1+1)%1;
 g.save();g.shadowBlur=0;g.lineCap='round';g.lineJoin='round';
 if(Object.hasOwn(periodicColors,effect.type)){periodicBody(g,effect.type,rx,h,phase,cycle);g.restore();return;}
 if(specialBody(g,family,box,phase,still,effect)){g.restore();return;}
 if(family==='fire'||family==='soulfire'){
  const color=family==='soulfire'?'#75dcff':'#ff9c42';motif(g,'glow',color,0,-h*.15,rx*2.5,h*.7,.38);
  for(let i=0;i<5;i++){const p=cycle(.8,i*.219),x=(i-2)*rx*.36+Math.sin(phase*1.4+i)*2,height=h*(.4+.1*Math.sin(phase*3+i)+(i%2?.14:0));motif(g,'flame',color,x,-height*.5+1,rx*.8,height,.62+.17*Math.sin(phase*2+i),Math.sin(phase+i)*.06);if(!still)ellipse(g,x+Math.sin(i+phase)*4,-8-p*h*.8,1,1.4,family==='soulfire'?'#c3f9ff':'#ffe8a0');}
 }else if(family==='blood'||family==='wound'){
  g.globalAlpha=.6;line(g,-rx*.18,-h*.55,rx*.18,-h*.4,'#5f1529',3);line(g,-rx*.12,-h*.55,rx*.22,-h*.4,'#d25a6b',1);
  if(family==='blood'){g.globalAlpha=.2;ellipse(g,0,2,rx*.58,3,'#7b2039');g.globalAlpha=1;for(let i=0;i<3;i++){const p=cycle(.65,i/3);motif(g,'drop','#c73e5a',(i-1)*rx*.43,-h*.34+p*h*.35,8,14,.75*(1-p*.55),-.12);}}
 }else if(family==='poison'||family==='disease'){
  const color=family==='poison'?'#8fce72':'#9a76a7';
  for(let i=0;i<4;i++){const p=cycle(.24,i*.25),x=Math.sin(i*2.4+phase*.5)*rx*.7;g.globalAlpha=1;motif(g,'glow',color,x,-h*.13-p*h*.55,rx*(1.1+p*.5),h*.5,.35*Math.sin((p*.8+.1)*Math.PI));if(family==='poison'&&i<3){g.globalAlpha=.48*(1-p);ring(g,x,-p*h*.65,1.8+p*2,color,.8);}}
  g.globalAlpha=1;motif(g,'skull',color,rx*.8,-h*.64,17,20,.7);
 }else if(family==='roots'||family==='vines'){
  const base=family==='vines'?'#345d39':'#56432f',edge=family==='vines'?'#91ba6b':'#b59c6c';
  for(let i=0;i<3;i++){const y=-3-i*9,sway=still?0:Math.sin(phase*.8+i)*1.1;
   for(const [color,width]of [[base,4],[edge,1.2]]){g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.moveTo(-rx-5+i*2,3);g.bezierCurveTo(-rx-8,-14-i*8,rx+sway,y-8,rx*.75,y-17);g.bezierCurveTo(rx*.65,y-26,-rx*.6,y-16,-rx*.4,y-30);g.stroke();}
   if(family==='vines'){g.save();g.translate(rx*.6,-8-i*12);g.rotate(-.7+i);ellipse(g,0,0,5,2,'#8fae65');g.restore();}}
 }else if(family==='ice'){
  const top=-h*1.04,mid=-h*.55;g.globalAlpha=.18;g.fillStyle='#84cef2';g.beginPath();g.moveTo(-rx,3);g.lineTo(-rx*.85,mid);g.lineTo(-rx*.25,top);g.lineTo(rx*.55,top+h*.08);g.lineTo(rx,mid+h*.1);g.lineTo(rx*.9,3);g.closePath();g.fill();
  for(const [x,y]of [[-rx*.25,top],[rx*.55,top+h*.08],[-rx*.85,mid],[rx,mid+h*.1]]){g.globalAlpha=.12;g.fillStyle=x<0?'#d1f6ff':'#548fd0';g.beginPath();g.moveTo(x,y);g.lineTo(0,-h*.43);g.lineTo(x*.8,2);g.closePath();g.fill();g.globalAlpha=.65;line(g,x,y,0,-h*.43,'#d2f6ff',.7);line(g,0,-h*.43,x*.8,2,'#a8deff',.6);}
  g.globalAlpha=1;for(let i=0;i<4;i++)motif(g,'crystal','#9ddfff',(i-1.5)*rx*.57,-h*.1+(i%2)*4,17,25,.7,i%2?.18:-.18);
  if(!still)for(let i=0;i<3;i++){const p=cycle(.17,i/3);star(g,Math.sin(i*2.4+phase*.2)*rx*.8,-h*.2-p*h*.7,1.2,'#e8fbff');}
 }else if(family==='stun'){
  g.globalAlpha=.42;g.strokeStyle='#d5a955';g.lineWidth=1;g.beginPath();g.ellipse(0,-h-10,19,5,0,0,TAU);g.stroke();g.globalAlpha=1;
  for(let i=0;i<3;i++){const a=phase*1.65+i*TAU/3,y=-h-10+Math.sin(a)*5;motif(g,'star','#f8cf78',Math.cos(a)*19,y,15,15,.65+.2*(1+Math.sin(a))*.5,a*.2);}
 }else if(family==='shock'){
  for(let i=0;i<3;i++){const a=i*TAU/3+phase*.4,x=Math.cos(a)*rx,y=-h*.48+Math.sin(a)*h*.3,j=still?0:Math.sin(phase*4+i)*3;for(const [color,width]of [['#647edb',2.4],['#daf3ff',.8]]){g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.moveTo(x-3,y-9);g.lineTo(x+4+j,y-2);g.lineTo(x-3,y+2);g.lineTo(x+3,y+10);g.stroke();}}
 }else if(family==='silence'){
  g.globalAlpha=.75;ring(g,0,-h*.8,12,'#c6a7ef',1.3);line(g,-9,-h*.8+8,9,-h*.8-8,'#eadbff',1.7);for(let i=0;i<3;i++)line(g,-5+i*5,-h*.8-4,-5+i*5,-h*.8+4,'#ab88ca',.8);
 }else if(family==='slow'){
  g.globalAlpha=.5;g.strokeStyle='#92c5df';g.lineWidth=1.4;for(let i=0;i<2;i++){const y=-7-i*7+(still?0:Math.sin(phase*1.2)*1.2);g.beginPath();g.moveTo(-7,y-3);g.lineTo(0,y);g.lineTo(7,y-3);g.stroke();}for(let i=0;i<3;i++)motif(g,'crystal','#9ddfff',(i-1)*rx*.7,0,10,13,.4,i*.6);
 }else if(family==='blind'){
  motif(g,'glow','#625b86',0,-h*.8,rx*1.5,17,.48);for(let i=0;i<3;i++){g.globalAlpha=.55;ellipse(g,(i-1)*8,-h*.83+(still?0:Math.sin(phase+i)*2),2,2,'#b3a8cc');}
 }else if(family==='fear'){
  for(let i=0;i<3;i++){const a=i*TAU/3+phase*.65;motif(g,'glow','#ad83d1',Math.cos(a)*16,-h-9+Math.sin(a)*5,17,22,.4);}
  motif(g,'skull','#c4a7d9',0,-h-10,16,20,.75);
 }else if(family==='armorCrack'||family==='resistCrack'){
  const c=family==='resistCrack'?'#b8a5e9':'#dba1a3';g.globalAlpha=.6;if(family==='resistCrack')sigil(g,rx*.8,-h*.5,11,c,phase*.12);else shieldGlyph(g,rx*.8,-h*.5,10,c);line(g,rx*.8-6,-h*.5-10,rx*.8+6,-h*.5+10,'#3f323e',3);for(let i=0;i<2;i++){const p=cycle(.35,i*.5);shard(g,rx*.8+(i?5:-5),-h*.35+p*12,2,'#c5b2af',p*2);}
 }else if(family==='gold'){
  g.globalAlpha=.6;for(let i=0;i<4;i++){const a=i*TAU/4+phase*.1,x=Math.cos(a)*rx;line(g,x,2,x,-h*.8,'#efd894',1);ring(g,x,-h*.5,3,'#f9e8b5',.8);}sigil(g,0,0,rx+3,'#e6c478',phase*.1);
 }
 g.restore();
}
function statusGeometry(unit,now,S){
 const art=root.RemnantActors,h=80*(art?.heightFor(unit)||1),pose=art?.layout(unit,0,0,h,now),scale=h/80;
 const width=pose?pose.dw:50,height=pose?pose.dh:h;
 return {x:unit.x*S+(pose?.groundX||0)+(pose?pose.m.offset*h/80+pose.m.facing*(pose.dx+pose.dw/2):0),y:unit.y*S+(pose?.groundY||0)+(pose?pose.m.lift*h/80-(pose.flying?h*(.12+.025*pose.flap):0):0),scale,w:width/scale,h:height/scale};
}

// Show applied effects independently of the cast, even when body auras share a family.
const combatMarks={
 lotusWeakness:'#ff9dce',thornScar:'#f45d85',npcVengeance:'#ff732a',preyStrike:'#99e5ff',npcFury:'#ffac45',
 wrathLine:'#83e8ff',wrathDread:'#ff795b',wrathStand:'#ffd689',wrathMight:'#ffb741',
 controlImmunity:'#ffe699',warriorBlessing:'#ffd472',vanguardOath:'#ffe09c',
 sativaCurse:'#d094ff',soulBind:'#85f8ff',parasite:'#ff90bd',sativaSeal:'#71ffdf',sativaReanimation:'#adff85',
 thunderArmor:'#bba4ff',stormStride:'#82ffff',electricShock:'#faff85',zagRing:'#ffda68',zagField:'#8ebfff',
 zagMagnet:'#ff79ba',zagChain:'#ffa36d',zagStorm:'#e3adff',stormRing:'#c4a1ff',
 soulShock:'#ce99ff',soulFire:'#ff9963',soulGuide:'#72f5ff',soulHunt:'#ee8aff',
 soulOath:'#ffc969',flourish:'#ff768b',houndBond:'#ccabff',
 wounded:'#ff5674',npcPredator:'#ffdb5d',deepWound:'#ff5674',hide:'#d6aaff',empower:'#ffc466',stalk:'#ff72a5',deathblade:'#ffad63',
 robinShadow:'#dd8ccb',robinEscape:'#cb95ff',robinBreath:'#ffba8a',robinPursuit:'#ff6179',
 waterMark:'#51ceff',waterHarmony:'#aafaff',tidalForce:'#59ebff',lifeFlow:'#85ffc6',tideWave:'#95ffdc',tideAccord:'#60ffcb',tideUndertow:'#a3acff',
 swordWard:'#78dfff',lionFist:'#ffa24a',lionPride:'#ffd858',goldMane:'#fff096',
 courage:songColors.courage,lifelineSong:songColors.lifeline,carliaResonance:songColors.resonance,
 carliaHarmony:songColors.harmony,carliaDelay:songColors.delay,carliaStored:'#ffbc76',
 carliaTuning:songColors.tuning,carliaGuidance:songColors.guidance,carliaDuet:songColors.duet,carliaCoda:songColors.coda,
 mindLock:'#a5baff',charm:'#ff99d0',mindVeil:'#7efae2',mindField:'#99d7ff',fieldSlow:'#86baff',
 mindBurden:'#adafff',mindFatigue:'#f3aeff',mindSkillLock:'#f1a6ff',stolenMemory:'#70ebff',
 nightmareVessel:'#f189de',nightmareLink:'#88a8ff',
 burn:'#ff803c',iceArmor:'#80ebff',chill:'#91d6ff',freeze:'#83ffff',paralysis:'#e9aaff',
 arcaneMastery:'#e090ff',fortifiedMagic:'#62c8ff',fangBlood:'#ff5679',disarm:'#ff966c',
 eternalMana:'#a9aaff',goldBind:'#ffd556',
 disease:'#b1f25b',healingAmp:'#73fca9',fear:'#d58aff',soulReap:'#71f8ff',
 darkShroud:'#bda4ff',soulFurnace:'#ff9256',demonWard:'#ae91ff',
 shotMark:'#66ffc0',twinMark:'#8adfff',root:'#f6cb7d',precision:'#ffdd68',starPursuit:'#a7acff',trapHaste:'#9fff64',
 chokingSmoke:'#b7e3d9',rangerFury:'#ff6860',soulbreakCharge:'#73ceff',remnantCharge:'#e395ff',
 robbedStats:'#ee81ff',borrowedStats:'#7eeaff',
 evasionBuff:'#b999ff',nextMove:'#80e7ff',nextPierce:'#ffce76',enchant:'#d593ff',
 weakness:'#d7a1ff',mirage:'#bfb1ff',shortSight:'#ddaaff',celestialStep:'#8affed',
 poison:'#a5ff61',executionStep:'#ad95ff',mortalWound:'#ff6d76',deathSeal:'#ff5989',
 shield:'#70daff',slow:'#8fdffd',stun:'#ffe365',divineDot:'#ff9c50',offBalance:'#ffbe78',
 blind:'#ffe19d',divineBlessing:'#ffdf75',damageWard:'#ffd187',resistBreak:'#d798ff',
 guardianSeal:'#77f7ff',holyEdict:'#ffba55',pureLight:'#84ffda',sunlightWard:'#fff19e',
 silence:'#dfafff',celestialDome:'#91ddff',dragonAftershock:'#ff9451',
 regen:'#63ffae',armorWard:'#ffce59',endurance:'#ffe492',counter:'#acebff',ironAegis:'#68e8ff',
 bloodPact:'#ff638b',battleRage:'#ff9c45',ascendance:'#ffe879',bleed:'#ff5064',
 armorBreak:'#ff9752',accuracyDown:'#ffbc67',thunderBreak:'#92baff',forced:'#ffbe80'
};
function combatMark(g,u,v,type,negative,stacks){
 const c=combatMarks[type],d=negative?1:-1;
 g.save();g.translate(u,v);g.lineWidth=1.35;g.lineJoin='round';g.lineCap='round';
 g.beginPath();g.moveTo(-9,-6*d);g.lineTo(0,-9*d);g.lineTo(9,-6*d);g.lineTo(9,6*d);
 g.lineTo(0,11*d);g.lineTo(-9,6*d);g.closePath();
 g.fillStyle=negative?'#290e20':'#091c29';g.fill();g.strokeStyle=c;g.stroke();
 const stroke=(...points)=>{
  g.beginPath();g.moveTo(points[0],points[1]);
  for(let i=2;i<points.length;i+=2)g.lineTo(points[i],points[i+1]);
  g.strokeStyle=c;g.lineWidth=1.8;g.stroke();
 };
 switch(type){
  case 'wounded':case 'deepWound':stroke(-5,3,1,-5);stroke(-2,5,4,-4);stroke(2,5,5,1);break;
  case 'hide':stroke(-6,0,0,-4,6,0,0,4,-6,0);stroke(-5,5,5,-5);break;
  case 'empower':shard(g,0,0,6,c);stroke(-5,0,5,0);break;
  case 'stalk':stroke(-6,-1,0,-4,6,-1,0,4,-6,-1);ring(g,0,0,1.7,c,1.3);break;
  case 'deathblade':stroke(-5,-5,5,5);stroke(-5,5,5,-5);stroke(-5,2,-2,5);stroke(2,5,5,2);break;
  case 'lotusWeakness':
   for(let j=0;j<4;j++)shard(g,(j-1.5)*3,0,6,j<stacks?c:'#515360');break;
  case 'thornScar':stroke(-6,5,4,-5,1,0,6,-1);stroke(-3,2,-4,-4);break;
  case 'npcVengeance':star(g,0,0,7,c,8);ring(g,0,0,3,'#fffad4',1);break;
  case 'preyStrike':stroke(-6,-4,-4,4,-1,0,1,0,4,4,6,-4);stroke(-5,-4,5,-4);break;
  case 'npcPredator':ring(g,0,0,5,c,1.5);shard(g,0,0,5,c);break;
  case 'npcFury':stroke(-6,-5,-3,0,0,-6,3,0,6,-5,4,4,-4,4,-6,-5);shard(g,0,1,3,c);break;
  case 'wrathStand':case 'controlImmunity':stroke(-5,-4,0,-6,5,-4,4,2,0,6,-4,2,-5,-4);stroke(-2,0,0,2,3,-2);break;
  case 'vanguardOath':case 'wrathLine':stroke(-6,4,-6,-3,-3,0,0,-5,3,0,6,-3,6,4,-6,4);break;
  case 'wrathDread':stroke(-6,-4,0,1,6,-4);stroke(-4,2,0,6,4,2);break;
  case 'warriorBlessing':star(g,0,0,7,c,8);break;
  case 'wrathMight':stroke(-6,-5,-3,0,0,-6,3,0,6,-5,4,4,-4,4,-6,-5);break;
  case 'sativaCurse':stroke(-6,0,0,-4,6,0,0,4,-6,0);ring(g,0,0,2,c,1.4);break;
  case 'sativaReanimation':stroke(-4,1,0,-5,4,1);stroke(0,-4,0,6);break;
  case 'sativaSeal':stroke(-5,-4,0,-6,5,-4,4,2,0,6,-4,2,-5,-4);star(g,0,-1,3,c);break;
  case 'soulBind':ring(g,-2,-2,3,c,1.5);ring(g,2,2,3,c,1.5);break;
  case 'parasite':stroke(-6,0,-4,-4,0,-6,4,-4,6,0,-6,0);stroke(0,0,0,6);break;
  case 'electricShock':stroke(2,-6,-4,1,1,1,-2,6,5,-1,0,-1);break;
  case 'thunderArmor':stroke(-5,-4,0,-6,5,-4,4,2,0,6,-4,2,-5,-4);stroke(1,-3,-1,0,1,0,-1,3);break;
  case 'stormStride':stroke(-6,4,0,0,-6,-4);stroke(0,4,6,0,0,-4);break;
  case 'zagChain':ring(g,-2,-2,3,c,1.5);ring(g,2,2,3,c,1.5);break;
  case 'zagMagnet':stroke(-5,-5,-5,2,-2,5,2,5,5,2,5,-5);stroke(-6,-2,-4,-2);stroke(4,-2,6,-2);break;
  case 'zagRing':case 'stormRing':ring(g,0,0,5,c,1.5);star(g,0,0,4,c,type==='zagRing'?6:4);break;
  case 'zagField':stroke(0,-6,-2,-1,1,-1,-1,4);stroke(-5,2,-5,5,5,5,5,2);break;
  case 'zagStorm':stroke(-5,0,-2,-5,3,-5,6,0,3,5,-2,5,-5,0);star(g,0,0,3,c);break;
  case 'soulShock':stroke(-5,-4,-1,-4,1,0,-1,4,-5,4,-5,-4);stroke(3,-4,6,-4,6,4,3,4);break;
  case 'soulFire':stroke(0,6,-5,2,-4,-4,-2,0,1,-6,5,2,0,6);break;
  case 'soulGuide':ring(g,0,0,5,c,1);star(g,0,0,7,c);break;
  case 'soulHunt':for(let i=-1;i<=1;i++)stroke(i*3-2,5,i*3+2,-5);break;
  case 'soulOath':stroke(-6,-4,0,3,6,-4,4,4,0,6,-4,4,-6,-4);break;
  case 'flourish':star(g,0,0,6,c,6);ring(g,0,0,3,c,1);break;
  case 'houndBond':ring(g,0,2,3,c,2);for(let i=-1;i<=1;i++)ring(g,i*4,-4+Math.abs(i),1,c,1);break;
  case 'robinShadow':stroke(-6,4,-3,-4,0,4);stroke(0,4,3,-4,6,4);break;
  case 'robinEscape':stroke(-6,4,0,-4,5,-4,0,2,-6,4);stroke(-5,0,-2,-4);break;
  case 'robinBreath':stroke(-6,0,-3,0,0,-5,2,5,4,0,6,0);break;
  case 'robinPursuit':ring(g,0,0,4,c,1.4);stroke(0,-6,0,-2);stroke(-6,0,-2,0);stroke(2,0,6,0);stroke(0,2,0,6);break;
  case 'waterMark':stroke(0,-6,4,1,3,4,0,5,-3,4,-4,1,0,-6);stroke(-1,1,0,2);break;
  case 'tidalForce':stroke(-5,4,0,-2,5,4);stroke(-4,-2,0,-6,4,-2);break;
  case 'lifeFlow':stroke(0,-5,0,5);stroke(-5,0,5,0);break;
  case 'waterHarmony':ring(g,0,-1,4,c,1.4);for(let i=0;i<Math.min(2,stacks||1);i++)ellipse(g,i*5-2.5,5,1.6,1.6,c);break;
  case 'tideWave':stroke(-6,2,-3,-2,0,1,3,-3,6,0);stroke(-5,5,-2,2,1,5,4,2);break;
  case 'tideAccord':ring(g,-2,-1,3.8,c,1.4);ring(g,2,1,3.8,c,1.4);break;
  case 'tideUndertow':stroke(-5,-4,0,1,5,-4);stroke(-5,1,0,6,5,1);break;
  case 'swordWard':stroke(-5,-4,0,-5,5,-4,4,2,0,6,-4,2,-5,-4);stroke(0,-2,0,3);break;
  case 'lionFist':for(let i=-1;i<=1;i++)stroke(i*3+1,-4,i*3-1,4);break;
  case 'lionPride':stroke(-6,-4,-3,0,0,-5,3,0,6,-4,4,4,-4,4,-6,-4);break;
  case 'goldMane':star(g,0,0,7,c,8);ring(g,0,0,3,'#8a542b',1);break;
  case 'courage':stroke(-5,0,0,-5,5,0);stroke(-5,5,0,0,5,5);break;
  case 'lifelineSong':stroke(-6,0,-3,0,-1,-5,2,5,4,0,6,0);break;
  case 'carliaResonance':ring(g,0,0,5,c,1);ring(g,0,0,2,c,2);break;
  case 'carliaHarmony':stroke(-5,-4,-4,2,0,5,4,2,5,-4);stroke(0,-5,0,4);break;
  case 'carliaDelay':case 'carliaStored':stroke(-4,-5,4,-5,-4,5,4,5,-4,-5);if(type==='carliaStored')ellipse(g,0,3,2,1,c);break;
  case 'carliaTuning':stroke(-4,-5,-4,0,0,2,4,0,4,-5);stroke(0,2,0,6);break;
  case 'carliaGuidance':stroke(-5,5,0,-6,5,5,0,2,-5,5);break;
  case 'carliaDuet':stroke(-3,3,-3,-4,4,-5,4,2);ellipse(g,-4,3,2.5,2,c);ellipse(g,3,2,2.5,2,c);break;
  case 'carliaCoda':stroke(-5,-4,0,-5,5,-4,4,2,0,6,-4,2,-5,-4);star(g,0,0,3,c);break;
  case 'mindLock':case 'mindSkillLock':
   ring(g,0,-2,3,c,1.6);stroke(-4,0,4,0,4,5,-4,5,-4,0);
   if(type==='mindSkillLock')stroke(-5,5,5,-5);break;
  case 'charm':stroke(0,5,-5,-1,-4,-4,-2,-4,0,-2,2,-4,4,-4,5,-1,0,5);break;
  case 'mindVeil':case 'mindField':dreamEye(g,0,0,6,c);if(type==='mindField')ring(g,0,0,6,c,1);break;
  case 'mindBurden':case 'fieldSlow':stroke(-4,-3,0,0,4,-3);stroke(-4,1,0,4,4,1);break;
  case 'mindFatigue':stroke(-5,-4,5,-4,-4,4,4,4);break;
  case 'stolenMemory':shard(g,0,0,6,c);stroke(-5,-2,-5,2);stroke(5,-2,5,2);break;
  case 'nightmareVessel':case 'nightmareLink':ring(g,-2,-2,3,c,1.4);ring(g,2,2,3,c,1.4);break;
  case 'iceArmor':stroke(-5,-4,0,-6,5,-4,4,1,0,5,-4,1,-5,-4);shard(g,0,-1,3,c);break;
  case 'chill':case 'freeze':
   for(let i=0;i<3;i++)line(g,5*Math.cos(i*TAU/6),5*Math.sin(i*TAU/6),-5*Math.cos(i*TAU/6),-5*Math.sin(i*TAU/6),c,1.6);
   if(type==='freeze')ring(g,0,0,5.4,c,1);break;
  case 'paralysis':stroke(2,-6,-4,1,1,0,-2,6,4,-1,0,0,2,-6);break;
  case 'arcaneMastery':star(g,0,0,6,c,6);break;
  case 'fortifiedMagic':stroke(0,-6,5,-3,5,2,0,5,-5,2,-5,-3,0,-6);stroke(-2,0,0,-3,2,0);break;
  case 'fangBlood':stroke(-5,-4,-3,3,-1,-3,1,-3,3,3,5,-4);shard(g,0,4,2,c);break;
  case 'disarm':stroke(-4,4,4,-4);stroke(-4,-4,4,4);stroke(-5,1,-1,5);break;
  case 'goldBind':ring(g,0,0,4,c,1.8);stroke(-5,0,5,0);stroke(0,-5,0,5);break;
  case 'eternalMana':
   star(g,0,-2,4,c);
   for(let i=0;i<Math.min(3,stacks);i++)line(g,i*4-4,3,i*4-4,5,c,2);break;
  case 'disease':ring(g,0,0,3.5,c,1.6);for(let i=0;i<6;i++)line(g,0,0,5*Math.cos(i*TAU/6),5*Math.sin(i*TAU/6),c,1.3);break;
  case 'healingAmp':stroke(-4,1,4,1);stroke(0,-3,0,5);stroke(-4,-4,0,-6,4,-4);break;
  case 'fear':stroke(-5,-3,-2,-1);stroke(5,-3,2,-1);stroke(-3,4,0,1,3,4);break;
  case 'soulReap':stroke(-3,5,2,-5);stroke(-5,-4,1,-5,5,-2,5,2);break;
  case 'soulFurnace':stroke(-4,-1,-2,1,1,-6,4,1,2,5,-2,5,-4,-1);break;
  case 'demonWard':stroke(0,-6,5,0,0,6,-5,0,0,-6);star(g,0,0,2,c);break;
  case 'darkShroud':
   stroke(-5,-5,0,-3,5,-5,3,0,0,2,-3,0,-5,-5);
   for(let i=0;i<stacks;i++)line(g,i*3-6,4,i*3-6,5,c,1.8);break;
  case 'shotMark':case 'twinMark':
   if(type==='shotMark')ring(g,0,-1,3.8,c,1.6);
   else{stroke(-5,-5,-1,-2,-5,1);stroke(0,-5,4,-2,0,1);}
   for(let i=0;i<stacks;i++)line(g,i*3-6,4,i*3-6,5,c,1.8);break;
  case 'root':stroke(-5,-4,-2,0,-5,4);stroke(5,-4,2,0,5,4);stroke(-4,0,4,0);break;
  case 'precision':ring(g,0,0,4,c,1.5);stroke(-6,0,6,0);stroke(0,-6,0,6);break;
  case 'starPursuit':star(g,0,0,7,c,5);break;
  case 'trapHaste':stroke(-6,-2,0,-5,-2,0,5,-3,-3,5,0,0);break;
  case 'chokingSmoke':stroke(-6,-2,-2,-4,3,-2,6,-4);stroke(-6,2,-2,0,3,2,6,0);break;
  case 'rangerFury':stroke(-6,-4,-4,3,0,-3,4,3,6,-4);stroke(-3,5,3,5);break;
  case 'soulbreakCharge':case 'remnantCharge':
   stroke(-5,5,5,-5,1,-5);stroke(5,-5,5,-1);
   if(type==='remnantCharge')stroke(-1,5,5,-1);else star(g,-4,-3,3,c);break;
  case 'borrowedStats':case 'robbedStats':
   stroke(-5,0,0,5*d,5,0);stroke(0,-5*d,0,5*d);break;
  case 'evasionBuff':stroke(-6,4,-2,-4,1,-4,-3,4);stroke(2,4,6,-4);break;
  case 'nextMove':stroke(-5,5,0,0,-5,-5);stroke(0,5,5,0,0,-5);break;
  case 'nextPierce':stroke(-5,5,5,-5,4,0);stroke(5,-5,0,-4);stroke(-5,-1,1,5);break;
  case 'enchant':stroke(-5,5,3,-3,5,-6);star(g,-3,-3,4,c);stroke(-5,0,0,5);break;
  case 'weakness':stroke(-5,-5,0,0,5,-5);stroke(0,0,0,6);stroke(-4,2,0,6,4,2);break;
  case 'mirage':ring(g,-2,-1,3.5,c,1.2);ring(g,2,-1,3.5,c,1.2);
   for(let i=0;i<stacks;i++)shard(g,i*3-4.5,5,2,'#fff');break;
  case 'shortSight':stroke(-6,-1,-3,2,3,2,6,-1);stroke(-4,2,-5,4);stroke(4,2,5,4);break;
  case 'celestialStep':for(let i=0;i<stacks;i++){const b=i*TAU/5-1.57;shard(g,4*Math.cos(b),4*Math.sin(b),3,c,b+1.57);}break;
  case 'executionStep':stroke(-6,5,0,-6,6,5,0,2,-6,5);break;
  case 'mortalWound':stroke(-5,-1,5,-1);stroke(0,-6,0,4);line(g,-6,5,6,-6,'#ffeded',2);break;
  case 'deathSeal':ring(g,0,0,5.5,c,1.3);star(g,0,0,5,c);break;
  case 'slow':stroke(-5,-4,0,0,5,-4);stroke(-5,1,0,5,5,1);break;
  case 'stun':star(g,0,0,7,c,5);break;
  case 'divineDot':stroke(-4,4,-5,0,-2,-3,-2,1,2,-6,5,1,3,5,-4,4);break;
  case 'offBalance':stroke(-6,3,6,-2);stroke(-2,6,0,2,3,6);break;
  case 'blind':stroke(-6,0,0,-4,6,0,0,4,-6,0);stroke(-5,5,5,-5);break;
  case 'divineBlessing':stroke(0,-6,0,6);stroke(-5,-2,5,-2);break;
  case 'damageWard':case 'guardianSeal':case 'shield':
   stroke(-6,-4,0,-6,6,-4,5,2,0,6,-5,2,-6,-4);
   if(type==='damageWard')stroke(-3,0,3,0);
   if(type==='guardianSeal')stroke(-3,0,0,2,3,-2);break;
  case 'resistBreak':stroke(-1,-5,-6,0,-2,5);stroke(2,-5,6,0,2,5);stroke(1,-6,-1,0,1,0,-1,6);break;
  case 'holyEdict':stroke(0,-6,5,0,0,6,-5,0,0,-6);star(g,0,0,3,c);break;
  case 'pureLight':star(g,0,0,7,c);star(g,4,-4,2,c);break;
  case 'sunlightWard':ring(g,0,0,3,c,1.6);for(let i=0;i<8;i++){g.rotate(TAU/8);stroke(5,0,6,0);}break;
  case 'silence':ring(g,0,0,5,c,1.6);stroke(-5,5,5,-5);break;
  case 'celestialDome':stroke(-6,3,-4,-3,0,-6,4,-3,6,3,-6,3);stroke(0,-5,0,3);break;
  case 'dragonAftershock':stroke(-6,1,-3,1,-1,-5,2,5,4,0,6,0);break;
  case 'regen':line(g,-5,0,5,0,c,3);line(g,0,-5,0,5,c,3);break;
  case 'armorWard':case 'ironAegis':
   stroke(-5,-4,0,-6,5,-4,4,2,0,6,-4,2,-5,-4);
   if(type==='ironAegis')star(g,0,-1,4,c);else stroke(0,-4,0,3);break;
  case 'counter':stroke(-5,-5,5,5);stroke(5,-5,-5,5);stroke(-5,2,-2,5);stroke(5,2,2,5);break;
  case 'bloodPact':
   g.beginPath();g.moveTo(0,-6);g.bezierCurveTo(-14,10,14,10,0,-6);g.fillStyle=c;g.fill();
   if(type==='bloodPact')line(g,-2,1,2,1,'#43142a',1.6);break;
  case 'armorBreak':stroke(-2,-5,-6,-4,-5,1,-2,4);stroke(2,-5,6,-4,5,1,2,4);stroke(1,-6,-1,0,1,0,-1,6);break;
  case 'accuracyDown':ring(g,0,0,4.6,c,1.5);stroke(-6,6,6,-6);break;
  case 'battleRage':stroke(-5,4,0,-1,5,4);stroke(-5,-1,0,-6,5,-1);break;
  case 'thunderBreak':stroke(3,-6,-4,1,2,1,-3,7);break;
  case 'ascendance':stroke(-6,-3,-3,0,0,-5,3,0,6,-3,4,4,-4,4,-6,-3);break;
  case 'endurance':
   for(let i=0;i<stacks;i++){const y=4-i*3;stroke(-5,y,0,y-2,5,y);}break;
  case 'forced':stroke(-5,-4,-1,0,-5,4);stroke(1,-4,5,0,1,4);break;
 }
 g.restore();
}
// Track display progress independently for every source, outside combat saves.
const chargeProgress=new WeakMap();
// Each skull represents one live layer of Dị Độc, including spread and revived allies.
function venomSkull(g,x,y,size){
 g.save();g.translate(x,y);g.scale(size,size);
 light(g,0,0,13,'#62ff90',.87);
 g.beginPath();g.arc(0,-1,5.7,2.55,TAU+.59);
 g.lineTo(3.5,3.5);g.lineTo(3,6);g.lineTo(-3,6);g.lineTo(-3.5,3.5);g.closePath();
 g.lineWidth=2.1;g.strokeStyle='#03251e';g.stroke();g.fillStyle='#b5ff91';g.fill();
 g.fillStyle='#103326';
 for(const sign of [-1,1]){
  g.beginPath();g.ellipse(sign*2.35,-.55,1.85,1.38,-sign*.46,0,TAU);g.fill();
  line(g,sign,4,sign,6,'#103326',.9);
 }
 shard(g,0,2,1.5,'#103326');line(g,-2,-5,1,-5,'#f6ffe2',1.25);
 g.restore();
}
function behindActor(g,unit,now,S=60){
 const poison=unit.statuses?.mutantPoison;
 if(unit.hp>0&&liveEffect(poison))venomOrbit(g,statusGeometry(unit,now,S),poison.stacks??1,now,true);
}
function venomOrbit(g,box,count,now,behind=false){
 const still=reduced(),clock=still?.57:now*.0021;
 const rx=Math.min(44,Math.max(24,box.w*box.scale*.54)),ry=rx*.58;
 const y=box.y-Math.min(55,box.h*box.scale*.45);
 for(let i=0;i<count;i++){
  const a=clock+i*TAU/count,depth=Math.sin(a),size=.93+.14*depth;
  const point=t=>[box.x+rx*Math.cos(t),y+ry*Math.sin(t)+3*Math.cos(t)];
  g.save();g.globalAlpha*=.9+.1*depth;
  if(!still)for(let j=1;j<6;j++){
   // Each mote can cross the depth plane later than its skull.
   if((Math.sin(a-j*.16)<0)!==behind)continue;
   const [x,v]=point(a-j*.16);
   shard(g,x,v,3.1-j*.46,j%2?'#93ff86':'#46d8a7',a);
  }
  if((depth<0)===behind)venomSkull(g,...point(a),size);
  g.restore();
 }
}
function drawCharges(g,unit,charges,box,now,S,threat,mad){
 if(!charges.length){chargeProgress.delete(unit);return;}
 const still=reduced(),previous=chargeProgress.get(unit)||new Map(),active=new Map();
 chargeProgress.set(unit,active);
 const height=80*(root.RemnantActors?.heightFor(unit)||1);
 const rush=unit.fxRobinRush||unit.samairaMotion||unit.zagMotion||unit.wrathMotion;
 const pose=rush&&now<rush.start+rush.duration?root.RemnantActors?.layout(unit,unit.x*S,unit.y*S,height,now):null;
 const barX=unit.x*S+(pose?.groundX||0),barY=unit.y*S+(pose?.groundY||0)-height-7;
 const transform=g.getTransform(),left=barX+transform.e,top=barY+transform.f;
 const right=g.canvas.width-left,side=right>=Math.min(left,52+22*(charges.length-1)+(mad&&threat?27:0))?1:-1;
 const reserved=side<0?(mad||threat):(mad&&threat);
 const charged=charges.findIndex(([,count])=>count===6);
 charges.forEach(([key,n],index)=>{
  const old=previous.get(key);
  const state=old?.n===n?old:{n,start:now,from:old&&old.n<n?old.n:Math.max(0,n-1)};
  active.set(key,state);
  const q=still?1:clamp((now-state.start)/220),value=state.from+(n-state.from)*q*q*(3-2*q);
  const full=n===6,clock=still?0:now/1000;
  // Keep discharge arcs on the victim, but dock the six-sector badge beside HP.
  if(!still&&index===charged){
   g.save();g.translate(box.x,box.y-Math.min(53,box.h*box.scale*.49));
   for(const sign of [-1,1]){
    const seed=Math.floor(clock*11)+sign;
    g.beginPath();g.moveTo(sign*10,-5);
    for(let i=0;i<=9;i++){
     const a=i/9;
     g.lineTo(sign*(13+Math.sin(a*Math.PI)*13+6*Math.sin(i*7.4+seed*4)),(a-.5)*box.h*box.scale*.85);
    }
    g.strokeStyle='#9854ff77';g.lineWidth=3;g.stroke();
    g.strokeStyle='#affaff';g.lineWidth=1.1;g.stroke();
   }
   g.restore();
  }
  const x=barX+side*((reserved?67:40)+22*index);
  const y=barY+Math.max(0,13-top);
  g.save();g.translate(x,y);g.scale(.59,.59);g.lineJoin='round';g.lineCap='round';
  if(full)light(g,0,0,26+2*Math.sin(clock*6),'#a37aff',.88);
  const corner=(i,R)=>[Math.cos(i*TAU/6-TAU/3)*R,Math.sin(i*TAU/6-TAU/3)*R];
  g.beginPath();for(let i=0;i<6;i++)g.lineTo(...corner(i,16));g.closePath();
  g.fillStyle='#0d1027';g.fill();g.strokeStyle='#04061a';g.lineWidth=3;g.stroke();
  for(let i=0;i<6;i++){
   const f=clamp(value-i),a=corner(i,15),b=corner(i+1,15);
   g.beginPath();g.moveTo(0,0);g.lineTo(...a);g.lineTo(...b);g.closePath();
   g.fillStyle='#2b3253';g.fill();
   if(f>0){
    g.save();g.globalAlpha*=f;
    g.beginPath();g.moveTo(0,0);g.lineTo(...corner(i,15*f));g.lineTo(...corner(i+1,15*f));g.closePath();
    g.fillStyle=full?'#927aff':'#4f9efb';g.fill();g.restore();
   }
   line(g,0,0,...a,'#0c174c',1);
   line(g,...a,...b,'#617198',1);
   if(f>0){g.save();g.globalAlpha*=f;line(g,...a,...b,full?'#dffeff':'#71faff',2);g.restore();}
  }
  g.beginPath();g.moveTo(1,-10);g.lineTo(-6,1);g.lineTo(-1,1);g.lineTo(-3,10);g.lineTo(7,-2);g.lineTo(2,-2);g.lineTo(5,-10);g.closePath();
  g.strokeStyle='#131038';g.lineWidth=2.6;g.stroke();g.fillStyle=full?'#ffffaf':'#ffffff';g.fill();
  if(full)for(let j=0;j<3;j++){
   const h=(clock*3+j*2)%6,i=Math.floor(h),a=corner(i,16),b=corner(i+1,16);
   star(g,a[0]+(h-i)*(b[0]-a[0]),a[1]+(h-i)*(b[1]-a[1]),4,'#ffffff');
  }
  g.restore();
 });
}
function actor(g,unit,now,S=60,fields=[],effects=[]){
 if(unit.hp<=0)return;
 const x=unit.x*S,y=unit.y*S,phase=reduced()?0:now/1300,seen=new Set(),marks=[];let box;
 const charges=[];let threat=0,mad=false;
 if(unit.foeType==='riftEye'&&unit.riftCharges){
  const ready=unit.riftCharges===2;
  g.save();
  for(let i=0;i<2;i++){
   const X=x+(i-.5)*17,Y=y-84;
   if(ready)light(g,X,Y,15+3*Math.sin(phase*11),'#fa53ff');
   shard(g,X,Y,8,i<unit.riftCharges?'#e779ff':'#402549');
   if(i<unit.riftCharges)shard(g,X,Y,4,'#fff1ff');
  }
  g.restore();
 }
 if(unit.buffs?.westRage){
  const n=unit.buffs.westRage.stacks;
  g.save();
  if(n===3){
   for(const side of [-1,1]){
    const B=x+side*18,D=y-46;
    light(g,B,D,23,'#ff3608');
    for(let j=0;j<8;j++){
     const q=(phase*2+j/8)%1;
     shard(g,B+Math.sin(j*9+q*3)*8,D-24*q,9*(1-q),j%2?'#ff4222':'#ffb737',.3*side);
    }
   }
  }
  for(let i=0;i<3;i++){
   const u=x+(i-1)*13,v=y-94;
   if(i<n)light(g,u,v,13,'#ff240c');
   shard(g,u,v,9,i<n?'#ff3724':'#401c17');
   if(i<n)shard(g,u,v,5,'#ffdf8e');
   if(n===3)star(g,u,v,4+2*Math.cos(phase*18),'#fff6ae');
  }
  g.restore();
 }
 g.save();g.shadowBlur=0;
 for(const [group,table]of [['buffs',BUFF_BODY],['statuses',BODY_STATUS]]){
  let generic=0;
  for(const [id,e]of Object.entries(unit[group]||{})){
   if(!liveEffect(e)||id==='shield'&&!(unit.shield>0))continue;
   let type=e.type||id;
   if(type==='westRage')continue;
   if(type==='factoryWard')type='fortifiedMagic';
   if(type==='npcStats'){
    if(unit.foeType==='westTamer'||unit.foeType==='westBreaker')type='npcFury';
    if(unit.foeType==='bronzeAutomaton'&&e.statFlat?.accuracy)type='precision';
    if(unit.foeType==='transcendentMachine'&&e.statPercent?.strength)type='npcFury';
    if(unit.foeType==='primordialMachine'&&e.statFlat?.accuracy)type='fortifiedMagic';
    if(unit.foeType==='electricPython'&&e.statFlat?.evasion)type='evasionBuff';
    if(unit.foeType==='hydraulicMachine'&&e.statFlat?.critChance)type='npcFury';
    if(['ironBoar','lostSentinel','vaulden'].includes(unit.foeType)&&e.statPercent?.armor)type='armorWard';
    if((unit.foeType==='crocodile'||unit.foeType==='poisonSoldier'||unit.foeType==='frontierInfantry'||unit.foeType==='caveApe'||unit.foeType==='venomScorpion')&&e.statPercent?.armor)type='armorWard';
    if((unit.foeType==='darkSorcerer'||unit.foeType==='tombMage')&&e.statPercent?.magicResist)type='fortifiedMagic';
    if((unit.foeType==='bearCub'||unit.foeType==='greatBear')&&e.statFlat?.armorPenetration)type='npcFury';
    if(e.name==='Huyễn Thảo'&&e.statPercent?.magicResist)type='fortifiedMagic';
    if(unit.foeType==='monkey'&&e.statPercent?.evasion)type='evasionBuff';
    if(unit.foeType==='racule'&&e.statFlat?.evasion)type='evasionBuff';
   }
   if(type==='swordWard'||type==='spatialThread'||type==='psychicSword')continue;const family=table[type],def=statusDef(type,unit),key=group+':'+family;
   // Separate sources never combine stacks. A new stack may coexist with madness.
   if(root.RemnantFoxArt.statuses.has(type)){
    box||=statusGeometry(unit,now,S);
    root.RemnantFoxArt.body(g,box,type,e,phase);
    continue;
   }
   if(type==='mutantPoison'){
    box||=statusGeometry(unit,now,S);
    venomOrbit(g,box,e.stacks??1,now);
    continue;
   }
   if(type==='zagCharge'||id.startsWith('zagCharge:')){
    if(e.stacks>0)charges.push([id,Math.min(6,e.stacks)]);
    continue;
   }
   if(type==='threat'||type.startsWith('threat:')){threat=Math.max(threat,Math.min(2,e.stacks||1));continue;}
   if(type==='madness'){mad=true;continue;}
   if(type!=='swordWard'&&type!=='celestialDome'&&!(type==='shield'&&(!unit.shield||liveEffect(unit.buffs?.ironAegis)))&&Object.hasOwn(combatMarks,type)&&!seen.has(type)){
    seen.add(type);marks.push({type,negative:group==='statuses',stacks:type==='mirage'?Math.max(0,Math.min(4,e.stacks||0)):Math.max(1,Math.min(['celestialStep','shotMark','twinMark','darkShroud'].includes(type)?5:4,e.stacks||1))});
   }
   if(family){
    if(seen.has(key))continue;seen.add(key);box||=statusGeometry(unit,now,S);
    g.save();g.translate(box.x,box.y);g.scale(box.scale,box.scale);g.globalAlpha=1;
    statusBody(g,family,box,now,reduced(),{...e,color:def.color});g.restore();
   }else if(generic++<4){g.globalAlpha=.45;glyph(g,def.style,x+28+(generic%2)*15,y-30-Math.floor(generic/2)*16,7,def.color,phase);}
  }
 }
 if(fields.some(f=>f.type==='celestialDome'&&f.owner.team===unit.team&&liveEffect(f)&&Math.hypot(unit.x-f.x,unit.y-f.y)<=f.radius+1e-9)){
  marks.push({type:'celestialDome',negative:false});
 }
 if(fields.some(f=>f.type==='swordWard'&&f.owner.team===unit.team&&Math.hypot(unit.x-f.x,unit.y-f.y)<=f.radius+1e-9))
  marks.push({type:'swordWard',negative:false});
 if(charges.length)box||=statusGeometry(unit,now,S);
 g.globalAlpha=1;drawCharges(g,unit,charges,box,now,S,threat,mad);
 if(mad||threat){
  const bar=y-80*(root.RemnantActors?.heightFor(unit)||1)-7;
  if(mad)dreamMark(g,x-47,bar,3,now);
  if(threat)dreamMark(g,x+(mad?40:-40),bar,threat,now);
 }
 if(unit.fxForcedMove)marks.push({type:'forced',negative:true});
 if(marks.length){
  box||=statusGeometry(unit,now,S);g.globalAlpha=1;
  const rows=[0,0];
  for(const mark of marks){
   const index=rows[+mark.negative]++,side=mark.negative?1:-1;
   const dx=Math.min(38,Math.max(23,box.w*box.scale*.36))+21*Math.floor(index/3);
   const u=box.x+side*dx,v=box.y-Math.min(62,box.h*box.scale*.68)+22*(index%3);
   if(Object.hasOwn(periodicColors,mark.type)){
    g.save();g.translate(u,v);periodicBadge(g,mark.type,unit,now,effects);g.restore();
   }else combatMark(g,u,v,mark.type,mark.negative,mark.stacks);
  }
 }
 g.restore();
}
function ground(g,object,now,S=60){
 if(object.skill.id==='wizard-poison-pool')return acidPool(g,object.x*S,object.y*S,object.radius*S,now);
 const id=object.skill.id?.replace(/^ranger-/,'');
 if(['snare','thorns','venomtrap'].includes(id)&&object.skill.id.startsWith('ranger-')){
  rangerTrap(g,id,object.x*S,object.y*S,object.radius*S,reduced()?0:now/650);return;
 }
 const def=describe(object.skill),x=object.x*S,y=object.y*S,r=object.radius*S,p=reduced()?0:now/1600;g.save();g.globalAlpha=.7;g.shadowColor=def.color;g.shadowBlur=5;if(object.visited){g.fillStyle=COLORS.poison+'28';g.beginPath();g.arc(x,y,r,0,TAU);g.fill();ring(g,x,y,r,COLORS.poison,1.5);for(let i=0;i<10;i++){const a=i*2.4,rr=(.2+(i%4)*.2)*r;ellipse(g,x+Math.cos(a+p*.1)*rr,y+Math.sin(a+p*.1)*rr,3+Math.sin(p+i)*1.5,3,COLORS.poison);}}else{ring(g,x,y,r,def.color,1);if(def.style==='snare'){for(let side of [-1,1]){g.strokeStyle=COLORS.steel;g.lineWidth=3;g.beginPath();g.arc(x,y,19,side<0?Math.PI:0,side<0?TAU:Math.PI);g.stroke();for(let i=0;i<5;i++)shard(g,x-16+i*8,y+side*12,6,COLORS.steel,side<0?0:Math.PI);}}else for(let i=0;i<9;i++){const a=i*TAU/9;shard(g,x+Math.cos(a)*19,y+Math.sin(a)*19,9,COLORS.nature,a);}}g.restore();}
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

// Only a projectile or a cast emblem needs its sprite aspect ratio restored.
function uprightArea(e){
 if(e.towerMove)return false;
 if(e.south)return e.phase==='cast'||e.south==='rain'&&e.phase==='travel';
 if(e.coast)return e.phase==='cast'||(e.row===2||e.coast==='salvo')&&e.phase==='travel';
 if(e.foxId)return e.phase==='cast'||e.phase==='travel'&&['line','burst','vortex'].includes(e.foxId);
 if(e.forestType==='westBreaker'&&e.forestMove==='smash'&&e.phase!=='cast')return false;
 if(reduced())return false;
 const cast=e.phase==='cast';
 if(!cast&&(e.phase!=='travel'||e.shape||e.forestType==='tattankhamun'&&e.forestMove==='wrath'||e.forestType==='tombBrawler'&&e.forestMove==='smash'||e.forestMove==='pack'||e.forestMove==='command'||e.forestMove==='slam'||e.forestType==='failedSubject'&&e.forestMove==='roar'||e.forestType==='transcendentMachine'&&e.forestMove==='pulse'))return false;
 return !!(e.forestMove||e.ravenId||e.robinId||e.casterFamily==='Wizard'||e.songId||e.dreamId||cast&&(e.ironId||e.tideId||e.lionId));
}
root.RemnantVFX={volleyInterval:90,uprightArea,behindActor,roseTrail,drawPsychicAnchor,drawPsychicWire,drawMindField,BUFF_BODY,BODY_STATUS,statusBody,statusGeometry,companionFields,CATALOG,STATUS,COLORS,describe,statusDef,duration,entry,render,martialFloor,rangerMist,demonWard,pose,actor,ground,reduced};
})(globalThis);
