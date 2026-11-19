# Rơi trang bị · v0.43.2

| Nguồn | Xác suất | Số trang bị | Common | Uncommon | Rare | Epic | Legendary |
|---|---:|---:|---:|---:|---:|---:|---:|
| Mỗi quái thường |20%|1|55%|30%|12%|3%|0%|
| Mỗi Miniboss |100%|2–4|0%|50%|30%|15%|5%|

Tỷ lệ độ hiếm là điều kiện sau khi đã rơi. Số lượng2/3/4 của Miniboss có xác suất bằng nhau; từng món roll độ hiếm và mẫu độc lập. Mỗi hộ vệ vẫn có20% rơi một món như quái thường, vì vậy tổng trang bị của cả bãi có thể lớn hơn4. Các món có thể trùng, thuộc mọi class, không tự mặc.

Chọn bậc cao nhất có sẵn **theo từng nhóm slot/class**, không vượt cấp quái. Ví dụ Lv23: vũ khí/mũ/dây chuyền Lv20, giáp/găng/giày/nhẫn Lv15. Lv25: các loại mốc25 sẽ thay mốc15; vũ khí/mũ/dây chuyền vẫnLv20. Không thêm mẫu ngoài catalog ITEM. QuáiLv1–4 không rơi trang sức vì catalog chưa có trang sức ở cấp này. Miniboss dùng cấp chuẩn của boss5/10/15/25, kể cả dữ liệu member cũ ghi cấp khác.

Chỉ cộng vào túi và hiển thị khi thắng cả trận, qua cơ chế thưởng một lần hiện có. Thua/rời không nhận. Mở lại bãi đã thắng hoặc tải save không phát thưởng lại; thăm lại bản đồ đã reset sẽ tạo bãi mới như hiện hành. XP, Relz, nguyên liệu và Cuộn Sách Tri Thức giữ cơ chế riêng.

`equipmentDrops` xử lý mọi đối thủ; `minibossDrops` là bộ lọc tương thích chỉ roll các miniboss. `equipmentDropPool` lấy tier từ catalog hiện tại. Các bảng loot cũ riêng từng boss được bỏ để Vargan/Krokk/Racule/Đại Hùng đều theo chuẩn chung.
