import test from 'node:test';
import assert from 'node:assert/strict';
import {model} from './model.mjs';
import {setup} from './helpers.mjs';
function fixture(){const {CP}=model(),roster=Object.fromEntries(Object.keys(CP.CATALOG).map(id=>[id,{unlocked:false,level:1,ranks:{}}]));roster.samaira={unlocked:true,level:1,xp:90,ranks:{}};roster.sativa={unlocked:true,level:1,ranks:{'sativa-poison':1}};return {version:10,inventoryVersion:1,name:'Astra',classId:'Fighter',level:2,ranks:{},opening:{completed:true,index:4},knowledgeScrolls:{'knowledge-scroll-1':1},companions:{roster,activeId:null}};}
for(const standalone of [false,true])test(`companion reminders exclude locked/spent points, clear after learning and return after leveling (${standalone?'offline':'module'})`,()=>{
 const h=setup({create:false,battle:false,standalone,saved:fixture()});try{
  h.$('#continue-character').click();const badge=()=>h.$('#nav-companion-points');assert.equal(badge().textContent,'1');assert.equal(badge().hidden,false);assert.ok(h.$('.nav-pages [data-view="companions"] #nav-companion-points'));
  h.window.RemnantGame.navigate('companions');const card=id=>h.$(`[data-companion-card="${id}"]`),mark=id=>h.$(`[data-companion-points="${id}"]`);
  assert.ok(card('samaira').classList.contains('has-skill-points'));assert.match(mark('samaira').textContent,/1 điểm/);assert.equal(mark('sativa'),null);assert.equal(mark('anastasia'),null);
  h.$('[data-companion="samaira"]').click();h.$('[data-companion-learn="samaira-shot"]').click();assert.equal(badge().hidden,true);assert.equal(badge().textContent,'0');
  h.$('[data-companion-back]').click();assert.equal(mark('samaira'),null);assert.equal(card('samaira').classList.contains('has-skill-points'),false);
  h.$('[data-companion="samaira"]').click();h.$('[data-companion-scroll="knowledge-scroll-1"]').click();assert.equal(badge().hidden,false);assert.equal(badge().textContent,'1');h.$('[data-companion-back]').click();assert.match(mark('samaira').textContent,/1 điểm/);assert.ok(card('samaira').classList.contains('has-skill-points'));
 }finally{h.dom.window.close();}
});
