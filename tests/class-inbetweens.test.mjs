import test from 'node:test';
import assert from 'node:assert/strict';
import {model} from './model.mjs';
const {ClassMotion:M}=model();
function pose(unit,t){const sample=M.sample(unit,t);return {...sample,joints:M.joints(sample.body)};}
for(const classId of ['Fighter','Paladin','Rogue','Ranger','Warlock','Wizard']){
 test(classId+' keeps continuous joint motion between poses in both directions and both gender packs',()=>{
  for(const gender of ['female','male'])for(const fxRear of [false,true]){
   const u={classId,gender,fxRear,hp:100},pack=M.forUnit(u).pack;
   const idle=pose(u,0),later=pose(u,40);
   assert.equal(idle.frame,later.frame);
   assert.notDeepEqual(idle.joints,later.joints);
   assert.deepEqual(idle.joints.slice(40),later.joints.slice(40));
   for(const skillId of Object.keys(pack.skills)){
    const cast={skillId,start:0,release:200,flight:300,duration:700};
    M.syncCast(u,{id:skillId},cast,pack.bursts?.[skillId]);
    const actor={...u,fxCast:cast},before=JSON.stringify(actor);
    for(let t=0;t<cast.duration;t+=33){
     const f=pose(actor,t);
     assert.ok(f.joints.every(Number.isFinite),skillId);
     assert.ok(f.blend.mix>=0&&f.blend.mix<=1);
     if(f.blend.sheet)assert.ok(f.blend.sheet.startsWith(classId.toLowerCase()+'-'+gender+'-'+(fxRear?'rear':'front')));
     for(let j=0;j<4;j++)for(let i=0;i<4;i++){
      const k=10*j+2*i;
      assert.ok(f.joints[k+2]>f.joints[k]&&f.joints[k+11]>f.joints[k+1]);
     }
    }
    assert.equal(JSON.stringify(actor),before);
   }
   const walking={...u,walk:1,fxStride:.43,fxMoveStart:0};
   assert.equal(M.sample(walking,0).body.gait,0);
   assert.equal(M.sample(walking,200).body.gait,1);
   assert.equal(M.sample({...walking,walk:0,fxMoveStop:200},350).body.gait,0);
   assert.equal(M.sample(walking,200,{still:true}).body,null);
   assert.equal(M.sample({...u,statuses:{freeze:{}}},125).body,null);
  }
 });
}
