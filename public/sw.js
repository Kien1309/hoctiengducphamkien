/* PKBOSS13: chơi được khi mất mạng sau lần mở đầu tiên */
const C='pk13-v3.4',CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'],LIB='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(async c=>{await c.addAll(CORE);try{await c.put(LIB,await fetch(LIB,{mode:'no-cors'}))}catch(x){}}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('pk13-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
if(r.mode==='navigate'){e.respondWith(fetch(r).then(q=>{const c=q.clone();caches.open(C).then(x=>x.put('index.html',c));return q}).catch(()=>caches.match('index.html')));return}
e.respondWith(caches.match(r).then(h=>h||fetch(r).then(q=>{if(q.ok||q.type==='opaque'){const c=q.clone();caches.open(C).then(x=>x.put(r,c))}return q})))});
