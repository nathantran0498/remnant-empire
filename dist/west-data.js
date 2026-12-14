(function(root){
'use strict';
const W=root.RemnantWorld,ID='west-relay';
const types=['westTamer','westHexer','westBreaker'];
const people=['unerstall','yolanda','ginkel','patrick','fabian'];
const npcs=[
 ['Vệ Úy Unerstall',27.6,24,'Đường phía đông vẫn chưa an toàn. Đừng để dấu bánh xe dẫn ngươi vào ổ phục kích.'],
 ['Quân nhu Yolanda',26.3,27.6,'Bao lương nào cũng có dấu niêm. Vậy mà cứ qua một đêm lại vơi đi vài cân.'],
 ['Vệ binh Ginkel',16.9,26.3,'Sói ở đây chỉ tru khi có kẻ ra lệnh.'],
 ['Vệ binh Patrick',30.9,26.4,'Nếu thấy ánh tím trên đồi đá, hãy quay về trạm báo tin.'],
 ['Dân quân Fabian',20.9,25.3,'Tôi vừa thay chốt trục mới. Mong lần này đoàn xe về đủ.']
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
// Walkable strips follow the painted paths. Merge overlapping junctions into chambers.
const floorAreas=[];
function road(width,points){
 for(let i=1;i<points.length;i++){
  const [a,b]=points[i-1],[x,y]=points[i],count=Math.ceil(Math.hypot(x-a,y-b)*2);
  for(let j=0;j<=count;j++)floorAreas.push({x:a+(x-a)*j/count-width/2,y:b+(y-b)*j/count-width/2,w:width,h:width});
 }
}
// Centre lines traced in metres against the 96 × 54 painting.
road(1.65,[[1,27.5],[4,27],[11,28.5],[15,28.2],[19,26.2],[24,25.5],[28,25]]);
road(1.45,[[27.4,28],[28,31],[29.3,34.6],[27,38.8],[27.6,40],[33.1,42],[34.7,46.5],[37,47.8],[43,49.2],[56,49.2],[62.5,46.8],[66.5,42.8],[66.5,40.8],[63.2,36.3],[65.8,32.7],[66,27.4],[68.3,25.7],[71.8,24],[72.6,20.6],[78.1,17.6],[80,16.8]]);
road(1.35,[[29,30.8],[35.4,29.2],[39.3,29.1],[42.8,27.4],[45,24.4],[48,23.1],[51,22.4],[52.8,20.3],[52.6,18.1],[51.5,15.1],[53,11.7],[53,10.4],[55,9.1]]);
road(1.25,[[49,23],[51.6,24.7],[53.3,25.2]]);
road(1.4,[[50.6,31.7],[56,33.5],[60,35],[63.2,36.3]]);
road(1.35,[[35.7,29.2],[39.7,30.4],[41.4,32.2]]);
road(1.5,[[66.6,42.1],[64.5,46.4],[60,48.9],[56,49.2]]);
// Courtyard, stone circle, excavation, and the gaps between the wagon and tents.
for(const [x,y,w,h] of [
 [16.4,25.3,10,1.4],[20.5,23.8,14.2,1.4],[24.7,25,10.2,2],[25.8,26.7,6.2,1.5],[26,28,3.1,2.1],[29,22,5.5,2.2],[31,21,4,2],
 [54.5,9,12.5,2.7],[57.5,8,6,1.3],[58.4,11.6,5.6,1.1],
 [41.8,46.5,14.7,2.8],[48.6,43.2,3,4.4],[55,46.1,5.1,2.2],
 [73,20.6,9.5,1.6],[73,21.9,2,4.6],[74,24.4,9.5,1],[79,23.5,7,1],[83.7,24,3.5,3.4],[81.9,26,2.7,2],[75.4,28,8.6,2.3],[74,26.4,2.8,2.6],[80,29.8,10.4,1.5],[89.7,27.6,2.4,3],[7,26.7,4,1.5]
])floorAreas.push({x,y,w,h});
const base={id:ID,name:'Tây Thành Giao',subtitle:'Dịch Trạm Tây Thành',width:96,height:54,minLevel:60,maxLevel:64,levelLabel:'Quái Lv.60 – 64',color:'#739455',spawn:{x:4,y:27},npcs,portals,props:[],obstacles:[],resources:[],floorAreas};
const sites=[[0,60,33,29.5],[0,61,39.2,30.2],[0,60,31.6,41.4],[0,61,37,47.6],[0,62,45,47],[0,62,50.4,45.6],[0,61,57,47.6],[1,61,46,24],[1,62,52.2,17],[1,61,53.5,9.5],[1,62,61,10],[1,63,66.4,10],[1,63,56.5,10.7],[1,62,54.8,33.2],[2,63,65,34],[2,64,65.7,44.1],[2,63,70.9,24.5],[2,64,78,17.6],[2,63,85,25],[2,64,90,30]];
function generate(seed){
 const encounters=sites.map(([i,level,x,y],j)=>{
  const type=types[i],members=[{type,level},{type,level}];
  if((j+seed)%3===0)members.push({type:level===63?'westHexer':type,level});
  return {id:'west-pack-'+j,x,y,name:profiles[i][0],icon:W.FOES[type].icon,members,reward:members.reduce((n,m)=>n+W.enemyXP(m),0)};
 });
 return {...base,encounters};
}
W.registerZone(base,{generate,levels:[60,64],resources:{}});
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
