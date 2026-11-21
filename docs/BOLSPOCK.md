# Hậu tuyến Bolspock · v0.23.0

Thuộc vùng SOLGAARD Lv1–25, kích thước65×35m. Mở ởLv12, không yêu cầu nhiệm vụ; Taxorr chỉ cần Lv6, không yêu cầu nhiệm vụ. Save thấp cấp đang ở Bolspock trở về Solgaard theo cơ chế khóa map hiện có, giữ tài sản và nhiệm vụ.

Ivan ở8.0/28.9 bên điểm xuất hiện6.0/29.5; đá tựa ở8.5/27.9. Tư thế ngồi, lưng ngả vào đá và một tay giữ bụng. Tên đầy đủ Phó chỉ huy Ivan, dấu vàng và tooltip trên minimap; hội thoại theo phong cách game, nội dung chức năng đang khóa. Điểm xuất hiện có khoảng trống an toàn, Ivan/đá cố định qua lần sinh lại.

Mặt đất xanh xám, tro đen, cây cháy và các bãi lửa/khói chuyển động. Hai arena: Chiến lũy Bolspock và Doanh trại rực lửa; ngẫu nhiên trong từng combat và giữ qua menu/chơi lại. Lửa là hiệu ứng bối cảnh, không thay đổi RNG giao tranh.

| Quái | Đội hình | Đặc trưng |
|---|---|---|
| Chim biến dị |1–3 chim cùng cấp|Cận1.5m, cơ động, Chảy Máu và Mù|
| Binh Sĩ Nhiễm Độc |1–2 lính; nhóm3 có2 lính và1 Chim/Thuật sư|Nửa khuôn mặt tím tái; sát thương vật lý, Trúng Độc/Bệnh Tật|
| Thuật Sư Hắc Ám |1 thuật sư và0–2 lính|Phép4–4.5m, Câm Lặng/Suy Yếu và Khiên Ảo|
| Dơi Ác Thần Racule |Lv15 và2 Dơi Quỷ Dị Lv15|Miniboss, hút máu/Chảy Máu/Câm Lặng|

Quái thườngLv12–18; mỗi loại4 kỹ năng, dùng Action/Bonus, MP, hồi chiêu, công thức trúng và giảm sát thương chung. Nhóm thường vẫn dùng hệ số88%/78% theo2/3 đơn vị; hộ vệ miniboss giữ đủ chỉ số. Bầy Sói/Cá sấu/Dơi thường ở các map trước vẫn3 con; Chim mới dùng quy tắc riêng1–3.

Racule Lv15 xuất hiện cố định khi không chờ hồi sinh, tối đa1. Từ v0.51.4 dùng chỉ số cuối cùng theo [bảng miniboss](MINIBOSS_STATS.md):700 Máu,85 Sức mạnh,45 Giáp,67 Kháng phép và12.5% Hút máu toàn phần. Giữ bộ chiêu riêng. Cả nhóm191XP,141Relz. Thắng đủ3 mới thưởng; rời/thua không thưởng, tải lại không nhận lặp. Rơi2–4 món Uncommon–Legendary, mỗi món lấy bậc gần nhất không vượtLv15 của từng loại, mọi class; hộ vệ có lượt rơi trang bị quái thường riêng. Xem [cơ chế rơi trang bị](EQUIPMENT_DROPS.md).

Camera, minimap, collider và lưới tìm đường dùng kích thước từng map; các map cũ vẫn72×40m. Biên đi được cách rìa0.5m. Nhóm quái/địa điểm cháy/địa hình được tạo lại khi rời vùng rồi quay lại; cùng seed giữ layout khi tải lại. Nguyên liệu/quest đã có vẫn dùng kho chung.


V0.24.3: mỗi lượt reset có đúng7 bãi tổng cộng. Racule vẫn có25% xuất hiện; nếu có, chiếm1 trong7 bãi (6 thường +1 miniboss), không làm tăng tổng số bãi.
