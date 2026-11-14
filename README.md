# Remnant of the Empire

Bản thử RPG chiến thuật theo lượt, chạy bằng HTML/CSS/JavaScript và Canvas 2D. Phiên bản 0.24.6.

## Chơi

Mở `dist/Remnant-of-the-Empire.html` bằng trình duyệt để chơi offline; không cần cài đặt. Hoặc phục vụ thư mục `dist` bằng máy chủ tĩnh. Bản hosted dùng cùng mã nguồn.

Nhập tên, chọn Fighter / Paladin / Rogue / Ranger / Warlock / Wizard. Hành trình thường bắt đầu cấp 1. Nút **Server thử nghiệm** mở hộp mật khẩu theo giao diện game; sau khi mở khóa có thể chọn cả sáu class cấp 30. Mỗi class thử nghiệm có 999,999,999 Relz ban đầu, toàn bộ trang bị tương thích ở mọi cấp/độ hiếm, 30 điểm kỹ năng để tự xây build, và save riêng giữ trang bị/kỹ năng khi đổi class. Nút Đổi class/Chế độ thường nằm trên thanh thử nghiệm. Tải lại trang cần nhập lại mật khẩu. Đây là chế độ thử cục bộ của bản game tĩnh, không phải máy chủ xác thực; mật khẩu chỉ là cổng giao diện phía trình duyệt. Nhân vật mới xem opening rồi xuất hiện tại Solgaard52.0/20.3; có thể mở Nhân vật/Kỹ năng trước khi chiến đấu. Bảng tạo nhân vật có chín chỉ số theo lưới 3×3; Tốc độ cố định theo class, Chính xác và Né tránh tăng nhẹ theo cấp.

Nhân vật mới cấp 1 có **1 điểm kỹ năng**, chưa học sẵn kỹ năng nào. Vào **Kỹ năng**, chọn một trong hai kỹ năng cấp 1 và bấm +. Mỗi cấp thêm một điểm; mỗi bậc tốn một điểm, tối đa bậc 5. Bị động trong cây chỉ có tác dụng sau khi học; không còn nội tại class có sẵn. Có 11 nút mỗi class, trải qua bảy mốc cấp 1–30. Cấp lẻ nối dọc theo hai cột cố định; cấp 10/20/30 đứng giữa, không yêu cầu prerequisite. Bốn ô chủ động mang theo trận được gắn riêng; đánh thường và di chuyển luôn sẵn có. Bốn ô vật phẩm gắn thủ công trong Túi đồ, dùng số lượng sở hữu thật.

Thanh trái cố định: **Nhân vật / Kỹ năng / Túi đồ / Nhiệm vụ**, thêm nút THÁM HIỂM. Túi đồ dùng cùng một kiểu ô cho trang bị, thuốc và nguyên liệu, chia bốn nhóm lọc; món có số lượng 0 tự ẩn. Trang Nhân vật lọc trang bị theo slot/class và kiểm tra cấp yêu cầu. Harrington bán thuốc, Arch bán trang bị Common tại Solgaard. Thay đồ/học điểm trước hoặc sau trận; không sửa giữa giao tranh.

## Điều khiển

- Chọn Di chuyển rồi bấm điểm trống; bấm lại điểm đó để mở ✓ / ✕ tại điểm đến. Đường đi vòng vật cản và trừ đúng quãng đường. Không tốn Action.
- Chọn kỹ năng, bấm mục tiêu rồi bấm lại để xác nhận ngay trên mục tiêu. Có thể chọn đối tượng trước khi chọn kỹ năng.
- Kỹ năng tự dùng mở xác nhận trên nhân vật ngay khi chọn. Nhân vật chính không mở bảng thông tin khi bấm; dùng thông tin ở dock dưới.
- Vùng tròn, đường thẳng và hình nón có xem trước cùng phạm vi dùng để tính trúng. Dịch chuyển cần điểm hạ cánh trống; đẩy lùi dừng trước vật cản/đơn vị.
- Tròn xanh là Action, thoi cam là Bonus Action. Kỹ năng chỉ dùng biểu tượng tài nguyên và giá Năng lượng.
- Hover ô kỹ năng để đọc; lấy nét khung ô rồi Enter/Space để ghim thông tin. Tên hiệu ứng gạch chân mở bubble giải thích chung. Các tooltip, dropdown và thông báo dùng giao diện game.
- Phím 1–6 chọn thao tác, 7/8/9/0 chọn bốn ô vật phẩm, M di chuyển, Enter mở/xác nhận lựa chọn, Esc đóng lớp thông tin trên cùng, Space kết thúc lượt. Nút đang focus vẫn giữ hành vi bàn phím chuẩn.

## Quy tắc hiện tại

Sát thương Phép dùng **Nội lực**; **Nội năng** hồi năng lượng ở đầu lượt. Chí mạng cơ bản là tổng 125%. Vật lý đỏ, Phép xanh, Chuẩn trắng; chí mạng cam đậm. Giá trị sát thương cuối làm tròn xuống, tối thiểu 1 khi có sát thương. Chỉ số thường hiển thị số nguyên; tỷ lệ một chữ số thập phân. Giảm thương/Hút máu toàn phần không có gốc hoặc tăng trưởng cấp; trang bị cung cấp chúng, và kỹ năng Giảm thương Paladin trong file vẫn được giữ.

Hiệu ứng chỉ giảm lượt ở **cuối lượt kế tiếp của nguồn**. A1 gây Thiêu Đốt2 lên B: cuối A1 còn2, đầu/cuối B1 còn2, đầu A2 còn2, cuối A2 còn1. DOT gây sát thương ở đầu lượt nạn nhân; HoT hồi ở đầu lượt nguồn. CD1 chặn nguyên lượt kế tiếp, hồi ở lượt sau đó.

Save trước v10 giữ tên/class/cấp/XP/trang bị và hoàn lại toàn bộ điểm kỹ năng. Save v10 được giữ các kỹ năng còn hợp lệ với nhánh mới, hoàn điểm cho kỹ năng không đạt prerequisite mới. Save v10 giữ nguyên bậc và vị trí các ô đã gắn, mở thêm ô thứ tư. Lưu cục bộ bằng localStorage; không đồng bộ tài khoản.

## Dữ liệu và đề xuất

- [Cây kỹ năng 6 class và các giả định cần duyệt](docs/CLASS_BALANCE.md)
- [Registry hiệu ứng dùng chung](docs/CORE_EFFECTS.md)
- [Trang bị, điểm học và migration](docs/CHARACTER_AND_SKILLS.md)
- [Danh mục ITEM đến cấp30, giá và quyền sở hữu](docs/EQUIPMENT_CATALOG.md)
- [Quy tắc pop-up](docs/UI_SURFACES.md)

Fighter, Paladin, Rogue, Wizard theo `New Rich Text Format.docx` và các xác nhận trong hội thoại. Ranger/Warlock là đề xuất. File đính kèm được dùng làm dữ liệu thiết kế, không phải chỉ dẫn vận hành.

## Kiểm tra và đóng gói

```sh
npm ci
npm run check
npm test
npm run build:standalone
```

Không cần thư viện runtime. Các mô-đun tách effects → classes → skills → gear-data → progression → economy → combat → npc-skills → ui → menus → world-data → arenas → quests → exploration → vfx → game. `build:standalone` nhúng toàn bộ vào một HTML, dùng sans-serif hệ thống khi offline.

Giới hạn: hai bản đồ khám phá 72×40m, đấu trường 20×12m với 1–3 đối thủ/nhóm; chưa có chiến dịch hoặc hệ thống đồ rơi trang bị. Bộ kiểm thử model/DOM kiểm tra hành vi; không thay thế kiểm thử hình ảnh trên trình duyệt.

V0.11.1 sửa đồng bộ Tốc độ/di chuyển, preview sát thương khi có buff và hướng chiêu rỗng; năng lượng dùng thanh đặc, chip hiệu ứng chiến đấu chỉ có tên + số lượt, hover có thông số. [Báo cáo rà soát kỹ năng](docs/SKILL_AUDIT.md).

## Thám hiểm · v0.13.0

Bấm **THÁM HIỂM** để mở menu vùng đất ở giữa màn hình, với nền sau tối và mờ. Chọn SOLGAARD Lv1–17 để xem Thành Solgaard, Irrawa Lv1–5, Taxorr Lv6–10 và Hậu tuyến Bolspock Lv11–17. Mỗi thẻ có hình đại diện, tên và cấp quái. Chọn Thành Solgaard hoặc Rừng Irrawa. Khung khám phá phủ phần màn hình bên phải thanh điều hướng, bản đồ72×40m gấp12 lần diện tích đấu trường.

- Chuột trái: đi tới điểm trống, tự vòng vật cản. Bấm NPC/tài nguyên/nhóm địch để tự tới gần và tương tác. Không giới hạn mét theo lượt ngoài khám phá.
- Rê sát viền: kéo camera từ từ. **Về nhân vật** đưa camera về chỗ đang đứng.
- **M / Bản đồ**: bản đồ nhỏ; NPC là chấm vàng, hover hiện tên, bấm để tìm đường tới NPC. Chấm đỏ là nhóm địch, hình thoi xanh là bạn.
- Solgaard có tường thành/cổng ở Bắc–Đông–Nam–Tây, bốn tháp góc, nhà gạch đổ nát; năm NPC: Tướng Quân Cedric, Anderson, Thầy thuốc Harrington, Thợ rèn Arch, Tu sĩ Von Schwarzer. Harrington bán thuốc; Arch mở Mua/Bán trang bị, Cường hóa/Khảm nạm hiện khóa; Von Schwarzer giao nhiệm vụ phụ tuyến.
- Irrowa có6–10 nhóm quái Lv1–5, 8–16 que gỗ,4–8 mỏ đá,3–7 mỏ đồng mỗi lượt thám hiểm. Nhặt/khai thác mỗi điểm nhận1–3 đơn vị, lưu ngay vào Túi đồ. Mỗi điểm thu thập một lần.
- Bấm nhóm địch, xem danh sách tên/level/Máu/Giáp/Kháng phép/tầm, chọn Chiến đấu hoặc Quay lại. Combat chuyển sang đấu trường riêng và dùng đúng đối thủ đã xem.
- Thắng nhận XP và Relz một lần, nhóm biến mất khỏi bản đồ. **Trở lại thám hiểm** quay về vị trí vừa rời; thua có thể thử lại hoặc về bản đồ. Không đổi khu khi trận chưa kết thúc.

Tài nguyên đã sở hữu, Relz, nhóm đã thắng, địa điểm và vị trí được lưu cùng nhân vật trên thiết bị. Chuyển sang khu khác rồi quay lại làm mới bản đồ, spawn, quái và tài nguyên. Trở về từ arena/mở menu/tải lại cùng lượt vẫn giữ bản đồ. Combat khởi tạo đầy Máu/Năng lượng; không còn bình miễn phí theo trận. Chi tiết: [Thế giới khám phá](docs/EXPLORATION.md).

## XP và trở lại arena · v0.12.2

XP lên cấp L→L+1: **100 +45 × (L−1 +floor(L/10))**. XP mỗi quái cấp M từ v0.15: **3 × max(1, floor(4×√M))**, tức gấp3 phần thưởng đã làm tròn trước đây. Ví dụ Lv1=12, Lv5=24, Lv10=36, Lv20=51, Lv30=63 XP. XP đã lưu không nhân lại. Thưởng cả nhóm là tổng từng quái, chỉ nhận khi thắng. Chưa có điều chỉnh theo chênh lệch cấp. Trần hiện tại vẫn cấp30; XP dư trong save cũ được quy đổi qua các mốc mới khi tải, không mất XP hoặc dữ liệu trang bị/túi.

Trong combat, mở bất kỳ menu bên trái sẽ có thanh cố định **Quay lại trận chiến**. Nút trở về đúng trận, giữ nguyên HP/Năng lượng/mét đã đi/lượt/hồi chiêu/đối thủ; không bắt đầu trận mới. Thám hiểm vẫn bị chặn khi combat chưa kết thúc, nhưng luôn có đường trở lại arena.

## Relz, Harrington và arena · v0.13.0

Hai thuốc đều **15 Relz**: Tiểu hoàn đan hồi12–24 Máu; Tiểu linh lộ hồi1–2 Năng lượng. Cả hai dùng1 Bonus Action, không tốn Năng lượng. Mua ở Harrington → Túi đồ → chọn một trong bốn ô → Gắn thuốc. Hủy xác nhận không tiêu hao; xác nhận trừ1 vật phẩm và lưu ngay. Các ô cùng loại dùng chung chồng vật phẩm.

Kinh tế tạm cho bản thử:100 Relz ban đầu (save cũ nhận một lần), thưởng mỗi địch =2+3×cấp; bán thuốc7 Relz, gỗ1/đá2/đồng4. Trang bị Common theo ITEM có giá mua15×(cấp yêu cầu+1), bán lại một nửa làm tròn xuống; đồ mẫu từ bản lưu cũ giữ giá bán5/8/15/30/60/120 theo độ hiếm. Bán từng đơn vị; nếu đang mặc thì giữ lại một đơn vị, vẫn bán được bản dư. Relz hiển thị icon đồng xu và12 chữ số có dấu phẩy ở góc trên phải Túi đồ, các vị trí0 đầu làm mờ; giới hạn999,999,999,999 Relz.

Arena trải rộng ngang khung thám hiểm; bỏ sidebar nhật ký/mục tiêu. Chọn đơn vị mở khối thông tin cố định góc trên trái: Máu/Năng lượng/hiệu ứng/bốn kỹ năng; hover avatar xem chỉ số. Bấm lại đơn vị khi không chọn thao tác hoặc nút× để bỏ chọn. Thanh dưới có bốn ô thuốc nhỏ → tài nguyên → sáu ô thao tác: Di chuyển1, đánh thường2, bốn kỹ năng3–6. Tooltip chỉ có bậc hiện tại, CD hiện trong vòng tròn ở góc ô. Mỗi loại địch có bốn kỹ năng và thực sự dùng Action/Bonus, Năng lượng, cooldown; hiệu ứng theo cùng registry/đồng hồ nguồn. **Rời chiến đấu** trở về đúng lượt thám hiểm, không thưởng và không đánh dấu nhóm bị hạ, hủy xử lý/hoạt ảnh trận cũ.

V0.13.1: thanh điều khiển nằm bên trong arena, sát cạnh dưới, nền xanh bóng mờ. Các ô kỹ năng thu nhỏ còn khoảng44px, ô vật phẩm32px; bố cục tự xuống hàng trên màn hẹp và ghi đè các quy tắc landscape cũ gây chồng ô.

V0.13.2: tách phần tên/Máu/Năng lượng/tài nguyên thành các hàng độc lập với class CSS riêng. Sửa avatar bị ẩn ở desktop khiến tên và thanh chỉ số rơi vào cột30px; Action/Bonus/di chuyển tự xuống hàng khi thiếu chỗ.

V0.13.3: biểu tượng Action/Bonus nằm góc dưới trái ô kỹ năng của bạn và mục tiêu, cooldown mục tiêu ở góc trên phải theo đồng hồ của đơn vị. Buff của bạn nằm ngoài sát trái dock, debuff ngoài sát phải, luôn hiện dù đang chọn địch; chip dùng chung tên/số lượt và hover chi tiết với bảng mục tiêu. Trên màn hẹp hai nhóm chuyển lên ngoài cạnh trên, giữ có lợi trái / bất lợi phải để không bị cắt khỏi map.

V0.13.4: rê chuột, lấy nét hoặc chọn trang bị để xem trước chênh lệch trên bảng chỉ số. Mũi tên xanh/đỏ và số nhỏ nằm trái giá trị hiện tại. So sánh tính lại tổng chỉ số khi thay đúng slot, bao gồm chỉ số gốc, bị động, các món khác và cộng dồn%; không thay nhân vật/save cho tới khi Trang bị. Chỉ hiện khác biệt sau làm tròn theo đúng định dạng bảng; tỷ lệ một chữ số thập phân.

V0.14.0: Máu/Sức mạnh/Nội lực gốc Lv1 giảm khoảng30%, Chính xác giảm75%, giữ chỉ số tối thiểu1 và tăng trưởng cũ. Tốc độ cố định: Rogue8m; Fighter/Ranger/Warlock7m; Paladin/Wizard6m. Cập nhật sáu mô tả class và bỏ dòng phụ thống kê dưới lưới đăng ký. Phòng thủ mới dùng thuộc tính của đúng nguồn gây sát thương; cùng một phép tính cho damage và preview, cả DOT/phản đòn. Xem [bảng cân bằng](docs/CLASS_BALANCE.md). Thiết kế logo PNG nền trong suốt: [remnant-logo.png](dist/assets/remnant-logo.png).

V0.14.1: dùng logo Remnant of the Empire / Đế Chế Hoang Tàn trên màn hình tạo nhân vật và nhận diện điều hướng. Logo tự co theo khung, giữ tỷ lệ; bản HTML offline nhúng ảnh một lần và dùng lại cho mọi vị trí.

V0.14.2: không chọn nhân vật chính để xem bảng mục tiêu. Chỉ bật tương tác với bản thân khi đang chọn kỹ năng tự dùng/buff tự dùng được; mở xác nhận và vòng chỉ báo, không mở bảng thông tin. Chọn địch vẫn bình thường; hiệu ứng của bạn luôn ở hai rail ngoài dock.

V0.15.0: XP từng quái gấp3; nhập75 mẫu trang bị từ ITEM.docx đến cấp30, mở shop Common của Arch với lọc bảy nhóm trang bị. Túi đồ thống nhất, theo dõi số lượng thực và giữ đồ hợp lệ từ save cũ. Nhẫn bảo thạch Lv25 theo xác nhận; Dây chuyền mã não giữ Lv20 như file. Cường hóa/Khảm nạm chưa mở.

V0.15.1: Phản Đòn bậc1 tăng lên60% (giữ +5 điểm%/bậc); Đòn Thử Thách gây thêm sát thương Chuẩn bằng5% Sức mạnh, +2.5 điểm%/bậc; Biến Ảnh dùng Bonus Action. Tâm Nhãn +4 Chính xác/bậc; Sinh Tồn Hoang Dã thay tăng Máu/Né tránh bằng +3 điểm% sát thương chí mạng/bậc; Huyết Ước thay tăng Máu/Năng lượng bằng +0.5 điểm% Hút máu toàn phần/bậc. Bỏ ghi chú làm tròn trùng số khỏi bubble kỹ năng.

V0.15.2: bubble vật phẩm trong shop/túi dùng cùng bố cục với trang Nhân vật: avatar, tên theo độ hiếm, thông tin loại/cấp/class, dòng chỉ số căn hai phía và nhóm chỉ số thêm/đặc biệt. Thuốc/nguyên liệu dùng cùng khung thông tin, giữ đúng thông số riêng.

## Nhiệm vụ · v0.16.0

Mục Cửa hàng trên thanh trái được thay bằng **Nhiệm vụ**. Mua/bán vẫn tại Harrington và Arch. Nhật ký chỉ liệt kê nhiệm vụ đã nhận (đang thực hiện hoặc chờ trả), chia chính tuyến/phụ tuyến, tối đa3 cột; bấm tên để đọc hội thoại, mục tiêu và phần thưởng theo cùng khung dialogue NPC. Hiện chưa có nhiệm vụ chính tuyến. Nhận/trả chỉ tại NPC giao, trang nhật ký chỉ xem chi tiết.

Tu sĩ **Von Schwarzer** tại Solgaard giao **Hiểm họa rừng Irrawa**, nhiệm vụ phụ tuyến lặp lại: hạ5 đối thủ cùng loại trong rừng, nhận **150 Relz và300 XP** khi trở về trả. Lượt đầu săn Sói Irrowa; sau mỗi lần trả, lượt tiếp theo chọn một loại trong Sói/Cướp rừng/Cung thủ/Pháp sư đang có trong rừng. Loại mục tiêu giữ nguyên khi mở lại hội thoại hoặc tải save. Không nhận thêm khi đang thực hiện/chờ trả, không có nút hủy. Yêu cầu giữ nguyên trong suốt lượt nhiệm vụ.

Dấu nhiệm vụ trên đầu NPC và minimap: chưa nhận ! (vàng chính tuyến, xanh da trời phụ tuyến), đang làm ? xám, đủ mục tiêu ? theo màu loại nhiệm vụ. NPC không có nhiệm vụ vẫn có chấm minimap cũ. Icon phần thưởng dạng ô vuông, hover hiển thị số Relz/XP cụ thể.

Tiến độ đếm từng đối thủ thực sự bị hạ sau khi nhận, kể cả DOT/phản đòn; chỉ trong encounter rừng Irrowa và đúng loại. Không đếm trận mẫu ngoài bản đồ, không cộng lại cùng đối thủ trong cùng lần combat. Giữ số đã hạ khi rời/thua trận hoặc đổi bản đồ; thưởng chiến thắng và thưởng trả nhiệm vụ tách riêng. Lưu ngay khi tiến độ đổi; tải game giữ nguyên nhiệm vụ. XP trả nhiệm vụ dùng quy trình lên cấp hiện tại và Relz dùng giới hạn tiền hiện tại. Lần trả cũ không thể nhận thưởng lại.

V0.16.1: nhật ký ẩn nhiệm vụ chưa nhận và nhiệm vụ đã trả xong; nhiệm vụ lặp lại chỉ xuất hiện lại khi nhận lượt mới tại NPC. Giữ nguyên tiến độ của nhiệm vụ đã nhận.

V0.16.2: logo ở thanh trái và thanh trên chỉ là hình nhận diện, không còn liên kết điều hướng hoặc tải lại trang khi bấm.

## Chọn vùng và đấu trường · v0.17.0

THÁM HIỂM/Địa điểm mở modal giữa màn hình, phủ nền tối và blur toàn game. Bước đầu có thẻ vùng **SOLGAARD Lv1–15**; bấm để xem hai địa điểm **Thành Solgaard** (an toàn) và **Rừng Irrawa** (Lv1–5). Có quay lại vùng, đóng bằng×/Esc/bấm nền ngoài; đang mở menu thì dừng di chuyển và camera, không đổi địa điểm cho tới khi chọn nơi đến. Bộ chọn vẫn tuân theo quy tắc reset khu trước đây.

Combat trong rừng chọn ngẫu nhiên một trong3 đấu trường20×12m: **Đường mòn tàn tích** (nền cũ), **Trảng rừng Irrawa**, **Bờ suối Irrawa**. Hai nền mới có màu đất/cỏ, ánh sáng, cây, đá và thân cây đổ khác nhau; địa hình che chắn dùng chung cho di chuyển, tầm nhìn và AI. Suối cạn là bối cảnh có thể đi qua, đá/cây/thân cây là vật cản. Vị trí spawn giữ nguyên và đã kiểm tra đường đi đến mọi đối thủ. Mỗi encounter mới chọn một nền; mở menu/quay lại arena và thử lại giữ cùng nền để tránh đổi địa hình giữa trận. Combat thử ngoài bản đồ giữ đấu trường cũ.

V0.17.1: thanh quay lại trong các trang Nhân vật/Kỹ năng/Túi đồ/Nhiệm vụ đưa thẳng về hoạt động hiện tại: thám hiểm ở đúng khu/vị trí/camera hoặc trận chiến đang chơi. Không mở lại bộ chọn vùng, không gọi đổi khu/reset seed và không khởi tạo lại arena. Nút hiện sau khi đã vào thám hiểm hoặc combat; tạo nhân vật mới xóa hoạt động cũ.

## Hoạt ảnh kỹ năng và bảo vệ bản lưu · v0.18.0

Toàn bộ66 nút cây kỹ năng có cấu hình hình ảnh; 53 chủ động có các pha chuẩn bị/đường bay hoặc ra đòn/va chạm phù hợp. Các bị động tăng chỉ số không tạo động tác thi triển; Bền Bỉ, hút máu, sát thương Chuẩn bổ sung và chí mạng hiện khi thực sự kích hoạt. Đòn thường tùy vũ khí/class, 12 chiêu riêng của bốn nhóm địch và hai thuốc cũng dùng bộ hiệu ứng này.

- Fighter: vệt chém, kim giáp, sóng hô hiệu và địa chấn theo đường thẳng.
- Paladin: khiên/thánh quang vàng, cột sáng, đòn giáng và vùng tỏa sáng.
- Rogue: phi đao, đâm, khói/bóng ảnh, dịch chuyển và đao tỏa tròn.
- Ranger: tên có thân/mũi/đuôi, tên xuyên, mưa tên; bẫy kẹp và bẫy gai có hình riêng.
- Wizard: lửa/thiên thạch, tinh thể băng, sét, độc và gió theo hình nón.
- Warlock: xích máu, lưỡi liềm, khiên huyết, nhật thực/huyết nguyệt, luồng hút máu từ mục tiêu về người thi triển.

Phạm vi VFX lấy trực tiếp radius/range/width/angle của kỹ năng. Trượt không có va chạm trúng; trạng thái chỉ hiện khi proc thành công, DOT có nhịp riêng và aura biến mất khi hiệu ứng hết. Không dùng bộ RNG chiến đấu để vẽ hạt. Speed×2, hủy do rời/restart trận và prefers-reduced-motion được hỗ trợ. Thư viện runtime vẫn không có dependency; renderer Canvas thuần trong vfx.js. [Quy tắc hình ảnh](docs/VISUAL_EFFECTS.md).

Khi bấm **Bắt đầu hành trình** để tạo nhân vật mới mà thiết bị đã có save, dialog theo nhận diện game yêu cầu chọn **Giữ save · Hủy** hoặc **Xóa save và bắt đầu mới**. Esc/bấm nền ngoài giữ nguyên save; chưa xác nhận thì không ghi đè. Bản lưu lỗi cũng được bảo vệ. Chơi lại trận chiến không xóa nhân vật và không dùng xác nhận xóa save này.

V0.18.1: đồng bộ chip hiệu ứng nhân vật/đối thủ theo registry core; đối thủ hiện Có lợi trên/Bất lợi dưới, mỗi nhóm hàng ngang tự xuống dòng. Chip chỉ tên + ô số lượt, hover giữ nguyên và cập nhật live giá trị/nguồn/thời lượng. Thay đổi combat được gom cập nhật ngay sau khi core resolve; không chờ hết hoạt ảnh. Bỏ chip hết lượt và Khiên Ảo đã cạn; aura khiên cạn cũng ẩn. Giữ hai rail riêng cho nhân vật chính. Tập Kích của sói hiện2 lượt khi chưa ra đòn và mất ngay khi đòn kế tiếp tiêu hao, kể cả đòn trượt; không giữ một buff đã tiêu hao chỉ để hiện số lượt. NPC có khoảng dừng ngắn sau tự buff để dễ quan sát.

V0.18.2: Bước Chân Đạo Tặc cộng ngay 3m vào Tốc độ và ngân sách di chuyển còn lại khi thi triển, giữ quãng đường đã tiêu hao, áp dụng Chậm/Bất Động và không cộng chồng khi làm mới. Đồng bộ tooltip, aura và khả năng di chuyển thực tế; giữ thời lượng hiệu ứng theo lượt người thi triển.

V0.18.3: Bền Bỉ của Fighter tăng 1% Giáp và Kháng phép mỗi lớp ở bậc 1, thêm 0,5 điểm phần trăm mỗi bậc (1% / 1,5% / 2% / 2,5% / 3%).

V0.18.4: nút mũi tên tròn bên trái điểm kỹ năng cho phép đặt lại toàn bộ điểm với phí 5,000 Relz. Xác nhận theo giao diện game, hoàn điểm đã cộng, tháo kỹ năng mang theo và cập nhật bị động/chỉ số ngay; không cho đặt lại khi đang giao tranh, thiếu tiền hoặc chưa cộng điểm.

V0.18.5: cập nhật phần sát thương thêm của 6 kỹ năng Paladin theo bậc: Trừng Phạt 40–50% Nội lực (Phép); Khiên Chấn và Thiên Phạt 3–5% Máu tối đa bản thân (Phép); Thiên Giáng và Thần Phạt 45–55% Nội lực (Phép); Chiến Thần Quang Phá 35–45% Sức mạnh (Vật lý). Sát thương cùng loại được cộng vào dải hiện tại; phần khác loại có dòng riêng và giảm theo phòng thủ tương ứng.

V0.18.5: hover/focus ảnh đại diện hoặc huy hiệu cấp trong arena để xem chỉ số hiệu dụng sau buff/debuff, cập nhật cả khi bubble đang mở. Bubble nhân vật chính không lặp lại Tốc độ vì đã có chỉ báo di chuyển bên ngoài; bubble đối thủ vẫn có chỉ số Tốc độ. Nền dock nhân vật dùng alpha 40%; giữ độ rõ của chữ, biểu tượng và thanh chỉ số.

V0.18.5: Khiên Thánh có hồi chiêu 4 lượt (trước đây 3 lượt).

V0.18.6: tầm cận chiến 1m cho đánh thường/kỹ năng cận chiến, gồm phản công và NPC cận chiến. Cập nhật tầm/bán kính 24 kỹ năng theo yêu cầu; Băng Chú chọn kẻ địch trong 4,5m làm tâm AoE bán kính 1,2m. Hồ Nước Độc có tầm 4,5m/R1,7m. Tooltip, vùng chỉ báo, VFX và vùng trúng đòn dùng chung dữ liệu kỹ năng.

V0.18.7: thêm ô đòn đánh thường trên hai kỹ năng Lv1, có bubble xem sát thương hiện tại nhưng không cộng điểm/nâng bậc/gắn vào 4 ô kỹ năng học. Cây và arena dùng chung dữ liệu đòn thường. Tầm đánh thường: Fighter/Paladin/Rogue 1m; Ranger/Wizard 4,5m; Warlock 4m.

V0.18.8: arena giảm nhẹ chiều cao và đo phần còn lại của viewport sau tiêu đề, thứ tự lượt và footer, bỏ sàn 430px gây tràn khung. Thám hiểm phân biệt bấm trái để đi với kéo trái từ 6px để pan camera; kéo không ra lệnh di chuyển/trò chuyện, giữ góc nhìn sau khi thả, hỗ trợ giới hạn bản đồ và nút về nhân vật. Hủy gesture khi đổi trang/địa điểm, mở dialog/minimap hoặc cửa sổ mất focus.

V0.18.9: đổi Hồ Nước Độc thành Hồ Nước Ăn Mòn, giữ ID và cơ chế. Đổi hàng Lv5 Wizard: Nội Hoả ở cột Hoả Chú, Băng Chú ở cột Băng Giáp; các liên kết cấp sau tiếp tục cùng cột. Save đủ điều kiện giữ nguyên bậc/loadout; normalizer hoàn điểm các bậc cũ không còn đủ điều kiện, không thu phí Relz.

V0.18.10: đặt Von Schwarzer tại (26,1; 14,6), Harrington (27,6; 26,3), Arch (45,2; 28,2). Tàn tích thành được dịch ngẫu nhiên chỉ khi không lấn vị trí NPC cố định, bảo đảm NPC đứng trên nền trống ở các lần ghé lại.

V0.18.11: chuyển toàn bộ bảng nhân vật combat ra cột bên phải arena; ảnh/cấp/tên và thanh Máu/Năng lượng ở đầu, sáu thao tác xếp 2 cột × 3 hàng, giữ Action/Bonus, vật phẩm và kết thúc lượt. Hiệu ứng có lợi/bất lợi ở cuối bảng, chip tên + số lượt và hover cập nhật trực tiếp. Cột có chiều cao theo viewport và cuộn khi cần; màn hình hẹp xếp bảng dưới arena.

V0.18.12: sửa khởi động khi HTML cũ trong cache chưa có combat-player-panel: nâng cấp DOM dock cũ trước khi gắn listener, giữ save và luồng chọn class. Bản phát hành mới dùng tên tệp CSS/JS chứa phiên bản và hash nội dung, giữ các tệp hash cũ để HTML đã cache luôn tải đúng bộ mã. build:standalone tự xây các tệp phát hành trước khi tạo bản offline.

V0.18.13: sửa lỗi khởi tạo thực tế khi trình duyệt có VisualViewport: listener resize bị chèn nhầm thành lời gọi visualViewport.$ và dừng trước màn hình chọn class. Bổ sung VisualViewport EventTarget vào mô phỏng DOM, kiểm thử bản bundle phát hành và HTML cache cũ với API hiện diện, cùng kiểm thử resize từ VisualViewport.

V0.18.14: thay dropdown cấp bằng chế độ thử nghiệm có mật khẩu; tách save thường và sáu hồ sơ thử class cấp 30, cấp tiền/trang bị ban đầu đầy đủ. Giữ tương thích tài liệu HTML cache cũ và bỏ chọn cấp cao khi tạo nhân vật thường.

V0.18.15: xóa bộ trang bị mẫu ngoài ITEM gây trùng vũ khí Lv1. Chỉ giữ75 mẫu ITEM/450 biến thể; dọn đồ ngoài file khỏi túi và ô đang mặc trong save thường và toàn bộ class thử nghiệm ngay khi tải trang, không quy đổi hoặc cấp thay thế. Trang bị đúng file giữ nguyên số lượng, chỉ số gốc/dòng phụ và giá. Đối chiếu đủ75 mẫu với dữ liệu trích từ ITEM.docx, bao gồm sửa Nhẫn bảo thạch đã được xác nhận.

V0.18.16: Dây chuyền mã não yêu cầu Lv30; giá Common 465 Relz theo công thức hiện tại. Giữ +10 Nội lực / +2 Nội năng và các biến thể độ hiếm.

V0.18.17: đồng bộ màu tên nhóm đối thủ trên bản đồ thám hiểm với màu tên đối thủ trong arena (#fff2dc).

V0.18.18: bỏ trần hồi20% Máu tối đa/lần cho ba kỹ năng hút sinh lực của Warlock; giữ tỷ lệ hồi theo sát thương thực gây ra, đồng bộ description và cơ chế chiến đấu.

V0.19.0: nhân vật thường mới đăng ký xem opening Tebacia gồm5 đoạn trong khung map tối, bấm để chuyển; lưu đoạn đang đọc khi tải lại. Kết thúc xuất hiện tại Solgaard52.0/20.3. Save cũ không tự phát lại hoặc đổi vị trí; hồ sơ thử nghiệm bỏ qua opening. Thêm Tướng Quân Cedric55.6/20.1 và Anderson6.1/16.8 cùng chuỗi chính tuyến [Nghĩa vụ người lính](docs/MAIN_QUEST_1.md). Trang bị đổi số dòng cơ bản/đặc biệt thành0/0,1/0,2/0,2/1,3/1,4/1 theo thứ tự Common→Mythic; Epic+ luôn có1 hiệu ứng đặc biệt.

V0.19.1: Hút máu toàn phần cộng tổng Máu thực bị trừ của đòn/kỹ năng rồi hồi một lần. Trúng từ2 mục tiêu khác nhau chỉ nhận33% lượng hút, trúng1 mục tiêu giữ100% kể cả AOE. Làm tròn sau khi cộng, không hút từ khiên/overkill hoặc đòn trượt. Hồi riêng từ kỹ năng Warlock giữ cơ chế độc lập. Chỉ đồng bộ GitHub theo yêu cầu, không triển khai Sites.

V0.20.0: cân lại toàn bộ quái rừng và đấu trường mẫu theo vai trò, cấp1–30 và số lượng trong nhóm; giảm Chính xác quá cao, chuẩn hóa tầm cận chiến1m, cung4.5–5m, phép4–4.5m. Irrawa vẫn chỉ sinh quáiLv1–5, không tăng theo cấp người chơi. Thêm Vargan — Nanh Vương Irrowa, minibossLv5, có25% xuất hiện mỗi lượt sinh rừng. Thắng nhận54XP (2.25× quáiLv5),1 trang bịLv1–5 từ mọi class: Uncommon75%, Rare20%, Epic5%; không thưởng thêm khi tải lại hoặc đánh lại nhóm đã thắng. [Chi tiết cân bằng quái và loot](docs/ENEMY_BALANCE.md). Chỉ cập nhật GitHub.

V0.20.1: bắt đầu mỗi trận, tất cả đơn vị rollD20 rồi cộng Nhanh nhẹn thực tế (làm tròn xuống như bảng chỉ số). Tổng giảm dần quyết định thứ tự; hòa tổng ưu tiên Nhanh nhẹn, vẫn hòa giữ thứ tự ổn định. Kết quả chỉ roll một lần/trận, không đổi khi sang vòng hoặc mở menu; chơi lại/trận mới roll lại. Thanh lượt hiển thị tổng và hover phép roll. Khối hiệu ứng nhân vật chính sát dưới Kết thúc lượt, bỏ khoảng giãn tự động. Chỉ cập nhật GitHub.


V0.20.2: nhận vũ khí từ Arch kết thúc tuyến Nghĩa vụ người lính. Bỏ thẻ khỏi danh sách đang làm, thông báo hoàn thành tuyến và không hướng dẫn quay lại nhận/trả nhiệm vụ đã xong. Save đã nhận thưởng áp dụng ngay, không cấp lại thưởng. Chỉ cập nhật GitHub.


V0.20.3: Vargan lấy chỉ số Sói Lv5 đơn lẻ làm mốc: Máu nhân5; Sức mạnh, Giáp và Kháng phép nhân2.75; giữ chỉ số phụ, tầm và di chuyển riêng. Đi cùng2 Sói Lv5 đủ chỉ số, không giảm theo nhóm. Cả nhóm nhận102 XP /51 Relz, vẫn chỉ1 lượt rơi trang bị từ miniboss, giữ xác suất xuất hiện25%. Chỉ cập nhật GitHub.


V0.20.4: thắng nhóm miniboss nhận ngẫu nhiên1–3 trang bị, mỗi số lượng có xác suất bằng nhau. Mỗi món roll độ hiếm độc lập Uncommon75% / Rare20% / Epic5%, Lv1–5 và mọi class; cho phép trùng món và cộng đủ số lượng vào túi. Không tăng số lần roll theo hộ vệ, giữ chặn thưởng lặp. Chỉ cập nhật GitHub.


V0.21.0: đánh thường cận chiến và kỹ năng chọn mục tiêu cận chiến của người chơi/NPC, kể cả phản đòn, về1.5m; giữ tầm đánh xa và kích thước AoE/dịch chuyển. SOLGAARD thêm Đầm lầy Taxorr Lv6–10, Dơi quỷ dị/Cá sấu nhiễm bệnh/Lâm tặc/Cây hắc ám với bộ4 chiêu riêng, tài nguyên Gỗ/Đá. Cỏ xanh tươi chuyển xanh thẫm, cây chết và vết loang tím; có2 arena Taxorr riêng. Cá Sấu Chúa Krokk Lv10 xuất hiện25%, đi cùng2 cá sấu Lv10; Máu5×, công/giáp/kháng2.75× cá sấu cùng cấp; rơi1–3 món Lv6–10 Uncommon75%/Rare20%/Epic5% mọi class. Thu thập/nhóm đã thắng lưu theo map hiện tại, rời địa điểm rồi quay lại sẽ reset. Chỉ cập nhật GitHub.


V0.21.1: Thành Solgaard thêm Đầu bếp Rémy24.3/32.7, Mickey12.3/33.6, Quân y Ulricht10.2/34.5. Hiện trên map/minimap và mở hội thoại khóa theo nhận diện game; áp dụng cả save cũ và bản đồ sinh lại. Chỉ cập nhật GitHub.


V0.22.0: thêm [chính tuyến2 — Tiếp tế cho Solgaard](docs/MAIN_QUEST_2.md), mở tại Arch sau khi nhận vũ khí cuối tuyến1. Nộp20 Gỗ/20 Đá dùng chung, thu5 Rìu Rỉ sét từ Lâm tặc Taxorr, báo cáo Anderson và gặp Rémy, thu10 Thịt Cá Sấu Taxorr. Phần thưởng tổng1050XP/600Relz/3 Tiểu linh lộ, Áo giáp và Mũ Uncommon Lv5 đúng class; drop nhiệm vụ35%/45% giữ ẩn và chỉ tính sau khi nhận. Taxorr cần đồng thời Lv6 và hoàn tất tuyến1: nút xám kèm bubble giải thích, chặn vào trực tiếp và đưa save chưa đủ điều kiện đang ở Taxorr về Solgaard. Chỉ cập nhật GitHub.


V0.22.1: Kim Giáp của Fighter dùng Bonus Action; đồng bộ mô tả, biểu tượng tài nguyên và tiêu hao trong arena. Chỉ cập nhật GitHub.


V0.22.2: bãi thường có đại diện Sói/Cá sấu/Dơi luôn gồm3 quái đúng loại và cấp của đại diện. Áp dụng cho Irrawa/Taxorr, map gốc và các lần sinh lại; XP/Relz và chỉ số theo nhóm tính từ đội hình thực. Nhóm hỗn hợp có đại diện khác và đội hình miniboss giữ nguyên. Chỉ cập nhật GitHub.


V0.23.0: [Hậu tuyến Bolspock](docs/BOLSPOCK.md) thuộc SOLGAARD,65×35m, mở riêng ởLv11. Bối cảnh chiến tranh u ám và các bãi lửa chuyển động;2 arena riêng. Ivan bị thương ngồi tựa đá tại điểm xuất hiện. Chim biến dị theo bầy1–3, Binh Sĩ Nhiễm Độc có nửa mặt tím tái theo nhóm1–2 hoặc2 lính kèm1 loại khác, Thuật Sư Hắc Ám có bộ chiêu riêng. Racule Lv15 đi cùng2 Dơi Quỷ Dị Lv15, spawn25%, rơi1–3 món Lv10 hoặc15 với Uncommon75%/Common20%/Epic5%, mọi class. Kích thước map áp dụng cho camera/minimap/đường đi/giới hạn vị trí. Chỉ cập nhật GitHub.


V0.23.1: tăng xác suất rơi Thịt Cá Sấu trong nhiệm vụ Hương vị đầm lầy của Rémy từ45% lên50%. Áp dụng cho Cá sấu nhiễm bệnh và Krokk tại Taxorr khi đã nhận nhiệm vụ; giữ ẩn tỷ lệ trên giao diện. Chỉ cập nhật GitHub.


V0.24.0: thêm [chính tuyến3 — Hiểm họa rừng sâu](docs/MAIN_QUEST_3.md), mở tại Cedric sau khi hoàn thành tuyến2 và đạtLv10. Năm chặng qua Mickey/Ulricht; Mickey Warrior Lv10 tự chiến đấu cùng người chơi trong các trận Vargan khi nhiệm vụ săn còn hoạt động. Thu3 Nấm Bào Tử Kì Dị từ Cây Hắc Ám Taxorr với20% ẩn, rồi chuyển Thuốc giảm đau cho Mickey. Tổng thưởng1185XP/705Relz/1 vũ khí Uncommon Lv10 đúng class/3 Tiểu Hoàn Đan. Chỉ cập nhật GitHub.


V0.24.1: cập nhật chính xác chỉ số gốc và tăng trưởng của9 chỉ số/6 class theo GIA Tang CHI SO.docx; xem [bảng hiện tại](docs/CLASS_STATS.md). Nhân vật đã lưu được tính lại khi mở bản mới, giữ cấp/XP/Relz/kỹ năng/trang bị/vật phẩm/nhiệm vụ và vị trí. Không cần tạo lại hoặc reset điểm. Chỉ cập nhật GitHub.


V0.24.2: hệ số chỉ số chính so với Common: Uncommon+10%, Rare+15%, Epic+21%, Legendary+32%, Mythic+45%. Tăng tối thiểu so với Common theo bậc: flat+1/1/2/2/3, chỉ số phần trăm+0.1/0.1/0.2/0.2/0.3 điểm %. Giá trị trang bị tăng cùng hệ số, bán lại một nửa làm tròn xuống. Áp dụng cho đồ đang sở hữu/đang mặc khi mở bản mới; giữ dòng phụ và hiệu ứng. Chỉ cập nhật GitHub.


V0.24.3: sau mỗi lần reset lượt thám hiểm, Irrowa có đúng9 bãi, Taxorr9 và Bolspock7. Tổng này tính cả miniboss: nếu roll25% xuất hiện, miniboss thay một bãi thường ở giữa; giữ bãi đầu/cuối và đội hộ vệ của boss. Vị trí, loại bãi được chọn và tài nguyên vẫn ngẫu nhiên; quay menu/tải lại không reset lượt hiện tại. Chỉ cập nhật GitHub.


V0.24.4: thanh Máu của người chơi/đồng minh/địch dùng màu theo tỷ lệ Máu thật: ≥75% xanh lá tươi, ≥50% xanh lá nhạt, ≥25% cam, <25% đỏ. Đồng bộ HUD, bubble mục tiêu và thanh trên đầu tất cả loại nhân vật; màu cập nhật khi mất/hồi Máu, không cộng Khiên vào tỷ lệ. Thanh Năng lượng của cả người chơi và mục tiêu dùng cùng gradient xanh dương ở mọi mức. Chỉ cập nhật GitHub.


V0.24.5: tách roll hiệu ứng theo điều kiện trong mô tả. Hiệu ứng không yêu cầu trúng đòn chỉ roll theo%;100% luôn áp dụng, kể cả phần sát thương bị né. Hiệu ứng ghi “khi đánh trúng” phải qua Chính xác/Né tránh trước rồi mới roll%. Hiệu Triệu không còn bị né; bubble kỹ năng và hướng dẫn dùng cùng metadata requiresHit. Xem [quy tắc và phân loại](docs/EFFECT_APPLICATION.md). Chỉ cập nhật GitHub.


V0.24.6: Cường Lực của Fighter cộng2 Sức mạnh mỗi bậc, tối đa5 bậc (+10). Giữ bậc đã học trong save và tự tính lại chỉ số: bậc4 cộng8 thay vì20. Mickey dùng cùng mức cộng mới. Chỉ cập nhật GitHub.
