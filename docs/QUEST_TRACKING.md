# Theo dõi nhiệm vụ v0.30.1

Trong trang Nhiệm vụ, nút lá cờ ở bên phải mỗi ô tên nhiệm vụ bật/tắt theo dõi. Mỗi loại chỉ có một nhiệm vụ được gắn cờ. Gắn cờ nhiệm vụ khác cùng loại sẽ thay lựa chọn trước, không ảnh hưởng loại còn lại. Nút mở hội thoại và nút cờ là hai button độc lập; nút cờ có trạng thái `aria-pressed`, hỗ trợ bàn phím và tooltip của game.

Chỉ nhiệm vụ đã nhận (`active`) hoặc đã đủ điều kiện trả (`ready`) mới theo dõi được. Nhiệm vụ chưa nhận có cờ bị vô hiệu hóa và giải thích khi hover/focus. Không tự gắn cờ khi nhận nhiệm vụ, sang chặng mới hoặc nhận lại phụ tuyến.

Bảng ở góc trên trái, bên trong khung map thám hiểm, hiển thị tối đa một chính tuyến (vàng) và một phụ tuyến (xanh dương). Mỗi mục gồm tên chặng/nhiệm vụ, mục tiêu và tiến độ từng dòng. Cùng một hàm dựng mục tiêu được dùng trong hội thoại và bảng theo dõi, gồm gặp NPC, tiêu diệt quái, thu thập đồ rơi, tài nguyên sẵn trong túi và miniboss. Nhiệm vụ đủ điều kiện trả vẫn ở bảng và chỉ rõ NPC nhận thưởng. Trả thưởng xong sẽ bỏ gắn cờ.

Nền dùng `rgba(9,20,16,.4)`; chữ giữ nguyên độ rõ. Bảng không nhận thao tác chuột để người chơi vẫn bấm/giữ kéo bản đồ tại vùng đó. Các frame không đổi tiến độ không dựng lại DOM của bảng. Trên mobile, bảng vừa chiều ngang map và la bàn chuyển xuống dưới để tránh chồng. Opening không hiện bảng, arena không có bảng này.

Lựa chọn lưu ở `profile.quests.tracked = {main: id|null, side: id|null}`; dữ liệu quest hiện ở version5, bổ sung lưu tiến độ nhiệm vụ tuần hoàn bị tạm khóa theo chính tuyến. Save cũ không tự có cờ. Chuẩn hóa loại bỏ ID sai loại, không tồn tại, chưa nhận, đang khóa hoặc đã trả; vẫn giữ cờ ở trạng thái `ready`. Save thường và từng class trong server thử nghiệm dùng cùng trường trên profile riêng.

Kiểm tra: bật/tắt/thay cờ độc lập; lưu/tải module và HTML; từng loại mục tiêu; thu thập tài nguyên thực; vòng đời nhận–hoàn thành–trả–nhận lại; opening; markup cache cũ; bố cục và màu thực tế trên Chromium desktop/mobile, cùng bản HTML sau khi ngắt mạng.
