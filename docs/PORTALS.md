# Cổng dịch chuyển v0.29.0

| Bản đồ | Tọa độ cổng | Điểm đến |
|---|---|---|
| Thành Solgaard | 35.9, 38.1 | Đầm lầy Taxorr |
| Thành Solgaard | 69.2, 19.6 | Rừng Irrawa |
| Rừng Irrawa | 5.7, 35.4 | Thành Solgaard |
| Rừng Irrawa | 70.4, 8.7 | Hậu tuyến Bolspock |
| Hậu tuyến Bolspock | 3.6, 31.3 | Rừng Irrawa |

Bấm cổng để nhân vật đi tới gần và tự dịch chuyển; không có hộp xác nhận trung gian. Đi ngang qua cổng bằng lệnh di chuyển thường không kích hoạt cổng. Hai tuyến khứ hồi đặt nhân vật cách cổng đối ứng khoảng 1.4m ở vị trí đi được. Cổng từ Solgaard tới Taxorr dùng điểm xuất hiện của lượt thám hiểm mới tại Taxorr.

Các cổng giữ nguyên điều kiện mở vùng: Taxorr cần Lv6 và hoàn thành chính tuyến 1; Bolspock cần Lv11. Cổng khóa có màu xám, tooltip và thông báo giải thích điều kiện. Điều kiện được kiểm tra khi bấm và khi nhân vật tới cổng. Cổng cũng xuất hiện bằng vòng tròn riêng trên bản đồ nhỏ M, tách khỏi dấu nhiệm vụ của NPC.

Mỗi lần sang vùng khác làm mới lượt thám hiểm theo cơ chế hiện có: quái, tài nguyên và vị trí ngẫu nhiên được sinh lại, các nút đã nhặt/đánh bại được đặt lại; tài nguyên trong túi và tiến trình nhân vật vẫn được giữ. Cổng là mốc cố định và được dành khoảng trống trong quá trình sinh bản đồ.

Hiệu ứng gồm texture WebP nền trong suốt quay liên tục theo mặt phẳng đất, quầng sáng thấp và các vòng gió mảnh chạy quanh chân cổng. Cổng được vẽ ở lớp mặt đất, nhân vật và NPC đứng phía trên. Người bật giảm chuyển động được xem hình tĩnh. Ảnh được nhúng sẵn trong HTML độc lập.

Kiểm tra: tọa độ và đường đi trên nhiều seed, toàn bộ năm tuyến, điểm đến đối ứng, reset khu vực và bảo toàn save, khóa Lv/quest, chọn qua minimap, không tự kích hoạt khi đi ngang, chặn thao tác trong opening, cùng bản module và bản HTML.
