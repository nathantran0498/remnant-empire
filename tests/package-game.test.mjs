import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {inflateRawSync} from 'node:zlib';
const root=new URL('../',import.meta.url),read=file=>readFileSync(new URL(file,root)),version=JSON.parse(read('package.json')).version;
function unzip(bytes){const end=bytes.length-22;assert.equal(bytes.readUInt32LE(end),0x06054b50);const files=new Map();let pos=bytes.readUInt32LE(end+16);for(let n=0;n<bytes.readUInt16LE(end+10);n++){assert.equal(bytes.readUInt32LE(pos),0x02014b50);const len=bytes.readUInt16LE(pos+28),name=bytes.subarray(pos+46,pos+46+len).toString(),offset=bytes.readUInt32LE(pos+42),size=bytes.readUInt32LE(pos+20),start=offset+30+bytes.readUInt16LE(offset+26)+bytes.readUInt16LE(offset+28);assert.ok(!name.includes('..'));const raw=inflateRawSync(bytes.subarray(start,start+size));assert.equal(raw.length,bytes.readUInt32LE(pos+24));files.set(name,raw);pos+=46+len+bytes.readUInt16LE(pos+30)+bytes.readUInt16LE(pos+32);}return files;}
test('one dependency package keeps the exact runtime files and original portraits',async()=>{
 const {packageGame}=await import('../scripts/package-game.mjs');
 const {runtimeFiles,ENTRY}=await import('../scripts/runtime-assets.mjs');
 const result=packageGame({write:false}),files=unzip(result.archive),html=read('dist/'+ENTRY).toString();
 const js=html.match(/src="(assets\/game-[^"]+)"/)[1],css=html.match(/href="(assets\/style-[^"]+)"/)[1];
 const bundles=readdirSync(new URL('dist/assets/',root)).filter(n=>/^(game|style)-.*\.(js|css)$/.test(n));
 assert.deepEqual(bundles.sort(),[js.slice(7),css.slice(7)].sort());
 assert.deepEqual([...files.keys()].sort(),[...runtimeFiles(),'HUONG-DAN.txt'].sort());
 assert.deepEqual(readdirSync(new URL('dist/',root)).filter(f=>f.endsWith('.html')),[ENTRY]);
 assert.ok(html.length<100000);assert.doesNotMatch(html,/data:image\/[^;]+;base64,/);
 assert.ok(html.includes('BẢN THỬ NGHIỆM · v'+version));
 for(const [name,bytes]of files)if(name!=='HUONG-DAN.txt')assert.deepEqual(bytes,read('dist/'+name));
 assert.ok([...files.keys()].every(name=>name===ENTRY||name==='HUONG-DAN.txt'||name.startsWith('assets/')));
 for(const name of ['companion-anastasia.webp','actor-anastasia.webp','skill-anastasia.webp','companion-cynthia.webp','actor-cynthia.webp','skill-cynthia.webp','companion-fleurdelys.webp','companion-carlia.webp','companion-bruno.webp','companion-robinportrait.webp','companion-wrathnar.png'])assert.deepEqual(files.get('assets/'+name),read('dist/assets/'+name));
 assert.ok(files.has('assets/NOTICE.txt'));assert.ok([...files.keys()].some(name=>name.endsWith('.woff2')));
 assert.ok(files.has('assets/rote-icon.ico'));assert.ok(files.has('assets/rote-icon.png'));
});

test('runtime audit excludes unused assets and fails for a missing dependency',async()=>{
 const {runtimeFiles}=await import('../scripts/runtime-assets.mjs');
 const {mkdtempSync,mkdirSync,writeFileSync,rmSync}=await import('node:fs');
 const {tmpdir}=await import('node:os');const {join}=await import('node:path');const {pathToFileURL}=await import('node:url');
 const dir=mkdtempSync(join(tmpdir(),'rote-package-audit-'));
 try{
  mkdirSync(join(dir,'assets'));
  writeFileSync(join(dir,'ROTE.html'),'<link rel="stylesheet" href="assets/style.css"><script src="assets/game.js"></script>');
  writeFileSync(join(dir,'assets/style.css'),'.item{background:url(used.webp?v=1)}');
  writeFileSync(join(dir,'assets/game.js'),'');writeFileSync(join(dir,'assets/used.webp'),'image');writeFileSync(join(dir,'assets/unused.webp'),'obsolete');
  const directory=pathToFileURL(dir+'/');
  assert.deepEqual(runtimeFiles({directory}),['ROTE.html','assets/game.js','assets/style.css','assets/used.webp']);
  rmSync(join(dir,'assets/used.webp'));assert.throws(()=>runtimeFiles({directory}),/Missing runtime dependency/);
 }finally{rmSync(dir,{recursive:true,force:true});}
});


test('local minimaps fall back safely if a file browser forbids canvas readback',async()=>{
 const {setup}=await import('./helpers.mjs');const h=setup({battle:false});
 try{
  const {RemnantWorldArt:A,RemnantWorld:W}=h.window;
  for(const [key,sheet]of Object.entries(A.ATLAS)){
   const image=h.$('#world-texture-'+key);if(image)Object.defineProperties(image,{complete:{value:true,configurable:true},naturalWidth:{value:sheet.width,configurable:true}});
  }
  h.window.HTMLCanvasElement.prototype.toDataURL=()=>{throw new h.window.DOMException('Tainted canvas','SecurityError');};
  assert.equal(A.minimap(W.ZONES.solgaard),null);
  assert.equal(A.minimap(W.ZONES.solgaard),null);
 }finally{h.window.close();}
});
