(function(root){
'use strict';
const D={
 bog:{name:'Sa Lầy',polarity:'negative',power:.5,durationClock:'target'},
 wolfMark:{name:'Lang Tử Ấn',polarity:'negative'},
 bloodMoon:{name:'Huyết Nguyệt Tận Thế',polarity:'positive'},
 maternalRage:{name:'Bản Năng Hộ Tử',polarity:'positive'},
 foxFire:{name:'Hoả Hồ',bypass:{magic:.2},polarity:'negative',turns:2,durationClock:'target',tickOn:'targetStart',damageType:'magic'},
 foxSteps:{name:'Bỏng Chân',polarity:'negative',durationClock:'target'},
 foxCharm:{name:'Quyến Rũ',polarity:'negative',durationClock:'target'},
 foxBlessing:{name:'Chúc Phúc Linh Hồ',polarity:'positive',durationClock:'target'},
 foxSpirit:{name:'Hồng Hoả Hồ Ly',polarity:'positive'},
 foxFocus:{name:'Tâm Hoả Tinh Khí',polarity:'positive'},
 foxAura:{name:'Kỳ Hồ Dị Hoặc',polarity:'positive'},
 zagCharge:{name:'Điện Tích',polarity:'negative'},zagRing:{name:'Điện Hoàn',polarity:'positive'},zagField:{name:'Hạ Lôi Trận',polarity:'positive'},zagChain:{name:'Lôi Diệm',polarity:'positive'},zagStorm:{name:'Bão Điện Từ',polarity:'positive'},zagMagnet:{name:'Từ Tính',polarity:'negative',tickOn:'targetStart',damageType:'magic'},wrathStand:{name:'Thủ Thế',polarity:'positive'},wrathLine:{name:'Hộ Tuyến',polarity:'positive'},wrathDread:{name:'Trấn Uy',polarity:'negative'},wrathMight:{name:'Hùng Bá Tứ Phương',polarity:'positive'},sativaSeal:{name:'Chú Ấn',polarity:'positive'},sativaReanimation:{name:'Cải Tử Hoàn Sinh',polarity:'positive'},soulGuide:{name:'Dẫn Hồn',polarity:'negative'},soulHunt:{name:'Liệp Tức',polarity:'negative'},soulOath:{name:'Thệ Ước Xuất Hồn',polarity:'positive'},robinEscape:{name:'Thoát Ảnh',polarity:'positive'},robinBreath:{name:'Đoạt Tức',polarity:'positive'},robinShadow:{name:'Bóng Đen',polarity:'positive'},robinPursuit:{name:'Truy Huyết',polarity:'positive'},tideWave:{name:'Thuận Sóng',polarity:'positive'},tideUndertow:{name:'Nghịch Triều',polarity:'negative'},tideAccord:{name:'Hiệp Triều',polarity:'positive'},swordWard:{name:'Linh Kiếm Hộ Thân',polarity:'positive'},spatialThread:{name:'Sợi Tơ Không Gian',polarity:'positive'},lionPrideRest:{name:'Kiếm Sư Đang Hồi',polarity:'positive'},lionPride:{name:'Kiếm Sư Kiêu Hãnh',polarity:'positive'},lionFist:{name:'Lạc Sư Quyền',polarity:'positive'},goldMane:{name:'Hoàng Sư Mao Hộ',polarity:'positive'},carliaResonance:{name:'Cộng Âm',polarity:'negative'},carliaHarmony:{name:'Hợp Phách',polarity:'positive'},carliaDelay:{name:'Lưu Phách',polarity:'positive'},carliaStored:{name:'Bất lợi đang lưu',polarity:'positive'},carliaTuning:{name:'Định Âm',polarity:'positive'},carliaGuidance:{name:'Thanh Âm Dẫn Lối',polarity:'positive'},carliaDuet:{name:'Song Tấu',polarity:'positive'},carliaCoda:{name:'Miễn Tử',polarity:'positive'},brunoIntimidate:{name:'Thị Uy',polarity:'negative'},brunoTaunt:{name:'Khiêu Khích',polarity:'negative'},brunoVictory:{name:'Khí Thế Kiêu Ngạo',polarity:'positive'},brunoBlur:{name:'Nhược Thị',polarity:'negative'},brunoOpening:{name:'Sơ Hở',polarity:'negative'},brunoShatter:{name:'Phá Thế',polarity:'negative'},brunoRiposte:{name:'Đoạt Kích',polarity:'positive'},brunoPierce:{name:'Xuyên Giáp Đoạt Kích',polarity:'positive'},factoryWard:{name:'Lồng Cách Điện',polarity:'positive',turns:2},foodGingerTea:{"name": "Trà Gừng", "polarity": "positive", "food": true, "turns": 2},foodCornCake:{"name": "Bánh Ngô Mật Ong", "polarity": "positive", "food": true, "turns": 2},foodFruitCookie:{"name": "Bánh Quy Quả Khô", "polarity": "positive", "food": true, "turns": 2},foodMushroomPorridge:{"name": "Cháo Nấm Thanh Tâm", "polarity": "positive", "food": true, "turns": 2},
foodCurry:{"name": "Cơm Cari Gà", "polarity": "positive", "turns": 2, "food": true},foodSandwich:{"name": "Bánh Mỳ Kẹp Thịt", "polarity": "positive", "turns": 2, "food": true},foodFries:{"name": "Khoai Tây Chiên", "polarity": "positive", "turns": 2, "food": true},foodBatteredFish:{"name": "Cá Tẩm Bột", "polarity": "positive", "turns": 2, "food": true},foodGin:{"name": "Rượu Gin", "polarity": "positive", "turns": 2, "food": true},foodWine:{"name": "Rượu Vang", "polarity": "positive", "turns": 2, "food": true},foodMushroomChicken:{"name": "Gà Xào Nấm", "polarity": "positive", "turns": 2, "food": true},foodSashimi:{"name": "Sashimi", "polarity": "positive", "turns": 2, "food": true},
 foodStew:{"name":"Thịt Hầm Rau Củ","polarity":"positive","turns":2,"food":true},
 foodChicken:{"name":"Gà Cuộn Bắp Cải","polarity":"positive","turns":2,"food":true},
 foodSkewers:{"name":"Cá Xiên Nướng","polarity":"positive","turns":2,"food":true},
 foodGreens:{"name":"Salad Rau Củ","polarity":"positive","turns":2,"food":true},
 foodRoast:{"name":"Thịt Nướng","polarity":"positive","turns":2,"food":true},
 foodHoneyChicken:{"name":"Gà Nướng Mật Ong","polarity":"positive","turns":2,"food":true},
 foodPepperFish:{"name":"Cá Kho Tiêu","polarity":"positive","turns":2,"food":true},
 foodCabbage:{"name":"Bắp Cải Xào","polarity":"positive","turns":2,"food":true},
 foodRation:{"name":"Lương Khô","polarity":"positive","turns":2,"food":true},
 foodHoneyWine:{"name":"Rượu Mật Ong","polarity":"positive","turns":2,"food":true},
 foodBourbon:{"name":"Rượu Bourbon","polarity":"positive","turns":2,"food":true},
 mutantPoison:{name:'Dị Độc',polarity:'negative',tickOn:'targetStart',damageType:'magic',healthRatio:.025,innerScale:.025,resistLoss:.025,maxStacks:4,bypass:{magic:.25}},
 electricCharge:{name:'Điện Tích',polarity:'positive'},
 lifelineSong:{name:'Hộ Mệnh',polarity:'positive',turns:2},vanguardOath:{name:'Thệ Ước',polarity:'positive',turns:2},stormRing:{name:'Lôi Đài Dẫn Phong',polarity:'positive',turns:2},
 threat:{name:'Đe Doạ',polarity:'negative',turns:2},madness:{name:'Điên Loạn',polarity:'negative',turns:1},mindLock:{name:'Khoá Tâm Trí',polarity:'negative',power:.15},charm:{name:'Quyến Rũ',polarity:'negative',power:.15},mindVeil:{name:'Màn Che Tiềm Thức',polarity:'positive'},mindField:{name:'Giới Hạn Tâm Linh',polarity:'positive'},fieldSlow:{name:'Làm Chậm Tâm Linh',polarity:'negative',power:.5},
 psychicSword:{name:'Tâm Kiếm',polarity:'positive',turns:1,permanent:true,displayCount:'∞'},psychicWire:{name:'Tơ Săn',polarity:'positive',turns:3},psychicPincer:{name:'Kẹp Kiếm',polarity:'positive'},
 soundColor:{name:'Âm Sắc',polarity:'positive'},hiddenBlades:{name:'Bao Ám Khí',polarity:'positive'},
 deathblade:{name:'Lưỡi Đao Tử Thần',polarity:'positive'},houndBond:{name:'Nhanh Nhẹn',polarity:'positive'},darkArts:{name:'Bí Thuật Hắc Ám',polarity:'positive'},woundedRecovery:{name:'Đại Bản Cường Hóa',polarity:'positive'},
 waterMark:{name:'Thủy Ấn',polarity:'negative',turns:2},waterHarmony:{name:'Giao Hòa',polarity:'positive',stacks:1,maxStacks:2,evasion:1,magicResist:2},lifeFlow:{name:'Sinh Lưu',polarity:'positive',amount:4},tidalForce:{name:'Thủy Lực',polarity:'positive',amount:3,critBonus:3},
 disarm:{name:'Giải Giới',polarity:'negative'},challenge:{name:'Thách Thức',polarity:'positive'},elation:{name:'Đắc Ý',polarity:'positive',critBonus:10},
 courage:{name:'Dũng Khí',polarity:'positive',power:.1},
 controlImmunity:{name:'Kháng Ma Thuật',polarity:'positive'},warriorBlessing:{name:'Ban Phước',polarity:'positive',accuracy:3,missingRatio:.04,minimum:6},pull:{name:'Kéo Về',polarity:'negative',meleeRange:1.5,instant:true},
 empower:{name:'Cường Hóa',polarity:'positive',critBonus:3},stalk:{name:'Rình Rập',polarity:'positive',healthRatio:.08},deepWound:{name:'Vết Thương Sâu',polarity:'negative',tickOn:'targetStart',damageType:'true',healthRatio:.04,accuracyLoss:10,fixedDamage:true},hide:{name:'Ẩn Nấp',polarity:'positive',evasionPercent:.15,firstHitReduction:.2,guardAvailable:true},
 electricShock:{name:'Sốc Điện',polarity:'negative',power:.25},thunderArmor:{name:'Lôi Giáp',polarity:'positive',chance:45,ratio:.25,scale:1.25,distance:1.5},stormStride:{name:'Phong Lôi Thác',polarity:'positive',amount:1},
 sativaCurse:{name:'Nguyền Rủa',polarity:'negative'},soulBind:{name:'Trói Hồn',polarity:'negative',healingRatio:.02,healingMin:2},parasite:{name:'Nấm Ký Sinh',polarity:'negative',power:.25},entangle:{name:'Trói Chân',polarity:'negative'},
 soulShock:{name:'Hoảng Hồn',polarity:'negative'},soulFire:{name:'Lửa Hồn',polarity:'negative',tickOn:'targetStart',damageType:'magic',healthRatio:.075,levelDamage:true,fixedDamage:true,bypass:{magic:.25}},flourish:{name:'Hào Hoa',polarity:'positive',amount:1.5,accuracy:7},
 slow:{name:'Làm Chậm',polarity:'negative',power:.5},root:{name:'Bất Động',polarity:'negative'},stun:{name:'Choáng',polarity:'negative'},freeze:{name:'Đóng Băng',polarity:'negative'},
 bleed:{name:'Chảy Máu',polarity:'negative',tickOn:'targetStart',damageType:'physical',healthRatio:.075,fixedDamage:true,bypass:{armor:.2}},
 burn:{name:'Thiêu Đốt',polarity:'negative',tickOn:'targetStart',damageType:'magic',healthRatio:.075,fixedDamage:true,bypass:{magic:.2}},
 poison:{name:'Trúng Độc',polarity:'negative',tickOn:'targetStart',damageType:'magic',offenseRatio:.05,fixedDamage:true,bypass:{magic:.25}},
 armorBreak:{name:'Phá Giáp',polarity:'negative',power:.25},resistBreak:{name:'Giảm Kháng',polarity:'negative',power:.1},silence:{name:'Câm Lặng',polarity:'negative'},disease:{name:'Bệnh Tật',polarity:'negative'},
 accuracyDown:{name:'Uy Áp',polarity:'negative',amount:10},blind:{name:'Mù',polarity:'negative',power:.25},offBalance:{name:'Mất Thăng Bằng',polarity:'negative',power:.25},wounded:{name:'Vết Thương Hở',polarity:'negative',power:.3},chill:{name:'Tê Cóng',polarity:'negative',power:.4},paralysis:{name:'Tê Liệt',polarity:'negative'},weakness:{name:'Suy Yếu',polarity:'negative',power:.15},divineDot:{name:'Thiên Phạt',polarity:'negative',tickOn:'targetStart',damageType:'magic'},knockback:{name:'Đẩy Lùi',polarity:'negative',distance:1.5,instant:true},
 regen:{name:'Hồi Phục',polarity:'positive',tickOn:'sourceStart'},shield:{name:'Khiên Ảo',polarity:'positive'},gearArmor:{name:'Kiên Cố',polarity:'positive',power:.075},gearResist:{name:'Ma Kháng',polarity:'positive',power:.075},armorWard:{name:'Kim Giáp',polarity:'positive',power:.15},endurance:{name:'Bền Bỉ',polarity:'positive',power:.01,stacks:1},counter:{name:'Phản Đòn',polarity:'positive',chance:35},evasionBuff:{name:'Thoắt Ẩn Thoắt Hiện',polarity:'positive',amount:15},nextMove:{name:'Bước Chân Đạo Tặc',polarity:'positive',amount:3},nextStrike:{name:'Tập Kích',polarity:'positive',power:.15},enchant:{name:'Dao Cường Hoá',polarity:'positive',critBonus:10},mirage:{name:'Biến Ảnh',polarity:'positive',amount:4,stacks:0},iceArmor:{name:'Băng Giáp',polarity:'positive',scale:.25},divineBlessing:{name:'Thần Phúc',polarity:'positive',amount:16},damageWard:{name:'Thánh Quang Bảo Hộ',polarity:'positive',amount:10},arcaneMastery:{name:'Thuật Pháp Tinh Thông',polarity:'positive',power:.2,extraCost:1},precision:{name:'Ưng Nhãn Thuật',polarity:'positive',accuracy:10,critBonus:5},
 nextPierce:{name:'Tập Kích Xuyên Giáp',polarity:'positive',power:.1},healingAmp:{name:'Chuyển Hoá',polarity:'positive',power:.25},shotMark:{name:'Xạ Kích',polarity:'negative',stacks:1,maxStacks:5,permanent:true},
 reflect:{name:'Phản Chấn',trigger:'receivedHit',ratio:.15,instant:true},energyRestore:{name:'Hồi Năng Lượng',trigger:'hit',ratio:.1,instant:true}
};
Object.assign(D,{
 westRage:{name:'Cuồng Nộ Tích Tụ',polarity:'positive'},
 shadowTaken:{name:'Đoạt Bóng',polarity:'positive'},shadowLost:{name:'Mất Bóng',polarity:'negative'},
 npcStats:{name:'Cường Hóa',polarity:'positive'},preyStrike:{name:'Săn Mồi',polarity:'positive'},npcFury:{name:'Cuồng Săn',polarity:'positive'},npcPredator:{name:'Bản Năng Săn Mồi',polarity:'positive'},npcVengeance:{name:'Báo Thù',polarity:'positive'},lotusWeakness:{name:'Nhược Kháng',polarity:'negative',power:.03,stacks:1,maxStacks:4},thornScar:{name:'Thương Ngân',polarity:'negative',tickOn:'targetStart',damageType:'physical',healthRatio:.05}
});
Object.assign(D,{
 mindBurden:{name:'Nặng Nề',polarity:'negative',durationClock:'target'},
 mindFatigue:{name:'Mệt',polarity:'negative',durationClock:'target'},
 mindSkillLock:{name:'Khóa Kỹ Năng',polarity:'negative',durationClock:'target'},
 stolenMemory:{name:'Ký Ức Đánh Cắp',polarity:'positive'},
 nightmareVessel:{name:'Thế Thân Ác Mộng',polarity:'negative'},
 nightmareLink:{name:'Liên Kết Ác Mộng',polarity:'positive'}
});
const number=x=>Number(Number(x||0).toFixed(2)),pct=x=>number(x*100)+'%';
function resolve(spec){
 const id=typeof spec==='string'?spec:spec.type||spec.coreEffect||spec.effect,base=D[id];
 if(!base)throw Error('Hiệu ứng không hợp lệ: '+id);
 const e={...base,...(typeof spec==='string'?{}:spec),type:id};
 // Shared damage rules supersede old per-skill and saved damage overrides.
 if(base.bypass){
  e.bypass=id==='foxFire'&&e.foxBypass?{magic:base.bypass.magic+e.foxBypass}:base.bypass;
  e.damageType=base.damageType;
  // Before innerScale was added, snapshots used a health-only poison.
  if(id==='mutantPoison'&&spec.innerScale==null)e.healthRatio=base.healthRatio;
  if(base.fixedDamage){
   delete e.healthRatioOverride;
   e.levelDamage=!!base.levelDamage;
   if(base.offenseRatio){delete e.healthRatio;e.offenseRatio=base.offenseRatio;}
   else e.healthRatio=base.healthRatio;
  }
 }else if(base.fixedDamage){
  e.damageType=base.damageType;e.healthRatio=e.healthRatioOverride??base.healthRatio;
 }
 return e;
}
const GENERAL={
 foxSteps:'Mỗi mét di chuyển có xác suất chịu Sát thương Phép từ Irisha. Không tính dịch chuyển tức thời.',
 foxCharm:'Không thể chọn trực tiếp Irisha để tấn công. Đòn diện rộng vẫn có thể trúng cô.',
 foxBlessing:'Hồi Máu đầu lượt và tăng sát thương lên kẻ địch có Hoả Hồ.',
 foxSpirit:'Tăng 1 Nội năng mỗi lớp, tối đa 3 lớp.',
 foxFocus:'Tăng Chính xác đến hết trận mỗi khi địch mang Hoả Hồ bị hạ.',
 foxAura:'Tăng Hút máu toàn phần khi đứng trong phạm vi 3,5 m quanh Irisha.',
 zagCharge:'Tối đa 6 lớp riêng theo Zagreus. Mỗi lớp có sẵn gây thêm ST Phép theo Máu tối đa của địch khi chính người đặt đánh trúng.',zagRing:'Tăng Sức mạnh. Lần tấn công trực tiếp kế tiếp trúng đặt đủ sáu lớp lên các địch trúng rồi tiêu buff.',zagField:'Vùng đánh hai nhịp. Zagreus đứng trong vùng được thêm ST Phép khi trực tiếp đánh trúng.',zagChain:'Đòn trực tiếp đơn mục tiêu trúng nối điện tối đa hai địch khác, hụt dừng đường điện.',zagStorm:'Bão theo người, mỗi địch kiểm tra một lần mỗi chu kỳ Zagreus.',zagMagnet:'Được di chuyển trong 1.5m quanh mốc, không thể ra khỏi vòng. Phá mốc giải liên kết.',wrathStand:'Tăng Giáp, Kháng phép và hồi Máu nhận vào.',wrathLine:'Miễn kéo, đẩy và đổi vị trí cưỡng bức từ địch, kể cả khi khiên đã vỡ.',wrathDread:'Giảm sát thương của đòn trực tiếp kế tiếp trúng đồng minh khác của Wrathnar rồi tiêu dấu.',wrathMight:'Tăng phòng thủ và Né tránh. Đánh trúng tạo các lớp khiên cho đồng minh gần bên.',sativaSeal:'Địch mang Nguyền Rủa của Sativa đánh mất Máu: tiêu ấn để phản sát thương Phép, kiểm tra tái áp Nguyền Rủa rồi cấp Khiên Ảo.',sativaReanimation:'Đồng minh hồi sinh có lượt riêng và có thể được điều khiển. Tồn tại ba lượt của bản thân, không thể hồi sinh lại.',soulGuide:'Đòn trực tiếp của phe đặt dấu được thêm Chính xác. Trúng tiêu dấu, gây thêm sát thương Vật lý và cấp Khiên Ảo cho người kích.',soulHunt:'Samaira đặt thì Quỷ Cẩu kích; Quỷ Cẩu đặt thì Samaira kích. Đòn trúng tiêu dấu, gây sát thương Phép theo Máu đã mất trước đòn đánh và có thể gây Lửa Hồn.',soulOath:'Tăng Tỉ lệ chí mạng và Nhanh nhẹn sau khi Quỷ Cẩu bị hạ hoặc hết thời hạn.',robinEscape:'Tăng Né tránh đến đầu lượt Robin kế tiếp.',robinBreath:'Tăng Sức mạnh sau khi Đoạt Tức gây Giải Giới thành công.',robinShadow:'Sao chép một đòn trực tiếp mỗi lượt từ vị trí bóng vào cùng đích trong tầm.',robinPursuit:'Tăng Xuyên Giáp của đòn Vật lý trực tiếp lên mục tiêu đã chọn đến hết lượt.',tideWave:'Tăng Nội lực và Tỉ lệ chí mạng. Có Khiên Ảo khi nhận buff sẽ nhận hiệu quả gấp đôi trong cả thời hạn.',tideUndertow:'Giảm hồi Máu nhận vào, Khiên Ảo mới, Tốc độ và Né tránh; không ảnh hưởng Khiên đang có.',tideAccord:'Đòn trực tiếp đánh trúng đặt hoặc nổ Thủy Ấn của Fleurdelys, mỗi mục tiêu một lần mỗi chiêu.',swordWard:'Giảm sát thương nhận cho đồng minh đang đứng trong vùng quanh Tâm Kiếm.',spatialThread:'Tơ nối hai nguồn. Địch đầu tiên đi qua chịu đòn Phép và có thể bị Làm Chậm; sau đó tơ hồi lại.',lionPrideRest:'Nội tại đang hồi sau khi Kiếm Sư Kiêu Hãnh kết thúc.',lionPride:'Tăng Tỉ lệ chí mạng và Sát thương chí mạng sau khi kỹ năng đổi vị trí Tâm Kiếm.',lionFist:'Đòn trực tiếp đánh trúng gây thêm sát thương Phép theo Máu tối đa mục tiêu.',goldMane:'Tăng Giáp và Kháng phép. Bị đánh mất Máu khi gần Tâm Kiếm có cơ hội hồi Năng lượng.',
 mutantPoison:'Đầu lượt chịu Sát thương Phép theo Máu tối đa và Nội lực của Sativa. Bỏ qua '+pct(D.mutantPoison.bypass.magic)+' Kháng Phép. Thêm tầng làm mới thời hạn.',
 electricCharge:'Tăng sát thương Phép khi đánh trúng theo số lớp và Máu tối đa của địch. Đòn trúng thêm lớp và làm mới thời lượng.',
 lifelineSong:'Hồi Máu khi đồng đội được liên kết sống sót sau một đòn đánh.',vanguardOath:'Wrathnar gánh một phần sát thương nhận vào thay cho đồng đội ở gần.',stormRing:'Vùng sấm sét đánh kẻ địch bị đẩy hoặc kéo qua rìa.',
 threat:'Tích lũy dấu ấn tâm linh của người gây hiệu ứng. Đủ lớp sẽ tiêu hao toàn bộ và gây Điên Loạn; thêm lớp làm mới thời lượng chung.',madness:'Di chuyển mất kiểm soát và tự đánh thường đơn vị gần nhất trong tầm, bất kể phe. Chỉ dùng Action đang có, không dùng kỹ năng hoặc vật phẩm; vẫn chịu khống chế khác.',mindLock:'Giảm Kháng phép và Chính xác.',charm:'Không thể tấn công người gây hiệu ứng và giảm sát thương gây ra. Không đổi phe; vẫn bị tác động bởi Điên Loạn.',mindVeil:'Tăng Né tránh. Lần né thành công đầu tiên trong mỗi lần thi triển hồi Năng lượng; lớp tăng Né tránh vẫn tiếp tục tồn tại.',mindField:'Vùng tâm linh cố định ngăn kẻ địch đi qua biên giới bằng di chuyển, đẩy/kéo hoặc dịch chuyển. Đồng minh và đòn đánh đi qua bình thường. Kẻ địch bên trong bị làm chậm; người tạo vùng nhận Khiên Ảo ở lần đầu vào vùng.',fieldSlow:'Giảm tốc độ khi đứng trong vùng tâm linh của đối thủ; mất ngay khi vùng kết thúc hoặc rời vùng.',
 psychicSword:'Kiếm ảo tồn tại suốt trận, giữ nguyên khi Cynthia đi bộ. Chọn Tâm Kiếm rồi Di chuyển để đặt kiếm ở điểm trống trong 4 m quanh Cynthia. Mỗi lượt được điều khiển kiếm di chuyển một lần, không tốn Action, Bonus Action hay quãng đường đi bộ.',psychicWire:'Đường tơ cố định kích hoạt lên đối thủ đầu tiên di chuyển hoặc bị đẩy/kéo cắt qua; biến mất sau một lần kích hoạt.',psychicPincer:'Đối thủ bị Cynthia và Tâm Kiếm kẹp từ hai phía, cho phép kỹ năng phù hợp nhận lợi thế tấn công.',
 soundColor:'Tích lớp khi gây sát thương. Đủ ba lớp, đòn đánh trúng kế tiếp tăng sát thương và hồi Năng lượng đã mất.',hiddenBlades:'Tăng Sát thương chí mạng trong lượt tiếp theo sau khi né thành công.',
 deathblade:'Tăng sát thương của đòn đánh hoặc kỹ năng tấn công đầu tiên. Tiêu hao khi tung đòn, kể cả bị né; kỹ năng nhiều nhát hoặc nhiều mục tiêu hưởng trong cả lần thi triển.',houndBond:'Tăng Tỉ lệ chí mạng khi Quỷ Cẩu do bản thân triệu hồi còn cùng tham chiến.',darkArts:'Mỗi kẻ địch còn sống mang ít nhất một hiệu ứng bất lợi do bản thân gây ra cho một lớp tăng Nội lực. Mất lớp khi không còn bất lợi của bản thân trên kẻ địch đó.',woundedRecovery:'Tăng lượng hồi Máu nhận vào từ mọi nguồn theo các mốc Máu đã mất. Không tăng Khiên Ảo.',
 waterMark:'Đòn phù hợp của người đặt dấu hoặc đồng minh mang Hiệp Triều có thể kích nổ dấu. Đánh trượt giữ nguyên dấu.',waterHarmony:'Tăng Né tránh và Kháng phép theo số lớp. Nhận thêm lớp làm mới thời lượng chung.',lifeFlow:'Tăng Hút máu toàn phần. Hiệu ứng cùng tên không cộng dồn; thi triển lại làm mới thời lượng.',tidalForce:'Tăng Nội lực và Tỉ lệ chí mạng. Kích hoạt Thủy Ấn của bản thân khi hiệu ứng còn tồn tại sẽ kéo dài thời lượng. Hiệu ứng cùng tên không cộng dồn chỉ số; thi triển lại làm mới thời lượng.',
 disarm:'Không thể đánh thường; vẫn có thể dùng kỹ năng, di chuyển và vật phẩm.',challenge:'Tăng Né tránh riêng trước đối thủ được đánh dấu. Né thành công đòn của đối thủ đó cho Đắc Ý. Không buộc đối thủ phải tấn công người thi triển.',elation:'Tăng Tỉ lệ chí mạng cho đòn đánh thường hoặc kỹ năng sát thương đơn mục tiêu kế tiếp; tiêu hao khi tung đòn, kể cả bị né. Không cộng dồn.',
 courage:'Tăng Sức mạnh và Nội lực. Hiệu ứng cùng tên không cộng dồn; thi triển lại làm mới thời lượng.',
 controlImmunity:'Ngăn nhận mới các hiệu ứng khống chế di chuyển, hành động và câm lặng; không xóa hiệu ứng đã có và không miễn sát thương hay các bất lợi khác.',warriorBlessing:'Đòn đánh thường và kỹ năng được tăng Chính xác và gây thêm sát thương Phép theo Máu đã mất của từng kẻ địch trước khi bị đánh trúng. Áp dụng cả kỹ năng nhiều mục tiêu.',pull:'Kéo mục tiêu về tầm cận chiến của người thi triển; dừng trước vật cản hoặc đơn vị khác.',
 empower:'Tăng Tỉ lệ chí mạng.',stalk:'Đòn tấn công kế tiếp gây thêm sát thương Phép theo Máu tối đa mục tiêu nếu trúng. Tiêu hao khi ra đòn, kể cả bị né. Kỹ năng nhiều đao chỉ áp dụng cho đao đầu tiên.',deepWound:'Nhận sát thương Chuẩn theo Máu tối đa ở đầu lượt và giảm Chính xác. Sát thương chịu Giảm thương.',hide:'Tăng Né tránh. Giảm sát thương của đòn đánh trúng đầu tiên nhận vào; đòn né không tiêu hao lớp giảm sát thương. Tăng Né tránh vẫn còn sau khi lớp bảo vệ bị dùng.',
 electricShock:'Không thể sử dụng Bonus Action và giảm sát thương đòn đánh, kỹ năng tấn công gây ra.',thunderArmor:'Khi bị đánh trúng, có khả năng phản lại sát thương Phép và đẩy kẻ tấn công ra xa. Không kích hoạt chuỗi phản công.',stormStride:'Tăng quãng đường di chuyển và Nhanh nhẹn; tái áp làm mới, không cộng dồn.',
 sativaCurse:'Khi đánh trúng người đặt lời nguyền, kẻ bị nguyền nhận sát thương Phép theo sát thương thực vừa gây ra, Máu tối đa của chính nó và Nội lực người đặt lời nguyền. Không kích hoạt chuỗi phản công.',soulBind:'Mỗi lần mất Máu do sát thương, hồi Máu cho người đặt liên kết theo Máu tối đa của người đó. Không hồi cho người đã bị hạ gục.',parasite:'Giảm Nội năng và tăng Năng lượng tiêu hao của kỹ năng chủ động. Không tăng giá đánh thường hoặc vật phẩm.',entangle:'Không thể di chuyển; vẫn có thể đánh thường và dùng kỹ năng trong tầm.',
 soulShock:'Trần Máu còn 70%. Tạm giữ 30% trần Máu ban đầu, chỉ lấy đến ngưỡng 10% khi áp. Hết hoặc giải trừ trả đúng Máu đã giữ, không phải hồi Máu và không hồi sinh. Áp lại chỉ làm mới thời hạn.',soulFire:'Đầu lượt chịu Sát thương Phép bằng '+pct(D.soulFire.healthRatio)+' Máu tối đa cộng cấp mục tiêu. Bỏ qua '+pct(D.soulFire.bypass.magic)+' Kháng Phép.',flourish:'Tăng quãng đường di chuyển và Chính xác.',
 slow:'Giảm khả năng di chuyển.',root:'Không thể di chuyển; vẫn có thể đánh thường và dùng kỹ năng trong tầm.',stun:'Không thể di chuyển hoặc sử dụng Action và Bonus Action.',freeze:'Không thể di chuyển hoặc sử dụng Action và Bonus Action.',
 bleed:'Đầu lượt chịu Sát thương Vật lý bằng '+pct(D.bleed.healthRatio)+' Máu tối đa. Bỏ qua '+pct(D.bleed.bypass.armor)+' Giáp.',
 burn:'Đầu lượt chịu Sát thương Phép bằng '+pct(D.burn.healthRatio)+' Máu tối đa. Bỏ qua '+pct(D.burn.bypass.magic)+' Kháng Phép.',
 poison:'Đầu lượt chịu Sát thương Phép theo Sức mạnh và Nội lực của người gây độc. Bỏ qua '+pct(D.poison.bypass.magic)+' Kháng Phép.',
 armorBreak:'Giảm Giáp.',resistBreak:'Giảm Kháng phép.',silence:'Không thể dùng kỹ năng chủ động; vẫn được đánh thường, di chuyển và dùng vật phẩm.',disease:'Không thể hồi máu hoặc nhận hồi máu, bao gồm hút máu.',accuracyDown:'Giảm Chính xác, có giới hạn tối thiểu.',blind:'Giảm Chính xác.',offBalance:'Giảm Né tránh.',wounded:'Giảm lượng hồi máu nhận vào; không giảm Khiên Ảo.',chill:'Giảm lượng hồi máu nhận vào; không giảm Khiên Ảo.',paralysis:'Không thể sử dụng Bonus Action; vẫn được di chuyển và dùng Action.',weakness:'Giảm sát thương gây ra và tăng sát thương nhận vào.',divineDot:'Nhận sát thương Phép ở đầu lượt nạn nhân; chịu Kháng phép và Giảm thương.',knockback:'Đẩy mục tiêu ra xa; dừng trước vật cản hoặc đơn vị khác.',
 regen:'Hồi Máu ở đầu lượt của người thi triển.',shield:'Nhận một lớp máu ảo giúp chống đỡ một lượng sát thương nhất định trước khi mất Máu.',gearArmor:'Tăng Giáp sau khi né đòn.',gearResist:'Tăng Kháng phép sau khi né đòn.',armorWard:'Tăng Giáp và Kháng phép.',endurance:'Tích lũy Giáp và Kháng phép khi bị đánh trúng. Cộng lớp không làm mới thời lượng; sau khi hết cần chờ hồi trước khi tích lũy lại.',counter:'Có khả năng phản công bằng đòn đánh thường khi bị đánh trúng trong phạm vi cận chiến. Không tạo chuỗi phản công.',evasionBuff:'Tăng Né tránh.',nextMove:'Tăng quãng đường di chuyển ngay khi nhận hiệu ứng.',nextStrike:'Tăng sát thương của đòn đánh hoặc kỹ năng đơn mục tiêu kế tiếp; tiêu hao khi ra đòn.',enchant:'Tăng Sát thương chí mạng và cho phép gây Suy Yếu khi đánh trúng. Suy Yếu giảm sát thương gây ra và tăng sát thương nhận vào.',mirage:'Mỗi lần đánh trúng hoặc né thành công tích lũy Chính xác và Né tránh. Các lớp mất khi hiệu ứng kết thúc.',iceArmor:'Phản sát thương Phép khi bị đánh trúng; không kích hoạt chuỗi phản sát thương.',divineBlessing:'Đòn đánh và kỹ năng đơn mục tiêu đánh trúng gây thêm sát thương Phép.',damageWard:'Giảm toàn bộ sát thương nhận vào.',arcaneMastery:'Tăng Nội lực, đồng thời tăng giá Năng lượng của các kỹ năng chủ động đã học; đánh thường và vật phẩm không chịu phụ phí.',precision:'Tăng Tỉ lệ chí mạng và Sát thương chí mạng.',nextPierce:'Đòn đánh hoặc kỹ năng đơn mục tiêu kế tiếp bỏ qua một phần Giáp; tiêu hao khi ra đòn.',healingAmp:'Tăng lượng hồi Máu nhận vào từ mọi nguồn, bao gồm hút máu.',shotMark:'Đánh thường và Chú Xạ Tiễn của người đặt dấu gây thêm sát thương Vật lý lên mục tiêu mang dấu. Các lớp tồn tại đến khi trận đấu kết thúc.',reflect:'Phản lại một phần Máu thực mất bằng cùng loại sát thương; không tạo chuỗi phản lại.',energyRestore:'Hồi một phần Năng lượng đang thiếu khi đánh trúng.'
};
Object.assign(GENERAL,{westRage:'Đủ 3 tầng, đòn trúng tiếp theo chắc chắn chí mạng.',factoryWard:'Tăng Kháng phép và giảm xác suất nhận hiệu ứng bất lợi.',npcStats:'Tăng các chỉ số của đơn vị trong thời gian hiệu lực.',preyStrike:'Tăng sát thương lần tấn công trúng tiếp theo; không tiêu hao khi bị né.',npcFury:'Tăng sát thương gây ra trong thời gian hiệu lực.',npcPredator:'Đòn đánh và kỹ năng gây thêm sát thương theo Máu tối đa của đối thủ.',npcVengeance:'Tăng Sức mạnh và Tỉ lệ chí mạng khi một đồng minh bị hạ; cộng dồn tới hết trận.',lotusWeakness:'Giảm Kháng phép theo số lớp. Nhận lớp mới làm mới thời lượng; hết hiệu lực mất toàn bộ lớp.',thornScar:'Giảm Chính xác và chịu sát thương Vật lý theo Máu tối đa ở đầu lượt.'});
Object.assign(GENERAL,{"foodStew":"Tăng Sức mạnh. Chỉ nhận hiệu ứng từ một món ăn; dùng món khác thay thế, dùng lại làm mới thời hạn.","foodChicken":"Tăng Nội lực. Chỉ nhận hiệu ứng từ một món ăn; dùng món khác thay thế, dùng lại làm mới thời hạn.","foodSkewers":"Tăng Tỉ lệ chí mạng và Sát thương chí mạng. Chỉ nhận hiệu ứng từ một món ăn; dùng món khác thay thế, dùng lại làm mới thời hạn.","foodGreens":"Tăng Giáp và Kháng phép. Chỉ nhận hiệu ứng từ một món ăn; dùng món khác thay thế, dùng lại làm mới thời hạn.","foodRoast":"Tăng Sức mạnh. Chỉ nhận hiệu ứng từ một món ăn; dùng món khác thay thế, dùng lại làm mới thời hạn.","foodHoneyChicken":"Tăng Nội lực. Chỉ nhận hiệu ứng từ một món ăn; dùng món khác thay thế, dùng lại làm mới thời hạn.","foodPepperFish":"Tăng Tỉ lệ chí mạng và Sát thương chí mạng. Chỉ nhận hiệu ứng từ một món ăn; dùng món khác thay thế, dùng lại làm mới thời hạn.","foodCabbage":"Tăng Giáp và Kháng phép. Chỉ nhận hiệu ứng từ một món ăn; dùng món khác thay thế, dùng lại làm mới thời hạn.","foodRation":"Tăng Nội năng và Hút máu toàn phần. Chỉ nhận hiệu ứng từ một món ăn; dùng món khác thay thế, dùng lại làm mới thời hạn.","foodHoneyWine":"Tăng Sức mạnh và Nội lực, giảm Chính xác. Chỉ nhận hiệu ứng từ một món ăn; dùng món khác thay thế, dùng lại làm mới thời hạn.","foodBourbon":"Tăng Giảm thương, giảm Né tránh. Chỉ nhận hiệu ứng từ một món ăn; dùng món khác thay thế, dùng lại làm mới thời hạn."});
Object.assign(GENERAL,{"foodCurry": "Đòn đánh thường cận chiến trúng mục tiêu gây thêm sát thương Vật lý theo Máu đã mất của đối phương.", "foodSandwich": "Đòn đánh hoặc kỹ năng tầm xa trúng mục tiêu gây thêm sát thương Phép theo Máu tối đa của đối phương.", "foodFries": "Tăng Né tránh.", "foodBatteredFish": "Tăng Hút máu toàn phần và hồi Máu nhận vào từ mọi nguồn.", "foodGin": "Tăng Giáp, Kháng phép và Né tránh; giảm Sức mạnh và Nội lực.", "foodWine": "Giảm Nội năng nhưng không làm tăng một chỉ số vốn thấp.", "foodMushroomChicken": "Tăng Sức mạnh.", "foodSashimi": "Tăng Nội lực."});
Object.assign(GENERAL,{"foodGingerTea": "Tăng Nội năng.", "foodCornCake": "Nhận Khiên Ảo chống đỡ sát thương và tăng Chính xác.", "foodFruitCookie": "Tăng Sát thương chí mạng.", "foodMushroomPorridge": "Tăng Kháng phép."});
Object.assign(GENERAL,{
 mindBurden:'Giảm Nội năng. Mỗi mét tự di chuyển kiểm tra Mệt riêng, kể cả qua nhiều lệnh di chuyển.',
 mindFatigue:'Không thể tự di chuyển tiếp và mất Bonus Action chưa sử dụng đến hết lượt hiện tại.',
 mindSkillLock:'Kỹ năng được chỉ định không thể thi triển đến hết lượt kế tiếp của mục tiêu. Không tạo hồi chiêu.',
 stolenMemory:'Trong đúng lượt kế tiếp, thay ô Đánh Cắp Ký Ức bằng bản sao dùng một lần. Giữ nguyên chi phí và loại hành động.',
 nightmareVessel:'Nhận một phần sát thương của Anastasia sau giảm trừ và Khiên Ảo. Phần chuyển không giảm trừ hoặc hấp thụ lần hai.',
 nightmareLink:'Chuyển một phần sát thương sau Khiên Ảo sang Thế Thân còn sống. Không tạo chuỗi chuyển sát thương.'
});
function describe(spec){const e=resolve(spec);
 if(e.type==='bog')return 'Giảm 50% tốc độ di chuyển. Thời gian được làm mới khi còn đứng trong bùn.';
 if(e.type==='wolfMark')return 'Bầy sói ưu tiên tấn công. Khi ít nhất 2 sói ở trong 1,5 m, nhận thêm 15% sát thương từ chúng.';
 if(e.type==='bloodMoon')return 'Tăng '+(e.amount??15)+' điểm Hút Máu Toàn Phần và 5% Chính Xác.';
 if(e.type==='maternalRage')return 'Mỗi tầng tăng 10% Sức Mạnh và 5% tốc độ di chuyển đến hết trận.';
 if(e.type==='foxFire')return 'Đầu lượt chịu Sát thương Phép theo Máu đã mất, tối thiểu theo Nội lực của Irisha. Bỏ qua '+pct(e.bypass.magic)+' Kháng Phép.';
 if(e.mealId)return root.RemnantKitchen.dishes[e.mealId]?.description;if(e.type==='npcStats'){const names={strength:'Sức mạnh',armor:'Giáp',magicResist:'Kháng phép',evasion:'Né tránh',accuracy:'Chính xác',speed:'Tốc độ',critChance:'Tỉ lệ chí mạng',armorPenetration:'Xuyên Giáp',omniVamp:'Hút máu toàn phần'},keys=[...new Set([...Object.keys(e.statFlat||{}),...Object.keys(e.statPercent||{})])];if(keys.length)return 'Tăng '+keys.map(k=>names[k]||k).join(' và ')+' trong thời gian hiệu lực.';}if(e.type==='precision'&&e.accuracy>0)return 'Tăng Chính xác và khả năng chí mạng.';return root.RemnantCarlia?.effectDescription(e.type)||root.RemnantBruno?.effectDescription(e.type)||GENERAL[e.type];}
function details(spec){const e=resolve(spec),n=number;if(e.type.startsWith('meal:'))return root.RemnantKitchen.dishes[e.type.slice(5)]?.role;switch(e.type){
 case 'foxFire':{
  const minimum=e.minimumDamage??(e.sourceOffense&&root.RemnantIrisha.markMinimum(e,e.sourceOffense));
  return pct(e.missingRatio)+' Máu đã mất · Tối thiểu '+(minimum!=null?Math.max(1,Math.floor(minimum+1e-9))+' Sát thương Phép':pct(e.scale)+' Nội lực');
 }
 case 'foxSteps':return e.procChance+'% mỗi mét · '+pct(e.scale)+' Nội lực';
 case 'foxCharm':return 'Không thể chọn '+e.sourceName+' để tấn công';
 case 'foxBlessing':return 'Hồi '+pct(e.healingRatio)+' Máu tối đa · +'+pct(e.power)+' sát thương lên địch có Hoả Hồ';
 case 'foxSpirit':return '+'+e.stacks+' Nội năng';
 case 'foxFocus':return '+'+pct(e.power*e.stacks)+' Chính xác';
 case 'foxAura':return '+'+e.amount+'% Hút máu toàn phần';
 case 'zagCharge':return `${e.stacks}/6 lớp · ${pct((e.healthRatio??.015)*(e.stacks||0))} Máu tối đa ST Phép thêm`;case 'zagRing':return `+${pct(e.power)} Sức mạnh · Đòn trúng kế tiếp đặt đủ 6 lớp`;case 'zagChain':return `${pct(e.scale)} Nội lực ST Phép mỗi chặng · ${e.chance}% đặt lớp`;case 'zagField':return `R1.8m · Đánh hai nhịp · +${pct(e.bonus)} Nội lực ST Phép khi đứng trong vùng`;case 'zagStorm':return `R1.8m theo người · ${e.chance}% Phá Giáp / Giảm Kháng`;case 'zagMagnet':return `R1.5m quanh mốc · ${pct(e.healthRatio)} Máu tối đa ST Phép mỗi đầu lượt`;case 'sativaSeal':return `${pct(e.reflect)} Máu thực mất thành ST Phép · ${n(e.chance)}% tái áp Nguyền Rủa`;case 'sativaReanimation':return `${e.displayCount||e.turns} lượt riêng còn lại`;case 'soulGuide':return `+${n(e.accuracy)} Chính xác · Thêm Vật lý và Khiên Ảo theo Samaira`;case 'soulHunt':return `${e.setterName||'Nguồn đặt'} đặt · ${pct(e.health)} Máu đã mất thành ST Phép · ${n(e.fireChance)}% Lửa Hồn`;case 'soulOath':return `+${n(e.crit)} điểm % Chí mạng · +${n(e.agility)} Nhanh nhẹn`;case 'robinEscape':case 'robinBreath':return `+${n(e.amount)} ${e.type==='robinEscape'?'Né tránh':'Sức mạnh'}`;case 'robinShadow':return `${pct(e.power)} sát thương trực tiếp · Một lần mỗi lượt`;case 'robinPursuit':return `+${n(e.ignore)} điểm % Xuyên Giáp · ${e.targetName||'Mục tiêu được chọn'}`;case 'tideWave':return `+${pct(e.power)} Nội lực · +${n(e.power*100)} điểm % Chí mạng`;case 'tideUndertow':return `−${pct(e.recovery)} hồi Máu và Khiên mới · −${pct(e.slow)} Tốc độ · −${n(e.evasionLoss)} Né tránh`;case 'tideAccord':return 'Đặt hoặc nổ Thủy Ấn · Theo Nội lực Fleurdelys';case 'swordWard':return `R${e.radius||2}m · −${pct(e.power)} sát thương nhận`;case 'spatialThread':return e.cooldown?`Hồi ${e.cooldown} lượt`:`${pct(e.health)} Máu tối đa thành ST Phép · ${n(e.chance)}% Làm Chậm 30%`;case 'lionPrideRest':return `Hồi ${e.cooldown} lượt`;case 'lionPride':return `+${n(e.statFlat?.critChance)} điểm % Tỉ lệ chí mạng · +${n(e.statFlat?.critDamage)} điểm % ST chí mạng`;case 'lionFist':return `${pct(e.power)} Máu tối đa mục tiêu thành ST Phép`;case 'goldMane':return `+${pct(e.power)} Giáp và Kháng phép · ${n(e.chance)}% hồi ${n(e.energy)} Năng lượng`;
 case 'carliaResonance':return `+${pct(e.power)} Nội lực nguồn thành ST Phép · ${n(e.slowChance)}% Làm Chậm 20%`;
 case 'wrathStand':return `+${pct(e.defense)} Giáp / Kháng phép · +${pct(e.healing)} hồi Máu nhận vào`;
 case 'wrathLine':return 'Miễn di chuyển cưỡng bức do địch gây';
 case 'wrathDread':return `−${pct(e.power)} sát thương của đòn trực tiếp trúng đồng minh khác của Wrathnar`;
 case 'wrathMight':return `+${pct(e.defense)} Giáp / Kháng phép · +${n(e.evasion)} Né tránh · Khiên ${pct(e.ratio)} sát thương, tối đa ${pct(e.cap)} Máu tối đa Wrathnar mỗi lớp`;
 case 'carliaHarmony':return `+${pct(e.power)} Nội lực · +${n(e.internalEnergy)} Nội năng`;
 case 'carliaDelay':return `Hoãn bất lợi hợp lệ đầu tiên qua lượt kế tiếp · Hồi ${n(e.flat)} + ${pct(e.innerPower)} Nội lực nguồn`;
 case 'carliaStored':return `${e.effectName||'Bất lợi'} · Áp sau khi kết thúc lượt kế tiếp`;
 case 'carliaTuning':return `+${n(e.penetration)} điểm % Xuyên Giáp / Xuyên Kháng phép · +${pct(e.received)} hồi Máu và Khiên mới nhận`;
 case 'carliaGuidance':return `+1m Tốc độ · +${n(e.accuracy)} Chính xác`;
 case 'carliaDuet':return `Một Âm Ba nối sau kỹ năng đơn thể trúng · +${n(e.accuracy)} Chính xác riêng`;
 case 'carliaCoda':return `+${pct(e.power)} Giáp / Kháng phép · Cứu một hit chí tử ở 1 Máu`;
 case 'brunoIntimidate':return `−${n(e.accuracy)} Chính xác · −25% Tốc độ`;
 case 'brunoBlur':return `−${n(e.accuracy)} Chính xác · −${pct(e.power)} tầm chọn đòn tấn công · Sàn 1.5m`;
 case 'brunoTaunt':return `Buộc tấn công ${e.sourceName||'Bruno de la Fluente'} · −${pct(e.power)} sát thương · ${e.turns} lượt`;
 case 'brunoVictory':return `+${pct(e.power)} Sức mạnh · Đến hết trận`;
 case 'brunoOpening':return `Đồng minh khác bỏ qua thêm ${pct(e.power)} Giáp ở đòn Vật lý đơn thể trúng kế tiếp`;
 case 'brunoShatter':return `−${pct(e.power)} Giáp · −${n(e.evasion)} Né tránh`;
 case 'brunoRiposte':return `${n(e.chance)}% chặn · Phản ${pct(e.reflect)} Vật lý · Hồi ${n(e.energy)} Năng lượng · +${n(e.penetration)} điểm % Xuyên Giáp`;
 case 'brunoPierce':return `+${n(e.amount)} điểm % Xuyên Giáp`;
 case 'mindBurden':return `−${pct(e.power)} Nội năng · ${n(e.fatigueChance)}% Mệt mỗi 1m · Tối đa 1 lần Mệt/lượt`;
 case 'mindFatigue':return 'Chặn tự di chuyển và Bonus Action còn lại trong lượt';
 case 'mindSkillLock':return `Khóa: ${e.skillName||'kỹ năng được chọn'} · Qua hết lượt kế tiếp của mục tiêu`;
 case 'stolenMemory':return `${e.skillName||'Ký ức'} · Chỉ dùng trong lượt kế tiếp · Một lần`;
 case 'nightmareVessel':case 'nightmareLink':return `Thế Thân nhận ${pct(e.power)} · Anastasia nhận ${pct(1-e.power)}`;
 case 'foodGingerTea':return '+2 Nội năng';
 case 'foodCornCake':return `Khiên ${number(e.amount||0)} · +5 Chính xác`;
 case 'foodFruitCookie':return '+10% Sát thương chí mạng';
 case 'foodMushroomPorridge':return '+15% Kháng phép';
 case 'foodCurry':return "+6% Máu đã mất đối phương, sát thương Vật lý trên đòn thường ≤1.5m";
 case 'foodSandwich':return "+4.5% Máu tối đa đối phương, sát thương Phép trên đòn trúng >1.5m";
 case 'foodFries':return "+5 Né tránh";
 case 'foodBatteredFish':return "+2.5% Hút máu toàn phần · +10% hồi Máu nhận vào";
 case 'foodGin':return "+15% Giáp, Kháng phép, Né tránh · −7.5% Sức mạnh, Nội lực";
 case 'foodWine':return "−3 Nội năng · Không giảm dưới 5";
 case 'foodMushroomChicken':return "+18 Sức mạnh";
 case 'foodSashimi':return "+18 Nội lực";
 case 'foodStew':return "+8 Sức mạnh";
 case 'foodChicken':return "+8 Nội lực";
 case 'foodSkewers':return "+7.5% Tỉ lệ chí mạng · +10% Sát thương chí mạng";
 case 'foodGreens':return "+7 Giáp · +7 Kháng phép";
 case 'foodRoast':return "+15 Sức mạnh";
 case 'foodHoneyChicken':return "+15 Nội lực";
 case 'foodPepperFish':return "+12.5% Tỉ lệ chí mạng · +20% Sát thương chí mạng";
 case 'foodCabbage':return "+12 Giáp · +12 Kháng phép";
 case 'foodRation':return "+3 Nội năng · +3% Hút máu toàn phần";
 case 'foodHoneyWine':return "+10% Sức mạnh · +10% Nội lực · −10 Chính xác · Không giảm dưới 10";
 case 'foodBourbon':return "+4% Giảm thương · −10 Né tránh · Không giảm dưới 10";
 case 'factoryWard':return (e.statPercent?.magicResist?'+'+pct(e.statPercent.magicResist)+' Kháng phép · ':'')+'−'+pct(e.statusResistance??.35)+' xác suất nhận hiệu ứng bất lợi';case 'npcStats':case 'npcVengeance':return [...Object.entries(e.statPercent||{}).map(([k,v])=>`+${pct(v)} ${{strength:'Sức mạnh',armor:'Giáp',magicResist:'Kháng phép',evasion:'Né tránh',accuracy:'Chính xác'}[k]||k}`),...Object.entries(e.statFlat||{}).map(([k,v])=>`+${number(v)}${['critChance','armorPenetration','omniVamp'].includes(k)?'%':''} ${{speed:'Tốc độ',evasion:'Né tránh',critChance:'Tỉ lệ chí mạng',armorPenetration:'Xuyên Giáp',omniVamp:'Hút máu toàn phần'}[k]||k}`)].join(' · ');
 case 'preyStrike':return `+${pct(e.power)} sát thương ở lần đánh trúng kế tiếp`;
 case 'npcFury':return `+${pct(e.power)} sát thương${e.executePower?` · +${pct(e.executePower)} nếu địch dưới 35% Máu`:''}`;
 case 'npcPredator':return `+${pct(e.healthRatio)} Máu tối đa đối thủ, sát thương Vật lý mỗi đòn`;
 case 'lotusWeakness':return `−${pct(e.power*(e.stacks||1))} Kháng phép · ${e.stacks||1}/${e.maxStacks} lớp`;
 case 'thornScar':return '−12% Chính xác · 5% Máu tối đa mỗi lượt, sát thương Vật lý';

 case 'threat':return `${e.stacks||1}/3 lớp`;case 'madness':return 'Đòn tự động gây 50% sát thương đòn đánh thường';case 'mindLock':return `−${pct(e.power)} Kháng phép và Chính xác`;case 'charm':return '−15% sát thương · Không tấn công người gây hiệu ứng';case 'mindVeil':return `+${n(e.amount)} Né tránh · ${e.refundAvailable?`Lần né đầu hồi ${pct(e.refundRatio)} Năng lượng tối đa`:'Đã hồi Năng lượng'}`;case 'mindField':return `R ${n(e.radius)} m · −50% Tốc độ kẻ địch bên trong · Khiên ${n(e.shieldAmount)} Máu${e.shieldGranted?' · Đã nhận Khiên':''}`;case 'fieldSlow':return '−50% Tốc độ';
 case 'mutantPoison':{
  const layers=e.stacks||1;
  const value=e.dotAmount==null?pct(e.healthRatio*layers)+' Máu tối đa và '+pct(e.innerScale*layers)+' Nội lực của Sativa':Math.max(1,Math.floor(e.dotAmount+1e-9))+' Sát thương Phép';
  return layers+'/'+e.maxStacks+' tầng · '+value+' mỗi lượt · −'+pct(e.resistLoss*layers)+' Kháng Phép';
 }
 case 'electricCharge':return `${e.stacks}/${e.maxStacks} lớp · ${pct(e.healthRatio*e.stacks)} Máu tối đa địch, sát thương Phép thêm khi trúng`;
 case 'lifelineSong':return `${e.flat} + ${pct(e.ratio)} Máu đã mất · Một lần mỗi chu kỳ lượt`;
 case 'vanguardOath':return `${pct(e.ratio)} sát thương · Trong ${n(e.range)} m · Một lần`;
 case 'stormRing':return `R ${n(e.radius)} m · Giảm ${pct(e.slow)} Tốc độ · Một lần mỗi lượt Zagreus`;
 case 'psychicSword':return Number.isFinite(e.x)?`Vị trí ${n(e.x)}, ${n(e.y)} m`: "";case 'psychicWire':return e.a?`Dài ${n(Math.hypot(e.b.x-e.a.x,e.b.y-e.a.y))} m · 1 lần kích hoạt`: "";case 'psychicPincer':return "Tầm mỗi nguồn 1.5 m · Góc tối thiểu 120°";
 case 'waterMark':return 'Đòn của người đặt dấu hoặc Hiệp Triều'+(e.fleurAccuracy?e.fleurAidUsed?' · Đã dùng Chính xác đồng minh':` · Đòn đầu đồng minh +${n(e.fleurAccuracy)} Chính xác`:'');case 'waterHarmony':return `+${e.evasion*e.stacks} Né tránh · +${e.magicResist*e.stacks} Kháng phép · ${e.stacks}/2 lớp`;case 'lifeFlow':return `+${n(e.amount)} điểm % Hút máu toàn phần`;case 'tidalForce':return `+${n(e.amount)} Nội lực · +${n(e.critBonus)} điểm % Tỉ lệ chí mạng`;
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
 case 'stormStride':return `+${n(e.amount)} m · +${n(e.agility||0)} Nhanh nhẹn`;
 case 'sativaCurse':return `${pct(e.ratio)} sát thương thực vừa gây ra + ${pct(e.retaliationHealth)} Máu tối đa kẻ tấn công + ${Math.max(1,Math.floor(e.retaliationAmount||0))} sát thương Phép`;
 case 'soulBind':return `Hồi ${pct(e.healingRatio)} Máu tối đa người đặt liên kết, tối thiểu ${e.healingMin} Máu mỗi lần`;
 case 'parasite':return `−${pct(e.power)} Nội năng · +${pct(e.power)} Năng lượng tiêu hao`;
 case 'soulShock':return e.healthHold?`Trần Máu còn 70% · Đang giữ ${e.healthHold.amount>0?Math.max(1,Math.floor(e.healthHold.amount)):0} Máu`:'Trần Máu còn 70% · Tạm giữ 30% Máu tối đa, dừng ở 10% khi áp';case 'soulFire':return `${pct(e.healthRatio)} Máu tối đa cộng cấp mục tiêu thành Sát thương Phép mỗi lượt`;case 'flourish':return `+${n(e.amount)} m · +${n(e.accuracy)} Chính xác`;
 case 'slow':return `−${pct(e.power)} Tốc độ`;
 case 'bleed':case 'burn':return pct(e.healthRatio)+' Máu tối đa thành Sát thương '+(e.type==='bleed'?'Vật lý':'Phép')+' mỗi lượt';
 case 'poison':{
  const amount=e.dotAmount??(e.sourceOffense&&root.RemnantRules.poisonBase(e.sourceOffense));
  return amount==null?'Sát thương bằng '+pct(e.offenseRatio)+' Sức mạnh và '+pct(e.offenseRatio)+' Nội lực của người gây độc':Math.max(1,Math.floor(amount+1e-9))+' Sát thương Phép mỗi lượt';
 }
 case 'armorBreak':return `−${pct(e.power)} Giáp`;case 'resistBreak':return `−${pct(e.power)} Kháng phép`;
 case 'shadowTaken':case 'shadowLost':return (e.type==='shadowLost'?'−':'+')+e.amount+' Né tránh';case 'accuracyDown':return `−${Math.floor(e.amount)} Chính xác, tối thiểu 5`;case 'blind':return `−${pct(e.power)} Chính xác`;case 'offBalance':return `−${pct(e.power)} Né tránh`;case 'wounded':case 'chill':return `−${pct(e.power)} hồi Máu nhận vào`;
 case 'weakness':return `−${pct(e.power)} sát thương gây ra, +${pct(e.power)} sát thương nhận vào`;
 case 'divineDot':return `${Math.max(1,Math.floor(e.dotAmount||0))} sát thương Phép mỗi lượt`;case 'knockback':return `${n(e.distance)} m`;
 case 'regen':return `${e.healing?.min||0}–${e.healing?.max||0} Máu mỗi lượt`;case 'shield':return `${Math.max(0,Math.floor(e.amount||0))} điểm`;
 case 'gearArmor':return '+7,5% Giáp';
 case 'gearResist':return '+7,5% Kháng phép';
 case 'armorWard':return `+${pct(e.power)} Giáp và Kháng phép`;
 case 'endurance':return `+${pct(e.power)} Giáp và Kháng phép mỗi lớp · ${e.stacks||1}/${e.maxStacks||4} lớp · Hồi 2 lượt sau khi hết`;
 case 'counter':return `${n(e.chance)}% phản công · Tầm 1.5 m`;
 case 'evasionBuff':return `+${Math.floor(e.amount)} Né tránh`;case 'nextMove':return `+${n(e.amount)} m`;case 'nextStrike':return `+${pct(e.power)} sát thương`;
 case 'enchant':return `+${n(e.critBonus)} điểm % Sát thương chí mạng · ${e.procChance??45}% gây Suy Yếu trong ${e.debuffTurns||2} lượt, −15% sát thương gây ra và +15% sát thương nhận vào`;
 case 'mirage':return `+${Math.floor(e.amount)} Chính xác và Né tránh mỗi lớp · ${e.stacks||0}/${e.maxStacks||4} lớp`;
 case 'iceArmor':return `${Math.max(1,Math.floor(e.reflectAmount||0))} sát thương Phép phản lại`;
 case 'divineBlessing':return `+${Math.floor(e.amount)} sát thương Phép mỗi đòn đơn mục tiêu`;case 'damageWard':return `+${n(e.amount)} điểm % Giảm thương`;
 case 'arcaneMastery':return `+${pct(e.power)} Nội lực · +${e.extraCost??1} Năng lượng mỗi kỹ năng chủ động`;
 case 'precision':return `${e.accuracy?`+${n(e.accuracy)} Chính xác · `:''}+${n(e.critBonus)} điểm % Tỉ lệ chí mạng`+(e.critDamage?' · +'+n(e.critDamage)+' điểm % Sát thương chí mạng':'');
 case 'nextPierce':return `Bỏ qua ${pct(e.power)} Giáp ở đòn đơn mục tiêu kế tiếp`;case 'healingAmp':return `+${pct(e.power)} hồi Máu nhận vào`;case 'shotMark':return `+1 sát thương Vật lý mỗi lớp · ${e.stacks}/${e.maxStacks} lớp · Đến hết trận`;
 case 'reflect':return `${pct(e.ratio)} sát thương vừa nhận`;case 'energyRestore':return `${pct(e.ratio)} Năng lượng đang thiếu`;
 default:return '';
}}
function info(spec){const e=resolve(spec);return {name:e.name,description:describe(e),turns:Math.max(0,e.turns||0),source:e.sourceName||e.sourceId||'người gây hiệu ứng'};}
function visibleStates(unit){if(!unit||unit.hp<=0)return [];const out=[];for(const group of ['buffs','statuses'])for(const [type,effect]of Object.entries(unit[group]||{})){if(!effect||typeof effect!=='object'||!Number.isFinite(Number(effect.turns))||effect.turns<=0||type==='shield'&&!(unit.shield>0))continue;const polarity=D[type]?.polarity||effect.polarity||(group==='buffs'?'positive':'negative');out.push({type,group,polarity,name:effect.name||D[type]?.name||type,turns:Math.floor(effect.turns),permanent:!!effect.permanent,stacks:effect.stacks,effect});}return out.sort((a,b)=>Number(a.polarity==='negative')-Number(b.polarity==='negative'));}
const CONTROL_EFFECTS=new Set(['foxCharm','zagMagnet','brunoTaunt','mindBurden','mindFatigue','mindSkillLock','madness','charm','disarm','slow','root','entangle','stun','freeze','silence','paralysis','electricShock','knockback','pull']);
root.RemnantEffects={CONTROL_EFFECTS,DEFINITIONS:D,resolve,describe,details,info,visibleStates};
})(globalThis);
