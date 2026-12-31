# 1.053.614902（2026-12-31、Pickleが修正）

- ベース: `main` の `14d99853c0316d71acd245d6bff5406449d312a2`（2026-12-31「進撃コラボ素材100点を追加（assets 86点・original_art 14点）」、公開版 `1.052.845173`＝`c393760724aff1d247c3571024ee52ce349c2a0c` の上に素材コミットが1本乗った状態）。先行の版コミットなし・競合なし。
- 版メタデータ: `GAME_VERSION = '1.053.614902'`、`BUILD_NO = 1053`、`_I18N_VERSION = '1.053.614902'`、`data/novel_jp.json?v=1.053.614902`、sw.js `CACHE = 'terra-tactics-ex-1.053.614902'`・`BUILD_NO = 1053`。
- 新規アップロードなし（素材100点は `14d99853` に実在。参照ハッシュは素材一覧の正本どおり）。

## 変更点

### 1. 味方スキンパック `shingeki`（9人・進撃の巨人コラボ）
- `SHINGEKI_SKIN` / `DOT_SKIN_ART.shingeki`（9人×4枚）/ `CHAR_PROFILE_SKINS.shingeki`（9人）を既存パックと同型で追加。`SKIN_PACKS.shingeki = { keyword: '進撃の巨人', renKeyword: '壁の向こう側', modalOn: ['s10737','s10738'], modalOff: ['s10739','s10740'] }`。
- コード入力「進撃の巨人」（release名「壁の向こう側」）で解放。1.051準拠で取得時は全員「通常」のまま（`state.charSkins` は変更しない）・仲間図鑑のスキル範囲右横のボタンから個別に通常／進撃の巨人を選択・再入力でON/OFF。
- 対応（素体ID：スキン名／称号／技名／release名の仮案）。`orig` は `DEFAULT_PARTY` の name/title/skillName と厳密一致。技名に「！」は付けない。

| 素体 | スキン | 称号 | 技名 | release名（仮案） |
|---|---|---|---|---|
| s1 カイト | エレン | 駆逐する者 | 立体機動・回転斬り | エレア（壁を越える者／旋風・回転斬り） |
| p1 バルガス | ミカサ | 二千人分の力 | 護りの斬撃 | ミサキ |
| f35 ヒルダ | エルヴィン | 調査兵団団長 | 心臓を捧げよ | エヴィン（調査隊の団長／決死の号令） |
| s2 スズ | リヴァイ | 人類最強の兵士 | 高速回転斬り | リヴァ（最強の兵士） |
| s3 ミリア | アルミン | 海を見る少年 | 作戦立案 | アルミ |
| f37 エルン | ジャン | 信頼できる男 | 分隊連携 | ジェン |
| s4 レン | サシャ | 狩人の娘 | 狙撃 | サシェ |
| f34 テッサ | ハンジ | 巨人研究の第一人者 | 雷槍 | ハジメ（化け物研究の第一人者） |
| f33 セドリック | ライナー | 盾の戦士 | 鎧の突進 | ライノ（技名: 鋼鎧の突進） |

- 敵5体の release 名（`DEV_PAIRS`・仮案）: 超大型巨人→「巨壁の巨人」／鎧の巨人→「鋼鎧の巨人」／細身の巨人→「細躯の巨人」／太腹の巨人→「巨腹の巨人」／四つん這いの巨人→「這い手の巨人」。技名は 巨人の一撃→「巨躯の一撃」／鎧の突進→「鋼鎧の突進」。
- `DEV_PAIRS` に進撃コラボの通常名⇔原作名 12組を追加（`["壁の向こう側", "進撃の巨人"]`（カテゴリ名・ステージ題）＋モーダル文言4組（`s10737`〜`s10740` と完全一致）＋巨人5体＋技名2）。release モードでは `applyDevNames` が カテゴリ名「壁の向こう側」・モーダル文言・巨人5体・STAGE3題「鋼鎧の巨人」へ自動置換、dev モードへ戻すと原作名へ完全復帰する。endingText は原作名を含まないため不変。
- f37 は main に `CHAR_PROFILES.f37` が無い（Ch32 開示の段階文のみ）ため、`SHINGEKI_SKIN.f37` に `origProfile: ''` を明示（1.051 の `captureOrigProfiles` がスキン適用後の文を元プロフィールとして退避し、通常へ戻した後も残るのを防ぐ）。1.051 のコード自体は不変。

- `art`（full/awFull/icon/awIcon/cutin）と `DOT_SKIN_ART`（full/awFull/icon/awIcon）は素材一覧のハッシュをそのまま参照。プロフィールはネタバレなし（ライナーと鎧の巨人の関係・エレンの巨人化・壁の外の真実に触れない）。

### 2. 敵5体（`X_MOBS` 新規）＋巨人共通特性「うなじ」
- `mob_titan1_lanky`（細身の巨人・HP1200/ATK160/十字/cd2）、`mob_titan2_bulky`（太腹の巨人・HP1800/ATK150/隣接/cd3）、`mob_titan3_crawler`（四つん這いの巨人・HP1200/ATK180/十字/cd1・ステージ側で `wanderer:true`＝既存の放浪者自律移動を再利用）、`boss_armored`（鎧の巨人・HP4500/ATK210/周囲8マス/cd2）、`boss_colossal`（超大型巨人・HP7000/ATK230/全方位ノヴァ/cd3・`size:2` の2×2占有・`effect:'knockback'`＝蒸気噴出の吹き飛ばし）。
- `PRESET_ART` に5体（`en_titan_*`：icon=盤面表示、full=`original_art/original_*_shingeki.webp`＝敵図鑑の原画）。`ENEMY_PROFILES` に5体の図鑑説明を追加し、`getEnemyCodex` に `SHINGEKI_CODEX_MOB_IDS`（遭遇後に図鑑へ表示・ラベルは EXTRA）。
- **うなじ特性（C案・共通判定1箇所）**: `landHit(target, attacker, amount, cause, meta)` に任意の `meta` を追加し、倍率判定は `napeMitigationMult(target, cause, meta)` の1箇所（契約コメント付き）。
  - ×1.0（うなじを突けた・素通り）: 3人以上のチェーン（`meta.chain`）／追込（`meta.chase`）／スニークアタック（`meta.sneak`）／スキル系 cause（`skill` / `skill_hybrid` / `skill_gamble` / `skill_terrain` / `skill_omni` / `dive_splash`）／騙し討ち `trick`。
  - ×0.5（硬い・軽減）: 通常の2人挟撃の直接打撃（`direct`・metaなし）、`free`（放浪者の一撃）、`bomb`、`crash` 等。
  - 鎧の巨人は HP50%以下の「鎧がはがれる」フェイズで `_napeMult = 0.75` に弱まり、ATK1.3倍＋台詞フック（`shingekiArmorPhaseCheck`）。
  - 呼び出し元は `resolvePincerAttacks` の直接打撃（`{ chain: chainCount >= 3, chase: p.axis === 'W' }`）と `wallSoloAttacks`（`{ sneak: true }`）の2箇所のみ。既存呼び出しは meta 未指定で完全互換。

### 3. EXTRAカテゴリ「壁の向こう側」＋4 STAGE（`gimmick:'shingeki'`）
- `EXTRA_CATS` に7つ目のコラボカテゴリ（`extra2Pack:'shingeki'`）を追加。全STAGE常時開放（コード不要）・全STAGE 8×10・岩と泉をSTAGEごとに配置・限定ドロップキャラなし（`pool:[]`）。
- STAGE 1「破られた壁」: モブ巨人3種×計6（四つん這い2は放浪者）／ゲスト エレン・ミカサ・アルミン。
- STAGE 2「巨人の群れ」: モブ巨人×計9（四つん這い5）／ゲスト リヴァイ・ハンジ・サシャ。
- STAGE 3「鎧の巨人」: 鎧の巨人＋モブ巨人4／ゲスト エルヴィン・ジャン・ライナー。
- STAGE 4「壁の上の決戦」: 超大型巨人（2×2）＋モブ巨人3／HP75・50・25%で細身の巨人2体ずつ増援（既存 `thresholdReinforceCheck` に `extraPack/extraWave` ゲートを追加して再利用・増援も `_nape` 持ち）／ゲスト エレン・ミカサ・アルミン・エルヴィン・ジャン。
- ゲストは `shingekiGuestSpawn`→`allyGuestSpawn(roster, ex._guestHp, 'shingeki')` の共通経路（ステージ側パックのスキン常時表示・自軍同キャラで同一表示なら出さない既存規則・HPは `ex._guestHp` 台帳で引き継ぎ）。`trigunSaveGuestHp` のゲートを `shingeki` にも拡張。
- ターン開始ギミックは `setPlayerReady` → `shingekiTurnGimmickCheck()`（超大型の閾値増援・鎧の50%フェイズ）。`extra2GuestSupport` に `shingeki` 分岐（ゲスト配置＋冒頭会話）を追加。

### 4. 台詞（「点呼と帰還」・`data/str_jp.json` 新規キー）
- 冒頭会話4 STAGE分（STAGE1 12行／STAGE2 12行／STAGE3 10行／STAGE4 12行）＋局面フック（鎧フェイズ3行・超大型増援3行）＝52行。話者は盤面ゲスト配置と厳密一致、会話文末「。」0件、メタ語（ターン／WAVE／ボス／ダメージ／HP／ステージ）0件、原作の丸写しなし・ネタバレなし。
- 追加キー: `s10737`〜`s10740`（スキンパック有効化/解除モーダル）、`s10741`（増援フロート「巨人が増援に来た！」）、`s10742`〜`s10793`（会話52行）。

### 5. 原画展 `gallery.html` ＋ `original_art/manifest.json`（189→203件）
- 味方スキン原画9点（`tag: スキン／進撃の巨人`）＋敵原画5点（新カテゴリ `敵`・`tag: 敵／進撃の巨人`）を追加。CATS に `['敵',5]`、`スキン` 52→61、件数表記・フッター・`COLLECTION 203` を更新。`sw.js` の `gallery.html` 除外ガードは維持。
- `manifest.json` は14ファイル名を追加して203件（アルファベット順・重複0）。

### 6. 流用（新規素材なし・専用分岐なし）
- イントロ背景: `STAGE_BG_ART.intro_extra2_shingeki` に既存コラボ（シンフォギア）の城壁の背景 `assets/c387df46e31f0493.webp` を流用。`extraIntroArtFor`／`waveSplashArtFor` の共通判定のまま（WAVE2〜4スプラッシュは既存 `STAGE_ART` 共通プールへ自動フォールバック）。
- BGM: `EXTRA_BGM_KEYS` の7番目（catIdx 12）に既存の `extra2_tensura` を流用（`CUSTOM_BGM_SLOTS` は不変）。
- コラボボタン配色: `collabAccs` に7色目（緑）を追加。

### 7. 触っていないもの
- 1.051 の個別スキン切替（`state.charSkins`・取得時は通常のまま・図鑑右横ボタン）と 1.052（n24 ヴェル/バニル/ディアブロ・p4 ラクサス/ミリム）の定義・挙動は不変。既存6パックの定義・`DOT_SKIN_ART`・`CHAR_PROFILE_SKINS` は不変。
- `data/novel_jp.json`・`commands.html`・`homepage.html` は main と完全一致。

## 検証（push 前）

- QuickJS 構文チェック: `index.html` インライン `<script>` 2本＋`sw.js`＋`gallery.html` スクリプト = エラー0（環境に Node.js 不在のため **`node --check` は未実施・QuickJS で検証済み**）。
- `<div>` 開閉バランス 428/428（main と同数・一致）。`closeSettings` の「閉じる」無傷。
- `sw.js` 差分は先頭コメント・`CACHE`・`BUILD_NO` の3行のみ、既存ガード（`gallery.html`・`/original_art/`・`commands.html`・`/data/`・`homepage.html`・`/assets/`）維持。
- QuickJS 実ロジックテスト（`verify_v1053.py`・159項目 ALL OK）:
  - 9人全員のスキン切替（dev名/称号/技名/プロフィール/5画像/ドット4枚/カットイン/盤面アイコン boardOn・boardOff）、`codexAvailableSkinPacks`、通常復元（f37 の `CHAR_PROFILES` 空戻し含む）、release名（`devNames=false` で エレア/ミサキ/エヴィン/リヴァ/アルミ/ジェン/サシェ/ハジメ/ライノ）。
  - `applyCode('進撃の巨人')` でパック解放→再入力で解除（ON/OFF）・取得時は `state.charSkins` が空のまま（全員「通常」）・解除中も個別選択は保存・再解放で復活・releaseキー「壁の向こう側」でも解放可。図鑑のスキンUIは「通常／進撃の巨人」の2ボタンのみ。
  - 1.052（n24 このすば=バニル／転スラ=ディアブロ／通常=ヴェル、p4 フェアリーテイル=ラクサス／転スラ=ミリム／通常=ライデン）が無傷・進撃パックと共存。
  - 「うなじ」実地リプロ（実際の `resolvePincerAttacks`＋`detectPincers`＋`wallSoloAttacks`＋`landHit`＋`napeMitigationMult` を QuickJS で実行、例外・警告0）:
    1. 2人通常挟撃 direct → ×0.5（100×2人→実測100）／対照・うなじ無し=200（×1.0）
    2. 3人以上チェーン direct → ×1.0（round(100×1.15)×2=実測230）
    3. 追込 direct → ×1.0（実測200）
    4. スニークアタック（実 `wallSoloAttacks`・岩越し）→ ×1.0（実測100）
    5. スキル系 cause（skill / skill_hybrid / skill_gamble / skill_terrain / skill_omni / dive_splash）・`trick` → ×1.0（全て100）
    6. `free`・`bomb`・`crash` → ×0.5（50）／対照・うなじ無し direct=100
    7. 鎧の巨人 HP50%後（実 `shingekiArmorPhaseCheck` 発火）、2人通常挟撃 direct → ×0.75（round(100×0.75)×2=実測150）
  - 実 `buildExtraEnemy`／実 `buildExtraRun` で巨人5体を構築: 超大型巨人（size2・HP7000/ATK230・boss・蒸気噴出 knockback・全方位ノヴァ・cd3）・鎧の巨人（HP4500/ATK210・周囲8マス）・細身（HP1200/ATK160）・太腹（HP1800/ATK150）・四つん這い（HP1200/ATK180・cd1・wanderer は `foesAliveCount` に数えない・放浪者数 2/5/1/1）。全敵 `_nape`。
  - 超大型巨人の2×2占有（`getUnitAt` が4マス全てで同ユニット・外は空き）・閾値増援3段（HP70%→3体／45%→5体／20%→7体・増援も `_nape`「細身の巨人」・4回目は増えない）・鎧の巨人の50%フェイズは再発火なし（ATK 210→273 は1回だけ）。最終WAVE報酬 `{firstReward:null}`・pool空・dropRate でも空プールは安全にドロップなし。
  - 台詞: 全4 STAGE の話者IDがゲスト配置ロースターと完全一致（全員が発言・12/12/10/12行）・返る文面が str_jp の該当キーと完全一致・会話文末「。」0件・禁止メタ語0件・「……」連打0（単独「…」3）・技名/称号に「！」0件。ゲスト配置は既存 `allyGuestSpawn` 経由（v778 の同一表示重複回避規則・HP台帳 `ex._guestHp` は不変）。
  - 参照素材100点（assets 86＋original_art 14）すべてが `14d99853` に実在（サイズ一致）。index.html 参照91点（スキン9人×9=81＋敵icon5・原画5）＋gallery のみ9点（スキン原画）=100点。
  - `original_art/manifest.json` 203件・JSONパースOK・重複0・全ファイルが `original_art/` に実在。gallery 203件（スキン61・敵5）。
  - `data/str_jp.json` パースOK（10,178キー・新規57キー・既存キー完全一致）。
  - `DEV_PAIRS` に12組存在（既存509組は不変・計521組）・実 `applyDevNames(false/true)` で release/dev の置換と復帰を実測（モーダル4文言・カテゴリ名・STAGE題・巨人5体・技名2・endingText 不変）。
  - EXTRA_CATS 実データ: 「壁の向こう側」/ gimmick shingeki / 4 STAGE題・8×10・岩と泉を各STAGE別配置・敵配置の重なり0・STAGE1 3種×6・STAGE2 計9（四つん這い5）・STAGE3 鎧＋4・STAGE4 超大型(2×2)＋3。

## 変更ファイル

- `index.html`
- `sw.js`
- `data/str_jp.json`
- `gallery.html`
- `original_art/manifest.json`
- `docs/RELEASE_NOTES.md`
- `docs/RELEASE_NOTE_1.053.614902.md`（新規）
