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
    $('[data-unit="hero"]').click();assert.equal($('#action-popover').hidden,true);assert.match($('#target-panel').textContent,new RegExp(classId));assert.equal($('#hero-mp').textContent,`${stats.energy} / ${stats.energy}`);
  }finally{dom.window.close();}
});

test('movement retains two-click local confirmation and costs no Action',async()=>{
  const {dom,$,clickMap,ready}=setup();try{await ready();
    $('[data-id="move"]').click();clickMap(6,7.5);assert.equal($('#action-popover').hidden,true);clickMap(6.03,7.5);assert.equal($('#action-popover').hidden,false);
    $('#confirm').click();await until(()=>!$('#end-turn').disabled);assert.match($('#move-state').textContent,/3\.5 \/ 5/);assert.match($('#action-state').textContent,/1\/1/);assert.equal($('#hero-mp').textContent,'6 / 6');
  }finally{dom.window.close();}
});

test('stable target labels select on one click and open confirmation on repeat',async()=>{
  const {dom,$,act}=setup({classId:'Wizard'});try{
    await act('move',{x:8,y:7.5});$('[data-id="wizard-fire"]').click();const guard=$('[data-unit="guard"]');guard.querySelector('.unit-name').click();assert.equal(guard,$('[data-unit="guard"]'));assert.equal(guard.getAttribute('aria-pressed'),'true');assert.equal($('#action-popover').hidden,true);
    guard.click();assert.equal($('#action-popover').hidden,false);assert.equal($('#confirm').disabled,false);assert.equal($('#popover-target').textContent,'Gã giữ cổng');$('#cancel').click();assert.equal($('#hero-mp').textContent,'8 / 8');
  }finally{dom.window.close();}
});

test('self skills open immediately and cancel without spending resources',async()=>{
  const {dom,$,act,ready}=setup({classId:'Paladin'});try{await ready();
    $('[data-id="paladin-shield"]').click();assert.equal($('#action-popover').hidden,false);assert.equal($('#popover-target').textContent,'Astra');assert.ok($('#popover-resource .bonus-diamond'));$('#cancel').click();assert.equal($('#hero-mp').textContent,'7 / 7');
    await act('paladin-shield');assert.equal($('#hero-mp').textContent,'4 / 7');assert.match($('#hero-hp').textContent,/\+30/);assert.ok($('#bonus-state .is-spent'));assert.equal($('#action-state .action-circle').classList.contains('is-spent'),false);
  }finally{dom.window.close();}
});

test('blocked movement is disabled, and a new point clears confirmation',async()=>{
  const {dom,$,clickMap,ready}=setup();try{await ready();
    $('[data-id="move"]').click();clickMap(8.5,4);clickMap(8.5,4);assert.equal($('#confirm').disabled,true);assert.match($('#popover-detail').textContent,/bị chặn/);
    clickMap(6,7.5);assert.equal($('#action-popover').hidden,true);clickMap(6,7.5);assert.equal($('#confirm').disabled,false);$('#cancel').click();assert.match($('#move-state').textContent,/5\.0 \/ 5/);
  }finally{dom.window.close();}
});

test('skill tree previews growth, equips an unlocked ultimate, and locks changes after first action',async()=>{
  const {dom,$,act,window,ready}=setup({classId:'Wizard',level:10});try{await ready();
    $('#open-tree').click();assert.equal($('#tree-dialog').open,true);assert.equal(window.document.querySelectorAll('.tree-branch').length,3);assert.ok($('[data-equip="wizard-meteor"][data-slot="0"]'));
    $('[data-equip="wizard-meteor"][data-slot="0"]').click();assert.ok($('[data-id="wizard-meteor"]'));
    $('#tree-preview-level').value='20';$('#tree-preview-level').dispatchEvent(new window.Event('change'));assert.match($('#tree-stats').textContent,/84\.9/);assert.match($('#hero-class-label').textContent,/Lv\.10/);
    $('#close-tree').click();await act('move',{x:6,y:7.5});$('#open-tree').click();assert.equal($('[data-equip="wizard-fire"][data-slot="0"]').disabled,true);assert.match($('#tree-equip-note').textContent,/Đang giao tranh/);
  }finally{dom.window.close();}
});

test('Ranger traps trigger during enemy movement, including a large animation time step',async()=>{
  const {dom,$,act}=setup({classId:'Ranger'});try{
    await act('ranger-snare',{x:9.5,y:6.9});assert.match($('#log').textContent,/đặt Bẫy kẹp/);$('#end-turn').click();await until(()=>$('#round').textContent==='02'&&!$('#end-turn').disabled);
    assert.match($('#log').textContent,/kích hoạt Bẫy kẹp/);$('[data-unit="guard"]').click();assert.match($('#target-panel').textContent,/\d+ \/ 38/);
  }finally{dom.window.close();}
});

test('Wizard fire applies burn and frost consumes it for a stronger hit preview',async()=>{
  const {dom,$,act}=setup({classId:'Wizard',level:5});try{
    await act('move',{x:8,y:7.5});await act('wizard-fire','guard');assert.match($('#target-panel').textContent,/Cháy/);$('#end-turn').click();await until(()=>$('#round').textContent==='02'&&!$('#end-turn').disabled);
    $('[data-id="wizard-frost"]').click();$('[data-unit="guard"]').click();if($('#action-popover').hidden)$('[data-unit="guard"]').click();assert.equal($('#confirm').disabled,false);assert.match($('#popover-detail').textContent,/\d+–\d+/);
    $('#confirm').click();await until(()=>!$('#end-turn').disabled||!$('#result').hidden);assert.match($('#log').textContent,/Băng tiễn/);
  }finally{dom.window.close();}
});

test('Warlock blood armor pays HP directly and remains nonlethal',async()=>{
  const {dom,$,act}=setup({classId:'Warlock'});try{
    await act('warlock-armor');assert.equal($('#hero-hp').textContent,'104 / 110 +33');assert.equal($('#hero-mp').textContent,'4 / 7');assert.match($('#bonus-state').textContent,/0\/1/);
  }finally{dom.window.close();}
});

test('saved character can be continued without silently replacing the entered name',()=>{
  const saved={name:'Người Lữ Hành',classId:'Ranger',level:5,xp:80,loadout:['ranger-shot','ranger-snare','ranger-retreat']};
  const {dom,$}=setup({create:false,saved});try{
    assert.equal($('#continue-character').hidden,false);$('#continue-character').click();assert.equal($('#hero-name').textContent,saved.name);assert.match($('#hero-class-label').textContent,/Ranger · Lv\.5/);assert.match($('#hero-xp').textContent,/80/);
  }finally{dom.window.close();}
});

test('a complete victory grants XP once, levels up, and applies growth in the next battle',async()=>{
  const saved={name:'Astra',classId:'Wizard',level:1,xp:100,loadout:['wizard-fire','wizard-shield']};
  const {dom,$,act,window}=setup({create:false,saved});
  const nextTurn=async()=>{$('#end-turn').click();await until(()=>!$('#end-turn').disabled||!$('#result').hidden);};
  try{
    $('#continue-character').click();
    await act('move',{x:8,y:7.5});await act('wizard-fire','guard');await nextTurn();
    await act('potion');await act('wizard-fire','guard');await nextTurn();
    await act('potion');await act('attack','archer');await nextTurn();
    await act('wizard-fire','archer');await nextTurn();
    await act('potion');await act('attack','mage');await nextTurn();
    await act('wizard-fire','mage');
    assert.equal($('#result').hidden,false);assert.match($('#result-title').textContent,/giải phóng/);
    assert.match($('#result-text').textContent,/Lên cấp 2/);
    const progress=JSON.parse(window.localStorage.getItem('remnant-character-v4'));
    assert.equal(progress.level,2);assert.equal(progress.xp,20);
    $('#next-battle').click();assert.equal($('#hero-hp').textContent,'94 / 94');assert.match($('#hero-class-label').textContent,/Lv\.2/);assert.equal($('#hero-mp').textContent,'8 / 8');
    assert.equal(JSON.parse(window.localStorage.getItem('remnant-character-v4')).xp,20);
  }finally{dom.window.close();}
});

test('Paladin stun skips a turn and short-term resolve prevents repeated stuns',async()=>{
  const {dom,$,act,ready}=setup({classId:'Paladin',level:10});
  try{
    await ready();$('#open-tree').click();$('[data-equip="paladin-verdict"][data-slot="0"]').click();$('#close-tree').click();
    await act('move',{x:9,y:7.5});$('#end-turn').click();await until(()=>$('#round').textContent==='02'&&!$('#end-turn').disabled);
    await act('paladin-bash','guard');assert.match($('#target-panel').textContent,/Choáng/);
    $('#end-turn').click();await until(()=>$('#round').textContent==='03'&&!$('#end-turn').disabled);assert.match($('#log').textContent,/bị choáng, bỏ lượt/);
    await act('paladin-verdict','guard');assert.match($('#log').textContent,/đang kháng choáng/);
    assert.doesNotMatch($('#target-panel').textContent,/Choáng 1/);
  }finally{dom.window.close();}
});

test('the character sheet displays all fourteen attributes and concrete active/passive skill information',async()=>{
  const {dom,$,ready,window}=setup({classId:'Fighter'});
  try{
    await ready();$('#open-tree').click();
    const cells=[...window.document.querySelectorAll('#tree-stats .class-stat-grid>div')];
    assert.equal(cells.length,14);
    for(const label of ['Sức mạnh','Nội lực','Chính xác','Né tránh','Năng lượng','Nội năng','Nhanh nhẹn','Tốc độ','Sát thương chí mạng','Giảm thương'])assert.match($('#tree-stats').textContent,new RegExp(label));
    assert.match($('#tree-stats').textContent,/125%/);
    assert.match($('#tree-loadout').textContent,/Cường lực — Kỹ năng Bị động.*5 Sức mạnh/);
    assert.match($('#skill-tree').textContent,/Kỹ năng Chủ động — Buff — S\/3 m/);
    assert.match($('#skill-tree').textContent,/\d+–\d+ sát thương vật lý/);
  }finally{dom.window.close();}
});

test('Internal Energy replenishes the class-specific pool only when its own turn starts',async()=>{
  const {dom,$,ready,act}=setup({classId:'Warlock'});
  try{
    await ready();assert.equal($('#hero-mp').textContent,'7 / 7');
    await act('warlock-armor');assert.equal($('#hero-mp').textContent,'4 / 7');
    $('#end-turn').click();await until(()=>!$('#end-turn').disabled);
    assert.equal($('#hero-mp').textContent,'6.1 / 7');
    assert.match($('#log').textContent,/Nội năng hồi 2.1 năng lượng/);
    $('#end-turn').click();await until(()=>!$('#end-turn').disabled);
    assert.equal($('#hero-mp').textContent,'7 / 7');
  }finally{dom.window.close();}
});

test('self regeneration remains at three after casting and expires after three later caster starts',async()=>{
  const {dom,$,ready,act}=setup({classId:'Fighter'});
  try{
    await ready();await act('fighter-wind');
    $('[data-unit="hero"]').click();assert.match($('#target-panel').textContent,/Hồi phục 3 \(Astra\)/);
    for(const remaining of [2,1,0]){
      $('#end-turn').click();await until(()=>!$('#end-turn').disabled);
      $('[data-unit="hero"]').click();
      if(remaining)assert.match($('#target-panel').textContent,new RegExp(`Hồi phục ${remaining} \\(Astra\\)`));
      else assert.doesNotMatch($('#target-panel').textContent,/Hồi phục \d/);
    }
  }finally{dom.window.close();}
});

test('an evaded skill spends its action but deals no damage and applies no burn',async()=>{
  const {dom,$,act,window}=setup({classId:'Wizard'});
  try{
    await act('move',{x:8,y:7.5});window.Math.random=()=>.99999;
    await act('wizard-fire','guard');
    assert.match($('#target-panel').textContent,/38 \/ 38/);
    assert.doesNotMatch($('#target-panel').textContent,/Cháy/);
    assert.match($('#log').textContent,/né được Đạn lửa/);
    assert.doesNotMatch($('#log').textContent,/0 sát thương/);
    assert.match($('#action-state').textContent,/0\/1/);
  }finally{dom.window.close();}
});

test('healing cannot target an enemy even when it is in casting range',async()=>{
  const {dom,$,ready}=setup({classId:'Fighter'});
  try{
    await ready();$('[data-id="fighter-wind"]').click();
    assert.equal($('#popover-target').textContent,'Astra');
    $('[data-unit="guard"]').click();$('[data-unit="guard"]').click();
    assert.equal($('#confirm').disabled,true);
    assert.match($('#popover-detail').textContent,/đồng đội/);
    assert.equal($('#hero-mp').textContent,'6 / 6');
  }finally{dom.window.close();}
});

test('a critical skill applies the confirmed total 125% and floors before integer damage',async()=>{
  const {dom,$,act,window,rules}=setup({classId:'Wizard'});
  try{
    await act('move',{x:8,y:7.5});
    const rolls=[0,0,0];window.Math.random=()=>rolls.shift()??.5;
    const skill=rules.skillList('Wizard',1).find(item=>item.id==='wizard-fire');
    const range=rules.finalDamageRange(rules.damageRange(skill,rules.statsFor('Wizard',1)),{armor:10,magicResist:6,damageReduction:1},0,1.25);
    await act('wizard-fire','guard');
    assert.match($('#target-panel').textContent,new RegExp(`${38-range.min} \\/ 38`));
    assert.match($('#log').textContent,new RegExp(`${range.min} sát thương`));
    assert.match($('#log').textContent,/1 chí mạng/);
  }finally{dom.window.close();}
});

test('AOE confirmation displays a damage interval as well as radius and affected count',async()=>{
  const {dom,$,ready}=setup({classId:'Wizard',level:10});
  try{
    await ready();$('#open-tree').click();$('[data-equip="wizard-meteor"][data-slot="0"]').click();$('#close-tree').click();
    $('[data-id="wizard-meteor"]').click();$('[data-unit="guard"]').click();$('[data-unit="guard"]').click();
    assert.equal($('#action-popover').hidden,false);
    assert.match($('#popover-detail').textContent,/\d+–\d+ sát thương \/ mục tiêu/);
    assert.match($('#popover-detail').textContent,/R: 2.5 m/);
  }finally{dom.window.close();}
});
