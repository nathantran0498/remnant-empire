// Each scene pairs a speaker and line with the atmosphere and the camera's
// point of interest in the artwork. The last quest of each chain owns its film.
(function(root){
'use strict';
const chapters={
 soldierDuty:{library:'duty-film',next:'solgaardSupply'},
 solgaardSupply:{library:'film-02',next:'deepForest',scenes:[
  ['Thợ rèn Arch','Đếm thử đi. Đủ kiếm cho cả phiên gác đêm rồi.','forge',.35,.56],
  ['Lính gác cổng Tây','Xe lương về rồi! Mở cổng cho họ vào!','dust',.62,.55],
  ['Đầu bếp Rémy','Đừng hỏi ta bỏ gì vào nồi. Cứ nếm đi đã.','steam',.53,.6],
  ['Đầu bếp Rémy','Ngon chứ? Cá sấu đầm Taxorr đấy!','fire',.45,.34],
  ['Trinh sát','Sáng nay ta nhặt được giáo của đội tuần rừng.','mist',.51,.7],
  ['Mickey','Nhìn dấu chân này đi. Vargan đã xuống tận đường cái.','mist',.51,.38]
 ]},
 deepForest:{library:'film-03',next:'rearSupport',scenes:[
  ['Mickey','Ta cứ tưởng mình còn kịp lắp thêm một mũi tên.','mist',.61,.43],
  ['Mickey','May mà hôm ấy có ngươi đi cùng.','dust',.72,.56],
  ['Quân y Ulricht','Nấm này đắng lắm. Nhớ dặn hắn uống cho hết.','steam',.48,.63],
  ['Mickey','Khụ… Lần tới ta thà tự đi hái nấm.','fire',.31,.58],
  ['Mickey','Về báo với Cedric đi. Đường qua rừng đã an toàn.','dust',.37,.35],
  ['Người đưa tin','Nhường đường! Có tin khẩn từ Bolspock!','rain',.63,.49]
 ]},
 rearSupport:{library:'film-04',next:'rearCoordination',scenes:[
  ['Bolspock','Suốt ba đêm, lửa trên thành lũy không tắt.','fire',.62,.45],
  ['Phó chỉ huy Ivan','Thuốc công hiệu đấy. Giờ thì giúp ta cài nốt cái khóa này.','dust',.44,.32],
  ['Đầm lầy Taxorr','Cá Sấu Chúa ngã xuống. Lối qua đầm đã thông.','spray',.33,.4],
  ['Quân y','Chậm thôi! Còn một cáng nữa đang qua cầu.','fire',.36,.55],
  ['Phó chỉ huy Ivan','Ta đã đếm từng người. Ai bị thương cũng đã về.','dust',.35,.4],
  ['Phó chỉ huy Ivan','Nhưng vài người ở lại… chẳng còn nhận ra ta.','veil',.43,.38]
 ]},
 rearCoordination:{library:'film-05',next:'frontierDefense',scenes:[
  ['Phó chỉ huy Ivan','Ta gọi tên từng người. Không ai đáp.','veil',.55,.43],
  ['Phó chỉ huy Ivan','Rồi bầy quạ sà xuống. Chúng cũng chẳng sợ ta.','mist',.42,.42],
  ['Quân y Ulricht','Những đường vân này… Ta đã thấy trong máu binh sĩ.','veil',.58,.55],
  ['Bolspock','Khi các thuật sư rút lui, con đường hành quân mở lại.','dust',.4,.55],
  ['Tướng quân Cedric','Cho đoàn viện binh đi trước. Ta cần một người mang lệnh.','dust',.59,.51],
  ['Tướng quân Cedric','Tới tiền đồn, cứ tìm lá cờ xanh. Alaric đang chờ.','sand',.45,.39]
 ]},
 frontierDefense:{library:'film-06',next:'mawlesResearch',scenes:[
  ['Phó chỉ huy Alaric','Ba xe lương. Cả ba đều đi đúng theo quân lệnh.','sand',.42,.57],
  ['Phó chỉ huy Alaric','Ta cứ nghĩ con gấu là thứ nguy hiểm nhất ngoài kia.','sand',.53,.35],
  ['Elise','Đích thân ta niêm phong chúng. Cứ giao tận tay Cedric.','fire',.5,.63],
  ['Tướng quân Cedric','Ai đã sửa lệnh của ta để đưa họ vào chỗ chết?','fire',.52,.32],
  ['Thung lũng Mawles','Cùng lúc ấy, bên kia dãy núi…','petals',.63,.42],
  ['Mật thám Simon','Trước đây chúng chỉ giữ hồ. Giờ ai đến gần cũng bị cắn.','petals',.49,.44]
 ]},
 mawlesResearch:{library:'film-07',next:'arragonaWater',scenes:[
  ['Mật thám Simon','Đợi cặn trong lọ lắng xuống. Thấy màu tím ấy chứ?','petals',.49,.59],
  ['Mật thám Simon','Nó bám cả vào bờm Bạch Ngân Sư.','veil',.45,.4],
  ['Mật thám Simon','Bọn sơn hầu nhặt những viên đá này ở đâu?','dust',.56,.58],
  ['Thác Mawles','Mọi dấu vết đều dẫn về cửa hang sau thác.','spray',.49,.48],
  ['Mật thám Simon','Ta có thể canh cửa hang. Còn dòng nước thì sao?','water',.55,.62],
  ['Chăn cừu Regan','Lại nữa rồi. Thú rừng xuống tận máng uống của đàn cừu.','mist',.39,.54]
 ]},
 arragonaWater:{library:'film-08',next:'veyrathFlow',scenes:[
  ['Hannah','Cùng một giống, cùng ngày gieo. Chỉ khác nước tưới.','dust',.59,.64],
  ['Chăn cừu Regan','Cứ lần theo dấu móng. Chúng men bờ kênh suốt đêm.','mist',.41,.64],
  ['Thủy Động Mawles','Dưới chân núi, dòng nước tách làm hai ngả.','spray',.58,.5],
  ['Trong lòng hang','Bên trong lớp kén là những tinh thể màu tím.','crystal',.47,.51],
  ['Trưởng làng Yonnes','May có bản đồ này. Suýt nữa ta đào mương dẫn nước ấy về.','fire',.54,.56],
  ['Trưởng làng Yonnes','Khoan đã… Người đi gặt bên Veyrath vẫn chưa về ư?','sand',.39,.6]
 ]},
 veyrathFlow:{library:'film-09',next:'factoryInvestigation',scenes:[
  ['Đồng hoang Veyrath','Nước rút khỏi đồng, để lại những con mương trơ đáy.','sand',.6,.56],
  ['Người giữ kênh Maren','Đêm nào máy chạy, nước cũng chảy ngược dốc.','steam',.52,.49],
  ['Thợ rèn Mustafa','Khóa từng nhánh một. Đừng để vỡ ống chính!','forge',.5,.54],
  ['Người giữ kênh Maren','Nghe đi… Nước về đến ruộng rồi!','spray',.45,.64],
  ['Trinh sát Godric','Trên bản vẽ còn một đường ống không ghi tên.','fire',.57,.56],
  ['Trinh sát Godric','Nó dẫn thẳng vào nhà máy bỏ hoang phía bắc.','mist',.5,.37]
 ]},
 factoryInvestigation:{library:'film-10',next:'factoryDeepSignal',scenes:[
  ['Nhà máy bỏ hoang','Đã nhiều năm không có ai đến nhận ca.','steam',.44,.49],
  ['Người giữ kênh Maren','Vậy mà kim áp lực vẫn quay ngược.','steam',.49,.51],
  ['Gian bơm','Chốt khóa cuối cùng khép lại. Tiếng máy lịm dần.','forge',.56,.55],
  ['Người giữ kênh Maren','Ta nhớ từng cái tên trong sổ này. Ai đã gạch chúng đi?','dust',.46,.59],
  ['Tướng quân Cedric','Mang những mã số này đi đối chiếu với hồ sơ quân đội.','fire',.51,.4],
  ['Dưới sàn xưởng','Từ cầu thang ngập nước vọng lên tiếng móng thép.','mist',.54,.63]
 ]},
 factoryDeepSignal:{library:'film-11',next:'westConvoy',scenes:[
  ['Thợ rèn Mustafa','Bơm đã tắt. Bầy chó máy vẫn còn đi tuần.','spray',.5,.51],
  ['Thợ rèn Mustafa','Tránh xa vũng nước! Mạch dự phòng vẫn còn điện!','arc',.52,.46],
  ['Tầng ngập','Từng trạm chuyển tiếp tắt ngấm. Chỉ một dây còn sáng.','forge',.53,.43],
  ['Bản sao tín hiệu','Ba nhịp ngắn. Một nhịp dài.','signal',.49,.51],
  ['Trinh sát Godric','Khoan, phát lại đi. Ta đã nghe nhịp này ở đâu rồi…','fire',.46,.41],
  ['Lính gác biên giới','Đêm ba xe lương mất tích, ta nghe chính tiếng ấy.','beacon',.61,.47]
 ]},
 westConvoy:{library:'film-12',next:'tebaciaSeal',scenes:[
  ['Vệ Úy Unerstall','Ba xe lương về trạm. Sáu phu xe đều còn sống.','mist',.38,.51],
  ['Vệ Úy Unerstall','Dưới ghế xe cuối có một quân lệnh. Ngày ký là ngày mai.','fire',.62,.58],
  ['Tướng Quân Cedric','Ta nhớ vết mực này. Khi ấy, ngòi bút của ta bị gãy.','fire',.49,.39],
  ['Tướng Quân Cedric','Bản gốc vẫn ở đây. Vậy ai đã viết bản thứ hai?','signal',.52,.45],
  ['Tướng Quân Cedric','Mang cả hai về Tebacia. Chỉ giao tận tay Đại Tướng Nathan.','wind',.34,.44],
  ['Lính gác Cổng Tây','Quân của Cedric ư? Nhưng… các vị vừa vào thành sáng nay mà!','petals',.5,.47]
 ]},
 tebaciaSeal:{library:'film-13',next:'southEcho',scenes:[
  ['Đại Tướng Nathan','Lão xem dòng cuối. Ai đã thổi còi trên con tàu ấy?','fire',.54,.44],
  ['Người giữ ấn','Lysa… Con gái ta. Mười năm rồi.','mist',.42,.43],
  ['Lysa · Mười năm trước','Hai tiếng ngắn, cha nhé. Để cha biết con về.','fire',.48,.42],
  ['Chiếc còi trên xe thứ tư','Ba tiếng ngắn. Một tiếng dài. Lệnh tập hợp.','signal',.61,.56],
  ['Nam Thành Giao','Từ đỉnh Lôi Tháp, một hồi còi đáp lại.','arc',.78,.44],
  ['Lysa','Cha ơi, đừng để họ điểm danh lần nữa!','crystal',.62,.4]
 ]}
};
root.RemnantMemoryScenes=chapters;
})(globalThis);
