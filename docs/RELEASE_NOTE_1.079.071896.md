# 1.079.071896（2027-01-01、Pickleが修正）

- ベース: `main` の `36d1ee4cb85fc18e07badc3999e059c84896a48a`（`1.078.645844`）。着手時・push直前とも main HEAD 一致（non-force push）。
- 版メタデータ: `GAME_VERSION = '1.079.071896'`、`BUILD_NO = 1079`、`_I18N_VERSION = '1.079.071896'`、`data/novel_jp.json?v=1.079.071896`、sw.js `CACHE = 'terra-tactics-ex-1.079.071896'`・`BUILD_NO = 1079`（sw.js の差分は1〜3行目のみ）。
- 検証環境: Node.js 未導入のため **`node --check` は未実施**。Python `quickjs` による構文チェック＋実関数テストで検証。
- 変更ファイル: `index.html`・`sw.js`・`docs/RELEASE_NOTES.md`・`docs/RELEASE_NOTE_1.079.071896.md`。`data/str_jp.json`・`data/novel_jp.json`・`gallery.html`・`commands.html`・`manifest.json` は不変。

## 変更点: スプラッシュぼかし廃止・全画面 `cover`（ズーム）復帰

- ユーザーの実機確認（「ぼかしと横長ダサいわ、これなら前のズームでいい」）を受け、1.077 で追加した「横長画像の `contain`＋同じ画像のぼかし暗背景（`.bg-blur-backdrop`）」を廃止し、元の全画面 `cover`（中央クロップのズーム）表示へ戻した。
- `applyResponsiveBgFit(imgEl, src)` は互換ヘルパーとして残し、`imgEl.style.objectFit = 'cover'` を設定するだけに簡素化（呼び出し側は無変更）。
  - 1.077 で追加した `_responsiveBgBackdrop`／`_responsiveBgClear`／`_responsiveBgApply`／`_responsiveBgBind` を撤去。`.bg-blur-backdrop` の CSS ルールも撤去し、ぼかし背景要素は生成も表示もされない。`index.html` 内に `.bg-blur-backdrop` の文字列は0件。
- 対象4箇所（すべて横長・縦長・正方形を問わず全画面 `object-fit: cover`）:
  1. `#wave-splash`（`#wave-splash-img`）… `showWaveSplash` の3分岐（エンドレス／EXTRA／ストーリー）
  2. `#extra-intro`（`#extra-intro-img`）… `showExtraStageIntro`
  3. `#set-intro`（`#set-intro-img`）… `showStoryStageIntro`／`showSetIntro`
  4. `#story-bg-layer`（`#story-bg-img`）… `showStorySceneBg`／`hideStoryIntro`／`storySceneBgReset`
- 維持したもの（絶対に戻さない）: `1.076` の縦長8枚＋鎧W3、`1.077` の `stagebg_summer1` 縦長化（`assets/3ffdab60bd1afbfd.webp`）、`1.078` の焚き火縦長暗め版（`assets/4226fee2b351f6b3.webp`）、VS BATTLE の `waves[].bg` 補完、`waveSplashArtFor` の `idx === 0` 制限解除。
- タイマー（3400ms／2800ms／6000ms）・dismiss（`dismissWaveSplash`／`dismissExtraIntro`／`dismissSetIntro`）・`onerror`・画像パス・img クラス（`object-cover` 等）・DOM 順・`pointer-events:none` は一切変更していない。
- 他機能・他画像・盤面・台詞・小説・図鑑・原画展・セーブ形式は一切変更していない。

## 検証結果

- QuickJS 構文: `index.html` インライン2本・`sw.js`・`gallery.html` すべて OK（**`node --check` は未実施**・Node.js 未導入のため）。
- QuickJS 実関数テスト（DOM モック）:
  - 横長（880×495・1600×533）でも縦長（756×1344）でも `applyResponsiveBgFit` 実行後に `objectFit === 'cover'`、親コンテナの子は img のみ（`.bg-blur-backdrop` が生成されない）。
  - `#wave-splash`／`#extra-intro`／`#set-intro`／`#story-bg-layer` の4画面で `showWaveSplash`／`showExtraStageIntro`／`showStoryStageIntro`／`showSetIntro`／`showStorySceneBg` を実行し、画像パス・タイマー・dismiss・`onerror` が従来どおり動くことを確認。
  - `stagebg_summer1`（`assets/3ffdab60bd1afbfd.webp`）と焚き火（`assets/4226fee2b351f6b3.webp`）の新パスが維持されていること、`waves[].bg` 補完と `waveSplashArtFor` の `idx === 0` 制限解除が残っていることを確認。
- `<div>` 開閉 426/426（ベース一致）、不変ファイル（`data/str_jp.json` 10,298キー・`data/novel_jp.json`・`gallery.html`・`commands.html`・`manifest.json`）は base と完全一致。
- GitHub Pages ライブ: 更新ファイル・無傷URLの HTTP 200 & sha256 一致を確認。
