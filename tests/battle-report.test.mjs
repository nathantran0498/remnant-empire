import test from 'node:test';
import assert from 'node:assert/strict';
import {setup,until} from './helpers.mjs';

const saved={
  version:10,inventoryVersion:1,name:'Astra',classId:'Fighter',level:30,
  ranks:{},opening:{completed:true,index:4},world:{zoneId:'irrowa'},
  companions:{activeId:'carlia'}
};

test('all encounter previews show the same portrait, stats and skill details',()=>{
  const h=setup({create:false,battle:false,saved});
  try {
    h.$('#continue-character').click();
    h.window.RemnantGame.navigate('exploration');
    const world=h.window.RemnantGame.exploration;
    for(const [zoneId,type] of [['irrowa','wolf'],['taxorr','krokk'],['bolspock','bird'],['frontier','leopard'],['mawles','silverlion']]){
      assert.equal(world.enterZone(zoneId),true);
      const group={
        ...world.position,id:'preview-'+zoneId,name:'Bãi quái thử nghiệm',
        members:[{type,level:30}],reward:0
      };
      world.zone.encounters.push(group);
      world.interact(group.id);
      for(let i=0;i<20&&h.$('#world-modal').hidden;i++)world.step(.5);
      const card=h.$('#world-modal .encounter-member-with-skills');
      assert.ok(card,zoneId);
      assert.equal(card.querySelector('.foe-avatar [data-actor-id]').dataset.actorId,type);
      assert.match(card.textContent,/Giáp.*Kháng phép.*Tầm.*Máu/s);
      const skills=card.querySelectorAll('.encounter-skill');
      assert.equal(skills.length,4);
      assert.equal(new Set([...skills].map(tile=>tile.querySelector('.skill-art').dataset.skillArt)).size,4);
      skills[1].focus();
      assert.equal(h.$('#game-tooltip').hidden,false);
      assert.equal(h.$('#game-tooltip-heading').textContent,skills[1].getAttribute('aria-label'));
      h.$('[data-world-close]').click();
    }
  } finally {
    h.window.close();
  }
});

test('the post-battle report credits actual damage, shield absorption and healing, and resets for a defeat',async()=>{
  const h=setup({create:false,battle:false,saved});
  try {
    const {RemnantCombat:C,RemnantGame:game}=h.window;
    h.rules.CLASSES.Fighter.base.agility=10000;
    h.$('#continue-character').click();
    game.navigate('exploration');
    const world=game.exploration;
    const startTurn=C.startTurn;
    let outcome='victory',expected;
    C.startTurn=(actor,ctx)=>{
      startTurn(actor,ctx);
      assert.equal(actor.id,'hero');
      const [hero,ally,first,second]=ctx.actors();
      if(outcome==='victory'){
        first.shield=4;
        C.damage(first,13,{source:hero},ctx);
        C.damage(hero,12,{source:first},ctx);
        hero.passives.singleTargetVampMin=5;
        C.omniVamp(hero,[{hit:true,hpDamage:9,target:first}],ctx,{single:true});
        C.heal(hero,50,ctx,{source:ally,kind:'heal'});
        C.damage(first,10000,{source:hero,effect:'bleed'},ctx);
        C.damage(second,10000,{source:ally},ctx);
        expected=[
          ['Astra',first.maxhp+4,12,5],['Carlia Toccata',second.maxhp,0,7],
          [first.name+' #1',12,first.maxhp+4,0],[second.name+' #2',0,second.maxhp,0]
        ];
      }else{
        C.damage(hero,10000,{source:first},ctx);
        C.damage(ally,10000,{source:first},ctx);
        expected=[
          ['Astra',0,hero.maxhp,0],['Carlia Toccata',0,ally.maxhp,0],
          [first.name+' #1',hero.maxhp+ally.maxhp,0,0],[second.name+' #2',0,0,0]
        ];
      }
    };
    for(const result of ['victory','defeat']){
      outcome=result;
      const group={id:result,name:'Cuộc chạm trán',zoneId:'irrowa',reward:0,members:[{type:'bandit',level:3},{type:'bandit',level:3}]};
      world.zone.encounters.push(group);
      game.launchEncounter(group);
      await until(()=>!h.$('#result').hidden);
      const open=h.$('#open-battle-report'),next=h.$('#next-battle');
      assert.equal(open.nextElementSibling,next);
      assert.equal(next.hidden,false);
      assert.match(next.textContent,/Tiếp tục thám hiểm/);
      open.click();
      assert.equal(h.$('#battle-report').open,true);
      const rows=[...h.window.document.querySelectorAll('#battle-report-table tbody th[scope="row"]')];
      assert.deepEqual(rows.map(cell=>[
        cell.querySelector('.battle-report-unit>span:last-child').firstChild.textContent,
        ...[...cell.parentElement.querySelectorAll('td')].map(td=>Number(td.textContent.replaceAll(',','')))
      ]),expected);
      const close=h.$('#close-battle-report');
      assert.equal(h.window.document.activeElement,close);
      close.click();
      assert.equal(h.$('#battle-report').open,false);
      assert.equal(h.window.document.activeElement,open);
      next.click();
      assert.equal(h.$('#exploration-view').hidden,false);
    }
  } finally {
    h.window.close();
  }
});

test('each current monster and NPC has a distinct portrait cell',()=>{
  const h=setup({create:false,battle:false});
  try {
    const {RemnantActors:art,RemnantWorld:world,RemnantNPCSkills:npc}=h.window;
    const foes=Object.keys(world.FOES).map(type=>art.html(world.enemyStats({type,level:30})));
    assert.equal(new Set(foes.map(html=>html.match(/data-actor-sheet="[^"]+".*background-position:[^"]+/)?.[0])).size,foes.length);
    const oldFoes=foes.filter(html=>html.includes('data-actor-sheet="foe-portraits"'));
    assert.equal(oldFoes.length,20);
    assert.equal(new Set(oldFoes.map(html=>html.match(/background-position:[^"]+/)[0])).size,20);

    const npcs=Object.values(world.ZONES).flatMap(zone=>zone.npcs).filter(unit=>!unit.landmark);
    const portraits=npcs.map(unit=>art.html({...unit,kind:'npc'}));
    assert.equal(npcs.length,17);
    assert.ok(portraits.every(html=>html.includes('data-actor-sheet="npc-portraits"')));
    assert.equal(new Set(portraits.map(html=>html.match(/background-position:[^"]+/)[0])).size,17);
    for(const id of ['mickey','ivan']){
      assert.match(art.html(npc.companion(id)),/data-actor-sheet="npc-portraits"/);
      assert.match(art.html(npc.companion(id),true),/actor-full/);
    }
  } finally {
    h.window.close();
  }
});
