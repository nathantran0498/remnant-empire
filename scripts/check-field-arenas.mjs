import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';
import {model} from './model.mjs';

const {W,A,WorldArt}=model();
const manifest=readFileSync('dist/ROTE.html','utf8');
const preserved={'west-relay':'west-road','east-coast':'coast-strand','south-outskirts':'south-court'};
for(const [zone,id] of Object.entries(preserved))assert.equal(A.chooseForZone(zone),id);
const fields=Object.values(W.ZONES).filter(z=>z.encounters?.length&&!z.dungeon&&!preserved[z.id]);
assert.deepEqual(Object.keys(A.FIELD_IDS).sort(),fields.map(z=>z.id).sort());

// Use the combat grid and foot padding. A diagonal cannot cross closed corners,
// so four-neighbour connectivity also covers every legal diagonal step.
function connected({id,width,height,obstacles}){
 const stride=width*4+1,free=new Set();
 for(let y=3;y<=height*4-3;y++)for(let x=2;x<=width*4-2;x++){
  if(!A.blocksPoint(obstacles,{x:x/4,y:y/4},.35))free.add(y*stride+x);
 }
 const origin=free.values().next().value,queue=[origin];
 assert.ok(free.delete(origin),id);
 for(const p of queue)for(const d of [-1,1,-stride,stride])if(free.delete(p+d))queue.push(p+d);
 assert.equal(free.size,0,id+' has unreachable cells');
}
const layouts=new Set(),paintings=new Set();
for(const [zone,ids] of Object.entries(A.FIELD_IDS)){
 assert.ok(ids.length>=2&&ids.length<=3,zone);
 const shapes=new Set();
 for(const [index,id] of ids.entries()){
  assert.equal(A.chooseForZone(zone,()=>(index+.5)/ids.length),id);
  const layout=A.get(id),{width,height,sheet,panel,obstacles}=layout;
  assert.ok(!layouts.has(id)&&width>=26&&width<=30&&height>=18&&height<=20,id);
  layouts.add(id);
  assert.ok([0,1].includes(panel)&&layout.textures.includes(sheet));
  assert.ok(manifest.includes('id="world-texture-'+sheet+'" data-src="assets/'+sheet+'.webp"'),sheet);
  assert.ok(statSync('dist/assets/'+sheet+'.webp').size>0);
  paintings.add(sheet+panel);
  assert.deepEqual(A.battleFloor(layout,true),A.battleFloor(layout,false));
  const props=obstacles.filter(o=>!o.baked);
  shapes.add(JSON.stringify(props.map(o=>[o.x,o.y,o.w,o.h,o.r])));
  for(const o of props){
   const x=o.x+(o.w||0)/2,foot=o.y+(o.h||0);
   assert.ok(A.blocksPoint([o],{x,y:o.y+(o.h||0)/2}),id);
   const behind={x,y:o.y-(o.r||0)-.5},front={x,y:foot+(o.r||0)+.5};
   for(const p of [behind,front])assert.ok(!A.blocksPoint([o],p,.35));
   assert.equal(A.depth(o),foot);
   assert.ok(WorldArt.sceneryOpacity(o,[{x,y:foot-.45,hp:1}])<1,id+' must fade '+o.type);
   assert.equal(WorldArt.sceneryOpacity(o,[front]),1);
   assert.equal(WorldArt.sceneryOpacity(o,[{x,y:foot-.45,hp:0}]),1);
   assert.ok(behind.y<A.depth(o)&&front.y>A.depth(o));
   assert.ok(!A.clearSpawn(layout,{x,y:foot}));
  }
  connected(layout);
  if(zone==='irrowa'){
   // Keep the first approach to a wolf clear on both tutorial rolls.
   for(let i=0;i<=60;i++)assert.ok(!A.blocksPoint(obstacles,
    {x:width/2-5.5+i/10,y:height/2+1.5-i/24},.35),id);
  }
 }
 assert.equal(shapes.size,ids.length,zone);
}
console.log('Exploration arenas:',layouts.size,'layouts,',paintings.size,'paintings, connected routes and depth checks passed.');
// Exercise the same clipped draw pass across hand-authored and generated maps.
let masked=0;
for(const zone of Object.values(W.ZONES).filter(z=>z.clipActor)){
 const g={globalAlpha:1,save(){this.saved=this.globalAlpha;},restore(){this.globalAlpha=this.saved;},
  beginPath(){},rect(){},moveTo(){},lineTo(){},quadraticCurveTo(){},closePath(){},clip(rule){assert.equal(rule,'evenodd');}};
 let faded=false;
 const {width,height}=W.dimensions(zone);
 for(let y=.5;y<height&&!faded;y+=.5)for(let x=.5;x<width&&!faded;x+=.5){
  zone.clipActor(g,{x,y},()=>{assert.equal(g.globalAlpha,.68);faded=true;});
  assert.equal(g.globalAlpha,1);
 }
 assert.ok(faded,zone.id+' never draws behind a foreground mask');
 masked++;
}
console.log('Foreground masks:',masked,'maps with translucent silhouettes and restored opacity.');
