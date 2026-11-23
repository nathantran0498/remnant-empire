# Trang bị Lv1–60 · v0.52.0

Nguồn: tài liệu trang bị chỉnh sửa do người dùng gửi. 126 mẫu, 756 biến thể độ hiếm; giữ nguyên ID và thứ tự 75 mẫu cũ để bảo toàn save và seed dòng phụ.

## Các mốc đã được xác nhận

- Huyễn Ảnh Ma Cung: Lv50.
- Huyễn Ảnh Ma Thư: Lv50.
- Xích Hồn Ma Thư: Lv60.
- Nhẫn Đồ Ma: Lv55.
- Nhẫn Phục Yêu: Lv55.

## Các mẫu cũ được sửa

- `necklace-pearl` → Dây chuyền ngọc trai, Lv10: Nội lực +3, Nội năng +0,5.
- `necklace-gem` → Dây chuyền bảo thạch, Lv20: Nội lực +6, Nội năng +0,5.
- `necklace-silver` → Dây Chuyền Địa Hạt, Lv30: Sức mạnh +10, Tỉ lệ chí mạng +1.
- `necklace-agate` → Dây Chuyền Thiên Sa, Lv30: Nội lực +10, Nội năng +1.
- `ring-green` → Nhẫn lục thạch, Lv25: Sát thương chí mạng +1,5.
- `ring-gem` → Nhẫn bảo thạch, Lv25: Năng lượng +1,5.

## Quy tắc chung

- Chỉ số hiển thị trên trang bị và nhân vật: điểm làm tròn xuống thành số nguyên dương (tối thiểu 1), tỷ lệ giữ một chữ số thập phân; dữ liệu tính toán vẫn giữ phần lẻ.
- Chỉ số Common theo tài liệu. Mỗi độ hiếm dùng hệ số 1 / 1.10 / 1.15 / 1.21 / 1.32 / 1.45 và mức tăng tối thiểu đã có.
- Giá Common = 15 × (cấp yêu cầu + 1) Relz. Giá các độ hiếm = floor(giá Common × hệ số); bán lại bằng một nửa, làm tròn xuống.
- Giữ pool chỉ số thêm và ngân sách dòng: Common 0; Uncommon 1 cơ bản; Rare 2 cơ bản; Epic 2 cơ bản + 1 đặc biệt; Legendary 3 + 1; Mythic 4 + 1.
- Mở công thức chế tạo tới Lv60, giữ loại/số lượng nguyên liệu theo slot và phí 75% giá Common. Arch chỉ bán Common.
- Icon mới: 53 hình (51 mẫu mới và hai dây chuyền đổi tên), bốn atlas WebP 4×4. Trang bị Lv40+ có trang trí cao cấp hơn; không thay thế màu viền độ hiếm.

## Catalog Common

| ID | Tên | Slot | Lv | Class | Chỉ số Common | Giá Relz |
|---|---|---|---:|---|---|---:|
| weapon-fighter-1 | Kiếm tân thủ | weapon | 1 | Fighter | Sức mạnh +5 | 30 |
| weapon-fighter-5 | Kiếm đồng | weapon | 5 | Fighter | Sức mạnh +9 | 90 |
| weapon-fighter-10 | Đoản kiếm | weapon | 10 | Fighter | Sức mạnh +14 | 165 |
| weapon-fighter-20 | Tinh thiết kiếm | weapon | 20 | Fighter | Sức mạnh +21 | 315 |
| weapon-fighter-30 | Bạch kim kiếm | weapon | 30 | Fighter | Sức mạnh +30 | 465 |
| weapon-paladin-1 | Chùy tân thủ | weapon | 1 | Paladin | Sức mạnh +4, Nội lực +1 | 30 |
| weapon-paladin-5 | Chùy đồng | weapon | 5 | Paladin | Sức mạnh +7, Nội lực +2 | 90 |
| weapon-paladin-10 | Chùy gai | weapon | 10 | Paladin | Sức mạnh +10, Nội lực +4 | 165 |
| weapon-paladin-20 | Tinh thiết chùy | weapon | 20 | Paladin | Sức mạnh +15, Nội lực +6 | 315 |
| weapon-paladin-30 | Bạch kim chùy | weapon | 30 | Paladin | Sức mạnh +21, Nội lực +9 | 465 |
| weapon-rogue-1 | Song đao tân thủ | weapon | 1 | Rogue | Sức mạnh +5 | 30 |
| weapon-rogue-5 | Song đao đồng | weapon | 5 | Rogue | Sức mạnh +9 | 90 |
| weapon-rogue-10 | Song đao gai | weapon | 10 | Rogue | Sức mạnh +14 | 165 |
| weapon-rogue-20 | Song đao bạch ngân | weapon | 20 | Rogue | Sức mạnh +21 | 315 |
| weapon-rogue-30 | Song đao truy sát | weapon | 30 | Rogue | Sức mạnh +30 | 465 |
| weapon-ranger-1 | Cung tân thủ | weapon | 1 | Ranger | Sức mạnh +5 | 30 |
| weapon-ranger-5 | Cung gỗ sồi | weapon | 5 | Ranger | Sức mạnh +9 | 90 |
| weapon-ranger-10 | Đồng trường cung | weapon | 10 | Ranger | Sức mạnh +14 | 165 |
| weapon-ranger-20 | Bạch ngân cung | weapon | 20 | Ranger | Sức mạnh +21 | 315 |
| weapon-ranger-30 | Bạch kim cung | weapon | 30 | Ranger | Sức mạnh +30 | 465 |
| weapon-warlock-1 | Sách tân thủ | weapon | 1 | Warlock | Sức mạnh +1, Nội lực +4 | 30 |
| weapon-warlock-5 | Sách phép cũ nát | weapon | 5 | Warlock | Sức mạnh +2, Nội lực +7 | 90 |
| weapon-warlock-10 | Sách phép tập sự | weapon | 10 | Warlock | Sức mạnh +4, Nội lực +10 | 165 |
| weapon-warlock-20 | Sách phép nâng cao | weapon | 20 | Warlock | Sức mạnh +6, Nội lực +15 | 315 |
| weapon-warlock-30 | Sách phép cội nguồn | weapon | 30 | Warlock | Sức mạnh +9, Nội lực +21 | 465 |
| weapon-wizard-1 | Trượng tân thủ | weapon | 1 | Wizard | Nội lực +5 | 30 |
| weapon-wizard-5 | Trượng gỗ sồi | weapon | 5 | Wizard | Nội lực +9 | 90 |
| weapon-wizard-10 | Đồng thanh trượng | weapon | 10 | Wizard | Nội lực +14 | 165 |
| weapon-wizard-20 | Tinh thiết trượng | weapon | 20 | Wizard | Nội lực +21 | 315 |
| weapon-wizard-30 | Bạch kim trượng | weapon | 30 | Wizard | Nội lực +30 | 465 |
| armor-heavy-1 | Tân thủ khải | armor | 1 | Fighter / Paladin | Giáp +3, Kháng phép +1 | 30 |
| armor-heavy-5 | Thanh đồng khải | armor | 5 | Fighter / Paladin | Giáp +5, Kháng phép +3 | 90 |
| armor-heavy-15 | Tinh thiết khải | armor | 15 | Fighter / Paladin | Giáp +9, Kháng phép +5 | 240 |
| armor-heavy-25 | Bạch ngân khải | armor | 25 | Fighter / Paladin | Giáp +15, Kháng phép +7 | 390 |
| helmet-heavy-1 | Tân thủ khôi | helmet | 1 | Fighter / Paladin | Giáp +2, Máu +10 | 30 |
| helmet-heavy-5 | Thanh đồng khôi | helmet | 5 | Fighter / Paladin | Giáp +4, Máu +15 | 90 |
| helmet-heavy-10 | Tinh thiết khôi | helmet | 10 | Fighter / Paladin | Giáp +6, Máu +20 | 165 |
| helmet-heavy-20 | Bạch ngân khôi | helmet | 20 | Fighter / Paladin | Giáp +10, Máu +28 | 315 |
| helmet-heavy-30 | Bạch kim khôi | helmet | 30 | Fighter / Paladin | Giáp +14, Máu +36 | 465 |
| armor-light-1 | Tân thủ giáp | armor | 1 | Rogue / Ranger | Giáp +2, Kháng phép +2 | 30 |
| armor-light-5 | Thanh đồng giáp | armor | 5 | Rogue / Ranger | Giáp +4, Kháng phép +4 | 90 |
| armor-light-15 | Tinh thiết giáp | armor | 15 | Rogue / Ranger | Giáp +7, Kháng phép +7 | 240 |
| armor-light-25 | Bạch ngân giáp | armor | 25 | Rogue / Ranger | Giáp +11, Kháng phép +11 | 390 |
| helmet-light-1 | Tân thủ mạo | helmet | 1 | Rogue / Ranger | Giáp +1, Kháng phép +1 | 30 |
| helmet-light-5 | Thanh đồng mạo | helmet | 5 | Rogue / Ranger | Giáp +2, Kháng phép +2 | 90 |
| helmet-light-10 | Tinh thiết mạo | helmet | 10 | Rogue / Ranger | Giáp +3, Kháng phép +3 | 165 |
| helmet-light-20 | Bạch ngân mạo | helmet | 20 | Rogue / Ranger | Giáp +5, Kháng phép +5 | 315 |
| helmet-light-30 | Bạch kim mạo | helmet | 30 | Rogue / Ranger | Giáp +7, Kháng phép +7 | 465 |
| armor-cloth-1 | Tân thủ y | armor | 1 | Warlock / Wizard | Giáp +1, Kháng phép +3 | 30 |
| armor-cloth-5 | Thanh đồng y | armor | 5 | Warlock / Wizard | Giáp +3, Kháng phép +5 | 90 |
| armor-cloth-15 | Tinh thiết y | armor | 15 | Warlock / Wizard | Giáp +5, Kháng phép +9 | 240 |
| armor-cloth-25 | Bạch ngân y | armor | 25 | Warlock / Wizard | Giáp +7, Kháng phép +15 | 390 |
| helmet-cloth-1 | Tân thủ quan | helmet | 1 | Warlock / Wizard | Kháng phép +2, Năng lượng +1 | 30 |
| helmet-cloth-5 | Thanh đồng quan | helmet | 5 | Warlock / Wizard | Kháng phép +4, Năng lượng +1 | 90 |
| helmet-cloth-10 | Tinh thiết quan | helmet | 10 | Warlock / Wizard | Kháng phép +6, Năng lượng +2 | 165 |
| helmet-cloth-20 | Bạch ngân quan | helmet | 20 | Warlock / Wizard | Kháng phép +10, Năng lượng +3 | 315 |
| helmet-cloth-30 | Bạch kim quan | helmet | 30 | Warlock / Wizard | Kháng phép +14, Năng lượng +3 | 465 |
| gloves-1 | Găng tay tân thủ | gloves | 1 | Fighter / Paladin / Rogue / Ranger / Warlock / Wizard | Chính xác +3 | 30 |
| gloves-5 | Găng tay da thú | gloves | 5 | Fighter / Paladin / Rogue / Ranger / Warlock / Wizard | Chính xác +7 | 90 |
| gloves-15 | Găng tay tinh thiết | gloves | 15 | Fighter / Paladin / Rogue / Ranger / Warlock / Wizard | Chính xác +11 | 240 |
| gloves-25 | Găng tay bạch ngân | gloves | 25 | Fighter / Paladin / Rogue / Ranger / Warlock / Wizard | Chính xác +16 | 390 |
| boots-1 | Giày tân thủ | boots | 1 | Fighter / Paladin / Rogue / Ranger / Warlock / Wizard | Né tránh +2 | 30 |
| boots-5 | Giày da thú | boots | 5 | Fighter / Paladin / Rogue / Ranger / Warlock / Wizard | Né tránh +4 | 90 |
| boots-15 | Giày tinh thiết | boots | 15 | Fighter / Paladin / Rogue / Ranger / Warlock / Wizard | Né tránh +7 | 240 |
| boots-25 | Giày bạch ngân | boots | 25 | Fighter / Paladin / Rogue / Ranger / Warlock / Wizard | Né tránh +10 | 390 |
| necklace-shell | Dây chuyền vỏ sò | necklace | 10 | Fighter / Paladin / Rogue / Ranger / Warlock / Wizard | Sức mạnh +3, Tỉ lệ chí mạng +0,5% | 165 |
| necklace-pearl | Dây chuyền ngọc trai | necklace | 10 | Fighter / Paladin / Rogue / Ranger / Warlock / Wizard | Nội lực +3, Nội năng +0,5 | 165 |
| necklace-green | Dây chuyền lục thạch | necklace | 20 | Fighter / Paladin / Rogue / Ranger / Warlock / Wizard | Sức mạnh +6, Tỉ lệ chí mạng +0,5% | 315 |
| necklace-gem | Dây chuyền bảo thạch | necklace | 20 | Fighter / Paladin / Rogue / Ranger / Warlock / Wizard | Nội lực +6, Nội năng +0,5 | 315 |
| necklace-silver | Dây Chuyền Địa Hạt | necklace | 30 | Fighter / Paladin / Rogue / Ranger / Warlock / Wizard | Sức mạnh +10, Tỉ lệ chí mạng +1% | 465 |
| necklace-agate | Dây Chuyền Thiên Sa | necklace | 30 | Fighter / Paladin / Rogue / Ranger / Warlock / Wizard | Nội lực +10, Nội năng +1 | 465 |
| ring-shell | Nhẫn vỏ sò | ring | 15 | Fighter / Paladin / Rogue / Ranger / Warlock / Wizard | Sát thương chí mạng +1% | 240 |
| ring-pearl | Nhẫn ngọc trai | ring | 15 | Fighter / Paladin / Rogue / Ranger / Warlock / Wizard | Năng lượng +1 | 240 |
| ring-green | Nhẫn lục thạch | ring | 25 | Fighter / Paladin / Rogue / Ranger / Warlock / Wizard | Sát thương chí mạng +1,5% | 390 |
| ring-gem | Nhẫn bảo thạch | ring | 25 | Fighter / Paladin / Rogue / Ranger / Warlock / Wizard | Năng lượng +1,5 | 390 |
| weapon-fighter-40 | Vọng Tinh Kiếm | weapon | 40 | Fighter | Sức mạnh +40 | 615 |
| weapon-fighter-50 | Huyễn Ảnh Ma Kiếm | weapon | 50 | Fighter | Sức mạnh +52 | 765 |
| weapon-fighter-60 | Xích Hồn Ma Kiếm | weapon | 60 | Fighter | Sức mạnh +64 | 915 |
| weapon-paladin-40 | Vọng Tinh Chùy | weapon | 40 | Paladin | Sức mạnh +28, Nội lực +12 | 615 |
| weapon-paladin-50 | Huyễn Ảnh Ma Chùy | weapon | 50 | Paladin | Sức mạnh +37, Nội lực +15 | 765 |
| weapon-paladin-60 | Xích Hồn Ma Chùy | weapon | 60 | Paladin | Sức mạnh +46, Nội lực +18 | 915 |
| weapon-rogue-40 | Vọng Tinh Song Đao | weapon | 40 | Rogue | Sức mạnh +40 | 615 |
| weapon-rogue-50 | Huyễn Ảnh Ma Đao | weapon | 50 | Rogue | Sức mạnh +52 | 765 |
| weapon-rogue-60 | Xích Hồn Ma Đao | weapon | 60 | Rogue | Sức mạnh +64 | 915 |
| weapon-ranger-40 | Vọng Tinh Cung | weapon | 40 | Ranger | Sức mạnh +40 | 615 |
| weapon-ranger-50 | Huyễn Ảnh Ma Cung | weapon | 50 | Ranger | Sức mạnh +52 | 765 |
| weapon-ranger-60 | Xích Hồn Ma Cung | weapon | 60 | Ranger | Sức mạnh +64 | 915 |
| weapon-warlock-40 | Vọng Tinh Thư | weapon | 40 | Warlock | Sức mạnh +12, Nội lực +28 | 615 |
| weapon-warlock-50 | Huyễn Ảnh Ma Thư | weapon | 50 | Warlock | Sức mạnh +15, Nội lực +37 | 765 |
| weapon-warlock-60 | Xích Hồn Ma Thư | weapon | 60 | Warlock | Sức mạnh +18, Nội lực +46 | 915 |
| weapon-wizard-40 | Vọng Tinh Trượng | weapon | 40 | Wizard | Nội lực +40 | 615 |
| weapon-wizard-50 | Huyễn Ảnh Ma Trượng | weapon | 50 | Wizard | Nội lực +52 | 765 |
| weapon-wizard-60 | Xích Hồn Ma Trượng | weapon | 60 | Wizard | Nội lực +64 | 915 |
| helmet-heavy-45 | Vọng Tinh Khôi | helmet | 45 | Fighter / Paladin | Giáp +18, Máu +46 | 690 |
| helmet-light-45 | Vọng Tinh Mạo | helmet | 45 | Rogue / Ranger | Giáp +9, Kháng phép +9 | 690 |
| helmet-cloth-45 | Vọng Tinh Quan | helmet | 45 | Warlock / Wizard | Kháng phép +18, Năng lượng +3 | 690 |
| helmet-heavy-55 | Huyễn Ảnh Thần Khôi | helmet | 55 | Fighter / Paladin | Giáp +22, Máu +48 | 840 |
| helmet-light-55 | Huyễn Ảnh Kim Mạo | helmet | 55 | Rogue / Ranger | Giáp +11, Kháng phép +11 | 840 |
| helmet-cloth-55 | Huyễn Ảnh Vân Quan | helmet | 55 | Warlock / Wizard | Kháng phép +22, Năng lượng +4 | 840 |
| armor-heavy-35 | Bạch Kim Khải | armor | 35 | Fighter / Paladin | Giáp +22, Kháng phép +10 | 540 |
| armor-light-35 | Bạch Kim Giáp | armor | 35 | Rogue / Ranger | Giáp +16, Kháng phép +16 | 540 |
| armor-cloth-35 | Bạch Kim Y | armor | 35 | Warlock / Wizard | Giáp +10, Kháng phép +22 | 540 |
| armor-heavy-45 | Vọng Tinh Khải | armor | 45 | Fighter / Paladin | Giáp +31, Kháng phép +13 | 690 |
| armor-light-45 | Vọng Tinh Giáp | armor | 45 | Rogue / Ranger | Giáp +22, Kháng phép +22 | 690 |
| armor-cloth-45 | Vọng Tinh Y | armor | 45 | Warlock / Wizard | Giáp +13, Kháng phép +31 | 690 |
| armor-heavy-55 | Huyễn Ảnh Thần Khải | armor | 55 | Fighter / Paladin | Giáp +42, Kháng phép +16 | 840 |
| armor-light-55 | Huyễn Ảnh Kim Giáp | armor | 55 | Rogue / Ranger | Giáp +29, Kháng phép +29 | 840 |
| armor-cloth-55 | Huyễn Ảnh Vân Y | armor | 55 | Warlock / Wizard | Giáp +16, Kháng phép +42 | 840 |
| gloves-35 | Găng tay bạch kim | gloves | 35 | Fighter / Paladin / Rogue / Ranger / Warlock / Wizard | Chính xác +21 | 540 |
| gloves-45 | Găng tay Vọng tinh | gloves | 45 | Fighter / Paladin / Rogue / Ranger / Warlock / Wizard | Chính xác +27 | 690 |
| gloves-55 | Găng tay Huyễn Ảnh | gloves | 55 | Fighter / Paladin / Rogue / Ranger / Warlock / Wizard | Chính xác +33 | 840 |
| boots-35 | Giày Bạch Kim | boots | 35 | Fighter / Paladin / Rogue / Ranger / Warlock / Wizard | Né tránh +14 | 540 |
| boots-45 | Giày Vọng Tinh | boots | 45 | Fighter / Paladin / Rogue / Ranger / Warlock / Wizard | Né tránh +18 | 690 |
| boots-55 | Giày Huyễn Ảnh | boots | 55 | Fighter / Paladin / Rogue / Ranger / Warlock / Wizard | Né tránh +23 | 840 |
| ring-earth | Nhẫn Địa Hạt | ring | 35 | Fighter / Paladin / Rogue / Ranger / Warlock / Wizard | Sát thương chí mạng +2% | 540 |
| ring-sky | Nhẫn Thiên Sa | ring | 35 | Fighter / Paladin / Rogue / Ranger / Warlock / Wizard | Năng lượng +2 | 540 |
| ring-blood | Nhẫn Ngưng Huyết | ring | 45 | Fighter / Paladin / Rogue / Ranger / Warlock / Wizard | Sát thương chí mạng +2,5% | 690 |
| ring-vital | Nhẫn Tinh Khí | ring | 45 | Fighter / Paladin / Rogue / Ranger / Warlock / Wizard | Năng lượng +2,5 | 690 |
| ring-demonslayer | Nhẫn Đồ Ma | ring | 55 | Fighter / Paladin / Rogue / Ranger / Warlock / Wizard | Sát thương chí mạng +3% | 840 |
| ring-ward | Nhẫn Phục Yêu | ring | 55 | Fighter / Paladin / Rogue / Ranger / Warlock / Wizard | Năng lượng +3 | 840 |
| necklace-blood | Dây Chuyền Ngưng Huyết | necklace | 40 | Fighter / Paladin / Rogue / Ranger / Warlock / Wizard | Sức mạnh +15, Tỉ lệ chí mạng +1,5% | 615 |
| necklace-vital | Dây Chuyền Tinh Khí | necklace | 40 | Fighter / Paladin / Rogue / Ranger / Warlock / Wizard | Nội lực +15, Nội năng +1,5 | 615 |
| necklace-demonslayer | Dây chuyền Đồ Ma | necklace | 50 | Fighter / Paladin / Rogue / Ranger / Warlock / Wizard | Sức mạnh +21, Tỉ lệ chí mạng +1,5% | 765 |
| necklace-ward | Dây Chuyền Phục Yêu | necklace | 50 | Fighter / Paladin / Rogue / Ranger / Warlock / Wizard | Nội lực +21, Nội năng +1,5 | 765 |
| necklace-auspice | Dây chuyền Tường Thụy | necklace | 60 | Fighter / Paladin / Rogue / Ranger / Warlock / Wizard | Sức mạnh +27, Tỉ lệ chí mạng +2% | 915 |
| necklace-soul | Dây Chuyền Ma Phách | necklace | 60 | Fighter / Paladin / Rogue / Ranger / Warlock / Wizard | Nội lực +27, Nội năng +2 | 915 |

## Kiểm tra phát hành

- Kiểm tra cú pháp toàn bộ mô-đun; build bản web và HTML offline.
- 76 kiểm thử liên quan: catalog, icon, chế tạo/roll, save thử nghiệm, cuộn XP, tăng cấp, rơi đồ, pool chỉ số và Lv60.
- Kiểm tra tăng cấp 30→31 và 59→60 qua thắng combat, Đồng Hành cùng tăng cấp; giữ trang bị và điểm kỹ năng của save cũ.
- Chromium: xem túi đồ, mặc Xích Hồn Ma Kiếm Lv60, mở bubble trang bị, xác nhận ảnh mới và không có lỗi JavaScript; chạy cả client web và HTML độc lập.
- Chỉ số điểm trong bubble và bảng nhân vật được làm tròn xuống thành số nguyên dương; tỷ lệ hiển thị một chữ số thập phân.
