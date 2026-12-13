import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {setup} from './helpers.mjs';
function battle(standalone=false){const h=setup({create:false,battle:false,standalone,saved:{version:10,inventoryVersion:1,name:'Astra',classId:'Fighter',level:1,ranks:{},opening:{completed:true,index:4}}}),actors=[],C=h.window.RemnantCombat,make=C.makeActor;C.makeActor=(...args)=>{const a=make(...args);actors.push(a);return a;};if(!standalone){const style=h.window.document.createElement('style');style.textContent=readFileSync(new URL('../dist/style.css',import.meta.url),'utf8');h.window.document.head.append(style);}h.rules.CLASSES.Fighter.base.agility=10000;h.$('#continue-character').click();h.window.RemnantGame.navigate('battle');return {...h,actors};}
for(const standalone of [false,true]){
 test(`movement owns terrain clicks near/under sprites and locks unit/order selection (${standalone?'offline':'module'})`,async()=>{const h=battle(standalone);try{await h.ready();const a=h.actors.findLast(a=>a.id==='hero'),foes=h.actors.filter(a=>a.team==='enemy').slice(-3),b=foes[0];a.x=3.2;a.y=9.5;for(const [i,e]of foes.entries()){e.x=i===0?6:15;e.y=i===0?9.5:2+i;}h.window.RemnantGame.navigate('battle');h.$(`[data-unit="${b.id}"]`).click();assert.equal(h.$('#target-panel').hidden,false);h.$('[data-id="move"]').click();assert.equal(h.$('#target-panel').hidden,true);assert.equal(h.$(`[data-unit="${b.id}"]`).disabled,true);assert.equal(h.$(`[data-initiative-unit="${b.id}"]`).disabled,true);h.$(`[data-unit="${b.id}"]`).click();h.$(`[data-initiative-unit="${b.id}"]`).click();assert.equal(h.$('#target-panel').hidden,true);h.clickMap(6,8.5);h.clickMap(6,8.5);assert.equal(h.$('#confirm').disabled,false);assert.equal(h.$('#target-panel').hidden,true);h.$('#confirm').click();await h.ready();assert.ok(Math.abs(a.x-6)<.01);assert.ok(Math.abs(a.y-8.5)<.01);assert.equal(a.action,true);assert.equal(h.window.getComputedStyle(h.$('.unit-name')).pointerEvents,'none');assert.equal(h.window.getComputedStyle(h.$('.unit-button')).pointerEvents,'none');}finally{h.dom.window.close();}});
 test(`overlapping foes are independently selectable and attackable from initiative buttons (${standalone?'offline':'module'})`,async()=>{const h=battle(standalone);try{await h.ready();const a=h.actors.findLast(a=>a.id==='hero'),foes=h.actors.filter(a=>a.team==='enemy').slice(-3),[b,c]=foes;a.x=3.2;a.y=9.5;for(const e of foes){e.x=4.2;e.y=9.5;e.hp=e.maxhp=10000;e.baseStats.evasion=0;}h.window.Math.random=()=>0;h.window.RemnantGame.navigate('battle');const token=id=>h.$(`[data-initiative-unit="${id}"]`);assert.equal(token(b.id).tagName,'BUTTON');token(b.id).click();assert.equal(h.$('#target-panel h3').textContent,b.name);token(c.id).click();assert.equal(h.$('#target-panel h3').textContent,c.name);h.$('[data-id="attack"]').click();token(c.id).click();assert.equal(h.$('#confirm').disabled,false);h.$('#confirm').click();await h.ready();assert.equal(b.hp,10000);assert.ok(c.hp<10000);assert.equal(a.action,false);}finally{h.dom.window.close();}});
}
test('sprite picking ignores transparent atlas pixels and matches flipped, rotated and fallen rendered poses',()=>{const h=setup({battle:false});try{const Art=h.window.RemnantActors,unit={classId:'Fighter',hp:100,x:0,y:0,statuses:{},fxFacing:1},sheet=Art.ATLAS.heroes,im=h.$('#actor-texture-heroes'),pixels=new Uint8ClampedArray(sheet.width*sheet.height*4),[sx,sy,sw,sh,tx,ty,tw]=sheet.rects[0],baseline=Math.max(...sheet.rects.slice(0,4).map(r=>r[1]-r[5]+r[3])),bodyHeight=Math.max(...sheet.rects.slice(0,4).map(r=>r[3])),scale=80/bodyHeight;
 Object.defineProperties(im,{complete:{value:true},naturalWidth:{value:sheet.width},naturalHeight:{value:sheet.height}});const original=h.window.HTMLCanvasElement.prototype.getContext;h.window.HTMLCanvasElement.prototype.getContext=()=>({drawImage(){},getImageData(){return {data:pixels};}});
 const atlasX=sx+Math.floor(sw*.45),atlasY=sy+Math.floor(sh*.4);pixels[(atlasY*sheet.width+atlasX)*4+3]=255;
 const lx=(atlasX+.5-tx-tw/2)*scale,ly=(atlasY+.5-ty-baseline)*scale;
 for(const flags of [{},{fxFacing:-1},{hit:900},{hp:0,hit:700}]){const actor={...unit,...flags},m=Art.motion(actor,1000),dy=m.state==='down'?.55:1,u=lx*Math.cos(m.lean)-ly*dy*Math.sin(m.lean),v=lx*Math.sin(m.lean)+ly*dy*Math.cos(m.lean),x=100+m.offset+m.facing*u,y=160+m.lift+v;assert.equal(Art.hitTest(actor,x,y,100,160,80,1000),true);assert.equal(Art.hitTest(actor,x+10*m.facing,y,100,160,80,1000),false);assert.equal(Art.hitTest(actor,100,170,100,160,80,1000),false);}
 h.window.HTMLCanvasElement.prototype.getContext=original;
 }finally{h.dom.window.close();}});

test('equal floor distances cost the same vertically, horizontally and diagonally',async()=>{
 const h=battle();
 try{
  await h.ready();
  const a=h.actors.findLast(u=>u.id==='hero');
  for(const [dx,dy] of [[1.25,0],[0,-1.25],[.75,-1]]){
   a.x=3.2;a.y=9.5;a.move=1.25;
   h.window.RemnantGame.navigate('battle');
   h.$('[data-id="move"]').click();
   for(let i=0;i<2;i++)h.clickMap(a.x+dx,a.y+dy);
   assert.equal(h.$('#confirm').disabled,false);
   h.$('#confirm').click();await h.ready();
   assert.ok(Math.abs(a.x-3.2-dx)<.001&&Math.abs(a.y-9.5-dy)<.001);
   assert.ok(a.move<.001);
  }
 }finally{h.window.close();}
});
