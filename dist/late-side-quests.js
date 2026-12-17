(function(root){
'use strict';
const Q=root.RemnantQuests,W=root.RemnantWorld,F1='abandoned-factory',F2='abandoned-factory-depths',F3='abandoned-factory-control';
const storyPoints={
 [F1]:[
  {id:'side-worker-letter',group:'side-worker-names',name:'Thư công nhân chưa gửi',x:14.1,y:20.4,action:'Đọc tên trên phong thư',description:'Một lá thư còn kẹp trong sổ kho. Tên người gửi trùng với một mã số trên phiếu điều chuyển.',landmark:true},
  {id:'side-worker-transfer',group:'side-worker-names',name:'Phiếu điều chuyển bị gạch',x:34.2,y:12.1,action:'Sao lại tên người điều chuyển',description:'Dưới lớp mực gạch vẫn đọc được vài cái tên. Phiếu không ghi nơi họ được chuyển tới.',landmark:true}
 ],
 [F2]:[
  {id:'side-reserve-breaker',group:'side-reserve-power',name:'Cầu dao nguồn đèn bị ngắt',x:17.2,y:27.8,action:'Kiểm tra sơ đồ cầu dao',description:'Nhánh đèn đã bị ngắt khỏi nguồn dự phòng. Một dây dẫn mới nối nguồn đó về đường truyền lệnh.',landmark:true},
  {id:'side-reserve-conduit',group:'side-reserve-power',name:'Ống dẫn điện bị đổi hướng',x:32.6,y:20.7,action:'Ghi lại hướng dây dẫn',description:'Điện vẫn chạy qua dây dù đèn trong hành lang đã tắt. Dấu cháy cho thấy các Trăn Điện thường cuộn quanh đoạn này.',landmark:true}
 ]
};
for(const [id,points]of Object.entries(storyPoints))W.QUEST_POINTS_BY_ZONE[id]=[...(W.QUEST_POINTS_BY_ZONE[id]||[]),...points];
Object.assign(W.ZONES[F1],root.RemnantFactory.generate(0));Object.assign(W.ZONES[F2],root.RemnantFactoryDepths.generate(0));
const STORIES=[
 {id:'maren-empty-fields',name:'Ruộng vắng tiếng người',npcId:'maren',minLevel:41,stages:[
  {kind:'cull',zoneId:'veyrath',objectives:[{target:'ironBoar',required:4},{target:'ashVulture',required:3}],xp:700,relz:450,
   intro:'Người làng muốn trở lại thu gom dụng cụ ngoài ruộng, nhưng lợn và kền kền vẫn rình quanh đó. Hạ bốn Lợn Nanh Sắt và ba Kền Kền Tro để họ có thể đi thành nhóm nhỏ.',
   readyText:'Đội thu gom đã lấy lại được cuốc và hạt giống. Hãy báo Yonnes rằng ta có thể cho người đi vào ban ngày, nhưng vẫn cần người canh.'},
  {kind:'talk',zoneId:'arragona',turnInNpcId:'yonnes',objective:'Báo với Trưởng làng Yonnes về đường thu gom dụng cụ ở Veyrath',xp:300,relz:200,
   intro:'Gặp Yonnes ở Arragona, nói rằng đường qua ruộng đã bớt thú rình. Nhắc ông ấy chỉ cử những nhóm có người bảo vệ.',
   readyText:'Ta sẽ chia người đi theo lượt và để Maren biết trước. Cảm ơn ngươi đã giúp dân làng lấy lại công cụ cho vụ tới.'}
 ]},
 {id:'mustafa-pressure-joints',name:'Ống dẫn cho lò rèn',npcId:'mustafa',minLevel:45,stages:[
  {kind:'drop',zoneId:F1,eligible:['hydraulicMachine'],required:4,questItem:{id:'late-pressure-joint',name:'Khớp Nối Chịu Áp',icon:'◉',description:'Khớp nối thu từ Cỗ Máy Thủy Lực tại Nhà Máy tầng 1. Mustafa cần 4 chiếc để sửa ống quạt lò.'},objective:'Thu 4 Khớp Nối Chịu Áp từ Cỗ Máy Thủy Lực tại tầng 1',xp:800,relz:550,
   intro:'Ống quạt lò của ta bị nứt ở chỗ nối. Cỗ Máy Thủy Lực trong nhà máy dùng đúng cỡ khớp đó. Lấy bốn chiếc còn lành về, ta sẽ sửa được đường gió.',
   readyText:'Bốn chiếc này còn kín. Ta cũng nhận ra một kiểu khớp có thể dùng cho đường nước ở Veyrath. Hãy gửi kích thước cho Maren.'},
  {kind:'talk',zoneId:'veyrath',turnInNpcId:'maren',objective:'Đưa ghi chép kích thước khớp nối cho Maren',xp:300,relz:200,bonus:[{type:'material',id:'industrial-copper-2',amount:2}],
   intro:'Mang ghi chép tới Maren để bà ấy kiểm tra các ống nước của dân làng. Phần vật liệu này là công ta gửi ngươi.',
   readyText:'Đúng kiểu nối ở cửa kênh cũ rồi. Ta sẽ nhờ Mustafa sửa những đoạn còn dùng được trước khi cho nước chảy lại.'}
 ]},
 {id:'tommo-numbing-sparks',name:'Những tia lửa gây mê',npcId:'tommo',minLevel:47,stages:[
  {kind:'cull',zoneId:F1,objectives:[{target:'arcaneMachine',required:5},{target:'madMachine',required:3}],xp:1200,relz:800,bonus:[{type:'item',id:'copper-energy',amount:2}],
   intro:'Người đi qua xưởng kể rằng họ bị tê tay sau những tia điện rồi không tránh kịp các cánh tay máy. Hạ năm Cỗ Máy Ma Pháp và ba Cỗ Máy Điên Loạn tại tầng 1 để đội thu hồi bớt nguy hiểm.',
   readyText:'Những người trở về hôm nay đã không còn bị chặn ở dãy xưởng ấy. Ta sẽ dặn họ tiếp tục tránh dây điện hở. Ngươi nhận thuốc để dùng khi cần.'}
 ]},
 {id:'godric-worker-names',name:'Tên người sau mã số',npcId:'godric',minLevel:48,stages:[
  {kind:'talk',zoneId:'veyrath',turnInNpcId:'maren',objective:'Hỏi Maren về thư từ và phiếu điều chuyển của công nhân nhà máy',xp:300,relz:200,
   intro:'Các mã số trong hồ sơ không thể là tất cả những gì còn lại của họ. Maren nhớ vài công nhân cũ. Hỏi bà ấy xem còn giấy tờ nào mang tên thật hay không.',
   readyText:'Ta nhớ có thư chưa gửi trong sổ kho và phiếu điều chuyển gần dãy máy dập. Nếu còn đọc được, Ulricht có thể đối chiếu với danh sách người mất tích.'},
  {kind:'interact',npcId:'maren',zoneId:F1,pointGroup:'side-worker-names',xp:600,relz:400,
   intro:'Vào tầng 1, sao lại tên trên lá thư và phiếu điều chuyển. Giấy đã mục, đừng kéo cả cuốn sổ ra khỏi đống linh kiện.',
   readyText:'Những cái tên này là của người từng sống ở Solgaard và các làng quanh đây. Hãy giao bản sao cho Ulricht.'},
  {kind:'talk',npcId:'maren',zoneId:'solgaard',turnInNpcId:'ulricht',objective:'Nhờ Quân y Ulricht đối chiếu tên công nhân với người mất tích',xp:400,relz:250,
   intro:'Mang hai bản sao về cho Ulricht. Ta muốn gia đình họ biết rằng chúng ta vẫn đang tìm kiếm.',
   readyText:'Ta sẽ đối chiếu từng tên và gửi tin khi có kết quả. Cảm ơn ngươi đã mang về điều gì đó hơn những dãy mã số.'}
 ]},
 {id:'anderson-steel-drill',name:'Bài tập giữa máy thép',npcId:'anderson',minLevel:50,stages:[
  {kind:'cull',zoneId:F2,objectives:[{target:'scrapMachine',required:4}],xp:900,relz:600,
   intro:'Ở nơi chật hẹp, người lính phải biết giữ đường lùi trước kẻ địch nặng giáp. Hạ bốn Cỗ Máy Phế Liệu tại tầng 2 và ghi lại những khớp máy dễ bị kẹt.',
   readyText:'Những ghi chú này sẽ giúp đội thu hồi tránh đối đầu ở hành lang hẹp. Mustafa có thể dùng chúng để chuẩn bị dụng cụ tháo máy.'},
  {kind:'talk',zoneId:'arragona',turnInNpcId:'mustafa',objective:'Giao ghi chép về khớp Cỗ Máy Phế Liệu cho Mustafa',xp:500,relz:300,bonus:[{type:'material',id:'industrial-copper-2',amount:2}],
   intro:'Đưa ghi chép tới Mustafa ở Arragona. Hãy nói rõ những bộ phận vẫn cử động sau khi vỏ giáp đã rơi ra.',
   readyText:'Ta sẽ làm dụng cụ giữ khớp trước khi cho thợ vào tháo. Đây là phần vật liệu dành cho người đã khảo sát đường.'}
 ]},
 {id:'harrington-mutant-bite',name:'Vết cắn không lành',npcId:'harrington',minLevel:51,stages:[
  {kind:'drop',zoneId:F2,eligible:['mutantHound'],required:4,questItem:{id:'late-hound-fluid',name:'Mẫu Dịch Nanh Biến Dị',icon:'◈',description:'Mẫu dịch từ Chó Đột Biến tại Nhà Máy tầng 2, được bọc riêng để Harrington kiểm tra. Cần 4 mẫu.'},objective:'Thu 4 Mẫu Dịch Nanh Biến Dị từ Chó Đột Biến tại tầng 2',xp:1450,relz:950,bonus:[{type:'item',id:'greater-heal',amount:2}],
   intro:'Một vài người bị chó trong nhà máy cắn có vết thương rất lâu lành. Mang cho ta bốn mẫu từ Chó Đột Biến ở tầng 2 để đối chiếu với những ca này.',
   readyText:'Ta sẽ kiểm tra từng mẫu trong khu riêng. Những ghi chép của ngươi giúp phân biệt vết cắn của chúng với thương tích thông thường. Mang thuốc theo cho chuyến tới.'}
 ]},
 {id:'mickey-magnetic-rhythm',name:'Giữ nhịp giữa từ trường',npcId:'mickey',minLevel:53,stages:[
  {kind:'cull',zoneId:F2,objectives:[{target:'primordialMachine',required:4}],xp:1050,relz:700,
   intro:'Những cỗ máy kéo người ta vào một chỗ rất nguy hiểm cho cả đội hình. Hạ bốn Cỗ Máy Nguyên Sơ ở tầng 2 và ghi lại thời điểm lõi của chúng bắt đầu sáng.',
   readyText:'Vậy là ánh lõi lóe lên trước khi vùng hút hình thành. Mustafa cần dấu hiệu này để dặn đội thợ.'},
  {kind:'talk',zoneId:'arragona',turnInNpcId:'mustafa',objective:'Báo cho Mustafa dấu hiệu báo trước vùng hút từ trường',xp:450,relz:300,
   intro:'Gặp Mustafa và mô tả nhịp sáng của lõi. Đội thợ phải nhận ra nó từ xa trước khi mang linh kiện nặng vào xưởng.',
   readyText:'Ta sẽ ghi dấu hiệu đó vào bảng hướng dẫn cho đội thu hồi. Đừng để ai đứng tụ lại chỉ vì hành lang trông có vẻ trống.'}
 ]},
 {id:'mustafa-stolen-light',name:'Nguồn điện không dành cho đèn',npcId:'mustafa',minLevel:54,stages:[
  {kind:'interact',zoneId:F2,pointGroup:'side-reserve-power',xp:400,relz:250,
   intro:'Nguồn dự phòng vẫn chạy mà đèn trong xưởng lại tắt. Kiểm tra cầu dao và đoạn ống dẫn điện ở tầng 2 để xem ai đã đổi đường dây.',
   readyText:'Điện đã bị chuyển sang đường truyền lệnh. Đám Trăn Điện cuộn quanh dây càng khiến nguồn mất ổn định.'},
  {kind:'cull',zoneId:F2,objectives:[{target:'electricPython',required:4}],xp:800,relz:550,
   intro:'Hạ bốn Trăn Điện ở tầng 2 để đội thợ có khoảng trống tiếp cận đoạn dây đã bị đổi hướng.',
   readyText:'Đoạn dây đã bớt phóng điện bất thường. Maren cần biết nguồn dự phòng trong xưởng chưa thể dùng để cấp đèn cho Veyrath.'},
  {kind:'talk',zoneId:'veyrath',turnInNpcId:'maren',objective:'Báo Maren chưa nối nguồn dự phòng nhà máy với hệ thống đèn Veyrath',xp:350,relz:250,bonus:[{type:'material',id:'industrial-copper-2',amount:2}],
   intro:'Nói với Maren giữ hệ thống đèn riêng của dân làng. Ta còn phải kiểm tra toàn bộ nhánh điện trước khi dùng lại nguồn này.',
   readyText:'Ta sẽ để nguyên các đèn dầu ngoài kênh. Cảm ơn ngươi đã kiểm tra trước khi người làng tự tìm cách kéo dây.'}
 ]},
 {id:'ulricht-stretcher-route',name:'Đường cáng qua tầng tối',npcId:'ulricht',minLevel:55,stages:[
  {kind:'cull',zoneId:F2,objectives:[{target:'mutantHound',required:4},{target:'scrapMachine',required:4}],xp:1100,relz:750,
   intro:'Đội thu hồi cần đường đưa người bị thương khỏi tầng 2. Hạ bốn Chó Đột Biến và bốn Cỗ Máy Phế Liệu đang chặn các hành lang chính.',
   readyText:'Đội cáng đã có thể đi qua theo từng nhóm. Tommo sẽ tiếp nhận người bị thương tại Arragona; hãy báo để ông ấy chuẩn bị.'},
  {kind:'talk',zoneId:'arragona',turnInNpcId:'tommo',objective:'Báo Tommo chuẩn bị tiếp nhận người bị thương từ nhà máy',xp:500,relz:350,bonus:[{type:'item',id:'greater-heal',amount:2}],
   intro:'Tới gặp Tommo, nói rằng lối rút qua tầng 2 đã được dọn bớt. Người của ta vẫn sẽ đi cùng đội cáng và kiểm tra đường trước mỗi chuyến.',
   readyText:'Ta sẽ chuẩn bị chỗ nghỉ và thuốc cho họ. Ngươi giữ hai bình này để có thể giúp người gặp nạn trên đường.'}
 ]},
 {id:'tommo-nameless-people',name:'Những người không còn tên',npcId:'tommo',minLevel:57,stages:[
  {kind:'cull',zoneId:F3,objectives:[{target:'failedSubject',required:5}],xp:1000,relz:700,
   intro:'Các ghi chép mới nhắc tới những người biến dị trong tầng 3. Hạ năm Oán Nhân đang đe dọa đội điều tra, rồi ghi lại dấu hiệu trên đồng phục và dây trói của họ.',
   readyText:'Những dấu hiệu này giống thiết bị từng thấy trong hồ sơ công nhân. Ulricht giữ danh sách người mất tích; anh ấy cần biết điều đó.'},
  {kind:'talk',zoneId:'solgaard',turnInNpcId:'ulricht',objective:'Giao ghi chép về Oán Nhân cho Quân y Ulricht',xp:600,relz:400,
   intro:'Mang bản ghi về Solgaard cho Ulricht. Ta chưa thể kết luận danh tính của ai, nhưng không nên bỏ qua bất cứ dấu vết nào.',
   readyText:'Ta sẽ đối chiếu với hồ sơ cũ và chỉ báo cho gia đình khi chắc chắn. Những người ấy xứng đáng được ghi lại bằng tên thật.'}
 ]},
 {id:'godric-pursuit-orders',name:'Dập tắt vòng truy sát',npcId:'godric',minLevel:58,stages:[
  {kind:'drop',zoneId:F3,eligible:['bronzeAutomaton'],required:4,questItem:{id:'late-bronze-order',name:'Thẻ Truy Lệnh Bằng Đồng',icon:'▣',description:'Thẻ lệnh thu từ Đồng Nhân Cơ Khí tại Nhà Máy tầng 3. Godric cần 4 thẻ để đọc mã truy đuổi.'},objective:'Thu 4 Thẻ Truy Lệnh Bằng Đồng từ Đồng Nhân Cơ Khí tại tầng 3',xp:700,relz:450,
   intro:'Các Đồng Nhân đổi hướng rất nhanh mỗi khi đội điều tra di chuyển. Lấy bốn thẻ lệnh từ chúng ở tầng 3 để ta đọc cách chúng nhận mục tiêu.',
   readyText:'Các thẻ đang lặp lại lệnh truy đuổi. Cần giảm cả máy bắn lẫn nhện rình trong các lối hẹp để đội điều tra có thể rút ra.'},
  {kind:'cull',zoneId:F3,objectives:[{target:'mutantSpider',required:5},{target:'bronzeAutomaton',required:3}],xp:650,relz:450,
   intro:'Hạ năm Dị Tri Thù và ba Đồng Nhân Cơ Khí tại tầng 3. Ta sẽ dùng khoảng yên này để chuyển người cùng hồ sơ ra khỏi nhà máy.',
   readyText:'Đội điều tra đã rút ra đủ người. Cedric cần biết các máy vẫn còn lặp lệnh truy sát dù không có người điều khiển trực tiếp.'},
  {kind:'talk',zoneId:'solgaard',turnInNpcId:'cedric',objective:'Báo cáo lệnh truy sát của Đồng Nhân cho Tướng Quân Cedric',xp:300,relz:200,bonus:[{type:'item',id:'greater-heal',amount:1},{type:'item',id:'greater-energy',amount:1}],
   intro:'Gặp Cedric và trình lại mã lệnh cùng kết quả rút đội điều tra. Ta sẽ giữ các thẻ gốc để tiếp tục đối chiếu.',
   readyText:'Ta sẽ yêu cầu các đội luôn giữ đường rút và không đuổi theo máy vào hành lang kín. Ngươi đã giúp đưa người cùng chứng cứ trở về.'}
 ]},
 {id:'mustafa-western-axles',name:'Chuyến xe trước bình minh',npcId:'mustafa',minLevel:59,stages:[
  {kind:'cull',zoneId:F3,objectives:[{target:'bronzeAutomaton',required:6}],xp:1150,relz:800,
   intro:'Ba xe lương của Elise vừa gãy chốt trục trên đường sang Tây Thành Giao. Ta cần sáu khớp đồng để rèn chốt mới. Hãy hạ sáu Đồng Nhân Cơ Khí ở tầng 3 Nhà Máy Bỏ Hoang rồi quay lại đây.',
   readyText:'Vừa đủ hai chốt mỗi xe. Ta đã tiện chúng theo đúng cỡ trục mà Elise ghi trong thư.'},
  {kind:'talk',zoneId:'frontier',turnInNpcId:'elise',objective:'Giao hộp chốt trục cho Elise tại kho phía nam doanh trại Tiền đồn Biên giới',xp:500,relz:300,
   intro:'Đem hộp chốt này đến cho Quân nhu Elise ở Tiền Đồn Biên Giới. Đoàn xe phải khởi hành trước bình minh mới kịp phiên đổi gác.',
   readyText:'May mà ngươi tới kịp! Đoàn xe sẽ đi theo đường phía đông tới Dịch Trạm Tây Thành Giao. Vệ Úy Unerstall vừa báo có dấu chân sói lẫn trong vết bánh xe.'}
 ]}
];
const npcName=id=>Object.values(W.ZONES).flatMap(z=>z.npcs).find(n=>n.id===id)?.name;
for(const story of STORIES)story.stages.forEach((stage,i)=>{
 const {xp,relz,bonus=[],...d}=stage,id=`${story.id}-${i+1}`,npcId=d.npcId||story.npcId;
 const objectives=d.pointGroup?(W.QUEST_POINTS_BY_ZONE[d.zoneId]||[]).filter(p=>p.group===d.pointGroup).map(p=>({point:p.id,text:p.name,required:1})):d.objectives;
 Q.DEFINITIONS[id]={...d,id,type:'side',storyId:story.id,stage:i+1,name:story.name+(story.stages.length>1?` · ${i+1}/${story.stages.length}`:''),minLevel:story.minLevel,npcId,npcName:npcName(npcId),turnInNpcName:d.turnInNpcId?npcName(d.turnInNpcId):undefined,previous:i?`${story.id}-${i}`:null,repeatable:false,objectives,required:objectives?.reduce((sum,o)=>sum+o.required,0)??d.required??1,...(d.kind==='drop'?{dropChance:Q.QUEST_ITEM_DROP_CHANCE}:{}),rewards:[{type:'xp',amount:xp},{type:'relz',amount:relz},...bonus]};
});
const MINIBOSS_HUNTS=[
 {id:'side-great-scorpion-hunt',name:'Càng độc chặn đường rừng',npcId:'yonnes',minLevel:35,zoneId:'beast-vale',target:'greatScorpion',xp:1000,relz:700,
  objective:'Tiêu diệt Đại Hạt Tinh Lv35 tại Bách Thú Cốc',
  intro:'Đại Hạt Tinh đang chiếm lối đá trong Bách Thú Cốc. Hai Tiểu Hạt quanh nó khiến người làng không dám qua tìm thú thất lạc. Hãy hạ Đại Hạt Tinh rồi trở về báo cho ta; đội dân quân sẽ tranh thủ đưa người qua khi đường còn yên.',
  readyText:'Đại Hạt Tinh đã bị hạ. Ta sẽ cho dân quân dẫn những người còn mắc lại trở về trước khi bầy thú kéo tới. Đây là phần thưởng của làng dành cho ngươi.'},
 {id:'side-vaulden-hunt',name:'Hạ kẻ giữ trạm hoang',npcId:'maren',minLevel:45,zoneId:'veyrath',target:'vaulden',xp:1500,relz:1000,
  objective:'Tiêu diệt Giám Trạm Vaulden Lv45 tại Đồng Hoang Veyrath',
  intro:'Vaulden vẫn tuần quanh trạm cũ cùng hai canh vệ. Chúng đánh bật cả những người chỉ muốn lấy lại dụng cụ ngoài kênh. Hãy hạ Giám Trạm Vaulden rồi báo cho ta. Ta cần một khoảng yên để đưa đội thu gom rời khỏi khu trạm.',
  readyText:'Đội thu gom đã rút được người và dụng cụ khỏi trạm. Ta chưa biết điều gì đã biến Vaulden thành như vậy, nhưng hôm nay ngươi đã cứu được những người còn sống.'},
 {id:'side-transcendent-machine-hunt',name:'Dập tắt cỗ máy siêu việt',npcId:'mustafa',minLevel:56,zoneId:F3,target:'transcendentMachine',xp:2000,relz:1400,
  objective:'Tiêu diệt Cỗ Máy Siêu Việt Lv55 tại Nhà Máy Bỏ Hoang tầng 3',
  intro:'Có một cỗ máy lớn vẫn phát lệnh từ phòng điều khiển tầng 3, được hai Cỗ Máy Thủy Lực bảo vệ. Hạ Cỗ Máy Siêu Việt rồi trở về báo cho ta để đội thợ có thể lên khảo sát. Khi đạt cấp 56, ngươi có thể lên tầng 3 để thực hiện nhiệm vụ này.',
  readyText:'Lõi siêu việt đã ngừng hoạt động. Ta sẽ dặn đội thợ kiểm tra từng mạch điện trước khi bước vào phòng điều khiển. Ngươi đã mở cho họ một cơ hội trở về an toàn.'}
];
for(const {target,xp,relz,...d}of MINIBOSS_HUNTS)Q.DEFINITIONS[d.id]={...d,type:'side',kind:'boss',npcName:npcName(d.npcId),eligible:[target],required:1,repeatable:false,rewards:[{type:'xp',amount:xp},{type:'relz',amount:relz}]};
Q.MINIBOSS_SIDE_QUESTS=MINIBOSS_HUNTS;
Q.LATE_SIDE_STORIES=STORIES;
})(globalThis);
