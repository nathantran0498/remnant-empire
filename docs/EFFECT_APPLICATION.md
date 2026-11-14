# Điều kiện gây hiệu ứng · v0.24.5

Hiệu ứng dùng tỷ lệ riêng, không có roll né hiệu ứng hoặc chỉ số kháng hiệu ứng. Chính xác / (Chính xác + Né tránh) chỉ dùng cho bước trúng đòn. Mục tiêu vẫn phải sống, nằm trong tầm/vùng và đáp ứng các điều kiện chọn mục tiêu của kỹ năng.

- Không ghi “khi đánh trúng”: `requiresHit:false`; chỉ roll `%` của hiệu ứng. Nếu có sát thương, phần sát thương vẫn phải roll trúng đòn riêng; né sát thương không chặn hiệu ứng này. 100% áp dụng chắc chắn, 0% không áp dụng, cả hai không gọi RNG xác suất.
- Có ghi “khi đánh trúng” hoặc “kẻ địch trúng chiêu”: `requiresHit:true`; đòn bị né thì không roll hiệu ứng. Trúng đòn rồi mới roll `%`; 100% chắc chắn ở bước này. AOE xử lý riêng từng đối thủ.
- Hào quang/khống chế thuần túy không có điều kiện trúng đòn (Hiệu Triệu) không qua Chính xác/Né tránh. Vùng Hồ Nước Ăn Mòn chỉ kiểm tra địch bước vào/chạm vùng và `%`, không roll trúng đòn.

`requiresHit` dùng chung cho engine và câu mô tả ở cây kỹ năng, HUD chiến đấu và bubble NPC, tránh việc UI ghi điều kiện khác với cơ chế. Thiếu trường này mặc định không yêu cầu trúng đòn; dữ liệu kỹ năng hiện có ghi rõ boolean ở mọi bậc.

## Phân loại theo mô tả

Đối chiếu file New Rich Text Format.docx và các điều chỉnh sau đó. Tầm, xác suất, số lượt, scaling và chi phí hiện tại được giữ; chỉ sửa điều kiện áp dụng.

| Roll hiệu ứng riêng | Cần trúng đòn |
|---|---|
| Fighter: Lạc Huyết Trảm, Hiệu Triệu, Phá Giáp | Fighter: Địa Chấn |
| Paladin: Trừng Phạt, Khiên Chấn, Thần Phạt, Chiến Thần Quang Phá | Paladin: Thiên Phạt, Thiên Giáng |
| Wizard: Hoả Chú, Điện Kích, Hồ Nước Ăn Mòn | Wizard: Băng Chú, Thiên Thạch, Hoả Hoàn, Cuồng Phong |

Ranger/Warlock là bộ kỹ năng đề xuất hiện tại: các hiệu ứng kèm đòn đánh/bẫy tiếp tục theo mô tả “khi đánh trúng”; kỹ năng NPC cũng đánh dấu điều kiện này. Buff tự thân, hồi máu, khiên không cần trúng đòn. Dao Cường Hoá, hiệu ứng trang bị kích hoạt khi đánh trúng, Phản Đòn, Bền Bỉ, Biến Ảnh và các cơ chế được ghi điều kiện “khi trúng/bị đánh trúng” tiếp tục theo đúng điều kiện của chúng. Sát thương thực và hút máu không được cấp chỉ vì hiệu ứng độc lập đã áp dụng khi đòn bị né.

Hiệu ứng không áp dụng lên mục tiêu đã bị hạ bởi sát thương của đòn đó. Thời lượng vẫn giảm ở cuối lượt kế tiếp của người gây ra, không đổi quy tắc hồi chiêu/Action/Bonus Action. Nhân vật và NPC dùng cùng engine; metadata được nạp khi mở bản mới, không reset bản lưu.
