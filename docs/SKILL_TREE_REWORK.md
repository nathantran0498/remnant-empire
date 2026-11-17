# Cây kỹ năng v0.27.1

Nguồn: bản Word người chơi chỉnh sửa `Remnant-of-the-Empire_Cay-ky-nang_v0.26.0.docx`. Bản trích metadata và SHA-256 nguồn ở `tests/fixtures/skill-tree-v027.json`.

## Phạm vi

- 66 kỹ năng học bằng điểm và sáu đòn đánh thường. Cập nhật tên, năm bậc, sát thương, hồi phục, khiên, tài nguyên, hồi chiêu, tầm và vùng ảnh hưởng theo tài liệu.
- Giữ ID kỹ năng, điểm đã học, prerequisite thẳng cột và loadout của save phiên bản 10. Chỉ số bị động được tính lại khi tải nhân vật; không cộng dồn vào save.
- Hình đại diện mới: sáu atlas WebP, mỗi atlas 4×3 ô, gồm đòn đánh thường và 11 kỹ năng. Dùng chung ở cây, loadout, bubble và arena; bản HTML chứa đủ ảnh để mở offline.

## Quy tắc đối chiếu

Những chỗ mô tả B1 và bảng B1→B5 khác nhau dùng bảng làm chuẩn: Lạc Huyết Trảm 30→50%, Phản Đòn 70→90%, Thiên Phạt 12–17 ở B1, Bẫy Kẹp 4–9 ở B1, Đại Nạn Huyết Nguyệt 18–26 ở B1. Theo xác nhận của người chơi, Bộc Liệt Tiễn bỏ Bất Động ở cả năm bậc, dù bảng trong file còn ghi hiệu ứng này. Các thông số không đổi giữ giá trị hiện tại.

Người chơi xác nhận dùng bảng B1→B5 khi mô tả lệch số liệu và giữ dấu Xạ Kích đến hết trận. Các chi tiết cơ chế được thực hiện như sau:

- Xạ Kích: tối đa năm lớp trên từng đối thủ, riêng theo người đặt dấu và tồn tại hết trận. Mỗi lớp cộng một sát thương Vật lý trước phòng thủ cho Nhất Tiễn và Chú Xạ Tiễn của người đó. Đòn hiện tại dùng số lớp có sẵn, sau khi trúng mới cộng lớp tiếp theo.
- Lùi Chiến Thuật: chọn hướng/điểm đến, lướt tối đa quãng đường theo bậc, dừng trước vật cản hoặc đơn vị. Không dùng quãng đường di chuyển thường; Bất Động/Choáng/Đóng Băng ngăn lướt.
- Bước Chân Đạo Tặc: +3m ngay trong lượt và đòn đánh/kỹ năng đơn mục tiêu tiếp theo bỏ qua 10→20% Giáp. Hiệu ứng xuyên giáp tiêu hao khi ra đòn, kể cả hụt; AoE không tiêu hao nó.
- Đại Nạn Huyết Nguyệt không có bảng tăng hồi phục: giữ 15% và tối thiểu hai Máu mỗi mục tiêu trúng ở cả năm bậc.
- Hồi phục tối thiểu của Warlock áp dụng cho mỗi đòn trúng, kể cả khi Khiên Ảo hấp thụ hết. Không hồi nếu hụt; Bệnh Tật vẫn ngăn hồi, Tê Cóng và Chuyển Hoá điều chỉnh lượng hồi. Hồi phục riêng của kỹ năng tách khỏi Hút máu toàn phần và quy tắc 33% khi trúng nhiều mục tiêu.

## Các cơ chế đã nối với chiến đấu

- Paladin và Warlock tính sát thương Vật lý/Phép bằng từng thành phần riêng, mỗi loại chịu đúng phòng thủ và hiện đúng màu.
- Bán Nguyệt Trảm dùng hình bán nguyệt 180°, bán kính 1.8m; preview, chọn mục tiêu và VFX dùng cùng hình học.
- Bền Bỉ và Biến Ảnh tối đa bốn lớp. Cộng lớp Bền Bỉ không gia hạn thời gian; giữ khoảng chờ hai lượt sau khi hết.
- Đòn Thử Thách chỉ thêm sát thương Chuẩn cho đòn đơn mục tiêu. Khiên từ Phi Đao Tử Thần tính tối đa ba mục tiêu trúng.
- Ưng Nhãn Thuật tăng tỷ lệ và sát thương chí mạng, không tăng Chính xác.
- Chuyển Hoá tăng hồi Máu từ mọi nguồn; không tăng Khiên Ảo. Hấp Huyết Giáp bị khóa khi dưới 10% Máu.
- Hiệu ứng ghi “khi đánh trúng” phải vượt qua roll Chính xác trước. Hiệu Triệu và vùng Hồ Nước Ăn Mòn vẫn độc lập với roll đòn đánh.
- Chảy Máu từ Lạc Huyết Trảm/Bẫy Gai là 3% Máu tối đa sát thương Chuẩn mỗi lượt. Chảy Máu mặc định từ trang bị giữ 2%; thông tin cụ thể nằm cạnh tên hiệu ứng, bubble định nghĩa chỉ giải thích tác dụng chung.

## Kiểm tra

- Đối chiếu metadata 72 ô với tài liệu và các mốc sát thương ở cả năm bậc.
- Kiểm thử xuyên giáp, cộng lớp, dấu theo chủ sở hữu, hồi phục tối thiểu, sát thương hỗn hợp, điều kiện Máu, lướt/vật cản/khống chế, hình bán nguyệt, hiển thị hiệu ứng và save hiện tại.
- Kiểm tra Chromium cho cây kỹ năng, arena và bản HTML offline.

## Điều chỉnh v0.30.3

Huyết Ước Vĩnh Cửu vẫn tăng 0.5/1/1.5/2/2.5 điểm % Hút máu toàn phần; thêm mức hồi tối thiểu 1/1/2/2/3 Máu cho phần Hút máu toàn phần của mỗi đòn đánh thường/kỹ năng đơn mục tiêu trúng đích. Đây là mức sàn, không cộng thêm lên lượng hút máu đã tính. Tính một lần trên toàn bộ sát thương của đòn, gồm cả Vật lý và Phép; không áp dụng cho AoE, bẫy, DoT hoặc hụt đòn. Đòn trúng Khiên Ảo vẫn có mức tối thiểu. Hồi phục riêng của kỹ năng giữ kênh riêng; mức sàn vẫn chịu tăng/giảm hồi máu, Bệnh Tật và giới hạn Máu tối đa như các hồi phục tối thiểu Warlock hiện có. Chỉ số bị động được tính lại theo bậc đã học khi tải save hoặc đặt lại kỹ năng.


## Hiệu chỉnh hồi Máu v0.30.4

Đánh thường và kỹ năng đơn mục tiêu trúng đích nhận phần Hút máu toàn phần với mức sàn Huyết Ước, cộng riêng lượng hồi của chính kỹ năng. Hai phần được áp dụng ngay sau đòn trúng, trước sát thương phản đòn/phản lại; không hồi lại lần nữa khi kết thúc thi triển. Ví dụ Huyết Ước bậc5 và Hút Hồn bậc5 đánh trúng Khiên Ảo: hồi 3 + 5 = 8 Máu trước các điều chỉnh hồi phục và giới hạn Máu. Số nổi hiển thị tổng lượng Máu thực hồi cùng thời điểm, tránh hai số chồng lên nhau. Thanh Máu cập nhật ngay trong cùng nhịp xử lý, không chờ kết thúc hoạt ảnh. Giữ cách tính AoE và các điều kiện ngăn/giảm hồi Máu hiện có.


## Hồi máu Warlock v0.34.0

Hồi riêng của kỹ năng tính trên tổng sát thương thực trừ vào Máu của tất cả mục tiêu trúng đòn, cộng cả các thành phần Vật lý/Phép/Chuẩn. Thu Thập Hắc Ám bậc1 hồi15% tổng sát thương này, giữ mức hồi tối thiểu đã ghi trong kỹ năng; không chịu hệ số giảm AoE. Hút máu toàn phần là khoản hồi riêng: giữ100% hiệu năng khi trúng1 mục tiêu, còn33% khi trúng từ2 mục tiêu. Đếm mục tiêu trúng, không đếm mục tiêu hụt hoặc đã chết; phần Khiên Ảo và sát thương vượt Máu còn lại không tạo sát thương thực để hút. Mỗi khoản cộng tổng trước khi làm tròn xuống; các điều chỉnh tăng/giảm hồi phục, Bệnh Tật và giới hạn Máu vẫn áp dụng.

Toàn bộ sát thương AoE và hai khoản hồi được giải quyết trước phản đòn/phản sát thương, đồng nhất với đòn đơn mục tiêu; không hồi lại khi kết thúc hoạt ảnh.
