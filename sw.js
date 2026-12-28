const CACHE='english-apps-lab-github-pages-v21';
const shell=['./','./index.html','./portfolio.css?v=2','./covers.js?v=21','./gallery.js?v=21','./sound-signal/','./igor-sikorsky/','./igor-sikorsky/index.css','./igor-sikorsky/app.js','./cities-reading/','./different-school/','./different-school/letter.mp3','./nadine-daily-routine/','./nadine-daily-routine/nadine-worker.js','./sentence-express/','./knowledge-quiz/','./english-verb-master/','./grade-4-unit-1-vocabulary/','./prepositions-of-time/','./tech-it-easy-2-test-2/','./grade-1-english-a0/','./grade-6-unit-1-blogger/','./number-recognition/','./math-whiz/','./mascot-coloring/','./market-basket/','./market-basket/assets/audio/food-09.mp3','./market-basket/assets/audio/food-08.mp3','./market-basket/assets/audio/food-06.mp3','./market-basket/assets/audio/food-11.mp3','./market-basket/assets/audio/food-07.mp3','./market-basket/assets/audio/food-01.mp3','./market-basket/assets/audio/food-10.mp3','./market-basket/assets/audio/food-03.mp3','./market-basket/assets/audio/food-04.mp3','./market-basket/assets/audio/food-02.mp3','./market-basket/assets/audio/food-12.mp3','./market-basket/assets/audio/food-05.mp3','./market-basket/assets/images/products.webp','./parcel-patrol/'];
const routes=['sound-signal','igor-sikorsky','cities-reading','different-school','nadine-daily-routine','sentence-express','knowledge-quiz','english-verb-master','grade-4-unit-1-vocabulary','prepositions-of-time','tech-it-easy-2-test-2','grade-1-english-a0','grade-6-unit-1-blogger','number-recognition','math-whiz','mascot-coloring','market-basket','parcel-patrol'];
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
