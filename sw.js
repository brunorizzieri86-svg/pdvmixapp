// PDVMix — Service Worker v1.35.0 CANTINHO AÇAÍ FINANCEIRO PREMIUM
// Network-first com cache offline válido.
const CACHE = 'pdvmix-v1.35.0-cantinho-acai-pedidos-fechamentos';
const CORE_FILES = [
  './index.html',
  './manifest.json',
  './assets/acai-logo.png',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(CORE_FILES)));
  self.skipWaiting();
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(k => k.startsWith('pdvmix-') && k !== CACHE).map(k => caches.delete(k))
  )));
  self.clients.claim();
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith((async()=>{
    try{
      const req = event.request.mode === 'navigate' ? new Request(event.request,{cache:'no-store'}) : event.request;
      const res = await fetch(req);
      if(res && res.ok){
        const copy=res.clone();
        caches.open(CACHE).then(c=>c.put(event.request,copy)).catch(()=>{});
      }
      return res;
    }catch(e){
      return (await caches.match(event.request)) || (event.request.mode==='navigate' ? await caches.match('./index.html') : Response.error());
    }
  })());
});
