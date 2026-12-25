self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(
  caches.keys().then(ks=>Promise.all(ks.filter(k=>k!='v1').map(k=>caches.delete(k)))).then(()=>clients.claim())
));
self.addEventListener('fetch',e=>{
  if(e.request.method!='GET')return;
  const same=new URL(e.request.url).origin==location.origin;
  e.respondWith(
    fetch(e.request,same?{cache:'no-store'}:undefined)
      .then(r=>{
        if(r&&r.ok){const c=r.clone();caches.open('v1').then(k=>k.put(e.request,c)).catch(()=>{})}
        return r;
      })
      .catch(()=>caches.match(e.request))
  );
});
