# Nhân vật và kỹ năng · v0.10

Không có nội tại có sẵn. Bộ chỉ số gốc đã cân lại theo vai trò từng class. Có 13 chỉ số chính, thêm nhóm Giảm thương/Hút máu toàn phần; nhóm bổ sung không có giá trị gốc hay tăng trưởng theo cấp. Thiên Kháng và Chiến Thần Quang Phá vẫn cấp Giảm thương khi đã học/dùng, theo xác nhận của người chơi.

Tạo nhân vật hiển thị: Sức mạnh / Nội lực / Giáp; Kháng phép / Máu / Năng lượng; Tốc độ / Chính xác / Né tránh. Tốc độ cố định. Tốc độ và mọi chỉ số thường hiển thị làm tròn xuống; nội bộ giữ số lẻ để tính chính xác. Tỷ lệ hiển thị một chữ số thập phân.

Một điểm tại cấp1, thêm một mỗi cấp, tối đa cấp30. Không học sẵn cả hai kỹ năng cấp1. Mỗi lần + tốn1 điểm, tối đa bậc5; kiểm tra cấp và prerequisite. Các bị động mua bằng điểm áp dụng vĩnh viễn đúng bậc, không tự nhận theo cấp. Chỉ có cây class hiện tại; 11 nút ở cấp1/5/10/15/20/25/30. Chủ động được gắn vào bốn ô riêng, học mới tự gắn ô trống đầu tiên. Không tự lấp lại ô trống khi tải save.

Save trước v10 được hoàn điểm vì cây mới thay đổi toàn bộ. Giữ tên/class/cấp/XP và đồ hợp lệ; reset rank/loadout. Hiện thông báo trong game. Save mới replay các lần học với ngân sách điểm/cấp/prerequisite để chặn dữ liệu không hợp lệ.

## Trang bị

Bảy slot theo phiên bản hiện tại; lọc class và slot, bubble thông tin + Trang bị/Tháo. Món đang mặc đứng đầu, chấm tròn xanh góc phải icon. Số cuối cập nhật trực tiếp khi thay.

| Độ hiếm | Hệ số chính / giá trị | Tăng tối thiểu flat / % | Dòng chỉ số cơ bản | Dòng hiệu ứng đặc biệt |
|---|---:|---:|---:|---:|
| Common, trắng |1.00|0 / 0%|0|0|
| Uncommon, xanh lá |1.10|+1 / +0.1%|1|0|
| Rare, xanh dương |1.15|+1 / +0.1%|2|0|
| Epic, tím |1.21|+2 / +0.2%|2|1|
| Legendary, cam |1.32|+2 / +0.2%|3|1|
| Mythic, đỏ |1.45|+3 / +0.3%|4|1|

Hệ số chỉ số chính từ v0.24.2 lần lượt bằng Common ×1/1.10/1.15/1.21/1.32/1.45; tính trực tiếp từ Common. Mỗi chỉ số chính lấy max(Common × hệ số, Common + mức tăng tối thiểu), làm tròn hai chữ số trong dữ liệu. Flat dùng mức tăng điểm; critChance/critDamage/damageReduction/omniVamp dùng điểm phần trăm. Mức tăng tối thiểu tính trực tiếp từ Common, không cộng dồn qua các bậc. Giá trị trang bị = floor(giá Common × hệ số), giá bán lại = floor(giá trị / 2), không nhân hệ số thêm lần nữa. Shop Arch vẫn chỉ bán Common. Trang bị trong túi hoặc đang mặc được tính lại từ ID khi mở bản mới; dòng phụ và hiệu ứng cố định giữ nguyên.

Epic trở lên luôn có đúng một dòng đặc biệt, bên cạnh số dòng cơ bản. Common/Uncommon/Rare không có dòng đặc biệt. Dòng cơ bản Uncommon dùng cùng khoảng chỉ số với Rare/Epic. Dòng phụ được sinh cố định theo từng món, không reroll khi mở menu; các món đang sở hữu áp dụng ngân sách dòng mới. Các % tăng cùng chỉ số cộng tuyến tính (10%+5%=15%), các điểm % crit/DR/hút máu cộng trực tiếp. Chỉ số gốc cộng chỉ số chính của đồ và bị động đã học, rồi áp dụng tổng %; bảng chỉ hiện kết quả cuối.

Rare/Epic: % chỉ số thông thường5–15, critChance5–15, critDamage10–20. Legendary/Mythic: % thường10–20, critChance10–20, critDamage15–30. Nhanh nhẹn10–20%; hút máu toàn phần2–5%. Dòng đặc biệt2–5% kích hoạt, dùng registry effects.js giống kỹ năng.

Giới hạn kỹ thuật: critChance tối đa100%, Giảm thương tối đa95%. Hút máu toàn phần hồi theo tổng sát thương trừ vào Máu thực của đòn đánh/kỹ năng, một lần mỗi lần dùng. Nếu trúng từ2 mục tiêu khác nhau, lượng hồi bằng33% lượng thông thường; trúng1 mục tiêu (kể cả AoE) vẫn hồi đủ. Làm tròn sau khi cộng tổng, không hồi từ phần khiên hấp thụ hay overkill; Bệnh Tật chặn hồi. Ví dụ10% hút, ba địch mỗi địch mất50 Máu: hồi4; hai địch mất50 Máu mỗi địch: hồi3; một địch mất50 Máu: hồi5. Hồi riêng từ Hút Hồn/Thu Thập Hắc Ám/Đại Nạn Huyết Nguyệt không chịu hệ số này. Không còn dây chuyền mẫu ngoài ITEM có chỉ số Giảm thương.

V0.11 cân lại chỉ số, sát thương, hồi Máu và Khiên theo CLASS_BALANCE.md. Hai cột prerequisite cố định tại cấp1/5/15/25; các cấp10/20/30 tự do, nằm giữa. Save v10 giữ rank hợp lệ, hoàn điểm của rank không đáp ứng nhánh mới. Tốc độ, thông số hiệu ứng và giá/hồi chiêu kỹ năng được giữ.

V0.13.4: xem trước trang bị bằng hover/focus/chọn. Dòng chỉ số giữ giá trị đang áp dụng; bên trái hiện ↑ xanh hoặc ↓ đỏ kèm độ chênh nhỏ hơn. Tính tổng trước/sau bằng cùng bộ tính chỉ số của nhân vật, thay đúng slot và bỏ chỉ số món cũ, không chỉ trừ hai dòng gốc. Không đổi/save trang bị khi so sánh. Không hiện chênh nếu số sau định dạng không đổi; khi equip xong hoặc đóng/chuyển slot thì xóa preview. Chọn món đang mặc không hiện thay đổi.

## Danh mục và túi đồ · v0.15.0

Danh mục mới theo [ITEM.docx](EQUIPMENT_CATALOG.md), có yêu cầu cấp/class và75 mẫu. Nhân vật mới bắt đầu với túi trang bị rỗng; mua Common ở Arch. Bộ sinh sáu độ hiếm và pool phụ được giữ cho hệ thống đồ rơi về sau; shop không bán các độ hiếm khác.

`gearCounts` là số lượng sở hữu, tách khỏi danh mục; một món đang mặc chiếm một đơn vị. Trang bị không thuộc túi, sai class hoặc thiếu cấp không được mặc và không cộng chỉ số. Từ v0.18.15, toàn bộ đồ ngoài ITEM bị xóa khỏi cả túi và ô đang mặc trong save thường và mọi class thử nghiệm, không chuyển đổi hay hoàn tiền. Danh mục chỉ có 75 mẫu ITEM × 6 độ hiếm; không còn bộ sinh hoặc tự cấp đồ mẫu cũ. Các món ITEM đang sở hữu giữ nguyên số lượng, dòng phụ và điều kiện mặc.


V0.24.6: Cường Lực (Fighter) cộng2 Sức mạnh mỗi bậc: +2 / +4 / +6 / +8 / +10, tối đa5 bậc. Giữ điều kiện học, giá1 điểm/bậc và bậc trong save; bảng chỉ số và chiến đấu tự tính lại theo mức mới.


## Đổi class — v0.31.0

- Nút tròn hai mũi tên ở bên trái nút đặt lại kỹ năng. Hộp chọn sáu class dùng giao diện của game, hiển thị class hiện tại, chi phí, số dư và xác nhận.
- Lần đổi thành công đầu tiên của mỗi nhân vật miễn phí; các lần sau mất 10,000 Relz. `classChangeCount` mặc định0 cho save cũ, lưu tăng sau mỗi lần thành công. Hủy, chọn class hiện tại, thiếu tiền hoặc thao tác không hợp lệ không tính lượt/không mất tiền. Đặt lại kỹ năng không khôi phục lượt miễn phí.
- Giữ cấp, XP, danh tính, nhiệm vụ, vị trí thám hiểm và toàn bộ vật phẩm. Xóa ánh xạ trang bị đang mặc; không thay số lượng trong túi vì đồ đang mặc vẫn thuộc kho. Hoàn toàn bộ điểm bằng cách xóa bậc kỹ năng và bốn ô mang theo. Chỉ số và đòn đánh thường chuyển sang class mới; kỹ năng bị động cũ không còn áp dụng.
- Không đổi class giữa giao tranh. Sau khi đổi có thể học và chọn kỹ năng mới; save dùng lại được cả ở bản web và HTML độc lập.

## Hồi Năng lượng

Đầu lượt, đơn vị hồi Năng lượng bằng 100% Nội năng hiệu dụng, tối đa tới khi đầy thanh. Game lưu phần lẻ tới hai chữ số thập phân. Chỉ số và thanh Năng lượng hiển thị theo số nguyên. Thuốc Tiểu linh lộ, Thiết Linh Lộ và Đồng Linh Lộ hồi lần lượt 6–12, 9–18 và 12–24 Năng lượng.

## XP lên cấp

Lv1 cần 100 XP để lên Lv2. Mỗi mốc XP là yêu cầu riêng của cấp hiện tại. Chênh lệch giữa hai mốc bắt đầu ở 45 XP và tăng khi sang nhóm mới gồm 5 cấp. Mức tăng chênh lệch là 9 XP ở Lv6, 10 XP ở Lv11 và Lv16, 11 XP ở Lv21 và Lv26, rồi tiếp tục cộng thêm 1 sau mỗi nhóm 10 cấp.

Các mốc Lv10, Lv20, Lv30, Lv40, Lv50 và Lv59 lần lượt cần 550, 1.240, 2.145, 3.285, 4.680 và 6.176 XP. Công thức dùng chung cho nhân vật và Đồng Hành. Giới hạn cấp là 60. Save giữ cấp và XP đã tích lũy trong cấp hiện tại.
