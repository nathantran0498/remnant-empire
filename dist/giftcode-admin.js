(function(root){
'use strict';
const esc=x=>root.RemnantRules.escapeHTML(String(x)),fmt=n=>Number(n).toLocaleString('vi-VN');
const stateNames={disabled:'Đã tắt',expired:'Hết hạn',exhausted:'Hết lượt',early:'Sắp mở',active:'Đang mở'};
const messages={missing:'Mã này đã được xóa. Hãy tải lại danh sách.',code:'Mã phải có 4–48 ký tự A–Z, số, dấu gạch ngang hoặc gạch dưới.',duplicate:'Giftcode đã tồn tại. Hãy chọn mã khác.',target:'Không tìm thấy nhân vật. Kiểm tra tên và mã #.',ambiguous:'Có nhiều nhân vật trùng tên. Hãy nhập cả mã # và 4 chữ số.',dates:'Hạn dùng phải sau thời điểm bắt đầu và sau giờ hiện tại.',limit:'Số lượt tối đa phải là số nguyên dương.',expired:'Phiên đã hết hạn. Nhập mật khẩu Developer rồi thử lại.',invalid:'Kiểm tra tên đợt, số lượng, cấp và thời gian áp dụng.'};
function create(host,request){
 const groups=[
  ['Tiền và vật phẩm',['relz','chest','companionTokens','reset','rename']],
  ['XP Đồng Hành',Object.keys(root.RemnantEconomy.KNOWLEDGE_SCROLLS)],
  ...[1,2,3,4,5].map(t=>['Nguyên liệu cấp '+t,Object.keys(root.RemnantWorld.MATERIALS).filter(id=>root.RemnantWorld.MATERIALS[id].tier===t&&!root.RemnantWorld.MOON.items[id])])
 ];
 const items=new Map();
 for(const [,ids] of groups)for(const id of ids){
  const [,name,art]=root.RemnantCheckIn.codeItem({},id),scroll=root.RemnantEconomy.KNOWLEDGE_SCROLLS[id];
  items.set(id,{name:scroll?'Cuộn XP Lv'+scroll.tier+' · '+fmt(scroll.xp)+' XP':name,art});
 }
 const dialog=document.createElement('dialog');dialog.id='dev-gifts';dialog.setAttribute('aria-labelledby','dg-title');
 host.append(dialog);
 const $=s=>dialog.querySelector(s);
 dialog.innerHTML=`<div class="dg-top"><div><small>MÁY CHỦ CHÍNH</small><h2 id="dg-title">Quản lý Giftcode</h2></div><button id="dg-close" aria-label="Đóng">×</button></div>
  <div class="dg-body">
   <form id="dg-create" autocomplete="off">
    <h3>Phát hành mã</h3>
    <div class="dg-pair">
     <label>Tên đợt phát hành<input name="label" placeholder="Ví dụ: Quà đầu năm" maxlength="100" required></label>
     <label>Giftcode<input name="code" placeholder="4–48 ký tự" maxlength="48" minlength="4" required spellcheck="false"></label>
     <label>Người nhận<select name="audience"><option value="all">Tất cả tài khoản</option><option value="player">Tài khoản cụ thể</option></select></label>
     <label>Tổng lượt nhận<select name="quota"><option value="unlimited">Không giới hạn</option><option value="limited">Có giới hạn</option></select></label>
     <label hidden>Tên nhân vật<input name="target" placeholder="Tên hoặc Tên#1234" maxlength="29"></label>
     <label hidden>Số lượt tối đa<input type="number" name="limit" min="1" max="2147483647" value="1"></label>
     <label>Lượt mỗi tài khoản<select name="frequency"><option value="once">Một lần</option><option value="repeat">Nhiều lần có giới hạn</option><option value="unlimited">Không giới hạn</option></select></label>
     <label hidden>Số lượt mỗi tài khoản<input name="perAccount" type="number" min="2" max="2147483647" value="2"></label>
     <label hidden>Thời gian chờ<input type="number" name="cooldown" min="0" max="1000000" value="24"></label>
     <label hidden>Đơn vị<select name="unit"><option value="60">Phút</option><option value="3600" selected>Giờ</option><option value="86400">Ngày</option></select></label>
    </div>
    <small>Nhập thêm # và 4 chữ số nếu trùng tên. Thời gian chờ tính riêng cho từng tài khoản.</small>
    <details><summary>Thời hạn, cấp và class</summary><div class="dg-pair">
      <label>Bắt đầu · giờ Việt Nam<input name="starts" type="datetime-local"></label>
      <label>Kết thúc · giờ Việt Nam<input name="ends" type="datetime-local"></label>
      <label>Cấp tối thiểu<input name="minLevel" type="number" min="1" max="105" value="1" required></label>
      <label>Cấp tối đa<input name="maxLevel" type="number" min="1" max="105" value="105" required></label>
      <label>Class<select name="classId"><option value="">Tất cả class</option>${Object.keys(root.RemnantRules.CLASSES).map(id=>'<option>'+esc(id)+'</option>').join('')}</select></label>
    </div><small>Bỏ trống thời gian để mở ngay và không hết hạn.</small></details>
    <div class="dg-top"><h3>Quà mỗi lượt</h3><button id="dg-add" type="button">+ Thêm vật phẩm</button></div>
    <div id="dg-lines"></div>
    <button class="primary" type="submit">Phát hành Giftcode</button>
   </form>
   <section><div class="dg-top"><h3>Đã phát hành</h3><button id="dg-load">Tải lại</button></div>
    <div id="dg-list"></div><div class="dg-top"><button id="dg-prev" hidden>← Trang trước</button><button id="dg-next" hidden>Trang sau →</button></div>
   </section>
  </div>
  <div class="dg-info"><span role="status"></span><input id="dg-password" type="password" autocomplete="current-password" placeholder="Mật khẩu Developer" aria-label="Mật khẩu Developer" hidden></div>`;
 const form=$('#dg-create'),f=form.elements,lines=$('#dg-lines'),status=$('[role=status]'),password=$('#dg-password');
 let offset=0,busy=false;
 const note=(text,error=false)=>{status.textContent=text;status.classList.toggle('error',error);};
 function conditions(){
  const multi=f.frequency.value!=='once';
  for(const [input,show] of [[f.target,f.audience.value==='player'],[f.limit,f.quota.value==='limited'],[f.perAccount,f.frequency.value==='repeat'],[f.cooldown,multi],[f.unit,multi]]){
   input.parentElement.hidden=!show;input.disabled=!show;input.required=show;
  }
 }
 f.audience.onchange=f.quota.onchange=f.frequency.onchange=conditions;conditions();
 function add(){
  const existing=[...lines.querySelectorAll('select')].map(s=>s.value);
  const row=document.createElement('div');row.className='dg-line';
  row.innerHTML=`<i class="ci-art"></i><select aria-label="Vật phẩm">${groups.map(([title,ids])=>'<optgroup label="'+title+'">'+ids.map(id=>'<option value="'+id+'">'+esc(items.get(id).name)+'</option>').join('')+'</optgroup>').join('')}</select>
  <input type="number" aria-label="Số lượng" title="Số lượng" min="1" max="1000000000" value="1" required><button type="button" aria-label="Gỡ vật phẩm">×</button>`;
  const picker=row.querySelector('select');
  picker.value=[...items.keys()].find(id=>!existing.includes(id));
  picker.onchange=()=>{row.firstElementChild.innerHTML=items.get(picker.value).art;};picker.onchange();
  row.querySelector('button').onclick=()=>{row.remove();$('#dg-add').disabled=false;};
  lines.append(row);$('#dg-add').disabled=lines.children.length>=items.size;
 }
 add();$('#dg-add').onclick=add;
 function delay(seconds){
  return seconds%86400===0?seconds/86400+' ngày':seconds%3600===0?seconds/3600+' giờ':seconds/60+' phút';
 }
 const date=v=>new Date(v).toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',dateStyle:'short',timeStyle:'short'});
 function render(rows){
  $('#dg-list').innerHTML=rows.slice(0,30).map(r=>`<article>
   <div class="dg-top"><b>${esc(r.code_text)}</b><small>${stateNames[r.status]}</small></div>
   <p>${esc(r.label)} · ${esc(r.recipient||'Tất cả tài khoản')} · ${fmt(r.claimed)} / ${r.max_claims?fmt(r.max_claims):'∞'} lượt</p>
   <small>${r.per_account?fmt(r.per_account)+' lượt/tài khoản':'Không giới hạn mỗi tài khoản'}${r.cooldown_seconds?' · Chờ '+delay(r.cooldown_seconds):''}</small><br>
   <small>${date(r.starts)} – ${r.ends?date(r.ends):'Không hết hạn'} · Lv.${r.min_level}–${r.max_level} · ${esc(r.class_id||'Tất cả class')}</small>
   <div class="dg-prizes">${Object.entries(r.rewards).map(([id,n])=>'<span><i class="ci-art">'+(items.get(id)?.art||'')+'</i>'+esc(items.get(id)?.name||id)+' ×'+fmt(n)+'</span>').join('')}</div>
   <div class="dg-actions"><button data-history="${esc(r.id)}" data-page="0">Lịch sử nhận</button>
   <button data-toggle="${esc(r.id)}" data-enable="${!r.enabled}">${r.enabled?'Tắt mã':'Bật lại'}</button>
   <button data-delete="${esc(r.id)}">Xóa mã</button></div>
   <div class="dg-history" hidden></div>
  </article>`).join('')||'<p>Chưa có mã nào.</p>';
  $('#dg-next').hidden=rows.length<=30;$('#dg-prev').hidden=!offset;
 }
 function history(id,page,rows){
  const box=$('[data-history="'+id+'"]').closest('article').querySelector('.dg-history');
  box.hidden=false;
  const nav=(n,title)=>'<button data-history="'+id+'" data-page="'+n+'">'+title+'</button>';
  box.innerHTML=rows.length?'<div><b>Tài khoản</b><b>Lượt</b><b>Lần cuối · VN</b></div>'+rows.slice(0,30).map(row=>
   '<div><span>'+esc(row.handle)+'</span><strong>'+fmt(row.uses)+'</strong><span>'+date(row.latest)+'</span></div>').join('')+
   (page?nav(page-30,'← Trước'):'')+(rows.length>30?nav(page+30,'Sau →'):''):'Chưa có lượt nhận thành công.';
 }
 async function run(op,payload={},page=offset){
  if(busy)return;
  busy=true;$('.dg-body').inert=true;note('Đang đồng bộ…');
  try{
   const pass=password.value;password.value='';
   const result=await request(op,{...payload,offset:page},pass);
   password.hidden=result.error!=='expired';
   if(result.error){note(messages[result.error]||'Không thực hiện được thao tác.',true);if(!password.hidden)password.focus();return;}
   if(op==='history'){note('');return history(payload.id,page,result.history);}
   offset=page;render(result.items);
   if(op!=='toggle')$('#dg-list').scrollTop=0;
   note(op==='create'?'Đã phát hành '+payload.code+' · '+payload.label:op==='toggle'?'Đã cập nhật trạng thái mã.':op==='delete'?'Đã xóa mã khỏi danh sách.':'');
  }catch(e){note(e.code==='PGRST202'?'Chưa cài SQL Giftcode.':e.message,true);}
  finally{busy=false;$('.dg-body').inert=false;}
 }
 form.onsubmit=e=>{
  e.preventDefault();if(busy)return;
  const data=Object.fromEntries(new FormData(form));
  data.code=data.code.trim().toUpperCase();data.label=data.label.trim();
  if(!/^[A-Z0-9_-]{4,48}$/.test(data.code))return note(messages.code,true);
  if(!data.label||+data.minLevel>+data.maxLevel)return note(messages.invalid,true);
  if(data.audience==='player'&&!data.target.trim())return note(messages.target,true);
  for(const key of ['starts','ends'])data[key]=data[key]?data[key]+':00+07:00':null;
  data.cooldown=data.frequency==='once'?0:Number(data.cooldown)*Number(data.unit);
  if(data.cooldown>2147483647)return note('Thời gian chờ quá dài.',true);
  const rewards={};
  for(const row of lines.children){
   const id=row.querySelector('select').value;
   if(Object.hasOwn(rewards,id))return note('Vật phẩm trùng nhau. Hãy gộp số lượng vào một dòng.',true);
   rewards[id]=row.querySelector('input').valueAsNumber;
  }
  if(!lines.children.length)return note('Hãy thêm ít nhất một vật phẩm.',true);
  const summary=Object.entries(rewards).map(([id,n])=>items.get(id).name+' ×'+fmt(n)).join('\n');
  const to=data.audience==='player'?data.target:'tất cả tài khoản';
  const terms=data.frequency==='once'?'1 lần':data.frequency==='repeat'?data.perAccount+' lần':'không giới hạn';
  if(confirm('Phát hành '+data.code+' cho '+to+'?\n'+(data.limit?data.limit+' lượt':'Không giới hạn lượt')+', mỗi tài khoản '+terms+(data.cooldown?' · Chờ '+delay(data.cooldown):'')+'\n\n'+summary))run('create',{...data,rewards},0);
 };
 $('#dg-list').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.history){
   const box=b.closest('article').querySelector('.dg-history');
   if(!box.hidden&&b.closest('.dg-actions')){box.hidden=true;return;}
   return run('history',{id:b.dataset.history},Number(b.dataset.page));
  }
  if(b.dataset.delete){
   if(confirm('Xóa Giftcode '+b.closest('article').querySelector('b').textContent+'? Mã sẽ ngừng hoạt động và không thể phát hành lại. Người chơi vẫn giữ quà đã nhận.'))run('delete',{id:b.dataset.delete},0);
   return;
  }
  if(confirm(b.textContent+' · '+b.closest('article').querySelector('b').textContent+'?'))run('toggle',{id:b.dataset.toggle,enabled:b.dataset.enable==='true'});
 };
 $('#dg-load').onclick=()=>run('list');$('#dg-next').onclick=()=>run('list',{},offset+30);
 $('#dg-prev').onclick=()=>run('list',{},Math.max(0,offset-30));
 $('#dg-close').onclick=()=>dialog.close();dialog.onclose=()=>{password.value='';};
 dialog.onkeydown=e=>e.stopPropagation();
 return ()=>{dialog.showModal();run('list',{},0);};
}
root.RemnantGiftcodeAdmin={create};
})(globalThis);
