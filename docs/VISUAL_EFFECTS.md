# Chuẩn chuyển động và hiệu ứng cho class và đồng hành

Mỗi nhân vật mới cần có chuyển động cơ thể, VFX theo từng chiêu và chỉ báo cho các hiệu ứng thực sự kích hoạt. Có thể bàn giao riêng từng phần khi người dùng yêu cầu. Dùng lại cơ chế trong game để tất cả góc nhìn, cấp kỹ năng và tốc độ trận có cùng kết quả.

## 1. Lập danh sách trước khi vẽ

Đọc định nghĩa đòn thường, mọi kỹ năng chủ động, nội tại, đòn phụ, phản đòn, bản sao và triệu hồi. Với mỗi hành động, xác định các mục trong bảng. Kiểm tra cả biến thể đổi nguồn hay đổi hình vùng theo bậc.

| Mục | Nội dung cần xác định |
|---|---|
| Nguồn | Ai cử động, vị trí tay, vũ khí hoặc thực thể phát chiêu và hướng nhìn |
| Dáng | Lấy đà, tung đòn, thu tay, chuyển lại tư thế nghỉ |
| Hình vùng | Tâm, hướng, điểm đáp và hình học từ dữ liệu chiến đấu |
| VFX | Màu, chất liệu và hình dáng riêng cho từng loại chiêu |
| Kết quả | Trúng, né, miễn, khiên hấp thụ, hồi thực, hiệu ứng theo từng mục tiêu |
| Trạng thái | Vị trí, số cộng dồn, mức đầy và điều kiện gỡ chỉ báo |

Tham khảo Robin cho chuyển động khớp, Sativa cho cách bước chân, Irisha cho nhân vật có trang phục dài, Wizard cho phép nguyên tố và Zagreus cho dấu ấn nhiều tầng.

## 2. Chuyển động

- **Class** dùng `RemnantClassMotion.register` như `dist/wizard-motion.js`. Tách từng giới tính, góc trước và sau, mỗi chuỗi hành động dùng atlas riêng. Khai báo `pack.skills` cho đòn thường và từng chiêu chủ động.
- **Đồng hành** dùng `RemnantCompanionMotion.register` như `dist/irisha-motion.js`. Khai báo hai góc trong `views`, bảng `actions` theo ID thật và hàm `pose`. Mỗi khớp có vùng cắt cố định, điểm xoay và thứ tự vẽ. Dùng chung dữ liệu tư thế cho vẽ và chọn nhân vật. Giữ nguyên mặt, trang phục và vật cầm tay ở cả hai hướng.
- **Bộ tư thế** gồm thở, đi hoặc chạy, bắt đầu và dừng, đánh thường, các động tác đặc trưng, chịu đòn, né, choáng và gục. Khi bị đóng băng, giữ tư thế tĩnh. Tôn trọng `prefers-reduced-motion`.
- **Bước chân** lấy pha từ `fxStride` theo quãng đường thực. `cycle` là số mét cho hai bước. Dùng `stride` cho hai chân lệch nửa chu kỳ, `joint` cho xoay khớp và `bone` cho đoạn nối. Khi chân trụ, đế phải bám nền. Chân còn lại nhấc gối, đưa về trước rồi hạ xuống. Đẩy, kéo và dịch chuyển không phát bước chạy chủ động.
- **Thân và tay** chuyển trọng tâm theo bước, tóc và vải đi trễ hơn vai. Nối đủ khớp ngay cả phần thường bị váy che. Tránh đảo ảnh chạy ngược, bóng đôi do trộn nguyên người, nhảy độ cao giữa các khung và đổi hướng sai khi quay lưng.
- **Thi triển** dùng `fxCast.start`, `release`, `flight` và `duration` do trận đấu cấp. Cho động tác đạt điểm phát chiêu đúng nhịp, có đà thu về. Dùng `castTiming` cho các pha lấy đà, đánh, quét và chuyển động theo đà. Nhân vật chỉ thay đổi hình hiển thị khi nghiêng, giật lùi hoặc ngã. Tọa độ chiến đấu do logic trận quản lý.

## 3. VFX và chỉ báo

1. Trong `dist/vfx.js`, nối kỹ năng vào `describe` theo đúng chủ sở hữu, kể cả ID chung `attack`. Lấy dữ liệu kỹ năng sau khi áp bậc và chỉnh sửa Dev Tool. Dùng `duration` và `entry` để đồng bộ x1, x2 và chế độ giảm chuyển động. Đòn sao chép giữ hình học từ kỹ năng gốc.
2. Dùng màu và hình khối nhận diện được ở kích thước thật của nhân vật. Tách rõ lúc tụ lực, quỹ đạo, va chạm và dư âm. Điểm phát bám vào bàn tay, sách, đầu trượng, vũ khí hoặc nguồn phụ thực tế. Nội tại cộng chỉ số thuần không cần diễn hoạt tung chiêu.
3. Lấy trực tiếp `range`, `radius`, `shape`, `length`, `angle`, `width` và tâm vùng từ logic. Đối chiếu với phần xem trước và mục tiêu bị ảnh hưởng. Vẽ theo trục tọa độ trận. Chỉ chiếu phối cảnh một lần qua `FLOOR_Y`.
4. Vẽ hào quang, dấu mặt đất, bẫy, đường lướt, vòng và vùng AoE dưới chân nhân vật trong lượt vẽ nền. Dùng `uprightArea` cho phần bay cần giữ tỉ lệ. Tách quỹ đạo xoay quanh người thành phần sau qua `behindActor` và phần trước sau khi vẽ nhân vật. Giữ tên, thanh Máu và điểm chọn rõ trên PC lẫn mobile.
5. Chỉ hiển thị chỉ báo khi combat báo áp dụng thành công. Đọc trực tiếp `buffs` và `statuses`, hiển thị đúng chủ thể, số tầng và ngưỡng đầy. Khi hết hạn, giải trừ, chết hoặc kết thúc trận, bỏ chỉ báo tương ứng. Trượt dùng động tác né. Hồi 0 không tạo tia hồi máu. Kiểm tra riêng sát thương theo lượt, phản đòn, khiên, hút máu và miễn khống chế.
6. Dùng `statusDef`, `statusBody` và `statusGeometry` cho hiệu ứng bám người. Giới hạn hạt, tái sử dụng lớp ảnh, giữ hàng đợi hiệu ứng trong giới hạn của game. Hủy đúng theo phiên trận. Tránh gọi RNG chiến đấu, tạo bộ đếm thời lượng riêng hoặc đọc lại pixel toàn màn hình mỗi khung.

## 4. Tích hợp và nghiệm thu

- Thêm tài nguyên vào manifest `dist/ROTE.html`. Nạp mô-đun mới theo đúng thứ tự trong `scripts/build-client.mjs` và `scripts/model.mjs`. Đăng ký chuyển động trước `actors.js`. Thêm kiểm tra cú pháp trong `package.json`.
- Chạy `npm run build`, `npm run check`, `node scripts/package-game.mjs --check`. Riêng `npm run check:presentation` kiểm tra texture, clip class, tư thế đồng hành, hình vùng và tỉ lệ thời gian VFX theo bậc. Với khớp mới còn kiểm tra cử động khi chạy qua điểm nối chu kỳ.
- Xem trực tiếp ở cả hai góc, hai hướng trái phải và hai giới tính nếu là class. Kiểm tra bắt đầu và dừng giữa bước, bị đẩy, đứng sát mép, chọn trúng phần thân đang động, x1 và x2. Xem cả trường hợp nhiều nhân vật chồng vùng, hiệu ứng có và không kích hoạt, cộng dồn và giải trừ.
- Quay video bằng renderer thật, ưu tiên 60 fps. Ghi tên từng kỹ năng và cho xem các pha phản ứng. Khi làm VFX, quay thêm ở góc máy trận thật để kiểm tra vị trí nguồn, hình vùng, lớp trước sau và chỉ báo. Nêu rõ cảnh nào còn dùng hiệu ứng mặc định. Kiểm tra tự động chỉ xác nhận cấu trúc và dữ liệu, cần xem hình ảnh để duyệt độ mượt, phối cảnh và phong cách.
