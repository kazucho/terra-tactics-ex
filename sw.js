// 1.094 (Pickleが修正): 残りf*24人（f1〜f10・f12〜f25）のミニストーリーを1.091〜1.093の共通仕組み（DISC_MIN_STORY＋DISC_BATTLE_PLAN＋allyGuestSpawn）で一括追加（各3話＝72話・全101人303話→現役全125人375話コンプリート・封印 n9/n13 除外）。新規72話の内訳は 盗賊団9／魔獣11／防衛11／ギミック12／立ち会い(rival)9／影20。3話構成は24人すべてユニーク。立ち会いはリエル↔フェンリル、ミミル→カイト、ホーク→ヒルダ隊長、水着バルガス↔水着プリム、水着ミコト→水着セラ、レイア↔ミカ、ファラ→ガルフ、プレラーティ→カリオストロの9話（相手本人の実名・ジョブ・武器・属性・技）。共闘ゲストは DISC_BATTLE_PLAN の allyIds（26話）を既存 allyGuestSpawn で一時参戦（リエル↔フェンリル、水着組、オートスコアラー組、ホーク＋鉄狼、タナカ＋プレラーティ、ミミル＋カイト 等）。盤面は既存236話＋新規52話＝288話すべてシグネチャ（mode,地形,敵座標）ユニーク、防衛 s3flag は新規11座標すべて別。既存101人303話・既存236プラン・通常修練（episode 0）・スキン表示・セーブ形式は不変。node --check 未実施（Node.js 未導入・Python quickjs で構文＋全375話生成検証済み）。
const CACHE = 'terra-tactics-ex-1.094.883533';
const BUILD_NO = 1094;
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
