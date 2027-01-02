# リリースノート 1.102（BUILD 1102）— f20〜f25 本物の範囲・ガリィ50%凍結・範囲攻撃の同時ヒット化（Promise.all）・ファラ/ミカ倍率同期

- 日付: 2027-01-02
- 版: `1.102.618407`（`BUILD_NO = 1102`）
- 修正: **Pickleが修正**
- 注意: **`node --check` は未実施**（Node.js 未導入・Python `quickjs` で構文と実関数を検証）
- ベース: `main` の `765875935bc13b1e7046d65168b90f26a7595b1c`（`1.101.734926` 公開コミット）

## 概要
1. 放浪者 `f20〜f25`（レイア／ファラ／ミカ／ガリィ／カリオストロ／プレラーティ）の挙動を、説明文・`SKILL_PATTERNS` どおりの「本物の範囲・効果」へ統一。
2. ガリィ（`f23`）に命中時50%の凍結付与（`freezeChance: 0.5`）を追加。
3. 範囲攻撃を `Promise.all` で同時ヒット化（f3／f10／f11／f13／f20〜f25）。
4. ファラ（`f21`）・ミカ（`f22`）の倍率を1.099決定の放浪者実倍率（0.29×4／0.41×3）へ同期。プレラーティ（`f25`）は1.3→1.6。

## 変更点
1. **`freeUnitsAct()` の f20〜f25 分岐（`index.html` L19707 付近）**
   - 旧: 簡易 `RP`（マンハッタン距離＋単体）で、十字3マスの技が斜めに当たり、周囲8マスの技が4マス・単体・凍結なしになっていた。
   - 新: `skillPatternOf(a).getCells(a.x, a.y)` の実セル集合で範囲を判定し、範囲内の生存敵**全員**へ攻撃。
   - 移動は `freeMoveToSkillRange(a, nearest, RP.steps, 1)` で「`getCells` が最寄りの敵を捉えるマス」へ寄る。射撃判定も移動後の `getCells(a.x, a.y)` に生存敵が1体以上いるかで行う。
   - ダメージは既存の `freeHit()` をそのまま使用（`FREE_HIT_MULT = 3.4`・クリティカル・属性相性・`landHit`・`napeMitigationMult` 除外・`applyOnHitTraits`）。
   - 連撃（`hits`）は1発ごとに `await Promise.all(...)` で「1発目の全員同時 → 2発目の全員同時」。
2. **6人それぞれの本物の範囲・倍率**
   - `f20` レイア: 十字3マス・3連（`mult: 0.5` × 3）。斜めには当たらない。
   - `f21` ファラ: 十字1マス・4連。放浪者実倍率は 1.099 決定の `0.29 × 4 = 1.16`（推定 521）を維持。
   - `f22` ミカ: 十字1マス・3連。放浪者実倍率は 1.099 決定の `0.41 × 3 = 1.23`（推定 519）を維持。
   - `f23` ガリィ: 斜めを含む周囲8マス・`mult: 1.4`。命中した敵に `freezeChance: 0.5` で50%凍結（`tryApplyStatus(e, 'freeze')` → 成功時 `stunT = 1`・`stunKind = 'freeze'`・`addResBonus`・「凍結!」表示。ボスはプレイヤースキル側と同じく除外）。
   - `f24` カリオストロ: 斜めなし十字3マス・`mult: 1.5`。範囲内の生存敵全員に同時ヒット。
   - `f25` プレラーティ: 自分含む周囲8マス（`getCells` どおり）・`mult: 1.6`（1.3→1.6で説明文と一致）。
3. **`SKILL_PATTERNS` の倍率同期（`index.html` L3089〜3094 付近）**
   - `phara_blade`: `mult` 0.65 → **0.29**（`hits: 4` は不変）。
   - `mika_claw`: `mult` 0.7 → **0.41**（`hits: 3` は不変）。
   - 各6パターンへ「1.102 (Pickleが修正)」コメントを追記。
   - EXTRA敵版（`c: 'f21'` は `p: 'cross'`／`c: 'f22'` は `p: 'around'`）は `buildExtraEnemy` が `enemy.pattern` 側で構築し、敵攻撃は `getEnemyAttackCells` の `enemy.pattern` と敵ATK式で計算するため `SKILL_PATTERNS` の mult は参照されない（影響なし）。
4. **範囲攻撃の同時ヒット化（`Promise.all`）**
   - `f3` ガルフ「大地砕き」（`victims`）: 逐次 `await freeHit` ループ → `Promise.all`。
   - `f10` 水着プリム「爆風」（`splash`）: 同上。
   - `f11` ヴァルハルト「着地の衝撃」（`splash`）: 同上。
   - `f13` 水着ミコト「飛沫」（`splash`）: 同上。
   - `f20〜f25`: 同一ヒット内の複数敵を `Promise.all` で同時着弾（連撃は `for (let h...) await Promise.all(...)`）。
   - `freeHit` は最初の `await sleep(280)` まで同期実行で、着弾・`landHit`・`addCombo`・`renderUnits` は順番に処理され、複数敵の同時ヒットでもコンボ加算・描画は壊れない。
5. **AI評価（`FREE_ACT_PROFILE`）同期**
   - `f20〜f25` のコメントを本物の範囲へ同期。`f25` の `mult` を 1.3 → **1.6**。
   - `f20`（1.5）・`f21`（1.16）・`f22`（1.23）・`f23`（1.4）・`f24`（1.5）の `mult` は維持。
6. **版メタデータ**
   - `GAME_VERSION` / `_I18N_VERSION` / `?v=`（4箇所）を `1.102.618407`、`BUILD_NO` を `1102` に更新。`sw.js` のヘッダコメント・`CACHE`・`BUILD_NO` を更新。
   - `docs/RELEASE_NOTES.md` 先頭に1行追記、本ファイルを新規作成。`data/str_jp.json`・`commands.html` は不変。

## 検証（Python quickjs・Node.js 未導入のため node --check は未実施）
- `index.html` インライン script・`sw.js` の構文 OK、`<div>` 開閉 426/426、`closeSettings()`「閉じる」無傷。
- 実関数 `freeUnitsAct()` + 実 `freeHit()`（QuickJS）で検証:
  - `f24` カリオストロ: 斜めなし十字3マス内の敵2体に同時ヒットし、斜め(1,1)の敵には当たらない。
  - `f20` レイア: 十字3マス内の敵複数に3連ヒット、斜めには当たらない。
  - `f23` ガリィ: 斜めを含む周囲8マスの敵全員に同時ヒット、`freezeChance: 0.5` で凍結が付与（乱数固定で付与／非付与の両方）。
  - `f25` プレラーティ: 斜めを含む周囲8マスの敵全員に `mult: 1.6` で同時ヒット。
  - `f21` ファラ・`f22` ミカ: 十字1マスのみ（斜めNG）で、実倍率が `0.29×4`（推定521）／`0.41×3`（推定519）を維持。EXTRA敵版（`p:'cross'`/`p:'around'`）は不変。
  - `f3`・`f10`・`f11`・`f13`: 範囲同時ヒット（`Promise.all`）で例外なく複数敵全員に命中・コンボ加算・描画。
