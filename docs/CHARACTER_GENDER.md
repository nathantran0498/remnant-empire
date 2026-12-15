# Chọn giới tính và hình class

Màn hình tạo nhân vật có hai nút Nam/Nữ phía trên danh sách class. Đổi lựa chọn cập nhật tức thì6 chân dung trong danh sách và chân dung lớn của class đang chọn; giữ class, tên và các trường đang nhập. Mỗi chân dung có tỷ lệ4:3, cận từ ngực trở lên, bối cảnh riêng phù hợp class.

`profile.gender` nhận `male` hoặc `female`. Save cũ/chưa hợp lệ mặc định `male`. Giới tính chỉ đổi tạo hình, không đổi chỉ số, kỹ năng, điều kiện trang bị hoặc điểm kỹ năng. Tạo nhân vật mới, tiếp tục, lên cấp, đổi class và chế độ thử nghiệm giữ đúng giá trị. Server thử nghiệm vẫn lưu theo class như trước; lựa chọn giới tính mới áp dụng khi vào build đó, giữ các điểm/kỹ năng đã thử. Không tự sửa giới tính save thường khi chọn trong màn hình tạo nhân vật nhưng chưa xác nhận bắt đầu lại.

## Hình ảnh

- `assets/actor-portraits.webp` chứa 12 chân dung của 6 class, chia theo giới tính.
- Mỗi class dùng bộ ảnh riêng theo giới tính, hướng nhìn và động tác. Bản đồ thám hiểm, chiến đấu và giao diện toàn thân cùng lấy tư thế đứng từ bộ ảnh này. NPC dùng mẫu nhân vật cũng lấy tư thế tương ứng.
- Quỷ Cẩu dùng hai hướng nhìn trong `assets/actor-samaira.webp`. Hình đại diện riêng được giữ cho thanh lượt.
