// Saves the site on the phone so it opens without internet.
// Change VERSION whenever files change, so phones fetch the new copies.
const VERSION = "wrapped-v4";
const CORE = [
  "./",
  "fonts/anton-1.woff2",
  "fonts/anton-2.woff2",
  "fonts/fonts.css",
  "fonts/instrumentserif-3.woff2",
  "fonts/instrumentserif-4.woff2",
  "fonts/instrumentserif-5.woff2",
  "fonts/instrumentserif-6.woff2",
  "fonts/intertight-7.woff2",
  "fonts/intertight-8.woff2",
];
const MEDIA = [
  "LBS/1.png",
  "LBS/2.png",
  "LBS/3.png",
  "LBS/4.png",
  "LBS/5.png",
  "campaigns/1.png",
  "campaigns/2.png",
  "campaigns/3.png",
  "campaigns/4.png",
  "fellowship/1.png",
  "fellowship/2.png",
  "fellowship/3.png",
  "fellowship/4.png",
  "fellowship/5.png",
  "fellowship/6.png",
  "fellowship/g1.png",
  "fellowship/g2.png",
  "fellowship/g3.png",
  "fellowship/g4.png",
  "fellowship/g5.png",
  "fellowship/g6.png",
  "fellowship/g7.png",
  "huddle/1.png",
  "huddle/2.png",
  "huddle/3.png",
  "huddle/4.png",
  "huddle/5.png",
  "huddle/6.png",
  "huddle/7.png",
  "huddle/8.png",
  "huddle/9.png",
  "huddle/10.jpg",
  "huddle/ken.png",
  "huddle/mia.png",
  "logo/logo-black.png",
  "logo/logo-pink.png",
  "journey/1.jpg",
  "journey/2.jpg",
  "journey/3.jpg",
  "journey/4.jpg",
  "journey/6.jpg",
  "journey/7.jpg",
  "journey/8.jpg",
  "journey/9.jpg",
  "journey/10.jpg",
  "journey/11.jpg",
  "journey/12.jpg",
  "journey/13.jpg",
  "journey/14.jpg",
  "journey/15.jpg",
  "journey/16.jpg",
  "journey/17.jpg",
  "journey/18.jpg",
  "journey/19.jpg",
  "journey/20.jpg",
  "journey/21.jpg",
  "journey/22.jpg",
  "journey/23.jpg",
  "journey/24.jpg",
  "journey/25.jpg",
  "journey/26.jpg",
  "journey/27.jpg",
  "logo/logo-white.png",
  "moment/1.jpg",
  "moment/2.jpg",
  "moment/3.jpg",
  "missions/1.png",
  "missions/2.png",
  "missions/3.png",
  "missions/4.jpg",
  "missions/5.jpg",
  "missions/6.jpg",
  "place/3rd-floor.png",
  "place/4th-floor.png",
  "place/dwelling-place.png",
  "place/lobby.png",
  "place/peniel.jpg",
  "place/sara-building.png",
  "pstr-prchr/1.png",
  "pstr-prchr/2.png",
  "pstr-prchr/3.png",
  "pstr-prchr/4.png",
  "pstr-prchr/5.png",
  "pstr-prchr/6.png",
  "wrap/1.jpg",
  "wrap/2.jpg",
  "wrap/3.jpg",
  "wrap/4.jpg",
  "wrap/5.jpg",
  "wrap/6.jpg",
  "wrap/7.jpg",
  "wrap/8.jpg",
  "wrap/9.jpg",
  "wrap/10.jpg",
  "wrap/11.jpg",
  "wrap/12.jpg",
  "wrap/13.jpg",
  "wrap/14.jpg",
  "wrap/15.jpg",
  "wrap/16.jpg",
  "wrap/17.jpg",
  "wrap/18.jpg",
  "wrap/19.jpg",
  "wrap/20.jpg",
  "wrap/21.jpg",
  "wrap/22.jpg",
  "wrap/23.jpg",
  "wrap/24.jpg",
  "wrap/25.jpg",
  "wrap/26.jpg",
  "wrap/27.jpg",
  "wrap/28.jpg",
  "wrap/29.jpg",
  "wrap/30.jpg",
  "wrap/31.jpg",
  "wrap/32.jpg",
  "wrap/33.jpg",
  "wrap/34.jpg",
  "wrap/35.jpg",
  "wrap/36.jpg",
  "wrap/37.jpg",
  "wrap/38.jpg",
  "wrap/39.jpg",
  "wrap/40.jpg",
  "wrap/41.jpg",
  "wrap/42.jpg",
  "wrap/43.jpg",
  "wrap/44.jpg",
  "wrap/45.jpg",
];

// Turn on as soon as the page and fonts are saved (small and quick),
// so the site opens offline even before every photo is saved.
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// The page asks for this on every visit: save any photos not saved yet,
// so an interrupted download continues next time.
self.addEventListener("message", e => {
  if (e.data !== "warm") return;
  e.waitUntil(caches.open(VERSION).then(async c => {
    for (const u of MEDIA) {
      if (await c.match(u)) continue;
      try { await c.add(u); } catch (_) {}
    }
  }));
});

self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  if (r.mode === "navigate") {
    // Page: try the internet first for the newest version, else the saved copy.
    e.respondWith(fetch(r).then(res => {
      const copy = res.clone();
      caches.open(VERSION).then(c => c.put("./", copy));
      return res;
    }).catch(() => caches.match("./")));
    return;
  }
  // Photos and fonts: use the saved copy, else download and save it.
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(m => m || fetch(r).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(r, copy)); }
    return res;
  })));
});
