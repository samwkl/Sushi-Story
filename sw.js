// Offline support. The game page is fetched from the network first, so a new version
// shows up on the next open; the cached copy is only used when there is no connection.
const CACHE = 'sushi-game-v15-sprites';
const SPRITES = [].concat([1,7,5,3].flatMap(k => [0,1,2,3,4,5,6,7,8].map(i => 'char_make_' + k + '_' + i).concat([0,1,2,3,4,5,6,7,8].map(i => 'char_slice_' + k + '_' + i)).concat([0,1,2,3,4,5,6,7,8].map(i => 'char_hold_' + k + '_' + i)).concat([0,1,2,3,4,5,6,7].map(i => 'char_chefwalk_' + k + '_' + i))), [1,7,5,3].flatMap(k => Array.from({length: (k === 1 || k === 7) ? 11 : 9}, (_, i) => 'char_eat_' + k + '_' + i).concat(Array.from({length: 9}, (_, i) => 'char_chew_' + k + '_' + i))), [1,7,5,3].flatMap(k => [0,1,2,3,4,5,6,7].map(i => 'char_walk_' + k + '_' + i)), ['char_sd_0','char_sd_1','char_sd_2','char_sd_3','char_sd_4','char_sd_5','char_sd_6','char_sd_7','char_sd_8','char_seat_dir0','char_seat_dir1','char_seat_dir2','char_seat_dir3','char_seat_dir4','char_seat_dir5','char_seat_dir6','char_seat_dir7','char_idle_dir0','char_idle_dir1','char_idle_dir2','char_idle_dir3','char_idle_dir4','char_idle_dir5','char_idle_dir6','char_idle_dir7','char_sit_sw_0','char_sit_sw_1','char_sit_sw_2','char_sit_sw_3','char_sit_sw_4','char_sit_sw_5','char_sit_sw_6','char_sit_sw_7','char_sit_sw_8','char_sit_sw_9','char_sit_sw_10','char_sit_sw_11']).map(n => 'assets/sprites/' + n + '.png');
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'].concat(SPRITES);

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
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
      caches.open(CACHE).then(c => c.put(req, copy));
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match('index.html'))));
    return;
  }

  // cache first for icons and fonts
  e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => {
    const copy = res.clone();
    caches.open(CACHE).then(c => c.put(req, copy));
    return res;
  })));
});
