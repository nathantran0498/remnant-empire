import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
import {setup} from './helpers.mjs';
const {P,Art:A,R}=model();
test('old saves default male, female survives normalization/class changes and both genders keep the same class stats',()=>{
 const base={version:10,inventoryVersion:1,name:'Astra',classId:'Fighter',level:11,xp:17,relz:10000,ranks:{}};
 for(const [gender,expected]of [[undefined,'male'],['female','female'],['male','male'],['unknown','male']]){const p=P.normalizeProgress({...base,gender});assert.equal(p.gender,expected);assert.equal(P.normalizeProgress(plain(p)).gender,expected);assert.deepEqual(plain(P.characterStats(p)),plain(P.characterStats({...p,gender:expected==='female'?'male':'female'})));assert.ok(P.changeClass(p,'Wizard'));assert.equal(p.gender,expected);}
});
test('all twelve portrait cells and female front/rear poses resolve without replacing companion/NPC sprites',()=>{
 const indices=new Set();for(const classId of Object.keys(R.CLASSES))for(const gender of ['male','female']){const html=A.portraitHTML({classId,gender});assert.match(html,/data-portrait-index="\d+"/);indices.add(Number(html.match(/data-portrait-index="(\d+)"/)[1]));for(const rear of [false,true]){const def=A.identity({classId,gender,fxRear:rear});assert.equal(def.sheet,gender==='female'?(rear?'femalerear':'female'):(rear?'rear':'heroes'));assert.equal(def.frames,4);assert.ok(def.index+3<A.ATLAS[def.sheet].rects.length);}}
 assert.equal(indices.size,12);assert.equal(A.identity({companionId:'samaira',classId:'Samaira'}).sheet,'samaira');assert.equal(A.identity({id:'cedric',kind:'npc'}).sheet,'npcs');
});
for(const standalone of [false,true])test(`gender buttons replace all6 class portraits and preserve chosen class; female creation saves and renders in combat (${standalone?'offline':'module'})`,()=>{
 const h=setup({create:false,battle:false,standalone}),actors=[],C=h.window.RemnantCombat,make=C.makeActor;C.makeActor=(...args)=>{const a=make(...args);actors.push(a);return a;};let saved;
 try{const gender=h.$('#gender-choice'),grid=h.$('#class-grid');assert.ok(gender.compareDocumentPosition(grid)&h.window.Node.DOCUMENT_POSITION_FOLLOWING);for(const sex of ['female','male','female']){h.$(`[data-gender="${sex}"]`).click();assert.equal(h.$(`[data-gender="${sex}"]`).getAttribute('aria-pressed'),'true');assert.equal(h.window.document.querySelectorAll('#class-grid [data-portrait-gender="'+sex+'"]').length,6);for(const cls of Object.keys(h.rules.CLASSES)){h.$(`[data-class="${cls}"]`).click();assert.equal(h.$('#class-preview [data-portrait-gender]').dataset.portraitGender,sex);assert.equal(h.$('#class-preview [data-actor-id]').dataset.actorId,cls);}}
  h.submit('Rogue',1,'Nữ Lữ Hành');saved=JSON.parse(h.window.localStorage.getItem('remnant-character-v4'));assert.equal(saved.gender,'female');assert.equal(saved.classId,'Rogue');const hero=actors.findLast(a=>a.id==='hero');assert.equal(hero.gender,'female');assert.equal(h.window.RemnantActors.identity(hero).sheet,'female');assert.equal(h.window.RemnantActors.identity({...hero,fxRear:true}).sheet,'femalerear');h.window.RemnantGame.navigate('character');assert.ok(h.$('#doll-class-icon [data-actor-sheet="female"]'));assert.ok(h.$('#nav-avatar [data-portrait-gender="female"]'));h.$('#character-menu').click();assert.equal(h.$('[data-gender="female"]').getAttribute('aria-pressed'),'true');
 }finally{h.dom.window.close();}
 const again=setup({create:false,battle:false,saved});try{again.$('#continue-character').click();assert.equal(JSON.parse(again.window.localStorage.getItem('remnant-character-v4')).gender,'female');assert.equal(again.$('#portrait-icon [data-portrait-gender]').dataset.portraitGender,'female');}finally{again.dom.window.close();}
});
