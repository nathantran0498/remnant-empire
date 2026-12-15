(function(root){
'use strict';
const groups=[
 ['Thám hiểm','M12 2 2 21l10-4 10 4Z M12 2v15'],
 ['Chiến đấu','M3 3l4 1 13 15-1 1L4 7Z M21 3l-4 1-4 5m-4 4-6 7 1 1 7-6m4-5 5-3 1-4 M4 14l6 6m4 0 6-6'],
 ['Đồng hành','M12 13a5 5 0 1 0 0-10 5 5 0 1 0 0 10 M4 21a8 7 0 0 1 16 0 M3 6a4 4 0 0 0 1 7l-3 4 M21 6a4 4 0 0 1-1 7l3 4'],
 ['Chế tạo','M2 9h20l-4 5h-4v3l4 3H6l4-3v-3H7Z M7 5h10 M12 2v3'],
 ['Phụ bản','M3 21V11a9 9 0 0 1 18 0v10H3Z M8 21V11a4 4 0 0 1 8 0v10 M12 2v5M3 11h5m8 0h5'],
 ['Đấu trường','M6 3h12v5c0 10-12 10-12 0Z M6 5H2q0 7 5 7m11-7h4q0 7-5 7m-5 4v5m-5 0h10'],
 ['Thành tựu ẩn','M4 10h16v11H4Z M7 10V7a5 5 0 0 1 10 0v3 M12 14v3']
];
const journeys=[
 ['Bước tới rừng già','Rừng rậm Irrawa','irrowa'],
 ['Chơi với cá sấu','Đầm lầy Taxorr','taxorr'],
 ['Hậu phương vững chãi','Hậu tuyến Bolspock','bolspock'],
 ['Bên kia chiến tuyến','Tiền đồn Biên giới','frontier'],
 ['Cánh đồng hoa','Thung lũng Mawles','mawles'],
 ['Thủy động sau thác','Thủy động Mawles','mawles-cave','mawles-cave-depths'],
 ['Thôn làng bình yên','Làng Arragona','arragona'],
 ['Quái thú chờ đợi','Bách Thú Cốc','beast-vale'],
 ['Giữa nơi đồng hoang','Đồng hoang Veyrath','veyrath'],
 ['Thám hiểm thủy lực','Nhà Máy Bỏ Hoang','abandoned-factory','abandoned-factory-depths','abandoned-factory-control'],
 ['Tây tiến','Tây Thành Giao','west-relay']
];
const all=[];
function add(group,key,goal,name,description,title='',zones=null){
 all.push({id:key+'-'+goal,group,key,goal,name,description,title,zones});
}
for(const [name,area,...zones] of journeys)add(0,zones[0],zones.length,name,
 zones.length===1?'Đặt chân tới '+area:'Đến cả '+zones.length+' tầng của '+area,'',zones);
function series(group,key,goals,names,action,title){
 goals.forEach((goal,i)=>add(group,key,goal,names[i],action.replace('#',goal),i===goals.length-1?title:''));
}
series(1,'kills',[100,500,2000],['Nhập nghề thợ săn','Khuynh đảo chốn thành','Chấn động thiên hạ'],'Tiêu diệt # quái vật thường','Thợ Săn Cuồng Nộ');
series(1,'minis',[5,30,100],['Thợ săn tiền thưởng','Thợ săn cấp cao','Không hề sợ hãi'],'Hạ gục Miniboss # lần','Thú Săn Mồi');
add(1,'survive',1,'Kẻ sống sót cuối cùng','Thắng đối thủ bằng cấp hoặc cao hơn khi còn từ 5% Máu trở xuống','Kẻ Sống Sót');
add(1,'unassisted',1,'Tay không đánh giặc','Thắng đối thủ bằng cấp hoặc cao hơn mà không dùng thuốc','Đấu Sĩ Tay Đôi');
series(2,'companions',[1,5,10],['Con đường độc đạo','Có thêm đồng đội','Doanh trại'],'Mở khóa # Đồng hành','Thủ Lĩnh');
series(3,'materials',[10,50,200],['Nhập môn luyện kim','Luyện kim nâng cao','Bậc thầy luyện kim'],'Luyện thành công nguyên liệu # lần','Bậc Thầy Luyện Kim');
series(3,'gear',[5,30,100],['Nhập môn chế tạo','Bếp lò bỏng cháy','Bậc thầy chế tạo'],'Chế tạo trang bị # lần','Bậc Thầy Chế Tạo');
series(4,'dungeons',[1,10,25],['Vượt vũ môn','Người khai quật','Nhà khảo cổ'],'Vượt phụ bản # lần','Nhà Khảo Cổ');
for(const [place,name] of [[50,'Đấu sĩ ngoan cường'],[10,'Vang danh tam giới'],[1,'Hùng bá thiên hạ']])
 add(5,'top'+place,1,name,'Lọt vào Top '+place+' Đấu trường',place===1?'Hùng Bá Thiên Hạ':'');
add(5,'champion',1,'Bá Vương','Kết thúc mùa giải ở hạng Thách Đấu','Bá Vương');
const titles=all.filter(a=>a.title),byId=new Map(titles.map(a=>[a.id,a]));
const title=id=>byId.get(id)?.title||'';
const count=n=>Number.isSafeInteger(n)&&n>0?n:0;
function state(p){
 if(!p.achievements||typeof p.achievements!=='object'||Array.isArray(p.achievements)){
  // Old saves keep one respawn timestamp per defeated miniboss, not the full kill history.
  const minis=Object.values(p.world?.minibossRespawnAt||{}).filter(t=>t>0).length;
  p.achievements={minis};
 }
 return p.achievements;
}
function addCount(p,key,n=1){
 const s=state(p);s[key]=count(s[key])+count(n);
}
function sync(p){
 const s=state(p),world=p.world;
 // Positions are initialized for every map. Seeds are generated only on entry.
 for(const a of all)if(a.zones)for(const id of a.zones)
  if(id===world?.zoneId||world?.seeds?.[id]>0)s[id]=1;
 s.companions=Math.max(count(s.companions),Object.values(p.companions?.roster||{}).filter(c=>c.unlocked).length);
 if(!earned(p,s.title))delete s.title;
 return s;
}
function progress(p,a){
 const s=state(p);
 return Math.min(a.goal,a.zones?a.zones.filter(id=>s[id]===1).length:count(s[a.key]));
}
function earned(p,id){const a=byId.get(id);return !!a&&progress(p,a)===a.goal;}
function equip(p,id){
 if(id&&!earned(p,id))return false;
 if(id)state(p).title=id;else delete state(p).title;
 return true;
}
function arena(p,live){
 const s=state(p),K=root.RemnantRanked;
 function place(n){if(n>0)for(const goal of [50,10,1])if(n<=goal)s['top'+goal]=1;}
 if(live.mine?.placed)place(K.top50(live.board,live.number).findIndex(row=>row.self)+1);
 for(const row of live.past){
  if(!row.placed||row.number>=live.number)continue;
  place(finalPosition(row));
  if(K.rankAt(row.rating).index===9)s.champion=1;
 }
}
function finalPosition(row){
 const players=Array(Math.min(50,count(row.players))).fill({rating:0});
 return row.position+root.RemnantRanked.top50(players,row.number).filter(b=>b.bot&&b.rating>row.rating).length;
}
function victory(p,actor,opponentLevel,usedMedicine){
 if(!actor||!(opponentLevel>=actor.level))return;
 const s=state(p);
 if(actor.hp>0&&actor.hp*20<=actor.maxhp)s.survive=1;
 if(!usedMedicine)s.unassisted=1;
}
function dungeon(p,members,bossType){
 addCount(p,'kills',members.filter(m=>m.type!==bossType).length);
 if(members.some(m=>m.type===bossType))addCount(p,'dungeons');
}
// Both lines share an anchor, even near the edge of the map or on a zoomed-out floor.
function paint(g,id,name,x,y,scale,camera,view,self,battle){
 const honor=title(id),size=Math.max(11,Math.round(.29*scale)),line=size+4;
 const top=(y-camera.y)*scale-1.98*scale-(honor?line:0);
 const first=Math.max(size+4+(battle?1.2*scale:0),top);
 g.save();
 g.translate(camera.x,camera.y);g.scale(1/scale,1/scale);
 g.font='bold '+size+'px "Be Vietnam Pro",sans-serif';
 g.textAlign='center';g.textBaseline='alphabetic';g.lineJoin='round';
 g.strokeStyle='#0d1915';g.lineWidth=3.2;
 const width=view.w*scale,limit=width-14;
 const half=Math.min(limit,Math.max(g.measureText(name).width,honor?g.measureText(honor).width:0))/2+6;
 const center=Math.max(half,Math.min(width-half,(x-camera.x)*scale));
 function draw(text,at,color){
  g.fillStyle=color;g.strokeText(text,center,at,limit);g.fillText(text,center,at,limit);
 }
 if(honor)draw(honor,first,'#ffdb8e');
 draw(name,first+(honor?line:0),self?'#f6fff1':'#88f2c2');
 g.restore();
 return camera.y+(first-size)/scale;
}
// Only newly crossed milestones belong in the queue. Restoring a save must
// neither announce every historical unlock nor discard an unseen one.
function createAnnouncements(canShow,save){
 const doc=root.document,host=doc.createElement('div');
 host.id='achievement-banner';
 host.setAttribute('role','status');host.setAttribute('aria-atomic','true');
 doc.querySelector('#exploration-field').append(host);
 let owner=null,known=new Set(),timer=0,current=null;
 const completed=p=>all.filter(a=>progress(p,a)===a.goal).map(a=>a.id);
 function reset(p){
  clearTimeout(timer);timer=0;current=null;owner=p;host.replaceChildren();
  if(!p)return;
  const s=sync(p);
  known=new Set(completed(p));
  const restored=Array.isArray(s.pending)?s.pending.filter(id=>known.has(id)):[];
  if(restored.length){s.pending=[...new Set(restored)];schedule();}
  else delete s.pending;
 }
 function collect(p){
  if(!owner)return;
  owner=p; // XP normalization can replace the active profile within the same session.
  const s=state(p);
  for(const id of completed(p))if(!known.has(id)){
   known.add(id);(s.pending??=[]).push(id);
  }
  if(s.pending?.length)schedule();
 }
 function schedule(){if(!timer)timer=root.setTimeout(update,140);}
 function update(){
  timer=0;
  const ready=canShow()&&!doc.hidden&&!doc.querySelector('dialog[open],.world-modal-overlay:not([hidden])');
  if(current){
   current.classList.toggle('honor-paused',!ready);
  }else if(ready){
   const s=state(owner),a=all.find(a=>a.id===s.pending?.[0]);
   if(!a)return;
   s.pending.shift();if(!s.pending.length)delete s.pending;
   current=doc.createElement('div');current.className='honor-arrival';
   // Names and descriptions come exclusively from the local achievement catalog.
   current.innerHTML=`
    <div class="honor-plaque"><span class="honor-sheen"></span></div>
    <div class="honor-medal" aria-hidden="true">
     <svg viewBox="0 0 100 100" fill="none">
      <defs>
       <linearGradient id="honor-gold" x1=".1" y1="0" x2=".8" y2="1">
        <stop stop-color="#fff6c1"/><stop offset=".35" stop-color="#ffcc60"/><stop offset=".6" stop-color="#c78024"/><stop offset=".85" stop-color="#ffdd82"/><stop offset="1" stop-color="#fff3bf"/>
       </linearGradient>
       <g id="honor-laurel" fill="url(#honor-gold)">
        <path d="M50 87Q13 82 9 48Q11 79 50 84Z"/>
        <path d="M11 57Q2 51 7 38Q14 48 11 57M15 66Q4 65 2 53Q11 57 15 66M22 75Q9 76 6 65Q16 68 22 75M34 83Q19 87 14 76Q24 76 34 83M46 86Q35 96 25 86Q36 83 46 86M15 64Q10 55 18 47Q19 57 15 64M22 73Q14 65 21 57Q24 64 22 73M32 80Q23 77 25 67Q32 72 32 80M46 85Q34 85 33 75Q43 78 46 85"/>
       </g>
      </defs>
      <path d="M30 67L24 98L38 90L46 99L50 72L55 99L64 90L77 98L70 67" fill="#20564b" stroke="#d39c49"/>
      <circle cx="50" cy="46" r="34" fill="#142b26" stroke="url(#honor-gold)" stroke-width="3"/>
      <circle cx="50" cy="46" r="29" stroke="#bc8f50" stroke-dasharray="1 2"/>
      <use href="#honor-laurel"/><use href="#honor-laurel" transform="translate(100) scale(-1 1)"/>
      <path d="M50 0L54 9L64 12L54 15L50 24L46 15L36 12L46 9Z" fill="#ffe9a6"/>
      <g stroke="url(#honor-gold)" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" transform="translate(27 23) scale(1.92)"><path d="${groups[a.group][1]}"/></g>
     </svg>
    </div>
    <div class="honor-copy"><small>Hoàn thành thành tựu</small><strong>${a.name}</strong>
    <span>${a.title?'Mở khóa danh hiệu · <b>'+a.title+'</b>':a.description}</span></div>
    <i aria-hidden="true"></i>`;
   host.replaceChildren(current);
   root.RemnantSFX.cue('questDone');
   save();
  }
  if(current||owner?.achievements?.pending?.length)schedule();
 }
 host.addEventListener('animationend',event=>{
  if(event.target!==current||event.animationName!=='honor-arrive')return;
  current.remove();current=null;
 });
 return {reset,collect};
}
function createPanel(bridge){
 const doc=root.document,nav=doc.querySelector('#record-nav'),panel=doc.querySelector('#record-panel');
 const profile=bridge.profile;
 let tab=0,group=0;
 const icon=i=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${groups[i][1]}"/></svg>`;
 function render(){
  const p=profile(),s=sync(p),done=a=>progress(p,a)===a.goal;
  const heading=doc.querySelector('#character-heading .eyebrow');
  if(heading)heading.textContent=title(s.title)||'HỒ SƠ NHÂN VẬT';
  const total=all.filter(done).length,owned=titles.filter(done).length;
  const labels=['Hồ sơ','Thành tựu','Danh hiệu'],counts=['',total+'/'+all.length,owned+'/'+titles.length];
  nav.innerHTML=labels.map((name,i)=>`<button type="button" data-record="${i}" aria-pressed="${i===tab}">${name} <small>${counts[i]}</small></button>`).join('');
  for(const el of doc.querySelectorAll('#character-view > .character-layout,#character-view > .workspace-footer'))el.hidden=!!tab;
  panel.hidden=!tab;
  if(!tab)return;
  if(tab===2){
   const section=(unlocked,label)=>{
    const rows=titles.filter(a=>done(a)===unlocked);
    return `<section class="title-group ${unlocked?'unlocked':'locked'}" aria-label="${label}">
     <h3>${label} <span>${rows.length}</span></h3>
     ${rows.length?`<div class="record-titles">${rows.map(a=>{
      const active=a.id===s.title;
      return `<article class="${active?'wearing':''} ${unlocked?'earned':''}">${icon(a.group)}<div><b>${a.title}</b><small>${a.name}</small></div>
       ${unlocked?`<button data-wear="${a.id}" ${active?'disabled':''}>${active?'Đang dùng':'Sử dụng'}</button>`:`<button data-find="${a.id}">Xem mốc</button>`}</article>`;
     }).join('')}</div>`:`<p class="title-empty">${unlocked?'Hoàn thành các mốc bên dưới để mở khóa danh hiệu.':'Bạn đã mở khóa tất cả danh hiệu.'}</p>`}
    </section>`;
   };
   panel.innerHTML=`<header><div><small>DANH HIỆU ĐANG DÙNG</small><h2>${title(s.title)||'Chưa chọn danh hiệu'}</h2></div>${s.title?'<button data-wear="">Tháo danh hiệu</button>':''}</header>
    ${section(true,'Đã mở khóa')}${section(false,'Chưa mở khóa')}`;
   return;
  }
  const entries=i=>all.filter(a=>a.group===i);
  const list=entries(group);
  panel.innerHTML=`<div class="record-layout"><nav aria-label="Nhóm thành tựu">${groups.map(([name],i)=>{
   const rows=entries(i);
   return `<button data-group="${i}" aria-pressed="${i===group}">${icon(i)}${name}<small>${rows.length?rows.filter(done).length+'/'+rows.length:'?'}</small></button>`;
  }).join('')}</nav><section><header><h2>${groups[group][0]}</h2>${list.length?`<small>${list.filter(done).length} / ${list.length} hoàn thành</small>`:''}</header>
  ${list.map(a=>{
    const value=progress(p,a);
    return `<article id="record-${a.id}" tabindex="-1" class="${done(a)?'earned':''}"><i aria-hidden="true">${done(a)?'✓':'◇'}</i>
     <div><b>${a.name}</b><p>${a.description}</p>${a.title?`<small>Danh hiệu · ${a.title}</small>`:''}</div>
     <div class="record-goal"><span>${done(a)?'Hoàn thành':value+' / '+a.goal}</span><progress aria-label="${a.name}" value="${value}" max="${a.goal}"></progress></div></article>`;
  }).join('')||'<p class="record-empty">Chưa có thành tựu ẩn.</p>'}</section></div>`;
 }
 nav.onclick=e=>{
  const b=e.target.closest('[data-record]');if(!b)return;
  tab=Number(b.dataset.record);render();nav.querySelector('[aria-pressed=true]').focus({preventScroll:true});
 };
 panel.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  const {group:i,find,wear}=b.dataset;
  if(i!==undefined){group=Number(i);render();panel.querySelector('[aria-pressed=true]').focus({preventScroll:true});}
  if(find){
   group=byId.get(find).group;tab=1;render();
   const row=doc.getElementById('record-'+find);row.focus({preventScroll:true});row.scrollIntoView({block:'center'});
  }
  if(wear!==undefined&&equip(profile(),wear)){bridge.changed('title');render();bridge.notify(wear?'Đang dùng danh hiệu '+title(wear):'Đã tháo danh hiệu');}
 };
 return {render,reset(){tab=group=0;}};
}
root.RemnantAchievements={all,titles,title,sync,progress,equip,addCount,victory,dungeon,arena,finalPosition,paint,createPanel,createAnnouncements};
})(globalThis);
