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
 ["armor-heavy-65","Tử Vi Đế Khải","armor",65,["Fighter","Paladin"],{"armor":73,"magicResist":37}],
 ["armor-light-65","Tử Vi Huyền Giáp","armor",65,["Rogue","Ranger"],{"armor":55,"magicResist":55}],
 ["armor-cloth-65","Tử Vi Tâm Y","armor",65,["Warlock","Wizard"],{"armor":37,"magicResist":73}],
 ["gloves-65","Găng tay Tử Vi","gloves",65,ALL,{"accuracy":62}],
 ["boots-55-tu-vi","Giày Tử Vi","boots",55,ALL,{"evasion":49}],
 ["ring-soul","Nhẫn Ma Phách","ring",65,ALL,{"strength":35,"critDamage":3}],
 ["ring-auspice","Nhẫn Tường Thụy","ring",65,ALL,{"innerPower":35,"internalEnergy":6}],
];
for(const definition of DEFINITIONS)add(...definition);

// Isaac's sets have their own Mythic stat sheet and reuse the regular equipment art.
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
const TOMB_SET_TEMPLATES=TOMB_SET_CLASSES.flatMap(([classId,setName,family,suffixes,weapon,magicJewelry])=>{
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
  id:`tomb-${classKey}-${slot}`,setId:classKey,setName,slot,requiredLevel,artTemplateId,
  name:`${setName} ${suffix}`,classes:[classId],primary,price:15*(requiredLevel+1)
 }));
});
// Item illustrations share a stable atlas cell across rarities and crafted instances.
// Keep this explicit order: adding catalog entries must never shift existing artwork.
const LEGACY_ART_KEYS=["gear:weapon-fighter-1","gear:weapon-fighter-5","gear:weapon-fighter-10","gear:weapon-fighter-20","gear:weapon-fighter-30","gear:weapon-paladin-1","gear:weapon-paladin-5","gear:weapon-paladin-10","gear:weapon-paladin-20","gear:weapon-paladin-30","gear:weapon-rogue-1","gear:weapon-rogue-5","gear:weapon-rogue-10","gear:weapon-rogue-20","gear:weapon-rogue-30","gear:weapon-ranger-1","gear:weapon-ranger-5","gear:weapon-ranger-10","gear:weapon-ranger-20","gear:weapon-ranger-30","gear:weapon-warlock-1","gear:weapon-warlock-5","gear:weapon-warlock-10","gear:weapon-warlock-20","gear:weapon-warlock-30","gear:weapon-wizard-1","gear:weapon-wizard-5","gear:weapon-wizard-10","gear:weapon-wizard-20","gear:weapon-wizard-30","gear:armor-heavy-1","gear:armor-heavy-5","gear:armor-heavy-15","gear:armor-heavy-25","gear:helmet-heavy-1","gear:helmet-heavy-5","gear:helmet-heavy-10","gear:helmet-heavy-20","gear:helmet-heavy-30","gear:armor-light-1","gear:armor-light-5","gear:armor-light-15","gear:armor-light-25","gear:helmet-light-1","gear:helmet-light-5","gear:helmet-light-10","gear:helmet-light-20","gear:helmet-light-30","gear:armor-cloth-1","gear:armor-cloth-5","gear:armor-cloth-15","gear:armor-cloth-25","gear:helmet-cloth-1","gear:helmet-cloth-5","gear:helmet-cloth-10","gear:helmet-cloth-20","gear:helmet-cloth-30","gear:gloves-1","gear:gloves-5","gear:gloves-15","gear:gloves-25","gear:boots-1","gear:boots-5","gear:boots-15","gear:boots-25","gear:necklace-shell","gear:necklace-pearl","gear:necklace-green","gear:necklace-gem","gear:necklace-silver","gear:necklace-agate","gear:ring-shell","gear:ring-pearl","gear:ring-green","gear:ring-gem","material:wood","material:stone","material:copper","material:hide","material:gem","material:industrial-wood-1","material:industrial-wood-2","material:industrial-wood-3","material:industrial-wood-4","material:industrial-wood-5","material:industrial-stone-1","material:industrial-stone-2","material:industrial-stone-3","material:industrial-stone-4","material:industrial-stone-5","material:industrial-hide-1","material:industrial-hide-2","material:industrial-hide-3","material:industrial-hide-4","material:industrial-hide-5","material:industrial-gem-1","material:industrial-gem-2","material:industrial-gem-3","material:industrial-gem-4","material:industrial-gem-5","consumable:heal","consumable:energy","quest:intel-fragment","quest:rusty-axe","quest:crocodile-meat","quest:strange-spore","quest:pain-medicine","quest:mutant-bile","quest:max-pain-medicine","reward:relz","reward:xp","ui:bag","quest:infected-blood","quest:mutant-bird-meat","consumable:iron-heal","consumable:iron-energy","consumable:copper-heal","consumable:copper-energy"];
const NEW_GEAR_ART=[{"key":"gear:weapon-fighter-40","atlas":"12","index":0,"premium":true},{"key":"gear:weapon-paladin-40","atlas":"12","index":1,"premium":true},{"key":"gear:weapon-rogue-40","atlas":"12","index":2,"premium":true},{"key":"gear:weapon-ranger-40","atlas":"12","index":3,"premium":true},{"key":"gear:weapon-warlock-40","atlas":"12","index":4,"premium":true},{"key":"gear:weapon-wizard-40","atlas":"12","index":5,"premium":true},{"key":"gear:weapon-fighter-50","atlas":"12","index":6,"premium":true},{"key":"gear:weapon-paladin-50","atlas":"12","index":7,"premium":true},{"key":"gear:weapon-rogue-50","atlas":"12","index":8,"premium":true},{"key":"gear:weapon-ranger-50","atlas":"12","index":9,"premium":true},{"key":"gear:weapon-warlock-50","atlas":"12","index":10,"premium":true},{"key":"gear:weapon-wizard-50","atlas":"12","index":11,"premium":true},{"key":"gear:weapon-fighter-60","atlas":"12","index":12,"premium":true},{"key":"gear:weapon-paladin-60","atlas":"12","index":13,"premium":true},{"key":"gear:weapon-rogue-60","atlas":"12","index":14,"premium":true},{"key":"gear:weapon-ranger-60","atlas":"12","index":15,"premium":true},{"key":"gear:weapon-warlock-60","atlas":"13","index":0,"premium":true},{"key":"gear:weapon-wizard-60","atlas":"13","index":1,"premium":true},{"key":"gear:helmet-heavy-45","atlas":"13","index":2,"premium":true},{"key":"gear:helmet-light-45","atlas":"13","index":3,"premium":true},{"key":"gear:helmet-cloth-45","atlas":"13","index":4,"premium":true},{"key":"gear:helmet-heavy-55","atlas":"13","index":5,"premium":true},{"key":"gear:helmet-light-55","atlas":"13","index":6,"premium":true},{"key":"gear:helmet-cloth-55","atlas":"13","index":7,"premium":true},{"key":"gear:armor-heavy-35","atlas":"13","index":8,"premium":false},{"key":"gear:armor-light-35","atlas":"13","index":9,"premium":false},{"key":"gear:armor-cloth-35","atlas":"13","index":10,"premium":false},{"key":"gear:armor-heavy-45","atlas":"13","index":11,"premium":true},{"key":"gear:armor-light-45","atlas":"13","index":12,"premium":true},{"key":"gear:armor-cloth-45","atlas":"13","index":13,"premium":true},{"key":"gear:armor-heavy-55","atlas":"13","index":14,"premium":true},{"key":"gear:armor-light-55","atlas":"13","index":15,"premium":true},{"key":"gear:armor-cloth-55","atlas":"14","index":0,"premium":true},{"key":"gear:gloves-35","atlas":"14","index":1,"premium":false},{"key":"gear:gloves-45","atlas":"14","index":2,"premium":true},{"key":"gear:gloves-55","atlas":"14","index":3,"premium":true},{"key":"gear:boots-35","atlas":"14","index":4,"premium":false},{"key":"gear:boots-45","atlas":"14","index":5,"premium":true},{"key":"gear:boots-55","atlas":"14","index":6,"premium":true},{"key":"gear:ring-earth","atlas":"14","index":7,"premium":false},{"key":"gear:ring-sky","atlas":"14","index":8,"premium":false},{"key":"gear:ring-blood","atlas":"14","index":9,"premium":true},{"key":"gear:ring-vital","atlas":"14","index":10,"premium":true},{"key":"gear:ring-demonslayer","atlas":"14","index":11,"premium":true},{"key":"gear:ring-ward","atlas":"14","index":12,"premium":true},{"key":"gear:necklace-silver","atlas":"14","index":13,"premium":false},{"key":"gear:necklace-agate","atlas":"14","index":14,"premium":false},{"key":"gear:necklace-blood","atlas":"14","index":15,"premium":true},{"key":"gear:necklace-vital","atlas":"15","index":0,"premium":true},{"key":"gear:necklace-demonslayer","atlas":"15","index":1,"premium":true},{"key":"gear:necklace-ward","atlas":"15","index":2,"premium":true},{"key":"gear:necklace-auspice","atlas":"15","index":3,"premium":true},{"key":"gear:necklace-soul","atlas":"15","index":4,"premium":true},{"key":"gear:helmet-heavy-60","atlas":"16","index":0,"premium":true},{"key":"gear:helmet-light-60","atlas":"16","index":1,"premium":true},{"key":"gear:helmet-cloth-60","atlas":"16","index":2,"premium":true}];
const ART_KEYS=[...LEGACY_ART_KEYS,...NEW_GEAR_ART.filter(a=>!LEGACY_ART_KEYS.includes(a.key)).map(a=>a.key)];
const ART_ALIASES={
 'gear:armor-heavy-65':'gear:armor-heavy-55','gear:armor-light-65':'gear:armor-light-55','gear:armor-cloth-65':'gear:armor-cloth-55',
 'gear:gloves-65':'gear:gloves-55','gear:boots-55-tu-vi':'gear:boots-55','gear:ring-soul':'gear:ring-ward','gear:ring-auspice':'gear:ring-demonslayer','quest:mawles-fur':'material:hide','quest:mawles-stones':'material:gem','quest:mawles-report':'quest:intel-fragment','quest:frontier-supply':'ui:bag','quest:frontier-dispatch':'quest:intel-fragment','quest:frontier-fang':'material:hide','quest:frontier-repair-kit':'material:industrial-wood-1','quest:frontier-report':'quest:intel-fragment','quest:rear-intel-fragment':'quest:intel-fragment','quest:rear-strange-spore':'quest:strange-spore'};
const ART_INDEX=new Map(LEGACY_ART_KEYS.map((key,index)=>[key,{key,atlas:String(Math.floor(index/16)+1).padStart(2,'0'),index:index%16}]));
for(const art of NEW_GEAR_ART)ART_INDEX.set(art.key,art);
['iron-heal','iron-energy','copper-heal','copper-energy'].forEach((id,index)=>{const key='consumable:'+id;ART_INDEX.set(key,{key,atlas:'09',index});});
[1,2,3,4].forEach((tier,index)=>{const key='consumable:knowledge-scroll-'+tier;ART_INDEX.set(key,{key,atlas:'10',index});});
ART_INDEX.set('consumable:recall-stone',{key:'consumable:recall-stone',atlas:'11',index:0});
ART_INDEX.set('consumable:companion-sigil',{key:'consumable:companion-sigil',kind:'companion-sigil',atlas:'companion-sigil'});
[1,2,3,4,5].forEach((tier,index)=>{const key='material:industrial-copper-'+tier;ART_INDEX.set(key,{key,kind:'copper-ingot',tier,index,atlas:'copper-ingot'});});
ART_INDEX.set('material:tomb-token',{key:'material:tomb-token',kind:'tomb-token',atlas:'tomb-token'});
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
