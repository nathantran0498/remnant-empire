(function(root){
  'use strict';
  const P=root.RemnantProgression,R=root.RemnantRules,$=s=>document.querySelector(s);
  const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const rarityOf=item=>P.RARITIES.find(r=>r.id===item.rarity);
  const itemIcon=item=>root.RemnantItemArt.gear(item);
  function prepareNavigation(){
    const paths={character:'M20 21v-2a5 5 0 0 0-5-5H9a5 5 0 0 0-5 5v2M16 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',companions:'M15 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM16 3a4 4 0 0 1 0 8m5 10v-2a4 4 0 0 0-3-3.87',skills:'m14.5 3 6.5 6.5-10 10-6.5-6.5 10-10ZM13 4l7 7M3 21l4-4m-4-5 9 9',inventory:'M5 7h14l2 14H3L5 7ZM8 8V6a4 4 0 0 1 8 0v2M9 13h6m-6 4h6',quests:'M8 4h11v17H5V4h3Zm1-2h6v4H9V2ZM8 11h8m-8 4h8m-8 4h5'};
    const labels={character:'Nhân vật',companions:'Đồng Hành',skills:'Kỹ năng',inventory:'Túi đồ',quests:'Nhiệm vụ'};
    document.querySelectorAll('.nav-pages [data-view]').forEach(button=>{const id=button.dataset.view,badge=button.querySelector('#nav-points');button.setAttribute('aria-label',labels[id]);button.innerHTML=`<span class="nav-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[id]}"/></svg></span><span class="nav-label">${labels[id]}</span><svg class="nav-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>`;if(badge)button.append(badge);});
  }
  function createMenus(bridge){
    prepareNavigation();
    // Current scripts also support a cached document from before class switching.
    if(!$('#change-class'))$('#skill-reset-control').insertAdjacentHTML('beforebegin',`<span id="class-change-control" tabindex="0" data-tooltip-heading="Đổi class" data-tooltip="Lần đầu miễn phí; các lần sau 10,000 Relz"><button id="change-class" class="skill-reset-button" type="button" aria-label="Đổi class" aria-haspopup="dialog" aria-controls="class-change-dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h15m-4-4 4 4-4 4M20 17H5m4-4-4 4 4 4"/></svg></button></span>`);
    if(!$('#class-change-dialog'))document.body.insertAdjacentHTML('beforeend',`<div id="class-change-dialog" class="world-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="class-change-title" aria-describedby="class-change-description" hidden><div class="world-dialog class-change-dialog"><span class="eyebrow">PHÁT TRIỂN NHÂN VẬT</span><h2 id="class-change-title">Đổi class</h2><p id="class-change-current"></p><p id="class-change-description">Trang bị đang mặc được tháo về túi. Toàn bộ điểm kỹ năng được hoàn lại và các ô kỹ năng mang theo được xóa. Giữ nguyên cấp, XP, vật phẩm và tiến độ nhiệm vụ.</p><div id="class-change-grid" class="class-change-grid" aria-label="Chọn class mới"></div><div id="class-change-preview" class="class-change-preview" aria-live="polite"></div><p id="class-change-price"></p><div id="class-change-wallet" class="shop-wallet"></div><p id="class-change-error" class="skill-reset-error" role="status" aria-live="polite"></p><div class="world-dialog-actions"><button type="button" id="cancel-class-change">Hủy</button><button type="button" id="confirm-class-change" class="primary" disabled>Xác nhận đổi class</button></div></div></div>`);
    let view='character',slot='weapon',itemId=null,skillId=null,pinned=false,hideTimer,suppressSkillFocus=false,pendingReset=null,pendingClassChange=null;
    const profile=()=>bridge.profile();
    const itemName=item=>`<span class="rarity-name" style="--rarity:${rarityOf(item).color}">${esc(item.name)}</span>`;
    function identity(){const p=profile(),cls=R.CLASSES[p.classId];return `<div class="workspace-identity"><span class="identity-seal" style="--class-color:${cls.color}">${(root.RemnantActors?.html(p)||R.CLASSES[p.classId].icon)}</span><div><span class="eyebrow">HỒ SƠ NHÂN VẬT</span><h1>${esc(p.name)}</h1><p>${p.classId} <span>·</span> Cấp ${p.level} <span>·</span> ${cls.role}</p></div><div class="profile-progress"><b>${p.level===30?'Cấp tối đa':`${p.xp} / ${R.xpRequired(p.level)} XP`}</b><span class="xp-track"><i style="width:${p.level===30?100:p.xp/R.xpRequired(p.level)*100}%"></i></span><small>${P.skillPoints(p)} điểm kỹ năng chưa dùng</small></div></div>`;}
    function refresh(){if(!profile())return;const p=profile();$('#nav-avatar').innerHTML=(root.RemnantActors?.html(p)||R.CLASSES[p.classId].icon);$('#nav-name').textContent=p.name;$('#nav-class').textContent=`${p.classId} · Lv.${p.level}`;$('#nav-points').textContent=P.skillPoints(p);$('#nav-points').hidden=!P.skillPoints(p);if(view==='character')renderCharacter();if(view==='skills')renderSkills();if(view==='inventory')bridge.inventoryOpened?.();if(view==='quests')bridge.questsOpened?.();if(view==='companions')bridge.companionsOpened?.();}
    function show(next){
      if(!profile())return;
      if(bridge.canNavigate&&!bridge.canNavigate(next))return;
      if(bridge.busy()){bridge.notify('Hãy chờ hành động hiện tại kết thúc.');return;}
      closeSkill();closeSkillReset(false);closeClassChange(false);view=next;
      for(const id of ['character','companions','skills','inventory','quests','battle','exploration'])$('#'+id+'-view').hidden=id!==next;
      document.querySelectorAll('[data-view]').forEach(button=>{button.classList.toggle('nav-current',button.dataset.view===next);button.setAttribute('aria-current',button.dataset.view===next?'page':'false');});
      $('#active-location').textContent={character:'Nhân vật',companions:'Đồng Hành',skills:'Kỹ năng',inventory:'Túi đồ',quests:'Nhiệm vụ',battle:'Chiến trường',exploration:'Thám hiểm'}[next];
      bridge.viewChanged(next);refresh();
      if(next==='battle')bridge.enterBattle();
    }
    function renderCharacterStats(candidateId=itemId){
      const p=profile();if(!p)return;
      const stats=P.characterStats(p),candidate=P.inventoryInSlot(p,slot).find(item=>item.id===candidateId);
      const after=candidate&&!P.equipReason(candidate,p,slot)&&p.equipment[slot]!==candidate.id?P.characterStats({...p,equipment:{...p.equipment,[slot]:candidate.id}}):null;
      $('#character-stats').innerHTML=[...R.STAT_SCHEMA,...R.EXTRA_STATS].map(([key,label,help])=>{
        const rate=P.RATE_KEYS.has(key),before=Number.parseFloat(P.formatStat(key,stats[key])),next=after?Number.parseFloat(P.formatStat(key,after[key])):before;
        const delta=Number((next-before).toFixed(rate?1:0)),amount=Math.abs(delta).toFixed(rate?1:0),unit=rate?'%':key==='speed'?' m':'';
        const change=delta?`<span class="stat-delta ${delta>0?'stat-increase':'stat-decrease'}" data-stat-change="${key}" data-change="${delta}" aria-label="${delta>0?'Tăng':'Giảm'} ${amount}${rate?' điểm %':unit} ${label}; sau trang bị ${P.formatStat(key,after[key])}"><span aria-hidden="true">${delta>0?'↑':'↓'}</span> ${amount}${unit}</span>`:'';
        return `${key==='damageReduction'?'<p class="stat-group-label">BỔ SUNG TỪ TRANG BỊ / KỸ NĂNG</p>':''}<div class="stat-row" data-tooltip="${esc(help)}" data-tooltip-heading="${label}" tabindex="0" data-tooltip-static><span class="stat-label">${label}</span>${change}<b data-stat="${key}">${P.formatStat(key,stats[key])}</b></div>`;
      }).join('');
    }
    function renderCharacter(){
      const p=profile(),items=P.equippedItems(p),cls=R.CLASSES[p.classId];
      $('#character-heading').innerHTML=identity();
      $('#doll-class-icon').innerHTML=(root.RemnantActors?.html(p,true)||cls.icon);$('#doll-class').textContent=p.classId;$('#doll-caption').textContent=cls.role;
      $('#equipment-slots').innerHTML=P.SLOTS.map(s=>{const item=items.find(i=>i.slot===s.id);return `<button class="equipment-slot ${slot===s.id?'slot-selected':''} ${item?'slot-filled':''}" data-equipment-slot="${s.id}" aria-pressed="${slot===s.id}" aria-label="${s.name}: ${item?esc(item.name):'Chưa trang bị'}"><span class="slot-icon" style="--rarity:${item?rarityOf(item).color:'#788c74'}">${item?itemIcon(item):s.icon}${item?'<i class="equipped-dot" aria-label="Đang trang bị"></i>':''}</span><span><b>${s.name}</b><small>${item?itemName(item):'Chưa trang bị'}</small></span></button>`;}).join('');
      $('#equipment-count').textContent=`${items.length} / ${P.SLOTS.length} ô đã trang bị`;
      renderInventory();
    }
    function renderInventory(){
      const p=profile(),all=P.inventoryInSlot(p,slot),current=all.find(i=>i.id===itemId),slotInfo=P.SLOTS.find(s=>s.id===slot);
      $('#equipment-list-title').textContent=slotInfo.name;$('#equipment-list-count').textContent=`${all.length} phù hợp · ${p.classId}`;
      const list=$('#equipment-list'),scrollTop=list.dataset.slot===slot?list.scrollTop:0;list.dataset.slot=slot;
      list.innerHTML=all.map(item=>{const equipped=p.equipment[slot]===item.id;return `<button class="inventory-item ${item.id===itemId?'item-selected':''}" data-item="${item.id}" aria-pressed="${item.id===itemId}" aria-label="${esc(item.name)} ${item.rarity}${equipped?', Đang trang bị':''}"><span class="item-avatar" style="--rarity:${rarityOf(item).color}">${itemIcon(item)}${equipped?'<i class="equipped-dot" aria-label="Đang trang bị"></i>':''}</span><span class="item-summary">${itemName(item)}<small>${item.rarity} <span>·</span> Lv.${item.requiredLevel||1} <span>·</span> ${Object.entries(item.primary).map(([key,value])=>`${P.labels[key]} ${P.formatStat(key,value)}`).join(' · ')}</small></span><span class="item-chevron">${equipped?'✓':'›'}</span></button>`;}).join('');
      list.scrollTop=scrollTop;
      renderCharacterStats(current?.id);
      const bubble=$('#equipment-bubble');bubble.hidden=!current;
      if(!current){$('#equipment-empty').hidden=false;return;}
      $('#equipment-empty').hidden=true;
      const equipped=p.equipment[slot]===current.id,unavailable=P.equipReason(current,p,slot);globalThis.RemnantUI.announcePopup('equipment-bubble');
      bubble.innerHTML=`<button class="bubble-close" data-close-item aria-label="Đóng thông tin trang bị">×</button>${root.RemnantEconomy.gearHTML(current,{equipped})}<div class="item-detail-footer"><span>${equipped?'● Đang trang bị':'Có trong túi đồ'}</span><button class="primary equip-button" data-toggle-equipment="${current.id}" ${bridge.canEdit()&&!unavailable?'':'disabled'}>${equipped?'Tháo trang bị':'Trang bị'} ${equipped?'−':'→'}</button></div>${unavailable?`<small>${unavailable}</small>`:bridge.canEdit()?'':'<small>Kết thúc giao tranh để thay trang bị.</small>'}`;
      positionItemBubble();
    }
    function positionItemBubble(){
      const bubble=$('#equipment-bubble');if(innerWidth>=1550||bubble.hidden){bubble.style.removeProperty('left');bubble.style.removeProperty('top');return;}
      const anchor=$(`[data-item="${itemId}"]`)?.getBoundingClientRect();if(!anchor)return;
      const width=Math.min(330,innerWidth-24),height=Math.min(bubble.scrollHeight||430,innerHeight-24);
      bubble.style.width=width+'px';bubble.style.left=Math.max(12,Math.min(anchor.right+14+width<=innerWidth?anchor.right+14:anchor.left-width-14,innerWidth-width-12))+'px';bubble.style.top=Math.max(12,Math.min(anchor.top,innerHeight-height-12))+'px';
    }
    function toggleEquipment(id){
      if(!bridge.canEdit())return bridge.notify('Thay trang bị trước hoặc sau giao tranh.');
      const p=profile(),item=P.inventoryFor(p.classId,p).find(i=>i.id===id);if(!item||P.equipReason(item,p,slot))return bridge.notify(P.equipReason(item,p,slot));
      if(p.equipment[slot]===id)delete p.equipment[slot];else p.equipment[slot]=id;
      bridge.changed('equipment');refresh();$('#sheet-update').textContent='Đã cập nhật chỉ số nhân vật.';
    }
    function renderSkills(){
      const p=profile(),cls=R.CLASSES[p.classId],nodes=P.nodesFor(p.classId);
      const resetReason=!bridge.canEdit()?'Kết thúc giao tranh để đặt lại kỹ năng.':P.resetSkillReason(p);$('#reset-skills').disabled=!!resetReason;$('#skill-reset-control').dataset.tooltip='Hoàn lại toàn bộ điểm đã cộng · 5,000 Relz mỗi lần.'+(resetReason?' '+resetReason:'');
      const classReason=!bridge.canEdit()?'Kết thúc giao tranh để đổi class.':P.classChangeCost(p)&&p.relz<P.CLASS_CHANGE_COST?'Cần 10,000 Relz để đổi class.':'';
      $('#change-class').disabled=!!classReason;$('#class-change-control').dataset.tooltip=(P.classChangeCost(p)?'Đổi class · 10,000 Relz mỗi lần.':'Lần đổi class đầu tiên miễn phí. Các lần sau 10,000 Relz.')+(classReason?' '+classReason:'');
      $('#skills-heading').innerHTML=identity();$('#points-available').textContent=P.skillPoints(p);$('#skills-class-title').textContent=`Cây kỹ năng ${p.classId}`;
      $('#skill-branches').innerHTML=cls.branches.map(branch=>`<span>${branch}</span>`).join('');
      $('#skill-loadout').innerHTML=[0,1,2,3].map((index)=>{const node=nodes.find(n=>n.id===p.loadout[index]);return `<div class="loadout-slot"><span>${index+1}</span><b>${node?`${R.skillIconHTML(node)} ${node.name}`:'Ô trống'}</b><small>${node?`Bậc ${P.rankOf(p,node.id)} / 5`:'Học kỹ năng để gắn vào ô'}</small></div>`;}).join('');
      $('#talent-tiers').innerHTML=`<section class="talent-tier basic-attack-tier"><div class="tier-label"><b>GỐC</b><small>Luôn có</small></div><div class="tier-nodes"><div class="talent-wrap" style="grid-column:1 / -1"><small class="talent-branch">ĐÒN ĐÁNH THƯỜNG</small><div class="talent-node talent-learned basic-attack-node" data-talent="attack" data-basic-attack tabindex="0" role="button" aria-label="${esc(R.basicAttack(p.classId).name)}, đòn đánh thường, không nâng cấp" aria-describedby="skill-bubble"><span class="talent-icon" aria-hidden="true">${R.skillIconHTML(R.basicAttack(p.classId))}</span><span class="talent-kind"><i class="resource-icon action-circle"></i></span><span class="basic-attack-label">SẴN CÓ</span></div><b class="talent-name">${esc(R.basicAttack(p.classId).name)}</b></div></div></section>`+[1,5,10,15,20,25,30].map(level=>`<section class="talent-tier ${p.level<level?'tier-locked':''}"><div class="tier-label"><b>LV.${String(level).padStart(2,'0')}</b><small>${level===1?'Khởi đầu':level===20?'Di sản':level===15?'Tinh thông':'Phát triển'}</small></div><div class="tier-nodes">${nodes.filter(n=>n.level===level).map(node=>{const rank=P.rankOf(p,node.id),reason=P.learnReason(p,node),locked=p.level<node.level||node.prereqs.some(([id,r])=>P.rankOf(p,id)<r),equipped=p.loadout.includes(node.id);return `<div class="talent-wrap" style="grid-column:${node.column===null?'1 / -1':node.column+1}"><small class="talent-branch">${node.branch}</small><div class="talent-node ${locked?'talent-locked':''} ${rank?'talent-learned':''} ${equipped?'talent-equipped':''}" data-talent="${node.id}" tabindex="0" role="button" aria-label="${esc(node.name)}, bậc ${rank} trên 5${locked?', Chưa đủ điều kiện':''}" aria-describedby="skill-bubble"><span class="talent-icon" aria-hidden="true">${R.skillIconHTML(node)}</span><span class="talent-kind">${node.activation==='passive'?'∞':node.type==='bonus'?'<i class="resource-icon bonus-diamond"></i>':'<i class="resource-icon action-circle"></i>'}</span><span class="talent-rank">${rank}/5</span><button class="talent-plus" data-learn="${node.id}" ${reason||!bridge.canEdit()?'disabled':''} aria-label="${rank?'Nâng':'Học'} ${esc(node.name)}" data-unavailable-reason="${esc(reason||(!bridge.canEdit()?'Kết thúc giao tranh để nâng kỹ năng.':'Dùng 1 điểm kỹ năng'))}">${rank===5?'✓':'+'}</button></div><b class="talent-name">${node.name}</b></div>`;}).join('')}</div></section>`).join('');
      $('#tree-innate').innerHTML=`<span class="detail-label">HỌC BẰNG ĐIỂM KỸ NĂNG</span><p>Khởi đầu có 1 điểm. Mỗi cấp nhận thêm 1 điểm; mỗi kỹ năng tối đa bậc 5. Bị động chỉ có tác dụng khi đã học.</p>${cls.proposed?'<p>Ranger / Warlock: bộ kỹ năng đề xuất, có thể tiếp tục điều chỉnh.</p>':''}`;
      requestAnimationFrame(drawConnections);
    }
    function drawConnections(){
      if(view!=='skills')return;const parent=$('#talent-canvas'),rect=parent.getBoundingClientRect(),svg=$('#talent-connections'),p=profile();
      const lines=[];for(const node of P.nodesFor(p.classId))for(const [required] of node.prereqs){const a=$(`[data-talent="${required}"]`)?.getBoundingClientRect(),b=$(`[data-talent="${node.id}"]`)?.getBoundingClientRect();if(!a||!b)continue;const x1=a.left+a.width/2-rect.left,y1=a.bottom-rect.top,y2=b.top-rect.top;lines.push(`<path class="${P.rankOf(p,required)?'path-learned':''}" d="M${x1},${y1} L${x1},${y2}"/>`);}
      svg.setAttribute('viewBox',`0 0 ${Math.max(1,rect.width)} ${Math.max(1,rect.height)}`);svg.innerHTML=lines.join('');
    }
    function skillDescription(node,rank){const p=profile();return R.skillBodyHTML(P.abilityFor(p,node.id,rank),P.characterStats(p));}
    function openSkill(id,anchor,pin=false,force=false){
      clearTimeout(hideTimer);hideTimer=null;const p=profile(),isBasic=id==='attack',node=isBasic?R.basicAttack(p.classId):P.nodesFor(p.classId).find(n=>n.id===id),bubble=$('#skill-bubble');if(!node)return;
      if(skillId===id&&!bubble.hidden&&!force){if(pin)pinned=true;return;}
      skillId=id;pinned=pin;
      const rank=P.rankOf(p,id),reason=isBasic?'':P.learnReason(p,node),type=node.activation==='active'?R.damageTypeOf(node):null;
      globalThis.RemnantUI.announcePopup('skill-bubble');bubble.hidden=false;bubble.innerHTML=isBasic?`<button class="bubble-close" data-close-skill aria-label="Đóng thông tin kỹ năng">×</button><div class="eyebrow">${p.classId} · ĐÒN ĐÁNH THƯỜNG</div><h3>${R.skillIconHTML(node)} ${node.name}</h3><div class="skill-detail-meta">Sẵn có · Không nâng cấp</div>${R.skillMetaHTML(node)}<div class="skill-current"><span class="detail-label">HIỆN TẠI</span>${R.skillBodyHTML(node,P.characterStats(p))}</div><p class="sheet-note">Luôn có trong chiến đấu ở ô 2. Không tiêu hao điểm kỹ năng.</p>`:`<button class="bubble-close" data-close-skill aria-label="Đóng thông tin kỹ năng">×</button><div class="eyebrow">${p.classId} · ${node.branch}</div><h3>${R.skillIconHTML(node)} ${node.name}</h3><div class="skill-detail-meta">Bậc ${rank}/5 · Yêu cầu Lv.${node.level}</div>${R.skillMetaHTML(P.abilityFor(p,id))}${node.cd?`<p class="cooldown-note">Chờ hết ${node.cd} lượt kế tiếp của bạn trước khi dùng lại.</p>`:''}<div class="skill-current"><span class="detail-label">${rank?'HIỆN TẠI':'BẬC 1'}</span>${skillDescription(node,Math.max(1,rank))}</div>${rank<5?`<div class="skill-next"><span class="detail-label">XEM TRƯỚC BẬC ${Math.max(1,rank)+1}</span>${skillDescription(node,Math.max(1,rank)+1)}</div>`:''}<div class="skill-prereqs"><span class="detail-label">ĐIỀU KIỆN</span>${node.prereqs.length?node.prereqs.map(([required,n])=>`<p class="${P.rankOf(p,required)>=n?'requirement-met':''}">${P.rankOf(p,required)>=n?'✓':'○'} ${P.nodesFor(p.classId).find(s=>s.id===required).name} bậc ${n}</p>`).join(''):'<p>Không yêu cầu kỹ năng trước.</p>'}</div><div class="skill-learn-footer"><span>${reason||'Tiêu hao 1 điểm kỹ năng'}</span><button data-learn="${id}" ${reason||!bridge.canEdit()?'disabled':''}>${rank===5?'Tối đa':rank?'Nâng cấp +':'Học +'}</button></div>${rank&&node.activation==='active'?`<div class="assign-skill"><span>Gắn kỹ năng vào</span>${[0,1,2,3].map(index=>`<button data-assign="${id}" data-slot="${index}" ${bridge.canEdit()?'':'disabled'}>${p.loadout[index]===id?'✓ ':''}Ô ${index+1}</button>`).join('')}</div>`:''}`;
      bubble.style.width=Math.min(350,innerWidth-24)+'px';
      const rect=anchor?.getBoundingClientRect()||{left:220,right:340,top:120,bottom:220},width=Math.min(350,innerWidth-24),height=Math.min(bubble.scrollHeight||500,innerHeight-32);bubble.style.width=width+'px';bubble.style.left=Math.max(12,Math.min(rect.right+16+width<=innerWidth?rect.right+16:rect.left-width-16,innerWidth-width-12))+'px';bubble.style.top=Math.max(12,Math.min(rect.top-10,innerHeight-height-12))+'px';
    }
    function closeSkill(restore=false){const id=skillId,inside=$('#skill-bubble').contains(document.activeElement);clearTimeout(hideTimer);$('#skill-bubble').hidden=true;skillId=null;pinned=false;if(restore&&inside&&id){suppressSkillFocus=true;$(`[data-talent="${id}"]`)?.focus();suppressSkillFocus=false;}}
    function closeSkillReset(restore=true){const wasOpen=!$('#skill-reset-confirm').hidden;pendingReset=null;$('#skill-reset-confirm').hidden=true;if(restore&&wasOpen&&view==='skills')$('#reset-skills').focus();}
    function requestSkillReset(){const p=profile();if(view!=='skills'||!bridge.canEdit()||P.resetSkillReason(p))return;globalThis.RemnantUI.announcePopup('skill-reset-confirm');pendingReset=p;$('#skill-reset-description').textContent=`Tiêu hao 5,000 Relz để hoàn lại ${P.spentPoints(p)} điểm đã cộng. Sau khi đặt lại, bạn có ${p.level} điểm kỹ năng chưa dùng.`;$('#skill-reset-wallet').innerHTML=globalThis.RemnantEconomy.walletHTML(p.relz);$('#skill-reset-error').textContent='';$('#skill-reset-confirm').hidden=false;$('#cancel-skill-reset').focus();}
    function confirmSkillReset(){const p=profile();if(!pendingReset||p!==pendingReset||view!=='skills')return closeSkillReset(false);const reason=!bridge.canEdit()?'Kết thúc giao tranh để đặt lại kỹ năng.':P.resetSkillReason(p);if(reason){$('#skill-reset-error').textContent=reason;return;}if(!P.resetSkills(p))return;closeSkillReset(false);closeSkill();bridge.changed('skill-reset');refresh();$('#skill-update').textContent='Đã hoàn lại toàn bộ điểm kỹ năng. Tiêu hao 5,000 Relz.';bridge.notify('Đã đặt lại kỹ năng · −5,000 Relz.');$('#skill-reset-control').focus();}
    $('#reset-skills').addEventListener('click',requestSkillReset);$('#cancel-skill-reset').addEventListener('click',()=>closeSkillReset());$('#confirm-skill-reset').addEventListener('click',confirmSkillReset);$('#skill-reset-confirm').addEventListener('click',event=>{if(event.target===$('#skill-reset-confirm'))closeSkillReset();});
    document.addEventListener('keydown',event=>{if($('#skill-reset-confirm').hidden||event.key!=='Tab')return;const first=$('#cancel-skill-reset'),last=$('#confirm-skill-reset');if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}},true);
    globalThis.RemnantUI.registerPopup('skill-reset-confirm',closeSkillReset);
    function closeClassChange(restore=true){const wasOpen=!$('#class-change-dialog').hidden;pendingClassChange=null;$('#class-change-dialog').hidden=true;if(restore&&wasOpen&&view==='skills')$('#change-class').focus();}
    function renderClassChange(){
      const p=profile(),choice=pendingClassChange?.selected,cost=P.classChangeCost(p);
      $('#class-change-current').textContent=`${p.name} · ${p.classId} · Lv.${p.level} · ${P.spentPoints(p)} điểm đã cộng`;
      $('#class-change-grid').innerHTML=Object.entries(R.CLASSES).map(([id,cls])=>`<button type="button" class="class-card class-change-option ${choice===id?'selected':''}" data-change-class="${id}" aria-pressed="${choice===id}" ${id===p.classId?'disabled':''}><span class="class-emblem">${root.RemnantActors?.html({classId:id,gender:p.gender},true)||cls.icon}</span><strong>${id}</strong><small>${id===p.classId?'Class hiện tại':cls.role}</small></button>`).join('');
      $('#class-change-preview').textContent=choice?`${choice} · ${R.CLASSES[choice].summary} Sau khi đổi: ${p.level} điểm kỹ năng chưa dùng.`:'Chọn class muốn chuyển sang.';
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
    function learnSkill(id){if(!bridge.canEdit())return;const p=profile();if(!P.learn(p,id))return;bridge.changed('skill');refresh();$('#skill-update').textContent='Đã học hoặc nâng cấp kỹ năng. Còn '+P.skillPoints(p)+' điểm.';const tile=$(`[data-talent="${id}"]`);openSkill(id,tile,true,true);}
    document.querySelectorAll('[data-view]').forEach(button=>button.addEventListener('click',()=>show(button.dataset.view)));
    $('#equipment-slots').addEventListener('click',event=>{const button=event.target.closest('[data-equipment-slot]');if(!button)return;slot=button.dataset.equipmentSlot;itemId=null;renderCharacter();});
    $('#equipment-list').addEventListener('scroll',positionItemBubble,{passive:true});
    $('#equipment-list').addEventListener('click',event=>{const button=event.target.closest('[data-item]');if(!button)return;itemId=button.dataset.item;renderInventory();});
    $('#equipment-list').addEventListener('mouseover',event=>{const button=event.target.closest('[data-item]');if(button&&!button.contains(event.relatedTarget))renderCharacterStats(button.dataset.item);});
    $('#equipment-list').addEventListener('mouseout',event=>{if(!$('#equipment-list').contains(event.relatedTarget))renderCharacterStats();});
    $('#equipment-list').addEventListener('focusin',event=>{const button=event.target.closest('[data-item]');if(button)renderCharacterStats(button.dataset.item);});
    $('#equipment-list').addEventListener('focusout',event=>{if(!$('#equipment-list').contains(event.relatedTarget))renderCharacterStats();});
    $('#equipment-bubble').addEventListener('click',event=>{event.stopPropagation();if(event.target.closest('[data-close-item]')){itemId=null;renderInventory();}const button=event.target.closest('[data-toggle-equipment]');if(button)toggleEquipment(button.dataset.toggleEquipment);});
    $('#talent-tiers').addEventListener('click',event=>{const plus=event.target.closest('[data-learn]');if(plus){event.stopPropagation();return learnSkill(plus.dataset.learn);}const tile=event.target.closest('[data-talent]');if(tile)openSkill(tile.dataset.talent,tile,true);});
    $('#talent-tiers').addEventListener('mouseover',event=>{const tile=event.target.closest('[data-talent]');if(tile&&!tile.contains(event.relatedTarget))openSkill(tile.dataset.talent,tile);});
    $('#talent-tiers').addEventListener('focusin',event=>{if(suppressSkillFocus)return;const tile=event.target.closest('[data-talent]');if(tile)openSkill(tile.dataset.talent,tile);});
    function scheduleSkillClose(){clearTimeout(hideTimer);hideTimer=setTimeout(()=>{hideTimer=null;if(!pinned)closeSkill();},200);}
    $('#talent-tiers').addEventListener('mouseout',event=>{const tile=event.target.closest('[data-talent]');if(!tile||tile.contains(event.relatedTarget)||event.relatedTarget?.closest?.('#skill-bubble'))return;if(!pinned)scheduleSkillClose();});
    $('#talent-tiers').addEventListener('focusout',event=>{if(event.relatedTarget?.closest?.('[data-talent],#skill-bubble'))return;if(!pinned)scheduleSkillClose();});
    $('#talent-tiers').addEventListener('keydown',event=>{if(event.target.matches('[data-talent]')&&['Enter',' '].includes(event.key)){event.preventDefault();openSkill(event.target.dataset.talent,event.target,true);}});
    $('#skill-bubble').addEventListener('mouseenter',()=>clearTimeout(hideTimer));$('#skill-bubble').addEventListener('mouseleave',event=>{if(event.relatedTarget?.closest?.('[data-talent],#definition-bubble'))return;if(!pinned)scheduleSkillClose();});
    $('#skill-bubble').addEventListener('click',event=>{event.stopPropagation();const learn=event.target.closest('[data-learn]'),assign=event.target.closest('[data-assign]');if(learn)return learnSkill(learn.dataset.learn);if(assign){if(!bridge.canEdit())return;const p=profile(),index=Number(assign.dataset.slot),existing=p.loadout.indexOf(assign.dataset.assign),old=p.loadout[index];if(existing>=0)p.loadout[existing]=old;p.loadout[index]=assign.dataset.assign;bridge.changed('loadout');refresh();openSkill(assign.dataset.assign,$(`[data-talent="${assign.dataset.assign}"]`),true,true);}if(event.target.closest('[data-close-skill]'))closeSkill();});
    document.addEventListener('remnant-definition-enter',()=>clearTimeout(hideTimer));
    document.addEventListener('remnant-definition-leave',event=>{if(!pinned&&!event.detail?.closest?.('[data-talent],#skill-bubble'))scheduleSkillClose();});
    document.addEventListener('keydown',event=>{if(event.key==='Escape'){closeSkill();itemId=null;if(view==='character'&&profile())renderInventory();}});
    document.addEventListener('click',event=>{if(!event.target.closest('#skill-bubble,[data-talent]'))closeSkill();});
    addEventListener('resize',()=>{closeSkill();drawConnections();positionItemBubble();});
    addEventListener('scroll',positionItemBubble,{passive:true});
    $('#workspace-change-character').addEventListener('click',()=>bridge.creator());
    globalThis.RemnantUI.registerPopup('skill-bubble',closeSkill);globalThis.RemnantUI.registerPopup('equipment-bubble',(restore=false)=>{const id=itemId;itemId=null;if(profile())renderInventory();else $('#equipment-bubble').hidden=true;if(restore&&id)$(`[data-item="${id}"]`)?.focus();});
    return {refresh,show,openEquipment(id){const item=P.ownedItems(profile()).find(i=>i.id===id);if(!item)return;slot=item.slot;itemId=id;show('character');},get view(){return view;},reset(){slot='weapon';itemId=null;closeSkill();show('character');}};
  }
  root.RemnantMenus={createMenus};
})(globalThis);
