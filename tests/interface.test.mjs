import test from 'node:test';
import assert from 'node:assert/strict';
import {setup,until} from './helpers.mjs';

test('creation requires a valid name and offers all six classes',()=>{
  const {dom,$,submit}=setup({create:false});try{
    assert.equal($('#character-screen').hidden,false);assert.equal(dom.window.document.querySelectorAll('[data-class]').length,6);
    submit('Fighter',1,' ');assert.match($('#character-error').textContent,/2–24/);assert.equal($('#character-screen').hidden,false);
    submit('Wizard',1,'<img onerror=x>');assert.equal($('#character-screen').hidden,false);
    submit('Rogue',1,'  Kiếm   Ảnh  ');assert.equal($('#character-screen').hidden,true);assert.equal($('#hero-name').textContent,'Kiếm Ảnh');assert.match($('#hero-class-label').textContent,/Rogue/);
  }finally{dom.window.close();}
});
for(const classId of ['Fighter','Paladin','Rogue','Ranger','Warlock','Wizard'])test(`${classId} loads its stats and unique skills; selecting self never opens an ability menu`,()=>{
  const {dom,$,rules}=setup({classId});try{
    const stats=rules.statsFor(classId,1);assert.equal($('#hero-hp').textContent,`${stats.hp} / ${stats.hp}`);assert.equal($('#hero-mp').textContent,`${stats.energy} / ${stats.energy}`);assert.match($('#move-state').textContent,new RegExp(`${stats.move} m$`));
    assert.ok($(`[data-id="${rules.CLASSES[classId].skills[0].id}"]`));assert.equal($('#hero-menu'),null);
    $('[data-unit="hero"]').click();assert.equal($('#action-popover').hidden,true);assert.equal($('#target-panel').hidden,true);assert.equal($('[data-unit="hero"]').disabled,true);assert.equal($('#hero-mp').textContent,`${stats.energy} / ${stats.energy}`);
  }finally{dom.window.close();}
});

test('movement retains two-click local confirmation and costs no Action',async()=>{
  const {dom,$,clickMap,ready}=setup();try{await ready();
    $('[data-id="move"]').click();clickMap(6,7.5);assert.equal($('#action-popover').hidden,true);clickMap(6.03,7.5);assert.equal($('#action-popover').hidden,false);
    $('#confirm').click();await until(()=>!$('#end-turn').disabled);assert.match($('#move-state').textContent,/5\.5 \/ 7/);assert.match($('#action-state').textContent,/1\/1/);assert.equal($('#hero-mp').textContent,'40 / 40');
  }finally{dom.window.close();}
});

test('stable target labels select on one click and open confirmation on repeat',async()=>{
  const {dom,$,act}=setup({classId:'Wizard'});try{
    await act('move',{x:8,y:7.5});$('[data-id="wizard-fire"]').click();const guard=$('[data-unit="guard"]');guard.querySelector('.unit-name').click();assert.equal(guard,$('[data-unit="guard"]'));assert.equal(guard.getAttribute('aria-pressed'),'true');assert.equal($('#action-popover').hidden,true);
    guard.click();assert.equal($('#action-popover').hidden,false);assert.equal($('#confirm').disabled,false);assert.equal($('#popover-target').textContent,'Cướp rừng');$('#cancel').click();assert.equal($('#hero-mp').textContent,'54 / 54');
  }finally{dom.window.close();}
});

test('self skills open immediately and cancel without spending resources',async()=>{
  const {dom,$,act,ready}=setup({classId:'Paladin',learned:['paladin-shield']});try{await ready();
    $('[data-id="paladin-shield"]').click();assert.equal($('#action-popover').hidden,false);assert.equal($('#popover-target').textContent,'Astra');assert.ok($('#popover-resource .bonus-diamond'));$('#cancel').click();assert.equal($('#hero-mp').textContent,'40 / 40');
    await act('paladin-shield');assert.equal($('#hero-mp').textContent,'25 / 45');assert.match($('#hero-hp').textContent,/\+16/);assert.ok($('#bonus-state .is-spent'));assert.equal($('#action-state .action-circle').classList.contains('is-spent'),false);
  }finally{dom.window.close();}
});

test('blocked movement is disabled, and a new point clears confirmation',async()=>{
  const {dom,$,clickMap,ready}=setup();try{await ready();
    $('[data-id="move"]').click();clickMap(8.5,4);clickMap(8.5,4);assert.equal($('#confirm').disabled,true);assert.match($('#popover-detail').textContent,/bị chặn/);
    clickMap(6,7.5);assert.equal($('#action-popover').hidden,true);clickMap(6,7.5);assert.equal($('#confirm').disabled,false);$('#cancel').click();assert.match($('#move-state').textContent,/7\.0 \/ 7/);
  }finally{dom.window.close();}
});

test('learned ultimate can be equipped before combat and the skill workspace is read-only during combat',async()=>{
  const {dom,$,act,assign,learnNode,ready}=setup({classId:'Wizard',level:15,battle:false});try{
    learnNode('wizard-meteor');learnNode('wizard-fire');assign('wizard-meteor',0);assert.ok($('[data-id="wizard-meteor"]'));
    await ready();await act('move',{x:6,y:7.5});$('#open-tree').click();assert.equal($('#skills-view').hidden,false);
    $('[data-talent="wizard-fire"]').click();assert.equal($('[data-assign="wizard-fire"][data-slot="0"]').disabled,true);
  }finally{dom.window.close();}
});

test('Ranger traps trigger during enemy movement, including a large animation time step',async()=>{
  const {dom,$,act}=setup({classId:'Ranger',learned:['ranger-snare']});try{
    await act('move',{x:6,y:7.5});await act('ranger-snare',{x:9.5,y:6.9});assert.match($('#log').textContent,/đặt Bẫy Kẹp/);$('#end-turn').click();await until(()=>$('#round').textContent==='02'&&!$('#end-turn').disabled);
    assert.match($('#log').textContent,/kích hoạt Bẫy Kẹp/);$('[data-unit="guard"]').click();assert.match($('#target-panel').textContent,/\d+ \/ 31/);
  }finally{dom.window.close();}
});


test('Warlock blood armor pays HP directly and remains nonlethal',async()=>{
  const {dom,$,act,ready}=setup({classId:'Warlock',learned:['warlock-armor']});try{
    await ready();const before=Number($('#hero-hp').textContent.split(' / ')[0]);await act('warlock-armor');assert.equal($('#hero-hp').textContent,`${before-2} / 70 +20`);assert.equal($('#hero-mp').textContent,'31 / 42');assert.match($('#bonus-state').textContent,/0\/1/);
  }finally{dom.window.close();}
});

test('saved character can be continued without silently replacing the entered name',()=>{
  const saved={name:'Người Lữ Hành',classId:'Ranger',level:5,xp:80,loadout:['ranger-shot','ranger-snare','ranger-retreat']};
  const {dom,$}=setup({create:false,saved});try{
    assert.equal($('#continue-character').hidden,false);$('#continue-character').click();assert.equal($('#hero-name').textContent,saved.name);assert.match($('#hero-class-label').textContent,/Ranger · Lv\.5/);assert.match($('#hero-xp').textContent,/80/);
  }finally{dom.window.close();}
});

test('a complete victory grants XP once, levels up, and applies growth in the next battle',async()=>{
  const saved={name:'Astra',classId:'Wizard',level:1,xp:90,loadout:['wizard-fire','wizard-shield'],consumables:{heal:2},itemLoadout:['heal',null,null,null]};
  const {dom,$,act,window,rules}=setup({create:false,saved});
  const nextTurn=async()=>{$('#end-turn').click();await until(()=>!$('#end-turn').disabled||!$('#result').hidden);};
  try{
    // Fixed damage and guaranteed accuracy isolate progression rewards from class balance and hit RNG.
    rules.CLASSES.Wizard.base.accuracy=100000;rules.CLASSES.Wizard.basic={magic:{min:{base:100},max:{base:100}},damageType:'magic'};
    $('#continue-character').click();
    await act('move',{x:8,y:7.5});await act('attack','guard');await nextTurn();
    await act('attack','archer');await nextTurn();
    await act('attack','mage');
    assert.equal($('#result').hidden,false);assert.match($('#result-title').textContent,/giải phóng/);
    assert.match($('#result-text').textContent,/Lên cấp 2/);
    const progress=JSON.parse(window.localStorage.getItem('remnant-character-v4'));
    assert.equal(progress.level,2);assert.equal(progress.xp,26);
    $('#next-battle').click();assert.equal($('#hero-hp').textContent,'72 / 72');assert.match($('#hero-class-label').textContent,/Lv\.2/);assert.equal($('#hero-mp').textContent,'57 / 57');
    assert.equal(JSON.parse(window.localStorage.getItem('remnant-character-v4')).xp,26);
  }finally{dom.window.close();}
});


test('character stats and talent bubbles show all attributes plus concrete active/passive information',()=>{
  const {dom,$,window}=setup({classId:'Fighter',battle:false});
  try{
    const cells=[...window.document.querySelectorAll('#character-stats [data-stat]')];assert.equal(cells.length,15);
    for(const label of ['Sức mạnh','Nội lực','Chính xác','Né tránh','Năng lượng','Nội năng','Nhanh nhẹn','Tốc độ','Sát thương chí mạng','Giảm thương'])assert.match($('#character-stats').textContent,new RegExp(label));
    assert.match($('#character-stats').textContent,/125\.0%/);$('[data-view="skills"]').click();
    assert.match($('#tree-innate').textContent,/Bị động chỉ có tác dụng khi đã học/);
    $('[data-talent="fighter-wind"]').click();assert.match($('#skill-bubble').textContent,/Chủ động.*Bản thân \/ Đồng đội.*S \/ 3 m/);
    $('[data-talent="fighter-strike"]').click();assert.match($('#skill-bubble').textContent,/\d+–\d+ sát thương vật lý/);
  }finally{dom.window.close();}
});

test('Internal Energy replenishes the class-specific pool only when its own turn starts',async()=>{
  const {dom,$,ready,act}=setup({classId:'Warlock',learned:['warlock-armor']});
  try{
    await ready();assert.equal($('#hero-mp').textContent,'42 / 42');
    await act('warlock-armor');assert.equal($('#hero-mp').textContent,'31 / 42');
    $('#end-turn').click();await until(()=>!$('#end-turn').disabled);
    assert.equal($('#hero-mp').textContent,'35 / 42');
    assert.match($('#log').textContent,/Nội năng hồi 4.5 năng lượng/);
    $('#end-turn').click();await until(()=>!$('#end-turn').disabled);
    assert.equal($('#hero-mp').textContent,'40 / 42');
  }finally{dom.window.close();}
});


test('an evaded Hoả Cầu Thuật spends its action, deals no damage and applies no burn when its separate roll fails',async()=>{
  const {dom,$,act,window}=setup({classId:'Wizard'});
  try{
    await act('move',{x:8,y:7.5});window.Math.random=()=>.99999;
    await act('wizard-fire','guard');
    assert.match($('#target-panel').textContent,/31 \/ 31/);
    assert.doesNotMatch($('#target-panel').textContent,/Thiêu Đốt/);
    assert.match($('#log').textContent,/né được Hoả Cầu Thuật/);
    assert.doesNotMatch($('#log').textContent,/0 sát thương/);
    assert.match($('#action-state').textContent,/0\/1/);
  }finally{dom.window.close();}
});

test('healing cannot target an enemy even when it is in casting range',async()=>{
  const {dom,$,ready}=setup({classId:'Fighter',learned:['fighter-wind']});
  try{
    await ready();$('[data-id="fighter-wind"]').click();
    assert.equal($('#popover-target').textContent,'Astra');
    $('[data-unit="guard"]').click();$('[data-unit="guard"]').click();
    assert.equal($('#confirm').disabled,true);
    assert.match($('#popover-detail').textContent,/đồng đội/);
    assert.equal($('#hero-mp').textContent,'40 / 40');
  }finally{dom.window.close();}
});

test('a critical skill applies the confirmed total 125% and floors before integer damage',async()=>{
  const {dom,$,act,window,rules}=setup({classId:'Wizard'});
  try{
    await act('move',{x:8,y:7.5});
    const rolls=[0,0,0];window.Math.random=()=>rolls.shift()??.5;
    const skill=rules.skillList('Wizard',1).find(item=>item.id==='wizard-fire');
    const range=rules.finalDamageRange(rules.damageRange(skill,rules.statsFor('Wizard',1)),rules.statsFor('Wizard',1),window.RemnantWorld.enemyStats({type:'bandit',level:1},0,3),0,1.25);
    await act('wizard-fire','guard');
    assert.match($('#target-panel').textContent,new RegExp(`${31-range.min} \\/ 31`));
    assert.match($('#log').textContent,new RegExp(`${range.min} sát thương`));
    assert.match($('#log').textContent,/1 chí mạng/);
  }finally{dom.window.close();}
});

test('AOE confirmation displays a damage interval as well as radius and affected count',async()=>{
  const {dom,$,ready,learnNode,assign,act}=setup({classId:'Wizard',level:15,battle:false});
  try{
    learnNode('wizard-meteor');assign('wizard-meteor',0);await ready();await act('move',{x:7,y:7.5});
    $('[data-id="wizard-meteor"]').click();$('[data-unit="guard"]').click();$('[data-unit="guard"]').click();
    assert.equal($('#action-popover').hidden,false);
    assert.match($('#popover-detail').textContent,/\d+–\d+ sát thương trước chí mạng/);
    assert.match($('#popover-detail').textContent,/R: 1.8 m/);
  }finally{dom.window.close();}
});

test('creation preview is exactly 3 by 3 with Energy after Health; fresh player chooses one Lv1 skill',()=>{
 const {dom,$,window,submit}=setup({create:false});try{const cells=[...window.document.querySelectorAll('#class-preview .compact-stats>div')];assert.equal(cells.length,9);assert.deepEqual(cells.map(n=>n.querySelector('small').textContent),['Sức mạnh','Nội lực','Giáp','Kháng phép','Máu','Năng lượng','Tốc độ','Chính xác','Né tránh']);submit();assert.equal(window.document.querySelectorAll('.empty-skill').length,4);$('[data-view="skills"]').click();assert.equal($('#points-available').textContent,'1');assert.equal($('[data-talent="fighter-wind"]').querySelector('.talent-rank').textContent,'0/5');$('[data-talent="fighter-wind"] [data-learn]').click();assert.equal($('#points-available').textContent,'0');assert.equal($('[data-talent="fighter-strike"] [data-learn]').disabled,true);assert.ok($('[data-id="fighter-wind"]'));assert.equal($('[data-id="fighter-strike"]'),null);}finally{dom.window.close();}
});
test('self HoT duration remains3 until the next source turn ends, then2 on the following start',async()=>{
 const {dom,$,act,ready}=setup({classId:'Fighter',learned:['fighter-wind']});try{await ready();await act('fighter-wind');($('[data-unit="hero"]').getAttribute('aria-pressed')==='true'||$('[data-unit="hero"]').click());assert.equal($('[data-effect="regen"] .effect-turns').textContent,'3');$('#end-turn').click();await until(()=>!$('#end-turn').disabled);($('[data-unit="hero"]').getAttribute('aria-pressed')==='true'||$('[data-unit="hero"]').click());assert.equal($('[data-effect="regen"] .effect-turns').textContent,'3');$('#end-turn').click();await until(()=>!$('#end-turn').disabled);($('[data-unit="hero"]').getAttribute('aria-pressed')==='true'||$('[data-unit="hero"]').click());assert.equal($('[data-effect="regen"] .effect-turns').textContent,'2');}finally{dom.window.close();}
});
test('Paladin teleport requires free landing, uses no movement budget and damages at the landing area',async()=>{
 const {dom,$,ready,clickMap,learnNode,assign,pointOf,act}=setup({classId:'Paladin',level:15,battle:false});try{learnNode('paladin-leap');assign('paladin-leap');await ready();await act('move',{x:6,y:7.5});$('[data-id="paladin-leap"]').click();clickMap(8,6);clickMap(8,6);assert.equal($('#confirm').disabled,true);assert.match($('#popover-detail').textContent,/dịch chuyển trống/);$('#cancel').click();const before=$('#move-state').textContent;await act('paladin-leap',{x:7,y:7.5});assert.ok(Math.abs(pointOf('hero').x-7)<.01);assert.equal($('#move-state').textContent,before);assert.match($('#log').textContent,/Thiên Giáng/);}finally{dom.window.close();}
});
test('Rogue assassination lands beside target rather than on occupied target coordinates',async()=>{
 const {dom,$,ready,learnNode,assign,act,pointOf}=setup({classId:'Rogue',level:20,battle:false});try{learnNode('rogue-assassinate');assign('rogue-assassinate');await ready();await act('move',{x:7,y:7.5});const before=pointOf('guard');await act('rogue-assassinate','guard');const after=pointOf('hero'),d=Math.hypot(after.x-before.x,after.y-before.y);assert.ok(d>=.78&&d<=1.5);}finally{dom.window.close();}
});
test('poison zone applies MR loss immediately once, keeps source-owned duration and keeps its two-turn zone lifetime',async()=>{
 const {dom,$,window,learnNode,assign,act}=setup({classId:'Wizard',level:15,battle:false});try{learnNode('wizard-poison-pool');assign('wizard-poison-pool');await act('move',{x:7,y:7.5});await act('wizard-poison-pool',{x:9.7,y:6});($('[data-unit="guard"]').getAttribute('aria-pressed')==='true'||$('[data-unit="guard"]').click());assert.ok($('[data-effect="resistBreak"]'));assert.match($('#target-panel').textContent,/Giảm Kháng/);assert.equal($('[data-effect="resistBreak"] .effect-turns').textContent,'2');$('#end-turn').click();await until(()=>!$('#end-turn').disabled);($('[data-unit="guard"]').getAttribute('aria-pressed')==='true'||$('[data-unit="guard"]').click());assert.equal($('[data-effect="resistBreak"] .effect-turns').textContent,'2');}finally{dom.window.close();}
});
test('directional quake uses its line preview and animates successful knockback without spending enemy movement',async()=>{
 const {dom,$,window,learnNode,assign,act,pointOf}=setup({classId:'Fighter',level:30,battle:false});try{learnNode('fighter-quake');assign('fighter-quake');await act('move',{x:9,y:7});const before=pointOf('guard'),origin=pointOf('hero');window.Math.random=()=>0;await act('fighter-quake','guard');const after=pointOf('guard');assert.ok(Math.hypot(after.x-before.x,after.y-before.y)>.1);assert.ok(Math.hypot(after.x-origin.x,after.y-origin.y)>Math.hypot(before.x-origin.x,before.y-origin.y));assert.match($('#log').textContent,/Địa Chấn/);}finally{dom.window.close();}
});
test('battle skill details expose final colored damage and nested effect explanations without selecting a cast',async()=>{
 const {dom,$,ready,window}=setup({classId:'Wizard'});try{await ready();const info=$('[data-id="wizard-fire"]').parentElement;info.focus();info.click();assert.equal($('#game-tooltip').hidden,false);assert.equal($('#game-tooltip').dataset.pinned,'true');assert.ok($('#game-tooltip .skill-damage-magic'));const ref=$('#game-tooltip .effect-reference');ref.dispatchEvent(new window.MouseEvent('mouseover',{bubbles:true}));assert.equal($('#definition-bubble').hidden,false);assert.equal($('#action-popover').hidden,true);assert.doesNotMatch($('#definition-bubble').textContent,/\d/);assert.match($('#game-tooltip-content').textContent,/4% Máu tối đa/);}finally{dom.window.close();}
});

test('Rogue step immediately displays and permits 11m, keeps source-owned duration, then returns to 8m',async()=>{
 const {dom,$,act,ready,pointOf}=setup({classId:'Rogue',level:10,learned:['rogue-step']});try{await ready();await act('rogue-step');assert.match($('#move-state').textContent,/11.0 \/ 11 m/);($('[data-unit="hero"]').getAttribute('aria-pressed')==='true'||$('[data-unit="hero"]').click());$('[data-effect="nextMove"]').focus();assert.match($('#effect-bubble').textContent,/ngay khi nhận hiệu ứng/);assert.doesNotMatch($('#effect-bubble').textContent,/lượt kế tiếp/);($('[data-unit="hero"]').getAttribute('aria-pressed')==='true'||$('[data-unit="hero"]').click());assert.equal($('#target-panel').hidden,true);assert.match($('[data-id="move"]').dataset.tooltipHtml,/11 m/);const start=pointOf('hero');await act('move',{x:14.5,y:10.8});assert.ok(Math.hypot(pointOf('hero').x-start.x,pointOf('hero').y-start.y)>8);$('#end-turn').click();await until(()=>!$('#end-turn').disabled);assert.match($('#move-state').textContent,/11.0 \/ 11 m/);$('#end-turn').click();await until(()=>!$('#end-turn').disabled);assert.match($('#move-state').textContent,/8.0 \/ 8 m/);}finally{dom.window.close();}
});
test('energy uses a single continuous bar and battle effects only show name plus a numeric turn box',async()=>{
 const {dom,$,act,ready}=setup({classId:'Paladin',learned:['paladin-shield']});try{await ready();assert.equal($('#mana-pips'),null);assert.equal($('#mana-meter').children.length,1);assert.equal($('#hero-mp-fill').style.width,'100%');await act('paladin-shield');assert.equal($('#hero-mp-fill').style.width,'55.55555555555556%');assert.equal($('#mana-meter').getAttribute('aria-valuenow'),'25');($('[data-unit="hero"]').getAttribute('aria-pressed')==='true'||$('[data-unit="hero"]').click());const chip=$('[data-effect="shield"]');assert.equal(chip.querySelector('.effect-name').textContent,'Khiên Ảo');assert.equal(chip.querySelector('.effect-turns').textContent,'2');assert.equal(chip.textContent,'Khiên Ảo2');chip.focus();assert.match($('#effect-bubble').textContent,/16 điểm/);assert.match($('#effect-bubble').textContent,/Còn 2 lượt/);}finally{dom.window.close();}
});
test('directional skills reject a zero-length aim without consuming resources',async()=>{
 const {dom,$,ready,learnNode,assign,clickMap,pointOf}=setup({classId:'Fighter',level:30,battle:false});try{learnNode('fighter-quake');assign('fighter-quake');await ready();const mana=$('#hero-mp').textContent;$('[data-id="fighter-quake"]').click();const origin=pointOf('hero');clickMap(origin.x,origin.y);clickMap(origin.x,origin.y);assert.equal($('#confirm').disabled,true);assert.match($('#popover-detail').textContent,/Chọn một hướng/);assert.equal($('#hero-mp').textContent,mana);}finally{dom.window.close();}
});
