# Release Note: v1.004.731842

## 守るオブジェクト画像4枚の透過 WebP 化（Pickleが修正）

- `downloads/defend_icons/` の4枚（荷馬車 `defend_cart.png`・穀物袋と木箱 `defend_grain.png`・記録庫の原本ロール束 `defend_archive_v3.png`・西洋風石造りの泉 `defend_spring_v2.png`）を、外周フラッドフィルで黒背景を透過処理し（エッジの黒フリンジを軽減するソフトアルファ＋アンプリマルチプライ）、256×256 正方形へトリミング＆リサイズして WebP へ書き出した（`assets/<sha256[:16]>.webp`）。
  - `defend_cart` → `assets/169a1bc2c86c3b46.webp`（14,854 bytes）
  - `defend_grain` → `assets/b4d79ab57cac9cdd.webp`（18,806 bytes）
  - `defend_archive` → `assets/858e7cb3f96fb4a6.webp`（13,118 bytes）
  - `defend_spring` → `assets/e1a97e276405e3b4.webp`（12,874 bytes）
- `TERRAIN_ART` に `defend_cart` / `defend_grain` / `defend_archive` / `defend_spring` を登録し、`renderTerrain()` で画像＋残り耐久（`hp`/`maxHp`、例「荷馬車 2/3」）をひと目で分かるように表示。壊れたら灰色＋「壊」。金色の微グロー（`defendGlow`）付き。

## 属性壁の共通ギミック（Pickleが修正）

- 共通関数 `attributeWallPlace(cells, element)` / `attributeWallBlowAway()` / `applyAttributeWallStatus()` / `attributeWallWarn()` を新設。
  - 壁がせり上がるマスに**味方・敵のユニットがいても壁を出す**（既存地形＝壁・灯・防衛オブジェクト・旗・岩・泉、随行のいるマスは避ける）。
  - ユニットがいた場合は**マンハッタン距離1→2の空きマスへ吹き飛ばし**（盤内・他ユニット・随行・壁・防衛対象のないマス。空きが無ければ動かさず異常のみ）。大型は占有全マスが空くマスのみ。
  - 対象へ属性状態異常を**確実に付与**：`fire`→火傷（既存の `slipT=2 / slipPct=0.05 / slipKind='burn'`）、`ice`→凍結（`stunT=1 / stunKind='freeze'`）、`thunder`→感電（`stunT=1 / stunKind='shock'`）。通常ユニットは抽選・同属性無効を挟まず必中、ボス（`isBossEnemy`）のみ既存耐性 `tryApplyStatus` を尊重。
  - 味方が付けた火傷は `tickAllyBurnStatuses()` で自軍ターン開始時に継続ダメージを反映（既存の敵スリップ処理と同式）。
- **Ch11（旧工房跡・ch index 10）全6ステージ**：既存の炉壁周期（11-1〜3: 3T周期 / 11-4〜5: 2T周期 / 11-6: 1T周期・11-6 の横縦仕切りパターン、11-5 のドラン上下左右交互）をそのまま共通処理へ差し替え（`fire`）。
- **Ch19（港町ポルト・ch index 18）W1〜5**：氷壁（`ice`）。W1〜2 は3T周期で1マス（中央〜敵陣のランダム）、W3〜5 は2T周期でスパイク生存中はスパイクの周囲（マンハッタン距離1〜2）へ最大2マス、スパイク不在時は1マス。
- **Ch22（七領主会盟・ch index 21）**：アイリーン関連の W1・W5・W6 は雷壁（`thunder`）、レイチェル関連の W2 は炎壁（`fire`）、W3（スパイク／デロンズ）と W4（ジェイブ）は対象外。3T周期で、対象ボス生存中はその周囲へ最大2マス。
- **テッサ（f34）事前予告**：`guestDisplayOf('f34')` の顔アイコン付きバナーで、壁がせり上がる1つ前のタイミングに予告（「……次、炉壁が上がります」「……次、冷気が凍りつきます」「……次、雷の壁が落ちます」「……次、炎の壁が上がります」など。「ターン」の語は不使用）。
- 新設した状態記録（`_furnaceTurn` / `_furnaceWarnTurn` / `_iceWallTurn` / `_iceWallWarnTurn` / `_attrWallTurn22` / `_attrWallWarnTurn22`）は `loadWave()` で WAVE ごとにリセット。

## 防衛ギミック（1.002 灯ルールの共通化・Pickleが修正）

- 新地形 `defend_cart` / `defend_grain` / `defend_archive` / `defend_spring`（`_isDefendObj: true`、`hp: 3, maxHp: 3`）を `isBlockingTerrain` に追加（移動・挟撃・チェーン・敵移動で塞ぐ）。
- `s2GimmickPlayerTurnEnd()`：生存中の防衛対象へ上下左右（マンハッタン距離1）に隣接する生存味方の数だけ回復（最大 `maxHp`）。フロート「荷馬車を守り直した！ +N」。
- `s2GimmickEnemyTurnEnd()`：上下左右に隣接する生存敵の数だけ減少。フロート「荷馬車が襲われた！ -N」。HP0以下で破壊（`_broken`、復活なし）し、生存する防衛対象が無くなったら `'defeat'`（`state._defeatReason = 'defend'`）→ 既存の `showGameOver` 経路。敗北スプラッシュ文は「守るべき荷や記録が奪われてしまった…」。
- WAVE開始時（`s2GimmickTurnStartCheck`）に「荷馬車を守り切れ！」等のメッセージを表示。
- 敵AI（`moveEnemyAggressively`）は灯と同じく、防衛オブジェクトへの隣接を最優先で狙う。
- 配置ステージ（すべて `noShuffle: true`・全ステージ 8×10 盤）：
  - Ch17-1「南関所、止まった荷車」→ `defend_cart` (4,6)「荷馬車」／あわせて `s3Gimmick.flag: true` なのに `s3flag` が0枚だった欠落を補い、`s3flag` (3,5) を配置（W2〜W6 と同じ位置）。
  - Ch18-1「鉄火町の門、炭の荷車」→ `defend_cart` (3,6)「炭の荷車」
  - Ch19-2「倉庫街の穀物」→ `defend_grain` (4,6)「穀物」
  - Ch20-3「記録庫の原本」→ `defend_archive` (3,6)「原本」
  - Ch20-5「税務塔の帳簿」→ `defend_archive` (4,6)「帳簿」
  - Ch21-2「忍び里の水源」→ `defend_spring` (4,6)「水源」

## 検証

- 4枚の WebP：`assets/169a1bc2c86c3b46.webp`（`defend_cart`・256×256 RGBA・14,854B）／`assets/b4d79ab57cac9cdd.webp`（`defend_grain`・256×256 RGBA・18,806B）／`assets/858e7cb3f96fb4a6.webp`（`defend_archive`・256×256 RGBA・13,118B）／`assets/e1a97e276405e3b4.webp`（`defend_spring`・256×256 RGBA・12,874B）。四隅アルファ0・透過率 38〜56% を確認、ファイル名は内容の `sha256[:16]` と一致。
- `index.html` に新規の `data:image/` 埋め込みなし（既存の `formation-start-btn` のインライン SVG `data:image/svg+xml;utf8,...` 1件のみ・v1003 から不変、base64画像は0件）。
- `data/str_jp.json`：`json.loads` パース OK・`8,084` キー・非文字列 `0` 件（v1003 から不変、追加文言は `tt()` のみ）。
- `<body>` 内 `<div>` 開閉バランス：`395/395`（v1003 の `394/394` ＋ 防衛オブジェクト表示用テンプレート1組）。
- 変更した JS ブロック（`storyTurnGimmickCheck`・`s2GimmickPlayerTurnEnd`／`s2GimmickEnemyTurnEnd`・`renderTerrain`・`attributeWallPlace`・`attributeWallBlowAway`）のトークナイザ括弧検査 0 残、メインスクリプト全体も 0 残。
- 配置ステージ6件：`waves` JSON の `json.loads` OK、地形座標の重複0・敵初期座標（フットプリント込み）と衝突0・`noShuffle` 全件 true・ランダム味方初期配置（下3行）と非衝突（配置はすべて y=6）。章の WAVE 数は v1003 と同一（Ch17:6 / Ch18:6 / Ch19:5 / Ch20:6 / Ch21:5 / Ch22:6）。
- 追加・変更したセリフ・バナー文言に「ターン」の語なし。
- `BUILD_NO = 1004`（`index.html`・`sw.js` 一致）、`GAME_VERSION = 1.004.731842`、`sw.js CACHE = terra-tactics-ex-1.004.731842`。
- セーブ保護（`slimSnapshot()`・`loadPartyFromStorage()`・`_saveBlockedByLoadError`）は未変更。
- ※環境に Node.js がないため `node --check` は未実施。
