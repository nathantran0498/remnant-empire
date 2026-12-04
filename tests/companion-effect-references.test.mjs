import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {model} from './model.mjs';
import {setup} from './helpers.mjs';
const expected={
 'anastasia-burden':['mindBurden','mindFatigue'],
 'anastasia-insight':['threat','mindVeil','shield'],
 'anastasia-chaos':['madness'],
 'anastasia-speech':['silence'],
 'anastasia-dread':['threat'],
 'anastasia-memory':['mindSkillLock','stolenMemory'],
 'anastasia-surrogate':['nightmareVessel','nightmareLink','shield'],
 'bruno-siphon':[],
 'bruno-pressure':['brunoIntimidate'],
 'bruno-taunt':['brunoTaunt','brunoVictory'],
 'bruno-feint':['brunoBlur','brunoIntimidate'],
 'bruno-opening':['brunoOpening'],
 'bruno-shatter':['brunoShatter','shield'],
 'bruno-riposte':['brunoRiposte','brunoPierce'],
 'carlia-resonance':['carliaResonance','slow'],
 'carlia-harmony':['carliaHarmony'],
 'carlia-delay':['carliaDelay'],
 'carlia-tuning':['carliaTuning','shield'],
 'carlia-guidance':['carliaGuidance'],
 'carlia-duet':['carliaDuet'],
 'carlia-coda':['carliaCoda','shield']
};
const saved=()=>({version:10,inventoryVersion:1,name:'Reference QA',classId:'Fighter',level:105,opening:{completed:true},companions:{version:2,activeId:'anastasia',roster:Object.fromEntries(['anastasia','bruno','carlia'].map(id=>[id,{unlocked:true,level:65,xpVersion:2,ranks:Object.fromEntries(Object.keys(expected).filter(k=>k.startsWith(id+'-')).map(k=>[k,3])),loadout:Object.keys(expected).filter(k=>k.startsWith(id+'-')&&!['insight','dread','pressure','opening','harmony'].some(p=>k.endsWith('-'+p))).slice(0,4)}]))}});
function references(root,types,E,label){
 const links=[...root.querySelectorAll('.effect-reference')];
 for(const type of types){const name=E.resolve(type).name;assert.ok(links.some(e=>e.textContent===name),`${label}: missing ${name}`);}
 for(const e of links){assert.equal(e.querySelector('.effect-reference'),null,label+': nested reference');assert.equal(e.tabIndex,0);assert.equal(e.getAttribute('role'),'button');assert.equal(e.dataset.definitionTitle,e.textContent);assert.ok(e.dataset.definition?.length>10,label+': empty definition');assert.doesNotMatch(e.dataset.definition,/undefined|NaN/);}
 // Every mention of these named effects must use the shared reference, even repeated mentions.
 const text=[...root.childNodes].map(n=>n.cloneNode(true)),plain=JSDOM.fragment('');for(const n of text)plain.append(n);plain.querySelectorAll('.effect-reference').forEach(n=>n.remove());
 for(const type of types)assert.ok(!plain.textContent.includes(E.resolve(type).name),`${label}: bare ${E.resolve(type).name}`);
}
test('all 21 new skills render every named effect as an accessible definition reference at all seven ranks',()=>{
 const {R,P,CP,E}=model(),p=P.normalizeProgress(saved());
 for(const [id,types]of Object.entries(expected))for(let rank=1;rank<=7;rank++){
  const skill=CP.ability(p,id,rank),html=R.skillBodyHTML(skill,CP.stats(p,skill.ownerId));
  assert.doesNotMatch(html,/undefined|NaN|&lt;span/,id);references(JSDOM.fragment(html),types,E,id+' B'+rank);
 }
});
test('copied skill names remain escaped while their status references stay interactive',()=>{
 const {R,M}=model(),hostile='<img src=x onerror=alert(1)> & "test"',html=M.body({memoryCopy:true,copiedFromName:hostile},R.statsFor('Wizard',65)),fragment=JSDOM.fragment(html);
 assert.equal(fragment.querySelector('img'),null);assert.ok(fragment.textContent.includes(hostile));assert.equal(fragment.querySelector('.effect-reference').textContent,'Ký Ức Đánh Cắp');
});
for(const standalone of [false,true])for(const companion of ['anastasia','bruno','carlia'])test(`effect help works in ${companion} tree current/next rank and equipped tooltip (${standalone?'bundle':'modules'})`,()=>{
 const h=setup({create:false,battle:false,standalone,saved:saved()});try{
  const {RemnantGame:G,RemnantEffects:E}=h.window;h.$('#continue-character').click();G.navigate('companions');h.$(`.companion-open[data-companion="${companion}"]`).click();
  for(const [id,types]of Object.entries(expected).filter(([id])=>id.startsWith(companion+'-'))){
   h.$(`[data-companion-skill="${id}"]`).click();const detail=h.$('#companion-skill-detail');for(const section of detail.querySelectorAll('.companion-current-rank,.companion-next-rank'))references(section,types,E,id);
   for(const ref of detail.querySelectorAll('.effect-reference')){
    ref.dispatchEvent(new h.window.MouseEvent('mouseover',{bubbles:true}));assert.equal(h.$('#definition-bubble').hidden,false);assert.equal(h.$('#definition-bubble strong').textContent,ref.textContent);assert.equal(h.$('#definition-bubble p').textContent,ref.dataset.definition);
    ref.focus();assert.equal(h.$('#definition-bubble').hidden,false);
   }
  }
  for(const slot of h.window.document.querySelectorAll('[data-companion-slot][data-tooltip-html]')){const id=h.window.RemnantCompanions.state(JSON.parse(h.window.localStorage.getItem('remnant-character-v4')),companion).loadout[Number(slot.dataset.companionSlot)];references(JSDOM.fragment(slot.dataset.tooltipHtml),expected[id],E,id+' tooltip');}
 }finally{h.window.close();}
});
