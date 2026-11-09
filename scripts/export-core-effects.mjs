import {readFileSync,writeFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const context={};for(const file of ['classes','progression'])runInNewContext(readFileSync(new URL(`../dist/${file}.js`,import.meta.url),'utf8'),context);
const {CORE_EFFECTS}=context.RemnantProgression;
const lines=['# Hiệu ứng core — Remnant of the Empire','',
'Nguồn chuẩn được lưu trong `dist/progression.js`, registry `RemnantProgression.CORE_EFFECTS`. Kỹ năng dùng `status: {coreEffect: "freeze", turns: 1}` hoặc `trapStatus` tương tự; trang bị dùng `special: {effect: "freeze", chance: 3}`. Các kỹ năng Thiêu Đốt và Chảy Máu hiện đã dùng chung registry này.','',
'Dòng đặc biệt có xác suất 2–5% mỗi lần đủ điều kiện và **tính chung** vào giới hạn dòng thêm của độ hiếm. Mỗi món tối đa một dòng đặc biệt; Common/Uncommon không có dòng thêm. Giảm Giáp và giảm Kháng phép là hai biến thể của cùng nhóm, mỗi biến thể chiếm một dòng.','',
'| ID | Hiệu ứng | Kích hoạt | Nội dung |','|---|---|---|---|'];
for(const [id,effect] of Object.entries(CORE_EFFECTS))lines.push(`| ${id} | ${effect.name} | ${effect.trigger==='receivedHit'?'Khi bị đánh trúng':'Khi đánh trúng'} | ${effect.description} |`);
lines.push('','## Đồng hồ thời lượng và thời điểm tick','',
'- Hiệu ứng thời hạn lưu `sourceId`, `sourceName`, `lastSourceTurn`, `turns`. Không trừ ngay khi áp dụng. Trừ 1 ở đầu lượt kế tiếp của người gây hiệu ứng, theo yêu cầu chung; không trừ cuối lượt nạn nhân.',
'- Trúng Độc, Chảy Máu, Thiêu Đốt có `tickOn: targetStart`: gây sát thương ở đầu lượt nạn nhân khi trạng thái còn hiệu lực. Đây là đồng hồ tick riêng, không thay đổi đồng hồ thời lượng theo người tạo. Hiệu ứng được áp sau đầu lượt nạn nhân không gây DOT ngược về đầu lượt đã qua.',
'- Dòng đặc biệt trang bị có thời lượng 1 lượt nguồn. Kỹ năng có thể khai báo thời lượng riêng nhưng dùng cùng tác dụng core; Lửa của Wizard và Bẫy gai của Ranger hiện kéo dài 2 lượt nguồn.',
'- Áp lại cùng loại làm mới thời lượng/nguồn, không cộng dồn vô hạn. Phá giáp của kỹ năng và ăn mòn giáp dùng mức giảm mạnh nhất, không nhân giảm nhiều lần.',
'- Hồi phục định kỳ của Fighter và lời nguyền riêng của Warlock vẫn tick ở đầu lượt người tạo; chúng không phải DOT theo % Máu trong registry này.','',
'## Quy ước triển khai','',
'- Đóng Băng bỏ cả di chuyển và thao tác như Choáng. Khi kích hoạt từ bẫy giữa đường đi, dừng chuyển động và chặn phần tấn công còn lại của địch.',
'- Câm Lặng chặn kỹ năng chủ động, vẫn cho phép đánh thường, di chuyển và dùng vật phẩm.',
'- Bệnh Tật chặn chữa trực tiếp, hồi phục định kỳ, hút máu class và hút máu toàn phần.',
'- Phản Chấn dựa trên Máu thực mất, tách lại vật lý/phép của đòn vừa nhận; sát thương phản lại chịu phòng thủ của người tấn công. Không phản tiếp, không kích hoạt dòng đánh trúng hoặc hút máu, tránh vòng lặp.',
'- Thiêu Đốt chưa được chỉ định loại sát thương trong yêu cầu; bản thử dùng sát thương bỏ qua Giáp/Kháng phép, vẫn chịu Giảm thương và khiên. Có thể điều chỉnh tập trung tại registry/engine.',
'- Hồi Năng Lượng tính đúng 10% phần đang thiếu, có thể hồi số lẻ; không vượt tối đa.',
'- Đòn né không kích hoạt dòng đánh trúng. Mỗi món tự kiểm tra xác suất, mỗi mục tiêu AOE kiểm tra riêng. DOT và phản sát thương không kích hoạt thêm dòng đánh trúng.',
'- Các lần sát thương được làm tròn xuống, tối thiểu 1 nếu gây sát thương; không hiển thị sát thương 0.','');
writeFileSync(new URL('../docs/CORE_EFFECTS.md',import.meta.url),lines.join('\n'));
console.log('Updated docs/CORE_EFFECTS.md from the shared registry.');
