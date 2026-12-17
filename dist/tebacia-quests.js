(function(root){
'use strict';
const Q=root.RemnantQuests,city='tebacia',shore='east-coast';
const {talk,hunt,inspect,add}=Q.chapterQuests('tebaciaSeal','Dấu Ấn Thứ Hai',13,65,Q.CHAINS.westConvoy.ids.at(-1),city);
const patrol=targets=>({...hunt(targets),zoneId:shore});

// Lv65 to 67 + 2/3. The sixteen mandatory coastal kills supply about 1,536 XP.
add('teb-march','Hành quân về Vương Thành','cedric','nathan',1200,800,
 talk(city,'Qua Tây Thành Giao đến Vương Thành Tebacia, gặp Đại Tướng Nathan ở phía bắc quảng trường'),
 'Ta giao cả hai quân lệnh cho ngươi. Hãy đưa đội hộ tống qua Tây Thành Giao, theo con đường phía đông vào Vương Thành. Nếu có ai tự xưng là người của ta, cứ hỏi họ xem sáu phu xe còn sống hay đã chết.',
 'Toán lính đến trước ngươi báo rằng sáu phu xe đã chết. Ta vừa cho họ mượn ngựa để đi báo tang. Mau tìm xem họ đã đi hướng nào!');
add('teb-hooves','Ngựa về, người ở lại','nathan','berkins',1750,1150,
 inspect(city,
  ['Vệt móng gần trạm ngựa Cổng Tây',20,30.9,'Đo vết móng','Dấu móng quay về nhẹ hơn lúc đi. Những con ngựa đã trở về một mình.'],
  ['Vết bánh xe ở chợ phía tây',30,30.8,'Lần theo vỏ táo','Một vệt táo dập dẫn tới chỗ người ta thay áo giáp bằng áo phu xe.']),
 'Lần theo dấu móng ngựa từ trạm phía tây tới khu chợ. Berkins thường dỡ hàng ở đó. Hỏi xem anh ta có nhìn thấy ai xuống ngựa không.',
 'Có chứ! Họ thuê xe táo của tôi rồi tự đẩy đi. Lạ đời, trả cả túi bạc chỉ để chở một chiếc hòm nhỏ xuống Cổng Nam.');
add('teb-mould','Sáp đỏ trong giỏ táo','berkins','tebacia-beggar',1850,1250,
 inspect(city,
  ['Giỏ táo ở ngã rẽ tây nam',39.3,38.2,'Bới lớp rơm','Giữa đám rơm có vụn sáp đỏ và những hạt muối còn ẩm.'],
  ['Xe bỏ lại trên đường ra Cổng Nam',50,42.5,'Nhấc tấm ván','Dưới ván là vết hằn của một con sư tử ngậm kiếm. Nửa vành ấn đã mẻ.']),
 'Qua ngã rẽ phía nam chợ rồi tìm xe của tôi ở Cổng Nam. Ông lão ngồi gần cổng trông xe hộ tôi bao năm rồi, ông ấy hẳn biết chiếc hòm đâu.',
 'Ta nghe tiếng sóng vỗ trong hòm. Lúc nắp bật ra, một tên rút tờ giấy trắng, áp vào mặt kính. Nhấc lên đã thấy đầy chữ.');
add('teb-witness','Người đếm bước chân','tebacia-beggar','merlin',1250,850,
 talk(city,'Chuyển lời người giữ xe cho Tể Tướng Merlin tại bộ chỉ huy'),
 'Đôi mắt này đã kém, nhưng tai ta còn tốt. Chúng nói phải rút hết lính Cổng Đông trước chuyến xe thứ tư. Nhắn Merlin rằng lão giữ xe năm xưa vẫn nhớ lời thề.',
 'Ông ấy từng giữ ấn cho triều đình. Năm mất con tàu ngoài khơi, chính ông đã báo mất chiếc ấn mẻ ấy. Hồ sơ vẫn còn đây.');
add('teb-imprint','Răng khuyết của sư tử','merlin','minh',1850,1250,
 inspect(city,
  ['Bản dập bên thềm tây',47.1,23,'So dấu ấn cũ','Một vết khuyết hình trăng lưỡi liềm cắt ngang lưỡi kiếm.'],
  ['Lệnh điều quân cạnh lối lên điện',50,18,'Rọi sáng mặt sau','Dấu khuyết nằm đúng chỗ. Mặt giấy lấp lánh những hạt cát đen.']),
 'So bản dập cũ ở thềm tây với lệnh rút quân vừa niêm yết trên đường lên điện. Đưa cả hai ra sáng rồi hỏi Thái Sư Minh về thứ bám sau mặt giấy.',
 'Cát kính. Thủy thủ xưa dùng kính đôi để truyền hải đồ. Viết lên tấm này, tấm kia sẽ hiện từng nét. Có kẻ đã lót một tấm dưới bàn của Cedric.');
add('teb-tide','Bức thư qua mặt biển','minh','mira',1550,1050,
 talk(shore,'Qua Cổng Đông, gặp Mira bên bếp lửa phía nam Bờ Biển Phía Đông'),
 'Ta sẽ sai người kiểm tra thư phòng ở Solgaard. Ngươi hãy qua Cổng Đông tìm Mira. Cha cô ấy từng mài kính cho ngọn hải đăng, hẳn cô ấy biết chiếc kính còn lại đang ở đâu.',
 'Sáng nay có người đem kính tới nhờ tôi mài. Tôi nhận ra nét khắc của cha. Họ giật lại chiếc kính và chạy ra bãi cát.');
add('teb-sand','Dấu chân dưới cát','mira','edrik',2800,1850,
 patrol({tideCrab:4,sandRay:4}),
 'Bọn cua chặn lối, cá đuối vùi mình dưới cát. Dẹp bốn Cua Thiết Giáp và bốn Cá Đuối Cát phía bắc trại. Edrik sẽ lần theo dấu xe khi bãi trống.',
 'Hai bánh xe dừng lại ở xác tàu bên đông. Dấu giày chỉ đi một chiều. Họ vẫn còn ở đâu đó trên tàu.');
add('teb-keel','Khoang tàu mắc cạn','edrik','mira',2000,1350,
 inspect(shore,
  ['Mảnh ván bên sườn tây xác tàu',61,27,'Nạy ván','Một hộc gỗ vừa đủ đặt tấm kính. Đáy hộc còn vệt muối mới.'],
  ['Dây kéo bên mạn nam',70,32,'Gỡ dây','Một mảnh kính mắc vào nút thắt. Trong kính, một hàng chữ đang dần hiện ra.']),
 'Tới xác tàu ở bãi cát phía đông. Xem hộc giấu hàng ở sườn tây và dây kéo bên mạn nam. Nếu tìm được kính, bọc nó lại rồi đem cho Mira.',
 '“Mở Cổng Đông đón xe quân y.” Có ai đó đang viết tiếp! Ta cần nghe tiếng chuông trên tàu để biết khi nào chúng truyền lệnh.');
add('teb-chorus','Một tiếng chuông chìm','mira','edrik',2500,1650,
 patrol({reefSiren:4}),
 'Tiếng hát từ rạn san hô át cả tiếng chuông. Hạ bốn Mị Ngư San Hô ở bãi đông nam. Edrik nghe được chuông thì sẽ biết phải làm gì.',
 'Ba tiếng ngắn, một tiếng dài. Ngày còn đi biển, nghe hiệu ấy là cả thủy thủ đoàn lên boong nhận lệnh. Kể cả những người đã chết.');
add('teb-watch','Ca trực mười năm','edrik','edrik',2700,1800,
 patrol({ghostSailor:4}),
 'Bốn người bạn cũ của ta vẫn đang kéo dây chuông quanh xác tàu. Hãy đánh bại bốn Thủy Thủ Vong Hồn. Ta sẽ gọi tên từng người để họ biết đã hết ca.',
 'Họ buông dây rồi. Người cuối còn giơ tay chỉ lên ngọn đèn. Nhìn kìa, có ánh sáng lóe lên ở chân tháp!');
add('teb-lens','Dưới chân hải đăng','edrik','vanah',2350,1550,
 inspect(shore,
  ['Giá kính trên lối lên mũi đá',67,13,'Tháo chốt đồng','Chốt bật ra. Tấm kính thứ hai trượt khỏi giá, để lộ dòng chữ cuối.'],
  ['Hốc đá dưới chân hải đăng',72,8.5,'Đối chiếu hai mảnh','Hai mảnh khớp nhau. Trong kính hiện một cỗ xe chở đầy binh khí dưới vải trắng.']),
 'Lên mũi đá phía bắc, tháo kính khỏi giá rồi ghép với mảnh vỡ ở chân hải đăng. Mang bằng chứng về cho Thái Phó Vanah. Đừng chờ thuyền trưởng của ta.',
 'Một xe chở binh khí đội lốt xe quân y. Nếu quân ta đóng cổng, cả đoàn thương binh thật cũng sẽ phải nằm ngoài tường thành.');
add('teb-pass','Lời chứng của sứ thần','vanah','teh-albaz',1300,850,
 talk(city,'Gặp Sứ thần Teh-Albaz ở phía tây bộ chỉ huy'),
 'Sứ thần Teh-Albaz đi cùng đoàn quân y từ tiền đồn. Hãy hỏi ông ấy cách nhận ra những chiếc xe thật. Đừng cho người giữ sổ biết ta đang nghi ngờ.',
 'Dọc đường, một bánh xe gãy. Chúng tôi lấy gỗ sồi sửa lại rồi buộc chỉ đỏ trên trục cả ba xe để khỏi lạc nhau. Xe thứ tư ư? Ta chưa từng thấy.');
add('teb-fourth','Chiếc xe thứ tư','teh-albaz','merlin',2100,1400,
 inspect(city,
  ['Trục bánh trước quân y xá',84,31,'Kiểm tra chỉ đỏ','Ba chiếc xe đều có nút thắt của sứ đoàn. Từng người bị thương được đưa vào trong.'],
  ['Cỗ xe phủ vải gần thao trường',75,31.5,'Vén vải trắng','Không có chỉ đỏ. Dưới cáng là những lưỡi đao và một ống còi đồng.']),
 'Kiểm tra trục bánh trước quân y xá bên Cổng Đông, rồi xem chiếc xe đậu gần thao trường. Nếu tìm thấy binh khí, báo cho Merlin để lính gác vây bắt.',
 'Đội gác đã bắt được bọn giả danh. Cả ba xe thương binh đều an toàn. Nhưng ta vừa nhận thêm một lệnh mở cổng, lần này có cả chữ ký của Nathan.');
add('teb-living-seal','Người làm chứng','merlin','nathan',1860,1250,
 talk(city,'Giao lệnh mở cổng cho Đại Tướng Nathan và thuật lại lời của Cedric'),
 'Chúng sao được cả chữ ký của Đại Tướng. Lúc ở Solgaard, Cedric đã hỏi ngươi câu gì để nhận ra người của mình? Hãy nói lại với Nathan, trước mặt ta.',
 'Sáu phu xe đều sống. Từ hôm nay, mỗi quân lệnh phải có người làm chứng. Ta muốn mời lão giữ xe trở lại đây. Có một cái tên trên danh sách những kẻ đã chết mà chỉ ông ấy mới nhận ra.');

// Local stories can be played independently, even before the march.
add('teb-apple','Quả táo đầu mùa','berkins','gadot',1700,1150,
 inspect(city,
  ['Sọt táo đầu chợ',26,30.5,'Chọn táo chín','Dưới lớp lá là những quả táo nhỏ, mềm và thơm.'],
  ['Quầy trái cây cuối chợ',35,33,'Gói táo','Người bán gói riêng từng quả để chúng không dập trên đường đi.']),
 'Một người lính ở quân y xá từng trồng cả vườn táo. Chọn giúp tôi ít táo mềm ở hai đầu chợ rồi mang cho Quân y trưởng Gadot nhé.',
 'Ông ấy vừa cắn một miếng đã nhận ra giống táo nhà mình. Lần đầu tiên từ hôm nhập viện, ông ấy chịu kể chuyện quê nhà.',65);
add('teb-petals','Cánh hoa gửi về nhà','nathalie','anya',1800,1200,
 inspect(city,
  ['Luống hoa phía nam chợ',24.5,37,'Nhặt cánh hoa','Cánh hồng vừa rụng vẫn còn đọng sương.'],
  ['Hiên nhà trên phố hoa',35,40.6,'Ép hoa vào thư','Một cánh hoa vừa khít khoảng trống sau lời chúc bình an.']),
 'Anya viết thư giúp những người chưa cầm được bút. Nhặt cánh hoa phía nam chợ, đem ép vào thư ở hiên nhà rồi trao lại cho cô ấy.',
 'Có người nhờ tôi tả mùa xuân ở Tebacia. Giờ mẹ anh ấy chỉ cần mở lá thư ra là biết.',66);
add('teb-stretchers','Cáng qua phố hẹp','gadot','huth',1900,1250,
 inspect(city,
  ['Cổng sau quân y xá',83.5,25,'Đo chiều ngang','Cửa này vừa đủ cho hai người khiêng cáng.'],
  ['Khúc cua phía nam thao trường',68,35.5,'Căng dây đo','Tại khúc cua, cán cáng dài hơn khoảng trống đúng một gang tay.']),
 'Cáng mới cứ mắc ở đầu phố. Đo cổng sau quân y xá và khúc cua phía nam thao trường rồi nhờ Huth sửa cán giúp ta.',
 'Cắt ngắn thì người khiêng sẽ đau lưng. Ta làm tay cầm gập được, qua phố hẹp chỉ cần bẻ chốt thế này thôi.',67);
add('teb-chime','Tiếng gõ lúc tan chợ','huth','huth',2000,1350,
 inspect(city,
  ['Xe gỗ phía đông khu dân cư',74,42,'Gõ thử vành xe','Vành xe kêu đục, không giống tiếng gõ Huth tả.'],
  ['Bậc đá phía nam đài phun nước',52.7,35,'Tìm tiếng vọng','Dòng nước đẩy một con thuyền gỗ nhỏ gõ vào thành đá. Trên buồm khắc tên Huth.']),
 'Ngày nào tan chợ ta cũng nghe ba tiếng gõ như hồi con gái còn phụ ta đóng xe. Kiểm tra xe gỗ phía đông và bậc đá sát đài phun nước giúp ta.',
 'Con bé vẫn nhớ cách đóng thuyền ta dạy. Để ta khắc một chiếc nữa thả xuống cạnh nó.',68);
add('teb-place','Một chỗ bên bàn','anya','tebacia-beggar',2100,1400,
 inspect(city,
  ['Chiếu ăn phía nam quảng trường',47,35,'Đếm bát','Bảy chiếc bát, tám đôi đũa. Có ai đã lấy phần ăn mang đi.'],
  ['Ghế đá trên đường ra Cổng Nam',50,39,'Mở khăn vải','Bên trong là nửa chiếc bánh còn ấm, gói cẩn thận cho người đến sau.']),
 'Ông lão gần Cổng Nam hay để dành nửa phần ăn cho người khác. Xem chiếu ăn và ghế đá dọc đường, rồi nhắn ông tối nay cứ dẫn bạn đến.',
 'Bạn ta là con chó già đấy. Nó ăn dưới gầm bàn cũng được. Còn ta… lâu lắm rồi mới có người chờ ta về ăn cơm.',69);
})(globalThis);
