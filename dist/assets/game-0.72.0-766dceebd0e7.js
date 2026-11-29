/* effects.js */
(function(root){
'use strict';
const D={
 mutantPoison:{name:'Dị Độc',polarity:'negative',tickOn:'targetStart',damageType:'magic'},
 electricCharge:{name:'Điện Tích',polarity:'positive'},
 lifelineSong:{name:'Hộ Mệnh',polarity:'positive',turns:2},vanguardOath:{name:'Thệ Ước',polarity:'positive',turns:2},stormRing:{name:'Lôi Đài Dẫn Phong',polarity:'positive',turns:2},
 threat:{name:'Đe Doạ',polarity:'negative',turns:2},madness:{name:'Điên Loạn',polarity:'negative',turns:1},mindLock:{name:'Khoá Tâm Trí',polarity:'negative',power:.15},charm:{name:'Quyến Rũ',polarity:'negative',power:.15},mindVeil:{name:'Màn Che Tiềm Thức',polarity:'positive'},mindField:{name:'Giới Hạn Tâm Linh',polarity:'positive'},fieldSlow:{name:'Làm Chậm Tâm Linh',polarity:'negative',power:.5},
 psychicSword:{name:'Tâm Kiếm',polarity:'positive',turns:3},psychicWire:{name:'Tơ Săn',polarity:'positive',turns:3},psychicPincer:{name:'Kẹp Kiếm',polarity:'positive'},
 soundColor:{name:'Âm Sắc',polarity:'positive'},hiddenBlades:{name:'Bao Ám Khí',polarity:'positive'},
 deathblade:{name:'Lưỡi Đao Tử Thần',polarity:'positive'},houndBond:{name:'Nhanh Nhẹn',polarity:'positive'},darkArts:{name:'Bí Thuật Hắc Ám',polarity:'positive'},woundedRecovery:{name:'Đại Bản Cường Hóa',polarity:'positive'},
 waterMark:{name:'Thủy Ấn',polarity:'negative',turns:2},waterHarmony:{name:'Giao Hòa',polarity:'positive',stacks:1,maxStacks:2,evasion:1,magicResist:2},lifeFlow:{name:'Sinh Lưu',polarity:'positive',amount:4},tidalForce:{name:'Thủy Lực',polarity:'positive',amount:3,critBonus:3},
 disarm:{name:'Giải Giới',polarity:'negative'},challenge:{name:'Thách Thức',polarity:'positive'},elation:{name:'Đắc Ý',polarity:'positive',critBonus:10},
 courage:{name:'Dũng Khí',polarity:'positive',power:.1},
 controlImmunity:{name:'Kháng Ma Thuật',polarity:'positive'},warriorBlessing:{name:'Ban Phước',polarity:'positive',accuracy:3,missingRatio:.04,minimum:6},pull:{name:'Kéo Về',polarity:'negative',meleeRange:1.5,instant:true},
 empower:{name:'Cường Hóa',polarity:'positive',critBonus:3},stalk:{name:'Rình Rập',polarity:'positive',healthRatio:.08},deepWound:{name:'Vết Thương Sâu',polarity:'negative',tickOn:'targetStart',damageType:'true',healthRatio:.04,accuracyLoss:10,fixedDamage:true},hide:{name:'Ẩn Nấp',polarity:'positive',evasionPercent:.15,firstHitReduction:.2,guardAvailable:true},
 electricShock:{name:'Sốc Điện',polarity:'negative',power:.25},thunderArmor:{name:'Lôi Giáp',polarity:'positive',chance:45,ratio:.25,scale:1.25,distance:1.5},stormStride:{name:'Phong Lôi Thác',polarity:'positive',amount:1},
 sativaCurse:{name:'Nguyền Rủa',polarity:'negative'},soulBind:{name:'Trói Hồn',polarity:'negative',healingRatio:.02,healingMin:2},parasite:{name:'Nấm Ký Sinh',polarity:'negative',power:.25},entangle:{name:'Trói Chân',polarity:'negative'},
 soulShock:{name:'Hoảng Hồn',polarity:'negative',power:.4},soulFire:{name:'Lửa Hồn',polarity:'negative',tickOn:'targetStart',damageType:'magic',healthRatio:.04,levelDamage:true,fixedDamage:true},flourish:{name:'Hào Hoa',polarity:'positive',amount:1.5,accuracy:7},
 slow:{name:'Làm Chậm',polarity:'negative',power:.5},root:{name:'Bất Động',polarity:'negative'},stun:{name:'Choáng',polarity:'negative'},freeze:{name:'Đóng Băng',polarity:'negative'},
 bleed:{name:'Chảy Máu',polarity:'negative',tickOn:'targetStart',damageType:'true',healthRatio:.02,fixedDamage:true},burn:{name:'Thiêu Đốt',polarity:'negative',tickOn:'targetStart',damageType:'magic',healthRatio:.04,fixedDamage:true},poison:{name:'Trúng Độc',polarity:'negative',tickOn:'targetStart',damageType:'magic',healthRatio:.04,fixedDamage:true},
 armorBreak:{name:'Phá Giáp',polarity:'negative',power:.25},resistBreak:{name:'Giảm Kháng',polarity:'negative',power:.1},silence:{name:'Câm Lặng',polarity:'negative'},disease:{name:'Bệnh Tật',polarity:'negative'},
 accuracyDown:{name:'Uy Áp',polarity:'negative',amount:10},blind:{name:'Mù',polarity:'negative',power:.25},offBalance:{name:'Mất Thăng Bằng',polarity:'negative',power:.25},wounded:{name:'Vết Thương Hở',polarity:'negative',power:.3},chill:{name:'Tê Cóng',polarity:'negative',power:.4},paralysis:{name:'Tê Liệt',polarity:'negative'},weakness:{name:'Suy Yếu',polarity:'negative',power:.15},divineDot:{name:'Thiên Phạt',polarity:'negative',tickOn:'targetStart',damageType:'magic'},knockback:{name:'Đẩy Lùi',polarity:'negative',distance:1.5,instant:true},
 regen:{name:'Hồi Phục',polarity:'positive',tickOn:'sourceStart'},shield:{name:'Khiên Ảo',polarity:'positive'},armorWard:{name:'Kim Giáp',polarity:'positive',power:.15},endurance:{name:'Bền Bỉ',polarity:'positive',power:.01,stacks:1},counter:{name:'Phản Đòn',polarity:'positive',chance:35},evasionBuff:{name:'Thoắt Ẩn Thoắt Hiện',polarity:'positive',amount:15},nextMove:{name:'Bước Chân Đạo Tặc',polarity:'positive',amount:3},nextStrike:{name:'Tập Kích',polarity:'positive',power:.15},enchant:{name:'Dao Cường Hoá',polarity:'positive',critBonus:10},mirage:{name:'Biến Ảnh',polarity:'positive',amount:4,stacks:0},iceArmor:{name:'Băng Giáp',polarity:'positive',scale:.25},divineBlessing:{name:'Thần Phúc',polarity:'positive',amount:16},damageWard:{name:'Thánh Quang Bảo Hộ',polarity:'positive',amount:10},arcaneMastery:{name:'Thuật Pháp Tinh Thông',polarity:'positive',power:.2,extraCost:1},precision:{name:'Ưng Nhãn Thuật',polarity:'positive',accuracy:10,critBonus:5},
 nextPierce:{name:'Tập Kích Xuyên Giáp',polarity:'positive',power:.1},healingAmp:{name:'Chuyển Hoá',polarity:'positive',power:.25},shotMark:{name:'Xạ Kích',polarity:'negative',stacks:1,maxStacks:5,permanent:true},
 reflect:{name:'Phản Chấn',trigger:'receivedHit',ratio:.15,instant:true},energyRestore:{name:'Hồi Năng Lượng',trigger:'hit',ratio:.1,instant:true}
};
Object.assign(D,{
 npcStats:{name:'Cường Hóa',polarity:'positive'},preyStrike:{name:'Săn Mồi',polarity:'positive'},npcFury:{name:'Cuồng Săn',polarity:'positive'},npcPredator:{name:'Bản Năng Săn Mồi',polarity:'positive'},npcVengeance:{name:'Báo Thù',polarity:'positive'},lotusWeakness:{name:'Nhược Kháng',polarity:'negative',power:.03,stacks:1,maxStacks:4},thornScar:{name:'Thương Ngân',polarity:'negative',tickOn:'targetStart',damageType:'physical',healthRatio:.05}
});
const number=x=>Number(Number(x||0).toFixed(2)),pct=x=>number(x*100)+'%';
function resolve(spec){const id=typeof spec==='string'?spec:spec.type||spec.coreEffect||spec.effect,base=D[id];if(!base)throw Error('Hiệu ứng không hợp lệ: '+id);const e={...base,...(typeof spec==='string'?{}:spec),type:id};if(base.fixedDamage){e.damageType=base.damageType;e.healthRatio=e.healthRatioOverride??base.healthRatio;}return e;}
const GENERAL={
 mutantPoison:'Nhận sát thương Phép theo Máu tối đa ở đầu lượt và giảm Kháng phép theo số lớp. Thêm lớp làm mới thời lượng.',
 electricCharge:'Tăng sát thương Phép khi đánh trúng theo số lớp và Máu tối đa của địch. Đòn trúng thêm lớp và làm mới thời lượng.',
 lifelineSong:'Hồi Máu khi đồng đội được liên kết sống sót sau một đòn đánh.',vanguardOath:'Wrathnar gánh một phần sát thương nhận vào thay cho đồng đội ở gần.',stormRing:'Vùng sấm sét đánh kẻ địch bị đẩy hoặc kéo qua rìa.',
 threat:'Tích lũy dấu ấn tâm linh của người gây hiệu ứng. Đủ lớp sẽ tiêu hao toàn bộ và gây Điên Loạn; thêm lớp làm mới thời lượng chung.',madness:'Di chuyển mất kiểm soát và tự đánh thường đơn vị gần nhất trong tầm, bất kể phe. Chỉ dùng Action đang có, không dùng kỹ năng hoặc vật phẩm; vẫn chịu khống chế khác.',mindLock:'Giảm Kháng phép và Chính xác.',charm:'Không thể tấn công người gây hiệu ứng và giảm sát thương gây ra. Không đổi phe; vẫn bị tác động bởi Điên Loạn.',mindVeil:'Tăng Né tránh. Lần né thành công đầu tiên trong mỗi lần thi triển hồi Năng lượng; lớp tăng Né tránh vẫn tiếp tục tồn tại.',mindField:'Vùng tâm linh cố định ngăn kẻ địch đi qua biên giới bằng di chuyển, đẩy/kéo hoặc dịch chuyển. Đồng minh và đòn đánh đi qua bình thường. Kẻ địch bên trong bị làm chậm; người tạo vùng nhận Khiên Ảo ở lần đầu vào vùng.',fieldSlow:'Giảm tốc độ khi đứng trong vùng tâm linh của đối thủ; mất ngay khi vùng kết thúc hoặc rời vùng.',
 psychicSword:'Lưỡi kiếm ảo làm nguồn thi triển, điểm hoán vị và phối hợp cùng Cynthia.',psychicWire:'Đường tơ cố định kích hoạt lên đối thủ đầu tiên di chuyển hoặc bị đẩy/kéo cắt qua; biến mất sau một lần kích hoạt.',psychicPincer:'Đối thủ bị Cynthia và Tâm Kiếm kẹp từ hai phía, cho phép kỹ năng phù hợp nhận lợi thế tấn công.',
 soundColor:'Tích lớp khi gây sát thương. Đủ ba lớp, đòn đánh trúng kế tiếp tăng sát thương và hồi Năng lượng đã mất.',hiddenBlades:'Tăng Sát thương chí mạng trong lượt tiếp theo sau khi né thành công.',
 deathblade:'Tăng sát thương của đòn đánh hoặc kỹ năng tấn công đầu tiên. Tiêu hao khi tung đòn, kể cả bị né; kỹ năng nhiều nhát hoặc nhiều mục tiêu hưởng trong cả lần thi triển.',houndBond:'Tăng Tỉ lệ chí mạng khi Quỷ Cẩu do bản thân triệu hồi còn cùng tham chiến.',darkArts:'Mỗi kẻ địch còn sống mang ít nhất một hiệu ứng bất lợi do bản thân gây ra cho một lớp tăng Nội lực. Mất lớp khi không còn bất lợi của bản thân trên kẻ địch đó.',woundedRecovery:'Tăng lượng hồi Máu nhận vào từ mọi nguồn theo các mốc Máu đã mất. Không tăng Khiên Ảo.',
 waterMark:'Đòn đánh thường hoặc kỹ năng phù hợp của người đặt dấu đánh trúng sẽ kích hoạt sát thương Phép thêm và tiêu hao dấu. Đòn đánh hụt giữ nguyên dấu.',waterHarmony:'Tăng Né tránh và Kháng phép theo số lớp. Nhận thêm lớp làm mới thời lượng chung.',lifeFlow:'Tăng Hút máu toàn phần. Hiệu ứng cùng tên không cộng dồn; thi triển lại làm mới thời lượng.',tidalForce:'Tăng Nội lực và Tỉ lệ chí mạng. Kích hoạt Thủy Ấn của bản thân khi hiệu ứng còn tồn tại sẽ kéo dài thời lượng. Hiệu ứng cùng tên không cộng dồn chỉ số; thi triển lại làm mới thời lượng.',
 disarm:'Không thể đánh thường; vẫn có thể dùng kỹ năng, di chuyển và vật phẩm.',challenge:'Tăng Né tránh riêng trước đối thủ được đánh dấu. Né thành công đòn của đối thủ đó cho Đắc Ý. Không buộc đối thủ phải tấn công người thi triển.',elation:'Tăng Tỉ lệ chí mạng cho đòn đánh thường hoặc kỹ năng sát thương đơn mục tiêu kế tiếp; tiêu hao khi tung đòn, kể cả bị né. Không cộng dồn.',
 courage:'Tăng Sức mạnh và Nội lực. Hiệu ứng cùng tên không cộng dồn; thi triển lại làm mới thời lượng.',
 controlImmunity:'Ngăn nhận mới các hiệu ứng khống chế di chuyển, hành động và câm lặng; không xóa hiệu ứng đã có và không miễn sát thương hay các bất lợi khác.',warriorBlessing:'Đòn đánh thường và kỹ năng được tăng Chính xác và gây thêm sát thương Phép theo Máu đã mất của từng kẻ địch trước khi bị đánh trúng. Áp dụng cả kỹ năng nhiều mục tiêu.',pull:'Kéo mục tiêu về tầm cận chiến của người thi triển; dừng trước vật cản hoặc đơn vị khác.',
 empower:'Tăng Tỉ lệ chí mạng.',stalk:'Đòn tấn công kế tiếp gây thêm sát thương Phép theo Máu tối đa mục tiêu nếu trúng. Tiêu hao khi ra đòn, kể cả bị né. Kỹ năng nhiều đao chỉ áp dụng cho đao đầu tiên.',deepWound:'Nhận sát thương Chuẩn theo Máu tối đa ở đầu lượt và giảm Chính xác. Sát thương chịu Giảm thương.',hide:'Tăng Né tránh. Giảm sát thương của đòn đánh trúng đầu tiên nhận vào; đòn né không tiêu hao lớp giảm sát thương. Tăng Né tránh vẫn còn sau khi lớp bảo vệ bị dùng.',
 electricShock:'Không thể sử dụng Bonus Action và giảm sát thương đòn đánh, kỹ năng tấn công gây ra.',thunderArmor:'Khi bị đánh trúng, có khả năng phản lại sát thương Phép và đẩy kẻ tấn công ra xa. Không kích hoạt chuỗi phản công.',stormStride:'Tăng quãng đường di chuyển ngay khi nhận hiệu ứng.',
 sativaCurse:'Khi đánh trúng người đặt lời nguyền, kẻ bị nguyền nhận sát thương Phép theo sát thương thực vừa gây ra, Máu tối đa của chính nó và Nội lực người đặt lời nguyền. Không kích hoạt chuỗi phản công.',soulBind:'Mỗi lần mất Máu do sát thương, hồi Máu cho người đặt liên kết theo Máu tối đa của người đó. Không hồi cho người đã bị hạ gục.',parasite:'Giảm Nội năng và tăng Năng lượng tiêu hao của kỹ năng chủ động. Không tăng giá đánh thường hoặc vật phẩm.',entangle:'Không thể di chuyển; vẫn có thể đánh thường và dùng kỹ năng trong tầm.',
 soulShock:'Giảm lượng hồi Máu và Khiên Ảo nhận vào.',soulFire:'Nhận sát thương Phép theo Máu tối đa và cấp của nạn nhân ở đầu lượt; chịu Kháng phép và Giảm thương.',flourish:'Tăng quãng đường di chuyển và Chính xác.',
 slow:'Giảm khả năng di chuyển.',root:'Không thể di chuyển; vẫn có thể đánh thường và dùng kỹ năng trong tầm.',stun:'Không thể di chuyển hoặc sử dụng Action và Bonus Action.',freeze:'Không thể di chuyển hoặc sử dụng Action và Bonus Action.',
 bleed:'Nhận sát thương Chuẩn theo Máu tối đa ở đầu lượt nạn nhân; bỏ qua Giáp và Kháng phép, chịu Giảm thương.',burn:'Nhận sát thương Phép theo Máu tối đa ở đầu lượt nạn nhân; chịu Kháng phép và Giảm thương.',poison:'Nhận sát thương Phép theo Máu tối đa ở đầu lượt nạn nhân; chịu Kháng phép và Giảm thương.',
 armorBreak:'Giảm Giáp.',resistBreak:'Giảm Kháng phép.',silence:'Không thể dùng kỹ năng chủ động; vẫn được đánh thường, di chuyển và dùng vật phẩm.',disease:'Không thể hồi máu hoặc nhận hồi máu, bao gồm hút máu.',accuracyDown:'Giảm Chính xác, có giới hạn tối thiểu.',blind:'Giảm Chính xác.',offBalance:'Giảm Né tránh.',wounded:'Giảm lượng hồi máu nhận vào; không giảm Khiên Ảo.',chill:'Giảm lượng hồi máu nhận vào; không giảm Khiên Ảo.',paralysis:'Không thể sử dụng Bonus Action; vẫn được di chuyển và dùng Action.',weakness:'Giảm sát thương gây ra và tăng sát thương nhận vào.',divineDot:'Nhận sát thương Phép ở đầu lượt nạn nhân; chịu Kháng phép và Giảm thương.',knockback:'Đẩy mục tiêu ra xa; dừng trước vật cản hoặc đơn vị khác.',
 regen:'Hồi Máu ở đầu lượt của người thi triển.',shield:'Nhận một lớp máu ảo giúp chống đỡ một lượng sát thương nhất định trước khi mất Máu.',armorWard:'Tăng Giáp và Kháng phép.',endurance:'Tích lũy Giáp và Kháng phép khi bị đánh trúng. Cộng lớp không làm mới thời lượng; sau khi hết cần chờ hồi trước khi tích lũy lại.',counter:'Có khả năng phản công bằng đòn đánh thường khi bị đánh trúng trong phạm vi cận chiến. Không tạo chuỗi phản công.',evasionBuff:'Tăng Né tránh.',nextMove:'Tăng quãng đường di chuyển ngay khi nhận hiệu ứng.',nextStrike:'Tăng sát thương của đòn đánh hoặc kỹ năng đơn mục tiêu kế tiếp; tiêu hao khi ra đòn.',enchant:'Tăng Sát thương chí mạng và cho phép gây Suy Yếu khi đánh trúng. Suy Yếu giảm sát thương gây ra và tăng sát thương nhận vào.',mirage:'Mỗi lần đánh trúng hoặc né thành công tích lũy Chính xác và Né tránh. Các lớp mất khi hiệu ứng kết thúc.',iceArmor:'Phản sát thương Phép khi bị đánh trúng; không kích hoạt chuỗi phản sát thương.',divineBlessing:'Đòn đánh và kỹ năng đơn mục tiêu đánh trúng gây thêm sát thương Phép.',damageWard:'Giảm toàn bộ sát thương nhận vào.',arcaneMastery:'Tăng Nội lực, đồng thời tăng giá Năng lượng của các kỹ năng chủ động đã học; đánh thường và vật phẩm không chịu phụ phí.',precision:'Tăng Tỉ lệ chí mạng và Sát thương chí mạng.',nextPierce:'Đòn đánh hoặc kỹ năng đơn mục tiêu kế tiếp bỏ qua một phần Giáp; tiêu hao khi ra đòn.',healingAmp:'Tăng lượng hồi Máu nhận vào từ mọi nguồn, bao gồm hút máu.',shotMark:'Đánh thường và Chú Xạ Tiễn của người đặt dấu gây thêm sát thương Vật lý lên mục tiêu mang dấu. Các lớp tồn tại đến khi trận đấu kết thúc.',reflect:'Phản lại một phần Máu thực mất bằng cùng loại sát thương; không tạo chuỗi phản lại.',energyRestore:'Hồi một phần Năng lượng đang thiếu khi đánh trúng.'
};
Object.assign(GENERAL,{npcStats:'Tăng các chỉ số của đơn vị trong thời gian hiệu lực.',preyStrike:'Tăng sát thương lần tấn công trúng tiếp theo; không tiêu hao khi bị né.',npcFury:'Tăng sát thương gây ra trong thời gian hiệu lực.',npcPredator:'Đòn đánh và kỹ năng gây thêm sát thương theo Máu tối đa của đối thủ.',npcVengeance:'Tăng Sức mạnh và Tỉ lệ chí mạng khi một đồng minh bị hạ; cộng dồn tới hết trận.',lotusWeakness:'Giảm Kháng phép theo số lớp. Nhận lớp mới làm mới thời lượng; hết hiệu lực mất toàn bộ lớp.',thornScar:'Giảm Chính xác và chịu sát thương Vật lý theo Máu tối đa ở đầu lượt.'});
function describe(spec){const e=resolve(spec);if(e.type==='npcStats'){const names={strength:'Sức mạnh',armor:'Giáp',magicResist:'Kháng phép',evasion:'Né tránh',accuracy:'Chính xác',speed:'Tốc độ',critChance:'Tỉ lệ chí mạng',armorPenetration:'Xuyên Giáp',omniVamp:'Hút máu toàn phần'},keys=[...new Set([...Object.keys(e.statFlat||{}),...Object.keys(e.statPercent||{})])];if(keys.length)return 'Tăng '+keys.map(k=>names[k]||k).join(' và ')+' trong thời gian hiệu lực.';}if(e.type==='precision'&&e.accuracy>0)return 'Tăng Chính xác và khả năng chí mạng.';return GENERAL[e.type];}
function details(spec){const e=resolve(spec),n=number;switch(e.type){
 case 'npcStats':case 'npcVengeance':return [...Object.entries(e.statPercent||{}).map(([k,v])=>`+${pct(v)} ${{strength:'Sức mạnh',armor:'Giáp',magicResist:'Kháng phép',evasion:'Né tránh',accuracy:'Chính xác'}[k]||k}`),...Object.entries(e.statFlat||{}).map(([k,v])=>`+${number(v)}${['critChance','armorPenetration','omniVamp'].includes(k)?'%':''} ${{speed:'Tốc độ',evasion:'Né tránh',critChance:'Tỉ lệ chí mạng',armorPenetration:'Xuyên Giáp',omniVamp:'Hút máu toàn phần'}[k]||k}`)].join(' · ');
 case 'preyStrike':return `+${pct(e.power)} sát thương ở lần đánh trúng kế tiếp`;
 case 'npcFury':return `+${pct(e.power)} sát thương${e.executePower?` · +${pct(e.executePower)} nếu địch dưới 35% Máu`:''}`;
 case 'npcPredator':return `+${pct(e.healthRatio)} Máu tối đa đối thủ, sát thương Vật lý mỗi đòn`;
 case 'lotusWeakness':return `−${pct(e.power*(e.stacks||1))} Kháng phép · ${e.stacks||1}/${e.maxStacks} lớp`;
 case 'thornScar':return '−12% Chính xác · 5% Máu tối đa mỗi lượt, sát thương Vật lý';

 case 'threat':return `${e.stacks||1}/3 lớp`;case 'madness':return 'Đòn tự động gây 50% sát thương đòn đánh thường';case 'mindLock':return '−15% Kháng phép và Chính xác';case 'charm':return '−15% sát thương · Không tấn công người gây hiệu ứng';case 'mindVeil':return `+${n(e.amount)} Né tránh · ${e.refundAvailable?`Lần né đầu hồi ${pct(e.refundRatio)} Năng lượng tối đa`:'Đã hồi Năng lượng'}`;case 'mindField':return `R ${n(e.radius)} m · −50% Tốc độ kẻ địch bên trong · Khiên ${n(e.shieldAmount)} Máu${e.shieldGranted?' · Đã nhận Khiên':''}`;case 'fieldSlow':return '−50% Tốc độ';
 case 'mutantPoison':return `${e.stacks}/${e.maxStacks} lớp · ${pct(e.healthRatio*e.stacks)} Máu tối đa sát thương Phép mỗi lượt · −${pct(e.resistLoss*e.stacks)} Kháng phép`;
 case 'electricCharge':return `${e.stacks}/${e.maxStacks} lớp · ${pct(e.healthRatio*e.stacks)} Máu tối đa địch, sát thương Phép thêm khi trúng`;
 case 'lifelineSong':return `${e.flat} + ${pct(e.ratio)} Máu đã mất · Một lần mỗi chu kỳ lượt`;
 case 'vanguardOath':return `${pct(e.ratio)} sát thương · Trong ${n(e.range)} m · Một lần`;
 case 'stormRing':return `R ${n(e.radius)} m · Giảm ${pct(e.slow)} Tốc độ · Một lần mỗi lượt Zagreus`;
 case 'psychicSword':return Number.isFinite(e.x)?`Vị trí ${n(e.x)}, ${n(e.y)} m`: "";case 'psychicWire':return e.a?`Dài ${n(Math.hypot(e.b.x-e.a.x,e.b.y-e.a.y))} m · 1 lần kích hoạt`: "";case 'psychicPincer':return "Tầm mỗi nguồn 1.5 m · Góc tối thiểu 120°";
 case 'waterMark':return 'Kích hoạt theo đòn đánh hoặc kỹ năng của người đặt dấu';case 'waterHarmony':return `+${e.evasion*e.stacks} Né tránh · +${e.magicResist*e.stacks} Kháng phép · ${e.stacks}/2 lớp`;case 'lifeFlow':return `+${n(e.amount)} điểm % Hút máu toàn phần`;case 'tidalForce':return `+${n(e.amount)} Nội lực · +${n(e.critBonus)} điểm % Tỉ lệ chí mạng`;
 case 'deathblade':return `+${pct(e.power)} sát thương cho lần tấn công đầu tiên`;case 'houndBond':return `+${n(e.amount)} điểm % Tỉ lệ chí mạng`;case 'darkArts':return `+${n(e.amount*e.stacks)} Nội lực · ${e.stacks}/3 lớp`;case 'woundedRecovery':return `+${pct(e.power)} hồi Máu nhận vào · ${e.stacks}/3 mốc`;
 case 'disarm':return 'Chặn đánh thường';case 'challenge':return `+${e.evasion} Né tránh trước ${e.targetName||'đối thủ đánh dấu'} · Né thành công nhận Đắc Ý +${e.critBonus} điểm % Tỉ lệ chí mạng`;case 'elation':return `+${e.critBonus} điểm % Tỉ lệ chí mạng ở đòn đơn mục tiêu kế tiếp`;
 case 'soundColor':return `${e.stacks}/3 lớp · +${n(e.amount)}% sát thương và hồi ${n(e.amount)}% Năng lượng đã mất khi kích hoạt`;
 case 'hiddenBlades':return `+${n(e.amount)} điểm % Sát thương chí mạng`;
 case 'courage':return `+${pct(e.power)} Sức mạnh và Nội lực`;
 case 'controlImmunity':return 'Miễn hiệu ứng khống chế mới';
 case 'warriorBlessing':return `+${n(e.accuracy)} Chính xác cho đòn đánh và kỹ năng · ${pct(e.missingRatio)} Máu đã mất của địch, tối thiểu ${n(e.minimum)} sát thương Phép thêm`;
 case 'pull':return e.fixedDistance!=null?`Tối đa ${n(e.fixedDistance)} m về phía người thi triển`:`Về tầm ${n(e.meleeRange)} m`;
 case 'empower':return `+${n(e.critBonus)} điểm % Tỉ lệ chí mạng`;
 case 'stalk':return `${pct(e.healthRatio)} Máu tối đa mục tiêu, sát thương Phép ở đòn kế tiếp`;
 case 'deepWound':return `${pct(e.healthRatio)} Máu tối đa, sát thương Chuẩn mỗi lượt · −${e.accuracyLoss} Chính xác`;
 case 'hide':return `+${pct(e.evasionPercent)} Né tránh · ${e.guardAvailable===false?'Đã dùng lớp bảo vệ':`−${pct(e.firstHitReduction)} sát thương đòn trúng đầu tiên`}`;
 case 'electricShock':return `Khóa Bonus Action · −${pct(e.power)} sát thương đòn đánh và kỹ năng`;
 case 'thunderArmor':return `${n(e.chance)}% phản ${pct(e.ratio)} sát thương thực vừa nhận + ${Math.max(1,Math.floor(e.reflectAmount||0))} sát thương Phép · Đẩy lùi ${n(e.distance)} m`;
 case 'stormStride':return `+${n(e.amount)} m`;
 case 'sativaCurse':return `${pct(e.ratio)} sát thương thực vừa gây ra + ${pct(e.retaliationHealth)} Máu tối đa kẻ tấn công + ${Math.max(1,Math.floor(e.retaliationAmount||0))} sát thương Phép`;
 case 'soulBind':return `Hồi ${pct(e.healingRatio)} Máu tối đa người đặt liên kết, tối thiểu ${e.healingMin} Máu mỗi lần`;
 case 'parasite':return `−${pct(e.power)} Nội năng · +${pct(e.power)} Năng lượng tiêu hao`;
 case 'soulShock':return `−${pct(e.power)} hồi Máu và Khiên Ảo nhận vào`;case 'soulFire':return `${pct(e.healthRatio)} Máu tối đa + cấp nạn nhân, sát thương Phép mỗi lượt`;case 'flourish':return `+${n(e.amount)} m · +${Math.floor(e.accuracy)} Chính xác`;
 case 'slow':return `−${pct(e.power)} Tốc độ`;
 case 'bleed':case 'burn':case 'poison':return `${pct(e.healthRatio)} Máu tối đa mỗi lượt, sát thương ${e.damageType==='true'?'Chuẩn':'Phép'}`;
 case 'armorBreak':return `−${pct(e.power)} Giáp`;case 'resistBreak':return `−${pct(e.power)} Kháng phép`;
 case 'accuracyDown':return `−${Math.floor(e.amount)} Chính xác, tối thiểu 5`;case 'blind':return `−${pct(e.power)} Chính xác`;case 'offBalance':return `−${pct(e.power)} Né tránh`;case 'wounded':case 'chill':return `−${pct(e.power)} hồi Máu nhận vào`;
 case 'weakness':return `−${pct(e.power)} sát thương gây ra, +${pct(e.power)} sát thương nhận vào`;
 case 'divineDot':return `${Math.max(1,Math.floor(e.dotAmount||0))} sát thương Phép mỗi lượt`;case 'knockback':return `${n(e.distance)} m`;
 case 'regen':return `${e.healing?.min||0}–${e.healing?.max||0} Máu mỗi lượt`;case 'shield':return `${Math.max(0,Math.floor(e.amount||0))} điểm`;
 case 'armorWard':return `+${pct(e.power)} Giáp và Kháng phép`;
 case 'endurance':return `+${pct(e.power)} Giáp và Kháng phép mỗi lớp · ${e.stacks||1}/${e.maxStacks||4} lớp · Hồi 2 lượt sau khi hết`;
 case 'counter':return `${n(e.chance)}% phản công · Tầm 1.5 m`;
 case 'evasionBuff':return `+${Math.floor(e.amount)} Né tránh`;case 'nextMove':return `+${n(e.amount)} m`;case 'nextStrike':return `+${pct(e.power)} sát thương`;
 case 'enchant':return `+${n(e.critBonus)} điểm % Sát thương chí mạng · ${e.procChance||45}% gây Suy Yếu trong ${e.debuffTurns||2} lượt, −15% sát thương gây ra và +15% sát thương nhận vào`;
 case 'mirage':return `+${Math.floor(e.amount)} Chính xác và Né tránh mỗi lớp · ${e.stacks||0}/${e.maxStacks||4} lớp`;
 case 'iceArmor':return `${Math.max(1,Math.floor(e.reflectAmount||0))} sát thương Phép phản lại`;
 case 'divineBlessing':return `+${Math.floor(e.amount)} sát thương Phép mỗi đòn đơn mục tiêu`;case 'damageWard':return `+${n(e.amount)} điểm % Giảm thương`;
 case 'arcaneMastery':return `+${pct(e.power)} Nội lực · +${e.extraCost||1} Năng lượng mỗi kỹ năng chủ động`;
 case 'precision':return `${e.accuracy?`+${Math.floor(e.accuracy)} Chính xác · `:''}+${n(e.critBonus)} điểm % Tỉ lệ chí mạng · +${n(e.critDamage)} điểm % Sát thương chí mạng`;
 case 'nextPierce':return `Bỏ qua ${pct(e.power)} Giáp ở đòn đơn mục tiêu kế tiếp`;case 'healingAmp':return `+${pct(e.power)} hồi Máu nhận vào`;case 'shotMark':return `+1 sát thương Vật lý mỗi lớp · ${e.stacks}/${e.maxStacks} lớp · Đến hết trận`;
 case 'reflect':return `${pct(e.ratio)} sát thương vừa nhận`;case 'energyRestore':return `${pct(e.ratio)} Năng lượng đang thiếu`;
 default:return '';
}}
function info(spec){const e=resolve(spec);return {name:e.name,description:describe(e),turns:Math.max(0,e.turns||0),source:e.sourceName||e.sourceId||'người gây hiệu ứng'};}
function visibleStates(unit){if(!unit||unit.hp<=0)return [];const out=[];for(const group of ['buffs','statuses'])for(const [type,effect]of Object.entries(unit[group]||{})){if(!effect||typeof effect!=='object'||!Number.isFinite(Number(effect.turns))||effect.turns<=0||type==='shield'&&!(unit.shield>0))continue;const polarity=D[type]?.polarity||effect.polarity||(group==='buffs'?'positive':'negative');out.push({type,group,polarity,name:effect.name||D[type]?.name||type,turns:Math.floor(effect.turns),permanent:!!effect.permanent,stacks:effect.stacks,effect});}return out.sort((a,b)=>Number(a.polarity==='negative')-Number(b.polarity==='negative'));}
const CONTROL_EFFECTS=new Set(['madness','charm','disarm','slow','root','entangle','stun','freeze','silence','paralysis','electricShock','knockback','pull']);
root.RemnantEffects={CONTROL_EFFECTS,DEFINITIONS:D,resolve,describe,details,info,visibleStates};
})(globalThis);

;
/* classes.js */
(function(root){
'use strict';
const E=root.RemnantEffects,MAX_LEVEL=65;
const STAT_SCHEMA=[['strength','Sức mạnh','Tăng sát thương Vật lý.'],['innerPower','Nội lực','Tăng sát thương Phép.'],['armor','Giáp','Giảm sát thương Vật lý.'],['magicResist','Kháng phép','Giảm sát thương Phép.'],['accuracy','Chính xác','Đối kháng với Né tránh.'],['evasion','Né tránh','Đối kháng với Chính xác.'],['health','Máu','Máu tối đa; về 0 sẽ bị hạ gục.'],['energy','Năng lượng','Năng lượng tối đa để dùng kỹ năng.'],['internalEnergy','Nội năng','Mỗi đầu lượt hồi Năng lượng bằng 100% Nội năng.'],['agility','Nhanh nhẹn','Ưu tiên thứ tự lượt.'],['speed','Tốc độ','Quãng đường mỗi lượt; không tăng theo cấp.'],['critChance','Tỉ lệ chí mạng','Xác suất chí mạng của đòn đơn mục tiêu.'],['critDamage','Sát thương chí mạng','Tổng sát thương khi chí mạng; cơ bản 125%.']];
const EXTRA_STATS=[['damageReduction','Giảm thương','Nhận từ trang bị hoặc kỹ năng đã học, không có tăng trưởng gốc.'],['omniVamp','Hút máu toàn phần','Hồi Máu theo sát thương thực gây ra của đòn đánh hoặc kỹ năng. Trúng 1 mục tiêu hồi đủ; từ 2 mục tiêu trở lên, lượng hồi chỉ còn 33%.']];
const CREATION_STATS=['strength','innerPower','armor','magicResist','health','energy','speed','accuracy','evasion'];
const CLASSES={};
const data={
 Fighter:{icon:'⚔',color:'#b58b53',role:'Đấu sĩ cận chiến',summary:'Đấu sĩ tay đôi, cân bằng giữa công - thủ',weakness:'Cần áp sát; tầm kỹ năng ngắn.',branches:['Kiếm thuật','Bảo hộ','Chiến trận'],base:[75,12,1,12,9,18,9,40,4,10,7,8],growth:[7,1.9,0,1.35,0.9,0.55,0.3,2.8,0.25,0.45]},
 Paladin:{icon:'♜',color:'#c4b779',role:'Hộ vệ và khống chế',summary:'Đỡ đòn và gây hiệu ứng khống chế bất lợi',weakness:'Di chuyển chậm; quản lý năng lượng để khống chế.',branches:['Thánh chiến','Chúc phúc','Thần thuật'],base:[83,6,4,14,11,14,11,45,4,8,6,5],growth:[8,0.8,0.65,1.5,1.15,0.5,0.45,2.7,0.25,0.35]},
 Rogue:{icon:'◈',color:'#aa9bba',role:'Cơ động và kết liễu',summary:'Sát thủ thầm lặng, kết liễu kẻ địch sơ hở',weakness:'Máu và phòng thủ thấp.',branches:['Ám khí','Ảnh thuật','Ám sát'],base:[62,10,1,7,7,17,13,40,4,15,8,15],growth:[6,1.65,0,0.9,0.9,0.55,0.5,2.8,0.25,0.6]},
 Ranger:{icon:'➶',color:'#91b278',role:'Thiện xạ và cạm bẫy',summary:'Đối chiến tầm xa và cạm bẫy',weakness:'Cần giữ khoảng cách và đường nhìn.',branches:['Thiện xạ','Cạm bẫy','Sinh tồn'],proposed:true,base:[68,9,1,9,9,20,8,35,4,12,7,10],growth:[6,1.55,0,0.9,0.9,0.6,0.3,2.7,0.25,0.5]},
 Warlock:{icon:'☽',color:'#ac82a8',role:'Pháp sư duy trì giao tranh',summary:'Khả năng duy trì giao tranh cao',weakness:'Phải cân nhắc đổi Máu lấy tài nguyên.',branches:['Huyết ước','Nguyền rủa','Hư không'],proposed:true,base:[70,5,8,9,13,14,10,42,4.5,10,7,5],growth:[7,0.75,1.35,0.9,1.2,0.5,0.4,3,0.25,0.4]},
 Wizard:{icon:'✧',color:'#7da8bb',role:'Pháp sư tầm xa',summary:'Pháp sư tầm xa, sử dụng nguyên tố chiến đấu',weakness:'Ít Máu và Giáp; kỹ năng mạnh tốn nhiều năng lượng.',branches:['Nguyên tố','Bảo hộ','Thuật pháp'],base:[66,1,13,6,11,13,7,54,4.25,11,6,5],growth:[6,0,1.9,0.65,1.1,0.45,0.3,3.2,0.3,0.45]}
};
const keys=['health','strength','innerPower','armor','magicResist','accuracy','evasion','energy','internalEnergy','agility','speed','critChance'];
const growthKeys=keys.slice(0,10);
for(const [id,c] of Object.entries(data)){const base=Object.fromEntries(keys.map((k,i)=>[k,c.base[i]]));Object.assign(base,{critDamage:125,damageReduction:0,omniVamp:0});const growth=Object.fromEntries(growthKeys.map((k,i)=>[k,c.growth[i]]));Object.assign(growth,{speed:0,critChance:0,critDamage:0,damageReduction:0,omniVamp:0});CLASSES[id]={...c,base,growth,skills:[],passives:[],passive:'',range:['Wizard','Ranger'].includes(id)?4.5:id==='Warlock'?4:1.5};}
const round2=x=>Math.round(x*100)/100,clampLevel=x=>Math.max(1,Math.min(MAX_LEVEL,Math.floor(Number(x)||1)));
const DAMAGE_TYPES={physical:{label:'Vật lý',color:'#f16d68'},magic:{label:'Phép',color:'#70b6ff'},true:{label:'Chuẩn',color:'#ffffff'}};
const escapeHTML=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function aliases(s){return {...s,hp:s.health,ad:s.strength,ap:s.innerPower,resist:s.magicResist,move:s.speed,maxMana:s.energy,manaRegen:energyRegen(s),crit:s.critChance};}
function energyRegen(actor){return round2(Math.max(0,effectiveStat(actor,'internalEnergy')));}
function basicAttack(id){const cls=CLASSES[id];return {id:'attack',name:id==='Wizard'?'Tia phép':id==='Warlock'?'Xung hỗn mang':id==='Ranger'?'Bắn thường':'Đánh thường',icon:cls.icon,activation:'active',type:'action',kind:'enemy',cost:0,cd:0,range:cls.range,...cls.basic};}
function statsFor(id,level=1){if(!CLASSES[id])throw Error('Class không hợp lệ');level=clampLevel(level);const c=CLASSES[id],s={};for(const [k,v] of Object.entries(c.base))s[k]=round2(v+(c.growth[k]||0)*(level-1));s.health=Math.floor(s.health);s.energy=Math.floor(s.energy);return aliases({...s,level,range:c.range,classId:id});}
function effectiveStat(actor,key){let value=actor.baseStats?.[key]??actor[key]??({health:actor.maxhp,magicResist:actor.resist}[key])??0;const b=actor.buffs||{},s=actor.statuses||{};
 if(['armor','magicResist'].includes(key))value*=1+(b.armorWard?.power||0)+(b.endurance?.power||0)*(b.endurance?.stacks||0);
 if(key==='speed'){value=(value+(b.nextMove?.amount||0)+(b.flourish?.amount||0)+(b.stormStride?.amount||0)+(b.trapHaste?.amount||0))*(1-Math.max(s.slow?.power||0,s.fieldSlow?.power||0,s.fear?.power||0,s.chokingSmoke?.slow||0))+(actor.turnMoveBonus||0);if(s.root||s.entangle||s.stun||s.freeze||s.goldBind)value=0;}
 if(key==='omniVamp')value=(actor.omniVamp??value)+(b.lifeFlow?.amount||0);if(key==='magicResist')value+=(b.waterHarmony?.magicResist||0)*(b.waterHarmony?.stacks||0);if(key==='evasion')value+=(b.waterHarmony?.evasion||0)*(b.waterHarmony?.stacks||0);
 if(key==='internalEnergy')value*=1-(s.parasite?.power||0);
 if(['strength','innerPower'].includes(key))value*=1+(b.courage?.power||0);
 if(key==='innerPower')value=(value+(b.darkArts?.amount||0)*(b.darkArts?.stacks||0)+(b.tidalForce?.amount||0))*(1+(b.arcaneMastery?.power||0));
 if(key==='evasion')value=(value+(b.mindVeil?.amount||0)+(b.evasionBuff?.amount||0)+(b.mirage?.amount||0)*(b.mirage?.stacks||0))*(1+(b.hide?.evasionPercent||0))*(1-(s.offBalance?.power||0));
 if(key==='accuracy'){value=(value+(b.precision?.accuracy||0)+(b.flourish?.accuracy||0)+(b.warriorBlessing?.accuracy||0)+(b.mirage?.amount||0)*(b.mirage?.stacks||0))*(1-(s.blind?.power||0));if(s.deepWound)value=Math.max(1,value-(s.deepWound.accuracyLoss||0));if(s.accuracyDown)value=Math.max(5,value-s.accuracyDown.amount);}
 if(key==='critChance')value+=(b.precision?.critBonus||0)+(b.empower?.critBonus||0)+(b.tidalForce?.critBonus||0)+(b.houndBond?.amount||0);if(key==='critDamage')value+=(b.enchant?.critBonus||0)+(b.precision?.critDamage||0);if(key==='damageReduction')value+=b.damageWard?.amount||0;
 if(key==='armor')value*=1-(s.armorBreak?.power||0);if(key==='magicResist')value*=(1-(s.resistBreak?.power||0))*(1-(s.mutantPoison?.resistLoss||0)*(s.mutantPoison?.stacks||0));
 if(['accuracy','magicResist'].includes(key)&&s.mindLock)value*=1-s.mindLock.power;
 value=root.RemnantCompanionGear?.stat(actor,key,value)??value;value=root.RemnantMartial?.stat(actor,key,value)??value;value=root.RemnantNPCSkills?.stat(actor,key,value)??value;if(key==='speed'&&(s.root||s.entangle||s.stun||s.freeze||s.goldBind))value=0;
 if(Math.abs(value-Math.round(value))<1e-9)value=Math.round(value);
 return ['damageReduction','omniVamp','internalEnergy','magicPenetration','armorPenetration','critChance','armor','magicResist','accuracy','evasion','speed'].includes(key)?Math.max(0,Math.min(key==='damageReduction'?95:key==='critChance'?100:Infinity,value)):Math.max(1,value);
}
function coefficient(f,s){if(!f)return 0;if(typeof f==='number')return f;return Math.max(0,(f.base||0)+(f.strength||0)*effectiveStat(s,'strength')+(f.innerPower||0)*effectiveStat(s,'innerPower')+(f.health||0)*(s.maxhp||s.health||s.hp||1));}
function damageSkillForTarget(skill,target){return skill.physical&&skill.trueDamageBelow&&target&&target.hp<target.maxhp*skill.trueDamageBelow?{...skill,damageType:'true',true:skill.physical,physical:null}:skill;}
function damageTypeOf(skill){return skill.damageType||Object.keys(DAMAGE_TYPES).find(type=>!!skill[type])||null;}
function damageRange(skill,stats,target){skill=damageSkillForTarget(skill,target);if(skill.dualAttack&&target&&Math.hypot((stats.x||0)-(target.x||0),(stats.y||0)-(target.y||0))>skill.meleeRange)skill={...skill,physical:skill.rangedPhysical};const r={min:{physical:0,magic:0,true:0},max:{physical:0,magic:0,true:0}};for(const type of Object.keys(DAMAGE_TYPES))for(const edge of ['min','max'])r[edge][type]=coefficient(skill[type]?.[edge]??skill[type],stats);if(target&&skill.usesShotMark)for(const edge of ['min','max'])r[edge].physical+=shotMarkStacks(stats,target);if(target&&skill.usesTwinMark)for(const edge of ['min','max'])r[edge].physical+=skill.twinBonus??(root.RemnantCaster?.twins(stats,target)||0)*2;if(target&&skill.targetMissingDamage)for(const edge of ['min','max'])r[edge][skill.damageType]+=(target.maxhp-target.hp)*skill.targetMissingDamage;if(target&&skill.targetHealthDamage)for(const edge of ['min','max'])r[edge][skill.damageType]+=target.maxhp*skill.targetHealthDamage;if(skill.hookCombo&&target?.lastBrunoPull&&target.lastBrunoPull.sourceId===stats.id&&target.lastBrunoPull.turn===stats.turnCount)for(const edge of ['min','max'])r[edge].physical+=skill.hookCombo.damage;return r;}
function attackMultiplier(source,skill,target){const single=!isArea(skill)&&skill.kind!=='trap';return (1-(source.statuses?.charm?.power||0))*(1-(source.statuses?.weakness?.power||0))*(1-(source.statuses?.electricShock?.power||0))*(1+(single?source.buffs?.nextStrike?.power||0:0))*(1+(skill.openingPower??source.buffs?.deathblade?.power??0))*(1+(skill.strikePower||0))*(root.RemnantMartial?.multiplier(source,skill,target)??1)*(skill.mindPower||1)*(target?.statuses?.mutantPoison?1+(skill.mutantPoisonBonus||0):1)*(root.RemnantNPCSkills?.multiplier(source,skill,target)??1)*(root.RemnantCompanionGear?.multiplier(source,skill,target)??1)*(skill.bonusBelow&&target&&target.hp<target.maxhp*skill.bonusBelow.threshold?1+skill.bonusBelow.power:1);}
function shotMarkStacks(source,target){return target?.statuses?.shotMark?.sources?.[source.id]||0;}
function armorIgnore(source,skill){return Math.min(1,(skill.ignoreArmor||0)+(!isArea(skill)&&skill.kind!=='trap'?(source.buffs?.nextPierce?.power||0):0));}
function projectedDamageRange(skill,source,target){const range=damageRange(skill,source,target),mult=attackMultiplier(source,skill,target);for(const edge of ['min','max'])for(const type of Object.keys(DAMAGE_TYPES))range[edge][type]*=mult;return range;}
function rawDamage(skill,s,target){const r=damageRange(skill,s,target);return Object.fromEntries(Object.keys(DAMAGE_TYPES).map(k=>[k,(r.min[k]+r.max[k])/2]));}
function mitigate(parts,source,target,ignoreArmor=0){
 const strength=effectiveStat(source,'strength'),magic=Math.max(0,parts.magic||0);
 const armor=effectiveStat(target,'armor')*(1-Math.max(0,Math.min(1,ignoreArmor+effectiveStat(source,'armorPenetration')/100))),mr=effectiveStat(target,'magicResist')*(1-Math.max(0,Math.min(1,effectiveStat(source,'magicPenetration')/100)));
 const dr=1-effectiveStat(target,'damageReduction')/100,weak=(1+(target.statuses?.weakness?.power||0))*(target.statuses?.mortalWound?1.2:1);
 return ((parts.physical||0)*strength/(strength+armor)+(magic>0?magic*magic/(magic+mr):0)+(parts.true||0))*dr*weak;
}
function finalDamageRange(r,source,target,ignore=0,crit=1,protection=1){const rangedMagic=r.min.magic!==r.max.magic,calc=p=>{const parts=Object.fromEntries(Object.keys(DAMAGE_TYPES).map(k=>[k,k==='magic'&&rangedMagic?(p[k]>0?Math.max(1,Math.floor(p[k])):0):p[k]||0]));return Object.values(parts).some(x=>x>0)?Math.max(1,Math.floor(mitigate(parts,source,target,ignore)*crit*protection+1e-9)):0;};return {min:calc(r.min),max:calc(r.max)};}
function damageAppearance(type,critical=false){return {color:critical?'#ffab45':DAMAGE_TYPES[type]?.color||'#fff',weight:critical||type==='true'?800:500};}
function rollInt(min,max,random=Math.random){min=Math.floor(min);max=Math.max(min,Math.floor(max));return min+Math.floor(Math.max(0,Math.min(.999999999999,random()))*(max-min+1));}
function hitChance(a,b,accuracyBonus=0){const modifiers=root.RemnantMartial?.hitModifiers(a,b)||{accuracy:1,evasion:1},acc=effectiveStat(a,'accuracy')*modifiers.accuracy+accuracyBonus,eva=(effectiveStat(b,'evasion')+(b.buffs?.challenge&&b.buffs.challenge.targetId===a.id?b.buffs.challenge.evasion:0))*modifiers.evasion;return acc/(acc+eva);}
function statusSucceeds(status,random=Math.random){if(!status)return false;const chance=Math.max(0,Math.min(100,status.chance??100));return chance>=100||chance>0&&random()*100<chance;}
function effectRequiresHit(effect){return effect?.requiresHit===true;}
function createCooldown(turn,turns){const duration=Math.max(0,Math.floor(turns||0));return {duration,readyTurn:turn+duration+(duration?1:0)};}
function cooldownRemaining(c,turn){return c?Math.max(0,Math.min(c.duration,c.readyTurn-turn)):0;}
function createTimedEffect(source,definition){return {...E.resolve(definition),initialTurns:definition.turns??E.resolve(definition).turns,sourceId:source.id,sourceTeam:source.team,sourceName:source.name,sourceOffense:{strength:effectiveStat(source,'strength'),innerPower:effectiveStat(source,'innerPower'),magicPenetration:effectiveStat(source,'magicPenetration'),armorPenetration:effectiveStat(source,'armorPenetration')},createdSourceTurn:source.turnCount||0,lastSourceEndTurn:source.turnCount||0,lastSourceTick:source.turnCount||0};}
function beginSourceTurn(source,actors,{tick=()=>{}}={}){source.turnCount=(source.turnCount||0)+1;for(const target of actors)for(const [key,e] of Object.entries(target.buffs||{}))if(e.sourceId===source.id&&e.tickOn==='sourceStart'&&e.lastSourceTick<source.turnCount&&target.hp>0){e.lastSourceTick=source.turnCount;tick(target,key,e,'buffs');}return source.turnCount;}
function endSourceTurn(source,actors,{expire=()=>{}}={}){for(const target of actors)for(const group of ['statuses','buffs'])for(const [key,e] of Object.entries(target[group]||{})){if(e.permanent||e.sourceId!==source.id||e.createdSourceTurn>=source.turnCount||e.lastSourceEndTurn>=source.turnCount)continue;e.lastSourceEndTurn=source.turnCount;e.turns--;if(e.turns<=0){delete target[group][key];expire(target,key,e,group);}}}
function turnOrder(actors){const score=actor=>actor.initiative?.total??effectiveStat(actor,'agility'),agility=actor=>actor.initiative?.agility??effectiveStat(actor,'agility');return actors.map((actor,index)=>({actor,index})).sort((a,b)=>score(b.actor)-score(a.actor)||agility(b.actor)-agility(a.actor)||a.index-b.index).map(x=>x.actor);}
function rollInitiative(actors,random=Math.random){for(const actor of actors){const roll=rollInt(1,20,random),agility=Math.floor(effectiveStat(actor,'agility'));actor.initiative={roll,agility,total:roll+agility};}return turnOrder(actors);}
function supportMultiplier(stats,skill){if(skill?.activation==='item')return 1;return 1+(stats.passives?.supportOutput??stats.passiveFlags?.supportOutput??0);}
function shieldAmount(skill,stats){return ((skill.shieldFlat||0)+(skill.shieldHealth||0)*(stats.maxhp||stats.health||stats.hp||0)+(skill.shieldInnerPower||0)*effectiveStat(stats,'innerPower')+(skill.shieldMana||0)*(stats.maxMana??effectiveStat(stats,'energy')))*supportMultiplier(stats,skill);}
function missingHealthTiers(actor){return Math.min(3,Math.max(0,Math.floor((1-Math.max(0,actor.hp??actor.maxhp??actor.health)/(actor.maxhp||actor.health||1))*4+1e-9)));}
function receivedHealingBonus(actor){return (actor.passives?.healingBonus||0)+(actor.buffs?.healingAmp?.power||0)+(actor.passives?.woundedRecovery||0)*missingHealthTiers(actor);}
function missingHealAmount(skill,stats,target=stats){const h=skill.missingHeal,max=target.maxhp||target.health||1,hp=target.hp??max;return (h.flat+Math.max(0,max-hp)*h.ratio)*(hp<max*h.threshold?1+h.bonus:1)*supportMultiplier(stats,skill);}
function healingRange(skill,stats,target=stats){if(skill.missingHeal){const amount=Math.max(1,Math.floor(missingHealAmount(skill,stats,target)+1e-9));return {min:amount,max:amount};}const h=skill.healing;if(h)return {min:Math.max(1,Math.floor(coefficient(h.min,stats)*supportMultiplier(stats,skill)+1e-9)),max:Math.max(1,Math.floor(coefficient(h.max,stats)*supportMultiplier(stats,skill)+1e-9))};const n=(stats.maxhp||stats.health||stats.hp)*(skill.healHP||0)+(skill.healFlat||0);return {min:Math.max(1,Math.floor(n*.9)),max:Math.max(1,Math.floor(n*1.1))};}
function targetAllowed(skill,source,target,distance){if(!target||target.hp<=0&&(!skill.revive||target.summonerId||source.team!==target.team||source===target))return false;if(root.RemnantMind?.protectedTarget(source,target)&&!['buff','self'].includes(skill.kind))return false;return skill.kind==='buff'?source.team===target.team&&(source.id===target.id?!!skill.canSelf:distance<=(root.RemnantMartial?.skillFor(source,skill)||skill).range):skill.kind==='self'?source.id===target.id:source.team!==target.team&&distance<=(root.RemnantMartial?.skillFor(source,skill)||skill).range;}
function isArea(skill){return !!(skill.radius||skill.shape);}
function affected(skill,source,point,actors){if(skill.shape){const dx=point.x-source.x,dy=point.y-source.y,n=Math.hypot(dx,dy);if(n<1e-6)return [];const ux=dx/n,uy=dy/n;return actors.filter(t=>{const x=t.x-source.x,y=t.y-source.y,projection=x*ux+y*uy;if(skill.shape==='line')return projection>=-1e-9&&projection<=skill.range+1e-9&&Math.abs(x*uy-y*ux)<=skill.width/2+1e-9;const d=Math.hypot(x,y);return d<=(skill.length||skill.range)&&projection/Math.max(d,.001)>=Math.cos(skill.angle/2)-1e-9;});}return actors.filter(t=>Math.hypot(t.x-point.x,t.y-point.y)<=skill.radius);}
function effectPrepared(spec,stats){const e=E.resolve(spec);if(e.type==='divineDot')e.dotAmount=.1*effectiveStat(stats,'strength')+.1*effectiveStat(stats,'innerPower');if(e.type==='sativaCurse')e.retaliationAmount=e.retaliationPower*effectiveStat(stats,'innerPower');if(e.type==='thunderArmor')e.reflectAmount=e.scale*effectiveStat(stats,'innerPower');if(e.type==='iceArmor')e.reflectAmount=e.scale*effectiveStat(stats,'innerPower');return e;}
function definitionLink(e){return `<span class="effect-reference" tabindex="0" role="button" data-definition-title="${escapeHTML(e.name)}" data-definition="${escapeHTML(E.describe(e))}">${escapeHTML(e.name)}</span>`;}
function effectNameHTML(spec,stats){return definitionLink(effectPrepared(spec,stats));}
function effectReference(spec,stats){const e=effectPrepared(spec,stats);let values=escapeHTML(E.details(e));if(e.type==='enchant')values=values.replace('Suy Yếu',definitionLink(effectPrepared({type:'weakness',power:.15},stats)));return e.type==='enchant'?`${definitionLink(e)} trong ${e.turns} lượt${values?` — ${values}`:''}`:`${definitionLink(e)}${values?` — ${values}`:''}${e.turns?` trong ${e.turns} lượt`:''}`;}

const formatDashRange=range=>Number(range.toFixed(1)).toString();
function skillMetadata(skill){const active=skill.activation!=='passive',method=skill.psychicSever?'Chọn Tâm Kiếm · Đường nối':skill.rangerTwin?'Chọn mục tiêu · Hai mũi tên':skill.teleport&&!skill.radius?'Chọn vị trí':skill.psychicWire?'Giăng tơ · Bản thân / Tâm Kiếm':skill.psychicSwap?'Hoán vị · Tâm Kiếm':skill.grapple?'Bắn dây móc · Địa hình / Địch':skill.strikes?'Chọn mục tiêu · Hai nhát chém':skill.maxTargets?`Chọn tối đa ${skill.maxTargets} mục tiêu · ${skill.projectiles} đao`:skill.summon?'Chọn vị trí · Triệu hồi':skill.shape==='line'?'Định hướng · Đường thẳng':skill.shape==='semicircle'?'Định hướng · Hình bán nguyệt':skill.shape==='cone'?'Định hướng · Hình nón':skill.kind==='dash'?'Định hướng · Lướt':skill.kind==='trap'?'Đặt bẫy':skill.kind==='zone'?'Đặt vùng':skill.kind==='buff'?(skill.canSelf?'Bản thân / Đồng đội':'Chọn đồng đội'):skill.kind==='self'?(skill.radius?'Bản thân · AoE':'Bản thân'):skill.kind==='area'?'Chọn vị trí · AoE':skill.radius?'Chọn mục tiêu · AoE':skill.teleportToTarget?'Chọn mục tiêu · Dịch chuyển':'Chọn mục tiêu';const range=skill.psychicSever?'Tối đa 4 m · Rộng 1 m':skill.psychicWire?'Dài tối đa 3 m':skill.psychicSwap?'2.5 m':skill.shape==='line'?`Dài ${skill.range} m · Rộng ${skill.width} m`:skill.dualAttack?'1.5 m / 4.5 m':skill.dash&&skill.length?`Lướt ${formatDashRange(skill.range)} m · Nón ${skill.length} m / ${round2(skill.angle*180/Math.PI)}°`:skill.shape==='cone'?`Dài ${skill.length||skill.range} m · Góc ${round2(skill.angle*180/Math.PI)}°`:skill.shape==='semicircle'?`R: ${skill.range} m`:skill.kind==='buff'?`${skill.canSelf?'S / ':''}${skill.range} m`:skill.kind==='self'?(skill.radius?`R: ${skill.radius} m`:'S'): `${skill.dash?formatDashRange(skill.range):skill.range||0} m${skill.radius?` / R: ${skill.radius} m`:''}`;return {activation:active?'Chủ động':'Bị động',method:active?method:skill.npcPassive?'Luôn có hiệu lực trong giao tranh':'Vĩnh viễn sau khi học',range:active?range:'',resource:skill.type==='bonus'?'Bonus Action':'Action',cost:skill.cost||0,cd:skill.cd||0};}
function skillMetaHTML(skill){const m=skillMetadata(skill);return `<div class="skill-meta-chips"><span>${m.activation}</span>${skill.returningBlade?'<span>Hệ Thủy / Phong</span>':skill.element?'<span>Hệ '+(skill.element==='water'?'Thủy':'Phong')+'</span>':''}<span>${m.method}${skill.teleport?' · Dịch chuyển':''}</span>${m.range?`<span>${m.range}</span>`:''}</div>${skill.activation!=='passive'?`<div class="skill-cost-line"><i class="resource-icon ${skill.type==='bonus'?'bonus-diamond':'action-circle'}"></i>${m.cost} Năng lượng · Hồi ${m.cd} lượt</div>`:''}`;}
function damageHTML(type,min,max){const label=DAMAGE_TYPES[type].label.toLowerCase(),text=`${Math.max(1,Math.floor(min))}${Math.floor(min)===Math.floor(max)?'':'–'+Math.max(1,Math.floor(max))} sát thương ${label}`;return `<span class="skill-damage skill-damage-${type}">${text}</span>`;}
function skillBodyHTML(skill,stats,target=null){const out=[],type=damageTypeOf(damageSkillForTarget(skill,target)),range=projectedDamageRange(skill,stats,target);if(skill.npcPassive)return root.RemnantNPCSkills.body(skill,stats);if(skill.activation==='passive')return root.RemnantProgression.passiveDescription(skill,stats)+(root.RemnantMind?.body(skill,stats,target)||'')+(root.RemnantMartial?.body(skill,stats,target)||'');
 if(skill.dualAttack){out.push(`Cận chiến tới 1.5 m: ${damageHTML('physical',coefficient(skill.physical.min,stats),coefficient(skill.physical.max,stats))}. Tầm xa trên 1.5 m tới 4.5 m: ${damageHTML('physical',coefficient(skill.rangedPhysical.min,stats),coefficient(skill.rangedPhysical.max,stats))}.`);}else if(type){const parts=Object.keys(DAMAGE_TYPES).filter(key=>key===type||range.max[key]>0);out.push(`Gây ${parts.map(key=>damageHTML(key,range.min[key],range.max[key])).join(' + ')} ${skill.returningBlade?'mỗi lần đánh trúng':'khi trúng'}.`);if(skill.targetHealthDamage&&!target)out.push(`Kèm phần sát thương theo ${round2(skill.targetHealthDamage*100)}% Máu tối đa của mục tiêu; chọn địch để xem tổng sát thương.`);}
 if(skill.waterImprint)out.push(`Nội tại: đòn đánh thường hoặc kỹ năng đơn thể đánh trúng đặt ${effectReference({type:'waterMark',turns:2},stats)} nếu mục tiêu chưa có dấu của bản thân. Đánh trúng mục tiêu đã mang dấu sẽ kích hoạt rồi tiêu hao dấu, không đặt lại trong cùng lần đánh.`);
 if(skill.waterMarkBonus){const lo=root.RemnantCombat.waterMarkDamage(stats,skill),hi=root.RemnantCombat.waterMarkDamage(stats,skill,'max');out.push(`Kích hoạt ${effectNameHTML({type:'waterMark'},stats)} gây thêm ${damageHTML('magic',lo,hi)}.`);}
 if(skill.waterMarkStun)out.push(`Khi đánh trúng và kích hoạt ${effectNameHTML({type:'waterMark'},stats)}, có ${skill.waterMarkStun}% gây ${effectReference({type:'stun',turns:1},stats)}.`);
 if(skill.ownerId==='fleurdelys'&&skill.kind==='enemy'&&skill.id!=='attack')out.push(`Đánh trúng mục tiêu chưa mang ${effectNameHTML({type:'waterMark'},stats)} của bản thân đặt dấu trong 2 lượt; có dấu thì kích hoạt rồi tiêu hao.`);
 if(skill.tidalStep)out.push(`Sau khi lướt tới vị trí trống, ngay lập tức nhận ${effectReference({type:'tidalForce',turns:1,...skill.tidalStep},stats)}. Mỗi lần bản thân kích hoạt ${effectNameHTML({type:'waterMark'},stats)} khi Thủy Lực còn hiệu lực sẽ kéo dài Thủy Lực thêm 2 lượt.`);
 if(skill.returningBlade)out.push('Kiếm đi hệ Thủy, kiếm về hệ Phong. Mỗi nhát kiểm tra trúng và chí mạng riêng. Mỗi nhát trúng sẽ đặt Thủy Ấn hoặc kích hoạt và tiêu hao dấu đang có. Kiếm dừng trước vật cản.');
 if(skill.revive)out.push(`Đồng minh còn sống nhận ${effectReference({type:'lifeFlow',amount:skill.lifeFlow,turns:skill.buffTurns},stats)}. Đồng minh bị hạ gục được hồi sinh với ${round2(skill.revive*100)}% Máu tối đa, không đồng thời nhận Sinh Lưu; giữ Năng lượng và hồi chiêu, không nhận thêm lượt. Nếu vị trí cũ bị chiếm, xuất hiện ở ô trống gần nhất.`);
 if(skill.flank)out.push('Khi đánh trúng, có thể lướt sang phía đối diện mục tiêu tối đa 2.5 m, không tiêu hao quãng đường di chuyển. Xem điểm đáp và chọn lướt hoặc đứng yên trước khi xác nhận; nếu bị chặn thì chém tại chỗ.');if(skill.grapple)out.push('Tầm dây móc tối đa 2.5 m. Chạm đất hoặc vật cản: lướt tới vị trí trống trước điểm chạm. Chạm địch: gây sát thương khi trúng và kéo địch 1 m về phía bản thân; dừng trước vật cản/đơn vị. Địch né: không kéo và bản thân không lướt.');if(skill.challenge)out.push(`Chọn một đối thủ, bản thân nhận ${effectReference({type:'challenge',...skill.challenge},stats)}. Né đối thủ này nhận ${effectReference({type:'elation',turns:2,critBonus:skill.challenge.critBonus},stats)}. Chỉ có một đối thủ được đánh dấu.`);if(skill.hookCombo)out.push(`Nếu mục tiêu đã thực sự bị dây móc của bản thân kéo trong lượt hiện tại: thêm ${damageHTML('physical',skill.hookCombo.damage,skill.hookCombo.damage)} và khi trúng hoàn 1 m di chuyển đã dùng, không vượt giới hạn lượt.`);
 if(skill.strikes&&!skill.rangerTwin)out.push(`Tấn công mục tiêu ${skill.strikes} lần, sát thương nêu trên tính cho mỗi lần. Mỗi lần kiểm tra trúng và chí mạng riêng.${skill.fullHitEnergy?` Cả hai lần trúng cùng mục tiêu hồi ${round2(skill.fullHitEnergy*100)}% Năng lượng tối đa.`:''}`);
 if(skill.projectiles)out.push(`Ném ${skill.projectiles} đao. Mỗi đao có lần kiểm tra trúng và chí mạng riêng; chọn một mục tiêu để dồn cả hai đao hoặc chọn hai mục tiêu để chia mỗi người một đao.`);
 if(skill.secondary){const mult=attackMultiplier(stats,skill,target),lo=coefficient(skill.secondary.min,stats)*mult,hi=coefficient(skill.secondary.max,stats)*mult;out.push(`Gây thêm ${damageHTML(skill.secondary.type,lo,hi)}${skill.returningBlade?' mỗi lần đánh trúng':''}.`);}
 if(skill.guaranteedStatusBelow)out.push(`Khi mục tiêu còn dưới ${round2(skill.guaranteedStatusBelow*100)}% Máu trước đòn đánh, đánh trúng chắc chắn gây ${effectReference(skill.status,stats)}.`);
 if(skill.trueDamageBelow)out.push(`Nếu mục tiêu còn dưới ${round2(skill.trueDamageBelow*100)}% Máu trước đòn đánh, sát thương của chiêu chuyển thành ${damageHTML('true',range.min[type],range.max[type])}.`);
 if(skill.resetCooldownOnKill)out.push('Hạ gục mục tiêu bằng chiêu này lập tức hồi lại kỹ năng; vẫn tiêu hao Action và Năng lượng.');
 if(skill.executeThreshold){const threshold=Math.max(0,Math.ceil((stats.maxhp||stats.health)*skill.executeThreshold)-1);out.push(`Nếu đòn này làm mục tiêu còn ${threshold} Máu hoặc ít hơn, kết liễu ngay bằng sát thương Chuẩn. Không kết liễu Miniboss/Boss.`);}
 if(skill.bonusBelow)out.push(`Khi địch dưới ${skill.bonusBelow.threshold*100}% Máu, sát thương thành ${damageHTML(type,damageRange(skill,stats,target).min[type]*attackMultiplier(stats,{...skill,bonusBelow:null},target)*(1+skill.bonusBelow.power),damageRange(skill,stats,target).max[type]*attackMultiplier(stats,{...skill,bonusBelow:null},target)*(1+skill.bonusBelow.power))}.`);
 if(skill.missingHeal){const h=skill.missingHeal,recipient=target||stats,r=healingRange(skill,stats,recipient);out.push(`Hồi ${h.flat} Máu và thêm ${round2(h.ratio*100)}% Máu đã mất của đồng minh. Hiệu quả hồi tăng ${h.bonus*100}% khi mục tiêu còn dưới ${h.threshold*100}% Máu.${target?` Với Máu hiện tại của mục tiêu: hồi ${r.min} Máu.`:''}`);}
 if(skill.healing||skill.healHP||skill.healFlat){const h=healingRange(skill,stats);out.push(`Hồi ${h.min}–${h.max} Máu.`);}
 if(skill.areaHealing?.healing){const h=healingRange(skill.areaHealing,stats);out.push(`Hồi ${h.min}–${h.max} Máu cho mỗi đồng minh trong vùng; bản thân chỉ được hồi nếu đứng trong vùng. Hồi Máu độc lập với việc đòn tấn công có trúng hay không.`);}else if(skill.areaHealing){const h=Math.floor(skill.areaHealing.base+Math.max(0,(stats.maxhp||stats.health)-(stats.hp??stats.maxhp??stats.health))*skill.areaHealing.missingRatio+1e-9);out.push(`Hồi Máu cho đồng minh trong vùng theo lượng Máu đã mất của từng người. Với Máu hiện tại, bản thân hồi ${h} Máu${skill.areaHealing.alwaysSelf?' dù ở ngoài vùng':' nếu đứng trong vùng'}.`);}
 if(skill.areaShield){const d=skill.areaShield,amount=Math.floor(shieldAmount({shieldFlat:d.flat,shieldInnerPower:d.innerPower},stats)+1e-9);out.push(`Khi đánh trúng ít nhất một đối thủ, bản thân và đồng minh đứng trong vùng nhận ${effectReference({type:'shield',turns:d.turns,amount},stats)}. Mỗi người nhận Khiên một lần mỗi lần thi triển, không nhân theo số đối thủ trúng đòn.`);}
 if(skill.cleanse&&skill.cleanseAllTypes)out.push('Loại bỏ 1 hiệu ứng bất lợi được áp dụng sớm nhất, thuộc bất kỳ loại nào.');
 if(skill.cleanse&&!skill.cleanseAllTypes)out.push('Thanh tẩy 1 hiệu ứng bất lợi được áp dụng sớm nhất trong các hiệu ứng: '+['poison','bleed','burn','slow','root','silence','disease'].map(type=>definitionLink(effectPrepared({type},stats))).join(', ')+'.');
 if(skill.regen)out.push(`Nhận ${effectReference({...skill.regen,type:'regen',healing:healingRange(skill.regen,stats)},stats)}.`);
 if(skill.shieldFlat||skill.shieldHealth||skill.shieldInnerPower)out.push(`Nhận ${effectReference({type:'shield',turns:skill.shieldTurns,amount:Math.floor(shieldAmount(skill,stats)*(1+(stats.healingBonus||0))*(1-(stats.statuses?.soulShock?.power||0))+1e-9)},stats)}.`);
 if(skill.minHealthRatio)out.push(`Chỉ dùng khi còn ít nhất ${round2(skill.minHealthRatio*100)}% Máu.`);
 if(skill.hpCost)out.push(`Tiêu hao ${Math.max(1,Math.floor((stats.maxhp||stats.health)*skill.hpCost))} Máu; không thể tự hạ gục.`);
 if(skill.dash)out.push(`Lướt tới vị trí trống theo hướng đã chọn, tối đa ${formatDashRange(skill.range)} m; dừng trước vật cản, không tiêu hao quãng đường di chuyển.`);
 if(skill.appliesShotMark)out.push(`Khi đánh trúng, đặt thêm 1 lớp ${effectReference({type:'shotMark',stacks:1,maxStacks:5},stats)}. Mỗi lớp giúp Nhất Tiễn và Chú Xạ Tiễn của bạn gây thêm 1 sát thương Vật lý ở những đòn tiếp theo lên mục tiêu này.`);
 if(skill.extraMove)out.push(`Thêm ${skill.extraMove} m di chuyển trong lượt này.`);
 if(skill.ignoreArmor)out.push(`Bỏ qua ${round2(skill.ignoreArmor*100)}% Giáp của mục tiêu.`);
 if(skill.shieldPerHit)out.push(`Mỗi địch trúng chiêu giúp bản thân nhận ${effectReference({type:'shield',turns:2,amount:Math.max(1,Math.floor((stats.maxhp||stats.health)*skill.shieldPerHit*(1+(stats.healingBonus||0))+1e-9))},stats)}.${skill.shieldHitCap?` Tối đa ${skill.shieldHitCap} mục tiêu mỗi lần dùng.`:''}`);
 if(skill.manaGainRatio)out.push(`Hồi ${round2(skill.manaGainRatio*100)}% Năng lượng tối đa.`);
 if(skill.drain)out.push(`Hồi Máu bằng ${round2(skill.drain*100)}% tổng sát thương thực gây ra.${skill.drainMin?` Tối thiểu ${skill.drainMin} Máu${skill.drainMinPerTarget?' mỗi mục tiêu trúng chiêu':' khi chiêu đánh trúng'}.`:''}`);
 for(const spec of skill.onHitBuffs||[])out.push(`Khi đánh trúng, ${spec.applicationChance!==undefined?spec.applicationChance+'% xác suất ':''}bản thân nhận ${effectReference(spec,stats)}.`);
 for(const spec of skill.buffs||[])if(!['lifelineSong','vanguardOath'].includes(spec.type))out.push(`Nhận ${effectReference(spec,stats)}.`);
 for(const e of skill.statuses||[])out.push(`${e.chance??100}% xác suất gây ${effectReference(e,stats)} khi đánh trúng.`);const bad=skill.status||skill.trapStatus||skill.aura||skill.zoneStatus;if(bad&&!skill.psychicWire)out.push(`${bad.chance??100}% xác suất gây ${effectReference(bad,stats)}${skill.kind==='zone'?' khi địch bước vào vùng':effectRequiresHit(bad)?' khi đánh trúng':''}.`);
 if(skill.status?.collision){const e=skill.status.collision,n=effectiveStat(stats,'innerPower')*e.innerScale;out.push(`Nếu bị đẩy lùi va vào một kẻ địch khác, cả hai nhận ${effectReference({type:'stun',turns:e.stunTurns},stats)} và thêm ${damageHTML('magic',n,n)}.`);}
 if(skill.summon){const d=skill.summon,h=stats.maxhp||stats.health;out.push(`Triệu hồi một Quỷ Cẩu trong ${d.turns} lượt: ${Math.floor(h*d.health+1e-9)} Máu, ${Math.floor(effectiveStat(stats,'armor')*d.defense)} Giáp, ${Math.floor(effectiveStat(stats,'magicResist')*d.defense)} Kháng phép, ${Math.floor(effectiveStat(stats,'accuracy')*d.defense)} Chính xác và ${Math.floor(effectiveStat(stats,'evasion')*d.evasion)} Né tránh. Tự di chuyển và đánh thường ở tầm 1.5 m, gây ${damageHTML('physical',effectiveStat(stats,'strength')*d.min,effectiveStat(stats,'strength')*d.max)}. Khi trúng, ${d.chance}% gây ${effectReference({type:'bleed',healthRatioOverride:.03,turns:2},stats)}. Chỉ tồn tại một Quỷ Cẩu; triệu hồi lại thay thế con cũ.`);}
 if(skill.kind==='trap')out.push(`Bẫy tồn tại ${skill.trapTurns??3} lượt.`);if(skill.kind==='zone')out.push(`Vùng tồn tại ${skill.zoneTurns} lượt; mỗi địch chịu hiệu ứng một lần từ vùng này.`);
 if(skill.teleport||skill.teleportToTarget)out.push('Dịch chuyển tới vị trí hợp lệ, không tiêu hao quãng đường di chuyển.');
 return out.map(x=>`<p>${x}</p>`).join('')+(root.RemnantNPCSkills?.body(skill,stats)||'')+(root.RemnantMartial?.body(skill,stats,target)||'')+(root.RemnantPsychic?.body(skill,stats,target)||'')+(root.RemnantMind?.body(skill,stats,target)||'')+(root.RemnantCompanions?.skillBody(skill,stats)||'');}
function skillIconHTML(skill){if(skill.activation==='item'&&root.RemnantItemArt)return root.RemnantItemArt.consumable(skill.itemId);if(skill.id==='move')return '<svg class="move-art" aria-hidden="true" viewBox="0 0 64 64"><defs><linearGradient id="move-art-bg" x2="1" y2="1"><stop stop-color="#314c39"/><stop offset="1" stop-color="#14251c"/></linearGradient></defs><rect width="64" height="64" rx="4" fill="url(#move-art-bg)"/><path d="M11 48L47 12M31 12h16v16" fill="none" stroke="#edd49b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="24" cy="40" rx="4" ry="7" transform="rotate(40 24 40)" fill="#b5d3a4"/><ellipse cx="34" cy="48" rx="4" ry="7" transform="rotate(40 34 48)" fill="#86ad80"/></svg>';if(!skill.art)return `<span class="skill-symbol" aria-hidden="true">${escapeHTML(skill.icon||'✦')}</span>`;
 const {atlas,index,rows=3,aspect=1,cols=4}=skill.art,width=cols*aspect,x=(index%cols*aspect+(aspect-1)/2)/(width-1)*100,y=Math.floor(index/cols)*100/(rows-1);return `<span class="skill-art art-${atlas}" data-skill-art="${atlas}-${index}" aria-hidden="true" style="--skill-x:${x}%;--skill-y:${y}%;${rows!==3||aspect!==1||cols!==4?`--skill-width:${width*100}%;--skill-height:${rows*100}%;`:""}"></span>`;}
function skillInfo(skill,stats,target){return skillBodyHTML(skill,stats,target).replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>');}
const STATUS_LABELS=Object.fromEntries(Object.entries(E.DEFINITIONS).map(([id,e])=>[id,e.name]));
function skillList(id,level){return CLASSES[id].skills.map(s=>({...s}));}
function xpThreshold(level){
 const current=clampLevel(level);
 let xp=100,gap=45;
 for(let lv=2;lv<=current;lv++){
  const completedLevels=lv-1;
  if(completedLevels%5===0)gap+=15+2*Math.floor(completedLevels/10);
  xp+=gap;
 }
 return xp;
}
function xpRequired(level){return level>=MAX_LEVEL?0:xpThreshold(level);}
function xpForMonster(level){const lv=Math.max(0,Math.floor(Number(level)||0));return 3*Math.max(1,Math.floor(4*Math.sqrt(lv)));}
root.RemnantRules={MAX_LEVEL,CLASSES,STAT_SCHEMA,EXTRA_STATS,CREATION_STATS,DAMAGE_TYPES,escapeHTML,round2,formatDashRange,clampLevel,basicAttack,statsFor,aliases,energyRegen,effectiveStat,coefficient,damageTypeOf,damageSkillForTarget,damageRange,attackMultiplier,projectedDamageRange,rawDamage,mitigate,finalDamageRange,damageAppearance,rollInt,hitChance,statusSucceeds,effectRequiresHit,createCooldown,cooldownRemaining,createTimedEffect,beginSourceTurn,endSourceTurn,turnOrder,rollInitiative,supportMultiplier,shieldAmount,healingRange,missingHealAmount,missingHealthTiers,receivedHealingBonus,targetAllowed,isArea,affected,effectPrepared,effectNameHTML,effectReference,skillMetadata,skillMetaHTML,skillBodyHTML,skillIconHTML,shotMarkStacks,armorIgnore,skillInfo,STATUS_LABELS,skillList,xpThreshold,xpRequired,xpForMonster,defaultLoadout:()=>[]};
})(globalThis);

;
/* skills.js */
(function(root){
'use strict';
const R=root.RemnantRules,C=R.CLASSES;
const damage=(type,min,max,extra={})=>({damageType:type,[type]:{min:{base:min,[type==='physical'?'strength':'innerPower']:1,...extra},max:{base:max,[type==='physical'?'strength':'innerPower']:1,...extra}}});
const secondary=(type,stat,scale)=>({type,min:{[stat]:scale},max:{[stat]:scale}});
const status=(type,turns,chance,extras={})=>({type,turns,chance,requiresHit:true,...extras});
function add(cls,id,name,level,branch,meta,at,required=[]){const s={id,name,level,branch:C[cls].branches[branch],activation:'active',type:'action',kind:'enemy',range:1.5,cost:2,cd:2,icon:C[cls].icon,prereqs:required.map(x=>[x,1]),...meta,...at(1),at};C[cls].skills.push(s);return s;}
const A=add,P=(cls,id,name,level,branch,at,required=[])=>A(cls,id,name,level,branch,{activation:'passive',cost:0,cd:0,kind:'passive',icon:'✦'},at,required);
C.Fighter.basic={name:'Vung Kiếm',damageType:'physical',physical:{min:{strength:.9},max:{strength:1.05}}};
C.Paladin.basic={name:'Hạ Chùy',damageType:'physical',physical:{min:{strength:.75},max:{strength:.95}},secondary:secondary('magic','innerPower',.75)};
C.Rogue.basic={name:'Đâm Dao',damageType:'physical',physical:{min:{strength:.85},max:{strength:1.1}}};
C.Wizard.basic={name:'Tia Phép',damageType:'magic',magic:{min:{innerPower:.8},max:{innerPower:1.05}}};
C.Ranger.basic={usesTwinMark:true,name:'Nhất Tiễn',damageType:'physical',physical:{min:{strength:.95},max:{strength:1.05}},usesShotMark:true};
C.Warlock.basic={name:'Xung Hỗn Mang',damageType:'magic',magic:{min:{innerPower:.75},max:{innerPower:.9}},secondary:secondary('physical','strength',.65)};
// v0.27 specification: uploaded editable skill tree; B1→B5 tables take precedence.
// IDs remain stable so existing saves retain learned ranks and combat loadouts.
A('Fighter','fighter-strike','Đoạn Trảm',1,0,{cost:12},r=>damage('physical',6+3*(r-1),10+3*(r-1)));
A('Fighter','fighter-wind','Hồi Phục',1,1,{kind:'buff',canSelf:true,range:3,type:'bonus',cost:18,cd:2,icon:'✚'},r=>({healing:{min:{base:8+2*(r-1),health:.05},max:{base:12+2*(r-1),health:.05}},regen:{turns:3,healing:{min:{base:2+(r-1),health:.01},max:{base:4+(r-1),health:.01}}}}));
A('Fighter','fighter-golden','Kim Giáp',5,1,{kind:'self',range:0,type:'bonus',cost:15,cd:4,icon:'◇'},r=>({buffs:[{type:'armorWard',turns:2,power:.15+.05*(r-1)}]}));
P('Fighter','fighter-strength','Cường Lực',5,0,r=>({bonus:{strength:3*r}}));
A('Fighter','fighter-bleed','Lạc Huyết Trảm',10,0,{cost:18,cd:4},r=>({...damage('physical',12+4*(r-1),17+4*(r-1)),status:status('bleed',3,30+5*(r-1),{healthRatioOverride:.03})}));
A('Fighter','fighter-sweep','Bán Nguyệt Trảm',15,2,{kind:'area',shape:'semicircle',angle:Math.PI,range:1.8,radius:1.8,cost:22,cd:2,icon:'◉'},r=>damage('physical',10+5*(r-1),16+5*(r-1)));
A('Fighter','fighter-rally','Hiệu Triệu',15,2,{kind:'self',range:0,radius:2,type:'bonus',cost:20,cd:4,icon:'⚑'},r=>({aura:status('accuracyDown',2,100,{requiresHit:false,amount:10+5*(r-1)})}));
P('Fighter','fighter-endurance','Bền Bỉ',20,1,r=>({passive:{endurance:.015+.005*(r-1),enduranceMaxStacks:4}}));
A('Fighter','fighter-break','Trọng Kích',25,0,{cost:24,cd:4},r=>({...damage('physical',16+5*(r-1),23+5*(r-1)),status:status('armorBreak',2,35+5*(r-1),{power:.25})}));
A('Fighter','fighter-counter','Phản Đòn',25,1,{kind:'self',range:0,type:'bonus',cost:35,cd:4},r=>({buffs:[{type:'counter',turns:2,chance:70+5*(r-1)}]}));
A('Fighter','fighter-quake','Địa Chấn',30,2,{kind:'area',shape:'line',range:2.7,width:1.2,cost:30,cd:4,icon:'≋'},r=>({...damage('physical',15+5*(r-1),23+5*(r-1)),status:status('knockback',0,35+5*(r-1),{distance:1.5})}));
A('Paladin','paladin-smite','Trừng Phạt',1,0,{cost:14},r=>({...damage('physical',4+3*(r-1),8+3*(r-1)),secondary:secondary('magic','innerPower',[.75,.75,.8,.8,.85][r-1]),status:status('slow',1,20+5*(r-1),{power:.5})}));
A('Paladin','paladin-shield','Khiên Thánh',1,1,{kind:'self',range:0,type:'bonus',cost:20,cd:4,icon:'◇'},r=>({shieldFlat:10+6*(r-1),shieldHealth:.08,shieldTurns:2}));
A('Paladin','paladin-bash','Khiên Chấn',5,0,{cost:20,cd:2},r=>({...damage('magic',8+2*(r-1),13+2*(r-1),{health:.03+.005*(r-1)}),status:status('stun',1,30+5*(r-1))}));
P('Paladin','paladin-blessing','Chúc Phúc',5,1,r=>({bonus:{health:12*r}}));
A('Paladin','paladin-judgment','Thiên Phạt',10,2,{cost:22,cd:4},r=>({...damage('magic',12+3*(r-1),17+3*(r-1),{health:.03+.005*(r-1)}),status:status('divineDot',2,30+5*(r-1))}));
A('Paladin','paladin-leap','Thiên Giáng',15,0,{kind:'area',range:2.5,radius:1.7,teleport:true,overWalls:true,cost:28,cd:4,icon:'✦'},r=>({...damage('physical',9+3*(r-1),15+3*(r-1)),secondary:secondary('magic','innerPower',[.75,.75,.8,.8,.85][r-1]),status:status('offBalance',2,35+5*(r-1),{power:.25})}));
P('Paladin','paladin-resilience','Thiên Kháng',15,1,r=>({bonus:{damageReduction:.5*r}}));
A('Paladin','paladin-verdict','Thần Phạt',20,2,{cost:32,cd:4},r=>({...damage('physical',12+3*(r-1),19+3*(r-1)),secondary:secondary('magic','innerPower',[.75,.75,.8,.8,.85][r-1]),status:status('blind',1,45+5*(r-1),{power:.25})}));
A('Paladin','paladin-divine-blessing','Thần Phúc',25,2,{kind:'self',range:0,type:'bonus',cost:30,cd:6},r=>({buffs:[{type:'divineBlessing',turns:3,amount:16+8*(r-1)}]}));
P('Paladin','paladin-amplify','Chúc Phúc Cường Hoá',25,1,r=>({passive:{healingBonus:.15+.025*(r-1)}}));
A('Paladin','paladin-radiance','Chiến Thần Quang Phá',30,2,{kind:'self',range:0,radius:1.7,cost:42,cd:4,icon:'☀'},r=>({...damage('magic',13+4*(r-1),21+4*(r-1),{health:.04+.005*(r-1)}),status:status('slow',2,45+5*(r-1),{power:.5}),buffs:[{type:'damageWard',turns:2,amount:10+2.5*(r-1)}]}));
A('Rogue','rogue-dagger','Phi Đao',1,0,{cost:8,range:2.5,icon:'➶'},r=>damage('physical',5+3*(r-1),10+3*(r-1)));
A('Rogue','rogue-evasion','Thoắt Ẩn Thoắt Hiện',1,1,{kind:'self',range:0,type:'bonus',cost:15,cd:4,icon:'◈'},r=>({buffs:[{type:'evasionBuff',turns:2,amount:6+3*(r-1)}]}));
A('Rogue','rogue-finisher','Phi Tiêu Đoạt Mệnh',5,0,{range:3,cost:24,cd:4,icon:'➶'},r=>({...damage('physical',10+3*(r-1),16+3*(r-1)),executeThreshold:.15}));
P('Rogue','rogue-keen','Lưỡi Dao Sắc Bén',5,0,r=>({bonus:{critChance:2*r}}));
A('Rogue','rogue-step','Bước Chân Đạo Tặc',10,1,{kind:'self',range:0,type:'bonus',cost:20,cd:4,icon:'↗'},r=>({buffs:[{type:'nextMove',turns:1,amount:3},{type:'nextPierce',turns:1,power:.1+.025*(r-1)}]}));
A('Rogue','rogue-backstab','Đâm Lén',15,2,{cost:27,cd:4},r=>({...damage('physical',14+3*(r-1),21+3*(r-1)),targetHealthDamage:.05+.005*(r-1)}));
A('Rogue','rogue-enchant','Dao Cường Hoá',15,1,{kind:'self',range:0,type:'bonus',cost:25,cd:6},r=>({buffs:[{type:'enchant',turns:2,critBonus:10+5*(r-1),procChance:45,debuffTurns:2}]}));
A('Rogue','rogue-assassinate','Ám Sát',20,2,{range:4.5,teleportToTarget:true,overWalls:true,cost:36,cd:6,icon:'✦'},r=>({...damage('physical',18+3*(r-1),26+3*(r-1)),bonusBelow:{threshold:.35,power:.25}}));
P('Rogue','rogue-trial','Đòn Thử Thách',25,2,r=>({passive:{trueOnHit:.03+.015*(r-1),trueOnHitSingle:true}}));
A('Rogue','rogue-mirage','Biến Ảnh',25,1,{kind:'self',range:0,type:'bonus',cost:40,cd:6,icon:'◈'},r=>({buffs:[{type:'mirage',turns:2,amount:4+(r-1),stacks:0,maxStacks:4}]}));
A('Rogue','rogue-storm','Phi Đao Tử Thần',30,0,{kind:'self',range:0,radius:1.7,cost:42,cd:4,icon:'✣'},r=>({...damage('physical',16+3*(r-1),24+3*(r-1)),shieldPerHit:.02+.005*(r-1),shieldHitCap:3}));
A('Wizard','wizard-fire','Hoả Cầu Thuật',1,0,{range:4.5,cost:14,cd:2,icon:'♨'},r=>({...damage('magic',7+2*(r-1),12+2*(r-1)),status:status('burn',2,25+5*(r-1))}));
A('Wizard','wizard-shield','Băng Giáp',1,1,{kind:'self',range:0,type:'bonus',cost:12,cd:4,icon:'❄'},r=>({buffs:[{type:'iceArmor',turns:2,scale:.2+.025*(r-1)}]}));
P('Wizard','wizard-inner-fire','Nội Hoả',5,0,r=>({bonus:{innerPower:4*r}}));
A('Wizard','wizard-frost','Băng Chú',5,1,{kind:'enemy',range:4.5,radius:1.2,cost:20,cd:2,icon:'❄'},r=>({...damage('magic',8+3*(r-1),13+3*(r-1)),status:status('chill',2,35+2.5*(r-1),{power:.4})}));
A('Wizard','wizard-meteor','Thiên Thạch',10,2,{kind:'area',range:4.5,radius:1.5,cost:26,cd:4,icon:'☄',overWalls:true},r=>({...damage('magic',8+3*(r-1),14+3*(r-1)),status:status('stun',1,30+2.5*(r-1))}));
A('Wizard','wizard-shock','Điện Kích',15,0,{range:4.5,cost:30,cd:2,icon:'ϟ'},r=>({...damage('magic',13+3*(r-1),20+3*(r-1)),status:status('paralysis',1,30+2.5*(r-1))}));
A('Wizard','wizard-poison-pool','Hồ Nước Ăn Mòn',15,2,{kind:'zone',range:4,radius:2,cost:27,cd:4,icon:'◉'},r=>({zoneTurns:2,zoneStatus:status('resistBreak',2,100,{requiresHit:false,power:.25+.05*(r-1)})}));
A('Wizard','wizard-fireball','Hoả Hoàn',20,0,{kind:'area',range:4.5,radius:1.5,cost:35,cd:4,icon:'♨'},r=>({...damage('magic',14+3*(r-1),22+3*(r-1)),status:status('burn',2,35+2.5*(r-1))}));
A('Wizard','wizard-gale','Cuồng Phong Quyết',25,2,{kind:'area',shape:'cone',range:2.7,angle:Math.PI/3,cost:46,cd:4,icon:'≋'},r=>({...damage('magic',16+4*(r-1),24+4*(r-1)),status:status('knockback',0,40+5*(r-1),{distance:1})}));
P('Wizard','wizard-breath','Khí Huyết Khai Thông',25,1,r=>({bonus:{internalEnergy:.5+.25*(r-1)}}));
A('Wizard','wizard-mastery','Thuật Pháp Tinh Thông',30,1,{kind:'self',range:0,type:'bonus',cost:48,cd:6},r=>({buffs:[{type:'arcaneMastery',turns:2,power:.2+.025*(r-1),extraCost:1}]}));
A('Ranger','ranger-shot','Chú Xạ Tiễn',1,0,{cost:2,range:4.5,icon:'➶'},r=>({...damage('physical',3+2*(r-1),9+2*(r-1)),appliesShotMark:true,usesShotMark:true}));
A('Ranger','ranger-snare','Bẫy Kẹp',1,1,{kind:'trap',trapTurns:2,range:4,radius:1,cost:7,cd:4,icon:'⌘'},r=>({...damage('physical',4+3*(r-1),9+3*(r-1)),trapStatus:status('root',1,45+5*(r-1))}));
A('Ranger','ranger-retreat','Lùi Chiến Thuật',5,2,{kind:'dash',type:'bonus',cost:11,cd:2,icon:'↗'},r=>({range:2+.5*(r-1),dash:true}));
P('Ranger','ranger-focus','Tâm Nhãn',5,0,r=>({bonus:{accuracy:4*r}}));
A('Ranger','ranger-pierce','Xuyên Tâm Tiễn',10,0,{range:5,cost:18,cd:2,icon:'➶'},r=>({...damage('physical',11+3*(r-1),17+3*(r-1)),ignoreArmor:.15+.025*(r-1)}));
A('Ranger','ranger-thorns','Bẫy Gai',15,1,{kind:'trap',trapTurns:2,range:4,radius:1.2,cost:26,cd:4,icon:'✣'},r=>({...damage('physical',10+3*(r-1),17+3*(r-1)),trapStatus:status('bleed',2,45+5*(r-1),{healthRatioOverride:.03})}));
A('Ranger','ranger-hawkeye','Ưng Nhãn Thuật',15,0,{kind:'self',range:0,type:'bonus',cost:22,cd:4},r=>({buffs:[{type:'precision',turns:2,accuracy:0,critBonus:5+2.5*(r-1),critDamage:10+5*(r-1)}]}));
A('Ranger','ranger-rain','Nhất Vũ Tiễn',20,0,{kind:'area',range:4.5,radius:1.4,cost:30,cd:4,icon:'✣'},r=>({...damage('physical',13+3*(r-1),20+3*(r-1)),status:status('slow',2,30+5*(r-1),{power:.5})}));
P('Ranger','ranger-survival','Đòn Chí Mạng',25,2,r=>({bonus:{critDamage:3*r}}));
A('Ranger','ranger-volley','Tật Phong Tiễn',25,0,{kind:'area',shape:'line',range:5.5,width:1.2,cost:32,cd:6,icon:'➶'},r=>({...damage('physical',16+3*(r-1),24+3*(r-1)),status:status('offBalance',2,35+5*(r-1),{power:.25})}));
A('Ranger','ranger-tempest','Bộc Liệt Tiễn',30,0,{kind:'enemy',range:4.5,radius:1.5,cost:37,cd:4,icon:'✣'},r=>damage('physical',14+4*(r-1),22+4*(r-1)));
A('Warlock','warlock-drain','Hút Hồn',1,0,{range:4,cost:14,cd:2,icon:'☽'},r=>({...damage('magic',5+2*(r-1),[10,12,14,16,19][r-1]),secondary:secondary('physical','strength',.65+.025*(r-1)),drain:.1+.025*(r-1),drainMin:r}));
A('Warlock','warlock-armor','Hấp Huyết Giáp',1,0,{kind:'self',range:0,type:'bonus',cost:11,cd:4,icon:'◇'},r=>({hpCost:.04,minHealthRatio:.1,shieldFlat:15+5*(r-1),shieldHealth:.08+.005*(r-1),shieldTurns:2}));
A('Warlock','warlock-chain','Xiềng Xích Ma Quái',5,2,{range:4,cost:19,cd:2,icon:'⌘'},r=>({...damage('magic',8+3*(r-1),14+3*(r-1)),secondary:secondary('physical','strength',.65+.025*(r-1)),status:status('root',1,40+2.5*(r-1))}));
P('Warlock','warlock-covenant','Huyết Ước Vĩnh Cửu',5,0,r=>({bonus:{omniVamp:.5*r},passive:{singleTargetVampMin:[1,1,2,2,3][r-1]}}));
A('Warlock','warlock-curse','Lời Nguyền Quỷ Ám',10,1,{range:5,cost:24,cd:4},r=>({...damage('magic',11+3*(r-1),17+3*(r-1)),secondary:secondary('physical','strength',.65+.025*(r-1)),status:status('disease',2,30+5*(r-1))}));
A('Warlock','warlock-harvest','Thu Thập Hắc Ám',15,0,{kind:'self',range:0,radius:1.8,cost:28,cd:4,icon:'☽'},r=>({...damage('magic',12+3*(r-1),19+3*(r-1)),secondary:secondary('physical','strength',.65+.025*(r-1)),drain:.15+.025*(r-1),drainMin:2+(r-1),drainMinPerTarget:true}));
A('Warlock','warlock-convert','Chuyển Hoá',15,0,{kind:'self',range:0,type:'bonus',cost:0,cd:6,minHealthRatio:.1,icon:'↻'},r=>({hpCost:.05,manaGainRatio:[.05,.055,.06,.065,.07][r-1],buffs:[{type:'healingAmp',turns:2,power:.25+.025*(r-1)}]}));
A('Warlock','warlock-eclipse','Nhật Thực',20,1,{kind:'area',range:5,radius:1.7,cost:36,cd:4,icon:'◉'},r=>({...damage('magic',15+3*(r-1),22+3*(r-1)),secondary:secondary('physical','strength',.65+.025*(r-1)),status:status('silence',1,35+5*(r-1))}));
P('Warlock','warlock-mastery','Hắc Thuật Kỳ Bí',25,2,r=>({bonus:{innerPower:3*r,magicResist:2*r}}));
A('Warlock','warlock-sunder','Lưỡi Liềm Hư Không',25,2,{range:4,cost:40,cd:4},r=>({...damage('magic',17+3*(r-1),25+3*(r-1)),secondary:secondary('physical','strength',.65+.025*(r-1)),status:status('resistBreak',2,35+2.5*(r-1),{power:.25})}));
A('Warlock','warlock-apocalypse','Đại Nạn Huyết Nguyệt',30,1,{kind:'self',range:0,radius:2.2,cost:48,cd:6,icon:'☽'},r=>({...damage('magic',18+3*(r-1),26+3*(r-1)),secondary:secondary('physical','strength',.65+.025*(r-1)),status:status('weakness',2,40+5*(r-1),{power:.15}),drain:.15,drainMin:2,drainMinPerTarget:true}));

// Lv35–60: approved martial class expansion; other classes remain unchanged.
A('Fighter','fighter-dusk','Mặc Đình Trảm',35,0,{cost:36,cd:2},r=>damage('physical',21+5*(r-1),30+5*(r-1)));
A('Fighter','fighter-iron-aegis','Hộ Thể Cương Khí',35,1,{kind:'self',range:0,radius:1.8,type:'bonus',cost:45,cd:6},r=>({shieldFlat:18+8*(r-1),shieldHealth:.06+.005*(r-1),shieldTurns:2,shieldBurst:{base:22+8*(r-1),health:.09+.005*(r-1),radius:1.8}}));
P('Fighter','fighter-combination','Liên Kích',40,0,r=>({passive:{combination:{min:.6+.05*(r-1),max:.75+.05*(r-1)}}}));
A('Fighter','fighter-blood-pact','Hấp Huyết',45,0,{kind:'self',range:0,type:'bonus',cost:50,cd:4},r=>({buffs:[{type:'bloodPact',turns:2,statFlat:{omniVamp:15+2.5*(r-1),damageReduction:3+.5*(r-1)}}]}));
A('Fighter','fighter-thunderbreak','Nộ Lôi Phá',45,1,{cost:45,cd:4},r=>({...damage('physical',26+6*(r-1),36+6*(r-1)),onHitBuffs:[{type:'battleRage',turns:2,applicationChance:45,statFlat:{strength:12,critDamage:10}}],status:{type:'thunderBreak',turns:2,chance:45,requiresHit:true,statPercent:{armor:-.15,evasion:-.15}}}));
A('Fighter','fighter-bloodstorm','Huyết Chiến Bát Phương',50,0,{kind:'self',range:0,radius:1.8,cost:67,cd:4},r=>({...damage('physical',35+6*(r-1),44+6*(r-1)),missingHealPerHit:{ratio:.02+.005*(r-1),minimum:3+(r-1),cap:.06+.015*(r-1)}}));
A('Fighter','fighter-armybreaker','Phá Quân Trảm',55,0,{cost:70,cd:4},r=>({...damage('physical',45+7*(r-1),56+7*(r-1)),penetrationProc:{chance:35+2.5*(r-1),ignore:.25,status:{type:'bleed',turns:3,healthRatioOverride:.04}}}));
P('Fighter','fighter-adamant','Kim Cang Bất Hoại',55,1,r=>({passive:{statusResistance:.1+.05*(r-1)}}));
A('Fighter','fighter-ascendance','Thiên Địa Quyết',60,0,{kind:'self',range:0,type:'bonus',cost:88,cd:8},r=>({buffs:[{type:'ascendance',turns:3,statFlat:{strength:12+4*(r-1),accuracy:12+4*(r-1),critChance:5+2.5*(r-1),critDamage:15+2.5*(r-1)}}]}));
A('Paladin','paladin-heavenhammer','Trấn Thiên Chùy',35,0,{cost:46,cd:2},r=>({...damage('physical',16+4*(r-1),23+4*(r-1)),secondary:secondary('magic','innerPower',[.75,.75,.8,.8,.85][r-1]),statusGroup:{chance:45+2.5*(r-1),effects:[{type:'stun',turns:1},{type:'resistBreak',turns:1,power:.25}]}}));
A('Paladin','paladin-protection-seal','Hộ Pháp Linh Ấn',35,1,{kind:'self',range:0,radius:2,type:'bonus',cost:48,cd:4},r=>({areaSupport:{radius:2,center:'source',buff:{type:'guardianSeal',turns:2,statPercent:{armor:.1+.025*(r-1),evasion:.1+.025*(r-1)}}}}));
A('Paladin','paladin-sanctuary','Thánh Dụ Hộ Tràng',40,0,{kind:'self',range:0,radius:1.8,cost:55,cd:6},r=>({...damage('magic',20+6*(r-1),29+6*(r-1),{health:.05+.005*(r-1)}),status:status('blind',1,35+2.5*(r-1),{power:.25}),areaSupport:{radius:1.8,center:'source',excludeSelf:true,healHealth:.06+.005*(r-1),shield:{flat:16+6*(r-1),health:.05+.005*(r-1),turns:2}}}));
A('Paladin','paladin-edict','Thiên Quang Định Ấn',45,0,{cost:68,cd:4},r=>({...damage('physical',29+5*(r-1),37+5*(r-1)),secondary:secondary('magic','innerPower',.75),status:{type:'holyEdict',turns:2,chance:100,requiresHit:true,power:.1+.025*(r-1)}}));
A('Paladin','paladin-purelight','Tịnh Quang Tâm Pháp',45,1,{kind:'buff',canSelf:true,range:2,type:'bonus',cost:60,cd:6},r=>({randomCleanse:true,buffs:[{type:'pureLight',turns:2,statFlat:{damageReduction:5+2.5*(r-1)}}]}));
A('Paladin','paladin-sunlight','Thiên Ân Phổ Chiếu',50,0,{kind:'enemy',range:1.5,radius:2,cost:81,cd:4},r=>({...damage('magic',32+6*(r-1),41+6*(r-1),{health:.055+.005*(r-1)}),extendDebuffChance:40+2.5*(r-1),areaSupport:{radius:2,center:'source',requiresHit:true,buff:{type:'sunlightWard',turns:2,statPercent:{armor:.075+.005*(r-1),magicResist:.075+.005*(r-1),evasion:.075+.005*(r-1)}}}}));
A('Paladin','paladin-divine-sentence','Thần Uy Phán Quyết',55,0,{cost:89,cd:4},r=>({...damage('physical',40+5*(r-1),50+5*(r-1)),secondary:secondary('magic','innerPower',[.8,.8,.85,.85,.9][r-1]),status:status('silence',2,40+2.5*(r-1))}));
A('Paladin','paladin-celestial-dome','Cửu Thiên Hộ Giá',55,1,{kind:'area',range:4,radius:1.7,type:'bonus',cost:87,cd:8},r=>({protectiveField:{turns:2,radius:1.7,reduction:.5+.05*(r-1)}}));
A('Paladin','paladin-dragonquake','Địa Chấn Long Uy',60,0,{kind:'self',range:0,radius:1.5,cost:105,cd:8},r=>({...damage('magic',40+5*(r-1),50+5*(r-1),{health:.055+.005*(r-1)}),status:status('offBalance',1,35+2.5*(r-1),{power:.25}),aftershock:{turns:2,radius:1.5,min:15+4*(r-1),max:22+4*(r-1),innerPower:.65,targetHealth:.04+.005*(r-1),chance:35+2.5*(r-1)}}));
A('Rogue','rogue-opportunist','Trọng Thích Tiêu Dao',35,0,{cost:49,cd:4},r=>({...damage('physical',[21,26,31,36,41][r-1],[29,35,39,45,49][r-1]),debuffDamage:{per:.1,max:.3}}));
A('Rogue','rogue-smoke','Tung Hỏa Mù',35,1,{kind:'area',range:3,radius:1.8,type:'bonus',cost:40,cd:6},r=>({damageType:'physical',physical:{min:{strength:.65+.05*(r-1)},max:{strength:.65+.05*(r-1)}},status:{type:'shortSight',turns:2,chance:100,requiresHit:true,power:.5}}));
P('Rogue','rogue-celestial-step','Thiên Cơ Huyền Bộ',40,0,r=>({passive:{celestialStep:2+.5*(r-1)}}));
A('Rogue','rogue-poison-twin','Liên Ảnh Song Kích',45,0,{range:2,cost:56,cd:4},r=>({...damage('physical',14+3*(r-1),19+3*(r-1)),physical:{min:{base:14+3*(r-1),strength:.525},max:{base:19+3*(r-1),strength:.525}},strikes:2,poisonVolley:{chance:35+2.5*(r-1),turns:2}}));
A('Rogue','rogue-void-step','Hư Vô Bộ Pháp',45,1,{kind:'dash',range:1.8,type:'bonus',cost:70,cd:6},r=>({range:1.8+.1*(r-1),dash:true,buffs:[{type:'executionStep',turns:1,threshold:.35,healthRatio:.04+.005*(r-1)}]}));
A('Rogue','rogue-blade-fan','Thiên La Phi Nhận',50,0,{kind:'area',shape:'cone',angle:Math.PI*100/180,range:1.8,radius:1.8,cost:65,cd:4},r=>({...damage('physical',34+7*(r-1),45+7*(r-1)),statusGroup:{chance:35+2.5*(r-1),effects:[{type:'slow',turns:2,power:.5},{type:'armorBreak',turns:2,power:.25}]}}));
A('Rogue','rogue-heartbreak','Xuyên Tâm Bạo Phá',55,0,{cost:82,cd:6},r=>({damageType:'physical',physical:{min:{base:46+6*(r-1),strength:1.05},max:{base:57+6*(r-1),strength:1.05}},mortalWound:{threshold:.35},killCooldownReduction:4}));
P('Rogue','rogue-reprisal','Phản Ánh Truy Mệnh',55,1,r=>({passive:{dodgeDagger:{range:2.7,min:.4+.05*(r-1),max:.5+.05*(r-1)}}}));
A('Rogue','rogue-death-seal','Tuyệt Mệnh Vô Tình',60,0,{range:1.8,type:'bonus',cost:96,cd:6},r=>({aura:{type:'deathSeal',turns:2,chance:100,requiresHit:false,evasionIgnore:.15+.025*(r-1),ratio:.1+.025*(r-1),stored:0}}));


// Completed Ranger / Warlock / Wizard document expansion.
A('Ranger','ranger-twin','Nhị Trùng Tiễn',35,0,{range:4.5,cost:45,cd:4,strikes:2},r=>({...damage('physical',12+5*(r-1),20+5*(r-1)),rangerTwin:{trueMin:{base:4+2*(r-1),strength:.55},trueMax:{base:10+2*(r-1),strength:.55}},usesTwinMark:true}));
A('Ranger','ranger-starpursuit','Linh Động Truy Tinh',35,1,{kind:'self',range:0,type:'bonus',cost:6,cd:6},r=>({buffs:[{type:'starPursuit',turns:2,statFlat:{armorPenetration:15+5*(r-1),omniVamp:3+1.5*(r-1)}}]}));
A('Ranger','ranger-venomtrap','Bẫy Độc',40,0,{kind:'trap',trapTurns:2,range:4,radius:1.2,cost:56,cd:4},r=>({...damage('physical',23+5*(r-1),32+5*(r-1)),trapStatus:status('poison',2,45+5*(r-1)),onHitBuffs:[{type:'trapHaste',turns:1,amount:.5}]}));
P('Ranger','ranger-bloodspirit','Khí Linh Huyết',45,0,r=>({passive:{bloodSpirit:{ratio:.025+.005*(r-1),minimum:[3,3,4,4,5][r-1]}}}));
A('Ranger','ranger-smokecloud','Điệp Vân Tàn Kích',45,1,{kind:'area',range:2.5,radius:1.8,type:'bonus',cost:54,cd:6},r=>({casterField:{type:'rangerSmoke',turns:2,radius:1.8,damageType:'physical',physical:{min:{strength:.65+.05*(r-1)},max:{strength:.65+.05*(r-1)}},targetHealthDamage:.06+.005*(r-1),status:status('chokingSmoke',1,65+2.5*(r-1))}}));
A('Ranger','ranger-ragearrow','Mũi Tên Cuồng Nộ',50,0,{range:4.5,cost:64,cd:6},r=>({...damage('physical',31+5*(r-1),42+5*(r-1)),onHitBuffs:[{type:'rangerFury',turns:2,statPercent:{strength:.25,accuracy:.15,armor:-.15,magicResist:-.15},statFlat:{critChance:15}}]}));
A('Ranger','ranger-soulbreak','Phá Hồn Cung',55,0,{kind:'self',range:0,type:'bonus',cost:10,cd:4},r=>({buffs:[{type:'soulbreakCharge',turns:1,power:.1+.025*(r-1)}]}));
A('Ranger','ranger-remnantbow','Tàn Hồn Cung',55,1,{kind:'self',range:0,type:'bonus',cost:67,cd:4},r=>({buffs:[{type:'remnantCharge',turns:1,power:.1+.025*(r-1)}]}));
A('Ranger','ranger-sovereign','Bá Vương Tiễn',60,0,{range:4.5,cost:85,cd:6},r=>({...damage('physical',39+6*(r-1),50+6*(r-1)),ownedDebuffBonus:.15}));
A('Warlock','warlock-soulpursuit','Truy Hồn Quyết',35,0,{range:4,cost:55,cd:2},r=>({...damage('magic',22+4*(r-1),28+4*(r-1)),secondary:secondary('physical','strength',.65+.025*(r-1)),drain:.15+.025*(r-1),drainMin:[3,3,4,4,5][r-1]}));
A('Warlock','warlock-nightdemon','Dạ Quỷ Xuất Hồn',35,1,{kind:'area',shape:'cone',range:1.7,radius:1.7,angle:65*Math.PI/180,cost:57,cd:4},r=>({...damage('magic',20+3*(r-1),27+3*(r-1)),secondary:secondary('physical','strength',.7),status:status('fear',1,35+2.5*(r-1))}));
A('Warlock','warlock-soulreaper','Lưỡi Hái Đoạt Hồn',40,0,{range:4,cost:64,cd:6},r=>({...damage('magic',31+4*(r-1),37+4*(r-1)),secondary:secondary('physical','strength',.7+.025*(r-1)),status:status('soulReap',2,40,{healingRatio:.15+.025*(r-1),healingMin:[3,3,4,4,5][r-1],reflectRatio:.15})}));
P('Warlock','warlock-darkshroud','Vỏ Bọc Hắc Ám',45,0,r=>({passive:{darkShroud:.2*r}}));
A('Warlock','warlock-soulfurnace','Lò Luyện Linh Hồn',45,1,{kind:'self',range:0,type:'bonus',cost:70,cd:6,hpCost:.05,minHealthRatio:.1},r=>({buffs:[{type:'soulFurnace',turns:2,power:.02+.005*(r-1),killHeal:.1}]}));
A('Warlock','warlock-reversal','Nghịch Chuyển Càn Khôn',50,0,{kind:'self',range:0,radius:2,cost:85,cd:4},r=>({...damage('magic',37+4*(r-1),44+4*(r-1)),secondary:secondary('physical','strength',.7+.025*(r-1)),drain:.15,drainMin:3,drainMinPerTarget:true,statuses:[status('slow',1,40+5*(r-1),{power:.5}),status('offBalance',1,40+5*(r-1),{power:.25})]}));
A('Warlock','warlock-indeterminate','Vô Định Quyết',55,0,{range:4,cost:88,cd:2,resetCooldownOnKill:true},r=>({damageType:'magic',magic:{min:{innerPower:1.25+.025*(r-1)},max:{innerPower:1.25+.025*(r-1)}},secondary:secondary('physical','strength',.75),trueProc:{chance:35+2.5*(r-1),health:.08+.005*(r-1)}}));
A('Warlock','warlock-demonward','Hàng Ma Yểm Trấn',55,1,{kind:'area',range:3,radius:1.8,type:'bonus',cost:90,cd:4},r=>({casterField:{type:'demonWard',turns:2,radius:1.8,damageType:'magic',magic:{min:{innerPower:.65+.05*(r-1)},max:{innerPower:.65+.05*(r-1)}},targetMissingDamage:.08+.005*(r-1),status:status('disease',2,100)}}));
A('Warlock','warlock-bloodeclipse','Lời Nguyền Huyết Thực',60,0,{range:3.5,cost:102,cd:4},r=>({...damage('magic',43+5*(r-1),50+5*(r-1)),secondary:secondary('physical','strength',.7+.025*(r-1)),anyDebuffBonus:.15,stealBuffChance:40+5*(r-1)}));
A('Wizard','wizard-greatfire','Đại Hỏa Cầu',35,0,{kind:'area',range:3.7,radius:1.8,cost:56,cd:4},r=>({...damage('magic',25+4*(r-1),33+4*(r-1)),status:status('burn',2,40+5*(r-1))}));
A('Wizard','wizard-iceprison','Băng Phách',35,1,{range:4.5,cost:56,cd:4},r=>({...damage('magic',26+5*(r-1),34+5*(r-1)),statuses:[status('freeze',1,35+2.5*(r-1)),status('chill',1,35+2.5*(r-1),{power:.4})]}));
A('Wizard','wizard-fortified','Thân Pháp Gia Cường',40,0,{kind:'self',range:0,type:'bonus',cost:60,cd:6},r=>({buffs:[{type:'fortifiedMagic',turns:2,statPercent:{magicResist:.15+.025*(r-1)},statFlat:{damageReduction:r}}]}));
A('Wizard','wizard-exorcism','Hàng Ma Quyết',45,0,{range:4.5,cost:77,cd:2},r=>({...damage('magic',28+6*(r-1),40+6*(r-1)),status:status('resistBreak',2,30+2.5*(r-1),{power:.25}),onHitEnergy:{chance:30+2.5*(r-1),missingRatio:.05}}));
A('Wizard','wizard-fangshards','Toái Nha Thần Pháp',45,1,{kind:'area',shape:'line',range:2.2,width:1.2,cost:72,cd:6},r=>({damageType:'magic',magic:{min:{innerPower:.25+.025*(r-1)},max:{innerPower:.25+.025*(r-1)}},shardWaves:4}));
A('Wizard','wizard-thundernova','Chấn Lôi Thuật',50,0,{kind:'enemy',range:4,radius:1.8,cost:80,cd:6},r=>({...damage('magic',38+6*(r-1),48+6*(r-1)),statuses:[status('paralysis',1,35+2.5*(r-1)),status('disarm',1,35+2.5*(r-1))]}));
P('Wizard','wizard-eternalmana','Ma Lực Vĩnh Cửu',55,0,r=>({passive:{eternalMana:2+.5*(r-1)}}));
A('Wizard','wizard-blink','Dịch Chuyển Phép Thuật',55,1,{kind:'area',range:1.5,type:'bonus',cost:82,cd:6,teleport:true,overWalls:true},r=>({range:[1.5,1.5,1.75,1.75,2][r-1],shieldFlat:15+5*(r-1),shieldMana:.5+.025*(r-1),shieldTurns:2}));
A('Wizard','wizard-goldbind','Kim Định Chân Thuật',60,0,{range:4.5,cost:108,cd:6},r=>({...damage('magic',48+6*(r-1),60+6*(r-1)),status:status('goldBind',1,25+2.5*(r-1))}));

const rangerArt=['ranger-shot','ranger-snare','ranger-retreat','ranger-focus','ranger-pierce','ranger-hawkeye','ranger-thorns','ranger-rain','ranger-volley','ranger-survival','ranger-tempest','ranger-twin','ranger-starpursuit','ranger-venomtrap','ranger-bloodspirit','ranger-smokecloud','ranger-ragearrow','ranger-soulbreak','ranger-remnantbow','ranger-sovereign'];
const columns={Ranger:{'ranger-focus':0,'ranger-retreat':1,'ranger-hawkeye':0,'ranger-thorns':1,'ranger-volley':0,'ranger-survival':1}};
for(const [classId,c] of Object.entries(C)){
 const previous=[null,null];
 for(const level of [...new Set(c.skills.map(n=>n.level))].sort((a,b)=>a-b)){const row=c.skills.filter(n=>n.level===level);row.forEach((n,index)=>{n.column=columns[classId]?.[n.id]??(row.length===1?0:index);if(level%2===0){n.column=null;n.prereqs=[];return;}n.prereqs=previous[n.column]?[[previous[n.column],1]]:[];previous[n.column]=n.id;});}
}
for(const [classId,c] of Object.entries(C)){c.basic.art={atlas:classId.toLowerCase(),index:0,rows:6};c.skills.forEach((skill,index)=>{skill.art={atlas:classId.toLowerCase(),index:classId==='Ranger'?rangerArt.indexOf(skill.id)+1:index+1,rows:6};});c.skills.sort((a,b)=>a.level-b.level);c.passives=c.skills.filter(s=>s.activation==='passive');}
root.RemnantSkillCatalog={damage};
})(globalThis);

;
/* gear-data.js */
(function(root){
'use strict';
const ALL=['Fighter','Paladin','Rogue','Ranger','Warlock','Wizard'],TEMPLATES=[];
function add(id,name,slot,level,classes,primary){TEMPLATES.push({id,name,slot,requiredLevel:level,classes,primary,price:15*(level+1)});}
// Common values from the revised equipment document. Preserve legacy order for stable affix seeds.
const DEFINITIONS=[
 ["weapon-fighter-1","Kiếm tân thủ","weapon",1,["Fighter"],{"strength":8}],
 ["weapon-fighter-5","Kiếm đồng","weapon",5,["Fighter"],{"strength":14}],
 ["weapon-fighter-10","Đoản kiếm","weapon",10,["Fighter"],{"strength":21}],
 ["weapon-fighter-20","Tinh thiết kiếm","weapon",20,["Fighter"],{"strength":29}],
 ["weapon-fighter-30","Bạch kim kiếm","weapon",30,["Fighter"],{"strength":38}],
 ["weapon-paladin-1","Chùy tân thủ","weapon",1,["Paladin"],{"strength":6,"innerPower":2}],
 ["weapon-paladin-5","Chùy đồng","weapon",5,["Paladin"],{"strength":11,"innerPower":3}],
 ["weapon-paladin-10","Chùy gai","weapon",10,["Paladin"],{"strength":17,"innerPower":4}],
 ["weapon-paladin-20","Tinh thiết chùy","weapon",20,["Paladin"],{"strength":23,"innerPower":6}],
 ["weapon-paladin-30","Bạch kim chùy","weapon",30,["Paladin"],{"strength":30,"innerPower":8}],
 ["weapon-rogue-1","Song đao tân thủ","weapon",1,["Rogue"],{"strength":8}],
 ["weapon-rogue-5","Song đao đồng","weapon",5,["Rogue"],{"strength":14}],
 ["weapon-rogue-10","Song đao gai","weapon",10,["Rogue"],{"strength":21}],
 ["weapon-rogue-20","Song đao bạch ngân","weapon",20,["Rogue"],{"strength":29}],
 ["weapon-rogue-30","Song đao truy sát","weapon",30,["Rogue"],{"strength":38}],
 ["weapon-ranger-1","Cung tân thủ","weapon",1,["Ranger"],{"strength":8}],
 ["weapon-ranger-5","Cung gỗ sồi","weapon",5,["Ranger"],{"strength":14}],
 ["weapon-ranger-10","Đồng trường cung","weapon",10,["Ranger"],{"strength":21}],
 ["weapon-ranger-20","Bạch ngân cung","weapon",20,["Ranger"],{"strength":29}],
 ["weapon-ranger-30","Bạch kim cung","weapon",30,["Ranger"],{"strength":38}],
 ["weapon-warlock-1","Sách tân thủ","weapon",1,["Warlock"],{"strength":2,"innerPower":6}],
 ["weapon-warlock-5","Sách phép cũ nát","weapon",5,["Warlock"],{"strength":3,"innerPower":11}],
 ["weapon-warlock-10","Sách phép tập sự","weapon",10,["Warlock"],{"strength":4,"innerPower":17}],
 ["weapon-warlock-20","Sách phép nâng cao","weapon",20,["Warlock"],{"strength":6,"innerPower":23}],
 ["weapon-warlock-30","Sách phép cội nguồn","weapon",30,["Warlock"],{"strength":8,"innerPower":30}],
 ["weapon-wizard-1","Trượng tân thủ","weapon",1,["Wizard"],{"innerPower":10}],
 ["weapon-wizard-5","Trượng gỗ sồi","weapon",5,["Wizard"],{"innerPower":16}],
 ["weapon-wizard-10","Đồng thanh trượng","weapon",10,["Wizard"],{"innerPower":23}],
 ["weapon-wizard-20","Tinh thiết trượng","weapon",20,["Wizard"],{"innerPower":31}],
 ["weapon-wizard-30","Bạch kim trượng","weapon",30,["Wizard"],{"innerPower":40}],
 ["armor-heavy-1","Tân thủ khải","armor",1,["Fighter","Paladin"],{"armor":6,"magicResist":4}],
 ["armor-heavy-5","Thanh đồng khải","armor",5,["Fighter","Paladin"],{"armor":10,"magicResist":6}],
 ["armor-heavy-15","Tinh thiết khải","armor",15,["Fighter","Paladin"],{"armor":17,"magicResist":9}],
 ["armor-heavy-25","Bạch ngân khải","armor",25,["Fighter","Paladin"],{"armor":26,"magicResist":14}],
 ["helmet-heavy-1","Tân thủ khôi","helmet",1,["Fighter","Paladin"],{"armor":3,"magicResist":1}],
 ["helmet-heavy-5","Thanh đồng khôi","helmet",5,["Fighter","Paladin"],{"armor":5,"magicResist":3}],
 ["helmet-heavy-10","Tinh thiết khôi","helmet",10,["Fighter","Paladin"],{"armor":9,"magicResist":5}],
 ["helmet-heavy-20","Bạch ngân khôi","helmet",20,["Fighter","Paladin"],{"armor":14,"magicResist":10}],
 ["helmet-heavy-30","Bạch kim khôi","helmet",30,["Fighter","Paladin"],{"armor":21,"magicResist":15}],
 ["armor-light-1","Tân thủ giáp","armor",1,["Rogue","Ranger"],{"armor":5,"magicResist":5}],
 ["armor-light-5","Thanh đồng giáp","armor",5,["Rogue","Ranger"],{"armor":8,"magicResist":8}],
 ["armor-light-15","Tinh thiết giáp","armor",15,["Rogue","Ranger"],{"armor":13,"magicResist":13}],
 ["armor-light-25","Bạch ngân giáp","armor",25,["Rogue","Ranger"],{"armor":20,"magicResist":20}],
 ["helmet-light-1","Tân thủ mạo","helmet",1,["Rogue","Ranger"],{"armor":2,"magicResist":2}],
 ["helmet-light-5","Thanh đồng mạo","helmet",5,["Rogue","Ranger"],{"armor":4,"magicResist":4}],
 ["helmet-light-10","Tinh thiết mạo","helmet",10,["Rogue","Ranger"],{"armor":7,"magicResist":7}],
 ["helmet-light-20","Bạch ngân mạo","helmet",20,["Rogue","Ranger"],{"armor":12,"magicResist":12}],
 ["helmet-light-30","Bạch kim mạo","helmet",30,["Rogue","Ranger"],{"armor":18,"magicResist":18}],
 ["armor-cloth-1","Tân thủ y","armor",1,["Warlock","Wizard"],{"armor":4,"magicResist":6}],
 ["armor-cloth-5","Thanh đồng y","armor",5,["Warlock","Wizard"],{"armor":6,"magicResist":10}],
 ["armor-cloth-15","Tinh thiết y","armor",15,["Warlock","Wizard"],{"armor":9,"magicResist":17}],
 ["armor-cloth-25","Bạch ngân y","armor",25,["Warlock","Wizard"],{"armor":14,"magicResist":26}],
 ["helmet-cloth-1","Tân thủ quan","helmet",1,["Warlock","Wizard"],{"armor":1,"magicResist":3}],
 ["helmet-cloth-5","Thanh đồng quan","helmet",5,["Warlock","Wizard"],{"armor":3,"magicResist":5}],
 ["helmet-cloth-10","Tinh thiết quan","helmet",10,["Warlock","Wizard"],{"armor":5,"magicResist":9}],
 ["helmet-cloth-20","Bạch ngân quan","helmet",20,["Warlock","Wizard"],{"armor":10,"magicResist":14}],
 ["helmet-cloth-30","Bạch kim quan","helmet",30,["Warlock","Wizard"],{"armor":15,"magicResist":21}],
 ["gloves-1","Găng tay tân thủ","gloves",1,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"accuracy":6}],
 ["gloves-5","Găng tay da thú","gloves",5,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"accuracy":11}],
 ["gloves-15","Găng tay tinh thiết","gloves",15,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"accuracy":17}],
 ["gloves-25","Găng tay bạch ngân","gloves",25,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"accuracy":24}],
 ["boots-1","Giày tân thủ","boots",1,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"evasion":3}],
 ["boots-5","Giày da thú","boots",5,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"evasion":6}],
 ["boots-15","Giày tinh thiết","boots",15,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"evasion":10}],
 ["boots-25","Giày bạch ngân","boots",25,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"evasion":15}],
 ["necklace-shell","Dây chuyền vỏ sò","necklace",10,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"innerPower":3,"energy":3}],
 ["necklace-pearl","Dây chuyền ngọc trai","necklace",10,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"strength":3,"health":8}],
 ["necklace-green","Dây chuyền lục thạch","necklace",20,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"innerPower":5,"energy":5}],
 ["necklace-gem","Dây chuyền bảo thạch","necklace",20,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"strength":5,"health":14}],
 ["necklace-silver","Dây Chuyền Địa Hạt","necklace",30,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"innerPower":9,"energy":9}],
 ["necklace-agate","Dây Chuyền Thiên Sa","necklace",30,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"strength":9,"health":22}],
 ["ring-shell","Nhẫn vỏ sò","ring",15,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"innerPower":5,"internalEnergy":1}],
 ["ring-pearl","Nhẫn ngọc trai","ring",15,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"strength":5,"critDamage":0.5}],
 ["ring-green","Nhẫn lục thạch","ring",25,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"innerPower":9,"internalEnergy":2}],
 ["ring-gem","Nhẫn bảo thạch","ring",25,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"strength":9,"critDamage":1}],
 ["weapon-fighter-40","Vọng Tinh Kiếm","weapon",40,["Fighter"],{"strength":48}],
 ["weapon-fighter-50","Huyễn Ảnh Ma Kiếm","weapon",50,["Fighter"],{"strength":59}],
 ["weapon-fighter-60","Xích Hồn Ma Kiếm","weapon",60,["Fighter"],{"strength":71}],
 ["weapon-paladin-40","Vọng Tinh Chùy","weapon",40,["Paladin"],{"strength":37,"innerPower":11}],
 ["weapon-paladin-50","Huyễn Ảnh Ma Chùy","weapon",50,["Paladin"],{"strength":45,"innerPower":14}],
 ["weapon-paladin-60","Xích Hồn Ma Chùy","weapon",60,["Paladin"],{"strength":53,"innerPower":18}],
 ["weapon-rogue-40","Vọng Tinh Song Đao","weapon",40,["Rogue"],{"strength":48}],
 ["weapon-rogue-50","Huyễn Ảnh Ma Đao","weapon",50,["Rogue"],{"strength":59}],
 ["weapon-rogue-60","Xích Hồn Ma Đao","weapon",60,["Rogue"],{"strength":71}],
 ["weapon-ranger-40","Vọng Tinh Cung","weapon",40,["Ranger"],{"strength":48}],
 ["weapon-ranger-50","Huyễn Ảnh Ma Cung","weapon",50,["Ranger"],{"strength":59}],
 ["weapon-ranger-60","Xích Hồn Ma Cung","weapon",60,["Ranger"],{"strength":71}],
 ["weapon-warlock-40","Vọng Tinh Thư","weapon",40,["Warlock"],{"strength":11,"innerPower":37}],
 ["weapon-warlock-50","Huyễn Ảnh Ma Thư","weapon",50,["Warlock"],{"strength":14,"innerPower":45}],
 ["weapon-warlock-60","Xích Hồn Ma Thư","weapon",60,["Warlock"],{"strength":18,"innerPower":53}],
 ["weapon-wizard-40","Vọng Tinh Trượng","weapon",40,["Wizard"],{"innerPower":50}],
 ["weapon-wizard-50","Huyễn Ảnh Ma Trượng","weapon",50,["Wizard"],{"innerPower":61}],
 ["weapon-wizard-60","Xích Hồn Ma Trượng","weapon",60,["Wizard"],{"innerPower":73}],
 ["helmet-heavy-45","Vọng Tinh Khôi","helmet",40,["Fighter","Paladin"],{"armor":29,"magicResist":19}],
 ["helmet-light-45","Vọng Tinh Mạo","helmet",40,["Rogue","Ranger"],{"armor":24,"magicResist":24}],
 ["helmet-cloth-45","Vọng Tinh Quan","helmet",40,["Warlock","Wizard"],{"armor":19,"magicResist":29}],
 ["helmet-heavy-55","Huyễn Ảnh Thần Khôi","helmet",50,["Fighter","Paladin"],{"armor":38,"magicResist":24}],
 ["helmet-light-55","Huyễn Ảnh Kim Mạo","helmet",50,["Rogue","Ranger"],{"armor":31,"magicResist":31}],
 ["helmet-cloth-55","Huyễn Ảnh Vân Quan","helmet",50,["Warlock","Wizard"],{"armor":24,"magicResist":38}],
 ["armor-heavy-35","Bạch Kim Khải","armor",35,["Fighter","Paladin"],{"armor":36,"magicResist":20}],
 ["armor-light-35","Bạch Kim Giáp","armor",35,["Rogue","Ranger"],{"armor":28,"magicResist":28}],
 ["armor-cloth-35","Bạch Kim Y","armor",35,["Warlock","Wizard"],{"armor":20,"magicResist":36}],
 ["armor-heavy-45","Vọng Tinh Khải","armor",45,["Fighter","Paladin"],{"armor":48,"magicResist":26}],
 ["armor-light-45","Vọng Tinh Giáp","armor",45,["Rogue","Ranger"],{"armor":37,"magicResist":37}],
 ["armor-cloth-45","Vọng Tinh Y","armor",45,["Warlock","Wizard"],{"armor":26,"magicResist":48}],
 ["armor-heavy-55","Huyễn Ảnh Thần Khải","armor",55,["Fighter","Paladin"],{"armor":60,"magicResist":32}],
 ["armor-light-55","Huyễn Ảnh Kim Giáp","armor",55,["Rogue","Ranger"],{"armor":46,"magicResist":46}],
 ["armor-cloth-55","Huyễn Ảnh Vân Y","armor",55,["Warlock","Wizard"],{"armor":32,"magicResist":60}],
 ["gloves-35","Găng tay bạch kim","gloves",35,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"accuracy":32}],
 ["gloves-45","Găng tay Vọng tinh","gloves",45,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"accuracy":41}],
 ["gloves-55","Găng tay Huyễn Ảnh","gloves",55,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"accuracy":51}],
 ["boots-35","Giày Bạch Kim","boots",35,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"evasion":22}],
 ["boots-45","Giày Vọng Tinh","boots",45,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"evasion":30}],
 ["boots-55","Giày Huyễn Ảnh","boots",55,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"evasion":39}],
 ["ring-earth","Nhẫn Địa Hạt","ring",35,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"innerPower":14,"internalEnergy":3}],
 ["ring-sky","Nhẫn Thiên Sa","ring",35,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"strength":14,"critDamage":1.5}],
 ["ring-blood","Nhẫn Ngưng Huyết","ring",45,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"strength":20,"critDamage":2}],
 ["ring-vital","Nhẫn Tinh Khí","ring",45,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"innerPower":20,"internalEnergy":4}],
 ["ring-demonslayer","Nhẫn Đồ Ma","ring",55,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"innerPower":27,"internalEnergy":5}],
 ["ring-ward","Nhẫn Phục Yêu","ring",55,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"strength":27,"critDamage":2.5}],
 ["necklace-blood","Dây Chuyền Ngưng Huyết","necklace",40,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"strength":14,"health":31}],
 ["necklace-vital","Dây Chuyền Tinh Khí","necklace",40,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"innerPower":14,"energy":15}],
 ["necklace-demonslayer","Dây chuyền Đồ Ma","necklace",50,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"innerPower":20,"energy":22}],
 ["necklace-ward","Dây Chuyền Phục Yêu","necklace",50,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"strength":20,"health":41}],
 ["necklace-auspice","Dây chuyền Tường Thụy","necklace",60,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"innerPower":27,"energy":30}],
 ["necklace-soul","Dây Chuyền Ma Phách","necklace",60,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"strength":27,"health":66}],
 ["helmet-heavy-60","Xích Hồn Thần Khôi","helmet",60,["Fighter","Paladin"],{"armor":49,"magicResist":31}],
 ["helmet-light-60","Xích Hồn Kim Mạo","helmet",60,["Rogue","Ranger"],{"armor":40,"magicResist":40}],
 ["helmet-cloth-60","Xích Hồn Vân Quan","helmet",60,["Warlock","Wizard"],{"armor":31,"magicResist":49}],
 ["armor-heavy-65","Xích Hồn Đế Khải","armor",65,["Fighter","Paladin"],{"armor":73,"magicResist":37}],
 ["armor-light-65","Xích Hồn Huyền Giáp","armor",65,["Rogue","Ranger"],{"armor":55,"magicResist":55}],
 ["armor-cloth-65","Xích Hồn Tâm Y","armor",65,["Warlock","Wizard"],{"armor":37,"magicResist":73}],
 ["gloves-65","Găng tay Xích Hồn","gloves",65,ALL,{"accuracy":62}],
 // Keep the original item ID for existing inventory and rolled equipment.
 ["boots-55-tu-vi","Giày Xích Hồn","boots",65,ALL,{"evasion":49}],
 ["ring-soul","Nhẫn Ma Phách","ring",65,ALL,{"strength":35,"critDamage":3}],
 ["ring-auspice","Nhẫn Tường Thụy","ring",65,ALL,{"innerPower":35,"internalEnergy":6}],
];
for(const definition of DEFINITIONS)add(...definition);

// Each class keeps the same set, slot names and illustrations across exchange tiers.
const TOMB_SET_CLASSES=[
 ['Fighter','Đấu Sĩ Nhuệ Ảnh','heavy',['Kiếm','Khôi','Khải','Uyển','Hài'],{strength:58},false],
 ['Paladin','Kỵ Binh Huy Hoàng','heavy',['Chùy','Khôi','Khải','Uyển','Hài'],{strength:46,innerPower:12},true],
 ['Rogue','Thích Khách Dạ Ma','light',['Đao','Mạo','Giáp','Sáo','Ngoa'],{strength:58},false],
 ['Ranger','Xạ Thủ Nguyệt Ảnh','light',['Cung','Mạo','Giáp','Sáo','Ngoa'],{strength:58},false],
 ['Warlock','Thuật Sĩ Kỳ Cảnh','cloth',['Thư','Quan','Y','Thủ','Lý'],{strength:12,innerPower:46},true],
 ['Wizard','Pháp Sư Linh Động','cloth',['Trượng','Quan','Y','Thủ','Lý'],{innerPower:61},true]
];
const TOMB_SET_PROTECTION={
 heavy:{helmet:{armor:32,magicResist:22},armor:{armor:55,magicResist:31,health:55}},
 light:{helmet:{armor:27,magicResist:27},armor:{armor:43,magicResist:43,critChance:5}},
 cloth:{helmet:{armor:22,magicResist:32},armor:{armor:31,magicResist:55,energy:12}}
};
const SIGNATURE_50_WEAPONS={
 Fighter:{strength:90},Paladin:{strength:68,innerPower:22},Rogue:{strength:90},
 Ranger:{strength:90},Warlock:{strength:22,innerPower:68},Wizard:{innerPower:93}
};
const SIGNATURE_50_PROTECTION={
 heavy:{helmet:{armor:58,magicResist:36},armor:{armor:91,magicResist:49,health:90}},
 light:{helmet:{armor:47,magicResist:47},armor:{armor:70,magicResist:70,critChance:7.5}},
 cloth:{helmet:{armor:36,magicResist:58},armor:{armor:49,magicResist:91,energy:20}}
};
const SIGNATURE_30_TEMPLATES=TOMB_SET_CLASSES.flatMap(([classId,setName,family,suffixes,weapon,magicJewelry])=>{
 const classKey=classId.toLowerCase(),protection=TOMB_SET_PROTECTION[family];
 const pieces=[
  ['weapon',30,`weapon-${classKey}-30`,suffixes[0],weapon],
  ['helmet',30,`helmet-${family}-30`,suffixes[1],protection.helmet],
  ['armor',35,`armor-${family}-35`,suffixes[2],protection.armor],
  ['gloves',35,'gloves-35',suffixes[3],{accuracy:36}],
  ['boots',35,'boots-35',suffixes[4],{evasion:25}],
  ['ring',35,magicJewelry?'ring-sky':'ring-earth','Giới',magicJewelry?{innerPower:16,internalEnergy:5}:{strength:16,critDamage:1.7}],
  ['necklace',30,magicJewelry?'necklace-agate':'necklace-silver','Liên',magicJewelry?{innerPower:11,energy:12}:{strength:11,health:26}]
 ];
 return pieces.map(([slot,requiredLevel,artTemplateId,suffix,primary])=>({
  id:`tomb-${classKey}-${slot}`,setId:classKey,setName,setTier:30,slot,requiredLevel,artTemplateId,
  name:`${setName} ${suffix}`,classes:[classId],primary,price:15*(requiredLevel+1)
 }));
});
const TOMB_SET_TEMPLATES=[...SIGNATURE_30_TEMPLATES,...SIGNATURE_30_TEMPLATES.map(item=>{
 const classId=item.classes[0],magicRing=['Paladin','Warlock','Wizard'].includes(classId);
 const family=TOMB_SET_CLASSES.find(([id])=>id===classId)[2];
 const primary={
  weapon:SIGNATURE_50_WEAPONS[classId],...SIGNATURE_50_PROTECTION[family],
  gloves:{accuracy:77},boots:{evasion:59},
  ring:magicRing?{innerPower:41,internalEnergy:8}:{strength:41,critDamage:3.8},
  necklace:classId==='Paladin'?{innerPower:30,energy:33}:{strength:30,health:62}
 }[item.slot];
 const requiredLevel=item.requiredLevel+20;
 return {...item,id:`${item.id}-50`,setTier:50,exchangeBase:`gear-${item.id}-Mythic`,
  requiredLevel,primary,price:15*(requiredLevel+1)};
})];
// Item illustrations share a stable atlas cell across rarities and crafted instances.
// Keep this explicit order: adding catalog entries must never shift existing artwork.
const LEGACY_ART_KEYS=["gear:weapon-fighter-1","gear:weapon-fighter-5","gear:weapon-fighter-10","gear:weapon-fighter-20","gear:weapon-fighter-30","gear:weapon-paladin-1","gear:weapon-paladin-5","gear:weapon-paladin-10","gear:weapon-paladin-20","gear:weapon-paladin-30","gear:weapon-rogue-1","gear:weapon-rogue-5","gear:weapon-rogue-10","gear:weapon-rogue-20","gear:weapon-rogue-30","gear:weapon-ranger-1","gear:weapon-ranger-5","gear:weapon-ranger-10","gear:weapon-ranger-20","gear:weapon-ranger-30","gear:weapon-warlock-1","gear:weapon-warlock-5","gear:weapon-warlock-10","gear:weapon-warlock-20","gear:weapon-warlock-30","gear:weapon-wizard-1","gear:weapon-wizard-5","gear:weapon-wizard-10","gear:weapon-wizard-20","gear:weapon-wizard-30","gear:armor-heavy-1","gear:armor-heavy-5","gear:armor-heavy-15","gear:armor-heavy-25","gear:helmet-heavy-1","gear:helmet-heavy-5","gear:helmet-heavy-10","gear:helmet-heavy-20","gear:helmet-heavy-30","gear:armor-light-1","gear:armor-light-5","gear:armor-light-15","gear:armor-light-25","gear:helmet-light-1","gear:helmet-light-5","gear:helmet-light-10","gear:helmet-light-20","gear:helmet-light-30","gear:armor-cloth-1","gear:armor-cloth-5","gear:armor-cloth-15","gear:armor-cloth-25","gear:helmet-cloth-1","gear:helmet-cloth-5","gear:helmet-cloth-10","gear:helmet-cloth-20","gear:helmet-cloth-30","gear:gloves-1","gear:gloves-5","gear:gloves-15","gear:gloves-25","gear:boots-1","gear:boots-5","gear:boots-15","gear:boots-25","gear:necklace-shell","gear:necklace-pearl","gear:necklace-green","gear:necklace-gem","gear:necklace-silver","gear:necklace-agate","gear:ring-shell","gear:ring-pearl","gear:ring-green","gear:ring-gem","material:wood","material:stone","material:copper","material:hide","material:gem","material:industrial-wood-1","material:industrial-wood-2","material:industrial-wood-3","material:industrial-wood-4","material:industrial-wood-5","material:industrial-stone-1","material:industrial-stone-2","material:industrial-stone-3","material:industrial-stone-4","material:industrial-stone-5","material:industrial-hide-1","material:industrial-hide-2","material:industrial-hide-3","material:industrial-hide-4","material:industrial-hide-5","material:industrial-gem-1","material:industrial-gem-2","material:industrial-gem-3","material:industrial-gem-4","material:industrial-gem-5","consumable:heal","consumable:energy","quest:intel-fragment","quest:rusty-axe","quest:crocodile-meat","quest:strange-spore","quest:pain-medicine","quest:mutant-bile","quest:max-pain-medicine","reward:relz","reward:xp","ui:bag","quest:infected-blood","quest:mutant-bird-meat","consumable:iron-heal","consumable:iron-energy","consumable:copper-heal","consumable:copper-energy"];
// Rows mirror the icon sheets. Blank cells keep related slots aligned between sets.
const NEW_GEAR_ART=Object.entries({
 // Vọng Tinh · Lv40–45
 '17':[
  'weapon-fighter-40','weapon-paladin-40','weapon-rogue-40','weapon-ranger-40',
  'weapon-warlock-40','weapon-wizard-40','gloves-45','boots-45',
  'helmet-heavy-45','helmet-light-45','helmet-cloth-45',null,
  'armor-heavy-45','armor-light-45','armor-cloth-45'
 ],
 // Huyễn Ảnh · Lv50–55
 '18':[
  'weapon-fighter-50','weapon-paladin-50','weapon-rogue-50','weapon-ranger-50',
  'weapon-warlock-50','weapon-wizard-50','gloves-55','boots-55',
  'helmet-heavy-55','helmet-light-55','helmet-cloth-55',null,
  'armor-heavy-55','armor-light-55','armor-cloth-55'
 ],
 // Xích Hồn · Lv60–65
 '19':[
  'weapon-fighter-60','weapon-paladin-60','weapon-rogue-60','weapon-ranger-60',
  'weapon-warlock-60','weapon-wizard-60','gloves-65','boots-55-tu-vi',
  'helmet-heavy-60','helmet-light-60','helmet-cloth-60',null,
  'armor-heavy-65','armor-light-65','armor-cloth-65'
 ],
 // Jewelry uses one row of the same atlas per set.
 '20':[
  'ring-blood','ring-vital','necklace-blood','necklace-vital',
  'ring-demonslayer','ring-ward','necklace-demonslayer','necklace-ward',
  'ring-soul','ring-auspice','necklace-soul','necklace-auspice'
 ],
 // Repacked source cells retain the previous Lv30–35 illustrations.
 '21':[
  'armor-heavy-35','armor-light-35','armor-cloth-35','gloves-35',
  'boots-35','ring-earth','ring-sky','necklace-silver','necklace-agate'
 ]
}).flatMap(([atlas,templates])=>templates.flatMap((id,index)=>id?[{key:'gear:'+id,atlas,index,premium:atlas!=='21'}]:[]));
const ART_KEYS=[...LEGACY_ART_KEYS,...NEW_GEAR_ART.filter(a=>!LEGACY_ART_KEYS.includes(a.key)).map(a=>a.key)];
const ART_ALIASES={
 'quest:arragona-crab-shell':'material:hide','quest:arragona-deep-residue':'material:gem',
 'quest:arragona-water-report':'quest:intel-fragment','quest:hannah-spore-pouch':'quest:strange-spore',
 'quest:mawles-fur':'material:hide','quest:mawles-stones':'material:gem','quest:mawles-report':'quest:intel-fragment','quest:frontier-supply':'ui:bag','quest:frontier-dispatch':'quest:intel-fragment','quest:frontier-fang':'material:hide','quest:frontier-repair-kit':'material:industrial-wood-1','quest:frontier-report':'quest:intel-fragment','quest:rear-intel-fragment':'quest:intel-fragment','quest:rear-strange-spore':'quest:strange-spore'};
const ART_INDEX=new Map(LEGACY_ART_KEYS.map((key,index)=>[key,{key,atlas:String(Math.floor(index/16)+1).padStart(2,'0'),index:index%16}]));
for(const art of NEW_GEAR_ART)ART_INDEX.set(art.key,art);
['iron-heal','iron-energy','copper-heal','copper-energy'].forEach((id,index)=>{const key='consumable:'+id;ART_INDEX.set(key,{key,atlas:'09',index});});
['greater-heal','greater-energy'].forEach((id,index)=>{const key='consumable:'+id;ART_INDEX.set(key,{key,atlas:'22',index});});
[1,2,3,4].forEach((tier,index)=>{const key='consumable:knowledge-scroll-'+tier;ART_INDEX.set(key,{key,atlas:'10',index});});
ART_INDEX.set('consumable:recall-stone',{key:'consumable:recall-stone',atlas:'11',index:0});
ART_INDEX.set('consumable:companion-sigil',{key:'consumable:companion-sigil',kind:'companion-sigil',atlas:'companion-sigil'});
[1,2,3,4,5].forEach((tier,index)=>{const key='material:industrial-copper-'+tier;ART_INDEX.set(key,{key,kind:'copper-ingot',tier,index,atlas:'copper-ingot'});});
ART_INDEX.set('material:tomb-token',{key:'material:tomb-token',kind:'tomb-token',atlas:'tomb-token'});
ART_INDEX.set('material:nightmoon-token',{key:'material:nightmoon-token',kind:'tomb-token',atlas:'tomb-token'});
ART_INDEX.set('material:sandal',{key:'material:sandal',kind:'raw-sandal',atlas:'sandal'});
for(let tier=1;tier<=5;tier++){
 const key='material:industrial-sandal-'+tier;
 ART_INDEX.set(key,{...ART_INDEX.get('material:industrial-wood-'+tier),key});
}
function artFor(key){return ART_INDEX.get(ART_ALIASES[key]||key)||null;}
function itemArtHTML(key){const found=artFor(key);if(found?.kind==='companion-sigil')return `<span class="item-art item-companion-sigil" data-item-art="${found.key}" aria-hidden="true"></span>`;if(found?.kind==='tomb-token')return `<span class="item-art item-tomb-token" data-item-art="${found.key}" aria-hidden="true"></span>`;if(found?.kind==='raw-sandal')return `<span class="item-art item-sandal" data-item-art="${found.key}" aria-hidden="true"></span>`;if(found?.kind==='copper-ingot'){const backgrounds=['#334655','#264a36','#253e62','#463255','#67462e'];return `<span class="item-art item-copper-ingot" data-item-art="${found.key}" aria-hidden="true" style="--ingot-bg:${backgrounds[found.tier-1]}"><svg viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="34" cy="49" rx="25" ry="8" fill="#070b12" opacity=".35"/><path d="m15 24 28-9 13 11-29 12Z" fill="#e5a17a"/><path d="m27 38 29-12-3 17-27 11Z" fill="#a65336"/><path d="m15 24 12 14-1 16-14-15Z" fill="#c2734f"/><path d="m16 24 27-8 11 10-27 10Z" fill="#f2bc91" opacity=".6"/><path d="m15 24 12 14 29-12M27 38l-1 16" fill="none" stroke="#ffcca3" stroke-width="1.3"/><path d="m22 25 20-6m-11 26 17-7" stroke="#ffe0bb" opacity=".5" stroke-linecap="round"/><path d="m13 39 13 15 27-11" fill="none" stroke="#6c3224" stroke-width="1.2"/></svg></span>`;}const art=found||artFor('ui:bag');return `<span class="item-art item-atlas-${art.atlas}" data-item-art="${art.key}"${found?'':' data-item-art-fallback'} aria-hidden="true" style="--item-x:${art.index%4*100/3}%;--item-y:${Math.floor(art.index/4)*100/3}%"></span>`;}
root.RemnantItemArt={keys:Object.freeze(ART_KEYS),aliases:Object.freeze(ART_ALIASES),get:artFor,html:itemArtHTML,gear:item=>itemArtHTML('gear:'+(item.artTemplateId||item.templateId||item.id)),material:id=>itemArtHTML('material:'+id),consumable:id=>itemArtHTML('consumable:'+id),quest:id=>itemArtHTML('quest:'+id),reward:type=>itemArtHTML('reward:'+type)};
root.RemnantGear={TEMPLATES,TOMB_SET_TEMPLATES};
})(globalThis);

;
/* progression.js */
(function(root){
'use strict';
const R=root.RemnantRules,E=root.RemnantEffects;
  const RARITIES=[
    {id:'Common',color:'#ffffff',multiplier:1,minFlat:0,minRate:0,basicLines:0,specialLines:0,lines:0},
    {id:'Uncommon',color:'#6ed88a',multiplier:1.10,minFlat:1,minRate:0.1,basicLines:1,specialLines:0,lines:1},
    {id:'Rare',color:'#65aaff',multiplier:1.15,minFlat:1,minRate:0.1,basicLines:2,specialLines:0,lines:2},
    {id:'Epic',color:'#c493ff',multiplier:1.21,minFlat:2,minRate:0.2,basicLines:2,specialLines:1,lines:3},
    {id:'Legendary',color:'#ffad53',multiplier:1.32,minFlat:2,minRate:0.2,basicLines:3,specialLines:1,lines:4},
    {id:'Mythic',color:'#ff7575',multiplier:1.45,minFlat:3,minRate:0.3,basicLines:4,specialLines:1,lines:5}
  ];
  const SLOTS=[['weapon','Vũ khí','⚔'],['helmet','Mũ','♜'],['armor','Áo giáp','◈'],['gloves','Găng tay','✋'],['boots','Giày','♟'],['ring','Nhẫn','◉'],['necklace','Dây chuyền','◇']].map(([id,name,icon])=>({id,name,icon}));
  const RATE_KEYS=new Set(['critChance','critDamage','damageReduction','omniVamp','magicPenetration','armorPenetration']);
  const labels=Object.fromEntries([...[...R.STAT_SCHEMA,...R.EXTRA_STATS].map(([key,name])=>[key,name]),['omniVamp','Hút máu toàn phần'],['magicPenetration','Xuyên Kháng phép'],['armorPenetration','Xuyên Giáp']]);
  const AFFIX_POOL=[...['strength','innerPower','armor','magicResist','accuracy','evasion','health'].map(stat=>({stat,kind:'percent',low:[1,5],high:[3,7]})),
    {stat:'critChance',kind:'points',low:[1,5],high:[3,7]},
    {stat:'critDamage',kind:'points',precision:1,low:[2.5,7.5],high:[4,10]},
    {stat:'agility',kind:'flat',low:[1,5],high:[3,7]},
    {stat:'damageReduction',kind:'points',precision:1,low:[.5,2.5],high:[1,3.5]},
    {stat:'omniVamp',kind:'points',precision:1,low:[.5,2.5],high:[1,3.5]}];
const CORE_EFFECTS={};
for(const id of ['freeze','poison','bleed','burn','armorBreak','resistBreak','reflect','silence','disease','energyRestore']){const extra=id==='armorBreak'?{power:.1}:{};const e=E.resolve({type:id,...extra});CORE_EFFECTS[id]={...e,id,status:e.instant?null:id,turns:e.instant?0:1,trigger:id==='reflect'?'receivedHit':'hit',chanceRange:[2,5],description:E.describe(e)};}
  function seeded(seed){let n=2166136261;for(const char of seed)n=Math.imul(n^char.charCodeAt(0),16777619);return ()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};}
  function rollAffixes(seed,rarity){
    const random=seeded(seed),pool=AFFIX_POOL.map(a=>({...a})),affixes=[];
    // Basic affixes and the guaranteed Epic+ special have separate budgets.
    const specials=Object.keys(CORE_EFFECTS),hasSpecial=rarity.specialLines===1;
    const special=hasSpecial?{effect:specials[Math.floor(random()*specials.length)],chance:R.rollInt(2,5,random)}:null;
    for(let i=0;i<rarity.basicLines;i++){const index=Math.floor(random()*pool.length),affix=pool.splice(index,1)[0],[min,max]=['Legendary','Mythic'].includes(rarity.id)?affix.high:affix.low;const scale=10**(affix.precision||0);affixes.push({stat:affix.stat,kind:affix.kind,value:R.rollInt(Math.round(min*scale),Math.round(max*scale),random)/scale});}
    return {affixes,special};
  }
  let standardCatalog=null,catalogIds=null;
  function standardItems(){if(!standardCatalog)standardCatalog=(root.RemnantGear?.TEMPLATES||[]).flatMap((t,index)=>RARITIES.map(r=>{
    // Fixed seeds keep affixes stable between menus; budgets follow rarity.
    const rolled=rollAffixes(`${t.classes[0]}-${t.slot}-${r.id}-${index+1}`,r);
    return {...rolled,id:`gear-${t.id}-${r.id}`,templateId:t.id,name:t.name,slot:t.slot,rarity:r.id,classes:[...t.classes],requiredLevel:t.requiredLevel,price:Math.floor(t.price*r.multiplier),primary:Object.fromEntries(Object.entries(t.primary).map(([k,v])=>[k,R.round2(Math.max(v*r.multiplier,v+(RATE_KEYS.has(k)?r.minRate:r.minFlat)))]))};
  }));return standardCatalog;}
  const TOMB_SET_BONUSES=[
    {count:2,kind:'percent',stats:['armor','magicResist'],value:2},
    {count:4,kind:'percent'},
    {count:6,kind:'percent',stats:['health','energy'],value:2},
    {count:7,kind:'points',stats:['damageReduction'],value:2}
  ];
  function tombSetBonuses(setId){
    const offense=setId==='wizard'?{stats:['innerPower'],value:4}
      :['paladin','warlock'].includes(setId)?{stats:['strength','innerPower'],value:2}
      :{stats:['strength'],value:4};
    return TOMB_SET_BONUSES.map(bonus=>bonus.count===4?{...bonus,...offense}:bonus);
  }
  let tombSetCatalog=null;
  function tombSetItems(){
    if(!tombSetCatalog){
      const rarity=RARITIES.find(r=>r.id==='Mythic');
      tombSetCatalog=root.RemnantGear.TOMB_SET_TEMPLATES.map(template=>({
        ...template,...rollAffixes(template.id,rarity),id:`gear-${template.id}-${rarity.id}`,
        templateId:template.id,rarity:rarity.id,price:Math.floor(template.price*rarity.multiplier)
      }));
    }
    return tombSetCatalog;
  }
  function catalogItem(id){
    const catalog=typeof id==='string'&&id.startsWith('gear-tomb-')?tombSetItems():standardItems();
    return catalog.find(item=>item.id===id);
  }
  function craftedItem(id){
    if(typeof id!=='string')return null;
    const match=/^(gear-[a-z0-9-]+)~craft-([1-9][0-9]{0,8})-([0-9a-f]{8})$/i.exec(id);if(!match)return null;
    const base=catalogItem(match[1]);if(!base||base.rarity==='Common')return null;
    const rarity=RARITIES.find(r=>r.id===base.rarity);
    return {...base,...rollAffixes(id,rarity),id,baseId:base.id,crafted:true,craftSerial:Number(match[2])};
  }
  function rollCraftedItem(profile,base,random=Math.random){
    const item=catalogItem(base?.id);
    if(!item||item.rarity==='Common')return item||null;
    const serial=Object.keys(profile.gearCounts||{}).reduce((highest,id)=>Math.max(highest,craftedItem(id)?.craftSerial||0),Math.max(0,Math.floor(Number(profile.craftSerial)||0)))+1;
    if(!Number.isSafeInteger(serial)||serial>999999999)return null;
    const value=Number(random());if(!Number.isFinite(value))return null;
    const seed=Math.floor(Math.max(0,Math.min(.999999999,value))*4294967296).toString(16).padStart(8,'0');
    return craftedItem(`${item.id}~craft-${serial}-${seed}`);
  }
  function inventoryFor(classId,profile){return R.CLASSES[classId]?[...standardItems(),...tombSetItems(),...Object.keys(profile?.gearCounts||{}).map(craftedItem).filter(Boolean)]:[];}
  function pruneEquipment(value){
    if(!value||typeof value!=='object'||Array.isArray(value))return value;
    if(!catalogIds)catalogIds=new Set([...standardItems(),...tombSetItems()].map(item=>item.id));
    const counts=Object.entries(value.gearCounts||{}),worn=Object.entries(value.equipment||{});
    const valid=id=>catalogIds.has(id)||!!craftedItem(id);
    const keptCounts=counts.filter(([id])=>valid(id)),keptWorn=worn.filter(([,id])=>valid(id));
    if(keptCounts.length===counts.length&&keptWorn.length===worn.length&&!Object.hasOwn(value,'soldEquipment'))return value;
    const cleaned={...value,gearCounts:Object.fromEntries(keptCounts),equipment:Object.fromEntries(keptWorn)};
    delete cleaned.soldEquipment;return cleaned;
  }
  function compatible(item,profile,slot=item.slot){return item.slot===slot&&item.classes.includes(profile.classId);}
  function quantity(profile,id){return Math.max(0,Math.floor(Number(profile.gearCounts?.[id])||0));}
  function ownedItems(profile){return inventoryFor(profile.classId,profile).filter(item=>quantity(profile,item.id)>0);}
  function equipReason(item,profile,slot=item?.slot){if(!item||!compatible(item,profile,slot))return 'Trang bị không phù hợp với class hoặc ô này.';if(!quantity(profile,item.id))return 'Trang bị không có trong túi.';if(profile.level<(item.requiredLevel||1))return `Cần cấp nhân vật ${item.requiredLevel}.`;return '';}
  function inventoryInSlot(profile,slot){return ownedItems(profile).filter(item=>compatible(item,profile,slot)).sort((a,b)=>Number(profile.equipment?.[slot]===b.id)-Number(profile.equipment?.[slot]===a.id)||RARITIES.findIndex(r=>r.id===b.rarity)-RARITIES.findIndex(r=>r.id===a.rarity));}
  function equippedItems(profile){return Object.entries(profile.equipment||{}).map(([slot,id])=>inventoryFor(profile.classId,profile).find(item=>item.id===id&&!equipReason(item,profile,slot))).filter(Boolean);}
const nodesFor=id=>R.CLASSES[id].skills;
const rankOf=(p,id)=>Math.min(5,Math.max(0,Math.floor(Number(p.ranks?.[id])||0)));
const spentPoints=p=>nodesFor(p.classId).reduce((sum,n)=>sum+rankOf(p,n.id),0);
const skillPoints=p=>Math.max(0,p.level-spentPoints(p));
const SKILL_RESET_COST=5000;
function resetSkillReason(p){if(p.testServer===true)return 'Server thử nghiệm đã học sẵn toàn bộ kỹ năng ở bậc tối đa.';if(!spentPoints(p))return 'Chưa có điểm kỹ năng đã cộng để hoàn lại.';if(!Number.isFinite(p.relz)||p.relz<SKILL_RESET_COST)return 'Cần 5,000 Relz để đặt lại kỹ năng.';return '';}
function resetSkills(p){if(resetSkillReason(p))return false;p.relz-=SKILL_RESET_COST;p.ranks={};p.loadout=[null,null,null,null];return true;}
const CLASS_CHANGE_COST=10000;
function classChanges(p){const n=Number(p.classChangeCount);return Number.isFinite(n)?Math.max(0,Math.min(Number.MAX_SAFE_INTEGER,Math.floor(n))):0;}
function classChangeCost(p){return classChanges(p)>0?CLASS_CHANGE_COST:0;}
function changeClassReason(p,classId){if(!Object.hasOwn(R.CLASSES,classId))return 'Hãy chọn class muốn chuyển sang.';if(classId===p.classId)return 'Bạn đang sử dụng class này.';if(classChangeCost(p)&&(!Number.isFinite(p.relz)||p.relz<CLASS_CHANGE_COST))return 'Cần 10,000 Relz để đổi class.';return '';}
function changeClass(p,classId){if(changeClassReason(p,classId))return false;const cost=classChangeCost(p);p.relz-=cost;p.classChangeCount=Math.min(Number.MAX_SAFE_INTEGER,classChanges(p)+1);p.classId=classId;p.equipment={};p.ranks=p.testServer===true?Object.fromEntries(nodesFor(classId).map(n=>[n.id,5])):{};p.loadout=[null,null,null,null];return true;}
function learnReason(p,node){if(!node)return 'Kỹ năng không thuộc class hiện tại.';if(rankOf(p,node.id)>=5)return 'Đã đạt bậc tối đa 5.';if(p.level<node.level)return `Cần cấp nhân vật ${node.level}.`;const missing=node.prereqs.filter(([id,r])=>rankOf(p,id)<r);if(missing.length)return 'Cần '+missing.map(([id,r])=>`${nodesFor(p.classId).find(n=>n.id===id).name} bậc ${r}`).join(', ')+'.';if(!skillPoints(p))return 'Không còn điểm kỹ năng.';return '';}
function learn(p,id){const node=nodesFor(p.classId).find(n=>n.id===id);if(learnReason(p,node))return false;p.ranks[id]=rankOf(p,id)+1;if(node.activation==='active'&&!p.loadout.includes(id)){const i=p.loadout.findIndex(x=>!x);if(i>=0)p.loadout[i]=id;}return true;}
function normalizeProgress(value){value=pruneEquipment(value);const p={...value,version:10,gender:value.gender==='female'?'female':'male',level:R.clampLevel(value.level),ranks:{},equipment:{},loadout:[null,null,null,null]};const desired=value.version===10?value.ranks||{}:{};
 p.classChangeCount=classChanges(value);
 if(p.testServer===true){p.level=R.MAX_LEVEL;p.xp=0;delete p.refundedSkills;}
 p.gearCounts={};for(const item of inventoryFor(p.classId,value)){const count=Math.max(0,Math.min(1e9,Math.floor(Number(value.gearCounts?.[item.id])||0)));if(count)p.gearCounts[item.id]=count;}
 if(Object.hasOwn(value,'craftSerial'))p.craftSerial=Math.max(0,Math.min(999999999,Math.floor(Number(value.craftSerial)||0)));
 p.inventoryVersion=1;
 p.xp=Math.max(0,Math.floor(Number(value.xp)||0));while(p.level<R.MAX_LEVEL&&p.xp>=R.xpRequired(p.level)){p.xp-=R.xpRequired(p.level);p.level++;}if(p.level===R.MAX_LEVEL)p.xp=0;
 if(p.testServer!==true&&value.version!==10&&(Object.keys(value.ranks||{}).length||(value.loadout||[]).some(Boolean)))p.refundedSkills=true;
 if(p.testServer===true)p.ranks=Object.fromEntries(nodesFor(p.classId).map(n=>[n.id,5]));else for(let pass=0;pass<5;pass++)for(const node of nodesFor(p.classId))if(rankOf(p,node.id)<Math.min(5,Math.floor(Number(desired[node.id])||0)))learn(p,node.id);
 if(p.testServer!==true&&value.version===10&&Object.entries(desired).some(([id,rank])=>rankOf(p,id)<Math.min(5,Math.max(0,Number(rank)||0))))p.refundedSkills=true;
 const seen=new Set();p.loadout=[0,1,2,3].map(i=>{const id=value.loadout?.[i];if(seen.has(id)||!rankOf(p,id)||!nodesFor(p.classId).some(n=>n.id===id&&n.activation==='active'))return null;seen.add(id);return id;});
 for(const [slot,id] of Object.entries(value.equipment||{})){const item=inventoryFor(p.classId,p).find(i=>i.id===id);if(item&&!equipReason(item,p,slot))p.equipment[slot]=id;}
 if(root.RemnantCompanions)root.RemnantCompanions.normalize(p);if(root.RemnantEconomy)root.RemnantEconomy.normalize(p);if(root.RemnantQuests)root.RemnantQuests.normalize(p);return p;
}
function sumStats(base,items){
 const flat={},percent={},points={},sets=new Map();
 for(const item of items){
  for(const [k,v] of Object.entries(item.primary))flat[k]=(flat[k]||0)+v;
  for(const a of item.affixes){const bucket=a.kind==='percent'?percent:points;bucket[a.stat]=(bucket[a.stat]||0)+a.value;}
  if(item.setId){
   if(!sets.has(item.setId))sets.set(item.setId,new Set());
   sets.get(item.setId).add(item.slot);
  }
 }
 for(const [setId,slots] of sets)for(const bonus of tombSetBonuses(setId)){
  if(slots.size<bonus.count)break;
  const bucket=bonus.kind==='percent'?percent:points;
  for(const stat of bonus.stats)bucket[stat]=(bucket[stat]||0)+bonus.value;
 }
 const result={...base};for(const key of new Set([...Object.keys(base),...Object.keys(flat),...Object.keys(points)])){if(typeof base[key]!=='number'&&!Object.hasOwn(flat,key)&&!Object.hasOwn(points,key))continue;result[key]=R.round2(((base[key]||0)+(flat[key]||0))*(1+(percent[key]||0)/100)+(points[key]||0));}
 result.health=Math.max(1,Math.floor(result.health));result.energy=Math.max(1,Math.floor(result.energy));result.critChance=Math.min(100,result.critChance);result.damageReduction=Math.min(95,result.damageReduction||0);result.omniVamp=result.omniVamp||0;return result;
}
function passiveFlags(p){const flags={};for(const node of nodesFor(p.classId)){const rank=rankOf(p,node.id);if(rank&&node.activation==='passive')Object.assign(flags,node.at(rank).passive||{});}return flags;}
function characterStats(p){const base=R.statsFor(p.classId,p.level);for(const node of nodesFor(p.classId)){const rank=rankOf(p,node.id);if(rank&&node.activation==='passive')for(const [key,value] of Object.entries(node.at(rank).bonus||{}))base[key]=(base[key]||0)+value;}
 const flags=passiveFlags(p),s=sumStats(base,equippedItems(p));return {...R.aliases(s),healingBonus:flags.healingBonus||0,passiveFlags:flags};}
function abilityFor(p,id,previewRank){const node=nodesFor(p.classId).find(n=>n.id===id);if(!node)return null;const rank=Math.max(1,previewRank??rankOf(p,id));return {...node,...node.at(rank),rank};}
const learnedSkills=p=>nodesFor(p.classId).filter(n=>n.activation==='active'&&rankOf(p,n.id)>0).map(n=>abilityFor(p,n.id));
function passiveDescription(skill,stats){const parts=[];if(skill.passive?.psychicGuard)parts.push(`Khi bị đánh trúng và có ${R.effectNameHTML({type:'psychicSword'},stats)} trong 1.5 m: nhận ${R.round2(skill.passive.psychicGuard*100)}% Giảm thương cho cả đòn đánh, rồi tiêu hao Tâm Kiếm. Tối đa 1 lần mỗi chu kỳ lượt bản thân; làm mới giới hạn ở đầu lượt. Không kích hoạt bởi sát thương theo thời gian.`);if(skill.passive?.deathblade)parts.push(`Nếu bản thân đứng đầu thứ tự hành động ở đầu trận, nhận ${R.effectNameHTML({type:'deathblade'},stats)} tăng ${R.round2(skill.passive.deathblade*100)}% sát thương cho lần tấn công đầu tiên. Tiêu hao khi tung đòn, kể cả bị né; áp dụng cả lần thi triển nhiều nhát/nhiều mục tiêu.`);if(skill.passive?.houndCrit)parts.push(`Khi Quỷ Cẩu do bản thân triệu hồi còn cùng tham chiến, tăng ${R.round2(skill.passive.houndCrit)} điểm % Tỉ lệ chí mạng.`);if(skill.passive?.darkArts)parts.push(`Mỗi kẻ địch còn sống mang ít nhất một bất lợi do bản thân gây ra cho 1 lớp ${R.effectNameHTML({type:'darkArts'},stats)}, mỗi lớp +${skill.passive.darkArts} Nội lực, tối đa 3 lớp. Mất lớp khi kẻ địch không còn bất lợi của bản thân.`);if(skill.passive?.woundedRecovery)parts.push(`Mỗi 25% Máu đã mất tăng ${R.round2(skill.passive.woundedRecovery*100)}% hồi Máu nhận vào từ mọi nguồn, tối đa ${R.round2(skill.passive.woundedRecovery*300)}%. Không tăng Khiên Ảo.`);if(skill.passive?.waterHarmony)parts.push(`Tiêu hao ${R.effectNameHTML({type:'waterMark'},stats)} nhận ${R.effectReference({type:'waterHarmony',turns:2,stacks:1,...skill.passive.waterHarmony},stats)}. Tối đa 2 lớp và một lớp cho mỗi đòn thường hoặc lần thi triển, làm mới thời lượng chung khi nhận lớp.`);if(skill.passive?.hookOpportunity)parts.push('Né thành công một đòn tấn công giảm 1 lượt hồi còn lại của Dây Móc Đạo Chích. Tối đa một lần mỗi chu kỳ lượt bản thân, làm mới giới hạn ở đầu lượt. Không hoàn Bonus Action hoặc Năng lượng.');if(skill.passive?.supportOutput)parts.push(`Tăng ${R.round2(skill.passive.supportOutput*100)}% lượng hồi Máu và giá trị ${R.effectNameHTML({type:'shield'},stats)} do kỹ năng của bản thân tạo ra cho mình hoặc đồng minh. Không tăng hồi từ thuốc, Hút máu toàn phần hoặc kỹ năng của người khác.`);if(skill.passive?.singleTargetVampMin)parts.push(`Đánh thường và kỹ năng đơn mục tiêu khi đánh trúng hồi tối thiểu ${skill.passive.singleTargetVampMin} Máu từ Hút máu toàn phần, cộng riêng lượng hồi Máu của kỹ năng nếu có.`);for(const [key,value] of Object.entries(skill.bonus||{}))parts.push(`Tăng ${RATE_KEYS.has(key)?value.toFixed(1)+' điểm %':value} ${labels[key]}.`);if(skill.passive?.endurance)parts.push(`Khi bị đánh trúng, nhận ${R.effectReference({type:'endurance',turns:2,power:skill.passive.endurance,stacks:1,maxStacks:skill.passive.enduranceMaxStacks||4},stats)}.`);if(skill.passive?.healingBonus)parts.push(`Lượng hồi Máu và Khiên Ảo nhận vào tăng ${(skill.passive.healingBonus*100).toFixed(1)}%.`);if(skill.passive?.trueOnHit){const amount=Math.max(1,Math.floor(R.effectiveStat(stats,'strength')*skill.passive.trueOnHit));parts.push(`Đánh thường và kỹ năng${skill.passive.trueOnHitSingle?' đơn mục tiêu':''} gây thêm ${R.skillBodyHTML?`<span class="skill-damage skill-damage-true">${amount} sát thương chuẩn</span>`:amount+' sát thương Chuẩn'} khi trúng.`);}return parts.map(x=>`<p>${x}</p>`).join('');}
const formatStat=(key,value)=>RATE_KEYS.has(key)?`${Math.max(0,value||0).toFixed(1)}%`:`${Math.max(1,Math.floor(value||0))}${key==='speed'?' m':''}`;
const affixText=a=>`+${a.kind==='percent'||RATE_KEYS.has(a.stat)?Number(a.value).toFixed(1):Math.max(1,Math.floor(a.value))}${a.kind==='percent'||RATE_KEYS.has(a.stat)?'%':''} ${labels[a.stat]}`;
function specialText(s){const e=CORE_EFFECTS[s.effect];return `${s.chance}% ${e.trigger==='receivedHit'?'khi bị đánh trúng':'khi đánh trúng'}: ${e.description}${E.details(e)?' '+E.details(e)+'.':''}${e.turns?` Hiệu lực ${e.turns} lượt.`:''}`;}
function coreStatus(id,source,options={}){return R.createTimedEffect(source,{...CORE_EFFECTS[id],...options,type:id});}
function effectDetails(type,effect,unit){const e={...effect,type:effect.type||type};if(type==='shield')e.amount=unit.shield||0;if(type==='iceArmor')e.reflectAmount=e.scale*R.effectiveStat(unit,'innerPower');return E.info(e);}
root.RemnantProgression={RARITIES,SLOTS,RATE_KEYS,labels,AFFIX_POOL,CORE_EFFECTS,standardItems,tombSetItems,tombSetBonuses,craftedItem,rollCraftedItem,pruneEquipment,inventoryFor,quantity,ownedItems,equipReason,compatible,inventoryInSlot,equippedItems,nodesFor,rankOf,spentPoints,skillPoints,SKILL_RESET_COST,resetSkillReason,resetSkills,CLASS_CHANGE_COST,classChangeCost,changeClassReason,changeClass,learnReason,learn,normalizeProgress,sumStats,characterStats,abilityFor,learnedSkills,passiveFlags,passiveDescription,formatStat,affixText,specialText,coreStatus,effectDetails};
})(globalThis);

;
/* economy.js */
(function(root){
'use strict';
const R=root.RemnantRules,I=root.RemnantItemArt,MAX_COUNT=1e9,MAX_RELZ=999999999999;
const ITEMS={heal:{id:'heal',name:'Tiểu hoàn đan',icon:'✚',color:'#c86d68',price:15,sell:7,type:'bonus',healing:{min:12,max:24}},energy:{id:'energy',name:'Tiểu linh lộ',icon:'✧',color:'#75b2dc',price:15,sell:7,type:'bonus',manaRestore:{min:6,max:12}}};
Object.assign(ITEMS,{
 'iron-heal':{id:'iron-heal',name:'Thiết Hoàn Đan',requiredLevel:10,icon:'✚',color:'#c86d68',price:40,sell:20,type:'bonus',healing:{min:18,max:36}},
 'iron-energy':{id:'iron-energy',name:'Thiết Linh Lộ',requiredLevel:10,icon:'✧',color:'#75b2dc',price:40,sell:20,type:'bonus',manaRestore:{min:9,max:18}},
 'copper-heal':{id:'copper-heal',name:'Đồng Hoàn Đan',requiredLevel:30,icon:'✚',color:'#c86d68',price:90,sell:45,type:'bonus',healing:{min:27,max:54}},
 'copper-energy':{id:'copper-energy',name:'Đồng Linh Lộ',requiredLevel:30,icon:'✧',color:'#75b2dc',price:90,sell:45,type:'bonus',manaRestore:{min:12,max:24}},
 'greater-heal':{id:'greater-heal',name:'Đại Hoàn Đan',requiredLevel:50,icon:'✚',color:'#c86d68',price:150,sell:75,type:'bonus',healing:{min:40,max:80}},
 'greater-energy':{id:'greater-energy',name:'Đại Linh Lộ',requiredLevel:50,icon:'✧',color:'#75b2dc',price:150,sell:75,type:'bonus',manaRestore:{min:19,max:38}}
});
const COACH_FARE=50,RECALL_ITEM={id:'recall-stone',name:'Đá Hồi Thành',rarity:'Common',price:50,sell:25};
const COMPANION_TOKEN={id:'companion-sigil',name:'Lệnh Bài Hiệu Triệu'};
function awardStarterToken(p){
 if(p.starterTokenGranted===true)return;
 p.companionTokens=Math.min(MAX_COUNT,integer(p.companionTokens)+1);
 p.starterTokenGranted=true;
}
function companionTokenDetails(){
 return `<div class="item-details">${detailHeading(COMPANION_TOKEN.name,I.consumable(COMPANION_TOKEN.id),'Vật phẩm tiêu thụ · Đồng Hành')}<p class="item-description">Dùng 1 lệnh bài để mở khóa một Đồng Hành tùy chọn. Nhận từ nhiệm vụ Chuẩn bị chiến đấu của Chính tuyến 1.</p></div>`;
}
function recallTarget(p){const coaches=root.RemnantWorld.COACHES;return coaches[p.recallCoachId]||coaches['coach-solgaard'];}
function recallUseReason(p){if(integer(p.recallStones)<1)return 'Đã hết Đá Hồi Thành.';const target=recallTarget(p);return root.RemnantWorld.zoneAccess(p,target.zoneId).reason;}
function coachTravelReason(p,fromId,toId){const W=root.RemnantWorld,from=W.COACHES[fromId],to=W.COACHES[toId];if(!from||!to)return 'Điểm dịch chuyển không hợp lệ.';if(fromId===toId)return 'Bạn đang ở địa điểm này.';const access=W.zoneAccess(p,to.zoneId);return !access.allowed?access.reason:integer(p.relz,0,MAX_RELZ)<COACH_FARE?'Cần 50 Relz để dịch chuyển.':'';}
function recallDetails(p){const target=recallTarget(p);return `<div class="item-details">${detailHeading(RECALL_ITEM.name,I.consumable(RECALL_ITEM.id),'Common · Vật phẩm tiêu thụ')}<div class="item-primary"><div><span>Điểm hồi thành</span><b>${R.escapeHTML(target.name)}</b></div></div><p class="item-description">Dịch chuyển tới điểm hồi thành đã chọn. Chỉ dùng ngoài chiến đấu; tiêu hao 1 viên, không tốn thêm Relz.</p></div>`;}
const KNOWLEDGE_SCROLLS=Object.freeze(Object.fromEntries([10,25,50,100].map((xp,i)=>{const tier=i+1,id='knowledge-scroll-'+tier;return [id,Object.freeze({id,tier,xp,name:'Cuộn Sách Tri Thức cấp '+tier,rarity:['Common','Uncommon','Rare','Epic'][i]})];})));
const SCROLL_DROP_RATES=Object.freeze({normal:Object.freeze([.15,.06,.02]),miniboss:Object.freeze([.15,.35,.20])});
function scrollDrops(members,random=Math.random){const counts={};for(const member of members){const foe=root.RemnantWorld.FOES[member.type||member.foeType||member.id];if(!foe||foe.rank==='boss')continue;const rates=SCROLL_DROP_RATES[foe.rank==='miniboss'?'miniboss':'normal'],roll=Number(random());if(!Number.isFinite(roll)||roll<0||roll>=1)continue;let threshold=0;const index=rates.findIndex(chance=>(threshold+=chance)>roll);if(index>=0){const id='knowledge-scroll-'+(index+1);counts[id]=(counts[id]||0)+1;}}return Object.entries(counts).map(([id,amount])=>({kind:'scroll',id,amount}));}
function addScrolls(p,id,amount){
 if(!Object.hasOwn(KNOWLEDGE_SCROLLS,id))return;
 p.knowledgeScrolls[id]=Math.min(MAX_COUNT,integer(p.knowledgeScrolls[id])+integer(amount));
}
function scrollDetails(id){const item=KNOWLEDGE_SCROLLS[id];if(!item)return '';const rarity=root.RemnantProgression.RARITIES.find(r=>r.id===item.rarity);return `<div class="item-details">${detailHeading(item.name,I.consumable(id),`${item.rarity} · Vật phẩm tiêu thụ`,rarity.color)}<div class="item-primary"><div><span>Kinh nghiệm Đồng Hành</span><b>+${item.xp} XP</b></div></div><p class="item-description">Dùng tại hồ sơ Đồng Hành. Mỗi lần sử dụng tiêu hao 1 cuộn.</p></div>`;}
const MATERIAL_PRICES={wood:1,sandal:1,stone:2,copper:4};
const COMBINE_COSTS=Object.freeze({1:5,2:10,3:15,4:20,5:30}),COMBINE_RECIPES=[];
for(const family of ['wood','sandal','stone','copper','hide','gem'])for(let tier=1;tier<=5;tier++)COMBINE_RECIPES.push({id:`industrial-${family}-${tier}`,input:tier===1?family:`industrial-${family}-${tier-1}`,output:`industrial-${family}-${tier}`,amount:3,cost:COMBINE_COSTS[tier]});
function combineReason(p,id){const recipe=COMBINE_RECIPES.find(r=>r.id===id);if(!recipe)return 'Không có công thức hợp thành này.';const bag=p.world?.materials||{};if(integer(bag[recipe.input])<recipe.amount)return 'Cần 3 nguyên liệu cùng loại và cùng cấp.';if(integer(bag[recipe.output])>=MAX_COUNT)return 'Nguyên liệu thành phẩm đã đạt số lượng tối đa.';if(integer(p.relz,0,MAX_RELZ)<recipe.cost)return 'Không đủ Relz.';return '';}
function combine(p,id){if(combineReason(p,id))return false;const r=COMBINE_RECIPES.find(r=>r.id===id),bag=p.world.materials;bag[r.input]=integer(bag[r.input])-r.amount;bag[r.output]=integer(bag[r.output])+1;p.relz=integer(p.relz,0,MAX_RELZ)-r.cost;return true;}
const CRAFT_MAX_CHANCE=65;
const CRAFT_RARITIES=['Common','Uncommon','Rare','Epic','Legendary'];
const CRAFT_LEVEL_GROUPS=[[5,10],[15,20],[25,30],[35,40],[45,50],[55,60],[65]],CRAFT_LEVELS=CRAFT_LEVEL_GROUPS.flat();
const CRAFT_COSTS={weapon:{levels:CRAFT_LEVELS,inputs:[{family:'wood',amount:3},{family:'stone',amount:3}]},helmet:{levels:CRAFT_LEVELS,inputs:[{family:'hide',amount:2},{family:'stone',amount:3}]},armor:{levels:CRAFT_LEVELS,inputs:[{family:'hide',amount:3},{family:'stone',amount:4}]},gloves:{levels:CRAFT_LEVELS,inputs:[{family:'hide',amount:3},{family:'wood',amount:2}]},boots:{levels:CRAFT_LEVELS,inputs:[{family:'hide',amount:3},{family:'wood',amount:2}]},ring:{levels:CRAFT_LEVELS,inputs:[{family:'gem',amount:4},{family:'stone',amount:1}]},necklace:{levels:CRAFT_LEVELS,inputs:[{family:'gem',amount:4},{family:'stone',amount:1}]}};
const HIGH_LEVEL_CRAFT_MATERIALS={wood:'sandal',stone:'copper'};
function equipmentMaterials(item){
 const inputs=CRAFT_COSTS[item?.slot]?.inputs||[];
 return item?.requiredLevel>=40
  ?inputs.map(input=>({...input,family:HIGH_LEVEL_CRAFT_MATERIALS[input.family]||input.family}))
  :inputs;
}
const craftRecipes=()=>root.RemnantProgression.standardItems().filter(i=>i.rarity==='Common'&&CRAFT_COSTS[i.slot]?.levels.includes(i.requiredLevel)).map(i=>({id:i.templateId,name:i.name,templateId:i.templateId,slot:i.slot,level:i.requiredLevel,classes:i.classes,inputs:equipmentMaterials(i),price:Math.floor(i.price*.75)}));
const weaponRecipes=()=>craftRecipes().filter(r=>r.slot==='weapon');
const DISASSEMBLY_TIERS={Common:1,Uncommon:2,Rare:3,Epic:4,Legendary:5};
function disassemblyMaterials(item){const tier=DISASSEMBLY_TIERS[item?.rarity];return tier?equipmentMaterials(item).map(input=>`industrial-${input.family}-${tier}`):[];}
function disassembleReason(p,id){const P=root.RemnantProgression,item=P.ownedItems(p).find(i=>i.id===id);if(!item)return 'Không có trang bị này trong túi.';if(item.rarity==='Mythic')return 'Chưa hỗ trợ phân giải trang bị Mythic.';const reserved=Number(Object.values(p.equipment||{}).includes(id));if(P.quantity(p,id)<=reserved)return 'Tháo trang bị trước khi phân giải.';const materials=disassemblyMaterials(item);if(!materials.length)return 'Chưa có công thức phân giải này.';if(materials.some(id=>integer(p.world?.materials?.[id])>=MAX_COUNT))return 'Nguyên liệu thành phẩm đã đạt số lượng tối đa.';return '';}
function disassemble(p,id,random=Math.random){if(disassembleReason(p,id))return null;const P=root.RemnantProgression,item=P.ownedItems(p).find(i=>i.id===id),choices=disassemblyMaterials(item),roll=Number(random());if(!Number.isFinite(roll))return null;const material=choices[Math.floor(Math.max(0,Math.min(.999999999,roll))*choices.length)],count=P.quantity(p,id);if(count===1)delete p.gearCounts[id];else p.gearCounts[id]=count-1;p.world||={};p.world.materials||={};p.world.materials[material]=integer(p.world.materials[material])+1;return {id:material,amount:1,name:root.RemnantWorld.MATERIALS[material].name};}
function craftChances(firstTier,secondTier){if(!Number.isInteger(firstTier)||!Number.isInteger(secondTier)||firstTier<1||firstTier>5||secondTier<1||secondTier>5)return [];const high=Math.max(firstTier,secondTier),low=Math.min(firstTier,secondTier);if(high===1)return [{rarity:'Common',chance:100}];const top=CRAFT_MAX_CHANCE*low/high,total=2**(high-1)-1,out=CRAFT_RARITIES.slice(0,high).map((rarity,i)=>({rarity,chance:i===high-1?top:Math.min(CRAFT_MAX_CHANCE,(100-top)*2**i/total)}));out[0].chance=100-out.slice(1).reduce((sum,r)=>sum+r.chance,0);return out;}
function craftReason(p,id,firstTier,secondTier){const recipe=craftRecipes().find(r=>r.id===id);if(!recipe)return 'Chưa có công thức chế tạo này.';if(!craftChances(firstTier,secondTier).length)return 'Chọn cấp nguyên liệu từ 1 đến 5.';const tiers=[firstTier,secondTier];if(recipe.inputs.some((input,i)=>integer(p.world?.materials?.[`industrial-${input.family}-${tiers[i]}`])<input.amount))return 'Không đủ nguyên liệu ở các cấp đã chọn.';if(integer(p.relz,0,MAX_RELZ)<recipe.price)return 'Không đủ Relz.';const P=root.RemnantProgression;if(craftChances(firstTier,secondTier).some(r=>P.quantity(p,`gear-${recipe.templateId}-${r.rarity}`)>=MAX_COUNT))return 'Trang bị thành phẩm đã đạt số lượng tối đa.';return '';}
function craft(p,id,firstTier,secondTier,random=Math.random){if(craftReason(p,id,firstTier,secondTier))return null;const recipe=craftRecipes().find(r=>r.id===id),chances=craftChances(firstTier,secondTier),roll=Number(random());if(!Number.isFinite(roll))return null;const value=Math.max(0,Math.min(.999999999,roll))*100;let threshold=0;const rarity=chances.find(r=>(threshold+=r.chance)>value)?.rarity||chances.at(-1).rarity,item=root.RemnantProgression.standardItems().find(i=>i.templateId===recipe.templateId&&i.rarity===rarity);if(!item)return null;const result=root.RemnantProgression.rollCraftedItem(p,item,random);if(!result)return null;const bag=p.world.materials,tiers=[firstTier,secondTier];recipe.inputs.forEach((input,i)=>{const id=`industrial-${input.family}-${tiers[i]}`;bag[id]=integer(bag[id])-input.amount;});p.relz=integer(p.relz,0,MAX_RELZ)-recipe.price;p.gearCounts||={};p.gearCounts[result.id]=integer(p.gearCounts[result.id])+1;if(result.crafted)p.craftSerial=result.craftSerial;return result;}
const MATERIAL_DROPS={silverlion:{zone:'mawles',id:'hide',min:3,max:5},monkey:{zone:'mawles',id:'hide',min:3,max:5},flowerchomper:{zone:'mawles',id:'gem',min:3,max:5},wolf:{zone:'irrowa',id:'hide'},crocodile:{zone:'taxorr',id:'hide'},bat:{zone:'taxorr',id:'hide'},bird:{zone:'bolspock',id:'hide'},shaman:{zone:'irrowa',id:'gem'},darktree:{zone:'taxorr',id:'gem'},darkSorcerer:{zone:'bolspock',id:'gem'},leopard:{zone:'frontier',id:'hide',min:2,max:4,chance:.75},greatBear:{zone:'frontier',id:'hide',min:2,max:5,chance:.8},bearCub:{zone:'frontier',id:'hide',min:2,max:5,chance:.8}};
function materialDrops(members,zoneId,random=Math.random){const counts={};for(const m of members){const rule=MATERIAL_DROPS[m.type];if(!rule||rule.zone!==zoneId||rule.chance!==undefined&&random()>=rule.chance)continue;counts[rule.id]=(counts[rule.id]||0)+R.rollInt(rule.min||1,rule.max||3,random);}return Object.entries(counts).map(([id,amount])=>({kind:'material',id,amount}));}
const integer=(n,fallback=0,max=MAX_COUNT)=>Number.isFinite(Number(n))?Math.min(max,Math.max(0,Math.floor(Number(n)))):fallback;
function normalize(p){p.relz=p.relz===undefined?100:integer(p.relz,0,MAX_RELZ);p.consumables=Object.fromEntries(Object.keys(ITEMS).map(id=>[id,integer(p.consumables?.[id])]));p.recallStones=integer(p.recallStones);p.companionTokens=integer(p.companionTokens);p.recallCoachId=root.RemnantWorld?.COACHES?.[p.recallCoachId]?p.recallCoachId:'coach-solgaard';p.knowledgeScrolls=Object.fromEntries(Object.keys(KNOWLEDGE_SCROLLS).map(id=>[id,integer(p.knowledgeScrolls?.[id])]));p.itemLoadout=Array.from({length:4},(_,i)=>ITEMS[p.itemLoadout?.[i]]?p.itemLoadout[i]:null);delete p.soldEquipment;if(!p.gearCounts||typeof p.gearCounts!=='object'||Array.isArray(p.gearCounts))p.gearCounts={};return p;}
const format=n=>integer(n,0,MAX_RELZ).toLocaleString('en-US');
function walletHTML(n,id=''){n=integer(n,0,MAX_RELZ);const digits=String(n).padStart(12,'0'),first=n?12-String(n).length:12;let muted='',active='';for(let i=0;i<12;i++){const chunk=(i&&i%3===0?',':'')+digits[i];if(i<first)muted+=chunk;else active+=chunk;}return `<span class="wallet-content" role="img" aria-label="Relz ${format(n)}"><svg class="coin-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#e7be58" stroke="#a7782e" stroke-width="1.5"/><circle cx="12" cy="12" r="7.5" fill="none" stroke="#fff0b4"/><path d="M9 17V7h3.5a3 3 0 0 1 0 6H9m3-1 4 5" fill="none" stroke="#80551f" stroke-width="2"/></svg><span class="wallet-label">Relz</span><strong ${id?`id="${id}"`:''} class="wallet-digits" aria-hidden="true"><span class="wallet-muted">${muted}</span><span>${active}</span></strong></span>`;}
function itemHTML(id){return ITEMS[id]?consumableDetails(id):'';}
function detailHeading(name,icon,meta,color='#ffffff',equipped=false){return `<div class="item-detail-heading"><span class="item-avatar large" style="--rarity:${color}">${icon}${equipped?'<i class="equipped-dot" aria-label="Đang trang bị"></i>':''}</span><div><span class="rarity-name" style="--rarity:${color}">${R.escapeHTML(name)}</span><p>${meta}</p></div></div>`;}
function gearHTML(item,{equipped=false,preview=false}={}){const P=root.RemnantProgression,slot=P.SLOTS.find(s=>s.id===item.slot),rarity=P.RARITIES.find(r=>r.id===item.rarity);return `<div class="item-details">${detailHeading(item.name,I.gear(item),`${item.rarity} · ${slot.name} · Lv.${item.requiredLevel||1}`,rarity.color,equipped)}<div class="item-class-rule">${item.classes.length===6?'Mọi class':item.classes.join(' / ')}</div><div class="item-primary">${Object.entries(item.primary).map(([key,value])=>`<div><span>${P.labels[key]}</span><b>+${P.formatStat(key,value)}</b></div>`).join('')}</div>${rarity.lines?`<div class="item-affixes"><span class="detail-label">CHỈ SỐ THÊM${preview?(item.setId?' NGẪU NHIÊN':''):` · ${item.affixes.length+Number(!!item.special)} DÒNG`}</span>${preview?`<p>${rarity.basicLines} chỉ số thêm</p>${rarity.specialLines?'<div class="item-special"><p>1 chỉ số đặc biệt thêm</p></div>':''}`:`${item.affixes.map(affix=>`<p>${P.affixText(affix)}</p>`).join('')}${item.special?`<div class="item-special"><b>✦ ${P.CORE_EFFECTS[item.special.effect].name}</b><p>${P.specialText(item.special)}</p></div>`:''}`}</div>`:'<p class="no-affixes">Không có dòng chỉ số thêm.</p>'}${item.setName?tombSetBonusesHTML(item):''}</div>`;}
function consumableDetails(id){const i=ITEMS[id];return `<div class="item-details">${detailHeading(i.name,avatar(id),`Common · Vật phẩm tiêu thụ · Bonus Action · Lv.${i.requiredLevel||1}`)}<div class="item-class-rule"><i class="resource-icon bonus-diamond"></i> Bản thân · Không tốn Năng lượng</div><div class="item-primary"><div><span>${i.healing?'Hồi phục':'Khôi phục'}</span><b>${i.healing?`${i.healing.min}–${i.healing.max} Máu`:`${i.manaRestore.min}–${i.manaRestore.max} Năng lượng`}</b></div></div><p class="item-description">Tiêu hao 1 vật phẩm khi xác nhận sử dụng.</p></div>`;}
function materialDetails(id,r){const recipe=COMBINE_RECIPES.find(x=>x.output===id),input=recipe&&root.RemnantWorld.MATERIALS[recipe.input];return `<div class="item-details">${detailHeading(r.name,I.material(id),`${r.rarity||'Common'} · Nguyên liệu${r.tier?' chế tạo · Cấp '+r.tier:''}`,root.RemnantProgression.RARITIES.find(x=>x.id===(r.rarity||'Common')).color)}<div class="item-class-rule">${recipe?`Hợp thành tại lò rèn Arch từ 3 ${R.escapeHTML(input.name)}.`:R.escapeHTML(r.description||'Thu thập khi thám hiểm.')}</div>${r.tier?`<p class="item-description">${r.tier<5?'Dùng 3 nguyên liệu này để hợp thành nguyên liệu cùng loại cấp '+(r.tier+1)+'.':'Đã đạt cấp hợp thành tối đa 5.'}</p>`:''}${MATERIAL_PRICES[id]?`<div class="item-primary"><div><span>Giá bán / đơn vị</span><b>${MATERIAL_PRICES[id]} Relz</b></div></div>`:''}</div>`;}

const gearSellPrice=item=>Math.floor(item.price/2);
const NORMAL_GEAR_DROP_CHANCE=.2;
const NORMAL_LOOT=[{rarity:'Common',weight:55},{rarity:'Uncommon',weight:30},{rarity:'Rare',weight:12},{rarity:'Epic',weight:3}];
const MINIBOSS_LOOT=[{rarity:'Uncommon',weight:50},{rarity:'Rare',weight:30},{rarity:'Epic',weight:15},{rarity:'Legendary',weight:5}];
const lootRoll=random=>Math.max(0,Math.min(.999999999,Number(random())||0));
function equipmentDropPool(level,rarity){const items=root.RemnantProgression.standardItems().filter(i=>i.rarity===rarity&&i.requiredLevel<=R.clampLevel(level)),highest=new Map(),family=i=>i.slot+':'+i.classes.join('|');for(const item of items)highest.set(family(item),Math.max(highest.get(family(item))||0,item.requiredLevel));return items.filter(i=>i.requiredLevel===highest.get(family(i)));}
const TOMB_RARITIES={silver:[['Common',58],['Uncommon',32],['Rare',10]],gold:[['Uncommon',52],['Rare',35],['Epic',13]],boss:MINIBOSS_LOOT.map(({rarity,weight})=>[rarity,weight])};
const TOMB_CHEST_CHANCES={silver:{gear:.32,scroll:.30,potion:.36,token:.42},gold:{gear:.45,craft:.34,potion:.42,scroll:.36,token:.48}};
const randomEntry=(values,random)=>values[Math.floor(lootRoll(random)*values.length)];
function tombGear(level,grade,count,random){
 return Array.from({length:count},()=>{
  const roll=lootRoll(random)*100;
  let cumulative=0;
  const [rarity]=TOMB_RARITIES[grade].find(([,weight])=>(cumulative+=weight)>roll);
  return {kind:'gear',id:randomEntry(equipmentDropPool(level,rarity),random).id,amount:1};
 });
}
function tombScrolls(count,min,max,random){return Array.from({length:count},()=>({kind:'scroll',id:'knowledge-scroll-'+R.rollInt(min,max,random),amount:1}));}
function tombTokens(amount){return {kind:'material',id:root.RemnantWorld.TOMB_TOKEN,amount};}
const TOMB_EXCHANGE_COSTS={
 weapon:[30,'copper',2],helmet:[22,'hide',1],armor:[30,'sandal',2],
 gloves:[18,'hide',1],boots:[18,'hide',1],ring:[12,'gem',1],necklace:[12,'gem',1]
};
const SIGNATURE_50_EXCHANGE_COSTS={
 weapon:[30,'copper',3],helmet:[22,'hide',2],armor:[30,'sandal',3],
 gloves:[18,'hide',2],boots:[18,'hide',2],ring:[12,'gem',2],necklace:[12,'gem',2]
};
function tombExchangeRequirements(item){
 if(!item?.setId)return [];
 const highTier=item.setTier===50,W=root.RemnantWorld;
 const [tokens,family,amount]=(highTier?SIGNATURE_50_EXCHANGE_COSTS:TOMB_EXCHANGE_COSTS)[item.slot];
 const costs=[{id:highTier?W.NIGHTMOON_TOKEN:W.TOMB_TOKEN,amount:tokens}];
 if(item.exchangeBase)costs.push({id:item.exchangeBase,amount:1,gear:true});
 costs.push({id:`industrial-${family}-5`,amount});
 return costs;
}
function exchangeSourcePieces(p,offer){
 const P=root.RemnantProgression;
 if(!offer?.exchangeBase)return [];
 const worn=new Set(Object.values(p.equipment||{}));
 return P.ownedItems(p).filter(item=>(item.baseId||item.id)===offer.exchangeBase&&P.quantity(p,item.id)>Number(worn.has(item.id)));
}
function tombExchangeReason(p,item,source){
 if(!item)return 'Chọn một trang bị để đổi.';
 if(root.RemnantProgression.quantity(p,item.id)>=MAX_COUNT)return 'Trang bị đã đạt số lượng tối đa trong Túi đồ.';
 if(tombExchangeRequirements(item).some(({id,amount,gear})=>!gear&&integer(p.world?.materials?.[id])<amount))return 'Chưa đủ nguyên liệu để đổi.';
 if(item.exchangeBase&&!source)return 'Cần trang bị trấn phái tương ứng trong Túi đồ. Hãy tháo món đang mặc trước khi đổi.';
 return '';
}
function exchangeTombGear(p,id,random=Math.random,sourceId=null){
 const P=root.RemnantProgression,offer=P.tombSetItems().find(item=>item.id===id);
 const sources=exchangeSourcePieces(p,offer);
 const source=sourceId?sources.find(item=>item.id===sourceId):sources[0];
 if(tombExchangeReason(p,offer,source))return null;
 const item=P.rollCraftedItem(p,offer,random);
 if(!item)return null;
 p.gearCounts||={};
 for(const {id,amount,gear} of tombExchangeRequirements(offer)){
  const bag=gear?p.gearCounts:p.world.materials,key=gear?source.id:id;
  const remaining=integer(bag[key])-amount;
  if(remaining)bag[key]=remaining;
  else delete bag[key];
 }
 p.gearCounts[item.id]=1;
 p.craftSerial=item.craftSerial;
 return item;
}
function tombSetBonusesHTML(item){
 const P=root.RemnantProgression;
 return `<div class="tomb-set-bonuses"><span class="detail-label">BỘ ${R.escapeHTML(item.setName.toLocaleUpperCase('vi'))}</span><ul>${P.tombSetBonuses(item.setId).map(bonus=>`<li><b>${bonus.count} món</b> +${bonus.value}% ${bonus.stats.map(stat=>P.labels[stat]).join(' và ')}</li>`).join('')}</ul></div>`;
}
function tombChestLoot(level,grade,random=Math.random){
 const gold=grade==='gold',roll=(min,max)=>R.rollInt(min,max,random),chest=gold?'gold':'silver';
 const relz=roll(...(gold?[210,360]:[65,135]));
 const categories=Object.entries(TOMB_CHEST_CHANCES[chest]);
 const selected=categories.filter(([,chance])=>lootRoll(random)<chance);
 if(!selected.length)selected.push(randomEntry(categories,random));
 const drops=selected.flatMap(([category])=>{
  if(category==='gear')return tombGear(level,chest,roll(1,gold?3:2),random);
  if(category==='scroll')return tombScrolls(roll(1,2),1,gold?3:2,random);
  if(category==='token')return [tombTokens(gold?roll(2,4):roll(1,2))];
  if(category==='potion'){
   const tier=Math.max(...Object.values(ITEMS).filter(i=>(i.requiredLevel||1)<=level).map(i=>i.requiredLevel||1));
   const potions=Object.values(ITEMS).filter(i=>(i.requiredLevel||1)===tier);
   return Array.from({length:gold?roll(2,3):roll(1,2)},()=>({kind:'item',id:randomEntry(potions,random).id,amount:1}));
  }
  const materials=Object.entries(root.RemnantWorld.MATERIALS).filter(([,item])=>item.tier>=1&&item.tier<=3);
  return Array.from({length:roll(1,3)},()=>({kind:'material',id:randomEntry(materials,random)[0],amount:1}));
 });
 return {relz,drops};
}
function tombBattleLoot(level,boss,random=Math.random){
 if(!boss)return [tombTokens(R.rollInt(1,2,random))];
 return [...tombGear(level,'boss',R.rollInt(1,3,random),random),
  ...tombScrolls(R.rollInt(2,3,random),2,4,random),tombTokens(R.rollInt(7,10,random))];
}
function grantLoot(p,drops,relz=0){
 p.relz=Math.min(MAX_RELZ,p.relz+relz);
 for(const {kind,id,amount} of drops){
  if(kind==='scroll')addScrolls(p,id,amount);
  else{
   const inventory=kind==='material'?p.world.materials:kind==='item'?p.consumables:p.gearCounts;
   inventory[id]=Math.min(MAX_COUNT,integer(inventory[id])+amount);
  }
 }
}
function lootHTML(drops){
 const P=root.RemnantProgression,M=root.RemnantWorld.MATERIALS,esc=R.escapeHTML,grouped=new Map();
 for(const drop of drops){
  const key=(drop.kind||'gear')+':'+drop.id,old=grouped.get(key);
  grouped.set(key,{...drop,amount:drop.amount+(old?.amount||0)});
 }
 return [...grouped.values()].map(({kind,id,amount})=>{
  const item=kind==='scroll'?KNOWLEDGE_SCROLLS[id]:kind==='material'?M[id]:kind==='item'?ITEMS[id]:P.standardItems().find(i=>i.id===id);
  if(!item)return '';
  const rarity=P.RARITIES.find(r=>r.id===(item.rarity||'Common'));
  const icon=kind==='scroll'||kind==='item'?I.consumable(id):kind==='material'?I.material(id):I.gear(item);
  const details=kind==='scroll'?scrollDetails(id):kind==='material'?materialDetails(id,item):kind==='item'?consumableDetails(id):gearHTML(item);
  return `<div class="battle-loot-item" data-loot-kind="${!kind||kind==='gear'?'equipment':kind}" data-loot-id="${id}" tabindex="0" data-tooltip-style="item" data-tooltip="${esc(item.name)}" data-tooltip-heading="${esc(item.name)}" data-tooltip-html="${esc(details)}"><span class="item-avatar" style="--rarity:${rarity.color}">${icon}</span><span style="color:${rarity.color}">${esc(item.name)}<small>${kind==='scroll'?item.rarity+' · +'+item.xp+' XP Đồng Hành':kind==='material'?'Nguyên liệu':kind==='item'?'Vật phẩm tiêu thụ':item.rarity+' · Lv.'+item.requiredLevel} · ×${amount}</small></span></div>`;
 }).join('');
}
function equipmentDrops(members,random=Math.random){const drops=[];for(const member of members){const foe=root.RemnantWorld.FOES[member.type];if(!foe)continue;const boss=foe.rank==='miniboss';if(!boss&&lootRoll(random)>=NORMAL_GEAR_DROP_CHANCE)continue;const count=boss?R.rollInt(2,4,random):1,level=boss?foe.bossLevel:member.level;for(let i=0;i<count;i++){const roll=lootRoll(random)*100;let threshold=0;const rarity=(boss?MINIBOSS_LOOT:NORMAL_LOOT).find(t=>(threshold+=t.weight)>roll).rarity,pool=equipmentDropPool(level,rarity),item=pool[Math.floor(lootRoll(random)*pool.length)];if(item)drops.push({id:item.id,amount:1});}}return drops;}
function minibossDrops(members,random=Math.random){return equipmentDrops(members.filter(m=>root.RemnantWorld.FOES[m.type]?.rank==='miniboss'),random);}
function minibossLootSummary(members){const f=members.map(m=>root.RemnantWorld.FOES[m.type]).find(f=>f?.rank==='miniboss');if(!f)return '';return `Miniboss bảo đảm rơi 2–4 trang bị Uncommon–Legendary, lấy bậc cao nhất của từng loại không vượt Lv${f.bossLevel}; có thể thuộc bất kỳ class nào. Quái hộ vệ có tỷ lệ rơi trang bị riêng như quái thường.`;}
function buy(p,id){normalize(p);if(id===RECALL_ITEM.id){if(p.relz<RECALL_ITEM.price||p.recallStones>=MAX_COUNT)return false;p.relz-=RECALL_ITEM.price;p.recallStones++;return true;}const i=ITEMS[id];if(!i||p.relz<i.price||p.consumables[id]>=MAX_COUNT)return false;p.relz-=i.price;p.consumables[id]++;return true;}
const SMITHS={
 arch:{name:'Thợ rèn Arch',zone:'Lò rèn Solgaard',min:1,max:35},
 mustafa:{name:'Thợ rèn Mustafa',zone:'Làng Arragona',min:40,max:65}
};
function smithStock(item,vendor){
 const smith=SMITHS[vendor];
 return smith&&item.rarity==='Common'&&item.requiredLevel>=smith.min&&item.requiredLevel<=smith.max;
}
function buyGear(p,id,vendor='arch'){normalize(p);const P=root.RemnantProgression,item=P.standardItems().find(i=>i.id===id&&smithStock(i,vendor));if(!item||p.relz<item.price||P.quantity(p,id)>=MAX_COUNT)return false;p.relz-=item.price;p.gearCounts[id]=P.quantity(p,id)+1;return true;}
function sell(p,key){normalize(p);const [kind,id]=key.split(':');let price=0;if(kind==='recall'&&id===RECALL_ITEM.id&&p.recallStones>0){p.recallStones--;price=RECALL_ITEM.sell;}else if(kind==='item'&&ITEMS[id]&&p.consumables[id]>0){p.consumables[id]--;price=ITEMS[id].sell;}else if(kind==='material'&&MATERIAL_PRICES[id]&&p.world?.materials?.[id]>0){p.world.materials[id]--;price=MATERIAL_PRICES[id];}else if(kind==='gear'){const P=root.RemnantProgression,item=P.ownedItems(p).find(i=>i.id===id),count=P.quantity(p,id),reserved=Number(Object.values(p.equipment||{}).includes(id));if(!item||count<=reserved)return false;if(count===1)delete p.gearCounts[id];else p.gearCounts[id]=count-1;price=gearSellPrice(item);}else return false;p.relz=Math.min(MAX_RELZ,p.relz+price);return true;}
function itemUseReason(p,id,level=p.level){const item=ITEMS[id];if(!item)return 'Vật phẩm không hợp lệ.';if(R.clampLevel(level)<(item.requiredLevel||1))return `Cần đạt cấp ${item.requiredLevel} để sử dụng.`;if(integer(p.consumables?.[id])<1)return 'Đã hết vật phẩm.';return '';}
function assign(p,slot,id){normalize(p);if(slot<0||slot>3||id!==null&&!!itemUseReason(p,id))return false;p.itemLoadout[slot]=id;return true;}
function ability(p,slot){const id=p.itemLoadout?.[slot],i=ITEMS[id];return i?{...i,id:`item-${slot}`,itemId:id,itemSlot:slot,activation:'item',kind:'self',range:0,cost:0,cd:0}:null;}
function consume(p,slot,level=p.level){normalize(p);const id=p.itemLoadout[slot];if(itemUseReason(p,id,level))return false;p.consumables[id]--;return true;}
const reward=members=>members.reduce((n,m)=>n+2+3*m.level,0);
function avatar(id){return I.consumable(id);}
function gearEntry(i,p){const P=root.RemnantProgression,equipped=Object.values(p.equipment||{}).includes(i.id);return {key:'gear:'+i.id,id:i.id,kind:'equipment',slot:i.slot,name:i.name,rarity:i.rarity,color:P.RARITIES.find(r=>r.id===i.rarity).color,icon:I.gear(i),html:gearHTML(i,{equipped}),count:P.quantity(p,i.id),price:gearSellPrice(i),equipped,requiredLevel:i.requiredLevel||1,classes:i.classes};}
function inventoryEntries(p){normalize(p);const P=root.RemnantProgression,out=P.ownedItems(p).map(i=>gearEntry(i,p));for(const i of Object.values(ITEMS))if(p.consumables[i.id])out.push({key:'item:'+i.id,id:i.id,kind:'consumable',name:i.name,icon:avatar(i.id),html:consumableDetails(i.id),count:p.consumables[i.id],price:i.sell,requiredLevel:i.requiredLevel||1,useReason:itemUseReason(p,i.id)});if(p.recallStones)out.push({key:'recall:'+RECALL_ITEM.id,id:RECALL_ITEM.id,kind:'consumable',recallStone:true,name:RECALL_ITEM.name,rarity:'Common',color:'#ffffff',icon:I.consumable(RECALL_ITEM.id),html:recallDetails(p),count:p.recallStones,price:RECALL_ITEM.sell});if(p.companionTokens)out.push({key:'token:'+COMPANION_TOKEN.id,id:COMPANION_TOKEN.id,kind:'consumable',companionToken:true,name:COMPANION_TOKEN.name,icon:I.consumable(COMPANION_TOKEN.id),html:companionTokenDetails(),count:p.companionTokens,price:0});for(const item of Object.values(KNOWLEDGE_SCROLLS))if(p.knowledgeScrolls[item.id])out.push({key:'scroll:'+item.id,id:item.id,kind:'consumable',knowledgeScroll:true,name:item.name,rarity:item.rarity,color:P.RARITIES.find(r=>r.id===item.rarity).color,icon:I.consumable(item.id),html:scrollDetails(item.id),count:p.knowledgeScrolls[item.id],price:0});for(const [id,r]of Object.entries(root.RemnantWorld.MATERIALS))if(p.world?.materials?.[id]>0)out.push({key:'material:'+id,id,kind:'material',name:r.name,icon:I.material(id),rarity:r.rarity||'Common',color:P.RARITIES.find(x=>x.id===(r.rarity||'Common')).color,html:materialDetails(id,r),count:p.world.materials[id],price:MATERIAL_PRICES[id]});for(const item of root.RemnantQuests.questItems(p))out.push({key:'quest:'+item.id,id:item.id,kind:'quest',name:item.name,icon:I.quest(item.id),count:item.amount,html:`<div class="item-details">${detailHeading(item.name,I.quest(item.id),'Vật phẩm nhiệm vụ')}<div class="item-primary"><div><span>Thu thập</span><b>${item.amount} / ${item.required}</b></div></div><p>${R.escapeHTML(item.description)}</p></div>`,blocked:true});return out;}
function createUI(bridge){let chosenSlot=0,bagGroup='all';const shopGroups={},$=s=>document.querySelector(s),esc=R.escapeHTML;
 function tip(i){return `tabindex="0" data-tooltip-style="item" data-tooltip="${esc(i.name)}" data-tooltip-heading="${esc(i.name)}" data-tooltip-html="${esc(i.html)}"`;}
 function inventory(){const p=normalize(bridge.profile()),P=root.RemnantProgression;$('#inventory-wallet').innerHTML=walletHTML(p.relz,'relz-balance');$('#item-loadout').innerHTML=p.itemLoadout.map((id,slot)=>`<button class="item-equip-slot ${slot===chosenSlot?'chosen-item-slot':''}" data-equip-item-slot="${slot}" aria-label="Ô vật phẩm ${slot+1}"><small>${slot+1}</small>${id?avatar(id):'<span>+</span>'}<b>${id?ITEMS[id].name:'Ô trống'}</b></button>`).join('');
 const groups=[['all','Tất cả'],['equipment','Trang bị'],['consumable','Vật phẩm tiêu thụ'],['material','Nguyên liệu'],['quest','Nhiệm vụ']];$('#inventory-filters').innerHTML=groups.map(([id,name])=>`<button data-bag-group="${id}" class="${bagGroup===id?'filter-active':''}" aria-pressed="${bagGroup===id}">${name}</button>`).join('');const list=inventoryEntries(p).filter(i=>bagGroup==='all'||i.kind===bagGroup);
 $('#inventory-grid').innerHTML=list.map(i=>`<div class="bag-item" data-bag-item="${i.key}" data-item-kind="${i.kind}"><span class="bag-avatar" style="--rarity:${i.color||'#b8a781'}" ${tip(i)}>${i.icon}${i.equipped?'<i class="equipped-dot" aria-label="Đang trang bị"></i>':''}<b class="bag-quantity" ${i.kind==='material'?`data-material="${i.id}"`:''}>${i.count}</b></span><strong style="color:${i.color||'#ede4ce'}">${esc(i.name)}</strong>${i.kind==='equipment'?`<small>Lv.${i.requiredLevel}${i.equipped?' · Đang mặc':''}</small>${i.classes.includes(p.classId)?`<button data-inspect-gear="${i.id}">Xem trang bị</button>`:''}`:i.recallStone?`<small>${esc(recallTarget(p).name)}</small><button data-use-recall ${(bridge.recallReason?.()||recallUseReason(p))?`disabled data-tooltip="${esc(bridge.recallReason?.()||recallUseReason(p))}"`:''}>Hồi Thành</button>`:i.companionToken?'<small>Mở khóa một Đồng Hành</small><button data-open-companions>Đồng Hành →</button>':i.knowledgeScroll?'<small>Dùng tại hồ sơ Đồng Hành</small><button data-open-companions>Đồng Hành →</button>':i.kind==='consumable'?`<small>Yêu cầu Lv.${i.requiredLevel}</small><button data-equip-consumable="${i.id}" ${i.useReason?`disabled data-tooltip="${esc(i.useReason)}" data-tooltip-heading="Yêu cầu sử dụng"`:""}>Gắn vào ô ${chosenSlot+1}</button>`:''}</div>`).join('')||'<p class="bag-empty">Chưa có vật phẩm trong nhóm này.</p>';
 $('#inventory-filters').querySelectorAll('[data-bag-group]').forEach(b=>b.onclick=()=>{bagGroup=b.dataset.bagGroup;inventory();});$('#item-loadout').querySelectorAll('[data-equip-item-slot]').forEach(b=>b.onclick=()=>{chosenSlot=Number(b.dataset.equipItemSlot);inventory();});$('#inventory-grid').querySelectorAll('[data-equip-consumable]').forEach(b=>b.onclick=()=>{if(assign(p,chosenSlot,b.dataset.equipConsumable)){bridge.changed();inventory();}});$('#inventory-grid').querySelectorAll('[data-inspect-gear]').forEach(b=>b.onclick=()=>bridge.openEquipment?.(b.dataset.inspectGear));$('#inventory-grid').querySelectorAll('[data-open-companions]').forEach(b=>b.onclick=()=>bridge.openCompanions?.());$('#inventory-grid').querySelectorAll('[data-use-recall]').forEach(b=>b.onclick=()=>{if(bridge.recallStone?.())inventory();});$('#clear-item-slot').onclick=()=>{assign(p,chosenSlot,null);bridge.changed();inventory();};}
 function shop(host,mode,onBack,onExit,vendor='harrington'){const p=normalize(bridge.profile()),P=root.RemnantProgression,smith=SMITHS[vendor],isSmith=!!smith,coach=root.RemnantWorld.COACHES[vendor];let entries=[];
 if(mode==='buy')entries=coach?[{key:RECALL_ITEM.id,name:RECALL_ITEM.name,price:RECALL_ITEM.price,icon:I.consumable(RECALL_ITEM.id),html:recallDetails(p),count:p.recallStones}]:isSmith?P.standardItems().filter(item=>smithStock(item,vendor)).map(i=>({...gearEntry(i,p),key:i.id,price:i.price})):Object.values(ITEMS).map(i=>({key:i.id,name:i.name,price:i.price,icon:avatar(i.id),html:consumableDetails(i.id),count:p.consumables[i.id],requiredLevel:i.requiredLevel||1}));else entries=inventoryEntries(p).filter(i=>i.kind!=='quest'&&i.price>0&&(!isSmith||i.kind==='equipment')).map(i=>({...i,blocked:i.kind==='quest'||i.kind==='equipment'&&i.equipped&&i.count<=1}));
 const merchant=coach?.name||smith?.name||(vendor===root.RemnantWorld.ISAAC.id?root.RemnantWorld.ISAAC.name:vendor==='tommo'?'Thần y Tommo':'Thầy thuốc Harrington');
 const group=shopGroups[vendor]||'all';if(isSmith&&group!=='all')entries=entries.filter(i=>i.slot===group);if(isSmith)entries.sort((a,b)=>P.SLOTS.findIndex(s=>s.id===a.slot)-P.SLOTS.findIndex(s=>s.id===b.slot)||a.requiredLevel-b.requiredLevel||a.name.localeCompare(b.name,'vi'));
 host.innerHTML=`<span class="eyebrow">${esc(merchant.toLocaleUpperCase('vi'))}</span><h2>${mode==='buy'?(coach?'Mua hàng':isSmith?'Mua trang bị':'Mua thuốc'):'Bán đồ'}</h2><div class="shop-wallet">${walletHTML(p.relz)}</div><p>${mode==='buy'?(coach?'Vật dụng dành cho những chuyến đi.':isSmith?'Trang bị Common · Chọn nhóm để xem danh sách.':'Thuốc dùng bằng Bonus Action. Gắn thuốc vào ô vật phẩm trong Túi đồ.'):'Giá bán mỗi đơn vị. Chỉ bán được số lượng chưa trang bị.'}</p>${coach?`<div class="shop-filters">${[['buy','Mua'],['sell','Bán']].map(([key,label])=>`<button data-coach-shop-mode="${key}" class="${mode===key?'filter-active':''}">${label}</button>`).join('')}</div>`:''}${isSmith?`<div class="shop-filters">${[{id:'all',name:'Tất cả'},...P.SLOTS].map(s=>`<button data-shop-group="${s.id}" class="${group===s.id?'filter-active':''}" aria-pressed="${group===s.id}">${s.name}</button>`).join('')}</div>`:''}<div class="shop-list">${entries.map(i=>`<div class="shop-entry"><span class="shop-avatar" style="--rarity:${i.color||'#b8a781'}" ${tip(i)}>${i.icon}</span><div><b style="color:${i.color||'#f0e4c5'}">${esc(i.name)}</b>${i.requiredLevel?`<small>Lv.${i.requiredLevel} · ${i.classes?(i.classes.length===6?'Mọi class':i.classes.join(' / ')):'Thuốc'}</small>`:''}<small>${format(i.price)} Relz · Có ${i.count}</small><button data-trade="${i.key}" ${i.blocked||mode==='buy'&&p.relz<i.price?'disabled':''}>${i.blocked?'Đang trang bị':mode==='buy'?'Mua 1':'Bán 1'}</button></div></div>`).join('')||'<p>Không có vật phẩm trong nhóm này.</p>'}</div><div class="world-dialog-actions"><button id="shop-back">← Quay lại</button><button id="shop-exit">Thoát</button></div>`;
 host.querySelectorAll('[data-coach-shop-mode]').forEach(b=>b.onclick=()=>shop(host,b.dataset.coachShopMode,onBack,onExit,vendor));host.querySelectorAll('[data-shop-group]').forEach(b=>b.onclick=()=>{shopGroups[vendor]=b.dataset.shopGroup;shop(host,mode,onBack,onExit,vendor);});host.querySelectorAll('[data-trade]').forEach(b=>b.onclick=()=>{if(mode==='buy'?(isSmith?buyGear(p,b.dataset.trade,vendor):buy(p,b.dataset.trade)):sell(p,b.dataset.trade)){bridge.changed();shop(host,mode,onBack,onExit,vendor);}});host.querySelector('#shop-back').onclick=onBack;host.querySelector('#shop-exit').onclick=onExit;
 }
 function tombExchange(host,onBack,onExit){
  const P=root.RemnantProgression,W=root.RemnantWorld,classes=Object.keys(R.CLASSES),tiers=[30,50];
  let tier=30,classId=bridge.profile().classId,selectedId=null,sourceId=null,notice='';
  const focusTab=()=>`[data-tomb-class="${classId}"]`;
  const focusTier=()=>`[data-tomb-tier="${tier}"]`;
  const focusItem=()=>`[data-tomb-gear="${selectedId}"]`;
  function clearSelection(){selectedId=null;sourceId=null;notice='';}
  function bindTabs(attribute,values,select){
   host.querySelectorAll(`[data-tomb-${attribute}]`).forEach(button=>{
    const index=values.findIndex(value=>String(value)===button.getAttribute(`data-tomb-${attribute}`));
    button.onclick=()=>select(values[index]);
    button.onkeydown=event=>{
     const next={ArrowLeft:values.at(index-1),ArrowRight:values[(index+1)%values.length],Home:values[0],End:values.at(-1)}[event.key];
     if(next===undefined)return;
     event.preventDefault();select(next);
    };
   });
  }
  function render(focus){
   const p=bridge.profile();
   const items=P.tombSetItems().filter(item=>item.setTier===tier&&item.classes.includes(classId));
   const selected=items.find(item=>item.id===selectedId),sources=exchangeSourcePieces(p,selected);
   const source=sources.find(item=>item.id===sourceId)||sources[0];
   sourceId=source?.id||null;
   const reason=tombExchangeReason(p,selected,source);
   const costs=tombExchangeRequirements(selected).map(({id,amount,gear})=>{
    const input=gear?(source||P.tombSetItems().find(item=>item.id===id)):W.MATERIALS[id];
    const owned=gear?sources.reduce((total,item)=>total+P.quantity(p,item.id)-Number(p.equipment?.[item.slot]===item.id),0):integer(p.world?.materials?.[id]);
    const art=gear?I.gear(input):I.material(id);
    const detail=gear?gearHTML(input,{preview:!source}):materialDetails(id,input);
    const label=gear?`${input.name} · Lv.${input.requiredLevel}`:input.name;
    return `<div class="tomb-exchange-cost" data-tomb-cost="${id}" data-sufficient="${owned>=amount}"><span class="tomb-exchange-icon" ${tip({name:input.name,html:detail})}>${art}</span><span>${esc(label)}<b aria-label="Có ${format(owned)}, cần ${amount}">${format(owned)} / ${amount}</b></span></div>`;
   }).join('');
   const sourcePicker=sources.length>1?`<label class="tomb-exchange-source">Món dùng để đổi
    <select id="tomb-exchange-source">${sources.map(item=>`<option value="${item.id}" ${item.id===sourceId?'selected':''}>${esc([...item.affixes.map(P.affixText),P.CORE_EFFECTS[item.special?.effect]?.name].filter(Boolean).join(' · '))}</option>`).join('')}</select>
   </label>`:'';
   host.innerHTML=`<span class="eyebrow">SỨ GIẢ TRẤN PHÁI</span><h2>Trao đổi trang bị trấn phái</h2>
    <div class="shop-filters tomb-exchange-tiers" role="tablist" aria-label="Nhóm cấp trang bị">${tiers.map(level=>`<button id="tomb-tier-${level}" class="${tier===level?'filter-active':''}" role="tab" aria-selected="${tier===level}" aria-controls="tomb-exchange-tier-panel" tabindex="${tier===level?0:-1}" data-tomb-tier="${level}">Lv${level}</button>`).join('')}</div>
    <div id="tomb-exchange-tier-panel" role="tabpanel" aria-labelledby="tomb-tier-${tier}">
     <div class="shop-filters tomb-exchange-tabs" role="tablist" aria-label="Class trang bị">${classes.map(id=>`<button id="tomb-class-${id}" class="${classId===id?'filter-active':''}" role="tab" aria-selected="${classId===id}" aria-controls="tomb-exchange-panel" tabindex="${classId===id?0:-1}" data-tomb-class="${id}">${id}</button>`).join('')}</div>
     <section id="tomb-exchange-panel" role="tabpanel" aria-labelledby="tomb-class-${classId}">
      <div class="tomb-exchange-grid">${items.map(item=>`<button class="tomb-exchange-piece" data-tomb-gear="${item.id}" aria-pressed="${item.id===selectedId}"><span class="tomb-exchange-icon">${I.gear(item)}</span><span><strong>${esc(item.name)}</strong><small>${P.SLOTS.find(slot=>slot.id===item.slot).name} · Lv.${item.requiredLevel}</small></span></button>`).join('')}</div>
      <div class="tomb-exchange-terms">
       ${selected?`<div class="tomb-exchange-heading"><h3>${esc(selected.name)}</h3><button id="tomb-exchange-details" ${tip({name:selected.name,html:gearHTML(selected,{preview:true})})}>Xem chỉ số</button></div><div class="tomb-exchange-costs" aria-label="Vật phẩm đang có và cần để đổi">${costs}</div>${sourcePicker}`:''}
       <div class="tomb-exchange-submit"><p role="status">${esc(notice||reason)}</p>${selected?`<button id="tomb-exchange-submit" class="primary" ${reason?'disabled':''}>Đổi trang bị</button>`:''}</div>
      </div>
     </section>
    </div>
    <div class="world-dialog-actions"><button id="tomb-exchange-back">← Quay lại</button><button id="tomb-exchange-exit">Thoát</button></div>`;
   bindTabs('tier',tiers,level=>{tier=level;clearSelection();render(focusTier());});
   bindTabs('class',classes,id=>{classId=id;clearSelection();render(focusTab());});
   host.querySelectorAll('[data-tomb-gear]').forEach(button=>button.onclick=()=>{
    clearSelection();selectedId=button.dataset.tombGear;render(focusItem());
   });
   const picker=host.querySelector('#tomb-exchange-source');
   if(picker)picker.onchange=()=>{sourceId=picker.value;notice='';render('#tomb-exchange-source');};
   const details=host.querySelector('#tomb-exchange-details');
   if(details)details.onclick=()=>root.RemnantUI.showTooltip(details,true);
   const submit=host.querySelector('#tomb-exchange-submit');
   if(submit)submit.onclick=()=>{
    const latest=bridge.profile(),item=exchangeTombGear(latest,selectedId,Math.random,sourceId);
    if(item){bridge.changed();notice=`Đã nhận ${item.name} Lv.${item.requiredLevel} trong Túi đồ.`;}
    else notice='Không thể đổi trang bị lúc này.';
    render(focusItem());
   };
   host.querySelector('#tomb-exchange-back').onclick=onBack;
   host.querySelector('#tomb-exchange-exit').onclick=onExit;
   host.querySelector(focus)?.focus();
  }
  render(focusTier());
 }
 function disassembly(host,onBack,onExit,vendor='arch'){
  const smith=SMITHS[vendor];
  const state={group:'all',selected:null,confirming:false,notice:'',result:null};
  function render(focus){const p=normalize(bridge.profile()),P=root.RemnantProgression,W=root.RemnantWorld,items=P.ownedItems(p).filter(i=>state.group==='all'||i.slot===state.group).sort((a,b)=>P.SLOTS.findIndex(s=>s.id===a.slot)-P.SLOTS.findIndex(s=>s.id===b.slot)||a.requiredLevel-b.requiredLevel||a.name.localeCompare(b.name,'vi')),item=items.find(i=>i.id===state.selected),reason=item?disassembleReason(p,item.id):'Chọn một trang bị trong túi.',outputs=item?disassemblyMaterials(item):[];
   host.innerHTML=`<div class="craft-heading"><div><span class="eyebrow">${esc((smith.name+' · '+smith.zone).toLocaleUpperCase('vi'))}</span><h2>Phân Giải Trang Bị</h2></div><div class="shop-wallet">${walletHTML(p.relz)}</div></div><p>Chọn trang bị để xem nguyên liệu có thể nhận. Mỗi món phân giải nhận ngẫu nhiên 1 nguyên liệu.</p><div class="shop-filters">${[{id:'all',name:'Tất cả'},...P.SLOTS].map(s=>`<button data-disassembly-group="${s.id}" class="${state.group===s.id?'filter-active':''}" aria-pressed="${state.group===s.id}">${s.name}</button>`).join('')}</div><div class="disassembly-layout"><div class="disassembly-list" aria-label="Trang bị trong túi">${items.map(i=>`<button class="inventory-item ${state.selected===i.id?'item-selected':''}" data-disassemble-item="${i.id}" aria-pressed="${state.selected===i.id}"><span class="item-avatar" style="--rarity:${P.RARITIES.find(r=>r.id===i.rarity).color}" ${tip({name:i.name,html:gearHTML(i)})}>${I.gear(i)}${Object.values(p.equipment||{}).includes(i.id)?'<i class="equipped-dot" aria-label="Đang trang bị"></i>':''}</span><span class="item-summary"><b class="rarity-name" style="--rarity:${P.RARITIES.find(r=>r.id===i.rarity).color}">${esc(i.name)}</b><small>${i.rarity} · Lv.${i.requiredLevel} · Có ${P.quantity(p,i.id)}</small></span></button>`).join('')||'<p class="bag-empty">Không có trang bị trong nhóm này.</p>'}</div><section class="disassembly-workbench" aria-label="Xem trước phân giải">${item?`<div class="disassembly-selected" ${tip({name:item.name,html:gearHTML(item)})}>${I.gear(item)}<div><h3 style="color:${P.RARITIES.find(r=>r.id===item.rarity).color}">${esc(item.name)}</h3><small>${item.rarity} · Lv.${item.requiredLevel}</small></div></div>${outputs.length?`<h3>Nhận ngẫu nhiên 1 nguyên liệu</h3><div class="disassembly-outputs">${outputs.map(id=>{const material=W.MATERIALS[id];return `<div ${tip({name:material.name,html:materialDetails(id,material)})}>${I.material(id)}<span>${esc(material.name)}</span><b>×1</b></div>`;}).join('')}</div>`:''}${reason?`<p class="disassembly-reason">${esc(reason)}</p>`:''}${state.confirming&&!reason?`<div class="disassembly-confirm" role="group" aria-label="Xác nhận phân giải"><p>Phân giải 1 <b>${esc(item.name)}</b>? Trang bị này sẽ bị tiêu hao.</p><div class="world-dialog-actions"><button id="cancel-disassembly">Hủy</button><button class="primary" id="confirm-disassembly">Xác nhận phân giải</button></div></div>`:`<button class="primary" id="disassemble-equipment" ${reason?'disabled':''}>Phân giải 1 trang bị</button>`}`:'<p>Chọn một trang bị bên trái để xem trước.</p>'}<p class="craft-notice" role="status" aria-live="polite">${esc(state.notice)}</p>${state.result?`<div class="disassembly-result" ${tip({name:state.result.name,html:materialDetails(state.result.id,W.MATERIALS[state.result.id])})}>${I.material(state.result.id)}<span>+1 ${esc(state.result.name)}</span></div>`:''}</section></div><div class="world-dialog-actions"><button id="disassembly-back">← Quay lại hội thoại</button><button id="disassembly-exit">Thoát</button></div>`;
   host.querySelectorAll('[data-disassembly-group]').forEach(b=>b.onclick=()=>{state.group=b.dataset.disassemblyGroup;state.selected=null;state.confirming=false;render(`[data-disassembly-group="${state.group}"]`);});host.querySelectorAll('[data-disassemble-item]').forEach(b=>b.onclick=()=>{state.selected=b.dataset.disassembleItem;state.confirming=false;state.notice='';state.result=null;render(`[data-disassemble-item="${state.selected}"]`);});host.querySelector('#disassemble-equipment')?.addEventListener('click',()=>{if(disassembleReason(p,state.selected))return;state.confirming=true;render('#confirm-disassembly');});host.querySelector('#cancel-disassembly')?.addEventListener('click',()=>{state.confirming=false;render('#disassemble-equipment');});host.querySelector('#confirm-disassembly')?.addEventListener('click',()=>{const result=disassemble(p,state.selected);state.confirming=false;if(result){state.result=result;state.notice='Đã phân giải trang bị. Nguyên liệu đã vào Túi đồ.';bridge.changed();if(!P.quantity(p,state.selected))state.selected=null;}else state.notice=disassembleReason(p,state.selected);render('#disassemble-equipment');});host.querySelector('#disassembly-back').onclick=onBack;host.querySelector('#disassembly-exit').onclick=onExit;if(focus)host.querySelector(focus)?.focus();
  }
  render();
 }
 function crafting(host,onBack,onExit,vendor='arch'){
  const smith=SMITHS[vendor];
  const state={tab:'combine',combineId:null,craftId:null,tiers:Object.fromEntries(Object.keys(root.RemnantWorld.MATERIAL_FAMILIES).map(family=>[family,1])),open:new Set(['weapon']),notice:'',result:null};
  function materialIcon(id){const m=root.RemnantWorld.MATERIALS[id],rarity=root.RemnantProgression.RARITIES.find(r=>r.id===(m.rarity||'Common'));return `<span class="craft-material-icon" style="--material-color:${rarity.color}" ${tip({name:m.name,html:materialDetails(id,m)})}>${I.material(id)}${m.tier?`<small>${m.tier}</small>`:''}</span>`;}
  function combinePanel(p){const W=root.RemnantWorld,bag=p.world?.materials||{},recipe=COMBINE_RECIPES.find(r=>r.id===state.combineId),reason=recipe?combineReason(p,recipe.id):'Chọn nguyên liệu để hợp thành.';return `<p>Chọn nguyên liệu để đặt 3 đơn vị cùng loại, cùng cấp vào lò. Hợp thành nhận 1 nguyên liệu cấp kế tiếp, tối đa cấp 5.</p><div class="craft-layout"><div class="craft-recipe-list" aria-label="Công thức hợp thành">${Object.keys(W.MATERIAL_FAMILIES).map(family=>`<section class="craft-family"><h3>${W.MATERIAL_FAMILIES[family]}</h3>${COMBINE_RECIPES.filter(r=>W.MATERIALS[r.output].family===family).map(r=>`<button class="craft-recipe ${state.combineId===r.id?'craft-selected':''}" data-combine-recipe="${r.id}" aria-pressed="${state.combineId===r.id}">${materialIcon(r.input)}<span><b>${esc(W.MATERIALS[r.input].name)}</b><small>Có ${integer(bag[r.input])} / Cần 3</small></span><span class="craft-recipe-arrow" aria-hidden="true">→ ${W.MATERIALS[r.output].tier}</span></button>`).join('')}</section>`).join('')}</div><section class="craft-workbench" aria-label="Lò hợp thành"><h3>${recipe?esc(W.MATERIALS[recipe.output].name):'Đặt nguyên liệu'}</h3><div class="craft-inputs">${[0,1,2].map(i=>`<div class="craft-input-slot ${recipe&&integer(bag[recipe.input])>=3?'craft-filled':''}" aria-label="Nguyên liệu ${i+1}${recipe?': '+esc(W.MATERIALS[recipe.input].name):': Trống'}">${recipe?materialIcon(recipe.input):'<span aria-hidden="true">+</span>'}</div>`).join('')}</div>${recipe?'<button class="craft-clear" id="craft-clear">× Bỏ nguyên liệu</button>':''}<div class="craft-flow-arrow" aria-hidden="true">↓</div><div class="craft-output">${recipe?`${materialIcon(recipe.output)}<b style="color:${root.RemnantProgression.RARITIES.find(r=>r.id===W.MATERIALS[recipe.output].rarity).color}">${esc(W.MATERIALS[recipe.output].name)}</b><small>Nhận 1 · Trong túi: ${integer(bag[recipe.output])}</small>`:'<span>Thành phẩm</span>'}</div><div class="craft-price" id="combine-price"><span aria-hidden="true">◉</span> ${recipe?format(recipe.cost):'—'} Relz</div><div class="craft-submit-wrap" tabindex="${reason?0:-1}" ${reason?`data-tooltip="${esc(reason)}"`:''}><button class="primary" id="combine-materials" ${reason?'disabled':''}>⚒ Hợp thành</button></div><p class="craft-notice" role="status">${esc(state.notice||(recipe&&reason?reason:''))}</p></section></div>`;}
  function equipmentPanel(p){
   const P=root.RemnantProgression,W=root.RemnantWorld,recipes=craftRecipes(),recipe=recipes.find(r=>r.id===state.craftId),tiers=recipe?.inputs.map(input=>state.tiers[input.family]),reason=recipe?craftReason(p,recipe.id,...tiers):'Chọn một công thức chế tạo.',items=recipe?P.standardItems().filter(i=>i.templateId===recipe.templateId):[];
   const menu=`<div class="craft-equipment-tree" role="navigation" aria-label="Nhóm công thức trang bị">${P.SLOTS.map(slot=>`<details data-craft-group="${slot.id}" ${state.open.has(slot.id)?'open':''}><summary><span aria-hidden="true">${slot.icon}</span> ${slot.name}<span class="craft-tree-toggle" aria-hidden="true">⌄</span></summary><div class="craft-tree-content">${recipes.filter(r=>r.slot===slot.id).map(r=>`<button class="craft-recipe ${state.craftId===r.id?'craft-selected':''}" data-equipment-recipe="${r.id}" aria-pressed="${state.craftId===r.id}"><span class="craft-tree-icon" aria-hidden="true">${I.gear(r)}</span><span><b>${esc(r.name)}</b><small>Lv.${r.level} · ${r.classes.length===6?'Mọi class':r.classes.join(' / ')}</small></span></button>`).join('')||'<p>Chưa có công thức.</p>'}</div></details>`).join('')}</div>`;
   if(!recipe)return `<p>Chế tạo trang bị Lv5–65. Hai nguyên liệu có thể khác cấp.</p><div class="craft-layout">${menu}<section class="craft-workbench"><div class="craft-empty"><span aria-hidden="true">⚒</span><h3>Vũ khí & trang bị</h3><p>Mở một nhóm bên trái và chọn công thức.</p></div></section></div>`;
   return `<p>Chế tạo trang bị Lv5–65. Hai nguyên liệu có thể khác cấp.</p><div class="craft-layout">${menu}<section class="craft-workbench craft-gear-workbench" aria-label="Lò chế tạo trang bị"><h3>${esc(recipe.name)}<small>${P.SLOTS.find(s=>s.id===recipe.slot).name} Lv.${recipe.level} · ${recipe.classes.length===6?'Mọi class':recipe.classes.join(' / ')}</small></h3>
    <div class="craft-tier-pickers">${recipe.inputs.map(input=>`<section aria-label="Cấp ${W.MATERIAL_FAMILIES[input.family]}"><b>${W.MATERIAL_FAMILIES[input.family]} ×${input.amount}</b><div role="group" aria-label="Chọn cấp ${W.MATERIAL_FAMILIES[input.family]}">${[1,2,3,4,5].map(tier=>{const id=`industrial-${input.family}-${tier}`,r=P.RARITIES.find(x=>x.id===CRAFT_RARITIES[tier-1]);return `<button data-craft-family="${input.family}" data-craft-tier="${tier}" aria-label="${W.MATERIAL_FAMILIES[input.family]} cấp ${tier}, có ${integer(p.world?.materials?.[id])}" aria-pressed="${state.tiers[input.family]===tier}" style="--tier-color:${r.color}"><b>${tier}</b><small>${integer(p.world?.materials?.[id])}</small></button>`;}).join('')}</div></section>`).join('')}</div>
    <div class="craft-selected-materials">${recipe.inputs.map(input=>{const id=`industrial-${input.family}-${state.tiers[input.family]}`;return `<div>${materialIcon(id)}<small>Có ${integer(p.world?.materials?.[id])} / Cần ${input.amount}</small></div>`;}).join('')}</div>
    <div class="craft-chances"><span class="detail-label">TỶ LỆ THÀNH PHẨM</span>${craftChances(...tiers).map(r=>{const i=items.find(i=>i.rarity===r.rarity),color=P.RARITIES.find(x=>x.id===r.rarity).color;return `<div data-craft-chance="${r.rarity}" style="--rarity:${color}"><span class="craft-chance-name" ${tip({name:i.name,html:gearHTML(i,{preview:true})})}><span class="craft-preview-art">${I.gear(i)}</span>${r.rarity}</span><b>${r.chance.toFixed(1)}%</b></div>`;}).join('')}</div>
    <div class="craft-price" id="craft-price"><span aria-hidden="true">◉</span> ${format(recipe.price)} Relz</div><div class="craft-submit-wrap" tabindex="${reason?0:-1}" ${reason?`data-tooltip="${esc(reason)}"`:''}><button class="primary" id="craft-equipment" ${reason?'disabled':''}>⚒ Chế tạo</button></div><p class="craft-notice" role="status">${esc(state.notice||reason)}</p>
    ${state.result?`<div class="craft-result" ${tip({name:state.result.name,html:gearHTML(state.result)})} style="--rarity:${P.RARITIES.find(r=>r.id===state.result.rarity).color}"><span class="craft-result-art" aria-hidden="true">${I.gear(state.result)}</span> ${esc(state.result.name)} · ${state.result.rarity}<small>Đã thêm vào Túi đồ</small></div>`:''}</section></div>`;
  }
  function render(focus){const p=normalize(bridge.profile());host.innerHTML=`<div class="craft-heading"><div><span class="eyebrow">${esc((smith.name+' · '+smith.zone).toLocaleUpperCase('vi'))}</span><h2>Chế tạo</h2></div><div id="craft-wallet" class="shop-wallet craft-wallet">${walletHTML(p.relz)}</div></div><div class="craft-folder-tabs" role="tablist" aria-label="Chức năng lò rèn">${[['combine','Hợp thành'],['equipment','Chế tạo']].map(([id,name])=>`<button id="craft-tab-${id}" role="tab" aria-selected="${state.tab===id}" aria-controls="craft-panel" tabindex="${state.tab===id?0:-1}" data-craft-tab="${id}"><span aria-hidden="true">▰</span> ${name}</button>`).join('')}</div><section id="craft-panel" class="craft-folder-panel" role="tabpanel" aria-labelledby="craft-tab-${state.tab}">${state.tab==='combine'?combinePanel(p):equipmentPanel(p)}</section><div class="world-dialog-actions"><button id="craft-back">← Quay lại hội thoại</button><button id="craft-exit">Thoát</button></div>`;
   host.querySelectorAll('[data-craft-tab]').forEach(b=>{b.onclick=()=>{state.tab=b.dataset.craftTab;state.notice='';render(`[data-craft-tab="${state.tab}"]`);};b.onkeydown=e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();state.tab=e.key==='Home'?'combine':e.key==='End'?'equipment':state.tab==='combine'?'equipment':'combine';state.notice='';render(`[data-craft-tab="${state.tab}"]`);};});
   host.querySelectorAll('[data-combine-recipe]').forEach(b=>b.onclick=()=>{state.combineId=b.dataset.combineRecipe;state.notice='';render(`[data-combine-recipe="${state.combineId}"]`);});
   const clear=host.querySelector('#craft-clear');if(clear)clear.onclick=()=>{state.combineId=null;state.notice='';render('[data-combine-recipe]');};
   const combineButton=host.querySelector('#combine-materials');if(combineButton)combineButton.onclick=()=>{if(!state.combineId)return;const recipe=COMBINE_RECIPES.find(r=>r.id===state.combineId),success=combine(p,recipe.id);if(success)bridge.changed();state.notice=success?`Đã nhận 1 ${root.RemnantWorld.MATERIALS[recipe.output].name}.`:combineReason(p,recipe.id);render(combineReason(p,recipe.id)?`[data-combine-recipe="${recipe.id}"]`:'#combine-materials');};
   host.querySelectorAll('[data-craft-group]').forEach(d=>d.ontoggle=()=>{if(d.open)state.open.add(d.dataset.craftGroup);else state.open.delete(d.dataset.craftGroup);});
   host.querySelectorAll('[data-equipment-recipe]').forEach(b=>b.onclick=()=>{state.craftId=b.dataset.equipmentRecipe;state.notice='';state.result=null;render(`[data-equipment-recipe="${state.craftId}"]`);});
   host.querySelectorAll('[data-craft-tier]').forEach(b=>b.onclick=()=>{state.tiers[b.dataset.craftFamily]=Number(b.dataset.craftTier);state.notice='';state.result=null;render(`[data-craft-family="${b.dataset.craftFamily}"][data-craft-tier="${b.dataset.craftTier}"]`);});
   const craftButton=host.querySelector('#craft-equipment');if(craftButton)craftButton.onclick=()=>{const recipe=craftRecipes().find(r=>r.id===state.craftId),tiers=recipe.inputs.map(input=>state.tiers[input.family]),item=craft(p,state.craftId,...tiers);if(item){bridge.changed();state.result=item;state.notice=`Chế tạo thành công ${item.name} · ${item.rarity}.`;}else state.notice=craftReason(p,state.craftId,...tiers);render(craftReason(p,state.craftId,...tiers)?`[data-equipment-recipe="${state.craftId}"]`:'#craft-equipment');};
   host.querySelector('#craft-back').onclick=onBack;host.querySelector('#craft-exit').onclick=onExit;if(focus)host.querySelector(focus)?.focus();
  }
  render();
 }
 return {inventory,shop,tombExchange,crafting,disassembly};}
root.RemnantEconomy={tombChestLoot,tombBattleLoot,tombExchangeRequirements,exchangeTombGear,grantLoot,lootHTML,COACH_FARE,RECALL_ITEM,COMPANION_TOKEN,awardStarterToken,companionTokenDetails,recallTarget,recallUseReason,coachTravelReason,recallDetails,KNOWLEDGE_SCROLLS,SCROLL_DROP_RATES,scrollDrops,addScrolls,scrollDetails,ITEMS,MATERIAL_PRICES,COMBINE_COSTS,COMBINE_RECIPES,combineReason,combine,CRAFT_RARITIES,CRAFT_LEVEL_GROUPS,CRAFT_COSTS,craftRecipes,weaponRecipes,DISASSEMBLY_TIERS,disassemblyMaterials,disassembleReason,disassemble,craftChances,craftReason,craft,MATERIAL_DROPS,materialDrops,materialDetails,MAX_RELZ,normalize,format,walletHTML,itemHTML,gearHTML,gearSellPrice,NORMAL_GEAR_DROP_CHANCE,NORMAL_LOOT,MINIBOSS_LOOT,equipmentDropPool,equipmentDrops,minibossDrops,minibossLootSummary,buy,buyGear,sell,itemUseReason,assign,ability,consume,reward,inventoryEntries,createUI};
})(globalThis);

;
/* combat.js */
(function(root){
'use strict';
const R=root.RemnantRules,E=root.RemnantEffects,P=root.RemnantProgression;
const companionGear=()=>root.RemnantCompanionGear;
const emit=(ctx,type,data)=>{syncCompanionPassives(ctx);ctx.emit?.(type,data);},log=(ctx,text)=>ctx.log?.(text),rand=ctx=>ctx.random||Math.random;
let effectOrder=0;
const actors=ctx=>typeof ctx.actors==='function'?ctx.actors():ctx.actors||[];
function syncCompanionPassives(ctx){const all=actors(ctx);for(const unit of all){if(!unit.buffs)continue;const active=unit.hp>0,flags=unit.passives||{};
 const set=(type,values)=>{if(!values){delete unit.buffs[type];return;}const old=unit.buffs[type];if(!old||Object.entries(values).some(([key,value])=>old[key]!==value))unit.buffs[type]=R.createTimedEffect(unit,{type,turns:1,permanent:true,...values});};
 const affected=active&&flags.darkArts?all.filter(target=>target.hp>0&&target.team!==unit.team&&Object.entries(target.statuses||{}).some(([type,e])=>e.sourceId===unit.id&&(e.permanent||e.turns>0)&&(E.DEFINITIONS[type]?.polarity||e.polarity)==='negative')).length:0;
 set('darkArts',affected?{amount:flags.darkArts,stacks:Math.min(3,affected),durationLabel:'Khi kẻ địch còn bất lợi do bản thân gây ra'}:null);
 const hound=active&&flags.houndCrit&&all.some(a=>a.hp>0&&a.summonerId===unit.id&&a.species==='soulHound');set('houndBond',hound?{amount:flags.houndCrit,stacks:1,displayCount:'∞',durationLabel:'Khi Quỷ Cẩu còn cùng tham chiến'}:null);
 const tiers=active&&flags.woundedRecovery?R.missingHealthTiers(unit):0;set('woundedRecovery',tiers?{power:flags.woundedRecovery*tiers,stacks:tiers,durationLabel:'Theo Máu hiện tại'}:null);
}}
function beginBattle(all,order,ctx={actors:all}){for(const unit of all)delete unit.buffs.deathblade;const first=order.find(a=>a.hp>0);if(first?.passives?.deathblade)applyEffect(first,first,{type:'deathblade',power:first.passives.deathblade,turns:1,permanent:true,displayCount:'∞',durationLabel:'Đến khi tấn công'},ctx);syncCompanionPassives(ctx);}
function releaseAttack(source,skill,ctx){if(skill.openingPower!==undefined)return skill;const buff=source.buffs?.deathblade,power=source.hp>0&&!(skill.id==='attack'&&source.statuses.disarm)&&R.damageTypeOf(skill)?buff?.power||0:0;if(power){delete source.buffs.deathblade;emit(ctx,'expire',{target:source,type:'deathblade',effect:buff});}return {...skill,openingPower:power};}
function makeActor(stats,extra={}){return {...stats,...extra,baseStats:{...stats},hp:extra.hp??stats.health,maxhp:stats.health,mana:extra.mana??stats.energy,maxMana:stats.energy,baseMove:stats.speed,move:stats.speed,maxMove:stats.speed,turnMoveBonus:0,shield:0,turnCount:0,action:true,bonus:true,statuses:{},buffs:{},passives:{...(stats.passiveFlags||{})},passiveCooldowns:{},cooldowns:{},equipmentItems:extra.equipmentItems||[]};}
function heal(unit,amount,ctx,visual={}){if(unit.hp<=0||unit.statuses.disease)return 0;const bonus=1+R.receivedHealingBonus(unit),chill=1-Math.min(1,(unit.statuses.chill?.power||0)+(unit.statuses.wounded?.power||0)+(unit.statuses.soulShock?.power||0)+(unit.statuses.mortalWound ? .4 : 0)+(unit.statuses.fangBlood?.healingPenalty||0)),n=Math.max(0,Math.min(unit.maxhp-unit.hp,Math.floor(amount*bonus*chill+1e-9)));unit.hp+=n;if(n){emit(ctx,'heal',{target:unit,amount:n,...visual,healer:visual.healer||visual.source||unit});root.RemnantCaster?.healed(unit,n,visual,ctx);}return n;}
function damage(unit,amount,{source=null,type='physical',critical=false,effect=null,strike=null,redirected=false}={},ctx){if(unit.hp<=0||amount<=0)return 0;if(!redirected)amount*=root.RemnantMartial?.protection(source,unit,ctx)??1;
 const n=Math.max(1,Math.floor(amount)),absorbed=Math.min(unit.shield,n);
 unit.shield-=absorbed;
 let remaining=absorbed;
 for(const [key,layer] of Object.entries(unit.buffs)){
  if(!key.startsWith('shield:')||!remaining)continue;
  const spent=Math.min(layer.amount,remaining);
  layer.amount-=spent;
  remaining-=spent;
  if(layer.amount===0)delete unit.buffs[key];
 }
 const shared=root.RemnantCompanions?.redirectDamage(unit,n-absorbed,{source,type,strike,redirected},ctx)||0;
 const actual=Math.min(unit.hp,n-absorbed-shared);unit.hp-=actual;if(actual||absorbed)emit(ctx,'damage',{source,target:unit,amount:actual,absorbed,type,critical,...(effect?{effect}:{})});root.RemnantMartial?.afterDamage(unit,source,actual,absorbed,ctx,effect);if(actual>0&&unit.statuses.soulBind){const bind=unit.statuses.soulBind,owner=actors(ctx).find(a=>a.id===bind.sourceId);if(owner?.hp>0)heal(owner,Math.max(bind.healingMin,owner.maxhp*bind.healingRatio),ctx,{source:unit,healer:owner,kind:'soulBind'});}if(unit.hp===0){companionGear()?.defeated(unit,actors(ctx),ctx);root.RemnantNPCSkills?.afterDeath(unit,ctx);}if(unit.hp===0)log(ctx,`${unit.name} đã bị hạ.`);return actual;}
function shield(source,target,amount,turns,ctx,{separate=false}={}){
 const n=Math.max(1,Math.floor(amount*(1+(target.passives.healingBonus||0))*(1-(target.statuses.soulShock?.power||0))*(target.statuses.mortalWound ? .6 : 1)+1e-9));
 target.shield+=n;
 const key=separate?`shield:${source.id}:${source.turnCount}`:'shield';
 const value=separate?(target.buffs[key]?.amount||0)+n:target.shield;
 target.buffs[key]=R.createTimedEffect(source,{type:'shield',turns,amount:value});
 emit(ctx,'shield',{target,amount:n});
 return n;
}
function applyEffect(source,target,spec,ctx,{roll=true}={}){if(target.hp<=0)return false;const e=R.effectPrepared(spec,source);if(root.RemnantMartial?.permitted(target,e)===false)return false;if(target.buffs.controlImmunity&&E.CONTROL_EFFECTS.has(e.type)){log(ctx,`${target.name} miễn ${e.name}.`);return false;}if(roll&&(e.polarity==='negative'||e.applicationChance!==undefined)&&!R.statusSucceeds({...e,chance:(e.applicationChance??e.chance??100)*(root.RemnantMartial?.resistance(target,e)??1)},rand(ctx))){log(ctx,`${target.name} không bị ${e.name}.`);return false;}
 if(e.type==='pull'){target.pendingKnockback={pull:true,fixedDistance:e.fixedDistance,meleeRange:e.meleeRange,sourceId:source.id,origin:e.origin||{x:source.x,y:source.y}};emit(ctx,'effect',{source,target,effect:e});return true;}
 if(e.type==='knockback'){target.pendingKnockback={distance:e.distance,sourceId:source.id,origin:e.origin||{x:source.x,y:source.y},collision:e.collision||null};emit(ctx,'effect',{source,target,effect:e});return true;}
 if(['stun','freeze','goldBind','fear'].includes(e.type)&&!target.statuses.stun&&!target.statuses.freeze&&!target.statuses.goldBind&&!target.statuses.fear)target.controlAction=target.action;if(['stun','freeze','goldBind','fear','paralysis','electricShock'].includes(e.type)&&!target.statuses.stun&&!target.statuses.freeze&&!target.statuses.goldBind&&!target.statuses.fear&&!target.statuses.paralysis&&!target.statuses.electricShock)target.controlBonus=target.bonus;
 const previous=target.statuses[e.storageKey||e.type];if(e.type==='lotusWeakness')e.stacks=Math.min(e.maxStacks||4,(previous?.stacks||0)+1);const spentMove=Math.max(0,target.maxMove-target.move),effect=R.createTimedEffect(source,e),group=e.polarity==='positive'?'buffs':'statuses';if(group==='statuses')effect.appliedOrder=++effectOrder;if(['root','entangle','stun','freeze','goldBind'].includes(e.type)&&target.maxMove>0)target.controlSpentMove=spentMove;target[group][e.storageKey||e.type]=effect;
 emit(ctx,'effect',{source,target,effect});root.RemnantMind?.applied(source,target,effect,previous,ctx);root.RemnantMartial?.successfulEffect(source,target,effect,ctx);
 if(e.statFlat?.speed||['nextMove','flourish','stormStride','trapHaste','chokingSmoke','fear','slow','root','entangle','stun','freeze','goldBind'].includes(e.type)){target.maxMove=R.effectiveStat(target,'speed');target.move=Math.max(0,target.maxMove-spentMove);}if(['stun','freeze','goldBind','fear'].includes(e.type)){target.action=false;target.bonus=false;}if(['paralysis','electricShock'].includes(e.type))target.bonus=false;
 return true;
}
function tickEffect(unit,e,ctx){if(e.healthRatio||e.type==='divineDot'){const amount=e.healthRatio?unit.maxhp*e.healthRatio*(e.type==='mutantPoison'?e.stacks:1)+(e.levelDamage?(unit.level||1):0):e.dotAmount;const source=actors(ctx).find(a=>a.id===e.sourceId)||e.sourceOffense||{strength:1,innerPower:1},part={[e.damageType]:amount*(1-(source.statuses?.weakness?.power||0))*(companionGear()?.afflictedMultiplier(source,unit)??1)},total=R.finalDamageRange({min:part,max:part},source,unit).min;damage(unit,total,{type:e.damageType,source,effect:e.type},ctx);log(ctx,`${unit.name} chịu ${total} sát thương ${e.name} ở đầu lượt.`);}}
function restoreEnergy(unit,amount,ctx){root.RemnantCaster?.syncEnergy(unit);const before=unit.mana;unit.mana=R.round2(Math.min(unit.maxMana,unit.mana+amount));const gained=R.round2(unit.mana-before);if(gained>0)emit(ctx,'energy',{target:unit,gained});return gained;}
function startTurn(actor,ctx){root.RemnantMind?.sync(ctx);syncCompanionPassives(ctx);
 for(const e of Object.values(actor.statuses))if(e.tickOn==='targetStart'&&actor.hp>0)tickEffect(actor,e,ctx);
 R.beginSourceTurn(actor,actors(ctx),{tick(unit,key,e){if(key==='regen'){const amount=R.rollInt(e.healing.min,e.healing.max,rand(ctx));heal(unit,amount,ctx,{source:actor,kind:'regen'});}}});
 root.RemnantMartial?.beginTurn(actor,ctx);companionGear()?.beginTurn(actor,ctx);actor.manaRegen=R.energyRegen(actor);actor.lastEnergyRegen=restoreEnergy(actor,actor.manaRegen,ctx);
 actor.controlSpentMove=0;actor.turnMoveBonus=0;const move=R.effectiveStat(actor,'speed');
 actor.maxMove=move;actor.move=move;if(actor.statuses.stun||actor.statuses.freeze||actor.statuses.goldBind||actor.statuses.fear)actor.controlAction=true;else delete actor.controlAction;if(actor.statuses.stun||actor.statuses.freeze||actor.statuses.goldBind||actor.statuses.fear||actor.statuses.paralysis||actor.statuses.electricShock)actor.controlBonus=true;else delete actor.controlBonus;actor.action=!(actor.statuses.stun||actor.statuses.freeze||actor.statuses.goldBind||actor.statuses.fear);actor.bonus=actor.action&&!actor.statuses.paralysis&&!actor.statuses.electricShock;
}
function endTurn(actor,ctx){R.endSourceTurn(actor,actors(ctx),{expire(unit,key,e){root.RemnantMartial?.expire(unit,key,e,ctx);if(key==='shield')unit.shield=Object.entries(unit.buffs).reduce((sum,[name,layer])=>sum+(name.startsWith('shield:')?layer.amount:0),0);
 else if(key.startsWith('shield:'))unit.shield=Math.max(0,unit.shield-e.amount);if(key==='endurance')unit.passiveCooldowns.endurance=R.createCooldown(unit.turnCount,2);emit(ctx,'expire',{target:unit,type:key,effect:e});}});root.RemnantMind?.sync(ctx);syncCompanionPassives(ctx);}
function addMirage(actor){const e=actor.buffs.mirage;if(e)e.stacks=Math.min(e.maxStacks||4,e.stacks+1);}
function afterReceived(source,target,actualByType,ctx,reaction){
 if(target.passives.endurance&&target.hp>0&&R.cooldownRemaining(target.passiveCooldowns.endurance,target.turnCount)===0){if(target.buffs.endurance){target.buffs.endurance.stacks=Math.min(target.buffs.endurance.maxStacks||4,target.buffs.endurance.stacks+1);emit(ctx,'effect',{source:target,target,effect:target.buffs.endurance});}else applyEffect(target,target,{type:'endurance',turns:2,power:target.passives.endurance,stacks:1,maxStacks:target.passives.enduranceMaxStacks||4},ctx);}
 if(reaction)return;
 if(source.hp>0&&target.buffs.iceArmor){const part={magic:R.effectiveStat(target,'innerPower')*target.buffs.iceArmor.scale},n=R.finalDamageRange({min:part,max:part},target,source).min;damage(source,n,{source:target,type:'magic',effect:'iceArmor'},ctx);}
 const actual=Object.values(actualByType).reduce((a,b)=>a+b,0);
 const armor=target.buffs.thunderArmor;if(source.hp>0&&armor&&rand(ctx)()*100<armor.chance){const part={magic:actual*armor.ratio+R.effectiveStat(target,'innerPower')*armor.scale},n=R.finalDamageRange({min:part,max:part},target,source).min;damage(source,n,{source:target,type:'magic',effect:'thunderArmor'},ctx);if(source.hp>0)applyEffect(target,source,{type:'knockback',distance:armor.distance},ctx,{roll:false});}
 const curse=source.statuses.sativaCurse;if(source.hp>0&&curse?.sourceId===target.id){const part={magic:(actual*curse.ratio+source.maxhp*curse.retaliationHealth+R.effectiveStat(target,'innerPower')*curse.retaliationPower)*(companionGear()?.afflictedMultiplier(target,source)??1)},n=R.finalDamageRange({min:part,max:part},target,source).min;damage(source,n,{source:target,type:'magic',effect:'sativaCurse'},ctx);}
 for(const item of target.equipmentItems)if(source.hp>0&&actual>0&&item.special?.effect==='reflect'&&rand(ctx)()*100<item.special.chance){for(const [type,value] of Object.entries(actualByType))if(value>0){const part={[type]:value*.15},n=R.finalDamageRange({min:part,max:part},target,source).min;damage(source,n,{source:target,type,effect:'reflect'},ctx);}}
 const counter=target.buffs.counter;if(source.hp>0&&target.hp>0&&counter&&Math.hypot(source.x-target.x,source.y-target.y)<=1.5&&rand(ctx)()*100<counter.chance){emit(ctx,'counter',{source:target,target:source});attack(target,source,target.basic,ctx,{reaction:true});}
}
function omniVamp(source,results,ctx,{single=false}={}){
 const hits=results.filter(result=>result.hit),actual=hits.reduce((sum,result)=>sum+result.hpDamage,0);
 const targets=[...new Set(hits.map(result=>result.target))],damaged=[...new Set(hits.filter(result=>result.hpDamage>0).map(result=>result.target))];
 const minimum=single&&hits.length?(source.passives?.singleTargetVampMin||0):0,amount=Math.max(minimum,actual*Math.max(0,R.effectiveStat(source,'omniVamp'))/100*(targets.length>=2 ? .33 : 1));
 if(source.hp>0&&amount>0)heal(source,amount,ctx,{source:damaged[0]||hits[0]?.target,sources:damaged.length?damaged:targets,healer:source,kind:'lifesteal'});
}
function skillDrain(source,skill,results,ctx){
 if(!skill.drain)return;
 const hits=results.filter(result=>result.hit),actual=hits.reduce((sum,result)=>sum+result.hpDamage,0);
 const amount=skill.drainMinPerTarget?hits.reduce((sum,result)=>sum+Math.max(result.hpDamage*skill.drain,skill.drainMin||0),0):hits.length?Math.max(actual*skill.drain,skill.drainMin||0):0;
 if(amount>0)heal(source,amount,ctx,{source:hits[0]?.target,sources:hits.map(result=>result.target),healer:source,kind:'drain'});
}
function gearHit(source,target,ctx){
 for(const item of source.equipmentItems){const s=item.special;if(!s||s.effect==='reflect'||rand(ctx)()*100>=s.chance)continue;if(s.effect==='energyRestore'){restoreEnergy(source,(source.maxMana-source.mana)*.1,ctx);}else if(target.hp>0)applyEffect(source,target,{...P.CORE_EFFECTS[s.effect],type:s.effect},ctx,{roll:false});}
}
function onDodge(source,target,ctx,reaction=false){root.RemnantMartial?.reactionDodge(source,target,ctx,reaction);root.RemnantMind?.dodge(target,ctx);companionGear()?.dodged(target,ctx);const mark=target.buffs.challenge;if(mark?.targetId===source.id)applyEffect(target,target,{type:'elation',turns:2,critBonus:mark.critBonus},ctx);if(target.passives.hookOpportunity&&target.passiveCooldowns.hookOpportunityTurn!==target.turnCount){target.passiveCooldowns.hookOpportunityTurn=target.turnCount;const cd=target.cooldowns['bruno-hook'];if(cd)cd.readyTurn=Math.max(target.turnCount,cd.readyTurn-1);}}
function attackEffects(source,target,skill,ctx,hit){for(const effect of [skill.status,skill.trapStatus,...(skill.statuses||[])])if(effect&&(hit||!R.effectRequiresHit(effect)))applyEffect(source,target,effect,ctx);}
function rollAttackDamage(range,type,source,target,ignore,crit,protection,ctx){
 if(type==='magic'){
  const rolled=R.rollInt(range.min.magic,range.max.magic,rand(ctx)),raw=range.min.magic===range.max.magic?range.min.magic:Math.max(range.min.magic>0?1:0,rolled),part={magic:raw};
  return R.finalDamageRange({min:part,max:part},source,target,ignore,crit,protection).min;
 }
 const resolved=R.finalDamageRange(range,source,target,ignore,crit,protection);return R.rollInt(resolved.min,resolved.max,rand(ctx));
}
function attack(source,target,skill,ctx,{reaction=false,deferLifesteal=false,deferReactions=false,castState={}}={}){
 if(root.RemnantMind?.protectedTarget(source,target))return {hit:false,damage:0,hpDamage:0,target,blocked:true};skill=root.RemnantMind?.prepare(source,target,skill)||skill;const single=!R.isArea(skill)&&skill.kind!=='trap';if((skill.id==='attack'||skill.comboAttack)&&source.statuses.disarm)return {hit:false,damage:0,hpDamage:0,target,blocked:true};if(source.hp<=0||target?.hp<=0)return {hit:false,damage:0,hpDamage:0};
 skill=root.RemnantPsychic?.release(source,skill,[target],ctx)||skill;if(skill.psychicInvalid)return {hit:false,damage:0,hpDamage:0,target,blocked:true};skill=root.RemnantMartial?.release(source,skill)||skill;skill=releaseAttack(source,R.damageSkillForTarget(skill,target),ctx);if(skill.executionCharge)skill={...skill,executionEligible:target.hp<target.maxhp*skill.executionCharge.threshold};const elation=single?source.buffs.elation:null;if(single&&elation)delete source.buffs.elation;const blessing=source.buffs.warriorBlessing,blessingDamage=blessing?Math.max(blessing.minimum,(target.maxhp-target.hp)*blessing.missingRatio):0;
 if(skill.guaranteedStatusBelow&&target.hp<target.maxhp*skill.guaranteedStatusBelow)skill={...skill,status:{...skill.status,chance:100}};const stalk=source.buffs.stalk;if(stalk)delete source.buffs.stalk;
 const half=n=>skill.madnessAttack&&n>0?Math.max(1,Math.floor(n*.5)):n;
 if(castState.soundColorEarned)skill={...skill,skipSoundColor:true};
 const initialIgnore=R.armorIgnore(source,skill),next=single?source.buffs.nextStrike:null,mult=R.attackMultiplier(source,skill,target);if(single&&next)delete source.buffs.nextStrike;if(single&&source.buffs.nextPierce)delete source.buffs.nextPierce;
 if(!skill.guaranteedHit&&rand(ctx)()>=R.hitChance(source,target)){addMirage(target);onDodge(source,target,ctx,reaction);root.RemnantMartial?.releaseEdict(source,target);emit(ctx,'miss',{target});log(ctx,`${target.name} né được ${skill.name||'đòn đánh'}.`);attackEffects(source,target,skill,ctx,false);return {hit:false,damage:0,hpDamage:0,target};}
 skill=root.RemnantNPCSkills?.prepareAttack(source,target,skill,ctx)||skill;skill=root.RemnantMartial?.hitPrep(source,target,skill,ctx)||skill;const ignore=Math.min(1,initialIgnore+(skill.npcPierceBonus||0)+(skill.procStatus?skill.ignoreArmor||0:0));const imprint=!!(source.passives.waterImprint||skill.waterImprint)&&(single||skill.waterMarkHits),consumedMark=skill.waterMarkBonus&&(castState.waterMarks||0)<(skill.waterMarkCap??Infinity)&&target.statuses.waterMark?.sourceId===source.id?target.statuses.waterMark:null;if(consumedMark)delete target.statuses.waterMark;
 const companionHit=root.RemnantCompanions?.hitState(source,target,skill);
 const strike={},deal=(n,meta)=>damage(target,n,{source,strike,...meta},ctx);
 const protection=attackProtection(target);root.RemnantPsychic?.guard(target,ctx);if(target.buffs.hide?.guardAvailable!==false&&target.buffs.hide){target.buffs.hide.guardAvailable=false;emit(ctx,'effect',{source:target,target,effect:target.buffs.hide});}
 const critical=!!root.RemnantMartial?.critical(source,target,skill)||(single&&rand(ctx)()*100<R.effectiveStat(source,'critChance')+(elation?.critBonus||0));root.RemnantMartial?.releaseEdict(source,target);
 const range=R.damageRange(skill,source,target);for(const edge of ['min','max'])for(const type of Object.keys(R.DAMAGE_TYPES))range[edge][type]*=mult;
 const type=R.damageTypeOf(skill),crit=critical?R.effectiveStat(source,'critDamage')/100:1,n=half(rollAttackDamage(range,type,source,target,ignore,crit,protection,ctx)),actualByType={physical:0,magic:0,true:0};
 let total=n,actual=deal(n,{type,critical});actualByType[type]+=actual;
 if(skill.secondary&&target.hp>0){const p={min:{[skill.secondary.type]:R.coefficient(skill.secondary.min,source)*mult},max:{[skill.secondary.type]:R.coefficient(skill.secondary.max,source)*mult}},m=half(rollAttackDamage(p,skill.secondary.type,source,target,0,crit,protection,ctx)),a=deal(m,{type:skill.secondary.type,critical});total+=m;actual+=a;actualByType[skill.secondary.type]+=a;}
 if(consumedMark){
  castState.waterMarks=(castState.waterMarks||0)+1;
  root.RemnantCompanions?.markShield(source,skill,ctx);
  if(target.hp>0){const range=waterMarkDamageRange(source,skill,mult),m=half(range.min.magic===range.max.magic?R.finalDamageRange(range,source,target,0,1,protection).min:rollAttackDamage(range,'magic',source,target,0,1,protection,ctx)),a=deal(m,{type:'magic',effect:'waterMark'});total+=m;actual+=a;actualByType.magic+=a;}
  if(source.passives.waterHarmony&&!castState.waterHarmony){castState.waterHarmony=true;const prev=source.buffs.waterHarmony;applyEffect(source,source,{type:'waterHarmony',turns:2,...source.passives.waterHarmony,stacks:Math.min(2,(prev?.stacks||0)+1)},ctx);}
  if(skill.waterMarkStun&&target.hp>0)applyEffect(source,target,{type:'stun',turns:1,chance:skill.waterMarkStun,requiresHit:true},ctx);
  const force=source.buffs.tidalForce;if(force?.turns>0){force.turns+=2;emit(ctx,'effect',{source,target:source,effect:force});}
  const remark=companionGear()?.flags(source)?.remark;
  if(remark&&target.hp>0&&rand(ctx)()*100<remark)applyEffect(source,target,{type:'waterMark',turns:2},ctx,{roll:false});
 }else if(imprint&&target.hp>0)applyEffect(source,target,{type:'waterMark',turns:2},ctx,{roll:false});
 if(stalk&&target.hp>0){const part={magic:target.maxhp*stalk.healthRatio*mult},m=half(R.finalDamageRange({min:part,max:part},source,target,0,crit,protection).min),a=deal(m,{type:'magic',critical,effect:'stalk'});total+=m;actual+=a;actualByType.magic+=a;}
 if(actual>0&&skill.executeThreshold&&target.hp>0&&target.hp<source.maxhp*skill.executeThreshold&&!['boss','miniboss'].includes(target.rank)){const m=half(target.hp),a=deal(m,{type:'true'});total+=m;actual+=a;actualByType.true+=a;log(ctx,`${source.name} kết liễu ${target.name}.`);}
 if(target.hp>0&&source.passives.trueOnHit&&(!source.passives.trueOnHitSingle||single)){const part={true:R.effectiveStat(source,'strength')*source.passives.trueOnHit*mult},m=half(R.finalDamageRange({min:part,max:part},source,target,0,1,protection).min),a=deal(m,{type:'true',effect:'trueOnHit'});total+=m;actual+=a;actualByType.true+=a;}
 if(target.hp>0&&single&&source.buffs.divineBlessing){const part={magic:source.buffs.divineBlessing.amount*mult},m=half(R.finalDamageRange({min:part,max:part},source,target,0,1,protection).min),a=deal(m,{type:'magic'});total+=m;actual+=a;actualByType.magic+=a;}
 if(blessing&&target.hp>0){const part={magic:blessingDamage*mult},m=half(R.finalDamageRange({min:part,max:part},source,target,0,1,protection).min),a=deal(m,{type:'magic',effect:'warriorBlessing'});total+=m;actual+=a;actualByType.magic+=a;}
 const electricDamage=root.RemnantCompanions?.electricChargeDamage(source,target)||0;
 if(electricDamage&&target.hp>0){
  const part={magic:electricDamage*mult},m=half(R.finalDamageRange({min:part,max:part},source,target,0,1,protection).min),a=deal(m,{type:'magic',effect:'electricCharge'});
  total+=m;actual+=a;actualByType.magic+=a;
 }
 const proc=companionGear()?.spellProc(source,target,skill,rand(ctx));
 if(proc){const part={magic:proc},amount=half(R.finalDamageRange({min:part,max:part},source,target,0,1,protection).min),done=deal(amount,{type:'magic',effect:'stormGloves'});total+=amount;actual+=done;actualByType.magic+=done;}
 if(total>0)companionGear()?.attackHit(source,castState,ctx);
 if(skill.appliesShotMark&&target.hp>0){const prev=target.statuses.shotMark,sources={...(prev?.sources||{})};sources[source.id]=Math.min(5,(sources[source.id]||0)+1);applyEffect(source,target,{type:'shotMark',turns:1,sources,stacks:Math.max(...Object.values(sources)),maxStacks:5,permanent:true},ctx,{roll:false});}
 const martialExtra=root.RemnantMartial?.extraDamage(source,target,skill,ctx)||0;total+=martialExtra;actual+=martialExtra;actualByType.true+=martialExtra;root.RemnantMartial?.onHit(source,target,skill,ctx);root.RemnantMind?.onHit(source,target,skill,ctx,castState);if(companionHit)root.RemnantCompanions.onHit(source,target,skill,companionHit,ctx);root.RemnantPsychic?.onHit(source,target,skill,ctx);addMirage(source);attackEffects(source,target,skill,ctx,true);if(R.damageTypeOf(skill))root.RemnantCompanions?.basicPassiveHit(source,target,ctx,castState,rand(ctx));if(source.hp>0)for(const buff of skill.onHitBuffs||[])applyEffect(source,source,buff,ctx);
 if(source.buffs.enchant&&target.hp>0)applyEffect(source,target,{type:'weakness',turns:source.buffs.enchant.debuffTurns||2,chance:source.buffs.enchant.procChance||45,power:.15},ctx);
 if(skill.grapple&&target.hp>0)applyEffect(source,target,{type:'pull',fixedDistance:1,meleeRange:.78},ctx,{roll:false});if(skill.hookCombo&&target.lastBrunoPull?.sourceId===source.id&&target.lastBrunoPull.turn===source.turnCount)source.move=Math.min(source.maxMove,source.move+skill.hookCombo.restoreMove);root.RemnantNPCSkills?.onHit(source,target,skill,ctx);gearHit(source,target,ctx);root.RemnantCompanions?.lifelineAfterHit(target,ctx);if(!deferLifesteal){const results=[{hit:true,hpDamage:actual,target}];omniVamp(source,results,ctx,{single});skillDrain(source,skill,results,ctx);}if(!deferReactions)afterReceived(source,target,actualByType,ctx,reaction);
 if(skill.resetCooldownOnKill&&target.hp===0)delete source.cooldowns[skill.id];
 return {hit:true,damage:total,hpDamage:actual,critical,target,actualByType};
}
function cleanse(target,count,ctx,allTypes=false){const allowed=new Set(['poison','bleed','burn','slow','root','silence','disease']),candidates=Object.entries(target.statuses).filter(([key,e])=>allTypes?(E.DEFINITIONS[key]?.polarity||e.polarity)==='negative':allowed.has(key)).sort((a,b)=>(a[1].appliedOrder||0)-(b[1].appliedOrder||0)),removed=candidates.slice(0,count);const spent=target.maxMove>0?Math.max(0,target.maxMove-target.move):(target.controlSpentMove||0);
 for(const [type,effect]of removed){delete target.statuses[type];emit(ctx,'cleanse',{target,type,effect});}
 if(removed.some(([type])=>['root','slow','entangle','stun','freeze','goldBind','fear','chokingSmoke'].includes(type))){target.maxMove=R.effectiveStat(target,'speed');target.move=Math.max(0,target.maxMove-spent);if(!target.statuses.root&&!target.statuses.entangle&&!target.statuses.stun&&!target.statuses.freeze&&!target.statuses.goldBind&&!target.statuses.fear)delete target.controlSpentMove;}
 if(removed.some(([type])=>['stun','freeze','goldBind','fear'].includes(type))&&!target.statuses.stun&&!target.statuses.freeze&&!target.statuses.goldBind&&!target.statuses.fear&&target.controlAction!==undefined){target.action=target.controlAction;delete target.controlAction;}if(removed.some(([type])=>['stun','freeze','goldBind','fear','paralysis','electricShock'].includes(type))&&!target.statuses.stun&&!target.statuses.freeze&&!target.statuses.goldBind&&!target.statuses.fear&&!target.statuses.paralysis&&!target.statuses.electricShock&&target.controlBonus!==undefined){target.bonus=target.controlBonus;delete target.controlBonus;}syncCompanionPassives(ctx);root.RemnantCaster?.syncEnergy(target);
}
function utility(source,skill,target,ctx){if(root.RemnantNPCSkills?.utility(source,skill,target,ctx))return true;if(root.RemnantMind?.utility(source,skill,ctx)===false||root.RemnantCompanions?.utility(source,skill,target,ctx)===false)return false;if(root.RemnantPsychic?.utility(source,skill,ctx)===false)return false;if(skill.tidalStep)applyEffect(source,source,{type:'tidalForce',turns:1,...skill.tidalStep},ctx);if(skill.revive){if(!R.targetAllowed(skill,source,target,Math.hypot(source.x-target.x,source.y-target.y)))return false;if(target.hp<=0){const point=revivePoint(source,target,ctx);if(!point)return false;Object.assign(target,point);target.hp=Math.max(1,Math.floor(target.maxhp*skill.revive+1e-9));emit(ctx,'revive',{source,target,amount:target.hp});return true;}applyEffect(source,target,{type:'lifeFlow',turns:skill.buffTurns,amount:skill.lifeFlow},ctx);return true;}if(skill.cleanse)cleanse(target,skill.cleanse,ctx,skill.cleanseAllTypes);if(skill.missingHeal)heal(target,R.missingHealAmount(skill,source,target),ctx,{source,kind:'heal'});else if(skill.healing){const r=R.healingRange(skill,source,target);heal(target,R.rollInt(r.min,r.max,rand(ctx)),ctx,{source,kind:'heal'});}else if(skill.healHP||skill.healFlat){const r=R.healingRange(skill,source);heal(target,R.rollInt(r.min,r.max,rand(ctx)),ctx,{source,kind:'heal'});}
 if(skill.manaRestore){const {min,max}=skill.manaRestore,scale=Number.isInteger(min)&&Number.isInteger(max)?1:100;restoreEnergy(source,R.rollInt(Math.round(min*scale),Math.round(max*scale),rand(ctx))/scale,ctx);}
 if(skill.regen)applyEffect(source,target,{type:'regen',turns:skill.regen.turns,healing:R.healingRange(skill.regen,source)},ctx);
 if(skill.shieldFlat||skill.shieldHealth||skill.shieldInnerPower)shield(source,target,R.shieldAmount(skill,source),skill.shieldTurns,ctx);
 for(const buff of skill.buffs||[])applyEffect(source,target,buff,ctx);
 if(skill.extraMove){const before=R.effectiveStat(source,'speed');source.turnMoveBonus=(source.turnMoveBonus||0)+skill.extraMove;source.maxMove=R.effectiveStat(source,'speed');source.move+=source.maxMove-before;}
 if(skill.manaGainRatio)restoreEnergy(source,R.effectiveStat(source,'energy')*skill.manaGainRatio,ctx);root.RemnantMartial?.utility(source,skill,target,ctx);
}
function areaHealingAmount(skill,target,source=target){if(skill.areaHealing?.healing){const r=R.healingRange(skill.areaHealing,source);return {min:r.min,max:r.max};}return Math.max(0,Math.floor((skill.areaHealing?.base||0)+Math.max(0,target.maxhp-target.hp)*(skill.areaHealing?.missingRatio||0)+1e-9));}
function areaHealingTargets(source,skill,point,ctx){const eligible=actors(ctx).filter(a=>a.team===source.team&&a.hp>0),targets=R.affected(skill,source,point,eligible);if(skill.areaHealing?.alwaysSelf&&source.hp>0&&!targets.includes(source))targets.push(source);return targets;}
function knockbackPath(origin,target,distance,{actors:all=[],terrainFree=()=>true,gap=.78}={}){const from={x:target.x,y:target.y},d=Math.hypot(target.x-origin.x,target.y-origin.y);let point=from,blocker=null;if(d<1e-6)return {from,point,blocker};const dx=(target.x-origin.x)/d,dy=(target.y-origin.y)/d;for(let n=0;n<distance-1e-9;){n=Math.min(distance,n+.1);const p={x:from.x+dx*n,y:from.y+dy*n};if(!terrainFree(p)||root.RemnantMind&&!root.RemnantMind.segmentAllowed(target,point,p,{actors:all}))break;blocker=all.find(a=>a!==target&&a.hp>0&&Math.hypot(a.x-p.x,a.y-p.y)<gap)||null;if(blocker)break;point=p;}return {from,point,blocker};}
function pullPath(origin,target,meleeRange=1.5,options={}){const d=Math.hypot(target.x-origin.x,target.y-origin.y);return knockbackPath({x:2*target.x-origin.x,y:2*target.y-origin.y},target,Math.max(0,d-meleeRange),options);}
function knockbackCollision(source,target,blocker,spec,ctx){if(!spec||!source||target.hp<=0||!blocker||blocker.hp<=0||blocker.team!==target.team||blocker.team===source.team)return false;const part={magic:R.effectiveStat(source,'innerPower')*spec.innerScale};for(const unit of [target,blocker]){applyEffect(source,unit,{type:'stun',turns:spec.stunTurns,chance:100},ctx,{roll:false});const n=R.finalDamageRange({min:part,max:part},source,unit).min;damage(unit,n,{source,type:'magic',effect:'stormCollision'},ctx);}emit(ctx,'collision',{source,target,blocker});return true;}
function volleyTargets(skill,targets){const unique=[...new Set(targets.filter(t=>t&&t.hp>0))].slice(0,skill.strikes?1:skill.maxTargets||targets.length);return (skill.projectiles||skill.strikes)&&unique.length?Array.from({length:skill.projectiles||skill.strikes},(_,i)=>unique[i%unique.length]):unique;}
function resolveCast(source,skill,targets,ctx,recipient=source){skill=root.RemnantPsychic?.release(source,skill,targets,ctx)||skill;if(skill.psychicInvalid)return {results:[],hits:0,damage:0,hpDamage:0,criticals:0};if(R.damageTypeOf(skill)){skill=root.RemnantMartial?.release(source,skill)||skill;skill=releaseAttack(source,skill,ctx);}if(skill.rangerTwin||skill.shardWaves)return root.RemnantCaster.resolveSequence(source,skill,targets,ctx);if(skill.returningBlade)return resolveReturningBlade(source,skill,targets,ctx);skill={...skill,castTargetCount:new Set(targets.filter(t=>t&&t.hp>0)).size};if(skill.projectiles||skill.strikes)targets=volleyTargets(skill,targets);const results=[],castState={},deferLifesteal=targets.length>1;if(R.damageTypeOf(skill)){for(const target of targets){
  if(source.hp<=0)break;
  const seal=skill.bloodSeal;
  const strike=seal&&results[0]?.hit&&target.hp<target.maxhp*seal.threshold?{...skill,strikePower:seal.bonus}:skill;
  results.push(attack(source,target,strike,ctx,{deferLifesteal,deferReactions:deferLifesteal,castState}));
 }}else if(skill.aura){for(const target of targets){if(source.hp<=0)break;if(target.hp<=0)continue;if(!R.effectRequiresHit(skill.aura)||rand(ctx)()<R.hitChance(source,target))applyEffect(source,target,skill.aura,ctx);else{addMirage(target);onDodge(source,target,ctx,false);root.RemnantMartial?.releaseEdict(source,target);emit(ctx,'miss',{target});log(ctx,`${target.name} né được ${skill.name}.`);}}}
 if(source.hp>0){if(skill.fullHitEnergy&&results.length===skill.strikes&&results.every(r=>r.hit)&&new Set(results.map(r=>r.target)).size===1)restoreEnergy(source,source.maxMana*skill.fullHitEnergy,ctx);if(skill.areaHealing)for(const ally of areaHealingTargets(source,skill,ctx.castPoint||recipient,ctx)){const amount=areaHealingAmount(skill,ally,source);heal(ally,typeof amount==='number'?amount:R.rollInt(amount.min,amount.max,rand(ctx)),ctx,{source,kind:skill.ownerId==='carlia'?'concerto':'healingRain'});}if(deferLifesteal)omniVamp(source,results,ctx,{single:!!skill.projectiles&&new Set(targets).size===1});if(skill.challenge&&targets[0]?.hp>0)applyEffect(source,source,{type:'challenge',...skill.challenge,targetId:targets[0].id,targetName:targets[0].name},ctx);utility(source,skill,recipient,ctx);if(skill.areaShield&&(!skill.areaShield.requiresHit||results.some(r=>r.hit))){const d=skill.areaShield,amount=R.shieldAmount({shieldFlat:d.flat,shieldInnerPower:d.innerPower},source);for(const ally of areaHealingTargets(source,skill,ctx.castPoint||recipient,ctx))shield(source,ally,amount,d.turns,ctx);}if(deferLifesteal)skillDrain(source,skill,results,ctx);if(skill.shieldPerHit){const hits=Math.min(skill.shieldHitCap||Infinity,results.filter(r=>r.hit).length);if(hits)shield(source,source,source.maxhp*skill.shieldPerHit*hits,2,ctx);}}
 root.RemnantMartial?.afterCast(source,skill,results,ctx);
 // Resolve multi-target healing from the complete hit set before retaliation, just as for a single hit.
 if(deferLifesteal)for(const result of results)if(result.hit)afterReceived(source,result.target,result.actualByType,ctx,false);
 if(skill.houndOrder&&results[0]?.hit)root.RemnantCompanions?.houndFollowUp(source,skill,results[0].target,ctx);
 return {results,hits:results.filter(r=>r.hit).length,damage:results.reduce((n,r)=>n+r.damage,0),hpDamage:results.reduce((n,r)=>n+r.hpDamage,0),criticals:results.filter(r=>r.critical).length};
}
function waterMarkDamage(source,skill,edge='min'){const bonus=skill.waterMarkBonus;return R.coefficient(bonus?.[edge]??bonus,source)*(1+(companionGear()?.flags(source)?.markPower||0));}
function waterMarkDamageRange(source,skill,mult){return {min:{magic:waterMarkDamage(source,skill)*mult},max:{magic:waterMarkDamage(source,skill,'max')*mult}};}
function revivePoint(source,target,ctx={}){if(!target||target.hp>0||target.summonerId||target.team!==source.team||source.hp<=0||target===source)return null;const free=p=>(ctx.terrainFree?.(p)!==false)&&!actors(ctx).some(a=>a!==target&&a.hp>0&&Math.hypot(a.x-p.x,a.y-p.y)<.78);const origin={x:target.x,y:target.y};if(free(origin))return origin;for(let r=.1;r<=4;r+=.1){const count=Math.max(16,Math.ceil(2*Math.PI*r/.1));for(let i=0;i<count;i++){const p={x:origin.x+r*Math.cos(i*Math.PI*2/count),y:origin.y+r*Math.sin(i*Math.PI*2/count)};if(free(p))return p;}}return null;}
function bladeTargets(source,skill,point,targets,ctx={}){const dx=point.x-source.x,dy=point.y-source.y,d=Math.hypot(dx,dy);if(d<1e-6)return [];let range=skill.range;for(let n=.025;n<=range;n+=.025)if(ctx.terrainFree?.({x:source.x+dx/d*n,y:source.y+dy/d*n})===false){range=Math.max(0,n-.025);break;}return R.affected({...skill,range},source,point,targets.filter(t=>t.hp>0));}
function bladePass(skill,element){return {...skill,returningBlade:false,element};}
// Share one hit ledger across both animated passes, so lifesteal and Harmony apply once per cast.
function returningBladeCast(source,skill,targets,ctx){
 const point=ctx.castPoint||targets[0],eligible=point?bladeTargets(source,skill,point,targets,ctx):[],results=[],castState={};let next=0,finished=null;
 return {
  strike(){if(finished||next>=2)return;const pass=bladePass(skill,next++===0?'water':'wind');for(const target of eligible){if(source.hp<=0)break;results.push(attack(source,target,pass,ctx,{deferLifesteal:true,deferReactions:true,castState}));}},
  finish(){if(finished)return finished;if(source.hp>0){omniVamp(source,results,ctx);skillDrain(source,skill,results,ctx);}for(const result of results)if(result.hit)afterReceived(source,result.target,result.actualByType,ctx,false);
   finished={results,hits:results.filter(r=>r.hit).length,damage:results.reduce((n,r)=>n+(r.damage||0),0),hpDamage:results.reduce((n,r)=>n+(r.hpDamage||0),0),criticals:results.filter(r=>r.critical).length};return finished;}
 };
}
function resolveReturningBlade(source,skill,targets,ctx){const cast=returningBladeCast(source,skill,targets,ctx);cast.strike();cast.strike();return cast.finish();}

function attackProtection(target){return (target.buffs?.hide&&target.buffs.hide.guardAvailable!==false?1-target.buffs.hide.firstHitReduction:1)*(root.RemnantPsychic?.guardMultiplier(target)??1);}
function previewVolley(source,targets,skill){
 if(skill.rangerTwin)return root.RemnantCaster.previewTwin(source,targets.find(t=>t?.hp>0),skill);
 skill={...skill,castTargetCount:new Set(targets.filter(t=>t&&t.hp>0)).size};
 const results=[],seen=new Set();
 for(const target of volleyTargets(skill,targets)){
  const next=results.length>0;
  const a=next?{...source,buffs:{...source.buffs,stalk:null}}:source;
  const b=seen.has(target)?{...target,buffs:{...target.buffs,psychicSword:null,...(target.buffs?.hide?{hide:{...target.buffs.hide,guardAvailable:false}}:{})}}:target;
  const estimate=previewAttack(a,b,skill);
  if(next&&skill.bloodSeal){
   const {threshold,bonus}=skill.bloodSeal,boosted=previewAttack(a,b,{...skill,strikePower:bonus});
   for(const edge of ['min','max']){
    const remaining=target.hp-Math.max(0,results[0][edge]-target.shield);
    if(remaining<target.maxhp*threshold)estimate[edge]=boosted[edge];
   }
  }
  results.push({target,...estimate});
  seen.add(target);
 }
 return {min:results.reduce((n,r)=>n+r.min,0),max:results.reduce((n,r)=>n+r.max,0),results};
}
function previewAttack(source,target,skill,ctx={}){skill=root.RemnantNPCSkills?.prepareAttack(source,target,skill,ctx,{preview:true})||skill;if(skill.shardWaves){const one=previewAttack(source,target,{...skill,shardWaves:0},ctx);return {min:one.min*skill.shardWaves,max:one.max*skill.shardWaves};}if(root.RemnantMind?.protectedTarget(source,target))return {min:0,max:0};skill=root.RemnantMind?.prepare(source,target,skill)||skill;skill=root.RemnantPsychic?.previewSkill(source,target,skill,ctx)||skill;if(skill.returningBlade){const out=previewAttack(source,target,bladePass(skill,'water'),ctx),statuses={...target.statuses};if(statuses.waterMark?.sourceId===source.id)delete statuses.waterMark;else statuses.waterMark={sourceId:source.id};const back=previewAttack({...source,buffs:{...source.buffs,stalk:null}},{...target,statuses},bladePass(skill,'wind'),ctx);return {min:out.min+back.min,max:out.max+back.max};}skill=R.damageSkillForTarget(skill,target);const range=R.projectedDamageRange(skill,source,target),primary=R.finalDamageRange(range,source,target,R.armorIgnore(source,skill),1,attackProtection(target)),mult=R.attackMultiplier(source,skill,target);const result={...primary};
 if(skill.secondary){const r={min:{[skill.secondary.type]:R.coefficient(skill.secondary.min,source)*mult},max:{[skill.secondary.type]:R.coefficient(skill.secondary.max,source)*mult}},extra=R.finalDamageRange(r,source,target,0,1,attackProtection(target));result.min+=extra.min;result.max+=extra.max;}
 const single=!R.isArea(skill)&&skill.kind!=='trap';for(const [type,raw] of [['true',!source.passives?.trueOnHitSingle||single?R.effectiveStat(source,'strength')*(source.passives?.trueOnHit||source.passiveFlags?.trueOnHit||0):0],['magic',single?source.buffs?.divineBlessing?.amount||0:0]])if(raw){const p={[type]:raw*mult},amount=R.finalDamageRange({min:p,max:p},source,target,0,1,attackProtection(target)).min;result.min+=amount;result.max+=amount;}
 if(source.buffs?.warriorBlessing){const b=source.buffs.warriorBlessing,p={magic:Math.max(b.minimum,(target.maxhp-target.hp)*b.missingRatio)*mult},n=R.finalDamageRange({min:p,max:p},source,target,0,1,attackProtection(target)).min;result.min+=n;result.max+=n;}
 if(source.buffs?.stalk){const p={magic:target.maxhp*source.buffs.stalk.healthRatio*mult},n=R.finalDamageRange({min:p,max:p},source,target,0,1,attackProtection(target)).min;result.min+=n;result.max+=n;}
 if(skill.waterMarkBonus&&target.statuses?.waterMark?.sourceId===source.id){const mark=R.finalDamageRange(waterMarkDamageRange(source,skill,mult),source,target,0,1,attackProtection(target));result.min+=mark.min;result.max+=mark.max;}
 const electricDamage=root.RemnantCompanions?.electricChargeDamage(source,target)||0;
 if(electricDamage){const p={magic:electricDamage*mult},n=R.finalDamageRange({min:p,max:p},source,target,0,1,attackProtection(target)).min;result.min+=n;result.max+=n;}
 return result;
}
function grapplePlan(source,point,{actors:all=[],terrainFree=()=>true,free=()=>true}={}){const distance=Math.hypot(point.x-source.x,point.y-source.y);if(distance>2.5+1e-9||distance<.05)return {valid:false,error:'Chọn điểm trong tầm 2.5 m.'};let landing={x:source.x,y:source.y};for(let d=.025;d<=distance+.025;d+=.025){const t=Math.min(d,distance)/distance,p={x:source.x+(point.x-source.x)*t,y:source.y+(point.y-source.y)*t};if(!terrainFree(p))return {valid:Math.hypot(landing.x-source.x,landing.y-source.y)>.05,point:landing};const hit=all.find(a=>a!==source&&a.hp>0&&Math.hypot(a.x-p.x,a.y-p.y)<.4);if(hit){if(hit.team===source.team)return {valid:false,error:'Đồng minh chặn đường dây móc.'};if(Math.hypot(hit.x-source.x,hit.y-source.y)>2.5+1e-9)return {valid:false,error:'Địch ngoài tầm 2.5 m.'};return {valid:true,point:{x:hit.x,y:hit.y},target:hit};}if(free(p))landing=p;}return {valid:Math.hypot(landing.x-source.x,landing.y-source.y)>.05,point:landing};}
function flankLanding(source,target,{free=()=>true,terrainFree=()=>true,actors:all=[]}={}){const d=Math.hypot(target.x-source.x,target.y-source.y);if(d<.01)return null;const point={x:target.x+(target.x-source.x)/d*.85,y:target.y+(target.y-source.y)/d*.85},travel=Math.hypot(point.x-source.x,point.y-source.y);if(travel>2.5||!free(point))return null;for(let t=0;t<=1;t+=.025){const p={x:source.x+(point.x-source.x)*t,y:source.y+(point.y-source.y)*t};if(!terrainFree(p)||all.some(a=>a!==source&&a!==target&&a.hp>0&&Math.hypot(a.x-p.x,a.y-p.y)<.78))return null;}return point;}
function skillCost(actor,skill){const active=skill.activation==='active'&&!['attack','move'].includes(skill.id),cost=(skill.cost||0)+(actor.buffs.arcaneMastery&&active?actor.buffs.arcaneMastery.extraCost||1:0);return R.round2(cost*(active?1+(actor.statuses.parasite?.power||0):1));}
root.RemnantCombat={afterReceived,omniVamp,cleanse,restoreEnergy,beginBattle,syncCompanionPassives,returningBladeCast,waterMarkDamage,revivePoint,bladeTargets,grapplePlan,flankLanding,makeActor,heal,damage,shield,applyEffect,startTurn,endTurn,attack,resolveCast,utility,previewAttack,previewVolley,volleyTargets,skillCost,areaHealingAmount,areaHealingTargets,knockbackPath,pullPath,knockbackCollision};
})(globalThis);

;
/* npc-skills.js */
(function(root){
'use strict';
const R=root.RemnantRules;
// Four icons per kit, starting with the basic attack.
const ART_GROUPS={wolf:['beasts',0],bat:['beasts',1],crocodile:['beasts',2],bird:['beasts',3],guard:['raiders',0],archer:['raiders',1],mage:['raiders',2],lumberjack:['raiders',3],darktree:['cursed',0],poisonSoldier:['cursed',1],darkSorcerer:['cursed',2],alpha:['lords',0],krokk:['lords',1],racule:['lords',2]};
Object.assign(ART_GROUPS,{frontierThief:['frontier',0],frontierInfantry:['frontier',1],frontierArcher:['frontier',2],leopard:['frontier',3],greatBear:['frontier',4],bearCub:['frontier',5]});
Object.assign(ART_GROUPS,{flowerchomper:['mawles',1],silverlion:['mawles',2],monkey:['mawles',3]});
Object.assign(ART_GROUPS,{venomCobra:['cave',0],caveApe:['cave',1],caveBear:['cave',2]});
Object.assign(ART_GROUPS,{venomSpider:['deepcave',0],venomScorpion:['deepcave',1]});
['shadowLeopard','blackWolf','mutantCrab','stormRaptor','greatScorpion','littleScorpion'].forEach((kind,row)=>{ART_GROUPS[kind]=['beastvale',row];});
const TOMB_KINDS=['tombDigger','tombMage','tombBrawler','tombThief','tattankhamun','tombMummy'];
TOMB_KINDS.forEach((kind,row)=>{ART_GROUPS[kind]=['tomb',row];});
const ART_SHEETS={"beasts": {"rows": 4, "width": 1261, "height": 1247, "aspect": 1.0112269446672013}, "raiders": {"rows": 4, "width": 1448, "height": 1086, "aspect": 1.3333333333333333}, "cursed": {"rows": 3, "width": 1448, "height": 1086, "aspect": 1.0}, "lords": {"rows": 3, "width": 1448, "height": 1086, "aspect": 1.0}};
ART_SHEETS.frontier={rows:6,width:1142,height:1377,aspect:1142*6/(1377*4)};
ART_SHEETS.mawles={rows:4,width:1024,height:1024,aspect:1};
ART_SHEETS.cave={rows:3,width:1024,height:768,aspect:1};
ART_SHEETS.deepcave={rows:2,width:768,height:384,aspect:1};
ART_SHEETS.beastvale={rows:6,width:768,height:1152,aspect:1};
ART_SHEETS.tomb={rows:6,width:768,height:1152,aspect:1};
function kindFor(actor){return actor.rank==='miniboss'?(actor.archetype||'alpha'):actor.species==='wolf'?'wolf':actor.archetype||actor.id;}
function kit(actor){
 const kind=kindFor(actor),[atlas,row]=ART_GROUPS[kind]||ART_GROUPS.guard;
 const {rows,aspect}=ART_SHEETS[atlas];
 return reviseKit(actor,buildKit(actor)).map((skill,index)=>({...skill,cost:(skill.cost||0)*5,art:{atlas,index:row*4+index,rows,aspect}}));
}
function buildKit(actor){
 const lv=actor.level||1,n=lv-1,kind=kindFor(actor),type=actor.damageType||'physical',attr=type==='magic'?'innerPower':'strength',scale=actor.damageScale||1;
 const hit=(id,name,icon,range,cost,cd,min,max,status,coefficient=1)=>({id:`npc-${kind}-${id}`,name,icon,activation:'active',kind:'enemy',type:'action',range,cost,cd,damageType:type,[type]:{min:{[attr]:coefficient*scale,base:(min+.2*n)*scale},max:{[attr]:coefficient*scale,base:(max+.2*n)*scale}},...(status?{status:{requiresHit:true,...status}}:{})});
 const buff=(id,name,icon,e)=>({id:`npc-${kind}-${id}`,name,icon,activation:'active',kind:'self',type:'bonus',range:0,cost:2,cd:3,buffs:[e]});
 const basic={id:'attack',name:kind==='wolf'||kind==='alpha'?'Cắn xé':'Đánh thường',icon:actor.icon||'⚔',activation:'active',type:'action',cost:0,cd:0,kind:'enemy',range:actor.range||1.5,damageType:type,[type]:{min:{[attr]:.85*scale},max:{[attr]:1.05*scale}}};
 const withFist=(skill,portion=.23)=>({...skill,physical:{min:{innerPower:portion*scale},max:{innerPower:(portion+.07)*scale}}});
 const shield=(id,name,flat,ratio,cost,cd)=>({id:`npc-${kind}-${id}`,name,icon:'◇',activation:'active',kind:'self',type:'bonus',range:0,cost,cd,
  shieldFlat:flat,shieldHealth:ratio,shieldTurns:2});
 if(kind==='shadowLeopard')return [{...basic,name:'Vệt Trảo Huyền'},
  {...hit('pounce','Vồ Qua Mành Lá','♞',3.8,5,4,4,9,{type:'slow',turns:1,chance:35,power:.22},1.06),teleportToTarget:true,leap:true},
  hit('rootclaw','Trảo Vướng Rễ','✦',1.5,4,3,3,8,{type:'slow',turns:2,chance:60,power:.32},1),
  {...buff('brush','Lẩn Dưới Tán Rậm','◇',{type:'evasionBuff',name:'Lẩn Dưới Tán Rậm',turns:2,amount:9}),cost:3,cd:4}];
 if(kind==='blackWolf')return [{...basic,name:'Nanh Đen'},
  {...hit('drain','Ngoạm Đoạt Máu','♞',1.5,4,3,4,9,null,1.04),drain:.3},
  hit('bleed','Liệt Nanh Xé Mạch','✦',1.5,4,4,3,7,{type:'bleed',turns:2,chance:60},.98),
  {...buff('howl','Tru Bóng Đêm','☽',{type:'preyStrike',name:'Tru Bóng Đêm',turns:2,power:.18}),cost:3,cd:4}];
 if(kind==='mutantCrab')return [{...basic,name:'Kìm Linh Triều'},
  hit('break','Cặp Kìm Nứt Mạch','◆',1.5,4,3,3,8,{type:'resistBreak',turns:2,chance:55,power:.18},1.02),
  shield('shell','Mai Ngọc Che Thân',36,.085,4,4),
  hit('repel','Húc Kìm Dập Sóng','◈',1.5,4,4,4,8,{type:'knockback',turns:0,chance:60,distance:1.15},.98)];
 if(kind==='stormRaptor')return [{...basic,name:'Vũ Điện Xạ'},
  {...hit('rain','Vũ Lôi Trút Bầy','✦',4,5,4,4,8,{type:'electricShock',turns:1,chance:45,power:.25},.86),kind:'area',radius:1.65},
  hit('bolt','Hắc Dực Dẫn Lôi','ϟ',4,4,3,5,9,{type:'electricShock',turns:1,chance:65,power:.25},1.02),
  {...buff('gale','Giang Cánh Gọi Gió','◇',{type:'evasionBuff',name:'Giang Cánh Gọi Gió',turns:2,amount:8}),cost:3,cd:4}];
 if(kind==='greatScorpion')return [{...basic,name:'Càng Đá Bổ'},
  {...hit('sweep','Phiến Càng Rẽ Đất','◉',2.6,5,3,7,14,{type:'knockback',turns:0,chance:45,distance:.85},.93),kind:'area',shape:'cone',angle:85*Math.PI/180},
  hit('repel','Tiêu Cọc Hất Văng','◆',1.5,4,3,9,15,{type:'knockback',turns:0,chance:70,distance:1.5},1.07),
  shield('carapace','Mai Hổ Phách',72,.065,5,5)];
 if(kind==='littleScorpion')return [{...basic,name:'Kẹp Hạt Non'},
  hit('sting','Hạt Châm Lá Chết','◆',1.5,3,2,3,6,{type:'poison',turns:2,chance:35},.9),
  hit('clamp','Kẹp Tắc Bước','✦',1.5,4,3,2,5,{type:'slow',turns:1,chance:40,power:.22},.88),
  buff('ward','Mai Non Đón Đòn','◇',{type:'armorWard',name:'Mai Non Đón Đòn',turns:2,power:.13})];
 if(kind==='tombDigger')return [{...basic,name:'Vung Xẻng'},
  hit('shovel','Bổ Xẻng','⚒',1.5,3,2,3,6,{type:'offBalance',turns:1,chance:45,power:.2}),
  hit('ram','Quật Cán Xẻng','✦',1.5,4,3,2,5,{type:'knockback',turns:0,chance:50,distance:1}),
  buff('brace','Trụ Chân','◇',{type:'armorWard',name:'Trụ Chân',turns:2,power:.15})];
 if(kind==='tombMage')return [{...basic,name:'Tia Cổ Tự'},
  hit('inscript','Ấn Cổ Văn','◈',4.5,3,2,3,6,{type:'resistBreak',turns:2,chance:45,power:.15}),
  {...hit('sand','Mưa Cát Cổ Mộ','✦',4,4,3,2,6,{type:'blind',turns:1,chance:35,power:.15},.9),kind:'area',radius:1.45},
  {...buff('ward','Phù Văn Hộ Thể','◇',{type:'npcStats',name:'Phù Văn Hộ Thể',turns:2,statPercent:{magicResist:.18}}),cost:3,cd:4}];
 if(kind==='tombBrawler')return [withFist({...basic,name:'Quyền Phù Văn'}),
  withFist(hit('fist','Hắc Quyền','✦',1.5,3,2,3,6,{type:'weakness',turns:1,chance:35,power:.15}),.26),
  withFist({...hit('smash','Chấn Quyền','◉',0,4,3,1,5,null,.79),kind:'self',radius:1.65},.18),
  buff('fury','Gồng Quyền','◇',{type:'preyStrike',turns:2,power:.13})];
 if(kind==='tombThief')return [{...basic,name:'Song Dao'},
  {...hit('ambush','Ẩn Bộ Đột Kích','◈',4,4,3,3,7,null,1.06),teleportToTarget:true},
  hit('cut','Lưỡi Dao Chớp','✦',1.5,3,2,3,5,{type:'bleed',turns:2,chance:40}),
  buff('smoke','Lẩn Trong Bụi','◇',{type:'evasionBuff',name:'Lẩn Trong Bụi',turns:2,amount:9})];
 if(kind==='tattankhamun')return [withFist({...basic,name:'Trượng Vương Mộ',status:{type:'disease',turns:2,chance:35,requiresHit:true}},.25),
  withFist(hit('bind','Băng Vải Đoạt Hồn','◈',4.8,4,3,2,6,{type:'pull',turns:0,chance:35,fixedDistance:2},.83),.14),
  withFist({...hit('wrath','Chấn Mộ','◉',0,5,4,4,8,{type:'stun',turns:1,chance:40},.93),kind:'self',radius:2.2},.21),
  {id:'npc-tattankhamun-summon',name:'Triệu Hồi Hộ Mộ',icon:'♟',kind:'self',activation:'active',type:'bonus',range:0,cost:4,cd:5,
   npcSummon:'tombMummy',description:'Triệu hồi một Xác Ướp Hộ Mộ yếu ở vị trí trống bên cạnh. Tối đa một tay sai còn sống.'}];
 if(kind==='tombMummy')return [{...basic,name:'Vuốt Vải Liệm'},
  hit('claw','Vuốt Mục Rữa','✦',1.5,3,2,1,3,{type:'disease',turns:1,chance:15},.85),
  hit('shove','Xô Ngã','◈',1.5,4,3,1,3,null,.94),buff('wrap','Quấn Băng','◇',{type:'armorWard',name:'Quấn Băng',turns:1,power:.1})];
 if(kind==='venomCobra')return [
  {...basic,name:'Độc Tiễn'},
  hit('fang','Nọc Xà Đâm Xuyên','◈',4.8,3,2,4,7,{type:'poison',turns:2,chance:40},1),
  {...hit('cloud','Độc Vụ Thủy Động','◉',4,5,4,3,6,{type:'resistBreak',turns:2,chance:30,power:.15},.87),kind:'area',radius:1.4},
  {...buff('coil','Xà Hành','◎',{type:'evasionBuff',name:'Xà Hành',turns:2,amount:8}),cost:4,cd:4,npcDash:1.8}
 ];
 if(kind==='caveApe')return [
  {...basic,name:'Quyền Hầu'},
  hit('slam','Chấn Quyền','✦',1.5,4,3,4,7,{type:'stun',turns:1,chance:30},1.03),
  hit('stone','Ném Thạch Vụn','◈',2.5,3,2,2,5,{type:'offBalance',turns:1,chance:35,power:.2},.87),
  {...buff('guard','Thế Thủ Hắc Mao','◇',{type:'npcStats',turns:2,statPercent:{armor:.15,evasion:.1}}),cost:3,cd:4}
 ];
 if(kind==='caveBear')return [
  {...basic,name:'Hùng Trảo'},
  hit('charge','Húc Vai Đá','✦',1.5,3,3,2,6,{type:'knockback',turns:0,chance:35,distance:1},.98),
  {...hit('roar','Hùng Hống','◉',1.5,4,4,1,4,{type:'weakness',turns:2,chance:40,power:.15},.8),kind:'area',radius:1.3},
  {...buff('pelt','Da Gấu Dày','◇',{type:'armorWard',name:'Da Gấu Dày',turns:2,power:.16}),cost:3,cd:4}
 ];
 if(kind==='venomSpider')return [
  {...basic,name:'Độc Châm'},
  hit('web','Tơ Khóa Chân','✦',4.8,3,3,1,4,{type:'root',turns:1,chance:60},.68),
  hit('spit','Phun Nọc','◈',4.4,4,3,3,6,{type:'poison',turns:2,chance:50},.94),
  {...hit('lunge','Đu Tơ Vồ Mồi','◌',5.5,4,4,3,6,null,.96),teleportToTarget:true,leap:true,
   description:'Đu tơ đến vị trí trống cạnh mục tiêu rồi tấn công.'}
 ];
 if(kind==='venomScorpion')return [
  {...basic,name:'Kẹp Nọc',targetHealthDamage:.04},
  hit('pinch','Càng Siết','✦',1.5,3,2,3,6,{type:'slow',turns:1,chance:60,power:.3},.98),
  hit('sting','Chích Độc','◈',1.5,4,3,4,7,{type:'poison',turns:2,chance:55},1.04),
  {...buff('shell','Giáp Mai Ngọc','◇',{type:'npcStats',name:'Giáp Mai Ngọc',turns:2,statPercent:{armor:.15,magicResist:.15}}),cost:3,cd:4}
 ];
 if(kind==='frontierThief')return [basic,{...hit('blink','Ảnh Bộ Đột Kích','◈',4.5,4,3,3,7,null,1),teleportToTarget:true,overWalls:true},hit('rend','Dao Găm Phá Giáp','⚔',1.5,3,2,3,6,{type:'armorBreak',turns:2,chance:45,power:.2},1.05),buff('veil','Màn Khói Biên Ải','◈',{type:'evasionBuff',turns:2,amount:9})];
 if(kind==='frontierInfantry')return [basic,hit('repel','Trảm Kích Đẩy Lùi','⚔',1.5,4,3,4,8,{type:'knockback',turns:0,chance:55,distance:1.5},1.05),{...hit('sweep','Hoành Kiếm','◉',1.5,3,2,2,5,null,.9),kind:'area',radius:1.2},buff('guard','Phòng Tuyến Thép','◇',{type:'armorWard',turns:2,power:.2})];
 if(kind==='frontierArcher')return [basic,{...hit('pierce','Tên Xuyên Giáp','➶',5,3,2,3,6,null,1.05),ignoreArmor:.12},hit('wound','Tên Gai Rách Thịt','➶',4.5,4,3,2,5,{type:'wounded',turns:2,chance:50,power:.3},.95),buff('focus','Mắt Ưng Biên Giới','◎',{type:'precision',turns:2,accuracy:8,critBonus:5})];
 if(kind==='leopard')return [{...basic,name:'Nanh Báo Đốm'},hit('bite','Cắn Xé Chảy Máu','♞',1.5,3,2,3,6,{type:'bleed',turns:2,chance:45},1.05),{...hit('pounce','Vồ Săn Mồi','♞',3.5,4,3,2,5,{type:'slow',turns:1,chance:35,power:.25},.95),teleportToTarget:true,leap:true},buff('hunt','Bản Năng Săn Mồi','◎',{type:'nextStrike',turns:2,power:.2})];
 if(kind==='greatBear')return [{...basic,name:'Đại Hùng Trảo'},{...hit('pounce','Đại Hùng Vồ Mồi','♟',4,5,3,5,9,{type:'stun',turns:1,chance:50},1.05),teleportToTarget:true,leap:true},hit('roar','Chấn Hống','◉',1.5,4,3,3,7,{type:'accuracyDown',turns:2,chance:45,amount:12},.85),{...buff('hide','Da Gấu Cổ Đại','◇',{type:'armorWard',turns:2,power:.2}),cd:4}];
 if(kind==='bearCub')return [{...basic,name:'Tiểu Hùng Trảo'},hit('claw','Vuốt Rách','♟',1.5,3,2,3,6,{type:'bleed',turns:2,chance:30},1.05),hit('slam','Húc Vai','✦',1.5,4,3,2,5,{type:'knockback',turns:0,chance:35,distance:1},.95),buff('hide','Da Gấu Dày','◇',{type:'armorWard',turns:2,power:.15})];
 if(kind==='bird')return [basic,hit('peck','Mỏ Xé','➶',1.5,3,2,2,5,{type:'bleed',turns:2,chance:25}),hit('eyes','Mổ Mắt','◈',1.5,3,3,1,3,{type:'blind',turns:1,chance:25,power:.25},.85),buff('wings','Cánh Biến Dị','➶',{type:'evasionBuff',turns:2,amount:8})];
 if(kind==='poisonSoldier')return [basic,hit('blade','Lưỡi Kiếm Nhiễm Độc','⚔',1.5,3,2,3,6,{type:'poison',turns:2,chance:30}),hit('grip','Đòn Bệnh Hoạn','✦',1.5,4,3,2,5,{type:'disease',turns:2,chance:25},.95),buff('guard','Thế Thủ Rệu Rã','◇',{type:'armorWard',turns:2,power:.2})];
 if(kind==='darkSorcerer')return [basic,hit('curse','Hắc Chú','☽',4.5,3,2,3,6,{type:'silence',turns:1,chance:25}),{...hit('burst','Bùng Nổ Hắc Ám','◉',4,5,3,2,5,{type:'weakness',turns:2,chance:30,power:.15},.85),kind:'area',radius:1.5},{id:'npc-darkSorcerer-ward',name:'Màn Chắn U Hồn',icon:'◇',activation:'active',kind:'self',type:'bonus',range:0,cost:3,cd:3,shieldFlat:Math.floor((14+lv*2)*scale),shieldTurns:2}];
 if(kind==='racule')return [basic,{...hit('drain','Nanh Ác Thần','◭',1.5,4,2,4,8,{type:'bleed',turns:2,chance:35},1.05),drain:.25},{...hit('screech','Tiếng Thét Đêm Tàn','◉',2.5,5,3,3,6,{type:'silence',turns:1,chance:30},.8),kind:'area',radius:1.5},{...buff('night','Cánh Đêm Bất Diệt','☽',{type:'evasionBuff',turns:2,amount:10}),cd:4}];
 if(kind==='bat')return [basic,{...hit('drain','Cắn Hút Máu','☽',1.5,3,2,2,4,{type:'bleed',turns:2,chance:25}),drain:.2},hit('shriek','Tiếng Rít Quỷ Dị','◭',1.5,3,3,1,3,{type:'blind',turns:1,chance:25,power:.2},.85),buff('wings','Cánh Đêm','◈',{type:'evasionBuff',turns:2,amount:6})];
 if(kind==='crocodile')return [basic,hit('venom','Nanh Nhiễm Độc','◆',1.5,3,2,2,5,{type:'poison',turns:2,chance:30}),hit('maul','Ngoạm Bệnh','♞',1.5,4,3,3,6,{type:'disease',turns:2,chance:25},1.05),buff('hide','Da Sần','◇',{type:'armorWard',turns:2,power:.2})];
 if(kind==='lumberjack')return [basic,hit('cleave','Bổ Rìu','⚒',1.5,3,2,3,6,{type:'bleed',turns:2,chance:25},1.05),hit('bash','Cán Rìu','✦',1.5,3,3,1,3,{type:'stun',turns:1,chance:20},.85),buff('rage','Cuồng Rìu','⚔',{type:'nextStrike',turns:2,power:.2})];
 if(kind==='darktree')return [basic,hit('roots','Rễ Hắc Ám','♠',4,3,2,2,4,{type:'root',turns:1,chance:30},.95),{...hit('spores','Bào Tử Độc','◉',3.5,4,3,2,5,{type:'poison',turns:2,chance:25},.85),kind:'area',radius:1.2},{id:'npc-darktree-bark',name:'Vỏ Cây U Ám',icon:'◇',activation:'active',kind:'self',type:'bonus',range:0,cost:2,cd:3,shieldFlat:Math.floor((12+lv*2)*scale),shieldTurns:2}];
 if(kind==='krokk')return [basic,hit('maul','Hàm Vương Nhiễm Bệnh','◆',1.5,3,2,4,7,{type:'disease',turns:2,chance:35},1.05),{...hit('tail','Quật Đuôi Độc','◉',1.5,4,3,2,5,{type:'poison',turns:2,chance:35},.85),kind:'area',radius:1.5},{...buff('scales','Vảy Chúa Tể','◇',{type:'armorWard',turns:2,power:.25}),cd:4}];
 if(kind==='alpha')return [basic,hit('rend','Nanh Xé Giáp','♞',1.5,3,2,3,6,{type:'armorBreak',turns:2,chance:35,power:.15},1.05),{...hit('roar','Gầm Chấn Động','◉',2,4,3,2,5,{type:'slow',turns:1,chance:35,power:.3},.85),kind:'area',radius:1.3},{...buff('hunt','Cuồng Săn','☽',{type:'nextStrike',turns:2,power:.2}),cd:4,buffs:[{type:'nextStrike',turns:2,power:.2},{type:'armorWard',turns:2,power:.1}]}];
 if(kind==='wolf')return [basic,hit('bite','Vết Cắn Sâu','♞',1.5,2,2,1,3,{type:'bleed',turns:2,chance:25},1),hit('pounce','Vồ Mồi','➶',1.5,3,3,3,5,{type:'slow',turns:1,chance:25,power:.3},1.05),buff('howl','Tiếng Tru Săn Mồi','☽',{type:'nextStrike',turns:2,power:.15})];
 if(kind==='archer')return [basic,hit('aim','Phát Bắn Nhắm','➶',5,3,2,2,4,null,1.05),hit('snare','Tên Cản Bước','⌘',4,3,3,1,3,{type:'slow',turns:1,chance:30,power:.3},.9),buff('focus','Tập Trung','◎',{type:'precision',turns:2,accuracy:5+.1*n,critBonus:5})];
 if(kind==='mage')return [basic,hit('fire','Đốm Lửa Hoang','♨',4.5,3,2,2,4,{type:'burn',turns:2,chance:25}),{...hit('pulse','Xung Phép','◉',4,4,3,1,3,null,.9),kind:'area',radius:1.1},{id:'npc-mage-ward',name:'Màn Chắn Phép',icon:'◇',activation:'active',kind:'self',type:'bonus',range:0,cost:2,cd:3,shieldFlat:Math.floor((10+lv*2)*scale),shieldTurns:2}];
 return [basic,hit('slash','Chém Mạnh','⚔',1.5,3,2,2,4,null,1.05),hit('bash','Đòn Choáng','✦',1.5,3,3,1,2,{type:'stun',turns:1,chance:20},.85),buff('guard','Thế Thủ','♜',{type:'armorWard',turns:2,power:.15})];
}

// Revised authored kits. Group damage scaling is applied once to damage, not to effects.
function reviseKit(actor,skills){
 const k=kindFor(actor),K=actor.damageScale||1,n=(actor.level||1)-1,t=actor.damageType||'physical',attr=t==='magic'?'innerPower':'strength';
 const range=(i,lo,hi)=>{skills[i][t].min[attr]=lo*K;skills[i][t].max[attr]=hi*K;};
 const support=(i,name,cost,cd,effects)=>Object.assign(skills[i],{name,cost,cd,buffs:effects});
 if(k==='guard'){range(0,.9,1);skills[1].status={type:'armorBreak',turns:1,chance:15,power:.15,requiresHit:true};skills[2].status.chance=25;support(3,'Thế Thủ',2,3,[{type:'armorWard',name:'Thế Thủ',turns:2,power:.12}]);}
 if(k==='archer'){skills[1].pierceProc={chance:25,power:.1};skills[3].buffs[0].name='Tập Trung';}
 if(k==='mage'){range(2,.95,1.05);skills[3].cost=4;skills[3].cd=4;}
 if(k==='wolf'){range(0,.875,1.025);support(3,'Tiếng Tru Săn Mồi',2,3,[{type:'preyStrike',turns:2,power:.12}]);}
 if(k==='alpha'){skills[0].name='Nanh Vương';range(0,.925,1.075);support(3,'Cuồng Săn',4,4,[{type:'npcFury',name:'Cuồng Săn',turns:2,power:.2}]);}
 if(k==='bat'){range(0,.825,1);skills[1].drain=.1;support(3,'Cánh Đêm',3,4,[{type:'evasionBuff',name:'Cánh Đêm',turns:2,amount:8}]);}
 if(k==='crocodile'){range(0,.95,1.03);skills[0].status={type:'poison',turns:1,chance:10,requiresHit:true};support(3,'Da Sần',3,4,[{type:'npcStats',name:'Da Sần',turns:2,statPercent:{armor:.15}}]);}
 if(k==='darktree'){range(0,.925,1.025);skills[2].cost=3;skills[3].cost=4;skills[3].cd=4;}
 if(k==='lumberjack'){range(0,.95,1.05);skills[2].cd=4;support(3,'Cuồng Rìu',3,3,[{type:'preyStrike',name:'Cuồng Rìu',turns:2,power:.2}]);}
 if(k==='krokk'){skills[2].cost=3;support(3,'Vảy Chúa Tể',4,4,[{type:'armorWard',name:'Vảy Chúa Tể',turns:2,power:.2}]);}
 if(k==='bird')support(3,'Cánh Biến Dị',2,3,[{type:'evasionBuff',name:'Cánh Biến Dị',turns:2,amount:10}]);
 if(k==='darkSorcerer'){delete skills[3].shieldFlat;support(3,'Màn Chắn',3,3,[{type:'npcStats',name:'Màn Chắn',turns:2,statPercent:{magicResist:.15,evasion:.15}}]);}
 if(k==='poisonSoldier')support(3,'Thế Thủ',3,3,[{type:'npcStats',name:'Thế Thủ',turns:2,statPercent:{armor:.2}}]);
 if(k==='racule'){range(2,.88,.95);skills[0].secondaryMissing={ratio:.04,minimum:2};support(3,'Cánh Đêm Bất Diệt',4,5,[{type:'npcStats',name:'Cánh Đêm Bất Diệt',turns:2,statFlat:{evasion:10,speed:.5,omniVamp:10}}]);}
 if(k==='frontierArcher'){range(0,.875,1.1);skills[1].status={type:'armorBreak',turns:2,chance:25,power:.2,requiresHit:true};support(3,'Chí Mạng Tiễn',3,3,[{type:'precision',name:'Chí Mạng Tiễn',turns:2,accuracy:8,critBonus:10}]);}
 if(k==='frontierInfantry'){range(0,.88,1.035);skills[1].name='Trảm Kích';range(2,.9,.925);support(3,'Giáp Thép',3,4,[{type:'npcStats',name:'Giáp Thép',turns:2,statPercent:{armor:.175,evasion:.175}}]);}
 if(k==='frontierThief'){range(0,.95,1.075);skills[0].pierceProc={chance:20,power:.12};skills[1].cost=3;skills[2].cost=4;skills[2].status.chance=35;support(3,'Nhịp Độ Chết Người',4,4,[{type:'precision',name:'Nhịp Độ Chết Người',turns:2,accuracy:0,critBonus:10,critDamage:15}]);}
 if(k==='leopard'){range(0,.9,1.05);support(3,'Bản Năng Săn Mồi',3,4,[{type:'npcPredator',turns:2,healthRatio:.06}]);}
 if(k==='bearCub')support(3,'Ngửi Mùi Máu',4,3,[{type:'npcFury',name:'Ngửi Mùi Máu',turns:2,power:.1,executePower:.2}]);
 if(k==='greatBear'){range(0,.93,1);skills[1].status.chance=30;range(2,.925,.925);support(3,'Bầy Gấu Hung Bạo',4,5,[{type:'npcStats',name:'Hung Bạo',turns:2,statPercent:{accuracy:.1},statFlat:{armorPenetration:12}}]);skills[3].npcAllies=true;skills[3].allySpecies=['greatBear','bearCub'];}
 return ['flowerchomper','silverlion','monkey'].includes(k)?mawlesKit(actor):skills;
}
function mawlesKit(actor){const k=kindFor(actor),K=actor.damageScale||1,magic=k==='flowerchomper',t=magic?'magic':'physical',attr=magic?'innerPower':'strength';
 const hit=(id,name,range,cost,cd,lo,hi,extra={})=>({id:id==='attack'?id:`npc-${k}-${id}`,name,icon:magic?'✿':k==='silverlion'?'♞':'➶',activation:'active',kind:'enemy',type:'action',damageType:t,range,cost,cd,[t]:{min:{[attr]:lo*K},max:{[attr]:hi*K}},...extra});
 const bonus=(id,name,cost,cd,extra)=>({id:`npc-${k}-${id}`,name,icon:'✦',activation:'active',kind:'self',type:'bonus',range:0,cost,cd,...extra});
 if(k==='flowerchomper')return [hit('attack','Hà Hoa Giảo',1.8,0,0,.925,1,{status:{type:'lotusWeakness',turns:2,chance:15,requiresHit:true,power:.03,maxStacks:4}}),hit('vines','Dây Leo Gai',2,3,2,.95,1.05,{kind:'area',shape:'cone',angle:65*Math.PI/180,status:{type:'thornScar',turns:2,chance:25,requiresHit:true}}),bonus('mirage','Huyễn Thảo',5,5,{npcHeal:{missingRatio:.12,minimum:5},range:3,npcAllyTarget:true,kind:'buff',buffs:[{type:'npcStats',name:'Huyễn Thảo',turns:2,statPercent:{magicResist:.12}}]}),hit('thorn','Độc Thứ',4,4,3,.975,1.075,{status:{type:'poison',turns:2,chance:25,requiresHit:true}})];
 if(k==='silverlion')return [hit('attack','Bạch Sư Trảo',1.5,0,0,.85,1.05,{pierceProc:{chance:30,power:.175}}),hit('fang','Liệt Thú Nha',1.5,3,3,.875,1.075,{targetHealthDamage:.04*K,npcHitHeal:{flat:18,healthRatio:.04}}),bonus('pack','Bầy Đàn Thiện Chiến',4,4,{npcAllies:true,radius:2.2,buffs:[{type:'preyStrike',turns:2,power:.15}]}),{id:'npc-silverlion-vengeance',name:'Báo Thù',icon:'♞',activation:'passive',npcPassive:true,description:'Mỗi đồng minh bị hạ tăng vĩnh viễn 15% Sức mạnh và 10 điểm % Tỉ lệ chí mạng đến hết giao tranh.'}];
 return [hit('attack','Phi Thạch',4,0,0,.85,1),hit('spear','Ném Lao Nhọn',4,2,2,.925,1.075,{status:{type:'armorBreak',turns:2,chance:25,power:.2,requiresHit:true}}),hit('banana','Đặc Sản Hầu Gia',4,4,3,.9,1,{status:{type:'offBalance',turns:2,chance:35,power:.2,requiresHit:true}}),bonus('stride','Thân Pháp Nhanh Nhẹn',4,4,{npcDash:2,buffs:[{type:'npcStats',name:'Thân Pháp',turns:2,statFlat:{speed:.5,critChance:10},statPercent:{evasion:.15}}]})];
}
function prepareAttack(source,target,skill,ctx,{preview=false}={}){if(!source.foeType)return skill;let out={...skill};if(out.pierceProc){out={...out,npcPierceBonus:(!preview&&(ctx.random||Math.random)()*100<out.pierceProc.chance?out.pierceProc.power:0)};}
 if(out.secondaryMissing){const n=Math.max(out.secondaryMissing.minimum,(target.maxhp-target.hp)*out.secondaryMissing.ratio);out.secondary={type:'magic',min:n,max:n};}
 if(source.buffs?.npcPredator)out.targetHealthDamage=(out.targetHealthDamage||0)+source.buffs.npcPredator.healthRatio*(source.damageScale||1);return out;}
function onHit(source,target,skill,ctx){const C=root.RemnantCombat;if(source.buffs?.preyStrike)delete source.buffs.preyStrike;if(skill.npcHitHeal)C.heal(source,skill.npcHitHeal.flat+source.maxhp*skill.npcHitHeal.healthRatio,ctx,{source,kind:'skill'});}
function afterDeath(dead,ctx){const all=typeof ctx.actors==='function'?ctx.actors():ctx.actors||[];for(const unit of all)if(unit!==dead&&unit.hp>0&&unit.team===dead.team&&unit.foeType==='silverlion'){const prev=unit.buffs.npcVengeance;root.RemnantCombat.applyEffect(unit,unit,{type:'npcVengeance',turns:1,permanent:true,displayCount:'∞',stacks:(prev?.stacks||0)+1,statPercent:{strength:.15*((prev?.stacks||0)+1)},statFlat:{critChance:10*((prev?.stacks||0)+1)}},ctx,{roll:false});}}
function stat(actor,key,value){ if(key==='magicResist'&&actor.statuses?.lotusWeakness)value*=1-actor.statuses.lotusWeakness.power*actor.statuses.lotusWeakness.stacks;if(key==='accuracy'&&actor.statuses?.thornScar)value*=.88;return value;}
function multiplier(source,skill,target){const fury=source.buffs?.npcFury;return (1+(source.buffs?.preyStrike?.power||0))*(1+(fury?(fury.executePower&&target?.hp<target.maxhp*.35?fury.executePower:fury.power):0));}
function utility(source,skill,target,ctx){if(!skill.npcAllies&&!skill.npcAllyTarget&&!skill.npcDash)return false;const C=root.RemnantCombat,all=typeof ctx.actors==='function'?ctx.actors():ctx.actors||[];
 const recipients=skill.npcAllies?all.filter(a=>a.hp>0&&a.team===source.team&&(!skill.radius||Math.hypot(a.x-source.x,a.y-source.y)<=skill.radius)&&(!skill.allySpecies||skill.allySpecies.includes(a.foeType))):[target||source];
 for(const ally of recipients){if(skill.npcHeal)C.heal(ally,Math.max(skill.npcHeal.minimum,(ally.maxhp-ally.hp)*skill.npcHeal.missingRatio),ctx,{source,kind:'npcHeal'});for(const b of skill.buffs||[])C.applyEffect(source,ally,b,ctx);}return true;
}
function body(skill,stats){if(!stats.foeType&&!skill.id.startsWith('npc-'))return '';const out=[];if(skill.description)out.push(R.escapeHTML(skill.description));if(skill.pierceProc)out.push(`${skill.pierceProc.chance}% xác suất bỏ qua ${R.round2(skill.pierceProc.power*100)}% Giáp khi đòn đánh trúng.`);if(skill.secondaryMissing)out.push(`Gây thêm sát thương Phép bằng ${skill.secondaryMissing.ratio*100}% Máu đã mất của mục tiêu, tối thiểu ${skill.secondaryMissing.minimum}.`);if(skill.npcHitHeal)out.push(`Khi đánh trúng hồi ${Math.floor(skill.npcHitHeal.flat+(stats.maxhp||stats.health)*skill.npcHitHeal.healthRatio)} Máu.`);if(skill.npcHeal)out.push(`Hồi ${skill.npcHeal.missingRatio*100}% Máu đã mất cho bản thân hoặc đồng minh trong ${skill.range}m, tối thiểu ${skill.npcHeal.minimum} Máu.`);if(skill.npcAllies)out.push(skill.allySpecies?'Áp dụng cho bản thân và Tiểu Hùng Quái còn sống.':`Áp dụng cho bản thân và đồng minh trong ${skill.radius}m.`);if(skill.npcDash)out.push(`Lướt tối đa ${skill.npcDash}m tới vị trí trống trước khi nhận hiệu ứng.`);return out.map(t=>'<p>'+t+'</p>').join('');}

// Companions spend the same rank budget and use the same stats/skills as player classes.
const COMPANIONS={
 mickey:{name:'Mickey',classId:'Fighter',role:'Warrior',level:10,ranks:{'fighter-strike':3,'fighter-wind':2,'fighter-golden':2,'fighter-strength':3},skills:['fighter-strike','fighter-wind','fighter-golden']},
 ivan:{name:'Phó chỉ huy Ivan',classId:'Paladin',role:'Paladin',level:15,ranks:{'paladin-smite':4,'paladin-shield':4,'paladin-bash':3,'paladin-blessing':4},skills:['paladin-bash','paladin-smite','paladin-shield']}
};
function companionEquipment(build){
 const P=root.RemnantProgression,catalog=P.standardItems().filter(item=>item.rarity==='Uncommon'&&item.requiredLevel<=build.level&&item.classes.includes(build.classId));
 // Both quest allies are physical fighters. Break accessory ties in favor of strength, then energy.
 return P.SLOTS.map(slot=>catalog.filter(item=>item.slot===slot.id).sort((a,b)=>b.requiredLevel-a.requiredLevel||(b.primary.strength||0)-(a.primary.strength||0)||(b.primary.energy||0)-(a.primary.energy||0)||a.id.localeCompare(b.id))[0]).filter(Boolean);
}
function companion(id){const build=COMPANIONS[id];if(!build)return null;const P=root.RemnantProgression,C=root.RemnantCombat,items=companionEquipment(build),p={classId:build.classId,level:build.level,ranks:build.ranks,equipment:Object.fromEntries(items.map(item=>[item.slot,item.id])),gearCounts:Object.fromEntries(items.map(item=>[item.id,1]))};
 const actor=C.makeActor(P.characterStats(p),{id,name:build.name,classId:build.classId,role:build.role+' · Đồng minh',level:build.level,team:'hero',equipmentItems:items,archetype:'guard',range:1.5,icon:R.CLASSES[build.classId].icon,x:3.5,y:7.5});actor.kit=[R.basicAttack(build.classId),...build.skills.map(id=>P.abilityFor(p,id))];actor.basic=actor.kit[0];return actor;}
function usable(actor,skill){return skill.activation!=='passive'&&!(skill.id==='attack'&&actor.statuses.disarm)&&actor.hp>0&&!incapacitated(actor)&&(!actor.statuses.silence||skill.id==='attack')&&(skill.type==='bonus'?actor.bonus&&!actor.statuses.paralysis&&!actor.statuses.electricShock:actor.action)&&actor.mana>=root.RemnantCombat.skillCost(actor,skill)&&!R.cooldownRemaining(actor.cooldowns?.[skill.id],actor.turnCount);}
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const incapacitated=unit=>unit.statuses.stun||unit.statuses.freeze||unit.statuses.goldBind;
const canReposition=unit=>!incapacitated(unit)&&R.effectiveStat(unit,'speed')>0;
const hostile=skill=>skill.kind==='enemy'||R.isArea(skill)&&!!skill.damageType;
function actionSkills(unit){
 return unit.kit.filter(skill=>skill.type==='action'&&hostile(skill)&&usable(unit,skill))
  .map(skill=>root.RemnantMartial.skillFor(unit,skill));
}
function attackPlan(unit,observers,ctx,{visible,landingNear}){
 const C=root.RemnantCombat,skills=actionSkills(unit);
 const power=Math.max(7,R.effectiveStat(unit,unit.damageType==='magic'?'innerPower':'strength'));
 const reserve=R.energyRegen(unit);
 let best=null;
 for(const skill of skills)for(const target of observers){
  const gap=distance(unit,target);
  const self=skill.kind==='self'&&R.isArea(skill);
  if(gap>(self?skill.radius:skill.range)+1e-6||(!skill.overWalls&&!visible(unit,target)))continue;
  const landing=skill.teleportToTarget&&canReposition(unit)?landingNear(target,unit,skill.range):null;
  if(skill.teleportToTarget&&!landing)continue;
  // Keep the actor identity for combat lookups. A teleported strike still uses the same target.
  const point=self?unit:target;
  const targets=R.isArea(skill)?R.affected(skill,landing||unit,point,observers):[target];
  const cost=C.skillCost(unit,skill),affordability=cost/(Math.max(1,unit.mana)+reserve);
  let score=0;
  for(const victim of targets){
   const chance=R.hitChance(unit,victim,skill.accuracyBonus||0);
   const {min,max}=C.previewAttack(unit,victim,skill,ctx);
   const average=(min+max)/2,health=victim.hp+(victim.shield||0);
   score+=chance*(Math.min(health,average)/power*10);
   if(max>=health)score+=chance*(min>=health?7:3);
   for(const effect of [skill.status,...(skill.statuses||[])]){
    if(!effect||victim.statuses[effect.type])continue;
    const control=['stun','freeze','root','silence','slow','knockback','electricShock'].includes(effect.type);
    const disabled=incapacitated(victim);
    const relevant=effect.type==='silence'?victim.mana>=reserve
      :effect.type==='root'||effect.type==='slow'?distance(unit,victim)>1.6
      :true;
    const healthBlocked=effect.type==='disease'&&victim.hp/victim.maxhp>.8;
    if(!healthBlocked&&relevant&&(!control||!disabled))score+=(effect.chance??100)/100*(effect.requiresHit===false?1:chance)*(control?5:3);
   }
   if((skill.drain||skill.npcHitHeal)&&unit.hp<unit.maxhp*.72&&!unit.statuses.disease)score+=chance*2.5;
  }
  // A gap closer has value even at ordinary damage. Save it when already in melee.
  if(landing)score+=gap>(unit.basic?.range??unit.range)+.05?5.5:-3;
  if(skill.id!=='attack'){
   score-=.6+affordability*4+Math.max(0,cost-reserve)*.045;
   if(unit.lastTacticalSkill===skill.id)score-=1.25;
  }
  if(targets.length&&(!best||score>best.score))best={skill,target,point,targets,landing,score};
 }
 return best;
}
function supportPlan(unit,all,enemies,attack,visible,dashFrom,summonNear){
 const C=root.RemnantCombat,near=Math.min(...enemies.map(target=>distance(unit,target)));
 const threatened=enemies.some(target=>distance(unit,target)<=(target.basic?.range||target.range||1.5)+1.2&&visible(unit,target));
 const ownHealth=unit.hp/unit.maxhp,candidateCost=attack?C.skillCost(unit,attack.skill):0;
 let best=null;
 for(const skill of unit.kit){
  if(skill.type!=='bonus'||hostile(skill)||!usable(unit,skill))continue;
  const potential=skill.npcAllyTarget||skill.kind==='buff'
   ? all.filter(ally=>ally.hp>0&&ally.team===unit.team&&distance(unit,ally)<=skill.range&&(ally===unit||visible(unit,ally)))
   : [unit];
  for(const target of potential){
   const cost=C.skillCost(unit,skill);
   let value=0,point=null,summonPoint=null;
   if(skill.npcSummon){
    if(all.some(ally=>ally.hp>0&&ally.summonerId===unit.id))continue;
    summonPoint=summonNear?.(unit);
    if(!summonPoint)continue;
    value+=8;
   }
   if((skill.npcHeal||skill.healing)&&!target.statuses.disease&&target.hp/target.maxhp<.72)value+=5+4*(1-target.hp/target.maxhp);
   if(skill.shieldFlat&&!target.shield&&(threatened||ownHealth<.55))value+=ownHealth<.55?5.5:3.5;
   const recipients=skill.npcAllies?all.filter(ally=>ally.team===unit.team&&ally.hp>0
    &&(!skill.radius||distance(unit,ally)<=skill.radius)&&(!skill.allySpecies||skill.allySpecies.includes(ally.foeType))):[target];
   for(const buff of skill.buffs||[]){
    const fresh=recipients.filter(ally=>!ally.buffs[buff.type]);
    if(!fresh.length)continue;
    const offensive=['precision','nextStrike','preyStrike','npcFury','npcPredator'].includes(buff.type);
    if(offensive&&attack&&attack.targets.some(victim=>victim.hp+(victim.shield||0)>C.previewAttack(unit,victim,unit.basic||skill).min))value+=3.7;
    if(!offensive&&(threatened||near<3))value+=ownHealth<.6?4:2.8;
    if(fresh.length>1&&(threatened||attack))value+=2*(fresh.length-1);
   }
   if(skill.npcDash&&canReposition(unit)&&near<2.2){
    point=dashFrom(skill.npcDash);
    if(!point)continue;
    value+=4;
   }else if(skill.npcDash)continue;
   if(unit.mana-cost<candidateCost)value-=5.5;
   value-=2.5*cost/Math.max(1,unit.mana)+Math.max(0,cost-R.energyRegen(unit))*.05;
   if(value>1.25&&(!best||value>best.value))best={skill,target,point,summonPoint,value};
  }
 }
 return best;
}
function spend(actor,skill){actor.mana=R.round2(actor.mana-root.RemnantCombat.skillCost(actor,skill));actor[skill.type==='bonus'?'bonus':'action']=false;if(skill.cd)actor.cooldowns[skill.id]=R.createCooldown(actor.turnCount,skill.cd);}
root.RemnantNPCSkills= {kit,prepareAttack,onHit,afterDeath,stat,multiplier,utility,body,ART_GROUPS,ART_SHEETS,COMPANIONS,companion,usable,spend,actionSkills,attackPlan,supportPlan,canReposition};
})(globalThis);

;
/* companion-gear.js */
(function(root){
'use strict';
const R=root.RemnantRules,esc=R.escapeHTML;
const cost=(level,relz,...materials)=>({level,relz,materials});
const plans=[
 [cost(1,100,['stone',1,1]),cost(10,200,['stone',2,3]),cost(20,450,['stone',3,3]),cost(30,750,['copper',2,3]),cost(40,1000,['copper',3,3]),cost(50,1500,['copper',4,3]),cost(60,2000,['copper',5,3])],
 [cost(5,150,['wood',1,1]),cost(15,250,['wood',2,3]),cost(25,500,['wood',3,3]),cost(35,850,['sandal',2,3]),cost(45,1200,['sandal',3,3]),cost(55,1675,['sandal',4,3]),cost(65,2250,['sandal',5,3])],
 [[5,150,1,1],[15,250,2,2],[25,500,3,2],[35,850,3,4],[45,1200,4,2],[55,1675,4,4],[65,2250,5,2]]
  .map(([level,relz,tier,amount])=>cost(level,relz,['hide',tier,amount],['gem',tier,amount]))
];
const sets={
 anastasia:[
  ['Dây Chuyền Ma Mị',{innerPower:2.5},{internalEnergy:.4}],
  ['Áo Choàng Tâm Linh',{armor:2,magicResist:3}],
  ['Vòng Tay Ác Mộng',null,null,{nightmare:2},r=>`Đánh thường gây thêm ${2*r}% sát thương, tăng thành ${3*r}% lên mục tiêu đang Điên Loạn.`]
 ],
 bruno:[
  ['Dao Móc Linh Động',{strength:3},{critChance:.5}],
  ['Phi Phong Đạo Chích',{armor:3}],
  ['Mặt Nạ Hóa Trang',null,null,{duelist:2.5,nearbyHeal:.02},r=>`Đánh thường gây thêm ${R.round2(2.5*r)}% sát thương. Khi một kẻ địch trong bán kính 2.2 m bị hạ, hồi 2% Máu đã mất.`]
 ],
 carlia:[
  ['Đàn Cổ Đại',{innerPower:2},null,{supportOutput:.02},r=>`Tăng ${2*r}% lượng hồi Máu và Khiên Ảo do kỹ năng tạo.`],
  ['Trang Phục Tinh Linh',{magicResist:2.5,evasion:2.5}],
  ['Vòng Cổ Âm Sắc',null,null,{tone:2},r=>`Mỗi đòn đánh thường hoặc lần thi triển kỹ năng gây sát thương thành công cộng 1 Âm Sắc. Đủ 3 lớp, lần đánh trúng kế tiếp gây thêm ${2*r}% sát thương và hồi ${2*r}% Năng lượng đã mất.`]
 ],
 cynthia:[
  ['Nộ Sư Kiếm',{strength:3,innerPower:2}],
  ['Hoàng Sư Mao Giáp',{armor:2.5,magicResist:2.5}],
  ['Hạng Liên Kim Hống',null,null,{swordFocus:2},r=>`Khi có Tâm Kiếm, tăng ${2*r}% Chính xác và ${2*r} điểm % Tỉ lệ chí mạng.`]
 ],
 fleurdelys:[
  ['Thủy Ma Kiếm',{innerPower:2.5},null,{markPower:.025},r=>`Tăng ${R.round2(2.5*r)}% sát thương từ Thủy Ấn.`],
  ['Thủy Ngư Tâm Y',{magicResist:3,accuracy:3}],
  ['Vương Miện Ngọc Nữ',null,null,{remark:2.5},r=>`Khi kích hoạt Thủy Ấn, có ${R.round2(2.5*r)}% xác suất đặt lại Thủy Ấn trên mục tiêu còn sống.`]
 ],
 robin:[
  ['Song Đao Ma Quái',{strength:3},{armorPenetration:.5}],
  ['Phi Phong Tử Thần',{evasion:3}],
  ['Bao Ám Khí',null,null,{dodgeKit:1},r=>`Mỗi lần né thành công, hồi ${r}% Năng lượng đã mất và nhận thêm ${R.round2(1.5*r)} điểm % Sát thương chí mạng trong lượt kế tiếp.`]
 ],
 samaira:[
  ['Vũ Khí Linh Hồn',{strength:3},{omniVamp:.5}],
  ['Phục Trang Thuyền Trưởng',{armor:2.5,magicResist:2.5}],
  ['Tiểu Cẩu Kỳ Lạ',null,{critDamage:2},null,r=>`Quỷ Cẩu cũng nhận ${2*r} điểm % Sát thương chí mạng từ món này.`]
 ],
 sativa:[
  ['Độc Dược Tàn Quyển',{innerPower:3},{energy:.75}],
  ['Áo Tà Thuật Sư',{magicResist:2.5},{internalEnergy:.25}],
  ['Bình Độc Dược',null,null,{afflicted:2},r=>`Gây thêm ${2*r}% sát thương lên mục tiêu đang mang bất lợi do Sativa gây ra.`]
 ],
 wrathnar:[
  ['Chiến Rìu Ngàn Cân',{strength:3}],
  ['Hoàng Kim Chiến Giáp',{armor:2.5,health:2.5},null,{turnHeal:.005},r=>`Đầu lượt, hồi ${R.round2(.5*r)}% Máu đã mất.`],
  ['Đầu Khôi Vinh Quang',null,{damageReduction:.25},{lowHealthWard:.25},r=>`Khi còn dưới 35% Máu, Giảm thương từ món này tăng thành ${R.round2(.5*r)}%.`]
 ],
 zagreus:[
  ['Tử Tinh Lôi Kiếm',{strength:2.5,innerPower:1.5}],
  ['Thiểm Lôi Giáp',{armor:2,magicResist:1.5}],
  ['Găng Tay Pháp Thuật',null,null,{lightning:2.5},r=>`Đánh trúng bằng kỹ năng sát thương có ${R.round2(2.5*r)}% xác suất gây thêm sát thương Phép bằng 1% Máu tối đa mục tiêu.`]
 ]
};
const itemsByOwner=Object.fromEntries(Object.entries(sets).map(([owner,defs],row)=>[
 owner,defs.map(([name,percent,flat,flags,describe],slot)=>({
  id:owner+'-'+(slot+1),name,percent,flat,flags,describe,plans:plans[slot],art:{atlas:Math.floor(row/5)+1,row:row%5,col:slot}
 }))
]));
const items=id=>itemsByOwner[id]||[];
function normalize(id,old,level){
 return Object.fromEntries(items(id).map(item=>[
  item.id,Math.max(0,Math.min(item.plans.filter(step=>step.level<=level).length,Math.floor(Number(old?.[item.id])||0)))
 ]));
}
function applyStats(stats,owner,ranks){
 const flags={};
 for(const item of items(owner)){
  const rank=ranks[item.id];
  if(!rank)continue;
  for(const [key,amount] of Object.entries(item.percent||{}))stats[key]=R.round2((stats[key]||0)*(1+amount*rank/100));
  for(const [key,amount] of Object.entries(item.flat||{}))stats[key]=R.round2((stats[key]||0)+amount*rank);
  for(const [key,amount] of Object.entries(item.flags||{}))flags[key]=(key==='nearbyHeal'?amount:amount*rank);
 }
 if(flags.supportOutput)stats.passiveFlags.supportOutput=(stats.passiveFlags.supportOutput||0)+flags.supportOutput;
 if(Object.keys(flags).length)stats.passiveFlags.companionGear=flags;
}
const count=value=>Math.max(0,Math.floor(Number(value)||0));
function requirements(profile,member,item){
 const rank=member.gearRanks[item.id];
 const step=item.plans[rank];
 const materials=step?.materials.map(([family,tier,need])=>{
  const id=`industrial-${family}-${tier}`;
  return {id,need,have:count(profile.world?.materials?.[id])};
 })||[];
 return {rank,step,materials,relz:count(profile.relz)};
}
function reason(member,{step,materials,relz}){
 if(!member.unlocked)return 'Đồng Hành chưa mở khóa.';
 if(!step)return 'Đã đạt bậc tối đa.';
 if(member.level<step.level)return `Cần Đồng Hành đạt Lv.${step.level}.`;
 if(materials.some(({have,need})=>have<need))return 'Chưa đủ nguyên liệu.';
 if(relz<step.relz)return 'Chưa đủ Relz.';
 return '';
}
function upgrade(profile,owner,itemId){
 const item=items(owner).find(piece=>piece.id===itemId);
 if(!item)return false;
 const member=root.RemnantCompanions.state(profile,owner),needed=requirements(profile,member,item);
 if(reason(member,needed))return false;
 for(const {id,have,need} of needed.materials)profile.world.materials[id]=have-need;
 profile.relz=needed.relz-needed.step.relz;
 member.gearRanks[item.id]=needed.rank+1;
 return true;
}
const artHTML=({art})=>`<span class="companion-gear-art companion-gear-atlas-${art.atlas}" style="--gear-x:${art.col*50}%;--gear-y:${art.row*25}%" aria-hidden="true"></span>`;
function bonusHTML(item,rank){
 if(!rank)return '<p>Chưa có chỉ số cộng thêm.</p>';
 const P=root.RemnantProgression;
 const entries=[
  ...Object.entries(item.percent||{}).map(([key,value])=>[key,`+${R.round2(value*rank)}%`]),
  ...Object.entries(item.flat||{}).map(([key,value])=>[key,`+${R.round2(value*rank)}${P.RATE_KEYS.has(key)?'%':''}`])
 ];
 return `${entries.length?`<div class="item-primary">${entries.map(([key,value])=>`<div><span>${P.labels[key]}</span><b>${value}</b></div>`).join('')}</div>`:''}${item.describe?`<p>${esc(item.describe(rank))}</p>`:''}`;
}
function detailHTML(member,item,needed){
 const {rank,step,materials,relz}=needed,format=root.RemnantEconomy.format;
 const req=(name,have,need)=>`<li class="${have<need?'is-short':''}"><span>${esc(name)}</span><b>${format(have)} / ${format(need)}</b></li>`;
 return `<div class="item-details companion-gear-details">
  <div class="companion-gear-tip-heading">${artHTML(item)}<div><strong>${esc(item.name)}</strong><small>Trang bị Đồng Hành</small></div></div>
  <h4>Hiện tại · Bậc ${rank}</h4>${bonusHTML(item,rank)}
  ${step?`<h4>Bậc tiếp theo · ${rank+1}</h4>${bonusHTML(item,rank+1)}
   <h4>Yêu cầu nâng bậc · Lv.${step.level}</h4>
   <ul>${materials.map(({id,have,need})=>req(root.RemnantWorld.MATERIALS[id].name,have,need)).join('')}${req('Relz',relz,step.relz)}</ul>`:'<p>Đã đạt bậc tối đa.</p>'}
  ${step&&reason(member,needed)?`<small>${esc(reason(member,needed))}</small>`:''}</div>`;
}
function panel(profile,owner,member,canEdit){
 return `<section class="companion-gear-panel" aria-labelledby="companion-gear-heading"><h2 id="companion-gear-heading">Trang Bị Đồng Hành</h2>
  <div class="companion-gear-grid">${items(owner).map(item=>{
   const needed=requirements(profile,member,item);
   const blocked=reason(member,needed)||(!canEdit?'Chỉ nâng bậc ngoài chiến đấu.':'');
   return `<article class="companion-gear-card" data-companion-gear="${item.id}">
    <button type="button" class="companion-gear-info" data-companion-gear-info="${item.id}" data-tooltip-style="item" data-tooltip-heading="${esc(item.name)}" data-tooltip="${esc(item.name)}" data-tooltip-html="${esc(detailHTML(member,item,needed))}" aria-label="Xem ${esc(item.name)}, bậc ${needed.rank}">${artHTML(item)}<span><strong>${esc(item.name)}</strong><small>Bậc ${needed.rank} / ${item.plans.length}</small></span></button>
    <button type="button" class="companion-gear-upgrade" data-companion-gear-upgrade="${item.id}" aria-label="Nâng ${esc(item.name)}" ${blocked?`disabled aria-description="${esc(blocked)}"`:''}>${needed.step?'Nâng bậc':'Tối đa'}</button>
   </article>`;
  }).join('')}</div></section>`;
}
const flags=unit=>unit.passives?.companionGear||unit.passiveFlags?.companionGear;
const affliction=(source,target)=>source.id&&Object.values(target?.statuses||{}).some(e=>e.sourceId===source.id&&(e.permanent||e.turns>0)&&e.polarity==='negative');
function afflictedBonus(source,target){
 const bonus=flags(source)?.afflicted;
 return bonus&&affliction(source,target)?bonus:0;
}
const afflictedMultiplier=(source,target)=>1+afflictedBonus(source,target)/100;
function multiplier(source,skill,target){
 const g=flags(source);
 if(!g)return 1;
 const basic=skill.id==='attack',power=(basic?(g.duelist||0)+(g.nightmare||0)*(target?.statuses?.madness?1.5:1):0)
  +afflictedBonus(source,target)
  +(!skill.skipSoundColor&&source.buffs?.soundColor?.stacks===3?g.tone||0:0);
 return 1+power/100;
}
function stat(unit,key,value){
 const g=flags(unit);
 if(!g)return value;
 if(g.swordFocus&&unit.buffs?.psychicSword?.turns>0){
  if(key==='accuracy')return value*(1+g.swordFocus/100);
  if(key==='critChance')return value+g.swordFocus;
 }
 if(key==='damageReduction'&&g.lowHealthWard&&unit.maxhp>0&&unit.hp<unit.maxhp*.35)return value+g.lowHealthWard;
 if(key==='critDamage')return value+(unit.buffs?.hiddenBlades?.amount||0);
 return value;
}
function attackHit(source,castState,ctx){
 const power=flags(source)?.tone;
 if(!power||source.hp<=0||castState.soundColorEarned||castState.soundColorUsed)return;
 const C=root.RemnantCombat,stacks=source.buffs.soundColor?.stacks||0;
 if(stacks>=3){
  delete source.buffs.soundColor;
  ctx.emit?.('expire',{target:source,type:'soundColor'});
  C.restoreEnergy(source,(source.maxMana-source.mana)*power/100,ctx);
  castState.soundColorUsed=true;
 }else{
  castState.soundColorEarned=true;
  C.applyEffect(source,source,{type:'soundColor',turns:1,permanent:true,stacks:stacks+1,displayCount:String(stacks+1),amount:power,durationLabel:'Đến khi kích hoạt'},ctx,{roll:false});
 }
}
function beginTurn(unit,ctx){
 const g=flags(unit);
 if(!g||unit.hp<=0)return;
 const C=root.RemnantCombat;
 if(g.turnHeal)C.heal(unit,(unit.maxhp-unit.hp)*g.turnHeal,ctx,{source:unit,kind:'equipment'});
 if(unit.nextHiddenBlades){
  if(C.applyEffect(unit,unit,{type:'hiddenBlades',turns:1,amount:unit.nextHiddenBlades},ctx,{roll:false})){
   // An effect armed before this turn expires when this turn ends.
   unit.buffs.hiddenBlades.createdSourceTurn=unit.turnCount-1;
   unit.buffs.hiddenBlades.lastSourceEndTurn=unit.turnCount-1;
  }
  delete unit.nextHiddenBlades;
 }
}
function dodged(unit,ctx){
 const rank=flags(unit)?.dodgeKit;
 if(!rank||unit.hp<=0)return;
 root.RemnantCombat.restoreEnergy(unit,(unit.maxMana-unit.mana)*rank/100,ctx);
 unit.nextHiddenBlades=(unit.nextHiddenBlades||0)+1.5*rank;
}
function defeated(unit,others,ctx){
 for(const ally of others){
  const ratio=flags(ally)?.nearbyHeal;
  if(ratio&&ally.hp>0&&ally.team!==unit.team&&Math.hypot(ally.x-unit.x,ally.y-unit.y)<=2.2+1e-9)
   root.RemnantCombat.heal(ally,(ally.maxhp-ally.hp)*ratio,ctx,{source:ally,kind:'equipment'});
 }
}
function spellProc(source,target,skill,random){
 const chance=flags(source)?.lightning;
 return chance&&skill&&skill.id!=='attack'&&target.hp>0&&random()*100<chance?target.maxhp*.01:0;
}
root.RemnantCompanionGear={items,normalize,applyStats,requirements,reason,upgrade,panel,flags,afflictedMultiplier,multiplier,stat,attackHit,beginTurn,dodged,defeated,spellProc};
})(globalThis);

;
/* companions.js */
(function(root){
'use strict';
const R=root.RemnantRules,C=root.RemnantCombat,G=root.RemnantCompanionGear,esc=R.escapeHTML;
const MAX_SKILL_RANK=7,MAX_BASIC_RANK=5;
const CATALOG={
 anastasia:{id:'anastasia',name:'Anastasia Le Fay',role:'THUẬT NỮ TÂM LINH',icon:'◈',color:'#99baff',portrait:'assets/companion-anastasia.webp',base:{strength:1,innerPower:13,armor:7,magicResist:10,health:62,energy:40,internalEnergy:4,accuracy:16,evasion:14,agility:11,speed:6,critChance:5,critDamage:125,damageReduction:0,omniVamp:0},growth:{strength:0,innerPower:2,armor:1,magicResist:1.25,health:6.5,energy:2.8,internalEnergy:0.25,accuracy:.7,evasion:.7,agility:.35}},
 cynthia:{id:'cynthia',name:'Cynthia Aphelion',role:'HẠT SƯ KIÊU NỮ',icon:'♧',color:'#c6adff',portrait:'assets/companion-cynthia.webp',base:{strength:12,innerPower:4,armor:9,magicResist:9,health:70,energy:45,internalEnergy:4,accuracy:16,evasion:8,agility:11,speed:6,critChance:5,critDamage:125,damageReduction:0,omniVamp:0},growth:{strength:2.05,innerPower:.5,armor:1.35,magicResist:1.35,health:7.5,energy:2.7,internalEnergy:0.25,accuracy:.7,evasion:.35,agility:.4}},
 fleurdelys:{id:'fleurdelys',name:'Fleurdelys',role:'VŨ PHONG THẦN TỶ',icon:'≈',color:'#8bdde8',portrait:'assets/companion-fleurdelys.webp',base:{strength:4,innerPower:10,armor:9,magicResist:11,health:69,energy:40,internalEnergy:4,accuracy:15,evasion:9,agility:11,speed:6.5,critChance:5,critDamage:125,damageReduction:0,omniVamp:0},growth:{strength:.85,innerPower:1.8,armor:1.1,magicResist:1.45,health:7,energy:2.8,internalEnergy:0.25,accuracy:.8,evasion:.6,agility:.4}},
 bruno:{id:'bruno',name:'Bruno',role:'ĐẠO CHÍCH KIÊU NGẠO',icon:'⚔',color:'#d7b579',portrait:'assets/companion-bruno.webp',base:{strength:14,innerPower:1,armor:7,magicResist:7,health:60,energy:40,internalEnergy:4,accuracy:19,evasion:16,agility:14,speed:6.5,critChance:5,critDamage:125,damageReduction:0,omniVamp:0},growth:{strength:2.1,innerPower:0,armor:1,magicResist:1,health:6.5,energy:2.8,internalEnergy:0.25,accuracy:.85,evasion:.8,agility:.5}},
 carlia:{id:'carlia',name:'Carlia Toccata',role:'TIẾNG ĐÀN MỘNG MƠ',icon:'♫',color:'#e5ca7c',portrait:'assets/companion-carlia.webp',base:{strength:1,innerPower:11,armor:6,magicResist:14,health:60,energy:42,internalEnergy:4.5,accuracy:16,evasion:10,speed:6.5,agility:10,critChance:5,critDamage:125,damageReduction:0,omniVamp:0},growth:{strength:0,innerPower:1.7,armor:.8,magicResist:1.85,health:6.5,energy:3,internalEnergy:0.25,accuracy:.78,evasion:.48,agility:.35}},
 samaira:{"id":"samaira","name":"Samaira Raven","role":"BÔNG HỒNG TỬ THẦN","color":"#7be0e1","portrait":"assets/companion-samairaportrait.png","base":{"strength":14,"innerPower":1,"armor":10,"magicResist":11,"health":66,"energy":35,"internalEnergy":4,"accuracy":20,"evasion":12,"speed":6.5,"agility":11,"critChance":5,"critDamage":125,"damageReduction":0,"omniVamp":0},"growth":{"strength":2.1,"innerPower":0,"armor":1.3,"magicResist":1.4,"health":7,"energy":2.7,"internalEnergy":0.25,"accuracy":0.9,"evasion":0.5,"agility":0.4}},
 sativa:{"id":"sativa","name":"Sativa Somniferum","role":"DƯỢC SƯ KỲ BÍ","icon":"✧","color":"#7cddaf","portrait":"assets/companion-sativaportrait.png","base":{"strength":1,"innerPower":15,"armor":7,"magicResist":13,"health":65,"energy":54,"internalEnergy":4.25,"accuracy":16,"evasion":10,"speed":6,"agility":10,"critChance":5,"critDamage":125,"damageReduction":0,"omniVamp":0,"magicPenetration":0},"growth":{"strength":0,"innerPower":2.3,"armor":0.9,"magicResist":1.75,"health":7,"energy":3.2,"internalEnergy":0.3,"accuracy":0.78,"evasion":0.48,"agility":0.35}},
 zagreus:{"id":"zagreus","name":"Zagreus Aphelion","role":"CƠN THỊNH NỘ TALOS","icon":"ϟ","color":"#bd9ff7","portrait":"assets/companion-zagreusportrait.png","base":{"strength":9,"innerPower":6,"armor":14,"magicResist":9,"health":78,"energy":40,"internalEnergy":4,"accuracy":16,"evasion":11,"speed":6,"agility":8,"critChance":5,"critDamage":125,"damageReduction":0,"omniVamp":0},"growth":{"strength":1.5,"innerPower":0.55,"armor":2.1,"magicResist":1.4,"health":8.5,"energy":2.8,"internalEnergy":0.25,"accuracy":0.8,"evasion":0.65,"agility":0.3}},
 wrathnar:{"id":"wrathnar","name":"Wrathnar","role":"CHIẾN BINH CÔNG LÝ","icon":"⚒","color":"#e4bd74","portrait":"assets/companion-wrathnar.png","base":{"strength":12,"innerPower":1,"armor":14,"magicResist":13,"health":82,"energy":45,"internalEnergy":4,"accuracy":9,"evasion":9,"speed":6,"agility":8,"critChance":5,"critDamage":125,"damageReduction":0,"omniVamp":0,"armorPenetration":0},"growth":{"strength":1.75,"innerPower":0,"armor":2.1,"magicResist":2.05,"health":8.7,"energy":2.7,"internalEnergy":0.25,"accuracy":0.6,"evasion":0.6,"agility":0.3}},
 robin:{"id":"robin","name":"Robin Black","role":"BÓNG MA TÓC ĐỎ","icon":"◈","color":"#ed8598","portrait":"assets/companion-robinportrait.webp","base":{"strength":14,"innerPower":1,"armor":8,"magicResist":8,"health":59,"energy":40,"internalEnergy":4,"accuracy":19,"evasion":15,"speed":7,"agility":13,"critChance":10,"critDamage":125,"damageReduction":0,"omniVamp":0},"growth":{"strength":2.2,"innerPower":0,"armor":1.1,"magicResist":1.1,"health":6.5,"energy":2.8,"internalEnergy":0.25,"accuracy":0.88,"evasion":0.75,"agility":0.5}}
};
const art=index=>({atlas:'samaira',index}),physical=(min,max,scale=1)=>({damageType:'physical',physical:{min:{base:min,strength:scale},max:{base:max,strength:scale}}});
const NODES=[
 {id:'samaira-shot',name:'Hoàn Hồn Phá',level:1,icon:'✧',get:r=>({kind:'enemy',range:4.5,cost:12,cd:2,...physical(4+3*(r-1),7+3*(r-1)),status:{type:'soulShock',turns:2,chance:25+2.5*(r-1),requiresHit:true,power:.4}})},
 {id:'samaira-rose',name:'Bông Hồng Hào Hoa',level:5,icon:'❀',get:r=>({kind:'self',range:0,type:'bonus',cost:16,cd:4,buffs:[{type:'flourish',turns:2,amount:1.5,accuracy:6+3*(r-1)}]})},
 {id:'samaira-summon',name:'Triệu Hồi Quỷ Cẩu',level:10,icon:'♞',get:r=>({kind:'area',range:4,type:'bonus',cost:28,cd:10,summon:{rank:r,turns:4,health:[1.05,1.075,1.1,1.125,1.15,1.2,1.25][r-1],defense:[.75,.775,.8,.825,.85,.9,.95][r-1],evasion:[.5,.525,.55,.575,.6,.65,.7][r-1],min:[1.1,1.15,1.2,1.25,1.35,1.45,1.55][r-1],max:[1.25,1.3,1.4,1.45,1.55,1.65,1.75][r-1],chance:30+2.5*(r-1)}})},
 {id:'samaira-slash',name:'Trảm Hồn',level:15,icon:'☾',get:r=>({kind:'dash',dash:true,range:2,shape:'cone',length:1.8,angle:Math.PI/3,cost:28,cd:2,...physical(12+3*(r-1),17+3*(r-1),1.05),drain:.15+.025*(r-1)})},
 {id:'samaira-burst',name:'Đạn Bộc Phá',level:20,icon:'✦',get:r=>({kind:'enemy',range:4.5,radius:2,cost:36,cd:2,...physical([15,18,21,24,27,30,33][r-1],[21,24,27,29,32,35,38][r-1],1.05),status:{type:'soulFire',turns:2,chance:30+2.5*(r-1),requiresHit:true,healthRatio:.04}})},
 {id:'samaira-agile',name:'Nhanh Nhẹn',level:25,activation:'passive',icon:'➶',get:r=>({bonus:{evasion:3*r},passive:{houndCrit:5+2.5*(r-1)}})}
].map((n,i)=>({...n,activation:n.activation||'active',art:art(i+1),prereqs:[]}));
const SATIVA_NODES=[
 {id:'sativa-poison',name:'Độc Chú',level:1,get:r=>({kind:'enemy',range:4.5,cost:14,cd:2,damageType:'magic',magic:{min:{base:3+2*(r-1),innerPower:1},max:{base:7+2*(r-1),innerPower:1}},mutantPoisonBonus:.15})},
 {id:'sativa-curse',name:'Nguyền Rủa',level:5,get:r=>({kind:'enemy',range:4.5,type:'bonus',cost:19,cd:4,aura:{type:'sativaCurse',turns:2,chance:100,ratio:.25,retaliationHealth:.05+.005*(r-1),retaliationPower:.3+.025*(r-1)}})},
 {id:'sativa-vines',name:'Dây Leo Căm Hận',level:10,get:r=>({kind:'area',range:4,radius:2.2,cost:26,cd:4,damageType:'magic',magic:{min:{base:8+3*(r-1),innerPower:1},max:{base:14+3*(r-1),innerPower:1}},status:{type:'entangle',turns:1,chance:35+2.5*(r-1),requiresHit:true}})},
 {id:'sativa-bind',name:'Trói Buộc Linh Hồn',level:15,get:r=>({kind:'enemy',range:4.5,cost:32,cd:4,damageType:'magic',magic:{min:{base:13+3*(r-1),innerPower:1.025},max:{base:19+3*(r-1),innerPower:1.025}},status:{type:'soulBind',turns:2,chance:35+2.5*(r-1),requiresHit:true,healingRatio:.02,healingMin:2}})},
 {id:'sativa-parasite',name:'Nấm Độc Ophyodiceps',level:20,get:r=>({kind:'enemy',range:4.5,type:'bonus',cost:44,cd:4,aura:{type:'parasite',turns:2,chance:100,power:.25+.025*(r-1)}})},
 {id:'sativa-dark',name:'Bí Thuật Hắc Ám',level:25,activation:'passive',get:r=>({bonus:{magicPenetration:2*r},passive:{darkArts:r}})}
].map((n,i)=>({...n,ownerId:'sativa',icon:'✧',activation:n.activation||'active',art:{atlas:'sativa',index:i+1},prereqs:[]}));
const zagreusStrike=(min,max,scale,strength=1)=>({...physical(min,max,strength),secondary:{type:'magic',min:{innerPower:scale},max:{innerPower:scale}}});
const ZAGREUS_NODES=[
 {id:'zagreus-shock',name:'Sốc Điện',level:1,get:r=>({kind:'enemy',range:1.5,cost:11,cd:2,...zagreusStrike(4+2*(r-1),7+2*(r-1),.65+.025*(r-1)),status:{type:'electricShock',turns:1,chance:25+2.5*(r-1),requiresHit:true,power:.25}})},
 {id:'zagreus-armor',name:'Thiểm Lôi Giáp',level:5,get:r=>({kind:'self',range:0,type:'bonus',cost:16,cd:4,buffs:[{type:'thunderArmor',turns:2,chance:25+5*(r-1),ratio:.25,scale:1.25+.025*(r-1),distance:1.5}]})},
 {id:'zagreus-windblade',name:'Phong Lôi Kiếm',level:10,get:r=>({kind:'enemy',range:1.5,cost:22,cd:4,...zagreusStrike(8+3*(r-1),13+3*(r-1),.75+.025*(r-1)),onHitBuffs:[{type:'stormStride',turns:2,amount:[1,1,1.5,1.5,2,2,2.5][r-1]}]})},
 {id:'zagreus-rain',name:'Hoán Vũ Hồi Xuân',level:15,get:r=>({kind:'area',range:4,radius:2,type:'bonus',cost:30,cd:6,damageType:'magic',magic:{min:{innerPower:1.25+.025*(r-1)},max:{innerPower:1.25+.025*(r-1)}},areaHealing:{base:6+3*(r-1),missingRatio:.04+.01*(r-1)}})},
 {id:'zagreus-storm',name:'Bão Tố Nổi Dậy',level:20,get:r=>({kind:'area',range:2.7,shape:'line',width:1.3,cost:35,cd:4,...zagreusStrike(14+3*(r-1),20+3*(r-1),.75+.025*(r-1),1.025),status:{type:'knockback',distance:1.5,chance:35+2.5*(r-1),requiresHit:true,collision:{stunTurns:1,innerScale:.75+.025*(r-1)}}})},
 {id:'zagreus-bloodline',name:'Huyết Thống Talos',level:25,activation:'passive',get:r=>({bonus:{accuracy:2*r,strength:2*r}})}
].map((n,i)=>({...n,ownerId:'zagreus',icon:'ϟ',activation:n.activation||'active',art:{atlas:'zagreus',index:i+1},prereqs:[]}));
const ROBIN_NODES=[
 {id:'robin-twin',name:'Song Đao Huyết Thuật',level:1,get:r=>({kind:'enemy',range:4,maxTargets:2,projectiles:2,cost:10,cd:2,...physical(5+3*(r-1),10+3*(r-1),1+.025*(r-1))})},
 {id:'robin-step',name:'Bộ Pháp Phi Phàm',level:5,get:r=>({kind:'area',range:2.5,teleport:true,overWalls:true,type:'bonus',cost:13,cd:4,buffs:[{type:'empower',turns:2,critBonus:3*r},{type:'stalk',turns:2,healthRatio:.08+.005*(r-1)}]})},
 {id:'robin-darkblade',name:'Đường Kiếm Bóng Tối',level:10,get:r=>({kind:'enemy',range:1.8,cost:21,cd:4,...physical(9+3*(r-1),15+3*(r-1),1+.025*(r-1)),status:{type:'deepWound',turns:2,chance:30+2.5*(r-1),requiresHit:true,healthRatio:.04,accuracyLoss:10},bonusBelow:{threshold:.3,power:.1+.025*(r-1)},guaranteedStatusBelow:.3})},
 {id:'robin-hide',name:'Ẩn Nấp',level:15,get:r=>({kind:'self',range:0,type:'bonus',cost:25,cd:6,buffs:[{type:'hide',turns:2,evasionPercent:.15+.025*(r-1),firstHitReduction:.2+.025*(r-1),guardAvailable:true}]})},
 {id:'robin-dance',name:'Vũ Điệu Ma Pháp',level:20,get:r=>({kind:'area',range:4,radius:2.2,cost:32,cd:4,...physical(15+4*(r-1),21+4*(r-1),1+.025*(r-1)),status:{type:'slow',turns:2,chance:35+2.5*(r-1),requiresHit:true,power:.5}})},
 {id:'robin-deathblade',name:'Lưỡi Đao Tử Thần',level:25,activation:'passive',get:r=>({bonus:{critDamage:3*r},passive:{deathblade:.15+.025*(r-1)}})}
].map((n,i)=>({...n,ownerId:'robin',icon:'✧',activation:n.activation||'active',art:{atlas:'robin',index:i+1},prereqs:[]}));
const WRATHNAR_NODES=[
 {id:'wrathnar-dance',name:'Vũ Điệu Chiến Binh',level:1,get:r=>({kind:'self',range:0,radius:2.4,cost:12,cd:2,...physical(3+3*(r-1),8+3*(r-1)),status:{type:'armorBreak',turns:2,chance:25+2.5*(r-1),requiresHit:true,power:.25}})},
 {id:'wrathnar-guard',name:'Hộ Pháp Kim Cang',level:5,get:r=>({kind:'self',range:0,type:'bonus',cost:16,cd:4,buffs:[{type:'controlImmunity',turns:2}],shieldFlat:10+5*(r-1),shieldHealth:.07+.005*(r-1),shieldTurns:2})},
 {id:'wrathnar-blessing',name:'Thần Linh Ban Phước',level:10,get:r=>({kind:'buff',canSelf:true,range:3,type:'bonus',cost:25,cd:4,buffs:[{type:'warriorBlessing',turns:2,accuracy:3*r,missingRatio:.04+.01*(r-1),minimum:6+3*(r-1)}]})},
 {id:'wrathnar-suppress',name:'Áp Chế',level:15,get:r=>({kind:'area',range:2,shape:'cone',length:2,angle:65*Math.PI/180,cost:25,cd:4,...physical(11+4*(r-1),16+4*(r-1)),status:{type:'pull',meleeRange:1.5,chance:35+2.5*(r-1),requiresHit:true}})},
 {id:'wrathnar-fate',name:'Nhát Rìu Định Mệnh',level:20,get:r=>({kind:'enemy',range:2,teleportToTarget:true,leap:true,cost:38,cd:6,...physical(16+4*(r-1),22+4*(r-1)),trueDamageBelow:.35,resetCooldownOnKill:true})},
 {id:'wrathnar-mastery',name:'Đại Bản Cường Hóa',level:25,activation:'passive',get:r=>({bonus:{armorPenetration:3*r},passive:{woundedRecovery:.02*r}})}
].map((n,i)=>({...n,ownerId:'wrathnar',icon:'⚒',activation:n.activation||'active',art:{atlas:'wrathnar',index:i+1},prereqs:[]}));
const CARLIA_NODES=[
 {id:'carlia-dissonance',name:'Nghịch Âm',level:1,get:r=>({kind:'area',range:4.5,radius:1.5,cost:18,cd:2,damageType:'magic',magic:{min:{base:4+2*(r-1),innerPower:1},max:{base:7+2*(r-1),innerPower:1}},areaShield:{flat:4+2*(r-1),innerPower:.2,turns:2,requiresHit:true}})},
 {id:'carlia-courage',name:'Hòa Âm Dũng Khí',level:5,get:r=>({kind:'buff',canSelf:true,range:4,type:'bonus',cost:25,cd:4,buffs:[{type:'courage',turns:2,power:.1+.025*(r-1)}]})},
 {id:'carlia-serenity',name:'Khúc Nhạc An Lành',level:10,get:r=>({kind:'buff',canSelf:true,range:4,cost:20,cd:2,missingHeal:{flat:4*r,ratio:.04+.005*(r-1),threshold:.35,bonus:.5}})},
 {id:'carlia-shelter',name:'Điệp Khúc Chở Che',level:15,get:r=>({kind:'buff',canSelf:true,range:4,type:'bonus',cost:32,cd:4,shieldFlat:8+3*(r-1),shieldInnerPower:.35+.05*(r-1),shieldTurns:2,cleanse:1,cleanseAllTypes:true})},
 {id:'carlia-concerto',name:'Đại Hòa Tấu Mộng Mơ',level:20,get:r=>({kind:'area',range:4,radius:2,cost:41,cd:6,damageType:'magic',magic:{min:{base:14+2*(r-1),innerPower:1},max:{base:18+2*(r-1),innerPower:1}},areaHealing:{healing:{min:{base:6+2*(r-1),innerPower:.3+.025*(r-1)},max:{base:10+2*(r-1),innerPower:.3+.025*(r-1)}}}})},
 {id:'carlia-echo',name:'Dư Âm Dịu Dàng',level:25,activation:'passive',get:r=>({passive:{supportOutput:.03*r}})}
].map((n,i)=>({...n,ownerId:'carlia',icon:'♫',activation:n.activation||'active',art:{atlas:'carlia',index:i+1,rows:2},prereqs:[]}));
const BRUNO_NODES=[
 {id:'bruno-flank',name:'Chém Xuyên Sườn',level:1,get:r=>({kind:'enemy',range:1.5,cost:10,cd:2,...physical(4+3*(r-1),8+3*(r-1),1.05),flank:2.5})},
 {id:'bruno-challenge',name:'Canh Bạc Kiêu Ngạo',level:5,get:r=>({kind:'enemy',range:2.5,type:'bonus',cost:15,cd:4,challenge:{turns:2,evasion:4+2*(r-1),critBonus:10+5*(r-1)}})},
 {id:'bruno-disarm',name:'Cướp Nhịp',level:10,get:r=>({kind:'enemy',range:1.5,cost:25,cd:2,...physical(7+3*(r-1),11+3*(r-1),1.075),status:{type:'disarm',turns:1,chance:30+2.5*(r-1),requiresHit:true}})},
 {id:'bruno-hook',name:'Dây Móc Đạo Chích',level:15,get:r=>({kind:'area',range:2.5,type:'bonus',cost:32,cd:4,...physical(3+2*(r-1),6+2*(r-1),1.075),grapple:true})},
 {id:'bruno-heist',name:'Cú Cướp Ngoạn Mục',level:20,get:r=>({kind:'enemy',range:1.5,cost:38,cd:4,...physical(16+4*(r-1),22+4*(r-1),1.075),hookCombo:{damage:6+3*(r-1),restoreMove:1}})},
 {id:'bruno-opportunity',name:'Kẻ Cắp Cơ Hội',level:25,activation:'passive',get:r=>({bonus:{evasion:2*r},passive:{hookOpportunity:true}})}
].map((n,i)=>({...n,ownerId:'bruno',icon:'⚔',activation:n.activation||'active',art:{atlas:'bruno',index:i+1,rows:2},prereqs:[]}));
const fleurStrike=(min,max,r,innerPower=1,strength=.65)=>({...mindStrike(min,max,innerPower),secondary:{type:'physical',min:{strength:strength+.025*(r-1)},max:{strength:strength+.025*(r-1)}}});
const markRange=(min,max,innerPower)=>({min:{base:min,innerPower},max:{base:max,innerPower}});
const FLEURDELYS_NODES=[
 {id:'fleurdelys-tide',name:'Triều Kiếm',level:1,get:r=>({kind:'enemy',range:1.5,cost:12,cd:2,element:'water',...fleurStrike(4+2*(r-1),8+2*(r-1),r),waterMarkBonus:markRange(2+(r-1),4+(r-1),.35+.025*(r-1))})},
 {id:'fleurdelys-step',name:'Vũ Phong Hồi Bộ',level:5,get:r=>({kind:'dash',dash:true,range:2.5,type:'bonus',cost:15,cd:6,tidalStep:{amount:3*r,critBonus:3*r}})},
 {id:'fleurdelys-wind',name:'Phong Liêm Trảm',level:10,get:r=>({kind:'enemy',range:1.5,cost:24,cd:2,element:'wind',...fleurStrike(12+3*(r-1),16+3*(r-1),r),waterMarkBonus:markRange(3+2*(r-1),6+2*(r-1),.35+.025*(r-1)),waterMarkStun:30+2.5*(r-1)})},
 {id:'fleurdelys-reflux',name:'Lưỡi Kiếm Hồi Lưu',level:15,get:r=>({kind:'area',range:2.5,shape:'line',width:.9,cost:30,cd:4,...fleurStrike(12+4*(r-1),18+4*(r-1),r,.6,.4),returningBlade:true,waterMarkHits:true,waterMarkBonus:markRange(6+3*(r-1),10+3*(r-1),.4+.025*(r-1))})},
 {id:'fleurdelys-rebirth',name:'Thủy Phong Tái Sinh',level:20,get:r=>({kind:'buff',canSelf:true,range:4,cost:50,cd:6,revive:.2+.025*(r-1),lifeFlow:4+(r-1),buffTurns:2})},
 {id:'fleurdelys-harmony',name:'Thủy Phong Giao Hòa',level:25,activation:'passive',get:r=>({passive:{waterHarmony:{evasion:r,magicResist:r+1}}})}
].map((n,i)=>({...n,ownerId:'fleurdelys',icon:'≈',activation:n.activation||'active',art:{atlas:'fleurdelys',index:i+1,rows:2},prereqs:[]}));
const cynthiaStrike=(min,max,r,strength=1,innerPower=.65)=>({...physical(min,max,strength),secondary:{type:'magic',min:{innerPower:innerPower+.025*(r-1)},max:{innerPower:innerPower+.025*(r-1)}}});
const CYNTHIA_NODES=[
 {id:'cynthia-echo',name:'Lưu Ảnh Trảm',level:1,get:r=>({kind:'enemy',range:1.5,cost:11,cd:2,...cynthiaStrike(4+3*(r-1),8+3*(r-1),r),psychicCreate:true,psychicOrigin:true})},
 {id:'cynthia-force',name:'Tâm Lực Đảo Chiều',level:5,get:r=>({kind:'enemy',range:3,type:'bonus',cost:15,cd:2,damageType:'magic',magic:{min:{base:4+2*(r-1),innerPower:.65+.025*(r-1)},max:{base:7+2*(r-1),innerPower:.65+.025*(r-1)}},psychicOrigin:true,psychicForce:true})},
 {id:'cynthia-wire',name:'Tơ Săn Tâm Linh',level:10,get:r=>({kind:'self',range:3,type:'bonus',cost:21,cd:2,...cynthiaStrike(6+3*(r-1),10+3*(r-1),r,.65),psychicWire:true,wireTurns:3,trapStatus:{type:'root',turns:1,chance:30+2.5*(r-1),requiresHit:true}})},
 {id:'cynthia-swap',name:'Hoán Vị Tâm Kiếm',level:15,get:r=>({kind:'self',range:2.5,type:'bonus',cost:29,cd:4,psychicSwap:true,shieldFlat:4*r,shieldTurns:1})},
 {id:'cynthia-guard',name:'Linh Kiếm Hộ Chủ',level:20,activation:'passive',get:r=>({passive:{psychicGuard:.2+.05*(r-1)}})},
 {id:'cynthia-pincer',name:'Song Kiếm Khóa Mệnh',level:25,get:r=>({kind:'enemy',range:1.5,cost:39,cd:4,...cynthiaStrike(14+4*(r-1),20+4*(r-1),r,1.025,.7),psychicPincer:true})}
].map((n,i)=>({...n,ownerId:'cynthia',icon:'♧',activation:n.activation||'active',art:{atlas:'cynthia',index:i+1,rows:2},prereqs:[]}));
const mindStrike=(min,max,innerPower=1)=>({damageType:'magic',magic:{min:{base:min,innerPower},max:{base:max,innerPower}}});
const ANASTASIA_NODES=[
 {id:'anastasia-lock',name:'Khoá Tâm Trí',level:1,get:r=>({kind:'enemy',range:4.5,cost:12,cd:2,...mindStrike(4+2*(r-1),7+2*(r-1),1+.025*Math.floor((r-1)/2)),status:{type:'mindLock',turns:1,chance:35+2.5*(r-1),requiresHit:true,power:.15}})},
 {id:'anastasia-charm',name:'Quyến Rũ',level:5,get:r=>({kind:'enemy',range:4,cost:20,cd:2,...mindStrike(6+2*(r-1),10+2*(r-1),1+.025*Math.floor((r-1)/2)),mindCharm:{chance:30+2.5*(r-1),perThreat:10,madnessBonus:.1+.025*(r-1)}})},
 {id:'anastasia-veil',name:'Màn Che Tiềm Thức',level:10,get:r=>({kind:'self',range:0,type:'bonus',cost:22,cd:4,buffs:[{type:'mindVeil',turns:2,amount:4+3*(r-1),refundRatio:.02+.005*(r-1),refundAvailable:true}]})},
 {id:'anastasia-prison',name:'Giới Hạn Tâm Linh',level:15,get:r=>({kind:'area',range:6,radius:5,cost:35,cd:6,mindField:{turns:2,radius:5,shieldFlat:4+4*r,shieldInner:.4,shieldTurns:2}})},
 {id:'anastasia-push',name:'Lực Đẩy Ma Quái',level:20,get:r=>({kind:'area',shape:'cone',range:2.7,length:2.7,angle:Math.PI/3,cost:40,cd:4,...mindStrike(16+3*(r-1),21+3*(r-1),1.05+.025*Math.floor((r-1)/2)),status:{type:'knockback',turns:1,distance:1,chance:35+2.5*(r-1),requiresHit:true}})},
 {id:'anastasia-echo',name:'Dư Âm Cuồng Loạn',level:25,activation:'passive',get:r=>({bonus:{internalEnergy:.25+.25*r},passive:{madnessEcho:{ratio:.055+.005*r,minimum:2*r}}})}
].map((n,i)=>({...n,ownerId:'anastasia',icon:'◈',activation:n.activation||'active',art:{atlas:'anastasia',index:i+1,rows:2},prereqs:[]}));
// v0.39 core budgets use complete Common equipment as the same-level reference.
for(const n of NODES)n.ownerId='samaira';
const baseNodesFor=id=>id==='anastasia'?ANASTASIA_NODES:id==='cynthia'?CYNTHIA_NODES:id==='fleurdelys'?FLEURDELYS_NODES:id==='bruno'?BRUNO_NODES:id==='carlia'?CARLIA_NODES:id==='wrathnar'?WRATHNAR_NODES:id==='sativa'?SATIVA_NODES:id==='zagreus'?ZAGREUS_NODES:id==='robin'?ROBIN_NODES:id==='samaira'?NODES:[];
const LV30_SKILLS=[
 ['anastasia','nightmare','Phản Chiếu Ác Mộng',r=>({kind:'enemy',range:4.5,cost:49,cd:6,...mindStrike(23+3*r,27+3*r,1.05+.025*Math.floor(r/2)),nightmareEcho:{radius:1.8,targets:2}})],
 ['bruno','escape','Đường Lui Của Đạo Chích',r=>({kind:'enemy',range:1.5,cost:52,cd:4,...physical(12+3*r,16+3*r,1.1),grappleReturn:2.5})],
 ['carlia','lifeline','Hòa Tấu Hộ Mệnh',r=>({kind:'buff',range:4,type:'bonus',cost:55,cd:6,buffs:[{type:'lifelineSong',turns:2,flat:8+2*r,ratio:.04}]})],
 ['cynthia','sever','Tâm Kiếm Khóa Lối',r=>({kind:'self',range:4,shape:'line',width:1,cost:48,cd:4,...cynthiaStrike(8+2*r,12+2*r,r+1,1.025),psychicSever:true,status:{type:'armorBreak',turns:1,power:.15,chance:100,requiresHit:true}})],
 ['fleurdelys','tidewind','Phong Triều Luân Chuyển',r=>({kind:'area',range:2.8,shape:'cone',length:2.8,angle:65*Math.PI/180,cost:52,cd:4,element:'wind',...fleurStrike(18+2*r,22+2*r,r+1,1.025+.025*Math.floor(r/3),.7),waterMarkBonus:markRange(6+3*r,10+3*r,.4+.025*r),waterMarkCap:2,markShield:6+4*r,markShieldHealth:.05,markShieldTurns:2})],
 ['robin','bloodseal','Kết Ấn Huyết Ảnh',r=>({kind:'enemy',range:1.5,cost:46,cd:4,...physical(7+r,11+r,.45+.025*r),strikes:2,bloodSeal:{threshold:.25,bonus:.15+.025*r}})],
 ['samaira','hunt-order','Lệnh Săn Hồn',r=>({kind:'enemy',range:4.5,cost:52,cd:4,...physical(10+3*r,15+3*r,1.05),houndOrder:{range:1.5,scale:.45+.025*r}})],
 ['sativa','spore-transfer','Vân Nấm Chuyển Độc',r=>({kind:'enemy',range:4.5,cost:52,cd:4,...mindStrike(10+2*r,14+2*r,1.05),sporeTransfer:{radius:1.8,targets:2,chance:50+5*r}})],
 ['wrathnar','vanguard','Thệ Ước Tiên Phong',r=>({kind:'buff',range:3,type:'bonus',cost:46,cd:4,buffs:[{type:'vanguardOath',turns:2,range:3,ratio:.20+.025*r,shield:10+3*r,shieldRatio:.05}]})],
 ['zagreus','storm-ring','Lôi Đài Dẫn Phong',r=>({kind:'area',range:3.5,radius:1.8,cost:45,cd:4,stormRing:{turns:2,base:10+3*r,scale:.75,slow:.25}})]
];
const lv30Nodes=Object.fromEntries(LV30_SKILLS.map(([ownerId,key,name,get],index)=>[
 ownerId,{id:`${ownerId}-${key}`,name,ownerId,level:30,activation:'active',icon:CATALOG[ownerId].icon||'✦',art:{atlas:'companionfinal',index,rows:2,cols:5},prereqs:[],get:rank=>get(rank-1)}
]));
const nodesFor=id=>lv30Nodes[id]?[...baseNodesFor(id),lv30Nodes[id]]:baseNodesFor(id);
const nodeById=id=>typeof id==='string'?nodesFor(id.split('-',1)[0]).find(n=>n.id===id):undefined;
const statSchema=id=>[...R.STAT_SCHEMA,...R.EXTRA_STATS,...(['wrathnar','robin'].includes(id)?[['armorPenetration','Xuyên Giáp','Bỏ qua một phần Giáp khi gây sát thương Vật lý.']]:[]),...(id==='sativa'?[['magicPenetration','Xuyên Kháng phép','Bỏ qua một phần Kháng phép khi gây sát thương Phép.']]:[])];
const integer=(v,max=1e9)=>Math.min(max,Math.max(0,Math.floor(Number(v)||0)));
function points(s){if(s.testServer===true)return 0;return Math.max(0,s.level-Object.values(s.ranks).reduce((sum,n)=>sum+n,0)-((s.basicRank??1)-1));}
function normalize(p){
 const raw=p.companions||{},roster={},test=p.testServer===true;
 // Before v2, an existing roster implicitly unlocked every companion unless explicitly locked.
 const legacy=raw.version!==2&&!!raw.roster;
 for(const id of Object.keys(CATALOG)){
  const nodes=nodesFor(id),old=raw.roster?.[id]||{};
  const s={
   ...(test?{testServer:true}:{}),
   unlocked:test||old.unlocked===true||(legacy&&old.unlocked!==false),
   level:test?R.MAX_LEVEL:R.clampLevel(old.level),
   xp:integer(old.xp),
   ranks:{},
   loadout:[null,null,null,null]
  };
  while(s.level<R.MAX_LEVEL&&s.xp>=R.xpRequired(s.level)){
   s.xp-=R.xpRequired(s.level);
   s.level++;
  }
  if(s.level===R.MAX_LEVEL)s.xp=0;
  s.gearRanks=G.normalize(id,old.gearRanks,s.level);
  for(const n of nodes){
   if(n.level<=s.level)s.ranks[n.id]=test?MAX_SKILL_RANK:Math.min(integer(old.ranks?.[n.id],MAX_SKILL_RANK),points(s));
  }
  // Restore learned skills first so legacy saves keep every purchased rank.
  s.basicRank=test?MAX_BASIC_RANK:Math.max(1,Math.min(integer(old.basicRank,MAX_BASIC_RANK),1+points(s)));
  const used=new Set();
  s.loadout=s.loadout.map((_,i)=>{
   const key=old.loadout?.[i],node=nodes.find(n=>n.id===key);
   if(!node||node.activation!=='active'||!s.ranks[key]||used.has(key))return null;
   used.add(key);
   return key;
  });
  roster[id]=s;
 }
 p.companions={version:2,roster,activeId:Object.hasOwn(roster,raw.activeId)&&roster[raw.activeId].unlocked?raw.activeId:null};
 return p.companions;
}
function unspentPoints(p){return Object.values(normalize(p).roster).reduce((sum,s)=>sum+(s.unlocked?points(s):0),0);}
function state(p,id='samaira'){return normalize(p).roster[id];}
function stats(p,id='samaira'){const s=state(p,id),d=CATALOG[id],out={};for(const [key,value]of Object.entries(d.base))out[key]=R.round2(value+(d.growth[key]||0)*(s.level-1));out.health=Math.floor(out.health);out.energy=Math.floor(out.energy);for(const n of nodesFor(id))if(s.ranks[n.id])for(const [key,value]of Object.entries(n.get(s.ranks[n.id]).bonus||{}))out[key]=(out[key]||0)+value;out.passiveFlags={};for(const n of nodesFor(id))if(s.ranks[n.id])Object.assign(out.passiveFlags,n.get(s.ranks[n.id]).passive||{});if(id==='fleurdelys')out.passiveFlags.waterImprint=true;if(id==='cynthia')out.passiveFlags.psychicSword=true;if(id==='anastasia')out.passiveFlags.mindThreat=true;G.applyStats(out,id,s.gearRanks);out.health=Math.floor(out.health);out.level=s.level;return out;}
const BASIC_ATTACKS={
 anastasia:{name:'Tâm Chú',range:4.5,rows:2,mindBasic:true,damageType:'magic',scaling:[.85,1,.025,[0,2,4,7,10]]},
 bruno:{name:'Vung Scimitar',rows:2,scaling:[.95,1,.025,3]},
 carlia:{name:'Âm Ba',icon:'♫',range:4.5,rows:2,damageType:'magic',scaling:[.8,.95,.025,2]},
 cynthia:{name:'Kiếm Thuật Hạt Sư',rows:2,psychicBasic:true,psychicCreate:true,scaling:[.825,.975,.025,2],secondary:['magic',.65,0,1,1]},
 fleurdelys:{name:'Thủy Ma Kiếm',rows:2,element:'water',waterImprint:true,damageType:'magic',scaling:[.75,.95,.025,2],secondary:['physical',.5,.025,1]},
 robin:{name:'Song Kiếm Tâm Linh',icon:'◈',strikes:2,fullHitEnergy:.05,scaling:[.4,.5,.02,2]},
 samaira:{name:'Vũ Khí Linh Hồn',icon:'⚔',range:4.5,dualAttack:true,meleeRange:1.5,scaling:[.8,1,.025,[0,2,4,7,10]],rangedScaling:[.72,.92,.02,2]},
 sativa:{name:'Ma Pháp Kỳ Bí',icon:'✧',range:4.5,damageType:'magic',scaling:[.75,1.025,.025,2]},
 wrathnar:{name:'Đại Phủ Trảm',icon:'⚒',scaling:[.8,.95,.025,2]},
 zagreus:{name:'Vung Đao',icon:'ϟ',scaling:[.825,.975,.025,2],secondary:['magic',.65,0,1,1]},
};
const CARLIA_ENERGY_RESTORE={chance:7.5,perRank:2.5,missingRatio:.1};
const MUTANT_POISON={chance:15,turns:2,maxStacks:4,healthRatio:.02,resistLoss:.025};
const ELECTRIC_CHARGE={turns:2,maxStacks:3,healthRatio:.02};
function basic(id='samaira',rank=1){
 const r=Math.max(1,integer(rank,MAX_BASIC_RANK)),step=r-1;
 const {scaling,rangedScaling,secondary,rows,damageType='physical',...meta}=BASIC_ATTACKS[id]||BASIC_ATTACKS.samaira;
 const range=(type,lo,hi,increase,base)=>{
  const stat=type==='physical'?'strength':'innerPower';
  const part=scale=>({base,[stat]:Math.round((scale+increase*step)*1000)/1000});
  return {min:part(lo),max:part(hi)};
 };
 const [lo,hi,increase,base]=scaling;
 const skill={id:'attack',ownerId:id,rank:r,activation:'active',type:'action',kind:'enemy',range:1.5,cost:0,cd:0,art:{atlas:id,index:0,...(rows?{rows}:{})},...meta,damageType,[damageType]:range(damageType,lo,hi,increase,Array.isArray(base)?base[step]:base*step)};
 if(rangedScaling)skill.rangedPhysical=range('physical',...rangedScaling.slice(0,3),rangedScaling[3]*step);
 if(secondary){
  const [type,scale,growth,flat,startingFlat=0]=secondary;
  skill.secondary={type,...range(type,scale,scale,growth,startingFlat+flat*step)};
 }
 if(id==='fleurdelys')skill.waterMarkBonus={innerPower:.35+.025*step};
 if(id==='carlia')skill.energyRefrain={chance:CARLIA_ENERGY_RESTORE.chance+CARLIA_ENERGY_RESTORE.perRank*step,missingRatio:CARLIA_ENERGY_RESTORE.missingRatio};
 if(id==='sativa')skill.mutantPoison=MUTANT_POISON;
 if(id==='zagreus')skill.electricCharge=ELECTRIC_CHARGE;
 return skill;
}
function ability(p,id,rank=null){
 const n=nodeById(id);
 if(!n)return null;
 const r=integer(rank??state(p,n.ownerId).ranks[id],MAX_SKILL_RANK);
 if(!r)return null;
 const config=n.get(r);
 return {...n,...config,rank:r,type:config.type||'action'};
}
function learnReason(p,id,ownerId){
 const isBasic=id==='attack',n=nodeById(id);
 const owner=isBasic?ownerId:n?.ownerId;
 if(!Object.hasOwn(CATALOG,owner))return 'Kỹ năng không hợp lệ.';
 const s=state(p,owner),rank=isBasic?s.basicRank:s.ranks[id]||0,max=isBasic?MAX_BASIC_RANK:MAX_SKILL_RANK;
 if(!s.unlocked)return 'Đồng hành chưa mở khóa.';
 if(!isBasic&&s.level<n.level)return `Yêu cầu cấp ${n.level}.`;
 if(rank>=max)return 'Đã đạt bậc tối đa.';
 return points(s)?'':'Không còn điểm kỹ năng.';
}
function learn(p,id,ownerId){
 if(learnReason(p,id,ownerId))return false;
 if(id==='attack')p.companions.roster[ownerId].basicRank++;
 else{
  const s=p.companions.roster[nodeById(id).ownerId];
  s.ranks[id]=(s.ranks[id]||0)+1;
 }
 return true;
}
function assign(p,id,slot){const n=nodeById(id);if(!n)return false;const s=state(p,n.ownerId);if(!s.unlocked||slot<0||slot>3||!Number.isInteger(slot)||!s.ranks[id]||n.activation!=='active')return false;const prev=s.loadout.indexOf(id),old=s.loadout[slot];if(prev>=0)s.loadout[prev]=old;s.loadout[slot]=id;return true;}
function setParty(p,id){normalize(p);if(id!==null&&(!Object.hasOwn(CATALOG,id)||!p.companions.roster[id].unlocked))return false;p.companions.activeId=id;return true;}
function unlock(p,id){
 if(!Object.hasOwn(CATALOG,id))return false;
 const member=state(p,id),tokens=integer(p.companionTokens);
 if(member.unlocked||!tokens)return false;
 member.unlocked=true;
 p.companionTokens=tokens-1;
 return true;
}
function xpRoom(p,member){
 const cap=R.clampLevel(p.level);
 if(!member?.unlocked||member.level>cap||member.level===R.MAX_LEVEL)return 0;
 let room=(cap===R.MAX_LEVEL?0:R.xpRequired(cap)-1)-member.xp;
 for(let level=member.level;level<cap;level++)room+=R.xpRequired(level);
 return Math.max(0,room);
}
function grantXP(p,id,amount){
 const member=state(p,id),xp=Math.min(integer(amount),xpRoom(p,member));
 if(!xp)return {xp:0,levels:0};
 member.xp+=xp;
 return {xp,levels:normalize(p).roster[id].level-member.level};
}
function gainXP(p,id,amount){return grantXP(p,id,amount).levels;}
const TRAINING_MIN_LEVEL=10;
const TRAINING_PACKAGES=[{cost:200,xp:100},{cost:500,xp:275},{cost:1000,xp:575}];
function trainingOffer(p,id,xp){
 const pack=TRAINING_PACKAGES.find(option=>option.xp===xp);
 if(!pack)return null;
 const member=state(p,id),cap=R.clampLevel(p.level);
 const granted=Math.min(pack.xp,xpRoom(p,member));
 let reason='';
 if(cap<TRAINING_MIN_LEVEL)reason=`Cần đạt cấp ${TRAINING_MIN_LEVEL} để huấn luyện.`;
 else if(!member?.unlocked)reason='Đồng Hành chưa mở khóa.';
 else if(member.level===R.MAX_LEVEL)reason='Đồng Hành đã đạt cấp tối đa.';
 else if(!granted)reason=`Đồng Hành đã chạm giới hạn XP của nhân vật chính Lv.${cap}.`;
 else if(integer(p.relz,root.RemnantEconomy.MAX_RELZ)<pack.cost)reason='Không đủ Relz.';
 return {...pack,granted,reason};
}
function train(p,id,xp){
 const offer=trainingOffer(p,id,xp);
 if(!offer||offer.reason)return null;
 const result=grantXP(p,id,offer.granted);
 p.relz=integer(p.relz,root.RemnantEconomy.MAX_RELZ)-offer.cost;
 return result;
}
function makeActor(p,id='samaira'){const s=state(p,id);if(!s?.unlocked)return null;const d=CATALOG[id],a=C.makeActor(stats(p,id),{id:'companion-'+id,companionId:id,controllable:true,name:d.name,classId:id[0].toUpperCase()+id.slice(1),role:d.role,icon:d.icon||'⚓',team:'hero',x:3.2,y:7.5});a.basic=basic(id,s.basicRank);a.activeSkills=s.loadout.map(key=>ability(p,key));a.kit=[a.basic,...a.activeSkills.filter(Boolean)];return a;}
function summon(source,definition,point){const stat=key=>R.effectiveStat(source,key),a=C.makeActor({strength:stat('strength'),innerPower:stat('innerPower'),health:Math.max(1,Math.floor(source.maxhp*definition.health+1e-9)),armor:stat('armor')*definition.defense,magicResist:stat('magicResist')*definition.defense,accuracy:stat('accuracy')*definition.defense,evasion:stat('evasion')*definition.evasion,speed:6,agility:stat('agility'),energy:1,internalEnergy:0,critChance:stat('critChance'),critDamage:stat('critDamage'),damageReduction:0,omniVamp:0,level:source.level},{id:'summon-'+source.id,name:'Quỷ Cẩu',role:'Triệu hồi · Samaira',species:'soulHound',archetype:'guard',range:1.5,team:'hero',summonerId:source.id,summonTurns:definition.turns,createdSourceTurn:source.turnCount,x:point.x,y:point.y});a.basic={id:'attack',name:'Vuốt Quỷ Cẩu',activation:'active',type:'action',kind:'enemy',range:1.5,cost:0,cd:0,art:art(7),...physical(0,0,1),physical:{min:{base:stat('strength')*definition.min},max:{base:stat('strength')*definition.max}},status:{type:'bleed',turns:2,chance:definition.chance,requiresHit:true,healthRatioOverride:.03}};a.kit=[a.basic];return a;}
function scrollUseReason(p,companionId,scrollId){const item=root.RemnantEconomy.KNOWLEDGE_SCROLLS[scrollId];if(!item)return 'Cuộn sách không hợp lệ.';if(!Object.hasOwn(CATALOG,companionId))return 'Đồng hành không hợp lệ.';const s=state(p,companionId);if(!s.unlocked)return 'Đồng hành chưa mở khóa.';if(s.level>=R.MAX_LEVEL)return 'Đồng hành đã đạt cấp tối đa.';if(!xpRoom(p,s))return 'Đồng Hành đã chạm giới hạn XP của nhân vật chính.';if(integer(p.knowledgeScrolls?.[scrollId])<1)return 'Đã hết cuộn sách.';return '';}
function useScroll(p,companionId,scrollId){if(scrollUseReason(p,companionId,scrollId))return null;const item=root.RemnantEconomy.KNOWLEDGE_SCROLLS[scrollId];p.knowledgeScrolls[scrollId]--;return grantXP(p,companionId,item.xp);}
function portrait(id='samaira'){const d=CATALOG[id];return `<span class="companion-portrait-art companion-portrait-${d.id}" role="img" aria-label="${d.name}"></span>`;}
const battleUnits=ctx=>typeof ctx.actors==='function'?ctx.actors():ctx.actors||[];
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const showSkillEffect=(ctx,skill,source,target,phase='impact')=>ctx.emit?.('companionSkillFX',{skill,source,target,phase});
function neighbors(target,radius,ctx,include,limit){
 return battleUnits(ctx).filter(unit=>unit!==target&&unit.hp>0&&include(unit)&&distance(unit,target)<=radius+1e-9)
  .sort((a,b)=>distance(a,target)-distance(b,target)||String(a.id).localeCompare(String(b.id))).slice(0,limit);
}
function hitState(source,target,skill){
 return {
  nightmare:skill.nightmareEcho&&root.RemnantMind?.threat(source,target)?.stacks>0,
  spore:skill.sporeTransfer&&['sativaCurse','parasite'].some(type=>target.statuses[type]?.sourceId===source.id)
 };
}
function onHit(source,target,skill,state,ctx){
 const enemy=unit=>unit.team!==source.team;
 if(state.nightmare){
  const mind=root.RemnantMind,{radius,targets}=skill.nightmareEcho;
  for(const unit of neighbors(target,radius,ctx,u=>enemy(u)&&mind.threat(source,u)?.stacks>0,targets)){
   mind.addThreat(source,unit,ctx);
   showSkillEffect(ctx,skill,target,unit,'travel');
  }
 }
 if(state.spore){
  const {radius,targets,chance}=skill.sporeTransfer;
  for(const unit of neighbors(target,radius,ctx,enemy,targets)){
   if(C.applyEffect(source,unit,{type:'poison',turns:1,chance},ctx))showSkillEffect(ctx,skill,target,unit,'travel');
  }
 }
}
function markShield(source,skill,ctx){
 if(!skill.markShield)return;
 const [ally]=neighbors(source,Infinity,ctx,u=>u.team===source.team,1);
 if(ally){
  C.shield(source,ally,markShieldAmount(source,skill),skill.markShieldTurns,ctx,{separate:true});
  showSkillEffect(ctx,{id:'fleurdelys-mark-shield'},source,ally,'travel');
 }
}
function markShieldAmount(source,skill){
 return skill.markShield+(source.maxhp??R.effectiveStat(source,'health'))*skill.markShieldHealth;
}
function electricChargeDamage(source,target){
 const charge=source.buffs?.electricCharge;
 return charge&&source.team!==target.team?(target.maxhp??target.health??0)*charge.healthRatio*charge.stacks:0;
}
function basicPassiveHit(source,target,ctx,castState,random){
 if(source.hp<=0||source.team===target.team)return;
 const {energyRefrain,mutantPoison,electricCharge}=source.basic||{};
 if(energyRefrain&&!castState.energyRefrainRolled){
  castState.energyRefrainRolled=true;
  const missing=Math.max(0,source.maxMana-source.mana);
  if(missing>0&&R.statusSucceeds(energyRefrain,random))C.restoreEnergy(source,missing*energyRefrain.missingRatio,ctx);
 }
 if(mutantPoison&&target.hp>0){
  const old=target.statuses.mutantPoison;
  const stacks=Math.min(mutantPoison.maxStacks,(old?.sourceId===source.id?old.stacks:0)+1);
  C.applyEffect(source,target,{type:'mutantPoison',...mutantPoison,stacks},ctx);
 }
 if(electricCharge){
  const stacks=Math.min(electricCharge.maxStacks,(source.buffs.electricCharge?.stacks||0)+1);
  C.applyEffect(source,source,{type:'electricCharge',...electricCharge,stacks},ctx);
 }
}
function houndFollowUp(source,skill,target,ctx){
 if(!skill.houndOrder||target.hp<=0||source.hp<=0)return null;
 const dog=battleUnits(ctx).find(u=>u.summonerId===source.id&&u.species==='soulHound'&&u.hp>0&&distance(u,target)<=skill.houndOrder.range+1e-9&&(!ctx.lineClear||ctx.lineClear(u,target)));
 if(!dog)return null;
 const n=R.effectiveStat(source,'strength')*skill.houndOrder.scale;
 const pounce={...physical(n,n,0),id:'samaira-commanded-pounce',name:'Vồ Săn Hồn',kind:'enemy',activation:'active',type:'action'};
 showSkillEffect(ctx,pounce,dog,target,'travel');
 return C.attack(dog,target,pounce,ctx,{reaction:true});
}
function lifelineAfterHit(target,ctx){
 const link=target.buffs?.lifelineSong;
 if(!link||target.hp<=0||link.lastTurn===target.turnCount)return;
 const owner=battleUnits(ctx).find(u=>u.id===link.sourceId&&u.hp>0);
 if(!owner)return;
 link.lastTurn=target.turnCount;
 if(C.heal(target,(link.flat+(target.maxhp-target.hp)*link.ratio)*R.supportMultiplier(owner),ctx,{source:owner,kind:'lifeline'})){
  showSkillEffect(ctx,{id:'carlia-lifeline'},owner,target,'travel');
 }
}
function redirectDamage(target,amount,meta,ctx){
 if(meta.redirected||amount<=0)return 0;
 const strike=meta.strike;
 let guard=strike?.vanguardGuard;
 if(!guard){
  const oath=target.buffs?.vanguardOath;
  if(!oath)return 0;
  const owner=battleUnits(ctx).find(u=>u.id===oath.sourceId&&u!==target&&u.hp>0&&distance(u,target)<=oath.range+1e-9);
  if(!owner)return 0;
  delete target.buffs.vanguardOath;
  guard={owner,ratio:oath.ratio,seen:0,shared:0};
  if(strike)strike.vanguardGuard=guard;
  C.shield(owner,owner,oath.shield+owner.maxhp*oath.shieldRatio,1,ctx,{separate:true});
  showSkillEffect(ctx,{id:'wrathnar-vanguard'},target,owner,'travel');
 }
 if(guard.owner.hp<=0)return 0;
 guard.seen+=amount;
 const diverted=Math.floor(guard.seen*guard.ratio+1e-9)-guard.shared;
 guard.shared+=diverted;
 if(diverted)C.damage(guard.owner,diverted,{source:meta.source,type:meta.type,effect:'vanguardOath',redirected:true},ctx);
 return diverted;
}
function utility(source,skill,target,ctx){
 if(skill.buffs?.some(e=>e.type==='lifelineSong'||e.type==='vanguardOath')){
  if(!target||target===source||target.hp<=0||target.team!==source.team||distance(source,target)>skill.range+1e-9)return false;
 }
 if(!skill.stormRing)return;
 const center=ctx.castPoint;
 if(!Number.isFinite(center?.x)||!Number.isFinite(center.y)||distance(source,center)>skill.range+1e-9)return false;
 return C.applyEffect(source,source,{type:'stormRing',...skill.stormRing,x:center.x,y:center.y,radius:skill.radius,skill},ctx,{roll:false});
}
function crossesRing(from,to,ring){
 const dx=to.x-from.x,dy=to.y-from.y,x=from.x-ring.x,y=from.y-ring.y;
 const a=dx*dx+dy*dy,b=x*dx+y*dy,c=x*x+y*y-ring.radius**2;
 const discriminant=b*b-a*c;
 if(a<1e-10||discriminant<=1e-10)return false;
 const edge=Math.sqrt(discriminant);
 return [(-b-edge)/a,(-b+edge)/a].some(t=>t>1e-8&&t<=1+1e-8);
}
function forcedStep(unit,from,ctx){
 for(const source of battleUnits(ctx)){
  const ring=source.buffs?.stormRing;
  if(unit.hp<=0||source.hp<=0||source.team===unit.team||!ring||ring.lastTurn===source.turnCount||!crossesRing(from,unit,ring))continue;
  ring.lastTurn=source.turnCount;
  const part={magic:ring.base+R.effectiveStat(source,'innerPower')*ring.scale};
  C.damage(unit,R.finalDamageRange({min:part,max:part},source,unit).min,{source,type:'magic',effect:'stormRing'},ctx);
  const gloves=G.spellProc(source,unit,ring.skill,ctx.random||Math.random);
  if(gloves){const extra={magic:gloves};C.damage(unit,R.finalDamageRange({min:extra,max:extra},source,unit).min,{source,type:'magic',effect:'stormGloves'},ctx);}
  if(unit.hp>0)C.applyEffect(source,unit,{type:'slow',turns:1,power:ring.slow,chance:100},ctx);
  showSkillEffect(ctx,{id:'zagreus-storm-hit'},ring,unit,'travel');
 }
}
function skillBody(skill,stats){
 const ref=type=>R.effectNameHTML({type},stats),pct=n=>R.round2(n*100);
 const link=skill.buffs?.find(e=>e.type==='lifelineSong'),oath=skill.buffs?.find(e=>e.type==='vanguardOath');
 const clauses=[];
 if(skill.energyRefrain)clauses.push(`Nội tại: mỗi lần đánh thường hoặc dùng kỹ năng gây sát thương trúng ít nhất một địch, có ${skill.energyRefrain.chance}% xác suất hồi ${pct(skill.energyRefrain.missingRatio)}% Năng lượng đã mất.`);
 if(skill.mutantPoison){
  const p=skill.mutantPoison;
  clauses.push(`Nội tại: mỗi đòn đánh thường hoặc kỹ năng gây sát thương trúng địch có ${p.chance}% xác suất đặt 1 lớp ${ref('mutantPoison')} trong ${p.turns} lượt. Mỗi lớp gây sát thương Phép bằng ${pct(p.healthRatio)}% Máu tối đa địch ở đầu lượt và giảm ${pct(p.resistLoss)}% Kháng phép. Tối đa ${p.maxStacks} lớp, thêm lớp làm mới thời lượng.`);
 }
 if(skill.mutantPoisonBonus)clauses.push(`Tăng ${pct(skill.mutantPoisonBonus)}% sát thương lên mục tiêu đã có ${ref('mutantPoison')} trước đòn đánh.`);
 if(skill.electricCharge){
  const e=skill.electricCharge;
  clauses.push(`Nội tại: mỗi đòn đánh thường hoặc kỹ năng gây sát thương trúng địch thêm 1 lớp ${ref('electricCharge')} trong ${e.turns} lượt, tối đa ${e.maxStacks} lớp. Mỗi lớp có sẵn gây thêm sát thương Phép bằng ${pct(e.healthRatio)}% Máu tối đa của địch trúng đòn. Đánh trúng giữ các lớp và làm mới thời lượng.`);
 }
 if(skill.nightmareEcho)clauses.push(`Đánh trúng mục tiêu đã có ${ref('threat')}: thêm 1 lớp lên tối đa 2 kẻ địch khác đã mang dấu của Anastasia trong 1.8 m. Đủ 3 lớp sẽ gây ${ref('madness')} trong 1 lượt.`);
 if(skill.grappleReturn)clauses.push('Nếu đã dùng Dây Móc trong lượt này và chém trúng, có thể giật dây về vị trí bắn ban đầu trong 2.5 m nếu đường đi và điểm đáp còn trống.');
 if(link)clauses.push(`Liên kết với đồng đội qua ${ref('lifelineSong')} trong 2 lượt. Mỗi chu kỳ lượt của đồng đội, lần đầu bị đánh trúng và còn sống sẽ hồi ${link.flat} + ${pct(link.ratio)}% Máu đã mất.`);
 if(skill.psychicSever)clauses.push(`Tiêu hao ${ref('psychicSword')} để quét từ Cynthia tới kiếm. Chỉ các kẻ địch nằm dọc đoạn nối chịu đòn.`);
 if(skill.markShield)clauses.push(`Kích hoạt tối đa ${skill.waterMarkCap} ${ref('waterMark')}. Mỗi lần kích hoạt tạo ${Math.floor(markShieldAmount(stats,skill)+1e-9)} ${ref('shield')} trong ${skill.markShieldTurns} lượt cho đồng đội gần Fleurdelys nhất.`);
 if(skill.bloodSeal)clauses.push(`Kiểm tra trúng riêng cho hai nhát. Nếu nhát đầu trúng và mục tiêu còn dưới ${pct(skill.bloodSeal.threshold)}% Máu trước nhát thứ hai, nhát đó gây thêm ${pct(skill.bloodSeal.bonus)}% sát thương.`);
 if(skill.houndOrder)clauses.push(`Khi bắn trúng và Quỷ Cẩu cách mục tiêu tối đa 1.5 m, nó vồ thêm một nhát có kiểm tra trúng riêng, gây ${Math.floor(R.effectiveStat(stats,'strength')*skill.houndOrder.scale)} sát thương Vật lý trước giảm trừ.`);
 if(skill.sporeTransfer)clauses.push(`Đánh trúng địch đang chịu ${ref('sativaCurse')} hoặc ${ref('parasite')} của Sativa: ${skill.sporeTransfer.chance}% xác suất gây ${ref('poison')} trong 1 lượt cho từng mục tiêu trong tối đa 2 kẻ địch gần nhất trong 1.8 m.`);
 if(oath)clauses.push(`Bảo hộ qua ${ref('vanguardOath')} trong 2 lượt. Khi đồng đội trong 3 m nhận sát thương, chuyển ${pct(oath.ratio)}% sát thương sau giảm trừ và Khiên sang Wrathnar. Trước đó, anh nhận ${Math.floor(oath.shield+oath.shieldRatio*(stats.maxhp||stats.health||0))} ${ref('shield')} trong 1 lượt. Kích hoạt một lần.`);
 if(skill.stormRing){
  const ring=skill.stormRing;
  clauses.push(`Tạo ${ref('stormRing')} trong 2 lượt. Kẻ địch bị đẩy hoặc kéo qua rìa chịu ${Math.floor(ring.base+ring.scale*R.effectiveStat(stats,'innerPower'))} sát thương Phép trước giảm trừ và ${ref('slow')} 25% Tốc độ trong 1 lượt. Tối đa một lần mỗi lượt Zagreus.`);
 }
 return clauses.map(text=>`<p>${text}</p>`).join('');
}
function createUI(bridge){
 const $=s=>root.document.querySelector(s);let detail=null,chosen=null,pane='profile',scrollNotice='';
 const arrow='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>',backArrow='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 5-7 7 7 7M7 12h13"/></svg>';
 if(!$('[data-view="companions"]'))$('[data-view="character"]').insertAdjacentHTML('afterend','<button data-view="companions"><span>⚓</span>Đồng Hành</button>');
 if(!$('#nav-companion-points'))$('[data-view="companions"]').insertAdjacentHTML('beforeend','<b id="nav-companion-points" hidden></b>');
 if(!$('#companions-view'))$('#character-view').insertAdjacentHTML('afterend','<section id="companions-view" class="workspace-view" aria-label="Đồng Hành" hidden><div id="companion-content"></div></section>');
 const tip=skill=>`data-tooltip-heading="${esc(skill.name)}" data-tooltip="${esc(skill.name)}" data-tooltip-html="${esc(R.skillMetaHTML(skill)+R.skillBodyHTML(skill,stats(bridge.profile(),skill.ownerId||detail||'samaira')))}"`;
 const progress=s=>`<div class="companion-progress"><div><span>Cấp ${s.level}</span><b>${s.level===R.MAX_LEVEL?'Cấp tối đa':`${s.xp} / ${R.xpRequired(s.level)} XP`}</b></div><span class="xp-track"><i style="width:${s.level===R.MAX_LEVEL?100:s.xp/R.xpRequired(s.level)*100}%"></i></span></div>`;
 function training(host,onBack,trainerId){
  const trainer=trainerId==='petersen'?'DÂN QUÂN PETERSEN · LÀNG ARRAGONA':'ANDERSON · THÀNH SOLGAARD';
  const E=root.RemnantEconomy;
  const party=normalize(bridge.profile());
  const roster=Object.values(CATALOG).filter(d=>party.roster[d.id].unlocked).sort((a,b)=>a.name.localeCompare(b.name,'vi'));
  let selected=party.activeId||roster[0]?.id,pending=null,notice='';

  function buy(xp){
   const p=bridge.profile(),result=bridge.canEdit()&&train(p,selected,xp);
   pending=null;
   if(result){
    const member=state(p,selected);
    bridge.changed();
    notice=`${CATALOG[selected].name} nhận ${E.format(result.xp)} XP${result.levels?` · Lên cấp ${member.level}`:''}.`;
   }else notice='Không thể huấn luyện. Hãy kiểm tra Relz và giới hạn XP.';
   render('#training-title');
  }
  function render(focus='#training-title'){
   const p=bridge.profile(),member=selected?state(p,selected):null,canEdit=bridge.canEdit();
   const offers=member?TRAINING_PACKAGES.map(({xp})=>trainingOffer(p,selected,xp)):[];
   const confirmation=pending&&offers.find(offer=>offer.xp===pending);
   const blocked=!canEdit?'Chỉ huấn luyện ngoài chiến đấu.':offers[0]?.granted===0?offers[0].reason:'';
   host.innerHTML=`<div class="coach-heading training-heading"><div>
    <span class="eyebrow">${trainer}</span><h2 id="training-title" tabindex="-1">Huấn luyện Đồng Hành</h2>
   </div><div class="shop-wallet training-wallet">${E.walletHTML(p.relz)}</div></div>
   ${member?`<p>Chọn Đồng Hành và gói XP. Giới hạn theo cấp nhân vật chính là Lv.${p.level}.</p>
   <div class="training-roster" role="group" aria-label="Chọn Đồng Hành">${roster.map(d=>`<button type="button" data-training-companion="${d.id}" aria-pressed="${selected===d.id}">
    <span class="training-portrait" aria-hidden="true">${portrait(d.id)}</span><span>${esc(d.name)}</span>
   </button>`).join('')}</div>
   <section class="training-workbench" aria-label="Gói huấn luyện">
    <h3>${esc(CATALOG[selected].name)}</h3>${progress(member)}
    <div class="training-packages">${offers.map(({xp,cost,granted,reason})=>`<button type="button" data-training-package="${xp}" ${reason||!canEdit?'disabled':''}>
     <strong>+${xp} XP</strong><span>${E.format(cost)} Relz</span>
     ${reason==='Không đủ Relz.'&&!blocked?`<small>${reason}</small>`:granted>0&&granted<xp?`<small>Thực nhận ${granted} XP</small>`:''}
    </button>`).join('')}</div>
    ${blocked?`<p>${esc(blocked)}</p>`:''}
    ${confirmation?`<div class="training-confirm" role="group" aria-label="Xác nhận huấn luyện" tabindex="-1">
     <p>Gói ${confirmation.xp} XP vượt giới hạn. ${esc(CATALOG[selected].name)} sẽ nhận <b>${confirmation.granted} XP</b> với giá <b>${E.format(confirmation.cost)} Relz</b>.</p>
     <div class="world-dialog-actions"><button type="button" id="training-cancel">Hủy</button><button type="button" class="primary" id="training-confirm">Xác nhận</button></div>
    </div>`:''}
    ${notice?`<p class="training-notice" role="status">${esc(notice)}</p>`:''}
   </section>`:'<p>Chưa có Đồng Hành nào mở khóa.</p>'}
   <div class="world-dialog-actions"><button type="button" id="training-back">← Quay lại Anderson</button></div>`;
   host.querySelectorAll('[data-training-companion]').forEach(button=>button.onclick=()=>{
    selected=button.dataset.trainingCompanion;pending=null;notice='';render(`[data-training-companion="${selected}"]`);
   });
   host.querySelectorAll('[data-training-package]').forEach(button=>button.onclick=()=>{
    const xp=Number(button.dataset.trainingPackage),offer=trainingOffer(bridge.profile(),selected,xp);
    if(!offer||offer.reason||!bridge.canEdit())return;
    if(offer.granted<xp){pending=xp;notice='';render('.training-confirm');}
    else buy(xp);
   });
   const confirm=host.querySelector('#training-confirm');
   if(confirm){
    confirm.onclick=()=>buy(confirmation.xp);
    host.querySelector('#training-cancel').onclick=()=>{pending=null;render(`[data-training-package="${confirmation.xp}"]`);};
   }
   host.querySelector('#training-back').onclick=onBack;
   host.querySelector(focus)?.focus();
  }
  render();
 }
 function scrolls(p,id,canEdit){const E=root.RemnantEconomy;return `<section class="companion-scrolls" aria-label="Cuộn Sách Tri Thức"><div class="companion-scroll-heading"><h3>Cuộn Sách Tri Thức</h3><span>XP Đồng Hành</span></div><div class="companion-scroll-grid">${Object.values(E.KNOWLEDGE_SCROLLS).map(item=>{const count=integer(p.knowledgeScrolls?.[item.id]),reason=!canEdit?'Kết thúc giao tranh để sử dụng.':scrollUseReason(p,id,item.id),color=root.RemnantProgression.RARITIES.find(r=>r.id===item.rarity).color;return `<span class="companion-scroll-wrap" data-scroll-entry="${item.id}" tabindex="0" data-tooltip-style="item" data-tooltip-heading="${esc(item.name)}" data-tooltip="${esc(item.name)}" data-tooltip-html="${esc(E.scrollDetails(item.id)+(reason?'<p>'+esc(reason)+'</p>':''))}"><button class="companion-scroll" data-companion-scroll="${item.id}" style="--rarity:${color}" aria-label="Dùng ${item.name}, +${item.xp} XP, có ${count}" ${reason?'disabled':''}><span class="companion-scroll-art">${root.RemnantItemArt.consumable(item.id)}<b>${count}</b><small>${item.tier}</small></span><strong>+${item.xp} XP</strong></button></span>`;}).join('')}</div><p class="companion-scroll-notice" role="status" aria-live="polite">${esc(scrollNotice)}</p></section>`;}
 function focus(selector){$('#companion-content').querySelector(selector)?.focus({preventScroll:true});}
 function changed(selector){bridge.changed();render();if(selector)focus(selector);}
 function revealSkill(){if(root.matchMedia?.('(max-width:600px)').matches)$('#companion-skill-detail').scrollIntoView({block:'start',behavior:root.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}
 function unlockButton(p,d,canEdit){
  const reason=!canEdit?'Kết thúc giao tranh để mở khóa Đồng Hành.':'Cần 1 Lệnh Bài Hiệu Triệu.';
  return `<button type="button" class="companion-join companion-unlock" data-companion-unlock="${d.id}" aria-label="Mở khóa ${esc(d.name)}" data-tooltip-style="item" data-tooltip="Lệnh Bài Hiệu Triệu" data-tooltip-html="${esc(root.RemnantEconomy.companionTokenDetails())}" ${!canEdit||!p.companionTokens?`disabled aria-description="${reason}"`:''}>Mở khóa</button>`;
 }
 function tokenBalance(p){
  const {id,name}=root.RemnantEconomy.COMPANION_TOKEN;
  return `<span class="companion-token-balance"><span class="companion-token-icon">${root.RemnantItemArt.consumable(id)}</span><span>${name}</span><b data-companion-token-count>${root.RemnantEconomy.format(p.companionTokens)}</b></span>`;
 }
 function skillRow(p,id,s,can,node=null){
  const key=node?.id||'attack',rank=node?s.ranks[key]||0:s.basicRank,max=node?MAX_SKILL_RANK:MAX_BASIC_RANK;
  const skill=node?ability(p,key,Math.max(1,rank)):basic(id,s.basicRank);
  const reason=learnReason(p,key,id),locked=node&&s.level<node.level;
  const label=node?`Lv.${node.level} · ${node.activation==='passive'?'Bị động':'Chủ động'}`:'Đòn thường · Luôn có';
  const marks=Array.from({length:max},(_,i)=>`<i class="${i<rank?'filled':''}"></i>`).join('');
  return `<div class="companion-node ${node?'':'basic'} ${chosen===key?'is-selected':''} ${locked?'node-locked':''}">
   <button ${node?`data-companion-skill="${key}"`:'data-companion-basic'} aria-pressed="${chosen===key}" ${tip(skill)}>${R.skillIconHTML(skill)}<span>${skill.name}<small>${label}<span class="companion-rank-marks" aria-label="Bậc ${rank} trên ${max}">${marks}</span></small></span></button>
   <button class="companion-learn" data-companion-learn="${key}" aria-label="Nâng ${skill.name}" ${reason||!can?'disabled':''} data-tooltip-heading="${esc(skill.name)}" data-tooltip="${esc(reason||'Dùng 1 điểm để học hoặc nâng kỹ năng')}">+</button>
  </div>`;
 }
 function render(){
  const p=bridge.profile();if(!p)return;const party=normalize(p),host=$('#companion-content'),canEdit=bridge.canEdit();
  if(!detail){
   const member=party.activeId&&CATALOG[party.activeId],available=Object.values(party.roster).filter(s=>s.unlocked).length;
   host.innerHTML=`<header class="companion-page-heading"><div><span class="eyebrow">HÀNH TRÌNH / ĐỒNG HÀNH</span><h1>Đồng Hành</h1><p>Chọn một người đồng hành bước vào trận chiến cùng bạn.</p></div><div class="companion-roster-meta">${tokenBalance(p)}<span class="companion-count">${available} đã mở khóa</span></div></header><section class="companion-party-summary" aria-label="Đội hình hiện tại"><span class="companion-summary-icon">${member?portrait(member.id):root.RemnantRules.skillIconHTML(basic())}</span><div><span class="eyebrow">ĐỘI HÌNH HIỆN TẠI · ${member?'1':'0'}/1</span><strong>${member?member.name:'Chưa có đồng hành trong đội'}</strong><small>${member?`Cấp ${party.roster[member.id].level} · Sẵn sàng cùng bạn chiến đấu`:available?'Bấm Vào Đội trên chân dung để chọn người đồng hành.':'Nhận Lệnh Bài Hiệu Triệu khi hoàn thành Chính tuyến 1.'}</small></div>${member?`<button class="companion-secondary" data-companion="${member.id}">Xem hồ sơ ${arrow}</button>`:'<span class="companion-capacity">Tối đa 1 đồng hành</span>'}</section><div class="companion-roster-heading"><h2>Danh sách đồng hành</h2><span>${Object.keys(CATALOG).length} nhân vật</span></div><div class="companion-grid">${Object.values(CATALOG).sort((a,b)=>Number(party.roster[b.id].unlocked)-Number(party.roster[a.id].unlocked)||a.name.localeCompare(b.name,'vi',{sensitivity:'base'})||a.id.localeCompare(b.id)).map(d=>{const s=party.roster[d.id],active=party.activeId===d.id,spare=s.unlocked?points(s):0;return `<article data-companion-card="${d.id}" class="companion-card ${s.unlocked?'':'is-locked'} ${spare?'has-skill-points':''}"><div class="companion-art-wrap"><button class="companion-open" data-companion="${d.id}" aria-label="Xem ${d.name}">${portrait(d.id)}</button><span class="companion-status ${active?'in-party':''}">${!s.unlocked?'Chưa mở khóa':active?'Đang trong đội':'Sẵn sàng'}</span>${active?'<i class="equipped-dot companion-party-dot" aria-label="Đang trong đội"></i>':''}${spare?`<span class="companion-skill-alert" tabindex="0" data-companion-points="${d.id}" data-tooltip-heading="Điểm kỹ năng chưa dùng" data-tooltip="${esc(d.name)} còn ${spare} điểm kỹ năng chưa dùng."><i aria-hidden="true">✦</i> ${spare} điểm</span>`:''}${s.unlocked?`<button class="companion-join" data-party="${d.id}" ${!canEdit?'disabled':''}>${active?'Rời Đội':'+ Vào Đội'}</button>`:unlockButton(p,d,canEdit)}</div><button class="companion-card-name" data-companion="${d.id}"><span><strong>${d.name}</strong><small>${d.role}</small></span>${arrow}</button><div class="companion-card-footer"><span>Lv.${s.level}</span><span>${spare?`${spare} điểm chưa dùng`:s.unlocked?'Đã dùng hết điểm':'Cần 1 Lệnh Bài'}</span></div></article>`;}).join('')}</div>`;
   return;
  }
  const s=party.roster[detail],d=CATALOG[detail],values=stats(p,detail),can=canEdit&&s.unlocked,active=party.activeId===detail;
  const selected=nodesFor(detail).find(n=>n.id===chosen),equippable=selected?.activation==='active'&&(s.ranks[chosen]||0)>0;
  host.innerHTML=`
   <header class="companion-detail-heading"><button class="companion-back companion-secondary" data-companion-back>${backArrow}<span>Đồng Hành</span></button><div class="companion-heading-title"><h1>${d.name}</h1><p>${d.role}</p></div><span class="companion-heading-state ${active?'in-party':''}"><i></i>${active?'Đang trong đội':s.unlocked?'Chưa vào đội':'Chưa mở khóa'}</span></header>
   <div class="companion-detail-tabs" role="tablist" aria-orientation="horizontal" aria-label="Nội dung đồng hành"><button role="tab" id="companion-tab-profile" data-companion-tab="profile" tabindex="${pane==='profile'?0:-1}" aria-controls="companion-profile" aria-selected="${pane==='profile'}">Hồ sơ & chỉ số</button><button role="tab" id="companion-tab-skills" data-companion-tab="skills" tabindex="${pane==='skills'?0:-1}" aria-controls="companion-workbench" aria-selected="${pane==='skills'}">Trang bị &amp; Kỹ năng <span>${points(s)}</span></button></div>
   <div class="companion-detail ${s.unlocked?'':'is-locked'}" data-companion-pane="${pane}">
   <div id="companion-profile" class="companion-profile">
   <section class="companion-splash">${portrait(detail)}<span class="companion-portrait-level">Lv.${s.level}</span>${s.unlocked?`<button data-party="${detail}" ${!can?'disabled':''}>${active?'Rời Đội':'Vào Đội'}</button>`:unlockButton(p,d,canEdit)}</section>
   <section class="companion-stat-panel">${s.unlocked?'':`<p class="companion-unlock-hint">Cần 1 Lệnh Bài Hiệu Triệu để mở khóa. Đang có ${root.RemnantEconomy.format(p.companionTokens)}.</p>`}${progress(s)}${scrolls(p,detail,canEdit)}<div class="companion-panel-heading"><h2>Chỉ số hiện tại</h2><span>Gồm trang bị và bị động</span></div><div class="companion-stat-grid">${statSchema(detail).map(([key,label,help])=>`<div class="stat-row" tabindex="0" data-tooltip-heading="${label}" data-tooltip="${esc(help)}"><span>${label}</span><b data-companion-stat="${key}">${key==='speed'?R.round2(values[key])+' m':root.RemnantProgression.formatStat(key,values[key])}</b></div>`).join('')}</div></section></div>
   <section id="companion-workbench" class="companion-skills companion-workbench">
   ${G.panel(p,detail,s,canEdit)}
   <div class="companion-panel-heading companion-workbench-heading"><h2>Kỹ năng</h2><span class="companion-points-label"><b class="companion-points">${points(s)}</b> điểm chưa dùng</span></div>
   <section class="companion-loadout-panel" aria-label="Kỹ năng mang theo"><div><h3>Mang vào chiến đấu</h3></div><div class="companion-loadout">${s.loadout.map((id,i)=>{const a=ability(p,id);return `<button data-companion-slot="${i}" class="${equippable?'can-equip':''}" aria-label="Ô ${i+3}: ${a?a.name:'Chưa gắn kỹ năng'}" ${a?tip(a):''} ${!can?'disabled':''}><span class="companion-slot-icon">${a?R.skillIconHTML(a):'<span class="companion-slot-plus">+</span>'}<small>${i+3}</small></span><span class="companion-slot-name">${a?a.name:'Ô trống'}</span></button>`;}).join('')}</div><p class="companion-loadout-hint ${equippable?'is-actionable':''}" aria-live="polite">${equippable?`Chọn ô 3–6 để gắn <b>${esc(selected.name)}</b>.`:''}</p></section>
   <div class="companion-learning-layout"><section class="companion-skill-list"><div class="companion-list-title"><h3>Cây kỹ năng</h3><span>Kỹ năng ${MAX_SKILL_RANK} bậc · Đòn thường ${MAX_BASIC_RANK} bậc</span></div><div class="companion-tree">${skillRow(p,detail,s,can)}${nodesFor(detail).map(n=>skillRow(p,detail,s,can,n)).join('')}</div></section>
   <aside id="companion-skill-detail" class="companion-skill-inspector" aria-label="Chi tiết kỹ năng">${chosen?`<button class="companion-inspector-back companion-secondary" data-companion-tree>${backArrow} Cây kỹ năng</button>`+skillDetail(p,chosen,can):'<p class="companion-inspector-empty">Chọn kỹ năng để xem bậc hiện tại và bậc tiếp theo.</p>'}</aside></div>${!canEdit?'<p class="companion-edit-note">Hoàn thành giao tranh để chỉnh đội hình và kỹ năng.</p>':''}</section></div>`;
 }
 function skillDetail(p,id,can){
  const isBasic=id==='attack',n=nodeById(id),s=state(p,detail);
  const rank=isBasic?s.basicRank:s.ranks[id]||0,max=isBasic?MAX_BASIC_RANK:MAX_SKILL_RANK;
  const at=r=>isBasic?basic(detail,r):ability(p,id,r);
  const skill=at(Math.max(1,rank)),next=rank>0&&rank<max?at(rank+1):null;
  const reason=learnReason(p,id,detail),values=stats(p,detail),slots=!isBasic&&rank&&n.activation==='active';
  return `<div class="companion-inspector-title">${R.skillIconHTML(skill)}<div><span class="eyebrow">${rank?'BẬC '+rank+' / '+max:'CHƯA HỌC'}</span><h3>${skill.name}</h3></div></div>
   ${R.skillMetaHTML(skill)}<section class="companion-current-rank"><h4>${rank?'Hiện tại · Bậc '+rank:'Khi học · Bậc 1'}</h4>${R.skillBodyHTML(skill,values)}</section>
   ${next?`<details class="companion-next-rank"><summary>Bậc tiếp theo · ${rank+1}<span>+</span></summary>${R.skillBodyHTML(next,values)}</details>`:''}
   <div class="companion-inspector-actions"><button class="companion-upgrade" data-companion-learn="${id}" ${reason||!can?'disabled':''}>${rank>=max?'Đã đạt bậc tối đa':rank?'Nâng bậc · 1 điểm':'Học kỹ năng · 1 điểm'}</button>${reason&&rank<max?`<p>${esc(reason)}</p>`:''}</div>
   ${slots?`<div class="companion-assign-actions"><h4>Gắn vào ô chiến đấu</h4><div>${[0,1,2,3].map(i=>`<button data-companion-equip="${i}" ${!can?'disabled':''} aria-label="Gắn ${skill.name} vào ô ${i+3}">Ô ${i+3}${s.loadout[i]===id?' ✓':''}</button>`).join('')}</div></div>`:isBasic?'<p class="companion-inspector-note">Đòn đánh thường luôn ở ô 2. Bậc 1 có sẵn.</p>':n.activation==='passive'?'<p class="companion-inspector-note">Bị động tự áp dụng sau khi học, không chiếm ô kỹ năng.</p>':''}`;
 }
 $('#companion-content').addEventListener('click',event=>{
  const p=bridge.profile(),scroll=event.target.closest('[data-companion-scroll]'),tree=event.target.closest('[data-companion-tree]'),open=event.target.closest('[data-companion]'),back=event.target.closest('[data-companion-back]'),tab=event.target.closest('[data-companion-tab]'),join=event.target.closest('[data-party]'),openLock=event.target.closest('[data-companion-unlock]'),learnButton=event.target.closest('[data-companion-learn]'),basicButton=event.target.closest('[data-companion-basic]'),skill=event.target.closest('[data-companion-skill]'),slot=event.target.closest('[data-companion-slot],[data-companion-equip]');
  if(scroll){if(!bridge.canEdit())return bridge.notify('Kết thúc giao tranh để sử dụng cuộn sách.');const result=useScroll(p,detail,scroll.dataset.companionScroll);if(result){scrollNotice=`+${result.xp} XP cho ${CATALOG[detail].name}${result.levels?` · Lên cấp ${state(p,detail).level}!`:''}`;changed('[data-scroll-entry="'+scroll.dataset.companionScroll+'"]');}}
  else if(event.target.closest('[data-companion-gear-upgrade]')){
   const itemId=event.target.closest('[data-companion-gear-upgrade]').dataset.companionGearUpgrade;
   if(bridge.canEdit()&&G.upgrade(p,detail,itemId)){
    root.RemnantUI.hideTooltip();
    bridge.notify('Đã nâng '+G.items(detail).find(item=>item.id===itemId).name+'.');
    changed(`[data-companion-gear-info="${itemId}"]`);
   }
  }
  else if(event.target.closest('[data-companion-gear-info]')){
   root.RemnantUI.showTooltip(event.target.closest('[data-companion-gear-info]'),true);
  }
  else if(tree){const node=$('#companion-content').querySelector(chosen==='attack'?'[data-companion-basic]':`[data-companion-skill="${chosen}"]`);node?.focus({preventScroll:true});node?.scrollIntoView({block:'center',behavior:'auto'});}
  else if(open){detail=open.dataset.companion;scrollNotice='';chosen=null;pane='profile';render();focus('[data-companion-back]');}
  else if(back){const id=detail;detail=null;chosen=null;render();focus(`[data-companion="${id}"]`);}
  else if(tab){pane=tab.dataset.companionTab;render();focus(`[data-companion-tab="${pane}"]`);}
  else if(openLock){
   if(!bridge.canEdit())return bridge.notify('Kết thúc giao tranh để mở khóa Đồng Hành.');
   const id=openLock.dataset.companionUnlock;
   if(unlock(p,id)){bridge.notify(`Đã mở khóa ${CATALOG[id].name}.`);changed(`[data-party="${id}"]`);}
  }
  else if(join){if(!bridge.canEdit())return bridge.notify('Kết thúc giao tranh để chỉnh đội hình.');const id=join.dataset.party;if(setParty(p,p.companions.activeId===id?null:id))changed(`[data-party="${id}"]`);}
  else if(learnButton){if(bridge.canEdit()&&learn(p,learnButton.dataset.companionLearn,detail)){chosen=learnButton.dataset.companionLearn;changed(chosen==='attack'?'[data-companion-basic]':`[data-companion-skill="${chosen}"]`);}}
  else if(basicButton){chosen='attack';render();focus('[data-companion-basic]');revealSkill();}
  else if(skill){chosen=skill.dataset.companionSkill;render();focus(`[data-companion-skill="${chosen}"]`);revealSkill();}
  else if(slot){const index=Number(slot.dataset.companionSlot??slot.dataset.companionEquip);if(chosen&&bridge.canEdit()&&assign(p,chosen,index))changed(`[data-companion-slot="${index}"]`);else if(!chosen&&state(p,detail).loadout[index]){chosen=state(p,detail).loadout[index];render();focus(`[data-companion-slot="${index}"]`);}}
 });
 $('#companion-content').addEventListener('keydown',event=>{const tab=event.target.closest('[data-companion-tab]');if(tab&&['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){event.preventDefault();pane=event.key==='Home'?'profile':event.key==='End'?'skills':pane==='profile'?'skills':'profile';render();focus(`[data-companion-tab="${pane}"]`);}});
 return {render,training,reset(){detail=null;chosen=null;pane='profile';scrollNotice='';}};
}
root.RemnantCompanions={MAX_SKILL_RANK,MAX_BASIC_RANK,CATALOG,NODES,SATIVA_NODES,ZAGREUS_NODES,ROBIN_NODES,WRATHNAR_NODES,CARLIA_NODES,BRUNO_NODES,FLEURDELYS_NODES,CYNTHIA_NODES,ANASTASIA_NODES,nodesFor,statSchema,normalize,state,points,unspentPoints,stats,basic,ability,learnReason,learn,assign,setParty,unlock,gainXP,grantXP,TRAINING_MIN_LEVEL,trainingOffer,train,scrollUseReason,useScroll,makeActor,summon,portrait,createUI,hitState,onHit,basicPassiveHit,electricChargeDamage,markShield,houndFollowUp,lifelineAfterHit,redirectDamage,utility,forcedStep,skillBody};
})(globalThis);

;
/* psychic.js */
(function(root){
'use strict';
const R=root.RemnantRules,C=root.RemnantCombat;
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),point=a=>({x:a.x,y:a.y});
const all=ctx=>typeof ctx.actors==='function'?ctx.actors():ctx.actors||[];
const emit=(ctx,type,data)=>ctx.emit?.(type,data);
function anchor(unit){const a=unit.buffs?.psychicSword;return unit.hp>0&&a?.turns>0?a:null;}
function usableAnchor(unit,limit=4){const a=anchor(unit);return a&&distance(unit,a)<=limit+1e-9?a:null;}
function sourcePoint(unit,skill){return skill.psychicOrigin&&skill.sourceMode==='anchor'?(usableAnchor(unit)||unit):unit;}
function consume(unit,ctx){const a=anchor(unit);if(!a)return false;delete unit.buffs.psychicSword;emit(ctx,'expire',{target:unit,type:'psychicSword',effect:a});return true;}
function isPincer(unit,target,ctx={}){const a=usableAnchor(unit);if(!a||!target||ctx.lineClear&&(!ctx.lineClear(unit,target)||!ctx.lineClear(a,target)))return false;const d=distance(unit,target),e=distance(a,target);if(d<.05||e<.05||d>1.5+1e-9||e>1.5+1e-9)return false;return ((unit.x-target.x)*(a.x-target.x)+(unit.y-target.y)*(a.y-target.y))/(d*e)<=-.5+1e-9;}
function previewSkill(unit,target,skill,ctx={}){if(skill.ownerId!=='cynthia'||skill.psychicPrepared)return skill;const origin=point(sourcePoint(unit,skill)),pincer=skill.psychicPincer&&isPincer(unit,target,ctx);return {...skill,castOrigin:origin,fromPsychic:!!(skill.psychicOrigin&&skill.sourceMode==='anchor'),pincerReady:!!pincer,guaranteedHit:!!pincer,ignoreArmor:pincer?.25:skill.ignoreArmor||0};}
function release(unit,skill,targets,ctx){
 if(skill.psychicSever&&!skill.psychicPrepared){
  if(severReason(unit,ctx))return {...skill,psychicPrepared:true,psychicInvalid:true};
  consume(unit,ctx);
  return {...skill,psychicPrepared:true};
 }
 if(skill.psychicPrepared||!skill.ownerId?.startsWith('cynthia'))return skill;const from=skill.psychicOrigin&&skill.sourceMode==='anchor';if(from&&!usableAnchor(unit))return {...skill,psychicPrepared:true,psychicInvalid:true};const prepared={...previewSkill(unit,targets[0],skill,ctx),psychicPrepared:true};if(from||prepared.pincerReady)consume(unit,ctx);return prepared;}
function create(unit,ctx,origin=unit){if(!unit.passives?.psychicSword||unit.hp<=0||anchor(unit))return false;return C.applyEffect(unit,unit,{type:'psychicSword',turns:3,...point(origin)},ctx,{roll:false});}
function onHit(unit,target,skill,ctx){if(skill.psychicCreate&&!skill.fromPsychic)create(unit,ctx,skill.castOrigin||unit);if(skill.psychicForce&&target.hp>0){const pull=skill.forceMode==='pull';C.applyEffect(unit,target,{type:pull?'pull':'knockback',fixedDistance:pull?1:undefined,distance:1.5,origin:skill.castOrigin||point(unit)},ctx,{roll:false});}}
function guardMultiplier(unit){return unit.passives?.psychicGuard&&usableAnchor(unit,1.5)&&unit.passiveCooldowns?.psychicGuardTurn!==unit.turnCount?1-unit.passives.psychicGuard:1;}
function guard(unit,ctx){const multiplier=guardMultiplier(unit);if(multiplier<1){unit.passiveCooldowns.psychicGuardTurn=unit.turnCount;consume(unit,ctx);emit(ctx,'psychicGuard',{target:unit,power:1-multiplier});}return multiplier;}
function wireReason(unit,ctx){const a=usableAnchor(unit,3);if(!a)return 'Cần Tâm Kiếm trong 3 m.';if(distance(unit,a)<.2)return 'Hãy di chuyển ra xa Tâm Kiếm để giăng tơ.';if(ctx.lineClear&&!ctx.lineClear(unit,a))return 'Đường tơ bị vật cản che khuất.';return '';}
function swapReason(unit,ctx){const a=usableAnchor(unit,2.5);if(!a)return 'Cần Tâm Kiếm trong 2.5 m.';if(unit.statuses.root||unit.statuses.entangle||unit.statuses.freeze||unit.statuses.stun||R.effectiveStat(unit,'speed')===0)return 'Không thể hoán vị khi bị ngăn di chuyển.';if(distance(unit,a)<.05)return 'Tâm Kiếm đang cùng vị trí với bản thân.';if(ctx.moveAllowed&&!ctx.moveAllowed(unit,unit,a))return 'Không thể vượt Giới Hạn Tâm Linh.';if(ctx.terrainFree&&!ctx.terrainFree(a))return 'Vị trí Tâm Kiếm bị vật cản chặn.';if(all(ctx).some(u=>u!==unit&&u.hp>0&&distance(u,a)<.78))return 'Vị trí Tâm Kiếm đang bị chiếm.';return '';}
function severReason(unit,ctx){
 const a=usableAnchor(unit,4);
 if(!a)return 'Cần Tâm Kiếm trong 4 m.';
 if(distance(unit,a)<.05)return 'Hãy di chuyển ra xa Tâm Kiếm.';
 return ctx.lineClear&&!ctx.lineClear(unit,a)?'Đường nối với Tâm Kiếm bị vật cản chặn.':'';
}
function reason(unit,skill,ctx){return skill.psychicSever?severReason(unit,ctx):skill.psychicWire?wireReason(unit,ctx):skill.psychicSwap?swapReason(unit,ctx):'';}
function utility(unit,skill,ctx){if(skill.psychicWire){if(wireReason(unit,ctx))return false;const a=anchor(unit);C.applyEffect(unit,unit,{type:'psychicWire',turns:skill.wireTurns,a:point(unit),b:point(a),skill:{...skill,kind:'trap',psychicWire:false,psychicPrepared:true}},ctx,{roll:false});}
 if(skill.psychicSwap){if(swapReason(unit,ctx))return false;const a=anchor(unit),from=point(unit),to=point(a);Object.assign(unit,to);Object.assign(a,from);emit(ctx,'psychicSwap',{target:unit,from,to});}return true;}
function segmentHit(from,to,a,b){const dx=to.x-from.x,dy=to.y-from.y,sx=b.x-a.x,sy=b.y-a.y,den=dx*sy-dy*sx,length=sx*sx+sy*sy;if(Math.hypot(dx,dy)<1e-6||length<1e-8)return null;const cross=(from.x-a.x)*sy-(from.y-a.y)*sx,proj=((from.x-a.x)*sx+(from.y-a.y)*sy)/length;if(Math.abs(cross)/Math.sqrt(length)<.06&&proj>=0&&proj<=1)return 0;if(Math.abs(den)<1e-9)return null;const t=((a.x-from.x)*sy-(a.y-from.y)*sx)/den,u=((a.x-from.x)*dy-(a.y-from.y)*dx)/den;return t>=-1e-9&&t<=1+1e-9&&u>=-1e-9&&u<=1+1e-9?Math.max(0,t):null;}
function triggerWires(target,from,ctx){if(target.hp<=0)return false;let triggered=false;const hits=all(ctx).filter(u=>u.hp>0&&u.team!==target.team&&u.buffs?.psychicWire).map(owner=>({owner,wire:owner.buffs.psychicWire})).map(o=>({...o,t:segmentHit(from,target,o.wire.a,o.wire.b)})).filter(o=>o.t!==null).sort((a,b)=>a.t-b.t);for(const {owner,wire,t}of hits){if(target.hp<=0)break;if(owner.buffs.psychicWire!==wire)continue;triggered=true;delete owner.buffs.psychicWire;const end=point(target);Object.assign(target,{x:from.x+(end.x-from.x)*t,y:from.y+(end.y-from.y)*t});const result=C.attack(owner,target,wire.skill,ctx);emit(ctx,'psychicTrip',{source:owner,target,wire,result});if(target.hp>0&&!target.statuses.root&&!target.statuses.stun&&!target.statuses.freeze)Object.assign(target,end);else break;}return triggered&&(target.hp<=0||!!target.statuses.root||!!target.statuses.stun||!!target.statuses.freeze);}
function basicDescription(){return '<p><b>Nội tại — Tâm Kiếm</b></p><p>Đánh thường hoặc Lưu Ảnh Trảm từ bản thân khi đánh trúng và chưa có Tâm Kiếm sẽ để lại một lưỡi kiếm ảo tại vị trí ra đòn. Tối đa 1 Tâm Kiếm, tồn tại 3 lượt.</p><p>Có thể tương tác với Tâm Kiếm trong 4 m. Với kỹ năng cho chọn nguồn, tầm và hướng tác động tính từ nguồn đã chọn; tấn công từ Tâm Kiếm tiêu hao nó khi tung chiêu dù trúng hay trượt. Kỹ năng sử dụng hoặc tiêu hao Tâm Kiếm không tạo lại nó trong cùng lần thi triển.</p><p>Hoán vị giữ thời lượng còn lại. Thế Kẹp Kiếm cần đối thủ cách cả hai nguồn tối đa 1.5 m, với góc tại đối thủ từ 120° trở lên.</p>';}
function body(skill,stats,target){const out=[],ref=type=>R.effectNameHTML({type},stats);if(skill.psychicBasic)out.push(basicDescription());if(skill.psychicOrigin)out.push(`Chọn nguồn: bản thân hoặc ${ref('psychicSword')}.`);if(skill.psychicForce)out.push('Khi đánh trúng: Đẩy ra xa nguồn tối đa 1.5 m hoặc Kéo về phía nguồn tối đa 1 m, dừng trước vật cản/đơn vị.');if(skill.psychicWire)out.push(`Giăng một đường tơ cố định giữa bản thân và ${ref('psychicSword')}, dài tối đa 3 m, tồn tại 3 lượt; tối đa 1 đường tơ. Đối thủ đầu tiên di chuyển cắt qua, rời đường tơ hoặc bị đẩy/kéo qua sẽ kích hoạt một lần tấn công riêng. Khi trúng có ${skill.trapStatus.chance}% gây ${ref('root')} trong 1 lượt. Đặt tơ không gây sát thương ngay; đường tơ tồn tại độc lập sau khi đặt.`);if(skill.psychicSwap)out.push(`Đổi vị trí với ${ref('psychicSword')}.`);if(skill.psychicPincer)out.push(`Nếu đạt ${ref('psychicPincer')}: chắc chắn trúng, bỏ qua 25% Giáp và tiêu hao Tâm Kiếm.${target?(isPincer(stats,target)?' Mục tiêu hiện tại đủ điều kiện.':' Mục tiêu hiện tại chưa đủ điều kiện.'):''}`);return out.map(p=>p.startsWith('<p>')?p:`<p>${p}</p>`).join('');}
function draw(g,units,now,S,controlled,skill,pending,ctx){g.save();for(const unit of units){if(unit.hp<=0)continue;const a=anchor(unit),wire=unit.buffs?.psychicWire;if(wire){g.save();g.strokeStyle='#c8a5ff';g.shadowColor='#a87cf7';g.shadowBlur=7;g.lineWidth=2;g.beginPath();g.moveTo(wire.a.x*S,wire.a.y*S);g.lineTo(wire.b.x*S,wire.b.y*S);g.stroke();g.setLineDash([4,6]);g.strokeStyle='#f2e9ff';g.lineDashOffset=-now/80;g.lineWidth=1;g.stroke();g.restore();}
 if(a){const x=a.x*S,y=a.y*S,lift=Math.sin(now/450)*2;g.save();g.translate(x,y);g.strokeStyle='#b79af4';g.fillStyle='#bca7ef22';g.lineWidth=1.7;g.beginPath();g.ellipse(0,0,S*.34,S*.16,0,0,Math.PI*2);g.fill();g.stroke();g.shadowColor='#a789ff';g.shadowBlur=12;g.translate(0,-S*.4+lift);const grad=g.createLinearGradient(-4,-28,4,14);grad.addColorStop(0,'#ffffff');grad.addColorStop(.55,'#c3b9f7');grad.addColorStop(1,'#8062d8');g.fillStyle=grad;g.beginPath();g.moveTo(0,-32);g.lineTo(4,1);g.lineTo(0,11);g.lineTo(-4,1);g.closePath();g.fill();g.strokeStyle='#e9e4ff';g.lineWidth=3;g.beginPath();g.moveTo(-10,9);g.lineTo(0,6);g.lineTo(10,9);g.moveTo(0,7);g.lineTo(0,21);g.stroke();g.fillStyle='#8bd6ff';g.beginPath();g.arc(0,7,3,0,Math.PI*2);g.fill();g.shadowBlur=0;g.font='bold 10px sans-serif';g.textAlign='center';g.fillStyle='#e1d5ff';g.fillText('Tâm Kiếm · '+a.turns,0,-40);g.restore();}}
 if(controlled&&pending?.target&&skill?.psychicPincer&&isPincer(controlled,pending.target,ctx)){g.strokeStyle='#f0cf7d';g.lineWidth=2;const a=anchor(controlled);g.beginPath();g.moveTo(controlled.x*S,controlled.y*S);g.lineTo(pending.target.x*S,pending.target.y*S);g.lineTo(a.x*S,a.y*S);g.stroke();}
 if(controlled&&pending?.target&&skill?.psychicForce&&pending.valid){const from=sourcePoint(controlled,skill),target=pending.target,pull=skill.forceMode==='pull',plan=pull?C.pullPath(from,target,Math.max(.78,distance(from,target)-1),{actors:units,terrainFree:ctx.terrainFree}):C.knockbackPath(from,target,1.5,{actors:units,terrainFree:ctx.terrainFree});g.strokeStyle='#e7bfff';g.lineWidth=2;g.setLineDash([5,4]);g.beginPath();g.moveTo(target.x*S,target.y*S);g.lineTo(plan.point.x*S,plan.point.y*S);g.stroke();g.setLineDash([]);g.beginPath();g.ellipse(plan.point.x*S,plan.point.y*S,17,9,0,0,Math.PI*2);g.stroke();}
 if(controlled&&skill?.psychicWire&&usableAnchor(controlled,3)){const a=anchor(controlled);g.strokeStyle='#ead6ff';g.lineWidth=2;g.setLineDash([7,5]);g.beginPath();g.moveTo(controlled.x*S,controlled.y*S);g.lineTo(a.x*S,a.y*S);g.stroke();}g.restore();}

root.RemnantPsychic={draw,anchor,usableAnchor,sourcePoint,consume,isPincer,previewSkill,release,create,onHit,guardMultiplier,guard,wireReason,swapReason,reason,utility,segmentHit,triggerWires,basicDescription,body};
})(globalThis);

;
/* mind.js */
(function(root){
'use strict';
const R=root.RemnantRules,C=root.RemnantCombat;
const all=ctx=>typeof ctx.actors==='function'?ctx.actors():ctx.actors||[],d=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const emit=(ctx,type,data)=>ctx.emit?.(type,data);
function protectedTarget(source,target){return !!target&&source.statuses?.charm?.sourceId===target.id;}
function threat(source,target){return target.statuses?.['threat:'+source.id];}
function prepare(source,target,skill){if(!skill.mindCharm||skill.mindPrepared)return skill;const stacks=threat(source,target)?.stacks||0;return {...skill,mindPrepared:true,mindPower:target.statuses.madness?1+skill.mindCharm.madnessBonus:1,status:{type:'charm',turns:1,power:.15,requiresHit:true,chance:skill.mindCharm.chance+skill.mindCharm.perThreat*stacks}};}
function onHit(source,target,skill,ctx,castState){if(!source.passives?.mindThreat||target.team===source.team||target.hp<=0||!R.damageTypeOf(skill))return;const seen=castState.mindHits||(castState.mindHits=new Set());if(seen.has(target))return;seen.add(target);addThreat(source,target,ctx);}
function addThreat(source,target,ctx){const key='threat:'+source.id,prev=target.statuses[key],stacks=(prev?.stacks||0)+1;if(stacks>=3){delete target.statuses[key];C.applyEffect(source,target,{type:'madness',turns:1},ctx,{roll:false});}else{C.applyEffect(source,target,{type:'threat',storageKey:key,turns:2,stacks,maxStacks:3},ctx,{roll:false});}}
function applied(source,target,e,previous,ctx){if(e.type!=='madness'||previous||target.hp<=0)return;for(const unit of all(ctx)){const echo=unit.passives?.madnessEcho;if(unit.hp>0&&unit.team!==target.team&&echo)C.heal(unit,Math.max(echo.minimum,(unit.maxhp-unit.hp)*echo.ratio),ctx,{source:target,healer:unit,kind:'madnessEcho'});}}
function dodge(target,ctx){const veil=target.buffs?.mindVeil;if(!veil?.refundAvailable)return;veil.refundAvailable=false;C.restoreEnergy(target,target.maxMana*veil.refundRatio,ctx);emit(ctx,'effect',{source:target,target,effect:veil});}
const fields=ctx=>all(ctx).filter(u=>u.hp>0&&u.buffs?.mindField?.turns>0).map(owner=>({owner,field:owner.buffs.mindField}));
const inside=(p,f)=>d(p,f)<f.radius-1e-7;
function pointAllowed(unit,p,ctx){return fields(ctx).every(({owner,field})=>owner.team===unit.team||inside(unit,field)===inside(p,field));}
// A segment may cross the circle twice even if both endpoints are outside.
function segmentAllowed(unit,a,b,ctx){return fields(ctx).every(({owner,field})=>{if(owner.team===unit.team)return true;const ia=inside(a,field),ib=inside(b,field);if(ia!==ib)return false;if(ia)return true;const dx=b.x-a.x,dy=b.y-a.y,len=dx*dx+dy*dy;if(len<1e-12)return true;const t=Math.max(0,Math.min(1,((field.x-a.x)*dx+(field.y-a.y)*dy)/len));return !inside({x:a.x+t*dx,y:a.y+t*dy},field);});}
function clip(unit,a,b,ctx){if(segmentAllowed(unit,a,b,ctx))return {...b};let lo=0,hi=1;for(let n=0;n<28;n++){const t=(lo+hi)/2,p={x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t};if(segmentAllowed(unit,a,p,ctx))lo=t;else hi=t;}const t=Math.max(0,lo-1e-5);return {x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t};}
function sync(ctx){const active=fields(ctx);for(const unit of all(ctx)){if(unit.hp<=0){delete unit.buffs.mindField;delete unit.statuses.fieldSlow;continue;}const field=active.find(({owner,field})=>owner.team!==unit.team&&inside(unit,field)&&!unit.buffs.controlImmunity),before=R.effectiveStat(unit,'speed'),spent=unit.maxMove>0?Math.max(0,unit.maxMove-unit.move):(unit.controlSpentMove||0);if(field){const e=unit.statuses.fieldSlow;if(!e||e.sourceId!==field.owner.id)unit.statuses.fieldSlow=R.createTimedEffect(field.owner,{type:'fieldSlow',turns:1,power:.5,permanent:true,displayCount:'∞',durationLabel:'Khi ở trong vùng'});}else delete unit.statuses.fieldSlow;const after=R.effectiveStat(unit,'speed');if(before!==after){unit.maxMove=after;unit.move=Math.max(0,after-spent);}for(const {owner,field:f}of active)if(unit===owner&&!f.shieldGranted&&d(unit,f)<=f.radius+1e-7){f.shieldGranted=true;C.shield(owner,owner,f.shieldAmount,f.shieldTurns,ctx);}}}
function utility(source,skill,ctx){if(!skill.mindField)return;const point=ctx.castPoint;if(!point||d(source,point)>skill.range+1e-9)return false;const f=skill.mindField;C.applyEffect(source,source,{type:'mindField',turns:f.turns,x:point.x,y:point.y,radius:f.radius,shieldAmount:Math.floor(f.shieldFlat+f.shieldInner*R.effectiveStat(source,'innerPower')),shieldTurns:f.shieldTurns,shieldGranted:false},ctx,{roll:false});sync(ctx);return true;}
function victims(unit,basic,ctx){return all(ctx).filter(t=>t!==unit&&t.hp>0&&!protectedTarget(unit,t)&&d(unit,t)<=basic.range+1e-9&&(!ctx.lineClear||ctx.lineClear(unit,t))).sort((a,b)=>d(unit,a)-d(unit,b)||String(a.id).localeCompare(String(b.id)));}
function draw(g,ctx,S,now){g.save();for(const {owner,field:f}of fields(ctx)){const x=f.x*S,y=f.y*S,r=f.radius*S;g.save();g.strokeStyle='#91b7ff';g.fillStyle='#789dff0a';g.lineWidth=2;g.shadowColor='#6292ff';g.shadowBlur=8;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();g.stroke();g.shadowBlur=0;g.strokeStyle='#bdd3ff66';g.setLineDash([4,11]);g.lineDashOffset=-now/90;g.beginPath();g.arc(x,y,r-5,0,Math.PI*2);g.stroke();g.setLineDash([]);for(let i=0;i<20;i++){const a=i*Math.PI/10,h=9+Math.sin(now/450+i)*4;g.beginPath();g.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r);g.lineTo(x+Math.cos(a)*(r-1),y+Math.sin(a)*(r-1)-h);g.stroke();}g.font='bold 11px sans-serif';g.textAlign='center';g.fillStyle='#c8dcff';g.fillText('Giới Hạn Tâm Linh · '+f.turns,x,y-r-9);g.restore();}g.restore();}
function body(skill,stats,target){const ref=type=>R.effectNameHTML({type},stats),out=[],n=R.round2;if(skill.mindBasic)out.push(`<b>Nội tại — ${ref('madness')}</b>: Đánh thường hoặc kỹ năng sát thương đánh trúng đặt 1 lớp ${ref('threat')} trong 2 lượt; tối đa 1 lớp trên mỗi đối thủ trong một lần thi triển. Thêm lớp làm mới thời lượng. Đủ 3 lớp tiêu hao toàn bộ và gây ${ref('madness')} 1 lượt. Đòn đánh tự động gây 50% sát thương đòn đánh thường.`);if(skill.mindCharm)out.push(`Khi đánh trúng: ${n(skill.mindCharm.chance)}% gây ${ref('charm')} 1 lượt, giảm 15% sát thương gây ra. Mỗi lớp ${ref('threat')} có sẵn tăng 10 điểm % xác suất. Mục tiêu đã ${ref('madness')} trước đòn này chịu thêm ${n(skill.mindCharm.madnessBonus*100)}% sát thương.`);if(skill.mindField){const f=skill.mindField;out.push(`Tạo ${ref('mindField')} cố định trong ${f.turns} lượt. Kẻ địch không thể vượt biên giới; bên trong nhận ${ref('fieldSlow')} giảm 50% Tốc độ. Anastasia ở trong vùng khi tạo hoặc vào lần đầu nhận ${ref('shield')} ${Math.floor(f.shieldFlat+f.shieldInner*R.effectiveStat(stats,'innerPower'))} Máu trong ${f.shieldTurns} lượt. Mỗi vùng chỉ tạo Khiên 1 lần.`);}if(skill.passive?.madnessEcho){const e=skill.passive.madnessEcho;out.push(`Mỗi khi một kẻ địch mới nhận ${ref('madness')}, hồi ${n(e.ratio*100)}% Máu đã mất, tối thiểu ${e.minimum} Máu. Làm mới hiệu ứng đang có không kích hoạt lại.`);}return out.map(p=>`<p>${p}</p>`).join('');}
root.RemnantMind={protectedTarget,threat,addThreat,prepare,onHit,applied,dodge,fields,inside,pointAllowed,segmentAllowed,clip,sync,utility,victims,draw,body};
})(globalThis);

;
/* martial.js */
(function(root){
'use strict';
const R=root.RemnantRules,C=root.RemnantCombat,E=root.RemnantEffects;
const COMBO_COOLDOWN=2;
const all=ctx=>typeof ctx.actors==='function'?ctx.actors():ctx.actors||[],distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),random=ctx=>ctx.random||Math.random;
const descriptions={
 combination:['Liên Kích','positive','Cho phép dùng Bonus Action còn lại để đánh thường thêm sau khi đòn dùng Action gây sát thương thành công trong lượt.'],bloodPact:['Hấp Huyết','positive','Tăng Hút máu toàn phần và Giảm thương.'],battleRage:['Cuồng Nộ','positive','Tăng Sức mạnh và Sát thương chí mạng.'],thunderBreak:['Lôi Phá','negative','Giảm Giáp và Né tránh.'],ascendance:['Thiên Địa Quyết','positive','Tăng Sức mạnh, Chính xác, Tỉ lệ chí mạng và Sát thương chí mạng.'],ironAegis:['Hộ Thể Cương Khí','positive','Lớp Khiên Ảo phát nổ gây sát thương Phép quanh người tạo khi bị sát thương phá vỡ. Hết thời hạn không phát nổ.'],guardianSeal:['Hộ Pháp','positive','Tăng Giáp và Né tránh.'],holyEdict:['Định Ấn','negative','Đòn đánh tiếp theo của đồng minh người đặt dấu được tăng Chính xác và chắc chắn chí mạng nếu trúng. Người đặt dấu không tiêu hao dấu.'],pureLight:['Tịnh Quang','positive','Tăng Giảm thương và ngăn nhận mới mọi hiệu ứng bất lợi.'],sunlightWard:['Phổ Chiếu','positive','Tăng Giáp, Kháng phép và Né tránh.'],celestialDome:['Cửu Thiên Hộ Giá','positive','Vùng bảo hộ cố định giảm sát thương nhận vào cho đồng minh bên trong từ kẻ địch bên ngoài vùng. Không giảm sát thương có nguồn nằm trong vùng.'],dragonAftershock:['Dư Chấn','positive','Vùng cố định gây sát thương Phép lên kẻ địch bên trong vào đầu lượt kế tiếp của người tạo, kèm xác suất Mất Thăng Bằng.'],shortSight:['Cận Thị','negative','Giảm tầm đánh thường và kỹ năng, không giảm dưới tầm cận chiến. Không giảm bán kính vùng ảnh hưởng.'],celestialStep:['Thiên Cơ','positive','Tăng Xuyên Giáp và Tỉ lệ chí mạng theo số lớp; tồn tại đến hết trận.'],executionStep:['Hư Vô Bộ Pháp','positive','Đòn đánh tiếp theo chắc chắn chí mạng và gây thêm sát thương Chuẩn nếu mục tiêu dưới ngưỡng Máu. Tiêu hao khi tung đòn, kể cả bị né.'],mortalWound:['Trọng Thương','negative','Giảm lượng hồi Máu và Khiên Ảo nhận vào, tăng sát thương nhận vào.'],deathSeal:['Tuyệt Mệnh','negative','Người đặt dấu bỏ qua một phần Né tránh của mục tiêu. Tích trữ một phần sát thương thực vào Máu từ mọi nguồn; khi hết thời hạn, phát nổ gây sát thương Phép.']
};
for(const [type,[name,polarity]]of Object.entries(descriptions))E.DEFINITIONS[type]={name,polarity};
const describe=E.describe,details=E.details,info=E.info;E.info=spec=>({...info(spec),description:E.describe(spec)});
E.describe=spec=>{const type=typeof spec==='string'?spec:spec.type;return descriptions[type]?.[2]||describe(spec);};
E.details=spec=>{const e=E.resolve(spec),labels=root.RemnantProgression.labels,pct=x=>R.round2(x*100)+'%',parts=[];for(const [k,v]of Object.entries(e.statFlat||{}))parts.push('+'+(root.RemnantProgression.RATE_KEYS.has(k)?v.toFixed(1)+'%':Math.max(1,Math.floor(v)))+' '+labels[k]);for(const [k,v]of Object.entries(e.statPercent||{}))parts.push((v<0?'−':'+')+pct(Math.abs(v))+' '+labels[k]);if(parts.length)return parts.join(' · ');
 if(e.type==='ironAegis')return Math.floor(e.remaining)+' Khiên · '+e.radius+' m · '+Math.floor(e.burst)+' sát thương Phép';if(e.type==='holyEdict')return '+'+pct(e.power)+' Chính xác · Chắc chắn chí mạng cho đòn kế tiếp của đồng minh';if(e.type==='celestialDome')return 'Giảm '+pct(e.reduction)+' sát thương từ ngoài vùng · R '+e.radius+' m';if(e.type==='dragonAftershock')return 'R '+e.radius+' m · '+e.chance+'% Mất Thăng Bằng';if(e.type==='shortSight')return '−'+pct(e.power)+' tầm · Tối thiểu 1.5 m';if(e.type==='celestialStep')return '+'+(e.power*e.stacks).toFixed(1)+'% Xuyên Giáp và Tỉ lệ chí mạng · '+e.stacks+'/5 lớp';if(e.type==='executionStep')return 'Mục tiêu dưới '+pct(e.threshold)+' Máu · Thêm '+pct(e.healthRatio)+' Máu tối đa mục tiêu sát thương Chuẩn';if(e.type==='mortalWound')return '−40% hồi Máu và Khiên · +20% sát thương nhận vào';if(e.type==='deathSeal')return 'Bỏ qua '+pct(e.evasionIgnore)+' Né tránh · Tích '+pct(e.ratio)+' sát thương · Đã tích '+Math.floor(e.stored||0);return details(spec);};
function stat(unit,key,value){const b=unit.buffs||{},s=unit.statuses||{};let flat=0,percent=0;for(const e of [...Object.values(b),...Object.values(s)]){if(!e)continue;flat+=e.statFlat?.[key]||0;percent+=e.statPercent?.[key]||0;}value=(value+flat)*Math.max(0,1+percent);if(['critChance','armorPenetration'].includes(key)&&b.celestialStep)value+=b.celestialStep.power*b.celestialStep.stacks;return value;}
function skillFor(source,skill){if(!skill||skill.rangeAdjustedFor&&skill.rangeAdjustedFor===source?.id||!source?.statuses?.shortSight||!skill.range||skill.activation==='item'||skill.kind==='self'||skill.kind==='passive')return skill;return {...skill,rangeAdjustedFor:source.id,range:Math.max(1.5,skill.range*(1-source.statuses.shortSight.power))};}
function multiplier(source,skill,target){return skill.debuffDamage&&target?1+Math.min(skill.debuffDamage.max,Object.values(target.statuses||{}).filter(e=>e.polarity==='negative').length*skill.debuffDamage.per):1;}
function hitModifiers(source,target){const edict=target.statuses?.holyEdict,seal=target.statuses?.deathSeal,owner=!!edict&&edict.sourceId!==source.id&&edict.sourceTeam===source.team;return {accuracy:owner?1+edict.power:1,evasion:seal&&seal.sourceId===source.id?1-seal.evasionIgnore:1};}
function successfulEffect(source,target,e,ctx){if(e.polarity==='negative'&&source!==target)stack(source,ctx);}
function stack(source,ctx){const power=source.passives?.celestialStep;if(!power||source.hp<=0)return;const prev=source.buffs.celestialStep;C.applyEffect(source,source,{type:'celestialStep',turns:1,power,stacks:Math.min(5,(prev?.stacks||0)+1),permanent:true,displayCount:Math.min(5,(prev?.stacks||0)+1),durationLabel:'Đến hết trận'},ctx,{roll:false});}
function afterDamage(target,source,actual,absorbed,ctx,effect){const mark=target.statuses.deathSeal;if(mark&&effect!=='deathSeal')mark.stored=(mark.stored||0)+actual*mark.ratio;
 const aegis=target.buffs.ironAegis;if(aegis&&absorbed>0){const protectedByOthers=Math.min(aegis.otherShield||0,absorbed);aegis.otherShield=Math.max(0,(aegis.otherShield||0)-protectedByOthers);aegis.remaining=Math.max(0,aegis.remaining-(absorbed-protectedByOthers));if(aegis.remaining<=0){delete target.buffs.ironAegis;ctx.emit?.('martialBurst',{source:target,target,skillId:'fighter-iron-aegis',radius:aegis.radius});const results=[];for(const enemy of all(ctx).filter(a=>a!==target&&a.hp>0&&a.team!==target.team&&distance(a,target)<=aegis.radius)){const part={magic:aegis.burst},n=R.finalDamageRange({min:part,max:part},target,enemy).min;const actual=C.damage(enemy,n,{source:target,type:'magic',effect:'ironAegis'},ctx);results.push({hit:true,hpDamage:actual,target:enemy});}C.omniVamp(target,results,ctx);}}
 if(actual>0&&target.hp<=0&&source&&source.team!==target.team)stack(source,ctx);
}
function resistance(target,spec){return spec.polarity==='negative'?1-(target.passives?.statusResistance||0):1;}
function permitted(target,spec){return !(spec.polarity==='negative'&&target.buffs?.pureLight);}
function reactionDodge(source,target,ctx,reaction){const p=target.passives?.dodgeDagger;if(reaction||!p||source.hp<=0||target.hp<=0||distance(source,target)>p.range||ctx.lineClear?.(target,source)===false)return;const skill={id:'rogue-reprisal-hit',name:'Phản Ánh Truy Mệnh',activation:'active',type:'bonus',kind:'enemy',range:p.range,damageType:'physical',physical:{min:{strength:p.min},max:{strength:p.max}},art:root.RemnantRules.CLASSES.Rogue.skills.find(n=>n.id==='rogue-reprisal').art};ctx.emit?.('counter',{source:target,target:source,skill});C.attack(target,source,skill,ctx,{reaction:true});}
function hitPrep(source,target,skill,ctx){if(!skill.penetrationProc)return skill;const p=skill.penetrationProc;return random(ctx)()*100<p.chance?{...skill,ignoreArmor:p.ignore,procStatus:p.status}:skill;}
function critical(source,target,skill){const edict=target.statuses.holyEdict,step=skill.executionCharge;return !!(edict&&edict.sourceTeam===source.team&&edict.sourceId!==source.id||step&&target.hp<target.maxhp*step.threshold);}
function release(source,skill){if(!R.damageTypeOf(skill))return skill;const buff=source.buffs.executionStep;if(buff){delete source.buffs.executionStep;return {...skill,executionCharge:buff};}return skill;}
function releaseEdict(source,target){const e=target.statuses.holyEdict;if(e&&e.sourceId!==source.id&&e.sourceTeam===source.team)delete target.statuses.holyEdict;}
function onHit(source,target,skill,ctx){
 if(skill.statusGroup&&target.hp>0){const g=skill.statusGroup,chance=g.chance*(1-(target.passives?.statusResistance||0));if(R.statusSucceeds({chance},random(ctx)))for(const e of g.effects)C.applyEffect(source,target,e,ctx,{roll:false});}
 if(skill.procStatus&&target.hp>0)C.applyEffect(source,target,skill.procStatus,ctx);
 if(skill.mortalWound&&target.hp>0&&target.hp<target.maxhp*skill.mortalWound.threshold)C.applyEffect(source,target,{type:'mortalWound',turns:1,chance:100,requiresHit:true},ctx);
 if(skill.extendDebuffChance&&target.hp>0&&permitted(target,{polarity:'negative'})&&random(ctx)()*100<skill.extendDebuffChance*(1-(target.passives.statusResistance||0))){const statuses=Object.values(target.statuses).filter(e=>e.polarity==='negative'&&!e.permanent&&e.turns>0);if(statuses.length){const e=statuses[R.rollInt(0,statuses.length-1,random(ctx))];e.turns++;ctx.emit?.('effect',{source,target,effect:e});}}
}
function extraDamage(source,target,skill,ctx){const e=skill.executionCharge;if(!e||!skill.executionEligible||target.hp<=0)return 0;const part={true:target.maxhp*e.healthRatio},n=R.finalDamageRange({min:part,max:part},source,target).min;return C.damage(target,n,{source,type:'true',effect:'executionStep'},ctx);}
function afterCast(source,skill,results,ctx){
 if(source.hp<=0)return;
 if(source.passives?.combination&&skill.type==='action'&&!R.cooldownRemaining(source.cooldowns['fighter-combo'],source.turnCount)&&results.some(r=>r.hit&&r.damage>0))source.comboReady=true;
 if(skill.comboAttack)source.comboReady=false;
 if(skill.poisonVolley){const hits=results.filter(r=>r.hit),target=hits[0]?.target;if(target?.hp>0)C.applyEffect(source,target,{type:'poison',turns:skill.poisonVolley.turns,chance:hits.length>=2?100:skill.poisonVolley.chance,requiresHit:true},ctx);}
 if(skill.missingHealPerHit){const hits=results.filter(r=>r.hit).length,h=skill.missingHealPerHit,missing=source.maxhp-source.hp;if(hits)C.heal(source,Math.max(hits*h.minimum,Math.min(hits*h.ratio,h.cap)*missing),ctx,{source,kind:'bloodstorm'});}
 if(skill.areaSupport&&(!skill.areaSupport.requiresHit||results.some(r=>r.hit))){const a=skill.areaSupport,center=a.center==='source'?source:ctx.castPoint||source;for(const ally of all(ctx).filter(t=>t.hp>0&&t.team===source.team&&distance(t,center)<=a.radius&&(!a.excludeSelf||t!==source))){if(a.healHealth)C.heal(ally,ally.maxhp*a.healHealth,ctx,{source,kind:'sanctuary'});if(a.shield)C.shield(source,ally,R.shieldAmount({shieldFlat:a.shield.flat,shieldHealth:a.shield.health},source),a.shield.turns,ctx);if(a.buff)C.applyEffect(source,ally,a.buff,ctx,{roll:false});}}
 if(skill.killCooldownReduction&&results.some(r=>r.hit&&r.target.hp<=0)){const cd=source.cooldowns[skill.id];if(cd){cd.readyTurn=Math.max(source.turnCount,cd.readyTurn-skill.killCooldownReduction);cd.duration=Math.max(0,cd.duration-skill.killCooldownReduction);}}
}
function utility(source,skill,target,ctx){if(skill.shieldBurst){const b=skill.shieldBurst,ownShield=Math.min(source.shield,Math.floor(R.shieldAmount(skill,source)*(1+(source.passives.healingBonus||0))*(1-(source.statuses.soulShock?.power||0))*(source.statuses.mortalWound ? .6 : 1)));C.applyEffect(source,source,{type:'ironAegis',turns:skill.shieldTurns,remaining:ownShield,otherShield:source.shield-ownShield,radius:b.radius,burst:b.base+b.health*source.maxhp},ctx,{roll:false});}
 if(skill.randomCleanse){const candidates=Object.values(target.statuses).filter(e=>e.polarity==='negative');if(candidates.length){candidates[R.rollInt(0,candidates.length-1,random(ctx))].appliedOrder=-1;C.cleanse(target,1,ctx,true);}}
 if(skill.protectiveField){const p=ctx.castPoint||source;C.applyEffect(source,source,{type:'celestialDome',...skill.protectiveField,x:p.x,y:p.y},ctx,{roll:false});}
 if(skill.aftershock){C.applyEffect(source,source,{type:'dragonAftershock',...skill.aftershock,x:source.x,y:source.y},ctx,{roll:false});}
}
function beginTurn(source,ctx){source.comboReady=false;const e=source.buffs.dragonAftershock;if(e&&e.createdSourceTurn<source.turnCount&&source.hp>0){const skill={id:'paladin-aftershock-hit',name:'Dư Chấn',activation:'active',type:'reaction',kind:'self',radius:e.radius,range:0,damageType:'magic',magic:{min:{base:e.min,innerPower:e.innerPower},max:{base:e.max,innerPower:e.innerPower}},targetHealthDamage:e.targetHealth,status:{type:'offBalance',turns:1,chance:e.chance,requiresHit:true,power:.25},guaranteedHit:true};ctx.emit?.('martialBurst',{source,target:e,skillId:'paladin-dragonquake',radius:e.radius});C.resolveCast(source,skill,all(ctx).filter(t=>t.hp>0&&t.team!==source.team&&distance(t,e)<=e.radius),ctx);}}
function expire(unit,key,e,ctx){if(key==='deathSeal'&&unit.hp>0&&e.stored>0){const source=all(ctx).find(a=>a.id===e.sourceId)||{...e.sourceOffense,id:e.sourceId,name:e.sourceName,team:e.sourceTeam,buffs:{},statuses:{}},part={magic:e.stored};const amount=R.finalDamageRange({min:part,max:part},source,unit).min;const actual=C.damage(unit,amount,{source,type:'magic',effect:'deathSeal'},ctx);C.omniVamp(source,[{hit:true,hpDamage:actual,target:unit}],ctx,{single:true});ctx.emit?.('martialBurst',{source,target:unit,skillId:'rogue-death-seal',radius:0});}}
function protection(source,target,ctx){if(!source||source.team===target.team)return 1;let multiplier=1;for(const owner of all(ctx)){const e=owner.hp>0&&owner.buffs.celestialDome;if(e&&owner.team===target.team&&distance(target,e)<=e.radius+1e-9&&distance(source,e)>e.radius+1e-9)multiplier=Math.min(multiplier,1-e.reduction);}return multiplier;}
function comboSkill(source){const c=source?.passives?.combination;if(!c)return null;return {id:'fighter-combo',name:'Liên Kích',activation:'active',type:'bonus',kind:'enemy',range:1.5,cost:0,cd:COMBO_COOLDOWN,comboAttack:true,damageType:'physical',physical:{min:{strength:c.min},max:{strength:c.max}},art:R.CLASSES.Fighter.skills.find(n=>n.id==='fighter-combination').art};}
function fields(ctx){return all(ctx).flatMap(owner=>owner.hp<=0?[]:['celestialDome','dragonAftershock'].flatMap(type=>owner.buffs[type]?[{owner,type,...owner.buffs[type]}]:[]));}
function draw(g,ctx,S,now){if(root.RemnantVFX?.reduced())now=0;for(const e of fields(ctx)){const x=e.x*S,y=e.y*S,r=e.radius*S;g.save();g.strokeStyle=e.type==='celestialDome'?'#ffe0a4':'#edc26a';g.fillStyle=e.type==='celestialDome'?'#ebc66c13':'#d9953820';g.lineWidth=2;g.beginPath();g.ellipse(x,y,r,r,0,0,Math.PI*2);g.fill();g.stroke();if(e.type==='celestialDome'){g.globalAlpha=.35;g.beginPath();g.ellipse(x,y-r*.28,r,r*.7,0,Math.PI,Math.PI*2);g.stroke();for(let i=0;i<6;i++){const a=now/1500+i*Math.PI/3;g.beginPath();g.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r);g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r-15);g.stroke();}}else for(let i=0;i<9;i++){const a=i*2.399,rr=r*Math.sqrt((i+1)/10);g.beginPath();g.moveTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);g.lineTo(x+Math.cos(a)*rr+7,y+Math.sin(a)*rr-11);g.stroke();}g.restore();}}
const body=(skill,stats)=>{const out=[],ref=(type)=>R.effectNameHTML({type},stats),number=R.round2,percent=x=>number(x*100)+'%',p=skill.passive;
 if(p?.combination)out.push(`Gây sát thương thành công bằng đòn thường hoặc kỹ năng dùng Action mở ${ref('combination')} trong lượt: có thể dùng Bonus Action còn lại để đánh thường thêm, gây <span class="skill-damage skill-damage-physical">${Math.floor(R.effectiveStat(stats,'strength')*p.combination.min)}–${Math.floor(R.effectiveStat(stats,'strength')*p.combination.max)} sát thương vật lý</span>. Đòn đánh thêm hồi ${COMBO_COOLDOWN} lượt.`);
 if(p?.statusResistance)out.push(`Giảm ${percent(p.statusResistance)} xác suất nhận hiệu ứng bất lợi theo tỉ lệ tương đối.`);
 if(p?.celestialStep)out.push(`Gây một bất lợi thành công hoặc hạ kẻ địch nhận 1 lớp ${ref('celestialStep')}, mỗi lớp +${p.celestialStep.toFixed(1)}% Xuyên Giáp và Tỉ lệ chí mạng, tối đa 5 lớp đến hết trận.`);
 if(p?.dodgeDagger)out.push(`Né thành công phản lại một phi đao vào người tấn công trong ${p.dodgeDagger.range} m, gây <span class="skill-damage skill-damage-physical">${Math.floor(R.effectiveStat(stats,'strength')*p.dodgeDagger.min)}–${Math.floor(R.effectiveStat(stats,'strength')*p.dodgeDagger.max)} sát thương vật lý</span> khi trúng. Không kích hoạt chuỗi phản đòn.`);
 if(skill.shieldBurst){const b=skill.shieldBurst;out.push(`Khi ${ref('ironAegis')} bị phá vỡ do sát thương, gây <span class="skill-damage skill-damage-magic">${Math.floor(b.base+b.health*(stats.maxhp||stats.health))} sát thương phép</span> lên kẻ địch trong ${b.radius} m. Hết hạn không phát nổ.`);}
 if(skill.missingHealPerHit){const h=skill.missingHealPerHit;out.push(`Mỗi kẻ địch trúng hồi ${percent(h.ratio)} Máu đã mất, tối thiểu ${h.minimum} Máu; phần hồi theo % cộng tối đa ${percent(h.cap)} Máu đã mất. Phần hồi tối thiểu trên mỗi mục tiêu được giữ.`);}
 if(skill.penetrationProc)out.push(`Khi đánh trúng, ${skill.penetrationProc.chance}% xác suất bỏ qua 25% Giáp cho đòn này và gây ${ref('bleed')} 3 lượt, mỗi lượt nhận sát thương Chuẩn bằng 4% Máu tối đa.`);
 if(skill.statusGroup)out.push(`Khi đánh trúng, ${skill.statusGroup.chance}% xác suất gây đồng thời ${skill.statusGroup.effects.map(e=>R.effectReference(e,stats)).join(' và ')}.`);
 if(skill.debuffDamage)out.push('Mỗi hiệu ứng bất lợi có sẵn trên mục tiêu tăng 10% sát thương, tối đa 30%.');
 if(skill.poisonVolley)out.push(`Hai dao kiểm tra trúng riêng. Trúng cả hai gây ${ref('poison')} 2 lượt với xác suất 100%; trúng một dao có ${skill.poisonVolley.chance}% xác suất. Mỗi đầu lượt đối thủ nhận sát thương Phép bằng 4% Máu tối đa.`);
 if(skill.randomCleanse)out.push('Loại bỏ ngẫu nhiên 1 hiệu ứng bất lợi trên đơn vị được chọn.');
 if(skill.areaSupport){const a=skill.areaSupport;out.push(`Đồng minh trong ${a.radius} m quanh ${a.center==='source'?'bản thân':'điểm chọn'}${a.excludeSelf?', trừ bản thân':''}${a.requiresHit?' khi kỹ năng trúng ít nhất một địch':''}: ${a.healHealth?'hồi '+percent(a.healHealth)+' Máu tối đa của họ; ':''}${a.shield?ref('shield')+' '+Math.floor(a.shield.flat+a.shield.health*(stats.maxhp||stats.health))+' điểm trong '+a.shield.turns+' lượt; ':''}${a.buff?R.effectReference(a.buff,stats):''}.`);}
 if(skill.extendDebuffChance)out.push(`Mỗi kẻ địch trúng có ${skill.extendDebuffChance}% xác suất kéo dài 1 lượt cho một bất lợi ngẫu nhiên đang có.`);
 if(skill.protectiveField)out.push(`Tạo ${ref('celestialDome')} cố định trong 2 lượt, giảm ${percent(skill.protectiveField.reduction)} sát thương từ kẻ địch ngoài vùng cho bản thân và đồng minh bên trong.`);
 if(skill.aftershock){const a=skill.aftershock,lo=a.min+a.innerPower*R.effectiveStat(stats,'innerPower'),hi=a.max+a.innerPower*R.effectiveStat(stats,'innerPower');out.push(`Để lại ${ref('dragonAftershock')} 2 lượt tại vị trí thi triển. Mỗi đầu lượt kế tiếp của bản thân gây <span class="skill-damage skill-damage-magic">${Math.floor(lo)}–${Math.floor(hi)} sát thương phép</span> cộng ${percent(a.targetHealth)} Máu tối đa từng kẻ địch trong vùng; ${a.chance}% gây ${R.effectReference({type:'offBalance',power:.25,turns:1},stats)} khi gây sát thương.`);}
 if(skill.mortalWound)out.push(`Mục tiêu dưới 35% Máu sau khi trúng nhận ${ref('mortalWound')} 1 lượt, giảm 40% hồi Máu và Khiên, tăng 20% sát thương nhận vào. Hạ địch bằng kỹ năng giảm 4 lượt hồi của chính kỹ năng này.`);
 return out.map(x=>'<p>'+x+'</p>').join('');};
root.RemnantMartial={stat,skillFor,multiplier,hitModifiers,successfulEffect,afterDamage,resistance,permitted,reactionDodge,hitPrep,critical,release,releaseEdict,onHit,extraDamage,afterCast,utility,beginTurn,expire,protection,comboSkill,fields,draw,body};
})(globalThis);

;
/* caster.js */
(function(root){
'use strict';
const R=root.RemnantRules,C=root.RemnantCombat,E=root.RemnantEffects,M=root.RemnantMartial;
const all=ctx=>typeof ctx.actors==='function'?ctx.actors():ctx.actors||[],dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),rng=ctx=>ctx.random||Math.random;
const D={
 twinMark:['Nhị Kích','negative','Tích lớp riêng cho người đặt dấu; tăng sát thương Vật lý của đòn thường và mũi tên đầu Nhị Trùng Tiễn ở những lần tấn công tiếp theo.'],starPursuit:['Truy Tinh','positive','Tăng Xuyên Giáp và Hút máu toàn phần.'],trapHaste:['Gia Tốc','positive','Tăng quãng đường di chuyển trong thời lượng hiệu ứng, giữ nguyên quãng đường đã sử dụng.'],rangerSmoke:['Điệp Vân Tàn Kích','positive','Vùng khói cố định gây sát thương và có thể gây Ngạt Khói cho địch tiếp xúc. Ngăn ngắm bắn qua biên giới khói; hai đơn vị cùng ở trong khói vẫn có thể tấn công nhau.'],chokingSmoke:['Ngạt Khói','negative','Giảm Chính xác, Sát thương chí mạng và Tốc độ.'],rangerFury:['Cuồng Nộ','positive','Gia tăng sức chiến đấu. Các chỉ số được tăng và đánh đổi phụ thuộc kỹ năng tạo hiệu ứng.'],soulbreakCharge:['Phá Hồn','positive','Đòn hoặc kỹ năng sát thương đánh trúng tiếp theo chuyển một phần Giáp và hút Năng lượng từ mục tiêu. Đòn hụt giữ hiệu ứng.'],remnantCharge:['Tàn Hồn','positive','Đòn hoặc kỹ năng sát thương đánh trúng tiếp theo chuyển một phần Chính xác và Né tránh từ mục tiêu. Đòn hụt giữ hiệu ứng.'],borrowedStats:['Chiến Lợi Phẩm Linh Hồn','positive','Tạm nhận các chỉ số lấy từ đối thủ; hết hạn mất phần chỉ số nhận thêm.'],robbedStats:['Tước Đoạt','negative','Tạm mất phần chỉ số bị cướp; hết hạn được hoàn lại chỉ số. Năng lượng đã bị hút không hoàn lại.'],fear:['Hoảng Sợ','negative','Không thể thao tác, giảm tốc độ và buộc di chuyển ra xa người gây hiệu ứng. Không đánh thường hoặc dùng kỹ năng, vẫn bị chặn bởi vật cản và khống chế khác.'],soulReap:['Đoạt Hồn','negative','Khi nhận sát thương thực vào Máu, hồi Máu cho người đặt hiệu ứng. Khi gây sát thương thực, chịu phản lại một phần thành sát thương Phép. Không tạo chuỗi phản sát thương.'],darkShroud:['Vỏ Bọc Hắc Ám','positive','Tăng Giảm thương theo số lớp. Nhận thêm lớp làm mới thời lượng.'],soulFurnace:['Luyện Hồn','positive','Tăng sát thương theo các mốc Máu đã mất của mục tiêu; hạ địch trong thời lượng sẽ hồi Máu.'],demonWard:['Hàng Ma Yểm Trấn','positive','Vùng nguyền rủa cố định gây sát thương theo Nội lực và Máu đã mất của từng đối thủ; gây sát thương thành công sẽ kèm Bệnh Tật.'],fortifiedMagic:['Thân Pháp Tăng Cường','positive','Tăng Kháng phép và Giảm thương.'],fangBlood:['Nha Huyết','negative','Nhận sát thương Chuẩn đầu lượt, giảm Chính xác, hồi Máu nhận vào và Năng lượng tối đa. Hết hiệu lực phục hồi giới hạn Năng lượng; không hoàn lại Năng lượng đã mất.'],eternalMana:['Ma Lực','positive','Tăng Xuyên Kháng phép theo số lớp; nhận thêm lớp làm mới thời lượng.'],goldBind:['Định Thân','negative','Không thể thao tác. Đòn tấn công từ khoảng cách cận chiến phù hợp chắc chắn chí mạng nếu trúng; vẫn kiểm tra Chính xác và Né tránh.']
};
for(const [type,[name,polarity]]of Object.entries(D))E.DEFINITIONS[type]={name,polarity};
Object.assign(E.DEFINITIONS.fear,{power:.4});Object.assign(E.DEFINITIONS.chokingSmoke,{statPercent:{accuracy:-.15,critDamage:-.15},slow:.25});Object.assign(E.DEFINITIONS.fangBlood,{tickOn:'targetStart',damageType:'true',healthRatio:.03,fixedDamage:true,statPercent:{accuracy:-.2,energy:-.2},healingPenalty:.2});
for(const type of ['fear','goldBind'])E.CONTROL_EFFECTS.add(type);
const describe=E.describe,details=E.details;
E.describe=spec=>{const type=typeof spec==='string'?spec:spec.type;if(type==='battleRage'||type==='rangerFury')return D.rangerFury[2];return D[type]?.[2]||describe(spec);};
const pct=n=>(n*100).toFixed(1)+'%',n=v=>R.round2(v),statNames=root.RemnantProgression.labels;
E.details=spec=>{const e=E.resolve(spec);if(!D[e.type])return details(spec);const out=[];
 if(e.type==='twinMark')return '+2 sát thương Vật lý mỗi lớp · '+(e.stacks||0)+'/5 lớp · Đến hết trận';
 if(e.type==='trapHaste')return '+'+e.amount+' m';
 if(e.type==='rangerSmoke'||e.type==='demonWard')return 'R '+e.radius+' m · Một lần mỗi đối thủ / chu kỳ lượt nguồn';
 if(['soulbreakCharge','remnantCharge'].includes(e.type))return 'Cướp '+pct(e.power)+' chỉ số hiện tại · Giữ chỉ số 2 lượt';
 if(e.type==='chokingSmoke')return '−15.0% Chính xác · −15.0% Sát thương chí mạng · −25.0% Tốc độ';
 if(e.type==='fear')return '−40.0% Tốc độ · Chạy ra xa nguồn gây hiệu ứng';
 if(e.type==='soulReap')return 'Hồi '+pct(e.healingRatio)+' sát thương thực nhận vào, tối thiểu '+e.healingMin+' Máu · Phản '+pct(e.reflectRatio)+' sát thương thực gây ra';
 if(e.type==='darkShroud'||e.type==='eternalMana')return '+'+(e.power*(e.stacks||1)).toFixed(1)+'% '+(e.type==='darkShroud'?'Giảm thương':'Xuyên Kháng phép')+' · '+e.stacks+'/'+e.maxStacks+' lớp';
 if(e.type==='soulFurnace')return '+'+pct(e.power)+' sát thương mỗi 20.0% Máu mục tiêu đã mất · Tối đa '+pct(e.power*4)+' · Hạ địch hồi 10.0% Máu tối đa';
 if(e.type==='goldBind')return 'Chí mạng khi trúng từ khoảng cách tối đa 1.8 m';
 if(e.type==='fangBlood')return '3.0% Máu tối đa thành sát thương Chuẩn / đầu lượt · −20.0% Chính xác, hồi Máu và Năng lượng tối đa';
 for(const [key,value]of Object.entries(e.statFlat||{}))out.push((value<0?'−':'+')+(root.RemnantProgression.RATE_KEYS.has(key)?Math.abs(value).toFixed(1)+'%':Math.max(1,Math.floor(Math.abs(value))))+' '+statNames[key]);
 for(const [key,value]of Object.entries(e.statPercent||{}))out.push((value<0?'−':'+')+pct(Math.abs(value))+' '+statNames[key]);return out.join(' · ')||details(spec);
};
function syncEnergy(unit){if(!unit?.baseStats)return;const cap=R.round2(R.effectiveStat(unit,'energy'));if(Number.isFinite(cap)){unit.maxMana=cap;unit.mana=R.round2(Math.min(unit.mana,cap));}}
function twins(source,target){return target?.statuses?.twinMark?.sources?.[source.id]||0;}
function mark(source,target,ctx){if(target.hp<=0)return;const prev=target.statuses.twinMark,sources={...(prev?.sources||{})};sources[source.id]=Math.min(5,(sources[source.id]||0)+1);C.applyEffect(source,target,{type:'twinMark',sources,stacks:Math.max(...Object.values(sources)),maxStacks:5,turns:1,permanent:true},ctx,{roll:false});}
function stat(unit,key,value){const b=unit.buffs||{};if(key==='damageReduction')value+=(b.darkShroud?.power||0)*(b.darkShroud?.stacks||0);if(key==='magicPenetration')value+=(b.eternalMana?.power||0)*(b.eternalMana?.stacks||0);return value;}
function multiplier(source,skill,target){let value=1;if(target&&skill.ownedDebuffBonus&&Object.values(target.statuses||{}).some(e=>e?.polarity==='negative'&&e.sourceId===source.id))value*=1+skill.ownedDebuffBonus;if(target&&skill.anyDebuffBonus&&Object.values(target.statuses||{}).some(e=>e?.polarity==='negative'))value*=1+skill.anyDebuffBonus;const f=source.buffs?.soulFurnace;if(f&&target)value*=1+Math.min(4,Math.floor((target.maxhp-target.hp)/target.maxhp*5+1e-9))*f.power;return value;}
function successfulEffect(source,target,e,ctx){if(e.type==='fear')e.origin={x:source.x,y:source.y};syncEnergy(target);if(e.polarity==='negative'&&target.team!==source.team&&source.hp>0&&source.passives?.bloodSpirit){const b=source.passives.bloodSpirit;C.heal(source,Math.max(b.minimum,(source.maxhp-source.hp)*b.ratio),ctx,{source:target,healer:source,kind:'bloodSpirit'});}}
function healed(unit,amount,visual,ctx){const power=unit.passives?.darkShroud;if(amount<=0||visual.kind!=='lifesteal'||!power)return;const prev=unit.buffs.darkShroud;C.applyEffect(unit,unit,{type:'darkShroud',turns:2,power,stacks:Math.min(5,(prev?.stacks||0)+1),maxStacks:5},ctx,{roll:false});}
function afterDamage(target,source,actual,absorbed,ctx,effect){if(actual<=0)return;const mark=target.statuses.soulReap,owner=mark&&all(ctx).find(u=>u.id===mark.sourceId);if(owner?.hp>0)C.heal(owner,Math.max(mark.healingMin,actual*mark.healingRatio),ctx,{source:target,healer:owner,kind:'soulReap'});
 const curse=source?.statuses?.soulReap,master=curse&&all(ctx).find(u=>u.id===curse.sourceId);if(curse&&source.hp>0&&effect!=='soulReapReflect'){const offense=master||{...curse.sourceOffense,id:curse.sourceId,team:curse.sourceTeam,buffs:{},statuses:{}},part={magic:actual*curse.reflectRatio};C.damage(source,R.finalDamageRange({min:part,max:part},offense,source).min,{source:offense,type:'magic',effect:'soulReapReflect'},ctx);}
 if(target.hp<=0&&source?.hp>0&&source.team!==target.team&&source.buffs?.soulFurnace)C.heal(source,source.maxhp*source.buffs.soulFurnace.killHeal,ctx,{source:target,healer:source,kind:'soulFurnace'});
}
function transfer(source,target,power,keys,ctx,type){const values={};for(const key of keys)values[key]=R.round2(R.effectiveStat(target,key)*power);const negative=Object.fromEntries(Object.entries(values).map(([key,v])=>[key,-v]));if(!C.applyEffect(source,target,{type:'robbedStats',storageKey:'robbedStats:'+source.id+':'+type,turns:2,statFlat:negative,chance:100},ctx))return false;C.applyEffect(source,source,{type:'borrowedStats',storageKey:'borrowedStats:'+type,turns:2,statFlat:values},ctx,{roll:false});if(type==='soulbreakCharge'){const amount=R.round2(target.mana*power);target.mana=R.round2(Math.max(0,target.mana-amount));C.restoreEnergy(source,amount,ctx);}return true;}
const unstealable=new Set(['ironAegis','mindField','psychicSword','psychicWire','celestialDome','dragonAftershock','rangerSmoke','demonWard','houndBond','darkArts','woundedRecovery','celestialStep','waterHarmony','darkShroud','eternalMana','stormRing']);
function stealBuff(source,target,chance,ctx){const entries=Object.entries(target.buffs).filter(([key,e])=>e&&e.polarity==='positive'&&!e.permanent&&!unstealable.has(e.type)&&e.turns>0&&(e.type!=='shield'||target.shield>0));if(!entries.length||!R.statusSucceeds({chance},rng(ctx)))return;const [key,e]=entries[R.rollInt(0,entries.length-1,rng(ctx))],turns=e.initialTurns||e.turns,spentSource=Math.max(0,source.maxMove-source.move),spentTarget=Math.max(0,target.maxMove-target.move);delete target.buffs[key];if(e.type==='shield'){const amount=target.shield;target.shield=0;for(const shieldKey of Object.keys(target.buffs))if(shieldKey==='shield'||shieldKey.startsWith('shield:'))delete target.buffs[shieldKey];delete target.buffs.ironAegis;if(amount>0){source.shield+=amount;source.buffs.shield=R.createTimedEffect(source,{type:'shield',turns,amount:source.shield});}}else{const copied={...e};for(const key of ['sourceId','sourceTeam','sourceName','sourceOffense','createdSourceTurn','lastSourceEndTurn','lastSourceTick','appliedOrder','storageKey'])delete copied[key];if(copied.type==='ironAegis')delete target.buffs.ironAegis;C.applyEffect(source,source,{...copied,turns},ctx,{roll:false});}syncEnergy(target);syncEnergy(source);for(const [unit,spent]of [[source,spentSource],[target,spentTarget]]){unit.maxMove=R.effectiveStat(unit,'speed');unit.move=Math.max(0,unit.maxMove-spent);}ctx.emit?.('buffSteal',{source,target,effect:e});}
function onHit(source,target,skill,ctx){if(skill.rangerTwinPass&&target.hp>0)mark(source,target,ctx);if(skill.onHitEnergy&&R.statusSucceeds({chance:skill.onHitEnergy.chance},rng(ctx)))C.restoreEnergy(source,(source.maxMana-source.mana)*skill.onHitEnergy.missingRatio,ctx);
 for(const type of ['soulbreakCharge','remnantCharge']){const charge=source.buffs[type];if(charge&&target.hp>0){delete source.buffs[type];transfer(source,target,charge.power,type==='soulbreakCharge'?['armor']:['accuracy','evasion'],ctx,type);}}
 if(skill.stealBuffChance&&target.hp>0)stealBuff(source,target,skill.stealBuffChance,ctx);
}
function extraDamage(source,target,skill,ctx){const p=skill.trueProc;if(!p||target.hp<=0||!R.statusSucceeds({chance:p.chance},rng(ctx)))return 0;const part={true:target.maxhp*p.health};return C.damage(target,R.finalDamageRange({min:part,max:part},source,target).min,{source,type:'true',effect:'indeterminate'},ctx);}
function afterCast(source,skill,results,ctx){if(source.hp<=0)return;const positive=results.some(r=>r.hit&&r.damage>0);if(source.passives?.eternalMana&&positive&&(skill.castManaSpent??C.skillCost(source,skill))>0&&!skill.casterPulse){const prev=source.buffs.eternalMana;C.applyEffect(source,source,{type:'eternalMana',turns:2,power:source.passives.eternalMana,stacks:Math.min(3,(prev?.stacks||0)+1),maxStacks:3},ctx,{roll:false});}
 if(skill.shardWaves){const hits=new Map();for(const r of results)if(r.hit)hits.set(r.target,(hits.get(r.target)||0)+1);for(const [target,count]of hits)if(target.hp>0&&count>=2)C.applyEffect(source,target,{type:'fangBlood',turns:2,chance:100,requiresHit:true},ctx);}}
function utility(source,skill,target,ctx){if(skill.casterField){const f=skill.casterField,p=ctx.castPoint||source;const e=R.createTimedEffect(source,{...f,x:p.x,y:p.y,seen:{},skillId:skill.id});source.buffs[f.type]=e;ctx.emit?.('effect',{source,target:source,effect:e});pulseSet(source,e,all(ctx),ctx);}}
function fields(ctx){return all(ctx).filter(u=>u.hp>0).flatMap(owner=>['rangerSmoke','demonWard'].flatMap(key=>owner.buffs?.[key]?[{owner,field:owner.buffs[key]}]:[]));}
function fieldSkill(e){return {id:e.skillId,name:E.DEFINITIONS[e.type].name,activation:'active',type:'reaction',kind:'area',radius:e.radius,range:0,cost:0,castManaSpent:0,casterPulse:true,damageType:e.damageType,...(e.physical?{physical:e.physical}:{}),...(e.magic?{magic:e.magic}:{}),targetHealthDamage:e.targetHealthDamage,targetMissingDamage:e.targetMissingDamage,status:e.status};}
function pulseSet(source,e,candidates,ctx,from=null){const targets=[];for(const target of candidates){if(target.team===source.team||target.hp<=0||source.hp<=0)continue;let contact=dist(target,e)<=e.radius+1e-9;if(!contact&&from){const dx=target.x-from.x,dy=target.y-from.y,len=dx*dx+dy*dy,t=len?Math.max(0,Math.min(1,((e.x-from.x)*dx+(e.y-from.y)*dy)/len)):0;contact=dist({x:from.x+t*dx,y:from.y+t*dy},e)<=e.radius;}
 if(!contact||e.seen[target.id]===source.turnCount)continue;e.seen[target.id]=source.turnCount;targets.push(target);}if(!targets.length)return;const skill=fieldSkill(e);C.resolveCast(source,skill,targets,ctx);for(const target of targets)ctx.emit?.('casterPulse',{source,target,skill});}
function touch(unit,from,ctx){for(const {owner,field}of fields(ctx))pulseSet(owner,field,[unit],ctx,from);}
function beginTurn(source,ctx){for(const key of ['rangerSmoke','demonWard']){const e=source.buffs?.[key];if(e&&e.createdSourceTurn<source.turnCount)pulseSet(source,e,all(ctx),ctx);}syncEnergy(source);}
function blocksSight(a,b,ctx){return fields(ctx).some(({field:e})=>{if(e.type!=='rangerSmoke')return false;const inside=p=>dist(p,e)<e.radius-1e-7,ia=inside(a),ib=inside(b);if(ia&&ib)return false;if(ia!==ib)return true;const dx=b.x-a.x,dy=b.y-a.y,len=dx*dx+dy*dy,t=len?Math.max(0,Math.min(1,((e.x-a.x)*dx+(e.y-a.y)*dy)/len)):0;return inside({x:a.x+t*dx,y:a.y+t*dy});});}
function twinPass(skill,index,prior){return index===0?{...skill,strikes:0,rangerTwinPass:true,twinBonus:prior}:{...skill,strikes:0,rangerTwinPass:true,damageType:'true',physical:null,true:{min:skill.rangerTwin.trueMin,max:skill.rangerTwin.trueMax},usesTwinMark:false};}
function previewTwin(source,target,skill){if(!target)return {min:0,max:0,results:[]};const results=[0,1].map(i=>({target,...C.previewAttack(i?{...source,buffs:{...source.buffs,stalk:null}}:source,target,twinPass(skill,i,twins(source,target)*2))}));return {min:results.reduce((n,r)=>n+r.min,0),max:results.reduce((n,r)=>n+r.max,0),results};}
function sequenceCast(source,skill,targets,ctx){if(!skill.rangerTwin&&!skill.shardWaves)return null;const count=skill.rangerTwin?2:skill.shardWaves,eligible=skill.rangerTwin?targets.filter(t=>t?.hp>0).slice(0,1):targets.filter(t=>t?.hp>0),results=[],castState={},prior=eligible[0]?twins(source,eligible[0])*2:0;let index=0,finished;
 return {count,strike(){if(finished||index>=count)return;const passIndex=index++,pass=skill.rangerTwin?twinPass(skill,passIndex,prior):skill;for(const target of eligible)if(source.hp>0&&target.hp>0)results.push(C.attack(source,target,pass,ctx,{deferLifesteal:true,deferReactions:true,castState}));},finish(){if(finished)return finished;if(source.hp>0){C.omniVamp(source,results,ctx,{single:!!skill.rangerTwin});M.afterCast(source,skill,results,ctx);}for(const r of results)if(r.hit)C.afterReceived(source,r.target,r.actualByType,ctx,false);finished={results,hits:results.filter(r=>r.hit).length,damage:results.reduce((n,r)=>n+r.damage,0),hpDamage:results.reduce((n,r)=>n+r.hpDamage,0),criticals:results.filter(r=>r.critical).length};return finished;}};
}
function resolveSequence(source,skill,targets,ctx){const cast=sequenceCast(source,skill,targets,ctx);if(!cast)return null;for(let n=0;n<cast.count;n++)cast.strike();return cast.finish();}
function draw(g,ctx,S,now){const reduced=root.RemnantVFX?.reduced();if(reduced)now=0;for(const {field:e}of fields(ctx)){g.save();const x=e.x*S,y=e.y*S,r=e.radius*S;g.strokeStyle=e.type==='rangerSmoke'?'#b5bfc6':'#9fa4e8';g.fillStyle=e.type==='rangerSmoke'?'#7c849b22':'#6a3b9c22';g.lineWidth=1.5;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();g.stroke();for(let i=0;i<14;i++){const a=i*2.399+(reduced?0:now/7000),rr=r*Math.sqrt((i+.5)/14);g.globalAlpha=e.type==='rangerSmoke'?.18:.3;g.fillStyle=e.type==='rangerSmoke'?'#b2b6c8':'#c3b0ed';g.beginPath();g.ellipse(x+Math.cos(a)*rr,y+Math.sin(a)*rr*.75-10,12+8*Math.sin(i+now/1500)**2,10,0,0,Math.PI*2);g.fill();}g.restore();}}
function body(skill,stats,target){const out=[],ref=t=>R.effectNameHTML({type:t},stats),dmg=(type,lo,hi=lo)=>`<span class="skill-damage skill-damage-${type}">${Math.max(1,Math.floor(lo))}${Math.floor(lo)===Math.floor(hi)?'':'–'+Math.max(1,Math.floor(hi))} sát thương ${R.DAMAGE_TYPES[type].label.toLowerCase()}</span>`;
 if(skill.usesTwinMark&&skill.id==='attack')out.push(`Mỗi lớp ${ref('twinMark')} của bản thân trên mục tiêu tăng 2 sát thương Vật lý cho đòn này.`);
 if(skill.rangerTwin){out.push(`Bắn 2 mũi tên, kiểm tra trúng và chí mạng riêng. Mũi đầu gây sát thương Vật lý nêu trên; mũi thứ hai gây ${dmg('true',R.coefficient(skill.rangerTwin.trueMin,stats),R.coefficient(skill.rangerTwin.trueMax,stats))}. Mỗi mũi trúng đặt 1 lớp ${ref('twinMark')}, tối đa 5, tồn tại hết trận. Mỗi lớp có sẵn trước lần bắn tăng 2 sát thương Vật lý cho mũi đầu và các đòn thường tiếp theo.`);}
 if(skill.casterField){const f=skill.casterField,lo=R.coefficient((f.physical||f.magic).min,stats),hi=R.coefficient((f.physical||f.magic).max,stats);out.push(`Tạo ${ref(f.type)} trong ${f.turns} lượt, gây ${dmg(f.damageType,lo,hi)} cộng ${pct(f.targetHealthDamage||f.targetMissingDamage)} ${f.targetHealthDamage?'Máu tối đa':'Máu đã mất'} của từng đối thủ. Gây sát thương khi tạo, khi đối thủ đi vào hoặc vào đầu lượt kế tiếp của nguồn; tối đa một lần trên mỗi địch trong một chu kỳ lượt nguồn. ${f.status.chance}% gây ${R.effectReference(f.status,stats)} khi đánh trúng.`);}
 if(skill.passive?.bloodSpirit)out.push(`Gây bất lợi thành công hồi ${pct(skill.passive.bloodSpirit.ratio)} Máu đã mất, tối thiểu ${skill.passive.bloodSpirit.minimum} Máu.`);
 if(skill.passive?.darkShroud)out.push(`Mỗi lần thực sự hồi Máu bằng Hút máu toàn phần nhận 1 lớp ${ref('darkShroud')} trong 2 lượt, mỗi lớp +${skill.passive.darkShroud.toFixed(1)}% Giảm thương, tối đa 5. Nhận thêm lớp làm mới thời lượng.`);
 if(skill.passive?.eternalMana)out.push(`Tiêu hao Năng lượng và gây sát thương thành công trong một lần thi triển nhận 1 lớp ${ref('eternalMana')} trong 2 lượt, mỗi lớp +${skill.passive.eternalMana.toFixed(1)}% Xuyên Kháng phép, tối đa 3. Nhận thêm lớp làm mới thời lượng.`);
 if(skill.ownedDebuffBonus)out.push(`Tăng ${pct(skill.ownedDebuffBonus)} sát thương nếu mục tiêu đang có bất lợi do bản thân gây ra.`);if(skill.anyDebuffBonus)out.push(`Tăng ${pct(skill.anyDebuffBonus)} sát thương nếu mục tiêu đang có ít nhất 1 bất lợi.`);
 if(skill.stealBuffChance)out.push(`Khi đánh trúng: ${skill.stealBuffChance}% cướp một hiệu ứng có lợi ngẫu nhiên có thể chuyển giao và làm mới thời lượng gốc. Không chuyển vùng không gian, triệu hồi hoặc các trạng thái gắn với nội tại của đối thủ.`);
 if(skill.trueProc)out.push(`Khi đánh trúng, ${skill.trueProc.chance}% gây thêm ${target?dmg('true',target.maxhp*skill.trueProc.health):'sát thương Chuẩn bằng '+pct(skill.trueProc.health)+' Máu tối đa của đối thủ'}. Hạ địch bằng chiêu hồi ngay toàn bộ hồi chiêu.`);
 if(skill.onHitEnergy)out.push(`Khi đánh trúng: ${skill.onHitEnergy.chance}% xác suất hồi ${pct(skill.onHitEnergy.missingRatio)} Năng lượng đã mất.`);
 if(skill.shardWaves)out.push(`Phóng ${skill.shardWaves} loạt mảnh vỡ. Sát thương nêu trên tính cho mỗi loạt; từng đối thủ kiểm tra trúng riêng ở mỗi loạt. Trúng ít nhất 2 loạt nhận ${R.effectReference({type:'fangBlood',turns:2},stats)}.`);
 return out.map(t=>'<p>'+t+'</p>').join('');
}
function chain(name,fn){const old=M[name];M[name]=(...args)=>{old?.(...args);return fn(...args);};}
const oldStat=M.stat,oldMult=M.multiplier,oldCrit=M.critical,oldExtra=M.extraDamage,oldBody=M.body;
M.stat=(unit,key,value)=>stat(unit,key,oldStat(unit,key,value));M.multiplier=(source,skill,target)=>oldMult(source,skill,target)*multiplier(source,skill,target);M.critical=(source,target,skill)=>oldCrit(source,target,skill)||!!(target.statuses?.goldBind&&dist(source,target)<=1.8+1e-9);M.extraDamage=(...args)=>(oldExtra(...args)||0)+extraDamage(...args);M.body=(...args)=>oldBody(...args)+body(...args);
for(const [name,fn]of Object.entries({successfulEffect,afterDamage,onHit,afterCast,utility,beginTurn,draw}))chain(name,fn);const oldExpire=M.expire;M.expire=(unit,key,e,ctx)=>{oldExpire(unit,key,e,ctx);syncEnergy(unit);};
root.RemnantCaster={D,syncEnergy,twins,healed,fields,touch,blocksSight,sequenceCast,resolveSequence,previewTwin,stealBuff,body,draw};
})(globalThis);

;
/* ui.js */
(function(root){
  'use strict';
  const $=selector=>document.querySelector(selector),surfaces=new Map(),selects=new Map();
  let activeAnchor=null,tooltipPinned=false,tooltipTimer=null,lastPointer='mouse',openSelect=null,lastModalTrigger=null,surfaceOrder=[];
  const tooltip=$('#game-tooltip');
  function hidden(node){return !node?.isConnected||!!node.closest('[hidden],dialog:not([open])');}
  function attachDescription(node){const ids=new Set((node.getAttribute('aria-describedby')||'').split(/\s+/).filter(Boolean));ids.add('game-tooltip');node.setAttribute('aria-describedby',[...ids].join(' '));}
  function hideTooltip(preserveAnchor=null){
    if(activeAnchor&&activeAnchor===preserveAnchor&&!hidden(activeAnchor))return;
    clearTimeout(tooltipTimer);tooltipTimer=null;
    if(activeAnchor){const ids=(activeAnchor.getAttribute('aria-describedby')||'').split(/\s+/).filter(id=>id&&id!=='game-tooltip');if(ids.length)activeAnchor.setAttribute('aria-describedby',ids.join(' '));else activeAnchor.removeAttribute('aria-describedby');}
    activeAnchor=null;tooltipPinned=false;tooltip.dataset.pinned='false';tooltip.hidden=true;
  }
  function placeTooltip(){
    if(!activeAnchor||hidden(activeAnchor))return hideTooltip();
    const rect=activeAnchor.getBoundingClientRect(),width=Math.min(activeAnchor.dataset.tooltipStyle==='item'?330:340,innerWidth-24);tooltip.style.width=width+'px';
    const height=Math.min(tooltip.offsetHeight||180,innerHeight-24),below=rect.bottom+10+height<=innerHeight-12;
    tooltip.dataset.placement=below?'below':'above';tooltip.style.left=Math.max(12,Math.min(rect.left+rect.width/2-width/2,innerWidth-width-12))+'px';
    tooltip.style.top=Math.max(12,Math.min(below?rect.bottom+10:rect.top-height-10,innerHeight-height-12))+'px';
  }
  function tooltipAnchor(target){
    let node=target?.closest?.('[data-tooltip]');if(!node||node.closest('[data-talent],#action-popover'))return null;
    const button=node.closest('button[data-tooltip]');if(button)node=button;
    if(node.matches('.unit-button')&&!$('#action-popover').hidden)return null;
    return hidden(node)?null:node;
  }
  function showTooltip(anchor,pin=false){
    clearTimeout(tooltipTimer);tooltipTimer=null;
    if(!anchor?.dataset.tooltip||hidden(anchor)||openSelect)return;
    if(activeAnchor===anchor&&!tooltip.hidden){tooltipPinned=tooltipPinned||pin;tooltip.dataset.pinned=String(tooltipPinned);return;}
    hideTooltip();activeAnchor=anchor;tooltipPinned=pin;tooltip.classList.toggle('item-tooltip',anchor.dataset.tooltipStyle==='item');tooltip.classList.toggle('item-bubble',anchor.dataset.tooltipStyle==='item');
    const host=anchor.closest('dialog[open]')||document.body;if(tooltip.parentElement!==host)host.append(tooltip);
    $('#game-tooltip-heading').textContent=anchor.dataset.tooltipHeading||'Thông tin';const content=$('#game-tooltip-content');if(anchor.dataset.tooltipHtml)content.innerHTML=anchor.dataset.tooltipHtml;else content.textContent=anchor.dataset.tooltip;
    $('#game-tooltip-note').textContent=anchor.dataset.tooltipNote||'';$('#game-tooltip-note').hidden=!anchor.dataset.tooltipNote;
    attachDescription(anchor);tooltip.dataset.pinned=String(tooltipPinned);tooltip.hidden=false;placeTooltip();
  }
  function refreshTooltip(anchor){if(activeAnchor!==anchor||tooltip.hidden)return;$('#game-tooltip-heading').textContent=anchor.dataset.tooltipHeading||'Thông tin';const content=$('#game-tooltip-content');if(anchor.dataset.tooltipHtml){if(content.innerHTML!==anchor.dataset.tooltipHtml)content.innerHTML=anchor.dataset.tooltipHtml;}else content.textContent=anchor.dataset.tooltip;placeTooltip();}
  function scheduleTooltipClose(){clearTimeout(tooltipTimer);tooltipTimer=setTimeout(()=>{tooltipTimer=null;if(!tooltipPinned)hideTooltip();},160);}
  function registerPopup(id,close){surfaces.set(id,close);}
  function closeInfo(except){for(const [id,close] of surfaces)if(id!==except&&id!=='action-popover'&&!$('#'+id)?.hidden)close();}
  function announcePopup(id){hideTooltip();closeSelect();closeInfo(id);surfaceOrder=surfaceOrder.filter(item=>item!==id);surfaceOrder.push(id);}

  function syncSelect(id){
    const control=selects.get(id);if(!control)return;const {select,trigger,list,value}=control;
    value.textContent=select.options[select.selectedIndex]?.textContent||'Chọn';
    list.querySelectorAll('[role="option"]').forEach(option=>option.setAttribute('aria-selected',String(option.dataset.value===select.value)));
    trigger.dataset.value=select.value;
  }
  function placeSelect(){
    if(!openSelect)return;const {trigger,list}=openSelect;if(hidden(trigger))return closeSelect();
    const rect=trigger.getBoundingClientRect(),width=Math.min(Math.max(rect.width,190),innerWidth-24);list.style.width=width+'px';
    const height=Math.min(list.scrollHeight||260,innerHeight-24),below=rect.bottom+height+7<=innerHeight-12;
    list.dataset.placement=below?'below':'above';list.style.left=Math.max(12,Math.min(rect.left,innerWidth-width-12))+'px';list.style.top=Math.max(12,Math.min(below?rect.bottom+7:rect.top-height-7,innerHeight-height-12))+'px';
  }
  function activateOption(index){
    if(!openSelect)return;const {list,trigger}=openSelect,options=[...list.querySelectorAll('[role="option"]')];openSelect.active=Math.max(0,Math.min(options.length-1,index));
    options.forEach((option,i)=>option.classList.toggle('option-active',i===openSelect.active));trigger.setAttribute('aria-activedescendant',options[openSelect.active].id);options[openSelect.active].scrollIntoView?.({block:'nearest'});
  }
  function closeSelect(restoreFocus=false){
    if(!openSelect)return;const {list,trigger}=openSelect;list.hidden=true;trigger.setAttribute('aria-expanded','false');trigger.removeAttribute('aria-activedescendant');openSelect=null;if(restoreFocus&&!hidden(trigger))trigger.focus();
  }
  function showSelect(control){
    if(hidden(control.trigger))return;hideTooltip();closeSelect();closeInfo();openSelect=control;control.list.hidden=false;control.trigger.setAttribute('aria-expanded','true');
    syncSelect(control.select.id);placeSelect();activateOption(Math.max(0,[...control.select.options].findIndex(option=>option.value===control.select.value)));
  }
  function chooseOption(index){
    if(!openSelect)return;const control=openSelect,options=[...control.select.options];control.select.value=options[index].value;control.select.dispatchEvent(new Event('change',{bubbles:true}));closeSelect(true);
  }
  function mountSelect(id){
    const select=$('#'+id),trigger=$('#'+id+'-trigger'),list=$('#'+id+'-options'),value=$('#'+id+'-value');if(!select||!trigger||!list)return;
    const control={select,trigger,list,value,active:0};selects.set(id,control);
    for(const [index,option] of [...select.options].entries()){
      const item=document.createElement('button');item.type='button';item.id=`${id}-option-${index}`;item.className='game-select-option';item.setAttribute('role','option');item.tabIndex=-1;item.dataset.value=option.value;
      const text=document.createElement('span'),mark=document.createElement('span');text.textContent=option.textContent;mark.textContent='✓';mark.className='option-mark';mark.setAttribute('aria-hidden','true');item.append(text,mark);list.append(item);
      item.addEventListener('mousedown',event=>event.preventDefault());item.addEventListener('click',()=>chooseOption(index));item.addEventListener('mouseover',()=>{if(openSelect===control)activateOption(index);});
    }
    trigger.addEventListener('click',()=>openSelect===control?closeSelect():showSelect(control));
    trigger.addEventListener('keydown',event=>{
      if(!['ArrowDown','ArrowUp','Home','End','Enter',' '].includes(event.key))return;event.preventDefault();const wasOpen=openSelect===control;
      if(!wasOpen){showSelect(control);if(event.key==='Home')activateOption(0);if(event.key==='End')activateOption(select.options.length-1);return;}
      if(['Enter',' '].includes(event.key))return chooseOption(control.active);
      activateOption(event.key==='Home'?0:event.key==='End'?select.options.length-1:control.active+(event.key==='ArrowDown'?1:-1));
    });
    select.addEventListener('change',()=>{syncSelect(id);});syncSelect(id);
  }

  function openModal(dialog,trigger=document.activeElement){
    if(dialog.open)return;hideTooltip();closeSelect();closeInfo();lastModalTrigger=trigger;dialog.showModal();dialog.addEventListener('close',restoreModalFocus,{once:true});dialog.querySelector('button:not(:disabled)')?.focus();
  }
  function closeModal(dialog){if(!dialog.open)return;dialog.close();}
  function restoreModalFocus(){hideTooltip();if(lastModalTrigger&&!hidden(lastModalTrigger))lastModalTrigger.focus();lastModalTrigger=null;}
  const help=$('#help');help.addEventListener('cancel',event=>{event.preventDefault();closeModal(help);});
  const helpTabs=[...help.querySelectorAll('[data-help-topic]')];
  function selectHelpTopic(tab){for(const button of helpTabs){const selected=button===tab;button.setAttribute('aria-selected',String(selected));button.tabIndex=selected?0:-1;document.getElementById(button.getAttribute('aria-controls')).hidden=!selected;}const content=help.querySelector('.help-content');if(content)content.scrollTop=0;}
  for(const tab of helpTabs)tab.addEventListener('click',()=>selectHelpTopic(tab));
  help.querySelector('[role="tablist"]')?.addEventListener('keydown',event=>{if(!['ArrowDown','ArrowUp','Home','End'].includes(event.key))return;const index=helpTabs.indexOf(event.target);if(index<0)return;event.preventDefault();event.stopPropagation();const next=event.key==='Home'?0:event.key==='End'?helpTabs.length-1:(index+(event.key==='ArrowDown'?1:-1)+helpTabs.length)%helpTabs.length;selectHelpTopic(helpTabs[next]);helpTabs[next].focus();});
  help.addEventListener('click',event=>{if(event.target!==help)return;const rect=help.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)closeModal(help);});

  document.addEventListener('mouseover',event=>{const anchor=tooltipAnchor(event.target);if(anchor&&!anchor.contains(event.relatedTarget))showTooltip(anchor);});
  document.addEventListener('mouseout',event=>{const anchor=tooltipAnchor(event.target);if(anchor&&!anchor.contains(event.relatedTarget)&&!tooltip.contains(event.relatedTarget)&&!definition.contains(event.relatedTarget)&&!tooltipPinned)scheduleTooltipClose();});
  document.addEventListener('focusin',event=>{const anchor=tooltipAnchor(event.target);if(anchor)showTooltip(anchor);});
  document.addEventListener('focusout',event=>{if(activeAnchor&&!activeAnchor.contains(event.relatedTarget)&&!tooltip.contains(event.relatedTarget)&&!definition.contains(event.relatedTarget)&&!tooltipPinned)scheduleTooltipClose();});
  tooltip.addEventListener('mouseenter',()=>clearTimeout(tooltipTimer));tooltip.addEventListener('mouseleave',event=>{if(!activeAnchor?.contains(event.relatedTarget)&&!definition.contains(event.relatedTarget)&&!tooltipPinned)scheduleTooltipClose();});
  document.addEventListener('pointerdown',event=>{lastPointer=event.pointerType||'mouse';if(!event.target.closest('#game-tooltip,#definition-bubble'))hideTooltip();},true);
  document.addEventListener('click',event=>{
    if(openSelect&&!openSelect.trigger.contains(event.target)&&!openSelect.list.contains(event.target))closeSelect();
    if(tooltip.contains(event.target)||event.target.closest('.skill-info,.effect-reference,#definition-bubble'))return;
    const anchors={'equipment-bubble':'[data-item]','skill-bubble':'[data-talent]','effect-bubble':'[data-effect]'};
    for(const [id,selector] of Object.entries(anchors))if(!$('#'+id).hidden&&!$('#'+id).contains(event.target)&&!event.target.closest(selector))surfaces.get(id)?.();
    const anchor=tooltipAnchor(event.target);
    if(anchor&&!anchor.matches('button:not(:disabled)')&&(lastPointer==='touch'||anchor.matches('[data-tooltip-static],.skill-slot'))){showTooltip(anchor,true);return;}
    hideTooltip();
  });
  document.addEventListener('keydown',event=>{
    if(['Enter',' '].includes(event.key)){
      const anchor=tooltipAnchor(event.target);if(anchor&&!anchor.matches('button:not(:disabled)')){showTooltip(anchor,true);event.preventDefault();event.stopImmediatePropagation();return;}
    }
    if(event.key==='Tab'){
      closeSelect();if(!help.open)return;const controls=[...help.querySelectorAll('button:not(:disabled),[href],input:not([type="hidden"]),[tabindex="0"]')].filter(node=>!hidden(node)&&node.tabIndex>=0);
      const first=controls[0],last=controls.at(-1);if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}return;
    }
    if(event.key!=='Escape')return;if(!definition.hidden){hideDefinition();event.preventDefault();event.stopImmediatePropagation();return;}let handled=true;
    if(openSelect)closeSelect(true);else if(!tooltip.hidden)hideTooltip();else if(help.open)closeModal(help);else{
      const id=[...surfaceOrder].reverse().find(name=>!hidden($('#'+name)));if(id)surfaces.get(id)?.(true);else handled=false;
    }
    if(handled){event.preventDefault();event.stopImmediatePropagation();}
  },true);
  addEventListener('resize',()=>{hideTooltip();placeSelect();});addEventListener('scroll',event=>{if(tooltip.contains(event.target)||event.target.closest?.('.skill-info,.effect-reference,#definition-bubble'))return;hideTooltip();placeSelect();},true);
  new MutationObserver(()=>{if(activeAnchor&&hidden(activeAnchor))hideTooltip();if(openSelect&&hidden(openSelect.trigger))closeSelect();}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','open']});
  const definition=document.createElement('div');definition.id='definition-bubble';definition.className='definition-bubble';definition.hidden=true;definition.setAttribute('role','tooltip');document.body.append(definition);
  let definitionAnchor=null,definitionTimer=null;
  function hideDefinition(){clearTimeout(definitionTimer);if(definitionAnchor)definitionAnchor.removeAttribute('aria-describedby');definitionAnchor=null;definition.hidden=true;}
  function showDefinition(anchor){clearTimeout(definitionTimer);definitionAnchor=anchor;definition.replaceChildren();const title=document.createElement('strong'),body=document.createElement('p');title.textContent=anchor.dataset.definitionTitle;body.textContent=anchor.dataset.definition;definition.append(title,body);definition.hidden=false;anchor.setAttribute('aria-describedby','definition-bubble');const rect=anchor.getBoundingClientRect(),width=Math.min(330,innerWidth-24);definition.style.width=width+'px';const height=Math.min(definition.offsetHeight||190,innerHeight-24);definition.style.left=Math.max(12,Math.min(rect.left,innerWidth-width-12))+'px';definition.style.top=Math.max(12,Math.min(rect.bottom+8+height<innerHeight?rect.bottom+8:rect.top-height-8,innerHeight-height-12))+'px';}
  document.addEventListener('mouseover',event=>{const anchor=event.target.closest('.effect-reference');if(anchor&&!anchor.contains(event.relatedTarget))showDefinition(anchor);});
  document.addEventListener('mouseout',event=>{if(event.target.closest('.effect-reference')&&!definition.contains(event.relatedTarget))definitionTimer=setTimeout(hideDefinition,180);});
  document.addEventListener('focusin',event=>{const anchor=event.target.closest('.effect-reference');if(anchor)showDefinition(anchor);});
  document.addEventListener('focusout',event=>{if(event.target.closest('.effect-reference')&&!definition.contains(event.relatedTarget))definitionTimer=setTimeout(hideDefinition,180);});
  document.addEventListener('click',event=>{const anchor=event.target.closest('.effect-reference');if(anchor){showDefinition(anchor);return;}if(!definition.contains(event.target))hideDefinition();},true);
  definition.addEventListener('mouseenter',()=>{clearTimeout(definitionTimer);clearTimeout(tooltipTimer);document.dispatchEvent(new CustomEvent('remnant-definition-enter'));});definition.addEventListener('mouseleave',event=>{hideDefinition();if(!tooltip.contains(event.relatedTarget)&&!definition.contains(event.relatedTarget)&&!tooltipPinned)scheduleTooltipClose();document.dispatchEvent(new CustomEvent('remnant-definition-leave',{detail:event.relatedTarget}));});
  new MutationObserver(()=>{if(definitionAnchor&&hidden(definitionAnchor))hideDefinition();}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
  addEventListener('resize',hideDefinition);addEventListener('scroll',event=>{if(!event.target.closest?.('#definition-bubble,#skill-bubble,#game-tooltip'))hideDefinition();},true);
  root.RemnantUI={hideTooltip,showTooltip,refreshTooltip,syncSelect,registerPopup,announcePopup,openModal,closeModal};
})(globalThis);

;
/* menus.js */
(function(root){
  'use strict';
  const P=root.RemnantProgression,R=root.RemnantRules,$=s=>document.querySelector(s);
  const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const rarityOf=item=>P.RARITIES.find(r=>r.id===item.rarity);
  const itemIcon=item=>root.RemnantItemArt.gear(item);
  function prepareNavigation(){
    const paths={character:'M20 21v-2a5 5 0 0 0-5-5H9a5 5 0 0 0-5 5v2M16 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',companions:'M15 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM16 3a4 4 0 0 1 0 8m5 10v-2a4 4 0 0 0-3-3.87',skills:'m14.5 3 6.5 6.5-10 10-6.5-6.5 10-10ZM13 4l7 7M3 21l4-4m-4-5 9 9',inventory:'M5 7h14l2 14H3L5 7ZM8 8V6a4 4 0 0 1 8 0v2M9 13h6m-6 4h6',quests:'M8 4h11v17H5V4h3Zm1-2h6v4H9V2ZM8 11h8m-8 4h8m-8 4h5'};
    const labels={character:'Nhân vật',companions:'Đồng Hành',skills:'Kỹ năng',inventory:'Túi đồ',quests:'Nhiệm vụ'};
    document.querySelectorAll('.nav-pages [data-view]').forEach(button=>{const id=button.dataset.view,badge=button.querySelector('#nav-points,#nav-companion-points');button.setAttribute('aria-label',labels[id]);button.innerHTML=`<span class="nav-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[id]}"/></svg></span><span class="nav-label">${labels[id]}</span><svg class="nav-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>`;if(badge)button.append(badge);});
  }
  function createMenus(bridge){
    prepareNavigation();
    // Current scripts also support a cached document from before class switching.
    if(!$('#change-class'))$('#skill-reset-control').insertAdjacentHTML('beforebegin',`<span id="class-change-control" tabindex="0" data-tooltip-heading="Đổi class" data-tooltip="Lần đầu miễn phí; các lần sau 10,000 Relz"><button id="change-class" class="skill-reset-button" type="button" aria-label="Đổi class" aria-haspopup="dialog" aria-controls="class-change-dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h15m-4-4 4 4-4 4M20 17H5m4-4-4 4 4 4"/></svg></button></span>`);
    if(!$('#class-change-dialog'))document.body.insertAdjacentHTML('beforeend',`<div id="class-change-dialog" class="world-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="class-change-title" aria-describedby="class-change-description" hidden><div class="world-dialog class-change-dialog"><span class="eyebrow">PHÁT TRIỂN NHÂN VẬT</span><h2 id="class-change-title">Đổi class</h2><p id="class-change-current"></p><p id="class-change-description">Trang bị đang mặc được tháo về túi. Toàn bộ điểm kỹ năng được hoàn lại và các ô kỹ năng mang theo được xóa. Giữ nguyên cấp, XP, vật phẩm và tiến độ nhiệm vụ.</p><div id="class-change-grid" class="class-change-grid" aria-label="Chọn class mới"></div><div id="class-change-preview" class="class-change-preview" aria-live="polite"></div><p id="class-change-price"></p><div id="class-change-wallet" class="shop-wallet"></div><p id="class-change-error" class="skill-reset-error" role="status" aria-live="polite"></p><div class="world-dialog-actions"><button type="button" id="cancel-class-change">Hủy</button><button type="button" id="confirm-class-change" class="primary" disabled>Xác nhận đổi class</button></div></div></div>`);
    let view='character',slot='weapon',itemId=null,skillId=null,pinned=false,hideTimer,suppressSkillFocus=false,pendingReset=null,pendingClassChange=null;
    const profile=()=>bridge.profile();
    const itemName=item=>`<span class="rarity-name" style="--rarity:${rarityOf(item).color}">${esc(item.name)}</span>`;
    function identity(){const p=profile(),cls=R.CLASSES[p.classId];return `<div class="workspace-identity"><span class="identity-seal" style="--class-color:${cls.color}">${(root.RemnantActors?.html(p)||R.CLASSES[p.classId].icon)}</span><div><span class="eyebrow">HỒ SƠ NHÂN VẬT</span><h1>${esc(p.name)}</h1><p>${p.classId} <span>·</span> Cấp ${p.level} <span>·</span> ${cls.role}</p></div><div class="profile-progress"><b>${p.level===R.MAX_LEVEL?'Cấp tối đa':`${p.xp} / ${R.xpRequired(p.level)} XP`}</b><span class="xp-track"><i style="width:${p.level===R.MAX_LEVEL?100:p.xp/R.xpRequired(p.level)*100}%"></i></span><small>${P.skillPoints(p)} điểm kỹ năng chưa dùng</small></div></div>`;}
    function refresh(){if(!profile())return;const p=profile();$('#nav-avatar').innerHTML=(root.RemnantActors?.html(p)||R.CLASSES[p.classId].icon);$('#nav-name').textContent=p.name;$('#nav-class').textContent=`${p.classId} · Lv.${p.level}`;$('#nav-points').textContent=P.skillPoints(p);$('#nav-points').hidden=!P.skillPoints(p);const companionPoints=root.RemnantCompanions.unspentPoints(p),companionBadge=$('#nav-companion-points');companionBadge.textContent=companionPoints;companionBadge.hidden=!companionPoints;companionBadge.setAttribute('aria-label',`${companionPoints} điểm kỹ năng Đồng Hành chưa dùng`);$('.nav-pages [data-view="companions"]').setAttribute('aria-label',companionPoints?`Đồng Hành, ${companionPoints} điểm kỹ năng chưa dùng`:'Đồng Hành');if(view==='character')renderCharacter();if(view==='skills')renderSkills();if(view==='inventory')bridge.inventoryOpened?.();if(view==='quests')bridge.questsOpened?.();if(view==='companions')bridge.companionsOpened?.();}
    function show(next){
      if(!profile())return;
      if(bridge.canNavigate&&!bridge.canNavigate(next))return;
      if(bridge.busy()){bridge.notify('Hãy chờ hành động hiện tại kết thúc.');return;}
      closeSkill();closeSkillReset(false);closeClassChange(false);view=next;
      for(const id of ['character','companions','skills','inventory','quests','battle','exploration'])$('#'+id+'-view').hidden=id!==next;
      document.querySelectorAll('[data-view]').forEach(button=>{button.classList.toggle('nav-current',button.dataset.view===next);button.setAttribute('aria-current',button.dataset.view===next?'page':'false');});
      $('#active-location').textContent={character:'Nhân vật',companions:'Đồng Hành',skills:'Kỹ năng',inventory:'Túi đồ',quests:'Nhiệm vụ',battle:'Chiến trường',exploration:'Thám hiểm'}[next];
      bridge.viewChanged(next);refresh();
      if(next==='battle')bridge.enterBattle();
    }
    function renderCharacterStats(candidateId=itemId){
      const p=profile();if(!p)return;
      const stats=P.characterStats(p),candidate=P.inventoryInSlot(p,slot).find(item=>item.id===candidateId);
      const after=candidate&&!P.equipReason(candidate,p,slot)&&p.equipment[slot]!==candidate.id?P.characterStats({...p,equipment:{...p.equipment,[slot]:candidate.id}}):null;
      $('#character-stats').innerHTML=[...R.STAT_SCHEMA,...R.EXTRA_STATS].map(([key,label,help])=>{
        const rate=P.RATE_KEYS.has(key),before=Number.parseFloat(P.formatStat(key,stats[key])),next=after?Number.parseFloat(P.formatStat(key,after[key])):before;
        const delta=Number((next-before).toFixed(rate?1:0)),amount=Math.abs(delta).toFixed(rate?1:0),unit=rate?'%':key==='speed'?' m':'';
        const change=delta?`<span class="stat-delta ${delta>0?'stat-increase':'stat-decrease'}" data-stat-change="${key}" data-change="${delta}" aria-label="${delta>0?'Tăng':'Giảm'} ${amount}${rate?' điểm %':unit} ${label}; sau trang bị ${P.formatStat(key,after[key])}"><span aria-hidden="true">${delta>0?'↑':'↓'}</span> ${amount}${unit}</span>`:'';
        return `${key==='damageReduction'?'<p class="stat-group-label">BỔ SUNG TỪ TRANG BỊ / KỸ NĂNG</p>':''}<div class="stat-row" data-tooltip="${esc(help)}" data-tooltip-heading="${label}" tabindex="0" data-tooltip-static><span class="stat-label">${label}</span>${change}<b data-stat="${key}">${P.formatStat(key,stats[key])}</b></div>`;
      }).join('');
    }
    function renderCharacter(){
      const p=profile(),items=P.equippedItems(p),cls=R.CLASSES[p.classId];
      $('#character-heading').innerHTML=identity();
      $('#doll-class-icon').innerHTML=(root.RemnantActors?.html(p,true)||cls.icon);$('#doll-class').textContent=p.classId;$('#doll-caption').textContent=cls.role;
      $('#equipment-slots').innerHTML=P.SLOTS.map(s=>{const item=items.find(i=>i.slot===s.id);return `<button class="equipment-slot ${slot===s.id?'slot-selected':''} ${item?'slot-filled':''}" data-equipment-slot="${s.id}" aria-pressed="${slot===s.id}" aria-label="${s.name}: ${item?esc(item.name):'Chưa trang bị'}"><span class="slot-icon" style="--rarity:${item?rarityOf(item).color:'#788c74'}">${item?itemIcon(item):s.icon}${item?'<i class="equipped-dot" aria-label="Đang trang bị"></i>':''}</span><span><b>${s.name}</b><small>${item?itemName(item):'Chưa trang bị'}</small></span></button>`;}).join('');
      $('#equipment-count').textContent=`${items.length} / ${P.SLOTS.length} ô đã trang bị`;
      renderInventory();
    }
    function renderInventory(){
      const p=profile(),all=P.inventoryInSlot(p,slot),current=all.find(i=>i.id===itemId),slotInfo=P.SLOTS.find(s=>s.id===slot);
      $('#equipment-list-title').textContent=slotInfo.name;$('#equipment-list-count').textContent=`${all.length} phù hợp · ${p.classId}`;
      const list=$('#equipment-list'),scrollTop=list.dataset.slot===slot?list.scrollTop:0;list.dataset.slot=slot;
      list.innerHTML=all.map(item=>{const equipped=p.equipment[slot]===item.id;return `<button class="inventory-item ${item.id===itemId?'item-selected':''}" data-item="${item.id}" aria-pressed="${item.id===itemId}" aria-label="${esc(item.name)} ${item.rarity}${equipped?', Đang trang bị':''}"><span class="item-avatar" style="--rarity:${rarityOf(item).color}">${itemIcon(item)}${equipped?'<i class="equipped-dot" aria-label="Đang trang bị"></i>':''}</span><span class="item-summary">${itemName(item)}<small>${item.rarity} <span>·</span> Lv.${item.requiredLevel||1} <span>·</span> ${Object.entries(item.primary).map(([key,value])=>`${P.labels[key]} ${P.formatStat(key,value)}`).join(' · ')}</small></span><span class="item-chevron">${equipped?'✓':'›'}</span></button>`;}).join('');
      list.scrollTop=scrollTop;
      renderCharacterStats(current?.id);
      const bubble=$('#equipment-bubble');bubble.hidden=!current;
      if(!current){$('#equipment-empty').hidden=false;return;}
      $('#equipment-empty').hidden=true;
      const equipped=p.equipment[slot]===current.id,unavailable=P.equipReason(current,p,slot);globalThis.RemnantUI.announcePopup('equipment-bubble');
      bubble.innerHTML=`<button class="bubble-close" data-close-item aria-label="Đóng thông tin trang bị">×</button>${root.RemnantEconomy.gearHTML(current,{equipped})}<div class="item-detail-footer"><span>${equipped?'● Đang trang bị':'Có trong túi đồ'}</span><button class="primary equip-button" data-toggle-equipment="${current.id}" ${bridge.canEdit()&&!unavailable?'':'disabled'}>${equipped?'Tháo trang bị':'Trang bị'} ${equipped?'−':'→'}</button></div>${unavailable?`<small>${unavailable}</small>`:bridge.canEdit()?'':'<small>Kết thúc giao tranh để thay trang bị.</small>'}`;
      positionItemBubble();
    }
    function positionItemBubble(){
      const bubble=$('#equipment-bubble');if(innerWidth>=1550||bubble.hidden){bubble.style.removeProperty('left');bubble.style.removeProperty('top');return;}
      const anchor=$(`[data-item="${itemId}"]`)?.getBoundingClientRect();if(!anchor)return;
      const width=Math.min(330,innerWidth-24),height=Math.min(bubble.scrollHeight||430,innerHeight-24);
      bubble.style.width=width+'px';bubble.style.left=Math.max(12,Math.min(anchor.right+14+width<=innerWidth?anchor.right+14:anchor.left-width-14,innerWidth-width-12))+'px';bubble.style.top=Math.max(12,Math.min(anchor.top,innerHeight-height-12))+'px';
    }
    function toggleEquipment(id){
      if(!bridge.canEdit())return bridge.notify('Thay trang bị trước hoặc sau giao tranh.');
      const p=profile(),item=P.inventoryFor(p.classId,p).find(i=>i.id===id);if(!item||P.equipReason(item,p,slot))return bridge.notify(P.equipReason(item,p,slot));
      if(p.equipment[slot]===id)delete p.equipment[slot];else p.equipment[slot]=id;
      bridge.changed('equipment');refresh();$('#sheet-update').textContent='Đã cập nhật chỉ số nhân vật.';
    }
    function renderSkills(){
      const p=profile(),cls=R.CLASSES[p.classId],nodes=P.nodesFor(p.classId);
      const resetReason=!bridge.canEdit()?'Kết thúc giao tranh để đặt lại kỹ năng.':P.resetSkillReason(p);$('#reset-skills').disabled=!!resetReason;$('#skill-reset-control').dataset.tooltip='Hoàn lại toàn bộ điểm đã cộng · 5,000 Relz mỗi lần.'+(resetReason?' '+resetReason:'');
      const classReason=!bridge.canEdit()?'Kết thúc giao tranh để đổi class.':P.classChangeCost(p)&&p.relz<P.CLASS_CHANGE_COST?'Cần 10,000 Relz để đổi class.':'';
      $('#change-class').disabled=!!classReason;$('#class-change-control').dataset.tooltip=(P.classChangeCost(p)?'Đổi class · 10,000 Relz mỗi lần.':'Lần đổi class đầu tiên miễn phí. Các lần sau 10,000 Relz.')+(classReason?' '+classReason:'');
      $('#skills-heading').innerHTML=identity();$('#points-available').textContent=P.skillPoints(p);$('#skills-class-title').textContent=`Cây kỹ năng ${p.classId}`;
      $('#skill-branches').innerHTML=cls.branches.map(branch=>`<span>${branch}</span>`).join('');
      $('#skill-loadout').innerHTML=[0,1,2,3].map((index)=>{const node=nodes.find(n=>n.id===p.loadout[index]);return `<div class="loadout-slot"><span>${index+1}</span><b>${node?`${R.skillIconHTML(node)} ${node.name}`:'Ô trống'}</b><small>${node?`Bậc ${P.rankOf(p,node.id)} / 5`:'Học kỹ năng để gắn vào ô'}</small></div>`;}).join('');
      $('#talent-tiers').innerHTML=`<section class="talent-tier basic-attack-tier"><div class="tier-label"><b>GỐC</b><small>Luôn có</small></div><div class="tier-nodes"><div class="talent-wrap" style="grid-column:1 / -1"><small class="talent-branch">ĐÒN ĐÁNH THƯỜNG</small><div class="talent-node talent-learned basic-attack-node" data-talent="attack" data-basic-attack tabindex="0" role="button" aria-label="${esc(R.basicAttack(p.classId).name)}, đòn đánh thường, không nâng cấp" aria-describedby="skill-bubble"><span class="talent-icon" aria-hidden="true">${R.skillIconHTML(R.basicAttack(p.classId))}</span><span class="talent-kind"><i class="resource-icon action-circle"></i></span><span class="basic-attack-label">SẴN CÓ</span></div><b class="talent-name">${esc(R.basicAttack(p.classId).name)}</b></div></div></section>`+[...new Set(nodes.map(n=>n.level))].sort((a,b)=>a-b).map(level=>`<section class="talent-tier ${p.level<level?'tier-locked':''}"><div class="tier-label"><b>LV.${String(level).padStart(2,'0')}</b><small>${level===1?'Khởi đầu':level===20?'Di sản':level===15?'Tinh thông':'Phát triển'}</small></div><div class="tier-nodes">${nodes.filter(n=>n.level===level).map(node=>{const rank=P.rankOf(p,node.id),reason=P.learnReason(p,node),locked=p.level<node.level||node.prereqs.some(([id,r])=>P.rankOf(p,id)<r),equipped=p.loadout.includes(node.id);return `<div class="talent-wrap" style="grid-column:${node.column===null?'1 / -1':node.column+1}"><small class="talent-branch">${node.branch}</small><div class="talent-node ${locked?'talent-locked':''} ${rank?'talent-learned':''} ${equipped?'talent-equipped':''}" data-talent="${node.id}" tabindex="0" role="button" aria-label="${esc(node.name)}, bậc ${rank} trên 5${locked?', Chưa đủ điều kiện':''}" aria-describedby="skill-bubble"><span class="talent-icon" aria-hidden="true">${R.skillIconHTML(node)}</span><span class="talent-kind">${node.activation==='passive'?'∞':node.type==='bonus'?'<i class="resource-icon bonus-diamond"></i>':'<i class="resource-icon action-circle"></i>'}</span><span class="talent-rank">${rank}/5</span><button class="talent-plus" data-learn="${node.id}" ${reason||!bridge.canEdit()?'disabled':''} aria-label="${rank?'Nâng':'Học'} ${esc(node.name)}" data-unavailable-reason="${esc(reason||(!bridge.canEdit()?'Kết thúc giao tranh để nâng kỹ năng.':'Dùng 1 điểm kỹ năng'))}">${rank===5?'✓':'+'}</button></div><b class="talent-name">${node.name}</b></div>`;}).join('')}</div></section>`).join('');
      $('#tree-innate').innerHTML=`<span class="detail-label">HỌC BẰNG ĐIỂM KỸ NĂNG</span><p>Khởi đầu có 1 điểm. Mỗi cấp nhận thêm 1 điểm; mỗi kỹ năng tối đa bậc 5. Bị động chỉ có tác dụng khi đã học.</p>${cls.proposed?'<p>Ranger / Warlock: bộ kỹ năng đề xuất, có thể tiếp tục điều chỉnh.</p>':''}`;
      requestAnimationFrame(drawConnections);
    }
    function drawConnections(){
      if(view!=='skills')return;const parent=$('#talent-canvas'),rect=parent.getBoundingClientRect(),svg=$('#talent-connections'),p=profile();
      const lines=[];for(const node of P.nodesFor(p.classId))for(const [required] of node.prereqs){const a=$(`[data-talent="${required}"]`)?.getBoundingClientRect(),b=$(`[data-talent="${node.id}"]`)?.getBoundingClientRect();if(!a||!b)continue;const x1=a.left+a.width/2-rect.left,y1=a.bottom-rect.top,y2=b.top-rect.top;lines.push(`<path class="${P.rankOf(p,required)?'path-learned':''}" d="M${x1},${y1} L${x1},${y2}"/>`);}
      svg.setAttribute('viewBox',`0 0 ${Math.max(1,rect.width)} ${Math.max(1,rect.height)}`);svg.innerHTML=lines.join('');
    }
    function skillDescription(node,rank){const p=profile();return R.skillBodyHTML(P.abilityFor(p,node.id,rank),P.characterStats(p));}
    function openSkill(id,anchor,pin=false,force=false){
      clearTimeout(hideTimer);hideTimer=null;const p=profile(),isBasic=id==='attack',node=isBasic?R.basicAttack(p.classId):P.nodesFor(p.classId).find(n=>n.id===id),bubble=$('#skill-bubble');if(!node)return;
      if(skillId===id&&!bubble.hidden&&!force){if(pin)pinned=true;return;}
      skillId=id;pinned=pin;
      const rank=P.rankOf(p,id),reason=isBasic?'':P.learnReason(p,node),type=node.activation==='active'?R.damageTypeOf(node):null;
      globalThis.RemnantUI.announcePopup('skill-bubble');bubble.hidden=false;bubble.innerHTML=isBasic?`<button class="bubble-close" data-close-skill aria-label="Đóng thông tin kỹ năng">×</button><div class="eyebrow">${p.classId} · ĐÒN ĐÁNH THƯỜNG</div><h3>${R.skillIconHTML(node)} ${node.name}</h3><div class="skill-detail-meta">Sẵn có · Không nâng cấp</div>${R.skillMetaHTML(node)}<div class="skill-current"><span class="detail-label">HIỆN TẠI</span>${R.skillBodyHTML(node,P.characterStats(p))}</div><p class="sheet-note">Luôn có trong chiến đấu ở ô 2. Không tiêu hao điểm kỹ năng.</p>`:`<button class="bubble-close" data-close-skill aria-label="Đóng thông tin kỹ năng">×</button><div class="eyebrow">${p.classId} · ${node.branch}</div><h3>${R.skillIconHTML(node)} ${node.name}</h3><div class="skill-detail-meta">Bậc ${rank}/5 · Yêu cầu Lv.${node.level}</div>${R.skillMetaHTML(P.abilityFor(p,id))}${node.cd?`<p class="cooldown-note">Chờ hết ${node.cd} lượt kế tiếp của bạn trước khi dùng lại.</p>`:''}<div class="skill-current"><span class="detail-label">${rank?'HIỆN TẠI':'BẬC 1'}</span>${skillDescription(node,Math.max(1,rank))}</div>${rank<5?`<div class="skill-next"><span class="detail-label">XEM TRƯỚC BẬC ${Math.max(1,rank)+1}</span>${skillDescription(node,Math.max(1,rank)+1)}</div>`:''}<div class="skill-prereqs"><span class="detail-label">ĐIỀU KIỆN</span>${node.prereqs.length?node.prereqs.map(([required,n])=>`<p class="${P.rankOf(p,required)>=n?'requirement-met':''}">${P.rankOf(p,required)>=n?'✓':'○'} ${P.nodesFor(p.classId).find(s=>s.id===required).name} bậc ${n}</p>`).join(''):'<p>Không yêu cầu kỹ năng trước.</p>'}</div><div class="skill-learn-footer"><span>${reason||'Tiêu hao 1 điểm kỹ năng'}</span><button data-learn="${id}" ${reason||!bridge.canEdit()?'disabled':''}>${rank===5?'Tối đa':rank?'Nâng cấp +':'Học +'}</button></div>${rank&&node.activation==='active'?`<div class="assign-skill"><span>Gắn kỹ năng vào</span>${[0,1,2,3].map(index=>`<button data-assign="${id}" data-slot="${index}" ${bridge.canEdit()?'':'disabled'}>${p.loadout[index]===id?'✓ ':''}Ô ${index+1}</button>`).join('')}</div>`:''}`;
      bubble.style.width=Math.min(350,innerWidth-24)+'px';
      const rect=anchor?.getBoundingClientRect()||{left:220,right:340,top:120,bottom:220},width=Math.min(350,innerWidth-24),height=Math.min(bubble.scrollHeight||500,innerHeight-32);bubble.style.width=width+'px';bubble.style.left=Math.max(12,Math.min(rect.right+16+width<=innerWidth?rect.right+16:rect.left-width-16,innerWidth-width-12))+'px';bubble.style.top=Math.max(12,Math.min(rect.top-10,innerHeight-height-12))+'px';
    }
    function closeSkill(restore=false){const id=skillId,inside=$('#skill-bubble').contains(document.activeElement);clearTimeout(hideTimer);$('#skill-bubble').hidden=true;skillId=null;pinned=false;if(restore&&inside&&id){suppressSkillFocus=true;$(`[data-talent="${id}"]`)?.focus();suppressSkillFocus=false;}}
    function closeSkillReset(restore=true){const wasOpen=!$('#skill-reset-confirm').hidden;pendingReset=null;$('#skill-reset-confirm').hidden=true;if(restore&&wasOpen&&view==='skills')$('#reset-skills').focus();}
    function requestSkillReset(){const p=profile();if(view!=='skills'||!bridge.canEdit()||P.resetSkillReason(p))return;globalThis.RemnantUI.announcePopup('skill-reset-confirm');pendingReset=p;$('#skill-reset-description').textContent=`Tiêu hao 5,000 Relz để hoàn lại ${P.spentPoints(p)} điểm đã cộng. Sau khi đặt lại, bạn có ${p.level} điểm kỹ năng chưa dùng.`;$('#skill-reset-wallet').innerHTML=globalThis.RemnantEconomy.walletHTML(p.relz);$('#skill-reset-error').textContent='';$('#skill-reset-confirm').hidden=false;$('#cancel-skill-reset').focus();}
    function confirmSkillReset(){const p=profile();if(!pendingReset||p!==pendingReset||view!=='skills')return closeSkillReset(false);const reason=!bridge.canEdit()?'Kết thúc giao tranh để đặt lại kỹ năng.':P.resetSkillReason(p);if(reason){$('#skill-reset-error').textContent=reason;return;}if(!P.resetSkills(p))return;closeSkillReset(false);closeSkill();bridge.changed('skill-reset');refresh();$('#skill-update').textContent='Đã hoàn lại toàn bộ điểm kỹ năng. Tiêu hao 5,000 Relz.';bridge.notify('Đã đặt lại kỹ năng · −5,000 Relz.');$('#skill-reset-control').focus();}
    $('#reset-skills').addEventListener('click',requestSkillReset);$('#cancel-skill-reset').addEventListener('click',()=>closeSkillReset());$('#confirm-skill-reset').addEventListener('click',confirmSkillReset);$('#skill-reset-confirm').addEventListener('click',event=>{if(event.target===$('#skill-reset-confirm'))closeSkillReset();});
    document.addEventListener('keydown',event=>{if($('#skill-reset-confirm').hidden||event.key!=='Tab')return;const first=$('#cancel-skill-reset'),last=$('#confirm-skill-reset');if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}},true);
    globalThis.RemnantUI.registerPopup('skill-reset-confirm',closeSkillReset);
    function closeClassChange(restore=true){const wasOpen=!$('#class-change-dialog').hidden;pendingClassChange=null;$('#class-change-dialog').hidden=true;if(restore&&wasOpen&&view==='skills')$('#change-class').focus();}
    function renderClassChange(){
      const p=profile(),choice=pendingClassChange?.selected,cost=P.classChangeCost(p);
      $('#class-change-current').textContent=`${p.name} · ${p.classId} · Lv.${p.level} · ${P.spentPoints(p)} điểm đã cộng`;
      $('#class-change-grid').innerHTML=Object.entries(R.CLASSES).map(([id,cls])=>`<button type="button" class="class-card class-change-option ${choice===id?'selected':''}" data-change-class="${id}" aria-pressed="${choice===id}" ${id===p.classId?'disabled':''}><span class="class-emblem">${root.RemnantActors?.html({classId:id,gender:p.gender},true)||cls.icon}</span><strong>${id}</strong><small>${id===p.classId?'Class hiện tại':cls.role}</small></button>`).join('');
      $('#class-change-preview').textContent=choice?`${choice} · ${R.CLASSES[choice].summary} Sau khi đổi: ${p.level} điểm kỹ năng chưa dùng.`:'Chọn class muốn chuyển sang.';
      $('#class-change-price').textContent=cost?'Chi phí lần này: 10,000 Relz.':'Lần đổi đầu tiên: Miễn phí. Các lần sau: 10,000 Relz.';
      $('#class-change-wallet').innerHTML=root.RemnantEconomy.walletHTML(p.relz);
      $('#confirm-class-change').textContent=cost?'Đổi class · 10,000 Relz':'Đổi class · Miễn phí';$('#confirm-class-change').disabled=!!P.changeClassReason(p,choice);
    }
    function requestClassChange(){const p=profile();if(view!=='skills'||!bridge.canEdit()||P.classChangeCost(p)&&p.relz<P.CLASS_CHANGE_COST)return;root.RemnantUI.announcePopup('class-change-dialog');pendingClassChange={profile:p,fromClass:p.classId,cost:P.classChangeCost(p),selected:null};$('#class-change-error').textContent='';renderClassChange();$('#class-change-dialog').hidden=false;$('#class-change-grid button:not(:disabled)').focus({preventScroll:true});$('.class-change-dialog').scrollTop=0;}
    function confirmClassChange(){
      const p=profile(),pending=pendingClassChange;if(!pending||pending.profile!==p||pending.fromClass!==p.classId||view!=='skills')return closeClassChange(false);
      const reason=!bridge.canEdit()?'Kết thúc giao tranh để đổi class.':P.changeClassReason(p,pending.selected);if(reason){$('#class-change-error').textContent=reason;return;}
      if(pending.cost!==P.classChangeCost(p)){pending.cost=P.classChangeCost(p);renderClassChange();$('#class-change-error').textContent='Chi phí đã thay đổi. Vui lòng kiểm tra và xác nhận lại.';return;}
      const next=pending.selected,cost=pending.cost;if(!P.changeClass(p,next))return;closeClassChange(false);closeSkill();itemId=null;bridge.changed('class-change');refresh();$('#skill-update').textContent=`Đã chuyển sang ${next}. Hoàn lại toàn bộ điểm kỹ năng và tháo trang bị về túi.`;bridge.notify(`Đã đổi sang ${next} · ${cost?'−10,000 Relz':'Miễn phí'}.`);$('#class-change-control').focus();
    }
    $('#change-class').addEventListener('click',requestClassChange);$('#cancel-class-change').addEventListener('click',()=>closeClassChange());$('#confirm-class-change').addEventListener('click',confirmClassChange);
    $('#class-change-grid').addEventListener('click',event=>{const button=event.target.closest('[data-change-class]');if(!pendingClassChange||!button||button.disabled)return;pendingClassChange.selected=button.dataset.changeClass;$('#class-change-error').textContent='';renderClassChange();$(`[data-change-class="${pendingClassChange.selected}"]`).focus();});
    $('#class-change-dialog').addEventListener('click',event=>{if(event.target===$('#class-change-dialog'))closeClassChange();});
    document.addEventListener('keydown',event=>{const dialog=$('#class-change-dialog');if(dialog.hidden||event.key!=='Tab')return;const buttons=[...dialog.querySelectorAll('button:not(:disabled)')],first=buttons[0],last=buttons.at(-1);if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}},true);
    root.RemnantUI.registerPopup('class-change-dialog',closeClassChange);
    function learnSkill(id){if(!bridge.canEdit())return;const p=profile();if(!P.learn(p,id))return;bridge.changed('skill');refresh();$('#skill-update').textContent='Đã học hoặc nâng cấp kỹ năng. Còn '+P.skillPoints(p)+' điểm.';const tile=$(`[data-talent="${id}"]`);openSkill(id,tile,true,true);}
    document.querySelectorAll('[data-view]').forEach(button=>button.addEventListener('click',()=>show(button.dataset.view)));
    $('#equipment-slots').addEventListener('click',event=>{const button=event.target.closest('[data-equipment-slot]');if(!button)return;slot=button.dataset.equipmentSlot;itemId=null;renderCharacter();});
    $('#equipment-list').addEventListener('scroll',positionItemBubble,{passive:true});
    $('#equipment-list').addEventListener('click',event=>{const button=event.target.closest('[data-item]');if(!button)return;itemId=button.dataset.item;renderInventory();});
    $('#equipment-list').addEventListener('mouseover',event=>{const button=event.target.closest('[data-item]');if(button&&!button.contains(event.relatedTarget))renderCharacterStats(button.dataset.item);});
    $('#equipment-list').addEventListener('mouseout',event=>{if(!$('#equipment-list').contains(event.relatedTarget))renderCharacterStats();});
    $('#equipment-list').addEventListener('focusin',event=>{const button=event.target.closest('[data-item]');if(button)renderCharacterStats(button.dataset.item);});
    $('#equipment-list').addEventListener('focusout',event=>{if(!$('#equipment-list').contains(event.relatedTarget))renderCharacterStats();});
    $('#equipment-bubble').addEventListener('click',event=>{event.stopPropagation();if(event.target.closest('[data-close-item]')){itemId=null;renderInventory();}const button=event.target.closest('[data-toggle-equipment]');if(button)toggleEquipment(button.dataset.toggleEquipment);});
    $('#talent-tiers').addEventListener('click',event=>{const plus=event.target.closest('[data-learn]');if(plus){event.stopPropagation();return learnSkill(plus.dataset.learn);}const tile=event.target.closest('[data-talent]');if(tile)openSkill(tile.dataset.talent,tile,true);});
    $('#talent-tiers').addEventListener('mouseover',event=>{const tile=event.target.closest('[data-talent]');if(tile&&!tile.contains(event.relatedTarget))openSkill(tile.dataset.talent,tile);});
    $('#talent-tiers').addEventListener('focusin',event=>{if(suppressSkillFocus)return;const tile=event.target.closest('[data-talent]');if(tile)openSkill(tile.dataset.talent,tile);});
    function scheduleSkillClose(){clearTimeout(hideTimer);hideTimer=setTimeout(()=>{hideTimer=null;if(!pinned)closeSkill();},200);}
    $('#talent-tiers').addEventListener('mouseout',event=>{const tile=event.target.closest('[data-talent]');if(!tile||tile.contains(event.relatedTarget)||event.relatedTarget?.closest?.('#skill-bubble'))return;if(!pinned)scheduleSkillClose();});
    $('#talent-tiers').addEventListener('focusout',event=>{if(event.relatedTarget?.closest?.('[data-talent],#skill-bubble'))return;if(!pinned)scheduleSkillClose();});
    $('#talent-tiers').addEventListener('keydown',event=>{if(event.target.matches('[data-talent]')&&['Enter',' '].includes(event.key)){event.preventDefault();openSkill(event.target.dataset.talent,event.target,true);}});
    $('#skill-bubble').addEventListener('mouseenter',()=>clearTimeout(hideTimer));$('#skill-bubble').addEventListener('mouseleave',event=>{if(event.relatedTarget?.closest?.('[data-talent],#definition-bubble'))return;if(!pinned)scheduleSkillClose();});
    $('#skill-bubble').addEventListener('click',event=>{event.stopPropagation();const learn=event.target.closest('[data-learn]'),assign=event.target.closest('[data-assign]');if(learn)return learnSkill(learn.dataset.learn);if(assign){if(!bridge.canEdit())return;const p=profile(),index=Number(assign.dataset.slot),existing=p.loadout.indexOf(assign.dataset.assign),old=p.loadout[index];if(existing>=0)p.loadout[existing]=old;p.loadout[index]=assign.dataset.assign;bridge.changed('loadout');refresh();openSkill(assign.dataset.assign,$(`[data-talent="${assign.dataset.assign}"]`),true,true);}if(event.target.closest('[data-close-skill]'))closeSkill();});
    document.addEventListener('remnant-definition-enter',()=>clearTimeout(hideTimer));
    document.addEventListener('remnant-definition-leave',event=>{if(!pinned&&!event.detail?.closest?.('[data-talent],#skill-bubble'))scheduleSkillClose();});
    document.addEventListener('keydown',event=>{if(event.key==='Escape'){closeSkill();itemId=null;if(view==='character'&&profile())renderInventory();}});
    document.addEventListener('click',event=>{if(!event.target.closest('#skill-bubble,[data-talent]'))closeSkill();});
    addEventListener('resize',()=>{closeSkill();drawConnections();positionItemBubble();});
    addEventListener('scroll',positionItemBubble,{passive:true});
    $('#workspace-change-character').addEventListener('click',()=>bridge.creator());
    globalThis.RemnantUI.registerPopup('skill-bubble',closeSkill);globalThis.RemnantUI.registerPopup('equipment-bubble',(restore=false)=>{const id=itemId;itemId=null;if(profile())renderInventory();else $('#equipment-bubble').hidden=true;if(restore&&id)$(`[data-item="${id}"]`)?.focus();});
    return {refresh,show,openEquipment(id){const item=P.ownedItems(profile()).find(i=>i.id===id);if(!item)return;slot=item.slot;itemId=id;show('character');},get view(){return view;},reset(){slot='weapon';itemId=null;closeSkill();show('character');}};
  }
  function createCreatorPreview(){
    if(!$('#creator-skill-preview'))document.body.insertAdjacentHTML('beforeend',`<div id="creator-skill-preview" class="world-modal-overlay creator-tree-overlay" role="dialog" aria-modal="true" aria-labelledby="creator-tree-title" hidden><section class="world-dialog creator-tree-dialog"><header class="creator-tree-header"><div id="creator-tree-identity"></div><button type="button" class="bubble-close" id="close-creator-tree" aria-label="Đóng xem trước cây kỹ năng">×</button></header><div class="creator-tree-toolbar"><p>Thử tự do bậc 1–5 · Chỉ số mẫu Lv1, chưa trang bị.</p><div><span id="creator-tree-points" aria-live="polite"></span><button type="button" id="reset-creator-tree">Đặt lại điểm mẫu</button></div></div><div class="creator-tree-body"><div class="creator-tree-scroll" tabindex="0" aria-label="Cây kỹ năng xem trước"><div id="creator-tree-canvas"><svg id="creator-tree-connections" aria-hidden="true"></svg><div id="creator-tree-tiers"></div></div></div><aside id="creator-tree-detail" class="creator-tree-detail" aria-label="Thông tin kỹ năng đang xem" tabindex="0"></aside></div><footer class="creator-tree-footer"><span>Điểm mẫu chỉ dùng để xem trước.</span><button type="button" id="done-creator-tree">Trở lại chọn class</button></footer></section></div>`);
    const modal=$('#creator-skill-preview'),list=$('#creator-tree-tiers'),detail=$('#creator-tree-detail');let sample=null,selected=null,returnFocus=null;
    const rank=id=>P.rankOf(sample,id);
    function close(restore=true){if(modal.hidden)return;modal.hidden=true;$('.creator-wrap')?.removeAttribute('inert');root.RemnantUI.hideTooltip();if(restore&&returnFocus?.isConnected)returnFocus.focus();sample=null;selected=null;}
    function points(){const total=Object.values(sample.ranks).reduce((n,r)=>n+r,0);$('#creator-tree-points').textContent=`Đã thử: ${total} điểm mẫu`;}
    function drawConnections(){if(modal.hidden||!sample)return;const parent=$('#creator-tree-canvas'),r=parent.getBoundingClientRect(),svg=$('#creator-tree-connections'),paths=[];for(const node of P.nodesFor(sample.classId))for(const [required]of node.prereqs){const a=list.querySelector(`[data-preview-node="${required}"]`)?.getBoundingClientRect(),b=list.querySelector(`[data-preview-node="${node.id}"]`)?.getBoundingClientRect();if(!a||!b)continue;const x=a.left+a.width/2-r.left;paths.push(`<path d="M${x},${a.bottom-r.top}L${x},${b.top-r.top}" class="${rank(required)?'sample-path-learned':''}"/>`);}svg.setAttribute('viewBox',`0 0 ${Math.max(1,parent.clientWidth)} ${Math.max(1,parent.scrollHeight)}`);svg.innerHTML=paths.join('');}
    function select(id){if(!sample)return;const basic=id==='attack',node=basic?R.basicAttack(sample.classId):P.nodesFor(sample.classId).find(n=>n.id===id);if(!node)return;selected=id;list.querySelectorAll('[data-preview-node]').forEach(card=>{const active=card.dataset.previewNode===id;card.classList.toggle('sample-selected',active);card.querySelector('[data-preview-skill]')?.setAttribute('aria-pressed',String(active));});const current=basic?1:Math.max(1,rank(id)),skill=basic?node:P.abilityFor(sample,id,current),stats=P.characterStats(sample);
      detail.innerHTML=`<span class="eyebrow">${esc(sample.classId)} · ${basic?'ĐÒN ĐÁNH THƯỜNG':esc(node.branch)}</span><h3>${R.skillIconHTML(skill)} ${esc(node.name)}</h3><div class="skill-detail-meta">${basic?'Sẵn có · Không nâng cấp':`Bậc mẫu ${rank(id)}/5 · Yêu cầu Lv.${node.level}`}</div>${R.skillMetaHTML(skill)}<div class="skill-current"><span class="detail-label">${basic?'ĐÒN ĐÁNH THƯỜNG':`XEM BẬC ${current}`}</span>${R.skillBodyHTML(skill,stats)}</div>${!basic&&current<5?`<div class="skill-next"><span class="detail-label">BẬC ${current+1}</span>${R.skillBodyHTML(P.abilityFor(sample,id,current+1),stats)}</div>`:''}${!basic?`<div class="skill-prereqs"><span class="detail-label">ĐIỀU KIỆN HỌC TRONG GAME</span>${node.prereqs.length?node.prereqs.map(([required,n])=>`<p>${esc(P.nodesFor(sample.classId).find(s=>s.id===required).name)} bậc ${n}</p>`).join(''):'<p>Không yêu cầu kỹ năng trước.</p>'}</div>`:''}`;detail.scrollTop=0;
    }
    function card(node,basic=false){const r=basic?0:rank(node.id);return `<article class="sample-skill-card ${r?'sample-learned':''}" data-preview-node="${node.id}" style="grid-column:${basic||node.column===null?'1 / -1':node.column+1}"><button type="button" class="sample-skill-inspect" data-preview-skill="${node.id}" aria-pressed="false"><span class="sample-skill-icon">${R.skillIconHTML(node)}</span><span><b>${esc(node.name)}</b><small>${basic?'Đòn đánh thường':node.activation==='passive'?'Bị động':node.type==='bonus'?'Bonus Action':'Action'}</small></span></button>${basic?'<span class="sample-basic-label">SẴN CÓ · KHÔNG NÂNG CẤP</span>':`<div class="sample-rank-controls"><button type="button" data-preview-decrease="${node.id}" aria-label="Giảm bậc mẫu ${esc(node.name)}" ${r?'':'disabled'}>−</button><span data-preview-rank="${node.id}" aria-live="polite">${r}/5</span><button type="button" data-preview-increase="${node.id}" aria-label="Tăng bậc mẫu ${esc(node.name)}" ${r>=5?'disabled':''}>+</button></div>`}</article>`;}
    function render(){const nodes=P.nodesFor(sample.classId);list.innerHTML=`<section class="sample-tier"><h3>GỐC</h3><div class="sample-tier-nodes">${card(R.basicAttack(sample.classId),true)}</div></section>`+[...new Set(nodes.map(n=>n.level))].sort((a,b)=>a-b).map(level=>`<section class="sample-tier"><h3>LV.${level}</h3><div class="sample-tier-nodes">${nodes.filter(n=>n.level===level).map(n=>card(n)).join('')}</div></section>`).join('');points();select(selected||nodes[0].id);requestAnimationFrame(drawConnections);}
    function adjust(id,delta){const node=P.nodesFor(sample.classId).find(n=>n.id===id);if(!node)return;const next=Math.max(0,Math.min(5,rank(id)+delta));if(next===rank(id))return;if(next)sample.ranks[id]=next;else delete sample.ranks[id];const card=list.querySelector(`[data-preview-node="${id}"]`);card.classList.toggle('sample-learned',next>0);card.querySelector('[data-preview-rank]').textContent=`${next}/5`;card.querySelector('[data-preview-decrease]').disabled=next===0;card.querySelector('[data-preview-increase]').disabled=next===5;points();select(id);requestAnimationFrame(drawConnections);}
    list.addEventListener('click',event=>{if(!sample)return;const plus=event.target.closest('[data-preview-increase]'),minus=event.target.closest('[data-preview-decrease]'),inspect=event.target.closest('[data-preview-skill]');if(plus)adjust(plus.dataset.previewIncrease,1);else if(minus)adjust(minus.dataset.previewDecrease,-1);else if(inspect)select(inspect.dataset.previewSkill);});
    list.addEventListener('mouseover',event=>{const button=event.target.closest('[data-preview-skill]');if(button&&!button.contains(event.relatedTarget)&&selected!==button.dataset.previewSkill)select(button.dataset.previewSkill);});list.addEventListener('focusin',event=>{const button=event.target.closest('[data-preview-skill]');if(button&&selected!==button.dataset.previewSkill)select(button.dataset.previewSkill);});
    $('#close-creator-tree').onclick=()=>close();$('#done-creator-tree').onclick=()=>close();$('#reset-creator-tree').onclick=()=>{if(!sample)return;sample.ranks={};const scroll=modal.querySelector('.creator-tree-scroll'),top=scroll.scrollTop;render();scroll.scrollTop=top;$('#reset-creator-tree').focus();};modal.addEventListener('click',event=>{if(event.target===modal)close();});
    document.addEventListener('keydown',event=>{if(modal.hidden||event.key!=='Tab')return;const controls=[...modal.querySelectorAll('button:not([disabled]),[tabindex="0"]')].filter(el=>!el.closest('[hidden]')),first=controls[0],last=controls.at(-1);if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}},true);addEventListener('resize',drawConnections);root.RemnantUI.registerPopup('creator-skill-preview',close);
    return {open({classId,gender},trigger){if(!R.CLASSES[classId])return;sample={classId,gender,level:1,ranks:{},equipment:{},gearCounts:{},loadout:[null,null,null,null],inventoryVersion:1};selected=null;returnFocus=trigger||document.activeElement;root.RemnantUI.announcePopup('creator-skill-preview');$('#creator-tree-identity').innerHTML=`${root.RemnantActors?.portraitHTML({classId,gender})||''}<div><span class="eyebrow">XEM TRƯỚC CLASS</span><h2 id="creator-tree-title">Cây kỹ năng ${esc(classId)}</h2></div>`;modal.hidden=false;$('.creator-wrap')?.setAttribute('inert','');render();modal.querySelector('.creator-tree-scroll').scrollTop=0;$('#close-creator-tree').focus();},close};
  }
  root.RemnantMenus={createMenus,createCreatorPreview};
})(globalThis);

;
/* world-data.js */
(function(root){
'use strict';
const WIDTH=72,HEIGHT=40,STEP=.5;
const VALE_ID='beast-vale';
const TOMB_ID='lake-tomb',TOMB_BOSS='tattankhamun',TOMB_TOKEN='tomb-token',TOMB_BASE_LEVEL=30;
const NIGHTMOON_TOKEN='nightmoon-token';
const ISAAC={id:'isaac',name:'Nhà khảo cổ Isaac',x:39.8,y:7.3,icon:'⌖',color:'#e0be84',quote:'Sau lớp đá dưới mặt hồ là một cổ mộ. Những người đi trước đã đánh thức thứ gì đó ở khoang cuối.'};
const GODRIC={id:'godric',name:'Trinh sát Godric',x:54.8,y:23.2,faction:'army',actorClass:'Ranger',icon:'⌕',color:'#a8be99',quote:'Ta nghe người đánh xe kể rằng ở Arragona, thú hoang đã xuống tận mương nước cạnh làng.'};
const SIGNATURE_ENVOY={name:'Sứ Giả Trấn Phái',envoy:true,icon:'⚔',color:'#d8b56b',quote:'Mang lệnh bài và nguyên liệu đến đây. Ta sẽ đổi cho ngươi trang bị của bản phái.'};
// Keep the original seeded layout, then add groups without moving saved entities.
const BASE_ENCOUNTER_COUNTS={irrowa:9,taxorr:9,bolspock:7,mawles:10};
const ENCOUNTER_COUNTS={irrowa:15,taxorr:16,bolspock:14,frontier:17,mawles:17,'mawles-cave':9,'mawles-cave-depths':11};
const ZONE_LEVELS={irrowa:[1,5],taxorr:[6,11],bolspock:[12,18],frontier:[19,25],mawles:[26,32],'mawles-cave':[31,34],'mawles-cave-depths':[33,38],[VALE_ID]:[35,40],[TOMB_ID]:[30,root.RemnantRules.MAX_LEVEL]};
const REGIONS={solgaard:{id:'solgaard',name:'SOLGAARD',levelLabel:'Lv1–40',zones:['solgaard','irrowa','taxorr','bolspock','frontier','mawles','arragona',VALE_ID]}};
// Portals are fixed world landmarks; reset visits only regenerates encounters/resources.
const PORTALS={
 solgaard:[{id:'portal-solgaard-mawles',x:3.3,y:20.1,destination:'mawles',arrivalPortalId:'portal-mawles-solgaard',name:'Lối tới Thung lũng Mawles',color:'#c8e8a1'},{id:'portal-solgaard-taxorr',x:35.9,y:38.1,destination:'taxorr',arrivalPortalId:'portal-taxorr-solgaard',name:'Cổng tới Đầm lầy Taxorr',color:'#c2a4ee'},{id:'portal-solgaard-irrowa',x:69.2,y:19.6,destination:'irrowa',arrivalPortalId:'portal-irrowa-solgaard',name:'Cổng tới Rừng Irrawa',color:'#8ce5cf'}],
 irrowa:[{id:'portal-irrowa-solgaard',x:5.7,y:35.4,destination:'solgaard',arrivalPortalId:'portal-solgaard-irrowa',name:'Cổng về Thành Solgaard',color:'#f0d49a'},{id:'portal-irrowa-bolspock',x:70.4,y:8.7,destination:'bolspock',arrivalPortalId:'portal-bolspock-irrowa',name:'Cổng tới Hậu tuyến Bolspock',color:'#efb285'}],
 taxorr:[{id:'portal-taxorr-solgaard',x:5.7,y:35.4,destination:'solgaard',arrivalPortalId:'portal-solgaard-taxorr',name:'Cổng về Thành Solgaard',color:'#f0d49a'}],
 bolspock:[{id:'portal-bolspock-irrowa',x:3.6,y:31.3,destination:'irrowa',arrivalPortalId:'portal-irrowa-bolspock',name:'Cổng về Rừng Irrawa',color:'#8ce5cf'},{id:'portal-bolspock-frontier',x:62.8,y:8.7,destination:'frontier',arrivalPortalId:'portal-frontier-bolspock',name:'Cổng tới Tiền đồn Biên giới',color:'#e9bd7f'}],
 mawles:[{id:'portal-mawles-solgaard',x:80,y:41,destination:'solgaard',arrivalPortalId:'portal-solgaard-mawles',name:'Cổng về Thành Solgaard',color:'#f0d49a'},
  {id:'portal-mawles-arragona',x:3.8,y:27.5,destination:'arragona',arrivalPortalId:'portal-arragona-mawles',name:'Lối tới Làng Arragona',color:'#f2d997'},
  {id:'portal-mawles-cave',x:43,y:6.1,destination:'mawles-cave',arrivalPortalId:'portal-cave-mawles',name:'Thủy Động Mawles tầng 1',color:'#90e6df'}],
 arragona:[{id:'portal-arragona-mawles',x:75.6,y:25.5,destination:'mawles',arrivalPortalId:'portal-mawles-arragona',name:'Lối về Thung lũng Mawles',color:'#c8e8a1'},
  {id:'portal-arragona-vale',x:3.3,y:33,destination:VALE_ID,arrivalPortalId:'portal-vale-arragona',name:'Lối tới Bách Thú Cốc',color:'#9de2a8'}],
 [VALE_ID]:[{id:'portal-vale-arragona',x:77.5,y:38,destination:'arragona',arrivalPortalId:'portal-arragona-vale',name:'Lối về Làng Arragona',color:'#f2d997'}],
 'mawles-cave':[{id:'portal-cave-mawles',x:3.3,y:26,destination:'mawles',arrivalPortalId:'portal-mawles-cave',name:'Lối về Thung lũng Mawles',color:'#d8e2b4'},
  {id:'portal-cave-depths',x:44,y:27.3,destination:'mawles-cave-depths',arrivalPortalId:'portal-depths-cave',name:'Lối lên Thủy Động Mawles tầng 2',color:'#c3adf6'}],
 'mawles-cave-depths':[{id:'portal-depths-cave',x:4.3,y:27.7,destination:'mawles-cave',arrivalPortalId:'portal-cave-depths',name:'Lối về Thủy Động Mawles tầng 1',color:'#90e6df'}],
 frontier:[{id:'portal-frontier-bolspock',x:8,y:45,destination:'bolspock',arrivalPortalId:'portal-bolspock-frontier',name:'Cổng về Hậu tuyến Bolspock',color:'#efb285'}]
};
const COACHES={
 'coach-solgaard':{id:'coach-solgaard',name:'Xa Phu Thành Solgaard',zoneId:'solgaard',x:46.3,y:14.4,coach:true,icon:'⌖',color:'#b99c6d'},
 'coach-frontier':{id:'coach-frontier',name:'Xa Phu Biên giới',zoneId:'frontier',x:28.7,y:37.3,coach:true,icon:'⌖',color:'#a68777'},
 'coach-arragona':{id:'coach-arragona',name:'Xa phu Làng Arragona',zoneId:'arragona',x:68,y:35,coach:true,icon:'⌖',color:'#bb9f72'}
};
function coachArrival(zone,id){const npc=zone.npcs.find(n=>n.id===id);if(!npc)return null;for(const radius of [1.2,1.5,1.8,2.1])for(let i=0;i<16;i++){const angle=Math.PI/2+i*Math.PI/8,p={x:root.RemnantRules.round2(npc.x+Math.cos(angle)*radius),y:root.RemnantRules.round2(npc.y+Math.sin(angle)*radius)};if(walkable(zone,p)&&zone.npcs.every(n=>Math.hypot(n.x-p.x,n.y-p.y)>=.8)&&lineClear(zone,npc,p))return p;}return null;}
const RESOURCES={wood:{name:'Que gỗ',icon:'╱',color:'#a58655'},sandal:{name:'Thô Mộc',icon:'╱',color:'#c19067'},stone:{name:'Đá',icon:'◆',color:'#c2c8c7'},copper:{name:'Quặng đồng',icon:'◆',color:'#bda68f'}};
// Crafting materials share the bag/save, but never spawn as gatherable map nodes.
const MATERIAL_RARITIES=['Common','Uncommon','Rare','Epic','Legendary'];
const MATERIAL_FAMILIES={wood:'Gỗ công nghiệp',sandal:'Đàn Mộc',stone:'Đá công nghiệp',copper:'Đồng Thỏi',hide:'Da cứng',gem:'Ngọc tinh chế'};
const MATERIALS={...RESOURCES,hide:{name:'Da thô',icon:'▱',color:'#c5976c'},gem:{name:'Ngọc thạch thô',icon:'◈',color:'#98c6cb'}};
MATERIALS[TOMB_TOKEN]={name:'Lệnh bài Cổ Mộ',icon:'✦',color:'#e6c681',rarity:'Rare',description:'Nhận từ rương và các trận thắng trong Cổ Mộ Lòng Hồ. Dùng để đổi trang bị trấn phái nhóm Lv30 với Sứ Giả Trấn Phái.'};
MATERIALS[NIGHTMOON_TOKEN]={name:'Dạ Nguyệt Lệnh Bài',icon:'☾',color:'#c2a5e9',rarity:'Epic',description:'Dùng để đổi trang bị trấn phái nhóm Lv50 với Sứ Giả Trấn Phái.'};
for(const [family,icon,color]of [['wood','▤','#bc9862'],['sandal','▤','#c19067'],['stone','⬡','#b7c6cb'],['copper','▰','#ce8a5b'],['hide','▱','#c5976c'],['gem','◈','#98c6cb']])for(let tier=1;tier<=5;tier++){const id=`industrial-${family}-${tier}`;MATERIALS[id]={id,family,tier,rarity:MATERIAL_RARITIES[tier-1],name:`${MATERIAL_FAMILIES[family]} cấp ${tier}`,icon,color};}
const FOES={
 wolf:{name:'Sói Irrowa',icon:'♞',role:'Thú săn mồi',kind:'guard',species:'wolf',health:32,growth:6.5,strength:10,powerGrowth:2.1,range:1.5,move:6,armor:7,armorGrowth:.9,magicResist:5,resistGrowth:.8,accuracy:19,evasion:12,agility:12,energy:6,regen:1.8,type:'physical'},
 bandit:{name:'Cướp rừng',icon:'⚔',role:'Cận chiến',kind:'guard',health:40,growth:8,strength:12,powerGrowth:2.3,range:1.5,move:5,armor:11,armorGrowth:1.2,magicResist:6,resistGrowth:.85,accuracy:21,evasion:7,agility:9,energy:6,regen:1.6,type:'physical'},
 archer:{name:'Cung thủ lưu vong',icon:'➶',role:'Đánh xa',kind:'archer',health:27,growth:6,strength:11,powerGrowth:2.2,range:4.5,move:5,armor:5,armorGrowth:.8,magicResist:7,resistGrowth:1,accuracy:24,evasion:14,agility:12,energy:7,regen:1.9,type:'physical'},
 shaman:{name:'Pháp sư hoang dã',icon:'☽',role:'Pháp thuật',kind:'mage',health:30,growth:6.8,strength:13,powerGrowth:2.4,range:4,move:4.5,armor:4,armorGrowth:.65,magicResist:11,resistGrowth:1.25,accuracy:22,evasion:6,agility:10,energy:8,regen:2.1,type:'magic'},
 alpha:{name:'Vargan — Nanh Vương Irrowa',icon:'♞',role:'Miniboss · Thú săn đầu đàn',kind:'alpha',species:'wolf',rank:'miniboss',bossLevel:5,health:300,strength:42,armor:32,magicResist:20,critChance:12.5,critDamage:130,omniVamp:0,range:1.5,move:6.5,accuracy:25,evasion:13,agility:15,energy:8,regen:1.75,type:'physical'},
 bat:{name:'Dơi quỷ dị',icon:'◭',role:'Thú bay · Hút máu',kind:'bat',species:'bat',health:25,growth:5.8,strength:9,powerGrowth:1.9,range:1.5,move:7,armor:4,armorGrowth:.7,magicResist:8,resistGrowth:1,accuracy:23,evasion:18,agility:16,energy:7,regen:2,type:'physical'},
 crocodile:{critChance:6.5,name:'Cá sấu nhiễm bệnh',icon:'◆',role:'Cận chiến · Độc bệnh',kind:'crocodile',species:'crocodile',health:44,growth:8.8,strength:13,powerGrowth:2.5,range:1.5,move:5,armor:13,armorGrowth:1.3,magicResist:7,resistGrowth:.9,accuracy:19,evasion:6,agility:7,energy:8,regen:1.9,type:'physical'},
 lumberjack:{name:'Lâm tặc',icon:'⚒',role:'Cận chiến · Rìu chiến',kind:'lumberjack',health:40,growth:8,strength:12,powerGrowth:2.35,range:1.5,move:5.5,armor:10,armorGrowth:1.15,magicResist:7,resistGrowth:.9,accuracy:22,evasion:8,agility:10,energy:7,regen:1.8,type:'physical'},
 darktree:{name:'Cây hắc ám',icon:'♠',role:'Phép thuật · Trói buộc',kind:'darktree',species:'darktree',health:46,growth:9,strength:14,powerGrowth:2.5,range:4,move:3.5,armor:9,armorGrowth:1.05,magicResist:14,resistGrowth:1.4,accuracy:22,evasion:4,agility:5,energy:10,regen:2.4,type:'magic'},
 krokk:{name:'Cá Sấu Chúa Krokk',icon:'◆',role:'Miniboss · Chúa tể đầm lầy',kind:'krokk',species:'crocodile',rank:'miniboss',bossLevel:10,health:525,strength:67,armor:60,magicResist:32,critChance:8,critDamage:145,omniVamp:0,range:1.5,move:6,accuracy:21,evasion:16,agility:10,energy:9,regen:2.5,type:'physical'},
 bird:{name:'Chim biến dị',icon:'➶',role:'Thú bay · Đột kích',kind:'bird',species:'bird',health:27,growth:6.5,strength:11,powerGrowth:2.2,range:1.5,move:7,armor:6,armorGrowth:.85,magicResist:9,resistGrowth:1,accuracy:24,evasion:17,agility:15,energy:7,regen:2.1,type:'physical'},
 poisonSoldier:{critChance:7.5,name:'Binh Sĩ Nhiễm Độc',icon:'⚔',role:'Cận chiến · Nhiễm độc',kind:'poisonSoldier',species:'infected',health:44,growth:9,strength:14,powerGrowth:2.6,range:1.5,move:5.5,armor:14,armorGrowth:1.35,magicResist:10,resistGrowth:1.1,accuracy:23,evasion:7,agility:10,energy:9,regen:2.2,type:'physical'},
 darkSorcerer:{name:'Thuật Sư Hắc Ám',icon:'☽',role:'Phép thuật · Nguyền rủa',kind:'darkSorcerer',species:'darkSorcerer',health:33,growth:7.5,strength:15,powerGrowth:2.8,range:4.5,move:5,armor:7,armorGrowth:.8,magicResist:14,resistGrowth:1.4,accuracy:24,evasion:9,agility:12,energy:12,regen:2.8,type:'magic'},
 racule:{name:'Dơi Ác Thần Racule',icon:'◭',role:'Miniboss · Ác thần đêm',kind:'racule',species:'bat',rank:'miniboss',bossLevel:15,health:700,strength:85,armor:45,magicResist:67,critChance:8,critDamage:125,omniVamp:12.5,range:1.5,move:7,accuracy:18,evasion:20,agility:16,energy:12,regen:3,type:'physical'},
 frontierThief:{critChance:17.5,critDamage:135,name:'Đạo Tặc Biên giới',icon:'⚔',role:'Cơ động · Phá giáp',kind:'frontierThief',minLevel:19,maxLevel:22,health:37,growth:7.5,strength:13,powerGrowth:2.5,range:1.5,move:7,armor:9,armorGrowth:1,magicResist:10,resistGrowth:1.1,accuracy:25,evasion:17,agility:17,energy:12,regen:2.4,type:'physical'},
 frontierInfantry:{critDamage:130,name:'Bộ Binh Biên giới',icon:'⚔',role:'Cận chiến · Đẩy lùi',kind:'frontierInfantry',minLevel:20,maxLevel:24,health:49,growth:9.5,strength:15,powerGrowth:2.7,range:1.5,move:5.5,armor:16,armorGrowth:1.5,magicResist:10,resistGrowth:1.1,accuracy:24,evasion:8,agility:10,energy:14,regen:2.5,type:'physical'},
 frontierArcher:{critChance:20,name:'Xạ Binh Biên giới',icon:'➶',role:'Tầm xa · Xuyên giáp',kind:'frontierArcher',minLevel:19,maxLevel:21,health:32,growth:7,strength:14,powerGrowth:2.5,range:4.5,move:6,armor:7,armorGrowth:.9,magicResist:10,resistGrowth:1.1,accuracy:28,evasion:14,agility:14,energy:13,regen:2.4,type:'physical'},
 leopard:{critChance:12,critDamage:140,name:'Báo Đốm hoang',icon:'♞',role:'Thú săn mồi · Chảy máu',kind:'leopard',species:'leopard',minLevel:22,maxLevel:25,health:42,growth:8.5,strength:14,powerGrowth:2.65,range:1.5,move:8,armor:10,armorGrowth:1.1,magicResist:8,resistGrowth:.9,accuracy:26,evasion:19,agility:19,energy:12,regen:2.4,type:'physical'},
 bearCub:{anchorLevel:25,accuracyGrowth:0,evasionGrowth:0,energyGrowth:0,regenGrowth:0,agilityGrowth:0,name:'Tiểu Hùng Quái',icon:'♟',role:'Thú hộ vệ · Vuốt nặng',kind:'bearCub',species:'bear',minLevel:25,maxLevel:25,health:195,growth:10,strength:62,powerGrowth:2.65,range:1.5,move:6,armor:50.4,armorGrowth:1.35,magicResist:37,resistGrowth:1,accuracy:18,evasion:18.8,agility:17.2,energy:17,regen:3.46,type:'physical'},
 greatBear:{name:'Đại Hùng Quái',icon:'♟',role:'Miniboss · Gấu khổng lồ',kind:'greatBear',species:'bear',rank:'miniboss',bossLevel:25,health:965,strength:97,armor:70,magicResist:45,critChance:15,critDamage:130,omniVamp:0,range:1.5,move:6.5,accuracy:23,evasion:19,agility:13,energy:9,regen:2.25,type:'physical'}
};

Object.assign(FOES,{
 flowerchomper:{name:'Hà Hoa Tinh Linh',icon:'✿',role:'Tinh linh sen · Phép thuật',kind:'flowerchomper',species:'flowerchomper',anchorLevel:26,minLevel:26,maxLevel:29,health:228,growth:23,strength:65,powerGrowth:8,armor:26,armorGrowth:2.3,magicResist:34,resistGrowth:2.8,accuracy:24,accuracyGrowth:1.3,evasion:18,evasionGrowth:.8,energy:10,energyGrowth:.7,regen:4.2,regenGrowth:.3,agility:15,agilityGrowth:.25,move:5.5,range:1.8,type:'magic'},
 silverlion:{name:'Bạch Ngân Sư',icon:'♞',role:'Thú săn mồi · Báo thù',kind:'silverlion',species:'silverlion',anchorLevel:28,minLevel:28,maxLevel:30,health:306,growth:41,strength:90,powerGrowth:9,armor:62,armorGrowth:4.2,magicResist:44,resistGrowth:1.5,accuracy:31,accuracyGrowth:1.4,evasion:20,evasionGrowth:1,energy:9,energyGrowth:.4,regen:3.8,regenGrowth:.25,agility:27,agilityGrowth:1,move:6.5,range:1.5,critChance:12,critDamage:135,type:'physical'},
 monkey:{name:'Hạ Sơn Hầu',icon:'➶',role:'Ném đá · Cơ động',kind:'monkey',species:'monkey',anchorLevel:30,minLevel:30,maxLevel:32,health:257,growth:32,strength:116,powerGrowth:8,armor:50,armorGrowth:3.8,magicResist:56,resistGrowth:4.2,accuracy:31,accuracyGrowth:1.7,evasion:26,evasionGrowth:1.4,energy:9,energyGrowth:.32,regen:4.2,regenGrowth:.35,agility:29,agilityGrowth:.4,move:6,range:4,critChance:10,critDamage:133,type:'physical'}
});
Object.assign(FOES,{
 venomCobra:{name:'Độc Khổng Xà',icon:'◈',role:'Tầm xa · Độc phép',kind:'venomCobra',species:'venomCobra',anchorLevel:31,minLevel:31,maxLevel:33,health:222,growth:18,strength:88,powerGrowth:7,armor:30,armorGrowth:2,magicResist:52,resistGrowth:3.2,accuracy:45,evasion:23,energy:11,regen:4.2,agility:24,move:5.6,range:4.5,type:'magic'},
 caveApe:{name:'Thủy Động Hầu',icon:'✦',role:'Cận chiến · Chấn động',kind:'caveApe',species:'caveApe',anchorLevel:32,minLevel:32,maxLevel:34,health:313,growth:23,strength:97,powerGrowth:7,armor:56,armorGrowth:3,magicResist:39,resistGrowth:2,accuracy:48,evasion:21,energy:10,regen:3.7,agility:24,move:6.5,range:1.5,type:'physical'},
 caveBear:{name:'Hùng Quái',icon:'♟',role:'Cận chiến · Chống chịu',kind:'caveBear',species:'caveBear',anchorLevel:33,minLevel:33,maxLevel:34,health:440,growth:28,strength:76,powerGrowth:5,armor:69,armorGrowth:3.8,magicResist:47,resistGrowth:2.4,accuracy:44,evasion:18,energy:10,regen:3.8,agility:16,move:5.5,range:1.5,type:'physical',healthWeight:1.16,powerWeight:.9},
 venomSpider:{name:'Độc Tri Thù',icon:'✦',role:'Phép thuật · Tơ độc và áp sát',kind:'venomSpider',species:'venomSpider',anchorLevel:35,minLevel:35,maxLevel:37,health:308,growth:24,strength:107,powerGrowth:6,armor:45,armorGrowth:2.7,magicResist:59,resistGrowth:3.4,accuracy:50,evasion:28,energy:12,regen:4.7,agility:28,move:6.1,range:3.8,type:'magic',healthWeight:.94},
 venomScorpion:{name:'Độc Hạt Tử',icon:'◆',role:'Cận chiến · Phép thuật và Làm Chậm',kind:'venomScorpion',species:'venomScorpion',anchorLevel:37,minLevel:37,maxLevel:38,health:400,growth:30,strength:115,powerGrowth:6,armor:68,armorGrowth:3.6,magicResist:52,resistGrowth:2.8,accuracy:53,evasion:17,energy:11,regen:4.4,agility:20,move:5.8,range:1.5,type:'magic',healthWeight:1.08}
});
const valeFoe=stats=>({range:1.5,growth:27,powerGrowth:6,armorGrowth:3,resistGrowth:2.7,accuracyGrowth:1.1,evasionGrowth:.7,
 energy:13,energyGrowth:.35,regen:4.7,regenGrowth:.16,...stats});
Object.assign(FOES,{
 shadowLeopard:valeFoe({name:'Huyền Báo',icon:'♞',role:'Cận chiến · Vồ và Làm Chậm',kind:'shadowLeopard',species:'shadowLeopard',
  anchorLevel:35,minLevel:35,maxLevel:38,health:340,strength:105,armor:56,magicResist:48,accuracy:51,evasion:28,agility:33,move:7.5,critChance:11,critDamage:135,type:'physical',healthWeight:.91}),
 blackWolf:valeFoe({name:'Hắc Lang',icon:'♞',role:'Cận chiến · Hồi Máu và Chảy Máu',kind:'blackWolf',species:'blackWolf',
  anchorLevel:37,minLevel:37,maxLevel:40,health:400,strength:117,armor:58,magicResist:49,accuracy:54,evasion:23,agility:28,move:7,critChance:8,type:'physical'}),
 mutantCrab:valeFoe({name:'Ma Giải',icon:'◆',role:'Phép cận chiến · Khiên Ảo',kind:'mutantCrab',species:'mutantCrab',
  anchorLevel:36,minLevel:36,maxLevel:39,health:445,strength:103,armor:72,magicResist:62,accuracy:48,evasion:16,agility:18,move:5.2,type:'magic',healthWeight:1.10,powerWeight:.91}),
 stormRaptor:valeFoe({name:'Cuồng Sát Điểu',icon:'✦',role:'Phép tầm xa · Sốc Điện',kind:'stormRaptor',species:'stormRaptor',
  anchorLevel:39,minLevel:39,maxLevel:40,health:350,strength:124,armor:49,magicResist:68,accuracy:57,evasion:25,agility:28,move:6.3,range:4,energy:15,type:'magic',healthWeight:.92}),
 littleScorpion:valeFoe({name:'Tiểu Hạt',icon:'◆',role:'Hộ vệ · Phép cận chiến',kind:'littleScorpion',species:'littleScorpion',
  anchorLevel:35,minLevel:35,maxLevel:35,health:310,strength:83,armor:51,magicResist:44,accuracy:48,evasion:17,agility:19,move:5.4,energy:12,type:'magic',powerWeight:.9}),
 greatScorpion:{name:'Đại Hạt Tinh',icon:'♛',role:'Miniboss · Càng quét và Khiên Ảo',kind:'greatScorpion',species:'greatScorpion',rank:'miniboss',
  bossLevel:35,health:1570,strength:155,armor:85,magicResist:68,accuracy:56,evasion:20,agility:24,energy:15,regen:4.85,move:6,range:1.5,critChance:10,critDamage:135,type:'physical'}
});
const member=(type,level)=>({type,level});
function encounter([id,name,x,y,members]){const first=members[0],foe=FOES[first.type],pack=['wolf','crocodile','bat','leopard'].includes(foe.species)&&foe.rank!=='miniboss';const roster=pack?Array.from({length:3},()=>({...first})):members;return {id,name,x,y,members:roster,icon:foe.icon,reward:roster.reduce((sum,m)=>sum+enemyXP(m),0)};}

function enemyXP(m){const boss=FOES[m.type]?.rank==='miniboss',level=boss?FOES[m.type].bossLevel:root.RemnantRules.clampLevel(m.level);return Math.floor(root.RemnantRules.xpForMonster(level)*(boss?2.25:1));}
const TOMB_FOES=['tombDigger','tombMage','tombBrawler','tombThief'];
const tombEnemy=(stats)=>({anchorLevel:TOMB_BASE_LEVEL,growth:18,powerGrowth:4.5,armorGrowth:1.8,resistGrowth:1.6,accuracyGrowth:.6,evasionGrowth:.35,
 range:1.5,move:6,energy:12,energyGrowth:.28,regen:5,regenGrowth:.15,...stats});
Object.assign(FOES,{
 tombDigger:tombEnemy({name:'Kẻ Đào Mộ',icon:'⚒',role:'Cận chiến · Xẻng',kind:'tombDigger',species:'tombDigger',health:303,strength:95,armor:51,magicResist:39,accuracy:47,evasion:18,agility:19,type:'physical'}),
 tombMage:tombEnemy({name:'Pháp Sư Khảo Cổ',icon:'✧',role:'Tầm xa · Cổ thư',kind:'tombMage',species:'tombMage',health:250,strength:93,armor:34,magicResist:58,accuracy:49,evasion:19,agility:22,range:4.5,move:5.5,type:'magic'}),
 tombBrawler:tombEnemy({name:'Vô Lại',icon:'✦',role:'Cận chiến · Quyền thuật',kind:'tombBrawler',species:'tombBrawler',health:365,strength:86,armor:56,magicResist:47,accuracy:46,evasion:17,agility:20,type:'magic'}),
 tombThief:tombEnemy({name:'Siêu Trộm',icon:'◈',role:'Cận chiến · Nhanh nhẹn',kind:'tombThief',species:'tombThief',health:269,strength:91,armor:38,magicResist:39,accuracy:51,evasion:29,agility:31,move:6.8,type:'physical'}),
 [TOMB_BOSS]:tombEnemy({name:'Xác Ướp Tattankhamun',icon:'♛',role:'Trùm · Cận chiến',kind:TOMB_BOSS,species:TOMB_BOSS,rank:'boss',health:1150,growth:30.6,strength:95,powerGrowth:3.12,armor:66,armorGrowth:1.08,magicResist:66,resistGrowth:.96,accuracy:55,accuracyGrowth:.36,evasion:23,evasionGrowth:.21,agility:25,move:5.8,energy:19,regen:8,type:'magic'}),
 tombMummy:tombEnemy({name:'Xác Ướp Hộ Mộ',icon:'♟',role:'Tay sai · Cận chiến',kind:'tombMummy',species:'tombMummy',health:142,growth:8,strength:46,powerGrowth:2.1,armor:28,magicResist:26,accuracy:40,evasion:13,agility:13,move:4.7,energy:7,regen:3,type:'physical',healthWeight:.6,powerWeight:.65})
});
const EARLY_IRROWA_TYPES=new Set(['wolf','bandit','archer','shaman']);
const EARLY_PACK_HEALTH=[1,.83,.70],EARLY_PACK_DAMAGE=[1,.81,.64];

function balanceEarlyIrrowa(stats,baseHealth,groupIndex){
 const progress=(stats.level-1)/4;
 const scale=(value,atLevel1,atLevel5)=>root.RemnantRules.round2(value*(atLevel1+(atLevel5-atLevel1)*progress));
 const health=Math.max(1,Math.floor(baseHealth*(.62+.20*progress)*EARLY_PACK_HEALTH[groupIndex]));
 const power=scale(stats.damage,.64,.85),magicResist=scale(stats.magicResist,.62,.88);
 return {...stats,
  health,hp:health,damage:power,damageScale:EARLY_PACK_DAMAGE[groupIndex],
  strength:stats.damageType==='physical'?power:stats.strength,
  innerPower:stats.damageType==='magic'?power:stats.innerPower,
  armor:scale(stats.armor,.62,.88),magicResist,resist:magicResist,
  accuracy:scale(stats.accuracy,.63,.86),evasion:scale(stats.evasion,.45,.75),
  agility:scale(stats.agility,.68,.93),energy:stats.energy-Math.round(10*(1-progress)),
  internalEnergy:Math.max(1,Math.round(scale(stats.internalEnergy,.65,.92))),critChance:2+3*progress
 };
}

// Fixed budgets for ordinary opponents, calibrated against Common gear and one companion.
const REGULAR_ENEMY_CURVE=[
 {level:6,health:64,power:21,defense:11,accuracy:23,evasion:10,packHealth:.71,packDamage:.64},
 {level:11,health:105,power:32,defense:17,accuracy:27,evasion:12,packHealth:.73,packDamage:.66},
 {level:15,health:133,power:38,defense:23,accuracy:31,evasion:14,packHealth:.74,packDamage:.67},
 {level:20,health:169,power:46,defense:29,accuracy:35,evasion:16,packHealth:.76,packDamage:.69},
 {level:25,health:212,power:58,defense:36,accuracy:40,evasion:20,packHealth:.78,packDamage:.70},
 {level:26,health:234,power:64,defense:37,accuracy:41,evasion:21,packHealth:.79,packDamage:.71},
 {level:32,health:270,power:73,defense:44,accuracy:46,evasion:24,packHealth:.81,packDamage:.73},
 {level:60,health:530,power:143,defense:85,accuracy:72,evasion:42,packHealth:.85,packDamage:.76},
 {level:65,health:576,power:155.5,defense:92.3,accuracy:76.6,evasion:45.2,packHealth:.857,packDamage:.765}
];

function balanceRegularEnemy(stats,baseHealth,groupIndex){
 const {round2}=root.RemnantRules;
 const index=REGULAR_ENEMY_CURVE.findIndex(point=>point.level>=stats.level);
 const next=REGULAR_ENEMY_CURVE[index],previous=REGULAR_ENEMY_CURVE[Math.max(0,index-1)];
 const progress=index===0?0:(stats.level-previous.level)/(next.level-previous.level);
 const budget=key=>previous[key]+(next[key]-previous[key])*progress;
 // Each level adds pressure in its own band, without a jump on crossing a tier.
 const levelsInBand=(after,through)=>Math.max(0,Math.min(stats.level,through)-after);
 const growth=levelsInBand(10,20)*.020+levelsInBand(20,30)*.024+Math.max(0,stats.level-30)*.010;
 const scale=(value,weight)=>value*(1+weight*growth);
 // Keep the authored difference between roles within the budget for their level.
 const bound=(value,key,low,high)=>{
  const target=budget(key);
  return Math.min(target*high,Math.max(target*low,value));
 };
 const defense=value=>round2(scale(bound(value*.90,'defense',.62,1.32),.60));
 const groupFactor=key=>1-(1-budget(key))*groupIndex/2;
 const foe=FOES[stats.foeType];
 const health=Math.floor(scale(bound(baseHealth*.84,'health',.88,1.14),1)*groupFactor('packHealth')*(foe?.healthWeight??1));
 const power=round2(scale(bound(stats.damage*.79,'power',.85,1.08),.46)*(foe?.powerWeight??1)),magicResist=defense(stats.magicResist);
 return {...stats,
  health,hp:health,damage:power,damageScale:round2(groupFactor('packDamage')),
  strength:stats.damageType==='physical'?power:stats.strength,
  innerPower:stats.damageType==='magic'?power:stats.innerPower,
  armor:defense(stats.armor),magicResist,resist:magicResist,
  accuracy:round2(scale(bound(stats.accuracy*.95,'accuracy',.85,1.10),.12)),
  evasion:round2(scale(bound(stats.evasion*.92,'evasion',.55,1.28),.08))
 };
}

const MINIBOSS_INTERNAL_ENERGY_MULTIPLIER=1.65;

function enemyStats(member,index=0,encounterSize=1){
 const stats=enemyStatsAtLevel(member,index,encounterSize);
 if(member.type==='tombMummy'){
  // Anchor the summoned mummy's in-battle stats while retaining the level gains from the regular enemy curve.
  const base=enemyStatsAtLevel({...member,level:TOMB_BASE_LEVEL},index,encounterSize);
  const atLevel=(key,anchor)=>root.RemnantRules.round2(anchor+(stats[key]-base[key]));
  const health=atLevel('health',140),strength=atLevel('strength',36);
  const armor=atLevel('armor',25),magicResist=atLevel('magicResist',25);
  return {...stats,health,hp:health,strength,damage:strength,armor,magicResist,resist:magicResist};
 }
 if(!TOMB_FOES.includes(member.type)||stats.level<=TOMB_BASE_LEVEL)return stats;
 // Apply the reduction after the regular enemy curve so its level budgets and caps cannot undo it.
 const base=enemyStatsAtLevel({...member,level:TOMB_BASE_LEVEL},index,encounterSize);
 const reducedGrowth=key=>base[key]+(stats[key]-base[key])*.8;
 for(const key of ['damage','strength','innerPower','armor','magicResist','accuracy','evasion','agility'])stats[key]=root.RemnantRules.round2(reducedGrowth(key));
 stats.health=stats.hp=Math.floor(reducedGrowth('health'));
 stats.resist=stats.magicResist;
 for(const key of ['energy','internalEnergy'])stats[key]=Math.round(reducedGrowth(key));
 return stats;
}
function enemyStatsAtLevel(member,index,encounterSize){
 const f=FOES[member.type]||FOES.bandit,level=f.rank==='miniboss'?f.bossLevel:root.RemnantRules.clampLevel(member.level),n=f.anchorLevel?Math.max(0,level-f.anchorLevel):level-1,tier=f.anchorLevel?0:Math.floor(n/5),boss=f.rank==='miniboss';
 const groupIndex=Math.max(0,Math.min(2,Math.floor(encounterSize||1)-1));
 const pack=boss||member.fullStrength?1:[1,.88,.78][groupIndex];
 // Minibosses use fixed stats with a separate Internal Energy multiplier.
 const baseHealth=boss?f.health:f.health+f.growth*n+(f.anchorLevel?0:.15*n*n);
 const health=Math.floor(baseHealth*pack),power=root.RemnantRules.round2(boss?f.strength:f.strength+f.powerGrowth*n+tier*1.5),armor=root.RemnantRules.round2(boss?f.armor:f.armor+f.armorGrowth*n+tier),resist=root.RemnantRules.round2(boss?f.magicResist:f.magicResist+f.resistGrowth*n+tier);
 const internalEnergy=Math.max(1,Math.round(1.5*(boss?f.regen*MINIBOSS_INTERNAL_ENERGY_MULTIPLIER:f.regen+(f.regenGrowth??.04)*n)));
 const energy=Math.round(boss?6*f.energy:5*(f.energy+(f.energyGrowth??.15)*n));
 const stats={id:['guard','archer','mage'][index]||'enemy-'+index,archetype:f.kind,foeType:member.type,species:f.species,rank:f.rank,name:f.name,role:f.role,icon:f.icon,level,health,hp:health,damage:power,damageScale:pack,strength:f.type==='physical'?power:1,innerPower:f.type==='magic'?power:1,armor,magicResist:resist,resist,accuracy:root.RemnantRules.round2(f.accuracy+(boss?0:(f.accuracyGrowth??.9)*n)),evasion:root.RemnantRules.round2(f.evasion+(boss?0:(f.evasionGrowth??.45)*n)),energy,internalEnergy,agility:root.RemnantRules.round2(f.agility+(boss?0:(f.agilityGrowth??.3)*n)),speed:f.move,move:f.move,range:f.range,critChance:f.critChance??(boss?8:5),critDamage:f.critDamage??125,damageReduction:0,...(f.omniVamp?{omniVamp:f.omniVamp}:{}),damageType:f.type,x:[10.5,15,15][index]||12,y:[5,8,3.8][index]||6};
 if(boss||f.rank==='boss'||member.fullStrength)return stats;
 if(level>=REGULAR_ENEMY_CURVE[0].level)return balanceRegularEnemy(stats,baseHealth,groupIndex);
 return EARLY_IRROWA_TYPES.has(member.type)?balanceEarlyIrrowa(stats,baseHealth,groupIndex):stats;
}
const minibossMembers=[member('alpha',5),{...member('wolf',5),fullStrength:true},{...member('wolf',5),fullStrength:true}];
const MINIBOSS={id:'alpha-5',name:'Vargan — Nanh Vương Irrowa',x:53.4,y:29.8,members:minibossMembers,icon:'♞',miniboss:true,reward:minibossMembers.reduce((sum,m)=>sum+enemyXP(m),0)};
const krokkMembers=[member('krokk',10),{...member('crocodile',10),fullStrength:true},{...member('crocodile',10),fullStrength:true}];
const TAXORR_MINIBOSS={id:'krokk-10',name:'Cá Sấu Chúa Krokk',x:58.9,y:5,members:krokkMembers,icon:'◆',miniboss:true,reward:krokkMembers.reduce((sum,m)=>sum+enemyXP(m),0)};
const raculeMembers=[member('racule',15),{...member('bat',15),fullStrength:true},{...member('bat',15),fullStrength:true}];
const BOLSPOCK_MINIBOSS={id:'racule-15',name:'Dơi Ác Thần Racule',x:57.1,y:13.4,members:raculeMembers,icon:'◭',miniboss:true,reward:raculeMembers.reduce((sum,m)=>sum+enemyXP(m),0)};
const bearMembers=[member('greatBear',25),{...member('bearCub',25),fullStrength:true},{...member('bearCub',25),fullStrength:true}];
const FRONTIER_MINIBOSS={id:'great-bear-25',name:'Đại Hùng Quái',x:81,y:34.9,members:bearMembers,icon:'♟',miniboss:true,reward:bearMembers.reduce((sum,m)=>sum+enemyXP(m),0)};
const valeBossMembers=[member('greatScorpion',35),member('littleScorpion',35),member('littleScorpion',35)];
const VALE_MINIBOSS=encounter(['great-scorpion-35','Đại Hạt Tinh',42,13.4,valeBossMembers]);
VALE_MINIBOSS.miniboss=true;
const MINIBOSSES={[VALE_ID]:VALE_MINIBOSS,irrowa:MINIBOSS,taxorr:TAXORR_MINIBOSS,bolspock:BOLSPOCK_MINIBOSS,frontier:FRONTIER_MINIBOSS};
const MINIBOSS_RESPAWN_MS=10*60*1000;
const RESOURCE_COUNTS={irrowa:{wood:[16,22],stone:[5,9],copper:[2,4]},taxorr:{wood:[6,10],stone:[16,22],copper:[1,2],copperChance:.35},bolspock:{wood:[8,12],stone:[8,12],equal:true},frontier:{sandal:[9,11],stone:[1,2],copper:[1,2]},mawles:{sandal:[4,7],stone:[1,2],copper:[18,22],wood:[1,2]},[VALE_ID]:{sandal:[19,24],copper:[3,5]}};
const npcs=[{id:'cedric',name:'Tướng Quân Cedric',x:55.6,y:20.1,icon:'⚑',color:'#d2b76f'},{id:'anderson',name:'Anderson',x:6.1,y:16.8,icon:'⚔',color:'#8fa9b2'},{id:'harrington',name:'Thầy thuốc Harrington',x:27.6,y:26.3,icon:'✚',color:'#a6c5a1'},{id:'arch',name:'Thợ rèn Arch',x:45.2,y:28.2,icon:'⚒',color:'#c3a77f'},{id:'von',name:'Tu sĩ Von Schwarzer',x:26.1,y:14.6,icon:'✦',color:'#b9b1cb'},{id:'remy',name:'Đầu bếp Rémy',x:24.3,y:32.7,icon:'♨',color:'#e6d0a1'},{id:'mickey',name:'Mickey',x:12.3,y:33.6,icon:'♟',color:'#b5ad79'},{id:'ulricht',name:'Quân y Ulricht',x:10.2,y:34.5,icon:'✚',color:'#c3d7cc'}];
npcs.push({...SIGNATURE_ENVOY,id:'signature-envoy-solgaard',x:57.6,y:14.4});
npcs.push(GODRIC);
npcs.push({...COACHES['coach-solgaard']});
const groups=[['wolves-1','Dấu chân dưới tán cây',15,34,[member('wolf',1)]],['scouts-1','Toán cướp ven đường',28,31,[member('bandit',1),member('archer',1)]],['wolves-2','Bầy sói đói',20,23,[member('wolf',2),member('wolf',2)]],['ambush-2','Phục kích bên suối',39,32,[member('bandit',2),member('archer',2)]],['wolves-3','Tiếng tru trong sương',10,12,[member('wolf',3),member('wolf',3),member('wolf',3)]],['camp-3','Trại cướp bị bỏ quên',34,18,[member('bandit',3),member('shaman',3)]],['hunters-4','Những kẻ săn đêm',48,25,[member('bandit',4),member('archer',4),member('wolf',4)]],['ritual-4','Nghi lễ dưới tán rừng',47,10,[member('shaman',4),member('wolf',4)]],['chief-5','Thủ lĩnh Irrowa',62,9,[member('bandit',5),member('archer',5),member('shaman',5)]],['wolves-5','Bầy sói đầu đàn',61,32,[member('wolf',5),member('wolf',5),member('wolf',5)]]].map(encounter);
const taxorrGroups=[
 ['taxorr-bats-6','Tiếng cánh trên bãi lầy',14,33,[member('bat',6)]],
 ['taxorr-crocs-6','Hàm răng dưới cỏ',25,31,[member('crocodile',6),member('bat',6)]],
 ['taxorr-loggers-7','Rìu giữa rừng chết',18,22,[member('lumberjack',7),member('lumberjack',7)]],
 ['taxorr-roots-7','Rễ đen thức giấc',39,30,[member('darktree',7),member('bat',7)]],
 ['taxorr-wings-8','Bầy dơi khát máu',12,12,[member('bat',8),member('bat',8),member('bat',8)]],
 ['taxorr-fang-8','Đầm nước nhiễm bệnh',34,17,[member('crocodile',8),member('crocodile',8)]],
 ['taxorr-axes-9','Lâm tặc Taxorr',47,24,[member('lumberjack',9),member('darktree',9),member('bat',9)]],
 ['taxorr-grove-9','Lùm cây hắc ám',49,11,[member('darktree',9),member('crocodile',9)]],
 ['taxorr-heart-10','Trái tim đầm lầy',62,9,[member('darktree',11),member('lumberjack',11),member('crocodile',11)]],
 ['taxorr-crocs-10','Bầy cá sấu bệnh',61,32,[member('crocodile',10),member('crocodile',10),member('bat',10)]]
].map(encounter);
const bolspockGroups=[
 ['bolspock-birds-11','Tiếng cánh trên hậu tuyến',18,28,[member('bird',12)]],
 ['bolspock-soldiers-11','Toán lính tím tái',30,28,[member('poisonSoldier',12),member('poisonSoldier',12)]],
 ['bolspock-sorcerers-12','Lời nguyền trong tro',18,18,[member('darkSorcerer',13),member('poisonSoldier',13)]],
 ['bolspock-birds-13','Bầy chim dị dạng',39,27,[member('bird',14),member('bird',14),member('bird',14)]],
 ['bolspock-soldiers-13','Quân đoàn nhiễm độc',43,18,[member('poisonSoldier',14),member('poisonSoldier',14),member('bird',14)]],
 ['bolspock-sorcerers-14','Thuật trận hắc ám',31,15,[member('darkSorcerer',15)]],
 ['bolspock-birds-15','Cánh đen bên bãi cháy',14,8,[member('bird',16),member('bird',16)]],
 ['bolspock-soldiers-16','Đội tuần tra lạc lối',50,26,[member('poisonSoldier',17),member('poisonSoldier',17),member('darkSorcerer',17)]],
 ['bolspock-sorcerers-17','Ngọn lửa hắc thuật',51,9,[member('darkSorcerer',18),member('poisonSoldier',18),member('poisonSoldier',18)]],
 ['bolspock-front-17','Phòng tuyến thất thủ',58,18,[member('darkSorcerer',18),member('poisonSoldier',18),member('poisonSoldier',18)]]
].map(encounter);
const bolspockSpawn={x:6,y:29.5},ivan={id:'ivan',name:'Phó chỉ huy Ivan',x:8,y:28.9,icon:'⚑',color:'#a6ac94',pose:'wounded',faction:'army'},ivanRock={x:8.5,y:27.9,r:.6,type:'rock'};
const taxorrResources=[];for(const [type,count]of [['wood',8],['stone',18],['copper',1]])for(let i=0;i<count;i++)taxorrResources.push({id:`taxorr-${type}-${i}`,type,name:RESOURCES[type].name,icon:RESOURCES[type].icon,x:6+(i*11+(type==='stone'?5:type==='copper'?9:0))%61,y:6+(i*7)%29});
const resources=[];for(const [type,points] of Object.entries({wood:[[10,33],[12,28],[23,34],[25,19],[8,22],[37,25],[43,14],[56,29],[65,20],[57,8],[18,8],[32,8],[5,16],[16,5],[50,6],[68,32]],stone:[[14,30],[23,27],[31,35],[40,9],[53,20],[63,27]],copper:[[18,31],[42,29],[59,35]]}))points.forEach(([x,y],i)=>resources.push({id:`${type}-${i}`,type,x,y,name:RESOURCES[type].name,icon:RESOURCES[type].icon}));
function seeded(seed){return ()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};}
const city=[];function wall(x,y,w,h,type='wall'){city.push({x,y,w,h,type});}
// Four cardinal gates split the enclosing walls; four towers sit on rectangular corners.
for(const y of [3,37]){wall(3,y,31,.65);wall(38,y,31,.65);}for(const x of [3,69]){wall(x,3,.65,15);wall(x,22,.65,15);}for(const x of [3,67])for(const y of [3,35])wall(x,y,2.7,2.7,'tower');
for(const x of [10,21,46,58])for(const y of [9,26])wall(x,y,5.5,5,'ruin');for(const [x,y]of [[10,18],[57,18],[25,5],[42,5]])wall(x,y,4.5,3.8,'ruin');
const forest=[],rnd=seeded(94417),clearings=[{x:8,y:34},...PORTALS.irrowa,...groups,...resources];for(let i=0;i<220;i++){const x=1+rnd()*70,y=1+rnd()*38;if(clearings.some(p=>Math.hypot(p.x-x,p.y-y)<2.4)||Math.abs(y-(37-x*.4))<1.8)continue;forest.push({x,y,r:.45+rnd()*.35,type:'tree',variant:i%3});}
const swamp=[],swampRnd=seeded(731903),swampClear=[{x:8,y:34},...PORTALS.taxorr,...taxorrGroups,...taxorrResources];for(let i=0;i<200;i++){const x=1+swampRnd()*70,y=1+swampRnd()*38;if(swampClear.some(p=>Math.hypot(p.x-x,p.y-y)<2.1)||Math.abs(y-(37-x*.4))<1.8)continue;swamp.push({x,y,r:.4+swampRnd()*.3,type:i%3===0?'deadTrunk':'deadTree',variant:i%3});}
const ZONES={solgaard:{id:'solgaard',name:'Thành Solgaard',subtitle:'Thành cổ đổ nát',levelLabel:'Khu an toàn · Không có quái',spawn:{x:36,y:31},npcs,encounters:[],resources:[],obstacles:city,color:'#8e9275'},irrowa:{id:'irrowa',name:'Rừng Irrawa',subtitle:'Dưới những tán cây già',spawn:{x:8,y:34},npcs:[],encounters:groups,resources,obstacles:forest,color:'#64895c'},taxorr:{id:'taxorr',name:'Đầm lầy Taxorr',subtitle:'Rễ chết và dấu tích ô nhiễm',spawn:{x:8,y:34},npcs:[],encounters:taxorrGroups,resources:taxorrResources,obstacles:swamp,color:'#415c47'},bolspock:{id:'bolspock',name:'Hậu tuyến Bolspock',subtitle:'Tro tàn và chiến hỏa',width:65,height:35,spawn:bolspockSpawn,npcs:[ivan],encounters:bolspockGroups,resources:[],obstacles:[ivanRock],fires:[],color:'#484b46'}};
// The diagonal palisade divides a safe camp from the ruined frontier battlefield.
const FRONTIER_GATE={x:42.2,y:26},frontierBoundary=y=>24+.7*y;
const frontierCamp=[{x:8,y:33,w:5.8,h:3.6,type:'tent'},{x:18,y:40,w:6,h:3.8,type:'medicalTent'},{x:12,y:20,w:7.5,h:5.5,type:'guardhouse'},{x:26,y:40,w:5,h:3,type:'tent'},{x:4,y:25,w:5,h:3,type:'tent'}];
const frontierWall=[];for(let y=.7;y<52;y+=.7)if(Math.abs(y-FRONTIER_GATE.y)>2.25)frontierWall.push({x:frontierBoundary(y),y,r:.53,type:'palisade'});
const frontierProps=[{x:FRONTIER_GATE.x,y:FRONTIER_GATE.y,type:'gate',size:4.5},{x:7,y:31,type:'grain',size:2},{x:22,y:46,type:'barrels',size:1.8}];
const NPC_QUOTES={
 cedric:'Tebacia đang trông cậy vào những người lính còn đứng vững.',anderson:'Cổng Tây vẫn đang được canh giữ. Hãy nói cho ta biết chỉ thị của tướng quân.',
 von:'Khi bóng tối phủ xuống, một ngọn đèn nhỏ cũng có thể dẫn người lạc lối trở về.',harrington:'Đường ngoài thành chẳng mấy yên lành. Hãy mang theo thuốc trước khi lên đường.',arch:'Một vũ khí tốt sẽ giúp ngươi đi xa hơn trong đống tàn tích này.',remy:'Hy vọng ngoài tiền tuyến quân đội chúng ta vẫn có đủ lương thực',ulricht:'Dịch bệnh hoành hành quá, giá mà có phương thuốc để chữa trị căn bệnh kỳ lạ đó cho quân đội',mickey:'Nào, thử thách tiếp theo là gì đây?',ivan:'Hậu tuyến còn đứng vững thì những người ngoài tiền tuyến vẫn còn đường trở về.',
 simon:'Thung lũng trông thật yên bình… nhưng dấu vết trên những cánh sen lại kể một câu chuyện khác.',
 alaric:'Chừng nào chiến lũy này còn đứng vững, Solgaard vẫn còn một tấm khiên nơi biên cương.',elise:'Một bao lương đến đúng lúc có thể cứu cả một đội quân.',garrick:'Ta sẽ giữ cổng. Ngươi cứ lo phần đường ngoài kia.',oren:'Ta không hứa chữa được mọi vết thương, nhưng sẽ không bỏ mặc một ai.',lukas:'Đừng để sự yên lặng ngoài chiến lũy đánh lừa ngươi. Ta vẫn thấy những bóng đen di chuyển.',
 'coach-solgaard':'Đường dài luôn có chuyến xe chờ người lữ hành. Ngươi muốn đi đâu?','coach-frontier':'Đường dài luôn có chuyến xe chờ người lữ hành. Ngươi muốn đi đâu?'
};
const FRONTIER_NPCS=[
 {id:'alaric',name:'Phó Chỉ huy Alaric',x:20.6,y:23,icon:'⚑',color:'#b4a77b',faction:'army',actorClass:'Paladin'},
 {id:'elise',name:'Quân nhu Elise',x:25,y:43.5,icon:'▣',color:'#a9bd8f',faction:'army'},
 {id:'garrick',name:'Lính gác Garrick',x:35.5,y:24.5,icon:'⚔',color:'#a6b8a3',faction:'army',actorClass:'Fighter'},
 {id:'oren',name:'Quân y Oren',x:16.5,y:43.5,icon:'✚',color:'#b7c4b8',faction:'army'},
 {id:'lukas',name:'Trinh sát Lukas',x:23,y:31,icon:'➶',color:'#9eb58a',faction:'army',actorClass:'Rogue'}
];
const FRONTIER_QUEST_BOSS_POINT={x:FRONTIER_MINIBOSS.x,y:FRONTIER_MINIBOSS.y};
const FRONTIER_QUEST_POINTS=[
 ...[[52,32],[61,35],[72,32],[82,26],[63,17],[53,12]].map(([x,y],i)=>({id:'frontier-supply-'+(i+1),group:'supplies',name:'Kiện quân nhu '+(i+1),x,y,prop:'grain',action:'Thu hồi quân nhu',description:'Một kiện quân nhu còn nguyên vẹn cạnh xác xe tiếp tế. Có thể mang về cho Elise.'})),
 ...[['Xe quân nhu cháy',58,23,'wagon','Lớp tro trên xe che giấu dấu niêm phong Tebacia và những đường vân tím.'],['Hố nổ có vệt tím',76,18,'crater','Chất tím đọng giữa hố nổ, giống dấu vết bám trên quân lệnh.'],['Chốt gác bỏ hoang',87,39,'rubble','Chốt gác bị bỏ lại vội vã. Dấu vết chất lạ kéo dài theo tuyến vận chuyển.']].map(([name,x,y,prop,description],i)=>({id:'frontier-investigate-'+(i+1),group:'investigate',name,x,y,prop,action:'Khảo sát',description})),
 ...[[36,22],[40,28],[42,32]].map(([x,y],i)=>({id:'frontier-repair-'+(i+1),group:'repairs',name:'Chiến lũy hư hỏng '+(i+1),x,y,prop:'rubble',action:'Gia cố chiến lũy',description:'Gia cố điểm phòng thủ này bằng một Bộ Vật Tư Gia Cố do Elise cung cấp.'})),
 ...[['Thân cây bị bẻ',65,9,'rubble','Thân cây bị bẻ gãy bởi sức mạnh khổng lồ. Trên vỏ cây còn hằn vết móng.'],['Xác xe bị nghiền',85,12,'wagon','Chiếc xe nặng bị nghiền nát. Dấu chân lớn hướng về phía doanh trại.'],['Dấu chân khổng lồ',79,44,'crater','Dấu chân sâu và rộng bất thường. Có cả dấu chân nhỏ hơn đi theo bên cạnh.']].map(([name,x,y,prop,description],i)=>({id:'frontier-track-'+(i+1),group:'tracks',name,x,y,prop,action:'Kiểm tra dấu vết',description}))
];
const frontierGroups=[['thieves-18','Dao găm nơi biên giới','frontierThief',19],['thieves-20','Toán đạo tặc phục kích','frontierThief',20],['thieves-22','Bóng tối sau chiến lũy','frontierThief',22],['infantry-20','Đội bộ binh lạc lối','frontierInfantry',20],['infantry-22','Lưỡi kiếm nơi tiền đồn','frontierInfantry',22],['infantry-24','Bộ binh giữa tro tàn','frontierInfantry',24],['archers-19','Mũi tên nơi biên ải','frontierArcher',19],['archers-21','Xạ binh trên đường tiếp tế','frontierArcher',21],['leopards-22','Bầy báo săn hoang','leopard',22],['leopards-25','Nan vuốt miền biên giới','leopard',25]];
ZONES.frontier={id:'frontier',name:'Tiền đồn Biên giới',subtitle:'Qua chiến lũy là chiến trường hoang tàn',width:96,height:52,spawn:{x:10,y:45},npcs:[{...COACHES['coach-frontier']},...FRONTIER_NPCS],encounters:[],resources:[],obstacles:[...frontierCamp,...frontierWall],props:frontierProps,fires:[],gate:FRONTIER_GATE,road:[{x:10,y:45},{x:27,y:35},FRONTIER_GATE,{x:72,y:17},{x:94,y:12}],color:'#6f6653'};

const MAWLES_QUEST_POINTS=[
 {id:'mawles-water',group:'water',name:'Mẫu nước hồ sen',x:24,y:18,prop:'lotus',action:'Lấy mẫu nước',description:'Những hạt sáng tím lắng dưới cánh sen. Thu một mẫu nước để Simon đối chiếu.'},
 {id:'mawles-pollen',group:'water',name:'Phấn hoa trên bờ hồ',x:37,y:17,prop:'flowers',action:'Thu phấn hoa',description:'Hoa dại nở rực rỡ, nhưng phấn hoa phản chiếu một ánh tím lạ.'},
 {id:'mawles-spring',group:'water',name:'Dòng nước dưới chân thác',x:14,y:15.5,prop:'rock',action:'Kiểm tra nguồn nước',description:'Nguồn nước trong vắt từ vách núi. Sự biến đổi dường như bắt đầu ở phía hồ.'},
 {id:'mawles-cave-trace',group:'cave',name:'Dấu vết trước cửa hang',x:41,y:7.1,prop:'crystal',action:'Khảo sát dấu vết',description:'Một vệt khoáng tím chạy sâu vào Thủy Động Mawles. Ghi lại dấu vết ở lối vào để báo Simon.'}
];
const MAWLES_CAVE={x:43,y:4.8}; // Artwork anchor above the walkable threshold of the portal.
const mawlesRoad=[{x:82,y:41},{x:70,y:37},{x:48,y:30},{x:27,y:27},{x:20,y:20},{x:38,y:18},{x:44,y:8}];
const mawlesFences=[];for(const [x,y,count]of [[57,37,7],[28,30,8],[45,22,6],[66,18,7]])for(let i=0;i<count;i++)mawlesFences.push({x:x+i*1.4,y,type:'twigFence',w:1.35,h:.15});
ZONES.mawles={id:'mawles',name:'Thung lũng Mawles',subtitle:'Nắng vàng, hoa dại và bí mật dưới hồ sen',width:85,height:48,spawn:{x:78,y:41},color:'#86b668',npcs:[{id:'simon',faction:'army',name:'Mật thám Simon',x:77,y:39,icon:'⌕',color:'#9fbc94',actorClass:'Rogue'}],encounters:[],resources:[],obstacles:[{x:6,y:3.3,w:27,h:10.4,type:'lotusLake',ellipse:true},{x:4,y:.5,w:32,h:3,type:'cliff'},{x:5.2,y:7.5,r:1.1,type:'cliffBank'},{x:34.7,y:8,r:1.2,type:'cliffBank'},{x:.5,y:.5,w:84,h:3,type:'mountainWall'},...mawlesFences],props:mawlesRoad.slice(1,-1).map((p,i)=>({...p,x:p.x-2,y:p.y+1.8,type:'antiqueLamp',size:2})),road:mawlesRoad,lake:{x:6,y:3.5,w:27,h:10},waterfall:{x:12,y:1,w:11,h:10.5}};

const caveWall=(x,y,w,h)=>({x,y,w,h,type:'caveWall'});
const cavePool=(x,y,w,h)=>({x,y,w,h,type:'cavePool',ellipse:true});
const caveSpire=(x,y,r,variant)=>({x,y,r,variant,size:r*1.8,type:'caveSpire'});
const CAVE_WALLS=[
 caveWall(0,0,54,1.55),caveWall(0,28.5,54,1.5),caveWall(0,1.55,1.8,26.95),caveWall(52.6,1.55,1.4,26.95),
 caveWall(12.2,1.55,2.75,8),caveWall(12.2,13.8,2.75,6.8),caveWall(24.2,10.3,2.9,18.2),
 caveWall(36.5,1.55,3,7.35),caveWall(36.5,13.3,3,5.7),caveWall(45.3,13.2,2.5,15.3),
 caveWall(1.8,10.7,6.65,1.9),caveWall(15,22.7,5,2.1),caveWall(27.1,11.2,5.55,2.15),
 caveWall(42.9,9.7,4.75,1.7)
];
ZONES['mawles-cave']={
 id:'mawles-cave',name:'Thủy Động Mawles tầng 1',subtitle:'Mạch nước lạnh chảy qua những vách đá vôi',
 cave:true,width:54,height:30,spawn:{x:5.4,y:25.8},color:'#478e8f',npcs:[],encounters:[],resources:[],
 obstacles:[...CAVE_WALLS,cavePool(8.6,21.6,2.8,3),cavePool(17.2,2.2,4.7,3),
  cavePool(29.3,23.8,4.4,3.2),cavePool(42.2,2.55,5.8,3.4),cavePool(48.9,21.9,2.7,4)],
 props:[[4.5,23],[10.6,9.2],[15.6,8],[17,20.7],[23,13.3],[23,26.9],[29,3.6],[34.7,15.5],
  [38.6,20],[44,15.6],[43.2,25.5],[49.7,7.6],[51.55,17.9]].map(([x,y],i)=>({x,y,type:'caveCrystal',variant:i%5}))
};
RESOURCE_COUNTS['mawles-cave']={copper:[2,3],stone:[3,5]};
ZONES['mawles-cave-depths']={
 id:'mawles-cave-depths',name:'Thủy Động Mawles tầng 2',subtitle:'Mạch đồng và những cột tinh thể tím trong các khoang đá',
 cave:true,deepCave:true,width:60,height:34,spawn:{x:6,y:27.1},color:'#7069a1',npcs:[],encounters:[],resources:[],
 obstacles:[caveWall(0,0,60,1.7),caveWall(0,32.4,60,1.6),caveWall(0,1.7,1.8,30.7),caveWall(58.3,1.7,1.7,30.7),
  caveWall(15.5,1.7,2.5,9.7),caveWall(14.3,23.1,2.3,9.3),caveWall(1.8,17.7,9.2,2.1),
  caveWall(24.5,12.1,10.5,2.1),caveWall(31,24.2,8.8,2.1),caveWall(41.8,1.7,2.4,8),
  caveWall(49,18.9,2.5,7.3),caveWall(40.4,29.5,8.1,2.9),
  cavePool(3.6,4,6.6,4.1),cavePool(24,27.4,4.8,3.6),cavePool(38.5,17,5.1,4.2),cavePool(51.8,4.8,4.4,3.7),
  caveSpire(12.4,10.3,1.1,1),caveSpire(23,20.1,1.45,1),caveSpire(34.6,19.7,1.3,0),
  caveSpire(38.2,7,1.2,1),caveSpire(45.9,13.7,1.4,1),caveSpire(47.6,23.3,1.1,0),caveSpire(55.3,24.7,1.25,1)],
 props:[[4.3,10.4,1.3],[6.3,21.3,1.55],[11.8,28.3,1.45],[18.6,5.2,1.55],[20,21.7,1.3],[22.7,10.5,1.5],
  [25.5,3.9,1.4],[28,15.4,1.5],[32,9.2,1.2],[34,28.1,1.65],[39.7,11.8,1.4],[41.9,22.4,1.45],
  [45.3,31.5,1.25],[47.8,4,1.55],[52.4,17.8,1.35],[56.1,11,1.5],[56.4,31,1.6]].map(([x,y,size],i)=>({x,y,size,type:'caveCrystal',variant:i%2}))
};
RESOURCE_COUNTS['mawles-cave-depths']={copper:[6,9],stone:[2,4]};

const QUEST_POINTS_BY_ZONE={
 frontier:FRONTIER_QUEST_POINTS,
 mawles:MAWLES_QUEST_POINTS,
 arragona:[
  {id:'arragona-reed-bank',group:'village-traces',name:'Váng tím ở bờ kênh',x:31,y:15.6,prop:'rock',action:'Kiểm tra váng nước',description:'Váng tím chỉ tụ lại ở những nhánh bèo sát bờ. Đám bèo nằm ngược hướng dòng nước chính.'},
  {id:'arragona-wilted-bed',group:'village-traces',name:'Luống rau héo ngọn',x:51.5,y:10.5,prop:'flowers',action:'So sánh hai luống rau',description:'Luống rau tưới bằng nước giếng vẫn xanh. Lá những luống dùng nước kênh đã quăn lại và có vệt tím dưới gân.'},
  {id:'arragona-pen-tracks',group:'village-traces',name:'Dấu chân ngoài chuồng cừu',x:53.4,y:32.9,prop:'rubble',action:'Xem dấu chân',description:'Có hai loại dấu móng. Cả hai đều vòng qua chuồng cừu và hướng về máng nước.'}
 ],
 'mawles-cave':[
  {id:'arragona-upper-sediment',group:'upper-water',name:'Vệt khoáng dưới mực nước',x:6.8,y:22.3,prop:'crystal',action:'Lấy mẫu khoáng',description:'Những đường màu tím còn ướt ở phần đá vừa lộ ra khi nước rút. Vệt khoáng chạy dọc theo khe đá xuống sâu hơn.'},
  {id:'arragona-upper-flow',group:'upper-water',name:'Khe nước chảy về phía Tây',x:39.1,y:26.3,prop:'rock',action:'Ghi lại hướng chảy',description:'Vụn đá nhẹ trôi theo một khe thấp nối với lòng núi phía làng. Mẫu nước ở đây đậm màu hơn nước ngoài hồ.'}
 ],
 'mawles-cave-depths':[
  {id:'arragona-deep-inlet',group:'deep-flow',name:'Nhánh nước dẫn từ mạch tím',x:22,y:23.8,prop:'crystal',action:'Đánh dấu nhánh nước',description:'Một nhánh nhỏ đi qua mạch tinh thể. Đánh dấu đường này để người làng có thể chuyển hướng nước khỏi kênh.'},
  {id:'arragona-deep-outlet',group:'deep-flow',name:'Miệng khe phía Bách Thú Cốc',x:44,y:25,prop:'rock',action:'Kiểm tra miệng khe',description:'Mùi bùn và lớp vỏ Ma Giải mắc trong khe cho thấy đây là đường nước thông ra cốc.'}
 ],
 [VALE_ID]:[
  {id:'kit-torn-lead',group:'kit-collar',name:'Dây dắt mắc bụi gai',x:72,y:35.2,prop:'rubble',action:'Gỡ đoạn dây dắt',description:'Một sợi dây xanh đã đứt. Đốm chạy về làng mà vẫn kéo theo một đầu dây như thế này.'},
  {id:'kit-collar-buckle',group:'kit-collar',name:'Khóa đồng bên mép nước',x:51.3,y:36.1,prop:'rock',action:'Nhặt khóa đồng',description:'Cái khóa nhỏ có hai vết răng. Kit từng kể rằng Đốm hay cắn vào khóa mỗi khi phải đeo vòng.'},
  {id:'kit-collar-tag',group:'kit-collar',name:'Thẻ tên dưới gốc cây',x:29.5,y:32.6,prop:'flowers',action:'Nhặt thẻ tên',description:'Thẻ đồng nằm mặt chữ úp xuống đất. Lau sạch bùn để đọc được tên Đốm.'}
 ]
};

ZONES.mawles.npcs.push(ISAAC);
const TOMB_CURVE=[[1,10,4.5],[6,10,4.5],[12,14,2.65],[17,14,3.1],[23,6,2.8],
 [28,6,3.2],[33,14,2.8],[39,14,3.2],[44,6,2.8],[50,6,3.25],[56,14,3.35],[61,10,3.6],[64,10,4]];
function tombCrossSection(y){
 const index=TOMB_CURVE.findIndex(point=>point[0]>=y);
 if(index<=0){const [,x,halfWidth]=TOMB_CURVE[index===0?0:TOMB_CURVE.length-1];return {x,halfWidth};}
 const [a,ax,aw]=TOMB_CURVE[index-1],[b,bx,bw]=TOMB_CURVE[index];
 const t=(y-a)/(b-a),smooth=t*t*(3-2*t);
 return {x:ax+(bx-ax)*smooth,halfWidth:aw+(bw-aw)*smooth};
}
const tombPoint=(y,offset=0)=>({x:tombCrossSection(y).x+offset,y});
const TOMB_GATES=[53,45,37,29,21,12],TOMB_BOSS_ID='tomb-tattankhamun';
const TOMB_CHESTS=[{id:'tomb-silver-1',grade:'silver',stage:1,...tombPoint(51,-1.65)},
 {id:'tomb-silver-2',grade:'silver',stage:3,...tombPoint(35,1.55)},
 {id:'tomb-gold-1',grade:'gold',stage:4,...tombPoint(27,-1.75)},
 {id:'tomb-silver-3',grade:'silver',stage:5,...tombPoint(19,1.6)},
 {id:'tomb-gold-2',grade:'gold',stage:6,...tombPoint(9.8,1.7)}]
 .map(chest=>({...chest,name:chest.grade==='gold'?'Rương Vàng':'Rương Bạc'}));
const TOMB_EXIT={id:'portal-tomb-mawles',x:12.2,y:4.3,destination:'mawles',arrivalNpcId:ISAAC.id,name:'Cổng về Thung lũng Mawles',color:'#e8ce92'};
ZONES[TOMB_ID]={id:TOMB_ID,name:'Cổ Mộ Lòng Hồ',subtitle:'Phụ bản · Sáu chốt canh giữ lăng mộ',tomb:true,
 width:20,height:65,spawn:{x:10,y:62.8},color:'#7b684e',obstacles:[],props:[],resources:[],encounters:[],chests:TOMB_CHESTS,
 portals:[],npcs:[{...ISAAC,id:'isaac-tomb',x:8.1,y:61.5,quote:'Nếu muốn dừng chuyến thám hiểm, hãy nói với ta. Ta sẽ dẫn ngươi về thung lũng.'}]};
function generateTomb(seed){
 const random=seeded(seed||60530);
 const makeGroup=(id,name,stage,position,members,icon)=>({id,name,tombStage:stage,...position,members,reward:0,icon});
 const encounters=[56,48,40,32,24,16].map((y,index)=>makeGroup(`tomb-pack-${index+1}`,`Chốt Cổ Mộ ${index+1}`,index,tombPoint(y),
  Array.from({length:3},()=>member(TOMB_FOES[Math.floor(random()*TOMB_FOES.length)],30)),'⚔'));
 encounters.push(makeGroup(TOMB_BOSS_ID,FOES[TOMB_BOSS].name,6,tombPoint(4.5),[member(TOMB_BOSS,30)],'♛'));
 return {...ZONES[TOMB_ID],encounters};
}
function tombStage(state){const next=TOMB_GATES.findIndex((_,i)=>!state.defeated.includes(`tomb-pack-${i+1}`));return next<0?TOMB_GATES.length:next;}
function tombVisit(zone,state){
 const cleared=state.defeated.includes(TOMB_BOSS_ID);
 return {...zone,tombGate:TOMB_GATES[tombStage(state)]??0,portals:cleared?[TOMB_EXIT]:[],
  npcs:cleared?[{...zone.npcs[0],x:8.9,y:5.3,quote:'Tattankhamun đã ngã xuống. Ta đã mở lối về thung lũng ở cạnh đây.'}]:zone.npcs};
}
function encounterForLevel(zone,group,level){
 if(!zone.tomb)return group;
 const members=group.members.map(m=>({...m,level:root.RemnantRules.clampLevel(level)}));
 return {...group,members,reward:3*members.reduce((total,m)=>total+enemyXP(m),0)};
}

const MAWLES_BASE_OBSTACLES=ZONES.mawles.obstacles.map(o=>({...o}));
const MAWLES_BASE_PROPS=ZONES.mawles.props.map(o=>({...o}));
// Shared access thresholds and displayed monster bands. Encounter IDs remain stable for saves.
const arragonaNPCs=[
 {...SIGNATURE_ENVOY,id:'signature-envoy-arragona',x:47.1,y:13.9},
 {id:'yonnes',name:'Trưởng làng Yonnes',x:47.5,y:25.5,icon:'⌖',color:'#beaa77',quote:'Con đường theo bờ kênh dẫn ra ruộng. Cứ theo mùi khói bếp là tìm được đường về làng.'},
 COACHES['coach-arragona'],
 {id:'mustafa',name:'Thợ rèn Mustafa',x:64,y:16.8,icon:'⚒',color:'#be8960',quote:'Sắt từ ruộng lên còn lẫn đất. Qua lửa và búa, nó mới đáng để mang theo.'},
 {id:'tommo',name:'Thần y Tommo',x:37,y:20.5,icon:'✚',color:'#abc59b',quote:'Ta vừa phơi xong mẻ thảo dược mới. Ngươi cần thuốc cho chuyến đi chứ?'},
 {id:'petersen',name:'Dân quân Petersen',x:49,y:16.5,icon:'⚑',color:'#7eb39d',quote:'Sân này đủ rộng để luyện tập. Ta có thể hướng dẫn người đồng hành của ngươi.'},
 {id:'hannah',name:'Hannah',x:55,y:12.4,icon:'❧',color:'#b2bf87',quote:'Rau sáng nay ngọt lắm. Tối nay tôi sẽ mang một rổ ra bếp chung.'},
 {id:'kit',name:'Kit',x:59,y:27.5,icon:'✦',color:'#8dbca6',quote:'Cậu thấy chú chó của tớ không? Nó cứ tưởng cái đuôi là thứ để đuổi bắt!'},
 {id:'regan',name:'Chăn cừu Regan',x:56,y:32,icon:'♧',color:'#c6ad83',quote:'Con cừu đen giỏi trốn nhất. Chỉ cần lắc xô cám là nó tự chạy về.'}
];
const arragonaCanal=Array.from({length:47},(_,y)=>({x:26+Math.sin(y*.16)*1.65,y}));
const arragonaBridges=[{x:arragonaCanal[14].x,y:14},{x:arragonaCanal[33].x,y:33}];
const arragonaFields=[
 {x:3,y:4,w:17,h:7,crop:'wheat'},{x:5,y:19,w:15,h:9,crop:'wheat'},
 {x:3,y:35,w:17,h:7,crop:'greens'},{x:52,y:4,w:9,h:6,crop:'greens'},
 {x:70,y:5,w:7,h:10,crop:'greens'}
];
const arragonaPens=[{x:38,y:34,w:9,h:8},{x:52,y:34,w:9,h:8}];
const arragonaBuildings=[
 [7,13,6,3.1,0],[12,29,6,3.3,0],[34,7,6,3.3,0],[44,9,6,3.3,0],
 [34,15,6,3.7,2],[60,10,8,4.5,1],[64,27.5,8,4.4,3],[68,38,6,3.6,0]
].map(([x,y,w,h,artIndex])=>({x,y,w,h,type:'arragonaBuilding',artIndex}));
const arragonaFences=arragonaPens.flatMap(({x,y,w,h})=>[
 {x,y,w:3,h:.2},{x:x+5,y,w:w-5,h:.2},{x,y:y+h,w,h:.2},
 {x,y,w:.2,h},{x:x+w,y,w:.2,h}
].map(rect=>({...rect,type:'arragonaFence'})));
const arragonaCenter={x:50.8,y:23.3};
const arragonaTables=[[-3,-.7],[2.9,-.55],[-1.7,2.1],[2.6,1.8]].map(([x,y])=>({
 x:arragonaCenter.x+x,y:arragonaCenter.y+y,r:.44,type:'arragonaTable'
}));
const arragonaProps=[
 {x:56.5,y:40,type:'arragonaAnimal',artIndex:4,size:4.6},{x:42.5,y:40,type:'arragonaAnimal',artIndex:5,size:4.6},
 {x:74,y:34.4,type:'arragonaAnimal',artIndex:6,size:2.4},{x:60,y:28,type:'arragonaAnimal',artIndex:7,size:.68},
 ...[[19,13],[31,14],[31,33],[45,21],[56,21],[62,24],[71,24],[74,35]].map(([x,y])=>({x,y,type:'arragonaLamp'}))
];
const arragonaRoads=[
 [[3,14],[18,14],[23,14],[30,14],[42,15],[47,20],[51,23.3],[61,23.5],[72,25.5],[79,25.5]],
 [[4,33],[20,33],[30,33],[35,31],[47,29],[51,23.3]],
 [[42,15],[44,12],[47,12]],[[61,23.5],[64,19],[64,15]],[[61,23.5],[59,16],[56,12]],
 [[72,25.5],[74,31],[73,35],[67,35],[65,37],[70,42]],[[47,29],[50,32],[59,32],[67,35]],
 [[10,16],[10,18],[17,19]],[[15,32],[17,30]],[[37,21],[40,21],[47,20]]
];
const arragonaOrchard=[[3,11],[19,7],[21,8],[21,12],[16,16],[6,17],[3,24],[21,24],[4,30],[22,39],[6,43],[13,44],[20,44],[31,3],[34,3],[41,3],[46,4],[63,3],[67,5],[75,4],[77,11],[76,17],[78,22],[77,37],[77,42],[65,44],[59,45],[50,44],[37,44],[30,41],[32,24],[35,26],[37,27],[55,29],[62,30],[68,20],[70,20],[71,22]].map(([x,y],i)=>({x,y,r:.5,type:'tree',variant:i%3}));
ZONES.arragona={
 id:'arragona',name:'Làng Arragona',subtitle:'Đồng ruộng bên kênh',minLevel:35,levelLabel:'Khu an toàn · Từ Lv35',
 width:80,height:46,spawn:{x:73.8,y:25.5},npcs:arragonaNPCs,encounters:[],resources:[],color:'#a3b768',
 obstacles:[...arragonaBuildings,...arragonaOrchard,...arragonaFences,...arragonaTables,{x:arragonaCenter.x,y:arragonaCenter.y,r:.65,type:'arragonaHearth'},
  ...arragonaCanal.slice(0,-1).filter(({y})=>arragonaBridges.every(b=>Math.abs(y+.5-b.y)>=1.5)).map(({x,y})=>({x:x-1.7,y,w:3.4,h:1.02,type:'arragonaWater'}))],
 props:arragonaProps,canal:arragonaCanal,bridges:arragonaBridges,fields:arragonaFields,pens:arragonaPens,roads:arragonaRoads,commons:arragonaCenter,
 fires:[{...arragonaCenter,r:.47}]
};
const VALE_SITES=[
 {type:'shadowLeopard',name:'Bãi săn Huyền Báo',sites:[[61,28],[64,36],[51,34],[72,27]]},
 {type:'blackWolf',name:'Bầy Hắc Lang',sites:[[28,34],[21,26],[35,40],[42,30]]},
 {type:'mutantCrab',name:'Bãi cạn Ma Giải',sites:[[9,25],[10,36],[19,39],[17,17]]},
 {type:'stormRaptor',name:'Ổ Cuồng Sát Điểu',sites:[[59,15],[70,12],[73,19],[55,21]]}
];
const valeTrails=[
 [[77.5,38],[70,37.5],[60,34],[52,29],[43,24],[37,25],[26,31],[15,33],[7,33]],
 [[17,17],[15,22],[15,33],[21,41],[33,43],[46,40],[55,35]],
 [[43,24],[42,16],[42,12],[48,12],[55,16],[64,16],[72,19],[73,29],[70,37.5]],
 [[26,31],[25,23],[30,16],[36,14],[42,13.4]]
];
const valeRidge=[
 {x:-1,y:0,w:13,h:6.4},{x:12,y:0,w:14,h:5.2},{x:26,y:0,w:13,h:7.15},
 {x:39,y:0,w:13,h:6.6},{x:52,y:0,w:16,h:5.85},{x:68,y:0,w:15,h:7.35}
].map(o=>({...o,type:'mountainWall'}));
const valePools=[
 {x:4.7,y:18,w:5.5,h:3.9,type:'valePool',ellipse:true},
 {x:8,y:27.6,w:5.4,h:4.1,type:'valePool',ellipse:true},
 {x:16.8,y:30.5,w:4.1,h:3.1,type:'valePool',ellipse:true}
];
const valeRuins=[
 {x:39.0,y:10.4,w:2.6,h:.9,type:'ruin'},{x:43.5,y:10.4,w:2.4,h:.9,type:'ruin'},
 {x:38.2,y:16.7,w:2.1,h:.65,type:'ruin'},{x:45,y:16.3,w:3.05,h:.86,type:'ruin'},
 {x:28.3,y:21,w:2.4,h:.8,type:'ruin'},{x:32,y:19.5,w:1.8,h:.85,type:'ruin'},
 {x:61,y:21.6,w:2.6,h:1.05,type:'ruin'},{x:61.7,y:24.7,w:2.1,h:.9,type:'ruin'}
];
ZONES[VALE_ID]={id:VALE_ID,name:'Bách Thú Cốc',subtitle:'Rừng xanh dưới chân vách núi',minLevel:35,levelLabel:'Lv35–40',width:82,height:46,
 spawn:{x:76,y:38},npcs:[],encounters:[],resources:[],obstacles:[...valeRidge,...valePools,...valeRuins],ridge:valeRidge,pools:valePools,trails:valeTrails,color:'#537b50'};
for(const [id,[minLevel,maxLevel]]of Object.entries(ZONE_LEVELS))Object.assign(ZONES[id],{minLevel,maxLevel,levelLabel:`Quái Lv.${minLevel} – ${maxLevel}`});
for(const [id,portals]of Object.entries(PORTALS))ZONES[id].portals=portals;
function zoneAccess(profile,id){const zone=ZONES[id];if(!zone)return {allowed:false,reason:'Địa điểm không tồn tại.'};const required=zone.minLevel||1,allowed=root.RemnantRules.clampLevel(profile?.level)>=required;return {allowed,reason:allowed?'':`Cần đạt cấp ${required}.`};}
const dimensions=zone=>({width:zone.width||WIDTH,height:zone.height||HEIGHT});
const collisionCache=new WeakMap();
function nearbyObstacles(zone,p){let cells=collisionCache.get(zone);if(!cells){cells=new Map();for(const o of zone.obstacles){const left=o.r?o.x-o.r-.28:o.x-.28,top=o.r?o.y-o.r-.28:o.y-.28,right=o.r?o.x+o.r+.28:o.x+o.w+.28,bottom=o.r?o.y+o.r+.28:o.y+o.h+.28;for(let y=Math.floor(top/2);y<=Math.floor(bottom/2);y++)for(let x=Math.floor(left/2);x<=Math.floor(right/2);x++){const key=x+','+y;if(!cells.has(key))cells.set(key,[]);cells.get(key).push(o);}}collisionCache.set(zone,cells);}return cells.get(Math.floor(p.x/2)+','+Math.floor(p.y/2))||[];}
function walkable(zone,p){const {width,height}=dimensions(zone);if(!Number.isFinite(p.x)||!Number.isFinite(p.y)||p.x<.5||p.x>width-.5||p.y<.5||p.y>height-.5)return false;if(zone.tomb){const {x,halfWidth}=tombCrossSection(p.y);return p.y>=1&&p.y>= (zone.tombGate||0)&&Math.abs(p.x-x)<=halfWidth-.28;}return !nearbyObstacles(zone,p).some(o=>o.ellipse?((p.x-o.x-o.w/2)/(o.w/2+.28))**2+((p.y-o.y-o.h/2)/(o.h/2+.28))**2<1:o.r?Math.hypot(p.x-o.x,p.y-o.y)<o.r+.28:p.x>o.x-.28&&p.x<o.x+o.w+.28&&p.y>o.y-.28&&p.y<o.y+o.h+.28);}
function lineClear(zone,a,b){const d=Math.hypot(b.x-a.x,b.y-a.y),n=Math.ceil(d/.15);for(let i=1;i<=n;i++)if(!walkable(zone,{x:a.x+(b.x-a.x)*i/n,y:a.y+(b.y-a.y)*i/n}))return false;return true;}
class Heap{constructor(){this.a=[];}push(v){let i=this.a.length;this.a.push(v);while(i){const p=(i-1)>>1;if(this.a[p][0]<=v[0])break;this.a[i]=this.a[p];i=p;}this.a[i]=v;}pop(){const first=this.a[0],v=this.a.pop();if(this.a.length){let i=0;while(i*2+1<this.a.length){let j=i*2+1;if(j+1<this.a.length&&this.a[j+1][0]<this.a[j][0])j++;if(this.a[j][0]>=v[0])break;this.a[i]=this.a[j];i=j;}this.a[i]=v;}return first;}get length(){return this.a.length;}}
function pathTo(zone,from,to){if(!walkable(zone,to))return null;if(lineClear(zone,from,to))return [to];const {width,height}=dimensions(zone),nx=Math.round(width/STEP)+1,ny=Math.round(height/STEP)+1,count=nx*ny,start=Math.round(from.y/STEP)*nx+Math.round(from.x/STEP),goal=Math.round(to.y/STEP)*nx+Math.round(to.x/STEP),cost=new Float64Array(count).fill(Infinity),previous=new Int32Array(count).fill(-1),valid=new Int8Array(count).fill(-1),heap=new Heap();const point=i=>({x:i%nx*STEP,y:Math.floor(i/nx)*STEP}),ok=i=>{if(valid[i]===-1)valid[i]=walkable(zone,point(i))?1:0;return valid[i]===1;};cost[start]=0;valid[start]=1;heap.push([0,start]);let found=false;
 while(heap.length){const [,id]=heap.pop();if(id===goal){found=true;break;}const x=id%nx,y=Math.floor(id/nx);for(const [dx,dy]of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const xx=x+dx,yy=y+dy;if(xx<0||xx>=nx||yy<0||yy>=ny)continue;const next=yy*nx+xx;if(!ok(next)||dx&&dy&&(!ok(y*nx+xx)||!ok(yy*nx+x)))continue;const value=cost[id]+STEP*Math.hypot(dx,dy);if(value>=cost[next]||!lineClear(zone,point(id),point(next)))continue;cost[next]=value;previous[next]=id;heap.push([value+Math.hypot(xx-goal%nx,yy-Math.floor(goal/nx))*STEP,next]);}}
 if(!found)return null;const reverse=[];let id=goal;while(id!==start&&id!==-1){reverse.push(point(id));id=previous[id];}reverse.reverse();if(reverse.length&&!lineClear(zone,from,reverse[0]))return null;if(!lineClear(zone,reverse.at(-1)||from,to))return null;reverse.push(to);const result=[];let anchor=from,index=0;while(index<reverse.length){let end=index;while(end+1<reverse.length&&lineClear(zone,anchor,reverse[end+1]))end++;result.push(reverse[end]);anchor=reverse[end];index=end+1;}return result;
}
function approach(zone,from,target){if(Math.hypot(from.x-target.x,from.y-target.y)<=1.6)return [];const candidates=[];for(let i=0;i<16;i++){const a=i*Math.PI/8,p={x:target.x+Math.cos(a)*1.2,y:target.y+Math.sin(a)*1.2};if(walkable(zone,p))candidates.push(p);}candidates.sort((a,b)=>Math.hypot(a.x-from.x,a.y-from.y)-Math.hypot(b.x-from.x,b.y-from.y));for(const p of candidates){const path=pathTo(zone,from,p);if(path)return path;}return null;}
function portalArrival(zone,id){const portal=zone.portals?.find(p=>p.id===id);if(!portal)return {...zone.spawn};const {width,height}=dimensions(zone),angle=Math.atan2(height/2-portal.y,width/2-portal.x);for(const radius of [1.4,1.8,2.2])for(let i=0;i<16;i++){const a=angle+(i%2?-1:1)*Math.ceil(i/2)*Math.PI/8,p={x:portal.x+Math.cos(a)*radius,y:portal.y+Math.sin(a)*radius};if(walkable(zone,p)&&lineClear(zone,portal,p))return p;}return walkable(zone,portal)?{x:portal.x,y:portal.y}:{...zone.spawn};}

function generateBeastVale(seed){
 const base=ZONES[VALE_ID],random=seeded(seed||507319),roll=(a,b)=>a+Math.floor(random()*(b-a+1));
 const zone={...base,obstacles:[...valeRidge,...valePools,...valeRuins],props:[],encounters:[VALE_MINIBOSS],resources:[]};
 const reserved=[zone.spawn,...zone.portals,VALE_MINIBOSS,...VALE_SITES.flatMap(herd=>herd.sites.map(([x,y])=>({x,y})))];
 const segments=valeTrails.flatMap(trail=>trail.slice(1).map(([x,y],i)=>[{x:trail[i][0],y:trail[i][1]},{x,y}]));
 const trailDistance=p=>Math.min(...segments.map(([a,b])=>segmentDistance(p,a,b)));
 for(let i=0;i<295;i++){
  const x=1+random()*80,y=7.5+random()*37;
  const point={x,y},rock=i%8===0;
  if(trailDistance(point)<2.2||reserved.some(o=>Math.hypot(x-o.x,y-o.y)<3.4)||zone.obstacles.some(o=>o.r?Math.hypot(x-o.x,y-o.y)<1.55:x>o.x-1&&x<o.x+o.w+1&&y>o.y-1&&y<o.y+o.h+1))continue;
  zone.obstacles.push({x,y,r:rock?.48:.38+random()*.22,type:rock?'rock':'tree',variant:i%3,height:2.7+random()*1.7});
 }
 for(const {type,name,sites}of VALE_SITES){
  const {minLevel,maxLevel}=FOES[type];
  for(const [i,[x,y]]of sites.entries()){
   const level=i===0?minLevel:i===sites.length-1?maxLevel:roll(minLevel,maxLevel);
   const count=['shadowLeopard','blackWolf'].includes(type)?3:roll(2,3);
   const p={x:x+(random()-.5)*1.35,y:y+(random()-.5)*1.35};
   const at=walkable(zone,p)?p:{x,y};
   zone.encounters.push(encounter([`vale-${type}-${i}`,name,at.x,at.y,Array.from({length:count},()=>member(type,level))]));
  }
 }
 const occupied=[...reserved,...zone.encounters];
 for(const [type,range] of Object.entries(RESOURCE_COUNTS[VALE_ID])){
  const candidates=[],north=type==='copper';
  for(let y=north?8:10;y<(north?19:45);y+=2)for(let x=3;x<79;x+=2.35){
   const p={x:x+(random()-.5)*1.25,y:y+(random()-.5)*1.25};
   const clearOfPortals=zone.portals.every(portal=>Math.hypot(portal.x-p.x,portal.y-p.y)>=2.4);
   if(clearOfPortals&&walkable(zone,p)&&trailDistance(p)>1&&occupied.every(o=>Math.hypot(o.x-p.x,o.y-p.y)>1.5))candidates.push({p,order:random()});
  }
  candidates.sort((a,b)=>a.order-b.order);
  for(const [i,{p}] of candidates.slice(0,roll(...range)).entries()){
   const {name,icon}=RESOURCES[type];zone.resources.push({id:`vale-${type}-${i}`,type,name,icon,...p});occupied.push(p);
  }
 }
 for(let i=0;i<150;i++){
  const p={x:2+random()*78,y:7.5+random()*37};
  if(trailDistance(p)<1.25||!walkable(zone,p)||occupied.some(o=>Math.hypot(o.x-p.x,o.y-p.y)<1.05))continue;
  zone.props.push({...p,type:i%3?'shrub':'flowerBush',variant:i%5,size:.39+random()*.41});
 }
 return installFixedMiniboss(zone);
}
function generateMawles(seed){
 const random=seeded(seed||266125),base=ZONES.mawles,n=(a,b)=>a+Math.floor(random()*(b-a+1)),zone={...base,npcs:base.npcs.map(p=>({...p})),spawn:{...base.spawn},encounters:[],resources:[],obstacles:MAWLES_BASE_OBSTACLES.map(p=>({...p})),props:MAWLES_BASE_PROPS.map(p=>({...p}))},d=dimensions(zone);
 const reserved=[zone.spawn,...zone.npcs,...zone.portals,...MAWLES_QUEST_POINTS],occupied=[...reserved],roadDistance=p=>Math.min(...zone.road.slice(1).map((b,i)=>segmentDistance(p,zone.road[i],b))),nearRoad=p=>roadDistance(p)<1.8;
 const place=()=>{for(let i=0;i<2500;i++){const p={x:5+random()*(d.width-10),y:17+random()*(d.height-21)};if(!walkable(zone,p)||nearRoad(p)||occupied.some(o=>Math.hypot(o.x-p.x,o.y-p.y)<3.4))continue;occupied.push(p);return p;}throw Error('Cannot place Mawles encounter');};
 for(let i=0;i<BASE_ENCOUNTER_COUNTS.mawles;i++){
  const type=i<4?'flowerchomper':i<7?'silverlion':'monkey',f=FOES[type],level=i===0?26:i===9?32:n(f.minLevel,f.maxLevel),count=type==='monkey'?2:n(2,3),members=Array.from({length:count},()=>member(type,level));
  if(i===6)members.splice(0,members.length,member('silverlion',30),member('silverlion',30),member('monkey',30));
  zone.encounters.push({...encounter(['mawles-pack-'+i,['Cánh sen biến dị','Bạch sư bên đồng hoa','Hầu gia trên triền núi'][type==='flowerchomper'?0:type==='silverlion'?1:2],0,0,members]),...place()});
 }
 // Thô Mộc retains the old wood IDs in saved visits.
 const resourceIds={sandal:'wood',wood:'common-wood'};
 for(const [type,range]of Object.entries(RESOURCE_COUNTS.mawles))for(let i=0,count=n(...range);i<count;i++)zone.resources.push({id:`mawles-${resourceIds[type]||type}-${i}`,type,name:RESOURCES[type].name,icon:RESOURCES[type].icon,...place()});
 // Woodland islands, flowering undergrowth and rocky verges fill every quarter of the valley.
 const groves=[[53,7],[67,10],[78,5],[58,18],[78,23],[63,28],[48,40],[68,43],[24,42],[10,33],[6,21],[43,29],[33,36]].map(([x,y],i)=>({x:x+(random()-.5)*2,y:y+(random()-.5)*2,r:3.7+i%3}));
 const sample=()=>{if(random()<.78){const grove=groves[n(0,groves.length-1)],angle=random()*Math.PI*2,r=Math.sqrt(random())*grove.r;return {x:grove.x+Math.cos(angle)*r,y:grove.y+Math.sin(angle)*r};}return {x:2+random()*(d.width-4),y:2+random()*(d.height-4)};};
 const protectedPoint=(p,verge=1.8)=>p.x<2||p.y<2||p.x>d.width-2||p.y>d.height-2||p.x<40&&p.y<16||roadDistance(p)<verge||reserved.some(o=>Math.hypot(o.x-p.x,o.y-p.y)<3.4)||zone.encounters.some(o=>Math.hypot(o.x-p.x,o.y-p.y)<3)||zone.resources.some(o=>Math.hypot(o.x-p.x,o.y-p.y)<1.8);
 const solids=[];
 for(const [type,count]of [['tree',136],['rock',48],['log',26]])for(let i=0,tries=0;i<count&&tries<count*80;tries++){
  const p=sample(),spacing=type==='rock'?1.15:type==='log'?1.85:1.6;if(protectedPoint(p)||type==='log'&&(p.x+2.3>d.width-.75||zone.resources.some(o=>Math.hypot(o.x-p.x,o.y-p.y)<3))||!walkable(zone,p)||solids.some(o=>Math.hypot(o.x-p.x,o.y-p.y)<spacing))continue;
  const o=type==='log'?{...p,w:1.7+random()*.5,h:.55,type}:{...p,r:type==='rock'?.35+random()*.25:.38+random()*.2,type,variant:n(0,5),...(type==='tree'?{height:2.2+random()*1.5}:{})};
  zone.obstacles.push(o);solids.push(p);collisionCache.delete(zone);i++;
 }
 for(let i=0,tries=0;i<190&&tries<3000;tries++){const p=sample();if(protectedPoint(p,1.25)||!walkable(zone,p))continue;zone.props.push({...p,type:i%3?'flowerBush':'shrub',size:.85+random()*.65,variant:i%5});i++;}
 for(let i=0,tries=0;i<650&&tries<6000;tries++){const p=sample();if(protectedPoint(p,.95)||!walkable(zone,p))continue;zone.props.push({...p,type:i%5===0?'meadowGrass':'flowers',size:.6+random()*.65,variant:Math.floor(p.x/14+p.y/11)%5});i++;}
 collisionCache.delete(zone);return zone;
}
const CAVE_ENCOUNTERS=[
 ['venomCobra',31,7.3,16.7,1],['caveApe',32,6.7,6.1,2],['venomCobra',32,19,8.1,2],
 ['caveBear',33,20.4,16.1,1],['caveApe',33,17.8,26.2,2],['venomCobra',33,31.1,5.9,2],
 ['caveApe',34,33.5,19.9,3],['caveBear',34,42.1,22.1,2],['caveBear',34,50,14.9,1]
];
const CAVE_RESOURCE_SITES=[[6,20.3],[10.6,4.8],[11,13.7],[16.8,18.1],[22.5,6.5],[22.5,20.5],
 [28,8.6],[34,16],[35.8,25.2],[41.3,18.1],[48.7,7.3],[49.9,19.1]];
const DEPTHS_ENCOUNTERS=[
 ['caveBear',33,9,25.7,1],['caveBear',34,9.5,13.6,2],['venomSpider',35,19.9,25.5,2],
 ['venomSpider',35,21,8.6,1],['venomSpider',36,29,18.2,2],['venomSpider',36,30,6.2,2],
 ['venomSpider',37,38,12,2],['venomSpider',37,45,25.7,2],['venomScorpion',37,47,7.3,2],
 ['venomScorpion',38,54.5,13.7,2],['venomScorpion',38,54.1,29.5,3]
];
const DEPTHS_RESOURCE_SITES=[[5.7,22.6],[4.2,12.9],[11.7,6.4],[12.6,22.1],[11.7,30.3],[18.5,14.8],
 [20.2,31],[24.9,7],[26.2,17.4],[28.8,22.1],[31.5,3.8],[35.8,15.9],[37,28.5],[43.8,11.4],
 [45.8,21.1],[50.2,11.3],[54.7,19.4],[56.1,27.3]];
function generateCave(id,seed){
 const base=ZONES[id],deep=base.deepCave,random=seeded(seed||(deep?33338:31434)),zone={...base,encounters:[],resources:[]};
 const encounters=deep?DEPTHS_ENCOUNTERS:CAVE_ENCOUNTERS,resourceSites=deep?DEPTHS_RESOURCE_SITES:CAVE_RESOURCE_SITES;
 const prefix=deep?'cave-depths':'cave';
 const position=(x,y)=>{const point={x:x+(random()-.5)*.9,y:y+(random()-.5)*.9};return walkable(zone,point)?point:{x,y};};
 for(const [i,[type,level,x,y,count]] of encounters.entries()){
  const p=position(x,y),extra=i>0&&count<(type==='caveBear'?2:3)&&random()<.45?1:0;
  const members=Array.from({length:count+extra},()=>member(type,level));
  zone.encounters.push(encounter([`${prefix}-pack-${i}`,'Nhóm '+FOES[type].name,p.x,p.y,members]));
 }
 const sites=resourceSites.map(site=>({site,order:random()})).sort((a,b)=>a.order-b.order);
 for(const [type,[min,max]] of Object.entries(RESOURCE_COUNTS[zone.id])){
  const count=min+Math.floor(random()*(max-min+1));
  for(let i=0;i<count;i++){
   const {site}=sites.pop();
   zone.resources.push({id:`${prefix}-${type}-${i}`,type,name:RESOURCES[type].name,icon:RESOURCES[type].icon,...position(...site)});
  }
 }
 return zone;
}
function segmentDistance(p,a,b){const dx=b.x-a.x,dy=b.y-a.y,t=Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy)));return Math.hypot(p.x-a.x-t*dx,p.y-a.y-t*dy);}

function bolspockMembers(type,level,count,random){
 if(type==='darkSorcerer')return [member(type,level),...Array.from({length:count-1},()=>member('poisonSoldier',level))];
 const soldier=type==='poisonSoldier';
 const members=Array.from({length:soldier?Math.min(2,count):count},()=>member(type,level));
 if(soldier&&count===3)members.push(member(random()<.5?'bird':'darkSorcerer',level));
 return members;
}
function generateBolspock(seed){
 const random=seeded(seed||940731),base=ZONES.bolspock,zone={...base,spawn:{...bolspockSpawn},npcs:[{...ivan}],encounters:[],resources:[],obstacles:[{...ivanRock}],fires:[]},n=(min,max)=>min+Math.floor(random()*(max-min+1)),occupied=[zone.spawn,ivan,MINIBOSSES.bolspock,...(base.portals||[])];
 const place=()=>{for(let tries=0;tries<500;tries++){const p={x:4+random()*57,y:4+random()*27};if(Math.hypot(p.x-zone.spawn.x,p.y-zone.spawn.y)<8||occupied.some(o=>Math.hypot(p.x-o.x,p.y-o.y)<3))continue;occupied.push(p);return p;}for(let y=4;y<32;y+=3)for(let x=12;x<62;x+=3){const p={x,y};if(occupied.every(o=>Math.hypot(x-o.x,y-o.y)>=3)){occupied.push(p);return p;}}throw Error('Cannot place Bolspock encounter');};
 const roster=[bolspockGroups[0],...bolspockGroups.slice(1,-1).map(g=>({g,order:random()})).sort((a,b)=>a.order-b.order).slice(0,BASE_ENCOUNTER_COUNTS.bolspock-2).map(o=>o.g),bolspockGroups.at(-1)];
 for(const group of roster){
  const {type,level}=group.members[0],members=bolspockMembers(type,level,n(1,3),random);
  zone.encounters.push({...encounter([group.id,group.name,0,0,members]),...place()});
 }
 const resourcePairCount=n(...RESOURCE_COUNTS.bolspock.wood);for(const type of ['wood','stone'])for(let i=0,count=resourcePairCount;i<count;i++)zone.resources.push({id:`bolspock-${type}-${i}`,type,name:RESOURCES[type].name,icon:RESOURCES[type].icon,...place()});
 for(let i=0;i<135;i++){const p={x:1+random()*63,y:1+random()*33};if(occupied.some(o=>Math.hypot(p.x-o.x,p.y-o.y)<2.3)||Math.abs(p.y-(31-p.x*.4))<1.5)continue;zone.obstacles.push({...p,r:.35+random()*.3,type:i%4===0?'rock':i%3===0?'deadTrunk':'deadTree',variant:i%3});}
 for(let i=0,count=n(4,7);i<count;i++){const p=place();zone.fires.push({...p,r:.65+random()*.7});}
 return installFixedMiniboss(zone);
}
function generateFrontier(seed){
 const random=seeded(seed||817231),base=ZONES.frontier,n=(a,b)=>a+Math.floor(random()*(b-a+1)),zone={...base,spawn:{...base.spawn},npcs:base.npcs.map(n=>({...n})),encounters:[],resources:[],obstacles:base.obstacles.map(o=>({...o})),props:frontierProps.map(o=>({...o})),fires:[]},occupied=[zone.spawn,...zone.npcs,...base.portals,FRONTIER_GATE,...FRONTIER_QUEST_POINTS,FRONTIER_QUEST_BOSS_POINT];
 const outside=p=>p.x>frontierBoundary(p.y)+4;
 const place=(battle=false,spacing=3.4)=>{for(let tries=0;tries<1000;tries++){const p={x:4+random()*88,y:4+random()*44};if(battle&&!outside(p)||!walkable(zone,p)||occupied.some(o=>Math.hypot(o.x-p.x,o.y-p.y)<spacing)||frontierCamp.some(o=>p.x>o.x-2&&p.x<o.x+o.w+2&&p.y>o.y-2&&p.y<o.y+o.h+2))continue;occupied.push(p);return p;}throw Error('Cannot place frontier entity');};
 for(const [id,name,type,level]of frontierGroups){const count=type==='leopard'?3:n(2,3),members=Array.from({length:count},()=>member(type,level)),e=encounter(['frontier-'+id,name,0,0,members]);zone.encounters.push({...e,...place(true)});}
 for(const [type,range]of Object.entries(RESOURCE_COUNTS.frontier))for(let i=0,count=n(...range);i<count;i++)zone.resources.push({id:`frontier-${type==='sandal'?'wood':type}-${i}`,type,name:RESOURCES[type].name,icon:RESOURCES[type].icon,...place()});
 // Decorative wreckage has no invisible collision; solid dead trees are added with matching footprints.
 for(let i=0;i<82;i++){const p=place(true,1.8),type=['wagon','wheel','grain','barrels','crater','rubble'][i%6];const prop={...p,type,size:type==='wagon'?3.6:type==='crater'?2.8:1.5+random()};if(['wagon','barrels'].includes(type)){zone.obstacles.push({...prop,r:type==='wagon'?.9:.45});collisionCache.delete(zone);}else zone.props.push(prop);}
 for(let i=0;i<55;i++){const p={x:5+random()*87,y:3+random()*46};if(!outside(p)||occupied.some(o=>Math.hypot(o.x-p.x,o.y-p.y)<2.4)||Math.abs(p.y-(36-p.x*.26))<2)continue;zone.obstacles.push({...p,r:.42+random()*.25,type:'deadTree'});}
 collisionCache.delete(zone);for(let i=0;i<9;i++){const p=place(true,2);zone.fires.push({...p,r:.55+random()*.6});}
 return installFixedMiniboss(zone);
}
function installFixedMiniboss(zone){const boss=MINIBOSSES[zone.id];if(!boss)return zone;const hadBoss=zone.encounters.some(e=>e.miniboss);zone.encounters=zone.encounters.filter(e=>!e.miniboss);zone.encounters.splice(Math.min(1,zone.encounters.length),!hadBoss&&zone.encounters.length?1:0,{...boss,members:boss.members.map(m=>({...m}))});
 // Reserve an open approach around the exact spawn, including old zero-seed maps.
 zone.obstacles=zone.obstacles.filter(o=>o.r?Math.hypot(o.x-boss.x,o.y-boss.y)>o.r+2.2:Math.hypot(Math.max(o.x-boss.x,0,boss.x-o.x-o.w),Math.max(o.y-boss.y,0,boss.y-o.y-o.h))>2.2);collisionCache.delete(zone);return zone;
}
function minibossRemaining(state,id,now=Date.now()){return Math.max(0,(state.minibossRespawnAt?.[id]||0)-now);}
function encounterAvailable(state,zoneId,encounter,now=Date.now()){if(zoneId===TOMB_ID&&encounter.tombStage!==tombStage(state))return false;return encounter.miniboss?!!MINIBOSSES[zoneId]&&minibossRemaining(state,zoneId,now)===0:!state.defeated.includes(encounter.id);}
function defeatMiniboss(state,id,now=Date.now()){if(!MINIBOSSES[id]||minibossRemaining(state,id,now)>0)return false;state.minibossRespawnAt||={};state.minibossRespawnAt[id]=now+MINIBOSS_RESPAWN_MS;return true;}
const ROAMING_TYPES={
 irrowa:{wolf:1,bandit:1,archer:1,shaman:3},
 taxorr:{bat:6,crocodile:6,lumberjack:7,darktree:7},
 bolspock:{bird:12,poisonSoldier:12,darkSorcerer:13},
 frontier:{frontierThief:19,frontierInfantry:20,frontierArcher:19,leopard:22},
 mawles:{flowerchomper:26,silverlion:28,monkey:30}
};

function roamingMembers(type,level,id,random){
 const [min,max]=id==='bolspock'?[1,3]:id==='irrowa'&&level<=2?[1,2]:[2,3];
 const count=min+Math.floor(random()*(max-min+1));
 if(id==='bolspock')return bolspockMembers(type,level,count,random);
 return Array.from({length:type==='monkey'?2:count},()=>member(type,level));
}

function addRoamingEncounters(zone,seed){
 const id=zone.id,types=ROAMING_TYPES[id];
 if(!types)return zone;
 const random=seeded((seed^0xb8cb25a7)>>>0),{width,height}=dimensions(zone);
 const states=[];
 for(const [type,min]of Object.entries(types)){
  for(let level=min;level<=(FOES[type].maxLevel??zone.maxLevel);level++){
   states.push({type,level,key:type+'-'+level,order:random()});
  }
 }
 const reserved=[zone.spawn,...zone.npcs,...zone.portals,...(id==='frontier'?[FRONTIER_GATE,...FRONTIER_QUEST_POINTS,FRONTIER_QUEST_BOSS_POINT]:id==='mawles'?MAWLES_QUEST_POINTS:[])];
 const levelCounts=new Map(),typeCounts=new Map(),usedPairs=new Set(),anchors=[zone.spawn];
 const features=[...zone.resources,...(zone.fires||[])];
 const count=(map,key)=>map.get(key)||0;
 const register=({type,level})=>{
  levelCounts.set(level,count(levelCounts,level)+1);
  typeCounts.set(type,count(typeCounts,type)+1);
  usedPairs.add(type+'-'+level);
 };
 for(const e of zone.encounters)if(!e.miniboss)register(e.members[0]);
 function place(){
  for(let tries=0;tries<1000;tries++){
   const p={x:3+random()*(width-6),y:3+random()*(height-6)};
   if(id==='frontier'&&p.x<=frontierBoundary(p.y)+4)continue;
   if(id==='mawles'&&(p.y<17||zone.road.slice(1).some((end,i)=>segmentDistance(p,zone.road[i],end)<1.8)))continue;
   if(reserved.some(o=>Math.hypot(o.x-p.x,o.y-p.y)<3.8)||zone.encounters.some(o=>Math.hypot(o.x-p.x,o.y-p.y)<4.2)||features.some(o=>Math.hypot(o.x-p.x,o.y-p.y)<2.2))continue;
   if(!walkable(zone,p))continue;
   const distance=o=>Math.hypot(o.x-p.x,o.y-p.y);
   const start=anchors.reduce((closest,anchor)=>distance(anchor)<distance(closest)?anchor:closest);
   const route=approach(zone,start,p);
   if(!route)continue;
   if(route.length)anchors.push(route.at(-1));
   return p;
  }
  throw Error('Cannot place roaming encounter in '+id);
 }
 // Cover gaps first, then add unused species/level combinations and balance repeated groups.
 const priority=e=>4*Number(!count(levelCounts,e.level))+2*Number(!count(typeCounts,e.type))+Number(!usedPairs.has(e.key));
 const additional=ENCOUNTER_COUNTS[id]-zone.encounters.length;
 for(let i=0;i<additional;i++){
  states.sort((a,b)=>priority(b)-priority(a)||count(typeCounts,a.type)-count(typeCounts,b.type)||count(levelCounts,a.level)-count(levelCounts,b.level)||a.order-b.order);
  const pick=states[0],{type,level}=pick,p=place();
  const groupId=id+'-roaming-'+i;
  const name='Nhóm '+FOES[type].name;
  const group=encounter([groupId,name,p.x,p.y,roamingMembers(type,level,id,random)]);
  zone.encounters.push(group);
  register(pick);
 }
 // Keep the original high-level group at the end of the Irrawa, Taxorr and Bolspock lists.
 if(['irrowa','taxorr','bolspock'].includes(id)){
  const index=zone.encounters.length-additional-1;
  const [last]=zone.encounters.splice(index,1);
  zone.encounters.push(last);
 }
 return zone;
}

const visits=new Map();
const zoneGenerators={[VALE_ID]:generateBeastVale,[TOMB_ID]:generateTomb,bolspock:generateBolspock,frontier:generateFrontier,mawles:generateMawles,
 'mawles-cave':seed=>generateCave('mawles-cave',seed),'mawles-cave-depths':seed=>generateCave('mawles-cave-depths',seed)};
function generateZone(id,seed){if(!seed||id==='arragona')return ZONES[id];const key=id+':'+seed;if(visits.has(key))return visits.get(key);if(zoneGenerators[id]){const zone=zoneGenerators[id](seed);addRoamingEncounters(zone,seed);visits.set(key,zone);if(visits.size>20)visits.delete(visits.keys().next().value);return zone;}const random=seeded(seed),base=ZONES[id],zone={...base,npcs:base.npcs.map(n=>({...n})),encounters:[],resources:[],obstacles:[]};const n=(min,max)=>min+Math.floor(random()*(max-min+1));
 if(id==='solgaard'){zone.obstacles=base.obstacles.map(o=>{if(o.type!=='ruin')return {...o};const moved={...o,x:o.x+(random()-.5)*1.4,y:o.y+(random()-.5)*1.4};return zone.npcs.some(p=>p.x>moved.x-.28&&p.x<moved.x+moved.w+.28&&p.y>moved.y-.28&&p.y<moved.y+moved.h+.28)?{...o}:moved;});zone.spawn=[{x:36,y:34},{x:36,y:6},{x:6,y:20},{x:66,y:20}][n(0,3)];}
 else{zone.spawn={x:4+random()*5,y:32+random()*4};const occupied=[zone.spawn,MINIBOSSES[id],...(base.portals||[])];const place=(near)=>{for(let attempt=0;attempt<300;attempt++){const point=near?{x:near.x+2+random()*3,y:near.y-1-random()*3}:{x:4+random()*64,y:4+random()*32};if(occupied.every(p=>Math.hypot(p.x-point.x,p.y-point.y)>2.3)){occupied.push(point);return point;}}const point={x:10+random()*50,y:5+random()*29};occupied.push(point);return point;};
 const roster=BASE_FOREST_ROSTERS[id],first=roster[0],last=roster.find(g=>g.id===(id==='taxorr'?'taxorr-heart-10':'chief-5'));const middle=roster.filter(g=>g!==first&&g!==last).map(g=>({g,order:random()})).sort((a,b)=>a.order-b.order).slice(0,BASE_ENCOUNTER_COUNTS[id]-2).map(x=>x.g);zone.encounters=[first,...middle,last].map((group,i)=>({...group,...place(i===0?zone.spawn:null),members:group.members.map(m=>({...m}))}));
 for(const [type,[min,max]]of Object.entries(RESOURCE_COUNTS[id]).filter(([key])=>Object.hasOwn(RESOURCES,key)))for(let i=0,count=type==='copper'&&RESOURCE_COUNTS[id].copperChance&&random()>=RESOURCE_COUNTS[id].copperChance?0:n(min,max);i<count;i++)zone.resources.push({id:(id==='taxorr'?'taxorr-':'')+type+'-'+i,type,name:RESOURCES[type].name,icon:RESOURCES[type].icon,...place(i===0?zone.spawn:null)});
 for(let i=0;i<230;i++){const x=1+random()*70,y=1+random()*38;if(occupied.some(p=>Math.hypot(p.x-x,p.y-y)<2.1)||Math.abs(y-(37-x*.4))<1.5)continue;zone.obstacles.push({x,y,r:.45+random()*.35,type:id==='taxorr'?(i%3===0?'deadTrunk':'deadTree'):'tree',variant:i%3});}
 installFixedMiniboss(zone);addRoamingEncounters(zone,seed); }

 visits.set(key,zone);if(visits.size>20)visits.delete(visits.keys().next().value);return zone;
}
const getZone=(state,id=state.zoneId)=>generateZone(id,state.seeds?.[id]||0);
function visitZone(state){
 const base=getZone(state),zone={...base,encounters:[...base.encounters]};
 return zone.tomb?tombVisit(zone,state):zone;
}
function regenerate(state,id,random=Math.random){let seed=1+Math.floor(random()*4294967294);if(seed===state.seeds[id])seed=(seed%4294967294)+1;state.seeds[id]=seed;const zone=getZone(state,id);state.positions[id]={...zone.spawn};state.collected=[];state.defeated=[];return zone;}
function normalize(value={}){const state={version:3,zoneId:ZONES[value.zoneId]?value.zoneId:'solgaard',seeds:{},positions:{},materials:{},collected:[],defeated:[],minibossRespawnAt:{}};for(const id of Object.keys(MINIBOSSES)){const at=Number(value.minibossRespawnAt?.[id]);if(Number.isFinite(at)&&at>0&&at<=8.64e15)state.minibossRespawnAt[id]=Math.floor(at);}for(const id of Object.keys(ZONES)){state.seeds[id]=Math.max(0,Math.floor(Number(value.seeds?.[id])||0))>>>0;const z=getZone(state,id),p=value.positions?.[id];state.positions[id]=p&&walkable(z,p)?{x:p.x,y:p.y}:{...z.spawn};}for(const key of Object.keys(MATERIALS))if(Object.hasOwn(RESOURCES,key)||Object.hasOwn(value.materials||{},key))state.materials[key]=Math.max(0,Math.min(1e9,Math.floor(Number(value.materials?.[key])||0)));const forest=getZone(state);state.collected=[...new Set((Array.isArray(value.collected)?value.collected:[]).filter(id=>[...forest.resources,...(forest.chests||[])].some(r=>r.id===id)))];state.defeated=[...new Set((Array.isArray(value.defeated)?value.defeated:[]).filter(id=>forest.encounters.some(e=>e.id===id&&!e.miniboss)))];if(forest.tomb){const visit=tombVisit(forest,state);if(!walkable(visit,state.positions[TOMB_ID]))state.positions[TOMB_ID]={...visit.spawn};}return state;}
function collect(state,id,random=Math.random){const item=getZone(state).resources.find(r=>r.id===id);if(!item||state.collected.includes(id))return null;const amount=1+Math.floor(Math.max(0,Math.min(.999999,random()))*3);state.collected.push(id);state.materials[item.type]=Math.min(1e9,state.materials[item.type]+amount);return {type:item.type,amount,name:item.name};}
for(const [id,generate] of Object.entries(zoneGenerators))Object.assign(ZONES[id],generate(0));
for(const id of ['irrowa','taxorr'])installFixedMiniboss(ZONES[id]);
const BASE_FOREST_ROSTERS=Object.fromEntries(['irrowa','taxorr'].map(id=>[id,ZONES[id].encounters.filter(e=>!e.miniboss)]));
for(const id of Object.keys(ROAMING_TYPES))addRoamingEncounters(ZONES[id],0);
root.RemnantWorld={VALE_ID,VALE_MINIBOSS,TOMB_ID,TOMB_BOSS,TOMB_TOKEN,NIGHTMOON_TOKEN,ISAAC,tombCrossSection,tombStage,encounterForLevel,visitZone,MINIBOSS_RESPAWN_MS,minibossRemaining,encounterAvailable,defeatMiniboss,WIDTH,HEIGHT,STEP,MAWLES_QUEST_POINTS,QUEST_POINTS_BY_ZONE,MAWLES_CAVE,ZONE_LEVELS,ENCOUNTER_COUNTS,RESOURCE_COUNTS,NPC_QUOTES,FRONTIER_NPCS,FRONTIER_QUEST_POINTS,FRONTIER_QUEST_BOSS_POINT,FRONTIER_GATE,frontierBoundary,REGIONS,COACHES,coachArrival,PORTALS,portalArrival,RESOURCES,MATERIALS,MATERIAL_FAMILIES,FOES,ZONES,MINIBOSS,TAXORR_MINIBOSS,MINIBOSSES,BOLSPOCK_MINIBOSS,FRONTIER_MINIBOSS,dimensions,zoneAccess,enemyStats,enemyXP,walkable,lineClear,pathTo,approach,normalize,collect,getZone,generateZone,regenerate};
})(globalThis);

;
/* actors.js */
(function(root){
'use strict';
const ATLAS={"heroes": {"width": 1024, "height": 1536, "cols": 4, "rows": 6, "rects": [[64, 2, 122, 249, 0, 0, 256, 256], [316, 9, 137, 244, 256, 0, 256, 256], [565, 10, 134, 237, 512, 0, 256, 256], [792, 20, 223, 230, 768, 0, 256, 256], [56, 261, 150, 246, 0, 256, 256, 256], [305, 263, 148, 246, 256, 256, 256, 256], [567, 263, 149, 245, 512, 256, 256, 256], [789, 275, 193, 235, 768, 256, 256, 256], [67, 516, 124, 246, 0, 512, 256, 256], [308, 521, 154, 242, 256, 512, 256, 256], [567, 521, 155, 242, 512, 512, 256, 256], [786, 537, 229, 223, 768, 512, 256, 256], [53, 772, 159, 244, 0, 768, 256, 256], [295, 777, 172, 239, 256, 768, 256, 256], [568, 774, 158, 240, 512, 768, 256, 256], [782, 769, 231, 254, 768, 768, 256, 256], [57, 1026, 124, 245, 0, 1024, 256, 256], [308, 1031, 147, 244, 256, 1024, 256, 256], [569, 1030, 130, 243, 512, 1024, 256, 256], [786, 1040, 215, 235, 768, 1024, 256, 256], [51, 1286, 157, 245, 0, 1280, 256, 256], [302, 1290, 163, 241, 256, 1280, 256, 256], [560, 1290, 157, 239, 512, 1280, 256, 256], [778, 1300, 241, 231, 768, 1280, 256, 256]]}, "foes": {"width": 1263, "height": 1246, "cols": 4, "rows": 4, "rects": [[90, 128, 149, 117, 0, 0, 316, 312], [383, 99, 174, 150, 316, 0, 316, 312], [687, 138, 168, 103, 632, 0, 315, 312], [989, 99, 205, 145, 947, 0, 316, 312], [97, 437, 149, 87, 0, 312, 316, 311], [379, 395, 194, 153, 316, 312, 316, 311], [699, 431, 156, 111, 632, 312, 315, 311], [998, 396, 180, 162, 947, 312, 316, 311], [92, 689, 142, 153, 0, 623, 316, 311], [396, 668, 158, 176, 316, 623, 316, 311], [686, 674, 163, 169, 632, 623, 315, 311], [1015, 691, 154, 152, 947, 623, 316, 311], [108, 976, 108, 161, 0, 934, 316, 312], [393, 968, 147, 171, 316, 934, 316, 312], [707, 972, 125, 166, 632, 934, 315, 312], [995, 1007, 185, 122, 947, 934, 316, 312]]}, "npcs": {"width": 1774, "height": 887, "cols": 4, "rows": 2, "rects": [[118, 12, 202, 425, 0, 0, 444, 444], [564, 10, 196, 426, 444, 0, 443, 444], [1005, 10, 190, 424, 887, 0, 443, 444], [1404, 8, 242, 428, 1330, 0, 444, 444], [117, 451, 216, 431, 0, 444, 444, 443], [577, 451, 167, 431, 444, 444, 443, 443], [1000, 451, 194, 431, 887, 444, 443, 443], [1369, 514, 374, 357, 1330, 444, 444, 443]]}, "wildlife": {"width": 1254, "height": 1254, "cols": 4, "rows": 4, "rects": [[31, 65, 252, 223, 0, 0, 314, 314], [341, 66, 256, 226, 314, 0, 313, 314], [650, 67, 264, 225, 627, 0, 313, 314], [962, 65, 266, 236, 940, 0, 314, 314], [17, 394, 279, 193, 0, 314, 314, 313], [330, 388, 280, 205, 314, 314, 313, 313], [643, 388, 280, 206, 627, 314, 313, 313], [956, 384, 275, 222, 940, 314, 314, 313], [15, 717, 293, 145, 0, 627, 314, 313], [334, 646, 272, 204, 314, 627, 313, 313], [644, 738, 286, 187, 627, 627, 313, 313], [963, 721, 259, 148, 940, 627, 314, 313], [29, 1014, 247, 210, 0, 940, 314, 314], [336, 998, 254, 223, 314, 940, 313, 314], [644, 989, 260, 235, 627, 940, 313, 314], [951, 968, 285, 256, 940, 940, 314, 314]]}, "effects": {"width": 1263, "height": 1245, "cols": 4, "rows": 4, "rects": [[100, 147, 94, 100, 0, 0, 316, 311], [349, 78, 283, 196, 316, 0, 316, 311], [632, 23, 296, 284, 632, 0, 315, 311], [970, 38, 240, 226, 947, 0, 316, 311], [82, 427, 113, 113, 0, 311, 316, 311], [318, 376, 314, 196, 316, 311, 316, 311], [632, 341, 287, 257, 632, 311, 315, 311], [965, 340, 265, 242, 947, 311, 316, 311], [71, 710, 245, 117, 0, 622, 316, 312], [316, 641, 316, 240, 316, 622, 316, 312], [632, 632, 299, 254, 632, 622, 315, 312], [1030, 641, 181, 293, 947, 622, 316, 312], [17, 938, 272, 263, 0, 934, 316, 311], [322, 935, 278, 256, 316, 934, 316, 311], [654, 939, 250, 241, 632, 934, 315, 311], [961, 934, 253, 263, 947, 934, 316, 311]]}, "rear": {"width": 1024, "height": 1536, "cols": 4, "rows": 6, "rects": [[73, 12, 149, 241, 0, 0, 256, 256], [319, 13, 140, 241, 256, 0, 256, 256], [579, 13, 154, 238, 512, 0, 256, 256], [783, 16, 229, 234, 768, 0, 256, 256], [56, 266, 163, 242, 0, 256, 256, 256], [308, 267, 155, 245, 256, 256, 256, 256], [564, 268, 159, 240, 512, 256, 256, 256], [768, 275, 244, 236, 768, 256, 256, 256], [53, 521, 141, 241, 0, 512, 256, 256], [300, 522, 151, 244, 256, 512, 256, 256], [538, 523, 230, 238, 512, 512, 256, 256], [768, 537, 245, 231, 768, 512, 256, 256], [51, 777, 151, 239, 0, 768, 256, 256], [291, 778, 164, 241, 256, 768, 256, 256], [553, 781, 156, 238, 512, 768, 256, 256], [770, 768, 225, 250, 768, 768, 256, 256], [63, 1029, 146, 243, 0, 1024, 256, 256], [304, 1032, 168, 244, 256, 1024, 256, 256], [561, 1032, 207, 244, 512, 1024, 256, 256], [768, 1037, 233, 237, 768, 1024, 256, 256], [43, 1290, 154, 235, 0, 1280, 256, 256], [287, 1291, 173, 236, 256, 1280, 256, 256], [546, 1292, 222, 236, 512, 1280, 256, 256], [768, 1295, 239, 232, 768, 1280, 256, 256]]}, "hostiles": {"width": 1263, "height": 1246, "cols": 4, "rows": 6, "rects": [[90, 38, 142, 165, 0, 0, 316, 220], [402, 38, 145, 170, 316, 0, 316, 220], [711, 41, 120, 170, 632, 0, 315, 220], [1003, 51, 214, 160, 947, 0, 316, 220], [82, 245, 160, 171, 0, 220, 316, 210], [393, 245, 164, 171, 316, 220, 316, 210], [706, 245, 154, 176, 632, 220, 315, 210], [1001, 229, 196, 191, 947, 220, 316, 210], [79, 439, 171, 184, 0, 430, 316, 199], [395, 443, 161, 183, 316, 430, 316, 199], [698, 443, 154, 183, 632, 430, 315, 199], [980, 445, 219, 181, 947, 430, 316, 199], [83, 650, 163, 170, 0, 629, 316, 204], [395, 649, 161, 170, 316, 629, 316, 204], [723, 653, 135, 168, 632, 629, 315, 204], [1003, 631, 160, 196, 947, 629, 316, 204], [92, 841, 129, 176, 0, 833, 316, 197], [401, 840, 134, 177, 316, 833, 316, 197], [714, 839, 120, 180, 632, 833, 315, 197], [989, 850, 228, 167, 947, 833, 316, 197], [82, 1043, 146, 174, 0, 1030, 316, 216], [392, 1041, 147, 177, 316, 1030, 316, 216], [710, 1045, 139, 173, 632, 1030, 315, 216], [985, 1041, 198, 176, 947, 1030, 316, 216]]}};
ATLAS.frontier={"width":1024,"height":1536,"cols":4,"rows":6,"rects":[[46,7,161,246,0,0,256,256],[304,7,158,246,256,0,256,256],[565,7,145,244,512,0,256,256],[791,15,209,239,768,0,256,256],[43,261,167,251,0,256,256,256],[309,263,153,249,256,256,256,256],[563,262,144,250,512,256,256,256],[802,257,208,255,768,256,256,256],[43,512,172,256,0,512,256,256],[322,512,139,256,256,512,256,256],[568,512,152,256,512,512,256,256],[790,512,226,256,768,512,256,256],[6,768,233,256,0,768,256,256],[263,768,235,256,256,768,256,256],[527,768,241,256,512,768,256,256],[768,768,246,256,768,768,256,256],[7,1024,235,256,0,1024,256,256],[265,1024,235,256,256,1024,256,256],[525,1024,243,256,512,1024,256,256],[768,1024,252,256,768,1024,256,256],[32,1358,183,162,0,1280,256,256],[284,1359,178,162,256,1280,256,256],[547,1357,162,163,512,1280,256,256],[776,1360,230,147,768,1280,256,256]]};
ATLAS.samaira={"width":1265,"height":1243,"cols":4,"rows":4,"rects":[[80,15,151,282,0,0,316,311],[374,14,165,284,316,0,316,311],[692,15,164,282,632,0,317,311],[961,24,278,272,949,0,316,311],[88,318,200,304,0,311,316,311],[373,318,232,304,316,311,316,311],[684,320,212,302,632,311,317,311],[951,327,293,295,949,311,316,311],[51,622,196,310,0,622,316,310],[354,622,208,310,316,622,316,310],[674,622,176,310,632,622,317,310],[959,622,290,310,949,622,316,310],[49,932,202,273,0,932,316,311],[344,932,204,277,316,932,316,311],[676,932,273,277,632,932,317,311],[949,932,296,277,949,932,316,311]]};
ATLAS.sativa={"width":1536,"height":1024,"cols":4,"rows":2,"rects":[[84,13,248,466,0,0,384,512],[465,14,247,458,384,0,384,512],[839,14,313,469,768,0,384,512],[1152,4,338,508,1152,0,384,512],[67,524,248,473,0,512,384,512],[413,526,271,471,384,512,384,512],[788,525,364,472,768,512,384,512],[1152,512,340,486,1152,512,384,512]]};
ATLAS.zagreus={"width":1774,"height":887,"cols":4,"rows":2,"rects":[[75,8,259,413,0,0,444,444],[473,10,286,409,444,0,443,444],[916,10,414,409,887,0,443,444],[1330,18,430,400,1330,0,444,444],[62,453,316,408,0,444,444,443],[478,453,332,408,444,444,443,443],[926,454,404,407,887,444,443,443],[1330,464,430,396,1330,444,444,443]]};
ATLAS.robin={"width":1774,"height":887,"cols":4,"rows":2,"rects":[[61,10,259,422,0,0,444,444],[511,10,292,420,444,0,443,444],[962,10,295,420,887,0,443,444],[1340,24,422,406,1330,0,444,444],[63,451,267,423,0,444,444,443],[498,451,293,423,444,444,443,443],[948,450,382,424,887,444,443,443],[1330,465,432,405,1330,444,444,443]]};
ATLAS.wrathnar={"width":1774,"height":887,"cols":4,"rows":2,"rects":[[56,11,317,418,0,0,444,444],[494,11,323,418,444,0,443,444],[934,10,329,418,887,0,443,444],[1345,57,421,369,1330,0,444,444],[73,453,295,417,0,444,444,443],[519,454,287,419,444,444,443,443],[965,456,308,417,887,444,443,443],[1357,451,377,419,1330,444,444,443]]};
ATLAS.coach={"width":1774,"height":887,"cols":2,"rows":1,"rects":[[229,4,458,880,0,0,887,887],[1118,5,423,878,887,0,887,887]]};
ATLAS.female={"width":1024,"height":1536,"cols":4,"rows":6,"rects":[[53,5,133,243,0,0,256,256],[308,4,139,245,256,0,256,256],[567,5,142,242,512,0,256,256],[788,12,224,233,768,0,256,256],[47,258,154,247,0,256,256,256],[307,260,149,246,256,256,256,256],[561,260,147,247,512,256,256,256],[789,256,219,248,768,256,256,256],[63,517,137,243,0,512,256,256],[309,517,150,240,256,512,256,256],[580,517,135,243,512,512,256,256],[784,538,232,230,768,512,256,256],[52,770,155,246,0,768,256,256],[304,770,166,246,256,768,256,256],[570,771,148,246,512,768,256,256],[788,768,204,249,768,768,256,256],[70,1026,126,247,0,1024,256,256],[319,1027,130,247,256,1024,256,256],[584,1028,121,246,512,1024,256,256],[788,1036,222,241,768,1024,256,256],[61,1286,126,243,0,1280,256,256],[307,1289,138,241,256,1280,256,256],[573,1290,130,239,512,1280,256,256],[787,1285,228,243,768,1280,256,256]]};
ATLAS.femalerear={"width":1024,"height":1536,"cols":4,"rows":6,"rects":[[74,8,137,239,0,0,256,256],[324,8,142,235,256,0,256,256],[588,8,118,239,512,0,256,256],[804,8,207,239,768,0,256,256],[59,263,156,240,0,256,256,256],[310,263,160,241,256,256,256,256],[569,263,152,240,512,256,256,256],[810,263,199,240,768,256,256,256],[59,520,132,240,0,512,256,256],[315,523,131,238,256,512,256,256],[577,522,122,238,512,512,256,256],[789,532,222,236,768,512,256,256],[54,777,157,240,0,768,256,256],[311,781,154,236,256,768,256,256],[567,780,147,237,512,768,256,256],[796,768,186,249,768,768,256,256],[70,1032,125,239,0,1024,256,256],[336,1034,114,240,256,1024,256,256],[590,1033,107,240,512,1024,256,256],[797,1030,211,245,768,1024,256,256],[70,1288,128,239,0,1280,256,256],[325,1289,125,238,256,1280,256,256],[578,1289,126,239,512,1280,256,256],[794,1286,216,241,768,1280,256,256]]};
ATLAS.carlia={"width":1774,"height":887,"cols":4,"rows":2,"rects":[[137,10,196,418,0,0,444,444],[552,11,223,417,444,0,443,444],[1002,11,216,418,887,0,443,444],[1431,9,273,419,1330,0,444,444],[128,449,183,423,0,444,444,443],[572,449,216,423,444,444,443,443],[1018,449,209,423,887,444,443,443],[1424,449,272,423,1330,444,444,443]]};
ATLAS.bruno={"width":1774,"height":887,"cols":4,"rows":2,"rects":[[77,11,253,418,0,0,444,444],[511,12,265,412,444,0,443,444],[953,13,268,414,887,0,443,444],[1340,36,413,392,1330,0,444,444],[95,454,273,421,0,444,444,443],[513,454,296,421,444,444,443,443],[960,454,298,421,887,444,443,443],[1339,483,424,390,1330,444,444,443]]};
ATLAS.fleurdelys={"width":1774,"height":887,"cols":4,"rows":2,"rects":[[74,5,265,420,0,0,444,444],[528,6,254,423,444,0,443,444],[964,5,272,424,887,0,443,444],[1346,18,395,426,1330,0,444,444],[61,451,321,402,0,444,444,443],[516,452,308,409,444,444,443,443],[966,451,302,414,887,444,443,443],[1355,444,408,414,1330,444,444,443]]};
ATLAS.cynthia={"width":1774,"height":887,"cols":4,"rows":2,"rects":[[95,33,249,383,0,0,444,444],[514,32,263,381,444,0,443,444],[960,30,244,384,887,0,443,444],[1350,48,342,366,1330,0,444,444],[135,474,236,381,0,444,444,443],[540,477,219,380,444,444,443,443],[971,477,270,380,887,444,443,443],[1359,485,381,367,1330,444,444,443]]};
ATLAS.anastasia={"width":1774,"height":887,"cols":4,"rows":2,"rects":[[91,6,233,428,0,0,444,444],[516,7,252,426,444,0,443,444],[968,7,252,425,887,0,443,444],[1386,7,302,426,1330,0,444,444],[91,450,225,425,0,444,444,443],[507,450,252,424,444,444,443,443],[955,450,262,424,887,444,443,443],[1380,450,326,425,1330,444,444,443]]};
ATLAS.mawles={"width":1254,"height":1254,"cols":4,"rows":5,"rects":[[7,5,264,240,0,0,282,250],[302,7,255,234,296,0,281,250],[586,9,281,232,579,0,303,250],[889,10,363,233,883,0,371,250],[3,260,279,224,0,251,282,240],[283,266,304,215,283,251,304,240],[587,267,307,214,587,251,307,240],[895,264,356,216,895,251,359,240],[7,496,249,257,0,490,256,263],[260,523,282,230,260,503,282,250],[543,520,307,233,543,503,307,250],[851,523,401,227,851,503,403,250]]};
ATLAS.elise={width:140,height:512,cols:1,rows:1,rects:[[0,0,140,512,0,0,140,512]]};
ATLAS.venom={"width":1536,"height":210,"cols":4,"rows":1,"rects":[[35,29,314,171,0,0,384,210],[413,84,326,116,384,0,384,210],[807,26,306,174,768,0,384,210],[1162,35,364,165,1152,0,384,210]]};
ATLAS.arachnids={"width":1024,"height":512,"cols":4,"rows":2,"rects":[[22,53,211,198,0,0,256,256],[278,54,212,197,256,0,256,256],[538,51,203,200,512,0,256,256],[787,51,217,200,768,0,256,256],[21,277,214,230,0,256,256,256],[274,274,219,233,256,256,256,256],[531,273,217,234,512,256,256,256],[779,281,234,226,768,256,256,256]]};
ATLAS.tomb={"width":1024,"height":512,"cols":4,"rows":2,"rects":[[42,28,171,222,0,0,256,256],[306,26,155,224,256,0,256,256],[563,26,153,224,512,0,256,256],[799,29,193,221,768,0,256,256],[27,262,202,244,0,256,256,256],[323,293,121,213,256,256,256,256],[578,270,124,236,512,256,256,256],[806,350,180,156,768,256,256,256]]};
ATLAS.beastvale={width:960,height:320,cols:3,rows:1,rects:[
 [4,66,312,224,0,0,320,320],[320,2,320,317,320,0,320,320],[648,2,311,305,640,0,320,320]
]};
const VALE_ART=['mutantCrab','stormRaptor','greatScorpion'];
ATLAS.envoy={width:289,height:360,cols:1,rows:1,rects:[[0,0,289,360,0,0,289,360]]};
const TOMB_ACTORS=['tombDigger','tombMage','tombBrawler','tombThief','tattankhamun','tombMummy','isaac','tombChest'];
const tombActorIndex=id=>TOMB_ACTORS.indexOf(id==='isaac-tomb'?'isaac':id);
const MAWLES_FOES=['flowerchomper','silverlion','monkey'];
const CAVE_PORTRAITS=['venomCobra','caveApe','venomSpider','venomScorpion'];
const REUSED_FOE_ART={caveApe:'monkey',caveBear:'bearCub',shadowLeopard:'leopard',blackWolf:'wolf',littleScorpion:'venomScorpion'};
const VALE_TINTS={shadowLeopard:'grayscale(.92) brightness(.72) contrast(1.12)',blackWolf:'grayscale(.9) brightness(.7) contrast(1.08)'};
const FLYING_FOES=['bat','racule','stormRaptor'];
const CAVE_APE_FILTER='grayscale(1) brightness(.76) contrast(1.14)';
// Portrait cells run left to right, with four portraits per row.
const FOE_PORTRAITS=[
 'wolf','bandit','archer','shaman',
 'alpha','bat','crocodile','lumberjack',
 'darktree','krokk','bird','poisonSoldier',
 'darkSorcerer','racule','frontierThief','frontierInfantry',
 'frontierArcher','leopard','bearCub','greatBear'
];
const NPC_PORTRAITS=[
 'cedric','anderson','harrington','arch','von','remy',
 'mickey','ulricht','coach-solgaard','ivan','coach-frontier','alaric',
 'elise','garrick','oren','lukas','simon'
];
ATLAS.arragona={width:1280,height:640,cols:4,rows:2,rects:[
 [100,0,150,319],[408,0,149,319],[734,0,139,319],[1052,0,129,320],
 [108,320,137,320],[416,345,124,295],[735,320,124,320]
].map(rect=>[...rect,...rect])};
const ARRAGONA_NPCS=['yonnes','mustafa','tommo','petersen','hannah','kit','regan'];
const CLASS_ROWS=['Fighter','Paladin','Rogue','Ranger','Warlock','Wizard'];
const NPC_INDEX={harrington:0,arch:1,'von-schwarzer':2,cedric:3,remy:4,mickey:5,ulricht:6,ivan:7};
const FOE_INDEX={wolf:0,alpha:1,crocodile:2,krokk:3,bat:4,racule:5,bird:6,darktree:7,guard:8,bandit:8,archer:9,mage:10,shaman:10,lumberjack:11,poisonSoldier:12,infected:12,darkSorcerer:13};
const clamp=n=>Math.max(0,Math.min(1,n)),TAU=Math.PI*2;
const reduced=()=>!!root.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
function identity(unit={}){if(unit.companionId==='anastasia'||unit.classId==='Cynthia')return {sheet:'anastasia',index:unit.fxRear?4:0,frames:4};if(unit.companionId==='cynthia'||unit.classId==='Cynthia')return {sheet:'cynthia',index:unit.fxRear?4:0,frames:4};if(unit.companionId==='fleurdelys'||unit.classId==='Fleurdelys')return {sheet:'fleurdelys',index:unit.fxRear?4:0,frames:4};if(unit.companionId==='bruno'||unit.classId==='Bruno')return {sheet:'bruno',index:unit.fxRear?4:0,frames:4};
 if(unit.companionId==='carlia'||unit.classId==='Carlia')return {sheet:'carlia',index:unit.fxRear?4:0,frames:4};
 if(unit.companionId==='wrathnar'||unit.classId==='Wrathnar')return {sheet:'wrathnar',index:unit.fxRear?4:0,frames:4};
 if(unit.companionId==='robin'||unit.classId==='Robin')return {sheet:'robin',index:unit.fxRear?4:0,frames:4};
 if(unit.companionId==='zagreus'||unit.classId==='Zagreus')return {sheet:'zagreus',index:unit.fxRear?4:0,frames:4};
 if(unit.companionId==='sativa'||unit.classId==='Sativa')return {sheet:'sativa',index:unit.fxRear?4:0,frames:4};
 if(unit.companionId==='samaira'||unit.classId==='Samaira')return {sheet:'samaira',index:unit.fxRear?4:0,frames:4};if(unit.species==='soulHound')return {sheet:'samaira',index:unit.fxRear?12:8,frames:4};
 if(unit.classId&&CLASS_ROWS.includes(unit.classId))return {sheet:unit.gender==='female'?(unit.fxRear?'femalerear':'female'):(unit.fxRear?'rear':'heroes'),index:CLASS_ROWS.indexOf(unit.classId)*4,frames:4};
 const id=unit.foeType||unit.species||unit.archetype||unit.id;
 const valeIndex=VALE_ART.indexOf(id);
 if(valeIndex>=0)return {sheet:'beastvale',index:valeIndex,frames:1};
 const tombIndex=tombActorIndex(id);
 if(tombIndex>=0)return {sheet:'tomb',index:tombIndex,frames:1};
 if(unit.kind==='npc'||unit.npc===true){
  if(unit.envoy)return {sheet:'envoy',index:0,frames:1,fixed:true};
  const arragonaIndex=ARRAGONA_NPCS.indexOf(unit.id);
  if(arragonaIndex>=0)return {sheet:'arragona',index:arragonaIndex,frames:1,fixed:true};
  if(unit.id==='elise')return {sheet:'elise',index:0,frames:1};
  if(unit.actorClass&&CLASS_ROWS.includes(unit.actorClass))return {sheet:'heroes',index:CLASS_ROWS.indexOf(unit.actorClass)*4,frames:4};if(unit.id==='oren')return {sheet:'npcs',index:6,frames:1};if(unit.id==='coach-solgaard'||unit.id==='coach-frontier'||unit.id==='coach-arragona')return {sheet:'coach',index:unit.id==='coach-frontier'?1:0,frames:1};if(unit.id==='anderson')return {sheet:'foes',index:14,frames:1};if(unit.id==='ivan'&&!unit.wounded)return {sheet:'heroes',index:4,frames:4};const key=unit.id==='von'?'von-schwarzer':unit.id;return {sheet:'npcs',index:NPC_INDEX[key]??2,frames:1};
 }
 if(id==='venomCobra')return {sheet:'venom',index:0,frames:4};
 if(id==='venomSpider'||id==='venomScorpion'||id==='littleScorpion')return {sheet:'arachnids',index:id==='venomSpider'?0:4,frames:4};
 const artId=REUSED_FOE_ART[id]||id,mawles=MAWLES_FOES.indexOf(artId);
 if(mawles>=0)return {sheet:'mawles',index:mawles*4,frames:4,...(id==='caveApe'?{filter:CAVE_APE_FILTER}:{})};
 const frontier=['frontierThief','frontierInfantry','frontierArcher','leopard','greatBear','bearCub'].indexOf(artId);if(frontier>=0)return {sheet:'frontier',index:frontier*4,frames:4,...(VALE_TINTS[id]?{filter:VALE_TINTS[id]}:{})};
 const human={bandit:0,guard:0,archer:1,shaman:2,mage:2,lumberjack:3,poisonSoldier:4,infected:4,darkSorcerer:5}[id];if(human!==undefined)return {sheet:'hostiles',index:human*4,frames:4};
 const animal=['wolf','crocodile','bat','bird'].indexOf(artId);
 if(animal>=0&&unit.rank!=='miniboss')return {sheet:'wildlife',index:animal*4,frames:4,...(VALE_TINTS[id]?{filter:VALE_TINTS[id]}:{})};
 return {sheet:'foes',index:FOE_INDEX[id]??(unit.archetype==='mage'?10:unit.archetype==='archer'?9:8),frames:1};
}
function heightFor(unit={}){const id=unit.foeType||unit.species||unit.archetype;if(id==='soulHound')return 1.4;if(unit.classId||unit.kind==='npc')return unit.id==='ivan'&&unit.wounded?.68:({kit:.71,regan:.78,mustafa:1.11})[unit.id]||1;return ({shadowLeopard:.7,blackWolf:.69,mutantCrab:.96,stormRaptor:1.14,greatScorpion:1.57,littleScorpion:.77,tattankhamun:1.31,tombMummy:.85,tombBrawler:1.05,flowerchomper:1.03,silverlion:.85,monkey:.94,caveApe:.96,caveBear:.9,venomCobra:.92,venomSpider:.9,venomScorpion:1.09,leopard:.68,greatBear:1.55,bearCub:.6,wolf:.65,alpha:1.04,crocodile:.59,krokk:1.05,bat:.75,racule:1.18,bird:.67,darktree:1.22})[id]||1;}
// Pure presentation state: combat values and RNG are never changed by the renderer.
function motion(unit={},now=0){
 const still=reduced(),cast=unit.fxCast,elapsed=cast?now-cast.start:-1,castActive=!!cast&&elapsed>=0&&elapsed<cast.duration,hit=Number.isFinite(unit.hit)?now-unit.hit:Infinity,dodge=Number.isFinite(unit.fxDodge)?now-unit.fxDodge:Infinity;
 const frozen=!!(unit.statuses?.freeze||unit.statuses?.stun),walking=!!unit.walk&&!frozen&&!still,phase=still?0:(unit.fxStride||unit.walk||0),step=walking?Math.sin(phase*TAU):0;
 let frame=walking?[0,1,0,2][Math.floor(((phase%1+1)%1)*4)]:0,lean=0,offset=0,lift=0,state=walking?'walk':'idle';
 if(castActive&&!frozen){const release=cast.release??cast.duration*.3,flight=cast.flight??cast.duration*.5;state=elapsed<release?'windup':elapsed<release+flight?'attack':'recover';frame=state==='windup'?0:3;if(!still){const p=state==='windup'?elapsed/Math.max(1,release):state==='attack'?clamp((elapsed-release)/Math.max(1,flight)):1-clamp((elapsed-release-flight)/Math.max(1,cast.duration-release-flight));lean=state==='windup'?-.035*Math.sin(p*Math.PI/2):.055*Math.sin(p*Math.PI);offset=state==='windup'?-2*p:4*Math.sin(p*Math.PI);}}
 if(hit>=0&&hit<240&&!castActive){state='hit';if(!still){lean=-.07*Math.sin(hit/240*Math.PI);offset=-3*Math.sin(hit/240*Math.PI);}}
 if(dodge>=0&&dodge<280){state='dodge';if(!still){lean=-.1*Math.sin(dodge/280*Math.PI);offset=-8*Math.sin(dodge/280*Math.PI);}}
 if(unit.hp<=0){state='down';frame=0;lean=still?-.9:-1.1*clamp(hit/380);offset=0;}
 if(frozen&&unit.hp>0){frame=0;lean=0;offset=0;state='frozen';}
 if(!still&&state==='idle')lift=Math.sin(now/650+(unit.x||0))*.35;
 lift-=unit.fxLeapHeight||0;return {state,frame,lean,offset,lift,step,facing:Number.isFinite(unit.fxFacing)?(unit.fxFacing<0?-1:1):unit.team==='enemy'?-1:1,still,flash:hit>=0&&hit<100};
}
function texture(sheet){const im=root.document?.getElementById('actor-texture-'+sheet);return im?.complete&&im.naturalWidth>0?im:null;}
function crop(def,frame=0){const sheet=ATLAS[def.sheet],index=def.index+(def.frames>1?Math.min(3,frame):0),r=sheet.rects[index];return {sheet,r,index};}
function shadow(g,x,y,width,height,alpha=.55){g.save();g.globalAlpha*=alpha;g.fillStyle='#071211';g.beginPath();g.ellipse(x,y,width,height,0,0,TAU);g.fill();g.restore();}
function groundMetrics(unit={},height=80){const id=unit.foeType||unit.species,wide=['wolf','alpha','crocodile','krokk','leopard','greatBear','bearCub','caveBear','venomCobra','venomSpider','venomScorpion','soulHound','silverlion','mutantCrab','greatScorpion','littleScorpion','shadowLeopard','blackWolf'].includes(id),flying=FLYING_FOES.includes(id);return {rx:height*(wide?.48:flying?.38:.27),ry:height*(wide?.17:.13),contact:height*(wide?.32:.16),opacity:flying?.18:unit.hp<=0?.18:.4,cast:height*(flying?.2:.42),flying};}
function softOval(g,x,y,rx,ry,alpha){g.save();g.translate(x,y);g.scale(1,ry/rx);const grad=g.createRadialGradient(0,0,0,0,0,rx);if(grad?.addColorStop){grad.addColorStop(0,`rgba(3,10,10,${alpha})`);grad.addColorStop(.5,`rgba(3,10,10,${alpha*.7})`);grad.addColorStop(1,'rgba(3,10,10,0)');g.fillStyle=grad;}else g.fillStyle='#07121144';g.beginPath();g.arc(0,0,rx,0,TAU);g.fill();g.restore();}
function actorShadow(g,unit,x,y,height){const m=groundMetrics(unit,height);softOval(g,x+m.cast*.42,y+m.cast*.2,m.rx+m.cast*.25,m.ry+m.cast*.18,m.opacity*.58);softOval(g,x,y+height*.025,m.contact,m.contact*.35,m.opacity);}
function indicator(g,unit,x,y,height,now=0,{selected=true,preview=false}={}){const m=groundMetrics(unit,height),rx=m.rx+height*.04,ry=m.ry+height*.025,color=preview?'#ffb382':'#f6d581',t=reduced()?0:now/2200;g.save();g.lineWidth=height*.022;g.strokeStyle=color;g.shadowColor=color;g.shadowBlur=height*.08;g.globalAlpha=.85;g.beginPath();g.ellipse(x,y+height*.035,rx,ry,0,0,TAU);g.stroke();g.shadowBlur=0;g.globalAlpha=.28;g.lineWidth=height*.045;g.beginPath();g.ellipse(x,y+height*.035,rx+height*.025,ry+height*.013,0,0,TAU);g.stroke();if(selected){g.globalAlpha=.92;g.lineWidth=height*.026;for(let i=0;i<4;i++){const a=i*TAU/4+t*.18;g.beginPath();g.ellipse(x,y+height*.035,rx+height*.055,ry+height*.035,0,a,a+.2);g.stroke();}}g.restore();}

function spriteLayout(unit,x,y,height,now=0){
 const def=identity(unit),im=texture(def.sheet);
 const m=motion(unit,now);if(['bat','racule'].includes(unit.foeType||unit.species)&&m.state==='idle'&&!m.still&&def.frames>1)m.frame=[0,1,0,2][Math.floor(now/135)%4];if(unit.companionId==='samaira'&&unit.fxRanged&&m.frame===3){def.index=4;}const {sheet,r}=crop(def,m.frame),[sx,sy,sw,sh,tx,ty,tw,th]=r;
 const base=sheet.rects.slice(def.index,def.index+def.frames),baseline=Math.max(...base.map(v=>v[1]-v[5]+v[3])),bodyHeight=Math.max(...base.map(v=>v[3])),scale=height/bodyHeight;
 const flying=FLYING_FOES.includes(unit.foeType||unit.species),flap=flying&&!m.still&&!['down','frozen'].includes(m.state)?Math.sin(now/135):0;
 return {def,im,m,sheet,r,scale,baseline,flap,flying,dx:(sx-tx-tw/2)*scale,dy:(sy-ty-baseline)*scale,dw:sw*scale,dh:sh*scale};
}
const alphaCache=new WeakMap();
const recoloredSprites=new WeakMap();
function recoloredSprite(def,im){
 const cached=recoloredSprites.get(im);
 if(cached)return cached;
 const frames=ATLAS[def.sheet].rects.slice(def.index,def.index+def.frames);
 const top=Math.min(...frames.map(r=>r[1]));
 const bottom=Math.max(...frames.map(r=>r[1]+r[3]));
 const canvas=root.document.createElement('canvas');
 canvas.width=im.naturalWidth;canvas.height=bottom-top;
 const context=canvas.getContext('2d');
 context.filter=def.filter;
 context.drawImage(im,0,top,canvas.width,canvas.height,0,0,canvas.width,canvas.height);
 const sprite={canvas,top};
 recoloredSprites.set(im,sprite);
 return sprite;
}
function spriteAlpha(im){let data=alphaCache.get(im);if(data)return data;try{const canvas=root.document.createElement('canvas');canvas.width=im.naturalWidth;canvas.height=im.naturalHeight;const g=canvas.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0);data={width:canvas.width,pixels:g.getImageData(0,0,canvas.width,canvas.height).data};alphaCache.set(im,data);return data;}catch{return null;}}
// Invert the exact rendered pose; alpha sampling excludes names, HP bars, shadows and empty atlas pixels.
function hitTest(unit,px,py,x,y,height,now=0){
 const f=spriteLayout(unit,x,y,height,now),{m,r,scale,flying,flap,dx,dy,dw,dh}=f;
 let u=(px-x-m.offset*height/80)*m.facing,v=py-y-m.lift*height/80+(flying?height*(.12+.025*flap):0);
 const c=Math.cos(m.lean),s=Math.sin(m.lean),lx=u*c+v*s,ly=(-u*s+v*c)/(m.state==='down'?.55:1),sy=(ly-dy)/scale;
 if(sy<0||sy>=r[3])return false;
 const strip=Math.min(7,Math.floor(sy/r[3]*8)),weight=Math.sin(strip/8*Math.PI),sway=f.def.frames===1&&!f.def.fixed&&!m.still&&m.state!=='down'?(m.state==='walk'?m.step*1.2:Math.sin(now/850+(unit.x||0))*.35)*height/80*weight:0,sx=(lx-dx-sway)/scale;
 if(sx<0||sx>=r[2])return false;
 const alpha=f.im&&spriteAlpha(f.im);return alpha?alpha.pixels[(Math.floor(r[1]+sy)*alpha.width+Math.floor(r[0]+sx))*4+3]>=32:true;
}
function draw(g,unit,x,y,height,now=0,{collapse=null}={}){
 const f=spriteLayout(unit,x,y,height,now),{def,im,m,r,scale,flap,flying,dx,dy,dw,dh}=f;if(!im)return false;
 const [sx,atlasY,sw,sh]=r,recolored=def.filter?recoloredSprite(def,im):null;
 const source=recolored?.canvas||im,sy=atlasY-(recolored?.top||0);
 actorShadow(g,unit,x,y,height);
 if(m.state==='walk'&&!m.still){g.save();g.globalAlpha*=.11;const dustX=x-m.facing*height*.1;g.fillStyle='#c3b597';g.beginPath();g.ellipse(dustX,y+1,height*.15*(1+Math.abs(m.step)),height*.04,0,0,TAU);g.fill();g.restore();}
 g.save();
 const lift=flying?height*(.12+.025*flap)*(1-(collapse??0)):0;
 g.translate(x+m.offset*height/80,y+m.lift*height/80-lift);g.scale(m.facing,1);
 if(collapse!==null){
  g.globalAlpha*=1-.22*collapse;
  g.scale(1,1-.58*collapse);
  g.rotate(-.65*collapse);
 }else{
  g.rotate(m.lean);
  if(m.state==='down'){g.globalAlpha*=.33;g.scale(1,.55);}
 }
 const effect=m.state==='down'?'':m.flash?'brightness(1.65) saturate(.65)':unit.statuses?.freeze?'brightness(1.15) saturate(.5)':'';
 if(effect)g.filter=effect;
 g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
 // Subtle torso deformation preserves planted feet, while the authored poses carry the stride.
 if(def.frames===1&&!def.fixed&&!m.still&&m.state!=='down'){
  const strips=8;for(let i=0;i<strips;i++){const top=Math.floor(sh*i/strips),bottom=Math.floor(sh*(i+1)/strips),weight=Math.sin(i/strips*Math.PI),sway=(m.state==='walk'?m.step*1.2:Math.sin(now/850+(unit.x||0))*.35)*height/80*weight;g.drawImage(source,sx,sy+top,sw,bottom-top,dx+sway,dy+top*scale,dw,(bottom-top)*scale+.15*height/80);}
 }else g.drawImage(source,sx,sy,sw,sh,dx,dy,dw,dh);
 g.restore();return true;
}
function portraitHTML(unit={}){const row=CLASS_ROWS.indexOf(unit.classId);if(row<0)return '';const gender=unit.gender==='female'?'female':'male',index=row+(gender==='female'?6:0);return `<span class="actor-art actor-portrait class-portrait" data-actor-sheet="portraits" data-actor-id="${unit.classId}" data-portrait-gender="${gender}" data-portrait-index="${index}" aria-hidden="true" style="--portrait-x:${index%3*50}%;--portrait-y:${Math.floor(index/3)*100/3}%"></span>`;}
function html(unit={},full=false){
 if(!full){
  if(unit.envoy)return '<span class="actor-art actor-portrait npc-portrait envoy-portrait" data-actor-sheet="envoyportrait" data-actor-id="signature-envoy" aria-hidden="true"></span>';
  const arragonaIndex=ARRAGONA_NPCS.indexOf(unit.id);
  if(arragonaIndex>=0)return `<span class="actor-art actor-portrait npc-portrait arragona-portrait" data-actor-id="${unit.id}" aria-hidden="true" style="background-position:${arragonaIndex%4*100/3}% ${Math.floor(arragonaIndex/4)*100}%"></span>`;
  const npcIndex=NPC_PORTRAITS.indexOf(unit.id==='coach-arragona'?'coach-solgaard':unit.id);
  if(npcIndex>=0)return `<span class="actor-art actor-portrait npc-portrait" data-actor-sheet="npc-portraits" data-actor-id="${unit.id}" aria-hidden="true" style="background-position:${npcIndex%3*50}% ${Math.floor(npcIndex/3)*20}%"></span>`;
  if(CLASS_ROWS.includes(unit.classId)&&['male','female'].includes(unit.gender))return portraitHTML(unit);
  const foeType=unit.foeType||unit.species;
  const portraitId=foeType||unit.id,tombIndex=tombActorIndex(portraitId);
  if(tombIndex>=0&&portraitId!=='tombChest')return `<span class="actor-art actor-portrait tomb-portrait" data-actor-sheet="tomb-portraits" data-actor-id="${portraitId}" aria-hidden="true" style="background-position:${tombIndex%4*100/3}% ${Math.floor(tombIndex/4)*100}%"></span>`;
  const valePortrait=VALE_ART.indexOf(portraitId);
  if(valePortrait>=0)return `<span class="actor-art actor-portrait vale-portrait" data-actor-sheet="valeportraits" data-actor-id="${portraitId}" aria-hidden="true" style="background-position:${valePortrait*50}% 50%"></span>`;
  const caveIndex=CAVE_PORTRAITS.indexOf(foeType==='littleScorpion'?'venomScorpion':foeType);
  if(caveIndex>=0)return `<span class="actor-art actor-portrait cave-portrait" data-actor-sheet="cave-portraits" data-actor-id="${foeType}" aria-hidden="true" style="background-position:${caveIndex%2*100}% ${Math.floor(caveIndex/2)*100}%"></span>`;
  const artId=REUSED_FOE_ART[foeType]||foeType,column=MAWLES_FOES.indexOf(artId);
  if(column>=0)return `<span class="actor-art actor-portrait art-mawles mawles-portrait" data-actor-sheet="mawles-portraits" data-actor-id="${foeType}" aria-hidden="true" style="background-position:${column*100/3}% 0%"></span>`;
  const index=FOE_PORTRAITS.indexOf(artId);
  if(index>=0)return `<span class="actor-art actor-portrait foe-portrait" data-actor-sheet="foe-portraits" data-actor-id="${foeType}" aria-hidden="true" style="background-position:${index%4*100/3}% ${Math.floor(index/4)*25}%"></span>`;
 }
 const def=identity({...unit,fxRear:false}),{sheet,r}=crop(def);let [x,y,w,h]=r;if(!full){const id=unit.foeType||unit.species,wide=['wolf','alpha','crocodile','krokk','leopard','greatBear','bearCub','soulHound'].includes(id),flying=['bat','racule'].includes(id);if(wide||flying||id==='bird'||id==='darktree'){const size=Math.min(w,h*(wide?.65:.62)),center=x+w*(wide?.76:id==='bird'?.72:.5);x=Math.max(r[0],Math.min(r[0]+r[2]-size,center-size/2));w=size;y+=h*(id==='alpha'?.12:wide?.3:flying?.28:id==='bird'?.05:.25);h*=wide?.65:.6;}else{const center=x+w*.48;w=Math.min(w,h*.52);x=center-w/2;h*=.41;y+=r[3]*.015;}}
 const position=(start,total,size)=>total===size?0:start/(total-size)*100;
 return `<span class="actor-art ${full?'actor-full':'actor-portrait'}" data-actor-sheet="${def.sheet}" data-actor-id="${unit.classId||unit.foeType||unit.species||unit.id||'guard'}" aria-hidden="true" style="background-size:${sheet.width/w*100}% ${sheet.height/h*100}%;background-position:${position(x,sheet.width,w)}% ${position(y,sheet.height,h)}%;--actor-ratio:${w/h}"></span>`;
}
function fxTexture(g,index,x,y,size,alpha=1,angle=0){const im=texture('effects');if(!im)return false;const sheet=ATLAS.effects,r=sheet.rects[Math.max(0,Math.min(15,index))];g.save();g.translate(x,y);g.rotate(angle);g.globalAlpha*=clamp(alpha);g.drawImage(im,r[0],r[1],r[2],r[3],-size/2,-size/2,size,size);g.restore();return true;}
root.RemnantActors={ATLAS,CLASS_ROWS,NPC_INDEX,FOE_INDEX,identity,heightFor,motion,groundMetrics,actorShadow,indicator,hitTest,draw,html,portraitHTML,texture,fxTexture,reduced};
})(globalThis);

;
/* world-art.js */
(function(root){
'use strict';
const ATLAS={"props": {"width": 1274, "height": 1235, "rects": [[11, 36, 302, 265], [367, 86, 236, 193], [700, 9, 200, 300], [1054, 42, 140, 250], [9, 330, 302, 276], [370, 323, 215, 284], [673, 309, 250, 279], [980, 392, 279, 190], [29, 644, 271, 264], [355, 637, 256, 271], [677, 684, 221, 194], [994, 696, 236, 181], [18, 957, 265, 249], [382, 934, 190, 274], [665, 1023, 258, 144], [974, 959, 286, 234]]}, "resources": {"width": 1774, "height": 887, "rects": [[245, 43, 448, 386], [1121, 63, 408, 362], [227, 488, 463, 370], [1112, 522, 450, 326]]}, "ground": {"width": 1254, "height": 1254, "rects": [[0, 0, 627, 627], [627, 0, 627, 627], [0, 627, 627, 627], [627, 627, 627, 627]]}};
ATLAS.frontier={"width":1448,"height":1086,"cols":4,"rows":3,"rects":[[13,37,340,315],[372,26,345,326],[757,11,292,343],[1099,15,336,332],[7,387,352,314],[373,405,338,290],[755,433,298,257],[1090,380,349,333],[5,764,350,299],[378,768,331,282],[732,779,346,274],[1095,757,347,297]]};
ATLAS.mawles={width:1254,height:1254,rects:[[0, 752, 1254, 502]]};
ATLAS.ridge={"width":1774,"height":887,"rects":[[8,84,873,258],[897,150,869,188],[8,562,874,199],[880,453,883,384]]};
ATLAS.cave={width:512,height:512,rects:[[0,0,512,512]]};
ATLAS.cavewalls={"width":576,"height":576,"rects":[[4,78,280,131],[292,74,280,139],[60,292,167,280],[348,292,168,280]]};
ATLAS.caveprops={"width":576,"height":576,"rects":[[4,26,280,235],[292,27,280,234],[4,304,280,256],[292,300,280,264]]};
const TAU=Math.PI*2,GROUND={solgaard:0,ruins:0,irrowa:1,clearing:1,brook:1,taxorr:2,swamp:2,bolspock:3,war:3,frontier:3,mawles:1},RESOURCE={wood:0,stone:1,copper:2,sandal:3};
const tiles=new Map(),patterns=new WeakMap();
const reduced=()=>!!root.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
function image(key){const im=root.document?.getElementById('world-texture-'+key);return im?.complete&&im.naturalWidth>0?im:null;}
function ready(){return !!(image('ground')&&image('props')&&image('resources'));}
function bitmap(key,index,g,x,y,w,h,alpha=1){const im=image(key),r=ATLAS[key]?.rects[index];if(!im||!r)return false;g.save();g.globalAlpha*=alpha;g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(im,...r,x,y,w,h);g.restore();return true;}
function tile(index){if(tiles.has(index))return tiles.get(index);const im=image('ground');if(!im)return null;const c=root.document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d'),r=ATLAS.ground.rects[index];for(let row=0;row<2;row++)for(let col=0;col<2;col++){g.save();g.translate(col?512:0,row?512:0);g.scale(col?-1:1,row?-1:1);g.drawImage(im,...r,0,0,256,256);g.restore();}tiles.set(index,c);return c;}
function terrain(g,theme,bounds,S=1,alpha=.92){if(theme==='cave'||theme==='mawles-cave'||theme==='mawles-cave-depths')return caveTexture(g,bounds,S,alpha);const index=GROUND[theme]??1,t=tile(index);if(!t)return false;let byTheme=patterns.get(g);if(!byTheme){byTheme=new Map();patterns.set(g,byTheme);}let pat=byTheme.get(index);if(!pat){pat=g.createPattern(t,'repeat');if(pat)byTheme.set(index,pat);}if(!pat)return false;const size=8*S;g.save();g.globalAlpha*=alpha;g.scale(size/512,size/512);g.fillStyle=pat;g.fillRect(bounds.x*512/size,bounds.y*512/size,bounds.w*512/size,bounds.h*512/size);g.restore();if(theme==='mawles'){g.save();g.fillStyle='#b7dc7959';g.fillRect(bounds.x,bounds.y,bounds.w,bounds.h);g.restore();}return true;}
function shade(g,x,y,rx,ry,alpha=.28){g.save();g.translate(x,y);g.scale(1,ry/rx);const grad=g.createRadialGradient(0,0,0,0,0,rx);if(grad?.addColorStop){grad.addColorStop(0,`rgba(4,12,11,${alpha})`);grad.addColorStop(.6,`rgba(4,12,11,${alpha*.6})`);grad.addColorStop(1,'#040c0b00');g.fillStyle=grad;}else g.fillStyle='#08130c55';g.beginPath();g.arc(0,0,rx,0,TAU);g.fill();g.restore();}
function caveTexture(g,{x,y,w,h},S,alpha){
 const source=image('cave');
 if(!source)return false;
 const key='cave';
 let cache=patterns.get(g);
 if(!cache){cache=new Map();patterns.set(g,cache);}
 let pattern=cache.get(key);
 if(!pattern){pattern=g.createPattern(source,'repeat');if(pattern)cache.set(key,pattern);}
 if(!pattern)return false;
 const unit=7*S/source.naturalWidth;
 g.save();g.globalAlpha*=alpha;g.scale(unit,unit);g.fillStyle=pattern;
 g.fillRect(x/unit,y/unit,w/unit,h/unit);g.restore();
 return true;
}
function cavePool(g,p,S){
 if(bitmap('caveprops',Math.floor(p.x+p.y)%2,g,p.x*S,p.y*S,p.w*S,p.h*S))return;
 const x=(p.x+p.w/2)*S,y=(p.y+p.h/2)*S,rx=p.w*S/2,ry=p.h*S/2;
 const water=g.createLinearGradient(x,y-ry,x,y+ry);
 water.addColorStop(0,'#193d49');water.addColorStop(.6,'#205766');water.addColorStop(1,'#31808a');
 g.save();g.beginPath();g.ellipse(x,y,rx,ry,0,0,TAU);g.fillStyle=water;g.fill();
 g.lineWidth=.10*S;g.strokeStyle='#45787c';g.stroke();
 g.clip();g.strokeStyle='#9aebe738';g.lineWidth=.022*S;
 for(let i=0;i<5;i++){
  const shift=Math.sin(p.x*1.31+i*2.78)*rx*.32,width=rx*(.26+i*.12),dy=ry*(i-2)*.29;
  g.beginPath();g.moveTo(x+shift-width,y+dy);g.quadraticCurveTo(x+shift,y+dy-ry*.19,x+shift+width,y+dy-ry*.06);g.stroke();
 }
 g.restore();
}
function caveGround(g,bounds,pools,S=1,deep=false){
 g.fillStyle=deep?'#3f3e55':'#335454';g.fillRect(bounds.x,bounds.y,bounds.w,bounds.h);
 const textured=caveTexture(g,bounds,S,.84);
 const {x,y,w,h}=bounds,light=g.createLinearGradient(x,y,x+w,y+h);
 light.addColorStop(0,deep?'#151432a0':'#0b172c70');light.addColorStop(.48,deep?'#49386e91':'#133b3918');light.addColorStop(1,deep?'#241834ad':'#070c2163');
 g.fillStyle=light;g.fillRect(x,y,w,h);
 for(const pool of pools)cavePool(g,pool,S);
 return textured;
}
function caveReady(){return !!(image('cave')&&image('cavewalls')&&image('caveprops')&&image('props'));}
function tombStone(g,w,h,S){
 g.fillStyle='#594d40';g.fillRect(0,0,w,h);
 terrain(g,'solgaard',{x:0,y:0,w,h},S,.73);
 g.fillStyle='#85624162';g.fillRect(0,0,w,h);
 g.strokeStyle='#30292388';g.lineWidth=.032*S;
 g.beginPath();
 for(let y=0,row=0;y<h/S;y+=.93,row++){
  g.moveTo(0,y*S);g.lineTo(w,y*S);
  for(let x=(row%2)*.75;x<w/S;x+=1.5){g.moveTo(x*S,y*S);g.lineTo(x*S,(y+.93)*S);}
 }
 g.stroke();
}
function tombGround(g,zone,S=1){
 const world=root.RemnantWorld,{width,height}=world.dimensions(zone),w=width*S,h=height*S;
 g.fillStyle='#19191f';g.fillRect(0,0,w,h);
 terrain(g,'cave',{x:0,y:0,w,h},S,.28);
 const edge=(y,side)=>{const {x,halfWidth}=world.tombCrossSection(y);return (x+side*halfWidth)*S;};
 g.save();g.beginPath();g.moveTo(edge(1,-1),S);
 for(let i=1;i<=height;i+=.25)g.lineTo(edge(i,-1),i*S);
 for(let i=height;i>=1;i-=.25)g.lineTo(edge(i,1),i*S);
 g.closePath();g.clip();tombStone(g,w,h,S);g.restore();
 for(const side of [-1,1]){
  g.beginPath();g.moveTo(edge(1,side),S);
  for(let y=1;y<=height;y+=.25)g.lineTo(edge(y,side),y*S);
  g.lineWidth=.64*S;g.strokeStyle='#312b28';g.stroke();
  g.lineWidth=.17*S;g.strokeStyle='#a08761';g.stroke();
  for(let y=1.2;y<height;y+=1.15){
   const x=edge(y,side),shift=Math.sin(y*11.7+side)*.15;
   g.strokeStyle='#b79e712e';g.lineWidth=.065*S;g.beginPath();g.moveTo(x,y*S);g.lineTo(x+(.65+shift)*S*side,(y-.35+shift)*S);g.stroke();
  }
 }
 for(const [i,y] of [4.3,13.8,21.1,29.4,37.8,45.6,53.5,60.3].entries()){
  const {x,halfWidth}=world.tombCrossSection(y);
  for(const side of [-1,1]){
   const bx=(x+side*(halfWidth-.45))*S,by=y*S;
   const glow=g.createRadialGradient(bx,by,0,bx,by,2.3*S);
   glow.addColorStop(0,i%2?'#dcaf5959':'#80c8ac4a');glow.addColorStop(1,'#3b332800');
   g.fillStyle=glow;g.fillRect(bx-2.3*S,by-2.3*S,4.6*S,4.6*S);
   shade(g,bx,by,.43*S,.24*S,.62);g.fillStyle='#40362e';g.fillRect(bx-.14*S,by-.41*S,.28*S,.44*S);
   g.fillStyle='#b79758';g.beginPath();g.ellipse(bx,by-.36*S,.20*S,.11*S,0,0,TAU);g.fill();
   g.fillStyle=i%2?'#f5cc82':'#b5ecd6';g.beginPath();g.ellipse(bx,by-.45*S,.09*S,.13*S,0,0,TAU);g.fill();
  }
 }
 g.save();g.translate(10*S,4.5*S);g.scale(S,S);g.strokeStyle='#d5af6a83';g.lineWidth=.055;
 for(const r of [1.2,1.9,2.7]){g.beginPath();g.arc(0,0,r,0,TAU);g.stroke();}
 g.rotate(Math.PI/4);g.strokeRect(-1.5,-1.5,3,3);g.restore();
}
let tombBitmap=null;
function tombBackdrop(zone){
 if(!ready()||!image('cave'))return null;
 if(!tombBitmap){
  const {width,height}=root.RemnantWorld.dimensions(zone),scale=28;
  tombBitmap=root.document.createElement('canvas');tombBitmap.width=width*scale;tombBitmap.height=height*scale;
  tombGround(tombBitmap.getContext('2d',{alpha:false}),zone,scale);
 }
 return tombBitmap;
}
function caveScenery(g,bounds,pools,items,S){
 caveGround(g,bounds,pools,S,items.deepCave);
 if(items.deepCave){
  const groundOrder=o=>o.y+(o.h||0);
  for(const o of [...items.obstacles,...items.props].sort((a,b)=>groundOrder(a)-groundOrder(b))){
   if(o.type==='caveCrystal')caveCrystal(g,o,S);else obstacle(g,o,{S,zoneId:'cave'});
  }
  return;
 }
 for(const o of items.obstacles)obstacle(g,o,{S,zoneId:'cave'});
 for(const p of items.props||[])frontierProp(g,p,S);
}
function caveBackdrop(zone){
 if(!caveReady())return null;
 const {width,height}=root.RemnantWorld.dimensions(zone),S=28,c=root.document.createElement('canvas');
 c.width=width*S;c.height=height*S;
 const g=c.getContext('2d',{alpha:false});
 if(!g)return null;
 caveScenery(g,{x:0,y:0,w:c.width,h:c.height},zone.obstacles.filter(o=>o.type==='cavePool'),zone,S);
 return c;
}
function caveWall(g,o,S){
 const {x,y,w,h}=o,horizontal=w>=h,length=horizontal?w:h,width=horizontal?h:w;
 const count=Math.max(1,Math.ceil(length/(width*1.42))),slice=length/count;
 for(let i=0;i<count;i++){
  const random=Math.sin((x+1.3)*7.98+(y+.28)*4.52+i*2.17);
  const start=Math.max(0,i*slice-.23*width),end=Math.min(length,(i+1)*slice+.26*width);
  const crossInset=(1-Math.abs(random))*.11*width;
  const xx=(x+(horizontal?start:crossInset))*S,yy=(y+(horizontal?crossInset:start))*S;
  const ww=(horizontal?end-start:width-2*crossInset)*S,hh=(horizontal?width-2*crossInset:end-start)*S;
  const variant=(horizontal?0:2)+Number(random>.05);
  if(image('cavewalls')){
   if(Math.abs(random)>.55){
    g.save();g.translate(xx+ww,yy);g.scale(-1,1);
    bitmap('cavewalls',variant,g,0,0,ww,hh);g.restore();
   }else bitmap('cavewalls',variant,g,xx,yy,ww,hh);
   continue;
  }
  // Keep the fallback ragged even while the sprite atlas loads.
  const ramp=g.createLinearGradient(xx,yy,xx+ww*.25,yy+hh);
  ramp.addColorStop(0,'#778685');ramp.addColorStop(.55,'#526669');ramp.addColorStop(1,'#1c3139');
  g.beginPath();g.moveTo(xx,yy+hh*.34);g.lineTo(xx+ww*.19,yy+hh*.07);
  g.lineTo(xx+ww*.43,yy+hh*.03);g.lineTo(xx+ww*.62,yy+hh*.18);g.lineTo(xx+ww*.83,yy+hh*.09);
  g.lineTo(xx+ww,yy+hh*.44);g.lineTo(xx+ww*.94,yy+hh*.85);g.lineTo(xx+ww*.64,yy+hh*.97);
  g.lineTo(xx+ww*.31,yy+hh*.88);g.lineTo(xx+ww*.09,yy+hh*.94);g.closePath();
  g.fillStyle=ramp;g.fill();
 }
 return true;
}
function caveCrystal(g,p,S){
 const size=S*(p.size||1);
 g.save();g.translate(p.x*S,p.y*S);g.scale(size,size);shade(g,.05,.07,.6,.23,.52);
 const glow=g.createRadialGradient(0,-.22,.02,0,-.22,.93);
 glow.addColorStop(0,p.size&&p.variant%2?'#b693fd55':'#88ffe755');glow.addColorStop(1,'#61f2d800');
 g.fillStyle=glow;g.fillRect(-1,-1.2,2,2);
 if(bitmap('caveprops',2+(p.variant||0)%2,g,-.67,-.97,1.34,1.15)){g.restore();return true;}
 for(const [x,h,lean] of [[-.22,.44,-.16],[.16,.61,.13],[0,.93+(p.variant||0)*.035,-.045]]){
  g.fillStyle='#3c999b';g.beginPath();g.moveTo(x-.15,0);g.lineTo(x-.13,-h*.7);
  g.lineTo(x+lean,-h);g.lineTo(x+.16,-h*.66);g.lineTo(x+.12,-.02);g.closePath();g.fill();
  g.fillStyle='#a0f0d2b8';g.beginPath();g.moveTo(x+.02,-.05);g.lineTo(x+lean,-h);
  g.lineTo(x+.16,-h*.66);g.lineTo(x+.12,-.02);g.closePath();g.fill();
 }
 g.restore();return true;
}
function wall(g,o,S){const x=o.x*S,y=o.y*S,w=o.w*S,h=o.h*S,rise=.48*S;g.save();shade(g,x+w/2+.3*S,y+h+.18*S,w*.65,h*.55+.25*S,.32);g.fillStyle='#514c42';g.fillRect(x,y-rise,w,h+rise);g.save();g.beginPath();g.rect(x,y-rise,w,h+rise);g.clip();terrain(g,'solgaard',{x,y:y-rise,w,h:h+rise},S,.85);g.restore();const cap=g.createLinearGradient(x,y-rise,x,y+h);if(cap?.addColorStop){cap.addColorStop(0,'#c0b59c55');cap.addColorStop(.5,'#38372e28');cap.addColorStop(1,'#101c1777');g.fillStyle=cap;g.fillRect(x,y-rise,w,h+rise);}g.strokeStyle='#1c272359';g.lineWidth=.025*S;const block=.44*S;for(let yy=y-rise;yy<y+h;yy+=block){g.beginPath();g.moveTo(x,yy);g.lineTo(x+w,yy);g.stroke();for(let xx=x+(Math.round(yy/block)%2)*block;xx<x+w;xx+=block*1.8){g.beginPath();g.moveTo(xx,yy);g.lineTo(xx,Math.min(y+h,yy+block));g.stroke();}}g.fillStyle='#c7bda255';g.fillRect(x,y-rise,w,.065*S);g.restore();return true;}
const FRONTIER_PROPS={tent:0,medicalTent:1,guardhouse:2,palisade:3,gate:4,wagon:5,wheel:6,frontierDeadTree:7,grain:8,barrels:9,crater:10,rubble:11};
function frontierPropBox(o){
 const index=FRONTIER_PROPS[o.type];
 if(index===undefined)return null;
 const w=o.w||o.size||(o.type==='palisade'?1.65:2),r=ATLAS.frontier.rects[index],h=w*r[3]/r[2];
 return {index,x:o.x+(o.w||0)/2-w/2,y:o.y+(o.h||0)-h,w,h};
}
function frontierObstacleOpacity(o,actors,S=60){
 let box=frontierPropBox(o);
 if(!box&&o.type==='deadTree'){
  const h=2.5+(o.r||.6),w=h*.95;
  box={x:o.x-w/2,y:o.y-h,w,h};
 }else if(!box&&o.type==='rock'){
  const w=(o.r||.6)*2.15,h=w*.9;
  box={x:o.x-w/2,y:o.y-h,w,h};
 }
 if(!box)return 1;
 const coversActor=actors.some(actor=>{
  if(actor.hp<=0||actor.y<=box.y||actor.y>=box.y+box.h)return false;
  const art=root.RemnantActors,height=80*art.heightFor(actor)/S,{rx}=art.groundMetrics(actor,height);
  return actor.x+rx>box.x&&actor.x-rx<box.x+box.w;
 });
 return coversActor ? .22 : 1;
}
function frontierProp(g,o,S=1){
 if(o.type==='caveCrystal')return caveCrystal(g,o,S);
 if(meadowProp(g,o,S))return true;
 const box=frontierPropBox(o);
 if(!box)return false;
 const {index}=box,w=box.w*S,h=box.h*S,x=(box.x+box.w/2)*S,y=(box.y+box.h)*S;
 if(bitmap('frontier',index,g,box.x*S,box.y*S,w,h))return true;
 g.save();g.fillStyle=o.type==='medicalTent'?'#c4b9a1':o.type==='crater'?'#202321':'#75694f';g.strokeStyle='#302d24';g.lineWidth=.04*S;if(o.type==='palisade'){for(let i=0;i<5;i++){const xx=x-w/2+i*w/5;g.beginPath();g.moveTo(xx,y);g.lineTo(xx,y-h*.8);g.lineTo(xx+w/10,y-h);g.lineTo(xx+w/5,y-h*.8);g.lineTo(xx+w/5,y);g.closePath();g.fill();g.stroke();}}else if(o.type==='wheel'){g.beginPath();g.ellipse(x,y,w/2,w/3,0,0,TAU);g.stroke();for(let i=0;i<6;i++){g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(i*TAU/6)*w/2,y+Math.sin(i*TAU/6)*w/3);g.stroke();}}else{g.fillRect(x-w/2,y-h,w,h);g.strokeRect(x-w/2,y-h,w,h);}g.restore();return true;}
function frontierGround(g,zone,S=1){if(zone.id==='mawles'){mawlesGround(g,zone,S);return;}if(zone.id!=='frontier')return;g.save();const d=root.RemnantWorld?.dimensions(zone)||{width:96,height:52};g.beginPath();g.moveTo(0,0);g.lineTo(24*S,0);g.lineTo(60.4*S,d.height*S);g.lineTo(0,d.height*S);g.closePath();g.fillStyle='#8c80622e';g.fill();
 if(zone.road){for(let i=1;i<3;i++){const a=zone.road[i-1],b=zone.road[i],length=Math.hypot(b.x-a.x,b.y-a.y),nx=-(b.y-a.y)/length*1.1,ny=(b.x-a.x)/length*1.1;g.save();g.beginPath();g.moveTo((a.x+nx)*S,(a.y+ny)*S);g.lineTo((b.x+nx)*S,(b.y+ny)*S);g.lineTo((b.x-nx)*S,(b.y-ny)*S);g.lineTo((a.x-nx)*S,(a.y-ny)*S);g.closePath();g.clip();g.fillStyle='#807e6e';g.fillRect(0,0,d.width*S,d.height*S);terrain(g,'solgaard',{x:0,y:0,w:d.width*S,h:d.height*S},S,.96);g.restore();}
 g.beginPath();zone.road.slice(2).forEach((p,i)=>i?g.lineTo(p.x*S,p.y*S):g.moveTo(p.x*S,p.y*S));g.strokeStyle='#a093712d';g.lineWidth=1.5*S;g.stroke();}g.restore();}
function obstacle(g,o,{S=1,zoneId='irrowa',viewer=null,landmarks=[]}={}){
 if(zoneId==='arragona'&&arragonaProp(g,o,S,viewer))return true;
 if(o.type==='caveWall')return caveWall(g,o,S);
 if(o.type==='caveSpire')return caveCrystal(g,o,S);
 if(o.type==='cavePool'||o.type==='valePool')return true; // Painted with the ground, below wall faces and actors.
 if(['lotusLake','cliff','cliffBank','mountainWall'].includes(o.type))return true;if(meadowProp(g,o,S))return true;
 if(Object.hasOwn(FRONTIER_PROPS,o.type))return frontierProp(g,o,S);if(!image('props'))return false;const type=o.type||'tree',x=o.x*S,y=o.y*S;let index=4,w,h,dx=x,dy=y;
 if(type==='wall')return wall(g,o,S);
 if(type==='ruin'){w=o.w*S;h=(o.h+1.15)*S;dx=x;dy=(o.y+o.h)*S;index=0;}
 else if(type==='tower'){w=(o.w+.25)*S;h=(o.h+2.1)*S;dx=x+o.w*S/2;dy=(o.y+o.h)*S;index=2;}
 else if(type==='pillar'){h=1.8*S;w=1.05*S;index=3;}
 else if(type==='log'||type==='deadTrunk'){w=(o.w||1.9)*S;h=(o.h||.8)*S+.32*S;dx=x+(o.w||0)*S/2;dy=y+(o.h||0)*S;index=7;}
 else if(type==='rock'){w=(o.r||.6)*2.15*S;h=w*.9;index=(o.variant||0)%2?11:10;}
 else if(type==='deadTree'){h=(2.5+(o.r||.6))*S;w=h*.95;index=['bolspock','war','frontier'].includes(zoneId)?13:(o.variant||0)%2?9:8;}
 else{h=(o.height||2.6+(o.r||.6)*1.25)*S;w=h*((o.variant||0)%3===1?.7:1.05);index=(o.variant||0)%3===1?5:4;}
 if(type==='ruin'){shade(g,dx+w*.55,dy+.18*S,w*.62,o.h*S*.45,.32);return bitmap('props',index,g,dx,dy-h,w,h);}
 shade(g,dx+w*.13,dy+.12*S,w*.57,Math.max(.18*S,w*.18),.3);let alpha=1;
 if(['tree','deadTree'].includes(type)){if(viewer&&Math.abs(viewer.x*S-dx)<w*.48&&viewer.y*S<dy&&viewer.y*S>dy-h*.8)alpha=.43;if(landmarks.some(p=>Math.abs(p.x*S-dx)<w*.5+.7*S&&p.y*S<dy+.3*S&&p.y*S>dy-h*.85))alpha=Math.min(alpha,.28);}
 return bitmap('props',index,g,dx-w/2,dy-h,w,h,alpha);
}
function resource(g,object,S=1,now=0){const index=RESOURCE[object.type];if(index===undefined||!image('resources'))return false;const timber=object.type==='wood'||object.type==='sandal',w=(timber?1.1:1.02)*S,h=w*(timber?.72:.86),x=object.x*S,y=object.y*S;shade(g,x+.06*S,y+.05*S,w*.55,h*.2,.28);bitmap('resources',index,g,x-w/2,y-h*.8,w,h);g.save();g.strokeStyle=object.type==='copper'?'#e7b98777':'#e6ddb466';g.lineWidth=.018*S;g.beginPath();g.ellipse(x,y+.04*S,w*.54,h*.19,0,0,TAU);g.stroke();const a=reduced()?0:now/1600+object.x;g.globalAlpha=.4;g.fillStyle='#f8e8bf';g.beginPath();g.arc(x+Math.cos(a)*w*.42,y-h*.5+Math.sin(a)*h*.2,.025*S,0,TAU);g.fill();g.restore();return true;}
function frontierArenaRoad(g,points,S){
 const draw=offset=>{
  g.beginPath();
  for(const [i,p]of points.entries()){
   if(i)g.lineTo(p.x*S,(p.y+offset)*S);
   else g.moveTo(p.x*S,(p.y+offset)*S);
  }
  g.stroke();
 };
 g.save();g.lineJoin='round';g.lineCap='round';
 g.strokeStyle='#baa47c37';g.lineWidth=1.95*S;draw(0);
 g.strokeStyle='#29232245';g.lineWidth=.10*S;draw(-.48);draw(.48);
 g.restore();
}
function arena(g,layout,S=60){const {theme}=layout,w=20*S,h=12*S;if(theme==='tomb'){
 tombStone(g,w,h,S);
 g.save();g.translate(10*S,6*S);g.scale(S,S);g.strokeStyle='#d5b47b68';g.lineWidth=.05;
 for(const r of layout.tombBoss?[1.9,2.5,3.6,4.2]:[1.8,2.5]){g.beginPath();g.ellipse(0,0,r,r*.67,0,0,TAU);g.stroke();}
 g.restore();return ready();
}if(theme==='cave'){
 const bounds={x:0,y:0,w,h};
 if(!caveReady()){caveGround(g,bounds,layout.cavePools||[],S,layout.deepCave);return false;}
 caveScenery(g,bounds,layout.cavePools||[],layout,S);return true;
}if(theme==='beast-vale'){
 const bounds={x:0,y:0,w,h};
 if(!terrain(g,'mawles',bounds,S,.86))return false;
 valeGround(g,{width:20,height:12,pools:[],ridge:[],trails:layout.trails},S,layout.seed);
 for(let i=0;i<28;i++)meadowProp(g,{x:(i*7.31)%20,y:.76+(i*2.37)%10.5,type:i%4?'meadowGrass':'flowers',size:.6,variant:i%5},S);
 return true;
}if(layout.waterfallBackdrop&&!image('mawles'))return false;if(!terrain(g,theme,{x:0,y:0,w,h},S,.86))return false;const path=g.createLinearGradient(0,h,w,0);if(path?.addColorStop){path.addColorStop(0,theme==='frontier'?'#83735720':theme==='war'?'#7b695148':'#aca17c55');path.addColorStop(1,theme==='frontier'?'#83735720':theme==='swamp'?'#273c3222':'#8d805c40');g.strokeStyle=path;}else g.strokeStyle='#96815b44';g.lineWidth=(theme==='frontier'?1.2:1.65)*S;g.lineCap='round';g.beginPath();g.moveTo(0,h*.85);g.bezierCurveTo(w*.3,h*.75,w*.7,h*.55,w,h*.25);g.stroke();
 if(theme==='brook'){g.strokeStyle='#102d3088';g.lineWidth=1.5*S;g.beginPath();g.moveTo(.5*S,.8*S);g.bezierCurveTo(5.5*S,1.3*S,7.7*S,3.1*S,8.5*S,5.7*S);g.bezierCurveTo(9.3*S,8.3*S,12.5*S,9.8*S,20*S,11*S);g.stroke();g.strokeStyle='#74989888';g.lineWidth=1.05*S;g.stroke();g.strokeStyle='#d1e0d644';g.lineWidth=.018*S;for(let i=0;i<24;i++){g.beginPath();g.moveTo((1.3+i*.75)*S,(1.25+i*.4)*S);g.lineTo((1.6+i*.75)*S,(1.2+i*.4)*S);g.stroke();}}
 if(theme==='swamp'){const grade=g.createLinearGradient(0,h,w,0);if(grade?.addColorStop){grade.addColorStop(0,'#79995625');grade.addColorStop(1,'#0d303d50');g.fillStyle=grade;g.fillRect(0,0,w,h);}for(let i=0;i<16;i++){const x=(1+(i*7.31)%18)*S,y=(1+(i*3.77)%10)*S;g.fillStyle='#a279ba23';g.beginPath();g.ellipse(x,y,(.1+i%3*.07)*S,.08*S,i,0,TAU);g.fill();}}
 if(theme==='war'||theme==='frontier'){for(let i=0;i<12;i++)shade(g,((i*7.9)%19+.5)*S,((i*3.7)%10+1)*S,(.3+i%3*.2)*S,.2*S,.45);}
 if(theme==='frontier'&&layout.road)frontierArenaRoad(g,layout.road,S);
 if(theme==='mawles'){mawlesArenaGround(g,layout,S);for(let i=0;i<50;i++)meadowProp(g,{x:(i*7.31)%20,y:(i*3.79)%12,type:'flowers',size:.5,variant:i%5},S);}
 const vignette=g.createRadialGradient(w/2,h/2,2*S,w/2,h/2,12*S);if(vignette?.addColorStop){vignette.addColorStop(0,'#071b1300');vignette.addColorStop(1,theme==='mawles'?'#46683b33':'#071b1388');g.fillStyle=vignette;g.fillRect(0,0,w,h);}return true;}
function fire(g,x,y,size=1,now=0){const A=root.RemnantActors;if(!A?.texture('effects'))return false;const t=reduced()?0:now/1000;shade(g,x,y,size*.9,size*.4,.4);for(let i=0;i<3;i++){const phase=(t*.9+i*.31)%1;A.fxTexture(g,phase<.35?0:phase<.75?1:2,x+(i-1)*size*.24,y-size*(.8+.18*Math.sin(t*3+i)),size*(1.55+.2*phase),.84,(i-1)*.15);}if(!reduced())A.fxTexture(g,10,x+Math.sin(t)*size*.2,y-size*(1.5+(t*.3)%1),size*2.2,.2);return true;}
function atmosphere(g,zoneId,{x,y,w,h},now,S=1){if(!root.RemnantActors?.texture('effects'))return;const still=reduced(),t=still?0:now/1000,war=['bolspock','war','frontier'].includes(zoneId),swamp=zoneId==='taxorr'||zoneId==='swamp';g.save();g.globalAlpha=.16;const count=war?5:swamp?4:2;for(let i=0;i<count;i++){const px=x+((i*.327+.13+t*.006)%1)*w,py=y+((i*.419+.27)%1)*h;root.RemnantActors.fxTexture(g,10,px*S,py*S,(swamp?5:war?3:4)*S,war?.55:swamp?.4:.2,i*.5);}g.restore();}

function petal(g,x,y,r,color,rotation=0){g.save();g.translate(x,y);g.rotate(rotation);const grad=g.createLinearGradient(0,-r,0,r);grad.addColorStop(0,'#fffbeb');grad.addColorStop(.35,color);grad.addColorStop(1,'#94765a');g.fillStyle=grad;g.beginPath();g.moveTo(0,r*.7);g.bezierCurveTo(-r,-r*.1,-r*.5,-r,0,-r);g.bezierCurveTo(r*.5,-r,r,-r*.1,0,r*.7);g.fill();g.restore();}
const shrubSprites=new Map();
function shrubSprite(prop){
 if(!image('props'))return null;
 const key=prop.type==='shrub'?'shrub':(prop.variant||0);
 if(shrubSprites.has(key))return shrubSprites.get(key);
 const canvas=root.document.createElement('canvas');
 canvas.width=128;canvas.height=112;
 const ctx=canvas.getContext('2d');if(!ctx)return null;
 const scale=64,anchorX=64,anchorY=91,width=1.35*scale,height=width*.95;
 shade(ctx,anchorX,anchorY+.05*scale,width*.5,width*.16,.23);
 bitmap('props',6,ctx,anchorX-width/2,anchorY-height,width,height);
 if(prop.type==='flowerBush')for(let i=0;i<5;i++)meadowProp(ctx,{x:1+(i%3-1)*.24,y:anchorY/scale-(.2+Math.floor(i/3)*.23),type:'flowers',size:.55,variant:prop.variant||0},scale);
 shrubSprites.set(key,canvas);return canvas;
}
function meadowProp(g,o,S=1){const type=o.type;
 if(type==='shrub'||type==='flowerBush'){
  const sprite=shrubSprite(o);if(!sprite)return false;
  const size=(o.size||1)*S;
  g.drawImage(sprite,o.x*S-size,o.y*S-91/64*size,2*size,112/64*size);return true;
 }
 if(!['flowers','meadowGrass','antiqueLamp','twigFence','lotus','crystal'].includes(type))return false;g.save();g.translate(o.x*S,o.y*S);g.scale(S,S);const size=o.size||1;
 if(type==='flowers'||type==='meadowGrass'){g.strokeStyle='#537c35';g.lineWidth=.027;for(let i=0;i<7;i++){const x=(i%3-1)*size*.17,y=-((i*7%5)*.06);g.beginPath();g.moveTo(x,.07);g.quadraticCurveTo(x-.08,-.2*size,x+.06,-(.25+(i%3)*.12)*size);g.stroke();if(type==='flowers'){const cy=-(.25+(i%3)*.12)*size,cx=x+.06,r=.055*size;g.fillStyle=['#fff3c4','#eebaca','#cbbcf7','#e5edff','#f6d2a0'][o.variant||0];for(let j=0;j<5;j++){g.beginPath();g.ellipse(cx+Math.cos(j*TAU/5)*r,cy+Math.sin(j*TAU/5)*r,r*.8,r*.6,j,0,TAU);g.fill();}g.fillStyle='#e7b74d';g.beginPath();g.arc(cx,cy,.028*size,0,TAU);g.fill();}}}
 if(type==='twigFence'){g.strokeStyle='#4e392a';g.lineCap='round';g.lineWidth=.095;for(const y of [-.4,-.7]){g.beginPath();g.moveTo(0,y);g.lineTo(o.w||1.35,y+.07);g.stroke();}g.lineWidth=.12;for(const x of [.1,(o.w||1.35)-.1]){g.beginPath();g.moveTo(x,.1);g.lineTo(x,-.95);g.stroke();g.strokeStyle='#b69665';g.lineWidth=.026;g.beginPath();g.moveTo(x-.04,-.65);g.lineTo(x+.04,-.45);g.moveTo(x+.04,-.65);g.lineTo(x-.04,-.45);g.stroke();g.strokeStyle='#4e392a';g.lineWidth=.12;}}
 if(type==='antiqueLamp'){shade(g,.08,.08,.4,.14,.27);g.strokeStyle='#3e4d42';g.lineWidth=.075;g.beginPath();g.moveTo(0,.05);g.lineTo(0,-1.85);g.quadraticCurveTo(0,-2.25,.4,-2.05);g.stroke();g.fillStyle='#445443';g.fillRect(-.15,-.07,.3,.16);const light=g.createRadialGradient(.38,-1.85,0,.38,-1.85,.7);light.addColorStop(0,'#fff2a956');light.addColorStop(1,'#fff2a900');g.fillStyle=light;g.beginPath();g.arc(.38,-1.85,.7,0,TAU);g.fill();g.fillStyle='#f9d98c';g.fillRect(.23,-2,.3,.36);g.strokeStyle='#6d694b';g.lineWidth=.04;g.strokeRect(.23,-2,.3,.36);g.beginPath();g.moveTo(.15,-2);g.lineTo(.38,-2.18);g.lineTo(.61,-2);g.closePath();g.fillStyle='#495a49';g.fill();g.stroke();g.beginPath();g.moveTo(.38,-2);g.lineTo(.38,-1.64);g.stroke();}
 if(type==='lotus'){g.fillStyle='#7aa864';g.beginPath();g.ellipse(0,0,size*.43,size*.2,-.3,0,TAU);g.fill();g.strokeStyle='#c0d38c';g.lineWidth=.012;g.beginPath();g.moveTo(0,0);g.lineTo(-size*.35,-size*.1);g.stroke();for(let i=-2;i<=2;i++)petal(g,0,-size*.08,size*.18,['#df91b2','#f4b4ce','#fbd5db'][Math.abs(i)%3],i*.55);g.fillStyle='#f0cc69';g.beginPath();g.ellipse(0,-size*.05,size*.1,size*.04,0,0,TAU);g.fill();}
 if(type==='crystal'){g.fillStyle='#c8a0e9';g.strokeStyle='#eee0ff';g.lineWidth=.015;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-.18+i*.17,.04);g.lineTo(-.21+i*.17,-.25-i%2*.2);g.lineTo(-.1+i*.17,-.45-i%2*.2);g.lineTo(-.01+i*.17,-.25-i%2*.2);g.lineTo(0+i*.17,.04);g.closePath();g.fill();g.stroke();}}
 g.restore();return true;
}
function mawlesGround(g,zone,S=1){g.save();g.scale(S,S);const d=root.RemnantWorld.dimensions(zone),grade=g.createLinearGradient(0,0,d.width,d.height);grade.addColorStop(0,'#d7e8ad30');grade.addColorStop(.5,'#f6e9aa15');grade.addColorStop(1,'#b8d89725');g.fillStyle=grade;g.fillRect(0,0,d.width,d.height);
 // A pale gravel walk links the entrance, Simon, the lake and the sealed cave.
 g.lineCap='round';g.lineJoin='round';for(const [w,color]of [[2.35,'#687d4b42'],[1.8,'#d5c49299'],[1.48,'#e9d9ac55']]){g.lineWidth=w;g.strokeStyle=color;g.beginPath();zone.road.forEach((p,i)=>i?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y));g.stroke();}
 for(let j=1;j<zone.road.length;j++){const a=zone.road[j-1],b=zone.road[j],d=Math.hypot(b.x-a.x,b.y-a.y);for(let i=0;i<d*4;i++){const t=i/(d*4),side=Math.sin(i*19.31+j*8)*.68,x=a.x+(b.x-a.x)*t-(b.y-a.y)/d*side,y=a.y+(b.y-a.y)*t+(b.x-a.x)/d*side;g.fillStyle=i%3?'#857f5b30':'#fff3ca48';g.beginPath();g.ellipse(x,y,.035+(i%3)*.018,.024,i,0,TAU);g.fill();}}
 if(image('ridge')){for(const [i,x,w,h]of [[0,-.2,30.5,7.6],[1,28,31,7.4],[2,56,29.5,7.3]])bitmap('ridge',i,g,x,-2,w,h);}
 if(!bitmap('mawles',0,g,2,-.6,36,15.5)){
 const lake=zone.lake;if(lake){const {x,y,w,h}=lake;shade(g,x+w/2,y+h/2,w*.56,h*.65,.3);g.fillStyle='#c0c89b';g.beginPath();g.ellipse(x+w/2,y+h/2,w*.53,h*.6,0,0,TAU);g.fill();const water=g.createLinearGradient(x,y,x,y+h);water.addColorStop(0,'#378f98');water.addColorStop(.45,'#6bbdb2');water.addColorStop(1,'#97d4bc');g.fillStyle=water;g.beginPath();g.ellipse(x+w/2,y+h/2,w*.5,h*.52,0,0,TAU);g.fill();g.strokeStyle='#e0f4d47a';g.lineWidth=.035;g.stroke();for(let i=0;i<48;i++){const u=(i*.61803398875)%1,v=(i*.381966011)%1,xx=x+u*w,yy=y+v*h;if(((xx-x-w/2)/(w*.46))**2+((yy-y-h/2)/(h*.47))**2>1)continue;meadowProp(g,{x:xx,y:yy,type:'lotus',size:.4+(i%4)*.16});}}
 // Rocky escarpment, high waterfall and a shaded cave mouth.
 for(let i=0;i<18;i++){const x=3+i*2.1,y=1.3+Math.sin(i*2)*.45;const cliff=g.createLinearGradient(x,y,x,y+4);cliff.addColorStop(0,'#bec8b1');cliff.addColorStop(.35,'#879c88');cliff.addColorStop(1,'#536f62');g.fillStyle=cliff;g.beginPath();g.moveTo(x,y+4);g.lineTo(x-.7,y+.6);g.lineTo(x+.5,y-1);g.lineTo(x+2,y+.2);g.lineTo(x+2.5,y+4.5);g.closePath();g.fill();g.strokeStyle='#d6dbbd70';g.lineWidth=.035;g.stroke();}
 const f=zone.waterfall;if(f){const water=g.createLinearGradient(f.x,0,f.x+f.w,0);water.addColorStop(0,'#c6f6f100');water.addColorStop(.15,'#cbf6f3dd');water.addColorStop(.5,'#f1fffa');water.addColorStop(.85,'#b0e7e6dd');water.addColorStop(1,'#a9dede00');g.fillStyle=water;g.beginPath();g.moveTo(f.x+1,f.y);g.lineTo(f.x+f.w-1,f.y);g.bezierCurveTo(f.x+f.w-2,f.y+4,f.x+f.w+1,f.y+8,f.x+f.w,f.y+f.h);g.quadraticCurveTo(f.x+f.w*.5,f.y+f.h+1,f.x,f.y+f.h);g.bezierCurveTo(f.x-1,f.y+7,f.x+2,f.y+3,f.x+1,f.y);g.fill();for(let i=0;i<24;i++){g.strokeStyle=i%3?'#ffffff66':'#75bdbd66';g.lineWidth=.03+i%4*.015;g.beginPath();const xx=f.x+1+i*(f.w-2)/24;g.moveTo(xx,f.y+.3);g.bezierCurveTo(xx-.5,f.y+3,xx+.4,f.y+7,xx-.4,f.y+f.h);g.stroke();}const mist=g.createRadialGradient(f.x+f.w/2,f.y+f.h,0,f.x+f.w/2,f.y+f.h,5);mist.addColorStop(0,'#edfffba8');mist.addColorStop(1,'#edfffb00');g.fillStyle=mist;g.beginPath();g.ellipse(f.x+f.w/2,f.y+f.h,7,2.2,0,0,TAU);g.fill();}
 }
 const cave=root.RemnantWorld.MAWLES_CAVE;if(!bitmap('ridge',3,g,cave.x-3.4,cave.y-4.5,6.8,4.5)){shade(g,cave.x,cave.y,3,1.3,.5);g.fillStyle='#6e8376';g.beginPath();g.ellipse(cave.x,cave.y-1.1,2.7,2.5,0,Math.PI,0);g.lineTo(cave.x+2.7,cave.y);g.lineTo(cave.x-2.7,cave.y);g.fill();const dark=g.createRadialGradient(cave.x,cave.y,.2,cave.x,cave.y,2.3);dark.addColorStop(0,'#101c26');dark.addColorStop(1,'#263b3d');g.fillStyle=dark;g.beginPath();g.ellipse(cave.x,cave.y-.2,1.45,2.5,0,Math.PI,0);g.lineTo(cave.x+1.45,cave.y);g.lineTo(cave.x-1.45,cave.y);g.fill();meadowProp(g,{x:cave.x+1.5,y:cave.y-.2,type:'crystal'});}g.restore();}
// One bounded bitmap per active Mawles visit. Tall scenery still draws in depth order.
function mawlesBackdrop(zone){
 if(!ready()||!image('mawles')||!image('ridge'))return null;
 const pixelsPerMetre=32,{width,height}=root.RemnantWorld.dimensions(zone);
 const bitmap=root.document.createElement('canvas');
 bitmap.width=width*pixelsPerMetre;bitmap.height=height*pixelsPerMetre;
 const ctx=bitmap.getContext('2d',{alpha:false});if(!ctx)return null;
 ctx.fillStyle='#344f39';ctx.fillRect(0,0,bitmap.width,bitmap.height);
 if(!terrain(ctx,zone.id,{x:0,y:0,w:bitmap.width,h:bitmap.height},pixelsPerMetre))return null;
 mawlesGround(ctx,zone,pixelsPerMetre);
 for(const prop of (zone.props||[]).filter(isMawlesGroundCover).sort((a,b)=>a.y-b.y))meadowProp(ctx,prop,pixelsPerMetre);
 return bitmap;
}
function isMawlesGroundCover(prop){return prop.type==='flowers'||prop.type==='meadowGrass';}

function valeGround(g,{width,height,pools,ridge,trails},S,seed=61493){
 g.save();g.scale(S,S);
 const tide=g.createLinearGradient(0,0,width,height);
 tide.addColorStop(0,'#284d3b6b');tide.addColorStop(.55,'#74974a32');tide.addColorStop(1,'#a9ac5359');
 g.fillStyle=tide;g.fillRect(0,0,width,height);
 const path=points=>{
  g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));
 };
 const stroke=(points,w,color)=>{path(points);g.strokeStyle=color;g.lineWidth=w;g.stroke();};
 g.lineJoin='round';g.lineCap='round';
 for(const [w,color]of [[2.7,'#52734b8c'],[2.25,'#8b966044'],[1.75,'#bbad7790']]){
  for(const trail of trails)stroke(trail,w,color);
 }
 const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 const oval=(x,y,rx,ry,color)=>{
  g.fillStyle=color;g.beginPath();g.ellipse(x,y,rx,ry,0,0,TAU);g.fill();
 };
 for(const trail of trails)for(let i=1;i<trail.length;i++){
  const [ax,ay]=trail[i-1],[bx,by]=trail[i],len=Math.hypot(bx-ax,by-ay),dx=(bx-ax)/len,dy=(by-ay)/len;
  for(let t=.1;t<len;t+=.24){
   const offset=(random()-.5)*2,x=ax+t*dx-offset*dy,y=ay+t*dy+offset*dx;
   oval(x,y,.026+random()*.13,.023+random()*.053,random()<.55?'#504d345a':'#dcd18a66');
  }
 }
 for(const {x,y,w,h}of pools){
  const cx=x+w/2,cy=y+h/2;
  oval(cx,cy,w/2+.35,h/2+.24,'#a2ad75');
  const water=g.createLinearGradient(x,y,x+w,y+h);
  water.addColorStop(0,'#47867c');water.addColorStop(.64,'#255f60');water.addColorStop(1,'#163c48');
  oval(cx,cy,w/2,h/2,water);
  for(let i=0;i<26;i++){
   const a=random()*TAU,r=Math.sqrt(random())*.9,px=cx+w/2*Math.cos(a)*r,py=cy+h/2*Math.sin(a)*r;
   if(i%6===0){oval(px,py,.21,.12,'#6f9b62');oval(px+.04,py-.03,.047,.05,'#dbd3a3');}
   else stroke([[px-.13,py],[px+.01,py-.025],[px+.16,py]],.028,'#c4ebc077');
  }
 }
 if(ridge.length){
  const edge=ridge.flatMap(({x,w,h})=>[[x,h-.48],[x+w*.35,h-.1],[x+w*.68,h+.15],[x+w,h-.35]]);
  path([[-1,-1],[width+1,-1],...[...edge].reverse()]);g.closePath();g.fillStyle='#465950';g.fill();
  stroke(edge,1.4,'#344d388c');stroke(edge,.24,'#b4b39a91');
  g.save();path([[-1,-1],[width+1,-1],...[...edge].reverse()]);g.closePath();g.clip();
  for(const [i,{x,w,h}]of ridge.entries())bitmap('ridge',i%3,g,x-.36,h-9,w+.8,9.3,.93);
  g.restore();
  for(const [x,y]of edge){
   meadowProp(g,{x,y:y+.34,type:'shrub',size:.75,variant:1});
   if(random()<.5)meadowProp(g,{x:x+.8,y:y+.43,type:'flowerBush',size:.37,variant:3});
  }
 }
 const vignette=g.createRadialGradient(width*.55,height*.6,Math.min(width,height)*.26,width*.55,height*.6,width*.73);
 vignette.addColorStop(0,'#25412a00');vignette.addColorStop(1,'#172d2868');g.fillStyle=vignette;g.fillRect(0,0,width,height);
 g.restore();
}
const valeBackgrounds=new WeakMap();
function valeBackdrop(zone){
 if(!image('ground')||!image('ridge')||!image('mawles'))return null;
 if(valeBackgrounds.has(zone.obstacles))return valeBackgrounds.get(zone.obstacles);
 const S=26,c=root.document.createElement('canvas');c.width=zone.width*S;c.height=zone.height*S;
 const g=c.getContext('2d',{alpha:false});if(!g)return null;
 g.fillStyle='#53774b';g.fillRect(0,0,c.width,c.height);
 terrain(g,'mawles',{x:0,y:0,w:c.width,h:c.height},S,.83);
 valeGround(g,zone,S);
 for(const prop of zone.props)meadowProp(g,prop,S);
 valeBackgrounds.set(zone.obstacles,c);
 return c;
}

// Arragona is static. Share its baked terrain across revisits and minimap renders.
const arragonaGroundCache=new WeakMap();
ATLAS.arragona={width:1280,height:640,rects:[[8,4,296,309],[323,4,306,310],[644,3,312,314],[961,38,314,252],
 [10,327,282,307],[320,349,312,265],[697,357,229,278],[1063,422,131,147]]};
function arragonaBackdrop(zone){
 if(arragonaGroundCache.has(zone.canal))return arragonaGroundCache.get(zone.canal);
 if(!image('ground'))return null;
 const pixelsPerMetre=26,c=root.document.createElement('canvas');
 c.width=zone.width*pixelsPerMetre;c.height=zone.height*pixelsPerMetre;
 const g=c.getContext('2d',{alpha:false});if(!g)return null;
 g.scale(pixelsPerMetre,pixelsPerMetre);
 const bounds={x:0,y:0,w:zone.width,h:zone.height};
 const ground=g.createLinearGradient(0,0,68,46);
 ground.addColorStop(0,'#9aa759');ground.addColorStop(.6,'#829f5d');ground.addColorStop(1,'#7f9257');
 g.fillStyle=ground;g.fillRect(0,0,bounds.w,bounds.h);
 terrain(g,'mawles',bounds,1,.45);
 g.fillStyle='#dbba6f19';g.fillRect(0,0,bounds.w,bounds.h);
 let seed=8303;
 const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 const trace=points=>{
  g.beginPath();
  points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));
 };
 const line=(points,color,width)=>{trace(points);g.strokeStyle=color;g.lineWidth=width;g.stroke();};
 const dot=(x,y,rx,ry,color)=>{
  g.beginPath();g.ellipse(x,y,rx,ry,0,0,TAU);g.fillStyle=color;g.fill();
 };
 g.lineJoin='round';g.lineCap='round';
 for(const field of zone.fields){
  const {x,y,w,h,crop}=field,wheat=crop==='wheat';
  const soil=g.createLinearGradient(x,y,x,y+h);
  soil.addColorStop(0,wheat?'#7e6643':'#60563e');soil.addColorStop(1,wheat?'#8d744c':'#746044');
  g.fillStyle='#6c7146';g.fillRect(x-.25,y-.2,w+.5,h+.4);
  g.fillStyle=soil;g.fillRect(x,y,w,h);
  for(let row=y+.34;row<y+h-.2;row+=wheat?.49:.81){
   line([[x+.24,row+.12],[x+w*.6,row+.08],[x+w-.23,row]],'#493b2a5c',wheat?.19:.29);
   for(let col=x+.3;col<x+w-.22;col+=wheat?.15:.29){
    const py=row+(random()-.5)*.15,px=col+(random()-.5)*.16;
    if(wheat){
     const height=.09+random()*.17;
     line([[px,py+.1],[px+.03,py-height]],random()<.5?'#c9b155':'#a6a050',.038);
     dot(px+.03,py-height,.038,.069,random()<.45?'#ffe28c':'#dabf72');
    }else{
     dot(px,py+.02,.13,.071,'#3b492b');
     dot(px+.055,py-.027,.097,.10,random()<.33?'#9fa16a':'#658e49');
     dot(px-.026,py-.07,.054,.062,random()<.27?'#c4bd74':'#98b66b');
    }
   }
  }
 }
 for(const pen of zone.pens){
  g.fillStyle='#576b363b';g.fillRect(pen.x,pen.y,pen.w,pen.h);
  for(let i=0;i<75;i++)dot(pen.x+random()*pen.w,pen.y+random()*pen.h,.07+random()*.19,.035,'#cabb743d');
 }
 for(const [color,width]of [['#637c514e',2.5],['#aa996d',2.16],['#c3aa78',1.91]]){
  for(const road of zone.roads)line(road,color,width);
 }
 for(const road of zone.roads)for(let i=1;i<road.length;i++){
  const [ax,ay]=road[i-1],[bx,by]=road[i],length=Math.hypot(bx-ax,by-ay);
  const dx=(bx-ax)/length,dy=(by-ay)/length;
  for(let t=.14;t<length;t+=.12){
   const offset=(random()-.5)*1.79,x=ax+t*dx-offset*dy,y=ay+t*dy+offset*dx;
   const edge=Math.abs(offset)>.73;
   if(edge&&random()<.57){
    const h=.08+random()*.10;
    line([[x,y],[x+(random()-.5)*.10,y-h]],random()<.5?'#68734b82':'#a99f5d98',.023);
   }else dot(x,y,.018+random()*.094,.018+random()*.041,random()<.5?'#7e6b513d':'#f9e5ab4a');
  }
 }
 const hub=zone.commons;
 dot(hub.x,hub.y,6.25,3.7,'#887e55');
 dot(hub.x,hub.y,6.1,3.55,'#a79672');
 for(let row=-10;row<=10;row++){
  const y=row*.311,max=6.02*Math.sqrt(1-(y/3.45)**2);
  for(let x=-max+.17+(row%2)*.13;x<max-.15;x+=.35){
   const cx=hub.x+x+(random()-.5)*.11,cy=hub.y+y+(random()-.5)*.085,w=.093+random()*.082,h=.087+random()*.055;
   const color=['#b6a27d','#c1af89','#b3a18b','#ab9874','#c6b38e'][Math.floor(random()*5)];
   const stone=[[cx-w,cy-h*.47],[cx-w*.57,cy-h],[cx+w*.5,cy-h*.9],[cx+w,cy-h*.14],[cx+w*.67,cy+h*.84],[cx-w*.5,cy+h]];
   trace(stone);g.closePath();g.fillStyle=color;g.fill();g.strokeStyle='#72695777';g.lineWidth=.037;g.stroke();
   line(stone.slice(0,3),'#efdbad77',.023);
  }
 }
 const canal=zone.canal.map(({x,y})=>[x,y]);
 line(canal,'#516641',5.1);
 line(canal,'#abb481',4.62);
 line(canal,'#668872',4.18);
 line(canal,'#547e73',3.8);
 line(canal.map(([x,y])=>[x+.32,y]),'#78a99b',2.14);
 line(canal.map(([x,y])=>[x+.71,y]),'#99bd9f50',1.18);
 for(let i=0;i<410;i++){
  const y=random()*zone.height,p=zone.canal[Math.min(zone.canal.length-1,Math.round(y))];
  const x=p.x+(random()-.5)*3.92,w=.035+random()*.37;
  line([[x-w,y],[x,y-.04],[x+w,y-.01]],i%4?'#cbedc74d':'#345f606e',.024+random()*.042);
 }
 for(const {x,y}of zone.bridges){
  g.fillStyle='#364737aa';g.fillRect(x-2.87,y-1.25,5.9,2.9);
  g.fillStyle='#665039';g.fillRect(x-2.9,y-1.34,5.8,2.68);
  for(let j=0;j<17;j++){
   const px=x-2.83+j*.335;
   g.fillStyle=['#ad8b5a','#bc9a68','#a58052'][j%3];g.fillRect(px,y-1.25,.306,2.5);
   line([[px+.10,y-1.21],[px+.17,y+1.18]],'#644a346c',.026);
  }
  for(const side of [-1,1]){
   line([[x-2.9,y+side*1.27],[x+2.9,y+side*1.27]],'#674e35',.21);
   line([[x-2.9,y+side*1.31],[x+2.9,y+side*1.31]],'#d6ae72',.06);
  }
 }
 const flowerClusters=[[19.8,16.1],[21.4,31.4],[33.5,22.6],[46,27.9],[57.6,15],[61,25.9],[72,23.4],[76.8,28.4],[33,43]];
 for(const [cx,cy]of flowerClusters)for(let i=0;i<36;i++){
  const x=cx+(random()-.5)*3.4,y=cy+(random()-.5)*2.0,height=.08+random()*.15;
  line([[x,y],[x+.027,y-height]],'#3b693e',.028);
  dot(x+.027,y-height,.053,.039,['#faf1cd','#edd077','#e9aba7','#d2b3df'][i%4]);
 }
 // Ferns and low blossom banks belong to the bitmap, leaving only tall objects in the draw list.
 for(const [i,[x,y]]of [[62,21],[58.5,28.7],[70,22],[73,27.1],[77,27],[63,31],[72,37],[67,37.7],[46,21],[45.2,27.2],
  [35,22.6],[37.7,27.3],[32.3,29.8],[20.7,28.9],[21.5,12.1],[21.4,34.8],[28.8,10],[28,41],[23.4,45]].entries()){
  for(let j=0;j<3;j++)meadowProp(g,{x:x+(j-1)*.5,y:y+(random()-.5)*.69,type:j===1?'flowerBush':'shrub',size:.31+random()*.34,variant:(i+j)%5});
 }
 // Soft grassy edges integrate the artwork with the limits of the playable area.
 const shade=g.createRadialGradient(46,24,18,46,24,52);
 shade.addColorStop(0,'#334b1800');shade.addColorStop(1,'#334b1840');
 g.fillStyle=shade;g.fillRect(0,0,bounds.w,bounds.h);
 arragonaGroundCache.set(zone.canal,c);
 return c;
}
function arragonaProp(g,p,S=1,viewer=null){
 const {type}=p,x=p.x*S,y=p.y*S;
 if(type==='arragonaWater')return true;
 if(type==='arragonaBuilding'||type==='arragonaAnimal'){
  const r=ATLAS.arragona.rects[p.artIndex],building=type==='arragonaBuilding',w=(building?p.w+.55:p.size)*S,h=w*r[3]/r[2];
  const u=building?x+p.w*S/2:x,v=building?y+p.h*S:y;
  shade(g,u+.19*S,v-.06*S,w*.64,w*(building?.25:.21),building?.44:.37);
  const behind=building&&viewer&&viewer.x>=p.x-.15&&viewer.x<=p.x+p.w+.15&&viewer.y<p.y&&viewer.y>v/S-h/S;
  return bitmap('arragona',p.artIndex,g,u-w/2,v-h,w,h,behind?.48:1);
 }
 if(!['arragonaTable','arragonaFence','arragonaHearth','arragonaLamp'].includes(type))return false;
 g.save();g.translate(x,y);g.scale(S,S);g.lineCap='round';
 const beam=(ax,ay,bx,by,width,color)=>{
  g.beginPath();g.moveTo(ax,ay);g.lineTo(bx,by);g.lineWidth=width;g.strokeStyle=color;g.stroke();
 };
 if(type==='arragonaFence'){
  const w=p.w>.3?p.w:0,h=w?0:p.h;
  beam(.13,.12,w+.13,h+.12,.24,'#4c513758');
  for(const off of [.23,.51]){
   beam(0,-off,w,h-off,.095,'#654c33');beam(0,-off-.027,w,h-off-.027,.039,'#c49c64');
  }
  const n=Math.ceil(Math.max(w,h)/.9);
  for(let i=0;i<=n;i++){
   const px=n?w*i/n:0,py=n?h*i/n:0;
   beam(px,py,px,py-.66,.12,'#56422d');beam(px-.023,py-.08,px-.023,py-.63,.041,'#b89158');
  }
 }else if(type==='arragonaTable'){
  shade(g,.12,.08,.92,.45,.46);
  for(const py of [-.78,.045]){
   beam(-.52,py,-.52,py+.25,.088,'#57432d');beam(.52,py,.52,py+.25,.088,'#57432d');
   beam(-.63,py,.63,py,.15,'#84613d');beam(-.63,py-.035,.63,py-.035,.052,'#bf965f');
  }
  g.fillStyle='#675038';g.fillRect(-.66,-.67,1.33,.51);
  for(let i=0;i<4;i++)beam(-.62,-.643+i*.117,.63,-.643+i*.117,.089,['#a67d4b','#b8915c'][i%2]);
  g.fillStyle='#c0a580';g.fillRect(-.24,-.56,.48,.22);
  g.fillStyle='#6f6141';g.fillRect(.26,-.59,.13,.14);
 }else if(type==='arragonaHearth'){
  shade(g,0,0,.8,.56,.4);
  for(let i=0;i<12;i++){
   const angle=i*TAU/12;
   g.fillStyle=i%2?'#9f9882':'#746d60';g.beginPath();
   g.ellipse(Math.cos(angle)*.59,Math.sin(angle)*.39,.17,.104,angle*.5,0,TAU);g.fill();
  }
 }else{
  shade(g,.13,.04,.34,.17,.28);
  beam(0,0,0,-1.25,.076,'#453c2b');
  beam(-.018,-.18,-.018,-1.23,.024,'#a1865b');
  g.fillStyle='#55462e';g.fillRect(-.14,-1.19,.28,.24);
  g.fillStyle='#ffe1a0';g.fillRect(-.09,-1.15,.18,.15);
  beam(-.17,-1.21,0,-1.35,.05,'#483829');beam(0,-1.35,.17,-1.21,.05,'#483829');
 }
 g.restore();
 return true;
}

// All moving layers share a 4.8-second phase; the original waterfall/shore art stays fixed.
const MAWLES_FLOW_MS=4800;
const MAWLES_CASCADES=[
 {x:13,y:4.6,w:2.9,h:6.1,lean:-1.4,source:[442,924,80,160]},
 {x:16.5,y:1,w:3.3,h:9.8,lean:-2,source:[556,836,90,180]},
 {x:21.4,y:.9,w:3.8,h:9.9,lean:-2.5,source:[675,842,90,180]},
 {x:26.7,y:2.2,w:2.1,h:8.5,lean:-1.8,source:[875,884,65,160]}
];
// Feathered, overlapping strips avoid hard rectangular seams in the flowing water.
const waterTiles=new WeakMap();
function waterTile(im,source){let tiles=waterTiles.get(im);if(!tiles){tiles=new Map();waterTiles.set(im,tiles);}const key=source.join(',');if(tiles.has(key))return tiles.get(key);const canvas=root.document?.createElement('canvas');if(!canvas)return null;canvas.width=128;canvas.height=256;const g=canvas.getContext('2d');if(!g)return null;g.drawImage(im,...source,0,0,128,256);g.globalCompositeOperation='destination-in';for(const vertical of [true,false]){const fade=g.createLinearGradient(0,0,vertical?0:128,vertical?256:0);fade.addColorStop(0,'#ffffff00');fade.addColorStop(.2,'#ffffffff');fade.addColorStop(.8,'#ffffffff');fade.addColorStop(1,'#ffffff00');g.fillStyle=fade;g.fillRect(0,0,128,256);}tiles.set(key,canvas);return canvas;}
function mawlesMotion(g,zone,now=0,S=1){
 if(zone.id!=='mawles'||reduced())return;
 const phase=((now%MAWLES_FLOW_MS)+MAWLES_FLOW_MS)%MAWLES_FLOW_MS/MAWLES_FLOW_MS,im=image('mawles');g.save();g.scale(S,S);
 for(const [index,f]of MAWLES_CASCADES.entries()){
  g.save();g.beginPath();g.moveTo(f.x,f.y);g.lineTo(f.x+f.w,f.y);g.bezierCurveTo(f.x+f.w-.2,f.y+f.h*.4,f.x+f.w+f.lean,f.y+f.h*.8,f.x+f.w+f.lean,f.y+f.h);g.lineTo(f.x+f.lean,f.y+f.h);g.bezierCurveTo(f.x+f.lean,f.y+f.h*.8,f.x+.2,f.y+f.h*.4,f.x,f.y);g.closePath();g.clip();
  // Scroll the water texture vertically inside the cascade mask, rather than moving the landscape.
  if(im){const tile=waterTile(im,f.source);if(tile){g.globalAlpha=.18;for(let row=-7;row<7;row++)g.drawImage(tile,f.x+f.lean,f.y+row*2+phase*12,f.w-f.lean,4);}}
  for(let i=0;i<18;i++){
   const p=(phase*3+i*.61803398875+index*.17)%1,y=f.y+p*f.h,x=f.x+(.12+(i*.381966011%1)*.76)*f.w+f.lean*p;
   g.globalAlpha=Math.sin(p*Math.PI)*.32;g.strokeStyle=i%3?'#efffff':'#9bdae8';g.lineWidth=.026+i%3*.014;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x-.05,y+.35,x-.1,y+.8+i%3*.18);g.stroke();
  }g.restore();
 }
 // Spray and expanding foam fade at both ends of their cycle, so no layer jumps at the seam.
 for(let i=0;i<12;i++){const p=(phase+i/12)%1,angle=i*2.39996323,x=21.4+Math.cos(angle)*p*4.3,y=10.8+Math.sin(angle)*p*.8-p*(1-p)*1.6,alpha=Math.sin(p*Math.PI)*.32,r=.25+p*.7;g.globalAlpha=alpha;const mist=g.createRadialGradient(x,y,0,x,y,r);mist.addColorStop(0,'#edffff');mist.addColorStop(1,'#edffff00');g.fillStyle=mist;g.fillRect(x-r,y-r,r*2,r*2);}
 g.strokeStyle='#ecffff';g.lineWidth=.028;
 for(let i=0;i<8;i++){const p=(phase+i/8)%1;g.globalAlpha=Math.sin(p*Math.PI)*.36;g.beginPath();g.ellipse(21.2,11.15,.5+p*4.2,.12+p*.55,0,0,TAU);g.stroke();}
 for(let i=0;i<7;i++){const p=(phase+i/7)%1,x=10+i*2.5,y=12.2+(i%2)*.7;g.globalAlpha=Math.sin(p*Math.PI)*.22;g.beginPath();g.ellipse(x,y,.3+p*.9,.04+p*.12,0,Math.PI*.08,Math.PI*.92);g.stroke();}
 g.restore();
}
function mawlesArenaGround(g,layout,S=60){g.save();g.scale(S,S);
 if(layout.meadowStyle==='stone'){const glow=g.createRadialGradient(13,4,0,13,4,13);glow.addColorStop(0,'#f5df8d35');glow.addColorStop(1,'#f5df8d00');g.fillStyle=glow;g.fillRect(0,0,20,12);for(const o of layout.obstacles.filter(o=>o.type==='rock')){g.fillStyle='#c8b88932';g.beginPath();g.ellipse(o.x,o.y,.9+o.r,.35+o.r*.35,-.3,0,TAU);g.fill();for(let i=0;i<12;i++){g.fillStyle=i%2?'#e8dbb477':'#58664e44';g.beginPath();g.ellipse(o.x+Math.cos(i*2.4)*(o.r+.4),o.y+Math.sin(i*2.4)*(o.r+.3),.05,.03,i,0,TAU);g.fill();}}}
 if(layout.meadowStyle==='garden'){g.lineWidth=1;g.strokeStyle='#e4d5af66';g.lineCap='round';g.beginPath();g.moveTo(0,8.6);g.bezierCurveTo(7,7.2,12,4.5,20,3);g.stroke();for(let i=0;i<7;i++)for(const side of [-1,1])meadowProp(g,{x:4.5+i*1.7,y:6.8-i*.33+side*1.2,type:'flowers',size:.7,variant:i%3});}
 const b=layout.waterfallBackdrop;if(b)bitmap('mawles',0,g,b.x,b.y,b.w,b.h);g.restore();}
function arenaMotion(g,layout,now=0,S=60){const b=layout.waterfallBackdrop;if(!b)return;const scale=b.w/36;g.save();g.translate((b.x-2*scale)*S,(b.y+.6*scale)*S);mawlesMotion(g,{id:'mawles'},now,scale*S);g.restore();}
const mapPreviews=new WeakMap();
function minimap(zone){if(!ready()||zone.id==='frontier'&&!image('frontier')||zone.id==='mawles'&&(!image('mawles')||!image('ridge')))return null;if(mapPreviews.has(zone))return mapPreviews.get(zone);const d=root.RemnantWorld.dimensions(zone),S=12,c=root.document.createElement('canvas');c.width=Math.round(d.width*S);c.height=Math.round(d.height*S);const g=c.getContext('2d');g.fillStyle='#293d32';g.fillRect(0,0,c.width,c.height);const bounds={x:0,y:0,w:c.width,h:c.height};if(zone.tomb){const background=tombBackdrop(zone);if(!background)return null;g.drawImage(background,0,0,c.width,c.height);}else if(zone.id==='arragona'||zone.id==='beast-vale'){const village=zone.id==='arragona',background=village?arragonaBackdrop(zone):valeBackdrop(zone);if(!background||village&&!image('arragona'))return null;g.drawImage(background,0,0,c.width,c.height);const depth=o=>o.y+(o.h||0);for(const o of [...zone.obstacles,...(village?zone.props:[])].sort((a,b)=>depth(a)-depth(b)))obstacle(g,o,{S,zoneId:zone.id});}else if(zone.cave){if(!caveReady())return null;caveScenery(g,bounds,zone.obstacles.filter(o=>o.type==='cavePool'),zone,S);}else{if(!terrain(g,zone.id,bounds,S))return null;frontierGround(g,zone,S);for(const p of zone.props||[])frontierProp(g,p,S);for(const o of [...zone.obstacles].sort((a,b)=>a.y+(a.h||0)-b.y-(b.h||0)))obstacle(g,o,{S,zoneId:zone.id});}const url=c.toDataURL('image/png');mapPreviews.set(zone,url);return url;}
root.RemnantWorldArt={valeBackdrop,arragonaBackdrop,arragonaProp,tombGround,tombBackdrop,caveGround,caveBackdrop,caveReady,mawlesBackdrop,isMawlesGroundCover,arenaMotion,mawlesArenaGround,MAWLES_FLOW_MS,meadowProp,mawlesGround,mawlesMotion,ATLAS,GROUND,RESOURCE,image,ready,minimap,bitmap,terrain,frontierGround,frontierProp,frontierObstacleOpacity,FRONTIER_PROPS,obstacle,resource,arena,fire,atmosphere};
})(globalThis);

;
/* arenas.js */
(function(root){
'use strict';
const DEFAULT='ruins';
const LAYOUTS={
 ruins:{id:'ruins',name:'Đường mòn tàn tích',theme:'ruins',seed:7143,obstacles:[{x:8.1,y:3.4,w:1.05,h:2.65,type:'wall'},{x:10.8,y:8,w:2.1,h:.9,type:'wall'},{x:4,y:3.2,r:.65,type:'tree'},{x:16.9,y:9.2,r:.78,type:'tree'},{x:12.8,y:2.3,r:.55,type:'pillar'}]},
 'forest-clearing':{id:'forest-clearing',name:'Trảng rừng Irrawa',theme:'clearing',seed:28471,obstacles:[{x:7.4,y:3,r:.6,type:'tree'},{x:11.6,y:9.8,r:.7,type:'tree'},{x:17.3,y:5.9,r:.75,type:'tree'},{x:2.6,y:2.3,r:.65,type:'tree'},{x:10.4,y:2.3,r:.55,type:'rock'},{x:6.7,y:9.6,r:.5,type:'rock'},{x:12,y:6.7,w:2.1,h:.55,type:'log'}]},
 'forest-brook':{id:'forest-brook',name:'Bờ suối Irrawa',theme:'brook',seed:58139,obstacles:[{x:7.1,y:2.7,r:.65,type:'tree'},{x:12,y:10,r:.7,type:'tree'},{x:18.3,y:7.5,r:.7,type:'tree'},{x:2.1,y:10.2,r:.65,type:'tree'},{x:9.1,y:9.5,r:.55,type:'rock'},{x:11.4,y:2.2,r:.6,type:'rock'},{x:5.2,y:4.3,w:1.8,h:.5,type:'log'}]}
};
LAYOUTS['taxorr-mire']={id:'taxorr-mire',name:'Bãi lầy Taxorr',theme:'swamp',seed:61047,obstacles:[{x:7.4,y:3,r:.6,type:'deadTree'},{x:11.6,y:9.8,r:.7,type:'deadTree'},{x:17.3,y:5.9,r:.75,type:'deadTree'},{x:2.6,y:2.3,r:.65,type:'deadTree'},{x:10.4,y:2.3,r:.55,type:'rock'},{x:6.7,y:9.6,r:.5,type:'rock'},{x:12,y:6.7,w:2.1,h:.55,type:'log'}]};
LAYOUTS['taxorr-roots']={id:'taxorr-roots',name:'Rễ chết Taxorr',theme:'swamp',seed:71039,obstacles:[{x:7.1,y:2.7,r:.65,type:'deadTree'},{x:12,y:10,r:.7,type:'deadTree'},{x:18.3,y:7.5,r:.7,type:'deadTree'},{x:2.1,y:10.2,r:.65,type:'deadTree'},{x:9.1,y:9.5,r:.55,type:'rock'},{x:11.4,y:2.2,r:.6,type:'rock'},{x:5.2,y:4.3,w:1.8,h:.5,type:'log'}]};
LAYOUTS['bolspock-barricade']={id:'bolspock-barricade',name:'Chiến lũy Bolspock',theme:'war',seed:86121,obstacles:[{x:7.4,y:3,r:.6,type:'deadTree'},{x:11.6,y:9.8,r:.7,type:'rock'},{x:17.3,y:5.9,r:.75,type:'deadTree'},{x:2.6,y:2.3,r:.65,type:'rock'},{x:10.4,y:2.3,w:2.2,h:.45,type:'wall'},{x:6.7,y:9.6,r:.5,type:'deadTree'},{x:12,y:6.7,w:2.1,h:.55,type:'log'}],fires:[{x:3,y:10.4,r:.6},{x:10.9,y:2.5,r:.6},{x:18,y:2.2,r:.8},{x:17.7,y:10.3,r:.65}]};
LAYOUTS['bolspock-embers']={id:'bolspock-embers',name:'Doanh trại rực lửa',theme:'war',seed:96717,obstacles:[{x:7.1,y:2.7,r:.65,type:'deadTree'},{x:12,y:10,r:.7,type:'deadTree'},{x:18.3,y:7.5,r:.7,type:'rock'},{x:2.1,y:10.2,r:.65,type:'rock'},{x:9.1,y:9.5,w:1.5,h:.4,type:'wall'},{x:11.4,y:2.2,r:.6,type:'rock'},{x:5.2,y:4.3,w:1.8,h:.5,type:'log'}],fires:[{x:5.8,y:4.3,r:.65},{x:15.5,y:10.5,r:.8},{x:18,y:3,r:.65},{x:2.2,y:1.4,r:.7}]};
// Frontier atlas sprites stand on the front edge of their ground footprint.
const frontierSolid=(type,x,front,w,h)=>({type,x:x-w/2,y:front-h,w,h});
const crater=(x,y,size)=>({type:'crater',x,y,size,ground:true});
LAYOUTS['frontier-convoy']={
 id:'frontier-convoy',name:'Đoàn xe tiếp tế vỡ nát',theme:'frontier',seed:18725,
 obstacles:[
  frontierSolid('wagon',8,3.5,2.7,1.08),frontierSolid('barrels',12.2,8.8,1.4,.68),
  frontierSolid('wheel',6,9.7,1.1,.45),frontierSolid('grain',14,2.3,1.6,.67),
  frontierSolid('rubble',17,10,1.8,.82),{x:17.5,y:4,r:.6,type:'deadTree'},{x:3,y:2.5,r:.55,type:'rock'}
 ],
 props:[crater(10,6,2.2)],fires:[{x:2,y:10,r:.6},{x:16,y:2,r:.65},{x:18,y:9,r:.5}]
};
LAYOUTS['frontier-craters']={
 id:'frontier-craters',name:'Vành đai hố pháo',theme:'frontier',seed:25187,
 obstacles:[
  frontierSolid('wagon',12.5,9.6,2.5,1.02),frontierSolid('barrels',17.5,7,1.4,.68),
  frontierSolid('rubble',3,3,1.8,.82),frontierSolid('grain',14,11,1.8,.72),
  frontierSolid('wheel',6,8,1.1,.45),{x:7,y:2.8,r:.6,type:'deadTree'},{x:4,y:10,r:.55,type:'rock'}
 ],
 props:[crater(9,6,2.5),crater(15,3,2)],fires:[{x:2,y:1.8,r:.5},{x:10,y:10.8,r:.65},{x:18,y:2,r:.6}]
};
LAYOUTS['frontier-breach']={
 id:'frontier-breach',name:'Chiến lũy gãy',theme:'frontier',seed:36417,
 road:[{x:0,y:9.5},{x:5,y:8},{x:10.5,y:6.5},{x:15.5,y:5.5},{x:20,y:4.8}],
 obstacles:[
  frontierSolid('palisade',6.8,5.2,2.4,.62),frontierSolid('palisade',10.1,3.9,2.5,.66),
  frontierSolid('rubble',9.1,8.9,1.7,.76),frontierSolid('barrels',17.1,9.8,1.4,.68),
  {x:18.2,y:5.9,r:.55,type:'deadTree'},{x:2.6,y:3.3,r:.53,type:'rock'}
 ],
 props:[crater(5.9,11,2.2),crater(13.4,7.3,1.8),crater(17.4,3.1,2.25)],
 fires:[{x:6.9,y:4.7,r:.52},{x:12.7,y:1.8,r:.61},{x:18.7,y:9.9,r:.59}]
};
LAYOUTS['frontier-watchpost']={
 id:'frontier-watchpost',name:'Trạm gác tro tàn',theme:'frontier',seed:40889,
 road:[{x:0,y:6.4},{x:5,y:6.1},{x:9.4,y:6.6},{x:13.7,y:8.4},{x:20,y:9.7}],
 obstacles:[
  frontierSolid('guardhouse',8.4,4.8,2.8,1.12),frontierSolid('wagon',10.7,10.4,2.5,1.06),
  frontierSolid('wheel',8.2,11,1.1,.45),frontierSolid('grain',16.75,3.1,1.5,.63),
  frontierSolid('barrels',17.65,7.6,1.35,.67),{x:3,y:10,r:.53,type:'rock'}
 ],
 props:[crater(6.25,8.8,1.85),crater(13.3,3.1,2.25),crater(16.3,11,1.6)],
 fires:[{x:6.9,y:3.2,r:.55},{x:10.6,y:9.9,r:.72},{x:18.4,y:3.4,r:.63}]
};
const MAWLES_IDS=['mawles-meadow','mawles-lotus','mawles-silverfall','mawles-wildgarden','mawles-sunstone'];
LAYOUTS['mawles-meadow']={id:'mawles-meadow',name:'Đồng hoa Mawles',theme:'mawles',seed:26321,obstacles:[{x:6.5,y:2.8,r:.55,type:'tree'},{x:10.4,y:10.4,r:.6,type:'tree'},{x:16.8,y:3,r:.55,type:'rock'},{x:4.5,y:10,r:.45,type:'rock'}],props:[{x:2,y:3,type:'antiqueLamp',size:1.8},{x:9,y:10.5,type:'flowers',size:1.2},{x:16,y:1.8,type:'flowers',size:1.3}]};
LAYOUTS['mawles-lotus']={id:'mawles-lotus',name:'Bờ hồ sen Mawles',theme:'mawles',seed:29612,obstacles:[{x:6,y:2.6,r:.55,type:'tree'},{x:11,y:9.8,r:.5,type:'rock'},{x:17.2,y:8.6,r:.6,type:'tree'}],props:[{x:2,y:2,type:'lotus',size:1.5},{x:15,y:2,type:'antiqueLamp',size:1.7},{x:5,y:9.5,type:'flowers',size:1}]};
LAYOUTS['mawles-silverfall']={id:'mawles-silverfall',name:'Chân thác Ngân Lưu',theme:'mawles',meadowStyle:'waterfall',waterfallBackdrop:{x:.25,y:-.35,w:8.8,h:3.79},seed:31621,obstacles:[{x:.5,y:.45,w:7.7,h:2.4,type:'lotusLake'},{x:8.8,y:2.6,r:.5,type:'rock'},{x:12.6,y:9.8,r:.65,type:'rock'},{x:18.2,y:10.5,r:.5,type:'tree',height:2.7}],props:[{x:8.5,y:3.4,type:'flowerBush',size:1.1,variant:0},{x:2,y:10,type:'antiqueLamp',size:1.8},{x:9,y:10.7,type:'flowerBush',size:1.2,variant:2},{x:16.8,y:2,type:'shrub',size:1.2},{x:18.2,y:3.5,type:'flowers',size:1.3,variant:1},{x:1.2,y:9,type:'flowers',size:1.2,variant:0}]};
LAYOUTS['mawles-wildgarden']={id:'mawles-wildgarden',name:'Vườn Hoa Lãng Quên',theme:'mawles',meadowStyle:'garden',seed:33781,obstacles:[{x:2,y:2.7,r:.5,type:'tree',height:3.3},{x:5.3,y:2.8,w:2.1,h:.18,type:'twigFence'},{x:12,y:9.7,w:2.8,h:.18,type:'twigFence'},{x:7.8,y:8.7,w:1.8,h:.55,type:'log'},{x:17.8,y:10.2,r:.5,type:'rock'}],props:[{x:4.7,y:3.3,type:'antiqueLamp',size:1.8},{x:15.5,y:10.7,type:'antiqueLamp',size:1.8},{x:5.4,y:3.5,type:'flowerBush',size:1.2,variant:1},{x:7.4,y:3.6,type:'flowerBush',size:1,variant:2},{x:12.1,y:10.7,type:'flowerBush',size:1.1,variant:0},{x:14,y:10.7,type:'flowerBush',size:1.2,variant:1},{x:18.2,y:2.2,type:'flowerBush',size:1.4,variant:2},{x:1.2,y:10.5,type:'shrub',size:1.2}]};
LAYOUTS['mawles-sunstone']={id:'mawles-sunstone',name:'Bãi Đá Hoa Nắng',theme:'mawles',meadowStyle:'stone',seed:35117,obstacles:[{x:8,y:3.4,r:.7,type:'rock',variant:1},{x:12.5,y:8.7,r:.7,type:'rock'},{x:17.8,y:2.3,r:.45,type:'rock',variant:1},{x:5.5,y:9,w:1.8,h:.55,type:'log'},{x:1.7,y:2.5,r:.5,type:'tree',height:3},{x:18.4,y:10.6,r:.45,type:'tree',height:2.8}],props:[{x:7.1,y:3.8,type:'flowerBush',size:1,variant:0},{x:13.5,y:9.2,type:'flowerBush',size:1.2,variant:1},{x:18.5,y:3.1,type:'flowerBush',size:.95,variant:0},{x:5,y:10,type:'shrub',size:1.2},{x:4,y:2,type:'flowers',size:1.4,variant:0},{x:17,y:10.8,type:'flowers',size:1.2,variant:1}]};
const CAVE_IDS=['cave-grotto','cave-veins'];
LAYOUTS['cave-grotto']={
 id:'cave-grotto',name:'Lòng hang Lam Thạch',theme:'cave',seed:31431,
 obstacles:[{type:'caveWall',x:7.4,y:1,w:2.5,h:2},{type:'caveWall',x:10.2,y:8.8,w:4.7,h:1.7},
  {type:'caveWall',x:16.2,y:2.5,w:2.1,h:1.3},{type:'rock',x:4.9,y:9.8,r:.6}],
 props:[{type:'caveCrystal',x:8.15,y:3.25,variant:1},{type:'caveCrystal',x:14.2,y:10.9,variant:3},
  {type:'caveCrystal',x:18.7,y:3.8,variant:2}],
 cavePools:[{x:2,y:1.15,w:3.8,h:1.6},{x:13.9,y:10.75,w:5,h:1}]
};
LAYOUTS['cave-veins']={
 id:'cave-veins',name:'Mạch Nước Ánh Ngọc',theme:'cave',seed:34317,
 obstacles:[{type:'caveWall',x:3.1,y:1.1,w:3.25,h:1.5},{type:'caveWall',x:9.4,y:4.3,w:1.5,h:1.15},
  {type:'caveWall',x:15.6,y:9.1,w:3.1,h:1.4},{type:'rock',x:7.5,y:8.7,r:.6}],
 props:[{type:'caveCrystal',x:5.2,y:2.9,variant:2},{type:'caveCrystal',x:16.5,y:10.9,variant:3},
  {type:'caveCrystal',x:12.8,y:1.7,variant:0}],
 cavePools:[{x:9,y:.8,w:5,h:1.2},{x:2.3,y:9.8,w:3.6,h:1.5}]
};
const DEEP_CAVE_IDS=['cave-amethyst','cave-copper-vault'];
LAYOUTS['cave-amethyst']={id:'cave-amethyst',name:'Khoang Tử Tinh',theme:'cave',deepCave:true,seed:36147,
 obstacles:[{type:'caveSpire',x:8.1,y:4.5,r:1,size:2,variant:1},
  {type:'caveSpire',x:13.2,y:9.5,r:1.1,size:2.3,variant:1},{type:'caveSpire',x:17.6,y:6.1,r:.85,size:1.7,variant:0},
  {type:'caveWall',x:1.8,y:1.1,w:5.3,h:1.5},{type:'caveWall',x:13.5,y:1.3,w:3.1,h:1.15}],
 props:[{type:'caveCrystal',x:3.2,y:3.2,size:1.55,variant:0},{type:'caveCrystal',x:10.2,y:10.7,size:1.5,variant:1},
  {type:'caveCrystal',x:19,y:3.3,size:1.35,variant:1}],
 cavePools:[{x:1,y:9.5,w:3.8,h:1.85},{x:16.6,y:9.2,w:3,h:2.1}]
};
LAYOUTS['cave-copper-vault']={id:'cave-copper-vault',name:'Hành Lang Mạch Đồng',theme:'cave',deepCave:true,seed:38273,
 obstacles:[{type:'caveSpire',x:6.7,y:9.1,r:1,size:2,variant:0},
  {type:'caveSpire',x:12.9,y:4,r:1.15,size:2.3,variant:1},{type:'caveSpire',x:17.4,y:8.6,r:.9,size:1.8,variant:1},
  {type:'caveWall',x:6.5,y:1.1,w:4.4,h:1.3},{type:'caveWall',x:9.7,y:9.6,w:4.7,h:1.1}],
 props:[{type:'caveCrystal',x:3,y:4,size:1.45,variant:1},{type:'caveCrystal',x:9.3,y:3.5,size:1.25,variant:0},
  {type:'caveCrystal',x:15.6,y:10.8,size:1.55,variant:0}],
 cavePools:[{x:.9,y:1.2,w:4.1,h:1.6},{x:15.8,y:1,w:3.65,h:1.5}]
};
const TOMB_HALL='tomb-hall',TOMB_SANCTUM='tomb-sanctum';
LAYOUTS[TOMB_HALL]={id:TOMB_HALL,name:'Hành lang Hộ Mộ',theme:'tomb',seed:30523,
 obstacles:[{type:'pillar',x:6.9,y:4.7,r:.55},{type:'pillar',x:6.9,y:9.5,r:.55},
  {type:'rock',x:13.6,y:2.3,r:.63},{type:'wall',x:11.7,y:9.4,w:3.1,h:.6}]};
LAYOUTS[TOMB_SANCTUM]={id:TOMB_SANCTUM,name:'Điện Tattankhamun',theme:'tomb',tombBoss:true,seed:30612,
 obstacles:[{type:'pillar',x:4.3,y:2.4,r:.56},{type:'pillar',x:8.2,y:2.3,r:.56},
  {type:'pillar',x:16.8,y:2.4,r:.56},{type:'pillar',x:16.7,y:9.8,r:.56},
  {type:'wall',x:11.7,y:10,w:2.8,h:.55}]};
LAYOUTS['vale-fern-court']={
 id:'vale-fern-court',name:'Sân Dương Xỉ',theme:'beast-vale',seed:53071,
 trails:[[[0,8],[6,6],[11,5.8],[15,5.9],[20,4.9]],[[5.7,12],[8,9.2],[11,5.8],[14,0]]],
 obstacles:[{x:7.6,y:3,r:.65,type:'tree'},{x:11.2,y:9.4,r:.62,type:'rock'},{x:17.3,y:2.3,r:.64,type:'tree'},{x:4.7,y:10.45,r:.44,type:'rock'}]
};
LAYOUTS['vale-stone-pen']={
 id:'vale-stone-pen',name:'Khoảnh Đá Canh Thú',theme:'beast-vale',seed:54843,
 trails:[[[0,6],[4,6.4],[9.8,6.9],[14.2,6.1],[20,7.35]],[[6.4,1],[7,5.8],[9.8,6.9],[12.1,11.9]]],
 obstacles:[{x:8,y:2.6,w:3,h:.7,type:'ruin'},{x:8.9,y:9.1,w:2.15,h:.65,type:'ruin'},{x:14,y:2.6,r:.56,type:'rock'},{x:16.7,y:10.1,r:.63,type:'tree'}]
};
const VALE_IDS=['vale-fern-court','vale-stone-pen'];
const FRONTIER_IDS=Object.keys(LAYOUTS).filter(id=>LAYOUTS[id].theme==='frontier');
const FOREST_IDS=Object.keys(LAYOUTS).filter(id=>!['swamp','war','frontier','mawles','cave','tomb','beast-vale'].includes(LAYOUTS[id].theme)),SWAMP_IDS=Object.keys(LAYOUTS).filter(id=>LAYOUTS[id].theme==='swamp'),WAR_IDS=Object.keys(LAYOUTS).filter(id=>LAYOUTS[id].theme==='war');
function get(id){const layout=LAYOUTS[id]||LAYOUTS[DEFAULT];return {...layout,...(layout.road?{road:layout.road.map(p=>({...p}))}:{}),obstacles:layout.obstacles.map(o=>({...o})),fires:(layout.fires||[]).map(f=>({...f})),props:(layout.props||[]).map(p=>({...p}))};}
function blocksPoint(obstacles,p,padding=0){
 return obstacles.some(o=>o.r?Math.hypot(p.x-o.x,p.y-o.y)<o.r+padding:
  p.x>o.x-padding&&p.x<o.x+o.w+padding&&p.y>o.y-padding&&p.y<o.y+o.h+padding);
}
function choose(random=Math.random){const n=Number(random());return FOREST_IDS[Math.floor(Math.max(0,Math.min(.999999,Number.isFinite(n)?n:0))*FOREST_IDS.length)];}
function chooseForZone(zoneId,random=Math.random){if(zoneId==='lake-tomb')return TOMB_HALL;if(zoneId==='beast-vale')return VALE_IDS[root.RemnantRules.rollInt(0,VALE_IDS.length-1,random)];if(zoneId==='mawles-cave-depths')return DEEP_CAVE_IDS[root.RemnantRules.rollInt(0,DEEP_CAVE_IDS.length-1,random)];if(zoneId==='mawles-cave')return CAVE_IDS[root.RemnantRules.rollInt(0,CAVE_IDS.length-1,random)];if(zoneId==='mawles')return MAWLES_IDS[root.RemnantRules.rollInt(0,MAWLES_IDS.length-1,random)];if(zoneId==='frontier')return FRONTIER_IDS[root.RemnantRules.rollInt(0,FRONTIER_IDS.length-1,random)];if(zoneId==='bolspock')return WAR_IDS[root.RemnantRules.rollInt(0,WAR_IDS.length-1,random)];if(zoneId!=='taxorr')return zoneId==='irrowa'?choose(random):DEFAULT;return SWAMP_IDS[root.RemnantRules.rollInt(0,SWAMP_IDS.length-1,random)];}
function oval(g,x,y,rx,ry,color){g.fillStyle=color;g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill();}
// Shared creature art in map metres and arena pixels, without UI or hit geometry.
function drawCreature(g,species,x,y,size=1,time=0,boss=false){
 if(!['bat','crocodile','darktree','bird','infected','darkSorcerer'].includes(species))return false;g.save();g.translate(x,y);g.scale(size,size);oval(g,.03,.12,.5,.17,'#0b1e1c80');
 if(species==='bat'){const wing=.09*Math.sin(time/140);g.fillStyle=boss?'#23182f':'#49344e';g.strokeStyle=boss?'#bc75d4':'#a178a6';g.lineWidth=.025;for(const side of [-1,1]){g.beginPath();g.moveTo(0,-.75);g.quadraticCurveTo(side*.5,-1.45-wing,side*.95,-.9+wing);g.lineTo(side*.7,-.7);g.lineTo(side*.57,-.86);g.lineTo(side*.38,-.58);g.lineTo(side*.2,-.72);g.closePath();g.fill();g.stroke();}oval(g,0,-.65,.19,.4,boss?'#42284e':'#6a5269');g.fillStyle='#937b91';g.beginPath();g.moveTo(-.2,-.93);g.lineTo(-.18,-1.23);g.lineTo(0,-1.01);g.lineTo(.18,-1.23);g.lineTo(.2,-.93);g.fill();oval(g,-.07,-.92,.035,.035,boss?'#ff6b62':'#edb4cd');oval(g,.07,-.92,.035,.035,boss?'#ff6b62':'#edb4cd');}
 if(species==='crocodile'){g.fillStyle=boss?'#657343':'#4d6d4b';g.beginPath();g.moveTo(-.4,-.28);g.lineTo(-1,-.35);g.lineTo(-.55,-.6);g.lineTo(.45,-.65);g.lineTo(1.03,-.4);g.lineTo(.95,-.18);g.lineTo(.33,-.08);g.closePath();g.fill();for(const xx of [-.35,.32]){oval(g,xx,-.06,.16,.12,'#39543d');oval(g,xx,-.53,.13,.1,'#39543d');}g.fillStyle=boss?'#d0b773':'#96aa6b';for(let i=0;i<6;i++){const xx=-.53+i*.19;g.beginPath();g.moveTo(xx,-.55);g.lineTo(xx+.06,-.78);g.lineTo(xx+.16,-.56);g.fill();}oval(g,.63,-.48,.07,.06,'#dbc7d7');oval(g,.65,-.48,.025,.05,'#6f385f');g.strokeStyle='#1e352b';g.lineWidth=.035;g.beginPath();g.moveTo(.4,-.27);g.lineTo(.98,-.31);g.stroke();g.fillStyle='#c7c4a3';for(let i=0;i<5;i++)g.fillRect(.45+i*.1,-.29,.035,.08);oval(g,-.2,-.4,.06,.04,'#94719a');oval(g,.1,-.32,.045,.035,'#b48db4');}
 if(species==='darktree'){g.strokeStyle='#303b32';g.lineWidth=.13;g.lineCap='round';g.beginPath();g.moveTo(0,-.1);g.lineTo(-.45,.15);g.moveTo(0,-.1);g.lineTo(.5,.1);g.moveTo(-.03,-.55);g.lineTo(-.55,-1.1);g.lineTo(-.65,-1.4);g.moveTo(.05,-.8);g.lineTo(.55,-1.2);g.lineTo(.65,-1.45);g.moveTo(0,-1.05);g.lineTo(-.12,-1.65);g.stroke();g.fillStyle='#4a473a';g.beginPath();g.moveTo(-.3,.05);g.lineTo(-.2,-1.35);g.lineTo(.15,-1.5);g.lineTo(.33,.05);g.fill();for(const [xx,yy]of [[-.5,-1.25],[.45,-1.35],[-.1,-1.6]])oval(g,xx,yy,.28,.14,'#283e35');oval(g,0,-.55,.1,.2,'#8c669c');oval(g,-.12,-1.03,.04,.055,'#b49cc9');oval(g,.13,-1.03,.04,.055,'#b49cc9');}
 if(species==='bird'){const flap=Math.sin(time/160)*.15;g.fillStyle='#514b66';g.strokeStyle='#999083';g.lineWidth=.025;for(const side of [-1,1]){g.beginPath();g.moveTo(0,-.65);g.lineTo(side*.75,-1.15-flap);g.lineTo(side*.9,-.72+flap);g.lineTo(side*.63,-.75);g.lineTo(side*.67,-.55);g.lineTo(side*.38,-.62);g.lineTo(side*.25,-.4);g.closePath();g.fill();g.stroke();}oval(g,0,-.55,.25,.36,'#746878');oval(g,.14,-.91,.19,.17,'#8d828b');g.fillStyle='#d6b36c';g.beginPath();g.moveTo(.28,-.95);g.lineTo(.58,-.87);g.lineTo(.28,-.82);g.fill();oval(g,.2,-.95,.035,.04,'#d6a1e2');g.strokeStyle='#d9c397';g.lineWidth=.04;for(const xx of [-.1,.13]){g.beginPath();g.moveTo(xx,-.25);g.lineTo(xx+.02,-.04);g.lineTo(xx+.12,-.02);g.stroke();}}
 if(species==='infected'){g.fillStyle='#273530';g.fillRect(-.2,-.18,.14,.3);g.fillRect(.07,-.18,.14,.3);g.fillStyle='#657261';g.beginPath();g.moveTo(-.23,-.85);g.lineTo(.23,-.85);g.lineTo(.31,-.14);g.lineTo(-.31,-.14);g.closePath();g.fill();g.fillStyle='#a99d75';g.fillRect(-.28,-.3,.55,.07);oval(g,0,-1.02,.18,.22,'#b8a184');g.fillStyle='#8d579c';g.beginPath();g.ellipse(0,-1.02,.18,.22,0,-Math.PI/2,Math.PI/2);g.closePath();g.fill();g.fillStyle='#87907b';g.fillRect(-.21,-1.26,.42,.1);g.strokeStyle='#c6cbb9';g.lineWidth=.06;g.beginPath();g.moveTo(.33,-.35);g.lineTo(.57,-.94);g.stroke();g.fillStyle='#414b41';g.fillRect(-.46,-.67,.2,.4);oval(g,.08,-1.04,.025,.03,'#e1bee4');}
 if(species==='darkSorcerer'){g.fillStyle='#292335';g.beginPath();g.moveTo(-.19,-.92);g.lineTo(.18,-.92);g.lineTo(.38,.06);g.lineTo(-.38,.06);g.closePath();g.fill();g.strokeStyle='#76588c';g.lineWidth=.055;g.beginPath();g.moveTo(0,-.87);g.lineTo(.03,.02);g.stroke();oval(g,0,-1.11,.22,.26,'#3d304d');oval(g,.01,-1.08,.12,.16,'#191f25');oval(g,-.04,-1.1,.025,.025,'#dba5ef');oval(g,.07,-1.1,.025,.025,'#dba5ef');g.strokeStyle='#8b7561';g.lineWidth=.055;g.beginPath();g.moveTo(.43,.02);g.lineTo(.43,-1.4);g.stroke();oval(g,.43,-1.45,.11,.14,'#ac83ca');}
 g.restore();return true;
}
function drawDeadTree(g,x,y,size=1,fallen=false){g.save();g.translate(x,y);g.scale(size,size);g.strokeStyle='#202d2988';g.lineWidth=.25;g.beginPath();g.moveTo(-.45,.1);g.lineTo(.65,.2);g.stroke();if(fallen){g.strokeStyle='#635f48';g.lineWidth=.28;g.beginPath();g.moveTo(-.75,-.2);g.lineTo(.65,-.45);g.stroke();g.strokeStyle='#948368';g.lineWidth=.05;g.beginPath();g.moveTo(-.65,-.24);g.lineTo(.6,-.48);g.moveTo(-.15,-.3);g.lineTo(-.3,-.7);g.stroke();}else{g.strokeStyle='#635e4c';g.lineWidth=.18;g.lineCap='round';g.beginPath();g.moveTo(0,.1);g.lineTo(-.03,-1.65);g.moveTo(0,-.7);g.lineTo(-.65,-1.2);g.lineTo(-.8,-1.65);g.moveTo(-.45,-1.07);g.lineTo(-.7,-.95);g.moveTo(0,-1.15);g.lineTo(.55,-1.6);g.lineTo(.6,-1.95);g.moveTo(-.03,-1.4);g.lineTo(-.25,-1.95);g.stroke();g.strokeStyle='#a4936d70';g.lineWidth=.035;g.beginPath();g.moveTo(.03,-.2);g.lineTo(.02,-1.5);g.stroke();}g.restore();}
function drawBoulder(g,x,y,size=1,r=.6){g.save();g.translate(x,y);g.scale(size,size);oval(g,.12,.13,r+.25,r*.38,'#10171870');g.fillStyle='#686e69';g.beginPath();g.moveTo(-r,.12);g.lineTo(-r*.7,-r*.7);g.lineTo(r*.35,-r*1.1);g.lineTo(r,-r*.35);g.lineTo(r*.85,.2);g.closePath();g.fill();g.fillStyle='#93978a';g.beginPath();g.moveTo(-r*.7,-r*.7);g.lineTo(r*.35,-r*1.1);g.lineTo(r*.15,-r*.15);g.closePath();g.fill();g.restore();}
function drawWoundedIvan(g,x,y,size=1){g.save();g.translate(x,y);g.scale(size,size);oval(g,-.02,.15,.55,.19,'#10191799');g.strokeStyle='#343e35';g.lineWidth=.16;g.lineCap='round';g.beginPath();g.moveTo(.06,-.1);g.lineTo(-.33,-.04);g.lineTo(-.52,.16);g.moveTo(.1,-.09);g.lineTo(-.03,.13);g.lineTo(.18,.22);g.stroke();g.fillStyle='#7a8672';g.beginPath();g.moveTo(-.16,-.17);g.lineTo(-.02,-.78);g.lineTo(.32,-.78);g.lineTo(.29,-.14);g.closePath();g.fill();g.fillStyle='#8c4842';g.fillRect(-.02,-.42,.2,.17);g.strokeStyle='#c6ac89';g.lineWidth=.11;g.beginPath();g.moveTo(.28,-.64);g.lineTo(.31,-.39);g.lineTo(.02,-.37);g.moveTo(-.06,-.62);g.lineTo(-.33,-.28);g.lineTo(-.35,.04);g.stroke();oval(g,.01,-.37,.09,.065,'#d0b793');oval(g,.19,-.98,.18,.21,'#c7b18c');g.fillStyle='#929b80';g.fillRect(-.01,-1.18,.41,.12);g.fillStyle='#d6bc7a';g.fillRect(.15,-1.16,.06,.07);g.restore();}
function drawWarFire(g,x,y,size=1,time=0){if(root.RemnantWorldArt?.fire(g,x,y,size,time))return;g.save();g.translate(x,y);g.scale(size,size);oval(g,0,.06,1.1,.52,'#161817b0');oval(g,0,-.02,.83,.34,'#803f244c');for(let i=0;i<3;i++){const xx=(i-1)*.32,w=.25+.04*Math.sin(time/180+i),h=.9+.2*Math.sin(time/130+i*2);g.fillStyle=i===1?'#ffb047':'#ed6c2c';g.beginPath();g.moveTo(xx-w,.03);g.quadraticCurveTo(xx-w*.6,-h*.5,xx+.1*Math.sin(time/180+i),-h);g.quadraticCurveTo(xx+w*.7,-h*.5,xx+w,.03);g.closePath();g.fill();g.fillStyle='#ffe1a0';g.beginPath();g.moveTo(xx-w*.5,.02);g.quadraticCurveTo(xx,-h*.8,xx+w*.45,.02);g.fill();}for(let i=0;i<3;i++){const t=((time/2500+i*.3)%1),xx=Math.sin(i+time/1200)*.15;oval(g,xx,-1-t*1.4,.3+t*.2,.22+t*.1,`rgba(31,30,35,${.3*(1-t)})`);}g.restore();}
root.RemnantArenas={VALE_IDS,TOMB_SANCTUM,MAWLES_IDS,CAVE_IDS,DEFAULT,LAYOUTS,FOREST_IDS,SWAMP_IDS,WAR_IDS,FRONTIER_IDS,get,blocksPoint,choose,chooseForZone,drawCreature,drawDeadTree,drawBoulder,drawWoundedIvan,drawWarFire};
})(globalThis);

;
/* quests.js */
(function(root){
'use strict';
const R=root.RemnantRules,esc=R.escapeHTML;
const QUEST_ITEM_DROP_CHANCE=.65;
const CHAIN=['duty-west','duty-hunt','duty-report','duty-intel','duty-arm'];
const SUPPLY_CHAIN=['supply-materials','supply-axes','supply-report','supply-remy','supply-meat'];
const FOREST_CHAIN=['forest-report','forest-vargan','forest-medic','forest-spores','forest-medicine'];
const REAR_CHAIN=['rear-report','rear-recon','rear-intel','rear-medic','rear-spores','rear-bile','rear-medicine','rear-route','rear-krokk','rear-return'];
const COORDINATION_CHAIN=['coord-report','coord-soldiers','coord-blood','coord-return','coord-birds','coord-meat','coord-findings','coord-clearance'];
const FRONTIER_CHAIN=['frontier-orders','frontier-route','frontier-supplies','frontier-dispatches','frontier-investigate','frontier-leopards','frontier-fang','frontier-repairs','frontier-infantry','frontier-tracks','frontier-bear','frontier-report'];
const MAWLES_CHAIN=['mawles-orders','mawles-lotus','mawles-water','mawles-lions','mawles-fur','mawles-monkeys','mawles-stones','mawles-cave','mawles-clearance','mawles-report'];
const ARRAGONA_CHAIN=['arragona-orders','arragona-traces','arragona-patrol','arragona-shells','arragona-upper-water','arragona-clear-cave','arragona-residue','arragona-branches','arragona-scorpion','arragona-report'];
const CHAINS={soldierDuty:{ids:CHAIN,name:'Nghĩa vụ người lính',number:1},solgaardSupply:{ids:SUPPLY_CHAIN,name:'Tiếp tế cho Solgaard',number:2},deepForest:{ids:FOREST_CHAIN,name:'Hiểm họa rừng sâu',number:3,minLevel:10},rearSupport:{ids:REAR_CHAIN,name:'Hỗ trợ Hậu tuyến',number:4},rearCoordination:{ids:COORDINATION_CHAIN,name:'Điều phối Hậu tuyến',number:5},frontierDefense:{ids:FRONTIER_CHAIN,name:'Giữ lấy Biên cương',number:6,minLevel:19},mawlesResearch:{ids:MAWLES_CHAIN,name:'Bí mật dưới hồ sen',number:7,minLevel:26},arragonaWater:{ids:ARRAGONA_CHAIN,name:'Mạch nước dưới Arragona',number:8,minLevel:35}};
const DEFINITIONS={};
const chapters=[
 {title:'Kiểm tra cổng Tây',npcId:'cedric',npcName:'Tướng Quân Cedric',turnInNpcId:'anderson',turnInNpcName:'Anderson',kind:'talk',required:1,objective:'Gặp Anderson tại cổng Tây Thành Solgaard',intro:'Các doanh trại vòng ngoài đã thất thủ. Binh sĩ bị thương đang rút về Solgaard, và quân y vẫn còn ngoài thành. Ta cần ngươi ra cổng Tây, gặp Anderson và kiểm tra tình hình ngay.',readyText:'Quân do thám vẫn chưa phát hiện động tĩnh mới. Kinh thành tạm thời ổn, nhưng đường về của quân y đang bị sói và cướp rừng đe dọa.',rewards:[{type:'xp',amount:25},{type:'relz',amount:10}]},
 {title:'Mở đường cho quân y',npcId:'anderson',npcName:'Anderson',kind:'cull',zoneId:'irrowa',required:6,objectives:[{target:'wolf',required:3},{target:'bandit',required:3}],intro:'Quân y đang trở về từ vùng chiến trận. Sói và cướp rừng khiến họ không thể đi qua Irrawa an toàn. Hãy hạ 3 Sói Irrowa và 3 Cướp rừng, rồi trở lại báo cáo với ta.',readyText:'Con đường đã an toàn hơn. Nhờ ngươi, các quân y có thể đưa người bị thương về Solgaard. Hãy mang tình hình này báo lại cho tướng quân.',rewards:[{type:'xp',amount:300},{type:'relz',amount:100},{type:'item',id:'heal',amount:3}]},
 {title:'Báo cáo về Cedric',npcId:'anderson',npcName:'Anderson',turnInNpcId:'cedric',turnInNpcName:'Tướng Quân Cedric',kind:'talk',required:1,objective:'Báo cáo tình hình cổng Tây cho Tướng Quân Cedric',intro:'Hãy báo lại với Tướng Quân Cedric: quân do thám chưa thấy động tĩnh bất thường, và mối đe dọa đối với quân y trên đường rừng đã được xử lý.',readyText:'Ngươi đã làm tốt nhiệm vụ. Nhưng quân do thám vừa báo một vấn đề cấp bách khác: mật báo của họ đã bị mất trong rừng.',rewards:[{type:'xp',amount:25},{type:'relz',amount:10}]},
 {title:'Thu hồi mật báo',npcId:'cedric',npcName:'Tướng Quân Cedric',turnInNpcId:'anderson',turnInNpcName:'Anderson',kind:'drop',zoneId:'irrowa',required:3,eligible:['bandit','archer','shaman'],objective:'Thu thập 3 Mảnh Mật Báo tại rừng Irrawa',intro:'Quân do thám đã đánh mất mật báo trong Irrawa. Có thể nó đã rơi vào tay Cướp rừng, Cung thủ lưu vong hoặc Pháp sư hoang dã. Hãy thu hồi 3 Mảnh Mật Báo từ chúng và đưa cho Anderson.',readyText:'Ba mảnh đã đầy đủ. Ta sẽ chuyển mật báo cho tướng quân ngay. Hãy trở lại gặp Cedric để nhận chỉ thị tiếp theo.',rewards:[{type:'xp',amount:300},{type:'relz',amount:100},{type:'item',id:'heal',amount:3}]},
 {title:'Chuẩn bị chiến đấu',npcId:'cedric',npcName:'Tướng Quân Cedric',turnInNpcId:'arch',turnInNpcName:'Thợ rèn Arch',kind:'talk',required:1,objective:'Gặp Thợ rèn Arch để chuẩn bị vũ khí',intro:'Ta đã đọc mật báo. Từ lúc này, hãy cảnh giác cao độ và sẵn sàng cho bất cứ bất trắc nào. Đến gặp Thợ rèn Arch, ông ấy sẽ chuẩn bị một vũ khí phù hợp cho ngươi.',readyText:'Cedric đã dặn ta chuẩn bị cho ngươi. Cầm lấy vũ khí này và giữ nó thật tốt. Ngươi đã hoàn thành tuyến nhiệm vụ Nghĩa vụ người lính.',rewards:[{type:'xp',amount:100},{type:'relz',amount:50},{type:'classWeapon',level:5,rarity:'Uncommon',amount:1},{type:'companionToken',amount:1}]}
];
chapters.forEach((d,i)=>DEFINITIONS[CHAIN[i]]={...d,id:CHAIN[i],name:d.title,chain:'soldierDuty',chainName:'Nghĩa vụ người lính',stage:i+1,type:'main',repeatable:false,previous:CHAIN[i-1]||null});
DEFINITIONS['duty-intel'].dropChance=QUEST_ITEM_DROP_CHANCE;
DEFINITIONS['duty-intel'].questItem={id:'intel-fragment',name:'Mảnh Mật Báo',icon:'▤',description:'Mảnh mật báo của quân do thám Tebacia. Thu thập đủ 3 mảnh và giao cho Anderson. Vật phẩm nhiệm vụ, không thể bán.'};
const supplyChapters=[
 {title:'Nguyên liệu cho lò rèn',npcId:'arch',npcName:'Thợ rèn Arch',kind:'materials',required:40,objectives:[{material:'wood',required:20},{material:'stone',required:20}],intro:'Binh khí trong kho đang cạn dần. Ta cần 20 Gỗ và 20 Đá để rèn thêm vũ khí cho quân giữ thành. Ngươi có thể tìm chúng ở rừng Irrawa hoặc đầm lầy Taxorr. Mang nguyên liệu về đây cho ta.',readyText:'Đủ cả Gỗ lẫn Đá rồi. Nhờ có ngươi, lò rèn sẽ lại đỏ lửa. Cầm lấy mấy bình Tiểu linh lộ này để dùng trên đường.',rewards:[{type:'xp',amount:150},{type:'relz',amount:100},{type:'item',id:'energy',amount:3}]},
 {title:'Binh khí cũ, thép mới',npcId:'arch',npcName:'Thợ rèn Arch',kind:'drop',zoneId:'taxorr',eligible:['lumberjack'],dropChance:QUEST_ITEM_DROP_CHANCE,required:5,objective:'Thu thập 5 Rìu Rỉ sét từ Lâm tặc tại đầm lầy Taxorr',questItem:{id:'rusty-axe',name:'Rìu Rỉ sét',icon:'⚒',description:'Chiếc rìu cũ lấy từ Lâm tặc ở Taxorr. Mang 5 chiếc về cho Thợ rèn Arch nung chảy. Vật phẩm nhiệm vụ, không thể bán.'},intro:'Chừng đó nguyên liệu vẫn chưa đủ để tích trữ lâu dài. Bọn Lâm tặc ở Taxorr dùng những chiếc rìu cũ, nhưng thép bên trong vẫn còn dùng được. Hãy mang về 5 Rìu Rỉ sét để ta nung chảy.',readyText:'Những chiếc rìu này đã gỉ bên ngoài, nhưng vẫn còn đủ thép tốt. Ta đã chuẩn bị cho ngươi một chiếc áo giáp phù hợp. Hãy mặc nó khi lên đường.',rewards:[{type:'xp',amount:350},{type:'relz',amount:175},{type:'classGear',slot:'armor',level:5,rarity:'Uncommon',amount:1}]},
 {title:'Báo cáo ở cổng Tây',npcId:'arch',npcName:'Thợ rèn Arch',turnInNpcId:'anderson',turnInNpcName:'Anderson',kind:'talk',required:1,objective:'Gặp Anderson tại Thành Solgaard để nghe báo cáo',intro:'Lò rèn đã có nguyên liệu, nhưng đó chưa phải việc cấp bách duy nhất trong thành. Anderson đang chờ người tới nghe báo cáo. Hãy gặp anh ấy ở cổng Tây.',readyText:'Ngươi tới đúng lúc. Binh khí đã được lo liệu, nhưng lương thực trong thành đang thiếu trầm trọng. Ta cần nhờ ngươi thêm một việc.',rewards:[{type:'xp',amount:50},{type:'relz',amount:25}]},
 {title:'Lương thực cho Solgaard',npcId:'anderson',npcName:'Anderson',turnInNpcId:'remy',turnInNpcName:'Đầu bếp Rémy',kind:'talk',required:1,objective:'Gặp Đầu bếp Rémy tại Thành Solgaard',intro:'Kho lương của Solgaard vơi đi từng ngày. Rémy hiểu rõ tình hình nhà bếp hơn bất kỳ ai. Mau đến gặp đầu bếp, xem anh ấy cần chúng ta giúp điều gì.',readyText:'Anderson nhờ ngươi tới sao? Nhà bếp đúng là đang thiếu nguyên liệu. Nhưng trước tiên, ta có một chuyện muốn nói riêng với ngươi...',rewards:[{type:'xp',amount:50},{type:'relz',amount:25}]},
 {title:'Hương vị đầm lầy',npcId:'remy',npcName:'Đầu bếp Rémy',kind:'drop',zoneId:'taxorr',eligible:['crocodile','krokk'],dropChance:QUEST_ITEM_DROP_CHANCE,required:10,objective:'Thu thập 10 Thịt Cá Sấu từ cá sấu tại đầm lầy Taxorr',questItem:{id:'crocodile-meat',name:'Thịt Cá Sấu',icon:'♨',description:'Thịt lấy từ cá sấu tại Taxorr. Mang đủ 10 miếng về cho Đầu bếp Rémy. Vật phẩm nhiệm vụ, không thể bán.'},intro:'Nói nhỏ thôi nhé... Ta vẫn luôn ao ước được biết thịt cá sấu có hương vị thế nào. Hãy săn cá sấu ở Taxorr và mang về 10 miếng Thịt Cá Sấu. Biết đâu món mới này còn giúp cả thành vượt qua lúc thiếu lương thực.',readyText:'Cuối cùng ta cũng có thể thử món thịt cá sấu! Chừng này đủ để nấu một bữa ra trò. Cảm ơn ngươi đã giúp lò rèn, quân giữ thành và cả nhà bếp. Nhận chiếc mũ này nhé.',rewards:[{type:'xp',amount:450},{type:'relz',amount:275},{type:'classGear',slot:'helmet',level:5,rarity:'Uncommon',amount:1}]}
];
supplyChapters.forEach((d,i)=>DEFINITIONS[SUPPLY_CHAIN[i]]={...d,id:SUPPLY_CHAIN[i],name:d.title,chain:'solgaardSupply',chainName:CHAINS.solgaardSupply.name,stage:i+1,type:'main',repeatable:false,previous:SUPPLY_CHAIN[i-1]||CHAIN.at(-1)});
const forestChapters=[
 {title:'Mật báo từ rừng sâu',npcId:'cedric',npcName:'Tướng Quân Cedric',turnInNpcId:'mickey',turnInNpcName:'Mickey',kind:'talk',required:1,objective:'Gặp Mickey tại Thành Solgaard để hỏi về Sói Vương Vargan',intro:'Ta vừa nhận được mật báo về một thứ quái vật kỳ lạ len lỏi trong rừng Irrowa. Mickey biết rõ dấu vết của con sói vương ở đó. Hãy tìm anh ấy và hỏi xem chuyện gì đang xảy ra.',readyText:'Cedric cử ngươi tới sao? Sói Vương Vargan đang khiến khu rừng trở nên nguy hiểm hơn từng ngày. Ta muốn cùng ngươi xử lý mối họa này.',rewards:[{type:'xp',amount:75},{type:'relz',amount:45}]},
 {title:'Cùng Mickey săn Sói Vương',npcId:'mickey',npcName:'Mickey',kind:'boss',zoneId:'irrowa',eligible:['alpha'],required:1,objective:'Tiêu diệt Sói Vương Vargan tại rừng Irrowa',intro:'Ta sẽ cùng ngươi tham chiến khi gặp Vargan. Hai người sẽ có cơ hội tốt hơn trước nanh vuốt của nó. Hãy tới Irrowa, tìm Sói Vương và tiêu diệt nó; sau đó trở về gặp ta.',readyText:'Vargan đã bị hạ. Cảm ơn ngươi đã cùng ta đối mặt với nó. Cầm lấy vũ khí này, ngươi đã chứng minh mình xứng đáng.',rewards:[{type:'xp',amount:550},{type:'relz',amount:350},{type:'classWeapon',level:10,rarity:'Uncommon',amount:1}]},
 {title:'Vết thương của người đồng hành',npcId:'mickey',npcName:'Mickey',turnInNpcId:'ulricht',turnInNpcName:'Quân y Ulricht',kind:'talk',required:1,objective:'Gặp Quân y Ulricht tại Thành Solgaard để hỏi thuốc chữa cho Mickey',intro:'Ta rất trân trọng sự giúp đỡ của ngươi. Nhưng trận chiến vừa rồi đã để lại một vết thương khá đau. Hãy hỏi Quân y Ulricht xem có phương thuốc nào giúp ta hồi phục không.',readyText:'Mickey bị thương sau trận đấu với Sói Vương sao? Ta có thể bào chế thuốc giảm đau, nhưng cần một loại nguyên liệu từ Taxorr.',rewards:[{type:'xp',amount:75},{type:'relz',amount:45}]},
 {title:'Nấm bào tử kì dị',npcId:'ulricht',npcName:'Quân y Ulricht',kind:'drop',zoneId:'taxorr',eligible:['darktree'],dropChance:QUEST_ITEM_DROP_CHANCE,required:3,objective:'Thu thập 3 Nấm Bào Tử Kì Dị từ Cây Hắc Ám tại đầm lầy Taxorr',questItem:{id:'strange-spore',name:'Nấm Bào Tử Kì Dị',icon:'♠',description:'Nấm mọc trên thân Cây Hắc Ám tại Taxorr. Mang đủ 3 cây nấm về cho Quân y Ulricht để bào chế thuốc cho Mickey. Vật phẩm nhiệm vụ, không thể bán.'},intro:'Trên thân Cây Hắc Ám ở Taxorr có Nấm Bào Tử Kì Dị. Loại nấm này có thể dùng để bào chế thuốc giảm đau. Hãy tiêu diệt chúng và mang về cho ta 3 cây nấm.',readyText:'Đủ nấm rồi. Ta sẽ bào chế ngay một liều thuốc giảm đau cho Mickey. Cảm ơn ngươi đã vượt qua Taxorr để tìm nguyên liệu.',rewards:[{type:'xp',amount:385},{type:'relz',amount:190}]},
 {title:'Mang thuốc về cho Mickey',npcId:'ulricht',npcName:'Quân y Ulricht',turnInNpcId:'mickey',turnInNpcName:'Mickey',kind:'talk',required:1,carriedItem:true,questItem:{id:'pain-medicine',name:'Thuốc giảm đau',icon:'✚',description:'Thuốc do Quân y Ulricht bào chế từ Nấm Bào Tử Kì Dị. Mang tới Mickey tại Thành Solgaard. Vật phẩm nhiệm vụ, không thể bán hoặc sử dụng trong chiến đấu.'},objective:'Mang Thuốc giảm đau của Ulricht tới Mickey tại Thành Solgaard',intro:'Thuốc đã bào chế xong. Cầm lấy liều Thuốc giảm đau này và đem cho Mickey. Hãy nhắn anh ấy nghỉ ngơi để vết thương có thời gian lành lại.',readyText:'Thuốc của Ulricht đây sao? Nhờ ngươi mà ta có thể yên tâm dưỡng thương. Cầm lấy mấy bình Tiểu Hoàn Đan này cho những hành trình sắp tới. Hiểm họa rừng sâu đã được đẩy lùi.',rewards:[{type:'xp',amount:100},{type:'relz',amount:75},{type:'item',id:'heal',amount:3}]}
];
forestChapters.forEach((d,i)=>DEFINITIONS[FOREST_CHAIN[i]]={...d,id:FOREST_CHAIN[i],name:d.title,chain:'deepForest',chainName:CHAINS.deepForest.name,stage:i+1,type:'main',repeatable:false,previous:FOREST_CHAIN[i-1]||SUPPLY_CHAIN.at(-1)});
const rearChapters=[
 {title:'Báo cáo giải phóng Irrowa',npcId:'mickey',npcName:'Mickey',turnInNpcId:'cedric',turnInNpcName:'Tướng Quân Cedric',kind:'talk',required:1,objective:'Báo cáo với Tướng Quân Cedric tại Thành Solgaard về các mối nguy ở Irrowa',intro:'Nhờ ngươi, những mối nguy chính trong rừng Irrowa đã được đẩy lùi. Hãy báo lại kết quả với Tướng Quân Cedric. Ta tin ông ấy vẫn còn việc cần nhờ ngươi.',readyText:'Ngươi đã làm rất tốt ở Irrowa. Nhưng một mật báo vừa được gửi về từ hậu tuyến Bolspock. Tình hình ở đó có vẻ nghiêm trọng hơn chúng ta nghĩ.',rewards:[{type:'xp',amount:100},{type:'relz',amount:75}]},
 {title:'Mật báo từ hậu tuyến',npcId:'cedric',npcName:'Tướng Quân Cedric',turnInNpcId:'ivan',turnInNpcName:'Phó chỉ huy Ivan',kind:'talk',required:1,objective:'Tới Hậu tuyến Bolspock và nghe tình hình từ Phó chỉ huy Ivan',intro:'Hậu tuyến đã gửi mật báo cầu viện, nhưng thông tin bị gián đoạn giữa đường. Hãy tới Bolspock, tìm Phó chỉ huy Ivan và nghe anh ấy báo cáo trực tiếp.',readyText:'Cuối cùng cũng có người từ Solgaard tới... Ta đã bị thương nặng. Tin từ tiền tuyến cũng rơi vào tay địch, còn đồng đội của ta đang bị một thứ kỳ quái kiểm soát.',rewards:[{type:'xp',amount:100},{type:'relz',amount:75}]},
 {title:'Thu hồi mật báo tiền tuyến',npcId:'ivan',npcName:'Phó chỉ huy Ivan',kind:'drop',zoneId:'bolspock',eligible:['poisonSoldier'],dropChance:QUEST_ITEM_DROP_CHANCE,required:5,objective:'Thu thập 5 Mảnh Mật Báo từ Binh Sĩ Nhiễm Độc tại Hậu tuyến Bolspock',questItem:{id:'rear-intel-fragment',name:'Mảnh Mật Báo',icon:'▤',description:'Mảnh mật báo tiền tuyến lấy lại từ Binh Sĩ Nhiễm Độc ở Bolspock. Mang đủ 5 mảnh về cho Phó chỉ huy Ivan. Vật phẩm nhiệm vụ, không thể bán.'},intro:'Những binh sĩ kia từng là đồng đội của ta. Giờ họ không còn nhận ra ai nữa. Hãy tiêu diệt Binh Sĩ Nhiễm Độc và thu hồi 5 Mảnh Mật Báo mà họ đang giữ, rồi mang về cho ta.',readyText:'Đủ năm mảnh rồi. Ta có thể ghép lại tin tức từ tiền tuyến. Nhưng vết thương này... e rằng ta không thể trụ được lâu hơn nếu không có thuốc.',rewards:[{type:'xp',amount:400},{type:'relz',amount:275}]},
 {title:'Tìm thuốc cho Ivan',npcId:'ivan',npcName:'Phó chỉ huy Ivan',turnInNpcId:'ulricht',turnInNpcName:'Quân y Ulricht',kind:'talk',required:1,objective:'Quay về Thành Solgaard, hỏi Quân y Ulricht cách chữa vết thương cho Ivan',intro:'Ngươi hứa sẽ tìm thuốc chữa cho ta sao? Cảm ơn ngươi. Hãy quay về Solgaard và hỏi Quân y Ulricht. Ta sẽ cố giữ hậu tuyến trong lúc chờ ngươi trở lại.',readyText:'Ivan bị thương nặng ở Bolspock sao? Ta sẽ tìm cách cứu anh ấy. Trước hết, ta cần thêm nguyên liệu để bào chế thuốc.',rewards:[{type:'xp',amount:100},{type:'relz',amount:75}]},
 {title:'Nấm cho người giữ hậu tuyến',npcId:'ulricht',npcName:'Quân y Ulricht',kind:'drop',zoneId:'taxorr',eligible:['darktree'],dropChance:QUEST_ITEM_DROP_CHANCE,required:5,objective:'Thu thập 5 Nấm Bào Tử Kì Dị từ Cây Hắc Ám tại Đầm lầy Taxorr',questItem:{id:'rear-strange-spore',name:'Nấm Bào Tử Kì Dị',icon:'♠',description:'Nấm từ Cây Hắc Ám tại Taxorr, dùng cho thuốc chữa Ivan. Mang đủ 5 cây nấm về cho Quân y Ulricht. Vật phẩm nhiệm vụ, không thể bán.'},intro:'Ta vẫn cần Nấm Bào Tử Kì Dị mọc trên Cây Hắc Ám ở Taxorr. Lần này hãy mang về 5 cây nấm; vết thương của Ivan cần một liều thuốc mạnh hơn.',readyText:'Đủ nấm rồi. Nhưng qua những gì ngươi kể, vết thương của Ivan còn nặng hơn của Mickey. Chỉ loại thuốc cũ thôi thì chưa đủ.',rewards:[{type:'xp',amount:400},{type:'relz',amount:275}]},
 {title:'Một phương thuốc mạnh hơn',npcId:'ulricht',npcName:'Quân y Ulricht',kind:'drop',zoneId:'bolspock',eligible:['bird'],dropChance:QUEST_ITEM_DROP_CHANCE,required:5,objective:'Thu thập 5 Mật Biến Dị từ Chim biến dị tại Hậu tuyến Bolspock',questItem:{id:'mutant-bile',name:'Mật Biến Dị',icon:'◈',description:'Mật lấy từ Chim biến dị tại Bolspock. Mang đủ 5 phần về cho Quân y Ulricht để bào chế thuốc mạnh hơn. Vật phẩm nhiệm vụ, không thể bán.'},intro:'Cần một dược chất mạnh hơn để cứu Ivan. Chim biến dị tại Bolspock có Mật Biến Dị dùng được trong bài thuốc này. Hãy mang về cho ta 5 phần mật.',readyText:'Chừng này là đủ. Ta sẽ kết hợp Mật Biến Dị với nấm để bào chế Thuốc Giảm Đau Cực Đại. Hy vọng chúng ta vẫn còn kịp.',rewards:[{type:'xp',amount:450},{type:'relz',amount:300}]},
 {title:'Thuốc cứu người nơi hậu tuyến',npcId:'ulricht',npcName:'Quân y Ulricht',turnInNpcId:'ivan',turnInNpcName:'Phó chỉ huy Ivan',kind:'talk',required:1,carriedItem:true,questItem:{id:'max-pain-medicine',name:'Thuốc Giảm Đau Cực Đại',icon:'✚',description:'Thuốc đặc chế của Quân y Ulricht dành cho Ivan. Mang tới Phó chỉ huy Ivan tại Hậu tuyến Bolspock. Vật phẩm nhiệm vụ, không thể bán hoặc sử dụng trong chiến đấu.'},objective:'Mang Thuốc Giảm Đau Cực Đại tới Phó chỉ huy Ivan tại Hậu tuyến Bolspock',intro:'Thuốc đã bào chế xong. Hãy mang Thuốc Giảm Đau Cực Đại tới Ivan ở Bolspock ngay. Dặn anh ấy nghỉ ngơi để thuốc có thời gian phát huy tác dụng.',readyText:'Ngươi đã trở lại... Thuốc của Ulricht đây sao? Ta thấy cơn đau dịu đi rồi. Cảm ơn ngươi đã không bỏ mặc những người ở hậu tuyến.',rewards:[{type:'xp',amount:125},{type:'relz',amount:80}]},
 {title:'Mở đường đưa thương binh về thành',npcId:'ivan',npcName:'Phó chỉ huy Ivan',kind:'cull',zoneId:'taxorr',required:10,objectives:[{target:'crocodile',required:5},{target:'bat',required:5}],intro:'Thuốc đang giúp ta hồi phục, nhưng thương binh vẫn chưa thể trở về thành. Cần mở đường qua Taxorr. Hãy tiêu diệt 5 Cá sấu nhiễm bệnh và 5 Dơi quỷ dị tại đầm lầy, rồi quay lại báo cho ta.',readyText:'Con đường đã thông, và ta cũng đã đủ sức đứng dậy. Nhưng Cá Sấu Chúa Krokk vừa xuất hiện ở Taxorr. Chừng nào nó còn ở đó, thương binh vẫn chưa thực sự an toàn.',rewards:[{type:'xp',amount:450},{type:'relz',amount:200}]},
 {title:'Cùng Ivan hạ Cá Sấu Chúa',npcId:'ivan',npcName:'Phó chỉ huy Ivan',kind:'boss',zoneId:'taxorr',eligible:['krokk'],required:1,objective:'Cùng Ivan tiêu diệt Cá Sấu Chúa Krokk tại Đầm lầy Taxorr',intro:'Ta đã dưỡng thương đủ lâu rồi. Lần này ta sẽ cùng ngươi đối mặt với Krokk. Hãy tới Taxorr, tìm Cá Sấu Chúa và tiêu diệt nó, rồi trở lại gặp ta.',readyText:'Krokk đã bị tiêu diệt. Đường qua đầm lầy cuối cùng cũng an toàn cho thương binh. Nhờ có ngươi, hậu tuyến đã được cứu. Hãy mang tin này về cho tướng quân.',rewards:[{type:'xp',amount:600},{type:'relz',amount:425}]},
 {title:'Báo cáo hậu tuyến an toàn',npcId:'ivan',npcName:'Phó chỉ huy Ivan',turnInNpcId:'cedric',turnInNpcName:'Tướng Quân Cedric',kind:'talk',required:1,objective:'Quay về Thành Solgaard, báo cáo với Tướng Quân Cedric về hậu tuyến Bolspock',intro:'Hãy trở về Solgaard, báo với Tướng Quân Cedric rằng hậu tuyến đã ổn định và thương binh có thể trở về qua Taxorr. Ta sẽ tiếp tục giữ Bolspock.',readyText:'Ngươi đã thu hồi mật báo, cứu Ivan và mở đường cho thương binh. Solgaard sẽ ghi nhớ công lao này. Chuỗi nhiệm vụ Hỗ trợ Hậu tuyến đã hoàn thành.',rewards:[{type:'xp',amount:125},{type:'relz',amount:80}]}
];
rearChapters.forEach((d,i)=>DEFINITIONS[REAR_CHAIN[i]]={...d,id:REAR_CHAIN[i],name:d.title,chain:'rearSupport',chainName:CHAINS.rearSupport.name,stage:i+1,type:'main',repeatable:false,previous:REAR_CHAIN[i-1]||FOREST_CHAIN.at(-1)});
const coordinationChapters=[
 {title:'Kế hoạch tiếp theo',npcId:'cedric',npcName:'Tướng Quân Cedric',turnInNpcId:'ivan',turnInNpcName:'Phó chỉ huy Ivan',kind:'talk',required:1,objective:'Tới Hậu tuyến Bolspock, gặp Phó chỉ huy Ivan để điều tra tình hình hiện tại',intro:'Ngươi đã giúp hậu tuyến vượt qua thời khắc nguy cấp. Giờ ta cần một báo cáo rõ ràng hơn để điều phối quân đội. Hãy trở lại Bolspock, gặp Ivan và điều tra những bất thường còn sót lại.',readyText:'Cedric cử ngươi tới sao? Tình hình ở đây vẫn vô cùng khó hiểu. Những người từng sát cánh cùng chúng ta đã không còn là chính mình.',rewards:[{type:'xp',amount:150},{type:'relz',amount:100}]},
 {title:'Những đồng minh bị kiểm soát',npcId:'ivan',npcName:'Phó chỉ huy Ivan',kind:'cull',zoneId:'bolspock',required:5,objectives:[{target:'poisonSoldier',required:5}],intro:'Họ từng là đồng minh của quân đội Tebacia, nhưng một thứ gì đó đã kiểm soát họ. Ánh mắt, cử chỉ... chẳng còn giống những người lính dưới trướng ta nữa. Hãy tiêu diệt 5 Binh Sĩ Nhiễm Độc tại Bolspock rồi quay về báo cáo.',readyText:'Ngươi đã hạ được năm người lính bị kiểm soát. Ta không muốn tin điều này, nhưng rõ ràng có một thứ gì đó đang xâm nhập vào hàng ngũ của chúng ta.',rewards:[{type:'xp',amount:500},{type:'relz',amount:325}]},
 {title:'Mẫu máu nơi hậu tuyến',npcId:'ivan',npcName:'Phó chỉ huy Ivan',turnInNpcId:'ulricht',turnInNpcName:'Quân y Ulricht',kind:'drop',zoneId:'bolspock',eligible:['poisonSoldier'],dropChance:QUEST_ITEM_DROP_CHANCE,required:3,objective:'Thu thập 3 Máu Nhiễm Độc từ Binh Sĩ Nhiễm Độc tại Bolspock rồi giao cho Quân y Ulricht ở Solgaard',questItem:{id:'infected-blood',name:'Máu Nhiễm Độc',icon:'◈',description:'Mẫu máu bất thường lấy từ Binh Sĩ Nhiễm Độc tại Hậu tuyến Bolspock. Mang đủ 3 mẫu về cho Quân y Ulricht tại Thành Solgaard để điều tra. Vật phẩm nhiệm vụ, không thể bán hoặc sử dụng.'},intro:'Có lẽ Quân y Ulricht sẽ nhận ra điều gì đó mà ta không thể thấy. Hãy lấy 3 mẫu Máu Nhiễm Độc từ những binh sĩ kia và mang về Solgaard cho anh ấy kiểm tra.',readyText:'Đây là máu lấy từ những người lính ở Bolspock sao? Ta sẽ kiểm tra thật kỹ. Hy vọng những mẫu này giúp chúng ta tìm ra nguyên nhân.',rewards:[{type:'xp',amount:400},{type:'relz',amount:275}]},
 {title:'Tiếp tục điều tra Bolspock',npcId:'ulricht',npcName:'Quân y Ulricht',turnInNpcId:'ivan',turnInNpcName:'Phó chỉ huy Ivan',kind:'talk',required:1,objective:'Quay lại Hậu tuyến Bolspock, hỏi Ivan về những dấu hiệu bất thường khác',intro:'Ta đã kiểm tra các mẫu máu nhưng không phát hiện được bất cứ điều gì có thể giải thích hiện tượng này. Hãy trở lại Bolspock và hỏi Ivan xem còn dấu hiệu bất thường nào khác không.',readyText:'Ulricht cũng chưa tìm ra nguyên nhân sao? Có một điều nữa khiến ta lo lắng: bầy chim quanh hậu tuyến trông khác hẳn trước kia.',rewards:[{type:'xp',amount:150},{type:'relz',amount:100}]},
 {title:'Bầy chim khác thường',npcId:'ivan',npcName:'Phó chỉ huy Ivan',kind:'cull',zoneId:'bolspock',required:5,objectives:[{target:'bird',required:5}],intro:'Bầy quạ quanh đây cũng rất bất thường. Chúng bay lượn không ngừng và chẳng còn sợ người. Hãy hạ 5 Chim biến dị tại Bolspock rồi quay lại gặp ta.',readyText:'Ta đã kiểm tra một con chim mà quân lính vừa mang về. Khi làm thịt nó, ta thấy phần thịt có gì đó không ổn. Có lẽ Ulricht nên nhìn tận mắt.',rewards:[{type:'xp',amount:500},{type:'relz',amount:325}]},
 {title:'Mẫu thịt chim biến dị',npcId:'ivan',npcName:'Phó chỉ huy Ivan',turnInNpcId:'ulricht',turnInNpcName:'Quân y Ulricht',kind:'talk',required:1,carriedItem:true,questItem:{id:'mutant-bird-meat',name:'Thịt Chim Biến Dị',icon:'♨',description:'Mẫu thịt từ con Chim biến dị do Ivan làm thịt, dùng để tìm hiểu bất thường ở hậu tuyến. Đem tới Quân y Ulricht tại Thành Solgaard. Vật phẩm nhiệm vụ, không thể bán, ăn hoặc sử dụng trong chiến đấu.'},objective:'Mang Thịt Chim Biến Dị do Ivan giao tới Quân y Ulricht tại Thành Solgaard',intro:'Ta đã làm thịt một con chim và giữ lại mẫu này. Cầm lấy Thịt Chim Biến Dị, mang về cho Quân y Ulricht. Biết đâu lần này anh ấy sẽ thấy điều mà các mẫu máu chưa thể cho biết.',readyText:'Lớp thịt này rất mỏng... Khoan đã, có nhiều đường vân nổi lên bên trong. Cấu trúc này thật sự kỳ lạ, ta chưa từng thấy ở những con chim bình thường.',rewards:[{type:'xp',amount:175},{type:'relz',amount:120}]},
 {title:'Những đường vân lạ',npcId:'ulricht',npcName:'Quân y Ulricht',turnInNpcId:'cedric',turnInNpcName:'Tướng Quân Cedric',kind:'talk',required:1,objective:'Báo cáo phát hiện của Ulricht cho Tướng Quân Cedric tại Thành Solgaard',intro:'Do lớp thịt chim khá mỏng nên ta có thể nhìn rõ những đường vân bất thường nổi lên. Ta vẫn chưa biết chúng là gì, nhưng Cedric phải được báo ngay về phát hiện này.',readyText:'Những đường vân ấy xuất hiện cả trên sinh vật ở hậu tuyến sao? Chúng ta không thể chờ tới khi hiểu rõ mọi thứ mới hành động. Phải giải phóng khu vực này càng nhiều càng tốt.',rewards:[{type:'xp',amount:175},{type:'relz',amount:120}]},
 {title:'Giải phóng tuyến hành quân',npcId:'cedric',npcName:'Tướng Quân Cedric',kind:'cull',zoneId:'bolspock',required:10,objectives:[{target:'poisonSoldier',required:5},{target:'darkSorcerer',required:5}],intro:'Để quân đội có thể hành quân hỗ trợ tiền tuyến, ta cần ngươi giải phóng những điểm nguy hiểm ở Bolspock. Hãy hạ 5 Binh Sĩ Nhiễm Độc và 5 Thuật Sư Hắc Ám, rồi trở về báo cáo với ta.',readyText:'Ngươi đã làm tốt. Mối đe dọa tại hậu tuyến đã được đẩy lùi, quân đội có thể tổ chức hành quân hỗ trợ tiền tuyến thuận lợi hơn. Chuỗi nhiệm vụ Điều phối Hậu tuyến đã hoàn thành.',rewards:[{type:'xp',amount:1000},{type:'relz',amount:850}]}
];
coordinationChapters.forEach((d,i)=>DEFINITIONS[COORDINATION_CHAIN[i]]={...d,id:COORDINATION_CHAIN[i],name:d.title,chain:'rearCoordination',chainName:CHAINS.rearCoordination.name,stage:i+1,type:'main',repeatable:false,previous:COORDINATION_CHAIN[i-1]||REAR_CHAIN.at(-1)});
const frontierChapters=[
 {title:'Quân lệnh nơi biên ải',npcId:'cedric',npcName:'Tướng Quân Cedric',turnInNpcId:'alaric',turnInNpcName:'Phó Chỉ huy Alaric',kind:'talk',required:1,objective:'Tới Tiền đồn Biên giới, gặp Phó Chỉ huy Alaric',intro:'Hậu tuyến đã thông, nhưng tiền đồn vẫn bị cô lập. Hãy mang quân lệnh của ta tới Phó Chỉ huy Alaric tại Tiền đồn Biên giới và giúp ông ấy khôi phục tuyến tiếp tế.',readyText:'Quân lệnh của Cedric đến đúng lúc. Các đoàn xe mất tích, quân phòng thủ đang cạn lương. Ta cần ngươi mở lại con đường ngoài chiến lũy.',rewards:[{type:'xp',amount:150},{type:'relz',amount:100}]},
 {title:'Mở đường tiếp tế',npcId:'alaric',npcName:'Phó Chỉ huy Alaric',kind:'cull',required:12,objectives:[{target:'frontierThief',required:6},{target:'frontierArcher',required:6}],intro:'Đạo tặc và xạ binh đang phục kích những người vận chuyển. Hãy hạ 6 Đạo Tặc Biên giới và 6 Xạ Binh Biên giới ngoài chiến lũy, rồi báo lại cho ta.',readyText:'Các toán phục kích đã bị đẩy lùi. Giờ chúng ta có thể tìm lại số quân nhu còn sót trên những chuyến xe.',rewards:[{type:'xp',amount:550},{type:'relz',amount:350}]},
 {title:'Những chuyến xe không trở về',npcId:'alaric',npcName:'Phó Chỉ huy Alaric',turnInNpcId:'elise',turnInNpcName:'Quân nhu Elise',kind:'interact',required:6,pointGroup:'supplies',questItem:{id:'frontier-supply',name:'Kiện Quân Nhu',icon:'▣',description:'Quân nhu thu hồi từ xe tiếp tế ngoài chiến lũy. Giao đủ 6 kiện cho Quân nhu Elise tại doanh trại Tiền đồn Biên giới.'},intro:'Những chiếc xe ngoài chiến trường vẫn còn quân nhu sử dụng được. Thu hồi 6 Kiện Quân Nhu từ các xe đổ nát và mang về cho Quân nhu Elise trong doanh trại.',readyText:'Đủ sáu kiện rồi. Những người giữ trại sẽ có thêm vài ngày lương. Nhưng trên một số kiện lại có dấu niêm phong của chính quân đội Tebacia...',rewards:[{type:'xp',amount:300},{type:'relz',amount:175},{type:'item',id:'iron-heal',amount:3}]},
 {title:'Quân lệnh bị bóp méo',npcId:'elise',npcName:'Quân nhu Elise',kind:'drop',required:5,eligible:['frontierInfantry'],dropChance:QUEST_ITEM_DROP_CHANCE,objective:'Thu thập 5 Quân Lệnh Rách từ Bộ Binh Biên giới, mang về cho Elise',questItem:{id:'frontier-dispatch',name:'Quân Lệnh Rách',icon:'▤',description:'Mệnh lệnh thu được từ Bộ Binh Biên giới có dấu hiệu bị sửa đổi. Mang đủ 5 bản về cho Quân nhu Elise tại Tiền đồn Biên giới.'},intro:'Vì sao binh sĩ Tebacia lại tấn công xe tiếp tế của chúng ta? Hãy tìm 5 Quân Lệnh Rách từ Bộ Binh Biên giới để ta đối chiếu chữ viết và con dấu.',readyText:'Những mệnh lệnh này đã bị sửa. Có kẻ muốn binh sĩ chặn chính đường sống của tiền đồn. Ta còn thấy thứ chất tím bám trên giấy.',rewards:[{type:'xp',amount:550},{type:'relz',amount:350}]},
 {title:'Dấu vết dưới tro tàn',npcId:'elise',npcName:'Quân nhu Elise',turnInNpcId:'alaric',turnInNpcName:'Phó Chỉ huy Alaric',kind:'interact',required:3,pointGroup:'investigate',intro:'Hãy kiểm tra xe quân nhu cháy, hố nổ có vệt tím và chốt gác bỏ hoang ngoài chiến lũy. Mang những điều ngươi phát hiện về báo cho Phó Chỉ huy Alaric.',readyText:'Cùng một chất lạ dọc tuyến vận chuyển... Chuyện này liên quan đến những gì đã xảy ra ở Bolspock. Trước mắt, ta phải bảo vệ người thu gom quân nhu.',rewards:[{type:'xp',amount:300},{type:'relz',amount:175}]},
 {title:'Bầy săn ngoài chiến lũy',npcId:'alaric',npcName:'Phó Chỉ huy Alaric',kind:'cull',required:9,objectives:[{target:'leopard',required:9}],intro:'Báo Đốm hoang liên tục tấn công những người ra ngoài trại. Tiêu diệt 9 con để đội quân nhu có thể tiếp tục công việc an toàn.',readyText:'Các đội thu gom đã có thể ra ngoài. Trên nanh của một con báo có những đường vân đen giống dấu vết trên quân nhu. Elise cần xem thứ này.',rewards:[{type:'xp',amount:650},{type:'relz',amount:425}]},
 {title:'Chứng cứ từ nanh vuốt',npcId:'alaric',npcName:'Phó Chỉ huy Alaric',turnInNpcId:'elise',turnInNpcName:'Quân nhu Elise',kind:'talk',required:1,carriedItem:true,questItem:{id:'frontier-fang',name:'Nanh Báo Vân Đen',icon:'◈',description:'Mẫu nanh do Alaric cung cấp, có những đường vân bất thường. Mang tới Quân nhu Elise trong doanh trại Tiền đồn Biên giới.'},objective:'Mang Nanh Báo Vân Đen tới Quân nhu Elise',intro:'Cầm mẫu nanh này tới Elise. Nếu thứ chất lạ ảnh hưởng cả binh sĩ lẫn thú hoang, chúng ta phải biết nó đang lan tới đâu.',readyText:'Đường vân trên nanh có màu giống chất bám trên quân lệnh. Ta sẽ niêm phong chứng cứ. Còn chiến lũy cần được sửa ngay trước đợt tấn công tiếp theo.',rewards:[{type:'xp',amount:150},{type:'relz',amount:100}]},
 {title:'Gia cố tuyến phòng thủ',npcId:'elise',npcName:'Quân nhu Elise',kind:'interact',required:3,pointGroup:'repairs',carriedItem:true,carriedAmount:3,consumeOnInteract:true,questItem:{id:'frontier-repair-kit',name:'Bộ Vật Tư Gia Cố',icon:'⚒',description:'Vật tư do Elise cung cấp để sửa ba vị trí chiến lũy gần cổng doanh trại. Mỗi vị trí dùng một bộ, không tiêu hao nguyên liệu trong túi.'},intro:'Ta đã chuẩn bị 3 Bộ Vật Tư Gia Cố. Hãy dùng chúng sửa ba vị trí chiến lũy hư hỏng ở phía trong cổng trại rồi quay lại gặp ta.',readyText:'Chiến lũy đã vững hơn. Nhưng trinh sát vừa phát hiện bộ binh đang áp sát. Hãy giúp Alaric chặn chúng trước khi quá muộn.',rewards:[{type:'xp',amount:350},{type:'relz',amount:225},{type:'item',id:'iron-energy',amount:3}]},
 {title:'Đẩy lùi quân áp sát',npcId:'elise',npcName:'Quân nhu Elise',turnInNpcId:'alaric',turnInNpcName:'Phó Chỉ huy Alaric',kind:'cull',required:6,objectives:[{target:'frontierInfantry',required:6}],intro:'Tiêu diệt 6 Bộ Binh Biên giới ngoài chiến lũy, ngăn chúng tiến sát doanh trại. Sau đó báo cáo với Phó Chỉ huy Alaric.',readyText:'Đợt áp sát đã bị chặn. Nhưng những dấu vết mới ngoài kia còn đáng lo hơn: một thứ khổng lồ đang tiến về doanh trại.',rewards:[{type:'xp',amount:650},{type:'relz',amount:425}]},
 {title:'Dấu chân khổng lồ',npcId:'alaric',npcName:'Phó Chỉ huy Alaric',kind:'interact',required:3,pointGroup:'tracks',intro:'Kiểm tra thân cây bị bẻ, xác xe bị nghiền và dấu chân khổng lồ ngoài chiến trường. Ta cần biết thứ gì đang tiến về tiền đồn.',readyText:'Đó là Đại Hùng Quái. Nếu để nó tới chiến lũy, tất cả công sức của chúng ta sẽ thành tro. Hãy ngăn nó ngay ngoài chiến trường.',rewards:[{type:'xp',amount:200},{type:'relz',amount:150}]},
 {title:'Đại Hùng giữa chiến trường',npcId:'alaric',npcName:'Phó Chỉ huy Alaric',kind:'boss',required:1,eligible:['greatBear'],objective:'Tiêu diệt Đại Hùng Quái Lv25 tại Tiền đồn Biên giới',intro:'Trinh sát đã xác định vị trí Đại Hùng Quái. Nó đi cùng hai Tiểu Hùng Quái Lv25. Hãy tiêu diệt nó, bảo vệ tiền đồn rồi trở về báo tin cho ta.',readyText:'Đại Hùng Quái đã bị hạ. Tuyến tiếp tế cuối cùng cũng có thể hoạt động trở lại. Hãy mang báo cáo cùng chứng cứ về cho Cedric.',rewards:[{type:'xp',amount:650},{type:'relz',amount:600}]},
 {title:'Biên cương còn đứng vững',npcId:'alaric',npcName:'Phó Chỉ huy Alaric',turnInNpcId:'cedric',turnInNpcName:'Tướng Quân Cedric',kind:'talk',required:1,carriedItem:true,questItem:{id:'frontier-report',name:'Báo Cáo Biên Cương',icon:'▤',description:'Báo cáo của Alaric cùng chứng cứ đã niêm phong về quân lệnh bị sửa và chất lạ. Giao cho Tướng Quân Cedric tại Thành Solgaard.'},objective:'Mang báo cáo và chứng cứ về cho Tướng Quân Cedric tại Solgaard',intro:'Báo cáo đã ghi rõ mọi việc, chứng cứ cũng được Elise niêm phong. Hãy trở về Solgaard và giao tận tay Cedric. Ta sẽ tiếp tục giữ tiền đồn.',readyText:'Tiền đồn còn đứng vững nhờ ngươi. Những quân lệnh này cho thấy có kẻ đang chủ động điều khiển binh sĩ. Ta sẽ cho điều tra. Chuỗi Giữ lấy Biên cương đã hoàn thành; Elise đang cần người tiếp tục tuần tra khu vực.',rewards:[{type:'xp',amount:300},{type:'relz',amount:300},{type:'classGear',slot:'armor',level:25,rarity:'Rare',amount:1}]}
];
frontierChapters.forEach((d,i)=>{const points=d.pointGroup?root.RemnantWorld.FRONTIER_QUEST_POINTS.filter(p=>p.group===d.pointGroup):null;DEFINITIONS[FRONTIER_CHAIN[i]]={...d,...(points?{objectives:points.map(p=>({point:p.id,text:p.name,required:1}))}:{}),zoneId:'frontier',id:FRONTIER_CHAIN[i],name:d.title,chain:'frontierDefense',chainName:CHAINS.frontierDefense.name,stage:i+1,type:'main',repeatable:false,previous:FRONTIER_CHAIN[i-1]||COORDINATION_CHAIN.at(-1)};});

const mawlesChapters=[
 {title:'Mật lệnh tới thung lũng',npcId:'cedric',npcName:'Tướng Quân Cedric',turnInNpcId:'simon',turnInNpcName:'Mật thám Simon',kind:'talk',required:1,objective:'Gặp Mật thám Simon tại Thung lũng Mawles',intro:'Simon báo rằng các loài vật ở Mawles đang biến đổi dù thung lũng vẫn xanh tươi. Ta cần biết chuyện này có liên quan tới chất lạ ở biên cương hay không. Đi qua lối phía Tây Solgaard, tìm Simon bên đường vào thung lũng và hỗ trợ cuộc điều tra.',readyText:'Cedric cử ngươi tới thật đúng lúc. Ta không muốn sự yên bình này biến thành một Taxorr thứ hai. Hãy bắt đầu từ những tinh linh sen.',rewards:[{type:'xp',amount:200},{type:'relz',amount:150}]},
 {title:'Cánh sen không còn hiền hòa',kind:'cull',required:6,objectives:[{target:'flowerchomper',required:6}],intro:'Hà Hoa Tinh Linh trước đây chỉ bảo vệ hồ. Nay chúng tấn công mọi người đi qua. Hạ 6 tinh linh đang hung hãn rồi trở về; ta sẽ đối chiếu vị trí chúng xuất hiện.',readyText:'Chúng đều tụ lại gần dòng nước chảy từ hồ sen. Ta cần mẫu nước và phấn hoa trước khi kết luận.',rewards:[{type:'xp',amount:650},{type:'relz',amount:400}]},
 {title:'Dòng nước mang lời thì thầm',kind:'interact',required:3,pointGroup:'water',intro:'Lấy mẫu nước bên hồ sen, thu phấn hoa trên bờ và kiểm tra dòng nước dưới chân thác. Cố đừng làm xáo trộn nguồn nước; những mẫu này sẽ cho biết nơi sự biến đổi bắt đầu.',readyText:'Nước ở chân thác còn sạch. Chỉ mẫu từ hồ và phấn hoa chứa những hạt tím. Nguồn gốc có lẽ nằm ở vách núi phía Đông hồ.',rewards:[{type:'xp',amount:350},{type:'relz',amount:250}]},
 {title:'Đàn sư tử lạc nhịp',kind:'cull',required:6,objectives:[{target:'silverlion',required:6}],intro:'Bạch Ngân Sư cũng đã thay đổi. Chúng săn cả khi không đói và trở nên hung bạo khi một con trong đàn ngã xuống. Hạ 6 con để mở đường cho việc khảo sát, nhưng đừng đánh giá thấp sức mạnh của những con còn lại.',readyText:'Những vệt sáng trên bộ lông của chúng trùng với dấu vết ở hồ. Ta cần vài mẫu để kiểm tra.',rewards:[{type:'xp',amount:750},{type:'relz',amount:500}]},
 {title:'Ánh bạc nhiễm sắc',kind:'drop',required:4,eligible:['silverlion'],questItem:{id:'mawles-fur',name:'Lông Bạch Sư Nhiễm Sắc',icon:'▱',description:'Mẫu lông Bạch Ngân Sư có những đường vân ánh tím, dùng cho cuộc nghiên cứu của Simon.'},objective:'Thu 4 Lông Bạch Sư Nhiễm Sắc từ Bạch Ngân Sư tại Mawles',intro:'Mang về 4 mẫu lông có vân tím từ Bạch Ngân Sư. Ta muốn xác định thứ này chỉ bám ngoài da hay đã ngấm vào cơ thể chúng.',readyText:'Chất lạ đã ngấm vào tận chân lông. Đây không phải bệnh thông thường. Ta còn một loài nữa cần xem xét: Hạ Sơn Hầu ở triền núi.',rewards:[{type:'xp',amount:650},{type:'relz',amount:450}]},
 {title:'Những kẻ canh triền núi',kind:'cull',required:6,objectives:[{target:'monkey',required:6}],intro:'Hạ Sơn Hầu đang gom những viên đá phát sáng từ gần cửa hang. Hạ 6 con để ta có thể tiến gần khu vực ấy. Chúng ném đá từ xa và đổi vị trí rất nhanh.',readyText:'Chúng có vẻ bị thu hút bởi một loại khoáng thạch. Ta cần mẫu từ túi đá của chúng, tránh tự ý bước sâu vào hang.',rewards:[{type:'xp',amount:800},{type:'relz',amount:550}]},
 {title:'Khoáng thạch trong túi đá',kind:'drop',required:5,eligible:['monkey'],questItem:{id:'mawles-stones',name:'Khoáng Thạch Ánh Tím',icon:'◈',description:'Khoáng thạch thu từ Hạ Sơn Hầu, có dấu vết giống các hạt lắng dưới hồ sen.'},objective:'Thu 5 Khoáng Thạch Ánh Tím từ Hạ Sơn Hầu tại Mawles',intro:'Thu 5 mảnh khoáng thạch từ Hạ Sơn Hầu. Nếu các đường vân khớp với hạt tím trong hồ, ta sẽ biết nơi cần phong tỏa.',readyText:'Đúng loại khoáng ấy. Nước ngầm có thể đã mang chúng ra hồ. Ta cần ghi lại một dấu vết cuối cùng trước cửa hang.',rewards:[{type:'xp',amount:800},{type:'relz',amount:550}]},
 {title:'Bên kia màn nước',kind:'interact',required:1,pointGroup:'cave',intro:'Tới trước cửa hang phía Đông thác để ghi lại vệt khoáng trên vách đá. Chỉ quan sát từ bên ngoài rồi quay lại. Chúng ta chưa có trang bị để thám hiểm lòng hang.',readyText:'Các đường vân đều dẫn vào hang. Ta sẽ niêm phong lối vào và gửi tọa độ cho Cedric. Trước mắt cần giữ con đường qua thung lũng an toàn.',rewards:[{type:'xp',amount:400},{type:'relz',amount:300}]},
 {title:'Giữ lấy đồng hoa',kind:'cull',required:12,objectives:[{target:'flowerchomper',required:4},{target:'silverlion',required:4},{target:'monkey',required:4}],intro:'Hạ thêm 4 Hà Hoa Tinh Linh, 4 Bạch Ngân Sư và 4 Hạ Sơn Hầu đang uy hiếp đường đi. Ta cần thời gian dựng cảnh báo và chuẩn bị bản báo cáo.',readyText:'Đường đi đã an toàn hơn và các mẫu vật đã được niêm phong. Hãy mang bản báo cáo về cho Cedric. Đừng để vẻ đẹp của Mawles khiến chúng ta quên đi điều đang ẩn dưới nó.',rewards:[{type:'xp',amount:1200},{type:'relz',amount:850}]},
 {title:'Bí mật chưa khép lại',turnInNpcId:'cedric',turnInNpcName:'Tướng Quân Cedric',kind:'talk',required:1,carriedItem:true,questItem:{id:'mawles-report',name:'Hồ Sơ Nghiên Cứu Mawles',icon:'▤',description:'Báo cáo của Simon về biến dị sinh vật, nguồn nước và khoáng thạch trước cửa hang. Giao tận tay Cedric.'},objective:'Mang Hồ Sơ Nghiên Cứu Mawles về cho Tướng Quân Cedric',intro:'Bản báo cáo có đủ dấu vết từ tinh linh sen, sư tử và bầy hầu. Giao tận tay Cedric. Ta sẽ ở lại theo dõi hồ và giữ lối vào hang.',readyText:'Chúng ta đã tìm được đầu mối quan trọng. Ta sẽ cử người bảo vệ nguồn nước và chuẩn bị cho việc điều tra hang động. Ngươi đã hoàn thành Bí mật dưới hồ sen.',rewards:[{type:'xp',amount:600},{type:'relz',amount:600},{type:'classWeapon',level:30,rarity:'Rare',amount:1}]}
];
mawlesChapters.forEach((d,i)=>{const points=d.pointGroup?root.RemnantWorld.MAWLES_QUEST_POINTS.filter(p=>p.group===d.pointGroup):null;DEFINITIONS[MAWLES_CHAIN[i]]={npcId:'simon',npcName:'Mật thám Simon',...d,...(points?{objectives:points.map(p=>({point:p.id,text:p.name,required:1}))}:{}),...(d.kind==='drop'?{dropChance:QUEST_ITEM_DROP_CHANCE}:{}),zoneId:'mawles',id:MAWLES_CHAIN[i],name:d.title,chain:'mawlesResearch',chainName:CHAINS.mawlesResearch.name,stage:i+1,type:'main',repeatable:false,previous:MAWLES_CHAIN[i-1]||FRONTIER_CHAIN.at(-1)};});

const arragonaContacts={
 godric:'Trinh sát Godric',yonnes:'Trưởng làng Yonnes',hannah:'Hannah',kit:'Kit',
 petersen:'Dân quân Petersen',tommo:'Thần y Tommo',regan:'Chăn cừu Regan'
};
function questPointsFor(d){
 return (root.RemnantWorld.QUEST_POINTS_BY_ZONE[d.zoneId]||[]).filter(point=>point.group===d.pointGroup);
}
function defineArragonaQuest(d){
 const objectives=d.pointGroup?questPointsFor(d).map(point=>({point:point.id,text:point.name,required:1})):d.objectives;
 const required=objectives?.reduce((sum,o)=>sum+o.required,0)??d.required??1;
 DEFINITIONS[d.id]={
  ...d,npcName:arragonaContacts[d.npcId],turnInNpcName:arragonaContacts[d.turnInNpcId],
  objectives,required,repeatable:false,
  ...(d.kind==='drop'?{dropChance:QUEST_ITEM_DROP_CHANCE}:{}),
  rewards:[{type:'xp',amount:d.xp},{type:'relz',amount:d.relz}]
 };
}
const arragonaChapters=[
 {name:'Lời đồn bên bờ kênh',npcId:'godric',turnInNpcId:'yonnes',kind:'talk',zoneId:'arragona',
  objective:'Tới Làng Arragona và hỏi Trưởng làng Yonnes về những chuyện kỳ lạ',
  intro:'Dân đánh xe từ Arragona kể rằng thú rừng đã xuống tận máng cừu uống nước và người làng phải bỏ mấy luống rau. Hãy hỏi Trưởng làng Yonnes. Ông ấy biết từng nhà ven kênh và sẽ giúp ngươi hỏi đúng người.',
  readyText:'Godric nghe đúng rồi. Lúc đầu ta tưởng nước lên làm thú dạt về làng, nhưng nước đã rút mà chúng vẫn đến. Hannah còn giữ lại hai luống rau để so sánh.',
  xp:350,relz:250},
 {name:'Những điều dân làng thấy',npcId:'yonnes',turnInNpcId:'hannah',kind:'interact',zoneId:'arragona',pointGroup:'village-traces',
  intro:'Hãy xem váng ở bờ kênh, luống rau héo và dấu chân ngoài chuồng cừu. Hỏi Hannah xem trước khi rau héo, bà con đã lấy nước ở đâu.',
  readyText:'Luống sát giếng vẫn xanh vì tôi tưới riêng. Kit thấy thú rừng đi theo cái mương nối với Bách Thú Cốc. Nếu đường đó an toàn, cậu bé có thể chỉ cho chúng ta nơi dấu chân đổi hướng.',
  xp:550,relz:375},
 {name:'Dấu móng phía tây làng',npcId:'hannah',turnInNpcId:'kit',kind:'cull',zoneId:'beast-vale',
  objectives:[{target:'shadowLeopard',required:3},{target:'blackWolf',required:3}],
  intro:'Huyền Báo và Hắc Lang rình gần đường vòng qua Cốc. Hạ 3 con mỗi loài rồi báo Kit rằng lối mòn đã an toàn hơn.',
  readyText:'Đốm sủa đúng chỗ cháu thấy dấu chân quay đầu. Lạ lắm, lũ thú tránh cái mương cạn nhưng đàn Ma Giải lại bò ngược theo nó.',
  xp:950,relz:675},
 {name:'Lớp vỏ dưới dòng bùn',npcId:'kit',turnInNpcId:'petersen',kind:'drop',zoneId:'beast-vale',eligible:['mutantCrab'],required:5,
  questItem:{id:'arragona-crab-shell',name:'Mảnh Vỏ Ma Giải Vân Tím',icon:'◆',description:'Mảnh vỏ Ma Giải có lớp cặn tím. Mang đủ 5 mảnh tới Dân quân Petersen.'},
  objective:'Thu 5 Mảnh Vỏ Ma Giải Vân Tím ở Bách Thú Cốc',
  intro:'Cháu nhặt được một mảnh vỏ có vệt tím giống bùn ở mương. Chú Petersen bảo cần vài mẫu mới biết đàn cua từ đâu tới. Nhờ cô/chú lấy 5 mảnh từ Ma Giải rồi mang cho chú ấy.',
  readyText:'Vệt tím có cả ở mặt trong, không phải bùn dính ngoài. Ta từng đi qua Thủy Động Mawles và nhớ có loại khoáng này trên vách. Hãy thử lấy mẫu trước khi dân làng đào khơi mương.',
  xp:1300,relz:900},
 {name:'Theo mạch nước vào hang',npcId:'petersen',turnInNpcId:'tommo',kind:'interact',zoneId:'mawles-cave',pointGroup:'upper-water',
  intro:'Vào tầng 1 Thủy Động Mawles. Tìm vệt khoáng dưới mực nước và kiểm tra khe chảy về phía Tây. Mang mẫu và hướng dòng nước về cho Thần y Tommo.',
  readyText:'Cùng loại cặn trên vỏ Ma Giải, nhưng mẫu trong hang đậm hơn nhiều. Tầng dưới có lẽ là nơi nước đi qua mạch khoáng. Trước hết phải dọn đường xuống đó.',
  xp:850,relz:600},
 {name:'Lối xuống còn động',npcId:'tommo',kind:'cull',zoneId:'mawles-cave',
  objectives:[{target:'venomCobra',required:4},{target:'caveApe',required:4}],
  intro:'Độc Khổng Xà và bầy Thủy Động Hầu đang chắn đường khảo sát ở tầng 1. Hạ 4 con mỗi loài, rồi trở về. Theo lời Petersen, cả hai loài đều tránh vũng nước tím nhất.',
  readyText:'Nếu ngay cả thú trong hang cũng tránh chỗ đó, ta cần biết điều gì kéo Ma Giải và thú rừng đến gần nguồn nước nhiễm cặn.',
  xp:1500,relz:1050},
 {name:'Tinh thể trong lớp kén',npcId:'tommo',kind:'drop',zoneId:'mawles-cave-depths',eligible:['venomSpider','venomScorpion'],required:5,
  questItem:{id:'arragona-deep-residue',name:'Cặn Tinh Thể Tím',icon:'◈',description:'Tinh thể mắc trong tơ Độc Tri Thù hoặc dưới giáp Độc Hạt Tử ở tầng 2. Tommo cần đủ 5 mẫu.'},
  objective:'Thu 5 Cặn Tinh Thể Tím từ Độc Tri Thù hoặc Độc Hạt Tử ở Thủy Động Mawles tầng 2',
  intro:'Độc Tri Thù giăng tơ sát chỗ nước rỉ, còn Độc Hạt Tử đi qua các vũng cặn. Lấy 5 mẫu tinh thể từ chúng để ta đối chiếu với mẫu nước làng.',
  readyText:'Những mẫu này khớp với cặn bám ở kênh và vỏ Ma Giải. Regan biết mương nào nối bãi chăn với Cốc. Nhờ cậu ấy chỉ hai nhánh có thể chuyển dòng nước.',
  xp:1400,relz:975},
 {name:'Hai ngả của cùng một dòng',npcId:'regan',kind:'interact',zoneId:'mawles-cave-depths',pointGroup:'deep-flow',
  intro:'Khi mưa to, nước từ khe đá ở Cốc tràn qua mương bãi cừu. Thầy Tommo nói khe đó nối vào tầng 2. Nhờ cô/chú đánh dấu nhánh qua mạch tím và miệng khe thông ra Cốc để người làng biết phải chuyển dòng ở đâu.',
  readyText:'Cháu đã chỉ lộ trình cho chú Petersen theo những dấu này. Còn Đại Hạt Tinh đang nằm gần tuyến ra Cốc. Người làng không thể dẫn nước đi chỗ khác nếu nó vẫn ở đó.',
  xp:1050,relz:735},
 {name:'Mở đường cho người dẫn nước',npcId:'regan',turnInNpcId:'yonnes',kind:'boss',zoneId:'beast-vale',eligible:['greatScorpion'],
  objective:'Hạ Đại Hạt Tinh tại Bách Thú Cốc, rồi báo Trưởng làng Yonnes',
  intro:'Đại Hạt Tinh xua cả bầy thú về lối dẫn nước. Hạ nó để đội của chú Petersen đưa dụng cụ qua Cốc. Xong việc, báo cho ông Yonnes nhé.',
  readyText:'Đội đào mương đã qua được lối đá và chuyển dòng nước khỏi kênh. Hannah sẽ theo dõi luống rau, còn Regan giữ cừu ở máng dùng nước giếng cho đến khi kênh sạch.',
  xp:2200,relz:1540},
 {name:'Bản đồ của dân làng',npcId:'yonnes',turnInNpcId:'godric',kind:'talk',zoneId:'solgaard',carriedItem:true,
  questItem:{id:'arragona-water-report',name:'Bản Đồ Mạch Nước Arragona',icon:'▤',description:'Bản đồ ghi nhánh nước từ Thủy Động Mawles, đường ra Bách Thú Cốc và ghi chép của dân làng. Giao cho Godric ở Solgaard.'},
  objective:'Mang Bản Đồ Mạch Nước Arragona về cho Godric tại Thành Solgaard',
  intro:'Không có ghi chép của Hannah, Kit và Regan, ta đã cho đào nhầm mương. Hãy mang bản đồ này về cho Godric để Solgaard biết phải kiểm tra những đường nước nào.',
  readyText:'Các dấu của dân làng đã nối được đường khoáng tím từ trong núi tới bãi chăn. Ta sẽ giao bản đồ cho đội tuần tra và báo các làng hạ lưu kiểm tra nguồn nước của họ.',
  xp:850,relz:600}
];
arragonaChapters.forEach((d,i)=>defineArragonaQuest({
 ...d,id:ARRAGONA_CHAIN[i],type:'main',chain:'arragonaWater',chainName:CHAINS.arragonaWater.name,
 stage:i+1,previous:ARRAGONA_CHAIN[i-1]||MAWLES_CHAIN.at(-1)
}));

[
 {id:'kit-dog-collar',name:'Chiếc vòng của Đốm',type:'side',npcId:'kit',kind:'interact',minLevel:37,zoneId:'beast-vale',pointGroup:'kit-collar',
  intro:'Đốm đã chạy về nhà an toàn, nhưng vòng cổ của nó vỡ mất trong Cốc. Cháu nhớ nó chạy qua bụi gai, mép nước và gốc cây bên lối mòn. Cô/chú tìm lại ba phần của chiếc vòng giúp cháu được không?',
  readyText:'Đúng khóa của Đốm rồi! Cháu sẽ khâu dây mới và gắn lại cái thẻ. Lần sau hai đứa cháu chỉ đi tới cổng làng thôi.',
  xp:3000,relz:2100},
 {id:'hannah-night-spores',name:'Vườn đèn dưới núi',type:'side',npcId:'hannah',kind:'drop',minLevel:38,zoneId:'mawles-cave-depths',eligible:['venomSpider'],required:6,
  questItem:{id:'hannah-spore-pouch',name:'Túi Bào Tử Lân Quang',icon:'✦',description:'Bào tử phát sáng mắc trong tơ Độc Tri Thù ở Thủy Động Mawles tầng 2. Mang đủ 6 túi về cho Hannah.'},
  objective:'Thu 6 Túi Bào Tử Lân Quang từ Độc Tri Thù ở Thủy Động Mawles tầng 2',
  intro:'Tôi muốn trồng loại nấm chỉ phát sáng khi trời tối dọc lối về làng. Bào tử của nó mắc trong tơ Độc Tri Thù ở tầng 2. Mang về 6 túi, tôi sẽ thử ươm trong chậu riêng.',
  readyText:'Mẻ đầu tiên tôi sẽ đặt dưới mái hiên. Nếu nấm lên khỏe, làng mình sẽ có đèn dọc bờ kênh mà vẫn giữ được dầu cho mùa đông.',
  xp:3500,relz:2450},
 {id:'regan-safe-pasture',name:'Đường về chuồng cừu',type:'side',npcId:'regan',kind:'cull',minLevel:39,zoneId:'beast-vale',
  objectives:[{target:'blackWolf',required:6},{target:'stormRaptor',required:4}],
  intro:'Bầy Hắc Lang rình ở lối thấp, còn Cuồng Sát Điểu làm cừu chạy tán loạn mỗi khi bay qua. Hạ 6 Hắc Lang và 4 Cuồng Sát Điểu trong Cốc để cháu đưa đàn về chuồng theo lối cũ.',
  readyText:'Đủ cả đàn rồi! Con cừu đen còn quay lại đẩy hai con nhỏ vào chuồng. Cảm ơn cô/chú đã giúp cháu đưa chúng về.',
  xp:3500,relz:2450}
].forEach(defineArragonaQuest);

// Define repeatables after the main chains so unlock checks use normalized completion states.
const REPEATABLES=[
 {id:'irrawaThreat',name:'Hiểm họa rừng Irrawa',npcId:'von',npcName:'Tu sĩ Von Schwarzer',zoneId:'irrowa',requiredChain:'solgaardSupply',xp:100,relz:125,intro:'Những con đường qua Irrawa vẫn còn nhiều hiểm nguy. Hãy tiêu diệt 5 quái bất kỳ trong rừng rồi trở về báo tin cho ta.',readyText:'Những người lữ hành có thể yên tâm hơn nhờ ngươi. Đây là phần thưởng cho công sức bảo vệ khu rừng.'},
 {id:'taxorrThreat',name:'Tuần tra đầm lầy Taxorr',npcId:'mickey',npcName:'Mickey',zoneId:'taxorr',requiredChain:'deepForest',xp:150,relz:180,intro:'Đầm lầy Taxorr vẫn còn đầy những mối đe dọa. Hãy hạ 5 quái bất kỳ tại đó, rồi quay lại gặp ta.',readyText:'Ngươi đã giúp con đường qua đầm lầy an toàn hơn. Nhận phần thưởng này nhé; ta vẫn sẽ cần ngươi tuần tra trong những lần tới.'},
 {id:'frontierThreat',name:'Tuần tra Tiền đồn Biên giới',npcId:'elise',npcName:'Quân nhu Elise',zoneId:'frontier',requiredChain:'frontierDefense',xp:250,relz:325,intro:'Tuyến tiếp tế đã mở nhưng chiến trường vẫn còn nguy hiểm. Hãy tiêu diệt 5 quái bất kỳ tại Tiền đồn Biên giới rồi trở lại báo với ta.',readyText:'Nhờ ngươi, những người vận chuyển có thể tiếp tục công việc. Đây là phần thưởng cho chuyến tuần tra; khi sẵn sàng, ngươi có thể nhận chuyến tiếp theo.'},
 {id:'bolspockThreat',name:'Bảo vệ Hậu tuyến Bolspock',npcId:'ivan',npcName:'Phó chỉ huy Ivan',zoneId:'bolspock',requiredChain:'rearSupport',xp:200,relz:250,intro:'Hậu tuyến phải được giữ thông thoáng để quân đội hành quân. Tiêu diệt 5 quái bất kỳ tại Bolspock rồi trở lại báo cáo với ta.',readyText:'Tốt lắm. Những cuộc tuần tra của ngươi giúp quân lính giữ vững hậu tuyến. Đây là phần thưởng của ngươi.'}
];
for(const {xp,relz,...d} of REPEATABLES)DEFINITIONS[d.id]={...d,type:'side',kind:'hunt',anyTarget:true,required:5,repeatable:true,objective:`Tiêu diệt 5 quái bất kỳ tại ${d.zoneId==='irrowa'?'rừng Irrawa':root.RemnantWorld.ZONES[d.zoneId].name}`,rewards:[{type:'xp',amount:xp},{type:'relz',amount:relz}]};
const TRAINING_QUEST='anderson-companion-training';
const TOMB_QUEST='mawles-tomb-secret';
DEFINITIONS[TOMB_QUEST]={
 id:TOMB_QUEST,name:'Khám phá bí mật thung lũng',type:'side',kind:'boss',npcId:'isaac',npcName:'Nhà khảo cổ Isaac',
 zoneId:root.RemnantWorld.TOMB_ID,minLevel:30,eligible:[root.RemnantWorld.TOMB_BOSS],required:1,
 objective:'Vào Cổ Mộ Lòng Hồ và hạ gục Xác Ướp Tattankhamun',
 intro:'Ta tìm thấy một lối xuống cổ mộ dưới lòng hồ. Hãy vượt qua sáu chốt canh và hạ Tattankhamun ở khoang cuối. Khi hắn ngã xuống, ta sẽ mở cổng đưa ngươi về thung lũng.',
 readyText:'Tattankhamun đã ngã xuống. Giờ ta có thể khảo sát cổ mộ an toàn. Cảm ơn ngươi đã giúp ta tìm ra bí mật của thung lũng.',
 rewards:[{type:'xp',amount:500},{type:'relz',amount:425}]
};
DEFINITIONS[TRAINING_QUEST]={
 id:TRAINING_QUEST,name:'Bài học huấn luyện Đồng Hành',type:'side',kind:'tutorial',
 npcId:'anderson',npcName:'Anderson',zoneId:'solgaard',minLevel:root.RemnantCompanions.TRAINING_MIN_LEVEL,required:1,
 objective:'Mở mục Huấn luyện Đồng Hành trong hội thoại với Anderson',
 intro:'Ta có thể huấn luyện những người đồng hành của ngươi tại Solgaard. Mở mục Huấn luyện Đồng Hành để chọn một người và xem các gói kinh nghiệm. Ngươi có thể xem trước khi quyết định trả phí.',
 readyText:'Ngươi đã biết cách chọn người và xem gói huấn luyện. Đồng Hành có thể lên ngang cấp ngươi. Khi một gói vượt giới hạn, ta sẽ báo trước lượng kinh nghiệm thực nhận.',
 rewards:[{type:'xp',amount:50},{type:'relz',amount:50},{type:'scroll',id:'knowledge-scroll-1',amount:3}]
};
const chainFor=d=>CHAINS[d.chain],lastStage=d=>!!d.chain&&d.stage===chainFor(d).ids.length,nextStage=d=>d.chain?DEFINITIONS[chainFor(d).ids[d.stage]]:null;
const COLORS={main:'#f0cc64',side:'#77c8ff',pending:'#a0a5a8'},TARGETS=['wolf','bandit','archer','shaman'];
const integer=n=>Number.isFinite(Number(n))?Math.max(0,Math.min(1e9,Math.floor(Number(n)))):0;
const objectiveKey=o=>o.material||o.target||o.point;
const returnNPC=d=>d.turnInNpcId||d.npcId,returnName=d=>d.turnInNpcName||d.npcName;
function normalize(p){const raw=p.quests?.entries||{},rawTracked=p.quests?.tracked||{},entries={};for(const d of Object.values(DEFINITIONS)){
 const v=raw[d.id]||{},progress={};if(d.objectives)for(const o of d.objectives){const key=objectiveKey(o);progress[key]=Math.min(o.required,integer(d.kind==='materials'&&['active','ready'].includes(v.status)&&!v.completed?p.world?.materials?.[key]:v.progress?.[key]));}
 const count=d.objectives?Object.values(progress).reduce((a,b)=>a+b,0):Math.min(d.required,integer(v.count)),completed=d.repeatable?integer(v.completed):Math.min(1,integer(v.completed)||Number(v.status==='completed')),unlocked=(!d.previous||entries[d.previous]?.completed>0)&&(!d.requiredChain||CHAINS[d.requiredChain].ids.every(id=>entries[id]?.status==='completed'))&&R.clampLevel(p.level)>=Math.max(d.minLevel||1,CHAINS[d.chain]?.minLevel||1);
 const active=['active','ready'].includes(v.status)||d.repeatable&&v.resumeStatus==='active',status=!unlocked?'locked':completed&&!d.repeatable?'completed':active?(count===d.required?'ready':'active'):'available';
 entries[d.id]={status,count:['active','ready','completed'].includes(status)||d.repeatable&&status==='locked'&&active?count:0,target:TARGETS.includes(v.target)?v.target:'wolf',completed:unlocked||d.repeatable?completed:0,progress:active||status==='completed'?progress:{},...(d.repeatable&&status==='locked'&&active?{resumeStatus:'active'}:{})};
 }const tracked={main:null,side:null};for(const type of ['main','side']){const id=rawTracked[type];if(typeof id==='string'&&Object.hasOwn(DEFINITIONS,id)&&DEFINITIONS[id].type===type&&['active','ready'].includes(entries[id].status))tracked[type]=id;}p.quests={version:5,entries,tracked};if(entries[CHAIN.at(-1)].status==='completed')root.RemnantEconomy.awardStarterToken(p);return p;}
function state(p,id){normalize(p);return p.quests.entries[id];}
function forNPC(p,npcId){normalize(p);return Object.values(DEFINITIONS).filter(d=>{const s=p.quests.entries[d.id];return s.status==='available'?d.npcId===npcId:['active','ready'].includes(s.status)&&(d.npcId===npcId||returnNPC(d)===npcId);});}
function marker(p,npcId){const list=forNPC(p,npcId).map(d=>({d,s:p.quests.entries[d.id]})).sort((a,b)=>({ready:0,available:1,active:2}[a.s.status]-{ready:0,available:1,active:2}[b.s.status])||Number(b.d.type==='main')-Number(a.d.type==='main'));if(!list.length)return null;const {d,s}=list[0],ready=s.status==='ready'&&returnNPC(d)===npcId;return {symbol:s.status==='available'?'!':'?',color:s.status==='available'||ready?COLORS[d.type]:COLORS.pending,status:ready?'ready':s.status==='available'?'available':'active',type:d.type,label:s.status==='available'?'Có nhiệm vụ':ready?'Nhiệm vụ đã hoàn thành':'Đang thực hiện nhiệm vụ'};}
function accept(p,id,npcId){
 const d=DEFINITIONS[id],s=state(p,id);
 if(!d||npcId!==d.npcId||s.status!=='available')return false;
 s.status='active';
 s.count=0;
 s.progress=d.objectives?Object.fromEntries(d.objectives.map(o=>[objectiveKey(o),0])):{};
 if(d.kind==='materials')normalize(p);
 p.quests.tracked[d.type]??=id;
 return true;
}
function recordTalk(p,npcId){normalize(p);let changed=false;for(const d of Object.values(DEFINITIONS)){const s=p.quests.entries[d.id];if(d.kind==='talk'&&s.status==='active'&&returnNPC(d)===npcId){s.count=d.required;s.status='ready';changed=true;}}return changed;}
function recordTrainingVisit(p){
 const s=state(p,TRAINING_QUEST);
 if(s.status!=='active')return false;
 s.count=DEFINITIONS[TRAINING_QUEST].required;
 s.status='ready';
 return true;
}
function recordKill(p,zoneId,foeType,random=Math.random){normalize(p);let changed=false;for(const d of Object.values(DEFINITIONS)){const s=p.quests.entries[d.id];if(s.status!=='active'||d.zoneId!==zoneId)continue;let gained=false;
 if(d.kind==='cull'){const objective=d.objectives.find(o=>o.target===foeType);if(objective&&s.progress[foeType]<objective.required){s.progress[foeType]++;s.count=Object.values(s.progress).reduce((a,b)=>a+b,0);gained=true;}}
 else if(d.kind==='boss'){if(d.eligible.includes(foeType)){s.count=Math.min(d.required,s.count+1);gained=true;}}
 else if(d.kind==='drop'){if(d.eligible.includes(foeType)&&random()<d.dropChance){s.count=Math.min(d.required,s.count+1);gained=true;}}
 else if((!d.kind||d.kind==='hunt')&&(d.anyTarget||s.target===foeType)){s.count=Math.min(d.required,s.count+1);gained=true;}
 if(gained){if(s.count===d.required)s.status='ready';changed=true;}
 }return changed;}
function recordInteract(p,zoneId,pointId){
 if(!root.RemnantWorld.QUEST_POINTS_BY_ZONE[zoneId]?.some(point=>point.id===pointId))return false;
 normalize(p);
 for(const d of Object.values(DEFINITIONS)){
  const s=p.quests.entries[d.id];
  if(d.kind!=='interact'||d.zoneId!==zoneId||s.status!=='active')continue;
  const objective=d.objectives.find(o=>o.point===pointId);
  if(!objective||s.progress[pointId]>=objective.required)continue;
  s.progress[pointId]=objective.required;
  s.count=Object.values(s.progress).reduce((a,b)=>a+b,0);
  if(s.count===d.required)s.status='ready';
  return true;
 }
 return false;
}
function worldPoints(p,zoneId){
 return Object.values(DEFINITIONS).filter(d=>d.kind==='interact'&&d.zoneId===zoneId&&p.quests?.entries?.[d.id]?.status==='active')
  .flatMap(d=>questPointsFor(d).filter(point=>!p.quests.entries[d.id].progress[point.id]).map(point=>({...point,questId:d.id})));
}
function resolveRewards(rewards,p){return rewards.map(r=>{if(!['classWeapon','classGear'].includes(r.type))return {...r};const item=root.RemnantProgression.standardItems().find(i=>i.slot===(r.type==='classWeapon'?'weapon':r.slot)&&i.classes.includes(p.classId)&&i.requiredLevel===r.level&&i.rarity===r.rarity);return item?{type:'gear',id:item.id,amount:r.amount}:null;}).filter(Boolean);}
function claim(p,id,npcId,random=Math.random){const d=DEFINITIONS[id],s=state(p,id);if(!d||npcId!==returnNPC(d)||s.status!=='ready')return null;const rewards=resolveRewards(d.rewards,p);if(rewards.length!==d.rewards.length)return null;if(d.kind==='materials')for(const o of d.objectives)p.world.materials[o.material]=integer(p.world.materials[o.material])-o.required;if(p.quests.tracked[d.type]===id)p.quests.tracked[d.type]=null;s.completed=Math.min(1e9,s.completed+1);s.status=d.repeatable?'available':'completed';if(d.repeatable){s.count=0;if(!d.anyTarget){const roll=Number(random());s.target=TARGETS[Math.floor(Math.max(0,Math.min(.999999,Number.isFinite(roll)?roll:0))*TARGETS.length)];}}return rewards;}
function targetName(s){return root.RemnantWorld.FOES[s.target].name;}
const questItemAmount=(d,s)=>d.carriedItem?Math.max(0,(d.carriedAmount||1)-(d.consumeOnInteract?s.count:0)):s.count;
function questItems(p){normalize(p);return Object.values(DEFINITIONS).filter(d=>d.questItem&&['active','ready'].includes(p.quests.entries[d.id].status)&&questItemAmount(d,p.quests.entries[d.id])>0).map(d=>({...d.questItem,amount:questItemAmount(d,p.quests.entries[d.id]),required:d.required}));}
function chainComplete(p,id){normalize(p);return !!CHAINS[id]&&CHAINS[id].ids.every(key=>p.quests.entries[key].status==='completed');}
function journalEmpty(p,type){if(type==='side')return 'Chưa nhận nhiệm vụ phụ tuyến. Hãy gặp NPC để nhận nhiệm vụ.';const main=Object.values(DEFINITIONS).filter(d=>d.type==='main');if(!main.some(d=>p.quests.entries[d.id].status==='completed'))return 'Chưa nhận nhiệm vụ chính tuyến. Hãy gặp NPC để nhận nhiệm vụ.';const waiting=main.find(d=>p.quests.entries[d.id].status==='locked'&&d.previous&&p.quests.entries[d.previous].status==='completed');if(waiting)return `Đã hoàn thành chính tuyến trước. Đạt cấp ${chainFor(waiting).minLevel} rồi gặp ${waiting.npcName} để nhận chính tuyến ${chainFor(waiting).number}: ${waiting.chainName}.`;const next=main.find(d=>p.quests.entries[d.id].status==='available');return next?`Đã hoàn thành chính tuyến trước. Gặp ${next.npcName} để nhận chính tuyến ${chainFor(next).number}: ${next.chainName}.`:'Bạn đã hoàn thành các nhiệm vụ chính tuyến hiện có.';}

function companions(p,encounter){if(encounter?.zoneId==='irrowa'&&encounter.members?.some(m=>m.type==='alpha')&&state(p,'forest-vargan').status==='active')return ['mickey'];if(encounter?.zoneId==='taxorr'&&encounter.members?.some(m=>m.type==='krokk')&&state(p,'rear-krokk').status==='active')return ['ivan'];return [];}
function ivanRecovered(p){return state(p,'rear-route').completed>0;}

function rewardHTML(rewards,p){
 const E=root.RemnantEconomy,I=root.RemnantItemArt;
 return `<div class="quest-rewards">${resolveRewards(rewards,p).map(r=>{
  const money=r.type==='relz',xp=r.type==='xp',gear=r.type==='gear',token=r.type==='companionToken',scroll=r.type==='scroll';
  const item=token?E.COMPANION_TOKEN:gear?root.RemnantProgression.standardItems().find(i=>i.id===r.id):scroll?E.KNOWLEDGE_SCROLLS[r.id]:E.ITEMS[r.id];
  const name=money?'Relz':xp?'Kinh nghiệm':item.name;
  const html=money?`<p>Nhận <b>${E.format(r.amount)} Relz</b> khi trả nhiệm vụ.</p>`
   :xp?`<p>Nhận <b>${r.amount} XP</b> khi trả nhiệm vụ. XP được cộng vào tiến trình lên cấp.</p>`
   :`<p>Phần thưởng: ${r.amount} ${esc(name)}.</p>`+(token?E.companionTokenDetails():gear?E.gearHTML(item):scroll?E.scrollDetails(r.id):E.itemHTML(r.id));
  const icon=money||xp?I.reward(r.type):gear?I.gear(item):I.consumable(item.id);
  return `<span class="quest-reward" tabindex="0" ${money||xp?'':'data-tooltip-style="item"'} data-tooltip="${esc(name)}" data-tooltip-heading="${esc(name)}" data-tooltip-html="${esc(html)}" aria-label="${esc(name)}">${icon}</span>`;
 }).join('')}</div>`;
}

function journal(p,type){normalize(p);if(type==='side')return Object.values(DEFINITIONS).filter(d=>d.type==='side'&&['active','ready'].includes(p.quests.entries[d.id].status));return Object.values(CHAINS).flatMap(chain=>{const main=chain.ids.map(id=>DEFINITIONS[id]);if(!main.some(d=>['active','ready','completed'].includes(p.quests.entries[d.id].status)))return [];const current=main.find(d=>['active','ready','available'].includes(p.quests.entries[d.id].status));return current?[current]:[];});}

function objectivesFor(d,s){return d.objectives?d.objectives.map(o=>({text:o.point?o.text:o.material?`Giao ${o.required} ${o.material==='wood'?'Gỗ':'Đá'} cho ${returnName(d)}`:`Hạ ${o.required} ${root.RemnantWorld.FOES[o.target].name} tại ${d.zoneId==='irrowa'?'rừng Irrawa':root.RemnantWorld.ZONES[d.zoneId].name}`,count:s.progress[objectiveKey(o)]||0,required:o.required})):[{text:d.objective||`Hạ ${d.required} ${targetName(s)} tại rừng Irrawa`,count:s.count,required:d.required}];}
function toggleTracked(p,id){normalize(p);const d=Object.hasOwn(DEFINITIONS,id)?DEFINITIONS[id]:null;if(!d||!['active','ready'].includes(p.quests.entries[id].status))return false;p.quests.tracked[d.type]=p.quests.tracked[d.type]===id?null:id;return true;}
function tracked(p){normalize(p);return ['main','side'].map(type=>p.quests.tracked[type]).filter(Boolean).map(id=>DEFINITIONS[id]);}
function trackerHTML(p){if(!p)return '';return tracked(p).map(d=>{const s=p.quests.entries[d.id];return `<section class="tracked-quest tracked-${d.type}" data-tracked-quest="${d.id}" data-quest-type="${d.type}"><span class="tracked-type">${d.type==='main'?'CHÍNH TUYẾN':'PHỤ TUYẾN'}</span><h3>${esc(d.name)}</h3><ul>${objectivesFor(d,s).map(o=>`<li class="${o.count===o.required?'tracked-done':''}"><span>${esc(o.text)}</span><b>${o.count} / ${o.required}</b></li>`).join('')}</ul>${s.status==='ready'?`<p class="tracked-return">Trở về ${esc(returnName(d))} ${d.rewards.length?'nhận thưởng':'hoàn thành nhiệm vụ'}.</p>`:''}</section>`;}).join('');}
function renderTracker(p){const host=root.document?.querySelector('#world-quest-tracker');if(!host)return;const html=trackerHTML(p);if(host.innerHTML!==html)host.innerHTML=html;host.hidden=!html||root.document.body.classList.contains('opening-active');}
const FLAG_ICON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V3m0 1c5-4 9 4 15 0v11c-6 4-10-4-15 0"/></svg>';

function createUI(bridge){const $=s=>document.querySelector(s),modal=$('#quest-dialog'),body=$('#quest-dialog-content');let selected=null,context=null,focusReturn=null;
 // Upgrade cached HTML as well as the current document.
 if(!$('#world-quest-tracker'))$('#exploration-field')?.insertAdjacentHTML('beforeend','<aside id="world-quest-tracker" class="world-quest-tracker" aria-label="Nhiệm vụ đang theo dõi" aria-live="polite" aria-atomic="true" hidden></aside>');
 function render(){const p=bridge.profile();if(!p)return;for(const type of ['main','side']){const list=journal(p,type),host=$('#quest-list-'+type);host.innerHTML=list.map(d=>{const active=['active','ready'].includes(p.quests.entries[d.id].status),pinned=p.quests.tracked[type]===d.id,label=(pinned?'Bỏ gắn cờ':'Gắn cờ')+' nhiệm vụ: '+d.name,tip=active?(pinned?'Bỏ theo dõi nhiệm vụ này.':'Hiện mục tiêu trên bản đồ thám hiểm. Mỗi loại theo dõi một nhiệm vụ.'):'Nhận nhiệm vụ trước khi gắn cờ.';return `<div class="quest-entry" data-quest-type="${type}"><button class="quest-card" data-quest="${d.id}">${esc(d.chainName||d.name)}${d.chain?`<small>Chặng ${d.stage}/${chainFor(d).ids.length} · ${esc(d.name)}</small>`:''}</button><span class="quest-flag-control" ${active?'':'tabindex="0"'} data-tooltip-heading="Theo dõi nhiệm vụ" data-tooltip="${esc(tip)}"><button type="button" class="quest-flag ${pinned?'is-tracked':''}" data-track-quest="${d.id}" aria-label="${esc(label)}" aria-pressed="${pinned}" ${active?'':'disabled'}>${FLAG_ICON}</button></span></div>`;}).join('')||`<p class="quest-empty">${esc(journalEmpty(p,type))}</p>`;host.querySelectorAll('[data-quest]').forEach(b=>b.onclick=()=>open(b.dataset.quest));host.querySelectorAll('[data-track-quest]').forEach(button=>button.onclick=event=>{event.stopPropagation();const id=button.dataset.trackQuest;if(!toggleTracked(bridge.profile(),id))return;root.RemnantUI.hideTooltip();bridge.changed();render();host.querySelector(`[data-track-quest="${id}"]`)?.focus();});}renderTracker(p);}

 function close(){modal.hidden=true;root.RemnantUI.hideTooltip();selected=null;context=null;if(focusReturn?.isConnected&&!focusReturn.closest('[hidden]'))focusReturn.focus();}
 function details(){const p=bridge.profile(),d=DEFINITIONS[selected];if(!p||!d)return close();const s=state(p,d.id),atGiver=context?.npcId===d.npcId,atReturn=context?.npcId===returnNPC(d),status={available:'Chưa nhận',active:'Đang thực hiện',ready:'Đã hoàn thành',completed:lastStage(d)?'Đã hoàn thành tuyến':d.kind==='tutorial'?'Đã hoàn thành':'Đã trả nhiệm vụ'}[s.status],next=nextStage(d);
 const speaker=Object.values(root.RemnantWorld.ZONES).flatMap(z=>z.npcs).find(n=>n.id===(context?.npcId||d.npcId));
 const description=d.chain?(s.status==='completed'?next?`Chặng này đã hoàn tất. Hãy gặp ${next.npcName} để tiếp tục nhiệm vụ.`:`Ngươi đã hoàn thành chuỗi ${d.chainName}. Hãy chuẩn bị cho hành trình phía trước.`:s.status==='ready'?d.readyText:d.intro):['ready','completed'].includes(s.status)?d.readyText||'Ngươi đã giúp những người lữ hành được an toàn hơn. Hãy nhận chút lộ phí này, và cả kinh nghiệm từ hành trình vừa qua.':d.intro||`Những con đường xuyên rừng Irrawa ngày càng nguy hiểm. ${targetName(s)} đang đe dọa người qua lại. Ta nhờ ngươi hạ ${d.required} đối thủ thuộc loại này để bảo vệ con đường về Solgaard.`;
 const objectives=objectivesFor(d,s),contactId=['active','ready'].includes(s.status)?returnNPC(d):d.npcId,contactZone=Object.values(root.RemnantWorld.ZONES).find(z=>z.npcs.some(n=>n.id===contactId));
 body.innerHTML=`<div class="world-dialog-portrait" style="--npc-color:${speaker?.color||'#b9b1cb'}">${(speaker&&root.RemnantActors?.html({...speaker,kind:'npc'}))||speaker?.icon||(d.type==='main'?'⚑':'✦')}</div><span class="eyebrow" style="color:${COLORS[d.type]}">${d.type==='main'?`NHIỆM VỤ CHÍNH TUYẾN ${chainFor(d).number}`:'NHIỆM VỤ PHỤ TUYẾN'} · ${status}</span><h2 id="quest-dialog-title">${esc(d.chainName||d.name)}</h2>${d.chain?`<h3>Chặng ${d.stage}/${chainFor(d).ids.length} · ${esc(d.name)}</h3>`:''}<p class="quest-giver">${esc(speaker?.name||d.npcName)}</p><p>${esc(description)}</p><h3>Yêu cầu</h3>${objectives.map(o=>`<div class="quest-objective ${o.count===o.required?'objective-done':''}"><span>${esc(o.text)}</span><strong>${o.count} / ${o.required}</strong></div>`).join('')}<p>${s.status==='ready'?atReturn&&d.kind==='tutorial'?'':`Trở về ${esc(returnName(d))} để trả nhiệm vụ.`:s.status==='active'?d.kind==='tutorial'?'Chỉ cần xem các gói để hoàn thành bước này.':d.kind==='talk'?'Bấm vào người cần gặp để báo cáo.':d.kind==='materials'?'Nguyên liệu có sẵn trong túi được tính. Khi trả nhiệm vụ sẽ tiêu hao 20 Gỗ và 20 Đá.':d.kind==='interact'?'Bấm các điểm nhiệm vụ trên bản đồ để tới gần và tương tác.':'Chỉ tính vật phẩm và đối thủ sau khi nhận nhiệm vụ.':d.repeatable?'Nhiệm vụ có thể nhận lại sau khi hoàn thành và trả thưởng.':s.status==='completed'?'Phần thưởng chặng này đã được nhận.':`Gặp ${esc(d.npcName)} để nhận chỉ thị.`}</p>${d.rewards.length?`<h3>${s.status==='completed'?'Phần thưởng đã nhận':'Phần thưởng'}</h3>${rewardHTML(d.rewards,p)}`:''}${s.status!=='completed'&&!atGiver&&!atReturn?`<p>Gặp ${esc(['active','ready'].includes(s.status)?returnName(d):d.npcName)} tại ${esc(contactZone?.name||'địa điểm của NPC')} để nhận hoặc trả nhiệm vụ.</p>`:''}<div class="world-dialog-actions"><button id="quest-back">${context?.onBack?'← Quay lại':'Đóng'}</button>${atGiver&&s.status==='available'?'<button class="primary" id="quest-accept">Nhận nhiệm vụ</button>':''}${atReturn&&s.status==='ready'?`<button class="primary" id="quest-claim">${d.rewards.length?'Trả nhiệm vụ · Nhận thưởng':'Hoàn thành nhiệm vụ'}</button>`:''}${s.status==='completed'&&next&&context?.npcId===next.npcId?'<button class="primary" id="quest-next">Nhiệm vụ tiếp theo →</button>':''}</div>`;
 body.querySelector('#quest-back').onclick=()=>{const back=context?.onBack;close();back?.();};body.querySelector('#quest-accept')?.addEventListener('click',()=>{if(accept(bridge.profile(),selected,context?.npcId)){bridge.changed();renderTracker(bridge.profile());bridge.notify('Đã nhận: '+(d.chainName||d.name));details();}});body.querySelector('#quest-claim')?.addEventListener('click',()=>{const rewards=claim(bridge.profile(),selected,context?.npcId);if(!rewards)return;if(rewards.length)bridge.reward(rewards);bridge.changed();bridge.notify(d.repeatable?'Đã trả nhiệm vụ: '+rewards.map(r=>`+${r.amount} ${r.type==='xp'?'XP':'Relz'}`).join(' · ')+'. Có thể nhận lượt tiếp theo.':lastStage(d)?'Đã hoàn thành tuyến: '+d.chainName+'.':'Đã nhận phần thưởng: '+d.name);details();});body.querySelector('#quest-next')?.addEventListener('click',()=>{selected=next.id;details();});body.querySelector('button')?.focus();}
 function open(id,options=null){if(!DEFINITIONS[id]||!bridge.profile()||state(bridge.profile(),id).status==='locked')return;selected=id;context=options;root.RemnantUI.announcePopup('quest-dialog');focusReturn=document.activeElement;modal.hidden=false;details();}
 $('#close-quest-dialog').onclick=close;modal.addEventListener('click',e=>{if(e.target===modal)close();});document.addEventListener('keydown',e=>{if(modal.hidden)return;if(e.key==='Escape'){if(!$('#game-tooltip').hidden){root.RemnantUI.hideTooltip();}else close();e.preventDefault();e.stopImmediatePropagation();}else if(e.key.toLowerCase()==='m'){e.preventDefault();e.stopImmediatePropagation();}else if(e.key==='Tab'){const controls=[...modal.querySelectorAll('button:not([disabled]),[tabindex="0"]')],first=controls[0],last=controls.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus();}e.stopImmediatePropagation();}},true);root.RemnantUI.registerPopup('quest-dialog',close);return {render,open,close};}
root.RemnantQuests={QUEST_ITEM_DROP_CHANCE,DEFINITIONS,REPEATABLES,CHAIN,SUPPLY_CHAIN,FOREST_CHAIN,REAR_CHAIN,COORDINATION_CHAIN,FRONTIER_CHAIN,MAWLES_CHAIN,ARRAGONA_CHAIN,CHAINS,COLORS,TARGETS,normalize,state,forNPC,marker,accept,recordTalk,recordTrainingVisit,recordKill,recordInteract,worldPoints,claim,targetName,questItems,chainComplete,journal,companions,ivanRecovered,toggleTracked,tracked,trackerHTML,renderTracker,createUI};
})(globalThis);

;
/* exploration.js */
(function(root){
'use strict';
const W=root.RemnantWorld,R=root.RemnantRules,Q=root.RemnantQuests,$=s=>document.querySelector(s),esc=R.escapeHTML,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function artwork(id){const preview=root.RemnantWorldArt?.minimap(W.ZONES[id]);if(preview)return `<svg viewBox="0 0 220 140" aria-hidden="true"><image href="${preview}" width="220" height="140" preserveAspectRatio="xMidYMid slice"/></svg>`;if(id==='frontier')return `<svg viewBox="0 0 220 140" aria-hidden="true"><path fill="#43453d" d="M0 0h220v140H0z"/><path fill="#8c8061" d="M0 0h75l65 140H0z"/><path stroke="#b4a782" stroke-width="13" d="M75 0l28 58m13 27 24 55"/><path fill="#292c27" d="M94 56h35v29H94z"/><path fill="#b6a486" d="M15 90l23-28 22 28zm25 32 24-32 24 32z"/><path fill="#8d7460" d="M8 15h40v33H8z"/><path stroke="#d8c6a1" stroke-width="8" d="M5 130l102-61 90-37"/><g fill="#272a27"><ellipse cx="165" cy="100" rx="24" ry="10"/><path d="M184 65l-6-35 11 8-2 29zM149 46l-5-36 9 10 1 24z"/></g><path fill="#da813d" d="M172 114l7-25 7 11 6-18 8 32z"/></svg>`;if(id==='bolspock')return `<svg viewBox="0 0 220 140" aria-hidden="true"><defs><linearGradient id="bolspock-sky" x2="0" y2="1"><stop stop-color="#222b32"/><stop offset="1" stop-color="#65534a"/></linearGradient></defs><path fill="url(#bolspock-sky)" d="M0 0h220v140H0z"/><path fill="#333d37" d="M0 90l40-18 35 8 45-26 60 20 40-8v74H0z"/><path stroke="#34312d" stroke-width="8" d="M27 126L23 30M23 64L4 45M24 78L49 41M170 131L180 17M177 58L150 35M177 80L206 51"/><path fill="#5d6457" d="M68 105l16-48 32 51zM125 119l9-45 31 45z"/><path fill="#bd6033" d="M20 136l14-42 8 23 10-35 14 54zM149 132l15-54 7 20 12-33 20 67z"/><path fill="#efac50" d="M31 136l9-26 8 26zM163 132l10-29 10 29z"/><path fill="#202627" d="M0 134l43-5 42 7 52-9 83 7v6H0z"/></svg>`;if(id==='taxorr')return `<svg viewBox="0 0 220 140" aria-hidden="true"><defs><linearGradient id="taxorr-green"><stop stop-color="#91b968"/><stop offset="1" stop-color="#153d35"/></linearGradient></defs><path fill="url(#taxorr-green)" d="M0 0h220v140H0z"/><path fill="#5d877b" opacity=".55" d="M0 93q50-23 95 2t125-5v50H0z"/><path stroke="#535448" stroke-width="9" fill="none" d="M34 140L30 22M30 58L8 36M31 75L57 42M164 140L173 12M170 49L145 21M169 77L209 36M98 110L94 53M95 74L76 57"/><path stroke="#a09576" stroke-width="2" d="M34 135L30 27M166 133L173 17"/><g fill="#9462ad" opacity=".6"><ellipse cx="60" cy="121" rx="18" ry="5"/><ellipse cx="186" cy="110" rx="13" ry="5"/><ellipse cx="121" cy="100" rx="9" ry="3"/></g><path stroke="#666149" stroke-width="12" d="M8 123l57-11"/><path stroke="#9ba970" stroke-width="2" d="M77 125l-5-12m7 10 5-13m52 23 4-14"/></svg>`;return id==='solgaard'?`<svg viewBox="0 0 220 140" aria-hidden="true"><defs><linearGradient id="city-sky" x2="0" y2="1"><stop stop-color="#6e7e7d"/><stop offset="1" stop-color="#b7aa83"/></linearGradient></defs><path fill="url(#city-sky)" d="M0 0h220v140H0z"/><circle cx="168" cy="35" r="21" fill="#e5d5aa" opacity=".65"/><path fill="#344740" d="M0 83l40-38 35 32 56-30 41 33 48-17v77H0z"/><path fill="#8c8c73" d="M28 49h30v72H28zM157 37h32v84h-32zM58 83h99v38H58z"/><path fill="#b5ae8f" d="M24 46h10v-9h7v9h8v-9h8v9h6v10H24zM153 33h10V23h8v10h9V23h9v10h5v11h-41z"/><path fill="#23372f" d="M96 121V97q13-25 26 0v24zM39 69h10v16H39zM168 57h10v16h-10z"/><path fill="#5a6651" d="M0 120l30-10 23 11 12-13 27 22 56-11 35 9 37-21v33H0z"/><path fill="#a29470" d="M84 140l22-38 10 2 24 36z"/></svg>`:`<svg viewBox="0 0 220 140" aria-hidden="true"><defs><linearGradient id="forest-sky" x2="0" y2="1"><stop stop-color="#4b7774"/><stop offset="1" stop-color="#b1be8e"/></linearGradient></defs><path fill="url(#forest-sky)" d="M0 0h220v140H0z"/><circle cx="141" cy="36" r="24" fill="#e0d7a2" opacity=".6"/><path fill="#2c5343" d="M0 95l26-38 28 18 18-32 30 41 30-27 32 32 24-36 32 36v51H0z"/><path stroke="#594d36" stroke-width="13" d="M27 0l10 140M190 0l-9 140M78 0l-4 86"/><g fill="#234b39"><ellipse cx="30" cy="20" rx="60" ry="36"/><ellipse cx="190" cy="16" rx="64" ry="45"/><ellipse cx="76" cy="4" rx="56" ry="25"/></g><path fill="#50704a" d="M0 119q45-23 102 5t118-9v25H0z"/><path fill="#b0a77c" d="M93 140l34-55 8 1-15 54z"/><path fill="#b1b9aa" d="M151 126l6-14 20-4 10 18z"/><path fill="#a8805c" d="M165 116l10-6 5 9-11 4z"/></svg>`;}
function create(bridge){
 const canvas=$('#exploration-canvas'),g=canvas.getContext('2d'),frameEl=$('#exploration-field'),layer=$('#world-markers'),drawer=$('#location-drawer'),modal=$('#world-modal'),mini=$('#world-minimap');
 let miniBossReady=null,storyLocked=false,state=null,zone=null,player={x:36,y:31},camera={x:0,y:0},path=[],destination=null,pointer=null,visible=false,running=false,lastNow=0,saveClock=0,width=1200,height=720,scale=44,focusReturn=null,selectedEntity=null,walking=0,locationFocus=null,panGesture=null,suppressPanClick=false,manualCamera=false;
 const art=root.RemnantWorldArt,markerButtons=new Map(),npcMarks=new Map();
 let sceneZone=null,backdrop=null,vignette=null,scenery=[],sceneEntities=[],markerCamera=null,overlayAt=-Infinity,walkingSinceSave=false;
 function resetScene(){
  sceneZone=null;backdrop=null;scenery=[];sceneEntities=[];markerCamera=null;
  markerButtons.clear();npcMarks.clear();layer.replaceChildren();overlayAt=-Infinity;
 }
 function prepareScene(){
  if(sceneZone===zone)return;
  sceneZone=zone;backdrop=null;vignette=null;
  scenery=[...(zone.props||[]).map(prop=>({y:prop.y,prop})),
   ...zone.obstacles.filter(o=>o.type!=='arragonaWater').map(obstacle=>({y:obstacle.y+(obstacle.h||0),obstacle}))].sort((a,b)=>a.y-b.y);
 }
 const ensure=()=>{if(!bridge.profile())return false;if(!state){state=W.normalize(bridge.profile().world);const relocated=!W.zoneAccess(bridge.profile(),state.zoneId).allowed;if(relocated){state.zoneId='solgaard';state.collected=[];state.defeated=[];}bridge.profile().world=state;zone=W.visitZone(state);player={...state.positions[state.zoneId]};center();if(relocated)bridge.save();}return true;};
 function persist(){if(!state)return;state.positions[zone.id]={x:player.x,y:player.y};bridge.profile().world=state;bridge.save();walkingSinceSave=false;saveClock=0;}
 function viewport(){const d=W.dimensions(zone);return {w:Math.min(d.width,width/scale),h:Math.min(d.height,height/scale)};}
 function clampCamera(){const v=viewport(),d=W.dimensions(zone);camera.x=clamp(camera.x,0,d.width-v.w);camera.y=clamp(camera.y,0,d.height-v.h);}
 function center(){manualCamera=false;const v=viewport();camera={x:player.x-v.w/2,y:player.y-v.h/2};clampCamera();}
 function resize(){const rect=frameEl.getBoundingClientRect();width=Math.max(1,rect.width||1200);height=Math.max(300,rect.height||720);scale=zone?.tomb?width/W.dimensions(zone).width:width<600?32:44;const dpr=Math.min(root.devicePixelRatio||1,2);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);vignette=null;g.setTransform(dpr,0,0,dpr,0,0);if(zone){clampCamera();render();}}
 function syncQuestBoss(){if(zone?.id!=='frontier')return;const active=bridge.profile().quests?.entries?.['frontier-bear']?.status==='active';zone.encounters=zone.encounters.map(e=>{if(e.id!==W.FRONTIER_MINIBOSS.id||!!e.questId===active)return e;const {questId,...boss}=e;return active?{...boss,questId:'frontier-bear'}:boss;});}
 function entities(wallNow=Date.now()){syncQuestBoss();return [...Q.worldPoints(bridge.profile(),zone.id).map(e=>({...e,kind:'questpoint'})),...(zone.portals||[]).map(e=>({...e,kind:'portal'})),...zone.npcs.map(e=>({...e,kind:'npc'})),...zone.encounters.filter(e=>W.encounterAvailable(state,zone.id,e,wallNow)).map(e=>({...W.encounterForLevel(zone,e,bridge.profile().level),kind:'encounter'})),...(zone.chests||[]).filter(e=>!state.collected.includes(e.id)&&e.stage<=W.tombStage(state)).map(e=>({...e,kind:'chest'})),...zone.resources.filter(e=>!state.collected.includes(e.id)).map(e=>({...e,kind:'resource'}))];}
 function setText(node,value){if(node.textContent!==value)node.textContent=value;}
 function updateFallenMarker(boss){
  let marker=markerButtons.get(boss.id);
  if(!marker){
   marker=document.createElement('div');
   marker.className='world-fallen-miniboss';
   marker.dataset.worldFallenMiniboss=boss.encounterId;
   marker.innerHTML=`<strong>${esc(boss.name)}</strong><span>Hồi sinh sau <time role="timer"></time></span>`;
   layer.append(marker);markerButtons.set(boss.id,marker);
  }
  const seconds=Math.ceil(boss.remaining/1000),clock=marker.querySelector('time');
  const minutes=String(Math.floor(seconds/60)).padStart(2,'0'),remainder=String(seconds%60).padStart(2,'0');
  setText(clock,`${minutes}:${remainder}`);
  marker.style.setProperty('--fallen-head-height',1.15*(root.RemnantActors?.heightFor({foeType:boss.members[0].type})||1)*scale+'px');
 }
 function updateMarkers(list){
  const ids=new Set(list.map(entity=>entity.id)),profile=bridge.profile();
  for(const [id,button]of markerButtons)if(!ids.has(id)){button.remove();markerButtons.delete(id);}
  npcMarks.clear();
  for(const e of list){
   if(e.kind==='fallen-miniboss'){updateFallenMarker(e);continue;}
   const boss=e.kind==='encounter'&&e.members[0]?.type===W.TOMB_BOSS;
   let button=markerButtons.get(e.id);
   if(!button){
    button=document.createElement('button');button.type='button';
    button.className=`world-marker world-${e.kind}${e.miniboss||boss?' world-miniboss':''}`;
    button.dataset.worldEntity=e.id;button.setAttribute('aria-label',e.name);
    button.dataset.tooltipHeading=e.name;
    button.dataset.tooltip=e.kind==='questpoint'?e.action:e.kind==='npc'?'Nhấn để đến gần và trò chuyện.':e.kind==='encounter'?'Nhấn để đến gần và xem nhóm đối thủ.':e.kind==='chest'?'Nhấn để đến gần và mở rương.':e.type==='wood'?'Nhặt 1–3 que gỗ.':'Khai thác 1–3 tài nguyên.';
    const icon=e.kind==='questpoint'?'<span class="world-questpoint-icon" aria-hidden="true">✦</span>':e.kind==='npc'?'<span class="npc-quest-mark" aria-hidden="true" hidden></span>':(e.miniboss||boss)?'<span class="miniboss-crown" aria-hidden="true"><svg viewBox="0 0 24 18"><path d="M3 13 1 3l6 5 5-7 5 7 6-5-2 10ZM3 15h18v2H3Z"/></svg></span>':'';
    const detail=e.kind==='encounter'?`<small>${e.miniboss?'MINIBOSS · ':e.members[0]?.type===W.TOMB_BOSS?'BOSS · ':''}Lv.${Math.min(...e.members.map(m=>m.level))} · ${e.members.length} đối thủ</small>`:e.kind==='portal'?'<small></small>':'';
    button.innerHTML=`${icon}<span class="world-entity-label">${esc(e.name)}${detail}</span>`;
    button.addEventListener('click',()=>interact(e.id));layer.append(button);markerButtons.set(e.id,button);
   }
   if(e.miniboss||boss)button.style.setProperty('--boss-head-height',1.65*(root.RemnantActors?.heightFor({foeType:e.members[0].type})||1)*scale+'px');
   if(e.kind==='npc'){
    const wounded=e.pose==='wounded'&&!(e.id==='ivan'&&Q.ivanRecovered(profile));
    const mark=Q.marker(profile,e.id),badge=button.querySelector('.npc-quest-mark');
    npcMarks.set(e.id,{mark,wounded});
    button.style.setProperty('--npc-head-height',(wounded?1.2:1.65)*scale+'px');
    if(badge.hidden!==!mark)badge.hidden=!mark;
    if(mark){setText(badge,mark.symbol);badge.style.color=mark.color;badge.dataset.questStatus=mark.status;}
   }
   if(e.kind==='portal'){
    const access=W.zoneAccess(profile,e.destination);
    button.classList.toggle('portal-locked',!access.allowed);button.setAttribute('aria-disabled',String(!access.allowed));
    button.style.setProperty('--portal-color',access.allowed?e.color:'#a6b2ac');
    setText(button.querySelector('small'),access.allowed?'Dịch chuyển':'Đang khóa');
    button.dataset.tooltip=access.allowed?'Nhấn để đi đến cổng và dịch chuyển.':access.reason;
   }
  }
 }
 function positionMarkers(bounds,force){
  if(!force&&markerCamera?.x===camera.x&&markerCamera?.y===camera.y)return;
  markerCamera={...camera};
  for(const e of sceneEntities){
   const button=markerButtons.get(e.id),x=e.x-camera.x,y=e.y-camera.y;
   const offscreen=x < -1||x>bounds.w+1||y < -1||y>bounds.h+1;
   if(button.hidden!==offscreen)button.hidden=offscreen;
   if(offscreen)continue;
   button.style.left=x*scale+'px';button.style.top=y*scale+'px';
   if(e.kind==='portal')button.dataset.portalEdge=x>bounds.w-2?'right':x<2?'left':'center';
  }
 }
 function hud(){
  const {width,height}=W.dimensions(zone);
  setText($('.world-hud span:last-child'),`${width} × ${height}m · Bấm trái để đi · Giữ trái và kéo để xem bản đồ`);
  const label=`${zone.name}, ${width} × ${height} mét`;
  if(canvas.getAttribute('aria-label')!==label)canvas.setAttribute('aria-label',label);
  setText($('#world-place-name'),zone.name);const band=zone.tomb?`Quái Lv.${bridge.profile().level} · ${W.tombStage(state)}/6 chốt`:zone.levelLabel;
  setText($('#world-place-level'),band+(zone.width?` · ${width} × ${height}m`:''));
  setText($('#world-player-name'),bridge.profile().name);
  setText($('#world-bag-count'),String(Object.values(state.materials).reduce((a,b)=>a+b,0)));
 }
 function render(now=performance.now(),force=true){
  if(!zone)return;
  prepareScene();
  const refresh=force||now-overlayAt>=200;
  if(refresh){
   overlayAt=now;
   const wallNow=Date.now(),remaining=W.minibossRemaining(state,zone.id,wallNow),boss=W.MINIBOSSES[zone.id];
   if(!mini.hidden&&miniBossReady!==(remaining===0))renderMini();
   Q.renderTracker?.(bridge.profile());sceneEntities=entities(wallNow);
   if(boss&&remaining>0){
    sceneEntities.push({...boss,id:`fallen-${boss.id}`,encounterId:boss.id,kind:'fallen-miniboss',remaining,defeatedAt:wallNow+remaining-W.MINIBOSS_RESPAWN_MS});
   }
   updateMarkers(sceneEntities);hud();
  }
  const bounds=viewport();positionMarkers(bounds,refresh);
  setText($('#world-coordinates'),`${player.x.toFixed(1)}, ${player.y.toFixed(1)} m`);
  if(force||drawer.hidden&&modal.hidden&&mini.hidden)draw(now,bounds);
 }
 function closeLocations(restore=true){drawer.hidden=true;root.RemnantUI.hideTooltip();if(restore&&locationFocus?.isConnected&&!locationFocus.closest('[hidden]'))locationFocus.focus();}
 function regionMenu(){const regions=Object.values(W.REGIONS);$('#location-title').textContent='Chọn vùng đất';$('#location-breadcrumb').textContent='THÁM HIỂM / VÙNG ĐẤT';$('#location-intro').textContent='Chọn vùng đất để xem những địa điểm có thể thám hiểm.';$('#location-back').hidden=true;$('#location-list').hidden=true;$('#location-list').replaceChildren();$('#region-list').hidden=false;$('#region-list').innerHTML=regions.map(r=>`<button class="location-card region-card" data-region="${r.id}"><span class="location-art">${artwork('solgaard')}</span><span class="location-copy"><b>${r.name}</b><small>${r.levelLabel}</small><span>Khám phá vùng đất →</span></span></button>`).join('');$('#region-list').querySelectorAll('[data-region]').forEach(b=>b.onclick=()=>showRegion(b.dataset.region));}
 function showRegion(id){const region=W.REGIONS[id];if(!region)return;$('#region-list').hidden=true;$('#location-list').hidden=false;$('#location-back').hidden=false;$('#location-title').textContent=region.name+' · '+region.levelLabel;$('#location-breadcrumb').textContent='THÁM HIỂM / '+region.name;$('#location-intro').textContent='Chọn địa điểm để tiếp tục hành trình.';$('#location-list').innerHTML=region.zones.map(id=>W.ZONES[id]).map(z=>{const access=W.zoneAccess(bridge.profile(),z.id),card=`<button class="location-card ${z.id===zone.id?'current-zone':''}" data-zone="${z.id}" ${access.allowed?'':'disabled aria-disabled="true"'}><span class="location-art">${artwork(z.id)}</span><span class="location-copy"><b>${z.name}</b><small>${z.levelLabel}</small><span>${access.allowed?z.subtitle+' →':'Đang khóa · '+access.reason}</span></span></button>`;return access.allowed?card:`<div class="locked-location" tabindex="0" data-tooltip-heading="${esc(z.name)}" data-tooltip="${esc(access.reason)}">${card}</div>`;}).join('');drawer.querySelectorAll('[data-zone]').forEach(b=>b.onclick=()=>enterZone(b.dataset.zone));$('#location-list button')?.focus();}
 function showLocations(){if(storyLocked||!ensure())return;cancelPan();path=[];destination=null;pointer=null;root.RemnantUI.announcePopup('location-drawer');locationFocus=document.activeElement;regionMenu();drawer.hidden=false;$('#close-locations').focus();}
 function enterZone(id,{arrivalPortalId=null,arrivalCoachId=null,arrivalNpcId=null}={}){if(storyLocked||!W.ZONES[id]||!ensure())return;const access=W.zoneAccess(bridge.profile(),id);if(!access.allowed)return bridge.notify(access.reason);cancelPan();persist();const nextState={...state,seeds:{...state.seeds},positions:{...state.positions}},nextZone=id!==state.zoneId?W.regenerate(nextState,id):W.getZone(nextState,id),point=arrivalCoachId||arrivalNpcId?W.coachArrival(nextZone,arrivalCoachId||arrivalNpcId):arrivalPortalId?W.portalArrival(nextZone,arrivalPortalId):{...nextState.positions[id]};if(!point)return bridge.notify('Không có vị trí dịch chuyển an toàn.');state=nextState;state.zoneId=id;zone=W.visitZone(state);player=point;path=[];destination=null;drawer.hidden=true;mini.hidden=true;closeModal();root.RemnantUI.hideTooltip();resetScene();resize();center();persist();render();frameEl.focus();return true;}
 function travelToCoach(id,fromId=null){if(storyLocked||!ensure())return false;const E=root.RemnantEconomy,p=bridge.profile(),target=W.COACHES[id],blocked=bridge.travelReason?.()||(zone.tomb?'Hãy gặp Isaac hoặc dùng cổng để rời Cổ Mộ.':!target?'Điểm dịch chuyển không hợp lệ.':fromId?E.coachTravelReason(p,fromId,id):E.recallUseReason(p));if(blocked){bridge.notify(blocked);return false;}if(fromId&&(!selectedEntity||selectedEntity.id!==fromId||W.COACHES[fromId]?.zoneId!==zone.id))return false;if(!enterZone(target.zoneId,{arrivalCoachId:id}))return false;if(fromId)p.relz-=E.COACH_FARE;else p.recallStones--;persist();bridge.inventoryChanged();bridge.notify(`Đã tới ${target.name}${fromId?' · −50 Relz.':' · Đã dùng 1 Đá Hồi Thành.'}`);return true;}

 function setVisible(value){cancelPan();visible=value;if(!value){path=[];destination=null;pointer=null;if(state)persist();closeModal();mini.hidden=true;drawer.hidden=true;return;}if(!ensure())return;resize();if(!running){running=true;lastNow=performance.now();requestAnimationFrame(frame);}}
 function closeModal(){modal.hidden=true;selectedEntity=null;if(focusReturn?.isConnected)focusReturn.focus();}
 function openModal(e){if(storyLocked)return;if(e.kind==='npc'&&Q.recordTalk(bridge.profile(),e.id))persist();cancelPan();path=[];destination=null;selectedEntity=e;focusReturn=document.activeElement;root.RemnantUI.announcePopup('world-modal');modal.hidden=false;const body=$('#world-modal-content');body.parentElement.classList.remove('shop-wide');
  if(e.kind==='chest'){tombChest(body,e);return;}
  if(e.kind==='npc'&&(e.id===W.ISAAC.id||e.id==='isaac-tomb')){isaacDialogue(body,e);return;}
  if(e.kind==='npc'&&e.envoy){signatureEnvoyDialogue(body,e);return;}
  if(e.kind==='npc'&&W.COACHES[e.id]){coach(body,e);return;}
  if(e.kind==='npc'&&['harrington','tommo'].includes(e.id)){healer(body,e);return;}
  if(e.kind==='npc'&&['arch','mustafa'].includes(e.id)){blacksmith(body,e);return;}
  if(e.kind==='npc')body.innerHTML=`<div class="world-dialog-portrait" style="--npc-color:${e.color}">${(root.RemnantActors?.html({...e,kind:"npc",wounded:e.id==="ivan"&&!Q.ivanRecovered(bridge.profile())})||e.icon)}</div><span class="eyebrow">${['cedric','anderson'].includes(e.id)||e.faction==='army'?'QUÂN ĐỘI TEBACIA':zone.id==='arragona'?'LÀNG ARRAGONA':'NGƯỜI DÂN SOLGAARD'}</span><h2>${esc(e.name)}</h2><p>${e.id==='ivan'?(Q.ivanRecovered(bridge.profile())?'Nhờ thuốc của Ulricht, ta đã đủ sức trở lại chiến đấu. Hậu tuyến vẫn cần chúng ta bảo vệ.':'Ivan ngồi tựa vào tảng đá, một tay giữ vết thương ở bụng. Ngươi từ Solgaard tới sao? Hãy nói cho ta biết tình hình.'):e.quote||W.NPC_QUOTES[e.id]||'Hãy giữ vững hy vọng. Những người còn ở đây vẫn đang cùng nhau vượt qua bóng tối.'}</p><button class="primary" data-world-close>Quay lại →</button>`;
  else if(e.kind==='questpoint')body.innerHTML=`<span class="eyebrow">NHIỆM VỤ · ${esc(zone.name.toUpperCase())}</span><h2>${esc(e.name)}</h2><p>${esc(e.description)}</p><div class="world-dialog-actions"><button data-world-close>Quay lại</button><button class="primary" id="world-quest-interact">${esc(e.action)}</button></div>`;
  else body.innerHTML=`<span class="eyebrow">${e.miniboss?'MINIBOSS':e.members[0]?.type===W.TOMB_BOSS?'BOSS':'GIAO TRANH'} · ${esc(zone.name.toLocaleUpperCase('vi'))}</span><h2>${esc(e.name)}</h2><p>Nhóm đối thủ đang chặn con đường phía trước.</p><div class="encounter-members">${e.members.map((member,index)=>encounterMember(member,index,e.members.length)).join('')}</div><p class="encounter-reward">Thưởng chiến thắng: <b>${e.reward} XP · ${root.RemnantEconomy.format(root.RemnantEconomy.reward(e.members))} Relz</b></p>${Q.companions(bridge.profile(),{...e,zoneId:zone.id}).map(id=>{const ally=root.RemnantNPCSkills.COMPANIONS[id];return `<p class="encounter-allies">${esc(ally.name)} · ${ally.role} Lv${ally.level} sẽ tự động tham chiến cùng bạn.</p>`;}).join('')}${e.miniboss?`<p>${esc(root.RemnantEconomy.minibossLootSummary(e.members))}</p>`:''}<div class="world-dialog-actions"><button data-world-close>Quay lại</button><button class="primary" id="world-fight">⚔ Chiến đấu</button></div>`;
  if(e.kind==='npc')addQuestOptions(body,e);
  body.querySelector('#world-quest-interact')?.addEventListener('click',()=>{if(selectedEntity?.id!==e.id||!Q.recordInteract(bridge.profile(),zone.id,e.id))return;persist();bridge.inventoryChanged();closeModal();render();bridge.notify(e.group==='repairs'?'Đã gia cố một vị trí chiến lũy.':e.group==='supplies'?'+1 Kiện Quân Nhu.':'Đã ghi nhận dấu vết.');});
  body.querySelectorAll('[data-world-close]').forEach(b=>b.addEventListener('click',closeModal));body.querySelector('#world-fight')?.addEventListener('click',()=>{const current=selectedEntity;if(!current||!W.encounterAvailable(state,zone.id,current))return;persist();closeModal();bridge.fight({...current,zoneId:zone.id,zoneName:zone.name});});body.querySelector('button')?.focus();
 }
 function isaacDialogue(body,npc){
  const inside=zone.tomb,cleared=inside&&zone.portals.length>0;
  const access=W.zoneAccess(bridge.profile(),W.TOMB_ID);
  body.parentElement.classList.remove('shop-wide');
  const options=inside?'<button id="isaac-shop">Mua thuốc</button>':`
   <button id="isaac-enter" ${access.allowed?'':'disabled'}>Vào phụ bản${access.allowed?'':' · Cần Lv30'}</button>`;
  body.innerHTML=`<div class="world-dialog-portrait" style="--npc-color:${npc.color}">${root.RemnantActors?.html({...npc,kind:'npc'})||npc.icon}</div><span class="eyebrow">CỔ MỘ LÒNG HỒ</span><h2>${esc(npc.name)}</h2><p>${esc(npc.quote)}</p><div class="harrington-options">${options}</div><div class="world-dialog-actions"><button data-world-close>Quay lại</button>${inside&&!cleared?'<button id="isaac-leave" class="primary">Kết thúc phụ bản sớm</button>':''}</div>`;
  if(!inside)addQuestOptions(body,npc);
  body.querySelector('[data-world-close]').onclick=closeModal;
  const shop=body.querySelector('#isaac-shop');
  if(shop)shop.onclick=()=>{
   body.parentElement.classList.add('shop-wide');
   bridge.shop(body,'buy',()=>isaacDialogue(body,npc),closeModal,W.ISAAC.id);
   body.querySelector('#shop-back').focus();
  };
  const travel=(id,options)=>{
   const blocked=bridge.travelReason?.();if(blocked)return bridge.notify(blocked);
   if(!enterZone(id,options))return;
   bridge.notify(inside?'Đã rời Cổ Mộ Lòng Hồ.':'Đã vào Cổ Mộ Lòng Hồ. Hạ từng chốt để mở đường.');
  };
  const enter=body.querySelector('#isaac-enter'),leave=body.querySelector('#isaac-leave');
  if(enter)enter.onclick=()=>travel(W.TOMB_ID);
  if(leave)leave.onclick=()=>travel('mawles',{arrivalNpcId:W.ISAAC.id});
  body.querySelector('button')?.focus();
 }
 function signatureEnvoyDialogue(body,npc){
  body.parentElement.classList.remove('shop-wide');
  body.innerHTML=`<div class="world-dialog-portrait" style="--npc-color:${npc.color}">${root.RemnantActors?.html({...npc,kind:'npc'})||npc.icon}</div><span class="eyebrow">${esc(zone.name.toLocaleUpperCase('vi'))}</span><h2>${esc(npc.name)}</h2><p>${esc(npc.quote)}</p><div class="harrington-options"><button id="signature-envoy-exchange" class="primary">Trao đổi trang bị trấn phái</button></div><div class="world-dialog-actions"><button data-world-close>Quay lại</button></div>`;
  body.querySelector('[data-world-close]').onclick=closeModal;
  const exchange=body.querySelector('#signature-envoy-exchange');
  exchange.onclick=()=>{
   body.parentElement.classList.add('shop-wide');
   bridge.tombExchange(body,()=>signatureEnvoyDialogue(body,npc),closeModal);
  };
  exchange.focus();
 }
 function tombChest(body,chest){
  const E=root.RemnantEconomy,p=bridge.profile();
  body.innerHTML=`<span class="eyebrow">CỔ MỘ LÒNG HỒ</span><h2>${esc(chest.name)}</h2><p>Rương chứa Relz và có thể cho nhiều nhóm vật phẩm trong cùng lần mở.</p><div class="world-dialog-actions"><button data-world-close>Quay lại</button><button class="primary" id="tomb-open-chest">Mở rương</button></div>`;
  body.querySelector('[data-world-close]').onclick=closeModal;
  body.querySelector('#tomb-open-chest').onclick=()=>{
   if(!zone.tomb||selectedEntity?.id!==chest.id||state.collected.includes(chest.id)||chest.stage>W.tombStage(state))return;
   const {drops,relz}=E.tombChestLoot(p.level,chest.grade);
   state.collected.push(chest.id);E.grantLoot(p,drops,relz);persist();bridge.inventoryChanged();
   body.innerHTML=`<span class="eyebrow">CỔ MỘ LÒNG HỒ</span><h2>${esc(chest.name)}</h2><p>+${E.format(relz)} Relz</p><div class="result-loot">${E.lootHTML(drops)}</div><div class="world-dialog-actions"><button class="primary" data-world-close>Tiếp tục</button></div>`;
   const close=body.querySelector('[data-world-close]');close.onclick=closeModal;close.focus();render();
  };
  body.querySelector('button').focus();
 }
 function drawTombChest(chest,now){
  g.save();
  if(chest.grade==='silver')g.filter='grayscale(.85) brightness(1.18)';
  if(!root.RemnantActors?.draw(g,{foeType:'tombChest',hp:1},chest.x,chest.y,.73,now)){
   g.fillStyle=chest.grade==='gold'?'#c69b53':'#99a8ad';g.fillRect(chest.x-.40,chest.y-.58,.8,.58);
  }
  g.restore();
 }
 function encounterMember(member,index,count){
  const stats=W.enemyStats(member,index,count),portrait=root.RemnantActors?.html(stats)||stats.icon;
  const skills=root.RemnantNPCSkills.kit(stats).map(skill=>{
   const title=esc(skill.name),details=esc(R.skillMetaHTML(skill)+R.skillBodyHTML(skill,stats));
   return `<span class="encounter-skill" tabindex="0" aria-label="${title}" data-tooltip="${title}" data-tooltip-heading="${title}" data-tooltip-html="${details}">${R.skillIconHTML(skill)}</span>`;
  }).join('');
  return `<div class="encounter-member-with-skills"><span class="foe-avatar">${portrait}</span><span><b>${esc(stats.name)}</b><small>${esc(stats.role)} · ${stats.damageType==='magic'?'Sát thương Phép':'Sát thương Vật lý'}</small><small>Giáp ${Math.floor(stats.armor)} · Kháng phép ${Math.floor(stats.magicResist)} · Tầm ${stats.range}m</small></span><strong>Lv.${stats.level}</strong><small>${stats.health} Máu</small><div class="encounter-skill-list" role="group" aria-label="Kỹ năng của ${esc(stats.name)}">${skills}</div></div>`;
 }
 function merchantDialogue(body,e,{icon,greeting,options,key,choose}){
  body.parentElement.classList.remove('shop-wide');
  body.innerHTML=`<div class="world-dialog-portrait" style="--npc-color:${e.color}">${root.RemnantActors?.html(e)||icon}</div><span class="eyebrow">${esc(e.name.toLocaleUpperCase('vi'))}</span><h2>${greeting}</h2><p>${esc(e.quote||W.NPC_QUOTES[e.id])}</p><div class="harrington-options">${options.map(([action,label],i)=>`<button data-${key}="${action}">${i+1}. ${label}</button>`).join('')}</div>`;
  addQuestOptions(body,e);
  body.querySelectorAll(`[data-${key}]`).forEach(button=>button.onclick=()=>choose(button.dataset[key]));
  body.querySelector('button').focus();
 }
 function healer(body,e){
  const back=()=>healer(body,e);
  merchantDialogue(body,e,{icon:'✚',greeting:'Bình an, người lữ hành.',key:'harrington',
   options:[['buy','Mua thuốc'],['sell','Bán đồ'],['exit','Thoát ra']],
   choose(action){
    if(action==='exit')return closeModal();
    body.parentElement.classList.add('shop-wide');
    bridge.shop(body,action,back,closeModal,e.id);
   }});
 }
 function blacksmith(body,e){
  const back=()=>blacksmith(body,e);
  merchantDialogue(body,e,{icon:'⚒',greeting:'Chào mừng đến lò rèn.',key:'arch',
   options:[['buy','Mua'],['sell','Bán'],['craft','Chế tạo'],['disassemble','Phân Giải Trang Bị'],['socket','Khảm nạm'],['exit','Thoát']],
   choose(action){
    if(action==='exit')return closeModal();
    if(action==='socket'){
     body.innerHTML=`<span class="eyebrow">${esc(e.name.toLocaleUpperCase('vi'))}</span><h2>Khảm nạm</h2><p>Chức năng hiện đang khóa.</p><div class="world-dialog-actions"><button id="arch-back">← Quay lại</button><button id="arch-exit">Thoát</button></div>`;
     body.querySelector('#arch-back').onclick=back;
     body.querySelector('#arch-exit').onclick=closeModal;
     body.querySelector('button').focus();
     return;
    }
    body.parentElement.classList.add('shop-wide');
    if(action==='craft'){
     bridge.crafting(body,back,closeModal,e.id);
     body.querySelector('[role=tab]').focus();
    }else if(action==='disassemble'){
     bridge.disassembly(body,back,closeModal,e.id);
     body.querySelector('button')?.focus();
    }else bridge.shop(body,action,back,closeModal,e.id);
   }});
 }
 function coach(body,e){const E=root.RemnantEconomy,p=bridge.profile();body.parentElement.classList.remove('shop-wide');body.innerHTML=`<div class="world-dialog-portrait" style="--npc-color:${e.color}">${root.RemnantActors?.html({...e,kind:'npc'})||e.icon}</div><div class="coach-heading"><div><span class="eyebrow">TRẠM XA PHU</span><h2>${esc(e.name)}</h2></div><div class="shop-wallet coach-wallet">${E.walletHTML(p.relz)}</div></div><p>Đường dài luôn có chuyến xe chờ người lữ hành. Ngươi muốn đi đâu?</p><p class="coach-home">Điểm hồi thành: <b>${esc(E.recallTarget(p).name)}</b></p><div class="harrington-options"><button data-coach-option="shop">1. Mua Bán</button><button data-coach-option="travel">2. Dịch chuyển</button><button data-coach-option="bind">3. Chọn Điểm Hồi Thành${p.recallCoachId===e.id?' ✓':''}</button></div><div class="world-dialog-actions"><button data-coach-exit>Thoát</button></div>`;body.querySelector('[data-coach-exit]').onclick=closeModal;body.querySelectorAll('[data-coach-option]').forEach(b=>b.onclick=()=>{if(b.dataset.coachOption==='shop'){body.parentElement.classList.add('shop-wide');return bridge.shop(body,'buy',()=>coach(body,e),closeModal,e.id);}if(b.dataset.coachOption==='travel')return coachDestinations(body,e);p.recallCoachId=e.id;persist();bridge.notify('Đã chọn '+e.name+' làm điểm hồi thành.');coach(body,e);});body.querySelector('button').focus();}
 function coachDestinations(body,e){const E=root.RemnantEconomy,p=bridge.profile();body.innerHTML=`<div class="coach-heading"><div><span class="eyebrow">TRẠM XA PHU</span><h2>Dịch chuyển</h2></div><div class="shop-wallet coach-wallet">${E.walletHTML(p.relz)}</div></div><div class="coach-destinations">${Object.values(W.COACHES).map(to=>{const reason=E.coachTravelReason(p,e.id,to.id),z=W.ZONES[to.zoneId];return `<div class="coach-destination-wrap" ${reason?`tabindex="0" data-tooltip-heading="${esc(to.name)}" data-tooltip="${esc(reason)}"`:''}><button data-coach-destination="${to.id}" ${reason?'disabled':''}><span><b>${esc(to.name)}</b><small>${esc(z.name)} · Lv${z.minLevel||1}${to.id===e.id?' · Bạn đang ở đây':''}</small></span><strong>50 Relz</strong></button></div>`;}).join('')}</div><div class="world-dialog-actions"><button data-coach-back>← Quay lại</button><button data-coach-exit>Thoát</button></div>`;body.querySelector('[data-coach-back]').onclick=()=>coach(body,e);body.querySelector('[data-coach-exit]').onclick=closeModal;body.querySelectorAll('[data-coach-destination]').forEach(b=>b.onclick=()=>travelToCoach(b.dataset.coachDestination,e.id));body.querySelector('button:not(:disabled)')?.focus();}
 function addQuestOptions(body,npc){
  const profile=bridge.profile(),quests=Q.forNPC(profile,npc.id);
  const canTrain=['anderson','petersen'].includes(npc.id)&&profile.level>=root.RemnantCompanions.TRAINING_MIN_LEVEL;
  if(!quests.length&&!canTrain)return;
  let options=body.querySelector('.harrington-options');
  if(!options){
   options=document.createElement('div');options.className='harrington-options';
   body.insertBefore(options,body.querySelector('[data-world-close]'));
  }
  const back=()=>openModal({...npc,kind:'npc'});
  for(const quest of quests){
   const button=document.createElement('button');
   button.dataset.npcQuest=quest.id;
   button.textContent='Nhiệm vụ: '+(quest.chainName?quest.chainName+' · '+quest.name:quest.name);
   button.onclick=()=>bridge.quest(quest.id,{npcId:npc.id,onBack:back});
   options.append(button);
  }
  if(canTrain){
   const button=document.createElement('button');
   button.id='open-companion-training';button.textContent='Huấn luyện Đồng Hành';
   button.onclick=()=>{
    if(npc.id==='anderson'&&Q.recordTrainingVisit(bridge.profile())){persist();render();}
    bridge.training(body,back,npc.id);
   };
   options.append(button);
  }
 }
 function interact(id){if(storyLocked||!ensure()||!visible||!drawer.hidden||!modal.hidden||!mini.hidden)return;const e=entities().find(e=>e.id===id);if(!e)return;if(e.kind==='portal'){const access=W.zoneAccess(bridge.profile(),e.destination);if(!access.allowed)return bridge.notify(access.reason);}const route=W.approach(zone,player,e);if(!route)return bridge.notify('Không có đường đi tới vị trí này.');path=route;destination=e;if(!path.length)arrive();}
 function arrive(){const e=destination;destination=null;if(!e)return;if(e.kind==='portal'){const access=W.zoneAccess(bridge.profile(),e.destination);if(!access.allowed)return bridge.notify(access.reason);if(enterZone(e.destination,{arrivalPortalId:e.arrivalPortalId,arrivalNpcId:e.arrivalNpcId}))bridge.notify('Đã tới '+zone.name+'.');return;}if(e.kind==='resource'){const item=W.collect(state,e.id);if(item){persist();bridge.notify(`+${item.amount} ${item.name} · Đã thêm vào túi đồ.`);bridge.inventoryChanged();render();}}else openModal(e);}
 function go(point){if(storyLocked||!ensure()||!visible||!drawer.hidden||!modal.hidden||!mini.hidden)return;if(zone.tomb&&point.y<zone.tombGate)return bridge.notify('Hãy hạ nhóm canh giữ để mở đoạn đường tiếp theo.');const route=W.pathTo(zone,player,point);if(!route)return bridge.notify('Điểm đến bị chặn hoặc không có đường đi.');path=route;destination=null;}
 function update(dt){if(storyLocked||!visible||!zone||!drawer.hidden||!modal.hidden||!mini.hidden)return;dt=Math.max(0,Math.min(dt,5));let budget=path.length?(bridge.stats().speed||5)*dt:0;
  while(path.length&&budget>0){const p=path[0],d=Math.hypot(p.x-player.x,p.y-player.y),travelled=Math.min(d,budget);player.fxRear=p.y-player.y<-.02;player.fxFacing=p.x-player.x<-.001?-1:p.x-player.x>.001?1:player.fxFacing||1;if(d<=budget){player={...player,...p};path.shift();budget-=d;}else{player.x+=(p.x-player.x)/d*budget;player.y+=(p.y-player.y)/d*budget;budget=0;}walking+=travelled/2.2;if(travelled>0)walkingSinceSave=true;}
  if(!path.length&&destination)arrive();
  const v=viewport(),edge=40,pan=9*dt;let panning=!!panGesture?.dragging;if(pointer&&!panGesture){if(pointer.x<edge){camera.x-=pan*(1-pointer.x/edge);panning=true;}if(pointer.x>width-edge){camera.x+=pan*(1-(width-pointer.x)/edge);panning=true;}if(pointer.y<edge){camera.y-=pan*(1-pointer.y/edge);panning=true;}if(pointer.y>height-edge){camera.y+=pan*(1-(height-pointer.y)/edge);panning=true;}}
  if(path.length&&!manualCamera&&!panning&&(player.x<camera.x+2||player.x>camera.x+v.w-2||player.y<camera.y+2||player.y>camera.y+v.h-2))center();clampCamera();if(walkingSinceSave){saveClock+=dt;if(saveClock>=1||!path.length)persist();}
 }
 function frame(now){if(!visible){running=false;return;}const dt=Math.min(.08,Math.max(0,(now-lastNow)/1000));lastNow=now;update(dt);render(now,false);requestAnimationFrame(frame);}
 function miniMarkup(){const d=W.dimensions(zone);const npc=zone.npcs.map(e=>{const mark=Q.marker(bridge.profile(),e.id);return `<button class="mini-marker mini-npc ${mark?'mini-quest':''}" style="left:${e.x/d.width*100}%;top:${e.y/d.height*100}%;${mark?`--quest-color:${mark.color}`:''}" data-mini-npc="${e.id}" ${mark?`data-quest-status="${mark.status}"`:''} data-tooltip="${mark?mark.label+' · ':''}Nhấn để đến gặp NPC." data-tooltip-heading="${esc(e.name)}" aria-label="${esc(e.name)}${mark?' · '+mark.label:''}">${mark?mark.symbol:''}</button>`;}).join('');const portals=(zone.portals||[]).map(e=>{const access=W.zoneAccess(bridge.profile(),e.destination);return `<button class="mini-marker mini-portal ${access.allowed?'':'portal-locked'}" style="left:${e.x/d.width*100}%;top:${e.y/d.height*100}%;--portal-color:${access.allowed?e.color:'#a6b2ac'}" data-mini-portal="${e.id}" aria-disabled="${!access.allowed}" data-tooltip-heading="${esc(e.name)}" data-tooltip="${esc(access.allowed?'Nhấn để đi tới cổng và dịch chuyển.':access.reason)}" aria-label="${esc(e.name)}">◎</button>`;}).join('');syncQuestBoss();const points=Q.worldPoints(bridge.profile(),zone.id).map(e=>`<button class="mini-marker mini-questpoint" style="left:${e.x/d.width*100}%;top:${e.y/d.height*100}%" data-mini-point="${e.id}" data-tooltip-heading="${esc(e.name)}" data-tooltip="${esc(e.action)}" aria-label="${esc(e.name)}">✦</button>`).join('');const enemies=zone.encounters.filter(e=>W.encounterAvailable(state,zone.id,e)).map(e=>`<span class="mini-enemy ${e.miniboss?'mini-miniboss':''}" style="left:${e.x/d.width*100}%;top:${e.y/d.height*100}%" data-tooltip="${e.members.length} đối thủ · Lv.${e.members[0].level}" data-tooltip-heading="${esc(e.name)}" tabindex="0"></span>`).join('');const preview=root.RemnantWorldArt?.minimap(zone),shapes=preview?`<image href="${preview}" width="${d.width}" height="${d.height}" preserveAspectRatio="none"/>`:zone.obstacles.map(o=>o.r?`<circle cx="${o.x}" cy="${o.y}" r="${o.r*1.4}" fill="#416547"/>`:`<rect x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" fill="${o.type==='ruin'?'#8b8875':'#afa58b'}"/>`).join('');const v=viewport();return `<svg viewBox="0 0 ${d.width} ${d.height}" preserveAspectRatio="none" aria-hidden="true"><rect width="${d.width}" height="${d.height}" fill="${zone.id==='solgaard'?'#4c5a49':zone.id==='taxorr'?'#314c42':zone.id==='bolspock'?'#343a39':'#263f32'}"/><path d="${zone.id==='solgaard'?'M36 0V40M0 20H72':`M0 ${d.height-3}L${d.width} 8`}" fill="none" stroke="#ad9d6e" stroke-width="1.5" opacity=".6"/>${shapes}<rect x="${camera.x}" y="${camera.y}" width="${v.w}" height="${v.h}" fill="none" stroke="#f4e5ad" stroke-width=".25"/></svg>${npc}${portals}${points}${enemies}<span class="mini-player" style="left:${player.x/d.width*100}%;top:${player.y/d.height*100}%" aria-label="Vị trí của bạn">◆</span>`;}
 function renderMini(){miniBossReady=W.minibossRemaining(state,zone.id)===0;$('#mini-map-title').textContent=zone.name;const d=W.dimensions(zone);$('#mini-map-surface').classList.toggle('tomb-minimap',!!zone.tomb);$('#mini-map-surface').style.aspectRatio=d.width+' / '+d.height;$('#mini-map-surface').innerHTML=miniMarkup();$('#mini-map-surface').querySelectorAll('[data-mini-npc]').forEach(b=>b.addEventListener('click',()=>{mini.hidden=true;interact(b.dataset.miniNpc);}));$('#mini-map-surface').querySelectorAll('[data-mini-portal]').forEach(b=>b.addEventListener('click',()=>{mini.hidden=true;interact(b.dataset.miniPortal);}));$('#mini-map-surface').querySelectorAll('[data-mini-point]').forEach(b=>b.addEventListener('click',()=>{mini.hidden=true;interact(b.dataset.miniPoint);}));}
 function toggleMini(){if(storyLocked||!visible||!ensure()||!modal.hidden)return;mini.hidden=!mini.hidden;if(!mini.hidden){drawer.hidden=true;cancelPan();pointer=null;root.RemnantUI.announcePopup('world-minimap');renderMini();$('#close-minimap').focus();}}
 function bag(){if(!ensure())return;return state.materials;}
 function reset(){cancelPan();manualCamera=false;state=null;path=[];destination=null;resetScene();if(visible){ensure();render();}}
 function complete(id,{save=true}={}){if(!ensure())return false;const encounter=zone.encounters.find(e=>e.id===id);if(!encounter||!W.encounterAvailable(state,zone.id,encounter))return false;if(encounter?.miniboss){if(!W.defeatMiniboss(state,zone.id))return false;}else{if(state.defeated.includes(id))return false;state.defeated.push(id);}if(zone.tomb){zone=W.visitZone(state);resetScene();}if(save)persist();return true;}
 // Canvas painting is viewport-cropped; the map is never a giant DOM grid.
 function oval(x,y,rx,ry,color){g.fillStyle=color;g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill();}
 function draw(now,v){g.clearRect(0,0,width,height);g.save();g.scale(scale,scale);g.translate(-camera.x,-camera.y);
  if(zone.id==='arragona'&&!backdrop)backdrop=art?.arragonaBackdrop(zone);
  if(zone.id===W.VALE_ID&&!backdrop){
   backdrop=art?.valeBackdrop(zone);
   if(backdrop)scenery=scenery.filter(item=>item.obstacle&&item.obstacle.type!=='mountainWall'&&item.obstacle.type!=='valePool');
  }
  if(zone.tomb&&!backdrop)backdrop=art?.tombBackdrop(zone);
  if(zone.id==='mawles'&&!backdrop){
   backdrop=art?.mawlesBackdrop(zone);
   if(backdrop)scenery=scenery.filter(item=>!item.prop||!art.isMawlesGroundCover(item.prop));
  }
  if(zone.cave&&!backdrop){
   backdrop=art?.caveBackdrop(zone);
   if(backdrop)scenery=[]; // The cached cave bitmap already includes the rocks, pools and crystals.
  }
  if(backdrop){const {width,height}=W.dimensions(zone),sx=backdrop.width/width,sy=backdrop.height/height;g.drawImage(backdrop,camera.x*sx,camera.y*sy,v.w*sx,v.h*sy,camera.x,camera.y,v.w,v.h);}
  else drawGround(v);
  drawScene(now,v);g.restore();
  if(zone.cave||zone.tomb||zone.id==='arragona'||zone.id===W.VALE_ID)return; // The baked background has its own lighting.
  if(!vignette){
   vignette=g.createRadialGradient(width/2,height/2,Math.min(width,height)*.25,width/2,height/2,Math.max(width,height)*.7);
   vignette.addColorStop(0,'#081b1400');vignette.addColorStop(1,zone.id==='mawles'?'#29482a33':'#081b1480');
  }
  g.fillStyle=vignette;g.fillRect(0,0,width,height);
 }
 function drawGround(v){
  if(zone.tomb){art?.tombGround(g,zone);return;}
  if(zone.cave){art?.caveGround(g,{x:camera.x,y:camera.y,w:v.w,h:v.h},zone.obstacles.filter(o=>o.type==='cavePool'),1,zone.deepCave);return;}
  const swamp=zone.id==='taxorr',war=['bolspock','frontier'].includes(zone.id),d=W.dimensions(zone);const grass=swamp?g.createLinearGradient(0,0,d.width,d.height):null;if(grass){grass.addColorStop(0,'#78a452');grass.addColorStop(.48,'#476d43');grass.addColorStop(1,'#183d34');}g.fillStyle=grass||(zone.id==='solgaard'?'#53604c':war?'#303a37':'#344f39');g.fillRect(camera.x,camera.y,v.w,v.h);
  if(!root.RemnantWorldArt?.terrain(g,zone.id,{x:camera.x,y:camera.y,w:v.w,h:v.h}))for(let y=Math.floor(camera.y);y<=camera.y+v.h;y++)for(let x=Math.floor(camera.x);x<=camera.x+v.w;x++){const n=(x*173+y*317)%19;g.fillStyle=zone.id==='solgaard'?['#87917818','#263c3020','#b9b08c18'][n%3]:war?['#b1aaa316','#0f1a2033','#654f431c'][n%3]:['#778d4d22','#172f2424','#9fa26a13'][n%3];if(swamp||war){g.beginPath();g.ellipse(x+.35,y+.3,.2+(n%4)*.06,.1,0,0,Math.PI*2);g.fill();}else g.fillRect(x+.05,y+.08,.82,.72);if(swamp&&n===7){g.fillStyle='#9d62be77';g.beginPath();g.moveTo(x+.12,y+.4);g.bezierCurveTo(x+.04,y+.15,x+.45,y+.25,x+.5,y+.38);g.bezierCurveTo(x+.85,y+.32,x+.7,y+.65,x+.4,y+.55);g.bezierCurveTo(x+.18,y+.7,x+.02,y+.52,x+.12,y+.4);g.fill();}if(swamp&&n===11)oval(x+.4,y+.5,.42,.25,'#244c4966');if(n<5){g.strokeStyle='#99a85c40';g.lineWidth=.025;g.beginPath();g.moveTo(x+.2,y+.6);g.lineTo(x+.15,y+.42);g.stroke();}}
  root.RemnantWorldArt?.frontierGround(g,zone);
  g.strokeStyle=zone.id==='solgaard'?'#aba27f66':'#a3976866';g.lineWidth=zone.id==='solgaard'?3:2;g.beginPath();if(zone.id==='solgaard'){g.moveTo(36,0);g.lineTo(36,40);g.moveTo(0,20);g.lineTo(72,20);}else if(swamp){g.moveTo(0,37);g.bezierCurveTo(20,34,41,15,72,8);}else if(zone.id==='frontier'){const road=zone.road;road.forEach((p,i)=>i?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y));}else if(war){g.moveTo(0,d.height-3);g.bezierCurveTo(20,29,40,17,d.width,8);}else{g.moveTo(0,37);g.lineTo(72,8);}if(!['frontier','mawles'].includes(zone.id))g.stroke();
  if(zone.id==='irrowa'){g.strokeStyle='#648e9266';g.lineWidth=.8;g.beginPath();g.moveTo(31,0);g.bezierCurveTo(25,13,44,20,39,40);g.stroke();}
 }
 function drawScene(now,v){
  if(path.length){g.strokeStyle='#e3d4a0aa';g.lineWidth=.045;g.setLineDash([.15,.16]);g.beginPath();g.moveTo(player.x,player.y);for(const p of path)g.lineTo(p.x,p.y);g.stroke();g.setLineDash([]);const p=path.at(-1);g.strokeStyle='#f9e5a9';g.beginPath();g.arc(p.x,p.y,.22,0,Math.PI*2);g.stroke();}
  const left=camera.x-3,right=camera.x+v.w+3,top=camera.y-3,bottom=camera.y+v.h+4;
  const inView=point=>point.x>=left&&point.x<=right&&point.y>=top&&point.y<=bottom;
  for(const f of zone.fires||[])if(inView(f))root.RemnantArenas.drawWarFire(g,f.x,f.y,f.r,now);
  for(const portal of zone.portals||[])if(inView(portal))drawPortal(portal,now);
  if(zone.id==='mawles'&&camera.x<38&&camera.y<15)art?.mawlesMotion(g,zone,now);
  const actors=sceneEntities.filter(e=>inView(e)&&e.kind!=='portal').map(entity=>({y:entity.y,entity}));
  if(inView(player))actors.push({y:player.y,player:true});
  actors.sort((a,b)=>a.y-b.y);
  let actorIndex=0;
  function drawActor(item){if(item.entity)drawEntity(item.entity,now);else drawPerson(player,R.CLASSES[bridge.profile().classId].color,true,now);}
  for(const item of scenery){
   const object=item.prop||item.obstacle;
   if(object.x+(object.w||0)<left||object.x>right||object.y+(object.h||0)<top||object.y>bottom)continue;
   while(actorIndex<actors.length&&actors[actorIndex].y<item.y)drawActor(actors[actorIndex++]);
   if(item.prop){if(zone.id==='arragona')art?.arragonaProp(g,item.prop);else art?.frontierProp(g,item.prop);}else drawObstacle(object);
  }
  while(actorIndex<actors.length)drawActor(actors[actorIndex++]);
  if(zone.id==='solgaard'){g.font='.25px "Be Vietnam Pro",sans-serif';g.fillStyle='#e5d6a6';g.textAlign='center';for(const [name,x,y]of [['CỔNG BẮC',36,4],['CỔNG NAM',36,36.5],['CỔNG TÂY',5,19],['CỔNG ĐÔNG',67,19]])g.fillText(name,x,y);}
  if(!zone.tomb&&zone.id!=='arragona')art?.atmosphere(g,zone.id,{x:camera.x,y:camera.y,w:v.w,h:v.h},now);
 }
 function drawPortal(e,now){const allowed=W.zoneAccess(bridge.profile(),e.destination).allowed,motion=!root.matchMedia?.('(prefers-reduced-motion: reduce)').matches,t=motion?now/1000:0,color=allowed?e.color:'#a5b2ac',texture=$('#portal-texture');g.save();g.translate(e.x,e.y);oval(0,.06,1.3,.64,'#092a2b88');g.shadowColor=color;g.shadowBlur=allowed?12:3;
  const aura=g.createRadialGradient(0,0,.08,0,0,1.65);aura.addColorStop(0,allowed?'#74eadc55':'#91a6a518');aura.addColorStop(1,'#74eadc00');g.save();g.scale(1,.5);g.fillStyle=aura;g.beginPath();g.arc(0,0,1.65,0,Math.PI*2);g.fill();g.rotate(t*.55);g.globalAlpha=allowed?.9:.28;if(!allowed)g.filter='grayscale(1)';if(texture?.complete&&texture.naturalWidth>0)g.drawImage(texture,-1.6,-1.6,3.2,3.2);else{g.strokeStyle=color;g.lineWidth=.075;for(let arm=0;arm<3;arm++){g.beginPath();for(let j=0;j<=40;j++){const a=arm*Math.PI*2/3+j*.11,r=.12+j*.026;j?g.lineTo(Math.cos(a)*r,Math.sin(a)*r):g.moveTo(Math.cos(a)*r,Math.sin(a)*r);}g.stroke();}}g.restore();
  g.strokeStyle=color;g.lineWidth=.035;for(let i=0;i<5;i++){const age=(t*.24+i/5)%1,a=t*(i%2?-.9:1.2)+i*2.4,r=.62+age*.9;g.globalAlpha=(allowed?.5:.2)*(1-age);g.beginPath();g.ellipse(0,-.07-(1-age)*.12,r,r*.42,0,a,a+.75);g.stroke();const x=Math.cos(a+.75)*r,y=Math.sin(a+.75)*r*.42-.1;oval(x,y,.025,.018,color);}g.globalAlpha=allowed?.7:.28;g.lineWidth=.02;g.beginPath();g.ellipse(0,.03,1.22, .59,0,t*.18,t*.18+Math.PI*1.6);g.stroke();g.restore();}
 function drawObstacle(o){if(root.RemnantWorldArt?.obstacle(g,o,{zoneId:zone.id,viewer:player,landmarks:zone.portals||[]}))return;if(o.type==='rock'){root.RemnantArenas.drawBoulder(g,o.x,o.y,1,o.r);return;}if(['deadTree','deadTrunk'].includes(o.type)){root.RemnantArenas.drawDeadTree(g,o.x,o.y,1,o.type==='deadTrunk');return;}if(o.r){oval(o.x+.2,o.y+.2,o.r+1,.45,'#10261b70');g.fillStyle='#594b34';g.fillRect(o.x-.12,o.y-1,.24,1.1);oval(o.x,o.y-1.1,o.r+1,o.r+.6,['#294c34','#3e603b','#4c6a42'][o.variant]);oval(o.x-.2,o.y-1.45,o.r+.45,.5,'#6f835241');return;}const {x,y,w,h}=o;g.fillStyle='#152b2360';g.fillRect(x+.25,y+.25,w+.2,h+.2);g.fillStyle=o.type==='ruin'?'#777966':'#8b8b73';g.fillRect(x,y,w,h);if(o.type==='ruin'){g.fillStyle='#505e49';g.fillRect(x+.3,y+.3,w-.6,h-.6);g.fillStyle='#a89978';for(let i=0;i<8;i++)g.fillRect(x+.35+(i*.63)%(w-.7),y+.5+(i*.47)%(h-.8),.24,.16);g.fillStyle='#b0a68a';g.fillRect(x,y-.2,w,.3);g.fillRect(x,y,.3,h*.7);g.strokeStyle='#655b47';g.lineWidth=.03;for(let yy=y+.25;yy<y+h*.7;yy+=.3){g.beginPath();g.moveTo(x,yy);g.lineTo(x+.3,yy);g.stroke();}for(let xx=x+.45;xx<x+w;xx+=.45){g.beginPath();g.moveTo(xx,y-.2);g.lineTo(xx,y+.1);g.stroke();}}else{g.fillStyle='#c0b394';g.fillRect(x,y-.15,w,.22);g.strokeStyle='#585e4a';g.lineWidth=.035;for(let yy=y+.4;yy<y+h;yy+=.4){g.beginPath();g.moveTo(x,yy);g.lineTo(x+w,yy);g.stroke();}if(o.type==='tower'){g.fillStyle='#454f40';g.fillRect(x+.5,y+.5,w-1,h-1);g.fillStyle='#d2bd8e';for(let i=0;i<4;i++)g.fillRect(x+i*.7,y-.3,.4,.45);}}}
 function drawPerson(p,color,isPlayer=false,now=performance.now()){if(root.RemnantActors){const actor=isPlayer?{...p,classId:bridge.profile().classId,gender:bridge.profile().gender,hp:1,walk:path.length?walking:0,fxStride:walking,fxRear:player.fxRear,fxFacing:player.fxFacing||1}:{...p,kind:'npc',hp:1};if(isPlayer)root.RemnantActors.indicator(g,actor,p.x,p.y,1.65,now,{selected:false});if(root.RemnantActors.draw(g,actor,p.x,p.y,1.65*root.RemnantActors.heightFor(actor),now))return;}oval(p.x,p.y+.12,.38,.17,'#10261a88');if(isPlayer){g.strokeStyle='#e5d28f';g.lineWidth=.055;g.beginPath();g.ellipse(p.x,p.y+.12,.45,.23,0,0,Math.PI*2);g.stroke();}g.fillStyle='#28392c';g.fillRect(p.x-.2,p.y-.25,.15,.35+(isPlayer&&path.length?Math.sin(walking)*.1:0));g.fillRect(p.x+.08,p.y-.25,.15,.35-(isPlayer&&path.length?Math.sin(walking)*.1:0));g.fillStyle=color;g.beginPath();g.moveTo(p.x-.27,p.y-.85);g.lineTo(p.x+.27,p.y-.85);g.lineTo(p.x+.36,p.y-.18);g.lineTo(p.x-.36,p.y-.18);g.fill();oval(p.x,p.y-1,.2,.23,'#d4bc91');g.fillStyle=color;g.fillRect(p.x-.22,p.y-1.2,.44,.12);}
 function encounterActor(encounter,hp){
  const foeType=encounter.members[0].type,foe=W.FOES[foeType];
  return {...encounter,foeType,species:foe?.species,archetype:foe?.kind,rank:encounter.miniboss?'miniboss':null,hp};
 }
 function drawFallenMiniboss(e,now){
  const actor=encounterActor(e,0),height=1.65*(root.RemnantActors?.heightFor(actor)||1);
  const collapse=clamp((Date.now()-e.defeatedAt)/380,0,1);
  if(root.RemnantActors?.draw(g,actor,e.x,e.y,height,now,{collapse}))return;
  oval(e.x,e.y+.06,height*.48,height*.17,'#24272188');
 }
 function drawEntity(e,now){if(e.kind==='portal'||e.landmark)return;if(e.kind==='fallen-miniboss'){drawFallenMiniboss(e,now);return;}if(e.kind==='chest'){drawTombChest(e,now);return;}if(e.kind==='questpoint'){root.RemnantWorldArt?.frontierProp(g,{...e,type:e.prop,size:1.5});g.strokeStyle='#f0cc64';g.lineWidth=.045;g.beginPath();g.ellipse(e.x,e.y+.1,.65,.3,0,0,Math.PI*2);g.stroke();return;}if(e.kind==='resource'&&root.RemnantWorldArt?.resource(g,e,1,now))return;if(e.kind==='npc'){if(npcMarks.get(e.id)?.wounded){if(!root.RemnantActors?.draw(g,{...e,kind:'npc',wounded:true,hp:1},e.x,e.y,1.2,now))root.RemnantArenas.drawWoundedIvan(g,e.x,e.y);}else drawPerson(e,e.color,false,now);if(!npcMarks.get(e.id)?.mark){g.fillStyle='#f1cb63';g.font='bold .35px sans-serif';g.textAlign='center';g.fillText('◆',e.x,e.y-1.65);}}else if(e.kind==='encounter'){const actor=encounterActor(e,1);if(root.RemnantActors?.draw(g,actor,e.x,e.y,1.65*(root.RemnantActors?.heightFor(actor)||1),now))return;oval(e.x,e.y+.15,.45,.2,'#2e17187a');if(root.RemnantArenas.drawCreature(g,W.FOES[e.members[0].type]?.species,e.x,e.y,e.miniboss?1.15:.8,now,!!e.miniboss)){}else if(W.FOES[e.members[0].type]?.species==='wolf'){g.fillStyle=e.miniboss?'#d6cbb1':'#aaa995';g.beginPath();g.ellipse(e.x,e.y-.35,.5,.23,-.1,0,Math.PI*2);g.fill();g.fillRect(e.x-.36,e.y-.25,.1,.4);g.fillRect(e.x+.23,e.y-.25,.1,.4);g.beginPath();g.moveTo(e.x+.3,e.y-.4);g.lineTo(e.x+.55,e.y-.77);g.lineTo(e.x+.7,e.y-.35);g.fill();}else drawPerson(e,'#a67760');g.strokeStyle=e.miniboss?'#edc967':'#e49981';g.lineWidth=e.miniboss?.06:.035;g.beginPath();g.arc(e.x,e.y+.12,e.miniboss?.7:.56,0,Math.PI*2);g.stroke();}else if(e.type==='wood'){g.strokeStyle='#4c3928';g.lineWidth=.15;g.beginPath();g.moveTo(e.x-.5,e.y+.2);g.lineTo(e.x+.45,e.y-.25);g.stroke();g.strokeStyle='#b59b67';g.lineWidth=.07;g.stroke();}else{oval(e.x+.15,e.y+.13,.55,.25,'#172b2277');g.fillStyle='#b7c0ba';g.beginPath();g.moveTo(e.x-.5,e.y+.2);g.lineTo(e.x-.3,e.y-.42);g.lineTo(e.x+.18,e.y-.6);g.lineTo(e.x+.55,e.y);g.lineTo(e.x+.35,e.y+.3);g.fill();g.fillStyle=e.type==='copper'?'#a37b59':'#d9ded2';g.beginPath();g.moveTo(e.x-.15,e.y-.3);g.lineTo(e.x+.18,e.y-.5);g.lineTo(e.x+.31,e.y-.1);g.lineTo(e.x+.05,e.y+.1);g.fill();}}
 canvas.addEventListener('click',event=>{if(event.button!==0)return;const rect=canvas.getBoundingClientRect();go({x:camera.x+(event.clientX-rect.left)/rect.width*width/scale,y:camera.y+(event.clientY-rect.top)/rect.height*height/scale});});
 function canPan(){return !storyLocked&&visible&&zone&&drawer.hidden&&modal.hidden&&mini.hidden&&$('#character-screen').hidden;}
 function endPan(){const gesture=panGesture;panGesture=null;pointer=null;frameEl.classList.remove('map-dragging');if(gesture)try{if(frameEl.hasPointerCapture?.(gesture.id))frameEl.releasePointerCapture(gesture.id);}catch{/* The pointer may already have been released. */}}
 function cancelPan(){endPan();suppressPanClick=false;}
 frameEl.addEventListener('pointerdown',event=>{if(event.button!==0||event.isPrimary===false||!canPan()||panGesture)return;if(event.target!==canvas&&event.target!==frameEl&&!event.target.closest('[data-world-entity]'))return;suppressPanClick=false;panGesture={id:event.pointerId,x:event.clientX,y:event.clientY,camera:{...camera},dragging:false};});
 frameEl.addEventListener('pointermove',event=>{if(panGesture&&event.pointerId===panGesture.id){const dx=event.clientX-panGesture.x,dy=event.clientY-panGesture.y;if(!panGesture.dragging&&Math.hypot(dx,dy)>=6){panGesture.dragging=true;suppressPanClick=true;manualCamera=true;root.RemnantUI.hideTooltip();frameEl.classList.add('map-dragging');try{frameEl.setPointerCapture?.(event.pointerId);}catch{/* Synthetic or cancelled pointer. */}}if(panGesture.dragging){event.preventDefault();pointer=null;camera.x=panGesture.camera.x-dx/scale;camera.y=panGesture.camera.y-dy/scale;clampCamera();render();}return;}const r=frameEl.getBoundingClientRect();pointer={x:event.clientX-r.left,y:event.clientY-r.top};});
 frameEl.addEventListener('pointerup',event=>{if(panGesture&&event.pointerId===panGesture.id)endPan();});
 for(const type of ['pointercancel','lostpointercapture'])frameEl.addEventListener(type,event=>{if(panGesture&&event.pointerId===panGesture.id)endPan();});
 frameEl.addEventListener('pointerleave',()=>{pointer=null;if(panGesture&&!panGesture.dragging)endPan();});
 frameEl.addEventListener('click',event=>{if(!suppressPanClick)return;suppressPanClick=false;if(event.detail!==0){event.preventDefault();event.stopImmediatePropagation();}},true);
 frameEl.addEventListener('dragstart',event=>event.preventDefault());addEventListener('blur',cancelPan);

 $('#close-locations').addEventListener('click',()=>closeLocations());$('#location-back').addEventListener('click',()=>{regionMenu();$('#region-list button')?.focus();});drawer.addEventListener('click',event=>{if(event.target===drawer)closeLocations();});$('#world-locations')?.remove();$('#world-recenter').addEventListener('click',()=>{center();render();});$('#world-mini-button').addEventListener('click',toggleMini);$('#close-minimap').addEventListener('click',()=>mini.hidden=true);$('#close-world-modal').addEventListener('click',closeModal);$('#world-bag').addEventListener('click',()=>bridge.inventory());
 for(const surface of [modal,mini])surface.addEventListener('click',event=>{if(event.target===surface){surface.hidden=true;root.RemnantUI.hideTooltip();}});
 document.addEventListener('keydown',event=>{if(storyLocked||!visible||!$('#character-screen').hidden||['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName))return;if(event.key.toLowerCase()==='m'){event.preventDefault();event.stopImmediatePropagation();if(drawer.hidden)toggleMini();return;}if(event.key==='Escape'){if(!mini.hidden)mini.hidden=true;else if(!modal.hidden)closeModal();else closeLocations();event.preventDefault();event.stopImmediatePropagation();}if(event.key==='Tab'){const surface=!modal.hidden?modal:!mini.hidden?mini:!drawer.hidden?drawer:null;if(!surface)return;const buttons=[...surface.querySelectorAll('button:not([disabled])')].filter(b=>!b.closest('[hidden]')),first=buttons[0],last=buttons.at(-1);if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}}},true);
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(resize).observe(frameEl);addEventListener('resize',resize);addEventListener('pagehide',()=>{if(state)persist();});root.RemnantUI.registerPopup('location-drawer',(restore=false)=>closeLocations(restore));root.RemnantUI.registerPopup('world-modal',closeModal);root.RemnantUI.registerPopup('world-minimap',()=>mini.hidden=true);
 return {setStoryLocked(value){storyLocked=value;cancelPan();path=[];destination=null;pointer=null;drawer.hidden=true;mini.hidden=true;closeModal();},showLocations,enterZone,recall(){return travelToCoach(root.RemnantEconomy.recallTarget(bridge.profile()).id);},setVisible,bag,reset,complete,interact,go,step(dt){update(dt);render();},get state(){ensure();return state;},get position(){return {x:player.x,y:player.y};},get camera(){return {...camera};},get zone(){ensure();return zone;},get currentZone(){return zone?.id;}};
}
root.RemnantExplorer={create,artwork};
})(globalThis);

;
/* vfx.js */
(function(root){
'use strict';
const TAU=Math.PI*2,clamp=n=>Math.max(0,Math.min(1,n));
const COLORS={steel:'#e5ddbd',gold:'#f4cd77',fire:'#ff914b',ice:'#8ddcf4',storm:'#c1c7ff',poison:'#96cf72',shadow:'#b998e8',blood:'#db7897',nature:'#b4d18a',heal:'#b6e4a0',energy:'#8bc6ff',white:'#f2f1e2'};
const GROUPS={
 Fighter:[['fighter-strike','heavy','steel'],['fighter-wind','heal','heal'],['fighter-golden','armor','gold'],['fighter-strength','passive','steel'],['fighter-bleed','rend','blood'],['fighter-sweep','cleave','steel'],['fighter-rally','warcry','gold'],['fighter-endurance','passive','gold'],['fighter-break','breaker','fire'],['fighter-counter','counter','gold'],['fighter-quake','quake','gold']],
 Paladin:[['paladin-smite','hammer','gold'],['paladin-shield','shield','gold'],['paladin-bash','bash','gold'],['paladin-blessing','passive','gold'],['paladin-judgment','holybeam','gold'],['paladin-leap','radiance','gold'],['paladin-resilience','passive','gold'],['paladin-verdict','verdict','gold'],['paladin-divine-blessing','blessing','gold'],['paladin-amplify','passive','gold'],['paladin-radiance','radiance','gold']],
 Rogue:[['rogue-dagger','dagger','steel'],['rogue-evasion','evade','shadow'],['rogue-finisher','arrow','blood'],['rogue-keen','passive','steel'],['rogue-step','step','shadow'],['rogue-backstab','stab','steel'],['rogue-enchant','enchant','shadow'],['rogue-assassinate','assassinate','shadow'],['rogue-trial','passive','white'],['rogue-mirage','mirage','shadow'],['rogue-storm','daggerstorm','steel']],
 Wizard:[['wizard-fire','firebolt','fire'],['wizard-shield','iceArmor','ice'],['wizard-frost','frost','ice'],['wizard-inner-fire','passive','fire'],['wizard-meteor','meteor','fire'],['wizard-shock','lightning','storm'],['wizard-poison-pool','poison','poison'],['wizard-fireball','fireball','fire'],['wizard-gale','gale','ice'],['wizard-breath','passive','energy'],['wizard-mastery','mastery','shadow']],
 Ranger:[['ranger-shot','arrow','nature'],['ranger-snare','snare','steel'],['ranger-retreat','step','nature'],['ranger-focus','passive','nature'],['ranger-pierce','piercing','ice'],['ranger-thorns','thorns','nature'],['ranger-hawkeye','precision','nature'],['ranger-rain','rain','nature'],['ranger-survival','passive','nature'],['ranger-volley','volley','steel'],['ranger-tempest','explosiveArrow','fire']],
 Warlock:[['warlock-drain','drain','blood'],['warlock-armor','bloodshield','blood'],['warlock-chain','chain','blood'],['warlock-covenant','passive','blood'],['warlock-curse','curse','poison'],['warlock-harvest','harvest','shadow'],['warlock-convert','convert','energy'],['warlock-eclipse','eclipse','shadow'],['warlock-mastery','passive','shadow'],['warlock-sunder','scythe','blood'],['warlock-apocalypse','bloodmoon','blood']]
};

const MARTIAL_EXTRA={
 Fighter:[['fighter-dusk','heavy','steel'],['fighter-iron-aegis','shield','gold'],['fighter-combination','passive','steel'],['fighter-combo','heavy','steel'],['fighter-blood-pact','bloodshield','blood'],['fighter-thunderbreak','breaker','fire'],['fighter-bloodstorm','cleave','blood'],['fighter-armybreaker','rend','blood'],['fighter-adamant','passive','gold'],['fighter-ascendance','warcry','gold']],
 Paladin:[['paladin-heavenhammer','hammer','gold'],['paladin-protection-seal','shield','gold'],['paladin-sanctuary','radiance','gold'],['paladin-edict','verdict','gold'],['paladin-purelight','heal','gold'],['paladin-sunlight','radiance','gold'],['paladin-divine-sentence','hammer','gold'],['paladin-celestial-dome','shield','gold'],['paladin-dragonquake','quake','gold'],['paladin-aftershock-hit','quake','gold']],
 Rogue:[['rogue-opportunist','stab','shadow'],['rogue-smoke','smoke','shadow'],['rogue-celestial-step','passive','shadow'],['rogue-poison-twin','dagger','poison'],['rogue-void-step','step','shadow'],['rogue-blade-fan','daggerstorm','steel'],['rogue-heartbreak','assassinate','blood'],['rogue-reprisal','passive','steel'],['rogue-reprisal-hit','dagger','steel'],['rogue-death-seal','curse','blood']]
};
for(const [family,entries]of Object.entries(MARTIAL_EXTRA))GROUPS[family].push(...entries);

const CASTER_EXTRA={
 Ranger:[['ranger-twin','piercing','nature'],['ranger-starpursuit','precision','nature'],['ranger-venomtrap','snare','poison'],['ranger-bloodspirit','passive','heal'],['ranger-smokecloud','smoke','nature'],['ranger-ragearrow','explosiveArrow','blood'],['ranger-soulbreak','enchant','ice'],['ranger-remnantbow','enchant','nature'],['ranger-sovereign','piercing','gold']],
 Warlock:[['warlock-soulpursuit','darkbolt','blood'],['warlock-nightdemon','harvest','shadow'],['warlock-soulreaper','scythe','blood'],['warlock-darkshroud','passive','shadow'],['warlock-soulfurnace','bloodshield','blood'],['warlock-reversal','eclipse','shadow'],['warlock-indeterminate','darkbolt','shadow'],['warlock-demonward','curse','poison'],['warlock-bloodeclipse','curse','blood']],
 Wizard:[['wizard-greatfire','fireball','fire'],['wizard-iceprison','frost','ice'],['wizard-fortified','armor','ice'],['wizard-exorcism','arcane','storm'],['wizard-fangshards','crystalVolley','ice'],['wizard-thundernova','lightning','storm'],['wizard-eternalmana','passive','ice'],['wizard-blink','mirage','ice'],['wizard-goldbind','chain','gold']]
};
for(const [family,entries]of Object.entries(CASTER_EXTRA))GROUPS[family].push(...entries);

const NPC=[['npc-wolf-bite','fang','blood'],['npc-wolf-pounce','claw','steel'],['npc-wolf-howl','howl','ice'],['npc-guard-slash','heavy','steel'],['npc-guard-bash','bash','gold'],['npc-guard-guard','armor','gold'],['npc-archer-aim','piercing','steel'],['npc-archer-snare','arrow','nature'],['npc-archer-focus','precision','nature'],['npc-mage-fire','firebolt','fire'],['npc-mage-pulse','arcane','shadow'],['npc-mage-ward','shield','shadow'],['npc-alpha-rend','fang','blood'],['npc-alpha-roar','howl','gold'],['npc-alpha-hunt','warcry','gold'],['npc-bat-drain','fang','blood'],['npc-bat-shriek','howl','shadow'],['npc-bat-wings','evade','shadow'],['npc-crocodile-venom','fang','poison'],['npc-crocodile-maul','fang','blood'],['npc-crocodile-hide','armor','nature'],['npc-lumberjack-cleave','heavy','steel'],['npc-lumberjack-bash','bash','gold'],['npc-lumberjack-rage','warcry','fire'],['npc-darktree-roots','chain','nature'],['npc-darktree-spores','poison','poison'],['npc-darktree-bark','shield','shadow'],['npc-krokk-maul','fang','blood'],['npc-krokk-tail','cleave','poison'],['npc-krokk-scales','armor','gold'],['npc-bird-peck','claw','blood'],['npc-bird-eyes','stab','steel'],['npc-bird-wings','evade','nature'],['npc-poisonSoldier-blade','rend','poison'],['npc-poisonSoldier-grip','bash','shadow'],['npc-poisonSoldier-guard','armor','steel'],['npc-darkSorcerer-curse','curse','shadow'],['npc-darkSorcerer-burst','arcane','shadow'],['npc-darkSorcerer-ward','shield','shadow'],['npc-racule-drain','fang','blood'],['npc-racule-screech','howl','shadow'],['npc-racule-night','evade','shadow']];
NPC.push(...[
 ['frontierThief','blink','assassinate','shadow'],['frontierThief','rend','rend','steel'],['frontierThief','veil','evade','shadow'],
 ['frontierInfantry','repel','heavy','steel'],['frontierInfantry','sweep','cleave','steel'],['frontierInfantry','guard','armor','gold'],
 ['frontierArcher','pierce','piercing','steel'],['frontierArcher','wound','arrow','blood'],['frontierArcher','focus','precision','gold'],
 ['leopard','bite','fang','blood'],['leopard','pounce','claw','steel'],['leopard','hunt','precision','gold'],
 ['greatBear','pounce','claw','gold'],['greatBear','roar','howl','gold'],['greatBear','hide','armor','nature'],
 ['bearCub','claw','claw','blood'],['bearCub','slam','bash','steel'],['bearCub','hide','armor','nature']
].map(([kind,id,style,color])=>[`npc-${kind}-${id}`,style,color]));
NPC.push(...[['flowerchomper','vines','thorns','nature'],['flowerchomper','mirage','heal','heal'],['flowerchomper','thorn','piercing','poison'],['silverlion','fang','fang','steel'],['silverlion','pack','howl','gold'],['silverlion','vengeance','passive','gold'],['monkey','spear','piercing','steel'],['monkey','banana','banana','gold'],['monkey','stride','step','nature']].map(([k,id,style,color])=>[`npc-${k}-${id}`,style,color]));
NPC.push(...[
 ['venomCobra','fang','firebolt','poison'],['venomCobra','cloud','poison','poison'],['venomCobra','coil','evade','nature'],
 ['caveApe','slam','hammer','ice'],['caveApe','stone','stone','steel'],['caveApe','guard','armor','ice'],
 ['caveBear','charge','bash','steel'],['caveBear','roar','howl','gold'],['caveBear','pelt','armor','nature'],
 ['venomSpider','web','web','storm'],['venomSpider','spit','firebolt','poison'],['venomSpider','lunge','web','ice'],
 ['venomScorpion','pinch','claw','ice'],['venomScorpion','sting','stab','poison'],['venomScorpion','shell','armor','ice']
].map(([kind,id,style,color])=>[`npc-${kind}-${id}`,style,color]));
NPC.push(...[
 ['tombDigger','shovel','heavy','gold'],['tombDigger','ram','bash','steel'],['tombDigger','brace','armor','gold'],
 ['tombMage','inscript','curse','energy'],['tombMage','sand','smoke','gold'],['tombMage','ward','shield','energy'],
 ['tombBrawler','fist','hammer','shadow'],['tombBrawler','smash','quake','shadow'],['tombBrawler','fury','warcry','shadow'],
 ['tombThief','ambush','assassinate','steel'],['tombThief','cut','cleave','steel'],['tombThief','smoke','evade','steel'],
 ['tattankhamun','bind','chain','gold'],['tattankhamun','wrath','quake','gold'],['tattankhamun','summon','curse','energy'],
 ['tombMummy','claw','claw','poison'],['tombMummy','shove','bash','steel'],['tombMummy','wrap','armor','gold']
].map(([kind,id,style,color])=>[`npc-${kind}-${id}`,style,color]));
const CATALOG=Object.fromEntries([...Object.values(GROUPS).flat(),...NPC].map(([id,style,color])=>[id,{style,color:COLORS[color]}]));
const VALE_BASIC={
 shadowLeopard:{style:'claw',color:'#7fe2af',valeLook:'claws'},
 blackWolf:{style:'fang',color:'#e78b9e',valeLook:'claws'},
 mutantCrab:{style:'claw',color:'#94e1e6',valeLook:'claws'},
 stormRaptor:{style:'arcane',color:'#7beeff',valeLook:'feathers'},
 greatScorpion:{style:'heavy',color:'#ffc47d',valeLook:'claws'},
 littleScorpion:{style:'stab',color:'#d5b5ff',valeLook:'claws'}
};
for(const [kind,variants]of Object.entries({
 shadowLeopard:[['pounce','claw','claws'],['rootclaw','cleave','claws'],['brush','evade','shell']],
 blackWolf:[['drain','fang','claws'],['bleed','rend','claws'],['howl','howl','shell']],
 mutantCrab:[['break','claw','claws'],['shell','shield','shell'],['repel','bash','claws']],
 stormRaptor:[['rain','tempest','feathers'],['bolt','lightning','feathers'],['gale','evade','feathers']],
 greatScorpion:[['sweep','cleave','fan'],['repel','bash','claws'],['carapace','shield','shell']],
 littleScorpion:[['sting','stab','claws'],['clamp','claw','claws'],['ward','armor','shell']]
}))for(const [id,style,valeLook]of variants)CATALOG[`npc-${kind}-${id}`]={style,color:VALE_BASIC[kind].color,valeLook};
const COMPANION_FINAL={
 'anastasia-nightmare':{style:'curse',color:'#c592ff',cue:'mirror'},
 'bruno-escape':{style:'stab',color:'#f9c885',cue:'rope'},
 'carlia-lifeline':{style:'melody',color:'#ffe199',cue:'song'},
 'cynthia-sever':{style:'cleave',color:'#cbb0ff',cue:'sever'},
 'fleurdelys-tidewind':{style:'gale',color:'#88f9dc',cue:'surf'},
 'fleurdelys-mark-shield':{style:'shield',color:'#88f9dc',cue:'song'},
 'robin-bloodseal':{style:'cleave',color:'#ff7098',cue:'seal'},
 'samaira-hunt-order':{style:'piercing',color:'#84efff',cue:'hunt'},
 'samaira-commanded-pounce':{style:'claw',color:'#a7d6ff',cue:'pounce'},
 'sativa-spore-transfer':{style:'poison',color:'#77e8a3',cue:'spores'},
 'wrathnar-vanguard':{style:'shield',color:'#ffe49e',cue:'oath'},
 'zagreus-storm-ring':{style:'lightning',color:'#c5aaff',cue:'storm'},
 'zagreus-storm-hit':{style:'lightning',color:'#c5aaff',cue:'storm'}
};
Object.assign(CATALOG,COMPANION_FINAL);
const STATUS={lifelineSong:['melody','heal'],vanguardOath:['shield','gold'],stormRing:['lightning','storm'],npcStats:['blessing','nature'],preyStrike:['precision','gold'],npcFury:['warcry','gold'],npcPredator:['enchant','blood'],npcVengeance:['warcry','gold'],lotusWeakness:['curse','poison'],thornScar:['bleed','blood'],threat:['curse','ice'],madness:['curse','ice'],mindLock:['chain','ice'],charm:['enchant','ice'],mindVeil:['mirage','ice'],mindField:['shield','ice'],fieldSlow:['slow','ice'],psychicSword:['shield','shadow'],psychicWire:['chain','shadow'],psychicPincer:['enchant','shadow'],deathblade:['enchant','blood'],houndBond:['precision','ice'],darkArts:['curse','nature'],woundedRecovery:['heal','gold'],waterMark:['frost','ice'],waterHarmony:['shield','ice'],lifeFlow:['heal','ice'],tidalForce:['blessing','ice'],disarm:['broken','steel'],challenge:['precision','gold'],elation:['enchant','gold'],courage:['blessing','gold'],controlImmunity:['armor','gold'],warriorBlessing:['blessing','gold'],pull:['chain','gold'],empower:['enchant','blood'],stalk:['enchant','blood'],deepWound:['bleed','blood'],hide:['mirage','shadow'],electricShock:['lightning','storm'],thunderArmor:['armor','storm'],stormStride:['step','storm'],sativaCurse:['curse','poison'],soulBind:['chain','nature'],parasite:['poison','poison'],entangle:['root','nature'],soulShock:['broken','ice'],soulFire:['burn','ice'],flourish:['precision','ice'],wounded:['bleed','blood'],slow:['slow','ice'],root:['root','nature'],stun:['stun','gold'],freeze:['freeze','ice'],bleed:['bleed','blood'],burn:['burn','fire'],poison:['poison','poison'],armorBreak:['broken','fire'],resistBreak:['broken','shadow'],silence:['silence','shadow'],disease:['disease','poison'],accuracyDown:['blind','gold'],blind:['blind','shadow'],offBalance:['slow','steel'],chill:['freeze','ice'],paralysis:['lightning','storm'],weakness:['broken','shadow'],divineDot:['holybeam','gold'],knockback:['gale','steel'],regen:['heal','heal'],shield:['shield','ice'],armorWard:['armor','gold'],endurance:['armor','gold'],counter:['counter','gold'],evasionBuff:['evade','shadow'],nextMove:['step','shadow'],nextStrike:['enchant','blood'],nextPierce:['enchant','shadow'],healingAmp:['convert','blood'],shotMark:['precision','nature'],enchant:['enchant','shadow'],mirage:['mirage','shadow'],iceArmor:['iceArmor','ice'],divineBlessing:['blessing','gold'],damageWard:['radiance','gold'],arcaneMastery:['mastery','shadow'],precision:['precision','nature'],reflect:['counter','gold'],energyRestore:['energy','energy'],trueOnHit:['stab','white']};
Object.assign(STATUS,{combination:['counter','steel'],ironAegis:['shield','gold'],bloodPact:['bloodshield','blood'],battleRage:['warcry','fire'],thunderBreak:['broken','fire'],ascendance:['blessing','gold'],guardianSeal:['shield','gold'],holyEdict:['precision','gold'],pureLight:['heal','gold'],sunlightWard:['armor','gold'],celestialDome:['shield','gold'],dragonAftershock:['quake','gold'],shortSight:['blind','shadow'],celestialStep:['step','shadow'],executionStep:['enchant','blood'],mortalWound:['bleed','blood'],deathSeal:['curse','blood']});
Object.assign(STATUS,{twinMark:['precision','nature'],starPursuit:['precision','nature'],trapHaste:['step','nature'],rangerSmoke:['blind','nature'],chokingSmoke:['blind','shadow'],rangerFury:['warcry','blood'],soulbreakCharge:['enchant','ice'],remnantCharge:['enchant','nature'],borrowedStats:['blessing','nature'],robbedStats:['broken','ice'],fear:['curse','shadow'],soulReap:['scythe','blood'],darkShroud:['armor','shadow'],soulFurnace:['bloodshield','blood'],demonWard:['curse','poison'],fortifiedMagic:['armor','ice'],fangBlood:['bleed','ice'],eternalMana:['mastery','ice'],goldBind:['chain','gold']});
const MELEE=new Set(['heavy','rend','cleave','breaker','hammer','bash','verdict','stab','assassinate','claw','fang']),SUPPORT=new Set(['melody','heal','armor','shield','bloodshield','counter','warcry','blessing','evade','step','enchant','mirage','iceArmor','mastery','precision','convert','howl','energy']);
const reduced=()=>!!root.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
function describe(skill,actor={}){let def=CATALOG[skill.id]||(skill.id==='attack'?VALE_BASIC[actor.foeType||actor.archetype]:null);if(skill.ownerId==='anastasia')def={style:skill.mindField?'shield':skill.mindCharm?'curse':skill.id==='anastasia-lock'?'chain':skill.id==='anastasia-veil'?'mirage':skill.id==='anastasia-push'?'gale':skill.activation==='passive'?'passive':'darkbolt',color:'#8ebaff'};if(skill.ownerId==='cynthia')def={style:skill.psychicForce?'gale':skill.psychicWire?'chain':skill.psychicSwap?'mirage':skill.activation==='passive'?'armor':skill.psychicPincer?'assassinate':'cleave',color:'#c5a5ff'};if(skill.ownerId==='fleurdelys')def={style:skill.returningBlade?'waterReflux':skill.tidalStep?'tidalDash':skill.revive?'heal':skill.element==='wind'?'gale':skill.activation==='passive'?'passive':'cleave',color:skill.element==='wind'?'#b7f2e2':'#6dcff3'};if(skill.ownerId==='bruno')def={style:skill.grapple?'chain':skill.challenge?'precision':skill.flank?'cleave':skill.hookCombo?'assassinate':skill.activation==='passive'?'passive':'stab',color:'#dfbf86'};if(skill.ownerId==='carlia')def={style:skill.id==='carlia-dissonance'?'sonicBurst':skill.id==='carlia-concerto'?'concerto':skill.id==='attack'?'musicBolt':'melody',color:skill.id==='carlia-serenity'?'#92e6b5':'#ebcd7c'};if(skill.ownerId==='wrathnar')def={style:{attack:'heavy','wrathnar-dance':'cleave','wrathnar-guard':'armor','wrathnar-blessing':'blessing','wrathnar-suppress':'chain','wrathnar-fate':'hammer','wrathnar-mastery':'passive'}[skill.id]||'heavy',color:'#e8c17a'};if(skill.ownerId==='robin')def={style:{attack:'cleave','robin-twin':'dagger','robin-step':'mirage','robin-darkblade':'assassinate','robin-hide':'evade','robin-dance':'daggerstorm','robin-deathblade':'passive'}[skill.id]||'dagger',color:'#f46783'};if(skill.ownerId==='zagreus')def={style:{attack:'cleave','zagreus-shock':'lightning','zagreus-armor':'armor','zagreus-windblade':'cleave','zagreus-rain':'healingRain','zagreus-storm':'stormVortex','zagreus-bloodline':'passive'}[skill.id]||'lightning',color:'#b598f3'};if(skill.ownerId==='sativa')def={style:{'attack':'darkbolt','sativa-poison':'firebolt','sativa-curse':'curse','sativa-vines':'chain','sativa-bind':'chain','sativa-parasite':'poison','sativa-dark':'passive'}[skill.id]||'arcane',color:'#69d9aa'};if(skill.ownerId==='samaira')def={style:{'samaira-shot':'piercing','samaira-rose':'precision','samaira-summon':'curse','samaira-slash':'cleave','samaira-burst':'fireball','samaira-agile':'passive'}[skill.id]||'arcane',color:'#77ebf1'};if(skill.dualAttack)def={style:actor.fxRanged?'arrow':'cleave',color:'#77ebf1'};if(actor.species==='soulHound')def={style:'claw',color:COLORS.shadow};if(!def&&skill.activation==='item')def={style:skill.healing?'heal':'energy',color:skill.healing?COLORS.heal:COLORS.energy};if(!def&&skill.id==='attack'){const role=actor.classId||actor.species||actor.archetype||actor.id;const v={flowerchomper:['fang','nature'],silverlion:['claw','steel'],monkey:['stone','steel'],venomCobra:['darkbolt','poison'],venomSpider:['darkbolt','poison'],venomScorpion:['claw','nature'],tombDigger:['heavy','steel'],tombMage:['arcane','energy'],tombBrawler:['hammer','shadow'],tombThief:['stab','steel'],tattankhamun:['heavy','gold'],tombMummy:['claw','steel'],caveApe:['heavy','steel'],caveBear:['claw','steel'],Fighter:['heavy','steel'],Paladin:['hammer','gold'],Rogue:['stab','steel'],Ranger:['arrow','nature'],Wizard:['arcane','ice'],Warlock:['darkbolt','shadow'],frontierThief:['stab','steel'],frontierInfantry:['heavy','steel'],frontierArcher:['arrow','steel'],leopard:['fang','blood'],bear:['claw','steel'],greatBear:['claw','steel'],bearCub:['claw','steel'],wolf:['fang','blood'],bat:['fang','blood'],bird:['claw','steel'],infected:['heavy','poison'],darkSorcerer:['darkbolt','shadow'],crocodile:['fang','poison'],lumberjack:['heavy','steel'],darktree:['darkbolt','nature'],guard:['heavy','steel'],archer:['arrow','nature'],mage:['arcane','shadow']}[role]||['heavy','steel'];def={style:v[0],color:COLORS[v[1]]};}def=COMPANION_FINAL[skill.id]||def||{style:skill.kind==='self'?'blessing':'arcane',color:COLORS.shadow};const casterFamily=Object.keys(CASTER_EXTRA).find(id=>skill.id?.startsWith(id.toLowerCase()+'-')||skill.id==='attack'&&actor.classId===id);const family=Object.keys(MARTIAL_EXTRA).find(id=>skill.id?.startsWith(id.toLowerCase()+'-')||skill.id==='attack'&&actor.classId===id);return {...def,...(casterFamily?{casterFamily,skillId:skill.id,variant:(GROUPS[casterFamily].findIndex(x=>x[0]===skill.id)+1)||0}:{}),...(family?{martialFamily:family,skillId:skill.id,variant:(GROUPS[family].findIndex(x=>x[0]===skill.id)+1)||0}:{}),passive:skill.activation==='passive',leap:!!skill.leap,radius:skill.radius||0,range:skill.range||0,width:skill.width||1,angle:skill.angle||Math.PI/3,shape:skill.shape||null,area:!!(skill.radius||skill.shape),self:skill.kind==='self'||skill.kind==='buff'||skill.activation==='item',ground:!!(skill.radius||skill.shape||['trap','zone'].includes(skill.kind))};}
function duration(def,phase){const ms=phase==='cast'?240:phase==='impact'?(['meteor','bloodmoon','quake'].includes(def.style)?760:520):def.style==='meteor'?500:def.style==='lightning'?170:MELEE.has(def.style)?280:SUPPORT.has(def.style)?300:420;return reduced()?Math.min(ms,110):ms;}
function entry(def,from,to,phase,now,speed=1){const point=(p,fallback)=>({x:Number.isFinite(p?.x)?p.x:Number.isFinite(fallback?.x)?fallback.x:0,y:Number.isFinite(p?.y)?p.y:Number.isFinite(fallback?.y)?fallback.y:0});return {...def,type:'skill-fx',phase,start:now,duration:duration(def,phase)/Math.max(.1,speed||1),a:point(from,to),b:point(to,from)};}
function statusDef(type,actor={}){if(type.startsWith('threat:'))type='threat';if(['waterMark','waterHarmony','lifeFlow','tidalForce'].includes(type))return {style:type==='lifeFlow'?'heal':type==='tidalForce'?'blessing':type==='waterHarmony'?'shield':'frost',color:'#7fdbea',radius:0,range:0,area:false,self:true,ground:false};const d=STATUS[type]||['arcane','white'];if(['electricShock','thunderArmor','stormStride','stormCollision'].includes(type))return {style:type==='thunderArmor'?'armor':type==='stormStride'?'step':'lightning',color:'#b598f3',radius:0,range:0,area:false,self:true,ground:false};return {style:type==='shield'&&actor.classId==='Warlock'?'bloodshield':type==='shield'&&actor.classId==='Paladin'?'shield':d[0],color:type==='shield'&&(actor.archetype==='mage'||actor.id==='mage')?COLORS.shadow:type==='shield'&&actor.classId==='Warlock'?COLORS.blood:type==='shield'&&actor.classId==='Paladin'?COLORS.gold:COLORS[d[1]],radius:0,range:0,width:1,angle:Math.PI/3,area:false,self:true,ground:false};}
function ring(g,x,y,r,color,width=2){g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.arc(x,y,Math.max(.1,r),0,TAU);g.stroke();}
function ellipse(g,x,y,rx,ry,color){g.fillStyle=color;g.beginPath();g.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),0,0,TAU);g.fill();}
function line(g,x1,y1,x2,y2,color,width=2){g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();}
function star(g,x,y,r,color,arms=4){g.fillStyle=color;g.beginPath();for(let i=0;i<arms*2;i++){const a=i*Math.PI/arms-Math.PI/2,rr=i%2?r*.28:r;i?g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr):g.moveTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}g.closePath();g.fill();}
function shard(g,x,y,r,color,angle=0){g.save();g.translate(x,y);g.rotate(angle);g.fillStyle=color;g.beginPath();g.moveTo(0,-r);g.lineTo(r*.38,0);g.lineTo(0,r*.65);g.lineTo(-r*.38,0);g.closePath();g.fill();g.restore();}
function arrow(g,x,y,angle,color,dagger=false){g.save();g.translate(x,y);g.rotate(angle);line(g,-22,0,7,0,dagger?'#8e8d8c':'#b99a67',dagger?3:2);g.fillStyle=color;g.beginPath();g.moveTo(15,0);g.lineTo(dagger?-2:4,-5);g.lineTo(dagger?-2:4,5);g.closePath();g.fill();if(!dagger){line(g,-17,0,-23,-5,color);line(g,-17,0,-23,5,color);}else line(g,-7,-6,-7,6,'#d8b07a',3);g.restore();}
function sigil(g,x,y,r,color,p=0){ring(g,x,y,r,color,1.5);ring(g,x,y,r*.76,color,1);for(let i=0;i<6;i++){const a=i*TAU/6+p;line(g,x+Math.cos(a)*r*.84,y+Math.sin(a)*r*.84,x+Math.cos(a)*r*1.1,y+Math.sin(a)*r*1.1,color,2);}}
function motes(g,x,y,r,p,color,n=14){for(let i=0;i<n;i++){const a=i*2.399963,z=.35+(i%5)/7,d=r*p*z;ellipse(g,x+Math.cos(a)*d,y+Math.sin(a)*d-p*(i%3)*7,1.4+(i%3),1.4+(i%3),color);}}
function shieldGlyph(g,x,y,r,color){g.strokeStyle=color;g.lineWidth=3;g.beginPath();g.moveTo(x-r*.7,y-r);g.lineTo(x+r*.7,y-r);g.lineTo(x+r*.6,y+r*.25);g.quadraticCurveTo(x,y+r*1.2,x-r*.6,y+r*.25);g.closePath();g.stroke();line(g,x,y-r*.65,x,y+r*.45,color,2);line(g,x-r*.38,y-r*.15,x+r*.38,y-r*.15,color,2);}
function glyph(g,style,x,y,r,color,p=0){g.save();if(['shield','bloodshield','armor','iceArmor'].includes(style)){shieldGlyph(g,x,y,r,color);if(style==='iceArmor')for(let i=0;i<6;i++)shard(g,x+Math.cos(i*TAU/6)*r,y+Math.sin(i*TAU/6)*r,7,color,i);if(style==='bloodshield')line(g,x-r*.3,y+r*.2,x+r*.35,y-r*.65,color,2);}else if(['heal','energy','convert','disease'].includes(style)){line(g,x-r*.5,y,x+r*.5,y,color,4);line(g,x,y-r*.5,x,y+r*.5,color,4);if(style==='disease')line(g,x-r*.7,y+r*.7,x+r*.7,y-r*.7,color,3);if(style==='convert')ring(g,x,y,r,color,2);}else if(['precision','blind'].includes(style)){g.strokeStyle=color;g.lineWidth=2;g.beginPath();g.moveTo(x-r,y);g.quadraticCurveTo(x,y-r*.9,x+r,y);g.quadraticCurveTo(x,y+r*.9,x-r,y);g.stroke();ring(g,x,y,r*.25,color,2);if(style==='blind')line(g,x-r,y+r*.7,x+r,y-r*.7,color,3);}else if(style==='silence'){ring(g,x,y,r,color);line(g,x-r*.7,y+r*.7,x+r*.7,y-r*.7,color,3);}else if(style==='counter'||style==='enchant'||style==='blessing'){line(g,x-r*.6,y+r*.6,x+r*.6,y-r*.6,color,3);line(g,x+r*.6,y+r*.6,x-r*.6,y-r*.6,color,3);star(g,x,y,r*.6,color);}else if(style==='step'||style==='slow'){for(let i=0;i<2;i++)ellipse(g,x+(i?1:-1)*r*.45,y+(i?-1:1)*r*.3,r*.25,r*.6,color);if(style==='slow')line(g,x-r,y+r,x+r,y+r,color,2);}else if(style==='broken'){line(g,x-r*.5,y-r,x-r*.1,y-r*.1,color,3);line(g,x-r*.1,y-r*.1,x-r*.5,y+r,color,3);line(g,x+r*.5,y-r,x+r*.1,y+r*.1,color,3);line(g,x+r*.1,y+r*.1,x+r*.5,y+r,color,3);}else if(style==='root'){for(let i=0;i<3;i++){g.strokeStyle=color;g.lineWidth=2;g.beginPath();g.moveTo(x-r+i*r,y+r*.6);g.bezierCurveTo(x-r+i*r-6,y-r,x-r+i*r+8,y-r*.8,x-r+i*r,y-r);g.stroke();}}else if(style==='freeze'){for(let i=0;i<6;i++){const a=i*TAU/6;line(g,x,y,x+Math.cos(a)*r,y+Math.sin(a)*r,color,2);}}else if(style==='stun'){for(let i=0;i<3;i++)star(g,x+Math.cos(p*TAU+i*TAU/3)*r,y+Math.sin(p*TAU+i*TAU/3)*r*.4,4,color);}else if(style==='bleed'||style==='burn'){shard(g,x,y,r,color,style==='bleed'?Math.PI:0);if(style==='burn')shard(g,x+5,y+3,r*.5,COLORS.gold,-.2);}else if(style==='poison'||style==='curse'){ring(g,x,y,r*.65,color,3);ellipse(g,x-r*.25,y-2,2,3,'#163025');ellipse(g,x+r*.25,y-2,2,3,'#163025');line(g,x-r*.3,y+r*.65,x+r*.3,y+r*.65,color,3);}else if(style==='mirage'||style==='evade'){for(let i=-1;i<=1;i++){g.globalAlpha=i===0?.8:.3;ellipse(g,x+i*10,y-r*.4,r*.3,r*.36,color);g.fillStyle=color;g.fillRect(x+i*10-r*.32,y,r*.64,r);}}else sigil(g,x,y,r,color,p);g.restore();}
function field(g,e,x,y,p,S){const r=(e.radius||1)*S,a=Math.atan2(e.b.y-e.a.y,e.b.x-e.a.x);g.save();g.globalAlpha*=Math.sin(Math.PI*clamp(p));g.strokeStyle=e.color;g.fillStyle=e.color+'20';g.lineWidth=2;
 if(e.shape){g.translate(e.a.x*S,e.a.y*S);g.rotate(a);const length=e.range*S;if(e.shape==='line'){g.fillRect(0,-e.width*S/2,length,e.width*S);g.strokeRect(0,-e.width*S/2,length,e.width*S);for(let i=0;i<8;i++){const xx=(i+p)*length/8;if(e.style==='volley')arrow(g,xx,Math.sin(i)*e.width*S*.3,0,e.color);else shard(g,xx,Math.sin(i*8)*e.width*S*.35,8+12*Math.sin(p*Math.PI),e.color,-.3);}}else{g.beginPath();g.moveTo(0,0);g.arc(0,0,length,-e.angle/2,e.angle/2);g.closePath();g.fill();g.stroke();for(let i=0;i<7;i++){const aa=-e.angle/2+e.angle*i/6;line(g,Math.cos(aa)*length*p*.35,Math.sin(aa)*length*p*.35,Math.cos(aa)*length*p,Math.sin(aa)*length*p,e.color,2);}}}
 else{ring(g,x,y,r*(.35+.65*p),e.color,3);ring(g,x,y,r,e.color,1);if(['frost','meteor','fireball','radiance','bloodmoon','eclipse','arcane'].includes(e.style)){g.beginPath();g.arc(x,y,r,0,TAU);g.fill();}for(let i=0;i<16;i++){const aa=i*TAU/16+.2*p,rr=['rain','tempest'].includes(e.style)?r*Math.sqrt((i+.5)/16)*(.7+.3*p):r*(.2+.7*p),xx=x+Math.cos(aa)*rr,yy=y+Math.sin(aa)*rr;if(['rain','tempest','daggerstorm'].includes(e.style))arrow(g,xx,e.style==='daggerstorm'?yy:yy-(1-p)*60,e.style==='daggerstorm'?aa:Math.PI*.65,e.color,e.style==='daggerstorm');else if(['cleave','harvest'].includes(e.style)){g.strokeStyle=e.color;g.lineWidth=4;g.beginPath();g.arc(x,y,rr,aa,aa+.27);g.stroke();}else if(e.style==='frost')shard(g,xx,yy,7+8*p,e.color,aa);else if(e.style==='bloodmoon'||e.style==='eclipse'){if(i<8)line(g,xx,yy-45*(1-p),xx,yy,e.color,3);}else if(e.style==='poison'){ellipse(g,xx,yy,4+6*p,3+4*p,e.color);}else star(g,xx,yy,3+3*p,e.color);}
 if(e.style==='radiance'||e.style==='bloodmoon'||e.style==='eclipse'){const yy=y-r*.38;ring(g,x,yy,r*.25,e.color,4);if(e.style==='bloodmoon'){g.fillStyle=e.color;g.beginPath();g.arc(x,yy,r*.24,0,TAU);g.fill();ellipse(g,x+r*.1,yy-r*.07,r*.22,r*.23,'#302235');}}}g.restore();}
function stormField(g,e,p,S){const dx=e.b.x-e.a.x,dy=e.b.y-e.a.y,angle=Math.atan2(dy,dx),length=e.range*S,t=clamp(p),x=e.a.x*S+Math.cos(angle)*length*t,y=e.a.y*S+Math.sin(angle)*length*t,r=e.width*S*.48;g.save();g.globalAlpha*=Math.sin(Math.PI*t);g.shadowColor=e.color;g.shadowBlur=12;for(let i=0;i<9;i++){const z=i/8,rx=r*(1-.65*z),yy=y-z*70;g.strokeStyle=i%2?e.color:'#e7dcff';g.lineWidth=i%2?2:1;g.beginPath();g.ellipse(x+Math.sin(t*20+i)*3,yy,rx,rx*.32,t*4+z,0,TAU);g.stroke();}for(let i=0;i<11;i++){const a=i*2.399+t*14,rr=r*(.4+.6*(i%3)/2);shard(g,x+Math.cos(a)*rr,y-15-(i%5)*10,3,e.color,a);}g.restore();}
function healingRain(g,e,p,S){const x=e.b.x*S,y=e.b.y*S,r=e.radius*S;g.save();g.globalAlpha*=Math.sin(Math.PI*clamp(p));g.shadowColor='#9cbbff';g.shadowBlur=7;for(let i=0;i<30;i++){const a=i*2.399,rr=r*Math.sqrt((i+.5)/30),xx=x+Math.cos(a)*rr,yy=y+Math.sin(a)*rr*.65,z=((p*2+i*.137)%1);line(g,xx,yy-100+z*100,xx-2,yy-90+z*100,i%3?'#aebfff':'#9ce7bf',1.3);if(z>.7){g.strokeStyle='#92d6be';g.lineWidth=1;g.beginPath();g.ellipse(xx,yy,(z-.7)*22,(z-.7)*8,0,0,TAU);g.stroke();}}g.strokeStyle='#9fdec1';g.lineWidth=2;g.beginPath();g.ellipse(x,y,r,r*.65,0,0,TAU);g.stroke();g.restore();}
function refluxFX(g,e,p,S){e={...e,color:p<.5?'#62c9ff':'#b9f3dc'};const dx=e.b.x-e.a.x,dy=e.b.y-e.a.y,d=Math.hypot(dx,dy)||1,travel=p<.5?p*2:2-p*2,x=(e.a.x+dx/d*e.range*travel)*S,y=(e.a.y+dy/d*e.range*travel)*S-25,a=Math.atan2(dy,dx);g.save();g.globalAlpha*=Math.sin(p*Math.PI);g.shadowBlur=12;g.shadowColor=e.color;for(let i=0;i<3;i++){g.strokeStyle=i?'#dcfcff':e.color;g.lineWidth=i?1.5:4;g.beginPath();g.ellipse(x,y,19-i*3,31-i*3,a+p*12,0,Math.PI*1.65);g.stroke();}shard(g,x,y,23,'#d8f8ff',a+Math.PI/2);for(let i=0;i<10;i++){const t=Math.max(0,travel-i*.022);ellipse(g,(e.a.x+dx/d*e.range*t)*S,(e.a.y+dy/d*e.range*t)*S-25+Math.sin(i+p*20)*7,2.5,2.5,e.color);}g.restore();}
function renderBase(g,e,progress,S=60){let p=clamp(progress);const ax=e.a.x*S,ay=e.a.y*S-33,bx=e.b.x*S,by=e.b.y*S-(e.ground?0:30),color=e.color,angle=Math.atan2(by-ay,bx-ax);g.save();g.lineCap='round';g.lineJoin='round';g.shadowColor=color;g.shadowBlur=10;
 if(reduced()){g.globalAlpha=.6*(1-p*.5);glyph(g,e.style,e.phase==='cast'?ax:bx,e.phase==='cast'?ay:by,17,color);g.restore();return;}
 if(e.phase==='cast'){g.globalAlpha=Math.sin(Math.PI*p);sigil(g,ax,e.a.y*S,20+7*p,color,p);motes(g,ax,ay,25,p,color,7);if(e.area){g.globalAlpha*=.45;if(e.shape)field(g,e,bx,by,p,S);else ring(g,bx,e.b.y*S,Math.max(8,e.radius*S),color,1);}}
 else if(e.phase==='transit'&&e.leap){g.globalAlpha=Math.sin(p*Math.PI)*.5;ring(g,ax,ay,12+p*15,color,2);motes(g,bx,by,28,p,color,6);}
 else if(e.phase==='transit'&&e.style==='tidalDash'){g.globalAlpha=Math.sin(p*Math.PI)*.85;line(g,ax,ay,ax+(bx-ax)*p,ay+(by-ay)*p,'#71d9ff',5);for(let i=0;i<8;i++){const t=clamp(p-i*.045);ellipse(g,ax+(bx-ax)*t,ay+(by-ay)*t+Math.sin(t*16+i)*6,4,2,'#b9efff');}ring(g,bx,by,10+12*p,'#b9f3dc',2);}
 else if(e.phase==='transit'){g.globalAlpha=(1-p)*.65;const x=ax+(bx-ax)*p,y=ay+(by-ay)*p;for(let i=0;i<4;i++){const t=clamp(p-i*.12);glyph(g,e.style==='radiance'?'blessing':'mirage',ax+(bx-ax)*t,ay+(by-ay)*t,14,color);}line(g,ax,ay,x,y,color,2);}
 else if(e.phase==='siphon'){for(let i=0;i<5;i++){const t=clamp(p-i*.08),x=ax+(bx-ax)*t,y=ay+(by-ay)*t-Math.sin(t*Math.PI)*25;ellipse(g,x,y,3+(i%2),3+(i%2),i===0?COLORS.white:color);}}
 else if(e.phase==='travel'){
 if(e.style==='waterReflux'){refluxFX(g,e,p,S);}else if(e.style==='stormVortex'){stormField(g,e,p,S);}else if(e.style==='healingRain'){healingRain(g,e,p,S);}else if(e.shape){field(g,e,bx,by,p,S);}else if(e.style==='meteor'){const x=bx+(1-p)*150,y=by-(1-p)*420;line(g,x+50,y-120,x,y,color,15);ellipse(g,x,y,17,21,COLORS.gold);motes(g,x,y,45,1-p,color,11);}
 else if(['rain','tempest','daggerstorm','frost','cleave','harvest','radiance','bloodmoon','eclipse'].includes(e.style)&&e.area)field(g,e,bx,by,p,S);
 else if(MELEE.has(e.style)){g.globalAlpha=Math.sin(p*Math.PI);g.translate(bx,by);g.rotate(angle);if(e.style==='fang'||e.style==='claw'){for(let i=-1;i<=1;i++){line(g,-15+i*8,-22,10+i*8,22,color,3);}}else if(['hammer','bash','verdict'].includes(e.style)){shieldGlyph(g,Math.sin(p*Math.PI)*10,0,20,color);line(g,-35*(1-p),-25,0,10,color,5);}else{for(let i=0;i<(e.style==='stab'||e.style==='assassinate'?2:1);i++){g.strokeStyle=color;g.lineWidth=e.style==='heavy'?7:4;g.beginPath();g.arc(0,i*9,27+i*5,-1.7+p*.7,1.4+p*.7);g.stroke();}if(e.style==='breaker'||e.style==='rend')motes(g,0,0,40,p,color,10);}}
 else if(SUPPORT.has(e.style)){g.globalAlpha=Math.sin(p*Math.PI);ring(g,bx,by,18+18*p,color);if(['howl','warcry'].includes(e.style)){ring(g,bx,by,12+50*p,color,2);ring(g,bx,by,6+35*p,color,1);}glyph(g,e.style,bx,by,17+5*p,color,p);motes(g,bx,by,42,p,color,9);}
 else if(e.style==='holybeam'){g.globalAlpha=Math.sin(p*Math.PI);line(g,bx,by-180,bx,by,color,12);line(g,bx-9,by-120,bx-9,by+4,COLORS.white,2);line(g,bx+9,by-140,bx+9,by+4,COLORS.white,2);sigil(g,bx,by+20,25,color,p);}
 else if(e.style==='lightning'){g.shadowBlur=18;for(let branch=0;branch<(e.style==='lightning'?2:1);branch++){g.strokeStyle=branch?COLORS.white:color;g.lineWidth=branch?2:5;g.beginPath();g.moveTo(ax,ay);for(let i=1;i<=9;i++){const t=i/9,offset=i===9?0:(i%2?1:-1)*(10+Math.sin(i*3+p*16+branch)*5);g.lineTo(ax+(bx-ax)*t-Math.sin(angle)*offset,ay+(by-ay)*t+Math.cos(angle)*offset);}g.stroke();}}
 else if(['banana','stone'].includes(e.style)){const x=ax+(bx-ax)*p,y=ay+(by-ay)*p-Math.sin(p*Math.PI)*28;g.save();g.translate(x,y);g.rotate(p*TAU*2);g.shadowBlur=4;g.strokeStyle=e.style==='banana'?'#785d2d':'#4d6262';g.fillStyle=e.style==='banana'?'#f8d96e':'#aebdb4';g.lineWidth=1.5;g.beginPath();if(e.style==='banana'){g.moveTo(-13,-8);g.bezierCurveTo(-7,7,7,12,14,-6);g.bezierCurveTo(12,16,-8,20,-13,-8);g.closePath();}else{g.moveTo(-9,-4);g.lineTo(-3,-10);g.lineTo(8,-7);g.lineTo(11,3);g.lineTo(2,9);g.lineTo(-9,5);g.closePath();}g.fill();g.stroke();g.restore();}
 else{const x=ax+(bx-ax)*p,y=ay+(by-ay)*p;line(g,x-Math.cos(angle)*40,y-Math.sin(angle)*40,x,y,color,['arrow','piercing','dagger','explosiveArrow'].includes(e.style)?2:7);if(e.style==='snare'||e.style==='thorns'){g.save();g.translate(x,y);g.rotate(p*TAU);if(e.style==='snare'){ring(g,0,0,11,color,3);for(let i=0;i<5;i++)shard(g,-10+i*5,-5,5,color);}else for(let i=0;i<6;i++)shard(g,Math.cos(i)*10,Math.sin(i)*10,8,color,i);g.restore();}else if(['arrow','piercing','dagger','explosiveArrow'].includes(e.style)){arrow(g,x,y,angle,color,e.style==='dagger');if(e.style==='piercing')line(g,x-Math.cos(angle)*65,y-Math.sin(angle)*65,x,y,COLORS.white,1);}else if(e.style==='chain'){for(let i=0;i<12;i++){const t=p*i/12;g.strokeStyle=color;g.lineWidth=2;g.beginPath();g.ellipse(ax+(bx-ax)*t,ay+(by-ay)*t,5,3,angle,0,TAU);g.stroke();}shard(g,x,y,10,COLORS.white,angle);}else if(e.style==='scythe'){g.strokeStyle=color;g.lineWidth=5;g.beginPath();g.arc(x,y,22,angle-1.6,angle+1.6);g.stroke();}else{motes(g,x,y,27,1-p,color,7);ellipse(g,x,y,e.style==='fireball'?13:7,e.style==='fireball'?13:7,color);ellipse(g,x-1,y-1,4,4,COLORS.white);}}}
 else{g.globalAlpha=1-p;if(e.style==='healingRain')healingRain(g,e,p,S);else if(e.style==='stormVortex')stormField(g,e,p,S);else if(e.area)field(g,e,bx,e.b.y*S,p,S);else{ring(g,bx,by,8+30*p,color,2.5);motes(g,bx,by,55,p,color,13);if(e.style==='frost'||e.style==='iceArmor')for(let i=0;i<7;i++)shard(g,bx+Math.cos(i)*30*p,by+Math.sin(i)*30*p,9*(1-p)+2,color,i);else if(SUPPORT.has(e.style)||e.status)glyph(g,e.style,bx,by-8*p,16,color,p);else if(['firebolt','fireball','darkbolt','curse'].includes(e.style)){for(let i=0;i<8;i++)shard(g,bx+Math.cos(i)*25*p,by+Math.sin(i)*25*p,10*(1-p),color,i);}else star(g,bx,by,14*(1-p)+2,COLORS.white);}}g.restore();}
// Textured light, vapour and debris sit over the deterministic geometry above.
function light(g,x,y,r,color,alpha=1){const gradient=g.createRadialGradient(x,y,0,x,y,r);if(!gradient?.addColorStop)return;gradient.addColorStop(0,color+'99');gradient.addColorStop(.3,color+'35');gradient.addColorStop(1,color+'00');g.save();g.globalAlpha*=alpha;g.globalCompositeOperation='screen';g.fillStyle=gradient;g.fillRect(x-r,y-r,r*2,r*2);g.restore();}
const FIRE=new Set(['firebolt','fireball','meteor','explosiveArrow']),ICE=new Set(['frost','iceArmor','freeze']),DARK=new Set(['darkbolt','curse','bloodmoon','bloodshield','eclipse','drain','scythe','harvest','chain','mirage','assassinate']);
function cinematic(g,e,p,S){const art=root.RemnantActors;if(!art?.texture('effects')||reduced())return;const ax=e.a.x*S,ay=e.a.y*S-38,bx=e.b.x*S,by=e.b.y*S-(e.ground?0:34),color=e.color,a=Math.atan2(by-ay,bx-ax),pulse=Math.sin(p*Math.PI),physical=MELEE.has(e.style)||['arrow','piercing','dagger','rain','volley','daggerstorm'].includes(e.style),fire=FIRE.has(e.style),ice=ICE.has(e.style),dark=DARK.has(e.style),support=SUPPORT.has(e.style),size=e.area?Math.max(48,(e.radius||e.range*.45||1)*S*1.6):70;
 g.save();g.shadowBlur=0;g.lineCap='round';
 if(e.phase==='cast'){
  light(g,ax,ay,42,color,pulse*.65);g.globalCompositeOperation='screen';art.fxTexture(g,support?14:dark?15:ice?4:fire?0:12,ax+(e.b.x-e.a.x)*2,ay-2,32+18*p,pulse*.55,-p*.4);
 }else if(e.phase==='travel'){
  if(!e.area&&!support&&!MELEE.has(e.style)&&e.style!=='holybeam'){
   const t=1-Math.pow(1-p,1.08),x=ax+(bx-ax)*t,y=ay+(by-ay)*t;
   light(g,x,y,fire?46:28,color,.7);g.globalCompositeOperation='screen';
   if(fire||ice||dark||e.style==='lightning'){
    const index=fire?1:ice?5:dark?15:13;
    for(let i=4;i>=0;i--){const tt=clamp(t-i*.035),xx=ax+(bx-ax)*tt,yy=ay+(by-ay)*tt;art.fxTexture(g,index,xx,yy,fire?32+i*2:23+i*2,(1-i/5)*.7,a+Math.PI/2+i*.35);}
   }
  }else if(e.style==='meteor'){
   const x=bx+(1-p)*150,y=by-(1-p)*420;g.globalCompositeOperation='screen';art.fxTexture(g,1,x,y,95,.9,a+p);art.fxTexture(g,3,x+30,y-70,110,.55,p);
  }else if(e.area&&(fire||ice||dark)){
   g.globalCompositeOperation='screen';const n=8;for(let i=0;i<n;i++){const angle=i*TAU/n,r=(e.radius||1)*S*.65*Math.sqrt((i+1)/n);art.fxTexture(g,fire?1:ice?5:15,bx+Math.cos(angle)*r,by+Math.sin(angle)*r*.7,44,pulse*.38,angle+p);}
  }
 }else if(e.phase==='impact'){
  const fade=Math.pow(1-p,1.2),index=fire?Math.min(3,Math.floor(p*4)):ice?4+Math.min(3,Math.floor(p*4)):dark?15:e.style==='lightning'?13:support?14:12;
  // Dust uses normal compositing; magic uses light blending only within this pass.
  if(physical||['quake','meteor','breaker','radiance'].includes(e.style)){art.fxTexture(g,8+Math.min(3,Math.floor(p*4)),bx,e.b.y*S-4,Math.min(150,size)*(1+.4*p),fade*.48,p*.3);}
  if(fire||ice||dark||support||e.style==='lightning'||physical){g.globalCompositeOperation='screen';art.fxTexture(g,index,bx,by,size*(.65+.5*p),fade*(e.area?.66:.88),e.style==='lightning'?0:p*.25);light(g,bx,by,size*.75,color,fade*.5);}
  if(physical){g.globalCompositeOperation='source-over';for(let i=0;i<9;i++){const theta=a+(i-4)*.24,r=(14+i%3*8)*p,xx=bx+Math.cos(theta)*r,yy=by+Math.sin(theta)*r+p*p*22;g.globalAlpha=fade*.8;line(g,xx,yy,xx-Math.cos(theta)*5*(1-p),yy-Math.sin(theta)*5*(1-p),i%2?'#efd6a3':'#b3aca0',1.2);}}
 }else if(e.phase==='siphon'){
  g.globalCompositeOperation='screen';for(let i=0;i<3;i++){const t=clamp(p-i*.1);art.fxTexture(g,15,ax+(bx-ax)*t,ay+(by-ay)*t-Math.sin(t*Math.PI)*25,23,(1-i/3)*.55,t*2);}
 }else if(e.phase==='transit'){art.fxTexture(g,10,ax,e.a.y*S,50,(1-p)*.3);art.fxTexture(g,10,bx,e.b.y*S,50,p*.3);}
 g.restore();
}
function companionFX(g,e,p,S){
 if(!e.cue||reduced())return;
 const ax=e.a.x*S,ay=e.a.y*S-32,bx=e.b.x*S,by=e.b.y*S-(e.ground?0:32);
 const dx=bx-ax,dy=by-ay,x=ax+dx*p,y=ay+dy*p,a=Math.atan2(dy,dx),pulse=Math.sin(p*Math.PI);
 g.save();g.globalAlpha=pulse;g.shadowColor=e.color;g.shadowBlur=12;
 switch(e.cue){
  case 'mirror':
   for(let i=0;i<6;i++){const angle=i*TAU/6+p;shard(g,bx+Math.cos(angle)*(12+22*p),by+Math.sin(angle)*(12+22*p),11-p*3,e.color,angle);}
   star(g,bx,by,17*pulse,'#e7cdff',4);
   break;
  case 'rope':
   if(e.phase==='transit'){
    line(g,ax,ay,bx,by,'#af8651',4);
    line(g,ax,ay,bx,by,'#ffe5b8',1.5);
    ring(g,bx,by+25,14,e.color,2);
    motes(g,x,y,30,p,e.color,9);
   }else star(g,bx,by,22*pulse,e.color,4);
   break;
  case 'song':
   for(let i=0;i<5;i++){
    const t=clamp(p-i*.11);ring(g,ax+dx*t,ay+dy*t+Math.sin(t*TAU)*18,3+i*.55,i%2?'#9ff4bc':e.color,2);
   }
   ellipse(g,bx,by+27,24+14*p,6+4*p,'#ffe0a455');
   break;
  case 'sever':
   if(e.phase!=='cast'){
    const width=e.width*S/2;
    g.save();g.translate(ax,e.a.y*S);g.rotate(Math.atan2(e.b.y-e.a.y,e.b.x-e.a.x));
    for(const side of [-1,1])line(g,0,side*width,e.range*S*p,side*width,side<0?'#88ceff':e.color,2.5);
    line(g,0,0,e.range*S*p,0,'#ede7ff',4);
    g.restore();
   }
   break;
  case 'surf':
   if(e.phase!=='cast'){
    const radius=e.range*S*(.45+.55*p);
    for(let i=0;i<3;i++){g.strokeStyle=i%2?'#b9fff1':'#62d1ff';g.lineWidth=4-i;g.beginPath();g.arc(ax,e.a.y*S,radius-i*6,a-e.angle/2,a+e.angle/2);g.stroke();}
   }
   break;
  case 'seal':
   ring(g,bx,by,17+11*p,e.color,2);
   g.save();g.translate(bx,by);g.rotate(e.waveIndex%2?-1.0:.95);line(g,-32,0,32,0,'#ffb1b6',4);g.restore();
   break;
  case 'hunt':
   if(e.phase==='travel'){
    ellipse(g,x,y,9,5,'#d6fcff');
    line(g,x-Math.cos(a)*29,y-Math.sin(a)*29,x,y,e.color,5);
   }else motes(g,bx,by,43,p,e.color,12);
   break;
  case 'pounce':
   for(const side of [-1,1]){g.strokeStyle=side<0?'#d7bfff':'#87ebff';g.lineWidth=3.5;g.beginPath();g.arc(bx,by+side*11,23,a+side*.5,a+Math.PI+side*.5);g.stroke();}
   break;
  case 'spores':
   for(let i=0;i<12;i++){const t=clamp(p-i*.06),r=2+(i%3);ellipse(g,ax+dx*t+Math.sin(i*4.4)*p*20,ay+dy*t+Math.cos(i*3.5)*p*20,r,r,i%2?e.color:'#b0ff8a');}
   break;
  case 'oath':
   line(g,ax,ay,bx,by,e.color,3);
   shieldGlyph(g,x,y,10+8*p,e.color);
   break;
  case 'storm':
   if(e.radius){ring(g,bx,e.b.y*S,e.radius*S,e.color,2+4*pulse);motes(g,bx,e.b.y*S,e.radius*S,p,'#eeecff',18);}
   else star(g,bx,by,24*pulse,'#ece0ff',5);
   break;
 }
 g.restore();
}
function companionFields(g,actors,now,S){
 const byId=new Map(actors.map(unit=>[unit.id,unit])),phase=reduced()?0:now/1300;
 g.save();
 for(const unit of actors){
  if(unit.hp<=0)continue;
  const field=unit.buffs?.stormRing;
  if(field){
   const x=field.x*S,y=field.y*S,r=field.radius*S;
   ellipse(g,x,y,r,r,'#32235a30');ring(g,x,y,r,'#bfaffb',2);
   g.strokeStyle='#f1d6ff';g.lineWidth=1.6;
   for(let i=0;i<10;i++){
    const a=i*TAU/10+phase;
    g.beginPath();g.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r);
    g.lineTo(x+Math.cos(a+.035)*(r-6),y+Math.sin(a+.035)*(r-6));
    g.lineTo(x+Math.cos(a+.065)*(r+4),y+Math.sin(a+.065)*(r+4));g.stroke();
   }
  }
  for(const [type,color] of [['lifelineSong','#d1f8a866'],['vanguardOath','#ffdc9066']]){
   const link=unit.buffs?.[type],owner=link&&byId.get(link.sourceId);
   if(owner?.hp>0&&(type==='lifelineSong'||Math.hypot(unit.x-owner.x,unit.y-owner.y)<=link.range)){
    g.setLineDash([5,6]);g.lineDashOffset=-phase*8;line(g,unit.x*S,unit.y*S-15,owner.x*S,owner.y*S-15,color,1.5);g.setLineDash([]);
   }
  }
 }
 g.restore();
}
function webFX(g,e,p,S){
 const ax=e.a.x*S,ay=e.a.y*S-22,bx=e.b.x*S,by=e.b.y*S-14;
 g.save();g.globalAlpha*=1-p*.65;
 if(e.phase==='travel'||e.phase==='transit'){
  const x=ax+(bx-ax)*p,y=ay+(by-ay)*p;
  for(const offset of [-4,0,4])line(g,ax,ay+offset,x,y+offset*.5,e.color,1.4);
  ring(g,x,y,4+p*7,e.color,1.7);
 }else{
  const x=e.phase==='cast'?ax:bx,y=e.phase==='cast'?ay:by,r=(e.phase==='cast'?12:24)*(.28+p*.72);
  g.strokeStyle=e.color;g.lineWidth=1.5;g.beginPath();
  for(let i=0;i<6;i++){const a=i*TAU/6;g.moveTo(x,y);g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r*.63);}
  for(const scale of [.45,.72,1]){
   g.moveTo(x+r*scale,y);
   for(let i=1;i<=6;i++){const a=i*TAU/6;g.lineTo(x+Math.cos(a)*r*scale,y+Math.sin(a)*r*scale*.63);}
  }
  g.stroke();
 }
 g.restore();
}
function valeFX(g,e,p,S){
 if(!e.valeLook||reduced())return;
 const {color,phase,a,b}=e,pulse=Math.sin(p*Math.PI),aa=Math.atan2(b.y-a.y,b.x-a.x);
 const x=(phase==='cast'?a.x:b.x)*S,y=(phase==='cast'?a.y:b.y)*S;
 g.save();g.strokeStyle=color;g.fillStyle=color;g.shadowColor=color;g.shadowBlur=8;g.globalAlpha*=pulse*.74;
 if(e.valeLook==='feathers'){
  const radius=(e.radius||.58)*S;
  for(let i=0;i<8;i++){
   const turn=i*TAU/8+p*.4,r=radius*(.29+p*.66),px=x+Math.cos(turn)*r,py=y+Math.sin(turn)*r*.55-42*(1-p);
   shard(g,px,py,6+i%3,color,turn);
   if(i%2===0)line(g,px-4,py-13,px,py-2,'#e7fdff',1.3);
  }
 }else if(e.valeLook==='fan'&&phase!=='cast'){
  g.translate(a.x*S,a.y*S);g.rotate(aa);g.lineWidth=3;
  for(const offset of [.2,.45,.7]){
   g.beginPath();g.arc(0,0,e.range*S*(offset+p*.28),-e.angle/2,e.angle/2);g.stroke();
  }
 }else if(e.valeLook==='shell'){
  const radius=18+13*p;
  for(let side=0;side<6;side++){
   const angle=side*TAU/6+p*.16;
   const fromX=x+Math.cos(angle)*radius,fromY=y-27+Math.sin(angle)*radius*.86;
   const toX=x+Math.cos(angle+TAU/6)*radius,toY=y-27+Math.sin(angle+TAU/6)*radius*.86;
   line(g,fromX,fromY,toX,toY,color,1.5);
  }
 }else if(phase!=='cast'){
  g.translate(x,y-17);g.rotate(aa);
  for(let i=-1;i<=1;i++){
   g.beginPath();g.moveTo(-28+p*9,i*9-14);g.quadraticCurveTo(-1,i*9-24,18+p*13,i*9+9);g.lineWidth=2.2;g.stroke();
  }
 }
 g.restore();
}
function render(g,e,progress,S=60){if(e.style==='web'){webFX(g,e,clamp(progress),S);return;}renderBase(g,e,progress,S);valeFX(g,e,clamp(progress),S);cinematic(g,e,clamp(progress),S);musicalFX(g,e,clamp(progress),S);martialFX(g,e,clamp(progress),S);casterFX(g,e,clamp(progress),S);companionFX(g,e,clamp(progress),S);}

function pose(unit,now,S=60){const dodge=Number.isFinite(unit.fxDodge)?clamp((now-unit.fxDodge)/260):0;if(dodge&&dodge<1)return {x:Math.sin(dodge*Math.PI)*11,y:0};const e=unit.fxCast;if(!e)return {x:0,y:0};const p=(now-e.start)/e.duration;if(p<0||p>1||reduced())return {x:0,y:0};const a=Math.atan2(e.point.y-unit.y,e.point.x-unit.x),n=Math.sin(p*Math.PI)*(MELEE.has(e.style)?7:3);return {x:Math.cos(a)*n,y:Math.sin(a)*n-(SUPPORT.has(e.style)?2:0)};}
function actor(g,unit,now,S=60){if(unit.hp<=0)return;const x=unit.x*S,y=unit.y*S,phase=reduced()?0:now/1300;g.save();g.shadowBlur=6;for(const [id,e]of Object.entries(unit.buffs||{})){if(id==='shield'&&!(unit.shield>0))continue;const def=statusDef(e.type||id,unit);g.shadowColor=def.color;g.globalAlpha=.27+.12*Math.sin(phase*2);if(['shield','iceArmor','armorWard','damageWard','endurance'].includes(id)){g.strokeStyle=def.color;g.lineWidth=id==='shield'?2:1;g.beginPath();g.ellipse(x,y-28,31,40,0,0,TAU);g.stroke();if(id==='iceArmor')for(let i=0;i<5;i++)shard(g,x+Math.cos(i*TAU/5+phase*.2)*32,y-28+Math.sin(i*TAU/5+phase*.2)*39,6,def.color,i);}else if(id==='mirage'||id==='evasionBuff'){g.globalAlpha=.16;glyph(g,'mirage',x,y-35,14,def.color,phase);}else if(id==='regen'){for(let i=0;i<3;i++){const a=i*TAU/3+phase;ellipse(g,x+Math.cos(a)*23,y-22+Math.sin(a)*12,2,3,def.color);}}else if(id==='nextMove'){sigil(g,x,y,23,def.color,phase*.3);}else{g.globalAlpha=.38;glyph(g,def.style,x+28,y-32,8,def.color,phase);}}
 const states=Object.entries(unit.statuses||{});for(let i=0;i<states.length;i++){const [id,e]=states[i],def=statusDef(e.type||id,unit);g.shadowColor=def.color;g.globalAlpha=.65;if(id==='waterMark'){g.globalAlpha=.5;sigil(g,x,y-3,17,'#6edbff',phase*.5);}else if(id==='burn'){for(let n=0;n<4;n++)shard(g,x-17+n*11,y-4-Math.sin(phase*5+n)*3,8+3*Math.sin(phase*7+n),def.color,-.1);}else if(id==='root'||id==='entangle'){glyph(g,'root',x,y-6,24,def.color,phase);}else if(id==='freeze'){g.globalAlpha=.35;g.fillStyle=def.color;g.beginPath();g.moveTo(x-25,y+3);g.lineTo(x-20,y-45);g.lineTo(x,y-63);g.lineTo(x+24,y-40);g.lineTo(x+26,y+3);g.closePath();g.fill();}else if(id==='goldBind'){g.globalAlpha=.6;for(let k=0;k<5;k++){const a=k*TAU/5+phase*.15;line(g,x+Math.cos(a)*27,y-3,x+Math.cos(a)*27,y-65,def.color,1.5);}sigil(g,x,y-3,28,def.color,phase*.1);ring(g,x,y-40,24,def.color,2);}else if(id==='fear'){for(let k=0;k<3;k++){const a=k*TAU/3+phase;glyph(g,'curse',x+Math.cos(a)*22,y-75+Math.sin(a)*5,6,def.color,phase);}}else if(id==='stun'){glyph(g,'stun',x,y-82,14,def.color,phase%1);}else if(i<4){glyph(g,def.style,x+33+(i%2)*17,y-53-Math.floor(i/2)*18,7,def.color,phase);}}
 g.restore();}
function ground(g,object,now,S=60){const def=describe(object.skill),x=object.x*S,y=object.y*S,r=object.radius*S,p=reduced()?0:now/1600;g.save();g.globalAlpha=.7;g.shadowColor=def.color;g.shadowBlur=5;if(object.visited){g.fillStyle=COLORS.poison+'28';g.beginPath();g.arc(x,y,r,0,TAU);g.fill();ring(g,x,y,r,COLORS.poison,1.5);for(let i=0;i<10;i++){const a=i*2.4,rr=(.2+(i%4)*.2)*r;ellipse(g,x+Math.cos(a+p*.1)*rr,y+Math.sin(a+p*.1)*rr,3+Math.sin(p+i)*1.5,3,COLORS.poison);}}else{ring(g,x,y,r,def.color,1);if(def.style==='snare'){for(let side of [-1,1]){g.strokeStyle=COLORS.steel;g.lineWidth=3;g.beginPath();g.arc(x,y,19,side<0?Math.PI:0,side<0?TAU:Math.PI);g.stroke();for(let i=0;i<5;i++)shard(g,x-16+i*8,y+side*12,6,COLORS.steel,side<0?0:Math.PI);}}else for(let i=0;i<9;i++){const a=i*TAU/9;shard(g,x+Math.cos(a)*19,y+Math.sin(a)*19,9,COLORS.nature,a);}}g.restore();}
function musicalFX(g,e,p,S){if(!['musicBolt','sonicBurst','concerto','melody'].includes(e.style))return;const area=e.area,travel=e.phase==='travel',cast=e.phase==='cast',x=cast?e.a.x*S:travel&&!area?e.a.x*S+(e.b.x-e.a.x)*S*p:e.b.x*S,y=cast?e.a.y*S-40:area?e.b.y*S:travel?(e.a.y+(e.b.y-e.a.y)*p)*S-40:e.b.y*S-40;g.save();g.globalAlpha*=Math.sin(Math.PI*clamp(p));g.strokeStyle=e.color;g.fillStyle=e.color;g.lineWidth=2;const radius=area?Math.max(22,e.radius*S):25;for(let i=0;i<(area?10:4);i++){const a=i*TAU/(area?10:4)+p*.8,rr=radius*(.35+.65*p),xx=x+Math.cos(a)*rr,yy=y+Math.sin(a)*rr*.65;ellipse(g,xx-3,yy+5,4,2.6,e.color);line(g,xx,yy+4,xx,yy-9,e.color,2);line(g,xx,yy-9,xx+6,yy-6,e.color,2);}for(let i=0;i<3;i++){g.globalAlpha*=.8;ring(g,x,y,radius*(.2+.8*((p+i/3)%1)),i%2?'#9be0b8':e.color,2);}g.restore();}


function martialFX(g,e,p,S){if(!e.martialFamily||e.passive||reduced())return;const ax=e.a.x*S,ay=e.a.y*S-32,bx=e.b.x*S,by=e.b.y*S-(e.ground?0:32),pulse=Math.sin(p*Math.PI),fade=1-p,variant=e.variant||0,angle=Math.atan2(by-ay,bx-ax),gold=e.martialFamily==='Paladin',rogue=e.martialFamily==='Rogue',support=SUPPORT.has(e.style),radius=Math.max(14,(e.radius||1)*S),x=e.phase==='cast'?ax:bx,y=e.phase==='cast'?ay:by;g.save();g.lineCap='round';g.lineJoin='round';g.shadowBlur=8;g.shadowColor=e.color;g.globalAlpha=pulse*.8;
 if(e.phase==='cast'){if(gold){for(let i=0;i<6;i++){const a=i*TAU/6+p*.4;line(g,ax+Math.cos(a)*17,ay+Math.sin(a)*17,ax+Math.cos(a)*22,ay+Math.sin(a)*22,'#fff1c8',1.5);}}else if(rogue){for(let i=0;i<3;i++)line(g,ax-16-i*4,ay+10-i*8,ax+17-i*3,ay-9-i*4,e.color,1.3);}else{g.strokeStyle='#fff0cc';g.lineWidth=2;g.beginPath();g.arc(ax,ay,18+p*8,-2.5,-.1+p*.5);g.stroke();}}
 else if(e.phase==='travel'){
  if(e.style==='smoke'){const t=1-(1-p)*(1-p),xx=ax+(bx-ax)*t,yy=ay+(by-ay)*t-Math.sin(t*Math.PI)*30;ellipse(g,xx,yy,7,7,'#abb2ca');for(let i=0;i<5;i++)ellipse(g,xx-10-i*5,yy+Math.sin(i+p*9)*4,3+i,3+i*.5,e.color);}
  else if(rogue&&['dagger','arrow'].includes(e.style)){const t=1-(1-p)*(1-p),xx=ax+(bx-ax)*t,yy=ay+(by-ay)*t;arrow(g,xx,yy,angle,'#edf1fc',true);for(let i=1;i<4;i++)line(g,xx-Math.cos(angle)*(12+i*7),yy-Math.sin(angle)*(12+i*7)+i,xx-Math.cos(angle)*(24+i*7),yy-Math.sin(angle)*(24+i*7)+i,e.color,1);}
  else if(e.shape==='cone'&&rogue){for(let i=0;i<9;i++){const a=angle-e.angle/2+i*e.angle/8,rr=(e.range||1.8)*S*p;arrow(g,ax+Math.cos(a)*rr,e.a.y*S+Math.sin(a)*rr-18,a,'#dfe5ef',true);}}
  else if(!e.area&&!support&&MELEE.has(e.style)){g.translate(bx,by);g.rotate(angle);if(gold){line(g,-30*(1-p),-42*(1-p),8,8,'#fff3c8',6);star(g,8,8,8+12*p,'#ffda86');}else{g.strokeStyle=variant%2?'#f5e8d4':e.color;g.lineWidth=5;g.beginPath();g.ellipse(0,0,33,19,-.5,-2+p*.6,.9+p*.6);g.stroke();line(g,-26*(1-p),20,-4,-7,'#fff8e5',1.5);}}
  else if(gold&&!e.area&&!support){line(g,bx,by-100*p,bx,by,'#fff4cf',3);}
 }
 else if(e.phase==='impact'){
  g.globalAlpha=fade*.75;
  if(e.style==='smoke'){for(let i=0;i<12;i++){const a=i*2.399,rr=radius*Math.sqrt((i+.5)/12)*(.3+.7*p);ellipse(g,bx+Math.cos(a)*rr,e.b.y*S+Math.sin(a)*rr*.55-10,12+20*p,8+13*p,i%2?'#66637f':'#a09eb7');}}
  else if(e.skillId==='rogue-death-seal'){for(let i=0;i<7;i++){const a=i*TAU/7;shard(g,bx+Math.cos(a)*36*p,by+Math.sin(a)*36*p,10*fade+2,e.color,a);}ring(g,bx,by,14+38*p,'#bf9ee8',2);}
  else if(gold){if(e.skillId==='paladin-dragonquake'||e.skillId==='paladin-aftershock-hit'){for(let i=0;i<12;i++){const a=i*TAU/12,rr=radius*p;line(g,bx+Math.cos(a)*rr*.35,e.b.y*S+Math.sin(a)*rr*.35,bx+Math.cos(a)*rr,e.b.y*S+Math.sin(a)*rr,'#e6bf78',2);}}else if(e.area){ring(g,bx,e.b.y*S,radius*(.3+.7*p),'#fff0bd',3);for(let i=0;i<8;i++){const a=i*TAU/8,xx=bx+Math.cos(a)*radius*.75,yy=e.b.y*S+Math.sin(a)*radius*.75;line(g,xx,yy-35*fade,xx,yy,'#f6dd9e',1.5);}}else{shieldGlyph(g,bx,by-6,18+6*p,'#fff0bf');for(let i=0;i<5;i++)star(g,bx+Math.cos(i*2.4)*36*p,by+Math.sin(i*2.4)*30*p,3,'#ffe9aa');}}
  else if(e.area){const centerY=e.b.y*S;for(let i=0;i<12;i++){const a=i*TAU/12+p*.3,rr=radius*(.45+.55*p);g.strokeStyle=i%2?e.color:'#eee4d0';g.lineWidth=2;g.beginPath();g.arc(bx,centerY,rr,a,a+.13);g.stroke();}}
  else{for(let i=0;i<7;i++){const a=angle+(i-3)*.38,rr=12+30*p;line(g,bx+Math.cos(a)*rr*.4,by+Math.sin(a)*rr*.4,bx+Math.cos(a)*rr,by+Math.sin(a)*rr+(rogue?0:p*p*13),i%2?e.color:'#fff3df',1.6);}}
 }
 else if(e.phase==='transit'&&rogue){for(let i=0;i<4;i++){const t=clamp(p-i*.09);g.globalAlpha=pulse*(.28-i*.05);glyph(g,'mirage',ax+(bx-ax)*t,ay+(by-ay)*t,16,e.color,p);}}
 g.restore();
}

function casterFX(g,e,p,S){if(!e.casterFamily||e.passive||reduced())return;const ax=e.a.x*S,ay=e.a.y*S-34,bx=e.b.x*S,by=e.b.y*S-(e.ground?0:32),a=Math.atan2(by-ay,bx-ax),pulse=Math.sin(p*Math.PI),variant=e.variant||0,r=Math.max(20,(e.radius||1)*S),travel=e.phase==='travel',impact=e.phase==='impact';g.save();g.lineCap='round';g.lineJoin='round';g.shadowBlur=10;g.shadowColor=e.color;g.globalAlpha=.8*pulse;
 if(e.phase==='cast'){const color=e.casterFamily==='Ranger'?'#b9e9a1':e.casterFamily==='Warlock'?'#dbb5ff':'#d4edff';for(let i=0;i<5;i++){const t=i*TAU/5+p,rr=20+7*p;shard(g,ax+Math.cos(t)*rr,ay+Math.sin(t)*rr*.6,3,color,t);}if(e.casterFamily==='Wizard')sigil(g,ax,ay,23,e.color,p*.5);}
 else if(e.casterFamily==='Ranger'){
  if(travel&&e.style==='smoke'){const t=1-(1-p)**2,x=ax+(bx-ax)*t,y=ay+(by-ay)*t-Math.sin(p*Math.PI)*40;ellipse(g,x,y,7,8,'#b7b3a2');line(g,x,y-7,x+3,y-12,'#f5d686',2);for(let i=1;i<8;i++)ellipse(g,x-i*5,y+Math.sin(i+p*8)*4,2+i*.8,2+i*.6,'#a5b29b');}
  else if(travel&&['arrow','piercing','explosiveArrow'].includes(e.style)){const x=ax+(bx-ax)*p,y=ay+(by-ay)*p,c=e.waveIndex===1?'#ffffff':e.color;arrow(g,x,y,a,c);for(let i=1;i<5;i++){const t=clamp(p-i*.025),xx=ax+(bx-ax)*t,yy=ay+(by-ay)*t;line(g,xx-Math.cos(a)*20,yy-Math.sin(a)*20+(i%2?2:-2),xx,yy,c,1);}if(e.skillId==='ranger-sovereign'){ring(g,x,y,12,'#f5da94',2);star(g,x,y,7,'#fff7d7');}}
  if(impact&&e.style==='smoke'){for(let i=0;i<20;i++){const aa=i*2.399,rr=r*Math.sqrt((i+.5)/20)*(.25+.75*p);ellipse(g,bx+Math.cos(aa)*rr,e.b.y*S+Math.sin(aa)*rr*.6-10,10+23*p,7+15*p,i%2?'#83917d':'#b9c1ab');}}
  else if(impact&&e.style==='snare'){for(let i=0;i<9;i++){const aa=i*TAU/9;shard(g,bx+Math.cos(aa)*27*p,by+Math.sin(aa)*20*p,6,e.color,aa);}ring(g,bx,by,14+20*p,e.color,2);}
 }
 else if(e.casterFamily==='Warlock'){
  if(travel&&e.shape==='cone'){const angle=Math.atan2(e.b.y-e.a.y,e.b.x-e.a.x),length=e.range*S*p;for(let i=0;i<7;i++){const aa=angle-e.angle/2+e.angle*i/6,x=ax+Math.cos(aa)*length,y=e.a.y*S+Math.sin(aa)*length-28;glyph(g,'curse',x,y,10+(i%2)*3,'#d4a6f5',p);line(g,ax+Math.cos(aa)*length*.5,e.a.y*S+Math.sin(aa)*length*.5-28,x,y,'#ac84cf',2);}}
  else if(travel&&!e.area&&!SUPPORT.has(e.style)){const x=ax+(bx-ax)*p,y=ay+(by-ay)*p;for(let i=0;i<3;i++){const offset=Math.sin(p*18+i*TAU/3)*9;line(g,x-Math.cos(a)*30-Math.sin(a)*offset,y-Math.sin(a)*30+Math.cos(a)*offset,x,y,i%2?'#cdb9f4':e.color,1.8);}if(e.style==='scythe'){g.strokeStyle='#fff0ef';g.lineWidth=2;g.beginPath();g.arc(x,y,20,a-1.8,a+.8);g.stroke();}else glyph(g,'curse',x,y,9,e.color,p);}
  if(impact){if(e.area){sigil(g,bx,e.b.y*S,r*(.65+.35*p),e.color,p*.4);for(let i=0;i<8;i++){const aa=i*TAU/8;line(g,bx+Math.cos(aa)*r*.7,e.b.y*S+Math.sin(aa)*r*.7,bx+Math.cos(aa)*r*.7,e.b.y*S+Math.sin(aa)*r*.7-35*(1-p),e.color,2);}}else{for(let i=0;i<3;i++){const aa=i*TAU/3+p;glyph(g,'curse',bx+Math.cos(aa)*25*p,by+Math.sin(aa)*25*p,8,e.color,p);}ring(g,bx,by,8+25*p,'#e5b8ed',1.5);}}
 }
 else if(e.casterFamily==='Wizard'){
  if(travel&&e.style==='crystalVolley'){const a=Math.atan2(e.b.y-e.a.y,e.b.x-e.a.x),length=e.range*S,half=e.width*S*.44;for(let i=0;i<7;i++){const side=(i-3)/3*half,t=clamp(p+(i%3)*.035),x=ax+Math.cos(a)*length*t-Math.sin(a)*side,y=e.a.y*S+Math.sin(a)*length*t+Math.cos(a)*side-22;line(g,x-Math.cos(a)*22,y-Math.sin(a)*22,x,y,'#b0e7ff',1.5);shard(g,x,y,9+i%3*2,i%2?'#e8fbff':'#69bcf5',a+Math.PI/2);}}
  else if(travel&&e.skillId==='wizard-thundernova'){for(let i=0;i<4;i++){const x=bx+(i-1.5)*12;line(g,x,by-150,x+Math.sin(p*22+i)*9,by-55,e.color,2);line(g,x+Math.sin(p*22+i)*9,by-55,bx,by,'#eef1ff',2);}}
  else if(travel&&e.skillId==='wizard-goldbind'){for(let i=0;i<4;i++){const aa=i*TAU/4+p;glyph(g,'chain',bx+Math.cos(aa)*28*(1-p),by+Math.sin(aa)*28*(1-p),9,'#ffdf8b',p);}}
  if(impact){if(e.skillId==='wizard-goldbind'){sigil(g,bx,e.b.y*S,29,'#ffdf8b',p*.2);for(let i=0;i<5;i++){const aa=i*TAU/5;line(g,bx+Math.cos(aa)*24,by-40*p,bx+Math.cos(aa)*24,by+30,'#ffe6a5',2);}}else if(e.style==='frost'||e.style==='armor'){for(let i=0;i<8;i++){const aa=i*TAU/8;shard(g,bx+Math.cos(aa)*(17+23*p),by+Math.sin(aa)*(17+23*p),8*(1-p)+2,'#d1f4ff',aa);}}else if(e.style==='fireball'){for(let i=0;i<12;i++){const aa=i*2.399,rr=r*Math.sqrt((i+.5)/12)*p;shard(g,bx+Math.cos(aa)*rr,by+Math.sin(aa)*rr-25*p,8*(1-p)+2,i%2?'#ffd890':e.color,aa);}}}
 }
 g.restore();}

root.RemnantVFX={companionFields,CATALOG,STATUS,COLORS,describe,statusDef,duration,entry,render,pose,actor,ground,reduced};
})(globalThis);

;
/* game.js */
function startRemnantGame(){
'use strict';
const $=selector=>document.querySelector(selector);
const {CLASSES,STAT_SCHEMA,statsFor,coefficient,rawDamage,damageRange,mitigate,finalDamageRange,rollInt,hitChance,healingRange,targetAllowed,createTimedEffect,turnOrder,skillInfo,skillList,defaultLoadout,xpRequired,clampLevel,STATUS_LABELS,round2}=globalThis.RemnantRules;
const CP=globalThis.RemnantCompanions,Y=globalThis.RemnantPsychic,M=globalThis.RemnantMind;
const P=globalThis.RemnantProgression,R=globalThis.RemnantRules,C=globalThis.RemnantCombat,E=globalThis.RemnantEconomy,N=globalThis.RemnantNPCSkills,Q=globalThis.RemnantQuests,A=globalThis.RemnantArenas,V=globalThis.RemnantVFX;
const {DAMAGE_TYPES,damageTypeOf,damageAppearance,statusSucceeds,createCooldown,cooldownRemaining}=globalThis.RemnantRules;
// Older cached documents used the player dock inside the battlefield.
// Upgrade that markup before registering listeners for the current sidebar.
function prepareCombatPanel(){const panel=$('.command-panel'),layout=$('#battle-view .game-layout');if(!panel||!layout)return;const legacy=!panel.classList.contains('combat-player-panel');panel.classList.add('combat-player-panel');if(panel.parentElement!==layout)layout.append(panel);let effects=panel.querySelector('.hero-effects');if(!effects){effects=document.createElement('section');effects.className='hero-effects';effects.setAttribute('aria-label','Hiệu ứng đang áp dụng');const title=document.createElement('h3');title.textContent='HIỆU ỨNG';effects.append(title);panel.append(effects);}for(const id of ['hero-buffs','hero-debuffs']){const rail=$('#'+id);if(rail&&rail.parentElement!==effects)effects.append(rail);}if(!$('#hero-effects-empty')){const empty=document.createElement('p');empty.id='hero-effects-empty';empty.textContent='Chưa có hiệu ứng.';effects.append(empty);}const items=$('#battle-items'),skills=$('#skills');if(items&&skills&&items.parentElement!==skills.parentElement)skills.after(items);if(legacy){const link=$('link[rel="stylesheet"]');if(link)link.href='style.css?v=0.26.0';}}
prepareCombatPanel();
function prepareBattleLootUI(){if($('#result-loot'))return;$('#result .result-buttons').insertAdjacentHTML('beforebegin','<div id="result-loot" class="result-loot" aria-label="Chiến lợi phẩm thu được" hidden></div>');}
prepareBattleLootUI();
// Also upgrade the old level-picker document when it loads current mutable scripts.
function prepareTestServerUI(){
 const legacy=$('.creator-level-field');if(legacy)legacy.outerHTML='<div class="creator-server-field"><span>CHẾ ĐỘ CHƠI</span><button type="button" id="test-server-button" aria-haspopup="dialog" aria-controls="test-server-dialog">Server thử nghiệm ↗</button></div>';
 $('#character-level-options')?.remove();
 if(!$('#test-server-dialog'))document.body.insertAdjacentHTML('beforeend',`<div id="test-server-dialog" class="world-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="test-server-title" aria-describedby="test-server-description" hidden><form id="test-server-form" class="world-dialog" novalidate><span class="eyebrow">KHU VỰC THỬ NGHIỆM</span><h2 id="test-server-title">Server thử nghiệm</h2><p id="test-server-description">Thử cả sáu class và toàn bộ Đồng Hành cấp ${R.MAX_LEVEL} với 999,999,999 Relz, toàn bộ trang bị phù hợp và mọi kỹ năng đã học ở bậc tối đa. Tiến trình thử nghiệm được lưu riêng trên trình duyệt này.</p><label class="test-password-label" for="test-server-password">Mật khẩu truy cập</label><input id="test-server-password" type="password" autocomplete="off" spellcheck="false" required aria-describedby="test-server-error"><p id="test-server-error" role="alert" aria-live="polite"></p><div class="world-dialog-actions"><button id="cancel-test-server" type="button">Hủy</button><button id="unlock-test-server" type="submit" class="primary">Mở khóa</button></div></form></div>`);
 if(!$('#test-session-bar'))$('.topbar').insertAdjacentHTML('afterend',`<div id="test-session-bar" class="test-session-bar" hidden><span><b>SERVER THỬ NGHIỆM</b> · Cấp ${R.MAX_LEVEL} · Save riêng</span><div><button id="test-switch-class" type="button">Đổi class</button><button id="test-return-normal" type="button">Chế độ thường</button></div></div>`);
}
prepareTestServerUI();
const NORMAL_SAVE='remnant-character-v4',TEST_SAVE='remnant-test-characters-v1';
function purgeSavedEquipment(){
 for(const key of [NORMAL_SAVE,TEST_SAVE])try{
  const original=JSON.parse(localStorage.getItem(key));if(!original||typeof original!=='object'||Array.isArray(original))continue;
  let cleaned;if(key===NORMAL_SAVE)cleaned=P.pruneEquipment(original);else{cleaned=Object.fromEntries(Object.entries(original).map(([id,p])=>[id,P.pruneEquipment(p)]));if(Object.entries(original).every(([id,p])=>cleaned[id]===p))continue;}
  if(cleaned!==original)localStorage.setItem(key,JSON.stringify(cleaned));
 }catch{/* Invalid or unavailable local saves must not prevent opening the game. */}
}
purgeSavedEquipment();

// A local preview gate, not server authentication. Never persist the entered password.
const TEST_PASSWORD_HASH='542e6bf764176809c68b4856943886d64e25dd6f0d1e19ab1635de900de29cf9';
let testUnlocked=false,creatorTest=false,playingTest=false,passwordAttempt=0;
function testProfiles(){try{const data=JSON.parse(localStorage.getItem(TEST_SAVE));return data&&typeof data==='object'&&!Array.isArray(data)?data:{};}catch{return {};}}
function testProfile(classId,name,gender){const stored=testProfiles()[classId],saved=normalizeProfile(stored,{test:true});if(saved&&saved.classId===classId){if(R.clampLevel(stored.level)<R.MAX_LEVEL){saved.level=R.MAX_LEVEL;saved.xp=0;for(const item of P.inventoryFor(classId).filter(i=>i.classes.includes(classId)))saved.gearCounts[item.id]=Math.max(1,saved.gearCounts[item.id]||0);}return {...saved,gender};}return {version:10,name,classId,gender,level:R.MAX_LEVEL,xp:0,relz:999999999,ranks:{},equipment:{},inventoryVersion:1,gearCounts:Object.fromEntries(P.inventoryFor(classId).filter(item=>item.classes.includes(classId)).map(item=>[item.id,1])),loadout:[null,null,null,null]};}
function closeTestPassword(restore=true){passwordAttempt++;$('#test-server-dialog').hidden=true;$('#test-server-password').value='';$('#test-server-error').textContent='';$('#unlock-test-server').disabled=false;if(restore)$('#test-server-button').focus();}
function openTestPassword(){if(testUnlocked){creatorTest=!creatorTest;renderClassCards();return;}globalThis.RemnantUI.announcePopup('test-server-dialog');$('#test-server-dialog').hidden=false;$('#test-server-error').textContent='';$('#test-server-password').value='';$('#test-server-password').focus();}
async function unlockTestServer(event){event.preventDefault();if($('#unlock-test-server').disabled)return;const attempt=++passwordAttempt,value=$('#test-server-password').value;$('#unlock-test-server').disabled=true;$('#test-server-error').textContent='';try{const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value))),byte=>byte.toString(16).padStart(2,'0')).join('');if(attempt!==passwordAttempt)return;if(hash!==TEST_PASSWORD_HASH){$('#test-server-error').textContent='Mật khẩu chưa đúng. Vui lòng thử lại.';$('#test-server-password').value='';$('#test-server-password').focus();return;}testUnlocked=true;creatorTest=true;closeTestPassword(false);if(!normalizeName($('#character-name').value))$('#character-name').value='Nhân vật thử nghiệm';renderClassCards();$('#create-character').focus();}catch{if(attempt===passwordAttempt)$('#test-server-error').textContent='Không thể kiểm tra mật khẩu. Hãy mở game bằng HTTPS hoặc trình duyệt hỗ trợ bảo mật.';}finally{if(attempt===passwordAttempt)$('#unlock-test-server').disabled=false;}}
function returnToNormal(){if(busy){notify('Hãy chờ hành động hiện tại kết thúc.');return;}const saved=savedProfile();if(saved)enterGame(saved);else{showCreator();creatorTest=false;renderClassCards();}}
const canvas=$('#battle'),ctx=canvas.getContext('2d'),field=$('#field');
const W=1200,H=720,S=60,MW=20,MH=12,STEP=.25;
const UNIT_SPACING=.78;
let arena=A.get(A.DEFAULT),obstacles=arena.obstacles;
let mainHero=null,hero=null,enemies=[],allies=[],profile=null,skills=[],round=1,turn='hero',mode=null,selected=null,pending=null,hover=null,nav=null,busy=false,ended=false,started=false,confirmOpen=false,logEntries=[],effects=[],traps=[],zones=[],speed=1,epoch=0,cooldowns={},itemAbilities=[],toastTimer,pendingNewProfile=null,creationClass='Fighter',creationGender='male',currentOrder=[],turnIndex=0,cycleRunning=false;
let openingActive=false;
let psychicSource='self',psychicForce='push';
let battleLaunched=false,lastAdventure=null,activeView='character',effectPinned=false,effectAnchor=null,combatInfoQueued=false,arenaResizeQueued=false,encounterContext=null,exploration=null,commerce=null,questUI=null,questKills=new Set();
const companionUI=CP.createUI({profile:()=>profile,canEdit:()=>canEquip(),notify,changed(){saveProfile();if(!battleLaunched)init();menus.refresh();}});
const menus=globalThis.RemnantMenus.createMenus({profile:()=>profile,busy:()=>busy,canEdit:()=>canEquip(),notify,creator:showCreator,
  canNavigate(next){if(openingActive)return false;if(next==='exploration'&&encounterContext&&battleLaunched&&!ended){notify('Trận chiến đang diễn ra. Bấm Quay lại trận chiến để tiếp tục.');return false;}return true;},inventoryOpened(){exploration?.bag();commerce?.inventory();},questsOpened(){questUI?.render();},companionsOpened(){companionUI.render();},
  viewChanged(next){questUI?.close();globalThis.RemnantUI.closeModal($('#battle-report'));if(['battle','exploration'].includes(next))lastAdventure=next;activeView=next;exploration?.setVisible(next==='exploration');resetChoice();},enterBattle(){if(!battleLaunched){battleLaunched=true;currentOrder=R.rollInitiative(units());C.beginBattle(units(),currentOrder,combatContext);turnIndex=0;turn=currentOrder[0].id;runTurnCycle(epoch);}else renderUI();},
  changed(kind){saveProfile();if(kind==='class-change'){const cls=CLASSES[profile.classId];Object.assign(mainHero,{classId:profile.classId,role:cls.role,icon:cls.icon,buffs:{},statuses:{},shield:0,turnMoveBonus:0});mainHero.cooldowns={};if(hero===mainHero)cooldowns=mainHero.cooldowns;traps=[];zones=[];selected=null;}refreshHeroStats();buildSkills();resetChoice();}
});
commerce=E.createUI({profile:()=>profile,recallReason:travelBlockReason,recallStone:useRecallStone,openCompanions:()=>menus.show('companions'),openEquipment:id=>menus.openEquipment(id),changed(){saveProfile();buildSkills();resetChoice();menus.refresh();}});
questUI=Q.createUI({profile:()=>profile,notify,changed(){saveProfile();menus.refresh();},reward(rewards){for(const reward of rewards){if(reward.type==='relz')profile.relz=Math.min(E.MAX_RELZ,profile.relz+reward.amount);else if(reward.type==='item')profile.consumables[reward.id]=Math.min(1e9,(profile.consumables[reward.id]||0)+reward.amount);else if(reward.type==='companionToken')E.awardStarterToken(profile);else if(reward.type==='scroll')E.addScrolls(profile,reward.id,reward.amount);else if(reward.type==='gear')profile.gearCounts[reward.id]=Math.min(1e9,(profile.gearCounts[reward.id]||0)+reward.amount);}gainXP(rewards.filter(r=>r.type==='xp').reduce((n,r)=>n+r.amount,0));refreshHeroStats();buildSkills();menus.refresh();}});
exploration=globalThis.RemnantExplorer.create({profile:()=>profile,travelReason:travelBlockReason,stats:()=>P.characterStats(profile),save:saveProfile,notify,inventory:()=>menus.show('inventory'),quest:(id,options)=>questUI.open(id,options),shop:(host,mode,back,exit,vendor)=>commerce.shop(host,mode,back,exit,vendor),tombExchange:(host,back,exit)=>commerce.tombExchange(host,back,exit),crafting:(host,back,exit,vendor)=>commerce.crafting(host,back,exit,vendor),training:(host,back,trainer)=>companionUI.training(host,back,trainer),disassembly:(host,back,exit,vendor)=>commerce.disassembly(host,back,exit,vendor),inventoryChanged(){if(activeView==='inventory'){exploration.bag();commerce.inventory();}},fight:launchEncounter});
function travelBlockReason(){return !profile?'Chưa có nhân vật.':openingActive?'Hãy hoàn thành phần mở đầu.':busy||battleLaunched&&!ended?'Chỉ dùng ngoài chiến đấu.':'';}
function useRecallStone(){const reason=travelBlockReason();if(reason){notify(reason);return false;}if(!exploration.recall())return false;if(battleLaunched){encounterContext=null;battleLaunched=false;epoch++;init();}menus.show('exploration');menus.refresh();return true;}
function launchEncounter(encounter){
 if(busy||battleLaunched&&!ended&&encounterContext||!profile)return;
 const world=globalThis.RemnantWorld,zone=exploration.zone,group=zone?.encounters.find(e=>e.id===encounter.id);
 if(!group||zone.id!==encounter.zoneId||!world.zoneAccess(profile,zone.id).allowed||!world.encounterAvailable(exploration.state,zone.id,group))return;
 encounterContext={...world.encounterForLevel(zone,group,profile.level),tomb:!!zone.tomb,zoneId:zone.id,zoneName:zone.name,arenaId:group.members[0]?.type===world.TOMB_BOSS?A.TOMB_SANCTUM:A.chooseForZone(zone.id)};
 battleLaunched=false;init();menus.show('battle');
}
function restartBattle(){if(!profile)return;if(encounterContext?.miniboss&&!globalThis.RemnantWorld.encounterAvailable(exploration.state,encounterContext.zoneId,encounterContext)){returnExploration();notify('Miniboss đang hồi sinh.');return;}init();notify('Đã bắt đầu lại giao tranh.');}
function leaveBattle(){if(!profile)return;epoch++;busy=false;cycleRunning=false;encounterContext=null;battleLaunched=false;init();menus.show('exploration');menus.refresh();notify('Đã rời chiến đấu. Không nhận phần thưởng.');}
function returnExploration(){if(!encounterContext||!ended||busy)return;encounterContext=null;battleLaunched=false;epoch++;init();menus.show('exploration');menus.refresh();}
function refreshHeroStats(){if(!mainHero||!profile)return;const stats=P.characterStats(profile),unit=mainHero,hp=unit.hp,mana=unit.mana,move=unit.move;Object.assign(unit,stats,{baseStats:{...stats},equipmentItems:P.equippedItems(profile),passives:{...stats.passiveFlags},maxhp:stats.health,maxMana:stats.energy,hp:battleLaunched?Math.min(hp,stats.health):stats.health,mana:battleLaunched?Math.min(mana,stats.energy):stats.energy,baseMove:stats.speed,maxMove:stats.speed,move:battleLaunched?Math.min(move,stats.speed):stats.speed});if(!battleLaunched)currentOrder=turnOrder(units());}
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
let unitHoverId=null;
const units=()=>mainHero?[mainHero,...allies,...enemies]:[],living=()=>enemies.filter(unit=>unit.hp>0);
const battleTotals=new Map();
function totalsFor(id){
 if(!battleTotals.has(id))battleTotals.set(id,{dealt:0,taken:0,healed:0});
 return battleTotals.get(id);
}
function recordBattleStats(type,{source,target,amount,absorbed,healer}){
 if(type==='damage'){
  const damage=amount+absorbed;
  totalsFor(target.id).taken+=damage;
  if(source?.id)totalsFor(source.id).dealt+=damage;
 }else if(type==='heal'||type==='revive')totalsFor((healer||source||target).id).healed+=amount;
}
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms/speed));
const escapeHTML=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
function notify(text){$('#toast').textContent=text;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2800);}
function log(text,important=false){logEntries.unshift({text,important,round});logEntries=logEntries.slice(0,40);$('#log').innerHTML=logEntries.map(entry=>`<div class="log-entry ${entry.important?'important':''}"><time>VÒNG ${String(entry.round).padStart(2,'0')}</time>${escapeHTML(entry.text)}</div>`).join('');}
function resourceIcon(type,available=true,tooltip=true){if(!['action','bonus'].includes(type))return '';const label=type==='action'?'Action':'Bonus Action';return `<span class="resource-icon ${type==='action'?'action-circle':'bonus-diamond'} ${available?'':'is-spent'}" role="img" aria-label="${label}" ${tooltip?`data-tooltip="${label}" data-tooltip-heading="Tài nguyên hành động"`:""}></span>`;}
function validName(value){return /^[\p{L}\p{N}][\p{L}\p{N}\p{M} _'-]{1,23}$/u.test(value);}
function normalizeName(value){return String(value||'').normalize('NFC').trim().replace(/\s+/g,' ');}
function normalizeProfile(value,{test=false}={}){if(!value||!Object.hasOwn(CLASSES,value.classId))return null;const name=normalizeName(value.name);if(!validName(name))return null;const {testServer,...stored}=value;return P.normalizeProgress({...stored,...(test?{testServer:true}:{}),name,xp:Math.max(0,Math.floor(Number(value.xp)||0))});}
function savedProfile(){try{return normalizeProfile(JSON.parse(localStorage.getItem(NORMAL_SAVE)));}catch{return null;}}
function hasSavedGame(){try{return localStorage.getItem(NORMAL_SAVE)!==null;}catch{return false;}}
function closeNewGamePrompt(restore=true){$('#new-game-confirm').hidden=true;pendingNewProfile=null;if(restore&&!$('#character-screen').hidden)$('#create-character').focus();}
function requestNewGame(next){if(!hasSavedGame())return enterGame(next);pendingNewProfile=next;const old=savedProfile();$('#new-game-description').textContent=old?`Bản lưu hiện tại: ${old.name} · ${old.classId} · Lv.${old.level}.`:'Đã có một bản lưu trên thiết bị này.';globalThis.RemnantUI.announcePopup('new-game-confirm');$('#new-game-confirm').hidden=false;$('#keep-saved-game').focus();}
function saveProfile(){try{if(profile)Q.normalize(profile);if(playingTest){const profiles=testProfiles();profiles[profile.classId]=profile;localStorage.setItem(TEST_SAVE,JSON.stringify(profiles));}else localStorage.setItem(NORMAL_SAVE,JSON.stringify(profile));}catch{/* Private/offline browsers can still play without persistent storage. */}}
function healthBarColor(hp,maxhp){const ratio=maxhp>0?hp/maxhp:0;return ratio>=.75?'#22c55e':ratio>=.5?'#86efac':ratio>=.25?'#f59e0b':'#ef4444';}
const energyDisplay=value=>Math.max(0,Math.floor(value||0));
function pretty(value){return Number(value.toFixed(2)).toString();}
function statMarkup(stats,cls,compact=false){
  const visible=compact?R.CREATION_STATS.map(key=>STAT_SCHEMA.find(([id])=>id===key)):STAT_SCHEMA;
  return `<div class="class-stat-grid ${compact?'compact-stats':'full-stats'}">${visible.map(([key,label,help])=>`<div data-tooltip="${help}" data-tooltip-heading="${label}" tabindex="0" data-tooltip-static><small>${label}</small><b>${P.formatStat(key,stats[key])}</b><span>${cls.growth[key]?`+${cls.growth[key]} / cấp`:key==='speed'?'Cố định theo class':key==='critDamage'?'Tổng khi chí mạng':key==='accuracy'||key==='evasion'?'Điểm đối kháng':'Chỉ số cơ bản'}</span></div>`).join('')}</div>`;
}
const creatorTreePreview=globalThis.RemnantMenus.createCreatorPreview();
function renderClassCards(){
  if(!$('#gender-choice'))$('.creator-selection .creator-heading').insertAdjacentHTML('beforebegin','<div id="gender-choice" class="creator-gender" role="group" aria-label="Giới tính nhân vật"><span>GIỚI TÍNH</span><button type="button" data-gender="male">Nam</button><button type="button" data-gender="female">Nữ</button></div>');
  document.querySelectorAll('[data-gender]').forEach(button=>{button.setAttribute('aria-pressed',String(button.dataset.gender===creationGender));button.classList.toggle('selected',button.dataset.gender===creationGender);button.onclick=()=>{creationGender=button.dataset.gender;renderClassCards();};});
  $('#test-server-button').textContent=creatorTest?'← Chế độ thường':'Server thử nghiệm ↗';
  $('#create-character').textContent=creatorTest?'Vào server thử nghiệm →':'Bắt đầu hành trình →';
  $('#continue-character').hidden=creatorTest||!savedProfile();
  $('.local-save-note').textContent=creatorTest?`Nhân vật và Đồng Hành cấp ${R.MAX_LEVEL} · 999,999,999 Relz khi tạo · Đầy đủ trang bị mọi cấp và độ hiếm. Mỗi class lưu riêng; không thay đổi save thường.`:'Nhân vật và tiến trình được lưu trên thiết bị này. Hành trình thường bắt đầu ở cấp 1.';
  $('#class-grid').innerHTML=Object.entries(CLASSES).map(([id,cls])=>`<button type="button" class="class-card ${creationClass===id?'selected':''}" data-class="${id}" aria-pressed="${creationClass===id}"><span class="class-emblem" style="--class-color:${cls.color}">${(globalThis.RemnantActors?.portraitHTML({classId:id,gender:creationGender})||cls.icon)}</span><strong>${id}</strong><small>${cls.role}</small></button>`).join('');
  $('#class-grid').querySelectorAll('[data-class]').forEach(button=>button.addEventListener('click',()=>{creationClass=button.dataset.class;renderClassCards();}));
  const cls=CLASSES[creationClass],level=creatorTest?R.MAX_LEVEL:1,stats=statsFor(creationClass,level);
  $('#class-preview').innerHTML=`<div class="creator-portrait-preview">${globalThis.RemnantActors?.portraitHTML({classId:creationClass,gender:creationGender})||cls.icon}</div><div class="eyebrow">${cls.role} · ${creationGender==='female'?'Nữ':'Nam'}</div><div class="creator-class-heading"><h2>${creationClass} <small>Lv.${level}</small></h2><button type="button" id="open-creator-tree" class="creator-tree-open" aria-haspopup="dialog" aria-controls="creator-skill-preview">Xem Cây Kỹ Năng</button></div><p>${cls.summary}</p>${statMarkup(stats,cls,true)}<div class="class-passive"><b>${creatorTest?R.MAX_LEVEL+' điểm kỹ năng để thử build':'1 điểm kỹ năng khi khởi đầu'}</b><p>${creatorTest?'Chọn học và gắn kỹ năng của class. Bản dựng đã thử sẽ được giữ khi đổi class.':'Chọn học một trong hai kỹ năng cấp 1. Các bị động chỉ có tác dụng sau khi học bằng điểm.'}</p></div><p class="class-weakness">${cls.weakness}</p><div class="branch-chips">${cls.branches.map(branch=>`<span>${branch}</span>`).join('')}</div><div class="starter-skills"><b>Có thể học ở cấp ${level}</b>${skillList(creationClass,level).filter(skill=>skill.level<=level).map(skill=>`<span>${skill.icon} ${skill.name}</span>`).join('')}</div>`;
  $('#open-creator-tree').onclick=event=>creatorTreePreview.open({classId:creationClass,gender:creationGender},event.currentTarget);
}
function showCreator(){if(busy){notify('Hãy chờ hành động hiện tại kết thúc.');return;}creatorTest=playingTest;$('#character-screen').hidden=false;$('#close-creator').hidden=!hero;$('#close-creator').textContent=battleLaunched?'Quay lại trận chiến':'Đóng';$('#character-error').textContent='';if(profile){creationClass=profile.classId;creationGender=profile.gender;$('#character-name').value=profile.name;}const saved=savedProfile();$('#continue-character').hidden=!saved;$('#continue-character').textContent=saved?`Tiếp tục ${saved.name} · ${saved.classId} Lv.${saved.level}`:'Tiếp tục nhân vật đã lưu';renderClassCards();}
const OPENING_PAGES=[
 ['Suốt hàng thế kỷ, chiến kỳ của Tebacia tung bay trên những vùng đất chưa từng biết đến thất bại hay khuất phục.','Đoàn quân của đế chế đã chinh phạt biết bao vương quốc. Những bức tường thành sừng sững trường tồn qua bao thế hệ. Thần dân của đế chế từng tin rằng Tebacia sẽ vĩnh viễn trường tồn, cho đến tận cùng của thời gian.'],
 ['Thế rồi… từ bên ngoài thế giới mà nhân loại từng biết đến, một thứ gì đó đã xuất hiện.'],
 ['Không một lời tuyên chiến. Không một vương quốc nào đứng sau chúng. Và cũng chẳng một sinh linh nào có thể lý giải chúng thực sự là gì.'],
 ['Những pháo đài lần lượt thất thủ. Những đạo quân biến mất không dấu vết. Những con đường từng kết nối đế chế, nay chỉ còn dẫn lối cho cái chết.'],
 ['Giờ đây, tất cả những gì còn sót lại… là Solgaard.','Và trước cổng thành ấy, những người lính cuối cùng của Tebacia đang chờ đợi một số phận không thể tránh khỏi.']
];
function prepareOpeningUI(){if($('#opening-scene'))return;$('#exploration-field').insertAdjacentHTML('beforeend','<section id="opening-scene" class="opening-scene" role="dialog" aria-modal="true" aria-labelledby="opening-title" hidden><div class="opening-copy"><span class="eyebrow" id="opening-title">REMNANT OF THE EMPIRE · KHỞI NGUYÊN</span><div id="opening-text" aria-live="polite"></div></div><footer class="opening-footer"><span id="opening-progress" aria-label="Tiến trình câu chuyện"></span><button type="button" id="opening-next">Tiếp tục →</button></footer></section>');}
function lockOpeningUI(locked){for(const selector of ['.app-navigation','.topbar','#test-session-bar','#battle-return-bar','.exploration-topline'])$(selector)?.toggleAttribute('inert',locked);document.body.classList.toggle('opening-active',locked);exploration.setStoryLocked(locked);}
function renderOpening(){const index=profile.opening.index;$('#opening-text').innerHTML=OPENING_PAGES[index].map(text=>`<p>${escapeHTML(text)}</p>`).join('');$('#opening-progress').textContent=`${String(index+1).padStart(2,'0')} / 05`;$('#opening-next').textContent=index===4?'TIẾP TỤC →':'Tiếp tục →';$('#opening-next').focus();}
function startOpening(){profile.world=globalThis.RemnantWorld.normalize(profile.world);profile.world.zoneId='solgaard';profile.world.positions.solgaard={x:52,y:20.3};profile.opening={completed:false,index:clamp(Math.floor(Number(profile.opening?.index)||0),0,4)};exploration.reset();menus.show('exploration');openingActive=true;lockOpeningUI(true);$('#opening-scene').hidden=false;renderOpening();saveProfile();}
function advanceOpening(){if(!openingActive)return;if(profile.opening.index<4){profile.opening.index++;renderOpening();saveProfile();return;}profile.opening.completed=true;openingActive=false;$('#opening-scene').hidden=true;lockOpeningUI(false);saveProfile();exploration.step(0);$('#exploration-field').focus();}
function enterGame(nextProfile,{test=false}={}){if(test&&!testUnlocked)return;const next=normalizeProfile(nextProfile,{test});if(!next)return;playingTest=test;creatorTest=test;profile=next;$('#test-session-bar').hidden=!test;closeNewGamePrompt(false);const refunded=profile.refundedSkills;delete profile.refundedSkills;saveProfile();if(refunded)notify('Cây kỹ năng đã đổi: điểm cũ đã được hoàn lại. Hãy học và gắn kỹ năng mới.');$('#character-screen').hidden=true;battleLaunched=false;lastAdventure=null;encounterContext=null;exploration.reset();companionUI.reset();init();menus.reset();if(!test&&profile.opening?.completed===false)startOpening();else menus.show('exploration');}
function buildSkills(){const basic=hero.companionId?hero.basic:R.basicAttack(profile.classId);hero.basic=basic;if(!hero.companionId){const active=P.learnedSkills(profile);hero.activeSkills=[0,1,2,3].map(i=>active.find(skill=>skill.id===profile.loadout[i])||null);}skills=[{id:'move',name:'Di chuyển',icon:'↗',type:'move',kind:'move'},basic,...hero.activeSkills].map((skill,index)=>skill?{...skill,key:String(index+1)}:null);itemAbilities=[0,1,2,3].map(i=>{const item=E.ability(profile,i);return item?{...item,key:['7','8','9','0'][i]}:null;});}
function placeUnits(){
 const occupied=[],displaced=[];
 // Preserve authored positions that already work before relocating any blocked unit.
 for(const unit of [mainHero,...enemies,...allies]){
  if(unit.hp<=0)continue;
  const valid=free(unit,null,false)&&occupied.every(other=>dist(unit,other)>=UNIT_SPACING);
  (valid?occupied:displaced).push(unit);
 }
 for(const unit of displaced){
  let closest=null,roomiest=null,closestDistance=Infinity,roomyDistance=Infinity;
  for(let y=.75;y<=MH-.55;y+=STEP)for(let x=.5;x<=MW-.45;x+=STEP){
   const point={x,y};
   if(!free(point,null,false)||occupied.some(other=>dist(point,other)<UNIT_SPACING))continue;
   const distance=dist(point,unit);
   if(distance<closestDistance){closest=point;closestDistance=distance;}
   if(distance<roomyDistance&&occupied.every(other=>dist(point,other)>=1.1)){roomiest=point;roomyDistance=distance;}
  }
  const spawn=roomiest||closest;
  if(!spawn)throw new Error(`Arena ${arena.id} has no open spawn for ${unit.id}`);
  Object.assign(unit,spawn);
  occupied.push(unit);
 }
}
function makeEnemy(member,index,count){
 const stats=globalThis.RemnantWorld.enemyStats(member,index,count),unit=C.makeActor(stats,{...stats,team:'enemy'});
 unit.kit=N.kit(unit);unit.basic=unit.kit[0];
 return unit;
}
function init(){
  if(!profile)return;epoch++;questKills=new Set();battleTotals.clear();globalThis.RemnantUI.closeModal($('#battle-report'));arena=A.get(encounterContext?.arenaId);obstacles=arena.obstacles;buildTerrain();$('#battle-view').dataset.arena=arena.id;const stats=P.characterStats(profile),cls=CLASSES[profile.classId];
  hero=C.makeActor(stats,{id:'hero',name:profile.name,classId:profile.classId,gender:profile.gender,role:cls.role,x:4.5,y:7.5,icon:cls.icon,team:'hero',equipmentItems:P.equippedItems(profile)});
  mainHero=hero;
  enemies=encounterContext?encounterContext.members.map((member,index)=>makeEnemy(member,index,encounterContext.members.length)):[{type:'bandit',level:hero.level},{type:'archer',level:hero.level},{type:'shaman',level:hero.level}].map((member,index)=>makeEnemy(member,index,3));
  allies=Q.companions(profile,encounterContext).map(id=>N.companion(id)).filter(Boolean);const party=CP.normalize(profile);if(party.activeId){const companion=CP.makeActor(profile,party.activeId);if(companion)allies.push(companion);}placeUnits();
  $('#battle-view .page-title h1').textContent=encounterContext?.name||'Tàn tích Thạch Lâm';$('#battle-view .page-title .eyebrow').textContent=encounterContext?.zoneName||'CHƯƠNG I / RỪNG TÀN TRO';$('#field .map-label').textContent=(encounterContext?.zoneName||'THẠCH LÂM')+' · '+arena.name+' · 20 × 12m';$('#return-exploration').hidden=!encounterContext;$('#return-exploration').disabled=true;$('#next-battle').textContent=encounterContext?'Tiếp tục thám hiểm →':'Trận tiếp theo →';$('#again').hidden=false;$('#restart').hidden=false;$('#character-menu').hidden=!!encounterContext;
  round=1;currentOrder=battleLaunched?R.rollInitiative(units()):turnOrder(units());turnIndex=0;cycleRunning=false;turn=currentOrder[0].id;unitHoverId=null;mode=null;selected=null;pending=null;hover=null;nav=null;busy=false;ended=false;started=false;confirmOpen=false;effects=[];$('#damage-numbers').replaceChildren();traps=[];zones=[];logEntries=[];cooldowns=hero.cooldowns;$('#result').hidden=true;$('#result-loot').replaceChildren();$('#result-loot').hidden=true;buildSkills();
  if(battleLaunched)C.beginBattle(units(),currentOrder,combatContext);
  log(`${hero.name} · ${hero.classId} cấp ${hero.level} tiến vào tàn tích.`,true);log(`Lượt của bạn: ${hero.baseMove} m di chuyển, 1 Action và 1 Bonus Action.`);renderUI();if(battleLaunched)runTurnCycle(epoch);
}
function skillBy(id){let skill=id==='fighter-combo'?globalThis.RemnantMartial.comboSkill(hero):[...skills,...itemAbilities].find(skill=>skill?.id===id);skill=globalThis.RemnantMartial.skillFor(hero,skill);return skill?.ownerId==='cynthia'?{...skill,sourceMode:psychicSource,forceMode:psychicForce}:skill;}
function canUse(skill){if(hero?.statuses.madness||hero?.statuses.fear)return false;if(!hero||hero.hp<=0||!skill||busy||ended||!battleLaunched||activeView!=='battle'||turn!==hero?.id||!$('#character-screen').hidden)return false;if((skill.id==='attack'||skill.comboAttack)&&hero.statuses.disarm)return false;if(hero.statuses.silence&&skill.activation!=='item'&&!['attack','move','fighter-combo'].includes(skill.id))return false;if(Y.reason(hero,skill,combatContext))return false;if(skill.comboAttack&&!hero.comboReady)return false;if(skill.id==='move')return hero.move>.04;if(skill.type==='action'&&!hero.action||skill.type==='bonus'&&!hero.bonus)return false;if(hero.mana<C.skillCost(hero,skill)||cooldownRemaining(cooldowns[skill.id],hero.turnCount)>0)return false;if(skill.hpCost&&hero.hp<=Math.max(1,Math.floor(hero.maxhp*skill.hpCost)))return false;if(skill.minHealthRatio&&hero.hp<hero.maxhp*skill.minHealthRatio)return false;if(skill.dash&&(hero.statuses.root||R.effectiveStat(hero,'speed')===0))return false;if(skill.activation==='item'&&(E.itemUseReason(profile,skill.itemId,hero.level)||skill.healing&&(hero.hp===hero.maxhp||hero.statuses.disease)||skill.manaRestore&&hero.mana===hero.maxMana))return false;return true;}
function reason(skill){if((skill.id==='attack'||skill.comboAttack)&&hero?.statuses.disarm)return 'Đang Giải Giới: không thể đánh thường.';if(hero?.statuses.fear)return 'Đang Hoảng Sợ: nhân vật tự chạy ra xa nguồn gây hiệu ứng.';if(hero?.statuses.stun||hero?.statuses.freeze||hero?.statuses.goldBind)return 'Đang '+(hero.statuses.freeze?'Đóng Băng':hero.statuses.goldBind?'Định Thân':'Choáng')+': không thể thao tác trong lượt này.';if(skill.type==='bonus'&&(hero?.statuses.paralysis||hero?.statuses.electricShock))return `Đang ${hero.statuses.electricShock?'Sốc Điện':'Tê Liệt'}: không thể sử dụng Bonus Action.`;if(hero?.statuses.silence&&skill.activation!=='item'&&!['attack','move','fighter-combo'].includes(skill.id))return 'Đang Câm Lặng: chỉ được đánh thường, di chuyển hoặc dùng vật phẩm.';if(!hero||busy||turn!==hero?.id)return 'Hãy chờ tới lượt của bạn.';if(Y.reason(hero,skill,combatContext))return Y.reason(hero,skill,combatContext);if(skill.id==='move')return 'Đã dùng hết quãng đường di chuyển.';const cd=cooldownRemaining(cooldowns[skill.id],hero.turnCount);if(cd>0)return `Kỹ năng hồi sau ${cd} lượt.`;if(skill.comboAttack&&!hero.comboReady)return 'Cần gây sát thương bằng Action trong lượt này.';if(skill.type==='action'&&!hero.action)return 'Bạn đã dùng Action trong lượt này.';if(skill.type==='bonus'&&!hero.bonus)return 'Bạn đã dùng Bonus Action trong lượt này.';if(hero.mana<C.skillCost(hero,skill))return `Thiếu ${pretty(C.skillCost(hero,skill)-hero.mana)} năng lượng.`;if(skill.hpCost&&hero.hp<=Math.max(1,Math.floor(hero.maxhp*skill.hpCost)))return 'Không đủ HP để chuyển hóa an toàn.';if(skill.minHealthRatio&&hero.hp<hero.maxhp*skill.minHealthRatio)return `Cần còn ít nhất ${skill.minHealthRatio*100}% Máu để sử dụng.`;if(skill.dash&&(hero.statuses.root||R.effectiveStat(hero,'speed')===0))return 'Không thể lướt khi đang bị ngăn di chuyển.';if(skill.activation==='item')return E.itemUseReason(profile,skill.itemId,hero.level)||(skill.healing?hero.statuses.disease?'Bệnh Tật ngăn hồi máu.':'Máu đang đầy.':'Năng lượng đang đầy.');return 'Không thể sử dụng lúc này.';}
function stageChoice(choice){const tolerance=10/Math.max(1,S*mapBounds().scale);const same=pending&&pending.kind===choice.kind&&((pending.target&&choice.target&&pending.target.id===choice.target.id)||dist(pending.point,choice.point)<=tolerance);if(same)confirmOpen=true;else{pending=choice;confirmOpen=false;}renderUI();}
function stageMultiTarget(skill,unit){const choice=targetPending(skill,unit);if(!choice.valid){notify(choice.error);return;}const targets=pending?.kind===skill.id?(pending.targets||[pending.target].filter(Boolean)):[];if(targets.includes(unit)){pending={...choice,targets};confirmOpen=true;}else if(targets.length>=skill.maxTargets){confirmOpen=true;notify('Đã chọn đủ mục tiêu. Dùng dấu × trong khung xác nhận để bỏ một mục tiêu.');}else{pending={...choice,targets:[...targets,unit]};confirmOpen=false;}renderUI();}
function selfChoice(skill){
 if(skill.kind==='buff')return targetPending(skill,hero);
 if(skill.psychicSever){
  const a=Y.usableAnchor(hero,4),error=Y.reason(hero,skill,combatContext);
  return {kind:skill.id,point:{x:a?.x??hero.x,y:a?.y??hero.y},valid:!error,error};
 }
 if(skill.psychicSwap){const a=Y.usableAnchor(hero,2.5);return {kind:skill.id,target:hero,point:a?{x:a.x,y:a.y}:{x:hero.x,y:hero.y},valid:!Y.swapReason(hero,combatContext),error:Y.swapReason(hero,combatContext)};}const targets=skill.radius?living().filter(unit=>dist(hero,unit)<=skill.radius):[];return {kind:skill.id,target:hero,point:{x:hero.x,y:hero.y},valid:!skill.radius||targets.length>0,error:'Không có địch trong vùng ảnh hưởng.'};}
function targetPending(skill,target){let error='';const origin=Y.sourcePoint(hero,skill),distance=dist(origin,target);if(skill.sourceMode==='anchor'&&skill.psychicOrigin&&!Y.usableAnchor(hero))error='Cần Tâm Kiếm trong 4 m.';else if(!targetAllowed(skill,hero,target,distance))error=skill.kind==='buff'?'Chỉ dùng lên bản thân hoặc đồng đội trong tầm.':`Mục tiêu ngoài tầm ${skill.range} m.`;else if(skill.teleportToTarget&&!landingNear(target))error='Không có chỗ trống để áp sát mục tiêu.';else if(target!==hero&&!skill.overWalls&&!lineOfSight(origin,target))error='Mục tiêu bị vật cản che khuất.';return {kind:skill.id,target,point:{x:target.x,y:target.y},flank:true,origin:{x:origin.x,y:origin.y},valid:!error,error};}
function dashChoice(skill,point){const distance=dist(hero,point),limit=Math.min(skill.range,distance);let landing={x:hero.x,y:hero.y};if(distance>.001)for(let i=1,steps=Math.ceil(limit/.05);i<=steps;i++){const d=limit*i/steps,p={x:hero.x+(point.x-hero.x)*d/distance,y:hero.y+(point.y-hero.y)*d/distance};if(!free(p,hero))break;landing=p;}return {kind:skill.id,point:landing,aim:{x:point.x-hero.x,y:point.y-hero.y},valid:dist(hero,landing)>.05,error:'Không có đường lướt trống theo hướng đã chọn.'};}
function areaChoice(skill,point,target){if(skill.grapple){const plan=C.grapplePlan(hero,point,{actors:units(),terrainFree:p=>free(p,hero,false),free:p=>free(p,hero)});if(!plan.target&&(hero.statuses.root||R.effectiveStat(hero,'speed')===0)){plan.valid=false;plan.error='Không thể lướt khi đang bị ngăn di chuyển.';}return {kind:skill.id,point:{...point},...plan,aim:{...point}};}if(skill.dash)return dashChoice(skill,point);let error='';if(skill.shape&&dist(hero,point)<.01)error='Chọn một hướng khác vị trí nhân vật.';else if(dist(hero,point)>skill.range)error=`Tâm vùng ngoài tầm ${skill.range} m.`;else if(skill.teleport&&!M.segmentAllowed(hero,hero,point,combatContext))error='Không thể vượt Giới Hạn Tâm Linh.';else if((skill.teleport||skill.summon)&&!free(point,hero))error='Cần một vị trí dịch chuyển trống.';else if(skill.kind==='trap'&&!free(point,hero))error='Hãy đặt bẫy trên đất trống.';else if(skill.kind==='trap'&&traps.some(trap=>dist(trap,point)<1))error='Vị trí quá gần một bẫy khác.';else if(!skill.overWalls&&!lineOfSight(hero,point))error='Không có đường nhìn tới tâm vùng.';return {kind:skill.id,point:{x:point.x,y:point.y},target,valid:!error,error};}
function setMode(id){if(mode!==id){psychicSource='self';psychicForce='push';}const skill=skillBy(id);if(!skill||!canUse(skill)){if(skill)notify(reason(skill));return;}if(mode===id&&pending){confirmOpen=true;renderUI();return;}mode=id;unitHoverId=null;if(id==='move')selected=null;pending=null;confirmOpen=false;nav=id==='move'?navigate(hero):null;if(skill.kind==='buff'&&!skill.canSelf){selected=null;}else if(skill.kind==='self'||skill.kind==='buff'){selected=null;pending=selfChoice(skill);confirmOpen=true;}else if(!skill.maxTargets&&selected&&selected.id!=='hero'&&selected.hp>0&&skill.kind!=='move'){pending=['area','trap','zone','dash'].includes(skill.kind)?areaChoice(skill,selected,selected):targetPending(skill,selected);}renderUI();}
function resetChoice(){unitHoverId=null;mode=null;pending=null;confirmOpen=false;hover=null;nav=null;renderUI();}
function canTargetHero(){const skill=skillBy(mode);return !!skill&&!busy&&!ended&&turn===hero?.id&&(skill.kind==='self'||skill.kind==='buff'&&skill.canSelf);}
function heroSelfTargeted(){return canTargetHero()&&pending?.target===hero;}
function selectUnit(unit){
  if(ended||mode==='move')return;
  if(isControlled(unit)&&unit.hp>0&&unit!==hero&&!mode){setControlled(unit);renderUI();return;}
  if(unit===hero){if(!canTargetHero())return;selected=null;const skill=skillBy(mode);pending=skill.kind==='buff'?targetPending(skill,hero):selfChoice(skill);confirmOpen=true;renderUI();return;}
  if(selected===unit&&!mode){selected=null;renderUI();return;}selected=unit;if(busy||turn!==hero?.id){renderUI();return;}
  const skill=skillBy(mode);
  if(skill?.kind==='buff'){stageChoice(targetPending(skill,unit));return;}
  if(skill?.maxTargets){stageMultiTarget(skill,unit);return;}
  if(skill&&['enemy','area','trap','zone','dash'].includes(skill.kind))stageChoice(skill.kind==='enemy'?targetPending(skill,unit):areaChoice(skill,unit,unit));
  else{confirmOpen=false;renderUI();}
}
function mapBounds(){const rect=canvas.getBoundingClientRect(),scale=Math.min(rect.width/W,rect.height/H);return {left:rect.left+(rect.width-W*scale)/2,top:rect.top+(rect.height-H*scale)/2,width:W*scale,height:H*scale,scale};}
function mapPoint(event){const rect=mapBounds();if(event.clientX<rect.left||event.clientX>rect.left+rect.width||event.clientY<rect.top||event.clientY>rect.top+rect.height)return null;return {x:(event.clientX-rect.left)/rect.width*MW,y:(event.clientY-rect.top)/rect.height*MH};}
function affectedChoice(skill,choice){
 if(skill.psychicSever)return R.affected({...skill,range:dist(hero,choice.point)},hero,choice.point,living());
 const source=skill.dash?{...hero,x:choice.point.x,y:choice.point.y}:hero,point=skill.dash?{x:source.x+(choice.aim?.x||0),y:source.y+(choice.aim?.y||0)}:choice.point;return skill.returningBlade?C.bladeTargets(source,skill,point,living(),combatContext):R.affected(skill,source,point,living());}
function previewDamage(skill,target){return C.previewAttack(hero,target,skill,combatContext);}
function context(){
 if(ended)return ['✧','Giao tranh kết thúc. Chọn Trận tiếp theo hoặc chơi lại.'];
 if(busy||turn!==hero?.id)return ['◷',`${units().find(u=>u.id===turn)?.name||'Địch'} đang hành động.`];
 if(!mode)return ['✧','Chọn Di chuyển hoặc kỹ năng trong bảng nhân vật. Bấm sprite hoặc ô thứ tự hành động để xem thông tin.'];
 const skill=skillBy(mode);if(pending){if(!pending.valid)return ['!',pending.error];if(skill.id==='move')return ['↗',`Đi ${pending.route.length.toFixed(1)} m · Còn ${(hero.move-pending.route.length).toFixed(1)} m.`];
 const targets=pending.targets|| (R.isArea(skill)?affectedChoice(skill,pending):pending.target&&pending.target!==hero?[pending.target]:[]);
 if(skill.rangerTwin){const preview=C.previewVolley(hero,targets,skill);return [skill.icon,`Hai mũi tên cùng đánh một mục tiêu · ${preview.min}–${preview.max} tổng sát thương nếu cả hai trúng · ${C.skillCost(hero,skill)} Năng lượng.`];}if(skill.projectiles||skill.strikes){const preview=C.previewVolley(hero,targets,skill);return [skill.icon,`${targets.length} mục tiêu · ${skill.projectiles||skill.strikes} ${skill.strikes?'nhát chém':'đao'} · ${preview.min}–${preview.max} tổng sát thương nếu cả hai trúng · ${C.skillCost(hero,skill)} Năng lượng. ${skill.strikes?'Hai nhát cùng đánh một mục tiêu.':targets.length===1?'Chọn thêm một địch để chia đao, hoặc bấm lại mục tiêu để dồn hai đao.':'Bấm lại một mục tiêu để xác nhận.'}`];}
 if(skill.areaHealing){const allies=C.areaHealingTargets(hero,skill,pending.point,combatContext);return [skill.icon,`${targets.length} kẻ địch · Hồi phục ${allies.length} đồng minh${allies.length?' · '+allies.map(a=>`${a.name}: ${(()=>{const n=C.areaHealingAmount(skill,a,hero);return typeof n==='number'?n:n.min+'–'+n.max;})()} Máu`).join(', '):''} · ${C.skillCost(hero,skill)} Năng lượng.`];}
 if(skill.areaShield){const allies=C.areaHealingTargets(hero,skill,pending.point,combatContext);return [skill.icon,`${targets.length} kẻ địch · Khi đánh trúng: tạo Khiên cho ${allies.length} đồng minh trong vùng · ${C.skillCost(hero,skill)} Năng lượng.`];}
 if(skill.psychicWire)return [skill.icon,'Giăng tơ giữa bản thân và Tâm Kiếm · Tồn tại 3 lượt · '+skill.cost+' Năng lượng.'];
 if(skill.psychicSwap)return [skill.icon,'Hoán vị với Tâm Kiếm · Nhận '+skill.shieldFlat+' Khiên Ảo trong 1 lượt.'];
 if(skill.psychicPincer&&Y.isPincer(hero,pending.target,combatContext))return [skill.icon,'KẸP KIẾM · Chắc chắn trúng · Bỏ qua 25% Giáp · '+skill.cost+' Năng lượng.'];
 if(damageTypeOf(skill)&&skill.kind!=='trap'){const ranges=targets.map(t=>previewDamage(skill,t));const damageLabel=skill.returningBlade?'tổng sát thương trước chí mạng nếu cả hai nhát trúng':'sát thương trước chí mạng';return [skill.icon,`${targets.length} mục tiêu${skill.radius?` · R: ${skill.radius} m`:skill.shape?` · ${skill.shape==='line'?'Đường thẳng':skill.shape==='semicircle'?'Hình bán nguyệt':'Hình nón'}`:''}${ranges.length?` · ${Math.min(...ranges.map(r=>r.min))}–${Math.max(...ranges.map(r=>r.max))} ${damageLabel}`:''} · ${C.skillCost(hero,skill)} năng lượng.`];}
 if(skill.summon)return [skill.icon,`Triệu hồi Quỷ Cẩu tại vị trí đã chọn · Tồn tại ${skill.summon.turns} lượt · ${skill.cost} Năng lượng.`];
 return [skill.icon,`${skill.activation==='item'?(skill.healing?`Hồi ${skill.healing.min}–${skill.healing.max} Máu.`:`Khôi phục ${skill.manaRestore.min}–${skill.manaRestore.max} Năng lượng.`):skillInfo(skill,hero,pending.target)} · ${C.skillCost(hero,skill)} năng lượng.`];}
 return [skill.icon,skill.kind==='move'?`Chọn điểm trống · Còn ${hero.move.toFixed(1)} m.`:['area','trap','zone','dash'].includes(skill.kind)?`Chọn vị trí hoặc hướng trong ${skill.dash?R.formatDashRange(skill.range):skill.range} m.`:`Chọn mục tiêu trong ${skill.range} m.`];
}
function skillDescription(skill){if(skill.id==='move')return `${pretty(hero.maxMove)} m / lượt`;if(skill.activation==='item')return `Còn ${profile.consumables[skill.itemId]}`;return `${C.skillCost(hero,skill)} NL · ${skill.kind==='buff'?`S/${skill.range} m`:skill.kind==='self'?'S':`${skill.range} m`}`;}
function resumeDestination(){if(battleLaunched&&!ended)return 'battle';if(lastAdventure==='exploration'&&exploration?.currentZone)return 'exploration';return battleLaunched?'battle':null;}
function renderHeroVitals(){$('#hero-hp').textContent=`${hero.hp} / ${hero.maxhp}${hero.shield?` +${hero.shield}`:''}`;$('#hero-hp-fill').style.width=hero.hp/hero.maxhp*100+'%';$('#hero-hp-fill').style.background=healthBarColor(hero.hp,hero.maxhp);$('#hero-mp').textContent=`${energyDisplay(hero.mana)} / ${energyDisplay(hero.maxMana)}`;$('#hero-mp-fill').style.width=clamp(hero.mana/hero.maxMana*100,0,100)+'%';$('#mana-meter').setAttribute('aria-valuenow',String(energyDisplay(hero.mana)));$('#mana-meter').setAttribute('aria-valuemax',String(energyDisplay(hero.maxMana)));}
function renderUI(){if(!hero)return;C.syncCompanionPassives(combatContext);const resume=resumeDestination();$('#battle-return-bar').hidden=!resume||activeView===resume;$('#battle-return-status').textContent=resume==='exploration'?`Thám hiểm ${exploration.zone.name} · Vị trí hiện tại được giữ`:ended?'Trận chiến đã kết thúc · Có thể quay lại xem kết quả':'Trận chiến đang diễn ra · Tiến trình vẫn được giữ';$('#resume-battle').textContent=resume==='exploration'?'← Quay lại thám hiểm':'← Quay lại trận chiến';globalThis.RemnantUI.hideTooltip($('.arena-portrait'));$('#round').textContent=String(round).padStart(2,'0');$('#phase').textContent=ended?'Kết thúc':busy||turn!==hero?.id?'Đang hành động…':'Lượt của bạn';$('#hero-name').textContent=hero.name;$('#hero-name').dataset.combatName=combatNameKind(hero);$('#hero-class-label').textContent=`${hero.classId} · Lv.${hero.level}`;$('#hero-level-badge').textContent=hero.level;$('#portrait-icon').innerHTML=(globalThis.RemnantActors?.html(hero)||hero.icon);$('#hero-xp').textContent=hero.companionId?`${hero.level} · ${CP.state(profile,hero.companionId).xp} XP`:profile.level>=R.MAX_LEVEL?`Cấp ${R.MAX_LEVEL} · Đã đạt giới hạn`:`Lv.${profile.level} · ${profile.xp} / ${xpRequired(profile.level)} XP`;
  $('#turns').innerHTML=currentOrder.map((unit,index)=>`<button type="button" class="turn-token ${unit.id===turn?'current':''} ${unit.hp<=0?'dead':''}" data-team="${unit.team}" aria-label="Chọn ${escapeHTML(unit.name)}" aria-pressed="${selected===unit||unit===hero&&heroSelfTargeted()}" ${mode==='move'?'disabled':''} data-initiative-unit="${unit.id}" data-initiative-roll="${unit.initiative?.roll??''}" data-initiative-total="${unit.initiative?.total??''}" data-tooltip="${escapeHTML(unit.name)} · ${unit.role} · ${unit.initiative?`D20 ${unit.initiative.roll} + Nhanh nhẹn ${unit.initiative.agility} = ${unit.initiative.total}`:`Nhanh nhẹn ${Math.floor(unit.agility)} · Roll khi bắt đầu trận`}" data-tooltip-heading="Thứ tự hành động" tabindex="0"><span class="token-icon">${(globalThis.RemnantActors?.html(unit)||unit.icon)}</span><span><b data-combat-name="${combatNameKind(unit)}">${escapeHTML(unit.name)}</b><small>${unit.id==='hero'?mainHero.classId:unit.team==='hero'?`Lv.${unit.level} · ĐỒNG MINH`:`${index+1} · ĐỊCH`} · ${unit.initiative?`Tổng ${unit.initiative.total}`:`NN ${Math.floor(unit.agility)}`}</small></span></button>`).join('');renderHeroVitals();$('#action-state').innerHTML=`${resourceIcon('action',hero.action)} Action ${hero.action?'1/1':'0/1'}`;$('#bonus-state').innerHTML=`${resourceIcon('bonus',hero.bonus)} Bonus ${hero.bonus?'1/1':'0/1'}`;$('#move-state').innerHTML=`<b>↗</b> ${hero.move.toFixed(1)} / ${pretty(hero.maxMove)} m`;$('#action-state').className=hero.action?'':'spent';$('#bonus-state').className=hero.bonus?'':'spent';
  renderPartyTabs();renderPsychicControls();renderMartialControls();$('#battle-items').hidden=false;
  $('#skills').innerHTML=skills.map((skill,index)=>skillCard(skill,index)).join('');
  $('#battle-items').innerHTML=itemAbilities.map((skill,index)=>skill?skillCard(skill,index,true):`<span class="battle-item-empty" tabindex="0" data-tooltip="Gắn thuốc vào ô ${index+1} trong Túi đồ." data-tooltip-heading="Ô vật phẩm ${index+1}">+<small>${index+1}</small></span>`).join('');
  document.querySelectorAll('#skills [data-id],#battle-items [data-id]').forEach(button=>button.onclick=()=>setMode(button.dataset.id));$('#end-turn').disabled=busy||ended||!battleLaunched||activeView!=='battle'||turn!==hero?.id;const [icon,detail]=context();$('#context-symbol').textContent=icon;$('#context-text').textContent=pending&&!confirmOpen?`${detail} Bấm lại vị trí hoặc mục tiêu để mở ✓ / ✕.`:detail;$('#map-hint').textContent=busy||turn!==hero?.id?'Nhân vật đang thực hiện lượt…':pending&&!confirmOpen?'Đã chọn · Bấm lại để mở ✓ / ✕':mode?skillBy(mode).name:'Dùng các nút hành động trong bảng nhân vật';$('#map-hint').hidden=ended;const killed=enemies.filter(unit=>unit.hp<=0).length;$('#kill-count').textContent=`${killed} / ${enemies.length}`;$('#kill-fill').style.width=killed/enemies.length*100+'%';renderTarget();renderHeroEffects();renderUnitButtons();renderHeroCombatStats();renderActionPopover();scheduleArenaFit();
}
function scheduleArenaFit(){if(arenaResizeQueued)return;arenaResizeQueued=true;requestAnimationFrame(()=>{arenaResizeQueued=false;if(activeView!=='battle'||$('#battle-view').hidden)return;const main=$('#battle-view'),context=main.querySelector('.context-bar'),note=main.querySelector('.bottom-note'),footer=context.getBoundingClientRect().height+note.getBoundingClientRect().height+(parseFloat(getComputedStyle(note).marginTop)||0),available=innerHeight-field.getBoundingClientRect().top-footer-(parseFloat(getComputedStyle(main).paddingBottom)||0)-12,height=Math.floor(Math.max(0,Math.min(available,innerHeight-(innerWidth<=720?354:294))));const panel=$('.combat-player-panel'),sideHeight=Math.floor(Math.max(0,innerHeight-panel.getBoundingClientRect().top-(parseFloat(getComputedStyle(main).paddingBottom)||0)-12));panel.style.setProperty('--combat-side-height',sideHeight+'px');if(field.style.getPropertyValue('--arena-height')!==height+'px')field.style.setProperty('--arena-height',height+'px');renderUnitButtons();if(confirmOpen)renderActionPopover();});}
function statusText(unit){return [...Object.entries(unit.statuses||{}),...Object.entries(unit.buffs||{})].map(([type,status])=>`${STATUS_LABELS[type]||type} ${status.turns} (${status.sourceName||status.sourceId})`).join(' · ');}
function skillTooltip(skill,unit){skill=globalThis.RemnantMartial.skillFor(unit,skill);return skill.activation==='item'?E.itemHTML(skill.itemId):skill.id==='move'?`<p>Di chuyển tối đa ${pretty(hero.maxMove)} m trong lượt; không tiêu hao Action.</p>`:R.skillMetaHTML({...skill,cost:C.skillCost(unit,skill)})+R.skillBodyHTML(skill,unit);}
function skillCard(skill,index,item=false){if(!skill)return `<span class="skill-slot" tabindex="0" data-tooltip="Học và gắn kỹ năng ở menu Kỹ năng." data-tooltip-heading="Ô kỹ năng"><button class="skill empty-skill" disabled><span class="key">${index+1}</span><span class="skill-icon">+</span></button></span>`;const cd=cooldownRemaining(cooldowns[skill.id],hero.turnCount),available=canUse(skill),tip=`data-tooltip="${escapeHTML(skill.name)}" data-tooltip-heading="${escapeHTML(skill.name)}" data-tooltip-html="${escapeHTML(skillTooltip(skill,hero))}" data-tooltip-note="${escapeHTML(available?'':reason(skill))}"`;return `<span class="skill-slot ${item?'item-slot':''}" tabindex="0" ${tip}><button class="skill ${mode===skill.id?'selected':''}" data-id="${skill.id}" data-cooldown="${cd}" aria-label="${escapeHTML(skill.name)}" ${available?'':'disabled'} ${tip}><span class="key">${skill.key}</span><span class="skill-resource">${resourceIcon(skill.type,true,false)}</span><span class="skill-icon">${R.skillIconHTML(skill)}</span>${cd?`<span class="cooldown-badge">${cd}</span>`:''}${item?`<span class="item-count">${profile.consumables[skill.itemId]}</span>`:''}</button></span>`;}
function syncHTML(node,html){if(node.innerHTML!==html)node.innerHTML=html;}
function combatStatsHTML(unit,{includeSpeed=true}={}){return (unit.companionId?CP.statSchema(unit.companionId):[...STAT_SCHEMA,...R.EXTRA_STATS]).filter(([key])=>includeSpeed||key!=='speed').map(([key,label])=>{const value=R.effectiveStat(unit,key),formatted=P.RATE_KEYS.has(key)||key==='energy'||key==='internalEnergy'?P.formatStat(key,value):`${Math.max(0,Math.floor(value))}${key==='speed'?' m':''}`;return `<div class="target-stat-row" data-combat-stat="${key}"><span>${label}</span><b>${formatted}</b></div>`;}).join('');}
function renderHeroCombatStats(){const portrait=$('.arena-portrait');portrait.dataset.tooltipHeading=`${hero.name} · ${hero.classId} · Lv.${hero.level}`;portrait.dataset.tooltipHtml=combatStatsHTML(hero,{includeSpeed:false});globalThis.RemnantUI.refreshTooltip(portrait);}
function targetHitInfo(unit){
 const chosen=skillBy(mode),skill=chosen&&(R.damageTypeOf(chosen)||chosen.casterField||chosen.aura||chosen.zoneStatus||chosen.mindField)?chosen:skillBy('attack'),effect=skill.aura||skill.zoneStatus;
 let chance=hitChance(hero,unit);
 if(!R.damageTypeOf(skill)&&(skill.mindField||effect&&!R.effectRequiresHit(effect)))chance=effect?Math.max(0,Math.min(100,effect.chance??100))/100:1;
 else if(Y.previewSkill(hero,unit,skill,combatContext).guaranteedHit)chance=1;
 return {skill,percent:Number.isFinite(chance)?Math.floor(Math.max(0,Math.min(1,chance))*100+1e-9):0};
}
function renderTarget(){const panel=$('#target-panel'),unit=selected!==hero&&(selected?.hp>0||skillBy(mode)?.revive&&selected?.team===hero?.team)?selected:null;panel.hidden=!unit;if(!unit){if(panel.childNodes.length)panel.replaceChildren();delete panel.dataset.targetId;return;}
 if(panel.dataset.targetId!==unit.id){panel.dataset.targetId=unit.id;panel.innerHTML=`<div class="target-top"><span class="target-icon" tabindex="0" data-tooltip="Chỉ số hiện tại"></span><div><h3></h3><small></small></div><button class="target-close" aria-label="Bỏ chọn mục tiêu">×</button></div><div class="target-health"><div><span>Máu</span><span data-target-hp></span></div><div class="meter hp"><i></i></div></div><div class="target-health"><div><span>Năng lượng</span><span data-target-mana></span></div><div class="meter mana"><i></i></div></div><div class="target-resource"></div><div class="target-hit-chance"><div><span>Tỉ lệ đánh trúng</span><b data-target-hit-chance></b></div><small data-target-hit-skill></small></div><div class="target-effect-groups"></div><div class="target-kit"></div>`;panel.querySelector('.target-close').onclick=()=>{selected=null;renderUI();};}
 const hit=panel.querySelector('.target-hit-chance');hit.hidden=unit.team===hero.team;if(!hit.hidden){const info=targetHitInfo(unit);hit.querySelector('[data-target-hit-chance]').textContent=info.percent+'%';hit.querySelector('[data-target-hit-skill]').textContent=info.skill.name;}
 const icon=panel.querySelector('.target-icon');icon.innerHTML=(globalThis.RemnantActors?.html(unit)||unit.icon);icon.dataset.tooltipHeading=unit.name;icon.dataset.tooltipHtml=combatStatsHTML(unit);globalThis.RemnantUI.refreshTooltip(icon);const name=panel.querySelector('h3');name.textContent=unit.name;name.dataset.combatName=combatNameKind(unit);panel.querySelector('.target-top small').textContent=`${unit.role} · Lv.${unit.level}`;panel.querySelector('[data-target-hp]').textContent=`${unit.hp} / ${unit.maxhp}${unit.shield?` +${unit.shield}`:''}`;panel.querySelector('.meter.hp i').style.width=unit.hp/unit.maxhp*100+'%';panel.querySelector('.meter.hp i').style.background=healthBarColor(unit.hp,unit.maxhp);panel.querySelector('[data-target-mana]').textContent=`${energyDisplay(unit.mana)} / ${energyDisplay(unit.maxMana)}`;panel.querySelector('.meter.mana i').style.width=unit.mana/unit.maxMana*100+'%';syncHTML(panel.querySelector('.target-resource'),resourceIcon('action',unit.action)+resourceIcon('bonus',unit.bonus));renderEffectGroups(panel.querySelector('.target-effect-groups'),unit,['positive','negative']);syncHTML(panel.querySelector('.target-kit'),Array.from({length:4},(_,i)=>targetSkillCard(unit.kit?.[i],unit)).join(''));
}

function effectForDisplay(type,effect,unit){return {...effect,type:effect.type||type,...(type==='shield'?{amount:unit.shield||0}:{}),...(type==='thunderArmor'?{reflectAmount:effect.scale*R.effectiveStat(unit,'innerPower')}: {}),...(type==='iceArmor'?{reflectAmount:effect.scale*R.effectiveStat(unit,'innerPower')}: {}),...(type==='sativaCurse'?{retaliationAmount:effect.retaliationPower*R.effectiveStat(units().find(a=>a.id===effect.sourceId)||effect.sourceOffense||{},'innerPower')}: {})};}
function targetSkillCard(skill,unit){
 if(!skill)return '<span class="target-skill">·</span>';
 const cd=cooldownRemaining((unit===hero?cooldowns:unit.cooldowns)?.[skill.id],unit.turnCount);
 return `<span class="target-skill" tabindex="0" data-skill-id="${skill.id}" data-cooldown="${cd}" data-tooltip="${escapeHTML(skill.name)}" data-tooltip-heading="${escapeHTML(skill.name)}" data-tooltip-html="${escapeHTML(skillTooltip(skill,unit))}"><span class="target-skill-icon">${R.skillIconHTML(skill)}</span>${skill.activation==='passive'?'':`<span class="skill-resource">${resourceIcon(skill.type,true,false)}</span>`}${cd?`<span class="cooldown-badge" aria-label="Còn ${cd} lượt hồi chiêu">${cd}</span>`:''}</span>`;
}
function renderEffectGroups(host,unit,kinds){const entries=globalThis.RemnantEffects.visibleStates(unit).filter(e=>kinds.includes(e.polarity));for(const kind of kinds){const list=entries.filter(e=>e.polarity===kind);let section=host.querySelector(`[data-effect-polarity="${kind}"]`);if(!list.length){section?.remove();continue;}if(!section){section=document.createElement('section');section.className='target-effects';section.dataset.effectPolarity=kind;section.innerHTML=`<small>${kind==='positive'?'Có lợi':'Bất lợi'}</small><div class="effect-tags"></div>`;kind==='positive'?host.prepend(section):host.append(section);}const tags=section.querySelector('.effect-tags');for(const button of tags.querySelectorAll('[data-effect]'))if(!list.some(e=>e.type===button.dataset.effect&&e.group===button.dataset.effectGroup))button.remove();for(const entry of list){let button=[...tags.children].find(b=>b.dataset.effect===entry.type&&b.dataset.effectGroup===entry.group);if(!button){button=document.createElement('button');button.type='button';button.innerHTML='<span class="effect-name"></span><span class="effect-turns"></span>';tags.append(button);}button.className='effect-tag effect-'+kind;button.dataset.effect=entry.type;button.dataset.effectGroup=entry.group;button.dataset.effectUnit=unit.id;button.setAttribute('aria-describedby','effect-bubble');button.querySelector('.effect-name').textContent=entry.name;const count=button.querySelector('.effect-turns');count.textContent=entry.effect.displayCount??(entry.permanent?entry.stacks:entry.turns);count.setAttribute('aria-label',entry.effect.durationLabel|| (entry.permanent?`${entry.stacks} lớp, đến hết trận`:`Còn ${entry.turns} lượt`));}}
 let empty=host.querySelector('.target-tip');if(!entries.length&&kinds.length===2){if(!empty){empty=document.createElement('p');empty.className='target-tip';empty.textContent='Không có hiệu ứng đang tác động.';host.append(empty);}}else empty?.remove();return entries.length;}
function renderHeroEffects(){for(const [id,kind]of [['hero-buffs','positive'],['hero-debuffs','negative']]){const rail=$('#'+id);rail.hidden=!renderEffectGroups(rail,hero,[kind]);if(rail.hidden&&rail.childNodes.length)rail.replaceChildren();}$('#hero-effects-empty').hidden=!$('#hero-buffs').hidden||!$('#hero-debuffs').hidden;refreshEffectBubble();}
function hideEffectBubble(){effectPinned=false;effectAnchor=null;$('#effect-bubble').hidden=true;}
function showEffectBubble(button,pin=false,refresh=false){const unit=units().find(u=>u.id===button.dataset.effectUnit),entry=globalThis.RemnantEffects.visibleStates(unit).find(e=>e.type===button.dataset.effect&&e.group===button.dataset.effectGroup);if(!entry)return hideEffectBubble();if(!refresh)globalThis.RemnantUI.announcePopup('effect-bubble');const effect=entry.effect,info=P.effectDetails(entry.type,effect,unit),bubble=$('#effect-bubble');effectPinned=pin;effectAnchor={unit:unit.id,type:entry.type,group:entry.group};bubble.className=`effect-bubble effect-${entry.polarity}`;const html=`<strong>${escapeHTML(info.name)}</strong><p>${escapeHTML(info.description)}</p><p class="effect-values">${escapeHTML(globalThis.RemnantEffects.details(effectForDisplay(entry.type,effect,unit)))}</p><div>${entry.effect.durationLabel?escapeHTML(entry.effect.durationLabel):entry.permanent?`<b>${entry.stacks} lớp</b> · Đến hết trận`:`Còn <b>${entry.turns} lượt</b>`} · Nguồn: ${escapeHTML(info.source)}</div>`;syncHTML(bubble,html);bubble.hidden=false;const rect=button.getBoundingClientRect(),width=Math.min(310,innerWidth-24);bubble.style.width=width+'px';const height=bubble.offsetHeight||170;bubble.style.left=Math.max(12,Math.min(rect.left,innerWidth-width-12))+'px';bubble.style.top=Math.max(12,Math.min(rect.top-height-10,innerHeight-height-12))+'px';}
function refreshEffectBubble(){if(activeView!=='battle'||!$('#character-screen').hidden)return hideEffectBubble();if(!effectAnchor)return;const button=[...$('#battle-view').querySelectorAll('[data-effect]')].find(b=>b.dataset.effectUnit===effectAnchor.unit&&b.dataset.effect===effectAnchor.type&&b.dataset.effectGroup===effectAnchor.group);if(!button)return hideEffectBubble();showEffectBubble(button,effectPinned,true);}
function scheduleCombatInfo(){if(combatInfoQueued)return;combatInfoQueued=true;const token=epoch;queueMicrotask(()=>{combatInfoQueued=false;if(token!==epoch||!hero)return;renderHeroVitals();renderTarget();renderHeroEffects();renderUnitButtons();renderHeroCombatStats();});}

function renderUnitButtons(){const holder=$('#unit-buttons'),rect=mapBounds(),bounds=field.getBoundingClientRect(),alive=units().filter(unit=>unit.hp>0||skillBy(mode)?.revive&&unit.team===hero.team&&!unit.summonerId);holder.querySelectorAll('[data-unit]').forEach(button=>{if(!alive.some(unit=>unit.id===button.dataset.unit))button.remove();});for(const unit of alive){let button=holder.querySelector(`[data-unit="${unit.id}"]`);if(!button){button=document.createElement('button');button.type='button';button.className='unit-button';button.dataset.unit=unit.id;const name=document.createElement('span');name.className='unit-name';button.append(name);holder.append(button);}const name=button.querySelector('.unit-name');name.dataset.combatName=combatNameKind(unit);name.textContent=`${unit.name}${unit.hp<=0?' · Đã hạ gục':''}${globalThis.RemnantEffects.visibleStates(unit).length?' •':''}`;Object.assign(button.style,{left:`${rect.left-bounds.left+unit.x/MW*rect.width}px`,top:`${rect.top-bounds.top+unit.y/MH*rect.height+10*rect.scale}px`,width:`${Math.max(52,64*rect.scale)}px`,height:`${Math.max(68,(80*(globalThis.RemnantActors?.heightFor(unit)||1)+44)*rect.scale)}px`,zIndex:String(Math.round(unit.y*10))});button.classList.toggle('is-revivable',unit.hp<=0);button.disabled=mode==='move'||unit===hero&&!canTargetHero();button.classList.toggle('is-self-target',unit===hero&&heroSelfTargeted());button.classList.toggle('is-selected',unit===hero?heroSelfTargeted():(selected===unit||!!pending?.targets?.includes(unit)));button.classList.toggle('is-hero',unit.team===hero.team);button.setAttribute('aria-pressed',String(unit===hero?heroSelfTargeted():(selected===unit||!!pending?.targets?.includes(unit))));button.setAttribute('aria-label',`${unit.name}, ${unit.hp} trên ${unit.maxhp} HP`);if(unit===hero){delete button.dataset.tooltip;delete button.dataset.tooltipHeading;continue;}button.dataset.tooltip=`${unit.hp}/${unit.maxhp} Máu${statusText(unit)?` · ${statusText(unit)}`:''}`;button.dataset.tooltipHeading=unit.name;}placeUnitNames();}
function placeUnitNames(){const occupied=[],rect=mapBounds(),bounds=field.getBoundingClientRect();for(const unit of units().filter(u=>u.hp>0).sort((a,b)=>a.y-b.y||a.x-b.x)){const button=$('#unit-buttons [data-unit="'+unit.id+'"]');if(!button)continue;const label=button.querySelector('.unit-name'),width=Math.min(160,Math.max(24,unit.name.length*5.7)),x=rect.left-bounds.left+unit.x/MW*rect.width-width/2,base=rect.top-bounds.top+unit.y/MH*rect.height+10*rect.scale-parseFloat(button.style.height);let lift=0;while(lift<70&&occupied.some(r=>x<r.x+r.w+4&&x+width+4>r.x&&base-lift<r.y+14&&base-lift+14>r.y))lift+=15;label.style.top=-lift+'px';occupied.push({x,y:base-lift,w:width});}}
function trackMovingNames(){const rect=mapBounds(),bounds=field.getBoundingClientRect();let moved=false;for(const unit of units())if(unit.walk||unit.fxLeapHeight){const button=$('#unit-buttons [data-unit="'+unit.id+'"]');if(button){button.style.left=rect.left-bounds.left+unit.x/MW*rect.width+'px';button.style.top=rect.top-bounds.top+unit.y/MH*rect.height+10*rect.scale+'px';moved=true;}}if(moved)placeUnitNames();}
function grappleReturnPoint(unit,skill){
 const point=unit.brunoHookStart;
 if(!point||point.turn!==unit.turnCount||dist(unit,point)<.05||dist(unit,point)>skill.grappleReturn+1e-9||R.effectiveStat(unit,'speed')===0)return null;
 return lineFree(unit,point,unit)?point:null;
}
function renderActionPopover(){const popover=$('#action-popover'),open=!!pending&&confirmOpen&&!busy&&!ended&&turn===hero?.id;popover.hidden=!open;$('#confirm').hidden=!open;$('#cancel').hidden=!open;if(!open)return;globalThis.RemnantUI.announcePopup('action-popover');const skill=skillBy(pending.kind),rect=mapBounds(),bounds=field.getBoundingClientRect();$('#confirm').disabled=!pending.valid;$('#popover-title').textContent=skill.name;$('#popover-resource').innerHTML=resourceIcon(skill.type);if(pending.targets){$('#popover-target').innerHTML=pending.targets.map(t=>`<button class="volley-pick" data-remove-pick="${escapeHTML(t.id)}" aria-label="Bỏ ${escapeHTML(t.name)}">${combatNameHTML(t)} <span aria-hidden="true">×</span></button>`).join('');}else if(pending.target)$('#popover-target').innerHTML=combatNameHTML(pending.target);else $('#popover-target').textContent=`${pending.point.x.toFixed(1)} m · ${pending.point.y.toFixed(1)} m`;$('#popover-detail').textContent=!pending.valid?pending.error:context()[1];let flank=$('#bruno-flank-choice');if(skill.flank){if(!flank){flank=document.createElement('button');flank.id='bruno-flank-choice';flank.type='button';$('#popover-detail').after(flank);}const landing=C.flankLanding(hero,pending.target,{actors:units(),free:p=>free(p,hero),terrainFree:p=>free(p,hero,false)});flank.textContent=landing?`${pending.flank!==false?'✓ Lướt':'Đứng yên'} · Điểm đáp ${landing.x.toFixed(1)}, ${landing.y.toFixed(1)}`:'Không có điểm đáp · Chém tại chỗ';flank.disabled=!landing;flank.onclick=()=>{pending.flank=pending.flank===false;renderActionPopover();};}else flank?.remove();
 let retreat=$('#bruno-return-choice');
 if(skill.grappleReturn&&hero.brunoHookStart?.turn===hero.turnCount){
  if(!retreat){retreat=document.createElement('button');retreat.id='bruno-return-choice';retreat.type='button';$('#popover-detail').after(retreat);}
  const point=grappleReturnPoint(hero,skill);
  retreat.textContent=point?(pending.retreat!==false?'✓ Giật dây về điểm bắn':'Đứng lại sau khi chém'):'Điểm bắn ngoài tầm hoặc bị chặn';
  retreat.disabled=!point;
  retreat.setAttribute('aria-pressed',String(!!point&&pending.retreat!==false));
  retreat.onclick=()=>{pending.retreat=pending.retreat===false;renderActionPopover();};
 }else retreat?.remove();
 popover.classList.toggle('invalid',!pending.valid);const width=popover.offsetWidth||224,height=popover.offsetHeight||132,anchorX=rect.left-bounds.left+pending.point.x/MW*rect.width,anchorY=rect.top-bounds.top+pending.point.y/MH*rect.height-(pending.target?Math.max(76,120*rect.scale):12),left=clamp(anchorX,width/2+8,bounds.width-width/2-8);let top=anchorY-height,below=false;if(top<8){top=rect.top-bounds.top+pending.point.y/MH*rect.height+20;below=true;}popover.style.left=`${left}px`;popover.style.top=`${clamp(top,8,Math.max(8,bounds.height-height-8))}px`;popover.style.setProperty('--arrow-x',`${clamp(anchorX-left+width/2,16,width-16)}px`);popover.dataset.placement=below?'below':'above';}
const combatContext={actors:()=>units(),moveAllowed:(unit,from,to)=>M.segmentAllowed(unit,from,to,combatContext),lineClear:(a,b)=>lineOfSight(a,b),terrainFree:p=>free(p,hero,false),log:text=>log(text),emit(type,data){recordBattleStats(type,data);scheduleCombatInfo();const unit=data.target;if(type==='damage'){if(unit.team==='enemy'&&unit.hp===0&&encounterContext?.zoneId&&!encounterContext.tomb&&!questKills.has(unit.id)){questKills.add(unit.id);const beforeItems=new Map(Q.questItems(profile).map(i=>[i.id,i.amount]));if(Q.recordKill(profile,encounterContext.zoneId,unit.foeType)){saveProfile();const gained=Q.questItems(profile).find(i=>i.amount>(beforeItems.get(i.id)||0));if(gained)notify(`+1 ${gained.name} · ${gained.amount} / ${gained.required}`);else if(unit.foeType==='alpha'&&Q.state(profile,'forest-vargan').status==='ready')notify('Đã tiêu diệt Sói Vương Vargan. Trở về Mickey để nhận thưởng.');else if(unit.foeType==='krokk'&&Q.state(profile,'rear-krokk').status==='ready')notify('Đã tiêu diệt Cá Sấu Chúa Krokk. Trở về Ivan để nhận thưởng.');else if(Q.state(profile,'irrawaThreat').status==='ready')notify('Đã hoàn thành Hiểm họa rừng Irrawa. Trở về Tu sĩ Von Schwarzer để nhận thưởng.');}}unit.hit=performance.now();if(data.absorbed)floating(unit,`◇ ${data.absorbed}`,'#a6e2da');if(data.amount)floatingDamage(unit,data.amount,data.type,data.critical);if(data.effect)pushFX({...V.statusDef(data.effect,data.source),status:true},data.source||unit,unit);if(data.critical)pushFX({style:'stab',color:'#ffb86b',radius:0,area:false,ground:false},unit,unit);}if(type==='cooldownReset'){floating(unit,'HỒI CHIÊU','#a2e8ff');pushFX(V.statusDef('tidalForce',unit),unit,unit);}if(type==='revive'){floating(unit,`HỒI SINH +${data.amount}`,'#a8f0e6');pushFX(V.statusDef('lifeFlow',unit),data.source||unit,unit);}if(type==='heal'){floating(unit,`+${data.amount}`,data.kind==='drain'||data.kind==='lifesteal'?'#e5a0b4':'#c1e69e',{healAmount:data.amount});if(data.source&&['drain','lifesteal','soulBind'].includes(data.kind)){for(const source of data.sources||[data.source])pushFX({style:'drain',color:data.kind==='soulBind'?'#69d9aa':V.COLORS.blood,area:false,ground:false},source,unit,'siphon');}else pushFX(V.statusDef('regen',unit),data.source||unit,unit);}if(type==='shield'){floating(unit,`+${data.amount} khiên`,'#a6e2da');pushFX(V.statusDef('shield',unit),unit,unit);}if(type==='energy'&&unit.hp>0)pushFX({style:'energy',color:V.COLORS.energy,area:false,ground:false},unit,unit);if(type==='effect')pushFX({...V.statusDef(data.effect.type,unit),status:true},data.source||unit,unit);if(type==='miss'){floating(unit,'NÉ','#c9e8bc');unit.fxDodge=performance.now();}if(type==='psychicSwap'){pushFX({style:'mirage',color:'#c5a5ff',area:false,ground:false},data.from,data.to,'travel');renderUnitButtons();}if(type==='psychicTrip'){pushFX({style:'chain',color:'#c5a5ff',area:false,ground:false},data.wire.a,unit);}if(type==='psychicGuard'){pushFX(V.statusDef('psychicSword',unit),unit,unit);}if(type==='casterPulse'){pushFX(V.describe(data.skill,data.source),data.source,unit);}if(type==='buffSteal'){pushFX(V.statusDef('soulReap',unit),unit,data.source,'siphon');}if(type==='martialBurst'){pushFX(V.describe({id:data.skillId,radius:data.radius,kind:data.radius?'area':'enemy'},data.source),data.source||unit,unit);}if(type==='companionSkillFX'){
 const def=V.describe(data.skill,data.source);
 pushFX({...def,area:false,ground:false,shape:null},data.source,unit,data.phase);
 if(data.skill.id==='samaira-commanded-pounce'){
  data.source.fxFacing=unit.x<data.source.x?-1:1;
  data.source.fxCast={style:def.style,start:performance.now(),release:0,flight:V.duration(def,'travel')/speed,duration:V.duration(def,'travel')/speed,point:{x:unit.x,y:unit.y}};
 }
}if(type==='counter'){const def=V.describe(data.skill||data.source.basic,data.source);data.source.fxFacing=unit.x<data.source.x?-1:1;data.source.fxRear=unit.y<data.source.y;data.source.fxCast={style:def.style,start:performance.now(),release:0,flight:V.duration(def,'travel')/speed,duration:V.duration(def,'travel')/speed,point:{x:unit.x,y:unit.y}};pushFX(def,data.source,unit,'travel');log(`${data.source.name} phản công ${unit.name}.`);}}};
function healUnit(unit,amount){return C.heal(unit,amount,combatContext);}
function healHero(amount){return healUnit(hero,amount);}
function floatingDamage(unit,amount,type,critical){
  const rect=mapBounds(),bounds=field.getBoundingClientRect(),appearance=damageAppearance(type,critical),node=document.createElement('span'),holder=$('#damage-numbers');
  const lane=holder.querySelectorAll(`[data-damage-unit="${unit.id}"]`).length;
  node.className=`damage-number damage-${type}${critical?' damage-critical':''}`;node.dataset.damageType=type;node.dataset.critical=String(critical);node.dataset.damageUnit=unit.id;
  node.textContent=String(amount);node.setAttribute('aria-label',`${unit.name} nhận ${amount} sát thương ${DAMAGE_TYPES[type].label}${critical?' chí mạng':''}`);
  Object.assign(node.style,{left:`${rect.left-bounds.left+unit.x/MW*rect.width+(lane%2?16:0)}px`,top:`${rect.top-bounds.top+unit.y/MH*rect.height-45*rect.scale-lane*19}px`,color:appearance.color,fontWeight:String(appearance.weight),fontSize:`${Math.max(critical?21:17,(critical?29:24)*rect.scale)}px`,animationDuration:`${1100/speed}ms`});
  holder.append(node);setTimeout(()=>node.remove(),1100/speed);
}
function landingNear(target,source=hero,maxDistance=Infinity){const candidates=[];for(let i=0;i<24;i++){const a=i*Math.PI/12,p={x:target.x+Math.cos(a),y:target.y+Math.sin(a)};if(free(p,source)&&M.segmentAllowed(source,source,p,combatContext)&&dist(source,p)<=maxDistance)candidates.push(p);}return candidates.sort((a,b)=>dist(source,a)-dist(source,b))[0]||null;}
function checkZones(unit,from={x:unit.x,y:unit.y}){globalThis.RemnantCaster.touch(unit,from,combatContext);if(unit.team==='hero'||unit.hp<=0)return;for(const zone of zones)if(!zone.visited.has(unit.id)&&crossingFraction(from,unit,zone)!==null){zone.visited.add(unit.id);C.applyEffect(units().find(a=>a.id===zone.sourceId)||mainHero,unit,zone.skill.zoneStatus,combatContext);}}
async function resolveKnockbacks(source,token){for(const target of units()){if(!target.pendingKnockback)continue;const raw=target.pendingKnockback;delete target.pendingKnockback;if(target.hp<=0)continue;const spec=typeof raw==='number'?{distance:raw,sourceId:source.id,origin:source}:raw,owner=units().find(a=>a.id===spec.sourceId)||source,plan=(spec.pull?C.pullPath:C.knockbackPath)(spec.origin||owner,target,spec.pull?(spec.fixedDistance?Math.max(.78,dist(spec.origin||owner,target)-spec.fixedDistance):spec.meleeRange):spec.distance,{actors:units(),terrainFree:p=>free(p,target,false)});if(dist(plan.point,plan.from)>.001){await animateMove(target,[plan.from,plan.point],token,true);if(spec.fixedDistance)target.lastBrunoPull={sourceId:owner.id,turn:owner.turnCount};}if(token!==epoch)return;C.knockbackCollision(owner,target,plan.blocker,spec.collision,combatContext);}}
function crossingFraction(from,to,trap){
  const dx=to.x-from.x,dy=to.y-from.y,fx=from.x-trap.x,fy=from.y-trap.y;
  const c=fx*fx+fy*fy-trap.radius*trap.radius;if(c<=0)return 0;
  const a=dx*dx+dy*dy;if(a<1e-10)return null;
  const b=2*(fx*dx+fy*dy),discriminant=b*b-4*a*c;if(discriminant<0)return null;
  const t=(-b-Math.sqrt(discriminant))/(2*a);return t>=0&&t<=1?t:null;
}
function triggerTraps(unit,from={x:unit.x,y:unit.y}){
  if(unit.team===hero.team||unit.hp<=0)return false;
  const to={x:unit.x,y:unit.y};
  const crossings=traps.map(trap=>({trap,t:crossingFraction(from,to,trap)})).filter(item=>item.t!==null).sort((a,b)=>a.t-b.t);
  for(const {trap,t} of crossings){
    traps=traps.filter(item=>item!==trap);const owner=units().find(a=>a.id===trap.sourceId)||mainHero,result=C.attack(owner,unit,trap.skill,combatContext);if(result.hit)pushFX(V.describe(trap.skill,hero),trap,trap);
    log(`${unit.name} kích hoạt ${trap.skill.name}: ${result.hit?`${result.damage} sát thương`:'địch đã né được'}.`,true);
    if(unit.hp<=0||unit.statuses.root||unit.statuses.entangle||unit.statuses.freeze){unit.x=from.x+(to.x-from.x)*t;unit.y=from.y+(to.y-from.y)*t;return true;}
  }
  return false;
}
async function animateMove(unit,path,token,forced=false){for(let index=1;index<path.length;index++){if(unit.hp<=0||!forced&&(unit.statuses.root||unit.statuses.entangle||unit.statuses.freeze||unit.statuses.stun||unit.statuses.goldBind))break;const from={x:unit.x,y:unit.y},to=path[index],distance=dist(from,to);if(distance<.005)continue;const duration=distance*165/speed,start=performance.now();let stopped=false;await new Promise(resolve=>{function tick(now){if(token!==epoch)return resolve();const previous={x:unit.x,y:unit.y};const progress=Math.min(1,(now-start)/duration);const desired={x:from.x+(to.x-from.x)*progress,y:from.y+(to.y-from.y)*progress},clipped=M.clip(unit,previous,desired,combatContext);unit.x=clipped.x;unit.y=clipped.y;const fieldStopped=dist(clipped,desired)>.0001;M.sync(combatContext);unit.fxRear=to.y-from.y<-.02;unit.fxFacing=to.x-from.x<-.01?-1:to.x-from.x>.01?1:unit.fxFacing||1;unit.fxStride=(unit.fxStride||0)+dist(previous,unit)/2.2;unit.walk=unit.fxStride||.001;checkZones(unit,previous);
 const blocked=fieldStopped||unit.hp<=0||unit.statuses.goldBind||unit.statuses.stun||unit.statuses.freeze||Y.triggerWires(unit,previous,combatContext)||triggerTraps(unit,previous);
 if(forced)CP.forcedStep(unit,previous,combatContext);
 if(blocked||unit.hp<=0){stopped=true;return resolve();}if(progress<1)requestAnimationFrame(tick);else resolve();}requestAnimationFrame(tick);});if(token!==epoch||stopped)break;}unit.walk=0;renderUnitButtons();}
function pushFX(def,from,to,phase='impact'){const e=V.entry(def,from,to,phase,performance.now(),speed);effects.push(e);if(effects.length>180)effects=effects.slice(-180);return e;}
async function playSkill(source,skill,point,token,bladeCast=null){if(token!==epoch)return false;source.fxRanged=!!skill.dualAttack&&dist(source,point)>1.5;const def=V.describe(skill,source),start=performance.now();source.fxRear=point.y-source.y<-.02;source.fxFacing=point.x-source.x<-.01?-1:point.x-source.x>.01?1:source.fxFacing||1;source.fxCast={style:def.style,start,release:V.duration(def,'cast')/speed,flight:V.duration(def,'travel')/speed,duration:(V.duration(def,'cast')+V.duration(def,'travel')+160)/speed,point:{x:point.x,y:point.y}};pushFX(def,skill.castOrigin||source,point,'cast');await delay(V.duration(def,'cast'));if(token!==epoch)return false;if(bladeCast?.count&&!skill.returningBlade){for(let i=0;i<bladeCast.count;i++){pushFX({...def,...(skill.rangerTwin&&i===1?{color:'#ffffff'}:{}),waveIndex:i},skill.castOrigin||source,point,'travel');await delay(V.duration(def,'travel')/(bladeCast.count===4?2:1));if(token!==epoch)return false;bladeCast.strike();}return token===epoch;}if(skill.projectilePoints){for(const [index,target]of skill.projectilePoints.entries()){if(index)await delay(90);if(token!==epoch)return false;pushFX({...def,waveIndex:index},skill.castOrigin||source,target,'travel');}}else pushFX(def,skill.castOrigin||source,point,'travel');if(skill.psychicPincer&&Y.isPincer(source,point,combatContext))pushFX({...def,style:'cleave'},Y.anchor(source),point,'travel');if(bladeCast){await delay(V.duration(def,'travel')/2);if(token!==epoch)return false;bladeCast.strike();await delay(V.duration(def,'travel')/2);if(token!==epoch)return false;bladeCast.strike();}else await delay(V.duration(def,'travel'));return token===epoch;}
async function playTransit(source,skill,destination,token){source.fxFacing=destination.x<source.x?-1:1;source.fxRear=destination.y<source.y;const def=V.describe(skill,source);pushFX(def,source,destination,'transit');if(skill.leap&&!globalThis.RemnantActors?.reduced()){const start=performance.now(),from={x:source.x,y:source.y},duration=420/speed;source.fxCast={style:def.style,start,release:0,flight:duration,duration:duration+100};await new Promise(resolve=>{function jump(now){if(token!==epoch)return resolve();const p=Math.min(1,(now-start)/duration);source.x=from.x+(destination.x-from.x)*p;source.y=from.y+(destination.y-from.y)*p;source.fxLeapHeight=Math.sin(p*Math.PI)*42;if(p<1)requestAnimationFrame(jump);else resolve();}requestAnimationFrame(jump);});delete source.fxLeapHeight;}else await delay(V.duration(def,'travel'));if(token!==epoch)return false;pushFX({...def,area:false,ground:false},destination,destination);return true;}
function skillImpact(source,skill,point,result){const def=V.describe(skill,source);if(def.area){pushFX(def,source,skill.kind==='self'&&!skill.psychicSever?source:point);return;}for(const hit of result?.results||[])if(hit.hit)pushFX({...def,area:false,ground:false},skill.castOrigin||source,hit.target);if(!R.damageTypeOf(skill)&&(skill.extraMove||skill.dash))pushFX(def,source,source);}
function floating(unit,text,color,options={}){
 const now=performance.now();
 if(options.healAmount){const previous=effects.find(e=>e.type==='text'&&e.healingUnit===unit.id&&e.color===color&&now-e.start<100/speed);if(previous){previous.healAmount+=options.healAmount;previous.text=`+${previous.healAmount}`;return;}}
 effects.push({...options,...(options.healAmount?{healingUnit:unit.id}:{}),type:'text',start:now,duration:1100/speed,a:{x:unit.x,y:unit.y-1},text,color});
}
function gainXP(amount){profile.xp+=amount;const previous=profile.level;while(profile.level<R.MAX_LEVEL&&profile.xp>=xpRequired(profile.level)){profile.xp-=xpRequired(profile.level);profile.level++;}if(profile.level===R.MAX_LEVEL)profile.xp=0;profile=normalizeProfile(profile,{test:playingTest});return profile.level-previous;}
function renderBattleReport(){
 const group=(title,members)=>`<tbody><tr class="battle-report-team"><th scope="rowgroup" colspan="4">${title}</th></tr>${members.map(unit=>{
  const {dealt,taken,healed}=totalsFor(unit.id);
  const sameName=members.filter(other=>other.name===unit.name);
  const number=sameName.length>1?' #'+(sameName.indexOf(unit)+1):'';
  const portrait=globalThis.RemnantActors?.html(unit)||'';
  return `<tr><th scope="row"><span class="battle-report-unit"><span class="battle-report-portrait">${portrait}</span><span data-combat-name="${combatNameKind(unit)}">${escapeHTML(unit.name)}${number}<small>Lv.${unit.level}</small></span></span></th><td>${E.format(dealt)}</td><td>${E.format(taken)}</td><td>${E.format(healed)}</td></tr>`;
 }).join('')}</tbody>`;
 const table=$('#battle-report-table');
 for(const body of [...table.tBodies])body.remove();
 table.insertAdjacentHTML('beforeend',group('Phe của bạn',[mainHero,...allies])+group('Đối thủ',enemies));
}
function openBattleReport(){
 if(!ended)return;
 renderBattleReport();
 globalThis.RemnantUI.openModal($('#battle-report'),$('#open-battle-report'));
}
function renderBattleLoot(drops){
 const host=$('#result-loot');host.hidden=!drops.length;host.innerHTML=E.lootHTML(drops);
}
function finishCheck(){
 if(ended)return true;
 const world=globalThis.RemnantWorld,tomb=encounterContext?.tomb,boss=tomb&&enemies.find(enemy=>enemy.foeType===world.TOMB_BOSS);
 if(boss?.hp===0)for(const unit of enemies)if(unit.summonerId===boss.id)unit.hp=0;
 const win=[mainHero,...allies.filter(a=>a.controllable)].some(a=>a.hp>0);
 if(win&&living().length)return false;
 ended=true;busy=false;mode=null;pending=null;confirmOpen=false;
 $('#result').hidden=false;$('#next-battle').hidden=!win&&!encounterContext;
 $('#result-title').textContent=win?(boss||encounterContext?.miniboss?`${encounterContext.name} đã bị đánh bại`:tomb?'Đã giải phóng chốt Cổ Mộ':'Tàn tích đã được giải phóng'):`${mainHero.name} đã gục ngã`;
 renderBattleLoot([]);
 if(win){
  const firstWin=!encounterContext||exploration.complete(encounterContext.id,{save:!tomb});
  const relz=firstWin?E.reward(encounterContext?.members||enemies):0;
  let drops=[];
  if(firstWin){
   if(tomb){drops=E.tombBattleLoot(encounterContext.members[0].level,!!boss);if(boss)Q.recordKill(profile,encounterContext.zoneId,boss.foeType);}
   else{
    if(encounterContext)drops.push(...E.equipmentDrops(encounterContext.members),...E.materialDrops(encounterContext.members,encounterContext.zoneId));
    drops.push(...E.scrollDrops(encounterContext?.members||enemies));
   }
  }
  E.grantLoot(profile,drops,relz);renderBattleLoot(drops);
  const reward=firstWin?(encounterContext?.reward??enemies.reduce((sum,enemy)=>sum+R.xpForMonster(enemy.level),0)):0;
  const levels=gainXP(reward),companionXP=allies.filter(a=>a.companionId).map(a=>({name:a.name,...CP.grantXP(profile,a.companionId,reward)}));
  saveProfile();
  const next=boss?' Cổng về thung lũng đã mở cạnh Isaac.':tomb?' Lối sang đoạn đường tiếp theo đã mở.':' Tiếp tục giao tranh để mở kỹ năng mới.';
  $('#result-text').textContent=`+${reward} XP · +${E.format(relz)} Relz.${levels?` Lên cấp ${profile.level}!`:''}${next}${companionXP.filter(a=>a.xp>0).map(a=>` ${a.name}: +${a.xp} XP${a.levels?' · Lên cấp!':''}.`).join('')}`;
 }else $('#result-text').textContent='Thử đổi vị trí, kỹ năng trang bị hoặc tận dụng bình máu.';
 if(encounterContext){$('#return-exploration').disabled=false;$('#again').hidden=win;$('#restart').hidden=win;}
 log(win?'Chiến thắng!':'Thất bại. Hãy thử lại.',true);renderUI();return true;
}
async function execute(){
 if(!pending||!confirmOpen||!pending.valid||busy||ended||turn!==hero?.id)return;
 let choice=pending;let skill=skillBy(mode);if(skill?.grapple){const fresh=areaChoice(skill,choice.aim||choice.point);if(!fresh.valid)return notify(fresh.error||'Không có điểm móc hợp lệ.');choice=fresh;}if(!canUse(skill))return notify(reason(skill));if(skill.kind==='enemy'&&choice.target&&!targetPending(skill,choice.target).valid)return notify('Mục tiêu không còn hợp lệ. Hãy chọn lại.');if(skill.kind==='buff'&&!targetPending(skill,choice.target).valid)return notify('Mục tiêu không còn hợp lệ. Hãy chọn lại.');if(skill.revive&&choice.target.hp<=0&&!C.revivePoint(hero,choice.target,combatContext))return notify('Không có vị trí trống để hồi sinh đồng minh.');if(skill.maxTargets){for(const target of choice.targets||[choice.target])if(!target||target.hp<=0||!targetPending(skill,target).valid)return notify('Một mục tiêu đã không còn hợp lệ. Hãy chọn lại.');}
 // Revalidate a landing before consuming any resource.
 const destination=skill.dash?dashChoice(skill,choice.point).point:skill.teleportToTarget?landingNear(choice.target):skill.teleport?choice.point:null;
 if(skill.summon&&(!free(choice.point,hero)||dist(hero,choice.point)>skill.range))return notify('Chọn vị trí triệu hồi trống trong tầm.');
 if(skill.dash&&dist(hero,destination)<=.05)return notify('Không còn đường lướt trống.');
 if((skill.teleportToTarget||skill.teleport||skill.dash)&&(!destination||!free(destination,hero)||!M.segmentAllowed(hero,hero,destination,combatContext)))return notify('Không còn vị trí dịch chuyển hợp lệ.');
 skill={...skill,castManaSpent:C.skillCost(hero,skill)};const token=epoch;busy=true;started=true;pending=null;confirmOpen=false;
 if(skill.activation==='item'){if(!E.consume(profile,skill.itemSlot,hero.level)){busy=false;return resetChoice();}saveProfile();}
 if(skill.id!=='move'){hero.mana=round2(hero.mana-C.skillCost(hero,skill));if(skill.type==='action')hero.action=false;else hero.bonus=false;if(skill.cd)cooldowns[skill.id]=createCooldown(hero.turnCount,skill.cd);if(skill.hpCost){const cost=Math.max(1,Math.floor(hero.maxhp*skill.hpCost));hero.hp-=cost;floating(hero,`−${cost} Máu`,'#e3b2a5');}}
 if(skill.grapple)hero.brunoHookStart={x:hero.x,y:hero.y,turn:hero.turnCount};
 renderUI();
 if(skill.id==='move'){hero.move=Math.max(0,hero.move-choice.route.length);await animateMove(hero,choice.route.path,token);if(token!==epoch)return;log(`${hero.name} di chuyển ${choice.route.length.toFixed(1)} m.`);}
 else{
  if(destination){if(skill.dash){pushFX(V.describe(skill,hero),hero,destination,'transit');await animateMove(hero,[{x:hero.x,y:hero.y},destination],token);}else{await playTransit(hero,skill,destination,token);if(token!==epoch)return;hero.x=destination.x;hero.y=destination.y;M.sync(combatContext);}if(token!==epoch)return;renderUnitButtons();}
  const bladeCast=skill.returningBlade?C.returningBladeCast(hero,skill,affectedChoice(skill,choice),{...combatContext,castPoint:choice.point}):globalThis.RemnantCaster.sequenceCast(hero,skill,choice.targets||(R.isArea(skill)?affectedChoice(skill,choice):[choice.target]),{...combatContext,castPoint:choice.point});
  if(skill.psychicSever)skill={...skill,range:dist(hero,choice.point)};
  await playSkill(hero,(skill.projectiles||skill.strikes)?{...skill,projectilePoints:C.volleyTargets(skill,choice.targets||[choice.target])}:{...skill,castOrigin:choice.origin||Y.sourcePoint(hero,skill)},skill.kind==='self'&&!skill.psychicSever?hero:choice.point,token,bladeCast);if(token!==epoch)return;
  if(skill.grapple&&!choice.target){if(hero.statuses.root||R.effectiveStat(hero,'speed')===0){busy=false;return resetChoice();}await animateMove(hero,[{x:hero.x,y:hero.y},choice.point],token);log(`${hero.name} lướt theo dây móc.`,true);}
  else if(skill.summon){spawnCompanionSummon(hero,skill.summon,choice.point);skillImpact(hero,skill,choice.point);log(`${hero.name} triệu hồi Quỷ Cẩu.`,true);}
  else if(skill.kind==='trap'){traps.push({...choice.point,radius:skill.radius,skill,sourceId:hero.id,expiresOnEndTurn:hero.turnCount+(skill.trapTurns??3)});skillImpact(hero,skill,choice.point);log(`${hero.name} đặt ${skill.name}.`,true);}
  else if(skill.kind==='zone'){zones.push({...choice.point,radius:skill.radius,skill,sourceId:hero.id,visited:new Set(),expiresOnEndTurn:hero.turnCount+skill.zoneTurns});living().forEach(unit=>checkZones(unit));skillImpact(hero,skill,choice.point);log(`${hero.name} tạo ${skill.name}.`,true);}
  else{const center=skill.kind==='self'&&!skill.psychicSever?hero:choice.point,targets=choice.targets||(R.isArea(skill)?affectedChoice(skill,{...choice,point:center}):choice.target&&choice.target!==hero?[choice.target]:[]);const result=bladeCast?bladeCast.finish():C.resolveCast(hero,skill,targets,{...combatContext,castPoint:center},choice.target?.team===hero.team?choice.target:hero);skillImpact(hero,{...skill,castOrigin:choice.origin||Y.sourcePoint(hero,skill)},choice.point,result);log(`${hero.name} dùng ${skill.name}${result.hits?`: ${result.damage} sát thương lên ${result.hits} ${skill.rangerTwin?'mũi tên trúng':skill.strikes?'nhát trúng':skill.projectiles?'đao trúng':'mục tiêu'}${result.criticals?` · ${result.criticals} chí mạng`:''}`:'.'}`,true);await resolveKnockbacks(hero,token);
   if(token!==epoch)return;
   if(skill.grappleReturn&&choice.retreat!==false&&result.hits&&hero.hp>0){
    const point=grappleReturnPoint(hero,skill);
    if(point){
     pushFX(V.describe(skill,hero),hero,point,'transit');
     await animateMove(hero,[{x:hero.x,y:hero.y},point],token);
    }
   }
   if(skill.flank&&choice.flank!==false&&result.hits&&hero.hp>0&&choice.target?.hp>0&&!hero.statuses.root&&R.effectiveStat(hero,'speed')>0){const landing=C.flankLanding(hero,choice.target,{actors:units(),free:p=>free(p,hero),terrainFree:p=>free(p,hero,false)});if(landing)await animateMove(hero,[{x:hero.x,y:hero.y},landing],token);}}
 }
 if(token!==epoch)return;await delay(skill.id==='move'?160:Math.min(V.duration(V.describe(skill,hero),'impact'),380));if(token!==epoch)return;busy=false;resetChoice();if(!finishCheck()&&hero.hp>0&&(hero.statuses.madness||hero.statuses.fear)){busy=true;await (hero.statuses.fear?fearAction(hero,token):madnessAction(hero,token));if(token!==epoch)return;finishActorTurn(hero);turnIndex++;await runTurnCycle(token);return;}if(!finishCheck()&&hero.hp<=0){finishActorTurn(hero);turnIndex++;await runTurnCycle(token);}
}
// Spend movement on a clear firing line or make progress toward one beyond this turn's budget.
function bestEnemyMove(unit,targets,attack){
 if(unit.move<.05||!N.canReposition(unit)||!targets.length)return null;
 const skills=N.actionSkills(unit).filter(skill=>!skill.teleportToTarget);
 const basicRange=unit.basic?.range??unit.range,ranged=basicRange>=3;
 const maxRange=Math.max(basicRange,...skills.map(skill=>skill.kind==='self'?skill.radius:skill.range));
 const safeDistance=ranged?Math.min(basicRange-.3,3.25):0;
 const gap=point=>Math.min(...targets.map(target=>dist(point,target)));
 const exposure=point=>targets.reduce((sum,target)=>{
  const range=target.basic?.range??target.range??1.5;
  const safe=range<3?safeDistance:Math.min(safeDistance,2.1);
  return sum+Math.max(0,safe-dist(point,target));
 },0);
 if(attack&&(attack.landing||!ranged||exposure(unit)<.1))return null;
 if(!skills.length)return null;
 const canAttack=(point,target)=>skills.some(skill=>{
  const range=skill.kind==='self'?skill.radius:skill.range;
  return dist(point,target)<=range+.001&&(skill.overWalls||lineOfSight(point,target));
 });
 const value=(point,target,cost)=>cost*.19+(ranged?exposure(point)*5+Math.abs(dist(point,target)-(basicRange-.35))*.45:0);
 const map=navigate(unit),open=[],later=[];
 for(let i=0;i<map.costs.length;i++){
  const cost=map.costs[i];
  if(!Number.isFinite(cost)||cost<.05)continue;
  const point={x:i%map.nx*STEP,y:Math.floor(i/map.nx)*STEP};
  if(gap(point)>maxRange+.001)continue;
  const usable=targets.filter(target=>canAttack(point,target));
  if(!usable.length)continue;
  const score=Math.min(...usable.map(target=>value(point,target,cost)));
  (cost<=unit.move+.001?open:later).push({point,score});
 }
 const current=attack?value(unit,attack.target,0):Infinity;
 for(const option of open.sort((a,b)=>a.score-b.score)){
  if(option.score>=current-.15)break;
  const route=routeTo(option.point,map);
  if(route&&route.length<=unit.move+.001)return route;
 }
 if(attack)return null; // Preserve an attack already in range if the retreat is blocked.
 for(const option of later.sort((a,b)=>a.score-b.score).slice(0,20)){
  const route=routeTo(option.point,map);
  if(!route)continue;
  const path=[route.path[0]];
  let length=0;
  for(const point of route.path.slice(1)){
   const from=path.at(-1),step=dist(from,point);
   if(length+step>unit.move){
    const ratio=(unit.move-length)/step;
    const end={x:from.x+(point.x-from.x)*ratio,y:from.y+(point.y-from.y)*ratio};
    if(lineFree(from,end,unit)){path.push(end);length=unit.move;}
    break;
   }
   path.push(point);length+=step;
  }
  if(length>.05)return {path,length};
 }
 return null;
}
function enemyDashPoint(unit,targets,budget,attack){
 const safety=p=>Math.min(...targets.map(target=>dist(p,target)));
 let best=null,score=safety(unit)+.2;
 for(const length of [budget,budget*.75,budget*.5])for(let i=0;i<16;i++){
  const angle=i*Math.PI/8,point={x:unit.x+Math.cos(angle)*length,y:unit.y+Math.sin(angle)*length};
  const value=safety(point);
  const preservesAttack=!attack||targets.some(target=>dist(point,target)<=attack.skill.range
   &&(attack.skill.overWalls||lineOfSight(point,target)));
  if(value>score&&preservesAttack&&free(point,unit)&&lineFree(unit,point,unit)){best=point;score=value;}
 }
 return best;
}
function beginActorTurn(actor){C.startTurn(actor,combatContext);}
function finishActorTurn(actor){C.endTurn(actor,combatContext);expireSummons(actor);C.syncCompanionPassives(combatContext);traps=traps.filter(t=>t.sourceId!==actor.id||t.expiresOnEndTurn>actor.turnCount);zones=zones.filter(t=>t.sourceId!==actor.id||t.expiresOnEndTurn>actor.turnCount);}
const opponents=unit=>units().filter(target=>target.team!==unit.team&&target.hp>0&&!M.protectedTarget(unit,target));
async function fearAction(unit,token){renderUI();await delay(300);if(token!==epoch||unit.hp<=0||unit.statuses.goldBind||unit.statuses.stun||unit.statuses.freeze||unit.move<.05)return;const effect=unit.statuses.fear,source=units().find(a=>a.id===effect.sourceId)||effect.origin;if(!source)return;const map=navigate(unit),candidates=[];for(let i=0;i<map.costs.length;i++){const cost=map.costs[i];if(cost<.05||cost>unit.move+.001)continue;const point={x:i%map.nx*STEP,y:Math.floor(i/map.nx)*STEP};if(dist(point,source)>dist(unit,source)+.05)candidates.push({point,score:dist(point,source)-cost*.01});}candidates.sort((a,b)=>b.score-a.score);for(const item of candidates.slice(0,40)){const route=routeTo(item.point,map);if(!route||route.length>unit.move+.001)continue;unit.move=Math.max(0,unit.move-route.length);await animateMove(unit,route.path,token);break;}log(`${unit.name} Hoảng Sợ, chạy ra xa người gây hiệu ứng.`);}
async function madnessAction(unit,token){
 renderUI();await delay(420);if(token!==epoch||unit.hp<=0||unit.statuses.stun||unit.statuses.freeze||unit.statuses.goldBind)return;
 const basic=globalThis.RemnantMartial.skillFor(unit,{...(unit.basic||unit.kit.find(s=>s.id==='attack')),madnessAttack:true});
 if(!basic.range)return;
 // Finite random steps, checked for a target after every segment. No extra Action is granted.
 for(let steps=0;steps<18&&token===epoch&&unit.hp>0;steps++){
  const target=unit.action&&!unit.statuses.disarm?M.victims(unit,basic,combatContext)[0]:null;
  if(target){unit.action=false;await playSkill(unit,basic,target,token);if(token!==epoch)return;const result=C.resolveCast(unit,basic,[target],combatContext);skillImpact(unit,basic,target,result);await resolveKnockbacks(unit,token);log(`${unit.name} Điên Loạn, đánh thường ${target.name}.`);return;}
  if(unit.move<.05||unit.statuses.root||unit.statuses.entangle||R.effectiveStat(unit,'speed')===0)break;
  const angle=Math.random()*Math.PI*2,length=Math.min(.65,unit.move),map=navigate(unit);let route=null;
  for(let attempt=0;attempt<12&&!route;attempt++){const a=angle+attempt*Math.PI/6,p={x:unit.x+Math.cos(a)*length,y:unit.y+Math.sin(a)*length};const candidate=routeTo(p,map);if(candidate&&candidate.length>.04&&candidate.length<=unit.move+.001)route=candidate;}
  if(!route)break;unit.move=Math.max(0,unit.move-route.length);await animateMove(unit,route.path,token);if(unit.statuses.stun||unit.statuses.freeze||unit.statuses.goldBind)break;
 }
}
async function automaticAction(unit,token){
 renderUI();await delay(420);if(token!==epoch)return;
 if(unit.statuses.stun||unit.statuses.freeze||unit.statuses.goldBind){log(`${unit.name} không thể thao tác.`);return;}
 let targets=opponents(unit);
 if(!targets.length)return;
 const plan=()=>N.attackPlan(unit,targets,combatContext,{visible:lineOfSight,landingNear});
 let attack=plan();
 const route=bestEnemyMove(unit,targets,attack);
 if(route){
  unit.move=Math.max(0,unit.move-route.length);
  await animateMove(unit,route.path,token);
  if(token!==epoch||unit.hp<=0)return;
  log(`${unit.name} di chuyển.`);
  targets=opponents(unit);attack=plan();
 }
 if(!targets.length)return;
 const support=N.supportPlan(unit,units(),targets,attack,lineOfSight,range=>enemyDashPoint(unit,targets,range,attack),source=>landingNear(source,source));
 if(support){
  const {skill,target,point,summonPoint}=support;
  N.spend(unit,skill);
  if(point){
   await playTransit(unit,{...skill,teleport:true},point,token);
   if(token!==epoch)return;
   Object.assign(unit,point);M.sync(combatContext);renderUnitButtons();
  }
  await playSkill(unit,skill,summonPoint||target,token);
  if(token!==epoch)return;
  if(summonPoint){
   const summon=makeEnemy({type:skill.npcSummon,level:unit.level},enemies.length,1);
   Object.assign(summon,summonPoint,{summonerId:unit.id,id:`tomb-summon-${++summonSerial}`});
   enemies.push(summon);queueSummon(summon);
   pushFX({style:'curse',color:'#79c7c1',radius:.8,area:true,ground:true},summonPoint,summonPoint);
  }else C.resolveCast(unit,skill,[],combatContext,target);
  log(`${unit.name} dùng ${skill.name}.`);
  renderUI();await delay(280);
  if(token!==epoch)return;
  targets=opponents(unit);attack=plan();
 }
 if(!attack||unit.hp<=0)return;
 const {skill,point,landing}=attack;
 N.spend(unit,skill);renderUI();
 if(landing){
  await playTransit(unit,skill,landing,token);
  if(token!==epoch)return;
  Object.assign(unit,landing);M.sync(combatContext);renderUnitButtons();
 }
 await playSkill(unit,skill,point,token);
 if(token!==epoch)return;
 const result=C.resolveCast(unit,skill,attack.targets,{...combatContext,castPoint:point});
 unit.lastTacticalSkill=skill.id;
 skillImpact(unit,skill,point,result);
 log(`${unit.name} dùng ${skill.name}: ${result.damage} sát thương.`);
 await resolveKnockbacks(unit,token);
 if(token!==epoch)return;
 await delay(Math.min(V.duration(V.describe(skill,unit),'impact'),360));
}
function isControlled(actor){return actor===mainHero||!!actor?.controllable;}
function combatNameKind(unit){
 if(unit.team==='hero')return isControlled(unit)?'controlled':'ally';
 return unit.rank==='boss'||unit.rank==='miniboss'?'boss':'enemy';
}
function combatNameHTML(unit){
 return `<span data-combat-name="${combatNameKind(unit)}">${escapeHTML(unit.name)}</span>`;
}
function setControlled(actor){psychicSource='self';psychicForce='push';unitHoverId=null;hero=actor;cooldowns=actor.cooldowns;mode=null;pending=null;confirmOpen=false;selected=null;hover=null;nav=null;buildSkills();}
function renderMartialControls(){
 let host=$('#martial-controls');
 if(!host){
  host=document.createElement('section');
  host.id='martial-controls';
  host.className='martial-controls';
  $('#skills').after(host);
 }
 const skill=globalThis.RemnantMartial.comboSkill(hero);
 host.hidden=!skill;
 if(!skill){host.replaceChildren();return;}
 const cd=cooldownRemaining(cooldowns[skill.id],hero.turnCount);
 const caption=cd?`Hồi sau ${cd} lượt`:hero.comboReady?'Dùng Bonus Action':'Chờ đòn dùng Action trúng';
 host.innerHTML=`<button type="button" id="fighter-combo-button" data-id="${skill.id}" data-cooldown="${cd}" data-tooltip-heading="Liên Kích" data-tooltip-html="${escapeHTML(skillTooltip(skill,hero))}" ${canUse(skill)?'':'disabled'}><span>${R.skillIconHTML(skill)}</span><i class="resource-icon bonus-diamond"></i>Liên Kích<small>${caption}</small></button>`;
 host.querySelector('button').onclick=()=>setMode(skill.id);
}
function renderPsychicControls(){let host=$('#psychic-controls');if(!host){host=document.createElement('section');host.id='psychic-controls';host.className='psychic-controls';host.setAttribute('aria-label','Nguồn thi triển tâm lực');$('#battle-items').before(host);}const skill=skillBy(mode);host.hidden=!skill?.psychicOrigin;if(host.hidden){host.replaceChildren();return;}host.innerHTML=`<small>NGUỒN THI TRIỂN</small><div><button data-psychic-source="self" aria-pressed="${psychicSource==='self'}">Cynthia</button><button data-psychic-source="anchor" aria-pressed="${psychicSource==='anchor'}" ${Y.usableAnchor(hero)?'':'disabled'}>Tâm Kiếm</button></div>${skill.psychicForce?`<div><button data-psychic-force="push" aria-pressed="${psychicForce==='push'}">Đẩy 1.5 m</button><button data-psychic-force="pull" aria-pressed="${psychicForce==='pull'}">Kéo 1 m</button></div>`:''}`;host.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(b.dataset.psychicSource)psychicSource=b.dataset.psychicSource;if(b.dataset.psychicForce)psychicForce=b.dataset.psychicForce;if(pending?.target)pending=targetPending(skillBy(mode),pending.target);renderUI();});}
function renderPartyTabs(){
 let host=$('#combat-party-tabs');if(!host){$('.command-panel').insertAdjacentHTML('afterbegin','<div id="combat-party-tabs" class="combat-party-tabs" aria-label="Nhân vật điều khiển"></div>');host=$('#combat-party-tabs');}
 const party=units().filter(isControlled),revive=skillBy(mode)?.revive;host.hidden=party.length<2;
 host.innerHTML=party.map(a=>`<button data-control-actor="${a.id}" aria-pressed="${a===hero}" ${busy||a.hp<=0&&!revive?'disabled':''}>${a.companionId?CP.CATALOG[a.companionId].icon||'⚓':'♟'} ${combatNameHTML(a)}<small>${a.hp<=0?'Đã hạ gục':a.id===turn?'Đến lượt':'Chờ lượt'}</small></button>`).join('');
 host.querySelectorAll('[data-control-actor]').forEach(b=>b.onclick=()=>{if(busy)return;const actor=party.find(a=>a.id===b.dataset.controlActor);if(!actor)return;if(revive){selectUnit(actor);return;}if(actor.hp>0){setControlled(actor);renderUI();}});
 let targets=$('#revive-targets');if(!targets){host.insertAdjacentHTML('afterend','<section id="revive-targets" class="revive-targets" aria-label="Chọn đồng đội hồi sinh" hidden></section>');targets=$('#revive-targets');}
 targets.hidden=!revive||busy||ended||turn!==hero.id;if(targets.hidden){targets.replaceChildren();return;}
 const skill=skillBy(mode),allies=units().filter(a=>a.team===hero.team&&(a.hp>0||!a.summonerId));
 targets.innerHTML='<small>THỦY PHONG TÁI SINH · CHỌN ĐỒNG ĐỘI</small>'+allies.map(a=>{const choice=targetPending(skill,a);return `<button data-revive-target="${a.id}" ${choice.valid?'':'disabled'} aria-pressed="${pending?.target===a}">${combatNameHTML(a)}<small>${a.hp<=0?'Hồi sinh · '+Math.max(1,Math.floor(a.maxhp*skill.revive))+' Máu':'Sinh Lưu'}${choice.valid?'':' · Ngoài tầm / Bị che'}</small></button>`;}).join('');
 targets.querySelectorAll('[data-revive-target]').forEach(b=>b.onclick=()=>{const actor=allies.find(a=>a.id===b.dataset.reviveTarget);if(actor)selectUnit(actor);});
}

let summonSerial=0;
function queueSummon(unit){
 R.rollInitiative([unit]);currentOrder=[...currentOrder.slice(0,turnIndex+1),...turnOrder([...currentOrder.slice(turnIndex+1),unit])];
}
function spawnCompanionSummon(source,definition,point){for(const old of allies.filter(a=>a.summonerId===source.id))old.hp=0;C.syncCompanionPassives(combatContext);const dog=CP.summon(source,definition,point);dog.id+='-'+(++summonSerial);allies.push(dog);C.syncCompanionPassives(combatContext);queueSummon(dog);pushFX({style:'curse',color:'#bc86ee',radius:.8,area:true,ground:true},point,point);return dog;}
function expireSummons(actor){for(const dog of allies.filter(a=>a.summonerId&&a.hp>0)){const owner=units().find(a=>a.id===dog.summonerId);if(actor===owner&&actor.hp>0&&actor.turnCount>dog.createdSourceTurn||actor===dog&&(!owner||owner.hp<=0)){dog.summonTurns--;if(dog.summonTurns<=0){dog.hp=0;log('Quỷ Cẩu trở về dạng chó bông.');}}}}
async function runTurnCycle(token){
  if(cycleRunning)return;cycleRunning=true;
  try{
    while(token===epoch&&!ended){
      if(turnIndex>=currentOrder.length){round++;currentOrder=turnOrder(units());turnIndex=0;}
      const actor=currentOrder[turnIndex];if(actor.hp<=0){R.beginSourceTurn(actor,units());finishActorTurn(actor);turnIndex++;continue;}turn=actor.id;busy=true;beginActorTurn(actor);renderUI();
      if(finishCheck())return;
      if(isControlled(actor)&&actor.hp>0&&!actor.statuses.madness&&!actor.statuses.fear&&!actor.statuses.goldBind){setControlled(actor);busy=false;renderUI();if(hero.turnCount>1)log(`Lượt của bạn. Nội năng hồi ${pretty(hero.lastEnergyRegen||0)} năng lượng.`,true);return;}
      if(actor.hp>0)await (actor.statuses.fear?fearAction(actor,token):actor.statuses.madness?madnessAction(actor,token):automaticAction(actor,token));
      if(token!==epoch)return;renderUI();if(finishCheck())return;
      finishActorTurn(actor);turnIndex++;if(actor.hp>0)await delay(160);
    }
  }finally{if(token===epoch)cycleRunning=false;}
}
async function endTurn(){
  if(!hero||busy||cycleRunning||ended||activeView!=='battle'||turn!==hero?.id||!$('#character-screen').hidden)return;
  const token=epoch;resetChoice();busy=true;started=true;hero.action=false;hero.bonus=false;log(`${hero.name} kết thúc lượt.`);finishActorTurn(hero);turnIndex++;await runTurnCycle(token);
}
function canEquip(){return hero&&(!battleLaunched||ended)&&!busy;}
function openTree(){menus.show('skills');}
function free(p,mover,includeUnits=true){if(mover&&!M.pointAllowed(mover,p,combatContext))return false;if(p.x<.45||p.x>MW-.45||p.y<.6||p.y>MH-.55)return false;if(A.blocksPoint(obstacles,p,.35))return false;return !includeUnits||!units().some(u=>u!==mover&&u.hp>0&&dist(p,u)<UNIT_SPACING);}
function lineFree(a,b,mover,unitsToo=true){if(!M.segmentAllowed(mover,a,b,combatContext))return false;const d=dist(a,b),n=Math.ceil(d/.1);for(let i=1;i<=n;i++){const p={x:a.x+(b.x-a.x)*i/n,y:a.y+(b.y-a.y)*i/n};if(!free(p,mover,unitsToo))return false;}return true;}
function lineOfSight(a,b){if(globalThis.RemnantCaster.blocksSight(a,b,combatContext))return false;const n=Math.ceil(dist(a,b)/.12);for(let i=1;i<n;i++){const p={x:a.x+(b.x-a.x)*i/n,y:a.y+(b.y-a.y)*i/n};if(A.blocksPoint(obstacles,p))return false;}return true;}
class Heap{constructor(){this.a=[];}push(v){let i=this.a.length;this.a.push(v);while(i){const p=(i-1)>>1;if(this.a[p][0]<=v[0])break;this.a[i]=this.a[p];i=p;}this.a[i]=v;}pop(){const top=this.a[0],v=this.a.pop();if(this.a.length){let i=0;while(i*2+1<this.a.length){let j=i*2+1;if(j+1<this.a.length&&this.a[j+1][0]<this.a[j][0])j++;if(this.a[j][0]>=v[0])break;this.a[i]=this.a[j];i=j;}this.a[i]=v;}return top;}get length(){return this.a.length;}}
function navigate(unit){const nx=81,ny=49,count=nx*ny,costs=new Float64Array(count).fill(Infinity),prev=new Int32Array(count).fill(-1),valid=new Uint8Array(count);for(let y=0;y<ny;y++)for(let x=0;x<nx;x++)valid[y*nx+x]=free({x:x*STEP,y:y*STEP},unit)?1:0;const sx=Math.round(unit.x/STEP),sy=Math.round(unit.y/STEP),start=sy*nx+sx;valid[start]=1;costs[start]=dist(unit,{x:sx*STEP,y:sy*STEP});const q=new Heap();q.push([costs[start],start]);while(q.length){const [d,i]=q.pop();if(d>costs[i]+1e-8)continue;const x=i%nx,y=Math.floor(i/nx);for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){const xx=x+dx,yy=y+dy;if(xx<0||xx>=nx||yy<0||yy>=ny)continue;const j=yy*nx+xx;if(!valid[j]||!M.segmentAllowed(unit,{x:x*STEP,y:y*STEP},{x:xx*STEP,y:yy*STEP},combatContext))continue;if(dx&&dy&&(!valid[y*nx+xx]||!valid[yy*nx+x]))continue;const nd=d+STEP*Math.hypot(dx,dy);if(nd<costs[j]-1e-8){costs[j]=nd;prev[j]=i;q.push([nd,j]);}}}return {nx,ny,costs,prev,start,unit};}
function routeTo(p,n=nav){if(!n||!free(p,n.unit))return null;if(lineFree(n.unit,p,n.unit))return {path:[{x:n.unit.x,y:n.unit.y},p],length:dist(n.unit,p)};const x=Math.round(p.x/STEP),y=Math.round(p.y/STEP),idx=y*n.nx+x;if(!Number.isFinite(n.costs[idx]))return null;const nodes=[];let i=idx;while(i!==n.start&&i!==-1){nodes.push({x:(i%n.nx)*STEP,y:Math.floor(i/n.nx)*STEP});i=n.prev[i];}nodes.push({x:n.unit.x,y:n.unit.y});nodes.reverse();if(!lineFree(nodes[nodes.length-1],p,n.unit))return null;nodes.push(p);return {path:nodes,length:n.costs[idx]+dist(nodes[nodes.length-2],p)};}
let terrain;
function buildTerrain(){
 if(arena.theme==='cave'||arena.theme==='tomb'){
  terrain=document.createElement('canvas');
  terrain.width=W;terrain.height=H;
 }else buildLegacyTerrain();
 terrain.artReady=!!globalThis.RemnantWorldArt?.arena(terrain.getContext('2d'),arena,S);
}
function buildLegacyTerrain(){terrain=document.createElement('canvas');terrain.width=W;terrain.height=H;const g=terrain.getContext('2d');if(arena.theme==='war'||arena.theme==='frontier'){buildWarTerrain(g);return;}if(arena.theme==='swamp'){buildSwampTerrain(g);return;}if(arena.theme!=='ruins'){buildForestTerrain(g);return;}let seed=7143;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};g.fillStyle='#354d36';g.fillRect(0,0,W,H);for(let i=0;i<13000;i++){const x=rnd()*W,y=rnd()*H;g.fillStyle=['#53704b16','#a2aa6520','#1e3e2c30','#83946516'][i%4];g.fillRect(x,y,rnd()*9+1,rnd()*3+1);}const path=g.createLinearGradient(0,H,1000,0);path.addColorStop(0,'#6b705248');path.addColorStop(.5,'#8d87625c');path.addColorStop(1,'#79775b40');g.strokeStyle=path;g.lineWidth=150;g.beginPath();g.moveTo(70,650);g.bezierCurveTo(370,500,650,450,1090,160);g.stroke();for(let y=2;y<12;y++){for(let x=2;x<19;x++){if(rnd()>.7)continue;const xx=x*60+rnd()*10,yy=y*60+rnd()*10;if(Math.abs(yy-(700-xx*.48))>140)continue;g.beginPath();g.moveTo(xx,yy);g.lineTo(xx+33+rnd()*17,yy-3);g.lineTo(xx+41,yy+20+rnd()*14);g.lineTo(xx+2,yy+31);g.closePath();g.fillStyle=['#89907122','#bac1a31b','#646d552c'][x%3];g.fill();g.strokeStyle='#253e3038';g.lineWidth=2;g.stroke();}}for(let i=0;i<130;i++){const x=rnd()*W,y=rnd()*H;g.strokeStyle='#9bac5d50';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x-3,y-6);g.moveTo(x,y);g.lineTo(x+3,y-7);g.stroke();}for(const [x,y] of [[1,1],[18,1],[1,10.7],[18.7,10.6]]){for(let i=0;i<9;i++){const xx=x*S+(rnd()-.5)*90,yy=y*S+(rnd()-.5)*65;g.fillStyle=i%2?'#1e3929':'#284832';g.beginPath();g.ellipse(xx,yy,25+rnd()*24,15+rnd()*15,0,0,Math.PI*2);g.fill();}}const vignette=g.createRadialGradient(600,360,180,600,360,700);vignette.addColorStop(0,'#071e1300');vignette.addColorStop(.7,'#10291c22');vignette.addColorStop(1,'#07190fe8');g.fillStyle=vignette;g.fillRect(0,0,W,H);g.strokeStyle='#9cad6944';g.lineWidth=2;g.strokeRect(29,32,W-58,H-62);for(const [x,y]of [[30,32],[W-30,32],[30,H-30],[W-30,H-30]]){g.fillStyle='#b4b57c80';g.fillRect(x-4,y-4,8,8);}}
function ellipse(g,x,y,rx,ry,color){g.fillStyle=color;g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill();}
function buildWarTerrain(g){let seed=arena.seed;const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;},sky=g.createLinearGradient(0,0,W,H);sky.addColorStop(0,'#464b42');sky.addColorStop(1,'#242e34');g.fillStyle=sky;g.fillRect(0,0,W,H);for(let i=0;i<11000;i++){g.fillStyle=['#beb09a1b','#101e293e','#a07b581a'][i%3];g.fillRect(random()*W,random()*H,2+random()*7,1+random()*3);}for(let i=0;i<23;i++){ellipse(g,random()*W,random()*H,16+random()*45,6+random()*18,'#151b1c50');}g.strokeStyle='#93816932';g.lineWidth=100;g.beginPath();g.moveTo(0,H*.85);g.bezierCurveTo(W*.3,H*.9,W*.6,H*.4,W,H*.25);g.stroke();for(const f of arena.fires)ellipse(g,f.x*S,f.y*S,f.r*S*1.5,f.r*S*.7,'#211915aa');const shade=g.createRadialGradient(W/2,H/2,140,W/2,H/2,730);shade.addColorStop(0,'#151b2300');shade.addColorStop(1,'#08121bd9');g.fillStyle=shade;g.fillRect(0,0,W,H);}
function buildSwampTerrain(g){let seed=arena.seed;const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;},grass=g.createLinearGradient(0,H,W,0);grass.addColorStop(0,'#729d4b');grass.addColorStop(.5,'#426943');grass.addColorStop(1,'#183c33');g.fillStyle=grass;g.fillRect(0,0,W,H);for(let i=0;i<12000;i++){g.fillStyle=['#b8c87e1c','#132e2938','#477b6128'][i%3];g.fillRect(random()*W,random()*H,2+random()*7,1+random()*3);}for(let i=0;i<20;i++){const x=random()*W,y=random()*H;ellipse(g,x,y,18+random()*60,8+random()*20,'#244e4750');g.strokeStyle='#7f9c7244';g.lineWidth=2;g.beginPath();g.moveTo(x-12,y);g.lineTo(x+16,y);g.stroke();}for(let i=0;i<34;i++){const x=random()*W,y=random()*H;ellipse(g,x,y,5+random()*12,3+random()*5,'#9c62ba77');ellipse(g,x+3,y-1,3+random()*5,1+random()*3,'#b98bd044');}for(let i=0;i<110;i++){const x=random()*W,y=random()*H;g.strokeStyle='#bbca8270';g.lineWidth=1.5;g.beginPath();g.moveTo(x,y);g.lineTo(x-3,y-8);g.moveTo(x,y);g.lineTo(x+4,y-6);g.stroke();}const shade=g.createRadialGradient(W/2,H/2,180,W/2,H/2,730);shade.addColorStop(0,'#183c2200');shade.addColorStop(1,'#071d20bb');g.fillStyle=shade;g.fillRect(0,0,W,H);}
function buildForestTerrain(g){let seed=arena.seed;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;},brook=arena.theme==='brook';g.fillStyle=brook?'#304d43':'#40583b';g.fillRect(0,0,W,H);for(let i=0;i<14000;i++){g.fillStyle=['#94ab5a20','#172f2930','#b6ba6a16','#4c79632a'][i%4];g.fillRect(rnd()*W,rnd()*H,2+rnd()*8,1+rnd()*3);}for(let i=0;i<7;i++){const x=140+rnd()*900,y=100+rnd()*510,light=g.createRadialGradient(x,y,5,x,y,130+rnd()*100);light.addColorStop(0,'#d8d69320');light.addColorStop(1,'#d8d69300');g.fillStyle=light;g.fillRect(0,0,W,H);}g.strokeStyle=brook?'#b5ac7b44':'#b09d6555';g.lineWidth=115;g.beginPath();g.moveTo(0,580);g.bezierCurveTo(370,520,700,430,1200,190);g.stroke();if(brook){g.lineCap='round';g.strokeStyle='#233d3b99';g.lineWidth=98;g.beginPath();g.moveTo(30,50);g.bezierCurveTo(330,80,460,190,510,340);g.bezierCurveTo(560,500,750,590,1210,660);g.stroke();g.strokeStyle='#779a9755';g.lineWidth=68;g.stroke();for(let i=0;i<24;i++){g.strokeStyle='#d6e6d52c';g.lineWidth=1.5;g.beginPath();const x=80+i*45,y=75+590*i/24;g.moveTo(x,y);g.quadraticCurveTo(x+12,y-5,x+26,y-2);g.stroke();}}for(let i=0;i<190;i++){const x=rnd()*W,y=rnd()*H;g.strokeStyle=brook?'#82af8355':'#b9c16d55';g.lineWidth=1.5;g.beginPath();g.moveTo(x,y);g.lineTo(x-3,y-8);g.moveTo(x,y);g.lineTo(x+4,y-6);g.stroke();}for(const [x,y]of [[0,0],[300,0],[800,0],[1200,60],[0,650],[550,720],[1180,710]])for(let i=0;i<8;i++){g.fillStyle=i%2?'#183b2e':'#274c32';g.beginPath();g.ellipse(x+(rnd()-.5)*150,y+(rnd()-.5)*100,35+rnd()*45,24+rnd()*23,0,0,Math.PI*2);g.fill();}const shade=g.createRadialGradient(600,360,210,600,360,730);shade.addColorStop(0,'#102a1d00');shade.addColorStop(1,'#071d17c9');g.fillStyle=shade;g.fillRect(0,0,W,H);}

function drawObstacle(o){if(globalThis.RemnantWorldArt?.obstacle(ctx,o,{S,zoneId:arena.theme,viewer:arena.theme==='frontier'?null:hero}))return;if(o.type==='deadTree'){A.drawDeadTree(ctx,o.x*S,o.y*S,50);return;}const x=o.x*S,y=o.y*S;ctx.save();if(o.type==='tree'){ellipse(ctx,x+10,y+9,o.r*S+10,21,'#081e1680');ctx.fillStyle='#5b5036';ctx.fillRect(x-7,y-45,14,48);ctx.strokeStyle='#88744b';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,y-1);ctx.lineTo(x+5,y-40);ctx.stroke();for(let i=0;i<7;i++){const a=i*Math.PI*2/7;ellipse(ctx,x+Math.cos(a)*22,y-57+Math.sin(a)*15,28,21,i%2?'#344f32':'#3f5b36');}ellipse(ctx,x-2,y-72,30,20,'#4d673d');ctx.strokeStyle='#6b7b4555';ctx.lineWidth=2;for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(x-18+i*8,y-74);ctx.lineTo(x-9+i*8,y-82);ctx.stroke();}}else if(o.type==='rock'){ellipse(ctx,x+6,y+5,o.r*S+8,14,'#0b231b66');ctx.fillStyle='#7f8d7a';ctx.beginPath();ctx.moveTo(x-o.r*S,y);ctx.lineTo(x-o.r*S*.6,y-o.r*S);ctx.lineTo(x+o.r*S*.45,y-o.r*S*1.1);ctx.lineTo(x+o.r*S,y-7);ctx.lineTo(x+o.r*S*.5,y+11);ctx.closePath();ctx.fill();ctx.fillStyle='#b0b8a0';ctx.beginPath();ctx.moveTo(x-o.r*S*.6,y-o.r*S);ctx.lineTo(x+o.r*S*.45,y-o.r*S*1.1);ctx.lineTo(x+3,y-6);ctx.closePath();ctx.fill();ellipse(ctx,x-6,y+7,14,5,'#4a7047');}else if(o.type==='log'){const w=o.w*S,h=o.h*S;ellipse(ctx,x+w/2+7,y+h,w/2+10,h*.45,'#0b231b66');ctx.fillStyle='#5d4831';ctx.fillRect(x,y-10,w,h);ctx.fillStyle='#897047';ctx.fillRect(x,y-10,w,9);ellipse(ctx,x+w,y+h/2-10,8,h/2,'#b39962');ctx.strokeStyle='#6a5133';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x+w,y+h/2-10,4,h/2-5,0,0,Math.PI*2);ctx.stroke();ctx.strokeStyle='#3a3829';for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(x+8,y+i*7);ctx.lineTo(x+w-7,y+i*6);ctx.stroke();}}else if(o.type==='pillar'){ellipse(ctx,x+8,y+3,37,15,'#122b1c80');ctx.fillStyle='#595e49';ctx.fillRect(x-22,y-64,44,64);ctx.fillStyle='#747a5b';ctx.fillRect(x-26,y-71,52,12);ctx.fillStyle='#919375';ctx.fillRect(x-24,y-73,48,5);ctx.fillStyle='#434f3e';ctx.fillRect(x+11,y-58,10,58);ctx.strokeStyle='#a4a18055';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-12,y-52);ctx.lineTo(x-12,y-10);ctx.moveTo(x+2,y-52);ctx.lineTo(x+2,y-10);ctx.stroke();ctx.fillStyle='#405c36';ctx.fillRect(x-28,y-5,50,8);}else{const w=o.w*S,h=o.h*S;ctx.fillStyle='#102a1d66';ctx.fillRect(x+10,y+8,w+10,h+4);ctx.fillStyle='#626850';ctx.fillRect(x,y-19,w,h+19);ctx.fillStyle='#83866a';ctx.fillRect(x-2,y-23,w+4,12);ctx.fillStyle='#4b5943';ctx.fillRect(x+w-10,y-12,10,h+12);ctx.strokeStyle='#354b36';ctx.lineWidth=3;for(let yy=y+9,j=0;yy<y+h;yy+=25,j++){ctx.beginPath();ctx.moveTo(x,yy);ctx.lineTo(x+w,yy);ctx.moveTo(x+(j%2?.3:.65)*w,yy);ctx.lineTo(x+(j%2?.3:.65)*w,yy+25);ctx.stroke();}ctx.fillStyle='#49643c';for(let i=0;i<6;i++)ellipse(ctx,x+(i*.173%1)*w,y+h-3-(i%3)*7,12,5,'#4c683d');}ctx.restore();}
function drawEffects(now){effects=effects.filter(e=>now-e.start<e.duration);for(const e of effects){const p=clamp((now-e.start)/e.duration,0,1);if(e.type==='skill-fx'){V.render(ctx,e,p,S);continue;}if(e.type==='text'){ctx.save();ctx.globalAlpha=1-p*p;ctx.font=`${e.weight||600} 23px "Be Vietnam Pro",sans-serif`;ctx.textAlign='center';ctx.shadowBlur=5;ctx.shadowColor='#102117';ctx.fillStyle=e.color;ctx.fillText(e.text,e.a.x*S,e.a.y*S-25-p*40);ctx.restore();}}}

function drawUnit(unit,time){if(unit===hero&&pending?.flank!==false&&skillBy(pending?.kind)?.flank&&pending.target){const landing=C.flankLanding(hero,pending.target,{actors:units(),free:p=>free(p,hero),terrainFree:p=>free(p,hero,false)});if(landing){ctx.save();ctx.strokeStyle='#eed18a';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(landing.x*S,landing.y*S,20,11,0,0,Math.PI*2);ctx.stroke();ctx.restore();}}const art=globalThis.RemnantActors,x=unit.x*S,y=unit.y*S;if(!art?.texture(art.identity(unit).sheet))return drawLegacyUnit(unit,time);const active=unit.id===turn,isHero=unit===hero,height=80*art.heightFor(unit);ctx.save();if(unitHoverId===unit.id)art.indicator(ctx,unit,x,y,height,time,{selected:false});if(unit.hp>0||skillBy(mode)?.revive&&unit.team===hero.team){if(isHero?heroSelfTargeted():active||selected===unit||pending?.targets?.includes(unit)||unitHoverId===unit.id){art.indicator(ctx,unit,x,y,height,time,{selected:selected===unit||pending?.targets?.includes(unit)||isHero&&heroSelfTargeted()});}const choice=skillBy(mode),point=choice?previewPoint(choice):null;if(choice&&R.isArea(choice)&&point&&R.affected(choice,hero,choice.kind==='self'?hero:point,[unit]).length&&(!isHero||choice.areaHealing||choice.areaShield)){art.indicator(ctx,unit,x,y,height,time,{selected:false,preview:true});}}
 art.draw(ctx,unit,x,y,height,time);if(unit.hp>0){const barY=y-height-9;ctx.fillStyle='#101c19dd';ctx.fillRect(x-26,barY-1,52,7);ctx.fillStyle='#25352c';ctx.fillRect(x-25,barY,50,5);ctx.fillStyle=healthBarColor(unit.hp,unit.maxhp);ctx.fillRect(x-25,barY,50*Math.max(0,Math.min(1,unit.hp/unit.maxhp)),5);}ctx.restore();}
function drawLegacyUnit(unit,time){if(unit.hp<=0){ctx.save();ctx.globalAlpha=.35;ellipse(ctx,unit.x*S,unit.y*S,21,10,'#201f18');ctx.restore();return;}const x=unit.x*S,y=unit.y*S,isHero=unit===hero,active=unit.id===turn,role=unit.classId||unit.archetype||unit.id;if(['bat','crocodile','darktree','bird','infected','darkSorcerer'].includes(unit.species)){const pose=V.pose(unit,time,S);ctx.save();ctx.translate(pose.x,pose.y);if(active||selected===unit||pending?.targets?.includes(unit)||unitHoverId===unit.id){ctx.strokeStyle='#e0c58b';ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(x,y+3,30,15,0,0,Math.PI*2);ctx.stroke();}A.drawCreature(ctx,unit.species,x,y,unit.rank==='miniboss'?(unit.foeType==='racule'?52:44):['infected','darkSorcerer'].includes(unit.species)?42:34,time,unit.rank==='miniboss');const barY=y-(unit.species==='crocodile'?48:68);ctx.fillStyle='#142a20';ctx.fillRect(x-25,barY,50,5);ctx.fillStyle=healthBarColor(unit.hp,unit.maxhp);ctx.fillRect(x-25,barY,50*unit.hp/unit.maxhp,5);ctx.restore();return;}if(unit.species==='wolf'){const pose=V.pose(unit,time,S);ctx.save();ctx.translate(pose.x,pose.y);ellipse(ctx,x,y+4,28,11,'#10201680');if(isHero?heroSelfTargeted():active||selected===unit||pending?.targets?.includes(unit)||unitHoverId===unit.id){ctx.strokeStyle='#e0c58b';ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(x,y+3,30,15,0,0,Math.PI*2);ctx.stroke();}ctx.fillStyle='#969b8a';ctx.beginPath();ctx.ellipse(x,y-18,25,12,-.1,0,Math.PI*2);ctx.fill();ctx.fillRect(x-19,y-16,6,19);ctx.fillRect(x+11,y-16,6,19);ctx.beginPath();ctx.moveTo(x+14,y-23);ctx.lineTo(x+27,y-42);ctx.lineTo(x+35,y-21);ctx.fill();ctx.fillStyle='#273c30';ctx.fillRect(x-25,y-60,50,5);ctx.fillStyle=healthBarColor(unit.hp,unit.maxhp);ctx.fillRect(x-25,y-60,50*unit.hp/unit.maxhp,5);ctx.restore();return;}ctx.save();ellipse(ctx,x+3,y+5,25,12,'#0a2019a0');if(isHero?heroSelfTargeted():active||selected===unit||pending?.targets?.includes(unit)||unitHoverId===unit.id){ctx.strokeStyle='#e0c58b';ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(x,y+3,29,14,0,0,Math.PI*2);ctx.stroke();}const choice=skillBy(mode),point=choice?previewPoint(choice):null;if(choice&&R.isArea(choice)&&point&&R.affected(choice,hero,choice.kind==='self'?hero:point,[unit]).length&&(!isHero||choice.areaHealing||choice.areaShield)){ctx.strokeStyle='#ffb382';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y+3,33,17,0,0,Math.PI*2);ctx.stroke();}const pose=V.pose(unit,time,S);ctx.translate(x+pose.x,y+pose.y+(unit.walk?Math.sin(unit.walk)*2:Math.sin(time/650+unit.x)));if(performance.now()-(unit.hit||0)<180)ctx.filter='brightness(1.7)';const color=unit.classId?(CLASSES[unit.classId]?.color||CP.CATALOG[unit.companionId]?.color||'#ad9ecc'):role==='mage'?'#8f739b':role==='archer'?'#84845b':'#a18059';ctx.fillStyle='#273c2b';ctx.fillRect(-10,-8,8,11);ctx.fillRect(4,-8,8,11);ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(-12,-35);ctx.lineTo(12,-35);ctx.lineTo(18,-5);ctx.lineTo(-18,-5);ctx.closePath();ctx.fill();ctx.fillStyle='#c9ba8b';ctx.fillRect(-12,-14,24,4);ellipse(ctx,0,-44,10,12,'#363f34');ellipse(ctx,1,-43,7,8,'#c6ac85');if(['Wizard','Warlock','mage'].includes(role)){ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(-13,-43);ctx.lineTo(0,-65);ctx.lineTo(13,-43);ctx.closePath();ctx.fill();ctx.strokeStyle='#bda372';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(20,-4);ctx.lineTo(20,-52);ctx.stroke();ctx.shadowColor=role==='Warlock'?'#cc93c9':'#9ecbd8';ctx.shadowBlur=13;ellipse(ctx,20,-54,5,6,role==='Warlock'?'#d19acb':'#b4ddea');ctx.shadowBlur=0;}else if(['Ranger','archer'].includes(role)){ctx.fillStyle='#63794d';ctx.beginPath();ctx.moveTo(-11,-43);ctx.lineTo(-4,-57);ctx.lineTo(10,-51);ctx.lineTo(13,-42);ctx.closePath();ctx.fill();ctx.strokeStyle='#ddc18b';ctx.lineWidth=3;ctx.beginPath();ctx.arc(16,-26,17,-1.3,1.3);ctx.stroke();ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(20,-42);ctx.lineTo(20,-10);ctx.stroke();}else{ctx.fillStyle=role==='Rogue'?'#77748a':'#a3a38d';ctx.fillRect(-10,-53,20,11);ctx.strokeStyle='#d4d8bd';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(15,-18);ctx.lineTo(27,-45);ctx.stroke();if(role==='Rogue'){ctx.beginPath();ctx.moveTo(-15,-18);ctx.lineTo(-24,-39);ctx.stroke();}else if(role==='Paladin'||role==='guard'){ctx.fillStyle=role==='Paladin'?'#cfc695':'#9c8a66';ctx.beginPath();ctx.moveTo(-24,-33);ctx.lineTo(-8,-31);ctx.lineTo(-10,-11);ctx.lineTo(-18,-6);ctx.lineTo(-26,-16);ctx.closePath();ctx.fill();}}ctx.filter='none';ctx.fillStyle='#142a20';ctx.fillRect(-25,-68,50,5);ctx.fillStyle=healthBarColor(unit.hp,unit.maxhp);ctx.fillRect(-25,-68,50*unit.hp/unit.maxhp,5);ctx.restore();}
function drawTraps(){for(const object of [...traps,...zones])V.ground(ctx,object,performance.now(),S);}

function previewPoint(skill){if(skill.kind==='self')return hero;if(pending)return pending.point;if(skill.kind==='enemy'&&skill.radius)return hover?living().find(unit=>dist(unit,hover)<.65)||null:null;return hover;}
function drawRange(){if(!hero||turn!==hero?.id||busy||!mode)return;const skill=skillBy(mode);if(!skill)return;ctx.save();if(mode==='move'&&nav){ctx.fillStyle='#8bc5a12b';for(let index=0;index<nav.costs.length;index++)if(nav.costs[index]<=hero.move&&nav.costs[index]>.03)ctx.fillRect(index%nav.nx*STEP*S-STEP*S/2,Math.floor(index/nav.nx)*STEP*S-STEP*S/2,STEP*S+.5,STEP*S+.5);const point=pending?.point||hover;if(point){const route=pending?.route||routeTo(point);if(route){ctx.strokeStyle=route.length<=hero.move+.001?'#c4e7b7':'#e59d7c';ctx.lineWidth=3;ctx.setLineDash([7,6]);ctx.beginPath();route.path.forEach((node,index)=>index?ctx.lineTo(node.x*S,node.y*S):ctx.moveTo(node.x*S,node.y*S));ctx.stroke();ctx.setLineDash([]);ctx.beginPath();ctx.arc(point.x*S,point.y*S,10,0,Math.PI*2);ctx.stroke();}}}else{if(skill.range>0){ctx.strokeStyle='#dbcf9488';ctx.lineWidth=1.5;ctx.setLineDash([7,7]);ctx.beginPath();const origin=Y.sourcePoint(hero,skill);ctx.arc(origin.x*S,origin.y*S,skill.range*S,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);}if(skill.shape){const point=pending?.point||hover;if(point){const landing=skill.dash?(pending||dashChoice(skill,point)).point:hero,aim=pending?.aim||{x:point.x-hero.x,y:point.y-hero.y},a=Math.atan2(aim.y,aim.x);if(skill.dash){ctx.strokeStyle='#7fe1e0';ctx.beginPath();ctx.moveTo(hero.x*S,hero.y*S);ctx.lineTo(landing.x*S,landing.y*S);ctx.stroke();}ctx.translate(landing.x*S,landing.y*S);ctx.rotate(a);ctx.fillStyle='#e8a25d29';ctx.strokeStyle='#efc488';ctx.beginPath();if(skill.shape==='line')ctx.rect(0,-skill.width*S/2,(skill.psychicSever?dist(hero,point):skill.range)*S,skill.width*S);else{ctx.moveTo(0,0);ctx.arc(0,0,(skill.length||skill.range)*S,-skill.angle/2,skill.angle/2);ctx.closePath();}ctx.fill();ctx.stroke();}}else if(skill.dash){const aim=pending?.point||hover;if(aim){const choice=dashChoice(skill,aim);ctx.strokeStyle=choice.valid?'#c4e7b7':'#e59d7c';ctx.lineWidth=3;ctx.setLineDash([6,5]);ctx.beginPath();ctx.moveTo(hero.x*S,hero.y*S);ctx.lineTo(choice.point.x*S,choice.point.y*S);ctx.stroke();ctx.setLineDash([]);ctx.beginPath();ctx.arc(choice.point.x*S,choice.point.y*S,12,0,Math.PI*2);ctx.stroke();}}else if(skill.radius){const point=previewPoint(skill);if(point){ctx.fillStyle=skill.kind==='trap'?'#e3bf7433':'#e8a25d29';ctx.strokeStyle='#efc488';ctx.lineWidth=2;ctx.beginPath();ctx.arc(point.x*S,point.y*S,skill.radius*S,0,Math.PI*2);ctx.fill();ctx.stroke();}}else if(pending?.target&&pending.target!==hero){ctx.strokeStyle=pending.valid?'#e6c788':'#d58272';ctx.setLineDash([5,5]);ctx.beginPath();ctx.moveTo(hero.x*S,hero.y*S-25);ctx.lineTo(pending.target.x*S,pending.target.y*S-25);ctx.stroke();}}ctx.restore();}
function frame(now){
 if(activeView!=='battle'){requestAnimationFrame(frame);return;}
 const art=globalThis.RemnantWorldArt;
 if(!terrain.artReady&&(arena.theme==='cave'?art?.caveReady():art?.ready()))buildTerrain();
 const bakedCave=arena.theme==='cave'&&terrain.artReady;
 ctx.clearRect(0,0,W,H);ctx.drawImage(terrain,0,0);
 art?.arenaMotion(ctx,arena,now,S);
 if(!bakedCave)for(const prop of arena.props)if(prop.ground)art?.frontierProp(ctx,prop,S);
 for(const f of arena.fires)A.drawWarFire(ctx,f.x*S,f.y*S,f.r*S,now);
 if(hero){
  const actors=units();
  trackMovingNames();drawRange();drawTraps();V.companionFields(ctx,actors,now,S);M.draw(ctx,combatContext,S,now);globalThis.RemnantMartial.draw(ctx,combatContext,S,now);
  Y.draw(ctx,actors,now,S,hero,skillBy(mode),pending,combatContext);
  const drawables=actors.map(unit=>({y:unit.y,unit}));
  if(!bakedCave){
   for(const prop of arena.props)if(!prop.ground)drawables.push({y:prop.y,prop});
   for(const obstacle of obstacles)drawables.push({y:obstacle.y+(obstacle.h||0),obstacle});
  }
  drawables.sort((a,b)=>a.y-b.y||Number(!!a.unit)-Number(!!b.unit));
  for(const {prop,obstacle,unit} of drawables){
   if(prop)art?.frontierProp(ctx,prop,S);
   else if(unit)drawUnit(unit,now);
   else{
    const alpha=arena.theme==='frontier'?art?.frontierObstacleOpacity(obstacle,actors,S)??1:1;
    if(alpha===1)drawObstacle(obstacle);
    else{ctx.save();ctx.globalAlpha*=alpha;drawObstacle(obstacle);ctx.restore();}
   }
  }
  for(const unit of actors)V.actor(ctx,unit,now,S);
  art?.atmosphere(ctx,arena.theme,{x:0,y:0,w:20,h:12},now,S);
  drawEffects(now);
 }
 requestAnimationFrame(frame);
}
function pickUnit(point){if(!point)return null;const now=performance.now(),art=globalThis.RemnantActors;return units().filter(unit=>unit.hp>0||skillBy(mode)?.revive&&unit.team===hero.team&&!unit.summonerId).sort((a,b)=>a.y-b.y).reverse().find(unit=>art?.hitTest(unit,point.x*S,point.y*S,unit.x*S,unit.y*S,80*art.heightFor(unit),now))||null;}
function stageMove(point){const route=routeTo(point);stageChoice({kind:'move',point,route,valid:!!route&&route.length<=hero.move+.001,error:!route?'Vị trí bị chặn hoặc không có đường đi.':`Cần ${route.length.toFixed(1)} m; còn ${hero.move.toFixed(1)} m.`});}
field.addEventListener('pointermove',event=>{const point=mapPoint(event),unit=mode==='move'?null:pickUnit(point),skill=skillBy(mode);unitHoverId=unit?.id||null;hover=skill?.kind==='enemy'&&skill.radius&&unit&&unit!==hero?{x:unit.x,y:unit.y}:point;canvas.style.cursor=unit&&(unit!==hero||canTargetHero())?'pointer':mode==='move'?'crosshair':'default';});
field.addEventListener('pointerleave',()=>{hover=null;unitHoverId=null;});
canvas.addEventListener('click',event=>{if(!hero||busy||ended||turn!==hero.id)return;const point=mapPoint(event);if(!point)return;
 // Movement owns the entire battlefield, including pixels occupied by a sprite or label.
 if(mode==='move'){stageMove(point);return;}
 const actor=pickUnit(point),skill=skillBy(mode);if(actor){if(actor===hero&&skill&&['area','trap','zone','dash'].includes(skill.kind)){stageChoice(areaChoice(skill,point));return;}selectUnit(actor);return;}
 if(skill&&['area','trap','zone','dash'].includes(skill.kind))stageChoice(areaChoice(skill,point));else if(skill?.kind==='enemy')notify('Bấm đúng sprite hoặc ô thứ tự hành động để chọn mục tiêu.');else if(skill?.kind==='self'||skill?.kind==='buff'){pending=selfChoice(skill);confirmOpen=true;renderUI();}else{selected=null;renderUI();}
});
$('#unit-buttons').addEventListener('click',event=>{const button=event.target.closest('[data-unit]');if(!button)return;event.stopPropagation();const unit=units().find(item=>item.id===button.dataset.unit);if(unit)selectUnit(unit);});
const turnUnit=event=>{const id=event.target.closest('[data-initiative-unit]')?.dataset.initiativeUnit;return id?units().find(u=>u.id===id):null;};
$('#turns').addEventListener('click',event=>{const unit=turnUnit(event);if(unit)selectUnit(unit);});
for(const name of ['pointerover','focusin'])$('#turns').addEventListener(name,event=>{unitHoverId=mode==='move'?null:turnUnit(event)?.id||null;});
for(const name of ['pointerout','focusout'])$('#turns').addEventListener(name,event=>{const next=event.relatedTarget?.closest?.('[data-initiative-unit]');unitHoverId=mode==='move'?null:next?.dataset.initiativeUnit||null;});
$('#unit-buttons').addEventListener('focusin',event=>{unitHoverId=mode==='move'?null:event.target.closest('[data-unit]')?.dataset.unit||null;});
$('#unit-buttons').addEventListener('focusout',()=>{unitHoverId=null;});
$('#battle-view').addEventListener('mouseover',event=>{const button=event.target.closest('[data-effect]');if(button&&!button.contains(event.relatedTarget))showEffectBubble(button);});
$('#battle-view').addEventListener('mouseout',event=>{const button=event.target.closest('[data-effect]');if(button&&!button.contains(event.relatedTarget)&&!effectPinned)hideEffectBubble();});
$('#battle-view').addEventListener('focusin',event=>{const button=event.target.closest('[data-effect]');if(button)showEffectBubble(button);});
$('#battle-view').addEventListener('focusout',event=>{if(!event.target.closest('[data-effect]')?.contains(event.relatedTarget))hideEffectBubble();});
$('#battle-view').addEventListener('click',event=>{const button=event.target.closest('[data-effect]');if(button)showEffectBubble(button,true);});
document.addEventListener('click',event=>{if(!event.target.closest('[data-effect]'))hideEffectBubble();});
document.addEventListener('keydown',event=>{if(event.key==='Escape')hideEffectBubble();});
$('#popover-target').addEventListener('click',event=>{const button=event.target.closest('[data-remove-pick]');if(!button||!pending?.targets)return;event.stopPropagation();const targets=pending.targets.filter(t=>t.id!==button.dataset.removePick);if(!targets.length){resetChoice();return;}const target=targets[targets.length-1];pending={...targetPending(skillBy(pending.kind),target),targets};selected=target;confirmOpen=true;renderUI();});
$('#open-battle-report').addEventListener('click',openBattleReport);
$('#close-battle-report').addEventListener('click',()=>globalThis.RemnantUI.closeModal($('#battle-report')));
$('#action-popover').addEventListener('click',event=>event.stopPropagation());$('#confirm').addEventListener('click',execute);$('#cancel').addEventListener('click',resetChoice);$('#end-turn').addEventListener('click',endTurn);$('#restart').addEventListener('click',restartBattle);$('#again').addEventListener('click',restartBattle);$('#next-battle').addEventListener('click',()=>encounterContext?returnExploration():init());$('#speed').addEventListener('click',()=>{speed=speed===1?2:1;$('#speed span').textContent=`Tốc độ ×${speed}`;});$('#guide').addEventListener('click',()=>globalThis.RemnantUI.openModal($('#help'),$('#guide')));$('#close-help').addEventListener('click',()=>globalThis.RemnantUI.closeModal($('#help')));$('#start-help').addEventListener('click',()=>{globalThis.RemnantUI.closeModal($('#help'));});$('#character-menu').addEventListener('click',showCreator);$('#close-creator').addEventListener('click',()=>{$('#character-screen').hidden=true;if(battleLaunched)menus.show('battle');});$('#open-tree').addEventListener('click',openTree);
$('#character-form').addEventListener('submit',event=>{event.preventDefault();const name=normalizeName($('#character-name').value);if(!validName(name)){$('#character-error').textContent='Tên gồm 2–24 ký tự: chữ, số, dấu cách, gạch nối hoặc dấu nháy.';return;}if(creatorTest){if(testUnlocked)enterGame(testProfile(creationClass,name,creationGender),{test:true});return;}const level=1;requestNewGame({version:10,name,classId:creationClass,gender:creationGender,level,xp:0,ranks:{},inventoryVersion:1,gearCounts:{},loadout:[null,null,null,null],opening:{completed:false,index:0}});});$('#continue-character').addEventListener('click',()=>{const saved=savedProfile();if(saved)enterGame(saved);});
document.addEventListener('keydown',event=>{if(!hero||!$('#character-screen').hidden||$('#help').open||$('#battle-report').open||activeView!=='battle'||['INPUT','SELECT','TEXTAREA'].includes(document.activeElement.tagName))return;if(event.key==='Escape'){resetChoice();return;}if(event.key==='Enter'){if(document.activeElement.tagName==='BUTTON')return;event.preventDefault();if(pending&&!confirmOpen){confirmOpen=true;renderUI();}else execute();return;}if(event.code==='Space'&&document.activeElement.tagName!=='BUTTON'){event.preventDefault();endTurn();return;}if(event.key.toLowerCase()==='m')setMode('move');const skill=[...skills,...itemAbilities].find(item=>item?.key===event.key);if(skill)setMode(skill.id);});
$('.combat-player-panel')?.addEventListener('scroll',hideEffectBubble,{passive:true});
addEventListener('resize',scheduleArenaFit);globalThis.visualViewport?.addEventListener('resize',scheduleArenaFit);
if(typeof ResizeObserver!=='undefined'){const observer=new ResizeObserver(scheduleArenaFit);for(const selector of ['.topbar','#battle-view .page-title','#battle-view .initiative','#battle-view .context-bar','#battle-view .bottom-note'])observer.observe($(selector));}
if(typeof ResizeObserver!=='undefined')new ResizeObserver(()=>{if(hero){renderUnitButtons();if(confirmOpen)renderActionPopover();}}).observe(field);
globalThis.RemnantUI.registerPopup('effect-bubble',hideEffectBubble);globalThis.RemnantUI.registerPopup('action-popover',resetChoice);
globalThis.RemnantUI.registerPopup('new-game-confirm',closeNewGamePrompt);
globalThis.RemnantUI.registerPopup('test-server-dialog',closeTestPassword);
$('#test-server-button').addEventListener('click',openTestPassword);$('#test-server-form').addEventListener('submit',unlockTestServer);$('#cancel-test-server').addEventListener('click',()=>closeTestPassword());$('#test-server-dialog').addEventListener('click',event=>{if(event.target===$('#test-server-dialog'))closeTestPassword();});
$('#test-switch-class').addEventListener('click',showCreator);$('#test-return-normal').addEventListener('click',returnToNormal);
document.addEventListener('keydown',event=>{if($('#test-server-dialog').hidden||event.key!=='Tab')return;const first=$('#test-server-password'),last=$('#unlock-test-server').disabled?$('#cancel-test-server'):$('#unlock-test-server');if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}},true);

$('#keep-saved-game').addEventListener('click',()=>closeNewGamePrompt());$('#replace-saved-game').addEventListener('click',()=>{const next=pendingNewProfile;if(!next)return;closeNewGamePrompt(false);enterGame(next);});$('#new-game-confirm').addEventListener('click',e=>{if(e.target===$('#new-game-confirm'))closeNewGamePrompt();});
document.addEventListener('keydown',event=>{if($('#new-game-confirm').hidden||event.key!=='Tab')return;const first=$('#keep-saved-game'),last=$('#replace-saved-game');if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}},true);
$('#resume-battle').addEventListener('click',()=>{const next=resumeDestination();if(next)menus.show(next);});
$('#explore-button')?.remove();$('#return-exploration').addEventListener('click',returnExploration);
$('#leave-battle').addEventListener('click',leaveBattle);
globalThis.RemnantGame={get arena(){return A.get(arena.id);},navigate:next=>menus.show(next),exploration,launchEncounter};
prepareOpeningUI();$('#opening-scene').addEventListener('click',advanceOpening);
document.addEventListener('click',event=>{if(openingActive&&!$('#opening-scene').contains(event.target)){event.preventDefault();event.stopImmediatePropagation();}},true);
document.addEventListener('keydown',event=>{if(!openingActive)return;event.preventDefault();event.stopImmediatePropagation();if(event.key==='Enter'||event.code==='Space'||event.key===' ')advanceOpening();else if(event.key==='Tab')$('#opening-next').focus();},true);
buildTerrain();showCreator();requestAnimationFrame(frame);
}
function loadRemnantDependency(symbol,file,next){if(globalThis[symbol])return next();const loader=document.createElement('script');loader.src=file+'?v=0.54.1';loader.onload=next;document.head.append(loader);}
loadRemnantDependency('RemnantCompanionGear','companion-gear.js',()=>loadRemnantDependency('RemnantCompanions','companions.js',()=>loadRemnantDependency('RemnantPsychic','psychic.js',()=>loadRemnantDependency('RemnantMind','mind.js',()=>loadRemnantDependency('RemnantMartial','martial.js',()=>loadRemnantDependency('RemnantCaster','caster.js',startRemnantGame))))));
