import {test} from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {readFileSync} from 'node:fs';

function client(rows=[]){
 const {window:w}=new JSDOM('<div class="creator-server-field"></div><div class="home-local-note"></div><button id="new-character"></button><button id="import-save"></button><button id="download-save"></button>',{url:'https://game.example/',runScripts:'outside-only'});
 const $=selector=>w.document.querySelector(selector);
 w.HTMLDialogElement.prototype.showModal=function(){this.open=true;};
 w.HTMLDialogElement.prototype.close=function(){this.open=false;};
 const writes=[],choices=[];
 w.fetch=async(url,request)=>{
  let data=rows;
  if(url.includes('/auth/'))data={access_token:'test',user:{id:'owner'}};
  else if(request.body){
   writes.push({url,body:JSON.parse(request.body)});
   data=request.method==='POST'?[{revision:1}]:[];
  }
  return {ok:true,json:async()=>data};
 };
 w.eval(readFileSync(new URL('../dist/cloud.js',import.meta.url),'utf8'));
 const local={name:'Kara',classId:'Wizard',level:64};
 const cloud=w.RemnantCloud({decode:JSON.parse,localCharacter:()=>local,onLogin:c=>choices.push(c),onCreate:()=>choices.push('new')});
 return {w,$,choices,writes,local,cloud,login:()=>$('#cloud-form').onsubmit({preventDefault(){}})};
}
test('first login asks before copying a local character and rejects stale writes',async()=>{
 const {w,$,choices,writes,cloud,local,login}=client();
 try{
  await login();
  assert.equal($('#cloud-choice').hidden,false);
  assert.equal(writes.length,0);
  await $('#cloud-adopt').onclick();
  assert.deepEqual(writes[0].body.save_data.character,local);
  assert.equal(choices.at(-1).character,local);
  cloud.save({...local,level:65});
  assert.equal(await cloud.flush(),false);
  assert.match(writes[1].url,/user_id=eq.owner&revision=eq.1/);
  assert.equal(await cloud.flush(),false);
  assert.equal(writes.length,2);
 }finally{w.close();}
});
test('declining import does not upload the guest character',async()=>{
 const {w,$,choices,writes,login}=client();
 try{await login();$('#cloud-fresh').click();assert.equal(choices.at(-1),'new');assert.equal(writes.length,0);}
 finally{w.close();}
});
test('existing online save wins without asking to import or accepting a test save',async()=>{
 const {w,$,choices,writes,login,cloud}=client([{revision:7,save_data:{mode:'normal',character:{name:'Online'}}}]);
 try{
  await login();
  assert.equal($('#cloud-choice').hidden,true);
  assert.equal(choices.at(-1).character.name,'Online');
  cloud.save({testServer:true});await cloud.flush();assert.equal(writes.length,0);
 }finally{w.close();}
});
