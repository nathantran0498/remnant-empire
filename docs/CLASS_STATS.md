# Chỉ số nhân vật · v0.24.1

Nguồn: bảng trong **GIA Tang CHI SO.docx** do người dùng cung cấp. Mỗi ô ghi **gốc Lv1 (+ tăng mỗi cấp)**; áp dụng từ Lv1 tới Lv30. Bảng này thay thế chỉ số gốc/tăng trưởng trong các tài liệu cân bằng cũ.

| Class | Sức mạnh | Nội lực | Giáp | Kháng phép | Máu | Năng lượng | Nội năng | Chính xác | Né tránh |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Fighter | 12 (+1.9) | 1 (+0) | 12 (+1.35) | 9 (+0.9) | 75 (+7) | 6 (+0.35) | 1.25 (+0.25) | 18 (+0.55) | 9 (+0.3) |
| Paladin | 6 (+0.8) | 4 (+0.65) | 14 (+1.5) | 11 (+1.15) | 83 (+8) | 6 (+0.4) | 1.3 (+0.25) | 14 (+0.5) | 11 (+0.45) |
| Rogue | 10 (+1.65) | 1 (+0) | 7 (+0.9) | 7 (+0.9) | 62 (+6) | 7 (+0.4) | 1.1 (+0.2) | 17 (+0.55) | 13 (+0.5) |
| Ranger | 9 (+1.55) | 1 (+0) | 9 (+0.9) | 9 (+0.9) | 68 (+6) | 7 (+0.35) | 1.2 (+0.2) | 20 (+0.6) | 8 (+0.3) |
| Warlock | 5 (+0.75) | 8 (+1.35) | 9 (+0.9) | 13 (+1.2) | 70 (+7) | 8 (+0.35) | 1.25 (+0.25) | 14 (+0.5) | 10 (+0.4) |
| Wizard | 1 (+0) | 13 (+1.9) | 6 (+0.65) | 11 (+1.1) | 66 (+6) | 9 (+0.4) | 1.35 (+0.3) | 13 (+0.45) | 7 (+0.3) |

Các chỉ số không có trong file giữ nguyên: Tốc độ Fighter/Ranger/Warlock 7m, Paladin/Wizard 6m, Rogue 8m; Nhanh nhẹn và mức tăng theo cấp, tỉ lệ chí mạng, sát thương chí mạng tổng125%. Giảm thương/Hút máu không có gốc hoặc tăng theo cấp. Không thay hệ số kỹ năng, trang bị hay chỉ số quái. Mickey là Fighter Lv10 nên dùng cùng bộ chỉ số mới.

## Nhân vật đã lưu

Chỉ số luôn được tính từ class và cấp hiện tại, sau đó cộng kỹ năng bị động đã học và trang bị. Bản lưu không khóa cứng bảng chỉ số cũ. Khi mở bản game mới và tiếp tục nhân vật, màn Nhân vật, so sánh trang bị, mô tả kỹ năng và actor chiến đấu đều lấy chỉ số mới; không cộng chồng lên chỉ số cũ và không cần xóa bản lưu. Chế độ thường, HTML đóng gói và nhân vật server thử nghiệm dùng chung nguồn dữ liệu.

Giữ tên/class/cấp/XP/Relz, điểm và bậc kỹ năng hợp lệ, ô mang theo, trang bị, vật phẩm, tiến trình nhiệm vụ và bản đồ. Máu/Năng lượng tối đa được làm tròn xuống như trước; chỉ số lẻ khác được giữ trong tính toán, bảng chỉ số hiển thị số nguyên làm tròn xuống, các tỷ lệ hiển thị một chữ số thập phân. Năng lượng tăng0.35/cấp vẫn tích lũy phần lẻ trước khi lấy giá trị tối đa nguyên.
