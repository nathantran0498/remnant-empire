# Wrathnar — CHIẾN BINH CÔNG LÝ (v0.40.0)

Dữ liệu từ `COMPANION - Wrathnar.docx`. Portrait `dist/assets/companion-wrathnar.png` là nguyên ảnh trong `Wrathnar.rar`, SHA-256 `6b5d5cf69859142618c2f36a316304d0cfe7f44bcb304a2c04ce55fcb1beab5e`. Không vẽ lại, đổi màu hoặc nén lại portrait. Sprite combat và atlas kỹ năng được tạo riêng theo tạo hình đó.

| Chỉ số | Lv1 | Mỗi cấp |
|---|---:|---:|
| Sức mạnh |12|1.75|
| Nội lực |1|0|
| Giáp |14|2.1|
| Kháng phép |13|2.05|
| Máu |82|8.7|
| Năng lượng |6|0.4|
| Nội năng |1.25|0.18|
| Chính xác |9|0.6|
| Né tránh |9|0.6|
| Tốc độ |6m|0|

Chỉ số không ghi trong tài liệu dùng chuẩn vai trò đỡ đòn: Nhanh nhẹn8 +0.3/cấp, chí mạng5%, tổng sát thương chí mạng125%, Giảm thương/Hút máu/Xuyên Giáp gốc0. Chỉ số tài liệu mới được giữ nguyên, không áp thêm hệ số cân bằng85% lên chúng. Máu và Năng lượng tối đa làm tròn xuống; hồi Năng lượng33% Nội năng. Các đồng hành khác và cơ chế XP giữ nguyên.

## Kỹ năng

| Cấp | Tên | Tài nguyên | Năng lượng | Hồi | Tầm |
|---|---|---|---:|---:|---|
|1|Đại Phủ Trảm · luôn có|Action|0|0|1.5m · Cận chiến|
|1|Vũ Điệu Chiến Binh|Action|3|2|AoE quanh bản thân R2.4m|
|5|Hộ Pháp Kim Cang|Bonus|3|4|Bản thân|
|10|Thần Linh Ban Phước|Bonus|4|5|Bản thân/đồng minh3m|
|15|Áp Chế|Action|5|4|Nón2m, góc65°|
|20|Nhát Rìu Định Mệnh|Action|6|6|Dịch chuyển tới địch trong2m|
|25|Đại Bản Cường Hóa|Bị động|—|—|Vĩnh viễn sau khi học|

Mỗi kỹ năng tối đa5 bậc; dùng4 ô chủ động, bị động luôn áp dụng sau khi học. Save cũ tự thêm Wrathnar Lv1 với1 điểm kỹ năng, không tự thay người đang trong đội hoặc sửa tiến trình đồng hành cũ.

Các quy ước triển khai:

- Kháng Ma Thuật ngăn khống chế mới: Choáng, Đóng Băng, Bất Động, Trói Chân, Làm Chậm, Câm Lặng, Tê Liệt, Sốc Điện, Đẩy Lùi và Kéo Về. Không tẩy hiệu ứng có sẵn; không miễn sát thương, độc, chảy máu hoặc giảm phòng thủ. Khiên Ảo có cùng thời lượng2 lượt.
- Ban Phước tính sát thương thêm từ Máu đã mất của kẻ địch trước mỗi đòn, chịu Kháng phép/Giảm thương bình thường. Chính xác cộng riêng khi kiểm tra đòn đơn mục tiêu; không tăng Chính xác toàn cục cho AoE. Song đao dồn một địch được hưởng; chia hai địch không được hưởng.
- Áp Chế chỉ roll kéo khi đánh trúng; kéo tới tầm cận chiến1.5m, dừng trước vật cản/đơn vị, không tiêu hao quãng đường của nạn nhân. Không kéo mục tiêu đã đứng trong tầm ra xa.
- Nhát Rìu Định Mệnh xét Máu trước đòn: dưới35% chuyển sát thương chính sang Chuẩn, không phải kết liễu tức thì. Chỉ hạ gục mới xóa hồi chiêu, không hoàn Action hay Năng lượng; vẫn kiểm tra trúng và chịu Khiên Ảo/Giảm thương.
- Xuyên Giáp cộng với phần bỏ qua Giáp của kỹ năng, giới hạn100%, chỉ tác động sát thương Vật lý. Lưu giá trị nguồn khi tạo hiệu ứng có thời lượng.
- Hiệu ứng hết lượt theo cuối lượt người gây ra, bỏ qua lượt thi triển như hệ thống hiện tại.

Kiểm tra: `node tests/wrathnar.test.mjs`; kiểm tra trình duyệt thực cho cả bản module và HTML độc lập, đối chiếu SHA-256 portrait và luồng buff đồng minh/kéo/kết liễu.
