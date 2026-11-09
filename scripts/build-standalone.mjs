import {readFileSync,writeFileSync} from 'node:fs';
const html=readFileSync(new URL('../dist/index.html',import.meta.url),'utf8');
const css=readFileSync(new URL('../dist/style.css',import.meta.url),'utf8').replace(/^@import[^;]+;\s*/,'');
const rules=readFileSync(new URL('../dist/classes.js',import.meta.url),'utf8');
const js=readFileSync(new URL('../dist/game.js',import.meta.url),'utf8');
const standalone=html.replace(/<script[^>]+src="classes\.js[^"]*"><\/script>/,()=>`<script>${rules}</script>`).replace(/<link rel="stylesheet" href="style\.css[^"]*">/,()=>`<style>${css}</style>`).replace(/<script[^>]+src="game\.js[^"]*"><\/script>/,()=>`<script>${js}</script>`);
writeFileSync(new URL('../dist/Remnant-of-the-Empire.html',import.meta.url),standalone);
console.log('Built standalone game: dist/Remnant-of-the-Empire.html');
