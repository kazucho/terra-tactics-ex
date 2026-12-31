# 1.060.184025（2026-12-31、Pickleが修正）

- ベース: `main` の `c4a48c7682646ddaf0d2585d7bef05c3366a0f08`（Muse「モブ巨人透過立ち絵とカットイン6点を追加」、`1.059.305218` 公開コミット `7ebfb675` の直上）。先行コミットなし・競合なし。
- 版メタデータ: `GAME_VERSION = '1.060.184025'`、`BUILD_NO = 1060`、`_I18N_VERSION = '1.060.184025'`、`data/novel_jp.json?v=1.060.184025`、sw.js `CACHE = 'terra-tactics-ex-1.060.184025'`・`BUILD_NO = 1060`（差分は1〜3行目のみ）。
- セーブデータ形式・ゲームロジック・台詞・i18n 辞書の変更なし。

## 変更点

### 1. モブ巨人3体の立ち絵を Muse版透過立ち絵3枚へ差し替え（`PRESET_ART` の `full` のみ）
- `en_titan_lanky.full` → `assets/ca65ad786c533e3d.webp`（470×1437 RGBA）
- `en_titan_bulky.full` → `assets/5fceec72338eca69.webp`（628×1188 RGBA）
- `en_titan_crawler.full` → `assets/04798d3a0796bc02.webp`（977×572 RGBA）
- Muse が追加したカットイン3枚（`assets/0971e2dd8f7b8efd.webp`／`assets/68cc46c042a6cd1c.webp`／`assets/ac7b22a57287178a.webp`）は**不使用**（`index.html` に組み込まず、リポジトリ内にそのまま温存）。

### 2. 新アイコン3枚（Muse版立ち絵の頭〜肩から生成・140×140 RGBA WebP）
- 細身の巨人 `en_titan_lanky.icon` → `assets/1e146c88a83db70c.webp`（元絵 ca65ad786c533e3d の (10,10)-(300,300) を切り出し）
- 太腹の巨人 `en_titan_bulky.icon` → `assets/104eb255d8cccadc.webp`（元絵 5fceec72338eca69 の (40,10)-(370,340)）
- 四つん這いの巨人 `en_titan_crawler.icon` → `assets/cdd3c524b3ca05e9.webp`（元絵 04798d3a0796bc02 の (15,85)-(355,425)）
- 透過は 0/255 の二値なので、乗算済みアルファで Lanczos 縮小してから色を戻し、切り抜き縁の色にじみを防止。
- 黒背景 `#121622` 上の確認シート: `downloads/1060_muse_titans_icons_preview.png`（push 前に目視確認済み）。

### 3. 原画展 gallery.html の魔導三姉妹 名前統一
- `炎のシスター`（`assets/cd2a5194472473d9.webp`）→ `魔導三姉妹・長女フレア`
- `氷のシスター`（`assets/9510cdc2c97d9339.webp`）→ `魔導三姉妹・次女フロスト`
- `魔導三姉妹・三女ボルト`（`assets/65c1528468b7efef.webp`）はそのまま維持。
- タグ・件数（全281点・敵キャラ78点）・`sw.js` の `gallery.html` キャッシュ除外は不変。

### 検証
- QuickJS により `index.html` インライン script 2本・`sw.js`・`gallery.html` の構文エラー0、`<div>` 開閉 426/426（ベース完全一致）。
- 敵図鑑 97件・味方除外・backfill・1.057 進撃多層土壁などがベースと同一であることを確認。
- **Node.js 未導入のため `node --check` は未実施。**
