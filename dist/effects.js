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
const GENERAL={
 slow:'Giảm khả năng di chuyển.',root:'Không thể di chuyển; vẫn có thể đánh thường và dùng kỹ năng trong tầm.',stun:'Không thể di chuyển hoặc sử dụng Action và Bonus Action.',freeze:'Không thể di chuyển hoặc sử dụng Action và Bonus Action.',
 bleed:'Nhận sát thương Chuẩn theo Máu tối đa ở đầu lượt nạn nhân; bỏ qua Giáp và Kháng phép, chịu Giảm thương.',burn:'Nhận sát thương Phép theo Máu tối đa ở đầu lượt nạn nhân; chịu Kháng phép và Giảm thương.',poison:'Nhận sát thương Phép theo Máu tối đa ở đầu lượt nạn nhân; chịu Kháng phép và Giảm thương.',
 armorBreak:'Giảm Giáp.',resistBreak:'Giảm Kháng phép.',silence:'Không thể dùng kỹ năng chủ động; vẫn được đánh thường, di chuyển và dùng vật phẩm.',disease:'Không thể hồi máu hoặc nhận hồi máu, bao gồm hút máu.',accuracyDown:'Giảm Chính xác, có giới hạn tối thiểu.',blind:'Giảm Chính xác.',offBalance:'Giảm Né tránh.',chill:'Giảm lượng hồi máu nhận vào; không giảm Khiên Ảo.',paralysis:'Không thể sử dụng Bonus Action; vẫn được di chuyển và dùng Action.',weakness:'Giảm sát thương gây ra và tăng sát thương nhận vào.',divineDot:'Nhận sát thương Phép ở đầu lượt nạn nhân; chịu Kháng phép và Giảm thương.',knockback:'Đẩy mục tiêu ra xa; dừng trước vật cản hoặc đơn vị khác.',
 regen:'Hồi Máu ở đầu lượt của người thi triển.',shield:'Nhận một lớp máu ảo giúp chống đỡ một lượng sát thương nhất định trước khi mất Máu.',armorWard:'Tăng Giáp và Kháng phép.',endurance:'Tích lũy Giáp và Kháng phép khi bị đánh trúng. Cộng lớp không làm mới thời lượng; sau khi hết cần chờ hồi trước khi tích lũy lại.',counter:'Có khả năng phản công bằng đòn đánh thường khi bị đánh trúng trong phạm vi cận chiến. Không tạo chuỗi phản công.',evasionBuff:'Tăng Né tránh.',nextMove:'Tăng quãng đường di chuyển ngay khi nhận hiệu ứng.',nextStrike:'Tăng sát thương của đòn đánh hoặc kỹ năng đơn mục tiêu kế tiếp; tiêu hao khi ra đòn.',enchant:'Tăng Sát thương chí mạng và cho phép gây Suy Yếu khi đánh trúng. Suy Yếu giảm sát thương gây ra và tăng sát thương nhận vào.',mirage:'Mỗi lần đánh trúng hoặc né thành công tích lũy Chính xác và Né tránh. Các lớp mất khi hiệu ứng kết thúc.',iceArmor:'Phản sát thương Phép khi bị đánh trúng; không kích hoạt chuỗi phản sát thương.',divineBlessing:'Đòn đánh và kỹ năng đơn mục tiêu đánh trúng gây thêm sát thương Phép.',damageWard:'Giảm toàn bộ sát thương nhận vào.',arcaneMastery:'Tăng Nội lực, đồng thời tăng giá Năng lượng của các kỹ năng chủ động đã học; đánh thường và vật phẩm không chịu phụ phí.',precision:'Tăng Chính xác và Tỉ lệ chí mạng.',reflect:'Phản lại một phần Máu thực mất bằng cùng loại sát thương; không tạo chuỗi phản lại.',energyRestore:'Hồi một phần Năng lượng đang thiếu khi đánh trúng.'
};
function describe(spec){return GENERAL[resolve(spec).type];}
function details(spec){const e=resolve(spec),n=number;switch(e.type){
 case 'slow':return `−${pct(e.power)} Tốc độ`;
 case 'bleed':case 'burn':case 'poison':return `${pct(e.healthRatio)} Máu tối đa mỗi lượt, sát thương ${e.damageType==='true'?'Chuẩn':'Phép'}`;
 case 'armorBreak':return `−${pct(e.power)} Giáp`;case 'resistBreak':return `−${pct(e.power)} Kháng phép`;
 case 'accuracyDown':return `−${Math.floor(e.amount)} Chính xác, tối thiểu 5`;case 'blind':return `−${pct(e.power)} Chính xác`;case 'offBalance':return `−${pct(e.power)} Né tránh`;case 'chill':return `−${pct(e.power)} hồi Máu nhận vào`;
 case 'weakness':return `−${pct(e.power)} sát thương gây ra, +${pct(e.power)} sát thương nhận vào`;
 case 'divineDot':return `${Math.max(1,Math.floor(e.dotAmount||0))} sát thương Phép mỗi lượt`;case 'knockback':return `${n(e.distance)} m`;
 case 'regen':return `${e.healing?.min||0}–${e.healing?.max||0} Máu mỗi lượt`;case 'shield':return `${Math.max(0,Math.floor(e.amount||0))} điểm`;
 case 'armorWard':return `+${pct(e.power)} Giáp và Kháng phép`;
 case 'endurance':return `+${pct(e.power)} Giáp và Kháng phép mỗi lớp · ${e.stacks||1} lớp · Hồi 2 lượt sau khi hết`;
 case 'counter':return `${n(e.chance)}% phản công · Tầm 1.5 m`;
 case 'evasionBuff':return `+${Math.floor(e.amount)} Né tránh`;case 'nextMove':return `+${n(e.amount)} m`;case 'nextStrike':return `+${pct(e.power)} sát thương`;
 case 'enchant':return `+${n(e.critBonus)} điểm % Sát thương chí mạng · ${e.procChance||45}% gây Suy Yếu trong ${e.debuffTurns||2} lượt, −15% sát thương gây ra và +15% sát thương nhận vào`;
 case 'mirage':return `+${Math.floor(e.amount)} Chính xác và Né tránh mỗi lớp · ${e.stacks||0} lớp`;
 case 'iceArmor':return `${Math.max(1,Math.floor(e.reflectAmount||0))} sát thương Phép phản lại`;
 case 'divineBlessing':return `+${Math.floor(e.amount)} sát thương Phép mỗi đòn đơn mục tiêu`;case 'damageWard':return `+${n(e.amount)} điểm % Giảm thương`;
 case 'arcaneMastery':return `+${pct(e.power)} Nội lực · +${e.extraCost||1} Năng lượng mỗi kỹ năng chủ động`;
 case 'precision':return `+${Math.floor(e.accuracy)} Chính xác · +${n(e.critBonus)} điểm % Tỉ lệ chí mạng`;
 case 'reflect':return `${pct(e.ratio)} sát thương vừa nhận`;case 'energyRestore':return `${pct(e.ratio)} Năng lượng đang thiếu`;
 default:return '';
}}
function info(spec){const e=resolve(spec);return {name:e.name,description:describe(e),turns:Math.max(0,e.turns||0),source:e.sourceName||e.sourceId||'người gây hiệu ứng'};}
function visibleStates(unit){if(!unit||unit.hp<=0)return [];const out=[];for(const group of ['buffs','statuses'])for(const [type,effect]of Object.entries(unit[group]||{})){if(!effect||typeof effect!=='object'||!Number.isFinite(Number(effect.turns))||effect.turns<=0||type==='shield'&&!(unit.shield>0))continue;const polarity=D[type]?.polarity||effect.polarity||(group==='buffs'?'positive':'negative');out.push({type,group,polarity,name:D[type]?.name||effect.name||type,turns:Math.floor(effect.turns),effect});}return out.sort((a,b)=>Number(a.polarity==='negative')-Number(b.polarity==='negative'));}
root.RemnantEffects={DEFINITIONS:D,resolve,describe,details,info,visibleStates};
})(globalThis);
