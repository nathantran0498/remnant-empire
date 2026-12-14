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
root.RemnantClock={now,day,sync,get synced(){return Number.isFinite(lastSync);}};
})(globalThis);
