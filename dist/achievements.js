(function(root){
'use strict';
const groups=[
 ['Thám hiểm','M12 2 2 21l10-4 10 4Z M12 2v15'],
 ['Chiến đấu','M3 3l4 1 13 15-1 1L4 7Z M21 3l-4 1-4 5m-4 4-6 7 1 1 7-6m4-5 5-3 1-4 M4 14l6 6m4 0 6-6'],
 ['Đồng hành','M12 13a5 5 0 1 0 0-10 5 5 0 1 0 0 10 M4 21a8 7 0 0 1 16 0 M3 6a4 4 0 0 0 1 7l-3 4 M21 6a4 4 0 0 1-1 7l3 4'],
 ['Chế tạo','M2 9h20l-4 5h-4v3l4 3H6l4-3v-3H7Z M7 5h10 M12 2v3'],
 ['Phụ bản','M3 21V11a9 9 0 0 1 18 0v10H3Z M8 21V11a4 4 0 0 1 8 0v10 M12 2v5M3 11h5m8 0h5'],
 ['Đấu trường','M6 3h12v5c0 10-12 10-12 0Z M6 5H2q0 7 5 7m11-7h4q0 7-5 7m-5 4v5m-5 0h10'],
 ['Thành tựu ẩn','M4 10h16v11H4Z M7 10V7a5 5 0 0 1 10 0v3 M12 14v3']
];
const journeys=[
 ['Bước Tới Rừng Già','Rừng rậm Irrawa','irrowa'],
 ['Chơi Với Cá Sấu','Đầm lầy Taxorr','taxorr'],
 ['Hậu Phương Vững Chãi','Hậu tuyến Bolspock','bolspock'],
 ['Bên Kia Chiến Tuyến','Tiền đồn Biên giới','frontier'],
 ['Cánh Đồng Hoa','Thung lũng Mawles','mawles'],
 ['Thủy Động Sau Thác','Thủy động Mawles','mawles-cave','mawles-cave-depths'],
 ['Thôn Làng Bình Yên','Làng Arragona','arragona'],
 ['Quái Thú Chờ Đợi','Bách Thú Cốc','beast-vale'],
 ['Giữa Nơi Đồng Hoang','Đồng hoang Veyrath','veyrath'],
 ['Thám Hiểm Thủy Lực','Nhà Máy Bỏ Hoang','abandoned-factory','abandoned-factory-depths','abandoned-factory-control'],
 ['Tây Tiến','Tây Thành Giao','west-relay'],
 ['Cờ Bay Trên Vương Thành','Vương Thành Tebacia','tebacia'],
 ['Sóng Vỗ Bờ Đông','Bờ Biển Phía Đông','east-coast'],
 ['Dưới Bóng Lôi Tháp','Nam Thành Giao','south-outskirts']
];
const all=[];
function add(group,key,goal,name,description,title='',zones=null){
 all.push({id:key+'-'+goal,group,key,goal,name,description,title,zones});
}
for(const [name,area,...zones] of journeys)add(0,zones[0],zones.length,name,
 zones.length===1?'Đặt chân tới '+area:'Đến cả '+zones.length+' tầng của '+area,'',zones);
function series(group,key,goals,names,action,title){
 goals.forEach((goal,i)=>add(group,key,goal,names[i],action.replace('#',goal),i===goals.length-1?title:''));
}
series(1,'kills',[100,500,2000],['Nhập Nghề Thợ Săn','Khuynh Đảo Chốn Thành','Chấn Động Thiên Hạ'],'Tiêu diệt # quái vật thường','Thợ Săn Cuồng Nộ');
series(1,'minis',[5,30,100],['Thợ Săn Tiền Thưởng','Thợ Săn Cấp Cao','Không Hề Sợ Hãi'],'Hạ gục Miniboss # lần','Thú Săn Mồi');
add(1,'survive',50,'Kẻ Sống Sót Cuối Cùng','Thắng 50 trận trước đối thủ bằng cấp hoặc cao hơn khi còn tối đa 5% Máu','Kẻ Sống Sót');
add(1,'unassisted',50,'Tay Không Đánh Giặc','Thắng 50 trận trước đối thủ bằng cấp hoặc cao hơn mà không dùng thuốc','Đấu Sĩ Tay Đôi');
add(2,'soloTraveler',300,'Lữ Khách Độc Hành','Thắng 300 trận có địch bằng cấp hoặc cao hơn khi không mang Đồng Hành. Không tính Đấu Trường.','Lữ Khách Độc Hành');
series(2,'companions',[1,5,10],['Con Đường Độc Đạo','Có Thêm Đồng Đội','Doanh Trại'],'Mở khóa # Đồng hành','Thủ Lĩnh');
const companionHonors=[
 ['anastasia',100,'Thuật Nữ Tâm Linh','Cùng Anastasia Le Fay kích hoạt Điên Loạn 100 lần','Khoá Tâm Trí'],
 ['bruno',150,'Đạo Chích Kiêu Ngạo','Để Bruno de la Fluente đánh chí mạng 150 lần','Canh Bạc Kiêu Ngạo'],
 ['carlia',3000,'Tiếng Đàn Mộng Mơ','Cùng Carlia Toccata hồi Máu và tạo Khiên Ảo với tổng giá trị 3.000 điểm','Khúc Nhạc An Lành'],
 ['cynthia',200,'Hạt Sư Kiêu Nữ','Cùng Cynthia Aphelion chọn Tâm Kiếm làm nguồn thi triển kỹ năng 200 lần','Linh Kiếm Hộ Thân'],
 ['fleurdelys',200,'Vũ Phong Thần Tỷ','Cùng Fleurdelys kích hoạt Thuỷ Ấn 200 lần','Thuỷ Phong Giao Hoà'],
 ['robin',2500,'Bóng Ma Tóc Đỏ','Cùng Robin Black gây 2.500 sát thương từ Chảy Máu hoặc Vết Thương Sâu','Vũ Điệu Ma Pháp'],
 ['samaira',150,'Bông Hồng Tử Thần','Cùng Samaira Raven và Quỷ Cẩu chiến đấu trong 150 trận','Bông Hồng Hào Hoa'],
 ['sativa',250,'Dược Sư Kỳ Bí','Cùng Sativa Somniferum gây Dị Độc 250 lần','Trói Buộc Linh Hồn'],
 ['wrathnar',2500,'Chiến Binh Công Lý','Để Wrathnar nhận tổng cộng 2.500 điểm Khiên Ảo','Hộ Pháp Kim Cang'],
 ['zagreus',250,'Cơn Thịnh Nộ Talos','Cùng Zagreus Aphelion đặt dấu ấn Điện Kích lên địch 250 lần','Bão Tố Nổi Dậy'],
 ['irisha',2500,'Hồng Diễm Linh Hồ','Cùng Irisha Nefares gây 2.500 sát thương từ dấu ấn Hoả Hồ','Hồng Hoả Hồ Ly']
];
for(const [id,goal,name,description,honor] of companionHonors)add(2,id,goal,name,description,honor);
series(3,'materials',[10,50,200],['Nhập Môn Luyện Kim','Luyện Kim Nâng Cao','Bậc Thầy Luyện Kim'],'Luyện thành công nguyên liệu # lần','Bậc Thầy Luyện Kim');
series(3,'gear',[5,30,100],['Nhập Môn Chế Tạo','Bếp Lò Bỏng Cháy','Bậc Thầy Chế Tạo'],'Chế tạo trang bị # lần','Bậc Thầy Chế Tạo');
series(3,'cooking',[5,20,100],['Làm Quen Với Bếp','Bếp Lửa Lữ Hành','Yến Tiệc Hoàng Gia'],'Nấu thành công # món ăn, không tính sơ chế','Vua Đầu Bếp');
series(3,'alchemy',[5,20,100],['Dược Đồng Tập Sự','Lương Y Hành Cước','Diệu Thủ Hồi Xuân'],'Điều chế thành công # bình thuốc','Thần Y Tebacia');
series(3,'gathering',[20,100,500],['Góp Nhặt Dọc Đường','Đầy Giỏ Trở Về','Kho Báu Giữa Thiên Nhiên'],'Thu thập gỗ, đá hoặc quặng tại # điểm trên bản đồ','Bậc Thầy Thu Thập');
series(4,'dungeons',[1,10,25],['Vượt Vũ Môn','Người Khai Quật','Nhà Khảo Cổ'],'Vượt phụ bản # lần','Nhà Khảo Cổ');
for(const [place,name] of [[50,'Đấu Sĩ Ngoan Cường'],[10,'Vang Danh Tam Giới'],[1,'Hùng Bá Thiên Hạ']])
 add(5,'top'+place,1,name,'Lọt vào Top '+place+' Đấu trường',place===1?'Hùng Bá Thiên Hạ':'');
add(5,'champion',1,'Bá Vương','Kết thúc mùa giải ở hạng Thách Đấu','Bá Vương');
const titles=all.filter(a=>a.title),byId=new Map(titles.map(a=>[a.id,a]));
const title=id=>byId.get(id)?.title||'';
const count=n=>Number.isSafeInteger(n)&&n>0?n:0;
function state(p){
 if(!p.achievements||typeof p.achievements!=='object'||Array.isArray(p.achievements)){
  // Old saves keep one respawn timestamp per defeated miniboss, not the full kill history.
  const minis=Object.values(p.world?.minibossRespawnAt||{}).filter(t=>t>0).length;
  p.achievements={minis};
 }
 return p.achievements;
}
function addCount(p,key,n=1){
 const s=state(p);s[key]=count(s[key])+count(n);
}
function sync(p){
 const s=state(p),world=p.world;
 // Positions are initialized for every map. Seeds are generated only on entry.
 for(const a of all)if(a.zones)for(const id of a.zones)
  if(id===world?.zoneId||world?.seeds?.[id]>0)s[id]=1;
 s.companions=Math.max(count(s.companions),Object.values(p.companions?.roster||{}).filter(c=>c.unlocked).length);
 if(!earned(p,s.title))delete s.title;
 return s;
}
function progress(p,a){
 const s=state(p);
 return Math.min(a.goal,a.zones?a.zones.filter(id=>s[id]===1).length:count(s[a.key]));
}
function earned(p,id){const a=byId.get(id);return !!a&&progress(p,a)===a.goal;}
function equip(p,id){
 if(id&&!earned(p,id))return false;
 if(id)state(p).title=id;else delete state(p).title;
 return true;
}
function arena(p,live){
 const s=state(p),K=root.RemnantRanked;
 function place(n){if(n>0)for(const goal of [50,10,1])if(n<=goal)s['top'+goal]=1;}
 if(live.mine?.placed)place(K.top50(live.board,live.number).findIndex(row=>row.self)+1);
 for(const row of live.past){
  if(!row.placed||row.number>=live.number)continue;
  place(finalPosition(row));
  if(K.rankAt(row.rating).index===9)s.champion=1;
 }
}
function finalPosition(row){
 const players=Array(Math.min(50,count(row.players))).fill({rating:0});
 return row.position+root.RemnantRanked.top50(players,row.number).filter(b=>b.bot&&b.rating>row.rating).length;
}
function victory(p,actor,opponentLevel,usedMedicine){
 if(!actor||!(opponentLevel>=actor.level))return;
 if(actor.hp>0&&actor.hp*20<=actor.maxhp)addCount(p,'survive');
 if(!usedMedicine)addCount(p,'unassisted');
}
function dungeon(p,members,bossType){
 addCount(p,'kills',members.filter(m=>m.type!==bossType).length);
 if(members.some(m=>m.type===bossType))addCount(p,'dungeons');
}
// Bind to the actual party seat, even when several players bring the same companion.
// Pending credit stays on the actor across ranked snapshots. Party replays rebuild it.
function battleHonors(main,allies,enemies,activeId,members,ranked){
 const seat=members?.findIndex(m=>m.self);
 const player=members?[main,...allies].find(a=>a.seat===seat&&!a.companionId&&!a.summonerId):main;
 if(!player||seat===-1)return {};
 const unit=allies.find(a=>a.team==='hero'&&a.companionId&&a.controllable&&!a.summonerId&&!a.sativaReanimated&&
  (members?a.seat===seat:a.companionId===activeId));
 const brought=members?members[seat].team?.companion:activeId;
 const solo=!ranked&&!unit&&!brought&&enemies.some(e=>e.team==='enemy'&&!e.summonerId&&e.level>=player.level);
 return {unit,solo};
}
function companionEvent(unit,type,data){
 if(!unit)return;
 const {source,target,effect,amount}=data;
 const hostile=target&&target.team!==unit.team&&!target.magnetAnchor;
 let credit=0;
 switch(unit.companionId){
  case 'anastasia':
   if(source===unit&&hostile&&type==='effect'&&effect.type==='madness'&&data.newMadness)credit=1;
   break;
  case 'bruno':
   if(source===unit&&hostile&&type==='criticalHit')credit=1;
   break;
  case 'carlia':
   if((type==='heal'&&(data.healer||source)===unit)||(type==='shield'&&source===unit))credit=amount;
   break;
  case 'cynthia':
   if(source===unit&&type==='anchorCast')credit=1;
   break;
  case 'fleurdelys':
   if(source===unit&&hostile&&type==='waterBurst')credit=1;
   break;
  case 'irisha':
   if(source===unit&&hostile&&type==='damage'&&effect==='foxFire')credit=amount;
   break;
  case 'robin':
   if(source===unit&&hostile&&type==='damage'&&(effect==='bleed'||effect==='deepWound'))credit=amount;
   break;
  case 'samaira':
   if(source===unit&&type==='houndArrival'&&target.species==='soulHound'&&target.summonerId===unit.id)unit.honorValue=1;
   return;
  case 'sativa':
  case 'zagreus':
   if(source===unit&&hostile&&type==='effect'&&effect.type===(unit.companionId==='sativa'?'mutantPoison':'zagCharge')&&
    effect.stacks>(data.previousStacks||0))credit=1;
   break;
  case 'wrathnar':
   if(target===unit&&type==='shield')credit=amount;
 }
 if(Number.isFinite(credit)&&credit>0)unit.honorValue=(unit.honorValue||0)+credit;
}
function settleBattle(p,battle,win,fight){
 if(!battle||battle.settled)return false;
 const {unit,solo}=battle;
 const record=solo&&win?['soloTraveler',300]:unit?.honorValue&&companionHonors.find(([id])=>id===unit.companionId);
 battle.settled=true;
 if(!record)return false;
 if(fight!=null){
  if(!p.tombParty||p.tombParty.lastHonorFight>=fight)return false;
  p.tombParty.lastHonorFight=fight;
 }
 const [key,goal]=record,s=state(p);
 s[key]=Math.min(goal,count(s[key])+(solo?1:Math.floor(unit.honorValue+1e-9)));
 if(unit)delete unit.honorValue;
 return true;
}
// The same small crest identifies a title in the collection and over its wearer.
const crests={
 kills:['#ff673e','#ffcf9e','M2 4Q9 7 11 18L5 10Z M8 2Q17 7 18 22L12 10Z M16 3Q23 8 22 16L18 9Z'],
 minis:['#ffd048','#fff2b0','M2 5Q12 6 22 2Q19 16 8 15Z M4 16 9 20 17 18 M12 7 14 10 12 14 10 10Z'],
 survive:['#ff6488','#ffdae6','M12 22C7 17 2 13 2 8C2 2 9 1 12 6C15 1 22 2 22 8C22 13 17 17 12 22Z M3 12H8L10 9 13 15 15 12H21'],
 unassisted:['#90caff','#ebf8ff','M4 3 8 4 20 21 M20 3 16 4 4 21 M2 14 10 20 M22 14 14 20'],
 companions:['#6ae4af','#d3ffea','M5 2V22 M5 5Q9 1 15 5Q18 7 22 4L20 14Q17 17 12 14Q8 12 5 15Z M11 8 14 10'],
 materials:['#6fe7ff','#c2fbff','M7 3H17 M9 3V10L3 19Q2 22 6 22H18Q22 22 21 19L15 10V3 M6 15Q10 13 13 15T18 15'],
 gear:['#ffad52','#ffe4b5','M10 2H14L15 5 19 4 21 8 19 10V14L21 16 19 20 15 19 14 22H10L9 19 5 20 3 16 5 14V10L3 8 5 4 9 5Z M16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12Z'],
 cooking:['#ffae4e','#fff2c4','M5 15C-1 14 1 5 7 6C8 0 16 0 17 6C23 5 25 14 19 15V21H5Z M5 17H19 M9 17V12 M15 17V12'],
 alchemy:['#47ebca','#d6fff6','M12 2C10 6 4 11 4 15A8 7 0 0 0 20 15C20 11 14 6 12 2Z M12 10V18 M8 14H16'],
 gathering:['#aceb62','#f5ffc6','M3 12L6 21H18L21 12Z M1 12H23 M12 12C4 12 4 4 4 4Q12 4 12 12Q12 2 21 2Q21 11 12 12 M9 15V18 M15 15V18'],
 dungeons:['#7edccb','#ffe5ab','M4 2H20 M4 22H20 M6 3Q6 9 12 12Q18 9 18 3 M6 21Q6 15 12 12Q18 15 18 21 M8 6H16 M8 19H16'],
 top1:['#c693ff','#f5e3ff','M1 12 6 5 11 12 6 19Z M9 5 22 2 18 8 12 10 M13 13 20 10 16 16 11 17 M11 20 15 19 11 23'],
 champion:['#ffd35b','#fff5c2','M2 6 8 11 12 2 16 11 22 6 19 18H5Z M6 22H18 M12 10 14 13 12 16 10 13Z'],
 soloTraveler:['#ffbc62','#fff2c3','M12 1 15 9 23 12 15 15 12 23 9 15 1 12 9 9Z M12 8 15 12 12 16 9 12Z M4 7Q6 4 8 4 M16 20Q19 19 20 16'],
 anastasia:['#d383ff','#f7d7ff','M1 12Q12 -1 23 12Q12 25 1 12Z M12 6 16 12 12 18 8 12Z M12 1V4 M12 20V23'],
 bruno:['#ff933f','#ffe394','M12 1 21 12 12 23 3 12Z M12 7 16 12 12 17 8 12Z M2 5 5 2 M19 22 22 19'],
 carlia:['#ffa7d2','#fff3c2','M8 17V6L20 2V14 M8 10 20 6 M8 17a3.5 3 0 1 1-7 1 3.5 3 0 1 1 7-1 M20 14a3.5 3 0 1 1-7 1 3.5 3 0 1 1 7-1'],
 cynthia:['#ff7265','#ffe7aa','M12 1 15 6 12 18 9 6Z M5 14 12 18 19 14 M12 18V23 M2 6 6 12 M22 6 18 12'],
 fleurdelys:['#42dfed','#cdffff','M12 1Q2 13 6 18Q12 25 18 18Q22 13 12 1Z M2 16Q7 10 12 15T22 14 M10 11 12 8'],
 robin:['#aa91ff','#eddfff','M3 2 9 6 19 20 M21 2 15 6 5 20 M2 13 11 21 M22 13 13 21 M12 1V5'],
 samaira:['#ff497f','#ffd7e4','M12 4Q19 0 20 8Q26 14 18 18Q12 25 6 18Q-2 13 4 8Q5 0 12 4Z M4 8Q16 3 17 13Q13 21 8 13Q7 9 13 11 M18 18 17 13 M6 18 8 13'],
 sativa:['#78e68a','#d9ffac','M3 21Q1 2 22 2Q22 23 3 21ZM3 21 17 7 M9 15V8 M9 15H16'],
 wrathnar:['#ff803d','#ffdb88','M12 2 22 6 20 15 12 23 4 15 2 6Z M12 6V18 M6 9 12 13 18 9'],
 irisha:['#ff8e62','#ffe1a5','M2 2 9 7 Q12 6 15 7 L22 2 20 13 12 22 4 13Z M6 11 10 14 M18 11 14 14'],
 zagreus:['#59baff','#ddf8ff','M9 2 2 6V18L9 22 M15 22 22 18V6L15 2 M15 1 6 14H12L9 23 18 10H12Z']
};
const glyphs=new Map();
// Local 24-unit icon space keeps the animations clear of both lines of text.
function crestMotion(g,key,time){
 const phase=time*Math.PI;
 switch(key){
  case 'irisha':g.translate(0,.8*Math.sin(phase*1.2));break;
  case 'cooking':g.rotate(.11*Math.sin(phase));break;
  case 'alchemy':g.translate(0,Math.sin(phase));break;
  case 'gathering':g.rotate(.095*Math.sin(phase*.8));break;
  case 'gear':g.rotate(phase/4);break;
  case 'minis':g.scale(1,1-.76*Math.pow(Math.max(0,Math.cos(phase*.75-2)),56));break;
  case 'survive':{
   const beat=(time%1.6)*10;
   const pulse=1+.17*Math.exp(-((beat-2)**2))+.11*Math.exp(-((beat-4.6)**2));
   g.scale(pulse,pulse);break;
  }
  case 'companions':g.transform(1,Math.sin(phase)*.14,0,1,0,0);break;
  case 'unassisted':g.rotate(.12*Math.sin(phase));break;
  case 'dungeons':g.rotate(Math.PI*Math.max(0,Math.min(1,(time%4-3)*2)));break;
  case 'top1':g.rotate(.18*Math.sin(phase));g.translate(0,-1.6*Math.sin(phase));break;
 }
}
function crestDetail(g,key,time,ink){
 g.fillStyle=ink;
 if(key==='irisha'){
  // Each tail rises away from the name, mirrored by the two crest rails.
  const wave=Math.sin(time*4);
  g.shadowColor='#ff4371';g.shadowBlur=4;
  g.fillStyle='#ff477b';g.beginPath();
  g.moveTo(12,13);g.quadraticCurveTo(6,10,12+wave,1);
  g.quadraticCurveTo(13,5,15,7);g.quadraticCurveTo(17,10,12,13);g.fill();
  g.fillStyle=ink;g.beginPath();g.moveTo(12,12);g.lineTo(10,9);g.lineTo(12,6);g.lineTo(14,9);g.fill();
  for(let i=0;i<2;i++){
   const t=(time*.65+i*.5)%1;
   g.globalAlpha=Math.sin(Math.PI*t);g.strokeStyle=i?ink:'#ff668c';g.lineWidth=2.5-1.5*t;
   g.beginPath();g.moveTo(15,21-10*t);
   g.bezierCurveTo(23,23-12*t,28+wave,14-9*t,25+3*t,9-10*t);g.stroke();
  }
 }else if(key==='cooking'||key==='alchemy'||key==='gathering'){
  for(let i=0;i<2;i++){
   const a=(time*.68+i*.5)%1,x=i?19:5,y=10-11*a;
   g.globalAlpha=Math.sin(a*Math.PI);
   if(key==='cooking'){
    g.strokeStyle=ink;g.lineWidth=1.2;g.beginPath();g.moveTo(x,y);
    g.bezierCurveTo(x-4,y-2,x+3,y-3,x,y-6);g.stroke();
   }else if(key==='alchemy'){
    g.fillRect(x-2,y-.6,4,1.2);g.fillRect(x-.6,y-2,1.2,4);
   }else{
    g.beginPath();g.ellipse(x,y,1.3,2.7,a*4,0,Math.PI*2);g.fill();
   }
  }
 }else if(key==='kills'||key==='materials'){
  for(let i=0;i<3;i++){
   const t=(time*.65+i/3)%1;
   g.globalAlpha=Math.sin(Math.PI*t);
   g.beginPath();
   if(key==='kills'){
    const x=4+6*i+6*t,y=4+15*t;
    g.moveTo(x,y);g.lineTo(x+3,y+4);g.lineTo(x+2,y-2);g.fill();
   }else{
    g.arc(12+Math.sin(t*7+i)*2.5,17-21*t,1.9-t*.6,0,Math.PI*2);g.fill();
   }
  }
 }else if(key==='dungeons'){
  const fall=(time*10)%6;
  g.fillRect(11,time%4<3.25?11+fall:11-fall,2,2);
 }else if(key==='unassisted'||key==='top1'||key==='champion'){
  const royal=key==='champion';
  if(royal){
   g.fillStyle='#ff425d';g.shadowColor='#ff254b';g.shadowBlur=3;
   g.beginPath();g.moveTo(12,9);g.lineTo(15,13);g.lineTo(12,17);g.lineTo(9,13);g.fill();
   g.fillStyle=ink;
  }
  const flash=Math.pow(Math.max(0,Math.sin(time*4)),3);
  g.globalAlpha*=flash;
  g.translate(royal?12:key==='top1'?6:12,royal?2:12);
  g.beginPath();g.moveTo(-6,0);g.lineTo(-1,-1);g.lineTo(0,-6);g.lineTo(1,-1);
  g.lineTo(6,0);g.lineTo(1,1);g.lineTo(0,6);g.lineTo(-1,1);g.fill();
 }
}
function paintCrest(g,key,center,y,half,size,now){
 const [accent,ink,path]=crests[key],time=now*.001;
 if(!glyphs.has(key))glyphs.set(key,new Path2D(path));
 g.save();g.translate(center,y-size*.38);
 const bg=g.createLinearGradient(-half,0,half,0);
 for(const [at,color] of [[0,'#0b101600'],[.14,'#0b1016c7'],[.5,'#0b1016e6'],[.86,'#0b1016c7'],[1,'#0b101600']])bg.addColorStop(at,color);
 const h=size*.78;
 g.fillStyle=bg;g.fillRect(-half,-h,2*half,2*h);
 for(const side of [-1,1]){
  g.save();g.scale(side,1);
  const rail=half-size*1.75,edge=g.createLinearGradient(0,0,rail,0);
  edge.addColorStop(0,accent+'16');edge.addColorStop(.8,accent+'cc');edge.addColorStop(1,ink);
  g.lineWidth=1;g.strokeStyle=edge;g.beginPath();
  for(const sign of [-1,1]){
   g.moveTo(0,sign*h);g.lineTo(rail-5,sign*h);g.lineTo(rail,sign*(h-3));
  }
  g.stroke();
  g.save();g.translate(half-size*.92,0);
  if(side<0&&(key==='carlia'||key==='zagreus'))g.scale(-1,1);
  g.scale(size/20,size/20);crestMotion(g,key,time);g.translate(-12,-12);
  g.strokeStyle='#0c101a';g.lineWidth=4.6;g.stroke(glyphs.get(key));
  g.shadowColor=accent;g.shadowBlur=3+1.5*Math.sin(time*3);g.strokeStyle=accent;g.lineWidth=2.3;g.stroke(glyphs.get(key));
  crestDetail(g,key,time,ink);
  g.restore();
  // Keep moving highlights outside the lettering.
  g.fillStyle=ink;g.strokeStyle=accent;
  const t=(time*.45+(side>0?.5:0))%1;
  g.globalAlpha*=Math.sin(t*Math.PI);
  g.translate(rail*(1-t),side*h);
  g.beginPath();g.moveTo(-3,0);g.lineTo(-.7,-.55);g.lineTo(0,-2.3);g.lineTo(.7,-.55);g.lineTo(3,0);g.lineTo(.7,.55);g.lineTo(0,2.3);g.lineTo(-.7,.55);g.fill();
  g.restore();
 }
 g.restore();
}
// Both lines share an anchor, even near the edge of the map or on a zoomed-out floor.
function paint(g,id,name,x,y,scale,camera,view,self,battle,now=0){
 const honor=title(id),key=byId.get(id)?.key,crest=crests[key];
 const size=Math.max(11,Math.round(.29*scale)),small=crest?Math.min(12,size):size;
 const line=size+(crest?8:4),margin=crest?5:0;
 const top=(y-camera.y)*scale-1.98*scale-(honor?line:0);
 const first=Math.max(size+4+margin+(battle?1.2*scale:0),top);
 g.save();
 g.translate(camera.x,camera.y);g.scale(1/scale,1/scale);
 const font=n=>'bold '+n+'px "Be Vietnam Pro",sans-serif';
 g.font=font(small);
 g.textAlign='center';g.textBaseline='alphabetic';g.lineJoin='round';
 g.strokeStyle='#0d1915';g.lineWidth=3.2;
 const width=view.w*scale,limit=width-14,pad=crest?small*1.9:0;
 const textWidth=Math.min(limit-2*pad,honor?g.measureText(honor).width:0);
 g.font=font(size);
 const half=Math.min(limit,Math.max(g.measureText(name).width,textWidth+2*pad))/2+6;
 const center=Math.max(half,Math.min(width-half,(x-camera.x)*scale));
 function draw(text,at,color,maxWidth=limit){
  g.fillStyle=color;g.strokeText(text,center,at,maxWidth);g.fillText(text,center,at,maxWidth);
 }
 if(honor){
  if(crest)paintCrest(g,key,center,first,textWidth/2+pad,small,now);
  g.font=font(small);draw(honor,first,crest?.[1]||'#ffdb8e',textWidth);g.font=font(size);
 }
 draw(name,first+(honor?line:0),self?'#f6fff1':'#88f2c2');
 g.restore();
 return camera.y+(first-size-margin)/scale;
}
// Only newly crossed milestones belong in the queue. Restoring a save must
// neither announce every historical unlock nor discard an unseen one.
function createAnnouncements(canShow,save){
 const doc=root.document,host=doc.createElement('div');
 host.id='achievement-banner';
 host.setAttribute('role','status');host.setAttribute('aria-atomic','true');
 doc.querySelector('#exploration-field').append(host);
 let owner=null,known=new Set(),timer=0,current=null;
 const completed=p=>all.filter(a=>progress(p,a)===a.goal).map(a=>a.id);
 function reset(p){
  clearTimeout(timer);timer=0;current=null;owner=p;host.replaceChildren();
  if(!p)return;
  const s=sync(p);
  known=new Set(completed(p));
  const restored=Array.isArray(s.pending)?s.pending.filter(id=>known.has(id)):[];
  if(restored.length){s.pending=[...new Set(restored)];schedule();}
  else delete s.pending;
 }
 function collect(p){
  if(!owner)return;
  owner=p; // XP normalization can replace the active profile within the same session.
  const s=state(p);
  for(const id of completed(p))if(!known.has(id)){
   known.add(id);(s.pending??=[]).push(id);
  }
  if(s.pending?.length)schedule();
 }
 function schedule(){if(!timer)timer=root.setTimeout(update,140);}
 function update(){
  timer=0;
  const ready=canShow()&&!doc.hidden&&!doc.querySelector('dialog[open],.world-modal-overlay:not([hidden])');
  if(current){
   current.classList.toggle('honor-paused',!ready);
  }else if(ready){
   const s=state(owner),a=all.find(a=>a.id===s.pending?.[0]);
   if(!a)return;
   s.pending.shift();if(!s.pending.length)delete s.pending;
   current=doc.createElement('div');current.className='honor-arrival';
   // Names and descriptions come exclusively from the local achievement catalog.
   current.innerHTML=`
    <div class="honor-plaque"><span class="honor-sheen"></span></div>
    <div class="honor-medal" aria-hidden="true">
     <svg viewBox="0 0 100 100" fill="none">
      <defs>
       <linearGradient id="honor-gold" x1=".1" y1="0" x2=".8" y2="1">
        <stop stop-color="#fff6c1"/><stop offset=".35" stop-color="#ffcc60"/><stop offset=".6" stop-color="#c78024"/><stop offset=".85" stop-color="#ffdd82"/><stop offset="1" stop-color="#fff3bf"/>
       </linearGradient>
       <g id="honor-laurel" fill="url(#honor-gold)">
        <path d="M50 87Q13 82 9 48Q11 79 50 84Z"/>
        <path d="M11 57Q2 51 7 38Q14 48 11 57M15 66Q4 65 2 53Q11 57 15 66M22 75Q9 76 6 65Q16 68 22 75M34 83Q19 87 14 76Q24 76 34 83M46 86Q35 96 25 86Q36 83 46 86M15 64Q10 55 18 47Q19 57 15 64M22 73Q14 65 21 57Q24 64 22 73M32 80Q23 77 25 67Q32 72 32 80M46 85Q34 85 33 75Q43 78 46 85"/>
       </g>
      </defs>
      <path d="M30 67L24 98L38 90L46 99L50 72L55 99L64 90L77 98L70 67" fill="#20564b" stroke="#d39c49"/>
      <circle cx="50" cy="46" r="34" fill="#142b26" stroke="url(#honor-gold)" stroke-width="3"/>
      <circle cx="50" cy="46" r="29" stroke="#bc8f50" stroke-dasharray="1 2"/>
      <use href="#honor-laurel"/><use href="#honor-laurel" transform="translate(100) scale(-1 1)"/>
      <path d="M50 0L54 9L64 12L54 15L50 24L46 15L36 12L46 9Z" fill="#ffe9a6"/>
      <g stroke="url(#honor-gold)" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" transform="translate(27 23) scale(1.92)"><path d="${groups[a.group][1]}"/></g>
     </svg>
    </div>
    <div class="honor-copy"><small>Hoàn thành thành tựu</small><strong>${a.name}</strong>
    <span>${a.title?'Mở khóa danh hiệu · <b>'+a.title+'</b>':a.description}</span></div>
    <i aria-hidden="true"></i>`;
   host.replaceChildren(current);
   root.RemnantSFX.cue('questDone');
   save();
  }
  if(current||owner?.achievements?.pending?.length)schedule();
 }
 host.addEventListener('animationend',event=>{
  if(event.target!==current||event.animationName!=='honor-arrive')return;
  current.remove();current=null;
 });
 return {reset,collect};
}
function createPanel(bridge){
 const doc=root.document,nav=doc.querySelector('#record-nav'),panel=doc.querySelector('#record-panel');
 const profile=bridge.profile;
 let tab=0,group=0;
 const icon=(i,key)=>`<svg viewBox="0 0 24 24" aria-hidden="true"${crests[key]?' style="color:'+crests[key][0]+'"':''}><path d="${crests[key]?.[2]||groups[i][1]}"/></svg>`;
 function render(){
  const p=profile(),s=sync(p),done=a=>progress(p,a)===a.goal;
  const heading=doc.querySelector('#character-heading .eyebrow');
  if(heading)heading.textContent=title(s.title)||'HỒ SƠ NHÂN VẬT';
  const total=all.filter(done).length,owned=titles.filter(done).length;
  const labels=['Hồ sơ','Thành tựu','Danh hiệu'],counts=['',total+'/'+all.length,owned+'/'+titles.length];
  nav.innerHTML=labels.map((name,i)=>`<button type="button" data-record="${i}" aria-pressed="${i===tab}">${name} <small>${counts[i]}</small></button>`).join('');
  for(const el of doc.querySelectorAll('#character-view > .character-layout,#character-view > .workspace-footer'))el.hidden=!!tab;
  panel.hidden=!tab;
  if(!tab)return;
  if(tab===2){
   const section=(unlocked,label)=>{
    const rows=titles.filter(a=>done(a)===unlocked);
    return `<section class="title-group ${unlocked?'unlocked':'locked'}" aria-label="${label}">
     <h3>${label} <span>${rows.length}</span></h3>
     ${rows.length?`<div class="record-titles">${rows.map(a=>{
      const active=a.id===s.title;
      return `<article class="${active?'wearing':''} ${unlocked?'earned':''}">${icon(a.group,a.key)}<div><b>${a.title}</b><small>${a.name}</small></div>
       ${unlocked?`<button data-wear="${a.id}" ${active?'disabled':''}>${active?'Đang dùng':'Sử dụng'}</button>`:`<button data-find="${a.id}">Xem mốc</button>`}</article>`;
     }).join('')}</div>`:`<p class="title-empty">${unlocked?'Hoàn thành các mốc bên dưới để mở khóa danh hiệu.':'Bạn đã mở khóa tất cả danh hiệu.'}</p>`}
    </section>`;
   };
   panel.innerHTML=`<header><div><small>DANH HIỆU ĐANG DÙNG</small><h2>${title(s.title)||'Chưa chọn danh hiệu'}</h2></div>${s.title?'<button data-wear="">Tháo danh hiệu</button>':''}</header>
    ${section(true,'Đã mở khóa')}${section(false,'Chưa mở khóa')}`;
   return;
  }
  const entries=i=>all.filter(a=>a.group===i);
  const list=entries(group);
  panel.innerHTML=`<div class="record-layout"><nav aria-label="Nhóm thành tựu">${groups.map(([name],i)=>{
   const rows=entries(i);
   return `<button data-group="${i}" aria-pressed="${i===group}">${icon(i)}${name}<small>${rows.length?rows.filter(done).length+'/'+rows.length:'?'}</small></button>`;
  }).join('')}</nav><section><header><h2>${groups[group][0]}</h2>${list.length?`<small>${list.filter(done).length} / ${list.length} hoàn thành</small>`:''}</header>
  ${group===2?'<p class="companion-record-note">Trong tổ đội, chỉ tính thành tích của Đồng Hành bạn mang theo.</p>':''}
  ${list.map(a=>{
    const value=progress(p,a);
    return `<article id="record-${a.id}" tabindex="-1" class="${done(a)?'earned':''}"><i aria-hidden="true">${done(a)?'✓':'◇'}</i>
     <div><b>${a.name}</b><p>${a.description}</p>${a.title?`<small>Danh hiệu · ${a.title}</small>`:''}</div>
     <div class="record-goal"><span>${done(a)?'Hoàn thành':value+' / '+a.goal}</span><progress aria-label="${a.name}" value="${value}" max="${a.goal}"></progress></div></article>`;
  }).join('')||'<p class="record-empty">Chưa có thành tựu ẩn.</p>'}</section></div>`;
 }
 nav.onclick=e=>{
  const b=e.target.closest('[data-record]');if(!b)return;
  tab=Number(b.dataset.record);render();nav.querySelector('[aria-pressed=true]').focus({preventScroll:true});
 };
 panel.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  const {group:i,find,wear}=b.dataset;
  if(i!==undefined){group=Number(i);render();panel.querySelector('[aria-pressed=true]').focus({preventScroll:true});}
  if(find){
   group=byId.get(find).group;tab=1;render();
   const row=doc.getElementById('record-'+find);row.focus({preventScroll:true});row.scrollIntoView({block:'center'});
  }
  if(wear!==undefined&&equip(profile(),wear)){bridge.changed('title');render();bridge.notify(wear?'Đang dùng danh hiệu '+title(wear):'Đã tháo danh hiệu');}
 };
 return {render,reset(){tab=group=0;}};
}
root.RemnantAchievements={battleHonors,companionEvent,settleBattle,all,titles,title,sync,progress,equip,addCount,victory,dungeon,arena,finalPosition,paint,createPanel,createAnnouncements};
})(globalThis);
