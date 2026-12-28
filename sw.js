/* Scriptlab offline: verhoog VERSIE bij elke update, dan halen studenten de nieuwe versie op. */
const VERSIE='scriptlab-273';
const BESTANDEN=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','fonts/fonts.css',
'fonts/AtkinsonHyperlegible-400-latin.woff2','fonts/AtkinsonHyperlegible-400-latin-ext.woff2','fonts/AtkinsonHyperlegible-700-latin.woff2','fonts/AtkinsonHyperlegible-700-latin-ext.woff2',
'fonts/CourierPrime-400-latin.woff2','fonts/CourierPrime-400-latin-ext.woff2','fonts/CourierPrime-700-latin.woff2','fonts/CourierPrime-700-latin-ext.woff2','fonts/SpecialElite-400-latin.woff2','fonts/SpecialElite-400-latin-ext.woff2','fonts/lexend-latin-400-normal.woff2','fonts/lexend-latin-700-normal.woff2','fonts/opendyslexic-latin-400-normal.woff2','fonts/opendyslexic-latin-700-normal.woff2','geluid/meow1.mp3','geluid/meow2.mp3','geluid/typemachine-3.mp3'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSIE).then(c=>c.addAll(BESTANDEN)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==VERSIE).map(n=>caches.delete(n)))));self.clients.claim()});
/* eerst online proberen (zo zie je updates meteen), anders uit de cache */
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(VERSIE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==="navigate"?caches.match("index.html"):Response.error()))))});
