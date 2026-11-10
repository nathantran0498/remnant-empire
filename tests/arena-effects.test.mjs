import test from 'node:test';
import assert from 'node:assert/strict';
import {setup,until} from './helpers.mjs';

test('hero buffs and debuffs stay on their own external rails, expose hover details without selection and reset cleanly',async()=>{
 const h=setup({classId:'Paladin',learned:['paladin-shield']});try{
  await h.ready();assert.equal(h.$('#hero-buffs').hidden,true);assert.equal(h.$('#hero-debuffs').hidden,true);
  await h.act('move',{x:8,y:7.5});await h.act('paladin-shield');h.$('.target-close').click();
  assert.equal(h.$('#target-panel').hidden,true);assert.equal(h.$('#hero-buffs').hidden,false);
  const shield=h.$('#hero-buffs [data-effect="shield"]');assert.ok(shield.classList.contains('effect-positive'));assert.equal(shield.querySelector('.effect-turns').textContent,'2');
  shield.dispatchEvent(new h.window.MouseEvent('mouseover',{bubbles:true}));assert.equal(h.$('#effect-bubble').hidden,false);assert.match(h.$('#effect-bubble').textContent,/Khiên Ảo.*32 điểm/);
  h.window.Math.random=()=>0;h.$('#end-turn').click();await until(()=>!h.$('#end-turn').disabled);
  assert.equal(h.$('#hero-debuffs').hidden,false);const burn=h.$('#hero-debuffs [data-effect="burn"]');assert.ok(burn);assert.ok(burn.classList.contains('effect-negative'));burn.focus();assert.equal(h.$('#effect-bubble').hidden,false);assert.match(h.$('#effect-bubble').textContent,/4% Máu tối đa/);
  h.$('[data-unit="guard"]').click();assert.equal(h.$('#hero-buffs').hidden,false);assert.equal(h.$('#hero-debuffs').hidden,false);
  assert.equal(h.$('#hero-buffs [data-effect]').dataset.effectUnit,'hero');assert.equal(h.$('#hero-debuffs [data-effect]').dataset.effectUnit,'hero');
  h.$('#restart').click();assert.equal(h.$('#hero-buffs').hidden,true);assert.equal(h.$('#hero-debuffs').hidden,true);assert.equal(h.$('#hero-buffs').children.length,0);assert.equal(h.$('#hero-debuffs').children.length,0);
 }finally{h.dom.window.close();}
});
test('enemy skill tiles show action types and actual per-enemy cooldowns; symbol hover preserves full skill description',async()=>{
 const h=setup({classId:'Wizard'});try{
  await h.ready();h.$('[data-unit="archer"]').click();const aim=h.$('[data-skill-id="npc-archer-aim"]'),focus=h.$('[data-skill-id="npc-archer-focus"]'),basic=h.$('#target-panel [data-skill-id="attack"]');
  assert.ok(aim.querySelector('.skill-resource .action-circle'));assert.ok(focus.querySelector('.skill-resource .bonus-diamond'));
  assert.equal(aim.dataset.cooldown,'2');assert.equal(aim.querySelector('.cooldown-badge').textContent,'2');assert.equal(focus.querySelector('.cooldown-badge').textContent,'3');assert.equal(basic.querySelector('.cooldown-badge'),null);
  aim.querySelector('.action-circle').dispatchEvent(new h.window.MouseEvent('mouseover',{bubbles:true}));assert.equal(h.$('#game-tooltip-heading').textContent,'Phát Bắn Nhắm');assert.match(h.$('#game-tooltip-content').textContent,/sát thương vật lý/);assert.doesNotMatch(h.$('#game-tooltip-content').textContent,/XEM TRƯỚC|BẬC KẾ TIẾP/);
  assert.ok(h.$('[data-id="wizard-fire"] .skill-resource .action-circle'));
 }finally{h.dom.window.close();}
});
