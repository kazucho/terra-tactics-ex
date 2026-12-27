# Release Note: v1.006.584217

## 召喚（魔導書）の事前抽選＋1体だけ先読み（Pickleが修正）

これまで v1.005 のスマート画像プリロードは、`preloadStoryWaveAssets()`／`preloadChapterPrepAssets()` から `_assetPrefetchSummonPool()` を呼び、**`getSummonPool()` の全57体の立ち絵（full）**を最後尾で一括先読みしていた（`collectChapterAssets()` の既定動作も召喚プール57体を含んでいた）。実際に魔導書が開くのは WAVE クリア時に25%だけであり、出番の無いキャラまで全員分読み込むのは無駄が多い。そこで「**次に魔導書が開いたときに出す1体を裏で先に抽選し、その1体分だけ先読みする**」方式に変更した。

### 1. 召喚プール57体の一括先読みを廃止

- `preloadStoryWaveAssets()` と `preloadChapterPrepAssets()` から `_assetPrefetchSummonPool()` の呼び出しを削除した（`_assetPrefetchSummonPool()` 関数自体は明示的に全プールを先読みしたいとき用に残置。通常経路からは呼ばない）。
- `collectChapterAssets(chIdx, waveIdx, opts)` の既定動作を変更し、**召喚プール（`getSummonPool()` の全57体）を含めない**ようにした。全プールを明示的に含めたいときだけ `opts.includeSummonPool: true` を渡す（`opts.noSummon: true` が優先）。`collectChapterPeekAssets()` は従来どおり軽量サブセットのまま。

### 2. 魔導書の事前抽選＋その1体だけ先読み

- **`rollGrimoireCandidate(pool)`**（新設）：`openGrimoire()` と同一の確率ロジックで1体だけ抽選する純粋な抽選関数。未所持が1人でもいれば `Math.random() < 0.2` で未所持プールから均等、それ以外は `pool` 全員から均等。乱数の消費回数は従来の `openGrimoire()` と同じ（最大2回）。
- **`preparePendingGrimoire()`**（新設）：
  - 抽選結果のキャラ ID を `state._pendingGrimoireCharId` に保持する（`savePartyToStorage()` は明示フィールドのみ保存するため `localStorage` には保存されず、セーブ保護に触らない）。
  - その **1体の立ち絵（`full`）＋修練クリア済みなら覚醒／進化姿・カットイン・`AWAKEN_FX_ART`** だけを `_assetCollectSummonChar()` で集め、`preloadAssetUrls(out, { priority: true })` で裏先読みする。
  - `state._pendingGrimoireCharId` がすでに今の `getSummonPool()` に有効に存在すれば引き直さず、その1体の先読みだけを保証する（何度呼んでも同じ1体のまま）。プールが空なら `null` にする。
- **発火タイミング**：
  - 戦闘開始時：`preloadStoryWaveAssets()`（ストーリー `loadWave` から呼ばれる）の末尾、および `loadWave()` 本体（エンドレス・EXTRA・チュートリアルを含む全戦闘開始）、エンドレス再開の `restoreEndlessBoard()`。
  - 章準備時：`preloadChapterPrepAssets()`（`openFormation()` が `state.pendingChapter` 付きで開いたとき）の末尾。
- **`openGrimoire()` の消費**：
  - `state._pendingGrimoireCharId` が今の `getSummonPool()` に有効に存在すれば、それを消費（`state._pendingGrimoireCharId = null`）して加入／Lv+1 処理を行う。
  - 無い・プール外のIDのときは従来どおりその場で `rollGrimoireCandidate(pool)` により抽選する（フォールバック）。
  - 1回の `openGrimoire()` で消費されたら、その場での再抽選・再先読みはせず、次の `loadWave` 等で自然に抽選する（15パズル再クリア報酬など `openGrimoire()` が連続で呼ばれても、2回目以降はフォールバック抽選で壊れない）。
- **不変のもの**：セーブ・付与・Lv+1 の挙動、開封率抽選（`SUMMON_OPEN_RATE = 0.25`、`maybeShowSummon()`）のタイミングと挙動、`SUMMON_BOOK_ART`／`SUMMON_BOOK_OPEN_ART` などの報酬演出画像の先読み（`collectChapterAssets()` の reward ブロック）は従来どおり。
- コードコメント・本リリースノートに「Pickleが修正」を明記。

### 3. 検証（Python + QuickJS）

- 静的検証：`<body>` 内 `<div>` 開閉 **395/395**（v1005 と同一）／`data/str_jp.json` 不変（v1005 の 8,084 キー・非文字列0 を確認）／新規の `data:image/` 埋め込みなし／JS トークナイザの括弧残り0／QuickJS で全インラインスクリプトのパース成功／セーブ保護3関数（`slimSnapshot()`・`loadPartyFromStorage()`・`_saveBlockedByLoadError`）不変／追加・変更行に「ターン」なし。
- QuickJS 単体テスト（実 `CHAPTERS`・`PRESET_ART`・`DEFAULT_PARTY` 等を使用）：
  - `collectChapterAssets()` が既定で召喚プール57体を返さないこと（`opts.includeSummonPool: true` のときだけ含むこと）。
  - `preloadStoryWaveAssets()`／`preloadChapterPrepAssets()` が召喚プール57体の立ち絵を一括キューイングしないこと（キューされるのは WAVE の画像＋事前抽選された1体分だけ）。
  - `preparePendingGrimoire()` が1体だけ抽選して `state._pendingGrimoireCharId` に保持し、その1体の URL（立ち絵、修練クリア済みなら覚醒／進化姿・カットイン）だけを `priority: true` で先読みすること。
  - `openGrimoire()` が `state._pendingGrimoireCharId` を消費して加入／Lv+1 し、消費後に `null` へクリアされること。プール外のID・`null` のときは通常抽選へフォールバックすること。連続呼び出し（2回目以降）でも壊れないこと。
  - `rollGrimoireCandidate()` の確率分岐（未所持20%優先／全プール均等）が従来ロジックと一致すること。
- `BUILD_NO = 1006`（`index.html`・`sw.js` 一致）、`GAME_VERSION = 1.006.584217`、`sw.js CACHE = terra-tactics-ex-1.006.584217`。
- ※環境に Node.js がないため `node --check` は未実施（代わりに QuickJS 構文検査＋動作テストを実施）。
- ※未 push（ユーザー承認後に別タスクで push）。
