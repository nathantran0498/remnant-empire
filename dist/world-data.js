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
 arragona:[{id:'portal-arragona-mawles',x:75.6,y:24.4,destination:'mawles',arrivalPortalId:'portal-mawles-arragona',name:'Lối về Thung lũng Mawles',color:'#c8e8a1'},
  {id:'portal-arragona-vale',x:3.3,y:35.6,destination:VALE_ID,arrivalPortalId:'portal-vale-arragona',name:'Lối tới Bách Thú Cốc',color:'#9de2a8'}],
 [VALE_ID]:[{id:'portal-vale-arragona',x:77.5,y:34.6,destination:'arragona',arrivalPortalId:'portal-arragona-vale',name:'Lối về Làng Arragona',color:'#f2d997'}],
 'mawles-cave':[{id:'portal-cave-mawles',destination:'mawles',arrivalPortalId:'portal-mawles-cave',name:'Lối về Thung lũng Mawles',color:'#d8e2b4'},
  {id:'portal-cave-depths',destination:'mawles-cave-depths',arrivalPortalId:'portal-depths-cave',name:'Lối lên Thủy Động Mawles tầng 2',color:'#c3adf6'}],
 'mawles-cave-depths':[{id:'portal-depths-cave',destination:'mawles-cave',arrivalPortalId:'portal-cave-depths',name:'Lối về Thủy Động Mawles tầng 1',color:'#90e6df'}],
 frontier:[{id:'portal-frontier-bolspock',x:8,y:45,destination:'bolspock',arrivalPortalId:'portal-bolspock-frontier',name:'Cổng về Hậu tuyến Bolspock',color:'#efb285'}]
};
const COACHES={
 'coach-solgaard':{id:'coach-solgaard',name:'Xa Phu Thành Solgaard',zoneId:'solgaard',x:46.3,y:14.4,coach:true,icon:'⌖',color:'#b99c6d'},
 'coach-frontier':{id:'coach-frontier',name:'Xa Phu Biên giới',zoneId:'frontier',x:28.7,y:37.3,coach:true,icon:'⌖',color:'#a68777'},
 'coach-arragona':{id:'coach-arragona',name:'Xa phu Làng Arragona',zoneId:'arragona',x:63.7,y:28.2,coach:true,icon:'⌖',color:'#bb9f72'}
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
 crocodile:{minLevel:7,maxLevel:9,critChance:6.5,name:'Cá sấu nhiễm bệnh',icon:'◆',role:'Cận chiến · Độc bệnh',kind:'crocodile',species:'crocodile',health:44,growth:8.8,strength:13,powerGrowth:2.5,range:1.5,move:5,armor:13,armorGrowth:1.3,magicResist:7,resistGrowth:.9,accuracy:19,evasion:6,agility:7,energy:8,regen:1.9,type:'physical'},
 lumberjack:{minLevel:6,maxLevel:8,name:'Lâm tặc',icon:'⚒',role:'Cận chiến · Rìu chiến',kind:'lumberjack',health:40,growth:8,strength:12,powerGrowth:2.35,range:1.5,move:5.5,armor:10,armorGrowth:1.15,magicResist:7,resistGrowth:.9,accuracy:22,evasion:8,agility:10,energy:7,regen:1.8,type:'physical'},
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
 ['taxorr-crocs-6','Hàm răng dưới cỏ',25,31,[member('crocodile',7),member('bat',6)]],
 ['taxorr-loggers-7','Rìu giữa rừng chết',18,22,[member('lumberjack',6),member('lumberjack',6)]],
 ['taxorr-roots-7','Rễ đen thức giấc',39,30,[member('darktree',9),member('bat',7)]],
 ['taxorr-wings-8','Bầy dơi khát máu',12,12,[member('bat',8),member('bat',8),member('bat',8)]],
 ['taxorr-fang-8','Đầm nước nhiễm bệnh',34,17,[member('crocodile',8),member('crocodile',8)]],
 ['taxorr-axes-9','Lâm tặc Taxorr',47,24,[member('lumberjack',7),member('darktree',9),member('bat',9)]],
 ['taxorr-grove-9','Lùm cây hắc ám',49,11,[member('darktree',9),member('crocodile',8)]],
 ['taxorr-heart-10','Trái tim đầm lầy',62,9,[member('darktree',11),member('lumberjack',8),member('darktree',10)]],
 ['taxorr-crocs-10','Bầy cá sấu bệnh',61,32,[member('crocodile',9)]]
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
const ZONES={solgaard:{id:'solgaard',name:'Thành Solgaard',subtitle:'Thành cổ đổ nát',levelLabel:'Khu an toàn · Không có quái',spawn:{x:36,y:31},npcs,encounters:[],resources:[],obstacles:city,color:'#8e9275'},irrowa:{id:'irrowa',name:'Rừng Irrawa',subtitle:'Dưới những tán cây già',spawn:{x:8,y:34},npcs:[],encounters:groups,resources,obstacles:[],color:'#64895c'},taxorr:{id:'taxorr',name:'Đầm lầy Taxorr',subtitle:'Rễ chết và dấu tích ô nhiễm',spawn:{x:8,y:34},npcs:[],encounters:taxorrGroups,resources:taxorrResources,obstacles:[],color:'#415c47'},bolspock:{id:'bolspock',name:'Hậu tuyến Bolspock',subtitle:'Tro tàn và chiến hỏa',width:65,height:35,spawn:bolspockSpawn,npcs:[ivan],encounters:bolspockGroups,resources:[],obstacles:[ivanRock],fires:[],color:'#484b46'}};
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

// A baked foreground cannot be redrawn independently. Composite just the
// covered pixels of the actor, then exclude this mask from subsequent passes.
// Existing clips remain active, so overlapping roofs never double the alpha.
function clipForeground(g,width,height,outline,paintBehind){
 if(paintBehind){
  g.save();g.beginPath();outline();g.clip('evenodd');
  g.globalAlpha*=.68;
  paintBehind();
  g.restore();
 }
 g.beginPath();g.rect(0,0,width,height);outline();g.clip('evenodd');
}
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
 function clipActor(g,p,paintBehind){
  const x=p.x*sx,y=p.y*sy;
  for(const {base,v,top,left,right} of fronts){
   if(x<left-32||x>right+32||y>=base||y<top)continue;
   clipForeground(g,width,height,()=>{
    g.moveTo(v[0]/sx,v[1]/sy);
    for(let i=2;i<v.length;i+=2)g.lineTo(v[i]/sx,v[i+1]/sy);
    g.closePath();
   },paintBehind);
  }
 }
 // Visit every mask cell traversed by a segment. Metre-based sampling alone
 // can miss a one-pixel corner and disagree with a real animation frame.
 function floorLine(a,b){
  if(!floorTest(a)||!floorTest(b))return false;
  const ax=a.x*sx,ay=a.y*sy,bx=b.x*sx,by=b.y*sy;
  let x=Math.round(ax),y=Math.round(ay);
  const endX=Math.round(bx),endY=Math.round(by),dx=Math.sign(bx-ax),dy=Math.sign(by-ay);
  const w=Math.abs(bx-ax),h=Math.abs(by-ay);
  let tx=(.5+dx*(x-ax))*h,ty=(.5+dy*(y-ay))*w;
  while(x!==endX||y!==endY){
   if(x===endX||y!==endY&&ty<tx){y+=dy;ty+=w;}
   else{x+=dx;tx+=h;}
   if(mask[y*pixelsX+x]!==1)return false;
  }
  return true;
 }
 return {floorTest,floorLine,clipActor};
}

// Trace each hunting ground in its own map coordinates.
// Trace feet, not crowns. Each front begins with the depth at which an actor
// passes in front of it. Anchors for fights and gathering also avoid overhangs.
function wildTerrain(key,border,solids,fronts,width=WIDTH,height=HEIGHT){
 const terrain=paintedTerrain(width,height,1672,941,polygon=>{
  polygon(1,...border);
  for(const shape of solids)polygon(0,...shape);
 },fronts);
 const overhangs=fronts.map(([base,...v])=>{
  const xs=v.filter((_,i)=>!(i%2)),ys=v.filter((_,i)=>i%2);
  return {left:Math.min(...xs)-12,right:Math.max(...xs)+12,top:Math.min(...ys)-6,base};
 });
 function wildSite(p){
  const x=p.x*1672/width,y=p.y*941/height;
  if(key==='taxorr'&&Math.abs(x-822)<85&&Math.abs(y-470)<47)return false;
  if(overhangs.some(o=>x>o.left&&x<o.right&&y>o.top&&y<o.base))return false;
  for(const dx of [-.55,.55])for(const dy of [-.55,.55])
   if(!terrain.floorTest({x:p.x+dx,y:p.y+dy}))return false;
  return terrain.floorTest(p);
 }
 return {width,height,backdropKey:'world-'+key,...terrain,wildSite,
  ambientMotion:(...args)=>root.RemnantWorldArt?.wildWater(key,width,height,...args)};
}
Object.assign(ZONES.irrowa,wildTerrain('irrawa',[
 // Pool, north forest, pass to Bolspock, Vargan's den, southern tree line.
 15,766,113,731,101,664,179,614,161,569,242,525,260,455,221,395,80,405,
 66,383,182,356,245,351,303,350,343,312,410,311,458,276,475,236,456,204,
 475,174,532,155,610,157,670,123,751,108,787,91,912,98,1004,70,1088,100,
 1110,118,975,108,964,157,1010,188,1124,192,1186,169,1207,217,1284,224,
 1347,211,1366,198,1446,171,1528,184,1571,183,1617,199,1659,193,1659,244,1610,269,
 1582,323,1515,343,1453,397,1438,462,1446,538,1358,566,1312,615,1297,654,
 1390,676,1448,684,1514,669,1501,721,1564,756,1522,808,1465,846,1350,862,
 1285,846,1226,790,1190,809,1131,771,1062,781,1023,820,874,826,809,858,
 747,841,681,865,584,867,533,817,486,845,401,879,332,853,273,820,
 213,823,164,847,112,847,54,807,15,803
],[
 [176,743,210,718,230,712,275,726,344,724,374,762,324,784,222,788,174,769],
 [395,622,424,605,469,591,512,592,527,615,451,659,393,664],
 [259,399,301,377,337,387,347,411,300,426,262,414],
 [418,446,452,419,495,433,539,441,582,439,617,469,568,497,493,477,426,463],
 [605,703,694,669,733,683,754,721,812,709,870,707,897,738,819,758,740,777,658,739],
 [566,649,601,640,624,667,571,679],
 [707,509,754,481,792,468,824,472,846,496,777,542,725,539],
 [715,328,781,284,854,257,927,288,973,308,924,361,795,366],
 [858,537,890,526,905,549,864,561],
 [979,428,1071,397,1114,406,1099,439,1025,458,985,449],
 [1129,326,1171,293,1203,301,1205,329,1146,356,1127,349],
 [1213,386,1251,356,1295,354,1314,382,1230,400],
 [1392,254,1430,234,1467,240,1477,272,1400,288],
 [1514,270,1548,242,1560,282,1520,294],
 [1561,233,1582,217,1605,234,1590,255,1560,249],
 [905,675,924,661,949,672,937,690,912,690],
 [1127,622,1200,591,1255,602,1294,594,1322,636,1293,669,1200,657]
],[
 [770,180,760,182,743,210,737,207,718,220,716,226,681,251,672,264,680,265,738,282,753,326,735,342,750,327,766,277,774,227,754],
 [643,400,648,404,622,416,619,422,559,450,546,463,552,462,620,481,609,483,582,497,580,507,601,514,596,526,614,453,641],
 [414,264,402,283,386,310,378,337,393,340,409,285,416],
 [474,425,450,443,432,465,422,496,435,524,426,496,404,520,385,530,363,557,315,590,376,616,392,635,424,597,428,569,455,599,469,552,482,499,457],
 [741,608,711,648,706,685,719,675,677,622,648,642,618,695,587,750,611,740,638,803,655,817,679,747,696,710,708,750,743,740,756,657,726],
 [666,570,661,588,646,609,645,617,661,592,673],
 [518,715,519,758,498,758,466,771,460,778,492,788,486,789,444,812,434,826,442,824,494,800,507,769,509,738,527],
 [342,721,328,758,302,779,299,803,268,843,256,811,232,855,194,912,218,948,202,1016,265,981,288,933,298,913,331,797,352,751,339],
 [440,981,433,1013,420,1026,427,1056,410,1064,377,1084,371,1094,381,1094,409,1111,402,1097,429,1064,437,1012,448],
 [344,1133,344,1135,318,1150,315,1153,330,1165,319,1165,302,1174,298,1174,282,1194,276,1201,282,1201,318,1173,327],
 [388,1223,383,1260,359,1285,358,1305,379,1260,382],
 [210,1208,204,1226,179,1243,173,1255,156,1292,150,1313,159,1331,192,1314,203,1240,211],
 [273,1399,271,1414,251,1436,247,1435,216,1452,208,1467,215,1464,257,1454,270],
 [244,1563,241,1570,226,1585,224,1594,234,1592,244],
 [283,1525,280,1529,249,1545,244,1547,275],
 [648,1137,622,1173,591,1194,579,1147,556,1172,499,1215,463,1249,489,1294,465,1304,522,1264,563,1249,607,1283,606,1314,618,1309,643,1252,638,1204,650],
 [644,1312,629,1389,584,1454,550,1431,521,1389,512,1317,474,1388,414,1445,393,1518,332,1591,325,1671,247,1671,630,1596,611,1537,559,1495,593,1452,644],
 [885,818,877,884,817,980,770,1034,788,1094,707,1133,729,1187,813,1224,751,1279,850,1210,892,964,923],
 [916,0,909,32,787,80,837,158,818,251,858,303,913],
 [910,454,890,506,839,540,797,576,836,602,895,545,927]
]));
Object.assign(ZONES.taxorr,wildTerrain('taxorr',[
 // Old aqueduct, willow roots, Krokk's clearing and the flooded ruins.
 13,800,93,735,163,676,205,645,301,639,353,606,384,549,377,504,348,478,
 299,456,222,458,171,476,162,432,122,412,191,373,317,334,437,302,492,271,
 533,242,596,252,662,275,767,270,804,233,776,182,807,130,877,106,
 944,82,1054,139,1135,99,1240,74,1315,14,1432,16,1501,66,1607,120,1655,181,
 1650,274,1586,304,1596,343,1535,386,1481,445,1530,494,1518,528,1453,558,
 1380,611,1261,663,1224,739,1208,833,1154,893,1011,919,933,886,913,833,
 817,832,719,891,599,869,510,831,382,901,328,873,279,823,166,822,142,844,
 93,846,14,825
],[
 [827,190,887,159,937,136,983,157,1022,227,962,246,854,227],
 // Banks stop at the plank edges. Leave the diagonal deck open.
 [649,425,679,386,742,329,811,334,841,372,856,426,790,449,754,476,709,463],
 [750,467,756,456,772,449,772,472,756,477],
 [836,426,855,409,862,439,839,449],
 [778,497,797,484,806,505,794,518],
 [873,456,898,443,905,473,878,479],
 [780,508,833,481,899,457,922,504,1009,544,1113,559,1168,610,1233,682,
  1195,775,1119,821,1039,780,994,722,1009,634,899,612,842,578,788,557],
 [1258,591,1302,557,1347,533,1428,523,1467,552,1491,634,1381,681,1280,646],
 [561,799,670,723,753,716,852,745,947,822,989,924,597,929],
 [813,307,844,278,874,291,920,313,897,337,832,329],
 [1244,498,1289,478,1327,493,1301,525,1261,532],
 [174,836,233,815,292,840,265,872,196,869]
],[
 [326,820,306,830,274,843,286,848,260,866,291,897,278,881,307,908,295,904,327,844,318],
 [512,1261,511,1248,481,1273,489,1284,457,1292,489,1313,471,1300,511],
 [217,839,196,896,150,915,131,934,131,934,107,951,102,959,130,975,126,994,133,985,195,1004,209,1002,225,951,209,901,209],
 [470,751,468,755,435,765,432,771,463],
 [441,842,438,844,407,854,406,857,434],
 [508,784,505,789,473,803,469,805,505,796,514],
 [475,879,463,883,437,894,436,898,469,888,479],
 [809,1002,719,987,652,1001,606,1059,557,1111,555,1152,588,1205,600,1251,657,1240,753,1184,722,1131,794,1122,780,1083,778,1055,739,1013,762],
 [625,1265,594,1304,576,1309,517,1338,506,1346,545,1384,528,1397,531,1406,492,1430,485,1445,536,1466,564,1497,554,1499,592,1440,602,1409,635,1371,607,1329,605],
 [870,578,843,591,795,632,763,605,745,591,699,642,703,675,689,637,653,667,667,678,622,711,680,763,646,739,698,804,720,858,763,935,778,899,810,951,847,935,883,843,849,758,821,704,844,655,805],
 [513,1486,451,1531,393,1572,371,1580,314,1517,288,1554,296,1535,254,1593,303,1638,266,1671,256,1671,547,1593,489,1558,463],
 [902,0,858,68,811,99,836,137,823,165,866,237,832,309,820,312,889,208,917]
]));

// Bolspock: the medical camp and the chapel steps use the same scale as the
// native painting. Keep the supply road and the boss clearing open.
Object.assign(ZONES.bolspock,wildTerrain('bolspock',[
 15,713,80,675,142,649,151,608,136,566,160,493,221,457,242,414,291,377,
 315,320,292,283,333,250,388,206,489,191,535,188,594,155,635,133,711,108,
 844,77,955,112,1020,103,1070,119,1160,137,1225,153,1349,126,1450,134,
 1518,148,1599,173,1660,154,1660,233,1600,266,1574,280,1579,330,1542,361,
 1503,392,1516,430,1585,430,1614,497,1583,564,1607,658,1646,772,
 1564,837,1535,842,1505,859,1456,852,1391,882,1343,840,1263,812,1172,823,
 1096,870,1013,897,920,846,851,875,788,879,719,833,642,858,
 543,857,461,895,337,891,217,917,122,892,64,898,15,855
],[
 // Canvas tent and supplies. Ivan and the two quest crates are on open ground south of it.
 [141,539,192,511,255,498,331,495,363,521,349,558,285,577,231,591,145,571],
 [329,300,370,278,454,254,493,248,548,290,619,312,600,357,487,345,406,353,346,325],
 [581,346,632,300,724,300,767,339,735,372,669,378,629,364],
 [455,593,516,572,569,597,543,620,480,613],
 // Stockade, lookout and the broken central wall.
 [563,140,672,78,842,63,911,85,907,180,835,195,780,169,700,166,621,155],
 [918,176,946,149,987,153,1008,190,958,206,925,193],
 [849,503,891,481,927,465,992,446,1068,441,1124,453,1176,495,1161,537,1054,529,945,549,853,525],
 [1123,512,1186,485,1265,504,1323,547,1253,574,1170,562,1116,539],
 [1068,232,1110,221,1189,214,1214,244,1152,260,1078,247],
 [1230,376,1260,344,1302,345,1360,376,1301,414,1242,393],
 [1311,301,1328,281,1369,298,1357,319,1322,318],
 [1398,446,1431,429,1469,451,1448,470,1413,462],
 [1289,710,1338,681,1380,725,1379,763,1321,751],
 // Two walls flank the walkable stair up to the ruined sanctuary.
 [1328,758,1396,696,1504,647,1607,634,1661,719,1639,830,1511,866,
  1500,808,1551,773,1558,739,1504,734,1442,766,1450,821,1385,822,1312,791],
 [1173,819,1209,786,1247,808,1240,858,1196,855],
 [939,875,963,843,989,862,985,912,935,905],
 [764,878,796,852,826,877,809,908,774,911]
],[
 // Foreground silhouettes, including the two pennants and the wagon awnings.
 [569,151,555,153,526,179,521,179,511,221,489,259,472,268,471,271,438,276,449,307,451,334,464,305,463,276,462,276,471,312,500,330,501,346,516,344,536,356,550,325,556,289,551,250,565,180,574],
 [319,355,315,360,272,383,256,405,258,413,273,441,260,464,236,486,234,501,244,502,291,487,293,478,260,457,273,446,309,397,318],
 [342,456,320,493,292,510,301,512,277,532,272,538,294,545,216,552,233,582,244,577,257,595,276,558,265,548,282,561,307,584,282,582,310,614,290,604,328,567,349],
 [355,612,342,630,323,629,295,668,279,712,282,740,294,756,342,697,347,669,365,631,354],
 [490,884,507,888,489,927,488,932,445,968,426,981,434,973,478,995,474,996,433,1014,428,1024,439,1028,479,994,495,946,507],
 [509,1021,491,1031,457,1057,447,1070,468,1059,430,1098,470,1081,423,1112,455,1139,413,1131,452,1152,398,1165,386,1171,402,1202,420,1187,425,1212,453,1165,438,1152,490,1103,476,1070,504],
 [551,1118,534,1124,515,1140,514,1141,492,1176,495,1190,475,1276,501,1298,534,1314,548,1242,559,1167,544],
 [246,1118,238,1135,215,1157,216,1158,226,1176,218,1165,196,1137,175,1179,199,1179,165,1186,195,1212,171,1189,212,1188,238,1163,242],
 [392,1236,384,1262,360,1242,317,1269,344,1270,296,1280,329,1305,292,1288,343,1302,362,1343,369,1355,390],
 [746,1304,729,1340,709,1327,683,1251,700,1292,677,1338,673,1316,631,1347,643,1362,593,1366,638,1393,619,1363,683,1371,736],
 [743,1364,735,1371,682,1405,641,1426,660,1431,705,1440,605,1459,575,1485,578,1485,624,1522,586,1533,548,1545,505,1561,587,1592,613,1611,672,1642,628,1667,655,1658,740,1570,733,1474,722,1434,750,1424,684,1395,698,1383,746],
 [806,1370,798,1377,731,1390,728,1395,752,1445,766,1445,800,1407,794],
 [822,1512,804,1543,782,1572,762,1582,707,1590,762,1631,737,1649,795,1570,824],
 [850,1190,833,1211,802,1189,758,1158,746,1201,755,1217,777,1218,712,1228,769,1272,737,1236,790,1222,841],
 [901,946,884,967,771,979,756,979,777,1016,790,1003,802,1024,829,973,809,959,890],
 [899,762,878,788,851,769,808,787,829,787,778,804,828,850,785,816,842,804,894]
],65,35));

// Pin live flames to the two wrecks, guard tower and charred forest.
ZONES.bolspock.fires=[[606,380,.63],[1084,562,.69],[741,69,.46],[1206,133,.5],[1121,927,.72],[1650,375,.52]]
 .map(([x,y,r])=>({x:x*65/1672,y:y*35/941,r}));
ZONES.bolspock.lightMotion=(...args)=>root.RemnantWorldArt?.bolspockLights(...args);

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

// Trace the limestone and amethyst grottoes in the same pixel space as the
// paintings. The narrow tips are foreground masks, only the bases stop feet.
function grotto(id,width,height,spawn,exits,trace,fronts){
 const point=(x,y)=>({x:x*width/1672,y:y*height/941});
 exits.forEach(([x,y,landing],i)=>{
  const portal=PORTALS[id][i];
  Object.assign(portal,point(x,y));
  if(landing)portal.landing=point(...landing);
 });
 const deepCave=id==='mawles-cave-depths';
 return {id,width,height,cave:true,deepCave,spawn:point(...spawn),point,
  npcs:[],encounters:[],resources:[],obstacles:[],props:[],backdropKey:'world-'+id,
  ...paintedTerrain(width,height,1672,941,trace,fronts),
  ambientMotion:(...args)=>root.RemnantWorldArt?.grottoMotion(width,height,deepCave,...args)};
}
ZONES['mawles-cave']={
 name:'Thủy Động Mawles tầng 1',subtitle:'Mạch nước lạnh chảy qua những vách đá vôi',color:'#478e8f',
 ...grotto('mawles-cave',54,30,[223,733],[[97,779],[1578,347,[1510,402]]],polygon=>{
  // Opposing banks follow the stream. Only the two planked spans join them.
  polygon(1,40,774,114,760,205,689,153,620,164,564,120,525,114,468,75,427,136,378,188,310,138,258,210,226,250,149,365,179,631,161,652,210,717,224,715,295,675,393,757,457,721,516,651,559,632,608,701,636,692,711,609,776,672,802,664,837,543,862,454,831,358,845,299,792,227,814,189,802,130,830,64,890,24,856);
  polygon(1,915,226,1094,148,1278,121,1380,172,1401,211,1463,219,1386,282,1451,324,1433,381,1524,387,1555,334,1574,312,1606,312,1590,370,1574,399,1619,415,1577,492,1484,548,1548,613,1519,688,1453,765,1304,821,1222,784,1093,867,999,843,944,856,928,791,892,762,932,699,922,629,876,589,901,539,925,510,905,426,848,381,892,312);
  polygon(1,688,250,952,250,952,278,688,278);
  polygon(1,675,651,949,651,949,694,675,694);
  // The near and far posts sit outside the playable deck at each end.
  for(const [x,y] of [[736,242],[898,242],[734,299],[899,299],[718,643],[900,643],[715,712],[903,712]])
   polygon(0,x-11,y-5,x+11,y-5,x+11,y+6,x-11,y+6);
  polygon(0,204,459,261,413,317,391,416,370,511,398,546,456,478,523,406,540,289,508);
  polygon(0,1047,500,1119,433,1234,395,1339,422,1391,503,1336,567,1170,610,1101,577);
 },[
  [488,217,456,268,432,274,396,298,403,310,362,320,380,329,330,342,351,342,473,276,489],
  [540,320,444,353,353,372,348,387,296,393,309,406,258,414,246,430,327,438,301,444,362,460,327,470,372,481,361,498,414,514,391,530,459,456,518,354,506],
  [540,1057,495,1090,472,1108,429,1130,378,1167,354,1185,322,1197,372,1178,508,1125,539],
  [610,1114,505,1136,425,1169,383,1195,361,1211,305,1218,325,1229,262,1238,253,1249,312,1260,292,1269,353,1282,355,1304,419,1325,363,1340,417,1365,456,1351,528,1262,570,1160,582],
  [866,385,856,405,817,418,847,437,812,448,833,461,798,479,853,531,880],
  [835,1430,811,1466,781,1489,744,1498,769,1533,688,1544,688,1553,748,1588,691,1618,668,1591,804],
  [248,726,245,726,225,732,220,740,220,746,224,746,245],
  [248,888,245,888,224,895,220,901,220,908,224,908,245],
  [305,724,303,724,281,730,276,738,276,744,281,744,303],
  [305,889,303,889,281,895,276,903,276,909,281,909,303],
  [649,707,646,707,625,714,620,722,620,729,625,729,646],
  [649,889,646,889,625,896,620,904,620,911,625,911,646],
  [718,703,716,703,694,710,688,719,688,726,694,726,716],
  [718,892,716,892,694,899,688,907,688,914,694,914,716]
 ])
};
RESOURCE_COUNTS['mawles-cave']={copper:[2,3]};
ZONES['mawles-cave-depths']={
 name:'Thủy Động Mawles tầng 2',subtitle:'Mạch đồng và những cột tinh thể tím trong các khoang đá',color:'#7069a1',
 ...grotto('mawles-cave-depths',60,34,[347,656],[[132,812,[205,846]]],polygon=>{
  polygon(1,105,593,166,482,115,451,186,373,152,327,286,308,388,253,436,196,429,162,536,148,663,218,763,236,875,212,988,225,1129,204,1197,219,1356,178,1450,220,1501,292,1543,327,1541,370,1624,417,1574,469,1510,522,1420,564,1396,598,1218,644,1154,686,1134,757,1183,805,1319,846,1328,880,1128,832,1009,894,798,847,711,802,610,856,549,885,425,873,327,906,145,879,103,849,89,790,136,782,163,815,209,826,267,796,321,769,245,723,217,703,190,645);
  polygon(0,217,493,254,444,320,456,370,496,308,526,253,510);
  polygon(0,410,306,469,274,523,254,598,297,512,330,457,324);
  polygon(0,427,645,473,605,539,604,603,667,540,705,481,688);
  polygon(0,583,477,676,415,752,392,908,370,956,410,1068,478,936,553,820,584,702,548);
  polygon(0,1145,320,1211,275,1289,269,1354,333,1282,358,1193,344);
  polygon(0,1271,490,1327,451,1381,452,1417,503,1346,523);
  polygon(0,885,776,954,714,1005,697,1059,749,982,795);
 },[
  [523,218,489,251,467,265,396,277,385,298,392,309,454,318,432,332,468,341,450,357,492,299,514,257,507],
  [330,417,304,465,278,483,239,499,233,505,206,518,191,531,207,532,220,543,226,545,266,585,296,513,319],
  [705,429,646,466,627,476,582,489,565,521,578,534,597,539,633,589,662,547,695,475,672],
  [517,592,474,623,434,669,423,679,400,691,428,697,369,735,352,762,358,775,450,716,514,661,499],
  [584,666,480,707,439,747,426,754,382,765,397,763,344,774,327,788,353,791,326,817,282,843,318,842,400,860,371,865,382,879,350,912,339,924,360,958,373,957,444,981,492,941,527,873,570,812,570,738,541],
  [518,940,475,949,444,970,429,982,453,1010,447,1026,422,1031,453,1054,471,997,500],
  [358,1153,325,1188,299,1198,258,1211,280,1229,207,1259,197,1277,225,1281,276,1310,270,1323,291,1345,331,1283,346,1211,337],
  [523,1275,486,1316,455,1330,453,1342,426,1362,417,1379,427,1378,470,1409,501,1337,515],
  [795,890,770,930,748,937,702,970,682,972,654,986,640,999,653,1001,692,1019,697,1027,730,1049,744,985,782,932,781],
  [817,152,799,154,759,162,733,169,726,181,752,179,785,199,804,195,817],
  [899,367,892,423,884,446,897,527,915,380,922],
  [871,624,863,690,825,715,819,768,852,719,883]
 ])
};
RESOURCE_COUNTS['mawles-cave-depths']={copper:[6,9]};

const QUEST_POINTS_BY_ZONE={
 frontier:[...FRONTIER_QUEST_POINTS],
 mawles:MAWLES_QUEST_POINTS,
 arragona:[
  {id:'arragona-reed-bank',group:'village-traces',name:'Váng tím ở bờ kênh',x:17.8,y:28.7,prop:'rock',action:'Kiểm tra váng nước',description:'Váng tím chỉ tụ lại ở những nhánh bèo sát bờ. Đám bèo nằm ngược hướng dòng nước chính.'},
  {id:'arragona-wilted-bed',group:'village-traces',name:'Luống rau héo ngọn',x:60,y:17.65,prop:'flowers',action:'So sánh hai luống rau',description:'Luống rau tưới bằng nước giếng vẫn xanh. Lá những luống dùng nước kênh đã quăn lại và có vệt tím dưới gân.'},
  {id:'arragona-pen-tracks',group:'village-traces',name:'Dấu chân ngoài chuồng cừu',x:46,y:30.3,prop:'rubble',action:'Xem dấu chân',description:'Có hai loại dấu móng. Cả hai đều vòng qua chuồng cừu và hướng về máng nước.'}
 ],
 'mawles-cave':[
  {id:'arragona-upper-sediment',group:'upper-water',name:'Vệt khoáng dưới mực nước',...ZONES['mawles-cave'].point(638,578),prop:'crystal',action:'Lấy mẫu khoáng',description:'Những đường màu tím còn ướt ở phần đá vừa lộ ra khi nước rút. Vệt khoáng chạy dọc theo khe đá xuống sâu hơn.'},
  {id:'arragona-upper-flow',group:'upper-water',name:'Khe nước chảy về phía Tây',...ZONES['mawles-cave'].point(955,745),prop:'rock',action:'Ghi lại hướng chảy',description:'Vụn đá nhẹ trôi theo một khe thấp nối với lòng núi phía làng. Mẫu nước ở đây đậm màu hơn nước ngoài hồ.'}
 ],
 'mawles-cave-depths':[
  {id:'arragona-deep-inlet',group:'deep-flow',name:'Nhánh nước dẫn từ mạch tím',...ZONES['mawles-cave-depths'].point(372,290),prop:'crystal',action:'Đánh dấu nhánh nước',description:'Một nhánh nhỏ đi qua mạch tinh thể. Đánh dấu đường này để người làng có thể chuyển hướng nước khỏi kênh.'},
  {id:'arragona-deep-outlet',group:'deep-flow',name:'Miệng khe phía Bách Thú Cốc',...ZONES['mawles-cave-depths'].point(1230,618),prop:'rock',action:'Kiểm tra miệng khe',description:'Mùi bùn và lớp vỏ Ma Giải mắc trong khe cho thấy đây là đường nước thông ra cốc.'}
 ],
 [VALE_ID]:[
  {id:'kit-torn-lead',group:'kit-collar',name:'Dây dắt mắc bụi gai',x:70.5,y:38.2,prop:'rubble',action:'Gỡ đoạn dây dắt',description:'Một sợi dây xanh đã đứt. Đốm chạy về làng mà vẫn kéo theo một đầu dây như thế này.'},
  {id:'kit-collar-buckle',group:'kit-collar',name:'Khóa đồng bên mép nước',x:50.8,y:33.7,prop:'rock',action:'Nhặt khóa đồng',description:'Cái khóa nhỏ có hai vết răng. Kit từng kể rằng Đốm hay cắn vào khóa mỗi khi phải đeo vòng.'},
  {id:'kit-collar-tag',group:'kit-collar',name:'Thẻ tên dưới gốc cây',x:27.3,y:31,prop:'flowers',action:'Nhặt thẻ tên',description:'Thẻ đồng nằm mặt chữ úp xuống đất. Lau sạch bùn để đọc được tên Đốm.'}
 ]
};

const SIDE_QUEST_POINTS=[
 ['bolspock','side-ivan-cache','ivan-cache-1','Hòm thuốc bên đường trại',5.2,27.8,'grain','Kiểm tra hòm thuốc'],
 ['bolspock','side-ivan-cache','ivan-cache-2','Hòm thuốc dưới chân đá',6.1,31,'barrels','Kiểm tra hòm thuốc'],
 ['frontier','side-oren-dressings','oren-dressing-1','Giá cáng cạnh lán cứu thương',16,40,'stretcher','Kiểm tra giá cáng'],
 ['frontier','side-oren-dressings','oren-dressing-2','Hộp dụng cụ cấp cứu',15,43,'aidBox','Kiểm tra dụng cụ'],
 ['mawles','side-lukas-tracks','lukas-tracks-1','Vết cào cạnh đường thư',76.5,37.8,'rock','Ghi lại dấu cào'],
 ['mawles','side-lukas-tracks','lukas-tracks-2','Lông bạc mắc trên cỏ',79.4,40,'flowers','Xem dấu lông bạc'],
 ['mawles-cave','side-von-lights','von-lights-1','Vệt sáng trên đá ướt',6,16.8,'crystal','Quan sát ánh phản chiếu'],
 ['mawles-cave','side-von-lights','von-lights-2','Ánh khoáng cạnh lối đi',13.5,24.5,'crystal','Ghi lại vệt khoáng']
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
 {...ARENA_ENVOY,id:'arena-envoy-arragona',x:57.5,y:27.7},
 {...SIGNATURE_ENVOY,id:'signature-envoy-arragona',x:39.5,y:28.4},
 {id:'yonnes',name:'Trưởng làng Yonnes',x:41.6,y:21.8,icon:'⌖',color:'#beaa77',quote:'Con đường theo bờ kênh dẫn ra ruộng. Cứ theo mùi khói bếp là tìm được đường về làng.'},
 COACHES['coach-arragona'],
 {id:'mustafa',name:'Thợ rèn Mustafa',x:72,y:12.5,icon:'⚒',color:'#be8960',quote:'Sắt từ ruộng lên còn lẫn đất. Qua lửa và búa, nó mới đáng để mang theo.'},
 {id:'orton',name:'Đầu bếp Orton',x:54.8,y:23.65,icon:'♨',color:'#c9b585',quote:'Bếp còn đỏ lửa thì làng còn ấm. Mang nguyên liệu lại đây, ta sẽ chỉ ngươi vài món cho chuyến đi.'},
 {id:'tommo',name:'Thần y Tommo',x:34.1,y:20.65,icon:'✚',color:'#abc59b',quote:'Ta vừa phơi xong mẻ thảo dược mới. Ngươi cần thuốc cho chuyến đi chứ?'},
 {id:'petersen',name:'Dân quân Petersen',x:61.8,y:21.7,icon:'⚑',color:'#7eb39d',quote:'Sân này đủ rộng để luyện tập. Ta có thể hướng dẫn người đồng hành của ngươi.'},
 {id:'hannah',name:'Hannah',x:55,y:17.85,icon:'❧',color:'#b2bf87',quote:'Rau sáng nay ngọt lắm. Tối nay tôi sẽ mang một rổ ra bếp chung.'},
 {id:'kit',name:'Kit',x:59.1,y:27.3,icon:'✦',color:'#8dbca6',quote:'Cậu thấy chú chó của tớ không? Nó cứ tưởng cái đuôi là thứ để đuổi bắt!'},
 {id:'regan',name:'Chăn cừu Regan',x:48.2,y:30,icon:'♧',color:'#c6ad83',quote:'Con cừu đen giỏi trốn nhất. Chỉ cần lắc xô cám là nó tự chạy về.'}
];
// Arragona. Geometry and the moving villagers share the same painting coordinates.
// The two historic western roads meet between the orchard and the stream.
const villagePoint=(x,y)=>({x:x*80/1672,y:y*46/941});
const villageTerrain=paintedTerrain(80,46,1672,941,polygon=>{
 // Upper road, bank path, farmhouse stoop and lower road.
 polygon(1,10,298,180,300,269,303,304,293,390,252,402,321,385,374,
  390,450,400,514,400,558,401,625,395,688,305,735,202,742,106,750,
  10,740,10,717,182,716,188,679,100,674,60,664,329,665,357,642,359,547,
  361,488,351,405,343,330,298,321,249,318,10,318);
 // East bank, commons, village square, path past the paddock gates and east road.
 polygon(1,553,272,583,214,648,207,882,204,908,206,1149,210,1380,209,1432,231,
  1625,234,1594,260,1463,262,1439,369,1433,419,1526,463,1662,479,
  1662,513,1440,526,1395,559,1395,608,1326,616,1233,638,658,645,
  633,770,609,842,609,896,1658,896,1658,929,532,930,550,854,579,771,
  601,701,585,656,600,630,660,575,688,563,660,479,614,423,566,367);
 // Walkable planks exclude the rails. Extend the deck onto both banks.
 polygon(1,357,299,472,287,577,298,595,329,480,319,361,330);
 polygon(1,338,681,499,669,622,687,624,720,496,708,338,722);
 // Pharmacy, produce stall, fenced beds and the banner posts.
 polygon(0,594,286,656,253,803,271,850,329,837,369,775,394,665,394,604,366);
 polygon(0,886,303,914,284,1112,289,1132,340,1100,360,900,358);
 polygon(0,1138,238,1364,228,1384,329,1335,348,1141,332);
 polygon(0,1401,368,1438,366,1445,394,1401,389);
 polygon(0,1352,516,1376,516,1376,545,1352,545);
 polygon(0,1417,533,1440,534,1438,558,1415,559);
 // Footprint of each village lantern. The renderer sorts the posts by their feet.
 for(const [x,y] of villageLamps)polygon(0,x-6,y-4,x+6,y-4,x+6,y+5,x-6,y+5);
 // Central cooking fire and log benches.
 polygon(0,982,483,1007,464,1056,460,1086,487,1064,507,1008,513);
 polygon(0,950,453,1004,437,1011,453,962,476);
 polygon(0,1070,455,1079,436,1130,456,1116,479);
 polygon(0,938,503,949,482,992,510,977,534);
 polygon(0,1070,510,1119,486,1132,506,1083,535);
},[
 // The foreground rail is lower on screen than the feet of anyone on the deck.
 [351,402,322,482,309,560,320,562,349,480,340,401,352],
 [739,401,695,487,686,585,694,584,737,493,728,400,738],
 [348,406,323,407,212,412,211,414,325,555,325,552,197,558,197,562,344],
 [735,405,712,411,589,416,589,416,701,579,701,578,589,583,588,586,725],
 // Hedge, cottage roof, herb shop, market awning, kitchen and signposts.
 [348,15,342,18,314,29,314,29,325,245,328,246,345],
 [662,23,639,29,563,65,548,110,476,161,477,161,454,184,454,185,476,272,477,323,577,319,654,59,655],
 [389,591,351,604,288,588,280,640,199,677,197,710,179,804,209,815,240,848,241,847,253,815,253,810,315,839,321,835,365,763,385,655,385],
 [354,889,341,892,266,899,233,903,259,964,242,965,217,969,250,1106,251,1110,240,1117,297,1119,342,1085,350,902,351],
 [336,1143,321,1147,265,1150,231,1202,248,1214,236,1339,236,1374,282,1377,335],
 [388,1371,219,1375,217,1378,242,1429,248,1440,245,1438,384,1430,385,1431,264,1427,263,1427,329,1406,318,1406,258,1378,245,1376,367,1370,367],
 [559,640,548,643,407,648,406,652,424,709,414,705,426,682,431,679,502,659,500,658,432,648,429,648,547],
 [550,1359,535,1360,433,1367,433,1367,450,1429,460,1435,453,1435,550,1427,548,1427,470,1366,456,1367,535],
 [507,987,491,993,474,1016,460,1024,444,1032,413,1040,423,1060,462,1077,482,1065,503,1017,505],
 // North roof slopes of the four barns and the fence along the west edge.
 [787,642,768,660,688,696,649,823,660,848,702,837,764],
 [786,858,772,890,660,1053,654,1076,703,1069,769],
 [785,1103,764,1112,691,1148,647,1264,648,1290,700,1292,763],
 [809,1310,762,1321,666,1381,625,1515,627,1523,613,1537,629,1607,672,1640,781,1575,809],
 [885,602,878,642,696,650,698,613,879]
]);
const villageAnimals=[
 [689,820,'cow',0,1.93,1],[766,805,'cow',1,1.87,-1],[803,835,'cow',2,1.79,1],[734,836,'cow',3,1.8,-1],
 [1141,820,'goat',0,.98,1],[1187,799,'goat',1,.96,-1],[1246,829,'goat',2,1.02,1],[1280,810,'goat',3,1,-1]
].map(([x,y,animal,coat,height,facing],i)=>({id:'arragona-'+animal+'-'+coat,...villagePoint(x,y),animal,coat,height,facing,phase:i*723,tempo:1+i%3*.08,type:'arragonaLivestock'}));
const villageLamps=[[350,290],[586,369],[358,709],[625,669],[864,352],[1140,389],[1388,430],[1478,515],[955,616],[1293,630],[616,886],[1378,890]];
const arragonaCenter=villagePoint(1035,486);
ZONES.arragona={
 id:'arragona',name:'Làng Arragona',subtitle:'Đồng ruộng bên kênh',minLevel:35,levelLabel:'Khu an toàn · Từ Lv35',
 width:80,height:46,spawn:villagePoint(1540,498),npcs:arragonaNPCs,encounters:[],resources:[],color:'#a3b768',
 ...villageTerrain,backdropKey:'world-village',obstacles:[],
 // The farmer works inside the fenced plot, separate from the public paths.
 furrow:{left:2.1,right:9.4,y:20.6},
 props:[...villageAnimals,...[[964,833,4,2.4],[1412,835,6,2.3],[1500,829,6,2.2],[1253,560,7,.8]].map(([x,y,artIndex,size])=>({...villagePoint(x,y),artIndex,size,type:'arragonaAnimal'})),
  ...villageLamps.map(([x,y])=>({...villagePoint(x,y),type:'arragonaLamp'}))],
 lamps:[...villageLamps.map(([x,y])=>[x*80/1672,y*46/941-1.075,'village']),
  ...[[145,605],[270,602],[753,159],[844,156],[964,110],[1037,160],[1107,158],[1211,167],[1322,159],[1569,174],[723,343],[1035,483]]
   .map(([x,y])=>[x*80/1672,y*46/941,'window'])],
 fires:[{...arragonaCenter,r:.44},{...villagePoint(1570,182),r:.39}],
 ambientMotion:(...args)=>root.RemnantWorldArt?.wildWater('arragona',80,46,...args),
 // Keep pickups on grass and field margins, away from bridge decks and the cooking area.
 wildSite(p){
  const x=p.x*1672/80,y=p.y*941/46;
  return (x<390&&y>330&&y<643||x>597&&x<1350&&y>551&&y<642||
    x>700&&x<1370&&y>372&&y<407||x>690&&x<1585&&y>900&&y<916||
    x>590&&x<634&&y>690&&y<778||x>1340&&x<1430&&y>270&&y<360)
    &&villageTerrain.floorTest(p)&&!villageLamps.some(([a,b])=>Math.hypot(x-a,y-b)<23);
 }
};
// The original layout still drives random draws for existing visit seeds. Its
// geometry is local to the roll and never used for rendering or navigation.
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
// Beast Vale, 82 × 46 m. Trace the shores and cliff feet in painting pixels.
// The shrine has one staircase. The two feet of the arch are separate solids.
const valeTerrain=wildTerrain(VALE_ID,[
  184,409,214,385,265,374,355,349,409,317,464,297,496,268,531,244,578,220,
  604,189,671,183,725,200,782,186,823,173,914,185,983,198,1025,160,1122,185,1175,188,
  1240,147,1298,134,1382,153,1522,157,1609,209,1572,267,1510,316,1527,350,
  1592,397,1579,430,1540,478,1513,534,1510,584,1554,626,1658,677,
  1658,710,1550,735,1472,785,1440,843,1384,837,1338,815,1254,865,
  1159,837,1064,888,995,864,921,884,831,872,751,897,712,928,520,928,
  412,874,339,861,293,842,238,839,185,802,130,794,197,714,190,675,171,645,
  183,604,200,572,168,539,99,499,143,462,126,419
],[
 // West oak and boulders, south pond, exposed ribs on the wolf trail.
 [291,601,329,520,397,496,478,496,535,519,552,572,580,608,515,629,427,625,355,642],
 [774,765,806,738,857,709,930,708,1007,702,1069,719,1126,766,1109,811,1028,830,913,815,814,807],
 [280,771,329,750,388,746,394,766,345,784,294,781],
 [388,812,470,765,482,783,412,828],
 [300,698,308,684,331,684,342,699,321,711],
 [912,562,935,538,967,536,986,565,946,579],
 [1321,584,1389,551,1404,566,1380,589,1333,598],
 // The skull, fangs, ribs and stones below the north-east escarpment.
 [1252,216,1276,146,1330,110,1490,115,1610,148,1619,258,1530,254,1434,219,1378,232,1301,240],
 [1354,234,1382,216,1414,232,1401,249,1369,248],
 // Shrine rim. Leave the paved interior and the full central stair open.
 [653,293,671,198,715,184,763,162,837,150,922,158,981,187,1026,218,1065,264,
  1002,338,953,383,917,383,907,335,953,315,989,273,978,232,933,198,861,181,
  796,190,730,226,716,268,746,309,799,335,786,389,751,385,698,348],
 // Gate piers, rubble and the east wing of the wall. Clear span x=1180..1240.
 [1006,507,1045,480,1112,474,1135,456,1179,461,1179,524,1109,535,1063,539],
 [1241,460,1297,452,1336,433,1410,460,1448,487,1404,513,1337,517,1291,539,1241,526]
],[
 // Silhouettes use the bottom of each individual object as its depth.
 [535,262,449,305,405,339,392,348,365,395,341,413,318,470,319,485,345,521,346,
  548,376,521,386,561,392,591,423,614,452,590,481,551,474,540,497,513,482,
  480,497,470,470,451,461,463,512,493,529,387,531,426,503,422,467,404,485,
  380,491,345,485,310,470,280,480],
 [622,301,585,326,522,369,504,419,496,481,499,528,517,542,560,564,603,508,612,457,609,393,626,334,611],
 [773,282,758,308,770,322,751,321,728,330,737,328,759,342,759,348,740,344,727,355,734,356,758,371,760,382,742,383,730,389,747,386,767,349,778,308,777],
 [819,392,809,418,798,409,785,433,789,451,775,451,762,465,769,474,760,478,784,406,819],
 [576,925,560,936,539,969,541,973,559,953,571],
 [591,1320,586,1353,578,1372,568,1376,554,1391,556,1393,569,1364,585],
 // Reeds above the north shore.
 [793,803,773,834,752,823,706,851,741,857,688,875,736,916,698,889,748,857,791],
 [779,986,745,1013,714,1020,684,1027,723,1052,697,1043,733,1066,726,1089,745,1107,741,1076,781,1037,756],
 // Broken columns at the back of the sanctuary and blocks flanking the stairs.
 [226,671,222,679,207,679,164,690,157,707,165,708,211,713,222],
 [189,726,186,735,173,735,126,750,122,762,128,761,170,768,185],
 [181,919,172,927,163,927,103,942,98,956,105,956,164,965,173],
 [213,976,204,985,192,986,134,1000,127,1016,133,1016,196,1020,207],
 [269,1020,255,1025,245,1024,217,1039,210,1054,218,1055,247,1060,261],
 [385,755,371,756,339,768,330,794,337,789,380],
 [381,920,376,918,340,938,331,957,341,953,369],
 // The inner edge follows the curved opening. Never clip its walkable gap.
 [521,1096,490,1108,413,1122,337,1153,329,1182,312,1203,299,1247,295,
  1289,290,1303,312,1294,373,1302,407,1298,515,1245,519,1247,398,
  1239,381,1226,367,1211,362,1199,366,1185,378,1176,392,1173,405,1174,520,1120,512],
 [522,1027,505,1026,486,1057,484,1059,463,1083,462,1089,468,1126,455,1123,513,1106,522],
 [500,1294,485,1314,470,1329,467,1329,413,1354,407,1366,419,1365,436,1385,439,1393,458,1419,459,1425,446,1434,450,1425,493,1357,500],
 // Leaves and branches over the outer trail.
 [520,74,491,84,368,123,375,144,416,183,423,176,456,127,469,119,489],
 [751,111,737,143,623,173,647,196,692,206,717,168,729],
 [650,1525,615,1538,560,1573,546,1566,505,1509,536,1522,482,1566,455,1576,425,1659,410,1657,625,1553,639],
 [878,760,866,762,846,787,820,817,833,824,857,802,861,799,884],
 [884,1138,865,1152,832,1185,819,1214,853,1179,857,1178,881]
],82,46);
const valeTorches=[[1492,675],[1492,765],[1150,513],[1272,513],[774,378],[936,376]]
 .map(([x,y])=>({type:'valeTorch',x:x*82/1672,y:y*46/941,r:.17,height:1.44}));
ZONES[VALE_ID]={id:VALE_ID,name:'Bách Thú Cốc',subtitle:'Rừng xanh dưới chân vách núi',minLevel:35,levelLabel:'Lv35–40',
 ...valeTerrain,spawn:{x:75,y:35.3},npcs:[],encounters:[],resources:[],obstacles:valeTorches,color:'#537b50',
 wildSite(p){
  // Reserve the shrine, stair and the approach to the arch for movement.
  return ((p.x-42)/9)**2+((p.y-13)/8)**2>1&&!(Math.abs(p.x-59.4)<2.1&&p.y>21&&p.y<28)
   &&valeTerrain.wildSite(p)&&valeTorches.every(o=>Math.hypot(p.x-o.x,p.y-o.y)>1.45);
 }
};
for(const [id,[minLevel,maxLevel]]of Object.entries(ZONE_LEVELS))Object.assign(ZONES[id],{minLevel,maxLevel,levelLabel:`Quái Lv.${minLevel} – ${maxLevel}`});
for(const [id,portals]of Object.entries(PORTALS))ZONES[id].portals=portals;
function zoneAccess(profile,id){const zone=ZONES[id];if(!zone)return {allowed:false,reason:'Địa điểm không tồn tại.'};const required=zone.minLevel||1,allowed=root.RemnantRules.clampLevel(profile?.level)>=required;return {allowed,reason:allowed?'':`Cần đạt cấp ${required}.`};}
const dimensions=zone=>({width:zone.width||WIDTH,height:zone.height||HEIGHT});
const collisionCache=new WeakMap();
function nearbyObstacles(zone,p){let cells=collisionCache.get(zone);if(!cells){cells=new Map();for(const o of zone.obstacles){const left=o.r?o.x-o.r-.28:o.x-.28,top=o.r?o.y-o.r-.28:o.y-.28,right=o.r?o.x+o.r+.28:o.x+o.w+.28,bottom=o.r?o.y+o.r+.28:o.y+o.h+.28;for(let y=Math.floor(top/2);y<=Math.floor(bottom/2);y++)for(let x=Math.floor(left/2);x<=Math.floor(right/2);x++){const key=x+','+y;if(!cells.has(key))cells.set(key,[]);cells.get(key).push(o);}}collisionCache.set(zone,cells);}return cells.get(Math.floor(p.x/2)+','+Math.floor(p.y/2))||[];}
function walkable(zone,p){const {width,height}=dimensions(zone);if(!Number.isFinite(p.x)||!Number.isFinite(p.y)||p.x<.5||p.x>width-.5||p.y<.5||p.y>height-.5)return false;if(zone.dungeon?.passable&&!zone.dungeon.passable(zone,p))return false;if(zone.floorTest&&!zone.floorTest(p))return false;if(zone.floorAreas&&!zone.floorAreas.some(a=>p.x>=a.x&&p.x<=a.x+a.w&&p.y>=a.y&&p.y<=a.y+a.h))return false;if(zone.tomb){const {x,halfWidth}=tombCrossSection(p.y);return p.y>=1&&p.y>= (zone.tombGate||0)&&Math.abs(p.x-x)<=halfWidth-.28;}return !nearbyObstacles(zone,p).some(o=>(o.type==='arragonaFence'||o.type==='valleyFence')&&o.end?segmentDistance(p,o.start||o,o.end)<.25:o.ellipse?((p.x-o.x-o.w/2)/(o.w/2+.28))**2+((p.y-o.y-o.h/2)/(o.h/2+.28))**2<1:o.r?Math.hypot(p.x-o.x,p.y-o.y)<o.r+.28:p.x>o.x-.28&&p.x<o.x+o.w+.28&&p.y>o.y-.28&&p.y<o.y+o.h+.28);}
function lineClear(zone,a,b){if(zone.floorLine&&!zone.floorLine(a,b))return false;const d=Math.hypot(b.x-a.x,b.y-a.y),n=Math.ceil(d/.15);for(let i=1;i<=n;i++)if(!walkable(zone,{x:a.x+(b.x-a.x)*i/n,y:a.y+(b.y-a.y)*i/n}))return false;return true;}
class Heap{constructor(){this.a=[];}push(v){let i=this.a.length;this.a.push(v);while(i){const p=(i-1)>>1;if(this.a[p][0]<=v[0])break;this.a[i]=this.a[p];i=p;}this.a[i]=v;}pop(){const first=this.a[0],v=this.a.pop();if(this.a.length){let i=0;while(i*2+1<this.a.length){let j=i*2+1;if(j+1<this.a.length&&this.a[j+1][0]<this.a[j][0])j++;if(this.a[j][0]>=v[0])break;this.a[i]=this.a[j];i=j;}this.a[i]=v;}return first;}get length(){return this.a.length;}}
function pathTo(zone,from,to){if(!walkable(zone,to))return null;if(lineClear(zone,from,to))return [to];const {width,height}=dimensions(zone),nx=Math.round(width/STEP)+1,ny=Math.round(height/STEP)+1,count=nx*ny,cost=new Float64Array(count).fill(Infinity),previous=new Int32Array(count).fill(-1),valid=new Int8Array(count).fill(-1),heap=new Heap();const point=i=>({x:i%nx*STEP,y:Math.floor(i/nx)*STEP}),ok=i=>{if(valid[i]===-1)valid[i]=walkable(zone,point(i))?1:0;return valid[i]===1;};
 // A valid arrival or click beside a wall can round onto a blocked grid cell.
 // Connect each endpoint to a visible node on the same side of the obstacle.
 function anchorIndex(p){
  const x=Math.round(p.x/STEP),y=Math.round(p.y/STEP),rounded=y*nx+x;
  if(!zone.floorLine||ok(rounded)&&lineClear(zone,p,point(rounded)))return rounded;
  let best=-1,distance=Infinity;
  for(let j=y-1;j<=y+1;j++)for(let i=x-1;i<=x+1;i++){
   if(i<0||j<0||i>=nx||j>=ny)continue;
   const id=j*nx+i,q=point(id),d=(q.x-p.x)**2+(q.y-p.y)**2;
   if(d<distance&&ok(id)&&lineClear(zone,p,q)){best=id;distance=d;}
  }
  return best;
 }
 const start=anchorIndex(from),goal=anchorIndex(to);
 if(start<0||goal<0)return null;
 cost[start]=0;valid[start]=1;heap.push([0,start]);let found=false;
 while(heap.length){const [,id]=heap.pop();if(id===goal){found=true;break;}const x=id%nx,y=Math.floor(id/nx);for(const [dx,dy]of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const xx=x+dx,yy=y+dy;if(xx<0||xx>=nx||yy<0||yy>=ny)continue;const next=yy*nx+xx;if(!ok(next)||dx&&dy&&(!ok(y*nx+xx)||!ok(yy*nx+x)))continue;const value=cost[id]+STEP*Math.hypot(dx,dy);if(value>=cost[next]||!lineClear(zone,point(id),point(next)))continue;cost[next]=value;previous[next]=id;heap.push([value+Math.hypot(xx-goal%nx,yy-Math.floor(goal/nx))*STEP,next]);}}
 if(!found)return null;const reverse=[];let id=goal;while(id!==start&&id!==-1){reverse.push(point(id));id=previous[id];}if(zone.floorLine)reverse.push(point(start));reverse.reverse();if(reverse.length&&!lineClear(zone,from,reverse[0]))return null;if(!lineClear(zone,reverse.at(-1)||from,to))return null;reverse.push(to);const result=[];let anchor=from,index=0;while(index<reverse.length){let end=index;while(end+1<reverse.length&&lineClear(zone,anchor,reverse[end+1]))end++;result.push(reverse[end]);anchor=reverse[end];index=end+1;}return result;
}
function approach(zone,from,target){
 // Walk onto the stair itself. Proximity alone can trigger across a side wall.
 if(target.landing)return pathTo(zone,from,{x:target.x,y:target.y});
 if(Math.hypot(from.x-target.x,from.y-target.y)<=1.6)return [];const candidates=[];for(let i=0;i<16;i++){const a=i*Math.PI/8,p={x:target.x+Math.cos(a)*1.2,y:target.y+Math.sin(a)*1.2};if(walkable(zone,p))candidates.push(p);}candidates.sort((a,b)=>Math.hypot(a.x-from.x,a.y-from.y)-Math.hypot(b.x-from.x,b.y-from.y));for(const p of candidates){const path=pathTo(zone,from,p);if(path)return path;}return null;}
function portalArrival(zone,id){const portal=zone.portals?.find(p=>p.id===id);if(!portal)return {...zone.spawn};
 if(portal.landing&&lineClear(zone,portal,portal.landing))return {...portal.landing};
 const {width,height}=dimensions(zone),angle=Math.atan2(height/2-portal.y,width/2-portal.x);for(const radius of [1.4,1.8,2.2])for(let i=0;i<16;i++){const a=angle+(i%2?-1:1)*Math.ceil(i/2)*Math.PI/8,p={x:portal.x+Math.cos(a)*radius,y:portal.y+Math.sin(a)*radius};if(walkable(zone,p)&&lineClear(zone,portal,p))return p;}return walkable(zone,portal)?{x:portal.x,y:portal.y}:{...zone.spawn};}

function rollValeVisit(seed){
 const random=seeded(seed||507319),roll=(a,b)=>a+Math.floor(random()*(b-a+1));
 const zone={width:82,height:46,spawn:{x:76,y:38},portals:[{x:77.5,y:38}],
  obstacles:[...valeRidge,...valePools,...valeRuins],encounters:[VALE_MINIBOSS],resources:[]};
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
 return {encounters:zone.encounters,resources:zone.resources};
}

// Keep each species in its habitat. Snap a displaced site to clear ground,
// never into the pond, an overhang or a quest interaction.
const valeHabitats={
 shadowLeopard:[[64,30],[62,36],[53,29],[72,25]],
 blackWolf:[[29,36],[21,33],[35,40],[39,26]],
 mutantCrab:[[11,20],[11,26],[15,17.9],[23.5,16]],
 stormRaptor:[[56,12],[71,14],[72,19],[50,20]]
};
function generateBeastVale(seed){
 const zone={...ZONES[VALE_ID],...rollValeVisit(seed)};
 const used=[zone.spawn,...zone.portals,VALE_MINIBOSS,...QUEST_POINTS_BY_ZONE[VALE_ID]];
 const random=seeded(seed^0x47bde2);
 function place(item,origin,gap){
  const free=p=>walkable(zone,p)&&zone.wildSite(p)&&used.every(q=>Math.hypot(p.x-q.x,p.y-q.y)>=gap);
  let point=origin;
  for(let i=1;!free(point);i++){
   if(i>3600)throw Error('No clear ground for '+item.id);
   const radius=.55*Math.sqrt(i),angle=i*2.399963;
   point={x:origin.x+radius*Math.cos(angle),y:origin.y+radius*Math.sin(angle)};
  }
  Object.assign(item,point);used.push(item);
 }
 for(const group of zone.encounters){
  if(group.miniboss)continue;
  const [x,y]=valeHabitats[group.members[0].type][Number(group.id.split('-').at(-1))];
  place(group,{x:x+random()*1.3-.65,y:y+random()*1.3-.65},3.7);
 }
 const seams=[[31,11],[53,10],[65,13],[27,14],[72,16]];
 let ore=0;
 for(const resource of zone.resources){
  if(resource.type==='copper'){
   const [x,y]=seams[ore++];
   place(resource,{x:x+random()*2-1,y:y+random()},1.9);
  }else place(resource,resource,1.9);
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
// Anchors in painting coordinates. Keep the roll order, IDs, and number of
// ore candidates stable across visits made before the terrain revision.
const CAVE_ENCOUNTERS=[
 ['venomCobra',31,240,599,1],['caveApe',32,289,248,2],['venomCobra',32,591,274,2],
 ['caveBear',33,611,438,1],['caveApe',33,481,693,2],['venomCobra',33,1117,220,2],
 ['caveApe',34,1000,480,3],['caveBear',34,1197,697,2],['caveBear',34,1452,463,1]
];
const CAVE_RESOURCE_SITES=[[189,371],[543,201],[367,582],[576,790],[339,730],[1020,265],
 [1324,231],[1405,682],[1036,793],[1279,636],[1440,577],[1054,633]];
const DEPTHS_ENCOUNTERS=[
 ['caveBear',33,232,546,1],['caveBear',34,345,359,2],['venomSpider',35,585,743,2],
 ['venomSpider',35,651,291,1],['venomSpider',36,532,478,2],['venomSpider',36,905,270,2],
 ['venomSpider',37,1100,403,2],['venomSpider',37,1134,594,2],['venomScorpion',37,1400,275,2],
 ['venomScorpion',38,1484,414,2],['venomScorpion',38,893,655,3]
];
const DEPTHS_RESOURCE_SITES=[[184,433],[264,351],[466,205],[428,480],[451,732],[607,567],
 [757,748],[722,592],[825,811],[1084,787],[1048,284],[1225,406],[1250,539],[1346,557],
 [1374,372],[1514,469],[536,374],[700,354]];
function generateCave(id,seed){
 const base=ZONES[id],deep=base.deepCave,random=seeded(seed||(deep?33338:31434)),zone={...base,encounters:[],resources:[]};
 const encounters=deep?DEPTHS_ENCOUNTERS:CAVE_ENCOUNTERS,resourceSites=deep?DEPTHS_RESOURCE_SITES:CAVE_RESOURCE_SITES;
 const prefix=deep?'cave-depths':'cave';
 const position=(x,y)=>{const anchor=zone.point(x,y),p={x:anchor.x+(random()-.5)*.9,y:anchor.y+(random()-.5)*.9};return walkable(zone,p)?p:anchor;};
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
 const random=seeded(seed||940731),base=ZONES.bolspock,zone={...base,spawn:{...bolspockSpawn},npcs:[{...ivan}],encounters:[],resources:[],obstacles:[{...ivanRock}]},n=(min,max)=>min+Math.floor(random()*(max-min+1)),occupied=[zone.spawn,ivan,MINIBOSSES.bolspock,...(base.portals||[])];
 const place=()=>{for(let tries=0;tries<500;tries++){const p={x:4+random()*57,y:4+random()*27};if(Math.hypot(p.x-zone.spawn.x,p.y-zone.spawn.y)<8||occupied.some(o=>Math.hypot(p.x-o.x,p.y-o.y)<3))continue;occupied.push(p);return p;}for(let y=4;y<32;y+=3)for(let x=12;x<62;x+=3){const p={x,y};if(occupied.every(o=>Math.hypot(x-o.x,y-o.y)>=3)){occupied.push(p);return p;}}throw Error('Cannot place Bolspock encounter');};
 const roster=[bolspockGroups[0],...bolspockGroups.slice(1,-1).map(g=>({g,order:random()})).sort((a,b)=>a.order-b.order).slice(0,BASE_ENCOUNTER_COUNTS.bolspock-2).map(o=>o.g),bolspockGroups.at(-1)];
 for(const group of roster){
  const {type,level}=group.members[0],members=bolspockMembers(type,level,n(1,3),random);
  zone.encounters.push({...encounter([group.id,group.name,0,0,members]),...place()});
 }
 const resourcePairCount=n(...RESOURCE_COUNTS.bolspock.wood);for(const type of ['wood','stone'])for(let i=0,count=resourcePairCount;i<count;i++)zone.resources.push({id:`bolspock-${type}-${i}`,type,name:RESOURCES[type].name,icon:RESOURCES[type].icon,...place()});
 // Preserve the original rolls (including membership and wood/stone counts)
 // before finding clear ground for the same entities on the painted map.
 installFixedMiniboss(zone);
 const used=[zone.spawn,ivan,MINIBOSSES.bolspock,...zone.portals,...zone.fires,...QUEST_POINTS_BY_ZONE.bolspock];
 const free=p=>zone.wildSite(p)&&Math.hypot(p.x-zone.spawn.x,p.y-zone.spawn.y)>=8&&
  used.every(o=>Math.hypot(p.x-o.x,p.y-o.y)>=3);
 for(const item of [...zone.encounters,...zone.resources]){
  if(item.miniboss)continue;
  if(!free(item)){
   let point;
   for(let i=0;i<500;i++){
    const candidate={x:4+random()*57,y:4+random()*27};
    if(free(candidate)){point=candidate;break;}
   }
   if(!point)throw Error('No clear ground for '+item.id);
   Object.assign(item,point);
  }
  used.push(item);
 }
 return zone;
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
 const reserved=[zone.spawn,...zone.npcs,...zone.portals,...(id==='frontier'?[FRONTIER_GATE,...FRONTIER_QUEST_POINTS,FRONTIER_QUEST_BOSS_POINT]:id==='mawles'?[...MAWLES_QUEST_POINTS,...valleyLamps]:id==='bolspock'?QUEST_POINTS_BY_ZONE.bolspock:[])];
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
   if(zone.wildSite&&!zone.wildSite(p))continue;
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
 // A shuffled Taxorr visit can omit a supply quest pack. Restore its entry level first.
 const supplyGap=e=>id==='taxorr'&&['lumberjack','crocodile'].includes(e.type)&&e.level===types[e.type]&&!usedPairs.has(e.key);
 const priority=e=>8*Number(supplyGap(e))+4*Number(!count(levelCounts,e.level))+2*Number(!count(typeCounts,e.type))+Number(!usedPairs.has(e.key));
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

// Relocate after the legacy seed rolls, so existing saves keep their pack IDs,
// levels and resource quantities. Do not place a pack on the Taxorr footbridge.
function fitWildSites(zone,seed){
 const random=seeded(seed^0x7a9ed001),forest=zone.id==='irrowa';
 const entry=portalArrival(zone,zone.portals[0].id);
 zone.spawn={x:8,y:forest?34:31.5};
 const used=[zone.spawn,entry,...zone.portals,MINIBOSSES[zone.id]];
 const allowed=p=>zone.wildSite(p)
  &&used.every(q=>Math.hypot(p.x-q.x,p.y-q.y)>(q.miniboss?3.5:2.3));
 for(const item of [...zone.encounters,...zone.resources]){
  if(item.miniboss)continue;
  let point=item;
  if(item===zone.encounters[0]){
   // Keep the tutorial target within sight of arrivals from Solgaard.
   point=forest?{x:15.5,y:34.5}:{x:11.5,y:30};
  }else if(!allowed(point)){
   for(let i=0;i<500;i++){
    point={x:3+random()*66,y:3+random()*34};
    if(allowed(point))break;
   }
  }
  if(!allowed(point))throw Error('No clearing for '+item.id);
  item.x=point.x;item.y=point.y;used.push(item);
 }
}

const visits=new Map();
const zoneGenerators={[VALE_ID]:generateBeastVale,bolspock:generateBolspock,frontier:generateFrontier,mawles:generateMawles,
 'mawles-cave':seed=>generateCave('mawles-cave',seed),'mawles-cave-depths':seed=>generateCave('mawles-cave-depths',seed)};
function generateTerrainZone(id,seed){if(!seed||id==='arragona'||ZONES[id]?.fixedTerrain)return ZONES[id];const key=id+':'+seed;if(visits.has(key))return visits.get(key);if(zoneGenerators[id]){const zone=zoneGenerators[id](seed);if(!zone.dungeon)addRoamingEncounters(zone,seed);visits.set(key,zone);if(visits.size>20)visits.delete(visits.keys().next().value);return zone;}const random=seeded(seed),base=ZONES[id],zone={...base,npcs:base.npcs.map(n=>({...n})),encounters:[],resources:[],obstacles:[]};const n=(min,max)=>min+Math.floor(random()*(max-min+1));
 if(id==='solgaard'){zone.obstacles=base.obstacles.map(o=>{if(o.type!=='ruin')return {...o};const moved={...o,x:o.x+(random()-.5)*1.4,y:o.y+(random()-.5)*1.4};return zone.npcs.some(p=>p.x>moved.x-.28&&p.x<moved.x+moved.w+.28&&p.y>moved.y-.28&&p.y<moved.y+moved.h+.28)?{...o}:moved;});zone.spawn=[{x:36,y:34},{x:36,y:6},{x:6,y:20},{x:66,y:20}][n(0,3)];}
 else{zone.spawn={x:4+random()*5,y:32+random()*4};const occupied=[zone.spawn,MINIBOSSES[id],...(base.portals||[])];const place=(near)=>{for(let attempt=0;attempt<300;attempt++){const point=near?{x:near.x+2+random()*3,y:near.y-1-random()*3}:{x:4+random()*64,y:4+random()*32};if(occupied.every(p=>Math.hypot(p.x-point.x,p.y-point.y)>2.3)){occupied.push(point);return point;}}const point={x:10+random()*50,y:5+random()*29};occupied.push(point);return point;};
 const roster=BASE_FOREST_ROSTERS[id],first=roster[0],last=roster.find(g=>g.id===(id==='taxorr'?'taxorr-heart-10':'chief-5'));const middle=roster.filter(g=>g!==first&&g!==last).map(g=>({g,order:random()})).sort((a,b)=>a.order-b.order).slice(0,BASE_ENCOUNTER_COUNTS[id]-2).map(x=>x.g);zone.encounters=[first,...middle,last].map((group,i)=>({...group,...place(i===0?zone.spawn:null),members:group.members.map(m=>({...m}))}));
 for(const [type,[min,max]]of Object.entries(RESOURCE_COUNTS[id]).filter(([key])=>Object.hasOwn(RESOURCES,key)))for(let i=0,count=type==='copper'&&RESOURCE_COUNTS[id].copperChance&&random()>=RESOURCE_COUNTS[id].copperChance?0:n(min,max);i<count;i++)zone.resources.push({id:(id==='taxorr'?'taxorr-':'')+type+'-'+i,type,name:RESOURCES[type].name,icon:RESOURCES[type].icon,...place(i===0?zone.spawn:null)});
 installFixedMiniboss(zone);fitWildSites(zone,seed);addRoamingEncounters(zone,seed); }

 visits.set(key,zone);if(visits.size>20)visits.delete(visits.keys().next().value);return zone;
}
const HIGH_LEVEL_PRODUCE=['rice','corn','tomato','lettuce','sugarcane','ginger'];
const PRODUCE_BY_ZONE={irrowa:['potato','carrot','cabbage'],taxorr:['potato','garlic'],bolspock:['carrot','cabbage','garlic'],mawles:['cabbage','potato',...HIGH_LEVEL_PRODUCE],arragona:['lotus','milk',...HIGH_LEVEL_PRODUCE],'beast-vale':['carrot','potato','cabbage',...HIGH_LEVEL_PRODUCE]};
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
 arragona:{
  rice:[[18,18],[18,22],[18,26]],corn:[[36,30],[41,30],[51,30]],tomato:[[56,19],[63,19],[66,17]],
  lettuce:[[40,19],[44,19],[49,19]],sugarcane:[[29,36],[29,38],[30,34]],
  ginger:[[55,30],[60,30],[63,30]],milk:[[34,30],[35,44.5],[38,30]],
  lotus:[[18,20],[18,24],[18,28]],garlic:[[37,19],[47,19],[52,19]]
 },
 bolspock:{fish:[[12,13],[10,16],[8,18]]}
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
  const free=p=>(!zone.wildSite||zone.wildSite(p))&&!occupied.some(q=>Math.hypot(q.x-p.x,q.y-p.y)<(q.miniboss?5.1:gap));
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
function collect(state,id,random=Math.random,profile=null){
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
 if(profile&&(ore||timber))root.RemnantAchievements.addCount(profile,'gathering');
 return {type:item.type,amount,name:item.yieldName||item.name,extras};
}
for(const [id,generate] of Object.entries(zoneGenerators))Object.assign(ZONES[id],generate(0));
for(const id of ['irrowa','taxorr'])fitWildSites(installFixedMiniboss(ZONES[id]),0);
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
root.RemnantWorld={BOSS_SCALE:1.375,clipForeground,paintedTerrain,mapFoeName,isMapBoss,encounterLabel,MOON,TOMB_FOES,ROAMING_TYPES,bolspockGroups,chestReward,fixedResources,registerDungeon,dungeonStage,dungeonForNPC:id=>dungeons.get(id),invalidateCollision:zone=>collisionCache.delete(zone),registerZone,VALE_ID,VALE_MINIBOSS,TOMB_ID,TOMB_BOSS,TOMB_TOKEN,NIGHTMOON_TOKEN,ISAAC,tombCrossSection,tombStage,encounterForLevel,visitZone,MINIBOSS_RESPAWN_MS,minibossRemaining,encounterAvailable,defeatMiniboss,WIDTH,HEIGHT,STEP,MAWLES_QUEST_POINTS,QUEST_POINTS_BY_ZONE,MAWLES_CAVE,ZONE_LEVELS,ENCOUNTER_COUNTS,RESOURCE_COUNTS,NPC_QUOTES,FRONTIER_NPCS,FRONTIER_QUEST_POINTS,FRONTIER_QUEST_BOSS_POINT,FRONTIER_GATE,frontierBoundary,REGIONS,HARVEST_PLANTS,PRODUCE_BY_ZONE,COOKING_MATERIALS,COACHES,coachArrival,PORTALS,portalArrival,RESOURCES,MATERIALS,MATERIAL_FAMILIES,FOES,ZONES,MINIBOSS,TAXORR_MINIBOSS,MINIBOSSES,BOLSPOCK_MINIBOSS,FRONTIER_MINIBOSS,dimensions,zoneAccess,enemyStats,enemyXP,walkable,lineClear,pathTo,approach,normalize,collect,getZone,generateZone,regenerate};
})(globalThis);
