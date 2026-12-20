(function(root){
'use strict';
const W=root.RemnantWorld,R=root.RemnantRules,N=root.RemnantNPCSkills,ID='veyrath';
N.ART_SHEETS['veyrath']={file:'icons-veyrath.webp',cols:6,rows:6,width:1152,height:1152,aspect:1};
const TYPES=['ironBoar','ashVulture','lostSentinel','waterEffigy','vaulden'];
const foe=(data)=>({anchorLevel:40,growth:34,powerGrowth:7,armorGrowth:3.2,resistGrowth:3,accuracyGrowth:1.2,evasionGrowth:.7,energy:15,energyGrowth:.4,regen:5.2,regenGrowth:.2,range:1.5,agility:25,move:6,...data});
Object.assign(W.FOES,{
 ironBoar:foe({name:'Lợn Nanh Sắt',icon:'◆',role:'Cận chiến · Húc và Chảy Máu',kind:'ironBoar',species:'ironBoar',minLevel:40,maxLevel:42,health:540,strength:139,armor:82,magicResist:54,accuracy:57,evasion:18,agility:21,move:6.2,type:'physical',healthWeight:1.12,powerWeight:.96}),
 ashVulture:foe({name:'Kền Kền Tro',icon:'➶',role:'Thú bay · Vồ và bụi tro',kind:'ashVulture',species:'ashVulture',minLevel:40,maxLevel:43,health:400,strength:143,armor:56,magicResist:67,accuracy:62,evasion:32,agility:36,move:7,type:'physical',healthWeight:.9}),
 lostSentinel:foe({name:'Canh Vệ Lạc Trí',icon:'⚔',role:'Cận chiến · Đẩy lùi và Phòng thủ',kind:'lostSentinel',species:'lostSentinel',anchorLevel:41,minLevel:41,maxLevel:44,health:530,strength:145,armor:91,magicResist:70,accuracy:62,evasion:21,agility:25,move:5.8,type:'physical'}),
 waterEffigy:foe({name:'Thủy Tượng Rạn Nứt',icon:'◈',role:'Phép tầm xa · Áp lực và Làm Chậm',kind:'waterEffigy',species:'waterEffigy',anchorLevel:43,minLevel:43,maxLevel:45,health:485,strength:158,armor:76,magicResist:93,accuracy:64,evasion:18,agility:23,move:5.2,range:4.5,energy:18,regen:6,type:'magic'}),
 vaulden:{name:'Giám Trạm Vaulden',icon:'♛',role:'Miniboss · Thương áp lực',kind:'vaulden',species:'vaulden',rank:'miniboss',bossLevel:45,health:2450,strength:208,armor:117,magicResist:106,accuracy:68,evasion:25,agility:29,energy:21,regen:6.4,move:6,range:1.5,critChance:12,critDamage:140,type:'magic'}
});
// All silhouettes and navigation coordinates refer to the same background plate.
const width=88,height=48,pw=1698,ph=926;
const px=(x,y)=>({x:x*width/pw,y:y*height/ph});
const MAR={id:'maren',name:'Người giữ kênh Maren',...px(1154,732),icon:'⌖',color:'#c1b681',quote:'Ta nghe tiếng nước sau mỗi cánh cửa đóng kín. Chừng nào kênh còn chảy ngược, ta chưa thể bỏ nơi này.'};
const BOSS={id:'veyrath-vaulden',name:'Giám Trạm Vaulden',...px(1400,366),miniboss:true,members:[{type:'vaulden',level:45},{type:'lostSentinel',level:45},{type:'lostSentinel',level:45}]};BOSS.reward=BOSS.members.reduce((sum,m)=>sum+W.enemyXP(m),0);
const points=[
 ['veyrath-wagon','traces','Xe chở lúa bị phá',1255,788,'Xem dấu vết trên xe','Vệt móng lợn dừng ở một vệt nước đã khô. Bao lúa bị xé nhưng phần lớn hạt vẫn còn nguyên.'],
 ['veyrath-grain','traces','Luống lúa úa vàng',1535,758,'Kiểm tra hạt lúa','Vỏ hạt có những đường tím mảnh. Cây ở phía ngoài rãnh tưới vẫn sống.'],
 ['veyrath-gate','traces','Cửa kênh cũ',943,480,'Kiểm tra cửa kênh','Cặn bám ở mặt dưới cửa cho thấy nước vừa chảy ngược lên trạm.'],
 ['veyrath-valve-north','valves','Van dẫn phía bắc',943,201,'Đọc ký hiệu trên van','Dấu niêm phong Tebacia đã bị cạy mở từ bên trong.'],
 ['veyrath-valve-center','valves','Van dẫn trung tâm',735,409,'Đọc kim áp lực','Kim áp lực dao động ngay cả khi bánh dẫn nước đứng yên.'],
 ['veyrath-valve-south','valves','Van dẫn phía nam',696,725,'Kiểm tra ống hồi lưu','Nhánh hồi lưu kéo theo những sợi sáng tím rất nhỏ.'],
 ['veyrath-cut-north','disconnect','Ngắt nhánh bắc',943,201,'Lắp chốt ngắt dòng','Dụng cụ của Mustafa giữ được bánh răng. Nước trong nhánh bắc đã lắng xuống.'],
 ['veyrath-cut-center','disconnect','Ngắt nhánh giữa',735,409,'Khóa đường hồi lưu','Tiếng rung dưới lòng kênh dừng hẳn sau khi chốt mới được cài vào.'],
 ['veyrath-cut-south','disconnect','Ngắt nhánh nam',696,725,'Đóng van an toàn','Nước sạch bắt đầu trở lại ở phần ruộng phía nam.'],
 ['veyrath-log-one','records','Sổ trực trạm',1096,260,'Thu thập bản ghi','Người canh trạm đã ghi lại một lệnh chuyển dòng không có chữ ký của chỉ huy.'],
 ['veyrath-log-two','records','Bản vẽ tuyến ngầm',1453,268,'Sao lại tuyến ống','Một đường dẫn tiếp tục đi về phía bắc, tới công trình không có tên trên bản đồ dân sự.'],
 ['veyrath-seed-one','seeds','Luống hạt ở bờ cao',401,454,'Lấy mẫu hạt sống','Những hạt không chạm nước kênh vẫn có mầm xanh.'],
 ['veyrath-seed-two','seeds','Khoảnh ngô bên cầu',646,397,'Lấy mẫu ngô','Lớp đất phía ngoài bờ kênh giữ được màu nâu tự nhiên.'],
 ['veyrath-seed-three','seeds','Gốc mía còn xanh',1550,518,'Lấy mẫu mía','Những chồi non này có thể đem về cho Hannah kiểm tra.']
].map(([id,group,name,x,y,action,description])=>({id,group,name,...px(x,y),action,description,prop:'rubble'}));
W.QUEST_POINTS_BY_ZONE[ID]=points;W.NPC_QUOTES.maren=MAR.quote;
const portal={id:'portal-arragona-veyrath',x:3.4,y:15.1,destination:ID,arrivalPortalId:'portal-veyrath-arragona',name:'Lối tới Đồng Hoang Veyrath',color:'#e6ca7c'};
W.PORTALS.arragona.push(portal);W.ZONES.arragona.portals=W.PORTALS.arragona;
const crossings=[[844,187],[834,442],[798,757]];
const bridges=crossings.map(([x,y])=>px(x,y));
const fronts=[
 // Rolling stock, waterworks and pump house steps
 [190,320,160,357,148,375,153,370,178,338,190],
 [254,962,148,1001,128,1005,80,1090,70,1108,30,1167,0,1195,25,1339,32,1400,67,1415,0,1470,0,1476,79,1547,97,1569,122,1578,89,1629,91,1634,184,1487,219,1440,243,1293,245,1255,228,1173,228,1095,233,1011,197],
 [421,43,369,69,340,119,330,126,292,108,278,168,225,227,275,216,291,232,383,260,391,240,415,68,414],
 [291,584,273,614,249,662,242,672,228,729,231,753,274,676,280,609,292],
 [419,1041,389,1062,346,1086,345,1093,315,1140,303,1172,314,1163,341,1200,347,1204,384,1164,414,1120,416],
 [484,1555,470,1595,439,1614,424,1650,421,1653,467,1614,482],
 [350,1593,335,1631,300,1685,277,1685,326,1614,347],
 [613,507,501,548,510,570,494,624,528,656,564,674,591,575,611,525,580],
 [703,1022,637,1039,570,1054,571,1054,590,1106,578,1116,514,1137,514,1140,536,1217,539,1264,564,1279,595,1312,613,1314,652,1279,649,1277,696,1043,703],
 // The forked trunk stands behind the barn. Keep the sky between branches open.
 [604,1298,600,1315,557,1309,540,1258,523,1242,506,1260,517,1307,534,1291,516,1264,492,1294,510,1317,535,1322,489,1302,461,1329,487,1328,528,1349,507,1387,497,1360,510,1376,529,1352,516,1333,541,1326,580,1344,599],
 [717,1304,627,1393,575,1482,636,1470,663,1476,715,1311,716],
 [768,1183,758,1224,738,1213,720,1294,691,1312,731,1342,751,1260,764],
 [886,943,850,971,818,1013,815,1040,801,1068,811,1068,836,1097,843,1084,880,980,881],
 [838,0,794,65,772,131,776,173,793,150,823,23,841],
 [774,512,740,530,751,531,693,542,687,555,744,562,720,569,744,547,772],
 [450,312,434,328,428,335,382,343,390,340,429,353,416,351,441,334,449],
 [238,610,228,626,228,628,182,635,177,643,217,654,198,650,225,633,237],
 [579,944,558,962,555,962,510,970,502,980,550,990,531,985,563,968,577],
 [742,46,671,98,628,115,623,115,688,197,661,203,619,230,608,322,643,339,689,245,677,231,629,210,632,211,673,110,710,188,741,181,770,57,723]
];
const terrain=W.paintedTerrain(width,height,pw,ph,polygon=>{
 polygon(1,0,179,164,165,320,148,451,134,552,123,711,128,782,112,938,119,973,111,1626,195,1698,190,1698,809,1602,790,1531,823,1460,926,0,926);
 // Pipe banks and sluices. Walkable deck between each pair of railings.
 polygon(0,776,0,909,0,913,230,917,455,882,795,799,926,629,926,696,853,713,775,753,458,771,298);
 polygon(1,764,177,921,177,921,197,764,197);
 polygon(1,734,429,933,429,933,454,734,454);
 polygon(1,698,745,911,745,911,771,698,771);
 for(const body of [
  [313,174,377,158,379,183,334,194,316,189],
  [961,133,1588,118,1638,191,1483,223,1432,249,1282,252,1255,230,1179,230,1169,249,1061,241,1001,210,958,180],
  // Western farm, fallow fields, fenced pond, broken walls and quarry.
  [0,252,149,238,320,221,423,214,467,234,500,288,564,329,625,380,620,410,427,428,309,365,239,359,265,399,228,425,43,418,0,391],
  [256,442,333,418,353,429,345,456,273,460],
  [0,451,125,456,202,465,235,564,180,597,0,628],
  [222,520,297,503,396,543,449,581,502,658,432,687,329,659,240,635,187,604],
  [40,663,116,645,121,666,201,644,219,623,340,656,343,704,318,712,298,682,216,675,105,702,188,740,183,770,69,741],
  [0,805,98,800,157,792,185,819,128,842,0,852],
  [91,901,160,886,170,926,91,926],
  [504,749,551,738,580,759,545,778,503,773],
  [504,562,555,542,647,557,692,596,611,630,531,602],
  [572,274,638,253,729,249,760,275,690,294,586,298],
  [605,222,653,215,656,240,609,245],
  // Eastern escarpment and farmyard
  [1035,396,1087,358,1160,340,1226,362,1183,417,1108,426],
  [1571,335,1685,302,1698,338,1600,358],
  [1550,463,1626,445,1655,454,1659,482,1587,489],
  [941,539,989,543,990,579,933,582],
  [1015,650,1056,605,1109,586,1282,578,1302,560,1342,557,1355,571,1544,550,1623,616,1670,675,1574,739,1470,745,1451,719,1318,729,1276,699,1178,699,1142,711,1030,703],
  [999,713,1078,724,1079,745,999,731],
  [1180,755,1263,715,1314,722,1347,756,1283,774,1185,768],
  [936,852,1006,835,1058,822,1103,851,1094,887,973,891]
 ])polygon(0,...body);
},fronts);
const overhangs=fronts.map(([base,...v])=>{
 const xs=v.filter((_,i)=>!(i%2)),ys=v.filter((_,i)=>i%2);
 return {left:Math.min(...xs)-12,right:Math.max(...xs)+12,top:Math.min(...ys)-4,base};
});
function wildSite(p){
 const x=p.x*pw/width,y=p.y*ph/height;
 if(x>1270&&x<1410&&y>450&&y<590)return false;
 if(x<38||x>pw-38||y>ph-22||bridges.some(b=>Math.abs(p.y-b.y)<1.7&&Math.abs(p.x-b.x)<6))return false;
 if(overhangs.some(o=>x>o.left&&x<o.right&&y>o.top&&y<o.base))return false;
 for(const dx of [-.6,.6])for(const dy of [-.6,.6])if(!terrain.floorTest({x:p.x+dx,y:p.y+dy}))return false;
 return terrain.floorTest(p);
}
W.VEYRATH_ENTRANCES={factory:px(1216,251),justin:px(1315,270)};
const lamps=[[186,328],[1085,660],[1228,660],[1151,80],[1255,83],[1148,174]].map(([x,y])=>[x*width/pw,y*height/ph,'window']);
const base={lamps,id:ID,name:'Đồng Hoang Veyrath',subtitle:'Mùa gặt dưới dòng nước chảy ngược',width,height,minLevel:40,maxLevel:45,levelLabel:'Quái Lv.40 – 45',spawn:px(1570,780),npcs:[MAR],encounters:[],resources:[],obstacles:[],props:[],bridges,color:'#bc8854',backdropKey:'world-veyrath-waste',...terrain,wildSite,portals:[{id:'portal-veyrath-arragona',...px(1651,753),destination:'arragona',arrivalPortalId:portal.id,name:'Lối về Làng Arragona',color:'#e9d694'}]};
const seedRandom=(seed)=>{let n=(seed||190531)>>>0;return()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);};
const close=(a,b,d)=>Math.hypot(a.x-b.x,a.y-b.y)<d;

// Existing seeds determine IDs, group sizes and harvest counts. Replay their
// original placement rolls without exposing the retired obstacles to gameplay.
function rollVisit(seed){
const fixed=(type,x,front,w,depth,size)=>({type,x:x-w/2,y:front-depth,w,h:depth,size:size||w});
const buildings=[fixed('veyrathWindmill',20,11,2.4,1.6,5.4),fixed('veyrathWindmill',66,31,2.4,1.6,5.4),fixed('veyrathWindmill',14,42,2.4,1.6,5.4),fixed('veyrathFarm',72,43,4.2,2,5.5),fixed('veyrathBarn',65,40,4,2.1,5.6),fixed('veyrathFarm',11,9,3.6,1.7,4.8),fixed('veyrathStation',61,10,6,2.4,7.3),fixed('veyrathSluice',52.7,5.5,2.1,1.1,3),fixed('veyrathSluice',46.7,29.2,2.1,1.1,3),fixed('veyrathAqueduct',26,6,5,1.2,6)];
// Banks and collision discs follow the same bends. Leave the three bridge decks open.
const canal=[[50,0],[50,10],[49.8,11.2],[49.2,12.1],[48.3,12.7],[47,13],[45.8,13.3],[44.9,14],[44.25,15],[44,16.4],[44,29],[43.8,30.2],[43.1,31.2],[42,31.75],[40,32],[38.4,32.15],[37,32.8],[36.25,33.9],[36,35.2],[36,48]];
const bridges=[{x:50,y:8,vertical:true},{x:44,y:22,vertical:true},{x:36,y:39,vertical:true}];
const water=[];
for(let i=1;i<canal.length;i++){
 const [x,y]=canal[i-1],[u,v]=canal[i],steps=Math.ceil(Math.hypot(u-x,v-y)/.38);
 for(let j=0;j<steps;j++){
  const p={type:'veyrathCanal',x:x+(u-x)*j/steps,y:y+(v-y)*j/steps,r:1.12};
  if(!bridges.some(b=>Math.abs(b.x-p.x)<2&&Math.abs(b.y-p.y)<2.46))water.push(p);
 }
}
// Authored landscape: the old farm tracks, three crossings and northern escarpment.
const pools=[{x:4.4,y:24,w:6.5,h:3.8,art:0},{x:76,y:8.7,w:7.2,h:4.2,art:1},{x:46.8,y:15.3,w:4.3,h:2.7,art:2}];
const ruins=[{x:32.4,y:11.7,w:4.4,h:1.8,type:'ruin'},{x:36.8,y:18.5,w:3.4,h:1.65,type:'ruin'},{x:28.6,y:17.2,w:3.3,h:1.5,type:'ruin'}];
const factory=[{x:65.2,y:8.9,r:.58,size:2.6,type:'veyrathBoiler'},{x:67.4,y:10.9,r:.48,size:2,type:'veyrathBoiler'},{x:64.6,y:6.6,r:.38,size:1.6,type:'veyrathChimney'}];
const landscapeObstacles=[...ruins,...factory,{type:'veyrathRidge',x:0,y:0,w:88,h:4.3},...pools.map(p=>({...p,type:'veyrathPool',ellipse:true}))];
const roads=[[[85.5,40.3],[79,38.2],[73,37],[65,36.5],[55,37],[43,38.5],[39,39],[36,39],[33,39],[26,37.7],[22,35.8],[17,30],[14,25],[12,22],[15,16],[20,11]],[[36,39],[39,34.5],[41,28],[42,24],[44,22],[46,22],[52,21],[58,20],[61,14],[65,11],[70,8.5]],[[20,11],[28,10],[37,9],[46,8],[48,8],[50,8],[52,8],[56,11],[61,14]]];
const groves=[[5,8,4,3],[30,6.6,6,1.5],[37,17,4,4],[4,29,3,2],[5,44,5,2],[28,44.5,7,2],[30,20,3.5,2.4],[57,25,3,1.5],[83,7.5,3,2],[83,22,4,6],[73,24,5,3],[82,45,5,2],[50,45,5,2]];

 const random=seedRandom(seed),zone={width,height,spawn:{x:82,y:40},obstacles:[...landscapeObstacles,...water,...buildings],resources:[],encounters:[{...BOSS,members:BOSS.members.map(m=>({...m}))}]};
 const reserved=[[82,40],[85.5,40.3],[79,37.2],[70,8.5],[73,34],[62,41],[53,22],[48,7.2],[42,21.2],[34,39.5],[48,7.2],[42,21.2],[34,39.5],[57.5,14.8],[62,19],[14,26],[26,37.5],[60,37]].map(([x,y])=>({x,y}));
 if(seed)reserved.push({x:57.5,y:10.3},{x:59.3,y:12});
 const occupied=[...reserved],roll=(a,b)=>a+Math.floor(random()*(b-a+1));
 const distanceToRoad=p=>Math.min(...roads.flatMap(road=>road.slice(1).map(([bx,by],i)=>{const [ax,ay]=road[i],dx=bx-ax,dy=by-ay,t=Math.max(0,Math.min(1,((p.x-ax)*dx+(p.y-ay)*dy)/(dx*dx+dy*dy)));return Math.hypot(p.x-ax-t*dx,p.y-ay-t*dy);})));
 // Clustered copses leave the farm tracks, quest sites and encounter clearings readable.
 for(let i=0;i<205;i++){const grove=groves[i%groves.length],angle=random()*Math.PI*2,r=Math.sqrt(random()),p={x:grove[0]+Math.cos(angle)*grove[2]*r,y:grove[1]+Math.sin(angle)*grove[3]*r};if(distanceToRoad(p)<2.1||reserved.some(o=>close(o,p,3.1))||!W.walkable(zone,p)||zone.obstacles.some(o=>o.r&&close(o,p,1.05)))continue;zone.obstacles.push({...p,r:.38,type:i%6===0?'rock':i%5===0?'tree':'veyrathTree',size:2.2+random()*.9,variant:i%3});}
 W.invalidateCollision(zone);
 // One reachability flood per generated visit replaces dozens of separate A* searches.
 const nx=zone.width+1,reachable=new Uint8Array(nx*(zone.height+1)),queue=[Math.round(zone.spawn.y)*nx+Math.round(zone.spawn.x)];reachable[queue[0]]=1;
 for(let head=0;head<queue.length;head++){const key=queue[head],x=key%nx,y=Math.floor(key/nx);for(const [dx,dy]of [[1,0],[-1,0],[0,1],[0,-1]]){const xx=x+dx,yy=y+dy,k=yy*nx+xx;if(xx<1||yy<1||xx>=zone.width||yy>=zone.height||reachable[k])continue;const p={x:xx,y:yy};if(W.walkable(zone,p)&&W.lineClear(zone,{x,y},p)){reachable[k]=1;queue.push(k);}}}

 const sites=[['ironBoar',40,13,21],['ironBoar',41,19,30],['ironBoar',42,8,41],['ironBoar',40,27,39],['ashVulture',40,59,38],['ashVulture',41,63,24],['ashVulture',42,75,19],['ashVulture',43,52,31],['lostSentinel',41,29,8],['lostSentinel',42,58,16],['lostSentinel',43,67,15],['lostSentinel',44,72,29],['lostSentinel',42,28,23],['waterEffigy',43,25,16],['waterEffigy',44,33,32],['waterEffigy',45,55,9],['waterEffigy',45,62,34]];
 function place(anchor,spacing){for(let tries=0;tries<1200;tries++){const p=anchor?{x:anchor.x+(random()-.5)*5,y:anchor.y+(random()-.5)*5}:{x:3+random()*82,y:3+random()*42};p.x=Math.round(p.x);p.y=Math.round(p.y);if(!W.walkable(zone,p)||occupied.some(o=>close(o,p,spacing))||!reachable[p.y*nx+p.x])continue;occupied.push(p);return p;}throw Error('Veyrath entity has no clear position');}
 sites.forEach(([type,level,x,y],i)=>{const p=place({x,y},2.4),members=Array.from({length:type==='ashVulture'?roll(1,3):roll(2,3)},()=>({type,level}));zone.encounters.push({id:'veyrath-'+type+'-'+i,name:W.FOES[type].name,...p,members,icon:W.FOES[type].icon,reward:members.reduce((n,m)=>n+W.enemyXP(m),0)});});
 for(const [type,range]of Object.entries({sandal:[10,14],copper:[7,10],stone:[2,4]}))for(let i=0,n=roll(...range);i<n;i++)zone.resources.push({id:'veyrath-'+type+'-'+i,type,...W.RESOURCES[type],...place(null,1.8)});

 return {encounters:zone.encounters,resources:zone.resources};
}
function generate(seed){
 const zone={...base,...rollVisit(seed),npcs:base.npcs.map(n=>({...n}))};
 // The factory and sewer modules register their entrances after the first roll.
 const used=[base.spawn,...base.portals,...base.npcs,...points,...Object.values(W.VEYRATH_ENTRANCES),BOSS];
 for(const item of [...zone.encounters.slice(1),...zone.resources]){
  const gap=item.members?3.35:1.85;
  let point=item;
  for(let i=1;!wildSite(point)||used.some(q=>close(q,point,q.miniboss?5.5:q.destination||q.id==='justin'?Math.max(gap,3):gap));i++){
   if(i>3600)throw Error('No clear ground for '+item.id);
   const radius=.55*Math.sqrt(i),angle=2.399963*i;
   point={x:item.x+radius*Math.cos(angle),y:item.y+radius*Math.sin(angle)};
  }
  Object.assign(item,point);used.push(item);
 }
 return zone;
}
W.registerZone(base,{generate,levels:[40,45],boss:BOSS,resources:{sandal:[10,14],copper:[7,10],stone:[2,4]},produce:['lemon','juniper','grapes','forest-mushroom'],region:'solgaard'});
W.ENCOUNTER_COUNTS.veyrath=18;W.REGIONS.solgaard.levelLabel='Lv1–45';W.VEYRATH_ID=ID;W.VEYRATH_MINIBOSS=BOSS;
const oldKit=N.kit;
function kit(actor){
 const kind=actor.foeType||actor.species||actor.archetype;if(!TYPES.includes(kind))return oldKit(actor);
 const magic=['waterEffigy','vaulden'].includes(kind),type=magic?'magic':'physical',attr=magic?'innerPower':'strength',scale=actor.damageScale||1;
 const hit=(id,name,range,cost,cd,lo,hi,extra={})=>({id:id==='attack'?id:`npc-${kind}-${id}`,name,icon:'✦',activation:'active',type:'action',kind:'enemy',range,cost:cost*5,cd,damageType:type,[type]:{min:{[attr]:lo*scale},max:{[attr]:hi*scale}},...extra});
 const buff=(id,name,cost,cd,effects,extra={})=>({id:`npc-${kind}-${id}`,name,icon:'◇',activation:'active',type:'bonus',kind:'self',range:0,cost:cost*5,cd,buffs:effects,...extra});
 let skills;
 if(kind==='ironBoar')skills=[hit('attack','Nanh Sắt Cắn Xé',1.5,0,0,.85,1),hit('gore','Nanh Móc Rách Thịt',1.5,3,2,1,1.15,{status:{type:'bleed',turns:2,chance:40,requiresHit:true}}),hit('charge','Vai Sắt Xung Phá',3.5,4,4,.95,1.15,{teleportToTarget:true,status:{type:'knockback',turns:0,chance:35,distance:1,requiresHit:true}}),buff('bristle','Lông Gai Thiết Bì',3,4,[{type:'npcStats',name:'Lông Gai Thiết Bì',turns:2,statPercent:{armor:.18}}])];
 if(kind==='ashVulture')skills=[hit('attack','Mỏ Tro',1.5,0,0,.85,1.05),hit('dive','Vuốt Sà Đoạt Mồi',4,3,4,.95,1.12,{teleportToTarget:true,leap:true}),hit('dust','Bụi Cánh Tro',2.5,4,4,.75,.9,{kind:'area',shape:'cone',angle:Math.PI*.4,status:{type:'blind',turns:1,chance:35,power:.2,requiresHit:true}}),buff('wings','Cánh Lượn Tránh Đòn',3,4,[{type:'evasionBuff',name:'Cánh Lượn Tránh Đòn',turns:2,amount:9}])];
 if(kind==='lostSentinel')skills=[hit('attack','Thương Trạm Gãy',1.5,0,0,.9,1.05),hit('shove','Xô Khiên Canh Trạm',1.5,3,2,1,1.12,{status:{type:'knockback',turns:0,chance:45,distance:1.2,requiresHit:true}}),buff('watch','Thế Canh Dẫn Thủy',3,4,[{type:'npcStats',name:'Thế Canh Dẫn Thủy',turns:2,statPercent:{armor:.18,magicResist:.1}}]),hit('sweep','Lệnh Khóa Cầu',1.5,4,4,.8,1,{kind:'area',radius:1.4,status:{type:'weakness',turns:1,chance:35,power:.12,requiresHit:true}})];
 if(kind==='waterEffigy')skills=[hit('attack','Thủy Thạch Đạn',4.5,0,0,.85,1),hit('jet','Luồng Nén Rạn Đá',4.5,4,2,1,1.15,{kind:'area',shape:'line',width:.85}),hit('pool','Vũng Nước Trì Trệ',4,4,4,.8,.95,{kind:'area',radius:1.5,status:{type:'slow',turns:1,chance:65,power:.35,requiresHit:true}}),buff('ward','Màng Nước Hộ Thạch',3,4,[],{shieldFlat:12,shieldInnerPower:.4,shieldTurns:2})];
 if(kind==='vaulden'){const mixed={physical:{min:{innerPower:.18},max:{innerPower:.23}}};skills=[hit('attack','Thương Dẫn Thủy',1.5,0,0,.75,.9,mixed),hit('lance','Thương Áp Lực',4.2,4,2,.95,1.1,{...mixed,kind:'area',shape:'line',width:1}),hit('burst','Vỡ Ống Dẫn',4,5,4,.85,1,{kind:'area',radius:1.6,status:{type:'slow',turns:1,chance:50,power:.3,requiresHit:true}}),buff('command','Mệnh Lệnh Cuối Cùng',4,4,[{type:'npcStats',name:'Mệnh Lệnh Cuối Cùng',turns:2,statPercent:{armor:.15,magicResist:.15}}],{npcAllies:true,radius:2.5})];}
 return skills.map((skill,index)=>({...skill,art:N.artFor('veyrath',TYPES.indexOf(kind)*6+index+1)}));
}
N.kit=kit;
function portrait(unit){const type=unit.foeType||unit.species||unit.archetype||unit.id,row=type==='maren'?5:TYPES.indexOf(type);if(row<0)return '';return `<svg class="actor-art actor-portrait ${type==='maren'?'npc-portrait npc-square-portrait':'foe-portrait'}" data-actor-sheet="veyrath-portraits" data-actor-id="${type}" viewBox="1 ${row*192+1} 190 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="assets/icons-veyrath.webp" width="1152" height="1152"/></svg>`;}
const visual={ironBoar:[['fang','steel'],['fang','blood'],['lunge','steel'],['armor','steel']],ashVulture:[['fang','steel'],['pounce','steel'],['gale','steel'],['evade','shadow']],lostSentinel:[['stab','steel'],['hammer','steel'],['armor','steel'],['cleave','steel']],waterEffigy:[['arcane','ice'],['piercing','ice'],['frost','ice'],['shield','ice']],vaulden:[['stab','ice'],['piercing','ice'],['fireball','ice'],['warcry','gold']]};
function skillVFX(skill,actor){const type=actor.foeType||actor.species||actor.archetype;if(!visual[type])return null;const index=kit(actor).findIndex(s=>s.id===skill.id),v=visual[type][Math.max(0,index)];return {style:v[0],color:{ice:'#72d9e4',steel:'#d4c9ac',blood:'#d07772',shadow:'#a5a6c5',gold:'#e8cb7c'}[v[1]]};}
root.RemnantVeyrath={skillVFX,ID,TYPES,MAR,BOSS,points,bridges,portrait,generate};
})(globalThis);
