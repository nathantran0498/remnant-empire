import test from 'node:test';
import assert from 'node:assert/strict';
import {setup,until} from './helpers.mjs';

test('cooldown 1 blocks the next whole player turn and becomes ready on the following turn',async()=>{
  const {dom,$,act}=setup({classId:'Wizard'});try{
    await act('move',{x:8,y:7.5});await act('wizard-fire','guard');
    assert.equal($('[data-id="wizard-fire"]').dataset.cooldown,'1');assert.match($('[data-id="wizard-fire"]').dataset.tooltipNote,/hồi sau 1 lượt/);
    $('#end-turn').click();await until(()=>!$('#end-turn').disabled);
    assert.equal($('[data-id="wizard-fire"]').disabled,true);assert.equal($('[data-id="wizard-fire"]').dataset.cooldown,'1');assert.equal($('[data-id="attack"]').disabled,false);
    $('#end-turn').click();await until(()=>!$('#end-turn').disabled);
    assert.equal($('[data-id="wizard-fire"]').dataset.cooldown,'0');assert.equal($('[data-id="wizard-fire"]').disabled,false);
  }finally{dom.window.close();}
});
test('multi-turn cooldown display and availability agree through four blocked owner turns',async()=>{
  const h=setup({classId:'Warlock',create:false}),{dom,$,rules,act,ready}=h;
  try{
    rules.CLASSES.Warlock.base.health=500;h.submit();await ready();await act('warlock-armor');
    assert.equal($('[data-id="warlock-armor"]').dataset.cooldown,'4');
    for(const remaining of [4,3,2,1]){
      $('#end-turn').click();await until(()=>!$('#end-turn').disabled);
      const button=$('[data-id="warlock-armor"]');assert.equal(button.dataset.cooldown,String(remaining));assert.equal(button.disabled,true);assert.match(button.textContent,new RegExp(`Hồi ${remaining} lượt`));assert.match(button.dataset.tooltipNote,new RegExp(`hồi sau ${remaining} lượt`));
    }
    $('#end-turn').click();await until(()=>!$('#end-turn').disabled);assert.equal($('[data-id="warlock-armor"]').disabled,false);assert.equal($('[data-id="warlock-armor"]').dataset.cooldown,'0');
    const zero=rules.createCooldown(2,0);assert.equal(rules.cooldownRemaining(zero,2),0);
  }finally{dom.window.close();}
});
for(const [roll,applied] of [[.39999,true],[.4,false],[.99,false]])test(`a successful Fire Bolt hit independently rolls burn (${roll} -> ${applied})`,async()=>{
  const {dom,$,act,window}=setup({classId:'Wizard'});try{
    await act('move',{x:8,y:7.5});const rolls=[.5,.5,.5,roll];window.Math.random=()=>rolls.shift()??.5;
    await act('wizard-fire','guard');assert.equal(!!$('[data-effect="burn"]'),applied);assert.doesNotMatch($('#target-panel').textContent,/38 \/ 38/);assert.equal($('#hero-mp').textContent,'6 / 8');
  }finally{dom.window.close();}
});
test('an evaded attack never rolls the attached status chance',async()=>{
  const {dom,$,act,window}=setup({classId:'Wizard'});try{
    await act('move',{x:8,y:7.5});let rolls=0;window.Math.random=()=>{rolls++;return .99999;};await act('wizard-fire','guard');
    assert.equal(rolls,1);assert.equal($('[data-effect="burn"]'),null);assert.match($('#target-panel').textContent,/38 \/ 38/);
  }finally{dom.window.close();}
});
test('AOE rolls the status separately for each enemy that was hit',async()=>{
  const h=setup({classId:'Wizard',level:10,create:false,battle:false}),{dom,$,window,rules,learnNode,assign,act}=h;
  try{
    rules.CLASSES.Wizard.skills.find(s=>s.id==='wizard-fireball').radius=20;h.submit();learnNode('wizard-fireball');assign('wizard-fireball',0);await act('move',{x:8,y:7.5});
    const rolls=[.5,.5,0, .5,.5,.99, .5,.5,0];window.Math.random=()=>rolls.shift()??.5;await act('wizard-fireball',{x:7,y:7.5});
    for(const [id,applied] of [['guard',true],['archer',false],['mage',true]]){$(`[data-unit="${id}"]`).click();assert.equal(!!$('[data-effect="burn"]'),applied,id);}
  }finally{dom.window.close();}
});
test('pure debuff aura checks accuracy and then status chance per target',async()=>{
  const h=setup({classId:'Paladin',level:10,create:false,battle:false}),{dom,$,window,rules,learnNode,assign,act}=h;
  try{
    rules.CLASSES.Paladin.skills.find(s=>s.id==='paladin-aura').aura.radius=20;h.submit();learnNode('paladin-aura');assign('paladin-aura',0);
    await h.ready();const rolls=[.99, .5,0, .5,.99];window.Math.random=()=>rolls.shift()??.5;await act('paladin-aura');
    for(const [id,applied] of [['guard',false],['archer',true],['mage',false]]){$(`[data-unit="${id}"]`).click();assert.equal(!!$('[data-effect="slow"]'),applied,id);}
  }finally{dom.window.close();}
});
test('a trap hit can deal damage without rooting, letting the enemy continue its route',async()=>{
  const h=setup({classId:'Ranger',create:false}),{dom,$,rules,act,pointOf}=h;
  try{
    rules.CLASSES.Ranger.skills.find(s=>s.id==='ranger-snare').trapStatus.chance=0;h.submit();await act('ranger-snare',{x:9.5,y:6.9});
    $('#end-turn').click();await until(()=>!$('#end-turn').disabled);$('[data-unit="guard"]').click();assert.match($('#log').textContent,/kích hoạt Bẫy kẹp/);assert.equal($('[data-effect="root"]'),null);
    const point=pointOf('guard');assert.ok(Math.hypot(point.x-9.5,point.y-6.9)>1.1);
  }finally{dom.window.close();}
});
test('every attached skill debuff has an explicit probability, with rank growth and readable skill information',()=>{
  const {dom,rules:R,progression:P}=setup({battle:false});try{
    for(const classId of Object.keys(R.CLASSES)){
      const p=P.normalizeProgress({name:'Astra',classId,level:20});
      for(const skill of R.CLASSES[classId].skills)for(const key of ['status','trapStatus','aura'])if(skill[key]){
        const first=P.abilityFor(p,skill.id,1),last=P.abilityFor(p,skill.id,5);assert.ok(first[key].chance>0&&first[key].chance<100);assert.ok(last[key].chance>first[key].chance&&last[key].chance<100);
        assert.match(R.skillInfo(first,P.characterStats(p)),new RegExp(`${first[key].chance}% xác suất`));
      }
    }
    assert.equal(R.statusSucceeds({chance:0},()=>0),false);assert.equal(R.statusSucceeds({chance:100},()=>.99999),true);
  }finally{dom.window.close();}
});
