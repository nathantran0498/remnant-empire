import test from 'node:test';
import assert from 'node:assert/strict';
import {model,harness,plain} from './model.mjs';
import {setup} from './helpers.mjs';
const specs=[['energy',1,15,'manaRestore',6,12],['iron-heal',10,40,'healing',18,36],['iron-energy',10,40,'manaRestore',9,18],['copper-heal',30,90,'healing',27,54],['copper-energy',30,90,'manaRestore',12,24],['greater-heal',50,150,'healing',40,80],['greater-energy',50,150,'manaRestore',19,38]];
test('medicines preserve exact ranges and prices, may be bought early but cannot be equipped or consumed early',()=>{
 const {P,Q}=model();for(const [id,level,price,kind,min,max] of specs.filter(s=>s[1]>1)){const p=P.normalizeProgress({classId:'Wizard',level:level-1,relz:1000,consumables:{heal:3}}),item=Q.ITEMS[id];assert.equal(item.requiredLevel,level);assert.equal(item.price,price);assert.equal(item.type,'bonus');assert.deepEqual(plain(item[kind]),{min,max});assert.ok(Q.buy(p,id));assert.equal(p.relz,1000-price);assert.equal(p.consumables.heal,3);assert.equal(Q.assign(p,0,id),false);p.itemLoadout[0]=id;assert.equal(Q.consume(p,0),false);assert.equal(p.consumables[id],1);assert.match(Q.itemUseReason(p,id),new RegExp('cấp '+level));p.level=level;assert.ok(Q.assign(p,0,id));const saved=P.normalizeProgress(JSON.parse(JSON.stringify(p)));assert.equal(saved.itemLoadout[0],id);assert.ok(Q.consume(saved,0));assert.equal(saved.consumables[id],0);assert.equal(Q.consume(saved,0),false);assert.ok(Q.sell(p,'item:'+id));assert.equal(p.relz,1000-price+Math.floor(price/2));}
});
test('medicine rolls integer energy endpoints and midpoint, respects caps and Disease',()=>{
 const h=harness('Wizard'),{a,C,ctx,Q}=h;a.baseStats.energy=100;a.maxMana=100;for(const [id,, ,kind,min,max]of specs){const skill=Q.ability({itemLoadout:[id]},0);for(const [random,expected]of [[0,min],[.5,min+Math.floor((max-min+1)/2)],[.999999,max]]){ctx.random=()=>random;a.hp=1;a.mana=0;a.maxhp=1000;C.utility(a,skill,a,ctx);assert.equal(kind==='healing'?a.hp-1:a.mana,expected,id);}a.hp=999;a.mana=99.9;C.utility(a,skill,a,ctx);assert.equal(kind==='healing'?a.hp:a.mana,kind==='healing'?1000:100,id);if(kind==='healing'){a.hp=1;a.statuses.disease={};C.utility(a,skill,a,ctx);assert.equal(a.hp,1);delete a.statuses.disease;}}
});
for(const standalone of [false,true])test(`new medicines show themed shop/bag details and use one Bonus Action with whole-number recovery (${standalone?'offline':'module'})`,async()=>{
 const h=setup({create:false,battle:false,standalone,saved:{version:10,inventoryVersion:1,name:'Thuốc',classId:'Wizard',level:30,opening:{completed:true,index:4},consumables:{'iron-energy':2,'copper-energy':2},itemLoadout:['iron-energy','copper-energy',null,null]}});try{const actors=[],make=h.window.RemnantCombat.makeActor;h.window.RemnantCombat.makeActor=(...args)=>{const actor=make(...args);actors.push(actor);return actor;};h.rules.CLASSES.Wizard.base.agility=10000;h.$('#continue-character').click();h.window.RemnantGame.navigate('battle');await h.ready();const hero=actors.findLast(a=>a.id==='hero');hero.mana=0;h.window.RemnantGame.navigate('battle');h.$('[data-id="item-0"]').click();assert.match(h.$('#popover-detail').textContent,/9–18 Năng lượng/);h.$('#cancel').click();assert.equal(JSON.parse(h.window.localStorage.getItem('remnant-character-v4')).consumables['iron-energy'],2);await h.act('item-0');assert.equal(hero.mana,14);assert.match(h.$('#hero-mp').textContent,/^14 \/ /);assert.match(h.$('#bonus-state').textContent,/0\/1/);assert.equal(h.$('[data-id="item-1"]').disabled,true);h.window.RemnantGame.navigate('inventory');const button=h.$('[data-equip-consumable="copper-energy"]');assert.ok(button&&!button.disabled);assert.match(h.$('[data-bag-item="item:copper-energy"] .bag-avatar').dataset.tooltipHtml,/12–24 Năng lượng.*Tiêu hao/);}finally{h.dom.window.close();}
});

for(const standalone of [false,true])test(`Lv50 medicines sell at Harrington and Tommo and restore the chosen resource in combat (${standalone?'offline':'web'})`,async()=>{
 const h=setup({create:false,battle:false,standalone,saved:{version:10,inventoryVersion:1,name:'Đại dược',classId:'Wizard',level:50,relz:1000,
  opening:{completed:true,index:4},world:{zoneId:'solgaard'},consumables:{'greater-heal':1,'greater-energy':1},itemLoadout:['greater-heal','greater-energy',null,null]}});
 try{
  const save=()=>JSON.parse(h.window.localStorage.getItem('remnant-character-v4'));
  const game=h.window.RemnantGame,w=game.exploration,actors=[],C=h.window.RemnantCombat,make=C.makeActor;
  C.makeActor=(...args)=>{const a=make(...args);actors.push(a);return a;};
  h.rules.CLASSES.Wizard.base.agility=10000;
  h.$('#continue-character').click();
  for(const [zoneId,npcId] of [['solgaard','harrington'],['arragona','tommo']]){
   if(w.currentZone!==zoneId)w.enterZone(zoneId);
   w.interact(npcId);
   for(let i=0;i<100&&h.$('#world-modal').hidden;i++)w.step(5);
   h.$('[data-harrington="buy"]').click();
   for(const id of ['greater-heal','greater-energy']){
    const button=h.$(`[data-trade="${id}"]`);
    assert.ok(button);
    const before=save();
    button.click();
    assert.equal(save().relz,before.relz-150);
    assert.equal(save().consumables[id],before.consumables[id]+1);
   }
   h.$('#shop-exit').click();
  }
  game.navigate('inventory');
  const avatar=h.$('[data-bag-item="item:greater-heal"] .bag-avatar');
  assert.ok(avatar.querySelector('[data-item-art="consumable:greater-heal"]'));
  assert.match(avatar.dataset.tooltipHtml,/Lv.50.*40–80 Máu/);
  game.navigate('battle');await h.ready();
  const hero=actors.findLast(a=>a.id==='hero');
  hero.mana=0;
  game.navigate('battle');
  await h.act('item-1');
  assert.equal(hero.mana,29);
  assert.match(h.$('#bonus-state').textContent,/0\/1/);
  assert.equal(save().consumables['greater-energy'],2);
 }finally{h.window.close();}
});
