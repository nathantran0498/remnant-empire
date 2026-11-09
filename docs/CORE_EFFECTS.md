# Hiệu ứng core — Remnant of the Empire

Nguồn chuẩn được lưu trong `dist/progression.js`, registry `RemnantProgression.CORE_EFFECTS`. Kỹ năng dùng `status: {coreEffect: "freeze", turns: 1}` hoặc `trapStatus` tương tự; trang bị dùng `special: {effect: "freeze", chance: 3}`. Các kỹ năng Thiêu Đốt và Chảy Máu hiện đã dùng chung registry này.

Dòng đặc biệt có xác suất 2–5% mỗi lần đủ điều kiện và **tính chung** vào giới hạn dòng thêm của độ hiếm. Mỗi món tối đa một dòng đặc biệt; Common/Uncommon không có dòng thêm. Giảm Giáp và giảm Kháng phép là hai biến thể của cùng nhóm, mỗi biến thể chiếm một dòng.

| ID | Hiệu ứng | Kích hoạt | Nội dung |
|---|---|---|---|
| freeze | Đóng Băng | Khi đánh trúng | Không thể di chuyển, dùng Action hoặc Bonus Action trong 1 lượt của người gây hiệu ứng. |
| poison | Trúng Độc | Khi đánh trúng | Đầu lượt nạn nhân nhận sát thương phép bằng 4% Máu tối đa, chịu Kháng phép và Giảm thương. |
| bleed | Chảy Máu | Khi đánh trúng | Đầu lượt nạn nhân nhận sát thương vật lý bằng 4% Máu tối đa, chịu Giáp và Giảm thương. |
| burn | Thiêu Đốt | Khi đánh trúng | Đầu lượt nạn nhân mất 1% Máu tối đa; bỏ qua Giáp và Kháng phép, vẫn chịu Giảm thương. |
| armorBreak | Ăn Mòn Giáp | Khi đánh trúng | Giảm 10% Giáp của mục tiêu trong 1 lượt của người gây hiệu ứng. |
| resistBreak | Ăn Mòn Kháng Phép | Khi đánh trúng | Giảm 10% Kháng phép của mục tiêu trong 1 lượt của người gây hiệu ứng. |
| reflect | Phản Chấn | Khi bị đánh trúng | Khi bị đánh trúng, phản 15% sát thương thực mất Máu, giữ loại sát thương; không kích hoạt phản chấn tiếp. |
| silence | Câm Lặng | Khi đánh trúng | Không thể dùng kỹ năng chủ động ngoài đánh thường trong 1 lượt của người gây hiệu ứng; vẫn di chuyển và dùng vật phẩm. |
| disease | Bệnh Tật | Khi đánh trúng | Không thể hồi máu hoặc nhận hồi máu, bao gồm hút máu, trong 1 lượt của người gây hiệu ứng. |
| energyRestore | Hồi Năng Lượng | Khi đánh trúng | Hồi ngay 10% Năng lượng đang thiếu khi đánh trúng. |

## Đồng hồ thời lượng và thời điểm tick

- Hiệu ứng thời hạn lưu `sourceId`, `sourceName`, `lastSourceTurn`, `turns`. Không trừ ngay khi áp dụng. Trừ 1 ở đầu lượt kế tiếp của người gây hiệu ứng, theo yêu cầu chung; không trừ cuối lượt nạn nhân.
- Trúng Độc, Chảy Máu, Thiêu Đốt có `tickOn: targetStart`: gây sát thương ở đầu lượt nạn nhân khi trạng thái còn hiệu lực. Đây là đồng hồ tick riêng, không thay đổi đồng hồ thời lượng theo người tạo. Hiệu ứng được áp sau đầu lượt nạn nhân không gây DOT ngược về đầu lượt đã qua.
- Dòng đặc biệt trang bị có thời lượng 1 lượt nguồn. Kỹ năng có thể khai báo thời lượng riêng nhưng dùng cùng tác dụng core; Lửa của Wizard và Bẫy gai của Ranger hiện kéo dài 2 lượt nguồn.
- Áp lại cùng loại làm mới thời lượng/nguồn, không cộng dồn vô hạn. Phá giáp của kỹ năng và ăn mòn giáp dùng mức giảm mạnh nhất, không nhân giảm nhiều lần.
- Hồi phục định kỳ của Fighter và lời nguyền riêng của Warlock vẫn tick ở đầu lượt người tạo; chúng không phải DOT theo % Máu trong registry này.

## Quy ước triển khai

- Đóng Băng bỏ cả di chuyển và thao tác như Choáng. Khi kích hoạt từ bẫy giữa đường đi, dừng chuyển động và chặn phần tấn công còn lại của địch.
- Câm Lặng chặn kỹ năng chủ động, vẫn cho phép đánh thường, di chuyển và dùng vật phẩm.
- Bệnh Tật chặn chữa trực tiếp, hồi phục định kỳ, hút máu class và hút máu toàn phần.
- Phản Chấn dựa trên Máu thực mất, tách lại vật lý/phép của đòn vừa nhận; sát thương phản lại chịu phòng thủ của người tấn công. Không phản tiếp, không kích hoạt dòng đánh trúng hoặc hút máu, tránh vòng lặp.
- Thiêu Đốt chưa được chỉ định loại sát thương trong yêu cầu; bản thử dùng sát thương bỏ qua Giáp/Kháng phép, vẫn chịu Giảm thương và khiên. Có thể điều chỉnh tập trung tại registry/engine.
- Hồi Năng Lượng tính đúng 10% phần đang thiếu, có thể hồi số lẻ; không vượt tối đa.
- Đòn né không kích hoạt dòng đánh trúng. Mỗi món tự kiểm tra xác suất, mỗi mục tiêu AOE kiểm tra riêng. DOT và phản sát thương không kích hoạt thêm dòng đánh trúng.
- Các lần sát thương được làm tròn xuống, tối thiểu 1 nếu gây sát thương; không hiển thị sát thương 0.
