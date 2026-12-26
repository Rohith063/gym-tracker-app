const C='gym-d9b62278b316',M='gym-models-f3206210bd21',F=["./","./assets/archivo-latin-ext-wdth-normal-7khWdh9v.woff2","./assets/archivo-latin-wdth-normal-DY7AcnAa.woff2","./assets/archivo-vietnamese-wdth-normal-rJmnGBSt.woff2","./assets/index-B6z27oRa.css","./assets/index-DuwB_mZX.js","./icon-192.png","./icon-512.png","./index.html","./manifest.webmanifest","./thumbs.webp"],B=["./models/avatar-man.webp","./models/avatar-muscles.webp","./models/avatar-woman.webp","./models/man.bin","./models/muscles.bin","./models/woman.bin"]
const opt={ignoreSearch:true,ignoreVary:true}
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())))
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('gym-')&&n!==C&&n!==M).map(n=>caches.delete(n)))).then(()=>clients.claim())))
// 3D bodies are big, so they are stored after the app itself has opened, and only when they changed
let busy
const save=async()=>{const c=await caches.open(M);let ok=true
for(const u of B)if(!(await c.match(u,opt)))try{const r=await fetch(u,{cache:'reload'});if(r.ok)await c.put(u,r);else ok=false}catch{ok=false}
for(const w of await clients.matchAll({includeUncontrolled:true}))w.postMessage({models:ok?'saved':'waiting'})}
addEventListener('message',e=>{if(e.data==='save-models')e.waitUntil(busy??=save().finally(()=>{busy=undefined}))})
// stored copies come first, so a weak signal in the gym never holds anything up
addEventListener('fetch',e=>{const u=new URL(e.request.url)
if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/api/'))return
e.respondWith(caches.open(u.pathname.includes('/models/')?M:C).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,opt)).then(r=>r||fetch(e.request)))})
