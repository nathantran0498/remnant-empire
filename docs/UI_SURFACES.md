# Pop-up và kiểu chữ · v0.10

Toàn bộ chữ dùng Be Vietnam Pro, fallback system-ui / Segoe UI / sans-serif; bản HTML offline dùng sans-serif có sẵn. Không còn Georgia hoặc Cormorant Garamond, kể cả tiêu đề, icon, tooltip và số trên canvas.

Tooltip game, bubble trang bị, bubble kỹ năng, bubble hiệu ứng, xác nhận tại điểm và dropdown cấp đều dùng tông xanh đậm/viền vàng nhạt của game. Không dùng title native, alert/confirm/prompt hay validation browser. Help dùng dialog với nội dung và backdrop game, có focus trap.

Tên kỹ năng nằm riêng ở tiêu đề; bên dưới là loại, cách dùng, tầm/bán kính, tài nguyên, giá Năng lượng/CD. Body chỉ ghi kết quả hiện tại, không nhắc lại tên/loại/tầm và không ghi công thức lên cấp. So sánh bậc tiếp theo dùng cùng renderer. Nếu sát thương bậc thấp làm tròn về cùng một số, hiện lưu ý làm tròn; không thay scaling trong file.

Cụm sát thương Vật lý đỏ, Phép xanh, Chuẩn trắng đậm. Hiệu ứng có gạch chân chấm; hover, focus hoặc chạm mở bubble riêng từ registry trung tâm. Bubble nhỏ không thay thế DOM của bubble kỹ năng cha. Skill bubble hủy timer khi chuyển qua phần tử con/di chuyển vào bubble, tránh chập chờn. Khung ô kỹ năng hỗ trợ focus rồi Enter/Space để ghim nội dung; tooltip có hiệu ứng cho phép rê vào để đọc bubble con.

Esc đóng lớp đang đọc trước (định nghĩa → tooltip/dropdown/help → thông tin → xác nhận hành động). Các nút sẵn có nền sáng/chữ tối, các chip bất lợi đỏ/chữ trắng, có lợi xanh/chữ trắng. Chỉ vòng vàng dưới chân khi chọn đơn vị; tên trên chiến trường không có box. Hit area DOM giữ nguyên qua render để lần bấm tiếp theo chọn đúng đối tượng.

Từ v0.10.1, bỏ toàn bộ diễn giải trong ngoặc sau tên hiệu ứng; giữ tên gạch chân và thời lượng cạnh tên. Diễn giải chi tiết nằm trong bubble. Khiên Ảo hiển thị số điểm và số lượt trực tiếp (ví dụ: Khiên Ảo 30 điểm trong 2 lượt); bubble chỉ mô tả lớp máu ảo chống đỡ sát thương, không lặp số điểm/thời lượng. Chip Khiên Ảo trên mục tiêu hiện giá trị còn lại và số lượt bên cạnh.

Từ v0.10.2, mọi bubble hiệu ứng chỉ mô tả cơ chế chung, không chứa giá trị, xác suất hoặc số lượt. Toàn bộ thông số được hiển thị cạnh tên hiệu ứng trong mô tả kỹ năng và chip mục tiêu, không dùng ngoặc; áp dụng cùng một renderer cho sáu class, cả bậc hiện tại và kế tiếp.

V0.11.1: riêng chip hiệu ứng trong chiến đấu chỉ có tên và ô vuông số lượt; hover hiện lại toàn bộ thông số, nguồn và thời lượng theo yêu cầu mới. Cây kỹ năng giữ cách hiển thị thông số bên cạnh tên. Thanh Năng lượng là thanh đặc tương tự Máu.

V0.13: thanh sáu ô kỹ năng chỉ icon/phím, bốn ô thuốc nhỏ, cooldown hình tròn; khối mục tiêu cố định trong arena ẩn hoàn toàn khi bỏ chọn. Avatar/skill/shop dùng cùng tooltip game, các mô tả chiến đấu không có bậc kế tiếp.

V0.13.1: khung điều khiển là dock mờ trong `#field`, căn giữa sát đáy. Dùng một grid riêng cho vật phẩm / chỉ số / kỹ năng, không kế thừa bố cục flex ngang cũ. Ô kỹ năng khoảng44px, vật phẩm32px; màn nhỏ nút kết thúc lượt chuyển xuống hàng riêng.

V0.13.2: `arena-status` dùng một cột: tên/avatar, Máu, Năng lượng, hàng Action/Bonus/di chuyển. Không tái sử dụng `player-summary`/`portrait` cũ; mỗi thanh là grid nhãn/thanh/số, các tài nguyên hành động wrap độc lập.

V0.13.3: mọi ô kỹ năng dùng biểu tượng chi phí góc dưới trái; số lượng thuốc chuyển góc dưới phải. Ô kỹ năng mục tiêu có cooldown góc trên phải từ đồng hồ lượt/cooldown của chính đơn vị đó. Hai rail hiệu ứng nhân vật chính độc lập selection, buff trái/debuff phải ngoài dock, cùng renderer và hover/focus/click với chip mục tiêu. Màn hẹp chuyển hai rail lên ngoài cạnh trên, vẫn chia trái/phải. Không có hiệu ứng thì ẩn nhóm tương ứng.

V0.14.2: nhân vật chính không mở bubble mục tiêu hoặc tooltip nhân vật trên chiến trường. Nút/hit-area tự thân bị vô hiệu hóa ngoài lúc đang chọn self/buff tự dùng được; khi chọn self, bật vòng chỉ báo và xác nhận tại nhân vật, không mở bảng mục tiêu. Kỹ năng chọn vùng vẫn chọn đất tại tọa độ đó mà không chọn nhân vật.

## Chọn nhân vật và di chuyển trong arena (v0.47.2)

- Khi đang chọn Di chuyển, mọi cú bấm lên bản đồ dùng tọa độ điểm đến, kể cả gần/trên sprite. Địa hình bị chặn vẫn báo không hợp lệ; không chuyển sang chọn đối thủ. Các nút thứ tự hành động và nút chọn đơn vị không chọn mục tiêu trong chế độ này.
- Chuột/chạm chọn sprite theo alpha của đúng khung hoạt ảnh đang vẽ, có xét lật hướng, nghiêng người, bay và tư thế ngã. Tên, thanh Máu, bóng đổ, phần trong suốt và hộp DOM không bắt chọn. Các nhãn DOM không chặn cú bấm xuống canvas.
- Thanh thứ tự hành động là nút có thể bấm hoặc dùng bàn phím để chọn từng đơn vị khi sprite chồng lên nhau. Hover/focus hiện vòng vàng dưới chân mà không chọn hoặc tiêu hao tài nguyên. Dùng lại quy trình chọn/lần hai xác nhận cho kỹ năng.
- Tên tài nguyên trong thám hiểm dùng màu sáng #fff1b8 và bóng chữ tối; giữ cách hiện tên khi hover/focus hiện có.
