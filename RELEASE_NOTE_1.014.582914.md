# Release Note: v1.014.582914

## VS勝利のドロップ100%化・勝利後モーダル表示の修正と、双剣の誓い遠隔発動バグの修正（Pickleが修正）

### 1. VS勝利のドロップ100%化と勝利後モーダル表示（`0.841.175821` から残っていた既存バグ）

VS勝利時、`handleExtraClear()` から `extraRewardDrop(ex.waves[state.waveIndex])` が呼ばれたとき、`buildExtraRun()` の `vsRandom` 分岐が作る WAVE には `reward` が無く、`extraRewardDrop()` 内の `rw.firstReward` で `TypeError` が起きていた。その結果 **ドロップも勝利後モーダルも出ない** まま画面が止まっていた。

木村さん確認済みの仕様：「vsは100%相手キャラの誰かドロップなんだけど…」に合わせ、VS勝利で必ず相手の誰かがドロップし、そのあと勝利結果モーダルが表示されるようにした。

- **`buildExtraRun()` の `vsRandom` 分岐（index.html）**：`generateVsStage()` の各 WAVE を写す `waves: gen.waves.map(w => ({ ... }))` に `reward: { firstReward: null, dropRate: 1.0 }` を追加（各WAVEが報酬WAVE扱い）。これにより VS の唯一の WAVE が `reward` を持ち、`extraRewardDrop()` が `dropRate 1.0` で抽選する。抽選元は `wave.pool || ex.pool` ＝ `ex.pool`（その試合に出現した VS 相手の ID `appeared`）。未所持の相手がいれば未所持から、全員所持済みなら所持者から選んで **レベル+1**。コメントに `1.014 (Pickleが修正)` を追記。
- **`extraRewardDrop(wave)` のガード（index.html）**：冒頭の `const rw = wave.reward;` を `const rw = (wave && wave.reward) || {};` に変更。万一ほかの経路から `reward` の無い WAVE が来ても例外を出さず、従来どおりの既定値（`firstReward` なし・`dropRate` 既定 0.25）で動く。コメントに `1.014 (Pickleが修正)` を追記。
- **VS勝利時の流れ（確認結果・既存処理のまま）**：`handleExtraClear()` の VS 勝利経路（`state.waveIndex === ex.waves.length - 1`・`ex.vsRandom === true`）は、
  1. `state.vsStreakWins` を +1（`vsWins`）
  2. `vsRecordUpdate(vsWins)` → `vsBest`／`vsTitleTier` が更新された時だけ `savePartyToStorage()` の直後に `rotateSaveBackup('VS' + state.vsBest + '記録更新')`（1.013の処理）
  3. `vsMatchEndFx(endLines)`（ゴング＋終了実況＋盤面固定5秒）
  4. `extraRewardDrop(ex.waves[state.waveIndex])` → 100%ドロップ → 未所持なら `ownedIds`／`newIds` へ追加、所持済みなら `state.levels` +1 → `savePartyToStorage()` → `playSummonSequence()`
  5. `startBGM('victory')` → `modalV`（`overlay-modal`）の `hidden` を解除して勝利結果モーダル表示（タイトル `s2085`、称号更新時は `s2086`、未更新は `s2087`、覇者帯画像＋「次の対戦へ」`nextVsBattle()`／「対戦を終える」`endVsStreak()`）
  
  不整合は無し。なお世代バックアップ（1.013）は 2 の記録更新時点で回るため、世代1は「VS N 記録更新」時点（ドロップ反映前）の状態になる。ドロップを含む最新状態は本体セーブに保存される。

### 2. 双剣の誓いの遠隔発動バグ修正（`brothersOathSpot(unit, kaito, enemies)`・index.html・1.014 (Pickleが修正)）

「カイトと敵の間に空白マスや別ユニットがあっても、ヴァルハルトが『双剣の誓い』を発動できてしまう」という木村さんの指摘への修正。

- カイトの隣接判定が `>=`／`<=` になっていたため、カイトが敵と離れていても（例：`ヴ / 敵 / (空) / 敵 / カ` のように間に空白マスがある配置）、挟みが成立したものとして着地マスを返していた。
- カイトが**実際に敵の占有マスに隣接しているときのみ**（`===`）挟み成立とするよう修正：
  - `if (kaito.x >= e.x + sz) tryCell(e.x - 1, kaito.y);` → `if (kaito.x === e.x + sz) ...`
  - `if (kaito.x <= e.x - 1) tryCell(e.x + sz, kaito.y);` → `if (kaito.x === e.x - 1) ...`
  - `if (kaito.y >= e.y + sz) tryCell(kaito.x, e.y - 1);` → `if (kaito.y === e.y + sz) ...`
  - `if (kaito.y <= e.y - 1) tryCell(kaito.x, e.y + sz);` → `if (kaito.y === e.y - 1) ...`
- 敵がカイトと同じ行（または列）の占有範囲内にいるかを見る外側の `>=`／`<` の判定は従来どおり（サイズ2以上の敵の占有マス全体を見るため）。契約コメントと関数内コメントに `1.014 (Pickleが修正)` を追記。
- これにより、間が空いた遠隔配置では `brothersOathSpot()` が `null` を返し、`freeUnitsAct` のヴァルハルトは従来の通常フォールバックの行動へ進む。

### 3. バージョン

- `index.html`: `GAME_VERSION = '1.014.582914'`、`BUILD_NO = 1014`
- `sw.js`: `CACHE = 'terra-tactics-ex-1.014.582914'`、`BUILD_NO = 1014`

### 4. 検証（Python + QuickJS・実関数使用）

- 静的検証: `<body>` 内 `<div>` 開閉 399/399（v1013 と同数）／`closeSettings()` の「閉じる」ボタン健在／`GAME_VERSION`・`BUILD_NO`・`CACHE` 一致／新規の `data:image/` 埋め込みなし（1件・`formation-start-btn` のみ）／JS 括弧残り0／QuickJS で全インラインスクリプトの `new Function` パース成功／追加した文言・新リリースノートの禁忌語検査 0件。
- QuickJS 単体テスト（実関数使用）:
  - `buildExtraRun()`（`vsRandom` 分岐）: 返る各 WAVE が `reward: { firstReward: null, dropRate: 1.0 }` を持ち、`pool` が `generateVsStage()` の `pool` と一致すること（複数シードで確認）。
  - `handleExtraClear()` の VS 勝利: 例外なし／`ex.pool` から 100% ドロップ（未所持なら新規加入＝`ownedIds`・`newIds` 追加、全所持ならレベル+1、乱数 0.999999 でもドロップ）／`savePartyToStorage()` で本体セーブ更新／`playSummonSequence()` 呼び出し（`type: 'new'`／`type: 'levelup'`）／`overlay-modal` の `hidden` 解除で勝利結果モーダル表示（タイトル `s2085`、5連勝時の称号 `s2086` と覇者帯画像、未更新 `s2087`、ボタン `nextVsBattle()`／`endVsStreak()`）／`vsRecordUpdate()` による世代バックアップ更新（`_bak_meta` の世代1ラベル `VS N 記録更新`・旧世代の繰り下がり）と記録未更新時の非ローテーション。
  - `extraRewardDrop({ title: 'dummy' })`（`reward` 未定義）でも例外なしで安全に動作（既定 `dropRate` 0.25 で抽選）。
  - 既存 EXTRA 通常カテゴリの回帰なし: `dropRate` 0.25 の既定抽選（未ヒット時はドロップなし）／`firstReward` の確定ドロップ／`vashBonus`（お助けヴァッシュ無傷で `dropRate` 1.0）／通常カテゴリの `buildExtraRun()` の `reward` 構造（最終WAVEのみ reward、`firstReward`・`dropRate` の引き継ぎ）が v1013 と完全一致（JSON 比較）。
  - `brothersOathSpot(unit, kaito, enemies)`: カイトと敵の間に空白マスがあるケース（`kaito.y === e.y + sz + 1`、および横方向で `kaito.x === e.x + sz + 1`）では `null` を返すこと（v1013 では誤って着地マスを返していたことも確認）／カイトが敵に隣接しているケース（上下左右・サイズ2の敵）では従来どおり着地マス `{ enemy, cell }` を返すこと／跳躍距離4を超える着地候補では返らないこと。
- ※環境に Node.js がないため `node --check` は未実施（代わりに QuickJS 構文検査と動作テストを実施）。
