// La app se ha mudado a https://asistente-trafico.github.io/ — este service worker borra la caché antigua y deja pasar la red.
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
