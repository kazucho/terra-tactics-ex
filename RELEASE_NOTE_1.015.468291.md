# Release Note: v1.015.468291

## ゲスト不発時のスキルカットイン・スキル名表示の修正（Pickleが修正）

### 1. 目的と背景

ストーリーでゲスト参戦するキャラ（ガルバン等、専用プロファイルを持たない汎用放浪者行動）は、スキル判定に外れて「スキル不発…」で戻ったあと、フォールバックの隣接一撃（0.5倍）を撃つ。従来この一撃で `freeCutinGate(a, a.skillName, 0.3)` と `freeHit(a, nearest, 0.5, a.skillName)` を呼んでいたため、スキルが不発なのにカットインが出て、敵の上に自分のスキル名（ガルバンなら「雷槍・三連柱」、進化形名は「雷槍・三連柱・極」）まで表示されていた。

木村さんの言葉：「通常攻撃って、いちいち文字出さないで」

### 2. 変更内容（index.html）

- **`freeUnitsAct()` 汎用放浪者フォールバック（index.html・1.015 (Pickleが修正)）**：スキル不発（`fired === false`）で隣接一撃へ落ちる分岐から `await freeCutinGate(a, a.skillName, 0.3);` を削除し、`await freeHit(a, nearest, 0.5, a.skillName);` を `await freeHit(a, nearest, 0.5, '');` に変更。不発のフォールバック一撃は通常攻撃として扱い、スキルカットインもスキル名フロートも出さない。専用プロファイル（f1〜f25）の行動、`brothersOathSpot`、`extraRewardDrop`、セーブ保護関数は無変更。契約コメントにも 1.015 (Pickleが修正) を追記。
- **`freeHit()` のフロート表示整形（index.html・1.015 (Pickleが修正)）**：ラベルが空（`!label`）のときに先頭の余計な半角スペースが入らないよう、`const _flText = `${label ? `${label} ` : ''}-${lhF.reacted ? lhF.dealt : dmg}${crit ? ' CRIT!' : ''}`;` を組み立ててから `showFloatingText(enemy.x + (enemy.size || 1) / 2, enemy.y + 0.1, _flText, '#fcd34d', '15px')` を呼ぶ形に変更。ラベルが非空の既存呼び出し（例「天覇ダイブ」）の出力は従来と完全に同一（`天覇ダイブ -数字`）。ラベルが空のときは `-数字`（会心時は `-数字 CRIT!`）で、先頭スペースは入らない。

### 3. バージョン

- `index.html`: `GAME_VERSION = '1.015.468291'`、`BUILD_NO = 1015`
- `sw.js`: `CACHE = 'terra-tactics-ex-1.015.468291'`、`BUILD_NO = 1015`

### 4. 検証（Python + QuickJS・実関数使用）

- 静的検証: `<body>` 内 `<div>` 開閉 399/399（v1014 と同数）／`closeSettings()` の「閉じる」ボタン健在／`GAME_VERSION`・`BUILD_NO`・`CACHE` 一致／新規の `data:image/` 埋め込みなし（1件・`formation-start-btn` のみ）／JS 括弧残り0／QuickJS で全インラインスクリプトの `new Function` パース成功／追加した文言・新リリースノートの禁忌語検査 0件。
- QuickJS 単体テスト（実関数使用）:
  - ゲスト参戦キャラ（汎用放浪者、例：ガルバンのゲスト `f26_guest`）がスキル不発（`fired === false`）で隣接通常一撃へ落ちたとき、`freeCutinGate` が呼ばれず、`freeHit` に `label === ''` が渡り、フロート文字が `-${dmg}`（会心時は `-${dmg} CRIT!`、先頭スペースなし）になること。
  - `label` が非空（例：`'天覇ダイブ'`）の既存 `freeHit` 呼び出しでは従来どおり `'天覇ダイブ -${dmg}'` が出ること（v1014 と同一文字列）。
  - v1014 では同じ不発経路で `freeCutinGate` が `a.skillName` 付きで呼ばれ、`freeHit` に `a.skillName` が渡り、敵の上にスキル名が表示されていたことの再現。
- ※この版は公開済みです（木村さんの承認を得て公開しました）。
- ※環境に Node.js がないため `node --check` は未実施（代わりに QuickJS 構文検査と動作テストを実施）。
