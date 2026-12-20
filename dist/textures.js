// Keep the image elements as the asset manifest (including offline packages).
// Only the renderer or an explicit battle warmup starts a request.
globalThis.RemnantTextures=(()=>{
 const seen=new WeakSet();
 function get(id){
  const img=globalThis.document?.getElementById(id);
  if(img&&!seen.has(img)&&img.dataset?.src){
   seen.add(img);
   let retries=0;
   const resume=()=>{
    if(!img.naturalWidth&&img.complete)img.src=img.dataset.src;
   };
   img.addEventListener('load',()=>globalThis.removeEventListener('online',resume),{once:true});
   img.addEventListener('error',()=>{
    globalThis.addEventListener('online',resume);
    if(++retries<=2)setTimeout(resume,1000*retries);
   });
   img.src=img.dataset.src;
  }
  return img;
 }
 function world(keys){return keys.map(key=>get('world-texture-'+key));}
 function scene(zone){
  if(zone.id==='south-outskirts')return [...world([zone.backdropKey,'moon']),get('actor-texture-south'),...new Set(zone.encounters.map(e=>globalThis.RemnantSouthFX.sheetFor({foeType:e.members[0].type})).map(s=>get('actor-texture-'+s)))];
  if(zone.id==='east-coast')return world([zone.backdropKey,'resources',...new Set(zone.encounters.flatMap(e=>e.members.map(m=>globalThis.RemnantCoastMotion.pack({foeType:m.type})?.sheet)).filter(Boolean))]);
  if(zone.id==='arragona')return world([zone.backdropKey,'arragona','livestock','resources','props']);
  if(zone.wildSite||zone.id==='mawles')return world([zone.backdropKey,'resources','props']);
  if(zone.cave&&zone.backdropKey)return world([zone.backdropKey,'resources','props']);
  if(zone.backdropKey)return world([zone.backdropKey]);
  if(zone.id==='west-relay')return world(['world-west','resources','west-station','west-poses']);
  if(zone.factory||zone.flow)return world(['factory','factory-surfaces','landscape-floor']);
  if(zone.cave||zone.tomb)return world(['cave','cavewalls','caveprops','props','landscape-floor']);
  const extras={frontier:['frontier','garrison'],veyrath:['veyrath','ridge']};
  return world(['ground','props','resources','landscape-floor','terrain-structures','landscape-props',...(extras[zone.id]||[])]);
 }
 return {get,world,scene};
})();
