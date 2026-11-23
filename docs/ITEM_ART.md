# Hình vật phẩm v0.28.0

Bộ hình mới dùng vật thể riêng trên nền gradient, không chữ hay họa tiết bối cảnh. Nền thay đổi màu để dễ nhận diện; màu tên và viền vẫn biểu thị độ hiếm của vật phẩm.

## Danh mục

- 75 mẫu trang bị, dùng chung hình cho 450 biến thể độ hiếm và các món chế tạo ngẫu nhiên từ cùng mẫu.
- 25 nguyên liệu: năm loại thô và bốn nhóm hợp thành, mỗi nhóm có năm cấp.
- Hai thuốc tiêu thụ và bảy mẫu vật phẩm nhiệm vụ. Các nhiệm vụ dùng cùng Mảnh Mật Báo/Nấm Bào Tử dùng cùng hình, nhưng giữ ID và tiến trình riêng.
- Thêm hình Relz, Kinh nghiệm và túi đồ dự phòng: tổng cộng 112 ô hình trong bảy atlas WebP 4×4, khoảng 785 KiB cho toàn bộ ảnh vật phẩm.

## Tích hợp

`RemnantItemArt` được khai báo trong `dist/gear-data.js`. Thứ tự `ART_KEYS` cố định để mẫu thêm sau này không làm lệch hình của vật phẩm cũ. Mỗi khóa có nhóm (`gear:`, `material:`, `consumable:`, `quest:`, `reward:`) và ID dữ liệu tương ứng.

Cùng một hình được dùng trong slot đang mặc, danh sách trang bị, bubble, túi đồ, cửa hàng, hợp thành, công thức và xem trước/thành phẩm chế tạo, phần thưởng nhiệm vụ, chiến lợi phẩm và bốn ô thuốc trong arena. Hình là phần trang trí; tên, số lượng và mô tả vẫn được đọc bằng văn bản. Chấm đang mặc, số lượng, cấp nguyên liệu và Action/Bonus Action có lớp hiển thị riêng.

Bản HTML độc lập nhúng toàn bộ atlas. Không thay ID, số lượng, thông số, công thức, giá, tỷ lệ rơi hoặc định dạng save.

## Kiểm tra

- Bao phủ toàn bộ danh mục và alias nhiệm vụ, xác nhận 450 biến thể trang bị cùng mẫu dùng đúng ảnh và mỗi atlas tồn tại trong bản HTML.
- Đi qua các giao diện nhân vật, túi, shop, lò rèn, phần thưởng và thuốc arena với cả bản module và bản HTML.
- Kiểm tra Chromium trên màn hình lớn, màn hình hẹp và khi ngắt mạng sau khi tải bản HTML tự chứa.

## Bổ sung v0.33.0

Thêm hai hình riêng cho Máu Nhiễm Độc và Thịt Chim Biến Dị của chính tuyến5 vào hai ô đầu atlas08. Giữ nguyên vị trí112 hình cũ; tổng114 hình được dùng trên tám atlas. Bubble vật phẩm mới dùng cùng bố cục với vật phẩm nhiệm vụ hiện có, không lộ xác suất rơi. Các ô còn lại của atlas08 chưa gắn vào vật phẩm.


## Bổ sung v0.34.0

Thêm bốn thuốc Thiết Hoàn Đan, Thiết Linh Lộ, Đồng Hoàn Đan, Đồng Linh Lộ ở hàng đầu atlas09. Giữ nguyên114 hình cũ; tổng118 hình được dùng trên chín atlas. Bình thuốc đỏ/xanh có viền kim loại sắt/đồng, cùng phong cách vật thể đơn giản trên nền gradient.


## Lv1–60 · v0.52.0

Thêm 53 hình riêng: 51 mẫu mới và hai dây chuyền Lv30 đổi tên. Dùng atlas12–15 WebP 4×4; giữ tọa độ mọi hình cũ trừ hai dây chuyền được thay có chủ đích. Manifest `LEVEL60_GEAR_ART.json` ghi chính xác item, atlas, ô và cờ hình cao cấp từ Lv40. Catalog có126 mẫu/756 biến thể; mọi giao diện dùng chung `RemnantItemArt`.
