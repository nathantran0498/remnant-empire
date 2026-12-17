import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {ENTRY,runtimeFiles} from './runtime-assets.mjs';
import {deflateRawSync} from 'node:zlib';
import {fileURLToPath} from 'node:url';
const root=new URL('../',import.meta.url),dist=new URL('dist/',root),output=new URL('releases/',root), {version,buildDate}=JSON.parse(readFileSync(new URL('package.json',root),'utf8'));
const help=Buffer.from('REMNANT OF THE EMPIRE — ĐẾ CHẾ HOANG TÀN\nversion '+version+' build '+buildDate+'\n\nGiải nén toàn bộ gói. Giữ thư mục assets cạnh ROTE.html, rồi mở ROTE.html bằng trình duyệt. Không cần chạy server.\nGiữ nguyên tên file, thư mục và trình duyệt để tiếp tục nhân vật đã lưu.\n');
const table=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0;});
function crc32(buffer){let crc=0xffffffff;for(const byte of buffer)crc=table[(crc^byte)&255]^(crc>>>8);return (crc^0xffffffff)>>>0;}
function zip(entries){let offset=0;const locals=[],centrals=[];for(const [name,raw]of entries){const filename=Buffer.from(name),compressed=deflateRawSync(raw,{level:6}),crc=crc32(raw),local=Buffer.alloc(30),central=Buffer.alloc(46);local.writeUInt32LE(0x04034b50);local.writeUInt16LE(20,4);local.writeUInt16LE(0x800,6);local.writeUInt16LE(8,8);local.writeUInt16LE(0x21,12);local.writeUInt32LE(crc,14);local.writeUInt32LE(compressed.length,18);local.writeUInt32LE(raw.length,22);local.writeUInt16LE(filename.length,26);locals.push(local,filename,compressed);central.writeUInt32LE(0x02014b50);central.writeUInt16LE(20,4);central.writeUInt16LE(20,6);central.writeUInt16LE(0x800,8);central.writeUInt16LE(8,10);central.writeUInt16LE(0x21,14);central.writeUInt32LE(crc,16);central.writeUInt32LE(compressed.length,20);central.writeUInt32LE(raw.length,24);central.writeUInt16LE(filename.length,28);central.writeUInt32LE(offset,42);centrals.push(central,filename);offset+=local.length+filename.length+compressed.length;}
 const directory=Buffer.concat(centrals),end=Buffer.alloc(22);end.writeUInt32LE(0x06054b50);end.writeUInt16LE(entries.length,8);end.writeUInt16LE(entries.length,10);end.writeUInt32LE(directory.length,12);end.writeUInt32LE(offset,16);return Buffer.concat([...locals,directory,end]);}
export function packageGame({write=true}={}){
 const files=runtimeFiles(),entries=[[ENTRY,readFileSync(new URL(ENTRY,dist))],['HUONG-DAN.txt',help],...files.filter(file=>file!==ENTRY).map(file=>[file,readFileSync(new URL(file,dist))])];
 const archive=zip(entries),target=new URL(`Remnant-of-the-Empire-v${version}.zip`,output);
 if(write){mkdirSync(output,{recursive:true});writeFileSync(target,archive);}
 console.log(`${entries.length} files, ${archive.length} bytes${write?' — '+fileURLToPath(target):' — package verified in memory'}`);
 return {archive,files:entries.map(([name])=>name),path:fileURLToPath(target)};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)packageGame({write:!process.argv.includes('--check')});
