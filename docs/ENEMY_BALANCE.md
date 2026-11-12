# Quái và miniboss · v0.20.1

Giữ nguyên chỉ số nhân vật, bậc kỹ năng, mốc XP và trang bị Common từ ITEM. Quái thường đơn lẻ là mức cơ bản; nhóm đông và miniboss tạo độ khó. Rừng vẫn sinh quái cố định Lv1–5, không tự tăng theo cấp người chơi. Đấu trường mẫu dùng cùng đường tăng trưởng vai trò ở cấp thực của người chơi, tới30, thay cho bảng Chính xác quá cao trước đây.

## Vai trò và chỉ số

| Loại Lv5, đứng một mình | Máu | Sức mạnh / Nội lực | Giáp / Kháng phép | Chính xác / Né tránh | Di chuyển |
|---|---:|---|---|---|---:|
| Sói |60|18.4 /1|10.6 /8.2|22.6 /13.8|6m|
| Cướp rừng |74|21.2 /1|15.8 /9.4|24.6 /8.8|5m|
| Cung thủ |53|19.8 /1|8.2 /11|27.6 /15.8|5m|
| Pháp sư |59|1 /22.6|6.6 /16|25.6 /7.8|4.5m|
| Vargan, miniboss |200|26 /1|20 /16|30 /14|6.5m|

Sói áp sát nhanh, chảy máu và làm chậm; cướp có giáp tốt, choáng ngắn; cung thủ nhanh nhẹn, bắn nhắm và cản bước; pháp sư có kháng phép, thiêu đốt và khiên. Accuracy thay78+ bằng19–24 ở Lv1, tăng0.9/cấp; Né tránh tăng0.45/cấp. Máu có phần tăng tuyến tính riêng từng loài và0.15×(cấp−1)² để theo kịp kỹ năng cấp cao; sức công/phòng thủ có tăng nhỏ mỗi5 cấp. Nhóm2 sử dụng88% Máu/sát thương gốc mỗi đơn vị; nhóm3 dùng78%, giữ chỉ số đối kháng và vai trò. Miniboss không nhận giảm theo nhóm.

Tầm cận chiến1m; cung thường4.5m, bắn nhắm5m, cản bước4m; phép thường4m, lửa4.5m, xung phép4m/R1.1m. Tầm, tooltip, di chuyển AI và sát thương đều lấy từ cùng dữ liệu. Mỗi NPC vẫn có4 kỹ năng và dùng Action/Bonus, năng lượng, hồi năng lượng và hồi chiêu thật.

## Vargan — Nanh Vương Irrowa

Mỗi seed rừng mới có một lần roll25%, tối đa1 miniboss; dùng roll riêng để giữ nguyên vị trí/số lượng quái thường và tài nguyên. Cùng seed luôn cho cùng kết quả, tải lại không reroll; đi khu khác rồi quay lại mới làm mới lượt thám hiểm. Seed0 của bản đồ legacy giữ layout cũ đến lần làm mới tiếp theo. Vị trí boss không chồng tài nguyên và được dọn cây sát chân để đến được.

Vargan Lv5 xuất hiện một mình: Nanh Xé Giáp1m, Gầm Chấn Động2m/R1.3m, Cuồng Săn tăng đòn tiếp theo và phòng thủ ngắn. Có rank `miniboss`, không bị ngưỡng kết liễu Rogue xử lý như quái thường. Map/minimap có nhận diện riêng, popup trước trận báo loại trận, thưởng XP và loot.

Thắng nhận54XP =24×2.25,17 Relz theo công thức Relz hiện tại, và đúng1 trang bị. Chọn độ hiếm: Uncommon75%, Rare20%, Epic5%; sau đó chọn đều trong các mẫu ITEM Lv1–5 thuộc mọi class. Danh mục hiện chỉ có mốc1/5 trong khoảng này, không tạo thêm đồ ngoài ITEM hoặc trang sức yêu cầuLv10+. Đồ vào túi, có thể là đồ class khác, không tự mặc. Kết quả trận có icon và bubble đầy đủ.

Thua/rời trận không có thưởng; nhóm đã thắng bị xóa trên map, không thể nhận lại XP/đồ bằng tải lại, mở menu hoặc đánh lại arena. Phần thưởng đánh dấu cùng tiến trình trận và lưu vào profile thường/thử nghiệm tương ứng.

## Kiểm tra cân bằng

Chạy `node scripts/simulate-enemy-balance.mjs` để kiểm tra lại. Đối chiếu6 class ở Lv1/5/15/30 với Common đúng cấp và build kỹ năng tự phân bổ và tối đa4 chiêu chủ động; mô phỏng100 seed mỗi cặp, thứ tự lượt rollD20 + Nhanh nhẹn một lần đầu trận, không thuốc, không di chuyển/địa hình/bẫy, đứng áp sát. Đây là phép đo tham khảo giới hạn, không phải tỷ lệ thắng trong game thực. Đối thủ thường đơn lẻ hầu hết được cả6 class vượt qua; boss Lv5 có kết quả Fighter100%, Paladin100%, Rogue81%, Ranger52%, Warlock88%, Wizard45%. Chênh lệch phù hợp vai trò đấu sĩ/đỡ đòn so với class cần khoảng cách, khống chế, bẫy và thuốc. Các cuộc đánh nhóm cần kiểm tra thêm qua trải nghiệm thực tế.

Kiểm thử tự động kiểm tra đường tăng trưởng, hit chance, burst không one-shot, tầm skill, mana/CD, phân bố spawn1000 seed, đường tới boss, trọng số loot và pool item, rank miễn kết liễu, trận thắng/thua thật, lưu thưởng và chặn nhận trùng. GitHub-only; không triển khai Sites.
