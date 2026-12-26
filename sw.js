const CACHE='english-apps-lab-github-pages-v10';
const shell=['./','./index.html','./portfolio.css?v=2','./covers.js?v=10','./gallery.js?v=10','./sound-signal/','./igor-sikorsky/','./igor-sikorsky/index.css','./igor-sikorsky/app.js','./cities-reading/'];
const routes=['sound-signal','igor-sikorsky','cities-reading'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(shell)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('english-apps-lab-github-pages-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET'||new URL(request.url).origin!==location.origin)return;
  if(request.mode==='navigate'){
    const path=new URL(request.url).pathname;
    const route=routes.find(r=>path.endsWith('/'+r+'/')||path.endsWith('/'+r+'/index.html'));
    event.respondWith(fetch(request).catch(()=>caches.match(route?'./'+route+'/':'./index.html')));
  }else if(shell.some(path=>new URL(path,self.registration.scope).href===request.url)){
    event.respondWith(caches.open(CACHE).then(cache=>cache.match(request)).then(cached=>cached||fetch(request)));
  }
});
