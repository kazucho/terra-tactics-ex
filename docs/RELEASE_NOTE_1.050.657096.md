# 1.050.657096（2026-12-31、Pickleが修正）

- ベース: `main` の公開済み `1.049.626978`（コミット `f0439df30c062260e5252f4c6bc9cfe87b8224f5`、2026-12-31「1.049.626978: エルン（f37）の肩書き・技名・ジョブ説明・図鑑背景文を改編…（Pickleが修正）」）の上に積んだ版。先行コミットなし・競合なし（non-force push 直前に `main` HEAD を再確認）。
- 版メタデータ: `GAME_VERSION = '1.050.657096'`、`BUILD_NO = 1050`、`_I18N_VERSION = '1.050.657096'`、`data/novel_jp.json?v=1.050.657096`、sw.js `CACHE = 'terra-tactics-ex-1.050.657096'`・`BUILD_NO = 1050`。

## 変更点

### 1. 修練背景（`DISCIPLINE_STORY.f37`・`data/str_jp.json` の `s5600〜s5603`）を剣士エルンに統一
- `s5600`（修練背景）: `'鉄狼傭兵団の元青年兵。点呼の返事だけは欠かさない誠実な男で、名を失った向こう側で竜騎士と出会い、槍技を学んで帰還した。'` → **`'鉄狼傭兵団の若き剣士。名簿の墨が薄れても仲間の名を忘れず、ただ生きて戻るために剣を振るい続けた。'`**
- `s5601`（別名）: `'帰還の竜槍'` → **`'鉄狼の帰還剣'`**
- `s5602`（由来）: `'向こう側で竜騎士から教わった槍技と、桂馬跳びの軌道。点呼の返事を届けるため、仲間の待つ場所へ帰り着いた。'` → **`'仲間を想い、折れずに踏みとどまり続ける不屈の剣。どれほど深い傷を負っても、必ずもう一度立ち上がる。'`**
- `s5603`（記録セリフ）: `'……はい。点呼の返事は、欠かしません'` → **`'……もう誰も、名簿から欠けさせはしない'`**（文末「。」なしルール厳守）
- `s5600〜s5603` は `index.html` の `DISCIPLINE_STORY.f37`（`bg`/`aka`/`flavor`/`record`）からのみ参照（出現各1回・`n9`/`f37` 以外の参照なし・他キーとの衝突なし）。

### 2. `sw.js`: `gallery.html` を SW キャッシュ優先から常時ネットワークへ（1行追加）
- 原因: ライブ `sw.js` の31〜32行目には `homepage.html` と `commands.html` の除外があるものの `gallery.html` が抜けていたため、`gallery.html` が Service Worker のキャッシュに吸い込まれ（末尾の `caches.match(event.request, { ignoreSearch: true })` にヒット）、`gallery.html?v=` を付けても古い191件版（リュカ/ゲンマ入り）が表示され続けていた。
- 対応（最小修正・1行）: `commands.html` の直後に `if (url.pathname.split('/').pop() === 'gallery.html') return; // 1.050 (Pickleが修正): gallery: never SW-cached, always network` を追加し、ネットワーク優先除外（SW を介さず常にネットワークから取得）とした。`homepage.html` のリンク（`gallery.html`、`?v=` なし）は無変更。
- ライブの `gallery.html` は既に 189 件で、`n9`（リュカ）・`n13`（ゲンマ）は 0 件、`original_art/manifest.json`（189 件）との欠落 0 件（無変更・確認のみ）。

### 3. バージョン同期
- `index.html`: 版表記4行（5475 コメント・`_I18N_VERSION`・`GAME_VERSION`・`data/novel_jp.json?v=`）＋`BUILD_NO = 1050`（5617）のみ差分。
- `sw.js`: 先頭コメント・`CACHE`・`BUILD_NO`＋`gallery.html` の除外1行。
- `data/str_jp.json`: `s5600〜s5603` の4値のみ差分。

### 4. 触っていないもの
- `index.html` の本文・`data/novel_jp.json`・`gallery.html`・`homepage.html`・`original_art/`・アセットは main と完全一致。
- 参考（未変更）: `data/str_jp.json` の `s0571`（`'帰還の竜槍・ドラゴンダイブ'`）・`s1516`（`'鉄狼傭兵団の元青年兵。…'`）は旧 n9 時代の未参照キー（`index.html` 内の参照 0 件）で、今回の対象外のため残置。

## 検証（push 前）

- QuickJS 構文チェック: `index.html` インライン `<script>` 2本＋`sw.js` エラー0（環境に Node.js 不在のため **`node --check` は未実施・QuickJS で検証済み**）。
- `data/str_jp.json`: JSON パース成功・キー数 10,121 不変・非文字列 0 件・差分は `s5600〜s5603` の4キーのみ・新値一致。
- `index.html` 行数不変（28,928行）・差分行は 5475・5478・5608・5617・13771 の5行（版表記）のみ。
- `<div>` 開閉バランス 423/423（main と一致）。`closeSettings` の「閉じる」無傷。
- `sw.js` 差分は先頭コメント・`CACHE`・`BUILD_NO`・`gallery.html` 除外行の追加のみ、既存ガード（`/original_art/`・`commands.html`・`/data/`・`homepage.html`・`/assets/`）維持。
- Pages `built` 後、ライブの更新 URL・無傷 URL の HTTP 200・sha256 一致を確認し、実ブラウザで `gallery.html` を開いて `n9`/`n13` が存在せず壊れ画像 0 件であることを確認。

## 変更ファイル

- `index.html`
- `sw.js`
- `data/str_jp.json`
- `docs/RELEASE_NOTES.md`
- `docs/RELEASE_NOTE_1.050.657096.md`（新規）
