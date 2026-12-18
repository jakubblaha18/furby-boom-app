const CACHE_NAME = 'furby-boom-v11';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './comair.js',
  './app.js',
  './manifest.json',
  './icon.svg',
  './assets/furby_hero.png',
  './assets/furby_2012.png',
  './assets/bg_playroom.jpg',
  './assets/bg_pantry.jpg',
  './assets/bg_bath.jpg',
  './assets/bg_toilet.jpg',
  './assets/bg_clinic.jpg',
  './assets/bg_nest.jpg',
  './assets/bg_stage.jpg',
  './assets/bg_night.jpg',
  './assets/bg_arcade.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  const isCode = url.pathname.endsWith('.js') || url.pathname.endsWith('.html') || url.pathname.endsWith('.css') || url.pathname.endsWith('/');

  if (isCode && event.request.method === 'GET') {
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          return res;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
