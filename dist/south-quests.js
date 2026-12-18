(function(root){
'use strict';
const Q=root.RemnantQuests,city='tebacia',south='south-outskirts',keeper='tebacia-beggar';
const {talk,hunt,inspect,add}=Q.chapterQuests('southEcho','Hồi Còi Thứ Năm',14,70,Q.CHAINS.tebaciaSeal.ids.at(-1),south);
const trail=(zone,...points)=>({...inspect(zone,...points),ordered:true});
const whistle=['Ngắn','Dài'];
const puzzle=(choices,answer,hint)=>({choices,answer,hint,whistle:choices===whistle});

// 36,800 XP plus four patrols of three. No tower entry or boss kill required.
add('south-roll','Cái Tên Cuối Sổ','nathan',keeper,1600,1100,
 talk(city,'Gặp Kẻ ăn mày bên Cổng Nam của Tebacia, hỏi về hai tiếng còi ngắn'),
 'Lysa đã mất cùng con tàu mười năm trước. Vậy mà đêm qua ta nghe cô ấy gọi cha trong tấm kính. Ông lão đã về chỗ giữ xe. Mang chiếc còi đồng đến cho ông ấy.',
 'Lúc còn nhỏ, con bé thấp quá, với không tới vòng gõ cửa. Ta cho nó chiếc còi. Hai tiếng ngắn là ta chạy ra ngay. Đêm qua ta cũng suýt mở cổng cho nó.');
add('south-footsteps','Tiếng Vọng Ngược Đường',keeper,'volta',2800,1850,
 trail(south,
  ['Cột mốc dưới Cổng Nam',47,10,'Áp tai vào đá','Trong đá có tiếng mái chèo. Âm thanh dội lại từ tàn tích phía tây nam.'],
  ['Vòm đá phía tây',32,21,'Gõ thử lên vòm','Vòm đáp lại trước cả khi tay chạm đá. Một tia sáng rạch ngang đường về phía đông.'],
  ['Vệt sét giữa đồng',55,26,'Đo hướng vệt cháy','Vết cháy tỏa ra từ Lôi Tháp. Volta đứng ngay ngoài cửa tháp, ở phía đông nam.']),
 'Qua Cổng Nam tới Nam Thành Giao. Cứ áp tai vào cột mốc, rồi lần theo tiếng vọng tới chỗ Volta. Nếu nghe tiếng ta gọi dọc đường, đừng đáp. Ta vẫn ngồi ở đây.',
 'Một giọng nói đi trước cả người cất tiếng… Có kẻ dùng tháp để tập cho đá cách gọi tên người. Bầy Lang Lôi nghe thấy chủ cũ, cứ chạy tìm đến kiệt sức.');
add('south-pack','Bầy Sói Tìm Chủ','volta','volta',3000,2000,hunt({stormWolf:3}),
 'Chặn ba con Lang Lôi ở phía tây bắc trước khi chúng lao qua Cổng Nam. Để ý xem cổ chúng có đeo gì không.',
 'Ba vòng cổ, cùng một số hiệu tàu. Hễ chuông điểm danh, một cái tên lại hiện lên. Thử gọi ngược về phía bên kia xem ai đang trực.');
add('south-call','Một Hồi Tập Hợp','volta','volta',2950,1950,
 inspect(south,['Ống đồng bên đường lên tháp',73,43,'Thổi còi','Bên ống đồng có ba vạch ngắn rồi một vạch dài. Hãy phát lệnh tập hợp từng nhịp một.',
  puzzle(whistle,[0,0,0,1],'Ba nhịp ngắn trước, nhịp dài sau cùng.')]),
 'Dùng chiếc còi ở ống đồng phía tây cửa tháp. Phát đúng lệnh tập hợp từng vang trên xác tàu. Chỉ thổi thôi, tuyệt đối đừng xưng tên.',
 'Nghe thấy không? Hàng chục người vừa đồng thanh đáp “Có mặt”. Tiếng ai cũng giống hệt nhau. Rồi có một tiếng rất khẽ ở dưới đất.');
add('south-tusks','Dưới Rễ Huyết Mộc','volta','volta',3250,2150,hunt({emberBoar:3}),
 'Ba con Nanh Huyết Mộc ở tây nam đang húc vào rễ cây mỗi khi nghe gọi. Dẹp chúng đi, ta cần tìm chỗ tiếng nói thoát ra.',
 'Trong vết nanh có sợi đồng quấn quanh rễ. Kẻ chôn nó khéo lắm. Cắt nhầm một sợi là những giọng nói kia sẽ im luôn.');
add('south-wire','Đường Dây Dưới Cỏ','volta','volta',3100,2050,
 trail(south,
  ['Rễ cây bật đất phía tây nam',31,30,'Gỡ lớp đất','Sợi đồng chạy về phía đông. Những chiếc đinh ghim dây đều quấn chỉ đỏ.'],
  ['Mối nối dưới gốc cây',36,32,'Tách hai đầu dây','Dây mảnh dẫn tiếng người về tháp. Dây to dẫn quân lệnh trở ra. Cả hai gặp nhau ở phiến đá phía đông.'],
  ['Phiến đá hai rãnh',46,33,'Cách ly đường truyền','Giữ đường dẫn tiếng người. Chỉ ngắt đường đưa quân lệnh ra ngoài.',
   puzzle(['Cắt dây mảnh','Cắt dây to','Cắt cả hai'],[1],'Dây to đưa quân lệnh ra ngoài. Hãy để dây mảnh nguyên vẹn.')]),
 'Lần theo rễ cây từ phía tây nam. Ta muốn nghe họ nói khi không còn ai ra lệnh. Hãy giữ lại đường truyền giọng nói.',
 'Ta nghe rõ rồi. “Tôi là Lysa. Tôi là Lysa.” Cùng một câu, lặp mãi. Trên trời có ba con mắt đang dõi theo môi ta.');
add('south-eyes','Những Con Mắt Biết Đọc Môi','volta','volta',3450,2300,hunt({riftEye:3}),
 'Hạ ba Hư Không Nhãn ở đông bắc. Chúng chỉ cần thấy môi ngươi mấp máy một lần là học được cả câu. Lần này cứ im lặng mà đi.',
 'Mỗi con mắt vỡ ra lại để lộ hình một con tàu. Trong ba tấm kính còn nguyên, tấm nào cũng có một cô gái nhận mình là Lysa.');
add('south-daughter','Ai Đang Gõ Cửa','volta','volta',3250,2150,
 inspect(south,['Ba mặt kính phía đông bắc',64,17,'Chọn tiếng đáp','Kính trái đọc đúng số hiệu tàu. Kính giữa gọi tên cha. Kính phải chỉ vang lên hai tiếng ngắn. Hãy chọn lời chào ở ngưỡng cửa năm xưa.',
  puzzle(['Kính trái','Kính giữa','Kính phải'],[2],'Lúc còn bé, Lysa chưa với tới vòng gõ cửa. Hai tiếng ngắn là cha ra đón.')]),
 'Chúng thuộc cả danh sách thủy thủ. Có điều gì hai cha con chưa từng ghi vào sổ không? Đến ba mặt kính phía đông bắc, tìm cô ấy cho ta.',
 '“Họ sắp gọi tên lính gác Cổng Nam. Ai đáp lời sẽ phải mở cổng.” Lysa vừa lấy tay che miệng từng người trên tàu. Cô ấy không thể giữ lâu hơn nữa.');
add('south-sentinels','Ca Gác Không Người','volta','volta',3750,2500,hunt({thunderGuard:3}),
 'Ba Hộ Vệ Lôi Tháp đang thay phiên đọc tên lính gác dọc đường phía tây tháp. Hãy đánh gục chúng trước khi tiếng gọi vọng tới cổng.',
 'Tất cả đã im tiếng, riêng chiếc còi trong tay ngươi vẫn rung. Lệnh cuối đã được khắc vào lõi đá. Muốn hủy nó, phải cho cả con tàu tan ca.');
add('south-release','Ca Trực Mười Năm','volta','volta',3900,2600,
 inspect(south,['Lõi đá ngoài cửa tháp',77,44,'Phát lệnh tan ca','Lệnh tập hợp là ba ngắn, một dài. Dòng chữ dưới lõi đá ghi “Khi tan ca, đọc từ cuối về đầu”.',
  puzzle(whistle,[1,0,0,0],'Đọc ngược thứ tự. Một dài rồi ba ngắn.')]),
 'Đến lõi đá ngay ngoài cửa tháp. Hãy đảo thứ tự hồi còi tập hợp. Sau tín hiệu thứ tư, dù nghe thấy gì cũng để họ tự trả lời.',
 'Bốn nhịp của ngươi đã dứt. Vậy mà còn tiếng thứ năm… Một giọng phụ nữ vừa thì thầm “Xin phép rời tàu”. Ta nghĩ có người ở Cổng Nam đang chờ câu ấy.');
add('south-home','Đường Về Nhà','volta',keeper,3000,2000,
 trail(south,
  ['Mặt kính cạnh ngã rẽ',52,28,'Hứng tiếng vọng','Từng giọng nói tản về phía biển. Riêng một đốm sáng nhỏ rẽ lên phía bắc.'],
  ['Cột mốc cuối đường về thành',49,8,'Đón đốm sáng','Chiếc còi ấm lên trong lòng bàn tay. Từ bên kia cổng vọng ra tiếng ông lão kéo ghế.']),
 'Đưa chiếc còi về cho cha Lysa. Ghé ngã rẽ giữa đồng rồi tới cột mốc phía bắc để dẫn cô ấy về. Lần này có thể đáp lời rồi.',
 'Ta đã chừa cho nó nửa phần ăn suốt mười năm. Hôm nay ta được nghe nó bảo “Cha ăn đi, con hết ca rồi”. Cảm ơn ngươi. Ta còn một việc phải làm.');
add('south-witness','Điểm Danh Người Sống',keeper,'nathan',2750,1850,
 inspect(city,['Sổ trực giữa quảng trường',49,36,'Chọn cách xác minh','Một lính gác nhận lệnh mở cổng. Chữ ký đúng. Giọng Nathan cũng đúng. Hãy chọn cách kiểm tra mà hai tấm kính không thể bắt chước.',
  puzzle(['So chữ ký','Hỏi người chứng kiến tại chỗ','Nghe lại giọng'],[1],'Nathan đã dặn mỗi quân lệnh đều phải có người làm chứng.')]),
 'Ta sẽ đứng cạnh người lính trẻ ngoài quảng trường. Đến sổ trực, giúp cậu ấy quyết định có nên mở cổng rồi báo lại cho Nathan. Ta xin làm chứng lần đầu.',
 'Cổng Nam vẫn đóng. Ta đã ghi tên Lysa vào sổ những người giữ thành. Còn đây là điều lạ nhất. Trong lúc tất cả im lặng, có người ở đầu kia viết thêm vào sổ một cái tên. Tên ngươi.');

// One optional story across six levels, independent of the main campaign.
function side(level,previous,id,...args){
 add(id,...args,level);
 if(previous)Q.DEFINITIONS[id].previous=previous;
}
side(70,null,'south-beds','Sáu Chiếc Giường Trống','gadot','anya',1650,1150,
 inspect(city,['Phiếu xuất viện cạnh quảng trường',55,31,'Đọc phiếu','Sáu phu xe đã ra viện. Địa chỉ nhận thuốc của cả sáu đều là nhà Anya.'],
  ['Bọc thuốc ở đường xuống chợ',51,41,'Xem dây buộc','Có thêm một gói nhỏ ghi “Cho người đánh xe thứ bảy”.']),
 'Sáu phu xe đã khỏe. Có người vẫn lĩnh bảy phần thuốc mỗi ngày. Kiểm tra phiếu và bọc thuốc rồi hỏi Anya giúp ta, kho sắp cạn rồi.',
 'Phần thứ bảy là của con ngựa kéo xe cứu họ. Nó gãy chân ở Nam Thành Giao. Tôi sợ nói thật thì không ai chịu cấp thuốc.');
side(71,'south-beds','south-cart','Cỗ Xe Không Bánh','anya','volta',1800,1250,
 trail(south,['Vệt kéo cạnh đường bắc',45,13,'Tìm dấu móng','Vết móng đi khập khiễng. Một tấm ván trượt rẽ sang phía đông nam.'],
  ['Tấm ván cạnh đường lên tháp',71,40,'Lật ván','Dưới ván còn dính lông trắng và một mẩu áo choàng của Volta.']),
 'Tôi buộc chân cho Bông rồi đi tìm xe. Khi trở lại chỉ còn một vệt kéo. Theo dấu từ đường phía bắc Nam Thành Giao, hỏi xem Volta có thấy nó không.',
 'Ta kéo nó về bằng tấm ván. Nó chịu ăn rồi, nhưng cứ nghe sói tru là lại cố đứng dậy.');
side(72,'south-cart','south-white','Đêm Đầu Không Sói','volta','volta',1950,1350,hunt({stormWolf:4}),
 'Dẹp bốn con Lang Lôi phía tây bắc để Bông được ngủ yên. Ta sẽ thay nẹp cho nó.',
 'Nó ngủ rồi. Trong túi yên có sáu miếng vải, mỗi miếng mang dấu tay của một phu xe. Họ muốn đóng cho nó một bộ yên mới.');
side(73,'south-white','south-saddle','Chiếc Yên Biết Nhường','volta','volta',2100,1450,
 inspect(south,['Giá thử yên phía tây tháp',75,47,'Luồn đai','Chân trái còn yếu. Lót vải trước khi buộc, rồi chuyển túi hàng sang bên lành.',
  puzzle(['Buộc đai','Lót vải','Túi bên trái','Túi bên phải'],[1,0,3],'Lót vải, buộc đai, đặt túi bên phải.')]),
 'Giúp ta thử yên trên giá gỗ. Nó từng chở sáu người một lúc, giờ đến lượt sáu người cùng đỡ cho nó.',
 'Bông đã chịu đeo yên. Nó tự đi được mấy bước về phía tây rồi dừng lại, nhìn chằm chằm vào một gò đá.');
side(74,'south-saddle','south-stones','Tiếng Gõ Dưới Gò','volta','volta',2250,1550,hunt({thunderGuard:4}),
 'Hạ bốn Hộ Vệ Lôi Tháp trên lối ra đồng. Ta cần nghe rõ thứ đang gõ dưới chân chúng.',
 'Đó là chuông ngựa! Sợi dây bị kẹt dưới chân Tử Mẫu Thạch Quái. Bông nhớ tiếng chuông dẫn đường về chuồng.');
side(75,'south-stones','south-bell','Chiếc Chuông Dẫn Đường','volta','anya',3000,2300,hunt({stoneMother:1}),
 'Hạ Tử Mẫu Thạch Quái giữa đồng để lấy lại chiếc chuông cho Bông. Có thể mời bạn bè cùng đánh. Báo cho Anya biết hôm nay ta đưa Bông về.',
 'Tôi nghe chuông từ tận Cổng Nam. Sáu phu xe đang kéo xe lên dốc, còn Bông thì ngồi trên xe! Đây là lần đầu tôi thấy nó được đi nhờ.');
})(globalThis);
