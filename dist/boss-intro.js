// Story keys are encounter identities. The sewer guardian shares the factory
// machine's combat sprite, but never its story or its viewing history.
(function(root){
'use strict';
const stories={
 goldHorn:{name:'Một tiếng chuông, hai lời thề',scenes:[
  ['Volta','Ngày trước, người gác tháp chỉ đánh chuông khi một trong hai anh em ngã xuống.','rain',.5,.48],
  ['Người lữ hành','Ai vừa kéo chuông? Tay ta còn chưa chạm vào…','fire',.55,.54],
  ['Kim Giác','Ta gọi tên ngươi. Hễ đáp lại, ngươi sẽ thành một giọt rượu trong hồ lô này.','veil',.5,.28],
  ['Ngân Giác','Cứ im lặng đi. Sợi thừng này vẫn tìm được chân ngươi.','wind',.5,.29],
  ['Volta','Đếm cho kỹ. Sau sáu nhịp chuông, kẻ đã gục sẽ đứng lên.','fire',.5,.5],
  ['Kim Giác','Đệ còn đứng đó, huynh sẽ còn trở lại!','mist',.5,.47]
 ]},
 towerMirror:{name:'Bước chân thứ hai',scenes:[
  ['Volta','Qua cửa này, nếu nghe tiếng bước chân sau lưng thì đừng quay lại.','mist',.48,.48],
  ['Người lữ hành','Ta đã dừng bước. Sao mặt nước vẫn rung?','water',.59,.52],
  ['Tiếng vọng','Ngươi đã luyện đường kiếm ấy bao nhiêu đêm?','veil',.5,.43],
  ['Tiếng vọng','Ta cũng vậy. Ở bên này, ta chưa từng ngủ.','mist',.5,.5],
  ['Volta','Nhìn kìa! Một vết nứt lan qua tất cả các tấm gương!','spray',.5,.5],
  ['Bản Ngã','Hôm nay đến lượt ta bước ra ngoài.','wind',.5,.38]
 ]},
 towerKeeper:{name:'Ca gác không có bình minh',scenes:[
  ['Volta','Mỗi đêm mưa, người dưới chân tháp đều nghe thấy một nhát búa.','rain',.5,.44],
  ['Tuỳ tùng','Bẩm ngài, có người đã phá cổng. Chúng tôi có nên đánh chuông?','fire',.5,.47],
  ['Thủ Tháp Nhân','Không. Lần cuối chuông ngân, cả một thành đã biến mất.','mist',.5,.47],
  ['Thủ Tháp Nhân','Ta nhận ca gác từ đêm ấy. Chưa một ai tới thay.','veil',.5,.42],
  ['Tuỳ tùng','Sấm đã về! Dàn hàng bên chủ tướng!','rain',.5,.32],
  ['Thủ Tháp Nhân','Muốn cầm lệnh bài, hãy cho ta biết ngươi giữ nổi ngọn tháp này.','wind',.5,.42]
 ]},
 alpha:{name:'Chiếc đèn trên cành thông',scenes:[
  ['Người dẫn đường','Ta treo đèn ở đây để người đi sau khỏi lạc.','mist',.39,.43],
  ['Người dẫn đường','Lúc treo đèn, đất dưới chân ta còn nguyên.','mist',.6,.5],
  ['Lính tuần','Chúng dạt ra rồi. Đường phía trước trống cả!','fire',.56,.48],
  ['Người dẫn đường','Khoan. Ta treo đèn cao quá đầu người…','mist',.57,.28],
  ['Người dẫn đường','Mắt nó còn cao hơn đèn!','wind',.54,.36],
  ['Lính tuần','Vargan! Quay lưng vào nhau, bầy sói đã vòng ra sau!','mist',.56,.2]
 ]},
 krokk:{name:'Khúc gỗ ngược dòng',scenes:[
  ['Người lái đò','Cha ta buộc đò vào gốc cây này suốt bốn mươi năm.','mist',.36,.48],
  ['Người lái đò','Sáng nay ông dặn ta cắt dây. Ta còn cười ông.','water',.52,.51],
  ['Người lái đò','Có mỗi khúc gỗ trôi ngang, việc gì phải bỏ đò?','water',.51,.54],
  ['Người lái đò','Rồi khúc gỗ ấy chớp mắt.','mist',.56,.51],
  ['Lão ngư','Bỏ dây ra, con! Để nó lấy chiếc đò!','spray',.58,.52],
  ['Lão ngư','Lên bờ đá! Krokk leo được cả bờ bùn đấy!','spray',.51,.43]
 ]},
 racule:{name:'Hồi chuông không người kéo',scenes:[
  ['Lính gác Bolspock','Nửa đêm, chuông báo động vang lên từ tháp bỏ hoang.','fire',.59,.41],
  ['Lính gác Bolspock','Ta lên cắt dây. Có người đã cắt trước ta rồi.','mist',.64,.41],
  ['Lính gác Bolspock','Chuông vẫn đánh. Mỗi hồi lại có thêm một đàn dơi.','veil',.43,.49],
  ['Lính gác Bolspock','Lần thứ tư, ta trông thấy thứ đang gõ vào xà.','mist',.5,.49],
  ['Đội trưởng','Ai bảo trời nổi giông? Nhìn lên mặt trăng kìa!','veil',.51,.41],
  ['Lính gác Bolspock','Racule bổ xuống! Rời tháp ngay!','veil',.51,.42]
 ]},
 greatBear:{name:'Bên kia hàng cọc',scenes:[
  ['Vệ binh biên giới','Cứ tảng sáng lại có tiếng khóc bên kia hàng cọc.','mist',.54,.54],
  ['Vệ binh biên giới','Một con gấu con. Chân nó kẹt dưới thanh gỗ.','wind',.51,.53],
  ['Vệ binh biên giới','Ta nhấc thanh gỗ lên. Nó chạy được vài bước thì dừng.','mist',.59,.49],
  ['Vệ binh biên giới','Những cây giáo cắm sâu cả thước bỗng rung bần bật.','sand',.58,.51],
  ['Vệ binh biên giới','Đại Hùng Quái đứng chắn giữa ta và con nó.','wind',.44,.42],
  ['Đội trưởng','Hạ giáo xuống! Để con nhỏ chạy qua trước đã!','mist',.5,.48]
 ]},
 greatScorpion:{name:'Mảnh hổ phách',scenes:[
  ['Thợ săn','Một rãnh sâu cắt ngang lòng cốc. Ta cứ thế lần theo.','sand',.42,.49],
  ['Thợ săn','Cuối rãnh có hai con bọ cạp non nằm trong hổ phách.','fire',.51,.52],
  ['Thợ săn','Ta chỉ bẻ một mẩu. Nó còn ấm trong tay.','sand',.55,.44],
  ['Bạn săn','Này, sao giữa trưa mà bóng râm đến nhanh thế?','sand',.63,.4],
  ['Thợ săn','Cả mặt đất đội lên. Hai con non chạy về phía nó.','sand',.53,.5],
  ['Bạn săn','Bỏ xuống! Thứ ngươi cầm là một mảnh mai của nó!','fire',.52,.51]
 ]},
 vaulden:{name:'Ca gác chưa bàn giao',scenes:[
  ['Thợ máy Veyrath','Ngày trạm đóng cửa, ai cũng nhận được lệnh rút.','sand',.43,.53],
  ['Thợ máy Veyrath','Riêng Vaulden vẫn thổi còi đúng giờ đổi gác.','wind',.54,.45],
  ['Thợ máy Veyrath','Lâu lắm rồi mới có hai người lính đứng lên đáp lại.','sand',.47,.47],
  ['Thợ máy Veyrath','Kim đã chạm vạch đỏ. Lẽ ra ông phải mở van!','steam',.5,.55],
  ['Giám Trạm Vaulden','Mở van lúc này thì nước sẽ cuốn sạch trại dưới chân đồi.','spray',.5,.48],
  ['Giám Trạm Vaulden','Có ai trong các ngươi đến thay ca cho ta không?','water',.51,.42]
 ]},
 transcendentMachine:{name:'Người thợ cuối cùng',scenes:[
  ['Sổ trực tầng ba','Ngày đầu đóng xưởng. Ta đã cho toàn bộ thợ về nhà.','steam',.5,.52],
  ['Sổ trực tầng ba','Ngày thứ hai. Bánh răng đứng yên, dây dẫn vẫn nóng.','arc',.44,.5],
  ['Sổ trực tầng ba','Ngày thứ ba. Ta lần theo dây. Tất cả đều dẫn về đây.','veil',.49,.49],
  ['Lõi điều khiển','Điểm danh đầu ca. Còn một người trong xưởng.','arc',.53,.49],
  ['Sổ trực tầng ba','Ta đi tới đâu, những cỗ máy quay về phía ấy.','forge',.47,.43],
  ['Lõi điều khiển','Đã tìm thấy người thợ cuối cùng. Khóa cửa xưởng.','arc',.53,.43]
 ]},
 tattankhamun:{name:'Lời thề dưới đáy hồ',scenes:[
  ['Nhà khảo cổ Isaac','Trên cửa mộ có một lời thề. Ta mới đọc được nửa đầu.','fire',.58,.47],
  ['Nhà khảo cổ Isaac','“Khi chốt thứ ba mở, người giữ mộ sẽ đứng dậy.”','sand',.5,.48],
  ['Nhà khảo cổ Isaac','Ngai đá trống trơn. Vậy bóng ai in dưới nước?','mist',.43,.56],
  ['Tattankhamun','Ta đã thề với dân ta, ngày hồ tràn qua bậc điện…','mist',.49,.46],
  ['Tattankhamun','…rằng họ được ngủ yên. Chỉ mình ta phải thức.','sand',.51,.46],
  ['Tattankhamun','Kẻ mở cửa mộ, ngươi đến thay ta giữ lời thề ư?','mist',.55,.47]
 ]},
 metalWarden:{name:'Tiếng gõ trong đường ống',scenes:[
  ['Justin','Hồi còn trực dưới này, cha con ta nói chuyện qua ống nước.','spray',.49,.5],
  ['Justin','Hai đèn cùng sáng. Ta gõ hai tiếng, báo đã mở van.','steam',.4,.49],
  ['Justin','Khi cửa Bắc nhấc lên, cha sẽ gõ lại một tiếng.','water',.5,.57],
  ['Justin','Chiếc găng ấy… Mẹ vá cho ông bằng chỉ đồng.','mist',.67,.5],
  ['Justin','Từ ngày cha mất, lần nào ta gõ cũng có tiếng đáp.','spray',.57,.44],
  ['Justin','Giờ ta biết ai đã ở lại trực thay ông rồi.','steam',.54,.4]
 ]},
 stoneMother:{name:'Ba nhịp gõ',scenes:[
  ['Volta','Cứ sau mỗi tiếng sét, ta lại nghe ba nhịp gõ dưới chân tháp.','wind',.6,.42],
  ['Volta','Sáng nay ta thử gõ lại. Hai hòn đá ven đường bỗng nứt ra.','sand',.5,.59],
  ['Volta','Hai đứa nhỏ lồm cồm bò dậy. Chúng cứ nhìn ta, chờ đợi.','wind',.48,.48],
  ['Volta','Rồi có tiếng gõ thứ ba. Lần này, cả con đường bật tung.','sand',.5,.47],
  ['Volta','Ta hiểu rồi. Đó là tiếng mẹ chúng gọi con về.','mist',.53,.55],
  ['Volta','Lùi lại! Ngươi đang đứng giữa mẹ con nó!','sand',.5,.42]
 ]},
 orven:{name:'Ngọn đèn cuối cùng',scenes:[
 ['Edrik','Mười năm trước, đèn trên mũi đá vụt tắt. Tàu chúng tôi đâm vào đá ngầm.','rain',.35,.44],
 ['Thuyền trưởng Orven','Cầm đèn đi, Edrik. Soi cho anh em thấy lối vào bờ.','spray',.62,.48],
 ['Edrik','Tôi giơ đèn lên. Ông ấy chào tôi… rồi con tàu chìm hẳn.','rain',.73,.35],
 ['Edrik','Năm nào tôi cũng thắp lại ngọn đèn ấy. Đêm nay, có người đáp hiệu.','mist',.48,.62],
 ['Edrik','Ánh đèn quét đến đâu, những cánh buồm rách hiện ra đến đó.','beacon',.39,.44],
 ['Orven','Edrik, sao ngươi còn ở đây? Ta đã bảo ngươi đưa anh em về mà!','rain',.46,.38]
 ]}
};
function encounter(boss,zoneName,profile,party){
 const id=boss.dungeonType||boss.foeType;
 if(!Object.hasOwn(stories,id))return null;
 const foe=root.RemnantWorld.FOES[id],kind=foe.rank==='boss'?'BOSS PHỤ BẢN':'BOSS';
 const eyebrow=zoneName+'  ◆  '+kind+' LV.'+boss.level;
 return {key:'boss-'+id,id,eyebrow,title:id==='goldHorn'?'Kim Giác & Ngân Giác':foe.name,party,canSkip:profile.bossIntros?.[id]===true};
}
function remember(profile,id){
 if(!Object.hasOwn(stories,id)||profile.bossIntros?.[id]===true)return false;
 profile.bossIntros={...profile.bossIntros,[id]:true};
 return true;
}
root.RemnantBossIntro={stories,encounter,remember};
})(globalThis);
