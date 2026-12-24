// Offline support. The game page is fetched from the network first, so a new version
// shows up on the next open; the cached copy is only used when there is no connection.
const CACHE = 'sushi-game-v76-sprites';
const SPRITES = [].concat(
  [1,7,5,3].flatMap(k => [0,1,2,3,4,5,6,7,8].map(i => 'char_make_' + k + '_' + i).concat([0,1,2,3,4,5,6,7,8].map(i => 'char_slice_' + k + '_' + i)).concat([0,1,2,3,4,5,6,7,8].map(i => 'char_hold_' + k + '_' + i)).concat(['char_ws_' + k + '_8', 'char2_ws_' + k + '_8']).concat([0,1,2,3,4,5,6,7].map(i => 'char_chefwalk_' + k + '_' + i))),
  [1,7,5,3].flatMap(k => Array.from({length: (k === 1 || k === 7) ? 11 : 9}, (_, i) => 'char_eat_' + k + '_' + i).concat(Array.from({length: 9}, (_, i) => 'char_chew_' + k + '_' + i))),
  [1,7,5,3].flatMap(k => [0,1,2,3,4,5,6,7].map(i => 'char_walk_' + k + '_' + i)),
  [1,7,5,3].flatMap(k => [0,1,2,3,4,5,6,7].map(i => 'char2_walk_' + k + '_' + i).concat([0,1,2,3,4,5,6,7,8].flatMap(i => ['char2_eat_', 'char2_chew_'].map(p => p + k + '_' + i)))),
  [0,1,2,3,4,5,6,7,8,9,10,11].map(i => 'furn_sinkw_1_' + i),
  [1,7,5,3].flatMap(k => ['furn_table_' + k, 'furn_otable_' + k, 'furn_kc_' + k, 'furn_toilet_' + k, 'furn_sink_' + k, 'furn_fridge4_' + k, 'furn_fridge5_' + k, 'furn_nchair_' + k, 'furn_chair_' + k]),
  [1,7,5,3].flatMap(k => [0,1,2,3,4,5,6,7].map(i => 'char3_walk_' + k + '_' + i).concat([0,1,2,3,4,5,6,7,8].flatMap(i => ['char3_eat_', 'char3_chew_'].map(p => p + k + '_' + i)), ['char3_ws_' + k + '_8']).concat([0,1,2,3,4,5,6,7,8].flatMap(i => ['char5_eat_', 'char5_chew_'].map(p => p + k + '_' + i)), ['char5_ws_' + k + '_8', 'char5_stand_' + k]).concat([0,1,2,3,4,5,6,7].map(i => 'char5_walk_' + k + '_' + i)).concat([0,1,2,3,4,5,6,7].map(i => 'char4_walk_' + k + '_' + i), [0,1,2,3,4,5,6,7,8].flatMap(i => ['char4_eat_', 'char4_chew_'].map(p => p + k + '_' + i)), ['char4_ws_' + k + '_8'])),
  [0,1,2,3,4,5,6,7].map(i => 'char_idle_dir' + i).concat(['char2_front', 'char3_front', 'char4_front', 'char6_front', 'leo_front', 'mary_front'].concat([1,7,5,3].flatMap(k => [0,1,2,3,4,5,6,7].map(i => 'leo_walk_' + k + '_' + i))).concat([0,1,2,3,4,5].map(i => 'mary_bow_' + i)).concat([0,1,2,3,4,5,6,7].map(i => 'mary_sw_' + i)).concat(['leo_sstand','dish_tamago','dish_tamago_1', ...[1,7,5,3].flatMap(k => [0,1,2,3,4,5,6,7,8,9,10,11,12].map(i => 'mary_idle_' + k + '_' + i), ...[3,5].flatMap(k => [0,1,2,3,4,5,6,7].map(i => 'oldm_wave_' + k + '_' + i)), ...[0,1,2,3,4,5,6,7].map(i => 'oldm_walk_3_' + i), ...[0,1,2,3,4,5,6,7].map(i => 'oldm_front_' + i), ...[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14].map(i => 'oldm_pledge_' + i), 'par_dad', 'par_mom', ...[0,1,2,3,4,5,6,7,8].flatMap(i => ['mem_truck_' + i, 'mem_dad_' + i]), ...[0,1,2,3,4,5,6,7].map(i => 'mem_bed_' + i), ...[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16].map(i => 'mem_bed2_' + i), ...[1,7,5,3].flatMap(k => [0,1,2,3,4,5,6,7,8,9].slice(0, k === 1 || k === 7 ? 8 : 10).map(i => 'leo_idle_' + k + '_' + i)), ...['char8_','char9_','char10_','char11_'].flatMap(p => [1,7,5,3].flatMap(k => [0,1,2,3,4,5,6,7].map(i => p + 'walk_' + k + '_' + i).concat([0,1,2,3,4,5,6,7,8].flatMap(i => [p + 'eat_' + k + '_' + i, p + 'chew_' + k + '_' + i].concat(p === 'char8_' ? [] : [p + 'wash_' + k + '_' + i])), [p + 'ws_' + k + '_8'])))])),
  [1,7,5,3].flatMap(k => [0,1,2,3,4,5,6,7,8].flatMap(i => ['mary_make_', 'mary_hold_', 'mary_slice_'].map(p => p + k + '_' + i)).concat([0,1,2,3,4,5,6,7].flatMap(i => ['mary_chefwalk_', 'mary_mopwalk_', 'mary_mop_'].map(p => p + k + '_' + i)))),
  ['char_', 'char2_', 'char3_', 'char4_', 'char5_', 'char6_', 'char7_'].flatMap(p => [1,7,5,3].flatMap(k => [0,1,2,3,4,5,6,7,8].map(i => p + 'wash_' + k + '_' + i))).concat([1,7,5,3].flatMap(k => [0,1,2,3,4,5,6,7].map(i => 'char7_walk_' + k + '_' + i).concat([0,1,2,3,4,5,6,7,8].flatMap(i => ['char7_eat_', 'char7_chew_'].map(p => p + k + '_' + i)), ['char7_ws_' + k + '_8']))).concat([1,7,5,3].flatMap(k => [0,1,2,3,4,5,6,7].map(i => 'char6_walk_' + k + '_' + i).concat([0,1,2,3,4,5,6,7,8].flatMap(i => ['char6_eat_', 'char6_chew_'].map(p => p + k + '_' + i)), ['char6_ws_' + k + '_8'])))
).map(n => 'assets/sprites/' + n + '.png');
SPRITES.push(...['rice','egg','nori','cucumber','salmon','kingfish','bream','avocado','tuna','shrimp','roe','eel','uni','toro','gold','tofu','crab','mackerel','squid','octopus','scallop','oshinko','shiso','natto','prawn','ume','sardine','aji','amberjack','tobiko','surfclam','bonito','whelk','botan','arkshell','conger','herring','kinme','abalone'].map(n => 'assets/sprites/ing_' + n + '.png'));
SPRITES.push(...['bonnie','megan','molly','alice','olivia','sophie','sarah','coco','chloe','mia','tiana','rachel','lee'].map(n => 'assets/sprites/staff_' + n + '.png').concat(['bonnie','megan','molly','alice','olivia','sophie','sarah','coco','chloe','mia','tiana','rachel','lee'].map(n => 'assets/sprites/mop_' + n + '.png')));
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
