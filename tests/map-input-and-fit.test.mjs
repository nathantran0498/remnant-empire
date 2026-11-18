import {openLocations} from './helpers.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {setup,until} from './helpers.mjs';
function enter(){const h=setup({battle:false});const rect={left:100,top:80,width:1200,height:720};h.$('#exploration-field').getBoundingClientRect=()=>rect;h.$('#exploration-canvas').getBoundingClientRect=()=>rect;openLocations(h);h.$('[data-region="solgaard"]').click();h.$('[data-zone="solgaard"]').click();return {...h,x:h.window.RemnantGame.exploration,rect};}
function pointer(h,type,x,y,target=h.$('#exploration-canvas'),extra={}){const e=new h.window.MouseEvent(type,{clientX:x,clientY:y,button:0,buttons:type==='pointerup'?0:1,bubbles:true,cancelable:true,...extra});Object.defineProperty(e,'pointerId',{value:1});target.dispatchEvent(e);return e;}
function click(h,x,y,target=h.$('#exploration-canvas')){target.dispatchEvent(new h.window.MouseEvent('click',{clientX:x,clientY:y,button:0,detail:1,bubbles:true,cancelable:true}));}
const pos=h=>JSON.stringify(h.x.position);
test('left drag pans by screen distance, holds the camera after release and suppresses the release click; a fresh click still walks',()=>{
 const h=enter();try{const before=h.x.camera,player=pos(h);pointer(h,'pointerdown',700,400);pointer(h,'pointermove',788,444);assert.equal(h.$('#exploration-field').classList.contains('map-dragging'),true);assert.ok(Math.abs(h.x.camera.x-before.x+2)<1e-9);assert.ok(Math.abs(h.x.camera.y-before.y+1)<1e-9);pointer(h,'pointerup',788,444);const camera=h.x.camera;click(h,788,444);h.x.step(1);assert.equal(pos(h),player);assert.deepEqual(h.x.camera,camera);assert.equal(h.$('#exploration-field').classList.contains('map-dragging'),false);
 const dest={x:36,y:29},px=h.rect.left+(dest.x-h.x.camera.x)*44,py=h.rect.top+(dest.y-h.x.camera.y)*44;pointer(h,'pointerdown',px,py);pointer(h,'pointermove',px+3,py+1);pointer(h,'pointerup',px+3,py+1);click(h,px,py);h.x.step(.5);assert.notEqual(pos(h),player);
 }finally{h.dom.window.close();}
});
test('dragging from an NPC cannot trigger interaction, clamps at map edges and recenter restores the player view',()=>{
 const h=enter();try{const marker=h.$('[data-world-entity="harrington"]'),before=pos(h);pointer(h,'pointerdown',700,400,marker);pointer(h,'pointermove',-10000,-10000);pointer(h,'pointerup',-10000,-10000);click(h,700,400,marker);for(let i=0;i<10;i++)h.x.step(1);assert.equal(h.$('#world-modal').hidden,true);assert.equal(pos(h),before);assert.ok(h.x.camera.x>=0&&h.x.camera.x<=72-1200/44);assert.ok(h.x.camera.y>=0&&h.x.camera.y<=40-720/44);const edge=h.x.camera;h.$('#world-recenter').click();assert.ok(h.x.camera.x<edge.x);marker.click();for(let i=0;i<20;i++)h.x.step(1);assert.equal(h.$('#world-modal').hidden,false);assert.match(h.$('#world-modal-content').textContent,/HARRINGTON/);
 }finally{h.dom.window.close();}
});
test('cancel, blur, navigation and minimap clear active drags; right button never starts a drag',()=>{
 const h=enter();try{const frame=h.$('#exploration-field');pointer(h,'pointerdown',700,400,undefined,{button:2});pointer(h,'pointermove',788,444,undefined,{buttons:2});assert.equal(frame.classList.contains('map-dragging'),false);
 for(const cancel of [()=>pointer(h,'pointercancel',788,444),()=>h.window.dispatchEvent(new h.window.Event('blur')),()=>h.$('#world-mini-button').click(),()=>h.$('[data-view="skills"]').click()]){pointer(h,'pointerdown',700,400);pointer(h,'pointermove',788,444);assert.equal(frame.classList.contains('map-dragging'),true);cancel();assert.equal(frame.classList.contains('map-dragging'),false);h.$('#close-minimap').click();h.window.RemnantGame.navigate('exploration');}
 }finally{h.dom.window.close();}
});
test('dragging does not create a destination or snap back while a previously chosen walk continues',()=>{
 const h=enter();try{h.x.go({x:36,y:20});pointer(h,'pointerdown',700,400);pointer(h,'pointermove',-300,400);pointer(h,'pointerup',-300,400);click(h,700,400);const camera=h.x.camera,before=h.x.position;h.x.step(.5);assert.notEqual(h.x.position.y,before.y);assert.deepEqual(h.x.camera,camera);}finally{h.dom.window.close();}
});
test('arena height leaves space for its actual footer and recalculates after a viewport resize',async()=>{
 const h=setup({standalone:true});try{await h.ready();const field=h.$('#field');field.getBoundingClientRect=()=>({left:0,top:220,width:900,height:400});h.$('#battle-view .context-bar').getBoundingClientRect=()=>({height:44});h.$('#battle-view .bottom-note').getBoundingClientRect=()=>({height:16});Object.defineProperty(h.window,'innerHeight',{value:600,configurable:true});h.window.dispatchEvent(new h.window.Event('resize'));await until(()=>parseFloat(field.style.getPropertyValue('--arena-height'))<300);let height=parseFloat(field.style.getPropertyValue('--arena-height'));assert.ok(height>0);assert.ok(220+height+44+16+9+10<=600-12);assert.ok(height<430);Object.defineProperty(h.window,'innerHeight',{value:900,configurable:true});h.window.visualViewport.dispatchEvent(new h.window.Event('resize'));await until(()=>parseFloat(field.style.getPropertyValue('--arena-height'))>height);height=parseFloat(field.style.getPropertyValue('--arena-height'));assert.ok(220+height+44+16+9+10<=900-12);
 }finally{h.dom.window.close();}
});
