import test from 'node:test';
import assert from 'node:assert/strict';
import {setup,until} from './helpers.mjs';

test('the character page opens before combat with four persistent navigation destinations and formatted stats',()=>{
  const {dom,$,window}=setup({demoGear:true,classId:'Warlock',level:10,battle:false});try{
    assert.equal($('#character-view').hidden,false);assert.equal($('#battle-view').hidden,true);assert.equal($('#end-turn').disabled,true);
    assert.deepEqual([...window.document.querySelectorAll('.nav-pages button')].map(b=>b.dataset.view),['character','skills','inventory','quests']);
    const stats=[...window.document.querySelectorAll('[data-stat]')];assert.equal(stats.length,15);
    for(const cell of stats)assert.match(cell.textContent,window.RemnantProgression.RATE_KEYS.has(cell.dataset.stat)?/^\d+\.\d%$/:/^\d+( m)?$/);
    assert.match($('#character-heading').textContent,/Astra.*Warlock/);assert.equal(window.document.querySelectorAll('[data-equipment-slot]').length,7);
    assert.equal(window.document.querySelectorAll('[data-item]').length,6);
    $('[data-view="inventory"]').click();assert.equal($('#inventory-view').hidden,false);$('[data-view="quests"]').click();assert.equal($('#quests-view').hidden,false);
  }finally{dom.window.close();}
});
test('selecting a slot filters the bag, equipment bubble equips live, equipped item sorts first with a green dot, and removing reverses totals',()=>{
  const {dom,$,window,progression:P}=setup({demoGear:true,battle:false});try{
    const saved=()=>JSON.parse(window.localStorage.getItem('remnant-character-v4'));
    const base=$('[data-stat="strength"]').textContent;
    $('[data-equipment-slot="weapon"]').click();const id='gear-weapon-fighter-1-Rare';$(`[data-item="${id}"]`).click();assert.equal($('#equipment-bubble').hidden,false);assert.match($('#equipment-bubble').textContent,/Rare/);assert.match($('#equipment-bubble').textContent,/CHỈ SỐ THÊM · 2 DÒNG/);
    $(`[data-toggle-equipment="${id}"]`).click();
    assert.equal(saved().equipment.weapon,id);assert.equal($('#equipment-list').firstElementChild.dataset.item,id);assert.ok($(`[data-item="${id}"] .item-avatar .equipped-dot`));
    assert.equal($('[data-stat="strength"]').textContent,P.formatStat('strength',P.characterStats(saved()).strength));assert.notEqual($('[data-stat="strength"]').textContent,base);
    const second='gear-weapon-fighter-1-Common';$(`[data-item="${second}"]`).click();$(`[data-toggle-equipment="${second}"]`).click();assert.equal($('#equipment-list').firstElementChild.dataset.item,second);assert.equal($(`[data-item="${id}"] .equipped-dot`),null);
    assert.equal($('[data-stat="strength"]').textContent,'17');
    $(`[data-toggle-equipment="${second}"]`).click();assert.equal($('[data-stat="strength"]').textContent,base);assert.equal(saved().equipment.weapon,undefined);
    $('[data-equipment-slot="boots"]').click();assert.equal($('#equipment-bubble').hidden,true);for(const node of window.document.querySelectorAll('[data-item]'))assert.match(node.dataset.item,/gear-boots-1-/);
  }finally{dom.window.close();}
});
test('the square talent tree contains only current-class nodes, shows hover details, spends points once, and enforces prerequisites and maximum rank',()=>{
  const {dom,$,window,learnNode}=setup({demoGear:true,classId:'Wizard',level:10,battle:false});try{
    $('[data-view="skills"]').click();const all=[...window.document.querySelectorAll('[data-talent]:not([data-basic-attack])')];assert.equal(all.length,11);for(const tile of all)assert.match(tile.dataset.talent,/^[Ww]izard/);
    const fire=$('[data-talent="wizard-fire"]');fire.dispatchEvent(new window.MouseEvent('mouseover',{bubbles:true}));assert.equal($('#skill-bubble').hidden,false);assert.match($('#skill-bubble').textContent,/Chủ động.*\d+–\d+ sát thương phép/);assert.match($('#skill-bubble').textContent,/Năng lượng/);
    assert.equal($('[data-talent="wizard-frost"] [data-learn]').disabled,true);assert.equal($('#points-available').textContent,'10');
    $('[data-talent="wizard-fire"] [data-learn]').click();assert.equal($('#points-available').textContent,'9');assert.equal($('[data-talent="wizard-inner-fire"] [data-learn]').disabled,false);assert.equal($('[data-talent="wizard-frost"] [data-learn]').disabled,true);
    learnNode('wizard-fire',5);assert.equal($('#points-available').textContent,'5');assert.equal($('[data-talent="wizard-fire"] [data-learn]').disabled,true);
    learnNode('wizard-frost');assert.equal($('#points-available').textContent,'3');assert.match($('#skill-loadout').textContent,/Băng Chú/);
    $('[data-talent="wizard-frost"]').click();$('[data-assign="wizard-frost"][data-slot="0"]').click();assert.match($('#skill-loadout').firstElementChild.textContent,/Băng Chú/);
    window.document.dispatchEvent(new window.KeyboardEvent('keydown',{key:'Escape',bubbles:true}));assert.equal($('#skill-bubble').hidden,true);
  }finally{dom.window.close();}
});
test('equipment, ranks, points, and loadout survive Continue without multiplying bonuses',()=>{
  const first=setup({demoGear:true,classId:'Paladin',level:5,battle:false});let saved;
  try{first.learnNode('paladin-blessing',2);first.$('[data-view="character"]').click();const id='gear-armor-heavy-1-Legendary';first.$('[data-equipment-slot="armor"]').click();first.$(`[data-item="${id}"]`).click();first.$(`[data-toggle-equipment="${id}"]`).click();saved=JSON.parse(first.window.localStorage.getItem('remnant-character-v4'));}finally{first.dom.window.close();}
  const {dom,$,window,progression:P}=setup({demoGear:true,create:false,saved,battle:false});try{
    $('#continue-character').click();const restored=JSON.parse(window.localStorage.getItem('remnant-character-v4'));
    assert.deepEqual(restored.equipment,saved.equipment);assert.deepEqual(restored.ranks,saved.ranks);assert.deepEqual(restored.loadout,saved.loadout);
    for(const key of ['health','armor','strength'])assert.equal($(`[data-stat="${key}"]`).textContent,P.formatStat(key,P.characterStats(saved)[key]));
    $('[data-view="skills"]').click();assert.equal($('#points-available').textContent,'2');
  }finally{dom.window.close();}
});
test('workspace has no enemy actions before entering combat, and combat blocks respec/equipment changes',async()=>{
  const {dom,$,ready}=setup({demoGear:true,classId:'Wizard',battle:false});try{
    await new Promise(r=>setTimeout(r,20));assert.doesNotMatch($('#log').textContent,/di chuyển\.|tấn công/);
    await ready();$('#open-tree').click();assert.equal($('#skills-view').hidden,false);assert.equal($('[data-talent="wizard-fire"] [data-learn]').disabled,true);
    $('[data-view="character"]').click();const id='gear-weapon-wizard-1-Common';$(`[data-item="${id}"]`).click();assert.equal($('[data-toggle-equipment]').disabled,true);
    dom.window.RemnantGame.navigate('battle');await until(()=>!$('#end-turn').disabled);assert.equal($('#battle-view').hidden,false);
  }finally{dom.window.close();}
});
test('the single HTML file contains the complete character and skills workspace without external scripts or styles',()=>{
  const {dom,$,window}=setup({demoGear:true,classId:'Ranger',level:5,battle:false,standalone:true});try{
    assert.equal(window.document.querySelectorAll('script[src],link[rel="stylesheet"]').length,0);assert.equal($('#character-view').hidden,false);
    assert.match($('style').textContent,/^:root\{/);assert.ok(window.document.styleSheets[0].cssRules.length>100,'Standalone CSS must parse, including the original theme variables.');
    $('[data-view="skills"]').click();assert.equal(window.document.querySelectorAll('[data-talent]:not([data-basic-attack])').length,11);assert.equal($('#points-available').textContent,'5');
    $(' [data-talent="ranger-shot"] [data-learn]').click();assert.equal($('#points-available').textContent,'4');
  }finally{dom.window.close();}
});
test('assigning a starting ability to empty slot 3 preserves the selected slot when saving and continuing',()=>{
  const first=setup({demoGear:true,classId:'Rogue',battle:false});let saved;
  try{first.learnNode('rogue-dagger');first.assign('rogue-dagger',2);saved=JSON.parse(first.window.localStorage.getItem('remnant-character-v4'));assert.deepEqual(saved.loadout,[null,null,'rogue-dagger',null]);assert.match(first.$('#skill-loadout').children[2].textContent,/Phi Đao/);}finally{first.dom.window.close();}
  const next=setup({demoGear:true,create:false,saved,battle:false});try{next.$('#continue-character').click();const restored=JSON.parse(next.window.localStorage.getItem('remnant-character-v4'));assert.deepEqual(restored.loadout,saved.loadout);next.$('[data-view="skills"]').click();assert.match(next.$('#skill-loadout').children[0].textContent,/Ô trống/);assert.match(next.$('#skill-loadout').children[2].textContent,/Phi Đao/);}finally{next.dom.window.close();}
});
