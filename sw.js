/* Turniermanager Version 1.1 Vorschau – mit digitalem Spielbericht – Offline-Cache, Version 43d2217d48. Löscht nur die eigenen Caches (mehrere Varianten unter derselben github.io-Adresse) */
const V='tm-bericht-43d2217d48', OWN=["tm-bericht-"];
const FILES=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./apple-touch-icon.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&OWN.some(p=>k.startsWith(p))).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).catch(()=>r.mode==='navigate'?caches.match('./index.html'):Response.error())));
});
