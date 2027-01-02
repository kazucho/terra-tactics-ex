# RELEASE NOTE — 1.086.197050

- ビルド: BUILD_NO 1086（前回 1085 / 1.085.558957）
- 日付: 2027-01-02
- 修正: **Pickleが修正**
- 検証: 128 OK / 0 NG
- 注意: **`node --check` は未実施**（Node.js 未導入。Python `quickjs` で構文検査＋実関数テストを実施）

## 変更概要（4点セット）

### ① 3段崖を廃止し、全崖ステージを「2段崖（崖上3行・壁1行）」に統一
- 対象: `cliffSpecForWave(ci, wi)`（`index.html`）。
- 3段崖だった **Ch26（ci 25）・Ch30（ci 29）・Ch32（ci 31）** も、Ch21/Ch27/Ch31 と同じ2段崖へ変更：
  `{ topRows: [0, 1, 2], midRows: [], wallRows: [3], rockRows: [5, 6], springRows: [8] }`
- Ch31 W4（`ci === 30 && wi === 3`）は従来どおり `null`（演出戦・地形なし）を維持。
- 章テンプレートの敵初期配置（Ch26/30/32 はすべて y=0〜2）はそのまま頂上段に収まり、崖壁行 y=3 と重ならない。Ch32 最終ボス「名なしの王」size2 `(4,1)`（占有 y=1〜2）も頂上段内・壁行非重複。
- `cliffEvacuateEnemies`・地形生成（`randomizeSeason3PlusTerrain`）・`highland`/`highland_wall`/`highland_stairs` 描画は `midRows: []` でもそのまま動作。

| 章 | 変更前 | 変更後 |
|---|---|---|
| Ch26（ci 25） | top[0,1] / mid[3,4] / wall[2,5] / rock[6,7] / spring[8] | top[0,1,2] / mid[] / wall[3] / rock[5,6] / spring[8] |
| Ch30（ci 29） | top[0,1] / mid[3,4] / wall[2,5] / rock[6,7] / spring[8] | top[0,1,2] / mid[] / wall[3] / rock[5,6] / spring[8] |
| Ch32（ci 31） | top[0,1,2] / mid[4,5] / wall[3,6] / rock[7] / spring[8] | top[0,1,2] / mid[] / wall[3] / rock[5,6] / spring[8] |

### ② 階段を各壁行 2マス → 3マスに増設
- `randomizeSeason3PlusTerrain` の `stairColsByRow[wy]` を、左ゾーン x=0〜2・中央ゾーン x=3〜4・右ゾーン x=5〜7 から各1列ランダムに選ぶ形へ変更（必ず別列・毎戦ランダム）。
- 壁行（y=3）は `highland_stairs` 3列＋`highland_wall` 5列。Ch31 W4 は対象外のまま。
- 200試行×各崖章で BFS 連結性（麓 y=9 から全非障害マスへ到達可能）・`cliffEvacuateEnemies`（敵の重複ゼロ・盤面内・壁/階段非重複）を確認。

### ③ サポート／ゲスト味方（AI放浪者 `free`）が階段マス（`highland_stairs`）の上で極力止まらない調整
- 共通ヘルパー `roamerAvoidStairs(unit)` / `roamerStairsPenalty(unit, x, y)` を追加（`free` の味方＝ゲスト `_allyGuest`・お助け参戦 `_support`・`_imperial`・`_ceremony` の放浪者が対象）。
- 追加箇所:
  - `bfsFirstStep(unit, target, goalDist, avoidStairsGoal)`：階段ゴールを飛ばして非階段ゴールへの一歩を返す（無ければ `null`）。
  - `freeMoveToward`：非階段ゴールを優先し、階段に立ったまま止まらない。階段しか行き先が無い／動けない場合は止まる（フォールバック）。
  - `freeMoveToSkillRange`：同順位（攻撃・キープ距離の評価が同じ）なら非階段マスを優先。
  - `freeFlee`：同じ距離なら階段を避ける（遠く離れられる階段は許可）。
  - `freeWander`：非階段の方向があればそちらからランダム。
  - f11 ヴァルハルトの `_f11DiveTo`（天覇ダイブ着地点）：階段を避け、非階段の着地点があればそちら（無ければ階段）。
  - f8 ヴァッシュ：距離2ゴールと隣接整形のどちらでも階段を後回し。
  - f15 水着モルガナ：階段へは極力止まらない。
- 攻撃・スキル実行の順位（届く/届かない、キープ距離）は変えない。階段しか候補が無い場合は必ず階段を使う（動けなくならないフォールバック安全設計）。

### ④ 図鑑キャラ詳細で「修練」と「物語（X/3）」を別ボタンに分離
- `enterDisciplineFromDex(id)` は常に `enterDisciplineFormation(id)`（通常修練へ直行）へ変更。
- 図鑑キャラ詳細のボタン群（横並び）で、`discStoryOpen(id)` が真のときだけ **「📖 物語 (X/3)」** ボタンを追加（`X` は `discStoryClearedCount(id)`、ラベルは既存キー `s6325`「物語」を再利用）。クリックで `openDiscStoryModal(id)` を開く。
- `openDiscStoryModal` はミニストーリー1〜3話専用にし、通常修練ボタンを撤去（`とじる` は維持）。
- 報酬（初回 +5 ／ 2回目以降 +3）・覚醒条件（`disciplineCleared`）・進化条件（`evolutionUnlockedOf`）・セーブ形式（`state.discStoryClear`）は一切変更なし。`data/str_jp.json` は不変（新規キー追加なし）。

## 変更ファイル
- `index.html`: 上記①〜④＋版メタデータ（`GAME_VERSION` `1.086.197050`・`_I18N_VERSION`・`?v=`×2・`BUILD_NO = 1086`）。
- `sw.js`: 1〜3行目のみ（コメント・`CACHE = terra-tactics-ex-1.086.197050`・`BUILD_NO = 1086`）。
- `docs/RELEASE_NOTES.md`: 先頭に1行追記。
- `docs/RELEASE_NOTE_1.086.197050.md`: 本ファイル（新規）。
- 不変: `data/str_jp.json`（10,472キー）・`data/novel_jp.json`・`gallery.html`・`commands.html`・`manifest.json`。

## 検証（Python quickjs）
- 128 OK / 0 NG
- 構文: `index.html` インライン script 2本・`sw.js`・`gallery.html` OK。`<div>` 開閉 426/426（ベース一致）。
- ① `cliffSpecForWave` 全崖章・全WAVE（Ch21/26/27/30/31/32）＋非崖章 null、`randomizeSeason3PlusTerrain`＋`cliffEvacuateEnemies` を各崖章200試行。
- ② 各壁行の階段数===3・ゾーン（0〜2/3〜4/5〜7）各1列・必ず別列・岩/泉個数維持・階段真下に岩を置かない。
- ③ ゲストAI（`_allyGuest`/`_support`）の階段回避：`freeMoveToward`・`bfsFirstStep(avoid)`・`freeMoveToSkillRange`・`freeFlee`・`freeWander`・f11 `_f11DiveTo`・f8 ヴァッシュ・f15、および階段しか行き先が無いフォールバック。
- ④ `enterDisciplineFromDex` が常に通常修練へ直行・`discStoryOpen` 真のときだけ「📖 物語 (X/3)」ボタン・`openDiscStoryModal` に通常修練ボタンが無いこと・報酬/条件/セーブ形式の関数がベース完全一致。
- **`node --check` は未実施**（Node.js 未導入）。
