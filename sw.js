/* CrownEarn service worker: network-first for the app's own files, with an offline fallback.
   Supabase and other sites are never cached, so balances and chat are always live. */
const V='crownearn-v125',SHELL=['./','index.html','build-id.js?v=1','logofx.js?v=12','ui-vip.css?v=14','logo-c2.png','themes.js?v=98','chat.js?v=95','sfx.js?v=95','core.js?v=124','lucky.js?v=101','spin-promo.js?v=8','help-hub.js?v=1','home.js?v=106','lang.js?v=96','notify.js?v=96','branding.js?v=116','payacc.js?v=4','member-plus.js?v=3','events.js?v=3','alerts-ui.js?v=97','terms-default.js?v=95','ui-patch.js?v=108','features.js?v=104','boot.js?v=95','offers.js?v=3','videos.js?v=5','features2.js?v=10','theme.css?v=61','manifest.json?v=11','icon-192.png?v=43','icon-512.png?v=43','logo-mark.svg?v=17'],CDN='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js';
const OFFLINE='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#050a1a"><title>CrownEarn - Offline</title><style>html,body{margin:0;height:100%;background:#050a1a;color:#eaf0ff;font-family:system-ui,sans-serif}body{display:grid;place-items:center;text-align:center;padding:24px}img{width:96px;height:96px;border-radius:24px}h1{font-size:22px;margin:16px 0 6px}p{margin:4px 0;color:#8d9abd;line-height:1.7}button{margin-top:18px;padding:12px 26px;border:0;border-radius:14px;font-size:16px;font-weight:700;background:#f3c969;color:#2a1d00}</style></head><body><div><img src="icon-192.png" alt=""><h1>You are offline</h1><p>Check your internet connection and try again.</p><p dir="rtl">انٹرنیٹ بند ہے۔ کنکشن چیک کر کے دوبارہ کوشش کریں۔</p><button onclick="location.reload()">Retry / دوبارہ کوشش</button></div></body></html>';
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})).concat([c.add(new Request(CDN,{mode:'cors'})).catch(()=>{})]))).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET')return;
 /* the Supabase library never changes for a given version: serve it from the cache at once */
 if(r.url===CDN){e.respondWith(caches.match(CDN).then(m=>m||fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(CDN,c))}return res})));return}
 if(u.origin!==location.origin||/\/admin[^\/]*$/.test(u.pathname))return;
 const asset=/\.(js|css|png|jpe?g|svg|webp|json)$/.test(u.pathname)&&u.searchParams.has('v');
 /* versioned files open instantly from the cache and refresh quietly in the background; pages are always fetched fresh first */
 if(asset){e.respondWith(caches.match(r).then(m=>{const net=fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res}).catch(()=>m||Response.error());return m||net}));return}
 e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res})
  .catch(()=>r.mode==='navigate'?new Response(OFFLINE,{headers:{'content-type':'text/html;charset=utf-8'}}):caches.match(r,{ignoreSearch:true}).then(m=>m||Response.error())))});

/* ---- Phone push alerts (app band hone par bhi) ---- */
self.addEventListener('push',e=>{
 let d={};try{d=e.data?e.data.json():{}}catch(_){d={title:'CrownEarn',body:e.data?e.data.text():''}}
 e.waitUntil(self.registration.showNotification(d.title||'CrownEarn',{body:d.body||'',icon:'icon-192.png?v=43',badge:'icon-192.png?v=43',tag:d.tag||undefined,data:{url:d.url||'./'}}));
});
self.addEventListener('notificationclick',e=>{
 e.notification.close();
 let ru=(e.notification.data&&e.notification.data.url)||'index.html';if(ru==='./'||ru==='')ru='index.html';const u=new URL(ru,self.registration.scope).href;
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const pn=new URL(u).pathname;for(const c of l){if('focus' in c&&new URL(c.url).pathname===pn)return c.focus()}for(const c of l){if('focus' in c&&pn.indexOf('admin')<0&&c.url.indexOf('admin')<0)return c.focus()}return clients.openWindow(u)}));
});
