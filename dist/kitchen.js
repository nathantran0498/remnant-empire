// Entries are in the same order as the 4 painted 5×5 atlases.
// Each page has two independent dishes. Persist the page, not a UI index.
(function(root){
'use strict';
const materials={
 "meat":{"name":"Thịt tươi","description":"Săn sói ở Irrawa, cá sấu ở Taxorr hoặc thú rừng ở Mawles."},
 "bird-meat":{"name":"Thịt điểu","description":"Săn dơi ở Taxorr, chim ở Bolspock hoặc hạ Thuần Thú Dị Sư."},
 "fish":{"name":"Cá tươi","description":"Tìm giỏ cá ở Bolspock, Mawles hoặc Bờ Biển Phía Đông. Một số quái ven biển cũng cho cá."},
 "mineral-salt":{"name":"Muối khoáng","description":"Khai thác đá và quặng, hoặc hạ Cua Thiết Giáp."},
 "pepper":{"name":"Hạt tiêu","description":"Khai thác đá, quặng hoặc đánh Thủy Thủ Vong Hồn."},
 "healing-herb":{"name":"Hồi xuân thảo","description":"Hái bụi hoa đỏ ở Irrawa, Tây Thành Giao hoặc săn quái. Cũng dùng để chế thuốc."},
 "energy-herb":{"name":"Ích khí thảo","description":"Hái bụi hoa lam ở Tây Thành Giao, khai thác gỗ hoặc săn quái. Cũng dùng để chế thuốc."},
 "cabbage":{"name":"Bắp cải","description":"Tìm luống cải ở Irrawa, Bolspock và Mawles."},
 "lemon":{"name":"Chanh","description":"Hái chanh ở Veyrath hoặc đánh Thủy Thủ Vong Hồn."},
 "tomato":{"name":"Cà chua","description":"Hái tại Mawles, Arragona hoặc Bách Thú Cốc."},
 "carrot":{"name":"Cà rốt","description":"Nhổ tại Irrawa, Bolspock hoặc Bách Thú Cốc."},
 "ginger":{"name":"Gừng","description":"Đào củ tại Mawles, Arragona hoặc Bách Thú Cốc."},
 "potato":{"name":"Khoai tây","description":"Đào ở Irrawa, Taxorr, Bolspock hoặc Mawles."},
 "lemon-leaf":{"name":"Lá Chanh","description":"Có thể nhận thêm khi hái chanh ở Veyrath."},
 "rice":{"name":"Lúa","description":"Gặt tại Mawles, Arragona hoặc Bách Thú Cốc."},
 "sugarcane":{"name":"Mía","description":"Chặt tại Mawles, Arragona hoặc Bách Thú Cốc."},
 "honey":{"name":"Mật ong","description":"Tìm tổ ong trong Thủy động Mawles hoặc săn gấu hang."},
 "corn":{"name":"Ngô","description":"Bẻ bắp tại Mawles, Arragona hoặc Bách Thú Cốc."},
 "forest-mushroom":{"name":"Nấm Rừng","description":"Hái ở Veyrath hoặc Nam Thành Giao."},
 "juniper":{"name":"Quả Bách Xù","description":"Hái ở Đồng hoang Veyrath."},
 "grapes":{"name":"Quả Nho","description":"Tìm giàn nho ở Đồng hoang Veyrath."},
 "garlic":{"name":"Tỏi","description":"Nhổ ở Taxorr, Bolspock, Tiền đồn Biên giới hoặc Arragona."},
 "lettuce":{"name":"Xà lách","description":"Hái tại Mawles, Arragona hoặc Bách Thú Cốc."},
 "chili":{"name":"Ớt đỏ","description":"Hái bụi ớt hoặc hạ trộm ở Tiền đồn Biên giới."},
 "lotus":{"name":"Hạt sen","description":"Tìm cụm sen ven hồ Mawles hoặc dọc kênh Arragona."},
 "cress":{"name":"Cải xoong","description":"Hái cạnh đường ống rò nước ở hai tầng đầu Nhà máy bỏ hoang."},
 "kelp":{"name":"Rong biển","description":"Nhặt ở bãi triều Bờ Biển Phía Đông hoặc hạ Cua Thiết Giáp."},
 "spark":{"name":"Gừng sét","description":"Đào ở Nam Thành Giao hoặc săn lợn rừng tại đó."},
 "egg":{"name":"Trứng điểu","description":"Tìm tổ trứng hoặc săn chim ở Bolspock."},
 "milk":{"name":"Sữa cừu","description":"Lấy sữa từ bàn gỗ gần trại cừu của Regan ở Arragona."},
 "shrimp":{"name":"Tôm biển","description":"Tìm lờ tôm ở Bờ Biển Phía Đông hoặc hạ Cua Thiết Giáp."},
 "red":{"name":"Thịt ướp tiêu","description":"Sơ chế từ 2 × Thịt tươi + Hạt tiêu.","requiredLevel":15},
 "white":{"name":"Thịt điểu ướp tỏi","description":"Sơ chế từ 2 × Thịt điểu + Tỏi.","requiredLevel":15},
 "filet":{"name":"Phi lê cá","description":"Sơ chế từ 2 × Cá tươi + Muối khoáng.","requiredLevel":15},
 "broth":{"name":"Nước dùng rau củ","description":"Sơ chế từ Khoai tây + Cà rốt + Muối khoáng.","requiredLevel":25},
 "hot":{"name":"Sốt ớt tỏi","description":"Sơ chế từ Ớt đỏ + Tỏi.","requiredLevel":25},
 "sauce":{"name":"Sốt cà chua","description":"Sơ chế từ 2 × Cà chua + Tỏi.","requiredLevel":35},
 "rice-grain":{"name":"Hạt Gạo","description":"Sơ chế từ 3 × Lúa.","requiredLevel":35},
 "flour":{"name":"Bột ngũ cốc","description":"Sơ chế từ 2 × Ngô + Lúa.","requiredLevel":35},
 "refined-sugar":{"name":"Đường Tinh Luyện","description":"Sơ chế từ 3 × Mía.","requiredLevel":35},
 "nectar":{"name":"Mật sen","description":"Sơ chế từ Hạt sen + Mật ong.","requiredLevel":35},
 "dried-fruit":{"name":"Quả Khô","description":"Sơ chế từ Quả Bách Xù + 2 × Quả Nho.","requiredLevel":45},
 "butter":{"name":"Bơ mặn","description":"Sơ chế từ 2 × Sữa cừu + Muối khoáng.","requiredLevel":35}
};
const prep={
 "red":{"requiredLevel":15,"ingredients":{"meat":2,"pepper":1}},
 "white":{"requiredLevel":15,"ingredients":{"bird-meat":2,"garlic":1}},
 "filet":{"requiredLevel":15,"ingredients":{"fish":2,"mineral-salt":1}},
 "broth":{"requiredLevel":25,"ingredients":{"potato":1,"carrot":1,"mineral-salt":1}},
 "hot":{"requiredLevel":25,"ingredients":{"chili":1,"garlic":1}},
 "sauce":{"requiredLevel":35,"ingredients":{"tomato":2,"garlic":1}},
 "rice-grain":{"requiredLevel":35,"ingredients":{"rice":3}},
 "flour":{"requiredLevel":35,"ingredients":{"corn":2,"rice":1}},
 "refined-sugar":{"requiredLevel":35,"ingredients":{"sugarcane":3}},
 "nectar":{"requiredLevel":35,"ingredients":{"lotus":1,"honey":1}},
 "dried-fruit":{"requiredLevel":45,"ingredients":{"juniper":1,"grapes":2}},
 "butter":{"requiredLevel":35,"ingredients":{"milk":2,"mineral-salt":1}}
};
const dishes={
 "vegetable-stew":{"name":"Thịt Hầm Rau Củ","requiredLevel":15,"page":"vegetable-stew","duration":"2 lượt","role":"Tấn công","ingredients":{"red":1,"potato":1,"carrot":1},"description":"2 lượt · +8 Sức mạnh.","effect":"foodStew","statFlat":{"strength":8},"legacyLevel":15},
 "potpie":{"name":"Thịt Om Khoai Tỏi","requiredLevel":15,"page":"vegetable-stew","duration":"2 lượt","role":"Phòng thủ","ingredients":{"red":1,"potato":2,"garlic":1},"description":"2 lượt · +5 Sức mạnh và +5 Giáp.","effect":"meal:potpie","statFlat":{"strength":5,"armor":5}},
 "cabbage-chicken":{"name":"Gà Cuộn Bắp Cải","requiredLevel":15,"page":"cabbage-chicken","duration":"2 lượt","role":"Tấn công","ingredients":{"white":1,"cabbage":1,"mineral-salt":1},"description":"2 lượt · +8 Nội lực.","effect":"foodChicken","statFlat":{"innerPower":8},"legacyLevel":15},
 "omelet":{"name":"Trứng Cuộn Thịt Điểu","requiredLevel":15,"page":"cabbage-chicken","duration":"Ngay + 2 lượt","role":"Năng lượng","ingredients":{"white":1,"egg":1,"carrot":1},"description":"Ngay + 2 lượt · Hồi ngay 5 Năng lượng và tăng 5 Nội lực.","effect":"meal:omelet","statFlat":{"innerPower":5},"foodMana":{"min":5,"max":5}},
 "grilled-skewers":{"name":"Cá Xiên Nướng","requiredLevel":15,"page":"grilled-skewers","duration":"2 lượt","role":"Chí mạng","ingredients":{"filet":1,"pepper":1,"garlic":1},"description":"2 lượt · +7,5 điểm % tỉ lệ chí mạng và +10% sát thương chí mạng.","effect":"foodSkewers","statFlat":{"critChance":7.5,"critDamage":10},"legacyLevel":15},
 "fish-egg":{"name":"Cá Hấp Trứng","requiredLevel":15,"page":"grilled-skewers","duration":"2 lượt","role":"Chính xác","ingredients":{"filet":1,"egg":1,"carrot":1},"description":"2 lượt · +7 Chính xác và +4 Kháng phép.","effect":"meal:fish-egg","statFlat":{"accuracy":7,"magicResist":4}},
 "stir-fried-greens":{"name":"Salad Rau Củ","requiredLevel":15,"page":"stir-fried-greens","duration":"2 lượt","role":"Phòng thủ","ingredients":{"cabbage":1,"carrot":1,"mineral-salt":1},"description":"2 lượt · +7 Giáp và +7 Kháng phép.","effect":"foodGreens","statFlat":{"armor":7,"magicResist":7},"legacyLevel":15},
 "garden":{"name":"Salad Khoai Thảo Mộc","requiredLevel":15,"page":"stir-fried-greens","duration":"Ngay + 2 lượt","role":"Hồi máu","ingredients":{"potato":1,"carrot":1,"cabbage":1,"healing-herb":1},"description":"Ngay + 2 lượt · Hồi ngay 12–18 Máu và tăng 4 Né tránh.","effect":"meal:garden","statFlat":{"evasion":4},"foodHealing":{"min":12,"max":18}},
 "fried-potatoes":{"name":"Khoai Tây Chiên Sốt Ớt","requiredLevel":25,"page":"fried-potatoes","duration":"Ngay + 2 lượt","role":"Năng lượng","ingredients":{"potato":2,"hot":1,"mineral-salt":1},"description":"Ngay + 2 lượt · Hồi ngay 10% Năng lượng đã mất và tăng 5 Né tránh.","effect":"foodFries","statFlat":{"evasion":5},"foodMana":{"missingRatio":0.1},"legacyLevel":15},
 "spicy-egg":{"name":"Khoai Xào Trứng Cay","requiredLevel":25,"page":"fried-potatoes","duration":"1 lần trong 2 lượt","role":"Tấn công","ingredients":{"hot":1,"potato":1,"egg":2},"description":"1 lần trong 2 lượt · Sau khi tự đi ít nhất 1 m trong lượt, đòn trực tiếp đầu tiên trúng được tăng 6% sát thương.","effect":"meal:spicy-egg"},
 "pepper-fish":{"name":"Cá Kho Tiêu","requiredLevel":25,"page":"pepper-fish","duration":"2 lượt","role":"Chí mạng","ingredients":{"filet":1,"pepper":2,"garlic":1},"description":"2 lượt · +12,5 điểm % tỉ lệ chí mạng và +20% sát thương chí mạng.","effect":"foodPepperFish","statFlat":{"critChance":12.5,"critDamage":20},"legacyLevel":30},
 "pepper-soup":{"name":"Canh Cá Tiêu Xanh","requiredLevel":25,"page":"pepper-fish","duration":"Cuối lượt × 2","role":"Năng lượng","ingredients":{"filet":1,"broth":1,"pepper":1,"energy-herb":1},"description":"Cuối lượt × 2 · Hồi 4 Năng lượng vào cuối mỗi lượt, tối đa 8.","effect":"meal:pepper-soup"},
 "soup":{"name":"Canh Rau Quân Nhu","requiredLevel":25,"page":"soup","duration":"Cuối lượt × 2","role":"Hồi máu","ingredients":{"broth":1,"cabbage":1,"hot":1,"healing-herb":1},"description":"Cuối lượt × 2 · Hồi 5% Máu đang thiếu vào cuối mỗi lượt.","effect":"meal:soup"},
 "fried-cabbage":{"name":"Bắp Cải Xào","requiredLevel":25,"page":"soup","duration":"2 lượt","role":"Phòng thủ","ingredients":{"cabbage":2,"hot":1,"mineral-salt":1},"description":"2 lượt · +12 Giáp và +12 Kháng phép.","effect":"foodCabbage","statFlat":{"armor":12,"magicResist":12},"legacyLevel":30},
 "border":{"name":"Thịt Hun Khói Biên Giới","requiredLevel":25,"page":"border","duration":"1 lần trong 2 lượt","role":"Năng lượng","ingredients":{"red":1,"chili":1,"mineral-salt":1},"description":"1 lần trong 2 lượt · Lần đầu né thành công một đòn của địch, hồi 6 Năng lượng.","effect":"meal:border"},
 "roasted-meat":{"name":"Thịt Nướng","requiredLevel":25,"page":"border","duration":"2 lượt","role":"Tấn công","ingredients":{"red":1,"hot":1,"potato":1},"description":"2 lượt · +15 Sức mạnh.","effect":"foodRoast","statFlat":{"strength":15},"legacyLevel":30},
 "chicken-curry":{"name":"Cơm Cari Gà","requiredLevel":35,"page":"chicken-curry","duration":"Mỗi lượt × 2","role":"Tấn công","ingredients":{"white":1,"rice-grain":1,"broth":1,"pepper":1},"description":"Mỗi lượt × 2 · Đánh thường trúng trong 1,5 m gây thêm sát thương vật lý bằng 6% Máu mục tiêu đã mất. Tối đa một lần mỗi lượt. Phần thêm tối đa bằng 30% sát thương gốc khi đánh boss, 15% ở Đấu Trường.","effect":"foodCurry","attackBonus":{"meleeMissingPhysical":0.06},"legacyLevel":30},
 "field-ration":{"name":"Lương Khô","requiredLevel":35,"page":"chicken-curry","duration":"2 lượt","role":"Hút máu","ingredients":{"rice-grain":1,"corn":2,"mineral-salt":1},"description":"2 lượt · +3 Nội năng và +3 điểm % hút máu toàn phần.","effect":"foodRation","statFlat":{"internalEnergy":3,"omniVamp":3},"legacyLevel":30},
 "honey-corn-cake":{"name":"Bánh Ngô Mật Ong","requiredLevel":35,"page":"honey-corn-cake","duration":"2 lượt","role":"Khiên","ingredients":{"corn":2,"flour":1,"nectar":1},"description":"2 lượt · Nhận Khiên Ảo bằng 8% Máu tối đa và tăng 5 Chính xác.","effect":"foodCornCake","foodShield":0.08,"statFlat":{"accuracy":5},"legacyLevel":35},
 "bourbon":{"name":"Rượu Bourbon","requiredLevel":35,"page":"honey-corn-cake","duration":"2 lượt","role":"Phòng thủ","ingredients":{"corn":3,"rice":1,"refined-sugar":1},"description":"2 lượt · +4 điểm % giảm thương, đổi lại giảm 10 Né tránh, sàn 10.","effect":"foodBourbon","statFlat":{"damageReduction":4,"evasion":-10},"statFloor":{"evasion":10},"legacyLevel":30},
 "sweet":{"name":"Trà Sen Mật Ong","requiredLevel":35,"page":"sweet","duration":"Ngay + 2 lượt","role":"Năng lượng","ingredients":{"nectar":1,"ginger":1,"energy-herb":1},"description":"Ngay + 2 lượt · Hồi ngay 8 Năng lượng và tăng 6 Kháng phép.","effect":"meal:sweet","statFlat":{"magicResist":6},"foodMana":{"min":8,"max":8}},
 "honey-wine":{"name":"Rượu Mật Ong","requiredLevel":35,"page":"sweet","duration":"2 lượt","role":"Tấn công","ingredients":{"honey":2,"refined-sugar":1},"description":"2 lượt · +10% Sức mạnh và Nội lực, đổi lại giảm 10 Chính xác, sàn 10.","effect":"foodHoneyWine","statFlat":{"accuracy":-10},"statPercent":{"strength":0.1,"innerPower":0.1},"statFloor":{"accuracy":10},"legacyLevel":30},
 "lion":{"name":"Bánh Kẹp Sư Vàng","requiredLevel":35,"page":"lion","duration":"1 lần trong 2 lượt","role":"Khiên","ingredients":{"flour":1,"white":1,"lettuce":1,"sauce":1},"description":"1 lần trong 2 lượt · Lần đầu đánh chí mạng trực tiếp, nhận Khiên Ảo bằng 5% Máu tối đa.","effect":"meal:lion"},
 "honey-chicken":{"name":"Gà Nướng Mật Ong","requiredLevel":35,"page":"lion","duration":"2 lượt","role":"Tấn công","ingredients":{"white":1,"honey":1,"ginger":1,"pepper":1},"description":"2 lượt · +15 Nội lực.","effect":"foodHoneyChicken","statFlat":{"innerPower":15},"legacyLevel":30},
 "mushroom-chicken":{"name":"Gà Xào Nấm","requiredLevel":45,"page":"mushroom-chicken","duration":"Ngay + 2 lượt","role":"Tấn công","ingredients":{"white":1,"forest-mushroom":2,"carrot":1,"mineral-salt":1},"description":"Ngay + 2 lượt · Hồi ngay 20–40 Máu và tăng 18 Sức mạnh.","effect":"foodMushroomChicken","statFlat":{"strength":18},"foodHealing":{"min":20,"max":40},"legacyLevel":40},
 "mushroom-cream":{"name":"Nấm Rừng Xốt Bơ Cừu","requiredLevel":45,"page":"mushroom-chicken","duration":"2 lượt","role":"Hồi máu","ingredients":{"forest-mushroom":2,"butter":1,"milk":1,"garlic":1},"description":"2 lượt · +12% lượng Máu hồi nhận vào và +10 Giáp.","effect":"meal:mushroom-cream","statFlat":{"armor":10},"receivedHealing":0.12},
 "mushroom-porridge":{"name":"Cháo Nấm Thanh Tâm","requiredLevel":45,"page":"mushroom-porridge","duration":"Ngay + 2 lượt","role":"Phòng thủ","ingredients":{"rice-grain":1,"broth":1,"forest-mushroom":2,"healing-herb":1},"description":"Ngay + 2 lượt · Hồi ngay 25–40 Máu và tăng 15% Kháng phép.","effect":"foodMushroomPorridge","foodHealing":{"min":25,"max":40},"statPercent":{"magicResist":0.15},"legacyLevel":40},
 "ginger-tea":{"name":"Trà Gừng","requiredLevel":45,"page":"mushroom-porridge","duration":"Ngay + 2 lượt","role":"Năng lượng","ingredients":{"ginger":2,"energy-herb":1,"refined-sugar":1,"lemon":1},"description":"Ngay + 2 lượt · Hồi ngay 8–14 Năng lượng và tăng 2 Nội năng.","effect":"foodGingerTea","foodMana":{"min":8,"max":14},"statFlat":{"internalEnergy":2},"legacyLevel":30},
 "dried-fruit-cookie":{"name":"Bánh Quy Quả Khô","requiredLevel":45,"page":"dried-fruit-cookie","duration":"Ngay + 2 lượt","role":"Chí mạng","ingredients":{"dried-fruit":1,"flour":1,"refined-sugar":1,"honey":1},"description":"Ngay + 2 lượt · Hồi ngay 10–16 Năng lượng và tăng 10% sát thương chí mạng.","effect":"foodFruitCookie","foodMana":{"min":10,"max":16},"statFlat":{"critDamage":10},"legacyLevel":40},
 "grape-wine":{"name":"Rượu Vang","requiredLevel":45,"page":"dried-fruit-cookie","duration":"Ngay + 2 lượt","role":"Hồi máu","ingredients":{"grapes":4,"refined-sugar":1},"description":"Ngay + 2 lượt · Hồi ngay 15% Máu tối đa, đổi lại giảm 3 Nội năng, sàn 5.","effect":"foodWine","statFlat":{"internalEnergy":-3},"statFloor":{"internalEnergy":5},"foodHealing":{"maxRatio":0.15},"legacyLevel":40},
 "ash":{"name":"Điểu Nướng Lá Chanh","requiredLevel":45,"page":"ash","duration":"1 lần trong 2 lượt","role":"Tấn công","ingredients":{"white":1,"lemon-leaf":1,"lemon":1,"honey":1},"description":"1 lần trong 2 lượt · Lần đầu đánh trúng mục tiêu còn trên 80% Máu trước đòn, tăng 7% sát thương trực tiếp.","effect":"meal:ash"},
 "gin":{"name":"Rượu Gin","requiredLevel":45,"page":"ash","duration":"2 lượt","role":"Phòng thủ","ingredients":{"juniper":3,"lemon-leaf":1,"refined-sugar":1},"description":"2 lượt · +15% Giáp, Kháng phép và Né tránh, đổi lại giảm 7,5% Sức mạnh và Nội lực.","effect":"foodGin","statPercent":{"armor":0.15,"magicResist":0.15,"evasion":0.15,"strength":-0.075,"innerPower":-0.075},"legacyLevel":40},
 "stew":{"name":"Gà Hầm Tiếp Tế","requiredLevel":55,"page":"stew","duration":"Cuối lượt × 2","role":"Hồi máu","ingredients":{"white":1,"broth":1,"cress":1,"healing-herb":1},"description":"Cuối lượt × 2 · Nếu đứng yên cả lượt và còn dưới 50% Máu, hồi 8% Máu đang thiếu.","effect":"meal:stew"},
 "egg-soup":{"name":"Súp Trứng Cải Xoong","requiredLevel":55,"page":"stew","duration":"2 lượt","role":"Khiên","ingredients":{"egg":2,"broth":1,"cress":1,"milk":1},"description":"2 lượt · Nhận Khiên Ảo bằng 7% Máu tối đa và tăng 8 Kháng phép.","effect":"meal:egg-soup","statFlat":{"magicResist":8},"foodShield":0.07},
 "electric-fish":{"name":"Cá Sốt Ớt Ca Ba","requiredLevel":55,"page":"electric-fish","duration":"1 lần trong 2 lượt","role":"Chính xác","ingredients":{"filet":1,"hot":1,"cress":1},"description":"1 lần trong 2 lượt · Sau lần đầu chịu sát thương trực tiếp, tăng 8 Chính xác tới khi hết hiệu ứng.","effect":"meal:electric-fish"},
 "fish-butter":{"name":"Cá Áp Chảo Bơ Tỏi","requiredLevel":55,"page":"electric-fish","duration":"Mỗi lượt × 2","role":"Tấn công","ingredients":{"filet":1,"butter":1,"garlic":1,"cress":1},"description":"Mỗi lượt × 2 · Nếu chưa đi bộ, đòn phép trực tiếp đầu tiên trúng trong lượt gây thêm 5% sát thương.","effect":"meal:fish-butter"},
 "pan":{"name":"Thịt Áp Chảo Cải Xoong","requiredLevel":55,"page":"pan","duration":"1 lần trong 2 lượt","role":"Tấn công","ingredients":{"red":1,"cress":1,"forest-mushroom":1,"lettuce":1},"description":"1 lần trong 2 lượt · Sau khi tự đi ít nhất 2 m trong lượt, đòn cận chiến đầu tiên trúng gây thêm 8% sát thương.","effect":"meal:pan"},
 "meat-sandwich":{"name":"Bánh Mỳ Kẹp Thịt","requiredLevel":55,"page":"pan","duration":"Mỗi lượt × 2","role":"Tấn công","ingredients":{"red":1,"flour":1,"cress":1,"sauce":1},"description":"Mỗi lượt × 2 · Đánh trúng ở khoảng cách trên 1,5 m gây thêm sát thương phép bằng 4,5% Máu tối đa mục tiêu. Tối đa một lần mỗi lượt. Phần thêm tối đa bằng 30% sát thương gốc khi đánh boss, 15% ở Đấu Trường.","effect":"foodSandwich","attackBonus":{"rangedMaxMagic":0.045},"legacyLevel":30},
 "worker":{"name":"Súp Ca Đêm","requiredLevel":55,"page":"worker","duration":"1 lần trong 2 lượt","role":"Năng lượng","ingredients":{"broth":1,"cress":1,"forest-mushroom":1,"energy-herb":1},"description":"1 lần trong 2 lượt · Lần đầu chịu sát thương phép trực tiếp, hồi 8 Năng lượng.","effect":"meal:worker"},
 "night-shift":{"name":"Cơm Ca Khuya","requiredLevel":55,"page":"worker","duration":"Cuối lượt × 2","role":"Hồi máu","ingredients":{"rice-grain":1,"egg":1,"cress":1,"red":1},"description":"Cuối lượt × 2 · Cuối lượt, nếu đã dùng cả Action và Bonus Action, hồi 6% Máu đang thiếu.","effect":"meal:night-shift"},
 "sashimi":{"name":"Sashimi","requiredLevel":65,"page":"sashimi","duration":"Ngay + 2 lượt","role":"Tấn công","ingredients":{"filet":1,"lemon":1,"ginger":1,"carrot":1},"description":"Ngay + 2 lượt · Hồi ngay 10–20 Năng lượng và tăng 18 Nội lực.","effect":"foodSashimi","statFlat":{"innerPower":18},"foodMana":{"min":10,"max":20},"legacyLevel":40},
 "battered-fish":{"name":"Cá Tẩm Bột","requiredLevel":65,"page":"sashimi","duration":"2 lượt","role":"Hút máu","ingredients":{"filet":1,"flour":1,"pepper":1,"butter":1},"description":"2 lượt · +2,5 điểm % hút máu toàn phần và +10% lượng Máu hồi nhận vào.","effect":"foodBatteredFish","statFlat":{"omniVamp":2.5},"receivedHealing":0.1,"legacyLevel":30},
 "relay":{"name":"Trà Mật Dịch Trạm","requiredLevel":65,"page":"relay","duration":"1 lần trong 2 lượt","role":"Năng lượng","ingredients":{"honey":1,"energy-herb":1,"ginger":1,"lemon-leaf":1},"description":"1 lần trong 2 lượt · Sau khi dùng kỹ năng Bonus Action kế tiếp, hồi 6 Năng lượng. Ăn món hoặc uống thuốc không kích hoạt.","effect":"meal:relay"},
 "shrimp-soup":{"name":"Canh Tôm Rong Biển","requiredLevel":65,"page":"relay","duration":"Cuối lượt × 2","role":"Hồi máu","ingredients":{"shrimp":2,"kelp":1,"broth":1,"ginger":1},"description":"Cuối lượt × 2 · Hồi 5% Máu đang thiếu và 3 Năng lượng cuối mỗi lượt.","effect":"meal:shrimp-soup"},
 "coast":{"name":"Cá Hấp Rong Biển","requiredLevel":65,"page":"coast","duration":"Mỗi lượt × 2","role":"Chính xác","ingredients":{"filet":1,"kelp":1,"pepper":1,"lemon-leaf":1},"description":"Mỗi lượt × 2 · Khi chưa đi bộ trong lượt, +10 Chính xác cho lần tấn công tầm xa đầu tiên. Tính cả khi trượt.","effect":"meal:coast"},
 "shrimp-roll":{"name":"Cơm Cuộn Tôm Biển","requiredLevel":65,"page":"coast","duration":"1 lần trong 2 lượt","role":"Phòng thủ","ingredients":{"shrimp":2,"kelp":1,"rice-grain":1,"egg":1},"description":"1 lần trong 2 lượt · Sau khi tự đi ít nhất 1,5 m trong lượt, tăng 10 Né tránh đến khi hết hiệu ứng.","effect":"meal:shrimp-roll"},
 "captain":{"name":"Cá Sốt Của Thuyền Trưởng","requiredLevel":65,"page":"captain","duration":"1 lần trong 2 lượt","role":"Khiên","ingredients":{"filet":1,"sauce":1,"lemon":1,"kelp":1},"description":"1 lần trong 2 lượt · Lần đầu tự đi đủ 2 m trong một lượt, nhận Khiên Ảo bằng 6% Máu tối đa.","effect":"meal:captain"},
 "captains-pot":{"name":"Tôm Xốt Bơ Hải Đăng","requiredLevel":65,"page":"captain","duration":"1 lần trong 2 lượt","role":"Chí mạng","ingredients":{"shrimp":2,"sauce":1,"butter":1,"lemon":1},"description":"1 lần trong 2 lượt · Sau lần né thành công, đòn trực tiếp kế tiếp trong thời hạn được cộng 15 điểm % tỉ lệ chí mạng.","effect":"meal:captains-pot"},
 "spark-boar":{"name":"Thịt Xào Gừng Sét","requiredLevel":75,"page":"spark-boar","duration":"1 lần trong 2 lượt","role":"Tấn công","ingredients":{"red":1,"spark":1,"forest-mushroom":1},"description":"1 lần trong 2 lượt · Nếu địch phá khiên của bạn, đòn trực tiếp kế tiếp trong thời hạn được tăng 8% sát thương.","effect":"meal:spark-boar"},
 "spark-steak":{"name":"Thịt Nướng Đá Nóng","requiredLevel":75,"page":"spark-boar","duration":"2 lượt","role":"Xuyên giáp","ingredients":{"red":1,"spark":1,"hot":1,"garlic":1},"description":"2 lượt · +8 điểm % xuyên giáp. Khi còn dưới 50% Máu, mức cộng thành 12 điểm %.","effect":"meal:spark-steak"},
 "spark-tea":{"name":"Trà Gừng Sét","requiredLevel":75,"page":"spark-tea","duration":"Ngay + 2 lượt","role":"Năng lượng","ingredients":{"spark":1,"dried-fruit":1,"energy-herb":1,"refined-sugar":1},"description":"Ngay + 2 lượt · Hồi ngay 12 Năng lượng. Hoàn thêm 5 Năng lượng sau kỹ năng đầu tiên thực trả ít nhất 20 trong thời hạn.","effect":"meal:spark-tea","foodMana":{"min":12,"max":12}},
 "spark-pudding":{"name":"Chè Sen Sữa Gừng Sét","requiredLevel":75,"page":"spark-tea","duration":"2 lượt","role":"Xuyên phép","ingredients":{"spark":1,"nectar":1,"milk":1,"rice-grain":1},"description":"2 lượt · +8 điểm % xuyên phép. Khi còn dưới 50% Năng lượng, mức cộng thành 12 điểm %.","effect":"meal:spark-pudding"},
 "hotpot":{"name":"Lẩu Nấm Lôi Tháp","requiredLevel":75,"page":"hotpot","duration":"1 lần trong 2 lượt","role":"Hồi máu","ingredients":{"broth":1,"forest-mushroom":2,"meat":2,"spark":1,"healing-herb":1},"description":"1 lần trong 2 lượt · Lần đầu địch phá khiên khi bạn vẫn sống, hồi 10% Máu đang thiếu.","effect":"meal:hotpot"},
 "restorative":{"name":"Cháo Tôm Nấm Lôi Tháp","requiredLevel":75,"page":"hotpot","duration":"Ngay + 2 lượt","role":"Hồi máu","ingredients":{"rice-grain":1,"shrimp":2,"forest-mushroom":2,"healing-herb":1},"description":"Ngay + 2 lượt · Hồi ngay 6% Máu đang thiếu. Tăng 12% lượng Máu hồi nhận vào sau đó.","effect":"meal:restorative","foodHealing":{"missingRatio":0.06},"receivedHealing":0.12},
 "guard":{"name":"Cơm Nấm Gác Tháp","requiredLevel":75,"page":"guard","duration":"1 lần trong 2 lượt","role":"Khiên","ingredients":{"rice-grain":1,"forest-mushroom":2,"red":1,"spark":1},"description":"1 lần trong 2 lượt · Lần đầu bị Trói chân hoặc Làm chậm thành công, nhận Khiên Ảo bằng 6% Máu tối đa. Hiệu ứng khống chế vẫn giữ nguyên.","effect":"meal:guard"},
 "storm-cake":{"name":"Bánh Nướng Lôi Vân","requiredLevel":75,"page":"guard","duration":"2 lượt","role":"Phòng thủ","ingredients":{"flour":1,"spark":1,"butter":1,"dried-fruit":1},"description":"2 lượt · Giảm 10% sát thương nhận từ các đợt sát thương theo lượt. Không giảm sát thương chuẩn.","effect":"meal:storm-cake"}
};
const gates={
 "border":{"zone":"frontier","foe":"frontierThief","chance":0.15,"limit":12,"hint":"Kẻ trộm quân lương mang theo mẩu giấy ám khói."},
 "lion":{"zone":"mawles","foe":"silverlion","chance":0.12,"limit":15,"hint":"Tờ thực đơn của đoàn săn rơi vào bờm trắng."},
 "ash":{"zone":"veyrath","foe":"ashVulture","chance":0.12,"limit":15,"hint":"Trong tổ chim phủ tro còn sót mùi chanh."},
 "worker":{"zone":"abandoned-factory-depths","foe":"scrapMachine","chance":0.12,"limit":15,"hint":"Giữa đống máy vụn có hộp cơm của người trực đêm."},
 "captain":{"zone":"east-coast","foe":"orven","chance":0.4,"limit":3,"hint":"Chủ nhân con tàu chỉ trở lại từ 19h đến trước 7h."},
 "guard":{"zone":"south-outskirts","foe":"thunderGuard","chance":0.1,"limit":18,"hint":"Lính gác dưới chân tháp hay giấu cơm trong giáp."},
 "soup":{"material":"chili","zones":["frontier"]},
 "sweet":{"material":"lotus","zones":["mawles","arragona"]},
 "mushroom-porridge":{"material":"forest-mushroom","zones":["veyrath"]},
 "pan":{"material":"cress","zones":["abandoned-factory","abandoned-factory-depths"]},
 "coast":{"material":"kelp","zones":["east-coast"]},
 "hotpot":{"material":"spark","zones":["south-outskirts"]}
};
const gather={irrowa:['healing-herb'],bolspock:['egg','fish','potato'],frontier:['chili','garlic'],mawles:['lotus','fish'],'mawles-cave':['honey'],arragona:['milk','lotus','garlic'],'abandoned-factory':['cress'],'abandoned-factory-depths':['cress'],'west-relay':['healing-herb','energy-herb'],'east-coast':['kelp','shrimp','fish'],'south-outskirts':['spark','forest-mushroom']};
const raw=Object.keys(materials).filter(k=>!prep[k]);
const artKeys=[...Object.keys(materials).map(k=>'material:'+k),'kitchen:locked',...Object.keys(dishes).map(k=>'consumable:'+k)];
root.RemnantItemArt.registerArt(artKeys.map((key,i)=>({
 key,file:'kitchen-'+Math.floor(i/25)+'.webp',width:1254,height:1254,
 rect:[Math.round(i%5*250.8)+2,Math.round(Math.floor(i%25/5)*250.8)+2,246,246]
})));
for(const [id,d]of Object.entries(dishes)){
 root.RemnantEffects.DEFINITIONS[d.effect]={name:d.name,polarity:'positive',turns:2,food:true,mealId:id};
}
const recipe=id=>Object.hasOwn(dishes,id)?dishes[id]:Object.hasOwn(prep,id)?prep[id]:null;
const trained=p=>['active','ready','completed'].includes(p.quests?.entries?.['cooking-introduction']?.status);
function book(p){
 if(p.kitchen?.v===1&&Array.isArray(p.kitchen.legacy)&&p.kitchen.known&&p.kitchen.attempts)return p.kitchen;
 // Grandfather only the dishes already learned at migration, not their paired recipes.
 const legacy=trained(p)?Object.keys(dishes).filter(id=>dishes[id].legacyLevel<=p.level):[];
 return p.kitchen={v:1,known:{},attempts:{},legacy};
}
function unlocked(p,id){
 const r=recipe(id);
 if(!r||!trained(p))return false;
 const b=book(p);
 return p.level>=r.requiredLevel&&(b.legacy.includes(id)||!gates[r.page]||b.known[r.page]===true);
}
function collect(p,zone,id){
 if(!trained(p))return false;
 const b=book(p);
 for(const [page,g]of Object.entries(gates)){
  if(g.material===id&&g.zones?.includes(zone)&&!b.known[page])return b.known[page]=true;
 }
 return false;
}
function victory(p,encounter,drops,random=Math.random){
 if(!trained(p))return false;
 const b=book(p),before=Object.keys(b.known).length;
 for(const drop of drops)if(drop.kind==='material')collect(p,encounter.zoneId,drop.id);
 for(const [page,g]of Object.entries(gates)){
  if(!g.foe||b.known[page]||g.zone!==encounter.zoneId||!encounter.members.some(m=>m.type===g.foe))continue;
  const n=b.attempts[page]=(b.attempts[page]||0)+1;
  if(n>=g.limit||random()<g.chance)b.known[page]=true;
 }
 return Object.keys(b.known).length>before;
}
// Expand only missing intermediate units. Shared raw ingredients must be totalled before spending.
function quote(p,id,count=1){
 const r=recipe(id),cost={},auto={},stock=p.world?.materials||{};
 if(!r||!Number.isInteger(count)||count<1||count>50)return {reason:'Mỗi lần làm từ 1 đến 50 phần.'};
 if(!unlocked(p,id))return {reason:'Chưa mở công thức.'};
 const add=(k,n)=>{if(n)cost[k]=(cost[k]||0)+n;};
 for(const [k,n]of Object.entries(r.ingredients)){
  const need=n*count,missing=prep[k]?Math.max(0,need-(stock[k]||0)):0;
  add(k,need-missing);
  if(missing){
   auto[k]=missing;
   for(const [raw,qty]of Object.entries(prep[k].ingredients))add(raw,qty*missing);
  }
 }
 const bag=prep[id]?stock:p.consumables;
 const missing=Object.keys(cost).filter(k=>(stock[k]||0)<cost[k]);
 const reason=(bag?.[id]||0)+count>root.RemnantEconomy.MAX_COUNT?'Đã đầy túi.':missing.length?'Thiếu '+missing.map(k=>materials[k].name+' ×'+(cost[k]-(stock[k]||0))).join(', '):'';
 return {cost,auto,missing,reason};
}
function make(p,id,count=1){
 const q=quote(p,id,count);
 if(q.reason)return false;
 const stock=p.world.materials,bag=prep[id]?stock:(p.consumables||={});
 for(const [k,n]of Object.entries(q.cost))stock[k]-=n;
 bag[id]=(bag[id]||0)+count;
 if(dishes[id])root.RemnantQuests.recordPreparation(p,'cooking');
 return true;
}
root.RemnantKitchen={materials,raw,prep,dishes,gates,gather,book,collect,victory,recipe,unlocked,quote,make};
})(globalThis);
