import test from 'node:test';
import assert from 'node:assert/strict';
import {setup,until} from './helpers.mjs';

function captureDamage(window,holder){
  const records=[],observer=new window.MutationObserver(changes=>{for(const change of changes)for(const node of change.addedNodes)if(node.matches?.('.damage-number'))records.push(node);});
  observer.observe(holder,{childList:true});return {records,close:()=>observer.disconnect()};
}
for(const [classId,type,critical] of [['Ranger','physical',false],['Wizard','magic',false],['Wizard','true',false],['Wizard','magic',true]])test(`${type} damage${critical?' critical':''} displays the correct color, weight and positive integer`,async()=>{
  const h=setup({classId,create:false}),{dom,$,window,act,ready,rules}=h;let capture;
  try{
    if(type==='true')rules.CLASSES.Wizard.basic={true:{min:{base:20},max:{base:20}},damageType:'true'};
    h.submit();await ready();await act('move',{x:8,y:7.5});
    capture=captureDamage(window,$('#damage-numbers'));const rolls=critical?[0,0,.5]:[.5,.5,.5];window.Math.random=()=>rolls.shift()??.5;
    await act('attack','guard');const number=capture.records.find(node=>node.dataset.damageUnit==='guard');assert.ok(number);
    assert.equal(number.dataset.damageType,type);assert.equal(number.dataset.critical,String(critical));assert.match(number.textContent,/^[1-9]\d*$/);
    assert.equal(number.style.fontWeight,critical||type==='true'?'800':'500');const sample=window.document.createElement('span');sample.style.color=rules.damageAppearance(type,critical).color;assert.equal(number.style.color,sample.style.color);
    if(type==='true')assert.equal(number.textContent,'20','No base Damage Reduction is granted.');
  }finally{capture?.close();dom.window.close();}
});
test('Paladin physical attack and holy on-hit magic appear as two separate damage events',async()=>{
  const {dom,$,window,ready,act,learnNode,assign}=setup({classId:'Paladin',level:30,battle:false});let capture;
  try{
    learnNode('paladin-verdict');assign('paladin-verdict',0);await ready();await act('move',{x:9,y:7.5});$('#end-turn').click();await until(()=>!$('#end-turn').disabled);
    capture=captureDamage(window,$('#damage-numbers'));const rolls=[.5,.5,.5,0];window.Math.random=()=>rolls.shift()??.5;await act('paladin-verdict','guard');
    const numbers=capture.records.filter(n=>n.dataset.damageUnit==='guard');assert.deepEqual(numbers.map(n=>n.dataset.damageType),['physical','magic']);
  }finally{capture?.close();dom.window.close();}
});
test('beneficial and harmful chips expose source, exact remaining duration and effect on hover/focus',async()=>{
  const fighter=setup({classId:'Fighter',learned:['fighter-wind']});
  try{
    await fighter.act('fighter-wind');fighter.$('[data-unit="hero"]').getAttribute('aria-pressed')==='true'||fighter.$('[data-unit="hero"]').click();const chip=fighter.$('[data-effect="regen"]');assert.ok(chip.classList.contains('effect-positive'));
    chip.dispatchEvent(new fighter.window.MouseEvent('mouseover',{bubbles:true}));assert.equal(fighter.$('#effect-bubble').hidden,false);assert.match(fighter.$('#effect-bubble').textContent,/Hồi Máu/);assert.match(fighter.$('#effect-bubble').textContent,/2–4 Máu mỗi lượt/);assert.equal(chip.textContent,'Hồi Phục3');
    chip.dispatchEvent(new fighter.window.MouseEvent('mouseout',{bubbles:true,relatedTarget:fighter.$('#target-panel')}));assert.equal(fighter.$('#effect-bubble').hidden,true);
  }finally{fighter.dom.window.close();}
  const wizard=setup({classId:'Wizard'});
  try{
    await wizard.act('move',{x:8,y:7.5});const rolls=[.5,.5,.5,0];wizard.window.Math.random=()=>rolls.shift()??.5;await wizard.act('wizard-fire','guard');const chip=wizard.$('[data-effect="burn"]');assert.ok(chip.classList.contains('effect-negative'));
    chip.focus();assert.equal(wizard.$('#effect-bubble').hidden,false);assert.match(wizard.$('#effect-bubble').textContent,/4% Máu tối đa/);assert.equal(chip.textContent,'Thiêu Đốt2');
    wizard.$('#end-turn').click();await until(()=>!wizard.$('#end-turn').disabled);wizard.$('[data-unit="guard"]').getAttribute('aria-pressed')==='true'||wizard.$('[data-unit="guard"]').click();wizard.$('[data-effect="burn"]').focus();assert.equal(wizard.$('[data-effect="burn"] .effect-turns').textContent,'2');
  }finally{wizard.dom.window.close();}
});
test('battlefield name labels have no background, border or box shadow while keeping one-click target selection',async()=>{
  const {dom,$,window,ready}=setup({classId:'Wizard',standalone:true});try{
    await ready();for(const id of ['hero','guard']){const button=$(`[data-unit="${id}"]`);button.click();const style=window.getComputedStyle(button.querySelector('.unit-name'));assert.equal(style.backgroundColor,'rgba(0, 0, 0, 0)');assert.equal(style.borderTopWidth,'0px');assert.equal(style.boxShadow,'none');assert.equal(button.getAttribute('aria-pressed'),id==='hero'?'false':'true');assert.equal(button.disabled,id==='hero');const hitArea=window.getComputedStyle(button);assert.equal(hitArea.backgroundColor,'rgba(0, 0, 0, 0)');assert.equal(hitArea.borderTopColor,'rgba(0, 0, 0, 0)');assert.equal(hitArea.boxShadow,'none');}
  }finally{dom.window.close();}
});
