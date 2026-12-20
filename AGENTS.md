# Remnant of the Empire

Khi tạo class, đồng hành hoặc cập nhật bộ kỹ năng, đọc và áp dụng [chuẩn chuyển động và hiệu ứng](docs/VISUAL_EFFECTS.md). Mặc định triển khai cả chuyển động cơ thể, VFX chiêu và chỉ báo trạng thái. Nếu người dùng tách các phần thành nhiều đợt, tôn trọng phạm vi từng đợt và ghi rõ phần còn chờ.

Trước khi bàn giao, chạy `npm run build`, `npm run check` và `node scripts/package-game.mjs --check`. Xem lại chuyển động trong trình duyệt và gửi video mẫu của phần đã thay đổi. Đặt video bên ngoài thư mục phát hành.

## Quy chuẩn phối cảnh cho mọi bản đồ ROTE

Áp dụng khi tạo mới hoặc chỉnh sửa bất kỳ bản đồ nào, kể cả thám hiểm, phụ bản và đấu trường.

- Dùng điểm tiếp đất ở chân để xác định va chạm và thứ tự vẽ. Chặn phần chân vật cản trong tìm đường, di chuyển và chọn điểm xuất hiện. Giữ thông thoáng các lối đi hợp lệ như cửa, gầm cổng, cầu và bậc thang.
- Khi đi phía sau, chỉ phần nhân vật trùng với đường viền vật cản mới khuất. Khi đi phía trước, nhân vật phải hiện đúng trên nền đất. Không để nhân vật trông như đứng trên mái, xuyên tường hoặc lơ lửng. Áp dụng cùng quy tắc cho người chơi, bạn bè, đồng hành, NPC và quái.
- Trên mọi bản đồ thám hiểm, phụ bản và arena, làm mờ vật cản khi che nhân vật còn sống ở phía sau. Vật thể vẽ riêng giữ khoảng 30% độ đục. Với nền vẽ sẵn, chỉ cho thấy phần nhân vật bị che qua mặt nạ tiền cảnh, giữ đúng đường viền, lối mở và không cộng độ sáng khi nhiều mặt nạ chồng nhau. Khôi phục độ đục ngay khi ra trước hoặc ra ngoài vùng che. Không đổi va chạm, đường ngắm, nhãn, thanh máu hay vùng chọn. Kiểm tra người chơi, đồng đội, đồng hành, NPC và quái ở cả hai phía, kể cả khi đổi góc nhìn hoặc chuyển bản đồ.
- Trước khi bàn giao, kiểm tra đường đi đến cổng, NPC, mục tiêu nhiệm vụ, tài nguyên và bãi quái. Chạy lại đoạn hướng dẫn có liên quan. Kiểm tra trong trình duyệt khi di chuyển dọc mép, phía trước và phía sau các vật cản tiêu biểu. Bổ sung kiểm thử va chạm và che khuất cho địa hình mới.
- Giữ nguyên chu kỳ ngày đêm, thời tiết riêng của từng khu vực, lịch sinh hoạt NPC và hai công tắc hiệu ứng. Căn lại điểm sáng theo cửa sổ, đèn đường và bếp khi thay cảnh. Kiểm tra cả ban ngày lẫn ban đêm.
- Dành chỗ sinh hoạt cho cả NPC không tương tác. Kiểm tra toàn bộ đường đi, chỗ quay đầu, chỗ ngồi và vị trí làm việc với địa hình mới để NPC không mất khỏi bản đồ hoặc đi xuyên cảnh.
