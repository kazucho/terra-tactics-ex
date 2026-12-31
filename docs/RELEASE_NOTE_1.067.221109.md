# 1.067.221109（2026-12-31、Pickleが修正）

- ベース: `main` の `6d85511747083eda379c27e82959424d40a670e9`（`1.066.213206`）。先行コミットなし・競合なし。
- 版メタデータ: `GAME_VERSION = '1.067.221109'`、`BUILD_NO = 1067`、`_I18N_VERSION = '1.067.221109'`、`data/novel_jp.json?v=1.067.221109`、sw.js `CACHE = 'terra-tactics-ex-1.067.221109'`・`BUILD_NO = 1067`（差分は1〜3行目のみ）。
- 検証環境: Node.js 未導入のため **`node --check` は未実施**。Python `quickjs` による構文チェック＋実関数テストで検証（すべて OK）。
- ゲームバランス・セーブ形式・データは不変（`SHINGEKI_SKIN.s3` の絵の参照2箇所と版メタのみ）。`data/str_jp.json`・`data/novel_jp.json`・`gallery.html`・`manifest.json` は変更なし。

## 1. 進撃「アルミン」（`SHINGEKI_SKIN.s3`）の覚醒絵を暫定で通常絵へ

- `index.html` の `SHINGEKI_SKIN.s3`（アルミン）の `art`:
  - 覚醒立ち絵 `awFull`: `assets/23649956b443d8d3.webp` → **`assets/75620775177bbd29.webp`**（通常立ち絵 `full` と同じ既存アセット）
  - 覚醒アイコン `awIcon`: `assets/2ad4fa6dccf5cd8c.webp` → **`assets/a5821bfbd35cfeb6.webp`**（通常アイコン `icon` と同じ既存アセット）
  - `full`・`icon`・`cutin`（`assets/bd9beb4def4edf2f.webp`）は不変。
- **暫定対応**: 新規イラストができたら `awFull` / `awIcon` の参照を旧アセットへ戻すだけで復元できる。旧覚醒アセット画像ファイル本体（`assets/23649956b443d8d3.webp`・`assets/2ad4fa6dccf5cd8c.webp`）は**削除せず温存**。
- **温存・不変**: ドット絵 `DOT_SKIN_ART.shingeki.s3`（4枚ともベースと完全一致）・原画展 `gallery.html`・`DOT_SKIN_ART` 全体・他の進撃キャラ8人（エレン・ミカサ・エルヴィン・リヴァイ・ジャン・サシャ・ハンジ・ライナー）の絵は一切触れていない。
- コード内に `// 1.067 (Pickleが修正): …暫定…` の注記コメントを `s3` の直前へ1行追加。
- 表示への影響: スキン「進撃の巨人」適用中のアルミンは覚醒前後で同じ立ち絵・同じアイコンになる（`fullSrcOf` / `iconSrcOf` → `artEntryOf` の `art.awFull` / `art.awIcon` が通常絵を指すため）。スキン未適用の素キャラ（`s3` ミリア）・他スキンには影響なし。

## 検証（QuickJS・実関数テスト）

- 構文: `index.html` インライン script 2本・`sw.js`・`gallery.html` script すべて構文エラー0（**`node --check` は未実施**）。
- `<div>` 開閉 426/426（ベース一致）。`index.html` 差分 -6行 / +7行（版メタ5行・`s3` 行の書き換え・コメント1行のみ）。
- QuickJS での実データ確認:
  - `SHINGEKI_SKIN.s3.art.awFull === SHINGEKI_SKIN.s3.art.full === 'assets/75620775177bbd29.webp'`。
  - `SHINGEKI_SKIN.s3.art.awIcon === SHINGEKI_SKIN.s3.art.icon === 'assets/a5821bfbd35cfeb6.webp'`。
  - `SHINGEKI_SKIN.s3.art.cutin === 'assets/bd9beb4def4edf2f.webp'`（不変）、他8キャラの `art` はベースと完全一致。
  - 表示解決（`artEntryOf` / `fullSrcOf` / `iconSrcOf` / `fullArtOf` / `iconArtOf`）: 進撃スキン適用・覚醒状態のアルミン → 立ち絵 `assets/75620775177bbd29.webp`・アイコン `assets/a5821bfbd35cfeb6.webp`（通常時と同一）。s1 エレン覚醒は従来どおり `assets/78b2350c8022a4f7.webp` / `assets/f6dcaa425e01e9df.webp`、スキン未適用の `s3` は `PRESET_ART` の覚醒絵経路のまま（回帰なし）。
  - `DOT_SKIN_ART` 全体（`shingeki.s3` のドット `awFull assets/e805f6db4f10e17d.webp`・`awIcon assets/36486a9fe38c0e35.webp` を含む）はベースと完全一致。
- ライブ確認: 更新4ファイル HTTP 200・sha256 一致、主要ファイル無傷（Pages `built` 後）。
