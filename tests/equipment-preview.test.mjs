import test from 'node:test';
import assert from 'node:assert/strict';
import {setup} from './helpers.mjs';

test('hover, keyboard focus and selection preview gear without equipping; closing or switching slots clears changes',()=>{
 const h=setup({demoGear:true,battle:false});try{
  const common='gear-weapon-fighter-1-Common',rare='gear-weapon-fighter-1-Rare',saved=h.window.localStorage.getItem('remnant-character-v4');
  h.$(`[data-item="${common}"]`).dispatchEvent(new h.window.MouseEvent('mouseover',{bubbles:true}));
  assert.equal(h.$('[data-stat="strength"]').textContent,'12');assert.equal(h.$('[data-stat-change="strength"]').dataset.change,'5');assert.ok(h.$('[data-stat-change="strength"]').classList.contains('stat-increase'));assert.match(h.$('[data-stat-change="strength"]').textContent,/↑ 5/);assert.equal(h.$('#equipment-bubble').hidden,true);assert.equal(h.window.localStorage.getItem('remnant-character-v4'),saved);
  h.$('#equipment-list').dispatchEvent(new h.window.MouseEvent('mouseout',{bubbles:true,relatedTarget:h.$('#character-heading')}));assert.equal(h.$('[data-stat-change]'),null);
  h.$(`[data-item="${common}"]`).focus();assert.equal(h.$('[data-stat-change="strength"]').dataset.change,'5');h.$('[data-equipment-slot="armor"]').focus();assert.equal(h.$('[data-stat-change]'),null);
  h.$(`[data-item="${common}"]`).click();assert.equal(h.$('[data-stat-change="strength"]').dataset.change,'5');
  h.$(`[data-item="${rare}"]`).dispatchEvent(new h.window.MouseEvent('mouseover',{bubbles:true}));assert.notEqual(h.$('[data-stat-change="strength"]').dataset.change,'5');
  h.$('#equipment-list').dispatchEvent(new h.window.MouseEvent('mouseout',{bubbles:true,relatedTarget:h.$('#equipment-bubble')}));assert.equal(h.$('[data-stat-change="strength"]').dataset.change,'5');assert.equal(h.window.localStorage.getItem('remnant-character-v4'),saved);
  h.$(`[data-toggle-equipment="${common}"]`).click();assert.equal(h.$('[data-stat="strength"]').textContent,'17');assert.equal(h.$('[data-stat-change]'),null);
  h.$(`[data-item="${rare}"]`).click();assert.ok(h.$('[data-stat-change]'));h.$('[data-close-item]').click();assert.equal(h.$('[data-stat-change]'),null);
  h.$(`[data-item="${rare}"]`).click();h.$('[data-equipment-slot="armor"]').click();assert.equal(h.$('[data-stat-change]'),null);
 }finally{h.dom.window.close();}
});
test('replacement preview accounts for removing old percentages, other equipment and displayed rounding, including one-decimal rates',()=>{
 const h=setup({demoGear:true,battle:false});try{
  const catalog=h.progression.inventoryFor('Fighter'),weapon=catalog.find(i=>i.id==='gear-weapon-fighter-1-Rare'),armor=catalog.find(i=>i.id==='gear-armor-heavy-1-Rare'),next=catalog.find(i=>i.id==='gear-weapon-fighter-1-Epic');
  weapon.primary={strength:10};weapon.affixes=[{stat:'strength',kind:'percent',value:10}];weapon.special=null;
  armor.primary={strength:5};armor.affixes=[{stat:'strength',kind:'percent',value:5}];armor.special=null;
  next.primary={strength:12,energy:.1};next.affixes=[{stat:'critChance',kind:'points',value:5.5}];next.special=null;
  for(const item of [armor,weapon]){h.$(`[data-equipment-slot="${item.slot}"]`).click();h.$(`[data-item="${item.id}"]`).click();h.$(`[data-toggle-equipment="${item.id}"]`).click();}
  // Current: (12 + 10 + 5) × 1.15 = 31.05. Replacement: (12 + 12 + 5) × 1.05 = 30.45.
  assert.equal(h.$('[data-stat="strength"]').textContent,'31');assert.equal(h.$('[data-stat="critChance"]').textContent,'8.0%');const before=h.window.localStorage.getItem('remnant-character-v4');
  h.$(`[data-item="${next.id}"]`).click();assert.equal(h.$('[data-stat="strength"]').textContent,'31');assert.equal(h.$('[data-stat-change="strength"]').dataset.change,'-1');assert.ok(h.$('[data-stat-change="strength"]').classList.contains('stat-decrease'));assert.match(h.$('[data-stat-change="strength"]').textContent,/↓ 1/);
  assert.equal(h.$('[data-stat-change="critChance"]').dataset.change,'5.5');assert.match(h.$('[data-stat-change="critChance"]').textContent,/↑ 5.5%/);assert.equal(h.$('[data-stat-change="energy"]'),null);assert.equal(h.$('[data-stat-change="speed"]'),null);assert.equal(h.window.localStorage.getItem('remnant-character-v4'),before);
  assert.equal(h.$('[data-stat-change="strength"]').nextElementSibling,h.$('[data-stat="strength"]'));
  h.$(`[data-toggle-equipment="${next.id}"]`).click();assert.equal(h.$('[data-stat="strength"]').textContent,'30');assert.equal(h.$('[data-stat="critChance"]').textContent,'13.5%');assert.equal(h.$('[data-stat-change]'),null);
 }finally{h.dom.window.close();}
});
