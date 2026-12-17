# Thế giới khám phá · v0.19.0

Hiện hành v0.41.1: khu vực chỉ yêu cầu cấp tối thiểu, không khóa theo nhiệm vụ. Dải quái Irrawa1–5, Taxorr6–11, Bolspock12–18, Tiền đồn19–25; cổng mở tương ứng ở cấp1/6/12/19. Dữ liệu chung ở `RemnantWorld.ZONE_LEVELS`; ID bãi quái giữ nguyên để tiếp tục save cũ.


Luồng người chơi mới: Tạo → opening5 đoạn → Solgaard52.0/20.3 → NPC/THÁM HIỂM. Tiếp tục save cũ → Nhân vật → THÁM HIỂM → chọn vùng SOLGAARD rồi địa điểm trong modal giữa màn hình → đi tự do → NPC/tài nguyên/nhóm địch → xem trước → đấu trường riêng → thưởng XP và trở về bản đồ.

## Bản đồ

Mỗi khu72×40m, diện tích2880m² so với đấu trường240m²: lớn12 lần. Bản đồ lớn được vẽ Canvas theo viewport, không kéo giãn đấu trường cũ. Camera tự giới hạn trong bản đồ, kéo ở bốn cạnh khi hover; nút Về nhân vật để định tâm. Tìm đường A* lưới0.5m, không cắt góc hoặc đi xuyên thân cây, nhà/tường/tháp; có kiểm tra từng đoạn để tránh lướt qua vật cản giữa hai ô. Va chạm tra theo ô không gian để giữ tìm đường nhanh.

**Solgaard:** tường thành chia bốn cổng chính ở giữa các cạnh; bốn tháp ở góc hình chữ nhật;12 cụm nhà gạch hỏng và đường giao giữa thành. Năm NPC nằm ở khu có thể đến được. Cedric55.6/20.1 và Anderson6.1/16.8 phục vụ chuỗi Nghĩa vụ người lính; Harrington bán thuốc, Arch mua/bán trang bị và nhận bàn giao chặng cuối; Von Schwarzer có nhiệm vụ phụ tuyến. Dấu nhiệm vụ thay chấm NPC trên map/minimap theo trạng thái. Không có quái trong thành.

**Irrowa:** rừng, đường đất, dòng nước nông mang tính trang trí; cây có va chạm thân.9 bãi quái mỗi lần reset, 1 vị trí miniboss cố định nằm trong tổng9, ẩn trong thời gian hồi sinh; mỗi bãi có1–3 thành viên, cấp1–5. Sói/cướp/cung thủ/pháp sư có bộ chỉ số theo cấp riêng, không tăng theo cấp người chơi. Mỗi nhóm hiển thị thành viên và thông số trước khi vào trận. Bản đồ có8–16 điểm gỗ,4–8 mỏ đá,3–7 mỏ đồng. Đá xám nhạt; đồng có nền xám và vân nâu. Mỗi điểm cho1–3 tài nguyên và chỉ nhận một lần.

Bản đồ nhỏ bằng M có NPC chấm vàng/tooltip tên, nhóm địch chấm đỏ, nhân vật hình thoi xanh và viền camera. M chỉ là bản đồ nhỏ ở khám phá; trong đấu trường vẫn là chọn Di chuyển. Bản đồ nhỏ và dialogue tạm dừng di chuyển; đổi trang dừng đường đi. Mở bản đồ nhỏ không dịch chuyển nhân vật.

## Combat và tiến trình

Giữ engine Action/Bonus, mét, kỹ năng/hiệu ứng/hồi chiêu của v0.11.1. Nhóm trên bản đồ truyền đúng thành viên/cấp sang arena20×12m. Nhóm có tối đa3 địch, bộ đếm hạ gục theo số địch thật. Sói có hình vẽ riêng và AI cận chiến.

Từ v0.15.0, thưởng = tổng 3 × max(1, floor(4 × √cấp)) của từng địch, gấp3 phần thưởng cũ sau làm tròn. Thắng nhận thêm Relz theo tổng2+3×cấp từng địch, đánh dấu nhóm trước khi lưu XP và chỉ thưởng một lần. Trở lại đúng vị trí khám phá trước trận. Thua giữ nhóm, có thể thử lại hoặc quay về. Không đổi khu khi trận chưa xong. Khi mở Nhân vật/Kỹ năng/Túi đồ/Nhiệm vụ trong combat, thanh cố định có nút Quay lại trận chiến để trở về đúng arena mà không khởi tạo lại. Trang bị/skill chỉ sửa trước/sau combat như trước. Combat mẫu vẫn nạp đầy Máu/Năng lượng khi khởi tạo; thuốc dùng số lượng sở hữu, không cấp miễn phí theo trận, chưa có hệ thống hao mòn xuyên trận.

Profile lưu `world.version=3`, zoneId, seed và vị trí từng khu, materials wood/stone/copper, collected IDs, defeated IDs. Lọc ID không hợp lệ, trùng lặp, vị trí mắc vật cản và số lượng âm khi tải. Resource/chiến thắng lưu ngay; vị trí lưu theo nhịp và khi đổi trang/pagehide. Không có backend hoặc chia sẻ tiến trình giữa thiết bị. Chỉ chuyển sang khu khác rồi trở lại mới sinh seed/layout/spawn mới và reset collected/defeated; vật phẩm/Relz giữ nguyên. Quay về từ arena hoặc menu và tải lại cùng lượt không làm mới. Seed0 giữ layout cũ cho save cũ đến lần đổi khu đầu tiên.

## Kiểm chứng

Kiểm tra cổng/tháp, kích thước, đường đến mọi NPC/nhóm địch/tài nguyên, đoạn đường không xuyên vật cản, số lượng1–3 và chống nhặt lặp, giữ túi qua Continue, mở/đóng khu vực và dialogue, marker NPC/tooltip trên minimap, camera ở viền, tên/cấp đối thủ đúng trong arena, XP chỉ nhận một lần và nhóm biến mất khi trở lại. Giữ bộ kiểm thử combat trước và kiểm tra bản HTML offline có đầy đủ mô-đun.

Môi trường xem thử trình duyệt hiện không mở được relay cổng4173. Bộ kiểm tra model/DOM không xác nhận hình ảnh và hiệu năng trên mọi thiết bị; cần playtest trình duyệt thực tế sau bản thử này.

V0.16.0: Von Schwarzer giao nhiệm vụ phụ tuyến lặp lại Hiểm họa rừng Irrawa. Dấu!/? trên NPC/minimap dùng trạng thái nhiệm vụ trong profile, độc lập seed/reset bản đồ. Nhật ký trên navbar thay trang cửa hàng; shop NPC giữ nguyên. Nhận/trả tại NPC, chi tiết dùng cùng lớp world-dialog với hội thoại. Xem README mục Nhiệm vụ.

V0.17.0: chọn vùng SOLGAARD Lv1–15 trước Thành Solgaard/Rừng Irrowa Lv1–5. Modal phủ nền tối/mờ, tạm dừng di chuyển/camera và giữ focus, có Back/Esc/bấm nền để đóng. Arena rừng ngẫu nhiên giữa nền cũ, Trảng rừng và Bờ suối; địa hình chặn di chuyển/tầm nhìn/AI theo đúng nền, giữ nguyên khi đổi menu hoặc thử lại. Chi tiết trong README.

V0.17.1: khi đang thám hiểm rồi mở trang khác, thanh cố định có Quay lại thám hiểm cùng tên khu hiện tại. Quay lại trực tiếp giữ nguyên tọa độ, camera, seed, quái đã hạ và tài nguyên đã nhặt; không qua bộ chọn vùng/địa điểm. Trận chưa kết thúc ưu tiên Quay lại trận chiến; sau khi về bản đồ, thanh tiếp tục theo bản đồ hiện tại.


V0.23.0: SOLGAARD thêm Hậu tuyến Bolspock65×35m, quáiLv11–17, mở ởLv11. Mỗi zone có kích thước riêng cho camera/minimap/đi lại. Xem [Bolspock](BOLSPOCK.md).


V0.24.3: số bãi sau reset cố định Irrowa9 / Taxorr9 / Bolspock7, bao gồm miniboss. Từ v0.49.0, boss luôn có ở tọa độ cố định khi không chờ hồi sinh, thay một bãi thường ở giữa thay vì cộng thêm; luôn giữ bãi đầu/cuối. Nhóm, vị trí, địa hình và tài nguyên tiếp tục sinh theo seed, cùng seed tải lại giữ nguyên lượt. Seed0 của Irrowa/Taxorr vẫn giữ bản đồ gốc cho save cũ đến lần reset đầu tiên.

## Miniboss cố định — v0.49.0

Vargan tại Irrowa (53.4, 29.8), Krokk tại Taxorr (58.9, 5.0), Racule tại Bolspock (57.1, 13.4), Đại Hùng Quái tại Tiền đồn (81.0, 34.9). Vương miện vàng được đặt trên sprite theo chiều cao từng loại. Thắng toàn nhóm lưu mốc hồi sinh tuyệt đối sau 10 phút trong `world.minibossRespawnAt`, độc lập với seed và danh sách bãi thường đã hạ. Thời gian ngoại tuyến được tính; rời/đổi map, tải lại hoặc mở menu không đặt lại đồng hồ. Khi hết thời gian, boss tự xuất hiện lại cả trên bản đồ và minimap đang mở. Bãi nhiệm vụ Đại Hùng Quái dùng chung boss và đồng hồ này, không tạo bản sao. Xem [chi tiết hồi sinh](MINIBOSS_RESPAWN.md).

## Phối cảnh và lớp che trên bản đồ vẽ sẵn

- Lấy điểm tiếp đất giữa hai chân làm mốc. Bản đồ, đường đi, bóng, điểm tương tác và ảnh che đều dùng cùng phép đổi từ kích thước ảnh gốc sang kích thước khu vực. Đổi riêng từng trục để tránh lệch dần ở mép ảnh.
- Vẽ đường đi trên phần mặt đất nhìn thấy, mở thêm lối phía sau những chi tiết nhô cao. Dùng `floorTest` để chặn chân tường, thân cây, thùng hàng, đá và mặt nước. Tách đường viền mái, ống khói, tán, cột và buồm khỏi phần chiếm đất.
- Trong `drawScene`, sắp thứ tự theo tung độ chân. Dùng `clipActor` cho người chơi, bạn bè, NPC và quái trước khi vẽ cả bóng lẫn thân. Mỗi đường viền tiền cảnh cắt riêng để hai hình chồng nhau không tạo lỗ. Tên và danh hiệu được vẽ sau cảnh vật.
- Với thân tàu hoặc vật thể nghiêng dài, xác định mép trước theo hoành độ của nhân vật. Với cầu và cổng, tách thành phía xa, lối đi và thành phía gần. Chừa khoảng trống của cửa và giữa các cọc.
- Chỉ tạo mặt nạ đi lại khi vào khu vực. Loại các đường viền nằm ngoài vùng nhân vật đang đứng trước khi tạo đường cắt. Không đọc lại điểm ảnh trong từng khung hình.

Bờ Biển Phía Đông dùng ảnh 1672 × 941 cho khu vực 96 × 54. Cổng Đông Tebacia nằm tại (98.1, 30.8), cổng về ở (2.2, 29.5). Cả hai khu mở từ Lv65. Chạy `node scripts/check-east-coast.mjs` để kiểm tra hai chiều, đường đến các khu, phần cản chân và điểm bị che. Khi thay nền, đi thử cả hai phía của dãy nhà, cầu, tháp, lều và tàu bằng nhân vật trong game.
