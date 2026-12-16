// Remove o service worker antigo do Viveiro que ficou registrado na raiz do domínio.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of ['viveiro-v1','viveiro-v2','viveiro-v3'])await caches.delete(k);
 await self.registration.unregister();
 const cs=await self.clients.matchAll({type:'window'});cs.forEach(c=>c.navigate(c.url));
})()));
