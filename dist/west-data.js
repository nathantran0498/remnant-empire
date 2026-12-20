(function(root){
'use strict';
const W=root.RemnantWorld,ID='west-relay';
const types=['westTamer','westHexer','westBreaker'];
const people=['unerstall','yolanda','ginkel','patrick','fabian'];
const npcs=[
 ['Vệ Úy Unerstall',27.5,23,'Đường phía đông vẫn chưa an toàn. Đừng để dấu bánh xe dẫn ngươi vào ổ phục kích.'],
 ['Quân nhu Yolanda',21,27.5,'Bao lương nào cũng có dấu niêm. Vậy mà cứ qua một đêm lại vơi đi vài cân.'],
 ['Vệ binh Ginkel',16.5,25.5,'Sói ở đây chỉ tru khi có kẻ ra lệnh.'],
 ['Vệ binh Patrick',37,25.5,'Nếu thấy ánh tím trên đồi đá, hãy quay về trạm báo tin.'],
 ['Dân quân Fabian',32.5,28.5,'Tôi vừa thay chốt trục mới. Mong lần này đoàn xe về đủ.']
].map(([name,x,y,quote],i)=>({id:people[i],name,x,y,quote,color:'#b8cde6',icon:'⚑',faction:'army'}));
for(const n of npcs)W.NPC_QUOTES[n.id]=n.quote;
const profiles=[
 ['Thuần Thú Dị Sư','Cận chiến · Roi và sói săn',60,62,1060,256,162,151,83,25,2],
 ['Ma Tộc Dị Sư','Phép tầm xa · Hút năng lượng, khiên phép',61,63,913,272,140,185,87,20,4],
 ['Bạo Phá Dị Sư','Cận chiến · Chí mạng, hút máu',63,64,1210,279,178,154,88,19,1.5]
];
profiles.forEach(([name,role,minLevel,maxLevel,health,strength,armor,magicResist,accuracy,evasion,range],i)=>{
 const kind=types[i];
 W.FOES[kind]={name,role,kind,species:kind,icon:['♞','✧','✹'][i],minLevel,maxLevel,anchorLevel:minLevel,health,strength,armor,magicResist,accuracy,evasion,range,type:i===1?'magic':'physical',growth:47,powerGrowth:8.3,armorGrowth:4.2,resistGrowth:4,accuracyGrowth:1.15,evasionGrowth:.65,energy:27,energyGrowth:.45,regen:7.3,regenGrowth:.2,agility:[32,29,31][i],move:[6,5.5,6][i]};
});
const entry={id:'portal-frontier-west',x:94,y:26,destination:ID,arrivalPortalId:'portal-west-frontier',name:'Tây Thành Giao',color:'#c6df83'};
W.PORTALS.frontier.push(entry);
W.ZONES.frontier.portals=W.PORTALS.frontier;
const portals=[{id:entry.arrivalPortalId,x:2,y:27.6,destination:'frontier',arrivalPortalId:entry.id,name:'Tiền Đồn Biên Giới',color:'#f5bc89'}];
// Survey in artwork pixels. Foot positions, not sprite centres, determine traversal.
const sx=1672/96,sy=941/54;
// Compile once on first visit, so pathfinding never scans every road segment.
let ground;
function buildGround(){
 const mask=new Uint8Array(1672*941);
 function rect(x,y,r,b,value=1){
  for(let j=y;j<=b;j++)mask.fill(value,j*1672+x,j*1672+r+1);
 }
 function trail(radius,points){
  for(let j=1;j<points.length;j++){
   const [x,y]=points[j-1],[u,v]=points[j],steps=Math.ceil(Math.hypot(u-x,v-y));
   for(let k=0;k<=steps;k++){
    const a=Math.round(x+(u-x)*k/steps),b=Math.round(y+(v-y)*k/steps);
    for(let d=-radius;d<=radius;d++){
     const half=Math.floor(Math.sqrt(radius*radius-d*d));
     rect(Math.max(0,a-half),b+d,a+half,b+d);
    }
   }
  }
 }
 // West and east gates, courtyard, and unobstructed central lane to the south gate.
 trail(16,[[15,482],[65,469],[148,467],[218,469]]);
 rect(200,448,308,458);rect(266,422,676,477);rect(277,418,656,480);
 rect(354,386,583,492);rect(339,482,590,520);rect(446,491,500,591);
 rect(648,445,746,456);
 trail(17,[[733,456],[811,443],[918,444],[1050,471],[1110,477],[1173,466],[1222,437],[1259,382],[1305,356],[1390,333],[1421,309],[1403,290]]);
 // North fork and standing stones. The inner circle is accessible from the west.
 trail(16,[[741,451],[812,408],[907,363],[948,326],[964,287],[953,249],[929,204],[932,172],[965,137],[1008,117]]);
 trail(9,[[932,205],[961,215],[1018,211],[1040,201],[1078,178]]);
 rect(1044,161,1179,193);rect(1066,153,1158,206);
 // Southern loop and the narrow path through the fossil bed.
 trail(20,[[474,585],[465,621],[424,668],[413,703],[423,745],[466,798],[544,844],[652,882],[775,895],[954,883],[1031,859],[1119,814],[1163,768],[1161,733],[1117,677],[1122,631],[1138,584],[1120,536],[1070,484]]);
 trail(12,[[1114,667],[1050,654],[991,628],[935,590],[890,563]]);
 trail(12,[[917,886],[901,854],[884,821],[844,803],[847,766]]);
 rect(802,760,879,780);rect(831,809,942,822);
 // Eastern camp. Leave the wagon, loose crates, tent and supply piles solid.
 trail(19,[[1250,403],[1320,420],[1397,415],[1460,399]]);
 rect(1298,397,1467,429);rect(1295,418,1425,455);
 rect(1298,440,1350,503);rect(1320,521,1487,530);rect(1330,494,1354,523);
 rect(1467,472,1554,496);rect(1480,434,1530,485);rect(1420,424,1518,431);
 rect(1468,487,1489,524);
 return mask;
}
function floorTest(p){
 ground??=buildGround();
 return ground[Math.round(p.y*sy)*1672+Math.round(p.x*sx)]===1;
}
// Clip only the parts of actors behind a foreground silhouette. No second
// backdrop draw and no effect on a character standing in front of the prop.
const fronts=[
 [[233,502],[240,471],[248,451],[260,467],[264,502]],
 [[683,503],[683,473],[692,453],[707,465],[712,503]],
 [[404,568],[407,527],[421,509],[438,526],[439,568]],
 [[507,568],[509,528],[524,508],[538,526],[538,568]],
 [[284,522],[287,498],[300,488],[312,490],[334,506],[334,522]],
 [[605,519],[605,497],[622,492],[635,495],[640,480],[655,480],[661,519]],
 [[1043,232],[1046,199],[1054,195],[1063,202],[1063,232]],
 [[1076,242],[1080,216],[1092,216],[1097,242]],
 [[1356,510],[1393,465],[1434,471],[1464,496],[1421,512]],
 [[1435,459],[1435,443],[1447,440],[1455,445],[1460,437],[1475,440],[1475,455]]
].map(points=>({points,left:Math.min(...points.map(p=>p[0])),right:Math.max(...points.map(p=>p[0])),top:Math.min(...points.map(p=>p[1])),base:Math.max(...points.map(p=>p[1]))}));
function clipActor(g,p,paintBehind){
 const x=p.x*sx,y=p.y*sy;
 for(const f of fronts){
  if(y>=f.base||y<f.top-15||x<f.left-36||x>f.right+36)continue;
  W.clipForeground(g,96,54,()=>{
   g.moveTo(f.points[0][0]/sx,f.points[0][1]/sy);
   for(const [a,b] of f.points)g.lineTo(a/sx,b/sy);
   g.closePath();
  },paintBehind);
 }
}
// Road verges, standing stones, fossil bed and the edge of the eastern camp.
const harvest=W.fixedResources(ID,sx,sy,{
 copper:[[112,455],[943,209],[1016,203],[928,358],[671,866],[804,770],[931,813],[1028,845],[884,565],[1042,659],[1173,478],[1543,490]],
 sandal:[[457,586],[475,788],[1019,449],[1148,614],[1334,356],[1334,490]]
});
const base={id:ID,name:'Tây Thành Giao',subtitle:'Dịch Trạm Tây Thành',width:96,height:54,minLevel:60,maxLevel:64,levelLabel:'Quái Lv.60 – 64',color:'#739455',spawn:{x:4,y:27},npcs,portals,props:[],obstacles:[],resources:harvest.nodes,floorTest,clipActor};
const sites=[[0,60,47,25.5],[0,61,54,26],[0,60,24,40],[0,61,31,48.5],[0,62,41,51],[0,62,48.5,44.5],[0,61,56,50],
 [1,61,50,21.5],[1,62,55,16],[1,61,54,9.5],[1,62,62,10],[1,63,67,10.5],[1,63,58,6.5],[1,62,62,27],
 [2,63,65,33],[2,64,66,44],[2,63,70,25],[2,64,79,19.5],[2,63,77,24],[2,64,86,27.5]];
function generate(seed){
 const encounters=sites.map(([i,level,x,y],j)=>{
  const type=types[i],members=[{type,level},{type,level}];
  if((j+seed)%3===0)members.push({type:level===63?'westHexer':type,level});
  return {id:'west-pack-'+j,x,y,name:profiles[i][0],icon:W.FOES[type].icon,members,reward:members.reduce((n,m)=>n+W.enemyXP(m),0)};
 });
 return {...base,encounters};
}
W.registerZone(base,{generate,levels:[60,64],resources:harvest.counts});
W.ENCOUNTER_COUNTS[ID]=sites.length;
W.REGIONS.solgaard.levelLabel='Lv1–64';
function portrait(unit){
 const id=unit.foeType||unit.species||unit.id;
 const i=people.includes(id)?people.indexOf(id):types.includes(id)?5+types.indexOf(id):-1;
 if(i<0)return '';
 return '<svg class="actor-art actor-portrait '+(i<5?'npc-portrait npc-square-portrait':'foe-portrait')+'" data-actor-sheet="west-faces" viewBox="'+i%4*240+' '+Math.floor(i/4)*240+' 240 240" preserveAspectRatio="xMidYMid slice"><image href="assets/west-faces.webp" width="960" height="480"/></svg>';
}
root.RemnantWest={ID,types,people,portrait};
})(globalThis);
