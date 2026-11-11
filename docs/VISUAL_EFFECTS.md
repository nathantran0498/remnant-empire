# Hiệu ứng hình ảnh · v0.18.0

`dist/vfx.js` giữ cấu hình cho66 kỹ năng class, 12 kỹ năng NPC, đòn thường theo vũ khí và thuốc. Renderer không gọi Math.random, không sửa chỉ số, vị trí gameplay hoặc tài nguyên. Pha cast/travel đợi trước khi resolve combat; impact chỉ bám kết quả thật. Hủy trận tăng epoch, ngăn đường đạn/resolve còn chờ của trận cũ. Hạt/luồng hút máu được giới hạn cùng hàng đợi180 hiệu ứng.

Mọi AOE dùng cùng range/radius/shape/angle/width với gameplay. Vòng và vùng màu là bối cảnh va chạm; nguồn hiệu ứng bất lợi chỉ hiện khi core báo áp dụng thành công. Trượt dùng động tác né, không thêm va chạm trúng. Các trạng thái đang có lấy từ buffs/statuses thực, không giữ bản sao thời lượng riêng. Khiên vàng Paladin, huyết Warlock và màn chắn phép NPC được phân biệt; băng giáp là phản xạ băng, không giả là một lần nhận HP khiên.

Core chỉ thêm dữ liệu hình ảnh vào các event: effect thành công; kiểu DOT/phản đòn/đòn Chuẩn; nguồn hồi Máu/hút sinh lực và lượng Năng lượng thực hồi. Không đổi công thức sát thương/hồi Máu, xác suất, thời lượng, cooldown, giá Năng lượng hoặc Action/Bonus Action. Bị động tăng chỉ số không có pha cast; bị động có proc sử dụng event thật. Bệnh Tật/hồi0 không tạo hạt hồi Máu thành công.

Đồ họa: vệt vũ khí và mũi tên có hướng; phép thuật theo nguyên tố; mưa tên/thiên thạch từ trên xuống; địa chấn/tiễn phong theo đường; gió theo nón; bẫy kẹp/gai và hồ độc nằm trên nền; hồn máu quay về caster. Có windup/recoil và bóng dịch chuyển, nhưng hitbox và tọa độ dùng để tính gameplay giữ nguyên. NPC dùng đúng archetype để vẽ vũ khí/áo, kể cả khi id slot khác vai trò.

Tôn trọng prefers-reduced-motion bằng glyph tĩnh và thời gian ngắn; tăng tốc trận chia thời gian hoạt ảnh. Không thêm âm thanh hoặc asset ngoài. Các khung hình Canvas kiểm tra được dựng bằng thư viện native tạm trong /tmp, không thêm thư viện vào game. Kiểm tra này không thay thế playtest chuyển động trong trình duyệt thật.
