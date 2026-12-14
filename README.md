# Remnant of the Empire — Đế Chế Hoang Tàn

Game RPG chiến thuật theo lượt · **v1.0.0 Alpha**

## Chơi trên web

[Mở game](https://nathantran0498.github.io/remnant-empire/) và chọn **Tạo nhân vật bằng email**. Xác nhận email rồi chọn **Đăng nhập**. Mỗi tài khoản có một nhân vật và tự động lưu tiến trình. Khi chuyển máy, hãy đợi thông báo **Đã lưu trực tuyến** rồi đăng nhập trên máy mới.

Nếu tài khoản chưa có nhân vật, bạn có thể sao chép nhân vật thường đang lưu trong trình duyệt hoặc tạo nhân vật mới. Bản trên máy được giữ riêng. Nhân vật thử nghiệm chỉ chơi trên máy. Sau khi đóng hoặc tải lại trang, hãy đăng nhập lại để chơi nhân vật trực tuyến.

## Chơi ngoại tuyến

1. Trên GitHub, chọn **Code → Download ZIP** rồi giải nén.
2. Giữ nguyên thư mục `assets` nằm cạnh `ROTE.html`, rồi mở file HTML bằng trình duyệt để chơi trực tiếp. [ROTE.html](dist/ROTE.html)
3. Chọn **Vào Server Thử nghiệm** và nhập mật khẩu để chọn class và cấp. Bạn vẫn có thể tiếp tục bản lưu cũ trên máy. Để tạo nhân vật thường, hãy đăng nhập bằng email trên web.
4. Trong game, chọn **Tải save nhân vật** để lưu file JSON. Trên màn hình chính, chọn **Tải save lên**, kiểm tra thông tin nhân vật rồi bấm **Bắt đầu chơi** để tiếp tục từ file đó.

Icon hiển thị trên tab trình duyệt. File `dist/assets/rote-icon.ico` có thể dùng làm icon cho shortcut Windows.

## Tính năng chính

- **Nhân vật và kỹ năng:** sáu class, lựa chọn giới tính, phát triển đến Lv105 và cây kỹ năng riêng cho từng class; mỗi bậc nâng thêm yêu cầu cao hơn 1 cấp.
- **Chiến đấu chiến thuật theo lượt:** di chuyển, chọn mục tiêu, kỹ năng diện rộng, Action, Bonus Action và hiệu ứng trạng thái; AI lựa chọn kỹ năng và vị trí theo tình huống.
- **Thám hiểm và nhiệm vụ:** các vùng ngoài trời, Thủy động và ba tầng Nhà Máy Bỏ Hoang nối bằng cổng dịch chuyển, mười một tuyến nhiệm vụ chính, nhiệm vụ phụ và tuần hoàn, miniboss hồi sinh và phụ bản Cổ Mộ Lòng Hồ.
- **Đồng Hành:** mở khóa, huấn luyện, nâng kỹ năng và trang bị; mang một Đồng Hành vào đội và trực tiếp điều khiển trong combat.
- **Trang bị và chế biến:** thu thập nguyên liệu, chế tạo, phân giải, cường hóa đến +12, chuyển dịch và trao đổi bộ trấn phái; nấu ăn và chế thuốc tại các NPC chuyên trách.
- **Đấu trường xếp hạng từ Lv30:** ba trận phân hạng đầu mùa, đối thủ mô phỏng cùng Đồng Hành, đặt cọc Relz và mười hạng đấu.

## Đấu trường mùa giải

Đấu trường mở ở Lv30. Mùa 1 diễn ra từ 14/12/2026 đến hết 14/01/2027 theo giờ Việt Nam. Các mùa sau dài 30 ngày. Hoàn thành 3 trận phân hạng để được xếp hạng. Xem vị trí, điểm, số trận và tỉ lệ thắng trong **Lịch sử giải đấu**.

AI điều khiển đội hình từ lần đấu gần nhất của người chơi khác hoặc điều khiển bot. Chỉ người chủ động ghép trận thay đổi điểm. Bot lấp chỗ trống của Top 50 và có nhãn BOT. Server thử nghiệm không ghi điểm vào bảng chung.

### Kích hoạt trên Supabase

Với dự án đã có bảng `rote_saves`, chạy [arena.sql](supabase/arena.sql) trong SQL Editor. Với dự án mới, chạy [setup.sql](supabase/setup.sql) trước. Có thể chạy lại arena.sql mà không xóa điểm. Mốc mùa tính trực tiếp bằng giờ PostgreSQL, không cần bật Cron. Trang đấu trường cập nhật mỗi phút hoặc khi bấm **Làm mới**. Khi chưa cài hàm máy chủ, game hiển thị bảng mô phỏng.

Kết quả và đội hình được ghi khi đồng bộ trận đấu. Thưởng từ 500 Relz ở Sắt, tăng 250 Relz mỗi hạng, tối đa 2.750 Relz ở Thách Đấu. Nhân vật đã phân hạng nhận thưởng khi trở lại sau khi mùa kết thúc. Các trận đang dở khi qua mùa được hoàn cọc.

Bản Alpha vẫn xử lý trận đấu trên trình duyệt. Máy chủ kiểm tra mùa, số thứ tự trận và giới hạn biến động điểm nhưng chưa xác minh độc lập diễn biến trận đấu.
