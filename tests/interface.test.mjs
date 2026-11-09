import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInContext} from 'node:vm';
import {JSDOM} from 'jsdom';

function setup(){
  const html=readFileSync(new URL('../dist/index.html',import.meta.url),'utf8');
  const dom=new JSDOM(html,{runScripts:'outside-only',url:'https://game.example/'});
  const {window}=dom;
  const bounds={left:100,top:100,width:900,height:360};
  const $=selector=>window.document.querySelector(selector);
  $('#battle').getContext=()=>({});
  $('#battle').getBoundingClientRect=()=>bounds;
  $('#field').getBoundingClientRect=()=>bounds;
  let now=0;
  Object.defineProperty(window.performance,'now',{value:()=>now});
  window.requestAnimationFrame=callback=>setImmediate(()=>{now+=10000;callback(now);});
  const schedule=window.setTimeout.bind(window);
  window.setTimeout=(callback,ms)=>schedule(callback,Math.min(ms,2));
  const source=readFileSync(new URL('../dist/game.js',import.meta.url),'utf8')
    .replace('buildTerrain();init();requestAnimationFrame(frame);','init();');
  runInContext(source,dom.getInternalVMContext());
  const clickMap=(x,y)=>$('#battle').dispatchEvent(new window.MouseEvent('click',{bubbles:true,clientX:250+x*30,clientY:100+y*30}));
  return {dom,$,clickMap};
}

async function until(predicate){
  for(let i=0;i<150;i++){if(predicate())return;await new Promise(resolve=>setTimeout(resolve,5));}
  assert.fail('Interface did not finish the requested action.');
}

test('clicking hero, movement, AOE, enemy turns and restart through DOM controls',async()=>{
  const {dom,$,clickMap}=setup();
  try{
    assert.equal(dom.window.document.querySelectorAll('.skill').length,6);
    const heroButton=$('[data-unit="hero"]');
    assert.equal(heroButton.style.left,'285px');
    heroButton.click();
    assert.equal($('#hero-menu').hidden,false);
    $('#menu-move').click();
    assert.match($('#context-text').textContent,/Chọn vị trí trống/);
    // The map is letterboxed: only its displayed image accepts coordinates.
    $('#battle').dispatchEvent(new dom.window.MouseEvent('click',{clientX:110,clientY:200}));
    assert.equal($('#confirm').hidden,true);
    clickMap(6,7.5);
    assert.equal($('#action-popover').hidden,true);
    assert.equal($('#confirm').hidden,true);
    assert.match($('#move-state').textContent,/5\.0 \/ 5/);
    clickMap(6,7.5);
    assert.equal($('#action-popover').hidden,false);
    assert.equal($('#confirm').hidden,false);
    assert.equal($('#confirm').disabled,false);
    $('#confirm').click();
    await until(()=>$('#move-state').textContent.includes('3.5')&&!$('#end-turn').disabled);
    assert.match($('#action-state').textContent,/1\/1/);
    $('[data-id="meteor"]').click();
    $('[data-unit="guard"]').click();
    assert.match($('#context-text').textContent,/1 mục tiêu/);
    assert.equal($('#action-popover').hidden,true);
    $('[data-unit="guard"]').click();
    assert.equal($('#action-popover').hidden,false);
    $('#confirm').click();
    await until(()=>!$('#end-turn').disabled&&$('#hero-mp').textContent==='0 / 6');
    assert.match($('#target-panel').textContent,/24 \/ 52/);
    assert.equal($('[data-id="meteor"]').disabled,true);
    $('#end-turn').click();
    await until(()=>$('#round').textContent==='02'&&!$('#end-turn').disabled);
    assert.equal($('#hero-mp').textContent,'2 / 6');
    assert.match($('#move-state').textContent,/5\.0 \/ 5/);
    assert.match($('#log').textContent,/tấn công Kael/);
    $('#restart').click();
    assert.equal($('#round').textContent,'01');
    assert.equal($('#hero-hp').textContent,'140 / 140');
    assert.equal($('#hero-mp').textContent,'4 / 6');
  }finally{dom.window.close();}
});

test('canvas selection fallback opens the hero menu without an overlay hit',()=>{
  const {dom,$,clickMap}=setup();
  try{clickMap(4.5,7);assert.equal($('#hero-menu').hidden,false);}
  finally{dom.window.close();}
});

test('target labels select on the first click and the same stable button opens a local menu on the second',()=>{
  const {dom,$}=setup();
  try{
    $('[data-id="meteor"]').click();
    const guard=$('[data-unit="guard"]');
    guard.querySelector('.unit-name').click();
    assert.equal(guard,$('[data-unit="guard"]'));
    assert.equal(guard.getAttribute('aria-pressed'),'true');
    assert.equal($('#action-popover').hidden,true);
    assert.equal($('#hero-mp').textContent,'4 / 6');
    guard.click();
    assert.equal($('#action-popover').hidden,false);
    assert.equal($('#popover-target').textContent,'Gã giữ cổng');
    assert.equal($('#confirm').closest('#action-popover'),$('#action-popover'));
    assert.equal($('#action-popover').closest('#field'),$('#field'));
    assert.ok(parseFloat($('#action-popover').style.left)>100);
    $('[data-unit="mage"]').click();
    assert.equal($('#action-popover').hidden,true);
    assert.equal($('[data-unit="mage"]').getAttribute('aria-pressed'),'true');
    assert.equal(guard.getAttribute('aria-pressed'),'false');
    $('[data-unit="mage"]').click();
    assert.equal($('#popover-target').textContent,'Pháp sư lưu đày');
    assert.equal($('#confirm').disabled,true); // Outside the 8 m range.
    $('#cancel').click();
    assert.equal($('#action-popover').hidden,true);
    assert.equal($('#hero-mp').textContent,'4 / 6');
  }finally{dom.window.close();}
});

test('self-cast skills open immediately; cancelling spends nothing and confirming spends only Bonus Action',async()=>{
  const {dom,$}=setup();
  try{
    $('[data-id="shield"]').click();
    assert.equal($('#action-popover').hidden,false);
    assert.equal($('#popover-target').textContent,'Kael');
    assert.ok($('#popover-resource .bonus-diamond'));
    $('#cancel').click();
    assert.equal($('#hero-mp').textContent,'4 / 6');
    assert.match($('#bonus-state').textContent,/1\/1/);
    $('[data-id="shield"]').click();
    $('#confirm').click();
    await until(()=>!$('#end-turn').disabled);
    assert.equal($('#hero-mp').textContent,'1 / 6');
    assert.match($('#hero-hp').textContent,/\+35/);
    assert.ok($('#bonus-state .bonus-diamond.is-spent'));
    assert.equal($('#action-state .action-circle').classList.contains('is-spent'),false);
    assert.equal($('#action-popover').hidden,true);
  }finally{dom.window.close();}
});

test('a new destination resets confirmation; repeat clicks allow pointer jitter without changing the selected point',()=>{
  const {dom,$,clickMap}=setup();
  try{
    $('[data-id="move"]').click();
    clickMap(6,7.5);
    clickMap(6.03,7.5);
    assert.equal($('#action-popover').hidden,false);
    assert.match($('#popover-detail').textContent,/1\.5 m/);
    clickMap(6.5,7.5);
    assert.equal($('#action-popover').hidden,true);
    clickMap(6.5,7.5);
    assert.equal($('#action-popover').hidden,false);
    assert.match($('#popover-detail').textContent,/2\.0 m/);
    assert.match($('#move-state').textContent,/5\.0 \/ 5/);
    $('#cancel').click();
    assert.equal($('#action-popover').hidden,true);
    assert.match($('#move-state').textContent,/5\.0 \/ 5/);
  }finally{dom.window.close();}
});

test('blocked destinations explain the failure and cannot be confirmed',()=>{
  const {dom,$,clickMap}=setup();
  try{
    $('[data-id="move"]').click();
    clickMap(8.5,4);clickMap(8.5,4);
    assert.equal($('#action-popover').hidden,false);
    assert.equal($('#confirm').disabled,true);
    assert.match($('#popover-detail').textContent,/bị chặn/);
    $('#confirm').click();
    assert.match($('#move-state').textContent,/5\.0 \/ 5/);
  }finally{dom.window.close();}
});

test('skills identify action costs by shape and accessible name',()=>{
  const {dom,$}=setup();
  try{
    for(const id of ['attack','fire','meteor']){
      const icon=$(`[data-id="${id}"] .skill-resource .action-circle`);
      assert.equal(icon.getAttribute('aria-label'),'Action');
      assert.doesNotMatch($(`[data-id="${id}"] small`).textContent,/Action|Bonus/);
    }
    for(const id of ['shield','potion']){
      const icon=$(`[data-id="${id}"] .skill-resource .bonus-diamond`);
      assert.equal(icon.getAttribute('aria-label'),'Bonus Action');
      assert.doesNotMatch($(`[data-id="${id}"] small`).textContent,/Action|Bonus/);
    }
    assert.equal($('[data-id="move"] .resource-icon'),null);
  }finally{dom.window.close();}
});
