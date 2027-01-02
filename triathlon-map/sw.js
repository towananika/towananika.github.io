// 通信が切れている時だけ、前に読んだ物を出す。つながっている時は、いつも新しい物を読む
const C='tria-map-1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET'||u.origin!=location.origin)return;const k=u.origin+u.pathname;
 e.respondWith(fetch(r).then(a=>{if(a.ok&&a.status==200){const b=a.clone();e.waitUntil(caches.open(C).then(c=>c.put(k,b)).catch(()=>{}))}return a},()=>caches.open(C).then(c=>c.match(k)).then(a=>a||Response.error())))});
