const C='math-sara-v11';
const F=['./','./index.html','./manifest.json','./4-icon-192.png','./lesson1/index.html','./lesson2/index.html','./lesson3/index.html','./lesson4/index.html','./lesson5/index.html','./lesson6/index.html','./lesson7/index.html','./lesson8/index.html','./lesson9/index.html','./engine.js','./lesson1/8-poster.jpg','./lesson2/11-poster.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||e.request.url.endsWith('.mp4')||e.request.headers.has('range'))return;
 e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r;}).catch(()=>caches.match(e.request)));
});
