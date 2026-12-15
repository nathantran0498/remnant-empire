# Nhật ký nhiệm vụ

Chọn **Đang làm**, **Có thể nhận** hoặc **Đã hoàn thành**. Trong từng mục, nhiệm vụ được chia theo chính tuyến, phụ tuyến và hằng ngày. Có thể tìm theo tên nhiệm vụ, NPC hoặc khu vực.

Chọn nhiệm vụ để xem mục tiêu, tiến độ, phần thưởng và NPC liên quan. Nút **Xem bản đồ** mở vị trí khi có dữ liệu. Tới gặp NPC để nhận hoặc trả nhiệm vụ.

## Theo dõi trên bản đồ thám hiểm

- Mỗi nhân vật theo dõi tối đa một chính tuyến và một phụ tuyến. Nhiệm vụ hằng ngày dùng chung vị trí với phụ tuyến.
- Khi nhận nhiệm vụ và vị trí tương ứng đang trống, game tự gắn cờ. Bấm cờ để bỏ theo dõi hoặc chọn nhiệm vụ khác cùng loại.
- Nhiệm vụ đã đủ điều kiện trả vẫn có thể được theo dõi cho đến khi nhận thưởng. Khi chưa đủ cấp nhận chính tuyến kế tiếp, bảng theo dõi cho biết cấp yêu cầu, NPC và bản đồ cần đến.

## Lưu tiến trình

Dữ liệu phiên bản 6 lưu lựa chọn ở `profile.quests.tracked` với hai khóa `main` và `side`. Khi tải, game chỉ giữ mã nhiệm vụ đúng loại có trạng thái `active` hoặc `ready`.
