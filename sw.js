// Kazan Boru Takip — service worker: önce internet (her açılışta en güncel), yoksa önbellek
const C='kzn-app-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png']).catch(()=>{})));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&k!=='kzn-veri').map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return;            // GitHub API vb. hiç karışma
  if(/\.(bin)$|meta\.json$/.test(u.pathname))return;                 // veri dosyaları: panel kendisi yönetir
  e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(u.origin+u.pathname,cp));}return res;})
    .catch(()=>caches.match(u.origin+u.pathname).then(m=>m||caches.match('./index.html'))));});
