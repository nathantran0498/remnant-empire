# Hình kỹ năng quái v0.30.2

56 biểu tượng trên bốn atlas: mỗi bộ có Đánh thường, hai kỹ năng chủ động và một kỹ năng hỗ trợ. Các quái cùng bộ kỹ năng dùng chung hình; ba miniboss có hình riêng. Hình được hiển thị trong khung thông tin mục tiêu, giữ nguyên tooltip, Action/Bonus Action, năng lượng và cooldown. Mickey/Ivan tiếp tục dùng hình kỹ năng Fighter/Paladin.

| Đối thủ | Atlas / Hàng | Bốn hình theo thứ tự |
|---|---|---|
| Sói Irrowa | beasts / 1 | Cắn xé / Vết Cắn Sâu / Vồ Mồi / Tiếng Tru Săn Mồi |
| Cướp rừng | raiders / 1 | Đánh thường / Chém Mạnh / Đòn Choáng / Thế Thủ |
| Cung thủ lưu vong | raiders / 2 | Đánh thường / Phát Bắn Nhắm / Tên Cản Bước / Tập Trung |
| Pháp sư hoang dã | raiders / 3 | Đánh thường / Đốm Lửa Hoang / Xung Phép / Màn Chắn Phép |
| Vargan — Nanh Vương Irrowa | lords / 1 | Cắn xé / Nanh Xé Giáp / Gầm Chấn Động / Cuồng Săn |
| Dơi quỷ dị | beasts / 2 | Đánh thường / Cắn Hút Máu / Tiếng Rít Quỷ Dị / Cánh Đêm |
| Cá sấu nhiễm bệnh | beasts / 3 | Đánh thường / Nanh Nhiễm Độc / Ngoạm Bệnh / Da Sần |
| Lâm tặc | raiders / 4 | Đánh thường / Bổ Rìu / Cán Rìu / Cuồng Rìu |
| Cây hắc ám | cursed / 1 | Đánh thường / Rễ Hắc Ám / Bào Tử Độc / Vỏ Cây U Ám |
| Cá Sấu Chúa Krokk | lords / 2 | Đánh thường / Hàm Vương Nhiễm Bệnh / Quật Đuôi Độc / Vảy Chúa Tể |
| Chim biến dị | beasts / 4 | Đánh thường / Mỏ Xé / Mổ Mắt / Cánh Biến Dị |
| Binh Sĩ Nhiễm Độc | cursed / 2 | Đánh thường / Lưỡi Kiếm Nhiễm Độc / Đòn Bệnh Hoạn / Thế Thủ Rệu Rã |
| Thuật Sư Hắc Ám | cursed / 3 | Đánh thường / Hắc Chú / Bùng Nổ Hắc Ám / Màn Chắn U Hồn |
| Dơi Ác Thần Racule | lords / 3 | Đánh thường / Nanh Ác Thần / Tiếng Thét Đêm Tàn / Cánh Đêm Bất Diệt |

Các descriptor được gắn khi dựng kit, gồm atlas, index, số hàng và tỉ lệ ô ảnh. Renderer crop giữa ô theo tỉ lệ thật để giữ hình vuông mà không kéo méo ảnh. Bộ ảnh nhân vật giữ bố cục cũ. CSS và bản HTML tự chứa nhúng đầy đủ cả bốn WebP; không cần mạng khi chơi bản standalone. Không đổi sát thương, hiệu ứng, xác suất, tầm, tiêu hao hoặc AI.

Kiểm tra: 56 ô duy nhất/14 đánh thường riêng, tất cả quái ở nhiều cấp, ranh giới crop của từng ô, bốn ảnh trong panel mục tiêu thật, hover, tài nguyên/cooldown, hình đồng minh, bản offline và bộ kỹ năng nhân vật.
