# 1.048.200076（2026-12-31、Pickleが修正）

- ベース: `main` の公開済み `1.047.614283`（コミット `58111dfca25ff96d117d0319f3a89e22e073a637`、2026-12-31「1.047.614283: リュカ（n9）・ゲンマ（n13）を完全引退…（Pickleが修正）」）の上に積んだ版。先行コミットなし・競合なし（non-force push 直前に `main` HEAD を再確認）。
- 版メタデータ: `GAME_VERSION = '1.048.200076'`、`BUILD_NO = 1048`、`_I18N_VERSION = '1.048.200076'`、`data/novel_jp.json?v=1.048.200076`、sw.js `CACHE = 'terra-tactics-ex-1.048.200076'`・`BUILD_NO = 1048`。
- ユーザー確認済みの最小1点修正。

## 変更点

### 1. エルン（f37）の通常ドット顔アイコンを差し替え
- `index.html` の `DOT_ART['f37'].icon` を `'assets/9eb0ea7f84153f58.webp'`（140x140 RGB・クリーム背景の通常絵ポートレート）から、リポジトリに既に存在する本物の通常ドット顔アイコン **`'assets/74b922b184a89bd7.webp'`**（140x140 RGBA・透過）へ差し替え。
- 他は不変: `PRESET_ART.elnswordsman`・`DOT_ART['f37'].full` / `awFull` / `awIcon`・`RETIRED_IDS = ['n9', 'n13']`・`commands.html`・`gallery.html`・`original_art/manifest.json`・`data/` は main と完全一致。

### 2. バージョン同期
- `index.html`: 版表記5行（I18N コメント・`_I18N_VERSION`・`GAME_VERSION`・`BUILD_NO`・`data/novel_jp.json?v=`）＋`DOT_ART['f37'].icon` 1箇所のみ。
- `sw.js`: 先頭に「1.048 (Pickleが修正)」コメント1行、`CACHE` / `BUILD_NO` を更新。キャッシュ処理本体は main と完全一致。
- `data/novel_jp.json` は `?v=` のみ同期（ファイル本体は不変）。

## 検証（push 前）

- QuickJS 構文チェック: `index.html` インライン `<script>` 2本＋`sw.js` エラー0（環境に Node.js 不在のため **`node --check` は未実施・QuickJS で検証済み**）。
- QuickJS 実データ評価: `DOT_ART['f37']` = `{full:'assets/4cf67892b673d132.webp', icon:'assets/74b922b184a89bd7.webp', awFull:'assets/a4e160dd1d5d44d9.webp', awIcon:'assets/e32fbd9e676de04c.webp'}`。
- 差分最小確認: `index.html` は行数不変（28,928行）、差分行は 5475・5478・5608・5617・13771（版表記5行）＋26350（`DOT_ART['f37'].icon` の1置換のみ）。
- `sw.js` は先頭コメント1行＋`CACHE` / `BUILD_NO` のみ差分、ガード（`/original_art/`・`commands.html`・`/data/`・`homepage.html`）維持。
- `<div>` 開閉バランス 423/423（main と不変）。`closeSettings` の「閉じる」無傷。
- アイコン実画像: `assets/74b922b184a89bd7.webp` は 140×140 RGBA（透過・目視確認済み）、10,576 B、sha256 `a3c6e9725dfd84bbf98d8948e7f5a8301a93c1618cc830f3d00ddf505d24fe30`（main の既存 blob `fe46d0fe…` と一致・無変更）。

## 変更ファイル

- `index.html`
- `sw.js`
- `docs/RELEASE_NOTES.md`
- `docs/RELEASE_NOTE_1.048.200076.md`（新規）
