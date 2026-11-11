import {readFileSync,writeFileSync} from 'node:fs';
let html=readFileSync(new URL('../dist/index.html',import.meta.url),'utf8');
const css=readFileSync(new URL('../dist/style.css',import.meta.url),'utf8').replace(/^@import\s+url\([^)]*\);\s*/,'');
html=html.replace(/<link rel="stylesheet" href="style\.css[^"]*">/,()=>`<style>${css}</style>`);
for(const file of ['effects','classes','skills','gear-data','progression','economy','combat','npc-skills','ui','menus','world-data','arenas','quests','exploration','vfx','game'])html=html.replace(new RegExp(`<script[^>]+src="${file}\\.js[^"]*"><\\/script>`),()=>`<script>${readFileSync(new URL(`../dist/${file}.js`,import.meta.url),'utf8')}</script>`);
// Store each image once and reuse its data URL across the self-contained page.
const images={};
html=html.replace(/<img([^>]*?)src="(assets\/[^"?]+)(?:\?[^"\s]*)?"/g,(_,attributes,file)=>{
  images[file]='data:image/png;base64,'+readFileSync(new URL('../dist/'+file,import.meta.url)).toString('base64');
  return `<img${attributes}data-embedded-image="${file}"`;
});
if(Object.keys(images).length)html=html.replace('</body>',()=>`<script>(()=>{const images=${JSON.stringify(images)};document.querySelectorAll('[data-embedded-image]').forEach(img=>{img.src=images[img.dataset.embeddedImage];img.removeAttribute('data-embedded-image');});})();</script></body>`);
writeFileSync(new URL('../dist/Remnant-of-the-Empire.html',import.meta.url),html);
console.log('Built standalone game: dist/Remnant-of-the-Empire.html');
