(function(root){
'use strict';
const WIDTH=72,HEIGHT=40,STEP=.5;
const VALE_ID='beast-vale';
const OLD_TOMB='lake-tomb',TOMB_ID='dungeon-30-4-lake-tomb',TOMB_BOSS='tattankhamun',TOMB_TOKEN='tomb-token',TOMB_BASE_LEVEL=30;
const NIGHTMOON_TOKEN='nightmoon-token';
const ISAAC={id:'isaac',name:'Nhà khảo cổ Isaac',x:39.8,y:7.3,icon:'⌖',color:'#e0be84',quote:'Sau lớp đá dưới mặt hồ là một cổ mộ. Những người đi trước đã đánh thức thứ gì đó ở khoang cuối.'};
const GODRIC={id:'godric',name:'Trinh sát Godric',x:51.3,y:14.4,faction:'army',actorClass:'Ranger',icon:'⌕',color:'#a8be99',quote:'Ta nghe người đánh xe kể rằng ở Arragona, thú hoang đã xuống tận mương nước cạnh làng.'};
const ARENA_ENVOY={name:'Sứ Giả Đấu Trường',arenaEnvoy:true,actorClass:'Fighter',icon:'⚔',color:'#dfbd73',quote:'Trong đấu trường, danh tiếng được rèn bằng bản lĩnh. Đạt cấp 30, hãy hoàn thành ba trận phân hạng đầu mùa để tìm vị trí của ngươi.'};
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
const MATERIAL_FAMILIES={wood:'Gỗ công nghiệp',sandal:'Đàn Mộc',stone:'Đá công nghiệp',copper:'Đồng Thỏi',hide:'Da cứng',gem:'Ngọc tinh chế','fine-hide':'Da Tinh Xảo','water-spirit':'Thủy Linh Thạch'};
const COOKING_MATERIALS={
"lemon":{"name": "Chanh", "icon": "◇", "color": "#c6c88f", "requiredLevel": 40, "description": "Hái từ cây chanh ở Đồng Hoang Veyrath hoặc thu từ thủy thủ và thuyền trưởng."},"lemon-leaf":{"name": "Lá Chanh", "icon": "◇", "color": "#c6c88f", "requiredLevel": 40, "description": "Thỉnh thoảng nhận được khi hái chanh ở Đồng Hoang Veyrath."},"juniper":{"name": "Quả Bách Xù", "icon": "◇", "color": "#c6c88f", "requiredLevel": 40, "description": "Thu từ bụi bách xù ở Đồng Hoang Veyrath."},"grapes":{"name": "Quả Nho", "icon": "◇", "color": "#c6c88f", "requiredLevel": 40, "description": "Thu từ bụi nho ở Đồng Hoang Veyrath."},"forest-mushroom":{"name": "Nấm Rừng", "icon": "◇", "color": "#c6c88f", "requiredLevel": 40, "description": "Hái ở Đồng Hoang Veyrath hoặc thu từ Nanh Huyết Mộc và Hư Không Nhãn."},"dried-fruit":{"name": "Quả Khô", "icon": "◇", "color": "#c6c88f", "requiredLevel": 40, "description": "Chế biến từ 3 Quả Bách Xù và 3 Quả Nho tại bếp."},
 'mineral-salt':{name:'Muối khoáng',icon:'◇',color:'#e8e1d1',description:'Khai thác Đá, Quặng đồng, Dạ Nguyệt Thạch hoặc hạ Cua Thiết Giáp, Hộ Vệ Lôi Tháp.'},
 'energy-herb':{name:'Ích khí thảo',icon:'❧',color:'#86cdb0',description:'Dùng để chế thuốc Năng lượng và pha Trà Gừng. Thu từ Que gỗ, Thô Mộc, Huyết Mộc Thô và một số loài quái.'},
 'healing-herb':{name:'Hồi xuân thảo',icon:'❧',color:'#d2c8b3',description:'Dược liệu chế thuốc hồi Máu. Thu được từ một số loài quái.'},
 potato:{name:'Khoai tây',icon:'●',color:'#dfc48a',description:'Nguyên liệu nấu ăn, thu thập trên mặt đất.'},
 carrot:{name:'Cà rốt',icon:'▼',color:'#efa366',description:'Nguyên liệu nấu ăn, thu thập trên mặt đất.'},
 cabbage:{name:'Bắp cải',icon:'❋',color:'#b7d88a',description:'Nguyên liệu nấu ăn, thu thập trên mặt đất.'},
 garlic:{name:'Tỏi',icon:'♧',color:'#e7d9e5',description:'Nguyên liệu nấu ăn, thu thập trên mặt đất.'},
 'refined-sugar':{name:'Đường Tinh Luyện',icon:'◇',color:'#efe7d2',description:'Nguyên liệu nấu ăn. Tinh luyện từ 10 Mía tại bếp.'},
 'rice-grain':{name:'Hạt Gạo',icon:'◦',color:'#eee4c7',description:'Nguyên liệu nấu ăn. Chế biến từ 10 Lúa tại bếp.'},
 flour:{name:'Bột Mì',icon:'◇',color:'#eee0bd',description:'Nguyên liệu nấu ăn. Chế biến từ 5 Lúa và 2 Muối khoáng tại bếp.'},
 'bird-meat':{name:'Thịt điểu',icon:'▰',color:'#edb8a2',description:'Nguyên liệu nấu ăn, thu được từ dơi và các loài chim.'},
 fish:{name:'Cá tươi',icon:'◁',color:'#a9d7df',description:'Nguyên liệu nấu ăn thu từ cua, cá đuối, mị ngư, thuyền trưởng và một số đối thủ cận chiến.'},
 honey:{name:'Mật ong',icon:'⬡',color:'#efc269',description:'Nguyên liệu nấu ăn, có thể thu được từ Hùng Quái trong Thủy Động, Huyền Báo và Cuồng Sát Điểu ở Bách Thú Cốc.'},
 pepper:{name:'Hạt tiêu',icon:'•',color:'#d6c5a5',description:'Khai thác Đá, Quặng đồng, Dạ Nguyệt Thạch hoặc hạ thủy thủ, thuyền trưởng.'},
 rice:{name:'Lúa',icon:'❧',color:'#e3cd7f',description:'Nguyên liệu nấu ăn, thu thập từ những bụi lúa chín mọc ngoài trời.'},
 corn:{name:'Ngô',icon:'❧',color:'#edcb65',description:'Nguyên liệu nấu ăn, thu thập từ cây ngô mọc ngoài trời.'},
 tomato:{name:'Cà chua',icon:'●',color:'#ee9a81',description:'Nguyên liệu nấu ăn, thu thập từ bụi cà chua chín.'},
 lettuce:{name:'Xà lách',icon:'❋',color:'#c5e591',description:'Nguyên liệu nấu ăn, thu thập từ cây xà lách mọc ngoài trời.'},
 sugarcane:{name:'Mía',icon:'╱',color:'#d5d592',description:'Nguyên liệu nấu ăn, thu thập từ những bụi mía.'},
 ginger:{name:'Gừng',icon:'❧',color:'#e7c297',description:'Nguyên liệu nấu ăn, thu thập từ những bụi gừng.'},
 meat:{name:'Thịt tươi',icon:'▰',color:'#e7a3a0',description:'Nguyên liệu nấu ăn, thu được khi đánh bại các loài thú.'}
};
for(const [id,item]of Object.entries(root.RemnantKitchen.materials)){
 COOKING_MATERIALS[id]={icon:'✦',color:'#edc98e',...COOKING_MATERIALS[id],...item};
}
const HARVEST_PLANTS=['egg','milk','shrimp','fish','chili','lotus','cress','kelp','spark','honey','healing-herb','energy-herb','potato','carrot','cabbage','garlic','rice','corn','tomato','lettuce','sugarcane','ginger','lemon','juniper','grapes','forest-mushroom'];
for(const id of HARVEST_PLANTS)RESOURCES[id]=COOKING_MATERIALS[id];
for(const [id,nodeName]of Object.entries({lemon:'Cây Chanh',juniper:'Bụi Bách Xù',grapes:'Bụi Nho','forest-mushroom':'Bụi Nấm'}))RESOURCES[id]={...RESOURCES[id],nodeName};
const MATERIALS={...RESOURCES,...COOKING_MATERIALS,'fine-hide':{name:'Thô Bì',icon:'▱',color:'#a9b7c9'},'water-spirit':{name:'Thủy Linh Thô',icon:'◈',color:'#84d4e9'},hide:{name:'Da thô',icon:'▱',color:'#c5976c'},gem:{name:'Ngọc thạch thô',icon:'◈',color:'#98c6cb'}};
MATERIALS[TOMB_TOKEN]={name:'Lệnh bài Cổ Mộ',icon:'✦',color:'#e6c681',rarity:'Rare',description:'Nhận từ rương và các trận thắng trong Cổ Mộ Lòng Hồ. Dùng để đổi trang bị trấn phái nhóm Lv30 với Sứ Giả Trấn Phái.'};
MATERIALS[NIGHTMOON_TOKEN]={name:'Ngân Thủy Lệnh Bài',icon:'✧',color:'#d8e8f4',rarity:'Epic',description:'Lệnh bài bạch ngân sáng bóng, khắc biểu tượng kỳ bí và có dây tua rua ở đuôi. Dùng để đổi trang bị trấn phái nhóm Lv50 với Sứ Giả Trấn Phái.'};
for(const [family,icon,color]of [['wood','▤','#bc9862'],['sandal','▤','#c19067'],['stone','⬡','#b7c6cb'],['copper','▰','#ce8a5b'],['hide','▱','#c5976c'],['gem','◈','#98c6cb'],['fine-hide','▱','#a9b7c9'],['water-spirit','◈','#84d4e9']])for(let tier=1;tier<=5;tier++){const id=`industrial-${family}-${tier}`;MATERIALS[id]={id,family,tier,rarity:MATERIAL_RARITIES[tier-1],name:`${MATERIAL_FAMILIES[family]} cấp ${tier}`,icon,color};}
// The atlas and catalogue can ship ahead of the first Lv70 field. Only
// register playable items once the field exists, including random loot pools.
const MOON={
 enabled:false,minLevel:70,maxLevel:105,atlas:'material-moon.webp',
 families:{stone:'moonstone',wood:'bloodwood',hide:'beast-hide',gem:'void-crystal'},
 names:{moonstone:'Dạ Nguyệt Tinh Chế',bloodwood:'Huyết Mộc Tinh Chế','beast-hide':'Ma Bì Cao Cấp','void-crystal':'Hư Không Thạch'},
 residue:{id:'divine-remnant',amount:10,min:1,max:3},
 items:{}
};
{
 const raw=[
  ['moonstone','Dạ Nguyệt Thạch','◆','#96b8ff','Khai thác từ mỏ Dạ Nguyệt.',true],
  ['bloodwood','Huyết Mộc Thô','╱','#ef7872','Thu thập từ thân Huyết Mộc.',true],
  ['beast-hide','Ma Bì (thô)','▱','#c99bed','Dùng để hợp thành Ma Bì Cao Cấp.'],
  ['void-crystal','Tinh Thể Hư Không (thô)','◈','#9bdbea','Dùng để hợp thành Hư Không Thạch.'],
  [MOON.residue.id,'Tàn Dư Thần Tinh','✦','#ffdc88','Hạ Boss Lv70 trở lên nhận 1–3 mỗi người. Cần 10 để chế tạo một trang bị Lv70–105.']
 ];
 const art=[];
 function record(id,data,col,row){
  MOON.items[id]={id,...data};
  // Hand-trim each row so the gems never bleed into the leather above.
  const cuts=[[0,252,501,754,998,1254],[0,250,497,747,1001,1254],[0,252,498,747,997,1254],
   [0,249,498,747,997,1254],[0,248,496,738,983,1254]][row];
  const [y,h]=[[0,247],[250,250],[503,246],[755,227],[985,269]][row];
  art.push({key:'material:'+id,file:MOON.atlas,width:1254,height:1254,rect:[cuts[col],y,cuts[col+1]-cuts[col],h],fit:true,backdrop:MOON.items[id].rarity});
 }
 raw.forEach(([family,name,icon,color,description,gatherable],i)=>{
  record(family,{name,icon,color,description,rarity:i===4?'Legendary':'Common',gatherable:!!gatherable},i,0);
  if(i===4)return;
  for(let tier=1;tier<=5;tier++){
   record('industrial-'+family+'-'+tier,{family,tier,name:MOON.names[family]+' Lv'+tier,
    icon,color,rarity:MATERIAL_RARITIES[tier-1]},tier-1,i+1);
  }
 });
 root.RemnantItemArt.registerArt(art);
}
function unlockMoonMaterials(){
 if(MOON.enabled)return;
 Object.assign(MATERIALS,MOON.items);
 Object.assign(MATERIAL_FAMILIES,MOON.names);
 for(const item of Object.values(MOON.items))if(item.gatherable)RESOURCES[item.id]=item;
 root.RemnantEconomy.registerMoonRecipes(MOON);
 MOON.enabled=true;
}
const FOES={
 wolf:{name:'Sói Irrowa',mapName:'Sói Hoang',icon:'♞',role:'Thú săn mồi',kind:'guard',species:'wolf',health:32,growth:6.5,strength:10,powerGrowth:2.1,range:1.5,move:6,armor:7,armorGrowth:.9,magicResist:5,resistGrowth:.8,accuracy:19,evasion:12,agility:12,energy:6,regen:1.8,type:'physical'},
 bandit:{name:'Cướp rừng',icon:'⚔',role:'Cận chiến',kind:'guard',health:40,growth:8,strength:12,powerGrowth:2.3,range:1.5,move:5,armor:11,armorGrowth:1.2,magicResist:6,resistGrowth:.85,accuracy:21,evasion:7,agility:9,energy:6,regen:1.6,type:'physical'},
 archer:{name:'Cung thủ lưu vong',icon:'➶',role:'Đánh xa',kind:'archer',health:27,growth:6,strength:11,powerGrowth:2.2,range:4.5,move:5,armor:5,armorGrowth:.8,magicResist:7,resistGrowth:1,accuracy:24,evasion:14,agility:12,energy:7,regen:1.9,type:'physical'},
 shaman:{name:'Pháp sư hoang dã',icon:'☽',role:'Pháp thuật',kind:'mage',health:30,growth:6.8,strength:13,powerGrowth:2.4,range:4,move:4.5,armor:4,armorGrowth:.65,magicResist:11,resistGrowth:1.25,accuracy:22,evasion:6,agility:10,energy:8,regen:2.1,type:'magic'},
 alpha:{name:'Vargan — Nanh Vương Irrowa',mapName:'Nanh Vương Vargan',icon:'♞',role:'Miniboss · Thú săn đầu đàn',kind:'alpha',species:'wolf',rank:'miniboss',bossLevel:5,health:300,strength:42,armor:32,magicResist:20,critChance:12.5,critDamage:130,omniVamp:0,range:1.5,move:6.5,accuracy:25,evasion:13,agility:15,energy:8,regen:1.75,type:'physical'},
 bat:{minLevel:6,maxLevel:9,name:'Dơi quỷ dị',icon:'◭',role:'Thú bay · Hút máu',kind:'bat',species:'bat',health:25,growth:5.8,strength:9,powerGrowth:1.9,range:1.5,move:7,armor:4,armorGrowth:.7,magicResist:8,resistGrowth:1,accuracy:23,evasion:18,agility:16,energy:7,regen:2,type:'physical'},
 crocodile:{minLevel:6,maxLevel:8,critChance:6.5,name:'Cá sấu nhiễm bệnh',icon:'◆',role:'Cận chiến · Độc bệnh',kind:'crocodile',species:'crocodile',health:44,growth:8.8,strength:13,powerGrowth:2.5,range:1.5,move:5,armor:13,armorGrowth:1.3,magicResist:7,resistGrowth:.9,accuracy:19,evasion:6,agility:7,energy:8,regen:1.9,type:'physical'},
 lumberjack:{minLevel:8,maxLevel:10,name:'Lâm tặc',icon:'⚒',role:'Cận chiến · Rìu chiến',kind:'lumberjack',health:40,growth:8,strength:12,powerGrowth:2.35,range:1.5,move:5.5,armor:10,armorGrowth:1.15,magicResist:7,resistGrowth:.9,accuracy:22,evasion:8,agility:10,energy:7,regen:1.8,type:'physical'},
 darktree:{minLevel:9,maxLevel:11,name:'Cây hắc ám',icon:'♠',role:'Phép thuật · Trói buộc',kind:'darktree',species:'darktree',health:46,growth:9,strength:14,powerGrowth:2.5,range:4,move:3.5,armor:9,armorGrowth:1.05,magicResist:14,resistGrowth:1.4,accuracy:22,evasion:4,agility:5,energy:10,regen:2.4,type:'magic'},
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
function encounter([id,name,x,y,members]){
 const first=members[0],foe=FOES[first.type];
 const pack=['wolf','crocodile','bat','leopard'].includes(foe.species)&&foe.rank!=='miniboss';
 const early=first.level>=1&&first.level<=19&&!members.some(m=>FOES[m.type].rank==='miniboss');
 const count=early?Math.min(2,members.length):pack?3:members.length;
 const roster=pack?Array.from({length:count},()=>({...first})):members.slice(0,count);
 return {id,name,x,y,members:roster,icon:foe.icon,reward:roster.reduce((sum,m)=>sum+enemyXP(m),0)};
}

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
 const found=REGULAR_ENEMY_CURVE.findIndex(point=>point.level>=stats.level),index=found<0?REGULAR_ENEMY_CURVE.length-1:found;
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

function baseEnemyStats(member,index=0,encounterSize=1){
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
const ENEMY_GROWTH_STATS={health:'growth',damage:'powerGrowth',armor:'armorGrowth',magicResist:'resistGrowth',accuracy:'accuracyGrowth',evasion:'evasionGrowth',agility:'agilityGrowth',energy:'energyGrowth',internalEnergy:'regenGrowth'};
const ENEMY_GROWTH_DEFAULTS={accuracy:.9,evasion:.45,agility:.3,energy:.15,internalEnergy:.04};
const enemyGrowthCache=new Map();
function enemyGrowthIncrease(delta,level){
 return delta*.08*Math.floor((root.RemnantRules.clampLevel(level)-1)/10);
}
function enemyStats(member,index=0,encounterSize=1){
 const stats=baseEnemyStats(member,index,encounterSize),f=FOES[member.type]||FOES.bandit;
 if(f.rank!=='miniboss'&&stats.level>10){
  // Apply growth after all role budgets and tomb adjustments, so neither can cap it away.
  // Fixed boss anchors start gaining at their authored level; regular foes retain their
  // shared level curve, including escorts and summoned tomb mummies.
  const start=f.rank==='boss'?Math.max(10,f.anchorLevel||1):10;
  if(stats.level>start){
   const key=JSON.stringify([member.type,!!member.fullStrength,Math.max(1,Math.min(3,encounterSize||1)),f]);
   let entry=enemyGrowthCache.get(key);
   if(!entry){
    if(enemyGrowthCache.size>=256)enemyGrowthCache.delete(enemyGrowthCache.keys().next().value);
    entry={level:start,previous:baseEnemyStats({...member,level:start},0,encounterSize),extra:Object.fromEntries(Object.keys(ENEMY_GROWTH_STATS).map(k=>[k,0])),levels:new Map()};
    enemyGrowthCache.set(key,entry);
   }
   while(entry.level<stats.level){
    const level=entry.level+1,current=baseEnemyStats({...member,level},0,encounterSize);
    for(const [stat,growth]of Object.entries(ENEMY_GROWTH_STATS)){
     const delta=Math.max(0,current[stat]-entry.previous[stat]);
     const growing=delta>0||level>(f.anchorLevel||1)&&(f[growth]??ENEMY_GROWTH_DEFAULTS[stat]??0)>0;
     // Each band adds eight percentage points of the original growth for this level.
     if(growing)entry.extra[stat]+=enemyGrowthIncrease(delta,level);
    }
    entry.level=level;entry.previous=current;entry.levels.set(level,{...entry.extra});
   }
   const extra=entry.levels.get(stats.level);
   for(const stat of Object.keys(ENEMY_GROWTH_STATS))stats[stat]=root.RemnantRules.round2(stats[stat]+extra[stat]);
  }
 }
 // Fixed world minibosses do not have level growth. High-level minibosses and
 // the scalable tomb boss additionally receive the requested 15% stat increase.
 if((f.rank==='miniboss'||f.rank==='boss')&&stats.level>=25)for(const stat of Object.keys(ENEMY_GROWTH_STATS))stats[stat]=root.RemnantRules.round2(stats[stat]+Math.max(1,stats[stat]*.15));
 stats.health=stats.hp=Math.max(1,Math.floor(stats.health+1e-9));
 for(const stat of ['energy','internalEnergy'])stats[stat]=Math.max(1,Math.floor(stats[stat]+1e-9));
 stats.resist=stats.magicResist;
 stats[stats.damageType==='magic'?'innerPower':'strength']=stats.damage;
 if(f.model){
  stats.dungeonType=member.type;stats.foeType=f.model;
  if(member.type==='magnetServo')stats.strength=stats.damage;
  if(member.type==='metalWarden')stats.innerPower=stats.damage*.68;
 }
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
const krokkMembers=[member('krokk',10),{...member('crocodile',8),fullStrength:true},{...member('crocodile',8),fullStrength:true}];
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
npcs.push({...ARENA_ENVOY,id:'arena-envoy-solgaard',x:48.5,y:17.1});
npcs.push(GODRIC);
npcs.push({...COACHES['coach-solgaard']});
const groups=[['wolves-1','Dấu chân dưới tán cây',15,34,[member('wolf',1)]],['scouts-1','Toán cướp ven đường',28,31,[member('bandit',1),member('archer',1)]],['wolves-2','Bầy sói đói',20,23,[member('wolf',2),member('wolf',2)]],['ambush-2','Phục kích bên suối',39,32,[member('bandit',2),member('archer',2)]],['wolves-3','Tiếng tru trong sương',10,12,[member('wolf',3),member('wolf',3),member('wolf',3)]],['camp-3','Trại cướp bị bỏ quên',34,18,[member('bandit',3),member('shaman',3)]],['hunters-4','Những kẻ săn đêm',48,25,[member('bandit',4),member('archer',4),member('wolf',4)]],['ritual-4','Nghi lễ dưới tán rừng',47,10,[member('shaman',4),member('wolf',4)]],['chief-5','Thủ lĩnh Irrowa',62,9,[member('bandit',5),member('archer',5),member('shaman',5)]],['wolves-5','Bầy sói đầu đàn',61,32,[member('wolf',5),member('wolf',5),member('wolf',5)]]].map(encounter);
const taxorrGroups=[
 ['taxorr-bats-6','Tiếng cánh trên bãi lầy',14,33,[member('bat',6)]],
 ['taxorr-crocs-6','Hàm răng dưới cỏ',25,31,[member('crocodile',6),member('bat',6)]],
 ['taxorr-loggers-7','Rìu giữa rừng chết',18,22,[member('lumberjack',8),member('lumberjack',8)]],
 ['taxorr-roots-7','Rễ đen thức giấc',39,30,[member('darktree',9),member('bat',7)]],
 ['taxorr-wings-8','Bầy dơi khát máu',12,12,[member('bat',8),member('bat',8),member('bat',8)]],
 ['taxorr-fang-8','Đầm nước nhiễm bệnh',34,17,[member('crocodile',8),member('crocodile',8)]],
 ['taxorr-axes-9','Lâm tặc Taxorr',47,24,[member('lumberjack',9),member('darktree',9),member('bat',9)]],
 ['taxorr-grove-9','Lùm cây hắc ám',49,11,[member('darktree',9),member('crocodile',8)]],
 ['taxorr-heart-10','Trái tim đầm lầy',62,9,[member('darktree',11),member('lumberjack',10),member('darktree',10)]],
 ['taxorr-crocs-10','Bầy cá sấu bệnh',61,32,[member('crocodile',7)]]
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
// Keep both travel endpoints and every named NPC at their original coordinates.
// The NE corner of the stockade is open between the two gate towers.
const FRONTIER_GATE={x:42.2,y:26};
const frontierBoundary=y=>y<20.8?0:Math.min(43.7,37.4+(y-20.8)*.92);
const frontierRoad=[
 [8,45],[12.4,41],[15,36],[19,34],[24,33],[30,30],[37,27.4],[42.2,26],
 [50,24.6],[58,25.2],[65,23],[71,22.8],[78,26],[83,28.3],[89,26],[95,26]
].map(([x,y])=>({x,y}));
const offFrontierRoad=(p,margin)=>{
 for(let i=1;i<frontierRoad.length;i++)if(segmentDistance(p,frontierRoad[i-1],frontierRoad[i])<=margin)return false;
 return true;
};
const battlefieldPoint=(p,margin=2.6)=>(p.y<17.3||p.x>frontierBoundary(Math.max(p.y,20.8))+3.8)&&offFrontierRoad(p,margin);
// Bottom-centred artwork, with only the base blocking movement.
const outpostBuilding=([type,cx,bottom,w,h])=>({type,x:cx-w/2,y:bottom-h,w,h});
const frontierCamp=[
 ['command',15.6,26,6.9,3.6],['bunk',4.3,26.4,4.7,2.6],['bunk',9.1,26.4,4.4,2.5],
 ['bunk',26.8,25.4,4.6,2.5],['bunk',31.8,25.4,4.5,2.5],
 ['bunk',4.3,33,4.7,2.5],['bunk',9.4,32.8,4.6,2.5],
 ['infirmary',20.6,42,5.2,2.9],['commissary',28,42.6,4.8,2.45],
 ['supplyStack',32.6,42.9,3.45,1.75],['supplyStack',36.3,42.9,3.25,1.7],
 ['supplyStack',4.6,40.7,3.3,1.65],['horseCart',9.1,39.7,5.6,1.65],
 ['horseCart',34.5,35.7,6.4,1.8],['supplyStack',39.6,35.6,2.7,1.45],
 ['watch',1.8,22.1,3,1.65],['watch',22.8,21.5,2.8,1.5],
 ['watch',39.5,24,3.3,1.75],['watch',43.5,30.8,3.3,1.75],
 ['watch',43.5,46,3.25,2],
 // Distinct landmarks along the old convoy route. Leave the interaction anchors clear.
 ['burntCart',58,22.45,3.65,1.65],['burntCart',85,11.45,3.7,1.65],
 ['ruin',87,38.35,4.6,3],['ruin',14,9.5,4.3,3.1],['ruin',36,13.1,5.3,3.1],
 ['ruin',68,40,4.4,3.5],['ruin',75,8.6,4.65,3.3]
].map(outpostBuilding);
const frontierWall=[];
for(let i=0;i<18;i++)frontierWall.push({type:'stockade',x:i*2.08,y:20.45,w:2.08,h:.7});
for(let y=30;y<48;y+=2){
  if(y===44)continue; // The southern watchtower occupies this section.
  frontierWall.push({type:'stockadeSide',x:43.3,y,w:.8,h:2,atTower:y===30||y===46});
}
frontierWall.push({type:'stockade',x:37.4,y:21.05,w:1.5,h:.85});
const frontierProps=[
 ...[[6.3,27],[12,25.9],[19,26.6],[25.1,26.2],[34.2,25.6],[30.7,43.3],[38.6,43.1],
 [6.7,40.5],[11.4,40.3],[2.9,35],[38.8,36.7],[18.6,42.7],[23,42.8]].map(([x,y],i)=>({type:i%3?'barrels':'grain',x,y,size:1.4+i%3*.2})),
 ...[[13,26.6],[18.35,26.6],[40.8,24.3],[42.4,29.8],[24,42.5],[11.9,39.8]].map(([x,y])=>({type:'antiqueLamp',x,y})),
 {type:'stretcher',x:16,y:40},{type:'aidBox',x:15,y:43},
 {type:'crater',x:76,y:18,size:3.1},{type:'frontierDeadTree',x:65,y:9,size:3.6},
 {type:'bearTrack',x:79,y:44},
 ...[[52,32],[61,35],[72,32],[82,26],[63,17],[53,12]].flatMap(([x,y],i)=>[
  {type:'grain',x,y,size:1.4},{type:i%2?'wheel':'rubble',x:x-1.65,y:y-.45,size:1.6}
 ])
];
const NPC_QUOTES={
 cedric:'Tebacia đang trông cậy vào những người lính còn đứng vững.',anderson:'Cổng Tây vẫn đang được canh giữ. Hãy nói cho ta biết chỉ thị của tướng quân.',
 von:'Khi bóng tối phủ xuống, một ngọn đèn nhỏ cũng có thể dẫn người lạc lối trở về.',harrington:'Đường ngoài thành chẳng mấy yên lành. Hãy mang theo thuốc trước khi lên đường.',arch:'Một vũ khí tốt sẽ giúp ngươi đi xa hơn trong đống tàn tích này.',remy:'Elise báo kho lương vẫn đầy. Ta chỉ mong đoàn xe kế tiếp đến nơi an toàn.',ulricht:'Dịch bệnh hoành hành quá, giá mà có phương thuốc để chữa trị căn bệnh kỳ lạ đó cho quân đội',mickey:'Nào, thử thách tiếp theo là gì đây?',ivan:'Hậu tuyến còn đứng vững thì những người ngoài tiền tuyến vẫn còn đường trở về.',
 simon:'Thung lũng trông thật yên bình… nhưng dấu vết trên những cánh sen lại kể một câu chuyện khác.',
 alaric:'Chừng nào chiến lũy này còn đứng vững, Solgaard vẫn còn một tấm khiên nơi biên cương.',elise:'Kho phía nam đã đủ gạo và lúa mì. Ta đang kiểm lại hàng cho đoàn xe kế tiếp.',garrick:'Ta sẽ giữ cổng. Ngươi cứ lo phần đường ngoài kia.',oren:'Ta không hứa chữa được mọi vết thương, nhưng sẽ không bỏ mặc một ai.',lukas:'Đừng để sự yên lặng ngoài chiến lũy đánh lừa ngươi. Ta vẫn thấy những bóng đen di chuyển.',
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
 ...[[35.8,22],[40.5,29.8],[42,37.5]].map(([x,y],i)=>({id:'frontier-repair-'+(i+1),group:'repairs',name:['Lũy bắc gần Garrick','Lũy cạnh tháp cổng đông','Lũy đông cạnh kho quân nhu'][i],x,y,prop:'rubble',action:'Gia cố chiến lũy',description:'Gia cố điểm phòng thủ này bằng một Bộ Vật Tư Gia Cố do Elise cung cấp.'})),
 ...[['Thân cây bị bẻ',65,9,'rubble','Thân cây bị bẻ gãy bởi sức mạnh khổng lồ. Trên vỏ cây còn hằn vết móng.'],['Xác xe bị nghiền',85,12,'wagon','Chiếc xe nặng bị nghiền nát. Dấu chân lớn hướng về phía doanh trại.'],['Dấu chân khổng lồ',79,44,'crater','Dấu chân sâu và rộng bất thường. Có cả dấu chân nhỏ hơn đi theo bên cạnh.']].map(([name,x,y,prop,description],i)=>({id:'frontier-track-'+(i+1),group:'tracks',name,x,y,prop,action:'Kiểm tra dấu vết',description}))
];
const frontierGroups=[['thieves-18','Dao găm nơi biên giới','frontierThief',19],['thieves-20','Toán đạo tặc phục kích','frontierThief',20],['thieves-22','Bóng tối sau chiến lũy','frontierThief',22],['infantry-20','Đội bộ binh lạc lối','frontierInfantry',20],['infantry-22','Lưỡi kiếm nơi tiền đồn','frontierInfantry',22],['infantry-24','Bộ binh giữa tro tàn','frontierInfantry',24],['archers-19','Mũi tên nơi biên ải','frontierArcher',19],['archers-21','Xạ binh trên đường tiếp tế','frontierArcher',21],['leopards-22','Bầy báo săn hoang','leopard',22],['leopards-25','Nan vuốt miền biên giới','leopard',25]];
ZONES.frontier={id:'frontier',name:'Tiền đồn Biên giới',subtitle:'Qua chiến lũy là chiến trường hoang tàn',width:95,height:48,spawn:{x:10,y:45},npcs:[{...COACHES['coach-frontier']},...FRONTIER_NPCS],encounters:[],resources:[],obstacles:[...frontierCamp,...frontierWall],props:frontierProps,fires:[],gate:FRONTIER_GATE,road:frontierRoad,color:'#6f6653'};

// Trace the walkable surface in source pixels once per painting. Foreground
// silhouettes clip only actors whose feet are north of the landmark's base.
function paintedTerrain(width,height,pixelsX,pixelsY,trace,silhouettes){
 const sx=pixelsX/width,sy=pixelsY/height;
 let mask;
 function polygon(value,...p){
  const ys=p.filter((_,i)=>i%2);
  for(let y=Math.min(...ys);y<=Math.max(...ys);y++){
   const xs=[];
   for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){
    if((p[i+1]>y)!==(p[j+1]>y))xs.push(p[i]+(y-p[i+1])*(p[j]-p[i])/(p[j+1]-p[i+1]));
   }
   xs.sort((a,b)=>a-b);
   for(let i=0;i<xs.length;i+=2)mask.fill(value,y*pixelsX+Math.ceil(xs[i]),y*pixelsX+Math.ceil(xs[i+1]));
  }
 }
 function floorTest(p){
  if(!mask){mask=new Uint8Array(pixelsX*pixelsY);trace(polygon);}
  return mask[Math.round(p.y*sy)*pixelsX+Math.round(p.x*sx)]===1;
 }
 const fronts=silhouettes.map(([base,...v])=>({base,v,top:Math.min(...v.filter((_,i)=>i%2)),left:Math.min(...v.filter((_,i)=>!(i%2))),right:Math.max(...v.filter((_,i)=>!(i%2)))}));
 function clipActor(g,p){
  const x=p.x*sx,y=p.y*sy;
  for(const {base,v,top,left,right} of fronts){
   if(x<left-32||x>right+32||y>=base||y<top)continue;
   g.beginPath();g.rect(0,0,width,height);g.moveTo(v[0]/sx,v[1]/sy);
   for(let i=2;i<v.length;i+=2)g.lineTo(v[i]/sx,v[i+1]/sy);
   g.closePath();g.clip('evenodd');
  }
 }
 return {floorTest,clipActor};
}

// Mawles: the waterline, meadow edges and rock bases follow world-mawles.webp.
const valleyTerrain=paintedTerrain(85,48,1672,941,polygon=>{
 polygon(1,14,464,80,408,217,382,365,377,454,348,566,303,645,277,704,255,734,218,
  724,182,668,155,720,136,792,133,837,119,842,104,881,104,899,132,1001,128,
  1080,84,1193,76,1310,107,1437,166,1536,201,1473,268,1492,307,1587,297,1541,368,
  1592,411,1522,475,1604,561,1542,634,1652,721,1654,792,1556,836,1454,861,
  1345,807,1231,840,1143,847,1021,882,800,896,674,843,466,890,362,844,286,792,
  135,723,110,667,47,627,14,538);
 const rock=(...points)=>polygon(0,...points);
 rock(932,244,963,223,1012,223,1047,249,1004,268,947,262);
 rock(721,368,752,347,784,354,777,378,732,388);
 rock(1074,400,1117,362,1160,351,1234,353,1263,388,1228,424,1142,429);
 rock(252,482,281,461,345,478,370,502,329,517,286,497);
 rock(599,577,625,557,656,561,678,586,645,598,610,592);
 rock(502,701,531,669,606,659,638,694,609,730,532,724);
 rock(1022,774,1051,741,1137,739,1173,763,1143,793,1067,804);
 rock(1328,539,1367,511,1400,510,1421,539,1405,565,1341,553);
},[
 [259,947,241,958,222,980,225,994,216,1015,224,1031,247,994,254],
 [376,726,372,738,348,767,338,782,360,756,372],
 [403,1094,383,1108,351,1141,334,1155,345,1218,331,1233,342,1252,385,1200,402,1149,393],
 [502,263,479,275,455,300,458,310,475,349,466,371,494,330,504],
 [586,610,579,622,557,649,552,669,577,660,586],
 [717,513,695,521,671,551,650,600,641,621,654,635,690,602,714],
 [789,1033,770,1056,729,1099,716,1146,718,1163,756,1134,771,1076,790],
 [545,1343,529,1354,505,1381,494,1395,499,1417,535,1397,546]
]);
const MAWLES_QUEST_POINTS=[
 {id:'mawles-water',group:'water',name:'Mẫu nước hồ sen',x:24,y:18,prop:'lotus',action:'Lấy mẫu nước',description:'Những hạt sáng tím lắng dưới cánh sen. Thu một mẫu nước để Simon đối chiếu.'},
 {id:'mawles-pollen',group:'water',name:'Phấn hoa trên bờ hồ',x:37,y:17,prop:'flowers',action:'Thu phấn hoa',description:'Hoa dại nở rực rỡ, nhưng phấn hoa phản chiếu một ánh tím lạ.'},
 {id:'mawles-spring',group:'water',name:'Dòng nước dưới chân thác',x:14,y:19.8,prop:'rock',action:'Kiểm tra nguồn nước',description:'Nguồn nước trong vắt từ vách núi. Sự biến đổi dường như bắt đầu ở phía hồ.'},
 {id:'mawles-cave-trace',group:'cave',name:'Dấu vết trước cửa hang',x:41,y:7.1,prop:'crystal',action:'Khảo sát dấu vết',description:'Một vệt khoáng tím chạy sâu vào Thủy Động Mawles. Ghi lại dấu vết ở lối vào để báo Simon.'}
];
const MAWLES_CAVE={x:43,y:4.8}; // Artwork anchor above the walkable threshold of the portal.
const valleyPoint=([x,y])=>({x:x*85/1672,y:y*48/941});
const mawlesRoad=[[1650,774],[1398,748],[1273,709],[1178,648],[1084,626],[941,622],[874,603],[840,546],[740,499],[776,404],[887,344],[892,305],[789,251],[788,206],[856,123]].map(valleyPoint);
const mawlesWest=[[740,499],[616,532],[464,493],[295,556],[145,511],[12,504]].map(valleyPoint);
const nearValleyTrail=p=>[mawlesRoad,mawlesWest].some(path=>path.some((end,i)=>i>0&&segmentDistance(p,path[i-1],end)<1.6));
// Leave room for the sprite and the nearest half-metre pathfinding node.
const valleyClearance=[[-.65,-.65],[.65,-.65],[-.65,.65],[.65,.65]];
function valleySite(p){
 return !nearValleyTrail(p)&&!valleyFences.some(o=>segmentDistance(p,o.start,o.end)<1.35)&&valleyClearance.every(([dx,dy])=>valleyTerrain.floorTest({x:p.x+dx,y:p.y+dy}));
}
const valleyLamps=[[1452,721],[1300,759],[1164,607],[994,657],[806,565],[702,460],[570,547],[430,474],[166,540],[848,371],[919,289],[817,182],[365,401],[617,316]].map(a=>({...valleyPoint(a),type:'antiqueLamp',size:2,r:.09}));
// Short spans sort independently, following the slope at the actor's feet.
const valleyFences=[
 [90,472,186,484],[235,594,353,583],[468,532,548,557],[572,490,659,493],
 [738,541,811,585],[903,570,1024,586],[1062,672,1166,692],[1229,620,1319,689],[1350,788,1441,801],
 [162,401,242,392],[353,389,439,369],[519,340,611,310],
 [650,287,708,266],[761,164,735,214],[832,219,914,266],[878,395,814,447]
].flatMap(([x,y,u,v])=>{
 const n=Math.ceil(Math.hypot(u-x,v-y)/42);
 const at=i=>valleyPoint([x+(u-x)*i/n,y+(v-y)*i/n]);
 return Array.from({length:n},(_,i)=>{
  const a=at(i),b=at(i+1),[start,end]=a.x<b.x?[a,b]:[b,a];
  return {type:'valleyFence',start,end,x:start.x,y:Math.min(a.y,b.y),w:end.x-start.x,h:Math.abs(a.y-b.y)};
 });
});
const valleyObstacles=[...valleyFences,...valleyLamps];
ZONES.mawles={id:'mawles',name:'Thung lũng Mawles',subtitle:'Nắng vàng, hoa dại và bí mật dưới hồ sen',width:85,height:48,spawn:{x:78,y:41},color:'#86b668',npcs:[{id:'simon',faction:'army',name:'Mật thám Simon',x:77,y:39,icon:'⌕',color:'#9fbc94',actorClass:'Rogue'}],encounters:[],resources:[],obstacles:valleyObstacles,props:[],road:mawlesRoad,backdropKey:'world-mawles',...valleyTerrain};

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
RESOURCE_COUNTS['mawles-cave']={copper:[2,3]};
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
RESOURCE_COUNTS['mawles-cave-depths']={copper:[6,9]};

const QUEST_POINTS_BY_ZONE={
 frontier:[...FRONTIER_QUEST_POINTS],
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

const SIDE_QUEST_POINTS=[
 ['bolspock','side-ivan-cache','ivan-cache-1','Hòm thuốc bên đường trại',5.2,27.8,'grain','Kiểm tra hòm thuốc'],
 ['bolspock','side-ivan-cache','ivan-cache-2','Hòm thuốc dưới chân đá',6.1,31,'barrels','Kiểm tra hòm thuốc'],
 ['frontier','side-oren-dressings','oren-dressing-1','Giá cáng cạnh lán cứu thương',16,40,'stretcher','Kiểm tra giá cáng'],
 ['frontier','side-oren-dressings','oren-dressing-2','Hộp dụng cụ cấp cứu',15,43,'aidBox','Kiểm tra dụng cụ'],
 ['mawles','side-lukas-tracks','lukas-tracks-1','Vết cào cạnh đường thư',76.5,37.8,'rock','Ghi lại dấu cào'],
 ['mawles','side-lukas-tracks','lukas-tracks-2','Lông bạc mắc trên cỏ',79.4,40,'flowers','Xem dấu lông bạc'],
 ['mawles-cave','side-von-lights','von-lights-1','Vệt sáng trên đá ướt',6.1,24,'crystal','Quan sát ánh phản chiếu'],
 ['mawles-cave','side-von-lights','von-lights-2','Ánh khoáng cạnh lối đi',9.2,26.4,'crystal','Ghi lại vệt khoáng']
].map(([zoneId,group,id,name,x,y,prop,action])=>({zoneId,group,id:'side-'+id,name,x,y,prop,action,description:'Quan sát và ghi lại tình trạng tại đây để báo cáo cho người giao nhiệm vụ.'}));
for(const point of FRONTIER_QUEST_POINTS)if(point.group!=='repairs')point.landmark=true;
for(const point of SIDE_QUEST_POINTS){
 if(point.zoneId==='frontier'){
  point.landmark=true;
  point.description=point.prop==='stretcher'?'Kiểm tra dây buộc và hai đòn khiêng trước khi đón thương binh.':'Kiểm lại số cuộn băng còn sạch trong hộp của Oren.';
 }
 (QUEST_POINTS_BY_ZONE[point.zoneId]||=[]).push(point);
}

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
const TOMB_GATES=[53,37,21],OLD_GATES=[53,45,37,29,21,12],TOMB_BOSS_ID='tomb-tattankhamun';
const TOMB_CHESTS=[{id:'tomb-silver-1',grade:'silver',stage:1,...tombPoint(51,-1.65)},
 {id:'tomb-silver-2',grade:'silver',stage:3,...tombPoint(35,1.55)},
 {id:'tomb-gold-1',grade:'gold',stage:4,...tombPoint(27,-1.75)},
 {id:'tomb-silver-3',grade:'silver',stage:5,...tombPoint(19,1.6)},
 {id:'tomb-gold-2',grade:'gold',stage:6,...tombPoint(9.8,1.7)}]
 .map(chest=>({...chest,name:chest.grade==='gold'?'Rương Vàng':'Rương Bạc'}));
const TOMB_EXIT={id:'portal-tomb-mawles',x:12.2,y:4.3,destination:'mawles',arrivalNpcId:ISAAC.id,name:'Cổng về Thung lũng Mawles',color:'#e8ce92'};
ZONES[TOMB_ID]={id:TOMB_ID,name:'Cổ Mộ Lòng Hồ',subtitle:'Phụ bản · Ba chốt canh giữ lăng mộ',tomb:true,
 width:20,height:65,spawn:{x:10,y:62.8},color:'#7b684e',obstacles:[],props:[],resources:[],encounters:[],chests:TOMB_CHESTS,
 portals:[],npcs:[{...ISAAC,id:'isaac-tomb',x:8.1,y:61.5,quote:'Nếu muốn dừng chuyến thám hiểm, hãy nói với ta. Ta sẽ dẫn ngươi về thung lũng.'}]};
function tombGates(state){return state.zoneId===OLD_TOMB?OLD_GATES:TOMB_GATES;}
function tombStage(state){const gates=tombGates(state),next=gates.findIndex((_,i)=>!state.defeated.includes(`tomb-pack-${i+1}`));return next<0?gates.length:next;}
function tombVisit(zone,state){
 const cleared=state.defeated.includes(TOMB_BOSS_ID);
 return {...zone,tombLevel:state.tombLevel,tombGate:tombGates(state)[tombStage(state)]??0,portals:cleared?[TOMB_EXIT]:[],
  npcs:cleared?[{...zone.npcs[0],x:8.9,y:5.3,quote:'Tattankhamun đã ngã xuống. Ta đã mở lối về thung lũng ở cạnh đây.'}]:zone.npcs};
}
// A dungeon is an ordered series of battles. Geometry and loot are content hooks.
// Keep tombLevel/tombStage as serialized field names for old saves.
const dungeons=new Map();
function dungeonStage(state){
 if(ZONES[state.zoneId]?.dungeon?.flow)return state.defeated.length;
 const list=getZone(state).encounters;
 const i=list.findIndex(e=>!state.defeated.includes(e.id));
 return i<0?list.length:i;
}
function chestReward(zone,chest,level,receipt){
 const random=receipt?seeded(receipt.seed):Math.random;
 return zone.dungeon.chestLoot(receipt?.level??level,chest.grade,random,chest);
}
function dungeonVisit(zone,state){
 const stage=dungeonStage(state),d=zone.dungeon;
 const visit={...zone,tombLevel:state.tombLevel,stage,portals:stage===d.total?[d.exit]:[]};
 return d.decorate?d.decorate(visit,state,stage):visit;
}
function registerDungeon(def){
 const {slug,minLevel,stages,zone,exit,entryNpc,insideNpc}=def;
 if(!/^[a-z0-9][a-z0-9-]*$/.test(slug)||!Number.isInteger(minLevel)||minLevel<1||minLevel>root.RemnantRules.MAX_LEVEL||
    !Array.isArray(stages)||!stages.length||stages.length>99||!exit?.destination||!entryNpc||!insideNpc)throw Error('Invalid dungeon definition');
 // The original instance predates the versioned key format.
 const legacy=zone.tomb===true;
 const id=legacy?zone.id:'dungeon-'+minLevel+'-'+stages.length+'-'+slug;
 if(id.length>48||(!legacy&&ZONES[id])||dungeons.has(entryNpc)||dungeons.has(insideNpc)||insideNpc===entryNpc)throw Error('Duplicate or invalid dungeon key');
 const d={xp:3,battleLoot:()=>[],...def,id,total:stages.length};
 const chests=zone.chests||[];
 if(chests.length&&(typeof d.chestLoot!=='function'||new Set(chests.map(c=>c.id)).size!==chests.length||
    chests.some(c=>!/^[a-zA-Z0-9_-]{1,64}$/.test(c.id)||!Number.isInteger(c.stage)||c.stage<0||c.stage>d.total||
      ![c.x,c.y].every(n=>Number.isFinite(n)&&n>=0&&n<=200))))throw Error('Invalid dungeon chests');
 const base={obstacles:[],props:[],resources:[],chests:[],portals:[],...zone,id,minLevel,dungeon:d,maxLevel:root.RemnantRules.MAX_LEVEL,levelLabel:'Lv.'+minLevel+'+'};
 if(!base.npcs.some(n=>n.id===insideNpc)||!base.spawn||!base.name)throw Error('Missing dungeon spawn, name or guide');
 function generate(seed){
  const random=seeded(seed||60530);
  const encounters=stages.map((stage,i)=>{
   const types=def.generateFoes?def.generateFoes(seed,i):typeof stage.foes==='function'?stage.foes(random):stage.foes;
   if(!types?.length||types.length>7||types.some(t=>!FOES[t]))throw Error('Invalid foes for '+id);
   const {foes,...details}=stage;
   return {...details,id:legacy?(i===stages.length-1?TOMB_BOSS_ID:'tomb-pack-'+(i+1)):id+'-'+i,tombStage:i,members:types.map(t=>member(t,minLevel)),reward:0,icon:stage.icon||'⚔'};
  });
  return {...base,encounters};
 }
 if(legacy){
  zoneGenerators[id]=generate;
  ZONES[id]=Object.assign(base,generate(0));
 }else registerZone(base,{generate,levels:[minLevel,base.maxLevel],region:def.region});
 if(!def.retired)for(const npc of [entryNpc,insideNpc])dungeons.set(npc,d);
 return base;
}
// A map marker represents the first creature drawn, including in mixed packs.
function mapFoeName(type){return FOES[type].mapName||FOES[type].name;}
function isMapBoss(type){return ['boss','miniboss'].includes(FOES[type].rank);}
function encounterLabel(group){
 const {type,level}=group.members[0];
 return {text:`${mapFoeName(type)} - Lv.${level}`,boss:isMapBoss(type)||!!group.miniboss};
}
function encounterForLevel(zone,group,level){
 if(!zone.dungeon)return group;
 if(zone.tower)return root.RemnantTower.pack(group,zone.seed||0,zone.tombLevel||level,1);
 const members=group.members.map(m=>({...m,level:root.RemnantRules.clampLevel(zone.tombLevel||level)}));
 return {...group,members,reward:Math.round(zone.dungeon.xp*members.reduce((total,m)=>total+enemyXP(m),0))};
}

const arragonaNPCs=[
 {...ARENA_ENVOY,id:'arena-envoy-arragona',x:50.5,y:17.1},
 {...SIGNATURE_ENVOY,id:'signature-envoy-arragona',x:47.1,y:13.9},
 {id:'yonnes',name:'Trưởng làng Yonnes',x:47.5,y:25.5,icon:'⌖',color:'#beaa77',quote:'Con đường theo bờ kênh dẫn ra ruộng. Cứ theo mùi khói bếp là tìm được đường về làng.'},
 COACHES['coach-arragona'],
 {id:'mustafa',name:'Thợ rèn Mustafa',x:64,y:16.8,icon:'⚒',color:'#be8960',quote:'Sắt từ ruộng lên còn lẫn đất. Qua lửa và búa, nó mới đáng để mang theo.'},
 {id:'orton',name:'Đầu bếp Orton',x:55,y:24.5,icon:'♨',color:'#c9b585',quote:'Bếp còn đỏ lửa thì làng còn ấm. Mang nguyên liệu lại đây, ta sẽ chỉ ngươi vài món cho chuyến đi.'},
 {id:'tommo',name:'Thần y Tommo',x:37,y:20.5,icon:'✚',color:'#abc59b',quote:'Ta vừa phơi xong mẻ thảo dược mới. Ngươi cần thuốc cho chuyến đi chứ?'},
 {id:'petersen',name:'Dân quân Petersen',x:49,y:16.5,icon:'⚑',color:'#7eb39d',quote:'Sân này đủ rộng để luyện tập. Ta có thể hướng dẫn người đồng hành của ngươi.'},
 {id:'hannah',name:'Hannah',x:55,y:12.4,icon:'❧',color:'#b2bf87',quote:'Rau sáng nay ngọt lắm. Tối nay tôi sẽ mang một rổ ra bếp chung.'},
 {id:'kit',name:'Kit',x:59,y:27.5,icon:'✦',color:'#8dbca6',quote:'Cậu thấy chú chó của tớ không? Nó cứ tưởng cái đuôi là thứ để đuổi bắt!'},
 {id:'regan',name:'Chăn cừu Regan',x:56,y:32,icon:'♧',color:'#c6ad83',quote:'Con cừu đen giỏi trốn nhất. Chỉ cần lắc xô cám là nó tự chạy về.'}
];
const arragonaCanal=Array.from({length:47},(_,y)=>({x:26+Math.sin(y*.16)*1.65,y}));
const arragonaBridges=[{x:arragonaCanal[14].x,y:14},{x:arragonaCanal[33].x,y:33}];
const arragonaFields=[
 {x:3,y:4,w:17,h:7,crop:'wheat',fieldArt:0},{x:5,y:19,w:15,h:9,crop:'wheat',fieldArt:1},
 {x:3,y:35,w:17,h:7,crop:'greens',fieldArt:2},{x:52,y:4,w:9,h:6,crop:'greens',fieldArt:3},
 {x:70,y:5,w:7,h:10,crop:'greens',fieldArt:4}
];
const arragonaPens=[{x:38,y:34,w:9,h:8,shear:-.15},{x:52,y:34,w:9,h:8,shear:-.15}];
const arragonaBuildings=[
 [7,13,6,3.1,0],[12,29,6,3.3,0],[34,7,6,3.3,0],[44,9,6,3.3,0],
 [34,15,6,3.7,2],[60,10,8,4.5,1],[64,27.5,8,4.4,3],[68,38,6,3.6,0]
].map(([x,y,w,h,artIndex])=>({x,y,w,h,type:'arragonaBuilding',artIndex}));
const arragonaFences=arragonaPens.flatMap(({x,y,w,h,shear})=>[
 [[x,y],[x+3,y]],[[x+5,y],[x+w,y]],[[x+shear*h,y+h],[x+w+shear*h,y+h]],
 [[x,y],[x+shear*h,y+h]],[[x+w,y],[x+w+shear*h,y+h]]
].map(([a,b])=>({x:Math.min(a[0],b[0]),y:Math.min(a[1],b[1]),w:Math.max(.18,Math.abs(b[0]-a[0])),h:Math.max(.18,Math.abs(b[1]-a[1])),start:{x:a[0],y:a[1]},end:{x:b[0],y:b[1]},type:'arragonaFence'})));
const arragonaCenter={x:50.8,y:23.3};
const arragonaTables=[[-3,-.7],[2.9,-.55],[-1.7,2.1],[2.6,1.8]].map(([x,y])=>({
 x:arragonaCenter.x+x,y:arragonaCenter.y+y,r:.44,type:'arragonaTable'
}));
const arragonaProps=[
 ...[
  [40.0,38.4,'cow',0,1.42,1],[43.2,39.5,'cow',1,1.47,-1],[45.3,37.8,'cow',2,1.39,1],[40.2,41,'cow',3,1.43,-1],
  [54.2,38.3,'goat',0,.92,1],[57,40.4,'goat',1,.88,-1],[59.3,38.4,'goat',2,.94,1],[54.1,40.8,'goat',3,.90,-1]
 ].map(([x,y,animal,coat,height,facing],i)=>({id:'arragona-'+animal+'-'+coat,x,y,animal,coat,height,facing,phase:i*723,tempo:1+i%3*.08,type:'arragonaLivestock'})),
 {x:42,y:36.4,type:'arragonaFarmProp',artIndex:0,size:4.6},{x:56.5,y:36.3,type:'arragonaFarmProp',artIndex:1,size:3.9},
 {x:11.5,y:38.5,type:'arragonaFarmProp',artIndex:4,height:1.8},
 {x:42,y:34,type:'arragonaFarmProp',artIndex:5,size:1.85},{x:56,y:34,type:'arragonaFarmProp',artIndex:5,size:1.85},
 {x:45.5,y:36.5,type:'arragonaFarmProp',artIndex:6,size:1.25},{x:59.5,y:36.1,type:'arragonaFarmProp',artIndex:6,size:1.05},
 {x:39.3,y:36.5,type:'arragonaFarmProp',artIndex:7,size:.9},{x:53.3,y:36.5,type:'arragonaFarmProp',artIndex:7,size:.7},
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
function walkable(zone,p){const {width,height}=dimensions(zone);if(!Number.isFinite(p.x)||!Number.isFinite(p.y)||p.x<.5||p.x>width-.5||p.y<.5||p.y>height-.5)return false;if(zone.dungeon?.passable&&!zone.dungeon.passable(zone,p))return false;if(zone.floorTest&&!zone.floorTest(p))return false;if(zone.floorAreas&&!zone.floorAreas.some(a=>p.x>=a.x&&p.x<=a.x+a.w&&p.y>=a.y&&p.y<=a.y+a.h))return false;if(zone.tomb){const {x,halfWidth}=tombCrossSection(p.y);return p.y>=1&&p.y>= (zone.tombGate||0)&&Math.abs(p.x-x)<=halfWidth-.28;}return !nearbyObstacles(zone,p).some(o=>(o.type==='arragonaFence'||o.type==='valleyFence')&&o.end?segmentDistance(p,o.start||o,o.end)<.25:o.ellipse?((p.x-o.x-o.w/2)/(o.w/2+.28))**2+((p.y-o.y-o.h/2)/(o.h/2+.28))**2<1:o.r?Math.hypot(p.x-o.x,p.y-o.y)<o.r+.28:p.x>o.x-.28&&p.x<o.x+o.w+.28&&p.y>o.y-.28&&p.y<o.y+o.h+.28);}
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
 const random=seeded(seed||266125),base=ZONES.mawles,n=(a,b)=>a+Math.floor(random()*(b-a+1)),zone={...base,npcs:base.npcs.map(p=>({...p})),spawn:{...base.spawn},encounters:[],resources:[],obstacles:valleyObstacles,props:[]},d=dimensions(zone);
 const occupied=[zone.spawn,...zone.npcs,...zone.portals,...MAWLES_QUEST_POINTS,...valleyLamps];
 const place=()=>{for(let i=0;i<2500;i++){const p={x:5+random()*(d.width-10),y:17+random()*(d.height-21)};if(!walkable(zone,p)||!valleySite(p)||occupied.some(o=>Math.hypot(o.x-p.x,o.y-p.y)<3.4))continue;occupied.push(p);return p;}throw Error('Cannot place Mawles encounter');};
 for(let i=0;i<BASE_ENCOUNTER_COUNTS.mawles;i++){
  const type=i<4?'flowerchomper':i<7?'silverlion':'monkey',f=FOES[type],level=i===0?26:i===9?32:n(f.minLevel,f.maxLevel),count=type==='monkey'?2:n(2,3),members=Array.from({length:count},()=>member(type,level));
  if(i===6)members.splice(0,members.length,member('silverlion',30),member('silverlion',30),member('monkey',30));
  zone.encounters.push({...encounter(['mawles-pack-'+i,['Cánh sen biến dị','Bạch sư bên đồng hoa','Hầu gia trên triền núi'][type==='flowerchomper'?0:type==='silverlion'?1:2],0,0,members]),...place()});
 }
 // Thô Mộc retains the old wood IDs in saved visits.
 const resourceIds={sandal:'wood',wood:'common-wood'};
 for(const [type,range]of Object.entries(RESOURCE_COUNTS.mawles))for(let i=0,count=n(...range);i<count;i++)zone.resources.push({id:`mawles-${resourceIds[type]||type}-${i}`,type,name:RESOURCES[type].name,icon:RESOURCES[type].icon,...place()});
 return zone;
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

// Preserve random draws for saved seeds. encounter() limits the resulting roster.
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
 const random=seeded(seed||817231),base=ZONES.frontier,n=(a,b)=>a+Math.floor(random()*(b-a+1));
 // ZONES also holds the zero-seed preview. Never inherit its random wreckage.
 const zone={...base,spawn:{...base.spawn},npcs:base.npcs.map(n=>({...n})),encounters:[],resources:[],obstacles:[...frontierCamp,...frontierWall],props:[...frontierProps],fires:[{x:56.9,y:22.2,r:.5}]};
 const occupied=[zone.spawn,...zone.npcs,...base.portals,FRONTIER_GATE,...FRONTIER_QUEST_POINTS,FRONTIER_QUEST_BOSS_POINT];
 function place(spacing,margin=2.6){
  for(let tries=0;tries<1000;tries++){
   const p={x:2.8+random()*(zone.width-5.6),y:2.8+random()*(zone.height-5.6)};
   if(!battlefieldPoint(p,margin))continue;
   if(occupied.some(o=>Math.hypot(o.x-p.x,o.y-p.y)<spacing))continue;
   if(frontierCamp.some(o=>p.x>o.x-1.3&&p.x<o.x+o.w+1.3&&p.y>o.y-2&&p.y<o.y+o.h+1.3))continue;
   occupied.push(p);return p;
  }
  throw Error('Cannot place frontier entity');
 }
 for(const [id,name,type,level]of frontierGroups){
  const count=level<=19?n(1,2):type==='leopard'?3:n(2,3),members=Array.from({length:count},()=>member(type,level));
  zone.encounters.push({...encounter(['frontier-'+id,name,0,0,members]),...place(4.2)});
 }
 for(const [type,range]of Object.entries(RESOURCE_COUNTS.frontier))for(let i=0,count=n(...range);i<count;i++)
  zone.resources.push({id:`frontier-${type==='sandal'?'wood':type}-${i}`,type,name:RESOURCES[type].name,icon:RESOURCES[type].icon,...place(2.8)});
 // Cluster wreckage, ash and fires instead of scattering single props across the road.
 for(let i=0;i<45;i++){
  const p=place(3.3,3.4),type=['burntCart','deadTree','rock','deadTree','wagon'][i%5];
  if(type==='burntCart')zone.obstacles.push(outpostBuilding([type,p.x,p.y,3.35,1.4]));
  else zone.obstacles.push({...p,r:type==='wagon'?.94:.48+random()*.27,type});
  zone.props.push({x:p.x-1.3,y:p.y+.42,type:i%3?'rubble':'wheel',size:1.45});
  if(i%5===0)zone.fires.push({x:p.x+1.52,y:p.y+.28,r:.63});
 }
 for(let i=0;i<64;i++){
  const p=place(2,2.65);
  zone.props.push({...p,type:['crater','rubble','wheel','barrels'][i%4],size:i%4?1.15+random()*.78:2.35});
 }
 return installFixedMiniboss(zone);
}
function installFixedMiniboss(zone){const boss=MINIBOSSES[zone.id];if(!boss)return zone;const hadBoss=zone.encounters.some(e=>e.miniboss);zone.encounters=zone.encounters.filter(e=>!e.miniboss);zone.encounters.splice(Math.min(1,zone.encounters.length),!hadBoss&&zone.encounters.length?1:0,{...boss,members:boss.members.map(m=>({...m}))});
 // Reserve an open approach around the exact spawn, including old zero-seed maps.
 zone.obstacles=zone.obstacles.filter(o=>o.r?Math.hypot(o.x-boss.x,o.y-boss.y)>o.r+2.2:Math.hypot(Math.max(o.x-boss.x,0,boss.x-o.x-o.w),Math.max(o.y-boss.y,0,boss.y-o.y-o.h))>2.2);collisionCache.delete(zone);return zone;
}
function minibossRemaining(state,id,now=globalThis.RemnantClock.now()){return Math.max(0,(state.minibossRespawnAt?.[id]||0)-now);}
function encounterAvailable(state,zoneId,encounter,now=globalThis.RemnantClock.now()){const flow=ZONES[zoneId]?.dungeon?.flow;
 if(encounter.miniboss&&MINIBOSSES[zoneId]?.availableAt&&!MINIBOSSES[zoneId].availableAt(now))return false;
 if(flow)return !!state.flow&&flow.ready(state.flow,encounter.tombStage,now+(state.clockOffset||0));
 if(ZONES[zoneId]?.tower&&encounter.tombStage!==(state.towerFloor||0))return false;
 if(ZONES[zoneId]?.dungeon&&encounter.tombStage!==dungeonStage(state))return false;return encounter.miniboss?!!MINIBOSSES[zoneId]&&minibossRemaining(state,zoneId,now)===0:!state.defeated.includes(encounter.id);}
function defeatMiniboss(state,id,now=globalThis.RemnantClock.now()){if(!MINIBOSSES[id]||minibossRemaining(state,id,now)>0)return false;state.minibossRespawnAt||={};state.minibossRespawnAt[id]=now+MINIBOSS_RESPAWN_MS;return true;}
const ROAMING_TYPES={
 irrowa:{wolf:1,bandit:1,archer:1,shaman:3},
 taxorr:Object.fromEntries(['bat','crocodile','lumberjack','darktree'].map(type=>[type,FOES[type].minLevel])),
 bolspock:{bird:12,poisonSoldier:12,darkSorcerer:13},
 frontier:{frontierThief:19,frontierInfantry:20,frontierArcher:19,leopard:22},
 mawles:{flowerchomper:26,silverlion:28,monkey:30}
};

function roamingMembers(type,level,id,random){
 const [min,max]=id==='bolspock'?[1,3]:level<=19?[1,2]:[2,3];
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
 const reserved=[zone.spawn,...zone.npcs,...zone.portals,...(id==='frontier'?[FRONTIER_GATE,...FRONTIER_QUEST_POINTS,FRONTIER_QUEST_BOSS_POINT]:id==='mawles'?[...MAWLES_QUEST_POINTS,...valleyLamps]:[])];
 const levelCounts=new Map(),typeCounts=new Map(),usedPairs=new Set(),anchors=[id==='frontier'?FRONTIER_GATE:zone.spawn];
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
   if(id==='frontier'&&!battlefieldPoint(p))continue;
   if(id==='mawles'&&(p.y<17||!valleySite(p)))continue;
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
const zoneGenerators={[VALE_ID]:generateBeastVale,bolspock:generateBolspock,frontier:generateFrontier,mawles:generateMawles,
 'mawles-cave':seed=>generateCave('mawles-cave',seed),'mawles-cave-depths':seed=>generateCave('mawles-cave-depths',seed)};
function generateTerrainZone(id,seed){if(!seed||id==='arragona'||ZONES[id]?.fixedTerrain)return ZONES[id];const key=id+':'+seed;if(visits.has(key))return visits.get(key);if(zoneGenerators[id]){const zone=zoneGenerators[id](seed);if(!zone.dungeon)addRoamingEncounters(zone,seed);visits.set(key,zone);if(visits.size>20)visits.delete(visits.keys().next().value);return zone;}const random=seeded(seed),base=ZONES[id],zone={...base,npcs:base.npcs.map(n=>({...n})),encounters:[],resources:[],obstacles:[]};const n=(min,max)=>min+Math.floor(random()*(max-min+1));
 if(id==='solgaard'){zone.obstacles=base.obstacles.map(o=>{if(o.type!=='ruin')return {...o};const moved={...o,x:o.x+(random()-.5)*1.4,y:o.y+(random()-.5)*1.4};return zone.npcs.some(p=>p.x>moved.x-.28&&p.x<moved.x+moved.w+.28&&p.y>moved.y-.28&&p.y<moved.y+moved.h+.28)?{...o}:moved;});zone.spawn=[{x:36,y:34},{x:36,y:6},{x:6,y:20},{x:66,y:20}][n(0,3)];}
 else{zone.spawn={x:4+random()*5,y:32+random()*4};const occupied=[zone.spawn,MINIBOSSES[id],...(base.portals||[])];const place=(near)=>{for(let attempt=0;attempt<300;attempt++){const point=near?{x:near.x+2+random()*3,y:near.y-1-random()*3}:{x:4+random()*64,y:4+random()*32};if(occupied.every(p=>Math.hypot(p.x-point.x,p.y-point.y)>2.3)){occupied.push(point);return point;}}const point={x:10+random()*50,y:5+random()*29};occupied.push(point);return point;};
 const roster=BASE_FOREST_ROSTERS[id],first=roster[0],last=roster.find(g=>g.id===(id==='taxorr'?'taxorr-heart-10':'chief-5'));const middle=roster.filter(g=>g!==first&&g!==last).map(g=>({g,order:random()})).sort((a,b)=>a.order-b.order).slice(0,BASE_ENCOUNTER_COUNTS[id]-2).map(x=>x.g);zone.encounters=[first,...middle,last].map((group,i)=>({...group,...place(i===0?zone.spawn:null),members:group.members.map(m=>({...m}))}));
 for(const [type,[min,max]]of Object.entries(RESOURCE_COUNTS[id]).filter(([key])=>Object.hasOwn(RESOURCES,key)))for(let i=0,count=type==='copper'&&RESOURCE_COUNTS[id].copperChance&&random()>=RESOURCE_COUNTS[id].copperChance?0:n(min,max);i<count;i++)zone.resources.push({id:(id==='taxorr'?'taxorr-':'')+type+'-'+i,type,name:RESOURCES[type].name,icon:RESOURCES[type].icon,...place(i===0?zone.spawn:null)});
 for(let i=0;i<230;i++){const x=1+random()*70,y=1+random()*38;if(occupied.some(p=>Math.hypot(p.x-x,p.y-y)<2.1)||Math.abs(y-(37-x*.4))<1.5)continue;zone.obstacles.push({x,y,r:.45+random()*.35,type:id==='taxorr'?(i%3===0?'deadTrunk':'deadTree'):'tree',variant:i%3});}
 installFixedMiniboss(zone);addRoamingEncounters(zone,seed); }

 visits.set(key,zone);if(visits.size>20)visits.delete(visits.keys().next().value);return zone;
}
const HIGH_LEVEL_PRODUCE=['rice','corn','tomato','lettuce','sugarcane','ginger'];
const PRODUCE_BY_ZONE={irrowa:['potato','carrot','cabbage'],taxorr:['potato','garlic'],bolspock:['carrot','cabbage','garlic'],mawles:['cabbage','potato',...HIGH_LEVEL_PRODUCE],arragona:[...HIGH_LEVEL_PRODUCE],'beast-vale':['carrot','potato','cabbage',...HIGH_LEVEL_PRODUCE]};
const produceZones=new WeakMap();
function produceField(zone){
 const step=zone.id==='east-coast'?.4:1,d=dimensions(zone),nx=Math.ceil(d.width/step)+1,ny=Math.ceil(d.height/step)+1,seen=new Uint8Array(nx*ny),queue=[],points=[];
 const sx=Math.round(zone.spawn.x/step),sy=Math.round(zone.spawn.y/step);
 for(let y=Math.max(1,sy-1);y<=Math.min(ny-2,sy+1);y++)for(let x=Math.max(1,sx-1);x<=Math.min(nx-2,sx+1);x++){const p={x:x*step,y:y*step},i=y*nx+x;if(walkable(zone,p)&&lineClear(zone,zone.spawn,p)){seen[i]=1;queue.push(i);}}
 for(let head=0;head<queue.length;head++){const i=queue[head],x=i%nx,y=Math.floor(i/nx),p={x:x*step,y:y*step};points.push(p);
  for(const [dx,dy]of [[1,0],[-1,0],[0,1],[0,-1]]){const xx=x+dx,yy=y+dy,j=yy*nx+xx;if(xx<1||yy<1||xx>=nx-1||yy>=ny-1||seen[j])continue;const next={x:xx*step,y:yy*step};if(!walkable(zone,next)){seen[j]=1;continue;}if(lineClear(zone,p,next)){seen[j]=1;queue.push(j);}}
 }
 return points;
}
// Target shoreline and farm landmarks, then find the closest reachable free ground.
// Coordinates are in map metres, not projected screen pixels.
const harvestSites={
 'east-coast':{kelp:[[75,30],[76,35],[68,48]],shrimp:[[64,43],[68,37],[61,48]],fish:[[25,39],[54,41],[67,40]]},
 mawles:{lotus:[[11,19],[22,17],[34,12]],fish:[[17,19],[29,15],[34,9]]},
 arragona:{milk:[[53,32],[59,32],[49,36]],lotus:[[28,8],[25,20],[27,35]]},
 bolspock:{fish:[[12,16],[32,22],[44,13]]}
};
function generateZone(id,seed){
 const terrain=generateTerrainZone(id,seed),extra=root.RemnantKitchen.gather[id];
 const types=extra?[...new Set([...(PRODUCE_BY_ZONE[id]||[]),...extra])]:PRODUCE_BY_ZONE[id];
 if(!types)return terrain;if(produceZones.has(terrain))return produceZones.get(terrain);
 const zone={...terrain,resources:[...terrain.resources]},random=seeded((seed||1)^Array.from(id).reduce((n,c)=>n*31+c.charCodeAt(0),719));
 const occupied=[zone.spawn,...zone.resources,...zone.encounters,...zone.npcs,...(zone.portals||[]),...(zone.fires||[])],field=produceField(zone);
 const quests=root.RemnantQuests;
 if(extra&&quests){
  const entries=Object.fromEntries(Object.values(quests.DEFINITIONS).filter(d=>d.zoneId===id&&d.kind==='interact').map(d=>[d.id,{status:'active',progress:{}}]));
  occupied.push(...quests.worldPoints({quests:{entries}},id));
 }
 for(const type of types)for(let i=0;i<3;i++){
  const site=harvestSites[id]?.[type]?.[i],gap=extra?.includes(type)?2.5:1.8;
  const free=p=>!occupied.some(q=>Math.hypot(q.x-p.x,q.y-p.y)<(q.miniboss?5.1:gap));
  let point;
  if(site){
   let best=Infinity;
   for(const p of field){
    const d=(p.x-site[0])**2+(p.y-site[1])**2;
    if(d<best&&free(p)){best=d;point=p;}
   }
  }else for(let attempt=0;attempt<180;attempt++){
   const anchor=field[Math.floor(random()*field.length)];if(!anchor)break;
   const p={x:anchor.x+(random()-.5)*.5,y:anchor.y+(random()-.5)*.5};
   if(walkable(zone,p)&&free(p)&&lineClear(zone,anchor,p)){point=p;break;}
  }
  if(!point)continue;
  zone.resources.push({id:`produce-${type}-${i}`,type,...RESOURCES[type],name:RESOURCES[type].nodeName||RESOURCES[type].name,yieldName:RESOURCES[type].name,...point});occupied.push(point);
 }
 produceZones.set(terrain,zone);return zone;
}
const getZone=(state,id=state.zoneId)=>generateZone(id,state.seeds?.[id]||0);
function visitZone(state){
 const base=getZone(state),zone={...base,encounters:[...base.encounters]};
 return zone.dungeon?dungeonVisit(zone,state):zone;
}
function regenerate(state,id,random=Math.random){let seed=1+Math.floor(random()*4294967294);if(seed===state.seeds[id])seed=(seed%4294967294)+1;state.seeds[id]=seed;const zone=getZone(state,id);state.positions[id]={...zone.spawn};state.collected=[];state.defeated=[];return zone;}
function normalize(value={}){const state={version:3,zoneId:ZONES[value.zoneId]?value.zoneId:'solgaard',...(ZONES[value.zoneId]?.dungeon&&Number.isInteger(value.tombLevel)&&value.tombLevel>=1&&value.tombLevel<=root.RemnantRules.MAX_LEVEL?{tombLevel:value.tombLevel}:{}),seeds:{},positions:{},materials:{},collected:[],defeated:[],minibossRespawnAt:{}};for(const id of Object.keys(MINIBOSSES)){const at=Number(value.minibossRespawnAt?.[id]);if(Number.isFinite(at)&&at>0&&at<=8.64e15)state.minibossRespawnAt[id]=Math.floor(at);}for(const id of Object.keys(ZONES)){state.seeds[id]=Math.max(0,Math.floor(Number(value.seeds?.[id])||0))>>>0;const z=getZone(state,id),p=value.positions?.[id];state.positions[id]=p&&walkable(z,p)?{x:p.x,y:p.y}:{...z.spawn};}for(const key of Object.keys(MATERIALS))if(Object.hasOwn(RESOURCES,key)||Object.hasOwn(value.materials||{},key))state.materials[key]=Math.max(0,Math.min(1e9,Math.floor(Number(value.materials?.[key])||0)));const forest=getZone(state);state.collected=[...new Set((Array.isArray(value.collected)?value.collected:[]).filter(id=>[...forest.resources,...(forest.chests||[])].some(r=>r.id===id)))];state.defeated=[...new Set((Array.isArray(value.defeated)?value.defeated:[]).filter(id=>forest.encounters.some(e=>e.id===id&&!e.miniboss)))];if(forest.tower)state.towerFloor=Math.max(0,Math.min(3,state.defeated.length,Math.trunc(value.towerFloor)||0));
 if(forest.dungeon?.flow){
 const ids=forest.encounters.map(e=>e.id),s=value.flow||{},valid=i=>Number.isInteger(i)&&i>=0&&i<ids.length;
 const won=ids.map((id,i)=>state.defeated.includes(id)?i:-1).filter(valid);
 state.flow={won,paid:[...new Set([...won,...(Array.isArray(s.paid)?s.paid.filter(valid):[])])],w:!!s.w,e:!!s.e,first:['w','e'].includes(s.first)?s.first:null,deadline:Number(s.deadline)||0,opens:Number(s.opens)||0,done:!!s.done};
 }
 if(forest.dungeon){const visit=dungeonVisit(forest,state);if(!walkable(visit,state.positions[forest.id]))state.positions[forest.id]={...visit.spawn};}return state;}
function collect(state,id,random=Math.random){
 const item=getZone(state).resources.find(r=>r.id===id);if(!item||!RESOURCES[item.type]||state.collected.includes(id))return null;
 const roll=()=>Math.max(0,Math.min(.999999,Number(random())||0)),plant=HARVEST_PLANTS.includes(item.type),amount=1+Math.floor(roll()*(plant?2:3));
 const extras=[];
 if(item.type==='lemon'&&roll()<.1)extras.push({type:'lemon-leaf',amount:1,name:MATERIALS['lemon-leaf'].name});
 const ore=['stone','copper',MOON.families.stone].includes(item.type);
 const timber=['wood','sandal',MOON.families.wood].includes(item.type);
 for(const type of ore?['mineral-salt','pepper']:timber?['energy-herb']:[]){
  if(roll()<.25)extras.push({type,amount:1+Math.floor(roll()*2),name:MATERIALS[type].name});
 }
 state.collected.push(id);state.materials[item.type]=Math.min(1e9,(state.materials[item.type]||0)+amount);
 for(const bonus of extras)state.materials[bonus.type]=Math.min(1e9,(state.materials[bonus.type]||0)+bonus.amount);
 return {type:item.type,amount,name:item.yieldName||item.name,extras};
}
for(const [id,generate] of Object.entries(zoneGenerators))Object.assign(ZONES[id],generate(0));
for(const id of ['irrowa','taxorr'])installFixedMiniboss(ZONES[id]);
const BASE_FOREST_ROSTERS=Object.fromEntries(['irrowa','taxorr'].map(id=>[id,ZONES[id].encounters.filter(e=>!e.miniboss)]));
for(const id of Object.keys(ROAMING_TYPES))addRoamingEncounters(ZONES[id],0);
// Register later regions without changing old seeded visits or saved entity identities.
// Keep the nave and the stair below the north wall clear of the priest.
const solCity=ZONES.solgaard;
for(const x of [21.25,30.95]){
 solCity.obstacles.push({type:'tree',x,y:13.7,variant:1,height:4.65,r:.5},{type:'tree',x,y:10.3,variant:1,height:4,r:.46});
}
solCity.props=[
 [24.2,14.1],[28,14.1],[24.2,18],[28,18],
 [7.6,18.2],[16.9,18.2],[33.6,18.2],[38.3,18.2],[46.5,18.2],[53.4,18.2],[65,18.2],
 [16.9,23.4],[24.2,23.4],[33.6,23.4],[38.3,23.4],[46.5,23.4],[53.4,23.4],[65,23.4],
 [33.6,8],[38.3,8],[33.6,31],[38.3,31],[9,32.3],[28.7,32.3]
].map(([x,y])=>({x,y,type:'antiqueLamp'}));
const chapel=solCity.obstacles.find(o=>o.type==='ruin'&&o.x===21&&o.y===9);
Object.assign(chapel,{type:'chapel',x:22.8,y:7.1,w:6.6,h:6.45});
solCity.obstacles=solCity.obstacles.filter(o=>!(o.type==='ruin'&&o.x===25&&o.y===5));
for(const [x,y,w] of [[15,4.2,4.5],[43,35.3,5],[62,4.4,4]])solCity.obstacles.push({type:'rubble',x,y,w,h:1});
collisionCache.delete(solCity);
// Permanent sites use backdrop pixel coordinates. Keep indices stable for saved visits.
function fixedResources(zoneId,sx,sy,sites){
 const nodes=[],counts={};
 for(const [type,points] of Object.entries(sites)){
  counts[type]=[points.length,points.length];
  points.forEach(([x,y],i)=>nodes.push({...(RESOURCES[type]||MOON.items[type]),id:zoneId+'-'+type+'-'+i,type,x:x/sx,y:y/sy}));
 }
 return {nodes,counts};
}
function registerZone(zone,{generate,levels,boss,resources,produce,region='solgaard'}={}){
 if(!zone.dungeon&&zone.minLevel===MOON.minLevel)unlockMoonMaterials();
 ZONES[zone.id]=zone;if(levels)ZONE_LEVELS[zone.id]=levels;if(boss)MINIBOSSES[zone.id]=boss;
 if(resources)RESOURCE_COUNTS[zone.id]=resources;if(produce)PRODUCE_BY_ZONE[zone.id]=produce;
 PORTALS[zone.id]=zone.portals||[];if(!REGIONS[region].zones.includes(zone.id))REGIONS[region].zones.push(zone.id);
 if(generate){zoneGenerators[zone.id]=generate;Object.assign(zone,generate(0));}return zone;
}
// Keep existing rooms playable. Only the four-battle route is offered by Isaac.
ZONE_LEVELS[OLD_TOMB]=ZONE_LEVELS[TOMB_ID];
for(const retired of [true,false]){
 const zone=retired?{...ZONES[TOMB_ID],id:OLD_TOMB,subtitle:'Phụ bản · Phiên cũ'}:
  {...ZONES[TOMB_ID],chests:TOMB_CHESTS.map(c=>({...c,stage:TOMB_GATES.filter(y=>y>c.y).length}))};
 registerDungeon({
 slug:'lake-tomb',zone,retired,minLevel:TOMB_BASE_LEVEL,entryNpc:ISAAC.id,insideNpc:'isaac-tomb',
 exit:TOMB_EXIT,shop:ISAAC.id,xp:3,decorate:tombVisit,boss:TOMB_BOSS,bossArena:'tomb-sanctum',
 stages:[
  ...(retired?[56,48,40,32,24,16]:[56,40,24]).map((y,i)=>({name:'Chốt Cổ Mộ '+(i+1),...tombPoint(y),
   foes:random=>Array.from({length:3},()=>TOMB_FOES[Math.floor(random()*TOMB_FOES.length)])})),
  {name:FOES[TOMB_BOSS].name,...tombPoint(4.5),foes:[TOMB_BOSS],icon:'♛'}
 ],
 battleLoot:(level,boss,pack,random)=>root.RemnantEconomy.tombBattleLoot(level,boss,random),
 chestLoot:(...args)=>root.RemnantEconomy.tombChestLoot(...args)
});
}
root.RemnantWorld={BOSS_SCALE:1.375,paintedTerrain,mapFoeName,isMapBoss,encounterLabel,MOON,TOMB_FOES,ROAMING_TYPES,bolspockGroups,chestReward,fixedResources,registerDungeon,dungeonStage,dungeonForNPC:id=>dungeons.get(id),invalidateCollision:zone=>collisionCache.delete(zone),registerZone,VALE_ID,VALE_MINIBOSS,TOMB_ID,TOMB_BOSS,TOMB_TOKEN,NIGHTMOON_TOKEN,ISAAC,tombCrossSection,tombStage,encounterForLevel,visitZone,MINIBOSS_RESPAWN_MS,minibossRemaining,encounterAvailable,defeatMiniboss,WIDTH,HEIGHT,STEP,MAWLES_QUEST_POINTS,QUEST_POINTS_BY_ZONE,MAWLES_CAVE,ZONE_LEVELS,ENCOUNTER_COUNTS,RESOURCE_COUNTS,NPC_QUOTES,FRONTIER_NPCS,FRONTIER_QUEST_POINTS,FRONTIER_QUEST_BOSS_POINT,FRONTIER_GATE,frontierBoundary,REGIONS,HARVEST_PLANTS,PRODUCE_BY_ZONE,COOKING_MATERIALS,COACHES,coachArrival,PORTALS,portalArrival,RESOURCES,MATERIALS,MATERIAL_FAMILIES,FOES,ZONES,MINIBOSS,TAXORR_MINIBOSS,MINIBOSSES,BOLSPOCK_MINIBOSS,FRONTIER_MINIBOSS,dimensions,zoneAccess,enemyStats,enemyXP,walkable,lineClear,pathTo,approach,normalize,collect,getZone,generateZone,regenerate};
})(globalThis);
