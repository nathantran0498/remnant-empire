# Remnant of the Empire

Bản thử RPG chiến thuật theo lượt, chạy bằng HTML/CSS/JavaScript và Canvas 2D. Phiên bản 0.12.1.

## Chơi

Mở `dist/Remnant-of-the-Empire.html` bằng trình duyệt để chơi offline; không cần cài đặt. Hoặc phục vụ thư mục `dist` bằng máy chủ tĩnh. Bản hosted dùng cùng mã nguồn.

Nhập tên, chọn Fighter / Paladin / Rogue / Ranger / Warlock / Wizard. Cấp mặc định 1, có các cấp thử 5/10/15/20/25/30. Game mở trang Nhân vật trước khi vào chiến trường. Bảng tạo nhân vật có chín chỉ số theo lưới 3×3; Tốc độ cố định theo class, Chính xác và Né tránh tăng nhẹ theo cấp.

Nhân vật mới cấp 1 có **1 điểm kỹ năng**, chưa học sẵn kỹ năng nào. Vào **Kỹ năng**, chọn một trong hai kỹ năng cấp 1 và bấm +. Mỗi cấp thêm một điểm; mỗi bậc tốn một điểm, tối đa bậc 5. Bị động trong cây chỉ có tác dụng sau khi học; không còn nội tại class có sẵn. Có 11 nút mỗi class, trải qua bảy mốc cấp 1–30. Cấp lẻ nối dọc theo hai cột cố định; cấp 10/20/30 đứng giữa, không yêu cầu prerequisite. Ba ô chủ động mang theo trận được gắn riêng; đánh thường, di chuyển và bình máu luôn sẵn có.

Thanh trái cố định: **Nhân vật / Kỹ năng / Túi đồ / Cửa hàng**, thêm nút THÁM HIỂM. Túi đồ hiển thị nguyên liệu đã thu thập; danh sách trang bị theo slot/class nằm ở trang Nhân vật. Cửa hàng hiện là màn hình dự kiến. Thay đồ/học điểm trước hoặc sau trận; không sửa giữa giao tranh.

## Điều khiển

- Chọn Di chuyển rồi bấm điểm trống; bấm lại điểm đó để mở ✓ / ✕ tại điểm đến. Đường đi vòng vật cản và trừ đúng quãng đường. Không tốn Action.
- Chọn kỹ năng, bấm mục tiêu rồi bấm lại để xác nhận ngay trên mục tiêu. Có thể chọn đối tượng trước khi chọn kỹ năng.
- Kỹ năng tự dùng mở xác nhận trên nhân vật ngay khi chọn. Bấm bản thân chỉ xem thông tin, không mở danh sách kỹ năng.
- Vùng tròn, đường thẳng và hình nón có xem trước cùng phạm vi dùng để tính trúng. Dịch chuyển cần điểm hạ cánh trống; đẩy lùi dừng trước vật cản/đơn vị.
- Tròn xanh là Action, thoi cam là Bonus Action. Kỹ năng chỉ dùng biểu tượng tài nguyên và giá Năng lượng.
- Hover kỹ năng để đọc, hoặc nút i trong thanh chiến đấu để ghim thông tin. Tên hiệu ứng gạch chân mở bubble giải thích chung. Các tooltip, dropdown và thông báo dùng giao diện game.
- Phím 1–7 chọn thao tác, M di chuyển, Enter mở/xác nhận lựa chọn, Esc đóng lớp thông tin trên cùng, Space kết thúc lượt. Nút đang focus vẫn giữ hành vi bàn phím chuẩn.

## Quy tắc hiện tại

Sát thương Phép dùng **Nội lực**; **Nội năng** hồi năng lượng ở đầu lượt. Chí mạng cơ bản là tổng 125%. Vật lý đỏ, Phép xanh, Chuẩn trắng; chí mạng cam đậm. Giá trị sát thương cuối làm tròn xuống, tối thiểu 1 khi có sát thương. Chỉ số thường hiển thị số nguyên; tỷ lệ một chữ số thập phân. Giảm thương/Hút máu toàn phần không có gốc hoặc tăng trưởng cấp; trang bị cung cấp chúng, và kỹ năng Giảm thương Paladin trong file vẫn được giữ.

Hiệu ứng chỉ giảm lượt ở **cuối lượt kế tiếp của nguồn**. A1 gây Thiêu Đốt2 lên B: cuối A1 còn2, đầu/cuối B1 còn2, đầu A2 còn2, cuối A2 còn1. DOT gây sát thương ở đầu lượt nạn nhân; HoT hồi ở đầu lượt nguồn. CD1 chặn nguyên lượt kế tiếp, hồi ở lượt sau đó.

Save trước v10 giữ tên/class/cấp/XP/trang bị và hoàn lại toàn bộ điểm kỹ năng. Save v10 được giữ các kỹ năng còn hợp lệ với nhánh mới, hoàn điểm cho kỹ năng không đạt prerequisite mới. Save v10 giữ nguyên bậc và vị trí ba ô đã gắn. Lưu cục bộ bằng localStorage; không đồng bộ tài khoản.

## Dữ liệu và đề xuất

- [Cây kỹ năng 6 class và các giả định cần duyệt](docs/CLASS_BALANCE.md)
- [Registry hiệu ứng dùng chung](docs/CORE_EFFECTS.md)
- [Trang bị, điểm học và migration](docs/CHARACTER_AND_SKILLS.md)
- [Quy tắc pop-up](docs/UI_SURFACES.md)

Fighter, Paladin, Rogue, Wizard theo `New Rich Text Format.docx` và các xác nhận trong hội thoại. Ranger/Warlock là đề xuất. File đính kèm được dùng làm dữ liệu thiết kế, không phải chỉ dẫn vận hành.

## Kiểm tra và đóng gói

```sh
npm ci
npm run check
npm test
npm run build:standalone
```

Không cần thư viện runtime. Các mô-đun tách effects → classes → skills → progression → combat → ui → menus → game. `build:standalone` nhúng toàn bộ vào một HTML, dùng sans-serif hệ thống khi offline.

Giới hạn: hai bản đồ khám phá 72×40m, đấu trường 20×12m với 1–3 đối thủ/nhóm; chưa có chiến dịch, shop thật hoặc hệ thống đồ rơi trang bị. Bộ kiểm thử model/DOM kiểm tra hành vi; không thay thế kiểm thử hình ảnh trên trình duyệt.

V0.11.1 sửa đồng bộ Tốc độ/di chuyển, preview sát thương khi có buff và hướng chiêu rỗng; năng lượng dùng thanh đặc, chip hiệu ứng chiến đấu chỉ có tên + số lượt, hover có thông số. [Báo cáo rà soát kỹ năng](docs/SKILL_AUDIT.md).

## Thám hiểm · v0.12.1

Bấm **THÁM HIỂM** để mở danh sách địa điểm bên phải. Mỗi thẻ có hình đại diện, tên và cấp quái. Chọn Thành Solgaard hoặc Rừng rậm Irrowa. Khung khám phá phủ phần màn hình bên phải thanh điều hướng, bản đồ72×40m gấp12 lần diện tích đấu trường.

- Chuột trái: đi tới điểm trống, tự vòng vật cản. Bấm NPC/tài nguyên/nhóm địch để tự tới gần và tương tác. Không giới hạn mét theo lượt ngoài khám phá.
- Rê sát viền: kéo camera từ từ. **Về nhân vật** đưa camera về chỗ đang đứng.
- **M / Bản đồ**: bản đồ nhỏ; NPC là chấm vàng, hover hiện tên, bấm để tìm đường tới NPC. Chấm đỏ là nhóm địch, hình thoi xanh là bạn.
- Solgaard có tường thành/cổng ở Bắc–Đông–Nam–Tây, bốn tháp góc, nhà gạch đổ nát; ba NPC: Thầy thuốc Harrington, Thợ rèn Arch, Tu sĩ Von Swarzer. Hội thoại hiện thông báo nội dung đang khóa.
- Irrowa có10 nhóm quái cố địnhLv1–5, 12 que gỗ,6 mỏ đá,6 mỏ đồng. Nhặt/khai thác mỗi điểm nhận1–3 đơn vị, lưu ngay vào Túi đồ. Mỗi điểm thu thập một lần.
- Bấm nhóm địch, xem danh sách tên/level/Máu/Giáp/Kháng phép/tầm, chọn Chiến đấu hoặc Quay lại. Combat chuyển sang đấu trường riêng và dùng đúng đối thủ đã xem.
- Thắng nhận XP một lần, nhóm biến mất khỏi bản đồ. **Trở lại thám hiểm** quay về vị trí vừa rời; thua có thể thử lại hoặc về bản đồ. Không đổi khu khi trận chưa kết thúc.

Tài nguyên, nhóm đã thắng, địa điểm và vị trí được lưu cùng nhân vật trên thiết bị. Chưa có hồi sinh nhóm quái/tài nguyên; mỗi combat khởi tạo đầy Máu/Năng lượng và ba bình như bản thử trước. NPC thành chưa mở dịch vụ. Chi tiết: [Thế giới khám phá](docs/EXPLORATION.md).

## XP và trở lại arena · v0.12.1

XP lên cấp L→L+1: **100 +45 × (L−1 +floor(L/10))**. XP mỗi quái cấp M: **max(1, floor(4×√M))**. Thưởng cả nhóm là tổng từng quái, chỉ nhận khi thắng. Chưa có điều chỉnh theo chênh lệch cấp. Trần hiện tại vẫn cấp30; XP dư trong save cũ được quy đổi qua các mốc mới khi tải, không mất XP hoặc dữ liệu trang bị/túi.

Trong combat, mở bất kỳ menu bên trái sẽ có thanh cố định **Quay lại trận chiến**. Nút trở về đúng trận, giữ nguyên HP/Năng lượng/mét đã đi/lượt/hồi chiêu/đối thủ; không bắt đầu trận mới. Thám hiểm vẫn bị chặn khi combat chưa kết thúc, nhưng luôn có đường trở lại arena.
