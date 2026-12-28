# Release Note: v1.018.492731

## 1.018.492731（2026-12-28、Pickleが修正）
- **小説本文 `NOVEL_SECTIONS`（779KB）を `data/novel_jp.json` へ外出し**：`index.html` のインライン配列リテラル（33セクション・6,206ブロック）を100%無損失で JSON（804,219バイト）へ移し、`index.html` は 3,583,035→2,808,395 バイト（約3.58MB→約2.81MB）に軽量化。小説画面を開いたときだけ遅延取得する
- **`let NOVEL_SECTIONS = null;`＋`ensureNovelLoaded()` を追加**：`fetch('data/novel_jp.json?v=1.018.492731')` で取得し、取得中・取得済みは同じ Promise を共有して重複 fetch しない。失敗時は `_novelLoadPromise` を null に戻して再試行可能にし、小説画面に「物語を読み込めませんでした」＋再試行ボタンを表示する
- **参照箇所を全件安全化**：`NOVEL_SECTIONS` の参照は `renderNovelList`（一覧）・`openNovelSection`（本文）・`novelGateOpen` の3関数のみ。`renderNovelList`／`openNovelSection` は未ロードなら `ensureNovelLoaded()` を待ってから描画（待機中は「物語を読み込み中…」）、`novelGateOpen` は未定義 section でも落ちないよう guard を追加。小説画面を開く前の呼び出しは無し
- **`sw.js`**：キャッシュ名 `terra-tactics-ex-1.018.492731`・`BUILD_NO = 1018` へ更新。`data/novel_jp.json` はプレキャッシュ（`ASSETS`）に入れず、通常 fetch（SWのランタイムキャッシュ経由）で取得する
- **無変更**：`loadPartyFromStorage()`／`savePartyToStorage()`／`rotateSaveBackup()`／`#save-error-overlay`、`data/str_jp.json`（8,084キー・バイト一致）、`commands.html`・`assets/`、`<body>` の `<div>` 開閉 399/399
- バージョン：`index.html` の `GAME_VERSION = '1.018.492731'`・`BUILD_NO = 1018`、`sw.js` の `CACHE = 'terra-tactics-ex-1.018.492731'`・`BUILD_NO = 1018`
- 検証：`data/novel_jp.json` は JSON パース成功・33セクション・6,206ブロック・全セクションが元 `NOVEL_SECTIONS` と完全一致／`index.html` 3,583,035→2,808,395 バイト（-774,640 バイト・21.6%減）／`NOVEL_SECTIONS` 参照箇所の洗い出し（実行コード9行・すべてガード内）と未ロード時ガード確認／`ensureNovelLoaded()` の正常・失敗・再試行・重複fetch防止を QuickJS で単体テスト（36項目）／`<body>` 内 `<div>` 399/399／セーブ保護関数不変／括弧残り0／QuickJS 全インラインスクリプトの `new Function` パース成功
- ※この版は公開済みです（木村さんの承認を得て公開しました）。
- ※環境に Node.js がないため `node --check` は未実施（代わりに QuickJS 構文検査と動作テストを実施）。
