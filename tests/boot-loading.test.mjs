import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {JSDOM} from 'jsdom';
import {setup,until} from './helpers.mjs';
const html=readFileSync(new URL('../dist/ROTE.html',import.meta.url),'utf8');
function boot(){const dom=new JSDOM(html,{runScripts:'outside-only',url:'https://game.example/'}),w=dom.window,frames=[];w.requestAnimationFrame=fn=>frames.push(fn);w.eval(w.document.querySelector('#game-boot-script').textContent);return {dom,w,root:w.document.documentElement,frames};}
test('first document includes self-contained loading styles before external CSS, hiding legacy markup before scripts run',()=>{
 const h=boot();try{assert.ok(h.root.classList.contains('game-loading'));assert.equal(h.root.getAttribute('aria-busy'),'true');assert.ok(html.indexOf('id="game-boot-style"')<html.indexOf('data-game-style'));assert.ok(html.indexOf('id="game-loader"')<html.indexOf('id="character-screen"'));assert.equal(h.w.getComputedStyle(h.w.document.querySelector('#character-screen')).visibility,'hidden');assert.equal(h.w.getComputedStyle(h.w.document.querySelector('#game-loader')).visibility,'visible');assert.match(h.w.document.querySelector('#game-boot-style').textContent,/prefers-reduced-motion/);}finally{h.dom.window.close();}
});
test('loading releases only after successful initialization and two paint frames; duplicate readiness is harmless',async()=>{
 const h=boot();try{h.w.RemnantBoot.ready();h.w.RemnantBoot.ready();assert.equal(h.frames.length,1);assert.ok(h.root.classList.contains('game-loading'));h.frames.shift()();assert.ok(h.root.classList.contains('game-loading'));h.frames.shift()();assert.ok(!h.root.classList.contains('game-loading'));assert.equal(h.root.hasAttribute('aria-busy'),false);assert.ok(h.root.classList.contains('game-ready'));assert.equal(h.w.getComputedStyle(h.w.document.querySelector('#character-screen')).visibility,'visible');await until(()=>h.w.document.querySelector('#game-loader').hidden);}finally{h.dom.window.close();}
});
test('failed bundle keeps legacy UI covered and presents a retry, without treating missing decorative art as a boot failure',()=>{
 const h=boot();try{const img=h.w.document.querySelector('img');img.dispatchEvent(new h.w.Event('error'));assert.equal(h.root.classList.contains('game-load-failed'),false);h.w.document.querySelector('script[data-game-build]').dispatchEvent(new h.w.Event('error'));assert.ok(h.root.classList.contains('game-load-failed'));assert.equal(h.root.hasAttribute('aria-busy'),false);assert.equal(h.w.getComputedStyle(h.w.document.querySelector('#character-screen')).visibility,'hidden');assert.equal(h.w.getComputedStyle(h.w.document.querySelector('.boot-failure')).display,'block');h.w.RemnantBoot.ready();assert.equal(h.frames.length,0);}finally{h.dom.window.close();}
});
test('packaged game dismisses loading only after the updated home is available',async()=>{const h=setup({create:false,battle:false,standalone:true});try{assert.ok(h.$('#game-home'));await until(()=>h.$('#game-loader').hidden);assert.equal(h.$('#game-home').hidden,false);assert.equal(h.$('#new-character').disabled,false);assert.equal(h.$('#continue-character').hidden,true);assert.ok(h.window.document.documentElement.classList.contains('game-ready'));}finally{h.dom.window.close();}});
