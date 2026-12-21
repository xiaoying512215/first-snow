const base=self.registration.scope;
const cache='firstsnow-'+base+'-v1';
self.oninstall=e=>e.waitUntil(caches.open(cache).then(c=>c.add(base)).then(()=>self.skipWaiting()));
self.onactivate=e=>e.waitUntil(self.clients.claim());
self.onfetch=e=>{
 const req=e.request,url=new URL(req.url);
 if(req.mode!=='navigate'||![base,base+'index.html'].includes(url.origin+url.pathname))return;
 e.respondWith((async()=>{
 const c=await caches.open(cache);
 try{const r=await fetch(req);if(r.ok&&!r.redirected)await c.put(base,r.clone()).catch(()=>{});return r}
 catch(err){return await c.match(base)||Response.error()}
 })())
}
