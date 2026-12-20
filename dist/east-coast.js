// World and art coordinates share an origin. Always use the foot of a sprite,
// including its shadow, for both navigation and foreground ordering.
(function(root){
'use strict';
const W=root.RemnantWorld,id='east-coast',name='Bờ Biển Phía Đông';
const width=96,height=54,cols=1672,rows=941,sx=cols/width,sy=rows/height;
const entry={id:'portal-tebacia-east',name,x:98.1,y:30.8,destination:id,arrivalPortalId:'portal-coast-west',color:'#91ebdd'};
W.PORTALS.tebacia.push(entry);
const portals=[{id:entry.arrivalPortalId,name:W.ZONES.tebacia.name,x:2.2,y:29.5,destination:'tebacia',arrivalPortalId:entry.id,color:'#ffda91'}];

// Ground anchors are measured on the same backdrop as their tent and fire.
const hearth={x:763/sx,y:797/sy,r:.81};
const npcs=[
 {id:'mira',name:'Mira',number:1,x:717/sx,y:805/sy,contactShadow:true,color:'#388d91',
  quote:'Thấy ngọn hải đăng trên mỏm đá phía Bắc không? Ban ngày, xoáy nước giữ chặt xác tàu. Từ 19:00 đến trước 07:00, thuyền trưởng của nó lại lên bờ.'},
 {id:'edrik',name:'Edrik',number:2,x:808/sx,y:804/sy,contactShadow:true,color:'#a44f32',
  quote:'Sưởi tay đi, gió biển đêm nay lạnh lắm. Con tàu đằng kia từng là nhà của ta. Đêm qua, ta nghe tiếng thuyền trưởng gọi mình lên thay ca. Ông ấy mất đã mười năm rồi.'}
];

// The painted coastline has many narrow paths. Rasterise them once on entry,
// leaving water, steep dunes, fences and rock gardens impassable by default.
function makeFloor(){
 const mask=new Uint8Array(cols*rows);
 function path(r,...points){
  for(let i=2;i<points.length;i+=2){
   const x=points[i-2],y=points[i-1],dx=points[i]-x,dy=points[i+1]-y,len=dx*dx+dy*dy||1;
   const right=Math.min(cols-1,x+Math.max(0,dx)+r),bottom=Math.min(rows-1,y+Math.max(0,dy)+r);
   for(let b=Math.max(0,y+Math.min(0,dy)-r);b<=bottom;b++){
    for(let a=Math.max(0,x+Math.min(0,dx)-r);a<=right;a++){
     const u=((a-x)*dx+(b-y)*dy)/len,t=u<0?0:u>1?1:u;
     if((a-x-t*dx)**2+(b-y-t*dy)**2<=r*r)mask[b*cols+a]=1;
    }
   }
  }
 }
 function area(value,...p){
  const ys=p.filter((_,i)=>i%2);
  for(let y=Math.min(...ys);y<=Math.max(...ys);y++){
   const cuts=[];
   for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){
    if((p[i+1]>y)!==(p[j+1]>y))cuts.push(p[i]+(y-p[i+1])*(p[j]-p[i])/(p[j+1]-p[i+1]));
   }
   cuts.sort((a,b)=>a-b);
   for(let i=0;i<cuts.length;i+=2)mask.fill(value,y*cols+Math.ceil(cuts[i]),y*cols+Math.ceil(cuts[i+1]));
  }
 }
 // Western approach and the deck between the two parapets.
 path(12,8,519,92,506,200,483,279,453);
 path(7,275,454,305,441,329,433,352,434,391,445);
 path(11,390,445,449,440,492,420,532,365,560,326,565,286,588,251,657,202,752,185,823,184,869,165,945,127,973,101,1018,83,1091,83,1127,95,1176,126);
 path(10,564,273,532,228,547,210,576,193);
 path(11,837,180,868,212,919,242,994,263,1059,263,1140,235,1248,229,1300,212,1326,190,1319,172,1283,151);
 // Headland, including the narrow lane behind the beacon.
 area(1,889,185,952,150,1041,140,1096,115,1146,125,1151,165,1091,209,1017,217,963,204,929,204);
 path(12,1061,192,1113,223,1177,226,1227,215);
 path(9,1141,109,1173,124,1201,132,1245,138,1280,150,1309,166);
 path(8,1175,119,1206,124,1259,135);
 // The cottages have a rear lane and a separate frontage. The nets and
 // beached skiff are not shortcuts between the two.
 path(11,447,446,513,468,552,493,570,535,563,580,574,613,605,641,514,683,470,727,450,774,458,805,511,843,606,871,701,879,792,868,873,842,912,806,889,722,827,691,746,663,602,642);
 path(10,566,544,519,545,490,539,457,529,420,536,388,549,378,568,363,576,318,595,279,609,226,631);
 path(9,520,544,510,580,518,605,491,628,469,659,495,685);
 path(9,513,602,460,602,413,591,392,594);
 path(8,401,591,393,608,392,630,346,637,320,654,298,675);
 path(6,343,645,382,647,444,663,482,670);
 // Inland path, ruined arch and canvas shelter.
 path(11,823,687,794,705,754,715,694,722,656,711,611,711,586,741,598,767,632,789,677,810,747,823,830,811,902,795);
 path(10,640,790,658,763,680,741,702,727);
 path(8,780,712,783,736,817,747,864,763,872,809);
 path(7,827,805,808,778,776,783);
 // Leave room to approach the two campers from the front, around the stone ring.
 area(1,672,789,740,782,813,778,855,790,856,809,805,824,722,829,679,815);
 // Open sand and the dry side of the wreck.
 area(1,555,451,625,435,748,413,814,380,992,350,1072,348,1111,323,1184,317,1240,326,1269,332,1250,407,1260,441,1107,534,1247,555,1258,580,1182,568,1079,558,1019,561,970,582,892,566,799,583,758,561,733,530,670,524,606,498);
 path(10,527,477,604,455,743,464);
 path(10,560,338,618,339,689,342,732,336,821,306,848,287,897,262,925,251);
 path(10,714,341,782,344,849,356,890,376);
 path(10,620,642,696,639,797,601,844,595,916,560);
 path(9,822,308,777,283,726,262,683,247,632,254,590,245);
 path(9,846,287,871,319,913,348,959,342,991,358);
 path(10,998,266,1047,284,1096,302,1132,330);
 // Southern coast, tide pools and pier.
 path(12,890,724,940,676,1009,636,1101,617,1147,625,1211,658,1248,681);
 path(11,1102,618,1149,587,1190,572,1274,597,1325,635,1378,654);
 path(12,905,799,957,726,1068,693,1159,686,1200,700);
 path(9,915,809,972,812,1039,876,1159,912,1264,928);
 path(9,967,806,1001,749,1051,723,1117,706);
 path(8,999,850,1069,851,1117,861);
 path(8,1194,692,1265,682,1335,673,1403,671,1446,672);
 area(1,1259,608,1310,621,1355,652,1260,668,1191,630,1202,590);
 // Subtract solid bases, retaining the lanes under overhanging details.
 area(0,590,472,626,464,614,497,581,510);
 area(0,752,532,792,513,798,545,774,556);
 area(0,1031,555,1099,550,1129,586,1052,597);
 area(0,1228,552,1250,547,1278,572,1287,593,1263,589);
 area(0,1203,631,1245,618,1278,640,1266,654,1223,648);
 area(0,938,749,977,746,996,772,931,784);
 area(0,664,273,736,273,762,319,636,325);
 area(0,1075,401,1135,422,1226,464,1291,483,1310,576,1186,548,1096,479,1077,464);
 area(0,1009,440,1036,440,1049,454,1049,473,1008,464);
 area(0,1043,424,1075,424,1075,460,1042,452);
 area(0,1086,494,1129,489,1128,517,1085,523);
 area(0,638,478,690,478,691,505,638,499);
 area(0,998,415,1042,418,1042,438,998,435);
 area(0,1029,383,1060,383,1060,400,1029,400);
 area(0,1121,180,1196,158,1271,159,1276,202,1163,208,1121,201);
 area(0,400,555,486,553,486,581,404,587);
 area(0,463,575,504,572,504,595,463,598);
 area(0,316,600,386,600,386,619,318,629);
 area(0,238,634,327,626,327,658,247,668);
 area(0,399,607,468,616,468,654,399,646);
 area(0,364,657,432,657,432,683,364,686);
 area(0,671,752,772,739,772,777,691,789,649,780);
 area(0,773,753,809,755,809,773,773,772);
 area(0,815,760,855,763,855,788,815,788);
 area(0,727,787,798,783,798,809,736,815);
 area(0,620,730,652,730,655,751,618,751);
 return mask;
}
let floor;
function floorTest(p){
 floor??=makeFloor();
 return !!floor[Math.round(p.y*sy)*cols+Math.round(p.x*sx)];
}

// Fine outlines, independent of the floor mask. At a given x a sloping
// parapet can be nearer or farther than the actor, so use a local baseline.
const shapes=[];
function front(base,...v){
 const xs=v.filter((_,i)=>i%2===0),ys=v.filter((_,i)=>i%2);
 shapes.push({base,left:Math.min(...xs),right:Math.max(...xs),top:Math.min(...ys),
  points:v.map((n,i)=>n/(i%2?sy:sx))});
}
// Standard poles and south edge of the bridge.
front(470,158,470,158,460,168,460,168,420,157,418,168,415,170,402,173,415,187,416,181,420,180,457,173,453,174,460,182,460,182,470);
front(547,132,547,132,487,141,486,144,474,146,485,157,487,157,544);
front(463,286,461,300,448,313,442,330,436,348,435,364,438,381,444,382,439,392,442,393,464,375,464,345,454,300,472,290,471);
// Three roofs, paired chimneys, fish nets and skiff.
front(584,396,548,415,533,416,518,427,517,428,529,456,524,455,513,466,512,469,526,487,554,482,555,481,580,433,585,403,575,402,549);
front(625,313,588,334,571,333,560,344,559,344,568,366,565,366,557,375,555,378,567,396,594,390,596,389,619,351,626,319,615,318,590);
front(665,235,629,257,609,257,596,269,594,269,606,294,603,294,594,304,593,306,605,326,633,320,635,320,657,278,665,242,656,242,631);
front(641,398,640,399,598,405,602,420,606,430,606,426,624,421,632,413,633,406,625);
front(650,427,647,430,600,434,605,449,610,466,606,473,645,469,645,464,615,461,651,458,650,458,622,449,642,442,640,433,617);
front(682,364,664,379,659,409,659,432,666,424,678,406,683,378,681);
// Light and keeper's house, including the projecting gallery.
front(196,1205,190,1213,101,1206,94,1206,77,1216,74,1216,62,1210,58,1236,34,1238,13,1242,13,1244,34,1268,57,1262,64,1262,76,1273,79,1272,94,1265,103,1273,186,1252,197,1221,193);
front(197,1155,160,1168,145,1207,139,1213,164,1209,165,1209,191,1180,197,1160,187,1160,161);
// Ruins with an open arch, and the two separate slopes of the tent.
front(761,546,761,546,708,575,701,597,697,609,704,615,720,608,720,601,714,587,718,579,731,579,751);
front(750,605,706,620,684,639,675,658,684,662,707,653,707,653,737,637,749,620,742,618,716);
front(790,650,777,669,747,673,727,680,736,700,718,700,712,704,713,704,718,726,722,738,712,741,718,760,722,763,715,767,719,785,756,765,751,764,773,728,781,705,784,705,790,700,789,699,778,686,786);
front(786,818,779,818,765,833,759,851,766,851,781,836,787);
// Wreck. Keep gaps between sails open; the masts are thin separate props.
front(x=>472+.33*(x-1090),1069,371,1084,377,1102,383,1135,399,1187,433,1245,460,1306,488,1369,511,1441,500,1442,504,1381,518,1350,549,1295,541,1236,523,1175,498,1090,465,1076,426,1081,382);
front(421,1133,409,1179,324,1183,325,1146,420);
front(416,1132,353,1199,382,1198,385,1133,356);
front(454,1197,358,1288,310,1289,314,1199,362);
front(449,1219,330,1307,389,1305,392,1218,332);
front(470,1210,454,1276,286,1280,285,1221,462);
front(499,1295,482,1356,365,1360,366,1308,490);
front(408,1198,359,1249,326,1234,358,1222,368,1219,385,1214,380,1207,408,1211,382,1200,394,1209,362);
front(415,1257,352,1306,389,1289,386,1296,411,1275,393);
front(498,1302,410,1394,462,1378,459,1381,498,1363,467,1347,470,1341,437);
front(390,1137,355,1181,369,1147,369,1140,389);
for(const [x,y,r,h] of [[1023,465,10,23],[1041,473,8,19],[1053,445,9,22],[1068,452,9,21],[1120,511,8,22],[781,770,8,19],[798,773,9,20],[473,595,9,20],[492,593,9,20]]){
 front(y,x-r,y-3,x-r,y-h+3,x-r+3,y-h,x+r-3,y-h,x+r,y-h+3,x+r,y-3,x+r-3,y,x-r+3,y);
}
front(518,1089,514,1089,501,1102,496,1114,502,1114,516,1102,519);
// Only the nearer row of posts can cover feet on the pier.
for(const [x,y] of [[1225,699],[1258,693],[1290,691],[1322,687],[1349,685],[1372,680],[1405,678],[1453,677]]){
 front(y+10,x-3,y+10,x-3,y-8,x+3,y-9,x+3,y+10);
}
function clipActor(g,p,paintBehind){
 const x=p.x*sx,y=p.y*sy;
 for(const f of shapes){
  if(x<f.left-23||x>f.right+23||y<f.top-6||y>=(typeof f.base==='function'?f.base(x):f.base))continue;
  const v=f.points;
  W.clipForeground(g,width,height,()=>{
   g.moveTo(v[0],v[1]);
   for(let i=2;i<v.length;i+=2)g.lineTo(v[i],v[i+1]);
   g.closePath();
  },paintBehind);
 }
}
// Pairs of points on the wet sand and out in the shallows. Independent
// strips leave the wreck, rocks, pilings and the fishing boat untouched.
const breakers=[
 [[1324,338,1350,339],[1312,347,1349,354],[1320,366,1344,370],[1326,379,1333,380]],
 [[1269,567,1270,558],[1292,582,1305,566],[1321,593,1332,579],[1336,602,1350,589],[1355,617,1369,604],[1380,633,1403,617],[1396,641,1444,631],[1396,646,1450,644]],
 [[1288,730,1297,735],[1249,737,1269,746],[1202,740,1221,758],[1169,756,1197,770],[1157,782,1189,783],[1170,801,1200,798],[1197,815,1214,808],[1228,826,1233,816]],
 [[1368,561,1377,551],[1410,581,1424,557],[1443,592,1465,575],[1464,610,1494,592],[1523,634,1538,615],[1568,666,1592,649]],
 [[1387,407,1417,394],[1441,452,1464,424],[1483,484,1516,455],[1533,522,1574,494],[1637,557,1655,540]],
 [[1375,303,1398,311],[1415,268,1432,288],[1466,259,1476,276],[1525,234,1559,255]],
 [[1280,65,1293,82],[1322,49,1335,66],[1384,39,1407,51],[1437,30,1469,40]],
 [[1450,382,1433,378],[1458,389,1446,394],[1483,396,1480,405],[1505,390,1516,398],[1513,383,1529,385]],
 [[1269,771,1250,778],[1309,782,1302,792],[1341,788,1344,804],[1394,780,1405,793],[1414,763,1432,762]],
 [[1438,738,1429,746],[1460,727,1459,733],[1481,731,1486,737],[1494,720,1506,717]],
 [[1416,124,1423,138],[1470,141,1498,160],[1564,133,1572,151],[1649,129,1665,142]],
 [[1372,854,1376,828],[1420,823,1412,808],[1484,815,1468,796],[1545,799,1544,775],[1580,760,1564,743]]
];
const tau=Math.PI*2;
function smooth(t){
 t=Math.max(0,Math.min(1,t));
 return t*t*(3-2*t);
}
// Precompute irregular crest spacing once, in the same coordinate system
// as the collision mask. Reuse the samples for both wash and broken foam.
function prepareSurf(line,k){
 const points=[];
 let left=cols,top=rows,right=0,bottom=0;
 for(let i=1;i<line.length;i++){
  const a=line[i-1],b=line[i],n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/3);
  for(let j=0;j<n;j++){
   const t=j/n,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t;
   const dx=a[2]+(b[2]-a[2])*t-x,dy=a[3]+(b[3]-a[3])*t-y;
   left=Math.min(left,x,x+dx);right=Math.max(right,x,x+dx);
   top=Math.min(top,y,y+dy);bottom=Math.max(bottom,y,y+dy);
   const seed=points.length*1.71+k*7;
   points.push({x,y,dx,dy,ripple:Math.sin(seed)*.028+Math.cos(seed*2.4)*.026});
  }
 }
 return {points,left:left-5,right:right+5,top:top-5,bottom:bottom+5,period:4.7+.31*(k%4)};
}
let surf;
function wash(g,strip,t,near,lean){
 const p=strip.points,phase=(t%strip.period)/strip.period;
 const approach=phase<.64?smooth(phase/.64):1-.45*smooth((phase-.64)/.36);
 const opacity=smooth(phase/.24)*smooth((1-phase)/.28)*(near ? .86 : .54);
 if(opacity<.005)return;
 // Vary arrival along the length of a wave.
 for(let i=0;i<p.length;i++){
  const a=p[i],u=1-approach+a.ripple+.064*Math.sin(i*.39-t*1.6)+.031*Math.cos(i*.89+t*2);
  a.px=a.x+u*a.dx;a.py=a.y+u*a.dy;
 }
 g.beginPath();
 for(let i=0;i<p.length;i++)g.lineTo(p[i].px,p[i].py);
 for(let i=p.length-1;i>=0;i--){
  const a=p[i],w=.14+.05*Math.sin(i*.36+t);
  g.lineTo(a.px+a.dx*w,a.py+a.dy*w);
 }
 g.closePath();g.fillStyle='#acffef';g.globalAlpha=opacity*.23;g.fill();
 g.beginPath();
 for(let i=0;i<p.length;i++){
  const a=p[i];
  if(i===0||Math.sin(i*.74+t*1.7)+a.ripple*7<-.79)g.moveTo(a.px,a.py);
  else g.lineTo(a.px,a.py);
 }
 g.globalAlpha=opacity;g.strokeStyle='#fffef4';g.lineWidth=near?1.13:.86;g.stroke();
 if(lean)return;
 g.beginPath();
 for(let i=1;i<p.length-1;i+=2){
  const a=p[i],s=.08+Math.abs(a.ripple)*3;
  const x=a.px+a.dx*s,y=a.py+a.dy*s;
  g.moveTo(x,y);g.lineTo(x+1.25,y+.32);
 }
 g.globalAlpha=opacity*.74;g.lineWidth=.8;g.stroke();
}
const glints=[[1420,76],[1469,66],[1510,131],[1547,173],[1594,230],[1458,298],[1398,373],[1546,365],[1521,411],[1594,514],[1462,550],[1544,595],[1614,604],[1543,707],[1420,757],[1491,775],[1391,796],[1251,782]];
function shimmer(g,t,left,top,right,bottom){
 g.strokeStyle='#dcffff';g.lineWidth=.8;
 for(let i=0;i<glints.length;i++){
  const [x,y]=glints[i];
  if(x<left-22||x>right+22||y<top-9||y>bottom+9)continue;
  const u=t*.4+i*1.37,phase=u-Math.floor(u),pulse=Math.sin(phase*Math.PI);
  const cx=x-12*phase+6,cy=y+2*Math.sin(u*4);
  g.globalAlpha=.72*pulse*pulse;
  g.beginPath();g.moveTo(cx-6*pulse,cy);g.lineTo(cx+6*pulse,cy-.6);
  g.moveTo(cx+3,cy+2);g.lineTo(cx+3+4*pulse,cy+1.8);
  g.moveTo(cx-5,cy-2);g.lineTo(cx-5+2*pulse,cy-2.3);g.stroke();
 }
}

// The near wing sweeps across the chest, the far wing behind it. Fold the
// primaries back along the tail before the resting bird starts looking around.
function wing(g,near,lift,fold){
 const reach=1-fold,side=near?-1:1;
 const wristX=side*6*reach-3*fold,wristY=(-3-lift*5)*reach-2*fold;
 const tipX=side*13*reach-5-4*fold,tipY=(-1-12*lift)*reach+fold;
 const elbowX=wristX-3,elbowY=wristY+3;
 g.beginPath();g.moveTo(2,0);
 g.quadraticCurveTo(wristX+1,wristY-2,wristX,wristY);
 g.lineTo(tipX,tipY);g.lineTo(tipX+(near?2:-1),tipY+1);
 g.quadraticCurveTo(elbowX,elbowY+1,-3,1.2);g.closePath();
 g.strokeStyle='#394650';g.lineWidth=.55;g.stroke();
 g.fillStyle=near?(lift<-.15?'#9dabbd':'#e2e8ec'):'#97a8b9';g.fill();
 g.beginPath();g.moveTo(tipX,tipY);
 g.lineTo(tipX*.64+wristX*.36,tipY*.64+wristY*.36);
 g.lineTo(tipX*.48+elbowX*.52,tipY*.48+elbowY*.52+1);
 g.lineTo(tipX+(near?2:-1),tipY+1);g.closePath();g.fillStyle='#293545';g.fill();
}
function gull(g,time,x,y,scale,dir){
 // Feet stay anchored at y throughout touchdown, rest and push-off.
 const inbound=Math.max(0,3-time),outbound=Math.max(0,time-7.6);
 const distance=inbound+outbound;
 const lift=inbound*(12+7*inbound)+outbound*(29-2*outbound);
 const beat=Math.sin(time*13.8+.55*Math.sin(time*3));
 const glide=smooth((distance-.7)/.65)*smooth((2.65-distance)/.65);
 // Lift both tips to brake on approach and clear the perch on takeoff.
 const flare=smooth((.54-distance)/.4);
 const stroke=(beat*(1-glide)+.26*glide)*(1-flare)+.83*flare;
 const fold=smooth((time-3)/.46)*smooth((7.6-time)/.43);
 const crouch=Math.exp(-(((time-3.08)*10)**2))+Math.exp(-(((time-7.48)*9)**2));
 const standing=smooth(1-distance*2.2);
 const bob=fold*.17*Math.sin(time*4)-crouch;
 g.save();g.translate(x,y);g.scale(dir*scale,scale);
 g.globalAlpha=.36*standing;g.fillStyle='#222321';
 g.beginPath();g.ellipse(0,0,3.9,.9,0,0,tau);g.fill();
 g.globalAlpha=smooth(time/.35)*smooth((11.4-time)/.55);
 g.translate(0,-lift-(1-standing)*(2.3+1.1*stroke+1.8*Math.sin(time*4)));
 if(standing>0){
  g.beginPath();
  for(const dx of [-1.2,1.2]){
   g.moveTo(dx,-3);g.lineTo(dx,0);g.lineTo(dx+1.2,0);
  }
  g.strokeStyle='#df8c29';g.lineWidth=.86;g.stroke();
 }
 g.translate(0,-4.7-bob);g.rotate((inbound ? .13 : -.18)*(1-standing));
 wing(g,false,stroke,fold);
 g.fillStyle='#edf4f5';g.strokeStyle='#33414c';g.lineWidth=.55;
 g.beginPath();g.moveTo(-3,-1.3);g.lineTo(-9,-2.1);g.lineTo(-7,0);g.lineTo(-3,1.1);g.closePath();g.stroke();g.fill();
 const nod=fold*(.32*Math.sin(time*3)+1.3*Math.exp(-(((time-5.9)*5)**2)));
 const hx=4.4-fold,hy=-1.65-fold*1.2+nod;
 g.beginPath();g.moveTo(-6,0);g.quadraticCurveTo(-3,-3,hx-1,hy-1.4);
 g.arc(hx,hy,2.15,-2.12,.38);g.quadraticCurveTo(4,4.6,-3,1.7);g.closePath();
 g.stroke();g.fillStyle='#fffdf4';g.fill();
 g.beginPath();g.moveTo(hx+1.7,hy-.26);g.lineTo(hx+5,hy+.45);g.lineTo(hx+1.6,hy+1);g.closePath();
 g.fillStyle='#ffab27';g.fill();g.strokeStyle='#a95b1b';g.lineWidth=.3;g.stroke();
 g.beginPath();g.arc(hx+.76,hy-.4,.46,0,tau);g.fillStyle='#1b2331';g.fill();
 wing(g,true,stroke,fold);
 g.restore();
}
// Perch coordinates are outside the walking mask. Stagger visits and leave
// long pauses between them; no timers, extra canvases or simulation state.
const perches=[[1478.5,693,1.04,-1,0],[1481,371,.93,-1,11.8],[1378,105,.84,1,23.6]];
function ambientMotion(g,camera,v,now,lean){
 const right=(camera.x+v.w)*sx;
 if(right<1070)return;
 const left=camera.x*sx,top=camera.y*sy,bottom=(camera.y+v.h)*sy,t=now*.001;
 surf??=breakers.map(prepareSurf);
 g.save();g.scale(1/sx,1/sy);g.lineCap='round';g.lineJoin='round';
 for(let i=0;i<surf.length;i++){
  const s=surf[i];
  if(s.left>right||s.right<left||s.top>bottom||s.bottom<top)continue;
  wash(g,s,t+i*1.23,i<3,lean);
 }
 if(!lean)shimmer(g,t,left,top,right,bottom);
 for(const [x,y,size,dir,delay] of perches){
  const time=(t+delay)%35.4;
  if(time>=11.4||y<top-6||y>bottom+125)continue;
  const approach=Math.max(0,3-time),depart=Math.max(0,time-7.6);
  const bx=x+dir*(depart*(16+23*depart)-approach*(14+23*approach));
  if(bx>=left-24&&bx<=right+24)gull(g,time,bx,y,size,dir);
 }
 g.restore();
}
// Vietnam time from the synchronised game clock, independent of visual settings.
function orvenNight(ms){
 const h=new Date(ms+7*3600000).getUTCHours();
 return h>=19||h<7;
}
function whirlpool(g,camera,v,now,still){
 const x=1385/sx,y=71/sy;
 if(camera.x+v.w<x-3.7||camera.y>y+2.7||camera.x>x+3.7)return;
 const im=root.RemnantTextures.get('world-texture-orven-vortex');
 if(!im?.naturalWidth)return;
 const t=still?0:now*.001;
 g.save();g.translate(x,y);g.scale(1,.65);
 // Separate back and near foam keep the hull upright as the water spirals.
 function foam(front){
  g.lineCap='round';
  // Accelerate the crests as they converge. Keep the inner wake behind the bow.
  for(let i=0;i<24;i++){
   const p=(t*.37+i*.618)%1,head=i*2.4+3.6*p+2*p*p;
   const r=3.25-2.43*p,pulse=Math.sin(p*Math.PI);
   if(front!==(Math.sin(head)>0))continue;
   g.globalAlpha=pulse*.76;
   g.strokeStyle=i%3?'#eeffff':'#58ebf9';g.lineWidth=.018+.048*pulse;
   g.beginPath();
   for(let j=0;j<=10;j++){
    const u=j*.048,a=head-u,dist=r+u*.42+.046*Math.sin(i*7+j*1.35+t*4);
    g.lineTo(Math.cos(a)*dist,Math.sin(a)*dist);
   }
   g.stroke();
  }
  g.fillStyle='#eefeff';
  for(let i=0;i<80;i++){
   const p=(i*.618+t*.87)%1,a=i*2.4+p*(.9+p);
   if(front!==(Math.sin(a)>0))continue;
   const r=3.18-p*1.96+.19*Math.cos(i*3);
   const lift=p*(1-p)*(.42+.97*(1+Math.sin(i*19)));
   g.globalAlpha=.94*Math.sin(p*Math.PI);
   g.beginPath();g.arc(Math.cos(a)*r,Math.sin(a)*r-lift,.018+.035*(1-p),0,tau);g.fill();
  }
  g.globalAlpha=1;
 }
 const eddy=g.createRadialGradient(0,0,.3,0,0,3.8);
 eddy.addColorStop(0,'#031832');eddy.addColorStop(.63,'#075c87');eddy.addColorStop(1,'#15b0bd00');
 g.fillStyle=eddy;g.fillRect(-4,-4,8,8);foam(false);
 g.save();g.translate(0,.088*Math.sin(t*2.4));g.rotate(.035*Math.sin(t*1.76));
 g.drawImage(im,-3.28,-3.75,6.56,6.55);g.restore();
 foam(true);g.restore();
}
const coastalFoes=[
 ['tideCrab','Cua Thiết Giáp','Cận chiến · Khiên và phản kích',65,66,1380,278,212,174,89,18,1.5,5,'♋',[[590,451],[692,451],[786,462],[743,508]]],
 ['sandRay','Cá Đuối Cát','Phục kích · Lặn cát',65,67,1145,294,168,175,94,29,2,6,'◈',[[662,340],[776,279],[852,352],[916,417]]],
 ['reefSiren','Mị Ngư San Hô','Phép tầm xa · Khống chế vùng',66,68,1090,304,162,208,95,25,4,5.5,'♫',[[1046,706],[978,783],[1055,851],[1160,912]]],
 ['ghostSailor','Thủy Thủ Vong Hồn','Cận chiến · Cướp Né tránh',67,69,1295,315,192,185,96,26,1.5,6,'⚔',[[978,497],[1114,547],[1142,355],[1297,643]]]
];
const encounters=[];
for(const [kind,name,role,minLevel,maxLevel,health,strength,armor,magicResist,accuracy,evasion,range,move,icon,spots] of coastalFoes){
 W.FOES[kind]={name,role,kind,species:kind,icon,minLevel,maxLevel,anchorLevel:minLevel,health,strength,armor,magicResist,accuracy,evasion,range,move,
  type:kind==='reefSiren'?'magic':'physical',growth:49,powerGrowth:8.5,armorGrowth:4.3,resistGrowth:4.2,accuracyGrowth:1.15,evasionGrowth:.65,energy:29,energyGrowth:.45,regen:7.6,regenGrowth:.2,agility:34};
 spots.forEach(([x,y],i)=>{
  const level=Math.min(maxLevel,minLevel+i),members=[{type:kind,level}];
  if(i%2)members.push({type:kind,level:Math.max(minLevel,level-1)});
  encounters.push({id:'coast-pack-'+encounters.length,name,icon,x:x/sx,y:y/sy,members,reward:members.reduce((n,m)=>n+W.enemyXP(m),0)});
 });
}
W.FOES.orven={name:'Cố Thuyền trưởng Orven',role:'Miniboss · Người giữ đèn',kind:'orven',species:'orven',icon:'⚓',rank:'miniboss',bossLevel:65,
 health:4250,strength:332,armor:225,magicResist:215,accuracy:103,evasion:20,range:1.5,move:4.5,type:'physical',energy:35,regen:8,agility:37};
const crew=[{type:'orven',level:65},{type:'ghostSailor',level:65},{type:'ghostSailor',level:65}];
const boss={id:'orven-65',availableAt:orvenNight,name:W.FOES.orven.name,icon:'⚓',miniboss:true,arenaId:'orven-court',x:1030/sx,y:182/sy,members:crew,reward:crew.reduce((sum,m)=>sum+W.enemyXP(m),0)};
encounters.push(boss);
W.ENCOUNTER_COUNTS[id]=encounters.length;
// Cliff paths and dry driftwood near the cottages, wreck and pier.
const harvest=W.fixedResources(id,sx,sy,{
 copper:[[543,212],[822,174],[1074,269],[683,632],[1001,644],[468,748]],
 sandal:[[219,467],[398,452],[551,317],[608,251],[312,604],[436,663],[564,579],[644,720],[810,678],[1058,539],[1203,326],[1185,698]]
});
W.registerZone({id,name,subtitle:'Ngọn đèn bên bờ xuân',minLevel:65,maxLevel:69,levelLabel:'Từ Lv65',width,height,
 spawn:{x:4,y:29.2},portals,npcs,props:[],obstacles:[],encounters,resources:harvest.nodes,fires:[hearth],lamps:[[1240/sx,74/sy,'beacon'],[hearth.x,hearth.y,'hearth']],
 // Centre and span of each mist bank, following the waterline in world units.
 mistBanks:[[83,3.8,22],[89,8.1,23],[87,14.2,17],[82,19.8,18],[91,24.6,23],
  [88,29.8,17],[84,34.6,22],[91,39,19],[80,43.2,24],[86,48.7,24],[92,53,16]],
 floorTest,clipActor,ambientMotion,whirlpool,backdropKey:'world-east-coast',fixedTerrain:true,color:'#53b9ba'},{levels:[65,69],boss,resources:harvest.counts});
})(globalThis);
