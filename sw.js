const V='v14';
const C='math-sara-'+V;
const CORE=['./','./index.html','./engine.js','./manifest.json','./4-icon-192.png'];
self.addEventListener('install',e=>{
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(c=>Promise.all(CORE.map(u=>
    fetch(new Request(u,{cache:'no-store'})).then(r=>{if(r&&r.ok)return c.put(u,r);}).catch(()=>{})
  ))).catch(()=>{}));
});
self.addEventListener('activate',e=>{
  e.waitUntil((async()=>{
    try{const ks=await caches.keys();await Promise.all(ks.filter(k=>k.startsWith('math-sara-')&&k!==C).map(k=>caches.delete(k)));}catch(_){}
    try{await self.clients.claim();}catch(_){}
    try{
      const cs=await self.clients.matchAll({type:'window'});
      for(const cl of cs){
        try{
          const p=new URL(cl.url).pathname;
          if(p==='/'||p==='/index.html'){cl.navigate(cl.url).catch(()=>{});}
          else{cl.postMessage({t:'sw-updated'});}
        }catch(_){}
      }
    }catch(_){}
  })());
});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  let u;try{u=new URL(r.url);}catch(_){return;}
  if(u.origin!==location.origin)return;
  if(/\.mp4$/i.test(u.pathname)||r.headers.has('range'))return;
  e.respondWith((async()=>{
    try{
      const fresh=await fetch(r,{cache:'no-store'});
      if(fresh&&fresh.ok){
        const c=await caches.open(C);
        c.put(r,fresh.clone()).catch(()=>{});
      }
      return fresh;
    }catch(_){
      const hit=await caches.match(r,{ignoreSearch:true});
      if(hit)return hit;
      if(r.mode==='navigate'){
        return new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><p style="font:20px Tahoma,Arial;direction:rtl;padding:24px;line-height:1.8">مفيش اتصال بالإنترنت دلوقتي. جرّبي تفتحي الصفحة تاني بعد شوية.</p>',{headers:{'content-type':'text/html; charset=utf-8'}});
      }
      return Response.error();
    }
  })());
});
