# Xa Phu và Đá Hồi Thành — v0.42.0

| NPC | Bản đồ | Tọa độ | Cấp yêu cầu |
|---|---|---|---:|
|Xa Phu Thành Solgaard|Thành Solgaard|46.3,14.4|1|
|Xa Phu Biên giới|Tiền đồn Biên giới|28.7,37.3|19|

Mỗi Xa Phu có Mua Bán / Dịch chuyển / Chọn Điểm Hồi Thành và nút thoát. Shop có tab Mua/Bán, bán Đá Hồi Thành50 Relz, mua lại25 Relz theo quy tắc bán nửa giá hiện hành; tab Bán cũng nhận các vật phẩm có giá bán hợp lệ, không bán nhiệm vụ hoặc phần trang bị đang mặc được giữ chỗ.

Dịch chuyển qua Xa Phu tốn50 Relz/lần, kiểm tra cấp bản đồ và số tiền ngay khi thực hiện. Không cần làm nhiệm vụ hoặc kích hoạt Xa Phu đích trước. Nút xám nếu đang ở đúng trạm, thiếu cấp hoặc thiếu tiền; bubble cho biết lý do. Chọn điểm hồi thành miễn phí.

Đá Hồi Thành dùng từ Túi đồ, chỉ ngoài chiến đấu. Mỗi lần dùng mất một viên, không thu thêm Relz. Không gắn vào bốn ô vật phẩm combat. Mặc định về Xa Phu Thành Solgaard; chọn trạm khác lưu theo nhân vật. Nếu điểm chọn không hợp lệ thì chuẩn hóa về Solgaard; nếu điểm hợp lệ nhưng chưa đủ cấp thì không cho dịch chuyển hoặc tiêu hao đá.

Đích đến là một vị trí đi được gần Xa Phu, cách NPC ít nhất0.8m; ưu tiên phía trước NPC. Kiểm tra đích an toàn trước khi trừ tiền/đá. Đi sang bản đồ khác áp dụng cơ chế làm mới khu vực hiện có; hồi trong cùng bản đồ chỉ đổi vị trí. Không tự hoàn nhiệm vụ, cộng XP hoặc thay đổi vật liệu khi dịch chuyển.

Save: `recallCoachId`, `recallStones`; bản lưu cũ mặc định `coach-solgaard` và0 viên. Tọa độ/NPC ở `RemnantWorld.COACHES`; các trạm có trên minimap và giữ nguyên vị trí qua các seed. Hình NPC ở atlas `coach`, hình Đá ở `item-atlas-11` ô0; được đóng gói cả bản thường và HTML độc lập.
