// 1.103 (Pickleが修正): f3 ガルフ「大地砕き」の放浪者挙動を、図鑑・編成のスキル範囲（SKILL_PATTERNS.earth_crash.getCells＝自分中心・斜め含む周囲8マス）に完全一致。旧実装の「最寄りの敵中心・十字1マス」を廃止し、ガルフ自身の周囲8マスの生存敵全員へ同時ヒット（Promise.all）、発火条件も周囲8マスに敵が1体以上。node --check 未実施（Node.js未導入・Python quickjs 検証済み）
// 1.102 (Pickleが修正): f20〜f25（レイア/ファラ/ミカ/ガリィ/カリオストロ/プレラーティ）の放浪者挙動を説明文・SKILL_PATTERNSどおりの本物の範囲（十字3マス・十字1マス・周囲8マス）へ統一し、ガリィは50%凍結（freezeChance 0.5）追加、範囲攻撃の同時ヒット化（Promise.all: f3/f10/f11/f13/f20〜f25）、ファラ0.29×4・ミカ0.41×3の表示倍率同期、f25 1.3→1.6。node --check 未実施（Node.js未導入・Python quickjs 検証済み）
// 1.101 (Pickleが修正): dev モード時だけ Commands リンク（#commands-link）を再表示／-dis（修練クリア・進化の解除）／unc（未取得＋育成・物語記録リセット）／commands.html 同期。node --check 未実施（Node.js未導入・Python quickjs 検証済み）
// 1.100 (Pickleが修正): リエル(f1)幻獣召喚の攻撃力倍率を ×2 → ×4.0 に引き上げ（atk85: 通常4種 510＝ホーク f8 期待値508基準、光幻獣 680）。対象は freeUnitsAct の f1 分岐の power のみ・他は不変。node --check 未実施（Node.js未導入・Python quickjs 検証済み）
const CACHE = 'terra-tactics-ex-1.103.508241';
const BUILD_NO = 1103;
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
