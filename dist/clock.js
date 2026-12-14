(function(root){
'use strict';
// Epoch from Supabase, elapsed time from a monotonic counter. Only offline test
// profiles and tools need the boot-time estimate before the first server sample.
const mono=()=>root.performance?.now()??Date.now();
let base=Date.now()-mono(),lastSync=-Infinity,pending=null;
const now=()=>Math.floor(base+mono());
const day=(ms=now())=>new Date(ms+7*3600000).toISOString().slice(0,10);
function sync(request){
 if(pending)return pending;
 const start=mono();
 pending=Promise.resolve().then(request).then(ms=>{
  const end=mono();
  if(!Number.isSafeInteger(ms)||ms<1600000000000||end-start>10000)throw Error('Không đồng bộ được giờ máy chủ.');
  base=ms-(start+end)/2;
  lastSync=end;
 }).finally(()=>{pending=null;});
 return pending;
}
// Keep simulation work separate from painting. One worker wakes only hidden tabs.
const tasks=new Set(),background=new Set();
let worker=null,fallback=null;
function pump(){
 const t=mono();
 for(const task of [...tasks])if(task.at<=t)task.run();
 if(root.document.hidden)for(const fn of background)fn(t);
}
function visibility(){
 if(worker){worker.terminate();worker=null;}
 clearInterval(fallback);
 if(!root.document.hidden){pump();return;}
 const useTimer=()=>{if(!fallback)fallback=setInterval(pump,100);};
 fallback=null;
 try{
  const url=URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),50)'],{type:'text/javascript'}));
  try{worker=new Worker(url);}finally{URL.revokeObjectURL(url);}
  worker.onmessage=pump;
  worker.onerror=useTimer;
 }catch{useTimer();}
}
if(root.document){
 root.document.addEventListener('visibilitychange',visibility);
 if(root.document.hidden)visibility();
}
function onBackground(fn){background.add(fn);}
function schedule(fn,ms){
 const frame=ms===undefined;
 const task={at:mono()+(frame?0:ms),run(t){
  if(!tasks.delete(task))return;
  if(frame)cancelAnimationFrame(id);else clearTimeout(id);
  fn(t??mono());
 }};
 tasks.add(task);
 const id=frame?requestAnimationFrame(task.run):setTimeout(task.run,ms);
}
root.RemnantClock={now,day,sync,onBackground,schedule,get synced(){return Number.isFinite(lastSync);}};
})(globalThis);
