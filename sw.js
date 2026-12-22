// Keeps a copy of the app itself, so that it opens with no connection. Notes are not kept here: app.js does that.
const CACHE="shelf-13",FILES=["./","index.html","app.css","app.js","config.js","program.js","manifest.webmanifest","fonts/chicago.woff2","fonts/literata-latin.woff2","fonts/literata-latin-ext.woff2","icons/asterisk-180.png","icons/asterisk-192.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("shelf-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
// Always asks the server whether a file changed, because GitHub Pages lets browsers keep files for 10 minutes. The newest version if the network answers within 2.5 seconds, else the copy
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
  const path=u.origin+u.pathname,home=self.registration.scope,key=path===home||path===home+"index.html"?"./":path; // only the app's own page is kept as "./"
  e.respondWith((async()=>{const c=await caches.open(CACHE),old=await c.match(key);
    const net=fetch(path,{cache:"no-cache",credentials:"same-origin"}).then(r=>{if(r.ok&&r.type==="basic"&&!r.redirected)c.put(key,r.clone());return r});
    if(!old)return net;net.catch(()=>{});
    return Promise.race([net.then(r=>r.ok?r:old).catch(()=>old),new Promise(ok=>setTimeout(()=>ok(old),2500))])})())});
