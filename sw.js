const C='blx-v1',F=['./','index.html','style.css','js/art.js','js/puzzle.js','js/app.js','manifest.json','icon.svg','icon-192.png','icon-512.png','blx-games-source.zip'];
oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)));
onfetch=e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
