const C='blx-v2',F=['./','index.html','style.css','js/art.js','js/puzzle.js','js/app.js','js/pwa.js','manifest.json','icon.svg','icon-192.png','icon-512.png'];
// Cache files one by one so a single missing file cannot block installation.
self.oninstall=e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.allSettled(F.map(f=>c.add(new Request(f,{cache:'reload'}))))))};
self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('blx-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim()));
// Network first, so updates show up; cache when offline.
self.onfetch=e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(registration.scope)||q.url.endsWith('.zip'))return;
 e.respondWith(fetch(q).then(r=>{if(r.ok){const copy=r.clone();caches.open(C).then(c=>c.put(q,copy))}return r}).catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))};
