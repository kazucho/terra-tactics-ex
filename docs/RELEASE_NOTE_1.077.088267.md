# 1.077.088267（2027-01-01、Pickleが修正）

- ベース: `main` の `2c4f17ddbb0bd3e67d9dd9f37fcd57ebb6497dd3`（`1.076.299808`）。着手時・push直前とも main HEAD 一致（non-force push）。
- 版メタデータ: `GAME_VERSION = '1.077.088267'`、`BUILD_NO = 1077`、`_I18N_VERSION = '1.077.088267'`、`data/novel_jp.json?v=1.077.088267`、sw.js `CACHE = 'terra-tactics-ex-1.077.088267'`・`BUILD_NO = 1077`（差分は1〜3行目のみ）。
- 検証環境: Node.js 未導入のため **`node --check` は未実施**。Python `quickjs` による構文チェック＋実関数テストで検証。
- 変更ファイル: `index.html`・`sw.js`・`docs/RELEASE_NOTES.md`・`docs/RELEASE_NOTE_1.077.088267.md`＋新規画像1枚（`assets/3ffdab60bd1afbfd.webp`）。`data/str_jp.json`・`data/novel_jp.json`・`gallery.html`・`commands.html`・`manifest.json` は不変。

## 変更点1: `stagebg_summer1` を縦長 756×1344 RGB WebP へ差し替え

- 旧: `assets/3692d81eec58bfe6.webp`（1600×533 の横長バナー）。**ファイルは温存（削除しない）**。
- 新: `assets/3ffdab60bd1afbfd.webp`（756×1344 RGB WebP・quality 82・229306 B・元 `downloads/extra_splashes_portrait/stagebg_summer1.png` を無クロップ・無リサイズでそのまま変換、テント・剣・鈴・焚き火・ヨット・岬・夕陽の縦長 9:16 版）。
- `STAGE_BG_ART.stagebg_summer1` の参照先のみ差し替え（EXTRA「サマーバケーション」STAGE1「夏休みチビっ子合宿」のステージ背景／スプラッシュ）。他の `STAGE_BG_ART` キーは不変。

## 変更点2: スプラッシュ＆会話背景の縦長／横長 自動切替（`applyResponsiveBgFit`）

- 共通ヘルパー `applyResponsiveBgFit(imgEl, src)` を追加（`extraIntroArtFor` の直後）。親コンテナに `.bg-blur-backdrop` を1枚だけ確保し、`imgEl` の直前（DOM先頭側）へ挿入。CSS は `position:absolute; inset:0; background-size:cover; background-position:center; filter: blur(18px) brightness(0.45); transform: scale(1.08); pointer-events:none; z-index:0;`。
- 画像の読み込み後（`load` イベント。キャッシュ済みで既に読めている場合は即時）に `naturalWidth` / `naturalHeight` で判定:
  - 縦長・正方形（`naturalHeight >= naturalWidth`）: `object-fit: cover`（`imgEl.style.objectFit = 'cover'`）、ぼかし背景は `display:none`（**これまでと完全に同じ全画面表示**）。
  - 横長（`naturalWidth > naturalHeight`）: `object-fit: contain`（`imgEl.style.objectFit = 'contain'`）、ぼかし背景に `backgroundImage = 'url("<同じsrc>")'` を入れ `display = ''`（**左右の見切れゼロ＋余白を同画像のぼかし暗背景で自然に埋める**）。
- 画像の差し替え時・クリア時・`onerror` 時は前の画像のぼかし背景を消し、`objectFit` を `cover` に戻す（`hideStoryIntro`／`storySceneBgReset` でもクリア）。
- 適用箇所（実 DOM を確認して漏れなく対応）:
  1. `#wave-splash`（`#wave-splash-img`）… `showWaveSplash` の3分岐（エンドレス／EXTRA／ストーリー）
  2. `#extra-intro`（`#extra-intro-img`）… `showExtraStageIntro`
  3. `#set-intro`（`#set-intro-img`）… `showStoryStageIntro`／`showSetIntro`
  4. 会話背景 `#story-bg-layer`（`#story-bg-img`）… `showStorySceneBg`（焚き火 `camp` 960×540 は横長→contain＋ぼかし、酒場 `tavern`＝`intro_ch25` 600×1200 は縦長→従来どおり cover、`afterSceneBg` の `wave_ch*` も同じヘルパーで自動判定）
- 既存の img クラス（`absolute inset-0 w-full h-full object-cover opacity-90/85` 等）・文字オーバーレイの DOM 順・`onclick` のタップ判定（`dismissWaveSplash`／`dismissExtraIntro`／`dismissSetIntro`）・タイマー（3400ms／2800ms／6000ms）・`pointer-events:none`・暗転レイヤー（`#story-bg-black` 等）は一切変更していない。
- 補足: 実コード確認の結果、酒場・焚き火などの会話背景は独立した `<img>`（`#story-bg-img`）＋CSS グラデーションの構造で、`scene`／`vn` という別要素や CSS `background-image` の会話背景は存在しなかった（CSS `background-image` は盤面 `boardEl`・VS ボタン等の別用途のみで今回は触れていない）。

## 検証結果

- QuickJS 構文: `index.html` インライン2本・`sw.js`・`gallery.html` すべて OK（**`node --check` は未実施**・Node.js 未導入のため）。
- 新規 WebP 1枚を Python で再デコード: 756×1344 RGB WEBP・quality 82・ファイル名 = md5[:16] 一致・元画像 756×1344 cropなし。旧 `assets/3692d81eec58bfe6.webp` は温存。
- QuickJS 実関数テスト（DOM モック）: `applyResponsiveBgFit` の縦長→`cover`＋ぼかし非表示／正方形→`cover`／横長→`contain`＋ぼかし表示＆同一src／差し替え（横長→縦長）でぼかしが残らない／クリア（空・null）→ぼかし非表示＆`backgroundImage` 空／`error`→クリア、`.bg-blur-backdrop` が1枚だけ・`imgEl` の直前に挿入・`z-index:0`・`pointer-events:none` を確認。
- `showWaveSplash` 実行テスト（DOM モック）: 横長 `wave_extra2_sympho_w1`（880×495）で `object-fit:contain`＋ぼかし `url("...")`、縦長 `stagebg_summer1`（assets/3ffdab60bd1afbfd・756×1344）で `object-fit:cover`＋ぼかし非表示、3400ms タイマー設定を確認。
- `<div>` 開閉 426/426（ベース一致）、不変ファイル（`data/str_jp.json`・`data/novel_jp.json`・`gallery.html`・`commands.html`・`manifest.json`）は base と完全一致。
- GitHub Pages ライブ: 更新ファイル・新規画像1枚・旧 `assets/3692d81eec58bfe6.webp`・無傷URLの HTTP 200 & sha256 一致を確認。
