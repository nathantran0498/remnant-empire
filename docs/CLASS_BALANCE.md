# Class và cây kỹ năng · v0.10

Fighter/Paladin/Rogue/Wizard theo file mới. Ranger/Warlock là đề xuất, có nhãn trong game. Các giá trị dưới đây minh họa bậc1 với chỉ số gốc cấp1, chưa có trang bị hay bị động. Trong game số luôn tính lại theo nhân vật hiện tại.

## Các chỗ file chưa quy định

- Phá Giáp Fighter: xác suất đề xuất35%, giữ cố định; bậc tăng sát thương theo file.
- Mũi Tên Đoạt Mệnh: tăng3–3 sát thương gốc/bậc; kết liễu sau đòn gây mất Máu, không áp dụng Boss/Miniboss.
- Thần Phúc: đề xuất3 lượt.
- Suy Yếu từ Dao Cường Hoá: đề xuất2 lượt.
- Hoả Hoàn: đề xuất +4–4 sát thương gốc và +5 điểm% xác suất/bậc.
- Đường thẳng rộng1.2m, nón60°. Dịch chuyển không dùng ngân sách mét, yêu cầu điểm trống. Đẩy lùi dừng trước vật cản/đơn vị.
- Hiệu Triệu có hiệu lực100% sau kiểm tra Chính xác; vùng Hồ Nước Độc áp dụng100% khi vào vùng, mỗi địch một lần/vùng (kể cả đang đứng trong vùng lúc tạo).
- Ranger: đánh thường85–100% Sức mạnh, Warlock:75–90% Nội lực. Các kỹ năng riêng phía dưới là đề xuất hoàn chỉnh.
- Năng lượng Rogue tăng0.12/cấp để đủ8 Năng lượng dùng Ám Sát ngay cấp20.

## Sát thương và lượt

Chỉ có Vật lý/Phép/Chuẩn; class hỗn hợp có các kỹ năng thuộc hai loại riêng, không có loại “hỗn hợp”. Mặc định sát thương trực tiếp cộng Sức mạnh hoặc Nội lực một lần. Ngoại lệ theo file: đánh thường theo hệ số, phần Phép phụ Thần Phạt, Thiên Phạt theo lượt, đòn kết liễu, Thần Phúc/Đòn Thử Thách và Băng Giáp dùng scaling được nêu riêng. Nội năng chỉ hồi Năng lượng.

ACC=Chính xác/(Chính xác+Né tránh). Đòn trượt không gây sát thương/hiệu ứng. Hiệu ứng kèm đòn có roll riêng; AOE roll theo từng mục tiêu. Vật lý chịu Giáp, Phép chịu Kháng phép, Chuẩn bỏ qua cả hai; tất cả chịu Giảm thương. Crit cơ bản tổng125%. Mỗi sự kiện sát thương làm tròn xuống, dương tối thiểu1. Sát thương Phép phụ hiện thành sự kiện riêng màu xanh.

DOT ở đầu lượt nạn nhân; HoT ở đầu lượt nguồn. Bộ đếm chỉ trừ ở cuối lượt nguồn tiếp theo, bỏ qua cuối lượt vừa tạo. Ví dụ A1 gây burn2: cuối A1=2; B1 nhận DOT, cuối B1=2; đầu A2=2; cuối A2=1; B2 nhận DOT; cuối A3 hết. CD1 chặn toàn bộ lượt tiếp theo. Đơn vị bị hạ vẫn giữ vị trí trong đồng hồ lượt để hiệu ứng họ tạo có thể hết; không tiếp tục tác động lên mục tiêu đã bị hạ.

## Bộ chỉ số gốc và tăng trưởng

| Class | Máu | Sức mạnh | Nội lực | Giáp | Kháng phép | Chính xác | Né tránh | Năng lượng | Nội năng | Nhanh nhẹn | Tốc độ cố định | Crit |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Fighter|116|24|1|14|10|85|10|6|2|10|5|8|
|Paladin|132|18|8|18|16|82|8|7|2|8|4.5|5|
|Rogue|94|25|1|8|8|90|22|6|2|15|6|15|
|Ranger|102|23|1|9|9|92|16|6|2|12|5.5|10|
|Warlock|110|12|17|11|14|84|12|7|2.1|9|5|5|
|Wizard|86|1|26|6|13|86|12|8|2.4|11|5|5|

| Class | +Máu | +Sức mạnh | +Nội lực | +Giáp | +Kháng phép | +Chính xác | +Né tránh | +Năng lượng | +Nội năng | +Nhanh nhẹn |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Fighter|11|2.8|0|1.6|1.2|0.8|0.2|0.1|0.02|0.5|
|Paladin|12|2|0.9|1.9|1.6|0.7|0.15|0.1|0.02|0.4|
|Rogue|8.5|3|0|1|1|0.9|0.35|0.12|0.02|0.7|
|Ranger|9|2.7|0|1.1|1.1|1|0.25|0.1|0.02|0.55|
|Warlock|10|1.4|2.1|1.2|1.5|0.8|0.2|0.15|0.03|0.45|
|Wizard|8|0|3.1|0.8|1.5|0.9|0.2|0.2|0.04|0.5|

## Fighter

### Lv1 · Đoạn Trảm

Chủ động · Chọn mục tiêu · 1.5 m · 2NL · Action · CD1.

Gây 28–31 sát thương vật lý khi trúng.

### Lv1 · Hồi Phục

Chủ động · Bản thân / Đồng đội · S / 3 m · 3NL · Bonus Action · CD3.

Hồi 15–23 Máu.Nhận Hồi Phục (Hồi 3–5 Máu ở đầu lượt của người thi triển. · 3 lượt).

### Lv5 · Kim Giáp

Chủ động · Bản thân · S · 3NL · Action · CD5. Cần Đoạn Trảm bậc1.

Nhận Kim Giáp (Tăng 15% Giáp và Kháng phép. · 2 lượt).

### Lv5 · Cường Lực

Bị động · Vĩnh viễn sau khi học. Cần Hồi Phục bậc1.

Tăng 5 Sức mạnh.

### Lv10 · Lạc Huyết Trảm

Chủ động · Chọn mục tiêu · 1.5 m · 5NL · Action · CD5.

Gây 33–38 sát thương vật lý khi trúng. 25% xác suất gây Chảy Máu (Đầu lượt nạn nhân nhận sát thương Chuẩn bằng 2% Máu tối đa. Chỉ Giảm thương làm giảm lượng sát thương. · 3 lượt) khi trúng.

### Lv15 · Bán Nguyệt Trảm

Chủ động · Bản thân · AoE · R: 2 m · 2NL · Action · CD2. Cần Kim Giáp bậc1.

Gây 34–40 sát thương vật lý khi trúng.

### Lv15 · Hiệu Triệu

Chủ động · Bản thân · AoE · R: 3 m · 4NL · Bonus Action · CD3. Cần Cường Lực bậc1.

100% xác suất gây Uy Áp (Giảm 10 Chính xác, không thể làm chỉ số này xuống dưới 5. · 2 lượt) khi trúng.

### Lv20 · Bền Bỉ

Bị động · Vĩnh viễn sau khi học.

Khi bị đánh trúng, nhận Bền Bỉ (Mỗi lớp tăng 5% Giáp và Kháng phép; hiện có 1 lớp. Thời lượng không làm mới khi cộng lớp; sau khi hết phải chờ 2 lượt trước khi tích lũy lại. · 2 lượt).

### Lv25 · Phá Giáp

Chủ động · Chọn mục tiêu · 1.5 m · 4NL · Action · CD4. Cần Bán Nguyệt Trảm bậc1.

Gây 38–45 sát thương vật lý khi trúng. 35% xác suất gây Phá Giáp (Giảm 25% Giáp. · 2 lượt) khi trúng.

### Lv25 · Phản Đòn

Chủ động · Bản thân · S · 6NL · Bonus Action · CD6. Cần Hiệu Triệu bậc1.

Nhận Phản Đòn (35% xác suất phản công bằng một đòn đánh thường khi bị đánh trúng bởi kẻ địch trong 1,5 m. Không tạo chuỗi phản công. · 3 lượt).

### Lv30 · Địa Chấn

Chủ động · Định hướng · Đường thẳng · 5 m · 5NL · Action · CD4.

Gây 40–46 sát thương vật lý khi trúng. 35% xác suất gây Đẩy Lùi (Đẩy mục tiêu ra xa 1.5 m; dừng trước vật cản hoặc đơn vị khác.) khi trúng.


## Paladin

### Lv1 · Trừng Phạt

Chủ động · Chọn mục tiêu · 1.5 m · 2NL · Action · CD1.

Gây 22–25 sát thương vật lý khi trúng. 20% xác suất gây Làm Chậm (Giảm 50% Tốc độ di chuyển. · 1 lượt) khi trúng.

### Lv1 · Khiên Thánh

Chủ động · Bản thân · S · 3NL · Bonus Action · CD3.

Nhận Khiên Ảo (Hấp thụ 30 sát thương trước khi mất Máu. · 2 lượt).

### Lv5 · Khiên Chấn

Chủ động · Chọn mục tiêu · 1.5 m · 3NL · Action · CD1. Cần Trừng Phạt bậc1.

Gây 14–18 sát thương phép khi trúng. 20% xác suất gây Choáng (Không thể di chuyển hoặc sử dụng Action và Bonus Action. · 1 lượt) khi trúng.

### Lv5 · Chúc Phúc

Bị động · Vĩnh viễn sau khi học. Cần Khiên Thánh bậc1.

Tăng 20 Máu.

### Lv10 · Thiên Phạt

Chủ động · Chọn mục tiêu · 1.5 m · 4NL · Action · CD5.

Gây 20–24 sát thương phép khi trúng. 40% xác suất gây Thiên Phạt (Đầu lượt nạn nhân nhận 2 sát thương Phép, chịu Kháng phép và Giảm thương. · 2 lượt) khi trúng.

### Lv15 · Thiên Giáng

Chủ động · Chọn mục tiêu · AoE · 4 m / R: 2.5 m · 5NL · Action · CD5. Cần Khiên Chấn bậc1.

Gây 30–37 sát thương vật lý khi trúng. 35% xác suất gây Mất Thăng Bằng (Giảm 25% Né tránh. · 2 lượt) khi trúng. Dịch chuyển tới vị trí hợp lệ, không tiêu hao quãng đường di chuyển.

### Lv15 · Thiên Kháng

Bị động · Vĩnh viễn sau khi học. Cần Chúc Phúc bậc1.

Tăng 0.5 điểm % Giảm thương.

### Lv20 · Thần Phạt

Chủ động · Chọn mục tiêu · 1.5 m · 6NL · Action · CD4.

Gây 32–40 sát thương vật lý khi trúng. Gây thêm 4 sát thương phép.45% xác suất gây Mù (Giảm 25% Chính xác. · 1 lượt) khi trúng.

### Lv25 · Thần Phúc

Chủ động · Bản thân · S · 5NL · Bonus Action · CD6. Cần Thiên Giáng bậc1.

Nhận Thần Phúc (Đòn đánh và kỹ năng đơn mục tiêu đánh trúng gây thêm 16 sát thương Phép. · 3 lượt).

### Lv25 · Chúc Phúc Cường Hoá

Bị động · Vĩnh viễn sau khi học. Cần Thiên Kháng bậc1.

Lượng hồi Máu và Khiên Ảo nhận vào tăng 15.0%.

### Lv30 · Chiến Thần Quang Phá

Chủ động · Bản thân · AoE · R: 2.5 m · 7NL · Action · CD5.

Gây 27–36 sát thương phép khi trúng. Nhận Thánh Quang Bảo Hộ (Tăng 10 điểm % Giảm thương. · 2 lượt).45% xác suất gây Làm Chậm (Giảm 50% Tốc độ di chuyển. · 2 lượt) khi trúng.


## Rogue

### Lv1 · Phi Đao

Chủ động · Chọn mục tiêu · 3 m · 2NL · Action · CD1.

Gây 28–33 sát thương vật lý khi trúng.

### Lv1 · Thoắt Ẩn Thoắt Hiện

Chủ động · Bản thân · S · 3NL · Bonus Action · CD4.

Nhận Thoắt Ẩn Thoắt Hiện (Tăng 15 Né tránh. · 2 lượt).

### Lv5 · Mũi Tên Đoạt Mệnh

Chủ động · Chọn mục tiêu · 3 m · 4NL · Action · CD4. Cần Phi Đao bậc1.

Gây 31–38 sát thương vật lý khi trúng. Nếu đòn này làm mục tiêu còn 14 Máu hoặc ít hơn, kết liễu ngay bằng sát thương Chuẩn. Không kết liễu Miniboss/Boss.

### Lv5 · Lưỡi Dao Sắc Bén

Bị động · Vĩnh viễn sau khi học. Cần Thoắt Ẩn Thoắt Hiện bậc1.

Tăng 3.0 điểm % Tỉ lệ chí mạng.

### Lv10 · Bước Chân Đạo Tặc

Chủ động · Bản thân · S · 6NL · Bonus Action · CD4.

Nhận Bước Chân Đạo Tặc (Tăng 3 m di chuyển trong lượt kế tiếp. · 1 lượt).Nhận Tập Kích (Đòn đánh/kỹ năng đơn mục tiêu kế tiếp tăng 15% sát thương. Hiệu lực được dùng khi ra đòn. · 1 lượt).

### Lv15 · Đâm Lén

Chủ động · Chọn mục tiêu · 1.5 m · 5NL · Action · CD4. Cần Mũi Tên Đoạt Mệnh bậc1.

Gây 35–44 sát thương vật lý khi trúng. Kèm phần sát thương theo 7% Máu tối đa của mục tiêu; chọn địch để xem tổng sát thương.

### Lv15 · Dao Cường Hoá

Chủ động · Bản thân · S · 5NL · Bonus Action · CD6. Cần Lưỡi Dao Sắc Bén bậc1.

Nhận Dao Cường Hoá (Tăng 10 điểm % Sát thương chí mạng. Khi đánh trúng có 45% xác suất gây Suy Yếu trong 2 lượt. · 3 lượt).

### Lv20 · Ám Sát

Chủ động · Chọn mục tiêu · Dịch chuyển · 6 m · 8NL · Action · CD5.

Gây 41–51 sát thương vật lý khi trúng. Khi địch dưới 35% Máu, sát thương thành 51–63 sát thương vật lý.Dịch chuyển tới vị trí hợp lệ, không tiêu hao quãng đường di chuyển.

### Lv25 · Đòn Thử Thách

Bị động · Vĩnh viễn sau khi học. Cần Đâm Lén bậc1.

Đánh thường và kỹ năng gây thêm 1 sát thương chuẩn khi trúng.

### Lv25 · Biến Ảnh

Chủ động · Bản thân · S · 7NL · Action · CD5.

Nhận Biến Ảnh (Mỗi lần đánh trúng hoặc né thành công nhận thêm 4 Chính xác và 4 Né tránh; hiện có 0 lớp. Các lớp mất khi Biến Ảnh kết thúc. · 2 lượt).

### Lv30 · Phi Đao Tử Thần

Chủ động · Bản thân · AoE · R: 3.5 m · 7NL · Action · CD5.

Gây 40–49 sát thương vật lý khi trúng. Mỗi địch trúng nhận 1 Khiên Ảo trong 2 lượt.


## Ranger · đề xuất

### Lv1 · Xạ Kích

Chủ động · Chọn mục tiêu · 8 m · 2NL · Action · CD1.

Gây 27–31 sát thương vật lý khi trúng.

### Lv1 · Bẫy Kẹp

Chủ động · Đặt bẫy · 6 m / R: 1 m · 3NL · Action · CD3.

Gây 26–30 sát thương vật lý khi trúng. 35% xác suất gây Bất Động (Không thể di chuyển; vẫn có thể đánh thường và sử dụng kỹ năng trong tầm. · 1 lượt) khi trúng. Bẫy tồn tại 3 lượt; tối đa 2 bẫy.

### Lv5 · Lùi Chiến Thuật

Chủ động · Bản thân · S · 3NL · Bonus Action · CD3. Cần Xạ Kích bậc1.

Thêm 2 m di chuyển trong lượt này.

### Lv5 · Tâm Nhãn

Bị động · Vĩnh viễn sau khi học. Cần Bẫy Kẹp bậc1.

Tăng 5 Chính xác.

### Lv10 · Xuyên Giáp

Chủ động · Chọn mục tiêu · 8 m · 4NL · Action · CD4.

Gây 31–37 sát thương vật lý khi trúng. Bỏ qua 25% Giáp của mục tiêu.

### Lv15 · Bẫy Gai

Chủ động · Đặt bẫy · 6 m / R: 1.2 m · 4NL · Action · CD4. Cần Bẫy Kẹp bậc1.

Gây 32–38 sát thương vật lý khi trúng. 35% xác suất gây Chảy Máu (Đầu lượt nạn nhân nhận sát thương Chuẩn bằng 2% Máu tối đa. Chỉ Giảm thương làm giảm lượng sát thương. · 2 lượt) khi trúng. Bẫy tồn tại 3 lượt; tối đa 2 bẫy.

### Lv15 · Mắt Ưng

Chủ động · Bản thân · S · 4NL · Bonus Action · CD5. Cần Tâm Nhãn bậc1.

Nhận Mắt Ưng (Tăng 10 Chính xác và 5 điểm % Tỉ lệ chí mạng. · 2 lượt).

### Lv20 · Mưa Tên

Chủ động · Chọn mục tiêu · AoE · 8 m / R: 3 m · 6NL · Action · CD5.

Gây 37–46 sát thương vật lý khi trúng. 30% xác suất gây Làm Chậm (Giảm 50% Tốc độ di chuyển. · 2 lượt) khi trúng.

### Lv25 · Sinh Tồn Hoang Dã

Bị động · Vĩnh viễn sau khi học. Cần Lùi Chiến Thuật bậc1.

Tăng 12 Máu.Tăng 2 Né tránh.

### Lv25 · Tiễn Phong

Chủ động · Định hướng · Đường thẳng · 8 m · 6NL · Action · CD4. Cần Mắt Ưng bậc1.

Gây 40–50 sát thương vật lý khi trúng. 35% xác suất gây Mất Thăng Bằng (Giảm 25% Né tránh. · 2 lượt) khi trúng.

### Lv30 · Bão Tiễn

Chủ động · Chọn mục tiêu · AoE · 8 m / R: 3.5 m · 7NL · Action · CD5.

Gây 44–54 sát thương vật lý khi trúng. 30% xác suất gây Bất Động (Không thể di chuyển; vẫn có thể đánh thường và sử dụng kỹ năng trong tầm. · 1 lượt) khi trúng.


## Warlock · đề xuất

### Lv1 · Hút Sinh Lực

Chủ động · Chọn mục tiêu · 4 m · 3NL · Action · CD1.

Gây 22–26 sát thương phép khi trúng. Hồi 25% Máu thực gây, tối đa 22 Máu mỗi lần.

### Lv1 · Huyết Giáp

Chủ động · Bản thân · S · 3NL · Bonus Action · CD3.

Nhận Khiên Ảo (Hấp thụ 28 sát thương trước khi mất Máu. · 2 lượt).Tiêu hao 6 Máu; không thể tự hạ gục.

### Lv5 · Xiềng Huyết

Chủ động · Chọn mục tiêu · 4 m · 3NL · Action · CD3. Cần Hút Sinh Lực bậc1.

Gây 19–24 sát thương vật lý khi trúng. 25% xác suất gây Bất Động (Không thể di chuyển; vẫn có thể đánh thường và sử dụng kỹ năng trong tầm. · 1 lượt) khi trúng.

### Lv5 · Huyết Ước

Bị động · Vĩnh viễn sau khi học. Cần Huyết Giáp bậc1.

Tăng 16 Máu.Tăng 1 Năng lượng.

### Lv10 · Lời Nguyền Bệnh Tật

Chủ động · Chọn mục tiêu · 5 m · 4NL · Action · CD4.

Gây 26–32 sát thương phép khi trúng. 30% xác suất gây Bệnh Tật (Không thể hồi máu hoặc nhận hồi máu, bao gồm hút máu. · 2 lượt) khi trúng.

### Lv15 · Thu Hoạch

Chủ động · Bản thân · AoE · R: 2.5 m · 5NL · Action · CD4. Cần Xiềng Huyết bậc1.

Gây 29–37 sát thương phép khi trúng. Hồi 25% Máu thực gây, tối đa 22 Máu mỗi lần.

### Lv15 · Chuyển Hoá

Chủ động · Bản thân · S · 0NL · Bonus Action · CD4. Cần Huyết Ước bậc1.

Tiêu hao 5 Máu; không thể tự hạ gục.Hồi 3 Năng lượng.

### Lv20 · Nhật Thực

Chủ động · Chọn mục tiêu · AoE · 5 m / R: 3 m · 6NL · Action · CD5.

Gây 32–41 sát thương phép khi trúng. 35% xác suất gây Câm Lặng (Không thể dùng kỹ năng chủ động; vẫn được đánh thường, di chuyển và dùng vật phẩm. · 1 lượt) khi trúng.

### Lv25 · Tinh Thông Hắc Thuật

Bị động · Vĩnh viễn sau khi học. Cần Thu Hoạch bậc1.

Tăng 4 Nội lực.Tăng 3 Kháng phép.

### Lv25 · Liềm Hư Không

Chủ động · Chọn mục tiêu · 4 m · 6NL · Action · CD4. Cần Chuyển Hoá bậc1.

Gây 30–38 sát thương vật lý khi trúng. 35% xác suất gây Phá Giáp (Giảm 25% Giáp. · 2 lượt) khi trúng.

### Lv30 · Đại Nạn Huyết Nguyệt

Chủ động · Bản thân · AoE · R: 3.5 m · 7NL · Action · CD5.

Gây 39–51 sát thương phép khi trúng. Hồi 20% Máu thực gây, tối đa 22 Máu mỗi lần.40% xác suất gây Suy Yếu (Giảm 15% sát thương gây ra và tăng 15% sát thương nhận vào. · 2 lượt) khi trúng.


## Wizard

### Lv1 · Hoả Chú

Chủ động · Chọn mục tiêu · 6 m · 3NL · Action · CD1.

Gây 32–36 sát thương phép khi trúng. 25% xác suất gây Thiêu Đốt (Đầu lượt nạn nhân nhận sát thương Phép bằng 4% Máu tối đa. Kháng phép và Giảm thương có thể giảm sát thương. · 2 lượt) khi trúng.

### Lv1 · Băng Giáp

Chủ động · Bản thân · S · 3NL · Bonus Action · CD4.

Nhận Băng Giáp (Khi bị đánh trúng, phản lại 6 sát thương Phép. Không kích hoạt phản sát thương tiếp. · 2 lượt).

### Lv5 · Băng Chú

Chủ động · Chọn mục tiêu · AoE · 6 m / R: 2.5 m · 3NL · Action · CD3. Cần Hoả Chú bậc1.

Gây 33–39 sát thương phép khi trúng. 35% xác suất gây Tê Cóng (Giảm 40% lượng hồi máu nhận vào; không giảm Khiên Ảo. · 2 lượt) khi trúng.

### Lv5 · Nội Hoả

Bị động · Vĩnh viễn sau khi học. Cần Băng Giáp bậc1.

Tăng 5 Nội lực.Tăng 1 Năng lượng.

### Lv10 · Thiên Thạch

Chủ động · Chọn mục tiêu · AoE · 5 m / R: 3.5 m · 5NL · Action · CD4.

Gây 34–41 sát thương phép khi trúng. 30% xác suất gây Choáng (Không thể di chuyển hoặc sử dụng Action và Bonus Action. · 1 lượt) khi trúng.

### Lv15 · Điện Kích

Chủ động · Chọn mục tiêu · 6 m · 5NL · Action · CD3.

Gây 37–46 sát thương phép khi trúng. 35% xác suất gây Tê Liệt (Không thể sử dụng Bonus Action; vẫn được di chuyển và dùng Action. · 1 lượt) khi trúng.

### Lv15 · Hồ Nước Độc

Chủ động · Đặt vùng · 5 m / R: 3 m · 4NL · Action · CD3.

100% xác suất gây Ăn Mòn Kháng Phép (Giảm 25% Kháng phép. · 2 lượt) khi địch bước vào vùng.Vùng tồn tại 1 lượt; mỗi địch chịu hiệu ứng một lần từ vùng này.

### Lv20 · Hoả Hoàn

Chủ động · Chọn mục tiêu · AoE · 6 m / R: 3.5 m · 7NL · Action · CD5.

Gây 41–52 sát thương phép khi trúng. 45% xác suất gây Thiêu Đốt (Đầu lượt nạn nhân nhận sát thương Phép bằng 4% Máu tối đa. Kháng phép và Giảm thương có thể giảm sát thương. · 2 lượt) khi trúng.

### Lv25 · Cuồng Phong

Chủ động · Định hướng · Hình nón · 3.5 m · 7NL · Action · CD5.

Gây 44–58 sát thương phép khi trúng. 40% xác suất gây Đẩy Lùi (Đẩy mục tiêu ra xa 1 m; dừng trước vật cản hoặc đơn vị khác.) khi trúng.

### Lv25 · Thông Khí

Bị động · Vĩnh viễn sau khi học.

Tăng 1 Nội năng.

### Lv30 · Thuật Pháp Tinh Thông

Chủ động · Bản thân · S · 7NL · Bonus Action · CD5.

Nhận Thuật Pháp Tinh Thông (Tăng 20% Nội lực; mỗi kỹ năng chủ động đã học tốn thêm 1 Năng lượng. Đánh thường và vật phẩm không chịu phụ phí. · 2 lượt).
