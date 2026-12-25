const C='thai-express-v1',F=['./','index.html','manifest.json','img/ava.jpg','img/h_wai.jpg','img/h_chat.jpg','img/h_rire.jpg','img/h_tuk.jpg','img/smiles.jpg','img/h_lit.jpg','img/icon192.png','img/icon512.png','fonts/lilita.woff2','fonts/nunito400.woff2','fonts/nunito700.woff2','fonts/sarabun400.woff2','fonts/sarabun700.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
