# Chọn giới tính và hình class · v0.44.0

Màn hình tạo nhân vật có hai nút Nam/Nữ phía trên danh sách class. Đổi lựa chọn cập nhật tức thì6 chân dung trong danh sách và chân dung lớn của class đang chọn; giữ class, tên và các trường đang nhập. Mỗi chân dung có tỷ lệ4:3, cận từ ngực trở lên, bối cảnh riêng phù hợp class.

`profile.gender` nhận `male` hoặc `female`. Save cũ/chưa hợp lệ mặc định `male`. Giới tính chỉ đổi tạo hình, không đổi chỉ số, kỹ năng, điều kiện trang bị hoặc điểm kỹ năng. Tạo nhân vật mới, tiếp tục, lên cấp, đổi class và chế độ thử nghiệm giữ đúng giá trị. Server thử nghiệm vẫn lưu theo class như trước; lựa chọn giới tính mới áp dụng khi vào build đó, giữ các điểm/kỹ năng đã thử. Không tự sửa giới tính save thường khi chọn trong màn hình tạo nhân vật nhưng chưa xác nhận bắt đầu lại.

## Hình ảnh

- `assets/actor-portraits.webp`:12 chân dung,3 cột×4 hàng. Hai hàng đầu là nam, hai hàng sau nữ; mỗi giới theo thứ tự Fighter,Paladin,Rogue,Ranger,Warlock,Wizard. Mỗi ô4:3.
- `assets/actor-female.webp`:6 hàng class×4 tư thế trước (đứng, bước trái, bước phải, đánh/niệm phép).
- `assets/actor-femalerear.webp`:cùng24 tư thế theo góc sau.
- Hai sheet sprite có nền alpha, metadata ô/crop trong `actor-atlas.json` và `actors.js`. Tổng số frame actor250;48 frame nữ mới. Bộ nam và NPC/Đồng Hành giữ sprite đã có.
- Sprite nữ được dùng trên map thám hiểm, mô hình trong trang Nhân vật và combat, gồm hướng đi, tư thế niệm/đánh và các hiệu ứng hiện có. Portrait mới dùng trong màn hình tạo nhân vật và các avatar của người chơi.
- HTML độc lập nhúng cả ba hình mới để chạy offline.
