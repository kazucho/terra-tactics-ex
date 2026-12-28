# Release Note: v1.016.824193

## モード判定の統一とストーリー中断セーブの混線修正（Pickleが修正）

### 1. 目的と背景

ストーリー中断セーブ（`STORY_SUSPEND_KEY`）と一部の属性壁判定が、コード上のどこでも代入されていない `state.isEndless`／`state.gameMode` を見ていた。実際のモードは `state.endlessFloor > 0`（エンドレス）／`state.extra`（EXTRA・修練・VS）／`state.tutorial`（チュートリアル）で決まり、既存の共通判定 `isStoryStageStart()`（`return !state.extra && state.endlessFloor === 0 && !state.tutorial;`）もこの3つを見ている。そのため実機でエンドレス中にストーリー中断セーブが上書きされ、「CHAPTER 1 STAGE 1 / 7」として保存・再開される混線が起きていた。EXTRA・エンドレス・チュートリアルからタイトルへ戻る経路でも、ストーリー中断セーブを誤って消していた。

### 2. 変更内容（index.html）

- **共通判定 `isStoryStageStart()` へ統一**：`state.isEndless`／`state.gameMode` の参照をすべて `isStoryStageStart()` または実モード判定へ置き換えた（参照残り0件）。
- **`saveStoryStartAuto()`**：除外条件を `state.endlessFloor > 0 || state.extra || state.tutorial || state.chapterIndex < 0 || state.waveIndex < 0 || state.ceremony` に変更。エンドレス中は `STORY_SUSPEND_KEY` を書かず、従来どおり EXTRA・チュートリアル・儀式中も書かない。
- **`suspendStoryToTitle()`**：保存前に `if (!isStoryStageStart() || state.chapterIndex < 0 || state.waveIndex < 0 || state.ceremony) { closeConfirm(); location.reload(); return; }` を追加し、EXTRA・エンドレス・チュートリアル・儀式中は `STORY_SUSPEND_KEY` に書かず確認モーダルを閉じて戻るだけにした。
- **`confirmRetry()`**：`isStoryBattle` の条件から `!state.isEndless && state.gameMode !== 'endless'` を外して `isStoryStageStart()` に差し替え、EXTRA・エンドレス・チュートリアルでは「中断セーブしてタイトルに戻る」ボタンを隠すようにした。
- **`backToTitle()`**：`if (state.endlessFloor > 0) clearEndlessSuspend(); else if (isStoryStageStart()) clearStorySuspend();` に変更。エンドレス中はエンドレス中断だけを、通常ストーリー中はストーリー中断だけを消し、EXTRA・チュートリアルではどちらの中断セーブも誤消去しない。
- **`_storyStartSnapshot` 生成（`resumeStory()` と `loadWave()` の2箇所）**：`!state.isEndless && state.gameMode !== 'endless'` を `isStoryStageStart()` に差し替えた。
- **属性壁判定（Ch11 炉壁・Ch19 氷壁・Ch22 雷壁／炎壁の4箇所）**：`!state.isEndless` を `isStoryStageStart()` に差し替え、EXTRA・エンドレス・チュートリアルで章番号一致により属性壁が誤爆しないようにした。
- **`resumeStory()` の初期化**：`state.isEndless = false; state.gameMode = 'story';` を `state.extra = null; state.endlessFloor = 0;` に変更し、再開時に EXTRA・エンドレスの残骸が残らないようにした。
- 触れた関数（`saveStoryStartAuto`・`suspendStoryToTitle`・`resumeStory`・`confirmRetry`・`backToTitle`）に契約コメントと `1.016 (Pickleが修正)` のコメントを追記。既存の他経路（`resetGame`・`startBattleFromFormation`・`startTutorial`・`exitTutorial`・`showGameOver`・`clearEndlessSuspend` 呼び出し）は無変更。

### 3. バージョン

- `index.html`: `GAME_VERSION = '1.016.824193'`、`BUILD_NO = 1016`
- `sw.js`: `CACHE = 'terra-tactics-ex-1.016.824193'`、`BUILD_NO = 1016`

### 4. 検証（Python + QuickJS・実関数使用）

- 静的検証: `<body>` 内 `<div>` 開閉 399/399（v1015 と同数）／`closeSettings()` の「閉じる」ボタン健在／`GAME_VERSION`・`BUILD_NO`・`CACHE` 一致／新規の `data:image/` 埋め込みなし（1件・`formation-start-btn` のみ）／JS 括弧残り0／QuickJS で全インラインスクリプトの `new Function` パース成功／`isEndless`・`gameMode` の参照残り0件／`RELEASE_NOTES.md` 既存履歴バイト一致／追加行・新リリースノートの禁忌語0件。
- QuickJS 単体テスト（実関数使用）:
  - エンドレス中（`endlessFloor = 1, extra = null`）：`saveStoryStartAuto()` が `STORY_SUSPEND_KEY` を書かない、`suspendStoryToTitle()` が書かない、`confirmRetry()` が中断ボタンを隠す、`backToTitle()` が `clearEndlessSuspend()` だけ呼ぶ、`state.chapterIndex = 10` でも属性壁が発火しない。
  - EXTRA 中（`extra = {...}, endlessFloor = 0`）：`saveStoryStartAuto()`／`suspendStoryToTitle()` が `STORY_SUSPEND_KEY` を書かない、`confirmRetry()` が中断ボタンを隠す、`backToTitle()` がストーリー中断もエンドレス中断も消さない、`state.chapterIndex = 10` でも属性壁が発火しない。
  - 通常ストーリー中（`extra = null, endlessFloor = 0, tutorial = false, chapterIndex = 0, waveIndex = 0`）：従来どおり `saveStoryStartAuto()`／`suspendStoryToTitle()` が保存し、`confirmRetry()` が中断ボタンを表示し、`backToTitle()` が `clearStorySuspend()` を呼ぶ。
  - `resumeStory()` で `state.extra = null`・`state.endlessFloor = 0` となりストーリーとして復帰すること。
  - v1015 では同じ条件のエンドレス中に `STORY_SUSPEND_KEY` が書かれ、`confirmRetry()` が中断ボタンを表示し、`backToTitle()` がストーリー中断を消していた再現も確認。
- ※この版は公開済みです（木村さんの承認を得て公開しました）。
- ※環境に Node.js がないため `node --check` は未実施（代わりに QuickJS 構文検査と動作テストを実施）。
