# リリースノート 1.091（BUILD 1091）— ミニストーリー全75話 バトル形式刷新

- 日付: 2027-01-02
- 版: `1.091.267585`（`BUILD_NO = 1091`）
- 修正: **Pickleが修正**
- 注意: **`node --check` は未実施**（Node.js 未導入・Python `quickjs` で構文＋全75話の実生成を検証）

## 概要
`DISC_MIN_STORY`（25人×3話＝75話）の全話にバトル形式メタ `mode` を付け、影一色だったミニストーリーを話の題材に合わせた5形式へ刷新しました。振り分けは `scratch/disc_75_battle_plan.md` の表セルどおりです。

| 形式 | 話数 | 内容 |
| --- | ---: | --- |
| 🌑 影（`shadow`） | 20 | 従来の「自分の影」バトルを維持（山場・内面回のみ） |
| 🗡️ 盗賊団（`bandit`） | 17 | 既存の盗賊・傭兵・刺客系 `presetArt` の4〜5体（頭目＋前衛＋弓＋魔など） |
| 🐉 魔獣・ゴーレム（`beast`） | 13 | 高HPボス1体（`isBoss`）＋取り巻き2体。題材ごとに水棲・雷・氷・風・毒・書庫・墓所などの既存敵アート |
| 🛡️ 防衛（`defense`） | 13 | 中央〜後衛に `s3flag` の防衛対象＋寄ってくる敵3〜4体＋開幕メッセージ「防衛対象を守りながら敵を退けろ！」 |
| 🧩 ギミック（`puzzle`） | 12 | `rock`・`spring`・`wall`（炎/氷/雷/土の属性壁）・`spike`・視覚専用 `magiccircle` の盤面。弱点属性・順番示唆の敵名・岩越し狙撃など |

## 実装
- `DISC_MIN_STORY`: 全75話に `mode` を追加。非影55話の `post` は影話者（`S`）を出さない「地の文＋本人の言葉」へ最小改変（文末「。」なし・メタ語なし・キャラ口調は `docs/CHARACTERS.md` 準拠）。`pre` は影前提の2行（バルガス1話「私の影と一緒に…」・2話「影が、また来ます」）のみ修正。
- `DISC_BATTLE_PLAN`: 非影55話の敵編成（`a` presetArt / `n` 名前 / `k` kit キャラ / `hp`,`atk` 倍率 / `el`,`w`,`s` / `boss` / 座標）・地形・タイトル・開幕メッセージ。
- `buildDisciplineRun`: 非影話はプランから敵・地形を生成。敵は本人 `effChar` を雛形に kit キャラのジョブ・武器・属性・スキルパターンと既存敵 `presetArt` を着せたミラーユニット（`_foe/_mirror/_camp='F'`、平均レベル倍率 `mult` × スペック倍率）。**影20話・通常修練（`episode === 0`）は従来コードのまま不変**。乱数は消費しない。
- `disciplineEventSupport`: 非影話の開幕メッセージを `showFloatingText` で表示。
- `disciplineMidCheck` / `disciplineDefeatLines`: 非影話は影の戦中掛け合い・影話者を出さない（敗北は本人の1行のみ）。
- `openDiscStoryModal`: 各話ボタンに形式バッジ（`🗡️ 盗賊団`／`🐉 魔獣`／`🛡️ 防衛`／`🧩 ギミック`／`🌑 影`）を `span` で小さく表示（`<div>` は増やさず 426/426）。説明文を「会話のあと、その話の相手との修練に挑みます。」へ一般化。
- `renderTerrain`: 視覚専用の `magiccircle` 地形（既存 `MAGIC_CIRCLE_SVG` 再利用。非ブロッキング・判定に影響なし）。
- タイトルは `盗賊団戦：… ― バルガスの修練` のように形式＋題材＋キャラ名で、開幕スプラッシュから形式が分かる。
- 変更ファイル: `index.html`・`sw.js`・`docs/RELEASE_NOTES.md`・`docs/RELEASE_NOTE_1.091.267585.md`（新規）。`data/str_jp.json`・`data/novel_jp.json`・`gallery.html`・`commands.html`・`manifest.json`・`assets/` は不変（新規i18nキーなし）。

## 検証
- Python `quickjs`: 構文（index インライン2本・sw.js・gallery）・JSONパース・版メタデータ・`<div>` 426/426・`closeSettings` 不変・data:画像1件。
- 全75話の `buildDisciplineRun` 実生成: 形式カウント完全一致（**bandit 17 / beast 13 / defense 13 / puzzle 12 / shadow 20 ＝ 75**）、全話で敵1体以上・座標重複なし・地形/障害物衝突なし・BFSで全マス到達可能（詰みなし）・全 `presetArt` が実在（リモート asset 一覧と照合）。
- 影20話・通常修練（`episode === 0`）はベースと生成結果が完全一致（不変）。
- 非影55話の `post` は `S` 行なし・文末「。」なし・「影」0件・メタ語0件・キャラ別一人称/NG口調スキャン0件。
- `openDiscStoryModal` 実関数で形式バッジ・`<div>` なし・説明文 OK。`disciplineEventSupport`／`disciplineDefeatLines` の非影分岐を実関数テスト。
- 詳細: `/workspace/tmp1091_work/verify_1091.log`・`SUMMARY_1091.md`
- 結果: **171 OK / 0 NG・RESULT ALL OK**
