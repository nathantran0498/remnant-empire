# Đồ họa 2D v0.30.0

Bản nâng cấp dùng sprite vẽ có chất liệu da, vải, giáp, lông và vảy, cùng texture môi trường và VFX. Tính toán chiến đấu, xác suất, chỉ số, va chạm, tọa độ, phần thưởng và định dạng save giữ nguyên.

## Nhân vật và chuyển động

- Sáu class có bốn tư thế ở góc trước và sau: đứng, hai bước chân và tung chiêu. Lật ngang để nhìn sang trái/phải. Hướng nhìn lấy từ hướng di chuyển hoặc điểm thi triển; giữ hướng ở điểm đến.
- Chu kỳ bước chân theo quãng đường, đi kèm bụi thấp và bóng tiếp xúc mềm. Có lấy đà, tung chiêu, hồi thế, né, phản ứng trúng đòn và ngã xuống. Các tư thế là sprite 2D, kết hợp biến dạng nhẹ; không phải mô hình xương 3D.
- Sáu nhóm đối thủ hình người và bốn loại thú thường có các tư thế riêng. Miniboss có hình riêng và chuyển động biến dạng nhẹ. NPC trong thành có hình riêng; Ivan ngồi bị thương đến khi được chữa trị.
- **Mickey Fighter Lv10 và Ivan Paladin Lv15 trong hai nhiệm vụ đồng hành dùng toàn bộ pipeline combat của class**: hướng trước/sau, bước chân, chuẩn bị, ra đòn/phép, hồi thế, trúng đòn, né và trạng thái. Chỉ hình Ivan ở bản đồ dùng tư thế ngồi.
- Chân dung ở đăng ký, hồ sơ, thanh lượt, thanh combat và thông tin mục tiêu dùng cùng bộ hình. Hiện trang phục theo class; hình chưa thay đổi theo từng món đồ đang mặc.
- Bóng mềm có phần tiếp xúc dưới chân và bóng dài nhẹ theo hướng sáng. Kích thước lấy từ chiều cao và dạng cơ thể; bóng sinh vật bay nhạt hơn. Vòng chọn nằm trên mặt đất, ôm cơ thể và có viền sáng cùng các đoạn nhấn nhỏ. Tên được nâng lên khi hai đơn vị đứng sát và đi theo nhân vật khi di chuyển.

## Kỹ năng

Tất cả kỹ năng vẫn có style riêng trong `vfx.js`. Texture lửa, băng, khói/bụi, tia sáng và hắc ám được ghép lên chuyển động của tia đạn, vùng ảnh hưởng và va chạm. Ánh sáng dùng compositing cục bộ, không nhuộm toàn khung hình. Không dùng RNG chiến đấu cho hình ảnh. Thời gian lấy đà và va chạm được kéo dài nhẹ để dễ đọc động tác, vẫn tôn trọng tốc độ combat và hủy hoạt ảnh khi rời trận.

## Môi trường

- Solgaard: nền đá lát mòn, rêu, tường gạch cũ, nhà đổ nát và tháp thành.
- Irrawa: nền cỏ/đất rừng, cây lá rộng và cây lá kim, gỗ đổ, đá và bờ suối.
- Taxorr: bùn ẩm, rêu xanh thẫm, vệt tím, cây chết và sương thấp.
- Bolspock: đất tro cháy, thân cây cháy, đá, lửa và khói.
- Toàn bộ bảy arena dùng cùng vật liệu và prop của vùng. Nền arena được dựng lại một lần khi ảnh tải xong; tile và pattern có cache. Thám hiểm chỉ vẽ phần khung nhìn.
- Tán cây mờ đi nếu đang che nhân vật. Chướng ngại giữ nguyên footprint, các điểm tài nguyên/quái và điều kiện cổng giữ nguyên.
- Hình que gỗ, đá và quặng đồng trên mặt đất được tạo dựa trực tiếp trên atlas Túi đồ: giữ vân gỗ, đá xám nhạt và vân đồng nâu cam; bỏ nền gradient để đặt trên map. Cùng một hình được dùng ở mọi vùng.
- Bản đồ M và hình chọn vùng dùng preview địa hình, vẫn giữ dấu nhiệm vụ, NPC, quái và cổng.

## Tài nguyên và đóng gói

`actors.js` chứa descriptor 128 ô trên bảy WebP. `actor-atlas.json` lưu thông tin crop để kiểm tra/chỉnh ảnh. `world-art.js` và `world-atlas.json` quản lý ba atlas nền, môi trường và tài nguyên. Ảnh được nạp qua pool ẩn trong HTML. Bản tự chứa nhúng mỗi ảnh đúng một lần và dùng lại URL cho CSS chân dung. Nếu ảnh chưa tải hoặc script mới không có trong HTML cũ, game dùng hình dự phòng.

Giảm chuyển động tắt dao động, bước tư thế và texture chuyển động phụ; thông tin mục tiêu và vùng kỹ năng vẫn rõ. Kiểm tra gồm hình thực trên Chromium, module/offline, các phase của mọi kỹ năng, bốn vùng/bảy arena, hai NPC đồng hành, save cũ, đường đi và nhặt tài nguyên.
