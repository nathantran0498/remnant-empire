import test from 'node:test';
import assert from 'node:assert/strict';
import {setup} from './helpers.mjs';
import {plain} from './model.mjs';

test('all fourteen gathering sprites share cached cutouts, draw once per frame and never mutate nodes or gameplay RNG',()=>{
 const h=setup({battle:false});try{
  const {RemnantWorldArt:A}=h.window,im=h.$('#world-texture-resources');
  for(const key of ['resources','produce'])Object.defineProperties(h.$('#world-texture-'+key),{complete:{value:true,configurable:true},naturalWidth:{value:A.ATLAS[key].width,configurable:true}});
  const create=h.window.document.createElement.bind(h.window.document),canvases=[];
  h.window.document.createElement=(type,...args)=>{const el=create(type,...args);if(type==='canvas')canvases.push(el);return el;};
  h.window.Math.random=()=>{throw Error('Visuals used gameplay RNG');};
  const calls=[],g=new Proxy({globalAlpha:1},{get:(o,k)=>k in o?o[k]:(...args)=>{for(const n of args)if(typeof n==='number')assert.ok(Number.isFinite(n),k);calls.push([k,...args]);},set:(o,k,v)=>(o[k]=v,true)});
  const types=Object.keys(A.RESOURCE_ART),nodes=types.map((type,i)=>({id:'r'+i,type,x:2+i,y:3})),before=plain(nodes);
  for(const node of nodes)assert.equal(A.resource(g,node,60,0),true);
  assert.equal(canvases.length,14);assert.ok(canvases.every(c=>c.width<=192&&c.height<=192));
  const count=calls.filter(c=>c[0]==='drawImage').length;assert.equal(count,14);
  for(let frame=1;frame<=20;frame++)for(const node of nodes)A.resource(g,node,60,frame*16);
  assert.equal(canvases.length,14);assert.equal(calls.filter(c=>c[0]==='drawImage').length,14*21);assert.deepEqual(plain(nodes),before);
  assert.equal(A.resource(g,{type:'unknown',x:0,y:0}),false);
 }finally{h.window.close();}
});

test('new bag and recipe icons keep the same inset wrapper as other inventory art',()=>{
 const h=setup({battle:false});try{
  const {RemnantItemArt:I}=h.window;
  const host=h.window.document.createElement('div');h.window.document.body.append(host);
  for(const id of ['mineral-salt','energy-herb','healing-herb','potato','carrot','cabbage','garlic','meat','bird-meat','fish','honey','pepper','rice','corn','tomato','lettuce','sugarcane','ginger']){
   host.innerHTML=`<span class="bag-avatar">${I.material(id)}<b class="bag-quantity">2</b></span>`;
   const frame=host.querySelector('.item-art'),svg=frame.querySelector('svg'),style=h.window.getComputedStyle(frame);
   assert.equal(frame.tagName,'SPAN');assert.equal(style.position,'absolute');assert.equal(style.width,'auto');assert.equal(style.height,'auto');assert.equal(style.inset,'2px');
   assert.equal(svg.getAttribute('preserveAspectRatio'),'xMidYMid slice');assert.equal(h.window.getComputedStyle(svg).width,'100%');assert.equal(h.window.getComputedStyle(svg).height,'100%');
  }
 }finally{h.window.close();}
});
