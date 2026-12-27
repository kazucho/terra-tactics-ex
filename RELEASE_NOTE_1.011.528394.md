# Release Note: v1.011.528394

## セーブ読込失敗の見える化・上書き保護オーバーレイ・JSONバックアップ（Pickleが修正）

アプリ復帰→「セーブしないで戻る」後にセーブデータが消えたように見えた事故を受け、`loadPartyFromStorage()` が例外を握りつぶして黙って初期パーティで起動していた挙動を改めた。読込結果を診断として必ず残し、既存セーブが読めないときは初期パーティで遊ばせずに専用オーバーレイで止め、生データをそのまま JSON として救出・復元できるようにした。

### 1. 読込結果の診断 `state._saveLoadDiag`（`loadPartyFromStorage()`）

- `loadPartyFromStorage()` の先頭で診断オブジェクト `{ hasRaw, rawLen, error, blocked, fallback, loadedAt }` を作り、どの経路で終わっても `state._saveLoadDiag` に記録する。
  - `hasRaw`：`localStorage.getItem(STORAGE_KEY)` の生データが存在するか（`true`/`false`）
  - `rawLen`：生データの文字数（無ければ `0`）
  - `error`：例外メッセージ文字列（正常なら `''`）
  - `blocked`：`!!state._saveBlockedByLoadError`
  - `fallback`：初期パーティへ落ちた理由（`'empty'`＝生データなし／`'bad_format'`＝生データはあるが形式が読めない／`'exception'`＝読込例外／読込成功時は `''`）
  - `loadedAt`：読込時刻（ISO文字列）
- 正常読込（`roster` 形式・旧4人配列からの移行）では `fallback: ''`、生データなしは `fallback: 'empty'`（`blocked: false`）、例外は `fallback: 'exception'` で `error` に例外文字列が入る。
- 既存の上書き保護を維持し、読込に失敗した既存セーブがある間は `savePartyToStorage()` が `false` を返して `localStorage` へ一切書き込まない。形式が読めない既存セーブ（`bad_format`）も保護対象にした。

### 2. 起動時の上書き保護オーバーレイ `#save-error-overlay`

- `index.html` に最前面（`z-[200]`）の非破壊オーバーレイ `#save-error-overlay` を追加（設定モーダルの直後、初期状態は `hidden`）。
- `initGame()` の末尾で `showSaveErrorOverlayIfNeeded()` を `try/catch` 付きで呼ぶ。`state._saveBlockedByLoadError === true` のときだけ表示し、ゲーム本編・初期タイトル操作に入らずその場で止める。
- 表示内容：見出し「セーブデータの読み込みに失敗しました（既存データは上書き保護中）」、診断情報（状態・生データ文字数・例外メッセージ `error`）、ボタン3つ：
  1. 「再読み込み」＝`location.reload()`
  2. 「生データを書き出し（バックアップ）」＝`exportSaveJson()`（`localStorage` の生データをそのまま救出）
  3. 「バックアップから復元」＝`importSaveJson()`（隠しファイル入力を開く）
- クリップボードコピーの控えボタンと結果通知行も置く。
- `localStorage` が本当に空（初回起動、`fallback === 'empty'`）と正常読込では、従来どおり初期パーティ／既存セーブで通常起動する（`showSaveErrorOverlayIfNeeded()` は `false` を返し、オーバーレイは `hidden` のまま）。

### 3. 設定画面「セーブ診断・バックアップ」セクション（`#settings-modal`）

- 「閉じる」ボタンの直前に最小限のブロックを追加（既存の `<div>` 開閉と `closeSettings()` の「閉じる」ボタンは無傷）。
- 状態表示（1〜3行）：`状態: 正常 / 上書き保護中（読込失敗・自動保存停止中） / 未保存`、`容量: 約 XX KB（生データ N 文字）・所持キャラ N 人・クリア章 N 章`、読込エラーがあれば `読込エラー: ...`。
- `openSettings()` で `renderSaveDiag()` を呼び、設定画面を開くたびに最新表示へ更新する。
- 「JSON書き出し（バックアップ）」ボタン（`exportSaveJson()`）：
  - `buildSaveExportText()` が `localStorage.getItem(STORAGE_KEY)` の生文字列を最優先で返す（読込失敗・上書き保護中でも生データが残っていればそのまま救出できる）。無ければ現在の保存オブジェクト JSON を組む。
  - `terra-tactics-save-YYYYMMDD-HHMMSS.json` としてダウンロード（Blob＋`<a download>`）。ダウンロードできない環境では `navigator.clipboard.writeText` のクリップボードコピーへフォールバックし、結果を通知行へ表示する。
- 「JSON読み込み（復元）」ボタン（`importSaveJson()`）＋隠し `<input type="file" accept=".json,application/json">`（`#save-json-file`／オーバーレイ側は `#save-error-file`）：
  - `handleSaveJsonFile()` がファイルを読み、`applySaveJsonBackupText()` へ渡す。
  - `validateSaveBackupText()` が「空でない・`JSON.parse` できる・オブジェクト・`roster` が非空配列」を検証し、合格時のみ `confirm`（「現在のセーブデータを読み込んだバックアップで上書きしますか？」）を経て `localStorage.setItem(STORAGE_KEY, ...)` → `state._saveBlockedByLoadError = false` → `location.reload()` する。
  - 形式不正や JSON パースエラー時は何も上書きせず、`setSaveDiagMsg()` でエラー表示する。

### 4. バージョン

- `index.html`: `GAME_VERSION = '1.011.528394'`、`BUILD_NO = 1011`
- `sw.js`: `CACHE = 'terra-tactics-ex-1.011.528394'`、`BUILD_NO = 1011`

### 5. 検証（Python + QuickJS）

- 静的検証: `<body>` 内 `<div>` 開閉 402/402 で一致（v1010 の 395/395 に追加分の7対を足した数と完全一致・差分0）／`closeSettings()` の「閉じる」ボタンがそのまま存在／`GAME_VERSION`・`BUILD_NO`・`CACHE` 一致／新規の `data:image/` 埋め込みなし（v1010 と同数1件・`formation-start-btn` のみ）／JS トークナイザの括弧残り0／QuickJS で全インラインスクリプトの `new Function` パース成功／追加した文言・リリースノートに「ターン」なし。
- QuickJS 単体テスト（実 `loadPartyFromStorage()`・実 `savePartyToStorage()`・実 `showSaveErrorOverlayIfNeeded()`・実 `buildSaveExportText()`・実 `validateSaveBackupText()`・実 `applySaveJsonBackupText()`・実 `saveDiagLines()`・実 `renderSaveDiag()` 使用）:
  - ① 正常セーブ: `state._saveLoadDiag` が `hasRaw: true, error: '', blocked: false, fallback: ''`、`#save-error-overlay` は `hidden` のまま（表示されない）。
  - ② 破損JSON（既存セーブあり）: `state._saveBlockedByLoadError === true`・`blocked: true`・`fallback: 'exception'`・`hasRaw: true`・`rawLen` 一致・`error` に例外文字列（`JSON.parse` のメッセージ）が入る。`initGame()` 末尾と同じ呼び出しで `#save-error-overlay` が `hidden` 解除＋`flex` になり表示される。`savePartyToStorage()` は `false` を返し、`localStorage` の生データは1文字も変わらない（保護）。
  - ③ 空セーブ: `hasRaw: false, rawLen: 0, blocked: false, fallback: 'empty', error: ''`、`#save-error-overlay` は表示されない。
  - ④ 形式不正（`roster` なしのJSON）: `fallback: 'bad_format'`・`blocked: true`・オーバーレイ表示・`savePartyToStorage()` は `false` で生データ不変。
  - ⑤ `buildSaveExportText()`／`exportSaveJson()`: `_saveBlockedByLoadError === true` でも `localStorage` の生データをそのまま書き出し文字列として返す（ダウンロードファイル名は `terra-tactics-save-YYYYMMDD-HHMMSS.json`）。生データが無い時は現在状態の保存オブジェクトJSONを返す。
  - ⑥ `validateSaveBackupText()`／`applySaveJsonBackupText()`: 正常バックアップは受理（`ok: true`）され、確認OKで `localStorage` が上書きされ `_saveBlockedByLoadError` が解除される。不正JSON・`roster` 欠落・空文字列は拒否（`ok: false`）され、`localStorage` は一切変わらない。confirmキャンセル時も上書きしない。
  - ⑦ 診断表示: `saveDiagLines()` が状態・容量（約 XX KB）・所持キャラ数・クリア章数・読込エラーを返し、`renderSaveDiag()` が `#save-diag-status` を更新する。
- ※環境に Node.js がないため `node --check` は未実施（代わりに QuickJS 構文検査＋動作テストを実施）。

### 6. 救済コマンド `chN`（Chapter一括開放＋加入キャラ追加、Pickleが修正）

- Settings のコード入力（`applyCode()`）に `/^ch\s*(\d+)$/i` の救済コマンドを追加（大文字小文字不問、`ALL`・キャラ名コマンドと衝突しない位置に配置）。
  - `n` は `1`〜`CHAPTERS.length`（32）にクランプ。`0` は何も変更せず「1以上の Chapter 番号を指定してください（例: ch13 / ch99）」を表示して `'chapter:invalid'` を返す。
  - `state.clearedChapters` に 1〜`n` の章番号キーで `true` を立てる（既存 `chapterCleared()` と同じ形式）。
  - 加入キャラは `CHAPTER_JOIN_IDS`（0始まり。Ch1 W5ヴァルハルト `f11`、Ch2〜Ch11 の `f26`〜`f35`、Ch15 の `f36`）を正として収集し、`RETIRED_IDS`・`partyConfig` に無いID・既所持を除いて重複なく `state.ownedIds`（と `state.newIds`）へ追加する。強制編成・レベル変更・修練/進化フラグ変更はしない。
  - `savePartyToStorage()` が `false`（`state._saveBlockedByLoadError === true` の上書き保護中）のときは結果メッセージに「※上書き保護中のため保存されません」を明記する。
  - 表示更新：`renderAll()`・`renderChapterList()`・`renderSaveDiag()` を呼び、`showCodeResultModal()` で「Chapter 1〜N を開放し、加入キャラ X人を追加しました（新規 Y人）」を表示。`applyCode()` の戻り値は `'chapter:<N>'` または `'chapter:invalid'`。
  - 実測：`ch13` は1〜13章クリア済み＋加入11人（`f11`,`f26`,`f27`,`f28`,`f29`,`f30`,`f31`,`f32`,`f33`,`f34`,`f35`／14章以降の `f36` は入らない）、`ch99` は32章へクランプされ全章クリア＋加入12人（`f36` を含む）、`ch0` は変更なし。

### 7. セーブ3世代自動バックアップ＆復元（Chapterクリア時、Pickleが修正）

- `SAVE_BACKUP_KEYS = [STORAGE_KEY + '_bak1', STORAGE_KEY + '_bak2', STORAGE_KEY + '_bak3']` を追加。各キーには `STORAGE_KEY` と同じ生JSON文字列をそのまま保存し、日時・クリア章の短い情報は `STORAGE_KEY + '_bak_meta'` に `[{ts, cleared, chapter}]×3` で持つ（本体約45〜55KB×3＝約150KB、`localStorage` 5MB の約3%）。
- `rotateSaveBackup()` を新設し、**Chapterクリア確定時**（`grantChapterClearReward()` 内：クリア記録の保存〜初回報酬の加入・保存が終わった直後）に1回だけ呼ぶ。通常の `savePartyToStorage()` ではローテーションしない（短時間の細かい保存で3世代が潰れないようにする）。
  - `state._saveBlockedByLoadError === true` の保護中は何もしない。`prevRaw` が空・`validateSaveBackupText(prevRaw).ok !== true`（破損・形式不正）・直前の `bak1` と同一内容ならシフトしない。
  - シフト：`bak2`→`bak3`、`bak1`→`bak2`、`prevRaw`→`bak1`（既存の `bak` も正常なものだけ）。`_bak_meta` は `[{ts: 現在時刻, cleared: クリア章数, chapter: 最大クリア章}, 旧1, 旧2]` へ回す。世代1＝直近クリア章、世代2＝1つ前、世代3＝2つ前の章クリア時点。
  - `savePartyToStorage()` の容量超過時は従来の `STORY_SUSPEND_KEY`・`SUSPEND_KEY` 退避削除 → 再試行に加え、それでも失敗する場合は `bak3` → `bak2` の順に削って本体セーブを再試行する（本体セーブが最優先の安全弁として維持）。
- UI：`renderSaveBackupSlots()` が実在する正常な世代だけ「世代1（Ch13クリア時点・HH:MM）から復元」のように日時＋クリア章付きのボタンを設定画面の「セーブ診断・バックアップ」（`#save-backup-slots`）と上書き保護オーバーレイ（`#save-error-backup-slots`）へ描画。`restoreSaveBackupSlot(idx)` は `confirm` のうえ `STORAGE_KEY` をその世代のJSONで上書きし、`state._saveBlockedByLoadError = false` にして `location.reload()` する。ボタン容器は `<p>` にしたため `<body>` 内 `<div>` 開閉は 402/402 のまま（`closeSettings()`「閉じる」ボタン無傷）。

### 8. 追加検証（chN・3世代バックアップ、Python + QuickJS）

- 静的検証：`<body>` 内 `<div>` 開閉 402/402／`closeSettings()`「閉じる」ボタン無傷／`GAME_VERSION = '1.011.528394'`・`BUILD_NO = 1011`・`CACHE = 'terra-tactics-ex-1.011.528394'` 一致／QuickJS で全インラインスクリプトの `new Function` パース成功／追加した文言・リリースノートに「ターン」なし。
- QuickJS 単体テスト（実関数・実 `CHAPTERS` 使用）：
  - `applyCode('ch13')`: 1〜13章のみクリア済み（14〜32章は未クリア）・1〜13章の加入11人が `ownedIds` に追加・14章以降の `f36` は入らない。`applyCode('ch99')`: 32章へクランプされ全章クリア済み＋全加入12人。`applyCode('ch0')`: `'chapter:invalid'` で `clearedChapters`・`ownedIds`・保存とも不変。
  - 既存 `ALL`・キャラ名コマンド・セーブ保護（`_saveBlockedByLoadError` 中の `savePartyToStorage() === false` と生データ不変）・JSON書き出し/読み込みに回帰なし。
  - 3世代バックアップ：通常の `savePartyToStorage()` を何回呼んでも世代が押し出されない／`rotateSaveBackup()` を4回（4つの章クリア状態）呼ぶと直近3つの章クリア状態が `bak1`（最新）・`bak2`・`bak3` に残る／同一内容の再呼び出しで押し出されない／破損データ保護中（`_saveBlockedByLoadError === true`）は `rotateSaveBackup()` が何もしない（`bak1..3` 無傷）／`restoreSaveBackupSlot(0)` で `STORAGE_KEY` が世代1に復元され `reload` が呼ばれる／UI ボタンが存在する世代だけ「世代N（ChXクリア時点・HH:MM）から復元」で描画される。
