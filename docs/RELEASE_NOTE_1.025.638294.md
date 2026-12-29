# 1.025.638294（2026-12-29、Pickleが修正）

- ※この版は公開済みです（木村さんの承認を得て公開しました）。

## 変更点（Season 3 Ch17〜23 全7領主＋腹心ユニーク敵の固有技）

`v1024` の全修正（5キャラの性別・口調＋`CHAR_PROFILES` 同期／属性壁の危険枠オフ／Ch25 W5 `ch25w5e0` 敵メリオダス フルカウンター／`sw.js` の `commands.html` 除外・`/data/` ガード）をそのまま継承したうえで、Season 3（Ch17〜23）の領主7体と腹心16体の **`skillName` と実処理を一致** させた（木村さん承認 `#14213`）。`CHAPTERS`・`data/str_jp.json`・`data/novel_jp.json`・`assets/` は v1024 とバイト一致（無変更）。

### 実装した固有技 早見表

| 章 | キャラ（ID・技名） | 効果 |
|---|---|---|
| Ch17 | クリス（`ch17w5e0`・死の宣告） | `row` 攻撃＋命中対象へ **18%で死の宣告**（`doomT=3`。自軍ターン開始ごとに1ずつ減り、0で **HP1の瀕死**「死の宣告、執行!」。浄化で解除可、WAVE遷移で消える） |
| Ch17 | リリム（`necromancer`・死霊召喚） | 攻撃時に周囲の空きマスへ弱い骸骨を1体召喚（`en_skeleton`・HP640/ATK140・同時2体まで。「死霊召喚!」） |
| Ch17 | ヴェル（`soulguide`・魂の導き） | 命中対象へ **攻撃ダウン**（`atkDownT=2`＝与ダメ×0.75。「攻撃ダウン!」） |
| Ch18 | レイチェル（`ch18w5e0`・紅蓮の翼） | `row` 攻撃＋命中対象へ **火傷**（`slipT=2`・最大HP5%・`slipKind='burn'`）＋ **戦闘中1回だけ不死鳥復活**（HP0で最大HPの30%へ復活「不死鳥の炎!」） |
| Ch18 | イグニス（`mage_fire`・業火の追撃） | 命中対象へ火傷 |
| Ch18 | プリム（`alchemist`・爆裂フラスコ） | `range2` 攻撃＋命中対象へ **40%で火傷** |
| Ch19 | スパイク（`ch19w5e0`・極寒の心臓） | `row` 攻撃＋命中対象へ **28%で凍結**（`stunT=1`・`stunKind='freeze'`＝1手番行動停止） |
| Ch19 | フロスト（`mage_ice`・冷気の罠） | `around` 攻撃＋命中対象へ **15%で凍結** |
| Ch19 | ニクス＆サラ（`twinmage`・氷結弾） | `range2` 攻撃＋命中対象へ **15%で凍結** |
| Ch20 | アイリーン（`ch20w5e0`・雷神の怒り） | `col` 攻撃＋命中対象へ **28%で感電**（`stunT=1`・`stunKind='shock'`） |
| Ch20 | ライデン（`mage_thunder`・斜線雷撃） | `around` 攻撃＋命中対象へ **15%で感電** |
| Ch20 | リー・ファン（`brawler`・カウンター構え） | `adjacent` 攻撃＋構え（`_leeCounterT=1`）。次に味方から受けた一撃へ **控えめな反撃**（ATK×0.5・攻撃者のHPは下限1・生存時のみ・1回消費・敵ターン開始で自然減衰） |
| Ch21 | ジェイブ（`ch21w6e0`・紅蓮の竜炎） | `col` 攻撃を **防御バフ貫通の重い一撃**（`wallT`・`buffDefT` を無視し **×1.2**）＋命中対象へ火傷 |
| Ch21 | ホノカ（`honoka`・紅蓮突貫） | `col` 攻撃＋命中対象へ **40%で火傷** |
| Ch21 | ジークフリート（`dragonslayer`・竜を鎮める槍） | `col` 攻撃が **×1.15** の少し強めの槍撃 |
| Ch22 | デロンズ（`ch22w5e0`・深淵の支配者） | `row` 攻撃＋命中対象へ **30%で名喰い**（既存の `ally.nameEaten`＝スキル封印。解除は隣接の名呼び・WAVE遷移。`f30`/`f31` は免除） |
| Ch22 | ノクス（`warper`・転送） | **① 位相ずらし**：被弾時 **30%** で隣の空きマスへ瞬間移動してダメージ無効（自軍ターン1回まで。「位相ずらし!」）／**② 集合転送**：敵ターン終了時に生存中の敵の仲間をノクスの周囲の空きマスへ呼び集める（「集合転送!」。ダメージなし） |
| Ch22 | ノア（`gravitymage`・重力場） | `around` 攻撃＋命中対象へ **40%で泥濘**（既存の `rootT=1`＋`_mudRoot=true`＝1手番動けない。「泥濘!」） |
| Ch22 | リオ（`gambler`・配られたカード） | `range2` 攻撃＋ **カードを1枚引く**：小回復（敵の仲間1人を最大HPの12%）／火傷／防御ダウン（`defDownT=2`＝被ダメ+25%）／追撃（ATK×0.15の小ボーナスダメージ） |
| Ch23 | ルディ（`ch23w5e0`・絶対守護） | **攻撃せず**、生存中の敵の味方全体へ **防御UP**（`buffDefT=2`＝味方からの被ダメージ20%軽減・「絶対守護!」「防↑」バッジ）。危険枠（赤枠）は出さない |
| Ch23 | セシル（`healer`・光の癒やし） | **攻撃せず**、HPが減っている仲間（いなければ自分）を **最大HPの22%回復**（「光の癒やし!」「回復 +N」。全員満タンなら何もしない） |
| Ch23 | セラ（`paladin`・光の刃） | `adjacent` 攻撃＋自身と周囲の敵の味方へ軽い防御UP（`buffDefT=1`・「光の盾!」） |
| Ch23 | ミレーユ（`orator`・調停） | **攻撃せず**、敵の味方全体の弱体・状態異常（`atkDownT`/`defDownT`/`stunT`/`rootT`/`_mudRoot`/`blindT`/`slipT`/`curseStacks`）を解除＋ **8%の軽回復**（「調停!」「解除!」） |

### 実装の要点

- **新規ヘルパー12関数**（`proceedToEnemyTurn` の直前に集約）：`isSeason3GimmickBattle`／`season3FlamePierceOf`／`season3ThrustMultOf`／`isSeason3SupportSkillUser`／`runSeason3SupportSkill`／`season3LilimSummon`／`season3RioCardDraw`／`season3AfterEnemySkill`／`season3AfterEnemyHit`／`season3PhaseShiftIntercept`／`season3LeeCounterAfterHit`／`season3GatherTeleport`。
- **ストーリー限定ゲート**：`!state.extra && endlessFloor 0 && !state.tutorial && !isMirrorBattle() && chapterIndex 16〜22` のときだけ働く（EXTRA・エンドレス・VS・修練・チュートリアル・他章は無変更）。
- **既存基盤の再利用**：状態異常は `tryApplyStatus`／`statusResist`、欄は既存の `slipT`/`slipPct`/`slipKind='burn'`、`stunT`/`stunKind='freeze'|'shock'`、`rootT`/`_mudRoot`、`atkDownT`、`defDownT`、`nameEaten`、`buffDefT` を使い、新設した状態は `doomT`（宣告）のみ。表示は `showFloatingText`／`playSkillEffect`／`statusBadgesHtml`（敵の「防↑」・味方の「宣告N」を追加）。
- **バランス**：確率は 15〜40%、宣告は3手番後に HP1（即死なし）、不死鳥復活は1回、リリム召喚は2体上限、位相ずらしは自軍ターン1回、リー・ファンの反撃は HP 下限1。1ターンで全滅して詰むギミックは入れていない。
- **敵ターン処理の追加**：
  - `proceedToEnemyTurn`：支援技分岐（ルディ／セシル／ミレーユは攻撃せず支援のみ）／攻撃後の付加効果 `season3AfterEnemySkill`／敵ターン終了時の `season3GatherTeleport`／リー・ファン構えの減衰／敵の `buffDefT` の減衰。
  - `landHit`：位相ずらし割り込み（入口）／`buffDefT` による被ダメージ20%軽減／不死鳥復活フック／リー・ファンのカウンター反撃。
  - `resolveHitOnAlly`：ジェイブの防御バフ貫通×1.2／ジークフリートの×1.15／味方 `defDownT` の被ダメ+25%。
  - `consumeAllyActionLimits`：味方の `atkDownT`・`defDownT` 自然減衰と `doomT` のカウントダウン（0で HP1）。
  - `statusBadgesHtml`：敵の「防↑」・味方の「宣告N」。
  - `calculateEnemyDangerZones`：支援技の敵（ルディ/セシル/ミレーユ）は危険枠を出さない。
  - `clearAilmentsOf`／`cleanseTargetsInCells`：`doomT` も浄化で解除。
  - `resetWaveCarryFlags`：`doomT` をWAVE遷移でリセット。
  - `loadWave`：`_leeCounterT`／`_phoenixReviveUsed`／`_phaseShiftTurn`／`buffDefT` をWAVE開始でリセット。
- **無変更**：`enemyFullCounterIntercept`・`isEnemyFullCounterUser`・`s4AfterEnemyHit`・`resolvePincerAttacks`・`executeParticipantSkill`・セーブ保護3関数（`savePartyToStorage`/`loadPartyFromStorage`/`rotateSaveBackup`）・`attrWallPickCells`/`attrWallSetNextCells`/`s3RemakeAttrWallFire`・`renderDangerZones`・`tryApplyStatus`/`statusResistOf`/`addResBonus`、および Ch1〜16・EXTRA・エンドレス・VS の挙動。
- **版メタデータ**：`index.html` の `GAME_VERSION = '1.025.638294'`・`BUILD_NO = 1025`・`_I18N_VERSION = '1.025.638294'`（＋コメントの `?v=`）。`sw.js` は `CACHE = 'terra-tactics-ex-1.025.638294'`・`BUILD_NO = 1025`（版名/ビルド番号以外 v1024 とバイト一致、`commands.html` 除外行・`/data/` ガード維持）。

### 追加横展開（2段崖・3段崖＋石段：Ch26 / Ch27 / Ch30 / Ch31 / Ch32、木村さん承認 1.025 版に反映）

Ch21 の崖壁・石段（`highland` / `highland_wall` / `highland_stairs`、既存アセット `assets/026c140ef3b8ecf3.webp`・`assets/5b2a4cd3620b7604.webp`、描画ロジックは無変更）を、Season 4 の「丘・階段」ステージへ横展開した（新規画像なし）。

| 章 | 地形 | 段構成（頂上 / 中腹 / 麓） | 壁行 | 適用 WAVE |
|---|---|---|---|---|
| Ch26 巨人の丘（`chapterIndex 25`） | 3段崖 | 頂上 `y=0〜1`・中腹 `y=3〜4`・麓 `y=6〜9` | `y=2` と `y=5` | W1〜W5 の全5 |
| Ch27 泉への階段（`chapterIndex 26`） | 2段崖 | 頂上 `y=0〜1`・麓 `y=3〜9` | `y=2` | W1〜W5 の全5 |
| Ch30 太陽の丘（`chapterIndex 29`） | 3段崖 | 頂上 `y=0〜1`・中腹 `y=3〜4`・麓 `y=6〜9` | `y=2` と `y=5` | W1〜W5 の全5 |
| Ch31 円卓の丘・石段（`chapterIndex 30`） | 2段崖 | 頂上 `y=0〜1`・麓 `y=3〜9` | `y=2` | W1〜W3・W5（W4 古竜戦は地形なしのまま） |
| Ch32 円卓の丘・最終決戦（`chapterIndex 31`） | 3段崖 | 頂上 `y=0〜2`・中腹 `y=4〜5`・麓 `y=7〜9` | `y=3` と `y=6` | W1〜W6 の全6 |

- **毎戦ランダムの石段列**：2段崖（Ch27・Ch31）は Ch21 と同じく左ゾーン `x=0〜3` と右ゾーン `x=4〜7` から1列ずつ計2列（必ず別列）。3段崖（Ch26・Ch30・Ch32）は上段の壁行が左ゾーン `x=0〜3` の連続2列、下段の壁行が右ゾーン `x=4〜7` の連続2列で、**1段目と2段目で必ず横位置をずらす**（山道らしく折り返して登る）。壁行の残り6列はすべて `highland_wall`（壊れない崖壁）。
- **新規ヘルパー2関数**：`cliffSpecForWave(ci, wi)`（段構成の定義。対象外は `null`）／`cliffEvacuateEnemies(terrain, spec)`（崖壁行に重なる敵の退避。state を変えず配置案を返す）。`randomizeSeason3PlusTerrain()` を拡張し、崖展開章では毎戦この段構成で `state.terrain` を組み直す（Ch21 の従来処理・Ch17〜24・Ch25・Ch28・Ch29・Ch1〜16 は無変更）。
- **敵の退避（重なり0保証）**：元々 `y=2` にいた前衛は崖壁行に重なるため、`cliffEvacuateEnemies` が「同じ列の真上（頂上段）」を最優先し、次に横ずれが小さい順で頂上段の空きマス（`highland`）へ退避する（size2 の大将・ボスを先に置く。既に崖上にいる敵は動かさない）。置けない配置・BFS で孤立が出る配置は採用せず最大30回引き直す。固定テンプレートへフォールバックした場合も退避だけは必ず通す。
  - 退避例：Ch26 W5 `ch26w5e0` 森を喰う影の巨人（size2）は `(4,1)` → `(4,0)`／Ch26 W1 は (1,2)→(1,1)・(6,2)→(6,1)。
  - **座標維持**：Ch27 W5 バン `(4,1)`・Ch30 W5 エスカノール `(4,1)`・Ch31 W5 ドラン（憑依）`(4,1)`・**Ch32 W5/W6 名なしの王 size2 `(4,1)`（(4,1)〜(5,2) 占有）** はそのまま。
  - **Ch32 だけ壁行を `y=3`・`y=6` に1行下げた理由**：壁行を `y=2`・`y=5` にすると最終ボス（size2・`(4,1)`）の下段が崖壁行に重なってしまうため、頂上 `y=0〜2` に敵の初期配置をそのまま収め、最終ボス座標と特殊ギミック（`s4NamelessKingPhaseCheck` の増援は `s4FreeCellNear` が頂上段の空きマスを拾う）を1つも動かさない構成にした。
- **既存ギミック保持**：石碑 `s3flag` は `(3,6)` のまま麓に残し（岩のプールから除外・立って触れられる）、泉 `spring` は `y=8` のまま、岩 `rock` は個数維持で麓行へ（3段崖は `y=6〜7`、Ch32 は `y=7`、2段崖は従来どおり `y=4〜6`）。石段の真下（麓側1マス）は岩で塞がない。Ch31 W4（勝てない古竜戦・演出戦）は地形なしを維持。Ch21 の `y=2` 1列整列（崖壁6列＋階段2列）と Ch1〜16 は無変更。
- **高さ判定**：既存の `highland` 判定（バイナリ：`highland` か否か）をそのまま使うため、中腹と頂上はどちらも「崖上」（与ダメージ×1.15・弓/杖の射程+1・崖上→非崖上の近接不可）。崖壁越しは弓の SA・槍の貫通のみ通る（`wallReachThrough`）。崖壁は壊れない（`damageWall` は「0」を出して耐久を減らさない）。
- **無変更**：`test_s3_1025.py` の Season 3 領主・腹心ギミック12ヘルパー、`s4MonumentCheck` / `s4SunClockCheck` / `s4AttrWallCheck` / `s4DoranPhaseCheck` / `s4NamelessKingPhaseCheck`、`highland*` 補助関数群、`isBlockingTerrain` / `isWallTerrain`、`sw.js`、`data/str_jp.json`、`data/novel_jp.json`、`assets/`。

## 検証

- `data/str_jp.json`：JSONパース成功・キー数 **9,885**（v1024 とバイト一致）・非文字列0件。`data/novel_jp.json`・`assets/` も v1024 とバイト一致（`CHAPTERS` は下記「追加横展開」で Ch26/27/30/31/32 の waves terrain のみ追記。他章は v1024 とバイト一致）。
- `index.html`：`<body>` の `<div>` 開閉 **399/399**、`data:image/` 1件不変、`closeSettings` 無傷。差分は 7 ハンク（版数4・新規ブロック・各フック）＋ `RELEASE_NOTES` のみ（v1024→v1025 の Season 3 固有技時点。崖・石段横展開分は下記「追加横展開」参照）。変更関数は上記10、新規関数は12（期待どおり）。
- **QuickJS 構文**：全インライン `<script>` の構文エラー0件（Node.js は環境にないため `node --check` は未実施）。
- **QuickJS 実関数テスト**（`test_s3_1025.py` ALL OK・165項目）：
  - ゲート（Ch17〜23のみ／EXTRA・VS・エンドレス・チュートリアル・他章で無効）。
  - クリス 18%宣告（境界含む）→ 3→2→1→0 で HP1 執行・浮き文字・浄化解除・バッジ「宣告N」・WAVEリセット。
  - リリム召喚（隣接空きマス／HP640・ATK140／2体上限／空きなしで召喚しない）。
  - ヴェル攻撃ダウン（`atkDownT=2`・`atkDownMult` 0.75・自然減衰 2→1→0）。
  - レイチェル火傷＋不死鳥復活（HP0で30%復活・1回限り・非致死では不発・2回目は死亡）。
  - イグニス／プリム／スパイク／フロスト／ニクス＆サラ／アイリーン／ライデン／ホノカ／ジェイブの火傷・凍結・感電（抽選内／外）。
  - リー・ファン（構え→被弾で ATK×0.5 反撃→消費→2撃目なし→HP下限1→倒されたら反撃なし→非反応 cause 無効→敵ターン減衰・loadWaveリセット）。
  - ジェイブ貫通（`wallT`+`buffDefT` を無視して ×1.2＝360）／通常敵は 0.5×0.8=120／ジークフリート ×1.15／味方 `defDownT` 被ダメ+25%／ストーリー外では倍率なし。
  - デロンズ30%名喰い（`nameEaten`・`_resBonus` 0.25・`f30`免除）／ノア40%泥濘（`rootT=1`＋`_mudRoot`→`consumeAllyActionLimits` で `_vsRooted`/`_vsMud`）／リオ4種カード（回復+120／火傷／`defDownT=2`／追撃50）。
  - ノクス位相ずらし（30%・隣接空きマスへ移動・HP不変・同ターン2撃目は無効・次ターン再抽選・抽選外れ・空きなし・非反応 cause・ストーリー外）／集合転送（散らばった2体がノクス周囲へ・隣接済みは動かない・ダメージなし・散っていなければ不発・ストーリー外で無効）。
  - ルディ絶対守護（全敵味方 `buffDefT=2`・dangerCells 非表示・`landHit` で 500→400・「防↑」）／セシル光の癒やし（負傷者を22%回復・自分は満タンなら不変・味方を攻撃しない・全員満タンで何もしない・自分だけ負傷なら自分を回復）／セラ光の刃（自分＋隣接の敵に `buffDefT=1`・遠い敵は対象外）／ミレーユ調停（弱体・状態異常を全解除＋8%軽回復・味方を攻撃しない）。
  - **v1024 回帰**：敵メリオダス フルカウンター（構えなし通常／構え＋単発→無反射・反射250・構え維持／挟撃1撃目で反射＆解除→2撃目通常／反射上限25%・HP下限1）、属性壁の予告マスが `dangerCells` に出ないこと、Ch23 盾壁列 `[4]` 有効、`enemyFullCounterIntercept` 等の無変更関数が v1024 とバイト一致。
- **敵ターン end-to-end スモーク**（`proceedToEnemyTurn` を Ch17 W5・Ch18 W5・Ch19 W5・Ch20 W5・Ch21 W6・Ch22 W5・Ch23 W4/W5 で1手番実行・例外0）：Ch17「死霊召喚!／攻撃ダウン!」、Ch18「火傷!」、Ch19「凍結!」、Ch20「感電!／カウンター構え!」、Ch22「名喰いを受けた！／泥濘!／配られたカード：回復!／集合転送!」、Ch23「絶対守護!／防↑／光の癒やし／光の盾!／調停!」を確認。
- **Ch17〜32 全82 WAVE × 5シード `loadWave()` 異常0**（新規フラグのリセット確認含む）。

- **QuickJS 崖・石段テスト**（`test_cliff_1025.py` ALL OK・1,445項目）：
  - 対象5章 全27 WAVE（Ch26 5・Ch27 5・Ch30 5・Ch31 4・Ch32 6）× 10シード `loadWave()`：例外0・地形重複0・敵/味方/石碑が `highland_wall` に重なる件数0・全敵が崖上（`highland`）に載る・BFS で最下段から全非障害マスと全敵マスへ到達100%・石段の上下隣接移動可・崖壁は両側から進入不可。シードごとに石段列が変わる（各WAVE 6〜7レイアウト）ことも確認。
  - 段構成：Ch26/Ch30＝highland 32＋崖壁12＋石段4、Ch27/Ch31＝highland 16＋崖壁6＋石段2、Ch32＝highland 40＋崖壁12＋石段4。岩・泉・石碑の個数は元のまま。Ch31 W4 は地形 `[]`・highland なし。Ch21 waves は変更前とバイト一致。
  - 高さ判定：`highland_wall` は `isBlockingTerrain` 真・`damageWall` 不破壊（「0」表示）／`wallReachThrough` は弓・槍のみ真／崖上→石段上・崖上→麓の近接不可（弓は可）／崖上（頂上・中腹）で与ダメージ×1.15・弓/杖の射程+1、麓は1.0／石段経由の隣接移動は可、石段を経ない地面→崖上は不可／`wallBetween` は壁列で `highland_wall`、石段列は壁なし。
  - 固定座標：Ch26 W5 巨人 `(4,0)`／Ch32 W5・W6 名なしの王 `(4,1)` size2 維持／Ch27 W5 バン `(4,1)`／Ch30 W5 エスカノール `(4,1)`／Ch31 W5 ドラン `(4,1)`／Ch32 W5 `s4FreeCellNear` が頂上段に増援先を確保。
  - チャプターゲート：Ch1〜16・Ch17〜24・Ch25・Ch28・Ch29 と EXTRA/エンドレス/チュートリアルでは崖を追加しない。Ch21 は従来どおり（highland 16＋壁6＋石段2）。
  - 静的テンプレートのフォールバックでも退避成功・重なり0・孤立0。
- **全82 WAVE × 10シード回帰**：Ch17〜32 全82 WAVE × 10シード = 820回 `loadWave()` で例外0・地形重複0・敵/味方の障害重なり0・孤立0・岩泉個数一致。敵位置が変わるのは崖展開の対象19 WAVE（Ch26/27/30/31/32）の退避のみで、他章は敵位置不変。
- **v1025 回帰**：`test_s3_regression_1025.py`（Season 3 固有技）ALL OK、`verify_cliff_1025.py` ALL OK（`<div>` 399/399・`data:image/` 1件不変・`str_jp.json` 9,885キー v1024 とバイト一致・`sw.js` v1024 とバイト一致・CHAPTERS の差分は対象5章の waves terrain のみ・差分関数は `randomizeSeason3PlusTerrain` ＋新規2関数のみ）。`syntax_check.py` QuickJS 構文エラー0（Node.js 不在のため `node --check` は未実施）。
- **プレビュー PNG**：3段崖の盤面例（Ch26 W1・seed42 の実 `loadWave` 結果）を `downloads/terrain/v1025_3tier_cliff_preview.png` に書き出し。

※この版は公開済みです（木村さんの承認を得て公開しました）。
