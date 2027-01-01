/* OYO Business CEO — scoped offline app shell. */
const SCOPE=self.registration.scope;
const PREFIX='oyo-business-ceo-release:'+SCOPE+':';
const CACHE=PREFIX+'v1.1.0';
const FILES=['./','./index.html','./styles.css','./app.js','./manifest.json','./icon-192.png','./icon-512.png'];
const ASSETS=new Set(FILES.map(f=>new URL(f,SCOPE).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(new URL(f,SCOPE),{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);url.search='';url.hash='';
 if(e.request.method!=='GET'||!url.href.startsWith(SCOPE))return;
 const navigation=e.request.mode==='navigate';
 if(!ASSETS.has(url.href))return;
 if(navigation&&url.href!==SCOPE&&url.href!==new URL('index.html',SCOPE).href)return;
 e.respondWith((async()=>{
   const cache=await caches.open(CACHE);
   // Use the installed, internally consistent shell; new versions install together.
   const cached=await cache.match(navigation?new URL('index.html',SCOPE).href:url.href);
   return cached||fetch(e.request);
 })());
});
