import assert from 'node:assert/strict';
import {model} from './model.mjs';
const {Hydro,W,Party,A,Orven,K,Rockfall}=model();
const novice={team:{classId:'Fighter',name:'Arthur',level:5,ranks:{},loadout:[]}};
assert.equal(K.rivalFromSnapshot(novice),null);
assert.equal(K.rivalFromSnapshot(novice,1).profile.level,5);
let layouts=0;
function checkSpawns(arenaId,n,pack){
 const circle=arenaId==='orven-court';
 const layout=A.get(arenaId),{width,height,obstacles}=A.battleFloor(layout,true);
 if(layout.sheet)assert.ok(width>=26&&width<=30&&height>=18&&height<=20);
 else{assert.equal(width,circle?48.75:27.5);assert.equal(height,circle?33:16.5);}
 const open=p=>p.x>=.45&&p.x<=width-.45&&p.y>=.6&&p.y<=height-.55&&
   !A.blocksPoint(obstacles,p,.35)&&(!circle||Orven.inside(p));
 const units=Array.from({length:n*2},(_,i)=>A.bossSpawn(circle,i>>1,i%2,false,layout));
 units.push(...pack.members.map((m,i)=>A.bossSpawn(circle,i,false,true,layout)));
 const reserved=pack.members[0].type==='vaulden'?Hydro.positions(width,height):[];
 A.placeUnits([...reserved,...units],width,height,.25,.78,open,arenaId,2.15);
 assert.deepEqual(reserved,reserved.length?Hydro.positions(width,height):[]);
 for(const u of [...reserved,...units]){
  assert.ok(open(u),arenaId);
  if(layout.sheet)assert.ok(A.clearSpawn(layout,u),arenaId);
  for(const v of units)if(u!==v)assert.ok(Math.hypot(u.x-v.x,u.y-v.y)>=(reserved.includes(u)?1.2:2),arenaId);
  if(circle)assert.ok(Math.hypot(u.x-Orven.center.x,u.y-Orven.center.y)>1.1);
 }
 if(arenaId==='stone-court'){
  const state=Rockfall.create(obstacles,width,height);
  Rockfall.advance(state,2,{random:()=>0});
  assert.equal(state.zones.length,5);
  assert.ok(state.zones.every(open));
  assert.ok(state.zones.some(p=>p.x>20));
 }
 layouts++;
}
const minibossTypes=Object.keys(W.FOES).filter(type=>W.FOES[type].rank==='miniboss').sort();
assert.deepEqual(Object.values(W.MINIBOSSES).map(b=>b.members[0].type).sort(),minibossTypes);
for(const [id,boss] of Object.entries(W.MINIBOSSES)){
 const solo=W.generateZone(id,421).encounters.find(e=>e.miniboss);
 assert.equal(solo.id,boss.id,id);
 assert.equal(solo.members.length,3,id);
 assert.equal(solo.reward,solo.members.reduce((xp,m)=>xp+W.enemyXP(m),0),id);
 const original=JSON.stringify(boss);
 let last=0;
 for(let n=1;n<=5;n++){
  const room={dungeon:id,size:n,fight:1,seed:53};
  const pack=Party.bossEncounter(room);
  const expected=[2,2,3,3,4][n-1];
  assert.equal(pack.members.length-1,expected,id+' / '+n);
  assert.equal(pack.members.filter(m=>m.reinforcement).length,expected-2,id);
  assert.ok(pack.members.slice(1).every(m=>W.FOES[m.type]&&!minibossTypes.includes(m.type)),id);
  assert.equal(pack.reward,boss.reward);
  assert.ok(pack.members.slice(boss.members.length).every(m=>m.reinforcement&&W.FOES[m.type]&&m.type!==boss.members[0].type));
  if(id==='east-coast'){
   assert.equal(pack.members.filter(m=>m.type==='ghostSailor').length,expected);
  }
  const stats=W.enemyStats(pack.members[0],0,boss.members.length);
  if(n>1)Party.scaleStats(stats,n,true);
  assert.ok(stats.health>last);last=stats.health;
  const choices=new Set(Array.from({length:100},(_,i)=>boss.arenaId||A.chooseForZone(id,()=>i/100)));
  for(const arena of choices)checkSpawns(arena,n,pack);
 }
 assert.equal(JSON.stringify(boss),original);
}
for(const z of Object.values(W.ZONES).filter(z=>z.dungeon&&z.id!=='lake-tomb')){
 if(z.tower)continue; // Seed-specific lineups and wider court covered in check-tower.mjs.
 const pack=W.encounterForLevel(z,z.encounters.at(-1),75);
 for(let n=1;n<=5;n++){
  const team=Party.reinforce(z,pack,n);
  assert.equal(team.members.length,pack.members.length+Math.floor((n-1)/2));
  assert.ok(team.members.every(m=>m.level===75));
  checkSpawns(pack.arenaId||z.dungeon.bossArena||A.chooseForZone(z.id),n,team);
 }
}
assert.equal(A.battleFloor(A.get('south-court'),false).width,20);
console.log('Boss parties: '+layouts+' layouts and seat counts, reinforcements, levels and placement passed.');
