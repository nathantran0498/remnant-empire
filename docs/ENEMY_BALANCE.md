# Quái và miniboss · v0.22.2

Giữ nguyên chỉ số nhân vật, bậc kỹ năng, mốc XP và trang bị Common từ ITEM. Quái thường đơn lẻ là mức cơ bản; nhóm đông và miniboss tạo độ khó. Rừng vẫn sinh quái cố định Lv1–5, không tự tăng theo cấp người chơi. Đấu trường mẫu dùng cùng đường tăng trưởng vai trò ở cấp thực của người chơi, tới30, thay cho bảng Chính xác quá cao trước đây.

## Vai trò và chỉ số

| Loại Lv5, đứng một mình | Máu | Sức mạnh / Nội lực | Giáp / Kháng phép | Chính xác / Né tránh | Di chuyển |
|---|---:|---|---|---|---:|
| Sói |60|18.4 /1|10.6 /8.2|22.6 /13.8|6m|
| Cướp rừng |74|21.2 /1|15.8 /9.4|24.6 /8.8|5m|
| Cung thủ |53|19.8 /1|8.2 /11|27.6 /15.8|5m|
| Pháp sư |59|1 /22.6|6.6 /16|25.6 /7.8|4.5m|
| Vargan, miniboss |300|50.6 /1|29.15 /22.55|30 /14|6.5m|

Sói áp sát nhanh, chảy máu và làm chậm; cướp có giáp tốt, choáng ngắn; cung thủ nhanh nhẹn, bắn nhắm và cản bước; pháp sư có kháng phép, thiêu đốt và khiên. Accuracy thay78+ bằng19–24 ở Lv1, tăng0.9/cấp; Né tránh tăng0.45/cấp. Máu có phần tăng tuyến tính riêng từng loài và0.15×(cấp−1)² để theo kịp kỹ năng cấp cao; sức công/phòng thủ có tăng nhỏ mỗi5 cấp. Nhóm2 sử dụng88% Máu/sát thương gốc mỗi đơn vị; nhóm3 dùng78%, giữ chỉ số đối kháng và vai trò. Miniboss và hai hộ vệ của nó không nhận giảm theo nhóm; nhóm quái thường khác giữ quy tắc cũ.

Tầm cận chiến1.5m; cung thường4.5m, bắn nhắm5m, cản bước4m; phép thường4m, lửa4.5m, xung phép4m/R1.1m. Tầm, tooltip, di chuyển AI và sát thương đều lấy từ cùng dữ liệu. Mỗi NPC vẫn có4 kỹ năng và dùng Action/Bonus, năng lượng, hồi năng lượng và hồi chiêu thật.

## Vargan — Nanh Vương Irrowa

Mỗi seed rừng mới có một lần roll25%, tối đa1 miniboss; dùng roll riêng để giữ nguyên vị trí/số lượng quái thường và tài nguyên. Cùng seed luôn cho cùng kết quả, tải lại không reroll; đi khu khác rồi quay lại mới làm mới lượt thám hiểm. Seed0 của bản đồ legacy giữ layout cũ đến lần làm mới tiếp theo. Vị trí boss không chồng tài nguyên và được dọn cây sát chân để đến được.

Vargan Lv5 đi cùng2 Sói Irrowa Lv5, giữ đủ60 Máu và18.4 Sức mạnh mỗi hộ vệ. Máu Vargan bằng5 lần Sói Lv5 đơn lẻ; Sức mạnh, Giáp và Kháng phép bằng2.75 lần; lấy trực tiếp từ cùng hàm chỉ số, giữ tầm/di chuyển/Chính xác/Né tránh/Nhanh nhẹn/năng lượng riêng. Bộ kỹ năng: Nanh Xé Giáp1.5m, Gầm Chấn Động2m/R1.3m, Cuồng Săn tăng đòn tiếp theo và phòng thủ ngắn. Có rank `miniboss`, không bị ngưỡng kết liễu Rogue xử lý như quái thường. Map/minimap có nhận diện riêng, popup trước trận báo loại trận, thưởng XP và loot.

Thắng toàn nhóm nhận102XP =54 từ miniboss (24×2.25) +24×2 từ hai hộ vệ,51 Relz theo công thức Relz hiện tại, và ngẫu nhiên1–3 trang bị từ miniboss (mỗi số lượng có xác suất1/3, hộ vệ không tạo thêm lượt rơi trang bị). Chưa thắng cả nhóm thì chưa có thưởng chiến thắng. Mỗi món chọn độ hiếm độc lập: Uncommon75%, Rare20%, Epic5%; sau đó chọn đều trong các mẫu ITEM Lv1–5 thuộc mọi class. Danh mục hiện chỉ có mốc1/5 trong khoảng này, không tạo thêm đồ ngoài ITEM hoặc trang sức yêu cầuLv10+. Đồ vào túi, có thể là đồ class khác, không tự mặc; các lượt rơi có thể trùng và được cộng đủ số lượng. Kết quả trận có icon và bubble đầy đủ.

Thua/rời trận không có thưởng; nhóm đã thắng bị xóa trên map, không thể nhận lại XP/đồ bằng tải lại, mở menu hoặc đánh lại arena. Phần thưởng đánh dấu cùng tiến trình trận và lưu vào profile thường/thử nghiệm tương ứng.

## Kiểm tra cân bằng

Chạy `node scripts/simulate-enemy-balance.mjs` để kiểm tra lại. Đối chiếu6 class ở Lv1/5/15/30 với Common đúng cấp và build kỹ năng tự phân bổ và tối đa4 chiêu chủ động; mô phỏng100 seed mỗi cặp, thứ tự lượt rollD20 + Nhanh nhẹn một lần đầu trận, không thuốc, không di chuyển/địa hình/bẫy, đứng áp sát. Đây là phép đo tham khảo giới hạn, không phải tỷ lệ thắng trong game thực. Đối thủ thường đơn lẻ hầu hết được cả6 class vượt qua. Cột alpha chỉ đo đấu tay đôi với miniboss, không bao gồm hai hộ vệ và không đại diện cho cả nhóm Vargan hiện tại. Các cuộc đánh nhóm cần kiểm tra thêm qua trải nghiệm thực tế.

Kiểm thử tự động kiểm tra đường tăng trưởng, hit chance, burst không one-shot, tầm skill, mana/CD, phân bố spawn1000 seed, đường tới boss, trọng số loot và pool item, rank miễn kết liễu, trận thắng/thua thật, lưu thưởng và chặn nhận trùng. GitHub-only; không triển khai Sites.


## Đầm lầy Taxorr Lv6–11

Thêm vào SOLGAARD sau Rừng Irrawa. Dơi ưu tiên cơ động/hút máu; cá sấu trâu, độc và Bệnh Tật; lâm tặc dùng rìu, Chảy Máu/Choáng; cây hắc ám dùng phép tầm4m, Bất Động/bào tử và khiên. Mỗi loại có4 chiêu, dùng mana, Action/Bonus và hồi chiêu bình thường. Quái thường trong nhóm vẫn dùng mức88%/78% Máu và sát thương gốc.

Krokk Lv10 lấy Cá sấu nhiễm bệnh Lv10 đơn lẻ làm mốc: Máu5×, Sức mạnh/Giáp/Kháng phép2.75×, giữ chỉ số phụ riêng. Spawn25% mỗi lần tạo map, hai hộ vệ cá sấu Lv10 đủ chỉ số. Cả nhóm153 XP và96 Relz;1–3 trang bị, độ hiếm75/20/5 như Vargan nhưng giới hạn yêu cầuLv6–10 (các mốc đúng file ITEM). Chưa thắng cả ba thì chưa nhận thưởng.

Cả bản đồ và2 arena có cỏ chuyển xanh tươi sang xanh thẫm, gỗ chết, cành khô, vết loang tím; chỉ Gỗ và Đá, mỗi điểm1–3. Save cũ giữ Irrawa và mở thêm Taxorr. Gỗ và Đá ở Taxorr là cùng loại với Irrawa, cộng chung cùng số lượng trong túi. Tài nguyên/địch đã xử lý chỉ thuộc địa điểm hiện tại, không áp dụng nhầm sang map khác; nguyên liệu vẫn cộng chung vào túi.


## Quy tắc bãi thú · v0.22.2

Bãi thường có đại diện là Sói, Cá sấu hoặc Dơi luôn có3 cá thể cùng loại, cùng cấp với đại diện. Chuẩn hóa ở dữ liệu chung trước khi tính XP: popup, marker, arena và phần thưởng cùng dùng một đội hình. Ví dụ bãi Sói Lv1 có3 Sói,24 Máu mỗi con theo hệ số nhóm78%, tổng36XP/15Relz. Cá sấu Lv6 có3 cá sấu, không kèm Dơi. Bãi Dơi Lv6 có3 Dơi.

Các nhóm có đại diện Cướp/Lâm tặc/Cây hắc ám/Pháp sư vẫn giữ phối hợp cũ. Vargan và Krokk là miniboss, tiếp tục đội hình1 thủ lĩnh +2 hộ vệ đã quy định, không sinh3 miniboss. Save đã hạ bãi giữ trạng thái; bãi chưa hạ nhận đội hình mới khi tải bản cập nhật.
