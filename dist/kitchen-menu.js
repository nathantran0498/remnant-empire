(function(root){
'use strict';
const K=root.RemnantKitchen,I=root.RemnantItemArt,esc=root.RemnantRules.escapeHTML;
const tabs=['Nấu ăn','Sơ chế','Kho nguyên liệu'],meals=Object.keys(K.dishes),preps=Object.keys(K.prep);
const button=(group,i,label,active)=>`<button type="button" data-${group}="${i}" aria-pressed="${active}">${label}</button>`;
const item=id=>K.dishes[id]||K.materials[id];
const image=id=>!id?I.html('kitchen:locked'):K.dishes[id]?I.consumable(id):I.material(id);
function hint(p,id){
 const d=item(id),g=K.gates[d.page],b=K.book(p);
 if(p.level<d.requiredLevel)return 'Đạt Lv.'+d.requiredLevel+' để xem trang này.';
 if(g?.foe)return g.hint+' · '+(b.attempts[d.page]||0)+'/'+g.limit+' trận';
 if(g?.material)return 'Thu thập '+K.materials[g.material].name+' ở '+g.zones.map(z=>root.RemnantWorld.ZONES[z].name).join(' hoặc ')+'.';
 return 'Nhận nhiệm vụ học nấu ăn để mở sổ bếp.';
}
root.RemnantKitchenMenu=function(host,bridge,onBack,onExit,npc){
 let tab=0,index=0,qty=1,message='',history=[];
 function render(reset=false){
  const old=host.querySelector('.k-catalogue')?.scrollTop||0,p=bridge.profile(),materials=p.world.materials;
  const list=tab===2?K.raw:tab===1?preps:meals;
  const visible=k=>tab===2||K.unlocked(p,k);
  const id=list[index],d=item(id),known=visible(id),owned=k=>(K.dishes[k]?p.consumables:materials)?.[k]||0;
  const count=meals.filter(k=>K.unlocked(p,k)).length;
  function card(k,i){
   const open=visible(k),a=item(k);
   const note=open?(tab===2?'Đang có '+owned(k):tab===1?'Lv.'+a.requiredLevel+' · Có '+owned(k):'Lv.'+a.requiredLevel+' · '+a.role):'Lv.'+a.requiredLevel+' · Chưa mở';
   return button('pick',i,`${image(open?k:null)}<span><b>${open?a.name:'???'}</b><small>${note}</small></span>`,index===i);
  }
  function ingredient(k,n){
   return `<button type="button" data-stock="${k}" class="${owned(k)<n?'short':''}">${image(k)}<span>${item(k).name}</span><b>${owned(k)}/${n}</b></button>`;
  }
  function detail(){
   const top=`<div class="k-hero">${image(known?id:null)}<div><small>${known?(tab===2?'Nguyên liệu thô':('Lv.'+d.requiredLevel+'　·　'+(tab?'Sơ chế':d.role))):'Trang niêm phong'}</small><h3>${known?d.name:'???'}</h3>${known?'<span>Trong túi ×'+owned(id)+(tab?'':'　·　1 Bonus Action')+'</span>':''}</div></div>`;
   if(!known)return top+`<p class="k-note">${hint(p,id)}</p>`;
   if(tab===2){
    const links=[...preps,...meals].filter(k=>K.unlocked(p,k)&&K.recipe(k).ingredients[id]);
    return top+`<p class="k-note">${d.description}</p><h4>Dùng trong công thức đã học</h4><div class="k-uses">${links.map(k=>`<button data-stock="${k}">${image(k)}${item(k).name}</button>`).join('')||'Chưa có công thức phù hợp.'}</div>`;
   }
   const q=K.quote(p,id,qty),auto=Object.entries(q.auto),name=tab?'Sơ chế':auto.length?'Sơ chế và nấu':'Nấu ăn';
   return top+`${tab?'':`<p class="k-note">${d.description}</p>`}
    <h4>Nguyên liệu <small>Đang có / Cần</small></h4>
    <div class="k-cost">${Object.entries(q.cost).map(([k,n])=>ingredient(k,n)).join('')}</div>
    ${auto.length?`<div class="k-auto">Tự sơ chế　${auto.map(([k,n])=>`<button data-stock="${k}">${item(k).name} ×${n}</button>`).join(' ')}</div>`:''}
    <div class="k-result" role="status">${message||q.reason||(!tab?'Chỉ một món có hiệu lực tại mỗi thời điểm.':'Thành phẩm sẽ được cất vào kho nguyên liệu.')}</div>
    <div class="k-controls"><button data-step="-1" aria-label="Giảm" ${qty===1?'disabled':''}>−</button><input aria-label="Số phần" type="number" min="1" max="50" value="${qty}"><button data-step="1" aria-label="Tăng" ${qty===50?'disabled':''}>+</button><button class="k-make" ${q.reason||bridge.canEdit?.()===false?'disabled':''}>${name} ×${qty}</button></div>`;
  }
  host.innerHTML=`<section class="kitchen"><header><div><small>${esc(npc.name)}　/　SỔ BẾP</small><h2>Bếp Lửa Lữ Hành</h2></div><div class="k-progress"><strong>${count} / ${meals.length} món</strong><progress max="56" value="${count}"></progress></div><button class="k-back">‹ Quay lại</button></header>
   <nav>${tabs.map((t,i)=>button('tab',i,t,tab===i)).join('')}</nav>
   <div class="k-grid"><div class="k-catalogue">${list.map(card).join('')}</div>
   <div class="k-detail">${detail()}</div></div></section>`;
  const find=s=>host.querySelector(s),kitchen=find('.kitchen');
  const catalogue=find('.k-catalogue');catalogue.scrollTop=reset?0:old;
  if(reset&&index)catalogue.scrollTop=Math.max(0,find('[data-pick="'+index+'"]').offsetTop-4);
  function change(n){qty=Math.min(50,Math.max(1,Math.floor(Number(n))||1));message='';render();}
  const input=find('.k-controls input');
  if(input){
   input.oninput=()=>{
    if(input.value==='')return;
    change(input.value);
    find('.k-controls input').focus({preventScroll:true});
   };
   input.onblur=()=>{if(!input.value)input.value=qty;};
  }
  kitchen.onclick=e=>{
   const b=e.target.closest('button');if(!b||b.disabled)return;
   const data=b.dataset;message='';
   if(b.matches('.k-back')){
    if(!history.length)return onBack();
    ({tab,index,qty}=history.pop());return render(true);
   }
   if(data.step)return change(qty+Number(data.step));
   if(b.matches('.k-make')){
    const current=bridge.profile();
    if(bridge.canEdit?.()===false||!K.make(current,id,qty))return render();
    message='✓ Đã nhận '+d.name+' ×'+qty;root.RemnantSFX?.cue('pickup');bridge.changed();return render();
   }
   if(data.stock){
    if(history.length>=24)history.shift();history.push({tab,index,qty});
    const k=data.stock;tab=K.dishes[k]?0:K.prep[k]?1:2;
    index=(tab===0?meals:tab===1?preps:K.raw).indexOf(k);
   }else if(data.pick!=null)index=+data.pick;
   else{history=[];index=0;if(data.tab!=null)tab=+data.tab;}
   qty=1;render(data.pick==null);
  };
 }
 render(true);
};
})(globalThis);
