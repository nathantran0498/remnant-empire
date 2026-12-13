import test from 'node:test';
import assert from 'node:assert/strict';
import {model} from './model.mjs';
const {Art,CP}=model();
for(const companionId of ['anastasia','bruno','carlia','cynthia','fleurdelys','samaira','zagreus']){
 test(companionId+' breathes, steps, casts and reacts in both views',()=>{
  for(const fxRear of [false,true]){
   const unit={companionId,fxRear,hp:100,team:'hero'};
   const sample=(props,t)=>Art.layout({...unit,...props},0,0,80,t);
   const idle=sample({},0);
   assert.notDeepEqual(idle.joints,sample({},560).joints);
   assert.deepEqual(idle.joints.slice(40),sample({},560).joints.slice(40));
   const stride={fxStride:.2,walk:1};
   // An entire stride is articulated from one drawing. At most one
   // foot leaves the floor, and each leg has a swing and support phase.
   let previous;
   const lifted=new Set();
   for(let i=0;i<=180;i++){
    const frame=sample({walk:1,fxStride:i/90},300);
    assert.equal(frame.blend.mix,0);
    const legs=frame.stride.legs;
    assert.ok(legs.some(leg=>leg[1].dy===0));
    for(let side=0;side<2;side++){
     const shin=legs[side][1];
     if(shin.dy<0)lifted.add(side);
     assert.ok(shin.sole-shin.top+shin.dy>0);
     if(previous)assert.ok(Math.abs(shin.dx-previous[side][1].dx)<2);
    }
    previous=legs;
   }
   assert.equal(lifted.size,2);
   assert.ok(!sample({...stride,fxForcedMove:true},300).stride);
   const stop={fxMoveStop:300,fxStride:.2};
   assert.deepEqual(sample(stop,300).joints,sample(stride,300).joints);
   assert.deepEqual(sample(stop,500).joints,sample({},500).joints);
   for(const props of [{hit:0},{fxDodge:0},{statuses:{stun:{}}}])assert.notDeepEqual(sample(props,100).joints,sample({},100).joints);
   assert.ok(!sample({statuses:{freeze:{}}},100).joints);
   assert.ok(!sample({hp:0},100).joints);
   const styles=new Set();
   for(const skill of [CP.basic(companionId),...CP.nodesFor(companionId).map(n=>CP.ability({},n.id,3))]){
    if(skill.activation==='passive')continue;
    const fxCast={skillId:skill.id,start:0,release:240,flight:300,duration:720};
    for(let t=0;t<720;t+=20){
     const f=sample({fxCast},t);
     assert.ok(f.joints.every(Number.isFinite));
     assert.ok(f.blend.mix>=0&&f.blend.mix<=1);
     if(t===340){assert.equal(f.blend.mix,skill.id==='zagreus-shock'?0:1);styles.add(JSON.stringify(f.joints));}
    }
    assert.deepEqual(sample({fxCast},720).joints,sample({},720).joints);
   }
   assert.ok(styles.size>=2);
  }
 });
}
test('Zagreus raises his charged fist then strikes down without switching to the sword swing',()=>{
 for(const fxRear of [false,true]){
  const unit={companionId:'zagreus',fxRear,team:'hero',hp:100,fxCast:{skillId:'zagreus-shock',start:0,release:240,flight:300,duration:720}};
  const sample=t=>Art.layout(unit,0,0,80,t);
  const high=sample(240),low=sample(540);
  assert.ok(high.fist.energy>.9);
  assert.ok(low.fist.y>high.fist.y+90);
  for(let t=0;t<720;t+=15)assert.equal(sample(t).blend.mix,0);
  assert.ok(!sample(720).fist);
 }
});

test('Sativa faces travel, plants the supporting boot and casts toward the selected side',()=>{
 for(const fxRear of [false,true])for(const fxFacing of [-1,1]){
  const frame=(props={},t=0)=>Art.layout({companionId:'sativa',hp:100,fxFacing,fxRear,...props},0,0,80,t);
  const at=(f,name,x,y)=>{
   const [a,b,u,v,k=1]=f.parts.find(p=>p.name===name).pose;
   return [(a*x-b*k*y+u-f.pivot)*f.scale*f.m.facing,(b*x+a*k*y+v-f.baseline)*f.scale];
  };
  const idle=frame();
  assert.equal(idle.m.facing,-fxFacing);
  assert.notDeepEqual(idle.parts,frame({},650).parts);
  for(const props of [{hit:0},{fxDodge:0},{statuses:{stun:{turns:1}}}])
   assert.notDeepEqual(frame(props,110).parts,frame({},110).parts);
  for(let i=0;i<2;i++){
   const boot=q=>at(frame({walk:1,fxStride:(i*.5+q)*1.52/2.2}),'boot'+i,183,471);
   const start=boot(.02),end=boot(.36);
   assert.ok(Math.abs(start[1]-end[1])<.001);
   assert.ok(Math.abs((end[0]-start[0])*fxFacing+.34*1.52*60)<2);
   assert.ok(boot(.7)[1]<start[1]-4);
  }
  for(const s of [CP.basic('sativa'),...CP.nodesFor('sativa').map(n=>CP.ability({},n.id,3))]){
   if(s.activation==='passive')continue;
   const fxCast={skillId:s.id,start:0,release:240,flight:300,duration:720};
   const palm=f=>at(f,'hand',133,fxRear?122:241)[0];
   const cast=frame({fxCast},300);
   assert.ok((palm(cast)-palm(idle))*fxFacing>0,s.id);
   assert.deepEqual(frame({fxCast},720).parts,frame({},720).parts);
  }
 }
});

test('Wrathnar plants both boots, faces travel and keeps the axe in hand in both views',()=>{
 for(const fxRear of [false,true])for(const fxFacing of [1,-1]){
  const sample=(props={},now=0)=>Art.layout({companionId:'wrathnar',hp:100,fxRear,fxFacing,...props},0,0,80,now);
  const point=(f,name,x,y)=>{
   const [a,b,u,v,k=1]=f.parts.find(p=>p.name===name).pose;
   return [(a*x-b*k*y+u-222)*f.scale*f.m.facing,(b*x+a*k*y+v-f.baseline)*f.scale];
  };
  const idle=sample();
  assert.equal(idle.m.facing,fxRear?-fxFacing:fxFacing);
  for(const props of [{hit:0},{fxDodge:0},{statuses:{stun:{turns:1}}},{}])
   assert.notDeepEqual(sample(props,110).parts,idle.parts);
  for(const i of [0,1]){
   const boot=q=>point(sample({walk:1,fxStride:(q+i*.5)*1.65/2.2}),i?'boot':'backBoot',fxRear?(i?289:161):(i?151:281),400);
   assert.ok(Math.abs(boot(.33)[0]-boot(.03)[0]+fxFacing*.3*1.65*60)<1);
   assert.ok(boot(.69)[1]<boot(.03)[1]-4);
  }
  for(const skill of [CP.basic('wrathnar'),...CP.nodesFor('wrathnar').map(n=>CP.ability({},n.id,4))]){
   if(skill.activation==='passive')continue;
   const fxCast={skillId:skill.id,start:0,release:240,flight:300,duration:800};
   for(let t=0;t<800;t+=20){
    const f=sample({fxCast},t),hand=point(f,'elbow',fxRear?311:132,115);
    const axe=point(f,'axe',132,115);
    assert.ok(Math.hypot(hand[0]-axe[0],hand[1]-axe[1])<.01);
    assert.ok(f.parts.every(part=>part.pose.every(Number.isFinite)));
   }
   assert.deepEqual(sample({fxCast},800).parts,sample({},800).parts);
  }
  const jump={wrathMotion:{from:{x:2,y:1},to:{x:4,y:3},start:0,duration:320,projection:.8}};
  const mid=sample(jump,160);
  assert.ok(mid.m.lift<0);assert.equal(mid.groundY,mid.groundX*.8);
  assert.ok(sample(jump,320).m.lift===0);
 }
});
