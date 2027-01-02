# リリースノート 1.100（BUILD 1100）— リエル幻獣召喚の攻撃力倍率 ×4.0（510 / 680・ホーク基準）

- 日付: 2027-01-02
- 版: `1.100.688837`（`BUILD_NO = 1100`）
- 修正: **Pickleが修正**
- 注意: **`node --check` は未実施**（Node.js 未導入・Python `quickjs` で構文と実関数を検証）
- ベース: `main` の `1866d3c2c997559c5caad123bcc16b6559abd440`（`1.099.473821` 公開コミット）

## 概要
リエル（`f1`）の幻獣召喚の攻撃力倍率を **×2 → ×4.0** に引き上げました。通常4種（火/氷/雷/風）は **510**（ホーク `f8` の期待値 508 基準）、覚醒時の光幻獣（40%）は **680**（水着ミコト相当）です。

## 変更点
1. **`freeUnitsAct()` の `baseId === 'f1'` 分岐（`index.html` L19300 付近）**
   - 変更前: `power: Math.round(a.atk * (kind === 'light' ? 2.0 : 1.5) * 2)`
     - 通常4種: `85 × 1.5 × 2 = 255`
     - 光幻獣: `85 × 2.0 × 2 = 340`
   - 変更後: `power: Math.round(a.atk * (kind === 'light' ? 2.0 : 1.5) * 4.0)`
     - 通常4種: `85 × 1.5 × 4.0 =` **510**（ホーク `f8` 期待値 508 基準）
     - 光幻獣（覚醒時40%）: `85 × 2.0 × 4.0 =` **680**（水着ミコト相当）
   - 理由コメント（`// 1.100 (Pickleが修正): ...`）を添えた。
2. **不変**
   - トランス時（`_trance`）・`freeHit` の `FREE_HIT_MULT = 3.4`・幻獣HP（`maxHp × 1.2`）・他キャラ・`data/str_jp.json` は一切変更なし。
   - 参加者スキル側（`executeParticipantSkill` の `summon_esper` 分岐）の同文は、放浪者 f1 が通らない経路のため brief どおり未変更。
3. **版メタデータ**
   - `GAME_VERSION` / `_I18N_VERSION` / `?v=` 4箇所を `1.100.688837` に、`BUILD_NO` を `1100` に更新。
   - `sw.js` のヘッダコメント・`CACHE`・`BUILD_NO` を更新。`docs/RELEASE_NOTES.md` 先頭に1行追記、本ファイルを新規作成。

## 検証（Python quickjs・Node.js 未導入のため node --check は未実施）
- `index.html` インライン script・`sw.js` の構文 OK、`<div>` 開閉 426/426、`closeSettings()`「閉じる」無傷。
- 実コードの f1 分岐を QuickJS で実行: 通常4種（火/氷/雷/風）すべて `state.esper.power === 510`、覚醒＋光幻獣で `state.esper.power === 680`。
- 幻獣HP（`Math.round(maxHp * 1.2)`）・`FREE_HIT_MULT = 3.4`・`data/str_jp.json`（10471キー）不変を確認。
