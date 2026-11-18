# Chính tuyến 4 — Hỗ trợ Hậu tuyến · v0.26.0

Mở tại **Mickey ở Thành Solgaard** sau khi đã nhận thưởng chặng cuối chính tuyến3. Không thêm điều kiện cấp15 cho người chơi; Bolspock yêu cầu Lv12 theo mốc mở khu vực hiện hành. Nhiệm vụ không tự nhận hoặc hiện trong nhật ký trước khi nhận ở NPC. Mười chặng phải nhận và trả tuần tự, phần thưởng mỗi chặng chỉ nhận một lần.

| Chặng | Nhận → Trả | Yêu cầu | Thưởng |
|---|---|---|---|
| 1. Báo cáo giải phóng Irrowa | Mickey → Cedric | Báo cáo kết quả ở Irrowa | 100 XP, 75 Relz |
| 2. Mật báo từ hậu tuyến | Cedric → Ivan | Tới Bolspock nghe tình hình từ Ivan | 100 XP, 75 Relz |
| 3. Thu hồi mật báo tiền tuyến | Ivan → Ivan | Thu5 Mảnh Mật Báo từ Binh Sĩ Nhiễm Độc ở Bolspock | 400 XP, 275 Relz |
| 4. Tìm thuốc cho Ivan | Ivan → Ulricht | Về Solgaard hỏi thuốc cho Ivan | 100 XP, 75 Relz |
| 5. Nấm cho người giữ hậu tuyến | Ulricht → Ulricht | Thu5 Nấm Bào Tử Kì Dị từ Cây Hắc Ám ở Taxorr | 400 XP, 275 Relz |
| 6. Một phương thuốc mạnh hơn | Ulricht → Ulricht | Thu5 Mật Biến Dị từ Chim biến dị ở Bolspock | 450 XP, 300 Relz |
| 7. Thuốc cứu người nơi hậu tuyến | Ulricht → Ivan | Đưa Thuốc Giảm Đau Cực Đại tới Bolspock | 125 XP, 80 Relz |
| 8. Mở đường đưa thương binh về thành | Ivan → Ivan | Hạ5 Cá sấu nhiễm bệnh và5 Dơi quỷ dị ở Taxorr | 450 XP, 200 Relz |
| 9. Cùng Ivan hạ Cá Sấu Chúa | Ivan → Ivan | Cùng Ivan tiêu diệt Krokk ở Taxorr | 600 XP, 425 Relz |
| 10. Báo cáo hậu tuyến an toàn | Ivan → Cedric | Về Solgaard báo cáo với Cedric | 125 XP, 80 Relz |

Tổng thưởng nhiệm vụ: **2.850 XP và1.860 Relz**, chưa tính chiến lợi phẩm/XP từ quái. Chỉ tính thưởng nhiệm vụ, Lv15/0XP thành Lv18/390XP. Khi tính quái và đội hình đi kèm, ước lượng trước triển khai khoảngLv21; kết quả phụ thuộc bãi đánh và vận may rơi vật phẩm.

## Tiến trình và vật phẩm

- Ba chặng thu thập3/5/6 có xác suất65% mỗi đối thủ hợp lệ bị hạ. Chỉ tính đúng loại quái, đúng vùng và sau khi đã nhận chặng đó; chặn số lượng ở5. Không hiển thị tỷ lệ này trong hội thoại, nhật ký hoặc bubble vật phẩm.
- Mật báo và Nấm của chuỗi4 có ID nhiệm vụ riêng; vật phẩm đã thu/trả ở chuỗi1/3 không hoàn thành mục tiêu mới.
- Thuốc Giảm Đau Cực Đại xuất hiện khi nhận chặng7, lưu trong nhóm Nhiệm vụ của Túi đồ và biến mất sau khi giao Ivan. Mật báo/Nấm/Mật cũng biến mất sau khi trả đúng chặng. Không bán, gắn vào ô thuốc hoặc dùng các vật phẩm nhiệm vụ trong trận.
- Chặng8 theo dõi độc lập5 Cá sấu nhiễm bệnh và5 Dơi quỷ dị tại Taxorr; không tính Krokk hoặc Dơi ở Bolspock. Phải nhận chặng trước khi giết, không dùng số giết cũ. Mục tiêu trong giao diện ghi đúng Đầm lầy Taxorr.
- NPC, dấu nhiệm vụ trên map/minimap, nhật ký và hội thoại dùng chung tiến trình. Hội thoại tìm NPC ở mọi khu vực, gồm Ivan tại Bolspock. Lưu/tải giữ số lượng, trạng thái nhận/trả và phần thưởng đã nhận.

## Ivan đồng hành

Ivan chỉ xuất hiện trong arena khi chặng9 **đã nhận, chưa đủ điều kiện trả**, và trận tại Taxorr thực sự có Krokk. Không tham gia bãi thường, boss khác hoặc trước khi nhận nhiệm vụ. Nếu rời/thua khi chưa hạ Krokk, lần thử sau vẫn có Ivan. Người chơi hoặc Ivan hạ Krokk đều được tính; hạ hộ vệ không hoàn thành mục tiêu. Ivan ở lại hết trận hiện tại, nhưng không tham gia trận Krokk tiếp theo khi chặng đã ready/completed, kể cả chưa quay về nhận thưởng.

Ivan dùng chỉ số **Paladin Lv15**, xuất hiện đầy Máu/Năng lượng, tự di chuyển và dùng kỹ năng bằng AI chung của NPC. Mười lăm điểm kỹ năng: Trừng Phạt4, Khiên Thánh4, Khiên Chấn3, Chúc Phúc4. Bộ bốn ô gồm đánh thường, Khiên Chấn, Trừng Phạt, Khiên Thánh; Chúc Phúc cộng Máu vĩnh viễn. Tầm cận chiến1.5m, dùng Action/Bonus Action, Năng lượng, hồi chiêu, D20+Nhanh nhẹn, chỉ số và hiệu ứng giống người chơi. Có thể chọn Ivan xem chỉ số/kỹ năng hoặc dùng hồi phục đồng minh hợp lệ; không điều khiển lượt của anh ấy.

Địch có thể tấn công Ivan; đòn/AoE của đồng minh chỉ nhằm phe đối nghịch. Mở menu rồi quay lại giữ nguyên trận, tài nguyên và trạng thái của Ivan. Ivan không tăng hoặc chia lượng XP/Relz/trang bị của bãi; người chơi gục vẫn kết thúc thua theo cơ chế hiện có. Sau khi trả chặng8, Ivan trên map cũng đứng dậy và có lời chào phù hợp với tình trạng đã hồi phục.

Giữ nguyên xác suất xuất hiện25%, đội hình, chỉ số và chiến lợi phẩm hiện hành của Krokk; không tự sinh boss riêng cho nhiệm vụ. Mickey tiếp tục đồng hành đúng điều kiện chính tuyến3 ở các trận Vargan.
