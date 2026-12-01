import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {model,plain} from './model.mjs';
import {setup} from './helpers.mjs';
import {runtimeFiles} from '../scripts/runtime-assets.mjs';
const document=JSON.parse(readFileSync(new URL('./fixtures/equipment-document-105.json',import.meta.url)));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);

test('every Common and signature primary stat, class, name and level matches all 292 document rows and corrected weapon names',()=>{
 const {P}=model(),common=P.standardItems().filter(i=>i.rarity==='Common'),all=[...common,...P.tombSetItems()];
 assert.equal(common.length,208);assert.equal(all.length,292);assert.equal(new Set(all.map(i=>i.id)).size,292);
 for(const row of document){const item=all.find(i=>i.templateId===row.templateId&&i.rarity===row.rarity);assert.ok(item,row.templateId);assert.equal(item.name,row.name);assert.equal(item.requiredLevel,row.requiredLevel);assert.deepEqual(plain(item.classes),row.classes);assert.deepEqual(plain(item.primary),row.primary);assert.equal(item.price,Math.floor(15*(row.requiredLevel+1)*(row.rarity==='Mythic'?1.45:1)));}
 for(const level of [70,80,90,100]){assert.match(common.find(i=>i.templateId===`weapon-rogue-${level}`).name,/Đế Đao/);assert.match(common.find(i=>i.templateId===`weapon-ranger-${level}`).name,/Đế Cung/);}
 for(const base of common)for(const rarity of P.RARITIES){const item=P.standardItems().find(i=>i.templateId===base.templateId&&i.rarity===rarity.id);assert.equal(item.price,Math.floor(base.price*rarity.multiplier));for(const [key,value]of Object.entries(base.primary))near(item.primary[key],Math.round(Math.max(value*rarity.multiplier,value+(P.RATE_KEYS.has(key)?rarity.minRate:rarity.minFlat))*100)/100);}
});

test('level105 applies to class growth, XP, companions and testing without changing ordinary level65 saves',()=>{
 const {R,P,CP}=model();assert.equal(R.MAX_LEVEL,105);assert.equal(R.clampLevel(999),105);assert.equal(R.xpRequired(105),0);assert.ok(R.xpRequired(65)>0);
 for(let lv=66;lv<105;lv++)assert.ok(R.xpRequired(lv)>R.xpRequired(lv-1));
 for(const cls of Object.keys(R.CLASSES)){const stats=R.statsFor(cls,105);assert.equal(stats.level,105);for(const [key,value]of Object.entries(R.CLASSES[cls].base)){const raw=Math.round((value+(R.CLASSES[cls].growth[key]||0)*104)*100)/100;near(stats[key],['health','energy'].includes(key)?Math.floor(raw):raw);}}
 const p=P.normalizeProgress({version:10,name:'Old save',classId:'Fighter',level:65,xp:123,ranks:{}});assert.equal(p.level,65);assert.equal(p.xp,123);
 p.level=104;p.xp=R.xpRequired(104);assert.equal(P.normalizeProgress(p).level,105);
 p.level=105;p.companions.roster.samaira.unlocked=true;p.companions.roster.samaira.level=104;p.companions.roster.samaira.xp=R.xpRequired(104)-1;CP.gainXP(p,'samaira',20);assert.equal(CP.state(p,'samaira').level,105);assert.equal(CP.state(p,'samaira').xp,0);
 const sample=P.normalizeProgress({...p,testServer:true,level:65,xp:0});assert.equal(sample.level,65);assert.equal(P.skillPoints(sample),65);for(const member of Object.values(sample.companions.roster)){assert.ok(member.level>=1&&member.level<=105);assert.equal(CP.points(member),member.level);}
});

test('new armor/helmet health and swapped necklaces recalculate on existing crafted/enhanced saves without changing rolls or ownership',()=>{
 const {P,Q}=model(),base=P.standardItems().find(i=>i.id==='gear-helmet-heavy-60-Mythic');
 const raw={version:10,name:'Existing enhanced save',classId:'Fighter',level:65,xp:33,relz:5000,ranks:{},inventoryVersion:1,gearCounts:{},equipment:{}};
 const crafted=P.rollCraftedItem(raw,base,()=>.1789);raw.gearCounts[crafted.id]=1;raw.equipment.helmet=crafted.id;raw.craftSerial=crafted.craftSerial;
 let enhanced;for(let i=0;i<8;i++){const result=Q.enhance(raw,raw.equipment.helmet,()=>0);assert.ok(result.success);enhanced=result.item;}
 const current=P.normalizeProgress(plain(raw)),item=P.equippedItems(current)[0];assert.equal(current.equipment.helmet,enhanced.id);assert.deepEqual(plain(item.affixes),plain(crafted.affixes));assert.deepEqual(plain(item.special),plain(crafted.special));assert.equal(item.enhancementLevel,8);near(item.basePrimary.health,80*1.45);near(item.primary.health,Math.round(Math.max(80*1.45*1.28,80*1.45+12)*100)/100);
 assert.deepEqual(plain(current.gearCounts),plain(raw.gearCounts));assert.equal(current.level,65);assert.equal(current.xp,33);assert.ok(P.characterStats(current).health>P.characterStats({...current,equipment:{}}).health);
 for(const [id,stat]of [['necklace-silver','strength'],['necklace-agate','innerPower'],['necklace-demonslayer','strength'],['necklace-ward','innerPower']])assert.ok(P.standardItems().find(i=>i.templateId===id&&i.rarity==='Common').primary[stat]>0);
});

test('Lv30 and Lv50 signature sets count separately, use their own 2/4/6/7 bonuses and preserve duplicate-slot protection',()=>{
 const {P,Q}=model(),base={strength:100,innerPower:100,armor:100,magicResist:100,health:100,energy:100,damageReduction:0};
 const pieces=tier=>P.tombSetItems().filter(i=>i.setId==='fighter'&&i.setTier===tier).map(i=>({...i,primary:{},affixes:[]})),low=pieces(30),high=pieces(50);
 for(const tier of [30,50])for(let n=0;n<=7;n++){const s=P.sumStats(base,(tier===30?low:high).slice(0,n)),d=tier===30?2:3;near(s.armor,n>=2?100+d:100);near(s.strength,n>=4?100+d*2:100);near(s.health,n>=6?100+d:100);near(s.damageReduction,n===7?d:0);}
 const mixed=P.sumStats(base,[...low.slice(0,4),...high.slice(4)]);near(mixed.armor,105);near(mixed.strength,104);near(mixed.health,100);near(mixed.damageReduction,0);
 near(P.sumStats(base,[low[0],high[1],high[2],high[3],high[4],high[5],high[6]]).damageReduction,0);
 near(P.sumStats(base,[low[0],low[0]]).armor,100);
 for(const item of P.tombSetItems()){const html=Q.gearHTML(item);assert.match(html,new RegExp('Lv'+item.setTier+'–'+(item.setTier+5)));assert.ok(P.tombSetBonuses(item.setId,item.setTier).every(b=>html.includes('+'+b.value+'%')));}
});

test('crafting stops at75 and uses the same higher materials/amounts throughout40–75; level80+ templates stay locked',()=>{
 const {P,Q}=model(),recipes=Q.craftRecipes();assert.equal(recipes.length,140);assert.equal(Math.max(...recipes.map(r=>r.level)),75);
 for(const slot of P.SLOTS){const group=recipes.filter(r=>r.slot===slot.id&&r.level>=40),inputs=plain(group[0].inputs);assert.ok(group.some(r=>r.level>=70));for(const recipe of group)assert.deepEqual(plain(recipe.inputs),inputs);}
 const p=P.normalizeProgress({version:10,classId:'Fighter',level:105,relz:999999,ranks:{},world:{materials:{'industrial-sandal-5':999,'industrial-copper-5':999}}});
 assert.equal(Q.craftReason(p,'weapon-fighter-70',5,5),'');const item=Q.craft(p,'weapon-fighter-70',5,5,()=>.99);assert.ok(item);
 const before=plain(p);for(const template of P.standardItems().filter(i=>i.rarity==='Common'&&i.requiredLevel>=80)){assert.ok(!recipes.some(r=>r.id===template.templateId));assert.match(Q.craftReason(p,template.templateId,5,5),/Chưa có công thức/);assert.equal(Q.craft(p,template.templateId,5,5),null);}assert.deepEqual(plain(p),before);
});

test('all72 new icons have unique valid cells on four cohesive atlases and all release dependencies include them',()=>{
 const {P,I}=model(),newItems=P.standardItems().filter(i=>i.rarity==='Common'&&i.requiredLevel>=70),seen=new Set(),files=runtimeFiles();assert.equal(newItems.length,72);
 for(const item of newItems){const art=I.get('gear:'+item.templateId);assert.ok(art?.rect);const [x,y,w,h]=art.rect;assert.ok(x>=0&&y>=0&&w>0&&h>0&&x+w<=art.width&&y+h<=art.height);const key=art.atlas+':'+art.index;assert.ok(!seen.has(key));seen.add(key);const icon=I.gear(item);assert.match(icon,/preserveAspectRatio="xMidYMid slice"/);assert.doesNotMatch(icon,/data-item-art-fallback/);assert.match(icon,/item-premium-art/);}
 for(const atlas of ['25','26','27','28']){assert.equal([...seen].filter(i=>i.startsWith(atlas+':')).length,18);const file='assets/item-atlas-'+atlas+'.webp';assert.ok(files.includes(file));const bytes=readFileSync(new URL('../dist/'+file,import.meta.url));assert.equal(bytes.subarray(8,12).toString(),'WEBP');const start=bytes.indexOf(Buffer.from([0x9d,1,0x2a]));assert.ok(start>=0);assert.equal(bytes.readUInt16LE(start+3)&16383,1122);assert.equal(bytes.readUInt16LE(start+5)&16383,1402);}
});

test('tomb enemies, boss, summons and level-based loot remain finite and valid through105',()=>{
 const {W,Q}=model();for(const type of Object.keys(W.FOES))for(const level of [65,66,75,85,95,105]){const stats=W.enemyStats({type,level},0,3);for(const key of ['health','strength','innerPower','armor','magicResist','accuracy','evasion','energy','internalEnergy'])assert.ok(Number.isFinite(stats[key])&&stats[key]>0,type+' '+level+' '+key);}
 for(const grade of ['silver','gold'])assert.ok(Q.tombChestLoot(105,grade,()=>.99).drops.length);assert.ok(Q.tombBattleLoot(105,true,()=>.99).length);assert.ok(Q.equipmentDropPool(105,'Epic').every(i=>i.requiredLevel<=105));
});

const read=h=>JSON.parse(h.window.localStorage.getItem('remnant-character-v4'));
for(const standalone of [false,true])test(`Lv105 character equipment, item bubble, Mustafa shop and locked craft range work (${standalone?'packaged':'modules'})`,()=>{
 const gear='gear-weapon-fighter-100-Common',h=setup({create:false,battle:false,standalone,saved:{version:10,name:'Phục Long',classId:'Fighter',level:105,relz:999999,ranks:{},inventoryVersion:1,gearCounts:{[gear]:1},world:{zoneId:'arragona'},opening:{completed:true,index:4}}});try{
  h.$('#continue-character').click();assert.match(h.$('.profile-progress').textContent,/Cấp tối đa/);h.$(`[data-item="${gear}"]`).click();assert.match(h.$('#equipment-bubble').textContent,/Phục Long Tiên Kiếm/);assert.equal(h.$('#equipment-bubble .item-primary b').textContent,'+129');assert.ok(h.$('#equipment-bubble .item-premium-art svg'));h.$('[data-toggle-equipment]').click();assert.equal(read(h).equipment.weapon,gear);
  const explorer=h.window.RemnantGame.exploration;h.window.RemnantGame.navigate('exploration');explorer.interact('mustafa');for(let i=0;i<100&&h.$('#world-modal').hidden;i++)explorer.step(1);h.$('[data-arch="buy"]').click();const ids=[...h.window.document.querySelectorAll('[data-trade]')].map(b=>b.dataset.trade),catalog=h.progression.standardItems();assert.ok(ids.length>0);assert.ok(ids.some(id=>catalog.find(i=>i.id===id)?.requiredLevel===75));for(const id of ids){const item=catalog.find(i=>i.id===id);assert.ok(item);assert.equal(item.rarity,'Common');assert.ok(item.requiredLevel>=40&&item.requiredLevel<=75);}h.$('#shop-back').click();h.$('[data-arch="craft"]').click();h.$('[data-craft-tab="equipment"]').click();assert.match(h.$('#craft-panel').textContent,/Lv5–75/);assert.ok(h.$('[data-equipment-recipe="weapon-fighter-70"]'));assert.equal(h.$('[data-equipment-recipe="weapon-fighter-80"]'),null);
 }finally{h.dom.window.close();}
});
