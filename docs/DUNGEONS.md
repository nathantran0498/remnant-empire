# Phụ bản đơn và tổ đội

Chạy `supabase/party.sql` sau `setup.sql`, `arena.sql` và `friends.sql`. Nếu đã chạy bản tổ đội cũ, chỉ chạy lại `party.sql`. Giữ nguyên các bảng hiện có.

## Thêm phụ bản

Dùng `RemnantWorld.registerDungeon` trong mã dữ liệu nạp sau `world-data.js`. Cổ Mộ Lòng Hồ ở cuối `dist/world-data.js` là cấu hình tham khảo. Chạy `npm run check` và `npm run build` sau khi thay đổi.

- Khai báo `slug`, `minLevel`, `zone` gồm bản đồ, điểm xuất phát và NPC, `entryNpc` ở bản đồ ngoài, `insideNpc` trong phụ bản, `exit` gồm tọa độ cổng và đích đến. Mỗi NPC hướng dẫn gắn với một phụ bản.
- `stages` có 1–99 trận theo thứ tự. Mỗi trận có tên, tọa độ, `foes` là mảng 1–7 mã quái hoặc hàm nhận bộ sinh số ngẫu nhiên chung. Có thể chọn `arenaId`, `expand: false` để giữ số quái. Khai báo `boss` và `bossArena` cho trùm cuối.
- `decorate(zone,state,stage)` điều chỉnh cảnh quan theo tiến độ. `passable(zone,point)` trả về false để chặn đường. Số trận đã thắng nằm ở `zone.stage`. Cổng về xuất hiện sau trận cuối.
- `xp` là hệ số XP. `battleLoot(level,boss,encounter)` trả danh sách vật phẩm. `zone.chests` chứa các rương có mã riêng, tọa độ, tên, loại và `stage` là số trận cần thắng. `chestLoot(level,grade,random,chest)` trả về `{drops,relz}`. Dùng hàm `random` được truyền vào cho mọi lần quay để khôi phục đúng kết quả.
- Mã phòng mới dùng dạng `dungeon-<cấp>-<số trận>-<slug>` dài tối đa 48 ký tự. Giữ nguyên mã và cấu hình phần thưởng khi còn phòng hoạt động. Cổ Mộ giữ `lake-tomb` và các mã trận cũ để đọc save.

## Đồng bộ

Mỗi tổ đội có một cấu hình rương cố định. SQL kiểm tra phòng, bản đồ, chặng và khoảng cách theo tọa độ do game gửi. Mỗi thành viên chỉ nhận dữ liệu mở rương của mình. Gửi lại yêu cầu trả về cùng hạt giống và cấp khi mở. Game ghi túi đồ và mã rương đã nhận trong cùng bản lưu. Chơi đơn dùng bản lưu cá nhân.

Quy tắc này hỗ trợ phụ bản tuyến tính với 2–5 người. Máy chủ quản lý quyền gửi lệnh và tiến độ, còn game mô phỏng trận và tính thưởng. Máy chủ chưa tự xác thực toàn bộ diễn biến trận, cấu hình phòng hoặc nội dung túi đồ.
