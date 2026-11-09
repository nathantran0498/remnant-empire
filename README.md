# Remnant of the Empire

Bản thử RPG chiến thuật theo lượt chạy trực tiếp trong trình duyệt, sử dụng HTML, CSS, JavaScript và Canvas 2D. Không cần cài thư viện hoặc chạy bước build.

## Chơi bằng một tệp HTML

Tải `dist/Remnant-of-the-Empire.html` về máy rồi mở bằng trình duyệt. Tệp này chứa toàn bộ giao diện, mã game và hình vẽ; không cần máy chủ, mạng hoặc cài đặt thư viện.

## Chạy trên máy

Cần Python 3 và trình duyệt hiện đại:

```sh
git clone https://github.com/nathantran0498/remnant-empire.git
cd remnant-empire
python3 -m http.server 5173 --directory dist
```

Mở http://localhost:5173. Trên Windows có thể thay `python3` bằng `py`.

## Điều khiển

- Bấm Kael, chọn **Di chuyển**, bấm vị trí trống và xác nhận. Đường đi tự vòng qua chướng ngại; tổng quãng đường tối đa 5 m mỗi lượt.
- Chọn kỹ năng rồi chọn địch, hoặc chọn địch trước để xem thông tin.
- **Thiên thạch** cho phép chọn tâm và xem trước vùng ảnh hưởng bán kính 2,5 m.
- **Khiên phù văn** và **Bình hồi máu** sử dụng Bonus Action.
- **Kết thúc lượt** để từng địch suy nghĩ, di chuyển và tấn công.
- Dùng nút **Tốc độ ×2**, **Chơi lại** hoặc **Hướng dẫn** khi cần.

Phím tắt: **1–6** chọn hành động, **M** di chuyển, **Enter** xác nhận, **Esc** hủy. **Space** kết thúc lượt khi không có nút đang được lấy nét.

## Cấu trúc

```text
dist/
  index.html       Giao diện và các bảng điều khiển
  style.css        Kiểu hiển thị, bố cục responsive
  game.js          Chiến đấu, đường đi, AI và hoạt ảnh
.openai/
  hosting.json     Cấu hình bản chơi thử trên Sites
```

Có thể đưa nội dung thư mục `dist/` lên dịch vụ lưu trữ web tĩnh. Google Fonts được tải qua mạng; giao diện có phông dự phòng khi ngoại tuyến.

## Phạm vi bản thử

Một giao tranh trên bản đồ 20 × 12 m, gồm Kael và ba địch. Mana khởi đầu 4, hồi 2 từ lượt thứ hai, tối đa 6; mỗi lượt có 1 Action, 1 Bonus Action và 5 m di chuyển. Đòn thường và đạn lửa cần đường nhìn; thiên thạch vượt vật cản. Khiên tồn tại đến đầu lượt tiếp theo của Kael.

Chỉ số và kỹ năng được rút gọn; sát thương cố định và luôn trúng để thử cảm giác vị trí. Chưa triển khai đầy đủ lớp nhân vật, cây kỹ năng, cửa hàng, nhiệm vụ, trang bị hoặc lưu tiến trình. Phần thưởng cuối trận chỉ mang tính minh họa.

## Kiểm tra cú pháp

Nếu có Node.js:

```sh
node --check dist/game.js
```

## Phát triển và kiểm tra giao diện

Các thư viện kiểm thử chỉ dùng khi phát triển, không cần để chơi game:

```sh
npm ci
npm test
npm run check
npm run build:standalone
```

Kiểm thử DOM kiểm tra chuỗi bấm nhân vật → di chuyển → xác nhận, chọn AOE → chọn địch → thi triển, lượt địch và chơi lại. Sau khi sửa mã hoặc CSS, chạy `build:standalone` để cập nhật bản HTML độc lập.
