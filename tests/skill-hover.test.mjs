import test from 'node:test';
import assert from 'node:assert/strict';
import {setup,until} from './helpers.mjs';

test('crossing children and focusing the same tile keeps one stable skill bubble DOM',async()=>{
  const {dom,$,window}=setup({classId:'Wizard',battle:false});try{
    $('[data-view="skills"]').click();const tile=$('[data-talent="wizard-fire"]'),icon=tile.querySelector('.talent-icon'),rank=tile.querySelector('.talent-rank');
    icon.dispatchEvent(new window.MouseEvent('mouseover',{bubbles:true}));const content=$('#skill-bubble').firstElementChild;
    for(let i=0;i<5;i++){
      icon.dispatchEvent(new window.MouseEvent('mouseout',{bubbles:true,relatedTarget:rank}));rank.dispatchEvent(new window.MouseEvent('mouseover',{bubbles:true,relatedTarget:icon}));
      rank.dispatchEvent(new window.MouseEvent('mouseout',{bubbles:true,relatedTarget:icon}));icon.dispatchEvent(new window.MouseEvent('mouseover',{bubbles:true,relatedTarget:rank}));
    }
    tile.dispatchEvent(new window.FocusEvent('focusin',{bubbles:true}));await new Promise(resolve=>setTimeout(resolve,20));
    assert.equal($('#skill-bubble').hidden,false);assert.equal($('#skill-bubble').firstElementChild,content,'The bubble must not rebuild on movement between children or repeated focus.');
    icon.dispatchEvent(new window.MouseEvent('mouseout',{bubbles:true,relatedTarget:$('#skill-bubble')}));$('#skill-bubble').dispatchEvent(new window.MouseEvent('mouseenter'));await new Promise(resolve=>setTimeout(resolve,20));assert.equal($('#skill-bubble').hidden,false);
  }finally{dom.window.close();}
});
test('rapidly moving between tiles cancels earlier close timers and closes only after a real exit',async()=>{
  const {dom,$,window}=setup({classId:'Wizard',battle:false});try{
    $('[data-view="skills"]').click();const first=$('[data-talent="wizard-fire"]'),second=$('[data-talent="wizard-shield"]'),outside=$('#skills-heading');
    const enter=tile=>tile.dispatchEvent(new window.MouseEvent('mouseover',{bubbles:true}));const exit=tile=>tile.dispatchEvent(new window.MouseEvent('mouseout',{bubbles:true,relatedTarget:outside}));
    enter(first);exit(first);enter(second);exit(second);enter(first);await new Promise(resolve=>setTimeout(resolve,20));assert.equal($('#skill-bubble').hidden,false);assert.match($('#skill-bubble h3').textContent,/Hoả Cầu Thuật/);
    exit(first);await until(()=>$('#skill-bubble').hidden);
  }finally{dom.window.close();}
});
test('every skill in each class has a distinct current/next-rank description, including shields and mastery passives',()=>{
  for(const classId of ['Fighter','Paladin','Rogue','Ranger','Warlock','Wizard']){
    const {dom,progression:P,rules:R}=setup({classId,level:20,battle:false});try{
      const p=P.normalizeProgress({name:'Astra',classId,level:20}),stats=P.characterStats(p);
      for(const node of P.nodesFor(classId))for(let rank=1;rank<5;rank++){
        const describe=n=>R.skillBodyHTML(P.abilityFor(p,node.id,n),stats);
        if(node.id!=='rogue-trial')assert.notEqual(describe(rank),describe(rank+1),`${node.id}: ranks ${rank} and ${rank+1} must describe different benefits.`);
      }
    }finally{dom.window.close();}
  }
});

test('effect names are underlined references and a nested custom bubble does not close or rebuild the skill bubble',async()=>{
 const {dom,$,window}=setup({classId:'Wizard',battle:false});try{$('[data-view="skills"]').click();$('[data-talent="wizard-fire"]').click();const original=$('#skill-bubble').firstElementChild,ref=$('#skill-bubble .effect-reference');assert.ok(ref);ref.dispatchEvent(new window.MouseEvent('mouseover',{bubbles:true}));assert.equal($('#definition-bubble').hidden,false);assert.match($('#definition-bubble').textContent,/sát thương Phép.*Kháng phép/);assert.doesNotMatch($('#definition-bubble').textContent,/\d/);assert.match($('#skill-bubble .skill-current').textContent,/4% Máu tối đa.*2 lượt/);assert.equal($('#skill-bubble').firstElementChild,original);ref.focus();ref.dispatchEvent(new window.KeyboardEvent('keydown',{key:'Escape',bubbles:true}));assert.equal($('#definition-bubble').hidden,true);assert.equal($('#skill-bubble').hidden,false);}finally{dom.window.close();}
});
