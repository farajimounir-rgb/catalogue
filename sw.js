const CACHE="pepiniere-shell-v7";
const CORE=["./","./index.html","./app.js","./home.js","./catalogue.js","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:"reload"})))))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("pepiniere-")&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Réseau d'abord : les mises à jour s'affichent ; le cache sert hors ligne.
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c))}return res}).catch(()=>caches.match(r).then(h=>h||(r.mode==="navigate"?caches.match("./index.html"):Response.error()))))});