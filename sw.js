// 1.057 (Pickleが修正): 進撃EXTRAに多層防衛土壁＆巨人の壁破壊突破・歯応え強化（HP×1.6/ATK×1.3/初期cd短縮）・進撃スキン9人の技名を立体機動装置へ統一＋技説明の元技名抑止・ゲスト各STAGE2体化・STAGE2〜4専用スプラッシュ3枚
const CACHE = 'terra-tactics-ex-1.057.638421';
const BUILD_NO = 1057;
// legacy update-check token for clients up to v828: terra-tactics-ex-v883120
const ASSET_CACHE = 'terra-assets-v1';
const ASSETS = [
  './manifest.json',
  './icon-192-v2.png',
  './icon-512-v2.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(ASSETS);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE && k !== ASSET_CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.pathname.split('/').pop() === 'sw.js') return; // always network
  if (url.pathname.split('/').pop() === 'homepage.html') return; // official site: never SW-cached, always network
  if (url.pathname.split('/').pop() === 'commands.html') return; // dev commands reference: never SW-cached, always network
  if (url.pathname.split('/').pop() === 'gallery.html') return; // 1.050 (Pickleが修正): gallery: never SW-cached, always network
  if (url.pathname.includes('/original_art/')) return; if (url.pathname.includes('/assets/')) {
    event.respondWith((async () => {
      const cache = await caches.open(ASSET_CACHE);
      const hit = await cache.match(event.request);
      if (hit) return hit;
      const res = await fetch(event.request);
      if (res && res.ok) cache.put(event.request, res.clone());
      return res;
    })());
    return;
  }
  // 1.019 (Pickleが修正): /data/ は絶対に index.html へフォールバックしない（更新瞬間の JSON.parse 失敗＝生キー表示の恒久対策）
  //   ・.json はクエリ完全一致のキャッシュだけを使い、res.ok かつ Content-Type が JSON のときだけキャッシュする
  //   ・取得失敗時は Response.error()（HTML を JSON として返さない）
  if (url.pathname.includes('/data/')) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      if (url.pathname.endsWith('.json')) {
        const hit = await cache.match(event.request);
        if (hit) {
          const ct = ((hit.headers && hit.headers.get('content-type')) || '').toLowerCase();
          if (hit.ok && ct.indexOf('json') >= 0) return hit;
          try { await cache.delete(event.request); } catch (e) {}
        }
        try {
          const res = await fetch(event.request);
          const ct = ((res.headers && res.headers.get('content-type')) || '').toLowerCase();
          if (res && res.ok && ct.indexOf('json') >= 0) cache.put(event.request, res.clone());
          return res;
        } catch (e) {
          return Response.error();
        }
      }
      try {
        const hit = await cache.match(event.request, { ignoreSearch: true });
        if (hit) return hit;
        const res = await fetch(event.request);
        if (res && res.ok) cache.put(event.request, res.clone());
        return res;
      } catch (e) {
        return Response.error();
      }
    })());
    return;
  }
  event.respondWith((async () => {
    const hit = await caches.match(event.request, { ignoreSearch: true });
    if (hit) return hit;
    try {
      const res = await fetch(event.request);
      const cache = await caches.open(CACHE);
      if (res && res.ok) cache.put(event.request, res.clone());
      return res;
    } catch (e) {
      const idx = await caches.match('./index.html', { ignoreSearch: true });
      return idx || Response.error();
    }
  })());
});
