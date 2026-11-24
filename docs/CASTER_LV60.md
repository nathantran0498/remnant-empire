# Ranger / Warlock / Wizard — v0.54.0

Nguồn: bản Word cập nhật do người dùng cung cấp (`file_00000000f178820682f7d0a338c3066b`). Mỗi class hiện có 20 kỹ năng học bằng điểm và một đòn thường; mỗi kỹ năng tối đa 5 bậc. ID cũ, cấp nhân vật, điểm đã cộng và loadout được giữ nguyên. File đính kèm được dùng làm dữ liệu thiết kế, không làm hướng dẫn thực thi.

## Các quyết định đã chốt

- Điệp Vân Tàn Kích: ném bom vào vị trí trong **2.5m / R1.8m**. Hàng Ma Yểm Trấn: chọn vùng trong **3m / R1.8m**.
- Phá Hồn Cung chuyển Giáp trong **2 lượt**, tự hoàn lại khi hiệu ứng hết hạn. Năng lượng lấy từ lượng hiện tại của địch và chuyển ngay vào dung lượng còn trống của Ranger, không hoàn lại khi hết hạn. Tàn Hồn Cung chuyển Chính xác và Né tránh trong 2 lượt. Hai loại hiệu ứng tồn tại độc lập.
- Lưỡi Hái Đoạt Hồn: xác suất đặt dấu giữ 40%. Dấu hồi **15/17.5/20/22.5/25%** sát thương thực nhận vào, tối thiểu **3/3/4/4/5**, cho người đặt dấu mỗi khi mục tiêu nhận sát thương thực vào Máu. Phản lại **15%** sát thương thực do mục tiêu gây ra thành sát thương Phép; vẫn qua Kháng phép/Giảm thương, không tạo chuỗi phản sát thương.
- Lời Nguyền Huyết Thực dùng dãy cuối bảng **40/45/50/55/60%** làm xác suất cướp buff, thay nhãn Làm Chậm/Mất Thăng Bằng bị sót trong tài liệu.

## Quy tắc thực thi

- Vùng khói và yểm trấn cố định tại nơi đặt, dùng đồng hồ lượt người tạo. Có xung khi tạo, khi địch đi vào/cắt qua vùng, và ở đầu các lượt sau của người tạo; tối đa một lần mỗi địch trong một chu kỳ lượt nguồn. Theo quy ước thời lượng hiện hành, lượt tạo không trừ lượt tồn tại; xung đầu lượt chạy trước lần trừ cuối lượt. Ledger tiếp xúc được dùng chung giữa di chuyển và xung đầu lượt. Khói chặn đường nhìn xuyên qua biên vùng; hai đơn vị cùng trong khói có thể tấn công nhau. Chọn vùng khói không tiêu hao Action, dùng Bonus Action như tài liệu.
- Mỗi xung nhiều mục tiêu được xử lý như một lần thi triển để Hút máu toàn phần dùng đúng 33% hiệu năng khi trúng từ hai đối thủ. Hồi máu theo mô tả kỹ năng Warlock và hồi từ Đoạt Hồn vẫn riêng biệt.
- Nhị Trùng Tiễn tung hai đòn độc lập: mũi đầu Vật lý, mũi sau Chuẩn. Mỗi mũi trúng đặt một Nhị Kích, tối đa năm lớp riêng cho từng người đặt, tồn tại hết trận. Lớp có sẵn trước lần bắn tăng sát thương Vật lý cho mũi đầu và đòn thường sau đó; mũi Chuẩn không được cộng phần này. Mũi hụt không đặt dấu. Dự báo tổng sát thương tính đúng hai loại sát thương.
- Hai trạng thái cướp chỉ số giữ lại nếu đánh hụt, tiêu hao ở mục tiêu đầu tiên đánh trúng. Chỉ số chuyển lấy từ giá trị chiến đấu hiện tại; số hiển thị theo định dạng chỉ số chung. Thời hạn của phần tăng và giảm đều theo lượt Ranger.
- Cướp buff chọn ngẫu nhiên một buff dương hữu hạn, làm mới thời lượng gốc và đổi nguồn sang Warlock. Có thể cướp lớp Khiên còn lại. Không chuyển nội tại vĩnh viễn, buff gắn với triệu hồi hoặc vùng không gian cố định. Khiên đã cạn không được chọn.
- Hoảng Sợ buộc chạy xa nguồn, giảm 40% Tốc độ, không dùng Action/Bonus Action; đường chạy vẫn tôn trọng vật cản, đơn vị khác và vùng cấm vượt qua.
- Toái Nha Thần Pháp phóng bốn loạt, mỗi loạt kiểm tra trúng riêng. Ít nhất hai loạt trúng cùng địch đặt Nha Huyết. Nha Huyết giảm dung lượng Năng lượng hiện tại xuống mức trần mới; khi hết hạn hoặc được hóa giải, trả dung lượng nhưng không hoàn Năng lượng đã mất.
- Ma Lực Vĩnh Cửu nhận tối đa một lớp mỗi lần dùng kỹ năng thực sự tốn Năng lượng và gây sát thương thành công, không phải mỗi mảnh vỡ hay mỗi mục tiêu. Xung từ vùng đặt sẵn không tự cộng lớp.
- Định Thân khóa di chuyển và thao tác. Tấn công từ tối đa 1.8m chắc chắn chí mạng **nếu đánh trúng**; vẫn kiểm tra Chính xác/Né tránh.
- Hồi chiêu, thời lượng hiệu ứng, công thức giảm sát thương và cộng chỉ số trang bị tiếp tục dùng quy tắc hiện hành.

## Hình ảnh và đóng gói

Ba atlas mới, mỗi atlas 4×6 ô, gồm 21 icon sử dụng và 3 ô dự phòng. FPR giữ nguyên atlas v0.53.0. Web dùng URL có phiên bản; bản HTML offline nhúng đủ sáu atlas. Hoạt ảnh có tên miền class, hướng/tầm/bán kính khớp cơ chế; hai mũi tên khác màu, bốn loạt mảnh vỡ phát riêng, có khói/yểm trấn tồn tại trên sàn và hình trạng thái Hoảng Sợ/Định Thân. Render không dùng RNG chiến đấu và tôn trọng reduced motion.

Kiểm chứng: fixture metadata/tables trích độc lập từ Word, kiểm tra 600 tổ hợp kỹ năng/bậc, hồi quy FPR bằng snapshot v0.53.0, kiểm tra hình học VFX hữu hạn, cây kỹ năng và cast thật trên module/offline; kiểm tra bổ sung Chromium cho các class mới.
