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
 {title:'Kiểm tra cổng Tây',npcId:'cedric',npcName:'Tướng Quân Cedric',turnInNpcId:'anderson',turnInNpcName:'Anderson',kind:'talk',required:1,objective:'Gặp Anderson tại cổng Tây Thành Solgaard',intro:'Các doanh trại vòng ngoài đã thất thủ. Binh sĩ bị thương đang rút về Solgaard, và quân y vẫn còn ngoài thành. Ta cần ngươi ra cổng Tây, gặp Anderson và kiểm tra tình hình ngay.',readyText:'Quân do thám vẫn chưa phát hiện động tĩnh mới. Kinh thành tạm thời ổn, nhưng một con sói đang chặn đường về của quân y.',rewards:[{type:'xp',amount:25},{type:'relz',amount:10}]},
 {title:'Mở đường cho quân y',npcId:'anderson',npcName:'Anderson',kind:'cull',zoneId:'irrowa',required:1,objectives:[{target:'wolf',required:1}],intro:'Một con sói đang chặn đường đoàn quân y. Hãy vào rừng Irrawa, hạ 1 Sói Hoang rồi về báo cho ta.',readyText:'Con đường đã an toàn hơn. Nhờ ngươi, các quân y có thể đưa người bị thương về Solgaard. Hãy mang tình hình này báo lại cho tướng quân.',rewards:[{type:'xp',amount:300},{type:'relz',amount:100},{type:'item',id:'heal',amount:3}]},
 {title:'Báo cáo về Cedric',npcId:'anderson',npcName:'Anderson',turnInNpcId:'cedric',turnInNpcName:'Tướng Quân Cedric',kind:'talk',required:1,objective:'Báo cáo tình hình cổng Tây cho Tướng Quân Cedric',intro:'Hãy báo lại với Tướng Quân Cedric: quân do thám chưa thấy động tĩnh bất thường, và mối đe dọa đối với quân y trên đường rừng đã được xử lý.',readyText:'Ngươi đã làm tốt nhiệm vụ. Nhưng quân do thám vừa báo một vấn đề cấp bách khác: mật báo của họ đã bị mất trong rừng.',rewards:[{type:'xp',amount:25},{type:'relz',amount:10}]},
 {title:'Thu hồi mật báo',npcId:'cedric',npcName:'Tướng Quân Cedric',turnInNpcId:'anderson',turnInNpcName:'Anderson',kind:'drop',zoneId:'irrowa',required:3,eligible:['bandit','archer','shaman'],objective:'Thu thập 3 Mảnh Mật Báo tại rừng Irrawa',intro:'Quân do thám đã đánh mất mật báo trong Irrawa. Có thể nó đã rơi vào tay Cướp rừng, Cung thủ lưu vong hoặc Pháp sư hoang dã. Hãy thu hồi 3 Mảnh Mật Báo từ chúng và đưa cho Anderson.',readyText:'Ba mảnh đã đầy đủ. Ta sẽ chuyển mật báo cho tướng quân ngay. Hãy trở lại gặp Cedric để nhận chỉ thị tiếp theo.',rewards:[{type:'xp',amount:300},{type:'relz',amount:100},{type:'item',id:'heal',amount:3}]},
 {title:'Chuẩn bị chiến đấu',npcId:'cedric',npcName:'Tướng Quân Cedric',turnInNpcId:'arch',turnInNpcName:'Thợ rèn Arch',kind:'talk',required:1,objective:'Gặp Thợ rèn Arch để chuẩn bị vũ khí',intro:'Ta đã đọc mật báo. Từ lúc này, hãy cảnh giác cao độ và sẵn sàng cho bất cứ bất trắc nào. Đến gặp Thợ rèn Arch, ông ấy sẽ chuẩn bị một vũ khí phù hợp cho ngươi.',readyText:'Cedric đã dặn ta chuẩn bị cho ngươi. Cầm lấy vũ khí này, một Lệnh Bài Hiệu Triệu và 3 Cuộn XP Lv.1 để huấn luyện Đồng Hành đầu tiên. Ngươi đã hoàn thành tuyến nhiệm vụ Nghĩa vụ người lính.',rewards:[{type:'xp',amount:100},{type:'relz',amount:50},{type:'classWeapon',level:5,rarity:'Uncommon',amount:1},{type:'companionToken',amount:1},{type:'scroll',id:'knowledge-scroll-1',amount:3}]}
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
 {title:'Quân lệnh nơi biên ải',npcId:'cedric',npcName:'Tướng Quân Cedric',turnInNpcId:'alaric',turnInNpcName:'Phó Chỉ huy Alaric',kind:'talk',required:1,objective:'Qua cổng Bolspock, gặp Alaric bên lều chỉ huy phía bắc doanh trại',intro:'Từ Hậu tuyến Bolspock, qua cổng vào doanh trại Tiền đồn Biên giới. Tìm lều cờ xanh phía bắc trại và trao quân lệnh cho Phó Chỉ huy Alaric.',readyText:'Quân lệnh đến đúng lúc. Trại vẫn vững, kho lương còn đầy. Nhưng ba xe chở hàng đã mất tích ngoài cổng đông bắc. Ta cần ngươi mở lại đường tiếp tế.',rewards:[{type:'xp',amount:150},{type:'relz',amount:100}]},
 {title:'Mở đường tiếp tế',npcId:'alaric',npcName:'Phó Chỉ huy Alaric',kind:'cull',required:12,objectives:[{target:'frontierThief',required:6},{target:'frontierArcher',required:6}],intro:'Qua hai tháp canh ở góc đông bắc trại, ngươi sẽ thấy con đường bị phục kích. Hãy hạ 6 Đạo Tặc Biên giới và 6 Xạ Binh Biên giới ngoài chiến lũy, rồi báo lại cho ta.',readyText:'Các toán phục kích đã bị đẩy lùi. Giờ chúng ta có thể tìm lại số quân nhu còn sót trên những chuyến xe.',rewards:[{type:'xp',amount:550},{type:'relz',amount:350}]},
 {title:'Những chuyến xe không trở về',npcId:'alaric',npcName:'Phó Chỉ huy Alaric',turnInNpcId:'elise',turnInNpcName:'Quân nhu Elise',kind:'interact',required:6,pointGroup:'supplies',questItem:{id:'frontier-supply',name:'Kiện Quân Nhu',icon:'▣',description:'Quân nhu thu hồi từ xe tiếp tế ngoài chiến lũy. Giao đủ 6 kiện cho Quân nhu Elise tại doanh trại Tiền đồn Biên giới.'},intro:'Tìm 6 Kiện Quân Nhu cạnh những xe đổ ngoài chiến lũy. Mang về cho Elise ở kho phía nam trại, bên cạnh lán cứu thương.',readyText:'Đủ sáu kiện rồi. Ta sẽ cho người kiểm hàng trước khi nhập kho. Nhưng trên một số kiện lại có dấu niêm phong của chính quân đội Tebacia...',rewards:[{type:'xp',amount:300},{type:'relz',amount:175},{type:'item',id:'iron-heal',amount:3}]},
 {title:'Quân lệnh bị bóp méo',npcId:'elise',npcName:'Quân nhu Elise',kind:'drop',required:5,eligible:['frontierInfantry'],dropChance:QUEST_ITEM_DROP_CHANCE,objective:'Thu thập 5 Quân Lệnh Rách từ Bộ Binh Biên giới, mang về cho Elise',questItem:{id:'frontier-dispatch',name:'Quân Lệnh Rách',icon:'▤',description:'Mệnh lệnh thu được từ Bộ Binh Biên giới có dấu hiệu bị sửa đổi. Mang đủ 5 bản về cho Quân nhu Elise tại Tiền đồn Biên giới.'},intro:'Vì sao binh sĩ Tebacia lại tấn công xe tiếp tế của chúng ta? Hãy tìm 5 Quân Lệnh Rách từ Bộ Binh Biên giới để ta đối chiếu chữ viết và con dấu.',readyText:'Những mệnh lệnh này đã bị sửa. Có kẻ muốn binh sĩ chặn chính đường sống của tiền đồn. Ta còn thấy thứ chất tím bám trên giấy.',rewards:[{type:'xp',amount:550},{type:'relz',amount:350}]},
 {title:'Dấu vết dưới tro tàn',npcId:'elise',npcName:'Quân nhu Elise',turnInNpcId:'alaric',turnInNpcName:'Phó Chỉ huy Alaric',kind:'interact',required:3,pointGroup:'investigate',intro:'Kiểm tra xe cháy bên đường tiếp tế, hố nổ phía bắc con đường và chốt gác đổ nát ở đông nam chiến trường. Mang những điều ngươi phát hiện về báo cho Phó Chỉ huy Alaric.',readyText:'Cùng một chất lạ dọc tuyến vận chuyển... Chuyện này liên quan đến những gì đã xảy ra ở Bolspock. Trước mắt, ta phải bảo vệ người thu gom quân nhu.',rewards:[{type:'xp',amount:300},{type:'relz',amount:175}]},
 {title:'Bầy săn ngoài chiến lũy',npcId:'alaric',npcName:'Phó Chỉ huy Alaric',kind:'cull',required:9,objectives:[{target:'leopard',required:9}],intro:'Báo Đốm hoang liên tục tấn công những người ra ngoài trại. Tiêu diệt 9 con để đội quân nhu có thể tiếp tục công việc an toàn.',readyText:'Các đội thu gom đã có thể ra ngoài. Trên nanh của một con báo có những đường vân đen giống dấu vết trên quân nhu. Elise cần xem thứ này.',rewards:[{type:'xp',amount:650},{type:'relz',amount:425}]},
 {title:'Chứng cứ từ nanh vuốt',npcId:'alaric',npcName:'Phó Chỉ huy Alaric',turnInNpcId:'elise',turnInNpcName:'Quân nhu Elise',kind:'talk',required:1,carriedItem:true,questItem:{id:'frontier-fang',name:'Nanh Báo Vân Đen',icon:'◈',description:'Mẫu nanh do Alaric cung cấp, có những đường vân bất thường. Mang tới Quân nhu Elise trong doanh trại Tiền đồn Biên giới.'},objective:'Mang Nanh Báo Vân Đen tới Quân nhu Elise',intro:'Cầm mẫu nanh này tới Elise. Nếu thứ chất lạ ảnh hưởng cả binh sĩ lẫn thú hoang, chúng ta phải biết nó đang lan tới đâu.',readyText:'Đường vân trên nanh có màu giống chất bám trên quân lệnh. Ta sẽ niêm phong chứng cứ. Còn chiến lũy cần được sửa ngay trước đợt tấn công tiếp theo.',rewards:[{type:'xp',amount:150},{type:'relz',amount:100}]},
 {title:'Gia cố tuyến phòng thủ',npcId:'elise',npcName:'Quân nhu Elise',kind:'interact',required:3,pointGroup:'repairs',carriedItem:true,carriedAmount:3,consumeOnInteract:true,questItem:{id:'frontier-repair-kit',name:'Bộ Vật Tư Gia Cố',icon:'⚒',description:'Vật tư do Elise cung cấp để sửa ba vị trí chiến lũy gần cổng doanh trại. Mỗi vị trí dùng một bộ, không tiêu hao nguyên liệu trong túi.'},intro:'Dùng 3 Bộ Vật Tư Gia Cố để sửa một đoạn lũy phía bắc gần Garrick và hai đoạn dọc hàng rào phía đông. Xong việc hãy về kho gặp ta.',readyText:'Chiến lũy đã vững hơn. Nhưng trinh sát vừa phát hiện bộ binh đang áp sát. Hãy giúp Alaric chặn chúng trước khi quá muộn.',rewards:[{type:'xp',amount:350},{type:'relz',amount:225},{type:'item',id:'iron-energy',amount:3}]},
 {title:'Đẩy lùi quân áp sát',npcId:'elise',npcName:'Quân nhu Elise',turnInNpcId:'alaric',turnInNpcName:'Phó Chỉ huy Alaric',kind:'cull',required:6,objectives:[{target:'frontierInfantry',required:6}],intro:'Tiêu diệt 6 Bộ Binh Biên giới ngoài chiến lũy, ngăn chúng tiến sát doanh trại. Sau đó báo cáo với Phó Chỉ huy Alaric.',readyText:'Đợt áp sát đã bị chặn. Nhưng những dấu vết mới ngoài kia còn đáng lo hơn: một thứ khổng lồ đang tiến về doanh trại.',rewards:[{type:'xp',amount:650},{type:'relz',amount:425}]},
 {title:'Dấu chân khổng lồ',npcId:'alaric',npcName:'Phó Chỉ huy Alaric',kind:'interact',required:3,pointGroup:'tracks',intro:'Kiểm tra thân cây bị bẻ, xác xe bị nghiền và dấu chân khổng lồ ngoài chiến trường. Ta cần biết thứ gì đang tiến về tiền đồn.',readyText:'Đó là Đại Hùng Quái. Nếu để nó tới chiến lũy, tất cả công sức của chúng ta sẽ thành tro. Hãy ngăn nó ngay ngoài chiến trường.',rewards:[{type:'xp',amount:200},{type:'relz',amount:150}]},
 {title:'Đại Hùng giữa chiến trường',npcId:'alaric',npcName:'Phó Chỉ huy Alaric',kind:'boss',required:1,eligible:['greatBear'],objective:'Tiêu diệt Đại Hùng Quái Lv25 tại Tiền đồn Biên giới',intro:'Đại Hùng Quái ở phía nam đường tiếp tế, gần chốt gác đổ nát. Nó đi cùng hai Tiểu Hùng Quái Lv25. Hãy tiêu diệt nó, bảo vệ tiền đồn rồi trở về báo tin cho ta.',readyText:'Đại Hùng Quái đã bị hạ. Tuyến tiếp tế cuối cùng cũng có thể hoạt động trở lại. Hãy mang báo cáo cùng chứng cứ về cho Cedric.',rewards:[{type:'xp',amount:650},{type:'relz',amount:600}]},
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
  xp:800,relz:2100},
 {id:'hannah-night-spores',name:'Vườn đèn dưới núi',type:'side',npcId:'hannah',kind:'drop',minLevel:38,zoneId:'mawles-cave-depths',eligible:['venomSpider'],required:6,
  questItem:{id:'hannah-spore-pouch',name:'Túi Bào Tử Lân Quang',icon:'✦',description:'Bào tử phát sáng mắc trong tơ Độc Tri Thù ở Thủy Động Mawles tầng 2. Mang đủ 6 túi về cho Hannah.'},
  objective:'Thu 6 Túi Bào Tử Lân Quang từ Độc Tri Thù ở Thủy Động Mawles tầng 2',
  intro:'Tôi muốn trồng loại nấm chỉ phát sáng khi trời tối dọc lối về làng. Bào tử của nó mắc trong tơ Độc Tri Thù ở tầng 2. Mang về 6 túi, tôi sẽ thử ươm trong chậu riêng.',
  readyText:'Mẻ đầu tiên tôi sẽ đặt dưới mái hiên. Nếu nấm lên khỏe, làng mình sẽ có đèn dọc bờ kênh mà vẫn giữ được dầu cho mùa đông.',
  xp:1000,relz:2450},
 {id:'regan-safe-pasture',name:'Đường về chuồng cừu',type:'side',npcId:'regan',kind:'cull',minLevel:39,zoneId:'beast-vale',
  objectives:[{target:'blackWolf',required:6},{target:'stormRaptor',required:4}],
  intro:'Bầy Hắc Lang rình ở lối thấp, còn Cuồng Sát Điểu làm cừu chạy tán loạn mỗi khi bay qua. Hạ 6 Hắc Lang và 4 Cuồng Sát Điểu trong Cốc để cháu đưa đàn về chuồng theo lối cũ.',
  readyText:'Đủ cả đàn rồi! Con cừu đen còn quay lại đẩy hai con nhỏ vào chuồng. Cảm ơn cô/chú đã giúp cháu đưa chúng về.',
  xp:1200,relz:2450}
].forEach(defineArragonaQuest);

// One level-band contract, issued only by Von Schwarzer.
const REPEATABLES=[{id:'irrawaThreat',name:'Thanh trừ hiểm họa',npcId:'von',npcName:'Tu sĩ Von Schwarzer',minLevel:10,dailyLimit:3,levelHunt:true,xp:150,relz:150,readyText:'Ngươi đã giúp những người lữ hành được an toàn hơn. Nhận phần thưởng cho chuyến tuần tra này nhé.'}];
for(const {xp,relz,...d} of REPEATABLES)DEFINITIONS[d.id]={...d,type:'side',kind:'hunt',anyTarget:true,required:10,repeatable:true,rewards:[{type:'xp',amount:xp},{type:'relz',amount:relz}]};
const ARENA_QUEST='arena-introduction';
const ARENA_NPCS=['arena-envoy-solgaard','arena-envoy-arragona'];
DEFINITIONS[ARENA_QUEST]={id:ARENA_QUEST,name:'Bước vào Đấu trường',type:'side',kind:'arena',npcId:ARENA_NPCS[0],npcIds:ARENA_NPCS,npcName:'Sứ Giả Đấu Trường',minLevel:30,required:3,repeatable:false,objective:'Hoàn thành 3 trận phân hạng đầu mùa trong Đấu trường',intro:'Danh tiếng trên đấu trường bắt đầu từ ba trận phân hạng. Hãy đến Đấu trường, chuẩn bị đội hình và kết thúc đủ ba trận. Thắng, thua hay hòa đều giúp xác định hạng khởi đầu. Sau đó gặp Sứ Giả tại Solgaard hoặc Arragona để nhận thưởng.',readyText:'Ngươi đã hoàn thành những trận phân hạng đầu tiên. Hãy giữ vững bản lĩnh trên con đường chinh phục thứ hạng.',rewards:[{type:'xp',amount:200},{type:'relz',amount:300}]};
const TRAINING_QUEST='anderson-companion-training';
const TOMB_QUEST='mawles-tomb-secret';
DEFINITIONS[TOMB_QUEST]={
 id:TOMB_QUEST,name:'Khám phá bí mật thung lũng',type:'side',kind:'boss',npcId:'isaac',npcName:'Nhà khảo cổ Isaac',
 zoneId:root.RemnantWorld.TOMB_ID,minLevel:30,eligible:[root.RemnantWorld.TOMB_BOSS],required:1,
 objective:'Vào Cổ Mộ Lòng Hồ và hạ gục Xác Ướp Tattankhamun',
 intro:'Ta tìm thấy một lối xuống cổ mộ dưới lòng hồ. Hãy vượt qua ba chốt canh và hạ Tattankhamun ở khoang cuối. Khi hắn ngã xuống, ta sẽ mở cổng đưa ngươi về thung lũng.',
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
for(const [kind,npcIds,npcName,name,intro,readyText]of [
 ['cooking',['remy','orton'],'Đầu bếp Rémy hoặc Orton','Bữa ăn cho hành trình','Một bữa ăn ngon có thể giúp ngươi trụ vững trong giao tranh. Hãy mang nguyên liệu tới, mở Nấu ăn và tự nấu một món. Khi xong, quay lại gặp ta.','Món ăn đã sẵn sàng! Gắn vào ô vật phẩm trong Túi đồ và dùng bằng Bonus Action khi chiến đấu. Ăn lại cùng món sẽ làm mới thời hạn.'],
 ['alchemy',['harrington','tommo'],'Thầy thuốc Harrington hoặc Thần y Tommo','Bài học bào chế thuốc','Thảo dược đúng cách sẽ thành thuốc quý. Hãy thu thập nguyên liệu, mở Chế thuốc và bào chế một bình. Khi xong, quay lại gặp ta.','Ngươi đã biết bào chế thuốc. Hãy chuẩn bị đủ thuốc trước chuyến đi; mỗi bình dùng trong giao tranh tiêu hao Bonus Action.']
]){const id=kind==='cooking'?'cooking-introduction':'alchemy-introduction';DEFINITIONS[id]={id,type:'side',kind:'preparation',profession:kind,npcIds,npcId:npcIds[0],npcName,name,minLevel:15,required:1,objective:kind==='cooking'?'Nấu thành công 1 món ăn':'Bào chế thành công 1 bình thuốc',intro,readyText,rewards:[{type:'xp',amount:100},{type:'relz',amount:100}]};}
const SIDE_STORIES=[
 {id:'anderson-signal',name:'Tín hiệu từ hậu tuyến',npcId:'anderson',minLevel:12,stages:[
  {kind:'talk',turnInNpcId:'ivan',zoneId:'bolspock',objective:'Gặp Phó chỉ huy Ivan tại Hậu tuyến Bolspock',
   intro:'Tín hiệu lửa từ Bolspock ngắt quãng từ đêm qua. Hãy hỏi Ivan xem trạm có còn người trực và cần tiếp tế gì.',
   readyText:'Người trực vẫn còn, nhưng những con chim lạ cứ lao vào trạm. Ta đã ghi thời gian chúng xuất hiện; mang giúp ta về cho Anderson.',xp:60,relz:40},
  {kind:'talk',npcId:'ivan',turnInNpcId:'anderson',zoneId:'solgaard',objective:'Báo lại tình hình trạm tín hiệu cho Anderson',
   intro:'Nói với Anderson rằng trạm sẽ đổi giờ đốt lửa để tránh đàn chim. Bên thành hãy giữ người trực tới cuối đêm.',
   readyText:'Ta sẽ báo cho lính gác đổi ca. Cảm ơn ngươi đã giúp đường tin không bị đứt.',xp:140,relz:100,bonus:[{type:'item',id:'iron-energy',amount:1}]}
 ]},
 {id:'von-remembrance',name:'Lời nguyện cho người lạc lối',npcId:'von',minLevel:13,stages:[
  {kind:'drop',zoneId:'bolspock',eligible:['poisonSoldier'],required:3,questItem:{id:'side-soldier-badge',name:'Huy Hiệu Binh Sĩ Cũ',icon:'◈',description:'Huy hiệu thu từ Binh Sĩ Nhiễm Độc tại Bolspock. Tu sĩ muốn ghi lại tên những người đã mất.'},
   objective:'Thu 3 Huy Hiệu Binh Sĩ Cũ từ Binh Sĩ Nhiễm Độc tại Bolspock',
   intro:'Có thể những binh sĩ ấy vẫn mang theo tên của mình. Mang về ba huy hiệu để ta ghi họ vào sổ tưởng niệm.',
   readyText:'Chữ vẫn còn đọc được. Quân y Ulricht có danh sách các đơn vị, hãy nhờ anh ấy đối chiếu.',xp:160,relz:110},
  {kind:'talk',turnInNpcId:'ulricht',zoneId:'solgaard',objective:'Nhờ Quân y Ulricht đối chiếu tên trên huy hiệu',
   intro:'Gặp Ulricht để biết nên gửi tin về gia đình nào. Ta sẽ chuẩn bị lời nguyện cho họ.',
   readyText:'Ta nhận ra cả ba đơn vị. Cảm ơn ngươi đã mang tên của họ trở về.',xp:80,relz:60,bonus:[{type:'item',id:'iron-heal',amount:1}]}
 ]},
 {id:'ivan-supply-cache',name:'Thùng thuốc thất lạc',npcId:'ivan',minLevel:15,stages:[
  {kind:'cull',zoneId:'bolspock',objectives:[{target:'poisonSoldier',required:4}],
   intro:'Những binh sĩ bị kiểm soát đang giữ đường vào kho dự trữ. Hạ bốn tên để đội cáng thương có thể qua.',
   readyText:'Đội cáng đã đi được. Nhưng hai hòm đánh dấu chữ thập bị kéo ra khỏi kho. Hãy kiểm tra quanh đường về trại.',xp:180,relz:125},
  {kind:'interact',zoneId:'bolspock',pointGroup:'side-ivan-cache',
   intro:'Tìm hai hòm thuốc cạnh đường rút lui và xem còn dùng được gì. Mang kết quả về cho ta.',
   readyText:'Băng còn khô, lọ thuốc cũng chưa vỡ. Chúng ta sẽ dùng được trong tối nay.',xp:140,relz:100,bonus:[{type:'item',id:'iron-heal',amount:2}]}
 ]},
 {id:'ivan-break-curse',name:'Dập tắt lời nguyền',npcId:'ivan',minLevel:17,stages:[
  {kind:'cull',zoneId:'bolspock',objectives:[{target:'darkSorcerer',required:3}],
   intro:'Mỗi khi những thuật sư ngoài bìa trại cất lời, các thương binh lại lên cơn sốt. Hạ ba Thuật Sư Hắc Ám tại Bolspock để chúng không tiếp tục quấy nhiễu trạm cứu thương.',
   readyText:'Tiếng tụng đã dừng, người bị thương cũng bớt vật vã. Nhưng ta chưa biết cơn sốt có quay lại hay không. Ulricht cần nghe chuyện này.',xp:240,relz:170},
  {kind:'talk',turnInNpcId:'ulricht',zoneId:'solgaard',objective:'Báo cho Quân y Ulricht về cơn sốt của thương binh tại Bolspock',
   intro:'Về Solgaard, nói với Ulricht rằng cơn sốt tăng lên khi thuật sư tụng niệm và dịu đi sau khi chúng bị đẩy lùi. Anh ấy sẽ biết cần theo dõi điều gì.',
   readyText:'Vậy tác động không chỉ đến từ vết thương. Ta sẽ gửi hướng dẫn theo dõi cơn sốt cho đội quân y ở Bolspock. Ngươi mang bình thuốc này theo nhé.',xp:120,relz:80,bonus:[{type:'item',id:'iron-energy',amount:1}]}
 ]},
 {id:'cedric-watch',name:'Một đêm không tắt lửa',npcId:'cedric',minLevel:18,stages:[
  {kind:'talk',turnInNpcId:'ivan',zoneId:'bolspock',objective:'Hỏi Ivan về cuộc tập kích gần nhất',
   intro:'Ta cần biết các cuộc tập kích có nhịp chung hay không. Hỏi Ivan về thời điểm binh sĩ biến đổi tiến vào trại.',
   readyText:'Chúng tới ngay sau khi thuật sư xuất hiện ở rìa rừng. Hãy đẩy lùi hai thuật sư để đội gác giữ được trạm.',xp:80,relz:55},
  {kind:'cull',npcId:'ivan',turnInNpcId:'cedric',zoneId:'bolspock',objectives:[{target:'darkSorcerer',required:2}],
   intro:'Hạ hai Thuật Sư Hắc Ám đang hoạt động tại Bolspock rồi báo kết quả về cho Cedric.',
   readyText:'Các trạm đã giữ được lửa suốt đêm. Ta sẽ cho chuyển lịch tuần tra theo báo cáo của Ivan.',xp:300,relz:210}
 ]},
 {id:'harrington-antidote',name:'Đơn thuốc đường dài',npcId:'harrington',minLevel:19,stages:[
  {kind:'drop',zoneId:'frontier',eligible:['frontierThief'],required:4,questItem:{id:'side-thief-pouch',name:'Túi Dược Liệu Khô',icon:'▣',description:'Dược liệu bị Đạo Tặc Biên giới lấy từ những đoàn xe. Giao cho Harrington.'},
   objective:'Thu 4 Túi Dược Liệu Khô từ Đạo Tặc Biên giới',
   intro:'Đoàn xe thuốc bị cướp ngoài chiến lũy Tiền đồn Biên giới. Lấy lại bốn túi dược liệu từ đám đạo tặc, ta còn kịp nấu một mẻ cho người đi xa.',
   readyText:'Các túi vẫn buộc kín. Đây là phần thuốc dành cho công sức của ngươi.',xp:420,relz:295,bonus:[{type:'item',id:'iron-heal',amount:2},{type:'item',id:'iron-energy',amount:1}]}
 ]},
 {id:'oren-field-dressing',name:'Trạm cứu thương tiền đồn',npcId:'oren',minLevel:21,stages:[
  {kind:'interact',zoneId:'frontier',pointGroup:'side-oren-dressings',
   intro:'Kiểm tra giá cáng và hộp dụng cụ ở phía tây lán cứu thương có dấu đỏ. Ta cần chuẩn bị đón thương binh.',
   readyText:'Cáng còn chắc, nhưng băng không đủ. Đám bộ binh ngoài kia đang giữ các túi cứu thương lấy từ xe.',xp:180,relz:125},
  {kind:'drop',zoneId:'frontier',eligible:['frontierInfantry'],required:3,questItem:{id:'side-dressing',name:'Cuộn Băng Còn Nguyên',icon:'▤',description:'Băng cứu thương thu từ Bộ Binh Biên giới. Mang về cho Quân y Oren.'},
   objective:'Thu 3 Cuộn Băng Còn Nguyên từ Bộ Binh Biên giới',
   intro:'Lấy ba cuộn băng còn niêm phong từ Bộ Binh Biên giới. Những cuộn đã ngấm bùn phải bỏ lại.',
   readyText:'Đủ để thay băng cho lượt thương binh tiếp theo rồi. Hãy mang theo mấy bình này.',xp:300,relz:210,bonus:[{type:'item',id:'iron-heal',amount:2}]}
 ]},
 {id:'elise-repair-work',name:'Mũi tên cho đoàn hộ tống',npcId:'elise',minLevel:23,stages:[
  {kind:'cull',zoneId:'frontier',objectives:[{target:'frontierArcher',required:4}],
   intro:'Các xạ binh lạc lối đang ép đoàn xe đi đường vòng. Hạ bốn tên để đoàn hộ tống có thể giữ đường cũ.',
   readyText:'Đường đã thông. Lukas đang ghi vị trí phục kích, hãy báo để anh ấy đánh dấu lên bản đồ.',xp:360,relz:250},
  {kind:'talk',turnInNpcId:'lukas',zoneId:'frontier',objective:'Báo vị trí các toán xạ binh cho Lukas',
   intro:'Gặp Lukas tại ngã đường giữa trại và mô tả đoạn đường vừa dọn. Ta đã gửi ít vật liệu để anh ấy sửa dây cung cho người gác.',
   readyText:'Ta sẽ gạch các điểm đó và bố trí người quan sát. Phần vật liệu này ngươi mang theo mà sửa trang bị.',xp:200,relz:140,bonus:[{type:'material',id:'industrial-wood-2',amount:2}]}
 ]},
 {id:'garrick-outer-path',name:'Ca gác ngoài chiến lũy',npcId:'garrick',minLevel:25,stages:[
  {kind:'cull',zoneId:'frontier',objectives:[{target:'leopard',required:5},{target:'frontierInfantry',required:3}],
   intro:'Bầy báo ép người gác phải rời chốt, rồi bộ binh tràn vào ngay sau đó. Hạ năm Báo Đốm hoang và ba Bộ Binh Biên giới để ta đưa đội tuần tra ra ngoài cổng.',
   readyText:'Đội tuần tra đã về đủ. Ta giữ chỗ vật liệu này từ kho chốt gác, ngươi sẽ dùng được.',xp:600,relz:420,bonus:[{type:'material',id:'industrial-stone-2',amount:2}]}
 ]},
 {id:'cedric-meadow-samples',name:'Chuyến thư qua đồng hoa',npcId:'cedric',minLevel:27,stages:[
  {kind:'talk',turnInNpcId:'simon',zoneId:'mawles',objective:'Gặp Simon ở Thung lũng Mawles để nhận ghi chép',
   intro:'Simon có ghi chép mới về những loài quanh hồ. Hãy tới nghe anh ấy nói và mang về một mẫu để quân y xem.',
   readyText:'Phấn hoa gần nước có sắc khác với phấn trên bờ. Ta cần bốn mẫu từ Hà Hoa Tinh Linh.',xp:120,relz:85},
  {kind:'drop',npcId:'simon',turnInNpcId:'cedric',zoneId:'mawles',eligible:['flowerchomper'],required:4,questItem:{id:'side-lotus-pollen',name:'Mẫu Phấn Sen Lạ',icon:'✦',description:'Phấn từ Hà Hoa Tinh Linh ở Mawles, được bọc kín để gửi về Solgaard.'},
   objective:'Thu 4 Mẫu Phấn Sen Lạ từ Hà Hoa Tinh Linh rồi giao Cedric',
   intro:'Thu bốn mẫu từ Hà Hoa Tinh Linh và mang về cho Cedric. Nhớ gói kín để phấn không vương vào nước uống.',
   readyText:'Ta sẽ đưa ngay cho Ulricht. Những mẫu này giúp chúng ta theo dõi tình hình trước khi có thêm người mắc bệnh.',xp:580,relz:405}
 ]},
 {id:'lukas-lion-tracks',name:'Dấu bạc dọc đường núi',npcId:'lukas',minLevel:29,stages:[
  {kind:'interact',zoneId:'mawles',pointGroup:'side-lukas-tracks',
   intro:'Đội đưa thư thấy vết cào lớn trên đường qua Mawles. Kiểm tra hai dấu vết trên lối gần thung lũng rồi quay về cho ta biết.',
   readyText:'Dấu móng và lông đều của Bạch Ngân Sư. Ta cần giữ chúng tránh xa người vận chuyển.',xp:260,relz:180},
  {kind:'cull',zoneId:'mawles',objectives:[{target:'silverlion',required:5}],
   intro:'Hạ năm Bạch Ngân Sư ở Mawles để giảm áp lực lên đường thư. Xong việc hãy quay về tiền đồn.',
   readyText:'Người đưa thư đã tới được trạm sau. Ngươi nhận phần lộ phí và nguyên liệu này nhé.',xp:520,relz:365,bonus:[{type:'material',id:'industrial-hide-2',amount:2}]}
 ]},
 {id:'von-cave-lights',name:'Ánh sáng dưới lòng núi',npcId:'von',minLevel:31,stages:[
  {kind:'interact',zoneId:'mawles-cave',pointGroup:'side-von-lights',
   intro:'Một người đi đường nói thấy ánh sáng nhấp nháy dưới Thủy Động Mawles tầng 1. Hãy xem hai vệt sáng cạnh đường và ghi lại điều ngươi thấy.',
   readyText:'Ánh sáng hắt từ tinh thể và vũng nước. Ta sẽ khuyên người hành hương mang đèn, đừng đi theo ánh phản chiếu.',xp:300,relz:210},
  {kind:'drop',zoneId:'mawles-cave',eligible:['venomCobra'],required:4,questItem:{id:'side-cobra-scale',name:'Vảy Xà Ánh Khoáng',icon:'◆',description:'Mẫu vảy Độc Khổng Xà ở tầng 1 có ánh phản chiếu từ khoáng thạch.'},
   objective:'Thu 4 Vảy Xà Ánh Khoáng từ Độc Khổng Xà ở Thủy Động Mawles tầng 1',
   intro:'Lấy bốn mẫu vảy xà để ta đưa cho người nghiên cứu khoáng thạch. Họ cần biết cặn bám có thể rửa sạch hay đã ăn vào vảy.',
   readyText:'Ta sẽ niêm phong những mẫu này và đặt biển nhắc người qua đường tránh chạm nước.',xp:550,relz:385,bonus:[{type:'material',id:'industrial-gem-2',amount:2}]}
 ]},
 {id:'mickey-cave-bout',name:'Thử sức nơi vách đá',npcId:'mickey',minLevel:33,stages:[
  {kind:'cull',zoneId:'mawles-cave',objectives:[{target:'caveApe',required:4},{target:'caveBear',required:3}],
   intro:'Muốn giữ vững đội hình thì phải biết đối phó cả kẻ nhanh lẫn kẻ khỏe. Hạ bốn Thủy Động Hầu và ba Hùng Quái ở tầng 1 rồi về kể ta nghe cách ngươi xoay xở.',
   readyText:'Ngươi đã biết chọn chỗ đứng khi gặp hai kiểu đối thủ rồi đấy. Mang thuốc theo cho lần thử sức tiếp theo.',xp:950,relz:665,bonus:[{type:'item',id:'copper-heal',amount:1}]}
 ]},
 {id:'anderson-route-register',name:'Sổ đường của lính gác',npcId:'anderson',minLevel:34,stages:[
  {kind:'talk',turnInNpcId:'simon',zoneId:'mawles',objective:'Hỏi Simon về đường xuống Thủy Động Mawles',
   intro:'Ta đang bổ sung sổ đường cho các đội gác. Hỏi Simon về lối xuống hang và những mối nguy cần ghi.',
   readyText:'Tầng 1 có xà, hầu và gấu. Nếu muốn xác nhận đường cho đội gác, hãy dọn mấy toán ở đó rồi báo Anderson.',xp:150,relz:105},
  {kind:'cull',npcId:'simon',turnInNpcId:'anderson',zoneId:'mawles-cave',objectives:[{target:'caveApe',required:3},{target:'caveBear',required:3}],
   intro:'Hạ ba Thủy Động Hầu và ba Hùng Quái ở tầng 1. Ghi nhớ những chỗ có thể lùi tránh rồi mang thông tin về Anderson.',
   readyText:'Ta sẽ đưa các ghi chú này vào sổ. Đội gác cần biết nơi rút lui trước cả nơi giao chiến.',xp:850,relz:595,bonus:[{type:'item',id:'copper-energy',amount:1}]}
 ]},
 {id:'mustafa-heat-binding',name:'Dây nối cho lò rèn',npcId:'mustafa',minLevel:36,stages:[
  {kind:'drop',zoneId:'mawles-cave-depths',eligible:['venomSpider'],required:4,
   questItem:{id:'side-spider-silk',name:'Bó Tơ Chịu Nhiệt',icon:'▤',description:'Tơ lấy từ Độc Tri Thù tại Thủy Động Mawles tầng 2. Buộc kín và mang 4 bó về cho Mustafa để sửa dây nối quạt lò.'},
   objective:'Thu 4 Bó Tơ Chịu Nhiệt từ Độc Tri Thù tại Thủy Động Mawles tầng 2',
   intro:'Dây nối quạt thổi lò cứ giòn đi rồi đứt. Ta nghe nói tơ của Độc Tri Thù chịu được hơi nóng trong hang. Lấy bốn bó ở Thủy Động Mawles tầng 2 về đây; đừng chạm tay trần vì tơ có thể còn độc.',
   readyText:'Sợi tơ vẫn dai sau khi hơ nóng. Nhưng trước khi dùng trong làng, ta muốn Tommo xác nhận cách làm sạch độc bám trên nó.',xp:600,relz:420},
  {kind:'talk',turnInNpcId:'tommo',zoneId:'arragona',objective:'Nhờ Thần y Tommo kiểm tra cách xử lý tơ cho lò rèn Mustafa',
   intro:'Mang ghi chép về mẫu tơ tới Tommo. Hỏi ông ấy cách rửa sạch chất độc mà không làm sợi tơ mất độ dai.',
   readyText:'Ngâm riêng rồi rửa nhiều lần bằng nước sạch, tuyệt đối không dùng dụng cụ nấu ăn. Ta sẽ tới chỉ Mustafa cách xử lý. Đây là phần nguyên liệu ông ấy gửi trả công cho ngươi.',xp:300,relz:210,bonus:[{type:'material',id:'industrial-copper-2',amount:2}]}
 ]}
];
for(const story of SIDE_STORIES)story.stages.forEach((stage,index)=>{
 const npcId=stage.npcId||story.npcId;
 const npcName=Object.values(root.RemnantWorld.ZONES).flatMap(zone=>zone.npcs).find(npc=>npc.id===npcId).name;
 const returnName=stage.turnInNpcId?Object.values(root.RemnantWorld.ZONES).flatMap(zone=>zone.npcs).find(npc=>npc.id===stage.turnInNpcId).name:undefined;
 const objectives=stage.pointGroup?questPointsFor(stage).map(point=>({point:point.id,text:point.name,required:1})):stage.objectives;
 const {xp,relz,bonus=[],...definition}=stage;
 const id=story.id+'-'+(index+1);
 DEFINITIONS[id]={...definition,id,type:'side',storyId:story.id,stage:index+1,
  name:story.name+(story.stages.length>1?' · '+(index+1)+'/'+story.stages.length:''),
  npcId,npcName,turnInNpcName:returnName,minLevel:story.minLevel,repeatable:false,
  previous:index?story.id+'-'+index:null,objectives,
  required:objectives?.reduce((total,o)=>total+o.required,0)??stage.required??1,
  ...(stage.kind==='drop'?{dropChance:QUEST_ITEM_DROP_CHANCE}:{}),
  rewards:[{type:'xp',amount:xp},{type:'relz',amount:relz},...bonus]};
});

const chainFor=d=>CHAINS[d.chain],lastStage=d=>!!d.chain&&d.stage===chainFor(d).ids.length,nextStage=d=>d.chain?DEFINITIONS[chainFor(d).ids[d.stage]]:null;
const COLORS={main:'#f0cc64',side:'#77c8ff',pending:'#a0a5a8'},TARGETS=['wolf','bandit','archer','shaman'];
const integer=n=>Number.isFinite(Number(n))?Math.max(0,Math.min(1e9,Math.floor(Number(n)))):0;
const huntBand=level=>Math.max(10,Math.floor(R.clampLevel(level)/10)*10);
function questFor(p,d){if(!d?.levelHunt)return d;const s=p.quests?.entries?.[d.id],band=['active','ready'].includes(s?.status)?s.levelBand:huntBand(p.level),amount=150+(band/10-1)*50,objective=`Tiêu diệt 10 quái vật Lv${band}–${band+9}`;return {...d,objective,intro:`Những mối hiểm nguy vẫn còn đe dọa người qua lại. ${objective} tại bất kỳ khu vực nào, rồi trở về báo cáo với ta.`,rewards:[{type:'xp',amount},{type:'relz',amount}]};}
const objectiveKey=o=>o.material||o.target||o.point;
const isGiver=(d,id)=>d?.npcIds?d.npcIds.includes(id):d?.npcId===id;
const isReturn=(d,id)=>d?.npcIds?d.npcIds.includes(id):returnNPC(d)===id;
const returnNPC=d=>d.turnInNpcId||d.npcId,returnName=d=>d.turnInNpcName||d.npcName;
function normalize(p){const raw=p.quests?.entries||{},rawTracked=p.quests?.tracked||{},entries={};for(const d of Object.values(DEFINITIONS)){
 const old=raw[d.id]||{},v=d.levelHunt&&old.huntVersion!==1?{...old,count:0,status:old.status==='ready'?'active':old.status}:old,progress={};if(d.objectives)for(const o of d.objectives){const key=objectiveKey(o);progress[key]=Math.min(o.required,integer(d.kind==='materials'&&['active','ready'].includes(v.status)&&!v.completed?p.world?.materials?.[key]:v.progress?.[key]));}
 const count=d.objectives?Object.values(progress).reduce((a,b)=>a+b,0):Math.min(d.required,integer(v.count)),completed=d.repeatable?integer(v.completed):Math.min(1,integer(v.completed)||Number(v.status==='completed')),unlocked=(!d.previous||entries[d.previous]?.completed>0)&&(!d.requiredChain||CHAINS[d.requiredChain].ids.every(id=>entries[id]?.status==='completed'))&&R.clampLevel(p.level)>=Math.max(d.minLevel||1,CHAINS[d.chain]?.minLevel||1);
 const day=d.dailyLimit?root.RemnantClock.day():null;
 const dailyCount=day&&v.dailyDay===day?Math.min(d.dailyLimit,integer(v.dailyCount)):0;
 const active=['active','ready'].includes(v.status)||d.repeatable&&v.resumeStatus==='active',status=!unlocked?'locked':(d.dailyLimit&&dailyCount>=d.dailyLimit)||completed&&!d.repeatable?'completed':active?(count===d.required?'ready':'active'):'available';
 entries[d.id]={...(day?{dailyDay:day,dailyCount}:{}),...(d.levelHunt?{huntVersion:1,levelBand:Number.isInteger(v.levelBand)&&v.levelBand>=10&&v.levelBand<=huntBand(R.MAX_LEVEL)&&v.levelBand%10===0?v.levelBand:huntBand(p.level)}:{}),status,count:['active','ready','completed'].includes(status)||d.repeatable&&status==='locked'&&active?count:0,target:TARGETS.includes(v.target)?v.target:'wolf',completed:unlocked||d.repeatable?completed:0,progress:active||status==='completed'?progress:{},...(d.repeatable&&status==='locked'&&active?{resumeStatus:'active'}:{})};
 }const tracked={main:null,side:null};for(const type of ['main','side']){const id=rawTracked[type];if(typeof id==='string'&&Object.hasOwn(DEFINITIONS,id)&&DEFINITIONS[id].type===type&&['active','ready'].includes(entries[id].status))tracked[type]=id;}p.quests={version:6,entries,tracked};if(entries[CHAIN.at(-1)].status==='completed')root.RemnantEconomy.awardStarterToken(p);return p;}
function state(p,id){normalize(p);return p.quests.entries[id];}
function forNPC(p,npcId){normalize(p);return Object.values(DEFINITIONS).filter(d=>{const s=p.quests.entries[d.id];return s.status==='available'?isGiver(d,npcId):['active','ready'].includes(s.status)&&(isGiver(d,npcId)||isReturn(d,npcId));}).map(d=>questFor(p,d));}
function marker(p,npcId){const list=forNPC(p,npcId).map(d=>({d,s:p.quests.entries[d.id]})).sort((a,b)=>({ready:0,available:1,active:2}[a.s.status]-{ready:0,available:1,active:2}[b.s.status])||Number(b.d.type==='main')-Number(a.d.type==='main'));if(!list.length)return null;const {d,s}=list[0],ready=s.status==='ready'&&isReturn(d,npcId);return {symbol:s.status==='available'?'!':'?',color:s.status==='available'||ready?COLORS[d.type]:COLORS.pending,status:ready?'ready':s.status==='available'?'available':'active',type:d.type,label:s.status==='available'?'Có nhiệm vụ':ready?'Nhiệm vụ đã hoàn thành':'Đang thực hiện nhiệm vụ'};}
function accept(p,id,npcId){
 const d=DEFINITIONS[id],s=state(p,id);
 if(!d||!isGiver(d,npcId)||s.status!=='available')return false;
 if(id==='cooking-introduction')root.RemnantKitchen.book(p);
 s.status='active';
 s.count=0;
 if(d.levelHunt)s.levelBand=huntBand(p.level);
 s.progress=d.objectives?Object.fromEntries(d.objectives.map(o=>[objectiveKey(o),0])):{};
 if(d.kind==='materials')normalize(p);
 p.quests.tracked[d.type]??=id;
 if(id===ARENA_QUEST)recordArenaPlacement(p);
 return true;
}
function recordTalk(p,npcId){normalize(p);let changed=false;for(const d of Object.values(DEFINITIONS)){const s=p.quests.entries[d.id];if(d.kind==='talk'&&s.status==='active'&&returnNPC(d)===npcId){s.count=d.required;s.status='ready';changed=true;}}return changed;}
function recordArenaPlacement(p){
 const s=state(p,ARENA_QUEST);if(s.status!=='active')return false;
 s.count=Math.max(s.count,Math.min(3,p.ranked?.placements?.length||0));
 if(s.count===3)s.status='ready';return true;
}
function recordPreparation(p,kind){const id=kind==='cooking'?'cooking-introduction':'alchemy-introduction',s=state(p,id);if(s.status!=='active')return false;s.count=1;s.status='ready';return true;}
function recordTrainingVisit(p){
 const s=state(p,TRAINING_QUEST);
 if(s.status!=='active')return false;
 s.count=DEFINITIONS[TRAINING_QUEST].required;
 s.status='ready';
 return true;
}
function recordKill(p,zoneId,foeType,random=Math.random,level=null){if(zoneId==='lake-tomb')zoneId=root.RemnantWorld.TOMB_ID;normalize(p);let changed=false;for(const d of Object.values(DEFINITIONS)){const s=p.quests.entries[d.id];if(s.status!=='active'||(d.levelHunt?(!root.RemnantWorld.ZONES[zoneId]||!root.RemnantWorld.FOES[foeType]||!Number.isInteger(level)||level<s.levelBand||level>s.levelBand+9):d.zoneId!==zoneId))continue;let gained=false;
 if(d.kind==='cull'){const objective=d.objectives.find(o=>o.target===foeType);if(objective&&s.progress[foeType]<objective.required){s.progress[foeType]++;s.count=Object.values(s.progress).reduce((a,b)=>a+b,0);gained=true;}}
 else if(d.kind==='boss'){if(d.eligible.includes(foeType)){s.count=Math.min(d.required,s.count+1);gained=true;}}
 else if(d.kind==='drop'){if(d.eligible.includes(foeType)&&random()<d.dropChance){s.count=Math.min(d.required,s.count+1);gained=true;}}
 else if((!d.kind||d.kind==='hunt')&&(d.anyTarget||s.target===foeType)){s.count=Math.min(d.required,s.count+1);gained=true;}
 if(gained){if(s.count===d.required)s.status='ready';changed=true;}
 }return changed;}
function recordInteract(p,zoneId,pointId,solution=[]){
 const point=root.RemnantWorld.QUEST_POINTS_BY_ZONE[zoneId]?.find(point=>point.id===pointId);
 if(!point)return false;
 const answer=point.puzzle?.answer;
 if(answer&&(answer.length!==solution.length||answer.some((n,i)=>n!==solution[i])))return false;
 normalize(p);
 for(const d of Object.values(DEFINITIONS)){
  const s=p.quests.entries[d.id];
  if(d.kind!=='interact'||d.zoneId!==zoneId||s.status!=='active')continue;
  const objective=d.objectives.find(o=>o.point===pointId);
  if(!objective||s.progress[pointId]>=objective.required)continue;
  if(d.ordered&&d.objectives.find(o=>!s.progress[o.point])!==objective)continue;
  s.progress[pointId]=objective.required;
  s.count=Object.values(s.progress).reduce((a,b)=>a+b,0);
  if(s.count===d.required)s.status='ready';
  return true;
 }
 return false;
}
function worldPoints(p,zoneId){
 return Object.values(DEFINITIONS).filter(d=>d.kind==='interact'&&d.zoneId===zoneId&&p.quests?.entries?.[d.id]?.status==='active')
  .flatMap(d=>{
   const remaining=questPointsFor(d).filter(point=>!p.quests.entries[d.id].progress[point.id]);
   return (d.ordered?remaining.slice(0,1):remaining).map(point=>({...point,questId:d.id}));
  });
}
function resolveRewards(rewards,p){return rewards.map(r=>{if(!['classWeapon','classGear'].includes(r.type))return {...r};const item=root.RemnantProgression.standardItems().find(i=>i.slot===(r.type==='classWeapon'?'weapon':r.slot)&&i.classes.includes(p.classId)&&i.requiredLevel===r.level&&i.rarity===r.rarity);return item?{type:'gear',id:item.id,amount:r.amount}:null;}).filter(Boolean);}
function claim(p,id,npcId,random=Math.random){const s=state(p,id),d=questFor(p,DEFINITIONS[id]);if(!d||!isReturn(d,npcId)||s.status!=='ready')return null;const rewards=resolveRewards(d.rewards,p);if(rewards.length!==d.rewards.length)return null;if(d.kind==='materials')for(const o of d.objectives)p.world.materials[o.material]=integer(p.world.materials[o.material])-o.required;if(p.quests.tracked[d.type]===id)p.quests.tracked[d.type]=null;s.completed=Math.min(1e9,s.completed+1);
 if(d.dailyLimit)s.dailyCount++;
 s.status=d.repeatable&&!(d.dailyLimit&&s.dailyCount>=d.dailyLimit)?'available':'completed';if(d.repeatable){s.count=0;if(!d.anyTarget){const roll=Number(random());s.target=TARGETS[Math.floor(Math.max(0,Math.min(.999999,Number.isFinite(roll)?roll:0))*TARGETS.length)];}}return rewards;}
function targetName(s){return root.RemnantWorld.mapFoeName(s.target);}
function dailyLabel(d,s){return 'Hằng ngày · Còn '+(d.dailyLimit-s.dailyCount)+'/'+d.dailyLimit+' lượt';}
const questItemAmount=(d,s)=>d.carriedItem?Math.max(0,(d.carriedAmount||1)-(d.consumeOnInteract?s.count:0)):s.count;
function questItems(p){normalize(p);return Object.values(DEFINITIONS).filter(d=>d.questItem&&['active','ready'].includes(p.quests.entries[d.id].status)&&questItemAmount(d,p.quests.entries[d.id])>0).map(d=>({...d.questItem,amount:questItemAmount(d,p.quests.entries[d.id]),required:d.required}));}
function chainComplete(p,id){normalize(p);return !!CHAINS[id]&&CHAINS[id].ids.every(key=>p.quests.entries[key].status==='completed');}
function journalEmpty(p,type){if(type==='side')return 'Chưa nhận nhiệm vụ phụ tuyến. Hãy gặp NPC để nhận nhiệm vụ.';const main=Object.values(DEFINITIONS).filter(d=>d.type==='main');if(!main.some(d=>p.quests.entries[d.id].status==='completed'))return 'Chưa nhận nhiệm vụ chính tuyến. Hãy gặp NPC để nhận nhiệm vụ.';const waiting=main.find(d=>p.quests.entries[d.id].status==='locked'&&d.previous&&p.quests.entries[d.previous].status==='completed');if(waiting)return `Đã hoàn thành chính tuyến trước. Đạt cấp ${chainFor(waiting).minLevel} rồi gặp ${waiting.npcName} để nhận chính tuyến ${chainFor(waiting).number}: ${waiting.chainName}.`;const next=main.find(d=>p.quests.entries[d.id].status==='available');return next?`Đã hoàn thành chính tuyến trước. Gặp ${next.npcName} để nhận chính tuyến ${chainFor(next).number}: ${next.chainName}.`:'Bạn đã hoàn thành các nhiệm vụ chính tuyến hiện có.';}

function companions(p,encounter){if(encounter?.zoneId==='irrowa'&&encounter.members?.some(m=>m.type==='alpha')&&state(p,'forest-vargan').status==='active')return ['mickey'];if(encounter?.zoneId==='taxorr'&&encounter.members?.some(m=>m.type==='krokk')&&state(p,'rear-krokk').status==='active')return ['ivan'];return [];}
function ivanRecovered(p){return state(p,'rear-route').completed>0;}

function rewardHTML(rewards,p,amounts=false){
 const E=root.RemnantEconomy,I=root.RemnantItemArt;
 return `<div class="quest-rewards">${resolveRewards(rewards,p).map(r=>{
  const money=r.type==='relz',xp=r.type==='xp',gear=r.type==='gear',token=r.type==='companionToken',scroll=r.type==='scroll',material=r.type==='material';
  const item=material?root.RemnantWorld.MATERIALS[r.id]:token?E.COMPANION_TOKEN:gear?root.RemnantProgression.standardItems().find(i=>i.id===r.id):scroll?E.KNOWLEDGE_SCROLLS[r.id]:E.ITEMS[r.id];
  const name=money?'Relz':xp?'Kinh nghiệm':item.name;
  const html=money?`<p>Nhận <b>${E.format(r.amount)} Relz</b> khi trả nhiệm vụ.</p>`
   :xp?`<p>Nhận <b>${r.amount} XP</b> khi trả nhiệm vụ. XP được cộng vào tiến trình lên cấp.</p>`
   :`<p>Phần thưởng: ${r.amount} ${esc(name)}.</p>`+(material?E.materialDetails(r.id,item):token?E.companionTokenDetails():gear?E.gearHTML(item):scroll?E.scrollDetails(r.id):E.itemHTML(r.id));
  const icon=money||xp?I.reward(r.type):material?I.material(r.id):gear?I.gear(item):I.consumable(item.id);
  return `<span class="quest-reward" tabindex="0" ${money||xp?'':'data-tooltip-style="item"'} data-tooltip="${esc(name)}" data-tooltip-heading="${esc(name)}" data-tooltip-html="${esc(html)}" aria-label="${esc(name)}">${icon}</span>${amounts?`<b>${E.format(r.amount)} ${xp?"XP":esc(name)}</b>`:""}`;
 }).join('')}</div>`;
}

function journal(p,type){normalize(p);if(type==='side')return Object.values(DEFINITIONS).filter(d=>d.type==='side'&&['active','ready'].includes(p.quests.entries[d.id].status)).map(d=>questFor(p,d));return Object.values(CHAINS).flatMap(chain=>{const main=chain.ids.map(id=>DEFINITIONS[id]);if(!main.some(d=>['active','ready','completed'].includes(p.quests.entries[d.id].status)))return [];const current=main.find(d=>['active','ready','available'].includes(p.quests.entries[d.id].status));return current?[current]:[];});}

function objectivesFor(d,s){return d.objectives?d.objectives.map(o=>({text:o.point?o.text:o.material?`Giao ${o.required} ${o.material==='wood'?'Gỗ':'Đá'} cho ${returnName(d)}`:`Hạ ${o.required} ${root.RemnantWorld.mapFoeName(o.target)} tại ${d.zoneId==='irrowa'?'rừng Irrawa':root.RemnantWorld.ZONES[d.zoneId].name}`,count:s.progress[objectiveKey(o)]||0,required:o.required})):[{text:d.objective||`Hạ ${d.required} ${targetName(s)} tại rừng Irrawa`,count:s.count,required:d.required}];}
function toggleTracked(p,id){normalize(p);const d=Object.hasOwn(DEFINITIONS,id)?DEFINITIONS[id]:null;if(!d||!['active','ready'].includes(p.quests.entries[id].status))return false;p.quests.tracked[d.type]=p.quests.tracked[d.type]===id?null:id;return true;}
function tracked(p){normalize(p);return ['main','side'].map(type=>p.quests.tracked[type]).filter(Boolean).map(id=>questFor(p,DEFINITIONS[id]));}
function nextMainLevelHint(p){
 if(Object.values(DEFINITIONS).some(d=>d.type==='main'&&['active','ready'].includes(p.quests.entries[d.id].status)))return '';
 const next=Object.values(CHAINS).map(c=>DEFINITIONS[c.ids[0]]).find(d=>d.previous&&p.quests.entries[d.previous]?.status==='completed'&&p.quests.entries[d.id].status==='locked'&&R.clampLevel(p.level)<Math.max(d.minLevel||1,chainFor(d).minLevel||1));
 if(!next)return '';
 // The giver's location can differ from the map where the quest objectives take place.
 const zone=Object.values(root.RemnantWorld.ZONES).find(z=>z.npcs.some(n=>n.id===next.npcId));
 if(!zone)return '';
 const level=Math.max(next.minLevel||1,chainFor(next).minLevel||1),message=`Sau khi đạt cấp ${level}, đến gặp ${next.npcName} tại ${zone.name} để nhận nhiệm vụ chính tiếp theo.`;
 return `<section class="tracked-quest tracked-main" data-next-main-quest="${next.id}" data-quest-type="main"><span class="tracked-type">CHÍNH TUYẾN TIẾP THEO</span><h3>${esc(next.chainName)}</h3><p class="tracked-return">${esc(message)}</p></section>`;
}
function trackerHTML(p){if(!p)return '';const list=tracked(p);return nextMainLevelHint(p)+list.map(d=>{const s=p.quests.entries[d.id];return `<section class="tracked-quest tracked-${d.type}" data-tracked-quest="${d.id}" data-quest-type="${d.type}"><span class="tracked-type">${d.type==='main'?'CHÍNH TUYẾN':d.dailyLimit?dailyLabel(d,s):'PHỤ TUYẾN'}</span><h3>${esc(d.name)}</h3><ul>${objectivesFor(d,s).map(o=>`<li class="${o.count===o.required?'tracked-done':''}"><span>${esc(o.text)}</span><b>${o.count} / ${o.required}</b></li>`).join('')}</ul>${s.status==='ready'?`<p class="tracked-return">Trở về ${esc(returnName(d))} ${d.rewards.length?'nhận thưởng':'hoàn thành nhiệm vụ'}.</p>`:''}</section>`;}).join('');}
function renderTracker(p){const host=root.document?.querySelector('#world-quest-tracker');if(!host)return;const html=trackerHTML(p);if(host.innerHTML!==html)host.innerHTML=html;host.hidden=!html||root.document.body.classList.contains('opening-active');}
const FLAG_ICON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V3m0 1c5-4 9 4 15 0v11c-6 4-10-4-15 0"/></svg>';

function questItemPreview(item){
 if(!item)return '';
 const name=esc(item.name);
 return `<span class="quest-item-preview" tabindex="0" aria-label="${name}" data-tooltip-heading="${name}" data-tooltip="${esc(item.description)}">${root.RemnantItemArt.quest(item.id)}</span>`;
}

function createUI(bridge){const $=s=>document.querySelector(s),modal=$('#quest-dialog'),body=$('#quest-dialog-content');let selected=null,context=null,focusReturn=null;
 // Upgrade cached HTML as well as the current document.
 if(!$('#world-quest-tracker'))$('#exploration-field')?.insertAdjacentHTML('beforeend','<aside id="world-quest-tracker" class="world-quest-tracker" aria-label="Nhiệm vụ đang theo dõi" aria-live="polite" aria-atomic="true" hidden></aside>');
 let journalOwner,tab,choice,query;
 const groups=[['main','Chính tuyến'],['side','Phụ tuyến'],['daily','Hằng ngày']];
 const tabs=[['active','Đang làm'],['available','Có thể nhận'],['completed','Đã hoàn thành'],['memory','Hồi ức']];
 function contact(id){
  const zones=Object.values(root.RemnantWorld.ZONES),zone=zones.find(z=>z.npcs.some(n=>n.id===id));
  return {zone,npc:zone?.npcs.find(n=>n.id===id)};
 }
 function portrait(npc){
  return '<span class="journal-face">'+(npc&&root.RemnantActors?.html({...npc,kind:'npc'})||'◇')+'</span>';
 }
 function mapArt(el,zone){
  if(!zone)return;
  const T=root.RemnantTextures;
  const images=zone.backdropKey?T.scene(zone):zone.id==='west-relay'?T.world(['world-west']):[...T.world(['ground','props','resources']),...T.scene(zone)];
  Promise.allSettled(images.filter(Boolean).map(img=>img.decode())).then(()=>{
   if(!el.isConnected)return;
   const url=root.RemnantWorldArt.minimap(zone);
   if(url)el.style.backgroundImage='url("'+url+'")';
  });
 }
 function showMap(p,d,zone,npc){
  const W=root.RemnantWorld,{width,height}=W.dimensions(zone),points=[];
  if(npc)points.push({...npc,art:portrait(npc)});
  if(tab==='active'&&p.quests.entries[d.id].status==='active'&&d.zoneId===zone.id){
   const s=p.quests.entries[d.id],types=new Set(d.eligible||d.objectives?.filter(o=>o.target&&s.progress[o.target]!==o.required).map(o=>o.target)||[s.target]);
   if(d.kind==='interact')points.push(...worldPoints(p,zone.id).filter(pt=>pt.questId===d.id));
   else if(['hunt','cull','boss','drop'].includes(d.kind))for(const pack of W.getZone(p.world,zone.id).encounters){
    const foe=pack.members.find(m=>types.has(m.type)||d.anyTarget);
    if(foe)points.push({...pack,name:W.mapFoeName(foe.type),art:portrait({foeType:foe.type})});
   }
  }
  const modal=root.RemnantUI.inspectPanel(zone.name,`<div class="journal-map" style="aspect-ratio:${width}/${height}">${points.map(pt=>`<span style="left:${100*pt.x/width}%;top:${100*pt.y/height}%" title="${esc(pt.name||d.name)}">${pt.art||'◆'}</span>`).join('')}</div><p>${[...new Set(points.map(pt=>esc(pt.name||d.name)))].join(' · ')||esc(d.name)}</p>`);
  mapArt(modal.querySelector('.journal-map'),zone);
 }
 function render(){
  const p=bridge.profile();if(!p)return;normalize(p);
  const U=root.RemnantUI,host=$('#quests-view'),entries=p.quests.entries,tracked=p.quests.tracked;
  const lists={active:[],available:[],completed:[]};
  for(const base of Object.values(DEFINITIONS)){
   const s=entries[base.id];if(s.status==='locked')continue;
   const d=questFor(p,base),giver=contact(d.npcId),receiver=contact(returnNPC(d));
   const search=U.fold([d.name,d.chainName,d.npcName,returnName(d),giver.zone?.name,receiver.zone?.name,root.RemnantWorld.ZONES[d.zoneId]?.name,d.objective].join(' '));
   lists[s.status==='ready'?'active':s.status].push({d,s,search,giver,receiver,group:d.dailyLimit?'daily':d.type});
  }
  if(journalOwner!==p){
   journalOwner=p;choice=null;query='';tab=lists.active.length?'active':'available';
   host.innerHTML=`<header class="hub-head">${U.heading('journal','Nhật ký nhiệm vụ')}<nav class="hub-tabs" aria-label="Trạng thái nhiệm vụ"></nav></header>
   <div class="journal-layout"><section class="hub-box journal-index"><input type="search" aria-label="Tìm nhiệm vụ" placeholder="Tìm nhiệm vụ, NPC, khu vực…"><div id="journal-results"></div><p>Theo dõi 1 chính tuyến và 1 phụ tuyến. Nhiệm vụ hằng ngày dùng chung cờ phụ tuyến.</p></section><article class="hub-box" id="journal-page"></article></div>`;
   host.querySelector('input').oninput=e=>{query=U.fold(e.target.value);render();};
  }
  lists.memory=lists.completed.filter(({d})=>root.RemnantMemories.has(d.id))
   .sort((a,b)=>chainFor(a.d).number-chainFor(b.d).number);
  host.querySelector('.journal-index p').hidden=tab==='memory';
  const index=$('#journal-results'),page=$('#journal-page'),rows=lists[tab].filter(r=>r.search.includes(query));
  const current=rows.find(r=>r.d.id===choice)||rows.find(r=>tracked[r.d.type]===r.d.id)||rows[0];
  choice=current?.d.id;
  host.querySelector('nav').innerHTML=tabs.map(([id,label])=>`<button data-journal-tab="${id}" aria-pressed="${id===tab}">${label} <small>${lists[id].length}</small></button>`).join('');
  const flag=(d,full=false)=>{
   const pinned=tracked[d.type]===d.id,label=pinned?'Bỏ theo dõi':'Theo dõi';
   return tab==='active'?`<button class="journal-flag" data-track-quest="${d.id}" aria-pressed="${pinned}" aria-label="${label} ${esc(d.name)}">${FLAG_ICON}${full?label:''}</button>`:'';
  };
  index.innerHTML=groups.map(([group,label])=>{
   const items=rows.filter(r=>r.group===group);if(!items.length)return '';
   return `<h3 class="group-${group}">${label}</h3>`+items.map(({d,s,giver,receiver})=>{
    const hint=d.dailyLimit?dailyLabel(d,s):s.status==='ready'?'✓ Có thể trả · '+returnName(d):tab==='available'?d.npcName:tab==='completed'?returnName(d):tab==='memory'?'Tuyến '+chainFor(d).number+' · 30 giây':d.chain?'Chặng '+d.stage+'/'+chainFor(d).ids.length+' · '+d.chainName:s.count+' / '+d.required+' · '+returnName(d);
    return `<div class="journal-row ${d.id===choice?'highlight':''}"><button data-quest="${d.id}" aria-pressed="${d.id===choice}">${portrait((tab==='available'?giver:receiver).npc)}<span>${esc(tab==='memory'?d.chainName:d.name)}<small>${esc(hint)}</small></span></button>${flag(d)}</div>`;
   }).join('');
  }).join('')||'<p>Không có nhiệm vụ phù hợp.</p>';
  host.onclick=e=>{
   const b=e.target.closest('button');if(!b)return;
   const data=b.dataset;
   if(data.journalTab){tab=data.journalTab;query='';host.querySelector('input').value='';choice=null;index.scrollTop=0;}
   else if(data.quest)choice=data.quest;
   else if(data.trackQuest){if(toggleTracked(p,data.trackQuest)){bridge.changed();renderTracker(p);}return;}
   else return;
   render();
   if(data.quest&&matchMedia('(max-width:850px)').matches)page.scrollIntoView({block:'start'});
  };
  renderTracker(p);
  if(!current){page.innerHTML='<p>'+(query?'Thử tìm theo tên NPC hoặc khu vực.':tab==='active'?esc(journalEmpty(p,'main')):tab==='memory'?'Hoàn thành tuyến Nghĩa Vụ Người Lính để mở hồi ức đầu tiên.':'Chưa có nhiệm vụ trong mục này.')+'</p>';return;}
  const {d,s,giver,receiver,group}=current,available=tab==='available',contactPoint=available?giver:receiver;
  if(tab==='memory'){
   page.innerHTML='<button class="film-replay"><span>Xem lại</span><strong>'+esc(d.chainName)+'</strong></button>';
   const replay=page.querySelector('.film-replay');
   root.RemnantMemories.setCover(replay,d.id);
   replay.onclick=()=>bridge.playMemory(d.id);
   return;
  }
  const zone=s.status==='active'&&root.RemnantWorld.ZONES[d.zoneId]||contactPoint.zone;
  const chain=chainFor(d),objectives=objectivesFor(d,s),rewards=resolveRewards(d.rewards,p);
  page.innerHTML=`<header><div class="journal-art"></div><h3>${groups.find(g=>g[0]===group)[1]} ${chain?' · Chặng '+d.stage+' / '+chain.ids.length:''}</h3>
   <h2>${esc(d.name)}</h2>${d.chainName?esc(d.chainName):''}
   ${chain?`<div class="journal-steps">${chain.ids.map((id,j)=>`<i class="${j<d.stage?'lit':''}"></i>`).join('')}</div>`:''}</header>
   <p class="npc-speech">${esc(s.status==='ready'&&d.readyText||d.intro||d.objective||'')}</p>${d.dailyLimit?'<p>'+dailyLabel(d,s)+' · Đặt lại lúc 00:00</p>':''}
   <h3>Mục tiêu <small>${esc(zone?.name||'')}</small></h3>
   ${objectives.map((o,k)=>{
     const type=d.objectives?.[k]?.target,art=type?portrait({foeType:type}):k===0?questItemPreview(d.questItem):'';
     const count=tab==='completed'?o.required:o.count;
     return `<div class="journal-goal ${count===o.required?'done':''}">${art}<span>${esc(o.text)}</span><i><i style="width:${100*count/o.required}%"></i></i><b>${count===o.required?'✓ ':''}${count}/${o.required}</b></div>`;
   }).join('')}
   ${rewards.length?'<h3>Phần thưởng</h3>'+rewardHTML(d.rewards,p,true):''}
   <footer>${portrait(contactPoint.npc)}<div><small>${available?'Nhận tại':tab==='completed'?'Đã trả tại':'Trả tại'} ${esc(contactPoint.zone?.name||'')}</small>${esc(available?d.npcName:returnName(d))}</div>
   ${zone?'<button data-journal-map>Xem bản đồ</button>':''}${flag(d,true)}</footer>`;
  if(zone){
   mapArt(page.querySelector('.journal-art'),zone);
   page.querySelector('[data-journal-map]').onclick=()=>showMap(p,d,zone,zone===contactPoint.zone?contactPoint.npc:null);
  }
 }
 function close(){modal.hidden=true;root.RemnantUI.hideTooltip();selected=null;context=null;if(focusReturn?.isConnected&&!focusReturn.closest('[hidden]'))focusReturn.focus();}
 function details(){$('#quest-dialog').dataset.guideQuest=selected;const p=bridge.profile(),base=DEFINITIONS[selected];if(!p||!base)return close();const s=state(p,base.id),d=questFor(p,base),atGiver=isGiver(d,context?.npcId),atReturn=isReturn(d,context?.npcId),status={available:'Chưa nhận',active:'Đang thực hiện',ready:'Đã hoàn thành',completed:lastStage(d)?'Đã hoàn thành tuyến':d.kind==='tutorial'?'Đã hoàn thành':'Đã trả nhiệm vụ'}[s.status],next=nextStage(d);
 if(s.status==='ready'&&atReturn)root.RemnantMemories.prepare(selected);
 const speaker=Object.values(root.RemnantWorld.ZONES).flatMap(z=>z.npcs).find(n=>n.id===(context?.npcId||d.npcId));
 const description=d.chain?(s.status==='completed'?next?`Chặng này đã hoàn tất. Hãy gặp ${next.npcName} để tiếp tục nhiệm vụ.`:`Ngươi đã hoàn thành chuỗi ${d.chainName}. Hãy chuẩn bị cho hành trình phía trước.`:s.status==='ready'?d.readyText:d.intro):['ready','completed'].includes(s.status)?d.readyText||'Ngươi đã giúp những người lữ hành được an toàn hơn. Hãy nhận chút lộ phí này, và cả kinh nghiệm từ hành trình vừa qua.':d.intro||`Những con đường xuyên rừng Irrawa ngày càng nguy hiểm. ${targetName(s)} đang đe dọa người qua lại. Ta nhờ ngươi hạ ${d.required} đối thủ thuộc loại này để bảo vệ con đường về Solgaard.`;
 const objectives=objectivesFor(d,s),contactId=['active','ready'].includes(s.status)?returnNPC(d):d.npcId,contactZone=Object.values(root.RemnantWorld.ZONES).find(z=>z.npcs.some(n=>n.id===contactId));
 body.innerHTML=`<div class="quest-reading"><div class="world-dialog-portrait" style="--npc-color:${speaker?.color||'#b9b1cb'}">${(speaker&&root.RemnantActors?.html({...speaker,kind:'npc'}))||speaker?.icon||(d.type==='main'?'⚑':'✦')}</div><span class="eyebrow" style="color:${COLORS[d.type]}">${d.type==='main'?`NHIỆM VỤ CHÍNH TUYẾN ${chainFor(d).number}`:d.dailyLimit?'NHIỆM VỤ HẰNG NGÀY':'NHIỆM VỤ PHỤ TUYẾN'} · ${status}</span><h2 id="quest-dialog-title">${esc(d.chainName||d.name)}</h2>${d.chain?`<h3>Chặng ${d.stage}/${chainFor(d).ids.length} · ${esc(d.name)}</h3>`:''}<p class="quest-giver">${esc(speaker?.name||d.npcName)}</p>${d.dailyLimit?`<p><b>${dailyLabel(d,s)}</b> · Đặt lại lúc 00:00 (giờ Việt Nam). Lượt tính theo ngày trả nhiệm vụ.</p>`:''}<p class="npc-speech">${esc(description)}</p><h3>Yêu cầu</h3>${objectives.map((o,i)=>`<div class="quest-objective ${o.count===o.required?'objective-done':''}">${i===0?questItemPreview(d.questItem):''}<span>${esc(o.text)}</span><strong>${o.count} / ${o.required}</strong></div>`).join('')}<p>${s.status==='ready'?atReturn&&d.kind==='tutorial'?'':`Trở về ${esc(returnName(d))} để trả nhiệm vụ.`:s.status==='active'?d.kind==='tutorial'?'Chỉ cần xem các gói để hoàn thành bước này.':d.kind==='preparation'?'Mở dịch vụ trong hội thoại và chế biến thành công một lần; sau đó quay lại nhận thưởng.':d.kind==='talk'?'Bấm vào người cần gặp để báo cáo.':d.kind==='materials'?'Nguyên liệu có sẵn trong túi được tính. Khi trả nhiệm vụ sẽ tiêu hao 20 Gỗ và 20 Đá.':d.kind==='interact'?'Bấm các điểm nhiệm vụ trên bản đồ để tới gần và tương tác.':'Chỉ tính vật phẩm và đối thủ sau khi nhận nhiệm vụ.':d.dailyLimit&&s.status==='completed'?'Hôm nay đã đủ 3 lượt. Hãy trở lại vào ngày mai.':d.repeatable?'Tiến độ đang làm được giữ qua ngày mới.':s.status==='completed'?'Phần thưởng chặng này đã được nhận.':`Gặp ${esc(d.npcName)} để nhận chỉ thị.`}</p>${d.rewards.length?`<h3>${s.status==='completed'?'Phần thưởng đã nhận':'Phần thưởng'}</h3>${rewardHTML(d.rewards,p)}`:''}${s.status!=='completed'&&!atGiver&&!atReturn?`<p>Gặp ${esc(['active','ready'].includes(s.status)?returnName(d):d.npcName)} tại ${esc(contactZone?.name||'địa điểm của NPC')} để nhận hoặc trả nhiệm vụ.</p>`:''}</div><div class="world-dialog-actions"><button id="quest-back">${context?.onBack?'← Quay lại':'Đóng'}</button>${atGiver&&s.status==='available'?'<button class="primary" id="quest-accept">Nhận nhiệm vụ</button>':''}${atReturn&&s.status==='ready'?`<button class="primary" id="quest-claim">${d.rewards.length?'Trả nhiệm vụ · Nhận thưởng':'Hoàn thành nhiệm vụ'}</button>`:''}${s.status==='completed'&&next&&context?.npcId===next.npcId?'<button class="primary" id="quest-next">Nhiệm vụ tiếp theo →</button>':''}</div>`;
 body.querySelector('#quest-back').onclick=()=>{const back=context?.onBack;close();back?.();};body.querySelector('#quest-accept')?.addEventListener('click',()=>{if(accept(bridge.profile(),selected,context?.npcId)){root.RemnantSFX?.cue('questStart');bridge.changed();renderTracker(bridge.profile());bridge.notify('Đã nhận: '+(d.chainName||d.name));details();}});body.querySelector('#quest-claim')?.addEventListener('click',async event=>{
  if(d.dailyLimit){
   const button=event.currentTarget;
   button.disabled=true;
   try{await bridge.confirmTime();}
   catch{button.disabled=false;bridge.notify('Chưa xác nhận được giờ máy chủ. Hãy thử lại, tiến độ vẫn được giữ.');return;}
   if(!button.isConnected||modal.hidden||selected!==d.id)return;
  }
  bridge.beforeReward?.();
  const rewards=claim(bridge.profile(),selected,context?.npcId);
  if(!rewards)return;
  root.RemnantSFX?.cue('questDone');
  if(rewards.length)bridge.reward(rewards,d.id);
  bridge.changed();
  if(d.dailyLimit){
   const saved=await bridge.flushDaily();
   if(!saved)bridge.notify('Chưa lưu được lượt trả. Hãy đồng bộ trước khi đổi máy.');
   if(!saved||selected!==d.id||modal.hidden){if(selected===d.id&&!modal.hidden)details();return;}
  }
  bridge.notify(d.repeatable?'Đã trả nhiệm vụ: '+rewards.map(r=>`+${r.amount} ${r.type==='xp'?'XP':'Relz'}`).join(' · ')+(d.dailyLimit?'. '+dailyLabel(d,state(bridge.profile(),d.id)):'. Có thể nhận lượt tiếp theo.'):lastStage(d)?'Đã hoàn thành tuyến: '+d.chainName+'.':'Đã nhận phần thưởng: '+d.name);details();
  if(lastStage(d)&&root.RemnantMemories.has(d.id))bridge.playMemory(d.id,close);
 });body.querySelector('#quest-next')?.addEventListener('click',()=>{selected=next.id;details();});
 // Opening a new stage should start at the speaker, even on short screens.
 $('#close-quest-dialog').focus({preventScroll:true});
 }
 function open(id,options=null){if(!DEFINITIONS[id]||!bridge.profile()||state(bridge.profile(),id).status==='locked')return;selected=id;context=options;root.RemnantUI.announcePopup('quest-dialog');focusReturn=document.activeElement;modal.hidden=false;details();}
 let lastDay=root.RemnantClock.day();
 root.setInterval(()=>{
  const day=root.RemnantClock.day();
  if(day===lastDay)return;
  lastDay=day;
  if(!bridge.profile())return;
  render();
  if(!modal.hidden&&DEFINITIONS[selected]?.dailyLimit)details();
 },1000);
 $('#close-quest-dialog').onclick=close;modal.addEventListener('click',e=>{if(e.target===modal)close();});document.addEventListener('keydown',e=>{if(modal.hidden)return;if(e.key==='Escape'){if(!$('#game-tooltip').hidden){root.RemnantUI.hideTooltip();}else close();e.preventDefault();e.stopImmediatePropagation();}else if(e.key.toLowerCase()==='m'){e.preventDefault();e.stopImmediatePropagation();}else if(e.key==='Tab'){const controls=[...modal.querySelectorAll('button:not([disabled]),[tabindex="0"]')],first=controls[0],last=controls.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus();}e.stopImmediatePropagation();}},true);root.RemnantUI.registerPopup('quest-dialog',close);return {render,open,close};}
// All main stages in a chapter unlock in order. Local side quests use their own level gate.
function chapterQuests(chain,name,number,minLevel,previous,home){
 const W=root.RemnantWorld,chapter=CHAINS[chain]={ids:[],name,number,minLevel};
 const names=new Map(Object.values(W.ZONES).flatMap(z=>z.npcs.map(n=>[n.id,n.name])));
 const talk=(zoneId,objective)=>({kind:'talk',zoneId,objective});
 const hunt=targets=>({kind:'cull',objectives:Object.entries(targets).map(([target,required])=>({target,required}))});
 function inspect(zoneId,...points){return {zoneId,kind:'interact',points};}
 function add(id,name,npcId,turnInNpcId,xp,relz,task,intro,readyText,minLevel){
  const {points,zoneId=home,...details}=task;
  if(points){
   details.pointGroup=id;
   details.objectives=points.map(([text,x,y,action,description,puzzle],i)=>{
    const point=id+'-'+(i+1);
    (W.QUEST_POINTS_BY_ZONE[zoneId]??=[]).push({id:point,group:id,name:text,x,y,action,description,puzzle,landmark:true});
    return {point,text,required:1};
   });
  }
  const route=minLevel?{type:'side',minLevel}:{type:'main',chain,chainName:chapter.name,stage:chapter.ids.length+1,previous:chapter.ids.at(-1)||previous};
  if(!minLevel)chapter.ids.push(id);
  DEFINITIONS[id]={id,name,...route,npcId,npcName:names.get(npcId),turnInNpcId,turnInNpcName:names.get(turnInNpcId),
   zoneId,...details,required:details.required??details.objectives?.reduce((n,o)=>n+o.required,0)??1,
   repeatable:false,intro,readyText,rewards:[{type:'xp',amount:xp},{type:'relz',amount:relz}]};
 }
 return {talk,hunt,inspect,add};
}
root.RemnantQuests={chapterQuests,QUEST_ITEM_DROP_CHANCE,DEFINITIONS,REPEATABLES,SIDE_STORIES,CHAIN,SUPPLY_CHAIN,FOREST_CHAIN,REAR_CHAIN,COORDINATION_CHAIN,FRONTIER_CHAIN,MAWLES_CHAIN,ARRAGONA_CHAIN,CHAINS,COLORS,TARGETS,normalize,state,forNPC,isReturn,marker,accept,ARENA_QUEST,ARENA_NPCS,recordArenaPlacement,recordTalk,recordPreparation,recordTrainingVisit,recordKill,recordInteract,worldPoints,claim,targetName,questItems,chainComplete,journal,companions,ivanRecovered,toggleTracked,tracked,trackerHTML,renderTracker,createUI};
})(globalThis);
