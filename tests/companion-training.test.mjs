import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
import {setup,until} from './helpers.mjs';

const quest='anderson-companion-training';
const read=h=>JSON.parse(h.window.localStorage.getItem('remnant-character-v4'));
function profile(level=10,companion={level:1,xp:0},xp=0){
 return {
  version:10,inventoryVersion:1,name:'Astra',classId:'Wizard',level,xp,relz:3000,ranks:{},
  opening:{completed:true,index:4},
  world:{zoneId:'solgaard',positions:{solgaard:{x:6.1,y:17.3}}},
  companions:{activeId:'samaira',roster:{samaira:{...companion,xpVersion:2}}}
 };
}
function talk(h){
 const game=h.window.RemnantGame,world=game.exploration;
 game.navigate('exploration');
 world.interact('anderson');
 for(let i=0;i<40&&h.$('#world-modal').hidden;i++)world.step(.5);
 assert.equal(h.$('#world-modal').hidden,false);
}

test('training offers begin at Lv10 and charge exactly their price for XP on the chosen companion',()=>{
 const {P,CP,J}=model(),low=P.normalizeProgress(profile(9));
 assert.equal(J.state(low,quest).status,'locked');
 assert.equal(J.accept(low,quest,'anderson'),false);
 assert.match(CP.trainingOffer(low,'samaira',100).reason,/cấp 10/);
 assert.equal(CP.train(low,'samaira',100),null);
 assert.equal(low.relz,3000);

 for(const [xp,cost] of [[100,200],[275,500],[575,1000]]){
  const p=P.normalizeProgress(profile());
  assert.equal(J.marker(p,'anderson').type,'side');
  assert.deepEqual(plain(CP.trainingOffer(p,'robin',xp)),{xp,cost,granted:xp,reason:''});
  assert.equal(CP.train(p,'robin',xp).xp,xp);
  assert.equal(p.relz,3000-cost);
  assert.equal(CP.state(p,'samaira').xp,0);
  assert.equal(p.xp,0);
  p.relz=cost-1;
  const before=plain(p);
  assert.equal(CP.train(p,'robin',xp),null);
  assert.deepEqual(plain(p),before);
 }
});

test('one cap protects combat, training, scrolls and legacy progress',()=>{
 const {P,CP,R}=model(),threshold=CP.xpRequired(10);
 const p=P.normalizeProgress(profile(10,{level:9,xp:CP.xpRequired(9)-7}));
 assert.equal(CP.grantXP(p,'samaira',100000).xp,7+threshold-1);
 assert.equal(CP.state(p).level,10);
 assert.equal(CP.state(p).xp,threshold-1);
 assert.deepEqual(plain(CP.grantXP(p,'samaira',100)),{xp:0,levels:0});
 assert.equal(CP.train(p,'samaira',575),null);
 assert.equal(p.relz,3000);
 p.knowledgeScrolls['knowledge-scroll-1']=1;
 assert.equal(CP.useScroll(p,'samaira','knowledge-scroll-1'),null);
 assert.equal(p.knowledgeScrolls['knowledge-scroll-1'],1);

 const partial=P.normalizeProgress(profile(10,{level:10,xp:threshold-4}));
 partial.knowledgeScrolls['knowledge-scroll-1']=1;
 assert.deepEqual(plain(CP.useScroll(partial,'samaira','knowledge-scroll-1')),{xp:3,levels:0});
 assert.equal(CP.state(partial).xp,threshold-1);

 const legacy=P.normalizeProgress(profile(10,{level:15,xp:20,ranks:{'samaira-summon':2}}));
 assert.equal(CP.grantXP(legacy,'samaira',200).xp,0);
 assert.equal(CP.state(legacy).level,15);
 assert.equal(CP.state(legacy).ranks['samaira-summon'],2);

 const max=R.MAX_LEVEL,ending=P.normalizeProgress(profile(max,{level:max-1,xp:CP.xpRequired(max-1)-1}));
 assert.deepEqual(plain(CP.grantXP(ending,'samaira',200)),{xp:1,levels:1});
 assert.equal(CP.state(ending).xp,0);
});

for(const standalone of [false,true])test(`Anderson awards the tutorial once and confirms only clipped training offers (${standalone?'offline':'modules'})`,()=>{
 const {R,CP}=model();
 const h=setup({create:false,battle:false,standalone,saved:profile(10,{level:10,xp:CP.xpRequired(10)-26})});
 try{
  h.$('#continue-character').click();
  talk(h);
  h.$(`[data-npc-quest="${quest}"]`).click();
  h.$('#quest-accept').click();
  h.$('#quest-back').click();
  h.$('#open-companion-training').click();
  assert.equal(read(h).quests.entries[quest].status,'ready');
  const select=h.$('[data-training-companion="samaira"]');
  assert.equal(select.getAttribute('aria-pressed'),'true');
  assert.deepEqual([...h.window.document.querySelectorAll('[data-training-package]')].map(node=>node.dataset.trainingPackage),['100','275','575']);
  h.$('#training-back').click();
  h.$(`[data-npc-quest="${quest}"]`).click();
  const rewards=[...h.window.document.querySelectorAll('.quest-reward')];
  assert.equal(rewards.length,3);
  assert.match(rewards[0].dataset.tooltipHtml,/50 XP/);
  assert.match(rewards[1].dataset.tooltipHtml,/50 Relz/);
  assert.match(rewards[2].dataset.tooltipHtml,/3 Cuộn Sách Tri Thức cấp 1/);
  assert.ok(rewards[2].querySelector('[data-item-art="consumable:knowledge-scroll-1"]'));
  const claim=h.$('#quest-claim');
  claim.click();
  assert.equal(h.$('#quest-claim'),null);
  claim.click();
  const completed=read(h);
  assert.equal(completed.quests.entries[quest].status,'completed');
  assert.equal(completed.relz,3050);
  assert.equal(completed.xp,50);
  assert.equal(completed.knowledgeScrolls['knowledge-scroll-1'],3);
  assert.equal(completed.companions.roster.samaira.xp,CP.xpRequired(10)-26);
  h.$('#quest-back').click();
  h.$('#open-companion-training').click();
  h.$('[data-training-package="275"]').click();
  assert.match(h.$('.training-confirm').textContent,/275 XP vượt giới hạn.*25 XP.*500 Relz/s);
  assert.equal(read(h).relz,3050);
  h.$('#training-cancel').click();
  assert.equal(h.$('.training-confirm'),null);
  h.$('[data-training-package="275"]').click();
  h.$('#training-confirm').click();
  assert.equal(read(h).relz,2550);
  assert.equal(read(h).companions.roster.samaira.xp,CP.xpRequired(10)-1);
  assert.match(h.$('.training-notice').textContent,/nhận 25 XP/);
  assert.ok([...h.window.document.querySelectorAll('[data-training-package]')].every(button=>button.disabled));
  h.$('[data-training-companion="robin"]').click();
  h.$('[data-training-package="100"]').click();
  assert.equal(read(h).relz,2350);
  assert.equal(read(h).companions.roster.robin.level,2);
 }finally{h.window.close();}
});

test('Lv9 dialogue lacks both the training quest and service',()=>{
 const h=setup({create:false,battle:false,saved:profile(9)});
 try{
  h.$('#continue-character').click();
  talk(h);
  assert.equal(h.$(`[data-npc-quest="${quest}"]`),null);
  assert.equal(h.$('#open-companion-training'),null);
 }finally{h.window.close();}
});

test('combat grants capped XP silently after applying any player level gained by the same fight',async()=>{
 const {R,CP}=model(),threshold=CP.xpRequired(10);
 for(const playerXP of [0,R.xpRequired(10)-5]){
  const h=setup({create:false,battle:false,saved:profile(10,{level:10,xp:threshold-6},playerXP)});
  try{
   const C=h.window.RemnantCombat,start=C.startTurn;
   h.rules.CLASSES.Wizard.base.agility=10000;
   C.startTurn=(source,ctx)=>{
    start(source,ctx);
    for(const enemy of ctx.actors().filter(unit=>unit.team==='enemy'))C.damage(enemy,10000,{source},ctx);
   };
   h.$('#continue-character').click();
   const game=h.window.RemnantGame,world=game.exploration;
   assert.ok(world.enterZone('irrowa'));
   const group={id:'training-cap-xp',zoneId:'irrowa',name:'Bãi thử',reward:40,members:[{type:'bandit',level:1}]};
   world.zone.encounters.push(group);
   game.launchEncounter(group);
   await until(()=>!h.$('#result').hidden);
   const p=read(h),member=p.companions.roster.samaira,leveled=playerXP!==0;
   assert.equal(p.level,leveled?11:10);
   assert.equal(member.level,p.level);
   assert.equal(member.xp,leveled?34:threshold-1);
   assert.match(h.$('#result-text').textContent,new RegExp('Samaira Raven: \\+'+(leveled?40:5)+' XP'));
   assert.doesNotMatch(h.$('#result-text').textContent,/giới hạn|vượt/i);
  }finally{h.window.close();}
 }
});
