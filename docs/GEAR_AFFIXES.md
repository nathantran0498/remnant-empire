# Chỉ số thêm cơ bản — v0.42.0

| Dòng | Uncommon–Epic | Legendary–Mythic | Cách cộng |
|---|---:|---:|---|
| Sức mạnh, Nội lực, Giáp, Kháng phép, Chính xác, Né tránh, Máu |1–5%|3–7%|Phần trăm, cộng dồn các nguồn trước khi tính tổng|
| Tỉ lệ chí mạng |1–5%|3–7%|Điểm phần trăm cộng trực tiếp vào tỉ lệ|
| Sát thương chí mạng |2.5–7.5%|4.0–10.0%|Điểm phần trăm, bước0.1|
| Nhanh nhẹn |1–5|3–7|Điểm cố định|
| Giảm thương, Hút máu toàn phần |0.5–2.5%|1.0–3.5%|Điểm phần trăm, bước0.1|

Pool cơ bản chỉ gồm các dòng trong bảng; không còn dòng thêm Năng lượng/Nội năng. Chỉ số chính của trang bị, hệ số độ hiếm, mức tăng tối thiểu, giá mua/bán và các chỉ số đặc biệt không đổi.

Ngân sách dòng theo Common / Uncommon / Rare / Epic / Legendary / Mythic: cơ bản0/1/2/2/3/4, đặc biệt0/0/0/1/1/1. Không lặp lại cùng một chỉ số cơ bản trong một món. Loại và xác suất dòng đặc biệt được roll trước các dòng cơ bản, giữ nguyên seed của vật phẩm. Khoảng xác suất đặc biệt vẫn2–5%.

Dòng tỷ lệ có bước0.1 hiển thị đúng một chữ số thập phân; Nhanh nhẹn không có ký hiệu %. Bảng chỉ số tính trực tiếp khi mặc/tháo và so sánh trang bị dùng cùng dữ liệu. Save lưu ID, số lượng và ô trang bị; tải bản mới tự tính lại dòng cơ bản của cả món chuẩn và món chế tạo, không đổi ID hoặc dòng đặc biệt.

Server thử nghiệm: mỗi lần vào hoặc đổi class thử nghiệm, toàn bộ Đồng Hành mở khóa và đạt `MAX_LEVEL`, XP dư bằng0. Giữ kỹ năng đã cộng/ô kỹ năng/đội hình hợp lệ; điểm chưa dùng tính theo cấp mới. Không tự cộng bậc kỹ năng. Save thường giữ tiến trình đồng hành riêng.

Dấu nhiệm vụ !/? đặt cao hơn đầu NPC14px, tính từ chiều cao đang vẽ theo tỷ lệ bản đồ. NPC đứng dùng1.65m, NPC đang bị thương dùng1.2m; không đổi cách đánh dấu trên minimap.
