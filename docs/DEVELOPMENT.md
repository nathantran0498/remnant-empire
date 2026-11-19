# Phát triển và đóng gói

```sh
npm ci
npm run check
npm test
npm run build:standalone
```

Mã chạy nằm trong `dist`. Thứ tự mô-đun: effects → classes → skills → gear-data → progression → economy → combat → npc-skills → ui → menus → world-data → arenas → quests → exploration → vfx → game. Không cần thư viện runtime.

`build:standalone` tạo bundle JS/CSS theo phiên bản và hash nội dung, cập nhật `dist/index.html`, rồi nhúng mã và tài nguyên vào `dist/Remnant-of-the-Empire.html`. Sau khi cập nhật HTML thành công, build tự xóa các bundle game/style có version/hash cũ; chỉ giữ cặp đang được index.html tham chiếu. Khi cập nhật bản web, tải lại index.html hiện tại. Các module nguồn trong dist vẫn được giữ để phát triển và hỗ trợ HTML cũ dùng đường dẫn module.

Chạy kiểm tra cú pháp, các bài kiểm tra phù hợp với thay đổi và kiểm tra bố cục trên trình duyệt khi sửa giao diện. Kiểm tra lưu/tải trên cả bản mô-đun và bản HTML đóng gói nếu thay đổi dữ liệu nhân vật hoặc vật phẩm.

## README và phát hành

Theo yêu cầu người dùng, README chỉ gồm hướng dẫn vào game ngắn gọn, tính năng chính và một dòng tóm tắt tổng thể cho mỗi phiên bản. Đưa công thức, quy tắc chi tiết, thông số cân bằng, hướng dẫn kiểm thử/đóng gói vào tài liệu chuyên biệt trong `docs`; không chép nhật ký triển khai dài vào README. Phiên bản mới xếp trên cùng trong bảng cập nhật.

Chỉ cập nhật kho GitHub hiện tại; không triển khai lên Sites.

## Gói phát hành gọn

Chạy `npm run package:game` để build và tạo hai ZIP trong `releases/` (không đưa ZIP vào Git):

- `*-offline.zip`: chỉ HTML tự chứa toàn bộ tài nguyên và hướng dẫn mở game.
- `*-web.zip`: `index.html`, cặp bundle hiện tại, tài nguyên hình và hướng dẫn đưa lên máy chủ. Không kèm HTML offline, module nguồn, metadata atlas, tests hay docs.

Không nén lại hoặc thay đổi ảnh gốc do người dùng cung cấp. Bản HTML offline vẫn nhúng nguyên byte ảnh đó. Không xóa lịch sử Git; thay đổi này giảm dung lượng checkout/Download ZIP mới và gói chơi, không làm nhỏ các commit cũ trong lịch sử.
