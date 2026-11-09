# Remnant of the Empire — Chỉ số và cây kỹ năng v0.4

Đây là bộ cân bằng nền cho bản thử PvE một nhân vật. Chỉ số và hệ số được lấy trực tiếp từ `dist/classes.js`; cần dữ liệu chơi thử ở nhiều bản đồ và đội hình để chốt cân bằng lâu dài. Chưa có kiểm chứng PvP.

## Quy tắc chung

- Cấp 1–20. Chỉ số ở cấp L = chỉ số nền + tăng trưởng × (L − 1); giữ một chữ số thập phân, HP làm tròn gần nhất.
- Mỗi lượt: 1 Action, 1 Bonus Action; di chuyển có ngân sách riêng tùy class. Khởi đầu 4 mana; từ lượt thứ hai hồi 2, tối đa 6. Các chỉ số tầm, di chuyển và chí mạng nền không tự tăng mỗi cấp.
- Sát thương vật lý sau giáp = vật lý × 100 / (100 + giáp). Sát thương phép sau kháng = phép × 100 / (100 + kháng phép). Cộng hai phần rồi làm tròn một lần. Đây là công thức mới cho bản 6 class, thay cho hệ số 200 ở tài liệu cũ.
- Đòn hợp lệ luôn trúng trong bản thử. Chí mạng chỉ áp dụng cho đòn trực tiếp đơn mục tiêu, không áp dụng AOE, bẫy hoặc sát thương theo thời gian. Hệ số mặc định ×1,5.
- Các kỹ năng mở tự động ở cấp 1, 3, 5, 7, 10; chọn 3 kỹ năng chủ động trong cây để mang vào trận. Di chuyển, đánh thường, bình máu và nội tại luôn có. Đổi bộ kỹ năng trước giao tranh hoặc khi trận đã kết thúc.
- Tinh thông cấp 15 và Đỉnh cao cấp 20 nâng nội tại hoặc hiệu quả tài nguyên; các mốc được mô tả riêng dưới đây.
- Thời lượng trạng thái giảm cuối lượt của nhân vật chịu hiệu ứng. Cháy, chảy máu và nguyền gây sát thương trước khi giảm thời lượng. Áp lại cùng loại làm mới, không cộng dồn.
- Choáng bỏ cả di chuyển và hành động; sau khi bị choáng, mục tiêu không thể nhận choáng mới tới vòng hiện tại + 3. Bất động chặn di chuyển nhưng vẫn cho tấn công trong tầm. Làm chậm giảm quãng đường, không đổi thứ tự lượt.
- Khiên và Thế thủ hết hạn đầu lượt tiếp theo của người dùng. Các địch dùng cùng luật tầm nhìn, khoảng cách và giáp/kháng; thứ tự bản thử hiện cố định người chơi rồi từng địch.
- Bình máu: Bonus Action, 2 mana, hồi 20% HP tối đa + 12; tối đa 3 bình/trận. Sau chiến thắng, trận tiếp theo khởi đầu đầy HP/mana.
- XP thắng trận = 100 + 30 × (cấp − 1). XP cần lên cấp = 180 + 45 × (cấp − 1); phần dư được giữ lại. Cấp 20 ngừng tích XP. Chỉ nhận thưởng một lần mỗi trận.

## Chỉ số nền và tăng trưởng

Giá trị trong ngoặc là lượng tăng mỗi cấp. Mana chung không chiếm thêm ngân sách riêng của class.

| Class | HP | AD | AP | Giáp vật lý | Kháng phép | Di chuyển | Tầm đánh | Chí mạng |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Fighter | 116 (+11) | 24 (+2.8) | 0 (+0) | 14 (+1.6) | 10 (+1.2) | 5 m | 1.6 m | 8% |
| Paladin | 132 (+12) | 18 (+2) | 8 (+0.9) | 18 (+1.9) | 16 (+1.6) | 4.5 m | 1.6 m | 5% |
| Rogue | 94 (+8.5) | 25 (+3) | 0 (+0) | 8 (+1) | 8 (+1) | 6 m | 1.5 m | 15% |
| Ranger | 102 (+9) | 23 (+2.7) | 0 (+0) | 9 (+1.1) | 9 (+1.1) | 5.5 m | 9 m | 10% |
| Warlock | 110 (+10) | 12 (+1.4) | 17 (+2.1) | 11 (+1.2) | 14 (+1.5) | 5 m | 6 m | 5% |
| Wizard | 86 (+8) | 0 (+0) | 26 (+3.1) | 6 (+0.8) | 13 (+1.5) | 5 m | 10 m | 5% |

## Kiểm tra tăng trưởng

| Class | HP cấp 10 | AD cấp 10 | AP cấp 10 | HP cấp 20 | AD cấp 20 | AP cấp 20 |
|---|---:|---:|---:|---:|---:|---:|
| Fighter | 215 | 49.2 | 0 | 325 | 77.2 | 0 |
| Paladin | 240 | 36 | 16.1 | 360 | 56 | 25.1 |
| Rogue | 171 | 52 | 0 | 256 | 82 | 0 |
| Ranger | 183 | 47.3 | 0 | 273 | 74.3 | 0 |
| Warlock | 200 | 24.6 | 35.9 | 300 | 38.6 | 56.9 |
| Wizard | 158 | 0 | 53.9 | 238 | 0 | 84.9 |

## Mốc sát thương tham chiếu

Một lần dùng kỹ năng tấn công cấp 1 đầu tiên, lên mục tiêu có 10 giáp và 10 kháng phép. Số trong bảng là kỳ vọng chí mạng, chưa tính sát thương theo thời gian, hồi máu, khiên, khống chế hay chi phí tiếp cận. Fighter đang tay đôi, Rogue đánh vào sơ hở, Ranger đứng từ 5 m. Đây là phép so hệ số, không phải mô phỏng chiến thắng hay bằng chứng cân bằng hoàn chỉnh.

| Class | Kỹ năng | Sát thương kỳ vọng cấp 1 | Cấp 20 |
|---|---|---:|---:|
| Fighter | Đòn quyết đấu | 30.5 | 101.6 |
| Paladin | Trừng phạt | 20.3 | 63.3 |
| Rogue | Vạch sơ hở | 30.5 | 112.0 |
| Ranger | Bắn chính xác | 27.8 | 89.7 |
| Warlock | Hút sinh lực | 17.9 | 59.5 |
| Wizard | Đạn lửa | 23.0 | 75.2 |

## Fighter — Đấu sĩ cận chiến

Tay đôi bền bỉ, sát thương vật lý ổn định. Mạnh khi cô lập một đối thủ.

**Điểm yếu:** Tầm đánh ngắn; cần tiếp cận trước khi gây sát thương.

**Nội tại:** Đấu tay đôi: +12% sát thương vật lý nếu chỉ có một địch sống trong 2 m quanh bạn.

**Cấp 15:** Đấu tay đôi tăng từ 12% lên 16%.

**Cấp 20:** Hồi sức giảm 1 lượt hồi chiêu.

| Kỹ năng | Cấp | Nhánh | Hành động | Mana | Hồi chiêu | Tầm / vùng | Sát thương trước kháng |
|---|---:|---|---|---:|---:|---|---|
| Đòn quyết đấu | 1 | Đấu kiếm | Action | 2 | 0 | 1.6 m | VL: 120% AD; phép: — |
| Hồi sức | 1 | Bền bỉ | Bonus | 3 | 4 | Bản thân | VL: —; phép: — |
| Thế thủ | 3 | Bền bỉ | Bonus | 2 | 3 | Bản thân | VL: —; phép: — |
| Quét kiếm | 5 | Chiến trận | Action | 3 | 3 | Bản thân / bán kính 2 m | VL: 85% AD; phép: — |
| Phá giáp | 7 | Đấu kiếm | Action | 3 | 3 | 1.6 m | VL: 110% AD; phép: — |
| Huyết chiến | 10 | Chiến trận | Action | 5 | 5 | 1.6 m | VL: 180% AD; phép: — |

- **Đòn quyết đấu:** Đòn vật lý mạnh, hiệu quả trong giao tranh một đối một.
- **Hồi sức:** Hồi 18% HP tối đa + 4 HP.
- **Thế thủ:** Giảm 25% sát thương nhận đến đầu lượt tiếp theo.
- **Quét kiếm:** Gây sát thương vật lý cho địch trong 2 m quanh bạn.
- **Phá giáp:** Giảm 25% giáp vật lý của mục tiêu trong 2 lượt.
- **Huyết chiến:** Đòn tay đôi mạnh; hồi 20% sát thương HP thực gây, tối đa 20% HP của bạn.

## Paladin — Hộ vệ và khống chế

Chống chịu cao, ghìm chân và làm choáng. Kết hợp vũ khí với thánh thuật.

**Điểm yếu:** Di chuyển chậm; sát thương duy trì thấp hơn Fighter.

**Nội tại:** Bảo hộ: khi còn khiên, giảm thêm 8% sát thương vật lý nhận vào.

**Cấp 15:** Khiên thánh tạo thêm 20% khiên.

**Cấp 20:** Lần khống chế đầu mỗi lượt gây thêm 25% AP sát thương phép.

| Kỹ năng | Cấp | Nhánh | Hành động | Mana | Hồi chiêu | Tầm / vùng | Sát thương trước kháng |
|---|---:|---|---|---:|---:|---|---|
| Trừng phạt | 1 | Thánh chiến | Action | 2 | 1 | 1.6 m | VL: 90% AD; phép: 70% AP |
| Khiên thánh | 1 | Bảo hộ | Bonus | 3 | 4 | Bản thân | VL: —; phép: — |
| Khiên chấn | 3 | Phán quyết | Action | 3 | 4 | 1.6 m | VL: 80% AD; phép: 60% AP |
| Xiềng thánh | 5 | Phán quyết | Action | 3 | 3 | 4 m | VL: —; phép: 60% AP |
| Hào quang ràng buộc | 7 | Bảo hộ | Bonus | 4 | 5 | Bản thân | VL: —; phép: — |
| Phán quyết | 10 | Thánh chiến | Action | 5 | 5 | 1.6 m | VL: 120% AD; phép: 120% AP |

- **Trừng phạt:** Sát thương hỗn hợp, làm chậm di chuyển 25% trong 2 lượt.
- **Khiên thánh:** Tạo khiên bằng 20% HP tối đa + 50% AP đến đầu lượt sau.
- **Khiên chấn:** Làm choáng 1 lượt. Địch được kháng choáng ngắn hạn sau khi trúng.
- **Xiềng thánh:** Bất động 1 lượt; địch vẫn được tấn công nếu đủ tầm.
- **Hào quang ràng buộc:** Làm chậm di chuyển 40% địch trong 2,5 m, kéo dài 2 lượt.
- **Phán quyết:** Đòn hỗn hợp mạnh và choáng 1 lượt; tuân theo kháng choáng.

## Rogue — Cơ động và kết liễu

Áp sát nhanh, khai thác sơ hở và kết liễu mục tiêu yếu máu.

**Điểm yếu:** Ít HP và kháng; mất ưu thế khi không tạo được sơ hở.

**Nội tại:** Khai thác sơ hở: một đòn đơn mục tiêu mỗi lượt được +25% sát thương vật lý lên địch bị đánh dấu, khống chế hoặc còn ≤35% HP.

**Cấp 15:** Khai thác sơ hở tăng từ 25% lên 35%.

**Cấp 20:** Sát thương chí mạng tăng từ ×1,5 lên ×1,75.

| Kỹ năng | Cấp | Nhánh | Hành động | Mana | Hồi chiêu | Tầm / vùng | Sát thương trước kháng |
|---|---:|---|---|---:|---:|---|---|
| Vạch sơ hở | 1 | Sơ hở | Action | 2 | 1 | 1.6 m | VL: 100% AD; phép: — |
| Phục kích | 1 | Ám sát | Bonus | 2 | 3 | Bản thân | VL: —; phép: — |
| Bước bóng | 3 | Cơ động | Bonus | 2 | 3 | Bản thân | VL: —; phép: — |
| Kết liễu | 5 | Ám sát | Action | 3 | 3 | 1.5 m | VL: 125% AD; phép: — |
| Mưa dao | 7 | Sơ hở | Action | 3 | 4 | 5 m / bán kính 1.7 m | VL: 70% AD; phép: — |
| Ám sát | 10 | Ám sát | Action | 5 | 5 | 2 m | VL: 160% AD; phép: — |

- **Vạch sơ hở:** Gây sát thương và đánh dấu sơ hở trong 2 lượt.
- **Phục kích:** Đòn đơn mục tiêu kế tiếp trong lượt được xem là đánh vào sơ hở.
- **Bước bóng:** Thêm 2 m di chuyển trong lượt hiện tại.
- **Kết liễu:** Thêm 55% AD nếu mục tiêu đang còn ≤35% HP. Không giết tức thì.
- **Mưa dao:** Đánh vùng nhỏ bằng sát thương vật lý và tạo sơ hở 1 lượt.
- **Ám sát:** Đòn bùng nổ, thêm 100% AD khi mục tiêu còn ≤35% HP.

## Ranger — Thiện xạ và cạm bẫy

Giữ cự ly, bắn vật lý tầm xa và đặt bẫy chặn đường áp sát.

**Điểm yếu:** Sát thương giảm khi bị áp sát dưới 2 m; bẫy cần chọn vị trí hợp lý.

**Nội tại:** Cự ly tối ưu: +10% sát thương vật lý trực tiếp ở cự ly ≥5 m; −20% dưới 2 m. Bẫy không chịu phạt cự ly.

**Cấp 15:** Cự ly tối ưu kích hoạt từ 4 m.

**Cấp 20:** Bẫy gây thêm 25% sát thương.

| Kỹ năng | Cấp | Nhánh | Hành động | Mana | Hồi chiêu | Tầm / vùng | Sát thương trước kháng |
|---|---:|---|---|---:|---:|---|---|
| Bắn chính xác | 1 | Thiện xạ | Action | 2 | 1 | 10 m | VL: 115% AD; phép: — |
| Bẫy kẹp | 1 | Cạm bẫy | Action | 2 | 3 | 6 m / bán kính 1 m | VL: 75% AD; phép: — |
| Lùi chiến thuật | 3 | Sinh tồn | Bonus | 2 | 3 | Bản thân | VL: —; phép: — |
| Bẫy gai | 5 | Cạm bẫy | Action | 3 | 3 | 6 m / bán kính 1 m | VL: 85% AD; phép: — |
| Xuyên giáp | 7 | Thiện xạ | Action | 3 | 3 | 10 m | VL: 110% AD; phép: — |
| Mưa tên | 10 | Thiện xạ | Action | 5 | 5 | 10 m / bán kính 2.5 m | VL: 95% AD; phép: — |

- **Bắn chính xác:** Một mũi tên mạnh; cần đường nhìn tới mục tiêu.
- **Bẫy kẹp:** Đặt trên đất trống, tồn tại 3 vòng. Địch đi qua bị sát thương và dừng di chuyển. Tối đa 2 bẫy.
- **Lùi chiến thuật:** Thêm 2 m di chuyển trong lượt để giữ cự ly.
- **Bẫy gai:** Bẫy gây sát thương vật lý, chảy máu 2 lượt; tồn tại 3 vòng, chung giới hạn 2 bẫy.
- **Xuyên giáp:** Bỏ qua 40% giáp vật lý của mục tiêu.
- **Mưa tên:** Mưa tên trong bán kính 2,5 m; làm chậm 30% trong 2 lượt.

## Warlock — Pháp sư duy trì giao tranh

Đánh hỗn hợp tầm gần và trung, nguyền rủa và hút máu để trụ lại.

**Điểm yếu:** Tầm ngắn hơn Wizard; phải chịu rủi ro khi đổi HP lấy giáp hoặc mana.

**Nội tại:** Hấp huyết: hồi 10% sát thương HP thực gây, tối đa 8% HP tối đa mỗi lượt của bạn; không tính sát thương vào khiên hay phần dư khi kết liễu.

**Cấp 15:** Hấp huyết tăng từ 10% lên 14%.

**Cấp 20:** Giới hạn Hấp huyết tăng từ 8% lên 10% HP mỗi lượt.

| Kỹ năng | Cấp | Nhánh | Hành động | Mana | Hồi chiêu | Tầm / vùng | Sát thương trước kháng |
|---|---:|---|---|---:|---:|---|---|
| Hút sinh lực | 1 | Huyết ước | Action | 2 | 1 | 6 m | VL: 40% AD; phép: 85% AP |
| Huyết giáp | 1 | Huyết ước | Bonus | 3 | 4 | Bản thân | VL: —; phép: — |
| Chuyển hóa | 3 | Huyết ước | Bonus | 0 | 4 | Bản thân | VL: —; phép: — |
| Bùng nổ nguyền | 5 | Nguyền rủa | Action | 4 | 3 | 6 m / bán kính 2 m | VL: 35% AD; phép: 65% AP |
| Xiềng linh hồn | 7 | Hư không | Action | 3 | 4 | 5 m | VL: 50% AD; phép: 50% AP |
| Thu hoạch | 10 | Hư không | Action | 5 | 5 | 5 m / bán kính 2 m | VL: 50% AD; phép: 100% AP |

- **Hút sinh lực:** Gây sát thương hỗn hợp; hồi 45% sát thương HP thực gây, tối đa 20% HP mỗi lần dùng.
- **Huyết giáp:** Đổi 6% HP tối đa lấy khiên bằng 30% HP tối đa. Không thể tự hạ mình.
- **Chuyển hóa:** Đổi 8% HP tối đa lấy 2 mana. Không thể tự hạ mình.
- **Bùng nổ nguyền:** Sát thương hỗn hợp theo vùng và lời nguyền gây sát thương phép cuối lượt trong 2 lượt.
- **Xiềng linh hồn:** Đòn hỗn hợp, bất động mục tiêu 1 lượt.
- **Thu hoạch:** Hút sinh lực theo vùng; hồi 35% sát thương HP thực gây, tối đa 20% HP mỗi lần dùng.

## Wizard — Pháp sư tầm xa

Phép đơn mục tiêu, AOE mạnh và tương tác lửa–băng ở cự ly xa.

**Điểm yếu:** HP và giáp vật lý thấp; kỹ năng AOE tốn mana và có hồi chiêu.

**Nội tại:** Giao thoa nguyên tố: phép băng trúng địch đang cháy sẽ tiêu thụ cháy, gây thêm 25% AP sát thương phép.

**Cấp 15:** Giao thoa nguyên tố tăng từ 25% lên 45% AP.

**Cấp 20:** Kỹ năng AOE giảm 1 mana, tối thiểu 1.

| Kỹ năng | Cấp | Nhánh | Hành động | Mana | Hồi chiêu | Tầm / vùng | Sát thương trước kháng |
|---|---:|---|---|---:|---:|---|---|
| Đạn lửa | 1 | Hỏa thuật | Action | 2 | 1 | 10 m | VL: —; phép: 95% AP |
| Lá chắn ma thuật | 1 | Tinh tú | Bonus | 3 | 4 | Bản thân | VL: —; phép: — |
| Băng tiễn | 3 | Băng thuật | Action | 3 | 2 | 10 m | VL: —; phép: 90% AP |
| Hỏa cầu | 5 | Hỏa thuật | Action | 4 | 3 | 9 m / bán kính 2.3 m | VL: —; phép: 70% AP |
| Vòng băng | 7 | Băng thuật | Action | 4 | 4 | 9 m / bán kính 2 m | VL: —; phép: 50% AP |
| Thiên thạch | 10 | Tinh tú | Action | 5 | 5 | 10 m / bán kính 2.5 m | VL: —; phép: 120% AP |

- **Đạn lửa:** Gây sát thương phép và cháy 2 lượt. Cháy áp lại làm mới, không cộng dồn.
- **Lá chắn ma thuật:** Tạo khiên bằng 20% HP tối đa + 30% AP đến đầu lượt sau.
- **Băng tiễn:** Làm chậm 40% trong 2 lượt. Kích hoạt Giao thoa nguyên tố lên địch đang cháy.
- **Hỏa cầu:** Sát thương phép theo vùng và cháy 2 lượt.
- **Vòng băng:** Phép băng theo vùng, bất động địch 1 lượt.
- **Thiên thạch:** Sát thương phép lớn theo vùng; có thể vượt vật cản.

## Các giới hạn để giữ tương tác

- Fighter nhận thưởng tay đôi khi đúng một địch sống nằm trong 2 m; khi bị vây sẽ mất thưởng.
- Rogue chỉ kích hoạt thưởng sơ hở trên một đòn đơn mục tiêu mỗi lượt. Phục kích hết hiệu lực nếu chưa dùng trước lượt tiếp theo. Kết liễu là sát thương có điều kiện, không phải lệnh giết tức thì.
- Ranger tối đa 2 bẫy, tồn tại 3 vòng, chỉ đặt trên đất trống trong tầm nhìn; không đặt sát bẫy khác dưới 1 m. Kiểm tra cả đoạn đường để không bỏ sót bẫy khi hoạt ảnh bị trễ. Bẫy kẹp dừng chuyển động tại vị trí kích hoạt và cho phép địch đánh nếu đã trong tầm.
- Warlock hút máu dựa trên HP thực mất của địch, không tính khiên hay sát thương dư. Hấp huyết có ngân sách mỗi lượt; hồi phục từ kỹ năng hút giới hạn 20% HP tối đa/lần. Huyết giáp và Chuyển hóa trả HP trực tiếp, không dùng khiên để trả và không tự hạ nhân vật.
- Wizard tiêu thụ Cháy khi kích hoạt phối hợp băng; không thể vừa giữ đủ sát thương cháy vừa liên tục nhận thưởng phối hợp trên cùng hiệu ứng.
- Nhân vật được lưu cục bộ trên thiết bị; chưa có tài khoản máy chủ hoặc đồng bộ thiết bị. Cửa hàng, đồ trang bị, boss và chiến dịch nhiều bản đồ chưa nằm trong bản thử này.
