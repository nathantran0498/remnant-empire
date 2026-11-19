import test from 'node:test';
import assert from 'node:assert/strict';
import {setup} from './helpers.mjs';

test('hero cannot be selected through its name, keyboard button or canvas, and clicking it preserves an enemy selection',async()=>{
 const h=setup();try{
  await h.ready();const hero=h.$('[data-unit="hero"]'),point=h.pointOf('hero');assert.equal(hero.disabled,true);assert.equal(hero.hasAttribute('data-tooltip'),false);
  hero.click();h.clickMap(point.x,point.y-.6);assert.equal(h.$('#target-panel').hidden,true);assert.equal(hero.getAttribute('aria-pressed'),'false');
  h.$('[data-unit="guard"]').click();const info=h.$('#target-panel').textContent;assert.equal(h.$('#target-panel').hidden,false);hero.click();h.clickMap(point.x,point.y-.6);assert.equal(h.$('#target-panel').textContent,info);assert.equal(h.$('[data-unit="guard"]').getAttribute('aria-pressed'),'true');
 }finally{h.dom.window.close();}
});
test('self skills and allied buffs show the self indicator and confirmation without a player info bubble; cancel disables self interaction again',async()=>{
 for(const [classId,id]of [['Paladin','paladin-shield'],['Fighter','fighter-wind']]){
  const h=setup({classId,learned:[id]});try{
   await h.ready();const mana=h.$('#hero-mp').textContent;h.$(`[data-id="${id}"]`).click();const hero=h.$('[data-unit="hero"]');assert.equal(hero.disabled,false);assert.ok(hero.classList.contains('is-self-target'));assert.equal(h.$('#action-popover').hidden,false);assert.equal(h.$('#target-panel').hidden,true);
   if(classId==='Fighter'){h.$('[data-unit="guard"]').click();h.$('[data-unit="guard"]').click();assert.equal(h.$('#confirm').disabled,true);}
   hero.click();assert.equal(h.$('#target-panel').hidden,true);assert.equal(h.$('#confirm').disabled,false);assert.ok(hero.classList.contains('is-self-target'));h.$('#cancel').click();assert.equal(hero.disabled,true);assert.equal(hero.classList.contains('is-self-target'),false);assert.equal(h.$('#hero-mp').textContent,mana);assert.equal(h.$('#target-panel').hidden,true);
  }finally{h.dom.window.close();}
 }
});
