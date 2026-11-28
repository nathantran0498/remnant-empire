import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
import {setup} from './helpers.mjs';

const saved=h=>JSON.parse(h.window.localStorage.getItem('remnant-character-v4'));
const alphabetical=['anastasia','bruno','carlia','cynthia','fleurdelys','robin','samaira','sativa','wrathnar','zagreus'];
function lastQuest(status='active'){
 const {J}=model(),entries={};
 for(const id of J.CHAIN){
  const completed=id!=='duty-arm'||status==='completed';
  entries[id]={status:completed?'completed':status,completed:Number(completed),count:completed?J.DEFINITIONS[id].required:0,progress:{wolf:3,bandit:3}};
 }
 return {version:10,inventoryVersion:1,name:'Astra',classId:'Fighter',level:5,ranks:{},
  opening:{completed:true,index:4},quests:{entries},
  world:{zoneId:'solgaard',positions:{solgaard:{x:45.2,y:26.8}}}
 };
}
const order=h=>[...h.window.document.querySelectorAll('[data-companion-card]')].map(el=>el.dataset.companionCard);

test('new characters show the full locked roster and unavailable unlock buttons',()=>{
 const h=setup({battle:false});
 try{
  h.window.RemnantGame.navigate('companions');
  assert.deepEqual(order(h),alphabetical);
  assert.equal(h.$('[data-companion-token-count]').textContent,'0');
  for(const id of alphabetical){
   const card=h.$(`[data-companion-card="${id}"]`);
   assert.ok(card.classList.contains('is-locked'));
   assert.equal(card.querySelector('[data-companion-unlock]').disabled,true);
   assert.equal(card.querySelector('[data-party]'),null);
  }
  assert.equal(h.$('#nav-companion-points').hidden,true);
 }finally{h.window.close();}
});

test('token consumption is one per locked companion; old rosters and test server retain unlock state',()=>{
 const {P,CP,Q}=model(),p=P.normalizeProgress(lastQuest('completed'));
 assert.equal(p.companionTokens,1);
 assert.equal(CP.unlock(p,'invalid'),false);
 assert.equal(CP.setParty(p,'zagreus'),false);
 assert.equal(CP.unlock(p,'zagreus'),true);
 assert.equal(CP.unlock(p,'zagreus'),false);
 assert.equal(CP.unlock(p,'robin'),false);
 assert.equal(p.companionTokens,0);
 assert.equal(p.companions.activeId,null);
 assert.equal(CP.setParty(p,'zagreus'),true);
 const restored=P.normalizeProgress(plain(p));
 assert.equal(restored.companionTokens,0);
 assert.equal(restored.companions.roster.zagreus.unlocked,true);
 assert.equal(restored.companions.roster.robin.unlocked,false);
 assert.equal(restored.companions.activeId,'zagreus');
 assert.equal(Q.sell(restored,'token:companion-sigil'),false);

 const legacy=P.normalizeProgress({...lastQuest('completed'),companions:{version:1,activeId:'samaira',roster:{samaira:{unlocked:true,level:3,xp:10},robin:{unlocked:false}}}});
 assert.equal(legacy.companionTokens,1);
 assert.equal(legacy.companions.roster.samaira.xp,10);
 assert.equal(legacy.companions.activeId,'samaira');
 assert.equal(legacy.companions.roster.robin.unlocked,false);
 assert.equal(CP.unlock(legacy,'samaira'),false);
 assert.equal(legacy.companionTokens,1);
 assert.ok(Object.values(P.normalizeProgress({classId:'Fighter',testServer:true}).companions.roster).every(s=>s.unlocked&&s.level===65));
});

for(const standalone of [false,true])test(`Arch awards a single sigil and the chosen companion moves ahead of locked cards (${standalone?'offline':'modules'})`,()=>{
 const h=setup({create:false,battle:false,standalone,saved:lastQuest()});
 try{
  h.$('#continue-character').click();
  const game=h.window.RemnantGame;
  game.navigate('exploration');
  game.exploration.interact('arch');
  for(let i=0;i<40&&h.$('#world-modal').hidden;i++)game.exploration.step(.5);
  h.$('[data-npc-quest="duty-arm"]').click();
  const reward=h.$('.quest-reward[aria-label="Lệnh Bài Hiệu Triệu"]');
  assert.ok(reward.querySelector('[data-item-art="consumable:companion-sigil"]'));
  assert.match(reward.dataset.tooltipHtml,/Phần thưởng: 1 Lệnh Bài Hiệu Triệu/);
  const claim=h.$('#quest-claim');
  claim.click();
  claim.click();
  assert.equal(saved(h).companionTokens,1);
  h.$('#close-quest-dialog').click();
  game.navigate('inventory');
  const token=h.$('[data-bag-item="token:companion-sigil"]');
  assert.equal(token.querySelector('.bag-quantity').textContent,'1');
  token.querySelector('[data-open-companions]').click();
  assert.equal(h.$('[data-companion-token-count]').textContent,'1');
  h.$('[data-companion-unlock="zagreus"]').click();
  const restored=saved(h);
  assert.equal(restored.companionTokens,0);
  assert.equal(restored.companions.roster.zagreus.unlocked,true);
  assert.equal(restored.companions.activeId,null);
  assert.deepEqual(order(h),['zagreus',...alphabetical.slice(0,-1)]);
  assert.equal(h.$('[data-companion-card="zagreus"]').classList.contains('is-locked'),false);
  assert.equal(h.$('[data-party="zagreus"]').disabled,false);
  h.$('[data-party="zagreus"]').click();
  assert.equal(saved(h).companions.activeId,'zagreus');
  game.navigate('inventory');
  assert.equal(h.$('[data-bag-item="token:companion-sigil"]'),null);
 }finally{h.window.close();}
});

test('both the unlocked and locked groups are alphabetical',()=>{
 const h=setup({create:false,battle:false,saved:{...lastQuest(),companions:{version:2,roster:{samaira:{unlocked:true},bruno:{unlocked:true},wrathnar:{unlocked:true}}}}});
 try{
  h.$('#continue-character').click();
  h.window.RemnantGame.navigate('companions');
  assert.deepEqual(order(h),['bruno','samaira','wrathnar','anastasia','carlia','cynthia','fleurdelys','robin','sativa','zagreus']);
 }finally{h.window.close();}
});
