# Đồng hành — cân bằng v0.39.0

Wrathnar bổ sung ở v0.40.0 dùng bộ chỉ số trong tài liệu mới của người dùng; xem [WRATHNAR.md](WRATHNAR.md). Bảng hiệu chỉnh bên dưới áp dụng cho bốn đồng hành của v0.39.0.

Từ v0.46.2, Robin giữ Nội lực gốc 1, không tăng theo cấp.

Các bảng dưới đây là chỉ số hiện tại, thay bộ chỉ số trong các tài liệu phiên bản trước. Dạng `gốc / tăng mỗi cấp`. Máu/Năng lượng tối đa làm tròn xuống; Tốc độ cố định. Chỉ số tính lại khi tải hồ sơ và tạo actor, không ghi bản chụp vào save.

| Chỉ số | Samaira | Sativa | Zagreus | Robin |
|---|---:|---:|---:|---:|
| Sức mạnh |14 / 2.1|1 / 0|9 / 1.5|14 / 2.2|
| Nội lực |1 / 0|15 / 2.3|6 / 0.55|1 / 0|
| Giáp |10 / 1.3|7 / 0.9|14 / 2.1|8 / 1.1|
| Kháng phép |11 / 1.4|13 / 1.75|9 / 1.4|8 / 1.1|
| Máu |66 / 7|65 / 7|78 / 8.5|59 / 6.5|
| Năng lượng |6 / 0.4|7 / 0.45|6 / 0.4|6 / 0.4|
| Nội năng |1.35 / 0.19|1.35 / 0.27|1.3 / 0.22|1.25 / 0.18|
| Chính xác |20 / 0.9|16 / 0.78|16 / 0.8|19 / 0.88|
| Né tránh |12 / 0.5|10 / 0.48|11 / 0.65|15 / 0.75|
| Nhanh nhẹn |11 / 0.4|10 / 0.35|8 / 0.3|13 / 0.5|
| Tốc độ |6.5m|6m|6m|7m|
| Tỉ lệ chí mạng |5%|5%|5%|10%|
| Sát thương chí mạng |125%|125%|125%|125%|

Giảm thương và Hút máu toàn phần gốc0. Bị động học bằng điểm cộng riêng sau bảng trên. Hồi Năng lượng vẫn bằng33% Nội năng. Không sửa hệ số, xác suất, thời lượng, chi phí hoặc hồi chiêu của các kỹ năng Samaira/Sativa/Zagreus.

## Mốc Common và cách kiểm tra

Mỗi người có một class tham chiếu: Samaira–Ranger, Sativa–Wizard, Zagreus–Paladin, Robin–Rogue. Nhân vật tham chiếu dùng món Common có cấp yêu cầu cao nhất không vượt cấp nhân vật ở từng ô hợp lệ, dây chuyền phù hợp hướng tấn công; không có dòng cộng thêm, bị động học hoặc buff. Đồng hành cũng chưa cộng bị động. Không có hệ số85% nhân vào sát thương hoặc chỉ số lúc chơi.

Lệnh `node scripts/companion-balance.mjs` dùng mô hình combat thật để xuất bảng kiểm tra ở toàn bộ30 cấp:

- 60% điểm: sát thương đánh thường kỳ vọng sau Giáp/Kháng phép, ACC/Né tránh và chí mạng.
- 30% điểm: Máu hiệu dụng trước tổ hợp Vật lý/Phép bằng nhau, có tính phòng thủ và né.
- 10% điểm: ngân sách Năng lượng tối đa và hồi đầu lượt.

Đối thủ kiểm tra dùng cùng một đường tăng trưởng công/phòng/trúng/né cho cả hai bên được so sánh; không dùng boss và không chọn quái có lợi cho từng người. Đây là thước đo ngân sách chỉ số nội bộ, không phải dự đoán tỷ lệ thắng hoặc khẳng định mọi kỹ năng đều gây85% sát thương người chơi.

| Đồng hành | Điểm trung bình so với Common | Khoảng ở Lv1–30 |
|---|---:|---:|
| Samaira |≈86%|77–97%|
| Sativa |≈86%|80–98%|
| Zagreus |≈85%|75–103%|
| Robin |≈86%|78–100%|

Các bậc mua trang bị Common tạo bước nhảy ở mốc5/10/20/30, trong khi đồng hành tăng đều theo cấp nên từng mốc không đúng bằng85%. Kỹ năng và lợi thế tình huống được giữ riêng: Samaira có Quỷ Cẩu thêm lượt hành động, Sativa mạnh khi độc/nguyền rủa/liên kết phát huy, Zagreus có phản kích/hồi nhóm/va chạm, Robin có hai đao/dịch chuyển/dồn sát thương. Không đẩy tất cả các chỉ số của mọi người lên85% đồng loạt, vì như vậy các bộ kỹ năng này có thể tạo giá trị vượt quá vai trò.

Một phần ngân sách Máu cũ được chuyển sang công, trúng và tài nguyên. Samaira có công tốt hơn nhưng không quá nhiều Máu cùng Quỷ Cẩu; Sativa có Nội lực và Năng lượng tốt, Giáp thấp; Zagreus giữ Máu/Giáp cao nhất, Nội lực phụ đủ để sát thương hỗn hợp có ý nghĩa; Robin có Né tránh, chí mạng, Nhanh nhẹn tốt nhưng phòng thủ thấp hơn Zagreus. Nội lực phụ của Robin hỗ trợ phần Phép của Rình Rập.

## Save và XP

Chỉ số mới áp dụng cho người đang có trong roster. Giữ cấp, XP, bậc, điểm chưa dùng, bốn ô kỹ năng, đội hình và tiến độ nhân vật chính. Robin mới ở Lv1 có một điểm, chưa tự vào đội. Không tăng XP, không thêm XP nhiệm vụ, không bù cấp hoặc cơ chế bắt kịp. Chỉ đồng hành được mang vào trận nhận cùng XP chiến đấu với người chơi như trước.
