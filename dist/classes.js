(function(root){
  'use strict';
  const DAMAGE_TYPES={physical:{label:'Vật lý',color:'#f16d68'},magic:{label:'Phép',color:'#70b6ff'},true:{label:'Chuẩn',color:'#ffffff'}};
  function damageTypeOf(skill){return skill.damageType||['physical','magic','true'].find(type=>!!skill[type])||null;}
  function damageAppearance(type,critical=false){return {color:critical?'#ffab45':DAMAGE_TYPES[type]?.color||DAMAGE_TYPES.physical.color,weight:critical?800:500};}

  const legacyKeys={hp:'health',ad:'strength',ap:'innerPower',resist:'magicResist'};
  const ability=(id,name,level,branch,options)=>({id,name,level,branch,cost:2,cd:2,type:'action',kind:'enemy',range:1.6,icon:'⚔',...normalizeDefinition(options)});
  const CLASSES={
    Fighter:{icon:'⚔',color:'#b58b53',role:'Đấu sĩ cận chiến',summary:'Tay đôi bền bỉ, sát thương vật lý ổn định. Mạnh khi cô lập một đối thủ.',weakness:'Tầm đánh ngắn; cần tiếp cận trước khi gây sát thương.',
      base:{hp:116,ad:24,ap:0,armor:14,resist:10},growth:{hp:11,ad:2.8,ap:0,armor:1.6,resist:1.2},move:5,range:1.6,crit:8,
      basic:{physical:{ad:1}},branches:['Đấu kiếm','Bền bỉ','Chiến trận'],passive:'Đấu tay đôi: +12% sát thương vật lý nếu chỉ có một địch sống trong 2 m quanh bạn.',
      mastery15:'Đấu tay đôi tăng từ 12% lên 16%.',mastery20:'Hồi sức giảm 1 lượt hồi chiêu.',
      skills:[
        ability('fighter-strike','Đòn quyết đấu',1,'Đấu kiếm',{physical:{ad:1.2},cd:0,description:'Đòn vật lý mạnh, hiệu quả trong giao tranh một đối một.'}),
        ability('fighter-wind','Hồi sức',1,'Bền bỉ',{type:'bonus',kind:'self',range:0,cost:3,cd:4,icon:'✚',healHP:.18,healFlat:4,description:'Hồi 18% HP tối đa + 4 HP.'}),
        ability('fighter-guard','Thế thủ',3,'Bền bỉ',{type:'bonus',kind:'self',range:0,cd:3,icon:'◇',guard:.25,description:'Giảm 25% sát thương Vật lý và Phép nhận đến đầu lượt tiếp theo.'}),
        ability('fighter-sweep','Quét kiếm',5,'Chiến trận',{kind:'self',range:0,radius:2,physical:{ad:.85},cost:3,cd:3,icon:'◉',description:'Gây sát thương vật lý cho địch trong 2 m quanh bạn.'}),
        ability('fighter-break','Phá giáp',7,'Đấu kiếm',{physical:{ad:1.1},cost:3,cd:3,status:{type:'shred',turns:2,power:.25},description:'Giảm 25% giáp vật lý của mục tiêu trong 2 lượt.'}),
        ability('fighter-duel','Huyết chiến',10,'Chiến trận',{physical:{ad:1.8},cost:5,cd:5,drain:.2,description:'Đòn tay đôi mạnh; hồi 20% sát thương HP thực gây, tối đa 20% HP của bạn.'})
      ]},
    Paladin:{icon:'♜',color:'#c4b779',role:'Hộ vệ và khống chế',summary:'Chống chịu cao, ghìm chân và làm choáng. Kết hợp vũ khí với thánh thuật.',weakness:'Di chuyển chậm; sát thương duy trì thấp hơn Fighter.',
      base:{hp:132,ad:18,ap:8,armor:18,resist:16},growth:{hp:12,ad:2,ap:.9,armor:1.9,resist:1.6},move:4.5,range:1.6,crit:5,
      basic:{physical:{ad:.95}},branches:['Thánh chiến','Bảo hộ','Phán quyết'],passive:'Bảo hộ: khi còn khiên, giảm thêm 8% sát thương vật lý nhận vào.',
      mastery15:'Khiên thánh tạo thêm 20% khiên.',mastery20:'Lần khống chế đầu mỗi lượt gây thêm 25% AP sát thương phép.',
      skills:[
        ability('paladin-smite','Trừng phạt',1,'Thánh chiến',{physical:{ad:1.2},cd:1,status:{type:'slow',turns:2,power:.25},description:'Sát thương vật lý, làm chậm di chuyển 25% trong 2 lượt.'}),
        ability('paladin-shield','Khiên thánh',1,'Bảo hộ',{type:'bonus',kind:'self',range:0,cost:3,cd:4,icon:'◇',shieldHP:.2,shieldAP:.5,description:'Tạo khiên bằng 20% HP tối đa + 50% AP đến đầu lượt sau.'}),
        ability('paladin-bash','Khiên chấn',3,'Phán quyết',{physical:{ad:1.1},cost:3,cd:4,status:{type:'stun',turns:1},description:'Làm choáng 1 lượt. Địch được kháng choáng ngắn hạn sau khi trúng.'}),
        ability('paladin-chain','Xiềng thánh',5,'Phán quyết',{range:4,magic:{ap:1.5},cost:3,cd:3,status:{type:'root',turns:1},icon:'⌘',description:'Bất động 1 lượt; địch vẫn được tấn công nếu đủ tầm.'}),
        ability('paladin-aura','Hào quang ràng buộc',7,'Bảo hộ',{type:'bonus',kind:'self',range:0,cost:4,cd:5,aura:{radius:2.5,type:'slow',turns:2,power:.4},icon:'◌',description:'Làm chậm di chuyển 40% địch trong 2,5 m, kéo dài 2 lượt.'}),
        ability('paladin-verdict','Phán quyết',10,'Thánh chiến',{magic:{ap:3.6},cost:5,cd:5,status:{type:'stun',turns:1},description:'Đòn phép mạnh và choáng 1 lượt; tuân theo kháng choáng.'})
      ]},
    Rogue:{icon:'◈',color:'#aa9bba',role:'Cơ động và kết liễu',summary:'Áp sát nhanh, khai thác sơ hở và kết liễu mục tiêu yếu máu.',weakness:'Ít HP và kháng; mất ưu thế khi không tạo được sơ hở.',
      base:{hp:94,ad:25,ap:0,armor:8,resist:8},growth:{hp:8.5,ad:3,ap:0,armor:1,resist:1},move:6,range:1.5,crit:15,
      basic:{physical:{ad:.95}},branches:['Sơ hở','Cơ động','Ám sát'],passive:'Khai thác sơ hở: một đòn đơn mục tiêu mỗi lượt được +25% sát thương vật lý lên địch bị đánh dấu, khống chế hoặc còn ≤35% HP.',
      mastery15:'Khai thác sơ hở tăng từ 25% lên 35%.',mastery20:'Sát thương chí mạng tăng từ ×1,5 lên ×1,75.',
      skills:[
        ability('rogue-expose','Vạch sơ hở',1,'Sơ hở',{physical:{ad:1},cd:1,status:{type:'exposed',turns:2},description:'Gây sát thương và đánh dấu sơ hở trong 2 lượt.'}),
        ability('rogue-ambush','Phục kích',1,'Ám sát',{type:'bonus',kind:'self',range:0,cd:3,icon:'◈',ambush:true,description:'Đòn đơn mục tiêu kế tiếp trong lượt được xem là đánh vào sơ hở.'}),
        ability('rogue-step','Bước bóng',3,'Cơ động',{type:'bonus',kind:'self',range:0,cd:3,icon:'↗',extraMove:2,description:'Thêm 2 m di chuyển trong lượt hiện tại.'}),
        ability('rogue-finish','Kết liễu',5,'Ám sát',{range:1.5,physical:{ad:1.25},executeAD:.55,executeThreshold:.35,cost:3,cd:3,description:'Thêm 55% AD nếu mục tiêu đang còn ≤35% HP. Không giết tức thì.'}),
        ability('rogue-knives','Mưa dao',7,'Sơ hở',{kind:'area',range:5,radius:1.7,physical:{ad:.7},cost:3,cd:4,status:{type:'exposed',turns:1},icon:'✣',description:'Đánh vùng nhỏ bằng sát thương vật lý và tạo sơ hở 1 lượt.'}),
        ability('rogue-assassinate','Ám sát',10,'Ám sát',{range:2,physical:{ad:1.6},executeAD:1,executeThreshold:.35,cost:5,cd:5,description:'Đòn bùng nổ, thêm 100% AD khi mục tiêu còn ≤35% HP.'})
      ]},
    Ranger:{icon:'➶',color:'#91b278',role:'Thiện xạ và cạm bẫy',summary:'Giữ cự ly, bắn vật lý tầm xa và đặt bẫy chặn đường áp sát.',weakness:'Sát thương giảm khi bị áp sát dưới 2 m; bẫy cần chọn vị trí hợp lý.',
      base:{hp:102,ad:23,ap:0,armor:9,resist:9},growth:{hp:9,ad:2.7,ap:0,armor:1.1,resist:1.1},move:5.5,range:9,crit:10,
      basic:{physical:{ad:.88}},branches:['Thiện xạ','Cạm bẫy','Sinh tồn'],passive:'Cự ly tối ưu: +10% sát thương vật lý trực tiếp ở cự ly ≥5 m; −20% dưới 2 m. Bẫy không chịu phạt cự ly.',
      mastery15:'Cự ly tối ưu kích hoạt từ 4 m.',mastery20:'Bẫy gây thêm 25% sát thương.',
      skills:[
        ability('ranger-shot','Bắn chính xác',1,'Thiện xạ',{range:10,physical:{ad:1.15},cd:1,icon:'➶',description:'Một mũi tên mạnh; cần đường nhìn tới mục tiêu.'}),
        ability('ranger-snare','Bẫy kẹp',1,'Cạm bẫy',{kind:'trap',range:6,cost:2,cd:3,radius:1,physical:{ad:.75},trapStatus:{type:'root',turns:1},icon:'⌘',description:'Đặt trên đất trống, tồn tại 3 vòng. Địch đi qua bị sát thương và dừng di chuyển. Tối đa 2 bẫy.'}),
        ability('ranger-retreat','Lùi chiến thuật',3,'Sinh tồn',{type:'bonus',kind:'self',range:0,cd:3,extraMove:2,icon:'↗',description:'Thêm 2 m di chuyển trong lượt để giữ cự ly.'}),
        ability('ranger-thorns','Bẫy gai',5,'Cạm bẫy',{kind:'trap',range:6,radius:1,cost:3,cd:3,physical:{ad:.85},trapStatus:{type:'bleed',turns:2,physical:{ad:.2}},icon:'✣',description:'Bẫy gây sát thương vật lý, chảy máu 2 lượt; tồn tại 3 vòng, chung giới hạn 2 bẫy.'}),
        ability('ranger-pierce','Xuyên giáp',7,'Thiện xạ',{range:10,physical:{ad:1.1},ignoreArmor:.4,cost:3,cd:3,icon:'➶',description:'Bỏ qua 40% giáp vật lý của mục tiêu.'}),
        ability('ranger-rain','Mưa tên',10,'Thiện xạ',{kind:'area',range:10,radius:2.5,physical:{ad:.95},cost:5,cd:5,status:{type:'slow',turns:2,power:.3},icon:'✣',description:'Mưa tên trong bán kính 2,5 m; làm chậm 30% trong 2 lượt.'})
      ]},
    Warlock:{icon:'☽',color:'#ac82a8',role:'Pháp sư duy trì giao tranh',summary:'Có kỹ năng vật lý và phép ở tầm gần–trung, nguyền rủa và hút máu để trụ lại.',weakness:'Tầm ngắn hơn Wizard; phải chịu rủi ro khi đổi HP lấy giáp hoặc mana.',
      base:{hp:110,ad:12,ap:17,armor:11,resist:14},growth:{hp:10,ad:1.4,ap:2.1,armor:1.2,resist:1.5},move:5,range:6,crit:5,
      basic:{magic:{ap:1.05}},branches:['Huyết ước','Nguyền rủa','Hư không'],passive:'Hấp huyết: hồi 10% sát thương HP thực gây, tối đa 8% HP tối đa mỗi lượt của bạn; không tính sát thương vào khiên hay phần dư khi kết liễu.',
      mastery15:'Hấp huyết tăng từ 10% lên 14%.',mastery20:'Giới hạn Hấp huyết tăng từ 8% lên 10% HP mỗi lượt.',
      skills:[
        ability('warlock-drain','Hút sinh lực',1,'Huyết ước',{range:6,magic:{ap:1.15},drain:.45,cd:1,icon:'☽',description:'Gây sát thương phép; hồi 45% sát thương HP thực gây, tối đa 20% HP mỗi lần dùng.'}),
        ability('warlock-armor','Huyết giáp',1,'Huyết ước',{type:'bonus',kind:'self',range:0,cost:3,cd:4,hpCost:.06,shieldHP:.3,icon:'◇',description:'Đổi 6% HP tối đa lấy khiên bằng 30% HP tối đa. Không thể tự hạ mình.'}),
        ability('warlock-convert','Chuyển hóa',3,'Huyết ước',{type:'bonus',kind:'self',range:0,cost:0,cd:4,hpCost:.08,manaGain:2,icon:'↻',description:'Đổi 8% HP tối đa lấy 2 mana. Không thể tự hạ mình.'}),
        ability('warlock-curse','Bùng nổ nguyền',5,'Nguyền rủa',{kind:'area',range:6,radius:2,magic:{ap:.9},cost:4,cd:3,status:{type:'curse',turns:2,magic:{ap:.2}},icon:'◉',description:'Sát thương phép theo vùng và lời nguyền gây sát thương phép ở đầu lượt người tạo trong 2 lượt.'}),
        ability('warlock-chain','Xiềng linh hồn',7,'Hư không',{range:5,physical:{ad:1.2},cost:3,cd:4,status:{type:'root',turns:1},icon:'⌘',description:'Đòn vật lý, bất động mục tiêu 1 lượt.'}),
        ability('warlock-harvest','Thu hoạch',10,'Hư không',{kind:'area',range:5,radius:2,magic:{ap:1.35},drain:.35,cost:5,cd:5,icon:'☽',description:'Hút sinh lực theo vùng; hồi 35% sát thương HP thực gây, tối đa 20% HP mỗi lần dùng.'})
      ]},
    Wizard:{icon:'✧',color:'#7da8bb',role:'Pháp sư tầm xa',summary:'Phép đơn mục tiêu, AOE mạnh và tương tác lửa–băng ở cự ly xa.',weakness:'HP và giáp vật lý thấp; kỹ năng AOE tốn mana và có hồi chiêu.',
      base:{hp:86,ad:0,ap:26,armor:6,resist:13},growth:{hp:8,ad:0,ap:3.1,armor:.8,resist:1.5},move:5,range:10,crit:5,
      basic:{magic:{ap:.72}},branches:['Hỏa thuật','Băng thuật','Tinh tú'],passive:'Giao thoa nguyên tố: phép băng trúng địch đang cháy sẽ tiêu thụ cháy, gây thêm 25% AP sát thương phép.',
      mastery15:'Giao thoa nguyên tố tăng từ 25% lên 45% AP.',mastery20:'Kỹ năng AOE giảm 1 mana, tối thiểu 1.',
      skills:[
        ability('wizard-fire','Đạn lửa',1,'Hỏa thuật',{range:10,magic:{ap:.95},cd:1,status:{type:'burn',turns:2,magic:{ap:.15}},icon:'♨',description:'Gây sát thương phép và cháy 2 lượt. Cháy áp lại làm mới, không cộng dồn.'}),
        ability('wizard-shield','Lá chắn ma thuật',1,'Tinh tú',{type:'bonus',kind:'self',range:0,cost:3,cd:4,shieldHP:.2,shieldAP:.3,icon:'◇',description:'Tạo khiên bằng 20% HP tối đa + 30% AP đến đầu lượt sau.'}),
        ability('wizard-frost','Băng tiễn',3,'Băng thuật',{range:10,magic:{ap:.9},cost:3,cd:2,element:'ice',status:{type:'slow',turns:2,power:.4},icon:'❄',description:'Làm chậm 40% trong 2 lượt. Kích hoạt Giao thoa nguyên tố lên địch đang cháy.'}),
        ability('wizard-fireball','Hỏa cầu',5,'Hỏa thuật',{kind:'area',range:9,radius:2.3,magic:{ap:.7},cost:4,cd:3,status:{type:'burn',turns:2,magic:{ap:.15}},icon:'♨',description:'Sát thương phép theo vùng và cháy 2 lượt.'}),
        ability('wizard-nova','Vòng băng',7,'Băng thuật',{kind:'area',range:9,radius:2,magic:{ap:.5},cost:4,cd:4,element:'ice',status:{type:'root',turns:1},icon:'❄',description:'Phép băng theo vùng, bất động địch 1 lượt.'}),
        ability('wizard-meteor','Thiên thạch',10,'Tinh tú',{kind:'area',range:10,radius:2.5,magic:{ap:1.2},cost:5,cd:5,overWalls:true,icon:'☄',description:'Sát thương phép lớn theo vùng; có thể vượt vật cản.'})
      ]}
  };
  const STAT_SCHEMA=[
    ['strength','Sức mạnh','Tăng sát thương vật lý.'],['innerPower','Nội lực','Tăng sát thương phép.'],
    ['armor','Giáp','Giảm sát thương vật lý phải chịu.'],['magicResist','Kháng phép','Giảm sát thương phép phải chịu.'],
    ['accuracy','Chính xác','Điểm chính xác đối kháng với Né tránh của mục tiêu.'],['evasion','Né tránh','Điểm né tránh đối kháng với Chính xác của người đánh.'],
    ['health','Máu','Lượng máu tối đa. Về 0 thì bị hạ gục.'],['energy','Năng lượng','Năng lượng tối đa dùng để thi triển kỹ năng.'],
    ['internalEnergy','Nội năng','Năng lượng hồi ở đầu mỗi lượt của nhân vật.'],['agility','Nhanh nhẹn','Ưu tiên thứ tự hành động; cao hơn đi trước.'],
    ['speed','Tốc độ','Số mét tối đa di chuyển mỗi lượt.'],['critChance','Tỉ lệ chí mạng','Xác suất đòn trực tiếp đơn mục tiêu chí mạng.'],
    ['critDamage','Sát thương chí mạng','Tổng sát thương khi chí mạng; mặc định 125%.'],['damageReduction','Giảm thương','Giảm toàn bộ sát thương sau giáp và kháng phép.']
  ];
  const profiles={
    Fighter:{accuracy:85,evasion:10,energy:6,internalEnergy:2,agility:10,speed:5,critChance:8,damageReduction:2,growth:{accuracy:1.5,evasion:.4,energy:.1,internalEnergy:.02,agility:.5,speed:.02,damageReduction:.05}},
    Paladin:{accuracy:82,evasion:8,energy:7,internalEnergy:2,agility:8,speed:4.5,critChance:5,damageReduction:4,growth:{accuracy:1.3,evasion:.3,energy:.1,internalEnergy:.02,agility:.4,speed:.015,damageReduction:.08}},
    Rogue:{accuracy:90,evasion:22,energy:6,internalEnergy:2,agility:15,speed:6,critChance:15,damageReduction:1,growth:{accuracy:1.7,evasion:.8,energy:.1,internalEnergy:.02,agility:.7,speed:.03,damageReduction:.03}},
    Ranger:{accuracy:92,evasion:16,energy:6,internalEnergy:2,agility:12,speed:5.5,critChance:10,damageReduction:1,growth:{accuracy:1.8,evasion:.6,energy:.1,internalEnergy:.02,agility:.55,speed:.025,damageReduction:.03}},
    Warlock:{accuracy:84,evasion:12,energy:7,internalEnergy:2.1,agility:9,speed:5,critChance:5,damageReduction:2,growth:{accuracy:1.4,evasion:.4,energy:.15,internalEnergy:.03,agility:.45,speed:.02,damageReduction:.05}},
    Wizard:{accuracy:86,evasion:12,energy:8,internalEnergy:2.4,agility:11,speed:5,critChance:5,damageReduction:1,growth:{accuracy:1.6,evasion:.5,energy:.2,internalEnergy:.04,agility:.5,speed:.02,damageReduction:.03}}
  };
  for(const [id,cls] of Object.entries(CLASSES)){
    const extra=profiles[id];
    cls.base=Object.fromEntries(Object.entries(cls.base).map(([key,value])=>[legacyKeys[key]||key,Math.max(1,value)]));
    cls.growth=Object.fromEntries(Object.entries(cls.growth).map(([key,value])=>[legacyKeys[key]||key,value]));
    Object.assign(cls.base,Object.fromEntries(Object.entries(extra).filter(([key])=>key!=='growth')),{critDamage:125});
    Object.assign(cls.growth,extra.growth,{critChance:0,critDamage:0});
    cls.basic=normalizeDefinition(cls.basic);
    cls.skills.forEach((skill,index)=>skill.level=[1,1,5,10,10,15][index]);
    cls.passive=wording(cls.passive);cls.mastery15=wording(cls.mastery15);cls.mastery20=wording(cls.mastery20);
    cls.passives=[];
  }
  CLASSES.Fighter.base.strength=19;
  CLASSES.Fighter.passives=[{id:'fighter-strength',name:'Cường lực',level:1,activation:'passive',target:'self',bonus:{strength:5},description:'Bản thân tăng vĩnh viễn 5 Sức mạnh.'}];
  const recovery=CLASSES.Fighter.skills.find(skill=>skill.id==='fighter-wind');
  Object.assign(recovery,{name:'Hồi phục',kind:'buff',canSelf:true,range:3,healHP:0,healFlat:0,healing:{min:{base:12,health:.05},max:{base:18,health:.05}},regen:{turns:3,healing:{min:{health:.03},max:{health:.04}}},description:'Hồi máu cho bản thân hoặc đồng đội trong 3 m; sau đó hồi phục định kỳ trong 3 lượt của người thi triển.'});
  CLASSES.Rogue.mastery20='Sát thương chí mạng tăng từ tổng 125% lên tổng 150%.';
  // Skills and equipment share the same core burning/bleeding semantics.
  for(const cls of Object.values(CLASSES))for(const skill of cls.skills){
    if(skill.status?.type==='burn')skill.status={type:'burn',coreEffect:'burn',turns:skill.status.turns};
    if(skill.trapStatus?.type==='bleed')skill.trapStatus={type:'bleed',coreEffect:'bleed',turns:skill.trapStatus.turns};
    if(skill.status?.coreEffect==='burn')skill.description=skill.description.replace(/cháy[^.]*\./i,'Thiêu Đốt: đầu lượt mục tiêu mất 1% Máu tối đa, trong 2 lượt của người thi triển.');
    if(skill.trapStatus?.coreEffect==='bleed')skill.description='Bẫy gây sát thương vật lý và Chảy Máu 2 lượt: đầu lượt mục tiêu nhận sát thương vật lý bằng 4% Máu tối đa. Bẫy tồn tại 3 lượt của người đặt, tối đa 2 bẫy.';
  }
  const SKILL_EFFECT_CHANCES={
    'fighter-break':60,
    'paladin-smite':45,'paladin-bash':45,'paladin-chain':50,'paladin-aura':65,'paladin-verdict':55,
    'rogue-expose':65,'rogue-knives':50,
    'ranger-snare':70,'ranger-thorns':55,'ranger-rain':45,
    'warlock-curse':50,'warlock-chain':50,
    'wizard-fire':40,'wizard-frost':50,'wizard-fireball':45,'wizard-nova':40
  };
  for(const cls of Object.values(CLASSES))for(const skill of cls.skills)for(const key of ['status','trapStatus','aura'])if(skill[key])Object.assign(skill[key],{chance:SKILL_EFFECT_CHANCES[skill.id]??50,chancePerRank:5});
  function wording(text=''){return text.replace(/\bAD\b/g,'Sức mạnh').replace(/\bAP\b/g,'Nội lực').replace(/HP/g,'Máu').replace(/mana/gi,'năng lượng');}
  function scaleFormula(formula,factor){if(typeof formula==='number')return formula*factor;return Object.fromEntries(Object.entries(formula).map(([key,value])=>[legacyKeys[key]||key,value*factor]));}
  function rangedFormula(formula){if(!formula)return undefined;if(formula.min!==undefined&&formula.max!==undefined)return {min:typeof formula.min==='number'?formula.min:scaleFormula(formula.min,1),max:typeof formula.max==='number'?formula.max:scaleFormula(formula.max,1)};return {min:scaleFormula(formula,.9),max:scaleFormula(formula,1.1)};}
  function normalizeDefinition(definition){const result={...definition};if(result.physical)result.physical=rangedFormula(result.physical);if(result.magic)result.magic=rangedFormula(result.magic);if(result.true)result.true=rangedFormula(result.true);if(result.physical||result.magic||result.true)result.damageType=damageTypeOf(result);if(result.status)result.status=normalizeDefinition(result.status);if(result.trapStatus)result.trapStatus=normalizeDefinition(result.trapStatus);result.description=wording(result.description);return result;}
  const clampLevel=level=>Math.max(1,Math.min(20,Math.floor(Number(level)||1)));
  const round2=value=>Math.round(value*100)/100;
  function statsFor(id,level=1){
    const cls=Object.hasOwn(CLASSES,id)?CLASSES[id]:null;if(!cls)throw Error('Class không hợp lệ.');
    level=clampLevel(level);const stats={};
    for(const [key,value] of Object.entries(cls.base))stats[key]=round2(value+(cls.growth[key]||0)*(level-1));
    for(const passive of cls.passives)if(passive.level<=level)for(const [key,bonus] of Object.entries(passive.bonus))stats[key]+=bonus;
    stats.health=Math.max(1,Math.floor(stats.health));stats.energy=Math.max(1,Math.floor(stats.energy));
    stats.critDamage=125;
    return {...stats,level,range:cls.range,hp:stats.health,ad:stats.strength,ap:stats.innerPower,resist:stats.magicResist,move:stats.speed,crit:stats.critChance,maxMana:stats.energy,manaRegen:stats.internalEnergy};
  }
  function coefficient(formula,stats){if(!formula)return 0;if(typeof formula==='number')return formula;return Math.max(0,(formula.base||0)+(formula.strength||formula.ad||0)*(stats.strength??stats.ad??1)+(formula.innerPower||formula.ap||0)*(stats.innerPower??stats.ap??1)+(formula.health||formula.hp||0)*(stats.maxhp||stats.health||stats.hp));}
  function damageRange(skill,stats){const one=(formula,edge)=>coefficient(formula?.[edge]??formula,stats);return Object.fromEntries(['min','max'].map(edge=>[edge,Object.fromEntries(Object.keys(DAMAGE_TYPES).map(type=>[type,one(skill[type],edge)]))]));}
  function rawDamage(skill,stats){const range=damageRange(skill,stats);return Object.fromEntries(Object.keys(DAMAGE_TYPES).map(type=>[type,(range.min[type]+range.max[type])/2]));}
  function mitigate(parts,target,ignoreArmor=0){
    const armor=Math.max(0,(target.armor||0)*(1-Math.max(target.statuses?.shred?.power||0,target.statuses?.armorBreak?.power||0))*(1-ignoreArmor));
    const resist=Math.max(0,(target.magicResist??target.resist??0)*(1-(target.statuses?.resistBreak?.power||0)));
    const physical=(parts.physical||0)*(target.classId==='Paladin'&&target.shield>0?.92:1);
    const reduction=1-Math.max(0,Math.min(100,target.damageReduction||0))/100;
    const ordinary=(physical*100/(100+armor)+(parts.magic||0)*100/(100+resist))*(1-Math.max(0,Math.min(.95,target.guard||0)));
    return (ordinary+(parts.true||0))*reduction;
  }
  function finalDamageRange(range,target,ignoreArmor=0,criticalMultiplier=1){
    const resolve=parts=>{if(!Object.keys(DAMAGE_TYPES).some(type=>(parts[type]||0)>0))return 0;return Math.max(1,Math.floor(mitigate(Object.fromEntries(Object.keys(DAMAGE_TYPES).map(type=>[type,(parts[type]||0)*criticalMultiplier])),target,ignoreArmor)));};
    return {min:resolve(range.min),max:resolve(range.max)};
  }
  function rollInt(min,max,random=Math.random){min=Math.floor(min);max=Math.max(min,Math.floor(max));return min+Math.floor(Math.max(0,Math.min(.999999999999,random()))*(max-min+1));}
  function hitChance(attacker,target){const accuracy=Math.max(0,Number(attacker.accuracy)||0),evasion=Math.max(0,Number(target.evasion)||0);return accuracy+evasion>0?accuracy/(accuracy+evasion):0;}
  function statusSucceeds(status,random=Math.random){return !!status&&random()*100<Math.max(0,Math.min(100,status.chance??50));}
  function createCooldown(turn,turns){const duration=Math.max(0,Math.floor(turns||0));return {duration,readyTurn:turn+duration+(duration?1:0)};}
  function cooldownRemaining(cooldown,turn){return cooldown?Math.max(0,Math.min(cooldown.duration,cooldown.readyTurn-turn)):0;}
  function healingRange(skill,stats){if(skill.healing)return {min:Math.max(1,Math.floor(coefficient(skill.healing.min,stats))),max:Math.max(1,Math.floor(coefficient(skill.healing.max,stats)))};const middle=(stats.maxhp||stats.health||stats.hp)*(skill.healHP||0)+(skill.healFlat||0);return {min:Math.max(1,Math.floor(middle*.9)),max:Math.max(1,Math.floor(middle*1.1))};}
  function targetAllowed(skill,source,target,distance){if(skill.kind==='buff')return target.team===source.team&&(target.id===source.id?!!skill.canSelf:distance<=skill.range);if(skill.kind==='self')return target.id===source.id;return target.team!==source.team&&distance<=skill.range;}
  function createTimedEffect(source,definition){return {...definition,sourceId:source.id,sourceName:source.name,lastSourceTurn:source.turnCount||0,turns:Math.max(1,Math.floor(definition.turns||1))};}
  function advanceSourceTurn(source,actors,{tick=()=>{},expire=()=>{}}={}){
    source.turnCount=(source.turnCount||0)+1;
    for(const target of actors)for(const group of ['statuses','buffs']){
      for(const [key,effect] of Object.entries(target[group]||{})){
        if(effect.sourceId!==source.id||effect.lastSourceTurn>=source.turnCount)continue;
        effect.lastSourceTurn=source.turnCount;
        if(target.hp>0)tick(target,key,effect,group);
        effect.turns--;
        if(effect.turns<=0){delete target[group][key];expire(target,key,effect,group);}
      }
    }
    return source.turnCount;
  }
  function turnOrder(actors){return actors.map((actor,index)=>({actor,index})).sort((a,b)=>(b.actor.agility||1)-(a.actor.agility||1)||a.index-b.index).map(item=>item.actor);}
  function scaledSkill(skill){return {...skill};}
  function skillList(id,level){return CLASSES[id].skills.map(skill=>scaledSkill(skill,id,level));}
  function defaultLoadout(id,level){return skillList(id,level).filter(skill=>skill.level<=level).slice(0,3).map(skill=>skill.id);}
  function xpRequired(level){return level>=20?0:180+45*(level-1);}
  const STATUS_LABELS={slow:'Chậm',root:'Bất động',stun:'Choáng',exposed:'Sơ hở',shred:'Phá giáp',burn:'Cháy',bleed:'Chảy máu',curse:'Nguyền',regen:'Hồi phục',resolve:'Kháng choáng',shield:'Khiên',guard:'Thế thủ',ambush:'Phục kích'};
  function skillInfo(skill,stats){
    if(skill.activation==='passive')return `${skill.name} — Kỹ năng Bị động — Bản thân: ${skill.description}`;
    const target=skill.kind==='trap'?'Bẫy':skill.radius?'AoE':skill.kind==='self'||skill.kind==='buff'?'Buff':'Chọn mục tiêu';
    const range=skill.kind==='buff'?`S/${skill.range} m`:skill.kind==='self'?`S${skill.radius?`/R: ${skill.radius} m`:''}`:`${skill.range} m${skill.radius?`/R: ${skill.radius} m`:''}`;
    const raw=damageRange(skill,stats);let effect=skill.description||'';
    const type=damageTypeOf(skill);if(type){const label=DAMAGE_TYPES[type].label.toLowerCase();effect=`Gây ${Math.max(1,Math.floor(raw.min[type]))}–${Math.max(1,Math.floor(raw.max[type]))} sát thương ${label} khi trúng.`;}
    if(skill.shieldHP){const shield=Math.max(1,Math.floor(((stats.maxhp||stats.health||stats.hp)*skill.shieldHP+(stats.innerPower||stats.ap||0)*(skill.shieldAP||0))*(skill.shieldMultiplier||1)));effect=`Tạo ${shield} khiên hấp thụ sát thương đến đầu lượt tiếp theo của người thi triển.`;}
    if(skill.healing||skill.healHP){const heal=healingRange(skill,stats);const regen=skill.regen?healingRange(skill.regen,stats):null;effect=`Hồi ${heal.min}–${heal.max} Máu.${regen?` Hồi thêm ${regen.min}–${regen.max} Máu ở đầu ${skill.regen.turns} lượt kế tiếp của người thi triển.`:''}`;}
    const statuses=[skill.status,skill.trapStatus,skill.aura].filter(Boolean);
    const timed=statuses.map(status=>{
      const name=STATUS_LABELS[status.type]||status.type,core=root.RemnantProgression?.CORE_EFFECTS[status.coreEffect];
      let details=core?core.description.replace(/ trong 1 lượt của người gây hiệu ứng/g,''):status.power?`Giảm ${round2(status.power*100)}% ${status.type==='shred'?'Giáp':'quãng đường di chuyển'}.`:status.type==='stun'?'Không thể di chuyển hoặc thao tác.':status.type==='root'?'Không thể di chuyển; vẫn có thể thao tác trong tầm.':status.type==='exposed'?'Rogue có thể khai thác sơ hở.':'';
      if(status.type==='curse'){const dot=damageRange(status,stats);details=`Nhận ${Math.max(1,Math.floor(dot.min.magic))}–${Math.max(1,Math.floor(dot.max.magic))} sát thương phép ở đầu lượt của người gây hiệu ứng.`;}
      return `${status.chance??50}% xác suất gây ${name} sau khi trúng, trong ${status.turns} lượt của người tạo.${details?` ${details}`:''}`;
    }).join(' ');
    if(skill.aura)effect=`Tác động riêng lên từng địch trong bán kính ${skill.aura.radius} m.`;
    return `${skill.name} — Kỹ năng Chủ động — ${target} — ${range}: ${effect}${skill.description&&effect!==skill.description&&!skill.shieldHP&&!statuses.length?` ${skill.description}`:''}${skill.shieldHP&&skill.hpCost?` Đổi ${skill.hpCost*100}% Máu tối đa; không thể tự hạ mình.`:''}${timed?` ${timed}`:''}${skill.kind==='trap'?' Bẫy tồn tại 3 lượt của người đặt; tối đa 2 bẫy.':''}${skill.element==='ice'?' Trúng địch đang Thiêu Đốt sẽ kích hoạt Giao thoa nguyên tố.':''}`;
  }
  root.RemnantRules={SKILL_EFFECT_CHANCES,statusSucceeds,createCooldown,cooldownRemaining,DAMAGE_TYPES,damageTypeOf,damageAppearance,CLASSES,STAT_SCHEMA,statsFor,coefficient,rawDamage,damageRange,mitigate,finalDamageRange,rollInt,hitChance,healingRange,targetAllowed,createTimedEffect,advanceSourceTurn,turnOrder,skillInfo,skillList,defaultLoadout,xpRequired,clampLevel,STATUS_LABELS,round2};
})(globalThis);
