const C='sheet-v16',F=['sf/piano.js','sf/guitar.js','sf/bass.js','sf/voice.js','tf.min.js','model/model.json','model/group1-shard1of1.bin','model/yamnet.json','model/yamnet.bin','./','index.html','abcjs-basic-min.js','manifest.json','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
// always ask the network first, skipping the browser's HTTP cache, so updates show up straight away; fall back to the saved copy offline
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
