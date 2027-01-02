# リリースノート 1.098（BUILD 1098）— 属性壁 全6章・29 WAVE shape作り分け＆Ch29予告統合＋属性壁HP満タン3

- 日付: 2027-01-02
- 版: `1.098.941268`（`BUILD_NO = 1098`）
- 修正: **Pickleが修正**
- 注意: **`node --check` は未実施**（Node.js 未導入・Python `quickjs` で構文と実関数を検証）
- ベース: `main` の `5fb80e6a3a4f588893750daa27636d135c44f3eb`（`1.097.725604` 公開コミット）

## 概要
属性壁（`attrWall`）を全6章・29 WAVE でステージ名と物語文脈に合わせて作り分けました（横壁・縦壁・ボス囲み・柱）。
予告セリフと発動テキストを形（壁／柱）と属性で完全一致させ、Ch29 のWAVE開始予告を統合し、
Ch24 で発覚した「属性壁が1段階壊れた状態で出る」不具合（設置 `hp: 2`）を満タン `hp: 3` へ修正しました。

## 変更点
1. `attrWallPickCells(rule, ev)` に `shape` を実装（予告座標の事前確定 `state._attrWallNextCells`／`_attrWallNextTurn` は完全維持）
   - `row`（横壁・3〜4マス連続）: 盤面中央寄り（y 2〜7）の連続する横 `cnt` マス。幅8に対して必ず通り道（空きマス）を残して完全封鎖しない。既存地形・随行 `followerAt` を回避し、連続が取れない場合は中央寄りの空きマスへフォールバック。
   - `col`（縦壁・3〜4マス連続）: x 1〜6・y 2〜7 の連続する縦 `cnt` マス（既存地形・随行を回避）。
   - `ring`（ボス周囲・3〜4本）: `attrWallCenterEnemy(rule)` の `attributeWallRingCells(cx, cy, 1, 2)` から `cnt` 本（不足分は空きマスで補充）。ボス不在時は `rule.fallbackShape`（未指定は `pillars`、Ch29 W5 は `row`）へフォールバック。
   - `pillars`（散発の柱・3本）: 従来どおり中央寄りの空きマスからランダムに `cnt` 本。
   - `element === 'dark'`（闇の帳）: 従来どおり生存・未封印・耐性なし味方から `cnt` 体（不足時は空きマス）を選ぶ名封じを維持。
2. `attrWallEventAt(rule, turn)` が `shape: rule.shape || 'pillars'` を必ず返す。`attrWallShapeOf(rule, ev)`／`attrWallFireMsgFor(element, shape)` を追加。
3. 全6章・29 WAVE の `attrWall`（各章の既存 `element`／`elements`／`schedule` は維持。旧 `warnTwo` は全廃）

| 章 | WAVE | 属性 | count | period | 備考 |
| --- | --- | --- | --- | --- | --- |
| Ch18 炎 | 城塞の門 (W1) | fire | 3 | 3 | |
| Ch18 炎 | 炎の回廊 (W2) | fire | 3 | 3 | |
| Ch18 炎 | 熔ける橋 (W3) | fire | 4 | 3 | |
| Ch18 炎 | 不死鳥の間 (W4) | fire | 4 | 2 | |
| Ch18 炎 | 律する炎 (W5) | fire | 4 | 2 | 中心:レイチェル |
| Ch19 氷 | 氷結の浜 (W1) | ice | 3 | 3 | |
| Ch19 氷 | 海峡の氷橋 (W2) | ice | 4 | 3 | |
| Ch19 氷 | 吹雪の坩堝 (W3) | ice | 3 | 2 | |
| Ch19 氷 | 氷城の前 (W4) | ice | 4 | 2 | 中心:グレイシア |
| Ch19 氷 | 凍てつく心臓 (W5) | ice | 4 | 2 | 中心:スパイク |
| Ch20 雷 | 嵐の草原・西 (W1) | thunder | 3 | 3 | |
| Ch20 雷 | 雷鳴の丘 (W2) | thunder | 3 | 3 | |
| Ch20 雷 | 草原の中央 (W3) | thunder | 3 | 2 | |
| Ch20 雷 | 雷壁の陣 (W4) | thunder | 4 | 2 | |
| Ch20 雷 | 雷霆のアマゾネス (W5) | thunder | 4 | 2 | 中心:アイリーン |
| Ch22 雷/炎/闇 | 灰の回廊・入口 (W1) | thunder | 3 | 3 | |
| Ch22 雷/炎/闇 | 炎の道 (W2) | fire | 3 | 3 | |
| Ch22 雷/炎/闇 | 炎の回廊 (W3) | thunder/fire | 3 | 2 | |
| Ch22 雷/炎/闇 | 深淵の祭壇 (W4) | dark | 3 | 3 | |
| Ch22 雷/炎/闇 | 魂を刈る者 (W5) | schedule(雷/炎/闇) | 3 | schedule(cycle 5) | |
| Ch24 炎/氷/雷/闇 | 禁じられた門・前庭 (W1) | fire | 4 | 3 | |
| Ch24 炎/氷/雷/闇 | 七言の階段 (W2) | ice | 3 | 3 | |
| Ch24 炎/氷/雷/闇 | 封印門・守護の広間 (W3) | thunder | 4 | 2 | |
| Ch24 炎/氷/雷/闇 | 門前・最後の言葉 (W4) | fire/ice/thunder | 4 | 2 | |
| Ch24 炎/氷/雷/闇 | 封印門の守護者 (W5) | dark | 3 | 3 | |
| Ch29 3色 | 封印の間 (W2) | fire/ice/thunder | 3 | 2 | |
| Ch29 3色 | 最初の円卓・記憶の戦い (W3) | fire/ice/thunder | 3 | 2 | |
| Ch29 3色 | 禁書の影・暴食の邂逅 (W4) | fire/ice/thunder | 3 | 2 | |
| Ch29 3色 | 暴食の試練・マーリンの対面 (W5) | fire/ice/thunder | 4 | 2 | 中心:マーリン（記憶） ボス不在時:row |

> 注: Ch29 は W1「禁書庫・入口」に属性壁が無く、属性壁を持つのは W2「封印の間」〜W5 の4 WAVE（計29 WAVE）。計画の「禁書庫・入口: pillars」は実データの W2「封印の間」に適用。

4. 予告セリフ（`attrWallWarnMsgFor`）を `ev.shape`・`ev.element` で一致（旧「二つ、足元に気をつけて」と `warnTwo` は撤去）
   - `dark`: 「……次、闇の帳が広がります。名を封じられないように」
   - `row`: 「……次、〔炎/氷/雷〕の壁が横に走ります。分断されないように」
   - `col`: 「……次、〔炎/氷/雷〕の壁が縦に落ちます。足元に気をつけて」
   - `ring`: 「……次、ボスの周りに〔炎/氷/雷〕の壁が立ち上がります。囲まれないように」
   - `pillars`: 「……次、〔炎/氷/雷〕の柱が立ち昇ります。数本、足元に気をつけて」
5. 発動時の浮遊テキスト（`s3RemakeAttrWallFire` → `attrWallFireMsgFor`）も一致
   - `pillars`: 「炎/氷/雷の柱が立ち昇った」／`row`: 「〜の壁が横に走った」／`col`: 「〜の壁が縦に迫り上がった」／`ring`: 「〜の壁がボスの周りに立ち上がった」
6. Ch29 予告統合
   - `s3RemakeWaveStartWarn()` の Ch17〜24 限定ガードを `wave.attrWall` がある章（Ch29 を含む）で発火するよう修正（attrWall の無い章・既存 Ch17〜24 の他ギミックには副作用なし）。Ch29 は「……次の頁、」の言い回しを維持。
   - `s4WaveStartWarn()`（Ch29専用のWAVE開始予告）は `s3RemakeWaveStartWarn()` へ統合し、二重予告防止のため no-op 化。
   - ターン毎の予告・発動は従来どおり `s4AttrWallCheck()`（`s4RemakeGimmickCheck()` から呼ばれる Ch29 専用）が担当し、Ch29 でも発動＋予告の両方が動くことを QuickJS で実測確認。
7. **属性壁HP修正**: `attributeWallPlace()` の設置HPを `hp: 2` → `hp: 3`（通常壁の満タンHP 3 と統一。Ch24 で発覚した「1段階壊れた状態で出る」不具合を修正）。

## 変更ファイル
- `index.html`: 上記コード＋CHAPTERS の attrWall 29件＋版メタデータ（`GAME_VERSION` `1.098.941268`・`_I18N_VERSION`・`?v=`×4・`BUILD_NO = 1098`）
- `sw.js`: 1〜3行目のみ（コメント・`CACHE`・`BUILD_NO`）
- `docs/RELEASE_NOTES.md`: 先頭に1行追記・`docs/RELEASE_NOTE_1.098.941268.md`: 新規
- 不変: `data/str_jp.json`・`data/novel_jp.json`・`docs/pincer_tactics_novel_season4.md`・`gallery.html`・`commands.html`・`manifest.json`

## 検証（Python quickjs）
- 構文: `index.html` インラインscript・`sw.js` パース OK、`<div>` 開閉 426/426
- 全29 WAVE: `attrWallEventAt` が期待どおりの `shape`/`count`/`element` を返す
- `attrWallPickCells`: `row`（連続横・通り道を残す）／`col`（連続縦）／`ring`（ボス周囲距離1〜2・ボス不在時は fallback）／`pillars`（中央寄り散発・非重複）／`dark`（味方対象）
- 予告文・発動文: `pillars`＝「柱」／`row`・`col`・`ring`＝「壁」が100%一致、旧「二つ」文言なし
- Ch29（`chapterIndex === 28`）: `s3RemakeWaveStartWarn()` と `s4AttrWallCheck()` の予告・発動の両方が動作
- 属性壁の設置 `hp === 3`（`attributeWallPlace` 実関数で確認）
- **`node --check` は未実施**（Node.js 未導入・Pickleが修正）
