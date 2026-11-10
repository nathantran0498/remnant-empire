(function(root){
'use strict';
const R=root.RemnantRules;
function kit(actor){const lv=actor.level||1,kind=actor.species==='wolf'?'wolf':actor.archetype||actor.id,type=actor.damageType||'physical',attr=type==='magic'?'innerPower':'strength';const hit=(id,name,icon,range,cost,cd,min,max,status)=>({id:`npc-${kind}-${id}`,name,icon,activation:'active',kind:'enemy',type:'action',range,cost,cd,damageType:type,[type]:{min:{[attr]:1,base:min+lv},max:{[attr]:1,base:max+lv}},...(status?{status}: {})});const buff=(id,name,icon,e)=>({id:`npc-${kind}-${id}`,name,icon,activation:'active',kind:'self',type:'bonus',range:0,cost:2,cd:3,buffs:[e]});const basic={...actor.basic,id:'attack',name:kind==='wolf'?'Cắn xé':'Đánh thường',icon:actor.icon||'⚔',activation:'active',type:'action',cost:0,cd:0,kind:'enemy',range:actor.range};
 if(kind==='wolf')return [basic,hit('bite','Vết Cắn Sâu','♞',1.5,2,2,2,5,{type:'bleed',turns:2,chance:25}),hit('pounce','Vồ Mồi','➶',1.5,3,3,5,9,{type:'slow',turns:1,chance:25,power:.5}),buff('howl','Tiếng Tru Săn Mồi','☽',{type:'nextStrike',turns:2,power:.15})];
 if(kind==='archer')return [basic,hit('aim','Phát Bắn Nhắm','➶',8,3,2,4,7),hit('snare','Tên Cản Bước','⌘',7,3,3,2,5,{type:'slow',turns:1,chance:30,power:.5}),buff('focus','Tập Trung','◎',{type:'precision',turns:2,accuracy:10,critBonus:5})];
 if(kind==='mage')return [basic,hit('fire','Đốm Lửa Hoang','♨',6,3,2,4,7,{type:'burn',turns:2,chance:25}),{...hit('pulse','Xung Phép','◉',5,4,3,3,5),kind:'area',radius:2},{id:'npc-mage-ward',name:'Màn Chắn Phép',icon:'◇',activation:'active',kind:'self',type:'bonus',range:0,cost:2,cd:3,shieldFlat:12+lv*3,shieldTurns:2}];
 return [basic,hit('slash','Chém Mạnh','⚔',1.5,3,2,3,6),hit('bash','Đòn Choáng','✦',1.5,3,3,1,4,{type:'stun',turns:1,chance:20}),buff('guard','Thế Thủ','♜',{type:'armorWard',turns:2,power:.15})];
}
function usable(actor,skill){return actor.hp>0&&!actor.statuses.stun&&!actor.statuses.freeze&&(!actor.statuses.silence||skill.id==='attack')&&(skill.type==='bonus'?actor.bonus&&!actor.statuses.paralysis:actor.action)&&actor.mana>=root.RemnantCombat.skillCost(actor,skill)&&!R.cooldownRemaining(actor.cooldowns?.[skill.id],actor.turnCount);}
function spend(actor,skill){actor.mana=R.round2(actor.mana-root.RemnantCombat.skillCost(actor,skill));actor[skill.type==='bonus'?'bonus':'action']=false;if(skill.cd)actor.cooldowns[skill.id]=R.createCooldown(actor.turnCount,skill.cd);}
root.RemnantNPCSkills={kit,usable,spend};
})(globalThis);
