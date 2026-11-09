# Nhân vật, trang bị và cây kỹ năng — v0.8

Quy tắc chạy trong `dist/progression.js`; giao diện trong `dist/menus.js`. Đây là dữ liệu và tài liệu được lưu trong repository để dùng lại khi phát triển, không phải bộ nhớ tài khoản ChatGPT.

## Hai màn hình đã triển khai

Thanh điều hướng cố định bên trái có Nhân vật / Kỹ năng / Túi đồ / Cửa hàng; nút Vào chiến trường ở cuối thanh. Sau tạo hoặc tiếp tục nhân vật, game mở Nhân vật và chưa chạy lượt địch. Túi đồ và Cửa hàng hiện là màn hình thông báo phạm vi bước sau.

Nhân vật có 14 chỉ số chính và Hút máu toàn phần, 7 ô trang bị: Vũ khí, Mũ, Áo giáp, Găng tay, Giày, Nhẫn, Dây chuyền. Bấm ô để lọc đồ trong túi theo loại và class; bấm đồ để mở bubble bên cạnh; bấm Trang bị/Tháo. Đồ đang mặc đứng đầu danh sách, có chấm xanh ở góc trên phải hình đại diện. Đổi đồ cập nhật bảng chỉ số ngay và lưu trên thiết bị. Trang bị mẫu gồm đủ 6 độ hiếm cho mỗi ô để kiểm tra giao diện, chưa phải hệ thống rơi đồ hoặc kinh tế.

Vũ khí theo class. Giáp/mũ/găng/giày chia nhóm Fighter–Paladin, Rogue–Ranger, Warlock–Wizard; phụ kiện dùng chung. Thay đồ, học/nâng bậc và đổi bộ kỹ năng trước trận hoặc sau khi trận kết thúc để tránh đổi đồ lấy tài nguyên giữa trận.

## Độ hiếm và dòng thêm

| Độ hiếm | Màu tên | Hệ số chỉ số chính so với Common | Tổng số dòng thêm |
|---|---|---:|---:|
| Common | Trắng | 1,00 | 0 |
| Uncommon | Xanh lá | 1,10 | 0 |
| Rare | Xanh dương | 1,21 | 1 |
| Epic | Tím | 1,42 | 2 |
| Legendary | Cam | 1,66 | 3 |
| Mythic | Đỏ | 1,93 | 4 |

**Dòng đặc biệt tính chung vào tổng số dòng thêm**, theo xác nhận của người dùng. Mỗi món có tối đa 1 dòng đặc biệt. Ví dụ Mythic có 3 dòng thường + 1 dòng đặc biệt, hoặc 4 dòng thường; Rare có 1 dòng thường hoặc 1 dòng đặc biệt. Đồ mẫu chọn dòng bằng seed cố định; mở lại menu hoặc tải lại không đổi kết quả. Tỷ lệ chọn một dòng đặc biệt trong bộ mẫu là 45%, chỉ dùng tạo dữ liệu thử, chưa phải tỷ lệ loot đã cân bằng.

| Dòng thường | Rare / Epic | Legendary / Mythic |
|---|---:|---:|
| Sức mạnh, Nội lực, Giáp, Kháng phép, Chính xác, Né tránh, Máu, Năng lượng, Nội năng | +5–15% | +10–20% |
| Nhanh nhẹn | +10–20% | +10–20% |
| Tỉ lệ chí mạng | +5–15 điểm % | +10–20 điểm % |
| Sát thương chí mạng | +10–20 điểm % | +15–30 điểm % |
| Hút máu toàn phần | +2–5 điểm % | +2–5 điểm % |

Mỗi chỉ số thường chỉ xuất hiện một lần trên cùng một món. Các dòng đặc biệt và quy tắc chiến đấu dùng chung nằm trong [CORE_EFFECTS.md](CORE_EFFECTS.md).

## Cộng chỉ số và hiển thị

Tính lại từ đầu mỗi lần đổi trang bị: lấy chỉ số theo class/cấp và bị động đã học, cộng chỉ số chính phẳng của mọi món, rồi nhân với tổng phần trăm cộng thêm của chỉ số đó. Các dòng phần trăm cộng với nhau, không nhân dây chuyền: 100 Sức mạnh +10% +5% = 115. Chí mạng, sát thương chí mạng và hút máu cộng trực tiếp theo điểm phần trăm. Chí mạng mặc định là **125% tổng sát thương**. Tỉ lệ chí mạng tối đa 100%; Giảm thương tối đa 95%.

Bảng chỉ hiển thị kết quả cuối: chỉ số không phải tỷ lệ làm tròn xuống, số dương; tỷ lệ hiển thị đúng một chữ số thập phân (0,0% khi chưa có). Máu và Năng lượng tối đa là số nguyên. Các giá trị khác giữ độ chính xác nội bộ để không mất tăng trưởng nhỏ; số mét di chuyển còn lại trên chiến trường vẫn có số lẻ để người chơi đo đường đi.

Hút máu toàn phần tính từ Máu thực mất khi đòn trực tiếp/bẫy/AOE đánh trúng, không tính phần khiên hấp thụ, phần dư khi kết liễu, DOT hoặc sát thương phản lại. Bệnh Tật chặn mọi hồi máu. Khi không đủ một đơn vị hồi, lượng hồi làm tròn xuống thành 0; không hiển thị số sát thương 0.

## Cây kỹ năng

Chỉ hiện 9 ô của class hiện tại. Mỗi ô là biểu tượng vuông, có bậc 0–5 và dấu + ở góc dưới phải. Rê chuột, lấy nét hoặc bấm để mở bubble: thông tin kỹ năng, tầm/R/S, khoảng sát thương/hồi phục, tài nguyên, hồi chiêu, bậc hiện tại/bậc tiếp, điều kiện học, nút nâng và nút gắn ô 1–3.

Hai kỹ năng khởi đầu được cấp miễn phí ở bậc 1. Nhân vật có 1 điểm ở cấp 1, nhận thêm 1 điểm mỗi cấp sau: tổng ngân sách bằng cấp nhân vật. Mỗi lần học hoặc tăng một bậc tốn 1 điểm; bậc tối đa 5. Không tự tăng bậc khi lên cấp. Điểm còn lại được tính từ ngân sách trừ các lần đã học để không nhân đôi khi tải lại. Nội tại class luôn có; các bị động trong cây phải học mới có hiệu lực.

| Cấp yêu cầu | Ô mới | Điều kiện |
|---|---|---|
| 1 | Hai kỹ năng khởi đầu | Miễn phí bậc 1 |
| 5 | Chủ động thứ ba | Kỹ năng khởi đầu thứ hai bậc 1 |
| 5 | Bị động huấn luyện class | Kỹ năng khởi đầu thứ nhất bậc 1 |
| 10 | Chủ động thứ tư | Kỹ năng khởi đầu thứ nhất bậc 2 |
| 10 | Chủ động thứ năm | Chủ động thứ ba bậc 1 |
| 15 | Tuyệt kỹ | Chủ động thứ tư bậc 2 và thứ năm bậc 1 |
| 15 | Tinh thông | Huấn luyện bậc 2 |
| 20 | Di sản đế chế | Tinh thông bậc 2 và Tuyệt kỹ bậc 1 |

Chủ động gây sát thương/hồi phục/khiên tăng 12% hệ số mỗi bậc sau bậc 1, đạt +48% ở bậc 5; chi phí, hồi chiêu và thời lượng khống chế giữ nguyên. Kỹ năng thuần tiện ích tăng tác dụng: +0,5 m di chuyển/bậc; Thế thủ +2,5 điểm %/bậc; Chuyển hóa +0,5 Năng lượng/bậc; Phục kích +5% sát thương đòn đánh/bậc; Hào quang +2,5 điểm % làm chậm/bậc. Tinh thông và Di sản có quy tắc riêng theo class trong dữ liệu.

| Class | Huấn luyện bậc 1 | Định hướng của cây |
|---|---|---|
| Fighter | +5 Sức mạnh | Tay đôi, thủ thế, quét và phá giáp |
| Paladin | +12 Máu, +2 Giáp | Khiên, choáng, bất động, thánh thuật |
| Rogue | +3 Né tránh, +1 Nhanh nhẹn | Sơ hở, cơ động, kết liễu, chí mạng |
| Ranger | +5 Chính xác, +2 Sức mạnh | Cự ly, bẫy, xuyên giáp, mưa tên |
| Warlock | +2 Nội lực, +8 Máu | Bộ kỹ năng vật lý/phép, huyết giáp, chuyển hóa, hút máu |
| Wizard | +4 Nội lực, +0,2 Nội năng | Đơn mục tiêu/AOE tầm xa, lửa và băng |

Mỗi bậc huấn luyện sau bậc 1 tăng thêm 20% giá trị thưởng của bậc 1. Cường lực +5 có sẵn của Fighter tách riêng khỏi Cường lực nâng cao trong cây. Mọi bonus được tính lại, không cộng lặp vào bản lưu.

## Lưu tiến trình

Giữ khóa cũ `remnant-character-v4` để tiếp tục nhận bản lưu trước đây, thêm phiên bản schema 6 với `ranks` và `equipment`. Tên, class, cấp, XP được giữ; kỹ năng/trang bị được kiểm tra lại theo class, cấp, điểm và điều kiện. Kỹ năng cũ không còn thỏa điều kiện cần học lại bằng điểm được tính lại. Mỗi lần học, gắn kỹ năng hoặc thay đồ đều tự lưu. Không có cơ chế respec trong bản này.

## Hiển thị chiến đấu và thông tin bậc — v0.8

Tên nhân vật/địch trên bản đồ là chữ không có nền hộp, vẫn giữ vùng bấm lớn và thao tác chọn mục tiêu một lần. Các số sát thương nổi không chặn chuột: Vật lý đỏ, Phép xanh dương, Chuẩn trắng. Chí mạng ưu tiên màu cam và độ đậm 800 so với 500 của số thường. Sát thương Chuẩn bỏ qua Giáp, Kháng phép, Thế thủ và Bảo hộ; chỉ Giảm thương giảm lượng sát thương, khiên vẫn hấp thụ trước Máu.

Class có khả năng vật lý và phép nghĩa là có cả hai loại kỹ năng trong bộ. Mỗi kỹ năng gây một loại sát thương chính; không có loại sát thương hỗn hợp. Hiệu ứng phép phụ của Paladin gây một lần sát thương riêng, hiển thị số xanh độc lập với đòn vật lý.

Thông tin mục tiêu chia hiệu ứng thành chip Bất lợi (đỏ, chữ trắng) và Có lợi (xanh lá, chữ trắng). Hover, lấy nét hoặc bấm chip để đọc tác dụng, nguồn gây, thời lượng còn lại và đồng hồ giảm lượt.

Bubble kỹ năng giữ cùng cây DOM khi rê chuột giữa icon, bậc và dấu + của một ô. Chỉ rời hẳn ô mới lên lịch đóng, vào ô mới hoặc bubble sẽ hủy lịch trước. Thông tin so sánh tính bằng dữ liệu bậc thực: lượng khiên, hồi phục, tiện ích và các mốc Tinh thông/Di sản đều có giá trị hiện tại và kế tiếp riêng; kỹ năng chưa học xem trước bậc 1 và 2.

## Điều chỉnh hồi chiêu và xác suất — v0.8

Hồi N lượt chặn đủ N lượt riêng kế tiếp sau lượt dùng; hồi 1 dùng ở T1, chờ T2, sẵn sàng T3. Nút kỹ năng, lời giải thích và điều kiện dùng lấy cùng bộ đếm. Thời lượng hiệu ứng tiếp tục theo người tạo như trước, tách riêng khỏi hồi chiêu.

Các hiệu ứng bất lợi từ kỹ năng đều có tỷ lệ riêng, chỉ xét sau kiểm tra Chính xác thành công. Mỗi mục tiêu AOE/bẫy kiểm tra độc lập; hào quang thuần khống chế có cả kiểm tra Chính xác và xác suất hiệu ứng. Đạn lửa bắt đầu ở 40%, nâng bậc tăng 5 điểm % mỗi lần. Dòng trang bị 2–5% không bị thay đổi. Xem bảng xác suất trong CLASS_BALANCE.md.

Chỉ vòng tròn vàng dưới chân đánh dấu mục tiêu; không có khung viền, nền hộp hoặc dấu chỉ trước tên. Vùng bấm và thao tác hai lần để xác nhận vẫn giữ nguyên.
