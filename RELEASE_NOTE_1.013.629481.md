# Release Note: v1.013.629481

## EXTRA・エンドレス・VS のクリア／記録更新でも3世代バックアップ＋Settingsの言語切替えUI撤去（Pickleが修正）

3世代自動バックアップ（1.011）のローテーションを、Chapter クリアだけでなく **EXTRA クリア・エンドレス最高記録更新・VS 最高記録更新** の確定時にも回すようにした。あわせて Settings に残っていた JP／EN の言語切替え UI を撤去した（JP固定は 0.995 から維持）。

### 1. `rotateSaveBackup(reasonLabel)` 拡張（index.html・既存呼び出しと完全後方互換）

- オプション引数 `reasonLabel`（文字列・省略可）を追加。指定時は `_bak_meta` の世代1エントリに `{ ts, cleared, chapter, label }` の `label` を保存する。省略時は `label` を保存せず、従来どおり Chapter クリアの `ChXクリア時点` 表示（既存の無引数呼び出しは一切変更なし）。
- `renderSaveBackupSlots()` は `meta.label` があればそれを優先し、無ければ従来の `ChXクリア時点`／`N章クリア時点` 形式で描画する。表示例：
  - `世代1（EXTRAクリア時点・HH:MM）から復元`
  - `世代1（エンドレス5F更新・HH:MM）から復元`
  - `世代1（VS3記録更新・HH:MM）から復元`
- 従来の保護ルールは不変：`_saveBlockedByLoadError === true` なら何もしない／破損・形式不正なデータは非シフト／直前の世代1と同一内容ならスキップ／既存世代も `validateSaveBackupText` 合格のものだけシフト。
- 旧メタ形式（数値のみ、`label` なしオブジェクト）にも対応。シフト時に旧世代の `label` もそのまま引き継ぐ。

### 2. 追加した呼び出し箇所（各クリア／記録更新の確定に1回だけ）

- **EXTRAクリア（`handleExtraClear()`）**：報酬WAVE（ステージ最終WAVE）の `extraRewardDrop()` 完了直後、およびカテゴリ全WAVE制覇で `showExtraEnding()` へ進む直前（VSはこの上の分岐で返るため対象外）に `rotateSaveBackup('EXTRAクリア時点')` を1回。報酬の無い途中WAVEでは回さない（保存が起きないため）。
- **エンドレス最高記録更新（`handleEndlessFloorClear()`）**：`floor > state.bestEndless` が成立し `state.bestEndless = floor; savePartyToStorage();` の直後に `rotateSaveBackup('エンドレス' + floor + 'F更新')` を1回。
- **VS最高記録更新（`vsRecordUpdate()`）**：`state.vsBest` または `state.vsTitleTier` が実際に更新された時だけ、`savePartyToStorage();` の直後に `rotateSaveBackup('VS' + state.vsBest + '記録更新')` を1回（勝利時・敗北時の両方が通るこの関数に集約。記録が動かない試合では回さない）。
- **通常の `savePartyToStorage()` は従来どおりローテーションしない**。Chapter クリアの既存呼び出し2箇所（`grantChapterClearReward()`）は無引数のまま＝回帰なし。

### 3. Settings の言語切替えUI撤去（index.html）

- `#settings-modal` 内の「言語」行（`lang-btn-jp`／`lang-btn-en` の2ボタンと周辺の入れ子 `<div>` 3対）を削除。`closeSettings()` の「閉じる」ボタンと他の節（挿入BGM・コード入力・セーブ診断など）は無傷。
- `<body>` 内 `<div>` 開閉は v1012 の 402/402 から **399/399**（削除した3対分だけ一致）。
- `setLang()`／`langBtnClass()`／`applyLanguage()` は他の呼び出し元との互換のため残置（`applyLanguage()` は `lang-btn-jp`／`lang-btn-en` が無くても null チェック済みで例外なし）。

### 4. バージョン

- `index.html`: `GAME_VERSION = '1.013.629481'`、`BUILD_NO = 1013`
- `sw.js`: `CACHE = 'terra-tactics-ex-1.013.629481'`、`BUILD_NO = 1013`

### 5. 検証（Python + QuickJS）

- 静的検証: `<body>` 内 `<div>` 開閉 399/399（v1012 402/402 から3対減）／`closeSettings()` の「閉じる」ボタン健在／`GAME_VERSION`・`BUILD_NO`・`CACHE` 一致／新規の `data:image/` 埋め込みなし（v1012 と同数1件・`formation-start-btn` のみ）／JS 括弧残り0／QuickJS で全インラインスクリプトの `new Function` パース成功／`lang-btn-jp`・`lang-btn-en` が HTML から消えていること／`setLang()` 関数は残置／追加した文言・新リリースノートの禁忌語検査 0件。
- QuickJS 単体テスト（実関数使用）：EXTRA 報酬WAVEクリアで `rotateSaveBackup('EXTRAクリア時点')` が回り、UI が `世代1（EXTRAクリア時点・HH:MM）から復元`（設定画面・上書き保護オーバーレイとも）になること／報酬の無い途中WAVEでは回らないこと／EXTRA カテゴリ最終WAVE（全WAVE制覇）でもラベル付きで回り `showExtraEnding()` へ進むこと／エンドレス最高記録更新で `エンドレス12F更新` ラベルで回り UI が `世代1（エンドレス12F更新・HH:MM）から復元` になること、記録未更新のフロアでは回らないこと／VS 記録更新で `VS3記録更新`・`VS5記録更新` ラベルで回り古いラベルも世代2へ引き継がれること、記録が動かない試合（同数・未満）では回らないこと、称号だけ更新された場合も回ること／通常の `savePartyToStorage()` 連続呼び出しでは世代が押し出されないこと／Chapter クリア（`grantChapterClearReward`）が無引数のまま label なしで回帰なし（`世代1（Ch12クリア時点・HH:MM）から復元`）／保護中・破損・同一内容スキップの従来ルール維持／旧メタ形式（数値・label なし）の描画互換。
- ※環境に Node.js がないため `node --check` は未実施（代わりに QuickJS 構文検査と動作テストを実施）。
