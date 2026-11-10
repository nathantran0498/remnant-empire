import test from 'node:test';
import assert from 'node:assert/strict';
import {model,harness} from './model.mjs';
import {setup} from './helpers.mjs';

test('Lv1 health, attack stats and accuracy are reduced while fixed class speeds and level growth follow the requested values',()=>{
 const {R}=model(),expected={Fighter:[83,18,1,23,7],Paladin:[97,12,7,21,6],Rogue:[66,17,1,24,8],Ranger:[73,15,1,25,7],Warlock:[80,10,14,22,7],Wizard:[62,1,18,23,6]};
 for(const [id,values] of Object.entries(expected)){const s=R.statsFor(id,1);assert.deepEqual(['health','strength','innerPower','accuracy','speed'].map(k=>s[k]),values);const last=R.statsFor(id,30);assert.equal(last.speed,s.speed);assert.equal(last.strength,R.round2(s.strength+R.CLASSES[id].growth.strength*29));assert.equal(last.accuracy,R.round2(s.accuracy+R.CLASSES[id].growth.accuracy*29));assert.equal(last.health,Math.floor(R.round2(s.health+R.CLASSES[id].growth.health*29)));}
});
test('physical and magic effectiveness use attacker attributes, then DR; source attributes are not the skill damage',()=>{
 const {R}=model(),source={strength:100,innerPower:40},target={armor:50,magicResist:60,damageReduction:25},exact=p=>({min:p,max:p});
 assert.equal(R.finalDamageRange(exact({physical:120}),source,{armor:50}).min,80);
 assert.equal(R.finalDamageRange(exact({physical:120}),source,target).min,60);
 assert.equal(R.finalDamageRange(exact({magic:150}),source,target).min,45);
 assert.equal(R.finalDamageRange(exact({true:120}),source,target).min,90);
 assert.equal(R.finalDamageRange(exact({physical:120}),{...source,strength:200},target).min,72);
 assert.equal(R.finalDamageRange(exact({magic:150}),{...source,innerPower:120},target).min,75);
 assert.equal(R.finalDamageRange(exact({physical:120}),source,target,.5).min,72);
 assert.equal(R.finalDamageRange(exact({physical:120}),source,target,1).min,90);
 assert.equal(R.finalDamageRange(exact({physical:120}),source,target,0,1.25).min,75);
 assert.equal(R.finalDamageRange(exact({magic:150}),source,target,0,1.25).min,56);
 assert.equal(R.finalDamageRange(exact({physical:120,magic:150,true:120}),source,target).min,195);
 assert.equal(R.finalDamageRange(exact({physical:.01}),{strength:1},{armor:10000}).min,1);
 assert.equal(R.finalDamageRange(exact({magic:17}),{innerPower:1},{magicResist:0}).min,17);
});
test('preview and actual damage share source-aware mitigation for primary, secondary and both typed on-hit components',()=>{
 const {C,a,b,ctx}=harness();Object.assign(a.baseStats,{strength:100,innerPower:40,accuracy:100,critChance:0});Object.assign(b.baseStats,{armor:50,magicResist:60,damageReduction:25});a.passives.trueOnHit=.2;C.applyEffect(a,a,{type:'divineBlessing',turns:2,amount:150},ctx);
 const skill={id:'typed',kind:'enemy',damageType:'physical',physical:120,secondary:{type:'magic',min:150,max:150}};
 // Main60 + secondary45 + true-on-hit15 + magic-on-hit45.
 assert.equal(C.previewAttack(a,b,skill).min,165);assert.equal(C.attack(a,b,skill,ctx).damage,165);
});
test('DOT uses its own source, including a source snapshot if the caster is absent',()=>{
 const {C,a,b,ctx,actors}=harness();a.baseStats.innerPower=40;Object.assign(b.baseStats,{magicResist:60,damageReduction:25});C.applyEffect(a,b,{type:'burn',turns:3,chance:100},ctx);
 let hp=b.hp;C.startTurn(b,ctx);assert.equal(hp-b.hp,12);
 a.baseStats.innerPower=80;hp=b.hp;C.startTurn(b,ctx);assert.equal(hp-b.hp,17);
 actors.splice(actors.indexOf(a),1);hp=b.hp;C.startTurn(b,ctx);assert.equal(hp-b.hp,12);
});
test('reflection and ice armor use the reflector as attacker, with the original attacker as defender',()=>{
 const {C,a,b,ctx,events}=harness();Object.assign(a.baseStats,{strength:100,innerPower:40,armor:100,magicResist:100,critChance:0});Object.assign(b.baseStats,{strength:50,innerPower:50,armor:50,magicResist:60});b.equipmentItems=[{special:{effect:'reflect',chance:100}}];ctx.random=()=>0;
 C.attack(a,b,{kind:'enemy',damageType:'physical',physical:120},ctx);let reflected=events.filter(e=>e.event==='damage'&&e.target===a);assert.equal(reflected.length,1);assert.equal(reflected[0].amount,4);
 b.equipmentItems=[];events.length=0;C.applyEffect(b,b,{type:'iceArmor',turns:2,scale:.5},ctx);C.attack(a,b,{kind:'enemy',damageType:'physical',physical:120},ctx);reflected=events.filter(e=>e.event==='damage'&&e.target===a);assert.equal(reflected.length,1);assert.equal(reflected[0].type,'magic');assert.equal(reflected[0].amount,8);
});
test('class preview has the exact new summaries and omits the old stat footnote and internal mitigation formula',()=>{
 const h=setup({create:false});try{const expected={Fighter:'Đấu sĩ tay đôi, cân bằng giữa công - thủ',Paladin:'Đỡ đòn và gây hiệu ứng khống chế bất lợi',Rogue:'Sát thủ thầm lặng, kết liễu kẻ địch sơ hở',Ranger:'Đối chiến tầm xa và cạm bẫy',Warlock:'Khả năng duy trì giao tranh cao',Wizard:'Pháp sư tầm xa, sử dụng nguyên tố chiến đấu'};for(const [id,summary]of Object.entries(expected)){h.$(`[data-class="${id}"]`).click();assert.equal(h.$('#class-preview>p').textContent,summary);assert.equal(h.$('.stat-foot'),null);assert.doesNotMatch(h.$('#class-preview').textContent,/Chính xác \/ Né tránh là điểm|Năng lượng \d+ · Nội năng|Sức mạnh của người tấn công/);}}finally{h.dom.window.close();}
});
