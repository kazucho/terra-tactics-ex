# 1.078.645844（2027-01-01、Pickleが修正）

- ベース: `main` の `a50171e9d28ca7c0498d8e8d8cf710d14f28cfb0`（`1.077.088267`）。着手時・push直前とも main HEAD 一致（non-force push）。
- 版メタデータ: `GAME_VERSION = '1.078.645844'`、`BUILD_NO = 1078`、`_I18N_VERSION = '1.078.645844'`、`data/novel_jp.json?v=1.078.645844`、sw.js `CACHE = 'terra-tactics-ex-1.078.645844'`・`BUILD_NO = 1078`（sw.js の差分は1〜3行目のみ）。
- 検証環境: Node.js 未導入のため **`node --check` は未実施**。Python `quickjs` による構文チェック＋実関数テストで検証。
- 変更ファイル: `index.html`・`sw.js`・`docs/RELEASE_NOTES.md`・`docs/RELEASE_NOTE_1.078.645844.md`＋新規画像1枚（`assets/4226fee2b351f6b3.webp`）。`data/str_jp.json`・`data/novel_jp.json`・`gallery.html`・`commands.html`・`manifest.json` は不変。

## 変更点: 焚き火背景をシック古典絵画調・暗め縦長 756×1344 へ差し替え

- 旧: `assets/b0192b7307c3389b.webp`（960×540 の横長）。**ファイルは温存（削除・上書きしない）**。
- 新: `assets/4226fee2b351f6b3.webp`（756×1344 RGB WebP・quality 82・145,148 B・元 `downloads/camp_tavern/camp_chic_dark_portrait.png` を無クロップ・無リサイズでそのまま変換。酒場 `tavern.webp` と同筆致のシック古典絵画調＋夜の藍ビネットの暗め版・ユーザー承認済み）。
  - 明るい方の `camp_chic_portrait.png`・`camp_portrait.png`・`camp_watercolor_portrait.png` は不使用。
- 参照の差し替え（`index.html` 内 計5箇所、旧パス `b0192b7307c3389b` の残りは全文スキャンで0件）:
  1. `#interlude-screen`（閑話 LINEトーク風リーダー）の背景 `img` の `src`（`object-cover opacity-70` は不変）
  2. `resolveAfterSceneBg('camp')` の戻り値 `src`（`{ src: 'assets/4226fee2b351f6b3.webp', kind: 'camp', key: 'camp' }`）
  3. 契約コメント 3箇所（閑話リーダー2本・`resolveAfterSceneBg` 1本）＋`showStorySceneBg` の 1.077 コメントの「焚き火 960×540」例えを最新化（`resolveAfterSceneBg` は `'tavern'`／`'stage'`／その他キー・`null` 既定は不変）
- 見た目: 縦長になったため 1.077 の `applyResponsiveBgFit(imgEl, src)` では `naturalHeight >= naturalWidth` 判定で `object-fit: cover` の全画面表示（ぼかし帯 `.bg-blur-backdrop` は非表示）になる。`#interlude-screen` の背景 `img` も従来どおり `object-fit: cover` で全面を覆う。
- 他機能・他画像・盤面・台詞・小説・図鑑・原画展・セーブ形式は一切変更していない。

## 検証結果

- QuickJS 構文: `index.html` インライン2本・`sw.js`・`gallery.html` すべて OK（**`node --check` は未実施**・Node.js 未導入のため）。
- 新規 WebP を Python で再デコード: 756×1344 RGB WEBP・品質82・ファイル名 = md5[:16] 一致（`4226fee2b351f6b3`）。元 `camp_chic_dark_portrait.png` は 756×1344 RGB・平均輝度 29.1 の暗め縦長絵画で、変換前後の平均輝度一致（29.2）・平均絶対差 2.6。旧 `assets/b0192b7307c3389b.webp` は base と sha256 一致で温存。
- QuickJS 実関数テスト（DOM モック）: `resolveAfterSceneBg('camp')` が新パスを返す／`'tavern'`・`'stage'`・未知は従来どおり／`#interlude-screen` の背景 `img` の `src` が新パス／`applyResponsiveBgFit` が縦長 756×1344 で `cover`＋ぼかし非表示／旧パス文字列が `index.html` に0件。
- 版メタデータ: `GAME_VERSION`・`_I18N_VERSION`・`?v=`・`BUILD_NO = 1078`、sw.js 1〜3行目（4行目以降は base 一致）。
- `<div>` 開閉 426/426（ベース一致）、不変ファイル（`data/str_jp.json`・`data/novel_jp.json`・`gallery.html`・`commands.html`・`manifest.json`）は base と完全一致。
- GitHub Pages ライブ: 更新ファイル・新規画像1枚・旧 `assets/b0192b7307c3389b.webp`（温存）・無傷URLの HTTP 200 & sha256 一致を確認。
