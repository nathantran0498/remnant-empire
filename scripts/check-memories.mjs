import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {model} from './model.mjs';
import {runtimeFiles} from './runtime-assets.mjs';
import '../dist/memory-scenes.js';

import '../dist/boss-intro.js';
import '../dist/companion-stories.js';

const {J,W,P,CP,Tower}=model();
const films=globalThis.RemnantMemoryScenes;
const chains=Object.entries(J.CHAINS).sort((a,b)=>a[1].number-b[1].number);
const html=readFileSync(new URL('../dist/ROTE.html',import.meta.url),'utf8');
const files=new Set(runtimeFiles());
const used=new Set();
assert.equal(Object.keys(films).length,chains.length-1);
for(const [i,[key,chain]] of chains.entries()){
 const film=films[key],last=chain.ids.at(-1);
 assert.equal(J.DEFINITIONS[last].type,'main');
 if(i===chains.length-1){
  assert.equal(film,undefined,'The unfinished arc must not play a teaser');
  break;
 }
 assert.equal(film.next,chains[i+1][0],key);
 assert.equal(J.DEFINITIONS[chains[i+1][1].ids[0]].previous,last,key);
 checkFilm(film,key);
}
function checkFilm(film,key){
 if(film.scenes){
  assert.equal(film.scenes.length,6,key);
  for(const [speaker,line,kind,x,y] of film.scenes){
   assert.ok(speaker&&line&&kind&&x>=0&&x<=1&&y>=0&&y<=1,key);
  }
 }
 const start='<template id="'+film.library+'">';
 const body=html.split(start)[1]?.split('</template>')[0];
 assert.ok(body,key);
 assert.equal((body.match(/<img /g)||[]).length,film.scenes?1:3,key);
 assert.deepEqual([...body.matchAll(/data-bus="(\w+)"/g)].map(m=>m[1]).sort(),['ambient','music']);
 for(const [,file] of body.matchAll(/src="([^"]+)"/g)){
  assert.ok(files.has(file)&&!used.has(file),file);
  used.add(file);
 }
}
const intros=globalThis.RemnantBossIntro;
globalThis.RemnantWorld=W;
const bosses=new Set([...Tower.bosses,...Object.values(W.MINIBOSSES).map(b=>b.members.find(m=>W.FOES[m.type].rank==='miniboss').type),
 ...Object.values(W.ZONES).map(z=>z.dungeon?.boss).filter(Boolean)]);
assert.deepEqual(Object.keys(intros.stories).sort(),[...bosses].sort());
let player={name:'Watcher',classId:'Fighter',level:65,version:10};
for(const id of bosses){
 const unit=W.enemyStats({type:id,level:65},0,1);
 const film=intros.encounter(unit,'Test',player,false);
 assert.equal(film.id,id);
 assert.equal(film.title,id==='goldHorn'?'Kim Giác & Ngân Giác':W.FOES[id].name);
 assert.equal(film.canSkip,false);
 assert.ok(intros.remember(player,id));
 assert.ok(!intros.remember(player,id));
 player=P.normalizeProgress(JSON.parse(JSON.stringify(player)));
 assert.equal(intros.encounter(unit,'Test',player,true).canSkip,true);
 assert.equal(intros.encounter(unit,'Test',{},true).canSkip,false);
 checkFilm({...intros.stories[id],library:'memory-'+id},id);
}
const stories=globalThis.RemnantCompanionStories;
assert.deepEqual(Object.keys(stories).sort(),Object.keys(CP.CATALOG).sort());
for(const [id,story] of Object.entries(stories)){
 assert.ok(story.name&&story.scenes&&CP.CATALOG[id].role,id);
 checkFilm({...story,library:'memory-ally-'+id},id);
 const hero={name:'Recruit',level:5,classId:'Fighter',companionTokens:0};
 assert.equal(CP.unlock(hero,id),false);
 hero.companionTokens=2;
 assert.equal(CP.unlock(hero,id),true);
 assert.equal(CP.unlock(hero,id),false);
 assert.equal(hero.companionTokens,1);
 assert.equal(CP.state(hero,id).unlocked,true);
}
console.log('Recruitment films OK · '+Object.keys(stories).length+' companions');
console.log('Memories OK · '+Object.keys(films).length+' endings · '+bosses.size+' boss intros · '+used.size+' assets · '+chains.at(-1)[0]+' reserved');
