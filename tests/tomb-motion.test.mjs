import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {model,plain} from './model.mjs';
import {runtimeHasAsset} from './runtime-assets.mjs';

const types=['tombDigger','tombMage','tombBrawler','tombThief','tattankhamun','tombMummy'];
test('Cổ Mộ: six frames per action, stable foot anchors and independent reactions',()=>{
 const {F,Art,W,N,V,C}=model();
 const metadata=JSON.parse(readFileSync(new URL('../dist/actor-atlas.json',import.meta.url)));
 for(const type of types){
  const stats=W.enemyStats({type,level:40}),unit=C.makeActor(stats,{...stats,id:type,team:'enemy'});
  const {clip,sheet}=F.forUnit(unit),atlas=Art.ATLAS[sheet];
  assert.equal(sheet,'crypt-'+type);
  assert.ok(runtimeHasAsset('actor-'+sheet+'.webp'));
  assert.deepEqual(plain(atlas),metadata[sheet]);
  assert.equal(atlas.rects.length,48);
  for(const [x,y,w,h,,ty] of atlas.rects){
   assert.ok(w>20&&h>40&&x>=0&&y>=0&&x+w<=atlas.width&&y+h<=atlas.height);
   assert.equal(y+h-ty,atlas.baseline);
  }
  const rows=Array.from({length:8},()=>new Set());
  const record=(time,state)=>{
   const sample=F.sample(unit,time,{state});
   assert.equal(sample.frames,48);
   rows[sample.row].add(sample.frame);
  };
  for(let j=0;j<6;j++){
   record(j*clip.idleMs,'idle');
   unit.walk=1;unit.fxStride=(j+.5)/(6*clip.pace);record(0,'walk');unit.walk=0;
   unit.hit=100;record(100+j*40,'hit');
   unit.statuses.stun={turns:1};record(j*180,'frozen');
   unit.statuses.freeze={turns:1};
   assert.equal(F.sample(unit,j*180,{state:'frozen'}).frame,0);
   delete unit.statuses.stun;delete unit.statuses.freeze;
  }
  for(const [index,skill] of N.kit(unit).entries()){
   const visual=V.describe(skill,unit),release=V.duration(visual,'cast'),flight=V.duration(visual,'travel');
   unit.fxCast={start:1000,release,flight,duration:release+flight+V.duration(visual,'recover'),skillId:skill.id};
   const before=plain(unit);
   for(let t=0;t<unit.fxCast.duration;t+=8){
    assert.equal(F.sample(unit,1000+t).row,index+2);
    record(1000+t,'attack');
   }
   assert.equal(F.sample(unit,1100,{still:true}).frame,0);
   assert.deepEqual(plain(unit),before);
  }
  for(const [i,row] of rows.entries())assert.equal(row.size,6,type+' '+clip.names[i]);
 }
});
test('Isaac reads his map only inside the tomb',()=>{
 const {F}=model(),npc={kind:'npc',id:'isaac-tomb'};
 assert.equal(new Set(Array.from({length:6},(_,i)=>F.sample(npc,i*540).frame)).size,6);
 assert.ok(runtimeHasAsset('actor-crypt-isaac-tomb.webp'));
 for(const id of ['isaac','tombChest','arch'])assert.equal(F.sample({...npc,id},0),null);
});
