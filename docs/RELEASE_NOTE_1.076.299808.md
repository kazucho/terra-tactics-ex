# 1.076.299808（2027-01-01、Pickleが修正）

- ベース: `main` の `722194aab6a3ca5d58b836d9f1488bc2688e3789`（`1.075.485306`）。着手時・push直前とも main HEAD 一致。
- 版メタデータ: `GAME_VERSION = '1.076.299808'`、`BUILD_NO = 1076`、`_I18N_VERSION = '1.076.299808'`、`data/novel_jp.json?v=1.076.299808`、sw.js `CACHE = 'terra-tactics-ex-1.076.299808'`・`BUILD_NO = 1076`（差分は1〜3行目のみ）。
- 検証環境: Node.js 未導入のため **`node --check` は未実施**。Python `quickjs` による構文チェック＋実関数テストで検証。
- 変更ファイル: `index.html`・`sw.js`・`docs/RELEASE_NOTES.md`・`docs/RELEASE_NOTE_1.076.299808.md`＋新規画像9枚（`assets/*.webp`）。`data/str_jp.json`・`data/novel_jp.json`・`gallery.html`・`commands.html`・`manifest.json` は不変。

## 変更点1: 通常EXTRA専用スプラッシュ8枚（縦長 756×1344・9:16）を `STAGE_BG_ART` に追加

スマホ全画面 `object-cover` で左右が切れないよう、縦長 9:16（756×1344）RGB WebP（quality 82・中央クロップ/リサイズなし＝元画像がそのまま 756×1344）で `assets/{md5[:16]}.webp` として保存し、`STAGE_BG_ART` の `stagebg_summer1` 直後に8行追加した。既存の `stagebg_summer1`・`stagebg_knights1/2`・`stagebg_hero1`・`stagebg_assoc1` は一切変更していない（コラボ系 `intro_extra2_*` 7件は不変、`wave_extra2_*` は下記の変更点3の `wave_extra2_shingeki_w3` 1件のみ差し替え）。

| キー | 元ファイル | 配置先 | 属性 |
|---|---|---|---|
| `stagebg_summer2` | `stagebg_summer2.png` | `assets/38d0570e2912b438.webp` | 756×1344 RGB WebP / 183938 B |
| `stagebg_knights3` | `stagebg_knights3.png` | `assets/fd754f8c111b5c5d.webp` | 756×1344 RGB WebP / 280206 B |
| `stagebg_hero2` | `stagebg_hero2.png` | `assets/605623e9de262cb7.webp` | 756×1344 RGB WebP / 232462 B |
| `stagebg_hero3` | `stagebg_hero3.png` | `assets/452779d258ace37f.webp` | 756×1344 RGB WebP / 235780 B |
| `stagebg_desert` | `stagebg_desert.png` | `assets/3fe38c30645adf36.webp` | 756×1344 RGB WebP / 206954 B |
| `stagebg_assoc2` | `stagebg_assoc2.png` | `assets/9aaedba4df3c4c99.webp` | 756×1344 RGB WebP / 300568 B |
| `stagebg_assoc3` | `stagebg_assoc3.png` | `assets/5e32b71007928f1d.webp` | 756×1344 RGB WebP / 241860 B |
| `stagebg_vsring` | `stagebg_vsring.png` | `assets/ec404cf55baefbe2.webp` | 756×1344 RGB WebP / 244568 B |

## 変更点2: `waveSplashArtFor(idx)` の `idx === 0` 制限を解除（通常EXTRA全WAVEで専用背景優先）

- 変更前: `idx === 0` だけ `extraIntroArtFor(...)`（＝ステージ背景）を返し、WAVE2以降は `extra2WaveSplashArt(idx) || STAGE_ART[...]` に落ちていた（通常EXTRAのWAVE2以降は共通プール `STAGE_ART` 表示）。
- 変更後: 冒頭の `idx === 0` 分岐は従来どおり残し、その後に
  - `if (state.extra.extra2Pack) return extra2WaveSplashArt(idx) || STAGE_ART[...]` … コラボ系7作品（sympho / konosuba / fairytail / tensura / trigun / madomagi / shingeki）は従来どおり（WAVE1=`intro_extra2_<pack>`、WAVE2以降=`wave_extra2_<pack>_w<n>` 優先）。
  - 通常EXTRA（`!state.extra.extra2Pack`）は `state.extra.waves[idx].bg` の `STAGE_BG_ART[_wBg]` を優先し、無ければ `extra2WaveSplashArt(idx) || STAGE_ART[...]` へ落とす。
- `state.extra.waves[idx].bg` のコピー確認: 通常EXTRAは `buildExtraRun()` の `st.waves.forEach` が各WAVEへ `bg: st.bg || null` をコピー済み。ただし **VS BATTLE（`vsRandom`）分岐だけが `bg` をコピーしていなかった**ため、同分岐の `gen.waves.map` にも `bg: st0.bg || null` を最小限で追加した（VS のスプラッシュが `stagebg_vsring` になる）。VS は `waves` 1本（`generateVsStage` の `[6]`）なので WAVE1 の `extraIntroArtFor(null, 'stagebg_vsring')` 経由で新背景が返る。
- 期待値: サマー S1=`stagebg_summer1`（既存）／S2〜S4=`stagebg_summer2`（新）、七旗 S1=`knights1`／S2=`knights2`／S3・S4=`knights3`（新）、千年の旅路 S1=`hero1`／S2=`hero2`（新）／S3=`hero3`（新）／S4=`desert`（新）、大陸魔法試験 S1=`assoc1`／S2=`assoc2`（新）／S3・S4=`assoc3`（新）、七つの大罪 S1=`knights2`／S2・S3=`knights3`（新）、VS=`vsring`（新）。

## 変更点3: 進撃コラボ STAGE3「鎧の巨人」スプラッシュ差し替え

- `STAGE_BG_ART.wave_extra2_shingeki_w3` の参照先を旧 `assets/bc3a5bb16758c9ff.webp`（角の生えた暗黒騎士ゴーレム）から新 `assets/1c6a5ebf4a22898a.webp`（本物の鎧の巨人・756×1344 RGB WebP・quality 82・元 `downloads/armored_splash_fix/stage3_armored_fixed.png`）へ差し替え。旧ファイルは温存。
- 進撃の他スプラッシュ（`intro_extra2_shingeki`・`wave_extra2_shingeki_w2`・`w4`）は不変。

## 検証結果

- QuickJS 構文: `index.html` インライン2本・`sw.js`・`gallery.html` すべて OK（**`node --check` は未実施**・Node.js 未導入のため）。
- 新規 WebP 9枚（8枚＋鎧の巨人）を Python で再デコード: すべて 756×1344 RGB WebP・ファイル名 = md5[:16] 一致。
- QuickJS 実関数テスト: 通常EXTRA 全5カテゴリ＋VS BATTLE の全ステージ・全WAVE で `buildExtraRun()` の実データから `waveSplashArtFor(idx)` を呼び、期待する専用 `stagebg_*` パスを返すことを確認。コラボ7作品（extra2Pack）は全WAVEで base 1.075 と完全一致、`shingeki` の W3 のみ新画像パスに差し替わっていることを確認。
- `<div>` 開閉 426/426（ベース一致）、不変ファイル（`data/str_jp.json`・`data/novel_jp.json`・`gallery.html`・`commands.html`・`manifest.json`）は base と完全一致。
- GitHub Pages ライブ: 更新ファイル・新規画像9枚・無傷URLの HTTP 200 & sha256 一致を確認（本文の結果欄参照）。
