import assert from 'node:assert/strict';
import {model} from './model.mjs';
import '../dist/town-life.js';

const {W,Art,Q,P}=model(),city=W.generateZone('tebacia',124),west=W.generateZone('west-relay',654);
assert.deepEqual([city.width,city.height,city.encounters.length],[100,58,0]);
const gate=west.portals.find(p=>p.destination===city.id),back=city.portals.find(p=>p.destination===west.id);
assert.deepEqual([gate.x,gate.y],[81.4,16.4]);
for(const [zone,p,from] of [[city,back,gate],[west,gate,back]]){
 assert.equal(from.arrivalPortalId,p.id);
 assert.ok(W.walkable(zone,p));
 assert.ok(W.pathTo(zone,zone.spawn,p));
 assert.ok(W.walkable(zone,W.portalArrival(zone,p.id)));
}
const arrival=W.portalArrival(city,back.id);
for(const npc of city.npcs.filter(n=>n.number<=4)){
 const path=W.pathTo(city,{x:50,y:25},npc);
 assert.ok(path?.every(p=>p.y>19&&p.y<27),npc.id);
}
assert.ok(W.coachArrival(city,'coach-tebacia'));
const coach=city.npcs.find(n=>n.id==='coach-tebacia');
assert.deepEqual([coach.service,coach.name],['Xa Phu','Xa Phu Vương Thành Tebacia']);
assert.match(city.levelLabel,/Lv65$/);
for(const level of [64,65]){
 const p={level,relz:50,recallStones:1,recallCoachId:coach.id,world:{seeds:{tebacia:12}}};
 const reason=level<65?'Cần đạt cấp 65.':'';
 assert.equal(W.zoneAccess(p,gate.destination).allowed,level>=65);
 assert.equal(Q.coachTravelReason(p,'coach-solgaard',coach.id),reason);
 assert.equal(Q.recallUseReason(p),reason);
 assert.equal(W.zoneAccess(p,west.id).allowed,true);
}
for(const to of Object.values(W.COACHES)){
 const p={level:105,relz:50,world:{zoneId:'solgaard',seeds:{},positions:{[to.zoneId]:{x:1,y:1}}}};
 if(to.zoneId==='solgaard'){
  p.world.zoneId='frontier';
  assert.equal(Q.coachTravelReason(p,'coach-frontier',to.id),'');
  continue;
 }
 const reason=()=>Q.coachTravelReason(p,'coach-solgaard',to.id);
 assert.match(reason(),/đặt chân/);
 p.world.seeds[to.zoneId]=74;
 assert.equal(reason(),'');
 p.level=W.ZONES[to.zoneId].minLevel-1;
 assert.match(reason(),/Cần đạt cấp/);
 p.level++;delete p.world.seeds[to.zoneId];p.achievements={[to.zoneId]:1};
 assert.equal(reason(),'');
 p.relz=49;assert.match(reason(),/50 Relz/);
}
const catalog=P.standardItems();
for(const [vendor,min,max] of [['arch',5,25],['mustafa',30,55],['faustino',60,105]]){
 const expected=catalog.filter(i=>i.rarity==='Common'&&i.requiredLevel>=min&&i.requiredLevel<=max);
 assert.deepEqual(catalog.filter(i=>Q.smithStock(i,vendor)),expected);
 assert.deepEqual(Q.craftRecipes(vendor).map(r=>r.id),expected.map(i=>i.templateId));
 for(const level of [min-5,min,max,max+5,1]){
  const item=catalog.find(i=>i.requiredLevel===level&&i.rarity==='Common');
  if(!item)continue;
  const valid=level>=min&&level<=max;
  const p=Q.normalize({classId:'Fighter',level:105,relz:100000,world:{materials:{}},gearCounts:{}});
  assert.equal(Q.buyGear(p,item.id,vendor),valid);
  assert.equal(p.relz,100000-(valid?item.price:0));
  const recipe=Q.craftRecipes().find(r=>r.id===item.templateId);
  if(!recipe)continue;
  const bag=p.world.materials;
  for(const {family,amount} of recipe.inputs)bag['industrial-'+family+'-1']=amount;
  if(recipe.fixedCost)bag[recipe.fixedCost.id]=recipe.fixedCost.amount;
  const before=JSON.stringify(p);
  assert.equal(!!Q.craft(p,recipe.id,1,1,()=>.999,vendor),valid);
  if(!valid)assert.equal(JSON.stringify(p),before);
 }
}
const cityFaces=new Set();
for(const npc of city.npcs){
 const portrait=Art.html({...npc,kind:'npc'});
 const crop=portrait.match(/viewBox="([^"]+)"/)?.[1];
 assert.ok(crop,npc.id);
 if(npc.coach||npc.envoy||npc.arenaEnvoy){
  const shared=W.ZONES.solgaard.npcs.find(n=>npc.coach?n.coach:npc.envoy?n.envoy:n.arenaEnvoy);
  assert.equal(portrait.replace(npc.id,shared.id),Art.html({...shared,kind:'npc'}),npc.id);
 }else{
  assert.ok(portrait.includes('assets/tebacia-portraits.webp'),npc.id);
  cityFaces.add(crop);
 }
}
assert.equal(cityFaces.size,14);
assert.equal(city.sentries.length,8);
assert.equal(city.npcs.length,17);
assert.equal(new Set(city.npcs.map(n=>n.number)).size,17);
for(const npc of city.npcs){
 assert.ok(W.walkable(city,npc),npc.id);
 const path=W.approach(city,arrival,npc);
 assert.ok(path&&Math.hypot(path.at(-1).x-npc.x,path.at(-1).y-npc.y)<=1.6,npc.id);
}
for(const [x,y] of [[50,1],[99,30.5],[50,57]])assert.ok(W.pathTo(city,arrival,{x,y}));
for(const [x,y] of [[50,32],[50,14],[15,15],[85,12],[6,42],[38,27],[75,44]])assert.ok(!W.walkable(city,{x,y}));
// Painted roof ridges, blocked garden shortcuts and actual walkable alleys.
const at=(x,y)=>({x:x/10.5,y:y/10.5});
for(const [x,y] of [[727,251],[710,218],[350,220],[683,404],[370,442],[845,378],[295,280]]){
 assert.ok(!W.walkable(city,at(x,y)),`roof or garden at ${x},${y}`);
}
for(const [x,y,u,v] of [[210,218,343,231],[760,230,874,246],[335,444,440,386],[739,377,754,467],[215,292,332,290]]){
 const path=W.pathTo(city,at(x,y),at(u,v));
 assert.ok(path&&path.length<=5,`detour from ${x},${y} to ${u},${v}`);
}
// A chimney or spire can hide someone's feet behind it, never in front.
function occluded(x,y,px,py){
 let points,hidden=false;
 city.clipActor({
  beginPath(){points=[];},rect(){},closePath(){},
  moveTo(a,b){points.push([a*10.5,b*10.5]);},
  lineTo(a,b){points.push([a*10.5,b*10.5]);},
  clip(rule){
   assert.equal(rule,'evenodd');
   let inside=false;
   for(let i=0,j=points.length-1;i<points.length;j=i++){
    const [a,b]=points[i],[c,d]=points[j];
    if((b>py)!==(d>py)&&px<a+(c-a)*(py-b)/(d-b))inside=!inside;
   }
   hidden||=inside;
  }
 },at(x,y));
 return hidden;
}
for(const [x,y] of [[265,219],[824,220],[718,376],[300,294]]){
 assert.ok(W.walkable(city,at(x,y)));
 assert.ok(occluded(x,y,x,y-1),`uncovered roof at ${x},${y}`);
 assert.ok(!occluded(x,y,x,y-14),`head hidden at ${x},${y}`);
}
assert.ok(!occluded(665,424,665,420));
// Each gate must be passable directly both ways, not via another gate.
for(const [x,y,u,v] of [[7,30.5,19,31],[82,31.5,95,31],[50,3,50,8.1],[50,45.7,50,55.5]]){
 const a={x,y},b={x:u,y:v};
 for(const [start,end] of [[a,b],[b,a]])assert.equal(W.pathTo(city,start,end)?.length,1);
}
const state=W.normalize({zoneId:city.id,positions:{tebacia:arrival}});
assert.equal(W.visitZone(state).id,city.id);
assert.equal(state.positions.tebacia.x,arrival.x);

globalThis.RemnantWorld=W;
globalThis.RemnantTextures={get:id=>({id,naturalWidth:512})};
const life=globalThis.RemnantTownLife,town=life.prepare(city);
assert.equal(town.residents.filter(r=>!r.child).length,15);
assert.equal(town.residents.filter(r=>r.child).length,4);
function visible(hour,view=city){
 const actors=[];
 life.collect(town,actors,{x:0,y:0},{w:view.width,h:view.height},arrival,false,hour);
 return actors;
}
assert.equal(visible(10).length,19);
assert.equal(visible(0).length,0);
assert.equal(visible(10,{width:11,height:10}).length,0);
for(let frame=0;frame<1500;frame++){
 town.clock=frame/30;
 for(const actor of visible(10))assert.ok(W.walkable(city,actor),JSON.stringify(actor));
}
console.log('Tebacia OK · 4 gates · 17 contacts · 8 guards · 15 townsfolk · 4 children');
