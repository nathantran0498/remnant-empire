import test from 'node:test';
import assert from 'node:assert/strict';
import {model,plain} from './model.mjs';
const {K,P,CP}=model();
const base=()=>P.normalizeProgress({version:10,name:'Alpha',level:55,classId:'Fighter',inventoryVersion:1,relz:3000});
const time={number:1,now:'2026-12-13T17:00:00Z',ends:'2027-01-14T17:00:00Z',past:[]};
test('S1 includes January 14 Vietnam time and the clock uses elapsed seconds',()=>{
 const live=K.calendar(time,0);
 assert.equal(K.remaining(live,0),'32 ngày 00:00:00');
 assert.equal(K.remaining(live,live.deadline-1),'0 ngày 00:00:01');
 assert.equal(K.remaining(live,live.deadline+1),'0 ngày 00:00:00');
});
test('only fill empty spots and retain every real player',()=>{
 for(const n of [0,1,49,50,70]){
  const board=Array.from({length:n},(_,i)=>({name:'Guest'+i,rating:2000-i}));
  const rows=K.top50(board,1);
  assert.equal(rows.length,50);
  assert.equal(rows.filter(r=>r.bot).length,Math.max(50-n,0));
  assert.equal(new Set(rows.map(x=>x.name)).size,50);
  assert.ok(rows.every((r,i)=>!i||r.rating<=rows[i-1].rating));
  assert.deepEqual(plain(rows),plain(K.top50(board,1)));
 }
});
test('new season refunds a stale escrow and pays each completed season once',()=>{
 const p=base();K.syncSeason(p,K.calendar(time,0));K.match(p);K.ready(p);
 assert.equal(p.relz,2950);
 const season={season:'live-2',number:2,past:[{number:1,reward:1000}]};
 assert.equal(K.syncSeason(p,season),1000);
 assert.equal(p.relz,4000);assert.equal(p.ranked.current,null);
 const q=P.normalizeProgress(plain(p));assert.equal(K.syncSeason(q,season),0);assert.equal(q.relz,4000);
 assert.equal(K.match(q).id,'live-2-2');
});
test('real snapshot is reconstructed from equipment and active companion, with a bot fallback',()=>{
 const p=base(),gear=P.standardItems().find(i=>i.slot==='weapon'&&i.classes.includes('Fighter')&&i.requiredLevel<=55);
 const t={name:'Opponent',classId:'Fighter',level:55,gender:'female',equipment:{weapon:gear.id},relz:10000000,testServer:true,companion:{id:'samaira',level:45,basicRank:3,gearRanks:{}}};
 const row={team:t,placed:true,rating:K.seedRating(p)};
 const m=K.match(p,()=>.1,[row]);assert.equal(m.opponent.real,true);
 const b=m.opponent.profile;assert.equal(b.equipment.weapon,gear.id);assert.ok(!b.testServer);assert.notEqual(b.relz,t.relz);
 assert.equal(CP.normalize(b).activeId,'samaira');assert.equal(K.actors(b,'enemy').length,2);
 K.cancel(p);assert.ok(!K.match(p,()=>.95,[row]).opponent.real);
 K.cancel(p);assert.ok(!K.match(p,()=>.1,[{...row,rating:0}]).opponent.real);
});
