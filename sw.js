/* offline cache: the page is fetched fresh when online, everything else comes from the cache */
const V='sorter-v2';
const CORE=["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "sfx/bell.mp3", "sfx/boom.mp3", "sfx/clank.mp3", "sfx/click.mp3", "sfx/glass.mp3", "sfx/music.mp3", "sfx/over.mp3", "sfx/plank.mp3", "sfx/start.mp3", "sfx/thud0.mp3", "sfx/thud1.mp3", "sfx/wood0.mp3", "sfx/wood1.mp3", "sfx/wood2.mp3", "img/apple.svg", "img/babybottle.svg", "img/banana.svg", "img/bomb.svg", "img/briefcase.svg", "img/broccoli.svg", "img/bubbletea.svg", "img/burger.svg", "img/card.svg", "img/carrot.svg", "img/cherries.svg", "img/coffee.svg", "img/corn.svg", "img/cucumber.svg", "img/cupstraw.svg", "img/curl.svg", "img/donut.svg", "img/eggplant.svg", "img/folder.svg", "img/fries.svg", "img/grapes.svg", "img/hand.svg", "img/hotdog.svg", "img/idcard.svg", "img/juicebox.svg", "img/milk.svg", "img/newspaper.svg", "img/page.svg", "img/pizza.svg", "img/potato.svg", "img/redbook.svg", "img/rolled.svg", "img/star.svg", "img/strawberry.svg", "img/tangerine.svg", "img/toilet.svg", "img/watermelon.svg"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET')return;
  const keep=r=>{if(r&&(r.ok||r.type==='opaque')){const c=r.clone();caches.open(V).then(x=>x.put(q,c));}return r;};
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(keep).catch(()=>caches.match(q).then(r=>r||caches.match('index.html'))));return;}
  e.respondWith(caches.match(q).then(r=>r||fetch(q).then(keep)));
});
