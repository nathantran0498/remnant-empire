(function(root){
'use strict';
const ATLAS={"heroes": {"width": 1024, "height": 1536, "cols": 4, "rows": 6, "rects": [[64, 2, 122, 249, 0, 0, 256, 256], [316, 9, 137, 244, 256, 0, 256, 256], [565, 10, 134, 237, 512, 0, 256, 256], [792, 20, 223, 230, 768, 0, 256, 256], [56, 261, 150, 246, 0, 256, 256, 256], [305, 263, 148, 246, 256, 256, 256, 256], [567, 263, 149, 245, 512, 256, 256, 256], [789, 275, 193, 235, 768, 256, 256, 256], [67, 516, 124, 246, 0, 512, 256, 256], [308, 521, 154, 242, 256, 512, 256, 256], [567, 521, 155, 242, 512, 512, 256, 256], [786, 537, 229, 223, 768, 512, 256, 256], [53, 772, 159, 244, 0, 768, 256, 256], [295, 777, 172, 239, 256, 768, 256, 256], [568, 774, 158, 240, 512, 768, 256, 256], [782, 769, 231, 254, 768, 768, 256, 256], [57, 1026, 124, 245, 0, 1024, 256, 256], [308, 1031, 147, 244, 256, 1024, 256, 256], [569, 1030, 130, 243, 512, 1024, 256, 256], [786, 1040, 215, 235, 768, 1024, 256, 256], [51, 1286, 157, 245, 0, 1280, 256, 256], [302, 1290, 163, 241, 256, 1280, 256, 256], [560, 1290, 157, 239, 512, 1280, 256, 256], [778, 1300, 241, 231, 768, 1280, 256, 256]]}, "foes": {"width": 1263, "height": 1246, "cols": 4, "rows": 4, "rects": [[90, 128, 149, 117, 0, 0, 316, 312], [383, 99, 174, 150, 316, 0, 316, 312], [687, 138, 168, 103, 632, 0, 315, 312], [989, 99, 205, 145, 947, 0, 316, 312], [97, 437, 149, 87, 0, 312, 316, 311], [379, 395, 194, 153, 316, 312, 316, 311], [699, 431, 156, 111, 632, 312, 315, 311], [998, 396, 180, 162, 947, 312, 316, 311], [92, 689, 142, 153, 0, 623, 316, 311], [396, 668, 158, 176, 316, 623, 316, 311], [686, 674, 163, 169, 632, 623, 315, 311], [1015, 691, 154, 152, 947, 623, 316, 311], [108, 976, 108, 161, 0, 934, 316, 312], [393, 968, 147, 171, 316, 934, 316, 312], [707, 972, 125, 166, 632, 934, 315, 312], [995, 1007, 185, 122, 947, 934, 316, 312]]}, "npcs": {"width": 1774, "height": 887, "cols": 4, "rows": 2, "rects": [[118, 12, 202, 425, 0, 0, 444, 444], [564, 10, 196, 426, 444, 0, 443, 444], [1005, 10, 190, 424, 887, 0, 443, 444], [1404, 8, 242, 428, 1330, 0, 444, 444], [117, 451, 216, 431, 0, 444, 444, 443], [577, 451, 167, 431, 444, 444, 443, 443], [1000, 451, 194, 431, 887, 444, 443, 443], [1369, 514, 374, 357, 1330, 444, 444, 443]]}, "wildlife": {"width": 1254, "height": 1254, "cols": 4, "rows": 4, "rects": [[31, 65, 252, 223, 0, 0, 314, 314], [341, 66, 256, 226, 314, 0, 313, 314], [650, 67, 264, 225, 627, 0, 313, 314], [962, 65, 266, 236, 940, 0, 314, 314], [17, 394, 279, 193, 0, 314, 314, 313], [330, 388, 280, 205, 314, 314, 313, 313], [643, 388, 280, 206, 627, 314, 313, 313], [956, 384, 275, 222, 940, 314, 314, 313], [15, 717, 293, 145, 0, 627, 314, 313], [334, 646, 272, 204, 314, 627, 313, 313], [644, 738, 286, 187, 627, 627, 313, 313], [963, 721, 259, 148, 940, 627, 314, 313], [29, 1014, 247, 210, 0, 940, 314, 314], [336, 998, 254, 223, 314, 940, 313, 314], [644, 989, 260, 235, 627, 940, 313, 314], [951, 968, 285, 256, 940, 940, 314, 314]]}, "effects": {"width": 1263, "height": 1245, "cols": 4, "rows": 4, "rects": [[100, 147, 94, 100, 0, 0, 316, 311], [349, 78, 283, 196, 316, 0, 316, 311], [632, 23, 296, 284, 632, 0, 315, 311], [970, 38, 240, 226, 947, 0, 316, 311], [82, 427, 113, 113, 0, 311, 316, 311], [318, 376, 314, 196, 316, 311, 316, 311], [632, 341, 287, 257, 632, 311, 315, 311], [965, 340, 265, 242, 947, 311, 316, 311], [71, 710, 245, 117, 0, 622, 316, 312], [316, 641, 316, 240, 316, 622, 316, 312], [632, 632, 299, 254, 632, 622, 315, 312], [1030, 641, 181, 293, 947, 622, 316, 312], [17, 938, 272, 263, 0, 934, 316, 311], [322, 935, 278, 256, 316, 934, 316, 311], [654, 939, 250, 241, 632, 934, 315, 311], [961, 934, 253, 263, 947, 934, 316, 311]]}, "rear": {"width": 1024, "height": 1536, "cols": 4, "rows": 6, "rects": [[73, 12, 149, 241, 0, 0, 256, 256], [319, 13, 140, 241, 256, 0, 256, 256], [579, 13, 154, 238, 512, 0, 256, 256], [783, 16, 229, 234, 768, 0, 256, 256], [56, 266, 163, 242, 0, 256, 256, 256], [308, 267, 155, 245, 256, 256, 256, 256], [564, 268, 159, 240, 512, 256, 256, 256], [768, 275, 244, 236, 768, 256, 256, 256], [53, 521, 141, 241, 0, 512, 256, 256], [300, 522, 151, 244, 256, 512, 256, 256], [538, 523, 230, 238, 512, 512, 256, 256], [768, 537, 245, 231, 768, 512, 256, 256], [51, 777, 151, 239, 0, 768, 256, 256], [291, 778, 164, 241, 256, 768, 256, 256], [553, 781, 156, 238, 512, 768, 256, 256], [770, 768, 225, 250, 768, 768, 256, 256], [63, 1029, 146, 243, 0, 1024, 256, 256], [304, 1032, 168, 244, 256, 1024, 256, 256], [561, 1032, 207, 244, 512, 1024, 256, 256], [768, 1037, 233, 237, 768, 1024, 256, 256], [43, 1290, 154, 235, 0, 1280, 256, 256], [287, 1291, 173, 236, 256, 1280, 256, 256], [546, 1292, 222, 236, 512, 1280, 256, 256], [768, 1295, 239, 232, 768, 1280, 256, 256]]}, "hostiles": {"width": 1263, "height": 1246, "cols": 4, "rows": 6, "rects": [[90, 38, 142, 165, 0, 0, 316, 220], [402, 38, 145, 170, 316, 0, 316, 220], [711, 41, 120, 170, 632, 0, 315, 220], [1003, 51, 214, 160, 947, 0, 316, 220], [82, 245, 160, 171, 0, 220, 316, 210], [393, 245, 164, 171, 316, 220, 316, 210], [706, 245, 154, 176, 632, 220, 315, 210], [1001, 229, 196, 191, 947, 220, 316, 210], [79, 439, 171, 184, 0, 430, 316, 199], [395, 443, 161, 183, 316, 430, 316, 199], [698, 443, 154, 183, 632, 430, 315, 199], [980, 445, 219, 181, 947, 430, 316, 199], [83, 650, 163, 170, 0, 629, 316, 204], [395, 649, 161, 170, 316, 629, 316, 204], [723, 653, 135, 168, 632, 629, 315, 204], [1003, 631, 160, 196, 947, 629, 316, 204], [92, 841, 129, 176, 0, 833, 316, 197], [401, 840, 134, 177, 316, 833, 316, 197], [714, 839, 120, 180, 632, 833, 315, 197], [989, 850, 228, 167, 947, 833, 316, 197], [82, 1043, 146, 174, 0, 1030, 316, 216], [392, 1041, 147, 177, 316, 1030, 316, 216], [710, 1045, 139, 173, 632, 1030, 315, 216], [985, 1041, 198, 176, 947, 1030, 316, 216]]}};
ATLAS.frontier={"width":1024,"height":1536,"cols":4,"rows":6,"rects":[[46,7,161,246,0,0,256,256],[304,7,158,246,256,0,256,256],[565,7,145,244,512,0,256,256],[791,15,209,239,768,0,256,256],[43,261,167,251,0,256,256,256],[309,263,153,249,256,256,256,256],[563,262,144,250,512,256,256,256],[802,257,208,255,768,256,256,256],[43,512,172,256,0,512,256,256],[322,512,139,256,256,512,256,256],[568,512,152,256,512,512,256,256],[790,512,226,256,768,512,256,256],[6,768,233,256,0,768,256,256],[263,768,235,256,256,768,256,256],[527,768,241,256,512,768,256,256],[768,768,246,256,768,768,256,256],[7,1024,235,256,0,1024,256,256],[265,1024,235,256,256,1024,256,256],[525,1024,243,256,512,1024,256,256],[768,1024,252,256,768,1024,256,256],[32,1358,183,162,0,1280,256,256],[284,1359,178,162,256,1280,256,256],[547,1357,162,163,512,1280,256,256],[776,1360,230,147,768,1280,256,256]]};
ATLAS.samaira={"width":1265,"height":1243,"cols":4,"rows":4,"rects":[[80,15,151,282,0,0,316,311],[374,14,165,284,316,0,316,311],[692,15,164,282,632,0,317,311],[961,24,278,272,949,0,316,311],[88,318,200,304,0,311,316,311],[373,318,232,304,316,311,316,311],[684,320,212,302,632,311,317,311],[951,327,293,295,949,311,316,311],[51,622,196,310,0,622,316,310],[354,622,208,310,316,622,316,310],[674,622,176,310,632,622,317,310],[959,622,290,310,949,622,316,310],[49,932,202,273,0,932,316,311],[344,932,204,277,316,932,316,311],[676,932,273,277,632,932,317,311],[949,932,296,277,949,932,316,311]]};
ATLAS.sativa={"width":1536,"height":1024,"cols":4,"rows":2,"rects":[[84,13,248,466,0,0,384,512],[465,14,247,458,384,0,384,512],[839,14,313,469,768,0,384,512],[1152,4,338,508,1152,0,384,512],[67,524,248,473,0,512,384,512],[413,526,271,471,384,512,384,512],[788,525,364,472,768,512,384,512],[1152,512,340,486,1152,512,384,512]]};
ATLAS.zagreus={"width":1774,"height":887,"cols":4,"rows":2,"rects":[[75,8,259,413,0,0,444,444],[473,10,286,409,444,0,443,444],[916,10,414,409,887,0,443,444],[1330,18,430,400,1330,0,444,444],[62,453,316,408,0,444,444,443],[478,453,332,408,444,444,443,443],[926,454,404,407,887,444,443,443],[1330,464,430,396,1330,444,444,443]]};
ATLAS.robin={"width":1774,"height":887,"cols":4,"rows":2,"rects":[[61,10,259,422,0,0,444,444],[511,10,292,420,444,0,443,444],[962,10,295,420,887,0,443,444],[1340,24,422,406,1330,0,444,444],[63,451,267,423,0,444,444,443],[498,451,293,423,444,444,443,443],[948,450,382,424,887,444,443,443],[1330,465,432,405,1330,444,444,443]]};
ATLAS.wrathnar={"width":1774,"height":887,"cols":4,"rows":2,"rects":[[56,11,317,418,0,0,444,444],[494,11,323,418,444,0,443,444],[934,10,329,418,887,0,443,444],[1345,57,421,369,1330,0,444,444],[73,453,295,417,0,444,444,443],[519,454,287,419,444,444,443,443],[965,456,308,417,887,444,443,443],[1357,451,377,419,1330,444,444,443]]};
ATLAS.coach={"width":1774,"height":887,"cols":2,"rows":1,"rects":[[229,4,458,880,0,0,887,887],[1118,5,423,878,887,0,887,887]]};
ATLAS.female={"width":1024,"height":1536,"cols":4,"rows":6,"rects":[[53,5,133,243,0,0,256,256],[308,4,139,245,256,0,256,256],[567,5,142,242,512,0,256,256],[788,12,224,233,768,0,256,256],[47,258,154,247,0,256,256,256],[307,260,149,246,256,256,256,256],[561,260,147,247,512,256,256,256],[789,256,219,248,768,256,256,256],[63,517,137,243,0,512,256,256],[309,517,150,240,256,512,256,256],[580,517,135,243,512,512,256,256],[784,538,232,230,768,512,256,256],[52,770,155,246,0,768,256,256],[304,770,166,246,256,768,256,256],[570,771,148,246,512,768,256,256],[788,768,204,249,768,768,256,256],[70,1026,126,247,0,1024,256,256],[319,1027,130,247,256,1024,256,256],[584,1028,121,246,512,1024,256,256],[788,1036,222,241,768,1024,256,256],[61,1286,126,243,0,1280,256,256],[307,1289,138,241,256,1280,256,256],[573,1290,130,239,512,1280,256,256],[787,1285,228,243,768,1280,256,256]]};
ATLAS.femalerear={"width":1024,"height":1536,"cols":4,"rows":6,"rects":[[74,8,137,239,0,0,256,256],[324,8,142,235,256,0,256,256],[588,8,118,239,512,0,256,256],[804,8,207,239,768,0,256,256],[59,263,156,240,0,256,256,256],[310,263,160,241,256,256,256,256],[569,263,152,240,512,256,256,256],[810,263,199,240,768,256,256,256],[59,520,132,240,0,512,256,256],[315,523,131,238,256,512,256,256],[577,522,122,238,512,512,256,256],[789,532,222,236,768,512,256,256],[54,777,157,240,0,768,256,256],[311,781,154,236,256,768,256,256],[567,780,147,237,512,768,256,256],[796,768,186,249,768,768,256,256],[70,1032,125,239,0,1024,256,256],[336,1034,114,240,256,1024,256,256],[590,1033,107,240,512,1024,256,256],[797,1030,211,245,768,1024,256,256],[70,1288,128,239,0,1280,256,256],[325,1289,125,238,256,1280,256,256],[578,1289,126,239,512,1280,256,256],[794,1286,216,241,768,1280,256,256]]};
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
const reduced=()=>!!root.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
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
const RIG_PACE={runner:1.45,houndBrute:1.05,crawler:1.1,flyer:1.1,bird:1.65,heavy:.9,ape:1.25,serpent:.9,spider:1.5,scorpion:1.15,crab:1.35,plant:.7,caster:1,archer:1.1,fighter:1.1,heavyFighter:.95,duelist:1.35,brawler:1,mummyKing:.8,mummy:.7};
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
 const rig=monsterRig(unit);if(!rig)return m;if(m.still||['down','frozen'].includes(m.state))return {...m,rig,scaleX:1,scaleY:1};
 const moving=!!unit.walk&&!unit.fxForcedMove,pace=RIG_PACE[rig],phase=(unit.fxStride||unit.walk||0)*pace*TAU;
 const start=Number.isFinite(unit.fxMoveStart)?smooth((now-unit.fxMoveStart)/120):1;
 const fade=Number.isFinite(unit.fxMoveStop)?(unit.fxMoveStopGait??1)*(1-smooth((now-unit.fxMoveStop)/140)):0;
 const gait=moving?start:fade,breathe=Math.sin(now/850+(unit.x||0)*.7),step=Math.sin(phase);
 Object.assign(m,{rig,gait,phase,step,scaleX:1,scaleY:1,windup:0,strike:0,recover:0,action:unit.fxCast?.action||actionFor(unit,{},unit.fxCast)});
 // The rig supplies continuous in-between poses instead of snapping four atlas
 // frames. Authored attack poses remain available for the player and companions.
 m.frame=0;m.offset=0;m.lean=0;m.lift=-(unit.fxLeapHeight||0);
 const low=['crawler','serpent','spider','scorpion','crab'].includes(rig),weight=['heavy','heavyFighter','mummyKing','houndBrute'].includes(rig)?1.35:1;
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
function identity(unit={}){const classModel=root.RemnantClassMotion?.forUnit(unit);if(classModel?.pack.replaceBase)return {sheet:classModel.model.views[classModel.view].clips.idle.sheet,index:0,frames:6};if(unit.companionId==='anastasia'||unit.classId==='Anastasia')return {sheet:'anastasia',index:unit.fxRear?4:0,frames:4};if(unit.companionId==='cynthia'||unit.classId==='Cynthia')return {sheet:'cynthia',index:unit.fxRear?4:0,frames:4};if(unit.companionId==='fleurdelys'||unit.classId==='Fleurdelys')return {sheet:'fleurdelys',index:unit.fxRear?4:0,frames:4};if(unit.companionId==='bruno'||unit.classId==='Bruno')return {sheet:'bruno',index:unit.fxRear?4:0,frames:4};
 if(unit.companionId==='carlia'||unit.classId==='Carlia')return {sheet:'carlia',index:unit.fxRear?4:0,frames:4};
 if(unit.companionId==='wrathnar'||unit.classId==='Wrathnar')return {sheet:'wrathnar',index:unit.fxRear?4:0,frames:4};
 if(unit.companionId==='robin'||unit.classId==='Robin')return {sheet:'robin',index:unit.fxRear?4:0,frames:4};
 if(unit.companionId==='zagreus'||unit.classId==='Zagreus')return {sheet:'zagreus',index:unit.fxRear?4:0,frames:4};
 if(unit.companionId==='sativa'||unit.classId==='Sativa')return {sheet:'sativa',index:unit.fxRear?4:0,frames:4};
 if(unit.companionId==='samaira'||unit.classId==='Samaira')return {sheet:'samaira',index:unit.fxRear?4:0,frames:4};if(unit.species==='soulHound')return {sheet:'samaira',index:unit.fxRear?12:8,frames:4,baseline:unit.fxRear?274:258};
 if(unit.classId&&CLASS_ROWS.includes(unit.classId))return {sheet:unit.gender==='female'?(unit.fxRear?'femalerear':'female'):(unit.fxRear?'rear':'heroes'),index:CLASS_ROWS.indexOf(unit.classId)*4,frames:4};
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
  if(unit.actorClass&&CLASS_ROWS.includes(unit.actorClass))return {sheet:'heroes',index:CLASS_ROWS.indexOf(unit.actorClass)*4,frames:4};if(unit.id==='oren')return {sheet:'npcs',index:6,frames:1};if(unit.id==='coach-solgaard'||unit.id==='coach-frontier'||unit.id==='coach-arragona')return {sheet:'coach',index:unit.id==='coach-frontier'?1:0,frames:1};if(unit.id==='anderson')return {sheet:'foes',index:14,frames:1};if(unit.id==='ivan'&&!unit.wounded)return {sheet:'heroes',index:4,frames:4};const key=unit.id==='von'?'von-schwarzer':unit.id;return {sheet:'npcs',index:NPC_INDEX[key]??2,frames:1};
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
function heightFor(unit={}){if(unit.magnetAnchor)return .6;const id=unit.foeType||unit.species||unit.archetype;if(id==='mutantSpider')return .85;if(id==='failedSubject')return 1.08;if(id==='bronzeAutomaton')return 1.12;if(id==='transcendentMachine')return 1.65;if(id==='mutantHound')return .8;if(id==='primordialMachine')return 1.13;if(id==='electricPython')return .92;if(id==='scrapMachine')return 1.3;if(id==='hydraulicMachine')return 1.1;if(id==='madMachine')return 1.3;if(id==='arcaneMachine')return 1.12;if(id==='ironBoar')return .75;if(id==='ashVulture')return 1.1;if(id==='vaulden')return 1.18;if(id==='waterEffigy')return 1.15;if(id==='soulHound')return 1.4;if(unit.classId||unit.kind==='npc')return unit.id==='ivan'&&unit.wounded?.68:({kit:.71,regan:.78,mustafa:1.11})[unit.id]||1;return ({shadowLeopard:.7,blackWolf:.69,mutantCrab:.96,stormRaptor:1.14,greatScorpion:1.57,littleScorpion:.77,tattankhamun:1.31,tombMummy:.85,tombBrawler:1.05,flowerchomper:1.03,silverlion:.85,monkey:.94,caveApe:.96,caveBear:.9,venomCobra:.92,venomSpider:.9,venomScorpion:1.09,leopard:.68,greatBear:1.55,bearCub:.6,wolf:.65,alpha:1.04,crocodile:.59,krokk:1.05,bat:.75,racule:1.18,bird:.67,darktree:1.22})[id]||1;}
// Pure presentation state: combat values and RNG are never changed by the renderer.
function motion(unit={},now=0){
 const still=reduced(),cast=unit.fxCast,elapsed=cast?now-cast.start:-1,castActive=!!cast&&elapsed>=0&&elapsed<cast.duration,hit=Number.isFinite(unit.hit)?now-unit.hit:Infinity,dodge=Number.isFinite(unit.fxDodge)?now-unit.fxDodge:Infinity;
 const frozen=!!(unit.statuses?.freeze||unit.statuses?.stun),walking=!!unit.walk&&!frozen&&!still,phase=still?0:(unit.fxStride||unit.walk||0),step=walking?Math.sin(phase*TAU):0;
 let frame=walking?[0,1,0,2][Math.floor(((phase%1+1)%1)*4)]:0,lean=0,offset=0,lift=0,state=walking?'walk':'idle';
 if(castActive&&!frozen){const release=cast.release??cast.duration*.3,flight=cast.flight??cast.duration*.5;state=elapsed<release?'windup':elapsed<release+flight?'attack':'recover';frame=state==='windup'?0:3;if(!still){const p=state==='windup'?elapsed/Math.max(1,release):state==='attack'?clamp((elapsed-release)/Math.max(1,flight)):1-clamp((elapsed-release-flight)/Math.max(1,cast.duration-release-flight));lean=state==='windup'?-.035*Math.sin(p*Math.PI/2):.055*Math.sin(p*Math.PI);offset=state==='windup'?-2*p:4*Math.sin(p*Math.PI);}}
 if(hit>=0&&hit<240&&!castActive){state='hit';if(!still){lean=-.07*Math.sin(hit/240*Math.PI);offset=-3*Math.sin(hit/240*Math.PI);}}
 if(dodge>=0&&dodge<280){state='dodge';if(!still){lean=-.1*Math.sin(dodge/280*Math.PI);offset=-8*Math.sin(dodge/280*Math.PI);}}
 if(unit.hp<=0){state='down';frame=0;lean=still?-.9:-1.1*clamp(hit/380);offset=0;}
 if(frozen&&unit.hp>0){frame=0;lean=0;offset=0;state='frozen';}
 if(!still&&state==='idle')lift=Math.sin(now/650+(unit.x||0))*.35;
 lift-=unit.fxLeapHeight||0;return creatureMotion(unit,now,{state,frame,lean,offset,lift,step,facing:Number.isFinite(unit.fxFacing)?(unit.fxFacing<0?-1:1):unit.team==='enemy'?-1:1,still,flash:hit>=0&&hit<100},castActive,elapsed);
}
function texture(sheet){const im=root.document?.getElementById('actor-texture-'+sheet);return im?.complete&&im.naturalWidth>0?im:null;}
function crop(def,frame=0){const sheet=ATLAS[def.sheet],index=def.index+(def.frames>1?Math.max(0,Math.min(def.frames-1,Math.floor(frame))):0),r=sheet.rects[index];return {sheet,r,index};}
function shadow(g,x,y,width,height,alpha=.55){g.save();g.globalAlpha*=alpha;g.fillStyle='#071211';g.beginPath();g.ellipse(x,y,width,height,0,0,TAU);g.fill();g.restore();}
function groundMetrics(unit={},height=80){const id=unit.foeType||unit.species,wide=['wolf','alpha','crocodile','krokk','leopard','greatBear','bearCub','caveBear','venomCobra','venomSpider','venomScorpion','silverlion','mutantCrab','greatScorpion','littleScorpion','shadowLeopard','blackWolf','ironBoar'].includes(id),flying=FLYING_FOES.includes(id);return {rx:height*(id==='soulHound'?.34:wide?.48:flying?.38:.27),ry:height*(id==='soulHound'?.14:wide?.17:.13),contact:height*(id==='soulHound'?.2:wide?.32:.16),opacity:flying?.18:unit.hp<=0?.18:.4,cast:height*(flying?.2:.42),flying};}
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
 const flap=Math.sin(now/125),humanoid=['fighter','heavyFighter','duelist','brawler','caster','archer','mummy','mummyKing','houndBrute'].includes(rig);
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
   if(rig==='houndBrute'){
    // Upright plush brute: alternating planted feet, counter-swinging heavy arms,
    // then a shoulder-led claw sweep rather than the quadruped's jaw lunge.
    ox-=side*arm*Math.sin(phase)*.025*gait;oy+=upper*Math.abs(Math.sin(phase))*.01*gait;
    ox+=arm*(side>0?-.055*w+.09*s:.025*w-.035*s);oy+=arm*(-.04*w+.045*s);
    ox+=upper*(-.015*w+.025*s);oy+=upper*(.02*w-.015*s);
   }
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
function spriteLayout(unit,x,y,height,now=0){
 let def=identity(unit),im=texture(def.sheet);
 const m=motion(unit,now),authored=root.RemnantClassMotion?.sample(unit,now,m)||root.RemnantForestMotion?.sample(unit,now,m);
 if(authored&&texture(authored.sheet)){
  def={sheet:authored.sheet,index:0,frames:authored.frames||36};im=texture(def.sheet);
  Object.assign(m,{authored:true,clip:authored.name,frame:authored.frame,scaleX:1,scaleY:1,lift:-(unit.fxLeapHeight||0)});
  if(!['hit','dodge','down'].includes(m.state)||authored.classId&&m.state==='hit'){m.lean=0;m.offset=0;}
 }
 if(!m.rig&&['bat','racule'].includes(unit.foeType||unit.species)&&m.state==='idle'&&!m.still&&def.frames>1)m.frame=[0,1,0,2][Math.floor(now/135)%4];if(unit.companionId==='samaira'&&unit.fxRanged&&m.frame===3){def.index=4;}const {sheet,r}=crop(def,m.frame),[sx,sy,sw,sh,tx,ty,tw,th]=r;
 const {baseline,bodyHeight}=metrics(def),scale=height/bodyHeight;
 const flying=FLYING_FOES.includes(unit.foeType||unit.species),flap=flying&&!m.still&&!['down','frozen'].includes(m.state)?Math.sin(now/135):0;
 const f={def,im,m,sheet,r,scale,baseline,flap,flying,dx:(sx-tx-tw/2)*scale,dy:(sy-ty-baseline)*scale,dw:sw*scale,dh:sh*scale};
 // A commanded hound leap moves its ground projection and shadow together.
 // The vertical arc is separate and ends exactly at the planted paw anchor.
 const leap=unit.species==='soulHound'?unit.samairaMotion:unit.wrathMotion||unit.zagMotion;
 if(leap&&now>=leap.start&&now<leap.start+leap.duration&&!m.still&&unit.hp>0){const t=clamp((now-leap.start)/Math.max(1,leap.duration)),worldScale=height/(80*heightFor(unit))*60;f.groundX=(leap.from.x-leap.to.x)*(1-t)*worldScale;f.groundY=(leap.from.y-leap.to.y)*(1-t)*worldScale;m.offset=0;m.lean=0;if(!unit.zagMotion)m.lift-=Math.sin(t*Math.PI)*height*.4*80/height;}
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
function spriteAlpha(im){let data=alphaCache.get(im);if(data)return data;try{const canvas=root.document.createElement('canvas');canvas.width=im.naturalWidth;canvas.height=im.naturalHeight;const g=canvas.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0);data={width:canvas.width,pixels:g.getImageData(0,0,canvas.width,canvas.height).data};alphaCache.set(im,data);return data;}catch{return null;}}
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
function hitTest(unit,px,py,x,y,height,now=0){if(unit.magnetAnchor)return unit.hp>0&&Math.abs(px-x)<=20&&py>=y-50&&py<=y+3;
 const f=spriteLayout(unit,x,y,height,now),{m,r,scale,flying,flap,dx,dy,dw,dh}=f;
 let u=(px-x-(f.groundX||0)-m.offset*height/80)*m.facing,v=py-y-(f.groundY||0)-m.lift*height/80+(flying?height*(.12+.025*flap):0);
 const c=Math.cos(m.lean),s=Math.sin(m.lean),lx=(u*c+v*s)/(m.scaleX||1),ly=(-u*s+v*c)/((m.state==='down'?.55:1)*(m.scaleY||1));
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
function draw(g,unit,x,y,height,now=0,{collapse=null}={}){
 const f=spriteLayout(unit,x,y,height,now),{def,im,m,r,scale,flap,flying,dx,dy,dw,dh}=f;if(!im)return false;
 const [sx,atlasY,sw,sh]=r,recolored=def.filter?recoloredSprite(def,im):null;
 const source=recolored?.canvas||im,sy=atlasY-(recolored?.top||0);
 x+=f.groundX||0;y+=f.groundY||0;actorShadow(g,unit,x,y,height);
 if(m.state==='walk'&&!m.still&&!flying){g.save();g.globalAlpha*=.11;const dustX=x-m.facing*height*.1;g.fillStyle='#c3b597';g.beginPath();g.ellipse(dustX,y+1,height*.15*(1+Math.abs(m.step)),height*.04,0,0,TAU);g.fill();g.restore();}
 g.save();
 const lift=flying?height*(.12+.025*flap)*(1-(collapse??0)):0;
 g.translate(x+m.offset*height/80,y+m.lift*height/80-lift);g.scale(m.facing,1);
 if(collapse!==null){
  g.globalAlpha*=1-.22*collapse;
  g.scale(1,1-.58*collapse);
  g.rotate(-.65*collapse);
 }else{
  g.rotate(m.lean);
  g.scale(m.scaleX||1,m.scaleY||1);
  if(m.state==='down'){g.globalAlpha*=.33;g.scale(1,.55);}
 }
 const effect=m.state==='down'?'':m.flash?'brightness(1.65) saturate(.65)':unit.statuses?.freeze?'brightness(1.15) saturate(.5)':'';
 if(effect)g.filter=effect;
 g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
 // Subtle torso deformation preserves planted feet, while the authored poses carry the stride.
 if(f.mesh)drawMesh(g,source,f,sx,sy,sw,sh);
 else if(!m.rig&&def.frames===1&&!def.fixed&&!m.still&&m.state!=='down'){
  const strips=8;for(let i=0;i<strips;i++){const top=Math.floor(sh*i/strips),bottom=Math.floor(sh*(i+1)/strips),weight=Math.sin(i/strips*Math.PI),sway=(m.state==='walk'?m.step*1.2:Math.sin(now/850+(unit.x||0))*.35)*height/80*weight;g.drawImage(source,sx,sy+top,sw,bottom-top,dx+sway,dy+top*scale,dw,(bottom-top)*scale+.15*height/80);}
 }else g.drawImage(source,sx,sy,sw,sh,dx,dy,dw,dh);
 if(m.authored)root.RemnantClassMotion?.drawOverlay(g,unit,height,now,m);
 g.restore();return true;
}
function portraitHTML(unit={}){const row=CLASS_ROWS.indexOf(unit.classId);if(row<0)return '';const gender=unit.gender==='female'?'female':'male',index=row+(gender==='female'?6:0);return `<span class="actor-art actor-portrait class-portrait" data-actor-sheet="portraits" data-actor-id="${unit.classId}" data-portrait-gender="${gender}" data-portrait-index="${index}" aria-hidden="true" style="--portrait-x:${index%3*50}%;--portrait-y:${Math.floor(index/3)*100/3}%"></span>`;}
function npcPortrait(unit){
 if(unit.id==='maren')return root.RemnantVeyrath.portrait(unit);
 const id=unit.id,esc=root.RemnantRules.escapeHTML;
 const render=(file,x,y,w,h,width,height,sheet)=>`<svg class="actor-art actor-portrait npc-portrait npc-square-portrait ${sheet==='arragonaportraits'?'arragona-portrait':sheet==='envoyportrait'?'envoy-portrait':''}" data-actor-sheet="${sheet}" data-actor-id="${esc(id||'npc')}" viewBox="${x} ${y} ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="assets/${file}" width="${width}" height="${height}"/></svg>`;
 if(id==='orton')return render('item-cooking.webp',1086,724,362,362,1448,1086,'cooking');
 if(unit.envoy||unit.arenaEnvoy)return render('actor-envoyportrait.webp',0,0,320,320,320,320,'envoyportrait');
 const village=ARRAGONA_NPCS.indexOf(id);
 if(village>=0)return render('actor-arragonaportraits.webp',village%4*252,Math.floor(village/4)*378,252,252,1008,756,'arragonaportraits');
 const index=NPC_PORTRAITS.indexOf(id==='coach-arragona'?'coach-solgaard':id);
 if(index>=0)return render('npc-portraits.webp',index%3*192,Math.floor(index/3)*192,192,192,576,1152,'npc-portraits');
 if(id==='godric')return render('actor-portraits.webp',0,313.5,418,313.5,1254,1254,'portraits');
 if(id==='isaac'||id==='isaac-tomb')return render('tomb-portraits.webp',512,256,256,256,1024,512,'tomb-portraits');
 return '';
}
function combatPortrait(unit={}){if(unit.magnetAnchor)return '<svg class="actor-art actor-portrait" viewBox="512 256 256 256" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="assets/skill-zagreus-extra.webp" width="1024" height="512"/></svg>';
 const companion=unit.companionId;
 if(companion&&root.RemnantCompanions?.CATALOG[companion])return `<span class="actor-art actor-portrait companion-combat-portrait" data-actor-sheet="companion-portraits" data-actor-id="${companion}" aria-hidden="true"><span class="companion-summary-icon">${root.RemnantCompanions.portrait(companion)}</span></span>`;
 const npc=npcPortrait(unit);if(npc)return npc;
 const row=CLASS_ROWS.indexOf(unit.classId);
 if(row>=0){
  const index=row+(unit.gender==='female'?6:0),w=1254/3,h=1254/4;
  return `<svg class="actor-art actor-portrait combat-class-portrait" data-actor-sheet="portraits" data-actor-id="${unit.classId}" data-portrait-gender="${unit.gender==='female'?'female':'male'}" viewBox="${index%3*w+(w-h)/2} ${Math.floor(index/3)*h} ${h} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="assets/actor-portraits.webp" width="1254" height="1254"/></svg>`;
 }
 const portrait=html(unit);
 if(!portrait.includes('--actor-ratio:'))return portrait;
 const def=identity({...unit,fxRear:false}),{sheet,r}=crop(def),[x,y,w,h]=r,size=Math.min(w,h);
 return `<svg class="actor-art actor-portrait combat-fallback-portrait" data-actor-sheet="${def.sheet}" data-actor-id="${root.RemnantRules.escapeHTML(unit.foeType||unit.species||unit.id||'creature')}" viewBox="${w>h?x+w-size:x} ${y} ${size} ${size}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="assets/actor-${def.sheet}.webp" width="${sheet.width}" height="${sheet.height}"/></svg>`;
}
function html(unit={},full=false){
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
 const def=identity({...unit,fxRear:false}),{sheet,r}=crop(def);let [x,y,w,h]=r;if(!full){const id=unit.foeType||unit.species,wide=['wolf','alpha','crocodile','krokk','leopard','greatBear','bearCub','soulHound'].includes(id),flying=['bat','racule'].includes(id);if(wide||flying||id==='bird'||id==='darktree'){const size=Math.min(w,h*(wide?.65:.62)),center=x+w*(wide?.76:id==='bird'?.72:.5);x=Math.max(r[0],Math.min(r[0]+r[2]-size,center-size/2));w=size;y+=h*(id==='alpha'?.12:wide?.3:flying?.28:id==='bird'?.05:.25);h*=wide?.65:.6;}else{const center=x+w*.48;w=Math.min(w,h*.52);x=center-w/2;h*=.41;y+=r[3]*.015;}}
 const position=(start,total,size)=>total===size?0:start/(total-size)*100;
 return `<span class="actor-art ${full?'actor-full':'actor-portrait'}" data-actor-sheet="${def.sheet}" data-actor-id="${unit.classId||unit.foeType||unit.species||unit.id||'guard'}" aria-hidden="true" style="background-size:${sheet.width/w*100}% ${sheet.height/h*100}%;background-position:${position(x,sheet.width,w)}% ${position(y,sheet.height,h)}%;--actor-ratio:${w/h}"></span>`;
}
function fxTexture(g,index,x,y,size,alpha=1,angle=0){const im=texture('effects');if(!im)return false;const sheet=ATLAS.effects,r=sheet.rects[Math.max(0,Math.min(15,index))];g.save();g.translate(x,y);g.rotate(angle);g.globalAlpha*=clamp(alpha);g.drawImage(im,r[0],r[1],r[2],r[3],-size/2,-size/2,size,size);g.restore();return true;}
root.RemnantActors={ATLAS,CLASS_ROWS,NPC_INDEX,FOE_INDEX,MONSTER_RIGS,monsterRig,actionFor,identity,heightFor,motion,layout:spriteLayout,groundMetrics,actorShadow,indicator,hitTest,draw,html,combatPortrait,npcPortrait,portraitHTML,texture,fxTexture,reduced};
})(globalThis);
