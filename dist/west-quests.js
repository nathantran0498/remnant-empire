(function(root){
'use strict';
const Q=root.RemnantQuests,W=root.RemnantWorld,west=root.RemnantWest.ID;
const chain='westConvoy',chapter=Q.CHAINS[chain]={ids:[],name:'Ba Hồi Còi Giữa Biên Thùy',number:12,minLevel:60};
const names=new Map(Object.values(W.ZONES).flatMap(z=>z.npcs.map(n=>[n.id,n.name])));
const talk=(zoneId,objective)=>({kind:'talk',zoneId,objective});
const hunt=targets=>({kind:'cull',objectives:Object.entries(targets).map(([target,required])=>({target,required}))});
function recover(target,required,id,name,icon){
 const objective='Thu '+required+' '+name+' từ '+W.FOES[target].name+' tại Tây Thành Giao';
 return {kind:'drop',eligible:[target],required,dropChance:Q.QUEST_ITEM_DROP_CHANCE,objective,questItem:{id,name,icon,description:objective+'.'}};
}
function inspect(zoneId,...points){return {zoneId,kind:'interact',points};}
function add(id,name,npcId,turnInNpcId,xp,relz,task,intro,readyText,minLevel){
 const {points,zoneId=west,...details}=task;
 if(points){
  details.pointGroup=id;
  details.objectives=points.map(([text,x,y,action,description],i)=>{
   const point=id+'-'+(i+1);
   (W.QUEST_POINTS_BY_ZONE[zoneId]??=[]).push({id:point,group:id,name:text,x,y,action,description,landmark:true});
   return {point,text,required:1};
  });
 }
 const route=minLevel?{type:'side',minLevel}:{type:'main',chain,chainName:chapter.name,stage:chapter.ids.length+1,previous:chapter.ids.at(-1)||Q.FACTORY_DEPTHS_CHAIN.at(-1)};
 if(!minLevel)chapter.ids.push(id);
 Q.DEFINITIONS[id]={id,name,...route,npcId,npcName:names.get(npcId),turnInNpcId,turnInNpcName:names.get(turnInNpcId),
  zoneId,...details,required:details.required??details.objectives?.reduce((n,o)=>n+o.required,0)??1,
  repeatable:false,intro,readyText,rewards:[{type:'xp',amount:xp},{type:'relz',amount:relz}]};
}
add('west-orders','Lệnh vượt biên','cedric','alaric',950,650,
 talk('frontier','Gặp Alaric bên lều chỉ huy phía bắc doanh trại Tiền đồn Biên giới'),
 'Godric vừa cho ta nghe bản lệnh thu được ở nhà máy. Ba nhịp ngắn, một nhịp dài. Đêm qua lính gác biên giới nghe đúng nhịp ấy trước khi ba xe lương mất tích. Đến gặp Alaric. Lần này ngươi sẽ đi xa hơn tuyến gác cuối cùng.',
 'Trước lúc mất liên lạc, người đánh xe nói hắn trông thấy đèn dẫn đường của quân ta. Lạ ở chỗ đêm ấy ta đã ra lệnh tắt đèn.');
add('west-axles','Vết bánh xe trên đất đỏ','alaric','unerstall',1600,1100,
 inspect('frontier',
  ['Xe cháy trên đường tiếp tế',58,23,'So dấu trục xe','Chốt trục còn nguyên. Có ba vệt bánh mới lăn qua lớp tro cũ.'],
  ['Kiện hàng sát lối sang Tây Thành Giao',82,26,'Lật kiện hàng','Một vệt sơn trắng dưới đáy kiện chỉ về phía đông. Bên cạnh là dấu chân sói.']),
 'Ra cổng giữa hai tháp canh, men theo đường xe về phía đông. Kiểm tra xe cháy rồi tới kiện hàng ở khúc cua cuối. Qua cổng Tây Thành Giao và báo cho Vệ Úy Unerstall ở Dịch Trạm.',
 'Sơn trắng là dấu của đội dẫn xe. Người của ta chỉ sơn lên cọc đường. Có kẻ muốn dấu ấy di chuyển theo đoàn xe.');
add('west-trail','Đường về của bầy sói','unerstall','ginkel',1400,950,
 inspect(west,
  ['Cọc sơn gần cửa trạm',9,27,'Cạo lớp sơn','Sơn còn ướt và có mùi mỡ cừu.'],
  ['Vệt móng trên đường vào trạm',15,28,'Đo bước chân','Bầy sói đã đi thành hàng, dừng lại cùng một lúc ngay trước cổng.']),
 'Lần ngược con đường từ Dịch Trạm về phía tây. Kiểm tra cọc sơn và vết chân, rồi cho Ginkel biết bầy sói đã vào trạm bằng cách nào.',
 'Mỡ cừu dẫn sói tới đúng xe. Nhưng muốn cả đàn cùng dừng thì phải có người cầm còi.');
add('west-handlers','Tiếng roi ngoài sân trạm','ginkel','ginkel',2250,1500,
 hunt({westTamer:5}),
 'Dẹp năm Thuần Thú Dị Sư trên đường xuống phía nam. Ta sẽ nghe xem bầy sói còn tuân lệnh ai khi những tay roi im tiếng.',
 'Sói đã tản ra. Vậy mà ba hồi còi vẫn vang lên từ đồi đá. Một con còn ngoạm theo mảnh vải có dấu kho lương.');
add('west-seals','Niêm chì mang răng sói','ginkel','yolanda',1650,1100,
 recover('westTamer',3,'west-lead-seal','Niêm Chì Sứt Cạnh','◆'),
 'Bọn thuần thú dùng niêm chì buộc vào vòng cổ sói. Lấy ba chiếc đem về cho Yolanda đối chiếu sổ kho.',
 'Cả ba đều cùng số hiệu. Một xe lương làm sao có ba dấu niêm giống hệt nhau được? Ta muốn biết chúng đã tráo hàng ở đâu.');
add('west-wheel','Chuyến xe nhẹ tênh','yolanda','fabian',1700,1150,
 inspect(west,
  ['Rãnh bánh ở khúc cua phía nam',29,35,'Đo độ lún','Vệt bánh sâu tới nửa gang tay bỗng nông hẳn từ khúc cua.'],
  ['Bao lương rách bên bãi đá',43,49,'Kiểm tra đáy bao','Trong bao chỉ còn mạt đồng và vỏ trấu. Một chốt bánh xe bị giấu dưới lớp vải.']),
 'Theo đường phía nam, tìm chỗ vệt bánh đột nhiên nông đi. Kiểm tra cả bao lương bỏ lại rồi đem vật tìm được cho Fabian.',
 'Chốt này rỗng ruột. Ta từng thấy lõi đồng như thế trong còi hiệu. Đặt nó sát tai mà nghe, có tiếng đáp từ ngọn đồi phía bắc.');
add('west-witches','Kẻ thổi còi không môi','fabian','patrick',2350,1600,
 hunt({westHexer:6}),
 'Ma Tộc Dị Sư đang truyền lệnh qua lõi đồng. Hạ sáu tên dọc lối lên đồi phía bắc rồi hỏi Patrick về những đốm sáng tím.',
 'Một đốm tắt thì đốm khác sáng lên. Ta đã ghi được khoảng nghỉ giữa hai lần chớp. Ngươi có thể đến gần vòng đá rồi.');
add('west-echo','Hồi âm trong vòng đá','patrick','unerstall',1950,1300,
 inspect(west,
  ['Khe đá ở chân đồi bắc',56,9,'Đặt lõi đồng vào khe','Ba tiếng ngắn vang lên. Bên kia vòng đá, một phiến đá đáp lại bằng một âm dài.'],
  ['Phiến đá vọng âm',63.4,12,'Xoay phiến đá','Mặt dưới khắc sơ đồ đường xe. Ba dấu gạch tại bãi đào phía đông trùng số xe mất tích.']),
 'Dùng chốt đồng dò nơi phát tiếng còi trong vòng đá phía bắc. Ghi lại dấu khắc cho Vệ Úy trước khi bọn chúng trở lại.',
 'Chúng nhại lệnh điều xe của đế chế. Nếu ta phát lệnh quay về, cả ba xe sẽ phải đi qua cửa hẹp phía đông.');
add('west-breach','Mở đường cho xe nặng','unerstall','fabian',2600,1750,
 hunt({westBreaker:5}),
 'Bạo Phá Dị Sư đã chặn đường từ bãi đào. Hạ năm tên để Fabian có thể đưa ngựa kéo vào đón đoàn xe.',
 'Tìm thấy cả ba xe rồi! Phu xe còn sống, nhưng chẳng ai dám nhúc nhích. Họ vừa nghe hai lệnh trái ngược nhau.');
add('west-lamps','Hai ngọn đèn dẫn lối','fabian','yolanda',1950,1300,
 inspect(west,
  ['Đèn hiệu ở cửa bãi đào',74,24,'Che mặt kính tím','Ánh tím tắt. Người đánh xe đầu tiên giơ cao ngọn đèn dầu đáp lại.'],
  ['Đèn dầu bên lối xe về',66,39,'Thắp đèn dẫn đường','Ngọn đèn vàng rọi rõ đường vòng phía nam. Ba cỗ xe lần lượt quay đầu.']),
 'Che đèn giả ở bãi đào phía đông và thắp ngọn đèn dầu ở khúc vòng phía nam. Báo Yolanda chuẩn bị mở kho.',
 'Ta đã thấy ánh đèn. Còn một toán phục kích bám theo đoàn xe, chúng đang đợi chiếc cuối cùng tụt lại.');
add('west-rearguard','Không bỏ lại chiếc cuối','yolanda','unerstall',3100,2100,
 hunt({westTamer:2,westHexer:2,westBreaker:3}),
 'Chặn toán truy kích gồm hai Thuần Thú Dị Sư, hai Ma Tộc Dị Sư và ba Bạo Phá Dị Sư. Khi đường đã yên, về gặp Vệ Úy.',
 'Ba xe, sáu phu xe, đủ cả. Nhưng dưới ghế đánh xe có một bản lệnh đóng ấn của Cedric. Ngày ký là ngày mai.');
add('west-dispatch','Quân lệnh ngày mai','unerstall','cedric',1482,1000,
 talk('solgaard','Mang quân lệnh niêm kín về cho Tướng Quân Cedric tại Thành Solgaard'),
 'Ta sẽ đổi ám hiệu ngay đêm nay. Hãy tự tay giao bản lệnh này cho Cedric. Đừng đọc nó cho bất kỳ ai trên đường về.',
 'Đây là nét chữ của ta. Ngay cả vết mực lem cũng đúng. Nhưng bản gốc vẫn nằm trong ngăn kéo này, chưa từng rời khỏi phòng. Từ giờ, mọi lệnh ra biên giới phải có người làm chứng.');

add('west-stray','Chiếc vòng cổ bỏ trống','ginkel','ginkel',1300,850,
 recover('westTamer',2,'west-wolf-clasp','Khóa Vòng Cổ','⚿'),
 'Có hai con sói non mắc vòng siết trong hốc cây. Ta cần hai chiếc khóa cùng cỡ từ Thuần Thú Dị Sư để tháo vòng cho chúng.',
 'Mở được rồi. Hai con sói chạy thẳng vào rừng. Lần đầu tiên ta thấy chúng chạy mà chẳng cần tiếng roi.',61);
add('west-rations','Phần ăn thứ mười ba','yolanda','yolanda',1400,950,
 inspect(west,
  ['Sổ chia phần ở sân trạm',30,22,'Đếm suất ăn','Mười hai người lĩnh lương. Suất cuối cùng chỉ có dấu một bàn tay nhỏ.'],
  ['Bát gỗ bên đường phía đông',35,27.4,'Lật đáy bát','Tên một đứa trẻ được khắc cạnh số hiệu của đội phu xe.']),
 'Ta nấu cho mười hai người, ngày nào cũng hết mười ba phần. Xem sổ và tìm chiếc bát thất lạc. Nếu ai đó đang đói, ta muốn biết đường mà nấu thêm.',
 'Con gái bác phu xe mới đến hôm qua đấy. Ta sẽ ghi tên con bé vào sổ. Chẳng ai phải ăn vụng ở trạm này cả.',62);
add('west-night-watch','Ca gác không trăng','patrick','patrick',1500,1000,
 hunt({westHexer:5}),
 'Mỗi lần đổi gác, lính của ta đều nghe tiếng người nhà gọi từ đồi bắc. Hạ năm Ma Tộc Dị Sư để ta đưa ca đêm về an toàn.',
 'Đêm nay ta chỉ nghe tiếng dế. Thật lạ, phải mất ba đêm không ngủ mới thấy nhớ tiếng dế đến vậy.',63);
add('west-brakes','Phanh xe xuống dốc','fabian','fabian',1600,1100,
 recover('westBreaker',3,'west-brake-band','Đai Thép Chịu Lực','◈'),
 'Xe cứu thương sắp xuống dốc mà phanh đã mòn. Tìm ba đai thép trên giáp tay Bạo Phá Dị Sư, ta sẽ uốn chúng thành má phanh mới.',
 'Thử cả ba lần, bánh xe đều dừng ngay trước vạch. Ngày mai ta có thể đưa thương binh về mà không phải khiêng cáng.',64);
add('west-last-watch','Giữ trạm đến rạng đông','unerstall','unerstall',1650,1150,
 hunt({westTamer:3,westHexer:3,westBreaker:4}),
 'Đội thay phiên còn cách đây nửa ngày đường. Hãy đánh tan ba tốp Dị Sư quanh trạm để lính gác của ta được chợp mắt.',
 'Trời sáng rồi. Nhìn kìa, đội thay phiên đang đến. Lần này ta có thể bàn giao một trạm nguyên vẹn.',65);
})(globalThis);
