# Remnant of the Empire — Luật chỉ số, kỹ năng và hiệu ứng v0.8

Tài liệu được sinh từ dữ liệu đang chạy trong `dist/classes.js`. Đây là bộ cân bằng PvE để chơi thử, chưa phải kiểm chứng cân bằng PvP.

## Mười bốn chỉ số

| Chỉ số | Ý nghĩa |
|---|---|
| Sức mạnh | Tăng sát thương vật lý. |
| Nội lực | Tăng sát thương phép. |
| Giáp | Giảm sát thương vật lý phải chịu. |
| Kháng phép | Giảm sát thương phép phải chịu. |
| Chính xác | Điểm chính xác đối kháng với Né tránh của mục tiêu. |
| Né tránh | Điểm né tránh đối kháng với Chính xác của người đánh. |
| Máu | Lượng máu tối đa. Về 0 thì bị hạ gục. |
| Năng lượng | Năng lượng tối đa dùng để thi triển kỹ năng. |
| Nội năng | Năng lượng hồi ở đầu mỗi lượt của nhân vật. |
| Nhanh nhẹn | Ưu tiên thứ tự hành động; cao hơn đi trước. |
| Tốc độ | Số mét tối đa di chuyển mỗi lượt. |
| Tỉ lệ chí mạng | Xác suất đòn trực tiếp đơn mục tiêu chí mạng. |
| Sát thương chí mạng | Tổng sát thương khi chí mạng; mặc định 125%. |
| Giảm thương | Giảm toàn bộ sát thương sau giáp và kháng phép. |

Mười một chỉ số cơ bản luôn dương. Máu tối đa và Năng lượng tối đa là số nguyên; Máu/Năng lượng hiện tại có thể về 0. Nội bộ giữ độ chính xác tối đa hai chữ số thập phân; bảng nhân vật hiển thị các chỉ số không phải tỷ lệ bằng số nguyên làm tròn xuống, tỷ lệ có một chữ số thập phân. Cấp giới hạn 20.

Giá trị theo cấp = nền + tăng trưởng × (cấp − 1). Cường lực của Fighter cộng vĩnh viễn 5 Sức mạnh, đã tính vào chỉ số cuối. Sát thương chí mạng mặc định **tổng 125%**: đòn 100 khi chí mạng gây 125 trước giảm trừ, không phải 225. Di sản Rogue học ở cấp 20 tăng 5 điểm % mỗi bậc, đạt tổng cơ bản 150% ở bậc 5.

## Nền và tăng trưởng theo class

Số trong ngoặc là tăng mỗi cấp. Bảng dùng chỉ số cuối cấp 1, đã cộng nội tại vĩnh viễn. Chỉ số năng lượng tối đa làm tròn xuống khi lên cấp.

| Class | Máu | Sức mạnh | Nội lực | Giáp | Kháng phép |
|---|---:|---:|---:|---:|---:|
| Fighter | 116 (+11) | 24 (+2.8) | 1 (+0) | 14 (+1.6) | 10 (+1.2) |
| Paladin | 132 (+12) | 18 (+2) | 8 (+0.9) | 18 (+1.9) | 16 (+1.6) |
| Rogue | 94 (+8.5) | 25 (+3) | 1 (+0) | 8 (+1) | 8 (+1) |
| Ranger | 102 (+9) | 23 (+2.7) | 1 (+0) | 9 (+1.1) | 9 (+1.1) |
| Warlock | 110 (+10) | 12 (+1.4) | 17 (+2.1) | 11 (+1.2) | 14 (+1.5) |
| Wizard | 86 (+8) | 1 (+0) | 26 (+3.1) | 6 (+0.8) | 13 (+1.5) |

| Class | Chính xác | Né tránh | Nhanh nhẹn | Tốc độ (m) | Năng lượng | Nội năng |
|---|---:|---:|---:|---:|---:|---:|
| Fighter | 85 (+1.5) | 10 (+0.4) | 10 (+0.5) | 5 (+0.02) | 6 (+0.1) | 2 (+0.02) |
| Paladin | 82 (+1.3) | 8 (+0.3) | 8 (+0.4) | 4.5 (+0.015) | 7 (+0.1) | 2 (+0.02) |
| Rogue | 90 (+1.7) | 22 (+0.8) | 15 (+0.7) | 6 (+0.03) | 6 (+0.1) | 2 (+0.02) |
| Ranger | 92 (+1.8) | 16 (+0.6) | 12 (+0.55) | 5.5 (+0.025) | 6 (+0.1) | 2 (+0.02) |
| Warlock | 84 (+1.4) | 12 (+0.4) | 9 (+0.45) | 5 (+0.02) | 7 (+0.15) | 2.1 (+0.03) |
| Wizard | 86 (+1.6) | 12 (+0.5) | 11 (+0.5) | 5 (+0.02) | 8 (+0.2) | 2.4 (+0.04) |

| Class | Chí mạng | Sát thương chí mạng cơ bản | Giảm thương | Tầm đánh thường |
|---|---:|---:|---:|---:|
| Fighter | 8% | 125% tổng | 2% (+0.05/cấp) | 1.6 m |
| Paladin | 5% | 125% tổng | 4% (+0.08/cấp) | 1.6 m |
| Rogue | 15% | 125% tổng | 1% (+0.03/cấp) | 1.5 m |
| Ranger | 10% | 125% tổng | 1% (+0.03/cấp) | 9 m |
| Warlock | 5% | 125% tổng | 2% (+0.05/cấp) | 6 m |
| Wizard | 5% | 125% tổng | 1% (+0.03/cấp) | 10 m |

## Chính xác và Né tránh

- Chính xác và Né tránh là điểm, không phải tỷ lệ % độc lập.
- Xác suất trúng = Chính xác người đánh / (Chính xác người đánh + Né tránh mục tiêu); không áp trần/sàn xác suất ngầm. Ví dụ 80 Chính xác đối đầu 20 Né tránh cho 80% trúng.
- Đòn trực tiếp kiểm tra trúng một lần cho mỗi mục tiêu, kể cả AOE và bẫy. Trượt/né không gây sát thương, không áp hiệu ứng và không hút máu; vẫn tiêu hao hành động, năng lượng và hồi chiêu.
- Hiệu ứng bất lợi của kỹ năng có lần kiểm tra xác suất riêng sau khi trúng; trúng gây sát thương không đảm bảo áp hiệu ứng. AOE/bẫy kiểm tra riêng cho từng địch; hào quang thuần hiệu ứng cũng kiểm tra Chính xác trước, rồi mới kiểm tra xác suất hiệu ứng. Mỗi bậc kỹ năng tăng 5 điểm % xác suất, tối đa 95%. Hồi máu/buff có lợi không kiểm tra Chính xác. Sát thương theo thời gian đã áp thành công không kiểm tra Né tránh lại.
- Chí mạng kiểm tra sau khi trúng, chỉ áp dụng đòn trực tiếp đơn mục tiêu; không áp dụng AOE, bẫy hoặc sát thương định kỳ trong bản thử.

## Sát thương có khoảng tối thiểu–tối đa

- Mọi kỹ năng gây sát thương có hai đầu mút tối thiểu và tối đa, dựa trên Sức mạnh hoặc Nội lực. Mỗi lần gây sát thương có một loại xác định: Vật lý, Phép hoặc Chuẩn. Class có bộ kỹ năng vật lý và phép, không có loại sát thương hỗn hợp.
- Đầu mút vật lý sau Giáp = vật lý × 100 / (100 + Giáp). Đầu mút phép sau Kháng phép = phép × 100 / (100 + Kháng phép). Bỏ qua giáp và phá giáp áp dụng trước công thức này.
- Chí mạng nhân cả hai đầu mút với hệ số tổng 125% (hoặc hệ số đã nâng của nhân vật). Áp dụng phòng thủ theo đúng loại, rồi Giảm thương và các giảm trừ phù hợp; sau đó làm tròn xuống **một lần**. Sát thương Chuẩn chỉ chịu Giảm thương, bỏ qua Giáp, Kháng phép, Thế thủ và Bảo hộ.
- Chọn một số nguyên ngẫu nhiên từ đầu mút tối thiểu tới tối đa sau giảm trừ, bao gồm cả hai đầu. Đòn trúng gây ít nhất 1 sát thương. Không làm tròn riêng từng phần trước khi cộng.
- Giảm thương áp dụng cả sát thương vật lý, phép, bẫy và sát thương theo thời gian. Thế thủ và giảm thương riêng của Bảo hộ không giảm sát thương Chuẩn.
- Khiên hấp thụ sát thương trước Máu. Máu thực mất giới hạn ở lượng Máu còn lại; hút máu không tính phần bị khiên hấp thụ hoặc phần dư khi kết liễu.
- Né là không phát sinh lần sát thương, không phải một đòn có số sát thương dương bằng 0. Toàn bộ số sát thương hiển thị là số nguyên dương.
- Bảng cây kỹ năng hiển thị khoảng cơ bản trước phòng thủ và nội tại theo tình huống. Menu xác nhận trên mục tiêu hiển thị khoảng sau phòng thủ/nội tại và trước chí mạng, cùng xác suất trúng.

## Thông tin kỹ năng và chọn mục tiêu

- Định dạng: Tên — Kỹ năng Chủ động/Bị động — Chọn mục tiêu/AoE/Buff/Bẫy — Tầm dùng: nội dung và khoảng giá trị.
- `1.5 m`: khoảng cách tối đa từ người thi triển tới mục tiêu. `8 m/R: 3 m`: chọn tâm trong 8 m, vùng tròn bán kính 3 m.
- `S/3 m`: dùng được lên bản thân hoặc đồng đội trong tối đa 3 m. Không chữa cho địch. `S`: chỉ bản thân. `S/R: 2 m`: lấy bản thân làm tâm.
- Kỹ năng Chủ động dùng Action (hình tròn xanh) hoặc Bonus Action (hình thoi cam) như biểu tượng trên nút. Kỹ năng Bị động của cây chỉ có hiệu lực sau khi học; nội tại class luôn có và không cần thao tác.
- Tất cả kỹ năng và buff trên đơn vị khác cần đường nhìn, trừ kỹ năng ghi vượt vật cản như Thiên thạch.
- Có 3 ô kỹ năng chủ động; Di chuyển, đánh thường, bình hồi máu và nội tại luôn có. Đổi bộ kỹ năng trước giao tranh hoặc sau khi trận kết thúc.

## Năng lượng, Nhanh nhẹn và Tốc độ

- Trận mới bắt đầu đầy Năng lượng theo class. Ở đầu mỗi lượt của nhân vật, hồi đúng lượng Nội năng, không vượt Năng lượng tối đa. Năng lượng dư giữ sang lượt sau; có thể có phần thập phân.
- Nhanh nhẹn quyết định thứ tự hành động: cao hơn đi trước; hòa điểm giữ thứ tự ổn định, ưu tiên người chơi khi hòa. Thứ tự được xếp lại đầu mỗi vòng.
- Tốc độ là ngân sách mét di chuyển riêng, làm mới đầu lượt. Nhanh nhẹn không cộng thêm mét. Làm chậm giảm ngân sách này, bất động/choáng chặn di chuyển.
- Có 1 Action và 1 Bonus Action mỗi lượt. Có thể chia di chuyển trước và sau hành động. Cooldown tính theo số lượt riêng trọn vẹn phải chờ sau lượt sử dụng. Ví dụ hồi 1: dùng lượt T1, không dùng được T2, dùng lại từ T3. Hồi N chặn T2 tới T(N+1), sẵn sàng ở T(N+2). Lượt địch không làm giảm bộ đếm; hồi 0 không thêm lượt chờ.

## Thời lượng theo người gây hiệu ứng

Mỗi hiệu ứng lưu người tạo và bộ đếm lượt riêng của người đó. Không giảm ngay khi áp dụng và không giảm khi người bị tác động kết thúc lượt. Chỉ khi bắt đầu lượt kế tiếp của người tạo, hiệu ứng mới giảm 1. Thời điểm gây sát thương tách riêng: các core DOT tick ở đầu lượt nạn nhân; hồi phục và nguyền theo hệ số tick ở đầu lượt người tạo.

Ví dụ A gây Choáng 3 lượt lên B trong lượt A1:

| Mốc | Choáng còn lại |
|---|---:|
| A1 vừa áp dụng | 3 |
| B hành động/bỏ lượt | 3 |
| Đầu A2 | 2 |
| B hành động/bỏ lượt | 2 |
| Đầu A3 | 1 |
| Đầu A4 | Hết |

- Tự buff hồi phục 3 lượt: vừa dùng còn 3; đầu lượt sau hồi lần 1 rồi còn 2; đầu lượt sau nữa hồi lần 2 rồi còn 1; đầu lượt kế tiếp hồi lần 3 và hết. Phần hồi tức thì, nếu có, tách riêng.
- Buff lên đồng đội vẫn đếm theo người thi triển, không theo đồng đội nhận buff.
- Thiêu Đốt/Trúng Độc/Chảy Máu dùng registry core, gây sát thương ở đầu lượt nạn nhân trong khi hiệu ứng còn hiệu lực. Nguyền riêng của Warlock và Hồi phục định kỳ tick ở đầu lượt người tạo.
- Áp lại cùng loại làm mới thời lượng và đổi sang nguồn mới; không cộng dồn vô hạn. Hiệu ứng của các người tạo khác nhau không bị trừ chung mỗi lượt bất kỳ.
- Nếu người tạo bị hạ, slot lượt đã xếp của họ vẫn cập nhật đồng hồ hiệu ứng để các trạng thái tự hết; đơn vị bị hạ không được di chuyển hoặc hành động.
- Choáng bỏ hành động và di chuyển. Kháng choáng là buff riêng, đếm theo lượt của chính người được bảo vệ. Bất động chỉ chặn di chuyển.
- Bẫy tối đa 2, tồn tại 3 lượt của Ranger; kiểm tra cả đoạn đường để không bỏ sót khi hoạt ảnh nhảy khung. Bẫy bị tiêu thụ dù địch né được cú kích hoạt.

## Tăng cấp và phạm vi

- XP thắng trận = 100 + 30 × (cấp − 1); cần lên cấp = 180 + 45 × (cấp − 1). Giữ phần dư và nhận thưởng một lần mỗi trận. Cấp tối đa 20.
- Tên, class, cấp, XP, bậc kỹ năng, bộ kỹ năng và trang bị lưu cục bộ trên thiết bị. Bản lưu cũ được chuyển đổi, giữ nhân vật và các kỹ năng còn thỏa điều kiện; điểm chưa dùng được tính lại.
- Bản thử có một người chơi và ba địch. Bộ chọn mục tiêu buff hỗ trợ điều kiện đồng đội/S/3 m; bản đồ hiện chưa thêm đội hình đồng minh hoặc nhiều người chơi.
- Trang bị và cây kỹ năng đã có giao diện riêng. Cửa hàng, túi đồ đầy đủ, boss và chiến dịch nhiều bản đồ là các bước sau. Xem [trang bị và cây kỹ năng](CHARACTER_AND_SKILLS.md), [hiệu ứng core](CORE_EFFECTS.md).

## Fighter — Đấu sĩ cận chiến

Tay đôi bền bỉ, sát thương vật lý ổn định. Mạnh khi cô lập một đối thủ.

**Điểm yếu:** Tầm đánh ngắn; cần tiếp cận trước khi gây sát thương.

**Nội tại:** Đấu tay đôi: +12% sát thương vật lý nếu chỉ có một địch sống trong 2 m quanh bạn.

- Cường lực — Kỹ năng Bị động — Bản thân: Bản thân tăng vĩnh viễn 5 Sức mạnh.

**Cấp 15:** Học Tinh thông trong cây; mỗi bậc tăng dần hiệu quả nội tại.

**Cấp 20:** Học Di sản đế chế trong cây. Xem dữ liệu bậc chi tiết trong dist/progression.js.

Các khoảng dưới đây dùng chỉ số cuối ở cấp mở khóa kỹ năng, trước phòng thủ của mục tiêu.

### Đòn quyết đấu · Lv.1 · Đấu kiếm

Đòn quyết đấu — Kỹ năng Chủ động — Chọn mục tiêu — 1.6 m: Gây 25–31 sát thương vật lý khi trúng. Đòn vật lý mạnh, hiệu quả trong giao tranh một đối một.

Tiêu hao Action · 2 Năng lượng · Hồi 0 lượt.

### Hồi phục · Lv.1 · Bền bỉ

Hồi phục — Kỹ năng Chủ động — Buff — S/3 m: Hồi 17–23 Máu. Hồi thêm 3–4 Máu ở đầu 3 lượt kế tiếp của người thi triển. Hồi máu cho bản thân hoặc đồng đội trong 3 m; sau đó hồi phục định kỳ trong 3 lượt của người thi triển.

Tiêu hao Bonus Action · 3 Năng lượng · Hồi 4 lượt.

### Thế thủ · Lv.5 · Bền bỉ

Thế thủ — Kỹ năng Chủ động — Buff — S: Giảm 25% sát thương Vật lý và Phép nhận đến đầu lượt tiếp theo.

Tiêu hao Bonus Action · 2 Năng lượng · Hồi 3 lượt.

### Quét kiếm · Lv.10 · Chiến trận

Quét kiếm — Kỹ năng Chủ động — AoE — S/R: 2 m: Gây 37–46 sát thương vật lý khi trúng. Gây sát thương vật lý cho địch trong 2 m quanh bạn.

Tiêu hao Action · 3 Năng lượng · Hồi 3 lượt.

### Phá giáp · Lv.10 · Đấu kiếm

Phá giáp — Kỹ năng Chủ động — Chọn mục tiêu — 1.6 m: Gây 48–59 sát thương vật lý khi trúng. 60% xác suất gây Phá giáp sau khi trúng, trong 2 lượt của người tạo. Giảm 25% Giáp.

Tiêu hao Action · 3 Năng lượng · Hồi 3 lượt.

### Huyết chiến · Lv.15 · Chiến trận

Huyết chiến — Kỹ năng Chủ động — Chọn mục tiêu — 1.6 m: Gây 102–125 sát thương vật lý khi trúng. Đòn tay đôi mạnh; hồi 20% sát thương Máu thực gây, tối đa 20% Máu của bạn.

Tiêu hao Action · 5 Năng lượng · Hồi 5 lượt.

## Paladin — Hộ vệ và khống chế

Chống chịu cao, ghìm chân và làm choáng. Kết hợp vũ khí với thánh thuật.

**Điểm yếu:** Di chuyển chậm; sát thương duy trì thấp hơn Fighter.

**Nội tại:** Bảo hộ: khi còn khiên, giảm thêm 8% sát thương vật lý nhận vào.


**Cấp 15:** Học Tinh thông trong cây; mỗi bậc tăng dần hiệu quả nội tại.

**Cấp 20:** Học Di sản đế chế trong cây. Xem dữ liệu bậc chi tiết trong dist/progression.js.

Các khoảng dưới đây dùng chỉ số cuối ở cấp mở khóa kỹ năng, trước phòng thủ của mục tiêu.

### Trừng phạt · Lv.1 · Thánh chiến

Trừng phạt — Kỹ năng Chủ động — Chọn mục tiêu — 1.6 m: Gây 19–23 sát thương vật lý khi trúng. 45% xác suất gây Chậm sau khi trúng, trong 2 lượt của người tạo. Giảm 25% quãng đường di chuyển.

Tiêu hao Action · 2 Năng lượng · Hồi 1 lượt.

### Khiên thánh · Lv.1 · Bảo hộ

Khiên thánh — Kỹ năng Chủ động — Buff — S: Tạo 30 khiên hấp thụ sát thương đến đầu lượt tiếp theo của người thi triển.

Tiêu hao Bonus Action · 3 Năng lượng · Hồi 4 lượt.

### Khiên chấn · Lv.5 · Phán quyết

Khiên chấn — Kỹ năng Chủ động — Chọn mục tiêu — 1.6 m: Gây 25–31 sát thương vật lý khi trúng. 45% xác suất gây Choáng sau khi trúng, trong 1 lượt của người tạo. Không thể di chuyển hoặc thao tác.

Tiêu hao Action · 3 Năng lượng · Hồi 4 lượt.

### Xiềng thánh · Lv.10 · Phán quyết

Xiềng thánh — Kỹ năng Chủ động — Chọn mục tiêu — 4 m: Gây 21–26 sát thương phép khi trúng. 50% xác suất gây Bất động sau khi trúng, trong 1 lượt của người tạo. Không thể di chuyển; vẫn có thể thao tác trong tầm.

Tiêu hao Action · 3 Năng lượng · Hồi 3 lượt.

### Hào quang ràng buộc · Lv.10 · Bảo hộ

Hào quang ràng buộc — Kỹ năng Chủ động — Buff — S: Tác động riêng lên từng địch trong bán kính 2.5 m. 65% xác suất gây Chậm sau khi trúng, trong 2 lượt của người tạo. Giảm 40% quãng đường di chuyển.

Tiêu hao Bonus Action · 4 Năng lượng · Hồi 5 lượt.

### Phán quyết · Lv.15 · Thánh chiến

Phán quyết — Kỹ năng Chủ động — Chọn mục tiêu — 1.6 m: Gây 66–81 sát thương phép khi trúng. 55% xác suất gây Choáng sau khi trúng, trong 1 lượt của người tạo. Không thể di chuyển hoặc thao tác.

Tiêu hao Action · 5 Năng lượng · Hồi 5 lượt.

## Rogue — Cơ động và kết liễu

Áp sát nhanh, khai thác sơ hở và kết liễu mục tiêu yếu máu.

**Điểm yếu:** Ít HP và kháng; mất ưu thế khi không tạo được sơ hở.

**Nội tại:** Khai thác sơ hở: một đòn đơn mục tiêu mỗi lượt được +25% sát thương vật lý lên địch bị đánh dấu, khống chế hoặc còn ≤35% Máu.


**Cấp 15:** Học Tinh thông trong cây; mỗi bậc tăng dần hiệu quả nội tại.

**Cấp 20:** Học Di sản đế chế trong cây. Xem dữ liệu bậc chi tiết trong dist/progression.js.

Các khoảng dưới đây dùng chỉ số cuối ở cấp mở khóa kỹ năng, trước phòng thủ của mục tiêu.

### Vạch sơ hở · Lv.1 · Sơ hở

Vạch sơ hở — Kỹ năng Chủ động — Chọn mục tiêu — 1.6 m: Gây 22–27 sát thương vật lý khi trúng. 65% xác suất gây Sơ hở sau khi trúng, trong 2 lượt của người tạo. Rogue có thể khai thác sơ hở.

Tiêu hao Action · 2 Năng lượng · Hồi 1 lượt.

### Phục kích · Lv.1 · Ám sát

Phục kích — Kỹ năng Chủ động — Buff — S: Đòn đơn mục tiêu kế tiếp trong lượt được xem là đánh vào sơ hở.

Tiêu hao Bonus Action · 2 Năng lượng · Hồi 3 lượt.

### Bước bóng · Lv.5 · Cơ động

Bước bóng — Kỹ năng Chủ động — Buff — S: Thêm 2 m di chuyển trong lượt hiện tại.

Tiêu hao Bonus Action · 2 Năng lượng · Hồi 3 lượt.

### Kết liễu · Lv.10 · Ám sát

Kết liễu — Kỹ năng Chủ động — Chọn mục tiêu — 1.5 m: Gây 58–71 sát thương vật lý khi trúng. Thêm 55% Sức mạnh nếu mục tiêu đang còn ≤35% Máu. Không giết tức thì.

Tiêu hao Action · 3 Năng lượng · Hồi 3 lượt.

### Mưa dao · Lv.10 · Sơ hở

Mưa dao — Kỹ năng Chủ động — AoE — 5 m/R: 1.7 m: Gây 32–40 sát thương vật lý khi trúng. 50% xác suất gây Sơ hở sau khi trúng, trong 1 lượt của người tạo. Rogue có thể khai thác sơ hở.

Tiêu hao Action · 3 Năng lượng · Hồi 4 lượt.

### Ám sát · Lv.15 · Ám sát

Ám sát — Kỹ năng Chủ động — Chọn mục tiêu — 2 m: Gây 96–117 sát thương vật lý khi trúng. Đòn bùng nổ, thêm 100% Sức mạnh khi mục tiêu còn ≤35% Máu.

Tiêu hao Action · 5 Năng lượng · Hồi 5 lượt.

## Ranger — Thiện xạ và cạm bẫy

Giữ cự ly, bắn vật lý tầm xa và đặt bẫy chặn đường áp sát.

**Điểm yếu:** Sát thương giảm khi bị áp sát dưới 2 m; bẫy cần chọn vị trí hợp lý.

**Nội tại:** Cự ly tối ưu: +10% sát thương vật lý trực tiếp ở cự ly ≥5 m; −20% dưới 2 m. Bẫy không chịu phạt cự ly.


**Cấp 15:** Học Tinh thông trong cây; mỗi bậc tăng dần hiệu quả nội tại.

**Cấp 20:** Học Di sản đế chế trong cây. Xem dữ liệu bậc chi tiết trong dist/progression.js.

Các khoảng dưới đây dùng chỉ số cuối ở cấp mở khóa kỹ năng, trước phòng thủ của mục tiêu.

### Bắn chính xác · Lv.1 · Thiện xạ

Bắn chính xác — Kỹ năng Chủ động — Chọn mục tiêu — 10 m: Gây 23–29 sát thương vật lý khi trúng. Một mũi tên mạnh; cần đường nhìn tới mục tiêu.

Tiêu hao Action · 2 Năng lượng · Hồi 1 lượt.

### Bẫy kẹp · Lv.1 · Cạm bẫy

Bẫy kẹp — Kỹ năng Chủ động — Bẫy — 6 m/R: 1 m: Gây 15–18 sát thương vật lý khi trúng. 70% xác suất gây Bất động sau khi trúng, trong 1 lượt của người tạo. Không thể di chuyển; vẫn có thể thao tác trong tầm. Bẫy tồn tại 3 lượt của người đặt; tối đa 2 bẫy.

Tiêu hao Action · 2 Năng lượng · Hồi 3 lượt.

### Lùi chiến thuật · Lv.5 · Sinh tồn

Lùi chiến thuật — Kỹ năng Chủ động — Buff — S: Thêm 2 m di chuyển trong lượt để giữ cự ly.

Tiêu hao Bonus Action · 2 Năng lượng · Hồi 3 lượt.

### Bẫy gai · Lv.10 · Cạm bẫy

Bẫy gai — Kỹ năng Chủ động — Bẫy — 6 m/R: 1 m: Gây 36–44 sát thương vật lý khi trúng. 55% xác suất gây Chảy Máu sau khi trúng, trong 2 lượt của người tạo. Đầu lượt nạn nhân nhận sát thương vật lý bằng 4% Máu tối đa, chịu Giáp và Giảm thương. Bẫy tồn tại 3 lượt của người đặt; tối đa 2 bẫy.

Tiêu hao Action · 3 Năng lượng · Hồi 3 lượt.

### Xuyên giáp · Lv.10 · Thiện xạ

Xuyên giáp — Kỹ năng Chủ động — Chọn mục tiêu — 10 m: Gây 46–57 sát thương vật lý khi trúng. Bỏ qua 40% giáp vật lý của mục tiêu.

Tiêu hao Action · 3 Năng lượng · Hồi 3 lượt.

### Mưa tên · Lv.15 · Thiện xạ

Mưa tên — Kỹ năng Chủ động — AoE — 10 m/R: 2.5 m: Gây 51–63 sát thương vật lý khi trúng. 45% xác suất gây Chậm sau khi trúng, trong 2 lượt của người tạo. Giảm 30% quãng đường di chuyển.

Tiêu hao Action · 5 Năng lượng · Hồi 5 lượt.

## Warlock — Pháp sư duy trì giao tranh

Có kỹ năng vật lý và phép ở tầm gần–trung, nguyền rủa và hút máu để trụ lại.

**Điểm yếu:** Tầm ngắn hơn Wizard; phải chịu rủi ro khi đổi HP lấy giáp hoặc mana.

**Nội tại:** Hấp huyết: hồi 10% sát thương Máu thực gây, tối đa 8% Máu tối đa mỗi lượt của bạn; không tính sát thương vào khiên hay phần dư khi kết liễu.


**Cấp 15:** Học Tinh thông trong cây; mỗi bậc tăng dần hiệu quả nội tại.

**Cấp 20:** Học Di sản đế chế trong cây. Xem dữ liệu bậc chi tiết trong dist/progression.js.

Các khoảng dưới đây dùng chỉ số cuối ở cấp mở khóa kỹ năng, trước phòng thủ của mục tiêu.

### Hút sinh lực · Lv.1 · Huyết ước

Hút sinh lực — Kỹ năng Chủ động — Chọn mục tiêu — 6 m: Gây 17–21 sát thương phép khi trúng. Gây sát thương phép; hồi 45% sát thương Máu thực gây, tối đa 20% Máu mỗi lần dùng.

Tiêu hao Action · 2 Năng lượng · Hồi 1 lượt.

### Huyết giáp · Lv.1 · Huyết ước

Huyết giáp — Kỹ năng Chủ động — Buff — S: Tạo 33 khiên hấp thụ sát thương đến đầu lượt tiếp theo của người thi triển. Đổi 6% Máu tối đa; không thể tự hạ mình.

Tiêu hao Bonus Action · 3 Năng lượng · Hồi 4 lượt.

### Chuyển hóa · Lv.5 · Huyết ước

Chuyển hóa — Kỹ năng Chủ động — Buff — S: Đổi 8% Máu tối đa lấy 2 năng lượng. Không thể tự hạ mình.

Tiêu hao Bonus Action · 0 Năng lượng · Hồi 4 lượt.

### Bùng nổ nguyền · Lv.10 · Nguyền rủa

Bùng nổ nguyền — Kỹ năng Chủ động — AoE — 6 m/R: 2 m: Gây 29–35 sát thương phép khi trúng. 50% xác suất gây Nguyền sau khi trúng, trong 2 lượt của người tạo. Nhận 6–7 sát thương phép ở đầu lượt của người gây hiệu ứng.

Tiêu hao Action · 4 Năng lượng · Hồi 3 lượt.

### Xiềng linh hồn · Lv.10 · Hư không

Xiềng linh hồn — Kỹ năng Chủ động — Chọn mục tiêu — 5 m: Gây 26–32 sát thương vật lý khi trúng. 50% xác suất gây Bất động sau khi trúng, trong 1 lượt của người tạo. Không thể di chuyển; vẫn có thể thao tác trong tầm.

Tiêu hao Action · 3 Năng lượng · Hồi 4 lượt.

### Thu hoạch · Lv.15 · Hư không

Thu hoạch — Kỹ năng Chủ động — AoE — 5 m/R: 2 m: Gây 56–68 sát thương phép khi trúng. Hút sinh lực theo vùng; hồi 35% sát thương Máu thực gây, tối đa 20% Máu mỗi lần dùng.

Tiêu hao Action · 5 Năng lượng · Hồi 5 lượt.

## Wizard — Pháp sư tầm xa

Phép đơn mục tiêu, AOE mạnh và tương tác lửa–băng ở cự ly xa.

**Điểm yếu:** HP và giáp vật lý thấp; kỹ năng AOE tốn mana và có hồi chiêu.

**Nội tại:** Giao thoa nguyên tố: phép băng trúng địch đang cháy sẽ tiêu thụ cháy, gây thêm 25% Nội lực sát thương phép.


**Cấp 15:** Học Tinh thông trong cây; mỗi bậc tăng dần hiệu quả nội tại.

**Cấp 20:** Học Di sản đế chế trong cây. Xem dữ liệu bậc chi tiết trong dist/progression.js.

Các khoảng dưới đây dùng chỉ số cuối ở cấp mở khóa kỹ năng, trước phòng thủ của mục tiêu.

### Đạn lửa · Lv.1 · Hỏa thuật

Đạn lửa — Kỹ năng Chủ động — Chọn mục tiêu — 10 m: Gây 22–27 sát thương phép khi trúng. 40% xác suất gây Thiêu Đốt sau khi trúng, trong 2 lượt của người tạo. Đầu lượt nạn nhân mất 1% Máu tối đa; bỏ qua Giáp và Kháng phép, vẫn chịu Giảm thương.

Tiêu hao Action · 2 Năng lượng · Hồi 1 lượt.

### Lá chắn ma thuật · Lv.1 · Tinh tú

Lá chắn ma thuật — Kỹ năng Chủ động — Buff — S: Tạo 25 khiên hấp thụ sát thương đến đầu lượt tiếp theo của người thi triển.

Tiêu hao Bonus Action · 3 Năng lượng · Hồi 4 lượt.

### Băng tiễn · Lv.5 · Băng thuật

Băng tiễn — Kỹ năng Chủ động — Chọn mục tiêu — 10 m: Gây 31–38 sát thương phép khi trúng. 50% xác suất gây Chậm sau khi trúng, trong 2 lượt của người tạo. Giảm 40% quãng đường di chuyển. Trúng địch đang Thiêu Đốt sẽ kích hoạt Giao thoa nguyên tố.

Tiêu hao Action · 3 Năng lượng · Hồi 2 lượt.

### Hỏa cầu · Lv.10 · Hỏa thuật

Hỏa cầu — Kỹ năng Chủ động — AoE — 9 m/R: 2.3 m: Gây 33–41 sát thương phép khi trúng. 45% xác suất gây Thiêu Đốt sau khi trúng, trong 2 lượt của người tạo. Đầu lượt nạn nhân mất 1% Máu tối đa; bỏ qua Giáp và Kháng phép, vẫn chịu Giảm thương.

Tiêu hao Action · 4 Năng lượng · Hồi 3 lượt.

### Vòng băng · Lv.10 · Băng thuật

Vòng băng — Kỹ năng Chủ động — AoE — 9 m/R: 2 m: Gây 24–29 sát thương phép khi trúng. 40% xác suất gây Bất động sau khi trúng, trong 1 lượt của người tạo. Không thể di chuyển; vẫn có thể thao tác trong tầm. Trúng địch đang Thiêu Đốt sẽ kích hoạt Giao thoa nguyên tố.

Tiêu hao Action · 4 Năng lượng · Hồi 4 lượt.

### Thiên thạch · Lv.15 · Tinh tú

Thiên thạch — Kỹ năng Chủ động — AoE — 10 m/R: 2.5 m: Gây 74–91 sát thương phép khi trúng. Sát thương phép lớn theo vùng; có thể vượt vật cản.

Tiêu hao Action · 5 Năng lượng · Hồi 5 lượt.

## Xác suất hiệu ứng kỹ năng

| Class | Kỹ năng | Hiệu ứng | Bậc 1 | Bậc 5 |
|---|---|---|---:|---:|
| Fighter | Phá giáp | Phá giáp | 60% | 80% |
| Paladin | Trừng phạt | Chậm | 45% | 65% |
| Paladin | Khiên chấn | Choáng | 45% | 65% |
| Paladin | Xiềng thánh | Bất động | 50% | 70% |
| Paladin | Hào quang ràng buộc | Chậm | 65% | 85% |
| Paladin | Phán quyết | Choáng | 55% | 75% |
| Rogue | Vạch sơ hở | Sơ hở | 65% | 85% |
| Rogue | Mưa dao | Sơ hở | 50% | 70% |
| Ranger | Bẫy kẹp | Bất động | 70% | 90% |
| Ranger | Bẫy gai | Chảy Máu | 55% | 75% |
| Ranger | Mưa tên | Chậm | 45% | 65% |
| Warlock | Bùng nổ nguyền | Nguyền | 50% | 70% |
| Warlock | Xiềng linh hồn | Bất động | 50% | 70% |
| Wizard | Đạn lửa | Thiêu Đốt | 40% | 60% |
| Wizard | Băng tiễn | Chậm | 50% | 70% |
| Wizard | Hỏa cầu | Thiêu Đốt | 45% | 65% |
| Wizard | Vòng băng | Bất động | 40% | 60% |

Xác suất trong bảng là có điều kiện sau khi trúng; không cộng vào Chính xác. Dòng đặc biệt trang bị vẫn giữ tỷ lệ 2–5% riêng, không được cộng thêm tỷ lệ từ nâng bậc kỹ năng.
