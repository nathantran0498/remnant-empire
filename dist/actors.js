(function(root){
'use strict';
const ATLAS={"foes": {"width": 1263, "height": 1246, "cols": 4, "rows": 4, "rects": [[90, 128, 149, 117, 0, 0, 316, 312], [383, 99, 174, 150, 316, 0, 316, 312], [687, 138, 168, 103, 632, 0, 315, 312], [989, 99, 205, 145, 947, 0, 316, 312], [97, 437, 149, 87, 0, 312, 316, 311], [379, 395, 194, 153, 316, 312, 316, 311], [699, 431, 156, 111, 632, 312, 315, 311], [998, 396, 180, 162, 947, 312, 316, 311], [92, 689, 142, 153, 0, 623, 316, 311], [396, 668, 158, 176, 316, 623, 316, 311], [686, 674, 163, 169, 632, 623, 315, 311], [1015, 691, 154, 152, 947, 623, 316, 311], [108, 976, 108, 161, 0, 934, 316, 312], [393, 968, 147, 171, 316, 934, 316, 312], [707, 972, 125, 166, 632, 934, 315, 312], [995, 1007, 185, 122, 947, 934, 316, 312]]}, "npcs": {"width": 1774, "height": 887, "cols": 4, "rows": 2, "rects": [[118, 12, 202, 425, 0, 0, 444, 444], [564, 10, 196, 426, 444, 0, 443, 444], [1005, 10, 190, 424, 887, 0, 443, 444], [1404, 8, 242, 428, 1330, 0, 444, 444], [117, 451, 216, 431, 0, 444, 444, 443], [577, 451, 167, 431, 444, 444, 443, 443], [1000, 451, 194, 431, 887, 444, 443, 443], [1369, 514, 374, 357, 1330, 444, 444, 443]]}, "wildlife": {"width": 1254, "height": 1254, "cols": 4, "rows": 4, "rects": [[31, 65, 252, 223, 0, 0, 314, 314], [341, 66, 256, 226, 314, 0, 313, 314], [650, 67, 264, 225, 627, 0, 313, 314], [962, 65, 266, 236, 940, 0, 314, 314], [17, 394, 279, 193, 0, 314, 314, 313], [330, 388, 280, 205, 314, 314, 313, 313], [643, 388, 280, 206, 627, 314, 313, 313], [956, 384, 275, 222, 940, 314, 314, 313], [15, 717, 293, 145, 0, 627, 314, 313], [334, 646, 272, 204, 314, 627, 313, 313], [644, 738, 286, 187, 627, 627, 313, 313], [963, 721, 259, 148, 940, 627, 314, 313], [29, 1014, 247, 210, 0, 940, 314, 314], [336, 998, 254, 223, 314, 940, 313, 314], [644, 989, 260, 235, 627, 940, 313, 314], [951, 968, 285, 256, 940, 940, 314, 314]]}, "effects": {"width": 1263, "height": 1245, "cols": 4, "rows": 4, "rects": [[100, 147, 94, 100, 0, 0, 316, 311], [349, 78, 283, 196, 316, 0, 316, 311], [632, 23, 296, 284, 632, 0, 315, 311], [970, 38, 240, 226, 947, 0, 316, 311], [82, 427, 113, 113, 0, 311, 316, 311], [318, 376, 314, 196, 316, 311, 316, 311], [632, 341, 287, 257, 632, 311, 315, 311], [965, 340, 265, 242, 947, 311, 316, 311], [71, 710, 245, 117, 0, 622, 316, 312], [316, 641, 316, 240, 316, 622, 316, 312], [632, 632, 299, 254, 632, 622, 315, 312], [1030, 641, 181, 293, 947, 622, 316, 312], [17, 938, 272, 263, 0, 934, 316, 311], [322, 935, 278, 256, 316, 934, 316, 311], [654, 939, 250, 241, 632, 934, 315, 311], [961, 934, 253, 263, 947, 934, 316, 311]]}, "hostiles": {"width": 1263, "height": 1246, "cols": 4, "rows": 6, "rects": [[90, 38, 142, 165, 0, 0, 316, 220], [402, 38, 145, 170, 316, 0, 316, 220], [711, 41, 120, 170, 632, 0, 315, 220], [1003, 51, 214, 160, 947, 0, 316, 220], [82, 245, 160, 171, 0, 220, 316, 210], [393, 245, 164, 171, 316, 220, 316, 210], [706, 245, 154, 176, 632, 220, 315, 210], [1001, 229, 196, 191, 947, 220, 316, 210], [79, 439, 171, 184, 0, 430, 316, 199], [395, 443, 161, 183, 316, 430, 316, 199], [698, 443, 154, 183, 632, 430, 315, 199], [980, 445, 219, 181, 947, 430, 316, 199], [83, 650, 163, 170, 0, 629, 316, 204], [395, 649, 161, 170, 316, 629, 316, 204], [723, 653, 135, 168, 632, 629, 315, 204], [1003, 631, 160, 196, 947, 629, 316, 204], [92, 841, 129, 176, 0, 833, 316, 197], [401, 840, 134, 177, 316, 833, 316, 197], [714, 839, 120, 180, 632, 833, 315, 197], [989, 850, 228, 167, 947, 833, 316, 197], [82, 1043, 146, 174, 0, 1030, 316, 216], [392, 1041, 147, 177, 316, 1030, 316, 216], [710, 1045, 139, 173, 632, 1030, 315, 216], [985, 1041, 198, 176, 947, 1030, 316, 216]]}};
// Aligned by the soles of each pose, independent of the height of raised arms.
const southRows=['stormWolf','emberBoar','riftEye','thunderGuard','volta'];
const towerSprites={towerLance:0,towerRetainer:0,towerBow:1,towerArbalist:1,towerKeeper:2,goldHorn:3,silverHorn:4,towerStone:5,towerGate:5,towerMirror:2};
const towerIndex=u=>towerSprites[u.foeType||u.species||u.id];
ATLAS.tower={width:1536,height:1024,cols:3,rows:2,rects:[
 [114,3,248,466],[523,45,460,419],[1066,8,437,470],[4,512,492,494],[553,512,416,494],[1053,512,449,494]
].map(r=>[...r,...r])};
const faceSheets={
 tower:['towerLance','towerBow','towerKeeper','goldHorn','silverHorn','towerMirror','towerRetainer','towerArbalist','towerStone'],
 south:[...southRows.slice(0,4),'stoneMother','stoneChild']
};
function facePortrait(type,sheet){
 const index=faceSheets[sheet].indexOf(type);
 if(index<0)return '';
 const box=[index%3*256+4,Math.floor(index/3)*256+4,248,248].join(' ');
 return `<svg class="actor-art actor-portrait" data-actor-id="${type}" data-actor-sheet="${sheet}-portraits" viewBox="${box}" aria-hidden="true"><image href="assets/actor-${sheet}-portraits.webp" width="768" height="${sheet==='tower'?768:512}"/></svg>`;
}
function towerPortrait(u){
 const type=u.foeType||u.species||u.id;
 if(type==='towerGate')return '<svg class="actor-art actor-portrait" viewBox="0 0 100 100" aria-hidden="true"><image href="assets/tower-gate.webp" width="100" height="100" preserveAspectRatio="xMidYMid slice"/></svg>';
 return facePortrait(type,'tower');
}
ATLAS.south={width:1122,height:1402,cols:4,rows:5,rects:[
 [[8,25,257,208],[283,46,270,178],[562,20,241,212],[823,33,299,207]],
 [[1,298,273,212],[282,302,275,207],[566,288,250,217],[817,304,305,214]],
 [[5,548,265,238],[287,543,267,247],[565,543,252,237],[817,546,305,240]],
 [[6,803,258,250],[281,809,268,244],[557,793,262,256],[822,802,293,249]],
 [[23,1084,197,304],[285,1085,208,303],[565,1084,236,304],[837,1083,275,305]]
].flatMap(row=>row.map(([x,y,w,h])=>[x,y,w,h,x,y+h-310,w,310]))};
Object.assign(ATLAS,root.RemnantSouthFX.atlases);
function southPortrait(unit){
 const type=unit.foeType||unit.species||unit.archetype||unit.id;
 if(type!=='volta')return facePortrait(type,'south');
 const row=4,box='96 1090 100 100';
 return `<svg class="actor-art actor-portrait" data-actor-id="${southRows[row]}" data-actor-sheet="south" viewBox="${box}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="assets/actor-south.webp" width="1122" height="1402"/></svg>`;
}
ATLAS.frontier={"width":1024,"height":1536,"cols":4,"rows":6,"rects":[[46,7,161,246,0,0,256,256],[304,7,158,246,256,0,256,256],[565,7,145,244,512,0,256,256],[791,15,209,239,768,0,256,256],[43,261,167,251,0,256,256,256],[309,263,153,249,256,256,256,256],[563,262,144,250,512,256,256,256],[802,257,208,255,768,256,256,256],[43,512,172,256,0,512,256,256],[322,512,139,256,256,512,256,256],[568,512,152,256,512,512,256,256],[790,512,226,256,768,512,256,256],[6,768,233,256,0,768,256,256],[263,768,235,256,256,768,256,256],[527,768,241,256,512,768,256,256],[768,768,246,256,768,768,256,256],[7,1024,235,256,0,1024,256,256],[265,1024,235,256,256,1024,256,256],[525,1024,243,256,512,1024,256,256],[768,1024,252,256,768,1024,256,256],[32,1358,183,162,0,1280,256,256],[284,1359,178,162,256,1280,256,256],[547,1357,162,163,512,1280,256,256],[776,1360,230,147,768,1280,256,256]]};
ATLAS.samaira={"width":1265,"height":1243,"cols":4,"rows":4,"rects":[[80,15,151,282,0,0,316,311],[374,14,165,284,316,0,316,311],[692,15,164,282,632,0,317,311],[961,24,278,272,949,0,316,311],[88,318,200,304,0,311,316,311],[373,318,232,304,316,311,316,311],[684,320,212,302,632,311,317,311],[951,327,293,295,949,311,316,311],[51,622,196,310,0,622,316,310],[354,622,208,310,316,622,316,310],[674,622,176,310,632,622,317,310],[959,622,290,310,949,622,316,310],[49,932,202,273,0,932,316,311],[344,932,204,277,316,932,316,311],[676,932,273,277,632,932,317,311],[949,932,296,277,949,932,316,311]]};
ATLAS.sativa={"width":1536,"height":1024,"cols":4,"rows":2,"rects":[[84,13,248,466,0,0,384,512],[465,14,247,458,384,0,384,512],[839,14,313,469,768,0,384,512],[1152,4,338,508,1152,0,384,512],[67,524,248,473,0,512,384,512],[413,526,271,471,384,512,384,512],[788,525,364,472,768,512,384,512],[1152,512,340,486,1152,512,384,512]]};
ATLAS.zagreus={"width":1774,"height":887,"cols":4,"rows":2,"rects":[[75,8,259,413,0,0,444,444],[473,10,286,409,444,0,443,444],[916,10,414,409,887,0,443,444],[1330,18,430,400,1330,0,444,444],[62,453,316,408,0,444,444,443],[478,453,332,408,444,444,443,443],[926,454,404,407,887,444,443,443],[1330,464,430,396,1330,444,444,443]]};
ATLAS.robin={"width":1774,"height":887,"cols":4,"rows":2,"rects":[[61,10,259,422,0,0,444,444],[511,10,292,420,444,0,443,444],[962,10,295,420,887,0,443,444],[1340,24,422,406,1330,0,444,444],[63,451,267,423,0,444,444,443],[498,451,293,423,444,444,443,443],[948,450,382,424,887,444,443,443],[1330,465,432,405,1330,444,444,443]]};
ATLAS.wrathnar={"width":1774,"height":887,"cols":4,"rows":2,"rects":[[56,11,317,418,0,0,444,444],[494,11,323,418,444,0,443,444],[934,10,329,418,887,0,443,444],[1345,57,421,369,1330,0,444,444],[73,453,295,417,0,444,444,443],[519,454,287,419,444,444,443,443],[965,456,308,417,887,444,443,443],[1357,451,377,419,1330,444,444,443]]};
ATLAS.coach={"width":1774,"height":887,"cols":2,"rows":1,"rects":[[229,4,458,880,0,0,887,887],[1118,5,423,878,887,0,887,887]]};
ATLAS.carlia={"width":1774,"height":887,"cols":4,"rows":2,"rects":[[137,10,196,418,0,0,444,444],[552,11,223,417,444,0,443,444],[1002,11,216,418,887,0,443,444],[1431,9,273,419,1330,0,444,444],[128,449,183,423,0,444,444,443],[572,449,216,423,444,444,443,443],[1018,449,209,423,887,444,443,443],[1424,449,272,423,1330,444,444,443]]};
ATLAS.bruno={"width":1774,"height":887,"cols":4,"rows":2,"rects":[[77,11,253,418,0,0,444,444],[511,12,265,412,444,0,443,444],[953,13,268,414,887,0,443,444],[1340,36,413,392,1330,0,444,444],[95,454,273,421,0,444,444,443],[513,454,296,421,444,444,443,443],[960,454,298,421,887,444,443,443],[1339,483,424,390,1330,444,444,443]]};
ATLAS.fleurdelys={"width":1774,"height":887,"cols":4,"rows":2,"rects":[[74,5,265,420,0,0,444,444],[528,6,254,423,444,0,443,444],[964,5,272,424,887,0,443,444],[1346,18,395,426,1330,0,444,444],[61,451,321,402,0,444,444,443],[516,452,308,409,444,444,443,443],[966,451,302,414,887,444,443,443],[1355,444,408,414,1330,444,444,443]]};
ATLAS.cynthia={"width":1774,"height":887,"cols":4,"rows":2,"rects":[[95,33,249,383,0,0,444,444],[514,32,263,381,444,0,443,444],[960,30,244,384,887,0,443,444],[1350,48,342,366,1330,0,444,444],[135,474,236,381,0,444,444,443],[540,477,219,380,444,444,443,443],[971,477,270,380,887,444,443,443],[1359,485,381,367,1330,444,444,443]]};
ATLAS.anastasia={"width":1774,"height":887,"cols":4,"rows":2,"rects":[[91,6,233,428,0,0,444,444],[516,7,252,426,444,0,443,444],[968,7,252,425,887,0,443,444],[1386,7,302,426,1330,0,444,444],[91,450,225,425,0,444,444,443],[507,450,252,424,444,444,443,443],[955,450,262,424,887,444,443,443],[1380,450,326,425,1330,444,444,443]]};
ATLAS.mawles={"width":1254,"height":1254,"cols":4,"rows":5,"rects":[[7,5,264,240,0,0,282,250],[302,7,255,234,296,0,281,250],[586,9,281,232,579,0,303,250],[889,10,363,233,883,0,371,250],[3,260,279,224,0,251,282,240],[283,266,304,215,283,251,304,240],[587,267,307,214,587,251,307,240],[895,264,356,216,895,251,359,240],[7,496,249,257,0,490,256,263],[260,523,282,230,260,503,282,250],[543,520,307,233,543,503,307,250],[851,523,401,227,851,503,403,250]]};
ATLAS.elise={width:140,height:512,cols:1,rows:1,rects:[[0,0,140,512,0,0,140,512]]};
ATLAS.venom={"width":1536,"height":210,"cols":4,"rows":1,"rects":[[35,29,314,171,0,0,384,210],[413,84,326,116,384,0,384,210],[807,26,306,174,768,0,384,210],[1162,35,364,165,1152,0,384,210]]};
ATLAS.arachnids={"width":1024,"height":512,"cols":4,"rows":2,"rects":[[22,53,211,198,0,0,256,256],[278,54,212,197,256,0,256,256],[538,51,203,200,512,0,256,256],[787,51,217,200,768,0,256,256],[21,277,214,230,0,256,256,256],[274,274,219,233,256,256,256,256],[531,273,217,234,512,256,256,256],[779,281,234,226,768,256,256,256]]};
ATLAS.tomb={"width":1024,"height":512,"cols":4,"rows":2,"rects":[[42,28,171,222,0,0,256,256],[306,26,155,224,256,0,256,256],[563,26,153,224,512,0,256,256],[799,29,193,221,768,0,256,256],[27,262,202,244,0,256,256,256],[323,293,121,213,256,256,256,256],[578,270,124,236,512,256,256,256],[806,350,180,156,768,256,256,256]]};
ATLAS.beastvale={width:960,height:320,cols:3,rows:1,rects:[
 [4,66,312,224,0,0,320,320],[320,2,320,317,320,0,320,320],[648,2,311,305,640,0,320,320]
]};
// Frame atlases share the same texture cache, draw path and alpha picking as all actors.
for(const pack of root.RemnantForestMotion?.PACKS||[])for(const [type,sheet]of Object.entries(pack.SHEETS))ATLAS[pack.region+'-'+type]=sheet;
for(const [key,sheet]of Object.entries(root.RemnantClassMotion?.sheets()||{}))ATLAS[key]=sheet;
ATLAS.maren={width:144,height:192,cols:1,rows:1,rects:[[0,0,144,192,0,0,144,192]]};
const VALE_ART=['mutantCrab','stormRaptor','greatScorpion'];
ATLAS.envoy={width:289,height:360,cols:1,rows:1,rects:[[0,0,289,360,0,0,289,360]]};
const TOMB_ACTORS=['tombDigger','tombMage','tombBrawler','tombThief','tattankhamun','tombMummy','isaac','tombChest'];
const tombActorIndex=id=>TOMB_ACTORS.indexOf(id==='isaac-tomb'?'isaac':id);
const MAWLES_FOES=['flowerchomper','silverlion','monkey'];
const CAVE_PORTRAITS=['venomCobra','caveApe','venomSpider','venomScorpion'];
const REUSED_FOE_ART={caveApe:'monkey',caveBear:'bearCub',shadowLeopard:'leopard',blackWolf:'wolf',littleScorpion:'venomScorpion'};
const VALE_TINTS={shadowLeopard:'grayscale(.92) brightness(.72) contrast(1.12)',blackWolf:'grayscale(.9) brightness(.7) contrast(1.08)'};
const FLYING_FOES=['bat','racule','stormRaptor','ashVulture'];
const CAVE_APE_FILTER='grayscale(1) brightness(.76) contrast(1.14)';
// Portrait cells run left to right, with four portraits per row.
const FOE_PORTRAITS=[
 'wolf','bandit','archer','shaman',
 'alpha','bat','crocodile','lumberjack',
 'darktree','krokk','bird','poisonSoldier',
 'darkSorcerer','racule','frontierThief','frontierInfantry',
 'frontierArcher','leopard','bearCub','greatBear'
];
const NPC_PORTRAITS=[
 'cedric','anderson','harrington','arch','von','remy',
 'mickey','ulricht','coach-solgaard','ivan','coach-frontier','alaric',
 'elise','garrick','oren','lukas','simon'
];
ATLAS.arragona={width:1280,height:640,cols:4,rows:2,rects:[
 [100,0,150,319],[408,0,149,319],[734,0,139,319],[1052,0,129,320],
 [108,320,137,320],[416,345,124,295],[735,320,124,320]
].map(rect=>[...rect,...rect])};
const ARRAGONA_NPCS=['yonnes','mustafa','tommo','petersen','hannah','kit','regan'];
const CLASS_ROWS=['Fighter','Paladin','Rogue','Ranger','Warlock','Wizard'];
const NPC_INDEX={harrington:0,arch:1,'von-schwarzer':2,cedric:3,remy:4,mickey:5,ulricht:6,ivan:7};
const FOE_INDEX={wolf:0,alpha:1,crocodile:2,krokk:3,bat:4,racule:5,bird:6,darktree:7,guard:8,bandit:8,archer:9,mage:10,shaman:10,lumberjack:11,poisonSoldier:12,infected:12,darkSorcerer:13};
const clamp=n=>Math.max(0,Math.min(1,n)),TAU=Math.PI*2;
const motionPreference=root.matchMedia?.('(prefers-reduced-motion: reduce)');
const reduced=()=>!!motionPreference?.matches;
// A small shared rig per body type. Only a moving/casting creature needs a mesh;
// resting grounded creatures remain a single sprite draw, with no texture copies.
const MONSTER_RIGS={
 wolf:'runner',alpha:'runner',soulHound:'houndBrute',leopard:'runner',shadowLeopard:'runner',blackWolf:'runner',silverlion:'runner',
 crocodile:'crawler',krokk:'crawler',bat:'flyer',racule:'flyer',stormRaptor:'flyer',bird:'bird',
 greatBear:'heavy',bearCub:'heavy',caveBear:'heavy',monkey:'ape',caveApe:'ape',
 venomCobra:'serpent',venomSpider:'spider',venomScorpion:'scorpion',littleScorpion:'scorpion',greatScorpion:'scorpion',mutantCrab:'crab',
 darktree:'plant',flowerchomper:'plant',shaman:'caster',mage:'caster',darkSorcerer:'caster',tombMage:'caster',
 archer:'archer',frontierArcher:'archer',bandit:'fighter',guard:'fighter',lumberjack:'heavyFighter',
 poisonSoldier:'fighter',infected:'fighter',frontierInfantry:'heavyFighter',frontierThief:'duelist',tombThief:'duelist',
 tombDigger:'heavyFighter',tombBrawler:'brawler',tattankhamun:'mummyKing',tombMummy:'mummy'
};
Object.assign(MONSTER_RIGS,{mutantSpider:'spider',failedSubject:'brawler',bronzeAutomaton:'archer',transcendentMachine:'heavyFighter',mutantHound:'runner',primordialMachine:'caster',electricPython:'serpent',scrapMachine:'heavyFighter',hydraulicMachine:'archer',madMachine:'heavyFighter',arcaneMachine:'caster',ironBoar:'crawler',ashVulture:'flyer',lostSentinel:'heavyFighter',waterEffigy:'caster',vaulden:'heavyFighter'});
const RIG_PACE={runner:1.45,crawler:1.1,flyer:1.1,bird:1.65,heavy:.9,ape:1.25,serpent:.9,spider:1.5,scorpion:1.15,crab:1.35,plant:.7,caster:1,archer:1.1,fighter:1.1,heavyFighter:.95,duelist:1.35,brawler:1,mummyKing:.8,mummy:.7};
function monsterRig(unit={}){return unit.classId||unit.companionId||unit.kind==='npc'||unit.npc?null:MONSTER_RIGS[unit.foeType||unit.species||unit.archetype||unit.id]||null;}
function actionFor(unit,skill={},visual={}){
 const rig=monsterRig(unit);if(!rig)return null;
 if(skill.monsterAction)return skill.monsterAction;
 const id=skill.id||'',style=visual?.style||unit.fxCast?.style||'';
 if(rig==='houndBrute')return 'claw';
 if(/howl|roar|shriek|screech/.test(id))return 'roar';
 if(/tail|sweep/.test(id)&&rig==='crawler')return 'tail';
 const damage=!!root.RemnantRules.damageTypeOf(skill);
 if(!damage&&(skill.kind==='self'||skill.kind==='buff'||['armor','shield','precision','evade','warcry','heal'].includes(style)))return 'guard';
 if(skill.leap||/pounce|lunge/.test(id))return 'pounce';
 if(/charge/.test(id))return 'charge';
 if(style==='chain'||style==='web')return 'channel';
 if(rig==='archer'&&skill.range>2)return 'shoot';
 if(style==='stone'||style==='banana'||style==='piercing'&&rig==='ape')return 'throw';
 if(['serpent','spider'].includes(rig)&&skill.range>2&&damage)return 'spit';
 if(rig==='plant'&&damage&&skill.range<=2)return 'bite';
 if(rig==='brawler'&&damage)return skill.radius?'slam':'punch';
 if((unit.foeType||unit.species)==='tombDigger'&&(id==='attack'||/shovel/.test(id)))return 'dig';
 if(['firebolt','darkbolt','arcane','poison','curse','lightning','tempest','smoke'].includes(style)||['caster','plant'].includes(rig))return 'cast';
 if(/sting/.test(id))return 'sting';
 if(rig==='bird')return 'peck';
 if(['hammer','bash','quake'].includes(style))return 'slam';
 if(['runner','crawler','serpent','flyer'].includes(rig)||style==='fang')return 'bite';
 if(['spider','scorpion','crab','heavy','ape','bird'].includes(rig))return 'claw';
 return 'slash';
}
const smooth=value=>{const t=clamp(value);return t*t*(3-2*t);};
function creatureMotion(unit,now,m,castActive,elapsed){
 const rig=monsterRig(unit);if(!rig)return m;if(rig==='houndBrute')return {...m,rig,frame:0,gait:companionGait(unit,now)};if(m.still||['down','frozen'].includes(m.state))return {...m,rig,scaleX:1,scaleY:1};
 const moving=!!unit.walk&&!unit.fxForcedMove,pace=RIG_PACE[rig],phase=(unit.fxStride||unit.walk||0)*pace*TAU;
 const start=Number.isFinite(unit.fxMoveStart)?smooth((now-unit.fxMoveStart)/120):1;
 const fade=Number.isFinite(unit.fxMoveStop)?(unit.fxMoveStopGait??1)*(1-smooth((now-unit.fxMoveStop)/140)):0;
 const gait=moving?start:fade,breathe=Math.sin(now/850+(unit.x||0)*.7),step=Math.sin(phase);
 Object.assign(m,{rig,gait,phase,step,scaleX:1,scaleY:1,windup:0,strike:0,recover:0,action:unit.fxCast?.action||actionFor(unit,{},unit.fxCast)});
 // The rig supplies continuous in-between poses instead of snapping four atlas
 // frames. Authored attack poses remain available for the player and companions.
 m.frame=0;m.offset=0;m.lean=0;m.lift=-(unit.fxLeapHeight||0);
 const low=['crawler','serpent','spider','scorpion','crab'].includes(rig),weight=['heavy','heavyFighter','mummyKing'].includes(rig)?1.35:1;
 m.scaleY+=breathe*.004;m.scaleX-=breathe*.002;
 if(gait){m.lift-=Math.abs(step)*(low?.28:rig==='bird'?2.2:1.25)*gait;m.lean=step*(low?.008:.014)*gait;m.scaleY-=Math.abs(step)*.008*gait;}
 if(castActive){
  const cast=unit.fxCast,release=cast.release??cast.duration*.3,flight=cast.flight??cast.duration*.5;
  if(elapsed<release)m.windup=smooth(elapsed/Math.max(1,release));
  else if(elapsed<release+flight){const t=clamp((elapsed-release)/Math.max(1,flight));m.windup=1-smooth(t/.4);m.strike=smooth(t/.72);}
  else {m.recover=1-smooth((elapsed-release-flight)/Math.max(1,cast.duration-release-flight));m.strike=m.recover;}
  // Blend the tail of recovery into locomotion instead of sliding in the old attack pose.
  const locomotion=moving?1-start:1;m.windup*=locomotion;m.strike*=locomotion;
  const w=m.windup,s=m.strike,stationary=['cast','channel','shoot','guard','roar','throw','spit'].includes(m.action);
  m.offset=(-2.8*w+(stationary?1.5:9)*s)*weight;
  m.lean=(stationary?.018:-.035)*w+(m.action==='tail'?-.085:stationary?-.025:.055)*s;
  m.scaleY+=(m.action==='slam'?.035:.015)*w-(m.action==='slam'?.04:.012)*s;
  m.scaleX-=.018*w;m.scaleX+=.025*s;
  if(m.action==='pounce'){m.lift-=Math.sin(s*Math.PI)*3.5;m.lean-=.025*w;m.offset+=4*s;}
  if(m.action==='charge'){m.lean+=.025*s;m.scaleY-=.015*w;}
  if(m.action==='peck'){m.lean+=.045*s;m.lift+=1.5*s;}
  if(m.action==='spit'){m.offset-=1.5*s;m.scaleY+=.012*w;}
 }
 if(m.state==='hit'){const p=Math.sin(clamp((now-unit.hit)/240)*Math.PI);m.offset=-4*p;m.lean=-.07*p;m.scaleX-=.035*p;}
 if(m.state==='dodge'){const p=Math.sin(clamp((now-unit.fxDodge)/280)*Math.PI);m.offset=-8*p;m.lean=-.1*p;}
 if(unit.fxForcedMove&&unit.walk){m.gait=0;m.lean=-.04;}
 m.offset*=m.facing;
 return m;
}
// Share the same equipped pose across exploration, NPC stand-ins and the full-body UI.
function classBase(classId,unit={}){
 const model=root.RemnantClassMotion.forUnit({classId,gender:unit.gender,fxRear:unit.fxRear});
 const clip=model.model.views[model.view].clips.idle;
 return {sheet:clip.sheet,index:0,frames:clip.cols,classBase:true};
}
const companionsMotion=root.RemnantCompanionMotion;
Object.assign(ATLAS,companionsMotion.sheets);
function identity(unit={}){
 if(towerIndex(unit)!=null)return {sheet:"tower",index:towerIndex(unit),frames:1};
 const kind=unit.foeType||unit.species||unit.archetype||unit.id;
 if(kind==='stoneMother'||kind==='stoneChild')return {sheet:root.RemnantSouthFX.sheetFor(unit),index:0,frames:16};
 const south=southRows.indexOf(unit.foeType||unit.species||unit.archetype||unit.id);
 if(south>=0)return {sheet:'south',index:south*4,frames:4};
 const rig=companionsMotion.identity(unit);
 if(rig)return rig;
 if(unit.id==='justin'||unit.id==='justin-sewer')return {sheet:'npcs',index:6,frames:1,filter:'sepia(.42) saturate(1.4)'};if(unit.companionId==='anastasia'||unit.classId==='Anastasia')return {sheet:'anastasia',index:unit.fxRear?4:0,frames:4};if(unit.companionId==='cynthia'||unit.classId==='Cynthia')return {sheet:'cynthia',index:unit.fxRear?4:0,frames:4};if(unit.companionId==='fleurdelys'||unit.classId==='Fleurdelys')return {sheet:'fleurdelys',index:unit.fxRear?4:0,frames:4};if(unit.companionId==='bruno'||unit.classId==='Bruno')return {sheet:'bruno',index:unit.fxRear?4:0,frames:4};
 if(unit.companionId==='carlia'||unit.classId==='Carlia')return {sheet:'carlia',index:unit.fxRear?4:0,frames:4};
 if(unit.companionId==='wrathnar'||unit.classId==='Wrathnar')return {sheet:'wrathnar',index:unit.fxRear?4:0,frames:4};
 if(unit.companionId==='robin'||unit.classId==='Robin')return {sheet:'robin',index:unit.fxRear?4:0,frames:4};
 if(unit.companionId==='zagreus'||unit.classId==='Zagreus')return {sheet:'zagreus',index:unit.fxRear?4:0,frames:4};
 if(unit.companionId==='sativa'||unit.classId==='Sativa')return {sheet:'sativa',index:unit.fxRear?4:0,frames:4};
 if(unit.companionId==='samaira'||unit.classId==='Samaira')return {sheet:'samaira',index:unit.fxRear?4:0,frames:4};if(unit.species==='soulHound')return {sheet:'samaira',index:unit.fxRear?12:8,frames:4,baseline:unit.fxRear?274:258};
 if(CLASS_ROWS.includes(unit.classId))return classBase(unit.classId,unit);
 const id=unit.foeType||unit.species||unit.archetype||unit.id;
 const valeIndex=VALE_ART.indexOf(id);
 if(valeIndex>=0)return {sheet:'beastvale',index:valeIndex,frames:1};
 const tombIndex=tombActorIndex(id);
 if(tombIndex>=0)return {sheet:'tomb',index:tombIndex,frames:1};
 if(unit.id==='maren')return {sheet:'maren',index:0,frames:1};
 if(unit.kind==='npc'||unit.npc===true){
  if(unit.envoy||unit.arenaEnvoy)return {sheet:'envoy',index:0,frames:1,fixed:true};
  const arragonaIndex=ARRAGONA_NPCS.indexOf(unit.id);
  if(arragonaIndex>=0)return {sheet:'arragona',index:arragonaIndex,frames:1,fixed:true};
  if(unit.id==='orton')return {sheet:'npcs',index:4,frames:1};
  if(unit.id==='elise')return {sheet:'elise',index:0,frames:1};
  if(unit.actorClass&&CLASS_ROWS.includes(unit.actorClass))return classBase(unit.actorClass,unit);if(unit.id==='oren')return {sheet:'npcs',index:6,frames:1};if(unit.id==='coach-solgaard'||unit.id==='coach-frontier'||unit.id==='coach-arragona')return {sheet:'coach',index:unit.id==='coach-frontier'?1:0,frames:1};if(unit.id==='anderson')return {sheet:'foes',index:14,frames:1};if(unit.id==='ivan'&&!unit.wounded)return classBase('Paladin',unit);const key=unit.id==='von'?'von-schwarzer':unit.id;return {sheet:'npcs',index:NPC_INDEX[key]??2,frames:1};
 }
 if(id==='venomCobra')return {sheet:'venom',index:0,frames:4};
 if(id==='venomSpider'||id==='venomScorpion'||id==='littleScorpion')return {sheet:'arachnids',index:id==='venomSpider'?0:4,frames:4};
 const artId=REUSED_FOE_ART[id]||id,mawles=MAWLES_FOES.indexOf(artId);
 if(mawles>=0)return {sheet:'mawles',index:mawles*4,frames:4,...(id==='caveApe'?{filter:CAVE_APE_FILTER}:{})};
 const frontier=['frontierThief','frontierInfantry','frontierArcher','leopard','greatBear','bearCub'].indexOf(artId);if(frontier>=0)return {sheet:'frontier',index:frontier*4,frames:4,...(VALE_TINTS[id]?{filter:VALE_TINTS[id]}:{})};
 const human={bandit:0,guard:0,archer:1,shaman:2,mage:2,lumberjack:3,poisonSoldier:4,infected:4,darkSorcerer:5}[id];if(human!==undefined)return {sheet:'hostiles',index:human*4,frames:4};
 const animal=['wolf','crocodile','bat','bird'].indexOf(artId);
 if(animal>=0&&unit.rank!=='miniboss')return {sheet:'wildlife',index:animal*4,frames:4,...(VALE_TINTS[id]?{filter:VALE_TINTS[id]}:{})};
 return {sheet:'foes',index:FOE_INDEX[id]??(unit.archetype==='mage'?10:unit.archetype==='archer'?9:8),frames:1};
}
function heightFor(unit={}){if(['towerKeeper','goldHorn','silverHorn'].includes(unit.foeType||unit.species))return 1.22;if(unit.beacon)return root.RemnantOrven.lamp.height/80;if(unit.foeType==='orven'||unit.species==='orven')return 1.48;if(unit.magnetAnchor)return .6;const id=unit.foeType||unit.species||unit.archetype;if(id==='stoneMother')return 1.72;if(id==='stoneChild')return .84;if(id==='mutantSpider')return .85;if(id==='failedSubject')return 1.08;if(id==='bronzeAutomaton')return 1.12;if(id==='transcendentMachine')return 1.65;if(id==='mutantHound')return .8;if(id==='primordialMachine')return 1.13;if(id==='electricPython')return .92;if(id==='scrapMachine')return 1.3;if(id==='hydraulicMachine')return 1.1;if(id==='madMachine')return 1.3;if(id==='arcaneMachine')return 1.12;if(id==='ironBoar')return .75;if(id==='ashVulture')return 1.1;if(id==='vaulden')return 1.18;if(id==='waterEffigy')return 1.15;if(id==='soulHound')return 1.4;if(unit.classId||unit.kind==='npc')return unit.id==='ivan'&&unit.wounded?.68:({kit:.71,regan:.78,mustafa:1.11,edrik:.76})[unit.id]||1;return ({shadowLeopard:.7,blackWolf:.69,mutantCrab:.96,stormRaptor:1.14,greatScorpion:1.57,littleScorpion:.77,tattankhamun:1.31,tombMummy:.85,tombBrawler:1.05,flowerchomper:1.03,silverlion:.85,monkey:.94,caveApe:.96,caveBear:.9,venomCobra:.92,venomSpider:.9,venomScorpion:1.09,leopard:.68,greatBear:1.55,bearCub:.6,wolf:.65,alpha:1.04,crocodile:.59,krokk:1.05,bat:.75,racule:1.18,bird:.67,darktree:1.22})[id]||1;}
// Pure presentation state: combat values and RNG are never changed by the renderer.
function companionGait(unit,now){
 if(unit.fxForcedMove)return 0;
 if(unit.walk)return Number.isFinite(unit.fxMoveStart)?smooth((now-unit.fxMoveStart)/110):1;
 return Number.isFinite(unit.fxMoveStop)?(unit.fxMoveStopGait??1)*(1-smooth((now-unit.fxMoveStop)/165)):0;
}
// Idle NPCs share a planted pivot. One affine transform replaces the old
// strip-by-strip sway, including the station sprites and seated patients.
function breathe(g,now,x,y){
 const phase=x*1.73+y*.83,t=now/(535+65*Math.sin(phase))+phase;
 const inhale=Math.sin(t);
 g.transform(1+.006*inhale,0,.009*Math.sin(t-.62),1+.018*inhale,0,0);
}
function motion(unit={},now=0){
 const still=reduced(),cast=unit.fxCast,elapsed=cast?now-cast.start:-1,castActive=!!cast&&elapsed>=0&&elapsed<cast.duration,hit=Number.isFinite(unit.hit)?now-unit.hit:Infinity,dodge=Number.isFinite(unit.fxDodge)?now-unit.fxDodge:Infinity;
 const frozen=!!(unit.statuses?.freeze||unit.statuses?.stun),walking=!!unit.walk&&!frozen&&!still,phase=still?0:(unit.fxStride||unit.walk||0),step=walking?Math.sin(phase*TAU):0;
 let frame=walking?[0,1,0,2][Math.floor(((phase%1+1)%1)*4)]:0,lean=0,offset=0,lift=0,state=walking?'walk':'idle';
 if(castActive&&!frozen){const release=cast.release??cast.duration*.3,flight=cast.flight??cast.duration*.5;state=elapsed<release?'windup':elapsed<release+flight?'attack':'recover';frame=state==='windup'?0:3;if(!still){const p=state==='windup'?elapsed/Math.max(1,release):state==='attack'?clamp((elapsed-release)/Math.max(1,flight)):1-clamp((elapsed-release-flight)/Math.max(1,cast.duration-release-flight));lean=state==='windup'?-.035*Math.sin(p*Math.PI/2):.055*Math.sin(p*Math.PI);offset=state==='windup'?-2*p:4*Math.sin(p*Math.PI);}}
 if(hit>=0&&hit<240&&!castActive){state='hit';if(!still){lean=-.07*Math.sin(hit/240*Math.PI);offset=-3*Math.sin(hit/240*Math.PI);}}
 if(dodge>=0&&dodge<280){state='dodge';if(!still){lean=-.1*Math.sin(dodge/280*Math.PI);offset=-8*Math.sin(dodge/280*Math.PI);}}
 if(unit.hp<=0){state='down';frame=0;lean=still?-.9:-1.1*clamp(hit/380);offset=0;}
 if(frozen&&unit.hp>0){frame=0;lean=0;offset=0;state='frozen';}
 if(!still&&state==='idle'&&unit.kind!=='npc'&&!unit.npc)lift=Math.sin(now/650+(unit.x||0))*.35;
 lift-=unit.fxLeapHeight||0;const gait=(unit.companionId==='wrathnar'||unit.companionId==='sativa'||companionsMotion.packs.has(unit.companionId)||companionStyles[unit.companionId])?companionGait(unit,now):undefined;return creatureMotion(unit,now,{gait,state,frame,lean,offset,lift,step,facing:Number.isFinite(unit.fxFacing)?(unit.fxFacing<0?-1:1):unit.team==='enemy'?-1:1,still,flash:hit>=0&&hit<100},castActive,elapsed);
}
const bronzeTextures=new WeakMap();
function texture(sheet){
 const im=globalThis.RemnantTextures.get('actor-texture-'+sheet);
 if(!im?.complete||!im.naturalWidth)return null;
 if(sheet.startsWith('fighter-female-front-'))return root.RemnantFighterFemaleMotion.withGreaves(im,sheet.slice(21));
 if(sheet!=='factory-control-bronzeAutomaton')return im;
 if(bronzeTextures.has(im))return bronzeTextures.get(im);
 // Suppress the faint rectangular matte without reading pixels on file://.
 // Square alpha twice, then restore the solid metal and muzzle highlights.
 const canvas=root.document.createElement('canvas');
 canvas.width=im.naturalWidth;canvas.height=im.naturalHeight;
 const g=canvas.getContext('2d');
 if(!g)return im;
 g.drawImage(im,0,0);
 g.globalCompositeOperation='destination-in';
 g.drawImage(canvas,0,0);g.drawImage(canvas,0,0);
 g.globalCompositeOperation='source-over';
 g.drawImage(canvas,0,0);g.drawImage(canvas,0,0);
 bronzeTextures.set(im,canvas);
 return canvas;
}
function crop(def,frame=0){const sheet=ATLAS[def.sheet],index=def.index+(def.frames>1?Math.max(0,Math.min(def.frames-1,Math.floor(frame))):0),r=sheet.rects[index];return {sheet,r,index};}
function shadow(g,x,y,width,height,alpha=.55){g.save();g.globalAlpha*=alpha;g.fillStyle='#071211';g.beginPath();g.ellipse(x,y,width,height,0,0,TAU);g.fill();g.restore();}
function groundMetrics(unit={},height=80){const id=unit.foeType||unit.species,wide=['wolf','alpha','crocodile','krokk','leopard','greatBear','bearCub','caveBear','venomCobra','venomSpider','venomScorpion','silverlion','mutantCrab','greatScorpion','littleScorpion','shadowLeopard','blackWolf','ironBoar','stormWolf','emberBoar'].includes(id),flying=id==='riftEye'||FLYING_FOES.includes(id);return {rx:height*(id==='soulHound'?.34:wide?.48:flying?.38:.27),ry:height*(id==='soulHound'?.14:wide?.17:.13),contact:height*(id==='soulHound'?.2:wide?.32:.16),opacity:flying?.18:unit.hp<=0?.18:.4,cast:height*(flying?.2:.42),flying};}
function softOval(g,x,y,rx,ry,alpha){g.save();g.translate(x,y);g.scale(1,ry/rx);const grad=g.createRadialGradient(0,0,0,0,0,rx);if(grad?.addColorStop){grad.addColorStop(0,`rgba(3,10,10,${alpha})`);grad.addColorStop(.5,`rgba(3,10,10,${alpha*.7})`);grad.addColorStop(1,'rgba(3,10,10,0)');g.fillStyle=grad;}else g.fillStyle='#07121144';g.beginPath();g.arc(0,0,rx,0,TAU);g.fill();g.restore();}
function actorShadow(g,unit,x,y,height){const m=groundMetrics(unit,height);softOval(g,x+m.cast*.42,y+m.cast*.2,m.rx+m.cast*.25,m.ry+m.cast*.18,m.opacity*.58);softOval(g,x,y+height*.025,m.contact,m.contact*.35,m.opacity);}
function indicator(g,unit,x,y,height,now=0,{selected=true,preview=false}={}){const m=groundMetrics(unit,height),rx=m.rx+height*.04,ry=m.ry+height*.025,color=preview?'#ffb382':'#f6d581',t=reduced()?0:now/2200;g.save();g.lineWidth=height*.022;g.strokeStyle=color;g.shadowColor=color;g.shadowBlur=height*.08;g.globalAlpha=.85;g.beginPath();g.ellipse(x,y+height*.035,rx,ry,0,0,TAU);g.stroke();g.shadowBlur=0;g.globalAlpha=.28;g.lineWidth=height*.045;g.beginPath();g.ellipse(x,y+height*.035,rx+height*.025,ry+height*.013,0,0,TAU);g.stroke();if(selected){g.globalAlpha=.92;g.lineWidth=height*.026;for(let i=0;i<4;i++){const a=i*TAU/4+t*.18;g.beginPath();g.ellipse(x,y+height*.035,rx+height*.055,ry+height*.035,0,a,a+.2);g.stroke();}}g.restore();}

const layoutMetrics=new Map();
function metrics(def){
 const key=def.sheet+':'+def.index+':'+def.frames+':'+(def.baseline??'');
 let data=layoutMetrics.get(key);
 if(!data){const base=ATLAS[def.sheet].rects.slice(def.index,def.index+def.frames);data={baseline:def.baseline??ATLAS[def.sheet].baseline??Math.max(...base.map(v=>v[1]-v[5]+v[3])),bodyHeight:ATLAS[def.sheet].bodyHeight??Math.max(...base.map(v=>v[3]))};layoutMetrics.set(key,data);}
 return data;
}
const MESH_COLS=4,MESH_ROWS=4;
function meshGeometry(f,height,now){
 const {m,dx,dy,dw,dh}=f,rig=m.rig;
 if(m.authored||!rig||m.still||['down','frozen'].includes(m.state)||!(m.gait>0||m.windup>0||m.strike>0||rig==='flyer'))return null;
 const vertices=new Float64Array((MESH_COLS+1)*(MESH_ROWS+1)*2),phase=m.phase||0,gait=m.gait||0,w=m.windup||0,s=m.strike||0;
 const flap=Math.sin(now/125),humanoid=['fighter','heavyFighter','duelist','brawler','caster','archer','mummy','mummyKing'].includes(rig);
 for(let row=0;row<=MESH_ROWS;row++)for(let col=0;col<=MESH_COLS;col++){
  const u=col/MESH_COLS,v=row/MESH_ROWS,upper=(1-v)*(1-v),leg=Math.max(0,(v-.5)*2),side=(u-.5)*2,edge=side*side;
  let ox=0,oy=0;
  if(humanoid){
   const stride=Math.sin(phase+(u<.5?0:Math.PI));
   ox+=stride*leg*leg*.05*gait;oy-=Math.max(0,stride)*leg*leg*.035*gait;
   ox+=upper*(-.035*w+.07*s)*Math.max(.15,u);oy+=upper*(m.action==='shoot'?.008:-.025)*(w+s)*u;
   if(m.action==='slam'){oy+=upper*(-.065*w+.08*s);ox+=upper*.035*s;}
   if(m.action==='cast'||m.action==='channel'||m.action==='guard'){oy-=upper*.035*Math.sin((w+s)*Math.PI/2);ox+=side*upper*.025*(w+s);}
   const arm=Math.sin(Math.PI*v)*Math.max(0,1-leg)*edge;
   if(m.action==='shoot'){ox+=arm*(side<0?-.025*w:.055*s);oy-=arm*.02*w;}
   if(m.action==='throw'){ox+=arm*(-.06*w+.09*s);oy+=arm*(-.045*w+.025*s);}
   if(m.action==='punch'){ox+=arm*(side>0?-.045*w+.1*s:.025*w-.02*s);oy-=arm*.018*s;}
   if(m.action==='dig'){oy+=upper*(-.045*w+.06*s);ox+=arm*(-.025*w+.05*s);}
   if(m.action==='slash'){ox+=side*arm*(-.025*w+.04*s);oy-=arm*.025*Math.sin(s*Math.PI);}
   if(rig==='mummy'||rig==='mummyKing')ox+=Math.sin(phase)*leg*.012*gait;
  }else if(rig==='flyer'){
   oy+=flap*edge*.12*(.7+.3*(1-v));ox+=side*flap*.025;
   oy+=upper*(.045*w-.04*s);ox+=upper*u*.05*s;
  }else if(rig==='serpent'){
   ox+=Math.sin(phase+v*5)*Math.sin(v*Math.PI)*.045*gait;
   oy+=Math.sin(phase+u*5)*leg*.012*gait;
   ox+=upper*(-.06*w+.11*s);oy+=upper*(-.025*w+.035*s);
   if(m.action==='spit'){ox-=upper*.065*s;oy-=upper*.04*w;}
  }else if(['spider','scorpion','crab'].includes(rig)){
   const step=Math.sin(phase+col*Math.PI/2+row*.8);
   ox+=side*leg*step*.045*gait;oy-=Math.max(0,step)*edge*leg*.045*gait;
   ox+=side*upper*(.02*w-.04*s);oy-=upper*.025*w;
   if(m.action==='sting'){ox+=upper*(-.07*w+.11*s);oy+=upper*(-.08*w+.075*s);}
   else if(m.action==='claw'){ox+=side*upper*(-.03*w+.05*s);oy+=upper*edge*.03*s;}
   else ox+=side*(1-edge)*.045*s;
   if(m.action==='channel'||m.action==='spit'){oy-=upper*.035*w;ox+=side*upper*.025*(w-s);}
   if(m.action==='guard'){ox-=side*upper*.035*(w+s);oy+=upper*.025*(w+s);}
  }else if(rig==='plant'){
   ox+=Math.sin(phase+v*2)*upper*.025*gait;
   oy-=leg*Math.max(0,Math.sin(phase+u*Math.PI))*.015*gait;
   ox+=upper*(-.055*w+.085*s);oy+=upper*(.025*w-.035*s);
  }else{
   const stride=Math.sin(phase+(u<.5?Math.PI:0));
   ox+=stride*leg*leg*(rig==='heavy'?.035:.055)*gait;
   oy-=Math.max(0,stride)*leg*leg*(rig==='bird'?.045:.028)*gait;
   if(rig==='crawler')oy+=Math.sin(phase+u*5)*(1-u)*.012*gait;
   ox+=u*upper*(-.025*w+.065*s);oy+=upper*(m.action==='roar'?-.065*(w+s):.02*w-.025*s);
   if(m.action==='tail'){oy+=Math.sin(u*Math.PI*2)*(1-u)*.075*s;ox-=(1-u)*.045*s;}
   if(m.action==='slam'){oy+=upper*(-.045*w+.065*s);}
   if(m.action==='bite'){const jaw=Math.max(0,(u-.45)*1.8)*Math.sin(v*Math.PI);ox+=jaw*.04*s;oy+=jaw*.025*Math.sin(s*Math.PI);}
   if(m.action==='claw'){const paw=leg*Math.max(0,(u-.35)*1.5);ox+=paw*(-.035*w+.065*s);oy-=paw*.045*Math.sin(s*Math.PI);}
   if(m.action==='peck'){ox+=u*upper*.035*s;oy+=u*upper*.055*s;}
  }
  const index=(row*(MESH_COLS+1)+col)*2;
  vertices[index]=dx+u*dw+ox*height;vertices[index+1]=dy+v*dh+oy*height;
 }
 return vertices;
}
// Robin's front and rear art use different silhouettes. Coordinates are in
// the first cell of each atlas row. Joint overlaps keep the elbows and knees closed.
const robinFront={
 cloak:[167,112,198,127,259,185,284,252,285,348,260,385,220,350,155,374,112,418,56,414,57,294,74,218],
 body:[149,103,180,64,238,62,254,83,258,125,249,146,264,181,236,191,172,207,195,127],
 head:[150,76,161,3,252,2,266,81,234,75,209,91,185,78],
 nearArm:[163,106,193,90,181,154,170,168,150,165],
 nearHand:[156,150,178,151,163,209,149,226,128,266,101,290,108,272,132,230,140,206],
 farArm:[242,99,257,102,272,162,257,166,244,140],
 farHand:[254,151,268,149,300,216,328,286,307,300,282,236,265,190],
 nearThigh:[189,177,237,168,211,259,170,271,176,219],
 nearBoot:[176,246,210,244,187,320,176,386,187,436,153,436,157,348],
 farThigh:[222,173,253,182,258,272,225,279,212,226],
 farBoot:[225,253,253,254,255,337,259,397,295,428,230,431,231,358],
 sash:[235,159,260,162,278,229,297,338,263,370,254,254,236,241]
};
const robinRear={
 cloak:[192,94,242,89,251,140,239,172,216,260,213,345,181,357,160,369,135,417,52,416,51,333,102,296,130,239,156,183],
 body:[155,104,187,58,236,55,273,99,251,137,266,190,236,215,185,185,181,133],
 head:[167,67,174,3,251,0,266,65,218,84,180,70],
 nearArm:[233,111,254,99,277,156,257,169],
 nearHand:[255,151,271,148,303,215,332,278,314,303,288,234,268,201],
 farArm:[164,108,186,103,161,163,138,165],
 farHand:[142,146,164,154,136,222,98,291,85,286,109,231],
 nearThigh:[211,174,259,173,261,262,228,275],
 nearBoot:[226,248,262,241,253,345,247,389,288,431,229,432,226,357],
 farThigh:robinFront.nearThigh,farBoot:robinFront.nearBoot,
 sash:[184,119,251,97,223,223,194,326,157,375,135,412,63,392,119,317,154,205]
};
// Rigid joint transforms are also inverted by the pointer test.
function robinParts(unit,m,now,rear){
 const shapes=rear?robinRear:robinFront,parts=[];
 const joint=([c,s,x,y],u,v,angle)=>{
  const C=Math.cos(angle),S=Math.sin(angle),a=c*C-s*S,b=s*C+c*S;
  return [a,b,x+u*(c-a)-v*(s-b),y+u*(s-b)+v*(c-a)];
 };
 const add=(name,pose)=>parts.push({name,pose,poly:shapes[name],row:rear&&!name.startsWith('farT')&&name!=='farBoot'?444:0});
 const cast=unit.fxCast||{},id=cast.skillId,age=now-cast.start;
 const active=age>=0&&age<cast.duration&&!['frozen','down'].includes(m.state);
 const release=cast.release||1,flight=cast.flight||1;
 const ramp=(a,b)=>smooth((age-a)/Math.max(1,b-a));
 const swing=(delay=0)=>active?ramp(release*.65+delay,release+.27*flight+delay)*(1-ramp(release+.48*flight+delay,cast.duration)):0;
 const load=active?ramp(0,release*.76)*(1-ramp(release*.76,release+.15*flight)):0;
 const twin=['attack','robin-twin','robin-bloodseal'].includes(id);
 const stealth=id==='robin-hide'||id==='robin-step',throwing=id==='robin-twin'||id==='robin-dart';
 const spin=id==='robin-dance',summon=id==='robin-shadow',finisher=id==='robin-final';
 const strike=swing(),follow=twin?swing(Math.min(90,flight*.48)):strike;
 const hurt=m.state==='hit'?Math.sin(Math.PI*(now-unit.hit)/240):0;
 const dodge=m.state==='dodge'?Math.sin(Math.PI*(now-unit.fxDodge)/280):0;
 const stunned=m.state==='frozen'&&unit.statuses?.stun?1:0;
 const breath=Math.sin(now/520),sway=Math.sin(now/610+.6);
 const phase=(unit.fxStride||unit.walk||0)*TAU*1.4;
 const gait=m.state==='walk'&&!unit.fxForcedMove?(Number.isFinite(unit.fxMoveStart)?smooth((now-unit.fxMoveStart)/105):1):
  Number.isFinite(unit.fxMoveStop)?(unit.fxMoveStopGait??1)*(1-smooth((now-unit.fxMoveStop)/165)):0;
 const stride=Math.sin(phase)*gait;
 const rush=unit.fxRobinRush,progress=rush?(now-rush.start)/rush.duration:-1;
 const dash=progress>=0&&progress<=1?Math.sin(progress*Math.PI):0;
 const reach=stealth?0:summon?.22:throwing?.64:finisher?1.25:1;
 const drive=(strike*.64+follow*.36)*reach;
 const crouch=(stealth?24:6)*strike+9*load+8*dash+11*stunned+7*dodge;
 const dx=drive*24-load*10-dodge*26-hurt*10+stride*3;
 const dy=crouch+(Math.cos(phase*2)*4-4)*gait;
 const hip=[1,0,dx,dy],turn=.012*sway+.115*gait+.24*dash+.15*drive-.09*load-.14*hurt-.16*dodge+stunned*(.13+.03*Math.sin(now/95));
 const torso=joint([1,0,dx,dy+2*breath],218,173,turn);
 const hood=joint(torso,215,75,-turn*.52+.016*breath+.16*stunned+.08*hurt);
 const cape=joint(hip,210,160,.027*sway+.16*gait+.21*dash+.10*drive+.036*Math.sin(phase-.8)*gait);
 const leg=(near)=>{
  const left=near!==rear,sign=left?1:-1;
  const x=left?205:237,y=177,kx=left?193:241,ky=254;
  const lift=Math.max(0,sign*Math.cos(phase))*gait;
  const foot=sign*(stride*68+gait*34);
  // Resolve the knee forward; the supporting boot remains on the baseline.
  const thigh=joint(hip,x,y,-.65*lift-.004*foot-.006*crouch);
  const [a,b,tx,ty]=thigh;
  const kneeX=a*kx-b*ky+tx,kneeY=b*kx+a*ky+ty;
  const ankleX=(left?167:244)+foot+(left?-1:1)*drive*12;
  const ankleY=394-42*lift;
  const angle=Math.atan2(kneeX-ankleX,ankleY-kneeY)-Math.atan2(kx-(left?167:244),140);
  const boot=joint([1,0,kneeX-kx,kneeY-ky],kx,ky,angle);
  // Keep the shin attached at the knee through compression and toe-off.
  const stretch=Math.hypot(kneeX-ankleX,ankleY-kneeY)/Math.hypot(kx-(left?167:244),140);
  boot[2]+=boot[1]*(stretch-1)*ky;boot[3]-=boot[0]*(stretch-1)*ky;
  boot.push(stretch);
  add(near?'nearBoot':'farBoot',boot);add(near?'nearThigh':'farThigh',thigh);
 };
 const arm=near=>{
  const left=near!==rear,sign=left?1:-1,beat=near?follow:strike;
  const attack=stealth?sign*.46:summon?(near?.18:-.92):spin?sign*1.05:throwing?(near&&id==='robin-dart'?.48:-.95):near?-1.18:-.75;
  const cut=active&&!stealth&&!throwing&&!spin&&!summon?
   (ramp(release*.62,release+flight*.21)-ramp(release+flight*.21,release+flight*.85))*(near?-.38:.36):0;
  const sweep=attack*beat+cut+sign*(.28*stride+.045*breath)+load*(near?.42:-.43)+.36*dash+.18*hurt;
  const upper=joint(torso,left?178:247,108,sweep);
  const elbow=joint(upper,left?163:264,155,-.36*load-.14*sign*stride+beat*(stealth?-.3:spin?-.43:near?-.97:-.6)-.03*sway);
  add(near?'nearArm':'farArm',upper);add(near?'nearHand':'farHand',elbow);
 };
 arm(false);
 if(!rear)add('cloak',cape);
 leg(false);leg(true);
 if(!rear)add('sash',joint(hip,249,175,.08*stride+.04*breath+.15*dash));
 add('body',torso);
 if(rear){add('cloak',cape);add('sash',joint(hip,221,128,turn*.42));}
 arm(true);add('head',hood);
 return parts;
}
// Original portrait cells both face left. Work in atlas coordinates and
// mirror the whole skeleton once, including the inverse picking transform.
const apothecaryFront={
 lining:[142,213,244,213,268,369,229,411,143,419,119,391],
 head:[166,0,239,0,244,59,213,83,195,101,176,67],
 body:[150,105,179,68,226,58,259,84,291,143,285,236,244,252,179,228,146,233,155,156],
 sleeve:[151,104,173,118,152,202,117,199,122,158],
 hand:[129,178,153,179,148,235,140,271,112,260,111,210],
 left:[159,193,187,213,164,336,160,426,76,451,76,332,130,268],
 right:[220,190,274,203,340,376,298,456,252,453,233,317],
 thigh:[161,211,195,207,200,346,164,351],
 shin:[164,311,195,313,198,453,169,453],
 boot:[170,430,197,430,198,476,139,476,140,458,167,448],
 thigh2:[188,208,223,214,237,341,204,343],
 shin2:[204,315,238,314,247,452,219,452],
 flask:[245,133,265,86,289,91,292,174,267,196,246,181]
};
const apothecaryRear={
 head:[158,0,238,0,232,69,196,90,153,66],
 body:[148,95,193,62,226,63,250,94,279,175,276,268,126,278,128,190],
 sleeve:[151,101,183,109,171,186,127,194,120,141],
 hand:[107,75,143,89,148,141,177,163,157,190,121,179],
 left:[145,184,209,178,198,428,124,447,55,402,87,329],
 right:[194,179,253,177,324,369,288,446,220,426],
 cuff:[234,171,276,148,286,250,253,271]
};
function apothecaryPose(unit,m,now,rear){
 const art=rear?apothecaryRear:apothecaryFront,parts=[];
 const add=(name,pose,poly=art[name],row=rear?512:0)=>parts.push({name,poly,pose,row});
 const rotate=([a,b,x,y],u,v,angle)=>{
  const c=Math.cos(angle),s=Math.sin(angle),A=a*c-b*s,B=b*c+a*s;
  return [A,B,x+u*(a-A)-v*(b-B),y+u*(b-B)+v*(a-A)];
 };
 const gait=['walk','idle'].includes(m.state)?m.gait??0:0;
 const cycle=1.52,stance=.39,halfStep=cycle*stance*60*478/160;
 const phase=(unit.fxStride??unit.walk??0)*2.2/cycle;
 const wave=Math.cos(TAU*phase),breath=Math.sin(now/555),bob=Math.cos(2*TAU*phase);
 let lean=-.085*gait+.009*breath,drop=(5+5*bob)*gait-2*breath,head=.02*breath;
 let sleeve=-.3*gait*wave+.022*Math.sin(now/430),hand=.09*gait*wave,wind=.21*gait;
 const c=unit.fxCast;
 if(m.state==='frozen'){
  lean=-.13+.036*Math.sin(now/235);head=-.22+.045*Math.sin(now/152);drop=12+3*Math.sin(now/201);
  sleeve=-.11;hand=-.05;
 }else if(m.state==='hit'||m.state==='dodge'){
  const dodge=m.state==='dodge',q=dodge?(now-unit.fxDodge)/280:(now-unit.hit)/240;
  const recoil=smooth(q/.22)*(1-smooth((q-.22)/.78));
  lean+=(dodge?.32:.19)*recoil;head+=.16*recoil;drop+=recoil*(dodge?29:11);
  sleeve+=.44*recoil;wind-=.12*recoil;
 }else if(c&&['windup','attack','recover'].includes(m.state)){
  const t=now-c.start,r=c.release??c.duration*.3,fly=c.flight??c.duration*.5;
  const ramp=(a,b)=>smooth((t-a)/Math.max(1,b-a));
  const gather=ramp(0,.62*r)*(1-ramp(.62*r,r+.08*fly));
  const thrust=ramp(.46*r,r+.1*fly)*(1-ramp(r+.52*fly,c.duration));
  const sweep=Math.sin(Math.PI*ramp(r,r+fly));
  const key=c.skillId?.slice(7);
  const [angle,drive,arc]=({
   poison:[1.36,.15,.18],curse:[1.78,-.035,-.26],vines:[1.95,-.08,.42],
   bind:[1.28,.13,-.63],parasite:[1.52,.01,.35],'spore-transfer':[1.09,.08,.77],
   needle:[1.17,.23,.08],seal:[1.67,-.04,.28],raise:[1.98,-.12,.52],
   renew:[1.84,.03,-.55],final:[1.9,.24,-.82]
  })[key]||[1.22,.1,.1];
  lean+=.12*gather-drive*thrust;drop+=10*gather-6*sweep;wind+=.2*thrust;
  sleeve+=angle*thrust-.23*gather+arc*sweep;
  hand+=.56*gather+.23*thrust+.22*sweep;head+=.09*gather+.035*thrust;
  if(rear){sleeve*=.58;hand=-1.05*thrust-.45*gather;}
 }
 const trunk=rotate([1,0,0,drop],193,215,lean);
 const lower=rotate([1,0,0,drop],194,207,lean*.28);
 const swing=wind+.026*Math.sin(now/380)+.053*gait*Math.sin(TAU*phase-.6);
 const coat=()=>{add('left',rotate(lower,172,212,swing*.6));add('right',rotate(lower,224,212,swing));};
 if(!rear){
  add('lining',lower);
  coat();
 }
 // Map the thigh and shin independently between hip, knee and ankle.
 // Support travels backwards at ground speed. Swing eases through toe-off.
 function leg(i){
  const t=(phase+i*.5)%1,q=clamp((t-stance)/(1-stance)),lift=Math.sin(q*Math.PI)**2*gait;
  const travel=(t<stance?2*t/stance-1:1-2*smooth(q))*gait;
  const hip=i?207:178,knee=i?219:179,ankle=i?236:183;
  const footX=ankle+travel*halfStep+(193-ankle)*.67*gait+lift*22;
  const footY=451-lift*52;
  const kneeX=knee+(footX-ankle)*.49-48*lift;
  const kneeY=(footY+drop+208)/2-9*lift;
  const bone=(x,y,u,v,X,Y,U,V)=>{
   const a=Math.atan2(V-Y,U-X)-Math.atan2(v-y,u-x),c=Math.cos(a),s=Math.sin(a);
   const k=Math.hypot(U-X,V-Y)/Math.hypot(u-x,v-y);
   return [c,s,X-c*x+s*y*k,Y-s*x-c*y*k,k];
  };
  add('thigh'+i,bone(hip,215,knee,330,hip,215+drop,kneeX,kneeY),i?apothecaryFront.thigh2:apothecaryFront.thigh,0);
  add('shin'+i,bone(knee,330,ankle,451,kneeX,kneeY,footX,footY),i?apothecaryFront.shin2:apothecaryFront.shin,0);
  const angle=-.68*lift*(1-q);
  add('boot'+i,rotate([1,0,footX-183,footY-447],183,447,angle),apothecaryFront.boot,0);
 }
 leg(0);leg(1);
 if(rear)coat();
 add('body',trunk);add('head',rotate(trunk,204,65,head));
 const arm=rotate(trunk,159,118,sleeve);
 add('sleeve',arm);
 add('hand',rotate(arm,138,rear?168:189,hand));
 if(rear)add('cuff',rotate(trunk,249,161,-.43*gait*wave));
 else add('flask',rotate(trunk,264,166,-.12*gait*wave-.04*breath));
 return parts;
}
// Wrathnar's resting views face opposite directions. Use local atlas joints,
// sharing the same double axe between views, with a rigid grip at (132,115).
const ironFront={
 cape:[180,116,209,126,228,326,101,393,42,369,70,243],
 torso:[130,137,184,100,211,100,273,104,303,144,273,212,291,252,232,278,174,253,154,211],
 head:[195,77,196,60,226,34,256,68,252,115,207,109],
 arm:[263,113,307,144,321,195,354,271,314,302,275,215],
 cloth:[226,222,267,225,274,384,215,409],
 thigh:[172,215,231,230,185,348,131,342],
 shin:[132,331,181,326,175,400,124,406],
 boot:[126,393,178,386,177,432,119,432],
 backThigh:[250,212,285,227,312,335,268,350],
 backShin:[275,326,307,325,316,401,255,408],
 backBoot:[260,390,297,382,350,408,341,428,254,426],
 shoulder:[139,131,187,114,195,150,161,203,123,202,104,178],
 elbow:[102,161,115,122,144,120,156,188,120,207,100,188]
};
const ironRear={
 cape:[171,125,246,124,276,204,387,367,299,393,199,341,180,268],
 torso:[146,146,164,101,204,82,278,99,304,135,249,218,182,226],
 head:[191,62,219,31,255,43,271,87,220,98],
 arm:[177,114,193,166,145,277,107,268,117,199],
 cloth:[193,235,231,228,278,369,211,393],
 thigh:[253,224,296,257,311,337,261,343],
 shin:[263,321,305,318,307,411,266,414],
 boot:[266,390,311,384,325,426,266,429],
 backThigh:[184,192,229,225,191,351,135,338],
 backShin:[146,319,195,322,184,411,137,404],
 backBoot:[141,386,183,393,185,429,103,429,103,404],
 shoulder:[232,122,281,104,325,166,308,201,243,164],
 elbow:[289,144,301,114,331,118,329,190,292,196]
};
const ironAxe=[69,122,209,79,260,74,286,65,241,51,246,20,318,0,346,46,380,51,376,78,353,90,372,104,322,163,302,139,305,91,163,123,144,137,72,149];
function ironPose(unit,m,now,rear){
 const parts=[],art=rear?ironRear:ironFront,d=rear?-1:1;
 const add=(name,pose)=>parts.push({name,pose,poly:art[name],row:rear?444:0});
 const pivot=(x,y,u,v,a=0)=>{
  const c=Math.cos(a),s=Math.sin(a);
  return [c,s,u-c*x+s*y,v-s*x-c*y];
 };
 // Map a painted bone to moving joint endpoints without widening the armour.
 function bone(name,x,y,x2,y2,u,v,U,V){
  const angle=Math.atan2(V-v,U-u)-Math.atan2(y2-y,x2-x);
  const k=Math.hypot(U-u,V-v)/Math.hypot(x2-x,y2-y);
  const atGrip=name==="elbow";
  add(name,[...(atGrip?pivot(x2,k*y2,U,V,angle):pivot(x,k*y,u,v,angle)),k]);
 }
 const cycle=1.65,phase=(unit.fxStride??unit.walk??0)*2.2/cycle;
 const gait=['idle','walk'].includes(m.state)?m.gait??0:0;
 const step=Math.cos(TAU*phase)*gait,b=Math.sin(now/620);
 let drop=2*b+gait*(6+5*Math.cos(phase*TAU*2)),lean=.015*b+.085*gait;
 let lift=0,reach=0,angle=.035*b+.07*step,brace=0,nod=0,sway=.17*gait;
 const c=unit.fxCast;
 if(m.state==='frozen'){
  lean=.14+.048*Math.sin(now/215);nod=.21+.065*Math.sin(now/135);drop=15;angle=.24;
 }else if(m.state==='hit'||m.state==='dodge'){
  const dodge=m.state==='dodge',t=dodge?(now-unit.fxDodge)/280:(now-unit.hit)/240;
  const j=smooth(t/.2)*(1-smooth((t-.2)/.8));
  lean-=j*(dodge?.28:.18);drop+=j*(dodge?27:10);angle-=.26*j;nod-=.15*j;brace=.55*j;
 }else if(c&&['windup','attack','recover'].includes(m.state)){
  const key=c.skillId?.replace(/^wrathnar-/,'');
  const t=now-c.start,r=c.release??c.duration*.3,flight=c.flight??c.duration*.5;
  const ramp=(a,z)=>smooth((t-a)/Math.max(1,z-a)),end=r+flight;
  const load=ramp(0,r)*(1-ramp(r,r+flight*.75));
  const drive=ramp(r+.16*flight,end)*(1-ramp(end,c.duration));
  const arch=Math.sin(Math.PI*ramp(r,end));
  const ward=['guard','blessing','line','vanguard','sovereign'].includes(key);
  if(key==='fate'&&r===0){
   lift=65*arch;angle-=.94*arch;lean+=.13*arch;drop+=8*arch;sway=.22*arch;
  }else if(key==='crash'){
   lift=46*(load+drive);angle-=.85*(load+drive);drop+=14*drive;lean-=.09*drive;
  }else if(ward){
   const high=key==='sovereign'?1.4:key==='guard'?.76:1;
   lift=(load*28+drive*57)*high;angle-=(load*.46+drive*1.14)*high;
   brace=drive*(key==='guard'?.84:1.37);lean-=.095*drive;drop+=10*load-5*drive;
  }else{
   const [power,finish]=({hamstring:[.78,1.18],disarm:[.9,-.27],fate:[1.2,.98],
    dance:[1.06,.22],suppress:[.85,.36],crash:[.94,-.6]})[key]||[1,.67];
   reach=power*(137*drive-25*load);lift=power*(54*load+55*arch-64*drive);
   angle+=finish*drive-.86*load-.63*arch;
   lean+=power*(.235*drive-.14*load);drop+=power*(21*drive-7*arch);
   brace=-.63*drive;sway+=.24*drive;
  }
 }
 const leap=unit.wrathMotion;
 if(leap&&now>=leap.start&&now<leap.start+1.75*leap.duration){
  const age=(now-leap.start)/leap.duration,t=clamp(age),j=Math.sin(t*Math.PI);
  const land=smooth((t-.45)/.55),hold=1-smooth((age-1)/.75);
  lift=(46*(1-land)+48*j-64*land)*hold;reach=140*land*hold;
  angle=(-.85+1.77*land-.32*j)*hold;lean=(-.09+.33*land)*hold;
  drop=(14*(1-t)+24*land)*hold+2*b*(1-hold);sway=.3*j;
 }
 const X=222+d*(step*6+lean*68),Y=220+drop;
 const trunk=pivot(222,220,X,Y,lean*d);
 const follow=(x,y)=>[trunk[0]*x-trunk[1]*y+trunk[2],trunk[1]*x+trunk[0]*y+trunk[3]];
 const cloth=()=>add('cape',pivot(210,151,...follow(210,151),d*(-sway+.032*Math.sin(now/410)+.06*step)));
 if(!rear)cloth();
 for(let i=0;i<2;i++){
  const t=(phase+i*.5)%1,q=clamp((t-.38)/.62),up=Math.sin(Math.PI*q)**2*gait;
  const travel=(t<.38?2*t/.38-1:1-2*smooth(q))*gait;
  const [hip,knee,ankle]=rear?(i?[276,284,289]:[198,168,161]):(i?[194,159,151]:[266,288,281]);
  const foot=ankle+d*(-travel*cycle*.38*60*418/160-22*up)+(222-ankle)*gait*.83;
  const sole=400-47*up,K=knee+(foot-ankle)*.48+d*(42*up+drop*.47),H=334+drop*.45-30*up;
  bone(i?'thigh':'backThigh',hip,229,knee,330,hip+X-222,229+drop,K,H);
  bone(i?'shin':'backShin',knee,330,ankle,400,K,H,foot,sole);
  add(i?'boot':'backBoot',pivot(ankle,400,foot,sole,d*.49*up*(1-q)));
 }
 add('cloth',pivot(224,230,X,Y+10,-d*(.045*b+.16*step+sway*.42)));
 const shoulder=rear?265:168,elbow=rear?306:127,grip=rear?311:132;
 const [sx,sy]=follow(shoulder,145);
 const gx=grip+X-222+d*reach,gy=115+drop-lift+step*5;
 const ex=(sx+gx)/2-d*24,ey=(sy+gy)/2+54;
 const weapon=()=>{
  const [a,b,x,y]=pivot(132,115,gx,gy,d*angle);
  parts.push({name:'axe',poly:ironAxe,row:0,pose:rear?[-a,-b,x+264*a,y+264*b,-1]:[a,b,x,y]});
 };
 if(Math.abs(reach)<48)weapon();
 add('arm',pivot(rear?168:285,153,...follow(rear?168:285,153),d*(.33*step-brace)));
 add('torso',trunk);
 if(rear)cloth();
 add('head',pivot(221,93,...follow(221,93),(lean+nod)*d));
 bone('shoulder',shoulder,145,elbow,174,sx,sy,ex,ey);
 bone('elbow',elbow,174,grip,115,ex,ey,gx,gy);
 if(Math.abs(reach)>=48)weapon();
 return parts;
}
// Quỷ Cẩu is upright. Cut the two original views at their actual joints.
// Polygons share the cached layers and inverse hit test used by Robin.
const houndFront={
 tail:[48,119,67,126,73,154,87,156,93,180,73,187,51,184],
 body:[91,90,90,44,106,0,156,0,179,36,209,69,195,110,178,135,178,156,162,168,150,168,141,151,127,138,112,101],
 head:[136,29,162,0,218,0,237,27,231,71,207,78,189,72,162,60],
 ear:[147,24,167,7,187,6,178,41,167,60,149,56],
 farArm:[186,70,210,72,236,108,235,139,215,154,181,116],
 farPaw:[197,112,220,95,248,126,250,193,221,213,198,198,202,164,209,149,198,135],
 nearArm:[64,99,80,75,117,45,140,38,166,57,157,88,129,117,96,131],
 nearPaw:[71,100,91,87,119,93,127,132,151,154,158,184,138,209,93,208,75,174],
 leftThigh:[76,185,79,171,87,156,101,147,118,145,130,155,136,170,135,187,127,201,118,212,95,216,82,210,74,199],
 leftShin:[75,205,96,193,126,204,126,237,79,238],
 leftFoot:[74,226,106,216,136,227,142,260,72,260],
 rightThigh:[146,163,176,131,206,162,204,193,177,218,147,204],
 rightShin:[147,191,184,183,199,195,190,214,191,227,178,232,159,229],
 rightFoot:[153,219,185,211,228,232,223,251,155,252]
};
const houndRear={
 haunch:[128,170,138,145,160,130,181,146,193,174,188,190,162,200,136,188],
 tail:[41,142,63,141,84,163,121,149,135,169,110,195,47,202],
 body:[77,30,145,0,203,5,219,64,182,111,186,141,159,178,103,182,73,150,77,95],
 head:[137,30,161,0,218,3,236,59,207,84,163,71],
 ear:[172,19,188,8,206,14,213,39,206,50,178,44],
 farArm:[62,100,89,49,135,45,130,94,99,143,66,136],
 farPaw:[47,128,64,90,108,111,103,161,71,181,51,170],
 nearArm:[143,65,167,37,202,44,221,81,222,112,186,135,159,112],
 nearPaw:[170,98,195,79,229,94,251,142,251,194,210,211,192,177,194,139],
 leftThigh:[82,169,105,142,142,148,141,198,116,222,76,212],
 leftShin:[80,188,129,192,116,244,76,248],
 leftFoot:[73,229,111,221,136,240,132,266,72,266],
 rightThigh:[120,151,153,127,185,153,203,192,185,219,138,210],
 rightShin:[139,202,159,193,197,199,190,243,148,250],
 rightFoot:[144,233,183,221,226,249,222,279,146,279]
};
function houndPose(f,unit,now,height){
 const {m,def}=f,rear=def.index===12,shapes=rear?houndRear:houndFront;
 f.pivot=145;f.baseline=rear?274:255;f.scale=height/(rear?304:286);
 const row=f.r[5],parts=f.parts=[];
 const add=(key,pose)=>parts.push({poly:shapes[key],row,pose});
 const joint=([c,s,x,y],u,v,r)=>{
  const a=c*Math.cos(r)-s*Math.sin(r),b=s*Math.cos(r)+c*Math.sin(r);
  return [a,b,x+u*(c-a)-v*(s-b),y+u*(s-b)+v*(c-a)];
 };
 const base=[1,0,0,0],down=unit.hp<=0,locked=m.still||!!unit.statuses?.freeze;
 const stun=!locked&&unit.statuses?.stun&&!down?1:0,live=!locked&&!down&&!stun;
 const daze=stun*Math.sin(now/225);
 // Footfalls share the half-cycle boundaries used for houndStep.
 const gait=live?m.gait:0,phase=((unit.fxStride||unit.walk||0)-.25)*TAU;
 const stride=Math.sin(phase)*gait,beat=Math.sin(2*phase),breath=live?Math.sin(now/440):0;
 const hurt=live&&m.state==='hit'?Math.sin(Math.PI*(now-unit.hit)/240):0;
 const recoil=live&&m.state==='dodge'?Math.sin(Math.PI*(now-unit.fxDodge)/280):0;
 const ramp=(v,l,r)=>smooth((v-l)/(r-l));
 const bell=(v,l,peak,r)=>ramp(v,l,peak)*(1-ramp(v,peak,r));
 const cast=unit.fxCast,age=cast?now-cast.start:-1,flight=cast?.flight||1;
 const command=cast?.skillId==='samaira-commanded-pounce';
 const contact=(cast?.release||0)+flight;
 const finish=Math.max(cast?.duration||0,contact+flight*.45);
 const active=live&&age>=0&&age<finish;
 const load=active?bell(age,0,contact*.32,contact*.67):0;
 const reach=active?bell(age,contact*.31,contact*.85,finish):0;
 const rake=active?bell(age,contact*.53,contact,finish):0;
 const jump=unit.samairaMotion,t=jump?(now-jump.start)/jump.duration:-1;
 const airborne=live&&t>=0&&t<1,arc=airborne?Math.sin(Math.PI*ramp(t,.12,1)):0;
 const takeoff=live?bell(t,0,.12,.28):0;
 const land=live?bell(t,.91,1.13,1.72):0;
 const slash=live?bell(t,.43,.92,1.45):0;
 const spawn=unit.fxHoundArrival,life=spawn?(now-spawn.start)/spawn.duration:-1;
 const howl=live?bell(life,.02,.36,1):0;
 const rise=live&&life>=0?1-ramp(life,0,.26):0;
 const exit=unit.fxHoundExit;
 const fall=down?(locked||!exit?1:smooth((now-exit.start)/exit.duration)):0;
 m.offset=m.lean=m.lift=0;m.scaleX=m.scaleY=1;m.gait=gait;
 if(airborne){
  const k=(1-ramp(t,.1,1))*60*height/(80*heightFor(unit));
  f.groundX=(jump.from.x-jump.to.x)*k;
  f.groundY=(jump.from.y-jump.to.y)*k*(jump.projection??1);
  m.lift=-25*arc;
 }
 if(down){
  m.fall={opacity:exit?.expired?1-fall:1-.67*fall,depth:1-.54*fall};
  m.lean=exit?.expired?0:-.74*fall;
 }
 // The pelvis follows the supporting leg. All rotations above it propagate
 // through the shoulder and elbow, with the ear and tail trailing the turn.
 const crouch=load*13+18*takeoff+23*land+18*rise+10*stun+9*recoil+14*fall;
 const dx=4*stride+reach*(command?34:22)-11*load-13*hurt-21*recoil+10*arc;
 const dy=crouch-7*arc-4*howl+gait*(5*beat-3);
 const hip=[1,0,dx,dy],sway=.03*stride+.012*breath;
 const tilt=sway+.14*reach-.09*load+.11*arc+.12*land-.12*howl-.12*hurt-.06*recoil+.1*gait+.18*stun+.044*daze+.12*fall;
 const trunk=joint([1,0,dx,dy+2.6*breath],143,158,tilt);
 const head=joint(trunk,174,59,-.52*tilt+.024*breath-.43*howl-.18*hurt+.24*stun+.06*daze+.13*land+.08*reach);
 const tail=joint(hip,100,164,live ? .13*Math.sin(now/280)+.19*stride+.29*arc-.2*land:.13*fall);
 function arm(near){
  const sign=near!==rear?1:-1;
  const swing=.42*stride*sign+breath*.046+.17*hurt-.14*howl;
  const draw=near ? .46:-.29;
  const lift=(near?-.68:-.88)*reach+(near?-.8:-.43)*arc;
  const sweep=near?-.37*rake-.54*slash:.27*rake-.37*slash;
  const [sx,sy,ex,ey]=near?(rear?[181,72,197,111]:[130,70,102,111]):(rear?[103,76,85,120]:[199,89,215,126]);
  const upper=joint(trunk,sx,sy,swing+draw*load+lift+sweep+.21*land);
  const paw=joint(upper,ex,ey,-.12*stride*sign-.23*load-.45*reach-.36*arc+.57*rake+.12*land+.14*stun);
  add(near?'nearArm':'farArm',upper);add(near?'nearPaw':'farPaw',paw);
 }
 function leg(left){
  const side=left?'left':'right',sign=left?1:-1;
  const x=left?103:174,knee=rear?206:199,ankle=rear?244:230;
  // Lower the moving foot before transferring weight. Keep the other sole
  // on its original contact line, including during breathing and recovery.
  const lift=Math.max(0,sign*Math.cos(phase))**1.5*gait;
  const step=sign*stride*53;
  const footX=x+step+sign*(arc*16-4*land);
  const footY=ankle-31*lift-(left?16:26)*arc;
  const kneeX=x+.56*(step+dx)+lift*16+arc*13+crouch*.43;
  const kneeY=knee+dy*.52+(footY-ankle)*.53;
  function bone(ax,ay,bx,by,top,len){
   const r=Math.atan2(ax-bx,by-ay),a=Math.cos(r),b=Math.sin(r),stretch=Math.hypot(bx-ax,by-ay)/len;
   return [a,b,ax-x*a+b*top*stretch,ay-x*b-a*top*stretch,stretch];
  }
  const thigh=bone(x+dx,157+dy,kneeX,kneeY,157,knee-157);
  const shin=bone(kneeX,kneeY,footX,footY,knee,ankle-knee);
  const foot=joint([1,0,footX-x,footY-ankle],x,ankle,.26*lift+.29*arc);
  add(side+'Foot',foot);add(side+'Shin',shin);add(side+'Thigh',thigh);
 }
 arm(false);if(!rear)add('tail',tail);
 if(!rear){
  // Continue the flank hidden beneath the resting arm with fur from the rear view.
  parts.push({poly:houndRear.haunch,row:ATLAS.samaira.rects[12][5],pose:[1,0,dx-33,dy-19]});
 }
 leg(rear);leg(!rear);
 add('body',trunk);if(rear)add('tail',tail);
 add('head',head);add('ear',joint(head,rear?188:174,20,live ? .07*breath+.19*stride-.28*arc+.21*land+.24*hurt:0));
 arm(true);
}
const partLayers=new WeakMap();
function drawParts(g,im,f){
 let layers=partLayers.get(im);
 if(!layers){layers=new Map();partLayers.set(im,layers);}
 g.save();g.scale(f.scale,f.scale);g.translate(-(f.pivot??222),-f.baseline);
 for(const {poly,pose,row,cuts,retouch} of f.parts){
  let layer=layers.get(poly);
  if(!layer){
   const xs=poly.filter((_,i)=>!(i%2)),ys=poly.filter((_,i)=>i%2);
   const x=Math.min(...xs),y=Math.min(...ys),canvas=root.document.createElement('canvas');
   canvas.width=Math.max(...xs)-x;canvas.height=Math.max(...ys)-y;
   const ctx=canvas.getContext('2d');
   if(retouch)ctx.save();
   ctx.beginPath();for(let i=0;i<xs.length;i++)ctx.lineTo(xs[i]-x,ys[i]-y);
   ctx.closePath();ctx.clip();
   if(poly===robinFront.cloak){
    // Restore the inner lining hidden behind the relaxed arm and legs.
    ctx.fillStyle='#351422';ctx.beginPath();ctx.moveTo(143-x,165-y);ctx.lineTo(247-x,171-y);
    ctx.lineTo(251-x,328-y);ctx.lineTo(93-x,340-y);ctx.fill();
   }
   if(poly===apothecaryFront.lining){
    const silk=ctx.createLinearGradient(0,0,canvas.width,0);
    ['#283329','#111a17','#26342d','#141815','#303732'].forEach((c,i)=>silk.addColorStop(i/4,c));
    ctx.fillStyle=silk;ctx.fillRect(0,0,canvas.width,canvas.height);
   }else if(poly===houndFront.leftThigh||poly===houndFront.leftShin){
    // The resting claws cover the thigh. Mirror exposed fur from the far leg.
    ctx.save();ctx.translate(279-x,-y);ctx.scale(-1,1);
    ctx.drawImage(im,136,ATLAS.samaira.rects[12][5]+140,59,71,140,144,67,74);ctx.restore();
    if(poly===houndFront.leftShin)ctx.drawImage(im,74,row+207,53,31,74-x,207-y,53,31);
   }else ctx.drawImage(im,-x,-y-row);
   if(retouch){ctx.restore();retouch(ctx,im,x,y);}
   if(cuts){
    ctx.save();ctx.globalCompositeOperation='destination-out';
    for(const mask of cuts){
     ctx.beginPath();for(let j=0;j<mask.length;j+=2)ctx.lineTo(mask[j]-x,mask[j+1]-y);
     ctx.closePath();ctx.fill();
    }
    ctx.restore();
   }
   if(poly===ironAxe){
    // Continue the haft originally hidden behind the visor.
    ctx.save();ctx.translate(190-x,99-y);ctx.rotate(-.245);
    for(const [y0,h,c] of [[-8,16,'#28170f'],[-6,11,'#744332'],[-5,3,'#d6a370']]){
     ctx.fillStyle=c;ctx.fillRect(0,y0,84,h);
    }
    for(let i=0;i<82;i+=10){ctx.fillStyle='#351e13';ctx.fillRect(i,-7,2,14);}
    ctx.restore();
   }
   if(poly===robinFront.cloak){
    const folds=ctx.createLinearGradient(120-x,260-y,224-x,294-y);
    ['#230e18','#561120','#250d17','#420f1a','#170914','#30121b','#160f14'].forEach((color,i)=>folds.addColorStop(i/6,color));
    ctx.fillStyle=folds;ctx.beginPath();
    for(const [u,v] of [[172,127],[245,178],[257,350],[170,360],[120,289],[92,296],[133,207]])ctx.lineTo(u-x,v-y);
    ctx.fill();
   }
   layer={canvas,x,y};layers.set(poly,layer);
  }
  const [a,b,x,y,stretch=1]=pose;
  g.save();g.transform(a,b,-b*stretch,a*stretch,x,y);g.drawImage(layer.canvas,0,0,layer.canvas.width,layer.canvas.height,layer.x,layer.y,layer.canvas.width,layer.canvas.height);g.restore();
 }
 if(f.cord)root.RemnantTowerMotion.drawCord(g,f.cord);
 g.restore();
}
function partContains(poly,u,v){
 let inside=false;
 for(let i=0,j=poly.length-2;i<poly.length;j=i,i+=2){
  if((poly[i+1]>v)!==(poly[j+1]>v)&&u<(poly[j]-poly[i])*(v-poly[i+1])/(poly[j+1]-poly[i+1])+poly[i])inside=!inside;
 }
 return inside;
}
function partsHit(f,x,y){
 const alpha=f.im&&spriteAlpha(f.im);
 x=x/f.scale+(f.pivot??222);y=y/f.scale+f.baseline;
 for(const {poly,pose:[a,b,tx,ty,stretch=1],row,cuts} of f.parts){
  const norm=f.def.sheet==='tower'?a*a+b*b:1,u=((x-tx)*a+(y-ty)*b)/norm,v=((y-ty)*a-(x-tx)*b)/(stretch*norm);
  const inside=partContains(poly,u,v)&&!cuts?.some(mask=>partContains(mask,u,v));
  if(inside&&(!alpha||alpha.pixels[((row+Math.floor(v))*alpha.width+Math.floor(u))*4+3]>=32))return true;
 }
 return false;
}
// Reuse two small surfaces across all actors; no generated atlases, per-frame
// readbacks or extra draws on the arena. Pose cells share a 148px baseline.
let classSurfaces;
function classBuffers(){
 if(!root.document?.createElement)return null;
 if(!classSurfaces){
  const surface=n=>{const canvas=root.document.createElement('canvas');canvas.width=canvas.height=n;return canvas.getContext('2d');};
  const cell=surface(160),body=surface(200);
  if(!cell?.clearRect||!body?.transform)return false;
  classSurfaces={cell,body};
 }
 return classSurfaces;
}
// Front and rear rows share four drawings: rest, two steps and release.
// Pace, breath period, cloak travel and default action differ by companion.
const companionStyles={
 zagreus:[1.22,554,1.2,'cut',{shock:'punch',armor:'ward',windblade:'sweep',rain:'ritual',storm:'thrust','storm-ring':'ritual',thunderfield:'ritual',chain:'ward',step:'dash',beam:'thrust',tempest:'ward',magnet:'spell'}],
 samaira:[1.33,475,1.17,'cut',{shot:'shot',rose:'ward',summon:'ritual',slash:'sweep',burst:'shot','hunt-order':'shot',guide:'shot',landing:'thrust',cross:'shot',bind:'spell',final:'shot'}],
 anastasia:[1.12,630,1.3,'spell',{veil:'ward',prison:'ritual',push:'thrust',nightmare:'ritual',chaos:'ritual',surrogate:'ward'}],
 bruno:[1.49,420,.95,'cut',{flank:'dash',hook:'shot',challenge:'ward',escape:'dash',taunt:'ward',feint:'dash',shatter:'thrust',riposte:'thrust'}],
 carlia:[1.24,490,1.1,'strum',{serenity:'song',shelter:'song',lifeline:'song',guidance:'song',coda:'song',duet:'song'}],
 cynthia:[1.32,520,.84,'cut',{force:'spell',swap:'dash',aegis:'ward',sworddash:'thrust',confluence:'spell',lionfist:'ward',goldmane:'ward'}],
 fleurdelys:[1.21,570,1.5,'sweep',{step:'dash',rebirth:'ritual',reflux:'return',return:'return',inscribe:'spell',concord:'ward',twin:'return'}]
};
// Rest-cell outlines in 198-unit art coordinates, front then back. Keep
// the hem, cape and weapon on the torso layer when a boot swings past.
const strideMasks={
 zagreus:[
  [[73,156,88,159,88,191,69,191],[106,141,120,134,122,169,140,186,109,186]],
  [[73,157,87,151,90,191,70,191],[104,147,119,145,138,187,105,187]]],
 samaira:[
  [[76,157,89,165,92,193,74,193],[108,132,122,141,124,171,138,190,109,190]],
  [[76,148,91,150,91,187,74,187],[107,148,121,150,136,187,107,187]]],
 anastasia:[
  [[87,183,103,182,107,196,87,196],[102,175,114,173,126,193,107,193]],
  [[85,191,105,189,106,197,86,197],[106,184,118,182,133,196,107,197]]],
 bruno:[
  [[70,159,83,131,92,108,104,110,91,149,81,195,64,195],[103,105,121,104,125,168,144,188,107,191,107,146]],
  [[57,157,82,155,85,193,59,194],[102,99,120,101,125,165,145,194,107,194,106,145]]],
 carlia:[
  [[77,168,90,168,90,195,73,195],[109,123,119,113,121,167,137,193,108,194]],
  [[79,161,91,167,93,195,63,195],[111,172,122,168,135,195,112,195]]],
 cynthia:[
  [[87,137,101,125,98,190,80,190],[115,124,129,138,131,167,144,190,115,190]],
  [[78,164,93,165,95,190,77,190],[106,161,122,161,124,173,135,190,105,190]]],
 fleurdelys:[
  [[86,156,96,148,104,194,87,194],[114,119,126,102,122,148,136,180,115,178]],
  [[87,176,99,167,104,188,88,186],[105,134,119,126,113,169,128,188,103,188]]]
};
const gaitLayers=new WeakMap();
function strideLayer(im,f){
 const {masks}=f.stride;
 let cache=gaitLayers.get(im);
 if(!cache){cache=new Map();gaitLayers.set(im,cache);}
 if(cache.has(masks))return cache.get(masks);
 const layer=()=>{
  const canvas=root.document.createElement('canvas');
  canvas.width=canvas.height=198;
  return canvas.getContext('2d');
 };
 const base=layer(),[,,,,x,y,w,h]=crop(f.def,0).r;
 base.drawImage(im,x,y,w,h,0,0,198,198);
 const legs=masks.map(poly=>{
  const leg=layer();
  for(const ctx of [base,leg]){
   ctx.beginPath();
   for(let i=0;i<poly.length;i+=2)ctx.lineTo(poly[i],poly[i+1]);
   ctx.closePath();
  }
  leg.clip();leg.drawImage(base.canvas,0,0);
  base.globalCompositeOperation='destination-out';base.fill();
  return leg.canvas;
 });
 base.globalCompositeOperation='source-over';
 const layers={base:base.canvas,legs};cache.set(masks,layers);return layers;
}
function stridePose(f,phase,gait){
 const masks=strideMasks[f.def.sheet][f.def.index===4?1:0];
 const legs=masks.map((mask,i)=>{
  const dir=i?1:-1,ys=mask.filter((_,i)=>i%2),top=Math.min(...ys),sole=Math.max(...ys);
  const span=sole-top,knee=top+span*.44;
  // Opposite swing and support phases. The grounded foot travels back
  // with the floor while the other bends forward and clears the ground.
  const swing=Math.max(0,dir*Math.cos(phase)),lift=swing*swing*gait;
  const dx=dir*gait*(Math.min(32,span*.62)*Math.sin(phase)-Math.min(17,span*.31));
  const dy=-Math.min(16,span*.24)*lift;
  const bend=dx*.35+Math.min(11,span*.18)*lift;
  return [{top,bottom:knee,x:0,dx:bend,dy:dy*.35},{top:knee,bottom:198,x:bend,dx:dx-bend,dy:dy*.65,offset:dy*.35,sole}];
 });
 return {legs,masks};
}
// Sample the cached masks in local space, without reading back the arena or
// the shared animation canvas. Local file mode may restrict pixel access.
function strideOpacity(f,u,v){
 const layers=strideLayer(f.im,f);
 if(layers.alpha===undefined){
  try{
   layers.alpha=[layers.base,...layers.legs].map(canvas=>canvas.getContext('2d').getImageData(0,0,198,198).data);
  }catch{layers.alpha=null;}
 }
 if(!layers.alpha)return null;
 const x=u*198,y=(v-f.cells[0].origin/160)*198;
 const alpha=(i,a,b)=>a<0||b<0||a>=198||b>=198?0:layers.alpha[i][4*(Math.floor(a)+198*Math.floor(b))+3];
 let opacity=alpha(0,x,y);
 for(let i=0;i<2;i++)for(const part of f.stride.legs[i]){
  const {top,bottom,dx,dy,offset=0,sole=bottom}=part;
  const t=(y-top-offset)/(sole-top+dy),sy=top+t*(sole-top);
  if(sy>=top&&sy<bottom)opacity=Math.max(opacity,alpha(i+1,x-part.x-t*dx,sy));
 }
 return opacity;
}
function paintStride(ctx,f){
 const {legs,base}=strideLayer(f.im,f),c=f.cells[0];
 ctx.save();ctx.translate(0,c.origin);ctx.scale(160/198,160/198);
 for(let i=0;i<2;i++)for(const part of f.stride.legs[i]){
  const {top,bottom,x,dx,dy,offset=0,sole=bottom}=part;
  ctx.save();ctx.translate(x,top+offset);
  ctx.transform(1,0,dx/(sole-top),1+dy/(sole-top),0,0);
  ctx.drawImage(legs[i],0,top,198,bottom-top,0,0,198,bottom-top);
  ctx.restore();
 }
 ctx.drawImage(base,0,0);ctx.restore();
}
// Horizontal displacement of the head in the release pose, in art units.
// The free arm comes from the resting front cell. Keep the sword in the
// lowered hand, rotate the sleeve and gauntlet about shoulder and elbow.
const talosArms=new WeakMap();
function fistLayers(im){
 if(talosArms.has(im))return talosArms.get(im);
 const surface=()=>{
  const canvas=root.document.createElement('canvas');canvas.width=canvas.height=444;
  return canvas.getContext('2d');
 };
 const base=surface();base.drawImage(im,0,0,444,444,0,0,444,444);
 const sleeve=surface(),glove=surface();
 for(const [part,poly] of [[sleeve,[247,92,268,82,294,154,283,168,262,165,258,130]],
  [glove,[262,152,283,145,305,199,304,235,282,234,274,204]]]){
  for(const ctx of [part,base]){
   ctx.beginPath();for(let i=0;i<poly.length;i+=2)ctx.lineTo(poly[i],poly[i+1]);ctx.closePath();
  }
  part.clip();part.drawImage(im,0,0);
  base.globalCompositeOperation='destination-out';base.fill();
 }
 // Dark inside of the coat, revealed as the arm rises.
 base.globalCompositeOperation='destination-over';base.fillStyle='#251f29';
 base.beginPath();base.moveTo(235,83);base.lineTo(263,92);base.lineTo(281,242);base.lineTo(242,209);base.fill();
 const result=[base.canvas,sleeve.canvas,glove.canvas];talosArms.set(im,result);return result;
}
function fistPose(t,r,fly,duration){
 const ramp=(a,b)=>smooth((t-a)/Math.max(1,b-a));
 const peak=r+fly*.52,reset=ramp(peak,duration);
 const raised=ramp(0,r)*(1-ramp(r,peak)),slam=ramp(r,peak)*(1-reset);
 const shoulder=-1.48*raised-.72*slam,elbow=-2.74*raised-.27*slam;
 function rotate(x,y,dx,dy,a){
  return [x+dx*Math.cos(a)-dy*Math.sin(a),y+dx*Math.sin(a)+dy*Math.cos(a)];
 }
 const [ex,ey]=rotate(255,100,17,57,shoulder);
 const [x,y]=rotate(ex,ey,16,60,elbow);
 return {x,y,ex,ey,shoulder,elbow,raised,slam,energy:ramp(0,r)*(1-ramp(peak,duration)),time:t};
}
function paintFist(ctx,f,glow=true){
 const [base,sleeve,glove]=fistLayers(f.im);
 const {x,y,ex,ey,shoulder,elbow,energy,time}=f.fist,k=160/444;
 ctx.save();ctx.scale(k,k);
 ctx.drawImage(base,0,0);
 ctx.save();ctx.translate(255,100);ctx.rotate(shoulder);ctx.drawImage(sleeve,-255,-100);ctx.restore();
 ctx.save();ctx.translate(ex,ey);ctx.rotate(elbow);ctx.drawImage(glove,-272,-157);ctx.restore();
 if(glow&&energy>0){
  ctx.translate(x,y);ctx.globalAlpha*=energy;
  const halo=ctx.createRadialGradient(0,0,1,0,0,52);
  halo.addColorStop(0,'#e8feff');halo.addColorStop(.35,'#89b9ffb0');halo.addColorStop(1,'#7a2aff00');
  ctx.fillStyle=halo;ctx.fillRect(-52,-52,104,104);
  for(let i=0;i<3;i++){
   ctx.rotate(2.094+time*.003);ctx.beginPath();ctx.moveTo(-30,13);
   ctx.lineTo(-12,-17);ctx.lineTo(-4,-8);ctx.lineTo(16,-24);ctx.lineTo(27,-9);
   ctx.strokeStyle='#996aff';ctx.lineWidth=7;ctx.stroke();
   ctx.strokeStyle='#ecffff';ctx.lineWidth=2.8;ctx.stroke();
  }
 }
 ctx.restore();
}
const releaseShift={zagreus:[-35,-19],samaira:[-12,-13],anastasia:[0,-3],bruno:[6,3],carlia:[0,0],cynthia:[-3,-13],fleurdelys:[9,-17]};
function companionBody(f,unit,now,style){
 const [pace,period,cloth,basic,skills]=style,{m,def}=f;
 const phase=(unit.fxStride??unit.walk??0)*TAU*pace*.61;
 const gait=m.gait??companionGait(unit,now);
 const breath=Math.sin(now/period),step=Math.sin(phase)*gait;
 const p={phase,gait,step,hip:step*1.6,bend:breath*.85+gait*3,rise:-1.55*breath-2*step*step,
  reach:0,raise:0,twist:step*3,trail:cloth*(Math.sin(now/410)*1.6+gait*(2*Math.sin(phase-.9)-4)),nod:-breath*.55};
 let mix=0;
 if(m.state==='frozen'){
  p.bend=4+3*Math.sin(now/210);p.nod=2*Math.sin(now/135);p.rise=4+Math.cos(now/150);
  p.step=p.gait=mix=0;
 }else if(m.state==='hit'||m.state==='dodge'){
  const dodge=m.state==='dodge',t=dodge?(now-unit.fxDodge)/280:(now-unit.hit)/240;
  const jolt=smooth(t/.27)*(1-smooth((t-.27)/.73));
  p.bend-=jolt*(dodge?9:6);p.nod-=jolt*3;p.rise+=jolt*(dodge?6:2);p.twist+=jolt*4;
 }else if(['windup','attack','recover'].includes(m.state)){
  const c=unit.fxCast,t=now-c.start,r=c.release??c.duration*.3,fly=c.flight??c.duration*.5;
  const ramp=(a,b)=>smooth((t-a)/Math.max(1,b-a));
  const load=ramp(0,r)*(1-ramp(r,r+fly*.3)),end=1-ramp(Math.min(r+fly*.8,c.duration*.74),c.duration);
  const drive=ramp(.54*r,r+.28*fly)*end,arc=Math.sin(Math.PI*ramp(r,r+fly))*end;
  const key=(c.skillId||'').slice(def.sheet.length+1),action=def.sheet==='samaira'&&c.skillId==='attack'&&unit.fxRanged?'shot':skills[key]||basic;
  const peak=Math.min(c.duration*.52,r+fly*.28);
  mix=ramp(.55*r,peak)*(1-ramp(Math.max(peak,c.duration*.62),c.duration));
  // Lead with the shoulders, let the waist and cloth settle last.
  p.hip+=3*drive-1.5*load;
  p.rise+=2.5*load-1.8*arc;
  p.nod-=1.6*drive;
  p.trail-=3*cloth*ramp(r,c.duration*.68)*(1-ramp(c.duration*.68,c.duration));
  p.bend+=4*drive-3*load;p.reach=5*drive-3*load;p.trail-=cloth*(3*drive+2*arc);
  switch(action){
   case 'punch':{
    mix=0;f.fist=fistPose(t,r,fly,c.duration);
    const {raised,slam}=f.fist;
    p.hip=10*slam-3*raised;p.rise=13*slam-3*raised;p.bend=12*slam-5*raised;
    p.reach=p.raise=p.twist=0;p.nod=2*slam;p.trail-=5*slam;break;
   }
   case 'cut':p.twist+=6*load-7*arc;p.raise=5*load-4*drive;break;
   case 'shot':p.bend-=5*arc;p.reach+=6*drive;p.raise=3*load;break;
   case 'dash':p.bend+=6*drive;p.rise+=6*load;p.trail-=5*drive;break;
   case 'thrust':p.reach+=5*drive;p.hip+=4*drive;p.bend+=3*drive;break;
   case 'sweep':case 'return':p.twist+=6*load-7*arc;p.raise=4*drive;p.rise+=3*load-2*arc;
    if(action==='return'){p.twist+=7*drive*(1-arc);p.reach-=7*arc;}break;
   case 'spell':p.raise=5*load+2*drive;p.twist+=4*arc;break;
   case 'ward':case 'ritual':p.bend-=6*drive;p.raise=(action==='ward'?4:9)*drive;p.rise-=3*arc;break;
   case 'song':case 'strum':{
    const beat=Math.sin((t-r)/Math.max(1,fly)*Math.PI*(action==='song'?2:4))*drive;
    p.reach=beat*3;p.raise=beat*4+3*load;p.bend+=2*beat-4*drive;p.nod+=beat*2;
    if(action==='song')p.rise-=4*drive;break;
   }
  }
  if(def.sheet==='samaira'){
   if(action==='shot'){
    const recoil=ramp(.9*r,r+.16*fly)*(1-ramp(r+.16*fly,r+.72*fly));
    p.bend-=4*recoil;p.raise+=6*recoil;p.nod+=2*recoil;
    if(key==='final'){p.rise+=4*load;p.hip-=4*recoil;}
   }else if(key==='slash'){p.hip+=5*arc;p.trail-=5*arc;}
   else if(key==='rose'){p.twist+=6*arc;p.raise+=3*drive;}
  }
  m.offset=m.lean=0;
 }
 m.lift=-(unit.fxLeapHeight||0);
 if(def.sheet==='zagreus'&&unit.zagMotion){
  const z=unit.zagMotion,q=clamp((now-z.start)/z.duration),lunge=Math.sin(Math.PI*q);
  p.bend+=9*lunge;p.rise+=6*lunge;p.trail-=8*lunge;
 }
 if(p.gait>0&&!f.fist){
  f.stride=stridePose(f,phase,p.gait);
  p.twist+=Math.cos(phase-.45)*p.gait*3;
  p.raise+=Math.cos(phase*2)*p.gait*1.5;
  p.nod+=Math.sin(phase*2-.6)*p.gait*.85;
  p.step=p.gait=0; // Legs have their own articulated pass.
 }
 f.joints=root.RemnantClassMotion.joints(p);
 // Align the soles before blending. The atlas cells differ by a pixel in
 // width and the painted ground line varies from pose to pose.
 const size=crop(def,0).r[6];
 const cell=n=>{
  const [sx,sy,w,h,x,y,width,height]=crop(def,n).r;
  const k=160/size;
  const shift=n?releaseShift[def.sheet][def.index===4?1:0]*160/198:0;
  const ky=n?k*(1+(crop(def,0).r[3]/h-1)*(1-mix)):k;
  return {sx,sy,w,h,x:80+(sx-x-width/2)*k-shift*(1-mix),y:f.baseline*k-h*ky,k,ky,
   origin:(f.baseline-h)*k-(sy-y)*160/height};
 };
 f.cells=[cell(0),cell(3)];f.blend={mix,frame:3};f.nextImage=f.im;
 f.cellScale=f.scale*size/160;f.cellBase=f.baseline*160/size;
}
function drawClassBody(g,f){
 const paint=(im,n,index)=>{
  if(!f.cells)return cell.drawImage(im,n*160,0,160,160,0,0,160,160);
  if(!index&&f.fist)return paintFist(cell,f);
  if(!index&&f.stride)return paintStride(cell,f);
  const {sx,sy,w,h,x,y,k,ky}=f.cells[index];
  cell.drawImage(im,sx,sy,w,h,x,y,w*k,h*ky);
 };
 const {cell,body}=classBuffers();
 cell.clearRect(0,0,160,160);
 cell.save();
 const mix=f.nextImage?f.blend.mix:0;
 cell.globalAlpha=1-mix;
 paint(f.im,f.m.frame,0);
 if(mix){
  cell.globalCompositeOperation='lighter';cell.globalAlpha=mix;
  paint(f.nextImage,f.blend.frame,1);
 }
 cell.restore();
 body.clearRect(0,0,200,200);body.save();body.translate(20,20);
 drawMesh(body,cell.canvas,{mesh:f.joints,dh:160},0,0,160,160);
 body.restore();
 const scale=f.cellScale??f.scale;
 g.drawImage(body.canvas,0,0,200,200,-100*scale,-((f.cellBase??f.baseline)+20)*scale,200*scale,200*scale);
}
function classBodyHit(f,x,y){
 const scale=f.cellScale??f.scale;
 const sample=meshSample({mesh:f.joints},x/scale+80,y/scale+(f.cellBase??f.baseline));
 if(!sample)return false;
 const u=Math.min(159,Math.max(0,Math.floor(sample.u*160))),v=Math.min(159,Math.max(0,Math.floor(sample.v*160)));
 function opacity(im,frame,sheet,index){
  if(f.fist&&!index&&im){
   const {cell}=classBuffers();
   cell.clearRect(0,0,160,160);paintFist(cell,f,false);
   try{return cell.getImageData(u,v,1,1).data[3];}catch{} // file: may forbid readback
  }
  if(f.stride&&!index&&im){
   const opacity=strideOpacity(f,sample.u,sample.v);
   if(opacity!==null)return opacity;
  }
  const data=im&&spriteAlpha(im);
  if(f.cells){
   const c=f.cells[index],a=Math.floor((sample.u*160-c.x)/c.k),b=Math.floor((sample.v*160-c.y)/c.ky);
   if(a<0||a>=c.w||b<0||b>=c.h)return 0;
   return data?.pixels?data.pixels[((c.sy+b)*data.width+c.sx+a)*4+3]:255;
  }
  if(data?.pixels)return data.pixels[(v*data.width+frame*160+u)*4+3];
  const [sx,sy,w,h]=ATLAS[sheet].rects[frame];
  return u+frame*160>=sx&&u+frame*160<sx+w&&v>=sy&&v<sy+h?255:0;
 }
 const mix=f.nextImage?f.blend.mix:0;
 return opacity(f.im,f.m.frame,f.def.sheet,0)*(1-mix)+(mix?opacity(f.nextImage,f.blend.frame,f.blend.sheet,1)*mix:0)>=32;
}
function spriteLayout(unit,x,y,height,now=0){
 let def=identity(unit),im=texture(def.sheet);
 const m=motion(unit,now);
 const motionView=companionsMotion.views.get(def.sheet);
 if(motionView){
  const alternative=motionView.pack.views[motionView.rear?'front':'rear'].sheet;
  const alt=texture(alternative);
  if(!im&&alt){im=alt;def={...def,sheet:alternative};}
  m.frame=0;
 }
 if(unit.species==='soulHound'&&def.sheet==='samaira'){
  const {sheet,r}=crop(def,0),f={def,im,m,sheet,r};
  houndPose(f,unit,now,height);
  // Preserve the target bounds used by orbiting marks such as Dị Độc.
  f.dx=(r[0]-r[4]-f.pivot)*f.scale;f.dy=(r[1]-r[5]-f.baseline)*f.scale;
  f.dw=r[2]*f.scale;f.dh=r[3]*f.scale;return f;
 }
 const authored=root.RemnantClassMotion?.sample(unit,now,m)||root.RemnantForestMotion?.sample(unit,now,m);
 if(authored&&texture(authored.sheet)){
  def={sheet:authored.sheet,index:0,frames:authored.frames||36};im=texture(def.sheet);
  Object.assign(m,{authored:true,clip:authored.name,frame:authored.frame,scaleX:1,scaleY:1,lift:-(unit.fxLeapHeight||0)});
  if(authored.strideStrip!=null){
   const {pack,model,view}=root.RemnantClassMotion.forUnit(unit);
   im=pack.strideImage(im,model,authored.strideStrip,view);
  }
  if(authored.fall){
   m.fall=authored.fall;m.lean=m.fall.angle;m.offset=m.facing*m.fall.shift;m.lift=m.fall.drop;
  }
  if(!['hit','dodge','down'].includes(m.state)||(authored.classId||authored.clip?.reactions)&&m.state==='hit'){m.lean=0;m.offset=0;}
 }
 if(def.sheet==='zagreus'&&unit.fxCast?.skillId==='zagreus-shock'&&['windup','attack','recover'].includes(m.state)){
  def.index=0;m.frame=0;
 }
 if(def.sheet==='south'&&def.index<16||def.sheet.startsWith('south-motion-')){
  const pose=root.RemnantSouthFX.pose(unit,now,m),image=pose&&texture(pose.sheet);
  if(image){
   def={sheet:pose.sheet,index:0,frames:16};im=image;
   Object.assign(m,pose);
  }
 }
 if(def.sheet==='south'&&!m.still){
  if(m.state==='idle'){
   const phase=now/570+(unit.x||0);
   if(def.index===16)m.frame=[0,0,0,1,1,1,0,0,0,0,2,3,3,2][Math.floor(now/650)%14];
   else m.scaleY=1+.019*Math.sin(phase);
   m.lift=def.index===8?-8+2.5*Math.sin(phase):0;
  }else if(m.state==='walk')m.frame=m.step>0?1:0;
  else if(m.state==='windup')m.frame=2;
  else if(m.state==='recover')m.frame=0;
 }
 const iron=def.sheet==='wrathnar';
 if(iron){
  if(def.index===4)m.facing*=-1;
  m.frame=0;m.offset=m.lean=0;m.lift=-(unit.fxLeapHeight||0);
 }
 const sativa=def.sheet==='sativa';
 if(sativa){
  m.facing*=-1;
  m.offset=m.lean=0;m.lift=-(unit.fxLeapHeight||0);m.frame=0;
 }
 const robin=def.sheet==='robin'&&m.state!=='down'&&!m.still&&!unit.statuses?.freeze;
 if(robin)Object.assign(m,{frame:0,offset:0,lift:0,lean:0});
 if(!m.rig&&['bat','racule'].includes(unit.foeType||unit.species)&&m.state==='idle'&&!m.still&&def.frames>1)m.frame=[0,1,0,2][Math.floor(now/135)%4];const {sheet,r}=crop(def,m.frame),[sx,sy,sw,sh,tx,ty,tw,th]=r;
 const {baseline,bodyHeight}=metrics(def),scale=height/(sativa?478:bodyHeight);
 const flying=FLYING_FOES.includes(unit.foeType||unit.species),flap=flying&&!m.still&&!['down','frozen'].includes(m.state)?Math.sin(now/135):0;
 const f={def,im,m,sheet,r,scale,baseline,flap,flying,dx:(sx-tx-tw/2)*scale,dy:(sy-ty-baseline)*scale,dw:sw*scale,dh:sh*scale};
 const leap=unit.wrathMotion||unit.zagMotion;
 if(leap&&now>=leap.start&&now<leap.start+leap.duration&&!m.still&&unit.hp>0){const t=clamp((now-leap.start)/Math.max(1,leap.duration)),worldScale=height/(80*heightFor(unit))*60;f.groundX=(leap.from.x-leap.to.x)*(1-t)*worldScale;f.groundY=(leap.from.y-leap.to.y)*(1-t)*worldScale*(leap.projection??1);m.offset=0;m.lean=0;if(!unit.zagMotion)m.lift-=Math.sin(t*Math.PI)*height*.4*80/height;}
 if(unit.mirror)f.strideStrip=authored?.strideStrip;
 if(def.sheet==='tower'&&def.index<5){
  if(def.index<2)root.RemnantTowerFX.pose(f,unit,now);
  else root.RemnantTowerMotion.pose(f,unit,now,companionGait(unit,now));
  return f;
 }
 if(m.authored&&authored?.body){
  f.joints=root.RemnantClassMotion.joints(authored.body);
  f.blend=authored.blend;
  f.nextImage=f.blend.sheet?texture(f.blend.sheet):null;
 }
 const style=def.index<8&&companionStyles[def.sheet];
 if(motionView)companionsMotion.pose(f,unit,now);
 if(style&&!m.still&&m.state!=='down'&&!unit.statuses?.freeze&&root.RemnantClassMotion?.joints)companionBody(f,unit,now,style);
 if(iron&&!m.still&&m.state!=='down'&&!unit.statuses?.freeze){
  f.baseline=427;f.parts=ironPose(unit,m,now,def.index===4);
 }
 if(sativa){
  f.baseline=478;
  if(!m.still&&m.state!=='down'&&!unit.statuses?.freeze){
   f.pivot=195;
   f.parts=apothecaryPose(unit,m,now,def.index===4);
  }else{f.dy=(sy-ty-f.baseline)*scale;}
 }
 if(robin){
  f.parts=robinParts(unit,m,now,def.index===4);
  const rush=unit.fxRobinRush;
  if(rush&&now>=rush.start&&now<rush.start+rush.duration){
   const k=(1-smooth((now-rush.start)/rush.duration))*60*height/(80*heightFor(unit));
   f.groundX=(rush.from.x-rush.to.x)*k;f.groundY=(rush.from.y-rush.to.y)*k*rush.projection;
  }
 }
 f.mesh=meshGeometry(f,height,now);return f;
}
const alphaCache=new WeakMap();
const recoloredSprites=new WeakMap();
function recoloredSprite(def,im){
 const cached=recoloredSprites.get(im);
 if(cached)return cached;
 const frames=ATLAS[def.sheet].rects.slice(def.index,def.index+def.frames);
 const top=Math.min(...frames.map(r=>r[1]));
 const bottom=Math.max(...frames.map(r=>r[1]+r[3]));
 const canvas=root.document.createElement('canvas');
 canvas.width=im.naturalWidth;canvas.height=bottom-top;
 const context=canvas.getContext('2d');
 context.filter=def.filter;
 context.drawImage(im,0,top,canvas.width,canvas.height,0,0,canvas.width,canvas.height);
 const sprite={canvas,top};
 recoloredSprites.set(im,sprite);
 return sprite;
}
function spriteAlpha(im){let data=alphaCache.get(im);if(data)return data;try{const canvas=root.document.createElement('canvas');canvas.width=im.naturalWidth||im.width;canvas.height=im.naturalHeight||im.height;const g=canvas.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0);data={width:canvas.width,pixels:g.getImageData(0,0,canvas.width,canvas.height).data};alphaCache.set(im,data);return data;}catch{return null;}}
function triangleWeights(vertices,a,b,c,x,y){
 const ax=vertices[a*2],ay=vertices[a*2+1],bx=vertices[b*2],by=vertices[b*2+1],cx=vertices[c*2],cy=vertices[c*2+1];
 const det=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy);if(Math.abs(det)<1e-10)return null;
 const wa=((by-cy)*(x-cx)+(cx-bx)*(y-cy))/det,wb=((cy-ay)*(x-cx)+(ax-cx)*(y-cy))/det,wc=1-wa-wb;
 return wa>=-1e-7&&wb>=-1e-7&&wc>=-1e-7?[wa,wb,wc]:null;
}
function meshSample(f,x,y){
 for(let row=0;row<MESH_ROWS;row++)for(let col=0;col<MESH_COLS;col++){
  const a=row*(MESH_COLS+1)+col,b=a+1,c=a+MESH_COLS+2,d=c-1;
  let w=triangleWeights(f.mesh,a,b,c,x,y);
  if(w)return {u:(col+w[1]+w[2])/MESH_COLS,v:(row+w[2])/MESH_ROWS};
  w=triangleWeights(f.mesh,a,c,d,x,y);
  if(w)return {u:(col+w[1])/MESH_COLS,v:(row+w[1]+w[2])/MESH_ROWS};
 }
 return null;
}
// Invert the exact rendered pose; alpha sampling excludes names, HP bars, shadows and empty atlas pixels.
function hitTest(unit,px,py,x,y,height,now=0){
 if(unit.beacon)return root.RemnantOrven.towerHit(px-x,py-y,spriteAlpha);
 if(unit.coastShell)return Math.hypot(px-x,py-y+19)<20;
 if(root.RemnantCoastFX?.has(unit))return root.RemnantCoastMotion.hitTest(unit,px,py,x,y,height,now,motion(unit,now));
 const west=westLayout(unit,x,y,height,now);
 if(west){
  const {wolf}=west;
  return unit.hp>0&&((Math.abs(px-x)<height*.29&&py>=y-height&&py<=y)||(!!wolf&&hitTest(wolf.unit,px,py,wolf.x,wolf.y,height*.54,now)));
 }
 if(unit.magnetAnchor)return unit.hp>0&&Math.abs(px-x)<=20&&py>=y-50&&py<=y+3;
 const f=spriteLayout(unit,x,y,height,now),{m,r,scale,flying,flap,dx,dy,dw,dh}=f;
 let u=(px-x-(f.groundX||0)-m.offset*height/80)*m.facing,v=py-y-(f.groundY||0)-m.lift*height/80+(flying?height*(.12+.025*flap):0);
 if(m.fall)v/=m.fall.depth;
 const c=Math.cos(m.lean),s=Math.sin(m.lean),lx=(u*c+v*s)/(m.scaleX||1),ly=(-u*s+v*c)/((m.state==='down'&&!m.fall ? .55 : 1)*(m.scaleY||1));
 if(f.joints&&classBuffers())return classBodyHit(f,lx,ly);
 if(f.parts)return partsHit(f,lx,ly);
 if(f.mesh){const sample=meshSample(f,lx,ly);if(!sample)return false;const alpha=f.im&&spriteAlpha(f.im),sx=Math.min(r[2]-1,Math.max(0,Math.floor(sample.u*r[2]))),sy=Math.min(r[3]-1,Math.max(0,Math.floor(sample.v*r[3])));return alpha?alpha.pixels[((r[1]+sy)*alpha.width+r[0]+sx)*4+3]>=32:true;}
 const sy=(ly-dy)/scale;
 if(sy<0||sy>=r[3])return false;
 const strip=Math.min(7,Math.floor(sy/r[3]*8)),weight=Math.sin(strip/8*Math.PI),sway=!m.rig&&f.def.frames===1&&!f.def.fixed&&!m.still&&m.state!=='down'?(m.state==='walk'?m.step*1.2:Math.sin(now/850+(unit.x||0))*.35)*height/80*weight:0,sx=(lx-dx-sway)/scale;
 if(sx<0||sx>=r[2])return false;
 const alpha=f.im&&spriteAlpha(f.im);return alpha?alpha.pixels[(Math.floor(r[1]+sy)*alpha.width+Math.floor(r[0]+sx))*4+3]>=32:true;
}
function drawMesh(g,source,f,sx,sy,sw,sh){
 const points=f.mesh,cw=sw/MESH_COLS,ch=sh/MESH_ROWS;
 for(let row=0;row<MESH_ROWS;row++)for(let col=0;col<MESH_COLS;col++){
  const a=(row*(MESH_COLS+1)+col)*2,b=a+2,c=a+(MESH_COLS+2)*2,d=c-2;
  for(let half=0;half<2;half++){
   const second=half?c:b,third=half?d:c,ax=points[a],ay=points[a+1],bx=points[second],by=points[second+1],cx=points[third],cy=points[third+1];
   // Overlap the clip by a subpixel to avoid antialiased cracks between cells.
   const centerX=(ax+bx+cx)/3,centerY=(ay+by+cy)/3,pad=f.dh*.005;
   const outward=(x,y)=>{const length=Math.hypot(x-centerX,y-centerY)||1;return [x+(x-centerX)/length*pad,y+(y-centerY)/length*pad];};
   g.save();g.beginPath();g.moveTo(...outward(ax,ay));g.lineTo(...outward(bx,by));g.lineTo(...outward(cx,cy));g.closePath();g.clip();
   if(half)g.transform((bx-cx)/cw,(by-cy)/cw,(cx-ax)/ch,(cy-ay)/ch,ax,ay);
   else g.transform((bx-ax)/cw,(by-ay)/cw,(cx-bx)/ch,(cy-by)/ch,ax,ay);
   const left=col?.5:0,right=col<MESH_COLS-1?.5:0,top=row?.5:0,bottom=row<MESH_ROWS-1?.5:0;
   g.drawImage(source,sx+col*cw-left,sy+row*ch-top,cw+left+right,ch+top+bottom,-left,-top,cw+left+right,ch+top+bottom);g.restore();
  }
 }
}
// Shared pose coordinates for drawing and picking. The wolf belongs to the tamer.
const westBounds=[[0,291,578,908,1200,1515,1774],[0,282,540,880,1170,1482,1774],[0,265,552,899,1160,1488,1774]];
const westCenters=[[145,430,705,1010,1344,1620],[149,426,717,1032,1340,1636],[123,413,707,1029,1331,1637]];
const westPoses={attack:[2,2,2],sweep:[3],fang:[4],howl:[5],siphon:[0,3],lance:[0,2],ward:[0,5],smash:[0,0,4],thirst:[0,0,5]};
function westLayout(unit,x,y,h,now){
 const pack=root.RemnantWest;
 if(!pack)return;
 const i=pack.types.indexOf(unit.foeType||unit.species),n=pack.people.indexOf(unit.id);
 if(i<0&&n<0)return;
 const im=globalThis.RemnantTextures.get('world-texture-west-'+(n>=0?'station':'poses'));
 if(!im?.naturalWidth)return;
 const m=motion(unit,now),c=unit.fxCast,move=c?.skillId?.split('-').pop()||'attack';
 const phase=c?clamp((now-c.start-c.release)/Math.max(1,c.flight)):0;
 const active=!m.still&&['windup','attack','recover'].includes(m.state);
 const strike=westPoses[move]?.[i]||2;
 const pose=!active?0:m.state==='windup'?(move==='smash'?3:move==='fang'?4:move==='howl'?5:1):
  m.state==='attack'&&phase<.6&&move==='sweep'?2:strike;
 const bounds=n>=0?[0,404,720,1050,1418,1774]:westBounds[i];
 const col=n>=0?n:pose,left=bounds[col],w=bounds[col+1]-left;
 const centre=n>=0?[196,567,900,1242,1591][n]:westCenters[i][pose],scale=h/(n>=0?862:284);
 const rect=[left,n>=0?0:[0,291,590][i],w,n>=0?887:289];
 let wolf;
 if(i===0){
  const reach=active&&move==='fang'?Math.min(1,phase*1.1,Math.max(0,(c.start+c.duration-now)/220)):0;
  const span=Math.min(3,Math.hypot((c?.point?.x??unit.x)-unit.x,(c?.point?.y??unit.y)-unit.y)||0);
  wolf={x:x+m.facing*h*(-.31+reach*.72*span),y:y+h*(.17-.15*reach),unit:{
    id:'west-wolf',foeType:'wolf',hp:unit.hp,fxFacing:m.facing,walk:reach?reach*2:unit.walk,statuses:unit.statuses,
    fxCast:active?{...c,skillId:move==='howl'?'npc-wolf-howl':'npc-wolf-bite'}:null}};
 }
 return {im,m,rect,scale,centre,wolf};
}
function westDraw(g,unit,f,x,y,h,now,shadow){
 const {im,m,rect:[l,t,w,b],scale,centre,wolf}=f,k=im.naturalWidth/1774;
 if(shadow)actorShadow(g,unit,x,y,h);
 g.save();g.translate(x+m.offset*h/80,y+m.lift*h/80);g.scale(m.facing,1);
 g.rotate(m.lean);if(m.state==='down')g.globalAlpha*=.48;
 if(!m.still&&m.state==='idle'&&(unit.kind==='npc'||unit.npc))breathe(g,now,x,y);
 g.drawImage(im,l*k,t*k,w*k,b*k,(l-centre)*scale,-h,w*scale,b*scale);g.restore();
 if(wolf)draw(g,wolf.unit,wolf.x,wolf.y,h*.54,now);
 return true;
}
// Named exploration NPCs have six painted poses each. All poses in a row
// share one foot anchor and scale, including capes and handheld props.
// Tebacia street sprites use measured row boundaries and foot anchors.
const citizenRows=[0,313,627,941,1254];
const citizenSoles=[309,305,305,305,307,308,308,308,307,307,307,308,308,308,309,308];
const citizenBreath=[0,.009,.018,.023,.017,.007];
const npcIdleClips=new Map();
for(const [sheet,ids] of Object.entries({
 solgaard:['cedric','anderson','harrington','arch','von','remy','mickey','ulricht','coach-solgaard','godric'],
 bolspock:['ivan','ivan-wounded'],
 frontier:['coach-frontier','alaric','elise','garrick','oren','lukas'],
 mawles:['simon','isaac'],
 arragona:['yonnes','mustafa','tommo','petersen','hannah','kit','regan','orton','coach-arragona'],
 veyrath:['maren','justin'],
 coast:['mira','edrik'],
 west:['unerstall','yolanda','ginkel','patrick','fabian'],
 envoys:['signature-envoy','arena-envoy']
})){
 ids.forEach((id,row)=>{
  let seed=0;
  for(const c of id)seed=(seed*31+c.charCodeAt(0))%997;
  npcIdleClips.set(id,{sheet:'npc-idle-'+sheet,row,period:2350+seed,phase:seed/997});
 });
}
function npcIdleClip(unit){
 if(unit.id==='ivan'&&unit.wounded)return npcIdleClips.get('ivan-wounded');
 if(unit.arenaEnvoy)return npcIdleClips.get('arena-envoy');
 if(unit.envoy)return npcIdleClips.get('signature-envoy');
 const id=unit.id==='isaac-tomb'?'isaac':unit.id==='justin-sewer'?'justin':unit.id;
 return npcIdleClips.get(id);
}
function prepareNPCs(npcs){
 for(const npc of npcs||[]){
  if(npc.figure!=null)root.RemnantTextures.get('tebacia-citizens');
  const clip=npcIdleClip(npc);
  if(clip)root.RemnantTextures.get(clip.sheet);
 }
}
function drawNPCIdle(g,unit,x,y,height,now,shadow){
 if(unit.figure!=null){
  const im=root.RemnantTextures.get('tebacia-citizens');
  if(!im?.complete||!im.naturalWidth)return false;
  g.imageSmoothingQuality='medium';
  const i=unit.figure,row=i>>2,top=citizenRows[row],h=citizenRows[row+1]-top;
  const frame=reduced()?0:Math.floor(now/(386+i*7)+i+unit.x)%6;
  const rise=height*(1+citizenBreath[frame]),width=height*310/h;
  if(shadow){
   g.fillStyle='#24190c66';g.beginPath();g.ellipse(x,y,.37,.095,0,0,Math.PI*2);g.fill();
  }
  g.drawImage(im,2+(i%4)*313,top,310,h,x-width/2,y-rise*citizenSoles[i]/h+.016,width,rise);
  return true;
 }
 const clip=npcIdleClip(unit);
 if(!clip)return false;
 const im=root.RemnantTextures.get(clip.sheet);
 if(!im?.complete||!im.naturalWidth)return false;
 const frame=reduced()?0:Math.floor((now/clip.period+clip.phase)*6)%6;
 const scale=height/144;
 if(shadow&&unit.contactShadow){
  g.fillStyle='#24190c66';g.beginPath();g.ellipse(x,y,.37,.095,0,0,Math.PI*2);g.fill();
 }else if(shadow)actorShadow(g,unit,x,y,height);
 g.drawImage(im,frame*176,clip.row*160,176,160,x-88*scale,y-155*scale,176*scale,160*scale);
 return true;
}
function draw(g,unit,x,y,height,now=0,{collapse=null,shadow=true}={}){
 if(root.RemnantCoastFX?.has(unit))return root.RemnantCoastFX.draw(g,unit,x,y,height,now,motion(unit,now),shadow);
 if(unit.kind==='npc'&&drawNPCIdle(g,unit,x,y,height,now,shadow))return true;
 const west=westLayout(unit,x,y,height,now);if(west)return westDraw(g,unit,west,x,y,height,now,shadow);
 const f=spriteLayout(unit,x,y,height,now),{def,im,m,r,scale,flap,flying,dx,dy,dw,dh}=f;if(!im)return false;
 const [sx,atlasY,sw,sh]=r,recolored=def.filter?recoloredSprite(def,im):null;
 const source=recolored?.canvas||im,sy=atlasY-(recolored?.top||0);
 x+=f.groundX||0;y+=f.groundY||0;
 if(shadow&&unit.species==='soulHound'){
  g.save();g.globalAlpha*=unit.fxHoundExit?.expired&&m.fall?m.fall.opacity:1+m.lift/50;
  actorShadow(g,unit,x,y,height);g.restore();
 }else if(shadow)actorShadow(g,unit,x,y,height);
 if(m.state==='walk'&&!m.still&&!flying&&unit.foeType!=='riftEye'){g.save();g.globalAlpha*=.11;const dustX=x-(f.def.sheet==='sativa'||f.def.sheet==='wrathnar'&&f.def.index===4?-1:1)*m.facing*height*.1;g.fillStyle='#c3b597';g.beginPath();g.ellipse(dustX,y+1,height*.15*(1+Math.abs(m.step)),height*.04,0,0,TAU);g.fill();g.restore();}
 g.save();
 const lift=flying?height*(.12+.025*flap)*(1-(collapse??0)):0;
 g.translate(x+m.offset*height/80,y+m.lift*height/80-lift);g.scale(m.facing,1);
 if(collapse!==null){
  g.globalAlpha*=1-.22*collapse;
  g.scale(1,1-.58*collapse);
  g.rotate(-.65*collapse);
 }else if(m.fall){
  g.globalAlpha*=m.fall.opacity;
  g.scale(1,m.fall.depth);
  g.rotate(m.lean);
 }else{
  g.rotate(m.lean);
  g.scale(m.scaleX||1,m.scaleY||1);
  if(m.state==='down'){g.globalAlpha*=.33;g.scale(1,.55);}
 }
 const effect=m.state==='down'?'':m.flash?'brightness(1.65) saturate(.65)':unit.statuses?.freeze?'brightness(1.15) saturate(.5)':'';
 if(effect)g.filter=effect;
 g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
 // Subtle torso deformation preserves planted feet, while the authored poses carry the stride.
 if(unit.mirror&&shadow&&unit.classId){
  root.RemnantMirrorFX.draw(g,f,unit,now,height,layer=>{
   if(f.joints&&classBuffers())drawClassBody(layer,f);
   else layer.drawImage(source,sx,sy,sw,sh,dx,dy,dw,dh);
  });
 }else if(f.joints&&classBuffers())drawClassBody(g,f);
 else if(f.parts)drawParts(g,source,f);
 else if(f.mesh)drawMesh(g,source,f,sx,sy,sw,sh);
 else if(!m.still&&m.state==='idle'&&(unit.kind==='npc'||unit.npc)){
  breathe(g,now,x,y);
  g.drawImage(source,sx,sy,sw,sh,dx,dy,dw,dh);
 }
 else if(!m.rig&&def.frames===1&&!def.fixed&&!m.still&&m.state!=='down'){
  const strips=8;for(let i=0;i<strips;i++){const top=Math.floor(sh*i/strips),bottom=Math.floor(sh*(i+1)/strips),weight=Math.sin(i/strips*Math.PI),sway=(m.state==='walk'?m.step*1.2:Math.sin(now/850+(unit.x||0))*.35)*height/80*weight;g.drawImage(source,sx,sy+top,sw,bottom-top,dx+sway,dy+top*scale,dw,(bottom-top)*scale+.15*height/80);}
 }else g.drawImage(source,sx,sy,sw,sh,dx,dy,dw,dh);
 if(m.authored)root.RemnantClassMotion?.drawOverlay(g,unit,height,now,m);
 g.restore();return true;
}
function portraitHTML(unit={}){const row=CLASS_ROWS.indexOf(unit.classId);if(row<0)return '';const gender=unit.gender==='female'?'female':'male',index=row+(gender==='female'?6:0);return `<span class="actor-art actor-portrait class-portrait" data-actor-sheet="portraits" data-actor-id="${unit.classId}" data-portrait-gender="${gender}" data-portrait-index="${index}" aria-hidden="true" style="--portrait-x:${index%3*50}%;--portrait-y:${Math.floor(index/3)*100/3}%"></span>`;}
function npcPortrait(unit){
 if(unit.id==='maren')return root.RemnantVeyrath.portrait(unit);
 const id=['justin','justin-sewer'].includes(unit.id)?'ulricht':unit.id,esc=root.RemnantRules.escapeHTML;
 const render=(file,x,y,w,h,width,height,sheet)=>`<svg class="actor-art actor-portrait npc-portrait npc-square-portrait ${sheet==='arragonaportraits'?'arragona-portrait':sheet==='envoyportrait'?'envoy-portrait':''}" data-actor-sheet="${sheet}" data-actor-id="${esc(id||'npc')}" viewBox="${x} ${y} ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="assets/${file}" width="${width}" height="${height}"/></svg>`;
 if(id==='volta')return southPortrait(unit);
 if(id==='mira'||id==='edrik')return render('coast-portraits.webp',id==='mira'?2:258,2,252,252,512,256,'coast-portraits');
 if(id==='orton')return render('item-cooking.webp',1086,724,362,362,1448,1086,'cooking');
 if(unit.envoy||unit.arenaEnvoy)return render('actor-envoyportrait.webp',0,0,320,320,320,320,'envoyportrait');
 const village=ARRAGONA_NPCS.indexOf(id);
 if(village>=0)return render('actor-arragonaportraits.webp',village%4*252,Math.floor(village/4)*378,252,252,1008,756,'arragonaportraits');
 const index=NPC_PORTRAITS.indexOf(id==='coach-arragona'||id==='coach-tebacia'?'coach-solgaard':id);
 if(index>=0)return render('npc-portraits.webp',index%3*192,Math.floor(index/3)*192,192,192,576,1152,'npc-portraits');
 // Match the city sprite order, inset two pixels to avoid the adjacent portrait.
 if(unit.figure!=null){
  const i=unit.figure;
  return render('tebacia-portraits.webp',i%4*224+2,Math.floor(i/4)*224+2,220,220,896,896,'tebacia-portraits');
 }
 if(id==='godric')return render('actor-portraits.webp',0,313.5,418,313.5,1254,1254,'portraits');
 if(id==='isaac'||id==='isaac-tomb')return render('tomb-portraits.webp',512,256,256,256,1024,512,'tomb-portraits');
 return '';
}
function combatPortrait(unit={}){
 if(unit.valve)return '<svg class="actor-art actor-portrait" viewBox="0 0 256 256" aria-hidden="true"><image href="assets/arena-valve.webp" width="256" height="256"/></svg>';
 if(unit.coastShell||unit.beacon)return root.RemnantCoastFX.portrait(unit);if(unit.magnetAnchor)return '<svg class="actor-art actor-portrait" viewBox="512 256 256 256" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="assets/skill-zagreus-extra.webp" width="1024" height="512"/></svg>';
 const companion=unit.companionId;
 if(companion&&root.RemnantCompanions?.CATALOG[companion])return `<span class="actor-art actor-portrait companion-combat-portrait" data-actor-sheet="companion-portraits" data-actor-id="${companion}" aria-hidden="true"><span class="companion-summary-icon">${root.RemnantCompanions.portrait(companion)}</span></span>`;
 const npc=npcPortrait(unit);if(npc)return npc;
 const row=CLASS_ROWS.indexOf(unit.classId);
 if(row>=0){
  const index=row+(unit.gender==='female'?6:0),w=1254/3,h=1254/4;
  return `<svg class="actor-art actor-portrait combat-class-portrait" data-actor-sheet="portraits" data-actor-id="${unit.classId}" data-portrait-gender="${unit.gender==='female'?'female':'male'}" viewBox="${index%3*w+(w-h)/2} ${Math.floor(index/3)*h} ${h} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="assets/actor-portraits.webp" width="1254" height="1254"/>${unit.mirror?root.RemnantMirrorFX.portrait(index,w,h):''}</svg>`;
 }
 const portrait=html(unit);
 if(!portrait.includes('--actor-ratio:'))return portrait;
 const def=identity({...unit,fxRear:false}),{sheet,r}=crop(def),[x,y,w,h]=r,size=Math.min(w,h);
 return `<svg class="actor-art actor-portrait combat-fallback-portrait" data-actor-sheet="${def.sheet}" data-actor-id="${root.RemnantRules.escapeHTML(unit.foeType||unit.species||unit.id||'creature')}" viewBox="${w>h?x+w-size:x} ${y} ${size} ${size}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="assets/actor-${def.sheet}.webp" width="${sheet.width}" height="${sheet.height}"/></svg>`;
}
function html(unit={},full=false){
 if(unit.mirror&&!full&&CLASS_ROWS.includes(unit.classId))return combatPortrait(unit);
 if(unit.amber)return root.RemnantBossField.portrait();
 if(towerIndex(unit)!=null)return towerPortrait(unit);
 const south=southPortrait(unit);if(south)return south;
 const coast=root.RemnantCoastFX?.portrait(unit);if(coast)return coast;
 const west=root.RemnantWest?.portrait(unit);if(west)return west;
 if(!full){const type=unit.foeType||unit.species||unit.id;if(root.RemnantFactoryControl?.TYPES.includes(type))return root.RemnantFactoryControl.portrait(unit);if(root.RemnantFactoryDepths?.TYPES.includes(type))return root.RemnantFactoryDepths.portrait(unit);if(root.RemnantFactory?.TYPES.includes(type))return root.RemnantFactory.portrait(unit);if(root.RemnantVeyrath?.TYPES.includes(type))return root.RemnantVeyrath.portrait(unit);}
 if(!full){
  const npc=npcPortrait(unit);if(npc)return npc;
  if(unit.envoy||unit.arenaEnvoy)return '<span class="actor-art actor-portrait npc-portrait envoy-portrait" data-actor-sheet="envoyportrait" data-actor-id="signature-envoy" aria-hidden="true"></span>';
  const arragonaIndex=ARRAGONA_NPCS.indexOf(unit.id);
  if(arragonaIndex>=0)return `<span class="actor-art actor-portrait npc-portrait arragona-portrait" data-actor-id="${unit.id}" aria-hidden="true" style="background-position:${arragonaIndex%4*100/3}% ${Math.floor(arragonaIndex/4)*100}%"></span>`;
  const npcIndex=NPC_PORTRAITS.indexOf(unit.id==='coach-arragona'?'coach-solgaard':unit.id);
  if(npcIndex>=0)return `<span class="actor-art actor-portrait npc-portrait" data-actor-sheet="npc-portraits" data-actor-id="${unit.id}" aria-hidden="true" style="background-position:${npcIndex%3*50}% ${Math.floor(npcIndex/3)*20}%"></span>`;
  if(CLASS_ROWS.includes(unit.classId)&&['male','female'].includes(unit.gender))return portraitHTML(unit);
  const foeType=unit.foeType||unit.species;
  if(foeType==='soulHound')return '<span class="actor-art actor-portrait soul-hound-portrait" data-actor-sheet="soul-hound-portrait" data-actor-id="soulHound" aria-hidden="true"></span>';
  const portraitId=foeType||unit.id,tombIndex=tombActorIndex(portraitId);
  if(tombIndex>=0&&portraitId!=='tombChest')return `<span class="actor-art actor-portrait tomb-portrait" data-actor-sheet="tomb-portraits" data-actor-id="${portraitId}" aria-hidden="true" style="background-position:${tombIndex%4*100/3}% ${Math.floor(tombIndex/4)*100}%"></span>`;
  const valePortrait=VALE_ART.indexOf(portraitId);
  if(valePortrait>=0)return `<span class="actor-art actor-portrait vale-portrait" data-actor-sheet="valeportraits" data-actor-id="${portraitId}" aria-hidden="true" style="background-position:${valePortrait*50}% 50%"></span>`;
  const caveIndex=CAVE_PORTRAITS.indexOf(foeType==='littleScorpion'?'venomScorpion':foeType);
  if(caveIndex>=0)return `<span class="actor-art actor-portrait cave-portrait" data-actor-sheet="cave-portraits" data-actor-id="${foeType}" aria-hidden="true" style="background-position:${caveIndex%2*100}% ${Math.floor(caveIndex/2)*100}%"></span>`;
  const artId=REUSED_FOE_ART[foeType]||foeType,column=MAWLES_FOES.indexOf(artId);
  if(column>=0)return `<span class="actor-art actor-portrait art-mawles mawles-portrait" data-actor-sheet="mawles-portraits" data-actor-id="${foeType}" aria-hidden="true" style="background-position:${column*100/3}% 0%"></span>`;
  const index=FOE_PORTRAITS.indexOf(artId);
  if(index>=0)return `<span class="actor-art actor-portrait foe-portrait" data-actor-sheet="foe-portraits" data-actor-id="${foeType}" aria-hidden="true" style="background-position:${index%4*100/3}% ${Math.floor(index/4)*25}%"></span>`;
 }
 const def=identity({...unit,fxRear:false});
 // CSS cannot run withGreaves. Use the complete pose it uses for this idle frame.
 if(def.sheet==='fighter-female-front-idle')def.sheet='fighter-female-front-hit';
 const {sheet,r}=crop(def);let [x,y,w,h]=r;if(!full){const id=unit.foeType||unit.species,wide=['wolf','alpha','crocodile','krokk','leopard','greatBear','bearCub','soulHound'].includes(id),flying=['bat','racule'].includes(id);if(wide||flying||id==='bird'||id==='darktree'){const size=Math.min(w,h*(wide?.65:.62)),center=x+w*(wide?.76:id==='bird'?.72:.5);x=Math.max(r[0],Math.min(r[0]+r[2]-size,center-size/2));w=size;y+=h*(id==='alpha'?.12:wide?.3:flying?.28:id==='bird'?.05:.25);h*=wide?.65:.6;}else{const center=x+w*.48;w=Math.min(w,h*.52);x=center-w/2;h*=.41;y+=r[3]*.015;}}
 const position=(start,total,size)=>total===size?0:start/(total-size)*100;
 return `<span class="actor-art ${full?'actor-full':'actor-portrait'}" data-actor-sheet="${def.sheet}" data-actor-id="${unit.classId||unit.foeType||unit.species||unit.id||'guard'}" aria-hidden="true" style="${def.classBase?`background-image:url('assets/actor-${def.sheet}.webp');`:''}background-size:${sheet.width/w*100}% ${sheet.height/h*100}%;background-position:${position(x,sheet.width,w)}% ${position(y,sheet.height,h)}%;--actor-ratio:${w/h}"></span>`;
}
function fxTexture(g,index,x,y,size,alpha=1,angle=0){const im=texture('effects');if(!im)return false;const sheet=ATLAS.effects,r=sheet.rects[Math.max(0,Math.min(15,index))];g.save();g.translate(x,y);g.rotate(angle);g.globalAlpha*=clamp(alpha);g.drawImage(im,r[0],r[1],r[2],r[3],-size/2,-size/2,size,size);g.restore();return true;}
root.RemnantActors={prepareNPCs,breathe,ATLAS,CLASS_ROWS,NPC_INDEX,FOE_INDEX,MONSTER_RIGS,monsterRig,actionFor,identity,heightFor,motion,layout:spriteLayout,groundMetrics,actorShadow,indicator,hitTest,draw,html,combatPortrait,npcPortrait,portraitHTML,texture,fxTexture,reduced};
})(globalThis);
