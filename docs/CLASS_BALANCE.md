# Cân bằng và cây kỹ năng · v0.11.0

Bản này thay thế số liệu v0.10. Tên và cơ chế kỹ năng giữ theo tài liệu; chỉ số, sát thương, hồi Máu và Khiên được hiệu chỉnh theo yêu cầu mới.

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
|Fighter|118|25|1|16|11|90|12|7|2.2|10|5|8|
|Paladin|138|17|10|20|18|84|8|8|2.3|8|4.5|5|
|Rogue|94|24|1|8|8|94|24|8|2.4|15|6|15|
|Ranger|104|22|1|10|10|98|18|8|2.5|12|5.5|10|
|Warlock|114|14|20|12|15|88|14|10|3|10|5|5|
|Wizard|88|1|25|6|13|92|12|11|3.2|11|5|5|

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

Máu hiệu dụng Vật lý = Máu × hệ số Giáp. Đây là đối chiếu số liệu, không phải tỷ lệ thắng PvP hay mô phỏng đầy đủ di chuyển/AI. Cân bằng còn cần playtest theo đội hình và trang bị.

|Class|Cấp|Máu|Máu hiệu dụng VL|Máu hiệu dụng Phép|Đánh thường trung bình trước giảm trừ|Năng lượng|Hồi mỗi lượt|
|---|---:|---:|---:|---:|---:|---:|---:|
|Fighter|1|118|136|130|25|7|2.2|
|Paladin|1|138|165|162|19|8|2.3|
|Rogue|1|94|101|101|22|8|2.4|
|Ranger|1|104|114|114|19|8|2.5|
|Warlock|1|114|127|131|17|10|3|
|Wizard|1|88|93|99|19|11|3.2|
|Fighter|15|265|368|338|64|9|2.76|
|Paladin|15|313|458|443|46|10|3|
|Rogue|15|213|259|259|58|10|2.96|
|Ranger|15|230|288|288|49|10|3.2|
|Warlock|15|254|327|345|45|13|3.98|
|Wizard|15|200|234|268|50|15|4.32|
|Fighter|30|422|691|615|106|11|3.36|
|Paladin|30|500|875|836|75|13|3.75|
|Rogue|30|340|465|465|97|13|3.56|
|Ranger|30|365|517|517|82|13|3.95|
|Warlock|30|404|593|640|75|17|5.03|
|Wizard|30|320|413|500|84|19|5.52|

## Cây Fighter

|Cấp|Cột|Kỹ năng|Yêu cầu|
|---|---|---|---|
|1|1|Đoạn Trảm|Không|
|1|2|Hồi Phục|Không|
|5|1|Kim Giáp|Đoạn Trảm bậc1|
|5|2|Cường Lực|Hồi Phục bậc1|
|10|Giữa|Lạc Huyết Trảm|Không|
|15|1|Bán Nguyệt Trảm|Kim Giáp bậc1|
|15|2|Hiệu Triệu|Cường Lực bậc1|
|20|Giữa|Bền Bỉ|Không|
|25|1|Phá Giáp|Bán Nguyệt Trảm bậc1|
|25|2|Phản Đòn|Hiệu Triệu bậc1|
|30|Giữa|Địa Chấn|Không|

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
|1|1|Trừng Phạt|Không|
|1|2|Khiên Thánh|Không|
|5|1|Khiên Chấn|Trừng Phạt bậc1|
|5|2|Chúc Phúc|Khiên Thánh bậc1|
|10|Giữa|Thiên Phạt|Không|
|15|1|Thiên Giáng|Khiên Chấn bậc1|
|15|2|Thiên Kháng|Chúc Phúc bậc1|
|20|Giữa|Thần Phạt|Không|
|25|1|Thần Phúc|Thiên Giáng bậc1|
|25|2|Chúc Phúc Cường Hoá|Thiên Kháng bậc1|
|30|Giữa|Chiến Thần Quang Phá|Không|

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
|1|1|Phi Đao|Không|
|1|2|Thoắt Ẩn Thoắt Hiện|Không|
|5|1|Mũi Tên Đoạt Mệnh|Phi Đao bậc1|
|5|2|Lưỡi Dao Sắc Bén|Thoắt Ẩn Thoắt Hiện bậc1|
|10|Giữa|Bước Chân Đạo Tặc|Không|
|15|1|Đâm Lén|Mũi Tên Đoạt Mệnh bậc1|
|15|2|Dao Cường Hoá|Lưỡi Dao Sắc Bén bậc1|
|20|Giữa|Ám Sát|Không|
|25|1|Đòn Thử Thách|Đâm Lén bậc1|
|25|2|Biến Ảnh|Dao Cường Hoá bậc1|
|30|Giữa|Phi Đao Tử Thần|Không|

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
|1|1|Xạ Kích|Không|
|1|2|Bẫy Kẹp|Không|
|5|2|Lùi Chiến Thuật|Bẫy Kẹp bậc1|
|5|1|Tâm Nhãn|Xạ Kích bậc1|
|10|Giữa|Xuyên Giáp|Không|
|15|2|Bẫy Gai|Lùi Chiến Thuật bậc1|
|15|1|Mắt Ưng|Tâm Nhãn bậc1|
|20|Giữa|Mưa Tên|Không|
|25|2|Sinh Tồn Hoang Dã|Bẫy Gai bậc1|
|25|1|Tiễn Phong|Mắt Ưng bậc1|
|30|Giữa|Bão Tiễn|Không|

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
|1|1|Hút Sinh Lực|Không|
|1|2|Huyết Giáp|Không|
|5|1|Xiềng Huyết|Hút Sinh Lực bậc1|
|5|2|Huyết Ước|Huyết Giáp bậc1|
|10|Giữa|Lời Nguyền Bệnh Tật|Không|
|15|1|Thu Hoạch|Xiềng Huyết bậc1|
|15|2|Chuyển Hoá|Huyết Ước bậc1|
|20|Giữa|Nhật Thực|Không|
|25|1|Tinh Thông Hắc Thuật|Thu Hoạch bậc1|
|25|2|Liềm Hư Không|Chuyển Hoá bậc1|
|30|Giữa|Đại Nạn Huyết Nguyệt|Không|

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
|1|1|Hoả Chú|Không|
|1|2|Băng Giáp|Không|
|5|1|Băng Chú|Hoả Chú bậc1|
|5|2|Nội Hoả|Băng Giáp bậc1|
|10|Giữa|Thiên Thạch|Không|
|15|1|Điện Kích|Băng Chú bậc1|
|15|2|Hồ Nước Độc|Nội Hoả bậc1|
|20|Giữa|Hoả Hoàn|Không|
|25|1|Cuồng Phong|Điện Kích bậc1|
|25|2|Thông Khí|Hồ Nước Độc bậc1|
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
