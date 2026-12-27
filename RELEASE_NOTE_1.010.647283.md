# Release Note: v1.010.647283

## Ch14-3「席門」を2人儀式＋中央開放演出に刷新（Pickleが修正）

木村さんの確定仕様「１番簡単なのは、同じように１人ずつ操作やられてから、２人操作してマス置いて、壁が扉のように真ん中から1つずつ消えて開えて、そしたらパーティーメンバーを配置すりゃ楽なのに」を受け、Chapter 14-3「席門」を、Ch6〜8 の `_ceremony` と同じ発想の一番シンプルでバグらない2人儀式フェイズへ刷新した。既存の複雑な退避・ドラッグロック・放浪者AI例外（`lineCutByObstacle` による遮り判定を含む）は不要になったため撤去した。

### 1. 開始時配置 `seatGateSpawn()`（`index.html` の `s2SeatGatePhase()` 直後）

- `storyGuestSupport()` の CHAPTERS `guests` 表配置（Ch14-3 は `['s1', 'f26', 'f11']`）の直後に `if (s2SeatGatePhase()) seatGateSpawn();` を呼ぶ。
- カイト（`s1`）・ヴァルハルト（`f11`）以外の `state.allies`（編成メンバー・放浪者・お助けゲスト含む全員）へ `_seatGateHidden = true` を付けて盤面から隠す（`ceremonySpawn` の `_ceremonyHidden` と同じ流儀）。
- 主役2人（`s1`・`f11`）は、すでに `state.allies` に居れば重複させず、`_seatGateOrigFree` に元の `free` を退避して `free = false`・`_seatGateActor = true` にし、カイトを `(2,8)`、ヴァルハルトを `(5,8)` に置く（光る `crestmark (1,7)`・`guardianmark (6,7)` のすぐ手前）。編成にもゲストにも居なければ `allyGuestUnit` でゲスト表示から生成する。
- `renderTerrain()` で盤面とガイド矢印（`renderFieldMarks`）を更新し、`state._s2Shown = true` にして通常の手番開始メッセージを二重表示しない。

### 2. 誘導・ドラッグ制御

- `s2SeatGatePhase()`＝`state._s2Gimmick.kind === 'seatGate' && !state._s2GateOpen` の共通判定を新設。
- `onPointerDown`: `ally._seatGateHidden` は無視。席門フェイズ中は `charBaseId(ally) !== (state._seatGateStep ? 'f11' : 's1')` なら `s2SeatGateGuide()` で案内だけ出す（Step 0 はカイト、Step 1 はヴァルハルト）。
- `s2SeatGateGuide()` の文言は従来どおり Step 0「まずカイトを光る紋章マスへ！」／Step 1「次はヴァルハルトを光る守護者マスへ！」。`setPlayerReady()` の末尾で `state._battleStartDone && s2SeatGatePhase()` のとき案内を出し直す。
- `finishPlayerMove()`: 席門フェイズ中は `s2SeatGateOnMoveEnd()` へ委譲し、`s2SeatGateCheck()` が「未成立」を返す限り `setPlayerReady(true)` で操作へ戻す（挟撃解決・敵フェイズ・手番経過へ進まない）。1人置いた直後も続けて2人目をそのままドラッグできる。
- `runBattleStartSequence()`: 席門フェイズ中は先攻固定（`state._ceremony || s2SeatGatePhase()`）。`proceedToEnemyTurn()` の先頭にも席門フェイズ中のガードを置いた。

### 3. 中央開放演出 `s2SeatGateOpen()`

- 2人目（ヴァルハルト）が `guardianmark (6,7)` に着いたら `playSE('holy')`＋フロート「席門が開いた！」。
- `y=5` の `_seatGate` 障壁8枚（`x=0..7`）を、真ん中から左右ペアで1段階ずつ消す:
  - `x=3, 4` を削除 → `renderTerrain()` → `await sleep(180)`
  - `x=2, 5` を削除 → `renderTerrain()` → `await sleep(180)`
  - `x=1, 6` を削除 → `renderTerrain()` → `await sleep(180)`
  - `x=0, 7` を削除 → `renderTerrain()` → `await sleep(220)`
- 開ききったら `state._s2GateOpen = true`。主役2人の `_seatGateOrigFree` から `free` を復元し、`_seatGateActor`・`_seated` を解除して通常仕様へ戻す。`_seatGateHidden` の味方全員を解除して再表示し、主役2人とマスが被る味方は `seatGateCellTaken`／`seatGateFreeCellNear` で近くの空きマスへそっとずらす（随行は `displaceFollowers`）。`renderTerrain()`・`renderUnits()`・`renderPartyBar()` で描き直し、そのまま通常の挟撃解決→敵フェイズへ続く。

### 4. 障壁の破壊不可・隠した味方の漏れ防止

- `damageWall()` の先頭で `wall._seatGate` を弾き、`'0'` 表示のみで HP を変えない（通常の物理壁・魔法障壁は従来どおり）。
- `_seatGateHidden` を盤面描画 `renderUnits`（本体・随行）／`getUnitAt`（衝突・挟撃・対象）／`onPointerDown`／`freeUnitsAct`（放浪者・ゲストの自律行動）／`followerActive`・`targetableFollowers`（随行）／敵AIの各対象抽出（`pairFlankCells`・`pairPincerAt`・`pairCoordScore`・`tryStepEnemySmartly`・`moveEnemyAggressively` の `diveTargets`／`tauntHit`／`tauntFoe`／`_huntT2`／`hitAllies`・`wallSoloTargetOf`）／`loneAllyDefeat`（勝敗判定）から除外。
- `loadWave()` の次WAVE掃除に `_seatGateHidden`・`_seatGateActor`・`_seatGateOrigFree` を追加（ゲストの主役は従来どおり `_allyGuest` フィルタで除去）。

### 5. 全章の同種ギミック確認

- Ch6-6「円卓ステージ」（`ceremony: true`・`seat`）、Ch7-6「竜墓の最奥・扉の前」（`ceremonyKind: 'door'`）、Ch8-5「抜剣の儀式」（`ceremonyKind: 'sword'`）の `_ceremony` は `_ceremonyHidden` 経路のまま変更なし（QuickJS で `ceremonySpawn` が従来どおり `_ceremonyHidden`・`_ceremonyCurrent` を設定し、`_seatGateHidden` を付けないことを確認）。Ch10・Ch15・Ch16 の `lampDefend`／`lampFinal`、Ch14 の他のWAVE（席門なし）も `s2SeatGatePhase()` が false になることを確認。

### 6. バージョン

- `index.html`: `GAME_VERSION = '1.010.647283'`、`BUILD_NO = 1010`
- `sw.js`: `CACHE = 'terra-tactics-ex-1.010.647283'`、`BUILD_NO = 1010`

### 7. 検証（Python + QuickJS）

- 静的検証: `<body>` 内 `<div>` 開閉 395/395 一致／`GAME_VERSION`・`BUILD_NO`・`CACHE` 一致／新規の `data:image/` 埋め込みなし（v1009 と同数 1件・`formation-start-btn` のみ）／JS トークナイザの括弧残り0／QuickJS で全インラインスクリプトの `new Function` パース成功／セーブ保護3関数（`slimSnapshot()`・`loadPartyFromStorage()`・`_saveBlockedByLoadError`）不変／追加した台詞・説明文・リリースノートに「ターン」なし。
- QuickJS 単体テスト（実 `CHAPTERS` Ch14-3 のWAVEデータ・実 `seatGateSpawn`・実 `s2SeatGateCheck`・実 `s2SeatGateOpen`・実 `s2SeatGateOnMoveEnd`・実 `damageWall`・実 `getUnitAt`／`followerActive`／`freeUnitsAct` の対象抽出 使用）:
  - ① 開始時: 編成メンバー・ゲスト（f26）・放浪者を含む他の味方全員が `_seatGateHidden = true` になり、カイト（`s1`）・ヴァルハルト（`f11`）の2人だけが `free: false`・`_seatGateActor = true` で `(2,8)`／`(5,8)` に置かれる。編成に s1/f11 が居る場合もゲスト `s1_guest`/`f11_guest` の場合も重複ゼロで、不在ならゲスト生成される。
  - ② 障壁破壊不可: `_seatGate: true` の障壁に `damageWall(w, 3)` しても HP は 3 のまま減らず、`state.terrain` からも消えない。`_seatGate` の無い通常障壁は ダメージ1で `3 → 2`・続くダメージ2で除去、と従来どおり。
  - ③ Step 0 → Step 1: カイトを `crestmark (1,7)` に置くと `_seatGateStep = 1`・`kaito._seated = true` になり、`setPlayerReady(true)` で操作へ戻る（`proceedToEnemyTurn` 先頭の席門フェイズガードはソース上で確認）。続けてヴァルハルト（`free: false`）がドラッグ対象（`charBaseId === 'f11'`）になる。
  - ④ 扉開閉演出＆復帰: ヴァルハルトを `guardianmark (6,7)` に置くと、`y=5` の障壁が `(3,4) → (2,5) → (1,6) → (0,7)` の順で（`renderTerrain` 呼び出しと `sleep(180/180/180/220)` を挟んで）消え、`_s2GateOpen = true`、`f11`（およびゲスト `s1`）の `free` が元の値（`true`／編成カイトは `false`）へ復帰し、`_seated` が解除され、隠れていた味方全員の `_seatGateHidden` が解除され、主役2人と被る味方は被りなしで空きマスへ戻る。
  - ⑤ 回帰なし: 通常戦闘の `freeUnitsAct`（`_seatGateHidden` なし）は従来どおり動作。Ch6-6／Ch7-6／Ch8-5 の `_ceremony` と通常障壁は変更前と同じ結果。
- ※環境に Node.js がないため `node --check` は未実施（代わりに QuickJS 構文検査＋動作テストを実施）。
