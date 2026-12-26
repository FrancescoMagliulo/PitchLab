const CACHE='pitchlab-v46';
const FILES=['./','./index.html','./style.css','./core.js','./home.js','./rosa.js','./allenamenti.js','./esercizi.js','./partite.js','./pdf.js','./import.js','./main.js','./exercises.js','./diagrams.js','./manifest.json','./logo.svg','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener('fetch',e=>{e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(ca=>ca.put(e.request,c));return r;}).catch(()=>caches.match(e.request)));});
