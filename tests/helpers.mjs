import {readFileSync} from 'node:fs';
import {runInContext} from 'node:vm';
import {JSDOM} from 'jsdom';
import assert from 'node:assert/strict';
export function setup({online=false,classId='Fighter',level=1,name='Astra',create=true,saved=null,battle=true,learned=[],standalone=false,demoGear=false,testSaved=null,lastPlayed=null,playOpening=false,battleContext=null}={}){
  const html=readFileSync(new URL('../dist/ROTE.html',import.meta.url),'utf8');
  const dom=new JSDOM(html,{runScripts:'outside-only',url:'https://game.example/'}),{window}=dom;
  Object.defineProperty(window,'visualViewport',{value:new window.EventTarget(),configurable:true});
  const $=selector=>window.document.querySelector(selector),bounds={left:100,top:100,width:900,height:360};
  // JSDOM does not fetch the packaged stylesheet; load the same CSS as the browser.
  const stylesheet=window.document.querySelector('link[rel="stylesheet"]').getAttribute('href').split('?')[0];
  const style=window.document.createElement('style');style.textContent=readFileSync(new URL('../dist/'+stylesheet,import.meta.url),'utf8');window.document.head.append(style);
  window.HTMLCanvasElement.prototype.getContext=function(){if(this.id==='battle'&&battleContext)return battleContext;return new Proxy({createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})},{get:(target,key)=>key in target?target[key]:()=>{}});};
  $('#battle').getBoundingClientRect=()=>bounds;$('#field').getBoundingClientRect=()=>bounds;
  window.HTMLDialogElement.prototype.showModal=function(){this.open=true;};window.HTMLDialogElement.prototype.close=function(){this.open=false;this.dispatchEvent(new window.Event('close'));};
  let now=0;Object.defineProperty(window.performance,'now',{value:()=>now});
  const frameCallbacks=new Set();window.requestAnimationFrame=callback=>callback.name==='frame'?(frameCallbacks.add(callback),0):setImmediate(()=>{if(!window.document)return;now+=10000;callback(now);});
  const schedule=window.setTimeout.bind(window);window.setTimeout=(callback,ms)=>schedule(callback,Math.min(ms,2));
  window.Math.random=()=>.5;
  if(saved||demoGear)window.localStorage.setItem('remnant-character-v4',JSON.stringify(saved||{version:10,name,classId,level,xp:0,ranks:{},equipment:{}}));
  if(testSaved)window.localStorage.setItem('remnant-test-characters-v1',JSON.stringify(testSaved));
  if(lastPlayed)window.localStorage.setItem('remnant-last-played-v1',JSON.stringify(lastPlayed));
  const sources=standalone?[...window.document.querySelectorAll('script')].map(script=>script.getAttribute('src')?readFileSync(new URL('../dist/'+script.getAttribute('src').split('?')[0],import.meta.url),'utf8'):script.textContent):['effects.js','classes.js','skills.js','gear-data.js','progression.js','economy.js','combat.js','npc-skills.js','companion-gear.js','companions.js','psychic.js','mind.js','bruno.js','carlia.js','tide.js','robin.js','samaira.js','sativa.js','wrathnar.js','zagreus.js','martial.js','caster.js','ui.js','menus.js','world-data.js','veyrath-data.js','factory-data.js','factory-depths-data.js','factory-control-data.js','west-data.js','taxorr-motion.js','bolspock-motion.js','frontier-motion.js','mawles-motion.js','cave-motion.js','vale-motion.js','veyrath-motion.js','factory-motion.js','factory-depths-motion.js','factory-control-motion.js','tomb-motion.js','forest-motion.js','class-motion.js','fighter-male-motion.js','fighter-female-motion.js','fighter-motion.js','paladin-male-motion.js','paladin-female-motion.js','paladin-motion.js','rogue-male-motion.js','rogue-female-motion.js','rogue-motion.js','ranger-male-motion.js','ranger-female-motion.js','ranger-motion.js','warlock-male-motion.js','warlock-female-motion.js','warlock-motion.js','wizard-male-motion.js','wizard-female-motion.js','wizard-motion.js','actors.js','world-art.js','veyrath-art.js','factory-art.js','arenas.js','quests.js','veyrath-quests.js','factory-quests.js','late-side-quests.js','exploration.js','vfx.js','ranked.js','testing.js','cloud.js','game.js'].map(file=>readFileSync(new URL(`../dist/${file}`,import.meta.url),'utf8'));
  if(online)window.fetch=async()=>{throw Error('Unexpected network request');};
  for(const source of sources)runInContext(source,dom.getInternalVMContext());
  if(demoGear&&!saved){
    const P=window.RemnantProgression,catalog=P.standardItems(),magic=['Warlock','Wizard'].includes(classId);
    const templates=new Set(P.SLOTS.map(slot=>catalog.filter(i=>i.rarity==='Common'&&i.slot===slot.id&&i.classes.includes(classId)).sort((a,b)=>a.requiredLevel-b.requiredLevel||Number(Object.hasOwn(b.primary,magic?'innerPower':'strength'))-Number(Object.hasOwn(a.primary,magic?'innerPower':'strength')))[0].templateId));
    window.localStorage.setItem('remnant-character-v4',JSON.stringify({version:10,name,classId,level,xp:0,ranks:{},inventoryVersion:1,equipment:{},gearCounts:Object.fromEntries(catalog.filter(i=>templates.has(i.templateId)).map(i=>[i.id,1]))}));
  }

  function finishOpening(){if(playOpening||$('#opening-scene')?.hidden!==false)return;for(let i=0;i<5&&!$('#opening-scene').hidden;i++)$('#opening-next').click();window.RemnantGame.navigate('character');}
  $('#continue-character').addEventListener('click',finishOpening);$('#replace-saved-game').addEventListener('click',finishOpening);
  function submit(id=classId,lv=level,characterName=name){
    // High-level combat fixtures load a saved character; normal creation is always Lv1.
    if(lv>1){window.localStorage.setItem('remnant-character-v4',JSON.stringify({version:10,name:characterName,classId:id,level:lv,xp:0,ranks:{},inventoryVersion:1,gearCounts:{},loadout:[null,null,null,null]}));$('#game-home-button').click();$('#continue-character').click();return;}
    if(!$('#game-home').hidden)$('#new-character').click();
    $(`[data-class="${id}"]`).click();$('#character-name').value=characterName;$('#character-form').dispatchEvent(new window.Event('submit',{bubbles:true,cancelable:true}));finishOpening();
  }
  function learnNode(id,rank=1){
    $('[data-view="skills"]').click();
    let progress=JSON.parse(window.localStorage.getItem('remnant-character-v4'));
    const node=window.RemnantProgression.nodesFor(progress.classId).find(n=>n.id===id);assert.ok(node,`Unknown skill ${id}`);
    for(const [required,n] of node.prereqs)learnNode(required,n);
    while(window.RemnantProgression.rankOf(progress,id)<rank){const plus=$(`[data-talent="${id}"] [data-learn]`);assert.equal(plus.disabled,false,plus.dataset.unavailableReason);plus.click();progress=JSON.parse(window.localStorage.getItem('remnant-character-v4'));}
  }
  function assign(id,slot=0){$('[data-view="skills"]').click();$(`[data-talent="${id}"]`).click();$(`[data-assign="${id}"][data-slot="${slot}"]`).click();}
  if(create){if(demoGear){$('#game-home-button').click();$('#continue-character').click();}else submit();if(battle&&!learned.length)learnNode(window.RemnantRules.CLASSES[classId].skills[0].id);for(const id of learned)learnNode(id);if(battle)dom.window.RemnantGame.navigate('battle');}
  const clickMap=(x,y)=>$('#battle').dispatchEvent(new window.MouseEvent('click',{bubbles:true,clientX:250+x*30,clientY:136+y*24}));
  const pointOf=id=>{const node=$(`[data-unit="${id}"]`);return {x:(parseFloat(node.style.left)-150)/30,y:(parseFloat(node.style.top)-41)/24};};
  const ready=()=>{if($('#battle-view').hidden)dom.window.RemnantGame.navigate('battle');return until(()=>!$('#end-turn').disabled||!$('#result').hidden);};
  async function act(id,target){await ready();const skill=$(`[data-id="${id}"]`);assert.ok(skill,`Missing skill ${id}`);assert.equal(skill.disabled,false,`${id} unavailable: ${skill.dataset.tooltipNote||skill.dataset.tooltip}`);skill.click();if(typeof target==='string'){const unit=$(`[data-unit="${target}"]`);unit.click();if($('#action-popover').hidden)unit.click();}else if(target){clickMap(target.x,target.y);if($('#action-popover').hidden)clickMap(target.x,target.y);}assert.equal($('#confirm').hidden,false);assert.equal($('#confirm').disabled,false,$('#popover-detail').textContent);$('#confirm').click();await until(()=>!$('#end-turn').disabled||!$('#result').hidden);}
  return {dom,window,$,renderFrame:time=>[...frameCallbacks].forEach(callback=>callback(time??now)),finishOpening,clickMap,pointOf,submit,act,ready,learnNode,assign,rules:window.RemnantRules,progression:window.RemnantProgression};
}
export async function until(predicate){for(let index=0;index<500;index++){if(predicate())return;await new Promise(resolve=>setTimeout(resolve,5));}assert.fail('Interface did not finish the requested action.');}

// Programmatic location picker retained for old map fixtures; players travel through portals.
export function openLocations(h){h.window.RemnantGame.navigate('exploration');if(!h.$('#exploration-view').hidden)h.window.RemnantGame.exploration.showLocations();}
