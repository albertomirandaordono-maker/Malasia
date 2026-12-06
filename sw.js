// Guarda la app en el móvil para poder usarla sin conexión durante el viaje.
const V='malasia-v51';
const FILES=['./','index.html','manifest.json','icon-180.png','icon-192.png','icon-512.png','tile.svg','flag-plain.svg','pdfjs/pdf.min.mjs','pdfjs/pdf.worker.min.mjs',"img/alor.jpg","img/aquaria.jpg","img/bird.jpg","img/bus707.jpg","img/buskl.jpg","img/butterfly.jpg","img/chefwan.jpg","img/cili.jpg","img/dutch.jpg","img/genting.jpg","img/lake.jpg","img/madam.jpg","img/mahkota.jpg","img/monorail.jpg","img/outlets.jpg","img/pavilion.jpg","img/petronas.jpg","img/plane.jpg","img/ricebal.jpg","img/river.jpg","img/serai.jpg","img/sky.jpg","img/skyave.jpg","img/stpaul.jpg","img/petro.jpg","img/petro2.jpg","img/kidzania.jpg","img/petaling.jpg","img/petaling2.jpg","img/merdeka.jpg","img/jonker.jpg","img/star.jpg","img/walkway.jpg","img/walkway2.jpg","img/avenuek.jpg"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.hostname==='api.github.com'||u.hostname==='api.open-meteo.com')return;
  if(u.origin===location.origin&&(e.request.mode==='navigate'||u.pathname.endsWith('.html'))){
    e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));return;
  }
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(V).then(x=>x.put(e.request,c))}return res})));
});
