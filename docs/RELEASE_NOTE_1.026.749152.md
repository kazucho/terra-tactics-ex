# 1.026.749152（2026-12-29、Pickleが修正）

- ※この版は公開済みです（木村さんの承認を得て公開しました）。

## 変更点（2段崖を崖上3行化：Ch21・Ch27・Ch31、木村さん承認 #14372）

`v1025`（公開済み `1.025.638294`）をベースに、Ch21 竜の断崖・Ch27 泉への階段・Ch31 円卓の丘・石段（W4 古竜戦を除く）の2段崖を、すべて **崖上3行（`y=0〜2`）／壁行 `y=3`／麓 `y=4〜9`** に揃えた。`v1025` の全内容（Season 3 領主・腹心固有技、Ch26/30/32 の3段崖、`sw.js` の `commands.html` 除外・`/data/` ガード）はそのまま継承。`data/str_jp.json`・`data/novel_jp.json`・`assets/` は v1025 とバイト一致（無変更）。

### 地形の変更（対象3章）

| 章 | 地形 | 頂上 / 壁行 / 麓 | 石段2列＋崖壁6列 | 岩 / 泉 / 石碑 | 適用 WAVE |
|---|---|---|---|---|---|
| Ch21 竜の断崖（`chapterIndex 20`） | 2段崖（崖上3行） | `y=0〜2` / `y=3` / `y=4〜9` | `y=3` に1列整列 | 岩 `y=5〜6`・泉 `y=8` | W1〜W6 の全6 |
| Ch27 泉への階段（`chapterIndex 26`） | 2段崖（崖上3行） | `y=0〜2` / `y=3` / `y=4〜9` | `y=3` に1列整列 | 岩 `y=5〜6`・泉 `y=8`・石碑 `(3,6)` 維持 | W1〜W5 の全5 |
| Ch31 円卓の丘・石段（`chapterIndex 30`） | 2段崖（崖上3行） | `y=0〜2` / `y=3` / `y=4〜9` | `y=3` に1列整列 | 岩 `y=5〜6`・泉 `y=8` | W1〜W3・W5（W4 古竜戦は地形なしのまま） |

- `cliffSpecForWave(ci, wi)`：Ch21（`ci === 20`）・Ch27（`ci === 26`）・Ch31（`ci === 30 && wi !== 3`）を `topRows: [0, 1, 2], midRows: [], wallRows: [3], rockRows: [5, 6], springRows: [8]` に更新（Ch26/Ch30/Ch32 の3段崖は無変更）。
- `randomizeSeason3PlusTerrain()`：Ch21 専用分岐（`isCh21`）を撤去し、Ch21 も `cliffSpecForWave` を通る一本化。石段列は従来どおり左ゾーン `x=0〜3` と右ゾーン `x=4〜7` から1列ずつ（必ず別列）毎戦ランダム。
- `CHAPTERS`：Ch21・Ch27・Ch31 の waves `terrain` を新しい段構成（崖上 `highland` 24＋壁行 `highland_wall` 6＋石段 `highland_stairs` 2）に更新（岩・泉・石碑の個数と位置は維持、Ch31 W4 は terrain なしのまま）。
- **敵の初期配置は1体も動かさない**：3章とも敵はすべて `y=0〜2` にいて壁行 `y=3` に重なる敵は0体（Ch21/27/31 の退避件数は 0）。`cliffEvacuateEnemies` は従来どおり残置。
- **崖上3行でも既存の高さ判定はそのまま**（`highland` 判定はバイナリ）：崖上（`y=0〜2`）は与ダメージ×1.15・弓/杖の射程+1・崖上→麓の近接不可、石段は `y=3` の2列のみで上下移動可、崖壁は壊れない。Ch21 残滓の竜の高空離脱→降下（`ch21DragonLandingCell`）は麓 `y>=4` に着地する。
- **版メタデータ**：`GAME_VERSION = '1.026.749152'`・`BUILD_NO = 1026`・`_I18N_VERSION = '1.026.749152'`（＋コメントの `?v=`）。`sw.js` は `CACHE = 'terra-tactics-ex-1.026.749152'`・`BUILD_NO = 1026`（版名/ビルド番号以外 v1025 とバイト一致、`commands.html` 除外行・`/data/` ガード維持）。

## 検証

- `data/str_jp.json`：9,885キー・非文字列0・v1025 とバイト一致。`data/novel_jp.json`・`assets/` も v1025 とバイト一致。
- `<div>` 開閉 399/399（`index.html`）、`closeSettings`「閉じる」ボタン・`settings-modal` 無傷、`data:image/` 1件不変。
- **QuickJS 構文エラー0**（全インライン script 2本。Node.js 不在のため `node --check` は未実施）。
- **QuickJS 崖・石段テスト**（`test_cliff_1026.py` ALL OK・1,818項目）：
  - 対象6章 全39 WAVE（Ch21 6・Ch26 5・Ch27 5・Ch30 5・Ch31 4・Ch32 6）× 10シード `loadWave()`：例外0・地形重複0・敵/味方/石碑が `highland_wall` に重なる件数0・全敵が崖上（`highland`）に載る・BFS で最下段から全非障害マスと全敵マスへ到達100%・石段の上下隣接移動可・崖壁は両側から進入不可・シードごとに石段列が変わる。
  - 段構成：Ch21/Ch27/Ch31＝highland 24＋崖壁6＋石段2（壁行 `y=3`）、Ch26/Ch30＝highland 32＋崖壁12＋石段4、Ch32＝highland 40＋崖壁12＋石段4。岩・泉・石碑の個数は元のまま（岩 `y=5〜6`・泉 `y=8`・石碑 `(3,6)`）。Ch31 W4 は地形なし・`cliffSpecForWave(30,3) === null`。
  - 敵退避：Ch21・Ch27・Ch31 は壁行 `y=3` に初期敵が0体、退避件数 **0**（敵座標は v1025 と完全一致）。Ch26/Ch30 の3段崖は従来どおり退避あり（Ch26 W1〜W5・Ch30 W1〜W5）。
  - 高さ判定：`highland_wall` は `isBlockingTerrain` 真・`damageWall` 不破壊（「0」表示）／`wallReachThrough` は弓・槍のみ真／崖上→麓の近接不可（弓は可）／崖上で与ダメージ×1.15・弓/杖の射程+1／石段 `y=3` 経由の隣接移動は可、石段を経ない地面→崖上は不可／`wallBetween` は壁列で `highland_wall`、石段列は壁なし。
  - 固定座標：Ch27 W5 バン `(4,1)`／Ch31 W5 ドラン `(4,1)`／Ch21 W6 ジェイブ `(4,1)`・Ch21 W5 残滓の竜 `(4,0)` 維持。
  - チャプターゲート：Ch16/Ch17/Ch23/Ch25/Ch28/Ch29（と Ch1〜16・EXTRA/エンドレス/チュートリアル）では崖を追加しない。
- **Ch17〜32 全82 WAVE × 5シード `loadWave()`**（410回）：例外0・地形重複0・敵/味方の障害重なり0・孤立0・岩泉個数一致。
- **v1025 回帰**：CHAPTERS の差分は Ch21/26/27/30/31/32 の waves `terrain` のみ（Ch21 は6 WAVE とも terrain 以外不変、Ch1〜16・Ch25・Ch28 はバイト一致）。差分関数は `cliffSpecForWave` と `randomizeSeason3PlusTerrain` のみ（新規関数なし）。無変更関数（`enemyFullCounterIntercept`・`attrWallPickCells`・`highlandMoveAllowed` ほか）は v1025 とバイト一致。
- **プレビュー PNG**：Ch21 W1（seed42 の実 `loadWave` 結果）の崖上3行盤面を `downloads/terrain/v1026_ch21_3row_preview.png` に書き出し。

※この版は公開済みです（木村さんの承認を得て公開しました）。
