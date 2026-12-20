(function(root){
  'use strict';
  const $=selector=>document.querySelector(selector),surfaces=new Map(),selects=new Map();
  // Work in CSS pixels. Incremental deltas discard overshoot at a map boundary,
  // so reversing the gesture immediately moves the camera back into the map.
  function panStep(gesture,event){
    const dx=event.clientX-gesture.x,dy=event.clientY-gesture.y;
    if(!gesture.dragging&&Math.hypot(dx,dy)<6)return null;
    gesture.x=event.clientX;
    gesture.y=event.clientY;
    const gain=event.pointerType==='touch'?1.35:1.2;
    return {x:dx*gain,y:dy*gain};
  }
  const combatAmount=value=>Number.isFinite(Number(value))&&Number(value)>0?Math.max(1,Math.floor(Number(value))):0;
  function healthText(unit={}){const state=healthBarState(unit);return `${state.hp} / ${state.maxhp}${state.shield?` +${state.shield}`:''}`;}
  function healthBarState(unit={}){
    const positive=value=>Number.isFinite(Number(value))?Math.max(0,Number(value)):0;
    const rawMax=positive(unit.maxhp),rawHP=Math.min(rawMax,positive(unit.hp)),rawShield=rawHP>0?positive(unit.shield):0;
    const hold=unit.statuses?.soulShock?.healthHold,original=hold&&!hold.released?positive(hold.maxhp):0;
    const locked=original>rawMax?1-rawMax/original:0,available=1-locked;
    const capacity=Math.max(1,rawMax,rawHP+rawShield),ratio=rawMax>0?rawHP/rawMax:0;
    return {hp:combatAmount(rawHP),maxhp:combatAmount(rawMax),shield:combatAmount(rawShield),locked,available,health:rawHP/capacity*available,barrier:rawShield/capacity*available,color:ratio>=.75?'#22c55e':ratio>=.5?'#86efac':ratio>=.25?'#f59e0b':'#ef4444'};
  }
  function renderHealthMeter(meter,unit){
    const state=healthBarState(unit),fill=meter.querySelector('i');
    let shield=meter.querySelector('.shield-fill');
    if(!shield){shield=meter.ownerDocument.createElement('i');shield.className='shield-fill';shield.setAttribute('aria-hidden','true');meter.append(shield);}
    let locked=meter.querySelector('.health-locked-fill');
    if(!locked){locked=meter.ownerDocument.createElement('i');locked.className='health-locked-fill';locked.setAttribute('aria-hidden','true');meter.append(locked);}
    meter.classList.add('health-meter');fill.classList.add('health-fill');
    fill.style.width=state.health*100+'%';fill.style.background=state.color;
    shield.hidden=!state.shield;shield.style.left=state.health*100+'%';shield.style.width=state.barrier*100+'%';
    locked.hidden=!state.locked;locked.style.left=state.available*100+'%';locked.style.width=state.locked*100+'%';
    meter.setAttribute('role','progressbar');meter.setAttribute('aria-label','Máu và Khiên Ảo');meter.setAttribute('aria-valuemin','0');meter.setAttribute('aria-valuemax',String(state.maxhp));meter.setAttribute('aria-valuenow',String(state.hp));
    meter.setAttribute('aria-valuetext',`${state.hp} / ${state.maxhp} Máu${state.shield?` · ${state.shield} Khiên Ảo`:''}${state.locked?' · 30% trần Máu đang bị giữ':''}`);
    return state;
  }
  function drawHealthBar(g,unit,x,y,width=50,height=5){
    const state=healthBarState(unit),health=state.health*width,shield=state.barrier*width;
    g.fillStyle=state.color;g.fillRect(x,y,health,height);
    if(shield>0){g.fillStyle='#54b6ff';g.fillRect(x+health,y,shield,height);g.fillStyle='#b4e7ff';g.fillRect(x+health,y,shield,Math.min(1,height*.2));}
    if(state.locked){g.fillStyle='#80858f';g.fillRect(x+state.available*width,y,state.locked*width,height);}
    return state;
  }
  let activeAnchor=null,tooltipPinned=false,tooltipTimer=null,lastPointer='mouse',openSelect=null,lastModalTrigger=null,surfaceOrder=[];
  const tooltip=$('#game-tooltip');
  function hidden(node){return !node?.isConnected||!!node.closest('[hidden],dialog:not([open])');}
  function attachDescription(node){const ids=new Set((node.getAttribute('aria-describedby')||'').split(/\s+/).filter(Boolean));ids.add('game-tooltip');node.setAttribute('aria-describedby',[...ids].join(' '));}
  function hideTooltip(preserveAnchor=null){
    if(activeAnchor&&activeAnchor===preserveAnchor&&!hidden(activeAnchor))return;
    clearTimeout(tooltipTimer);tooltipTimer=null;
    if(activeAnchor){const ids=(activeAnchor.getAttribute('aria-describedby')||'').split(/\s+/).filter(id=>id&&id!=='game-tooltip');if(ids.length)activeAnchor.setAttribute('aria-describedby',ids.join(' '));else activeAnchor.removeAttribute('aria-describedby');}
    activeAnchor=null;tooltipPinned=false;tooltip.dataset.pinned='false';tooltip.hidden=true;
  }
  function placeTooltip(){
    if(!activeAnchor||hidden(activeAnchor))return hideTooltip();
    const rect=activeAnchor.getBoundingClientRect(),width=Math.min(activeAnchor.dataset.tooltipStyle==='item'?330:340,innerWidth-24);tooltip.style.width=width+'px';
    const height=Math.min(tooltip.offsetHeight||180,innerHeight-24),below=rect.bottom+10+height<=innerHeight-12;
    // Keep the portrait and both sets of combat resources clear on wide layouts.
    if(activeAnchor.dataset.tooltipStyle==='combat'&&rect.left>=width+24){
      tooltip.dataset.placement='left';
      tooltip.style.left=(rect.left-width-12)+'px';
      tooltip.style.top=Math.max(12,Math.min(rect.top,innerHeight-height-12))+'px';
      return;
    }
    // Keep the navigation row reachable while inspecting a skill or a drop.
    const book=activeAnchor.closest('#bestiary');
    if(book){
      const tabs=book.querySelector('.bk-tabs').getBoundingClientRect();
      if(height+20<=tabs.top){
        tooltip.dataset.placement='above';
        tooltip.style.left=Math.max(12,Math.min(rect.left+(rect.width-width)/2,innerWidth-width-12))+'px';
        tooltip.style.top=(tabs.top-height-8)+'px';
        return;
      }
    }
    tooltip.dataset.placement=below?'below':'above';tooltip.style.left=Math.max(12,Math.min(rect.left+rect.width/2-width/2,innerWidth-width-12))+'px';
    tooltip.style.top=Math.max(12,Math.min(below?rect.bottom+10:rect.top-height-10,innerHeight-height-12))+'px';
  }
  function tooltipAnchor(target){
    let node=target?.closest?.('[data-tooltip]');if(!node||node.closest('[data-talent],#action-popover'))return null;
    const button=node.closest('button[data-tooltip]');if(button)node=button;
    if(node.matches('.unit-button')&&!$('#action-popover').hidden)return null;
    return hidden(node)?null:node;
  }
  function showTooltip(anchor,pin=false){
    clearTimeout(tooltipTimer);tooltipTimer=null;
    if(!anchor?.dataset.tooltip||hidden(anchor)||openSelect)return;
    if(activeAnchor===anchor&&!tooltip.hidden){tooltipPinned=tooltipPinned||pin;tooltip.dataset.pinned=String(tooltipPinned);return;}
    hideTooltip();activeAnchor=anchor;tooltipPinned=pin;tooltip.classList.toggle('item-tooltip',anchor.dataset.tooltipStyle==='item');tooltip.classList.toggle('item-bubble',anchor.dataset.tooltipStyle==='item');
    const host=anchor.closest('dialog[open]')||document.body;if(tooltip.parentElement!==host)host.append(tooltip);
    $('#game-tooltip-heading').textContent=anchor.dataset.tooltipHeading||'Thông tin';const content=$('#game-tooltip-content');if(anchor.dataset.tooltipHtml)content.innerHTML=anchor.dataset.tooltipHtml;else content.textContent=anchor.dataset.tooltip;
    $('#game-tooltip-note').textContent=anchor.dataset.tooltipNote||'';$('#game-tooltip-note').hidden=!anchor.dataset.tooltipNote;
    attachDescription(anchor);tooltip.dataset.pinned=String(tooltipPinned);tooltip.hidden=false;placeTooltip();
  }
  function refreshTooltip(anchor){if(activeAnchor!==anchor||tooltip.hidden)return;$('#game-tooltip-heading').textContent=anchor.dataset.tooltipHeading||'Thông tin';const content=$('#game-tooltip-content');if(anchor.dataset.tooltipHtml){if(content.innerHTML!==anchor.dataset.tooltipHtml)content.innerHTML=anchor.dataset.tooltipHtml;}else content.textContent=anchor.dataset.tooltip;placeTooltip();}
  function scheduleTooltipClose(){clearTimeout(tooltipTimer);tooltipTimer=setTimeout(()=>{tooltipTimer=null;if(!tooltipPinned)hideTooltip();},160);}
  function registerPopup(id,close){surfaces.set(id,close);}
  function closeInfo(except){for(const [id,close] of surfaces)if(id!==except&&id!=='action-popover'&&!$('#'+id)?.hidden)close();}
  function announcePopup(id){hideTooltip();closeSelect();closeInfo(id);surfaceOrder=surfaceOrder.filter(item=>item!==id);surfaceOrder.push(id);}

  function syncSelect(id){
    const control=selects.get(id);if(!control)return;const {select,trigger,list,value}=control;
    value.textContent=select.options[select.selectedIndex]?.textContent||'Chọn';
    list.querySelectorAll('[role="option"]').forEach(option=>option.setAttribute('aria-selected',String(option.dataset.value===select.value)));
    trigger.dataset.value=select.value;
  }
  function placeSelect(){
    if(!openSelect)return;const {trigger,list}=openSelect;if(hidden(trigger))return closeSelect();
    const rect=trigger.getBoundingClientRect(),width=Math.min(Math.max(rect.width,190),innerWidth-24);list.style.width=width+'px';
    const height=Math.min(list.scrollHeight||260,innerHeight-24),below=rect.bottom+height+7<=innerHeight-12;
    list.dataset.placement=below?'below':'above';list.style.left=Math.max(12,Math.min(rect.left,innerWidth-width-12))+'px';list.style.top=Math.max(12,Math.min(below?rect.bottom+7:rect.top-height-7,innerHeight-height-12))+'px';
  }
  function activateOption(index){
    if(!openSelect)return;const {list,trigger}=openSelect,options=[...list.querySelectorAll('[role="option"]')];openSelect.active=Math.max(0,Math.min(options.length-1,index));
    options.forEach((option,i)=>option.classList.toggle('option-active',i===openSelect.active));trigger.setAttribute('aria-activedescendant',options[openSelect.active].id);options[openSelect.active].scrollIntoView?.({block:'nearest'});
  }
  function closeSelect(restoreFocus=false){
    if(!openSelect)return;const {list,trigger}=openSelect;list.hidden=true;trigger.setAttribute('aria-expanded','false');trigger.removeAttribute('aria-activedescendant');openSelect=null;if(restoreFocus&&!hidden(trigger))trigger.focus();
  }
  function showSelect(control){
    if(hidden(control.trigger))return;hideTooltip();closeSelect();closeInfo();openSelect=control;control.list.hidden=false;control.trigger.setAttribute('aria-expanded','true');
    syncSelect(control.select.id);placeSelect();activateOption(Math.max(0,[...control.select.options].findIndex(option=>option.value===control.select.value)));
  }
  function chooseOption(index){
    if(!openSelect)return;const control=openSelect,options=[...control.select.options];control.select.value=options[index].value;control.select.dispatchEvent(new Event('change',{bubbles:true}));closeSelect(true);
  }
  function mountSelect(id){
    const select=$('#'+id),trigger=$('#'+id+'-trigger'),list=$('#'+id+'-options'),value=$('#'+id+'-value');if(!select||!trigger||!list)return;
    const control={select,trigger,list,value,active:0};selects.set(id,control);
    for(const [index,option] of [...select.options].entries()){
      const item=document.createElement('button');item.type='button';item.id=`${id}-option-${index}`;item.className='game-select-option';item.setAttribute('role','option');item.tabIndex=-1;item.dataset.value=option.value;
      const text=document.createElement('span'),mark=document.createElement('span');text.textContent=option.textContent;mark.textContent='✓';mark.className='option-mark';mark.setAttribute('aria-hidden','true');item.append(text,mark);list.append(item);
      item.addEventListener('mousedown',event=>event.preventDefault());item.addEventListener('click',()=>chooseOption(index));item.addEventListener('mouseover',()=>{if(openSelect===control)activateOption(index);});
    }
    trigger.addEventListener('click',()=>openSelect===control?closeSelect():showSelect(control));
    trigger.addEventListener('keydown',event=>{
      if(!['ArrowDown','ArrowUp','Home','End','Enter',' '].includes(event.key))return;event.preventDefault();const wasOpen=openSelect===control;
      if(!wasOpen){showSelect(control);if(event.key==='Home')activateOption(0);if(event.key==='End')activateOption(select.options.length-1);return;}
      if(['Enter',' '].includes(event.key))return chooseOption(control.active);
      activateOption(event.key==='Home'?0:event.key==='End'?select.options.length-1:control.active+(event.key==='ArrowDown'?1:-1));
    });
    select.addEventListener('change',()=>{syncSelect(id);});syncSelect(id);
  }

  function openModal(dialog,trigger=document.activeElement){
    if(dialog.open)return;hideTooltip();closeSelect();closeInfo();lastModalTrigger=trigger;dialog.showModal();dialog.addEventListener('close',restoreModalFocus,{once:true});dialog.querySelector('button:not(:disabled)')?.focus();
  }
  function closeModal(dialog){if(!dialog.open)return;dialog.close();}
  function restoreModalFocus(){hideTooltip();if(lastModalTrigger&&!hidden(lastModalTrigger))lastModalTrigger.focus();lastModalTrigger=null;}
  const help=$('#help');help.addEventListener('cancel',event=>{event.preventDefault();closeModal(help);});
  const helpTabs=[...help.querySelectorAll('[data-help-topic]')];
  function selectHelpTopic(tab){for(const button of helpTabs){const selected=button===tab;button.setAttribute('aria-selected',String(selected));button.tabIndex=selected?0:-1;document.getElementById(button.getAttribute('aria-controls')).hidden=!selected;}const content=help.querySelector('.help-content');if(content)content.scrollTop=0;}
  for(const tab of helpTabs)tab.addEventListener('click',()=>selectHelpTopic(tab));
  help.querySelector('[role="tablist"]')?.addEventListener('keydown',event=>{if(!['ArrowDown','ArrowUp','Home','End'].includes(event.key))return;const index=helpTabs.indexOf(event.target);if(index<0)return;event.preventDefault();event.stopPropagation();const next=event.key==='Home'?0:event.key==='End'?helpTabs.length-1:(index+(event.key==='ArrowDown'?1:-1)+helpTabs.length)%helpTabs.length;selectHelpTopic(helpTabs[next]);helpTabs[next].focus();});
  help.addEventListener('click',event=>{if(event.target!==help)return;const rect=help.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)closeModal(help);});

  document.addEventListener('mouseover',event=>{const anchor=tooltipAnchor(event.target);if(anchor&&!anchor.contains(event.relatedTarget))showTooltip(anchor);});
  document.addEventListener('mouseout',event=>{const anchor=tooltipAnchor(event.target);if(anchor&&!anchor.contains(event.relatedTarget)&&!tooltip.contains(event.relatedTarget)&&!definition.contains(event.relatedTarget)&&!tooltipPinned)scheduleTooltipClose();});
  document.addEventListener('focusin',event=>{const anchor=tooltipAnchor(event.target);if(anchor)showTooltip(anchor);});
  document.addEventListener('focusout',event=>{if(activeAnchor&&!activeAnchor.contains(event.relatedTarget)&&!tooltip.contains(event.relatedTarget)&&!definition.contains(event.relatedTarget)&&!tooltipPinned)scheduleTooltipClose();});
  tooltip.addEventListener('mouseenter',()=>clearTimeout(tooltipTimer));tooltip.addEventListener('mouseleave',event=>{if(!activeAnchor?.contains(event.relatedTarget)&&!definition.contains(event.relatedTarget)&&!tooltipPinned)scheduleTooltipClose();});
  document.addEventListener('pointerdown',event=>{lastPointer=event.pointerType||'mouse';if(!event.target.closest('#game-tooltip,#definition-bubble'))hideTooltip();},true);
  document.addEventListener('click',event=>{
    if(openSelect&&!openSelect.trigger.contains(event.target)&&!openSelect.list.contains(event.target))closeSelect();
    if(tooltip.contains(event.target)||event.target.closest('.skill-info,.effect-reference,#definition-bubble'))return;
    const anchors={'effect-bubble':'[data-effect]'};
    for(const [id,selector] of Object.entries(anchors))if(!$('#'+id).hidden&&!$('#'+id).contains(event.target)&&!event.target.closest(selector))surfaces.get(id)?.();
    const anchor=tooltipAnchor(event.target);
    if(anchor?.dataset.tooltipStyle==='combat'){showTooltip(anchor,lastPointer!=='mouse');return;}
    if(anchor&&!anchor.matches('button:not(:disabled)')&&(lastPointer==='touch'||anchor.matches('[data-tooltip-static],.skill-slot'))){showTooltip(anchor,true);return;}
    hideTooltip();
  });
  document.addEventListener('keydown',event=>{
    if(['Enter',' '].includes(event.key)){
      const anchor=tooltipAnchor(event.target);if(anchor&&!anchor.matches('button:not(:disabled)')){showTooltip(anchor,true);event.preventDefault();event.stopImmediatePropagation();return;}
    }
    if(event.key==='Tab'){
      closeSelect();if(!help.open)return;const controls=[...help.querySelectorAll('button:not(:disabled),[href],input:not([type="hidden"]),[tabindex="0"]')].filter(node=>!hidden(node)&&node.tabIndex>=0);
      const first=controls[0],last=controls.at(-1);if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}return;
    }
    if(event.key!=='Escape')return;if(!definition.hidden){hideDefinition();event.preventDefault();event.stopImmediatePropagation();return;}let handled=true;
    if(openSelect)closeSelect(true);else if(!tooltip.hidden)hideTooltip();else if(help.open)closeModal(help);else{
      const id=[...surfaceOrder].reverse().find(name=>!hidden($('#'+name)));if(id)surfaces.get(id)?.(true);else handled=false;
    }
    if(handled){event.preventDefault();event.stopImmediatePropagation();}
  },true);
  addEventListener('resize',()=>{hideTooltip();placeSelect();});addEventListener('scroll',event=>{if(tooltip.contains(event.target)||event.target.closest?.('.skill-info,.effect-reference,#definition-bubble'))return;hideTooltip();placeSelect();},true);
  new MutationObserver(()=>{if(activeAnchor&&hidden(activeAnchor))hideTooltip();if(openSelect&&hidden(openSelect.trigger))closeSelect();}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','open']});
  const definition=document.createElement('div');definition.id='definition-bubble';definition.className='definition-bubble';definition.hidden=true;definition.setAttribute('role','tooltip');document.body.append(definition);
  let definitionAnchor=null,definitionTimer=null;
  function hideDefinition(){clearTimeout(definitionTimer);if(definitionAnchor)definitionAnchor.removeAttribute('aria-describedby');definitionAnchor=null;definition.hidden=true;}
  function showDefinition(anchor){clearTimeout(definitionTimer);definitionAnchor=anchor;definition.replaceChildren();const title=document.createElement('strong'),body=document.createElement('p');title.textContent=anchor.dataset.definitionTitle;body.innerHTML=root.RemnantRules.formatSkillDescription(root.RemnantRules.escapeHTML(anchor.dataset.definition||''),{},{effects:false});definition.append(title,body);definition.hidden=false;anchor.setAttribute('aria-describedby','definition-bubble');const rect=anchor.getBoundingClientRect(),width=Math.min(330,innerWidth-24);definition.style.width=width+'px';const height=Math.min(definition.offsetHeight||190,innerHeight-24);definition.style.left=Math.max(12,Math.min(rect.left,innerWidth-width-12))+'px';definition.style.top=Math.max(12,Math.min(rect.bottom+8+height<innerHeight?rect.bottom+8:rect.top-height-8,innerHeight-height-12))+'px';}
  document.addEventListener('mouseover',event=>{const anchor=event.target.closest('.effect-reference');if(anchor&&!anchor.contains(event.relatedTarget))showDefinition(anchor);});
  document.addEventListener('mouseout',event=>{if(event.target.closest('.effect-reference')&&!definition.contains(event.relatedTarget))definitionTimer=setTimeout(hideDefinition,180);});
  document.addEventListener('focusin',event=>{const anchor=event.target.closest('.effect-reference');if(anchor)showDefinition(anchor);});
  document.addEventListener('focusout',event=>{if(event.target.closest('.effect-reference')&&!definition.contains(event.relatedTarget))definitionTimer=setTimeout(hideDefinition,180);});
  document.addEventListener('click',event=>{const anchor=event.target.closest('.effect-reference');if(anchor){showDefinition(anchor);return;}if(!definition.contains(event.target))hideDefinition();},true);
  definition.addEventListener('mouseenter',()=>{clearTimeout(definitionTimer);clearTimeout(tooltipTimer);document.dispatchEvent(new CustomEvent('remnant-definition-enter'));});definition.addEventListener('mouseleave',event=>{hideDefinition();if(!tooltip.contains(event.relatedTarget)&&!definition.contains(event.relatedTarget)&&!tooltipPinned)scheduleTooltipClose();document.dispatchEvent(new CustomEvent('remnant-definition-leave',{detail:event.relatedTarget}));});
  new MutationObserver(()=>{if(definitionAnchor&&hidden(definitionAnchor))hideDefinition();}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
  addEventListener('resize',hideDefinition);addEventListener('scroll',event=>{if(!event.target.closest?.('#definition-bubble,#game-tooltip'))hideDefinition();},true);
  const fold=value=>String(value??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d').trim();
  function heading(kind,title){
    const paths={bag:'M5 9V7a7 7 0 0 1 14 0v2M4 8h16l2 13H2zM4 12l8 3 8-3M12 14v4',journal:'M2 4q5-2 10 1 5-3 10-1v16q-5-2-10 1-5-3-10-1zM12 5v16M5 9l4 1m-4 3 4 1m6-4 4-1m-4 5 4-1',party:'M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M2 21v-2a7 6 0 0 1 14 0v2zM16 4a4 4 0 0 1 0 7m1 2q6 1 5 8h-3'};
    return '<h1><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[kind]+'"/></svg>'+title+'</h1>';
  }
  function inspectPanel(title,html){
    const dialog=document.createElement('dialog');
    dialog.className='hub-dialog';dialog.setAttribute('aria-label',title);
    dialog.innerHTML='<header class="hub-head"><h2>'+root.RemnantRules.escapeHTML(title)+'</h2><button aria-label="Đóng">×</button></header>'+html;
    dialog.querySelector('button').onclick=()=>dialog.close();
    dialog.addEventListener('close',()=>dialog.remove(),{once:true});
    document.body.append(dialog);hideTooltip();dialog.showModal();
    return dialog;
  }
  function bindLoadout(board,bridge,loadout,assignSkill,loadoutHint){
    const profile=()=>bridge.profile();
    let drag=null,cancelledSource=null;
    function cancelDrag(){
      if(!drag)return;
      const {source,pointer,ghost}=drag;drag=null;
      if(ghost)cancelledSource=source;
      if(source.hasPointerCapture(pointer))source.releasePointerCapture(pointer);
      ghost?.remove();source.classList.remove('pc-drag-origin');
      board.classList.remove('pc-dragging');
      board.querySelector('.pc-over')?.classList.remove('pc-over');
      board.querySelector('[data-loadout-hint]')?.parentElement.style.removeProperty('height');
      const hint=board.querySelector('[data-loadout-hint]');if(hint)hint.textContent=loadoutHint();
    }
    function dropAt(e){const slot=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-drop-slot]');return board.contains(slot)?slot:null;}
    board.addEventListener('pointerdown',e=>{
      cancelledSource=null;
      const source=e.target.closest('[data-drag-skill]');
      if(!source||drag||!e.isPrimary||e.button!==0||!bridge.canEdit())return;
      source.setPointerCapture(e.pointerId);
      drag={source,pointer:e.pointerId,x:e.clientX,y:e.clientY,id:source.dataset.dragSkill,owner:profile(),slots:loadout()};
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
        const row=board.querySelector('[data-loadout-hint]').parentElement;
        row.style.height=row.getBoundingClientRect().height+'px';
        drag.source.classList.add('pc-drag-origin');board.classList.add('pc-dragging');
      }
      drag.ghost.style.transform=`translate3d(${e.clientX-25}px,${e.clientY-39}px,0) rotate(-6deg)`;
      const target=dropAt(e);
      if(target===drag.target)return;
      drag.target?.classList.remove('pc-over');drag.target=target;target?.classList.add('pc-over');
      const i=target?Number(target.dataset.dropSlot):-1,from=drag.slots.indexOf(drag.id);
      board.querySelector('[data-loadout-hint]').textContent=i<0?'Thả vào ô sáng để gắn kỹ năng. Thả ra ngoài để hủy.':
        'Ô '+(i+3)+' · '+(from===i?'Giữ nguyên':!drag.slots[i]?'Gắn kỹ năng':from>=0?'Đổi chỗ':'Thay thế');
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
      board.querySelector(`[data-drop-slot="${Number(e.key)-3}"]`)?.focus();
    });
    board.addEventListener('click',event=>{
      if(event.detail&&event.target.closest('button')===cancelledSource&&cancelledSource){event.preventDefault();event.stopImmediatePropagation();}
    },true);
    return cancelDrag;
  }
  root.RemnantUI={heading,inspectPanel,fold,bindLoadout,panStep,combatAmount,healthText,healthBarState,renderHealthMeter,drawHealthBar,hideTooltip,showTooltip,refreshTooltip,syncSelect,registerPopup,announcePopup,openModal,closeModal};
})(globalThis);
