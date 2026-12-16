# Phát triển và đóng gói

Dùng Node.js để kiểm tra và đóng gói game. Các lệnh này chỉ dùng thư viện chuẩn.

```sh
npm run check
npm run build
node scripts/package-game.mjs --check
```

Khi thêm class, đồng hành hoặc kỹ năng, áp dụng [chuẩn chuyển động và VFX](VISUAL_EFFECTS.md). Chạy riêng bằng `npm run check:presentation` hoặc chạy cùng `npm run check`.

Chỉnh sửa các mô-đun trong `dist`. Lệnh build cập nhật `dist/ROTE.html`, tạo hai tệp JS và CSS theo mã băm nội dung, rồi xóa các bản cũ. Giữ các mô-đun nguồn để có thể xây dựng lại game.

Chạy `npm run package:game` để tạo gói ZIP trong `releases/`. Giữ thư mục `assets` cạnh `ROTE.html`. Không đưa ZIP vào Git.

## Phát hành

Trang gốc `index.html` chuyển hướng tới `dist/ROTE.html`. Chỉ cập nhật kho GitHub hiện tại. Không triển khai lên Sites. Giữ nguyên ảnh gốc do người chơi cung cấp và lịch sử Git.

Với dự án Supabase mới, chạy lần lượt `supabase/setup.sql`, `supabase/arena.sql` và `supabase/friends.sql`. Nếu đã có lưu nhân vật và đấu trường, chỉ cần chạy `friends.sql` để thêm tính năng Bạn Bè.

README chỉ cần hướng dẫn vào game, tính năng chính và tóm tắt các cập nhật lớn. Đặt thông số chi tiết trong `docs`.
