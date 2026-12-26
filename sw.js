/* Turniermanager Version 1.1 – Offline-Teil, Web-Version 5dea9ea018.
   Liefert nur aus dem eigenen Vorrat. Beim Einschalten werden ältere Vorräte derselben Adresse gelöscht (auch die der Vorschau);
   Vorräte anderer Ordner unter derselben github.io-Adresse bleiben unberührt. */
const V='tm-stabil-5dea9ea018';
const FILES=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./apple-touch-icon.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  const start=new URL('./index.html',self.registration.scope).href;
  for(const k of await caches.keys()){if(k===V||!/^(tm|turniermanager)-/.test(k))continue;if(await (await caches.open(k)).match(start))await caches.delete(k)}
  await self.clients.claim();
})())});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith((async()=>{
    const c=await caches.open(V), hit=await c.match(r,{ignoreSearch:true}); if(hit)return hit;
    try{return await fetch(r)}catch(x){return (r.mode==='navigate'&&await c.match('./index.html'))||Response.error()}
  })());
});
