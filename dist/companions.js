(function(root){
'use strict';
const R=root.RemnantRules,C=root.RemnantCombat,G=root.RemnantCompanionGear,esc=R.escapeHTML;
const MAX_SKILL_RANK=7,MAX_BASIC_RANK=5;
const CATALOG={
 anastasia:{id:'anastasia',name:'Anastasia Le Fay',role:'THUẬT NỮ TÂM LINH',icon:'◈',color:'#99baff',portrait:'assets/companion-anastasia.webp',base:{strength:1,innerPower:13,armor:7,magicResist:10,health:62,energy:40,internalEnergy:4,accuracy:16,evasion:14,agility:11,speed:6,critChance:5,critDamage:125,damageReduction:0,omniVamp:0},growth:{"strength":0,"innerPower":2,"armor":1.05,"magicResist":1.45,"health":6.5,"energy":3.5,"internalEnergy":0.2,"accuracy":1.1,"evasion":0.9,"agility":0.35}},
 cynthia:{id:'cynthia',name:'Cynthia Aphelion',role:'HẠT SƯ KIÊU NỮ',icon:'♧',color:'#c6adff',portrait:'assets/companion-cynthia.webp',base:{strength:12,innerPower:4,armor:9,magicResist:9,health:70,energy:45,internalEnergy:4,accuracy:16,evasion:8,agility:11,speed:6,critChance:5,critDamage:125,damageReduction:0,omniVamp:0},growth:{"strength":2.4,"innerPower":0.65,"armor":1.7,"magicResist":1.7,"health":7.5,"energy":2.7,"internalEnergy":0.25,"accuracy":1.15,"evasion":0.65,"agility":0.4}},
 fleurdelys:{id:'fleurdelys',name:'Fleurdelys',role:'VŨ PHONG THẦN TỶ',icon:'≈',color:'#8bdde8',portrait:'assets/companion-fleurdelys.webp',base:{strength:4,innerPower:10,armor:9,magicResist:11,health:69,energy:40,internalEnergy:4,accuracy:15,evasion:9,agility:11,speed:6.5,critChance:5,critDamage:125,damageReduction:0,omniVamp:0},growth:{"strength":0.85,"innerPower":1.85,"armor":1.4,"magicResist":1.7,"health":7,"energy":3,"internalEnergy":0.25,"accuracy":1.05,"evasion":0.75,"agility":0.4}},
 bruno:{id:'bruno',name:'Bruno de la Fluente',role:'ĐẠO CHÍCH KIÊU NGẠO',icon:'⚔',color:'#d7b579',portrait:'assets/companion-bruno.webp',base:{strength:14,innerPower:1,armor:7,magicResist:7,health:60,energy:40,internalEnergy:4,accuracy:19,evasion:16,agility:14,speed:6.5,critChance:5,critDamage:125,damageReduction:0,omniVamp:0},growth:{"strength":2.1,"innerPower":0,"armor":1.2,"magicResist":1.2,"health":6.5,"energy":2.8,"internalEnergy":0.25,"accuracy":1.2,"evasion":0.95,"agility":0.5}},
 carlia:{id:'carlia',name:'Carlia Toccata',role:'TIẾNG ĐÀN MỘNG MƠ',icon:'♫',color:'#e5ca7c',portrait:'assets/companion-carlia.webp',base:{strength:1,innerPower:11,armor:6,magicResist:14,health:60,energy:42,internalEnergy:4.5,accuracy:16,evasion:10,speed:6.5,agility:10,critChance:5,critDamage:125,damageReduction:0,omniVamp:0},growth:{"strength":0,"innerPower":1.95,"armor":0.9,"magicResist":2.15,"health":6.5,"energy":3.4,"internalEnergy":0.25,"accuracy":1.1,"evasion":0.6,"agility":0.35}},
 samaira:{"id":"samaira","name":"Samaira Raven","role":"BÔNG HỒNG TỬ THẦN","color":"#7be0e1","portrait":"assets/companion-samairaportrait.png","base":{"strength":14,"innerPower":1,"armor":10,"magicResist":11,"health":66,"energy":35,"internalEnergy":4,"accuracy":20,"evasion":12,"speed":6.5,"agility":11,"critChance":5,"critDamage":125,"damageReduction":0,"omniVamp":0},"growth":{"strength":2.1,"innerPower":0,"armor":1.5,"magicResist":1.55,"health":7,"energy":2.7,"internalEnergy":0.25,"accuracy":1.15,"evasion":0.6,"agility":0.4}},
 sativa:{"id":"sativa","name":"Sativa Somniferum","role":"DƯỢC SƯ KỲ BÍ","icon":"✧","color":"#7cddaf","portrait":"assets/companion-sativaportrait.png","base":{"strength":1,"innerPower":15,"armor":7,"magicResist":13,"health":65,"energy":54,"internalEnergy":4.25,"accuracy":16,"evasion":10,"speed":6,"agility":10,"critChance":5,"critDamage":125,"damageReduction":0,"omniVamp":0,"magicPenetration":0},"growth":{"strength":0,"innerPower":2.4,"armor":1.1,"magicResist":1.9,"health":7,"energy":3.2,"internalEnergy":0.3,"accuracy":1.2,"evasion":0.65,"agility":0.35}},
 zagreus:{"id":"zagreus","name":"Zagreus Aphelion","role":"CƠN THỊNH NỘ TALOS","icon":"ϟ","color":"#bd9ff7","portrait":"assets/companion-zagreusportrait.png","base":{"strength":9,"innerPower":6,"armor":14,"magicResist":9,"health":78,"energy":40,"internalEnergy":4,"accuracy":16,"evasion":11,"speed":6,"agility":8,"critChance":5,"critDamage":125,"damageReduction":0,"omniVamp":0},"growth":{"strength":1.8,"innerPower":0.7,"armor":2.3,"magicResist":1.6,"health":8.5,"energy":2.8,"internalEnergy":0.25,"accuracy":1.1,"evasion":0.8,"agility":0.3}},
 wrathnar:{"id":"wrathnar","name":"Wrathnar","role":"CHIẾN BINH CÔNG LÝ","icon":"⚒","color":"#e4bd74","portrait":"assets/companion-wrathnar.png","base":{"strength":12,"innerPower":1,"armor":14,"magicResist":13,"health":82,"energy":45,"internalEnergy":4,"accuracy":9,"evasion":9,"speed":6,"agility":8,"critChance":5,"critDamage":125,"damageReduction":0,"omniVamp":0,"armorPenetration":0},"growth":{"strength":1.95,"innerPower":0,"armor":2.1,"magicResist":2.05,"health":8.7,"energy":2.7,"internalEnergy":0.25,"accuracy":1,"evasion":0.6,"agility":0.3}},
 robin:{"id":"robin","name":"Robin Black","role":"BÓNG MA TÓC ĐỎ","icon":"◈","color":"#ed8598","portrait":"assets/companion-robinportrait.webp","base":{"strength":14,"innerPower":1,"armor":8,"magicResist":8,"health":59,"energy":40,"internalEnergy":4,"accuracy":19,"evasion":15,"speed":7,"agility":13,"critChance":10,"critDamage":125,"damageReduction":0,"omniVamp":0},"growth":{"strength":2.3,"innerPower":0,"armor":1.25,"magicResist":1.25,"health":6.5,"energy":2.8,"internalEnergy":0.25,"accuracy":1.25,"evasion":0.85,"agility":0.5}}
};
CATALOG.irisha=root.RemnantIrisha.definition;
const STAT_GROWTH_MULTIPLIER=1.25,XP_VERSION=2;
for(const companion of Object.values(CATALOG))for(const key of Object.keys(companion.growth))companion.growth[key]=Number((companion.growth[key]*STAT_GROWTH_MULTIPLIER).toFixed(8));
// Final per-level Cynthia tuning, after the shared growth multiplier.
Object.assign(CATALOG.cynthia.growth,{strength:2.025,innerPower:.91,armor:2.085,magicResist:2.085});
function xpRequired(level){level=R.clampLevel(level);return level===R.MAX_LEVEL?0:Math.max(1,Math.round(R.xpRequired(level)*2/3));}
const LEGACY_XP_TOTALS=[0,0];
for(let level=1;level<R.MAX_LEVEL;level++)LEGACY_XP_TOTALS[level+1]=LEGACY_XP_TOTALS[level]+R.xpRequired(level);
const art=index=>({atlas:'samaira',index}),physical=(min,max,scale=1)=>({damageType:'physical',physical:{min:{base:min,strength:scale},max:{base:max,strength:scale}}});
const NODES=[
 {id:'samaira-shot',name:'Hoàn Hồn Phá',level:1,icon:'✧',get:r=>({kind:'enemy',range:4.5,cost:12,cd:2,...physical(4+3*(r-1),7+3*(r-1)),status:{type:'soulShock',turns:2,chance:25+2.5*(r-1),requiresHit:true}})},
 {id:'samaira-rose',name:'Bông Hồng Hào Hoa',level:5,icon:'❀',get:r=>({kind:'self',range:0,type:'bonus',cost:16,cd:4,buffs:[{type:'flourish',turns:2,amount:1.5,accuracy:6+3*(r-1)}]})},
 {id:'samaira-summon',name:'Triệu Hồi Quỷ Cẩu',level:10,icon:'♞',get:r=>({kind:'area',range:4,type:'bonus',cost:28,cd:10,summon:{rank:r,turns:4,health:[1.05,1.075,1.1,1.125,1.15,1.2,1.25][r-1],defense:[.75,.775,.8,.825,.85,.9,.95][r-1],evasion:[.5,.525,.55,.575,.6,.65,.7][r-1],min:[1.1,1.15,1.2,1.25,1.35,1.45,1.55][r-1],max:[1.25,1.3,1.4,1.45,1.55,1.65,1.75][r-1],chance:30+2.5*(r-1)}})},
 {id:'samaira-slash',name:'Trảm Hồn',level:15,icon:'☾',get:r=>({kind:'dash',dash:true,range:2,shape:'cone',length:1.8,angle:Math.PI/3,cost:28,cd:2,...physical(12+3*(r-1),17+3*(r-1),1.05),drain:.15+.025*(r-1)})},
 {id:'samaira-burst',name:'Đạn Bộc Phá',level:20,icon:'✦',get:r=>({kind:'enemy',range:4.5,radius:2,cost:36,cd:2,...physical([15,18,21,24,27,30,33][r-1],[21,24,27,29,32,35,38][r-1],1.05),status:{type:'soulFire',turns:2,chance:30+2.5*(r-1),requiresHit:true}})},
 {id:'samaira-agile',name:'Nhanh Nhẹn',level:25,activation:'passive',icon:'➶',get:r=>({bonus:{evasion:3*r},passive:{houndCrit:5+2.5*(r-1)}})}
].map((n,i)=>({...n,activation:n.activation||'active',art:art(i+1),prereqs:[]}));
const SATIVA_NODES=[
 {id:'sativa-poison',name:'Độc Chú',level:1,get:r=>({kind:'enemy',range:4.5,cost:14,cd:2,damageType:'magic',magic:{min:{base:3+2*(r-1),innerPower:1},max:{base:7+2*(r-1),innerPower:1}},mutantPoisonBonus:.15})},
 {id:'sativa-curse',name:'Nguyền Rủa',level:5,get:r=>({kind:'enemy',range:4.5,type:'bonus',cost:19,cd:4,aura:{type:'sativaCurse',turns:2,chance:100,ratio:.25,retaliationHealth:.05+.005*(r-1),retaliationPower:.3+.025*(r-1)}})},
 {id:'sativa-vines',name:'Dây Leo Căm Hận',level:10,get:r=>({kind:'area',range:4,radius:2.2,cost:26,cd:4,damageType:'magic',magic:{min:{base:8+3*(r-1),innerPower:1},max:{base:14+3*(r-1),innerPower:1}},status:{type:'entangle',turns:1,chance:35+2.5*(r-1),requiresHit:true}})},
 {id:'sativa-bind',name:'Trói Buộc Linh Hồn',level:15,get:r=>({kind:'enemy',range:4.5,cost:32,cd:4,damageType:'magic',magic:{min:{base:13+3*(r-1),innerPower:1.025},max:{base:19+3*(r-1),innerPower:1.025}},status:{type:'soulBind',turns:2,chance:35+2.5*(r-1),requiresHit:true,healingRatio:.02,healingMin:2}})},
 {id:'sativa-parasite',name:'Nấm Độc Ophyodiceps',level:20,get:r=>({kind:'enemy',range:4.5,type:'bonus',cost:44,cd:4,aura:{type:'parasite',turns:2,chance:100,power:.25+.025*(r-1)}})},
 {id:'sativa-dark',name:'Bí Thuật Hắc Ám',level:25,activation:'passive',get:r=>({bonus:{magicPenetration:2*r},passive:{darkArts:r}})}
].map((n,i)=>({...n,ownerId:'sativa',icon:'✧',activation:n.activation||'active',art:{atlas:'sativa',index:i+1},prereqs:[]}));
const zagreusStrike=(min,max,scale,strength=1)=>({...physical(min,max,strength),secondary:{type:'magic',min:{innerPower:scale},max:{innerPower:scale}}});
const ZAGREUS_NODES=[
 {id:'zagreus-shock',name:'Sốc Điện',level:1,get:r=>({kind:'enemy',range:1.5,cost:11,cd:2,...zagreusStrike(4+2*(r-1),7+2*(r-1),.65+.025*(r-1)),status:{type:'electricShock',turns:1,chance:25+2.5*(r-1),requiresHit:true,power:.25}})},
 {id:'zagreus-armor',name:'Thiểm Lôi Giáp',level:5,get:r=>({kind:'self',range:0,type:'bonus',cost:16,cd:4,buffs:[{type:'thunderArmor',turns:2,chance:25+5*(r-1),ratio:.25,scale:1.25+.025*(r-1),distance:1.5}]})},
 {id:'zagreus-windblade',name:'Phong Lôi Kiếm',level:10,get:r=>({kind:'enemy',range:1.5,cost:22,cd:4,...zagreusStrike(8+3*(r-1),13+3*(r-1),.75+.025*(r-1)),onHitBuffs:[{type:'stormStride',turns:2,amount:1,agility:3+r-1}]})},
 {id:'zagreus-rain',name:'Hoán Vũ Hồi Xuân',level:15,get:r=>({kind:'area',range:4,radius:2,type:'bonus',cost:30,cd:6,damageType:'magic',magic:{min:{innerPower:1.25+.025*(r-1)},max:{innerPower:1.25+.025*(r-1)}},areaHealing:{base:6+3*(r-1),missingRatio:.04+.01*(r-1)}})},
 {id:'zagreus-storm',name:'Bão Tố Nổi Dậy',level:20,get:r=>({kind:'area',range:2.7,shape:'line',width:1.3,cost:35,cd:4,...zagreusStrike(14+3*(r-1),20+3*(r-1),.75+.025*(r-1),1.025),status:{type:'knockback',distance:1.5,chance:35+2.5*(r-1),requiresHit:true,collision:{stunTurns:1,innerScale:.75+.025*(r-1)}}})},
 {id:'zagreus-bloodline',name:'Huyết Thống Talos',level:25,activation:'passive',get:r=>({bonus:{accuracy:2*r,strength:2*r}})}
].map((n,i)=>({...n,ownerId:'zagreus',icon:'ϟ',activation:n.activation||'active',art:{atlas:'zagreus',index:i+1},prereqs:[]}));
const ROBIN_NODES=[
 {id:'robin-twin',name:'Song Đao Huyết Thuật',level:1,get:r=>({kind:'enemy',range:4,maxTargets:2,projectiles:2,cost:10,cd:2,...physical(5+3*(r-1),10+3*(r-1),1+.025*(r-1))})},
 {id:'robin-step',name:'Bộ Pháp Phi Phàm',level:5,get:r=>({kind:'area',range:2.5,teleport:true,overWalls:true,type:'bonus',cost:13,cd:4,buffs:[{type:'empower',turns:2,critBonus:3*r},{type:'stalk',turns:2,healthRatio:.08+.005*(r-1)}]})},
 {id:'robin-darkblade',name:'Đường Kiếm Bóng Tối',level:10,get:r=>({kind:'enemy',range:1.8,cost:21,cd:4,...physical(9+3*(r-1),15+3*(r-1),1+.025*(r-1)),status:{type:'deepWound',turns:2,chance:30+2.5*(r-1),requiresHit:true,healthRatio:.04,accuracyLoss:10},bonusBelow:{threshold:.3,power:.1+.025*(r-1)},guaranteedStatusBelow:.3})},
 {id:'robin-hide',name:'Ẩn Nấp',level:15,get:r=>({kind:'self',range:0,type:'bonus',cost:25,cd:6,buffs:[{type:'hide',turns:2,evasionPercent:.15+.025*(r-1),firstHitReduction:.2+.025*(r-1),guardAvailable:true}]})},
 {id:'robin-dance',name:'Vũ Điệu Ma Pháp',level:20,get:r=>({kind:'area',range:4,radius:2.2,cost:32,cd:4,...physical(15+4*(r-1),21+4*(r-1),1+.025*(r-1)),status:{type:'slow',turns:2,chance:35+2.5*(r-1),requiresHit:true,power:.5}})},
 {id:'robin-deathblade',name:'Lưỡi Đao Tử Thần',level:25,activation:'passive',get:r=>({bonus:{critDamage:3*r},passive:{deathblade:.15+.025*(r-1)}})}
].map((n,i)=>({...n,ownerId:'robin',icon:'✧',activation:n.activation||'active',art:{atlas:'robin',index:i+1},prereqs:[]}));
const WRATHNAR_NODES=[
 {id:'wrathnar-dance',name:'Vũ Điệu Chiến Binh',level:1,get:r=>({kind:'self',range:0,radius:2.4,cost:12,cd:2,...physical(3+3*(r-1),8+3*(r-1)),status:{type:'armorBreak',turns:2,chance:25+2.5*(r-1),requiresHit:true,power:.25}})},
 {id:'wrathnar-guard',name:'Hộ Pháp Kim Cang',level:5,get:r=>({kind:'self',range:0,type:'bonus',cost:16,cd:4,buffs:[{type:'controlImmunity',turns:2}],shieldFlat:10+5*(r-1),shieldHealth:.07+.005*(r-1),shieldTurns:2})},
 {id:'wrathnar-blessing',name:'Thần Linh Ban Phước',level:10,get:r=>({kind:'buff',canSelf:true,range:3,type:'bonus',cost:25,cd:4,buffs:[{type:'warriorBlessing',turns:2,accuracy:3*r,missingRatio:.04+.01*(r-1),minimum:6+3*(r-1)}]})},
 {id:'wrathnar-suppress',name:'Áp Chế',level:15,get:r=>({kind:'area',range:2,shape:'cone',length:2,angle:65*Math.PI/180,cost:25,cd:4,...physical(11+4*(r-1),16+4*(r-1)),status:{type:'pull',meleeRange:1.5,chance:35+2.5*(r-1),requiresHit:true}})},
 {id:'wrathnar-fate',name:'Nhát Rìu Định Mệnh',level:20,get:r=>({kind:'enemy',range:2,teleportToTarget:true,leap:true,cost:38,cd:6,...physical(16+4*(r-1),22+4*(r-1)),trueDamageBelow:.35,resetCooldownOnKill:true})},
 {id:'wrathnar-mastery',name:'Đại Bản Cường Hóa',level:25,activation:'passive',get:r=>({bonus:{armorPenetration:3*r},passive:{woundedRecovery:.02*r}})}
].map((n,i)=>({...n,ownerId:'wrathnar',icon:'⚒',activation:n.activation||'active',art:{atlas:'wrathnar',index:i+1},prereqs:[]}));
const CARLIA_NODES=[
 {id:'carlia-dissonance',name:'Nghịch Âm',level:1,get:r=>({kind:'area',range:4.5,radius:1.5,cost:18,cd:2,damageType:'magic',magic:{min:{base:4+2*(r-1),innerPower:1},max:{base:7+2*(r-1),innerPower:1}},areaShield:{flat:4+2*(r-1),innerPower:.2,turns:2,requiresHit:true}})},
 {id:'carlia-courage',name:'Hòa Âm Dũng Khí',level:5,get:r=>({kind:'buff',canSelf:true,range:4,type:'bonus',cost:25,cd:4,buffs:[{type:'courage',turns:2,power:.1+.025*(r-1)}]})},
 {id:'carlia-serenity',name:'Khúc Nhạc An Lành',level:10,get:r=>({kind:'buff',canSelf:true,range:4,cost:20,cd:2,missingHeal:{flat:4*r,ratio:.04+.005*(r-1),threshold:.35,bonus:.5}})},
 {id:'carlia-shelter',name:'Điệp Khúc Chở Che',level:15,get:r=>({kind:'buff',canSelf:true,range:4,type:'bonus',cost:32,cd:4,shieldFlat:8+3*(r-1),shieldInnerPower:.35+.05*(r-1),shieldTurns:2,cleanse:1,cleanseAllTypes:true})},
 {id:'carlia-concerto',name:'Đại Hòa Tấu Mộng Mơ',level:20,get:r=>({kind:'area',range:4,radius:2,cost:41,cd:6,damageType:'magic',magic:{min:{base:14+2*(r-1),innerPower:1},max:{base:18+2*(r-1),innerPower:1}},areaHealing:{healing:{min:{base:6+2*(r-1),innerPower:.3+.025*(r-1)},max:{base:10+2*(r-1),innerPower:.3+.025*(r-1)}}}})},
 {id:'carlia-echo',name:'Dư Âm Dịu Dàng',level:25,activation:'passive',get:r=>({passive:{supportOutput:.03*r}})}
].map((n,i)=>({...n,ownerId:'carlia',icon:'♫',activation:n.activation||'active',art:{atlas:'carlia',index:i+1,rows:2},prereqs:[]}));
const BRUNO_NODES=[
 {id:'bruno-flank',name:'Chém Xuyên Sườn',level:1,get:r=>({kind:'enemy',range:1.5,cost:10,cd:2,...physical(4+3*(r-1),8+3*(r-1),1.05),flank:2.5})},
 {id:'bruno-challenge',name:'Canh Bạc Kiêu Ngạo',level:5,get:r=>({kind:'enemy',range:2.5,type:'bonus',cost:15,cd:4,challenge:{turns:2,evasion:4+2*(r-1),critBonus:10+5*(r-1)}})},
 {id:'bruno-disarm',name:'Cướp Nhịp',level:10,get:r=>({kind:'enemy',range:1.5,cost:25,cd:2,...physical(7+3*(r-1),11+3*(r-1),1.075),status:{type:'disarm',turns:1,chance:30+2.5*(r-1),requiresHit:true}})},
 {id:'bruno-hook',name:'Dây Móc Đạo Chích',level:15,get:r=>({kind:'area',range:2.5,type:'bonus',cost:32,cd:4,...physical(3+2*(r-1),6+2*(r-1),1.075),grapple:true})},
 {id:'bruno-heist',name:'Cú Cướp Ngoạn Mục',level:20,get:r=>({kind:'enemy',range:1.5,cost:38,cd:4,...physical(16+4*(r-1),22+4*(r-1),1.075),hookCombo:{damage:6+3*(r-1),restoreMove:1}})},
 {id:'bruno-opportunity',name:'Kẻ Cắp Cơ Hội',level:25,activation:'passive',get:r=>({cd:2,bonus:{evasion:2*r},passive:{hookOpportunity:true}})}
].map((n,i)=>({...n,ownerId:'bruno',icon:'⚔',activation:n.activation||'active',art:{atlas:'bruno',index:i+1,rows:2},prereqs:[]}));
const fleurStrike=(min,max,r,innerPower=1,strength=.65)=>({...mindStrike(min,max,innerPower),secondary:{type:'physical',min:{strength:strength+.025*(r-1)},max:{strength:strength+.025*(r-1)}}});
const markRange=(min,max,innerPower)=>({min:{base:min,innerPower},max:{base:max,innerPower}});
const FLEURDELYS_NODES=[
 {id:'fleurdelys-tide',name:'Triều Kiếm',level:1,get:r=>({kind:'enemy',range:1.5,cost:12,cd:2,element:'water',...fleurStrike(4+2*(r-1),8+2*(r-1),r),waterMarkBonus:markRange(2+(r-1),4+(r-1),.35+.025*(r-1))})},
 {id:'fleurdelys-step',name:'Vũ Phong Hồi Bộ',level:5,get:r=>({kind:'dash',dash:true,range:2.5,type:'bonus',cost:15,cd:6,tidalStep:{amount:3*r,critBonus:3*r}})},
 {id:'fleurdelys-wind',name:'Phong Liêm Trảm',level:10,get:r=>({kind:'enemy',range:1.5,cost:24,cd:2,element:'wind',...fleurStrike(12+3*(r-1),16+3*(r-1),r),waterMarkBonus:markRange(3+2*(r-1),6+2*(r-1),.35+.025*(r-1)),waterMarkStun:30+2.5*(r-1)})},
 {id:'fleurdelys-reflux',name:'Lưỡi Kiếm Hồi Lưu',level:15,get:r=>({kind:'area',range:2.5,shape:'line',width:.9,cost:30,cd:4,...fleurStrike(12+4*(r-1),18+4*(r-1),r,.6,.4),returningBlade:true,waterMarkHits:true,waterMarkBonus:markRange(6+3*(r-1),10+3*(r-1),.4+.025*(r-1))})},
 {id:'fleurdelys-rebirth',name:'Thủy Phong Tái Sinh',level:20,get:r=>({kind:'buff',canSelf:true,range:4,cost:50,cd:6,revive:.2+.025*(r-1),lifeFlow:4+(r-1),buffTurns:2})},
 {id:'fleurdelys-harmony',name:'Thủy Phong Giao Hòa',level:25,activation:'passive',get:r=>({passive:{waterHarmony:{evasion:r,magicResist:r+1}}})}
].map((n,i)=>({...n,ownerId:'fleurdelys',icon:'≈',activation:n.activation||'active',art:{atlas:'fleurdelys',index:i+1,rows:2},prereqs:[]}));
const cynthiaStrike=(min,max,r,strength=1,innerPower=.65)=>({...physical(min,max,strength),secondary:{type:'magic',min:{innerPower:innerPower+.025*(r-1)},max:{innerPower:innerPower+.025*(r-1)}}});
const cynthiaHeavy=(min,max,r)=>cynthiaStrike(min+3*(r-1),max+3*(r-1),r,1.025+.025*Math.floor((r-1)/2),.7);
const CYNTHIA_NODES=[
 {id:'cynthia-echo',name:'Lưu Ảnh Trảm',level:1,get:r=>({kind:'enemy',range:1.5,cost:11,cd:2,...cynthiaStrike(4+3*(r-1),8+3*(r-1),r),psychicOrigin:true})},
 {id:'cynthia-force',name:'Tâm Lực Đảo Chiều',level:5,get:r=>({kind:'enemy',range:3,type:'bonus',cost:15,cd:4,damageType:'magic',magic:{min:{innerPower:1+.0025*Math.floor((r-1)/2)},max:{innerPower:1+.0025*Math.floor((r-1)/2)}},psychicForce:true})},
 {id:'cynthia-swap',name:'Hoán Vị Tâm Kiếm',level:10,get:r=>({kind:'self',range:4,type:'bonus',cost:23,cd:4,psychicSwap:true,shieldFlat:8+4*(r-1),shieldInnerPower:.25,shieldTurns:2})},
 {id:'cynthia-thread',name:'Sợi Tơ Không Gian',level:15,activation:'passive',get:r=>({cd:4,passive:{psychicThread:{health:.03+.005*(r-1),chance:35+5*(r-1)}}})},
 {id:'cynthia-pincer',name:'Song Kiếm Khoá Mệnh',level:20,get:r=>({kind:'self',range:0,radius:1.5,cost:39,cd:4,...cynthiaHeavy(23,27,r),psychicCircles:{power:.3+.025*(r-1),armor:.15+.02*(r-1),heal:.08+.01*(r-1)}})},
 {id:'cynthia-aegis',name:'Linh Kiếm Hộ Thân',level:25,get:r=>({kind:'self',range:4,type:'bonus',cost:46,cd:6,psychicWard:{power:.12+.02*(r-1),turns:2,radius:2}})},
 {id:'cynthia-bloodlion',name:'Huyết Sư Toàn Kích',level:30,activation:'passive',get:r=>({cd:2,passive:{psychicBloodlion:.4+.025*(r-1)}})},
 {id:'cynthia-sworddash',name:'Nộ Sư Xuyên Phá',level:35,get:r=>({kind:'area',shape:'line',width:1,range:3+.25*(r-1),cost:54,cd:4,...cynthiaHeavy(42,46,r),psychicDash:true,status:{type:'stun',turns:1,chance:25+5*(r-1),requiresHit:true}})},
 {id:'cynthia-bloodslash',name:'Thị Huyết Cuồng Trảm',level:40,get:r=>({kind:'enemy',range:1.5,cost:59,cd:4,...cynthiaHeavy(49,53,r),psychicOrigin:true,status:{type:'bleed',turns:2,chance:35+5*(r-1),requiresHit:true}})},
 {id:'cynthia-confluence',name:'Lực Hút Vô Hướng',level:45,get:r=>({kind:'self',range:4,shape:'line',width:1,cost:64,cd:6,damageType:'magic',magic:{min:{base:56+3*(r-1),strength:.6,innerPower:1+.025*Math.floor((r-1)/2)},max:{base:60+3*(r-1),strength:.6,innerPower:1+.025*Math.floor((r-1)/2)}},psychicConfluence:true})},
 {id:'cynthia-lionfist',name:'Lạc Sư Quyền',level:50,get:r=>({kind:'self',range:0,type:'bonus',cost:70,cd:6,buffs:[{type:'lionFist',turns:3,power:.02+.005*(r-1)}]})},
 {id:'cynthia-liondance',name:'Nộ Sư Loạn Vũ',level:55,get:r=>({kind:'area',shape:'cone',angle:70*Math.PI/180,range:2.5,length:2.5,cost:76,cd:6,...cynthiaHeavy(75,79,r),psychicOrigin:true,psychicDisarm:25+5*(r-1)})},
 {id:'cynthia-pride',name:'Kiếm Sư Kiêu Hãnh',level:60,activation:'passive',get:r=>({cd:4,passive:{psychicPride:{critChance:4+(r-1),critDamage:10+2*(r-1)}}})},
 {id:'cynthia-goldmane',name:'Hoàng Sư Mao Hộ',level:65,get:r=>({kind:'self',range:0,type:'bonus',cost:84,cd:6,buffs:[{type:'goldMane',turns:2,power:.12+.02*(r-1),statPercent:{armor:.12+.02*(r-1),magicResist:.12+.02*(r-1)},chance:25+5*(r-1),energy:6+(r-1)}]})}
].map((n,i)=>({...n,ownerId:'cynthia',psychicKit:1,icon:'♧',activation:n.activation||'active',art:{atlas:'cynthia-rework',index:i+1,rows:4},prereqs:[]}));
const CYNTHIA_SUCCESSORS=new Set(['cynthia-echo','cynthia-force','cynthia-swap','cynthia-pincer']);
function migrateCynthia(old){if(old.kitVersion===1)return old;return {...old,kitVersion:1,ranks:Object.fromEntries(Object.entries(old.ranks||{}).filter(([id])=>CYNTHIA_SUCCESSORS.has(id))),loadout:(old.loadout||[]).map(id=>CYNTHIA_SUCCESSORS.has(id)?id:null)};}
const mindStrike=(min,max,innerPower=1)=>({damageType:'magic',magic:{min:{base:min,innerPower},max:{base:max,innerPower}}});
const ANASTASIA_NODES=[
 {id:'anastasia-lock',name:'Khoá Tâm Trí',level:1,get:r=>({kind:'enemy',range:4.5,cost:12,cd:2,...mindStrike(4+2*(r-1),7+2*(r-1),1+.025*Math.floor((r-1)/2)),status:{type:'mindLock',turns:1,chance:35+2.5*(r-1),requiresHit:true,power:.15}})},
 {id:'anastasia-charm',name:'Quyến Rũ',level:5,get:r=>({kind:'enemy',range:4,cost:20,cd:2,...mindStrike(6+2*(r-1),10+2*(r-1),1+.025*Math.floor((r-1)/2)),mindCharm:{chance:30+2.5*(r-1),perThreat:10,madnessBonus:.1+.025*(r-1)}})},
 {id:'anastasia-veil',name:'Màn Che Tiềm Thức',level:10,get:r=>({kind:'self',range:0,type:'bonus',cost:22,cd:4,buffs:[{type:'mindVeil',turns:2,amount:4+3*(r-1),refundRatio:.02+.005*(r-1),refundAvailable:true}]})},
 {id:'anastasia-prison',name:'Giới Hạn Tâm Linh',level:15,get:r=>({kind:'area',range:6,radius:5,cost:35,cd:6,mindField:{turns:2,radius:5,shieldFlat:4+4*r,shieldInner:.4,shieldTurns:2}})},
 {id:'anastasia-push',name:'Lực Đẩy Ma Quái',level:20,get:r=>({kind:'area',shape:'cone',range:2.7,length:2.7,angle:Math.PI/3,cost:40,cd:4,...mindStrike(16+3*(r-1),21+3*(r-1),1.05+.025*Math.floor((r-1)/2)),status:{type:'knockback',turns:1,distance:1,chance:35+2.5*(r-1),requiresHit:true}})},
 {id:'anastasia-echo',name:'Dư Âm Cuồng Loạn',level:25,activation:'passive',get:r=>({bonus:{internalEnergy:.25+.25*r},passive:{madnessEcho:{ratio:.055+.005*r,minimum:2*r}}})}
].map((n,i)=>({...n,ownerId:'anastasia',icon:'◈',activation:n.activation||'active',art:{atlas:'anastasia',index:i+1,rows:2},prereqs:[]}));
// v0.39 core budgets use complete Common equipment as the same-level reference.
for(const n of NODES)n.ownerId='samaira';
const baseNodesFor=id=>id==='anastasia'?ANASTASIA_NODES:id==='cynthia'?CYNTHIA_NODES:id==='fleurdelys'?FLEURDELYS_NODES:id==='bruno'?BRUNO_NODES:id==='carlia'?CARLIA_NODES:id==='wrathnar'?WRATHNAR_NODES:id==='sativa'?SATIVA_NODES:id==='zagreus'?ZAGREUS_NODES:id==='robin'?ROBIN_NODES:id==='samaira'?NODES:[];
const LV30_SKILLS=[
 ['anastasia','nightmare','Phản Chiếu Ác Mộng',r=>({kind:'enemy',range:4.5,cost:49,cd:6,...mindStrike(23+3*r,27+3*r,1.05+.025*Math.floor(r/2)),nightmareEcho:{radius:1.8,targets:2}})],
 ['bruno','escape','Đường Lui Của Đạo Chích',r=>({kind:'enemy',range:1.5,cost:52,cd:4,...physical(12+3*r,16+3*r,1.1),grappleReturn:2.5})],
 ['carlia','lifeline','Hòa Tấu Hộ Mệnh',r=>({kind:'buff',range:4,type:'bonus',cost:55,cd:6,buffs:[{type:'lifelineSong',turns:2,flat:8+2*r,ratio:.04}]})],
 ['fleurdelys','tidewind','Phong Triều Luân Chuyển',r=>({kind:'area',range:2.8,shape:'cone',length:2.8,angle:65*Math.PI/180,cost:52,cd:4,element:'wind',...fleurStrike(18+2*r,22+2*r,r+1,1.025+.025*Math.floor(r/3),.7),waterMarkBonus:markRange(6+3*r,10+3*r,.4+.025*r),waterMarkCap:2,markShield:6+4*r,markShieldHealth:.05,markShieldTurns:2})],
 ['robin','bloodseal','Kết Ấn Huyết Ảnh',r=>({kind:'enemy',range:1.5,cost:46,cd:4,...physical(7+r,11+r,.45+.025*r),strikes:2,bloodSeal:{threshold:.25,bonus:.15+.025*r}})],
 ['samaira','hunt-order','Lệnh Săn Hồn',r=>({kind:'enemy',range:4.5,cost:52,cd:4,...physical(10+3*r,15+3*r,1.05),houndOrder:{range:4,scale:.5}})],
 ['sativa','spore-transfer','Vân Nấm Chuyển Độc',r=>({kind:'enemy',range:4.5,cost:52,cd:4,...mindStrike(10+2*r,14+2*r,1.05),sporeTransfer:{radius:1.8,targets:2,chance:50+5*r}})],
 ['wrathnar','vanguard','Thệ Ước Tiên Phong',r=>({kind:'buff',range:3,type:'bonus',cost:46,cd:4,buffs:[{type:'vanguardOath',turns:2,range:3,ratio:.20+.025*r,shield:10+3*r,shieldRatio:.05}]})],
 ['zagreus','storm-ring','Lôi Đài Dẫn Phong',r=>({kind:'area',range:3.5,radius:1.8,cost:45,cd:4,stormRing:{turns:2,base:10+3*r,scale:.75,slow:.25}})]
];
// Keep the removed Cynthia atlas cell reserved so other companions retain their art.
const lv30Nodes=Object.fromEntries(LV30_SKILLS.map(([ownerId,key,name,get],index)=>[
 ownerId,{id:`${ownerId}-${key}`,name,ownerId,level:30,activation:'active',icon:CATALOG[ownerId].icon||'✦',art:{atlas:'companionfinal',index:index>=3?index+1:index,rows:2,cols:5},prereqs:[],get:rank=>get(rank-1)}
]));
const ANASTASIA_EXTRA_NODES=[
 {id:'anastasia-burden',name:'Bước Chạy Ngàn Cân',level:35,get:r=>({kind:'enemy',range:4.5,type:'bonus',cost:54,cd:4,aura:{type:'mindBurden',turns:2,durationClock:'target',power:.12+.02*(r-1),fatigueChance:15+2*(r-1),chance:100}})},
 {id:'anastasia-insight',name:'Linh Cảm Nghịch Mộng',level:40,activation:'passive',get:r=>({passive:{mindInsight:[6,7,7,8,8,9,10][r-1]}})},
 {id:'anastasia-chaos',name:'Kịch Bản Hỗn Loạn',level:45,get:r=>({kind:'enemy',range:4.5,cost:58,cd:4,...mindStrike(41+3*(r-1),46+3*(r-1),1.05+.025*Math.floor((r-1)/2)),mindChaos:{power:.2+.025*(r-1),extendChance:25+5*(r-1)}})},
 {id:'anastasia-speech',name:'Đoạt Ngôn',level:50,get:r=>({kind:'area',range:4.5,radius:2,cost:64,cd:6,...mindStrike(48+3*(r-1),53+3*(r-1),1.05+.025*Math.floor((r-1)/2)),mindSilence:{chance:30+5*(r-1),refund:[4,4,5,5,6,6,7][r-1]}})},
 {id:'anastasia-dread',name:'Nỗi Sợ Rình Rập',level:55,activation:'passive',get:r=>({passive:{mindDread:{radius:2.5+.25*(r-1)}}})},
 {id:'anastasia-memory',name:'Đánh Cắp Ký Ức',level:60,get:r=>({kind:'enemy',range:4.5,cost:70,cd:6,...mindStrike(66+3*(r-1),71+3*(r-1),1.05+.025*Math.floor((r-1)/2)),mindMemory:{chance:40+5*(r-1)}})},
 {id:'anastasia-surrogate',name:'Thế Thân Ác Mộng',level:65,get:r=>({kind:'enemy',range:4,type:'bonus',cost:78,cd:8,aura:{type:'nightmareVessel',turns:2,power:.1+.025*(r-1),chance:100}})}
].map((n,index)=>({...n,ownerId:'anastasia',icon:'◈',activation:n.activation||'active',art:{atlas:'anastasia-extra',index,rows:2},prereqs:[]}));
const BRUNO_EXTRA_NODES=[
 {id:'bruno-siphon',name:'Đoạt Năng',level:35,get:r=>({kind:'enemy',range:1.5,cost:57,cd:4,...physical(19+3*(r-1),23+3*(r-1),1.1+.025*Math.floor((r-1)/2)),brunoSiphon:6+2*r})},
 {id:'bruno-pressure',name:'Áp Lực Vô Hình',level:40,activation:'passive',get:r=>({passive:{brunoPressure:{radius:2,chance:20+5*r,accuracy:7+r}}})},
 {id:'bruno-taunt',name:'Khiêu Chiến Ấn',level:45,get:r=>({kind:'enemy',range:2.5,type:'bonus',cost:63,cd:4,aura:{type:'brunoTaunt',turns:2,chance:100,power:.15,missingRatio:.04+.01*r,killPower:.05+.01*r}})},
 {id:'bruno-feint',name:'Hư Chiêu',level:50,get:r=>({kind:'enemy',range:3.5,cost:68,cd:6,...physical(38+3*(r-1),42+3*(r-1),1.1+.025*Math.floor((r-1)/2)),brunoSmoke:{radius:1.8,turns:2,power:.125+.025*r,accuracy:5+r}})},
 {id:'bruno-opening',name:'Thừa Thế',level:55,activation:'passive',get:r=>({passive:{brunoOpening:.08+.02*r}})},
 {id:'bruno-shatter',name:'Phá Thế',level:60,get:r=>({kind:'enemy',range:1.5,cost:74,cd:6,...physical(56+3*(r-1),60+3*(r-1),1.1+.025*Math.floor((r-1)/2)),brunoShatter:{chance:35+5*r,power:.125+.025*r,evasion:5+r}})},
 {id:'bruno-riposte',name:'Đoạt Kích',level:65,get:r=>({kind:'self',range:0,type:'bonus',cost:82,cd:8,buffs:[{type:'brunoRiposte',turns:2,chance:22.5+2.5*r,reflect:.35+.05*r,energy:5+r,penetration:8+2*r}]})}
].map((n,index)=>({...n,ownerId:'bruno',icon:'⚔',activation:n.activation||'active',art:{atlas:'bruno-extra',index,rows:2},prereqs:[]}));
const CARLIA_EXTRA_NODES=[
 {id:'carlia-resonance',name:'Cộng Âm',level:35,get:r=>({kind:'enemy',range:4.5,cost:60,cd:4,...mindStrike(27+2*(r-1),31+2*(r-1),1+.025*Math.floor((r-1)/2)),carliaResonance:{power:.125+.025*r,slowChance:15+5*r}})},
 {id:'carlia-harmony',name:'Hợp Phách',level:40,activation:'passive',get:r=>({passive:{carliaHarmony:{power:.02+.01*r,internalEnergy:.75+.25*r}}})},
 {id:'carlia-delay',name:'Lưu Phách',level:45,get:r=>({kind:'buff',canSelf:false,range:4,type:'bonus',cost:66,cd:6,carliaDelay:{flat:10+2*r,innerPower:.175+.025*r}})},
 {id:'carlia-tuning',name:'Định Âm',level:50,get:r=>({kind:'area',range:4,radius:1.6,cost:72,cd:6,...mindStrike(40+2*(r-1),44+2*(r-1),1+.025*Math.floor((r-1)/2)),carliaTuning:{penetration:6+2*r,received:.09+.01*r}})},
 {id:'carlia-guidance',name:'Thanh Âm Dẫn Lối',level:55,get:r=>({kind:'buff',canSelf:false,range:4,type:'bonus',cost:76,cd:6,carliaGuidance:{accuracy:4+r}})},
 {id:'carlia-duet',name:'Song Tấu',level:60,get:r=>({kind:'buff',canSelf:false,range:4,type:'bonus',cost:80,cd:6,carliaDuet:{accuracy:2*(r-1)}})},
 {id:'carlia-coda',name:'Vãn Khúc Hộ Thân',level:65,get:r=>({kind:'buff',canSelf:true,range:4,cost:88,cd:8,carliaCoda:{power:.14+.02*r}})}
].map((n,index)=>({...n,ownerId:'carlia',icon:'♫',activation:n.activation||'active',art:{atlas:'carlia-extra',index,rows:2},prereqs:[]}));
const FLEURDELYS_EXTRA_NODES=[
 {id:'fleurdelys-edge',name:'Triều Nhận',level:35,get:r=>({kind:'enemy',range:1.5,cost:57,cd:4,...fleurStrike(23+2*(r-1),27+2*(r-1),r,1.05+.025*Math.floor((r-1)/2),.7),waterMarkBonus:markRange(17+r-1,21+r-1,.5+.025*(r-1)),fleurIsolation:.25+.025*(r-1)})},
 {id:'fleurdelys-return',name:'Hồi Triều Bộ',level:40,activation:'passive',get:r=>({passive:{fleurReturn:.5+.25*Math.floor((r-1)/2)}})},
 {id:'fleurdelys-inscribe',name:'Khắc Thủy Ấn',level:45,get:r=>({kind:'enemy',range:2.5,type:'bonus',cost:63,cd:6,damageType:'magic',magic:{min:{base:18+2*(r-1),innerPower:.5+.025*(r-1)},max:{base:22+2*(r-1),innerPower:.5+.025*(r-1)}},fleurDetonate:true,guaranteedHit:true})},
 {id:'fleurdelys-undertow',name:'Nghịch Triều Kiếm',level:50,get:r=>({kind:'enemy',range:1.5,cost:69,cd:4,...fleurStrike(36+2*(r-1),40+2*(r-1),r,1.05+.025*Math.floor((r-1)/2),.7),waterMarkBonus:markRange(12+r-1,16+r-1,.45+.025*(r-1)),fleurUndertow:{recovery:.25+.025*(r-1),slow:.15+.025*(r-1),evasionLoss:4+r-1}})},
 {id:'fleurdelys-concord',name:'Đồng Triều Tương Ấn',level:55,activation:'passive',get:r=>({passive:{fleurConcord:6+2*(r-1)}})},
 {id:'fleurdelys-accord',name:'Hiệp Triều',level:60,get:r=>({kind:'buff',canSelf:false,range:4,type:'bonus',cost:76,cd:6,fleurAccord:{min:{base:8+2*(r-1),innerPower:.35+.025*(r-1)},max:{base:12+2*(r-1),innerPower:.35+.025*(r-1)}}})},
 {id:'fleurdelys-twin',name:'Lưỡng Triều Nhất Kiếm',level:65,get:r=>({kind:'enemy',range:1.5,cost:84,cd:6,...fleurStrike(49+2*(r-1),53+2*(r-1),r,1.05+.025*Math.floor((r-1)/2),.7),waterMarkBonus:markRange(24+r-1,28+r-1,.55+.025*(r-1)),fleurTwin:.35+.025*(r-1)})}
].map((n,index)=>({...n,ownerId:'fleurdelys',fleurExpansion:true,icon:'≈',activation:n.activation||'active',art:{atlas:'fleurdelys-extra',index,rows:2},prereqs:[]}));
const ROBIN_EXTRA_NODES=[
 {id:'robin-dart',name:'Huyết Tiêu',level:35,get:r=>({kind:'enemy',range:3.5,cost:52,cd:4,...physical(19+3*(r-1),27+3*(r-1),1.05+.025*Math.floor((r-1)/2)),status:{type:'deepWound',turns:2,chance:45+5*(r-1),requiresHit:true}})},
 {id:'robin-escape',name:'Thoát Ảnh',level:40,activation:'passive',get:r=>({passive:{robinEscape:5+r}})},
 {id:'robin-shadow',name:'Dạ Khúc Ảo Ảnh',level:45,get:r=>({kind:'area',type:'bonus',range:3,cost:58,cd:6,robinShadow:.35+.025*(r-1)})},
 {id:'robin-pulse',name:'Đoạn Tử Mạch Khí',level:50,get:r=>({kind:'enemy',range:1.5,cost:64,cd:4,...physical(38+3*(r-1),46+3*(r-1),1.05+.025*Math.floor((r-1)/2)),robinPulse:.5+.05*(r-1)})},
 {id:'robin-breath',name:'Đoạt Tức',level:55,activation:'passive',get:r=>({cd:4,passive:{robinBreath:{chance:25+5*(r-1),strength:6+2*(r-1)}}})},
 {id:'robin-pursuit',name:'Truy Huyết Bộ',level:60,get:r=>({kind:'enemy',type:'bonus',range:2.5+.25*(r-1),cost:70,cd:6,robinPursuit:15+2.5*(r-1)})},
 {id:'robin-final',name:'Tuyệt Ảnh Nhất Kích',level:65,get:r=>({kind:'enemy',range:1.5,cost:78,cd:8,...physical(57+3*(r-1),65+3*(r-1),1.05+.025*Math.floor((r-1)/2)),robinFinal:.2+.025*(r-1)})}
].map((n,index)=>({...n,ownerId:'robin',robinExpansion:true,icon:'◈',activation:n.activation||'active',art:{atlas:'robin-extra',index,rows:2},prereqs:[]}));
const SAMAIRA_EXTRA_NODES=[
 {id:'samaira-guide',name:'Dẫn Hồn Đạn',level:35,get:r=>({kind:'enemy',range:4.5,cost:57,cd:4,...physical(17+3*(r-1),22+3*(r-1),1.05+.025*Math.floor((r-1)/2)),samairaGuide:{accuracy:8+2*(r-1),min:10+2*(r-1),max:14+2*(r-1),scale:.25+.025*(r-1),shieldFlat:8+2*(r-1),health:.04+.005*(r-1)}})},
 {id:'samaira-hunt',name:'Liệp Tức',level:40,activation:'passive',get:r=>({cd:6,passive:{soulHunt:{chance:25+5*(r-1),health:(6+(r-1))/100,fireChance:20+5*(r-1)}}})},
 {id:'samaira-landing',name:'Cường Khuyển Hạ Thân',level:45,get:r=>({kind:'area',range:3+.25*(r-1),radius:2,cost:63,cd:6,...physical(36+3*(r-1),41+3*(r-1),1.05+.025*Math.floor((r-1)/2)),samairaLanding:true,slowChance:30+5*(r-1)})},
 {id:'samaira-cross',name:'Giao Tuyến Kinh Hoàng',level:50,get:r=>({kind:'enemy',range:4.5,cost:69,cd:6,...physical(43+3*(r-1),48+3*(r-1),1.05+.025*Math.floor((r-1)/2)),samairaCross:{range:4,penetration:15+2.5*(r-1),chance:25+5*(r-1),scale:.5}})},
 {id:'samaira-oath',name:'Thệ Ước Xuất Hồn',level:55,activation:'passive',get:r=>({passive:{soulOath:{crit:8+r-1,agility:5+r-1}}})},
 {id:'samaira-bind',name:'Dương Gian Trói Buộc',level:60,get:r=>({kind:'buff',range:4.5,type:'bonus',cost:76,cd:6,samairaBind:{flat:12+2*(r-1),ratio:.15+.025*(r-1)}})},
 {id:'samaira-final',name:'Liệp Hồn Kết Kích',level:65,get:r=>({kind:'enemy',range:4.5,cost:84,cd:8,...physical(62+3*(r-1),67+3*(r-1),1.05+.025*Math.floor((r-1)/2)),samairaFinal:.2+.025*(r-1)})}
].map((n,index)=>({...n,ownerId:'samaira',samairaExpansion:true,icon:'⚓',activation:n.activation||'active',art:{atlas:'samaira-extra',index,rows:2},prereqs:[]}));
const SATIVA_EXTRA_NODES=[
 {id:'sativa-needle',name:'Dị Độc Châm',level:35,get:r=>({kind:'enemy',range:4.5,cost:57,cd:4,...mindStrike(17+3*(r-1),21+3*(r-1),1.05+.025*Math.floor((r-1)/2)),sativaNeedle:.15+.025*(r-1),sativaNoInnate:true})},
 {id:'sativa-feed',name:'Phệ Năng',level:40,activation:'passive',get:r=>({cd:4,passive:{sativaFeed:{ratio:.12+.02*(r-1),cap:8+r-1}}})},
 {id:'sativa-seal',name:'Chú Ấn Hộ Thân',level:45,get:r=>({kind:'buff',range:4,type:'bonus',cost:62,cd:4,sativaSeal:{reflect:.3+.05*(r-1),chance:30+5*(r-1),flat:10+2*(r-1),innerPower:.2+.025*(r-1)}})},
 {id:'sativa-raise',name:'Cải Tử Hoàn Sinh',level:50,get:r=>({kind:'corpse',range:4.5,type:'action',cost:70,cd:8,sativaRaise:.4+.05*(r-1)})},
 {id:'sativa-conduit',name:'Dẫn Độc',level:55,activation:'passive',get:r=>({cd:4,passive:{sativaConduit:30+5*(r-1)}})},
 {id:'sativa-renew',name:'Độc Thực Hoán Linh',level:60,get:r=>({kind:'area',range:4.5,radius:1.6,cost:78,cd:6,...mindStrike(38+3*(r-1),44+3*(r-1),1.05+.025*Math.floor((r-1)/2)),sativaRefresh:{own:50+5*(r-1),other:30+5*(r-1)}})},
 {id:'sativa-final',name:'Tam Chú Tận Diệt',level:65,get:r=>({kind:'enemy',range:4.5,cost:86,cd:8,...mindStrike(45+3*(r-1),51+3*(r-1),1.05+.025*Math.floor((r-1)/2)),sativaFinal:.1+.01*(r-1),sativaNoInnate:true})}
].map((n,index)=>({...n,ownerId:'sativa',sativaExpansion:true,icon:'✧',activation:n.activation||'active',art:{atlas:'sativa-extra',index,rows:2},prereqs:[]}));
const WRATHNAR_EXTRA_NODES=[
 {id:'wrathnar-hamstring',name:'Hãm Cước',level:35,get:r=>({kind:'enemy',range:1.5,cost:52,cd:4,...physical(16+2*(r-1),22+2*(r-1),1),statuses:[{type:'slow',turns:1,power:.3,chance:45+2.5*(r-1),requiresHit:true},{type:'offBalance',turns:1,power:.25,chance:30+2.5*(r-1),requiresHit:true}]})},
 {id:'wrathnar-steadfast',name:'Bất Thoái Hiên Ngang',level:40,activation:'passive',get:r=>({cd:2,passive:{wrathStand:{defense:.08+.02*(r-1),healing:.1+.02*(r-1)}}})},
 {id:'wrathnar-line',name:'Hộ Tuyến',level:45,get:r=>({kind:'buff',canSelf:false,range:3,type:'bonus',cost:58,cd:4,shieldFlat:12+4*(r-1),shieldHealth:.04+.005*(r-1),shieldTurns:2,buffs:[{type:'wrathLine',turns:2}]})},
 {id:'wrathnar-disarm',name:'Tỏa Giới',level:50,get:r=>({kind:'enemy',range:1.5,cost:64,cd:6,...physical(30+2*(r-1),36+2*(r-1),1),wrathDisarm:45+2.5*(r-1)})},
 {id:'wrathnar-dominion',name:'Trấn Uy',level:55,activation:'passive',get:r=>({cd:4,passive:{wrathDread:.15+.025*(r-1)}})},
 {id:'wrathnar-crash',name:'Thiên Phá',level:60,get:r=>({kind:'area',range:3.5,radius:1.8,cost:72,cd:6,...physical(35+2*(r-1),41+2*(r-1),1),wrathLeap:true,statuses:[{type:'armorBreak',turns:2,power:.25,chance:40+2.5*(r-1),requiresHit:true},{type:'stun',turns:1,chance:20+2.5*(r-1),requiresHit:true}]})},
 {id:'wrathnar-sovereign',name:'Hùng Bá Tứ Phương',level:65,get:r=>({kind:'self',range:0,type:'bonus',cost:80,cd:8,buffs:[{type:'wrathMight',turns:2,defense:.1+.02*(r-1),evasion:4+r-1,ratio:.15+.025*(r-1),cap:.04+.005*(r-1)}]})}
].map((n,index)=>({...n,ownerId:'wrathnar',wrathExpansion:true,icon:'⚒',activation:n.activation||'active',art:{atlas:'wrathnar-extra',index,rows:2},prereqs:[]}));
const ZAGREUS_EXTRA_NODES=[
 {id:'zagreus-thunderfield',name:'Hạ Lôi Thuật',level:35,get:r=>({kind:'area',range:4,radius:1.8,cost:51,cd:4,...mindStrike(18+2*(r-1),22+2*(r-1),.55),zagField:{bonus:.15+.025*(r-1),chance:25+2.5*(r-1)}})},
 {id:'zagreus-chain',name:'Lôi Diệm Kích',level:40,get:r=>({kind:'self',range:0,type:'bonus',cost:55,cd:4,buffs:[{type:'zagChain',turns:2,scale:.25+.025*(r-1),chance:35+2.5*(r-1)}]})},
 {id:'zagreus-step',name:'Lôi Bộ',level:45,get:r=>({kind:'area',range:2+.25*(r-1),type:'bonus',cost:59,cd:4,zagStep:.08+.01*(r-1)})},
 {id:'zagreus-ring',name:'Điện Hoàn',level:50,activation:'passive',get:r=>({passive:{zagRing:.06+.01*(r-1)}})},
 {id:'zagreus-beam',name:'Lôi Đạn Bộc Phá',level:55,get:r=>({kind:'area',range:4.5,shape:'line',width:1.2,cost:67,cd:6,...zagreusStrike(36+2*(r-1),42+2*(r-1),.75+.025*(r-1),1),zagBeam:true,zagStride:3+r-1})},
 {id:'zagreus-tempest',name:'Bão Điện Từ',level:60,get:r=>({kind:'self',range:0,type:'bonus',cost:73,cd:6,zagStorm:{min:22+2*(r-1),max:26+2*(r-1),scale:.6,chance:35+2.5*(r-1)}})},
 {id:'zagreus-magnet',name:'Từ Tính Vĩnh Cửu',level:65,get:r=>({kind:'enemy',range:4,cost:81,cd:8,...zagreusStrike(49+2*(r-1),55+2*(r-1),.85+.025*(r-1),1),zagMagnet:{chance:50+2.5*(r-1),healthRatio:.02+.0025*(r-1),anchorHealth:.12+.01*(r-1)}})}
].map((n,index)=>({...n,ownerId:'zagreus',zagExpansion:true,icon:'ϟ',activation:n.activation||'active',art:{atlas:'zagreus-extra',index,rows:2},prereqs:[]}));
const nodesFor=id=>id==='irisha'?root.RemnantIrisha.nodes:[...baseNodesFor(id),...(lv30Nodes[id]?[lv30Nodes[id]]:[]),...(id==='anastasia'?ANASTASIA_EXTRA_NODES:id==='bruno'?BRUNO_EXTRA_NODES:id==='carlia'?CARLIA_EXTRA_NODES:id==='fleurdelys'?FLEURDELYS_EXTRA_NODES:id==='robin'?ROBIN_EXTRA_NODES:id==='samaira'?SAMAIRA_EXTRA_NODES:id==='sativa'?SATIVA_EXTRA_NODES:id==='wrathnar'?WRATHNAR_EXTRA_NODES:id==='zagreus'?ZAGREUS_EXTRA_NODES:[])];
const nodeById=id=>typeof id==='string'?nodesFor(id.split('-',1)[0]).find(n=>n.id===id):undefined;
const statSchema=id=>[...R.STAT_SCHEMA,...R.EXTRA_STATS,...(['wrathnar','robin'].includes(id)?[['armorPenetration','Xuyên Giáp','Bỏ qua một phần Giáp khi gây sát thương Vật lý.']]:[]),...(id==='sativa'?[['magicPenetration','Xuyên Kháng phép','Bỏ qua một phần Kháng phép khi gây sát thương Phép.']]:[])];
const integer=(v,max=1e9)=>Math.min(max,Math.max(0,Math.floor(Number(v)||0)));
const MAX_SKILL_POINTS=102;
function points(s){return Math.max(0,Math.min(MAX_SKILL_POINTS,R.clampLevel(s.level))-Object.values(s.ranks).reduce((sum,n)=>sum+n,0)-((s.basicRank??1)-1));}
function normalize(p){
 const raw=p.companions||{},roster={},test=p.testServer===true;
 // Before v2, an existing roster implicitly unlocked every companion unless explicitly locked.
 const legacy=raw.version!==2&&!!raw.roster;
 for(const id of Object.keys(CATALOG)){
  const nodes=nodesFor(id),rawMember=raw.roster?.[id]||{},old=id==='cynthia'?migrateCynthia(rawMember):rawMember;
  const s={
   ...(test?{testServer:true}:{}),...(id==='cynthia'?{kitVersion:1}:{}),
   unlocked:test||old.unlocked===true||(legacy&&id!=='irisha'&&old.unlocked!==false),
   level:R.clampLevel(old.level),
   xp:integer(old.xp),
   xpVersion:XP_VERSION,
   xpReserve:integer(old.xpReserve,Number.MAX_SAFE_INTEGER),
   ranks:{},
   loadout:[null,null,null,null]
  };
  // Translate legacy level + remainder into earned XP exactly once. Keep any
  // migration overflow behind the player-level cap instead of discarding it.
  const cap=test?R.MAX_LEVEL:Math.max(R.clampLevel(p.level),s.level);
  if(!test&&old.xpVersion!==XP_VERSION){s.xp+=LEGACY_XP_TOTALS[s.level];s.level=1;}
  s.xp+=s.xpReserve;s.xpReserve=0;
  while(s.level<cap&&s.xp>=xpRequired(s.level)){
   s.xp-=xpRequired(s.level);
   s.level++;
  }
  if(s.level===R.MAX_LEVEL){s.xpReserve=s.xp;s.xp=0;}
  else if(s.level===cap&&s.xp>=xpRequired(s.level)){
   s.xpReserve=s.xp-xpRequired(s.level)+1;s.xp=xpRequired(s.level)-1;
  }
  s.gearRanks=G.normalize(id,old.gearRanks,test?R.MAX_LEVEL:s.level);
  for(const n of nodes){
   if(n.level<=s.level)s.ranks[n.id]=Math.min(integer(old.ranks?.[n.id],MAX_SKILL_RANK),points(s),id==='cynthia'||id==='irisha'||n.robinExpansion||n.samairaExpansion||n.sativaExpansion||n.wrathExpansion||n.zagExpansion?s.level-n.level+1:MAX_SKILL_RANK);
  }
  // Restore learned skills first so legacy saves keep every purchased rank.
  s.basicRank=Math.max(1,Math.min(integer(old.basicRank,MAX_BASIC_RANK),1+points(s),id==='cynthia'||id==='irisha'?s.level:MAX_BASIC_RANK));
  const used=new Set();
  s.loadout=s.loadout.map((_,i)=>{
   const key=old.loadout?.[i],node=nodes.find(n=>n.id===key);
   if(!node||node.activation!=='active'||!s.ranks[key]||used.has(key))return null;
   used.add(key);
   return key;
  });
  roster[id]=s;
 }
 p.companions={version:2,roster,activeId:Object.hasOwn(roster,raw.activeId)&&roster[raw.activeId].unlocked?raw.activeId:null};
 return p.companions;
}
function setTestLevel(p,id,level){
 if(p.testServer!==true||!Object.hasOwn(CATALOG,id)||!Number.isInteger(level)||level<1||level>R.MAX_LEVEL||p.ranked?.current?.status==='active')return false;
 const member=state(p,id);if(member.level===level)return false;
 member.level=level;member.xp=0;member.xpReserve=0;member.xpVersion=XP_VERSION;member.ranks={};member.basicRank=1;member.loadout=[null,null,null,null];return true;
}
function unspentPoints(p){return Object.values(normalize(p).roster).reduce((sum,s)=>sum+(s.unlocked?points(s):0),0);}
function state(p,id='samaira'){return normalize(p).roster[id];}
function stats(p,id='samaira'){const s=state(p,id),d=CATALOG[id],out={};for(const [key,value]of Object.entries(d.base))out[key]=R.round2(value+(d.growth[key]||0)*(s.level-1));root.RemnantBalance?.adjustStats('c/'+id,s.level,out);out.health=Math.floor(out.health);out.energy=Math.floor(out.energy);for(const n of nodesFor(id))if(s.ranks[n.id])for(const [key,value]of Object.entries(n.get(s.ranks[n.id]).bonus||{}))out[key]=(out[key]||0)+value;out.passiveFlags={};for(const n of nodesFor(id))if(s.ranks[n.id])Object.assign(out.passiveFlags,n.get(s.ranks[n.id]).passive||{});if(id==='fleurdelys')out.passiveFlags.waterImprint=true;if(id==='cynthia')out.passiveFlags.psychicSword=true;if(id==='anastasia')out.passiveFlags.mindThreat=true;G.applyStats(out,id,s.gearRanks);out.health=Math.floor(out.health);out.level=s.level;return out;}
const BASIC_ATTACKS={
 irisha:root.RemnantIrisha.basic,
 anastasia:{name:'Tâm Chú',range:4.5,rows:2,mindBasic:true,damageType:'magic',scaling:[.85,1,.025,[0,2,4,7,10]]},
 bruno:{name:'Vung Scimitar',rows:2,scaling:[.95,1,.025,3]},
 carlia:{name:'Âm Ba',icon:'♫',range:4.5,rows:2,damageType:'magic',scaling:[.8,.95,.025,2]},
 cynthia:{name:'Sư Hồng Kiếm',rows:2,psychicBasic:true,psychicKit:1,scaling:[.825,.975,.025,2],secondary:['magic',.65,.025,1,1]},
 fleurdelys:{name:'Thủy Ma Kiếm',rows:2,element:'water',waterImprint:true,damageType:'magic',scaling:[.75,.95,.025,2],secondary:['physical',.5,.025,1]},
 robin:{name:'Song Kiếm Tâm Linh',icon:'◈',strikes:2,fullHitEnergy:.05,scaling:[.4,.5,.02,2]},
 samaira:{name:'Vũ Khí Linh Hồn',icon:'⚔',range:4.5,dualAttack:true,meleeRange:1.5,scaling:[.8,1,.025,[0,2,4,7,10]],rangedScaling:[.72,.92,.02,2]},
 sativa:{name:'Ma Pháp Kỳ Bí',icon:'✧',range:4.5,damageType:'magic',scaling:[.75,1.025,.025,2]},
 wrathnar:{name:'Đại Phủ Trảm',icon:'⚒',scaling:[.8,.95,.025,2]},
 zagreus:{name:'Vung Đao',icon:'ϟ',scaling:[.825,.975,.025,2],secondary:['magic',.65,0,1,1]},
};
const CARLIA_ENERGY_RESTORE={chance:7.5,perRank:2.5,missingRatio:.1};
const mutant=root.RemnantEffects.DEFINITIONS.mutantPoison;
const MUTANT_POISON={chance:15,turns:2,maxStacks:mutant.maxStacks,healthRatio:mutant.healthRatio,innerScale:mutant.innerScale,resistLoss:mutant.resistLoss};
const ELECTRIC_CHARGE={turns:2,maxStacks:6,healthRatio:.015};
function basic(id='samaira',rank=1,raw=false){
 const r=Math.max(1,integer(rank,MAX_BASIC_RANK)),step=r-1;
 const {scaling,rangedScaling,secondary,rows,damageType='physical',...meta}=BASIC_ATTACKS[id]||BASIC_ATTACKS.samaira;
 const range=(type,lo,hi,increase,base)=>{
  const stat=type==='physical'?'strength':'innerPower';
  const part=scale=>({base,[stat]:Math.round((scale+increase*step)*1000)/1000});
  return {min:part(lo),max:part(hi)};
 };
 const [lo,hi,increase,base]=scaling;
 const skill={id:'attack',ownerId:id,rank:r,activation:'active',type:'action',kind:'enemy',range:1.5,cost:0,cd:0,art:{atlas:id,index:0,...(rows?{rows}:{})},...meta,damageType,[damageType]:range(damageType,lo,hi,increase,Array.isArray(base)?base[step]:base*step)};
 if(rangedScaling)skill.rangedPhysical=range('physical',...rangedScaling.slice(0,3),rangedScaling[3]*step);
 if(secondary){
  const [type,scale,growth,flat,startingFlat=0]=secondary;
  skill.secondary={type,...range(type,scale,scale,growth,startingFlat+flat*step)};
 }
 if(id==='cynthia')skill.art={atlas:'cynthia-rework',index:0,rows:4};
 if(id==='fleurdelys')skill.waterMarkBonus={innerPower:.35+.025*step};
 if(id==='robin')skill.robinBleed=10+2.5*step;
 if(id==='carlia')skill.energyRefrain={chance:CARLIA_ENERGY_RESTORE.chance+CARLIA_ENERGY_RESTORE.perRank*step,missingRatio:CARLIA_ENERGY_RESTORE.missingRatio};
 if(id==='irisha')skill.foxFire={chance:30+5*step,missingRatio:.075,scale:.15};
 if(id==='sativa')skill.mutantPoison=MUTANT_POISON;
 if(id==='zagreus')skill.electricCharge=ELECTRIC_CHARGE;
 return raw?skill:root.RemnantBalance?.applySkill('c/'+id+'/attack',r,skill)||skill;
}
function ability(p,id,rank=null){
 const n=nodeById(id);
 if(!n)return null;
 const r=integer(rank??state(p,n.ownerId).ranks[id],MAX_SKILL_RANK);
 if(!r)return null;
 const config=n.get(r);
 return {...n,...config,rank:r,type:config.type||'action'};
}
function skillRankLevel(id,rank=1){return (id==='attack'?1:nodeById(id)?.level||1)+Math.max(0,Math.floor(Number(rank)||1)-1);}
function learnReason(p,id,ownerId){
 const isBasic=id==='attack',n=nodeById(id);
 const owner=isBasic?ownerId:n?.ownerId;
 if(!Object.hasOwn(CATALOG,owner))return 'Kỹ năng không hợp lệ.';
 const s=state(p,owner),rank=isBasic?s.basicRank:s.ranks[id]||0,max=isBasic?MAX_BASIC_RANK:MAX_SKILL_RANK;
 if(!s.unlocked)return 'Đồng hành chưa mở khóa.';
 if(rank>=max)return 'Đã đạt bậc tối đa.';
 const required=skillRankLevel(id,rank+1);if(s.level<required)return `Yêu cầu cấp ${required}.`;
 return points(s)?'':'Không còn điểm kỹ năng.';
}
function learn(p,id,ownerId){
 if(learnReason(p,id,ownerId))return false;
 if(id==='attack')p.companions.roster[ownerId].basicRank++;
 else{
  const s=p.companions.roster[nodeById(id).ownerId];
  s.ranks[id]=(s.ranks[id]||0)+1;
 }
 return true;
}
function assign(p,id,slot){const n=nodeById(id);if(!n)return false;const s=state(p,n.ownerId);if(!s.unlocked||slot<0||slot>3||!Number.isInteger(slot)||!s.ranks[id]||n.activation!=='active')return false;const prev=s.loadout.indexOf(id),old=s.loadout[slot];if(prev>=0)s.loadout[prev]=old;s.loadout[slot]=id;return true;}
function setParty(p,id){normalize(p);if(id!==null&&(!Object.hasOwn(CATALOG,id)||!p.companions.roster[id].unlocked))return false;p.companions.activeId=id;return true;}
function unlock(p,id){
 if(!Object.hasOwn(CATALOG,id))return false;
 const member=state(p,id),tokens=integer(p.companionTokens);
 if(member.unlocked||!tokens)return false;
 member.unlocked=true;
 if(p.opening?.recruit&&!p.opening.recruit.owner)p.opening.recruit.owner=id;
 p.companionTokens=tokens-1;
 return true;
}
function xpRoom(p,member){
 const cap=R.clampLevel(p.level);
 if(!member?.unlocked||member.level>cap||member.level===R.MAX_LEVEL)return 0;
 let room=(cap===R.MAX_LEVEL?0:xpRequired(cap)-1)-member.xp;
 for(let level=member.level;level<cap;level++)room+=xpRequired(level);
 return Math.max(0,room);
}
function grantXP(p,id,amount){
 const member=state(p,id),xp=Math.min(integer(amount),xpRoom(p,member));
 if(!xp)return {xp:0,levels:0};
 member.xp+=xp;
 const levels=normalize(p).roster[id].level-member.level;
 if(levels>0)root.RemnantSFX?.cue('level');
 return {xp,levels};
}
function gainXP(p,id,amount){return grantXP(p,id,amount).levels;}
const TRAINING_MIN_LEVEL=10;
const TRAINING_PACKAGES=[{cost:200,xp:100},{cost:500,xp:275},{cost:1000,xp:575}];
function trainingOffer(p,id,xp){
 const pack=TRAINING_PACKAGES.find(option=>option.xp===xp);
 if(!pack)return null;
 const member=state(p,id),cap=R.clampLevel(p.level);
 const granted=Math.min(pack.xp,xpRoom(p,member));
 let reason='';
 if(cap<TRAINING_MIN_LEVEL)reason=`Cần đạt cấp ${TRAINING_MIN_LEVEL} để huấn luyện.`;
 else if(!member?.unlocked)reason='Đồng Hành chưa mở khóa.';
 else if(member.level===R.MAX_LEVEL)reason='Đồng Hành đã đạt cấp tối đa.';
 else if(!granted)reason=`Đồng Hành đã chạm giới hạn XP của nhân vật chính Lv.${cap}.`;
 else if(integer(p.relz,root.RemnantEconomy.MAX_RELZ)<pack.cost)reason='Không đủ Relz.';
 return {...pack,granted,reason};
}
function train(p,id,xp){
 const offer=trainingOffer(p,id,xp);
 if(!offer||offer.reason)return null;
 const result=grantXP(p,id,offer.granted);
 p.relz=integer(p.relz,root.RemnantEconomy.MAX_RELZ)-offer.cost;
 return result;
}
function makeActor(p,id='samaira'){const s=state(p,id);if(!s?.unlocked)return null;const d=CATALOG[id],a=C.makeActor(stats(p,id),{id:'companion-'+id,companionId:id,controllable:true,name:d.name,classId:id[0].toUpperCase()+id.slice(1),role:d.role,icon:d.icon||'⚓',team:'hero',x:3.2,y:7.5});if(id==='cynthia')a.psychicKitVersion=1;a.basic=basic(id,s.basicRank);a.activeSkills=s.loadout.map(key=>ability(p,key));a.kit=[a.basic,...a.activeSkills.filter(Boolean)];return a;}
function summon(source,definition,point){const stat=key=>R.effectiveStat(source,key),a=C.makeActor({strength:stat('strength'),innerPower:stat('innerPower'),health:Math.max(1,Math.floor(source.maxhp*definition.health+1e-9)),armor:stat('armor')*definition.defense,magicResist:stat('magicResist')*definition.defense,accuracy:stat('accuracy')*definition.defense,evasion:stat('evasion')*definition.evasion,speed:6,agility:stat('agility'),energy:1,internalEnergy:0,critChance:stat('critChance'),critDamage:stat('critDamage'),damageReduction:0,omniVamp:0,level:source.level},{id:'summon-'+source.id,name:'Quỷ Cẩu',role:'Triệu hồi · Samaira',species:'soulHound',archetype:'guard',range:1.5,team:'hero',summonerId:source.id,summonTurns:definition.turns,createdSourceTurn:source.turnCount,x:point.x,y:point.y});a.basic={id:'attack',name:'Vuốt Quỷ Cẩu',activation:'active',type:'action',kind:'enemy',range:1.5,cost:0,cd:0,art:art(7),...physical(0,0,1),physical:{min:{base:stat('strength')*definition.min},max:{base:stat('strength')*definition.max}},status:{type:'bleed',turns:2,chance:definition.chance,requiresHit:true}};a.kit=[a.basic];return a;}
function scrollUseReason(p,companionId,scrollId){const item=root.RemnantEconomy.KNOWLEDGE_SCROLLS[scrollId];if(!item)return 'Cuộn sách không hợp lệ.';if(!Object.hasOwn(CATALOG,companionId))return 'Đồng hành không hợp lệ.';const s=state(p,companionId);if(!s.unlocked)return 'Đồng hành chưa mở khóa.';if(s.level>=R.MAX_LEVEL)return 'Đồng hành đã đạt cấp tối đa.';if(!xpRoom(p,s))return 'Đồng Hành đã chạm giới hạn XP của nhân vật chính.';if(integer(p.knowledgeScrolls?.[scrollId])<1)return 'Đã hết cuộn sách.';return '';}
function useScroll(p,companionId,scrollId){
 if(scrollUseReason(p,companionId,scrollId))return null;
 const item=root.RemnantEconomy.KNOWLEDGE_SCROLLS[scrollId];
 p.knowledgeScrolls[scrollId]--;
 const result=grantXP(p,companionId,item.xp),lesson=p.opening?.recruit;
 if(result.xp>0&&item.tier===1&&lesson?.owner===companionId&&lesson.scrollsLeft>0)lesson.scrollsLeft--;
 return result;
}
function portrait(id='samaira'){const d=CATALOG[id];return `<span class="companion-portrait-art companion-portrait-${d.id}" role="img" aria-label="${d.name}"></span>`;}
const battleUnits=ctx=>typeof ctx.actors==='function'?ctx.actors():ctx.actors||[];
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const showSkillEffect=(ctx,skill,source,target,phase='impact')=>ctx.emit?.('companionSkillFX',{skill,source,target,phase});
function neighbors(target,radius,ctx,include,limit){
 return battleUnits(ctx).filter(unit=>unit!==target&&unit.hp>0&&include(unit)&&distance(unit,target)<=radius+1e-9)
  .sort((a,b)=>distance(a,target)-distance(b,target)||String(a.id).localeCompare(String(b.id))).slice(0,limit);
}
function hitState(source,target,skill){
 return {
  nightmare:skill.nightmareEcho&&root.RemnantMind?.threat(source,target)?.stacks>0,
  spore:skill.sporeTransfer&&['sativaCurse','parasite'].some(type=>target.statuses[type]?.sourceId===source.id)
 };
}
function onHit(source,target,skill,state,ctx){
 const enemy=unit=>unit.team!==source.team;
 if(state.nightmare){
  const mind=root.RemnantMind,{radius,targets}=skill.nightmareEcho;
  for(const unit of neighbors(target,radius,ctx,u=>enemy(u)&&mind.threat(source,u)?.stacks>0,targets)){
   mind.addThreat(source,unit,ctx);
   showSkillEffect(ctx,skill,target,unit,'travel');
  }
 }
 if(state.spore){
  const {radius,targets,chance}=skill.sporeTransfer;
  for(const unit of neighbors(target,radius,ctx,enemy,targets)){
   if(C.applyEffect(source,unit,{type:'poison',turns:1,chance},ctx))showSkillEffect(ctx,skill,target,unit,'travel');
  }
 }
}
function markShield(source,skill,ctx){
 if(!skill.markShield)return;
 const [ally]=neighbors(source,Infinity,ctx,u=>u.team===source.team,1);
 if(ally){
  C.shield(source,ally,markShieldAmount(source,skill),skill.markShieldTurns,ctx,{separate:true});
  showSkillEffect(ctx,{id:'fleurdelys-mark-shield'},source,ally,'travel');
 }
}
function markShieldAmount(source,skill){
 return skill.markShield+(source.maxhp??R.effectiveStat(source,'health'))*skill.markShieldHealth;
}
function electricChargeDamage(source,target,skill){return root.RemnantZagreus?.chargeDamage(source,target,skill)||0;}
function basicPassiveHit(source,target,ctx,castState,random,skill){
 if(source.hp<=0||source.team===target.team)return;
 const {energyRefrain,mutantPoison,electricCharge}=source.basic||{};
 if(energyRefrain&&!castState.energyRefrainRolled){
  castState.energyRefrainRolled=true;
  const missing=Math.max(0,source.maxMana-source.mana);
  if(missing>0&&R.statusSucceeds(energyRefrain,random))C.restoreEnergy(source,missing*energyRefrain.missingRatio,ctx);
 }
 if(mutantPoison&&target.hp>0&&!skill?.sativaNoInnate&&!source.sativaReanimated){
  const old=target.statuses.mutantPoison;
  const stacks=Math.min(mutantPoison.maxStacks,(old?.sourceId===source.id?old.stacks:0)+1);
  C.applyEffect(source,target,{type:'mutantPoison',...mutantPoison,stacks},ctx);
 }

}
function houndFollowUp(source,skill,target,ctx){
 if(!skill.houndOrder||target.hp<=0||source.hp<=0)return null;
 const dog=root.RemnantSamaira.dogOf(source,ctx);
 if(!dog?.basic?.physical||distance(dog,target)>skill.houndOrder.range+1e-9||ctx.lineClear?.(dog,target)===false)return null;
 const pounce={...root.RemnantSamaira.pounceDamage(dog,target,skill.houndOrder.scale),id:'samaira-commanded-pounce',name:'Vồ Săn Hồn',kind:'enemy',activation:'active',type:'action'};
 showSkillEffect(ctx,pounce,dog,target,'travel');
 return C.attack(dog,target,pounce,ctx,{reaction:true});
}
function lifelineAfterHit(target,ctx){
 const link=target.buffs?.lifelineSong;
 if(!link||target.hp<=0||link.lastTurn===target.turnCount)return;
 const owner=battleUnits(ctx).find(u=>u.id===link.sourceId&&u.hp>0);
 if(!owner)return;
 link.lastTurn=target.turnCount;
 if(C.heal(target,(link.flat+(target.maxhp-target.hp)*link.ratio)*R.supportMultiplier(owner),ctx,{source:owner,kind:'lifeline'})){
  showSkillEffect(ctx,{id:'carlia-lifeline'},owner,target,'travel');
 }
}
function redirectDamage(target,amount,meta,ctx){
 if(meta.redirected||amount<=0)return 0;
 const strike=meta.strike;
 let guard=strike?.vanguardGuard;
 if(!guard){
  const oath=target.buffs?.vanguardOath;
  if(!oath)return 0;
  const owner=battleUnits(ctx).find(u=>u.id===oath.sourceId&&u!==target&&u.hp>0&&distance(u,target)<=oath.range+1e-9);
  if(!owner)return 0;
  delete target.buffs.vanguardOath;
  guard={owner,ratio:oath.ratio,seen:0,shared:0};
  if(strike)strike.vanguardGuard=guard;
  C.shield(owner,owner,oath.shield+owner.maxhp*oath.shieldRatio,1,ctx,{separate:true});
  showSkillEffect(ctx,{id:'wrathnar-vanguard'},target,owner,'travel');
 }
 if(guard.owner.hp<=0)return 0;
 guard.seen+=amount;
 const diverted=Math.floor(guard.seen*guard.ratio+1e-9)-guard.shared;
 guard.shared+=diverted;
 if(diverted)C.damage(guard.owner,diverted,{source:meta.source,type:meta.type,effect:'vanguardOath',redirected:true},ctx);
 return diverted;
}
function utility(source,skill,target,ctx){
 if(skill.buffs?.some(e=>e.type==='lifelineSong'||e.type==='vanguardOath')){
  if(!target||target===source||target.hp<=0||target.team!==source.team||distance(source,target)>skill.range+1e-9)return false;
 }
 if(!skill.stormRing)return;
 const center=ctx.castPoint;
 if(!Number.isFinite(center?.x)||!Number.isFinite(center.y)||distance(source,center)>skill.range+1e-9)return false;
 return C.applyEffect(source,source,{type:'stormRing',...skill.stormRing,x:center.x,y:center.y,radius:skill.radius,skill},ctx,{roll:false});
}
function crossesRing(from,to,ring){
 const dx=to.x-from.x,dy=to.y-from.y,x=from.x-ring.x,y=from.y-ring.y;
 const a=dx*dx+dy*dy,b=x*dx+y*dy,c=x*x+y*y-ring.radius**2;
 const discriminant=b*b-a*c;
 if(a<1e-10||discriminant<=1e-10)return false;
 const edge=Math.sqrt(discriminant);
 return [(-b-edge)/a,(-b+edge)/a].some(t=>t>1e-8&&t<=1+1e-8);
}
function forcedStep(unit,from,ctx){
 for(const source of battleUnits(ctx)){
  const ring=source.buffs?.stormRing;
  if(unit.hp<=0||source.hp<=0||source.team===unit.team||!ring||ring.lastTurn===source.turnCount||!crossesRing(from,unit,ring))continue;
  ring.lastTurn=source.turnCount;
  const part={magic:ring.base+R.effectiveStat(source,'innerPower')*ring.scale};
  C.damage(unit,R.finalDamageRange({min:part,max:part},source,unit).min,{source,type:'magic',effect:'stormRing'},ctx);
  const gloves=G.spellProc(source,unit,ring.skill,ctx.random||Math.random);
  if(gloves){const extra={magic:gloves};C.damage(unit,R.finalDamageRange({min:extra,max:extra},source,unit).min,{source,type:'magic',effect:'stormGloves'},ctx);}
  if(unit.hp>0)C.applyEffect(source,unit,{type:'slow',turns:1,power:ring.slow,chance:100},ctx);
  showSkillEffect(ctx,{id:'zagreus-storm-hit'},ring,unit,'travel');
 }
}
function skillBody(skill,stats,target=null){
 const ref=type=>R.effectNameHTML({type},stats),pct=n=>R.round2(n*100);
 const link=skill.buffs?.find(e=>e.type==='lifelineSong'),oath=skill.buffs?.find(e=>e.type==='vanguardOath');
 const clauses=[];
 if(skill.energyRefrain)clauses.push(`Nội tại: đánh thường hoặc kỹ năng gây sát thương có ${skill.energyRefrain.chance}% xác suất hồi ${pct(skill.energyRefrain.missingRatio)}% Năng lượng đã mất.`);
 if(skill.mutantPoison){
  const p=skill.mutantPoison;
  const amount=target?.maxhp?R.skillValue('magic',Math.max(1,Math.floor(C.periodicBase(target,{...p,type:'mutantPoison',stacks:1},stats)+1e-9))+' Sát thương Phép'):
   'Sát thương Phép theo '+R.skillValue('health',pct(p.healthRatio)+'% Máu tối đa địch')+' và '+R.skillValue('magic',pct(p.innerScale)+'% Nội lực');
  clauses.push(`Đánh trúng có ${p.chance}% đặt 1 tầng ${ref('mutantPoison')} trong ${p.turns} lượt, tối đa ${p.maxStacks} tầng.<br>Mỗi tầng giảm ${pct(p.resistLoss)}% Kháng Phép và gây ${amount} đầu lượt. Bỏ qua ${pct(mutant.bypass.magic)}% Kháng Phép.`);
 }
 if(skill.mutantPoisonBonus)clauses.push(`Tăng ${pct(skill.mutantPoisonBonus)}% sát thương lên mục tiêu đã có ${ref('mutantPoison')} trước đòn đánh.`);
 if(skill.electricCharge){
  const e=skill.electricCharge;
  clauses.push(`Nội tại: đánh thường hoặc kỹ năng trực tiếp trúng đặt lên từng địch 1 lớp ${ref('zagCharge')} trong ${e.turns} lượt, tối đa ${e.maxStacks} lớp. <br>Mỗi lớp có sẵn gây thêm <b>${pct(e.healthRatio)}% Máu tối đa của địch thành ST Phép</b>. Đánh trúng làm mới thời hạn.`);
 }
 if(skill.nightmareEcho)clauses.push(`Đánh trúng mục tiêu đã có ${ref('threat')}: thêm 1 lớp lên tối đa 2 kẻ địch khác đã mang dấu của Anastasia trong 1.8 m. Đủ 3 lớp sẽ gây ${ref('madness')} trong 1 lượt.`);
 if(skill.grappleReturn)clauses.push('Sau khi dùng Dây Móc trong lượt này, chém trúng cho phép giật dây về vị trí ban đầu trong 2.5m.');
 if(link)clauses.push(`Liên kết với đồng đội qua ${ref('lifelineSong')} trong ${link.turns} lượt. <br>Mỗi lượt đồng đội, lần đầu bị đánh trúng và còn sống hồi ${R.skillValue('heal',link.flat+' Máu')} và ${R.skillValue('heal',pct(link.ratio)+'% Máu đã mất')}.`);
 if(skill.psychicSever)clauses.push(`Tiêu hao ${ref('psychicSword')} để quét từ Cynthia tới kiếm. Chỉ các kẻ địch nằm dọc đoạn nối chịu đòn.`);
 if(skill.markShield)clauses.push(`Kích hoạt tối đa ${skill.waterMarkCap} ${ref('waterMark')}. Mỗi lần kích hoạt tạo ${R.skillValue('shield',Math.floor(markShieldAmount(stats,skill)+1e-9))} ${ref('shield')} trong ${skill.markShieldTurns} lượt cho đồng đội gần Fleurdelys nhất.`);
 if(skill.bloodSeal)clauses.push(`Nếu nhát đầu trúng và mục tiêu còn dưới ${pct(skill.bloodSeal.threshold)}% Máu khi trúng nhát thứ hai, gây thêm ${pct(skill.bloodSeal.bonus)}% sát thương.`);
 if(skill.houndOrder)clauses.push(`Khi bắn trúng và Quỷ Cẩu cách mục tiêu tối đa ${skill.houndOrder.range} m, nó vồ thêm một nhát, gây <b>${pct(skill.houndOrder.scale)}% sát thương Vật lý cơ bản của Quỷ Cẩu</b> theo bậc Triệu Hồi Quỷ Cẩu.`);
 if(skill.sporeTransfer)clauses.push(`Đánh trúng địch đang chịu ${ref('sativaCurse')} hoặc ${ref('parasite')} của Sativa: ${skill.sporeTransfer.chance}% xác suất gây ${ref('poison')} trong 1 lượt cho từng mục tiêu trong tối đa 2 kẻ địch gần nhất trong 1.8 m.`);
 if(oath)clauses.push(`Bảo hộ đồng đội bằng ${ref('vanguardOath')} trong ${oath.turns} lượt. Khi đồng đội trong 3 m nhận sát thương, chuyển ${pct(oath.ratio)}% sát thương sau phòng thủ sang Wrathnar.<br>Anh nhận ${R.skillValue('shield',Math.floor(oath.shield+oath.shieldRatio*(stats.maxhp||stats.health||0)))} ${ref('shield')} trong 1 lượt. Chỉ kích hoạt một lần.`);
 if(skill.stormRing){
  const ring=skill.stormRing;
  clauses.push(`Tạo ${ref('stormRing')} trong ${ring.turns} lượt. Kẻ địch bị đẩy hoặc kéo qua rìa chịu ${Math.floor(ring.base+ring.scale*R.effectiveStat(stats,'innerPower'))} sát thương Phép và ${ref('slow')} ${pct(ring.slow)}% Tốc độ trong 1 lượt. Tối đa một lần mỗi lượt Zagreus.`);
 }
 return clauses.map(text=>`<p>${text}</p>`).join('');
}
function createUI(bridge){
 const $=s=>root.document.querySelector(s);let detail=null,chosen=null,pane='profile',scrollNotice='',treeFilter='all',treeQuery='',previewRank=null;
 const backArrow='<svg class="companion-nav-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m14 5-7 7 7 7M7 12h13"/></svg>';
 if(!$('[data-view="companions"]'))$('[data-view="character"]').insertAdjacentHTML('afterend','<button data-view="companions"><span>⚓</span>Đồng Hành</button>');
 if(!$('#nav-companion-points'))$('[data-view="companions"]').insertAdjacentHTML('beforeend','<b id="nav-companion-points" hidden></b>');
 if(!$('#companions-view'))$('#character-view').insertAdjacentHTML('afterend','<section id="companions-view" class="workspace-view" aria-label="Đồng Hành" hidden><div id="companion-content"></div></section>');
 const tip=skill=>`data-tooltip-heading="${esc(skill.name)}" data-tooltip="${esc(skill.name)}" data-tooltip-html="${esc(R.skillMetaHTML(skill)+R.skillBodyHTML(skill,stats(bridge.profile(),skill.ownerId||detail||'samaira')))}"`;
 const progress=s=>`<div class="companion-progress"><div><span>Cấp ${s.level}</span><b>${s.level===R.MAX_LEVEL?'Cấp tối đa':`${s.xp} / ${xpRequired(s.level)} XP`}</b></div><span class="xp-track"><i style="width:${s.level===R.MAX_LEVEL?100:s.xp/xpRequired(s.level)*100}%"></i></span></div>`;
 function training(host,onBack,trainerId){
  const trainer=trainerId==='jamison'?'ĐÔ UÝ JAMISON · VƯƠNG THÀNH TEBACIA':trainerId==='petersen'?'DÂN QUÂN PETERSEN · LÀNG ARRAGONA':'ANDERSON · THÀNH SOLGAARD';
  const E=root.RemnantEconomy;
  const party=normalize(bridge.profile());
  const roster=Object.values(CATALOG).filter(d=>party.roster[d.id].unlocked).sort((a,b)=>a.name.localeCompare(b.name,'vi'));
  let selected=party.activeId||roster[0]?.id,pending=null,notice='';

  function buy(xp){
   const p=bridge.profile(),result=bridge.canEdit()&&train(p,selected,xp);
   pending=null;
   if(result){
    const member=state(p,selected);
    bridge.changed();
    notice=`${CATALOG[selected].name} nhận ${E.format(result.xp)} XP${result.levels?` · Lên cấp ${member.level}`:''}.`;
   }else notice='Không thể huấn luyện. Hãy kiểm tra Relz và giới hạn XP.';
   render('#training-title');
  }
  function render(focus='#training-title'){
   const p=bridge.profile(),member=selected?state(p,selected):null,canEdit=bridge.canEdit();
   const offers=member?TRAINING_PACKAGES.map(({xp})=>trainingOffer(p,selected,xp)):[];
   const confirmation=pending&&offers.find(offer=>offer.xp===pending);
   const blocked=!canEdit?'Chỉ huấn luyện ngoài chiến đấu.':offers[0]?.granted===0?offers[0].reason:'';
   host.innerHTML=`<div class="coach-heading training-heading"><div>
    <span class="eyebrow">${trainer}</span><h2 id="training-title" tabindex="-1">Huấn luyện Đồng Hành</h2>
   </div><div class="shop-wallet training-wallet">${E.walletHTML(p.relz)}</div></div>
   ${member?`<p>Chọn Đồng Hành và gói XP. Giới hạn theo cấp nhân vật chính là Lv.${p.level}.</p>
   <div class="training-roster" role="group" aria-label="Chọn Đồng Hành">${roster.map(d=>`<button type="button" data-training-companion="${d.id}" aria-pressed="${selected===d.id}">
    <span class="training-portrait" aria-hidden="true">${portrait(d.id)}</span><span>${esc(d.name)}</span>
   </button>`).join('')}</div>
   <section class="training-workbench" aria-label="Gói huấn luyện">
    <h3>${esc(CATALOG[selected].name)}</h3>${progress(member)}
    <div class="training-packages">${offers.map(({xp,cost,granted,reason})=>`<button type="button" data-training-package="${xp}" ${reason||!canEdit?'disabled':''}>
     <strong>+${xp} XP</strong><span>${E.format(cost)} Relz</span>
     ${reason==='Không đủ Relz.'&&!blocked?`<small>${reason}</small>`:granted>0&&granted<xp?`<small>Thực nhận ${granted} XP</small>`:''}
    </button>`).join('')}</div>
    ${blocked?`<p>${esc(blocked)}</p>`:''}
    ${confirmation?`<div class="training-confirm" role="group" aria-label="Xác nhận huấn luyện" tabindex="-1">
     <p>Gói ${confirmation.xp} XP vượt giới hạn. ${esc(CATALOG[selected].name)} sẽ nhận <b>${confirmation.granted} XP</b> với giá <b>${E.format(confirmation.cost)} Relz</b>.</p>
     <div class="world-dialog-actions"><button type="button" id="training-cancel">Hủy</button><button type="button" class="primary" id="training-confirm">Xác nhận</button></div>
    </div>`:''}
    ${notice?`<p class="training-notice" role="status">${esc(notice)}</p>`:''}
   </section>`:'<p>Chưa có Đồng Hành nào mở khóa.</p>'}
   <div class="world-dialog-actions"><button type="button" id="training-back">← Quay lại Anderson</button></div>`;
   host.querySelectorAll('[data-training-companion]').forEach(button=>button.onclick=()=>{
    selected=button.dataset.trainingCompanion;pending=null;notice='';render(`[data-training-companion="${selected}"]`);
   });
   host.querySelectorAll('[data-training-package]').forEach(button=>button.onclick=()=>{
    const xp=Number(button.dataset.trainingPackage),offer=trainingOffer(bridge.profile(),selected,xp);
    if(!offer||offer.reason||!bridge.canEdit())return;
    if(offer.granted<xp){pending=xp;notice='';render('.training-confirm');}
    else buy(xp);
   });
   const confirm=host.querySelector('#training-confirm');
   if(confirm){
    confirm.onclick=()=>buy(confirmation.xp);
    host.querySelector('#training-cancel').onclick=()=>{pending=null;render(`[data-training-package="${confirmation.xp}"]`);};
   }
   host.querySelector('#training-back').onclick=onBack;
   host.querySelector(focus)?.focus();
  }
  render();
 }
 function scrolls(p,id,canEdit){const E=root.RemnantEconomy;return `<section class="companion-scrolls" aria-label="Cuộn Sách Tri Thức"><div class="companion-scroll-heading"><h3>Cuộn Sách Tri Thức</h3><span>XP Đồng Hành</span></div><div class="companion-scroll-grid">${Object.values(E.KNOWLEDGE_SCROLLS).map(item=>{const count=integer(p.knowledgeScrolls?.[item.id]),reason=!canEdit?'Kết thúc giao tranh để sử dụng.':scrollUseReason(p,id,item.id),color=root.RemnantProgression.RARITIES.find(r=>r.id===item.rarity).color;return `<span class="companion-scroll-wrap" data-scroll-entry="${item.id}" tabindex="0" data-tooltip-style="item" data-tooltip-heading="${esc(item.name)}" data-tooltip="${esc(item.name)}" data-tooltip-html="${esc(E.scrollDetails(item.id)+(reason?'<p>'+esc(reason)+'</p>':''))}"><button class="companion-scroll" data-companion-scroll="${item.id}" style="--rarity:${color}" aria-label="Dùng ${item.name}, +${item.xp} XP, có ${count}" ${reason?'disabled':''}><span class="companion-scroll-art">${root.RemnantItemArt.consumable(item.id)}<b>${count}</b><small>${item.tier}</small></span><strong>+${item.xp} XP</strong></button></span>`;}).join('')}</div><p class="companion-scroll-notice" role="status" aria-live="polite">${esc(scrollNotice)}</p></section>`;}
 function focus(selector){$('#companion-content').querySelector(selector)?.focus({preventScroll:true});}
 function changed(selector){bridge.changed();render();if(selector)focus(selector);}
 function playStory(id){
  const films=root.RemnantMemories;
  if(films.active||!state(bridge.profile(),id).unlocked)return;
  films.play('ally-'+id,null,()=>bridge.notify('Chưa tải được phim. Hãy thử lại trong Hồ sơ đồng hành.'));
 }
 function unlockButton(p,d,canEdit){
  const reason=!canEdit?'Kết thúc giao tranh để mở khóa Đồng Hành.':'Cần 1 Lệnh Bài Hiệu Triệu.';
  return `<button type="button" class="companion-unlock" data-companion-unlock="${d.id}" aria-label="Mở khóa ${esc(d.name)}" data-tooltip-style="item" data-tooltip="Lệnh Bài Hiệu Triệu" data-tooltip-html="${esc(root.RemnantEconomy.companionTokenDetails())}" ${!canEdit||!p.companionTokens?`disabled aria-description="${reason}"`:''}>Mở khóa</button>`;
 }
 function tokenBalance(p){
  const {id,name}=root.RemnantEconomy.COMPANION_TOKEN;
  return `<span class="companion-token-balance"><span class="companion-token-icon">${root.RemnantItemArt.consumable(id)}</span><span>${name}</span><b data-companion-token-count>${root.RemnantEconomy.format(p.companionTokens)}</b></span>`;
 }
 let rosterTab='all',rosterQuery='',sortBy='name';
 const content=$('#companion-content'),hint=()=> 'Kéo kỹ năng vào ô 3–6. Kéo giữa hai ô để đổi chỗ.';
 const cancelDrag=root.RemnantUI.bindLoadout(content,bridge,()=>state(bridge.profile(),detail).loadout,(id,index)=>{
  const p=bridge.profile();
  if(!detail||$('#companions-view').hidden||!bridge.canEdit()||nodeById(id)?.ownerId!==detail||!assign(p,id,index))return;
  chosen=id;previewRank=null;changed(`[data-companion-slot="${index}"]`);
 },hint);
 function renderRoster(p,party,canEdit){
  const U=root.RemnantUI,states=party.roster,active=CATALOG[party.activeId];
  const tabs=[['all','Tất cả',()=>true],['open','Đã mở',s=>s.unlocked],['points','Còn điểm',s=>s.unlocked&&points(s)>0],['locked','Chưa mở',s=>!s.unlocked]];
  const all=Object.values(CATALOG),match=tabs.find(t=>t[0]===rosterTab)[2];
  const rows=all.filter(d=>match(states[d.id])&&U.fold(d.name+' '+d.role).includes(U.fold(rosterQuery))).sort((a,b)=>{
   const x=states[a.id],y=states[b.id];
   return Number(y.unlocked)-Number(x.unlocked)||(sortBy==='level'?y.level-x.level:sortBy==='points'?points(y)-points(x):0)||a.name.localeCompare(b.name,'vi');
  });
  content.innerHTML=`<header class="hub-head">${U.heading('party','Đồng hành')}
   ${active?`<button data-companion="${active.id}">Trong đội · <b>${esc(active.name)}</b></button>`:'<span>Chưa vào đội</span>'}${tokenBalance(p)}</header>
   <div class="hub-tools roster-tools"><nav class="hub-tabs" aria-label="Lọc đồng hành">${tabs.map(([id,label,test])=>`<button data-roster-tab="${id}" aria-pressed="${id===rosterTab}">${label} <small>${all.filter(d=>test(states[d.id])).length}</small></button>`).join('')}</nav>
   <input type="search" data-roster-search placeholder="Tìm đồng hành…" aria-label="Tìm đồng hành" value="${esc(rosterQuery)}"><select data-roster-sort aria-label="Sắp xếp đồng hành">${[['name','Tên A – Z'],['level','Cấp ↓'],['points','Điểm ↓']].map(([id,name])=>`<option value="${id}" ${id===sortBy?'selected':''}>${name}</option>`).join('')}</select></div>
   <div class="roster-grid">${rows.map(d=>{
    const s=states[d.id],joined=d===active,spare=s.unlocked?points(s):0;
    return `<article class="roster-card ${joined?'joined':''} ${s.unlocked?'':'sealed'}" data-companion-card="${d.id}">
      <button data-companion="${d.id}" aria-label="Xem ${esc(d.name)}"><img src="${esc(d.portrait)}" alt="" decoding="async">
       <small>${s.unlocked?'Lv.'+s.level:'Chưa mở'}</small><strong>${esc(d.name)}</strong><span>${esc(d.role)}</span></button>
      ${spare?`<b class="spare" data-companion-points="${d.id}" data-tooltip="${spare} điểm kỹ năng chưa dùng">+${spare}</b>`:''}
      ${s.unlocked?`<button data-party="${d.id}" aria-label="${joined?'Rời đội':'Vào đội'} · ${d.name}" ${canEdit?'':'disabled'}>${joined?'✓ Trong đội · Rời đội':'+ Vào đội'}</button>`:unlockButton(p,d,canEdit)}
     </article>`;
   }).join('')||'<p>Không có đồng hành phù hợp.</p>'}</div>
   <p class="roster-note"><b>+3</b> Điểm kỹ năng chưa dùng · Mở khóa bằng 1 Lệnh Bài Hiệu Triệu.</p>`;
 }
 function skillRow(p,id,s,can,node=null){
  const key=node?.id||'attack',rank=node?s.ranks[key]||0:s.basicRank,max=node?MAX_SKILL_RANK:MAX_BASIC_RANK;
  const skill=node?ability(p,key,Math.max(1,rank)):basic(id,s.basicRank),passive=node?.activation==='passive',locked=node&&s.level<node.level;
  const slot=s.loadout.indexOf(key);
  return `<button ${node?`data-companion-skill="${key}"`:'data-companion-basic'} aria-pressed="${chosen===key}" ${tip(skill)}
   aria-label="${esc(skill.name)} · Bậc ${rank}/${max}${passive?' · Nội tại':''}" ${node&&can&&!passive&&rank?'data-drag-skill="'+key+'" aria-keyshortcuts="3 4 5 6"':''}>
   <span class="pc-art ${locked?'sealed':''}">${R.skillIconHTML(skill)}${passive?'<b class="passive-tag">P</b>':''}${slot>=0?'<small>'+(slot+3)+'</small>':''}</span>
   <i>${Array.from({length:max},(_,i)=>`<i class="${i<rank?'lit':''}"></i>`).join('')}</i>${node?'Lv.'+node.level:'Thường'}</button>`;
 }
 function render(){
  cancelDrag();
  const p=bridge.profile();if(!p)return;const party=normalize(p),host=content,canEdit=bridge.canEdit();
  if(!detail)return renderRoster(p,party,canEdit);
  const s=party.roster[detail],d=CATALOG[detail],values=stats(p,detail),can=canEdit&&s.unlocked,active=party.activeId===detail;
  const matches=name=>root.RemnantUI.fold(name).includes(root.RemnantUI.fold(treeQuery));
  const shown=nodesFor(detail).filter(n=>(treeFilter==='all'||(treeFilter==='passive')===(n.activation==='passive'))&&matches(n.name));
  const showBasic=treeFilter!=='passive'&&matches(basic(detail).name);
  host.innerHTML=`<header class="hub-head ally-head"><button data-companion-back>${backArrow} Đồng hành</button>
    <div><h1>${esc(d.name)}</h1><small>${esc(d.role)}</small></div>
    ${s.unlocked?`<button data-party="${detail}" ${!can?'disabled':''}>${active?'✓ Rời đội':'+ Vào đội'}</button>`:unlockButton(p,d,canEdit)}
    <div class="hub-tools"><button data-cycle="-1" aria-label="Đồng hành trước">‹</button>
    <select data-companion-switch aria-label="Chọn đồng hành">${Object.values(CATALOG).sort((a,b)=>Number(party.roster[b.id].unlocked)-Number(party.roster[a.id].unlocked)||a.name.localeCompare(b.name,'vi')).map(c=>`<option value="${c.id}" ${detail===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}</select>
    <button data-cycle="1" aria-label="Đồng hành sau">›</button></div></header>
    <nav class="hub-tabs ally-tabs">${[['profile','Hồ sơ'],['stats','Chỉ số'],['skills','Kỹ năng']].map(([id,text])=>`<button data-companion-tab="${id}" aria-pressed="${pane===id}">${text}</button>`).join('')}</nav>
    <div class="ally-layout" data-pane="${pane}">
     <section id="companion-profile" class="hub-box"><button class="ally-cover" data-portrait aria-label="Xem toàn bộ chân dung"><img class="${s.unlocked?'':'sealed'}" src="${esc(d.portrait)}" alt="${esc(d.name)}"><span>⛶</span></button>
     ${s.unlocked&&root.RemnantMemories.has('ally-'+detail)?`<button type="button" class="ally-story" data-ally-story ${canEdit?'':'disabled'}><span aria-hidden="true">▶</span> Hồi ức · ${esc(root.RemnantCompanionStories[detail].name)}</button>`:''}
     ${progress(s)}${scrolls(p,detail,canEdit)}
     ${p.testServer?`<div class="companion-test-level"><label for="companion-test-level">Cấp thử nghiệm</label><input id="companion-test-level" type="number" min="1" max="${R.MAX_LEVEL}" step="1" value="${s.level}" inputmode="numeric" ${!canEdit?'disabled':''}><button data-companion-test-level ${!canEdit?'disabled':''}>Áp dụng</button></div>`:''}
     ${s.unlocked?'':`<p>Cần 1 Lệnh Bài Hiệu Triệu · Có ${root.RemnantEconomy.format(p.companionTokens)}.</p>`}</section>
     <div class="ally-stats"><section class="hub-box"><h3>Chỉ số</h3>${statSchema(detail).map(([key,label,help])=>`<div tabindex="0" data-tooltip-heading="${label}" data-tooltip="${esc(help)}"><span>${label}</span><b data-companion-stat="${key}">${key==='speed'?R.round2(values[key])+' m':root.RemnantProgression.formatStat(key,values[key])}</b></div>`).join('')}</section>
     ${G.panel(p,detail,s,canEdit)}</div>
     <section id="companion-workbench">
      <div class="hub-box ally-belt"><h3>Mang vào chiến đấu</h3><div>${s.loadout.map((id,i)=>{
       const a=ability(p,id);return `<button data-companion-slot="${i}" data-drop-slot="${i}" ${a&&can?'data-drag-skill="'+id+'" aria-keyshortcuts="3 4 5 6"':''} aria-label="Ô ${i+3}: ${a?a.name:'Chưa gắn kỹ năng'}" ${a?tip(a):''}><span class="pc-art">${a?R.skillIconHTML(a):'＋'}</span><small>${i+3}</small></button>`;
      }).join('')}</div><p data-loadout-hint aria-live="polite">${hint()}</p></div>
      <div class="hub-box"><div class="hub-tools"><h3>Kỹ năng</h3><b>${points(s)} điểm</b><input type="search" data-companion-search aria-label="Tìm kỹ năng" placeholder="Tìm chiêu…" value="${esc(treeQuery)}">
      <select data-tree-filter aria-label="Lọc kỹ năng">${[['all','Tất cả'],['active','Chủ động'],['passive','Nội tại']].map(([id,label])=>`<option value="${id}" ${id===treeFilter?'selected':''}>${label}</option>`).join('')}</select></div>
      <div class="ally-tree">${showBasic?skillRow(p,detail,s,can):''}${shown.map(n=>skillRow(p,detail,s,can,n)).join('')}${!shown.length&&!showBasic?'<p>Không có kỹ năng phù hợp.</p>':''}</div>
      <aside id="companion-skill-detail" aria-label="Chi tiết kỹ năng">${skillDetail(p,chosen,can)}</aside></div>
      ${!canEdit?'<p>Hoàn thành giao tranh để chỉnh đội hình và kỹ năng.</p>':''}</section>
    </div>`;
 }
 function skillDetail(p,id,can){
  const isBasic=id==='attack',n=nodeById(id),s=state(p,detail);
  const rank=isBasic?s.basicRank:s.ranks[id]||0,max=isBasic?MAX_BASIC_RANK:MAX_SKILL_RANK;
  const at=r=>isBasic?basic(detail,r):ability(p,id,r);
  const shownRank=previewRank??Math.max(1,rank),skill=at(shownRank),next=shownRank<max?at(shownRank+1):null;
  const reason=learnReason(p,id,detail),values=stats(p,detail);
  return `<div class="companion-inspector-title">${R.skillIconHTML(skill)}<div><span class="eyebrow">${rank?'BẬC '+rank+' / '+max:'CHƯA HỌC'}</span><h3>${skill.name}</h3></div></div>
   <div class="companion-preview-controls" role="group" aria-label="Xem thử bậc kỹ năng"><span>Xem bậc</span><button data-companion-preview-step="-1" aria-label="Xem bậc trước" ${shownRank===1?'disabled':''}>−</button><b>${shownRank}/${max}</b><button data-companion-preview-step="1" aria-label="Xem bậc sau" ${shownRank===max?'disabled':''}>+</button><button data-companion-preview-current>Hiện tại</button></div>${R.skillMetaHTML(skill)}<section class="companion-current-rank"><h4>${shownRank!==Math.max(1,rank)?'Xem trước · Bậc '+shownRank:rank?'Hiện tại · Bậc '+rank:'Khi học · Bậc 1'} · Lv.${skillRankLevel(id,shownRank)}</h4>${R.skillBodyHTML(skill,values)}</section>
   ${next?`<details class="companion-next-rank"><summary>Bậc tiếp theo · ${shownRank+1} · Lv.${skillRankLevel(id,shownRank+1)}<span>+</span></summary>${R.skillBodyHTML(next,values)}</details>`:''}
   <div class="companion-inspector-actions"><button class="companion-upgrade" data-companion-learn="${id}" ${reason||!can?'disabled':''}>${rank>=max?'Đã đạt bậc tối đa':rank?'Nâng bậc · 1 điểm':'Học kỹ năng · 1 điểm'}</button>${reason&&rank<max?`<p>${esc(reason)}</p>`:''}</div>
   ${isBasic?'<p>Đòn đánh thường luôn ở ô 2.</p>':n.activation==='passive'?'<p>Nội tại · Không chiếm ô kỹ năng.</p>':''}`;
 }
 $('#companion-content').addEventListener('click',event=>{
  const p=bridge.profile(),scroll=event.target.closest('[data-companion-scroll]'),open=event.target.closest('[data-companion]'),back=event.target.closest('[data-companion-back]'),tab=event.target.closest('[data-companion-tab]'),join=event.target.closest('[data-party]'),openLock=event.target.closest('[data-companion-unlock]'),learnButton=event.target.closest('[data-companion-learn]'),basicButton=event.target.closest('[data-companion-basic]'),skill=event.target.closest('[data-companion-skill]'),slot=event.target.closest('[data-companion-slot]');
  const step=event.target.closest('[data-companion-preview-step]'),cycle=event.target.closest('[data-cycle]'),group=event.target.closest('[data-roster-tab]');
  if(group){rosterTab=group.dataset.rosterTab;render();return;}
  if(cycle){const select=$('[data-companion-switch]');select.selectedIndex=(select.selectedIndex+Number(cycle.dataset.cycle)+select.length)%select.length;select.dispatchEvent(new Event('change',{bubbles:true}));return;}
  if(event.target.closest('[data-ally-story]')){
   if(bridge.canEdit()&&detail)playStory(detail);
   return;
  }
  if(event.target.closest('[data-portrait]')){const d=CATALOG[detail];root.RemnantUI.inspectPanel(d.name,`<img class="ally-full" src="${esc(d.portrait)}" alt="${esc(d.name)}">`);return;}
  if(step&&chosen){const member=state(p,detail),isBasic=chosen==='attack',max=isBasic?MAX_BASIC_RANK:MAX_SKILL_RANK,actual=isBasic?member.basicRank:member.ranks[chosen]||1;previewRank=Math.max(1,Math.min(max,(previewRank??actual)+Number(step.dataset.companionPreviewStep)));render();focus(`[data-companion-preview-step="${step.dataset.companionPreviewStep}"]`);return;}
  if(event.target.closest('[data-companion-preview-current]')){previewRank=null;render();focus('[data-companion-preview-current]');return;}
  if(event.target.closest('[data-companion-test-level]')){
   if(!bridge.canEdit())return bridge.notify('Kết thúc giao tranh để chỉnh cấp Đồng Hành.');
   const level=Number($('#companion-test-level').value);if(!root.RemnantTesting.validLevel(level))return bridge.notify(`Chọn cấp nguyên từ 1 đến ${R.MAX_LEVEL}.`);
   if(setTestLevel(p,detail,level)){chosen='attack';previewRank=null;scrollNotice='';changed('[data-companion-test-level]');bridge.notify('Đã đổi cấp và hoàn lại điểm kỹ năng Đồng Hành.');}
  }else if(event.target.closest('[data-companion-gear-rank]')){
   if(!bridge.canEdit())return bridge.notify('Kết thúc giao tranh để chỉnh trang bị Đồng Hành.');
   const button=event.target.closest('[data-companion-gear-rank]'),id=button.dataset.companionGearRank,rank=state(p,detail).gearRanks[id]+Number(button.dataset.rankDelta);
   if(G.setTestRank(p,detail,id,rank)){root.RemnantUI.hideTooltip();changed(`[data-companion-gear-info="${id}"]`);}
  }else if(scroll){if(!bridge.canEdit())return bridge.notify('Kết thúc giao tranh để sử dụng cuộn sách.');const result=useScroll(p,detail,scroll.dataset.companionScroll);if(result){scrollNotice=`+${result.xp} XP cho ${CATALOG[detail].name}${result.levels?` · Lên cấp ${state(p,detail).level}!`:''}`;changed('[data-scroll-entry="'+scroll.dataset.companionScroll+'"]');}}
  else if(event.target.closest('[data-companion-gear-upgrade]')){
   const itemId=event.target.closest('[data-companion-gear-upgrade]').dataset.companionGearUpgrade;
   if(bridge.canEdit()&&G.upgrade(p,detail,itemId)){
    root.RemnantSFX?.cue('forge');
    root.RemnantUI.hideTooltip();
    bridge.notify('Đã nâng '+G.items(detail).find(item=>item.id===itemId).name+'.');
    changed(`[data-companion-gear-info="${itemId}"]`);
   }
  }
  else if(event.target.closest('[data-companion-gear-info]')){
   root.RemnantUI.showTooltip(event.target.closest('[data-companion-gear-info]'),true);
  }
  else if(open){detail=open.dataset.companion;scrollNotice='';chosen='attack';previewRank=null;treeFilter='all';treeQuery='';pane='profile';render();focus('[data-companion-back]');window.scrollTo({top:0,behavior:'instant'});}
  else if(back){const id=detail;detail=null;chosen=null;render();focus(`[data-companion="${id}"]`);}
  else if(tab){pane=tab.dataset.companionTab;render();focus(`[data-companion-tab="${pane}"]`);}
  else if(openLock){
   if(!bridge.canEdit())return bridge.notify('Kết thúc giao tranh để mở khóa Đồng Hành.');
   const id=openLock.dataset.companionUnlock;
   if(unlock(p,id)){
    bridge.notify(`Đã mở khóa ${CATALOG[id].name}.`);
    changed(`[data-party="${id}"]`);
    // Commit the unlock before loading any media. Replays never spend a token.
    if(root.RemnantMemories.has('ally-'+id))playStory(id);
   }
  }
  else if(join){if(!bridge.canEdit())return bridge.notify('Kết thúc giao tranh để chỉnh đội hình.');const id=join.dataset.party;if(setParty(p,p.companions.activeId===id?null:id))changed(`[data-party="${id}"]`);}
  else if(learnButton){if(bridge.canEdit()&&learn(p,learnButton.dataset.companionLearn,detail)){root.RemnantSFX?.cue('learn');chosen=learnButton.dataset.companionLearn;previewRank=null;changed(chosen==='attack'?'[data-companion-basic]':`[data-companion-skill="${chosen}"]`);}}
  else if(basicButton){chosen='attack';previewRank=null;render();focus('[data-companion-basic]');}
  else if(skill){chosen=skill.dataset.companionSkill;previewRank=null;render();focus(`[data-companion-skill="${chosen}"]`);}
  else if(slot){const index=Number(slot.dataset.companionSlot),id=state(p,detail).loadout[index];if(id){chosen=id;previewRank=null;render();focus(`[data-companion-slot="${index}"]`);}}
 });
 content.addEventListener('input',event=>{
  const selector=detail?'[data-companion-search]':'[data-roster-search]';
  if(!event.target.matches(selector))return;
  const position=event.target.selectionStart;
  if(detail)treeQuery=event.target.value;else rosterQuery=event.target.value;
  render();focus(selector);$(selector).setSelectionRange(position,position);
 });
 content.addEventListener('change',event=>{
  if(event.target.matches('[data-roster-sort]')){sortBy=event.target.value;render();focus('[data-roster-sort]');return;}
  if(event.target.matches('[data-tree-filter]')){treeFilter=event.target.value;render();focus('[data-tree-filter]');return;}
  if(!event.target.matches('[data-companion-switch]')||!Object.hasOwn(CATALOG,event.target.value))return;
  detail=event.target.value;chosen='attack';previewRank=null;treeFilter='all';treeQuery='';scrollNotice='';render();focus('[data-companion-switch]');
 });
 return {render,training,reset(){cancelDrag();rosterTab="all";rosterQuery="";sortBy="name";detail=null;chosen=null;pane='profile';scrollNotice='';treeFilter='all';treeQuery='';previewRank=null;}};
}
root.RemnantCompanions={xpRequired,XP_VERSION,STAT_GROWTH_MULTIPLIER,MAX_SKILL_RANK,MAX_BASIC_RANK,MAX_SKILL_POINTS,CATALOG,NODES,SATIVA_NODES,ZAGREUS_NODES,ROBIN_NODES,WRATHNAR_NODES,CARLIA_NODES,BRUNO_NODES,FLEURDELYS_NODES,CYNTHIA_NODES,ANASTASIA_NODES,ANASTASIA_EXTRA_NODES,BRUNO_EXTRA_NODES,CARLIA_EXTRA_NODES,FLEURDELYS_EXTRA_NODES,ROBIN_EXTRA_NODES,SAMAIRA_EXTRA_NODES,SATIVA_EXTRA_NODES,ZAGREUS_EXTRA_NODES,nodesFor,statSchema,normalize,state,points,setTestLevel,unspentPoints,stats,basic,ability,skillRankLevel,learnReason,learn,assign,setParty,unlock,gainXP,grantXP,TRAINING_MIN_LEVEL,trainingOffer,train,scrollUseReason,useScroll,makeActor,summon,portrait,createUI,hitState,onHit,basicPassiveHit,electricChargeDamage,markShield,houndFollowUp,lifelineAfterHit,redirectDamage,utility,forcedStep,skillBody};
})(globalThis);
