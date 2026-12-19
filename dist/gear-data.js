(function(root){
'use strict';
const ALL=['Fighter','Paladin','Rogue','Ranger','Warlock','Wizard'],TEMPLATES=[];
function add(id,name,slot,level,classes,primary){TEMPLATES.push({id,name,slot,requiredLevel:level,classes,primary,price:15*(level+1)});}
// Common values from the revised equipment document. Preserve legacy order for stable affix seeds.
const DEFINITIONS=[
 ["weapon-fighter-1","Kiếm tân thủ","weapon",1,["Fighter"],{"strength":8.0}],
 ["weapon-fighter-5","Kiếm đồng","weapon",5,["Fighter"],{"strength":14.0}],
 ["weapon-fighter-10","Đoản kiếm","weapon",10,["Fighter"],{"strength":21.0}],
 ["weapon-fighter-20","Tinh thiết kiếm","weapon",20,["Fighter"],{"strength":29.0}],
 ["weapon-fighter-30","Bạch kim kiếm","weapon",30,["Fighter"],{"strength":38.0}],
 ["weapon-paladin-1","Chùy tân thủ","weapon",1,["Paladin"],{"strength":6.0,"innerPower":2.0}],
 ["weapon-paladin-5","Chùy đồng","weapon",5,["Paladin"],{"strength":11.0,"innerPower":3.0}],
 ["weapon-paladin-10","Chùy gai","weapon",10,["Paladin"],{"strength":17.0,"innerPower":4.0}],
 ["weapon-paladin-20","Tinh thiết chùy","weapon",20,["Paladin"],{"strength":23.0,"innerPower":6.0}],
 ["weapon-paladin-30","Bạch kim chùy","weapon",30,["Paladin"],{"strength":30.0,"innerPower":8.0}],
 ["weapon-rogue-1","Song đao tân thủ","weapon",1,["Rogue"],{"strength":8.0}],
 ["weapon-rogue-5","Song đao đồng","weapon",5,["Rogue"],{"strength":14.0}],
 ["weapon-rogue-10","Song đao gai","weapon",10,["Rogue"],{"strength":21.0}],
 ["weapon-rogue-20","Song đao bạch ngân","weapon",20,["Rogue"],{"strength":29.0}],
 ["weapon-rogue-30","Song đao truy sát","weapon",30,["Rogue"],{"strength":38.0}],
 ["weapon-ranger-1","Cung tân thủ","weapon",1,["Ranger"],{"strength":8.0}],
 ["weapon-ranger-5","Cung gỗ sồi","weapon",5,["Ranger"],{"strength":14.0}],
 ["weapon-ranger-10","Đồng trường cung","weapon",10,["Ranger"],{"strength":21.0}],
 ["weapon-ranger-20","Bạch ngân cung","weapon",20,["Ranger"],{"strength":29.0}],
 ["weapon-ranger-30","Bạch kim cung","weapon",30,["Ranger"],{"strength":38.0}],
 ["weapon-warlock-1","Sách tân thủ","weapon",1,["Warlock"],{"strength":2.0,"innerPower":6.0}],
 ["weapon-warlock-5","Sách phép cũ nát","weapon",5,["Warlock"],{"strength":3.0,"innerPower":11.0}],
 ["weapon-warlock-10","Sách phép tập sự","weapon",10,["Warlock"],{"strength":4.0,"innerPower":17.0}],
 ["weapon-warlock-20","Sách phép nâng cao","weapon",20,["Warlock"],{"strength":6.0,"innerPower":23.0}],
 ["weapon-warlock-30","Sách phép cội nguồn","weapon",30,["Warlock"],{"strength":8.0,"innerPower":30.0}],
 ["weapon-wizard-1","Trượng tân thủ","weapon",1,["Wizard"],{"innerPower":10.0}],
 ["weapon-wizard-5","Trượng gỗ sồi","weapon",5,["Wizard"],{"innerPower":16.0}],
 ["weapon-wizard-10","Đồng thanh trượng","weapon",10,["Wizard"],{"innerPower":23.0}],
 ["weapon-wizard-20","Tinh thiết trượng","weapon",20,["Wizard"],{"innerPower":31.0}],
 ["weapon-wizard-30","Bạch kim trượng","weapon",30,["Wizard"],{"innerPower":40.0}],
 ["armor-heavy-1","Tân thủ khải","armor",1,["Fighter","Paladin"],{"armor":6.0,"magicResist":4.0,"health":10.0}],
 ["armor-heavy-5","Thanh đồng khải","armor",5,["Fighter","Paladin"],{"armor":10.0,"magicResist":6.0,"health":16.0}],
 ["armor-heavy-15","Tinh thiết khải","armor",15,["Fighter","Paladin"],{"armor":17.0,"magicResist":9.0,"health":26.0}],
 ["armor-heavy-25","Bạch ngân khải","armor",25,["Fighter","Paladin"],{"armor":26.0,"magicResist":14.0,"health":40.0}],
 ["helmet-heavy-1","Tân thủ khôi","helmet",1,["Fighter","Paladin"],{"armor":3.0,"magicResist":1.0,"health":4.0}],
 ["helmet-heavy-5","Thanh đồng khôi","helmet",5,["Fighter","Paladin"],{"armor":5.0,"magicResist":3.0,"health":8.0}],
 ["helmet-heavy-10","Tinh thiết khôi","helmet",10,["Fighter","Paladin"],{"armor":9.0,"magicResist":5.0,"health":14.0}],
 ["helmet-heavy-20","Bạch ngân khôi","helmet",20,["Fighter","Paladin"],{"armor":14.0,"magicResist":10.0,"health":24.0}],
 ["helmet-heavy-30","Bạch kim khôi","helmet",30,["Fighter","Paladin"],{"armor":21.0,"magicResist":15.0,"health":36.0}],
 ["armor-light-1","Tân thủ giáp","armor",1,["Rogue","Ranger"],{"armor":5.0,"magicResist":5.0,"health":10.0}],
 ["armor-light-5","Thanh đồng giáp","armor",5,["Rogue","Ranger"],{"armor":8.0,"magicResist":8.0,"health":16.0}],
 ["armor-light-15","Tinh thiết giáp","armor",15,["Rogue","Ranger"],{"armor":13.0,"magicResist":13.0,"health":26.0}],
 ["armor-light-25","Bạch ngân giáp","armor",25,["Rogue","Ranger"],{"armor":20.0,"magicResist":20.0,"health":40.0}],
 ["helmet-light-1","Tân thủ mạo","helmet",1,["Rogue","Ranger"],{"armor":2.0,"magicResist":2.0,"health":4.0}],
 ["helmet-light-5","Thanh đồng mạo","helmet",5,["Rogue","Ranger"],{"armor":4.0,"magicResist":4.0,"health":8.0}],
 ["helmet-light-10","Tinh thiết mạo","helmet",10,["Rogue","Ranger"],{"armor":7.0,"magicResist":7.0,"health":14.0}],
 ["helmet-light-20","Bạch ngân mạo","helmet",20,["Rogue","Ranger"],{"armor":12.0,"magicResist":12.0,"health":24.0}],
 ["helmet-light-30","Bạch kim mạo","helmet",30,["Rogue","Ranger"],{"armor":18.0,"magicResist":18.0,"health":36.0}],
 ["armor-cloth-1","Tân thủ y","armor",1,["Warlock","Wizard"],{"armor":4.0,"magicResist":6.0,"health":10.0}],
 ["armor-cloth-5","Thanh đồng y","armor",5,["Warlock","Wizard"],{"armor":6.0,"magicResist":10.0,"health":16.0}],
 ["armor-cloth-15","Tinh thiết y","armor",15,["Warlock","Wizard"],{"armor":9.0,"magicResist":17.0,"health":26.0}],
 ["armor-cloth-25","Bạch ngân y","armor",25,["Warlock","Wizard"],{"armor":14.0,"magicResist":26.0,"health":40.0}],
 ["helmet-cloth-1","Tân thủ quan","helmet",1,["Warlock","Wizard"],{"armor":1.0,"magicResist":3.0,"health":4.0}],
 ["helmet-cloth-5","Thanh đồng quan","helmet",5,["Warlock","Wizard"],{"armor":3.0,"magicResist":5.0,"health":10.0}],
 ["helmet-cloth-10","Tinh thiết quan","helmet",10,["Warlock","Wizard"],{"armor":5.0,"magicResist":9.0,"health":14.0}],
 ["helmet-cloth-20","Bạch ngân quan","helmet",20,["Warlock","Wizard"],{"armor":10.0,"magicResist":14.0,"health":24.0}],
 ["helmet-cloth-30","Bạch kim quan","helmet",30,["Warlock","Wizard"],{"armor":15.0,"magicResist":21.0,"health":36.0}],
 ["gloves-1","Găng tay tân thủ","gloves",1,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"accuracy":6.0}],
 ["gloves-5","Găng tay da thú","gloves",5,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"accuracy":11.0}],
 ["gloves-15","Găng tay tinh thiết","gloves",15,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"accuracy":17.0}],
 ["gloves-25","Găng tay bạch ngân","gloves",25,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"accuracy":24.0}],
 ["boots-1","Giày tân thủ","boots",1,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"evasion":3.0}],
 ["boots-5","Giày da thú","boots",5,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"evasion":6.0}],
 ["boots-15","Giày tinh thiết","boots",15,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"evasion":10.0}],
 ["boots-25","Giày bạch ngân","boots",25,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"evasion":15.0}],
 ["necklace-shell","Dây chuyền vỏ sò","necklace",10,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"innerPower":3.0,"energy":3.0}],
 ["necklace-pearl","Dây chuyền ngọc trai","necklace",10,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"strength":3.0,"health":6.0}],
 ["necklace-green","Dây chuyền lục thạch","necklace",20,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"innerPower":5.0,"energy":5.0}],
 ["necklace-gem","Dây chuyền bảo thạch","necklace",20,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"strength":5.0,"health":10.0}],
 ["necklace-silver","Dây Chuyền Địa Hạt","necklace",30,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"strength":9.0,"health":19.0}],
 ["necklace-agate","Dây Chuyền Thiên Sa","necklace",30,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"innerPower":9.0,"energy":10.0}],
 ["ring-shell","Nhẫn vỏ sò","ring",15,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"innerPower":5.0,"internalEnergy":1.0}],
 ["ring-pearl","Nhẫn ngọc trai","ring",15,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"strength":5.0,"critDamage":0.5}],
 ["ring-green","Nhẫn lục thạch","ring",25,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"innerPower":9.0,"internalEnergy":2.0}],
 ["ring-gem","Nhẫn bảo thạch","ring",25,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"strength":9.0,"critDamage":1.0}],
 ["weapon-fighter-40","Vọng Tinh Kiếm","weapon",40,["Fighter"],{"strength":48.0}],
 ["weapon-fighter-50","Huyễn Ảnh Ma Kiếm","weapon",50,["Fighter"],{"strength":59.0}],
 ["weapon-fighter-60","Xích Hồn Ma Kiếm","weapon",60,["Fighter"],{"strength":71.0}],
 ["weapon-paladin-40","Vọng Tinh Chùy","weapon",40,["Paladin"],{"strength":37.0,"innerPower":11.0}],
 ["weapon-paladin-50","Huyễn Ảnh Ma Chùy","weapon",50,["Paladin"],{"strength":45.0,"innerPower":14.0}],
 ["weapon-paladin-60","Xích Hồn Ma Chùy","weapon",60,["Paladin"],{"strength":53.0,"innerPower":18.0}],
 ["weapon-rogue-40","Vọng Tinh Song Đao","weapon",40,["Rogue"],{"strength":48.0}],
 ["weapon-rogue-50","Huyễn Ảnh Ma Đao","weapon",50,["Rogue"],{"strength":59.0}],
 ["weapon-rogue-60","Xích Hồn Ma Đao","weapon",60,["Rogue"],{"strength":71.0}],
 ["weapon-ranger-40","Vọng Tinh Cung","weapon",40,["Ranger"],{"strength":48.0}],
 ["weapon-ranger-50","Huyễn Ảnh Ma Cung","weapon",50,["Ranger"],{"strength":59.0}],
 ["weapon-ranger-60","Xích Hồn Ma Cung","weapon",60,["Ranger"],{"strength":71.0}],
 ["weapon-warlock-40","Vọng Tinh Thư","weapon",40,["Warlock"],{"strength":11.0,"innerPower":37.0}],
 ["weapon-warlock-50","Huyễn Ảnh Ma Thư","weapon",50,["Warlock"],{"strength":14.0,"innerPower":45.0}],
 ["weapon-warlock-60","Xích Hồn Ma Thư","weapon",60,["Warlock"],{"strength":18.0,"innerPower":53.0}],
 ["weapon-wizard-40","Vọng Tinh Trượng","weapon",40,["Wizard"],{"innerPower":50.0}],
 ["weapon-wizard-50","Huyễn Ảnh Ma Trượng","weapon",50,["Wizard"],{"innerPower":61.0}],
 ["weapon-wizard-60","Xích Hồn Ma Trượng","weapon",60,["Wizard"],{"innerPower":73.0}],
 ["helmet-heavy-45","Vọng Tinh Khôi","helmet",40,["Fighter","Paladin"],{"armor":29.0,"magicResist":19.0,"health":48.0}],
 ["helmet-light-45","Vọng Tinh Mạo","helmet",40,["Rogue","Ranger"],{"armor":24.0,"magicResist":24.0,"health":48.0}],
 ["helmet-cloth-45","Vọng Tinh Quan","helmet",40,["Warlock","Wizard"],{"armor":19.0,"magicResist":29.0,"health":48.0}],
 ["helmet-heavy-55","Huyễn Ảnh Thần Khôi","helmet",50,["Fighter","Paladin"],{"armor":38.0,"magicResist":24.0,"health":62.0}],
 ["helmet-light-55","Huyễn Ảnh Kim Mạo","helmet",50,["Rogue","Ranger"],{"armor":31.0,"magicResist":31.0,"health":62.0}],
 ["helmet-cloth-55","Huyễn Ảnh Vân Quan","helmet",50,["Warlock","Wizard"],{"armor":24.0,"magicResist":38.0,"health":62.0}],
 ["armor-heavy-35","Bạch Kim Khải","armor",35,["Fighter","Paladin"],{"armor":36.0,"magicResist":20.0,"health":56.0}],
 ["armor-light-35","Bạch Kim Giáp","armor",35,["Rogue","Ranger"],{"armor":28.0,"magicResist":28.0,"health":56.0}],
 ["armor-cloth-35","Bạch Kim Y","armor",35,["Warlock","Wizard"],{"armor":20.0,"magicResist":36.0,"health":56.0}],
 ["armor-heavy-45","Vọng Tinh Khải","armor",45,["Fighter","Paladin"],{"armor":48.0,"magicResist":26.0,"health":74.0}],
 ["armor-light-45","Vọng Tinh Giáp","armor",45,["Rogue","Ranger"],{"armor":37.0,"magicResist":37.0,"health":74.0}],
 ["armor-cloth-45","Vọng Tinh Y","armor",45,["Warlock","Wizard"],{"armor":26.0,"magicResist":48.0,"health":74.0}],
 ["armor-heavy-55","Huyễn Ảnh Thần Khải","armor",55,["Fighter","Paladin"],{"armor":60.0,"magicResist":32.0,"health":92.0}],
 ["armor-light-55","Huyễn Ảnh Kim Giáp","armor",55,["Rogue","Ranger"],{"armor":46.0,"magicResist":46.0,"health":92.0}],
 ["armor-cloth-55","Huyễn Ảnh Vân Y","armor",55,["Warlock","Wizard"],{"armor":32.0,"magicResist":60.0,"health":92.0}],
 ["gloves-35","Găng tay bạch kim","gloves",35,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"accuracy":32.0}],
 ["gloves-45","Găng tay Vọng tinh","gloves",45,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"accuracy":41.0}],
 ["gloves-55","Găng tay Huyễn Ảnh","gloves",55,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"accuracy":51.0}],
 ["boots-35","Giày Bạch Kim","boots",35,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"evasion":22.0}],
 ["boots-45","Giày Vọng Tinh","boots",45,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"evasion":30.0}],
 ["boots-55","Giày Huyễn Ảnh","boots",55,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"evasion":39.0}],
 ["ring-earth","Nhẫn Địa Hạt","ring",35,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"innerPower":14.0,"internalEnergy":3.0}],
 ["ring-sky","Nhẫn Thiên Sa","ring",35,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"strength":14.0,"critDamage":1.5}],
 ["ring-blood","Nhẫn Ngưng Huyết","ring",45,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"strength":20.0,"critDamage":2.0}],
 ["ring-vital","Nhẫn Tinh Khí","ring",45,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"innerPower":20.0,"internalEnergy":4.0}],
 ["ring-demonslayer","Nhẫn Đồ Ma","ring",55,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"innerPower":27.0,"internalEnergy":5.0}],
 ["ring-ward","Nhẫn Phục Yêu","ring",55,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"strength":27.0,"critDamage":2.5}],
 ["necklace-blood","Dây Chuyền Ngưng Huyết","necklace",40,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"strength":14.0,"health":30.0}],
 ["necklace-vital","Dây Chuyền Tinh Khí","necklace",40,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"innerPower":14.0,"energy":16.0}],
 ["necklace-demonslayer","Dây chuyền Đồ Ma","necklace",50,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"strength":20.0,"health":42.0}],
 ["necklace-ward","Dây Chuyền Phục Yêu","necklace",50,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"innerPower":20.0,"energy":22.0}],
 ["necklace-auspice","Dây chuyền Tường Thụy","necklace",60,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"innerPower":27.0,"energy":30.0}],
 ["necklace-soul","Dây Chuyền Ma Phách","necklace",60,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"strength":27.0,"health":57.0}],
 ["helmet-heavy-60","Xích Hồn Thần Khôi","helmet",60,["Fighter","Paladin"],{"armor":49.0,"magicResist":31.0,"health":80.0}],
 ["helmet-light-60","Xích Hồn Kim Mạo","helmet",60,["Rogue","Ranger"],{"armor":40.0,"magicResist":40.0,"health":80.0}],
 ["helmet-cloth-60","Xích Hồn Vân Quan","helmet",60,["Warlock","Wizard"],{"armor":31.0,"magicResist":49.0,"health":80.0}],
 ["armor-heavy-65","Xích Hồn Đế Khải","armor",65,["Fighter","Paladin"],{"armor":73.0,"magicResist":37.0,"health":110.0}],
 ["armor-light-65","Xích Hồn Huyền Giáp","armor",65,["Rogue","Ranger"],{"armor":55.0,"magicResist":55.0,"health":110.0}],
 ["armor-cloth-65","Xích Hồn Tâm Y","armor",65,["Warlock","Wizard"],{"armor":37.0,"magicResist":73.0,"health":110.0}],
 ["gloves-65","Găng tay Xích Hồn","gloves",65,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"accuracy":62.0}],
 ["boots-55-tu-vi","Giày Xích Hồn","boots",65,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"evasion":49.0}],
 ["ring-soul","Nhẫn Ma Phách","ring",65,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"strength":35.0,"critDamage":3.0}],
 ["ring-auspice","Nhẫn Tường Thụy","ring",65,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"innerPower":35.0,"internalEnergy":6.0}],
 ["weapon-fighter-70","Tử Vi Tiên Kiếm","weapon",70,["Fighter"],{"strength":84.0}],
 ["weapon-paladin-70","Tử Vi Tiên Chùy","weapon",70,["Paladin"],{"strength":63.0,"innerPower":21.0}],
 ["weapon-rogue-70","Tử Vi Đế Đao","weapon",70,["Rogue"],{"strength":84.0}],
 ["weapon-ranger-70","Tử Vi Đế Cung","weapon",70,["Ranger"],{"strength":84.0}],
 ["weapon-warlock-70","Tử Vi Huyền Thư","weapon",70,["Warlock"],{"strength":21.0,"innerPower":63.0}],
 ["weapon-wizard-70","Tử Vi Huyền Trượng","weapon",70,["Wizard"],{"innerPower":88.0}],
 ["weapon-fighter-80","Nguyệt Ma Tiên Kiếm","weapon",80,["Fighter"],{"strength":98.0}],
 ["weapon-paladin-80","Nguyệt Ma Tiên Chùy","weapon",80,["Paladin"],{"strength":74.0,"innerPower":24.0}],
 ["weapon-rogue-80","Nguyệt Ma Đế Đao","weapon",80,["Rogue"],{"strength":98.0}],
 ["weapon-ranger-80","Nguyệt Ma Đế Cung","weapon",80,["Ranger"],{"strength":98.0}],
 ["weapon-warlock-80","Nguyệt Ma Huyền Thư","weapon",80,["Warlock"],{"strength":24.0,"innerPower":74.0}],
 ["weapon-wizard-80","Nguyệt Ma Huyền Trượng","weapon",80,["Wizard"],{"innerPower":102.0}],
 ["weapon-fighter-90","Thiên Cang Tiên Kiếm","weapon",90,["Fighter"],{"strength":113.0}],
 ["weapon-paladin-90","Thiên Cang Tiên Chùy","weapon",90,["Paladin"],{"strength":86.0,"innerPower":27.0}],
 ["weapon-rogue-90","Thiên Cang Đế Đao","weapon",90,["Rogue"],{"strength":113.0}],
 ["weapon-ranger-90","Thiên Cang Đế Cung","weapon",90,["Ranger"],{"strength":113.0}],
 ["weapon-warlock-90","Thiên Cang Huyền Thư","weapon",90,["Warlock"],{"strength":27.0,"innerPower":86.0}],
 ["weapon-wizard-90","Thiên Cang Huyền Trượng","weapon",90,["Wizard"],{"innerPower":117.0}],
 ["weapon-fighter-100","Phục Long Tiên Kiếm","weapon",100,["Fighter"],{"strength":129.0}],
 ["weapon-paladin-100","Phục Long Tiên Chùy","weapon",100,["Paladin"],{"strength":99.0,"innerPower":30.0}],
 ["weapon-rogue-100","Phục Long Đế Đao","weapon",100,["Rogue"],{"strength":129.0}],
 ["weapon-ranger-100","Phục Long Đế Cung","weapon",100,["Ranger"],{"strength":129.0}],
 ["weapon-warlock-100","Phục Long Huyền Thư","weapon",100,["Warlock"],{"strength":30.0,"innerPower":99.0}],
 ["weapon-wizard-100","Phục Long Huyền Trượng","weapon",100,["Wizard"],{"innerPower":133.0}],
 ["helmet-heavy-70","Tử Vi Thần Khôi","helmet",70,["Fighter","Paladin"],{"armor":61.0,"magicResist":39.0,"health":100.0}],
 ["helmet-light-70","Tử Vi Kim Mạo","helmet",70,["Rogue","Ranger"],{"armor":50.0,"magicResist":50.0,"health":100.0}],
 ["helmet-cloth-70","Tử Vi Vân Quan","helmet",70,["Warlock","Wizard"],{"armor":39.0,"magicResist":61.0,"health":100.0}],
 ["helmet-heavy-80","Nguyệt Ma Thần Khôi","helmet",80,["Fighter","Paladin"],{"armor":74.0,"magicResist":52.0,"health":126.0}],
 ["helmet-light-80","Nguyệt Ma Kim Mạo","helmet",80,["Rogue","Ranger"],{"armor":63.0,"magicResist":63.0,"health":126.0}],
 ["helmet-cloth-80","Nguyệt Ma Vân Quan","helmet",80,["Warlock","Wizard"],{"armor":52.0,"magicResist":74.0,"health":126.0}],
 ["helmet-heavy-90","Thiên Cang Thần Khôi","helmet",90,["Fighter","Paladin"],{"armor":88.0,"magicResist":66.0,"health":154.0}],
 ["helmet-light-90","Thiên Cang Kim Mạo","helmet",90,["Rogue","Ranger"],{"armor":77.0,"magicResist":77.0,"health":154.0}],
 ["helmet-cloth-90","Thiên Cang Vân Quan","helmet",90,["Warlock","Wizard"],{"armor":66.0,"magicResist":88.0,"health":154.0}],
 ["helmet-heavy-100","Phục Long Thần Khôi","helmet",100,["Fighter","Paladin"],{"armor":103.0,"magicResist":81.0,"health":184.0}],
 ["helmet-light-100","Phục Long Kim Mạo","helmet",100,["Rogue","Ranger"],{"armor":92.0,"magicResist":92.0,"health":184.0}],
 ["helmet-cloth-100","Phục Long Vân Quan","helmet",100,["Warlock","Wizard"],{"armor":81.0,"magicResist":113.0,"health":184.0}],
 ["armor-heavy-75","Tử Vi Đế Khải","armor",75,["Fighter","Paladin"],{"armor":87.0,"magicResist":45.0,"health":132.0}],
 ["armor-light-75","Tử Vi Huyền Giáp","armor",75,["Rogue","Ranger"],{"armor":66.0,"magicResist":66.0,"health":132.0}],
 ["armor-cloth-75","Tử Vi Tâm Y","armor",75,["Warlock","Wizard"],{"armor":45.0,"magicResist":87.0,"health":132.0}],
 ["armor-heavy-85","Nguyệt Ma Đế Khải","armor",85,["Fighter","Paladin"],{"armor":102.0,"magicResist":56.0,"health":158.0}],
 ["armor-light-85","Nguyệt Ma Huyền Giáp","armor",85,["Rogue","Ranger"],{"armor":79.0,"magicResist":79.0,"health":158.0}],
 ["armor-cloth-85","Nguyệt Ma Tâm Y","armor",85,["Warlock","Wizard"],{"armor":56.0,"magicResist":102.0,"health":158.0}],
 ["armor-heavy-95","Thiên Cang Đế Khải","armor",95,["Fighter","Paladin"],{"armor":118.0,"magicResist":68.0,"health":186.0}],
 ["armor-light-95","Thiên Cang Huyền Giáp","armor",95,["Rogue","Ranger"],{"armor":93.0,"magicResist":93.0,"health":186.0}],
 ["armor-cloth-95","Thiên Cang Tâm Y","armor",95,["Warlock","Wizard"],{"armor":68.0,"magicResist":118.0,"health":186.0}],
 ["armor-heavy-105","Phục Long Đế Khải","armor",105,["Fighter","Paladin"],{"armor":125.0,"magicResist":81.0,"health":206.0}],
 ["armor-light-105","Phục Long Huyền Giáp","armor",105,["Rogue","Ranger"],{"armor":103.0,"magicResist":103.0,"health":206.0}],
 ["armor-cloth-105","Phục Long Tâm Y","armor",105,["Warlock","Wizard"],{"armor":81.0,"magicResist":125.0,"health":206.0}],
 ["gloves-75","Găng tay Tử Vi","gloves",75,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"accuracy":74.0}],
 ["gloves-85","Găng tay Nguyệt Ma","gloves",85,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"accuracy":87.0}],
 ["gloves-95","Găng tay Thiên Cang","gloves",95,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"accuracy":101.0}],
 ["gloves-105","Găng tay Phục Long","gloves",105,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"accuracy":116.0}],
 ["boots-75","Giày Tử Vi","boots",75,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"evasion":60.0}],
 ["boots-85","Giày Nguyệt Ma","boots",85,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"evasion":72.0}],
 ["boots-95","Giày Thiên Cang","boots",95,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"evasion":85.0}],
 ["boots-105","Giày Phục Long","boots",105,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"evasion":99.0}],
 ["ring-physical-75","Nhẫn Thất Sát","ring",75,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"strength":44.0,"critDamage":3.5}],
 ["ring-magic-75","Nhẫn Cửu Thiên","ring",75,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"innerPower":44.0,"internalEnergy":7.0}],
 ["ring-physical-85","Nhẫn Địa Sát","ring",85,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"strength":54.0,"critDamage":4.0}],
 ["ring-magic-85","Nhẫn Thiên La","ring",85,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"innerPower":54.0,"internalEnergy":8.0}],
 ["ring-physical-95","Nhẫn Phách Hồn","ring",95,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"strength":65.0,"critDamage":4.5}],
 ["ring-magic-95","Nhẫn Thủy Ngục","ring",95,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"innerPower":65.0,"internalEnergy":8.0}],
 ["ring-physical-105","Nhẫn Phục Hổ","ring",105,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"strength":77.0,"critDamage":5.0}],
 ["ring-magic-105","Nhẫn La Hán","ring",105,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"innerPower":77.0,"internalEnergy":9.0}],
 ["necklace-physical-70","Dây Chuyền Thất Sát","necklace",70,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"strength":35.0,"health":73.0}],
 ["necklace-magic-70","Dây chuyền Cửu Thiên","necklace",70,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"innerPower":35.0,"energy":38.0}],
 ["necklace-physical-80","Dây Chuyền Địa Sát","necklace",80,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"strength":44.0,"health":91.0}],
 ["necklace-magic-80","Dây chuyền Thiên La","necklace",80,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"innerPower":44.0,"energy":47.0}],
 ["necklace-physical-90","Dây Chuyền Phách Hồn","necklace",90,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"strength":54.0,"health":112.0}],
 ["necklace-magic-90","Dây chuyền Thủy Ngục","necklace",90,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"innerPower":54.0,"energy":58.0}],
 ["necklace-physical-100","Dây Chuyền Phục Hổ","necklace",100,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"strength":65.0,"health":134.0}],
 ["necklace-magic-100","Dây chuyền La Hán","necklace",100,["Fighter","Paladin","Rogue","Ranger","Warlock","Wizard"],{"innerPower":65.0,"energy":69.0}]
];
for(const definition of DEFINITIONS)add(...definition);

// Each class keeps the same set, slot names and illustrations across exchange tiers.
const TOMB_SET_CLASSES=[
 ['Fighter','Đấu Sĩ Nhuệ Ảnh','heavy',['Kiếm','Khôi','Khải','Uyển','Hài'],{strength:58}],
 ['Paladin','Kỵ Binh Huy Hoàng','heavy',['Chùy','Khôi','Khải','Uyển','Hài'],{strength:46,innerPower:12}],
 ['Rogue','Thích Khách Dạ Ma','light',['Đao','Mạo','Giáp','Sáo','Ngoa'],{strength:58}],
 ['Ranger','Xạ Thủ Nguyệt Ảnh','light',['Cung','Mạo','Giáp','Sáo','Ngoa'],{strength:58}],
 ['Warlock','Thuật Sĩ Kỳ Cảnh','cloth',['Thư','Quan','Y','Thủ','Lý'],{strength:12,innerPower:46}],
 ['Wizard','Pháp Sư Linh Động','cloth',['Trượng','Quan','Y','Thủ','Lý'],{innerPower:61}]
];
const TOMB_SET_PROTECTION={
 "heavy": {
  "helmet": {
   "armor": 32.0,
   "magicResist": 22.0,
   "health": 54.0
  },
  "armor": {
   "armor": 55.0,
   "magicResist": 31.0,
   "health": 86.0
  }
 },
 "light": {
  "helmet": {
   "armor": 27.0,
   "magicResist": 27.0,
   "health": 54.0
  },
  "armor": {
   "armor": 43.0,
   "magicResist": 43.0,
   "health": 86.0
  }
 },
 "cloth": {
  "helmet": {
   "armor": 22.0,
   "magicResist": 32.0,
   "health": 54.0
  },
  "armor": {
   "armor": 31.0,
   "magicResist": 55.0,
   "health": 86.0
  }
 }
};
const SIGNATURE_50_WEAPONS={
 Fighter:{strength:90},Paladin:{strength:68,innerPower:22},Rogue:{strength:90},
 Ranger:{strength:90},Warlock:{strength:22,innerPower:68},Wizard:{innerPower:93}
};
const SIGNATURE_50_PROTECTION={
 "heavy": {
  "helmet": {
   "armor": 58.0,
   "magicResist": 36.0,
   "health": 94.0
  },
  "armor": {
   "armor": 91.0,
   "magicResist": 49.0,
   "health": 140.0
  }
 },
 "light": {
  "helmet": {
   "armor": 47.0,
   "magicResist": 47.0,
   "health": 94.0
  },
  "armor": {
   "armor": 70.0,
   "magicResist": 70.0,
   "health": 140.0
  }
 },
 "cloth": {
  "helmet": {
   "armor": 36.0,
   "magicResist": 58.0,
   "health": 94.0
  },
  "armor": {
   "armor": 49.0,
   "magicResist": 91.0,
   "health": 140.0
  }
 }
};
const signatureMagicJewelry=(classId,slot)=>(slot==='ring'?['Warlock','Wizard']:['Paladin','Wizard']).includes(classId);
const SIGNATURE_30_TEMPLATES=TOMB_SET_CLASSES.flatMap(([classId,setName,family,suffixes,weapon])=>{
 const classKey=classId.toLowerCase(),protection=TOMB_SET_PROTECTION[family];
 const pieces=[
  ['weapon',30,`weapon-${classKey}-30`,suffixes[0],weapon],
  ['helmet',30,`helmet-${family}-30`,suffixes[1],protection.helmet],
  ['armor',35,`armor-${family}-35`,suffixes[2],protection.armor],
  ['gloves',35,'gloves-35',suffixes[3],{accuracy:36}],
  ['boots',35,'boots-35',suffixes[4],{evasion:25}],
  ['ring',35,signatureMagicJewelry(classId,'ring')?'ring-earth':'ring-sky','Giới',signatureMagicJewelry(classId,'ring')?{innerPower:16,internalEnergy:5}:{strength:16,critDamage:1.7}],
  ['necklace',30,signatureMagicJewelry(classId,'necklace')?'necklace-agate':'necklace-silver','Liên',signatureMagicJewelry(classId,'necklace')?{innerPower:11,energy:12}:{strength:11,health:23}]
 ];
 return pieces.map(([slot,requiredLevel,artTemplateId,suffix,primary])=>({
  id:`tomb-${classKey}-${slot}`,setId:classKey,setName,setTier:30,slot,requiredLevel,artTemplateId,
  name:`${setName} ${suffix}`,classes:[classId],primary,price:15*(requiredLevel+1)
 }));
});
const SIGNATURE_50_TEMPLATES=SIGNATURE_30_TEMPLATES.map(item=>{
 const classId=item.classes[0];
 const family=TOMB_SET_CLASSES.find(([id])=>id===classId)[2];
 const primary={
  weapon:SIGNATURE_50_WEAPONS[classId],...SIGNATURE_50_PROTECTION[family],
  gloves:{accuracy:77},boots:{evasion:59},
  ring:signatureMagicJewelry(classId,'ring')?{innerPower:41,internalEnergy:8}:{strength:41,critDamage:3.8},
  necklace:signatureMagicJewelry(classId,'necklace')?{innerPower:30,energy:32}:{strength:30,health:62}
 }[item.slot];
 const requiredLevel=item.requiredLevel+20;
 return {...item,id:`${item.id}-50`,setTier:50,exchangeBase:`gear-${item.id}-Mythic`,
  requiredLevel,primary,price:15*(requiredLevel+1)};
});
// Match the Common piece by level, class and slot, including the two jewelry variants.
// Only primary stats scale. The inherited artTemplateId stays on the original Lv30–35 set.
const RATE_KEYS=new Set(['critChance','critDamage','damageReduction','omniVamp','magicPenetration','armorPenetration']);
function roundSignatureStat(key,value){
 const scale=RATE_KEYS.has(key)?10:1;
 return Math.round(value*scale)/scale;
}
const SIGNATURE_70_TEMPLATES=SIGNATURE_50_TEMPLATES.map(item=>{
 const classId=item.classes[0],requiredLevel=item.requiredLevel+20;
 const jewelry=item.slot==='ring'||item.slot==='necklace';
 const common=TEMPLATES.find(t=>t.requiredLevel===requiredLevel&&t.slot===item.slot&&t.classes.includes(classId)
  &&(!jewelry||Object.hasOwn(t.primary,'innerPower')===signatureMagicJewelry(classId,item.slot)));
 const primary=Object.fromEntries(Object.entries(common.primary).map(([key,value])=>[key,roundSignatureStat(key,value*1.52)]));
 return {...item,id:`tomb-${item.setId}-${item.slot}-70`,setTier:70,exchangeBase:`gear-${item.id}-Mythic`,
  requiredLevel,primary,price:15*(requiredLevel+1)};
});
const TOMB_SET_TEMPLATES=[...SIGNATURE_30_TEMPLATES,...SIGNATURE_50_TEMPLATES,...SIGNATURE_70_TEMPLATES];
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
// Level70–105 collections: authored cell boundaries keep every item centered without stretching.
const HIGH_GEAR_ART=[
 {
  "atlas": "25",
  "rows": [
   0,
   280,
   560,
   841,
   1121,
   1402
  ],
  "ids": [
   "weapon-fighter-70",
   "weapon-paladin-70",
   "weapon-rogue-70",
   "weapon-ranger-70",
   "weapon-warlock-70",
   "weapon-wizard-70",
   "gloves-75",
   "boots-75",
   "helmet-heavy-70",
   "helmet-light-70",
   "helmet-cloth-70",
   null,
   "armor-heavy-75",
   "armor-light-75",
   "armor-cloth-75",
   null,
   "ring-physical-75",
   "ring-magic-75",
   "necklace-physical-70",
   "necklace-magic-70"
  ]
 },
 {
  "atlas": "26",
  "rows": [
   0,
   279,
   559,
   821,
   1104,
   1402
  ],
  "ids": [
   "weapon-fighter-80",
   "weapon-paladin-80",
   "weapon-rogue-80",
   "weapon-ranger-80",
   "weapon-warlock-80",
   "weapon-wizard-80",
   "gloves-85",
   "boots-85",
   "helmet-heavy-80",
   "helmet-light-80",
   "helmet-cloth-80",
   null,
   "armor-heavy-85",
   "armor-light-85",
   "armor-cloth-85",
   null,
   "ring-physical-85",
   "ring-magic-85",
   "necklace-physical-80",
   "necklace-magic-80"
  ]
 },
 {
  "atlas": "27",
  "rows": [
   0,
   279,
   560,
   840,
   1121,
   1402
  ],
  "ids": [
   "weapon-fighter-90",
   "weapon-paladin-90",
   "weapon-rogue-90",
   "weapon-ranger-90",
   "weapon-warlock-90",
   "weapon-wizard-90",
   "gloves-95",
   "boots-95",
   "helmet-heavy-90",
   "helmet-light-90",
   "helmet-cloth-90",
   null,
   "armor-heavy-95",
   "armor-light-95",
   "armor-cloth-95",
   null,
   "ring-physical-95",
   "ring-magic-95",
   "necklace-physical-90",
   "necklace-magic-90"
  ]
 },
 {
  "atlas": "28",
  "rows": [
   0,
   279,
   559,
   837,
   1120,
   1402
  ],
  "ids": [
   "weapon-fighter-100",
   "weapon-paladin-100",
   "weapon-rogue-100",
   "weapon-ranger-100",
   "weapon-warlock-100",
   "weapon-wizard-100",
   "gloves-105",
   "boots-105",
   "helmet-heavy-100",
   "helmet-light-100",
   "helmet-cloth-100",
   null,
   "armor-heavy-105",
   "armor-light-105",
   "armor-cloth-105",
   null,
   "ring-physical-105",
   "ring-magic-105",
   "necklace-physical-100",
   "necklace-magic-100"
  ]
 }
];
for(const {atlas,rows,ids}of HIGH_GEAR_ART)ids.forEach((id,index)=>{
 if(!id)return;const columns=[0,281,561,841,1122],col=index%4,row=Math.floor(index/4);
 NEW_GEAR_ART.push({key:'gear:'+id,atlas,index,premium:true,width:1122,height:1402,rect:[columns[col]+2,rows[row]+2,columns[col+1]-columns[col]-4,rows[row+1]-rows[row]-4]});
});
const HARVEST_ART_IDS=['bird-meat','fish','honey','pepper','rice','corn','tomato','lettuce','sugarcane','ginger','meat','mineral-salt'];
const PREPARATION_ART_KEYS=["consumable:vegetable-stew","consumable:cabbage-chicken","consumable:grilled-skewers","consumable:stir-fried-greens","consumable:roasted-meat","consumable:honey-chicken","consumable:pepper-fish","consumable:fried-cabbage","consumable:field-ration","material:refined-sugar","material:rice-grain","consumable:honey-wine","consumable:bourbon","material:flour"];
const VEYRATH_COOKING_KEYS=["consumable:chicken-curry", "consumable:meat-sandwich", "consumable:fried-potatoes", "consumable:battered-fish", "consumable:gin", "consumable:grape-wine", "consumable:mushroom-chicken", "consumable:sashimi", "material:lemon", "material:lemon-leaf", "material:juniper", "material:grapes", "material:forest-mushroom", "material:dried-fruit"];
const HEARTH_MEAL_KEYS=["consumable:ginger-tea", "consumable:honey-corn-cake", "consumable:dried-fruit-cookie", "consumable:mushroom-porridge"];
const ART_KEYS=[...new Set([...HARVEST_ART_IDS.filter(id=>!LEGACY_ART_KEYS.includes('material:'+id)).map(id=>'material:'+id),...LEGACY_ART_KEYS,...NEW_GEAR_ART.filter(a=>!LEGACY_ART_KEYS.includes(a.key)).map(a=>a.key),...PREPARATION_ART_KEYS,...VEYRATH_COOKING_KEYS,...HEARTH_MEAL_KEYS])];
const ART_ALIASES={};
const ART_INDEX=new Map(LEGACY_ART_KEYS.map((key,index)=>[key,{key,atlas:String(Math.floor(index/16)+1).padStart(2,'0'),index:index%16}]));
for(const art of NEW_GEAR_ART)ART_INDEX.set(art.key,art);
['copper-heal','copper-energy'].forEach((id,index)=>{const key='consumable:'+id;ART_INDEX.set(key,{key,atlas:'09',index:index+2});});
['greater-heal','greater-energy'].forEach((id,index)=>{const key='consumable:'+id;ART_INDEX.set(key,{key,atlas:'22',index});});
[1,2,3,4].forEach((tier,index)=>{const key='consumable:knowledge-scroll-'+tier;ART_INDEX.set(key,{key,atlas:'10',index});});
ART_INDEX.set('consumable:knowledge-scroll-5',{key:'consumable:knowledge-scroll-5',file:'knowledge-scroll-5.webp',width:256,height:256,rect:[0,0,256,256]});
ART_INDEX.set('consumable:recall-stone',{key:'consumable:recall-stone',atlas:'11',index:0});
ART_INDEX.set('consumable:companion-sigil',{key:'consumable:companion-sigil',kind:'companion-sigil',atlas:'companion-sigil'});
for(const [row,family] of ['copper','sandal'].entries())for(let tier=1;tier<=5;tier++){
 const key='material:industrial-'+family+'-'+tier;
 ART_INDEX.set(key,{key,atlas:'24',index:row*5+tier-1});
}
ART_INDEX.set('material:tomb-token',{key:'material:tomb-token',kind:'tomb-token',atlas:'tomb-token'});
ART_INDEX.set('material:tower-token',{key:'material:tower-token',file:'material-tower-token.webp',width:256,height:256,rect:[0,0,256,256]});
for(const [index,key]of ['consumable:omni-teleport-stone','material:nightmoon-token'].entries())ART_INDEX.set(key,{key,file:'item-silverwater-teleport.webp',width:768,height:384,rect:[index*384+1,1,382,382]});
[
 'fine-hide','water-spirit',
 ...[1,2,3,4,5].map(tier=>'industrial-fine-hide-'+tier),
 ...[1,2,3,4,5].map(tier=>'industrial-water-spirit-'+tier)
].forEach((id,index)=>{const key='material:'+id;ART_INDEX.set(key,{key,atlas:'23',index});});
ART_INDEX.set('material:sandal',{key:'material:sandal',kind:'raw-sandal',atlas:'sandal'});
for(const [index,id]of ['mineral-salt','energy-herb','healing-herb','potato','carrot','cabbage','garlic','meat'].entries()){
 const key='material:'+id;ART_INDEX.set(key,{key,atlas:'cooking',index});
}
for(const [offset,id]of ['vegetable-stew','stir-fried-greens','grilled-skewers'].entries()){
 const key='consumable:'+id;ART_INDEX.set(key,{key,atlas:'cooking',index:offset+8});
}
for(const [index,id]of HARVEST_ART_IDS.entries()){const key='material:'+id;ART_INDEX.set(key,{key,atlas:'harvest',index});}
for(const [index,key]of PREPARATION_ART_KEYS.entries())ART_INDEX.set(key,{key,atlas:'meals',index});
ART_INDEX.set('material:flour',{key:'material:flour',file:'item-flour.webp',width:256,height:256,rect:[1,1,254,254]});
for(const [index,key]of VEYRATH_COOKING_KEYS.entries())ART_INDEX.set(key,{key,file:'item-veyrath-cooking.webp',width:1024,height:1024,rect:[index%4*256+1,Math.floor(index/4)*256+1,254,254]});
for(const [index,key]of HEARTH_MEAL_KEYS.entries())ART_INDEX.set(key,{key,file:'item-hearth-meals.webp',width:512,height:512,rect:[index%2*256+1,Math.floor(index/2)*256+1,254,254]});
function artFor(key){return ART_INDEX.get(ART_ALIASES[key]||key)||null;}
function singleItemArtHTML(key,file){return `<span class="item-art item-cooking-art item-single-art" data-item-art="${key}" aria-hidden="true"><svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice"><image href="assets/${file}" width="100" height="100"/></svg></span>`;}
function itemArtHTML(key){
 const found=artFor(key);
 if(found?.fit){
  const [x,y,w,h]=found.rect;
  return `<span class="item-art item-material-art" data-grade="${found.backdrop}" data-item-art="${found.key}" aria-hidden="true"><svg viewBox="0 0 ${w} ${h}"><svg width="${w}" height="${h}" overflow="hidden"><image href="assets/${found.file}" x="${-x}" y="${-y}" width="${found.width}" height="${found.height}"/></svg></svg></span>`;
 }
 if(found?.file)return `<span class="item-art item-cooking-art ${found.width/found.rect[2]<2&&found.height/found.rect[3]<2?'item-single-art':''}" data-item-art="${found.key}" aria-hidden="true"><svg viewBox="${found.rect.join(' ')}" preserveAspectRatio="xMidYMid slice"><image href="assets/${found.file}" width="${found.width}" height="${found.height}"/></svg></span>`;if(found?.atlas==='meals'){const x=(found.index%4)*256+1,y=Math.floor(found.index/4)*256+1;return `<span class="item-art item-cooking-art" data-item-art="${found.key}" aria-hidden="true"><svg viewBox="${x} ${y} 254 254" preserveAspectRatio="xMidYMid slice"><image href="assets/item-meals.webp" width="1024" height="1024"/></svg></span>`;}if(found?.atlas==='harvest'){const x=(found.index%4)*256,y=Math.floor(found.index/4)*256;return `<span class="item-art item-cooking-art" data-item-art="${found.key}" aria-hidden="true"><svg viewBox="${x} ${y} 256 256" preserveAspectRatio="xMidYMid slice"><image href="assets/item-harvest.webp" width="1024" height="768"/></svg></span>`;}if(found?.rect)return `<span class="item-art item-premium-art item-atlas-${found.atlas}" data-item-art="${found.key}" aria-hidden="true"><svg viewBox="${found.rect.join(' ')}" preserveAspectRatio="xMidYMid slice"><image href="assets/item-atlas-${found.atlas}.webp" width="${found.width}" height="${found.height}"/></svg></span>`;if(found?.atlas==='cooking'){const x=(found.index%4)*362,y=Math.floor(found.index/4)*362;return `<span class="item-art item-cooking-art" data-item-art="${found.key}" aria-hidden="true"><svg viewBox="${x} ${y} 362 362" preserveAspectRatio="xMidYMid slice"><image href="assets/item-cooking.webp" width="1448" height="1086"/></svg></span>`;}if(found?.kind==='companion-sigil')return singleItemArtHTML(found.key,'companion-sigil.webp');if(found?.kind==='tomb-token')return singleItemArtHTML(found.key,'material-tomb-token.webp');if(found?.kind==='raw-sandal')return singleItemArtHTML(found.key,'material-sandal.webp');const art=found||artFor('ui:bag');return `<span class="item-art item-cooking-art item-atlas-${art.atlas}" data-item-art="${art.key}"${found?'':' data-item-art-fallback'} aria-hidden="true"><svg viewBox="${art.index%4*100+.25} ${Math.floor(art.index/4)*100+.25} 99.5 99.5" preserveAspectRatio="xMidYMid slice"><image href="assets/item-atlas-${art.atlas}.webp" width="400" height="400" preserveAspectRatio="none"/></svg></span>`;}
function gearArtHTML(item){
 const art=itemArtHTML('gear:'+(item.artTemplateId||item.templateId||item.id)),level=item.enhancementLevel||0;if(!level)return art;
 const glow=level>=12?'gold':level>=11?'violet':level>=9?'blue':level>=7?'green':level>=5?'white':'';
 return `<span class="enhanced-item ${glow?'enhancement-glow enhancement-'+glow:''}" data-enhancement="${level}" aria-hidden="true">${art}<b class="enhancement-badge">+${level}</b>${glow?'<i class="enhancement-spark"></i>':''}</span>`;
}
function registerArt(entries){for(const entry of entries)ART_INDEX.set(entry.key,entry);root.RemnantItemArt.keys=Object.freeze([...new Set([...root.RemnantItemArt.keys,...entries.map(e=>e.key)])]);}
root.RemnantItemArt={registerArt,keys:Object.freeze(ART_KEYS),aliases:Object.freeze(ART_ALIASES),get:artFor,html:itemArtHTML,gear:gearArtHTML,material:id=>itemArtHTML('material:'+id),consumable:id=>itemArtHTML('consumable:'+id),quest:id=>itemArtHTML('quest:'+id),reward:type=>itemArtHTML('reward:'+type)};
root.RemnantGear={TEMPLATES,TOMB_SET_TEMPLATES,RATE_KEYS,roundSignatureStat};
// Paired health and energy flasks. Lv1, Lv10 and Lv70 share one sheet.
registerArt(['heal','energy','iron-heal','iron-energy','crimson-heal','crimson-energy'].map((id,i)=>({
 key:'consumable:'+id,file:'item-potions.webp',width:640,height:979,
 rect:[(i%2)*320+1,Math.floor(i/2)*320+1,318,i<4?318:337]
})));
// Row-major, four 128px cells per row. Keep legacy atlas positions intact for non-quest items.
const QUEST_SHEETS=[
 [
  'intel-fragment','rusty-axe','crocodile-meat','strange-spore',
  'pain-medicine','rear-intel-fragment','rear-strange-spore','mutant-bile',
  'max-pain-medicine','infected-blood','mutant-bird-meat','frontier-supply',
  'frontier-dispatch','frontier-fang','frontier-repair-kit','frontier-report'
 ],
 [
  'mawles-fur','mawles-stones','mawles-report','arragona-crab-shell',
  'arragona-deep-residue','arragona-water-report','hannah-spore-pouch','side-soldier-badge',
  'side-thief-pouch','side-dressing','side-lotus-pollen','side-cobra-scale',
  'side-spider-silk','veyrath-station-tag','veyrath-pressure-core','veyrath-repair-core'
 ],
 [
  'factory-pressure-seal','factory-reverse-circuit','depth-insulation-plate','depth-charged-scale',
  'west-lead-seal','west-wolf-clasp','west-brake-band','late-pressure-joint',
  'late-hound-fluid','late-bronze-order','sewer-staff-card'
 ]
];
registerArt(QUEST_SHEETS.flatMap((ids,sheet)=>ids.map((id,index)=>({
 key:'quest:'+id,file:'quest-items-'+(sheet+1)+'.webp',
 width:512,height:Math.ceil(ids.length/4)*128,
 rect:[index%4*128+1,Math.floor(index/4)*128+1,126,126]
}))));
})(globalThis);
