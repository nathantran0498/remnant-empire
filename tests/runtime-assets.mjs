import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {dist,runtimeFiles} from '../scripts/runtime-assets.mjs';

const files=()=>runtimeFiles();
export const runtimeHasAsset=file=>files().includes('assets/'+file.replace(/^assets\//,''));
export const runtimeContent=()=>files().filter(file=>/\.(?:html|css)$/.test(file)).map(file=>readFileSync(new URL(file,dist),'utf8')).join('\n');
let hashes;
export function runtimeHasBytes(bytes){
 hashes??=new Set(files().filter(file=>!file.endsWith('.html')).map(file=>createHash('sha256').update(readFileSync(new URL(file,dist))).digest('hex')));
 return hashes.has(createHash('sha256').update(bytes).digest('hex'));
}
