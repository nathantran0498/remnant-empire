import {readFileSync,writeFileSync} from 'node:fs';
let html=readFileSync(new URL('../dist/index.html',import.meta.url),'utf8');
const css=readFileSync(new URL('../dist/style.css',import.meta.url),'utf8').replace(/^@import\s+url\([^)]*\);\s*/,'');
html=html.replace(/<link rel="stylesheet" href="style\.css[^"]*">/,()=>`<style>${css}</style>`);
for(const file of ['effects','classes','skills','progression','economy','combat','npc-skills','ui','menus','world-data','exploration','game'])html=html.replace(new RegExp(`<script[^>]+src="${file}\\.js[^"]*"><\\/script>`),()=>`<script>${readFileSync(new URL(`../dist/${file}.js`,import.meta.url),'utf8')}</script>`);
writeFileSync(new URL('../dist/Remnant-of-the-Empire.html',import.meta.url),html);
console.log('Built standalone game: dist/Remnant-of-the-Empire.html');
