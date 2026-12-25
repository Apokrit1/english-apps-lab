const CACHE='english-apps-lab-github-pages-v9';
const shell=['./','./index.html','./portfolio.css?v=2','./covers.js?v=8','./gallery.js?v=8','./sound-signal/'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(shell)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('english-apps-lab-github-pages-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET'||new URL(request.url).origin!==location.origin)return;
  if(request.mode==='navigate'){
    event.respondWith(fetch(request).catch(()=>/\/sound-signal\/(?:index\.html)?$/.test(new URL(request.url).pathname)?caches.match("./sound-signal/"):caches.match("./index.html")));
  }else if(shell.some(path=>new URL(path,self.registration.scope).href===request.url)){
    event.respondWith(caches.open(CACHE).then(cache=>cache.match(request)).then(cached=>cached||fetch(request)));
  }
});
