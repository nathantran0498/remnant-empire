# Remnant of the Empire

Bản thử RPG chiến thuật theo lượt chạy trong trình duyệt, sử dụng HTML, CSS, JavaScript và Canvas 2D. Không cần cài thư viện hoặc build để chơi.

## Bắt đầu

Nhập tên nhân vật, chọn **Fighter, Paladin, Rogue, Ranger, Warlock hoặc Wizard**, rồi bấm **Bắt đầu hành trình**. Cấp mặc định là 1; có thể chọn cấp thử nghiệm 5/10/15/20 để so sánh tăng trưởng. Tên, class, bộ kỹ năng, cấp và XP được lưu cục bộ trên thiết bị; nút Tiếp tục khôi phục nhân vật đã lưu.

Sau khi tạo hoặc tiếp tục, game mở **Nhân vật**. Thanh bên trái cố định gồm **Nhân vật / Kỹ năng / Túi đồ / Cửa hàng**; chọn **Vào chiến trường** khi chuẩn bị xong. Hai màn hình Nhân vật và Kỹ năng đã hoàn thiện; Túi đồ đầy đủ và Cửa hàng là bước sau.

**Nhân vật:** bấm một trong 7 ô trang bị để lọc đồ theo slot/class, bấm món đồ để mở bubble bên cạnh rồi chọn Trang bị/Tháo. Đồ đang mặc đứng đầu, đánh dấu chấm xanh trên icon. Bảng chỉ số cập nhật ngay, số thường làm tròn xuống, tỷ lệ có một chữ số thập phân. Có bộ đồ mẫu đủ sáu độ hiếm để thử.

**Kỹ năng:** chỉ hiện cây của class hiện tại, biểu tượng vuông, bubble khi hover/lấy nét/bấm, nút + góc dưới phải. Hai kỹ năng khởi đầu miễn phí bậc 1; mỗi cấp nhận 1 điểm, mỗi kỹ năng tối đa bậc 5. Các mốc 5/10/15/20 có 1–2 kỹ năng mới, có điều kiện học trước. Bấm kỹ năng đã học để gắn vào 3 ô mang theo. Di chuyển, đánh thường, bình máu và nội tại class luôn có. Đổi đồ/học kỹ năng trước trận hoặc sau khi kết thúc trận.

[Quy tắc trang bị và cây kỹ năng](docs/CHARACTER_AND_SKILLS.md) · [Registry hiệu ứng core dùng chung](docs/CORE_EFFECTS.md).

[14 chỉ số, khoảng sát thương, thời lượng theo người tạo và toàn bộ cây kỹ năng](docs/CLASS_BALANCE.md).

## Chơi bằng một tệp HTML

Tải `dist/Remnant-of-the-Empire.html` về máy rồi mở bằng trình duyệt. Tệp chứa toàn bộ giao diện, dữ liệu class, mã game và hình vẽ; không cần máy chủ hoặc mạng.

## Chạy trên máy

Cần Python 3 và trình duyệt hiện đại:

```sh
git clone https://github.com/nathantran0498/remnant-empire.git
cd remnant-empire
python3 -m http.server 5173 --directory dist
```

Mở http://localhost:5173. Trên Windows có thể thay `python3` bằng `py`.

## Điều khiển

- Chọn **Di chuyển ở thanh dưới**, bấm vị trí trống để chọn, bấm lại điểm đó để mở menu tại điểm đến, rồi chọn **✓ Xác nhận**. Đường đi tự vòng chướng ngại; quãng đường tùy class.
- Chọn kỹ năng, bấm địch hoặc bảng tên để chọn; bấm lại để mở **✓ Xác nhận / ✕ Hủy** trên mục tiêu. Có thể chọn địch trước rồi chọn kỹ năng.
- Bấm bản thân chỉ xem thông tin, không mở menu kỹ năng. Kỹ năng tự dùng mở xác nhận trên nhân vật ngay khi chọn ở thanh dưới.
- AOE xem trước vùng ảnh hưởng. Bẫy Ranger đặt trên đất trống và kích hoạt khi địch đi qua; tối đa 2 bẫy tồn tại 3 vòng.
- Hình tròn xanh trên nút kỹ năng là **Action**; hình thoi cam là **Bonus Action**. Biểu tượng rỗng trong thanh tài nguyên thể hiện hành động đã dùng.
- **Kết thúc lượt** để các đơn vị tiếp theo hành động. Nhanh nhẹn cao đi trước; Tốc độ là ngân sách mét riêng. Có tốc độ ×2.
- Chiến thắng nhận XP; chọn **Trận tiếp theo** để áp dụng cấp và kỹ năng mới.
- **Đổi nhân vật** mở lại màn hình tạo nhân vật; **Trở lại trận** giữ nguyên trận hiện tại.

Phím tắt: **1–6** chọn hành động, **M** di chuyển, **Enter** mở xác nhận/bấm tiếp để thi triển, **Esc** hủy. **Space** kết thúc lượt khi không có nút được lấy nét. Phím tắt chiến đấu không hoạt động trong màn hình tạo nhân vật hoặc hộp thoại.

## Cấu trúc

```text
dist/
  index.html                  Giao diện, tạo nhân vật và cây kỹ năng
  style.css                   Bố cục responsive, nút nền sáng
  classes.js                  Dữ liệu 6 class, tăng trưởng, kỹ năng và công thức
  progression.js              Độ hiếm, affix, hiệu ứng core, cộng chỉ số và điểm kỹ năng
  ui.js                       Tooltip, danh sách chọn, hộp thoại và điều phối lớp nổi
  menus.js                    Thanh điều hướng, nhân vật, trang bị, cây kỹ năng và bubble
  game.js                     Chiến đấu, đường đi, trạng thái, AI và hoạt ảnh
  Remnant-of-the-Empire.html   Bản HTML độc lập được tạo từ các tệp trên
docs/CLASS_BALANCE.md          Bảng cân bằng sinh từ dữ liệu class
scripts/                      Tạo bản HTML và tài liệu chỉ số
tests/                        Kiểm thử DOM, tương tác và công thức
.openai/hosting.json           Cấu hình bản chơi thử trên Sites
```

Có thể đưa nội dung `dist/` lên dịch vụ web tĩnh. Bản nhiều tệp dùng Google Fonts, có phông dự phòng; bản HTML độc lập không phụ thuộc mạng.

## Phát triển và kiểm tra

Thư viện kiểm thử chỉ dùng khi phát triển, không cần để chơi:

```sh
npm ci
npm test
npm run check
npm run build:standalone
node scripts/export-class-balance.mjs
```

Kiểm thử gồm tạo tên/class, chỉ số sáu class, chọn mục tiêu, xác nhận tại chỗ, bẫy cắt đường di chuyển, lửa–băng, HP chuyển hóa, thắng trận/lên cấp, độ hiếm, giới hạn dòng thường/đặc biệt, cộng phần trăm, lọc/thay/tháo trang bị, bubble, bậc/điểm/điều kiện kỹ năng và lưu/tiếp tục. Các hiệu ứng trang bị có kiểm thử kích hoạt và thời điểm tick.

## Phạm vi

Bản đồ 20 × 12 m, một nhân vật và ba địch tăng chỉ số theo cấp. Trận mới hồi đầy Máu và Năng lượng theo class. Đầu mỗi lượt, hồi đúng Nội năng, không vượt Năng lượng tối đa. Mỗi lượt có 1 Action và 1 Bonus Action. Chính xác đối kháng Né tránh bằng một lần kiểm tra trúng. Kỹ năng có khoảng sát thương tối thiểu–tối đa; chí mạng cơ bản gây tổng 125%. Giáp, Kháng phép và Giảm thương áp dụng trước khi làm tròn xuống một lần; đòn trúng tối thiểu 1 sát thương. Có khiên, hồi máu, choáng, bất động, làm chậm, phá giáp, sơ hở, cháy, chảy máu và nguyền.

Đây là nền cân bằng PvE để chơi thử; chưa kiểm chứng cân bằng PvP. Cửa hàng, hệ thống rơi đồ/kinh tế, boss, chiến dịch nhiều bản đồ và đồng bộ tài khoản chưa triển khai.

## Quy ước chỉ số và hiệu ứng v0.8

- Sức mạnh, Nội lực, Giáp, Kháng phép, Chính xác, Né tránh, Máu, Năng lượng, Nội năng, Nhanh nhẹn, Tốc độ, Tỉ lệ chí mạng, Sát thương chí mạng, Giảm thương đều có trong bảng nhân vật.
- Hồi phục dùng được lên bản thân hoặc đồng đội trong 3 m (`S/3 m`); bản đồ hiện chỉ có một nhân vật người chơi.
- Hiệu ứng lưu người tạo. Đầu lượt kế tiếp của người tạo giảm thời lượng; lượt người nhận không giảm bộ đếm. Core Trúng Độc/Chảy Máu/Thiêu Đốt gây sát thương ở đầu lượt nạn nhân khi trạng thái còn hiệu lực. Tự hồi phục 3 lượt có 3 lần tick ở 3 lượt kế tiếp của người tạo, không trừ ngay khi thi triển.
- Nhanh nhẹn quyết định thứ tự lượt; Tốc độ quyết định quãng đường tối đa. Chính xác và Né tránh là điểm đối kháng, không phải hai tỷ lệ phần trăm độc lập.
- Nhân vật cũ tiếp tục được; điểm và kỹ năng được kiểm tra lại theo luật mới. Trang bị, bậc kỹ năng và bộ kỹ năng tự lưu cục bộ.
- Dòng đặc biệt tính chung vào số dòng thêm theo độ hiếm, tối đa một dòng đặc biệt mỗi món. Phần trăm tăng cùng chỉ số được cộng, không nhân dây chuyền.

### Hiển thị chiến đấu v0.7

- Tên trên chiến trường không có nền hộp; vùng chọn nhân vật vẫn lớn.
- Có ba loại sát thương: Vật lý (đỏ), Phép (xanh dương), Chuẩn (trắng). Chí mạng cam, đậm hơn. Chuẩn chỉ giảm bởi Giảm thương; khiên có thể hấp thụ trước Máu.
- Paladin và Warlock có cả kỹ năng vật lý lẫn phép trong bộ; mỗi kỹ năng có một loại sát thương chính. Sát thương phép phụ của Paladin là lần sát thương riêng.
- Hiệu ứng có lợi/bất lợi là các chip xanh lá/đỏ, chữ trắng. Hover/lấy nét/bấm để xem tác dụng, người gây và số lượt còn lại.
- Bubble cây kỹ năng giữ ổn định khi đi qua các phần của cùng ô. So sánh bậc tính trực tiếp lượng khiên, tiện ích và bị động Tinh thông/Di sản, kèm xem trước bậc 1→2 của kỹ năng chưa học.

### Hồi chiêu, hiệu ứng và chọn mục tiêu v0.8

- Hồi N lượt nghĩa là bỏ qua N lượt riêng trọn vẹn sau lượt dùng kỹ năng. Hồi 1: dùng ở T1, chờ T2, dùng lại ở T3. Số lượt trên nút và điều kiện dùng chung một bộ đếm; lượt địch không rút ngắn thời gian chờ.
- Mỗi hiệu ứng bất lợi từ kỹ năng có xác suất riêng sau khi trúng, kể cả AOE, bẫy và hào quang. Đạn lửa có 40% Thiêu Đốt ở bậc 1, tăng 5 điểm % mỗi bậc. Các dòng đặc biệt trang bị giữ tỷ lệ 2–5% riêng.
- Chính xác và Né tránh dùng đúng tỷ lệ đối kháng, không áp giới hạn ngầm 5%–98%. Giao diện không hiển thị công thức.
- Chọn mục tiêu chỉ giữ vòng tròn vàng dưới chân; bỏ viền hộp, nền sáng và dấu chọn trước tên. Vùng bấm vẫn giữ nguyên kích thước.

### Nhận diện pop-up và bubble v0.9

[Bảng rà soát toàn bộ lớp nổi và quy ước giao diện](docs/UI_SURFACES.md).

- Không dùng thuộc tính title để tạo tooltip mặc định. Nút kỹ năng, trạng thái bị khóa, chỉ số, Action/Bonus, thứ tự lượt và tên đơn vị dùng tooltip của game.
- Bộ chọn cấp dùng combobox/listbox riêng; phần select dữ liệu được ẩn hoàn toàn, không mở menu của trình duyệt.
- Tooltip, trang bị, cây kỹ năng, xác nhận, hướng dẫn, hiệu ứng, thông báo và kết quả dùng cùng bảng màu xanh rừng–vàng cổ–kem, chữ Be Vietnam Pro/Cormorant Garamond. Hiệu ứng giữ sắc đỏ/xanh lá theo bất lợi/có lợi.
- Nút kỹ năng bị khóa vẫn đọc được thông tin và lý do bằng hover, bàn phím hoặc chạm. Tooltip không thêm một bước xác nhận cho hành động đang khả dụng.
- Esc đóng lớp nổi trên cùng; hộp hướng dẫn giữ vòng Tab và trả focus khi đóng. Bubble không mất khi nâng/gắn kỹ năng hoặc trang bị bên trong; bấm ngoài để đóng thông tin. Tooltip và danh sách chọn được giữ trong giới hạn màn hình.
- Form đặt tên dùng thông báo lỗi riêng; không dùng alert/confirm/prompt hoặc bong bóng kiểm tra form của trình duyệt.
