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
    assert.equal($('#confirm').hidden,false);
    assert.equal($('#confirm').disabled,false);
    $('#confirm').click();
    await until(()=>$('#move-state').textContent.includes('3.5')&&!$('#end-turn').disabled);
    assert.match($('#action-state').textContent,/1\/1/);
    $('[data-id="meteor"]').click();
    $('[data-unit="guard"]').click();
    assert.match($('#context-text').textContent,/1 mục tiêu/);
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
