# Phát triển và đóng gói

```sh
npm ci
npm run check
npm test
npm run build:standalone
```

Mã chạy nằm trong `dist`. Thứ tự mô-đun: effects → classes → skills → gear-data → progression → economy → combat → npc-skills → ui → menus → world-data → arenas → quests → exploration → vfx → game. Không cần thư viện runtime.

`build:standalone` tạo bundle JS/CSS theo phiên bản và hash nội dung, cập nhật `dist/index.html`, rồi nhúng mã và tài nguyên vào `dist/Remnant-of-the-Empire.html`. Giữ các asset đã phát hành để trang cũ trong cache vẫn tải được bộ mã tương ứng.

Chạy kiểm tra cú pháp, các bài kiểm tra phù hợp với thay đổi và kiểm tra bố cục trên trình duyệt khi sửa giao diện. Kiểm tra lưu/tải trên cả bản mô-đun và bản HTML đóng gói nếu thay đổi dữ liệu nhân vật hoặc vật phẩm.

## README và phát hành

Theo yêu cầu người dùng, README chỉ gồm hướng dẫn vào game ngắn gọn, tính năng chính và một dòng tóm tắt tổng thể cho mỗi phiên bản. Đưa công thức, quy tắc chi tiết, thông số cân bằng, hướng dẫn kiểm thử/đóng gói vào tài liệu chuyên biệt trong `docs`; không chép nhật ký triển khai dài vào README. Phiên bản mới xếp trên cùng trong bảng cập nhật.

Chỉ cập nhật kho GitHub hiện tại; không triển khai lên Sites.
