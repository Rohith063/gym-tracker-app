const M='gym-models',C='gym-e42fbb70b80e',F=["./","./icon-192.png","./icon-512.png","./index.html","./manifest.webmanifest","./thumbs.webp","./assets/archivo-latin-ext-wdth-normal-7khWdh9v.woff2","./assets/archivo-latin-wdth-normal-DY7AcnAa.woff2","./assets/archivo-vietnamese-wdth-normal-rJmnGBSt.woff2","./assets/index-BvExkXlT.css","./assets/index-D3BFQJ95.js"]
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())))
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('gym-')&&n!==C&&n!==M).map(n=>caches.delete(n)))).then(()=>clients.claim())))
addEventListener('fetch',e=>{const u=new URL(e.request.url)
if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/api/'))return
const model=u.pathname.includes('/models/'),opt={ignoreSearch:true,ignoreVary:true}
// 3D models are big, so only the ones in use are kept: fresh when online, stored copy when not
e.respondWith(model?caches.open(M).then(c=>fetch(e.request).then(r=>{if(r.ok)c.put(e.request.url,r.clone());return r}).catch(()=>c.match(e.request.url,opt).then(r=>r||Response.error())))
:caches.open(C).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,opt)).then(r=>r||fetch(e.request)))})
