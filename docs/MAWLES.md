# Mawles · v0.55.1

- Thung lũng 85×48m, Lv26–32, thuộc Solgaard. Cổng Solgaard (3.3,20.1) ↔ Mawles (80,41). Yêu cầu cấp 26; không khóa thám hiểm theo nhiệm vụ.
- Mật thám Simon ở (77,39). Hồ sen, thác nước và cửa hang cố định ở phía Bắc; hang hiện khóa. Năm arena riêng, 10 bãi quái, tài nguyên và cây/hoa được tạo lại khi quay về map.
- Hà Hoa Tinh Linh Lv26–29: phép, Nhược Kháng tối đa 4 lớp, nón dây leo/Thương Ngân, hồi máu/buff đồng minh, gai độc.
- Bạch Ngân Sư Lv28–30: vật lý, xác suất xuyên Giáp, cắn theo Máu mục tiêu và tự hồi, buff bầy đàn, Báo Thù cộng dồn khi đồng minh chết.
- Hạ Sơn Hầu Lv30–32: đánh xa 4m, phá Giáp, ném chuối gây Mất Thăng Bằng và lướt/Thân Pháp.

Chỉ số mới dùng mốc gốc theo cấp trong bảng cập nhật, cộng tăng trưởng **từ mốc đó**, không cộng lại tăng trưởng Lv1. Máu và sát thương vẫn nhân hệ số nhóm 0.88/0.78 cho 2/3 quái; xác suất và sức mạnh hiệu ứng giữ nguyên. Quái cũ giữ công thức tăng trưởng hiện tại, áp dụng các chỉnh sửa chỉ số/kỹ năng trong tài liệu.

Các điểm thống nhất trong bảng: Bạch Ngân Sư lấy mốc Lv28 theo cột Lv28/Lv30; Hạ Sơn Hầu đánh thường 4m theo Phi Thạch; Mất Thăng Bằng dùng 2 lượt; Tiểu Hùng Quái lấy các giá trị cuối Lv25 đã sửa; Đại Hùng Quái lấy Kháng phép 45 theo cột cuối. Bản Năng Săn Mồi của Báo Đốm tính theo Máu tối đa mục tiêu.

Cảnh quan phân bố theo cụm trên cả phía Bắc/Đông và các đồng cỏ: cây lớn/cây non, đá, thân cây đổ, bụi cây có hoa và cỏ dại. Chừa đường và khoảng trống quanh cổng, NPC, bãi quái, tài nguyên và điểm nhiệm vụ. Thác giữ nguyên, mép Bắc có dãy núi minh họa và cửa hang mới giữ tọa độ (43,4.8); nước có lớp texture chảy, tia nước, bọt và gợn hồ theo chu kỳ 4.8 giây. Tắt chuyển động khi hệ thống yêu cầu giảm hoạt ảnh.

## Chính tuyến 7 — Bí mật dưới hồ sen

Mở sau chính tuyến 6 và Lv26. Chỉ tính kills/mẫu sau khi nhận nhiệm vụ; mẫu rơi 65%. Các điểm khảo sát lưu theo nhiệm vụ, không mất khi reset map.

| Chặng | Yêu cầu | XP | Relz |
|---|---|---:|---:|
| Mật lệnh tới thung lũng | Cedric → Simon | 200 | 150 |
| Cánh sen không còn hiền hòa | Hạ 6 Hà Hoa Tinh Linh | 650 | 400 |
| Dòng nước mang lời thì thầm | Khảo sát 3 điểm nước/phấn hoa | 350 | 250 |
| Đàn sư tử lạc nhịp | Hạ 6 Bạch Ngân Sư | 750 | 500 |
| Ánh bạc nhiễm sắc | Thu 4 mẫu lông Bạch Sư | 650 | 450 |
| Những kẻ canh triền núi | Hạ 6 Hạ Sơn Hầu | 800 | 550 |
| Khoáng thạch trong túi đá | Thu 5 khoáng thạch từ Hạ Sơn Hầu | 800 | 550 |
| Bên kia màn nước | Khảo sát ngoài cửa hang, không vào hang | 400 | 300 |
| Giữ lấy đồng hoa | Hạ 4 quái của mỗi loài | 1,200 | 850 |
| Bí mật chưa khép lại | Simon → Cedric, giao hồ sơ | 600 | 600 |

Tổng: 6,400 XP + 4,600 Relz + vũ khí Rare Lv30 đúng class. Các chặng giữa nhận/trả tại Simon, trừ phần giao hồ sơ cuối. Không thay đổi hệ thống XP Đồng Hành.

## Kiểm tra

`node tests/mawles.test.mjs` và `node tests/mawles-ui.test.mjs`: chỉ số theo mốc, giảm sức mạnh nhóm một lần, đường đi/cổng, cộng dồn/né/hiệu ứng, hỗ trợ/AI, toàn bộ nhận–thực hiện–trả nhiệm vụ, save và phân vùng arena.

## Arena Mawles

Năm bố cục được chọn ngẫu nhiên: Đồng hoa Mawles, Bờ hồ sen Mawles, Chân thác Ngân Lưu (có nước chảy), Vườn Hoa Lãng Quên (hàng rào củi/đèn cổ) và Bãi Đá Hoa Nắng (đá sáng/thân cây đổ). Mỗi bố cục có vật cản riêng; cảnh nước trong arena cũng dùng cùng chu kỳ chuyển động của thác.
