import {readFileSync,existsSync} from 'node:fs';
import {posix} from 'node:path';

export const ENTRY='ROTE.html';
export const dist=new URL('../dist/',import.meta.url);

// Follow the actual entry and stylesheet dependencies, including icon atlases.
// A stray screenshot, obsolete bundle or source file is never a release input.
export function runtimeFiles({directory=dist,entry=ENTRY}={}){
 const pending=[entry],seen=new Set();
 while(pending.length){
  const file=pending.pop();if(seen.has(file))continue;
  if(file.startsWith('/')||file.split('/').includes('..'))throw Error('Invalid runtime path: '+file);
  const url=new URL(file,directory);if(!existsSync(url))throw Error('Missing runtime dependency: '+file);
  seen.add(file);
  if(!/\.(?:html|css)$/.test(file))continue;
  const source=readFileSync(url,'utf8');
  const references=file.endsWith('.css')
   ?[...source.matchAll(/url\(\s*["']?([^\s"')]+)["']?\s*\)/g)].map(m=>m[1])
   :[...source.matchAll(/<(?:img|script|link|source|video|audio)\b[^>]*?\b(?:src|href|poster)\s*=["']([^"']+)["']/g)].map(m=>m[1]);
  for(const reference of references){
   if(/^(?:[a-z][\w+.-]*:|\/\/|#)/i.test(reference))continue;
   const path=posix.normalize(posix.join(posix.dirname(file),reference.split(/[?#]/)[0]));
   if(path!==entry&&!path.startsWith('assets/'))throw Error('Dependency outside assets: '+path);
   pending.push(path);
  }
 }
 if(existsSync(new URL('assets/NOTICE.txt',directory)))seen.add('assets/NOTICE.txt');
 return [...seen].sort();
}
