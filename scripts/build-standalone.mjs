import {readFileSync,writeFileSync} from 'node:fs';
const images={};
let html=readFileSync(new URL('../dist/index.html',import.meta.url),'utf8');
html=html.replace(/<link[^>]+rel="stylesheet"[^>]+href="([^"?]+)(?:\?[^"\s]*)?"[^>]*>/g,(_,file)=>{const css=readFileSync(new URL('../dist/'+file,import.meta.url),'utf8').replace(/^@import\s+url\([^)]*\);\s*/,'').replace(/url\(((?:skill-[a-z]+|companion-(?:[a-z]+|gear-[12])|(?:foe|npc|foe-cave|tomb)-portraits|material-(?:sandal|tomb-token)|rank-crests|item-atlas-\d+)\.(?:webp|png))(?:\?v=[^)]*)?\)/g,(_,asset)=>`url(data:image/${asset.endsWith('.png')?'png':'webp'};base64,${readFileSync(new URL('../dist/assets/'+asset,import.meta.url)).toString('base64')})`);return `<style>${css.replace(/url\((actor-[a-z]+)\.webp\)/g,(_,key)=>`var(--${key})`)}</style>`;});
html=html.replace(/<script[^>]+src="([^"?]+)(?:\?[^"\s]*)?"[^>]*><\/script>/g,(_,file)=>`<script>${readFileSync(new URL('../dist/'+file,import.meta.url),'utf8')}</script>`);
// Store each image once and reuse its data URL across the self-contained page.
html=html.replace(/<img([^>]*?)src="(assets\/[^"?]+)(?:\?[^"\s]*)?"/g,(_,attributes,file)=>{
  images[file]='data:image/'+(file.endsWith('.webp')?'webp':'png')+';base64,'+readFileSync(new URL('../dist/'+file,import.meta.url)).toString('base64');
  return `<img${attributes}data-embedded-image="${file}"`;
});
if(Object.keys(images).length)html=html.replace('</body>',()=>`<script>(()=>{const images=${JSON.stringify(images)};for(const [file,url]of Object.entries(images))if(file.startsWith('assets/actor-'))document.documentElement.style.setProperty('--'+file.split('/').pop().replace('.webp',''),'url('+url+')');document.querySelectorAll('[data-embedded-image]').forEach(img=>{img.src=images[img.dataset.embeddedImage];img.removeAttribute('data-embedded-image');});})();</script></body>`);
writeFileSync(new URL('../dist/Remnant-of-the-Empire.html',import.meta.url),html);
console.log('Built standalone game: dist/Remnant-of-the-Empire.html');
