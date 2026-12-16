/* MATH KB service worker: lets the app open and run with no internet. */
const V='mathkb-v1', FONT='mathkb-fonts-v1';
self.addEventListener('install',e=>{ e.waitUntil((async()=>{ const c=await caches.open(V); await Promise.allSettled(['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'].map(u=>c.add(u))); await self.skipWaiting(); })()); });
self.addEventListener('activate',e=>{ e.waitUntil((async()=>{ for(const k of await caches.keys()) if(k!==V&&k!==FONT) await caches.delete(k); await self.clients.claim(); })()); });
self.addEventListener('message',e=>{ if(e.data&&e.data.cache){ e.waitUntil(caches.open(V).then(c=>c.add(e.data.cache)).catch(()=>{})); } });
self.addEventListener('fetch',e=>{ const r=e.request; if(r.method!=='GET') return; const u=new URL(r.url);
  if(/(^|\.)(fonts\.googleapis|fonts\.gstatic)\.com$/.test(u.hostname)){ e.respondWith((async()=>{ const c=await caches.open(FONT), hit=await c.match(r); const net=fetch(r).then(res=>{ if(res&&(res.ok||res.type==='opaque')) c.put(r,res.clone()); return res; }).catch(()=>hit); return hit||net; })()); return; }
  if(u.origin!==location.origin) return;
  e.respondWith((async()=>{ const c=await caches.open(V), hit=await c.match(r,{ignoreSearch:true}); const net=fetch(r).then(res=>{ if(res&&res.ok) c.put(r,res.clone()); return res; }).catch(()=>null);
    if(r.mode==='navigate'){ const res=await Promise.race([net,new Promise(ok=>setTimeout(()=>ok(null),3000))]); return res||hit||(await c.match('./'))||(await c.match('index.html'))||new Response('MATH KB is offline and has not been saved yet. Open it once while online.',{status:503}); }
    return hit||(await net)||new Response('',{status:504}); })()); });
