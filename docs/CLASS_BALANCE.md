# Cân bằng và cây kỹ năng · v0.14.0

> Các bảng chỉ số và sát thương phía dưới là mốc lịch sử. Bộ chỉ số hiện tại từ v0.24.1 theo GIA Tang CHI SO.docx được ghi tại [Chỉ số nhân vật](CLASS_STATS.md).

Bản này thay thế số liệu chỉ số gốc v0.11. Máu/Sức mạnh/Nội lực Lv1 giảm khoảng30%, Chính xác Lv1 giảm75% so với mốc cũ, làm tròn gần nhất và tối thiểu1. Tăng trưởng mỗi cấp giữ nguyên. Tên và cơ chế kỹ năng giữ theo tài liệu; chỉ số, sát thương, hồi Máu và Khiên được hiệu chỉnh theo yêu cầu mới.

## Cây kỹ năng

Hai cột cố định ở cấp1/5/15/25. Mỗi kỹ năng ở mốc lẻ yêu cầu bậc1 của kỹ năng ngay trước đó trong cùng cột; không có nối chéo. Cấp10/20/30 độc lập, không có prerequisite; đặt giữa hai cột để đường nối không đi xuyên qua nút độc lập. Giữ nguyên điểm/cấp, giới hạn bậc5. Save cũ giữ kỹ năng còn hợp lệ; điểm của kỹ năng không đáp ứng điều kiện mới được hoàn lại và bỏ khỏi ô mang theo.

## Mục tiêu cân bằng

| Class | Lợi thế | Đánh đổi |
|---|---|---|
|Fighter|Sức mạnh, đòn thường và Giáp tốt; hồi phục tăng theo Máu|Phải áp sát, ít công cụ tầm xa|
|Paladin|Máu/giáp/kháng cao nhất, Khiên tăng theo Máu và khống chế|Đòn thường giảm tỷ lệ Nội lực, sát thương thấp hơn lớp chuyên công|
|Rogue|Nhanh, né tốt, Ám Sát có đợt sát thương lớn|Máu/giáp thấp, kỹ năng dồn sát thương có hồi chiêu dài|
|Ranger|Chính xác cao nhất, đánh xa và bẫy|Đòn thường thấp hơn Fighter, sát thương vùng giảm so với chiêu đơn|
|Warlock|Máu khá, hồi năng lượng tốt, có hút sinh lực chủ động|Nội lực thấp hơn Wizard, kỹ năng Vật lý cần đầu tư Sức mạnh|
|Wizard|Nội lực cao nhất, đòn phép đơn và AOE|Máu/Giáp thấp nhất, đòn thường yếu hơn phép chủ động|

Không thay xác suất, thời lượng, cường độ khống chế hoặc tăng/giảm chỉ số, hút Máu, sát thương theo % Máu hay ngưỡng kết liễu. Giữ nguyên giá Năng lượng và hồi chiêu. Năng lượng và Nội năng tăng để giảm cảnh phải đánh thường nhiều lượt giữa trận; mọi kỹ năng dùng được ngay ở cấp mở. Tốc độ không tăng theo cấp, crit cơ bản tổng125%, Giảm thương/Hút máu không có gốc.

Đòn trực tiếp vẫn cộng toàn bộ Sức mạnh hoặc Nội lực. Điều chỉnh phần sát thương gốc/bậc của từng kỹ năng: chiêu dồn đơn mục tiêu tăng mạnh hơn chiêu vùng; không dùng cùng một hệ số nhân cho cả bộ. Đánh thường: Fighter90–110% Sức mạnh; Paladin75–95% Sức mạnh +50% Nội lực; Rogue85–105%; Ranger80–95%; Warlock80–95% Nội lực; Wizard70–85%.

Hồi Phục Fighter: gốc12–18, +3 mỗi bậc và6% Máu tối đa của người thi triển; HoT gốc2–4, +1 mỗi bậc và1% Máu tối đa của người thi triển. Khiên Thánh: gốc16, +6/bậc và12% Máu; Huyết Giáp: gốc12, +5/bậc và10% Máu. Các công thức chỉ là tài liệu cân bằng; game hiển thị số cuối.

## Chỉ số gốc và tăng trưởng

|Class|Máu|Sức mạnh|Nội lực|Giáp|Kháng phép|Chính xác|Né tránh|Năng lượng|Nội năng|Nhanh nhẹn|Tốc độ|Tỉ lệ chí mạng|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Fighter|83|18|1|16|11|23|12|7|2.2|10|7|8|
|Paladin|97|12|7|20|18|21|8|8|2.3|8|6|5|
|Rogue|66|17|1|8|8|24|24|8|2.4|15|8|15|
|Ranger|73|15|1|10|10|25|18|8|2.5|12|7|10|
|Warlock|80|10|14|12|15|22|14|10|3|10|7|5|
|Wizard|62|1|18|6|13|23|12|11|3.2|11|6|5|

Mức tăng mỗi cấp:

|Class|Máu|Sức mạnh|Nội lực|Giáp|Kháng phép|Chính xác|Né tránh|Năng lượng|Nội năng|Nhanh nhẹn|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Fighter|10.5|2.8|0|1.65|1.2|0.7|0.2|0.15|0.04|0.45|
|Paladin|12.5|1.8|0.8|1.9|1.7|0.65|0.15|0.2|0.05|0.35|
|Rogue|8.5|2.7|0|1|1|0.85|0.35|0.18|0.04|0.6|
|Ranger|9|2.5|0|1.1|1.1|0.9|0.3|0.18|0.05|0.5|
|Warlock|10|1.7|2.3|1.2|1.5|0.75|0.25|0.25|0.07|0.4|
|Wizard|8|0|2.9|0.8|1.5|0.8|0.2|0.3|0.08|0.45|

## Mốc kiểm tra không trang bị, chưa học bị động

Không còn một giá trị Máu hiệu dụng cố định chỉ dựa vào Giáp/Kháng phép: hiệu quả phòng thủ còn phụ thuộc Sức mạnh/Nội lực của người gây sát thương. Bảng dưới ghi chỉ số thật và sát thương đánh thường trước giảm trừ để đối chiếu; không phải mô phỏng tỷ lệ thắng.

|Class|Cấp|Máu|Giáp|Kháng phép|Đánh thường trước giảm trừ|Năng lượng|Hồi mỗi lượt|
|---|---:|---:|---:|---:|---:|---:|---:|
|Fighter|1|83|16|11|16–19|7|2.2|
|Paladin|1|97|20|18|12–14|8|2.3|
|Rogue|1|66|8|8|14–17|8|2.4|
|Ranger|1|73|10|10|12–14|8|2.5|
|Warlock|1|80|12|15|11–13|10|3|
|Wizard|1|62|6|13|12–15|11|3.2|
|Fighter|15|230|39.1|27.8|51–62|9|2.76|
|Paladin|15|272|46.6|41.8|37–44|10|3|
|Rogue|15|185|22|22|46–57|10|2.96|
|Ranger|15|199|25.4|25.4|40–47|10|3.2|
|Warlock|15|220|28.8|36|36–43|13|3.98|
|Wizard|15|174|17.2|34|41–49|15|4.32|
|Fighter|30|387|63.85|45.8|89–109|11|3.36|
|Paladin|30|459|75.1|67.3|63–76|13|3.75|
|Rogue|30|312|37|37|81–100|13|3.56|
|Ranger|30|334|41.9|41.9|70–83|13|3.95|
|Warlock|30|370|46.8|58.5|64–76|17|5.03|
|Wizard|30|294|29.2|56.5|71–86|19|5.52|

## Công thức phòng thủ nội bộ

Vật lý × Sức mạnh nguồn / (Sức mạnh nguồn + Giáp đích). Phép × Nội lực nguồn / (Nội lực nguồn + Kháng phép đích). Bỏ qua Giáp và các thay đổi chỉ số áp dụng trước khi tính hiệu quả. Sau đó áp dụng Giảm thương%; Chuẩn bỏ qua Giáp/Kháng phép. Chí mạng nhân sát thương, không nhân thuộc tính dùng trong mẫu số. Làm tròn xuống ở kết quả cuối, tối thiểu1 khi có sát thương. Ví dụ120 sát thương Vật lý, Sức mạnh100, Giáp50 cho80 trước Giảm thương%. Công thức này không xuất hiện trong giao diện người chơi.

Đòn trực tiếp, bẫy, sát thương phụ, DOT, phản sát thương và preview đều truyền đúng người gây sát thương. DOT dùng chỉ số hiện tại của nguồn nếu nguồn còn trong trận; khi nguồn không còn trong danh sách, dùng bản ghi chỉ số lúc áp hiệu ứng. Phản sát thương lấy chỉ số của người phản đòn, không lấy chỉ số của đòn đánh ban đầu.

## Cây Fighter

|Cấp|Cột|Kỹ năng|Yêu cầu|
|---|---|---|---|
|1|1|Đoạn Trảm|24–28|38–42|Vật lý|
|1|2|Hồi Phục|Không|
|5|1|Kim Giáp|Đoạn Trảm bậc1|
|5|2|Cường Lực|Hồi Phục bậc1|
|10|Giữa|Lạc Huyết Trảm|55–62|73–80|Vật lý|
|15|1|Bán Nguyệt Trảm|65–70|77–82|Vật lý|
|15|2|Hiệu Triệu|Cường Lực bậc1|
|20|Giữa|Bền Bỉ|Không|
|25|1|Phá Giáp|103–112|127–136|Vật lý|
|25|2|Phản Đòn|Hiệu Triệu bậc1|
|30|Giữa|Địa Chấn|114–122|134–142|Vật lý|

Sát thương trực tiếp ở cấp mở khóa, chưa có trang bị/bị động, trước giảm trừ/chí mạng:

|Kỹ năng|Bậc1|Bậc5|Loại|
|---|---:|---:|---|
|Đoạn Trảm|31–35|45–49|Vật lý|
|Lạc Huyết Trảm|62–69|80–87|Vật lý|
|Bán Nguyệt Trảm|72–77|84–89|Vật lý|
|Phá Giáp|110–119|134–143|Vật lý|
|Địa Chấn|121–129|141–149|Vật lý|

## Cây Paladin

|Cấp|Cột|Kỹ năng|Yêu cầu|
|---|---|---|---|
|1|1|Trừng Phạt|16–20|28–32|Vật lý|
|1|2|Khiên Thánh|Không|
|5|1|Khiên Chấn|16–21|28–33|Phép|
|5|2|Chúc Phúc|Khiên Thánh bậc1|
|10|Giữa|Thiên Phạt|26–32|42–48|Phép|
|15|1|Thiên Giáng|46–52|60–66|Vật lý|
|15|2|Thiên Kháng|Chúc Phúc bậc1|
|20|Giữa|Thần Phạt|60–69|80–89|Vật lý|
|25|1|Thần Phúc|Thiên Giáng bậc1|
|25|2|Chúc Phúc Cường Hoá|Thiên Kháng bậc1|
|30|Giữa|Chiến Thần Quang Phá|43–51|59–67|Phép|

Sát thương trực tiếp ở cấp mở khóa, chưa có trang bị/bị động, trước giảm trừ/chí mạng:

|Kỹ năng|Bậc1|Bậc5|Loại|
|---|---:|---:|---|
|Trừng Phạt|21–25|33–37|Vật lý|
|Khiên Chấn|19–24|31–36|Phép|
|Thiên Phạt|29–35|45–51|Phép|
|Thiên Giáng|51–57|65–71|Vật lý|
|Thần Phạt|65–74|85–94|Vật lý|
|Chiến Thần Quang Phá|46–54|62–70|Phép|

## Cây Rogue

|Cấp|Cột|Kỹ năng|Yêu cầu|
|---|---|---|---|
|1|1|Phi Đao|22–27|34–39|Vật lý|
|1|2|Thoắt Ẩn Thoắt Hiện|Không|
|5|1|Mũi Tên Đoạt Mệnh|37–44|53–60|Vật lý|
|5|2|Lưỡi Dao Sắc Bén|Thoắt Ẩn Thoắt Hiện bậc1|
|10|Giữa|Bước Chân Đạo Tặc|Không|
|15|1|Đâm Lén|68–76|88–96|Vật lý|
|15|2|Dao Cường Hoá|Lưỡi Dao Sắc Bén bậc1|
|20|Giữa|Ám Sát|92–104|120–132|Vật lý|
|25|1|Đòn Thử Thách|Đâm Lén bậc1|
|25|2|Biến Ảnh|Dao Cường Hoá bậc1|
|30|Giữa|Phi Đao Tử Thần|107–115|123–131|Vật lý|

Sát thương trực tiếp ở cấp mở khóa, chưa có trang bị/bị động, trước giảm trừ/chí mạng:

|Kỹ năng|Bậc1|Bậc5|Loại|
|---|---:|---:|---|
|Phi Đao|29–34|41–46|Vật lý|
|Mũi Tên Đoạt Mệnh|44–51|60–67|Vật lý|
|Đâm Lén|75–83|95–103|Vật lý|
|Ám Sát|99–111|127–139|Vật lý|
|Phi Đao Tử Thần|114–122|130–138|Vật lý|

## Cây Ranger

|Cấp|Cột|Kỹ năng|Yêu cầu|
|---|---|---|---|
|1|1|Xạ Kích|19–24|31–36|Vật lý|
|1|2|Bẫy Kẹp|19–24|31–36|Vật lý|
|5|2|Lùi Chiến Thuật|Bẫy Kẹp bậc1|
|5|1|Tâm Nhãn|Xạ Kích bậc1|
|10|Giữa|Xuyên Giáp|51–59|71–79|Vật lý|
|15|2|Bẫy Gai|58–65|74–81|Vật lý|
|15|1|Mắt Ưng|Tâm Nhãn bậc1|
|20|Giữa|Mưa Tên|72–79|86–93|Vật lý|
|25|2|Sinh Tồn Hoang Dã|Bẫy Gai bậc1|
|25|1|Tiễn Phong|91–100|113–122|Vật lý|
|30|Giữa|Bão Tiễn|101–110|119–128|Vật lý|

Sát thương trực tiếp ở cấp mở khóa, chưa có trang bị/bị động, trước giảm trừ/chí mạng:

|Kỹ năng|Bậc1|Bậc5|Loại|
|---|---:|---:|---|
|Xạ Kích|26–31|38–43|Vật lý|
|Bẫy Kẹp|26–31|38–43|Vật lý|
|Xuyên Giáp|58–66|78–86|Vật lý|
|Bẫy Gai|65–72|81–88|Vật lý|
|Mưa Tên|79–86|93–100|Vật lý|
|Tiễn Phong|98–107|120–129|Vật lý|
|Bão Tiễn|108–117|126–135|Vật lý|

## Cây Warlock

|Cấp|Cột|Kỹ năng|Yêu cầu|
|---|---|---|---|
|1|1|Hút Sinh Lực|19–24|31–36|Phép|
|1|2|Huyết Giáp|Không|
|5|1|Xiềng Huyết|26–33|42–49|Vật lý|
|5|2|Huyết Ước|Huyết Giáp bậc1|
|10|Giữa|Lời Nguyền Bệnh Tật|45–52|61–68|Phép|
|15|1|Thu Hoạch|54–61|66–73|Phép|
|15|2|Chuyển Hoá|Huyết Ước bậc1|
|20|Giữa|Nhật Thực|68–76|84–92|Phép|
|25|1|Tinh Thông Hắc Thuật|Thu Hoạch bậc1|
|25|2|Liềm Hư Không|70–80|94–104|Vật lý|
|30|Giữa|Đại Nạn Huyết Nguyệt|94–104|114–124|Phép|

Sát thương trực tiếp ở cấp mở khóa, chưa có trang bị/bị động, trước giảm trừ/chí mạng:

|Kỹ năng|Bậc1|Bậc5|Loại|
|---|---:|---:|---|
|Hút Sinh Lực|25–30|37–42|Phép|
|Xiềng Huyết|30–37|46–53|Vật lý|
|Lời Nguyền Bệnh Tật|51–58|67–74|Phép|
|Thu Hoạch|60–67|72–79|Phép|
|Nhật Thực|74–82|90–98|Phép|
|Liềm Hư Không|74–84|98–108|Vật lý|
|Đại Nạn Huyết Nguyệt|100–110|120–130|Phép|

## Cây Wizard

|Cấp|Cột|Kỹ năng|Yêu cầu|
|---|---|---|---|
|1|1|Hoả Chú|25–30|41–46|Phép|
|1|2|Băng Giáp|Không|
|5|1|Nội Hoả|Hoả Chú bậc1|
|5|2|Băng Chú|Băng Giáp bậc1|
|10|Giữa|Thiên Thạch|56–65|76–85|Phép|
|15|1|Điện Kích|75–86|99–110|Phép|
|15|2|Hồ Nước Ăn Mòn|Băng Chú bậc1|
|20|Giữa|Hoả Hoàn|87–97|107–117|Phép|
|25|1|Cuồng Phong|103–114|127–138|Phép|
|25|2|Thông Khí|Hồ Nước Ăn Mòn bậc1|
|30|Giữa|Thuật Pháp Tinh Thông|Không|

Sát thương trực tiếp ở cấp mở khóa, chưa có trang bị/bị động, trước giảm trừ/chí mạng:

|Kỹ năng|Bậc1|Bậc5|Loại|
|---|---:|---:|---|
|Hoả Chú|32–37|48–53|Phép|
|Băng Chú|41–47|53–59|Phép|
|Thiên Thạch|63–72|83–92|Phép|
|Điện Kích|82–93|106–117|Phép|
|Hoả Hoàn|94–104|114–124|Phép|
|Cuồng Phong|110–121|134–145|Phép|

## Điều chỉnh kỹ năng · v0.15.1

Warrior trong yêu cầu được áp dụng cho Fighter hiện tại. Các mức dưới đây lần lượt là bậc1–5; cấp nhân vật và prerequisite giữ nguyên. Sinh Tồn Hoang Dã và Huyết Ước thay thế bộ chỉ số cũ bằng chỉ số được yêu cầu.

|Class|Kỹ năng|Bậc1 →5|
|---|---|---|
|Fighter|Phản Đòn|60 /65 /70 /75 /80% xác suất|
|Rogue|Đòn Thử Thách|5 /7.5 /10 /12.5 /15% Sức mạnh thành sát thương Chuẩn cộng thêm|
|Rogue|Biến Ảnh|Bonus Action ở mọi bậc|
|Ranger|Tâm Nhãn|+4 /8 /12 /16 /20 Chính xác|
|Ranger|Sinh Tồn Hoang Dã|+3 /6 /9 /12 /15 điểm% sát thương chí mạng tổng|
|Warlock|Huyết Ước|+0.5 /1 /1.5 /2 /2.5 điểm% Hút máu toàn phần|

Mô tả chỉ hiển thị giá trị hiện tại và bậc sau; không giải thích việc hai bậc trùng số do làm tròn. Các bị động đã học trong save dùng thông số mới khi tải, giữ nguyên bậc.

## Cập nhật Paladin · v0.18.5

Phần sát thương thêm được cộng trên sát thương chính hiện có. Các bảng số liệu cũ phía trên là mốc lịch sử, chưa bao gồm thay đổi này.

|Kỹ năng|Loại sát thương thêm|Chỉ số nguồn|Bậc 1 → 5|
|---|---|---|---|
|Trừng Phạt|Phép|Nội lực|40% / 42,5% / 45% / 47,5% / 50%|
|Khiên Chấn|Phép|Máu tối đa bản thân|3% / 3,5% / 4% / 4,5% / 5%|
|Thiên Phạt|Phép|Máu tối đa bản thân|3% / 3,5% / 4% / 4,5% / 5%|
|Thiên Giáng|Phép|Nội lực|45% / 47,5% / 50% / 52,5% / 55%|
|Thần Phạt|Phép|Nội lực|45% / 47,5% / 50% / 52,5% / 55%|
|Chiến Thần Quang Phá|Vật lý|Sức mạnh|35% / 37,5% / 40% / 42,5% / 45%|

Khiên Chấn/Thiên Phạt cộng phần theo Máu vào dải Phép trước giảm sát thương và làm tròn. Phần sát thương khác loại của 4 kỹ năng còn lại được tính độc lập, dùng Giáp hoặc Kháng phép tương ứng; tooltip hiện giá trị cuối theo chỉ số người thi triển, không ghi công thức. Giữ hiệu ứng, xác suất, tầm, chi phí, hồi chiêu và sát thương chính hiện có; Thần Phạt thay hệ số Phép cũ bằng hệ số mới.

Khiên Thánh: hồi chiêu tăng từ 3 lên 4 lượt; dùng xong phải chờ hết 4 lượt kế tiếp của người thi triển.

## Tầm và bán kính · v0.21.0

Tầm cận chiến gốc là 1,5m (đánh thường Fighter/Paladin/Rogue, kỹ năng cận chiến, phản công và NPC cận chiến). Tầm đánh thường Ranger/Wizard giữ4.5m, Warlock4m. Khoảng đẩy lùi không đổi.

|Kỹ năng|Tầm / bán kính hiện tại|
|---|---|
|Hiệu Triệu|R 1.5m|
|Bán Nguyệt Trảm|R 1.2m|
|Địa Chấn|Tầm 2.7m|
|Thiên Giáng|Tầm 2.5m / R 1.2m|
|Chiến Thần Quang Phá|R 1.7m|
|Ám Sát|Tầm 4.5m|
|Phi Đao Tử Thần|R 1.7m|
|Xạ Kích|Tầm 5m|
|Bẫy Kẹp|Tầm 4m / R 1m|
|Xuyên Giáp|Tầm 5m|
|Bẫy Gai|Tầm 4m / R 1.2m|
|Mưa Tên|Tầm 4.5m / R 1.4m|
|Tiễn Phong|Tầm 5.5m|
|Bão Tiễn|Tầm 5m / R 1.5m|
|Thu Hoạch|R 1.6m|
|Nhật Thực|R 1.8m|
|Đại Nạn Huyết Nguyệt|R 2.2m|
|Hoả Chú|Tầm 4.5m|
|Băng Chú|Tầm 4.5m / R 1.2m|
|Thiên Thạch|Tầm 4.5m / R 1.5m|
|Điện Kích|Tầm 4.5m|
|Hoả Hoàn|Tầm 4.5m / R 1.5m|
|Cuồng Phong|Tầm 2.7m|
|Hồ Nước Ăn Mòn|Tầm 4.5m / R 1.7m|

Địa Chấn giữ hình đường thẳng; Cuồng Phong giữ hình nón. Băng Chú yêu cầu chọn đối thủ làm tâm vùng, không chọn đất trống. Thiên Giáng kiểm tra điểm đáp trống trong 2,5m và gây sát thương quanh điểm đáp R1,2m.

## Cây Wizard · v0.18.9

Cột 1: Hoả Chú → Nội Hoả → Điện Kích → Cuồng Phong. Cột 2: Băng Giáp → Băng Chú → Hồ Nước Ăn Mòn → Thông Khí. Các mốc 10/20/30 độc lập như trước; liên kết tiên quyết tiếp tục thẳng theo cột.

V0.18.18: bỏ trần hồi 20% Máu tối đa/lần của Hút Sinh Lực, Thu Hoạch và Đại Nạn Huyết Nguyệt. Tỷ lệ hút giữ nguyên: hai chiêu đầu 25–45% theo bậc, Huyết Nguyệt20%; tính trên tổng Máu thực bị trừ của các địch trúng chiêu. Không tính khiên hoặc overkill, không hồi khi trượt; Bệnh Tật và giới hạn Máu tối đa vẫn áp dụng. Hút máu toàn phần giữ quy tắc riêng hiện tại.


V0.22.1: Kim Giáp dùng Bonus Action, tốn3 Năng lượng, hồi5 lượt; tăng Giáp/Kháng phép15–35% trong2 lượt theo bậc.
