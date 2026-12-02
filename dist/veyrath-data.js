(function(root){
'use strict';
const W=root.RemnantWorld,R=root.RemnantRules,N=root.RemnantNPCSkills,ID='veyrath';
const TYPES=['ironBoar','ashVulture','lostSentinel','waterEffigy','vaulden'];
const foe=(data)=>({anchorLevel:40,growth:34,powerGrowth:7,armorGrowth:3.2,resistGrowth:3,accuracyGrowth:1.2,evasionGrowth:.7,energy:15,energyGrowth:.4,regen:5.2,regenGrowth:.2,range:1.5,agility:25,move:6,...data});
Object.assign(W.FOES,{
 ironBoar:foe({name:'Lợn Nanh Sắt',icon:'◆',role:'Cận chiến · Húc và Chảy Máu',kind:'ironBoar',species:'ironBoar',minLevel:40,maxLevel:42,health:540,strength:139,armor:82,magicResist:54,accuracy:57,evasion:18,agility:21,move:6.2,type:'physical',healthWeight:1.12,powerWeight:.96}),
 ashVulture:foe({name:'Kền Kền Tro',icon:'➶',role:'Thú bay · Vồ và bụi tro',kind:'ashVulture',species:'ashVulture',minLevel:40,maxLevel:43,health:400,strength:143,armor:56,magicResist:67,accuracy:62,evasion:32,agility:36,move:7,type:'physical',healthWeight:.9}),
 lostSentinel:foe({name:'Canh Vệ Lạc Trí',icon:'⚔',role:'Cận chiến · Đẩy lùi và Phòng thủ',kind:'lostSentinel',species:'lostSentinel',anchorLevel:41,minLevel:41,maxLevel:44,health:530,strength:145,armor:91,magicResist:70,accuracy:62,evasion:21,agility:25,move:5.8,type:'physical'}),
 waterEffigy:foe({name:'Thủy Tượng Rạn Nứt',icon:'◈',role:'Phép tầm xa · Áp lực và Làm Chậm',kind:'waterEffigy',species:'waterEffigy',anchorLevel:43,minLevel:43,maxLevel:45,health:485,strength:158,armor:76,magicResist:93,accuracy:64,evasion:18,agility:23,move:5.2,range:4.5,energy:18,regen:6,type:'magic'}),
 vaulden:{name:'Giám Trạm Vaulden',icon:'♛',role:'Miniboss · Thương áp lực',kind:'vaulden',species:'vaulden',rank:'miniboss',bossLevel:45,health:2450,strength:208,armor:117,magicResist:106,accuracy:68,evasion:25,agility:29,energy:21,regen:6.4,move:6,range:1.5,critChance:12,critDamage:140,type:'magic'}
});
const MAR={id:'maren',name:'Người giữ kênh Maren',x:79,y:37.2,icon:'⌖',color:'#c1b681',quote:'Ta nghe tiếng nước sau mỗi cánh cửa đóng kín. Chừng nào kênh còn chảy ngược, ta chưa thể bỏ nơi này.'};
const BOSS={id:'veyrath-vaulden',name:'Giám Trạm Vaulden',x:70,y:8.5,miniboss:true,members:[{type:'vaulden',level:45},{type:'lostSentinel',level:45},{type:'lostSentinel',level:45}]};BOSS.reward=BOSS.members.reduce((sum,m)=>sum+W.enemyXP(m),0);
const points=[
 ['veyrath-wagon','traces','Xe chở lúa bị phá',73,34,'Xem dấu vết trên xe','Vệt móng lợn dừng ở một vệt nước đã khô. Bao lúa bị xé nhưng phần lớn hạt vẫn còn nguyên.'],
 ['veyrath-grain','traces','Luống lúa úa vàng',62,41,'Kiểm tra hạt lúa','Vỏ hạt có những đường tím mảnh. Cây ở phía ngoài rãnh tưới vẫn sống.'],
 ['veyrath-gate','traces','Cửa kênh cũ',53,22,'Kiểm tra cửa kênh','Cặn bám ở mặt dưới cửa cho thấy nước vừa chảy ngược lên trạm.'],
 ['veyrath-valve-north','valves','Van dẫn phía bắc',48,7.2,'Đọc ký hiệu trên van','Dấu niêm phong Tebacia đã bị cạy mở từ bên trong.'],
 ['veyrath-valve-center','valves','Van dẫn trung tâm',42,21.2,'Đọc kim áp lực','Kim áp lực dao động ngay cả khi bánh dẫn nước đứng yên.'],
 ['veyrath-valve-south','valves','Van dẫn phía nam',34,39.5,'Kiểm tra ống hồi lưu','Nhánh hồi lưu kéo theo những sợi sáng tím rất nhỏ.'],
 ['veyrath-cut-north','disconnect','Ngắt nhánh bắc',48,7.2,'Lắp chốt ngắt dòng','Dụng cụ của Mustafa giữ được bánh răng. Nước trong nhánh bắc đã lắng xuống.'],
 ['veyrath-cut-center','disconnect','Ngắt nhánh giữa',42,21.2,'Khóa đường hồi lưu','Tiếng rung dưới lòng kênh dừng hẳn sau khi chốt mới được cài vào.'],
 ['veyrath-cut-south','disconnect','Ngắt nhánh nam',34,39.5,'Đóng van an toàn','Nước sạch bắt đầu trở lại ở phần ruộng phía nam.'],
 ['veyrath-log-one','records','Sổ trực trạm',57.5,14.8,'Thu thập bản ghi','Người canh trạm đã ghi lại một lệnh chuyển dòng không có chữ ký của chỉ huy.'],
 ['veyrath-log-two','records','Bản vẽ tuyến ngầm',62,19,'Sao lại tuyến ống','Một đường dẫn tiếp tục đi về phía bắc, tới công trình không có tên trên bản đồ dân sự.'],
 ['veyrath-seed-one','seeds','Luống hạt ở bờ cao',14,26,'Lấy mẫu hạt sống','Những hạt không chạm nước kênh vẫn có mầm xanh.'],
 ['veyrath-seed-two','seeds','Khoảnh ngô bên cầu',26,37.5,'Lấy mẫu ngô','Lớp đất phía ngoài bờ kênh giữ được màu nâu tự nhiên.'],
 ['veyrath-seed-three','seeds','Gốc mía còn xanh',60,37,'Lấy mẫu mía','Những chồi non này có thể đem về cho Hannah kiểm tra.']
].map(([id,group,name,x,y,action,description])=>({id,group,name,x,y,action,description,prop:'rubble'}));
W.QUEST_POINTS_BY_ZONE[ID]=points;W.NPC_QUOTES.maren=MAR.quote;
const portal={id:'portal-arragona-veyrath',x:3.4,y:14.1,destination:ID,arrivalPortalId:'portal-veyrath-arragona',name:'Lối tới Đồng Hoang Veyrath',color:'#e6ca7c'};
W.PORTALS.arragona.push(portal);W.ZONES.arragona.portals=W.PORTALS.arragona;
const fixed=(type,x,front,w,depth,size)=>({type,x:x-w/2,y:front-depth,w,h:depth,size:size||w});
const buildings=[fixed('veyrathWindmill',20,11,2.4,1.6,5.4),fixed('veyrathWindmill',66,31,2.4,1.6,5.4),fixed('veyrathWindmill',14,42,2.4,1.6,5.4),fixed('veyrathFarm',72,43,4.2,2,5.5),fixed('veyrathBarn',65,40,4,2.1,5.6),fixed('veyrathFarm',11,9,3.6,1.7,4.8),fixed('veyrathStation',61,10,6,2.4,7.3),fixed('veyrathSluice',52.7,5.5,2.1,1.1,3),fixed('veyrathSluice',46.7,29.2,2.1,1.1,3),fixed('veyrathAqueduct',26,6,5,1.2,6)];
const canal=[[50,0],[50,13],[44,13],[44,32],[36,32],[36,48]],bridges=[{x:50,y:8,vertical:true},{x:44,y:22,vertical:true},{x:36,y:39,vertical:true}];
const water=[{x:48.9,y:.5,w:2.2,h:5.5},{x:48.9,y:10,w:2.2,h:4.1},{x:42.9,y:11.9,w:8.2,h:2.2},{x:42.9,y:14.1,w:2.2,h:5.9},{x:42.9,y:24,w:2.2,h:9.1},{x:34.9,y:30.9,w:10.2,h:2.2},{x:34.9,y:33.1,w:2.2,h:3.9},{x:34.9,y:41,w:2.2,h:6.5}].map(o=>({...o,type:'veyrathCanal'}));
const roads=[[[85.5,40.3],[76,37],[56,36],[36,39],[22,36],[12,22],[20,11]],[[36,39],[44,22],[58,20],[61,14],[70,8.5]],[[20,11],[32,9],[50,8],[61,14]]];
const fields=[{x:5,y:15,w:16,h:7},{x:18,y:24,w:15,h:8},{x:4,y:32,w:17,h:6},{x:54,y:28,w:15,h:7},{x:59,y:39,w:12,h:5}];
const base={id:ID,name:'Đồng Hoang Veyrath',subtitle:'Mùa gặt dưới dòng nước chảy ngược',width:88,height:48,minLevel:40,maxLevel:45,levelLabel:'Quái Lv.40 – 45',spawn:{x:82,y:40},npcs:[MAR],encounters:[],resources:[],obstacles:[...water,...buildings],props:[],canal,bridges,roads,fields,color:'#8b8954',portals:[{id:'portal-veyrath-arragona',x:85.5,y:40.3,destination:'arragona',arrivalPortalId:portal.id,name:'Lối về Làng Arragona',color:'#e9d694'}]};
const seedRandom=(seed)=>{let n=(seed||190531)>>>0;return()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);};
const close=(a,b,d)=>Math.hypot(a.x-b.x,a.y-b.y)<d;
function generate(seed){
 const random=seedRandom(seed),zone={...base,npcs:base.npcs.map(n=>({...n})),obstacles:[...water,...buildings],props:[],resources:[],encounters:[{...BOSS,members:BOSS.members.map(m=>({...m}))}]},reserved=[base.spawn,...base.portals,MAR,BOSS,...points],occupied=[...reserved],roll=(a,b)=>a+Math.floor(random()*(b-a+1));
 const distanceToRoad=p=>Math.min(...roads.flatMap(road=>road.slice(1).map(([bx,by],i)=>{const [ax,ay]=road[i],dx=bx-ax,dy=by-ay,t=Math.max(0,Math.min(1,((p.x-ax)*dx+(p.y-ay)*dy)/(dx*dx+dy*dy)));return Math.hypot(p.x-ax-t*dx,p.y-ay-t*dy);}))); 
 for(let i=0;i<85;i++){const p={x:2+random()*84,y:2+random()*44};if(distanceToRoad(p)<2||reserved.some(o=>close(o,p,3.8))||!W.walkable(zone,p))continue;zone.obstacles.push({...p,r:.38,type:i%4?'veyrathTree':'rock',size:2+random()*1.2,variant:i%3});}
 W.invalidateCollision(zone);
 // One reachability flood per generated visit replaces dozens of separate A* searches.
 const nx=zone.width+1,reachable=new Uint8Array(nx*(zone.height+1)),queue=[Math.round(zone.spawn.y)*nx+Math.round(zone.spawn.x)];reachable[queue[0]]=1;
 for(let head=0;head<queue.length;head++){const key=queue[head],x=key%nx,y=Math.floor(key/nx);for(const [dx,dy]of [[1,0],[-1,0],[0,1],[0,-1]]){const xx=x+dx,yy=y+dy,k=yy*nx+xx;if(xx<1||yy<1||xx>=zone.width||yy>=zone.height||reachable[k])continue;const p={x:xx,y:yy};if(W.walkable(zone,p)&&W.lineClear(zone,{x,y},p)){reachable[k]=1;queue.push(k);}}}

 const sites=[['ironBoar',40,13,21],['ironBoar',41,19,30],['ironBoar',42,8,41],['ironBoar',40,27,39],['ashVulture',40,59,38],['ashVulture',41,63,24],['ashVulture',42,75,19],['ashVulture',43,52,31],['lostSentinel',41,29,8],['lostSentinel',42,58,16],['lostSentinel',43,67,15],['lostSentinel',44,72,29],['lostSentinel',42,28,23],['waterEffigy',43,25,16],['waterEffigy',44,33,32],['waterEffigy',45,55,9],['waterEffigy',45,62,34]];
 function place(anchor,spacing){for(let tries=0;tries<1200;tries++){const p=anchor?{x:anchor.x+(random()-.5)*5,y:anchor.y+(random()-.5)*5}:{x:3+random()*82,y:3+random()*42};p.x=Math.round(p.x);p.y=Math.round(p.y);if(!W.walkable(zone,p)||occupied.some(o=>close(o,p,spacing))||!reachable[p.y*nx+p.x])continue;occupied.push(p);return p;}throw Error('Veyrath entity has no clear position');}
 sites.forEach(([type,level,x,y],i)=>{const p=place({x,y},2.4),members=Array.from({length:type==='ashVulture'?roll(1,3):roll(2,3)},()=>({type,level}));zone.encounters.push({id:'veyrath-'+type+'-'+i,name:W.FOES[type].name,...p,members,icon:W.FOES[type].icon,reward:members.reduce((n,m)=>n+W.enemyXP(m),0)});});
 for(const [type,range]of Object.entries({sandal:[10,14],copper:[7,10],stone:[2,4]}))for(let i=0,n=roll(...range);i<n;i++)zone.resources.push({id:'veyrath-'+type+'-'+i,type,...W.RESOURCES[type],...place(null,1.8)});
 for(let i=0;i<180;i++){const p={x:2+random()*84,y:2+random()*44};if(!W.walkable(zone,p)||distanceToRoad(p)<1.8||reserved.some(o=>close(o,p,1.1)))continue;zone.props.push({...p,type:i%5?'veyrathScrub':'veyrathSacks',size:i%5?.35+random()*.4:1,variant:i%4});}
 return zone;
}
W.registerZone(base,{generate,levels:[40,45],boss:BOSS,resources:{sandal:[10,14],copper:[7,10],stone:[2,4]},produce:['rice','corn','sugarcane','ginger'],region:'solgaard'});
W.ENCOUNTER_COUNTS.veyrath=18;W.REGIONS.solgaard.levelLabel='Lv1–45';W.VEYRATH_ID=ID;W.VEYRATH_MINIBOSS=BOSS;
const oldKit=N.kit;
function kit(actor){
 const kind=actor.foeType||actor.species||actor.archetype;if(!TYPES.includes(kind))return oldKit(actor);
 const magic=['waterEffigy','vaulden'].includes(kind),type=magic?'magic':'physical',attr=magic?'innerPower':'strength',scale=actor.damageScale||1;
 const hit=(id,name,range,cost,cd,lo,hi,extra={})=>({id:id==='attack'?id:`npc-${kind}-${id}`,name,icon:'✦',activation:'active',type:'action',kind:'enemy',range,cost:cost*5,cd,damageType:type,[type]:{min:{[attr]:lo*scale},max:{[attr]:hi*scale}},...extra});
 const buff=(id,name,cost,cd,effects,extra={})=>({id:`npc-${kind}-${id}`,name,icon:'◇',activation:'active',type:'bonus',kind:'self',range:0,cost:cost*5,cd,buffs:effects,...extra});
 let skills;
 if(kind==='ironBoar')skills=[hit('attack','Nanh Sắt Cắn Xé',1.5,0,0,.85,1),hit('gore','Nanh Móc Rách Thịt',1.5,3,2,1,1.15,{status:{type:'bleed',turns:2,chance:40,requiresHit:true}}),hit('charge','Vai Sắt Xung Phá',3.5,4,4,.95,1.15,{teleportToTarget:true,status:{type:'knockback',turns:0,chance:35,distance:1,requiresHit:true}}),buff('bristle','Lông Gai Thiết Bì',3,4,[{type:'npcStats',name:'Lông Gai Thiết Bì',turns:2,statPercent:{armor:.18}}])];
 if(kind==='ashVulture')skills=[hit('attack','Mỏ Tro',1.5,0,0,.85,1.05),hit('dive','Vuốt Sà Đoạt Mồi',4,3,4,.95,1.12,{teleportToTarget:true,leap:true}),hit('dust','Bụi Cánh Tro',2.5,4,4,.75,.9,{kind:'area',shape:'cone',angle:Math.PI*.4,status:{type:'blind',turns:1,chance:35,power:.2,requiresHit:true}}),buff('wings','Cánh Lượn Tránh Đòn',3,4,[{type:'evasionBuff',name:'Cánh Lượn Tránh Đòn',turns:2,amount:9}])];
 if(kind==='lostSentinel')skills=[hit('attack','Thương Trạm Gãy',1.5,0,0,.9,1.05),hit('shove','Xô Khiên Canh Trạm',1.5,3,2,1,1.12,{status:{type:'knockback',turns:0,chance:45,distance:1.2,requiresHit:true}}),buff('watch','Thế Canh Dẫn Thủy',3,4,[{type:'npcStats',name:'Thế Canh Dẫn Thủy',turns:2,statPercent:{armor:.18,magicResist:.1}}]),hit('sweep','Lệnh Khóa Cầu',1.5,4,4,.8,1,{kind:'area',radius:1.4,status:{type:'weakness',turns:1,chance:35,power:.12,requiresHit:true}})];
 if(kind==='waterEffigy')skills=[hit('attack','Thủy Thạch Đạn',4.5,0,0,.85,1),hit('jet','Luồng Nén Rạn Đá',4.5,4,2,1,1.15,{kind:'area',shape:'line',width:.85}),hit('pool','Vũng Nước Trì Trệ',4,4,4,.8,.95,{kind:'area',radius:1.5,status:{type:'slow',turns:1,chance:65,power:.35,requiresHit:true}}),buff('ward','Màng Nước Hộ Thạch',3,4,[],{shieldFlat:12,shieldInnerPower:.4,shieldTurns:2})];
 if(kind==='vaulden'){const mixed={physical:{min:{innerPower:.18},max:{innerPower:.23}}};skills=[hit('attack','Thương Dẫn Thủy',1.5,0,0,.75,.9,mixed),hit('lance','Thương Áp Lực',4.2,4,2,.95,1.1,{...mixed,kind:'area',shape:'line',width:1}),hit('burst','Vỡ Ống Dẫn',4,5,4,.85,1,{kind:'area',radius:1.6,status:{type:'slow',turns:1,chance:50,power:.3,requiresHit:true}}),buff('command','Mệnh Lệnh Cuối Cùng',4,4,[{type:'npcStats',name:'Mệnh Lệnh Cuối Cùng',turns:2,statPercent:{armor:.15,magicResist:.15}}],{npcAllies:true,radius:2.5})];}
 return skills.map((skill,index)=>({...skill,art:{atlas:'veyrath',index:TYPES.indexOf(kind)*6+index+1,rows:6,cols:6,aspect:1}}));
}
N.kit=kit;
root.RemnantItemArt.registerArt([['veyrath-station-tag',2,5],['veyrath-pressure-core',3,5],['veyrath-repair-core',3,5]].map(([id,row,col])=>({key:'quest:'+id,file:'icons-veyrath.webp',width:1152,height:1152,rect:[col*192+1,row*192+1,190,190]})));
function portrait(unit){const type=unit.foeType||unit.species||unit.archetype||unit.id,row=type==='maren'?5:TYPES.indexOf(type);if(row<0)return '';return `<svg class="actor-art actor-portrait ${type==='maren'?'npc-portrait npc-square-portrait':'foe-portrait'}" data-actor-sheet="veyrath-portraits" data-actor-id="${type}" viewBox="1 ${row*192+1} 190 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="assets/icons-veyrath.webp" width="1152" height="1152"/></svg>`;}
const visual={ironBoar:[['fang','steel'],['fang','blood'],['lunge','steel'],['armor','steel']],ashVulture:[['fang','steel'],['pounce','steel'],['gale','steel'],['evade','shadow']],lostSentinel:[['stab','steel'],['hammer','steel'],['armor','steel'],['cleave','steel']],waterEffigy:[['arcane','ice'],['piercing','ice'],['frost','ice'],['shield','ice']],vaulden:[['stab','ice'],['piercing','ice'],['fireball','ice'],['warcry','gold']]};
function skillVFX(skill,actor){const type=actor.foeType||actor.species||actor.archetype;if(!visual[type])return null;const index=kit(actor).findIndex(s=>s.id===skill.id),v=visual[type][Math.max(0,index)];return {style:v[0],color:{ice:'#72d9e4',steel:'#d4c9ac',blood:'#d07772',shadow:'#a5a6c5',gold:'#e8cb7c'}[v[1]]};}
root.RemnantVeyrath={skillVFX,ID,TYPES,MAR,BOSS,points,roads,bridges,fields,portrait,generate};
})(globalThis);
