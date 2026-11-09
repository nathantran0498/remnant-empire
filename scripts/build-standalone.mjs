import {readFileSync,writeFileSync} from 'node:fs';
const html=readFileSync(new URL('../dist/index.html',import.meta.url),'utf8');
const css=readFileSync(new URL('../dist/style.css',import.meta.url),'utf8').replace(/^@import\s+url\([^)]*\);\s*/,'');
const rules=readFileSync(new URL('../dist/classes.js',import.meta.url),'utf8');
const js=readFileSync(new URL('../dist/game.js',import.meta.url),'utf8');
let standalone=html.replace(/<script[^>]+src="classes\.js[^"]*"><\/script>/,()=>`<script>${rules}</script>`).replace(/<link rel="stylesheet" href="style\.css[^"]*">/,()=>`<style>${css}</style>`).replace(/<script[^>]+src="game\.js[^"]*"><\/script>/,()=>`<script>${js}</script>`);
for(const file of ['progression','ui','menus'])standalone=standalone.replace(new RegExp(`<script[^>]+src="${file}\\.js[^"]*"><\\/script>`),()=>`<script>${readFileSync(new URL(`../dist/${file}.js`,import.meta.url),'utf8')}</script>`);
writeFileSync(new URL('../dist/Remnant-of-the-Empire.html',import.meta.url),standalone);
console.log('Built standalone game: dist/Remnant-of-the-Empire.html');
