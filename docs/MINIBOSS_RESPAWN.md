# Miniboss cố định — v0.49.0

| Bản đồ | Miniboss | Tọa độ |
|---|---|---|
| Rừng Irrowa | Vargan — Nanh Vương Irrowa Lv5 | 53.4 · 29.8 |
| Đầm lầy Taxorr | Cá Sấu Chúa Krokk Lv10 | 58.9 · 5.0 |
| Hậu tuyến Bolspock | Dơi Ác Thần Racule Lv15 | 57.1 · 13.4 |
| Tiền đồn Biên giới | Đại Hùng Quái Lv25 | 81.0 · 34.9 |

Mỗi map có một miniboss cố định, thay cho một bãi thường ở giữa để giữ số bãi hiện tại. Giữ hai hộ vệ, chỉ số, kỹ năng, XP và bảng rơi đồ. Vị trí boss được dành chỗ trước khi đặt bãi quái/tài nguyên/cây; sprite có vương miện vàng theo chiều cao riêng. Áp dụng cả save/map seed0 cũ.

Thắng cả nhóm lưu `world.minibossRespawnAt[zoneId] = Date.now() + 600000`. Boss ẩn và không thể bắt đầu trận mới trong thời gian chờ. Đến đúng mốc giờ, boss hiện lại tại điểm cũ; minimap đang mở cũng được cập nhật. Mốc từng map độc lập, được giữ qua đổi seed, rời map, mở menu, tải lại và thời gian ngoại tuyến. Chơi lại trận sau chiến thắng không bỏ qua đồng hồ; thua/rút lui không khởi động đồng hồ.

Nhiệm vụ Đại Hùng Quái dùng cùng boss cố định và thời gian hồi sinh; không tạo thêm boss riêng khi nhận nhiệm vụ. Tiến trình nhiệm vụ và phần thưởng vẫn như cũ. Save cũ chưa có mốc giờ bắt đầu với boss sẵn có; lần thắng kế tiếp dùng cơ chế mới. Các bãi quái thường/tài nguyên vẫn reset theo lượt thám hiểm như trước.

Thời gian dựa vào đồng hồ thiết bị, phù hợp save cục bộ hiện tại.
