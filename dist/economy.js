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
 'greater-energy':{id:'greater-energy',name:'Đại Linh Lộ',requiredLevel:50,icon:'✧',color:'#75b2dc',price:150,sell:75,type:'bonus',manaRestore:{min:19,max:38}},
 'crimson-heal':{id:'crimson-heal',name:'Hồng Hoàn Đan',requiredLevel:70,icon:'✚',color:'#c86d68',price:220,sell:110,type:'bonus',healing:{min:50,max:75,missingRatio:.06}},
 'crimson-energy':{id:'crimson-energy',name:'Hồng Linh Lộ',requiredLevel:70,icon:'✧',color:'#75b2dc',price:220,sell:110,type:'bonus',manaRestore:{min:26,max:39,missingRatio:.06}}
});
const COACH_FARE=50,RECALL_ITEM={id:'recall-stone',name:'Đá Hồi Thành',rarity:'Common',price:50,sell:25};
const FOODS={
 "vegetable-stew": {
  "name": "Thịt Hầm Rau Củ",
  "requiredLevel": 15,
  "effect": "foodStew",
  "description": "Tăng 8 Sức mạnh trong 2 lượt.",
  "statFlat": {
   "strength": 8
  },
  "ingredients": {
   "meat": 4,
   "potato": 2,
   "carrot": 1,
   "mineral-salt": 2,
   "pepper": 1
  }
 },
 "cabbage-chicken": {
  "name": "Gà Cuộn Bắp Cải",
  "requiredLevel": 15,
  "effect": "foodChicken",
  "description": "Tăng 8 Nội lực trong 2 lượt.",
  "statFlat": {
   "innerPower": 8
  },
  "ingredients": {
   "bird-meat": 3,
   "cabbage": 3,
   "garlic": 1,
   "mineral-salt": 2,
   "pepper": 1
  }
 },
 "grilled-skewers": {
  "name": "Cá Xiên Nướng",
  "requiredLevel": 15,
  "effect": "foodSkewers",
  "description": "Tăng 7.5% Tỉ lệ chí mạng và 10% Sát thương chí mạng trong 2 lượt.",
  "statFlat": {
   "critChance": 7.5,
   "critDamage": 10
  },
  "ingredients": {
   "fish": 3,
   "potato": 1,
   "pepper": 1,
   "garlic": 3,
   "wood": 1
  }
 },
 "stir-fried-greens": {
  "name": "Salad Rau Củ",
  "requiredLevel": 15,
  "effect": "foodGreens",
  "description": "Tăng 7 Giáp và 7 Kháng phép trong 2 lượt.",
  "statFlat": {
   "armor": 7,
   "magicResist": 7
  },
  "ingredients": {
   "potato": 2,
   "carrot": 2,
   "cabbage": 2,
   "mineral-salt": 2,
   "pepper": 1
  }
 },
 "roasted-meat": {
  "name": "Thịt Nướng",
  "requiredLevel": 30,
  "effect": "foodRoast",
  "description": "Tăng 15 Sức mạnh trong 2 lượt.",
  "statFlat": {
   "strength": 15
  },
  "ingredients": {
   "meat": 4,
   "tomato": 2,
   "lettuce": 2,
   "mineral-salt": 3,
   "potato": 2
  }
 },
 "honey-chicken": {
  "name": "Gà Nướng Mật Ong",
  "requiredLevel": 30,
  "effect": "foodHoneyChicken",
  "description": "Tăng 15 Nội lực trong 2 lượt.",
  "statFlat": {
   "innerPower": 15
  },
  "ingredients": {
   "bird-meat": 3,
   "honey": 2,
   "ginger": 2,
   "pepper": 2,
   "mineral-salt": 1,
   "garlic": 1
  }
 },
 "pepper-fish": {
  "name": "Cá Kho Tiêu",
  "requiredLevel": 30,
  "effect": "foodPepperFish",
  "description": "Tăng 12.5% Tỉ lệ chí mạng và 20% Sát thương chí mạng trong 2 lượt.",
  "statFlat": {
   "critChance": 12.5,
   "critDamage": 20
  },
  "ingredients": {
   "fish": 3,
   "pepper": 3,
   "ginger": 2,
   "garlic": 1,
   "mineral-salt": 2,
   "carrot": 2
  }
 },
 "fried-cabbage": {
  "name": "Bắp Cải Xào",
  "requiredLevel": 30,
  "effect": "foodCabbage",
  "description": "Tăng 12 Giáp và 12 Kháng phép trong 2 lượt.",
  "statFlat": {
   "armor": 12,
   "magicResist": 12
  },
  "ingredients": {
   "cabbage": 3,
   "garlic": 2,
   "ginger": 2,
   "tomato": 3,
   "pepper": 1,
   "mineral-salt": 3
  }
 },
 "field-ration": {
  "name": "Lương Khô",
  "requiredLevel": 30,
  "effect": "foodRation",
  "description": "Tăng 3 Nội năng và 3% Hút máu toàn phần trong 2 lượt.",
  "statFlat": {
   "internalEnergy": 3,
   "omniVamp": 3
  },
  "ingredients": {
   "rice-grain": 2,
   "corn": 5,
   "mineral-salt": 4
  }
 },
 "honey-wine": {
  "name": "Rượu Mật Ong",
  "requiredLevel": 30,
  "effect": "foodHoneyWine",
  "description": "Tăng 10% Sức mạnh và Nội lực, giảm 10 Chính xác trong 2 lượt. Phần giảm không khiến Chính xác xuống dưới 10.",
  "statFlat": {
   "accuracy": -10
  },
  "ingredients": {
   "honey": 5,
   "refined-sugar": 1
  },
  "statPercent": {
   "strength": 0.1,
   "innerPower": 0.1
  },
  "statFloor": {
   "accuracy": 10
  }
 },
 "bourbon": {
  "name": "Rượu Bourbon",
  "requiredLevel": 30,
  "effect": "foodBourbon",
  "description": "Tăng 4% Giảm thương, giảm 10 Né tránh trong 2 lượt. Phần giảm không khiến Né tránh xuống dưới 10.",
  "statFlat": {
   "damageReduction": 4,
   "evasion": -10
  },
  "ingredients": {
   "rice": 2,
   "corn": 3,
   "refined-sugar": 1
  },
  "statFloor": {
   "evasion": 10
  }
 }
};
Object.assign(FOODS,{"chicken-curry": {"name": "Cơm Cari Gà", "requiredLevel": 30, "effect": "foodCurry", "description": "Đòn đánh thường cận chiến trong 1.5m gây thêm sát thương Vật lý bằng 6% Máu đã mất của đối phương trong 2 lượt.", "ingredients": {"bird-meat": 3, "carrot": 2, "potato": 2, "rice-grain": 2, "mineral-salt": 2, "pepper": 2}, "attackBonus": {"meleeMissingPhysical": 0.06}}, "meat-sandwich": {"name": "Bánh Mỳ Kẹp Thịt", "requiredLevel": 30, "effect": "foodSandwich", "description": "Đòn đánh hoặc kỹ năng trúng đối thủ ở khoảng cách trên 1.5m gây thêm sát thương Phép bằng 4.5% Máu tối đa của đối phương trong 2 lượt.", "ingredients": {"meat": 3, "carrot": 1, "lettuce": 2, "tomato": 1, "mineral-salt": 1, "pepper": 1}, "attackBonus": {"rangedMaxMagic": 0.045}}, "fried-potatoes": {"name": "Khoai Tây Chiên", "requiredLevel": 15, "effect": "foodFries", "description": "Hồi ngay 10% Năng lượng đã mất. Tăng 5 Né tránh trong 2 lượt.", "ingredients": {"potato": 6, "mineral-salt": 2}, "statFlat": {"evasion": 5}, "foodMana": {"missingRatio": 0.1}}, "battered-fish": {"name": "Cá Tẩm Bột", "requiredLevel": 30, "effect": "foodBatteredFish", "description": "Tăng 2.5% Hút máu toàn phần và 10% hồi Máu nhận vào từ mọi nguồn trong 2 lượt.", "ingredients": {"fish": 4, "flour": 2, "mineral-salt": 1, "pepper": 1, "wood": 3}, "statFlat": {"omniVamp": 2.5}, "receivedHealing": 0.1}, "gin": {"name": "Rượu Gin", "requiredLevel": 40, "effect": "foodGin", "description": "Tăng 15% Giáp, Kháng phép và Né tránh; giảm 7.5% Sức mạnh và Nội lực trong 2 lượt.", "ingredients": {"juniper": 5, "lemon-leaf": 3, "refined-sugar": 2}, "statPercent": {"armor": 0.15, "magicResist": 0.15, "evasion": 0.15, "strength": -0.075, "innerPower": -0.075}}, "grape-wine": {"name": "Rượu Vang", "requiredLevel": 40, "effect": "foodWine", "description": "Hồi ngay 15% Máu tối đa. Giảm 3 Nội năng trong 2 lượt; phần giảm không khiến Nội năng xuống dưới 5 và không nâng chỉ số vốn thấp hơn 5.", "ingredients": {"grapes": 5, "refined-sugar": 2}, "statFlat": {"internalEnergy": -3}, "statFloor": {"internalEnergy": 5}, "foodHealing": {"maxRatio": 0.15}}, "mushroom-chicken": {"name": "Gà Xào Nấm", "requiredLevel": 40, "effect": "foodMushroomChicken", "description": "Hồi ngay 20–40 Máu. Tăng 18 Sức mạnh trong 2 lượt.", "ingredients": {"bird-meat": 5, "carrot": 3, "forest-mushroom": 3, "garlic": 2, "mineral-salt": 1}, "statFlat": {"strength": 18}, "foodHealing": {"min": 20, "max": 40}}, "sashimi": {"name": "Sashimi", "requiredLevel": 40, "effect": "foodSashimi", "description": "Hồi ngay 10–20 Năng lượng. Tăng 18 Nội lực trong 2 lượt.", "ingredients": {"fish": 4, "lemon": 4, "carrot": 1, "ginger": 2}, "statFlat": {"innerPower": 18}, "foodMana": {"min": 10, "max": 20}}});
Object.assign(FOODS,{"ginger-tea": {"name": "Trà Gừng", "requiredLevel": 30, "effect": "foodGingerTea", "description": "Hồi ngay 8–14 Năng lượng. Tăng 2 Nội năng trong 2 lượt.", "ingredients": {"energy-herb": 3, "ginger": 2, "refined-sugar": 1}, "foodMana": {"min": 8, "max": 14}, "statFlat": {"internalEnergy": 2}}, "honey-corn-cake": {"name": "Bánh Ngô Mật Ong", "requiredLevel": 35, "effect": "foodCornCake", "description": "Nhận Khiên Ảo bằng 8% Máu tối đa và tăng 5 Chính xác trong 2 lượt.", "ingredients": {"corn": 3, "flour": 2, "honey": 2}, "foodShield": 0.08, "statFlat": {"accuracy": 5}}, "dried-fruit-cookie": {"name": "Bánh Quy Quả Khô", "requiredLevel": 40, "effect": "foodFruitCookie", "description": "Hồi ngay 10–16 Năng lượng. Tăng 10% Sát thương chí mạng trong 2 lượt.", "ingredients": {"dried-fruit": 2, "flour": 2, "refined-sugar": 1, "honey": 1}, "foodMana": {"min": 10, "max": 16}, "statFlat": {"critDamage": 10}}, "mushroom-porridge": {"name": "Cháo Nấm Thanh Tâm", "requiredLevel": 40, "effect": "foodMushroomPorridge", "description": "Hồi ngay 25–40 Máu. Tăng 15% Kháng phép trong 2 lượt.", "ingredients": {"rice-grain": 2, "forest-mushroom": 3, "healing-herb": 2, "mineral-salt": 1}, "foodHealing": {"min": 25, "max": 40}, "statPercent": {"magicResist": 0.15}}});
for(const [id,food]of Object.entries(FOODS))ITEMS[id]={id,name:food.name,requiredLevel:food.requiredLevel,icon:'♨',color:'#b4d289',food:true,type:'bonus',sell:5,foodHealing:food.foodHealing,foodMana:food.foodMana,buffs:[{type:food.effect,food:true,turns:2,statPercent:food.statPercent,statFlat:food.statFlat,statFloor:food.statFloor,attackBonus:food.attackBonus,receivedHealing:food.receivedHealing,foodShield:food.foodShield}]};
const PREPARATION_RECIPES=Object.freeze([
 ...Object.entries(FOODS).map(([id,food])=>({id,kind:'cooking',requiredLevel:food.requiredLevel,ingredients:food.ingredients})),
 {id:'refined-sugar',kind:'cooking',outputKind:'material',requiredLevel:15,ingredients:{sugarcane:10}},
 {id:'rice-grain',kind:'cooking',outputKind:'material',requiredLevel:15,ingredients:{rice:10}},
 {id:'flour',kind:'cooking',outputKind:'material',requiredLevel:15,ingredients:{rice:5,'mineral-salt':2}},
 {id:'dried-fruit',kind:'cooking',outputKind:'material',requiredLevel:40,ingredients:{juniper:3,grapes:3}},
 ...Object.entries({heal:[3,'gem',1],energy:[3,'gem',1],'iron-heal':[5,'gem',3],'iron-energy':[5,'gem',3],'copper-heal':[7,'gem',5],'copper-energy':[7,'gem',5],'greater-heal':[7,'water-spirit',3],'greater-energy':[7,'water-spirit',3],
  'crimson-heal':[7,'void-crystal',3],'crimson-energy':[7,'void-crystal',3]})
 .map(([id,[herbs,raw,amount]])=>({id,kind:'alchemy',requiredLevel:Math.max(15,ITEMS[id].requiredLevel||1),ingredients:{[id.endsWith('heal')?'healing-herb':'energy-herb']:herbs,[raw]:amount}}))
]);
function preparationUnlocked(p,kind){const s=root.RemnantQuests?.state(p,kind==='cooking'?'cooking-introduction':'alchemy-introduction');return !!s&&['active','ready','completed'].includes(s.status);}
function preparationReason(p,id){const recipe=PREPARATION_RECIPES.find(r=>r.id===id);if(!recipe)return 'Công thức không hợp lệ.';if(!preparationUnlocked(p,recipe.kind))return 'Nhận nhiệm vụ hướng dẫn để mở khóa.';if(R.clampLevel(p.level)<recipe.requiredLevel)return `Yêu cầu Lv.${recipe.requiredLevel}.`;if(integer(recipe.outputKind==='material'?p.world?.materials?.[id]:p.consumables?.[id])>=MAX_COUNT)return 'Thành phẩm đã đạt số lượng tối đa.';if(Object.entries(recipe.ingredients).some(([key,amount])=>integer(p.world?.materials?.[key])<amount))return 'Chưa đủ nguyên liệu.';return '';}
function prepare(p,id){if(preparationReason(p,id))return false;const recipe=PREPARATION_RECIPES.find(r=>r.id===id);normalize(p);for(const [key,amount]of Object.entries(recipe.ingredients))p.world.materials[key]-=amount;if(recipe.outputKind==='material')p.world.materials[id]=integer(p.world.materials[id])+1;else p.consumables[id]++;if(recipe.outputKind!=='material')root.RemnantQuests.recordPreparation(p,recipe.kind);return true;}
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
const KNOWLEDGE_SCROLLS=Object.freeze(Object.fromEntries([25,75,200,500,2000].map((xp,i)=>{const tier=i+1,id='knowledge-scroll-'+tier;return [id,Object.freeze({id,tier,xp,name:'Cuộn Sách Tri Thức cấp '+tier,rarity:['Common','Uncommon','Rare','Epic','Legendary'][i]})];})));
const SCROLL_DROP_RATES=Object.freeze({normal:Object.freeze([.15,.06,.02]),miniboss:Object.freeze([.15,.35,.20])});
function scrollDrops(members,random=Math.random){const counts={};for(const member of members){const foe=root.RemnantWorld.FOES[member.type||member.foeType||member.id];if(!foe||foe.rank==='boss')continue;const rates=SCROLL_DROP_RATES[foe.rank==='miniboss'?'miniboss':'normal'],roll=Number(random());if(!Number.isFinite(roll)||roll<0||roll>=1)continue;let threshold=0;const index=rates.findIndex(chance=>(threshold+=chance)>roll);if(index>=0){const id='knowledge-scroll-'+(index+1);counts[id]=(counts[id]||0)+1;}}return Object.entries(counts).map(([id,amount])=>({kind:'scroll',id,amount}));}
function addScrolls(p,id,amount){
 if(!Object.hasOwn(KNOWLEDGE_SCROLLS,id))return;
 p.knowledgeScrolls[id]=Math.min(MAX_COUNT,integer(p.knowledgeScrolls[id])+integer(amount));
}
function scrollDetails(id){const item=KNOWLEDGE_SCROLLS[id];if(!item)return '';const rarity=root.RemnantProgression.RARITIES.find(r=>r.id===item.rarity);return `<div class="item-details">${detailHeading(item.name,I.consumable(id),`${item.rarity} · Vật phẩm tiêu thụ`,rarity.color)}<div class="item-primary"><div><span>Kinh nghiệm Đồng Hành</span><b>+${item.xp} XP</b></div></div><p class="item-description">Dùng tại hồ sơ Đồng Hành. Mỗi lần sử dụng tiêu hao 1 cuộn.</p></div>`;}
const MATERIAL_PRICES={wood:1,sandal:1,stone:1,copper:1};
function materialSellPrice(id){const W=root.RemnantWorld;return W?.MATERIALS[id]&&id!==W.MOON.residue.id&&id!==W.TOMB_TOKEN&&id!==W.NIGHTMOON_TOKEN&&id!=='tower-token'?1:0;}
const OMNI_TELEPORT_ITEM={id:'omni-teleport-stone',name:'Đá Dịch Chuyển Toàn Năng'};
function testTeleportDestinations(p){return p?.testServer===true?Object.values(root.RemnantWorld.ZONES).filter(z=>!z.dungeon?.retired).sort((a,b)=>(a.minLevel||1)-(b.minLevel||1)||a.name.localeCompare(b.name,'vi')):[];}
function omniTeleportDetails(){return `<div class="item-details">${detailHeading(OMNI_TELEPORT_ITEM.name,I.consumable(OMNI_TELEPORT_ITEM.id),'Vật phẩm thử nghiệm')}<p class="item-description">Dịch chuyển tới bất cứ bản đồ hoặc địa cung nào. Danh sách sắp theo cấp. Chỉ dùng ngoài chiến đấu, không tiêu hao.</p></div>`;}

const COMBINE_COSTS=Object.freeze({1:5,2:10,3:15,4:20,5:30}),COMBINE_RECIPES=[];
function addCombineRecipes(families){
 for(const family of families)for(let tier=1;tier<=5;tier++)COMBINE_RECIPES.push({id:`industrial-${family}-${tier}`,input:tier===1?family:`industrial-${family}-${tier-1}`,output:`industrial-${family}-${tier}`,amount:3,cost:COMBINE_COSTS[tier]});
}
addCombineRecipes(['wood','sandal','stone','copper','hide','gem','fine-hide','water-spirit']);
function combineReason(p,id){const recipe=COMBINE_RECIPES.find(r=>r.id===id);if(!recipe)return 'Không có công thức hợp thành này.';const bag=p.world?.materials||{};if(integer(bag[recipe.input])<recipe.amount)return 'Cần 3 nguyên liệu cùng loại và cùng cấp.';if(integer(bag[recipe.output])>=MAX_COUNT)return 'Nguyên liệu thành phẩm đã đạt số lượng tối đa.';if(integer(p.relz,0,MAX_RELZ)<recipe.cost)return 'Không đủ Relz.';return '';}
function combine(p,id){if(combineReason(p,id))return false;const r=COMBINE_RECIPES.find(r=>r.id===id),bag=p.world.materials;bag[r.input]=integer(bag[r.input])-r.amount;bag[r.output]=integer(bag[r.output])+1;p.relz=integer(p.relz,0,MAX_RELZ)-r.cost;root.RemnantAchievements.addCount(p,'materials');return true;}
const CRAFT_MAX_CHANCE=65;
const CRAFT_RARITIES=['Common','Uncommon','Rare','Epic','Legendary'];
const CRAFT_LEVEL_GROUPS=[[5,10],[15,20],[25,30],[35,40],[45,50],[55,60],[65]],CRAFT_LEVELS=CRAFT_LEVEL_GROUPS.flat();
const CRAFT_COSTS={weapon:{levels:CRAFT_LEVELS,inputs:[{family:'wood',amount:3},{family:'stone',amount:3}]},helmet:{levels:CRAFT_LEVELS,inputs:[{family:'hide',amount:2},{family:'stone',amount:3}]},armor:{levels:CRAFT_LEVELS,inputs:[{family:'hide',amount:3},{family:'stone',amount:4}]},gloves:{levels:CRAFT_LEVELS,inputs:[{family:'hide',amount:3},{family:'wood',amount:2}]},boots:{levels:CRAFT_LEVELS,inputs:[{family:'hide',amount:3},{family:'wood',amount:2}]},ring:{levels:CRAFT_LEVELS,inputs:[{family:'gem',amount:4},{family:'stone',amount:1}]},necklace:{levels:CRAFT_LEVELS,inputs:[{family:'gem',amount:4},{family:'stone',amount:1}]}};
const HIGH_LEVEL_CRAFT_MATERIALS={wood:'sandal',stone:'copper',hide:'fine-hide',gem:'water-spirit'};
function registerMoonRecipes(moon){
 addCombineRecipes(Object.values(moon.families));
 for(let lv=moon.minLevel;lv<=moon.maxLevel;lv+=10){
  CRAFT_LEVEL_GROUPS.push([lv,lv+5]);CRAFT_LEVELS.push(lv,lv+5);
 }
}
function equipmentMaterials(item){
 const inputs=CRAFT_COSTS[item?.slot]?.inputs||[];
 const moon=root.RemnantWorld.MOON;
 if(moon.enabled&&item?.requiredLevel>=moon.minLevel&&item.requiredLevel<=moon.maxLevel)
  return inputs.map(input=>({...input,family:moon.families[input.family]}));
 return item?.requiredLevel>=40
  ?inputs.map(input=>({...input,family:HIGH_LEVEL_CRAFT_MATERIALS[input.family]||input.family}))
  :inputs;
}
const craftRecipes=()=>root.RemnantProgression.standardItems().filter(i=>i.rarity==='Common'&&CRAFT_COSTS[i.slot]?.levels.includes(i.requiredLevel)).map(i=>({id:i.templateId,name:i.name,templateId:i.templateId,slot:i.slot,level:i.requiredLevel,classes:i.classes,inputs:equipmentMaterials(i),
 ...(i.requiredLevel>=root.RemnantWorld.MOON.minLevel?{fixedCost:root.RemnantWorld.MOON.residue}:{}),price:Math.floor(i.price*.75)}));
const weaponRecipes=()=>craftRecipes().filter(r=>r.slot==='weapon');
const DISASSEMBLY_TIERS={Common:1,Uncommon:2,Rare:3,Epic:4,Legendary:5};
function disassemblyMaterials(item){const tier=DISASSEMBLY_TIERS[item?.rarity];return tier?equipmentMaterials(item).map(input=>`industrial-${input.family}-${tier}`):[];}
function disassembleReason(p,id){const P=root.RemnantProgression,item=P.ownedItems(p).find(i=>i.id===id);if(!item)return 'Không có trang bị này trong túi.';if(item.rarity==='Mythic')return 'Chưa hỗ trợ phân giải trang bị Mythic.';const reserved=Number(Object.values(p.equipment||{}).includes(id));if(P.quantity(p,id)<=reserved)return 'Tháo trang bị trước khi phân giải.';const materials=disassemblyMaterials(item);if(!materials.length)return 'Chưa có công thức phân giải này.';if(materials.some(id=>integer(p.world?.materials?.[id])>=MAX_COUNT))return 'Nguyên liệu thành phẩm đã đạt số lượng tối đa.';return '';}
function disassemble(p,id,random=Math.random){if(disassembleReason(p,id))return null;const P=root.RemnantProgression,item=P.ownedItems(p).find(i=>i.id===id),choices=disassemblyMaterials(item),roll=Number(random());if(!Number.isFinite(roll))return null;const material=choices[Math.floor(Math.max(0,Math.min(.999999999,roll))*choices.length)],count=P.quantity(p,id);if(count===1)delete p.gearCounts[id];else p.gearCounts[id]=count-1;p.world||={};p.world.materials||={};p.world.materials[material]=integer(p.world.materials[material])+1;return {id:material,amount:1,name:root.RemnantWorld.MATERIALS[material].name};}
const TRANSFER_COST=1000;
const ownedGear=(p,id)=>root.RemnantProgression.ownedItems(p).find(i=>i.id===id);
function nextEnhancementSerial(p){const P=root.RemnantProgression;return Object.keys(p.gearCounts||{}).reduce((max,id)=>Math.max(max,P.enhancedItem(id)?.enhancementSerial||0),integer(p.enhancementSerial,0,999999999))+1;}
function enhancementPreview(item,level=(item?.enhancementLevel||0)+1){const P=root.RemnantProgression,base=item?.basePrimary||item?.primary;if(!base||!Number.isInteger(level)||level<0||level>12)return null;return {...item,enhancementLevel:level,primary:P.enhancementPrimary(base,level)};}
function enhanceReason(p,id){const item=ownedGear(p,id);if(!item)return 'Chọn trang bị trong túi để cường hóa.';if((item.enhancementLevel||0)>=12)return 'Trang bị đã đạt cường hóa tối đa +12.';const step=root.RemnantProgression.ENHANCEMENT_LEVELS[(item.enhancementLevel||0)+1];if(integer(p.relz,0,MAX_RELZ)<step.cost)return 'Không đủ Relz.';if(!item.enhancementLevel&&nextEnhancementSerial(p)>999999999)return 'Đã đạt giới hạn lưu trang bị cường hóa.';return '';}
// Re-key exactly one copy. Unchanged copies keep their original affixes and level.
function replaceGearCopy(p,item,id){
 const P=root.RemnantProgression;
 const count=P.quantity(p,item.id);if(count===1)delete p.gearCounts[item.id];else p.gearCounts[item.id]=count-1;
 id=P.distinctGearId(p,id);p.gearCounts[id]=1;
 for(const [slot,worn]of Object.entries(p.equipment||{}))if(worn===item.id)p.equipment[slot]=id;
 return id;
}
function setEnhancement(p,item,level){
 const P=root.RemnantProgression,baseId=item.enhancementBaseId||item.id;
 const serial=level?(item.enhancementSerial||nextEnhancementSerial(p)):0;
 let id=level?`${baseId}~enh-${serial}-${level}`:baseId;
 id=replaceGearCopy(p,item,id);
 if(level)p.enhancementSerial=Math.max(integer(p.enhancementSerial),serial);
 return P.enhancedItem(id)||ownedGear(p,id);
}
function enhance(p,id,random=Math.random){
 if(enhanceReason(p,id))return null;const P=root.RemnantProgression,item=ownedGear(p,id),step=P.ENHANCEMENT_LEVELS[(item.enhancementLevel||0)+1],roll=Number(random());if(!Number.isFinite(roll)||roll<0||roll>=1)return null;
 p.relz-=step.cost;const success=roll*100<step.chance;
 return {success,cost:step.cost,item:success?setEnhancement(p,item,step.level):item};
}
function transferReason(p,sourceId,targetId){
 const source=ownedGear(p,sourceId),target=ownedGear(p,targetId);
 if(!source?.enhancementLevel)return 'Chọn trang bị nguồn đã cường hóa.';
 if(!target)return 'Chọn trang bị đích trong túi.';
 if(source.id===target.id)return 'Chọn hai trang bị khác nhau.';
 if(source.slot!==target.slot)return 'Hai trang bị phải cùng loại.';
 if(target.enhancementLevel)return 'Chỉ có thể chuyển dịch vào trang bị +0.';
 if(root.RemnantProgression.quantity(p,source.enhancementBaseId)-Number(target.id===source.enhancementBaseId)>=MAX_COUNT)return 'Trang bị nguồn +0 đã đạt số lượng tối đa trong túi.';
 if(integer(p.relz,0,MAX_RELZ)<TRANSFER_COST)return 'Không đủ Relz.';
 if(!target.enhancementLevel&&nextEnhancementSerial(p)>999999999)return 'Đã đạt giới hạn lưu trang bị cường hóa.';
 return '';
}
function transferEnhancement(p,sourceId,targetId){
 if(transferReason(p,sourceId,targetId))return null;const source=ownedGear(p,sourceId),target=ownedGear(p,targetId),level=source.enhancementLevel-(source.enhancementLevel>=7?1:0);
 p.relz-=TRANSFER_COST;const result=setEnhancement(p,target,level),reset=setEnhancement(p,source,0);
 return {source:reset,target:result,level,cost:TRANSFER_COST};
}
const REFINE_COST=200;
function refundFor(item){
 const levels=root.RemnantProgression.ENHANCEMENT_LEVELS;
 return Math.floor(levels.slice(1,(item?.enhancementLevel||0)+1).reduce((total,s)=>total+s.cost,0)*.75);
}
function refineReason(p,item,mode,index){
 const P=root.RemnantProgression;
 if(!item)return 'Chọn một trang bị.';
 if(mode==='reset'){
  if(!item.enhancementLevel)return 'Chọn trang bị đã cường hóa.';
  if(P.quantity(p,item.enhancementBaseId)>=MAX_COUNT)return 'Túi đã đủ số lượng trang bị +0.';
  return !p.testServer&&p.relz+refundFor(item)>MAX_RELZ?'Không đủ chỗ nhận Relz.':'';
 }
 if(!['replace','value'].includes(mode)||item.rarity==='Common')return 'Yêu cầu trang bị từ Uncommon trở lên.';
 const line=item.affixes[index];
 if(!Number.isInteger(index)||!line)return 'Chọn một chỉ số phụ.';
 const {max,scale}=P.affixBounds(P.AFFIX_POOL.find(a=>a.stat===line.stat),item.rarity);
 if(mode==='value'&&Math.round(line.value*scale)>=max)return 'Chỉ số đã đạt tối đa, không thể tinh luyện thêm.';
 return integer(p.relz,0,MAX_RELZ)<REFINE_COST?'Không đủ Relz.':'';
}
function refine(p,id,mode,index,random=Math.random){
 const P=root.RemnantProgression,item=ownedGear(p,id);
 if(refineReason(p,item,mode,index))return null;
 if(mode==='reset'){
  const refund=refundFor(item),reset=setEnhancement(p,item,0);
  p.relz+=refund;
  return {item:reset,refund};
 }
 const line=item.affixes[index],same=mode==='value';
 const pool=P.AFFIX_POOL.filter(d=>same?d.stat===line.stat:!item.affixes.some(a=>a.stat===d.stat));
 const def=same?pool[0]:pool[Math.floor(random()*pool.length)];
 if(!def)return null;
 const {min,max,scale}=P.affixBounds(def,item.rarity);
 // Skip the old tick uniformly, without retrying a roll.
 const roll=random();
 if(!(roll>=0&&roll<1))return null;
 let tick=min+Math.floor(roll*(max-min+(same?0:1)));
 if(same&&tick>=Math.round(line.value*scale))tick++;
 const next=P.withAffixes(item,item.affixes.map((a,i)=>i===index?{stat:def.stat,value:tick/scale}:a));
 if(!next||P.quantity(p,next.id)>=MAX_COUNT)return null;
 const key=replaceGearCopy(p,item,next.id);
 p.relz-=REFINE_COST;
 return {item:key===next.id?next:ownedGear(p,key),before:line,after:next.affixes[index]};
}
function craftChances(firstTier,secondTier){if(!Number.isInteger(firstTier)||!Number.isInteger(secondTier)||firstTier<1||firstTier>5||secondTier<1||secondTier>5)return [];const high=Math.max(firstTier,secondTier),low=Math.min(firstTier,secondTier);if(high===1)return [{rarity:'Common',chance:100}];const top=CRAFT_MAX_CHANCE*low/high,total=2**(high-1)-1,out=CRAFT_RARITIES.slice(0,high).map((rarity,i)=>({rarity,chance:i===high-1?top:Math.min(CRAFT_MAX_CHANCE,(100-top)*2**i/total)}));out[0].chance=100-out.slice(1).reduce((sum,r)=>sum+r.chance,0);return out;}
function craftReason(p,id,firstTier,secondTier){const recipe=craftRecipes().find(r=>r.id===id);if(!recipe)return 'Chưa có công thức chế tạo này.';if(!craftChances(firstTier,secondTier).length)return 'Chọn cấp nguyên liệu từ 1 đến 5.';const tiers=[firstTier,secondTier];if(recipe.inputs.some((input,i)=>integer(p.world?.materials?.[`industrial-${input.family}-${tiers[i]}`])<input.amount))return 'Không đủ nguyên liệu ở các cấp đã chọn.';if(recipe.fixedCost&&integer(p.world?.materials?.[recipe.fixedCost.id])<recipe.fixedCost.amount)return 'Cần '+recipe.fixedCost.amount+' Tàn Dư Thần Tinh.';if(integer(p.relz,0,MAX_RELZ)<recipe.price)return 'Không đủ Relz.';const P=root.RemnantProgression;if(craftChances(firstTier,secondTier).some(r=>P.quantity(p,P.standardId(recipe.templateId,r.rarity))>=MAX_COUNT))return 'Trang bị thành phẩm đã đạt số lượng tối đa.';return '';}
function craft(p,id,firstTier,secondTier,random=Math.random){if(craftReason(p,id,firstTier,secondTier))return null;const recipe=craftRecipes().find(r=>r.id===id),chances=craftChances(firstTier,secondTier),roll=Number(random());if(!Number.isFinite(roll))return null;const value=Math.max(0,Math.min(.999999999,roll))*100;let threshold=0;const rarity=chances.find(r=>(threshold+=r.chance)>value)?.rarity||chances.at(-1).rarity,item=root.RemnantProgression.standardItems().find(i=>i.templateId===recipe.templateId&&i.rarity===rarity);if(!item)return null;const result=root.RemnantProgression.rollCraftedItem(p,item,random);if(!result)return null;const bag=p.world.materials,tiers=[firstTier,secondTier];recipe.inputs.forEach((input,i)=>{const id=`industrial-${input.family}-${tiers[i]}`;bag[id]=integer(bag[id])-input.amount;});if(recipe.fixedCost)bag[recipe.fixedCost.id]-=recipe.fixedCost.amount;p.relz=integer(p.relz,0,MAX_RELZ)-recipe.price;p.gearCounts||={};const piece=root.RemnantProgression.distinctGearId(p,result.id);p.gearCounts[piece]=1;if(result.crafted)p.craftSerial=result.craftSerial;root.RemnantAchievements.addCount(p,'gear');return piece===result.id?result:ownedGear(p,piece);}
const MATERIAL_DROPS={silverlion:{zone:'mawles',id:'hide',min:3,max:5},monkey:{zone:'mawles',id:'hide',min:3,max:5},flowerchomper:{zone:'mawles',id:'gem',min:3,max:5},wolf:{zone:'irrowa',id:'hide'},crocodile:{zone:'taxorr',id:'hide'},bat:{zone:'taxorr',id:'hide'},bird:{zone:'bolspock',id:'hide'},shaman:{zone:'irrowa',id:'gem'},darktree:{zone:'taxorr',id:'gem'},darkSorcerer:{zone:'bolspock',id:'gem'},leopard:{zone:'frontier',id:'hide',min:2,max:4,chance:.75},greatBear:{zone:'frontier',id:'hide',min:2,max:5,chance:.8},bearCub:{zone:'frontier',id:'hide',min:2,max:5,chance:.8}};
Object.assign(MATERIAL_DROPS,{
 hydraulicMachine:{zone:'abandoned-factory',choices:['copper','water-spirit'],min:1,max:2,chance:.5},
 madMachine:{zone:'abandoned-factory',choices:['copper','water-spirit'],min:1,max:2,chance:.5},
 arcaneMachine:{zone:'abandoned-factory',choices:['copper','water-spirit'],min:1,max:2,chance:.5},
 stormWolf:{zone:'south-outskirts',id:'beast-hide',min:1,max:3},
 emberBoar:{zone:'south-outskirts',id:'beast-hide',min:1,max:3},
 riftEye:{zone:'south-outskirts',id:'void-crystal',min:1,max:3},
 stoneChild:{zone:'south-outskirts',id:'void-crystal',min:1,max:3},
 thunderGuard:{zone:'south-outskirts',id:'void-crystal',min:1,max:3},
 westTamer:{zone:'west-relay',id:'fine-hide',min:2,max:4},
 westHexer:{zone:'west-relay',id:'water-spirit',min:2,max:4},
 westBreaker:{zone:'west-relay',id:'copper',min:2,max:4},
 shadowLeopard:{zone:'beast-vale',id:'fine-hide',min:2,max:5},
 blackWolf:{zone:'beast-vale',id:'fine-hide',min:2,max:5},
 venomScorpion:{zone:'mawles-cave-depths',id:'fine-hide',min:2,max:5},
 venomSpider:{zone:'mawles-cave-depths',id:'water-spirit',min:2,max:5},
 stormRaptor:{zone:'beast-vale',id:'water-spirit',min:2,max:5},
 caveBear:[{zone:'mawles-cave',id:'hide'},{zone:'mawles-cave-depths',id:'hide'}],
 caveApe:{zone:'mawles-cave',id:'hide'},
 venomCobra:{zone:'mawles-cave',id:'gem'}
});
function bossRemnant(zoneId,type,level){
 const W=root.RemnantWorld;
 if(!W.MOON.enabled||!(level>=W.MOON.minLevel))return null;
 const zone=W.ZONES[zoneId];
 if(!zone)return null;
 if(zone.dungeon)return (zone.dungeon.boss===type||zone.tower&&root.RemnantTower.bosses.includes(type))?W.MOON.residue:null;
 const leader=W.MINIBOSSES[zoneId]?.members[0];
 return W.FOES[type]?.rank==='boss'||(leader?.type===type&&leader.level>=W.MOON.minLevel)?W.MOON.residue:null;
}
function materialDrops(members,zoneId,random=Math.random){
 const counts={};
 // Called once per rewarded victory on each player's own save, including party catch-up.
 for(const {type,level} of members){
  const rule=bossRemnant(zoneId,type,level);
  if(rule){counts[rule.id]=R.rollInt(rule.min,rule.max,random);break;}
 }
 for(const member of members)for(const rule of [].concat(MATERIAL_DROPS[member.type]||[])){
  if(rule.zone!==zoneId||rule.chance!==undefined&&random()>=rule.chance)continue;
  const id=rule.choices?rule.choices[R.rollInt(0,rule.choices.length-1,random)]:rule.id;
  for(const material of [].concat(id))counts[material]=(counts[material]||0)+R.rollInt(rule.min||1,rule.max||3,random);
 }
 for(const member of members)for(const rule of COOKING_DROPS[member.type]||[]){
  if(rule.zone!==zoneId||rule.chance!==undefined&&random()>=rule.chance)continue;
  counts[rule.id]=(counts[rule.id]||0)+R.rollInt(rule.min,rule.max,random);
 }
 for(const member of members)if(zoneId==='veyrath'&&member.type==='vaulden'){const roll=random(),ids=roll<.35?['fish']:roll<.7?['water-spirit']:['fish','water-spirit'];for(const id of ids)counts[id]=(counts[id]||0)+R.rollInt(2,5,random);}
 return Object.entries(counts).map(([id,amount])=>({kind:'material',id,amount}));
}
const COOKING_DROPS={};
function foodDrops(zone,types,id,min,max,chance){for(const type of types){COOKING_DROPS[type]||=[];COOKING_DROPS[type].push({zone,id,min,max,...(chance===undefined?{}:{chance})});}}
// Flesh is classified independently from hide/gem drops; herb drops remain additive.
foodDrops('irrowa',['wolf'],'meat',1,2);foodDrops('irrowa',['alpha'],'meat',2,5);foodDrops('irrowa',['shaman'],'healing-herb',1,2);
foodDrops('taxorr',['crocodile'],'meat',1,2);foodDrops('taxorr',['bat'],'bird-meat',1,2);foodDrops('taxorr',['darktree'],'healing-herb',1,2);foodDrops('taxorr',['krokk'],'meat',2,5);
foodDrops('bolspock',['bird','bat'],'bird-meat',1,2);foodDrops('bolspock',['darkSorcerer'],'energy-herb',1,2);foodDrops('bolspock',['racule'],'bird-meat',2,5);
foodDrops('frontier',['leopard','bearCub'],'meat',1,2);foodDrops('frontier',['greatBear'],'meat',2,5);
foodDrops('mawles',['monkey','silverlion'],'meat',1,2);foodDrops('mawles',['flowerchomper'],'healing-herb',1,3);
foodDrops('mawles-cave',['caveBear','caveApe','venomCobra'],'meat',1,2);foodDrops('mawles-cave-depths',['caveBear','venomScorpion','venomSpider'],'meat',1,2);foodDrops('mawles-cave-depths',['venomScorpion','venomSpider'],'energy-herb',1,3);
foodDrops('beast-vale',['shadowLeopard','blackWolf','littleScorpion'],'meat',1,2);foodDrops('beast-vale',['greatScorpion'],'meat',2,5);foodDrops('beast-vale',['stormRaptor'],'bird-meat',1,2);
for(const [zone,types]of Object.entries({irrowa:['bandit'],taxorr:['lumberjack'],bolspock:['poisonSoldier'],frontier:['frontierThief','frontierInfantry'],'beast-vale':['mutantCrab'],'dungeon-30-4-lake-tomb':['tombDigger','tombBrawler','tombThief'],'lake-tomb':['tombDigger','tombBrawler','tombThief']}))foodDrops(zone,types,'fish',1,2,.6);
for(const zone of ['mawles-cave','mawles-cave-depths'])foodDrops(zone,['caveBear'],'honey',1,2,.35);
foodDrops('beast-vale',['stormRaptor','shadowLeopard'],'honey',1,2,.35);
foodDrops('beast-vale',['shadowLeopard','stormRaptor'],'energy-herb',1,2,.5);
foodDrops('beast-vale',['blackWolf','mutantCrab'],'healing-herb',1,2,.5);
foodDrops('veyrath',['ironBoar'],'meat',1,2);foodDrops('veyrath',['ashVulture'],'bird-meat',1,2);foodDrops('veyrath',['lostSentinel'],'fish',1,2);
foodDrops('veyrath',['ashVulture'],'healing-herb',1,3,.5);
foodDrops('west-relay',['westTamer'],'meat',1,3,.8);
foodDrops('west-relay',['westTamer'],'honey',1,2,.25);
foodDrops('west-relay',['westHexer'],'energy-herb',1,3,.5);
foodDrops('west-relay',['westHexer'],'healing-herb',1,3,.3);
foodDrops('west-relay',['westBreaker'],'fish',1,3,.6);
foodDrops('west-relay',['westBreaker'],'healing-herb',1,3,.4);
// Coastal catches and provisions. Each ingredient rolls independently per defeated foe.
foodDrops('east-coast',['tideCrab'],'fish',1,2,.6);
foodDrops('east-coast',['tideCrab'],'mineral-salt',1,3,.5);
foodDrops('east-coast',['sandRay'],'fish',1,3);
foodDrops('east-coast',['reefSiren'],'energy-herb',1,3,.5);
foodDrops('east-coast',['reefSiren'],'fish',1,2,.4);
foodDrops('east-coast',['ghostSailor'],'pepper',1,2,.5);
foodDrops('east-coast',['ghostSailor'],'lemon',1,2,.35);
foodDrops('east-coast',['orven'],'fish',2,5);
foodDrops('east-coast',['orven'],'lemon',1,3,.6);
foodDrops('east-coast',['orven'],'pepper',1,3,.5);
// Woodland game, mushrooms and energy-rich plants near the tower.
foodDrops('south-outskirts',['stormWolf','emberBoar'],'meat',1,3,.8);
foodDrops('south-outskirts',['stormWolf'],'energy-herb',1,2,.35);
foodDrops('south-outskirts',['emberBoar'],'forest-mushroom',1,2,.5);
foodDrops('south-outskirts',['riftEye'],'forest-mushroom',1,2,.35);
foodDrops('south-outskirts',['riftEye'],'healing-herb',1,3,.5);
foodDrops('south-outskirts',['stoneMother'],'mineral-salt',2,4);
foodDrops('south-outskirts',['stoneChild'],'mineral-salt',1,2,.45);
foodDrops('south-outskirts',['thunderGuard'],'mineral-salt',1,3,.5);
foodDrops('south-outskirts',['thunderGuard'],'energy-herb',1,2,.4);
MATERIAL_DROPS.ironBoar={zone:'veyrath',id:'fine-hide',min:2,max:5};MATERIAL_DROPS.ashVulture={zone:'veyrath',id:'fine-hide',min:2,max:5};MATERIAL_DROPS.waterEffigy={zone:'veyrath',id:'water-spirit',min:2,max:5};
const integer=(n,fallback=0,max=MAX_COUNT)=>Number.isFinite(Number(n))?Math.min(max,Math.max(0,Math.floor(Number(n)))):fallback;
function normalize(p){for(const id of Object.keys(root.RemnantWorld?.MATERIALS||{}))if(materialSellPrice(id))MATERIAL_PRICES[id]=1;if(p.testServer===true)Object.defineProperty(p,'relz',{enumerable:true,configurable:true,get:()=>999999999,set:()=>{}});else p.relz=p.relz===undefined?100:integer(p.relz,0,MAX_RELZ);p.consumables=Object.fromEntries(Object.keys(ITEMS).map(id=>[id,integer(p.consumables?.[id])]));p.recallStones=integer(p.recallStones);p.companionTokens=integer(p.companionTokens);p.recallCoachId=root.RemnantWorld?.COACHES?.[p.recallCoachId]?p.recallCoachId:'coach-solgaard';p.knowledgeScrolls=Object.fromEntries(Object.keys(KNOWLEDGE_SCROLLS).map(id=>[id,integer(p.knowledgeScrolls?.[id])]));p.itemLoadout=Array.from({length:4},(_,i)=>ITEMS[p.itemLoadout?.[i]]?p.itemLoadout[i]:null);delete p.soldEquipment;if(!p.gearCounts||typeof p.gearCounts!=='object'||Array.isArray(p.gearCounts))p.gearCounts={};root.RemnantProgression.splitGearStacks(p);return p;}
const format=n=>integer(n,0,MAX_RELZ).toLocaleString('en-US');
function walletHTML(n,id=''){n=integer(n,0,MAX_RELZ);const digits=String(n).padStart(12,'0'),first=n?12-String(n).length:12;let muted='',active='';for(let i=0;i<12;i++){const chunk=(i&&i%3===0?',':'')+digits[i];if(i<first)muted+=chunk;else active+=chunk;}return `<span class="wallet-content" role="img" aria-label="Relz ${format(n)}"><svg class="coin-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#e7be58" stroke="#a7782e" stroke-width="1.5"/><circle cx="12" cy="12" r="7.5" fill="none" stroke="#fff0b4"/><path d="M9 17V7h3.5a3 3 0 0 1 0 6H9m3-1 4 5" fill="none" stroke="#80551f" stroke-width="2"/></svg><span class="wallet-label">Relz</span><strong ${id?`id="${id}"`:''} class="wallet-digits" aria-hidden="true"><span class="wallet-muted">${muted}</span><span>${active}</span></strong></span>`;}
function itemHTML(id){return ITEMS[id]?consumableDetails(id):'';}
function detailHeading(name,icon,meta,color='#ffffff',equipped=false){return `<div class="item-detail-heading"><span class="item-avatar large" style="--rarity:${color}">${icon}${equipped?'<i class="equipped-dot" aria-label="Đang trang bị"></i>':''}</span><div><span class="rarity-name" style="--rarity:${color}">${R.escapeHTML(name)}</span><p>${meta}</p></div></div>`;}
function gearHTML(item,{equipped=false,preview=false}={}){const P=root.RemnantProgression,slot=P.SLOTS.find(s=>s.id===item.slot),rarity=P.RARITIES.find(r=>r.id===item.rarity);return `<div class="item-details">${detailHeading(item.name,I.gear(item),`${item.rarity} · ${slot.name} · Lv.${item.requiredLevel||1}`,rarity.color,equipped)}<div class="item-class-rule">${item.classes.length===6?'Mọi class':item.classes.join(' / ')}</div><div class="item-primary">${Object.keys(item.primary).map(key=>`<div><span>${P.labels[key]}</span><b>+${P.formatGearStat(item,key)}</b></div>`).join('')}</div>${rarity.lines?`<div class="item-affixes"><span class="detail-label">CHỈ SỐ THÊM${preview?(item.setId?' NGẪU NHIÊN':''):` · ${item.affixes.length+Number(!!item.special)} DÒNG`}</span>${preview?`<p>${rarity.basicLines} chỉ số thêm</p>${rarity.specialLines?'<div class="item-special"><p>1 chỉ số đặc biệt thêm</p></div>':''}`:`${item.affixes.map(affix=>`<p>${P.affixText(affix)}</p>`).join('')}${item.special?`<div class="item-special"><b>✦ ${P.CORE_EFFECTS[item.special.effect].name}</b><p>${P.specialText(item.special)}</p></div>`:''}`}</div>`:'<p class="no-affixes">Không có dòng chỉ số thêm.</p>'}${item.setName?tombSetBonusesHTML(item):''}</div>`;}
function potionEffect(item){
 const range=item.healing||item.manaRestore,resource=item.healing?'Máu':'Năng lượng';
 const bonus=range.missingRatio?' + '+range.missingRatio*100+'% '+resource+' đã mất':'';
 return range.min+'–'+range.max+' '+resource+bonus;
}
function consumableDetails(id){const i=ITEMS[id];if(i.food)return `<div class="item-details">${detailHeading(i.name,avatar(id),`Common · Món ăn · Bonus Action · Lv.${i.requiredLevel}`)}<div class="item-class-rule"><i class="resource-icon bonus-diamond"></i> Bản thân · Không tốn Năng lượng</div><p class="item-description">${FOODS[id].description}</p><p class="item-description">Chỉ nhận hiệu ứng từ 1 món ăn. Dùng món khác thay thế hiệu ứng cũ; dùng lại cùng món làm mới thời hạn. Tiêu hao 1 vật phẩm khi xác nhận sử dụng.</p></div>`;return `<div class="item-details">${detailHeading(i.name,avatar(id),`Common · Vật phẩm tiêu thụ · Bonus Action · Lv.${i.requiredLevel||1}`)}<div class="item-class-rule"><i class="resource-icon bonus-diamond"></i> Bản thân · Không tốn Năng lượng</div><div class="item-primary"><div><span>${i.healing?'Hồi phục':'Khôi phục'}</span><b>${potionEffect(i)}</b></div></div><p class="item-description">Tiêu hao 1 vật phẩm khi xác nhận sử dụng.</p></div>`;}
function materialDetails(id,r){const recipe=COMBINE_RECIPES.find(x=>x.output===id),input=recipe&&root.RemnantWorld.MATERIALS[recipe.input];return `<div class="item-details">${detailHeading(r.name,I.material(id),`${r.rarity||'Common'} · Nguyên liệu${r.tier?' chế tạo · Cấp '+r.tier:''}`,root.RemnantProgression.RARITIES.find(x=>x.id===(r.rarity||'Common')).color)}<div class="item-class-rule">${recipe?`Hợp thành tại lò rèn từ 3 ${R.escapeHTML(input.name)}.`:R.escapeHTML(r.description||'Thu thập khi thám hiểm.')}</div>${r.tier?`<p class="item-description">${r.tier<5?'Dùng 3 nguyên liệu này để hợp thành nguyên liệu cùng loại cấp '+(r.tier+1)+'.':'Đã đạt cấp hợp thành tối đa 5.'}</p>`:''}${materialSellPrice(id)?`<div class="item-primary"><div><span>Giá bán / đơn vị</span><b>${materialSellPrice(id)} Relz</b></div></div>`:''}</div>`;}

const gearSellPrice=item=>Math.floor(item.price/2);
const NORMAL_GEAR_DROP_CHANCE=.2,MINIBOSS_GEAR_COUNT=[2,4];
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
 weapon:[30,'stone',2],helmet:[22,'hide',1],armor:[30,'wood',2],
 gloves:[18,'hide',1],boots:[18,'hide',1],ring:[12,'gem',1],necklace:[12,'gem',1]
};
function tombExchangeRequirements(item){
 if(!item?.setId)return [];
 const W=root.RemnantWorld;
 const [tokens,baseFamily,baseAmount]=TOMB_EXCHANGE_COSTS[item.slot];
 // Lv50 and Lv70 share the same per-slot quantities.
 const amount=baseAmount+(item.setTier>=50?1:0);
 const [token,family]=item.setTier===70
  ?[root.RemnantTower.token,W.MOON.families[baseFamily]]
  :item.setTier===50?[W.NIGHTMOON_TOKEN,HIGH_LEVEL_CRAFT_MATERIALS[baseFamily]]
  :[W.TOMB_TOKEN,baseFamily];
 const costs=[{id:token,amount:tokens}];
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
 return `<div class="tomb-set-bonuses"><span class="detail-label">BỘ ${R.escapeHTML(item.setName.toLocaleUpperCase('vi'))} · Lv${item.setTier||30}–${(item.setTier||30)+5}</span><ul>${P.tombSetBonuses(item.setId,item.setTier).map(bonus=>`<li><b>${bonus.count} món</b> +${bonus.value}% ${bonus.stats.map(stat=>P.labels[stat]).join(' và ')}</li>`).join('')}</ul></div>`;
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
   const tier=Math.max(...Object.values(ITEMS).filter(i=>!i.food&&(i.requiredLevel||1)<=level).map(i=>i.requiredLevel||1));
   const potions=Object.values(ITEMS).filter(i=>!i.food&&(i.requiredLevel||1)===tier);
   return Array.from({length:gold?roll(2,3):roll(1,2)},()=>({kind:'item',id:randomEntry(potions,random).id,amount:1}));
  }
  const materials=Object.entries(root.RemnantWorld.MATERIALS).filter(([,item])=>item.tier>=1&&item.tier<=3);
  return Array.from({length:roll(1,3)},()=>({kind:'material',id:randomEntry(materials,random)[0],amount:1}));
 });
 return {relz,drops};
}
const TOMB_BATTLE={tokens:[1,2],bossTokens:[7,10],gear:[1,3],scrolls:[2,3],tiers:[2,4]};
function tombBattleLoot(level,boss,random=Math.random){
 const roll=range=>R.rollInt(...range,random);
 if(!boss)return [tombTokens(roll(TOMB_BATTLE.tokens))];
 return [...tombGear(level,'boss',roll(TOMB_BATTLE.gear),random),
  ...tombScrolls(roll(TOMB_BATTLE.scrolls),...TOMB_BATTLE.tiers,random),tombTokens(roll(TOMB_BATTLE.bossTokens))];
}
function grantLoot(p,drops,relz=0){
 const gearIds=[];
 if(relz>0)root.RemnantSFX?.cue('coins');
 p.relz=Math.min(MAX_RELZ,p.relz+relz);
 for(const {kind,id,amount} of drops){
  if(kind==='scroll')addScrolls(p,id,amount);
  else{
   const inventory=kind==='material'?p.world.materials:kind==='item'?p.consumables:p.gearCounts;
   if(inventory===p.gearCounts){
    for(let n=0;n<amount;n++){
     const key=root.RemnantProgression.distinctGearId(p,id);
     inventory[key]=1;gearIds.push(key);
    }
   }else inventory[id]=Math.min(MAX_COUNT,integer(inventory[id])+amount);
  }
 }
 return gearIds;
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
function equipmentDrops(members,random=Math.random){const drops=[];for(const member of members){const foe=root.RemnantWorld.FOES[member.type];if(!foe)continue;const boss=foe.rank==='miniboss';if(!boss&&lootRoll(random)>=NORMAL_GEAR_DROP_CHANCE)continue;const count=boss?R.rollInt(...MINIBOSS_GEAR_COUNT,random):1,level=boss?foe.bossLevel:member.level;for(let i=0;i<count;i++){const roll=lootRoll(random)*100;let threshold=0;const rarity=(boss?MINIBOSS_LOOT:NORMAL_LOOT).find(t=>(threshold+=t.weight)>roll).rarity,pool=equipmentDropPool(level,rarity),item=pool[Math.floor(lootRoll(random)*pool.length)];if(item)drops.push({id:item.id,amount:1});}}return drops;}
function minibossDrops(members,random=Math.random){return equipmentDrops(members.filter(m=>root.RemnantWorld.FOES[m.type]?.rank==='miniboss'),random);}
function minibossLootSummary(members){const f=members.map(m=>root.RemnantWorld.FOES[m.type]).find(f=>f?.rank==='miniboss');if(!f)return '';return `Boss bảo đảm rơi 2–4 trang bị Uncommon–Legendary, lấy bậc cao nhất của từng loại không vượt Lv${f.bossLevel}; có thể thuộc bất kỳ class nào. Quái hộ vệ có tỷ lệ rơi trang bị riêng như quái thường.${f.bossLevel>=root.RemnantWorld.MOON.minLevel?' Boss còn rơi 1–3 Tàn Dư Thần Tinh.':''}`;}
function buy(p,id){normalize(p);if(id===RECALL_ITEM.id){if(p.relz<RECALL_ITEM.price||p.recallStones>=MAX_COUNT)return false;p.relz-=RECALL_ITEM.price;p.recallStones++;return true;}const i=ITEMS[id];if(!i||i.food||p.relz<i.price||p.consumables[id]>=MAX_COUNT)return false;p.relz-=i.price;p.consumables[id]++;return true;}
const SMITHS={
 arch:{name:'Thợ rèn Arch',zone:'Lò rèn Solgaard',min:1,max:35},
 faustino:{name:'Thợ rèn Faustino',zone:'Vương Thành Tebacia',min:40,max:65},
 mustafa:{name:'Thợ rèn Mustafa',zone:'Làng Arragona',min:40,max:75}
};
function smithStock(item,vendor){
 const smith=SMITHS[vendor];
 return smith&&item.rarity==='Common'&&item.requiredLevel>=smith.min&&item.requiredLevel<=smith.max;
}
function buyGear(p,id,vendor='arch'){normalize(p);const P=root.RemnantProgression,item=P.standardItems().find(i=>i.id===id&&smithStock(i,vendor));if(!item||p.relz<item.price||P.quantity(p,id)>=MAX_COUNT)return false;p.relz-=item.price;p.gearCounts[P.distinctGearId(p,id)]=1;return true;}
function sell(p,key){normalize(p);const [kind,id]=key.split(':');let price=0;if(kind==='recall'&&id===RECALL_ITEM.id&&p.recallStones>0){p.recallStones--;price=RECALL_ITEM.sell;}else if(kind==='item'&&ITEMS[id]?.sell>0&&p.consumables[id]>0){p.consumables[id]--;price=ITEMS[id].sell;}else if(kind==='material'&&materialSellPrice(id)&&p.world?.materials?.[id]>0){p.world.materials[id]--;price=materialSellPrice(id);}else if(kind==='gear'){const P=root.RemnantProgression,item=P.ownedItems(p).find(i=>i.id===id),count=P.quantity(p,id),reserved=Number(Object.values(p.equipment||{}).includes(id));if(!item||count<=reserved)return false;if(count===1)delete p.gearCounts[id];else p.gearCounts[id]=count-1;price=gearSellPrice(item);}else return false;p.relz=Math.min(MAX_RELZ,p.relz+price);return true;}
function itemUseReason(p,id,level=p.level){const item=ITEMS[id];if(!item)return 'Vật phẩm không hợp lệ.';if(R.clampLevel(level)<(item.requiredLevel||1))return `Cần đạt cấp ${item.requiredLevel} để sử dụng.`;if(integer(p.consumables?.[id])<1)return 'Đã hết vật phẩm.';return '';}
function assign(p,slot,id){normalize(p);if(slot<0||slot>3||id!==null&&!!itemUseReason(p,id))return false;p.itemLoadout[slot]=id;return true;}
function ability(p,slot){const id=p.itemLoadout?.[slot],i=ITEMS[id];return i?{...i,id:`item-${slot}`,itemId:id,itemSlot:slot,activation:'item',kind:'self',range:0,cost:0,cd:0}:null;}
function consume(p,slot,level=p.level){normalize(p);const id=p.itemLoadout[slot];if(itemUseReason(p,id,level))return false;p.consumables[id]--;return true;}
const reward=members=>members.reduce((n,m)=>n+2+3*m.level,0);
function avatar(id){return I.consumable(id);}
function gearEntry(i,p){const P=root.RemnantProgression,equipped=Object.values(p.equipment||{}).includes(i.id);return {key:'gear:'+i.id,id:i.id,kind:'equipment',slot:i.slot,name:i.name,level:i.enhancementLevel||0,
 rolls:[...i.affixes.map(P.affixText),P.CORE_EFFECTS[i.special?.effect]?.name].filter(Boolean).join(' · '),
 rarity:i.rarity,color:P.RARITIES.find(r=>r.id===i.rarity).color,icon:I.gear(i),html:gearHTML(i,{equipped}),count:P.quantity(p,i.id),price:gearSellPrice(i),equipped,requiredLevel:i.requiredLevel||1,classes:i.classes};}
function inventoryEntries(p){normalize(p);const P=root.RemnantProgression,out=P.ownedItems(p).map(i=>gearEntry(i,p));out.push(...(root.RemnantCheckIn?.entries(p)||[]));if(p.testServer===true)out.unshift({key:'utility:'+OMNI_TELEPORT_ITEM.id,id:OMNI_TELEPORT_ITEM.id,kind:'consumable',omniTeleport:true,name:OMNI_TELEPORT_ITEM.name,icon:I.consumable(OMNI_TELEPORT_ITEM.id),html:omniTeleportDetails(),count:1,price:0});for(const i of Object.values(ITEMS))if(p.consumables[i.id])out.push({key:'item:'+i.id,id:i.id,kind:'consumable',name:i.name,icon:avatar(i.id),html:consumableDetails(i.id),count:p.consumables[i.id],price:i.sell,requiredLevel:i.requiredLevel||1,useReason:itemUseReason(p,i.id)});if(p.recallStones)out.push({key:'recall:'+RECALL_ITEM.id,id:RECALL_ITEM.id,kind:'consumable',recallStone:true,name:RECALL_ITEM.name,rarity:'Common',color:'#ffffff',icon:I.consumable(RECALL_ITEM.id),html:recallDetails(p),count:p.recallStones,price:RECALL_ITEM.sell});if(p.companionTokens)out.push({key:'token:'+COMPANION_TOKEN.id,id:COMPANION_TOKEN.id,kind:'consumable',companionToken:true,name:COMPANION_TOKEN.name,icon:I.consumable(COMPANION_TOKEN.id),html:companionTokenDetails(),count:p.companionTokens,price:0});for(const item of Object.values(KNOWLEDGE_SCROLLS))if(p.knowledgeScrolls[item.id])out.push({key:'scroll:'+item.id,id:item.id,kind:'consumable',knowledgeScroll:true,name:item.name,rarity:item.rarity,color:P.RARITIES.find(r=>r.id===item.rarity).color,icon:I.consumable(item.id),html:scrollDetails(item.id),count:p.knowledgeScrolls[item.id],price:0});for(const [id,r]of Object.entries(root.RemnantWorld.MATERIALS))if(p.world?.materials?.[id]>0)out.push({key:'material:'+id,id,kind:'material',name:r.name,icon:I.material(id),rarity:r.rarity||'Common',color:P.RARITIES.find(x=>x.id===(r.rarity||'Common')).color,html:materialDetails(id,r),count:p.world.materials[id],price:materialSellPrice(id)});for(const item of root.RemnantQuests.questItems(p))out.push({key:'quest:'+item.id,id:item.id,kind:'quest',name:item.name,icon:I.quest(item.id),count:item.amount,html:`<div class="item-details">${detailHeading(item.name,I.quest(item.id),'Vật phẩm nhiệm vụ')}<div class="item-primary"><div><span>Thu thập</span><b>${item.amount} / ${item.required}</b></div></div><p>${R.escapeHTML(item.description)}</p></div>`,blocked:true});return out;}
function createUI(bridge){let chosenSlot=0,bagGroup='all';const $=s=>document.querySelector(s),esc=R.escapeHTML;
 function enhancement(host,onBack,onExit,vendor='arch',refining=false){
  const tabs=refining?[['replace','Thần Luyện'],['value','Tinh Luyện'],['reset','Thoái Luyện']]:[['enhance','Cường hóa'],['transfer','Chuyển dịch']];
  const title=refining?'Luyện Hoá':'Cường hóa trang bị';
  const P=root.RemnantProgression,smith=SMITHS[vendor]||{name:'Lò rèn'},state={tab:tabs[0][0],index:null,group:'all',item:null,source:null,target:null,choosing:'source',notice:'',confirm:false};
  const name=i=>i?esc(i.name):'Chưa chọn trang bị';
  const itemTip=i=>tip({name:i.name,html:gearHTML(i,{equipped:Object.values(bridge.profile().equipment||{}).includes(i.id)})});
  function card(item,label,role){return `<button class="enhancement-choice ${state.choosing===role?'choice-active':''}" data-enhancement-role="${role}"><small>${label}</small><span class="enhancement-card-art">${item?I.gear(item):'＋'}</span><b>${name(item)}</b><span>${item?`${item.rarity} · Lv.${item.requiredLevel} · +${item.enhancementLevel||0}`:'Bấm để chọn'}</span></button>`;}
  function stats(item,level){if(!item)return '';const next=enhancementPreview(item,level);return `<div class="enhancement-stats"><div class="enhancement-stats-head"><span>Chỉ số chính</span><b>+${item.enhancementLevel||0} → +${level}</b></div>${Object.keys(item.primary).map(key=>`<div><span>${P.labels[key]}</span><b>${P.formatGearStat(item,key)}</b><i aria-hidden="true">→</i><strong>${P.formatGearStat(next,key)}</strong></div>`).join('')}</div>`;}
  function refinePanel(item,reason){
   const mode=state.tab,reset=mode==='reset',label=tabs.find(([id])=>id===mode)[1];
   const help=reset?'Đưa trang bị về +0. Hoàn 75% tổng phí các bậc đã đạt, tính mỗi bậc một lần.':
    mode==='replace'?'Đổi một dòng phụ thành chỉ số khác chưa có trong các dòng phụ. Giá trị mới được chọn ngẫu nhiên.':
    'Giữ loại chỉ số và đổi giá trị. Kết quả có thể cao hơn hoặc thấp hơn.';
   const lines=item&&!reset?item.affixes.map((a,i)=>{
    const {min,max,scale}=P.affixBounds(P.AFFIX_POOL.find(d=>d.stat===a.stat),item.rarity);
    const full=mode==='value'&&Math.round(a.value*scale)===max;
    const range=mode==='value'?(full?'Đã đạt tối đa':min/scale+' – '+max/scale+(a.kind==='flat'?'':'%')):'';
    return `<button data-refine-line="${i}" aria-pressed="${i===state.index}"><b>${esc(P.affixText(a))}</b><small>${range}</small></button>`;
   }).join(''):'';
   const summary=item?`<div class="enhancement-selected"><span class="enhancement-large-art" ${itemTip(item)}>${I.gear(item)}</span><div><span class="eyebrow">${item.rarity} · Lv.${item.requiredLevel}</span><h3>${name(item)}</h3></div></div>`:'';
   return summary+`<p class="refine-help">${help}</p>`+
    (item?reset?stats(item,0):`<div class="refine-lines">${lines}</div>`:
    `<div class="enhancement-empty"><h3>Chọn trang bị</h3><p>${reset?'Trang bị đã cường hóa từ +1.':'Trang bị từ Uncommon trở lên.'}</p></div>`)+
    `<div class="enhancement-submit"><div class="enhancement-terms">${reset?`<span>Chi phí<b>Miễn phí</b></span>${item?`<span>Hoàn lại<b>+${format(refundFor(item))} Relz</b></span>`:''}`:`<span>Chi phí mỗi lần<b>${REFINE_COST} Relz</b></span>`}</div>
    ${state.confirm&&!reason?`<div class="enhancement-confirm"><p>Đưa <b>${name(item)}</b> về +0 và nhận ${format(refundFor(item))} Relz?</p><div class="world-dialog-actions"><button id="enhancement-cancel">Hủy</button><button class="primary" id="refine-confirm">Xác nhận</button></div></div>`:
    `<button class="primary" id="enhancement-submit" ${reason?'disabled':''}>${label}</button>`}
    <p class="enhancement-notice" role="status" aria-live="polite">${esc([state.notice,reason].filter(Boolean).join(' '))}</p></div>`;
  }
  function bindRefine(p){
   host.querySelectorAll('[data-refine-line]').forEach(b=>b.onclick=()=>{
    state.index=Number(b.dataset.refineLine);state.notice='';render(`[data-refine-line="${state.index}"]`);
   });
   const action=host.querySelector('#enhancement-submit,#refine-confirm');
   action.onclick=()=>{
    if(!action.isConnected||bridge.canEdit?.()===false||bridge.profile()!==p)return;
    const reset=state.tab==='reset';
    if(reset&&!state.confirm){state.confirm=true;render('#refine-confirm');return;}
    const result=refine(p,state.item,state.tab,state.index);
    state.confirm=false;
    if(result){
     state.item=reset?null:result.item.id;
     state.notice=reset?`${result.item.name} đã về +0. Hoàn ${format(result.refund)} Relz.`:
      `${P.affixText(result.before)} → ${P.affixText(result.after)}.`;
     root.RemnantSFX?.cue('forge');if(result.refund)root.RemnantSFX?.cue('coins');bridge.changed('equipment');
    }else state.notice='Không thể luyện hóa trang bị này.';
    render('#enhancement-submit');
   };
  }

  function render(focus){
   const scroll=host.querySelector('.enhancement-list')?.scrollTop||0;
   const p=normalize(bridge.profile()),all=P.ownedItems(p),current=all.find(i=>i.id===state.item),source=all.find(i=>i.id===state.source),target=all.find(i=>i.id===state.target),transfer=state.tab==='transfer';
   let items=all.filter(i=>state.group==='all'||i.slot===state.group);if(transfer)items=items.filter(i=>state.choosing==='source'?i.enhancementLevel:source&&i.slot===source.slot&&i.id!==source.id&&!i.enhancementLevel);
   if(refining)items=items.filter(i=>state.tab==='reset'?i.enhancementLevel:i.affixes.length);
   items.sort((a,b)=>Number(Object.values(p.equipment||{}).includes(b.id))-Number(Object.values(p.equipment||{}).includes(a.id))||(b.enhancementLevel||0)-(a.enhancementLevel||0)||b.requiredLevel-a.requiredLevel||a.name.localeCompare(b.name,'vi'));
   const level=transfer?source?(source.enhancementLevel>=7?source.enhancementLevel-1:source.enhancementLevel):0:Math.min(12,(current?.enhancementLevel||0)+1),step=P.ENHANCEMENT_LEVELS[level],blocked=bridge.canEdit?.()===false?'Kết thúc giao tranh để tiếp tục.':'',reason=blocked||(refining?refineReason(p,current,state.tab,state.index):transfer?transferReason(p,state.source,state.target):enhanceReason(p,state.item));
   host.innerHTML=`<section class="enhancement-menu"><header class="craft-heading"><div><span class="eyebrow">${esc(smith.name.toLocaleUpperCase('vi'))}</span><h2>${title}</h2></div><div class="shop-wallet">${walletHTML(p.relz)}</div></header><div class="craft-folder-tabs" role="tablist" aria-label="${title}">${tabs.map(([id,label])=>`<button id="enhancement-tab-${id}" role="tab" aria-selected="${state.tab===id}" aria-controls="enhancement-panel" tabindex="${state.tab===id?0:-1}" data-enhancement-tab="${id}">${label}</button>`).join('')}</div><div id="enhancement-panel" class="enhancement-layout" role="tabpanel" aria-labelledby="enhancement-tab-${state.tab}"><div class="enhancement-bag"><h3>${transfer?state.choosing==='source'?'1. Chọn trang bị nguồn':'2. Chọn trang bị đích +0':'Chọn trang bị'}</h3><div class="shop-filters enhancement-filters">${[{id:'all',name:'Tất cả'},...P.SLOTS].map(s=>`<button data-enhancement-group="${s.id}" aria-pressed="${state.group===s.id}" class="${state.group===s.id?'filter-active':''}">${s.name}</button>`).join('')}</div><div class="enhancement-list">${items.map(i=>`<button class="inventory-item ${i.id===(transfer?state[state.choosing]:state.item)?'item-selected':''}" data-enhancement-item="${i.id}" aria-pressed="${i.id===(transfer?state[state.choosing]:state.item)}"><span class="item-avatar" style="--rarity:${P.RARITIES.find(r=>r.id===i.rarity).color}" ${itemTip(i)}>${I.gear(i)}${p.equipment[i.slot]===i.id?'<i class="equipped-dot" aria-label="Đang trang bị"></i>':''}</span><span class="item-summary"><b class="rarity-name" style="--rarity:${P.RARITIES.find(r=>r.id===i.rarity).color}">${esc(i.name)}</b><small>${i.rarity} · Lv.${i.requiredLevel} · Có ${P.quantity(p,i.id)}</small></span></button>`).join('')||`<p class="bag-empty">${transfer&&state.choosing==='target'&&!source?'Chọn trang bị nguồn trước.':'Không có trang bị phù hợp.'}</p>`}</div></div><div class="enhancement-workbench">${refining?refinePanel(current,reason):`${transfer?`<div class="enhancement-transfer-pair">${card(source,'NGUỒN', 'source')}<span aria-hidden="true">→</span>${card(target,'ĐÍCH','target')}</div>${source?`<p class="enhancement-transfer-level">Nguồn +${source.enhancementLevel} → +0 <span>Đích +${target?.enhancementLevel||0} → +${level}</span></p>`:''}${target&&source?stats(target,level):''}`:current?`<div class="enhancement-selected"><span class="enhancement-large-art" ${itemTip(current)}>${I.gear(current)}</span><div><span class="eyebrow">${current.rarity} · Lv.${current.requiredLevel}</span><h3>${name(current)}</h3><b>${current.enhancementLevel===12?'Đã đạt tối đa +12':`+${current.enhancementLevel||0} → +${level}`}</b></div></div><div class="enhancement-ladder" aria-label="Tiến độ cường hóa">${P.ENHANCEMENT_LEVELS.map(s=>`<span class="${s.level<=(current.enhancementLevel||0)?'level-reached':''}">+${s.level}</span>`).join('')}</div>${stats(current,level)}`:'<div class="enhancement-empty">⚒<h3>Thổi sức mạnh vào trang bị</h3><p>Chọn một món đồ trong túi để xem trước.</p></div>'}<div class="enhancement-submit"><div class="enhancement-terms">${transfer?`<span>Phí chuyển dịch<b>${format(TRANSFER_COST)} Relz</b></span>`:current&&current.enhancementLevel!==12?`<span>Tỉ lệ thành công<b>${step.chance}%</b></span><span>Chi phí<b>${format(step.cost)} Relz</b></span>`:''}</div>${transfer&&state.confirm&&!reason?`<div class="enhancement-confirm"><p>Chuyển từ <b>${name(source)}</b> sang <b>${name(target)}</b> với cấp nhận <b>+${level}</b>?</p><p>Trang bị nguồn về +0.${target.enhancementLevel?' Cấp cường hóa hiện tại của trang bị đích sẽ bị thay thế.':''}</p><div class="world-dialog-actions"><button id="enhancement-cancel">Hủy</button><button class="primary" id="enhancement-confirm">Xác nhận · ${format(TRANSFER_COST)} Relz</button></div></div>`:`<button class="primary" id="enhancement-submit" ${reason?'disabled':''}>${transfer?'Chuyển dịch':current?.enhancementLevel===12?'Tối đa +12':'Cường hóa'}</button>`}<p class="enhancement-notice ${state.notice?'has-result':''}" role="status" aria-live="polite">${esc(state.notice||reason)}</p>${!transfer&&current&&current.enhancementLevel!==12?'<p class="enhancement-failure-note">Thất bại tiêu hao Relz; giữ nguyên cấp cường hóa.</p>':''}</div>`}</div></div><footer class="world-dialog-actions"><button id="enhancement-back">← Quay lại hội thoại</button><button id="enhancement-exit">Thoát</button></footer></section>`;
   function switchTab(id){
    if(refining&&(id==='reset'||state.tab==='reset')){state.item=null;state.index=null;}
    state.tab=id;state.notice='';state.confirm=false;state.group='all';render(`[data-enhancement-tab="${id}"]`);}
   host.querySelectorAll('[data-enhancement-tab]').forEach(b=>{b.onclick=()=>switchTab(b.dataset.enhancementTab);b.onkeydown=e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const n=tabs.length,i=tabs.findIndex(([id])=>id===state.tab);switchTab(tabs[e.key==='Home'?0:e.key==='End'?n-1:(i+n+(e.key==='ArrowLeft'?-1:1))%n][0]);};});
   host.querySelectorAll('[data-enhancement-group]').forEach(b=>b.onclick=()=>{state.group=b.dataset.enhancementGroup;if(refining){state.item=null;state.index=null;state.notice='';}state.confirm=false;render(`[data-enhancement-group="${state.group}"]`);});
   host.querySelectorAll('[data-enhancement-role]').forEach(b=>b.onclick=()=>{state.choosing=b.dataset.enhancementRole;state.group='all';state.confirm=false;state.notice='';render(`[data-enhancement-role="${state.choosing}"]`);});
   host.querySelectorAll('[data-enhancement-item]').forEach(b=>b.onclick=()=>{const id=b.dataset.enhancementItem;state.index=null;if(transfer){state[state.choosing]=id;if(state.choosing==='source'){state.target=null;state.choosing='target';state.group='all';}}else state.item=id;state.notice='';state.confirm=false;render(transfer?'[data-enhancement-role="target"]':`[data-enhancement-item="${id}"]`);});
   if(refining)bindRefine(p);else{
   const submit=host.querySelector('#enhancement-submit');if(submit)submit.onclick=()=>{if(!submit.isConnected||bridge.canEdit?.()===false)return;if(transfer){state.confirm=true;render('#enhancement-confirm');return;}const result=enhance(p,state.item);if(result){root.RemnantSFX?.cue(result.success?'forgeWin':'forgeFail');state.item=result.item.id;state.notice=result.success?`Thành công! ${result.item.name}.`:'Cường hóa thất bại. Cấp cường hóa được giữ nguyên.';bridge.changed('equipment');}else state.notice=enhanceReason(p,state.item);render('#enhancement-submit');};
   const confirm=host.querySelector('#enhancement-confirm');if(confirm)confirm.onclick=()=>{if(!confirm.isConnected||bridge.canEdit?.()===false)return;const result=transferEnhancement(p,state.source,state.target);state.confirm=false;if(result){state.source=null;state.target=null;state.choosing='source';state.group='all';root.RemnantSFX?.cue('forge');state.notice=`Đã chuyển dịch. ${result.target.name}; trang bị nguồn về +0.`;bridge.changed('equipment');}else state.notice=transferReason(p,state.source,state.target);render('#enhancement-submit');};
   }
   if(refining&&!focus?.startsWith('[data-enhancement-group'))host.querySelector('.enhancement-list').scrollTop=scroll;
   const cancel=host.querySelector('#enhancement-cancel');if(cancel)cancel.onclick=()=>{state.confirm=false;render('#enhancement-submit');};
   host.querySelector('#enhancement-back').onclick=onBack;host.querySelector('#enhancement-exit').onclick=onExit;host.querySelector(focus||'[data-enhancement-tab]')?.focus();
  }
  render();
 }
 function preparation(host,kind,onBack,onExit,npc){
  const allRecipes=PREPARATION_RECIPES.filter(r=>r.kind===kind).sort((a,b)=>kind==='cooking'?(a.requiredLevel-b.requiredLevel||(a.outputKind==='material'?root.RemnantWorld.MATERIALS[a.id].name:ITEMS[a.id].name).localeCompare(b.outputKind==='material'?root.RemnantWorld.MATERIALS[b.id].name:ITEMS[b.id].name,'vi')):0),hasTabs=kind==='cooking';let tab='cooking',selected=allRecipes.find(r=>!hasTabs||r.outputKind!=='material').id,notice='';const selections={cooking:selected},scrolls={};
  function render(focus){
   const previousList=host.querySelector('.preparation-recipes');if(previousList)scrolls[previousList.dataset.preparationList]=previousList.scrollTop;
   const recipes=allRecipes.filter(r=>!hasTabs||(tab==='material')===(r.outputKind==='material')),recipeScroll=scrolls[tab]||0;
   const p=normalize(bridge.profile()),recipe=recipes.find(r=>r.id===selected),W=root.RemnantWorld,item=recipe.outputKind==='material'?W.MATERIALS[selected]:ITEMS[selected],reason=preparationReason(p,selected),icon=r=>r.outputKind==='material'?I.material(r.id):avatar(r.id),name=r=>r.outputKind==='material'?W.MATERIALS[r.id].name:ITEMS[r.id].name;
   host.innerHTML=`<section class="preparation-menu"><header class="preparation-heading"><div><span class="eyebrow">${esc(npc.name)}</span><h2>${kind==='cooking'?'Nấu ăn':'Chế thuốc'}</h2></div><div class="shop-wallet">${walletHTML(p.relz)}</div></header>${hasTabs?`<div class="craft-folder-tabs preparation-tabs" role="tablist" aria-label="Bếp nấu">${[['material','Nguyên liệu'],['cooking','Nấu ăn']].map(([id,label])=>`<button id="preparation-tab-${id}" role="tab" aria-selected="${tab===id}" aria-controls="preparation-panel" tabindex="${tab===id?0:-1}" data-preparation-tab="${id}">${label}</button>`).join('')}</div>`:''}<div id="preparation-panel" class="preparation-layout" ${hasTabs?`role="tabpanel" aria-labelledby="preparation-tab-${tab}"`:''}><div class="preparation-recipes" data-preparation-list="${tab}" role="group" aria-label="Công thức">${recipes.map(r=>`<button data-preparation-recipe="${r.id}" aria-pressed="${r.id===selected}" class="${r.id===selected?'selected-recipe':''}"><span class="item-avatar">${icon(r)}</span><span><b>${esc(name(r))}</b><small>${r.outputKind==='material'?'Nguyên liệu · ':''}Lv.${kind==='alchemy'?(ITEMS[r.id].requiredLevel||1):r.requiredLevel} · Có ${integer(r.outputKind==='material'?p.world?.materials?.[r.id]:p.consumables[r.id])}</small></span></button>`).join('')}</div><div class="preparation-detail">${recipe.outputKind==='material'?materialDetails(selected,item):consumableDetails(selected)}<h3>Nguyên liệu</h3><div class="preparation-ingredients">${Object.entries(recipe.ingredients).map(([id,amount])=>{const have=integer(p.world?.materials?.[id]);return `<div class="preparation-ingredient ${have>=amount?'ingredient-ready':''}"><span class="item-avatar" tabindex="0" data-tooltip-style="item" data-tooltip-heading="${esc(W.MATERIALS[id].name)}" data-tooltip-html="${esc(materialDetails(id,W.MATERIALS[id]))}">${I.material(id)}</span><span>${esc(W.MATERIALS[id].name)}<b>${format(have)} / ${amount}</b></span></div>`;}).join('')}</div><p class="preparation-notice" role="status">${esc(notice||reason)}</p><button class="primary preparation-submit" data-prepare ${reason?'disabled':''}>${recipe.outputKind==='material'?'Chế biến':kind==='cooking'?'Nấu ăn':'Chế thuốc'}</button></div></div><footer class="world-dialog-actions"><button data-preparation-back>← Quay lại hội thoại</button><button data-preparation-exit>Thoát</button></footer></section>`;
   function switchTab(id){selections[tab]=selected;tab=id;selected=selections[tab]||allRecipes.find(r=>(tab==='material')===(r.outputKind==='material')).id;notice='';render(`[data-preparation-tab="${tab}"]`);}
   host.querySelectorAll('[data-preparation-tab]').forEach(b=>{b.onclick=()=>switchTab(b.dataset.preparationTab);b.onkeydown=e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();switchTab(e.key==='Home'?'material':e.key==='End'?'cooking':tab==='material'?'cooking':'material');};});
   host.querySelectorAll('[data-preparation-recipe]').forEach(b=>b.onclick=()=>{selected=b.dataset.preparationRecipe;notice='';render(`[data-preparation-recipe="${selected}"]`);});
   host.querySelector('[data-prepare]').onclick=()=>{if(!prepare(p,selected)){notice=preparationReason(p,selected);return render();}root.RemnantSFX?.cue('pickup');notice=`Đã nhận 1 ${item.name}.`;bridge.changed();render('[data-prepare]');};
   host.querySelector('[data-preparation-back]').onclick=onBack;host.querySelector('[data-preparation-exit]').onclick=onExit;
   host.querySelector('.preparation-recipes').scrollTop=recipeScroll;
   host.querySelector(focus||'[data-preparation-recipe]')?.focus();
  }
  render();
 }
 function tip(i){return `tabindex="0" data-tooltip-style="item" data-tooltip="${esc(i.name)}" data-tooltip-heading="${esc(i.name)}" data-tooltip-html="${esc(i.html)}"`;}
 let bagOwner,bagKey=null,page=0,starsOnly=false,stars;
 const pageSize=40,groups=[['all','Tất cả'],['equipment','Trang bị'],['consumable','Tiêu hao'],['material','Nguyên liệu'],['quest','Nhiệm vụ']];
 function inventory(){
  const p=normalize(bridge.profile()),P=root.RemnantProgression,U=root.RemnantUI;
  const host=$('#inventory-view'),starKey='rote.favorites.'+(p.testServer?'test':p.name);
  if(bagOwner!==p){
   bagOwner=p;bagKey=null;bagGroup='all';page=chosenSlot=0;starsOnly=false;
   try{stars=new Set(JSON.parse(localStorage.getItem(starKey)||'[]'));}catch{stars=new Set();}
   host.innerHTML=`<header class="hub-head">${U.heading('bag','Túi đồ')}<span>${p.classId} · Lv.<b id="bag-level"></b></span><div id="inventory-wallet"></div>
    ${p.testServer===true?`<button id="bag-teleport" type="button" title="${OMNI_TELEPORT_ITEM.name}">${I.consumable(OMNI_TELEPORT_ITEM.id)}Dịch chuyển</button>`:''}</header>
    <div class="bag-layout"><div class="bag-main"><section class="hub-box">
     <nav class="hub-tabs" id="inventory-filters" aria-label="Nhóm vật phẩm"></nav>
     <div class="hub-tools"><input type="search" id="bag-query" aria-label="Tìm vật phẩm" placeholder="Tìm vật phẩm…">
     <select id="bag-type" aria-label="Lọc độ hiếm"><option value="">Mọi độ hiếm</option>${P.RARITIES.map(r=>`<option>${r.id}</option>`).join('')}</select>
     <select id="bag-order" aria-label="Sắp xếp"><option value="">Mặc định</option><option value="name">Tên A – Z</option><option value="count">Số lượng ↓</option><option value="level">Cấp ↓</option><option value="rarity">Độ hiếm ↓</option><option value="price">Giá bán ↓</option></select>
     <button id="bag-stars" aria-label="Chỉ hiện yêu thích"></button></div>
     <div id="inventory-grid"></div><div class="hub-tools" id="bag-paging"></div></section>
     <section class="hub-box bag-belt"><div class="hub-tools"><h3>Mang vào chiến đấu</h3><button id="clear-item-slot"></button></div><div id="item-loadout"></div></section></div>
     <aside class="hub-box" id="bag-inspect" aria-label="Chi tiết vật phẩm"></aside></div>`;
   for(const sel of ['#bag-query','#bag-order','#bag-type'])$(sel).oninput=()=>{page=0;inventory();};
  }
  $('#bag-level').textContent=p.level;
  $('#inventory-wallet').innerHTML=walletHTML(p.relz,'relz-balance');
  const entries=inventoryEntries(p),query=U.fold($('#bag-query').value),type=$('#bag-type').value;
  const matches=entries.filter(i=>(!starsOnly||stars.has(i.key))&&(!type||(i.rarity||'Common')===type)&&U.fold(i.name).includes(query));
  $('#inventory-filters').innerHTML=groups.map(([id,name])=>`<button data-bag-group="${id}" aria-pressed="${bagGroup===id}">${name} <small>${id==='all'?matches.length:matches.filter(i=>i.kind===id).length}</small></button>`).join('');
  const list=matches.filter(i=>bagGroup==='all'||i.kind===bagGroup);
  const rarity=i=>P.RARITIES.findIndex(r=>r.id===(i.rarity||'Common'));
  const order={name:(a,b)=>a.name.localeCompare(b.name,'vi'),count:(a,b)=>b.count-a.count,level:(a,b)=>(b.requiredLevel||0)-(a.requiredLevel||0),price:(a,b)=>(b.price||0)-(a.price||0),rarity:(a,b)=>rarity(b)-rarity(a)}[$('#bag-order').value];
  if(order)list.sort((a,b)=>Number(!!b.omniTeleport)-Number(!!a.omniTeleport)||order(a,b));
  const pages=Math.max(1,Math.ceil(list.length/pageSize));
  page=Math.min(page,pages-1);
  const start=page*pageSize,rows=list.slice(start,start+pageSize),i=rows.find(r=>r.key===bagKey)||rows[0];
  bagKey=i?.key;
  $('#bag-stars').textContent=starsOnly?'★':'☆';$('#bag-stars').setAttribute('aria-pressed',starsOnly);
  $('#inventory-grid').innerHTML=rows.map(r=>`<button class="bag-cell" data-bag-item="${esc(r.key)}" aria-label="${esc(r.name)} ×${r.count}" ${r.kind==='equipment'?tip(r):`data-tooltip="${esc(r.name)}"`} aria-pressed="${i===r}" style="--rim:${r.color||'#b8a781'}">${r.icon}${r.equipped?'<i>✓</i>':''}${stars.has(r.key)?'<em>★</em>':''}${r.count>1||r.kind!=='equipment'?`<b ${r.kind==='material'?`data-material="${r.id}"`:''}>${format(r.count)}</b>`:''}</button>`).join('')||'<p>Không có vật phẩm phù hợp.</p>';
  $('#bag-paging').innerHTML=`<span>${list.length?start+1:0}–${start+rows.length} / ${list.length} mục</span><button data-page="-1" aria-label="Trang trước" ${!page?'disabled':''}>‹</button> Trang ${page+1} / ${pages} <button data-page="1" aria-label="Trang sau" ${page+1>=pages?'disabled':''}>›</button>`;
  const slots=()=>p.itemLoadout.map((id,k)=>`<button data-equip-item-slot="${k}" aria-pressed="${chosenSlot===k}">${id?avatar(id):'<i>＋</i>'}<span><small>Ô ${[7,8,9,0][k]}${id?' · ×'+format(p.consumables[id]):''}</small>${id?ITEMS[id].name:'Trống'}</span></button>`).join('');
  const remove=$('#clear-item-slot');remove.disabled=!p.itemLoadout[chosenSlot];remove.textContent='Tháo ô '+[7,8,9,0][chosenSlot];
  $('#item-loadout').innerHTML=slots();
  const panel=$('#bag-inspect'),gear=i?.kind==='equipment'?P.ownedItems(p).find(g=>g.id===i.id):null;
  const worn=gear&&!i.equipped&&P.equippedItems(p).find(g=>g.slot===i.slot);
  const attach=i&&ITEMS[i.id]&&i.kind==='consumable';
  const reason=gear?P.equipReason(gear,p)||(!bridge.canEdit()?'Kết thúc giao tranh để thay trang bị.':''):i?.recallStone?bridge.recallReason?.()||recallUseReason(p):i?.omniTeleport?bridge.recallReason?.():i?.useReason;
  const many=i?.gift&&root.RemnantCheckIn.openLimit(p,i.id)>1;
  const label=many?'Mở 1':gear?(i.equipped?'Tháo trang bị':'Trang bị'):i?.gift?(i.id==='shard'?'':['gift','chest'].includes(i.id)?'Mở':'Sử dụng'):i?.omniTeleport?'Dịch chuyển':i?.recallStone?'Hồi thành':i?.companionToken||i?.knowledgeScroll?'Đồng hành →':attach?'Gắn vào ô '+[7,8,9,0][chosenSlot]:'';
  const batch=many?'<button data-bag-many class="primary">Mở nhiều</button>':'';
  const action=label?`<button class="${many?'':'primary'}" data-bag-action ${reason?'disabled':''}>${label}</button>`:'';
  panel.innerHTML=i?`<div class="hub-tools"><h3>Chi tiết vật phẩm</h3><button data-star aria-label="Yêu thích" aria-pressed="${stars.has(i.key)}">${stars.has(i.key)?'★':'☆'}</button></div>${i.html}
   ${worn?`<button class="bag-worn" data-compare>${I.gear(worn)}<span><small>Đang trang bị</small>${esc(worn.name)}</span> ›</button>`:''}
   ${attach?`<h3>Chọn ô chiến đấu</h3><div class="bag-pick">${slots()}</div><p>Các ô cùng loại dùng chung số lượng.</p>`:''}
   ${i.gift&&i.id==='shard'?'<p>Đổi 20 mảnh tại Anderson hoặc Petersen.</p>':''}
   <footer>${reason?'<p>'+esc(reason)+'</p>':''}<div class="hub-tools"><span>Trong túi ×${format(i.count)}</span>${i.price?'<b>'+format(i.price)+' Relz / món</b>':'Không thể bán'}</div>
   <div class="hub-tools">${gear&&i.classes.includes(p.classId)?`<button data-inspect-gear>Quản lý</button>${worn?'<button data-compare>So sánh</button>':''}`:''}${action}${batch}</div></footer>`:'<h3>Chi tiết vật phẩm</h3><p>Chọn một vật phẩm trong túi.</p>';
  function use(){
   if(!i||reason)return;
   if(gear)bridge.toggleEquipment(i.id,i.slot);
   else if(i.gift)bridge.useGift(i.id);
   else if(i.omniTeleport)bridge.openTestTeleport();
   else if(i.recallStone){if(bridge.recallStone())inventory();}
   else if(i.companionToken||i.knowledgeScroll)bridge.openCompanions();
   else if(attach&&assign(p,chosenSlot,i.id))bridge.changed();
  }
  host.onclick=e=>{
   const b=e.target.closest('button');if(!b||b.disabled)return;
   const d=b.dataset;
   if(b.id==='bag-teleport'&&p.testServer===true)return bridge.openTestTeleport();
   if(d.bagGroup){bagGroup=d.bagGroup;page=0;}
   else if(d.bagItem){bagKey=d.bagItem;}
   else if(d.page)page+=Number(d.page);
   else if(b.id==='bag-stars'){starsOnly=!starsOnly;page=0;}
   else if('star' in d){if(stars.has(i.key))stars.delete(i.key);else stars.add(i.key);try{localStorage.setItem(starKey,JSON.stringify([...stars]));}catch{}}
   else if('compare' in d){
    const modal=U.inspectPanel('So sánh trang bị',`<div class="bag-compare"><section><h3>Đang mặc</h3>${gearHTML(worn)}</section><section><h3>Đang chọn</h3>${i.html}</section></div>${action}`);
    modal.querySelector('[data-bag-action]').onclick=()=>{modal.close();use();};return;
   }else if('bagMany' in d&&many)return root.RemnantCheckIn.chooseQuantity(p,i.id,n=>{
    if(p===bridge.profile())bridge.useGift(i.id,n);
   });
   else if('bagAction' in d)return use();
   else if('inspectGear' in d)return bridge.openEquipment(i.id);
   else if('equipItemSlot' in d)chosenSlot=Number(d.equipItemSlot);
   else if(b===remove){assign(p,chosenSlot,null);return bridge.changed();}
   else return;
   inventory();
   if(d.bagItem&&matchMedia('(max-width:850px)').matches)panel.scrollIntoView({block:'nearest'});
  };
 }
 function shop(host,onBack,onExit,vendor='harrington'){
  const p=normalize(bridge.profile()),P=root.RemnantProgression,W=root.RemnantWorld,smith=SMITHS[vendor],coach=W.COACHES[vendor];
  const merchant=coach?.name||smith?.name||Object.values(W.ZONES).flatMap(z=>z.npcs).find(n=>n.id===vendor)?.name||'Thầy thuốc';
  const trade=vendor!==W.ISAAC.id;
  const pane=(side,title,filters)=>`<section class="hub-box" data-side="${side}"><h3>${title}</h3>
   <div class="hub-tools"><input type="search" aria-label="Tìm trong ${title}" placeholder="Tìm vật phẩm…">
   ${filters?`<select aria-label="Lọc ${title}">${filters.map(([id,name])=>`<option value="${id}">${name}</option>`).join('')}</select>`:''}</div>
   <div class="market-list"></div></section>`;
  const stockFilters=smith?[['all','Mọi vị trí'],...P.SLOTS.map(s=>[s.id,s.name])]:null;
  host.innerHTML=`<div class="market"><header class="hub-head"><div><small>${esc(merchant)}</small><h2>${trade?'Mua/Bán':'Mua thuốc'}</h2></div><div class="shop-wallet"></div></header>
   <div class="market-panes">${trade?pane('sell','Túi đồ',groups):''}${pane('buy',smith?'Trang bị':coach?'Hàng hóa':'Dược phẩm',stockFilters)}</div>
   <div class="world-dialog-actions"><button id="shop-back">← Quay lại</button><span role="status"></span><button id="shop-exit">Thoát</button></div></div>`;
  const stock=coach?[{key:RECALL_ITEM.id,name:RECALL_ITEM.name,price:RECALL_ITEM.price,icon:I.consumable(RECALL_ITEM.id),html:recallDetails(p)}]:smith?
   P.standardItems().filter(item=>smithStock(item,vendor)).map(i=>({...gearEntry(i,p),key:i.id,price:i.price,html:gearHTML(i)})).sort((a,b)=>P.SLOTS.findIndex(s=>s.id===a.slot)-P.SLOTS.findIndex(s=>s.id===b.slot)||a.requiredLevel-b.requiredLevel||a.name.localeCompare(b.name,'vi')):
   Object.values(ITEMS).filter(i=>!i.food).map(i=>({key:i.id,name:i.name,price:i.price,icon:avatar(i.id),html:consumableDetails(i.id),requiredLevel:i.requiredLevel||1}));
  const sides=[...host.querySelectorAll('[data-side]')];
  let items;
  const held=new Map();
  function draw(side){
   const buying=side.dataset.side==='buy',group=side.querySelector('select')?.value||'all',q=root.RemnantUI.fold(side.querySelector('input').value);
   const list=side.querySelector('.market-list'),offset=list.scrollTop;
   list.innerHTML=(buying?stock:items).filter(i=>(group==='all'||(buying?i.slot:i.kind)===group)&&root.RemnantUI.fold(i.name).includes(q)).map(i=>{
    const count=buying?(coach?p.recallStones:smith?held.get(i.key)||0:p.consumables[i.key]):i.count;
    const reason=buying?(p.relz<i.price?'Thiếu Relz':count>=MAX_COUNT?'Đã đầy':''):!i.price?'Không bán':i.equipped&&count===1?'Đang mặc':'';
    const piece=!buying&&i.kind==='equipment';
    return `<article class="market-row"><span class="shop-avatar" style="--rarity:${i.color||'#b8a781'}" ${tip(i)}>${i.icon}</span>
      <div><strong style="color:${i.color||'#f0e4c5'}">${esc(i.name)}${piece&&!i.level?' +0':''}</strong><small>${i.requiredLevel?'Lv.'+i.requiredLevel+' · ':''}${i.classes?(i.classes.length===6?'Mọi class':i.classes.join(' / '))+(piece?'':' · '):''}${piece?'':'Có '+format(count||0)}</small>
      ${piece&&i.rolls?`<small class="market-rolls">${esc(i.rolls)}</small>`:''}
      ${i.price?`<b>${format(i.price)} Relz</b>`:''}</div>
      <button data-trade="${esc(i.key)}" ${reason?'disabled':''}>${reason||(buying?'Mua 1':'Bán 1')}</button></article>`;
   }).join('')||'<p>Không có vật phẩm phù hợp.</p>';
   list.scrollTop=offset;
  }
  function refresh(){
   host.querySelector('.shop-wallet').innerHTML=walletHTML(p.relz);
   if(trade)items=inventoryEntries(p).filter(i=>!i.omniTeleport);
   if(smith){
    held.clear();
    for(const item of items)if(item.kind==='equipment'){
     const base=item.id.split('~')[0];held.set(base,(held.get(base)||0)+item.count);
    }
   }
   sides.forEach(draw);
  }
  for(const side of sides){
   side.oninput=()=>{side.querySelector('.market-list').scrollTop=0;draw(side);};
   side.onclick=e=>{
    const button=e.target.closest('[data-trade]');if(!button||button.disabled)return;
    const id=button.dataset.trade,buying=side.dataset.side==='buy',item=(buying?stock:items).find(i=>i.key===id);
    if(!item)return;
    if(buying?(smith?buyGear(p,id,vendor):buy(p,id)):sell(p,id)){
     if(buying&&id==='heal'&&vendor==='harrington'&&p.opening?.guide)p.opening.guide.bought=true;
     root.RemnantUI.hideTooltip();root.RemnantSFX?.cue('coins');bridge.changed();refresh();
     host.querySelector('[role=status]').textContent=(buying?'Đã mua ':'Đã bán ')+item.name+' · '+(buying?'−':'+')+format(item.price)+' Relz';
    }
   };
  }
  refresh();
  host.querySelector('#shop-back').onclick=onBack;host.querySelector('#shop-exit').onclick=onExit;
 }
 function tombExchange(host,onBack,onExit){
  const P=root.RemnantProgression,W=root.RemnantWorld,classes=Object.keys(R.CLASSES),tiers=[...new Set(P.tombSetItems().map(item=>item.setTier))];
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
    <select id="tomb-exchange-source">${sources.map(item=>`<option value="${item.id}" ${item.id===sourceId?'selected':''}>${esc(['+'+(item.enhancementLevel||0),...item.affixes.map(P.affixText),P.CORE_EFFECTS[item.special?.effect]?.name].filter(Boolean).join(' · '))}</option>`).join('')}</select>
   </label>`:'';
   host.innerHTML=`<span class="eyebrow">SỨ GIẢ TRẤN PHÁI</span><h2>Trao đổi trang bị trấn phái</h2>
    <div class="shop-filters tomb-exchange-tiers" role="tablist" aria-label="Nhóm cấp trang bị">${tiers.map(level=>`<button id="tomb-tier-${level}" class="${tier===level?'filter-active':''}" role="tab" aria-selected="${tier===level}" aria-controls="tomb-exchange-tier-panel" tabindex="${tier===level?0:-1}" data-tomb-tier="${level}">Lv${level}</button>`).join('')}</div>
    <div id="tomb-exchange-tier-panel" role="tabpanel" aria-labelledby="tomb-tier-${tier}">
     <div class="shop-filters tomb-exchange-tabs" role="tablist" aria-label="Class trang bị">${classes.map(id=>`<button id="tomb-class-${id}" class="${classId===id?'filter-active':''}" role="tab" aria-selected="${classId===id}" aria-controls="tomb-exchange-panel" tabindex="${classId===id?0:-1}" data-tomb-class="${id}">${id}</button>`).join('')}</div>
     <section id="tomb-exchange-panel" role="tabpanel" aria-labelledby="tomb-class-${classId}">
      <div class="tomb-exchange-grid">${items.map(item=>`<button class="tomb-exchange-piece" data-tomb-gear="${item.id}" aria-pressed="${item.id===selectedId}"><span class="tomb-exchange-icon">${I.gear(item)}</span><span><strong>${esc(item.name)}</strong><small>${P.SLOTS.find(slot=>slot.id===item.slot).name} · Lv.${item.requiredLevel}</small></span></button>`).join('')}</div>
      <div class="tomb-exchange-terms">
       ${selected?`<div class="tomb-exchange-heading"><h3>${esc(selected.name)}</h3><button id="tomb-exchange-details" ${tip({name:selected.name,html:gearHTML(selected,{preview:true})})}>Xem chỉ số</button></div><div class="tomb-exchange-costs" aria-label="Vật phẩm đang có và cần để đổi">${costs}</div>${sourcePicker}`:''}
       <div class="tomb-exchange-submit"><p role="status">${esc(notice||reason||(source?'Món đang chọn sẽ bị tiêu hao. Chỉ số phụ và cấp cường hóa không được giữ lại.':''))}</p>${selected?`<button id="tomb-exchange-submit" class="primary" ${reason?'disabled':''}>Đổi trang bị</button>`:''}</div>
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
    if(item){root.RemnantSFX?.cue('pickup');bridge.changed();notice=`Đã nhận ${item.name} Lv.${item.requiredLevel} trong Túi đồ.`;}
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
   host.querySelectorAll('[data-disassembly-group]').forEach(b=>b.onclick=()=>{state.group=b.dataset.disassemblyGroup;state.selected=null;state.confirming=false;render(`[data-disassembly-group="${state.group}"]`);});host.querySelectorAll('[data-disassemble-item]').forEach(b=>b.onclick=()=>{state.selected=b.dataset.disassembleItem;state.confirming=false;state.notice='';state.result=null;render(`[data-disassemble-item="${state.selected}"]`);});host.querySelector('#disassemble-equipment')?.addEventListener('click',()=>{if(disassembleReason(p,state.selected))return;state.confirming=true;render('#confirm-disassembly');});host.querySelector('#cancel-disassembly')?.addEventListener('click',()=>{state.confirming=false;render('#disassemble-equipment');});host.querySelector('#confirm-disassembly')?.addEventListener('click',()=>{const result=disassemble(p,state.selected);state.confirming=false;if(result){root.RemnantSFX?.cue('forge');state.result=result;state.notice='Đã phân giải trang bị. Nguyên liệu đã vào Túi đồ.';bridge.changed();if(!P.quantity(p,state.selected))state.selected=null;}else state.notice=disassembleReason(p,state.selected);render('#disassemble-equipment');});host.querySelector('#disassembly-back').onclick=onBack;host.querySelector('#disassembly-exit').onclick=onExit;if(focus)host.querySelector(focus)?.focus();
  }
  render();
 }
 function crafting(host,onBack,onExit,vendor='arch'){
  const smith=SMITHS[vendor],W=root.RemnantWorld,P=root.RemnantProgression;
  const groups=[
   {label:'Lv5–35',families:Object.keys(HIGH_LEVEL_CRAFT_MATERIALS)},
   {label:'Lv40–65',families:Object.values(HIGH_LEVEL_CRAFT_MATERIALS)},
   ...(W.MOON.enabled?[{label:'Lv70–105',families:Object.values(W.MOON.families)}]:[])
  ];
  const recipes=craftRecipes().sort((a,b)=>a.level-b.level||a.name.localeCompare(b.name,'vi'));
  const state={tab:'combine',group:smith.min>=40?1:0,slot:'weapon',mine:true,
   tiers:Object.fromEntries(Object.keys(W.MATERIAL_FAMILIES).map(f=>[f,1])),notice:'',result:null};
  const stock=(p,id)=>integer(p.world?.materials?.[id]);
  const rarityColor=id=>P.RARITIES.find(r=>r.id===id).color;
  function materialIcon(id){
   const m=W.MATERIALS[id];
   return `<span class="craft-material-icon" style="--material-color:${rarityColor(m.rarity||'Common')}" ${tip({name:m.name,html:materialDetails(id,m)})}>${I.material(id)}</span>`;
  }
  function requirement(have,need){
   return `<span class="forge-count ${have<need?'short':''}">Có ${format(have)} / ${need} · ${have<need?'Thiếu '+(need-have):'Đủ'}</span>`;
  }
  function submit(p,price,reason,combine){
   return `<div class="forge-submit"><div><small>Chi phí</small><b id="${combine?'combine':'craft'}-price">${format(price)} Relz</b></div>
    <button class="primary" id="${combine?'combine-materials':'craft-equipment'}" ${reason?'disabled':''}>${combine?'Hợp thành':'Chế tạo'}</button></div>
    <div role="status" class="forge-status">${esc(state.notice)}${reason?'<span>'+esc(p.relz<price?'Thiếu '+format(price-p.relz)+' Relz.':reason)+'</span>':''}</div>`;
  }
  function combinePanel(p){
   const families=groups[state.group].families;
   const rows=families.map(f=>COMBINE_RECIPES.filter(r=>W.MATERIALS[r.output].family===f));
   const all=rows.flat(),r=all.find(x=>x.id===state.combineId)||all.find(x=>!combineReason(p,x.id))||all[0];
   state.combineId=r.id;
   const have=stock(p,r.input),reason=combineReason(p,r.id);
   return `<div class="forge-layout">
    <section class="forge-catalog">
     <h3>Kho nguyên liệu</h3>
     <div class="forge-grid"><small>Thành phẩm</small>${[1,2,3,4,5].map(t=>`<small>Cấp ${t}</small>`).join('')}
     ${rows.map((row,i)=>`<div class="forge-family"><b>${W.MATERIAL_FAMILIES[families[i]]}</b><small>${W.MATERIALS[row[0].input].name} ×${format(stock(p,row[0].input))}</small></div>
      ${row.map(x=>{
       const ready=!combineReason(p,x.id),n=stock(p,x.output);
       return `<button data-combine-recipe="${x.id}" aria-pressed="${r===x}" class="${ready?'available':''}" aria-label="${W.MATERIALS[x.output].name}, có ${n}${ready?', đủ để hợp thành':''}">${materialIcon(x.output)}<b>${format(n)}</b></button>`;
      }).join('')}`).join('')}</div>
     <div class="forge-key"><i></i> Có thể hợp thành <span>Số dưới hình là lượng đang có.</span></div>
    </section>
    <section class="forge-detail"><h3>Hợp thành nguyên liệu</h3>
     <div class="forge-line">${materialIcon(r.input)}<div><small>Tiêu hao ×${r.amount}</small><b>${W.MATERIALS[r.input].name}</b>${requirement(have,r.amount)}</div></div>
     <div class="forge-arrow">↓</div>
     <div class="forge-line output">${materialIcon(r.output)}<div><small>Nhận ×1</small><b>${W.MATERIALS[r.output].name}</b><small>Trong túi · ${format(stock(p,r.output))}</small></div></div>
     ${submit(p,r.cost,reason,true)}
    </section></div>`;
  }
  function equipmentPanel(p){
   const list=recipes.filter(r=>r.slot===state.slot&&groups[state.group].families.includes(r.inputs[0].family)&&(!state.mine||r.classes.includes(p.classId)));
   const recipe=list.find(r=>r.id===state.craftId)||list.filter(r=>r.level<=p.level&&r.classes.includes(p.classId)).at(-1)||list[0];
   state.craftId=recipe?.id;
   const catalog=`<section class="forge-catalog"><div class="forge-filter">
    <select aria-label="Loại trang bị" id="forge-slot">${P.SLOTS.map(s=>`<option value="${s.id}" ${s.id===state.slot?'selected':''}>${esc(s.name)}</option>`).join('')}</select>
    <label><input type="checkbox" id="forge-mine" ${state.mine?'checked':''}> Chỉ ${esc(p.classId)}</label></div>
    <div class="forge-list" aria-label="Công thức trang bị">${list.map(r=>`<button data-equipment-recipe="${r.id}" aria-pressed="${r===recipe}">
    <span class="craft-tree-icon">${I.gear(r)}</span><span><b>${esc(r.name)}</b><small>${r.classes.length===6?'Mọi class':r.classes.join(' / ')}</small></span><strong>Lv.${r.level}</strong></button>`).join('')||'Không có công thức phù hợp.'}</div></section>`;
   if(!recipe)return `<div class="forge-layout">${catalog}<section class="forge-detail">Hãy chọn loại khác hoặc bỏ lọc class.</section></div>`;
   const tiers=recipe.inputs.map(x=>state.tiers[x.family]),reason=craftReason(p,recipe.id,...tiers);
   const items=P.standardItems().filter(i=>i.templateId===recipe.templateId);
   return `<div class="forge-layout gear">${catalog}<section class="forge-detail">
    <h3>${esc(recipe.name)} · Lv.${recipe.level}</h3>
    ${recipe.inputs.map(({family,amount})=>{
     const id='industrial-'+family+'-'+state.tiers[family],name=W.MATERIAL_FAMILIES[family];
     return `<div class="forge-input"><div><b>${name}</b>${requirement(stock(p,id),amount)}
      <button data-forge-link="${id}" aria-label="Hợp thành ${W.MATERIALS[id].name}">Hợp thành ↗</button></div>
      <div class="forge-tiers">${[1,2,3,4,5].map(t=>{
       const key='industrial-'+family+'-'+t;
       return `<button data-craft-family="${family}" data-craft-tier="${t}" aria-pressed="${id===key}" aria-label="${name} cấp ${t}, có ${stock(p,key)}">${materialIcon(key)}<span>Cấp ${t}<b>${format(stock(p,key))}</b></span></button>`;
      }).join('')}</div></div>`;
    }).join('')}
    ${recipe.fixedCost?`<div class="forge-line">${materialIcon(recipe.fixedCost.id)}<div><b>${W.MATERIALS[recipe.fixedCost.id].name}</b>${requirement(stock(p,recipe.fixedCost.id),recipe.fixedCost.amount)}</div></div>`:''}
    <b class="forge-caption">Tỉ lệ thành phẩm</b><div class="forge-prob">${craftChances(...tiers).map(r=>{
     const i=items.find(i=>i.rarity===r.rarity);
     return `<div data-craft-chance="${r.rarity}" style="--rarity:${rarityColor(r.rarity)}" ${tip({name:i.name,html:gearHTML(i,{preview:true})})}><span class="craft-preview-art">${I.gear(i)}</span><small>${r.rarity}</small><b>${r.chance.toFixed(1)}%</b></div>`;
    }).join('')}</div>
    ${submit(p,recipe.price,reason,false)}
    ${state.result?`<div class="craft-result" ${tip({name:state.result.name,html:gearHTML(state.result)})} style="--rarity:${rarityColor(state.result.rarity)}"><span class="craft-result-art">${I.gear(state.result)}</span>${esc(state.result.name)} · ${state.result.rarity}</div>`:''}
    </section></div>`;
  }
  function render(focus){const p=normalize(bridge.profile()),scroll=host.querySelector('.forge-list')?.scrollTop;
   host.innerHTML=`<div class="craft-heading"><div><span class="eyebrow">${esc((smith.name+' · '+smith.zone).toLocaleUpperCase('vi'))}</span><h2>Chế tạo</h2></div><div id="craft-wallet" class="shop-wallet craft-wallet">${walletHTML(p.relz)}</div></div><div class="craft-folder-tabs" role="tablist" aria-label="Chức năng lò rèn">${[['combine','Nguyên liệu'],['equipment','Trang bị']].map(([id,name])=>`<button id="craft-tab-${id}" role="tab" aria-selected="${state.tab===id}" aria-controls="craft-panel" tabindex="${state.tab===id?0:-1}" data-craft-tab="${id}">${name}</button>`).join('')}</div><div class="forge-groups" role="group" aria-label="Nhóm cấp trang bị"><span>Nhóm trang bị</span>${groups.map((g,i)=>`<button data-forge-group="${i}" aria-pressed="${i===state.group}">${g.label}</button>`).join('')}</div><section id="craft-panel" class="craft-folder-panel" role="tabpanel" aria-labelledby="craft-tab-${state.tab}">${state.tab==='combine'?combinePanel(p):equipmentPanel(p)}</section><div class="world-dialog-actions"><button id="craft-back">← Quay lại hội thoại</button><button id="craft-exit">Thoát</button></div>`;
   host.querySelectorAll('[data-craft-tab]').forEach(b=>{b.onclick=()=>{state.tab=b.dataset.craftTab;state.notice='';render(`[data-craft-tab="${state.tab}"]`);};b.onkeydown=e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();state.tab=e.key==='Home'?'combine':e.key==='End'?'equipment':state.tab==='combine'?'equipment':'combine';state.notice='';render(`[data-craft-tab="${state.tab}"]`);};});
   host.querySelectorAll('[data-combine-recipe]').forEach(b=>b.onclick=()=>{state.combineId=b.dataset.combineRecipe;state.notice='';render(`[data-combine-recipe="${state.combineId}"]`);});
   host.querySelectorAll('[data-forge-group]').forEach(b=>b.onclick=()=>{
    state.group=Number(b.dataset.forgeGroup);state.notice='';state.result=null;
    render('[data-forge-group="'+state.group+'"]');
   });
   host.querySelectorAll('[data-forge-link]').forEach(b=>b.onclick=()=>{
    state.combineId=b.dataset.forgeLink;state.tab='combine';state.notice='';state.result=null;
    render('[data-combine-recipe="'+state.combineId+'"]');
   });
   for(const id of ['forge-slot','forge-mine']){
    const control=host.querySelector('#'+id);
    if(control)control.onchange=()=>{
     if(id==='forge-slot')state.slot=control.value;else state.mine=control.checked;
     state.notice='';state.result=null;render('#'+id);
    };
   }
   const combineButton=host.querySelector('#combine-materials');if(combineButton)combineButton.onclick=()=>{if(!state.combineId)return;const recipe=COMBINE_RECIPES.find(r=>r.id===state.combineId),success=combine(p,recipe.id);if(success){root.RemnantSFX?.cue('forge');bridge.changed();}state.notice=success?`Đã nhận 1 ${root.RemnantWorld.MATERIALS[recipe.output].name}.`:combineReason(p,recipe.id);render(combineReason(p,recipe.id)?`[data-combine-recipe="${recipe.id}"]`:'#combine-materials');};
   host.querySelectorAll('[data-equipment-recipe]').forEach(b=>b.onclick=()=>{state.craftId=b.dataset.equipmentRecipe;state.notice='';state.result=null;render(`[data-equipment-recipe="${state.craftId}"]`);});
   host.querySelectorAll('[data-craft-tier]').forEach(b=>b.onclick=()=>{state.tiers[b.dataset.craftFamily]=Number(b.dataset.craftTier);state.notice='';state.result=null;render(`[data-craft-family="${b.dataset.craftFamily}"][data-craft-tier="${b.dataset.craftTier}"]`);});
   const craftButton=host.querySelector('#craft-equipment');if(craftButton)craftButton.onclick=()=>{const recipe=craftRecipes().find(r=>r.id===state.craftId),tiers=recipe.inputs.map(input=>state.tiers[input.family]),item=craft(p,state.craftId,...tiers);if(item){root.RemnantSFX?.cue('forge');bridge.changed();state.result=item;state.notice=`Chế tạo thành công ${item.name} · ${item.rarity}.`;}else state.notice=craftReason(p,state.craftId,...tiers);render(craftReason(p,state.craftId,...tiers)?`[data-equipment-recipe="${state.craftId}"]`:'#craft-equipment');};
   host.querySelector('#craft-back').onclick=onBack;host.querySelector('#craft-exit').onclick=onExit;const list=host.querySelector('.forge-list');
   if(list){
    const selected=list.querySelector('[aria-pressed=true]');
    if(scroll!=null)list.scrollTop=scroll;
    if(selected&&(selected.offsetTop<list.scrollTop||selected.offsetTop+selected.offsetHeight>list.scrollTop+list.clientHeight))
     list.scrollTop=selected.offsetTop-(list.clientHeight-selected.offsetHeight)/2;
   }
   if(focus)host.querySelector(focus)?.focus({preventScroll:true});
  }
  render();
 }
 return {inventory,shop,tombExchange,crafting,disassembly,enhancement,preparation};}
root.RemnantEconomy={registerMoonRecipes,bossRemnant,MAX_COUNT,TOMB_BATTLE,MINIBOSS_GEAR_COUNT,OMNI_TELEPORT_ITEM,testTeleportDestinations,omniTeleportDetails,materialSellPrice,FOODS,COOKING_DROPS,PREPARATION_RECIPES,preparationUnlocked,preparationReason,prepare,tombChestLoot,tombBattleLoot,tombExchangeRequirements,exchangeTombGear,grantLoot,lootHTML,COACH_FARE,RECALL_ITEM,COMPANION_TOKEN,awardStarterToken,companionTokenDetails,recallTarget,recallUseReason,coachTravelReason,recallDetails,KNOWLEDGE_SCROLLS,SCROLL_DROP_RATES,scrollDrops,addScrolls,scrollDetails,ITEMS,MATERIAL_PRICES,COMBINE_COSTS,COMBINE_RECIPES,combineReason,combine,CRAFT_RARITIES,CRAFT_LEVEL_GROUPS,CRAFT_COSTS,craftRecipes,weaponRecipes,TRANSFER_COST,refine,refundFor,enhancementPreview,enhanceReason,enhance,transferReason,transferEnhancement,DISASSEMBLY_TIERS,disassemblyMaterials,disassembleReason,disassemble,craftChances,craftReason,craft,MATERIAL_DROPS,materialDrops,materialDetails,MAX_RELZ,normalize,format,walletHTML,potionEffect,itemHTML,gearHTML,gearSellPrice,NORMAL_GEAR_DROP_CHANCE,NORMAL_LOOT,MINIBOSS_LOOT,equipmentDropPool,equipmentDrops,minibossDrops,minibossLootSummary,buy,buyGear,sell,itemUseReason,assign,ability,consume,reward,inventoryEntries,createUI};
})(globalThis);
