import {readFileSync,writeFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const sandbox={};runInNewContext(readFileSync(new URL('../dist/classes.js',import.meta.url),'utf8'),sandbox);
const {CLASSES,statsFor,rawDamage,mitigate}=sandbox.RemnantRules;
const lines=['# Remnant of the Empire — Chỉ số và cây kỹ năng v0.4','',
'Đây là bộ cân bằng nền cho bản thử PvE một nhân vật. Chỉ số và hệ số được lấy trực tiếp từ `dist/classes.js`; cần dữ liệu chơi thử ở nhiều bản đồ và đội hình để chốt cân bằng lâu dài. Chưa có kiểm chứng PvP.','',
'## Quy tắc chung','',
'- Cấp 1–20. Chỉ số ở cấp L = chỉ số nền + tăng trưởng × (L − 1); giữ một chữ số thập phân, HP làm tròn gần nhất.',
'- Mỗi lượt: 1 Action, 1 Bonus Action; di chuyển có ngân sách riêng tùy class. Khởi đầu 4 mana; từ lượt thứ hai hồi 2, tối đa 6. Các chỉ số tầm, di chuyển và chí mạng nền không tự tăng mỗi cấp.',
'- Sát thương vật lý sau giáp = vật lý × 100 / (100 + giáp). Sát thương phép sau kháng = phép × 100 / (100 + kháng phép). Cộng hai phần rồi làm tròn một lần. Đây là công thức mới cho bản 6 class, thay cho hệ số 200 ở tài liệu cũ.',
'- Đòn hợp lệ luôn trúng trong bản thử. Chí mạng chỉ áp dụng cho đòn trực tiếp đơn mục tiêu, không áp dụng AOE, bẫy hoặc sát thương theo thời gian. Hệ số mặc định ×1,5.',
'- Các kỹ năng mở tự động ở cấp 1, 3, 5, 7, 10; chọn 3 kỹ năng chủ động trong cây để mang vào trận. Di chuyển, đánh thường, bình máu và nội tại luôn có. Đổi bộ kỹ năng trước giao tranh hoặc khi trận đã kết thúc.',
'- Tinh thông cấp 15 và Đỉnh cao cấp 20 nâng nội tại hoặc hiệu quả tài nguyên; các mốc được mô tả riêng dưới đây.',
'- Thời lượng trạng thái giảm cuối lượt của nhân vật chịu hiệu ứng. Cháy, chảy máu và nguyền gây sát thương trước khi giảm thời lượng. Áp lại cùng loại làm mới, không cộng dồn.',
'- Choáng bỏ cả di chuyển và hành động; sau khi bị choáng, mục tiêu không thể nhận choáng mới tới vòng hiện tại + 3. Bất động chặn di chuyển nhưng vẫn cho tấn công trong tầm. Làm chậm giảm quãng đường, không đổi thứ tự lượt.',
'- Khiên và Thế thủ hết hạn đầu lượt tiếp theo của người dùng. Các địch dùng cùng luật tầm nhìn, khoảng cách và giáp/kháng; thứ tự bản thử hiện cố định người chơi rồi từng địch.',
'- Bình máu: Bonus Action, 2 mana, hồi 20% HP tối đa + 12; tối đa 3 bình/trận. Sau chiến thắng, trận tiếp theo khởi đầu đầy HP/mana.',
'- XP thắng trận = 100 + 30 × (cấp − 1). XP cần lên cấp = 180 + 45 × (cấp − 1); phần dư được giữ lại. Cấp 20 ngừng tích XP. Chỉ nhận thưởng một lần mỗi trận.',
'', '## Chỉ số nền và tăng trưởng','',
'Giá trị trong ngoặc là lượng tăng mỗi cấp. Mana chung không chiếm thêm ngân sách riêng của class.','',
'| Class | HP | AD | AP | Giáp vật lý | Kháng phép | Di chuyển | Tầm đánh | Chí mạng |',
'|---|---:|---:|---:|---:|---:|---:|---:|---:|'];
for(const [id,cls] of Object.entries(CLASSES))lines.push(`| ${id} | ${['hp','ad','ap','armor','resist'].map(key=>`${cls.base[key]} (+${cls.growth[key]})`).join(' | ')} | ${cls.move} m | ${cls.range} m | ${cls.crit}% |`);
lines.push('','## Kiểm tra tăng trưởng','', '| Class | HP cấp 10 | AD cấp 10 | AP cấp 10 | HP cấp 20 | AD cấp 20 | AP cấp 20 |','|---|---:|---:|---:|---:|---:|---:|');
for(const id of Object.keys(CLASSES)){const a=statsFor(id,10),b=statsFor(id,20);lines.push(`| ${id} | ${a.hp} | ${a.ad} | ${a.ap} | ${b.hp} | ${b.ad} | ${b.ap} |`);}
lines.push('','## Mốc sát thương tham chiếu','',
'Một lần dùng kỹ năng tấn công cấp 1 đầu tiên, lên mục tiêu có 10 giáp và 10 kháng phép. Số trong bảng là kỳ vọng chí mạng, chưa tính sát thương theo thời gian, hồi máu, khiên, khống chế hay chi phí tiếp cận. Fighter đang tay đôi, Rogue đánh vào sơ hở, Ranger đứng từ 5 m. Đây là phép so hệ số, không phải mô phỏng chiến thắng hay bằng chứng cân bằng hoàn chỉnh.','',
'| Class | Kỹ năng | Sát thương kỳ vọng cấp 1 | Cấp 20 |','|---|---|---:|---:|');
for(const [id,cls] of Object.entries(CLASSES)){const values=[1,20].map(level=>{const stats=statsFor(id,level),parts=rawDamage(cls.skills[0],stats);if(id==='Fighter')parts.physical*=level>=15?1.16:1.12;if(id==='Rogue')parts.physical*=level>=15?1.35:1.25;if(id==='Ranger')parts.physical*=1.1;return (mitigate(parts,{armor:10,resist:10})*(1+stats.crit/100*(stats.critDamage-1))).toFixed(1);});lines.push(`| ${id} | ${cls.skills[0].name} | ${values[0]} | ${values[1]} |`);}
const formula=part=>part?Object.entries(part).map(([key,value])=>key==='base'?String(value):`${Math.round(value*1000)/10}% ${key==='hp'?'HP tối đa':key.toUpperCase()}`).join(' + '):'—';
for(const [id,cls] of Object.entries(CLASSES)){
 lines.push('',`## ${id} — ${cls.role}`,'',cls.summary,'',`**Điểm yếu:** ${cls.weakness}`,'',`**Nội tại:** ${cls.passive}`,'',`**Cấp 15:** ${cls.mastery15}`,'',`**Cấp 20:** ${cls.mastery20}`,'','| Kỹ năng | Cấp | Nhánh | Hành động | Mana | Hồi chiêu | Tầm / vùng | Sát thương trước kháng |','|---|---:|---|---|---:|---:|---|---|');
 for(const skill of cls.skills)lines.push(`| ${skill.name} | ${skill.level} | ${skill.branch} | ${skill.type==='bonus'?'Bonus':'Action'} | ${skill.cost} | ${skill.cd} | ${skill.kind==='self'?'Bản thân':`${skill.range} m`}${skill.radius?` / bán kính ${skill.radius} m`:''} | VL: ${formula(skill.physical)}; phép: ${formula(skill.magic)} |`);
 lines.push('');for(const skill of cls.skills)lines.push(`- **${skill.name}:** ${skill.description}`);
}
lines.push('','## Các giới hạn để giữ tương tác','',
'- Fighter nhận thưởng tay đôi khi đúng một địch sống nằm trong 2 m; khi bị vây sẽ mất thưởng.',
'- Rogue chỉ kích hoạt thưởng sơ hở trên một đòn đơn mục tiêu mỗi lượt. Phục kích hết hiệu lực nếu chưa dùng trước lượt tiếp theo. Kết liễu là sát thương có điều kiện, không phải lệnh giết tức thì.',
'- Ranger tối đa 2 bẫy, tồn tại 3 vòng, chỉ đặt trên đất trống trong tầm nhìn; không đặt sát bẫy khác dưới 1 m. Kiểm tra cả đoạn đường để không bỏ sót bẫy khi hoạt ảnh bị trễ. Bẫy kẹp dừng chuyển động tại vị trí kích hoạt và cho phép địch đánh nếu đã trong tầm.',
'- Warlock hút máu dựa trên HP thực mất của địch, không tính khiên hay sát thương dư. Hấp huyết có ngân sách mỗi lượt; hồi phục từ kỹ năng hút giới hạn 20% HP tối đa/lần. Huyết giáp và Chuyển hóa trả HP trực tiếp, không dùng khiên để trả và không tự hạ nhân vật.',
'- Wizard tiêu thụ Cháy khi kích hoạt phối hợp băng; không thể vừa giữ đủ sát thương cháy vừa liên tục nhận thưởng phối hợp trên cùng hiệu ứng.',
'- Nhân vật được lưu cục bộ trên thiết bị; chưa có tài khoản máy chủ hoặc đồng bộ thiết bị. Cửa hàng, đồ trang bị, boss và chiến dịch nhiều bản đồ chưa nằm trong bản thử này.','');
writeFileSync(new URL('../docs/CLASS_BALANCE.md',import.meta.url),lines.join('\n'));
console.log('Updated docs/CLASS_BALANCE.md from class data.');
