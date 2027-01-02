# RELEASE NOTE — 1.089.417263

- ビルド: BUILD_NO 1089（前回 1088 / 1.088.859296）
- 日付: 2027-01-02
- 修正: **Pickleが修正**
- 検証: 153 OK / 0 NG
- 注意: **`node --check` は未実施**（Node.js 未導入。Python `quickjs` で構文検査＋実データ検証を実施）

## 変更概要

### Ch30 W5「傲慢の試練・日輪の刻」の取り巻き雑魚を＋2体増量（3体→5体・エスカノール込み計6体）
- Ch30 W5 の `enemies` に、同 WAVE の既存取り巻きと同じ基準・同世界の炎系雑魚を2体追加。
  - **`ch30w5e4` フレイムナイト**（`presetArt: "en_flameknight"`・`skillName: "紅蓮斬り"`・`weapon: "sword"`・`element: "fire"`・`size: 1`・**`x: 0, y: 1`**・**`maxHp: 4700` / `hp: 4700`**・`atk: 374`・`cdMax: 2`・`cd: 1`・`pattern: "adjacent"`・`statusResist: 0.1`・`cutinTheme: "crimson"`）。
  - **`ch30w5e5` 炎のシスター**（`presetArt: "en_sister_fire"`・`skillName: "残り火の裁き"`・`weapon: "staff"`・`element: "fire"`・`size: 1`・**`x: 7, y: 1`**・**`maxHp: 4900` / `hp: 4900`**・`atk: 374`・`cdMax: 2`・`cd: 2`・`pattern: "around"`・`statusResist: 0.1`・`cutinTheme: "crimson"`）。
- 配置は**崖上 `(0,1)` と `(7,1)`**。既存3体 `ch30w5e1` フレイムナイト `(1,2)`・`ch30w5e2` 炎魔イフリート `(6,2)`・`ch30w5e3` 炎のシスター `(3,0)`、`ch30w5e0` エスカノール（記憶）`(4,1)` とは座標重複なし。
- 実データ検証: 追加2体のマス `(0,1)`・`(7,1)` は W5 地形で崖上 `highland`。既存敵5体（e0〜e3）・岩 `(0,6)`/`(7,6)`・泉 `(3,8)`・壁/階段（行2）・`s3flag`（W5 は未配置）のいずれとも重ならない。実行時の地形再構成（`cliffSpecForWave` Ch30＝崖上 行0〜2／壁 行3／岩 行5〜6／泉 行8）でも追加2体は崖上（行1）のままで、`cliffEvacuateEnemies()` の退避対象にならない。味方初期位置（下3行 行7〜9）とも非重複。
- 既存の `ch30w5e0` エスカノール（記憶）の `around`＋`effect: "knockback"`・`maxHp 9100`/`atk 374`/`cdMax 2` 等は一切不変。`ch30w5e1`〜`e3` も不変。
- 正午バフ `s4SunClockCheck()` は**引き続き W5 のエスカノール本人（`presetArt === 'sinpride' || e._sunLord`）のみ**。追加2体は `element: "fire"` だが対象外（バフ非適用・浮遊テキストなし）。
- 精度: 既存取り巻きの基準（`maxHp: 4700〜5300`・`atk: 374`・`cdMax: 2`・`statusResist: 0.1`）に合わせ、フレイムナイトは既存と同値 4700、炎のシスターは既存 5000 より少し控えめの 4900。`cd` は同型の既存（e1: 1／e3: 2）に合わせた。`cutinTheme` は既存炎系と同じ `crimson`。
- W5 の敵合計HP: 24,100 → **33,700**（+9,600）。`data/str_jp.json`・`data/novel_jp.json` は不変（既存の名前・技名のみ再利用）。

## 変更ファイル
- `index.html`: Ch30 W5 `enemies` に2体追加＋版メタデータ（`GAME_VERSION` `1.089.417263`・`_I18N_VERSION`・`?v=`×2・`BUILD_NO = 1089`）。
- `sw.js`: 1〜3行目のみ（コメント・`CACHE = terra-tactics-ex-1.089.417263`・`BUILD_NO = 1089`）。
- `docs/RELEASE_NOTES.md`: 先頭に1行追記。`docs/RELEASE_NOTE_1.089.417263.md`: 本ファイル（新規）。
- 不変: `data/str_jp.json`・`data/novel_jp.json`・`docs/pincer_tactics_novel_season4.md`・`gallery.html`・`commands.html`・`manifest.json`・`assets/`。

## 検証（Python quickjs）
- 153 OK / 0 NG・RESULT ALL OK
- 構文: `index.html` インライン script・`sw.js`・`gallery.html` パース OK。`<div>` 開閉 426/426（ベース一致）。
- `CHAPTERS` 実データ差分: Ch30 W5 `enemies` の長さ 4→6 と末尾2体（`ch30w5e4`・`ch30w5e5`）の追加のみ。他章・他 WAVE・Ch30 W1〜W4・`ch30w5e0`〜`e3`・地形はベース完全一致。
- W5 の敵6体・ID一意・座標重複なし・非障害マス・`presetArt` が `ENEMY_ART` に実在・`element: "fire"`/`atk: 374`/`cdMax: 2`/`statusResist: 0.1` の基準一致。`cliffSpecForWave(29,4)` の崖上・壁・岩・泉行と非重複、`cliffEvacuateEnemies()` で退避ゼロ。
- `s4SunClockCheck` 実関数: W5 の実6体で、t=5 の正午でも atk が変わるのは `ch30w5e0`（374→505）のみ・追加2体を含む取り巻き5体は 374 のまま、浮遊テキストは1回だけ。t=1/3/7 も同様。
- **`node --check` は未実施**（Node.js 未導入・Pickleが修正）。
