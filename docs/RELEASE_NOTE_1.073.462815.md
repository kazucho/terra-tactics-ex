# 1.073.462815（2027-01-01、Pickleが修正）

- ベース: `main` の `5a255fd60ced83ac2976fc3530637fc6b1363afe`（`1.072.308517`）。着手時・push直前とも main HEAD 一致。
- 版メタデータ: `GAME_VERSION = '1.073.462815'`、`BUILD_NO = 1073`、`_I18N_VERSION = '1.073.462815'`、`data/novel_jp.json?v=1.073.462815`、sw.js `CACHE = 'terra-tactics-ex-1.073.462815'`・`BUILD_NO = 1073`（差分は1〜3行目のみ）。
- 検証環境: Node.js 未導入のため **`node --check` は未実施**。Python `quickjs` による構文チェック＋実関数テストで検証。
- 変更ファイル: `index.html`・`sw.js`・`docs/RELEASE_NOTES.md`・`docs/RELEASE_NOTE_1.073.462815.md`・`docs/RELEASE_NOTE_1.072.308517.md`（状態行のみ）。`data/str_jp.json`・`data/novel_jp.json`・`gallery.html`・`manifest.json`・`original_art/` は不変。

## 1. 階段上の敵への崖上近接攻撃を許可（`highlandMeleeBlocked`）

- 崖・石段ステージ（Ch21 / Ch26 / Ch27 / Ch30 / Ch31(W4以外) / Ch32）で、崖上（`highland`）の近接攻撃が階段（`highland_stairs`）の敵に届かなかったのを修正。`highlandMeleeBlocked` の条件に `isHighlandStairsAt(target.x, target.y)` の除外を追加。
- これで **崖上⇔階段・崖下⇔階段のどちらからでも近接攻撃OK**（階段にいる側は元々 `highland` に居ないため攻撃可）。**崖上→崖下の近接は従来どおり不可**（「崖の上からは届かない」）、**`highland_wall`（崖壁）は壁判定のまま**（移動・壁越し判定は不変）。
- あわせて他呼び出し元もスキャンし、崖上近接で階段が抜けていた2箇所を同じ規則に揃えた:
  - 味方スキルの対象マス（`targetCells`）: 崖上の近接スキルが階段マスも対象に含める（`isHighlandAt(c.x, c.y) || isHighlandStairsAt(c.x, c.y)`）。
  - 敵の攻撃範囲（`getEnemyAttackCells`）: 崖上の近接敵が階段マスも攻撃範囲に含める（危険枠・敵AIの対象判定も同じ規則）。
- 挟撃（`directHit` 内の `highlandMeleeBlocked`）・通常攻撃（`landHit` 内の `highlandMeleeBlocked`）は共通判定をそのまま使うため自動で許可される。

## 2. 3段崖（Ch26・Ch30・Ch32）の階段2列をバラ配置に

- `randomizeSeason3PlusTerrain()` の石段列決定を、2段崖と同じ「各壁行ごとに左ゾーン(x0〜3)から1列・右ゾーン(x4〜7)から1列をランダムに選ぶ」へ統一（3段崖の「上段＝左ゾーン連続2列 [a, a+1]／下段＝右ゾーン連続2列 [b, b+1]」を撤廃）。
  ```js
  for (const wy of wallRows) {
      stairColsByRow[wy] = [Math.floor(Math.random() * 4), 4 + Math.floor(Math.random() * 4)];
  }
  ```
- 壁行の残り6列は従来どおり `highland_wall`（壊れない崖壁）。`stairBottom`（石段の真下を岩で塞がない）・`cliffEvacuateEnemies`（壁・石段に重なる敵の退避）・BFS 連結性チェック（最大30回引き直し）はそのまま。
- 2段崖（Ch21・Ch27・Ch31）は従来と完全に同じ式（回帰なし）。

## 3. 進撃コラボ EXTRA「壁の向こう側」防衛土壁（`shg:true`）に抜け道

全マス塞がっていた壁行に1マスずつ隙間を開放（各壁行7マス残し・岩/泉/ユニット初期位置と非重複）:

| STAGE | 変更行 | 削除した壁マス | 変更前の空き |
|---|---|---|---|
| S1 破られた壁 | y=6 | `x=2` | y=4 は x=4,5 が空き（変更なし） |
| S2 巨人の群れ | y=6 | `x=3` | y=4 は x=1,5 が空き（変更なし） |
| S3 鎧の巨人 | y=4 / y=5 / y=6 | `x=5` / `x=2` / `x=6` | 3層ジグザグ通路 |
| S4 壁の上の決戦 | y=4 / y=5 / y=6 | `x=3` / `x=6` / `x=1` | 3層ジグザグ通路 |

- 壁は従来どおり巨人（`_nape`）の攻撃・スキル範囲で一撃破壊（99）、味方の攻撃・スキルでは削れない（`wallDirectDamage`／`wallSkillDamage` 不変）。敵スペック・pool・ドロップ・ギミックは不変。

## 4. スキル発動判断（`skillUseful`）が進撃の防衛土壁（`shg`）に空撃ちしていた不具合を修正

- `skillUseful` の壁評価 `return !!(wUse && wUse.type !== 'highland_wall');` に `&& !wUse.shg` が抜けていたため、進撃コラボで「味方では削れない防衛土壁（`shg:true`）」が射程内にあると敵がいなくてもスキルを発動（空撃ち）していた。`return !!(wUse && wUse.type !== 'highland_wall' && !wUse.shg);` へ修正。
- `shg` 土壁のみが射程内・敵なし → `skillUseful = false`（発動しない）／射程内に敵あり → `true`（従来どおり）／通常の壁（`shg` なし）あり → `true`（従来どおり）。

## 5. 検証結果

- QuickJS 構文: `index.html` インライン2本・`sw.js`・`gallery.html` すべて OK（**`node --check` は未実施**・Node.js 未導入のため）。
- `highlandMeleeBlocked`: 崖上→階段＝false（OK）／階段→崖上・崖下＝false（OK）／崖上→崖下（近接）＝true（ブロック維持）／崖上→崖上＝false／崖下→崖上（近接）＝true（従来どおり）／飛翔・竜は常に false。
- 盤面生成200回: Ch26（ci=25）・Ch30（ci=29）・Ch32（ci=31）の各壁行で左ゾーン(0〜3)1列・右ゾーン(4〜7)1列、連続固定が消えて 1列距離2以上のケースが出現、全試行で連結性OK・敵退避OK。2段崖（Ch21・Ch27・Ch31）回帰OK。
- 進撃4ステージ: 各壁行の残り7マス・隙間の座標が岩/泉/敵配置と重複しないこと・味方初期配置と重複しないことを確認。
- `skillUseful`（実関数）: `shg` 土壁のみ射程内・敵なし＝`false`／射程内に敵あり＝`true`／通常の壁あり＝`true`／何もなし＝`false`。
- `<div>` 426/426（ベースと一致）。`data/str_jp.json`・`data/novel_jp.json`・`gallery.html` 不変。
- GitHub Pages ライブ: 更新URL・無傷URLの HTTP 200 & sha256 一致を確認（本文の結果欄参照）。
