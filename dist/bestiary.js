// The book lives in the map overlay. A species has one kill counter, even
// when it appears in several regions with different levels and loot.
(function(root){
'use strict';
const W=root.RemnantWorld,R=root.RemnantRules,E=root.RemnantEconomy,art=root.RemnantActors;
const esc=R.escapeHTML,canonical=id=>id==='lake-tomb'?W.TOMB_ID:id;
const num=n=>Number(n||0).toLocaleString('vi-VN',{maximumFractionDigits:2});
const percent=n=>num(n*100)+'%',span=(a,b)=>a===b?String(a):a+'–'+b;
const fold=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/đ/g,'d').trim();
const lore={
 wolf:'Dưới những tán cây dày, sói Irrowa lần theo mùi của đoàn lữ hành từ lúc trời còn sáng.',
 bandit:'Dọc lối mòn có những cành cây bị bẻ ngang. Đó là dấu hiệu bọn cướp để lại cho đồng bọn.',
 archer:'Sau ngày bị trục xuất, những tay cung năm xưa của thành đã tìm được chỗ ẩn mình giữa rừng già.',
 shaman:'Khói thảo mộc lẫn trong sương sớm thường báo hiệu một pháp sư đang ở rất gần.',
 alpha:'Lính gác kể rằng tiếng tru đầu tiên của Vargan luôn vang lên từ phía trước. Đến tiếng tru thứ hai, cả bầy đã ở sau lưng người lữ khách.',
 bat:'Giữa màn đêm, đôi tai nhọn của chúng vẫn nghe rõ cả tiếng giày chạm đất.',
 crocodile:'Có những khúc gỗ trên đầm lầy vẫn lặng lẽ trôi ngược dòng nước.',
 lumberjack:'Mỗi nhát bổ lại làm kinh động lũ chim. Từ lâu những thân cây đã chẳng còn là mục tiêu duy nhất của chúng.',
 darktree:'Những chiếc rễ đen ngòm bò dưới lớp bùn, lần theo từng gợn sóng trên mặt đầm.',
 krokk:'Trên bờ đầm còn in hai vệt sâu. Đó là nơi Krokk từng kéo cả một chiếc bè xuống nước.',
 bird:'Từ trên cao, đàn chim nhẫn nại lượn vòng quanh những đoàn tiếp viện.',
 poisonSoldier:'Dưới lớp giáp đã xỉn màu, người lính vẫn bước theo nhịp trống trận từ nhiều năm trước.',
 darkSorcerer:'Chẳng ai nhận ra lời nguyền giữa những câu kinh quen thuộc cho đến khi ngọn đuốc cuối cùng tắt lịm.',
 racule:'Khi đôi cánh của Racule mở rộng trên hậu tuyến, lính gác thường tưởng trời vừa nổi giông.',
 frontierThief:'Gã thuộc lòng từng phiên đổi gác và cả tiếng bước chân của từng người lính nơi biên ải.',
 frontierInfantry:'Chiếc khiên của hắn còn mang những vết chém từ trận chiến giành tiền đồn.',
 frontierArcher:'Chỉ một thoáng ánh kim giữa bụi gai đủ khiến cả đoàn quân tìm chỗ nấp.',
 leopard:'Những đốm lông lẫn trong cỏ úa khiến con mồi khó nhận ra nó đã áp sát.',
 bearCub:'Tiếng gầm còn non nớt của gấu con luôn được đáp lại bằng một âm thanh trầm hơn.',
 greatBear:'Dân biên giới biết phải quay đầu khi thấy vết móng cào cao quá đầu người trên thân cây.',
 flowerchomper:'Giữa thung lũng đầy hoa, vài cánh sen khép lại ngay cả lúc nắng đang lên.',
 silverlion:'Bờm bạc bắt ánh trăng khiến người đi đường dễ lầm nó với một dải sương mỏng.',
 monkey:'Nó thường rời đỉnh núi từ khi trời còn mờ sương để giành lấy những quả chín đầu mùa.',
 venomCobra:'Tiếng nước đổ át đi tiếng rít của con rắn lớn đang cuộn mình sau thác.',
 caveApe:'Từ những gờ đá trơn trượt, bầy hầu dõi theo ánh đuốc của khách lạ.',
 caveBear:'Mật ong vương trên vách đá là dấu vết quen thuộc của loài gấu sống trong hang.',
 venomSpider:'Tơ mảnh giăng ngang dòng nước chỉ hiện ra khi có giọt sương đọng lại.',
 venomScorpion:'Đuôi cong của nó lấp ló sau những mảnh đá vỡ dưới đáy hang.',
 shadowLeopard:'Chỉ đôi mắt sáng hé lộ dáng báo đen giữa những bóng cây chồng lên nhau.',
 blackWolf:'Một tiếng tru ngắn vang lên giữa cốc, rồi những bụi cỏ quanh con mồi cùng lay động.',
 mutantCrab:'Lớp mai phủ rêu trông như đá ven suối cho đến khi hai chiếc càng khổng lồ mở ra.',
 stormRaptor:'Luồng gió mạnh từ đôi cánh khiến lá khô cuộn thành những vòng xoáy nhỏ dưới chân nó.',
 littleScorpion:'Từng đàn bọ cạp nhỏ trú dưới những phiến đá nóng ran giữa cốc.',
 greatScorpion:'Dấu đuôi kéo dài trên đất dẫn tới nơi cả đàn bọ cạp bảo vệ con đầu đàn.',
 tombDigger:'Kẻ đào mộ vẫn gõ vào từng viên đá, lắng nghe tiếng vọng của những căn phòng rỗng.',
 tombMage:'Những dòng chữ khắc trên vách mộ đã dạy hắn nhiều hơn tất cả sách vở từng mang theo.',
 tombBrawler:'Hắn canh lối xuống mộ, thu phí của bất cứ ai còn giữ được túi tiền.',
 tombThief:'Một tiếng khóa bật rất khẽ giữa lòng mộ là dấu hiệu duy nhất hắn vừa đi qua.',
 tattankhamun:'Qua bao thế kỷ, lời thề bảo vệ lăng mộ vẫn giữ vị vua cổ thức giấc trong bóng tối.',
 tombMummy:'Theo lời gọi của Tattankhamun, những dải vải liệm cũ lại quấn quanh bộ xương người canh mộ.',
 ironBoar:'Cặp nanh cứng như thép để lại những đường cày sâu trên nền đất khô cằn.',
 ashVulture:'Từ những cột khói xám, đàn kền kền sà xuống khi phát hiện chuyển động bên dưới.',
 lostSentinel:'Không còn ai ra lệnh, người lính vẫn tuần tra con đường đã bị bỏ hoang.',
 waterEffigy:'Nước rỉ ra từ những vết nứt trên thân tượng rồi chảy ngược về viên lõi.',
 vaulden:'Tiếng còi của Vaulden vẫn vang đúng giờ đổi ca, dù trạm gác đã vắng người từ lâu.',
 hydraulicMachine:'Từng nhịp bơm đều đặn giữ cho cỗ máy này hoạt động suốt những năm nhà máy đóng cửa.',
 madMachine:'Một lệnh lỗi lặp đi lặp lại khiến nó lao vào bất cứ thứ gì cản đường.',
 arcaneMachine:'Ánh sáng từ lõi ma thuật vẫn hắt qua các khe nối đã hoen gỉ.',
 scrapMachine:'Mỗi lần hỏng hóc, nó lại tự vá mình bằng những linh kiện nhặt được.',
 mutantHound:'Nó vẫn nhớ tiếng chuông báo ca và đường tắt qua những ống dẫn hơi.',
 primordialMachine:'Bên dưới lớp vỏ sần sùi là mẫu động cơ đầu tiên của cả dây chuyền.',
 electricPython:'Loài trăn này thường cuộn quanh đường dây dẫn, hút lấy dòng điện còn sót lại.',
 mutantSpider:'Những sợi tơ của nó đan xen với dây cáp trên trần phòng điều khiển.',
 failedSubject:'Sau tấm kính nứt của buồng thí nghiệm, đôi mắt ấy vẫn dõi theo người qua lại.',
 bronzeAutomaton:'Thân đồng đã ngả màu, nhưng mệnh lệnh bảo vệ trung tâm điều khiển vẫn còn nguyên.',
 transcendentMachine:'Mọi dây dẫn trong phòng đều hội tụ về cỗ máy từng điều hành cả nhà máy.',
 tideCrab:'Lớp mai đồng không giữ nước lâu. Khi hai càng khép lại, hãy coi chừng con sóng dưới chân.',
 sandRay:'Người đi biển nhận ra nó nhờ hai vệt xanh lướt qua dưới lớp cát nóng.',
 reefSiren:'Tiếng hát dứt rồi mà vỏ ốc vẫn ngân. Người nghe lần thứ hai thường chẳng kịp gọi bạn thuyền.',
 orven:'Orven canh đèn từ 19:00 đến trước 07:00. Phá hải đăng để chặn luồng sáng gây Sát thương Chuẩn bằng 20% Máu tối đa mỗi vòng.',
 stormWolf:'Trước cơn giông, từng sợi lông trên bờm Lang Lôi dựng đứng. Tiếng tru của nó luôn đến sau cú vồ.',
 emberBoar:'Lớp nhựa đỏ bám đầy hai chiếc nanh cong là dấu tích của những đêm nó đào bới dưới gốc Huyết Mộc.',
 riftEye:'Giữa những mảnh tinh thể lơ lửng có một con mắt. Đừng nhìn lại khi nó mở ra.',
 stoneMother:'Mỗi khi sét đánh xuống Lôi Tháp, nó ôm hai con vào lồng ngực. Người đi đường thường nhầm tiếng tim nó đập với tiếng sấm.',
 stoneChild:'Hai Thạch Nhân con lần theo tiếng gõ của mẹ dưới lòng đất. Thấy người lạ, chúng cuộn mình lao thẳng tới.',
 towerLance:'Thương dài chặn lối đến cổng thành. Mũi thương có thể phá giáp.',
 towerBow:'Từ sau hàng thương, xạ thủ của tháp ghìm bước những kẻ tiến công.',
 goldHorn:'Hồ lô của Kim Giác có thể giam kẻ địch trúng đòn. Thất Tinh Bảo Kiếm có cơ hội hút máu. Hạ cả hai anh em trong vòng sáu lượt.',
 silverHorn:'Ngân Giác trói chân và chữa lành cho hai anh em. Khi một người ngã xuống, người kia giữ hồn suốt sáu lượt.',
 towerKeeper:'Người giữ đỉnh tháp đã nghe tiếng sét thay tiếng trống đổi canh suốt hàng trăm năm.',
 towerRetainer:'Mũi thương này đã thề không rời chủ tướng nửa bước.',
 towerArbalist:'Tiếng dây nỏ bật lên giữa những hồi sấm trên đỉnh tháp.',
 towerMirror:'Chiếc gương sao chép kỹ năng và bậc kỹ năng, bỏ qua trang bị. Mỗi Bản Ngã có chỉ số riêng theo class và cấp phụ bản. Một bản thể vỡ khiến mỗi bản thể còn lại mất 5% Máu tối đa.',
 thunderGuard:'Đã nhiều năm không ai ra lệnh đổi ca. Những người lính đá vẫn tuần tra trên đường đến Lôi Tháp.',
 ghostSailor:'Hắn trôi dạt vào bờ cùng xác tàu và đánh cắp từng bước chân của những người sống.',
 westTamer:'Chỉ một cái nghiêng đầu của người thuần thú cũng đủ để con sói bên cạnh đổi hướng.',
 westHexer:'Người gác trạm kể rằng bùa chú của hắn khiến ngọn đèn dầu lụi dần ngay giữa ban ngày.',
 westBreaker:'Sau mỗi cú đánh, nhịp thở của gã lại dồn dập hơn trước.',
 waterServo:'Nó tích nước trong khoang kín rồi phóng ra thành từng tia có áp lực cao.',
 boreServo:'Mũi khoan từng dùng để phá đá mở đường cống giờ quay về phía người lạ.',
 shortServo:'Tia lửa xanh nhảy qua những mối nối ẩm ướt mỗi khi bộ máy khởi động.',
 magnetServo:'Đinh ốc rơi trên sàn rung lên báo hiệu cỗ máy từ tính đang đến gần.',
 metalWarden:'Sau cánh cửa cuối đường cống, người gác bằng kim loại vẫn giữ tay trên cần điều áp.'
};
function initialize(p){
 if(p.bestiary&&typeof p.bestiary==='object'&&!Array.isArray(p.bestiary))return p.bestiary;
 const counts=p.bestiary={},w=p.world;
 if(!w)return counts;
 // Only evidence retained by legacy saves. Never redistribute aggregate achievement counts.
 for(const [id,boss] of Object.entries(W.MINIBOSSES))if(w.minibossRespawnAt?.[id]>0)counts[boss.members[0].type]=1;
 if(W.ZONES[w.zoneId]&&Array.isArray(w.defeated)){
  for(const e of W.getZone(w).encounters)if(!e.miniboss&&w.defeated.includes(e.id))
   for(const m of e.members)counts[m.type]=(counts[m.type]||0)+1;
 }
 return counts;
}
const kills=(counts,type)=>Number.isSafeInteger(counts[type])&&counts[type]>0?counts[type]:0;
function victory(p,e,enemies=[]){
 if(!e?.zoneId||e.ranked||!W.ZONES[e.zoneId])return;
 const counts=initialize(p);
 function add(type){if(Object.hasOwn(W.FOES,type))counts[type]=kills(counts,type)+1;}
 for(const m of e.members)add(m.type);
 for(const u of enemies)if(u.defeatedInCombat&&u.summonerId&&u.foeType==='tombMummy')add(u.foeType);
}
function catalog(){
 const areas=[];
 for(const z of Object.values(W.ZONES)){
  if(z.dungeon?.retired||!z.encounters.length)continue;
  const entries=new Map();
  function include(type,min,max=min){
   const entry=entries.get(type)||{type,min,max,zone:z};
   entry.min=Math.min(min,entry.min);entry.max=Math.max(max,entry.max);
   entries.set(type,entry);
  }
  if(z.tower){for(const type of [...root.RemnantTower.bosses,'silverHorn','towerLance','towerBow','towerRetainer','towerArbalist'])include(type,z.minLevel,z.maxLevel);}
  else
  for(const group of z.encounters)for(const m of group.members){
   const f=W.FOES[m.type];
   if(z.dungeon)include(m.type,z.minLevel,z.maxLevel);
   else if(!group.miniboss&&f.minLevel)include(m.type,f.minLevel,f.maxLevel);
   else include(m.type,m.level);
  }
  for(const [type,min] of Object.entries(W.ROAMING_TYPES[z.id]||{}))include(type,min,W.FOES[type].maxLevel||z.maxLevel);
  if(z.id===W.TOMB_ID)for(const type of [...W.TOMB_FOES,'tombMummy'])include(type,z.minLevel,z.maxLevel);
  const list=[...entries.values()].sort((a,b)=>!!W.FOES[a.type].rank-!!W.FOES[b.type].rank||a.min-b.min);
  areas.push({zone:z,list});
 }
 return areas.sort((a,b)=>a.zone.minLevel-b.zone.minLevel);
}
function visited(p,state,id){
 const known=k=>state.zoneId===k||state.seeds?.[k]>0||p.achievements?.[k]===1;
 return known(id)||id===W.TOMB_ID&&known('lake-tomb');
}
// Probabilities are per enemy, except the clearly labelled group rewards.
function drops({zone,type},level){
 const rows=[],boss=zone.dungeon?.boss===type,mini=W.FOES[type].rank==='miniboss';
 const material=(id,min,max,chance=1,group=false)=>rows.push({id,name:W.MATERIALS[id].name,quantity:span(min,max),chance,group});
 const scroll=(tier,chance)=>{const id='knowledge-scroll-'+tier;rows.push({id,name:E.KNOWLEDGE_SCROLLS[id].name,quantity:'1',chance,scroll:true});};
 const equipment=(quantity,chance,weights)=>rows.push({name:'Trang bị ngẫu nhiên · Tối đa Lv.'+level,quantity,chance,weights});
 if(type==='tombMummy')return rows;
 const remnant=E.bossRemnant(zone.id,type,level);
 if(remnant)material(remnant.id,remnant.min,remnant.max);
 if(!zone.dungeon){
  equipment(mini?span(...E.MINIBOSS_GEAR_COUNT):'1',mini?1:E.NORMAL_GEAR_DROP_CHANCE,mini?E.MINIBOSS_LOOT:E.NORMAL_LOOT);
 }else if(zone.id===W.TOMB_ID){
  const r=E.TOMB_BATTLE;
  material(W.TOMB_TOKEN,...(boss?r.bossTokens:r.tokens),1,true);
  if(boss){
   equipment(span(...r.gear),1,E.MINIBOSS_LOOT);
   rows.push({name:'Cuộn Sách Tri Thức cấp '+span(...r.tiers),id:'knowledge-scroll-3',scroll:true,quantity:span(...r.scrolls),chance:1,tip:'Các cấp có tỉ lệ ngang nhau cho mỗi cuộn.'});
  }
 }else if(zone.tower){
  if(W.FOES[type].rank==='boss')material(root.RemnantTower.token,7,10,1,true);
 }else if(zone.dungeon.slug==='sewer'){
  const r=zone.dungeon.battleRewards;
  material(W.NIGHTMOON_TOKEN,...(boss?r.bossTokens:r.tokens),boss?1:r.tokenChance,true);
  if(boss)equipment(span(...r.gear),r.gearChance,[...new Set(r.grades)].map(rarity=>({
   rarity,weight:100*r.grades.filter(v=>v===rarity).length/r.grades.length
  })));
 }
 for(const rule of [...[].concat(E.MATERIAL_DROPS[type]||[]),...(E.COOKING_DROPS[type]||[])]){
  if(rule.zone!==zone.id)continue;
  // A choice may contain both materials. Display the marginal chance for each.
  const choices=rule.choices||[rule.id];
  for(const id of new Set(choices.flat())){
   const hits=choices.filter(option=>[].concat(option).includes(id)).length;
   material(id,rule.min||1,rule.max||3,(rule.chance??1)*hits/choices.length);
  }
 }
 if(type==='vaulden')for(const id of ['fish','water-spirit'])material(id,2,5,.65);
 if(!zone.dungeon)E.SCROLL_DROP_RATES[mini?'miniboss':'normal'].forEach((chance,i)=>scroll(i+1,chance));
 return rows;
}
function dropHTML(entry,level){
 const rows=drops(entry,level),I=root.RemnantItemArt;
 if(!rows.length)return '<p>Quái triệu hồi không rơi vật phẩm riêng.</p>';
 return '<div class="bk-rewards"><div><b>Vật phẩm</b><span>Số lượng</span><strong>Tỉ lệ rơi</strong></div>'+rows.map(r=>{
  const icon=r.weights?'<i class="bk-gear"></i>':r.scroll?I.consumable(r.id):I.material(r.id);
  const tip=r.weights?'Tỉ lệ cho mỗi món<br>'+r.weights.map(o=>esc(o.rarity)+' · '+num(o.weight)+'%').join('<br>'):r.tip;
  return `<div ${tip?`tabindex="0" data-tooltip-static data-tooltip="${esc(r.name)}" data-tooltip-heading="${esc(r.name)}" data-tooltip-html="${esc(tip)}"`:''}><b>${icon}<span>${esc(r.name)}${r.group?' · Mỗi trận':''}${tip?'　ⓘ':''}</span></b><span>${r.quantity}</span><strong>${percent(r.chance)}</strong></div>`;
 }).join('')+'</div>';
}
function statsHTML(unit){
 const fields=[['health','Máu'],['energy','Năng lượng'],['strength','Sức mạnh'],['innerPower','Nội lực'],
 ['armor','Giáp'],['magicResist','Kháng Phép'],['accuracy','Chính xác'],['evasion','Né tránh'],
 ['critChance','Tỉ lệ chí mạng','%'],['critDamage','Sát thương chí mạng','%'],['agility','Nhanh nhẹn'],['internalEnergy','Nội năng'],
 ['move','Di chuyển',' m'],['range','Tầm đánh',' m'],['damageReduction','Giảm thương','%'],['omniVamp','Hút máu toàn phần','%']];
 return '<div class="bk-stats">'+fields.map(([key,name,suffix=''])=>`<div>${name}<b>${num(unit[key])}${suffix}</b></div>`).join('')+'</div><small>Chỉ số cơ bản trước điều chỉnh theo quy mô nhóm và tổ đội.</small>';
}
function overview(entry,unit){
 const kit=root.RemnantNPCSkills.kit(unit);
 return `<p>${esc(lore[entry.type]||unit.role)}</p><h4>KỸ NĂNG</h4><div class="bk-skills">${kit.map(s=>{
  const title=esc(s.name),html=esc(R.skillMetaHTML(s)+R.skillBodyHTML(s,unit));
  return `<span tabindex="0" data-tooltip-static data-tooltip="${title}" data-tooltip-heading="${title}" data-tooltip-html="${html}"><span class="encounter-skill">${R.skillIconHTML(s)}</span>${title}</span>`;
 }).join('')}</div>`;
}
const scenes={irrowa:0,taxorr:1,bolspock:2,frontier:4,mawles:1,'mawles-cave':6,'mawles-cave-depths':6,'beast-vale':0,veyrath:4,'west-relay':1,[W.TOMB_ID]:7};
const tabs=['Tổng quan','Chỉ số','Vật phẩm rơi'];
const levelText=e=>'Lv.'+span(e.min,e.max);
const tag=e=>W.isMapBoss(e.type)?'Boss':(e.type==='tombMummy'?'Triệu hồi':'');
function create(mini,bridge,current,renderMap){
 const $=s=>mini.querySelector(s),host=$('#bestiary'),dialog=$('.minimap-dialog');
 const map=$('#bk-region'),openButton=$('#bk-open'),mapButton=$('#bk-map');
 const mobile=root.matchMedia('(max-width: 780px)');
 let areas,selected,level,tab,mark,expanded,frame=0,counts,entries;
 function showMap(type){
  dialog.scrollTop=0;
  cancelAnimationFrame(frame);
  mark=type;host.hidden=true;map.hidden=false;dialog.classList.remove('bk-wide');
  openButton.setAttribute('aria-pressed','false');mapButton.setAttribute('aria-pressed','true');
  $('#bk-total').textContent='';host.replaceChildren();
  mini.setAttribute('aria-label','Bản đồ khu vực');
  if(type!==undefined){renderMap();mapButton.focus();}
 }
 function available(type){
  const {zone,state}=current();
  return zone.encounters.some(e=>e.members.some(m=>m.type===type)&&W.encounterAvailable(state,zone.id,e));
 }
 function open(){
  if(!host.hidden)return;
  dialog.scrollTop=0;
  const p=bridge.profile(),{zone,state}=current();
  areas??=catalog();counts=initialize(p);selected=null;tab=0;
  entries=areas.map(a=>visited(p,state,a.zone.id)?a:null);
  const first=entries.find(a=>a?.zone.id===canonical(zone.id))||entries.find(Boolean);
  expanded=new Set(first?[first.zone.id]:[]);
  const types=new Set(areas.flatMap(a=>a.list.map(e=>e.type)));
  $('#bk-total').textContent='Đã mở　'+[...types].filter(t=>kills(counts,t)).length+' / '+types.size+' loài';
  mini.setAttribute('aria-label','Bách Khoa Quái Vật');
  host.hidden=false;map.hidden=true;dialog.classList.add('bk-wide');
  openButton.setAttribute('aria-pressed','true');mapButton.setAttribute('aria-pressed','false');
  host.className='';
  host.innerHTML=`<div class="bk-index"><input type="search" autocomplete="off" aria-label="Tìm quái hoặc vật phẩm rơi" placeholder="Tìm quái hoặc vật phẩm rơi"><div class="bk-list"></div></div><div class="bk-detail"></div>`;
  if(first)choose(first.list.find(e=>kills(counts,e.type))||first.list[0],false);
  else $('.bk-detail').innerHTML='<div class="bk-empty">Đến một khu vực có quái vật để bắt đầu khám phá.</div>';
  drawList();
 }
 function drawList(){
  const list=$('.bk-list'),term=fold($('.bk-index input').value),y=list.scrollTop;
  list.innerHTML=entries.map(a=>{
   if(!a)return term?'':'<div class="bk-secret"><span>◇　???</span><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 10H19V21H5ZM8 10V7A4 4 0 0 1 16 7V10M12 15V17"/></svg></div>';
   const {zone,list}=a,n=list.filter(e=>kills(counts,e.type)).length;
   const matches=term?list.filter(e=>kills(counts,e.type)&&[W.mapFoeName(e.type),W.FOES[e.type].name,zone.name,...drops(e,e.min).map(r=>r.name)].some(s=>fold(s).includes(term))):list;
   if(!matches.length)return '';
   const visible=!!term||expanded.has(zone.id);
   const heading=`<button data-region="${zone.id}" aria-expanded="${visible}" ${term?'disabled':''}><span>${n===list.length?'✓':'◇'}　${esc(zone.name)}</span><b>${n} / ${list.length}</b>${visible?'⌄':'›'}</button>`;
   return heading+(visible?matches.map(e=>{
    const known=kills(counts,e.type),name=known?W.mapFoeName(e.type).split(' — ')[0]:'???';
    const portrait=known?art.html(W.enemyStats({type:e.type,level:e.min})):'?';
    return `<button data-entry="${zone.id}/${list.indexOf(e)}" aria-pressed="${selected===e}"><span class="foe-avatar">${portrait}</span><span>${esc(name)}${known?`<small>${levelText(e)}${tag(e)?' · '+tag(e):''}</small>`:''}</span>›</button>`;
   }).join(''):'');
  }).join('')||'<p>Không tìm thấy trong các hồ sơ đã mở.</p>';
  list.scrollTop=y;
 }
 function animate(unit){
  cancelAnimationFrame(frame);
  const canvas=$('.bk-actor');
  if(!canvas||!canvas.getClientRects().length)return;
  const g=canvas.getContext('2d');
  // Reserve the whole wing stroke above the flying sprites' ground anchor.
  const height=['bat','stormRaptor','ashVulture','racule'].includes(unit.foeType)?238:unit.species==='wolf'?280:302;
  let last=-Infinity;
  function draw(now){
   if(!canvas.isConnected||mini.hidden||!canvas.getClientRects().length)return;
   if(now-last>=60){
    last=now;g.clearRect(0,0,canvas.width,canvas.height);
    art.draw(g,unit,255,362,height,now);
   }
   frame=requestAnimationFrame(draw);
  }
  frame=requestAnimationFrame(draw);
 }
 function choose(e,detail=true){
  cancelAnimationFrame(frame);selected=e;tab=0;
  const {zone,state}=current(),p=bridge.profile(),known=kills(counts,e.type);
  const local=canonical(zone.id)===e.zone.id,scene=scenes[e.zone.id]??(e.zone.dungeon?6:5);
  level=Math.max(e.min,Math.min(e.max,local&&state.tombLevel||p.level||1));
  host.classList.toggle('bk-page',detail);
  const [name,sub]=known?W.mapFoeName(e.type).split(' — '):['???'];
  const adjustable=known&&e.min!==e.max;
  const step=adjustable?'<div class="bk-level"><button aria-label="Giảm cấp xem trước" data-step="-1">−</button><label>Lv.<input type="number" aria-label="Cấp xem trước"></label><button aria-label="Tăng cấp xem trước" data-step="1">+</button></div>':'';
  const header=`<header class="bk-hero" style="--scene-x:${scene%3*50}%;--scene-y:${Math.floor(scene/3)*50}%">
   <div>${known?`<strong>${tag(e)||'Quái thường'}　·　${tag(e)==='Boss'?'Lv.'+level:levelText(e)}</strong>`:''}
   <h3>${esc(name)}</h3>${sub?`<b>${esc(sub)}</b>`:''}<small>⌖　${esc(e.zone.name)}</small>${step}</div>
   ${known?'<canvas class="bk-actor" width="510" height="414" aria-hidden="true"></canvas>':'<div class="bk-question">?</div>'}</header>`;
  const pin=known&&local&&available(e.type);
  $('.bk-detail').innerHTML=`<button class="bk-back">←　Danh sách quái</button><article>${header}
   ${known?`<div class="bk-tabs">${tabs.map((t,i)=>`<button data-panel="${i}">${t}</button>`).join('')}</div><div class="bk-content"></div>
   <footer><div>Đã hạ gục　<b>${num(known)} lần</b></div>${pin?'<button class="bk-mark">⚑　Đánh dấu trên bản đồ</button>':`<small>${local?'Chưa có bãi quái khả dụng':'Đến khu vực này để đánh dấu'}</small>`}</footer>`:
   '<div class="bk-empty"><b>Trang chưa mở khóa</b>Đánh bại quái vật này lần đầu để mở hồ sơ.</div>'}</article>`;
  if(known&&(!mobile.matches||detail))renderPanel(true);
  if(mobile.matches&&detail){dialog.scrollTop=0;$('.bk-back').focus({preventScroll:true});}
 }
 function renderPanel(updateActor=false){
  const u=W.enemyStats({type:selected.type,level});
  if($('.bk-level')){
   Object.assign($('.bk-level input'),{min:selected.min,max:selected.max,value:level});
   $('[data-step="-1"]').disabled=level<=selected.min;
   $('[data-step="1"]').disabled=level>=selected.max;
   if(tag(selected)==='Boss')$('.bk-hero strong').textContent='Boss　·　Lv.'+level;
  }
  mini.querySelectorAll('[data-panel]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.panel===tab)));
  const panel=$('.bk-content');
  panel.innerHTML=tab===0?overview(selected,u):tab===1?statsHTML(u):dropHTML(selected,level);
  panel.scrollTop=0;
  if(!root.matchMedia('(prefers-reduced-motion: reduce)').matches)
   panel.animate([{opacity:.3,transform:'translateX(8px)'},{opacity:1,transform:'none'}],{duration:190,easing:'ease-out'});
  if(updateActor)animate(u);
 }
 host.addEventListener('input',event=>{
  if(event.target.matches('.bk-index input')){drawList();$('.bk-list').scrollTop=0;}
 });
 host.addEventListener('change',event=>{
  if(!event.target.matches('.bk-level input'))return;
  const input=event.target.valueAsNumber;
  if(Number.isInteger(input))level=Math.max(selected.min,Math.min(selected.max,input));
  renderPanel();
 });
 host.addEventListener('click',event=>{
  const b=event.target.closest('button');if(!b)return;
  const {region,entry,panel,step}=b.dataset;
  if(region){
   if(expanded.has(region))expanded.delete(region);else expanded.add(region);
   drawList();$(`[data-region="${region}"]`).focus({preventScroll:true});
  }else if(entry){
   const [id,index]=entry.split('/'),e=entries.find(a=>a?.zone.id===id).list[index];
   mini.querySelectorAll('[data-entry]').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
   choose(e);
  }else if(panel!==undefined){tab=+panel;renderPanel();}
  else if(step){level=Math.max(selected.min,Math.min(selected.max,level+Number(step)));renderPanel();}
  else if(b.matches('.bk-mark'))showMap(selected.type);
  else if(b.matches('.bk-back')){
   host.classList.remove('bk-page');$('[data-entry][aria-pressed="true"]')?.focus({preventScroll:true});
  }
 });
 mobile.addEventListener('change',()=>{if(!mini.hidden&&!host.hidden&&$('.bk-actor'))renderPanel(true);});
 openButton.addEventListener('click',open);
 mapButton.addEventListener('click',()=>showMap(null));
 return {reset:()=>showMap(undefined),marked:e=>mark&&e.members.some(m=>m.type===mark)};
}
root.RemnantBestiary={create,initialize,victory,catalog,visited,drops,lore};
})(globalThis);
