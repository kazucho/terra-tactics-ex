// 1.093 (Pickleが修正): 伝説・コラボ組33人（k1〜k25＋x1〜x8）のミニストーリーを1.091/1.092の共通仕組み（DISC_MIN_STORY＋DISC_BATTLE_PLAN）で一括追加（各3話＝99話・全101人303話）。新規99話の内訳は 盗賊団16／魔獣13／防衛14／ギミック15／立ち会い(rival)18／影23。七つの大罪・フリーレン＆旧勇者一行・一級魔法使い・七旗の試練場の原作掛け合いと因縁の立ち会い（x1メリオダス↔x2バン、k12フリーレン↔k19アウラ、k1ルディ↔k7アイリーン、k4スパイク↔k5ジェイブ、k14シュタルク↔k18アイゼン、k20ユーベル↔k23ゲナウ、x3キング↔x4ディアンヌ）を含む。共闘ゲストは DISC_BATTLE_PLAN の allyIds（36話）を既存 allyGuestSpawn で一時参戦。盤面は地形モチーフ×初期配置×敵編成をキャラの属性・武器・題材に紐づけ、新規76話すべて盤面シグネチャがユニーク（既存160話とも重複なし）。修練一覧（renderDisciplineList）はスキン適用中でも元キャラのアイコン・名前・称号で表示する（baseIconOf／baseCharNameOf／baseCharTitleOf、通常バトル・図鑑のスキン表示は不変）。既存68人204話・既存160プラン・通常修練（episode 0）は不変。node --check 未実施（Node.js 未導入・Python quickjs で構文＋全303話生成検証済み）。
const CACHE = 'terra-tactics-ex-1.093.517284';
const BUILD_NO = 1093;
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
