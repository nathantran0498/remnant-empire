import {readFileSync,writeFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const sandbox={};for(const file of ['classes','progression'])runInNewContext(readFileSync(new URL(`../dist/${file}.js`,import.meta.url),'utf8'),sandbox);
const {CLASSES,STAT_SCHEMA,statsFor,skillList,skillInfo,damageRange,finalDamageRange}=sandbox.RemnantRules;
const lines=['# Remnant of the Empire — Luật chỉ số, kỹ năng và hiệu ứng v0.8','',
'Tài liệu được sinh từ dữ liệu đang chạy trong `dist/classes.js`. Đây là bộ cân bằng PvE để chơi thử, chưa phải kiểm chứng cân bằng PvP.','',
'## Mười bốn chỉ số','', '| Chỉ số | Ý nghĩa |','|---|---|'];
for(const [,label,description] of STAT_SCHEMA)lines.push(`| ${label} | ${description} |`);
lines.push('','Mười một chỉ số cơ bản luôn dương. Máu tối đa và Năng lượng tối đa là số nguyên; Máu/Năng lượng hiện tại có thể về 0. Nội bộ giữ độ chính xác tối đa hai chữ số thập phân; bảng nhân vật hiển thị các chỉ số không phải tỷ lệ bằng số nguyên làm tròn xuống, tỷ lệ có một chữ số thập phân. Cấp giới hạn 20.','',
'Giá trị theo cấp = nền + tăng trưởng × (cấp − 1). Cường lực của Fighter cộng vĩnh viễn 5 Sức mạnh, đã tính vào chỉ số cuối. Sát thương chí mạng mặc định **tổng 125%**: đòn 100 khi chí mạng gây 125 trước giảm trừ, không phải 225. Di sản Rogue học ở cấp 20 tăng 5 điểm % mỗi bậc, đạt tổng cơ bản 150% ở bậc 5.','',
'## Nền và tăng trưởng theo class','',
'Số trong ngoặc là tăng mỗi cấp. Bảng dùng chỉ số cuối cấp 1, đã cộng nội tại vĩnh viễn. Chỉ số năng lượng tối đa làm tròn xuống khi lên cấp.','',
'| Class | Máu | Sức mạnh | Nội lực | Giáp | Kháng phép |','|---|---:|---:|---:|---:|---:|');
for(const [id,cls] of Object.entries(CLASSES)){const stats=statsFor(id,1);lines.push(`| ${id} | ${['health','strength','innerPower','armor','magicResist'].map(key=>`${stats[key]} (+${cls.growth[key]||0})`).join(' | ')} |`);}
lines.push('','| Class | Chính xác | Né tránh | Nhanh nhẹn | Tốc độ (m) | Năng lượng | Nội năng |','|---|---:|---:|---:|---:|---:|---:|');
for(const [id,cls] of Object.entries(CLASSES)){const stats=statsFor(id,1);lines.push(`| ${id} | ${['accuracy','evasion','agility','speed','energy','internalEnergy'].map(key=>`${stats[key]} (+${cls.growth[key]||0})`).join(' | ')} |`);}
lines.push('','| Class | Chí mạng | Sát thương chí mạng cơ bản | Giảm thương | Tầm đánh thường |','|---|---:|---:|---:|---:|');
for(const [id,cls] of Object.entries(CLASSES)){const stats=statsFor(id,1);lines.push(`| ${id} | ${stats.critChance}% | ${stats.critDamage}% tổng | ${stats.damageReduction}% (+${cls.growth.damageReduction}/cấp) | ${cls.range} m |`);}
lines.push('','## Chính xác và Né tránh','',
'- Chính xác và Né tránh là điểm, không phải tỷ lệ % độc lập.',
'- Xác suất trúng = Chính xác người đánh / (Chính xác người đánh + Né tránh mục tiêu); không áp trần/sàn xác suất ngầm. Ví dụ 80 Chính xác đối đầu 20 Né tránh cho 80% trúng.',
'- Đòn trực tiếp kiểm tra trúng một lần cho mỗi mục tiêu, kể cả AOE và bẫy. Trượt/né không gây sát thương, không áp hiệu ứng và không hút máu; vẫn tiêu hao hành động, năng lượng và hồi chiêu.',
'- Hiệu ứng bất lợi của kỹ năng có lần kiểm tra xác suất riêng sau khi trúng; trúng gây sát thương không đảm bảo áp hiệu ứng. AOE/bẫy kiểm tra riêng cho từng địch; hào quang thuần hiệu ứng cũng kiểm tra Chính xác trước, rồi mới kiểm tra xác suất hiệu ứng. Mỗi bậc kỹ năng tăng 5 điểm % xác suất, tối đa 95%. Hồi máu/buff có lợi không kiểm tra Chính xác. Sát thương theo thời gian đã áp thành công không kiểm tra Né tránh lại.',
'- Chí mạng kiểm tra sau khi trúng, chỉ áp dụng đòn trực tiếp đơn mục tiêu; không áp dụng AOE, bẫy hoặc sát thương định kỳ trong bản thử.','',
'## Sát thương có khoảng tối thiểu–tối đa','',
'- Mọi kỹ năng gây sát thương có hai đầu mút tối thiểu và tối đa, dựa trên Sức mạnh hoặc Nội lực. Mỗi lần gây sát thương có một loại xác định: Vật lý, Phép hoặc Chuẩn. Class có bộ kỹ năng vật lý và phép, không có loại sát thương hỗn hợp.',
'- Đầu mút vật lý sau Giáp = vật lý × 100 / (100 + Giáp). Đầu mút phép sau Kháng phép = phép × 100 / (100 + Kháng phép). Bỏ qua giáp và phá giáp áp dụng trước công thức này.',
'- Chí mạng nhân cả hai đầu mút với hệ số tổng 125% (hoặc hệ số đã nâng của nhân vật). Áp dụng phòng thủ theo đúng loại, rồi Giảm thương và các giảm trừ phù hợp; sau đó làm tròn xuống **một lần**. Sát thương Chuẩn chỉ chịu Giảm thương, bỏ qua Giáp, Kháng phép, Thế thủ và Bảo hộ.',
'- Chọn một số nguyên ngẫu nhiên từ đầu mút tối thiểu tới tối đa sau giảm trừ, bao gồm cả hai đầu. Đòn trúng gây ít nhất 1 sát thương. Không làm tròn riêng từng phần trước khi cộng.',
'- Giảm thương áp dụng cả sát thương vật lý, phép, bẫy và sát thương theo thời gian. Thế thủ và giảm thương riêng của Bảo hộ không giảm sát thương Chuẩn.',
'- Khiên hấp thụ sát thương trước Máu. Máu thực mất giới hạn ở lượng Máu còn lại; hút máu không tính phần bị khiên hấp thụ hoặc phần dư khi kết liễu.',
'- Né là không phát sinh lần sát thương, không phải một đòn có số sát thương dương bằng 0. Toàn bộ số sát thương hiển thị là số nguyên dương.',
'- Bảng cây kỹ năng hiển thị khoảng cơ bản trước phòng thủ và nội tại theo tình huống. Menu xác nhận trên mục tiêu hiển thị khoảng sau phòng thủ/nội tại và trước chí mạng, cùng xác suất trúng.','',
'## Thông tin kỹ năng và chọn mục tiêu','',
'- Định dạng: Tên — Kỹ năng Chủ động/Bị động — Chọn mục tiêu/AoE/Buff/Bẫy — Tầm dùng: nội dung và khoảng giá trị.',
'- `1.5 m`: khoảng cách tối đa từ người thi triển tới mục tiêu. `8 m/R: 3 m`: chọn tâm trong 8 m, vùng tròn bán kính 3 m.',
'- `S/3 m`: dùng được lên bản thân hoặc đồng đội trong tối đa 3 m. Không chữa cho địch. `S`: chỉ bản thân. `S/R: 2 m`: lấy bản thân làm tâm.',
'- Kỹ năng Chủ động dùng Action (hình tròn xanh) hoặc Bonus Action (hình thoi cam) như biểu tượng trên nút. Kỹ năng Bị động của cây chỉ có hiệu lực sau khi học; nội tại class luôn có và không cần thao tác.',
'- Tất cả kỹ năng và buff trên đơn vị khác cần đường nhìn, trừ kỹ năng ghi vượt vật cản như Thiên thạch.',
'- Có 3 ô kỹ năng chủ động; Di chuyển, đánh thường, bình hồi máu và nội tại luôn có. Đổi bộ kỹ năng trước giao tranh hoặc sau khi trận kết thúc.','',
'## Năng lượng, Nhanh nhẹn và Tốc độ','',
'- Trận mới bắt đầu đầy Năng lượng theo class. Ở đầu mỗi lượt của nhân vật, hồi đúng lượng Nội năng, không vượt Năng lượng tối đa. Năng lượng dư giữ sang lượt sau; có thể có phần thập phân.',
'- Nhanh nhẹn quyết định thứ tự hành động: cao hơn đi trước; hòa điểm giữ thứ tự ổn định, ưu tiên người chơi khi hòa. Thứ tự được xếp lại đầu mỗi vòng.',
'- Tốc độ là ngân sách mét di chuyển riêng, làm mới đầu lượt. Nhanh nhẹn không cộng thêm mét. Làm chậm giảm ngân sách này, bất động/choáng chặn di chuyển.',
'- Có 1 Action và 1 Bonus Action mỗi lượt. Có thể chia di chuyển trước và sau hành động. Cooldown tính theo số lượt riêng trọn vẹn phải chờ sau lượt sử dụng. Ví dụ hồi 1: dùng lượt T1, không dùng được T2, dùng lại từ T3. Hồi N chặn T2 tới T(N+1), sẵn sàng ở T(N+2). Lượt địch không làm giảm bộ đếm; hồi 0 không thêm lượt chờ.','',
'## Thời lượng theo người gây hiệu ứng','',
'Mỗi hiệu ứng lưu người tạo và bộ đếm lượt riêng của người đó. Không giảm ngay khi áp dụng và không giảm khi người bị tác động kết thúc lượt. Chỉ khi bắt đầu lượt kế tiếp của người tạo, hiệu ứng mới giảm 1. Thời điểm gây sát thương tách riêng: các core DOT tick ở đầu lượt nạn nhân; hồi phục và nguyền theo hệ số tick ở đầu lượt người tạo.','',
'Ví dụ A gây Choáng 3 lượt lên B trong lượt A1:','',
'| Mốc | Choáng còn lại |','|---|---:|','| A1 vừa áp dụng | 3 |','| B hành động/bỏ lượt | 3 |','| Đầu A2 | 2 |','| B hành động/bỏ lượt | 2 |','| Đầu A3 | 1 |','| Đầu A4 | Hết |','',
'- Tự buff hồi phục 3 lượt: vừa dùng còn 3; đầu lượt sau hồi lần 1 rồi còn 2; đầu lượt sau nữa hồi lần 2 rồi còn 1; đầu lượt kế tiếp hồi lần 3 và hết. Phần hồi tức thì, nếu có, tách riêng.',
'- Buff lên đồng đội vẫn đếm theo người thi triển, không theo đồng đội nhận buff.',
'- Thiêu Đốt/Trúng Độc/Chảy Máu dùng registry core, gây sát thương ở đầu lượt nạn nhân trong khi hiệu ứng còn hiệu lực. Nguyền riêng của Warlock và Hồi phục định kỳ tick ở đầu lượt người tạo.',
'- Áp lại cùng loại làm mới thời lượng và đổi sang nguồn mới; không cộng dồn vô hạn. Hiệu ứng của các người tạo khác nhau không bị trừ chung mỗi lượt bất kỳ.',
'- Nếu người tạo bị hạ, slot lượt đã xếp của họ vẫn cập nhật đồng hồ hiệu ứng để các trạng thái tự hết; đơn vị bị hạ không được di chuyển hoặc hành động.',
'- Choáng bỏ hành động và di chuyển. Kháng choáng là buff riêng, đếm theo lượt của chính người được bảo vệ. Bất động chỉ chặn di chuyển.',
'- Bẫy tối đa 2, tồn tại 3 lượt của Ranger; kiểm tra cả đoạn đường để không bỏ sót khi hoạt ảnh nhảy khung. Bẫy bị tiêu thụ dù địch né được cú kích hoạt.','',
'## Tăng cấp và phạm vi','',
'- XP thắng trận = 100 + 30 × (cấp − 1); cần lên cấp = 180 + 45 × (cấp − 1). Giữ phần dư và nhận thưởng một lần mỗi trận. Cấp tối đa 20.',
'- Tên, class, cấp, XP, bậc kỹ năng, bộ kỹ năng và trang bị lưu cục bộ trên thiết bị. Bản lưu cũ được chuyển đổi, giữ nhân vật và các kỹ năng còn thỏa điều kiện; điểm chưa dùng được tính lại.',
'- Bản thử có một người chơi và ba địch. Bộ chọn mục tiêu buff hỗ trợ điều kiện đồng đội/S/3 m; bản đồ hiện chưa thêm đội hình đồng minh hoặc nhiều người chơi.',
'- Trang bị và cây kỹ năng đã có giao diện riêng. Cửa hàng, túi đồ đầy đủ, boss và chiến dịch nhiều bản đồ là các bước sau. Xem [trang bị và cây kỹ năng](CHARACTER_AND_SKILLS.md), [hiệu ứng core](CORE_EFFECTS.md).','');
for(const [id,cls] of Object.entries(CLASSES)){
  lines.push(`## ${id} — ${cls.role}`,'',cls.summary,'',`**Điểm yếu:** ${cls.weakness}`,'',`**Nội tại:** ${cls.passive}`,'');
  for(const passive of cls.passives)lines.push(`- ${skillInfo(passive,statsFor(id,1))}`);
  lines.push('',`**Cấp 15:** Học Tinh thông trong cây; mỗi bậc tăng dần hiệu quả nội tại.`,'',`**Cấp 20:** Học Di sản đế chế trong cây. Xem dữ liệu bậc chi tiết trong dist/progression.js.`,'','Các khoảng dưới đây dùng chỉ số cuối ở cấp mở khóa kỹ năng, trước phòng thủ của mục tiêu.','');
  for(const skill of cls.skills){const stats=statsFor(id,skill.level);lines.push(`### ${skill.name} · Lv.${skill.level} · ${skill.branch}`,'',skillInfo(skill,stats),'',`Tiêu hao ${skill.type==='bonus'?'Bonus Action':'Action'} · ${skill.cost} Năng lượng · Hồi ${skill.cd} lượt.`,'');}
}
lines.push('## Xác suất hiệu ứng kỹ năng','', '| Class | Kỹ năng | Hiệu ứng | Bậc 1 | Bậc 5 |','|---|---|---|---:|---:|');
for(const [id,cls] of Object.entries(CLASSES))for(const skill of cls.skills)for(const key of ['status','trapStatus','aura'])if(skill[key]){
  const fifth=sandbox.RemnantProgression.abilityFor({classId:id,level:20,ranks:{}},skill.id,5);
  lines.push(`| ${id} | ${skill.name} | ${sandbox.RemnantRules.STATUS_LABELS[skill[key].type]} | ${skill[key].chance}% | ${fifth[key].chance}% |`);
}
lines.push('','Xác suất trong bảng là có điều kiện sau khi trúng; không cộng vào Chính xác. Dòng đặc biệt trang bị vẫn giữ tỷ lệ 2–5% riêng, không được cộng thêm tỷ lệ từ nâng bậc kỹ năng.','');
writeFileSync(new URL('../docs/CLASS_BALANCE.md',import.meta.url),lines.join('\n'));
console.log('Updated docs/CLASS_BALANCE.md for 14 attributes, ranged skills and source-turn timing.');
