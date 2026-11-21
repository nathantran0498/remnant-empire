import test from 'node:test';
import assert from 'node:assert/strict';
import {model,harness} from './model.mjs';
import {setup} from './helpers.mjs';

test('base stats and per-level growth match GIA Tang CHI SO for all six classes and all levels',()=>{
 const {R}=model(),expected={"Fighter":{"strength":[12.0,1.9],"innerPower":[1.0,0.0],"armor":[12.0,1.35],"magicResist":[9.0,0.9],"health":[75.0,7.0],"energy":[6.0,0.35],"internalEnergy":[1.25,0.25],"accuracy":[18.0,0.55],"evasion":[9.0,0.3]},"Paladin":{"strength":[6.0,0.8],"innerPower":[4.0,0.65],"armor":[14.0,1.5],"magicResist":[11.0,1.15],"health":[83.0,8.0],"energy":[6.0,0.4],"internalEnergy":[1.3,0.25],"accuracy":[14.0,0.5],"evasion":[11.0,0.45]},"Rogue":{"strength":[10.0,1.65],"innerPower":[1.0,0.0],"armor":[7.0,0.9],"magicResist":[7.0,0.9],"health":[62.0,6.0],"energy":[7.0,0.4],"internalEnergy":[1.1,0.2],"accuracy":[17.0,0.55],"evasion":[13.0,0.5]},"Ranger":{"strength":[9.0,1.55],"innerPower":[1.0,0.0],"armor":[9.0,0.9],"magicResist":[9.0,0.9],"health":[68.0,6.0],"energy":[7.0,0.35],"internalEnergy":[1.2,0.2],"accuracy":[20.0,0.6],"evasion":[8.0,0.3]},"Warlock":{"strength":[5.0,0.75],"innerPower":[8.0,1.35],"armor":[9.0,0.9],"magicResist":[13.0,1.2],"health":[70.0,7.0],"energy":[8.0,0.35],"internalEnergy":[1.25,0.25],"accuracy":[14.0,0.5],"evasion":[10.0,0.4]},"Wizard":{"strength":[1.0,0.0],"innerPower":[13.0,1.9],"armor":[6.0,0.65],"magicResist":[11.0,1.1],"health":[66.0,6.0],"energy":[9.0,0.4],"internalEnergy":[1.35,0.3],"accuracy":[13.0,0.45],"evasion":[7.0,0.3]}};
 for(const [id,stats] of Object.entries(expected))for(const [key,[base,growth]]of Object.entries(stats)){assert.equal(R.CLASSES[id].base[key],base,id+' '+key);assert.equal(R.CLASSES[id].growth[key],growth,id+' '+key);for(let level=1;level<=30;level++){const raw=R.round2(base+growth*(level-1));assert.equal(R.statsFor(id,level)[key],['health','energy'].includes(key)?Math.floor(raw):raw,id+' '+key+' Lv'+level);}}
 for(const [id,speed]of Object.entries({Fighter:7,Paladin:6,Rogue:8,Ranger:7,Warlock:7,Wizard:6})){assert.equal(R.statsFor(id,1).speed,speed);assert.equal(R.statsFor(id,30).speed,speed);assert.equal(R.statsFor(id,30).critDamage,125);assert.equal(R.statsFor(id,30).damageReduction,0);assert.equal(R.statsFor(id,30).omniVamp,0);}
});

test('physical effectiveness uses Strength; magic effectiveness uses incoming magic damage, then DR',()=>{
 const {R}=model(),source={strength:100,innerPower:40},target={armor:50,magicResist:60,damageReduction:25},exact=p=>({min:p,max:p});
 assert.equal(R.finalDamageRange(exact({physical:120}),source,{armor:50}).min,80);
 assert.equal(R.finalDamageRange(exact({physical:120}),source,target).min,60);
 assert.equal(R.finalDamageRange(exact({magic:150}),source,target).min,80);
 assert.equal(R.finalDamageRange(exact({true:120}),source,target).min,90);
 assert.equal(R.finalDamageRange(exact({physical:120}),{...source,strength:200},target).min,72);
 assert.equal(R.finalDamageRange(exact({magic:150}),{...source,innerPower:120},target).min,80);
 assert.equal(R.finalDamageRange(exact({magic:150}),{...source,innerPower:1},target).min,80);
 assert.equal(R.finalDamageRange(exact({physical:120}),source,target,.5).min,72);
 assert.equal(R.finalDamageRange(exact({physical:120}),source,target,1).min,90);
 assert.equal(R.finalDamageRange(exact({physical:120}),source,target,0,1.25).min,75);
 assert.equal(R.finalDamageRange(exact({magic:150}),source,target,0,1.25).min,100);
 assert.equal(R.finalDamageRange(exact({physical:120,magic:150,true:120}),source,target).min,230);
 assert.equal(R.finalDamageRange(exact({physical:.01}),{strength:1},{armor:10000}).min,1);
 assert.equal(R.finalDamageRange(exact({magic:17}),{innerPower:1},{magicResist:0}).min,17);
 assert.equal(R.finalDamageRange(exact({magic:100}),{innerPower:1},{magicResist:50}).min,66);
 assert.equal(R.finalDamageRange(exact({magic:100}),{innerPower:1,magicPenetration:50},{magicResist:50}).min,80);
 assert.equal(R.finalDamageRange(exact({magic:.01}),{innerPower:1},{magicResist:10000}).min,1);
 assert.equal(R.mitigate({},source,{}),0);
});
test('preview and actual damage share source-aware mitigation for primary, secondary and both typed on-hit components',()=>{
 const {C,a,b,ctx}=harness();Object.assign(a.baseStats,{strength:100,innerPower:40,accuracy:100,critChance:0});Object.assign(b.baseStats,{armor:50,magicResist:60,damageReduction:25});a.passives.trueOnHit=.2;C.applyEffect(a,a,{type:'divineBlessing',turns:2,amount:150},ctx);
 const skill={id:'typed',kind:'enemy',damageType:'physical',physical:120,secondary:{type:'magic',min:150,max:150}};
 // Main60 + secondary80 + true-on-hit15 + magic-on-hit80.
 assert.equal(C.previewAttack(a,b,skill).min,235);assert.equal(C.attack(a,b,skill,ctx).damage,235);
});
test('Robin and Wrathnar health-based magic procs retain their damage at one Inner Power',()=>{
 for(const innerPower of [1,100]){
  const {C,a,b,ctx,events}=harness();Object.assign(a.baseStats,{innerPower,accuracy:100,critChance:0});Object.assign(b.baseStats,{magicResist:50,damageReduction:0});b.hp=500;
  C.applyEffect(a,a,{type:'stalk',turns:2,healthRatio:.1},ctx);C.applyEffect(a,a,{type:'warriorBlessing',turns:2,accuracy:15,missingRatio:.08,minimum:18},ctx);
  const skill={kind:'enemy',damageType:'true',true:1};assert.equal(C.previewAttack(a,b,skill).min,84);assert.equal(C.attack(a,b,skill,ctx).damage,84);
  assert.equal(events.find(e=>e.event==='damage'&&e.effect==='stalk').amount,66);assert.equal(events.find(e=>e.event==='damage'&&e.effect==='warriorBlessing').amount,17);
 }
});
test('magic rolls raw damage before mitigation and applies reductions before final flooring',()=>{
 for(const secondary of [false,true])for(const reduction of [0,25]){
  const {C,a,b,ctx}=harness();Object.assign(a.baseStats,{innerPower:1,accuracy:100,critChance:0});Object.assign(b.baseStats,{magicResist:20,damageReduction:reduction,evasion:0});ctx.random=()=>.5;
  const spell={min:20,max:30},skill=secondary?{kind:'enemy',damageType:'true',true:1,secondary:{type:'magic',...spell}}:{kind:'enemy',damageType:'magic',magic:spell};
  assert.equal(C.attack(a,b,skill,ctx).damage,(reduction?10:13)+(secondary?1:0));
 }
 const {C,a,b,ctx}=harness();Object.assign(a.baseStats,{accuracy:100,critChance:0});Object.assign(b.baseStats,{magicResist:20,damageReduction:0,evasion:0});ctx.random=()=>.5;
 C.applyEffect(b,b,{type:'hide',turns:2,evasionPercent:0,firstHitReduction:.4,guardAvailable:true},ctx);const skill={kind:'enemy',damageType:'magic',magic:{min:20.8,max:30.8}};
 assert.deepEqual({...C.previewAttack(a,b,skill)},{min:6,max:10});assert.equal(C.attack(a,b,skill,ctx).damage,8);
 const tiny={kind:'enemy',damageType:'magic',magic:{min:.1,max:.9}};assert.deepEqual({...C.previewAttack(a,b,tiny)},{min:1,max:1});assert.equal(C.attack(a,b,tiny,ctx).damage,1);
});
test('fixed magic DOT mitigation depends on tick damage, not live or snapshotted Inner Power',()=>{
 const {C,a,b,ctx,actors}=harness();a.baseStats.innerPower=40;Object.assign(b.baseStats,{magicResist:60,damageReduction:25});C.applyEffect(a,b,{type:'burn',turns:3,chance:100},ctx);
 let hp=b.hp;C.startTurn(b,ctx);assert.equal(hp-b.hp,12);
 a.baseStats.innerPower=80;hp=b.hp;C.startTurn(b,ctx);assert.equal(hp-b.hp,12);
 actors.splice(actors.indexOf(a),1);hp=b.hp;C.startTurn(b,ctx);assert.equal(hp-b.hp,12);
});
test('reflection and ice armor use the reflector as attacker, with the original attacker as defender',()=>{
 const {C,a,b,ctx,events}=harness();Object.assign(a.baseStats,{strength:100,innerPower:40,armor:100,magicResist:100,critChance:0});Object.assign(b.baseStats,{strength:50,innerPower:50,armor:50,magicResist:60});b.equipmentItems=[{special:{effect:'reflect',chance:100}}];ctx.random=()=>0;
 C.attack(a,b,{kind:'enemy',damageType:'physical',physical:120},ctx);let reflected=events.filter(e=>e.event==='damage'&&e.target===a);assert.equal(reflected.length,1);assert.equal(reflected[0].amount,4);
 b.equipmentItems=[];events.length=0;C.applyEffect(b,b,{type:'iceArmor',turns:2,scale:.5},ctx);C.attack(a,b,{kind:'enemy',damageType:'physical',physical:120},ctx);reflected=events.filter(e=>e.event==='damage'&&e.target===a);assert.equal(reflected.length,1);assert.equal(reflected[0].type,'magic');assert.equal(reflected[0].amount,5);
});
test('class preview has the exact new summaries and omits the old stat footnote and internal mitigation formula',()=>{
 const h=setup({create:false});try{const expected={Fighter:'Đấu sĩ tay đôi, cân bằng giữa công - thủ',Paladin:'Đỡ đòn và gây hiệu ứng khống chế bất lợi',Rogue:'Sát thủ thầm lặng, kết liễu kẻ địch sơ hở',Ranger:'Đối chiến tầm xa và cạm bẫy',Warlock:'Khả năng duy trì giao tranh cao',Wizard:'Pháp sư tầm xa, sử dụng nguyên tố chiến đấu'};for(const [id,summary]of Object.entries(expected)){h.$(`[data-class="${id}"]`).click();assert.equal(h.$('#class-preview>p').textContent,summary);assert.equal(h.$('.stat-foot'),null);assert.doesNotMatch(h.$('#class-preview').textContent,/Chính xác \/ Né tránh là điểm|Năng lượng \d+ · Nội năng|Sức mạnh của người tấn công/);}}finally{h.dom.window.close();}
});
