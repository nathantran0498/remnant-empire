# Fighter / Paladin / Rogue Lv1–60 · v0.53.0

Nguồn dữ liệu: `Remnant-of-the-Empire_Cay-ky-nang_6-class_v0.51.7.docx` do người dùng chỉnh sửa. Triển khai cả thông số, kỹ năng mới, ảnh và hiệu ứng combat theo xác nhận. Ranger, Warlock và Wizard giữ nguyên bộ dữ liệu v0.52.0.

## Quyết định đã xác nhận

- Tung Hỏa Mù: tầm 3 m, R1.8 m. Cửu Thiên Hộ Giá: tầm 4 m, R1.7 m. Địa Chấn Long Uy: quanh bản thân, R1.5 m.
- Giữ prerequisite thẳng cột: Nộ Lôi Phá ← Hộ Thể Cương Khí; Xuyên Tâm Bạo Phá ← Liên Ảnh Song Kích. Các mốc cấp chẵn không yêu cầu prerequisite.
- Với Địa Chấn Long Uy, dùng bảng B1→B5 (40–50 → 60–70) thay cho số bậc 1 khác trong đoạn mô tả, nhất quán với quy tắc ưu tiên bảng bậc đã chốt trước đây.

## Thực thi

- Mỗi class có 20 kỹ năng học/nâng bậc, tối đa 5 bậc; đánh thường luôn có và không nâng bậc. Mỗi lần lên cấp vẫn nhận 1 điểm, tối đa mang 4 kỹ năng chủ động.
- Giữ ID và bậc kỹ năng cũ. Cập nhật bốn giá năng lượng Rogue trong file: Bước Chân Đạo Tặc 5, Đâm Lén 4, Ám Sát 6, Biến Ảnh 6.
- Liên Kích mở nút Bonus Action riêng trong sidebar sau khi Action gây sát thương thành công. Không chiếm ô mang kỹ năng, không hoàn Action/Bonus và không tự nối chuỗi.
- Hộ Thể Cương Khí theo dõi lớp Khiên của chính chiêu đó; hết hạn không phát nổ. Sát thương phá lớp Khiên sẽ gây một lần sát thương Phép trong bán kính. Giữ các lớp Khiên khác còn lại.
- Huyết Chiến Bát Phương hồi một lần sau toàn bộ hit: phần hồi theo % tuân thủ trần, phần tối thiểu trên mỗi địch trúng được giữ. Không nhân hệ số giảm của Hút máu toàn phần vào hồi từ kỹ năng.
- Kim Cang Bất Hoại giảm tương đối xác suất nhận bất lợi. Các cặp Choáng/Giảm Kháng, Làm Chậm/Phá Giáp dùng chung một roll, sau đó xét miễn dịch riêng từng hiệu ứng.
- Định Ấn dành cho đòn tiếp theo của đồng minh khác người đặt; tiêu hao khi ra đòn kể cả né, tăng Chính xác và bảo đảm crit nếu trúng. Tịnh Quang xóa ngẫu nhiên 1 bất lợi đang có rồi miễn mọi bất lợi mới trong thời lượng.
- Vùng Cửu Thiên Hộ Giá cố định tại điểm chọn. Giảm sát thương từ kẻ địch ngoài vùng lên đồng minh bên trong; không giảm khi nguồn nằm trong vùng. Dư Chấn cố định tại vị trí thi triển và gây sát thương ở hai đầu lượt kế tiếp của nguồn.
- Cận Thị giảm tầm đánh/cast, sàn 1.5 m, không giảm bán kính và không áp dụng hai lần khi kiểm tra mục tiêu.
- Liên Ảnh Song Kích roll hai hit riêng, chỉ roll Độc một lần theo số dao trúng. Hư Vô Bộ Pháp áp dụng cho đòn tiếp theo trong lượt, tiêu hao khi ra đòn, kiểm tra ngưỡng Máu trước sát thương; phần Chuẩn theo Máu tối đa đối thủ.
- Thiên Cơ tích lớp khi gây bất lợi thực sự hoặc hạ địch, tối đa 5 đến hết trận. Phản Ánh Truy Mệnh kiểm tra tầm và đường nhìn, không kích hoạt chuỗi phản đòn.
- Tuyệt Mệnh tích từ sát thương thực vào Máu, không tính phần Khiên hấp thụ hoặc overkill. Vụ nổ Khiên và Tuyệt Mệnh cũng tính Hút máu toàn phần theo sát thương thực, gom toàn bộ mục tiêu trước khi hồi. Nổ cuối lượt kế tiếp thứ hai của người đặt; sát thương nổ là Phép và vẫn chịu Kháng phép/Giảm thương.

## Hình ảnh và hoạt ảnh

Ba atlas 4 cột × 6 hàng, mỗi atlas dùng 21 ô (đánh thường +20 kỹ năng), tổng 63 icon. Giữ chỉ số ô 0–11 của bộ cũ; ô 12–20 là Lv35–60. Dữ liệu descriptor có `rows:6` để crop vuông chính xác; ba ô cuối không dùng. Các bản PNG gốc được giữ ngoài package; WebP nén được dùng cả trong web và HTML offline.

Fighter dùng lưỡi thép, tia lửa, huyết khí và dư chấn đất; Paladin dùng chùy/thánh ấn, cột sáng, sóng bảo hộ và vòm sáng; Rogue dùng phi dao rõ hướng, khói, ảnh bước chân và dấu nổ. Renderer dùng tầm, góc, chiều rộng và bán kính từ chính kỹ năng; không tiêu thụ RNG combat. Giữ chế độ giảm chuyển động và hành vi hủy hoạt ảnh khi rời trận.

## Kiểm tra

Fixture `tests/fixtures/martial-document.json` trích độc lập 63 mục từ Word và ghi SHA-256; fixture `martial-untouched-classes.json` khóa dữ liệu năm bậc và VFX của ba class chưa sửa. Kiểm thử combat, học/cài kỹ năng và Liên Kích ở cả module/HTML offline; rà soát các Đồng Hành dùng hệ thống chung. Chromium đã thực thi Nộ Lôi Phá, Địa Chấn Long Uy và Liên Ảnh Song Kích, không có lỗi JavaScript.

28 kiểm thử mới đều đạt; bài kiểm tra kỹ năng chung xác nhận 93 kỹ năng ở cả năm bậc (465 trường hợp). Kiểm tra cú pháp, ZIP web/offline và thao tác combat bằng Chromium đều đạt.

Một kiểm thử cân bằng Đồng Hành có sẵn chưa đạt: Zagreus Lv10 có score 0.74 so với ngưỡng 0.75 trong `tests/robin.test.mjs`. Đã tái hiện cùng kết quả trên v0.52.0 (`ea7b7f0`); không điều chỉnh tăng trưởng/kit Đồng Hành trong phạm vi bản này.
