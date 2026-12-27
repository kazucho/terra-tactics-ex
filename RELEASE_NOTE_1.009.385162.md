# Release Note: v1.009.385162

## お助けヴァルハルトの兄弟連携「双剣の誓い」対応（Pickleが修正）

Chapter 14-1 などで編成外のお助けゲストとして参戦するヴァルハルト（`f11`、`_allyGuest`、`放浪` バッジ）が、カイト（`s1`）と敵を挟んで跳躍しても兄弟連携「双剣の誓い」が発動しなかった。原因は `PAIR_LINK_DEFS` の `brothers`（`s1×f11`）に残っていた `partyOnly: true` で、両名とも編成（`state.partyIds`）にいることを必須にしていた。木村さんの指示「お助けでも、ペア技あってよいのでは？ お助けで、ランスロットとガウェイン出してたよね確か」を受け、`1.009` では `brothers` の `partyOnly` を外し、Ch8クリア後なら編成外のお助けゲストのヴァルハルトでも、盤上に生存中のカイトがいれば「双剣の誓い」を発動するようにした。

### 1. 兄弟連携 `brothers` の `partyOnly` 解除

- `PAIR_LINK_DEFS`（`index.html` L1615、契約コメント L1606–1611）: `{ a: 's1', b: 'f11', kind: 'brothers', unlock: 8, partyOnly: true }` → `{ a: 's1', b: 'f11', kind: 'brothers', unlock: 8 }`
- 双星 `twin`（`f30×f31`）は従来どおり `partyOnly` なし。`pairPartnerUnit` は `partyOnly` の無いリンクでは編成（`state.partyIds`）を問わず相方を返すため、かばい合い `pairCoverAdjust`（`applyLethalGuards` 経由）も編成外のお助けゲスト・ストーリー参戦と整合する（例外なしで動作を QuickJS で確認）。

### 2. `freeUnitsAct` の f11（ヴァルハルト）ブロックの発動条件

- L16542: `if (_f11Bro && pairLinkActive(_f11Bro) && pairInParty(a) && _f11Kaito && pairInParty(_f11Kaito))` → `if (_f11Bro && pairLinkActive(_f11Bro) && _f11Kaito)`
- Ch8クリア後（`pairLinkActive`）＋盤上に生存中のカイト（`s1`）がいれば、編成（`partyIds`）に関係なく、カイトと敵を挟める跳躍先（`brothersOathSpot`）を最優先で探す。お助けゲストのヴァルハルト（`_allyGuest`、`partyIds` に `f11` なし）でも発動する。
- 二重発動防止（`pairEndpointLink` が `kind === 'brothers'` を除外し、ヴァルハルト側からのみ発動）は `1.008` のまま維持（L1643–1648・L1657 に `1.009 (Pickleが修正)` の注記を追加）。双星 `twin` は従来どおり。
- 演出・倍率は `1.008` と同じ: 「双剣の誓い！」フロート（`tk('s6285')`、`#fde68a`、17px、2000ms）＋`playSE('cutin')`、天覇ダイブ ×1.25（1.5→1.875）、着地の衝撃 0.6 は従来どおり。

### 3. 説明文・コメント同期

- `JOB_CLASSES.crimsondragoon.desc`（L1232）: 「Chapter 8クリア後、カイトと両名を編成すると、」→「Chapter 8クリア後、カイトが盤上にいると（お助けゲストでも）、」に更新。
- `SKILLS.tenha_dive.desc`（L3028）: 「Chapter 8クリア後、カイトと両名を編成するとカイトと敵を挟める位置へ跳び」→「Chapter 8クリア後、カイトが盤上にいると（お助けゲストでも）カイトと敵を挟める位置へ跳び」に更新。
- 関連コメント（L1452・L1606–1611・L1643–1648・L1657・L16537–16542）に `1.009 (Pickleが修正)` を追記。

### 4. バージョン

- `index.html`（L5472・L5481）: `GAME_VERSION = '1.009.385162'`、`BUILD_NO = 1009`
- `sw.js`: `CACHE = 'terra-tactics-ex-1.009.385162'`、`BUILD_NO = 1009`

### 5. 検証（Python + QuickJS）

- 静的検証: `<body>` 内 `<div>` 開閉 395/395 一致／`GAME_VERSION`・`BUILD_NO`・`CACHE` 一致／新規の `data:image/` 埋め込みなし（v1008 と同数 1件・`formation-start-btn` のみ）／JS トークナイザの括弧残り0／QuickJS で全インラインスクリプトの `new Function` パース成功／セーブ保護3関数（`slimSnapshot()`・`loadPartyFromStorage()`・`_saveBlockedByLoadError`）不変／追加した台詞・説明文・リリースノートに「ターン」なし。
- QuickJS 単体テスト（実 `CHAPTERS`・実 `freeUnitsAct`・実 `brothersOathSpot`・実 `pairEndpointLink`・実 `pairCoverAdjust` 使用）:
  - Ch8クリア後＋お助けゲストのヴァルハルト（`f11`、`partyIds` に `f11` なし、`_allyGuest: true`）＋盤上に生存カイト（`s1`）で、`brothersOathSpot` がヒットし、「双剣の誓い！」フロート＋`cutin` SE＋天覇ダイブ ×1.25（1.875）が発動。
  - Ch8未クリアではゲストでも通常フォールバック ×1.5 のままで発動しない。
  - カイト側（`pairEndpointLink`）では引き続き `brothers` を返さない（二重発動ゼロ）。`twin` は従来どおり。
  - `pairCoverAdjust` が例外なく動く（`partyOnly` 解除後は編成外のゲスト・カイト間でも相方として肩代わりが成立）。
- ※環境に Node.js がないため `node --check` は未実施（代わりに QuickJS 構文検査＋動作テストを実施）。
