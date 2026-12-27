// Lou7ty: بدل رقم VERSION فكل تحديث
const VERSION='lou7ty-v2';
const FILES=["./", "amiri-quran.woff2", "apple-touch-icon.png", "clay.webp", "content.json", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "index.html", "lou7ty.js", "manifest.json", "quran.json", "rakkas-arabic.woff2", "rakkas-latin.woff2", "readex-arabic-400.woff2", "readex-arabic-600.woff2", "readex-latin-400.woff2", "readex-latin-600.woff2", "sira.json", "style.css", "warsh.woff2", "wood.jpg"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('lou7ty-')&&x!==VERSION).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const saved=()=>caches.open(VERSION).then(c=>c.match(r,{ignoreSearch:true}).then(x=>x||(r.mode==='navigate'?c.match('index.html'):undefined)));
 e.respondWith(saved().then(x=>x||fetch(r)))});
