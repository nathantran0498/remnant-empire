# Tiền đồn Biên giới — v0.32.0

Thuộc SOLGAARD, kích thước96×52m, mở ở Lv19. Cổng từ Bolspock tại62.8,8.7 nối tới cổng trong khu trại tại8,45; có đường về hai chiều và dấu trên M. Đến cổng sẽ đặt nhân vật ở vị trí đi được gần cổng đối ứng. Giữ tiến trình/túi khi sang vùng, làm mới quái và tài nguyên theo mỗi lượt thám hiểm như các map khác.

Tường trại chạy chéo theo `x=24+0.7y`, có cổng đi bộ giữa map tại42.2,26. Phía trong có lán trại, lán cứu thương, nhà canh gác gạch cũ và đường đá ra cổng; phía ngoài có xe tiếp tế gãy, bánh xe, cây khô, hố nổ, lửa/khói, bao lương rách và thùng phuy. Tường, nhà, cây, xe và thùng có footprint va chạm. Bánh xe và mảnh vụn nhỏ trang trí mặt đất. Điểm xuất hiện quái nằm ngoài tường, các lối vào và tài nguyên giữ khoảng trống.

Mỗi lần tạo map có10 bãi, trong đó miniboss có25% thay một bãi. Các đội hình được giữ khi tiếp tục save và đổi vị trí khi thám hiểm lại. Bãi Báo Đốm luôn đúng3 con Báo Đốm, không trộn loại khác.

| Đối thủ | Cấp trên map | Đặc trưng |
|---|---|---|
| Đạo Tặc Biên giới |18–22|Ảnh Bộ Đột Kích dịch chuyển áp sát tối đa4.5m; Dao Găm Phá Giáp có45% giảm20% Giáp trong2 lượt.|
| Bộ Binh Biên giới |20–24|Trảm Kích Đẩy Lùi cận chiến1.5m,55% đẩy1.5m; Hoành Kiếm có vùng tác động.|
| Xạ Binh Biên giới |19–21|Tên Xuyên Giáp5m bỏ qua12% Giáp; Tên Gai Rách Thịt4.5m có50% gây Vết Thương Hở, giảm30% hồi Máu nhận vào trong2 lượt.|
| Báo Đốm hoang |22–25|Cắn chảy máu45% trong2 lượt; vồ áp sát3.5m. Mỗi con75% rơi2–4 Da thô.|
| Đại Hùng Quái |25|Nhảy vồ tối đa4m có50% Choáng1 lượt, chấn hống và tự tăng phòng thủ. Đi cùng2 Tiểu Hùng Quái Lv25 đầy đủ sức mạnh.|
| Tiểu Hùng Quái |25|Vuốt gây Chảy Máu, húc đẩy lùi và tăng phòng thủ.|

Từ v0.51.4, Đại Hùng Quái dùng chỉ số cuối cùng theo [bảng miniboss](MINIBOSS_STATS.md):965 Máu,110 Sức mạnh,70 Giáp,38 Kháng phép; không nhân hệ số Tiểu Hùng Quái. XP riêng của boss2.25 lần quái cùng cấp, tổng nhóm255XP. Miniboss rơi2–4 trang bị Uncommon–Legendary, bậc gần nhất không vượtLv25 của từng loại; hộ vệ roll trang bị như quái thường. Xem [cơ chế rơi trang bị](EQUIPMENT_DROPS.md). Mỗi Hùng Quái roll độc lập80% rơi2–5 Da thô; không chia một lần roll cho cả đội.

Quái dùng Action/Bonus Action, Năng lượng, hồi chiêu và tỉ lệ trúng/roll hiệu ứng chung. Dịch chuyển/nhảy thực sự đổi vị trí đến ô trống sát mục tiêu trước khi đánh, không tiêu quãng đường di chuyển; kỹ năng không tự vượt giới hạn năng lượng. Nhảy có độ cao, tư thế tấn công và bóng tại mặt đất. Vết Thương Hở dùng định nghĩa hiệu ứng chung, tooltip chung, thời lượng theo nguồn; cộng với giảm hồi Máu Tê Cóng, tổng giảm tối đa100%, không giảm Khiên Ảo. Các hiệu ứng có “khi trúng” chỉ roll sau đòn trúng.

Hai arena ngẫu nhiên: Đoàn xe tiếp tế vỡ nát, Vành đai hố pháo. Có24 tư thế nhân vật mới,24 hình kỹ năng và12 prop, dùng chung giữa thám hiểm, chân dung, combat và minimap. Ảnh nhúng trong HTML độc lập.

## Tài nguyên theo vùng

| Vùng | Gỗ | Đá | Đồng |
|---|---|---|---|
|Irrawa|16–22|5–9|2–4|
|Taxorr|6–10|16–22|35% lượt thám hiểm có1–2 mỏ|
|Bolspock|8–12|bằng đúng số Gỗ|không có|
|Tiền đồn|3–5|3–5|1–2|

Các con số là số điểm thu thập trên map có seed. Mỗi điểm vẫn cho1–3 cùng loại vật liệu dùng chung trong túi. Không tạo loại “gỗ/đá riêng của map”. Save cũ giữ lượng vật liệu đã có. Các layout nền seed0 cũng tuân theo ưu tiên tương ứng. Thu thập một điểm chỉ nhận một lần trong lượt thám hiểm.

Hồi Năng lượng được hiệu chỉnh cùng bản này:33% Nội năng thực tế, làm tròn2 chữ số thập phân;10 Nội năng hồi3.30 đầu lượt. Nội năng hiển thị vẫn là chỉ số dương như trước.
