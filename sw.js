/* CrownEarn service worker: network-first for the app's own files, with an offline fallback.
   Supabase and other sites are never cached, so balances and chat are always live. */
const V='crownearn-v11',SHELL=['./','index.html','theme.css','themes.js','manifest.json','icon-192.png','offline.html'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('admin.html')||u.pathname.endsWith('admin.js'))return;
 e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res})
  .catch(()=>r.mode==='navigate'?caches.match('offline.html'):caches.match(r).then(m=>m||Response.error())))});
