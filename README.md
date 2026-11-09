# Remnant of the Empire

Bản thử RPG chiến thuật theo lượt chạy trong trình duyệt, sử dụng HTML, CSS, JavaScript và Canvas 2D. Không cần cài thư viện hoặc build để chơi.

## Bắt đầu

Nhập tên nhân vật, chọn **Fighter, Paladin, Rogue, Ranger, Warlock hoặc Wizard**, rồi bấm **Bắt đầu hành trình**. Cấp mặc định là 1; có thể chọn cấp thử nghiệm 5/10/15/20 để so sánh tăng trưởng. Tên, class, bộ kỹ năng, cấp và XP được lưu cục bộ trên thiết bị; nút Tiếp tục khôi phục nhân vật đã lưu.

Mỗi class có nội tại, 3 nhánh kỹ năng, 6 kỹ năng chủ động mở theo cấp, và nâng nội tại ở cấp 15/20. Xem **Chỉ số & Cây kỹ năng** để xem tăng trưởng tới cấp 20 và chọn 3 kỹ năng mang vào trận. Di chuyển, đánh thường, bình máu và nội tại luôn có. Đổi bộ kỹ năng trước khi thực hiện hành động đầu tiên hoặc khi trận đã kết thúc.

[Chỉ số nền, tăng trưởng, công thức và toàn bộ cây kỹ năng](docs/CLASS_BALANCE.md).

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
- **Kết thúc lượt** để từng địch suy nghĩ, di chuyển và tấn công. Có tốc độ ×2.
- Chiến thắng nhận XP; chọn **Trận tiếp theo** để áp dụng cấp và kỹ năng mới.
- **Đổi nhân vật** mở lại màn hình tạo nhân vật; **Trở lại trận** giữ nguyên trận hiện tại.

Phím tắt: **1–6** chọn hành động, **M** di chuyển, **Enter** mở xác nhận/bấm tiếp để thi triển, **Esc** hủy. **Space** kết thúc lượt khi không có nút được lấy nét. Phím tắt chiến đấu không hoạt động trong màn hình tạo nhân vật hoặc hộp thoại.

## Cấu trúc

```text
dist/
  index.html                  Giao diện, tạo nhân vật và cây kỹ năng
  style.css                   Bố cục responsive, nút nền sáng
  classes.js                  Dữ liệu 6 class, tăng trưởng, kỹ năng và công thức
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

Kiểm thử gồm tạo tên/class, chỉ số sáu class, chọn mục tiêu, xác nhận tại chỗ, kỹ năng tự dùng, bẫy cắt đường di chuyển, lửa–băng, HP chuyển hóa, trang bị kỹ năng, lưu/tiếp tục và công thức kháng/tăng trưởng.

## Phạm vi

Bản đồ 20 × 12 m, một nhân vật và ba địch tăng chỉ số theo cấp. Trận mới hồi đầy HP và khởi đầu 4 mana; hồi 2 từ lượt thứ hai, tối đa 6. Mỗi lượt có 1 Action và 1 Bonus Action. Đòn hợp lệ luôn trúng trong bản thử, có chí mạng; sát thương vật lý và phép tính kháng riêng. Có khiên, hồi máu, choáng, bất động, làm chậm, phá giáp, sơ hở, cháy, chảy máu và nguyền.

Đây là nền cân bằng PvE để chơi thử; chưa kiểm chứng cân bằng PvP. Cửa hàng, trang bị, boss, chiến dịch nhiều bản đồ và đồng bộ tài khoản chưa triển khai.
