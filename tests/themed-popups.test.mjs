import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {setup,until} from './helpers.mjs';

const key=(window,node,value,options={})=>node.dispatchEvent(new window.KeyboardEvent('keydown',{key:value,bubbles:true,cancelable:true,...options}));
function touch(window,node){const event=new window.Event('pointerdown',{bubbles:true});Object.defineProperty(event,'pointerType',{value:'touch'});node.dispatchEvent(event);node.click();}

test('source and rendered screens contain no browser title tooltips, visible native picker or browser message dialogs',async()=>{
  for(const file of ['index.html','game.js','menus.js','ui.js']){
    const source=readFileSync(new URL(`../dist/${file}`,import.meta.url),'utf8');
    assert.doesNotMatch(source,/(?:<[^>]*\s|setAttribute\()title\s*=|\.title\s*=|setAttribute\(['"]title['"]|\b(?:alert|confirm|prompt|reportValidity)\s*\(/,file);
  }
  const h=setup({classId:'Wizard',create:false,battle:false}),{dom,$,window,ready}=h;try{
    for(const name of ['alert','confirm','prompt'])window[name]=()=>assert.fail(`Browser ${name} must not open.`);
    window.HTMLFormElement.prototype.reportValidity=()=>assert.fail('Use the themed validation message.');
    h.submit('Wizard',1,'');assert.match($('#character-error').textContent,/2–24/);assert.equal($('#character-form').noValidate,true);
    h.submit();assert.equal(window.document.querySelectorAll('[title],select:not([hidden])').length,0);
    $('[data-view="skills"]').click();$('[data-talent="wizard-fire"]').click();assert.equal(window.document.querySelectorAll('[title]').length,0);
    await ready();assert.equal(window.document.querySelectorAll('[title],select:not([hidden])').length,0);
  }finally{dom.window.close();}
});
test('stat tooltip uses the game surface, stays stable between children and dismisses when its source disappears',async()=>{
  const {dom,$,window}=setup({battle:false});try{
    const row=$('[data-stat="strength"]').parentElement,label=row.querySelector('span'),number=row.querySelector('b');
    label.dispatchEvent(new window.MouseEvent('mouseover',{bubbles:true}));assert.equal($('#game-tooltip').hidden,false);assert.equal($('#game-tooltip-heading').textContent,'Sức mạnh');assert.match($('#game-tooltip-content').textContent,/Vật lý/i);
    const body=$('#game-tooltip-content');label.dispatchEvent(new window.MouseEvent('mouseout',{bubbles:true,relatedTarget:number}));number.dispatchEvent(new window.MouseEvent('mouseover',{bubbles:true,relatedTarget:label}));
    await new Promise(resolve=>setTimeout(resolve,15));assert.equal($('#game-tooltip').hidden,false);assert.equal($('#game-tooltip-content'),body);
    row.click();assert.equal($('#game-tooltip').dataset.pinned,'true');$('#game-tooltip').dispatchEvent(new window.Event('scroll'));assert.equal($('#game-tooltip').hidden,false,'Reading a pinned long tooltip must not dismiss it.');
    row.remove();await until(()=>$('#game-tooltip').hidden);assert.equal(row.hasAttribute('aria-describedby'),false);
  }finally{dom.window.close();}
});
test('disabled combat skills expose their description and cooldown in a themed keyboard/touch tooltip',async()=>{
  const {dom,$,window,act}=setup({classId:'Wizard'});try{
    await act('move',{x:8,y:7.5});await act('wizard-fire','guard');const card=$('[data-id="wizard-fire"]').parentElement;
    card.focus();assert.equal($('#game-tooltip').hidden,false);assert.match($('#game-tooltip-content').textContent,/25% xác suất/);assert.match($('#game-tooltip-note').textContent,/hồi sau 1 lượt/);
    key(window,card,' ',{code:'Space'});assert.equal($('#end-turn').disabled,false);assert.equal($('#round').textContent,'01');assert.equal($('#hero-mp').textContent,'8 / 11');
    key(window,card,'Escape');assert.equal($('#game-tooltip').hidden,true);assert.equal($('[data-id="wizard-fire"]').disabled,true);
    touch(window,card);assert.equal($('#game-tooltip').hidden,false);$('#phase').click();assert.equal($('#game-tooltip').hidden,true);
  }finally{dom.window.close();}
});
test('touching an available action keeps the existing one-tap action flow without an extra tooltip',async()=>{
  const {dom,$,window,ready}=setup({classId:'Paladin',learned:['paladin-shield']});try{
    await ready();touch(window,$('[data-id="paladin-shield"]'));assert.equal($('#action-popover').hidden,false);assert.equal($('#game-tooltip').hidden,true);assert.equal($('#popover-title').textContent,'Khiên Thánh');
    $('#cancel').focus();const enter=new window.KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true});$('#cancel').dispatchEvent(enter);assert.equal(enter.defaultPrevented,false,'Enter must activate the focused Cancel button rather than the global cast shortcut.');assert.equal($('#hero-mp').textContent,'8 / 8');$('#cancel').click();assert.equal($('#action-popover').hidden,true);assert.equal($('#hero-mp').textContent,'8 / 8');
  }finally{dom.window.close();}
});
test('level selection is a themed listbox with keyboard selection, Escape, Tab and outside dismissal',()=>{
  const {dom,$,window}=setup({create:false});try{
    const trigger=$('#character-level-trigger'),list=$('#character-level-options');trigger.focus();trigger.click();assert.equal(list.hidden,false);assert.equal(list.querySelectorAll('[role="option"]').length,7);assert.equal(trigger.getAttribute('aria-expanded'),'true');
    key(window,trigger,'ArrowDown');key(window,trigger,'Enter');assert.equal($('#character-level').value,'5');assert.match($('#character-level-value').textContent,/Cấp 5/);assert.match($('#class-preview').textContent,/Lv.5/);assert.equal(list.hidden,true);assert.equal(window.document.activeElement,trigger);
    trigger.click();key(window,trigger,'End');key(window,trigger,'Enter');assert.equal($('#character-level').value,'30');assert.equal(list.querySelector('[aria-selected="true"]').dataset.value,'30');
    trigger.click();key(window,trigger,'Escape');assert.equal(list.hidden,true);assert.equal(trigger.getAttribute('aria-expanded'),'false');
    trigger.click();key(window,trigger,'Tab');assert.equal(list.hidden,true);
    trigger.click();$('#character-name').click();assert.equal(list.hidden,true);assert.equal($('#character-level').hidden,true);
  }finally{dom.window.close();}
});
test('help modal traps focus and Escape dismisses only the top surface before the pending action',async()=>{
  const {dom,$,window,ready,clickMap}=setup();try{
    await ready();$('[data-id="move"]').click();clickMap(6,7.5);clickMap(6,7.5);assert.equal($('#action-popover').hidden,false);
    $('#guide').click();assert.equal($('#help').open,true);assert.equal(window.document.activeElement,$('#close-help'));
    key(window,$('#close-help'),'Tab',{shiftKey:true});assert.equal(window.document.activeElement,$('#start-help'));key(window,$('#start-help'),'Tab');assert.equal(window.document.activeElement,$('#close-help'));
    const detail=window.document.createElement('span');detail.dataset.tooltip='Nội dung hướng dẫn';detail.tabIndex=0;$('#help').append(detail);detail.focus();assert.equal($('#game-tooltip').parentElement,$('#help'));assert.equal($('#game-tooltip').hidden,false);
    key(window,detail,'Escape');assert.equal($('#game-tooltip').hidden,true);assert.equal($('#help').open,true);
    key(window,detail,'Escape');assert.equal($('#help').open,false);assert.equal(window.document.activeElement,$('#guide'));assert.equal($('#action-popover').hidden,false);
    key(window,$('#guide'),'Escape');assert.equal($('#action-popover').hidden,true);
  }finally{dom.window.close();}
});
test('equipment and skill bubbles keep state after internal actions and close on outside click or Escape',()=>{
  const {dom,$,window}=setup({classId:'Wizard',level:5,battle:false,demoGear:true});try{
    const item='Wizard-weapon-Common-0';$(`[data-item="${item}"]`).click();$('[data-toggle-equipment]').click();assert.equal($('#equipment-bubble').hidden,false);assert.match($('#equipment-bubble').textContent,/Đang trang bị/);
    $('#character-heading').click();assert.equal($('#equipment-bubble').hidden,true);$(`[data-item="${item}"]`).click();$('[data-toggle-equipment]').focus();key(window,window.document.activeElement,'Escape');assert.equal($('#equipment-bubble').hidden,true);assert.equal(window.document.activeElement.dataset.item,item);
    $('[data-view="skills"]').click();$('[data-talent="wizard-fire"]').click();$('#skill-bubble [data-learn]').click();assert.equal($('#skill-bubble').hidden,false);assert.match($('#skill-bubble').textContent,/Bậc 1\/5/);
    $('#skill-bubble [data-assign]').focus();key(window,window.document.activeElement,'Escape');assert.equal($('#skill-bubble').hidden,true);assert.equal(window.document.activeElement.dataset.talent,'wizard-fire');
  }finally{dom.window.close();}
});
test('tooltip and dropdown stay within a small viewport and all primary popup frames use the same game colors',()=>{
  const {dom,$,window}=setup({battle:false,standalone:true});try{
    Object.defineProperty(window,'innerWidth',{value:320,configurable:true});Object.defineProperty(window,'innerHeight',{value:480,configurable:true});
    const row=$('[data-stat="strength"]').parentElement;row.getBoundingClientRect=()=>({left:300,right:320,top:450,bottom:470,width:20,height:20});row.focus();
    const bubble=$('#game-tooltip');assert.ok(parseFloat(bubble.style.left)>=12);assert.ok(parseFloat(bubble.style.left)+parseFloat(bubble.style.width)<=308);assert.ok(parseFloat(bubble.style.top)>=12);assert.ok(parseFloat(bubble.style.top)+180<=468);
    assert.equal(window.getComputedStyle(bubble).pointerEvents,'none','Passive hover information must never block map clicks.');row.click();assert.equal(window.getComputedStyle(bubble).pointerEvents,'auto','Explicitly pinned information may be scrolled.');
    const theme=window.getComputedStyle(window.document.documentElement);assert.equal(theme.getPropertyValue('--popup-edge').trim(),'#b8a16a');assert.ok(theme.getPropertyValue('--popup-font').includes('Be Vietnam Pro'));
    // jsdom does not resolve CSS variables in border shorthands; verify the shared surface contract directly.
    const rule=[...window.document.styleSheets[0].cssRules].find(rule=>rule.selectorText?.includes('.game-tooltip,')&&rule.selectorText.includes('.action-popover'));
    assert.ok(rule);assert.match(rule.style.cssText,/var\(--popup-edge\)/);assert.match(rule.style.cssText,/var\(--popup-font\)/);
    for(const selector of ['#game-tooltip','#skill-bubble','#equipment-bubble','#action-popover','#help','#character-level-options'])assert.ok($(selector).matches(rule.selectorText),selector);
  }finally{dom.window.close();}
});
test('all typography uses modern sans-serif including canvas, titles, tooltips and offline fallback',()=>{
 const css=readFileSync(new URL('../dist/style.css',import.meta.url),'utf8'),game=readFileSync(new URL('../dist/game.js',import.meta.url),'utf8');assert.doesNotMatch(css+game,/Georgia|Cormorant|(?<!sans-)\bserif\b/);assert.match(css,/Be Vietnam Pro/);assert.match(css,/\.compact-stats\{grid-template-columns:repeat\(3/);
});
