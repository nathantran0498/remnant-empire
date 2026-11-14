(function(root){
'use strict';
const R=root.RemnantRules,C=R.CLASSES;
const damage=(type,min,max,extra={})=>({damageType:type,[type]:{min:{base:min,[type==='physical'?'strength':'innerPower']:1,...extra},max:{base:max,[type==='physical'?'strength':'innerPower']:1,...extra}}});
const secondary=(type,stat,scale)=>({type,min:{[stat]:scale},max:{[stat]:scale}});
const status=(type,turns,chance,extras={})=>({type,turns,chance,requiresHit:false,...extras});
function add(cls,id,name,level,branch,meta,at,required=[]){const s={id,name,level,branch:C[cls].branches[branch],activation:'active',type:'action',kind:'enemy',range:1.5,cost:2,cd:1,icon:C[cls].icon,prereqs:required.map(x=>[x,1]),...meta,...at(1),at};C[cls].skills.push(s);return s;}
const A=add,P=(cls,id,name,level,branch,at,required=[])=>A(cls,id,name,level,branch,{activation:'passive',cost:0,cd:0,kind:'passive',icon:'✦'},at,required);
C.Fighter.basic={damageType:'physical',physical:{min:{strength:.9},max:{strength:1.1}}};
C.Paladin.basic={damageType:'physical',physical:{min:{strength:.75,innerPower:.5},max:{strength:.95,innerPower:.5}}};
C.Rogue.basic={damageType:'physical',physical:{min:{strength:.85},max:{strength:1.05}}};
C.Wizard.basic={damageType:'magic',magic:{min:{innerPower:.7},max:{innerPower:.85}}};
C.Ranger.basic={damageType:'physical',physical:{min:{strength:.8},max:{strength:.95}}};
C.Warlock.basic={damageType:'magic',magic:{min:{innerPower:.8},max:{innerPower:.95}}};
// Skill identities follow the specification; numerical damage/healing/shields are tuned in v0.11.
A('Fighter','fighter-strike','Đoạn Trảm',1,0,{},r=>damage('physical',6+3.5*(r-1),10+3.5*(r-1)));
A('Fighter','fighter-wind','Hồi Phục',1,1,{kind:'buff',canSelf:true,range:3,type:'bonus',cost:3,cd:3,icon:'✚'},r=>({healing:{min:{base:12+3*(r-1),health:.06},max:{base:18+3*(r-1),health:.06}},regen:{turns:3,healing:{min:{base:2+(r-1),health:.01},max:{base:4+(r-1),health:.01}}}}));
A('Fighter','fighter-golden','Kim Giáp',5,1,{kind:'self',range:0,type:'bonus',cost:3,cd:5,icon:'◇'},r=>({buffs:[{type:'armorWard',turns:2,power:.15+.05*(r-1)}]}),['fighter-strike']);
P('Fighter','fighter-strength','Cường Lực',5,0,r=>({bonus:{strength:2*r}}),['fighter-wind']);
A('Fighter','fighter-bleed','Lạc Huyết Trảm',10,0,{cost:5,cd:5},r=>({...damage('physical',12+4.5*(r-1),19+4.5*(r-1)),status:status('bleed',3,25+5*(r-1))}));
A('Fighter','fighter-sweep','Bán Nguyệt Trảm',15,2,{kind:'self',range:0,radius:1.2,cost:2,cd:2,icon:'◉'},r=>damage('physical',8+3*(r-1),13+3*(r-1)),['fighter-golden']);
A('Fighter','fighter-rally','Hiệu Triệu',15,2,{kind:'self',range:0,radius:1.5,type:'bonus',cost:4,cd:3,icon:'⚑'},r=>({aura:status('accuracyDown',2,100,{amount:10+5*(r-1)})}),['fighter-strength']);
P('Fighter','fighter-endurance','Bền Bỉ',20,1,r=>({passive:{endurance:.01+.005*(r-1)}}));
A('Fighter','fighter-break','Phá Giáp',25,0,{cost:4,cd:4},r=>({...damage('physical',18+6*(r-1),27+6*(r-1)),status:status('armorBreak',2,35,{power:.25})}),['fighter-sweep']);
A('Fighter','fighter-counter','Phản Đòn',25,1,{kind:'self',range:0,type:'bonus',cost:6,cd:6},r=>({buffs:[{type:'counter',turns:3,chance:60+5*(r-1)}]}),['fighter-rally']);
A('Fighter','fighter-quake','Địa Chấn',30,2,{kind:'area',shape:'line',range:2.7,width:1.2,cost:5,cd:4,icon:'≋'},r=>({...damage('physical',15+5*(r-1),23+5*(r-1)),status:status('knockback',0,35+5*(r-1),{requiresHit:true,distance:1.5})}));
A('Paladin','paladin-smite','Trừng Phạt',1,0,{},r=>({...damage('physical',4+3*(r-1),8+3*(r-1)),secondary:secondary('magic','innerPower',.4+.025*(r-1)),status:status('slow',1,20+5*(r-1),{power:.5})}));
A('Paladin','paladin-shield','Khiên Thánh',1,1,{kind:'self',range:0,type:'bonus',cost:3,cd:4,icon:'◇'},r=>({shieldFlat:16+6*(r-1),shieldHealth:.12,shieldTurns:2}));
A('Paladin','paladin-bash','Khiên Chấn',5,0,{cost:3,cd:1},r=>({...damage('magic',6+3*(r-1),11+3*(r-1),{health:.03+.005*(r-1)}),status:status('stun',1,20+5*(r-1))}),['paladin-smite']);
P('Paladin','paladin-blessing','Chúc Phúc',5,1,r=>({bonus:{health:20*r}}),['paladin-shield']);
A('Paladin','paladin-judgment','Thiên Phạt',10,2,{cost:4,cd:5},r=>({...damage('magic',12+4*(r-1),18+4*(r-1),{health:.03+.005*(r-1)}),status:status('divineDot',2,40+5*(r-1),{requiresHit:true})}));
A('Paladin','paladin-leap','Thiên Giáng',15,0,{kind:'area',range:2.5,radius:1.2,teleport:true,overWalls:true,cost:5,cd:5,icon:'✦'},r=>({...damage('physical',9+3.5*(r-1),15+3.5*(r-1)),secondary:secondary('magic','innerPower',.45+.025*(r-1)),status:status('offBalance',2,35+5*(r-1),{requiresHit:true,power:.25})}),['paladin-bash']);
P('Paladin','paladin-resilience','Thiên Kháng',15,1,r=>({bonus:{damageReduction:.5*r}}),['paladin-blessing']);
A('Paladin','paladin-verdict','Thần Phạt',20,2,{cost:6,cd:4},r=>({...damage('physical',14+5*(r-1),23+5*(r-1)),secondary:secondary('magic','innerPower',.45+.025*(r-1)),status:status('blind',1,45+5*(r-1),{power:.25})}));
A('Paladin','paladin-divine-blessing','Thần Phúc',25,2,{kind:'self',range:0,type:'bonus',cost:5,cd:6},r=>({buffs:[{type:'divineBlessing',turns:3,amount:16+8*(r-1)}]}),['paladin-leap']);
P('Paladin','paladin-amplify','Chúc Phúc Cường Hoá',25,1,r=>({passive:{healingBonus:.15+.025*(r-1)}}),['paladin-resilience']);
A('Paladin','paladin-radiance','Chiến Thần Quang Phá',30,2,{kind:'self',range:0,radius:1.7,cost:7,cd:5,icon:'☀'},r=>({...damage('magic',13+4*(r-1),21+4*(r-1)),secondary:secondary('physical','strength',.35+.025*(r-1)),status:status('slow',2,45+5*(r-1),{power:.5}),buffs:[{type:'damageWard',turns:2,amount:10+2.5*(r-1)}]}));
A('Rogue','rogue-dagger','Phi Đao',1,0,{range:3,icon:'➶'},r=>damage('physical',5+3*(r-1),10+3*(r-1)));
A('Rogue','rogue-evasion','Thoắt Ẩn Thoắt Hiện',1,1,{kind:'self',range:0,type:'bonus',cost:3,cd:4,icon:'◈'},r=>({buffs:[{type:'evasionBuff',turns:2,amount:15+5*(r-1)}]}));
A('Rogue','rogue-finisher','Mũi Tên Đoạt Mệnh',5,0,{range:3,cost:4,cd:4,icon:'➶'},r=>({...damage('physical',10+4*(r-1),17+4*(r-1)),executeThreshold:.15}),['rogue-dagger']);
P('Rogue','rogue-keen','Lưỡi Dao Sắc Bén',5,0,r=>({bonus:{critChance:3*r}}),['rogue-evasion']);
A('Rogue','rogue-step','Bước Chân Đạo Tặc',10,1,{kind:'self',range:0,type:'bonus',cost:6,cd:4,icon:'↗'},r=>({buffs:[{type:'nextMove',turns:1,amount:3},{type:'nextStrike',turns:1,power:.15+.05*(r-1)}]}));
A('Rogue','rogue-backstab','Đâm Lén',15,2,{cost:5,cd:4},r=>({...damage('physical',14+5*(r-1),22+5*(r-1)),targetHealthDamage:.07+.005*(r-1)}),['rogue-finisher']);
A('Rogue','rogue-enchant','Dao Cường Hoá',15,1,{kind:'self',range:0,type:'bonus',cost:5,cd:6},r=>({buffs:[{type:'enchant',turns:3,critBonus:10+5*(r-1),procChance:45,debuffTurns:2}]}),['rogue-keen']);
A('Rogue','rogue-assassinate','Ám Sát',20,2,{range:4.5,teleportToTarget:true,overWalls:true,cost:8,cd:5,icon:'✦'},r=>({...damage('physical',24+7*(r-1),36+7*(r-1)),bonusBelow:{threshold:.35,power:.25}}));
P('Rogue','rogue-trial','Đòn Thử Thách',25,2,r=>({passive:{trueOnHit:.05+.025*(r-1)}}),['rogue-backstab']);
A('Rogue','rogue-mirage','Biến Ảnh',25,1,{kind:'self',range:0,type:'bonus',cost:7,cd:5,icon:'◈'},r=>({buffs:[{type:'mirage',turns:2,amount:4+2*(r-1),stacks:0}]}));
A('Rogue','rogue-storm','Phi Đao Tử Thần',30,0,{kind:'self',range:0,radius:1.7,cost:7,cd:5,icon:'✣'},r=>({...damage('physical',12+4*(r-1),20+4*(r-1)),shieldPerHit:.02+.005*(r-1)}));
A('Wizard','wizard-fire','Hoả Chú',1,0,{range:4.5,cost:3,cd:1,icon:'♨'},r=>({...damage('magic',7+4*(r-1),12+4*(r-1)),status:status('burn',2,25+5*(r-1))}));
A('Wizard','wizard-shield','Băng Giáp',1,1,{kind:'self',range:0,type:'bonus',cost:3,cd:4,icon:'❄'},r=>({buffs:[{type:'iceArmor',turns:2,scale:.25+.05*(r-1)}]}));
P('Wizard','wizard-inner-fire','Nội Hoả',5,0,r=>({bonus:{innerPower:5*r,energy:r}}),['wizard-fire']);
A('Wizard','wizard-frost','Băng Chú',5,1,{kind:'enemy',range:4.5,radius:1.2,cost:3,cd:3,icon:'❄'},r=>({...damage('magic',5+3*(r-1),11+3*(r-1)),status:status('chill',2,35+5*(r-1),{requiresHit:true,power:.4})}),['wizard-shield']);
A('Wizard','wizard-meteor','Thiên Thạch',10,2,{kind:'area',range:4.5,radius:1.5,cost:5,cd:4,icon:'☄',overWalls:true},r=>({...damage('magic',12+5*(r-1),21+5*(r-1)),status:status('stun',1,30+5*(r-1),{requiresHit:true})}));
A('Wizard','wizard-shock','Điện Kích',15,0,{range:4.5,cost:5,cd:3,icon:'ϟ'},r=>({...damage('magic',17+6*(r-1),28+6*(r-1)),status:status('paralysis',1,35+5*(r-1))}));
A('Wizard','wizard-poison-pool','Hồ Nước Ăn Mòn',15,2,{kind:'zone',range:4.5,radius:1.7,cost:4,cd:3,icon:'◉'},r=>({zoneTurns:1,zoneStatus:status('resistBreak',2,100,{power:.25+.05*(r-1)})}));
A('Wizard','wizard-fireball','Hoả Hoàn',20,0,{kind:'area',range:4.5,radius:1.5,cost:7,cd:5,icon:'♨'},r=>({...damage('magic',14+5*(r-1),24+5*(r-1)),status:status('burn',2,45+5*(r-1),{requiresHit:true})}));
A('Wizard','wizard-gale','Cuồng Phong',25,2,{kind:'area',shape:'cone',range:2.7,angle:Math.PI/3,cost:7,cd:5,icon:'≋'},r=>({...damage('magic',16+6*(r-1),27+6*(r-1)),status:status('knockback',0,40+5*(r-1),{requiresHit:true,distance:1})}));
P('Wizard','wizard-breath','Thông Khí',25,1,r=>({bonus:{internalEnergy:1+.5*(r-1)}}));
A('Wizard','wizard-mastery','Thuật Pháp Tinh Thông',30,1,{kind:'self',range:0,type:'bonus',cost:7,cd:5},r=>({buffs:[{type:'arcaneMastery',turns:2,power:.2+.025*(r-1),extraCost:1}]}));
// Proposed Ranger tree: ranged physical damage, predictable trap placement and limited control.
A('Ranger','ranger-shot','Xạ Kích',1,0,{range:5,icon:'➶'},r=>damage('physical',4+3*(r-1),9+3*(r-1)));
A('Ranger','ranger-snare','Bẫy Kẹp',1,1,{kind:'trap',range:4,radius:1,cost:3,cd:3,icon:'⌘'},r=>({...damage('physical',4+3*(r-1),9+3*(r-1)),trapStatus:status('root',1,35+5*(r-1),{requiresHit:true})}));
A('Ranger','ranger-retreat','Lùi Chiến Thuật',5,2,{kind:'self',range:0,type:'bonus',cost:3,cd:3,icon:'↗'},r=>({extraMove:2+.5*(r-1)}),['ranger-shot']);
P('Ranger','ranger-focus','Tâm Nhãn',5,0,r=>({bonus:{accuracy:4*r}}),['ranger-snare']);
A('Ranger','ranger-pierce','Xuyên Giáp',10,0,{range:5,cost:4,cd:4,icon:'➶'},r=>({...damage('physical',14+5*(r-1),22+5*(r-1)),ignoreArmor:.25+.05*(r-1)}));
A('Ranger','ranger-thorns','Bẫy Gai',15,1,{kind:'trap',range:4,radius:1.2,cost:4,cd:4,icon:'✣'},r=>({...damage('physical',8+4*(r-1),15+4*(r-1)),trapStatus:status('bleed',2,35+5*(r-1),{requiresHit:true})}),['ranger-snare']);
A('Ranger','ranger-hawkeye','Mắt Ưng',15,0,{kind:'self',range:0,type:'bonus',cost:4,cd:5},r=>({buffs:[{type:'precision',turns:2,accuracy:10+5*(r-1),critBonus:5+2.5*(r-1)}]}),['ranger-focus']);
A('Ranger','ranger-rain','Mưa Tên',20,0,{kind:'area',range:4.5,radius:1.4,cost:6,cd:5,icon:'✣'},r=>({...damage('physical',10+3.5*(r-1),17+3.5*(r-1)),status:status('slow',2,30+5*(r-1),{requiresHit:true,power:.5})}));
P('Ranger','ranger-survival','Sinh Tồn Hoang Dã',25,2,r=>({bonus:{critDamage:3*r}}),['ranger-retreat']);
A('Ranger','ranger-volley','Tiễn Phong',25,0,{kind:'area',shape:'line',range:5.5,width:1.2,cost:6,cd:4,icon:'➶'},r=>({...damage('physical',16+5.5*(r-1),25+5.5*(r-1)),status:status('offBalance',2,35+5*(r-1),{requiresHit:true,power:.25})}),['ranger-hawkeye']);
A('Ranger','ranger-tempest','Bão Tiễn',30,0,{kind:'area',range:5,radius:1.5,cost:7,cd:5,icon:'✣'},r=>({...damage('physical',14+4.5*(r-1),23+4.5*(r-1)),status:status('root',1,30+5*(r-1),{requiresHit:true})}));
// Proposed Warlock tree: short/mid-range physical and magic abilities with explicit self sustain.
A('Warlock','warlock-drain','Hút Sinh Lực',1,0,{range:4,cost:3,cd:1,icon:'☽'},r=>({...damage('magic',5+3*(r-1),10+3*(r-1)),drain:.25+.05*(r-1)}));
A('Warlock','warlock-armor','Huyết Giáp',1,0,{kind:'self',range:0,type:'bonus',cost:3,cd:3,icon:'◇'},r=>({hpCost:.06,shieldFlat:12+5*(r-1),shieldHealth:.10,shieldTurns:2}));
A('Warlock','warlock-chain','Xiềng Huyết',5,2,{range:4,cost:3,cd:3,icon:'⌘'},r=>({...damage('physical',10+4*(r-1),17+4*(r-1)),status:status('root',1,25+5*(r-1),{requiresHit:true})}),['warlock-drain']);
P('Warlock','warlock-covenant','Huyết Ước',5,0,r=>({bonus:{omniVamp:.5*r}}),['warlock-armor']);
A('Warlock','warlock-curse','Lời Nguyền Bệnh Tật',10,1,{range:5,cost:4,cd:4},r=>({...damage('magic',11+4*(r-1),18+4*(r-1)),status:status('disease',2,30+5*(r-1),{requiresHit:true})}));
A('Warlock','warlock-harvest','Thu Hoạch',15,0,{kind:'self',range:0,radius:1.6,cost:5,cd:4,icon:'☽'},r=>({...damage('magic',8+3*(r-1),15+3*(r-1)),drain:.25+.05*(r-1)}),['warlock-chain']);
A('Warlock','warlock-convert','Chuyển Hoá',15,0,{kind:'self',range:0,type:'bonus',cost:0,cd:4,icon:'↻'},r=>({hpCost:.05,manaGain:3+(r-1)}),['warlock-covenant']);
A('Warlock','warlock-eclipse','Nhật Thực',20,1,{kind:'area',range:5,radius:1.8,cost:6,cd:5,icon:'◉'},r=>({...damage('magic',11+4*(r-1),19+4*(r-1)),status:status('silence',1,35+5*(r-1),{requiresHit:true})}));
P('Warlock','warlock-mastery','Tinh Thông Hắc Thuật',25,2,r=>({bonus:{innerPower:4*r,magicResist:3*r}}),['warlock-harvest']);
A('Warlock','warlock-sunder','Liềm Hư Không',25,2,{range:4,cost:6,cd:4},r=>({...damage('physical',20+6*(r-1),30+6*(r-1)),status:status('armorBreak',2,35+5*(r-1),{requiresHit:true,power:.25})}),['warlock-convert']);
A('Warlock','warlock-apocalypse','Đại Nạn Huyết Nguyệt',30,1,{kind:'self',range:0,radius:2.2,cost:7,cd:5,icon:'☽'},r=>({...damage('magic',14+5*(r-1),24+5*(r-1)),status:status('weakness',2,40+5*(r-1),{requiresHit:true,power:.15}),drain:.2}));
const columns={Ranger:{'ranger-focus':0,'ranger-retreat':1,'ranger-hawkeye':0,'ranger-thorns':1,'ranger-volley':0,'ranger-survival':1}};
for(const [classId,c] of Object.entries(C)){
 const previous=[null,null];
 for(const level of [1,5,10,15,20,25,30]){const row=c.skills.filter(n=>n.level===level);row.forEach((n,index)=>{n.column=columns[classId]?.[n.id]??(row.length===1?0:index);if(level%2===0){n.column=null;n.prereqs=[];return;}n.prereqs=previous[n.column]?[[previous[n.column],1]]:[];previous[n.column]=n.id;});}
}
for(const c of Object.values(C)){c.skills.sort((a,b)=>a.level-b.level);c.passives=c.skills.filter(s=>s.activation==='passive');}
root.RemnantSkillCatalog={damage};
})(globalThis);
