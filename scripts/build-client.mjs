import {readFileSync,writeFileSync,mkdirSync,readdirSync,unlinkSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {runtimeFiles} from './runtime-assets.mjs';
const dist=new URL('../dist/',import.meta.url);
const {version,buildDate}=JSON.parse(readFileSync(new URL('../package.json',import.meta.url),'utf8'));
if(!/^\d{2}\/\d{2}\/\d{4}$/.test(buildDate))throw Error('Expected buildDate in DD/MM/YYYY format');
const displayVersion=`version ${version} build ${buildDate}`;
const modules=['textures','clock','effects','classes','skills','gear-data','progression','achievements','kitchen','kitchen-menu','economy','combat','npc-skills','companion-gear','irisha','companions','psychic','mind','bruno','carlia','tide','robin','samaira','sativa','wrathnar','zagreus','martial','caster','ui','friends','party','menus','world-data','veyrath-data','factory-data','factory-depths-data','factory-control-data','west-data','tebacia','east-coast','south','south-fx','coast-combat','orven','coast-motion','coast-fx','taxorr-motion','bolspock-motion','frontier-motion','mawles-motion','cave-motion','vale-motion','veyrath-motion','factory-motion','factory-depths-motion','factory-control-motion','tomb-motion','forest-motion','class-motion','fighter-male-motion','fighter-female-motion','fighter-motion','paladin-male-motion','paladin-female-motion','paladin-motion','rogue-male-motion','rogue-female-motion','rogue-motion','ranger-male-motion','ranger-female-motion','ranger-motion','warlock-male-motion','warlock-female-motion','warlock-motion','wizard-male-motion','wizard-female-motion','wizard-motion','companion-motion','irisha-motion','mirror-fx','tower-fx','tower-motion','actors','world-art','veyrath-art','factory-art','arenas','quests','veyrath-quests','factory-quests','west-quests','tebacia-quests','south-quests','late-side-quests','sewer','tower','weather','town-life','bestiary','exploration','irisha-vfx','vfx','ranked','testing','hydraulics','boss-field','balance-defaults','balance','giftcode-admin','developer','cloud','checkin','sfx','tutorial','boss-intro','memory-scenes','companion-stories','memories','game'];
const js=modules.map(name=>`/* ${name}.js */\n${readFileSync(new URL(name+'.js',dist),'utf8')}`).join('\n;\n'),css=readFileSync(new URL('style.css',dist),'utf8');
const name=(kind,content,ext)=>`assets/${kind}-${version}-${createHash('sha256').update(content).digest('hex').slice(0,12)}.${ext}`;
const jsPath=name('game',js,'js'),cssPath=name('style',css,'css');mkdirSync(new URL('assets/',dist),{recursive:true});writeFileSync(new URL(jsPath,dist),js);writeFileSync(new URL(cssPath,dist),css);
let html=readFileSync(new URL('ROTE.html',dist),'utf8');html=html.replace(/<link[^>]+rel="stylesheet"[^>]+href="(?:style\.css[^"\s]*|assets\/style-[^"\s]+)"[^>]*>/,`<link rel="stylesheet" href="${cssPath}" data-game-style>`);
let placed=false;html=html.replace(/<script[^>]+src="([^"?]+)(?:\?[^"\s]*)?"[^>]*><\/script>/g,(tag,file)=>{if(!modules.some(m=>file===m+'.js')&&!/^assets\/game-.*\.js$/.test(file))return tag;if(placed)return '';placed=true;return `<script defer src="${jsPath}" data-game-build="${version}"></script>`;});
if(!placed)throw Error('Client script tag is missing.');
html=html.replace(/(<span[^>]* data-version-label>)[^<]*/g,(_,tag)=>tag+displayVersion)
 .replace(/(assets\/remnant-logo\.png\?v=)[^"]+/g,`$1${version}`);
// Fingerprint the published entry before adding the release marker.
html=html.replace(/ data-release="[a-f0-9]+"/g,'');
const build=createHash('sha256').update(html).digest('hex').slice(0,16);
html=html.replace('data-game-build=',`data-release="${build}" data-game-build=`);
writeFileSync(new URL('ROTE.html',dist),html);
writeFileSync(new URL('../supabase/publish.sql',dist),`-- Run only once BOTH hosts serve this build.
select rote_private.publish_build('${build}');
`);
// Prune after the updated entry has been written.
const keep=new Set([jsPath,cssPath]);let removed=0,removedBytes=0;
for(const file of readdirSync(new URL('assets/',dist))){const relative='assets/'+file;if(/^(?:game|style)-\d+\.\d+\.\d+-[a-f0-9]{12}\.(?:js|css)$/.test(file)&&!keep.has(relative)){removedBytes+=readFileSync(new URL(relative,dist)).length;unlinkSync(new URL(relative,dist));removed++;}}
runtimeFiles();
console.log(`Built client ${version}: ${jsPath}, ${cssPath}`);if(removed)console.log(`Pruned ${removed} obsolete bundles (${removedBytes} bytes).`);
