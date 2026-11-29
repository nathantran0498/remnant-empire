import {openLocations} from './helpers.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {model,plain} from './model.mjs';
import {setup} from './helpers.mjs';

test('every catalog item has explicit artwork, all rarity/crafted variants share the right template and quest aliases remain consistent',()=>{
 const {I,P,Q,W,J,R}=model(),artKeys=new Set(I.keys),cells=new Set();assert.equal(artKeys.size,169);
 for(const key of I.keys){const art=I.get(key);assert.ok(art);assert.ok(art.index>=0&&art.index<16);cells.add(`${art.atlas}:${art.index}`);assert.doesNotMatch(I.html(key),/data-item-art-fallback/);assert.match(I.html(key),/aria-hidden="true"/);}assert.equal(cells.size,169);
 const gear=P.standardItems();assert.equal(gear.length,756);assert.equal(new Set(gear.map(i=>i.templateId)).size,126);for(const item of gear){assert.ok(I.get('gear:'+item.templateId));assert.equal(I.gear({...item,id:item.id+'~craft-42-12345678'}),I.gear(item));assert.ok(Q.gearHTML(item).includes(I.gear(item)));}
 for(const [id,material]of Object.entries(W.MATERIALS)){assert.ok(I.get('material:'+id));assert.ok(Q.materialDetails(id,material).includes(I.material(id)));}
 for(const id of Object.keys(Q.ITEMS)){assert.ok(I.get('consumable:'+id));assert.ok(Q.itemHTML(id).includes(I.consumable(id)));assert.equal(R.skillIconHTML(Q.ability({itemLoadout:[id]},0)),I.consumable(id));}
 for(const d of Object.values(J.DEFINITIONS))if(d.questItem)assert.ok(I.get('quest:'+d.questItem.id),d.questItem.id);
 assert.equal(I.quest('rear-intel-fragment'),I.quest('intel-fragment'));assert.equal(I.quest('rear-strange-spore'),I.quest('strange-spore'));
 assert.match(I.html('missing-item'),/data-item-art-fallback/);
});

test('all item atlases are WebP files and are embedded in the standalone HTML',()=>{
 const html=readFileSync(new URL('../dist/Remnant-of-the-Empire.html',import.meta.url),'utf8');
 const styles=readFileSync(new URL('../dist/style.css',import.meta.url),'utf8');
 const files=new Set([...styles.matchAll(/url\((item-atlas-\d+\.webp)\)/g)].map(match=>match[1]));
 const {I}=model();
 for(const key of I.keys)assert.ok(files.has(`item-atlas-${I.get(key).atlas}.webp`),key);
 for(const file of files){
  const bytes=readFileSync(new URL(`../dist/assets/${file}`,import.meta.url));
  assert.equal(bytes.toString('ascii',0,4),'RIFF');
  assert.equal(bytes.toString('ascii',8,12),'WEBP');
  assert.ok(html.includes(bytes.toString('base64')),file);
 }
 assert.doesNotMatch(html,/url\(item-atlas-\d+\.webp\)/);
});
function fixture(){const {P,W,J}=model(),items=P.standardItems(),weapon=items.find(i=>i.templateId==='weapon-fighter-10'&&i.rarity==='Epic'),armor=items.find(i=>i.templateId==='armor-heavy-15'&&i.rarity==='Rare');const p=P.normalizeProgress({version:10,inventoryVersion:1,name:'Minh Hoạ',classId:'Fighter',level:30,relz:999999,ranks:{'fighter-strike':1},gearCounts:{[weapon.id]:2,[armor.id]:1},equipment:{weapon:weapon.id},consumables:{heal:5,energy:4},itemLoadout:['heal','energy',null,null],opening:{completed:true,index:4},world:W.normalize({zoneId:'solgaard',materials:Object.fromEntries(Object.keys(W.MATERIALS).map(id=>[id,12]))})});for(const id of [...J.CHAIN,...J.SUPPLY_CHAIN,...J.FOREST_CHAIN,...J.REAR_CHAIN.slice(0,4)])p.quests.entries[id]={status:'completed',completed:1,count:J.DEFINITIONS[id].required};p.quests.entries['rear-spores']={status:'active',count:2,completed:0};return {p:plain(p),weapon,armor};}
function walk(h,id){h.window.RemnantGame.exploration.interact(id);for(let i=0;i<60;i++)h.window.RemnantGame.exploration.step(1);}
for(const standalone of [false,true])test(`item art stays consistent across character, bag, shop, forge, quest rewards and combat medicine (${standalone?'standalone':'modules'})`,async()=>{
 const {p,weapon}=fixture(),h=setup({create:false,battle:false,saved:p,standalone});try{
 h.$('#continue-character').click();assert.ok(h.$(`[data-equipment-slot="weapon"] [data-item-art="gear:${weapon.templateId}"]`));assert.ok(h.$('[data-equipment-slot="weapon"] .equipped-dot'));
 h.$(`[data-item="${weapon.id}"]`).click();assert.ok(h.$(`#equipment-bubble [data-item-art="gear:${weapon.templateId}"]`));
 h.$('[data-view="inventory"]').click();for(const avatar of h.window.document.querySelectorAll('#inventory-grid .bag-avatar'))assert.ok(avatar.querySelector('.item-art'));assert.ok(h.$('[data-bag-item="quest:rear-strange-spore"] [data-item-art="quest:strange-spore"]'));assert.ok(h.$('#item-loadout [data-item-art="consumable:heal"]'));
 openLocations(h);h.$('[data-region="solgaard"]').click();h.$('[data-zone="solgaard"]').click();walk(h,'harrington');h.$('[data-harrington="buy"]').click();assert.equal(h.window.document.querySelectorAll('.shop-avatar .item-art').length,6);const potion=h.$('.shop-avatar');potion.focus();assert.ok(h.$('#game-tooltip-content [data-item-art="consumable:heal"]'));h.$('#shop-exit').click();
 walk(h,'arch');h.$('[data-arch="buy"]').click();assert.equal(h.window.document.querySelectorAll('.shop-avatar .item-art').length,82);h.$('#shop-back').click();h.$('[data-arch="craft"]').click();h.$('[data-combine-recipe="industrial-wood-1"]').click();assert.ok(h.$('.craft-input-slot [data-item-art="material:wood"]'));assert.ok(h.$('.craft-output [data-item-art="material:industrial-wood-1"]'));
 h.$('[data-craft-tab="equipment"]').click();h.$('[data-equipment-recipe="weapon-fighter-10"]').click();assert.ok(h.$('.craft-chance-name [data-item-art="gear:weapon-fighter-10"]'));assert.ok(h.$('.craft-selected-materials [data-item-art="material:industrial-wood-1"]'));h.$('#craft-exit').click();
 walk(h,'von');h.$('[data-npc-quest="irrawaThreat"]').click();assert.ok(h.$('.quest-reward [data-item-art="reward:relz"]'));assert.ok(h.$('.quest-reward [data-item-art="reward:xp"]'));h.$('#close-quest-dialog').click();h.$('#close-world-modal').click();
 h.window.RemnantGame.navigate('battle');await h.ready();assert.ok(h.$('[data-id="item-0"] [data-item-art="consumable:heal"]'));assert.ok(h.$('[data-id="item-1"] [data-item-art="consumable:energy"]'));
 const after=JSON.parse(h.window.localStorage.getItem('remnant-character-v4'));for(const key of ['gearCounts','equipment','consumables','itemLoadout','relz','ranks'])assert.deepEqual(after[key],p[key],key+' unchanged by viewing art');assert.equal(h.window.document.querySelector('[data-item-art-fallback]'),null);
 }finally{h.window.close();}
});
