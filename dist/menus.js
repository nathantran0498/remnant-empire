(function(root){
  'use strict';
  const P=root.RemnantProgression,R=root.RemnantRules,$=s=>document.querySelector(s);
  const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const rarityOf=item=>P.RARITIES.find(r=>r.id===item.rarity);
  const itemIcon=item=>root.RemnantItemArt.gear(item);
  function prepareNavigation(){
    const icons={
      character:'M5 14V9Q5 4 12 2Q19 4 19 9V14L16 20L13.5 22V14L18 11L12 12L6 11L10.5 14V22L8 20Z M12 3V9M8 7L12 9L16 7',
      companions:'M12 3L16 7L12 13L8 7ZM8 11L3 7L2 12L6 18L12 22L18 18L22 12L21 7L16 11L12 17ZM3 12L7 15M21 12L17 15M12 17V22',
      skills:'M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9ZM5 6L4 4L6 5M19 6L20 4L18 5M5 18L4 20L6 19M19 18L20 20L18 19M12 9L14 12L12 15L10 12Z',
      inventory:'M9 5V3H15V5M4 11L3 18Q3 21 6 21H18Q21 21 21 18L20 11M4 6Q12 3 20 6L21 11L14 14H10L3 11ZM10 12H14V16H10ZM7 14V19M17 14V19',
      quests:'M5 3H18Q22 3 21 8H17M17 18V6Q17 3 20 3M5 3Q3 3 3 6V18M2 17H14Q14 21 17 21H5Q2 21 2 17ZM17 21Q20 21 20 17H17M7 8H13M7 11H12M7 14H10',
      friends:'M8 12A4 4 0 1 0 8 4A4 4 0 1 0 8 12ZM2 20V18Q3 14 8 14Q13 14 14 18V20ZM15 5A3.5 3.5 0 1 1 15 12M16 14Q22 14 22 20H17',
      ranked:'M3 2L7 3L19 16L16 19L3 6ZM13 19L19 13M18 18L22 22M20 22L22 20M14 8L18 3L22 2L21 6L17 11M10 16L7 19L4 16L8 12M4 13L11 20M6 18L2 22M2 20L4 22'
    };
    const labels={character:'Nhân vật',companions:'Đồng Hành',skills:'Kỹ năng',inventory:'Túi đồ',quests:'Nhiệm vụ',friends:'Bạn Bè',ranked:'Đấu trường'};
    $('.nav-pages [data-view="quests"]').insertAdjacentHTML('afterend','<button type="button" data-view="friends"><b id="friend-ribbon" hidden></b></button>');
    document.querySelectorAll('.nav-pages [data-view]').forEach(button=>{
      const id=button.dataset.view,badge=button.querySelector('b');
      button.setAttribute('aria-label',labels[id]);
      button.innerHTML=`<span class="nav-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[id]}"/></svg></span><span class="nav-label">${labels[id]}</span><i aria-hidden="true"></i>`;
      if(badge)button.append(badge);
    });
  }
  // Keep one set of navigation buttons, including the live ribbons and server actions.
  function compactNavigation(){
    const compact=root.matchMedia('(max-width:950px), (max-height:540px) and (max-width:1200px)');
    const nav=$('.app-navigation'),drawer=document.createElement('dialog');
    drawer.id='journey-menu';
    drawer.setAttribute('aria-label','Điều hướng');
    drawer.innerHTML='<button type="button" class="journey-close" aria-label="Đóng menu" autofocus>×</button>';
    nav.before(drawer);
    const toggle=document.createElement('button');
    toggle.id='journey-toggle';
    toggle.type='button';
    toggle.setAttribute('aria-controls',drawer.id);
    toggle.setAttribute('aria-haspopup','dialog');
    toggle.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 5h20M2 12h20M2 19h20"/></svg>Menu';
    $('.topbar').prepend(toggle);
    function close(){
      if(drawer.open)drawer.close();
      toggle.setAttribute('aria-expanded','false');
    }
    const testBar=$('#test-session-bar');
    function sync(){
      close();
      if(compact.matches){
        drawer.append(nav);
        if(testBar)nav.append(testBar);
      }else{
        drawer.after(nav);
        if(testBar)$('.topbar').after(testBar);
      }
    }
    sync();
    compact.addEventListener('change',sync);
    toggle.onclick=()=>{drawer.showModal();drawer.scrollTop=0;toggle.setAttribute('aria-expanded','true');};
    drawer.addEventListener('close',()=>toggle.setAttribute('aria-expanded','false'));
    drawer.addEventListener('click',e=>{
      if(e.target===drawer||e.target.closest('button:enabled:not(#test-apply-level)'))close();
    },true);
    const tracker=$('#world-quest-tracker');
    if(tracker){
      const flag=document.createElement('button');
      flag.id='tracker-toggle';
      flag.type='button';
      flag.setAttribute('aria-controls',tracker.id);
      function setOpen(open){
        flag.setAttribute('aria-expanded',String(open));
        flag.textContent=open?'Thu gọn ↑':'⚑ Nhiệm vụ';
      }
      setOpen(true);
      flag.onclick=()=>setOpen(flag.getAttribute('aria-expanded')!=='true');
      tracker.before(flag);
    }
    return function navigate(){
      if(!compact.matches)return;
      close();
      root.scrollTo(0,0);
    };
  }
  function createMenus(bridge){
    prepareNavigation();
    const resetMobileView=compactNavigation();
    const friends=root.RemnantFriends.create(bridge);
    // Current scripts also support a cached document from before class switching.
    if(!$('#change-class'))$('#skill-reset-control').insertAdjacentHTML('beforebegin',`<span id="class-change-control" tabindex="0" data-tooltip-heading="Đổi class" data-tooltip="Lần đầu miễn phí; các lần sau 10,000 Relz"><button id="change-class" class="skill-reset-button" type="button" aria-label="Đổi class" aria-haspopup="dialog" aria-controls="class-change-dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h15m-4-4 4 4-4 4M20 17H5m4-4-4 4 4 4"/></svg></button></span>`);
    if(!$('#class-change-dialog'))document.body.insertAdjacentHTML('beforeend',`<div id="class-change-dialog" class="world-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="class-change-title" aria-describedby="class-change-description" hidden><div class="world-dialog class-change-dialog"><span class="eyebrow">PHÁT TRIỂN NHÂN VẬT</span><h2 id="class-change-title">Đổi class</h2><p id="class-change-current"></p><p id="class-change-description">Trang bị đang mặc được tháo về túi. Toàn bộ điểm kỹ năng được hoàn lại và các ô kỹ năng mang theo được xóa. Giữ nguyên cấp, XP, vật phẩm và tiến độ nhiệm vụ.</p><div id="class-change-grid" class="class-change-grid" aria-label="Chọn class mới"></div><div id="class-change-preview" class="class-change-preview" aria-live="polite"></div><p id="class-change-price"></p><div id="class-change-wallet" class="shop-wallet"></div><p id="class-change-error" class="skill-reset-error" role="status" aria-live="polite"></p><div class="world-dialog-actions"><button type="button" id="cancel-class-change">Hủy</button><button type="button" id="confirm-class-change" class="primary" disabled>Xác nhận đổi class</button></div></div></div>`);
    let view='character',slot='weapon',itemId=null,pendingReset=null,pendingClassChange=null;
    const profile=()=>bridge.profile();
    const itemName=item=>`<span class="rarity-name" style="--rarity:${rarityOf(item).color}">${esc(item.name)}</span>`;
    function identity(){const p=profile(),cls=R.CLASSES[p.classId];return `<div class="workspace-identity"><span class="identity-seal" style="--class-color:${cls.color}">${(root.RemnantActors?.html(p)||R.CLASSES[p.classId].icon)}</span><div><span class="eyebrow">HỒ SƠ NHÂN VẬT</span><h1>${esc(p.name)}<span class="friend-tag">${esc(friends.tag())}</span></h1><p>${p.classId} <span>·</span> Cấp ${p.level} <span>·</span> ${cls.role}</p></div><div class="profile-progress"><b>${p.level===R.MAX_LEVEL?'Cấp tối đa':`${p.xp} / ${R.xpRequired(p.level)} XP`}</b><span class="xp-track"><i style="width:${p.level===R.MAX_LEVEL?100:p.xp/R.xpRequired(p.level)*100}%"></i></span><small>${P.skillPoints(p)} điểm kỹ năng chưa dùng</small></div></div>`;}
    function refresh(){if(!profile())return;const p=profile();const rankedNav=$('.nav-pages [data-view="ranked"]');if(rankedNav){rankedNav.disabled=p.level<root.RemnantRanked.MIN_LEVEL;rankedNav.setAttribute('aria-label',rankedNav.disabled?'Đấu trường · Mở từ Lv30':'Đấu trường');}$('#nav-avatar').innerHTML=(root.RemnantActors?.html(p)||R.CLASSES[p.classId].icon);$('#nav-name').textContent=p.name+friends.tag();$('#nav-class').textContent=`${p.classId} · Lv.${p.level}`;$('#nav-points').textContent=P.skillPoints(p);$('#nav-points').hidden=!P.skillPoints(p);const companionPoints=root.RemnantCompanions.unspentPoints(p),companionBadge=$('#nav-companion-points');companionBadge.textContent=companionPoints;companionBadge.hidden=!companionPoints;companionBadge.setAttribute('aria-label',`${companionPoints} điểm kỹ năng Đồng Hành chưa dùng`);$('.nav-pages [data-view="companions"]').setAttribute('aria-label',companionPoints?`Đồng Hành, ${companionPoints} điểm kỹ năng chưa dùng`:'Đồng Hành');if(view==='character')renderCharacter();if(view==='skills')renderSkills();if(view==='inventory')bridge.inventoryOpened?.();if(view==='quests')bridge.questsOpened?.();if(view==='companions')bridge.companionsOpened?.();if(view==='ranked')bridge.rankedOpened?.();}
    function show(next){
      if(!profile())return;
      if(bridge.canNavigate&&!bridge.canNavigate(next))return;
      if(bridge.busy()){bridge.notify('Hãy chờ hành động hiện tại kết thúc.');return;}
      closeSkill();closeSkillReset(false);closeClassChange(false);
      if(view!==next&&next!=='battle'&&view!=='battle')root.RemnantSFX?.cue(next==='exploration'?'menuClose':'menuOpen');
      if(view!==next)resetMobileView();
      view=next;
      for(const id of ['character','companions','skills','inventory','quests','friends','battle','exploration','ranked'])$('#'+id+'-view').hidden=id!==next;
      document.querySelectorAll('[data-view]').forEach(button=>{button.classList.toggle('nav-current',button.dataset.view===next);button.setAttribute('aria-current',button.dataset.view===next?'page':'false');});
      $('#active-location').textContent={character:'Nhân vật',companions:'Đồng Hành',skills:'Kỹ năng',inventory:'Túi đồ',quests:'Nhiệm vụ',friends:'Bạn Bè',battle:'Chiến trường',exploration:'Thám hiểm',ranked:'Đấu trường'}[next];
      bridge.viewChanged(next);refresh();friends.navigate(next);
      if(next==='battle')bridge.enterBattle();
    }
    function renderCharacterStats(candidateId=itemId){
      const p=profile();if(!p)return;
      const stats=P.characterStats(p),candidate=P.inventoryInSlot(p,slot).find(item=>item.id===candidateId);
      const remove=candidate&&p.equipment[slot]===candidate.id;
      const preview=candidate&&!P.equipReason(candidate,p,slot)?{...p,equipment:{...p.equipment,[slot]:remove?null:candidate.id}}:null;
      const after=preview?P.characterStats(preview):null;
      $('#sheet-preview').textContent=preview?(remove?'NẾU THÁO':'NẾU MẶC'):'HIỆN TẠI';
      renderGearSummary(P.equippedItems(p),preview&&P.equippedItems(preview));
      $('#character-stats').innerHTML=[...R.STAT_SCHEMA,...R.GEAR_STATS].map(([key,label,help])=>{
        const rate=P.RATE_KEYS.has(key),before=Number.parseFloat(P.formatStat(key,stats[key])),next=after?Number.parseFloat(P.formatStat(key,after[key])):before;
        const delta=Number((next-before).toFixed(rate?1:0)),amount=Math.abs(delta).toFixed(rate?1:0),unit=rate?'%':key==='speed'?' m':'';
        const change=delta?`<span class="stat-delta ${delta>0?'stat-increase':'stat-decrease'}" data-stat-change="${key}" data-change="${delta}" aria-label="${delta>0?'Tăng':'Giảm'} ${amount}${rate?' điểm %':unit} ${label}; sau trang bị ${P.formatStat(key,after[key])}"><span aria-hidden="true">${delta>0?'↑':'↓'}</span> ${amount}${unit}</span>`:'';
        return `${key==='strength'?'<p class="stat-group-label">THUỘC TÍNH</p>':key==='energy'?'<p class="stat-group-label">NĂNG LƯỢNG & CHIẾN ĐẤU</p>':key==='damageReduction'?'<p class="stat-group-label">CHỈ SỐ BỔ SUNG</p>':''}<div class="stat-row" data-tooltip="${esc(help)}" data-tooltip-heading="${label}" tabindex="0" data-tooltip-static><span class="stat-label">${label}</span>${change}<b data-stat="${key}">${P.formatStat(key,stats[key])}</b></div>`;
      }).join('');
    }
    function renderGearSummary(items,next=items){
      const projected=next||items,sets=new Map(),effects=new Map();
      for(const i of [...items,...projected])if(i.setId)sets.set(i.setTier,i);
      const html=Array.from(sets,([tier,i])=>{
        const count=pieces=>pieces.filter(g=>g.setId===i.setId&&g.setTier===tier).length;
        const n=count(items),m=count(projected);
        return `<h4>${esc(i.setName)} · Lv.${tier}–${tier+5} · ${n}/7${n!==m?' → '+m+'/7':''}</h4>`+
          P.tombSetBonuses(i.setId,tier).map(b=>{
            const active=n>=b.count,will=m>=b.count;
            return `<div class="${active?'set-active':''}">${b.count} món · +${b.value}% ${b.stats.map(k=>P.labels[k]).join(', ')}${active===will?'':will?' <b class="stat-increase">Sẽ kích hoạt</b>':' <b class="stat-decrease">Sẽ mất</b>'}</div>`;
          }).join('');
      }).join('');
      $('#sheet-sets').innerHTML=html||'Chưa mặc trang bị trấn phái.';
      for(const {special:s} of items)if(s)effects.set(s.effect,(effects.get(s.effect)||0)+s.chance);
      const rows=Array.from(effects,([effect,chance])=>`<div class="gear-effect" tabindex="0" data-tooltip-static data-tooltip-heading="${P.CORE_EFFECTS[effect].name}" data-tooltip="${esc(P.specialText({effect,chance}))}">${P.CORE_EFFECTS[effect].name}<b>${chance}%</b></div>`).join('');
      $('#sheet-effects').innerHTML=rows||'Chưa có hiệu ứng đặc biệt.';
    }
    function renderCharacter(){
      const p=profile(),items=P.equippedItems(p);
      $('#character-heading').innerHTML=identity();
      $('#character-heading .identity-seal').innerHTML=root.RemnantActors.combatPortrait(p);
      $('#equipment-slots').innerHTML=P.SLOTS.map(s=>{const item=items.find(i=>i.slot===s.id);return `<button class="equipment-slot ${slot===s.id?'slot-selected':''} ${item?'slot-filled':''}" data-equipment-slot="${s.id}" aria-pressed="${slot===s.id}" aria-label="${s.name}: ${item?esc(item.name):'Chưa trang bị'}"><span class="slot-icon" style="--rarity:${item?rarityOf(item).color:'#788c74'}">${item?itemIcon(item):s.icon}${item?'<i class="equipped-dot" aria-label="Đang trang bị"></i>':''}</span><span><b>${s.name}${item?` · Lv.${item.requiredLevel}`: ''}</b><small>${item?itemName(item):'Chưa trang bị'}</small></span></button>`;}).join('');
      $('#equipment-count').textContent=`${items.length} / ${P.SLOTS.length} ô đã trang bị`;
      renderInventory();
    }
    function renderInventory(){
      const p=profile(),all=P.inventoryInSlot(p,slot),current=all.find(i=>i.id===itemId),slotInfo=P.SLOTS.find(s=>s.id===slot);
      const sorting=$('#sheet-sort').value;
      if(sorting==='level')all.sort((a,b)=>b.requiredLevel-a.requiredLevel);
      if(sorting==='enhance')all.sort((a,b)=>(b.enhancementLevel||0)-(a.enhancementLevel||0));
      $('#equipment-list-title').textContent=slotInfo.name+' trong túi';$('#equipment-list-count').textContent=`${all.length} phù hợp · ${p.classId}`;
      const list=$('#equipment-list'),scrollTop=list.dataset.slot===slot?list.scrollTop:0;list.dataset.slot=slot;
      list.innerHTML=all.map(item=>{const equipped=p.equipment[slot]===item.id;return `<button class="inventory-item ${item.id===itemId?'item-selected':''}" data-item="${item.id}" aria-pressed="${item.id===itemId}" aria-label="${esc(item.name)} ${item.rarity}${equipped?', Đang trang bị':''}"><span class="item-avatar" style="--rarity:${rarityOf(item).color}">${itemIcon(item)}${equipped?'<i class="equipped-dot" aria-label="Đang trang bị"></i>':''}</span><span class="item-summary">${itemName(item)}<small>${item.rarity} <span>·</span> Lv.${item.requiredLevel||1} <span>·</span> ${Object.entries(item.primary).map(([key,value])=>`${P.labels[key]} ${P.formatStat(key,value)}`).join(' · ')}</small></span><span class="item-chevron">${equipped?'✓':'›'}</span></button>`;}).join('');
      list.scrollTop=scrollTop;
      renderCharacterStats(current?.id);
      const bubble=$('#equipment-bubble');bubble.hidden=!current;
      if(!current){$('#equipment-empty').hidden=false;return;}
      $('#equipment-empty').hidden=true;
      const equipped=p.equipment[slot]===current.id,unavailable=P.equipReason(current,p,slot);globalThis.RemnantUI.announcePopup('equipment-bubble');
      const worn=P.equippedItems(p).find(i=>i.slot===slot);
      bubble.innerHTML=`<p class="gear-worn">Đang mặc · ${esc(worn?.name||'Ô trống')}</p><button class="bubble-close" data-close-item aria-label="Đóng thông tin trang bị">×</button>${root.RemnantEconomy.gearHTML(current,{equipped})}<div class="item-detail-footer"><span>${equipped?'● Đang trang bị':'Có trong túi đồ'}</span><button class="primary equip-button" data-toggle-equipment="${current.id}" ${bridge.canEdit()&&!unavailable?'':'disabled'}>${equipped?'Tháo trang bị':'Trang bị'} ${equipped?'−':'→'}</button></div>${unavailable?`<small>${unavailable}</small>`:bridge.canEdit()?'':'<small>Kết thúc giao tranh để thay trang bị.</small>'}`;
      bubble.scrollTop=0;
    }
    function toggleEquipment(id){
      if(!bridge.canEdit())return bridge.notify('Thay trang bị trước hoặc sau giao tranh.');
      const p=profile(),item=P.inventoryFor(p.classId,p).find(i=>i.id===id);if(!item||P.equipReason(item,p,slot))return bridge.notify(P.equipReason(item,p,slot));
      if(p.equipment[slot]===id)delete p.equipment[slot];else p.equipment[slot]=id;
      root.RemnantSFX?.cue(p.equipment[slot]?'equip':'unequip');bridge.changed('equipment');refresh();$('#sheet-update').textContent='Đã cập nhật chỉ số nhân vật.';
    }
    const board=$('#skills-view'),belt=$('#skill-loadout'),tree=$('#talent-tiers'),inspector=$('#skill-inspector');
    let skillId=null,previewRank=null,drag=null,cancelledSource=null;
    function closeSkill(){cancelDrag();skillId=null;previewRank=null;}
    function loadoutHint(){
      return bridge.canEdit()?'Kéo chiêu đã học vào ô 3–6 hoặc kéo giữa hai ô để đổi chỗ.':'Kết thúc giao tranh để thay đổi kỹ năng.';
    }
    function draggable(p,n){
      return n?.activation==='active'&&P.rankOf(p,n.id)>0&&bridge.canEdit();
    }
    function skillTile(p,n){
      const basic=n.id==='attack',rank=basic?0:P.rankOf(p,n.id),slot=p.loadout.indexOf(n.id);
      const reason=basic?'':P.learnReason(p,n),locked=!basic&&(n.level>p.level||n.prereqs.some(([id,r])=>P.rankOf(p,id)<r));
      const passive=n.activation==='passive',canDrag=!basic&&draggable(p,n);
      const meta=basic?'Đòn thường · Ô 2':('Lv.'+n.level+' · '+(passive?'Nội tại':n.type==='bonus'?'Bonus Action':'Action'));
      const label=esc(n.name+', '+meta+(basic?'':', bậc '+rank+'/5')+(slot>=0?', ô '+(slot+3):''));
      const title=esc(basic?'Luôn có':locked?reason:canDrag?'Kéo vào thanh chiến đấu hoặc nhấn phím 3–6':meta);
      return `<div class="pc-tile${locked?' locked':''}${!rank&&!basic?' unlearned':''}${n.prereqs?.length?' linked':''}${rank?' known':''}">
        <button type="button" class="pc-choice" data-talent="${n.id}" aria-label="${label}" title="${title}" ${canDrag?'data-drag-skill="'+n.id+'" aria-keyshortcuts="3 4 5 6"':''}>
          <span class="pc-art">${R.skillIconHTML(n)}${passive?'<b class="pc-passive">P</b>':''}${slot>=0?'<b class="pc-equipped">'+(slot+3)+'</b>':''}
          ${locked?'<svg class="pc-lock" viewBox="0 0 20 20"><path d="M4 9h12v9H4zm2 0V6a4 4 0 0 1 8 0v3"/></svg>':''}</span>
          <span class="pc-copy"><strong>${esc(n.name)}</strong><small>${basic?'Ô 2':('Lv.'+n.level)}${basic?' · Đòn thường':''}</small>
          ${basic?'':'<span class="pc-ranks" aria-hidden="true">'+Array.from({length:5},(_,i)=>'<i'+(i<rank?' class="on"':'')+'></i>').join('')+'</span>'}</span>
        </button>
        ${!basic&&!reason&&bridge.canEdit()?`<button type="button" class="pc-plus" aria-label="${rank?'Nâng':'Học'} ${esc(n.name)}" data-learn="${n.id}">+</button>`:''}
      </div>`;
    }
    function renderSkills(){
      cancelDrag();
      const p=profile(),nodes=P.nodesFor(p.classId);
      const resetReason=!bridge.canEdit()?'Kết thúc giao tranh để đặt lại kỹ năng.':P.resetSkillReason(p);
      $('#reset-skills').disabled=!!resetReason;
      $('#skill-reset-control').dataset.tooltip='Hoàn lại toàn bộ điểm đã cộng · 5.000 Relz mỗi lần.'+(resetReason?' '+resetReason:'');
      const classReason=!bridge.canEdit()?'Kết thúc giao tranh để đổi class.':P.classChangeCost(p)&&p.relz<P.CLASS_CHANGE_COST?'Cần 10.000 Relz để đổi class.':'';
      $('#change-class').disabled=!!classReason;
      $('#class-change-control').dataset.tooltip=(P.classChangeCost(p)?'Đổi class · 10.000 Relz mỗi lần.':'Lần đổi class đầu tiên miễn phí. Các lần sau 10.000 Relz.')+(classReason?' '+classReason:'');
      $('#skills-heading').textContent=p.name+friends.tag()+' · '+p.classId+' · Lv.'+p.level;
      $('#skills-heading').title=p.level===R.MAX_LEVEL?'Cấp tối đa':p.xp+' / '+R.xpRequired(p.level)+' XP';
      $('#points-available').textContent=P.skillPoints(p);
      $('#pc-hint').textContent=loadoutHint();
      belt.innerHTML=[0,1,2,3].map(i=>{
        const n=nodes.find(a=>a.id===p.loadout[i]);
        return `<button type="button" class="pc-slot" data-drop-slot="${i}" aria-label="Ô ${i+3} · ${esc(n?.name||'Trống')}" ${n?'data-show-skill="'+n.id+'"':''} ${draggable(p,n)?'data-drag-skill="'+n.id+'" aria-keyshortcuts="3 4 5 6"':''}>
          <kbd>${i+3}</kbd>${n?`<span class="pc-art">${R.skillIconHTML(n)}</span><span><strong>${esc(n.name)}</strong><small>Bậc ${P.rankOf(p,n.id)} / 5</small></span>`:'<span class="pc-empty">+</span><span>Ô trống</span>'}
        </button>`;
      }).join('');
      // Columns follow the actual prerequisite chains. Independent skills share a column with the basic attack.
      const columns=[[],[],[{...R.basicAttack(p.classId),id:'attack'}]];
      for(const n of nodes)columns[n.column??2].push(n);
      tree.innerHTML=columns.map((col,i)=>`<section class="pc-lane"><h3>${['Nhánh I','Nhánh II','Độc lập'][i]}</h3>${col.map(n=>skillTile(p,n)).join('')}</section>`).join('');
      if(skillId!=='attack'&&!nodes.some(n=>n.id===skillId))skillId=p.loadout.find(Boolean)||nodes[0].id;
      inspectSkill(skillId,previewRank);
    }
    function inspectSkill(id,preview=null){
      const p=profile(),basic=id==='attack',nodes=P.nodesFor(p.classId),n=basic?R.basicAttack(p.classId):nodes.find(a=>a.id===id);
      if(!n)return;
      skillId=id;previewRank=preview;
      for(const b of board.querySelectorAll('[data-talent],[data-show-skill]'))b.setAttribute('aria-pressed',String((b.dataset.talent||b.dataset.showSkill)===id));
      const rank=P.rankOf(p,id),shown=preview||rank||1,values=P.characterStats(p);
      const skill=basic?n:P.abilityFor(p,id,shown),reason=basic?'':!bridge.canEdit()?'Kết thúc giao tranh để nâng kỹ năng.':P.learnReason(p,n);
      inspector.innerHTML=`<div class="pc-heading"><span class="pc-art">${R.skillIconHTML(skill)}</span><div><small>${basic?'Đòn đánh thường':esc(n.branch)+' · '+(rank?'Bậc '+rank+'/5':'Chưa học')}</small><h2>${esc(n.name)}</h2></div></div>
        ${basic?'':`<div class="pc-preview">Xem bậc ${[1,2,3,4,5].map(r=>`<button type="button" data-preview-rank="${r}" aria-label="Xem bậc ${r}" aria-pressed="${r===shown}">${r}</button>`).join('')}</div>`}
        ${R.skillMetaHTML(skill)}
        <div class="pc-description">${R.skillBodyHTML(skill,values)}</div>
        ${basic?'<p class="pc-condition">Luôn có ở ô 2. Không cần điểm kỹ năng.</p>':`
        <div class="pc-condition"><span>Yêu cầu Lv.${P.skillRankLevel(n,shown)}</span>
          ${n.prereqs.map(([key,r])=>`<button type="button" data-show-skill="${key}" class="${P.rankOf(p,key)>=r?'met':''}">${P.rankOf(p,key)>=r?'✓':'○'} ${esc(nodes.find(a=>a.id===key).name)} · Bậc ${r}</button>`).join('')}
        </div>
        ${shown<5?`<details class="pc-next"><summary>Bậc ${shown+1} · Lv.${P.skillRankLevel(n,shown+1)}</summary>${R.skillBodyHTML(P.abilityFor(p,id,shown+1),values)}</details>`:''}
        <div class="pc-apply">${reason&&rank<5?'<p>'+esc(reason)+'</p>':''}<button type="button" class="primary" data-learn="${id}" ${reason?'disabled':''}>${rank===5?'Đã đạt bậc tối đa':rank?'Nâng lên bậc '+(rank+1)+' · 1 điểm':'Học kỹ năng · 1 điểm'}</button></div>`}`;
    }
    function assignSkill(id,to){
      const p=profile();
      if(!p||view!=='skills'||!Number.isInteger(to)||to<0||to>3||!draggable(p,P.nodesFor(p.classId).find(n=>n.id===id)))return;
      const from=p.loadout.indexOf(id);
      if(from===to)return;
      if(from>=0)p.loadout[from]=p.loadout[to];
      p.loadout[to]=id;skillId=id;previewRank=null;
      bridge.changed('loadout');refresh();
      $('#skill-update').textContent='Đã cập nhật ô '+(to+3)+'.';
    }
    function cancelDrag(){
      if(!drag)return;
      const {source,pointer,ghost}=drag;drag=null;
      if(ghost)cancelledSource=source;
      if(source.hasPointerCapture(pointer))source.releasePointerCapture(pointer);
      ghost?.remove();source.classList.remove('pc-drag-origin');
      board.classList.remove('pc-dragging');
      belt.querySelector('.pc-over')?.classList.remove('pc-over');
      $('#pc-hint').parentElement.style.removeProperty('height');
      $('#pc-hint').textContent=loadoutHint();
    }
    function dropAt(e){return document.elementFromPoint(e.clientX,e.clientY)?.closest('#skill-loadout [data-drop-slot]');}
    board.addEventListener('pointerdown',e=>{
      cancelledSource=null;
      const source=e.target.closest('[data-drag-skill]');
      if(!source||drag||!e.isPrimary||e.button!==0||!bridge.canEdit())return;
      source.setPointerCapture(e.pointerId);
      drag={source,pointer:e.pointerId,x:e.clientX,y:e.clientY,id:source.dataset.dragSkill,owner:profile()};
    });
    board.addEventListener('pointermove',e=>{
      if(!drag||drag.pointer!==e.pointerId)return;
      if(!drag.ghost){
        if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return;
        root.RemnantUI.hideTooltip();
        const ghost=drag.source.querySelector('.pc-art').cloneNode(true);
        ghost.classList.add('pc-ghost');ghost.setAttribute('aria-hidden','true');
        document.body.append(ghost);drag.ghost=ghost;
        // Keep the drop targets still when the hint changes line count.
        const row=$('#pc-hint').parentElement;
        row.style.height=row.getBoundingClientRect().height+'px';
        drag.source.classList.add('pc-drag-origin');board.classList.add('pc-dragging');
      }
      drag.ghost.style.transform=`translate3d(${e.clientX-25}px,${e.clientY-39}px,0) rotate(-6deg)`;
      const target=dropAt(e);
      if(target===drag.target)return;
      drag.target?.classList.remove('pc-over');drag.target=target;target?.classList.add('pc-over');
      const i=target?Number(target.dataset.dropSlot):-1,from=drag.owner.loadout.indexOf(drag.id);
      $('#pc-hint').textContent=i<0?'Thả vào ô sáng để gắn kỹ năng. Thả ra ngoài để hủy.':
        'Ô '+(i+3)+' · '+(from===i?'Giữ nguyên':!drag.owner.loadout[i]?'Gắn kỹ năng':from>=0?'Đổi chỗ':'Thay thế');
    });
    board.addEventListener('pointerup',e=>{
      if(drag?.pointer!==e.pointerId)return;
      const {owner,id,ghost}=drag,target=dropAt(e);
      cancelDrag();
      if(ghost&&target&&owner===profile())assignSkill(id,Number(target.dataset.dropSlot));
    });
    for(const type of ['pointercancel','lostpointercapture'])board.addEventListener(type,e=>{if(e.pointerId===drag?.pointer)cancelDrag();});
    board.addEventListener('dragstart',e=>e.preventDefault());
    board.addEventListener('contextmenu',e=>{if(e.target.closest('[data-drag-skill]'))e.preventDefault();});
    addEventListener('blur',cancelDrag);
    board.addEventListener('keydown',e=>{
      const source=e.target.closest('[data-drag-skill]');
      if(!source||e.altKey||e.ctrlKey||e.metaKey||!/^([3-6])$/.test(e.key))return;
      e.preventDefault();assignSkill(source.dataset.dragSkill,Number(e.key)-3);
      belt.querySelector(`[data-drop-slot="${Number(e.key)-3}"]`)?.focus();
    });
    board.addEventListener('click',e=>{
      const button=e.target.closest('button');if(!button)return;
      if(e.detail&&button===cancelledSource)return;
      const {learn,talent,showSkill,previewRank:preview}=button.dataset;
      if(learn)return learnSkill(learn);
      if(preview){inspectSkill(skillId,Number(preview));inspector.querySelector(`[data-preview-rank="${preview}"]`).focus({preventScroll:true});return;}
      if(!talent&&!showSkill)return;
      inspectSkill(talent||showSkill);
      if(matchMedia('(max-width: 900px)').matches)inspector.scrollIntoView({block:'nearest'});
    });
    function closeSkillReset(restore=true){const wasOpen=!$('#skill-reset-confirm').hidden;pendingReset=null;$('#skill-reset-confirm').hidden=true;if(restore&&wasOpen&&view==='skills')$('#reset-skills').focus();}
    function requestSkillReset(){const p=profile();if(view!=='skills'||!bridge.canEdit()||P.resetSkillReason(p))return;globalThis.RemnantUI.announcePopup('skill-reset-confirm');pendingReset=p;$('#skill-reset-description').textContent=`Tiêu hao 5,000 Relz để hoàn lại ${P.spentPoints(p)} điểm đã cộng. Sau khi đặt lại, bạn có ${P.earnedSkillPoints(p)} điểm kỹ năng chưa dùng.`;$('#skill-reset-wallet').innerHTML=globalThis.RemnantEconomy.walletHTML(p.relz);$('#skill-reset-error').textContent='';$('#skill-reset-confirm').hidden=false;$('#cancel-skill-reset').focus();}
    function confirmSkillReset(){const p=profile();if(!pendingReset||p!==pendingReset||view!=='skills')return closeSkillReset(false);const reason=!bridge.canEdit()?'Kết thúc giao tranh để đặt lại kỹ năng.':P.resetSkillReason(p);if(reason){$('#skill-reset-error').textContent=reason;return;}if(!P.resetSkills(p))return;closeSkillReset(false);closeSkill();bridge.changed('skill-reset');refresh();$('#skill-update').textContent='Đã hoàn lại toàn bộ điểm kỹ năng. Tiêu hao 5,000 Relz.';bridge.notify('Đã đặt lại kỹ năng · −5,000 Relz.');$('#skill-reset-control').focus();}
    $('#reset-skills').addEventListener('click',requestSkillReset);$('#cancel-skill-reset').addEventListener('click',()=>closeSkillReset());$('#confirm-skill-reset').addEventListener('click',confirmSkillReset);$('#skill-reset-confirm').addEventListener('click',event=>{if(event.target===$('#skill-reset-confirm'))closeSkillReset();});
    document.addEventListener('keydown',event=>{if($('#skill-reset-confirm').hidden||event.key!=='Tab')return;const first=$('#cancel-skill-reset'),last=$('#confirm-skill-reset');if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}},true);
    globalThis.RemnantUI.registerPopup('skill-reset-confirm',closeSkillReset);
    function closeClassChange(restore=true){const wasOpen=!$('#class-change-dialog').hidden;pendingClassChange=null;$('#class-change-dialog').hidden=true;if(restore&&wasOpen&&view==='skills')$('#change-class').focus();}
    function renderClassChange(){
      const p=profile(),choice=pendingClassChange?.selected,cost=P.classChangeCost(p);
      $('#class-change-current').textContent=`${p.name} · ${p.classId} · Lv.${p.level} · ${P.spentPoints(p)} điểm đã cộng`;
      $('#class-change-grid').innerHTML=Object.entries(R.CLASSES).map(([id,cls])=>`<button type="button" class="class-card class-change-option ${choice===id?'selected':''}" data-change-class="${id}" aria-pressed="${choice===id}" ${id===p.classId?'disabled':''}><span class="class-emblem">${root.RemnantActors?.html({classId:id,gender:p.gender},true)||cls.icon}</span><strong>${id}</strong><small>${id===p.classId?'Class hiện tại':cls.role}</small></button>`).join('');
      $('#class-change-preview').textContent=choice?`${choice} · ${R.CLASSES[choice].summary} Sau khi đổi: ${P.earnedSkillPoints(p)} điểm kỹ năng chưa dùng.`:'Chọn class muốn chuyển sang.';
      $('#class-change-price').textContent=cost?'Chi phí lần này: 10,000 Relz.':'Lần đổi đầu tiên: Miễn phí. Các lần sau: 10,000 Relz.';
      $('#class-change-wallet').innerHTML=root.RemnantEconomy.walletHTML(p.relz);
      $('#confirm-class-change').textContent=cost?'Đổi class · 10,000 Relz':'Đổi class · Miễn phí';$('#confirm-class-change').disabled=!!P.changeClassReason(p,choice);
    }
    function requestClassChange(){const p=profile();if(view!=='skills'||!bridge.canEdit()||P.classChangeCost(p)&&p.relz<P.CLASS_CHANGE_COST)return;root.RemnantUI.announcePopup('class-change-dialog');pendingClassChange={profile:p,fromClass:p.classId,cost:P.classChangeCost(p),selected:null};$('#class-change-error').textContent='';renderClassChange();$('#class-change-dialog').hidden=false;$('#class-change-grid button:not(:disabled)').focus({preventScroll:true});$('.class-change-dialog').scrollTop=0;}
    function confirmClassChange(){
      const p=profile(),pending=pendingClassChange;if(!pending||pending.profile!==p||pending.fromClass!==p.classId||view!=='skills')return closeClassChange(false);
      const reason=!bridge.canEdit()?'Kết thúc giao tranh để đổi class.':P.changeClassReason(p,pending.selected);if(reason){$('#class-change-error').textContent=reason;return;}
      if(pending.cost!==P.classChangeCost(p)){pending.cost=P.classChangeCost(p);renderClassChange();$('#class-change-error').textContent='Chi phí đã thay đổi. Vui lòng kiểm tra và xác nhận lại.';return;}
      const next=pending.selected,cost=pending.cost;if(!P.changeClass(p,next))return;closeClassChange(false);closeSkill();itemId=null;bridge.changed('class-change');refresh();$('#skill-update').textContent=`Đã chuyển sang ${next}. Hoàn lại toàn bộ điểm kỹ năng và tháo trang bị về túi.`;bridge.notify(`Đã đổi sang ${next} · ${cost?'−10,000 Relz':'Miễn phí'}.`);$('#class-change-control').focus();
    }
    $('#change-class').addEventListener('click',requestClassChange);$('#cancel-class-change').addEventListener('click',()=>closeClassChange());$('#confirm-class-change').addEventListener('click',confirmClassChange);
    $('#class-change-grid').addEventListener('click',event=>{const button=event.target.closest('[data-change-class]');if(!pendingClassChange||!button||button.disabled)return;pendingClassChange.selected=button.dataset.changeClass;$('#class-change-error').textContent='';renderClassChange();$(`[data-change-class="${pendingClassChange.selected}"]`).focus();});
    $('#class-change-dialog').addEventListener('click',event=>{if(event.target===$('#class-change-dialog'))closeClassChange();});
    document.addEventListener('keydown',event=>{const dialog=$('#class-change-dialog');if(dialog.hidden||event.key!=='Tab')return;const buttons=[...dialog.querySelectorAll('button:not(:disabled)')],first=buttons[0],last=buttons.at(-1);if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}},true);
    root.RemnantUI.registerPopup('class-change-dialog',closeClassChange);
    function learnSkill(id){
      if(!bridge.canEdit()||!P.learn(profile(),id))return;
      skillId=id;previewRank=null;bridge.changed('skill');refresh();
      $('#skill-update').textContent='Đã học hoặc nâng cấp kỹ năng. Còn '+P.skillPoints(profile())+' điểm.';
    }
    document.querySelectorAll('[data-view]').forEach(button=>button.addEventListener('click',()=>show(button.dataset.view)));
    $('#equipment-slots').addEventListener('click',event=>{const button=event.target.closest('[data-equipment-slot]');if(!button)return;slot=button.dataset.equipmentSlot;itemId=profile().equipment[slot]||null;renderCharacter();});
    $('#sheet-sort').addEventListener('change',()=>{renderInventory();$('#equipment-list').scrollTop=0;});
    $('#equipment-list').addEventListener('click',event=>{const button=event.target.closest('[data-item]');if(!button)return;itemId=button.dataset.item;renderInventory();});
    $('#equipment-list').addEventListener('mouseover',event=>{const button=event.target.closest('[data-item]');if(button&&!button.contains(event.relatedTarget))renderCharacterStats(button.dataset.item);});
    $('#equipment-list').addEventListener('mouseout',event=>{if(!$('#equipment-list').contains(event.relatedTarget))renderCharacterStats();});
    $('#equipment-list').addEventListener('focusin',event=>{const button=event.target.closest('[data-item]');if(button)renderCharacterStats(button.dataset.item);});
    $('#equipment-list').addEventListener('focusout',event=>{if(!$('#equipment-list').contains(event.relatedTarget))renderCharacterStats();});
    $('#equipment-bubble').addEventListener('click',event=>{event.stopPropagation();if(event.target.closest('[data-close-item]')){itemId=null;renderInventory();}const button=event.target.closest('[data-toggle-equipment]');if(button)toggleEquipment(button.dataset.toggleEquipment);});
    document.addEventListener('keydown',event=>{if(event.key==='Escape'){cancelDrag();itemId=null;if(view==='character'&&profile())renderInventory();}});
    $('#workspace-change-character').addEventListener('click',()=>bridge.creator());
    globalThis.RemnantUI.registerPopup('equipment-bubble',(restore=false)=>{const id=itemId;itemId=null;if(profile())renderInventory();else $('#equipment-bubble').hidden=true;if(restore&&id)$(`[data-item="${id}"]`)?.focus();});
    return {friends,refresh,show,openEquipment(id){const item=P.ownedItems(profile()).find(i=>i.id===id);if(!item)return;slot=item.slot;itemId=id;show('character');},get view(){return view;},reset(){slot='weapon';itemId=null;closeSkill();show('character');}};
  }
  function createCreatorPreview(){
    if(!$('#creator-skill-preview'))document.body.insertAdjacentHTML('beforeend',`<div id="creator-skill-preview" class="world-modal-overlay creator-tree-overlay" role="dialog" aria-modal="true" aria-labelledby="creator-tree-title" hidden><section class="world-dialog creator-tree-dialog"><header class="creator-tree-header"><div id="creator-tree-identity"></div><button type="button" class="bubble-close" id="close-creator-tree" aria-label="Đóng xem trước cây kỹ năng">×</button></header><div class="creator-tree-toolbar"><p>Thử tự do bậc 1–5 · Chỉ số mẫu Lv1, chưa trang bị.</p><div><span id="creator-tree-points" aria-live="polite"></span><button type="button" id="reset-creator-tree">Đặt lại điểm mẫu</button></div></div><div class="creator-tree-body"><div class="creator-tree-scroll" tabindex="0" aria-label="Cây kỹ năng xem trước"><div id="creator-tree-canvas"><svg id="creator-tree-connections" aria-hidden="true"></svg><div id="creator-tree-tiers"></div></div></div><aside id="creator-tree-detail" class="creator-tree-detail" aria-label="Thông tin kỹ năng đang xem" tabindex="0"></aside></div><footer class="creator-tree-footer"><span>Điểm mẫu chỉ dùng để xem trước.</span><button type="button" id="done-creator-tree">Trở lại chọn class</button></footer></section></div>`);
    const modal=$('#creator-skill-preview'),list=$('#creator-tree-tiers'),detail=$('#creator-tree-detail');let sample=null,selected=null,returnFocus=null;
    const rank=id=>P.rankOf(sample,id);
    function close(restore=true){if(modal.hidden)return;modal.hidden=true;$('.creator-wrap')?.removeAttribute('inert');root.RemnantUI.hideTooltip();if(restore&&returnFocus?.isConnected)returnFocus.focus();sample=null;selected=null;}
    function points(){const total=Object.values(sample.ranks).reduce((n,r)=>n+r,0);$('#creator-tree-points').textContent=`Đã thử: ${total} điểm mẫu`;}
    function drawConnections(){if(modal.hidden||!sample)return;const parent=$('#creator-tree-canvas'),r=parent.getBoundingClientRect(),svg=$('#creator-tree-connections'),paths=[];for(const node of P.nodesFor(sample.classId))for(const [required]of node.prereqs){const a=list.querySelector(`[data-preview-node="${required}"]`)?.getBoundingClientRect(),b=list.querySelector(`[data-preview-node="${node.id}"]`)?.getBoundingClientRect();if(!a||!b)continue;const x=a.left+a.width/2-r.left;paths.push(`<path d="M${x},${a.bottom-r.top}L${x},${b.top-r.top}" class="${rank(required)?'sample-path-learned':''}"/>`);}svg.setAttribute('viewBox',`0 0 ${Math.max(1,parent.clientWidth)} ${Math.max(1,parent.scrollHeight)}`);svg.innerHTML=paths.join('');}
    function select(id){if(!sample)return;const basic=id==='attack',node=basic?R.basicAttack(sample.classId):P.nodesFor(sample.classId).find(n=>n.id===id);if(!node)return;selected=id;list.querySelectorAll('[data-preview-node]').forEach(card=>{const active=card.dataset.previewNode===id;card.classList.toggle('sample-selected',active);card.querySelector('[data-preview-skill]')?.setAttribute('aria-pressed',String(active));});const current=basic?1:Math.max(1,rank(id)),skill=basic?node:P.abilityFor(sample,id,current),stats=P.characterStats(sample);
      detail.innerHTML=`<span class="eyebrow">${esc(sample.classId)} · ${basic?'ĐÒN ĐÁNH THƯỜNG':esc(node.branch)}</span><h3>${R.skillIconHTML(skill)} ${esc(node.name)}</h3><div class="skill-detail-meta">${basic?'Sẵn có · Không nâng cấp':`Bậc mẫu ${rank(id)}/5 · Yêu cầu Lv.${P.skillRankLevel(node,current)}`}</div>${R.skillMetaHTML(skill)}<div class="skill-current"><span class="detail-label">${basic?'ĐÒN ĐÁNH THƯỜNG':`XEM BẬC ${current}`}</span>${R.skillBodyHTML(skill,stats)}</div>${!basic&&current<5?`<div class="skill-next"><span class="detail-label">BẬC ${current+1} · Lv.${P.skillRankLevel(node,current+1)}</span>${R.skillBodyHTML(P.abilityFor(sample,id,current+1),stats)}</div>`:''}${!basic?`<div class="skill-prereqs"><span class="detail-label">ĐIỀU KIỆN HỌC TRONG GAME</span>${node.prereqs.length?node.prereqs.map(([required,n])=>`<p>${esc(P.nodesFor(sample.classId).find(s=>s.id===required).name)} bậc ${n}</p>`).join(''):'<p>Không yêu cầu kỹ năng trước.</p>'}</div>`:''}`;detail.scrollTop=0;
    }
    function card(node,basic=false){const r=basic?0:rank(node.id);return `<article class="sample-skill-card ${r?'sample-learned':''}" data-preview-node="${node.id}" style="grid-column:${basic||node.column===null?'1 / -1':node.column+1}"><button type="button" class="sample-skill-inspect" data-preview-skill="${node.id}" aria-pressed="false"><span class="sample-skill-icon">${R.skillIconHTML(node)}</span><span><b>${esc(node.name)}</b><small>${basic?'Đòn đánh thường':node.activation==='passive'?'Bị động':node.type==='bonus'?'Bonus Action':'Action'}</small></span></button>${basic?'<span class="sample-basic-label">SẴN CÓ · KHÔNG NÂNG CẤP</span>':`<div class="sample-rank-controls"><button type="button" data-preview-decrease="${node.id}" aria-label="Giảm bậc mẫu ${esc(node.name)}" ${r?'':'disabled'}>−</button><span data-preview-rank="${node.id}" aria-live="polite">${r}/5</span><button type="button" data-preview-increase="${node.id}" aria-label="Tăng bậc mẫu ${esc(node.name)}" ${r>=5?'disabled':''}>+</button></div>`}</article>`;}
    function render(){const nodes=P.nodesFor(sample.classId);list.innerHTML=`<section class="sample-tier"><h3>GỐC</h3><div class="sample-tier-nodes">${card(R.basicAttack(sample.classId),true)}</div></section>`+[...new Set(nodes.map(n=>n.level))].sort((a,b)=>a-b).map(level=>`<section class="sample-tier"><h3>LV.${level}</h3><div class="sample-tier-nodes">${nodes.filter(n=>n.level===level).map(n=>card(n)).join('')}</div></section>`).join('');points();select(selected||nodes[0].id);requestAnimationFrame(drawConnections);}
    function adjust(id,delta){const node=P.nodesFor(sample.classId).find(n=>n.id===id);if(!node)return;const next=Math.max(0,Math.min(5,rank(id)+delta));if(next===rank(id))return;if(next)sample.ranks[id]=next;else delete sample.ranks[id];const card=list.querySelector(`[data-preview-node="${id}"]`);card.classList.toggle('sample-learned',next>0);card.querySelector('[data-preview-rank]').textContent=`${next}/5`;card.querySelector('[data-preview-decrease]').disabled=next===0;card.querySelector('[data-preview-increase]').disabled=next===5;points();select(id);requestAnimationFrame(drawConnections);}
    list.addEventListener('click',event=>{if(!sample)return;const plus=event.target.closest('[data-preview-increase]'),minus=event.target.closest('[data-preview-decrease]'),inspect=event.target.closest('[data-preview-skill]');if(plus)adjust(plus.dataset.previewIncrease,1);else if(minus)adjust(minus.dataset.previewDecrease,-1);else if(inspect)select(inspect.dataset.previewSkill);});
    list.addEventListener('mouseover',event=>{const button=event.target.closest('[data-preview-skill]');if(button&&!button.contains(event.relatedTarget)&&selected!==button.dataset.previewSkill)select(button.dataset.previewSkill);});list.addEventListener('focusin',event=>{const button=event.target.closest('[data-preview-skill]');if(button&&selected!==button.dataset.previewSkill)select(button.dataset.previewSkill);});
    $('#close-creator-tree').onclick=()=>close();$('#done-creator-tree').onclick=()=>close();$('#reset-creator-tree').onclick=()=>{if(!sample)return;sample.ranks={};const scroll=modal.querySelector('.creator-tree-scroll'),top=scroll.scrollTop;render();scroll.scrollTop=top;$('#reset-creator-tree').focus();};modal.addEventListener('click',event=>{if(event.target===modal)close();});
    document.addEventListener('keydown',event=>{if(modal.hidden||event.key!=='Tab')return;const controls=[...modal.querySelectorAll('button:not([disabled]),[tabindex="0"]')].filter(el=>!el.closest('[hidden]')),first=controls[0],last=controls.at(-1);if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}},true);addEventListener('resize',drawConnections);root.RemnantUI.registerPopup('creator-skill-preview',close);
    return {open({classId,gender},trigger){if(!R.CLASSES[classId])return;sample={classId,gender,level:1,ranks:{},equipment:{},gearCounts:{},loadout:[null,null,null,null],inventoryVersion:1};selected=null;returnFocus=trigger||document.activeElement;root.RemnantUI.announcePopup('creator-skill-preview');$('#creator-tree-identity').innerHTML=`${root.RemnantActors?.portraitHTML({classId,gender})||''}<div><span class="eyebrow">XEM TRƯỚC CLASS</span><h2 id="creator-tree-title">Cây kỹ năng ${esc(classId)}</h2></div>`;modal.hidden=false;$('.creator-wrap')?.setAttribute('inert','');render();modal.querySelector('.creator-tree-scroll').scrollTop=0;$('#close-creator-tree').focus();},close};
  }
  root.RemnantMenus={createMenus,createCreatorPreview};
})(globalThis);
