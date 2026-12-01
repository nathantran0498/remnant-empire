import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {model,plain} from './model.mjs';
import {setup} from './helpers.mjs';

const {P,Q,R,I,W}=model();
const weapon='gear-weapon-fighter-5-Common';
const higher='gear-weapon-fighter-20-Epic';
const fixture=(gearCounts={[weapon]:2,[higher]:1},equipment={weapon})=>P.normalizeProgress({version:10,name:'Lò Rèn',classId:'Fighter',level:65,relz:100000,ranks:{},gearCounts,equipment,opening:{completed:true,index:4},world:W.normalize({zoneId:'solgaard'})});
function upgrade(p,id,level){for(let n=0;n<level;n++){const result=Q.enhance(p,id,()=>0);assert.ok(result?.success);id=result.item.id;}return P.ownedItems(p).find(i=>i.id===id);}
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} != ${b}`);

test('all 12 enhancement tiers have the exact costs, success probabilities and non-compounding rarity-based primary stats',()=>{
 const multipliers=[1,1.03,1.06,1.09,1.12,1.16,1.2,1.24,1.28,1.32,1.36,1.4,1.44];
 const minimums=[0,1,2,3,4,6,8,10,12,14,16,18,20];
 assert.deepEqual(plain(P.ENHANCEMENT_LEVELS.map(s=>s.cost)),[0,25,45,70,100,130,165,200,250,375,500,750,1000]);
 assert.deepEqual(plain(P.ENHANCEMENT_LEVELS.map(s=>s.chance)),[0,100,95,90,85,80,70,55,35,17,10,6.5,3]);
 const catalog=plain([...P.standardItems(),...P.tombSetItems()]);
 for(const item of [...P.standardItems(),...P.tombSetItems()])for(let level=0;level<=12;level++){
  const next=Q.enhancementPreview(item,level);for(const [key,value]of Object.entries(item.primary))near(next.primary[key],R.round2(Math.max(value*multipliers[level],value+(P.RATE_KEYS.has(key)?minimums[level]*.05:minimums[level]))));
  assert.deepEqual(plain(next.affixes),plain(item.affixes));assert.deepEqual(plain(next.special),plain(item.special));
 }
 assert.deepEqual(plain([...P.standardItems(),...P.tombSetItems()]),catalog);
 for(let level=1;level<=12;level++)near(P.enhancementPrimary({critChance:.01},level).critChance,R.round2(.01+minimums[level]*.05));
});

test('a worn copy splits out of a stack, updates real character stats, preserves affixes, and survives every save roundtrip',()=>{
 const p=fixture(),base=P.ownedItems(p).find(i=>i.id===weapon),oldStats=P.characterStats(p);let id=weapon,spent=0;
 for(let level=1;level<=12;level++){
  const result=Q.enhance(p,id,()=>0);assert.ok(result.success);spent+=P.ENHANCEMENT_LEVELS[level].cost;id=result.item.id;
  assert.equal(result.item.enhancementLevel,level);assert.equal(p.gearCounts[weapon],1);assert.equal(p.gearCounts[id],1);assert.equal(p.equipment.weapon,id);assert.equal(p.relz,100000-spent);
  assert.deepEqual(plain(result.item.primary),plain(Q.enhancementPreview(base,level).primary));
  const reloaded=P.normalizeProgress(plain(p));assert.deepEqual(plain(reloaded.gearCounts),plain(p.gearCounts));assert.deepEqual(plain(reloaded.equipment),plain(p.equipment));
  near(P.characterStats(reloaded).strength,P.characterStats(p).strength);
 }
 assert.ok(P.characterStats(p).strength>oldStats.strength);const before=plain(p);assert.equal(Q.enhance(p,id,()=>0),null);assert.match(Q.enhanceReason(p,id),/tối đa/);assert.deepEqual(plain(p),before);
 const crafted=P.rollCraftedItem(p,P.standardItems().find(i=>i.id===higher),()=>.1234);p.gearCounts[crafted.id]=1;p.craftSerial=crafted.craftSerial;
 const enhanced=upgrade(p,crafted.id,5),reloaded=P.normalizeProgress(plain(p)),item=P.ownedItems(reloaded).find(i=>i.id===enhanced.id);
 assert.equal(item.enhancementBaseId,crafted.id);assert.deepEqual(plain(item.affixes),plain(crafted.affixes));assert.deepEqual(plain(item.special),plain(crafted.special));assert.equal(item.craftSerial,crafted.craftSerial);
 assert.equal(P.enhancedItem(`${enhanced.id}~enh-2-1`),null);assert.equal(P.enhancedItem(`${weapon}~enh-1-13`),null);
});

test('failed rolls spend only the published fee; invalid inputs and insufficient money leave inventory and wallet untouched',()=>{
 for(let level=2;level<=12;level++){
  const p=fixture(),item=upgrade(p,weapon,level-1),before=plain(p),step=P.ENHANCEMENT_LEVELS[level];
  const failed=Q.enhance(p,item.id,()=>step.chance/100);assert.equal(failed.success,false);assert.equal(p.relz,before.relz-step.cost);assert.deepEqual(plain(p.gearCounts),before.gearCounts);assert.deepEqual(plain(p.equipment),before.equipment);
  const succeeds=Q.enhance(p,item.id,()=>step.chance/100-1e-7);assert.equal(succeeds.success,true);
 }
 for(const random of [()=>NaN,()=>Infinity,()=>-1,()=>1]){const p=fixture(),before=plain(p);assert.equal(Q.enhance(p,weapon,random),null);assert.deepEqual(plain(p),before);}
 const p=fixture();p.relz=24;const before=plain(p);assert.equal(Q.enhance(p,weapon,()=>0),null);assert.equal(Q.enhance(p,'missing',()=>0),null);assert.deepEqual(plain(p),before);
});

test('transfer costs exactly 1000, takes one level from +7 onward, accepts only matching +0 gear and preserves both items and their rolls',()=>{
 for(const level of [1,6,7,10,12]){
  const p=fixture(),source=upgrade(p,weapon,level),target=P.ownedItems(p).find(i=>i.id===higher),money=p.relz,result=Q.transferEnhancement(p,source.id,target.id);
  assert.equal(result.level,level-(level>=7?1:0));assert.equal(p.relz,money-1000);assert.equal(p.gearCounts[weapon],2);assert.equal(p.gearCounts[source.id],undefined);assert.equal(p.gearCounts[higher],undefined);assert.equal(p.equipment.weapon,weapon);
  assert.deepEqual(plain(result.target.affixes),plain(target.affixes));assert.deepEqual(plain(result.target.special),plain(target.special));assert.deepEqual(plain(result.target.primary),plain(Q.enhancementPreview(target,result.level).primary));
  const again=P.normalizeProgress(plain(p));assert.equal(P.ownedItems(again).find(i=>i.id===result.target.id).enhancementLevel,result.level);
 }
 const p=fixture(),source=upgrade(p,weapon,7),already=upgrade(p,higher,1),helmet=P.standardItems().find(i=>i.slot==='helmet');p.gearCounts[helmet.id]=1;
 for(const target of [source.id,already.id,helmet.id,'missing']){const before=plain(p);assert.equal(Q.transferEnhancement(p,source.id,target),null);assert.deepEqual(plain(p),before);}
 p.relz=999;const before=plain(p);assert.equal(Q.transferEnhancement(p,source.id,weapon),null);assert.deepEqual(plain(p),before);
});

test('worn transfer targets stay equipped, signature bonuses survive, and enhanced gear remains sellable/disassemblable with no duplicate copies',()=>{
 const p=fixture(),source=upgrade(p,weapon,10);p.equipment.weapon=higher;const result=Q.transferEnhancement(p,source.id,higher);assert.equal(p.equipment.weapon,result.target.id);
 assert.ok(P.characterStats(p).strength>R.statsFor('Fighter',p.level).strength);delete p.equipment.weapon;
 assert.ok(Q.sell(p,'gear:'+result.target.id));assert.equal(P.quantity(p,result.target.id),0);
 const item=upgrade(p,weapon,5);delete p.equipment.weapon;assert.ok(Q.disassemble(p,item.id,()=>0));assert.equal(P.quantity(p,item.id),0);
 const set=P.tombSetItems().find(i=>i.slot==='weapon'&&i.classes.includes('Fighter'));p.gearCounts[set.id]=1;const enhanced=upgrade(p,set.id,12);assert.equal(enhanced.setId,set.setId);assert.equal(enhanced.artTemplateId,set.artTemplateId);
 for(const [level,color]of [[1,null],[5,'white'],[7,'green'],[9,'blue'],[11,'violet'],[12,'gold']]){const icon=I.gear({...enhanced,enhancementLevel:level});assert.match(icon,new RegExp(`data-enhancement="${level}"`));if(color)assert.match(icon,new RegExp('enhancement-'+color));else assert.doesNotMatch(icon,/enhancement-glow/);}
});

const read=h=>JSON.parse(h.window.localStorage.getItem('remnant-character-v4'));
function visit(h,vendor){const explorer=h.window.RemnantGame.exploration;h.window.RemnantGame.navigate('exploration');explorer.interact(vendor);for(let i=0;i<100&&h.$('#world-modal').hidden;i++)explorer.step(1);assert.ok(h.$('[data-arch="enhance"]'));assert.equal(h.$('[data-arch="socket"]'),null);h.$('[data-arch="enhance"]').click();}
for(const standalone of [false,true])test(`smith enhancement/transfer UI persists equipped copies, cancels safely and returns to dialogue (${standalone?'packaged':'modules'})`,()=>{
 const h=setup({create:false,battle:false,standalone,saved:plain(fixture())});try{
  let hero;const C=h.window.RemnantCombat,make=C.makeActor;C.makeActor=(...args)=>{const actor=make(...args);if(actor.id==='hero')hero=actor;return actor;};h.$('#continue-character').click();visit(h,'arch');assert.equal(h.$('[data-enhancement-tab="enhance"]').getAttribute('aria-selected'),'true');assert.match(h.$('.shop-wallet').textContent,/Relz/);
  h.$(`[data-enhancement-item="${weapon}"]`).click();assert.match(h.$('.enhancement-stats').textContent,/Sức mạnh/);assert.match(h.$('.enhancement-terms').textContent,/100%.*25 Relz/);assert.doesNotMatch(h.$('.enhancement-menu').textContent,/tối thiểu|103%|0\.05%/);
  const first=h.$('#enhancement-submit');h.window.Math.random=()=>0;first.click();const once=read(h);first.click();assert.deepEqual(read(h),once);assert.equal(once.relz,99975);let source=once.equipment.weapon;assert.match(source,/~enh-/);assert.equal(hero.baseStats.strength,h.window.RemnantProgression.characterStats(once).strength);
  h.$('[data-enhancement-tab="transfer"]').click();h.$(`[data-enhancement-item="${source}"]`).click();assert.equal(h.$(`[data-enhancement-item="${source}"]`),null);h.$(`[data-enhancement-item="${higher}"]`).click();h.$('#enhancement-submit').click();const before=read(h);h.$('#enhancement-cancel').click();assert.deepEqual(read(h),before);h.$('#enhancement-submit').click();const confirm=h.$('#enhancement-confirm');confirm.click();const after=read(h);confirm.click();assert.deepEqual(read(h),after);assert.equal(after.relz,before.relz-1000);assert.equal(after.equipment.weapon,weapon);assert.equal(after.gearCounts[weapon],2);assert.equal(hero.baseStats.strength,h.window.RemnantProgression.characterStats(after).strength);
  const upgraded=Object.keys(after.gearCounts).find(id=>id.startsWith(higher+'~enh-'));assert.ok(upgraded);h.$('#enhancement-back').click();assert.ok(h.$('[data-arch="enhance"]'));h.$('[data-arch="exit"]').click();h.window.RemnantGame.navigate('inventory');assert.ok(h.$(`[data-bag-item="gear:${upgraded}"] .enhanced-item[data-enhancement="1"]`));
  const reloaded=h.window.RemnantProgression.normalizeProgress(after);assert.ok(reloaded.gearCounts[upgraded]);
 }finally{h.dom.window.close();}
});

test('Mustafa shares the forge service and responsive visuals use animated colored borders with reduced-motion support',()=>{
 const p=fixture();p.world=W.normalize({zoneId:'arragona'});const h=setup({create:false,battle:false,saved:plain(p)});try{h.$('#continue-character').click();visit(h,'mustafa');assert.match(h.$('.enhancement-menu .eyebrow').textContent,/MUSTAFA/);h.$('#enhancement-back').click();assert.ok(h.$('[data-arch="enhance"]'));}finally{h.dom.window.close();}
 const css=readFileSync(new URL('../dist/style.css',import.meta.url),'utf8');assert.match(css,/enhancement-orbit 3s linear infinite/);assert.match(css,/prefers-reduced-motion:reduce[^]*enhancement-spark/);assert.match(css,/@media\(max-width:760px\)[^]*enhancement-layout/);
});
