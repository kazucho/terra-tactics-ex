// 1.087 (Pickleが修正): Ch31 W4「崩れを守る古竜」激アツ改修。① 古竜HPを9999に固定（forcedDefeatのままなのでCh31倍率は掛からず9999維持）。② 全滅→敗北画面になりかけた一瞬の溜め（赤警告フラッシュ＋盤面シェイク＋地鳴り、暗転の帯・「――暗転。」等の無言ト書きは撤去）→ 救出の一閃。通常ルート: ペルシヴァル(n2)の縦2列槍(slash・紫電の青)＋十字(クロス)の白閃光→9999ダメージポップ＋両断(HP0・消滅)、エルン(f37)が呼びに行きジークフリート(n20)＋ルアナ(n21)が駆けつける。n20/n2/n21の誰かが自軍にいる場合は代替ルート: エルンが連れてきたムサシ(p8・横一文字)とコジロウ(p17・縦一閃)の十字クロス閃光→9999両断、回復はエルンの一声。③ セリフ刷新: W4冒頭の負けフラグ全開セリフ(s9800〜s9803・s9805・s9806)を正面から挑む熱いセリフへ、defeatEventsのs9807・s9810(ジェイブの伝言)・s9811(ルアナ同行)を刷新し、最後はジークフリート「俺たちも行くぞ」(新規s10409)。新規s10410〜s10419。未使用の旧台本キーs9815〜s9833(暗転・回廊散歩の旧稿)を削除。小説Ch31 W4も同期。node --check 未実施（Node.js 未導入・Python quickjs で構文＋実関数テスト済み）。
const CACHE = 'terra-tactics-ex-1.087.088619';
const BUILD_NO = 1087;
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
