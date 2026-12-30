# 1.037.419283（2026-12-30、Pickleが修正）

- ※この版は公開済みです（木村さんの承認を得て公開しました。2026-12-30 21:55「原画展の原画191点を公開してください」＋4分割zip part1〜4 受領）。
- ベース: `main` の最新コミット `5c0847b38bb2d1b09cca81b955a65ecad05c2984` の上に積んだ追加版。1.035（進化バルガス）・1.036（エルン入手追加・原画展 `gallery.html`）に加え、作業中に先行した `0bfe69cb`（docs: 原画整理・原画台帳を追加）・`5c0847b3`（Rename LEDGER.md to ORIGINAL_ART_LEDGER.md）の `docs/NOVEL_ILLUSTRATION_ORIGINAL_ART_SORTING.md`・`docs/ORIGINAL_ART_LEDGER.md` も消さずにそのまま保持している。
- 版メタデータ: `GAME_VERSION = '1.037.419283'`、`BUILD_NO = 1037`、`_I18N_VERSION = '1.037.419283'`。

## 変更点（原画191点 `original_art/` 公開＋`manifest.json` 生成＋原画展ギャラリー全191点対応）

`/workspace/original_art_staging/original_art/` に展開済みだった原画 **191点（合計 133,818,150 B＝約127.62 MiB）** を、**ファイル名を一切変えず** リポジトリ直下の `original_art/` へ追加し、`original_art/manifest.json` を自動生成して公開した。`gallery.html` は最新 `main` 版（1.036 で追加）をそのまま使う。

### 1. `original_art/` 新規191点

- 全ファイル `original_<id>_<name>.webp` 形式の WebP（`RIFF....WEBP` ヘッダ確認済み・0バイトなし・重複0）。
- 合計 **133,818,150 B（約127.62 MiB）**、最小 448,600 B（`original_esper_thunder_konosuba_skin.webp`）、最大 1,219,802 B（`original_n3_darkknight.webp`）。GitHub の1ファイル100MB上限に該当するファイルは0件。
- 内訳:

| 系統 | 件数 | 例 |
|---|---:|---|
| `original_f*`（仲間 f1〜f36・水着／コスプレ差分含む） | 52 | `original_f11_valhart.webp` |
| `original_p*`（p1 バルガスほか） | 41 | `original_p1_knight.webp` |
| `original_k*`（k1〜k25） | 26 | `original_k12_frieren.webp` |
| `original_n*`（n1〜n32） | 55 | `original_n3_darkknight.webp` |
| `original_s*`（s1〜s4） | 8 | `original_s1_rookie_warrior.webp` |
| `original_x*`（x1〜x8） | 8 | `original_x1_sinwrath.webp` |
| `original_esper_*` | 1 | `original_esper_thunder_konosuba_skin.webp` |
| **合計** | **191** | |

- 191点の `名前\0sha256` 連結による一覧ハッシュ（sha256）: `ecd170ac53c3a2a6ab8372f25b9ed8faa171f747f8d15ba5e845e4a09496596b`

### 2. `original_art/manifest.json`（新規・6,379 B）

- `original_art/` のファイル名のみを ASCII 昇順に並べた **191件の JSON 配列**。sha256 `389bc3110036b290ea2c5498b3eaa1e482ba2e0337bc3a0bb0ac0e416df65859`。
- 先頭: `"original_esper_thunder_konosuba_skin.webp"`（`e` は `f` より前）／末尾: `"original_x8_elizabeth.webp"`。
- `gallery.html`（`main` の最新版・1,722 B）は `fetch("original_art/manifest.json")` でこの配列を読み、`add("original_art/" + n, n)` で全点 `<figure>`／`<img>` を描画する構造。manifest 取得成功時は `original_art/` 全191点を表示し、取得失敗時のみエルン9点（`assets/`）にフォールバックする。

### 3. `gallery.html`・`homepage.html` は `main` 版を維持

- staging に同梱されていた `gallery.html`（24,124 B・`original_art/` 直接参照型の別版）と `homepage.html`（31,068 B・独自版）は、現在の `main` 版（`gallery.html` 1,722 B・`homepage.html` 30,885 B）より古い独自版のため採用せず、**`main` 側をそのまま維持**した（1.036 の原画展導線・ホームページの「🎨 原画展（Original Art Gallery）」リンクを壊さない）。

### 4. バージョン追随（`index.html`・`sw.js`）

- `index.html`: `GAME_VERSION`・`_I18N_VERSION`・`BUILD_NO` を `1.037.419283` / `1037` へ更新。あわせて版に同期する `?v=` 表記2箇所（`_I18N_VERSION` 直上のコメント、`data/novel_jp.json?v=1.037.419283`）も更新（1.035・1.036 と同じ慣行）。**それ以外のコード・台詞・データは一切変更なし**（1.036 との差分はバージョン表記の5行のみ）。
- `sw.js`: `CACHE = 'terra-tactics-ex-1.037.419283'` と `BUILD_NO = 1037` の **2行のみ** 更新。`commands.html` 除外行・`/data/` ガード（`Response.error()` 4箇所）は維持。`original_art/` 用の新しいキャッシュ処理は追加していない。
- `data/str_jp.json`・`data/novel_jp.json`・`assets/`・`commands.html` は 1.036 とバイト一致（不変更）。先行コミットで追加された `docs/ORIGINAL_ART_LEDGER.md`・`docs/NOVEL_ILLUSTRATION_ORIGINAL_ART_SORTING.md` もそのまま保持（不変更）。

### 5. 更新ファイル一覧（サイズ・sha256）

| ファイル | サイズ | sha256 | 変更 |
|---|---:|---|---|
| `original_art/*.webp`（191点） | 133,818,150 B | 一覧ハッシュ `ecd170ac…596b` | 新規 |
| `original_art/manifest.json` | 6,379 B | `389bc3110036b290ea2c5498b3eaa1e482ba2e0337bc3a0bb0ac0e416df65859` | 新規 |
| `index.html` | 3,097,567 B | `3d7c03eafa3169b42a5a379c399e920884a76b62c9c82680ee3529fcd5c9609c` | 版表記5行 |
| `sw.js` | 3,591 B | `c641ca428368229139f8f3d2e237b6a1689040879f0c7ee8891ddd89c0fec8aa` | `CACHE`・`BUILD_NO` 2行 |
| `docs/RELEASE_NOTES.md` | 304,075 B → 約310 KB（+約6.2 KB） | （本文に自己ハッシュは含めない） | 1.037節を先頭（1.034節の直前）に追記 |
| `docs/RELEASE_NOTE_1.037.419283.md` | 新規 | 本ファイル | 新規 |

### 6. 検証

- staging 191点: 全件 WebP ヘッダ OK・0バイト0・ファイル名 `original_[a-z0-9_]+\.webp` のみ・重複0・改名なし。
- QuickJS 構文チェック: `index.html` インライン `<script>` 2本＋`sw.js` **エラー0**（環境に Node.js がないため `node --check` は未実施）。
- `<div>` 開閉 **420/420**（1.036 と同一）。`sw.js` 差分は2行のみ、`commands.html` 除外・`/data/` ガード維持。
- ライブ確認（GitHub Pages）:
  - `https://kazucho.github.io/terra-tactics-ex/original_art/manifest.json` → **HTTP 200**・JSON 配列 **191件**。
  - `https://kazucho.github.io/terra-tactics-ex/original_art/<name>` → **全191点 HTTP 200（200 OK 191 / NG 0）**。
  - `gallery.html`・`index.html`・`sw.js`・`docs/RELEASE_NOTES.md`・`docs/RELEASE_NOTE_1.037.419283.md` → HTTP 200 かつアップロード内容と sha256 一致。
  - `gallery.html` をブラウザで開き、`manifest.json` 191件から **191 `<figure>`／`<img>`** が描画されることを確認。
