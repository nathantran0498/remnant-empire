(function(root){
'use strict';
const W=root.RemnantWorld,E=root.RemnantEconomy,N=root.RemnantNPCSkills,Q=root.RemnantQuests;
const npc={id:'justin',name:'Justin',service:'Phụ bản',...W.VEYRATH_ENTRANCES.justin,icon:'⚙',color:'#d0a160',quote:'Máy bơm vẫn chạy mà kênh lại cạn. Nghe kìa… có thứ gì đang gõ trong đường ống.'};
W.ZONES.veyrath.npcs.push(npc);
const boss='metalWarden';
for(const [id,model,name,role,hp,power,type,range] of [
 ['waterServo','hydraulicMachine','Cỗ Máy Thủy Cơ','Vật lý tầm xa · Tia nước áp lực',720,191,'physical',4.5],
 ['boreServo','madMachine','Cỗ Máy Khoan Đục','Vật lý cận chiến · Phá giáp',840,203,'physical',1.5],
 ['shortServo','arcaneMachine','Cỗ Máy Chập Điện','Phép tầm xa · Sốc điện',660,197,'magic',4],
 ['magnetServo','primordialMachine','Cỗ Máy Từ Tính','Phép cận chiến · Vật lý phụ',785,195,'magic',1.5],
 [boss,'transcendentMachine','Cơ Nhân Kim Khí','Trùm · Vật lý cận chiến kèm Phép',2550,225,'physical',1.5]
]){
 const chief=id===boss;
 W.FOES[id]={...W.FOES[model],kind:model,species:model,model,name,role,anchorLevel:50,minLevel:50,maxLevel:105,rank:chief?'boss':undefined,
  health:hp,strength:power,range,type,armor:chief?136:108,magicResist:chief?126:105,accuracy:chief?78:68,evasion:chief?24:18,
  growth:chief?98:41,powerGrowth:7.4,armorGrowth:3.7,resistGrowth:3.6,accuracyGrowth:1,evasionGrowth:.55,energyGrowth:.5,regenGrowth:.2};
}
const oldKit=N.kit;
N.kit=a=>{
 const kit=oldKit(a);
 if(a.dungeonType==='boreServo')return kit.map((s,i)=>i===1?{...s,name:'Mũi Khoan Xé Thép',status:{type:'armorBreak',turns:2,power:.2,chance:50,requiresHit:true}}:s);
 if(a.dungeonType!=='magnetServo')return kit;
 const k=a.damageScale||1;
 return kit.map((s,i)=>i===3?s:{...s,name:['Từ Quyền','Khóa Cực','Bão Mạt Sắt'][i],range:1.5,damageType:'magic',physical:undefined,
  magic:{min:{innerPower:(i===2?.65:.8)*k},max:{innerPower:(i===2?.8:1)*k}},
  secondary:{type:'physical',min:{strength:.22*k},max:{strength:.32*k}}});
};
const item=(id,amount=1,kind='material')=>({id,amount,kind});
function gear(level,grades,random){
 const pick=list=>list[Math.floor(random()*list.length)];
 return item(root.RemnantProgression.dropId(pick(E.equipmentDropPool(level,pick(grades))).id,random),1,'gear');
}
const battleRewards={tokens:[1,2],bossTokens:[7,10],tokenChance:.4,gearChance:.65,gear:[1,3],
 grades:['Uncommon','Uncommon','Rare','Rare','Epic','Legendary']};
function battleLoot(level,chief,pack,random=Math.random){
 const roll=(a,b)=>root.RemnantRules.rollInt(a,b,random),drops=[];
 if(chief||random()<battleRewards.tokenChance)drops.push(item(W.NIGHTMOON_TOKEN,roll(...(chief?battleRewards.bossTokens:battleRewards.tokens))));
 if(chief&&random()<battleRewards.gearChance)for(let n=roll(...battleRewards.gear);n;n--)drops.push(gear(level,battleRewards.grades,random));
 return drops;
}
function chestLoot(level,grade,random){
 const roll=(a,b)=>root.RemnantRules.rollInt(a,b,random),pick=list=>list[roll(0,list.length-1)];
 const drops=[item(W.NIGHTMOON_TOKEN,roll(1,2)),gear(level,['Common','Uncommon','Rare','Epic'],random)];
 if(random()<.7)drops.push(item('knowledge-scroll-'+roll(1,4),roll(1,2),'scroll'));
 const potions=Object.values(E.ITEMS).filter(p=>!p.food&&p.requiredLevel<=level);
 if(random()<.7)drops.push(item(pick(potions).id,roll(1,2),'item'));
 if(random()<.65)drops.push(item(pick(Object.keys(W.MATERIALS).filter(k=>[1,2].includes(W.MATERIALS[k].tier))),roll(1,3)));
 if(random()<.75)drops.push(item(pick(Object.keys(W.COOKING_MATERIALS).filter(k=>!k.endsWith('herb'))),roll(2,5)));
 return {drops,relz:roll(210,380)};
}
const areas=[[18,32,14,9],[22,28,6,5],[16,14,18,15],[11,19,6,5],[1,14,11,15],[33,19,6,5],[38,14,11,15],[22,10,6,5],[17,1,16,10]];
const gates={lever:[22,30,6,1],w:[14,19,1,5],e:[35,19,1,5],north:[22,12,6,1]};
const switches=[
 ['lever','Kéo công tắc',24.9,33],['w','Cửa Tây',16.8,21.5],['e','Cửa Đông',33.2,21.5],
 ['panel-w','Bảng điều khiển Tây',4.5,17],['panel-e','Bảng điều khiển Đông',45.5,17]
].map(([id,name,x,y])=>({id,name,x,y,kind:'mechanism'}));
const countKeys=s=>s.won.filter(i=>i<2).length-Number(!!s.w)-Number(!!s.e);
const opened=(s,key,now)=>key==='lever'?s.opens>0&&now>=s.opens:key==='north'?s.done:s[key];
const ready=(s,i,now)=>!s.won.includes(i)&&!!(i<2?opened(s,'lever',now):i===2?s.w:i===3?s.e:s.done);
function fresh(){return {won:[],paid:[],opens:0,deadline:0};}
function tick(s,now){
 if(!s.deadline||s.deadline>now)return false;
 s.won=s.won.filter(i=>i<2);s.deadline=0;s.first=null;return true;
}
function use(s,key,now){
 if(key==='lever'){if(!s.opens)s.opens=now+2000;return;}
 if(key==='w'||key==='e'){
  if(!s[key]&&countKeys(s)>0)s[key]=true;
  else return 'Cần 1 Thẻ nhân viên từ phòng Trung tâm.';
  return;
 }
 const side=key.slice(6);
 if(!s.won.includes(side==='w'?2:3))return 'Hãy tiêu diệt nhóm canh giữ trong phòng này.';
 if(s.done||s.first===side)return 'Bảng đã hoạt động.';
 if(!s.first){s.first=side;s.deadline=now+600000;}
 else{s.done=true;s.deadline=0;}
}
function status(s,now){
 if(!s.opens)return 'Kéo công tắc phía Nam';
 if(s.opens>now)return 'Đang mở cửa · '+Math.ceil((s.opens-now)/1000)+' giây';
 if(s.done)return s.won.includes(4)?'Cổng về đã mở':'Hạ Cơ Nhân Kim Khí ở phía Bắc';
 const t=Math.max(0,Math.ceil((s.deadline-now)/1000));
 return 'Thẻ nhân viên ×'+countKeys(s)+(s.deadline?' · Mở bảng '+(s.first==='w'?'Đông':'Tây')+' · '+Math.floor(t/60)+':'+String(t%60).padStart(2,'0'):s.w&&s.e?' · Kích hoạt hai bảng':' · Mở cửa Đông và Tây');
}
function statusItem(s,now){
 return s.opens&&s.opens<=now&&!s.done?'sewer-staff-card':null;
}
const flow={fresh,tick,use,ready,status,statusItem,opened,gates,switches};
const sewer=W.registerDungeon({
 slug:'sewer',minLevel:50,entryNpc:'justin',insideNpc:'justin-sewer',shop:'isaac',xp:1.15,relz:1.8,fixedRewards:true,flow,
 boss,bossArena:'factory-control-command',battleLoot,battleRewards,chestLoot,
 zone:{name:'Đường Cống Ngầm',subtitle:'Trạm điều áp Veyrath',width:50,height:42,color:'#477a82',spawn:{x:25,y:38.4},
  floorAreas:areas.map(([x,y,w,h])=>({x,y,w,h})),
  npcs:[{...npc,id:'justin-sewer',x:21.2,y:36.6,quote:'Kéo cần gạt để mở cửa. Hai bảng điều áp phải được bật cách nhau không quá mười phút. Ta có thuốc nếu ngươi cần.'}],
  chests:[[19,16,1],[4,26,2],[46,26,2],[30,4,5]].map(([x,y,stage],i)=>({id:'sewer-cache-'+i,x,y,stage,name:'Rương kỹ thuật',grade:'gold'}))},
 exit:{id:'sewer-return',name:'Về Đồng Hoang Veyrath',x:25,y:3.1,destination:'veyrath',arrivalNpcId:'justin',color:'#7df4df'},
 stages:[
  {name:'Trạm bơm hồi lưu',x:20.3,y:24.4,foes:['waterServo','boreServo','waterServo'],arenaId:'factory-pumps'},
  {name:'Tủ phân phối',x:29.7,y:18,foes:['shortServo','magnetServo','boreServo'],arenaId:'factory-core'},
  {name:'Kíp gác Tây',x:7,y:21.5,foes:['boreServo','waterServo','magnetServo'],arenaId:'factory-depths-wreckage'},
  {name:'Kíp gác Đông',x:43,y:21.5,foes:['magnetServo','shortServo','shortServo'],arenaId:'factory-depths-blackout'},
  {name:'Cơ Nhân Kim Khí',x:25,y:7,foes:[boss],icon:'♛'}
 ],
 decorate(z,state){
  const s=state.flow??=fresh();
  return {...z,flow:s,devices:switches.filter(k=>k.id.startsWith('panel-')?!s.done&&s.first!==k.id.slice(6):k.id==='lever'?!s.opens:!s[k.id])};
 },
 passable(z,p){
  if(!z.flow)return true;
  return !Object.entries(gates).some(([key,[x,y,w,h]])=>!opened(z.flow,key,globalThis.RemnantClock.now()+(z.clockOffset||0))&&p.x>=x&&p.x<=x+w&&p.y>=y&&p.y<=y+h);
 }
});
Q.DEFINITIONS['sewer-pressure']={id:'sewer-pressure',name:'Áp lực dưới lòng đất',type:'side',kind:'boss',npcId:'justin',npcName:'Justin',zoneId:sewer.id,minLevel:50,eligible:[boss],required:1,
 objective:'Đánh bại Cơ Nhân Kim Khí trong Đường Cống Ngầm',intro:'Từ đêm qua, đồng hồ áp suất quay ngược. Lũ máy dưới cống đã chiếm cả hai trạm điều khiển. Hãy dùng thẻ của chúng mở hai cửa, đồng bộ hai bảng trong mười phút và đánh bại Cơ Nhân Kim Khí.',
 readyText:'Kim đồng hồ đã về vạch xanh. Ta lại nghe tiếng nước chảy dưới chân rồi!',rewards:[{type:'xp',amount:1500},{type:'relz',amount:1250}]};
root.RemnantSewer={id:sewer.id,flow,areas};
})(globalThis);

// Bake the riveted deck, flood channels and machinery once. Doors and lamps are live.
(function(root){
const S=root.RemnantSewer,art=root.RemnantFactoryArt;
let cache,thumb;
function rect(g,c,...r){g.fillStyle=c;g.fillRect(...r);}
function prop(g,i,x,y,w){
 const r=art.rects[i],h=w*r[3]/r[2];
 g.drawImage(globalThis.RemnantTextures.get('world-texture-factory'),...r,x-w/2,y-h/2,w,h);
}
function glow(g,x,y,r,c){
 const l=g.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,c);l.addColorStop(1,c.slice(0,7)+'00');rect(g,l,x-r,y-r,2*r,2*r);
}
function pipe(g,x,y,w,h){
 const v=h>w,grad=g.createLinearGradient(x,y,v?x+w:x,v?y:y+h);
 ['#070f11','#455859','#98866a','#4d483e','#192629','#070d0f'].forEach((c,i)=>grad.addColorStop(i/5,c));
 rect(g,grad,x,y,w,h);
 for(let t=.45;t<Math.max(w,h);t+=1.9){
  const b=v?[x-.045,y+t,w+.09,.13]:[x+t,y-.045,.13,h+.09];
  rect(g,'#142023',...b);rect(g,'#b99d70',b[0],b[1],v?b[2]:.04,v?.04:b[3]);
 }
}
S.backdrop=()=>{
 if(cache)return cache;
 if(!['factory','factory-surfaces'].every(k=>globalThis.RemnantTextures.get('world-texture-'+k)?.naturalWidth))return null;
 const c=document.createElement('canvas'),u=42;c.width=50*u;c.height=42*u;
 const g=c.getContext('2d');g.scale(u,u);
 rect(g,'#071218',0,0,50,42);
 const tex=globalThis.RemnantTextures.get('world-texture-factory-surfaces');
 g.globalAlpha=.32;
 for(let i=0;i<50;i+=6)for(let j=0;j<42;j+=6)g.drawImage(tex,512,256,256,256,i,j,6,6);
 g.globalAlpha=1;
 for(const x of [3,12.4,18,30,36.6,46]){
  rect(g,'#082a30',x,0,1.4,42);pipe(g,x-.3,0,.32,42);pipe(g,x+1.38,0,.21,42);
  for(let y=0;y<42;y+=6){glow(g,x+.7,y,2,'#22888d77');prop(g,8,x+.7,y+1,2);}
 }
 for(const [x,y,w,h]of S.areas){
  rect(g,'#04090cf0',x-.85,y-.85,w+1.7,h+1.7);
  for(let i=0;i<w;i+=2)for(const j of [y-.36,y+h+.33])prop(g,0,x+i+1,j,2.12);
  for(const i of [x-.32,x+w+.32]){pipe(g,i-.2,y,.32,h);pipe(g,i+.13,y,.14,h);}
 }
 for(const [x,y,w,h]of S.areas){
  g.save();g.translate(x,y);
  art.floor(g,{width:w,height:h});
  rect(g,'#02171c30',0,0,w,h);
  for(const yy of [.35,h-.35])for(let i=.32;i<w-.32;i+=.55){
   rect(g,'#ceaa5d80',i,yy,.3,.065);rect(g,'#0d181f',i,yy+.09,.09,.07);
  }
  if(w>=10){
   for(const xx of [1.3,w-1.3]){
    prop(g,xx===1.3?2:7,xx,1.25,2.25);prop(g,11,xx,h-1.1,1.9);
    glow(g,xx,1.45,3.6,'#ed863a66');glow(g,xx,h-1.4,3.4,'#39d3d25e');
   }
   for(let i=0;i<4;i++)prop(g,[12,14,13,12][i],w*(.27+.15*i),h*(i%2?.77:.27),i===2?1.25:2.4);
   const cx=w/2,cy=h/2;
   g.strokeStyle='#9ac7ba58';g.lineWidth=.06;
   for(const r of [1.75,1.9,2.35]){g.beginPath();g.arc(cx,cy,r,0,2*Math.PI);g.stroke();}
   for(let i=0;i<24;i++){g.save();g.translate(cx,cy);g.rotate(i*Math.PI/12);rect(g,'#b5a56e88',-.04,1.95,.08,.23);g.restore();}
  }
  g.restore();
 }
 for(const [x,y,w,h]of Object.values(S.flow.gates)){
  for(const d of [-.23,.23])w>h?pipe(g,x,y+h/2+d,w,.11):pipe(g,x+w/2+d,y,.11,h);
 }
 for(const x of [4.5,45.5])prop(g,3,x,17,3.2);
 prop(g,5,25,33,1.6);
 for(const x of [19,31]){prop(g,6,x,7.5,2.6);glow(g,x,7.5,3,'#61b5ff70');}
 for(const [name,x,y]of [['01   /   NAM',25,39.8],['02   /   TRUNG TÂM',25,26.8],['TÂY',6.5,24.6],['ĐÔNG',43.5,24.6],['03   /   LÕI ÁP SUẤT',25,9.6]]){
  g.font='bold .51px "Be Vietnam Pro",sans-serif';g.textAlign='center';g.fillStyle='#ebe5b594';g.fillText(name,x,y);
 }
 cache=c;return c;
};
S.overlay=(g,z,t)=>{
 const now=globalThis.RemnantClock.now()+(z.clockOffset||0),s=z.flow;
 g.save();
 for(const [key,[x,y,w,h]] of Object.entries(S.flow.gates)){
  const open=S.flow.opened(s,key,now),c=open?'#53ffd7':'#ff7446';
  g.save();g.translate(x+w/2,y+h/2);if(w<h)g.rotate(Math.PI/2);
  const l=Math.max(w,h);
  if(!open){
   rect(g,'#101519',-l/2,-.5,l,1);
   for(let i=-l/2;i<l/2;i+=.5){rect(g,'#53595a',i,-.43,.46,.86);rect(g,'#adb1a1',i,-.4,.05,.78);rect(g,'#e8b04f',i,-.09,.34,.18);}
  }
  for(const d of [-1,1]){const a=d*(l/2-.2);glow(g,a,0,1.3,c+'88');rect(g,c,a-.09,-.42,.18,.84);}
  g.restore();
 }
 for(const [k,x,y]of [['w',4.5,17],['e',45.5,17],['lever',25,33]]){
  const on=k==='lever'?s.opens:s.first===k||s.done,c=on?'#57ffb0':'#ffd062';
  glow(g,x,y,1.3+.2*Math.sin(t/360),c+'88');
  if(k==='lever'){g.strokeStyle='#d4e3dc';g.lineWidth=.12;g.beginPath();g.moveTo(x,y+.35);g.lineTo(x+(on?.4:-.4),y-.35);g.stroke();rect(g,c,x+(on?.2:-.6),y-.48,.4,.22);}
  else for(let i=-2;i<=2;i++)rect(g,c,x+i*.26,y-.22,.14,.18);
 }
 g.restore();
};
const mini=root.RemnantWorldArt.minimap;
root.RemnantWorldArt.minimap=z=>{
 if(!z.flow)return mini(z);
 if(thumb)return thumb;
 const bg=S.backdrop();if(!bg)return null;
 const c=document.createElement('canvas');c.width=600;c.height=504;c.getContext('2d').drawImage(bg,0,0,600,504);
 return thumb=c.toDataURL('image/jpeg',.84);
};
})(globalThis);
