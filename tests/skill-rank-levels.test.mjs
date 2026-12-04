import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
import {setup} from './helpers.mjs';
function prerequisites(P,p,node){for(const [id,rank]of node.prereqs){const parent=P.nodesFor(p.classId).find(n=>n.id===id);prerequisites(P,p,parent);p.ranks[id]=rank;}}
test('every class skill requires unlock level plus rank minus one, including passives and both level boundaries',()=>{
 const {P,R}=model();
 for(const cls of Object.keys(R.CLASSES))for(const n of P.nodesFor(cls))for(let rank=1;rank<=5;rank++){
  const p=P.normalizeProgress({version:10,classId:cls,level:105}),required=n.level+rank-1;prerequisites(P,p,n);p.ranks[n.id]=rank-1;p.level=required-1;
  assert.equal(P.skillRankLevel(n,rank),required);assert.match(P.learnReason(p,n),new RegExp(`Cần cấp nhân vật ${required}\\.`),n.id+' B'+rank);const before=plain(p.ranks);assert.equal(P.learn(p,n.id),false);assert.deepEqual(plain(p.ranks),before);
  p.level=required;assert.equal(P.learnReason(p,n),'',n.id+' B'+rank);assert.equal(P.learn(p,n.id),true);assert.equal(p.ranks[n.id],rank);
 }
});
test('every companion skill uses its own level, with seven skill ranks and five basic ranks',()=>{
 const {CP,P}=model();
 for(const id of Object.keys(CP.CATALOG)){
  const p=P.normalizeProgress({classId:'Fighter',level:105,companions:{version:2,roster:{[id]:{unlocked:true,level:105,xpVersion:CP.XP_VERSION}}}});
  for(const n of CP.nodesFor(id))for(let rank=1;rank<=7;rank++){
   const s=CP.state(p,id),required=n.level+rank-1;s.ranks={[n.id]:rank-1};s.basicRank=1;s.level=required-1;
   assert.equal(CP.skillRankLevel(n.id,rank),required);if(required>1){assert.match(CP.learnReason(p,n.id),new RegExp(`Yêu cầu cấp ${required}\\.`));assert.equal(CP.learn(p,n.id),false);}
   p.companions.roster[id].level=required;assert.equal(CP.learn(p,n.id),true,n.id+' B'+rank);assert.equal(CP.state(p,id).ranks[n.id],rank);
  }
  for(let rank=2;rank<=5;rank++){const s=CP.state(p,id);s.ranks={};s.basicRank=rank-1;s.level=rank-1;assert.match(CP.learnReason(p,'attack',id),new RegExp(`Yêu cầu cấp ${rank}\\.`));assert.equal(CP.learn(p,'attack',id),false);p.companions.roster[id].level=rank;assert.equal(CP.learn(p,'attack',id),true);}
 }
});
test('existing purchased ranks survive save reload and the new rule applies to the next purchase',()=>{
 const {CP,P}=model(),p=P.normalizeProgress({version:10,classId:'Fighter',level:5,ranks:{'fighter-wind':1,'fighter-strength':3},loadout:['fighter-wind'],companions:{version:2,activeId:'samaira',roster:{samaira:{unlocked:true,level:5,xpVersion:CP.XP_VERSION,ranks:{'samaira-rose':3},loadout:['samaira-rose']}}}});
 assert.equal(p.ranks['fighter-strength'],3);assert.equal(CP.state(p).ranks['samaira-rose'],3);assert.equal(p.refundedSkills,undefined);assert.match(P.learnReason(p,P.nodesFor('Fighter').find(n=>n.id==='fighter-strength')),/8/);assert.match(CP.learnReason(p,'samaira-rose'),/8/);
 const restored=P.normalizeProgress(plain(p));assert.deepEqual(plain(restored.ranks),plain(p.ranks));assert.deepEqual(plain(restored.companions),plain(p.companions));
});
for(const standalone of [false,true])for(const companion of [false,true])test(`${companion?'companion':'class'} upgrade UI shows rank levels and blocks early purchases (${standalone?'bundle':'modules'})`,()=>{
 for(const level of [5,6]){
  const raw={version:10,inventoryVersion:1,name:'Rank QA',classId:'Fighter',level,ranks:{'fighter-wind':1,'fighter-strength':1},opening:{completed:true},companions:{version:2,roster:{samaira:{unlocked:true,level,xpVersion:2,ranks:{'samaira-rose':1},loadout:['samaira-rose']}}}},h=setup({create:false,battle:false,standalone,saved:raw});
  try{h.$('#continue-character').click();const G=h.window.RemnantGame;
   if(companion){G.navigate('companions');h.$('.companion-open[data-companion="samaira"]').click();h.$('[data-companion-skill="samaira-rose"]').click();assert.match(h.$('.companion-next-rank summary').textContent,/Bậc tiếp theo · 2 · Lv.6/);const b=h.$('#companion-skill-detail [data-companion-learn="samaira-rose"]');assert.equal(b.disabled,level<6);if(level===6){b.click();assert.equal(JSON.parse(h.window.localStorage.getItem('remnant-character-v4')).companions.roster.samaira.ranks['samaira-rose'],2);assert.match(h.$('#companion-skill-detail').textContent,/Yêu cầu cấp 7/);}}
   else{G.navigate('skills');h.$('[data-talent="fighter-strength"]').click();assert.match(h.$('.skill-next .detail-label').textContent,/BẬC 2 · Lv.6/);const b=h.$('#skill-bubble [data-learn="fighter-strength"]');assert.equal(b.disabled,level<6);if(level===6){b.click();assert.equal(JSON.parse(h.window.localStorage.getItem('remnant-character-v4')).ranks['fighter-strength'],2);assert.match(h.$('#skill-bubble').textContent,/Cần cấp nhân vật 7/);}}
  }finally{h.window.close();}
 }
});
