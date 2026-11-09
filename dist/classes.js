(function(root){
  'use strict';
  const ability=(id,name,level,branch,options)=>({id,name,level,branch,cost:2,cd:2,type:'action',kind:'enemy',range:1.6,icon:'⚔',...options});
  const CLASSES={
    Fighter:{icon:'⚔',color:'#b58b53',role:'Đấu sĩ cận chiến',summary:'Tay đôi bền bỉ, sát thương vật lý ổn định. Mạnh khi cô lập một đối thủ.',weakness:'Tầm đánh ngắn; cần tiếp cận trước khi gây sát thương.',
      base:{hp:116,ad:24,ap:0,armor:14,resist:10},growth:{hp:11,ad:2.8,ap:0,armor:1.6,resist:1.2},move:5,range:1.6,crit:8,
      basic:{physical:{ad:1}},branches:['Đấu kiếm','Bền bỉ','Chiến trận'],passive:'Đấu tay đôi: +12% sát thương vật lý nếu chỉ có một địch sống trong 2 m quanh bạn.',
      mastery15:'Đấu tay đôi tăng từ 12% lên 16%.',mastery20:'Hồi sức giảm 1 lượt hồi chiêu.',
      skills:[
        ability('fighter-strike','Đòn quyết đấu',1,'Đấu kiếm',{physical:{ad:1.2},cd:0,description:'Đòn vật lý mạnh, hiệu quả trong giao tranh một đối một.'}),
        ability('fighter-wind','Hồi sức',1,'Bền bỉ',{type:'bonus',kind:'self',range:0,cost:3,cd:4,icon:'✚',healHP:.18,healFlat:4,description:'Hồi 18% HP tối đa + 4 HP.'}),
        ability('fighter-guard','Thế thủ',3,'Bền bỉ',{type:'bonus',kind:'self',range:0,cd:3,icon:'◇',guard:.25,description:'Giảm 25% sát thương nhận đến đầu lượt tiếp theo.'}),
        ability('fighter-sweep','Quét kiếm',5,'Chiến trận',{kind:'self',range:0,radius:2,physical:{ad:.85},cost:3,cd:3,icon:'◉',description:'Gây sát thương vật lý cho địch trong 2 m quanh bạn.'}),
        ability('fighter-break','Phá giáp',7,'Đấu kiếm',{physical:{ad:1.1},cost:3,cd:3,status:{type:'shred',turns:2,power:.25},description:'Giảm 25% giáp vật lý của mục tiêu trong 2 lượt.'}),
        ability('fighter-duel','Huyết chiến',10,'Chiến trận',{physical:{ad:1.8},cost:5,cd:5,drain:.2,description:'Đòn tay đôi mạnh; hồi 20% sát thương HP thực gây, tối đa 20% HP của bạn.'})
      ]},
    Paladin:{icon:'♜',color:'#c4b779',role:'Hộ vệ và khống chế',summary:'Chống chịu cao, ghìm chân và làm choáng. Kết hợp vũ khí với thánh thuật.',weakness:'Di chuyển chậm; sát thương duy trì thấp hơn Fighter.',
      base:{hp:132,ad:18,ap:8,armor:18,resist:16},growth:{hp:12,ad:2,ap:.9,armor:1.9,resist:1.6},move:4.5,range:1.6,crit:5,
      basic:{physical:{ad:.95}},branches:['Thánh chiến','Bảo hộ','Phán quyết'],passive:'Bảo hộ: khi còn khiên, giảm thêm 8% sát thương vật lý nhận vào.',
      mastery15:'Khiên thánh tạo thêm 20% khiên.',mastery20:'Lần khống chế đầu mỗi lượt gây thêm 25% AP sát thương phép.',
      skills:[
        ability('paladin-smite','Trừng phạt',1,'Thánh chiến',{physical:{ad:.9},magic:{ap:.7},cd:1,status:{type:'slow',turns:2,power:.25},description:'Sát thương hỗn hợp, làm chậm di chuyển 25% trong 2 lượt.'}),
        ability('paladin-shield','Khiên thánh',1,'Bảo hộ',{type:'bonus',kind:'self',range:0,cost:3,cd:4,icon:'◇',shieldHP:.2,shieldAP:.5,description:'Tạo khiên bằng 20% HP tối đa + 50% AP đến đầu lượt sau.'}),
        ability('paladin-bash','Khiên chấn',3,'Phán quyết',{physical:{ad:.8},magic:{ap:.6},cost:3,cd:4,status:{type:'stun',turns:1},description:'Làm choáng 1 lượt. Địch được kháng choáng ngắn hạn sau khi trúng.'}),
        ability('paladin-chain','Xiềng thánh',5,'Phán quyết',{range:4,magic:{ap:.6},cost:3,cd:3,status:{type:'root',turns:1},icon:'⌘',description:'Bất động 1 lượt; địch vẫn được tấn công nếu đủ tầm.'}),
        ability('paladin-aura','Hào quang ràng buộc',7,'Bảo hộ',{type:'bonus',kind:'self',range:0,cost:4,cd:5,aura:{radius:2.5,type:'slow',turns:2,power:.4},icon:'◌',description:'Làm chậm di chuyển 40% địch trong 2,5 m, kéo dài 2 lượt.'}),
        ability('paladin-verdict','Phán quyết',10,'Thánh chiến',{physical:{ad:1.2},magic:{ap:1.2},cost:5,cd:5,status:{type:'stun',turns:1},description:'Đòn hỗn hợp mạnh và choáng 1 lượt; tuân theo kháng choáng.'})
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
    Warlock:{icon:'☽',color:'#ac82a8',role:'Pháp sư duy trì giao tranh',summary:'Đánh hỗn hợp tầm gần và trung, nguyền rủa và hút máu để trụ lại.',weakness:'Tầm ngắn hơn Wizard; phải chịu rủi ro khi đổi HP lấy giáp hoặc mana.',
      base:{hp:110,ad:12,ap:17,armor:11,resist:14},growth:{hp:10,ad:1.4,ap:2.1,armor:1.2,resist:1.5},move:5,range:6,crit:5,
      basic:{physical:{ad:.55},magic:{ap:.65}},branches:['Huyết ước','Nguyền rủa','Hư không'],passive:'Hấp huyết: hồi 10% sát thương HP thực gây, tối đa 8% HP tối đa mỗi lượt của bạn; không tính sát thương vào khiên hay phần dư khi kết liễu.',
      mastery15:'Hấp huyết tăng từ 10% lên 14%.',mastery20:'Giới hạn Hấp huyết tăng từ 8% lên 10% HP mỗi lượt.',
      skills:[
        ability('warlock-drain','Hút sinh lực',1,'Huyết ước',{range:6,physical:{ad:.4},magic:{ap:.85},drain:.45,cd:1,icon:'☽',description:'Gây sát thương hỗn hợp; hồi 45% sát thương HP thực gây, tối đa 20% HP mỗi lần dùng.'}),
        ability('warlock-armor','Huyết giáp',1,'Huyết ước',{type:'bonus',kind:'self',range:0,cost:3,cd:4,hpCost:.06,shieldHP:.3,icon:'◇',description:'Đổi 6% HP tối đa lấy khiên bằng 30% HP tối đa. Không thể tự hạ mình.'}),
        ability('warlock-convert','Chuyển hóa',3,'Huyết ước',{type:'bonus',kind:'self',range:0,cost:0,cd:4,hpCost:.08,manaGain:2,icon:'↻',description:'Đổi 8% HP tối đa lấy 2 mana. Không thể tự hạ mình.'}),
        ability('warlock-curse','Bùng nổ nguyền',5,'Nguyền rủa',{kind:'area',range:6,radius:2,physical:{ad:.35},magic:{ap:.65},cost:4,cd:3,status:{type:'curse',turns:2,magic:{ap:.2}},icon:'◉',description:'Sát thương hỗn hợp theo vùng và lời nguyền gây sát thương phép cuối lượt trong 2 lượt.'}),
        ability('warlock-chain','Xiềng linh hồn',7,'Hư không',{range:5,physical:{ad:.5},magic:{ap:.5},cost:3,cd:4,status:{type:'root',turns:1},icon:'⌘',description:'Đòn hỗn hợp, bất động mục tiêu 1 lượt.'}),
        ability('warlock-harvest','Thu hoạch',10,'Hư không',{kind:'area',range:5,radius:2,physical:{ad:.5},magic:{ap:1},drain:.35,cost:5,cd:5,icon:'☽',description:'Hút sinh lực theo vùng; hồi 35% sát thương HP thực gây, tối đa 20% HP mỗi lần dùng.'})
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
  const clampLevel=level=>Math.max(1,Math.min(20,Math.floor(Number(level)||1)));
  function statsFor(id,level=1){
    const cls=Object.hasOwn(CLASSES,id)?CLASSES[id]:null;if(!cls)throw Error('Class không hợp lệ.');
    level=clampLevel(level);const stats={};
    for(const key of Object.keys(cls.base))stats[key]=Math.round((cls.base[key]+cls.growth[key]*(level-1))*10)/10;
    return {...stats,hp:Math.round(stats.hp),move:cls.move,range:cls.range,crit:cls.crit,critDamage:id==='Rogue'&&level>=20?1.75:1.5,maxMana:6,manaRegen:2,level};
  }
  function coefficient(formula,stats){return formula?Math.max(0,(formula.base||0)+(formula.ad||0)*stats.ad+(formula.ap||0)*stats.ap+(formula.hp||0)*(stats.maxhp||stats.hp)):0;}
  function rawDamage(skill,stats){return {physical:coefficient(skill.physical,stats),magic:coefficient(skill.magic,stats)};}
  function mitigate(parts,target,ignoreArmor=0){
    const armor=Math.max(0,(target.armor||0)*(1-(target.statuses?.shred?.power||0))*(1-ignoreArmor));
    const resist=Math.max(0,target.resist||0);
    return parts.physical*100/(100+armor)+parts.magic*100/(100+resist);
  }
  function scaledSkill(skill,id,level){
    return {...skill,cost:Math.max(0,skill.cost-(id==='Wizard'&&level>=20&&skill.radius?1:0)),cd:Math.max(0,skill.cd-(id==='Fighter'&&level>=20&&skill.id==='fighter-wind'?1:0))};
  }
  function skillList(id,level){return CLASSES[id].skills.map(skill=>scaledSkill(skill,id,level));}
  function defaultLoadout(id,level){return skillList(id,level).filter(skill=>skill.level<=level).slice(0,3).map(skill=>skill.id);}
  function xpRequired(level){return level>=20?0:180+45*(level-1);}
  const STATUS_LABELS={slow:'Chậm',root:'Bất động',stun:'Choáng',exposed:'Sơ hở',shred:'Phá giáp',burn:'Cháy',bleed:'Chảy máu',curse:'Nguyền'};
  root.RemnantRules={CLASSES,statsFor,coefficient,rawDamage,mitigate,skillList,defaultLoadout,xpRequired,clampLevel,STATUS_LABELS};
})(globalThis);
