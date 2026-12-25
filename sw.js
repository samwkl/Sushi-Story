// Offline support. The game page is fetched from the network first, so a new version
// shows up on the next open; the cached copy is only used when there is no connection.
const CACHE = 'sushi-game-v80-sprites';
// Only the game itself is fetched up front. Pictures are cached as they are first shown: asking
// for several thousand at once makes GitHub Pages refuse requests (429) and the update never installs.
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const next = await caches.open(CACHE);
    for (const k of (await caches.keys()).filter(k => k !== CACHE)) {
      // keep the pictures that downloaded properly, so an update does not ask for thousands again.
      // Failed downloads are dropped, and so are the staff sheets and chef counters, which change under the same name.
      const old = await caches.open(k);
      for (const req of await old.keys()) {
        if (!req.url.includes('/assets/sprites/') || /\/(staff|mop|mary_slice|furn_kc\dg?|furn_kc)_/.test(req.url)) continue;
        const res = await old.match(req);
        if (res && res.ok) await next.put(req, res);
      }
      await caches.delete(k);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === location.origin;
  const isFont = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!sameOrigin && !isFont) return;

  if (req.mode === 'navigate' || url.pathname.endsWith('.html')) {
    // network first for the game itself, skipping the phone's own HTTP cache
    // (GitHub Pages lets phones keep a page for up to 10 minutes, so a new version could be missed)
    e.respondWith(fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }).then(res => {
      const copy = res.clone();
      if (res.ok || res.type === 'opaque') caches.open(CACHE).then(c => c.put(req, copy)); // never keep a failed download
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match('index.html'))));
    return;
  }

  // cache first for icons and fonts
  e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => {
    const copy = res.clone();
    if (res.ok || res.type === 'opaque') caches.open(CACHE).then(c => c.put(req, copy)); // never keep a failed download
    return res;
  })));
});
