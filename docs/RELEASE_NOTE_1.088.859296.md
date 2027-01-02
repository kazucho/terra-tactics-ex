# RELEASE NOTE — 1.088.859296

- ビルド: BUILD_NO 1088（前回 1087 / 1.087.088619）
- 日付: 2027-01-02
- 修正: **Pickleが修正**
- 検証: 190 OK / 0 NG
- 注意: **`node --check` は未実施**（Node.js 未導入。Python `quickjs` で構文検査＋実関数テストを実施）

## 変更概要（4点セット）

### ① Ch30「日輪の刻」正午バフをエスカノール本人のみに限定
- `s4SunClockCheck()`（`state.chapterIndex === 29`＝Ch30）の対象を、**W5（`wi === 4`）のエスカノール本人**（`e.presetArt === 'sinpride' || e._sunLord`）のみに変更。
- W1〜W4 で炎属性の雑魚全員（`e.element === 'fire'`）に掛かっていた正午バフ ×1.35 を廃止（`targets = []`）。
- 倍率テーブル（1〜2手番 0.85 倍／3〜4 1.0 倍／5〜6 1.35 倍／7以降 0.9 倍）・味方フェーズの浮遊テキスト・`_sunBaseAtk` の基準保存は従来どおり維持。

### ② Ch30 W5 エスカノール（`ch30w5e0`）を周囲攻撃＋吹き飛ばしへ改修
- Ch30 W5「傲慢の試練・日輪の刻」の `ch30w5e0`「エスカノール（記憶）」（`クルーエル・サン`）を **`pattern: "row"` → `"around"`** に変更し、**`effect: "knockback"`** を追加。
- `maxHp: 9100`・`atk: 374`・`cdMax: 2`・`statusResist: 0.3`・`_captain: true` など他ステータスは不変。
- `pattern: "around"` は周囲8マス（高地上の近接補正あり）、命中した味方は通常敵行動処理の `effect === 'knockback'` 分岐（`enemy.effect === 'knockback' && hitAllies.length > 0`）で敵から離れる方向へ1マス吹き飛ばされる（塞がり時は激突ダメージ＋側面へ逃がす既存処理）。横一列 `row` の遠距離焼きにより上下から挟むハメ殺しが成立していたのを解消。

### ③ 記憶の碑（`s3flag`）の盤面見た目を透過石碑画像へ差し替え
- 新規アセット **`assets/8bf830d27a5dfe4d.webp`**（`downloads/monument/stele_transparent.webp`・256×256 RGBA WebP・sha256 先頭16桁の命名規約）を追加。
- `TERRAIN_ART.s3flag` を旧バナー画像（`assets/f8e741ede13c7147.webp`）から新石碑画像へ差し替え（旧アセットはリポジトリに残置）。
- `renderTerrain()` の `s3flag` 専用分岐で、文字枠「碑」の `<span>` の代わりに **`<img src="${tSrc}" ... style="width:92%;height:92%;object-fit:contain;filter:drop-shadow(0 2px 4px rgba(0,0,0,0.65));">`** を描画（`alignItems: 'center'`）。汎用 `tSrc` 分岐は `t.type !== 's3flag'` に限定して専用分岐へ流す。
- `sw.js` は `/assets/` をハッシュ名キャッシュ（`ASSET_CACHE`・新ファイルは初回ネット取得）のまま。キャッシュ方針の変更なし。`index.html` に画像は埋め込まない。

### ④ 記憶の碑（`s4MonumentCheck`）の加勢を「旧勇者4人（幻影）50%／新勇者4人 50%」のランダムに
- `s4MonumentCheck()` で `Math.random() < 0.5` の50/50分岐。
  - **旧勇者一行（4人・記憶の幻影）**: `['k12', 'k16', 'k17', 'k18']`（フリーレン・ヒンメル・ハイター・アイゼン）。新しくスポーンした幻影ゲストに **`_memoryPhantom: true`** を付け、`renderUnits()` の味方描画で `memory-phantom` クラスを付与。CSS `.unit.ally.memory-phantom` が **`opacity: 0.78; filter: drop-shadow(0 0 8px rgba(125,211,252,0.85)) brightness(1.08) saturate(0.85);`** の青白い半透明オーラ（＋ `.unit-inner` の水色枠光）を適用し、ひと目で「記憶の幻影」と分かる。浮遊テキスト: **「記憶の碑が応えた！旧勇者の幻影が加勢する！」**。
  - **新勇者一行（4人）**: `['k12', 'k13', 'k14', 'k15']`（フリーレン・フェルン・シュタルク・ザイン）。通常ゲストとして加勢（自軍重複は `allyGuestSpawn` の既存規則で回避・`_memoryPhantom` なし）。浮遊テキスト: **「記憶の碑に光が灯った！新勇者一行が駆け付けた！」**。
- 1 WAVE に1回のみ（`state._s4MonumentDone = true`）・Ch25〜32 以外／EXTRA・エンドレス・チュートリアル不可の安全条件は維持。`data/str_jp.json` は不変（`tt(...)` 直書き）。

## 変更ファイル
- `index.html`: 上記①〜④＋版メタデータ（`GAME_VERSION` `1.088.859296`・`_I18N_VERSION`・`?v=`×2・`BUILD_NO = 1088`）。
- `assets/8bf830d27a5dfe4d.webp`: 新規（透過石碑画像・256×256 RGBA）。
- `sw.js`: 1〜3行目のみ（コメント・`CACHE = terra-tactics-ex-1.088.859296`・`BUILD_NO = 1088`）。
- `docs/RELEASE_NOTES.md`: 先頭に1行追記。`docs/RELEASE_NOTE_1.088.859296.md`: 本ファイル（新規）。
- 不変: `data/str_jp.json`・`data/novel_jp.json`・`docs/pincer_tactics_novel_season4.md`・`gallery.html`・`commands.html`・`manifest.json`。

## 検証（Python quickjs）
- 190 OK / 0 NG・RESULT ALL OK
- 構文: `index.html` インライン script・`sw.js` パース OK。`<div>` 開閉 426/426（ベース一致）。
- ① `s4SunClockCheck` 実関数: W1〜W4 の炎属性雑魚（element fire）に掛からず atk 不変、W5 のエスカノール（presetArt sinpride／`_sunLord`）のみ手番で 0.85／1.0／1.35／0.9 倍に変化。
- ② `ch30w5e0` の `pattern === 'around'`・`effect === 'knockback'`、`maxHp 9100`/`atk 374`/`cdMax 2` 不変、他 WAVE の敵に `effect` 混入なし。`getEnemyAttackCells` の around 範囲、敵行動の knockback 分岐の存在。
- ③ `TERRAIN_ART.s3flag === 'assets/8bf830d27a5dfe4d.webp'`、`s3flag` 専用分岐が透過石碑 `<img>`（`width:92%;height:92%;object-fit:contain;filter:drop-shadow(0 2px 4px rgba(0,0,0,0.65));`）を描画、新アセットの WebP 形式・256×256 RGBA・sha256 先頭16桁一致。
- ④ `s4MonumentCheck` 実関数: `Math.random = 0.2` で旧勇者4人（k12/k16/k17/k18）が新規スポーンし `_memoryPhantom: true`、`Math.random = 0.8` で新勇者4人（k12/k13/k14/k15）がスポーンし `_memoryPhantom` なし。1 WAVE 1回・`_s4MonumentDone`・他章/EXTRA 不可。`renderUnits` の `memory-phantom` 付与と CSS 定義。
- **`node --check` は未実施**（Node.js 未導入・Pickleが修正）。
