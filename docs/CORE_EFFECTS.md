# Registry hiệu ứng · v0.10

Nguồn chuẩn: dist/effects.js. Kỹ năng và trang bị cùng gọi resolve/describe/info; UI không có định nghĩa riêng. Thông số hiệu ứng (cường độ, thời lượng, xác suất) được truyền từ kỹ năng/trang bị; cùng tên phải có cùng quy tắc. Burn và Bleed cố định loại/tỉ lệ theo file mới, không cho caller override.

Thời lượng trừ ở cuối lượt nguồn kế tiếp, không trừ cuối lượt tạo. Bất lợi đỏ/chữ trắng, có lợi xanh/chữ trắng. Tooltip hiện nguồn, số lượt và mô tả thật.

| ID | Tên | Quy tắc mặc định |
|---|---|---|
|slow|Làm Chậm|Giảm 50% Tốc độ di chuyển.|
|root|Bất Động|Không thể di chuyển; vẫn có thể đánh thường và sử dụng kỹ năng trong tầm.|
|stun|Choáng|Không thể di chuyển hoặc sử dụng Action và Bonus Action.|
|freeze|Đóng Băng|Không thể di chuyển hoặc sử dụng Action và Bonus Action.|
|bleed|Chảy Máu|Đầu lượt nạn nhân nhận sát thương Chuẩn bằng 2% Máu tối đa. Chỉ Giảm thương làm giảm lượng sát thương.|
|burn|Thiêu Đốt|Đầu lượt nạn nhân nhận sát thương Phép bằng 4% Máu tối đa. Kháng phép và Giảm thương có thể giảm sát thương.|
|poison|Trúng Độc|Đầu lượt nạn nhân nhận sát thương Phép bằng 4% Máu tối đa. Kháng phép và Giảm thương có thể giảm sát thương.|
|armorBreak|Phá Giáp|Giảm 25% Giáp.|
|resistBreak|Ăn Mòn Kháng Phép|Giảm 10% Kháng phép.|
|silence|Câm Lặng|Không thể dùng kỹ năng chủ động; vẫn được đánh thường, di chuyển và dùng vật phẩm.|
|disease|Bệnh Tật|Không thể hồi máu hoặc nhận hồi máu, bao gồm hút máu.|
|accuracyDown|Uy Áp|Giảm 10 Chính xác, không thể làm chỉ số này xuống dưới 5.|
|blind|Mù|Giảm 25% Chính xác.|
|offBalance|Mất Thăng Bằng|Giảm 25% Né tránh.|
|chill|Tê Cóng|Giảm 40% lượng hồi máu nhận vào; không giảm Khiên Ảo.|
|paralysis|Tê Liệt|Không thể sử dụng Bonus Action; vẫn được di chuyển và dùng Action.|
|weakness|Suy Yếu|Giảm 15% sát thương gây ra và tăng 15% sát thương nhận vào.|
|divineDot|Thiên Phạt|Đầu lượt nạn nhân nhận 10 sát thương Phép, chịu Kháng phép và Giảm thương.|
|knockback|Đẩy Lùi|Đẩy mục tiêu ra xa 1.5 m; dừng trước vật cản hoặc đơn vị khác.|
|regen|Hồi Phục|Hồi 3–5 Máu ở đầu lượt của người thi triển.|
|shield|Khiên Ảo|Nhận một lớp máu ảo giúp chống đỡ một lượng sát thương nhất định trước khi mất Máu.|
|armorWard|Kim Giáp|Tăng 15% Giáp và Kháng phép.|
|endurance|Bền Bỉ|Mỗi lớp tăng Giáp và Kháng phép: bậc 1 là 1%, mỗi bậc thêm 0,5 điểm phần trăm (bậc 5 là 3%); hiện có 1 lớp. Thời lượng không làm mới khi cộng lớp; sau khi hết phải chờ 2 lượt trước khi tích lũy lại.|
|counter|Phản Đòn|Phản công bằng một đòn đánh thường khi bị đánh trúng bởi kẻ địch trong 1 m; xác suất theo bậc kỹ năng. Không tạo chuỗi phản công.|
|evasionBuff|Thoắt Ẩn Thoắt Hiện|Tăng 15 Né tránh.|
|nextMove|Bước Chân Đạo Tặc|Tăng 3 m di chuyển ngay khi nhận hiệu ứng; giữ quy tắc thời lượng theo người thi triển.|
|nextStrike|Tập Kích|Đòn đánh/kỹ năng đơn mục tiêu kế tiếp tăng 15% sát thương. Hiệu lực được dùng khi ra đòn.|
|enchant|Dao Cường Hoá|Tăng 10 điểm % Sát thương chí mạng. Khi đánh trúng có 45% xác suất gây Suy Yếu trong 2 lượt.|
|mirage|Biến Ảnh|Mỗi lần đánh trúng hoặc né thành công nhận thêm 4 Chính xác và 4 Né tránh; hiện có 0 lớp. Các lớp mất khi Biến Ảnh kết thúc.|
|iceArmor|Băng Giáp|Khi bị đánh trúng, phản lại 10 sát thương Phép. Không kích hoạt phản sát thương tiếp.|
|divineBlessing|Thần Phúc|Đòn đánh và kỹ năng đơn mục tiêu đánh trúng gây thêm 16 sát thương Phép.|
|damageWard|Thánh Quang Bảo Hộ|Tăng 10 điểm % Giảm thương.|
|arcaneMastery|Thuật Pháp Tinh Thông|Tăng 20% Nội lực; mỗi kỹ năng chủ động đã học tốn thêm 1 Năng lượng. Đánh thường và vật phẩm không chịu phụ phí.|
|precision|Mắt Ưng|Tăng 10 Chính xác và 5 điểm % Tỉ lệ chí mạng.|
|reflect|Phản Chấn|Khi bị đánh trúng, phản 15% Máu thực mất bằng cùng loại sát thương; không kích hoạt chuỗi phản lại.|
|energyRestore|Hồi Năng Lượng|Khi đánh trúng, hồi 10% Năng lượng đang thiếu.|

Các giá trị minh họa trong bảng không phải giá trị bắt buộc của mọi kỹ năng. Trang bị có xác suất2–5%, tối đa một hiệu ứng đặc biệt/món, tính trong tổng dòng phụ. Burn: Phép4% Máu tối đa; Bleed: Chuẩn2%; Poison: Phép4%. Hút máu tính trên Máu thực gây; phản sát thương và phản công không tạo chuỗi vô hạn.

## Hiển thị chiến đấu · v0.18.1

Cả người chơi và NPC dùng `RemnantEffects.visibleStates`: lấy trạng thái hiện tại, phân loại theo registry, chỉ hiện hiệu ứng còn lượt; Mirages0 lớp vẫn là buff có thời hạn. Khiên hết điểm không hiện chip/aura. Bubble đối thủ có nhóm Có lợi trước, Bất lợi sau, mỗi nhóm flex hàng ngang tự wrap. Hai nhóm của người chơi giữ rail trái/phải. Tên + ô lượt ở chip; mô tả chung, thông số thực, nguồn và thời lượng ở hover.

Cập nhật DOM giữ chip còn tồn tại để hover/focus không chập chờn. Core events được gom theo microtask để đọc trạng thái sau resolve, đồng bộ trước khi chờ hoạt ảnh kết thúc. Khi tiêu hao/hết hạn/mất mục tiêu hoặc rời arena, hover cũ đóng. Tập Kích là buff2 lượt tối đa, tiêu hao ở đòn/kỹ năng đơn tiếp theo ngay khi ra đòn; chip biến mất khi đã tiêu hao. Không đổi cơ chế hoặc đồng hồ nguồn của hiệu ứng.

## Bảng nhân vật bên phải arena · v0.18.11

Hiệu ứng của nhân vật chính nằm cuối bảng điều khiển bên phải bản đồ, dưới sáu ô thao tác (2 cột × 3 hàng), vật phẩm và nút kết thúc lượt. Có lợi ở trên, bất lợi ở dưới; chip xếp hàng ngang và xuống dòng, chỉ tên + ô số lượt. Hover/focus/bấm giữ bubble và cập nhật trạng thái trực tiếp; bỏ chọn đối thủ không làm mất nhóm hiệu ứng nhân vật. Không có hiệu ứng thì hiện thông báo trống. Toàn bộ bảng có thể cuộn khi vượt chiều cao viewport.


## Hiệu ứng Đồng Hành v0.36.0

- Hoảng Hồn: giảm hồi Máu và Khiên Ảo nhận vào; từng kỹ năng định nghĩa mức giảm và thời lượng.
- Hào Hoa: tăng ngay quãng đường di chuyển còn lại/tối đa và Chính xác; thời lượng theo lượt nguồn.
- Lửa Hồn: sát thương Phép ở đầu lượt nạn nhân, theo Máu tối đa và cấp nạn nhân; chịu Kháng phép/Giảm thương.

Mô tả hover giữ tác dụng chung; con số và thời lượng nằm ngoài phần định nghĩa. Samaira dùng40% giảm hồi/Khiên, +1.5m di chuyển và7–15 Chính xác, Lửa Hồn4% Máu tối đa + cấp nạn nhân trong2 lượt. Chảy Máu của Quỷ Cẩu dùng3% Máu tối đa sát thương Chuẩn trong2 lượt.


## Hiệu ứng Sativa (v0.37.0)

- Trói Chân (`entangle`): không thể di chuyển, không khóa Action/Bonus; tương đương hạn chế di chuyển của Bất Động.
- Nguyền Rủa (`sativaCurse`): đáp trả sát thương Phép khi nạn nhân đánh trúng người đặt; thông số từng bậc nằm cạnh tên hiệu ứng. Không phản chuỗi.
- Trói Hồn (`soulBind`): sát thương gây mất Máu cho nạn nhân hồi Máu cho nguồn liên kết còn sống, tuân thủ cơ chế hồi phục chung.
- Nấm Ký Sinh (`parasite`): giảm Nội năng thực và tăng giá kỹ năng chủ động; đòn thường/vật phẩm không tăng giá.

Cùng quy tắc thời lượng cuối lượt nguồn; bubble tên hiệu ứng chỉ giải thích tác dụng chung, số liệu và số lượt hiện bên cạnh/trong khung chi tiết.

## Hiệu ứng Zagreus (v0.38.0)

- Sốc Điện (`electricShock`): khóa Bonus Action, giảm sát thương tấn công Vật lý và Phép; không đổi DoT.
- Lôi Giáp (`thunderArmor`): khi bị đánh trúng, roll chung phản Phép và đẩy lùi, một lần mỗi đòn; không phản chuỗi.
- Phong Lôi Thác (`stormStride`): tăng di chuyển ngay khi nhận, giữ quãng đường đã đi; thời lượng theo nguồn.
- Va chạm Bão Tố: Đẩy Lùi lưu nguồn riêng; khi gặp một kẻ địch khác trên đường, cả hai nhận Choáng và sát thương Phép thêm, không roll trúng lần nữa. Không kích hoạt khi chạm vật cản/đồng minh.

Bubble tên chỉ giải thích chung. Giá trị từng bậc, lượng phản theo Nội lực hiện tại, quãng đường và số lượt nằm ngoài phần diễn giải tên, cùng quy cách các hiệu ứng hiện có.

## Hiệu ứng Robin (v0.39.0)

- Cường Hóa (`empower`): cộng điểm% Tỉ lệ chí mạng.
- Rình Rập (`stalk`): đòn kế tiếp thêm sát thương Phép theo Máu tối đa mục tiêu nếu trúng; tiêu hao khi ra đòn. Chỉ đao đầu tiên của Song Đao được hưởng.
- Vết Thương Sâu (`deepWound`): DoT Chuẩn theo Máu tối đa, chịu Giảm thương; giảm điểm Chính xác. Mức chắc chắn ở mục tiêu yếu vẫn cần đòn trúng trước.
- Ẩn Nấp (`hide`): tăng Né tránh theo%, giảm toàn bộ thành phần sát thương của đòn trúng đầu tiên. Tiêu hao lớp bảo vệ riêng; không mất buff Né tránh. DoT và đòn né không tiêu hao.

Tên hiệu ứng dùng bubble diễn giải chung; giá trị/thời lượng hiện bên cạnh theo quy cách hiện có.

## Hiệu ứng Fleurdelys (v0.47.1)

- Thủy Ấn (`waterMark`): 2 lượt nguồn. Đặt khi đòn thường/kỹ năng đơn thể đánh trúng mục tiêu chưa có dấu; có dấu thì kích hoạt và tiêu hao. Hồi Lưu xử lý từng lượt kiếm theo quy tắc này. Sát thương thêm thuộc kỹ năng kích hoạt, dấu không có bậc.
- Thủy Lực (`tidalForce`): tăng Nội lực phẳng và điểm % Chí mạng trong 1 lượt nguồn, chỉ sau combo lướt → đánh thường kích hoạt dấu trong cùng lượt. Không cộng dồn.
- Giao Hòa (`waterHarmony`): Né tránh/Kháng phép mỗi lớp, tối đa 2 lớp, một lớp mỗi đòn thường hoặc toàn bộ lần thi triển; nhận lớp làm mới 2 lượt.
- Sinh Lưu (`lifeFlow`): tăng điểm % Hút máu trong 3 lượt, không cộng dồn.
