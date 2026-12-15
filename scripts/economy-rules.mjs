// Regenerate after changing quests, zones, gear or prices. No connection to Supabase.
import {readFileSync,writeFileSync} from 'node:fs';
import {model} from './model.mjs';
const {P,Q:E,W,J,R}=model(),rules={};
rules.quests=Object.fromEntries(Object.values(J.DEFINITIONS).map(q=>[q.id,q.rewards.filter(r=>r.type==='relz').reduce((v,r)=>v+r.amount,0)]));
rules.requirements=Object.fromEntries(Object.values(J.DEFINITIONS).map(q=>[q.id,[q.required,Math.max(q.minLevel||1,J.CHAINS[q.chain]?.minLevel||1)]]));
rules.questXp=Object.fromEntries(Object.values(J.DEFINITIONS).map(q=>[q.id,q.rewards.filter(r=>r.type==='xp').reduce((v,r)=>v+r.amount,0)]));
rules.scrolls=Object.fromEntries(Object.values(J.DEFINITIONS).map(q=>[q.id,q.rewards.filter(r=>r.type==='scroll').reduce((v,r)=>v+r.amount,0)]));
rules.gearAwards=Object.fromEntries(Object.values(J.DEFINITIONS).map(q=>[q.id,q.rewards.filter(r=>['classWeapon','classGear','gear'].includes(r.type)).reduce((v,r)=>v+r.amount,0)]));
rules.stock=Object.fromEntries(P.standardItems().filter(i=>i.rarity==='Common'&&i.requiredLevel<=75).map(i=>[i.id,i.price]));
rules.recipes=Object.fromEntries(E.craftRecipes().map(r=>[r.templateId,[r.price,r.inputs]]));
rules.preparation=Object.fromEntries(E.PREPARATION_RECIPES.map(i=>[i.id,i.ingredients]));
rules.purchases=Object.fromEntries(Object.values(E.ITEMS).filter(i=>!i.food).map(i=>[i.id,i.price]));
for(const type of ['material','item'])rules[type+'Awards']=Object.fromEntries(Object.values(J.DEFINITIONS).map(q=>[q.id,q.rewards.filter(r=>r.type===type).reduce((v,r)=>v+r.amount,0)]));
rules.exchange=Object.fromEntries(P.tombSetItems().map(i=>[i.id,E.tombExchangeRequirements(i)]));
rules.levels=[0,0];rules.xp=[0];
for(let i=1;i<=R.MAX_LEVEL;i++){rules.levels.push(rules.levels[i]+R.xpRequired(i));rules.xp.push(R.xpForMonster(i));}
rules.sales=Object.fromEntries([...P.standardItems(),...P.tombSetItems()].flatMap(i=>[i.id,i.id.replace('gear-v2-','gear-')].map(id=>[id,E.gearSellPrice(i)])));
rules.items=Object.fromEntries(Object.values(E.ITEMS).map(i=>[i.id,i.sell]));
rules.refunds=Array.from({length:13},(_,enhancementLevel)=>E.refundFor({enhancementLevel}));
rules.sellable=Object.fromEntries(Object.keys(W.MATERIALS).filter(k=>E.materialSellPrice(k)).map(k=>[k,1]));
rules.materials=Object.keys(W.MATERIALS).filter(k=>W.MATERIALS[k].tier===4);
for(const [id,z] of Object.entries(W.ZONES)){
 if(!z.encounters.length)continue;
 rules['area:'+id]={
  min:z.minLevel,max:z.maxLevel,groups:[...new Set([...z.encounters,...id==='bolspock'?W.bolspockGroups:[]].map(e=>e.id))],
  bossXp:z.encounters.find(e=>e.miniboss)?.reward,
  boss:z.encounters.find(e=>e.miniboss)?.id,
  stages:z.dungeon?.stages.map((s,i)=>z.dungeon.fixedRewards?s.foes.length:i===z.dungeon.total-1?1:3),
  chests:Object.fromEntries((z.chests||[]).map(c=>[c.id,[c.stage,c.grade]]))
 };
}
for(const level of [...new Set([1,...P.standardItems().map(i=>i.requiredLevel)])]){
 for(const id of Object.keys(R.CLASSES)){
  for(const rarity of ['Uncommon','Rare']){
   const pool=E.equipmentDropPool(level,rarity).filter(i=>i.classes.includes(id)).map(i=>i.id);
   if(pool.length)rules['drop:'+id+':'+rarity+':'+String(level).padStart(3,'0')]=pool;
  }
 }
}
for(const item of Object.values(E.ITEMS).filter(i=>!i.food)){
 (rules['potion:'+String(item.requiredLevel||1).padStart(3,'0')]??=[]).push(item.id);
}
const sql=Object.entries(rules).map(([k,v])=>"('"+k.replaceAll("'","''")+"','"+JSON.stringify(v).replaceAll("'","''")+"'::jsonb)").join(',\n');
const file=new URL('../supabase/operations.sql',import.meta.url),source=readFileSync(file,'utf8');
const output=source.replace(/-- BEGIN GENERATED[^]*?-- END GENERATED/,()=>`-- BEGIN GENERATED
delete from rote_private.rules;
insert into rote_private.rules(key,data) values
${sql};
-- END GENERATED`);
if(process.argv.includes('--check')){if(output!==source)throw Error('Regenerate rules with node scripts/economy-rules.mjs');}
else writeFileSync(file,output);
