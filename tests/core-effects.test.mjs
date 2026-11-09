import test from 'node:test';
import assert from 'node:assert/strict';
import {setup,until} from './helpers.mjs';

for(const effect of ['freeze','poison','bleed','burn','armorBreak','resistBreak','silence','disease','energyRestore'])test(`equipment hit uses shared ${effect} definition and the right turn clock`,async()=>{
  const {dom,$,window,progression:P,ready,act}=setup({classId:'Warlock',battle:false});
  try{
    // Fixed fixture: one valid Rare extra line, with RNG controlled only at attack resolution.
    const item=P.inventoryFor('Warlock').find(i=>i.slot==='helmet'&&i.rarity==='Rare');item.affixes=[];item.special={effect,chance:5};
    $('[data-equipment-slot="helmet"]').click();$(`[data-item="${item.id}"]`).click();$('[data-toggle-equipment]').click();
    await ready();await act('move',{x:8,y:7.5});
    const rolls=[.5,.5,.5,0];window.Math.random=()=>rolls.shift()??.5;
    await act(effect==='energyRestore'?'warlock-drain':'attack','guard');
    if(effect==='energyRestore'){assert.equal($('#hero-mp').textContent,'5.2 / 7');assert.match($('#log').textContent,/hồi 0.2 Năng lượng/);return;}
    assert.match($('#target-panel').textContent,new RegExp(`${P.CORE_EFFECTS[effect].name} 1`));
    $('#end-turn').click();await until(()=>!$('#end-turn').disabled||!$('#result').hidden);
    if(['poison','bleed','burn'].includes(effect))assert.match($('#log').textContent,new RegExp(`${P.CORE_EFFECTS[effect].name} ở đầu lượt`));
    if(effect==='freeze')assert.match($('#log').textContent,/Đóng Băng, bỏ lượt/);
    $('[data-unit="guard"]')?.click();assert.doesNotMatch($('#target-panel').textContent,new RegExp(`${P.CORE_EFFECTS[effect].name} 1`));
  }finally{dom.window.close();}
});
test('reflection triggers from a received hit without a recursive hit or an extra combat action',async()=>{
  const {dom,$,window,progression:P,ready}=setup({classId:'Warlock',battle:false});
  try{
    const item=P.inventoryFor('Warlock').find(i=>i.slot==='helmet'&&i.rarity==='Rare');item.affixes=[];item.special={effect:'reflect',chance:5};
    $('[data-equipment-slot="helmet"]').click();$(`[data-item="${item.id}"]`).click();$('[data-toggle-equipment]').click();window.Math.random=()=>0;
    await ready();for(let i=0;i<2&&!/phản lại/.test($('#log').textContent);i++){$('#end-turn').click();await until(()=>!$('#end-turn').disabled||!$('#result').hidden);}
    assert.match($('#log').textContent,/phản lại [1-9]\d* sát thương/);assert.match($('#action-state').textContent,/1\/1/);
  }finally{dom.window.close();}
});
