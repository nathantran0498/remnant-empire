# Rà soát kỹ năng · v0.11.1

Bản này sửa hoạt động/hiển thị, giữ cân bằng và xác suất hiệu ứng của v0.11.0.

- **Bước Chân Đạo Tặc:** theo tài liệu, +3m bắt đầu ở lượt kế tiếp. Tốc độ hiệu dụng, ngân sách di chuyển, thẻ Di chuyển, bảng mục tiêu và vùng di chuyển cùng dùng một giá trị. Rogue có 11m trong lượt được tăng, sau đó trở lại 8m. Lượt vừa dùng vẫn 8m; hover ghi rõ buff đang chờ hoặc đã có hiệu lực.
- **Di chuyển và khống chế:** Làm Chậm cập nhật ngân sách còn lại sau khi trừ quãng đường đã đi. Bất Động/Choáng/Đóng Băng chặn mét từ kỹ năng di chuyển thêm. Không cộng lặp bonus khi mở menu hoặc xem chỉ số.
- **Định hướng:** không chấp nhận hướng có độ dài bằng không. Chọn ngay chân nhân vật không thể khiến chiêu đường thẳng đánh toàn bản đồ; lựa chọn bị từ chối trước khi trừ tài nguyên.
- **Tăng/giảm sát thương:** Tập Kích, Suy Yếu và bonus đánh địch thấp Máu dùng cùng hệ số cho xem trước và gây sát thương. Xem trước có tính phần Phép phụ, sát thương Chuẩn từ bị động và Thần Phúc. Xem trước không tiêu hao buff; buff đòn kế tiếp chỉ tiêu hao khi ra đòn. Số dự kiến là trước chí mạng, overkill và điều kiện kết liễu.
- **Năng lượng:** một thanh đặc xanh, cập nhật theo tỷ lệ hiện tại/tối đa; hỗ trợ số lẻ khi hồi, có thông tin accessibility.
- **Hiệu ứng trong chiến đấu:** chỉ tên + ô vuông nhỏ chứa số lượt. Hover/focus/bấm mới hiện cơ chế, thông số cụ thể, nguồn và số lượt. Mô tả trong cây kỹ năng vẫn giữ số cạnh tên và hover định nghĩa chung theo yêu cầu trước.

## Kiểm chứng

Kiểm tra 66 nút × 5 bậc: sát thương, hồi Máu, Khiên, buff/debuff, bị động đã học, bẫy và vùng tác động. Giữ các kiểm thử hồi chiêu, đồng hồ người gây hiệu ứng, khống chế, phản công, hút Máu, dịch chuyển, đẩy lùi, điểm học, trang bị và lưu tiến trình.

Kiểm thử giao diện Rogue xác nhận 8m → 11m ở lượt kế tiếp, đi thực tế hơn 8m, rồi trở lại 8m. Kiểm thử thanh năng lượng xác nhận giá trị 5/8 tương ứng 62.5%; chip chỉ chứa tên/số, chi tiết xuất hiện trong hover. Kiểm thử preview đối chiếu sát thương thực với RNG cố định.

Các kiểm thử model/DOM không thay thế kiểm thử hình ảnh trên trình duyệt hoặc playtest toàn bộ tổ hợp trang bị/đội hình.
