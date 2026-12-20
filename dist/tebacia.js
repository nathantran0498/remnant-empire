// The painted streets use a 1050 × 609 reference frame (10.5 px per world unit).
(function(root){
'use strict';
const W=root.RemnantWorld,id='tebacia',west='west-relay',minLevel=65,name='Vương Thành Tebacia';
const entrance={id:'portal-west-tebacia',x:81.4,y:16.4,name,destination:id,arrivalPortalId:'portal-tebacia-west',color:'#ffdc85'};
W.PORTALS[west].push(entrance);
const portals=[{id:entrance.arrivalPortalId,name:'Tây Thành Giao',destination:west,arrivalPortalId:entrance.id,x:2.2,y:30.8,color:'#a6e3ab'}];

const citizens=[
 ['nathan','Đại Tướng Nathan',50,21.1,'Từ bậc thềm này ta trông thấy cả bốn cổng thành. Điều ta lo nhất lại nằm ngoài tầm mắt, trên con đường ngươi vừa đi qua.'],
 ['merlin','Tể Tướng Merlin',44.2,22.6,'Mỗi sáng ta đếm xe lương vào Cổng Tây. Mỗi chiều ta đếm số xe có thể gửi trở lại tiền đồn.'],
 ['minh','Thái Sư Minh',54.5,22.6,'Thuở ta còn trẻ, người ta trồng bốn hàng cây dọc con đường này để lính xa nhà biết mùa xuân đã về.'],
 ['vanah','Thái Phó Vanah',59.5,21.6,'Sứ thần đang đợi ở nhà khách phía tây. Trước khi diện kiến đại tướng, ta muốn nghe chính miệng ông ấy kể lại chuyến đi.'],
 ['faustino','Thợ rèn Faustino',39.95,30.2,'Đặt vũ khí lên đe đi. Chỉ cần nghe tiếng gõ, ta sẽ biết nó có chịu nổi trận sau hay không.','Tiệm rèn','⚒'],
 ['angus','Angus',59.1,30.2,'Lá mới hái ở bờ suối phải sắc ngay trong ngày. Ngươi cần mang theo loại thuốc nào?','Dược phẩm','✚'],
 ['jamison','Đô uý Jamison',71.5,29.1,'Ở thao trường này, ta dạy các ngươi biết giữ lưng cho đồng đội.','Huấn luyện','⚑'],
 null, // the four gates share one sentry
 ['berkins','Berkins',23,31.4,'Táo mới về sáng nay đấy! Cả đoàn xe phải xếp hàng từ tận đầu cầu.'],
 ['nathalie','Nathalie',26.6,34.2,'Tôi dành những cành hoa đẹp nhất cho quân y xá. Qua quảng trường rồi đi về phía đông là tới.'],
 ['anya','Anya',32.4,41.6,'Ở phố này, nhà nào cũng có một cây hồng trước cửa. Mùa hoa rụng, quét sân cả ngày cũng chẳng xuể.'],
 ['gadot','Quân y trưởng Gadot',80.7,27.8,'Thương binh từ tiền đồn vừa tới. Xin nhường lối cho những người khiêng cáng.'],
 ['huth','Huth',63.5,40.8,'Gỗ sồi tốt phải để khô trọn hai mùa. Ta vẫn còn một ít để sửa bánh xe cho trạm ngựa.'],
 ['teh-albaz','Sứ thần Teh-Albaz',37.2,19.7,'Gió trên đường về mang theo hương hoa. Đã lâu lắm rồi ta mới được đón mùa xuân ở Tebacia.'],
 ['tebacia-beggar','Kẻ ăn mày',48.9,45.1,'Ngồi gần cổng, ta nghe đủ chuyện. Có người vào thành giữa ban ngày mà chỉ chịu đi khi đèn đã tắt.'],
 ['coach-tebacia','Xa Phu Vương Thành Tebacia',16.9,29.6,'Ngựa vừa thay móng. Ngươi muốn lên đường ngay chứ?','Xa Phu','⌖']
];
const npcs=[];
citizens.forEach((entry,figure)=>{
 if(!entry)return;
 const [id,name,x,y,quote,service,icon='✦']=entry;
 npcs.push({id,name,x,y,quote,service,icon,figure,color:figure<4?'#eac576':'#a9cdb1'});
});
const coach=npcs.find(n=>n.id==='coach-tebacia');
W.COACHES[coach.id]=Object.assign(coach,{coach:true,zoneId:id});
for(const [key,x,y] of [['envoy',61.4,32.4],['arenaEnvoy',69.5,33.1]]){
 const npc=W.ZONES.solgaard.npcs.find(n=>n[key]);
 npcs.push({...npc,id:npc.id.replace('solgaard',id),x,y,contactShadow:true});
}
// Keep the map numbers grouped by purpose, independent of the art atlas.
const directory=[
 ['Bộ chỉ huy',['nathan','merlin','minh','vanah']],
 ['Dịch vụ',['coach-tebacia','faustino','angus','jamison','signature-envoy-tebacia','arena-envoy-tebacia']],
 ['Cư dân',['berkins','nathalie','anya','gadot','huth','teh-albaz','tebacia-beggar']]
];
let number=0;
for(const [,ids] of directory)for(const key of ids)npcs.find(n=>n.id===key).number=++number;
const sentries=[[15.1,30.2],[15.8,32.5],[85.1,30.2],[85.1,32.5],[47.8,8.1],[52.3,8.1],[48.6,52.8],[51.8,52.8]]
 .map(([x,y],i)=>({x,y,id:'tebacia-guard-'+i,kind:'npc',figure:7}));

// Rasterise just the public space once. Navigation and tap tests then cost one
// byte lookup, irrespective of how many houses or trees are in the painting.
let streets;
function makeStreets(){
 const mask=new Uint8Array(1050*609);
 function road(r,...path){
  for(let i=2;i<path.length;i+=2){
   const x=path[i-2],y=path[i-1],dx=path[i]-x,dy=path[i+1]-y,len=dx*dx+dy*dy;
   for(let b=Math.max(0,y+Math.min(0,dy)-r);b<=Math.min(608,y+Math.max(0,dy)+r);b++){
    for(let a=Math.max(0,x+Math.min(0,dx)-r);a<=Math.min(1049,x+Math.max(0,dx)+r);a++){
     const t=Math.min(1,Math.max(0,((a-x)*dx+(b-y)*dy)/len));
     if((a-x-t*dx)**2+(b-y-t*dy)**2<=r*r)mask[b*1050+a]=1;
    }
   }
  }
 }
 // Bridge, stable yard and winding aisles between the awnings.
 road(7,3,324,62,318,124,326,188,330,255,329,271,325,326,320,368,318,440,330,470,332);
 road(5,191,331,194,324);
 road(6,173,328,174,299,175,291);
 road(5,207,294,272,293,296,292,329,293,334,319);
 road(8,341,319,361,317,422,318,444,326);
 road(5,310,327,318,346,353,351,366,349,382,332,393,332,433,338);
 road(5,317,348,307,354,306,361,285,360,267,352,260,334);
 road(7,287,373,311,373);
 road(6,262,378,265,360,259,353,259,329);
 road(8,292,369,263,375,264,395,278,424,286,443);
 road(6,368,349,372,327,388,322);
 road(6,365,352,366,377,404,377,432,378,436,337);
 // The fence has two openings. Skirt the targets and tents on the way through.
 road(7,582,333,625,331,648,333);
 road(8,666,329,697,328,706,315,763,309,772,336,818,334);
 road(7,840,333,858,333,908,326,967,324,1046,320);
 road(10,945,324,962,305,994,297,1014,320,1027,340);
 road(7,635,331,645,331,645,359);
 road(5,647,286,667,274,694,274,724,277,734,281);
 road(4,676,376,746,376);
 road(5,611,329,607,369,628,382,661,382,695,378);
 road(5,838,351,838,288,855,285,885,306);
 road(7,619,331,619,302,650,286,693,281,733,282,784,278,805,278);
 road(7,860,331,847,329,846,293,863,283);
 road(8,667,330,668,308,682,301,768,301,774,339);
 road(9,695,303,700,335,721,351,750,352,758,340);
 road(8,700,340,726,343,763,340);
 road(7,741,350,741,380);
 road(5,733,304,735,282,733,275);
 // Royal court and the two avenues around the palace to the north gate.
 road(15,527,291,527,209);
 road(9,525,209,525,197);
 road(11,442,236,479,236,524,232,570,236,609,231);
 road(7,449,237,413,220,393,210,389,184,403,148,421,116,446,96,484,89,528,87,580,89,608,96,632,116,651,147,665,193,655,212,602,232);
 road(9,526,88,526,4);
 // End these alleys at the gardens. The canopies between them are not streets.
 road(5,394,209,386,212);
 road(5,345,231,330,224,314,218,296,217);
 road(5,330,291,335,271,343,267);
 road(5,297,217,270,215,228,214,209,217,180,252,172,270,172,330);
 road(5,757,231,783,231,810,222,849,216,875,241,886,280,886,322);
 // South boulevard and residential streets.
 road(16,526,383,526,483);
 road(10,526,476,526,605);
 road(7,351,439,378,423,397,405,420,393,448,381,462,377);
 road(6,523,489,489,497,449,505,386,503,349,496,339,465,349,444);
 road(5,349,443,328,438,285,441,269,450,253,453);
 road(6,524,493,584,504,648,505,698,505,751,500,752,463,772,441,757,409,748,383,743,376);
 road(6,752,463,715,468,703,462,693,456,685,450,674,446,664,436,670,424,677,420);
 road(6,696,382,742,376,785,375,829,374,840,363,845,358,851,331);
 // Keep the raised fountain, terrace wall and flowerbeds impassable.
 for(let y=273;y<=403;y++)for(let x=445;x<=608;x++){
  if(((x-526)/78)**2+((y-338)/60)**2<=1)mask[y*1050+x]=1;
  if(((x-525)/47)**2+((y-337)/34)**2<=1||x>=513&&x<=539&&y>=288&&y<313)mask[y*1050+x]=0;
 }
 excludeProps(mask);
 return mask;
}
function floorTest({x,y}){
 streets??=makeStreets();
 return !!streets[Math.round(y*10.5)*1050+Math.round(x*10.5)];
}
// Pixel coordinates follow the same reference as the streets. Reject foot
// positions inside raised objects and clip silhouettes only on the far side.
const fronts=[
 // Tents and awnings
 [260,354,264,333,279,324,311,333,308,353,287,358],
 [324,342,331,325,359,322,371,330,367,340,344,345],
 [371,364,374,346,393,334,417,344,416,368,393,372],
 [300,361,319,347,352,357,357,374,338,385,311,378],
 // Forge, anvils, stable and flower beds
 [344,305,351,277,398,252,438,283,439,306,421,310,361,308],
 [388,318,388,311,407,310,414,317,409,320],
 [202,290,202,282,278,282,278,290],
 [198,320,202,304,236,298,325,298,329,302,328,315,283,320],
 [182,302,188,278,198,300,198,319,182,319],
 // Stables, west guesthouse, east tenements and infirmary
 [195,280,195,255,215,239,219,224,305,224,320,230,322,257,328,265,325,286,281,286],
 [324,258,326,237,352,237,352,231,359,231,359,237,377,237,381,256,376,266,325,266],
 [408,254,421,231,445,240,472,264,468,289,436,285],
 [575,270,623,230,640,243,638,258,591,291,576,280],
 [638,240,644,223,664,223,664,217,671,217,671,223,710,226,723,239,722,266,644,258],
 [732,257,746,233,763,250,762,265,731,265],
 [774,276,776,246,784,246,788,236,858,236,864,260,861,276],
 [626,321,633,307,654,298,656,320],
 [628,376,625,353,652,343,659,372,644,377],
 // Pennants, palisades, training equipment and field tent
 [655,351,655,282,660,282,660,351],
 [829,343,827,282,832,282,834,343],
 [665,289,666,280,727,280,726,289],
 [744,289,744,281,823,281,824,289],
 [661,371,661,362,731,362,731,371],
 [752,371,752,362,831,362,831,371],
 [672,348,681,326,691,331,693,350],
 [716,334,715,320,760,318,761,334],
 [776,318,787,293,815,295,822,323,797,327],
 [794,363,794,351,821,344,824,361],
 // Southwest, including the narrow lane from Anya to the plaza
 [190,382,195,341,228,341,228,334,233,334,233,341,252,341,260,369,247,385],
 [208,444,216,413,243,390,262,407,273,435,251,448],
 [237,502,242,475,259,457,294,457,294,448,301,448,301,459,322,459,325,503],
 [278,406,304,379,319,386,344,386,344,379,351,379,351,386,368,387,373,403,366,431,289,432],
 [347,476,351,449,369,442,383,445,412,445,417,439,431,446,437,478,397,489],
 [402,425,406,406,422,396,436,400,441,400,441,394,447,394,447,400,475,400,482,421,484,472,437,467],
 // Southeast, either side of the bell tower
 [574,438,575,411,587,398,598,398,611,379,630,388,654,388,658,412,657,433],
 [575,481,581,442,613,428,641,451,643,484],
 [678,436,685,419,701,398,735,405,745,446,715,453],
 [763,411,763,386,800,380,804,390,817,390,826,376,858,375,862,410,858,438,801,441],
 [648,483,649,465,664,451,694,458,702,467,703,494,661,497],
 [760,498,760,465,792,442,806,449,852,448,867,438,888,457,888,497],
 // Deer fountain
 [482,350,484,324,503,315,510,314,512,289,540,286,540,314,562,322,569,342,546,364,509,365]
];
// Spires and projecting eaves hide the far lane but leave it passable.
// Trace the visible ridge separately from the footprint where they differ.
const overhangs=[
 [236,302,245,292,275,292,308,287,329,299,328,308,236,308],
 [442,158,442,138,453,105,463,138,463,158],
 [466,158,466,116,477,75,488,116,488,158],
 [484,161,488,110,513,109,524,93,527,77,530,93,541,109,566,110,569,161],
 [566,158,566,116,577,75,589,116,589,158],
 [592,158,592,138,602,105,613,138,613,158],
 [215,248,218,215,261,215,261,212,269,212,269,215,303,215,325,235,322,253],
 [813,252,815,224,823,214,825,214,833,224,835,252],
 [604,421,611,376,630,387,655,387,658,412],
 [709,423,709,392,718,369,727,392,727,423],
 [761,402,765,382,787,382,801,378,809,395],
 [818,415,826,374,858,374,879,351,898,371,899,402],
 [351,467,354,443,368,431,372,431,372,435,382,444,379,467],
 [647,480,647,461,666,446,666,441,671,441,671,447,694,451,708,470,697,481]
];
const silhouettes=[];
function outline(points,footprint='solid'){
 const xs=points.filter((_,i)=>!(i%2)),ys=points.filter((_,i)=>i%2);
 silhouettes.push({points,footprint,left:Math.min(...xs),right:Math.max(...xs),top:Math.min(...ys),base:Math.max(...ys)});
}
for(const p of fronts)outline(p);
for(const p of overhangs)outline(p,'overhang');
for(const [x,y] of [[444,289],[610,289],[437,336],[613,336],[498,222],[557,222],[500,389],[551,389],[710,338],[776,338]]){
 outline([x-4,y+32,x-4,y,x+4,y,x+4,y+32],'pole');
}
function excludeProps(mask){
 for(const {points:p,footprint,left,right,top,base} of silhouettes){
  if(footprint==='overhang')continue;
  const low=footprint==='pole'?base-5:top; // Only the base of a pennant blocks movement.
  for(let y=low;y<=base;y++)for(let x=left;x<=right;x++){
   if(!mask[y*1050+x])continue;
   let inside=false;
   for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){
    if((p[i+1]>y)!==(p[j+1]>y)&&x<p[i]+(y-p[i+1])*(p[j]-p[i])/(p[j+1]-p[i+1]))inside=!inside;
   }
   if(inside)mask[y*1050+x]=0;
  }
 }
}
function clipActor(g,p,paintBehind){
 const x=p.x*10.5,y=p.y*10.5;
 // East and west have open roads. Only north and south have arches.
 if(p.figure!==7&&x>491&&x<560&&(y<83||y>477&&y<556)){
  const top=y<83?57:520;
  W.clipForeground(g,100,58,()=>{
   g.rect(494/10.5,(top-30)/10.5,64/10.5,61/10.5);
   g.moveTo(513/10.5,(top+31)/10.5);
   g.lineTo(513/10.5,(top+11)/10.5);
   g.quadraticCurveTo(526/10.5,(top-9)/10.5,539/10.5,(top+11)/10.5);
   g.lineTo(539/10.5,(top+31)/10.5);
  },paintBehind);
 }
 for(const f of silhouettes){
  if(y>=f.base||y<f.top-4||x<f.left-10||x>f.right+10)continue;
  W.clipForeground(g,100,58,()=>{
   g.moveTo(f.points[0]/10.5,f.points[1]/10.5);
   for(let i=2;i<f.points.length;i+=2)g.lineTo(f.points[i]/10.5,f.points[i+1]/10.5);
   g.closePath();
  },paintBehind);
 }
}
const lamps=[[14,24.7],[14,32.4],[86.6,24.7],[86.6,32.4],[48,6.6],[52.3,6.6],[48.3,51],[52,51],
 [41.8,31.5],[58.5,31.5],[47.2,21.4],[53,21.4],[47.4,37.4],[52.6,37.4],[38,28.1],[78.4,25.7],[50.2,16.5]];
W.registerZone({id,name,subtitle:'Kinh đô mùa xuân',levelLabel:'Khu an toàn · Từ Lv'+minLevel,minLevel,width:100,height:58,
 spawn:{x:4,y:30.6},npcs,directory,portals,sentries,lamps,floorTest,clipActor,backdropKey:'world-tebacia',fixedTerrain:true,
 props:[],obstacles:[],encounters:[],resources:[],color:'#87a567'});
})(globalThis);
