import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
import {runtimeFiles} from './runtime-assets.mjs';
const {Hydro,BossField:F,Balance:B,Art,R,C,N,W,Tower}=model();
const assets=runtimeFiles();
for(const file of ['actor-tower-portraits','actor-south-portraits','skill-boss-field','skill-valve','arena-valve'])assert(assets.includes('assets/'+file+'.webp'));
for(const types of [[...B.regions.get(Tower.id).ids].map(s=>s.slice(2)),['stormWolf','emberBoar','riftEye','thunderGuard','stoneMother','stoneChild']]){
 const crops=new Set();
 for(const foeType of types){
  const svg=Art.combatPortrait({foeType});
  assert.match(svg,/actor-(tower|south)-portraits\.webp/);
  crops.add(svg.match(/viewBox="([^"]+)/)[1]);
 }
 assert.equal(crops.size,types.length);
}
const cases=['alpha','krokk','racule','greatBear','greatScorpion','transcendentMachine','vaulden'];
assert.deepEqual([...B.actors.values()].filter(a=>a.skills.some(s=>s.raw(1).fieldPassive)).map(a=>a.key.slice(2)).sort(),cases.slice().sort());
function fight(id,n=1){
 const pack=Object.values(W.MINIBOSSES).find(e=>e.members[0].type===id);
 const foes=pack.members.map((m,i)=>{
  const u=C.makeActor(W.enemyStats(m,i,3),{id:'e'+i,team:'enemy',x:14+i,y:7});
  u.kit=N.kit(u);u.basic=u.kit[0];return u;
 });
 const hero=C.makeActor({health:2000,level:50,strength:200,energy:10,innerPower:80,magicResist:40,armor:90,speed:6,agility:10},{team:'hero',id:'hero',classId:'Fighter',x:6,y:7,name:'Hero'});
 const buddy=C.makeActor({...hero.baseStats},{id:'buddy',name:'Buddy',team:'hero',companionId:'bruno',x:5,y:6});
 const boss=foes[0];
 const ctx={random:()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296),terrainFree:()=>true,
  actors:()=>[hero,buddy,...foes,...(ctx.bossField?.valves??ctx.bossField?.stones??[]).filter(s=>s.hp>0)],log:()=>{},emit:()=>{}};
 const f=ctx.bossField=F.create(foes,24,16,ctx);
 assert.equal(boss.kit.length,5);
 const s=boss.kit[4];
 assert(s.npcPassive&&s.activation==='passive'&&s.fieldPassive);
 assert(R.skillBodyHTML(s,boss).length>60);
 assert(R.skillIconHTML(s).includes(id==='vaulden'?'skill-valve.webp':'skill-boss-field.webp'));
 C.beginBattle(ctx.actors(),R.turnOrder(ctx.actors()),ctx);
 const advance=i=>F.advance(f,i,ctx);
 const deal=(u,v=100,type='physical',source=hero)=>C.damage(u,v,{type,source},ctx);
 return {boss,hero,buddy,foes,ctx,advance,f,deal};
}
{
 const {boss,hero,buddy,foes,ctx,f,deal,advance}=fight('alpha');
 assert.equal(f.mark,hero);
 assert.equal(F.priority(f,foes[1],[buddy,hero])[0],hero);
 boss.x=foes[1].x=hero.x+1;
 assert.equal(deal(hero,100,'physical',foes[1]),115);
 advance(2);assert.equal(hero.statuses.wolfMark.turns,1);
 advance(3);assert(!hero.statuses.wolfMark);
 assert.equal(deal(hero,100,'physical',boss),100);
 advance(4);assert(f.mark);
 deal(boss,100000);assert(!hero.statuses.wolfMark);
}
{
 const {hero,buddy,boss,f,ctx,advance}=fight('krokk');
 assert.deepEqual(plain(f.mud),plain(fight('krokk').f.mud));
 assert(f.mud.length>=4&&f.mud.length<=6);
 const p=f.mud[0];hero.x=p.x+2;hero.y=p.y;
 F.touch(f,hero,ctx,{x:p.x-2,y:p.y});assert.equal(hero.statuses.bog.turns,2);
 assert.equal(R.effectiveStat(hero,'speed'),3);
 Object.assign(buddy,p);F.touch(f,buddy,ctx);assert.equal(buddy.statuses.bog.turns,2);
 Object.assign(boss,p);F.touch(f,boss,ctx);assert(!boss.statuses.bog);
 for(let i=0;i<2;i++){
  C.startTurn(hero,ctx);C.endTurn(hero,ctx);
  C.startTurn(buddy,ctx);C.endTurn(buddy,ctx);F.touch(f,buddy,ctx);
 }
 assert(!hero.statuses.bog);assert.equal(buddy.statuses.bog.turns,2);
 advance(4);assert(!f.mud.includes(p));
}
{
 const {boss,foes,ctx,advance}=fight('racule');
 const base=foes.map(u=>R.effectiveStat(u,'omniVamp'));
 ctx.random=()=>0;
 advance(2);assert.equal(R.effectiveStat(boss,'omniVamp'),base[0]+15);
 assert.equal(R.effectiveStat(foes[1],'omniVamp'),base[1]+20);
 advance(3);assert.equal(boss.buffs.bloodMoon.turns,1);
 for(let i=4;i<=6;i++){advance(i);assert(!boss.buffs.bloodMoon);}
 advance(7);assert(boss.buffs.bloodMoon);
}
{
 const {hero,foes,boss,deal}=fight('greatBear');
 const power=R.effectiveStat(boss,'strength');hero.x=boss.x-1;
 deal(foes[1],10000);assert.equal(boss.buffs.maternalRage.stacks,1);
 deal(foes[2],10000);assert.equal(R.effectiveStat(boss,'strength'),power*1.2);
 assert.equal(hero.statuses.offBalance.turns,1);
}
{
 const {hero,boss,ctx,deal,f,advance}=fight('greatScorpion');
 assert.equal(f.stones.length,3);
 const s=f.stones[0];assert(!R.turnOrder(ctx.actors()).includes(s));
 assert.equal(deal(boss),70);
 hero.x=s.x-1;hero.y=s.y;boss.x=s.x+1;boss.y=s.y;
 const before=boss.hp;
 deal(s,10000);assert(hero.hp<hero.maxhp&&boss.hp<before);assert.equal(deal(boss),80);
 advance(5);assert.equal(s.hp,0);
 advance(6);assert.equal(s.hp,s.maxhp);
}
{
 const {hero,boss,ctx,deal,advance}=fight('transcendentMachine');
 assert.equal(deal(boss),60);assert.equal(deal(boss,100,'magic'),120);
 advance(3);assert.equal(boss.kit[4].art.index,6);assert.equal(deal(boss),120);assert.equal(deal(boss,100,'magic'),60);
 advance(5);assert.equal(boss.kit[4].art.index,7);assert.equal(deal(boss),125);assert.equal(deal(hero,100,'magic',boss),125);
 hero.x=boss.x-2;ctx.random=()=>0;advance(7);
 assert.equal(boss.kit[4].art.index,5);assert(hero.statuses.electricShock);
}
{
 const {boss,hero,buddy,foes,ctx,f,advance,deal}=fight('vaulden');
 assert.equal(f.valves.length,4);
 assert.match(Art.combatPortrait(f.active),/arena-valve.webp/);
 for(const v of f.valves){
  assert.equal(v.hp,Math.ceil(boss.maxhp*.15));
  assert(!R.turnOrder(ctx.actors()).includes(v));
 }
 const v=f.active;
 for(let i=2;i<=11;i++){
  advance(i);advance(i);
  assert.equal(f.active,v);assert.equal(v.pressure,30*Math.floor(i/3));
 }
 ctx.random=()=>0;
 const hp=hero.hp,loss=R.mitigate({physical:hero.maxhp*.25},v,hero);
 advance(12);
 // Combat.damage floors the mitigated hit before subtracting HP.
 assert.equal(hero.hp,hp-Math.max(1,Math.floor(loss)));assert(loss>0&&loss<hero.maxhp*.25);
 assert(buddy.hp<buddy.maxhp);assert(foes.every(a=>a.hp===a.maxhp));
 assert.equal(hero.statuses.slow.turns,2);
 assert.equal(hero.pendingKnockback.distance,2);
 assert.deepEqual(plain(hero.pendingKnockback.origin),{x:v.x,y:v.y});
 assert.notEqual(f.active,v);assert.equal(v.pressure,0);
 const next=f.active;
 advance(15);advance(18);advance(21);
 for(const u of [hero,buddy]){
  Object.assign(u,{bonus:true,action:true,x:next.x+1.51,y:next.y});
  assert(!Hydro.vent(f,u,next,ctx));
  u.x=next.x+1.5;
  assert(Hydro.vent(f,u,next,ctx));assert(!u.bonus&&u.action);
  assert.equal(next.pressure,u===hero?40:0);
  assert(!Hydro.vent(f,u,next,ctx));
 }
 advance(24);deal(v,10000);assert.equal(f.active,next);
 deal(next,10000);assert.notEqual(f.active,next);
 for(const u of f.valves)if(u.hp)deal(u,10000);
 advance(27);assert(!f.active);assert(f.valves.every(u=>u.destroyed&&!u.pressure));
}
{
 const {boss,f,deal,advance}=fight('vaulden');
 advance(3);deal(boss,100000);advance(6);
 assert.equal(f.active.pressure,30);
}
console.log('Exploration passives: seven kits, hydraulic valves, three core phases, status lifetimes, crystal damage, seeded mud and 14 portraits passed.');
