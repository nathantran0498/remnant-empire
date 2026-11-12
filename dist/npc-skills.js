(function(root){
'use strict';
const R=root.RemnantRules;
function kit(actor){
 const lv=actor.level||1,n=lv-1,kind=actor.rank==='miniboss'?'alpha':actor.species==='wolf'?'wolf':actor.archetype||actor.id,type=actor.damageType||'physical',attr=type==='magic'?'innerPower':'strength',scale=actor.damageScale||1;
 const hit=(id,name,icon,range,cost,cd,min,max,status,coefficient=1)=>({id:`npc-${kind}-${id}`,name,icon,activation:'active',kind:'enemy',type:'action',range,cost,cd,damageType:type,[type]:{min:{[attr]:coefficient*scale,base:(min+.2*n)*scale},max:{[attr]:coefficient*scale,base:(max+.2*n)*scale}},...(status?{status}:{})});
 const buff=(id,name,icon,e)=>({id:`npc-${kind}-${id}`,name,icon,activation:'active',kind:'self',type:'bonus',range:0,cost:2,cd:3,buffs:[e]});
 const basic={id:'attack',name:kind==='wolf'||kind==='alpha'?'Cắn xé':'Đánh thường',icon:actor.icon||'⚔',activation:'active',type:'action',cost:0,cd:0,kind:'enemy',range:actor.range||1,damageType:type,[type]:{min:{[attr]:.85*scale},max:{[attr]:1.05*scale}}};
 if(kind==='alpha')return [basic,hit('rend','Nanh Xé Giáp','♞',1,3,2,3,6,{type:'armorBreak',turns:2,chance:35,power:.15},1.05),{...hit('roar','Gầm Chấn Động','◉',2,4,3,2,5,{type:'slow',turns:1,chance:35,power:.3},.85),kind:'area',radius:1.3},{...buff('hunt','Cuồng Săn','☽',{type:'nextStrike',turns:2,power:.2}),cd:4,buffs:[{type:'nextStrike',turns:2,power:.2},{type:'armorWard',turns:2,power:.1}]}];
 if(kind==='wolf')return [basic,hit('bite','Vết Cắn Sâu','♞',1,2,2,1,3,{type:'bleed',turns:2,chance:25},1),hit('pounce','Vồ Mồi','➶',1,3,3,3,5,{type:'slow',turns:1,chance:25,power:.3},1.05),buff('howl','Tiếng Tru Săn Mồi','☽',{type:'nextStrike',turns:2,power:.15})];
 if(kind==='archer')return [basic,hit('aim','Phát Bắn Nhắm','➶',5,3,2,2,4,null,1.05),hit('snare','Tên Cản Bước','⌘',4,3,3,1,3,{type:'slow',turns:1,chance:30,power:.3},.9),buff('focus','Tập Trung','◎',{type:'precision',turns:2,accuracy:5+.1*n,critBonus:5})];
 if(kind==='mage')return [basic,hit('fire','Đốm Lửa Hoang','♨',4.5,3,2,2,4,{type:'burn',turns:2,chance:25}),{...hit('pulse','Xung Phép','◉',4,4,3,1,3,null,.9),kind:'area',radius:1.1},{id:'npc-mage-ward',name:'Màn Chắn Phép',icon:'◇',activation:'active',kind:'self',type:'bonus',range:0,cost:2,cd:3,shieldFlat:Math.floor((10+lv*2)*scale),shieldTurns:2}];
 return [basic,hit('slash','Chém Mạnh','⚔',1,3,2,2,4,null,1.05),hit('bash','Đòn Choáng','✦',1,3,3,1,2,{type:'stun',turns:1,chance:20},.85),buff('guard','Thế Thủ','♜',{type:'armorWard',turns:2,power:.15})];
}
function usable(actor,skill){return actor.hp>0&&!actor.statuses.stun&&!actor.statuses.freeze&&(!actor.statuses.silence||skill.id==='attack')&&(skill.type==='bonus'?actor.bonus&&!actor.statuses.paralysis:actor.action)&&actor.mana>=root.RemnantCombat.skillCost(actor,skill)&&!R.cooldownRemaining(actor.cooldowns?.[skill.id],actor.turnCount);}
function spend(actor,skill){actor.mana=R.round2(actor.mana-root.RemnantCombat.skillCost(actor,skill));actor[skill.type==='bonus'?'bonus':'action']=false;if(skill.cd)actor.cooldowns[skill.id]=R.createCooldown(actor.turnCount,skill.cd);}
root.RemnantNPCSkills={kit,usable,spend};
})(globalThis);
