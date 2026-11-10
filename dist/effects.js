(function(root){
'use strict';
const D={
 slow:{name:'Làm Chậm',polarity:'negative',power:.5},root:{name:'Bất Động',polarity:'negative'},stun:{name:'Choáng',polarity:'negative'},freeze:{name:'Đóng Băng',polarity:'negative'},
 bleed:{name:'Chảy Máu',polarity:'negative',tickOn:'targetStart',damageType:'true',healthRatio:.02,fixedDamage:true},burn:{name:'Thiêu Đốt',polarity:'negative',tickOn:'targetStart',damageType:'magic',healthRatio:.04,fixedDamage:true},poison:{name:'Trúng Độc',polarity:'negative',tickOn:'targetStart',damageType:'magic',healthRatio:.04,fixedDamage:true},
 armorBreak:{name:'Phá Giáp',polarity:'negative',power:.25},resistBreak:{name:'Ăn Mòn Kháng Phép',polarity:'negative',power:.1},silence:{name:'Câm Lặng',polarity:'negative'},disease:{name:'Bệnh Tật',polarity:'negative'},
 accuracyDown:{name:'Uy Áp',polarity:'negative',amount:10},blind:{name:'Mù',polarity:'negative',power:.25},offBalance:{name:'Mất Thăng Bằng',polarity:'negative',power:.25},chill:{name:'Tê Cóng',polarity:'negative',power:.4},paralysis:{name:'Tê Liệt',polarity:'negative'},weakness:{name:'Suy Yếu',polarity:'negative',power:.15},divineDot:{name:'Thiên Phạt',polarity:'negative',tickOn:'targetStart',damageType:'magic'},knockback:{name:'Đẩy Lùi',polarity:'negative',distance:1.5,instant:true},
 regen:{name:'Hồi Phục',polarity:'positive',tickOn:'sourceStart'},shield:{name:'Khiên Ảo',polarity:'positive'},armorWard:{name:'Kim Giáp',polarity:'positive',power:.15},endurance:{name:'Bền Bỉ',polarity:'positive',power:.05,stacks:1},counter:{name:'Phản Đòn',polarity:'positive',chance:35},evasionBuff:{name:'Thoắt Ẩn Thoắt Hiện',polarity:'positive',amount:15},nextMove:{name:'Bước Chân Đạo Tặc',polarity:'positive',amount:3},nextStrike:{name:'Tập Kích',polarity:'positive',power:.15},enchant:{name:'Dao Cường Hoá',polarity:'positive',critBonus:10},mirage:{name:'Biến Ảnh',polarity:'positive',amount:4,stacks:0},iceArmor:{name:'Băng Giáp',polarity:'positive',scale:.25},divineBlessing:{name:'Thần Phúc',polarity:'positive',amount:16},damageWard:{name:'Thánh Quang Bảo Hộ',polarity:'positive',amount:10},arcaneMastery:{name:'Thuật Pháp Tinh Thông',polarity:'positive',power:.2,extraCost:1},precision:{name:'Mắt Ưng',polarity:'positive',accuracy:10,critBonus:5},
 reflect:{name:'Phản Chấn',trigger:'receivedHit',ratio:.15,instant:true},energyRestore:{name:'Hồi Năng Lượng',trigger:'hit',ratio:.1,instant:true}
};
const number=x=>Number(Number(x||0).toFixed(2)),pct=x=>number(x*100)+'%';
function resolve(spec){const id=typeof spec==='string'?spec:spec.type||spec.coreEffect||spec.effect,base=D[id];if(!base)throw Error('Hiệu ứng không hợp lệ: '+id);const e={...base,...(typeof spec==='string'?{}:spec),type:id};if(base.fixedDamage){e.damageType=base.damageType;e.healthRatio=base.healthRatio;}return e;}
function describe(spec){const e=resolve(spec),n=number;switch(e.type){
 case 'slow':return `Giảm ${pct(e.power)} Tốc độ di chuyển.`;
 case 'root':return 'Không thể di chuyển; vẫn có thể đánh thường và sử dụng kỹ năng trong tầm.';
 case 'stun':case 'freeze':return 'Không thể di chuyển hoặc sử dụng Action và Bonus Action.';
 case 'bleed':case 'burn':case 'poison':return `Đầu lượt nạn nhân nhận sát thương ${e.damageType==='true'?'Chuẩn':'Phép'} bằng ${pct(e.healthRatio)} Máu tối đa.${e.damageType==='true'?' Chỉ Giảm thương làm giảm lượng sát thương.':' Kháng phép và Giảm thương có thể giảm sát thương.'}`;
 case 'armorBreak':return `Giảm ${pct(e.power)} Giáp.`;
 case 'resistBreak':return `Giảm ${pct(e.power)} Kháng phép.`;
 case 'silence':return 'Không thể dùng kỹ năng chủ động; vẫn được đánh thường, di chuyển và dùng vật phẩm.';
 case 'disease':return 'Không thể hồi máu hoặc nhận hồi máu, bao gồm hút máu.';
 case 'accuracyDown':return `Giảm ${n(e.amount)} Chính xác, không thể làm chỉ số này xuống dưới 5.`;
 case 'blind':return `Giảm ${pct(e.power)} Chính xác.`;
 case 'offBalance':return `Giảm ${pct(e.power)} Né tránh.`;
 case 'chill':return `Giảm ${pct(e.power)} lượng hồi máu nhận vào; không giảm Khiên Ảo.`;
 case 'paralysis':return 'Không thể sử dụng Bonus Action; vẫn được di chuyển và dùng Action.';
 case 'weakness':return `Giảm ${pct(e.power)} sát thương gây ra và tăng ${pct(e.power)} sát thương nhận vào.`;
 case 'divineDot':return `Đầu lượt nạn nhân nhận ${Math.max(1,Math.floor(e.dotAmount||0))} sát thương Phép, chịu Kháng phép và Giảm thương.`;
 case 'knockback':return `Đẩy mục tiêu ra xa ${n(e.distance)} m; dừng trước vật cản hoặc đơn vị khác.`;
 case 'regen':return `Hồi ${e.healing?.min||0}–${e.healing?.max||0} Máu ở đầu lượt của người thi triển.`;
 case 'shield':return 'Nhận một lớp máu ảo giúp chống đỡ một lượng sát thương nhất định trước khi mất Máu.';
 case 'armorWard':return `Tăng ${pct(e.power)} Giáp và Kháng phép.`;
 case 'endurance':return `Mỗi lớp tăng ${pct(e.power)} Giáp và Kháng phép; hiện có ${e.stacks||1} lớp. Thời lượng không làm mới khi cộng lớp; sau khi hết phải chờ 2 lượt trước khi tích lũy lại.`;
 case 'counter':return `${n(e.chance)}% xác suất phản công bằng một đòn đánh thường khi bị đánh trúng bởi kẻ địch trong 1,5 m. Không tạo chuỗi phản công.`;
 case 'evasionBuff':return `Tăng ${n(e.amount)} Né tránh.`;
 case 'nextMove':return `Tăng ${n(e.amount)} m di chuyển trong lượt kế tiếp.`;
 case 'nextStrike':return `Đòn đánh/kỹ năng đơn mục tiêu kế tiếp tăng ${pct(e.power)} sát thương. Hiệu lực được dùng khi ra đòn.`;
 case 'enchant':return `Tăng ${n(e.critBonus)} điểm % Sát thương chí mạng. Khi đánh trúng có ${e.procChance||45}% xác suất gây Suy Yếu trong ${e.debuffTurns||2} lượt.`;
 case 'mirage':return `Mỗi lần đánh trúng hoặc né thành công nhận thêm ${n(e.amount)} Chính xác và ${n(e.amount)} Né tránh; hiện có ${e.stacks||0} lớp. Các lớp mất khi Biến Ảnh kết thúc.`;
 case 'iceArmor':return `Khi bị đánh trúng, phản lại ${Math.max(1,Math.floor(e.reflectAmount||0))} sát thương Phép. Không kích hoạt phản sát thương tiếp.`;
 case 'divineBlessing':return `Đòn đánh và kỹ năng đơn mục tiêu đánh trúng gây thêm ${n(e.amount)} sát thương Phép.`;
 case 'damageWard':return `Tăng ${n(e.amount)} điểm % Giảm thương.`;
 case 'arcaneMastery':return `Tăng ${pct(e.power)} Nội lực; mỗi kỹ năng chủ động đã học tốn thêm ${e.extraCost||1} Năng lượng. Đánh thường và vật phẩm không chịu phụ phí.`;
 case 'precision':return `Tăng ${n(e.accuracy)} Chính xác và ${n(e.critBonus)} điểm % Tỉ lệ chí mạng.`;
 case 'reflect':return 'Khi bị đánh trúng, phản 15% Máu thực mất bằng cùng loại sát thương; không kích hoạt chuỗi phản lại.';
 case 'energyRestore':return 'Khi đánh trúng, hồi 10% Năng lượng đang thiếu.';
 default:return 'Hiệu ứng đang có hiệu lực.';
}}
function info(spec){const e=resolve(spec);return {name:e.name,description:describe(e),turns:Math.max(0,e.turns||0),source:e.sourceName||e.sourceId||'người gây hiệu ứng'};}
root.RemnantEffects={DEFINITIONS:D,resolve,describe,info};
})(globalThis);
