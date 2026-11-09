# Rà soát pop-up, bubble và nhận diện — v0.9

Các lớp nổi do game tạo sử dụng bảng màu xanh rừng, vàng cổ và kem; chữ Be Vietnam Pro/Cormorant Garamond giống giao diện chính. Nút thao tác giữ nền sáng và chữ tối. Màu hiệu ứng có lợi/bất lợi vẫn là xanh lá/đỏ với chữ trắng.

| Bề mặt | Xử lý hiện tại |
|---|---|
| Nút kỹ năng trên chiến trường | Tooltip của game, gồm mô tả và lý do chưa thể dùng |
| Kỹ năng bị khóa/đang hồi | Vùng thông tin riêng nhận hover, focus và chạm, giữ nguyên trạng thái disabled của nút |
| Action, Bonus Action, Năng lượng | Tooltip dùng cùng khung, font và màu của game |
| Chỉ số màn hình tạo nhân vật/Nhân vật | Tooltip riêng có tiêu đề và nội dung; truy cập bằng bàn phím |
| Thứ tự lượt, tên đơn vị | Tooltip riêng; không dùng thuộc tính title |
| Cây kỹ năng và điều kiện nâng | Bubble thông tin riêng; dấu + không tạo thêm tooltip trình duyệt chồng lên bubble |
| Trang bị | Bubble cạnh món đồ, dùng cùng bộ khung; bấm Trang bị/Tháo không tự đóng bubble |
| Hiệu ứng mục tiêu | Bubble đỏ/xanh lá theo loại, giữ khung và font chung |
| Xác nhận hành động tại mục tiêu | Khung xanh rừng, viền vàng; nút xác nhận/hủy theo màu của game |
| Chọn cấp thử nghiệm | Combobox/listbox của game; select dữ liệu ẩn hoàn toàn |
| Hướng dẫn | Modal có khung, nền và backdrop riêng; HTML dialog chỉ cung cấp ngữ nghĩa/focus, không dùng hộp thông báo của trình duyệt |
| Lỗi tên nhân vật | Thông báo trong form có nền/viền riêng; form dùng novalidate |
| Thông báo ngắn | Toast cùng bảng màu và khung của game |
| Thắng/thua | Overlay kết quả riêng, giữ font và màu nhận diện |

## Tương tác đã rà soát

- Rê chuột giữa các phần tử con không đóng/mở lại tooltip. Tooltip hover không chặn chuột trên chiến trường. Bấm vùng chỉ số/kỹ năng khóa hoặc nhấn Enter/Space để ghim thông tin khi cần cuộn nội dung dài.
- Chỉ số có thể mở thông tin bằng focus, Enter hoặc Space. Kỹ năng bị khóa nhận cùng thao tác; Space tại vùng thông tin không kết thúc lượt.
- Trên cảm ứng, chạm vùng thông tin hoặc kỹ năng bị khóa mở bubble; chạm hành động khả dụng vẫn đi thẳng vào luồng chọn hành động hiện có.
- Enter kích hoạt đúng nút đang focus, bao gồm nút Hủy xác nhận; không bị phím tắt thi triển toàn cục thay thế.
- Esc đóng lớp đang xem trước. Đóng tooltip/hướng dẫn không hủy xác nhận hành động bên dưới.
- Modal hướng dẫn giữ vòng Tab và trả focus khi đóng. Bubble kỹ năng/trang bị trả focus về ô tương ứng khi đóng bằng Esc.
- Dropdown cấp hỗ trợ mũi tên, Home/End, Enter/Space, Esc, Tab và bấm ngoài; thay đổi đồng bộ giá trị và xem trước class.
- Các lớp thông tin đóng khi bấm ngoài; tương tác bên trong không làm mất bubble vừa được cập nhật.
- Tooltip tự đóng nếu nguồn bị gỡ/ẩn. Tooltip và danh sách chọn được giới hạn trong viewport.

## Quy ước mã nguồn

`dist/ui.js` quản lý tooltip dùng chung, dropdown, modal và thứ tự đóng lớp nổi. Dùng `data-tooltip`, `data-tooltip-heading`, `data-tooltip-note` thay cho `title`. Bubble lớn đăng ký hàm đóng bằng `registerPopup` và thông báo mở bằng `announcePopup`.

Biến thiết kế `--popup-bg`, `--popup-ink`, `--popup-edge`, `--popup-font` và các biến liên quan nằm trong `dist/style.css`. Khi thêm lớp nổi mới, sử dụng bộ token này và giữ nút thao tác thuộc hệ nút nền sáng của game.

Kiểm thử trong `tests/themed-popups.test.mjs` kiểm tra không còn tooltip title/menu select mặc định/JS alert-confirm-prompt, kiểm tra bàn phím, cảm ứng, trạng thái sau thao tác, giới hạn viewport và bộ token giao diện chung. Bản HTML độc lập chứa cùng mã và CSS.
