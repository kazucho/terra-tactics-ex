- 1.103 (BUILD 1103): **ガルフ（`f3`）の「大地砕き」を図鑑・編成のスキル範囲（SKILL_PATTERNS.earth_crash.getCells＝自分中心・斜め含む周囲8マス）へ完全一致＋発火条件も周囲8マスの生存敵1体以上へ＋f1〜f19全員の図鑑黄色マス vs `freeUnitsAct` 実攻撃範囲の簡易監査（一致10・特殊2・相違7は報告のみ）（公開済み・Pickleが修正。node --check 未実施＝Node.js未導入・Python quickjs で構文＋実関数検証）** — ①`freeUnitsAct()` の `baseId === 'f3'` 分岐（`index.html` L19329 付近）: 旧「最寄りの敵(nearest)を中心に十字1マス」を廃止し、`skillPatternOf(a).getCells(a.x, a.y)` の実セル（＝ガルフ自身の斜め含む周囲8マス）に重なる生存敵全員を対象に。2×2大型は占有マスが1つでも入れば1回のみ。発火条件も `victims.length > 0`（斜め隣に敵がいるだけでも発動）。倍率1.2・同時ヒット（`Promise.all`）は維持。②`SKILL_PATTERNS.earth_crash` と `FREE_ACT_PROFILE.f3` にコメント同期（数値・getCells不変）。③f1〜f19監査: 一致＝f3(修正後)・f4(十字1)・f7(十字1)・f8(十字2・斜めなし)・f9(十字1)・f15(周囲2マス5×5)・f16(十字2・斜めなし)・f17(周囲2マス5×5)・f18(菱形2)・f19(菱形3)、特殊＝f1(召喚)・f6(コピー元の範囲)、相違＝f2(桂馬8マス vs 隣接噛み付き)・f5(十字2+自分 vs 隣接魅了)・f10/f12/f13(十字2 vs 射程3以内)・f14(自分+斜め1 vs 射程3以内)・f11(桂馬8 vs 最大4マス跳躍→隣接着地)はいずれも説明文どおりの実挙動で旧getCells側が実態と不一致のため未変更（ゲーム仕様・確率バランスは不変）。④版メタデータ: GAME_VERSION/_I18N_VERSION/?v=×4 を 1.103.508241、BUILD_NO 1103（index/sw）、sw.js ヘッダ・CACHE。data/str_jp.json（10471キー）・commands.html 不変。検証: Python quickjs 構文OK（index インラインscript・sw.js）・<div> 426/426・closeSettings無傷・実 freeUnitsAct で f3 が (3,5) の左(2,5)・右上(4,4)・右下(4,6) の3体に同時ヒット（522・maxPending=3）・周囲8マス8体命中・チェビシェフ距離2以上(1,5)/(5,3)は非命中・2×2大型は1回のみ・斜めのみでも発火・f8/f16は斜めに撃たず十字2マス命中を確認。
- 1.102 (BUILD 1102): **f20〜f25の放浪者挙動を説明文・SKILL_PATTERNSどおりの本物の範囲へ統一（十字3マス・十字1マス・周囲8マス）＋ガリィ50%凍結＋範囲攻撃の同時ヒット化（Promise.all: f3/f10/f11/f13/f20〜f25）＋ファラ0.29×4・ミカ0.41×3の倍率同期＋f25 1.3→1.6（公開済み・Pickleが修正。node --check 未実施＝Node.js未導入・Python quickjs で構文＋実関数検証）** — ①`freeUnitsAct()` の f20〜f25 簡易 `RP` 分岐（`index.html` L19707 付近）を廃止し、`skillPatternOf(a).getCells(a.x, a.y)` の実セル集合で範囲判定・`freeMoveToSkillRange` で範囲に入る位置へ移動・範囲内の生存敵全員へ `Promise.all` 同時ヒット（連撃は1発ごとに全員同時→次の発）。`freeHit()` 経由は不変。②f20 レイア 十字3マス・0.5×3連、f21 ファラ 十字1マス・0.29×4連=1.16（推定521維持）、f22 ミカ 十字1マス・0.41×3連=1.23（推定519維持）、f23 ガリィ 斜め含む周囲8マス・1.4＋命中敵に50%凍結（`freezeChance: 0.5`・`tryApplyStatus`・ボス除外）、f24 カリオストロ 斜めなし十字3マス・1.5、f25 プレラーティ 自分含む周囲8マス・1.6（1.3→1.6で説明文と一致）。③`SKILL_PATTERNS.phara_blade` の mult 0.65→0.29、`mika_claw` の mult 0.7→0.41 に同期（EXTRA敵版は `enemy.pattern` の cross/around で自前計算のため不使用・影響なし）。④同時ヒット化: f3 ガルフ「大地砕き」・f10 水着プリム「爆風」・f11 ヴァルハルト「着地の衝撃」・f13 水着ミコト「飛沫」の splash ループを `Promise.all` に変更。⑤`FREE_ACT_PROFILE` の f20〜f25 コメント同期・f25 mult 1.3→1.6。版メタデータ（GAME_VERSION/1.102.618407・BUILD_NO 1102・sw.js）更新。
- 1.101 (BUILD 1101): **dev モード時のみ Commands リンク再表示＋`-dis`（修練・覚醒解除）＋`unc`（未取得＋育成・物語記録リセット）＋`commands.html` 同期（公開済み・Pickleが修正。node --check 未実施＝Node.js未導入・Python quickjs で構文＋実関数検証）** — ①`refreshCommandsLink()`（`index.html` L25976 付近）を 1.074 の常時非表示から dev モード限定表示へ戻し、`isDevMode()`（`state.devNames === true`）を新設。dev 真で `hidden` を外し、リリース（`?release`）では `hidden` のまま。②コマンドパーサー（`applyCode` L27975〜28060 付近）と `debugGrantAllChars()` に `-dis` を追加: `ALL -dis`（所持キャラ全員の `disciplineCleared`・`evolved` を削除）／`ALL 10 -dis`／`キャラ名 -dis`（レベル不変）／`キャラ名 10 -dis`・`キャラ名 -dis 10`・`キャラ名 +5 -dis`・`キャラ名 -5 -dis`。`dis` と `-dis` の同時指定は後勝ち。結果モーダルに「修練クリア・進化を解除しました」を表示し `savePartyToStorage()` で保存。③`unc キャラ名 [キャラ名…]`（新規 `debugUnlearnChars()`）: スペース・全角スペース・読点区切り、大文字小文字不問。所持リスト（`ownedIds`）から除去、`partyIds` から離脱（0人なら `s1` カイトを残す）、`levels`・`disciplineCleared`・`evolved`・`discStoryClear`・`charSkins`・`newIds` を削除。カイト（`s1`）は除外、`RETIRED_IDS`（n9・n13）と不明名はスキップして結果モーダルに一覧表示。④`commands.html` に `-dis` と `unc` の説明を追記（レイアウト・他表記は不変）。⑤版メタデータ: `GAME_VERSION`/`_I18N_VERSION`/`?v=` を `1.101.734926`、`BUILD_NO` 1101（index/sw）、`sw.js` ヘッダコメント・`CACHE`。
- 1.100 (BUILD 1100): **リエル（`f1`）の幻獣召喚の攻撃力倍率を ×2 → ×4.0 に引き上げ（公開済み・Pickleが修正。node --check 未実施＝Node.js未導入・Python quickjs で構文＋実関数検証）** — `freeUnitsAct()` の `baseId === 'f1'` 分岐（`index.html` L19300 付近）の `power: Math.round(a.atk * (kind === 'light' ? 2.0 : 1.5) * 4.0)` のみ変更（旧 `* 2`）。リエル f1（atk 85）: 通常4種（火/氷/雷/風） `85 × 1.5 × 4.0 = 510`（ホーク `f8` 期待値 508 基準）、光幻獣（覚醒時40%） `85 × 2.0 × 4.0 = 680`（水着ミコト相当）。変更前は通常4種 255・光幻獣 340。トランス時・`freeHit` の `FREE_HIT_MULT = 3.4`・幻獣HP（`maxHp × 1.2`）・他キャラ・`data/str_jp.json` は不変。検証: Python quickjs 構文検査（index.htmlインラインscript・sw.js）OK・`<div>` 426/426・実コード f1 分岐で通常4種 `power===510`／光幻獣 `power===680`（実測）・`closeSettings()` 無傷。
- 1.099 (BUILD 1099): **放浪者共通倍率 freeHit を ×2.0→×3.4（`FREE_HIT_MULT`）＋ミカ・ファラの倍率を520前後へ再調整（ミカ0.41×3連=1.23・ファラ0.29×4連=1.16）＋ミミルのコピー刷新（放浪者のスキルもコピー可・回復スキルもコピー可・コピー元のATKを借りて×0.75・成功/例外/フォールバックの全経路でATK完全復元）＋巨人「うなじ」軽減から放浪者の一撃 'free' を除外＋FREE_ACT_PROFILE／AI評価／ヘルプ h0008「3.4倍」同期（公開済み・Pickleが修正。node --check 未実施＝Node.js未導入・Python quickjs で構文＋実関数検証）** — `freeHit()` の与ダメージ式计算を `ally.atk * mult * FREE_HIT_MULT` に統一（`FREE_HIT_MULT = 3.4` を新設し freeHit／ミミルのフォールバック相殺／AI評価 `foeResponseEval` で共有）。`freeUnitsAct` の RP を f21 `mult: 0.65→0.29`（4連=1.16、132×1.16×3.4≒521）・f22 `mult: 0.7→0.41`（3連=1.23、124×1.23×3.4≒519）、`FREE_ACT_PROFILE` を f21 `2.6→1.16`・f22 `2.1→1.23` に同期。ミミル（f6）のコピープールを `!o.free` 廃止（放浪者OK）・回復系ジョブも許可（除外は `orator`/`bard`/`summoner` のみ）・自分自身とミミル同士（`charBaseId !== 'f6'`）は除外に変更し、コピー実行時は `a.atk = src.atk` を一時適用して `finally` で必ず復元、フォールバック `freeHit` も `src.atk` で `MIMIC_COPY * spm / FREE_HIT_MULT` を打って `finally` 復元。`napeMitigationMult` は `cause === 'free'` で `return 1`（放浪者の一撃はうなじ軽減なし、`direct` は従来どおり ×0.5）。`data/str_jp.json` の `h0008` を「2倍」→「3.4倍」に同期（キー数10471不変）。検証: Python quickjs 構文検査（index.htmlインラインscript・sw.js）OK・`<div>` 426/426・`freeHit` 実測（ガルフ522／ミカ519／ファラ521）・全26放浪者 推定ダメージ集計・ミミルpool/ATK復元（成功・例外・フォールバック・回復コピー）・`napeMitigationMult('free')===1`／`'direct'===0.5` OK・検証108 OK / 0 NG。
- 1.098 (BUILD 1098): **属性壁（attrWall）全6章・29 WAVE の shape（row/col/ring/pillars）作り分け＋予告・発動セリフ完全一致＋Ch29予告統合＋属性壁の設置HPを満タン3へ（公開済み・Pickleが修正。node --check 未実施＝Node.js未導入・Python quickjs 検証）** — `attrWallPickCells` に shape を実装（`row`＝中央寄り y2〜7 の連続横壁・通り道を残す／`col`＝x1〜6・y2〜7 の連続縦壁／`ring`＝ボス周囲 距離1〜2／`pillars`＝散発の柱、`dark` は従来どおり名封じ）。全29 WAVE に `shape`・`count`（3〜4）・`period`（2〜3）を設定し `attrWallEventAt` は `shape` を返す。`attrWallWarnMsgFor`／発動テキストを形と属性で一致（`pillars`＝「柱」、`row`/`col`/`ring`＝「壁」、旧「二つ」文言と `warnTwo` を撤去）。Ch29 のWAVE開始予告を `s3RemakeWaveStartWarn`（全章の wave.attrWall 対応）へ統合し `s4WaveStartWarn` は二重予告防止のため no-op 化（Ch29 のターン毎の予告・発動は `s4AttrWallCheck`）。`attributeWallPlace` の設置 `hp: 2` → `hp: 3`（Ch24で発覚した「出た瞬間に1段階壊れた状態」の修正）。予告座標の事前確定（`_attrWallNextCells`/`_attrWallNextTurn`）は完全維持。
- 1.097 (BUILD 1097): **Ch31 の表記・誤字修正3点（公開済み・Pickleが修正。node --check 未実施＝Node.js未導入・Python quickjs 検証）** — `s9804`（Ch31 W4 古竜）「……名モ、罪モ、ココヨリ先へ入れる」→「……名モ、罪モ、ココヨリ先へ入レヌ」、`s9838`（Ch31 W5 エルン）と `s9853`（Ch31 W5 戦闘後エルン）の外側の不要なカギ括弧「」を除去。小説 `data/novel_jp.json`・`docs/pincer_tactics_novel_season4.md` の Ch31 古竜セリフも「入レヌ」へ同期（小説の会話括弧は維持）。`data/str_jp.json` の変更は3キーのみ・キー数不変（10471）。
- 1.096 (BUILD 1096): **Ch31 W4「回廊を死守する古竜」をバランス・演出刷新（古竜ATK1500→420・味方ダメージ90%カット維持＋浮動表示は実減分・1手番目即時全滅を撤去し4〜5ターンで全滅→5手番目「崩れの裁き」）＋救出演出を entry→slash1（横一閃 -4999・HP5000）→slash2（縦一閃＋十字白閃光 -5000・HP0両断）→heal の2連撃へ分割（代替はムサシ横一文字→コジロウ縦一閃）＋エルン（f37）の初帰還・合流を Ch31 W4 に統一（Ch23/24の先行帰還・Ch31 W1〜W3のf37発言・interlude_arno・f36修練3話を整合、小説S3/S4のCh21/23/24/31/32同期・公開済み・Pickleが修正。node --check 未実施＝Node.js未導入・Python quickjs 検証188 OK/0 NG）** — `ch31w4e0` の `atk` を `1500→420`（HP9999・cdMax2など不変）、敵ターンループの即時 `s4ForcedDragonWipe` 直呼びを撤去し5手番目（`turn>4`）または自然全滅から救出へ。`landHit` の90%カット（`Math.max(1, Math.round(amount*0.1))`）は通常攻撃・スキル共通のまま維持し、`_forcedDragonCut` を `reacted` に追加して浮動表示を `dealt` に統一＋1手番1回「硬い鱗に弾かれた」。救出は `s4ForcedDragonEntryFx`→`s4ForcedDragonSlash1Fx`（横一閃・-4999・HP9999→5000・sleep760）→`s4ForcedDragonSlash2Fx`（縦一閃＋十字白閃光・-5000・HP0両断・sleep680）、`s4ForcedDragonRescueFx` は互換ラッパー。新規24キー `s10420`〜`s10443`・変更7キー・削除17キー。Ch23/24は未帰還へ、小説 `novel_jp.json` と `pincer_tactics_novel_season3.md`/`season4.md` を完全同期。`interlude_arno` と `DISC_MIN_STORY f36` の先行応答も撤去。
- 1.095 (BUILD 1095): **ライデン（p4/mage_thunder）の icon／awIcon を透過化＋修練の素キャラアイコンをドット絵モード対応（公開済み・Pickleが修正。node --check 未実施＝Node.js未導入）** — 未透過だった `PRESET_ART.mage_thunder.icon`（140×140 RGB・透過0%・背景#E8E6F0）と同 `awIcon` を、透過済み `full`（386955e119419fc2）／`awFull`（c3024225bdd48f9e）から旧アイコンと同じ顔アップ画角（364×364・269×269）で切り出した 140×140 RGBA WebP へ差し替え（新 `assets/166164df7b03ac85.webp`・`assets/37e78e69e943fbfb.webp`、旧 `fa2b1288b26ab481`・`18b4ccddad611f6b` は温存）。`baseIconOf(id)` はスキン無視のまま `state.dexDotIcon` のドット絵モード時に元キャラの `DOT_ART[c.id]` の evoIcon/awIcon/icon を返し（無ければ PRESET_ART フォールバック）、通常バトル・図鑑のスキン表示（dispName・iconSrcOf・artEntryOf 等）は不変。
- 1.094 (BUILD 1094): **残りf*24人（72話）追加・現役全125人375話コンプリート（公開済み・Pickleが修正）** — `DISC_MIN_STORY` を25人75話→**125人375話**へ拡張（既存101人303話は不変）。追加は f1〜f10・f12〜f25 の24人×3話＝72話（封印 n9・n13 を除く現役全員）。新規72話の形式は **盗賊団9／魔獣11／防衛11／ギミック12／立ち会い(rival)9／影20**。3話構成は24人すべてユニーク。立ち会いは リエル↔フェンリル／ミミル→カイト／ホーク→ヒルダ隊長／水着バルガス↔水着プリム／水着ミコト→水着セラ／レイア↔ミカ／ファラ→ガルフ／プレラーティ→カリオストロ の9話。**共闘ゲスト**：`DISC_BATTLE_PLAN` の `allyIds`（26話）を既存 `allyGuestSpawn` で一時参戦。**盤面**：既存236話＋新規52話＝**288話すべてシグネチャ（形式・地形・敵座標）ユニーク**（新規52/52・既存236話とも重複0）。防衛 `s3flag` は新規11座標すべて別。`data/str_jp.json`・`data/novel_jp.json`・`gallery.html`・`commands.html`・`manifest.json` は不変（新規i18nキーなし）。`<div>` 426/426。`GAME_VERSION`/`_I18N_VERSION`/`?v=`/`sw.js` CACHE・`BUILD_NO` を `1.094.883533` / 1094 に更新。Python `quickjs` で構文＋全375話 buildDisciplineRun 実生成検証（198 OK / 0 NG・RESULT ALL OK）。**`node --check` は未実施**（Node.js 未導入・Python quickjs 使用・Pickleが修正）。**公開済み（2027-01-02）**
- 1.093 (BUILD 1093): **伝説・コラボ組33人（99話）ミニストーリー追加＋修練一覧の元キャラ固定（公開済み・Pickleが修正）** — `DISC_MIN_STORY` を全101人×3話＝303話へ拡張（既存68人204話は不変）。追加は k1〜k25（25人）＋x1〜x8（8人）＝33人。新規99話の形式は **盗賊団16／魔獣13／防衛14／ギミック15／立ち会い(rival)18／影23**。3話構成は33人すべてユニーク（同じ3連0人・影が3話目11人・影0話10人・影1話目5人/2話目7人）。原作リスペクト全開：七つの大罪（x1〜x8）＝メリオダス↔バン、キング↔ディアンヌの相互立ち会い・エスカノール（昼夜口調切替）→マーリン・エリザベス→メリオダス。フリーレン組（k12〜k19）＝フリーレン↔アウラの再戦、フェルン→フリーレン様、ヒンメル→フリーレン、シュタルク↔アイゼンの師弟手合わせ、ザイン・ハイター・デンケン・メトーデ・ゲナウ・ゼンゼ・ラントの一級魔法使い試験組。七旗の試練場（k1〜k7）＝ルディ↔アイリーン、スパイク↔ジェイブ、クリス→ルディ。**共闘ゲスト**：`DISC_BATTLE_PLAN` の `allyIds`（36話）を既存 `allyGuestSpawn` で一時参戦。**修練一覧の元キャラ固定**：`renderDisciplineList` がスキン適用中でも `baseIconOf`・`baseCharNameOf`・`baseCharTitleOf`（進化時は素の進化称号）で元キャラのアイコン・名前・称号を表示（通常バトル・図鑑・`dispName`／`iconSrcOf` は不変）。**盤面**：地形モチーフ・敵初期配置・敵編成をキャラの属性・武器・題材に直結し、**新規76話すべて盤面シグネチャがユニーク（76/76・既存160話とも重複0）**。防衛の石碑は14座標に分散（各1回）、地形シグネチャ64種・敵初期座標セット48種。`data/str_jp.json`・`data/novel_jp.json`・`gallery.html`・`commands.html`・`manifest.json` は不変（新規i18nキーなし）。`<div>` 426/426。`GAME_VERSION`/`_I18N_VERSION`/`?v=`/`sw.js` CACHE・`BUILD_NO` を `1.093.517284` / 1093 に更新。Python `quickjs` で構文＋全303話 buildDisciplineRun 実生成＋修練一覧スキン無視・共闘ゲスト検証（199 OK / 0 NG・RESULT ALL OK）。**`node --check` は未実施**（Node.js 未導入・Pickleが修正）。**公開済み（2027-01-02）**
- 1.092 (BUILD 1092): **オリジナル組43人（129話）ミニストーリー追加＋第6形式 ⚔️ 立ち会い（rival）＋共闘ゲスト（公開済み・Pickleが修正）** — `DISC_MIN_STORY` を全68人×3話＝204話へ拡張（既存25人75話は不変）。追加は p*14人＋f37エルン＋n*28人（n9・n13は除外）。新規129話の形式は **盗賊団21／魔獣23／防衛23／ギミック23／立ち会い(rival)15／影24**。3話構成は物語から逆算し、同じ3連パターンを最大2人まで・**35種のユニーク構成**（影が3話目は9人だけ・影0話が19人）。**第6形式 `rival`（⚔️ 立ち会い）**を追加：`DISC_MODE_BADGE` に `rival`、`DISC_BATTLE_PLAN` の rival 15話はライバル本人の `presetArt`・クラス・技名・属性で作る1対1ミラーユニット（例：p8ムサシ↔p17コジロウ、p14幼バルガス↔n23幼モルガナ、n7サクラ↔n19リー・ファン↔n32ケヤキ、n15リリム↔n24ヴェル、p16リオ↔n22ノア、n20ジークフリート↔p21ホノカ、f37エルン↔f35ヒルダ、n25ニクス／サラ↔p9フロスト）。**共闘ゲスト**：`DISC_BATTLE_PLAN` の `allyIds`（27話）を `disciplineEventSupport` で既存 `allyGuestSpawn` により一時参戦（`_camp P` のAI放浪者・partyConfig/ownedIds/セーブ非書込・同表示の重複は既存判定で回避）。**盤面バリエーション**：地形モチーフ（岩/棘/泉/属性壁/魔法陣/防衛碑の位置違い）・敵初期配置テンプレート・敵編成をキャラの属性・武器・題材に直結し、**新規105話すべて盤面シグネチャがユニーク（105/105）**。防衛の石碑は左/右/前線/後衛/角/城壁型に分散、盗賊団は横一線/楔形/挟み撃ち/縦隊/二列/包囲/斜線など。強さは総HP倍率3.0〜11.0・最大ATK倍率0.8〜1.25。`data/str_jp.json`・`data/novel_jp.json`・`gallery.html`・`commands.html`・`manifest.json` は不変（新規i18nキーなし）。`<div>` 426/426。`GAME_VERSION`/`_I18N_VERSION`/`?v=`/`sw.js` CACHE・`BUILD_NO` を `1.092.829723` / 1092 に更新。Python `quickjs` で構文＋全204話 buildDisciplineRun 実生成＋共闘ゲスト・バッジ検証（172 OK / 0 NG・RESULT ALL OK）。**`node --check` は未実施**（Node.js 未導入・Pickleが修正）。**公開済み（2027-01-02）**
- 1.091 (BUILD 1091): **ミニストーリー全75話バトル形式刷新（公開済み・Pickleが修正）** — 25人×3話の `DISC_MIN_STORY` 各話に `mode` を付与し、**影20話**（従来の自分の影バトル維持）／**🗡️ 盗賊団 17話**（既存の盗賊・傭兵・刺客系 `presetArt` の4〜5体）／**🐉 魔獣・ゴーレム 13話**（高HPボス1体＋取り巻き2体）／**🛡️ 防衛 13話**（中央に `s3flag` の防衛対象＋寄ってくる敵3〜4体＋開幕メッセージ「防衛対象を守りながら敵を退けろ！」）／**🧩 ギミック 12話**（`rock`・`spring`・`wall`(属性壁)・`spike`・視覚専用 `magiccircle` の盤面＋弱点属性・順番示唆の敵名）に振り分け（表セルどおり計75話）。`DISC_BATTLE_PLAN`（非影55話の敵編成・地形・タイトル・開幕メッセージ）を新設し、`buildDisciplineRun` は非影話のみ同プランから敵・地形を生成（敵は本人 `effChar` を雛形に kit キャラのジョブ・武器・属性・スキルパターンと既存敵 `presetArt` を着せたミラーユニット、`_foe/_mirror/_camp='F'`）。影20話・通常修練（`episode === 0`）は従来コードのまま不変。非影55話の `post` は影話者（S）を出さず、地の文＋本人の言葉へ最小改変（文末「。」なし・メタ語なし・NG口調0件）、`pre` は影前提の2行（バルガス1話「私の影と…」・2話「影が、また来ます」）のみ修正。`openDiscStoryModal` の各話ボタンに形式バッジ（🗡️ 盗賊団／🐉 魔獣／🛡️ 防衛／🧩 ギミック／🌑 影）を span で表示し `<div>` は増やさず 426/426、モーダル説明文を「会話のあと、その話の相手との修練に挑みます。」へ一般化。非影話の戦中影掛け合い・敗北時の影話者を停止。タイトルは「盗賊団戦：… ― バルガスの修練」形式で開幕から形式が分かる。`data/str_jp.json`・`data/novel_jp.json`・`gallery.html`・`commands.html`・`manifest.json` は不変。`GAME_VERSION`/`_I18N_VERSION`/`?v=`/`sw.js` CACHE・`BUILD_NO` を `1.091.267585` / 1091 に更新。Python `quickjs` で構文＋実関数検証（171 OK / 0 NG・RESULT ALL OK）。**`node --check` は未実施**（Node.js 未導入・Pickleが修正）。**公開済み（2027-01-02）**
- 1.090 (BUILD 1090): **修練一覧の左右2ボタン化（公開済み・Pickleが修正）** — 修練一覧（`openDisciplineSelect` / `renderDisciplineList`）で、`discStoryOpen(c.id)` が真のキャラ（ミニストーリーがある25人・解放済み。解放章クリアで真）の行に **左右2ボタン** を表示: 左 **`⚔️ 修練`**（`enterDisciplineFormation('${c.id}', 0)` で通常修練へ直行）／右 **`📖 物語 (X/3)`**（`X` は `discStoryClearedCount(c.id)`・既存キー `s6325`「物語」再利用・`openDiscStoryModal('${c.id}')` で1〜3話モーダルを開く）。行全体は `span`（`title-btn fancy-border disc-row`・display:flex・`<button>` の入れ子を避けるため）にし、行タップは従来どおり通常修練（`enterDisciplineFormation('${c.id}', 0)`）へ入場、各ボタンは `event.stopPropagation()` で行クリックとのバブリング二重発火を防止。2ボタンは `grid grid-cols-2 gap-2 w-full` の等幅（左: fuchsia 系・右: sky 系・`text-[12px]`・`whitespace-nowrap`）で、スマホ幅 360〜390px（一覧幅 `w-[21rem] max-w-[92vw]`・内側 px-3）でも折り返し崩れなく収まる。`discStoryOpen(c.id)` が偽のキャラ（ストーリー無し・未解放）は従来どおりの行ボタン（`enterDisciplineFormation('${c.id}')` の1ボタン表示のまま）。既存の図鑑詳細の2ボタン分離（1.086）・報酬（初回+5／以降+3）・覚醒/進化条件・セーブ形式（`state.discStoryClear`）・`state.partyConfig` 順は一切不変。`data/str_jp.json`・`data/novel_jp.json`・`gallery.html`・`commands.html`・`manifest.json` は不変（新規i18nキーなし）。`GAME_VERSION`/`_I18N_VERSION`/`?v=`/`sw.js` CACHE・`BUILD_NO` を `1.090.337293` / 1090 に更新。Python `quickjs` で構文＋実関数検証（125 OK / 0 NG）。**`node --check` は未実施**（Node.js 未導入・Pickleが修正）。**公開済み（2027-01-02）**
- 1.089 (BUILD 1089): **Ch30 W5「傲慢の試練・日輪の刻」取り巻き雑魚＋2体増量（3体→5体・エスカノール込み6体・公開済み・Pickleが修正）** — `ch30w5e4` **フレイムナイト**（`en_flameknight`・`紅蓮斬り`・(0,1)・`maxHp: 4700`/`hp: 4700`・`atk: 374`・`cdMax: 2`・`cd: 1`・`pattern: \"adjacent\"`・`element: \"fire\"`・`statusResist: 0.1`）と `ch30w5e5` **炎のシスター**（`en_sister_fire`・`残り火の裁き`・(7,1)・`maxHp: 4900`/`hp: 4900`・`atk: 374`・`cdMax: 2`・`cd: 2`・`pattern: \"around\"`・`element: \"fire\"`・`statusResist: 0.1`）を既存取り巻きと同じ基準で追加（既存3体 `ch30w5e1` (1,2)・`ch30w5e2` (6,2)・`ch30w5e3` (3,0) は不変・座標重複なし）。配置は崖上 (0,1)・(7,1) で既存 `presetArt`・地形・階段・味方初期位置（下3行）・記憶の碑（`s3flag`：W5 は未配置）と非重複、実行時の地形再構成（`cliffSpecForWave` Ch30：崖上 行0〜2・壁 行3・岩 行5〜6・泉 行8）でも崖上。`ch30w5e0` エスカノール（記憶）の `around`＋`knockback` 等は不変、正午バフ `s4SunClockCheck()` は引き続き W5 の `sinpride`/`_sunLord` のみ（追加2体は `element: \"fire\"` でもバフ非適用）。`data/str_jp.json`・`data/novel_jp.json`・`gallery.html`・`commands.html`・`manifest.json` は不変。`GAME_VERSION`/`_I18N_VERSION`/`?v=`/`sw.js` CACHE・`BUILD_NO` を `1.089.417263` / 1089 に更新。Python `quickjs` で構文＋実データ検証（153 OK / 0 NG）。**`node --check` は未実施**（Node.js 未導入・Pickleが修正）。**公開済み（2027-01-02）**
- 1.088 (BUILD 1088): **Ch30 エスカノール＆記憶の碑 改修（4点セット・公開済み・Pickleが修正）** — ① Ch30「日輪の刻」: `s4SunClockCheck()` の正午バフ（×1.35）を W5 のエスカノール本人（`e.presetArt === 'sinpride' || e._sunLord`）のみに限定し、W1〜W4 の炎属性雑魚（`e.element === 'fire'`）への適用を廃止（倍率テーブル 0.85 / 1.0 / 1.35 / 0.9 は維持）。② Ch30 W5 エスカノール（`ch30w5e0`・クルーエル・サン）を `pattern: "row"` → **`"around"`** ＋ **`effect: "knockback"`** に改修（`maxHp: 9100`・`atk: 374`・`cdMax: 2` 他は不変、上下挟みハメ殺しを解消）。③ 記憶の碑（`s3flag`）の盤面描画を文字枠「碑」から**透過石碑画像**（新規 `assets/8bf830d27a5dfe4d.webp`・256×256 RGBA）へ差し替え（`TERRAIN_ART.s3flag` 更新＋専用分岐で `<img>`・`width:92%;height:92%;object-fit:contain;filter:drop-shadow(0 2px 4px rgba(0,0,0,0.65));`）。④ 記憶の碑（`s4MonumentCheck()`）の加勢を **`Math.random() < 0.5` の50/50ランダム**に: **旧勇者一行4人** `['k12', 'k16', 'k17', 'k18']`（フリーレン・ヒンメル・ハイター・アイゼン）を新規スポーンし `_memoryPhantom: true` で**青白い半透明オーラ**（`opacity: 0.78; filter: drop-shadow(0 0 8px rgba(125,211,252,0.85)) brightness(1.08) saturate(0.85);`＋`renderUnits` の `memory-phantom` クラス）・浮遊テキスト「記憶の碑が応えた！旧勇者の幻影が加勢する！」、**新勇者一行4人** `['k12', 'k13', 'k14', 'k15']`（フリーレン・フェルン・シュタルク・ザイン）は通常ゲスト・「記憶の碑に光が灯った！新勇者一行が駆け付けた！」。1 WAVE に1回・`_s4MonumentDone`・他章/EXTRA/エンドレス不可は維持。`data/str_jp.json`・`data/novel_jp.json`・`gallery.html`・`commands.html`・`manifest.json` は不変。`GAME_VERSION`/`_I18N_VERSION`/`?v=`/`sw.js` CACHE・`BUILD_NO` を `1.088.859296` / 1088 に更新。Python `quickjs` で構文＋実関数検証（190 OK / 0 NG）。**`node --check` は未実施**（Node.js 未導入・Pickleが修正）。**公開済み（2027-01-02）**
- 1.087 (BUILD 1087): **Ch31 W4「崩れを守る古竜」激アツ改修（公開済み）** — ① 古竜（`_forcedDragon`・`ch31w4e0`）のHPを 120,000 → **9,999**（`maxHp`/`hp`、`forcedDefeat` のため Ch31 倍率は掛からず 9999 固定）。② 全滅→救出演出: 敗北画面になりかけた一瞬の溜め `s4ForcedDragonTensionFx()`（倒れた味方マスへの赤警告フラッシュ＋盤面シェイク＋地鳴り。暗転の帯・無言テキストは撤去）→ `s4ForcedDragonRescueFx(dragon, style)` が**縦2列槍＋十字（クロス）閃光**で古竜へ **`-9999` ダメージポップ**→両断（HP0・death-ghostで消滅）→ `s4ForcedDragonHealFx(mode)` で全員回復。**通常ルート**（`n20`・`n2`・`n21` が自軍に誰もいない）: エルン（`f37`）が援軍を呼びに行き、ジークフリート（`n20`・ジェイブの伝言）＋ルアナ（`n21`・同行）が駆けつける。演出はペルシヴァル（`n2`）の槍撃と同じ**縦2列**（`flashSkillTiles`＋`playSkillEffect(...,'slash','#60a5fa')`）＋**クロス閃光**、回復は再生薬の霧。**代替ルート**（`n20`/`n2`/`n21` のいずれかが自軍の戦闘参加キャラにいる場合）: さっきまで共に戦っていた瀕死のキャラが「遅れてすまない」と駆けつける矛盾を避け、エルン（`f37`）が**ムサシ（`p8`・居合・横一文字）とコジロウ（`p17`・燕返し・縦一閃）**の援軍を連れてくる。演出はムサシの**横一文字**（横2行・炎の赤）→コジロウの**縦一閃**（縦2列・風の緑）→**十字クロス閃光**＋`-9999`両断、回復はエルンの一声。`defeatEvents` に演出マーカー `["FX","rescue"]`・`["FX","heal"]` を追加し、`s4ForcedDefeatSpec` が編成（`s4ForcedDefeatRescueInParty`・`charBaseId` 判定）で台本（通常／`S4_CH31W4_ALT_DEFEAT_EVENTS`）を切替。`s4ForcedDefeatScene` は1行ずつ再生。各段は try/catch で保護。`guests`・Ch32 の編成は不変。③ セリフ刷新: 冒頭 s9800〜s9803・s9805・s9806 の負けフラグ全開セリフ（「下がれ！これは勝てる相手じゃない」「古竜の猛攻を耐え抜きます！」等）を撤去し正面から挑むセリフへ、`defeatEvents` は s9807・s9810（ジークフリート＝**ジェイブからの伝言**＋エルンが呼びに来た）・s9811（ルアナ＝**ジークフリートに同行**・散歩設定を廃止）を刷新、通常ルートはエルンの s10410・s10411、最後に新規 `s10409` ジークフリート「**俺たちも行くぞ**」でW5へ。代替ルートは s10412〜s10419（エルン「援軍を連れてきました！」・ムサシ・コジロウの台詞）。未使用の旧台本キー `s9815`〜`s9833`（暗転のト書き「――暗転。全ての音が、遠のいた。」s9816・「回廊を歩いていたら」散歩設定・ご都合旧稿）を削除。`data/str_jp.json` は 10,472 → 10,464キー（刷新9・新規11・削除19）。`data/novel_jp.json`・`docs/pincer_tactics_novel_season4.md` の小説 Ch31 W4 も本編へ同期。他章・他WAVE・Ch32・`gallery.html`・`commands.html`・`manifest.json` は不変。`GAME_VERSION`/`_I18N_VERSION`/`?v=`/`sw.js` CACHE・`BUILD_NO` を `1.087.088619` / 1087 に更新。Python `quickjs` で構文＋実関数検証（334 OK / 0 NG・RESULT ALL OK）。**`node --check` は未実施**（Node.js 未導入・Pickleが修正）。**公開済み（2027-01-02）**
- 1.086 (BUILD 1086): **2段崖統一・階段3マス・ゲストAI階段回避・図鑑の修練/物語分離（公開済み）** — ① 3段崖を廃止し、`cliffSpecForWave` の Ch26（ci 25）・Ch30（ci 29）・Ch32（ci 31）も Ch21/27/31 と同じ2段崖（`topRows:[0,1,2], midRows:[], wallRows:[3], rockRows:[5,6], springRows:[8]`）へ統一（Ch31 W4 は従来どおり `null`）。Ch32 最終ボス（名なしの王 size2・(4,1)）は y=1〜2 に収まり壁行 y=3 と非重複。② 各壁行の石段 `highland_stairs` を 2列 → 3列（左ゾーン x=0〜2・中央ゾーン x=3〜4・右ゾーン x=5〜7 から各1列＝必ず別列）。③ ゲスト/サポート等のAI放浪者（`free`）の移動先選択で `highland_stairs` を後回しにする共通ペナルティ（`roamerAvoidStairs`/`roamerStairsPenalty`）を `freeMoveToward`・`bfsFirstStep`・`freeMoveToSkillRange`・`freeFlee`・`freeWander`・f11 `_f11DiveTo`・f8 ヴァッシュ・f15 に追加。非階段の候補が無い場合や攻撃・スキル実行に支障が出る場合は階段を許可し、動けなくならないフォールバック安全設計。④ 図鑑キャラ詳細の `enterDisciplineFromDex` は常に `enterDisciplineFormation`（通常修練へ直行）に変更。`discStoryOpen(id)` が真のときだけ横並びに「📖 物語 (X/3)」ボタン（既存キー `s6325` 再利用）を追加して `openDiscStoryModal` を開く。モーダルからは通常修練ボタンを撤去し1〜3話専用に。報酬（初回+5／2回目以降+3）・覚醒条件（`disciplineCleared`）・進化条件（`evolutionUnlockedOf`）・セーブ形式（`state.discStoryClear`）は不変。`GAME_VERSION`/`_I18N_VERSION`/`?v=`/`sw.js` CACHE・`BUILD_NO` を `1.086.197050` / 1086 に更新。Python `quickjs` で構文＋実関数検証（128 OK / 0 NG）。**`node --check` は未実施**（Node.js 未導入・Pickleが修正）。**公開済み（2027-01-02）**
- 1.085 (BUILD 1085): **EXTRA「魔女の結界」STAGE4「希望の矢」改修（公開済み）** — `f32`（鹿目まどか）に吹き飛ばし `effect: 'knockback'` を追加し、`m` を `25.5 → 18.0` へスリム化（HP 13,260→9,360）。他プロパティ（`p: 'boss_nova', cd: 2, x: 3, y: 1, boss: true, resist: 0.3, atkM: 1.4, leap: true, enrage: true, summoner: 'en_wraith', summonName: '使魔'`）はすべて維持。使魔（`familiar_a` / `familiar_b`）を 2体 → 4体 に増量（`{mob:'familiar_a', m:3.7, x:1, y:3}`・`{mob:'familiar_b', m:3.7, x:6, y:3}`・`{mob:'familiar_a', m:3.7, x:2, y:4}`・`{mob:'familiar_b', m:3.7, x:5, y:4}`、HP 各1,480/1,295）。STAGE4合計HPは 15,000 → 14,910（1.083 と同じ約15,000水準）。座標重複なし・地形（rock (0,4)/(7,5)・spring (4,7)）重複なし・味方初期位置（y=8/9）重複なし・盤面内。他WAVE・他ステージ・他カテゴリ・会話・`X_MOBS`・`data/str_jp.json`・`data/novel_jp.json`・`gallery.html`・`commands.html`・`manifest.json` は不変。`GAME_VERSION`/`_I18N_VERSION`/`?v=`/`sw.js` CACHE・`BUILD_NO` を `1.085.558957` / 1085 に更新。Python `quickjs` で構文＋実関数検証（104 OK / 0 NG・RESULT ALL OK）。**`node --check` は未実施**（Node.js 未導入・Pickleが修正）。**公開済み（2027-01-01）**
- 1.084 (BUILD 1084): **全12EXTRAカテゴリ（VS BATTLE除く）の全制覇後に締め会話を追加（公開済み）** — 最終WAVE撃破後・エンディングスプラッシュ（`showExtraEnding`）の直前に、`extraEndingLinesFor(ex)` が返すカテゴリ別の締め会話（各3〜4行・計45行）を `playStageEventLines` で再生。話者・アイコンは既存の `guestDisplayOf`（コラボ7作品＝パックのスキン名・アイコン／通常EXTRA5作＝原作実名・素のアイコン）、文は `data/str_jp.json` の新規キー `s11043`〜`s11087`（45個、10,427→10,472キー）。対象: 七旗の試練場（4行）・千年の旅路（3行）・大陸魔法試験（4行）・サマーバケーション（4行）・七つの大罪（4行）・ノイズ襲来（4行）・アクセルの日常（4行）・大魔闘演武（4行）・魔国連邦防衛戦（4行）・賞金首の街（3行）・魔女の結界（3行）・壁の向こう側（4行）。VS BATTLE・修練・null／空／未知カテゴリは `[]`（即エンディング）。既存キー・敵スペック・報酬・ドロップ・進行・セーブ形式・`gallery.html`・`commands.html`・`manifest.json`・`data/novel_jp.json` は不変。`GAME_VERSION`/`_I18N_VERSION`/`?v=`/`sw.js` CACHE・`BUILD_NO` を `1.084.681191` / 1084 に更新。Python `quickjs` で構文＋実関数検証（Python quickjs で構文＋実関数検証 275 OK / 0 NG・RESULT ALL OK）。**`node --check` は未実施**（Node.js 未導入・Pickleが修正）。**公開済み（2027-01-01）**
- 1.083 (BUILD 1083): **壁の向こう側以外の他11EXTRAを進撃級へ引き上げ（公開済み）** — 「壁の向こう側（進撃）」以外の11 EXTRAカテゴリ（七旗の試練場・千年の旅路・大陸魔法試験・サマーバケーション・七つの大罪・ノイズ襲来・アクセルの日常・大魔闘演武・魔国連邦防衛戦・賞金首の街・魔女の結界）の敵HP・ATKを、全WAVE合計HP 約15,000（実測 14,981〜15,014）・平均ATK 約200（EXTRA_FOE_FX の atkM を除く実測 198.8〜203.4）へ引き上げ。`EXTRA_CATS` の stage `atkM`（無いSTAGEは新設）と各敵 `m`（モブは `m` を付与）・WAVE別補正の `foe.atkM` のみで調整し、壁の向こう側・VS BATTLE・通常章 Ch1〜32・エンドレス（`X_MOBS` 基礎値不変）・`EXTRA_FOE_FX`・gimmick・pool・地形・会話・ドロップ・cd/cdMax・初期cd=1 は不変。サマーバケーションSTAGE4はボス k11 の atkM を 0.64 に抑え（ATK 305）、幼い5体を atkM 1.18 で補正。アクセルの日常はめぐみん p3 の自爆 atkM 2.2→1.6（ATK 234→286）。大魔闘演武は W1/W2 ランダム編成（6/14 抽選）の `GMG_FOE_PROFILE.m` を中間圧縮（α=0.65・ベースHPを下回る個体はベース維持）で再設計（期待合計HP 11,638→15,001・抽選範囲 13,450〜16,786）し p4 を明示追加、stage atkM 1.728。版 `1.083.216127`。**公開済み（2027-01-01）**。node --check は未実施（Node.js 未導入・QuickJS 検証済み）（Pickleが修正）
- 1.082 (BUILD 1082): **進撃の巨人コラボ全53行の原作口調・一人称・決め台詞を磨き上げ（公開済み）** — EXTRA「壁の向こう側」の `s10741`〜`s10793` 全53行（使用38行＋未使用15行）のうち38行を更新。エレン＝一人称「俺」＋「駆逐してやる」（s10788）・「戦え」（s10783）・「自由」（s10779）を各1回だけ、ミカサ＝「私」の寡黙な守り（「…エレンの後ろは、私が守る。近づく奴は、逃がさない」）、アルミン＝「僕」の分析と芯（「僕たちならできる」）、リヴァイ＝「チッ」「オイ」「掃除」「悔いが残らない方を自分で選べ」、エルヴィン＝「俺」の号令（「心臓を捧げよ！」は s10775 の1回のみ・未使用 s10789 は「俺に続け！」へ）、ハンジ＝「私」＋「素晴らしい！」、サシャ＝「私」＋素朴な敬語と芋、ジャン＝「俺」の本音、ライナーは不変。`shingekiWaveLines` の話者・行数・構成は不変（index.html は版メタデータ5行のみ）。文末「。」0件・メタ語0件・「……」0件・一人称NG 0件。版 `1.082.352931`。**公開済み（2027-01-01）**。node --check は未実施（Node.js 未導入・QuickJS 検証済み）（Pickleが修正）
- 1.081 (BUILD 1081): **七つの大罪 口調磨き上げ＆「さてさてさ〜て」整理（公開済み）** — 修練 `s4433`/`s4439`・Ch25 本編 `s8720`/`s8724`/`s8725`・EXTRA「七つの大罪」`s10914`〜`s10938`（25行）の口調を原作リスペクトで磨き上げ。メリオダスの「さてさてさ〜て」連打は Ch25 冒頭 `s8712` の1回だけに絞り、残りは「にししっ！」の〆・「しょうがねぇ」「団長命令だ」へ分散。バン＝「団ちょ」呼び＋「〜じゃねぇの」「〜ってんだ」、ディアンヌ＝「キミ」呼び、キング＝「オイラ」＋気弱な優しさ、ゴウセル＝観察・分析の「〜だろう」「〜だ」、マーリン＝「〜というもの」、エスカノール＝「〜です」「〜でしょう」の丁寧語見下し＋「太陽そのもの」「傲慢の罪」、エリザベス＝穏やかな「〜です・〜ます」。`data/novel_jp.json` は Ch25 の block29（`s8724` と同期）・block158（「にししっ」）の2箇所を更新。文末「。」0件・メタ語0件・「……」0件・名前自己名乗り0件・NG口調0件。版 `1.081.379549`。**公開済み（2027-01-01）**。node --check は未実施（Node.js 未導入・QuickJS 検証済み）（Pickleが修正）
- 1.080 (BUILD 1080): **常設EXTRA 4作の全WAVE冒頭に原作リスペクト掛け合い** — `七つの大罪`（全3STAGE: 罪の顕現／隊長と両翼／七つの大罪・総力戦）・`七旗の試練場`（全4STAGE・5WAVE）・`千年の旅路`（全4STAGE・7WAVE）・`大陸魔法試験`（全4STAGE）に WAVE 冒頭の掛け合いを追加。`sinsWaveLines`／`shichikiWaveLines`／`sennenWaveLines`／`shikenWaveLines` を新設し、`EXTRA_CATS` の各STAGEに `gimmick`（`sins`／`shichiki`／`sennen`／`shiken`）を付与、`extra2GuestSupport` の4分岐から `playStageEventLines` で再生する。`data/str_jp.json` に新規キー 129個（`s10914`〜`s11042`）、10,298→10,427キー。敵スペック・地形・pool・画像・既存の他会話は不変。**公開済み**（2027-01-01、ユーザー全セリフ確認後に push）。検証: Python quickjs 構文＋実関数テスト OK・`<div>` 426/426・新規キー文末「。」0・メタ語0。node --check は未実施（Node.js 未導入）（Pickleが修正）
- 1.079 (BUILD 1079): **スプラッシュぼかし廃止・全画面 `cover`（ズーム）復帰** — 1.077 で追加した横長画像の `object-fit: contain`＋ぼかし背景（`.bg-blur-backdrop`）を、ユーザー実機確認（「ぼかしと横長ダサいわ、これなら前のズームでいい」）を受けて廃止し、`#wave-splash`・`#extra-intro`・`#set-intro`・`#story-bg-layer` の4箇所すべてで横長・縦長・正方形を問わず従来の全画面 `object-fit: cover` 表示へ戻した（`applyResponsiveBgFit(imgEl, src)` は `imgEl.style.objectFit='cover'` 固定のみの互換ヘルパーに簡素化、`_responsiveBgBackdrop`／`_responsiveBgClear`／`_responsiveBgApply`／`_responsiveBgBind` と `.bg-blur-backdrop` の CSS を撤去）。1.076 の縦長8枚＋鎧W3、1.077 の `stagebg_summer1` 縦長化（`assets/3ffdab60bd1afbfd.webp`）、1.078 の焚き火縦長暗め版（`assets/4226fee2b351f6b3.webp`）、VS BATTLE の `waves[].bg` 補完、`waveSplashArtFor` の `idx === 0` 制限解除はすべて維持。版メタデータ（`GAME_VERSION`・`BUILD_NO = 1079`・`_I18N_VERSION`・`?v=`）と `sw.js` 1〜3行目のみ更新。検証: Python quickjs 構文＋実関数テスト OK・`<div>` 開閉 426/426・無傷5ファイル（data/str_jp.json・data/novel_jp.json・gallery.html・commands.html・manifest.json）不変。node --check は未実施（Node.js 未導入）（Pickleが修正）
- 1.078 (BUILD 1078): **焚き火背景をシック古典絵画調・暗め縦長 756×1344 へ差し替え** — 旧 `assets/b0192b7307c3389b.webp`（960×540 横長・ファイルは温存）から、酒場 `tavern.webp` と同筆致＋夜の藍ビネットの暗め版 `assets/4226fee2b351f6b3.webp`（756×1344 RGB WebP・quality 82・145,148 B・元 `downloads/camp_tavern/camp_chic_dark_portrait.png`・無クロップ）へ差し替え。参照は `#interlude-screen` の背景 `img` と `resolveAfterSceneBg('camp')` の `src`（＋契約コメント）の計5箇所すべてを新パスへ（旧パス参照は index.html 全体で0件）。焚き火は縦長になったため 1.077 の `applyResponsiveBgFit` では `object-fit: cover` の全画面表示になり、ぼかし帯は出ない。版メタデータ（`GAME_VERSION`・`BUILD_NO = 1078` ほか）と `sw.js` 1〜3行目のみ更新。検証: Python quickjs 構文＋実関数テスト OK・`<div>` 開閉 426/426・無傷5ファイル（data/str_jp.json・data/novel_jp.json・gallery.html・commands.html・manifest.json）不変。node --check は未実施（Node.js 未導入）（Pickleが修正）
- 1.077 (BUILD 1077): **スプラッシュ＆会話背景の縦長／横長 自動切替（横長は同画像のぼかし暗背景＋中央 `object-contain` で見切れゼロ）＋`stagebg_summer1` を縦長 756×1344 へ差し替え** — ①共通ヘルパー `applyResponsiveBgFit(imgEl, src)` を新設（親コンテナに `.bg-blur-backdrop`（`position:absolute; inset:0; background-size:cover; filter: blur(18px) brightness(0.45); transform: scale(1.08); pointer-events:none; z-index:0`）を `imgEl` の直前に1枚だけ確保。読み込み後 `naturalHeight >= naturalWidth` の縦長・正方形は従来どおり `object-fit: cover`＋ぼかし非表示、`naturalWidth > naturalHeight` の横長は `object-fit: contain`＋同じ src のぼかし暗背景を表示。画像差し替え・クリア・onerror・閉じる時は前の画像のぼかしを消す。対象は `#wave-splash`（`#wave-splash-img`）・`#extra-intro`（`#extra-intro-img`）・`#set-intro`（`#set-intro-img`）・会話背景 `#story-bg-layer`（`#story-bg-img`＝酒場・焚き火・`afterSceneBg`）。既存クラス・文字オーバーレイ・タップ判定（`dismissWaveSplash`/`dismissExtraIntro`/`dismissSetIntro`）・タイマー・`pointer-events:none` は不変）。②`STAGE_BG_ART.stagebg_summer1` を旧 1600×533 横長 `assets/3692d81eec58bfe6.webp` から縦長 756×1344 RGB WebP（quality 82）の `assets/3ffdab60bd1afbfd.webp`（元 `downloads/extra_splashes_portrait/stagebg_summer1.png`）へ差し替え（旧ファイルは温存）。検証は Python `quickjs` による構文＋実関数テスト（`node --check` は Node.js 未導入のため未実施）（Pickleが修正）。
- 1.076 (BUILD 1076): **通常EXTRA専用スプラッシュ8枚（縦長 756×1344 9:16）を追加＋通常EXTRA全WAVEでステージ専用背景をスプラッシュに使う＋進撃STAGE3「鎧の巨人」スプラッシュ差し替え** — ①`STAGE_BG_ART` に通常EXTRA専用の縦長スプラッシュ8枚（`stagebg_summer2` / `stagebg_knights3` / `stagebg_hero2` / `stagebg_hero3` / `stagebg_desert` / `stagebg_assoc2` / `stagebg_assoc3` / `stagebg_vsring`、各756×1344 RGB WebP・quality 82・`assets/{md5[:16]}.webp`）を追加。②`waveSplashArtFor(idx)` の `idx === 0` 制限を解除し、通常EXTRA（`!state.extra.extra2Pack`）の全WAVEでそのWAVE自身の背景 `STAGE_BG_ART[state.extra.waves[idx].bg]` を優先表示（コラボ系 `extra2Pack` 7作品は従来どおり WAVE1=`intro_extra2_<pack>`／WAVE2以降=`extra2WaveSplashArt(idx)` 優先を維持）。`buildExtraRun()` の VS BATTLE（`vsRandom`）分岐の各WAVEにも `st0.bg` を `bg` としてコピーし、VS のスプラッシュが `stagebg_vsring` になるようにした。③進撃コラボ STAGE3「鎧の巨人」スプラッシュ `wave_extra2_shingeki_w3` を、角の生えた暗黒騎士ゴーレムだった旧絵から本物の鎧の巨人（756×1344・`assets/1c6a5ebf4a22898a.webp`）へ差し替え（旧ファイルは温存）。検証は Python `quickjs`（`node --check` は Node.js 未導入のため未実施）（Pickleが修正）。
- 1.075 (BUILD 1075): **全EXTRA敵の初期cd=1統一（cdMaxは不変）** — ①`buildExtraEnemy()` の `xm_*` モブ（`X_MOBS`）と `x_*` キャラ敵の初期 `cd` を常に `1` にした（`cdMax` は従来どおり `spec.cd || base.cdMax` ／ `spec.cd`、`EXTRA_FOE_FX.cd` は `cdMax` のみに反映。`cd0` は互換のため残すが初期cdは1固定）。VS BATTLE・通常章・エンドレスは `buildExtraEnemy()` を通らないことを全呼び出し元スキャンで確認した。これにより全12カテゴリ（進撃の巨人含む）・全49 WAVE、大魔闘演武 W1/W2 の動的編成（`gmgFoeSpecs`）、賞金首の街の賞金稼ぎ `p20` 乱入（`trigunIntrusionCheck`）、ゆんゆん `p10` 乱入（`extra2YunyunJoin`）の初期 cd が 1 になる。②進撃（壁の向こう側）STAGE4 超大型巨人の閾値増援（`thresholdReinforceCheck`、`cdMax: 2`）も `cfg.extraPack` 指定時だけ初期 `cd: 1` に統一（通常章 Ch3／Ch7 は従来どおり `cd = sp.cdMax`、`cdMax` は不変）。検証は Python `quickjs`（`node --check` は Node.js 未導入のため未実施）（Pickleが修正）。
- 1.074 (BUILD 1074): **リリースでも実名（原作名）表示に統一＋Commands 非表示＋カスタムBGM全スロット解放** — ①リリースモード（`state.devNames === false`）でも表示名を常に実名（原作名）に統一。`applyDevNames` は引数に関わらず「通常名→原作名」の置換だけを適用（冪等）、`storyNameModeText`・`novelText` は常に無変換で返し、`devBaseName` は常に通常名→原作名、`skinValsOf` は常に `s`（原作名側）を返す。特性欄6箇所（服従の魔法／葬送／フルカウンターの構え／インフィニティ／精神侵入／霊槍・形態変化）・`esperInfoOf`・`showExtraEnding` のコード表示（`keyword`）も常に原作名側。維持したもの: `dispVersion()` の `[dev]`/`[release]` 表記、`showReleaseAd()` の広告枠表示、`?release`/`?dev` と `toggleDevNames`、`DEV_PAIRS`（`CODE_GRANTS` 別名解決用）。②`#commands-link` を常時非表示に（`refreshCommandsLink` は dev モードでも `hidden` を付けたまま。要素と `commands.html` は残す）。③カスタムBGMのスロット制限（`state.devNames || key === 'extra_vs'`）を撤廃し、リリースモードでも全23スロットを表示・設定可能に（`CUSTOM_BGM_SLOTS.map`）。EXTRA は従来から全開放済みで変更なし。検証は Python `quickjs`（`node --check` は Node.js 未導入のため未実施）（Pickleが修正）。
- 1.073 (BUILD 1073): **階段攻撃OK＋3段崖の階段バラ配置＋進撃コラボ防衛土壁に抜け道** — ①`highlandMeleeBlocked` が `highland_stairs` を除外していなかったため崖上の近接が階段の敵に届かなかったのを修正（崖上⇔階段・崖下⇔階段とも近接OK。崖上→崖下の近接不可・`highland_wall` の壁判定は維持）。あわせて崖上近接のスキル対象マス（`targetCells` フィルタ）と敵の攻撃範囲（`getEnemyAttackCells`）にも階段マスを追加。②3段崖（Ch26・Ch30・Ch32）の階段2列を、上段＝左ゾーン連続2列／下段＝右ゾーン連続2列の固定から、**各壁行ごとに左ゾーン(x0〜3)1列＋右ゾーン(x4〜7)1列**のランダムなバラ配置へ変更（2段崖 Ch21・Ch27・Ch31 と同じ規則。`stairBottom` の岩除外・BFS連結性チェック・敵退避はそのまま）。③進撃の巨人コラボ EXTRA「壁の向こう側」全4ステージの防衛土壁（`shg:true`）で全マス塞がっていた壁行に1マスずつ抜け道を開放（S1 破られた壁 y=6 x=2／S2 巨人の群れ y=6 x=3／S3 鎧の巨人 y=4 x=5・y=5 x=2・y=6 x=6／S4 壁の上の決戦 y=4 x=3・y=5 x=6・y=6 x=1。各壁行7マス残し・岩/泉/ユニット配置と非重複）。④`skillUseful`（スキル発動判断）の壁評価に `!wUse.shg` を追加し、進撃コラボで味方では削れない防衛土壁（`shg:true`）しか射程に無いときにスキルを空撃ちしなかった（射程内に敵か通常の壁があれば従来どおり発動）。検証は Python `quickjs`（`node --check` は Node.js 未導入のため未実施）（Pickleが修正）。
- 1.072 (BUILD 1072): **EXTRA「サマーバケーション」全4ステージに掛け合い会話** — `summerWaveLines(ex)` を新設し、`extra2GuestSupport` の `gimmick:'summer'` 分岐から `playStageEventLines` で再生（`EXTRA_CATS` のサマーバケーション4ステージに `gimmick: 'summer'` を付与。敵スペック・地形・BGM・ドロップ・k11 オーラは不変）。STAGE1「夏休みチビっ子合宿」7行（`s10884`〜`s10890`）・STAGE2「夏だ！海だ！水着だ！」8行（`s10891`〜`s10898`）・STAGE3「砂浜の魔法陣」7行（`s10899`〜`s10905`）・STAGE4「夏休みへの乱入者」8行（`s10906`〜`s10913`）、計30行。話者はそのステージの盤上の敵（`E()` の `iconSrcOf`・`e.name`）で、`k11` は dev ON＝シャントット／dev OFF＝リーゼロッテを既存機構で自動切替（本文に直書きなし）。`data/str_jp.json` 10,268→**10,298キー**（+30）。検証は Python `quickjs`（`node --check` は Node.js 未導入のため未実施）（Pickleが修正）。
- 1.071 (BUILD 1071): **コラボスキン6人を一括移設** — ①まどマギ「暁美ほむら」を `n4` モルガナ→**`n6` ティア**、②フェアリーテイル「ウェンディ」を `n6`→**`p5` セシル**、③転スラ「シオン」を `f5` ユウギリ→**`f3` ガルフ**、④トライガン「ウルフウッド」を `n18` オヤビン→**`f8` ホーク**、⑤トライガン「ヴァッシュ」を `f8`→**`n5` ユーリ**、⑥フェアリーテイル「ミラジェーン」を `n1` ライラ→**`n19` リー・ファン**へ移設。各 `*_SKIN` のキーと `orig` を移設先の `DEFAULT_PARTY` 値（name/title/skillName）へ厳密一致（名前・称号・技名・profile・ren・art は不変）、`DOT_SKIN_ART` と `CHAR_PROFILE_SKINS` の各パックのキーも退避→移設（チェーン: trigun f8→n5・n18→f8 / fairytail n6→p5・n1→n19）。EXTRA「魔女の結界」pool・敵（n4→n6）、「大魔闘演武」pool と `GMG_FOE_PROFILE`（n6→p5・n1→n19）、「魔国連邦防衛戦」pool・W2 シオン（f5→f3）、「賞金首の街」pool（f8→n5・n18→f8）、各 `*WaveLines`（madomagi/fairytail/tensura/trigun）・トライガンのゲスト roster・乱入・`nonKillStopCheck`・`_nonLethal`・`_vashG`・`_huntVash` 参照を n5（ヴァッシュ）/f8（ウルフウッド）へ更新。「賞金首の街」の汎用「賞金稼ぎ」は、n5 がヴァッシュ素体になるため素体を `p20`（レイラ・弓使い）へ差し替え（名前・スペックは不変）。`GMG_FOE_PROFILE` の旧 n6/n1 キーは p5/n19 へ移設。素の旧素体（n4 モルガナ・n6 ティア・n1 ライラ・f5 ユウギリ・f8 ホーク・n18 オヤビン）は通常状態へ戻る。既存共存スキン（f3 ギルダーツ＋シオン、n5 カズマ＋ヴァッシュ、p3 めぐみん＋ナツ、p4 ラクサス＋ミリム等）は維持。`data/str_jp.json`・`data/novel_jp.json`・`gallery.html`・`manifest.json`・`original_art/` は不変（Pickleが修正）
- 1.070 (BUILD 1070): **まどマギ「鹿目まどか」スキンを p5 セシル→f32 ミオへ完全移設** — `MADOMAGI_SKIN` のまどか（鹿目まどか／希望の魔法少女／光の矢）を `p5` セシル（杖・回復）から **`f32` ミオ（弓・3列射撃）** へ移設し、`orig` を `DEFAULT_PARTY` の f32 値（ミオ／竜墓の射手／潮凪）と厳密一致へ更新。`DOT_SKIN_ART.madomagi` のドット絵4枚（`p5`→`f32`）・`CHAR_PROFILE_SKINS.madomagi` の口調プロフィール（`p5`→`f32`）・EXTRA「魔女の結界」の編成／ドロップ `pool` と STAGE4「希望の矢」ボス（`c: 'p5'`→`'f32'`）・`madomagiWaveLines(ex)` の STAGE4 敵話者（`E('p5')`×4→`E('f32')`）を一括移設。絵・台詞（`s10859`〜`s10883`）・`data/str_jp.json` は不変。`p5` セシルは素の状態（セシル／慈愛の聖女／セレスティアル・ヒール）へ戻り、まどマギスキンを持たない。旧セーブに残る `charSkins.p5='madomagi'` は `sanitizeCharSkins` が無効エントリとして落とし、通常表示（エラーなし）。進化・覚醒時もスキン優先（技名 光の矢・称号 希望の魔法少女・スキンのドット／カットイン）。`data/novel_jp.json`・`gallery.html`・`manifest.json`・`original_art/` は不変（Pickleが修正）
- 1.069 (BUILD 1069): **EXTRAコラボ4作品のSTAGE冒頭掛け合いを追加＋大魔闘演武の編成プールを修正** — 「ノイズ襲来」（シンフォギア・4 STAGE）・「魔国連邦防衛戦」（転スラ・4 STAGE）・「大魔闘演武」（フェアリーテイル・3 STAGE）・「魔女の結界」（まどマギ・4 STAGE）の各STAGE冒頭に、`symphoWaveLines`／`tensuraWaveLines`／`fairytailWaveLines`／`madomagiWaveLines` を新設して `extra2GuestSupport` から呼び出す掛け合いを追加（新規台詞89キー `s10795`〜`s10883`・全15 STAGE・1 STAGE 5〜7行）。シンフォギアは既存のエルフナイン案内（`s2579`〜`s2582`）を各STAGEの先頭に残し、装者たちの掛け合いを追加。話者はコラボスキン常時適用の `guestDisplayOf(id)`、盤上の敵は `iconSrcOf(e)`／`tt(e.name)` で表示（1.068 の本編ストーリーのスキン無視ルールとは両立）。台詞は文末「。」なし・メタ語なし。あわせてフェアリーテイル EXTRA「大魔闘演武」の編成・ドロッププールを取りこぼしていた `f4` タナカ → `p4` ライデン（ラクサス）へ修正（Pickleが修正）
- 1.068 (BUILD 1068): **スキンのカットイン技名を修正＋ストーリー会話はスキンを無視** — `dispSkillName` が進化済みキャラで `c.skillName` をそのまま返していたため、進撃スキンのエレン（進化済み）のカットイン技名が「聖剣エクスカリバー」のまま・EXTRAゲスト／スキン切替後の戦闘ユニットでも素体技名が出ていたのを、スキン適用中（`stageSkinEntryOf`／`skinEntryOf`）は進化・覚醒・通常すべてスキンの技名（`awSkillName` 優先→`skillName`、進撃＝「立体機動装置」）を返すよう修正。`playFullScreenCutinImpl` の肩書き・名前もスキンの称号・名前（駆逐する者 ・ エレン等）へ。あわせて**本編ストーリー会話・閑話（LINEトーク風）・修練の会話はスキンを無視して素のキャラ（名前・称号・アイコン）で表示**する共通口 `baseCharNameOf`／`baseCharTitleOf`／`baseIconOf` を新設（dev ON/OFF は従来どおり、EXTRAコラボ会話のスキン表示・戦闘中／図鑑／編成のスキン表示は不変）（Pickleが修正）
- 1.067 (BUILD 1067): **進撃「アルミン」の覚醒絵を暫定で通常絵へ** — `index.html` の `SHINGEKI_SKIN.s3`（アルミン）の 覚醒立ち絵 `awFull` を通常立ち絵 `full`（`assets/75620775177bbd29.webp`）へ、覚醒アイコン `awIcon` を通常アイコン `icon`（`assets/a5821bfbd35cfeb6.webp`）へ差し替え。**暫定**（新規イラストができたら戻す）。旧覚醒アセット `assets/23649956b443d8d3.webp`・`assets/2ad4fa6dccf5cd8c.webp` はファイル温存、ドット絵 `DOT_SKIN_ART.shingeki.s3`・`gallery.html`・他の進撃キャラは不変。ゲームバランス・セーブ形式は不変（Pickleが修正）
- 1.066 (BUILD 1066): **進化スキンのドット・カットイン修正＋ナツ移設＋セラ挑発統一** — `dotIconOf` / `dotFullOf` が進化済みキャラにスキンを当てると素の進化ドット（`base.evoIcon` / `base.evoFull`）へ戻っていたのを、スキン適用中（`d !== base`）はスキンのドット絵だけで解決するよう修正。`evoCutinSrcOf` はスキン適用中に `''` を返し、`playFullScreenCutinImpl` がスキン側のカットイン（`awCutinSrcOf`）／立ち絵（`fullSrcOf`）へ流れるよう修正。フェアリーテイル「ナツ」のスキンを `n19` リー・ファン → **`p3` イグニス** へ移設（`FAIRYTAIL_SKIN`・`DOT_SKIN_ART.fairytail` 4枚・`CHAR_PROFILE_SKINS.fairytail`・EXTRA2 大魔闘演武の pool／`GMG_FOE_PROFILE`／ボスを `p3` へ。`p3` は このすば「めぐみん」と複数スキン共存、旧 `n19: 'fairytail'` は `sanitizeCharSkins` で無効エントリとして通常へ戻る）。`n8` セラ／ダクネスの挑発（`wallTauntT = 2`）をスキン依存（`isDecoySkinActive`）から `isTauntAbilityUnit`（`charBaseId === 'n8'`）へ統一し、素のセラでも発動。フロートは素のセラ「挑発!」／ダクネス「デコイ!」、`holy_cross_hybrid` の説明と n8 の特性に挑発を1文追加（`str_jp.json` s0372 更新・s10794 追加）。ゲームバランス・セーブ形式は不変（Pickleが修正）
- 1.065 (BUILD 1065): **k18（アイゼン／ボルガン）完全統一** — ストーリー（Ch25〜30）の `["LN", "k18", ..., "ボルガン"]` 固定話者ラベル21件を外して自動解決（dev ON＝アイゼン／dev OFF＝ボルガン）へ統一、`data/str_jp.json` の「ボルガン」16キーを原作名「アイゼン」へ統一（吃音2件は「ア、アイゼン」）。会話本文・話者名も `storyNameModeText`（dev OFF のみ小説 `novelText` と同じ DEV_PAIRS 原作名→通常名）で両モード一致。`data/novel_jp.json` の「ボルガン」54回を「アイゼン」へ（全キャラ原作名スキャン済み）。`gallery.html` のコラボ／版権キャラ29件（k1〜k7・k11〜k25・x1〜x8）を原作名（ルディ／クリス／…／フリーレン／アイゼン／メリオダス等）へ統一（敵キャラのドラン／ドラン（憑依）は不変）。画像281件のリンク切れ0（HTTP 200・WebP 実体確認）。ゲームロジック・セーブ・能力値は不変（Pickleが修正）
- 1.064 (BUILD 1064): ストーリーメニュー（SEASON 1〜4 選択の `renderChapterList(null)`）に残っていた「閑話」ボタン1行を削除（1.055 でノベル目次へ移したときの消し忘れ。ノベル目次の各Chapter直下の閑話・`openInterludeFromNovel()`・閑話のLINEトーク風再生画面・`openInterludeList()` 関数自体は不変。ゲームロジック・セーブ・台詞・i18n 辞書は不変）（Pickleが修正）
- 1.063 (BUILD 1063): Ch17 W4「墓所の奥・均衡の試練」の初期敵を8体→4体に整理（リリムの死霊召喚・相互蘇生を見やすく）。残す4体: ch17w4e0 墓所の守護者・ch17w4e4 墓所の弓手(en_darkelf)・ch17w4e6 リリム・ch17w4e7 ヴェル。削除4体: ch17w4e1 守護者2体目・ch17w4e2 亡霊騎士・ch17w4e3 亡霊騎士・ch17w4e5 骸骨兵。配置・能力値・相互蘇生（HP35%・cd:2・回数無制限・同一ターン両方撃破で突破・空きマス復帰）・死霊召喚・魂の導き・他章の敵は不変）（Pickleが修正）
- 1.062 (BUILD 1062): Ch17 W4「死を運ぶ者」リリム（ch17w4e6）＆ヴェル（ch17w4e7）の相互蘇生を追加（敵ターン開始時に片方だけ生存し相方が倒れている＝hp<=0／state.enemies に不在なら、生存側が最優先で相方を蘇生。回数無制限・hp=最大HPの35%・cd: 2・状態異常/弱体は全解除・元のマスが埋まっていれば最寄り空きマスへ重複なしで復帰。蘇生は Ch17 WAVE 4 限定で他章・EXTRA・エンドレス・VS・チュートリアルには影響なし。両方倒れた時は発動せず従来どおり撃破。両方生存中は従来どおり 死霊召喚／魂の導き。演出はカットイン「均衡の蘇生」＋フロート「均衡の蘇生！」＋闇エフェクト）（Pickleが修正）
- 1.061 (BUILD 1061): Ch17「墓所の弓手」5体（ch17w1e3／ch17w2e2／ch17w2e3／ch17w3e4／ch17w4e4）の presetArt を en_tombguardian → en_darkelf に差し替え（既存アセット・新規アセット追加なし。Ch7-3 ミオの en_tombarcher と Ch17 墓所の守護者ほか他の敵は不変。能力値・名前・台詞・ゲームロジック不変）（Pickleが修正）
- 1.060 (BUILD 1060): モブ巨人3体の立ち絵を Muse版透過立ち絵3枚（細身の巨人 assets/ca65ad786c533e3d.webp 470×1437／太腹の巨人 assets/5fceec72338eca69.webp 628×1188／四つん這いの巨人 assets/04798d3a0796bc02.webp 977×572、いずれも RGBA WebP）へ差し替え、.icon をその立ち絵の頭〜肩から生成した 140×140 RGBA WebP 3枚（assets/1e146c88a83db70c.webp／assets/104eb255d8cccadc.webp／assets/cdd3c524b3ca05e9.webp）へ差し替え（カットイン3枚は不使用・ファイル温存）＋原画展 gallery.html で「炎のシスター」→「魔導三姉妹・長女フレア」、「氷のシスター」→「魔導三姉妹・次女フロスト」に統一（三女ボルトはそのまま・全281点・敵キャラ78点維持）（Pickleが修正）
- 1.059 (BUILD 1059): モブ巨人3体（細身の巨人 en_titan_lanky／太腹の巨人 en_titan_bulky／四つん這いの巨人 en_titan_crawler）の立ち絵（832×1248 RGBA WebP）とアイコン（140×140 RGBA WebP）計6枚を、original_art の原画から背景透過を作り直して差し替え（白〜クリーム色のフリンジ除去・脚の間や腰の下の白い塗り残し除去・lanky 左下の街並みなど孤立ゴミ除去・bulky 頭頂の淡い肌を補完・アイコンは再透過した立ち絵から頭〜肩を切り直し。原画 original_art は無変更・旧アセットも温存）（Pickleが修正）
- 1.058 (BUILD 1058): 敵図鑑から味方キャラ系6アート（若きヴァルハルト en_valhart_young／ヴァルハルト en_valhart／竜騎士団長ガルバン en_galban／楔に呑まれたガルバン en_galban_aw／紅蓮の魔将バルガン en_bargan／ミオ専用グラ en_tombarcher）を除外（ENDLESS・EXTRA経由も除外）＋Ch17以降の「墓所の弓手」を en_tombarcher から en_tombguardian（竜墓の民の弓手）へ分離して en_tombarcher は Ch7-3 ミオ専用に＋クリア済み章の敵をロード時・図鑑を開くときに state.seenEnemies へ自動補完（Ch11クリア済みなのにドランが図鑑に出ない不具合を解消）＋原画展 gallery.html に敵キャラ78点（通常敵・ストーリーボス・エンドレス・EXTRA／進撃5体は既存枠のまま）をカテゴリフィルタ付きで追加（Pickleが修正）
- 1.057 (BUILD 1057): 進撃EXTRA 全4 STAGE に多層の防衛土壁（STAGE1・2は2層／STAGE3・4は3層）を配置し、巨人が土壁に阻まれると一撃で破壊して次のターン突破してくるギミックを追加＋歯応え強化（モブ・ボス HP×1.6・ATK×1.3・初期cd0:1、うなじ軽減は不変）＋進撃スキン9人の技名を「立体機動装置」へ統一（覚醒・進化後・release名も）し技説明行の元pattern名を抑止＋ゲスト各STAGE 2体化（エレン＆アルミン／ハンジ＆サシャ／エルヴィン＆リヴァイ／エレン＆ミカサ）で台詞も整合＋STAGE2〜4専用スプラッシュ3枚を割当（Pickleが修正）
- 1.056 (BUILD 1056): 進撃コラボ専用スプラッシュ絵へ差し替え（城壁と調査兵団・夕暮れ・蒸気）＋四つん這いの巨人の wanderer を廃止し通常の高速討伐対象へ（図鑑説明更新）＋進化済みキャラにスキン適用時の effChar が称号・技名を進化後で上書きしていた不具合を修正（スキン側の称号・技名を維持、性能・技範囲は進化後のまま）＋Muse の透過アイコン21枚（味方9人×通常/覚醒＋モブ3体）へ差し替え＋超大型巨人・鎧の巨人を2×2表示に＋敵5体（lanky/bulky/crawler/armored/colossal）のカットイン・立ち絵を背景透過WebPへ差し替え（original_art 原画は温存）（Pickleが修正）
- 1.055 (BUILD 1055): 閑話をLINEトーク風チャットUIへ刷新（固定ヘッダー＝閑話「タイトル」＋3 / 22カウンター・丸アイコン38px＋名前＋左右の吹き出し・地の文は中央の帯・大きな立ち絵と装飾タイトルを撤去・タップ/Enter/Spaceで1行追加＋スムーズ自動スクロール・読み返し中のタップ誤爆防止・最下部は「もう一度読む／一覧へ」、途中は「全部表示／一覧へ」）＋EXTRA「閑話コーナー」を撤去してノベル目次の該当Chapter直下へ「閑話「タイトル」」でインライン表示（キャラ組み合わせ表記なし・未解放非表示・NEWバッジ・タップで直接再生→一覧へでノベル目次へ復帰）（Pickleが修正）
- 1.054 (BUILD 1054): 進撃コラボの未透過アイコン21枚（味方スキン9人×通常/覚醒＝18枚＋モブ巨人3体）を、立ち絵からの顔〜胸アップ再クロップ（味方18枚）・白背景フラッドフィル＋アルファ境界処理（モブ3体）で完全透過 WebP（140×140 RGBA）に差し替え。着想は既存スキンアイコンと同じ顔比率・新ハッシュ名・旧ファイル温存。ボス巨人2体は点検の結果もともと透過済みで変更なし（Pickleが修正）
- 1.053 (BUILD 1053): 進撃の巨人コラボEXTRA「壁の向こう側」追加（味方スキンパック shingeki 9人・巨人5体＋うなじ特性C案（2人挟撃/放浪者/爆発/激突×0.5・3人以上チェーン/追込/スニーク/スキル/騙し討ち×1.0・鎧の巨人HP50%後×0.75）・4 STAGE・ゲスト・台詞52行・図鑑/原画展14点・コード「進撃の巨人」）（Pickleが修正）
- 1.052 (BUILD 1052): バニルを召喚獣ラムウの差し替えから n24 ヴェルのスキンへ移設（このすば・`espers` 削除でラムウは通常のまま）＋ラクサスを f4 タナカから p4 ライデンのスキンへ移設（フェアリーテイル・ミリムと共存・`DOT_SKIN_ART`/`CHAR_PROFILE_SKINS` も f4→p4）（Pickleが修正）
- 1.051 (BUILD 1051): キャラ個別スキン切り替え機能（パック取得時は自動適用せずデフォルト「通常」のまま・仲間図鑑のスキル範囲右横でキャラごとに通常／解放済みパックを選択・`state.charSkins` を軽量保存しセーブ完全互換）（Pickleが修正）
- 1.050 (BUILD 1050): 修練背景（f37 エルン）の旧竜騎士テキスト（s5600〜s5603）を剣士エルンに統一＋gallery.html が Service Worker のキャッシュに吸い込まれ ?v= でも古い191件が表示されていたため、sw.js にネットワーク優先除外（1行）を追加（Pickleが修正）
- 1.049 (BUILD 1049): エルン（f37）の肩書き・通常技名・覚醒技名・ジョブ説明・図鑑背景文を改修（鉄狼の剣士／アイアンウルフ・クロス／ハウリング・ブレイド）＋commands.html の旧肩書き同期（Pickleが修正）
- 1.048 (BUILD 1048): エルン（f37）の通常ドット顔アイコン DOT_ART['f37'].icon をクリーム背景の通常絵から本来の通常ドット顔アイコン assets/74b922b184a89bd7.webp へ差し替え（Pickleが修正）
- 1.047 (BUILD 1047): リュカ（n9）・ゲンマ（n13）を完全引退（RETIRED_IDS = ['n9', 'n13']）＋n9 を元のリュカ定義へ戻す＋エルンを f37 に一本化（話者・修練・図鑑背景）、コード入力/魔導書/ALL から n9/n13 を除外、PRESET_ART.elnswordsman を通常絵＋透過アイコンへ修正、原画展から2点除外（Pickleが修正）
- 1.046 (BUILD 1046): 竜騎士などの跳躍ダイブ演出（leapDiveMove）に滞空1秒（盤面から完全に消える）を追加し着地を「ズドーン！」に（Pickleが修正）
- 1.045 (BUILD 1045): Ch6〜32の各WAVE雑魚の約4割を初期 cd:1 に調整（S1前半並みのテンポ・cdMax不変・Pickleが修正）
- v1.044.393432（2026-12-31）：イグニス・ライデン・ケヤキの転生イラスト一式を反映（立ち絵・覚醒・アイコン・ドット絵・カットイン・原画）。性能・スキル・台詞・スキンは変更なし。
- 1.042 (BUILD 1042): 会話セリフ（CHAPTERS 非地の文）の文末「。」を一括除去（477キー）＋エルン（n9）を魔導書プール getSummonPool() から除外（Pickleが修正）
- 1.041 (BUILD 1041): 隠し相互作用を1件追加（完全隠し仕様・詳細は非公開）（Pickleが修正）
- 1.040 (BUILD 1040): 敵図鑑（getEnemyCodex）から味方キャラ3体（リオ=gambler／ゴーシュ=sinlust／エルマ=singlut）を除外（Pickleが修正）
- 1.039 (BUILD 1039): 小説リーダー挿し絵を原画へ差し替え（通常キャラ67点＋幕間並置6点・白背景カード・ネタバレ防止）、1.039公開版（Pickleが修正）
- 1.038 (BUILD 1038): gallery.html 作り直し版（Space版デザイン）差し替え＋sw.js `/original_art/` キャッシュ除外
- 1.036 (BUILD 1036): エルン（点呼の剣士）入手追加（Chapter 32クリア報酬・既クリア救済、不屈2回）＋原画展 gallery.html 公開
# PINCER TACTICS Release Notes

- v1.035.284716 (BUILD 1035, 2026-12-30): 進化バルガス (p1) のドット絵 evoFull / evoIcon を差し替え。
## 1.058.741952（2026-12-31、Pickleが修正）

- ベース: `main` の `37f3f7dfff4f4f6dce8348c396a25258ec0c3fc4`（`1.057.638421` 公開コミット）。先行コミットなし・競合なし。
- 版メタデータ: `GAME_VERSION = '1.058.741952'`、`BUILD_NO = 1058`、`_I18N_VERSION = '1.058.741952'`、`data/novel_jp.json?v=1.058.741952`、sw.js `CACHE = 'terra-tactics-ex-1.058.741952'`・`BUILD_NO = 1058`（差分は1〜3行目のみ）。
- セーブデータ形式の変更なし（`state.seenEnemies` へクリア済み章の敵を補完するだけ。`savePartyToStorage()` の読込失敗・i18n保護ガードは不変）。
- 検証: QuickJS により index.html インライン script 2本・sw.js・gallery.html インライン script の構文エラー0、`<div>` 開閉 426/426（ベースと完全一致）、`getEnemyCodex()`・`backfillSeenEnemiesForClearedChapters()` の実ロジック、1.057 の修正（進撃多層土壁・歯応え強化・2人ペア・立体機動装置・全4スプラッシュ）の無傷を確認。**Node.js 未導入のため `node --check` は未実施。**

## 変更点

### 1. 敵図鑑から味方キャラ系アートを除外
- `enemyCodexAllyExcludeSet()` を新設し、`getEnemyCodex()` の除外セットへ味方キャラ系6種を追加: `en_valhart_young`（若きヴァルハルト）・`en_valhart`（ヴァルハルト）・`en_galban`（竜騎士団長ガルバン）・`en_galban_aw`（楔に呑まれたガルバン）・`en_bargan`（バルガン）・`en_tombarcher`（Ch7-3 のミオ専用グラ）。
- `ENDLESS_BOSSES`／`EXTRA_ENDLESS_ENEMIES`／`ENDLESS_BOSS_GROUPS`／`ENDLESS_BOSS_VARIANTS`（異色個体）／`SHINGEKI_CODEX_MOB_IDS` 経由の登録にも同じ除外を通した（`en_bargan` と異色個体「蒼炎の魔将バルガン」も出ない）。
- `en_doran`（ドラン）・`en_doran_possessed`（ドラン（憑依））・`en_ironwolf_scout` / `en_ironwolf_heavy` / `en_ironwolf_archer` は敵専用のまま残す。
- 敵図鑑の掲載数: 104件 → **97件**（除外7件＝`en_valhart_young`・`en_valhart`・`en_galban`・`en_galban_aw`・`en_tombarcher`・`en_bargan`・`en_bargan|蒼炎の魔将バルガン`）。

### 2. Ch17以降の「墓所の弓手」をミオから分離
- Ch17 の `waves` にある「墓所の弓手」5体の `presetArt: "en_tombarcher"` をすべて `en_tombguardian`（既存の竜墓の民の弓手グラ・`assets/65667a2536d06921.webp`）へ差し替え。`CHAPTERS` 内で `en_tombarcher` を使うのは Ch7-3 の「ミオ」1体だけになった。
- `ENEMY_PROFILES.en_tombarcher`（ミオの説明）はミオ専用のまま。`en_tombguardian` の図鑑エントリは従来どおり「竜墓の守護者」1件にまとまる（ waves に CH17-1〜2 が加わる）。

### 3. クリア済み章の敵を自動で発見済み化（`state.seenEnemies` 補完）
- `backfillSeenEnemiesForClearedChapters()` を新設。クリア済み章（`chapterCleared(ci + 1)`）の `CHAPTERS[ci].waves[].enemies[]` に出る敵の `enemyCodexKeyOf(e)` を、味方系除外（`enemyCodexAllyExcludeSet()`）を除いて `state.seenEnemies` へ追加する。追加があったときだけ `savePartyToStorage()` を呼ぶ（`_saveBlockedByLoadError`＝読込失敗・i18n辞書読込失敗の保護中は既存ガードで書かれない）。
- 呼び出し箇所は `loadPartyFromStorage()` の正常読込の最後（`hydrateCustomArtsFromIdb()` の直後）と `renderEnemyCollection()` の先頭（図鑑の描画前）。
- `ENEMY_NAME_GATE`／`ENEMY_PROFILE_GATE`（`en_namelessking` の名前・プロフィール開示ゲート）は無変更。
- 例: Ch11 までクリア済み（`clearedChapters[11] = true`）で `seenEnemies` が空のセーブを読み込むと、Ch1〜11 の全敵（`en_doran` を含む）が自動で図鑑に並ぶ。

### 4. 原画展（gallery.html）に敵キャラ78点を追加
- 既存の203点（通常114・進化13・水着10・スキン61・敵5）と `original_art/manifest.json` は一切変更せず維持。
- 敵図鑑（`getEnemyCodex()`・味方系除外済み）の立ち絵（`PRESET_ART[key].full`＝`assets/<built-in function hash>.webp`）を「敵キャラ」カテゴリとして78点追加（ストーリー・ストーリーボス・エンドレス・エンドレスボス・EXTRA）。進撃の巨人5体は既存の「敵」枠（original_art）にそのまま置き、二重登録しない。同じ立ち絵の異色個体（`en_bahamut|…` など）と立ち絵ファイル共有の `en_dragonsoul`（＝`en_remnant`）は重複させず1枚にまとめた。`X_MOBS` の他EXTRA敵「ノイズ」（`en_noise`）も追加。
- カテゴリフィルタを `すべて／通常／進化／水着／スキン／進撃の敵／敵キャラ` に拡張（チップに点数表示）。件数表記は「全281点」へ更新。
- グリッドの画像参照を `x.src || ('original_art/' + x.file)` に拡張し、検索は `src` も対象に含めた。スマホ幅（390px）は既存の2列グリッド＋折り返しチップのまま崩れない。
- `sw.js` の `gallery.html` キャッシュ除外ガード（`gallery: never SW-cached`）と `/original_art/`・`/assets/` の扱いは無変更。

## ファイル
- `index.html`（版メタデータ＋上記1〜3）
- `sw.js`（1〜3行目）
- `gallery.html`（敵キャラ78点＋フィルタ）
- `docs/RELEASE_NOTES.md`・`docs/RELEASE_NOTE_1.058.741952.md`

## 1.057.638421（2026-12-31、Pickleが修正）

- ベース: `main` の `7f1210cb4f52b74b3fd27123e18c864721613cb8`（`1.056.517284` 公開コミット）。先行コミットなし・競合なし。
- 版メタデータ: `GAME_VERSION = '1.057.638421'`、`BUILD_NO = 1057`、`_I18N_VERSION = '1.057.638421'`、`data/novel_jp.json?v=1.057.638421`、sw.js `CACHE = 'terra-tactics-ex-1.057.638421'`・`BUILD_NO = 1057`。
- assets 追加3点（STAGE2〜4専用スプラッシュ・いずれも 756×1344 RGB WebP）: `assets/68cd6efc037624e2.webp`（STAGE2 壁外の森）、`assets/bc3a5bb16758c9ff.webp`（STAGE3 鎧の突破）、`assets/b241a0f7c5c63658.webp`（STAGE4 壁上の決戦）。元画像は `downloads/intro_extra2_stage2_forest.png`・`intro_extra2_stage3_armored.png`・`intro_extra2_stage4_colossal.png`。
- セーブデータ形式の変更なし（`state.terrain` の壁要素に `shg: true` が増えるだけで保存には影響なし）。

## 変更点

### 1. 多層の防衛土壁（shg）＋巨人の壁破壊突破
- 進撃EXTRA「壁の向こう側」全4 WAVE の地形に、既存の壊れる土壁（`type:'wall', element:'earth', hp:3`）＋新フラグ `shg: true`（進撃の防衛土壁）を配置。
  - STAGE1「破られた壁」: 外壁（y=4・x=4,5 が欠けた破られ跡）＋内壁（y=6）の2層＝14マス。
  - STAGE2「巨人の群れ」: 隙間（x=1,5）のある外壁（y=4）＋内壁（y=6）の2層＝14マス。
  - STAGE3「鎧の巨人」: y=4〜6 を横切る3層＝24マス。
  - STAGE4「壁の上の決戦」: y=4〜6 を横切る3層＝24マス。
  - 既存の岩は壁と重ならない位置（y=1〜3）へ移設、泉はそのまま（y=7）。
- 壁破壊ロジック（`shg` の壁だけに効く。通常章 Ch1〜32・他EXTRAの岩・壁は不変）:
  - `wallDirectDamage`／`wallSkillDamage`: `wall.shg` は巨人（`unit._nape`）へ **99**（一撃破壊）、味方へ **0**（削れない）。
  - `wallAdjacencyAttacks`: `shg` の壁はダメージ0の味方からは攻撃しない（演出・0表記なし）。巨人はフェイズ末尾の隣接攻撃で隣接する土壁を一撃で破壊。
  - `applySkillWallDamage`: 巨人の攻撃範囲に `shg` の土壁が入れば一撃破壊（鎧の`around`・超大型の`boss_nova`が壁を吹き飛ばす）。味方スキルでは削れない。
  - `applyDirectHit`: 味方の直接攻撃は `shg` の壁を削らない（壁越しの弓・槍スニークは従来どおり成立）。
- 破壊時は既存の `damageWall` 経路（「壁破壊!」浮動文字・爆発SE・ブラント演出・再描画）。巨人は壁に阻まれたフェイズの終わりに土壁を砕き、次のターンに空いたマスを通って奥へ進む。

### 2. 歯応え強化（強化前→強化後）
| 敵 | HP | ATK | cdMax | 初期cd（前→後） |
|---|---|---|---|---|
| 細身の巨人 `mob_titan1_lanky` | 1200 → **1920**（×1.60） | 160 → **208**（×1.30） | 2 | 2 → **1** |
| 太腹の巨人 `mob_titan2_bulky` | 1800 → **2880**（×1.60） | 150 → **195**（×1.30） | 3 | 3 → **1** |
| 四つん這いの巨人 `mob_titan3_crawler` | 1200 → **1920**（×1.60） | 180 → **234**（×1.30） | 1 | 1 → **1** |
| 鎧の巨人 `boss_armored`（2×2） | 4500 → **7200**（×1.60） | 210 → **273**（×1.30） | 2 | 2 → **1** |
| 超大型巨人 `boss_colossal`（2×2） | 7000 → **11200**（×1.60） | 230 → **299**（×1.30） | 3 | 3 → **1** |
| STAGE4閾値増援（細身の巨人） | 1200 → **1920** | 160 → **208** | 2 | — |
- `buildExtraEnemy`: 敵スペックの `cd0`（初期cdのみ。`cdMax` は X_MOBS のまま）に対応し、進撃EXTRA全敵に `cd0: 1` を設定（cdMax は従来どおり）。うなじ軽減（`napeMitigationMult` C案）は無変更。

### 3. 進撃スキン9人の技名を「立体機動装置」へ統一＋技説明行の元技名抑止
- `SHINGEKI_SKIN` 9人の `skillName`（覚醒後用の `awSkillName`・release名の `ren.skillName` 含む）をすべて **`立体機動装置`** に統一。通常スキン・他コラボスキンの技名は不変。
- `dispSkillName`: スキン側に `awSkillName` がある場合（進撃スキンのみ）は覚醒中もスキン技名を返す。
- `skillPatNameText(c, pat)` を追加し、図鑑詳細・編成詳細・戦闘中ユニット詳細の技説明行の pattern 名を、進撃スキン適用中は `skillPatName`（＝`立体機動装置`）に差し替え（例：進化済み s1＋進撃スキンで「十字2マス・聖剣エクスカリバー」を出さない）。通常時・他スキンは従来どおり `pat.name` のまま。

### 4. ゲスト参戦を各STAGE 2体へ（台詞も整合）
- `shingekiGuestSpawn` のロースター: STAGE1 `['s1','s3']`（エレン・アルミン）／STAGE2 `['f34','s4']`（ハンジ・サシャ）／STAGE3 `['f35','s2']`（エルヴィン・リヴァイ）／STAGE4 `['s1','p1']`（エレン・ミカサ）。
- `shingekiWaveLines`: 残る2体の台詞だけを自然な順で抜粋（STAGE1: ミカサの3行 s10745/10748/10751 を除く9行／STAGE2: リヴァイの4行 s10756/10759/10762/10763 を除く8行／STAGE3: s10768・s10770 を除き、s10766・s10771・s10773 を リヴァイ(s2)、s10774 を エルヴィン(f35) へ割当てた8行／STAGE4: 6行を除き、s10779・s10781 を エレン(s1) へ割当てた6行）。
- 鎧の巨人 HP50%フェイズの s10776 を ライナー(f33) → リヴァイ(s2)、超大型巨人の閾値増援 s10791 を アルミン(s3) → ミカサ(p1) へ。台詞本文（str_jp.json）は無変更。

### 5. STAGE2〜4 専用スプラッシュ3枚
- `STAGE_BG_ART` に `wave_extra2_shingeki_w2`・`w3`・`w4` を追加（`extra2WaveSplashArt` が WAVE番号で参照）。STAGE1 は既存の `intro_extra2_shingeki` のまま。

## 1.056.517284（2026-12-31、Pickleが修正）

- ベース: `main` の `1d893366`（1.055.615204 公開コミットの上に Muse の透過アイコン21枚追加）。先行の版コミットなし・競合なし。
- 版メタデータ: `GAME_VERSION = '1.056.517284'`、`BUILD_NO = 1056`、`_I18N_VERSION = '1.056.517284'`、`data/novel_jp.json?v=1.056.517284`、sw.js `CACHE = 'terra-tactics-ex-1.056.517284'`・`BUILD_NO = 1056`。
- assets 追加6点: スプラッシュ `assets/c90f0d4b78a8ae7f.webp`（756×1344 RGB WebP）、敵5体の透過立ち絵 `assets/90518f9da5af1eea.webp`・`assets/12436239ec820339.webp`・`assets/9428e43ef1699dca.webp`・`assets/61def2fd4ed134b5.webp`・`assets/3f84abf4da4520fe.webp`（いずれも 832×1248 RGBA WebP）。`original_art/` の原画5点は変更なし（原画展用に温存）。
- セーブデータ形式の変更なし。

## 変更点

### 1. 進撃コラボ専用スプラッシュ
- `STAGE_BG_ART.intro_extra2_shingeki` を `assets/c90f0d4b78a8ae7f.webp` へ差し替え（水彩×FFT風の城壁と調査兵団・夕暮れ・蒸気の専用イラスト）。WAVE1スプラッシュ（`extraIntroArtFor`）が新絵を表示する。

### 2. 四つん這いの巨人（`mob_titan3_crawler`）の通常モブ化
- 進撃コラボ全STAGEの `mob_titan3_crawler` から `wanderer: true` を削除（9か所）。放浪者ラベルが消え、`foesAliveCount` の討伐対象に含まれる。
- 敵図鑑 `ENEMY_PROFILES.en_titan_crawler`: 「四つん這いで走り回る巨人。足が速く、真っ先に飛び込んでくる。うなじを挟んで討て。」

### 3. 進化済みキャラ＋スキン時の `effChar(c)` 修正
- `effChar(c)` が進化済みキャラの `title`／`skillName` を進化後の値で上書きしていたのを、スキン（`stageSkinEntryOf`／`skinEntryOf`→`skinValsOf`）適用中はスキン側の値で維持するよう修正（`evoTitleSkillOf(c, e)` を追加）。`job`・`maxHp`・`atk`・`skillPattern` は進化後のまま。
- 例: 進化済み `s1` カイト＋進撃スキン → エレン／駆逐する者／立体機動・回転斬り（`HP/ATK`・`skillPattern` は進化後）。通常スキンへ戻すと 円卓の継承者／聖剣エクスカリバー。
- 進化演出（evoCross）の称号表示も同じ共通口を通す。

### 4. Muse 透過アイコン21枚（`1d893366`）へ差し替え
- `SHINGEKI_SKIN` 9人×`icon`／`awIcon`（18枚）とモブ3体の `PRESET_ART.icon` を `1d893366` の21枚へ差し替え（全21枚 140×140 RGBA・四隅透過を確認）。
- 対応: s1=エレン f0daf34a/f6dcaa42、p1=ミカサ bec179d2/d2fdf116、f35=エルヴィン cab90691/e6538d3f、s2=リヴァイ fa0830a4/7f645aa2、s3=アルミン a5821bfb/2ad4fa6d、f37=ジャン 233e823e/af476b7f、s4=サシャ 931e2933/665dfc82、f34=ハンジ 839e899f/91019995、f33=ライナー 2e9b1604/aa7cad45、モブ細身 6c1d7b5c・太腹 fa3fe8e1・四つん這い 73263e64。

### 5. 超大型巨人・鎧の巨人の2×2表示
- `X_MOBS.boss_armored` に `size: 2` を追加し、STAGE 3 の配置にも `size: 2` を付与（(3,1)〜(4,2) の2×2。モブ巨人・岩・泉と非重複を確認）。
- 超大型巨人（`boss_colossal`）は `size: 2`（STAGE 4 で2×2描画・占有を実ブラウザ確認）。

### 6. 敵5体のカットイン・立ち絵を背景透過WebPへ
- `PRESET_ART.en_titan_lanky/bulky/crawler/armored/colossal.full` を `original_art/original_*.webp` から背景透過の `assets/` WebP 5点へ差し替え（白〜クリーム背景を原画から切り抜き、薄い水彩は半透明・体の芯は不透明、白フリンジ除去済み）。`original_art/` の原画5点は無変更。

## 1.055.615204（2026-12-31、Pickleが修正）

- ベース: `main` の `6072c2404592d4fe130346114a66fc759521bce7`（1.054.482916 公開コミット）。先行の版コミットなし・競合なし。
- 版メタデータ: `GAME_VERSION = '1.055.615204'`、`BUILD_NO = 1055`、`_I18N_VERSION = '1.055.615204'`、`data/novel_jp.json?v=1.055.615204`、sw.js `CACHE = 'terra-tactics-ex-1.055.615204'`・`BUILD_NO = 1055`。
- assets の追加・差し替えなし（index.html・sw.js・docs のみ）。セーブデータ形式の変更なし。

## 変更点

### 1. 閑話（キャンプの夜）再生UIをLINEトーク風チャットUIへ刷新
- 高さ固定レイアウト（`#interlude-shell` を `100dvh` の flex 縦積み：固定ヘッダー／`flex-1` のスクロールログ／固定フッター）。行ごとにカードが伸縮する従来のガタつきを解消。
- ヘッダーはすっきり1行: 小さな題名 `閑話「盾と太陽」`（全角スペース付きの「閑話　」は外して「閑話「…」」に統一）＋右に `3 / 22` カウンター。デカい装飾タイトル（extra-logo）と「タップで進む」大見出しは撤去。
- 大きな立ち絵（通常立ち絵・190px）は完全に撤去。背景の焚き火アート（`assets/b0192b7307c3389b.webp`）と暗め半透明オーバーレイはそのまま。
- セリフ行は 丸アイコン38px＋キャラ名＋吹き出し。最初に喋ったキャラ＝左（ダークネイビー系の吹き出し）、それ以外のキャラ＝右（温かみのあるアンバー系）。3人以上でも最初の1人＝左・他＝右でテンポよく流れる。
- 地の文はアイコンなし・中央の控えめな小テキスト帯。
- 進行操作: ログ領域タップ（既存の `interludeNext`）で次の1行を下に追加し、一番下へスムーズ自動スクロール。Enter／Spaceでも次へ、Escapeで一覧へ（画面が開いているときだけ）。上へスクロールして読み返している間（最下部から40px超）はタップ誤爆で進まない。
- フッター: 途中は「全部表示」「一覧へ」、最終行は「もう一度読む」「一覧へ」。装飾丸ドット（title-btn の ::before/::after）の付くボタンは使わないスッキリしたボタンへ。最終行のタップで勝手に閉じない。
- 既読保存は従来どおり開いた時点で `state.interludeSeen[it.id] = true` → `savePartyToStorage()`（報酬・復帰ロジックは不変）。一覧の未解放非表示・NEW バッジも維持。

### 2. EXTRA「閑話コーナー」を撤去し、ノベル目次へ「閑話「タイトル」」でインライン表示
- EXTRA 画面から「閑話コーナー」ボタン（`#extra-interlude-btn`）を完全撤去（EXTRA はバトル専用に）。
- ノベル（小説リーダー）の目次で、解放された該当 Chapter（セクションの `gate`）のすぐ下に `閑話「盾と太陽」` をインラインで並べる（`novelInterludeRowsHtml(gate)`）。未解放の閑話は非表示、解放済み未読は控えめな `NEW` バッジ。
- キャラの組み合わせ表記（`sub`：「ガウェイン×バルガス」等）は一覧・ヘッダー・ノベル目次すべてから排除。表記は一貫して `閑話「タイトル」` のみ。
- ノベル目次の閑話行をタップすると、そのままLINEトーク風の閑話再生画面が直接開く（`openInterludeFromNovel(id)`）。「一覧へ」でノベル目次へ戻る（目次を描き直して NEW を更新）。
- 章選択画面の既存「閑話」ボタン（`openInterludeList()`）はそのまま維持（閑話一覧 → 再生 → 「一覧へ」で一覧 → 「とじる」で章選択へ）。一覧の行も `閑話「タイトル」` 表記に統一。
- 閑話の契約コメントを 1.055 の仕様（LINEトーク風UI・入口はノベル目次インラインと章選択）へ更新。

## 検証

- QuickJS で index.html インライン script 2本＋sw.js を構文チェック OK（`node --check` は Node.js 未導入のため未実施）。
- `index.html` の `<div>` 開閉 426/426 一致（1.054 の 428 から、閑話画面の装飾 div 2つを撤去した分）。
- QuickJS＋DOMシムで閑話再生ロジックを実データ（INTERLUDES 26本・`i6` 盾と太陽 22行）でテスト: 一覧表示 → 先頭（地の文） → ガウェイン左（2/22） → バルガス右（3/22） → 上スクロール中のタップは進まない → 最下部タップで進む → 最終行 22/22 で「もう一度読む／一覧へ」・タップで閉じない → もう一度読む → 全部表示 → 一覧へ → とじる → ノベル起点（直接再生・「一覧へ」でノベル目次へ戻る） → 未解放は開けない → ノベル目次インライン行（gate6 に 閑話「盾と太陽」ほか計5本、gate4 に 閑話「暁の手紙」、gate5/0 は0本、NEW 表示）まで全件 OK。
- 静的チェック: EXTRA 一覧に閑話入口なし・index.html に「閑話コーナー」表記なし・ノベルヘッダーに独立ボタンなし・章選択の閑話ボタン維持・再生コードが立ち絵（`full`）を参照しない・`sub` 非表示。
- 実ブラウザ（390×844 縦画面）: ノベル目次（Chapter 6 直下に 閑話「盾と太陽」）と LINEトーク風再生画面（ガウェインとバルガスの吹き出し）を確認。

## 変更ファイル

- `index.html`
- `sw.js`
- `docs/RELEASE_NOTES.md`
- `docs/RELEASE_NOTE_1.055.615204.md`（新規）

## 1.054.482916（2026-12-31、Pickleが修正）

- ベース: `main` の `a7faee9b33fb6a3f97aa217cecbece858c6fdea5`（1.053.614902 公開コミット）。先行の版コミットなし・競合なし。
- 版メタデータ: `GAME_VERSION = '1.054.482916'`、`BUILD_NO = 1054`、`_I18N_VERSION = '1.054.482916'`、`data/novel_jp.json?v=1.054.482916`、sw.js `CACHE = 'terra-tactics-ex-1.054.482916'`・`BUILD_NO = 1054`。
- 新規アップロード: 透過修正したアイコン21枚（`assets/<md5先頭16桁>.webp`・140×140 RGBA WebP）。旧ファイルは削除せず温存（参照は全て新ハッシュへ差し替え）。

## 変更点

### 1. 味方スキン9人の通常アイコン（`icon`）＋覚醒アイコン（`awIcon`）計18枚を作り直し
- 未透過だった18枚を、透過済みの立ち絵（`full` / `awFull`、1024×1536 RGBA）から顔〜胸アップで再クロップし、140×140 RGBA WebP に生成。背景ゴミゼロ・元立ち絵と完全一致。顔比率は既存スキンアイコン（転スラ・トライガン・まどマギ）に揃えた。
- `SHINGEKI_SKIN` の `icon` / `awIcon` の参照ハッシュを新ハッシュへ差し替え（`full` / `awFull` / `cutin` は不変）。

| キャラ | 旧 icon → 新 icon | 旧 awIcon → 新 awIcon | 元立ち絵（full / awFull） |
|---|---|---|---|
| s1 エレン | 10c7f18ebb7a938a → 3dd2e9372e2f6d1e | 36ccb801ad37dedd → 912d3658ff1ecdf1 | fadafd455080890f / 78b2350c8022a4f7 |
| p1 ミカサ | c7adfcac7da1d378 → 0414de5c9fdd6f65 | 8e767827c4be0899 → 755295515a24e5e6 | 11bf430d2dc5d743 / d9858ba309580708 |
| f35 エルヴィン | 901457445e5169b6 → 9f54889062aa399b | 8f2b9b1bbd0a8e1c → 13b56ce130241651 | eb162211099c7806 / 6f6185519063066f |
| s2 リヴァイ | 3c2c133b3a2b1f98 → 84696b7e55fcbb2f | 6b6b899b99f2d59d → d48826e319454a42 | b74ea352eec784cb / 3a5e90fda24616eb |
| s3 アルミン | f6d30e2b78c7b4a5 → 442650a44e48fb7e | 1545a212301f7ce5 → 63ff48476880b63b | 75620775177bbd29 / 23649956b443d8d3 |
| f37 ジャン | dd5f851e1909c7a6 → fc10b0e4ca555d48 | 193c7e7a309c38a1 → eff38a5c04334283 | 6db1b12ba681dce6 / 179c431927384c0a |
| s4 サシャ | af364210479f1783 → 96c998ed4a50d4fc | 8d407fbbb545cfdf → 2fa18fc33970cb4c | f731a343dca98228 / d71b176283f27987 |
| f34 ハンジ | 8a1f060b1f67b463 → c01433e0aae98e0e | 92a11e57f42755b8 → 16468c596dd42ef4 | 816fa5ef051652e1 / a012ef626948989a |
| f33 ライナー | 88291736b89f8dcc → c4868a9ef5c3069d | 0a9ff9511e4cad1a → a2aa484e30603e48 | d237de91119783ee / 1d83113972c00d3a |

### 2. モブ巨人3体のアイコン（`PRESET_ART` の `en_titan_lanky` / `en_titan_bulky` / `en_titan_crawler`）を透過
- 白〜クリーム背景（四隅）をフラッドフィルで透過＋1px 境界のアルファ処理と色デコンタミネーション（白縁防止）。顔や体の明るい部分は穴埋めで保護し、髪や湯気の細い筋は半透過に残した。
- `en_titan_lanky`: `64cd0f1aa1ce7c54` → `fb7abb7c73fee9ec`
- `en_titan_bulky`: `52eb4ce513dca025` → `a4c2821ada0dcbc1`
- `en_titan_crawler`: `1437615c3005340e` → `2fdf111ee10b8403`

### 3. ボス巨人2体のアイコンは点検のみ（変更なし）
- `en_titan_armored`（`3c65a81a897d429d`）・`en_titan_colossal`（`9d26ddd5045c54eb`）は四隅透過済み・ダーク背景で白縁なしを目視確認。アルファ率 67.6% / 50.2% 透過、不透明な白飛び画素は 27 / 2 px のみ（体のハイライト）。差し替え不要。

## 検証

- QuickJS で index.html インライン script 2本＋sw.js を構文チェック OK（`node --check` は Node.js 未導入のため未実施）。
- `index.html` の `<div>` 開閉 428/428 一致。
- `SHINGEKI_SKIN` 9人の `icon` / `awIcon` と敵 `PRESET_ART` 3体の参照が全て新ハッシュ、新ハッシュ21枚すべて `assets/` に実在・140×140 RGBA・四隅の背景透過を確認。
- 全件ダーク背景コンタクトシート目視（白縁・欠け・顔の見切れ・余白ズレなし）。
- 改版は版表記・ハッシュ差し替えのみで、ロジック変更なし。

## 変更ファイル

- `index.html`
- `sw.js`
- `docs/RELEASE_NOTES.md`
- `docs/RELEASE_NOTE_1.054.482916.md`（新規）
- `assets/` 新規21枚（`3dd2e9372e2f6d1e.webp`, `912d3658ff1ecdf1.webp`, `0414de5c9fdd6f65.webp`, `755295515a24e5e6.webp`, `9f54889062aa399b.webp`, `13b56ce130241651.webp`, `84696b7e55fcbb2f.webp`, `d48826e319454a42.webp`, `442650a44e48fb7e.webp`, `63ff48476880b63b.webp`, `fc10b0e4ca555d48.webp`, `eff38a5c04334283.webp`, `96c998ed4a50d4fc.webp`, `2fa18fc33970cb4c.webp`, `c01433e0aae98e0e.webp`, `16468c596dd42ef4.webp`, `c4868a9ef5c3069d.webp`, `a2aa484e30603e48.webp`, `fb7abb7c73fee9ec.webp`, `a4c2821ada0dcbc1.webp`, `2fdf111ee10b8403.webp`）

## 1.053.614902（2026-12-31、Pickleが修正）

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

## 1.052.845173（2026-12-31、Pickleが修正）
- ベース: `main` の公開済み `1.051.938231`（コミット `00772d90db72dddc0dc5cbc9d3d0108c0d5fe1c9`、2026-12-31「1.051.938231: キャラ個別スキン切り替え機能（パック取得時は自動適用せずデフォルト「通常」のまま・仲間図鑑のスキル範囲右横でキャラごとに通常／解放済みパックを選択・state.charSkins を軽量保存しセーブ完全互換・解放時は図鑑からの個別選択を案内）（Pickleが修正）」）の上に積んだ版。先行コミットなし・競合なし（non-force push 直前に `main` HEAD を再確認）。
- 版メタデータ: `GAME_VERSION = '1.052.845173'`、`BUILD_NO = 1052`、`_I18N_VERSION = '1.052.845173'`、`data/novel_jp.json?v=1.052.845173`、sw.js `CACHE = 'terra-tactics-ex-1.052.845173'`・`BUILD_NO = 1052`。

## 変更点

### 1. バニルを召喚獣ラムウの差し替えから `n24` ヴェル（このすばスキン）へ移設
- `KONOSUBA_SKIN.n24` を追加:
  - `orig`: `{ name: 'ヴェル', title: '魂の執事', skillName: '極上の魂をどうぞ' }`（`DEFAULT_PARTY` の `n24` と完全一致）。
  - `name`: `バニル`、`title`: `地獄の公爵`、`skillName`: `バニル式殺人光線`、`profile`: 「人の感情を好物とする仮面の悪魔。優雅な物腰と言葉巧みな口ぶりで相手の心の隙を突き、笑顔のまま魂を頂戴する。」（簡潔な2文・ネタバレ/メタ語なし）。
  - `ren`: `{ name: '仮面の公爵', title: '仮面の悪魔', skillName: '仮面の光線' }`（`DEV_PAIRS` の `["仮面の公爵", "バニル"]` と整合）。
  - `art`: 旧 `VANIR_ESPER` の5画像をそのまま流用（`full: assets/81007edd5cbe7733.webp` / `awFull: assets/ecd3ece28fada3ae.webp` / `icon: assets/5d7845e436cc1635.webp` / `awIcon: assets/bcbfd56d642392da.webp` / `cutin: assets/b7baecee8eb27f26.webp`）。
- `SKIN_PACKS.konosuba` から `espers: { thunder: VANIR_ESPER }` を削除し、参照ゼロになった `VANIR_ESPER` 定義を削除。`esperSkinOf('thunder')` は常に `null` になり、ラムウは通常のまま（`esperSkinOf` / `esperInfoOf` / `esperIconOf` の共通口は召喚獣差し替えの受け皿として残置・契約コメント更新）。
- `CHAR_PROFILE_SKINS.konosuba.n24` を最小限で追加（設計データ: `g: male` / `a: nonhuman` / `p: elegant, mocking, emotion-loving` / `s: わたくし・です・elegant, mocking` / `u: 0`）。
- バニルのドット絵（`DOT_SKIN_ART.konosuba.n24`）は無いため、`dotEntryOf` は素の `DOT_ART.n24`（full `assets/5b5fee27ed3f2e32.webp` / icon `assets/567e3e32e895baed.webp` / awFull `assets/faecdbb46cc9acf4.webp` / awIcon `assets/71d7807f55717d74.webp`）へ安全にフォールバック。`tt_dexdot` ON の `boardIconSrcOf` も空画像・例外なし。
- 両パック（このすば・転スラ）解放時の `n24` ヴェル詳細は `通常`／`このすば`／`転スラ` の3ボタン。`このすば`=バニル、`転スラ`=ディアブロ、`通常`=ヴェルへ完全復元。

### 2. ラクサスを `f4` タナカから `p4` ライデン（フェアリーテイルスキン）へ移設（ミリムと共存）
- `FAIRYTAIL_SKIN`: `f4`（orig タナカ）エントリを削除し、`p4` エントリとして追加。
  - `orig`: `{ name: 'ライデン', title: '紫電の雷魔導士', skillName: 'クロス・サンダーボルト' }`（`DEFAULT_PARTY` の `p4` と完全一致）。
  - `name` / `title` / `skillName` / `profile` / `ren` / `art` は旧 `f4`（ラクサス）のものをそのまま流用（`name: ラクサス`、`title: 雷の滅竜魔導士`、`skillName: 雷竜の咆哮`、`ren: ラクス / 雷の竜殺し魔導士 / 雷の咆哮`、5画像 `full: assets/8a4c1fb69c7be8c8.webp` / `awFull: assets/2e2e7680e887dba3.webp` / `icon: assets/a7ee7c4f9de32244.webp` / `awIcon: assets/91e9b88d05d2a141.webp` / `cutin: assets/5105f0b9df81d449.webp`）。
- `DOT_SKIN_ART.fairytail`: キー `f4` を `p4` へ移動（4枚そのまま流用: full `assets/44ae98aa2f0888bd.webp` / awFull `assets/e244ea8360dd0812.webp` / icon `assets/d2e3989ffff6b2dc.webp` / awIcon `assets/b09328de46022d1a.webp`）。
- `CHAR_PROFILE_SKINS.fairytail`: `f4` キーを `p4` へ移動（中身は同じ）。
- `TENSURA_SKIN.p4`（ミリム）は不変。両パック（フェアリーテイル・転スラ）解放時の `p4` ライデン詳細は `通常`／`フェアリーテイル`／`転スラ` の3ボタン。`フェアリーテイル`=ラクサス、`転スラ`=ミリム、`通常`=ライデンへ完全復元。
- `f4` タナカはフェアリーテイル解放時もスキン無し（`codexAvailableSkinPacks(f4)` に `fairytail` を含まず・ボタン非表示・設定拒否・`skinEntryOf === null`）。

### 3. バージョン同期
- `index.html`: 版表記4行（`_I18N_VERSION`・`GAME_VERSION`・`data/novel_jp.json?v=`・コメント）＋`BUILD_NO = 1052` を更新。
- `sw.js`: 先頭コメント・`CACHE`・`BUILD_NO` のみ更新（`gallery.html` 除外行ほか既存ガード維持）。

### 4. 触っていないもの
- `data/str_jp.json`・`data/novel_jp.json`・`gallery.html`・`commands.html`・`homepage.html`・アセットは main と完全一致。
- `TENSURA_SKIN`（`n24` ディアブロ・`p4` ミリム含む）は完全に不変。`KONOSUBA_SKIN` 既存8体・`FAIRYTAIL_SKIN` 他12体・`DOT_SKIN_ART` 他パック・`CHAR_PROFILE_SKINS` 他パックも不変。

## 検証（push 前）

- QuickJS 構文チェック: `index.html` インライン `<script>` 2本＋`sw.js` エラー0（環境に Node.js 不在のため **`node --check` は未実施・QuickJS で検証済み**）。
- QuickJS 実ロジックテスト（`verify_v1052.py`）:
  - `esperSkinOf('thunder') === null`（このすば解放中も全パック解放時も）・`esperInfoOf('thunder').name === 'ラムウ'`・`esperIconOf` は通常のまま。
  - `n24` に `konosuba` 選択 → バニル（5画像・名前・肩書き・技名・プロフィール・カットイン）・ドットは素の `DOT_ART.n24` へフォールバック・`tt_dexdot` ON/OFF とも空画像なし。`tensura` 選択 → ディアブロ。`''` → ヴェルへ完全復元。
  - 両パック解放時の `codexAvailableSkinPacks(n24)` = `['konosuba', 'tensura']`、UI に `通常`・`このすば`・`転スラ` の3ボタン（他のパック名は出ない）・ハイライトと onclick を確認。
  - `p4` に `fairytail` 選択 → ラクサス（5画像・ドット4枚・名前・肩書き・技名・プロフィール）、`tensura` → ミリム、`''` → ライデンへ完全復元。両パック解放時の `codexAvailableSkinPacks(p4)` = `['fairytail', 'tensura']`、UI に `通常`・`フェアリーテイル`・`転スラ` の3ボタン。
  - `f4`（タナカ）は全パック解放でも `codexAvailableSkinPacks(f4) === []`・UI 空・`codexSetCharSkin('f4','fairytail') === false`・表示は通常のまま。
  - `devNames=false`（release 名）でも バニル→仮面の公爵／仮面の悪魔／仮面の光線、ラクサス→ラクス／雷の竜殺し魔導士／雷の咆哮、通常復元も確認。
  - 定義データ差分: `KONOSUBA_SKIN` は n24 追加のみ、`FAIRYTAIL_SKIN` は f4→p4 のみ、`TENSURA_SKIN` は不変、`DOT_SKIN_ART`・`CHAR_PROFILE_SKINS` は fairytail f4→p4 移動と konosuba n24 追加のみ。
- `<div>` 開閉バランス 428/428（main と同数、開閉一致）。`closeSettings` の「閉じる」無傷。
- `sw.js` 差分は先頭コメント・`CACHE`・`BUILD_NO` の3行のみ、既存ガード（`gallery.html`・`/original_art/`・`commands.html`・`/data/`・`homepage.html`・`/assets/`）維持。
- Pages `built` 後、ライブの更新 URL（`index.html?v=1.052.845173`・`sw.js`・`docs/RELEASE_NOTE_1.052.845173.md`）と無傷 URL の HTTP 200・sha256 一致を確認し、実ブラウザで `n24` ヴェル（通常／このすば／転スラ）・`p4` ライデン（通常／フェアリーテイル／転スラ）の3ボタン表示と切り替えを確認。

## 変更ファイル

- `index.html`
- `sw.js`
- `docs/RELEASE_NOTES.md`
- `docs/RELEASE_NOTE_1.052.845173.md`（新規）

## 1.051.938231（2026-12-31、Pickleが修正）

- ベース: `main` の公開済み `1.050.657096`（コミット `80aa49a982f52d6c8e7b1a552e09759910abeeae`、2026-12-31「1.050.657096: gallery.html のネットワーク優先除外（1行）のコメントを明示＋…（Pickleが修正）」）の上に積んだ版。先行コミットなし・競合なし（non-force push 直前に `main` HEAD を再確認）。
- 版メタデータ: `GAME_VERSION = '1.051.938231'`、`BUILD_NO = 1051`、`_I18N_VERSION = '1.051.938231'`、`data/novel_jp.json?v=1.051.938231`、sw.js `CACHE = 'terra-tactics-ex-1.051.938231'`・`BUILD_NO = 1051`。

## 変更点

### 1. キャラ個別スキン切り替え機能（取得時は自動適用せずデフォルト「通常」のまま）
- **データ構造（セーブ完全互換）**: `state.charSkins`（初期値 `{}`）を追加。形式は `{ [baseCharId]: packKey }`（未設定または `''` は「通常」）。
  - `state.skinPacks` は従来どおり「解放済みスキンパック一覧」として保持（コード入力・`activeSkinPacks()` 等は不変）。
  - `savePartyToStorage()` / `buildSaveExportText()` の保存 JSON に `charSkins` を追加（数十バイト）。旧セーブ（`charSkins` なし）は `sanitizeCharSkins()` で `{}` にフォールバックし例外なし。
  - ロード時は `state.charSkins = sanitizeCharSkins(parsed.charSkins)`（既知パックキーの文字列のみ保持・未知キーは破棄）。
- **スキン解決ロジック**:
  - `skinEntryOf(c)` は `state.charSkins[charBaseId(c)]` のみで決定。未設定・`''`・未解放パック（`activeSkinPacks()` に無い）・非対応キャラは `null`（通常）。パックを解放しただけでは自動適用しない。
  - `_stageSkinPack` を持つ EXTRA2 敵・ゲストは従来どおり `stageSkinEntryOf(c)` を最優先（`artEntryOf` / `cutinArtOf` / `dispName` / `dotEntryOf` の順序は不変）。
  - `dotEntryOf(c)` の `DOT_SKIN_ART` 解決を `state.charSkins` のパックに追従（選択キャラのみスキンのドット、同パック他キャラは素の `DOT_ART`）。
  - `refreshSkinNames()` は全パックの `origProfile` を退避してから名前・肩書き・技名・プロフィールを同期し、通常へ戻すと元プロフィールへ復元（`DEFAULT_PARTY` / `CHAR_PROFILES` を壊さない）。
  - `toggleSkinPack(name, force)` を新設（`setSkinPack` は従来名の互換エイリアス）。解放は `state.skinPacks` に追加するだけで `state.charSkins` は変更しない（取得時は全員「通常」・既存の個別選択も消さない）。解除しても `state.charSkins` は残し、再解放で個別選択が復活する。
  - コード入力（`applyCode` のパックキーワード/`renKeyword`）は従来どおり解放トグル。解放時のモーダルは「仲間図鑑のキャラ詳細（スキル範囲の右横）から、キャラごとに『通常』かスキンを選べます」という案内文に変更（解除時は通常へ戻る旨）。
  - **幻獣スキン（`esperSkinOf`）は仕様変更なし**: キャラ個別枠ではないため、従来どおり解放済みパック（例: このすばの `konosuba`）で召喚獣の名前・絵が差し替わる（`activeSkinPacks()` を参照する既存の安全動作のまま）。
- **仲間図鑑 UI（`renderCollection`）**:
  - 詳細パネルの「スキル範囲」グリッドを横並び flex にし、その右横にスキン選択エリアを配置（`codexSkinSelectorHtml(c)`）。スマホ幅でも折り返す（`flex-wrap`・`shrink-0`・`max-w-[150px]`）。
  - 表示条件は「そのキャラが対応している解放済みスキンパックが1つ以上あるとき」だけ。対応なし／未解放なら従来どおり何も出ない。
  - 小見出し「スキン」＋「通常」＋対応する解放済みパック名（`SKIN_PACKS[k].keyword`: まどマギ／このすば／フェアリーテイル／シンフォギア／転スラ／トライガン）の選択ボタン。現在選択中を `bg-sky-500` でハイライト。
  - タップで `codexSetCharSkin(id, packKey)` → `state.charSkins` 更新（通常はキー削除）→ `refreshSkinNames()` → `savePartyToStorage()` → 図鑑（詳細・立ち絵・一覧カードのアイコン/名前）・編成・盤面を即時再描画。
  - 「覚醒前／覚醒後」「進化」「覚醒演出を再生」「カスタマイズ」等の既存 UI は無変更。

### 2. バージョン同期
- `index.html`: 版表記4行（`_I18N_VERSION`・`GAME_VERSION`・`data/novel_jp.json?v=`・コメント）＋`BUILD_NO = 1051` を更新。
- `sw.js`: 先頭コメント・`CACHE`・`BUILD_NO` のみ更新（`gallery.html` 除外行ほか既存ガード維持）。

### 3. 触っていないもの
- `data/str_jp.json`・`data/novel_jp.json`・`gallery.html`・`commands.html`・`homepage.html`・アセットは main と完全一致。

## 検証（push 前）

- QuickJS 構文チェック: `index.html` インライン `<script>` 2本＋`sw.js` エラー0（環境に Node.js 不在のため **`node --check` は未実施・QuickJS で検証済み**）。
- QuickJS 実ロジックテスト（`verify_v1051.py`）: 旧セーブ（`charSkins` なし・`skinPacks: ['madomagi']`）の実 `loadPartyFromStorage` ロードで例外0・全キャラ `skinEntryOf === null`、`n4` に `madomagi` 設定で `n4` のみスキン（`p5`・`p19` 等は通常）、`n4` を通常へ戻すと `null`・名前/立ち絵/ドット/プロフィール復元、複数パック（`sympho`＋`fairytail`）でキャラ別選択、未解放パックキーは安全に `null`、`_stageSkinPack` 付き敵・ゲストはステージ固定スキン優先、`DOT_SKIN_ART` の個別追従、`slimSnapshot`／保存 JSON に `charSkins` が軽量保存、コード入力の解放・解除・再解放と案内文、図鑑 UI の表示条件・選択肢・ハイライトを確認。
- `<div>` 開閉バランス 428/428（main 423/423＋スキン選択 UI テンプレート内の +5、開閉一致）。`closeSettings` の「閉じる」無傷。
- `sw.js` 差分は先頭コメント・`CACHE`・`BUILD_NO` の3行のみ、既存ガード（`gallery.html`・`/original_art/`・`commands.html`・`/data/`・`homepage.html`・`/assets/`）維持。
- Pages `built` 後、ライブの更新 URL（`index.html?v=1.051.938231`・`sw.js`・`docs/RELEASE_NOTE_1.051.938231.md`）と無傷 URL の HTTP 200・sha256 一致を確認し、実ブラウザで図鑑 UI（スキン選択の表示・切り替え・通常へ戻す）が壊れていないことを確認。

## 変更ファイル

- `index.html`
- `sw.js`
- `docs/RELEASE_NOTES.md`
- `docs/RELEASE_NOTE_1.051.938231.md`（新規）

## 1.050.657096（2026-12-31、Pickleが修正）

- ベース: `main` の公開済み `1.049.626978`（コミット `f0439df30c062260e5252f4c6bc9cfe87b8224f5`、2026-12-31「1.049.626978: エルン（f37）の肩書き・技名・ジョブ説明・図鑑背景文を改編…（Pickleが修正）」）の上に積んだ版。先行コミットなし・競合なし（non-force push 直前に `main` HEAD を再確認）。
- 版メタデータ: `GAME_VERSION = '1.050.657096'`、`BUILD_NO = 1050`、`_I18N_VERSION = '1.050.657096'`、`data/novel_jp.json?v=1.050.657096`、sw.js `CACHE = 'terra-tactics-ex-1.050.657096'`・`BUILD_NO = 1050`。

## 変更点

### 1. 修練背景（`DISCIPLINE_STORY.f37`・`data/str_jp.json` の `s5600〜s5603`）を剣士エルンに統一
- `s5600`（修練背景）: `'鉄狼傭兵団の元青年兵。点呼の返事だけは欠かさない誠実な男で、名を失った向こう側で竜騎士と出会い、槍技を学んで帰還した。'` → **`'鉄狼傭兵団の若き剣士。名簿の墨が薄れても仲間の名を忘れず、ただ生きて戻るために剣を振るい続けた。'`**
- `s5601`（別名）: `'帰還の竜槍'` → **`'鉄狼の帰還剣'`**
- `s5602`（由来）: `'向こう側で竜騎士から教わった槍技と、桂馬跳びの軌道。点呼の返事を届けるため、仲間の待つ場所へ帰り着いた。'` → **`'仲間を想い、折れずに踏みとどまり続ける不屈の剣。どれほど深い傷を負っても、必ずもう一度立ち上がる。'`**
- `s5603`（記録セリフ）: `'……はい。点呼の返事は、欠かしません'` → **`'……もう誰も、名簿から欠けさせはしない'`**（文末「。」なしルール厳守）
- `s5600〜s5603` は `index.html` の `DISCIPLINE_STORY.f37`（`bg`/`aka`/`flavor`/`record`）からのみ参照（出現各1回・`n9`/`f37` 以外の参照なし・他キーとの衝突なし）。

### 2. `sw.js`: `gallery.html` を SW キャッシュ優先から常時ネットワークへ（1行追加）
- 原因: ライブ `sw.js` の31〜32行目には `homepage.html` と `commands.html` の除外があるものの `gallery.html` が抜けていたため、`gallery.html` が Service Worker のキャッシュに吸い込まれ（末尾の `caches.match(event.request, { ignoreSearch: true })` にヒット）、`gallery.html?v=` を付けても古い191件版（リュカ/ゲンマ入り）が表示され続けていた。
- 対応（最小修正・1行）: `commands.html` の直後に `if (url.pathname.split('/').pop() === 'gallery.html') return; // 1.050 (Pickleが修正): gallery: never SW-cached, always network` を追加し、ネットワーク優先除外（SW を介さず常にネットワークから取得）とした。`homepage.html` のリンク（`gallery.html`、`?v=` なし）は無変更。
- ライブの `gallery.html` は既に 189 件で、`n9`（リュカ）・`n13`（ゲンマ）は 0 件、`original_art/manifest.json`（189 件）との欠落 0 件（無変更・確認のみ）。

### 3. バージョン同期
- `index.html`: 版表記4行（5475 コメント・`_I18N_VERSION`・`GAME_VERSION`・`data/novel_jp.json?v=`）＋`BUILD_NO = 1050`（5617）のみ差分。
- `sw.js`: 先頭コメント・`CACHE`・`BUILD_NO`＋`gallery.html` の除外1行。
- `data/str_jp.json`: `s5600〜s5603` の4値のみ差分。

### 4. 触っていないもの
- `index.html` の本文・`data/novel_jp.json`・`gallery.html`・`homepage.html`・`original_art/`・アセットは main と完全一致。
- 参考（未変更）: `data/str_jp.json` の `s0571`（`'帰還の竜槍・ドラゴンダイブ'`）・`s1516`（`'鉄狼傭兵団の元青年兵。…'`）は旧 n9 時代の未参照キー（`index.html` 内の参照 0 件）で、今回の対象外のため残置。

## 検証（push 前）

- QuickJS 構文チェック: `index.html` インライン `<script>` 2本＋`sw.js` エラー0（環境に Node.js 不在のため **`node --check` は未実施・QuickJS で検証済み**）。
- `data/str_jp.json`: JSON パース成功・キー数 10,121 不変・非文字列 0 件・差分は `s5600〜s5603` の4キーのみ・新値一致。
- `index.html` 行数不変（28,928行）・差分行は 5475・5478・5608・5617・13771 の5行（版表記）のみ。
- `<div>` 開閉バランス 423/423（main と一致）。`closeSettings` の「閉じる」無傷。
- `sw.js` 差分は先頭コメント・`CACHE`・`BUILD_NO`・`gallery.html` 除外行の追加のみ、既存ガード（`/original_art/`・`commands.html`・`/data/`・`homepage.html`・`/assets/`）維持。
- Pages `built` 後、ライブの更新 URL・無傷 URL の HTTP 200・sha256 一致を確認し、実ブラウザで `gallery.html` を開いて `n9`/`n13` が存在せず壊れ画像 0 件であることを確認。

## 変更ファイル

- `index.html`
- `sw.js`
- `data/str_jp.json`
- `docs/RELEASE_NOTES.md`
- `docs/RELEASE_NOTE_1.050.657096.md`（新規）

## 1.049.626978（2026-12-31、Pickleが修正）

- ベース: `main` の公開済み `1.048.200076`（コミット `a38b804001dfac9422ee51a62b5fc5a920c806f5`、2026-12-30「1.048.200076: エルン（f37）の通常ドット顔アイコンを本来の通常ドット顔アイコンへ差し替え（Pickleが修正）」）の上に積んだ版。先行コミットなし・競合なし（non-force push 直前に `main` HEAD を再確認）。
- 版メタデータ: `GAME_VERSION = '1.049.626978'`、`BUILD_NO = 1049`、`_I18N_VERSION = '1.049.626978'`、`data/novel_jp.json?v=1.049.626978`、sw.js `CACHE = 'terra-tactics-ex-1.049.626978'`・`BUILD_NO = 1049`。
- ユーザー承認済み（肩書き・背景文はA案、技名はC案）のエルン（`f37`）説明・技名改修。

## 変更点

### 1. エルン（`f37`）の肩書き・技名（`DEFAULT_PARTY`）
- `title`: `'点呼の剣士'` → **`'鉄狼の剣士'`**
- `skillName`: `'点呼の剣閃'` → **`'アイアンウルフ・クロス'`**
- `awSkillName`: `'欠かさぬ返事'` → **`'ハウリング・ブレイド'`**
- 性能・`job: 'elnswordsman'`・`skillPattern: 'cross_slash'`・`presetArt` など他フィールドは不変。

### 2. ジョブ説明（`JOB_CLASSES.elnswordsman.desc`）
- `'鉄狼傭兵団の普通の剣士。点呼の返事を欠かさず、倒れるはずの一撃にも二度まで踏みとどまる'`
  → **`'鉄狼傭兵団の剣士。仲間の名を胸に刻み、致命傷を二度まで耐えて立ち上がる。'`**

### 3. 図鑑の背景文（`CHAR_PROFILE_STAGES.f37`）
- `'鉄狼傭兵団の若い剣士。点呼の返事を欠かさない真面目な青年で、名簿の墨が薄れても、仲間の名前を一人残らず覚えていた。普通の剣と普通の腕前だが、倒れるはずの一撃を受けても、返事をするように立ち続ける。'`
  → **`'鉄狼傭兵団の若き剣士。名簿の墨が薄れても仲間の名を誰一人忘れず、ただ「生きて戻る」ために剣を振るう。倒れるはずの一撃を受けても、必ずもう一度立ち上がる。'`**
- 注記: `CHAR_BG3` に `f37` キーは元々存在せず、エルンの背景文は `CHAR_PROFILE_STAGES.f37` に格納されている（main と不変・新規追加なし）。改修対象の旧文も `CHAR_PROFILE_STAGES.f37` 側にのみ存在した。

### 4. `commands.html` の旧肩書き同期
- 全キャラ名コマンド一覧 304行目の `data-search`（`点呼の剣士` → `鉄狼の剣士`）と、310行目の注記「エルンは `f37`（点呼の剣士）に一本化され」→「（鉄狼の剣士）」の2箇所のみ。
- `docs/CHARACTERS.md` には `f37` の記載・旧肩書き・旧技名は無く、変更なし。

### 5. 触っていないもの
- 本編セリフ・閑話・小説・修練の「点呼」モチーフは一切不変（`index.html` 内の「点呼」22件をそのまま維持）。
- `data/str_jp.json`・`data/novel_jp.json`・アセット（`assets/`）・`DOT_ART`・`PRESET_ART`・`RETIRED_IDS`・`gallery.html`・`original_art/` は main と完全一致（`?v=` は index.html 内のクエリ文字列のみ同期）。
- 参考（未変更）: `data/str_jp.json` の `s5600〜s5603`（`DISCIPLINE_STORY.f37` の修練背景・別名「帰還の竜槍」）には旧「点呼」色の記述が残るが、ブリーフの「data/ は一切触らない」に従い無変更。`docs/RELEASE_NOTES.md` の過去版エントリ（1.036・1.047）の当時の肩書き表記も歴史記録として残置。

### 6. バージョン同期
- `index.html`: 版表記5行（I18N コメント・`_I18N_VERSION`・`GAME_VERSION`・`BUILD_NO`・`data/novel_jp.json?v=`）＋本体4行（1394・4592・13972 と commands 相当）のみ差分。
- `sw.js`: 先頭コメントを「1.049 (Pickleが修正)」へ差し替え、`CACHE` / `BUILD_NO` を更新。キャッシュ処理本体は main と完全一致。
- `commands.html`: 上記2行のみ差分。

## 検証（push 前）

- QuickJS 構文チェック: `index.html` インライン `<script>` 2本＋`sw.js` エラー0（環境に Node.js 不在のため **`node --check` は未実施・QuickJS で検証済み**）。
- QuickJS 実データ評価:
  - `DEFAULT_PARTY` の `f37` = `title: '鉄狼の剣士'`・`skillName: 'アイアンウルフ・クロス'`・`awSkillName: 'ハウリング・ブレイド'`（他フィールドは main と完全一致）。
  - `JOB_CLASSES.elnswordsman.desc` = `'鉄狼傭兵団の剣士。仲間の名を胸に刻み、致命傷を二度まで耐えて立ち上がる。'`。
  - `CHAR_PROFILE_STAGES.f37` = `[{chapter:32, text:'鉄狼傭兵団の若き剣士。名簿の墨が薄れても仲間の名を誰一人忘れず、ただ「生きて戻る」ために剣を振るう。倒れるはずの一撃を受けても、必ずもう一度立ち上がる。'}]`。
- 差分最小確認: `index.html` 行数不変（28,928行）、差分行は 1394・4592・5475・5478・5608・5617・13771・13972 の8行のみ（本体3行＋版表記5行）。
- 旧表記残存: `index.html`・`commands.html` に `点呼の剣士` / `点呼の剣閃` / `欠かさぬ返事` / `鉄狼傭兵団の普通の剣士` / `点呼の返事を欠かさず` は 0件。
- `<div>` 開閉バランス 423/423（main と不変）。`closeSettings` の「閉じる」無傷。
- `sw.js` はコメント1行の差し替え＋`CACHE` / `BUILD_NO` のみ差分、ガード（`/original_art/`・`commands.html`・`/data/`・`homepage.html`）維持。

## 変更ファイル

- `index.html`
- `sw.js`
- `commands.html`
- `docs/RELEASE_NOTES.md`
- `docs/RELEASE_NOTE_1.049.626978.md`（新規）

## 1.048.200076（2026-12-31、Pickleが修正）

- ベース: `main` の公開済み `1.047.614283`（コミット `58111dfca25ff96d117d0319f3a89e22e073a637`、2026-12-31「1.047.614283: リュカ（n9）・ゲンマ（n13）を完全引退…（Pickleが修正）」）の上に積んだ版。先行コミットなし・競合なし（non-force push 直前に `main` HEAD を再確認）。
- 版メタデータ: `GAME_VERSION = '1.048.200076'`、`BUILD_NO = 1048`、`_I18N_VERSION = '1.048.200076'`、`data/novel_jp.json?v=1.048.200076`、sw.js `CACHE = 'terra-tactics-ex-1.048.200076'`・`BUILD_NO = 1048`。
- ユーザー確認済みの最小1点修正。

## 変更点

### 1. エルン（f37）の通常ドット顔アイコンを差し替え
- `index.html` の `DOT_ART['f37'].icon` を `'assets/9eb0ea7f84153f58.webp'`（140x140 RGB・クリーム背景の通常絵ポートレート）から、リポジトリに既に存在する本物の通常ドット顔アイコン **`'assets/74b922b184a89bd7.webp'`**（140x140 RGBA・透過）へ差し替え。
- 他は不変: `PRESET_ART.elnswordsman`・`DOT_ART['f37'].full` / `awFull` / `awIcon`・`RETIRED_IDS = ['n9', 'n13']`・`commands.html`・`gallery.html`・`original_art/manifest.json`・`data/` は main と完全一致。

### 2. バージョン同期
- `index.html`: 版表記5行（I18N コメント・`_I18N_VERSION`・`GAME_VERSION`・`BUILD_NO`・`data/novel_jp.json?v=`）＋`DOT_ART['f37'].icon` 1箇所のみ。
- `sw.js`: 先頭に「1.048 (Pickleが修正)」コメント1行、`CACHE` / `BUILD_NO` を更新。キャッシュ処理本体は main と完全一致。
- `data/novel_jp.json` は `?v=` のみ同期（ファイル本体は不変）。

## 検証（push 前）

- QuickJS 構文チェック: `index.html` インライン `<script>` 2本＋`sw.js` エラー0（環境に Node.js 不在のため **`node --check` は未実施・QuickJS で検証済み**）。
- QuickJS 実データ評価: `DOT_ART['f37']` = `{full:'assets/4cf67892b673d132.webp', icon:'assets/74b922b184a89bd7.webp', awFull:'assets/a4e160dd1d5d44d9.webp', awIcon:'assets/e32fbd9e676de04c.webp'}`。
- 差分最小確認: `index.html` は行数不変（28,928行）、差分行は 5475・5478・5608・5617・13771（版表記5行）＋26350（`DOT_ART['f37'].icon` の1置換のみ）。
- `sw.js` は先頭コメント1行＋`CACHE` / `BUILD_NO` のみ差分、ガード（`/original_art/`・`commands.html`・`/data/`・`homepage.html`）維持。
- `<div>` 開閉バランス 423/423（main と不変）。`closeSettings` の「閉じる」無傷。
- アイコン実画像: `assets/74b922b184a89bd7.webp` は 140×140 RGBA（透過・目視確認済み）、10,576 B、sha256 `a3c6e9725dfd84bbf98d8948e7f5a8301a93c1618cc830f3d00ddf505d24fe30`（main の既存 blob `fe46d0fe…` と一致・無変更）。

## 変更ファイル

- `index.html`
- `sw.js`
- `docs/RELEASE_NOTES.md`
- `docs/RELEASE_NOTE_1.048.200076.md`（新規）

## 1.047.614283（2026-12-31、Pickleが修正）

- ベース: `main` の公開済み `1.046.582914`（コミット `269d84a6`、2026-12-31「v1.046.582914 eln f37 presetArt elnswordsman, add PRESET/CUTIN elnswordsman」）の上に積んだ版。先行コミットなし・競合なし（non-force push 直前に `main` HEAD を再確認）。
- 版メタデータ: `GAME_VERSION = '1.047.614283'`、`BUILD_NO = 1047`、`_I18N_VERSION = '1.047.614283'`、`data/novel_jp.json?v=1.047.614283`、sw.js `CACHE = 'terra-tactics-ex-1.047.614283'`・`BUILD_NO = 1047`。
- ユーザー決定（木村さん）: **「リュカとゲンマは復活させない」**（ドットも作っていないため）。当初ブリーフにあった「リュカ復帰・コード解放」は途中で撤回され、**n9 も n13 も完全引退・封印**する内容に切り替えて実装。

## 変更点

### 1. リュカ（n9）・ゲンマ（n13）を完全引退（`RETIRED_IDS = ['n9', 'n13']`）
- `RETIRED_IDS` を `['n13']` から **`['n9', 'n13']`** へ（コメントに「1.047 (Pickleが修正)」明記）。これにより n9 も n13 も **図鑑・編成・パーティロード（`validFormationIds`）・編成プリセット・魔導書・`chN` 救済・カウンター表示のすべてから除外**される（既存の `RETIRED_IDS` フィルター群をそのまま通る）。既所持セーブに n9/n13 が残っていても自動で非表示になり、他キャラのセーブは壊れない。

### 2. n9 のキャラ定義を元の「リュカ」に復元（引退状態のまま）
- `DEFAULT_PARTY` の n9: `name: 'リュカ'`・`title: '蒼空の竜騎士'`・`skillName: '蒼竜跳躍・ドラゴンダイブ'`・`presetArt: 'dragoon'`（job `dragoon`／element `wind`／weapon `spear`）。**1.020 原本（`ec6ce67c90`）の n9 定義と完全一致**を検証。
- `CHAR_PROFILES.n9` を 1.020 原本のリュカ説明（「竜と心を通わせる竜騎士。相棒の竜と空を駆けることに無上の喜びを見出す、自由奔放な青年。…」）へ復元。`CHAR_BG3.n9` もエルン文言を外しリュカ基準の3行へ。
- セーブ移行（`mergeDefaultCharacters`）: `if (dc.id === 'n9' && ex.name === 'エルン') ex.name = 'リュカ';` に反転（1.021〜1.046 に自動改名された「エルン」名だけを戻す。**カスタム名は上書きしない**）。
- `PRESET_ART.eln` エントリ本体は未使用になったが互換のため残置（コメントのみ更新）。緑バックの `PRESET_ART.eln.icon`（`assets/d3fbaacf2861a253.webp`）を参照するキャラは 0 体になった。

### 3. コード入力で n9 / n13 を追加しない
- `CODE_GRANTS` は **main と完全一致（コード追加なし・51件のまま）**。`commands.html` の個別コード表にもリュカ/ゲンマは載せていない。
- 防御を追加（コメントに「1.047 (Pickleが修正)」）:
  - `grantHiddenChar(id)`: `RETIRED_IDS.includes(id)` なら即 return。
  - `applyCode(raw)`: `CODE_GRANTS` 解決後・`charByAnyName` 解決後・`キャラ名 [+N|-N|N] [dis]` 分岐・`キャラ名N` レベル分岐のすべてで、対象が `RETIRED_IDS` なら追加せず `'invalid'` を返す（例: `リュカ` / `ゲンマ` / `リュカ 30` / `リュカ +3` / `ゲンマ dis` / `リュカ30` → すべて invalid・所持追加なし）。
  - `debugGrantAllChars`（`ALL`）: 引数なし・引数ありの両方で `RETIRED_IDS` を除外（127体中125体のみ追加）。
  - `chN`（`debugUnlockChapters`）は従来から `RETIRED_IDS` をスキップ。
- `エルン` / `f37` のコード入力は従来どおり **f37 を取得**（`grant:f37`）。

### 4. エルンを `f37`（点呼の剣士・`elnswordsman`）1体に完全一本化
- 本編・イベント（`CHAPTERS` の `events` / `afterEvents`）の `["L", "n9", ...]` **20件**、閑話 `interlude_arno` の **3件**、修練ミニストーリー（`DISC_MIN_STORY` の f36「帰り道の点呼」）の **1件**、計 **24件をすべて `["L", "f37", ...]`** へ付け替え（残 `["L","n9"` は 0 件）。
- `DISCIPLINE_DIALOGUE["n9"]`（エルンの修練台詞 s5430〜s5440）と `DISCIPLINE_STORY["n9"]`（エルンの図鑑背景 s5600〜s5603）を **`["f37"]` へ移設**（エルンの修練・図鑑背景が f37 に付く。n9 キーは削除）。
- f37 の定義・`DOT_ART['f37']`・`CUTIN_ART.elnswordsman` は main と完全一致（不変）。

### 5. `getSummonPool()` から n9 と n13 を明示除外
- フィルター末尾を `... && c.id !== 'n9' && c.id !== 'n13'` に（`RETIRED_IDS` 任せにせず明示）。`RETIRED_IDS` を空にしても n9/n13 が出ないことを実関数テストで確認。魔導書・15パズル再クリア報酬（`openGrimoire` 経由）にも出ない。

### 6. Muse の `1.046.582914`（`269d84a6`）の点検と修正（`PRESET_ART.elnswordsman`）
- `269d84a6` は `PRESET_ART.elnswordsman` を追加し f37 の `presetArt` を `eln` → `elnswordsman` に変更、`CUTIN_ART.elnswordsman` を追加していた。
- **チェック結果**: `PRESET_ART.elnswordsman` に設定された4ファイルは **`DOT_ART['f37']` と完全に同じ4枚**だった:
  - `full: assets/4cf67892b673d132.webp`（400x400 RGBA・**ドット絵チビ**、透過）
  - `awFull: assets/a4e160dd1d5d44d9.webp`（400x400 RGBA・**ドット絵チビ覚醒**、透過）
  - `icon: assets/9eb0ea7f84153f58.webp`（140x140 **RGB・透明なし**・通常絵ポートレートをクリーム背景 `(245,242,234)` のまま切り出したもの。四隅: 左上/右上/左下=クリーム、右下=絵が到達）
  - `awIcon: assets/e32fbd9e676de04c.webp`（140x140 RGBA・ドット絵顔、透過）
  - カットイン `assets/6736eafba3beb05e.webp` は 1600x533 RGB の通常カットインで緑バック等の異常なし（`eln` と同一画像）。
- つまり **通常絵スロット（PRESET_ART）にドット絵と背景未透過アイコンが入っていた**（緑バックは消えたがクリーム背景の不透明アイコンに置き換わっただけ）。1.047 で次のように修正:
  - `PRESET_ART.elnswordsman = { full: 'assets/321fc0a0de5ab508.webp', awFull: 'assets/a8f0c157e721a065.webp', icon: 'assets/e922ef44f2b4cf74.webp', awIcon: 'assets/b090a795070b3926.webp' }`
  - `full` / `awFull` は `eln` の透過済み通常立ち絵（1094x1664 / 1202x1665 RGBA、未覚醒/覚醒）を再利用。
  - `icon` / `awIcon` は新規 `assets/e922ef44f2b4cf74.webp`（9eb0 のクリーム背景を透過化）／`assets/b090a795070b3926.webp`（1322c15a1d6a8ac8 のクリーム背景を透過化）。どちらも 140x140 RGBA・上端/左上角アルファ0・透明ピクセル約52%。
  - `DOT_ART['f37']`（ドット絵4枚）は main のまま保持。※`DOT_ART['f37'].icon` は 9eb0（クリーム背景の通常絵ポートレート）のまま（ドット顔アイコン表示をONにしたときだけ使われる。1.043 からの既存設定で今回の範囲外のため未変更・報告に記載）。

### 7. 原画展からリュカ・ゲンマの原画を除外
- `original_art/manifest.json`: `original_n9_dragoon.webp`・`original_n13_karakuri.webp` を除外（**191 → 189件**、差分はこの2件のみ）。
- `gallery.html`: `CHARACTERS` から n9（リュカ）・n13（ゲンマ）の2件を削除（191 → 189件）、点数表記を `全189点`・`通常114点`・`COLLECTION 189`・`CATS [['すべて',189],['通常',114],...]` に更新。エルンの特別枠（`ELN` = 立ち絵 `assets/321fc0a0de5ab508.webp`）は維持。
- `original_art/original_n9_dragoon.webp`・`original_art/original_n13_karakuri.webp` をリポジトリから削除（履歴には残る）。
- `data/novel_jp.json`・`index.html`・`homepage.html` にこの2枚への参照がないことを確認（0件）。

### 8. `commands.html`
- n9 行を「リュカ・引退（`data-retired="1"`）」に修正、n13 行は「ゲンマ・引退」のまま（`data-retired="1"`）。
- f37（エルン・無・剣士・剣）行を追加し、キャラ一覧を **127体** に。チェックボックス表記「引退キャラ（n9・n13）も表示」、見出し・フッターの版表記を `v1.047.614283` に更新。
- 注記: リュカ（n9）・ゲンマ（n13）は `RETIRED_IDS` により引退済みでコード入力では取得不可（図鑑・編成・パーティロード・魔導書・`chN`・`ALL` にも出ない）。エルンは `f37` に一本化され `エルン` または `f37` で取得可能。
- 個別コード表（CODE_GRANTS 全51件）は変更なし（リュカ・ゲンマの行は追加していない）。

### 9. 台詞辞書・小説データ
- `data/str_jp.json`・`data/novel_jp.json` は変更なし（`?v=` の版表記のみ `1.047.614283` に同期）。

## 検証（push 前）

- QuickJS 構文チェック: `index.html` インライン `<script>` 2本＋`sw.js`＋`commands.html`＋`gallery.html` のインライン script エラー0（環境に Node.js 不在のため **`node --check` は未実施・QuickJS で検証済み**）。
- QuickJS 実関数テスト（`index.html` から実ソースを切り出して実行）:
  - `getSummonPool()`: 127体中57体がプールに残り、**n9・n13 は 0 件**（`RETIRED_IDS` を空にしても明示除外で 0 件）。f37 もプール外。
  - `applyCode`: `リュカ` / `ゲンマ` / `リュカ 30` / `リュカ +3` / `ゲンマ dis` / `リュカ30` → すべて `invalid`・`ownedIds` 不変・レベル未設定。`エルン` / `f37` → `grant:f37` で所持に f37 が追加。
  - `ALL`（`debugGrantAllChars`）: 125体追加（n9・n13 は追加されない、f37 は追加）。
  - `mergeDefaultCharacters`: n9 の「エルン」→「リュカ」、カスタム名「リュウ」は保持、「リュカ」はそのまま、n13 は改名なし。
- データ検査: n9 定義が 1.020 原本と完全一致、`CHAR_PROFILES.n9` が 1.020 原本のリュカ説明と一致、`CHAR_BG3.n9` にエルン文言なし、`["L","n9"` 0件・`["L","f37"` 24件、`DISCIPLINE_DIALOGUE`/`DISCIPLINE_STORY` は f37 へ移設・n9 キーなし、`DISC_MIN_STORY` に n9 話者なし、`CODE_GRANTS` は main と完全一致、`f37` 定義・`DOT_ART`・`CUTIN_ART`・`PRESET_ART.eln` 本体は main と完全一致。
- `<div>` 開閉バランス 423/423（`main` と不変）。`closeSettings` 無傷。
- `sw.js` の差分は 1・2 行目（`CACHE` / `BUILD_NO`）のみ（`/original_art/`・`commands.html`・`homepage.html` 除外、`/data/` ガード維持）。
- 新規アイコン2枚: 140x140 RGBA・上端/左上の角アルファ0・透明ピクセル 52.7% / 51.1%。
- `original_art/manifest.json` 189件・`gallery.html` CHARACTERS 189件（通常114）・n9/n13 への参照 0 件。

## 変更ファイル

- `index.html`
- `sw.js`
- `commands.html`
- `gallery.html`
- `original_art/manifest.json`
- `original_art/original_n9_dragoon.webp`（削除）
- `original_art/original_n13_karakuri.webp`（削除）
- `assets/e922ef44f2b4cf74.webp`（新規・エルン(f37)通常アイコン透過版）
- `assets/b090a795070b3926.webp`（新規・エルン(f37)覚醒アイコン透過版）
- `docs/RELEASE_NOTES.md`
- `docs/RELEASE_NOTE_1.047.614283.md`（新規）

## 1.046.582913（2026-12-31、Pickleが修正）

- ※この版は **公開済み** です（木村さんの承認を得て公開。2026-12-31 00:57 JST「ついでにさ、竜騎士のジャンプエフェクトさ、盤面から１秒くらい完全に消えて、本当にジャンプしてる風にしたいんだけど」→「ズドーン！」）。
- ベース: `main` の公開済み `1.045.318742`（コミット `be5729e2faf697600c56b51d4499e60680c3c09f`、2026-12-31「1.045.318742: Ch6〜32の各WAVE雑魚の約4割を初期 cd:1 に調整（S1前半並みのテンポ・cdMax不変・Pickleが修正）」）の上に積んだ版。先行コミットなし・競合なし。
- 版メタデータ: `GAME_VERSION = '1.046.582913'`、`BUILD_NO = 1046`、`_I18N_VERSION = '1.046.582913'`、`data/novel_jp.json?v=1.046.582913`、sw.js `CACHE = 'terra-tactics-ex-1.046.582913'`・`BUILD_NO = 1046`。

## 変更点（竜騎士などの跳躍ダイブ演出に1秒の滞空を追加・着地は「ズドーン！」）

- 対象: `index.html` の共通演出関数 **`leapDiveMove(unit, dest, accent, shockCellsOverride)`**（コメントに「1.046 (Pickleが修正)」明記）。ヴァルハルト天覇ダイブ（放浪者 `f11`）・敵の跳躍（`enemy.leap`）・`diveLeap` スキル（ペルシヴァル跳槍カムラン等の竜騎士系の跳躍ダイブ）がすべてこれ1本を通る。
- **変更前**: `leap-out`（上へシュッと消える・`outMs = 170 × fxScale`）→ 即 `land()`（座標更新＋`renderUnits()`＋拳 `blunt` 衝撃波＋盤面の揺れ）→ `leap-in`（上から降りて現れる・`inMs = 190 × fxScale`）。
- **変更後**:
  1. `leap-out`（`outMs = 170 × fxScale()`）を待つ。
  2. 飛び上がり完了で **`elOut.style.visibility = 'hidden'`** にし、盤面から **完全に消えた状態**にする（`elOut` が存在するときだけ安全に操作）。
  3. **`const hangMs = 1000 * fxScale(); await sleep(hangMs);`** — その場に居ない **滞空1秒**（高速モードは `fxScale=0.5` で500ms）。
  4. `land()` — 着地。`unit.x/y = dest` → `renderUnits()` が新しいDOM要素を描くので**着地で自然に再出現**（`visibility` は新要素の既定＝表示）→ 拳（`blunt`）の衝撃波＋盤面の揺れ（「ズドーン！」）。
  5. 新しい要素に `leap-in`（`inMs = 190 × fxScale()`）を付けて着地の降下をみせ、`inMs` 待って解決。
- **演出OFF（`state.cutinSpeedMode === 2`）**: 従来どおりアニメーション・滞空・待ちをすべて省き、即座に `land()` で着地位置へ移る（変更なし）。
- 見た目だけの変更。ダメージ・攻撃範囲・乱数の消費順序と回数は不変（`blunt` は `FX_ART` 画像経路で乱数不使用）。衝撃波FX（`trackBoardFx` 登録済み）の完了は従来どおり待たず、待ちを二重に積まない。
- `sw.js` は `CACHE`・`BUILD_NO` の2行のみ更新（`/original_art/`・`commands.html`・`homepage.html` 除外、`/data/` ガードは維持）。
- `data/str_jp.json`・`data/novel_jp.json` は変更なし（台詞・小説・UI文言に変更はないため i18n 辞書の更新なし。`?v=` の版表記のみ同期）。

## 検証（push 前）

- QuickJS 構文チェック: `index.html` インライン `<script>` 2本＋`sw.js` エラー0（環境に Node.js 不在のため **`node --check` は未実施・QuickJS で検証済み**）。
- QuickJS 実関数テスト（`index.html` から `leapDiveMove` の実ソースを切り出し、DOM・`sleep`・`renderUnits`・`playSkillEffect` を模擬して実行）:
  - 通常速度（`cutinSpeedMode=0`）: `leap-out` 付与（`animationDuration='170ms'`）→ 170ms 待ち → `visibility='hidden'` → **滞空 1000ms** → `land()`（座標 `dest` へ更新・`renderUnits()`・`playSkillEffect(shockCells,'blunt',… )`・`board-shake`）→ 新要素に `leap-in`（`animationDuration='190ms'`）→ 190ms 待ち、の順で動くこと（合計 1360ms）。
  - 高速（`cutinSpeedMode=1`・`fxScale=0.5`）: 85ms → 滞空 **500ms** → 95ms。
  - 超高速・演出OFF（`cutinSpeedMode=2`）: 待ちゼロ・`leap-out`/`leap-in` なしで即時 `land()`（`renderUnits()`・`playSkillEffect`・`board-shake` が同期実行）。
  - null 安全: `unit`/`dest` が null でも例外なく何もしない。
- `<div>` 開閉バランス 423/423（`main` と不変）。`closeSettings`（閉じるボタン）無傷。
- `index.html` の差分は `leapDiveMove`（関数本体＋契約コメント）と版表記4箇所＋`BUILD_NO` のみ。

## 変更ファイル（4ファイル）

- `index.html`
- `sw.js`
- `docs/RELEASE_NOTES.md`
- `docs/RELEASE_NOTE_1.046.582913.md`（新規）

## 1.045.318742（2026-12-31、Pickleが修正）

- ※この版は **公開済み** です（木村さんの承認を得て公開。2026-12-31 00:53 JST 選択肢「⚔️ Ch6〜32をS1前半並み（各WAVEの約4割を cd:1 に）」）。
- ベース: `main` の公開済み `1.044.393432`（コミット `bb9af7e412d26861b3d8e6e72f1427b1415d661a`、2026-12-31 00:42 JST「1.044 イグニス・ライデン・ケヤキ転生イラスト一式反映」）の上に積んだ版。先行3コミット（`6692fea6d1e0` 素材追加・`77d489a42e3f` 1.043 エルンf37剣士版アイコン/覚醒ドット・`bb9af7e412d2` 1.044 イグニス/ライデン/ケヤキ転生イラスト）は完全保持・競合なし。
- 版メタデータ: `GAME_VERSION = '1.045.318742'`、`BUILD_NO = 1045`、`_I18N_VERSION = '1.045.318742'`、`data/novel_jp.json?v=1.045.318742`、sw.js `CACHE = 'terra-tactics-ex-1.045.318742'`・`BUILD_NO = 1045`。
- （版番号の注）ブリーフ時点の想定は `1.043.xxxxxx` / BUILD 1043 だったが、作業開始時に main と live が先行して `1.043.234900`（BUILD 1043）・`1.044.393432`（BUILD 1044）まで進んでいた。更新比較は `serverBuildNoOf()` の `BUILD_NO` 単調増加で行うため後退を避け、次番の **1.045.318742 / BUILD 1045** とした（メインエージェント承認済み）。

## 変更点（Ch6〜32 の各WAVE雑魚の約4割を初期 cd:1 へ・S1前半並みのテンポ）

- 対象: `CHAPTERS[5..31]`（Ch6〜32・27章）の各 WAVE の `enemies`、全 **687体**。
- 各 WAVE ごとの **目標 cd:1 数 = `max(1, round(全敵数 * 0.4))`**（JS `Math.round` 相当）。既に cd:1 の敵（5体）は差し引き、変更可能な雑魚の上限まで。
- **変更**: 通常雑魚（`cd === 2`・`size 1`・非ボス・非イベント・非支援技）の **279体** を `cd: 2` → `cd: 1` に変更。**`cdMax` は1件も変更なし**（攻撃後の周期は従来どおり）。
- 選び方（決定的・全WAVE共通）: その WAVE で変更可能な雑魚を元の並び順に並べ、`k` 体を先頭から等間隔（`eligible[floor(i * m / k)]`）で選ぶ（S1前半の 0,2,4… の市松に近い選び方）。
- **除外（1体も触っていない）**:
  - ボス・大型: `isBoss: true`（6）・`size >= 2`（19）・`_captain: true`（領主/大将 15体：クリス／レイチェル／スパイク／アイリーン／ジェイブ／デロンズ／ルディ／封印門の守護者／メリオダス／森を喰う影の巨人／バン／ゴウセル／マーリン／エスカノール／崩れを守る古竜／ドラン（憑依）／ドラン（憑依の残影）／名なしの王 など）
  - 特殊イベント敵: `_nonKill`（21）・`_forcedDragon`・`_trialGuard`・`_ch6Twin`／`twinGroup`・`_ch6Messenger`・`_ch7Mio`・`_ch8Master`・`splitInto`（凍土の大スライム）
  - `cd === 3`（16体）・既に `cd === 1`（5体：Ch17/23 ミミック・Ch20 魔鷹・Ch21 杭打ち像・Ch22 魔狼）
  - 支援専用技の敵（`isSeason3SupportSkillUser()` と同一の3技：絶対守護・光の癒やし・調停＝ルディ／セシル／ミレーユ）
  - S1前半（Ch1〜5）・EXTRA・エンドレス・VS は一切触っていない（Ch1 は `WAVES` 定義のまま不変）
- `index.html`: `CHAPTERS` の直前にコメント「1.045 (Pickleが修正): …」を1行追加。`sw.js` は `CACHE`・`BUILD_NO` の2行のみ更新（`/original_art/`・`commands.html`・`homepage.html` 除外、`/data/` ガードは維持）。

## シーズン別 cd:1 集計（変更前 → 変更後）

| シーズン | 変更前 cd:1 | 変更後 cd:1 | 変更後比率 |
|---|---|---|---|
| S1前半（Ch1〜5） | 45/110（40.9%） | 45/110 | 40.9%（不変） |
| S1後半（Ch6〜8） | 0/77（0.0%） | 29/77 | 37.7% |
| S2（Ch9〜16） | 0/225（0.0%） | 90/225 | 40.0% |
| S3（Ch17〜24） | 5/213（2.3%） | 89/213 | 41.8% |
| S4（Ch25〜32） | 0/172（0.0%） | 76/172 | 44.2% |
| 合計（Ch6〜32） | 5/687（0.7%） | 284/687 | 41.3% |

章別:

| 章 | 変更前 cd:1 | 変更後 cd:1 | 変更後比率 |
|---|---|---|---|
| ch6 円卓の招集 | 0/29 | 12/29 | 41.4% |
| ch7 海の向こうの便り | 0/22 | 7/22 | 31.8% |
| ch8 剣を継ぐ者 | 0/26 | 10/26 | 38.5% |
| ch9 空席の銘 | 0/27 | 11/27 | 40.7% |
| ch10 扉を叩く音 | 0/30 | 12/30 | 40.0% |
| ch11 消える名前 | 0/30 | 12/30 | 40.0% |
| ch12 竜の言い分 | 0/25 | 10/25 | 40.0% |
| ch13 楔を打った人 | 0/28 | 11/28 | 39.3% |
| ch14 王の忘れ物 | 0/30 | 12/30 | 40.0% |
| ch15 扉の向こう | 0/30 | 12/30 | 40.0% |
| ch16 名前を呼ぶ | 0/25 | 10/25 | 40.0% |
| ch17 墓標に名を返す | 1/28 | 11/28 | 39.3% |
| ch18 焼き尽くさない炎 | 0/26 | 11/26 | 42.3% |
| ch19 凍てつく海峡の足跡 | 0/26 | 11/26 | 42.3% |
| ch20 雷鳴る空の玉座 | 1/24 | 11/24 | 45.8% |
| ch21 竜の断崖の盟約 | 1/29 | 13/29 | 44.8% |
| ch22 灰の回廊、罪の重さ | 1/27 | 11/27 | 40.7% |
| ch23 光の王城、最後の試練 | 1/28 | 10/28 | 35.7% |
| ch24 禁じられた門、七つの言葉 | 0/25 | 11/25 | 44.0% |
| ch25 折れた剣の酒場 | 0/21 | 10/21 | 47.6% |
| ch26 古代の森、二つの石碑 | 0/22 | 10/22 | 45.5% |
| ch27 竜墓の下、不死の泉 | 0/24 | 10/24 | 41.7% |
| ch28 記録の塔、色欲の記録 | 0/23 | 10/23 | 43.5% |
| ch29 禁書庫、暴食の知恵 | 0/21 | 10/21 | 47.6% |
| ch30 太陽の丘、傲慢の刻 | 0/22 | 10/22 | 45.5% |
| ch31 崩壊の記憶の回廊、名は預かる | 0/18 | 7/18 | 38.9% |
| ch32 先代の最後の願い | 0/21 | 9/21 | 42.9% |

- 章別は **31.8%（Ch7）〜47.6%（Ch25・Ch29）**。Ch7 は W4 が cd:3 のゴーレム/神官/祭司とボスのみ、W7 がボス＋死霊竜2体で、変更可能な雑魚が足りず 31.8% が上限。45%超（Ch20 45.8%・Ch25/Ch29 47.6%・Ch26/Ch30 45.5%）は、敵4体の WAVE で `round(4×0.4)=2` → 2/4 になる公式どおりの値（S1前半も同じ公式で 40.9%）。

## 検証（push 前）

- QuickJS 構文チェック: `index.html` インライン `<script>` 2本＋`sw.js` エラー0（環境に Node.js 不在のため **`node --check` は未実施・QuickJS で検証済み**）。
- `CHAPTERS` を QuickJS で評価して実データ比較: cd 以外の全フィールド（章・WAVE・敵）一致、`cdMax` 差分0、cd 変更は Ch6〜32 の `cd:2→1` 279体のみ、S1前半 Ch1〜5 は完全一致、除外カテゴリの変更0、既存 cd:1（5）・cd:3（16）不変。
- テキスト差分: `CHAPTERS` ブロックの差分は「2」→「1」の279文字のみ。それ以外の `index.html` 差分は版表記4箇所＋`BUILD_NO`＋コメント1行のみ。
- `<div>` 開閉バランス 423/423（`main` と不変）。`closeSettings`（閉じるボタン）無傷。

## 変更ファイル（4ファイル）

- `index.html`
- `sw.js`
- `docs/RELEASE_NOTES.md`
- `docs/RELEASE_NOTE_1.045.318742.md`（新規）

## 1.043.234900 (BUILD 1043): エルン（f37）剣士版アイコン・覚醒ドット差し替え
- エルン f37 は点呼の剣士（elnswordsman、無属性・剣、HP620/ATK118、cross_slash、不屈2回）のまま、アイコンを 9eb0ea7f84153f58.webp、覚醒ドットを a4e160dd1d5d44d9.webp、覚醒ドットアイコンを e32fbd9e676de04c.webp へ差し替え。

## 1.042.731846（2026-12-30、Pickleが修正）

- ※この版は **公開済み** です（木村さんの承認を得て公開。2026-12-30 23:16〜23:18「会話最後に。付いてるよね 他にも居るのかな？」→「そうしてくれる？」、および「魔導書からストーリー追加キャラ出ない仕様のはずが、エルン出てきた！」）。
- ベース: `main` の公開済み `1.041.529384`（コミット `d0a0d18af9cb968aa8dabaf8a6522af1ae47952e`）の上に積んだ版。先行コミットなし。
- 版メタデータ: `GAME_VERSION = '1.042.731846'`、`BUILD_NO = 1042`、`_I18N_VERSION = '1.042.731846'`、`data/novel_jp.json?v=1.042.731846`、sw.js `CACHE = 'terra-tactics-ex-1.042.731846'`・`BUILD_NO = 1042`。

## 変更点（会話文末「。」の一括除去＋エルンを魔導書プールから除外）

- **会話セリフの文末「。」を一括除去**（`data/str_jp.json`・477キー）:
  - `CHAPTERS`（全32章）の会話行（`L`／`LN`／`E`／`N`／`EV`）で使われる `s####` キーのうち、話者が `地の文` でなく、かつ値が「。」で終わるものだけを対象に、**文末の「。」1文字だけ**を外した。
  - 内訳: `L` 307・`LN` 87・`E` 74・`N` 4・`EV` 5（盤外の敵の声）＝ 計 **477件**。`地の文` 92件、`……`・`！`・`？`・文中の句点・説明文・UI文言・小説（`novel_jp.json`）は一切触っていない。
  - 共有キーの照合: 対象477キーは `CHAPTERS` 内で各キー1回のみの使用（`地の文` との共有 0件）。`index.html` の `CHAPTERS` 外（`DISCIPLINE_DIALOGUE`／`DISCIPLINE_STORY`／幕間／コード内イベント台詞／UI文言）に対象キーの参照は0件（旧監査コメント内の `s6337` の言及1件のみで、実コードの参照ではない）。共有キーによるスキップは 0件。
  - `data/str_jp.json` のキー数は **10,121キー不変**（`s` 9,914＋`h` 207）、非文字列0件、JSONパースOK。
- **エルン（`n9`）を魔導書プールから除外**（`index.html` の `getSummonPool()`）:
  - 除外条件に `&& c.id !== 'n9'` を追加した。`n9` は 1.021 でエルンとして復活した際に除外リストへ入り漏れており、魔導書（ストーリー召喚）から出てしまっていた。除外後のプールは 57体（`getEnemyCodex` のコメント「召喚プール全57体」と一致）。
  - あわせて `CHAPTER_JOIN_IDS`（`f11`・`f26`〜`f37`）と `storyJoin`（`f30`・`f31`）の除外漏れがないことを確認（すべて既存の除外済み。追加漏れは `n9` のみ）。
- コードコメントに「1.042 (Pickleが修正)」を明記。
- `sw.js` は `CACHE`・`BUILD_NO` の2行のみ更新（`/original_art/`・`commands.html`・`homepage.html` 除外、`/data/` ガードはすべて維持）。

## 検証（push 前）

- QuickJS 構文チェック: `index.html` インライン `<script>` 2本＋`sw.js` エラー0（環境に Node.js 不在のため `node --check` は未実施・QuickJS で検証済み）。
- `data/str_jp.json`: JSONパースOK、10,121キー不変、非文字列0件、対象会話行（非 `地の文`）で文末「。」の残り0件、`地の文`・非対象キーの値は不変（差分は対象477キーの末尾1文字のみ）。
- QuickJS 実関数 `getSummonPool()`（実 `DEFAULT_PARTY` を使用）: `n9`（エルン）が **0件**、プールは 57体。
- `<div>` 開閉バランス 423/423（`main` と不変）。`closeSettings`（閉じるボタン）無傷。
- 差分: `index.html` は版表記4箇所＋`BUILD_NO`＋`getSummonPool()` の除外条件とコメントのみ。`sw.js` は1・2行目のみ。`data/str_jp.json` は対象477キーの末尾「。」除去のみ。

## 変更ファイル（5ファイル）

- `index.html`
- `sw.js`
- `data/str_jp.json`
- `docs/RELEASE_NOTES.md`
- `docs/RELEASE_NOTE_1.042.731846.md`（新規）

## 1.041.529384（2026-12-30、Pickleが修正）

- ※この版は **公開済み** です（木村さんの承認を得て公開。2026-12-30 23:12〜23:13 の依頼「隠し属性として、詳細に書かなくていいけど…原作リスペクトだよね」→仕様確認「はい！」）。
- ベース: `main` の公開済み `1.040.618429`（コミット `047e9152abd01fbbb184f097aa69b958caac2d71`）の上に積んだ版。先行コミットなし。
- 版メタデータ: `GAME_VERSION = '1.041.529384'`、`BUILD_NO = 1041`、`_I18N_VERSION = '1.041.529384'`、`data/novel_jp.json?v=1.041.529384`、sw.js `CACHE = 'terra-tactics-ex-1.041.529384'`・`BUILD_NO = 1041`。

## 変更点（隠し相互作用を1件追加）

- 隠し原作リスペクト仕様として、特定の味方と特定の敵の隣接4マス（上下左右）配置で、既存の味方魅了状態（`charmedStopT = 1`・ドラッグ不可）になる隠し相互作用を1件追加した。
  - **完全隠し仕様**: 詳細画面・キャラ図鑑・スキル説明・i18n（`data/str_jp.json`）には一切書いていない。ネタバレ防止のため、本ノートおよび `docs/RELEASE_NOTES.md` でも対象名・発動条件の詳細は記載しない。
  - 実装は `finishPlayerMove`（ドラッグ配置確定直後）からの最小フック1箇所と、ヘルパー関数 `checkFrierenMimicTrap(ally)` の追加のみ。既存の魅了システム（震え演出・ドラッグ不可メッセージ・ターン経過／浄化での解除）をそのまま使う。
  - 発動時は対象味方の頭上に控えめなフローティングテキストを1回だけ出す（同じターンに多重発火しない）。乱数は消費しない。
  - 既存の `charmedStopT` ライフサイクル確認: 配置確定時に `charmedStopT = 1` を立て、次回の自軍ターン開始（`setPlayerReady` → `consumeAllyActionLimits`）で 1→0 に消費され `_vsStopped = 'charm'` が付いてそのターンはドラッグ不可。その次の自軍ターン開始で印がリセットされ自然解除される（1ターン分の行動不能として正しく効く。配置直後に減衰して消えることはない）。
  - 他のキャラ・他の敵・セーブ構造には影響しない（新規フィールド・セーブ項目なし）。
- コードコメントに「1.041 (Pickleが修正)」を明記。
- `sw.js` は `CACHE`・`BUILD_NO` の2行のみ更新（`/original_art/`・`commands.html`・`homepage.html` 除外、`/data/` ガードはすべて維持）。

## 検証（push 前）

- QuickJS 構文チェック: `index.html` インライン `<script>` 2本＋`sw.js` エラー0（環境に Node.js 不在のため `node --check` は未実施・QuickJS で検証済み）。
- QuickJS 実ロジックテスト（実関数 `checkFrierenMimicTrap`・`consumeAllyActionLimits`・`vsDragBlocked` を抽出して実行）:
  - ① 対象味方を対象敵の上下左右（距離1・4方向すべて）に配置 → `charmedStopT = 1` が立ち、頭上フローティングテキストが1回だけ出る。次の自軍ターン開始の消費で `_vsStopped = 'charm'`・ドラッグ不可（1ターン分の行動不能）。
  - ② 斜め（距離2）では不発。対象外の味方では発動しない。
  - ③ 対象敵が撃破済み（`hp <= 0`）では不発。
  - ④ 次の自軍ターン開始で消費→そのまた次の自軍ターン開始で自然解除（ドラッグ可能に戻る）。
  - ⑤ 既に魅了中（`charmedStopT > 0`／`_vsStopped = 'charm'`）のときは多重発火しない。
  - ⑥ サイズ2以上の対象敵でも実占有セル基準で隣接判定できる。
- `<div>` 開閉バランス 423/423（`main` と不変）。`closeSettings`（閉じるボタン）無傷。
- 差分: `index.html` は `main` と版表記（コメント・`_I18N_VERSION`・`GAME_VERSION`・`BUILD_NO`・`novel_jp.json` URL）＋ `checkFrierenMimicTrap` 追加＋ `finishPlayerMove` のフック1箇所のみ。`sw.js` は1・2行目のみ。

## 変更ファイル（4ファイル）

- `index.html`
- `sw.js`
- `docs/RELEASE_NOTES.md`
- `docs/RELEASE_NOTE_1.041.529384.md`（新規）

## 1.040.618429（2026-12-30、Pickleが修正）

- ※この版は公開済みです（木村さんの承認を得て公開。2026-12-30 23:09「`1.040` でこの3つもまとめて除外しておきましょうか？」→「はい」）。
- ベース: `main` の公開済み `1.039.583924`（`ec86d41a11378043f10e3629ef1ed473ec048a44`）の上に積んだ版。先行コミットなし。
- 版メタデータ: `GAME_VERSION = '1.040.618429'`、`BUILD_NO = 1040`、`_I18N_VERSION = '1.040.618429'`、`data/novel_jp.json?v=1.040.618429`、sw.js `CACHE = 'terra-tactics-ex-1.040.618429'`・`BUILD_NO = 1040`。

## 変更点（敵図鑑から味方キャラ3体を除外）

- `getEnemyCodex()` の除外セット `_allyArtExclude` に `'gambler'`（p16 リオ）・`'sinlust'`（x5 ゴーシュ／ゴウセル（記憶））・`'singlut'`（x6 エルマ／マーリン（記憶））を追加した。
  - 背景: `_allyArtExclude` は `getSummonPool()` のキャラを足して味方を除外していたが、`p16` は `getSummonPool()` 側で直接除外、`x5`・`x6` は `LEGEND_IDS` のため `getSummonPool()` から外れており、この3体だけ敵図鑑に表示され得た（Ch22 W4/W5 のリオ、Ch28 W5 のゴウセル（記憶）、Ch29 W5 のマーリン（記憶））。木村さんの実機では Ch22 到達済みのリオのみ見えていた。
- コードコメントに「1.040 (Pickleが修正)」を明記。
- `sw.js` は `CACHE`・`BUILD_NO` の2行のみ更新（`/original_art/`・`commands.html`・`homepage.html` 除外、`/data/` ガードはすべて維持）。

## 検証（push 前）

- QuickJS 構文チェック: `index.html` インライン `<script>` 2本＋`sw.js` エラー0（環境に Node.js 不在のため `node --check` は未実施・QuickJS で検証済み）。
- QuickJS 実関数テスト `getEnemyCodex()`（実データ：`DEFAULT_PARTY`・`WAVES`・`CHAPTERS`・`ENDLESS_*`・`getSummonPool()`）: `gambler` / `sinlust` / `singlut` いずれも **0件**。修正前 `main` は 102件（3件含む）→ 修正後 99件（3件減）。
- `DEFAULT_PARTY`（127人・presetArt 126種）の全 presetArt のうち敵図鑑に残るもの **0件**。敵図鑑キーが `DEFAULT_PARTY` の id と同名のものも 0件。
- `<div>` 開閉バランス 423/423（`main` と不変）。`closeSettings`（閉じるボタン）無傷。
- `ENDLESS_BOSSES`（9体）・`EXTRA_ENDLESS_ENEMIES`（16体）・`ENDLESS_BOSS_GROUPS`（5体）・`ENDLESS_BOSS_VARIANTS`（12キー）に味方 presetArt の混入なし。ただしこれら4つの取り込みループには `_allyArtExclude` 判定が無い（現時点で該当データがないため漏れなし。範囲拡大はせず報告のみ）。
- 差分: `index.html` は `main` と6箇所（版表記のコメント・`_I18N_VERSION`・`GAME_VERSION`・`BUILD_NO`・`novel_jp.json` URL・`_allyArtExclude`＋コメント1行追加）。`sw.js` は1・2行目のみ。

## 変更ファイル（4ファイル）

- `index.html`
- `sw.js`
- `docs/RELEASE_NOTES.md`
- `docs/RELEASE_NOTE_1.040.618429.md`（新規）

## 1.039.583924（2026-12-30、Pickleが修正）

- ※この版は公開済みです（木村さんの承認を得て公開しました。2026-12-30 22:28「1.038更新したので、君は1.039になるので確認してお願いね」）。
- ベース: `main` の公開済み `1.038.222040`（`8de4d12f8762009e00d000321fffc1ddc8146458`）の上に積んだ版（先行の gallery.html Space版・sw.js `/original_art/` 除外・1.038 ノートは保持）。版メタデータ: `GAME_VERSION = '1.039.583924'`、`BUILD_NO = 1039`、`_I18N_VERSION = '1.039.583924'`、sw.js `CACHE = 'terra-tactics-ex-1.039.583924'`。
- 正本資料: `docs/NOVEL_ILLUSTRATION_ORIGINAL_ART_SORTING.md`（仕分け表119点）・`docs/ORIGINAL_ART_LEDGER.md`（原画台帳191点）・`original_art/`（191点・改名なし）。

## 変更点（小説リーダーの挿し絵を原画へ差し替え）

### 1. 前提と差し替え結果（現行実スロットベース）

- 仕分け表119点は `final_package` §10 の配置案基準のファイル名（`novel_images/ch18_flame_bearer.webp` 等）で、現行 `data/novel_jp.json`（img 155＝file 99・bg 56）の実スロットとは同名31点のみ一致。実スロットへ読み替えて適用した。
- 現行 file 99点の内訳＝背景・場面 12／敵・ボス（`en_*`）19／通常キャラ立ち絵 68（原画あり67＋エルン1）。**通常キャラ立ち絵はすべて原画へ（67点）**、エルン1・敵版19・背景/場面12は現行維持。幕間の並置6点は新設。

| 区分 | img ブロック | 備考 |
|---|---:|---|
| 原画へ差し替え（通常キャラ立ち絵） | 67 | `NOVEL_ART` 64キーの値を `original_art/original_*.webp` へ |
| 幕間の複数並置（新設） | 6 | `NOVEL_ART` 6キー追加（配列）・原画11枚・キャプション付き |
| エルン（`ch11_ern.webp`）現行維持 | 1 | 191点に原画なし（通常形態で代用しない） |
| 敵・ボス（`en_*`）現行維持 | 19 | 双子騎士・鉄狼のドラン・写し手・バハムート等 |
| 背景（`bg`）現行維持 | 56 | — |
| 背景・場面ファイル（file）現行維持 | 12 | world_wedge / 章イントロ / 挿し絵png 等 |
| **合計** | **161** | 1.037 は 155（file 99→105、bg 56）。うち原画表示 73 |

- `NOVEL_ART` 95→101キー（値変更64・配列追加6）。`data/novel_jp.json` は並置6ブロックの追加のみ（既存ブロックの `file` キー不変更）。

### 2. 仕分け表119点の照合結果

- **A 差し替え可 15点 → 14点差し替え・1点該当なし維持**: ch1_kaito→`original_s1_rookie_warrior`／ch1_valhalt→`original_f11_valhart`／ch2_galban→`original_f26_galban`／ch3_nagi→`original_f27_nagi`／ch4_celes→`original_f28_celes`／ch5_raven→`original_f29_raven`／ch6_lancelot→`original_f30_lancelot`／ch6_gawain→`original_f31_gawain`／ch7_mio→`original_f32_mio`／ch7_morgana（＋ch6_morgana）→`original_n4_blackmage`／Ch9 セドリック（実キー `s2_hilda.webp`）→`original_f33_cedric`／Ch10 テッサ（実キー `s2_tessa.webp`、Ch10・Ch20の2ブロック）→`original_f34_tessa`／Ch11 ヒルダ（実キー `ch11_hilda.webp`＋Ch12 `s2_f35.webp`）→`original_f35_hilda`／Ch15 名なしの射手（実キー `s2_archer.webp`、キャプション「名なしの射手」）→`original_f36_namelessarcher`。**No.56 Ch16 `ch16_archer_turns.webp` は現行 Ch16 に該当スロットが無く該当なし・維持**。
- **B 複数並置 6点 → 全6点新設**（各章「幕間「…」」見出し直後に `img` 追加。camp 背景なし・白背景カード2列）:
  - 閑話6（Ch6末）「盾と太陽」`interlude6_shield_sun.webp` = `original_p1_knight` ＋ `original_f31_gawain`（バルガスとガウェイン）
  - 閑話2（Ch7末）「守る矢と跳ぶ槍」`interlude2_arrow_spear.webp` = `original_n2_lancer` ＋ `original_f32_mio`（ペルシヴァルとミオ）
  - 閑話1（Ch8末）「盾の手入れ」`interlude1_shield_care.webp` = `original_p1_knight`（バルガス）
  - 閑話3（Ch8末）「名乗り方」`interlude3_twin_names.webp` = `original_f30_lancelot` ＋ `original_f31_gawain`（ランスロットとガウェイン）
  - 閑話4（Ch11末）「点呼の続き」`interlude4_rollcall.webp` = `original_f35_hilda` ＋ `original_f34_tessa`（ヒルダとテッサ）
  - 閑話5（Ch13末）「預ける名」`interlude5_entrusted_name.webp` = `original_n4_blackmage` ＋ `original_f33_cedric`（モルガナとセドリック）
- **C 要本文照合 8点 → 特定7点差し替え・維持1点**（段落番号は `novel_jp.json` の blocks index）:
  - No.26 Ch8 伝令長 → 本文は「使者の主」（[8:97-100]）。正体は作中でも未開示（[8:130]）で191点に該当原画なし → **現行維持**（`ch8_messengermaster.png`）。
  - No.63 Ch18 炎の担い手 → レイチェル（[18:5] 魔法ギルドの炎術士・[18:7] 試練の主・[18:93-121] 七領主）→ `original_k6_rachel`。
  - No.69 Ch20 雷の担い手 → アイリーン（[20:24-25] 玉座のそばのアイリーン）→ `original_k7_eileene`。
  - No.79 Ch23 鉄壁の騎士 → ルディ（[23:17-18] 名乗り＋挿し絵、五「鉄壁の騎士」[23:157-159]）→ `original_k1_rudy`（開示は同章の名乗り位置）。
  - No.88 Ch25 酒場の登場者 → メリオダス（[25:35-36]「今は、この酒場の店主だ」）→ `original_x1_sinwrath`。
  - No.98 Ch28 記録と向き合う登場者 → ゴウセル（[28:34-36] 塔の主）→ `original_x5_sinlust`。
  - No.101 Ch29 マーリンの対面 → マーリン（[29:73-77]）＋モルガナ（[29:40]）→ `s4_merlin.webp` を `original_x6_singlut` へ（モルガナは ch6/ch7_morgana を `original_n4_blackmage` へ差し替え済み。Ch29 にモルガナの挿し絵スロットはなし）。
  - No.108 Ch31 名は預かる場面 → 本文は「名は、預かる」を語る憑依されたドラン（[31:167],[31:178]・[31:163]）＋救援のジークフリート（[31:149]）・ルアナ（[31:154-155]）。**憑依ドランは敵版（`en_doran` 系）で原画なし・通常形態（k18）で代用しないため現行維持**。ルアナ `ch31_luana.webp` → `original_n21_pharmacist`。ジークフリートは Ch31 に挿し絵スロットなし。
- **D 原画なし 90点 → 現行維持**（背景・場面・敵版。敵版を通常形態の原画で代用していない）。

### 3. 描画（白背景・並置・ネタバレ防止）

- `index.html` に `novelArtFigureHtml(b)` を追加（契約コメント付き）し、`openNovelSection` の `img` 描画を置換。`NOVEL_ART[b.file]` が配列なら `.novel-orig-grid`（2列）で横並び、`original_art/` の1枚は `.novel-orig-frame`（白背景カード）、`bg`・`assets/` は従来クラス維持。
- CSS 追加（小説画面前の専用 `<style>`）: `.novel-orig-frame { display:flex; justify-content:center; align-items:center; }`／`.novel-orig-frame img { display:block; width:auto; max-width:100%; height:auto; max-height:420px; object-fit:contain; background:#fff; padding:8px; border-radius:14px; border:1px solid rgba(255,255,255,0.9); box-shadow:0 4px 18px rgba(0,0,0,0.55); box-sizing:border-box; }`／`.novel-orig-grid { display:grid; gap:10px; grid-template-columns:repeat(2,minmax(0,1fr)); align-items:start; justify-items:center; }`／並置内 img max-height 340px／`@media (max-width:420px)` で gap 6px・img max-height 360px・padding 5px・radius 10px（並置内 260px）。
- ネタバレ防止: 使用原画は**通常原画のみ**（`_evo`/`_swim`/`_skin`/`_aw` 参照0・`DOT_ART` 混入0）。小説リーダーは既存 `novelGateOpen`（`chapterCleared(section.gate)`）で章クリア前は章ごと閲覧不可。名なしの射手は Ch15 でもキャプション「名なしの射手」のまま、モルガナ正式名なし、**キャプション文言は不変更**。原画ファイル名は URL のみで画面表示しない。

### 4. `sw.js`

- 最新 `main`（1.038.222040）の `sw.js` をベースに `CACHE = 'terra-tactics-ex-1.039.583924'`・`BUILD_NO = 1039` の2行のみ更新。`main` 版の `if (url.pathname.includes('/original_art/')) return;`（原画191点・約128MB を SW キャッシュへ溜めない）は維持し二重にしていない。`commands.html` 除外・`/data/` ガード維持。

### 5. 変更ファイル一覧（サイズ・sha256）

| ファイル | 変更前（main 8de4d12f） | 変更後（1.039） | 内容 |
|---|---:|---:|---|
| `index.html` | 3,097,567 B | 3,102,068 B（sha256 `e00da62b…05ed`） | 版表記4箇所＋BUILD_NO／NOVEL_ART／`novelArtFigureHtml`／CSS |
| `sw.js` | 3,644 B | 3,644 B（sha256 `a4bcb46a…9be4`） | CACHE・BUILD_NO の2行のみ |
| `data/novel_jp.json` | 942,372 B | 942,874 B（sha256 `c0efa9e9…6421`） | 幕間6 img 追加のみ |
| `docs/RELEASE_NOTES.md` | 311,273 B | 本文に自己ハッシュは含めない | 1.039節を `## 1.038.222040` の直前に追記＋先頭に1.039行（1.038以前は不変更） |
| `docs/RELEASE_NOTE_1.039.583924.md` | — | 新規 | 本版の詳細ノート |

- 不変更: `data/str_jp.json`・`original_art/`・`gallery.html`・`homepage.html`・`commands.html`・`assets/`。

### 6. 検証（ローカル）

- **QuickJS 構文チェック**: `index.html` インライン `<script>` 2本＋`sw.js` **エラー0**（**`node --check` は未実施**＝Node.js 不在）。
- `novel_jp.json` パースOK・33セクション・img **161**（file 105・bg 56）・全 img `file` キーが `NOVEL_ART` に存在（欠落0）・`original_art/` 参照 **75箇所**（ユニーク59点）すべて staging に実在（欠落0）・`DOT_ART` 混入 **0**・`_evo`等 0・`NOVEL_ART` 101キー。
- `<div>` 開閉 **423/423**（main の 420 から +3）。QuickJS 実関数テストで `novelArtFigureHtml` の単独原画／2枚並置／1枚並置／bg／assets の出力と div・figure 開閉一致を確認。`sw.js` は main と1・2行目のみ差分。

### 7. 要確認・申し送り

- 仕分け表119点は §10 配置案基準のため現行実スロットへ読み替えて適用（同名31点のみ一致）。集計は 119点仕分け表ベースと実スロットベースの両方を記載。
- A 15点目の `ch16_archer_turns` は現行 Ch16 にスロットが無く未実施。Ch31 は憑依ドランが敵版・原画なしのため現行維持（ルアナのみ原画化、ジークフリートはスロットなし）。エルン（`ch11_ern.webp`）は191点に原画なしで現行維持。

## 1.038.222040（2026-12-30）

- gallery.html を作り直し版（Space版デザイン）へ差し替え（全191点表示）。
- sw.js で `/original_art/` をキャッシュ除外（常にネットワーク取得）。
- 版メタデータ: `GAME_VERSION = '1.038.222040'`、`BUILD_NO = 1038`、`_I18N_VERSION = '1.038.222040'`、sw.js `CACHE = 'terra-tactics-ex-1.038.222040'`。

## 1.037.419283（2026-12-30、Pickleが修正）

- ※この版は公開済みです（木村さんの承認を得て公開しました。2026-12-30 21:55「原画展の原画191点を公開してください」＋4分割zip part1〜4 受領）。
- ベース: `main` の最新コミット `5c0847b38bb2d1b09cca81b955a65ecad05c2984` の上に積んだ追加版。1.035（進化バルガス）・1.036（エルン入手追加・原画展 `gallery.html`）に加え、作業中に先行した `0bfe69cb`（docs: 原画整理・原画台帳を追加）・`5c0847b3`（Rename LEDGER.md to ORIGINAL_ART_LEDGER.md）の `docs/NOVEL_ILLUSTRATION_ORIGINAL_ART_SORTING.md`・`docs/ORIGINAL_ART_LEDGER.md` も消さずにそのまま保持している。
- 版メタデータ: `GAME_VERSION = '1.037.419283'`、`BUILD_NO = 1037`、`_I18N_VERSION = '1.037.419283'`。

## 変更点（原画191点 `original_art/` 公開＋`manifest.json` 生成＋原画展ギャラリー全191点対応）

`/workspace/original_art_staging/original_art/` に展開済みだった原画 **191点（合計 133,818,150 B＝約127.62 MiB）** を、**ファイル名を一切変えず** リポジトリ直下の `original_art/` へ追加し、`original_art/manifest.json` を自動生成して公開した。`gallery.html` は最新 `main` 版（1.036 で追加）をそのまま使う。

### 1. `original_art/` 新規191点

- 全ファイル `original_<id>_<name>.webp` 形式の WebP（`RIFF....WEBP` ヘッダ確認済み・0バイトなし・重複0）。
- 合計 **133,818,150 B（約127.62 MiB）**、最小 448,600 B（`original_esper_thunder_konosuba_skin.webp`）、最大 1,219,802 B（`original_n3_darkknight.webp`）。GitHub の1ファイル100MB上限に該当するファイルは0件。
- 内訳:

| 系統 | 件数 | 例 |
|---|---:|---|
| `original_f*`（仲間 f1〜f36・水着／コスプレ差分含む） | 52 | `original_f11_valhart.webp` |
| `original_p*`（p1 バルガスほか） | 41 | `original_p1_knight.webp` |
| `original_k*`（k1〜k25） | 26 | `original_k12_frieren.webp` |
| `original_n*`（n1〜n32） | 55 | `original_n3_darkknight.webp` |
| `original_s*`（s1〜s4） | 8 | `original_s1_rookie_warrior.webp` |
| `original_x*`（x1〜x8） | 8 | `original_x1_sinwrath.webp` |
| `original_esper_*` | 1 | `original_esper_thunder_konosuba_skin.webp` |
| **合計** | **191** | |

- 191点の `名前\0sha256` 連結による一覧ハッシュ（sha256）: `ecd170ac53c3a2a6ab8372f25b9ed8faa171f747f8d15ba5e845e4a09496596b`

### 2. `original_art/manifest.json`（新規・6,379 B）

- `original_art/` のファイル名のみを ASCII 昇順に並べた **191件の JSON 配列**。sha256 `389bc3110036b290ea2c5498b3eaa1e482ba2e0337bc3a0bb0ac0e416df65859`。
- 先頭: `"original_esper_thunder_konosuba_skin.webp"`（`e` は `f` より前）／末尾: `"original_x8_elizabeth.webp"`。
- `gallery.html`（`main` の最新版・1,722 B）は `fetch("original_art/manifest.json")` でこの配列を読み、`add("original_art/" + n, n)` で全点 `<figure>`／`<img>` を描画する構造。manifest 取得成功時は `original_art/` 全191点を表示し、取得失敗時のみエルン9点（`assets/`）にフォールバックする。

### 3. `gallery.html`・`homepage.html` は `main` 版を維持

- staging に同梱されていた `gallery.html`（24,124 B・`original_art/` 直接参照型の別版）と `homepage.html`（31,068 B・独自版）は、現在の `main` 版（`gallery.html` 1,722 B・`homepage.html` 30,885 B）より古い独自版のため採用せず、**`main` 側をそのまま維持**した（1.036 の原画展導線・ホームページの「🎨 原画展（Original Art Gallery）」リンクを壊さない）。

### 4. バージョン追随（`index.html`・`sw.js`）

- `index.html`: `GAME_VERSION`・`_I18N_VERSION`・`BUILD_NO` を `1.037.419283` / `1037` へ更新。あわせて版に同期する `?v=` 表記2箇所（`_I18N_VERSION` 直上のコメント、`data/novel_jp.json?v=1.037.419283`）も更新（1.035・1.036 と同じ慣行）。**それ以外のコード・台詞・データは一切変更なし**（1.036 との差分はバージョン表記の5行のみ）。
- `sw.js`: `CACHE = 'terra-tactics-ex-1.037.419283'` と `BUILD_NO = 1037` の **2行のみ** 更新。`commands.html` 除外行・`/data/` ガード（`Response.error()` 4箇所）は維持。`original_art/` 用の新しいキャッシュ処理は追加していない。
- `data/str_jp.json`・`data/novel_jp.json`・`assets/`・`commands.html` は 1.036 とバイト一致（不変更）。先行コミットで追加された `docs/ORIGINAL_ART_LEDGER.md`・`docs/NOVEL_ILLUSTRATION_ORIGINAL_ART_SORTING.md` もそのまま保持（不変更）。

### 5. 更新ファイル一覧（サイズ・sha256）

| ファイル | サイズ | sha256 | 変更 |
|---|---:|---|---|
| `original_art/*.webp`（191点） | 133,818,150 B | 一覧ハッシュ `ecd170ac…596b` | 新規 |
| `original_art/manifest.json` | 6,379 B | `389bc3110036b290ea2c5498b3eaa1e482ba2e0337bc3a0bb0ac0e416df65859` | 新規 |
| `index.html` | 3,097,567 B | `3d7c03eafa3169b42a5a379c399e920884a76b62c9c82680ee3529fcd5c9609c` | 版表記5行 |
| `sw.js` | 3,591 B | `c641ca428368229139f8f3d2e237b6a1689040879f0c7ee8891ddd89c0fec8aa` | `CACHE`・`BUILD_NO` 2行 |
| `docs/RELEASE_NOTES.md` | 304,075 B → 約310 KB（+約6.2 KB） | （本文に自己ハッシュは含めない） | 1.037節を先頭（1.034節の直前）に追記 |
| `docs/RELEASE_NOTE_1.037.419283.md` | 新規 | 本ファイル | 新規 |

### 6. 検証

- staging 191点: 全件 WebP ヘッダ OK・0バイト0・ファイル名 `original_[a-z0-9_]+\.webp` のみ・重複0・改名なし。
- QuickJS 構文チェック: `index.html` インライン `<script>` 2本＋`sw.js` **エラー0**（環境に Node.js がないため `node --check` は未実施）。
- `<div>` 開閉 **420/420**（1.036 と同一）。`sw.js` 差分は2行のみ、`commands.html` 除外・`/data/` ガード維持。
- ライブ確認（GitHub Pages）:
  - `https://kazucho.github.io/terra-tactics-ex/original_art/manifest.json` → **HTTP 200**・JSON 配列 **191件**。
  - `https://kazucho.github.io/terra-tactics-ex/original_art/<name>` → **全191点 HTTP 200（200 OK 191 / NG 0）**。
  - `gallery.html`・`index.html`・`sw.js`・`docs/RELEASE_NOTES.md`・`docs/RELEASE_NOTE_1.037.419283.md` → HTTP 200 かつアップロード内容と sha256 一致。
  - `gallery.html` をブラウザで開き、`manifest.json` 191件から **191 `<figure>`／`<img>`** が描画されることを確認。

## 1.034.571829（2026-12-30、Pickleが修正）

- ※この版は公開済みです（木村さんの承認を得て公開しました。承認済み範囲 `#16040`・`#16050` の一括制作）。
- ベース: `terra-tactics-ex/v1033/`（`1.033.394812`）を複製した `terra-tactics-ex/v1034/`。`GAME_VERSION = '1.034.571829'`、`BUILD_NO = 1034`、`_I18N_VERSION = '1.034.571829'`。
- 正本資料: `docs/expansion/EXPANSION_INSTRUCTIONS.md`・`BACKGROUND_DISCIPLINE_ANALYSIS.md`・`INTERLUDE_IDEAS.md`・`PROTOTYPE_DISCIPLINE_VARGAS_3EP.md`、`docs/CHARACTERS.md`（v3.1）。

## 変更点（拡張一式: 閑話20本追加・修練ミニストーリー25人×3話・背景3点・f33〜f36図鑑補完）

木村さん承認済み（`#16040`・`#16050`）の `docs/expansion/` 全範囲を一括実装（拡張一式の新規画像は0点、既存キャンプ背景 `assets/b0192b7307c3389b.webp` と通常立ち絵 `PRESET_ART[presetArt].full` のみ使用。覚醒・進化・ドット絵は不使用）。あわせて、アニキ指示 `#16165`（「エルンのアイコンPushしてる ゲームで使ってよ」）で追加された **エルン（`n9`）新立ち絵・アイコン（コミット `049d6bf5` 由来、緑背景透過 WebP 化）＋本編セリフ顔出し対応** を §11 に追記（**新規アセットは合計2点**）。`data/str_jp.json`・`data/novel_jp.json` は**不変更**（新規台詞は日本語直書き＋`loreText(v)` が既存キーだけ `tk()` で解決）。

### 1. 閑話コーナー（既存6本＋新規20本＝26本、未解放は非表示）

- **ユーザー決定の反映（`#16040`）**: 「未解放？？？は要らなくない？増えればいいだけじゃん」→ **未解放の閑話は一覧に一切出さない**（🔒行・「？？？」・解放章のヒントも表示しない）。章クリアでポンと一覧に増え、未読は `NEW`、読了で既読保存（`state.interludeSeen[id]`）、何度でも再読可能。
- **EXTRA に「閑話コーナー」ボタンを新設**（`renderExtraCats` に `extra-interlude-btn`）。章選択側の既存「閑話」ボタン（`openInterludeList`）と**同じ共通判定 `interludeUnlocked(it)`（`chapterCleared(it.unlock)` のみ）・同じ `INTERLUDES`・同じ既読フラグ**を共有（二重管理なし）。章選択の誤字「暇話」→「閑話」修正。
- **表示**: 既存 `interlude-screen`（キャンプ背景）＋ `renderInterludeStep` に通常立ち絵（`PRESET_ART[presetArt].full`）を追加。`tt_dexdot` ON でも通常絵のまま（`DOT_ART` 参照0件）。
- **新規20本の解放章（INTERLUDE_IDEAS のトリガー通り）**:
  - Ch4: `interlude_celes` 暁の手紙（セレス×スズ）
  - Ch6: `interlude_kaito` 王の席の隣（カイト×レン）／`interlude_suzu_miria` 誓いの席を分け合う（スズ×ミリア）／`interlude_galban` 師匠の借り（ガルバン×ヴァルハルト）／`interlude_gawain_celes` 太陽と暁（ガウェイン×セレス）
  - Ch7: `interlude_nagi` 竜墓の祈り、射手の矢（ナギ×ミオ）
  - Ch9: `interlude_raven` 祠と記録庫（レイヴン×セドリック）
  - Ch10: `interlude_miria` 祈りと名簿（ミリア×テッサ）／`interlude_cedric_tessa` 写しの余白（セドリック×テッサ）
  - Ch11: `interlude_ren` 外した矢の夜（レン×ヒルダ）／`interlude_hilda` 削った狼紋（ヒルダ×カイト）
  - Ch14: `interlude_valhart` 預かりものの槍（ヴァルハルト×ランスロット）
  - Ch15: `interlude_tessa_archer` 名簿の白い行（テッサ×名なしの射手。`sub` も「名なしの射手」でアルノ表記なし）
  - Ch18: `interlude_ignis` 焦げた袖と拳（イグニス×スズ）
  - Ch19: `interlude_frost` 温かいお茶（フロスト×スズ）
  - Ch20: `interlude_raiden` 届けた命令、残せなかった名（ライデン×セドリック）
  - Ch23: `interlude_cecil` 傷を癒やす手（セシル×ミリア）／`interlude_arno` 帰り道の点呼（アルノ×ヒルダ）
  - Ch24: `interlude_sylphiette` 留まる風（シルフィエット×レン）／`interlude_petra` つちたろうの名前（ペトラ×セドリック）
- **行数**: 新規20本 合計 **442行**（上限480行以内・目安444行）。既存6本（i1〜i6、`str_jp` キー使用）は**不変更**（`loreText` で従来どおり表示）。

### 2. 修練ミニストーリー（25人×3話＝75話）

- **対象25人（`BACKGROUND_DISCIPLINE_ANALYSIS.md` §6 の表の25行をそのまま採用）**と解放章: s1 カイト6／s2 スズ6／s3 ミリア6／s4 レン6／p1 バルガス8／f11 ヴァルハルト14／f26 ガルバン6／f27 ナギ3／f28 セレス4／f29 レイヴン5／f30 ランスロット6／f31 ガウェイン6／f32 ミオ7／n2 ペルシヴァル7／n4 モルガナ13／f33 セドリック9／f34 テッサ10／f35 ヒルダ11／f36 名なしの射手（アルノ）23／p3 イグニス24／p9 フロスト24／p4 ライデン24／p5 セシル24／p10 シルフィエット24／p15 ペトラ24。
  - **24人/25人の扱い**: §0 は「主要24人×3話（72話）」、§6 の表は25行（名なしの射手 f36 を含む）。**25人全員（75話）で実装**（新規台詞 1,053行 ≤ 上限1,100行 に収まる）。24人に絞る場合は f36 を外すことになるが、Ch15 加入・表掲載・専用背景案があるため除外せず実装した。
- **バルガス3話は `PROTOTYPE_DISCIPLINE_VARGAS_3EP.md` の完成文を一言一句そのまま使用**（41行、機械照合で全41行一致・欠落0）。
- **進行**: 解放章クリア（`chapterCleared(unlock)`）で第1話が解放、第1話クリアで第2話、第2話クリアで第3話。進行は `state.discStoryClear[charId] = 最大クリア話数(1..3)` の軽量数値のみ。クリア済みの話は再挑戦・再読可能。
- **入口**: 図鑑の修練ボタン（`enterDisciplineFromDex`）は、解放後は**話選択モーダル**（第1〜3話＋通常修練＋とじる）を開く。未解放章では従来どおり通常修練へ直行。修練一覧（`openDisciplineSelect`）は従来どおり通常修練。
- **流れ**: 各話 会話（戦闘前）→ 既存の修練戦闘（影6体・従来ルール）→ 会話（戦闘後）。戦闘中・敗北時の台詞（既存 `DISCIPLINE_DIALOGUE` 3/4・9/10）は全対象で従来どおり。通常修練（episode=0）は従来の既存11行のまま**不変更**。
- **覚醒・進化条件は不変**: 初回クリア +5レベル／再挑戦 +3レベル、`state.disciplineCleared[id]` で覚醒・進化を解放（`disciplineClearedOf`/`isAwakened`/`evolutionUnlockedOf`/`isEvolved` は v1033 とソース一致）。**通常修練だけでも従来どおり満たせる**（ミニストーリー未解放・未クリアでも進行可、報酬競合なし）。
- **行数**: 新規 **1,053行**（上限1,100行以内・既存11行は数えない）。閑話442＋修練1,053＝**合計1,495行**（上限1,580行以内）。

### 3. 修練クリア連動の図鑑続き・f33〜f36補完

- 既存の `disciplineStoryHtml(c)` の共通仕組み（`state.disciplineCleared[c.id]` で通り名『』・フレーバー・影の記録を解放）を全126人（122＋f33〜f36）で利用。**通常修練／ミニストーリーいずれのクリアでも同じ `state.disciplineCleared` が立つ**ため続きが開く。
- `DISCIPLINE_STORY` に欠落していた **f33 セドリック／f34 テッサ／f35 ヒルダ／f36 名なしの射手** を追加（背景1行・通り名・フレーバー・影の記録、reveal＝加入章 9/10/11/15、`bgSafe` 付き）。
- **f36 は段階切替**: `reveal` 15 の間は「名なしの射手」文面（アルノ表記なし）。**Ch23 クリア後は `stage23` 文面へ差し替え**（「その名はアルノ」）。表示名の切替は既存 `charDisplayName`（Ch23 でアルノ）をそのまま使用。

### 4. 背景3点（全126人＝ユニーク111人＋別姿15人共有）

- `const CHAR_BG3`（ユニーク111人×3点：①出身・所属・生業 ②名前・居場所・大切なものとの関わり・関係性 ③今も残る弱さ・怖さ・未練。各1行＝10行以内）＋ `const CHAR_BG3_BASE`（水着・幼少の別姿15人→元キャラ対応）。図鑑詳細に `charBg3Html(c)` を追加（プロフィール文の直下・`disciplineStoryHtml` の前）。
- **`docs/CHARACTERS.md` へ同期**: 全126件の各エントリー末尾に `- **背景3点（v1.034）**: …` を追記（別姿は「元キャラと共有」の注記付き）。冒頭に更新履歴を追記。f33〜f36 は既存エントリー＋背景3点で欠落補完。
- 腹心6人の「なぜ仕えるか」も設定に沿って反映: イグニス＝レイチェル様の火を守る腹心／フロスト＝スパイク様の氷を守る腹心／ライデン＝アイリーン殿の雷を守る腹心／セシル＝ルディ様の傷を癒やす腹心／シルフィエット＝ネームレスナイツのサポート（主は名指ししない）／ペトラ＝門の助っ人（主は名指ししない）。

### 5. 仕様・矛盾チェック結果（着手前検証）

- **腹心6人の矛盾照合**: `INTERLUDE_IDEAS.md` の背景案を `CHARACTERS.md`（v3.1）・本編台詞・`DISCIPLINE_DIALOGUE` と照合し、**重大な矛盾なし**（執筆を止める必要はないと判断）。確定事項を遵守: ライデン＝アイリーンの腹心（王が消えた日の伝令／残せなかった名）、シルフィエット＝ネームレスナイツのサポート・主の明示なし、ペトラ＝サポート・主の明示なし（つちたろう／門の外の相棒）。イグニス（師範代を殴り破門同然）・フロスト（雪崩の猟師／お茶）・セシル（助からない患者の手／ルディ様）も本編・影台詞と整合。
- **参考**: `data/str_jp.json` に既存の孤立キー `s8170`（ライデン「儂はライデン。アイリーン殿の雷を守る腹心じゃ」）等があるが、v1033 では未参照。既存カノンとして扱い、`str_jp.json` は不変更（今回の台詞は直書き）。

### 6. データ正規化・共通判定・セーブ

- **1本／1人1レコード**: `INTERLUDES`（26件：`{id, unlock, titleKey, sub, lines}`）、`DISC_MIN_STORY`（25人：`{unlock, eps:[{t, pre, post}]}`、行は `['N'|'L'|'S', id, text]`）、`DISCIPLINE_STORY`（126件）、`CHAR_BG3`／`CHAR_BG3_BASE`（111＋15）。個別if分岐なし。
- **共通ヘルパー（契約コメント付き）**: `interludeUnlocked`（閑話）／`discStoryClearedCount`・`discStoryOpen`・`discEpisodeUnlocked`（修練ミニストーリー）／`charBg3Of`・`charBg3Html`（背景）／`loreText`（既存キーと直書きの両対応）。
- **セーブ**: `state.interludeSeen`（既存・id→true 最大26件）と `state.discStoryClear`（新規・charId→1..3 の数値のみ）。新規キーは軽量（両方フルでも527バイト）。旧セーブはキー不在で `{}`（未読・0話）扱い、読込失敗時の上書きブロックは従来どおり不変。保存2経路（`savePartyToStorage`・`buildSaveExportText`）とリセット経路に反映。

### 7. 版メタデータ・キャッシュ

- `index.html`: `GAME_VERSION = '1.034.571829'`、`BUILD_NO = 1034`、`_I18N_VERSION = '1.034.571829'`、小説読込 `data/novel_jp.json?v=1.034.571829`（関連コメント同期）。`pendingDiscEpisode` を追加。
- `sw.js`: `CACHE = 'terra-tactics-ex-1.034.571829'`、`BUILD_NO = 1034` の**2行のみ**差分。`commands.html` 除外・`/data/` ガード維持。

### 8. 変更ファイル一覧

| ファイル | 変更前（v1033） | 変更後（v1034） | 内容 |
|---|---:|---:|---|
| `index.html` | 2,905,116 B | 3,095,926 B | 版メタ・`loreText`・閑話20本/26本UI・修練ミニストーリー・背景3点・f33〜f36図鑑・セーブ・エルン新立ち絵/アイコン（`eln`）・本編顔出し20行 |
| `sw.js` | 3,591 B | 3,591 B | `CACHE`・`BUILD_NO` の2行のみ |
| `docs/CHARACTERS.md` | 261,435 B | 296,616 B | 全126件に背景3点＋更新履歴（f33〜f36補完反映） |
| `docs/RELEASE_NOTES.md` | 282,281 B | 304,005 B | 1.034 節を先頭に追記（1.033 以前は不変更） |
| `docs/RELEASE_NOTE_1.034.571829.md` | - | 新規 | 本ファイル |
| `data/str_jp.json` | 933,023 B | 933,023 B | **不変更**（10,121キー） |
| `data/novel_jp.json` | 942,372 B | 942,372 B | **不変更** |

（`assets/` の追加はエルン新立ち絵・アイコンの2点のみ: `assets/b5565cc94087f227.webp`（523×800 RGBA、94,560 B）・`assets/81b445f6726a8826.webp`（140×140 RGBA、6,642 B）。`commands.html` は対象外。追加ファイルは本リリースノート1点＋アセット2点。）

### 9. 検証

- **QuickJS 構文チェック**: `index.html` インライン `<script>` 2本＋`sw.js` **エラー0**（環境に Node.js がないため **`node --check` は未実施**）。
- `<div>` 開閉 **420/420**。`data/str_jp.json` パースOK・10,121キー・v1033と完全一致。`data/novel_jp.json` パースOK。
- **QuickJS 実関数テスト（全OK）**:
  - 閑話: 未解放0件表示（タイトル・主役名・章ヒントなし）／Ch6時点で解放済み6本のみ表示／未読NEW／開封で `interludeSeen=true`＋保存呼び出し／既読でNEW消滅／未解放は開けない／通常立ち絵 `PRESET_ART[p].full` 使用／`DOT_ART` 参照0／セーブ軽量527B。
  - バルガス: Ch7まで非解放→**Ch8クリアで解放**（第1話のみ）→第1話クリアで第2話→第2話クリアで第3話→クリア済み再挑戦可。台詞41行が試作と完全一致・話者（地の文／バルガス／カイト）・影表記（影）も正常。
  - 対象25人全員: 解放章の前は非解放、解放章で解放（25/25）。
  - 覚醒・進化: `disciplineClearedOf`/`isAwakened`/`evolutionUnlockedOf`/`isEvolved` は v1033 とソース一致。`discStoryClear` が空でも通常修練クリアで覚醒・進化が成立、Lv20未満・未クリアでは不成立。
  - 図鑑続き: f33 は 背景のみ→修練クリアで通り名・フレーバー・影の記録が解放。f36 は Ch23 前アルノ0件／後はアルノ段階。全126件に bg/aka/flavor/record 完備。別姿（f9）は p1 の背景を共有。f36 背景3点にアルノなし。
  - 台詞監査: 追加台詞（閑話442＋修練1,053＋背景＋f33〜36図鑑）で禁止メタ語（ターン／ダメージ／WAVE／ステージ／HP／ボス）**0**、カイト（s1）の「俺」「あんた」**0**、機械的「……」連打 **0**、技名「！」なし。
  - ネタバレ監査: アルノはCh23クリア後の内容のみ（Ch23未満の閑話・修練・背景・図鑑に0件）。カイト家名「アーサー」はCh6未満に0件。モルガナは正式名・マーリン表記なし（Ch13未満の新規文に0件）。f36 の Ch15 閑話は `名なしの射手` 表記のみ。
  - 上限: 閑話新規442行（≤480）／修練新規1,053行（≤1,100）／合計1,495行（≤1,580）／**拡張一式の新規絵0点**（＋エルン透過アセット2点・§11）。
- 未変更: 既存閑話6本のデータ、`str_jp.json`、`novel_jp.json`、既存 `disciplineStoryHtml` の解放条件（`disciplineCleared`＋`reveal`）、`sw.js` の2行以外。
- **エルン（n9）統合（§11）**: QuickJS 構文エラー0（**`node --check` は未実施**）・`<div>` 開閉 **420/420**・`str_jp.json`/`novel_jp.json` は v1033 とバイト一致（無傷）・`sw.js` 変更なし。`PRESET_ART.eln={full,icon}`・`n9.presetArt='eln'`（`eln` 使用は n9 のみ、旧 `dragoon` は未参照）・`["N", "エルン"]` 20→0件／`["L", "n9"]` 3→23件／`["N", "エルンの声"]` 2件維持。QuickJS 実関数で `guestDisplayOf('n9')`・`charDisplayName` が `devNames` ON/OFF とも「エルン」＋新アイコン、修練クリア後（`disciplineCleared['n9']=true`）も新立ち絵・新アイコンのまま（旧覚醒絵に切り替わらない）、`["L","n9"]` 23行すべて解決OK、`interlude_arno` の n9 行は新 `full`/`icon` 参照、`DOT_ART` 混入0。

### 10. 要確認・申し送り

- 公開済み（commit・push・GitHub Release `v1.034.571829` は実施済み）。
- 主要24人/25人の人数差は §2 のとおり **25人で実装**（f36 を含む）。
- 話選択モーダルには第1〜3話に加えて「通常修練」を置いたため、対象25人は図鑑から1タップ増える（通常修練を選ぶと同じ画面へ）。未解放章のキャラは従来どおり直接通常修練へ。
- エルン（n9）: `presetArt` を `'dragoon'` から専用エントリ `'eln'` へ変更した。旧 `dragoon` エントリの覚醒絵（`awFull`/`awIcon`）と `CUTIN_ART.dragoon` は黒髪の旧竜騎士の絵で新エルンに合わないため、`eln` は `full`/`icon` のみ（`aw` なし＝修練クリア後も新立ち絵・新アイコンのまま。覚醒バッジ・覚醒カットインは出ない）。新エルンの覚醒絵が来たら `eln.awFull`/`awIcon` を足せば再開できる（要確認）。旧 `dragoon` エントリと `CUTIN_ART.dragoon` は残置（未参照）。
- 変換した本編20行の文面は `str_jp.json` を触らず元のまま（`「…」` 付きの17行は括弧付きのまま L 行表示になる）。括弧を外したい場合は `str_jp.json` の該当17キーの値修正が必要（今回は `str_jp.json` 不変更を優先）。
- `["N", "エルンの声"]` 2行（Ch21 W3・崖の下からのかすかな声）は演出上あえて顔なしのまま維持（`「…」` の声のみ）。
- 既存 `assets/` は v1034 に追加の2点（エルン）のみあり、他の立ち絵実ファイルはワークスペースにないため存在確認は未実施（既存パスは v1033 のまま・新規参照は `eln` の2ファイルのみ実在確認済み）。
- 台詞の文面は `CHARACTERS.md` v3.1 の口調・NG口調に合わせて執筆した（公開後の目通しでの確認を推奨）。


### 11. エルン（n9）新立ち絵・アイコン＋本編セリフ顔出し（追加: アニキ指示 `#16165`）

- **対象**: コミット `049d6bf5`（docs: エルン原画・立ち絵・アイコン）の原画から、緑背景（`#20B33B`）をクロマキーで透過除去した **新規アセット2点** を `assets/` に追加（`downloads/eln/` に透過 WebP と確認画像 `preview_check.png` も保存）。
  - `assets/b5565cc94087f227.webp` … 立ち絵 `full` **523×800 RGBA WebP**（94,560 B、sha256[:16] 命名規則）。原画 1408×1760 から内容に合わせてトリミングし高さ 800px に縮小。エッジのグリーンフリンジ抑制（色アンミックス＋デスペル）済み。
  - `assets/81b445f6726a8826.webp` … アイコン `icon` **140×140 RGBA WebP**（6,642 B）。`eln_icon_from_standing_560.png` と同じ構図を透過して 140px 化（既存アイコンと同じ 140×140）。
  - **透過確認**: ダーク背景（`#181A22`）／ライト背景（`#F5F5F5`）合成 `downloads/eln/preview_check.png` を目視＋機械確認（エッジの緑残り0・欠けなし・白縁なし、エッジ緑超過 max 11/255 は WebP 圧縮後の微小値のみ）。
- **PRESET_ART**: `n9` の `presetArt` を `'dragoon'` → `'eln'` に変更し、専用エントリ `eln: { full: 'assets/b5565cc94087f227.webp', icon: 'assets/81b445f6726a8826.webp' }` を新設（`'dragoon'` を使うキャラは n9 のみ＝他キャラ共有なし。旧 `dragoon` エントリは残置・未参照）。旧 `dragoon` の覚醒絵（`awFull`/`awIcon`）と `CUTIN_ART.dragoon` は黒髪の旧竜騎士の絵で新エルンに合わないため、`eln` エントリは `aw` を持たない（修練クリア後も新立ち絵・新アイコンのまま）。
- **本編セリフ顔出し**: `["N", "エルン", ...]` 20行（Ch23 W4 帰還・Ch24 W5・Ch31 W1/W2/W3/W5・Ch32 W1〜W6）を `["L", "n9", ...]` に変換し、アイコン＋名前「エルン」が出るようにした（残り `["N", "エルン"]` 0件）。`["N", "エルンの声", ...]` 2行（Ch21 W3・崖の下からのかすかな声）は演出上あえて顔なしのまま維持。文面・キーは不変更（`data/str_jp.json` は v1033 とバイト一致）。
- **閑話・修練・小説**: 閑話 `interlude_arno`・通常修練台詞（`disciplineLines`）の `n9` 行も `PRESET_ART['eln']` 経由で新立ち絵・新アイコンを参照（`DOT_ART` 混入0。小説は `NOVEL_ART` のみでエルンの通常絵参照なし）。
- **検証**: QuickJS 実関数で `guestDisplayOf('n9')`／`charDisplayName` が `devNames` ON/OFF ともに「エルン」＋新アイコン、修練クリア後（`disciplineCleared['n9']=true`）も新立ち絵・新アイコンのままを確認。`["L","n9"]` 23行（既存3＋変換20）すべて名前・アイコン解決OK、`interlude_arno` の n9 行は新 `full`/`icon` 参照、構文エラー0、`<div>` 420/420、`str_jp.json`/`novel_jp.json` 無傷、`sw.js` 既存ガード維持。

## 1.033.394812（2026-12-30、Pickleが修正）

- ※この版は公開済みです（木村さんの承認を得て公開しました）。
- ベース: `terra-tactics-ex/v1032/`（`1.032.648192`、GitHub 最新コミット `d48a0de5` と index.html / sw.js / data/str_jp.json / data/novel_jp.json / docs/RELEASE_NOTES.md のバイト一致を確認）を複製した `terra-tactics-ex/v1033/`。

## 変更点（カイト「俺」「あんた」残り・ブルーノ旧名残り・Ch8 W4話者名空リスクのピンポイント修正）

木村さんの依頼（12-30 14:14「まだブルーノと俺あるの？直して欲しいんだけど」）への対応。イベント構造・盤面・バランス・画像は変更なし、台詞の文言置換とCh8 W4の話者取得のみ。

### 1. カイト（`s1`）の「俺」「あんた」残り 40行を修正（`data/str_jp.json`）

- 機械全抽出: 話者がカイト（`s1`）の台詞を、CHAPTERS `events` / `afterEvents` / `defeatEvents`、`INTERLUDES`、スクリプト直書きの `L`/`LN` 呼び出し・行リテラル、動的マップ（`twinPursuitCheck` の `spec.keys[2]`＝`s5021`/`s5028`/`s5035`、双星撤退の `wkeys[2]`＝`s5025`/`s5032`/`s5039`、`CEREMONY_OATHS.s1`＝`s5293`、`DISCIPLINE_DIALOGUE.s1` 話者行5＝`s3343`/`s3346`/`s3348`/`s3350`/`s3352`）から抽出。**カイト台詞 424キー**を監査。
- 修正前: 「俺」21行（literal 20＋`s5293`）、「あんた」21行（重複2行 `s5066`・`s6252`）＝**40行**。修正後: **話者カイトの「俺」「あんた」0行**。
- 内訳:
  - 「俺」→「僕」: 20行（Ch1〜8 のスクリプト直書き・儀式台詞）＋`s5293`（Ch6 着席の誓い）
  - 「あんた」→「兄さん」（ヴァルハルト宛・Ch7 扉儀式／Ch8 抜剣儀式）: `s6028`・`s6030`・`s6250`・`s6252`
  - `s6029`（「俺が誰を兄と呼ぶかまで、お前が決めるな」）→「僕が誰を兄と呼ぶかまで、兄さんが決めないでください」
  - `s5066`（Ch1 W5・兄弟と判明する前）: 「あんたを倒しに来たんじゃない。俺を…」→「**ヴァルハルトさん**を倒しに来たんじゃない。僕を村に預けた理由も、楔のことも、まだ聞けてないんだ」
  - `s5248`（Ch6）: 「ヴァルハルト。あんた、知ってたのか」→「ヴァルハルト。……知ってたんですか」
  - `s5179`（見張りの長の伝言・引用内）: 『新しい祠は、**自分たち**が守ります。頭目は行ってください』**と**
  - 「あんた」→「あなた」: Ch16 W6 after 1行（`s10143`）＋Ch25〜32 の14行（`s8726` は店主に「お名前は？」、残り13行 `s9410`/`s9412`/`s9493`/`s9512`/`s9741`/`s9900`/`s9908`/`s9951`/`s10219`/`s10250`/`s10259`/`s10285`/`s10288` は「あなた」）
- 熱い山場の常体（「行くぞ」→「行くぞ。楔も、約束も、僕たちが越える」、「上等だ」→「背負う……上等だ。僕は逃げない」、「だったら、選ぶ。僕は、継ぐ」等）はそのまま保持（文末の格調は変えず、代名詞の置換を主とした）。
- 他キャラの「俺」（ヴァルハルト・ガルバン・ガウェイン・レイヴン・敵など 381キー）は**不変更**。`str_jp.json` の差分は上記40＋`s8479` の**41キーのみ**、既存台詞の削除0行・キー数 10,121 不変。

### 2. 「ブルーノ」旧名残りを「シュタルク」へ（2箇所＋小説1箇所）

- `s8479`（Ch23 W2 カイト）: 「頼みます、ブルーノさん！」→「**頼みます、シュタルクさん！**」
  - 実機調査: `DEV_PAIRS`（`['ブルーノ', 'シュタルク']`）による `applyDevNames` は `I18N_STR` の**完全一致**のみ置換するため、文中の「ブルーノさん」は dev ON / dev OFF どちらでも置換されず「ブルーノ」のまま表示されていた。周囲の台詞（`s8462`/`s8472`/`s8481`/`s8540` 等）がすべて「シュタルク」表記なので揃えた。
  - QuickJS 実関数検証（`applyDevNames` / `tk` / `charDisplayName`）: 初期・dev OFF: k14表示名「ブルーノ」／`s8479`「頼みます、シュタルクさん！」／introText「シュタルクたちと合流し」。dev ON: k14表示名「シュタルク」／`s8479` 同文／introText 同文。両モードで「ブルーノ」0。`s1432`（完全一致の定義）は dev ON で「シュタルク」に切り替わる従来動作を確認。
- `CHAPTERS[22].introText`: 「白亜の光の王城で、**ブルーノ**たちと合流し、ルディの鉄壁の試練に挑む。…」→「**シュタルク**たちと合流し…」（`introText` は `tt()` 直表示で `DEV_PAIRS` 置換の対象外だった）。
- 【追加発見・同期】小説 `data/novel_jp.json` の Ch23 にも「頼みます、ブルーノさん！」が1行残っていた（前回スキャンが `paras` キーを見ていて実データの `blocks` を見ていなかったための検出漏れ）。`data/novel_jp.json` と `docs/pincer_tactics_novel_season3.md` の同じ1行を「頼みます、シュタルクさん！」へ同期（小説の他の本文は不変更）。
- 図鑑・スキル説明の正規名称（`s1432`・`s1555`・`s2914`・`s2920`、`DEFAULT_PARTY` k14 `name: 'ブルーノ'`、`CHAR_PROFILES`、`DEV_PAIRS`、`OFFICIAL_RENAMES`）は定義のため**不変更**。

### 3. Ch8 W4「使者の主」HP1停止時の話者名空リスク修正（`index.html`）

- 原因: `nonKillStopCheck()` の Ch8 W4 ブロックで、敵 `en_messengermaster` の2行を `L('en_messengermaster', 's6227'/'s6229')` で出していた。`L()` は `guestDisplayOf()`＝`state.partyConfig` 参照のため、編成に居ない敵IDでは話者名・アイコンが空になっていた（v1032 の実関数で `guestDisplayOf('en_messengermaster')` → `{name:'', icon:''}` を再現確認）。
- 修正: 同ブロックに `const EM = (key) => ({ icon: iconSrcOf(master), name: tt(master.name), text: tk(key) });` を追加し、`EM('s6227')`・`EM('s6229')` へ差し替え（盤上の `master` から名前「使者の主」と既存アイコンを取得）。行数・演出・敵の除去処理・進行フラグは不変更。
- QuickJS 実関数リプロ（修正後の実コードブロックを抽出し、実 `guestDisplayOf`/`iconSrcOf`/`charDisplayName` で実行）: 5行が **使者の主（`s6227`）／カイト（`s6228`）／使者の主（`s6229`）／ヴァルハルト（`s6230`）／盤面（`s6231`）** として再生され、話者名「使者の主」・アイコン `assets/1854587abeba3d74.webp` が入ることを確認。
- 併せて、他に `L('en_...')` で敵を話者にする箇所が残っていないこと（0件）、`CHAPTERS`・`INTERLUDES`・スクリプトの `L`/`LN` 話者ID 43種がすべて `DEFAULT_PARTY` に存在すること（空話者リスク0）を機械確認。

### 4. 版メタデータ・キャッシュ

- `index.html`: `GAME_VERSION = '1.033.394812'`、`BUILD_NO = 1033`、`_I18N_VERSION = '1.033.394812'`、小説読込 `data/novel_jp.json?v=1.033.394812`（関連コメントも同期）。
- `sw.js`: `CACHE = 'terra-tactics-ex-1.033.394812'`、`BUILD_NO = 1033`（v1032 との差分はこの2行のみ。`commands.html` 除外・`/data/` の `Response.error()` ガード2箇所は維持）。

### 5. 変更ファイル一覧（7ファイル: 変更6＋新規1）

| ファイル | 変更前（v1032） | 変更後（v1033） | 内容 |
|---|---:|---:|---|
| `index.html` | 2,904,817 B | 2,905,116 B | 版メタ4箇所・`CHAPTERS[22].introText`・Ch8 W4 `EM` 2行＋コメント |
| `sw.js` | 3,591 B | 3,591 B | `CACHE`・`BUILD_NO` |
| `data/str_jp.json` | 932,981 B | 933,023 B | 41キー値置換（カイト台詞40＋`s8479`。キー数 10,121 不変） |
| `data/novel_jp.json` | 942,369 B | 942,372 B | Ch23「ブルーノさん」→「シュタルクさん」1行 |
| `docs/pincer_tactics_novel_season3.md` | 191,267 B | 191,270 B | 同上（小説本文同期） |
| `docs/RELEASE_NOTES.md` | 271,950 B | 282,334 B | 1.033節を先頭に追記（1.032 以前は不変更） |
| `docs/RELEASE_NOTE_1.033.394812.md` | - | 新規 | 本ファイル |

（`commands.html`・`assets/`・その他 docs は v1032 と同一。追加ファイルは本リリースノート1点のみ。）

### 6. 検証

- QuickJS 構文チェック: `index.html` インライン `<script>` 2本＋`sw.js` エラー0（環境に Node.js がないため `node --check` は未実施）。
- `data/str_jp.json`: JSONパースOK・**10,121キー**・非文字列0。v1032 との差分は**41キー**（カイト台詞40＋`s8479`）、キー削除0。他キャラの「俺」381キーは不変更。
- `<div>` 開閉数 **416/416**。
- 話者カイト（`s1`）の「俺」「あんた」**0件**（424キー機械監査）。
- ブルーノ: `index.html` は定義のみ7箇所（`DEFAULT_PARTY` k14 name・k18プロフィール・`OFFICIAL_RENAMES`・`DEV_PAIRS` 3箇所・プロフィール定義）、`str_jp.json` は定義4キーのみ、`novel_jp.json` 0件、season3 md 0件。
- `s8479`・`introText` の dev ON / dev OFF 変換結果: 上記§2のとおり。
- Ch8 W4 `s6227`/`s6229` の話者名表示: 「使者の主」（＋アイコン）を確認。
- 未変更確認: `sw.js` 差分は CACHE/BUILD_NO の2行のみ、`commands.html` 除外・`/data/` ガード維持。

### 7. 要確認・申し送り

- 公開済み（push・commit・Release は実施済み）。
- 小説本文（`novel_jp.json`）にはカイトの「あんた」台詞がまだ残る（例: Ch7 儀式「あんたは、一度も嘘をつかなかった」）。今回の依頼対象は本編の40行＋ブルーノだったため、小説はブルーノ1行のみ同期し、他の小説本文は未変更。
- dev OFF（通常名モード）では話者名は従来どおり「ブルーノ」（`DEFAULT_PARTY` の改名定義）で、台詞・地の文は従来から「シュタルク」表記。今回 `s8479`・`introText` も周囲に合わせて「シュタルク」に統一した。
- カイトIDは本ビルドでは `s1` のみ（`p0` というIDは存在しない）。

## 1.032.648192（2026-12-30、Pickleが修正）

- ※この版は公開済みです（木村さんの承認を得て公開しました）。
- ベース: `v1031_novel`（`1.031.739204`、GitHub 最新 `684b3437` と index.html / sw.js / data/novel_jp.json / data/str_jp.json / docs/RELEASE_NOTES.md のバイト一致を確認）。

## 変更点（SEASON1〜2円卓編ブラッシュアップ第1段階＋小説同期＋初登場立ち絵監査）

指示書 `final_package/PICKLE_INTEGRATION_INSTRUCTIONS.md`（全24項目）・`DIALOGUE_COLLECTION_FINAL.md`（修正指示a〜g）・`NOVEL_FINAL_S1_S4.md`・`CHARACTERS_UPDATE.md` に沿って組み込み。**既存台詞の削除は0行**、盤面・敵配置・バランス変更はCh12戦闘中scriptとCh16ゲスト配置以外0件、新規WAVE 0件、**新規画像生成 0点**。

### 1. 閑話6本を新設（台詞152行＋地の文12行＝164エントリ）

- 章選択画面（season選択）に「閑話（キャンプの夜）」メニューを追加。対応章クリア後に解放（🔒は章クリアで解放）、任意再生・既読は `state.interludeSeen[id]` としてセーブデータへ軽量保存（旧セーブはキー不在＝未読、他フィールド不変）。
- 一覧・再生画面は「閑話　盾の太陽」等のタイトルで本編と区別。背景は既存 `assets/b0192b7307c3389b.webp`（`camp` 焚き火）流用、話者アイコンは既存キャラ絵を流用。
- 収録（時系列順・解放章）: 閑話6 バルガス×ガウェイン「盾と太陽」（台詞20＋地の文2、Ch6クリア後）／閑話2 ペルシヴァル×ミオ「守る矢と跳ぶ槍」（28＋2、Ch7クリア後）／閑話1 バルガス「盾の手入れ」（30＋2、Ch8クリア後・先）／閑話3 双星「名乗り方」（26＋2、Ch8クリア後・後）／閑話4 ヒルダ×テッサ「点呼の続き」（24＋2、Ch11クリア後）／閑話5 モルガナ×セドリック「預ける名」（24＋2、Ch13クリア後・モルガナ継承節統合24行）。
- 地の文は既存の `['N','地の文',key]` 形式。台詞は `data/str_jp.json` の新規キー `s10501`〜`s10736`（タイトル6＋台詞230）。i18nカタログは登録不要（ブっち中・ユーザー指示2026-12-30）。

### 2. 本編増強4件（台詞54行＋地の文2行）

- 増強4 Ch9「空席の銘」W2 after末尾→W3 before直前（10行、`s10671`〜`s10680`）
- 増強2 Ch14「王の忘れ物」W3 after末尾→W4 before直前（地の文2＋台詞14＝16行、`s10681`〜`s10696`。修正指示bの地の文2行を冒頭に適用済み・二重追加なし）
- 増強3 Ch16「名前を呼ぶ」W5 before末尾（12行、`s10697`〜`s10708`）
- 増強1 Ch12「竜の言い分」W5 戦闘中script 新設（18行、`s10709`〜`s10726`）: 新関数 `ch12DragonTalkCheck()` を `storyTurnGimmickCheck()`（`setPlayerReady` のターン開始シーケンス）から await。バハムート残滓（`en_remnantdragon`、`_nonKill`）のHPが半分以下で1回だけ発動（`state._ch12DragonTalkDone`）、`playStageEventLines`（`trackPresentation` 登録）で対話再生→同じ戦闘（ターン）へ再開。敵は除去せずWAVEクリアにしない（竜の体はまだ鎮まっていない）。撃破・停止後は既存 `nonKillStopCheck` の汎用退場→置換済み W5 after へ接続。

### 3. 修正指示 a〜g（置換16箇所・追加10行・配置1件）

- a: Ch12 W5 after 冒頭4行置換（`s7357`/`s7358`/`s7359`/`s7363`、行数不変）。付随修正: 撃破・退場済みボスが afterEvents の `E` 行でも表示できるよう、`storyAfterEventSupport` の敵フォールバックに現WAVE定義参照を追加（Ch12 W5 after のバハムート残滓行が消えないようにした）。
- b: Ch14 W3後 地の文2行（増強2冒頭に適用済み）
- c: Ch16 W5 名呼び4人（バルガス `p1`・ガウェイン `f31`・ランスロット `f30`・ペルシヴァル `n2`）を**ゲストユニット**として合流台詞の後・W5戦闘開始時に盤面配置（`ch16NameCallGuestsSpawn()`）。編成に同キャラ＋同一表示がいる場合は出さない既存規則、空席・灯・地形は埋めず候補マスが埋まっていれば最寄りの空きマスへ、ゲストは下部ステータス非表示の既存仕様、戦闘終了後（after会話の前）にゲスト解除。
- d: カイト口調 SEASON3「あんた」混在9箇所置換（`s8198`/`s8305`/`s8316`/`s8319`/`s8330`/`s8415`/`s8420`/`s8429`/`s8534`）＋小説SEASON3同文9箇所も同置換
- e: バルガス Ch8 W7 湖返還 3行の敬体統一（`s6273`/`s6275`/`s6276`）
- f: Ch32 W6 after バン（声）・マーリン（声）返答4行追加（`s10727`〜`s10730`、既存「七人（声）」行と同じく「」付き）
- g: Ch16 W5 after 空席と複数帰還者の補強6行追加（`s10731`〜`s10736`、ガルバン行の直後・ヒルダ行の直前）

### 4. 小説同期（`data/novel_jp.json` 全33章 ＋ `docs/pincer_tactics_novel_season1〜4.md`）

- `NOVEL_FINAL_S1_S4.md` からプロローグ＋Chapter 1〜32（幕間6本＋増補4件＋モルガナ継承節組み込み済み）を同期。幕間6本は対応章の章末（章クリア後に読める位置）へ配置（閑話6→Ch6末、閑話2→Ch7末、閑話1・3→Ch8末、閑話4→Ch11末、閑話5→Ch13末）。
- 既存 `img` ブロック112件（file 56・bg 56）を旧アンカー照合で再配置（フォールバック0）。修正指示dの小説SEASON3 9箇所を同置換。
- `docs/pincer_tactics_novel_season1〜4.md` は本文同期済み（season1は既存28枚＋新規立ち絵8枚＋既存png 2枚の計38枚。旧docsはwebpの28枚のみ掲載。season2〜4は従来どおり画像行なし）。
- 禁止語・開示前ネタバレ（Ch22以前の「アルノ」／モルガナ正式名）0件を機械確認。

### 5. 小説挿し絵 `NOVEL_ART` のドット絵混入11件を通常立ち絵（`PRESET_ART.full`）へ差し替え（Pickleが修正）

- 指定11件: `s3_frieren`→`a25c19e8e0b63220`（frieren.full）／`s3_fern`→`6f081b21dc18443b`／`s3_stark`→`41520341eabaf3d8`／`s4_meliodas`→`82105b94eb2cdb7b`／`s4_ban`→`f0db7fab4bdc398e`／`s4_king`→`a54a377ce7d6e810`／`s4_diane`→`516a1fee290a90d8`／`s4_gowther`→`f2749d1c06a5bb09`／`s4_merlin`→`4ffd6aadb0495fe2`／`s4_escanor`→`7e34a0cbc5382b4f`／`s4_elizabeth`→`7e786ace1be3e62d`。
- 全52件の解像度チェック＋`DOT_ART` 照合で、さらに4件のドット絵混入を発見し通常立ち絵へ差し替え: `s2_hilda`→`86c0848c75c8937f`（cedric.full）／`s2_f35`→`ac115704893bbe8f`（hilda.full）／`s2_tessa`→`60aea102135a34f7`（tessa.full）／`s2_archer`→`868e5c59f2bdd05c`（namelessarcher.full）。差し替え後 `NOVEL_ART` に `DOT_ART` 参照は0件。
- 付随修正: Ch9冒頭の `s2_hilda.webp` は元のドット絵がセドリックの絵（`DOT_ART f33`）だったため cedric.full に差し替え、キャプション「ヒルダ」→「セドリック」に修正。

### 6. 初登場キャラの立ち絵監査（43点追加・新規画像生成0点）

- 小説全33章で初登場する主要キャラ（味方・敵・ゲスト・円卓・旧勇者・七つの大罪・フリーレン一行・領主・腹心）を監査し、初登場直後に `PRESET_ART.full` の `img` ブロックを43点追加（`NOVEL_ART` に新キー43、値はすべて既存 `PRESET_ART.full`）。`img` ブロックは 112→155件。
- 主な追加: Ch1 スズ・ミリア・レン・白銀の騎士・黒曜の騎士／Ch6 モルガナ・バルガス・ペルシヴァル／Ch11 ヒルダ・ドラン・エルン／Ch17 クリス・リリム・ヴェル／Ch18 レイチェル・イグニス／Ch19 スパイク・フリーレン・フェルン・シュタルク・ザイン・フロスト・ニクス＆サラ／Ch20 アイリーン・ライデン・リー・ファン／Ch21 ジェイブ・ジークフリート・ホノカ／Ch22 デロンズ・ノア・リオ・ノクス／Ch23 ルディ・ミレーユ・セシル・セラ／Ch24 シルフィエット・ペトラ／Ch25 ヒンメル・ボルガン・ハイター／Ch31 ルアナ。
- 名なしの射手（`f36`）のキャプションは開示章より前では「名なしの射手」（「アルノ」にしない）。モルガナは正式名を出さない。

### 7. キャラ資料（`docs/CHARACTERS.md` v3.1）

- GitHub 最新 `docs/CHARACTERS.md`（`684b3437`）へ `CHARACTERS_UPDATE.md` を反映: f33 セドリック・f34 テッサ・f35 ヒルダ・f36 名なしの射手（Chapter 23以降：アルノ）の4項目追加（修練の影台詞 v1030 各11行を含む）、n4 モルガナに「マーリンの称号を継ぐ者（受け取ったのは名ではなく役目）・七つの大罪側マーリン(x6)とは別人・正式名は未開示」を明記、件数表記を126件（ロスター120＋オートスコアラー等6件）へ更新。
- 実装確認値: job は f33 `recordkeeper` / f34 `bellkeeper` / f35 `ironwolf` / f36 `namelessarcher`、技・覚醒技は `DEFAULT_PARTY` の実装名を記載。f33 称号は実装が「記録守」（更新案の「銘守」）。

### 8. 版メタデータ・キャッシュ

- `index.html`: `GAME_VERSION = '1.032.648192'`、`BUILD_NO = 1032`、`_I18N_VERSION = '1.032.648192'`、小説読込 `data/novel_jp.json?v=1.032.648192`。
- `sw.js`: `CACHE = 'terra-tactics-ex-1.032.648192'`、`BUILD_NO = 1032`（`commands.html` 除外・`/data/` ガード維持）。

### 9. 変更ファイル一覧（11ファイル）

| ファイル | 変更前（v1031） | 変更後（v1032） | 内容 |
|---|---:|---:|---|
| `index.html` | 2,879,419 B | 2,904,817 B | 閑話定義・UI・Ch12 script・Ch16ゲスト・CHAPTERS増強/修正・NOVEL_ART・版 |
| `sw.js` | 3,591 B | 3,591 B | CACHE・BUILD_NO |
| `data/str_jp.json` | 904,778 B | 932,981 B | 新規236キー（タイトル6＋台詞230）・置換16・f/g追加10 |
| `data/novel_jp.json` | 891,981 B | 942,369 B | 全33章同期・d9置換・img 112→155 |
| `docs/pincer_tactics_novel_season1.md` | 165,179 B | 185,074 B | 本文同期＋立ち絵画像行 |
| `docs/pincer_tactics_novel_season2.md` | 175,800 B | 197,562 B | 本文同期（幕間4・増補4件） |
| `docs/pincer_tactics_novel_season3.md` | 191,154 B | 191,267 B | 本文同期（d9置換） |
| `docs/pincer_tactics_novel_season4.md` | 220,034 B | 220,027 B | 本文同期 |
| `docs/CHARACTERS.md` | 247,952 B | 261,435 B | v3.1（f33〜f36追加・n4追記・126件） |
| `docs/RELEASE_NOTES.md` | 256,477 B | 271,977 B | 本版を先頭に追記 |
| `docs/RELEASE_NOTE_1.032.648192.md` | - | 新規 | 本ファイル |

（`commands.html`・`assets/`・その他既存 docs は v1031 と同一。）

### 10. 差分件数照合（機械照合）

- 追加台詞 **206行＋地の文14行＝220エントリ**（閑話6本 152＋12／本編増強4件 54＋2）: 一致（範囲超過0）
  - 閑話: 閑話6 20+2／閑話2 28+2／閑話1 30+2／閑話3 26+2／閑話4 24+2／閑話5 24+2
  - 増強: 増強1 18／増強2 14+2／増強3 12／増強4 10
- 修正指示: 置換16箇所（a:4／d:9／e:3）・追加10行（f:4／g:6）・配置1件（c: Ch16 4人）: 一致。既存台詞の削除0行。
- 小説: 幕間6本・増補4件・モルガナ継承節を全33章へ同期、d同文9置換、`img` 112→155（既存112保持＋初登場立ち絵43追加）。`NOVEL_ART` 52→95キー、`DOT_ART` 参照0件。新規画像生成0点。
- 追加ファイル数: `docs/RELEASE_NOTE_1.032.648192.md` の1点のみ。

### 11. 検証（push前・指示書準拠）

- QuickJS 構文チェック: `index.html` インライン `<script>` 全2本＋`sw.js` エラー0（環境に Node.js がないため `node --check` は未実施）。
- `<div>` 開閉数一致（416/416、v1031は403/403、増加分は閑話画面の13組）。`data/novel_jp.json` JSONパースOK・全33章・`img` 155件（file 99・bg 56）。`NOVEL_ART` 95件・`DOT_ART` 参照0・全アセットがリポジトリツリー（`684b3437`）に存在。`sw.js` は v1031 から CACHE/BUILD_NO の2箇所のみ差分、`commands.html` 除外・`/data/` は `Response.error()` 2・HTMLフォールバックなし維持。
- Ch12 script 実地リプロ（QuickJS 実関数 `ch12DragonTalkCheck` / `playStageEventLines` / `trackPresentation` / `storyAfterEventSupport`）: HP 6000（>半分5550）は非発動、HP 5550 で発動（フラグ `_ch12DragonTalkDone`）→18行対話（31ページ）→敵は盤上に残り戦闘再開→2回目（HP 3000）非発動→撃破・停止で汎用退場（`state.enemies=0`）→置換済み W5 after 7行（aの4行＋既存3行、バハムート残滓行を含む）へ接続。待ち時間は 31ページ×max(3000, 文字数×90)=93,000ms と完全一致し、sleep呼び出し31回＝ページ数31で二重積み上がりなし。
- Ch16 ゲスト4人配置テスト（QuickJS 実関数 `ch16NameCallGuestsSpawn` / `allyGuestUnit`）: 合流後配置（バルガス(3,6)・ガウェイン(2,6)・ランスロット(1,7)・ペルシヴァル(0,8)）・敵/灯/岩/泉と重ならない・`free=true`・編成に同キャラ（p1/f30）で重複回避（f31+n2のみ）・優先マス埋まり時は次候補→全滅時は最寄り空きマス(0,6)へフォールバック・2回目呼び出しは追加0・他章/他WAVEは非発動・戦闘後は4人とも解除（afterEventsの話者にゲストなし）を確認。
- 話者監査: 追加台詞216行（閑話152＋増強54＋f 4＋g 6）すべての話者が CHARACTERS / 盤面 / 声の規則と対応。CHARACTERS.md のNG口調リテラル一致0・メタ語0・Ch22以前「アルノ」0・小説同様「アルノ」はCh23以降のみ。カイトのCh17〜24台詞に「あんた」「俺」0。`charDisplayName(f36)` はCh23クリア前「名なしの射手」／後「アルノ」を実関数で確認。
- セーブ: `interludeSeen` 6件で +78バイト（旧セーブは `{}`、`slimSnapshot` は無変更）。
- アンカー照合: 指示書の全アンカーは v1031_novel と一致（不一致0）。

### 12. 要確認・申し送り

- `docs/CHARACTERS.md` はローカル `v1031_novel` に未配置だったため、GitHub 最新 `684b3437`（247,952 B）を取得して反映した。

- `s2_hilda.webp` は元からキャプション「ヒルダ」／中身はセドリックのドット絵（`DOT_ART f33`）と食い違っていたため、Ch9 に合わせ cedric.full＋キャプション「セドリック」へ修正した。`s2_f35.webp`（Ch12・キャプション「竜と向かい合う者」）は元のドット絵どおり hilda.full とした。
- `ch8_messengermaster.png`・`ch8_namelessking.png` は既存の通常挿し絵（ドット絵ではない）のため据え置き（`PRESET_ART.full` とは別絵）。
- `s2_hilda` / `s2_f35` / `s2_tessa` / `s2_archer` の4件はステアリングで明示された11件外だが、解像度・`DOT_ART` 照合で混入を発見したため差し替えた。
- i18nカタログ（英語）は登録不要（後回し）のため未登録。新規キーは日本語のみ。

※この版は公開済みです（木村さんの承認を得て公開しました）。

## 1.031.739204（2026-12-30、Pickleが修正）

- ※この版は公開済みです（木村さんの承認を得て公開しました）。

## 変更点（小説版 全33章の同期・Season 3 & 4 全面書き下ろし）

`v1030`（`1.030.481926`・公開済み `bd9e3ba3`）をベースに、ゲーム内小説 `data/novel_jp.json`（全33章）と `docs/` の小説4本（`pincer_tactics_novel_season1.md`〜`season4.md`）を **v1030 本編（`CHAPTERS` の `events`／`afterEvents`・`str_jp.json`）＋ `CHARACTERS.md` v3** に全面同期した。ゲーム本編のロジック・台詞・画像・`data/str_jp.json` は v1030 とバイト一致（無変更）。

- **Season 1・2（プロローグ＋Ch1〜16）**：旧草案の STALE 台詞を v1030 本編台詞へ差し替え、v1030 で厚く戻した章末 `afterEvents` を反映。カイト「俺」→「僕／です・ます」等、口調を `CHARACTERS.md` v3 に統一。v1030 本編台詞 **646行** を逐語で収録。
- **Season 3（Ch17〜24・全8章）**：全面書き下ろし。v1030 本編台詞 **643行**（Ch17〜20＝270行／Ch21〜24＝373行）を `events`／`afterEvents` の順に逐語収録。崖下のエルンの点呼（Ch21）、アルノの名乗り（Ch23）、七つの言葉（Ch24）などを山場として描写。
- **Season 4（Ch25〜32・全8章）**：全面書き下ろし。v1030 本編台詞 **801行**（Ch25〜28＝378行／Ch29〜32＝423行・Ch31 W4 `defeatEvents` 8行を含む）を時系列で逐語収録。酒場・焚き火の閑話（Ch25・Ch31）、古竜戦の救出（Ch31 W4）、憑依ドラン（Ch31 W5）、名なしの王と最後の点呼（Ch32）まで。
- **全33章合計 246,963字**（`novel_jp.json` 891,981 B・33エントリ）。v1030 本編台詞 全 **2,090行** を逐語カバー（欠落0・順序ミスマッチ0）。
- **挿絵 `img` ブロック 112件**（file 56・bg 56）を維持。`file`／`bg`／`caption` の値は旧版と完全一致（新構成に合わせ位置のみ再配置）。
- 禁止語10語（ダメージ・薪・ターン・WAVE・ボス・HP・ステージ・セブンナイツ・アイゼン・ダラン）0件、`【挿絵` 0件、口調違反 0件（全33章）。

### 1. 章タイトル（v1030 本編に同期・Ch17〜32）

| idx | 章タイトル |
|---:|---|
| 17 | Chapter 17「墓標に名を返す」 |
| 18 | Chapter 18「焼き尽くさない炎」 |
| 19 | Chapter 19「凍てつく海峡の足跡」 |
| 20 | Chapter 20「雷鳴る空の玉座」 |
| 21 | Chapter 21「竜の断崖の盟約」 |
| 22 | Chapter 22「灰の回廊、罪の重さ」 |
| 23 | Chapter 23「光の王城、最後の試練」 |
| 24 | Chapter 24「禁じられた門、七つの言葉」 |
| 25 | Chapter 25「折れた剣の酒場」 |
| 26 | Chapter 26「古代の森、二つの石碑」 |
| 27 | Chapter 27「竜墓の下、不死の泉」 |
| 28 | Chapter 28「記録の塔、色欲の記録」 |
| 29 | Chapter 29「禁書庫、暴食の知恵」 |
| 30 | Chapter 30「太陽の丘、傲慢の刻」 |
| 31 | Chapter 31「崩壊の記憶の回廊、名は預かる」 |
| 32 | Chapter 32「先代の最後の願い」 |

### 2. 変更ファイル（9ファイル）

| ファイル | 変更前（v1030） | 変更後（v1031） | 内容 |
|---|---:|---:|---|
| `index.html` | 2,879,419 B | 2,879,419 B | 版・キャッシュ更新5行のみ |
| `sw.js` | 3,591 B | 3,591 B | `CACHE`・`BUILD_NO` 2行のみ |
| `data/novel_jp.json` | 804,219 B | **891,981 B** | 全33章 同期（33エントリ・img 112件） |
| `docs/pincer_tactics_novel_season1.md` | 174,218 B | **165,179 B** | プロローグ＋Ch1〜8（57,591字） |
| `docs/pincer_tactics_novel_season2.md` | 215,380 B | **175,800 B** | Ch9〜16（59,742字） |
| `docs/pincer_tactics_novel_season3.md` | 155,036 B | **191,154 B** | Ch17〜24 合体版（65,022字） |
| `docs/pincer_tactics_novel_season4.md` | 138,230 B | **220,034 B** | Ch25〜32 合体版（74,864字） |
| `docs/RELEASE_NOTE_1.031.739204.md` | - | 新規 | 本ファイル |
| `docs/RELEASE_NOTES.md` | 249,794 B | 256,477 B | 先頭に 1.031 を追記 |

- `season3_part1`／`season4_part1`／`season4_part2` はリポジトリへ含めない（合体版4本のみ配置）。

### 3. 版メタデータ・キャッシュ

- `index.html`（差分5行のみ）：
  - `GAME_VERSION = '1.031.739204'`
  - `BUILD_NO = 1031`
  - `_I18N_VERSION = '1.031.739204'`（コメントの `?v=` も同期。`data/str_jp.json` は無変更）
  - 小説読込 `fetch('data/novel_jp.json?v=1.018.492731')` → `?v=1.031.739204`（旧キャッシュを読ませないため必須）
- `sw.js`（差分2行のみ）：`CACHE = 'terra-tactics-ex-1.031.739204'`・`BUILD_NO = 1031`。`commands.html` 除外行・`/data/` ガードは維持。
- **無変更（v1030 とバイト一致）**：`data/str_jp.json`（904,778 B・sha256 `59badb31bebabbbd7cdf413d5434075543323e382e477f7a1e266d0e93843760`）・`commands.html`（49,924 B）・`assets/b0192b7307c3389b.webp`（58,892 B）・`docs/DIALOGUE_LATEST_*_v1030.md` ほか既存 `docs/`。

### 4. 検証（push 前）

- QuickJS 構文エラー0（`index.html` インライン `<script>` 全本＋`sw.js`。環境に Node.js がないため `node --check` は未実施）
- `<div>` 開閉 **403/403**、`data:image/` 1件不変
- `data/novel_jp.json` JSON パース OK・エントリ数 **33**（`gate` 0〜32 連番）・`img` **112件**（`file`/`bg`/`caption` 旧版一致）
- 全33章の v1030 台詞 2,090行 逐語カバー（欠落0・順序ミスマッチ0）・`check_s4b.py` 検証 `RESULT: OK`（禁止語・口調・docs 一致）
- `index.html` に `data/novel_jp.json?v=1.031.739204` を確認、`sw.js` に `commands.html` 除外・`/data/` ガード残存を確認

### 5. 要確認メモ（小説側・今回未変更）

- 挿絵キャプションは旧版（12-28）のまま維持（一部は新章の内容とズレ。例：Ch17 intro「麦の荷車が来ない — クロスウェイ」）。`file`/`bg`/`caption` は不変指示のため差し替えず。
- 本編側の参照漏れメモ（小説では v1030 文と地の文で補完）：Ch18 W5 `afterEvents` の s8002/s8003 欠落、Ch19 W1 の s8021 未使用、Ch23 W2 before s8479「ブルーノさん」旧名残り（本編は「シュタルク」表記が主流）。
- Ch31 W4 のジークフリート台詞「その竜、俺が斬る！」と地の文「槍の一閃」の武器表記（Gemini レビュー指摘 B-1・小説は v1030 準拠）。

※この版は公開済みです（木村さんの承認を得て公開しました）。

## 1.030.481926（2026-12-29、Pickleが修正）

- ※この版は公開済みです（木村さんの承認を得て公開しました）。

## 変更点（Season 1・2 ペラペラ章末8章の `afterEvents` 厚み復帰）

`v1029`（`1.029.628473`・公開済み `87de28b7`）をベースに、Season 1・2 で「2〜4行で暗転してペラペラ」になっていた **章ラストの `afterEvents` 8章** を、`v1028` の元の豊かな掛け合い（＋必要最小限の新規繋ぎ）で **8〜12行** に厚くした（木村さんの承認を得て公開済み）。`v1029` の全内容（Gemini フルリライト全32章・f36 アルノ解放・厳選復帰 2,026行・`afterSceneBg` 127 WAVE・`sw.js` の `commands.html` 除外と `/data/` ガード）はそのまま維持。`data/novel_jp.json`・`assets/` は v1029 とバイト一致（無変更）。Ch16〜32 は1行も触っていない。

### 1. 対象8章（ビフォー／アフター行数）

| 章 | WAVE | タイトル | v1029 | v1030 |
|---|---|---|---:|---:|
| Ch1 | W7 | FINAL BOSS: 終焉竜バハムート | 2 | **12** |
| Ch2 | W6 | 説得 ― 楔を守る者 | 2 | **11** |
| Ch3 | W7 | 竜墓の守護者 | 2 | **12** |
| Ch9 | W6 | 記録の守護者 | 4 | **10** |
| Ch10 | W6 | 名を失った守り手 | 4 | **11** |
| Ch13 | W6 | 記録の影 | 4 | **10** |
| Ch14 | W6 | 旧円卓の残響 | 3 | **11** |
| Ch15 | W6 | 向こう側の門番 | 4 | **12** |

- **Ch1 W7（バハムート戦後・+10行）**：倒した直後の安堵（スズ「やった……！ やったね！ あんなに大きかったのに、もう動かないよ！」／カイト「手応えは、ありました。でも……なんだか、手のひらをすり抜けたみたいな感じがします。」／ミリアの手当て）→ レンの観察「待って。倒れた竜の輪郭が、煙みたいにほどけていくよ。」→ 既存の ヴァルハルト「よくやった。だが今のは封印から漏れた分身だ。本体はまだ奥にいる。」／ミリア「あれが本物じゃないんですか！？」→ スズ「えっ、分身だったの！？ 本体はどれだけ大きいの……！」／レン「封印の紋は欠けた円だったろう。……あの隙間から、本体の影が入り込んだんだね。」→ ヴァルハルト「ああ。楔が緩めば、影はいくらでも溢れる。ここで止めねば、村まで影が届く。」→ カイト「なら、楔を閉じ直しに行きましょう。奥へ。ヴァルハルトさん、案内してください！」→ ヴァルハルト「……行け。俺が道を開く。お前たちの剣は、悪くなかった。」→ カイト「ありがとうございます！ 村に漏れる前に、必ず終わらせます！」（新規10行・仲間の掛け合いを全員分）。
- **Ch2 W6（ガルバン戦後・+9行）**：新規9行。既存「回想はここまでだ」→ カイトの安堵 → 既存「お前たちが見たのは十数年前の私だ。逃げた務めに戻る。同行させてくれ。」→ **ヴァルハルトの想い**「師よ。俺はあの朝、あなたと袂を分かった。……手を伸ばせなかったことを、ずっと悔いてきた。」→ ガルバン「ヴァルハルト。……お前は槍を捨てなかった。それでいい。私の始末は、私がつける。」→ ミリアの気遣い → ガルバン「心配するな。名を呼ばれて、肩の荷が下りた。……槍なら、まだ振れる。」→ スズ「よかったあ！ ガルバンさんが仲間なんて、百人力だよ！」→ レン「楔に呑まれかけても、名を呼べば戻る。……騎士団の言い伝え、本当だったんだね。」→ ガルバン「私の務めは、まだ終わっていない。楔の見張りを、今度こそこの手で果たす。……行こう、お前たち。」→ カイト「はい、ガルバンさん！ みんなで、封印を閉じ直しに行きましょう！」（章エンディングの「楔は三つ」は先取りしない）。
- **Ch3 W7（竜墓・章末・+10行）**：新規10行。既存 守護者「……竜墓の心臓を授けよう。大切に預かれ。」／カイト「ありがとうございます。必ず封印を閉じ直すために使います！」→ ナギ「守護者様……ありがとうございます。うちが保証したとおり、この方々は約束を守ってくださいました。」→ レン・ミリア・スズの心臓への反応 → ヴァルハルト「心臓は俺が運ぼう。……それより、守護者の言葉だ。鞘を持つ者に会えば家名が分かる、だったな。」→ カイト「隠された家名……。僕に、知らない名前があるんですか。」→ **ナギ同行の決意**「守護者様。うちも、心臓の行く末を見届けるために同行させてください。竜墓の巫女として、最後まで見届けたいのです。」→ カイト「お願いします、ナギさん！ 一緒に、封印を閉じ直しましょう！」→ ガルバン「船を急ぐぞ。……故郷の空が、気になる。」→ カイト「はい！ 帰りましょう、みんな！」（章エンディングの狼煙は先取りしない）。
- **Ch9 W6（記録の守護者・4→10行）**：`v1028` から カイト「扉の先……。竜墓の底の、あの扉なのか」／セドリック「私はこれまで、過去の記録を守ることだけを役目としてきた。……これから起きることも、私自身が記録に残したいんだ。」／セドリック「ああ。私は、空席の隣に立つ。名が帰る日まで、記録し続けるために」／セドリック「名の記録なら、アステルに多く残っている」／カイト「扉を開ける前に、預けられた名のことを知りたい。次は学術都市アステルで調べよう」を復帰＋新規1行（モルガナ「空席の主は、扉の先へ。……預けられた名が帰る日まで、私たちも記録を追いましょう。」）。v1028 の「分かったのは…」おさらい行は不採用。
- **Ch10 W6（名を失った守り手・4→11行）**：`v1028` から セドリック「消えた名は、破られたのではない。薄くなって、どこかへ引かれているような消え方だ。空席の銘の名も、同じだったのかもしれない」／スズ「あ、鐘が鳴った。一回だけ。扉を叩くみたいな音」／モルガナ「誰も撞いていないのに、ですわね。…」／カイト「次は鉄火町アンヴィルだ。工房跡で、名簿と鐘の記録を調べよう」を復帰＋テッサ・レン・スズの新規3行。**※v1029 で「ありがとうございます」(s7180) が カイト「一緒に来てください」(s7175) より前に出ていた噛み合わない順序を、[テッサ「仲間に加えてください」→カイト「一緒に来てください」→テッサ「ありがとうございます」] へ並べ替え（行の入れ替えのみ・本文は不変）**。
- **Ch13 W6（記録の影・4→10行）**：v1028 の元の afterEvents は5行（うち1行はおさらい口調、1行は既存カイト行とほぼ同文）のため、新規6行を追加（セドリック「禁書庫の記録は無傷だ。……影に呑まれても、書かれた名は消えなかった。名芯とは、やはり違う。」／テッサ「『旧王都アルビオンの庫』……」／レン「旧王都アルビオンは、カイトの父が姿を消した場所だね。……」／ミリア「カイトさん……。無理はしないでくださいね。皆で行きますから。」／セドリック「最初の円卓の一人が、何を守ろうとしたのか。……続きの記録を、私も一緒に読む。」／スズ「うん！ はやく次の記録、見に行こう！ ……本を元の棚に戻してからね！」）。
- **Ch14 W6（旧円卓の残響・3→11行）**：`v1028` から 冒頭3行（カイト「残響が、頭を下げた。……守りは終わった、ってことか」／ヴァルハルト「ああ。忘れ物は、資格ある者に渡った。父上の命令は、果たされた」／ガルバン「門の外まで、静かになった。……王の忘れ物は、無事だったか」）と ヴァルハルト「次は竜墓の底の扉だ。父上の痕跡が指す先を、兄弟で確かめに行こう」を復帰、ガルバン「私は門の外で待つ者として、見届ける。……頼んだぞ。」と新規3行（カイトの応答・ヴァルハルト「師よ。……必ず、父上の手がかりを持って戻る。」・カイト「お待ちください、ガルバンさん。……父の手がかり、今度こそ持ち帰ります。」）。
- **Ch15 W6（向こう側の門番・4→12行）**：`v1028` から 門番「……鎮まった。灯も、消えていない。お前たちは、名前を守りながら戦えるのだな」／カイト「門番、あんたは敵じゃなかった。帰れない人たちが、霧の中で消えないよう守ってきたんだな」／アルノ「カイトさん。……今、すぐ振り向けた。私を呼んだのだと、分かった」を復帰＋新規5行（門番「ああ。我らは、名を芯にされ、こちら側に残された者だ。……楔を奪うためではない。帰り道を開くためだった。」／アルノ「……私にも、名前があるはずなんだ。呼ばれれば、こんなに早く振り向ける。……その名で、呼ばれたい。」／モルガナ「空席の前で、全員が呼び合い続ける。……それが、この方々を帰す形になるのですわね。」／ヴァルハルト「円卓の丘へ戻るぞ。灯を絶やさず、帰り道を開けてやろう。」／アルノ「はい。……皆さんと一緒に。私の名前も、帰り道のどこかにあるはずだから。」）。

### 2. キー運用（`data/str_jp.json`）・口調

- **既存の未使用本編キーのみ再利用**：未使用キー **57件**（`s10194`〜`s10138`・v1029 で未参照だった旧本編キー）へ本文を書き込み（新規の繋ぎ **47行**／v1028 の転記 **8行**（キーが Gemini 文に転用されていたため）／v1028 本文の切り出し **2行**）、さらに v1029 でも未使用のまま残っていた v1028 のキー **7件**（`s7090`・`s7092`・`s7093`・`s7177`・`s7183`・`s7581`・`s7676`）をそのまま参照。**追加行 計 +64行（2,026行 → 2,090行）**。
- `str_jp.json` は **キー数 9,885 不変・非文字列0**、変更は上記57キーのみ（他 9,828キーは v1029 とバイト一致）。既存参照キーの値は1件も書き換えていない（他参照キー無傷）。`s\d{4}` の生キー値 0。
- 口調は `CHARACTERS.md` v3 準拠（カイト＝僕／です・ます、ヴァルハルト＝俺／〜だ、ガルバン＝私／〜だ、モルガナ＝〜ですわ、テッサ＝です・ます、アルノ＝私／〜なのだ・〜たい、ナギ＝うち／です・ます、スズ・ミリア・レン各口調）。新規行に「ターン／WAVE／ボス／ダメージ／HP／ステージ／薪／セブンナイツ／アイゼン／ダラン」**0件**、おさらい口調（おさらい／整理いたします／分かったのは）**0件**、テッサの時刻表現は**6回のまま**（新規0件）。新規行の `……` は 42/57（v1028 本来の余韻の範囲）。

### 3. 版メタデータ・ファイル

- `GAME_VERSION = '1.030.481926'`・`BUILD_NO = 1030`・`_I18N_VERSION = '1.030.481926'`（＋コメントの `?v=`）。
- `sw.js`：`CACHE = 'terra-tactics-ex-1.030.481926'`・`BUILD_NO = 1030`（版名/ビルド番号以外 v1029 とバイト一致、`commands.html` 除外行・`/data/` ガード維持）。
- 新規アセットなし（`assets/b0192b7307c3389b.webp` のみ・v1029 と同一）。`data/novel_jp.json` は v1029 とバイト一致（無変更）。
- `index.html` の差分は **12行のみ**（版4行＋8章の `afterEvents[該当WAVE]` 8行）。他は v1029 と完全一致。
- **変更ファイル**：
  - `index.html`：2879419 B（v1029 2,877,887 B）／sha256 `ac280791dadd5bc4d1215021cad859d2b9754fd74789744b8432bb3689c4922a`
  - `sw.js`：3591 B／sha256 `d1e94bc7e42a946a9463c3aac5dad40d6a8ef95132e4262ff911397d8faf1cfd`
  - `data/str_jp.json`：904778 B（v1029 905,371 B）／sha256 `59badb31bebabbbd7cdf413d5434075543323e382e477f7a1e266d0e93843760`
  - `data/novel_jp.json`：804219 B（v1029 とバイト一致）／sha256 `9801a9cd68b2c95093f4e9b47d8f8f0b78a345698f3915e3487a6934a6ba3bf1`
  - `assets/b0192b7307c3389b.webp`：58,892 B（v1029 と同一）
  - `RELEASE_NOTE_1.030.481926.md`（新規）／`RELEASE_NOTES.md`（先頭追記）

### 検証（`verify_1030.py` 61項目 ALL OK）

- **QuickJS 構文エラー0**（インライン script 3本＋`sw.js`。**Node.js 不在のため `node --check` 未実施**）。
- **静的差分**：`CHAPTERS` の差分は上記8セクションの `afterEvents` のみ（`events`・`waves`・タイトル・`introText`／`endingText`・`endingTitle`・`afterSceneBg` 127 WAVE は v1029 と完全一致）。Ch16〜32・Ch8 など保護対象は不変。`<div>` **403/403**、`data:image/` 1件不変、`closeSettings`「閉じる」ボタン健在、`sw.js` 差分は版2行のみ、`novel_jp.json`・`assets/` 不変。
- **動的解決**：`storyEventSupport`／`storyAfterEventSupport`／`s4SpecLines` を実関数で実行し、全32章・全183 WAVE **2,090行**（before＋after＋defeat）が欠落・`undefined`・空話者・生キー `s\d+` 0で解決（追加8章は 12/11/12/10/11/10/11/12行、話者名も全て解決）。
- **`afterSceneBg`**：127 WAVE すべてが背景 `src` に解決（v1029 と同一表）。追加8章の該当WAVEも `'stage'`／既存キーで従来どおり暗転背景が出る（Ch1 W7・Ch2 W6・Ch3 W7＝`stage`、Ch9 W6 `wave_ch28_w5`、Ch10 W6 `wave_ch25_w5`、Ch13 W6 `wave_ch29_w3`、Ch14 W6 `intro_ch22`、Ch15 W6 `wave_ch27_w3`）。
- **禁止語・口調**：全解決行に禁止語 0・おさらい口調 0・時刻表現6回のまま。

### 付記：Ch4・Ch5・Ch6・Ch7 章末の確認（今回は未変更・報告のみ）

Ch4〜7 には `afterEvents` は未設定だが、章末の会話は**スクリプト直書きで十分厚い**ことを確認（触っていない）：

| 章 | 章末の会話 | 行数（セリフ） | 備考 |
|---|---|---|---|
| Ch4 | W7 `chapterIndex===3 && waveIndex===6`（`s4761`〜） | 4＋11＝**15行** | 2段構成（心臓→バハムート変身の前後） |
| Ch5 | W7 `chapterIndex===4 && waveIndex===6`（`s4969`〜） | **15行** | 残滓引っぺがし＋ヴァルハルトの約束 `s6433` |
| Ch6 | W7 `chapterIndex===5 && waveIndex===6`（`s5309`〜`s5319`・`s5208`） | **11行** | 使者のHP1停止→退場の会話 |
| Ch7 | W7 `chapterIndex===6 && waveIndex===6`（`s6075`〜） | **10行** | 残滓の竜を封印へ還す |
| Ch7 | W6 竜墓の最奥・扉の前＝扉の儀式（`doorCeremonyCheck` `s6015`〜`s6049`／`s6050`〜`s6060`） | 33＋10＝**43行** | 扉が開くまでの儀式会話 |

→ いずれも薄い箇所は見当たらず、Ch4〜7 への追加は不要と判断（`afterEvents` への追加は今回行っていない）。

※この版は公開済みです（木村さんの承認を得て公開しました）。

## 1.029.628473（2026-12-29、Pickleが修正）

- ※この版は公開済みです（木村さんの承認を得て公開しました）。

## 変更点（Gemini フルリライト全32章の本編反映＋ f36（アルノ）の Ch23 クリア連動 名前・図鑑プロフィール解放）

`v1028`（`1.028.491726`）をベースに、**① f36（名なしの射手）の Chapter 23 クリア連動 名前・図鑑プロフィール解放**、**② Gemini フルリライト全32章（318セクション・810セリフ）の本編反映**を実装した（木村さんの承認を得て公開済み）。`v1028` の全機能（`afterSceneBg` 127 WAVE・Ch23 上下土壁・2段崖3行化・3段崖・Season 3 全7領主＆腹心ギミック・`sw.js` 除外＆ガード）は維持。`data/novel_jp.json` は無変更。

- **f36 アルノ解放**：共通口 `charDisplayName(c)` を新設し、`chapterCleared(23)` かつ `c.name === '名なしの射手'` のときだけ「アルノ」表示（`dispName`／`guestDisplayOf`／会話話者名／図鑑グリッド／編成リスト・詳細／カットイン）。`c.name` は書き換えず、カスタム名は優先。`CHAR_PROFILE_STAGES.f36` に Ch23 クリア後の新プロフィールを追加（Ch23 前は従来どおり「名なしの射手」＋旧プロフィール）。
- **Gemini リライト全32章**：318セクション・810行（before 544／after 234／分岐 31／強制敗北 1）を `CHAPTERS` の `events`／`afterEvents`／Ch31 W4 `defeatEvents`／`storyEventSupport` 3分岐（Ch3 W6・Ch5 W3・Ch7 W4）へ反映。章 `introText`／`endingText` も Gemini 章導入・章結末へ（Ch23 導入は「ブルーノ（シュタルク）」→「ブルーノ」表記）。**Ch8 W7 (after) 5行を新設**。`afterSceneBg` 127 WAVE は完全維持（camp 6・tavern 2 とも整合）。`str_jp.json` は本編専用キー810件を再利用（806キー文言変更＋4同文）・新規キー追加0・他参照キー不変・キー数 9,885 不変。禁止語0件・`……` 26/810・時刻表現6回。
- **追記（2026-12-29、Pickleが修正・アニキ指示 `#15014`・`#15038`）**：**Ch31 W4 強制敗北イベント（`defeatEvents`）にジークフリート（`n20`）＆ルアナ（`n21`）の救出掛け合い8行を復帰**し、山場4箇所（Ch8 W5 抜剣の儀式＆W7 after ／ Ch23 W5 after アルノ名乗り ／ Ch31 W4 ／ Ch32 W4 after「ドランを呼ぶ」＆W6 after「最後の点呼」）にタメ・体温・余韻を +4〜6行ずつ追加（`str_jp.json` は未使用旧本編キー28件を再利用＋既存4行を加筆、キー数 9,885 不変。**公開済み**）。
- **追記（2026-12-29、Pickleが修正・アニキ指示 `#15057`・`#15070`・`#15080`）**：**焚き火 `'camp'` 6箇所（Ch17 W5／Ch19 W5／Ch20 W5／Ch21 W6／Ch22 W5／Ch24 W5）・酒場 `'tavern'` 2箇所（Ch25 W2・W5）のホッコリ閑話と、削られすぎていた仲間キャラ（エルン Ch21 通信・Ch23 帰還、アルノ、ヒルダ、テッサ〔時刻連呼は6回のまま〕、スズ、ミリア、レン、七領主）の大事な登場・掛け合いを `v1028` から厳選復帰**した（`CHAPTERS` 219セクションに +1,225行・重複3行整理。804行→2,026行、キー数 9,885 不変・変更は未使用キー209件のみ・禁止語0・薪0・時刻6のまま。**山場4箇所は1行も触らず不変。木村さんの承認を得て公開済み**）。
- **詳細**：`RELEASE_NOTE_1.029.628473.md` を参照。
- **検証**：QuickJS 構文0エラー／全32章・183 WAVE の行解決810/810（欠落・undefined・生キー0）／Gemini md と再構成一致810/810／f36 切替テスト OK／`loadWave` 回帰82 WAVE×5シード異常0／`<div>` 403/403／`data:image/` 1件不変。

## 1.028.491726（2026-12-29、Pickleが修正）

- ※この版は公開済みです（木村さんの承認を得て公開しました）。

## 変更点（戦闘後会話の「暗転→焚き火／酒場／既存背景」演出＋セリフ口調統一 5fe23799 の反映）

`v1027`（公開済み `1.027.853921`）をベースに、**全章の戦闘後会話（`afterEvents`）で「暗転→シーン背景」を出す演出**を組み込み、あわせて **`5fe23799` のセリフ口調統一（本編 +309/-309・修練 +332/-332＝計641行の1対1置換）** を `data/str_jp.json` へ丸ごと反映した（木村さん承認 `#14691`・`#14717`・`#14754`・`#14810`）。`v1027` の全内容（Ch23 上下土壁・2段崖3行化・3段崖・Season 3 全7領主＆腹心ギミック・`sw.js` の除外＆ガード）はそのまま継承。`data/novel_jp.json` は v1027 とバイト一致（無変更）。

### 1. 戦闘後会話のシーン背景（`afterSceneBg`）

- **指定の持ち方**：`CHAPTERS[ch].afterSceneBg = { "<WAVE index(0始まり)>": "<値>" }` の章別表を新設（`events`／`afterEvents` と同じWAVEキー形式）。計 **27章・127 WAVE** に設定。
- **値の解決（`resolveAfterSceneBg(mode, chIdx, waveIdx)`）**：
  - `'camp'` → **新規** `assets/b0192b7307c3389b.webp`（焚き火の夜・960×540・58,892 B。`downloads/bg/camp_night.webp` と同一）
  - `'tavern'` → **既存流用** `STAGE_BG_ART.intro_ch25`（`assets/df885f17e8e99183.webp`・折れた剣の酒場・店内・600×1200）。新規ファイルは追加していない
  - `'stage'` → そのWAVE自身のスプラッシュ背景（`STAGE_BG_ART['wave_chN_wM']`）。無ければ `STAGE_ART[waveIdx]`、範囲外は `STAGE_ART` の末尾（Ch1 W7 用）。`storyWaveBgArtFor(chIdx, waveIdx)`
  - それ以外の文字列 → `STAGE_BG_ART[key]` に実在するキーのみ採用（未知キーは null＝背景なし）
  - `afterSceneBgOf(chIdx, waveIdx)` が表を読む共通口。
- **演出（`showStorySceneBg` / `hideStorySceneBg` / `storySceneBgReset`）**：
  - `#story-bg-layer`（`#board-container` の内側・`position:absolute`・JSでビューポート全体を覆う left/top/width/height を計算・`z-index:25`・`pointer-events:none`）を追加。会話バナー（popup-layer の z30）は背景より前面のまま、盤面・ヘッダー・フッターは背景の下に隠れる。
  - **0.4s で暗転**（`#story-bg-black` opacity 0→1）→ 画像を読み込んで `#story-bg-img`（`object-fit:cover`）を表示（0.45s）→ 黒を晴らす（0.4s）。会話終了時に 0.4s フェードアウト（`.is-out`）して `storySceneBgReset()` で完全解除。
  - **焚き火（`'camp'`）は CSS だけの暖かな炎の明滅**：`#story-bg-glow` に `radial-gradient` を重ね `storyBgFlicker`（2.8s・`mix-blend-mode:screen`）。**酒場（`'tavern'`）も控えめな暖炉／ランタンの揺らぎ**（3.6s）。
  - 背景表示中は盤面の環境光を `clearBoardAmbience()` で消し、終了時に `updateBoardAmbience()` で戻す。
  - **クリーンアップ**：`storyAfterEventSupport` を `try { await playStageEventLines(lines) } finally { await hideStorySceneBg() }` で包み、エラー時も必ず解除。さらに `loadWave`／`openFormation`／`showEndingSplash` の入口で `storySceneBgReset()`（進行中のフェードも `_storySceneBgSeq` で打ち切り）。`before` 会話（`storyEventSupport`）は無変更＝従来どおり背景なし。
- **新規追加した DOM**：`<div id="story-bg-layer">` ＋ 内側に `<img id="story-bg-img">`／`<div id="story-bg-dim">`／`<div id="story-bg-glow">`／`<div id="story-bg-black">`（`<div>` は +4 開き／+4 閉じ、`index.html` 全体で 403/403）。
- **新規 CSS**：`#story-bg-layer`〜`#story-bg-glow`／`.is-black`／`.is-shown`／`.is-out`／`.bg-camp`／`.bg-tavern`／`@keyframes storyBgFlicker`（すべて `1.028 (Pickleが修正)` コメント付き）。

### 2. `afterSceneBg` 選定結果（計127 WAVE・実テキスト目視で選定）

| 分類 | 件数 | 設定先 |
|---|---:|---|
| 焚き火・野営・夜の休息（`'camp'`） | 6 | 新規焚き火 WebP |
| 酒場（`'tavern'`） | 2 | 既存 `intro_ch25` |
| 既存 `STAGE_BG_ART` キー直接指定 | 57 | 記録庫・書庫・禁書庫／街・集落／工房・炉／緋の洞窟／王城・玉座・円卓・空席／地下・墓所・洞窟／酒場外観 ほか |
| `'stage'`（そのWAVEの背景を暗めに流用） | 62 | 章の舞台が続く会話（Ch1/2/3 章末、Ch18/19/20/21/22/23、Ch26〜32 など） |
| 未設定（戦場のまま） | 3 | Ch17 W4（均衡の試練→W5へ直結）・Ch21 W5（ジェイブ登場の土壇場）・Ch32 W5（元凶降臨→W6へ直結） |

- **`'camp'`（6件）**：Ch17 W5（「丘の麓でたき火を囲んだ。ヒルダの鍋から、塩と干し肉の匂い」）、Ch19 W5（「凍土の岩陰でたき火を囲んだ。フリーレン一行も同じ火のそば」）、Ch20 W5（「嵐が去った草原で、フェルンが温かいスープを作った」）、Ch21 W6（「崖の下まで下り、焚き火を囲んだ」）、Ch22 W5（「夜風が灰を洗い流した。ヒルダが鍋を火にかけ」）、Ch24 W5（「門の前で、フリーレン一行も交えてたき火を囲んだ」）。
- **`'tavern'`（2件）**：Ch25 W2「酒場の店内」（メリオダスが店主）、Ch25 W5「憤怒の試練」後の酒場裏の石碑→店（「一杯は奢るよ」「俺も酒場の匂いが嗅げたぜ」）。Ch25 W1「酒場前の街道」は既存 `wave_ch25_w2`（夕暮れの酒場の外観）を指定。
- **既存キー指定の主な例**：
  - 記録庫・書庫・禁書庫：Ch9 W1/W2/W3/W6（`wave_ch28_w1/w6/w2/w5`）、Ch13 W1〜W6（`wave_ch29_w1/w2/w4/w5/w3` ＋W4 `wave_ch28_w1`）、Ch10 W4/W5（`wave_ch20_w3`／`wave_ch28_w2`）、Ch14 W2（`wave_ch20_w5`）
  - 街・集落：Ch10 W1（`wave_ch25_w3`）、Ch10 W2（`wave_ch17_w5`）、Ch10 W6（`wave_ch25_w5`）、Ch11 W1（`wave_ch17_w5`）、Ch15 W3（`wave_ch25_w3`）
  - 工房・炉：Ch11 W2/W6（`wave_ch18_w5`）、Ch11 W3/W5（`wave_ch18_w6`）、Ch11 W4（`wave_ch18_w4`）
  - 緋の洞窟・灰の祭壇：Ch12 W1（`wave_ch4_w7`）、W2（`wave_ch2_w3`）、W3（`wave_ch2_w4`）、W4（`wave_ch2_w2`）、W5（`wave_ch2_w6`）
  - 王城・玉座・円卓・空席・門：Ch9 W4（`intro_ch17`）・W5（`wave_ch32_w3`）、Ch14 W1（`wave_ch25_w6`）・W3（`wave_ch24_w2`）・W4（`wave_ch24_w4`）・W5（`wave_ch24_w3`）・W6（`intro_ch22`）、Ch16 W1（`intro_ch32`）・W2/W5（`wave_ch32_w3`）・W3（`intro_ch22`）・W4（`wave_ch22_w5`）、Ch24 W1/W4（`wave_ch24_w2`）・W2（`wave_ch24_w4`）・W3（`wave_ch24_w3`）、Ch25 W3（`wave_ch31_w3`＝燃える王城の夜の記憶）・W4（`wave_ch24_w3`）、Ch25 W1（`wave_ch25_w2`）
  - 地下・墓所・洞窟：Ch15 W1（`wave_ch27_w1`）・W2（`wave_ch27_w2`）・W6（`wave_ch27_w3`）・W4（`wave_ch32_w1`）・W5（`wave_ch22_w1`）、Ch17 W1（`wave_ch27_w1`）・W2（`wave_ch31_w1`）・W3（`wave_ch27_w3`）、Ch18 W3（`wave_ch17_w3`＝川に架かる橋）
- **`'stage'`（62件）**：Ch1 W7／Ch2 W6／Ch3 W7、Ch18 W1,W2,W4,W5（W5 は `wave_ch18_w5`＝暖炉のある室内＝薬草部屋に合う）、Ch19 W1〜W4（`wave_ch19_w1〜w4` の港・帆船・海辺の市場街）、Ch20 W1〜W4、Ch21 W1〜W4、Ch22 W1〜W4、Ch23 W1〜W5、Ch26 W1〜W5、Ch27 W1〜W5、Ch28 W1〜W5、Ch29 W1〜W5、Ch30 W1〜W5、Ch31 W1,W2,W3,W5、Ch32 W1〜W4,W6（W6 は `wave_ch32_w6`＝丘の上の宴）。
- **焚き火について**：既存 `STAGE_BG_ART` に焚き火入りの絵は `wave_ch30_w6`（夜の太陽の丘・石碑と焚き火）があるが、石碑と剣が主役の太陽の丘専用の絵なので汎用の `'camp'` には使わず、新規の焚き火 WebP 1枚を追加した（既存 `STAGE_BG_ART` の他キーは照合済み・汎用の焚き火の夜背景は無し）。

### 3. `5fe23799` セリフ口調統一の反映（`data/str_jp.json`・計641行）

- 元 `DIALOGUE_LATEST_CH1_32_v1027.md` ↔ 新 `DIALOGUE_LATEST_CH1_32_v1027_5fe23799.md` の行番号1対1差分 **+309/-309** を、`CHAPTERS` の `events`／`afterEvents`／強制敗北イベント／`storyEventSupport` 直書き分岐のキーへ厳密マッピングして `data/str_jp.json` の309キーを置換。
- 元 `DIALOGUE_LATEST_DISCIPLINE_v1027.md` ↔ 新 `DIALOGUE_LATEST_DISCIPLINE_v1027_5fe23799.md` の差分 **+332/-332** を、`DISCIPLINE_DIALOGUE`（キャラID・index 0〜10）309キー＋`DISCIPLINE_STORY`（修練図鑑テキスト：背景／通り名／フレーバー／影の記録）23キーへ置換。
- 同一原文の重複キー・`DISCIPLINE_LINE_GATE` の差し替え行（`※ChNクリア前は差し替え：…`）への変更は **0件**（全641行が1行＝1キーに一意対応、未適用・競合なし）。
- 検証：`data/str_jp.json` は JSON パースOK・キー数 **9,885 不変**・非文字列 **0**・変更は641キーのみ（他9,244キーは v1027 とバイト一致）。v1028 の `CHAPTERS`／`DISCIPLINE_*` ＋ `str_jp.json` から会話一覧を再生成して、`_5fe23799.md` 2ファイルの本文と **完全一致**（本編9,301行・修練5,372行）を確認。

### 4. 版メタデータ

- `GAME_VERSION = '1.028.491726'`・`BUILD_NO = 1028`・`_I18N_VERSION = '1.028.491726'`（＋コメントの `?v=`）。
- `sw.js`：`CACHE = 'terra-tactics-ex-1.028.491726'`・`BUILD_NO = 1028`（版名/ビルド番号以外 v1027 とバイト一致、`commands.html` 除外行・`/data/` ガード維持）。
- **新規アセット**：`assets/b0192b7307c3389b.webp`（焚き火の夜・58,892 B）の1枚のみ。酒場は既存 `assets/df885f17e8e99183.webp`（`intro_ch25`）を流用し新規追加なし。`data/novel_jp.json` は無変更。

### 検証（`test_1028.py` 100項目 ALL OK）

- **QuickJS 構文エラー0**（インライン script 3本＋`sw.js`。Node.js 不在のため `node --check` 未実施）。
- 設定した127 WAVE すべてで `afterSceneBgOf` → `resolveAfterSceneBg` が期待どおり解決し、参照先アセットが存在（'camp'＝新規 webp、'tavern'＝既存 `df885f17e8e99183.webp`、'stage'／既存キー＝リポジトリの `assets/*.webp`）。
- 実関数 `showStorySceneBg`／`hideStorySceneBg`／`storySceneBgReset`：暗転（`is-black` 付与→解除）→ 背景表示（`is-shown`）→ 終了でフェードアウト（`is-out`）→ `on` 解除・`img.src` 消去、環境光の消去／復帰、途中中断（リセット）で残らないこと。
- `storyAfterEventSupport` 結線：Ch17 W5（camp）で `bg-camp` 表示→終了後は完全解除、Ch25 W2（tavern）で `bg-tavern` 表示→解除、未設定の Ch17 W4 は背景レイヤーに一切触れない、`playStageEventLines` が例外を投げても `finally` で解除。
- `storyEventSupport`（before 会話）は v1027 とバイト一致（背景なしのまま）。変更関数は `storyAfterEventSupport`・`loadWave`・`openFormation`・`showEndingSplash` の4つのみ、新規関数は6つ（`storyWaveBgArtFor`／`afterSceneBgOf`／`resolveAfterSceneBg`／`storySceneBgReset`／`showStorySceneBg`／`hideStorySceneBg`）。
- **`loadWave()` 回帰：Ch17〜32 全82 WAVE × 5シード＝410回 例外0**、地形重複0・敵ID重複0・盤外敵0。
- `CHAPTERS` の差分は追加した `afterSceneBg` 表のみ（他フィールドは v1027 と同一）。`<div>` 開閉 **403/403**（v1027 の 399/399 ＋4ペア）、`closeSettings`「閉じる」ボタン健在、`data:image/` 1件不変、`data:` URL 増加0。

## 1.027.853921（2026-12-29、Pickleが修正）

- ※この版は公開済みです（木村さんの承認を得て公開しました）。

## 変更点（Ch23「鉄壁」→ 盾役の移動後に上下へ土壁＋関連セリフ修正、木村さん承認 #14498）

`v1026`（公開済み `1.026.749152`）をベースに、Ch23「光の王城、最後の試練」の旧「鉄壁」ギミック（同じ縦列に盾役が2体以上並ぶと正面からのダメージ半減・青枠ハイライト）を完全に廃止し、**盾役（`en_stoneknight` / `en_guardgolem`）が敵ターンに移動を終えるたび、その盾の上下の空きマスに既存の壊せる土壁（`type:'wall', element:'earth', hp:3`）を張る**ギミックに差し替えた。`v1026` の全内容（2段崖の崖上3行化・3段崖・Season 3 全7領主＆腹心16体ギミック・`1.024` 継承・`sw.js` の `commands.html` 除外／`/data/` ガード）はそのまま継承。`data/novel_jp.json`・`assets/` は v1026 とバイト一致（無変更）。

### 実装内容

- **旧「鉄壁」の撤去**
  - `renderDangerZones()` から `.shield-wall-column` の青枠・「鉄壁」縦列ラベル描画を削除。
  - `landHit()` から `shieldWallColumnActive(target) && attacker.y > target.y` のダメージ半減処理と「鉄壁」浮き文字を削除。
  - `shieldWallColumnXs()` / `shieldWallColumnActive()` を削除し、CSS の `.shield-wall-column` / `.shield-wall-tag` / `@keyframes shieldWallPulse` も撤去（`index.html` 内に `shieldWallColumn` / `shield-wall` の残骸0）。
- **新ギミック「盾役の上下に土壁」**
  - `isCh23ShieldWallBattle()`（`chapterIndex === 22 && !extra && endlessFloor === 0 && !tutorial`）、`isCh23ShieldUnit(enemy)`（`_shieldRole === true || presetArt === 'en_stoneknight' || 'en_guardgolem'`）、`ch23ShieldPlaceWalls(enemy)` を追加。
  - `moveEnemyAggressively()` を薄いラッパーにし、本体は `moveEnemyAggressivelyCore()` として無改変で継承。移動を終えた盾役に `_ch23WallPending` を立てる（足止め `_noMove`・凍結・魅了などで動けなかった敵は印を立てない）。
  - `proceedToEnemyTurn()` の敵ループ終了直後（`season3GatherTeleport()` の前・敵の隣接壁攻撃より前）で、`_ch23WallPending` の盾役に `ch23ShieldPlaceWalls()` を実行。全敵の行動後にまとめて張るため、張った土壁が同じフェイズの敵の移動・攻撃を邪魔せず、既存の隣接壁攻撃（`_adjPreWallsE` 対象外）でも壊されない。
  - 配置：その盾役の上 `(e.x, e.y - 1)` と下 `(e.x, e.y + size)`（size 1 は上下1マスずつ、size 2 なら幅2列ぶん）。盤外・既存地形（岩・泉・石碑・既存の壁などすべて）・生存ユニット（味方/敵）・随行がいるマスには置かない。
  - 貼り替え：各土壁に `_ch23ShieldWallBy = enemy.id` を付け、次にその盾役が張るときは**前回自分が張った土壁だけ**を撤去してから張り直す（他の壁・地形や他盾役の土壁には触れない）。1体あたり最大2枚（size 2 で最大4枚）に保たれ、盤面が埋まらない。
  - 見た目：張ったとき `showFloatingText(..., '土壁!', '#d6b47c', '13px', 900)` と `renderTerrain()`。
  - 既存の土壁（`type:'wall', element:'earth', hp:3`）そのままなので、`isBlockingTerrain`・`wallReachThrough`（弓・槍は壁越し可）・`skillCrossesWall`（魔法は越える）・`wallBetween`・`damageWall`（槌3/斧2/剣1など）・`applySkillWallDamage`・`wallAdjacencyAttacks` がすべて同じように効く＝攻撃で破壊可能。
  - Ch23 の盾役実データは W1:3体／W2:2体／W3:4体／W4:3体／W5:0体（すべて `size:1`、`_shieldRole` は Ch23 のこの12体だけ）。
- **版メタデータ**：`GAME_VERSION = '1.027.853921'`・`BUILD_NO = 1027`・`_I18N_VERSION = '1.027.853921'`（＋コメントの `?v=`）。`sw.js` は `CACHE = 'terra-tactics-ex-1.027.853921'`・`BUILD_NO = 1027`（版名/ビルド番号以外 v1026 とバイト一致、`commands.html` 除外行・`/data/` ガード維持）。

### Ch23 セリフ修正（`data/str_jp.json` 22件＋`introText`）

旧ギミック（縦一列・同じ列・半減・盾の列を外す等）に言及していた Ch23 のセリフ22件を、新ギミック（盾役は動くたび上下へ土壁を張る／横から回り込む・弓や槍で壁越しに狙う・壁を砕く）に合わせて書き換えた。`introText` も「盾を重ねる鉄壁の守りが〜」→「盾役が動くたび上下に土壁を張り、堅い守りで〜」に更新。`endingText`・waveタイトル（「鉄壁の広間」「鉄壁の騎士」）は旧ギミックへの説明がなく問題ないため無変更。`data/str_jp.json` は 9,885キー・非文字列0・変更は下記22キーのみ。

| # | キー | Before | After |
|---|---|---|---|
| 1 | `s8467` | 八時四十分。……この城の守りは、盾を重ねる陣形です。正面から叩いても減りません | 八時四十分。……この城の盾役は、動くたびに上下へ土壁を張ります。正面から向かうなら、壁を砕いてください |
| 2 | `s8468` | 石像騎士とゴーレムが盾で、銀の槍騎士が横から来るね。挟んで外す形だ | 石像騎士とゴーレムが盾で、銀の槍騎士が横から来るね。盾の上下には土壁が付くから、横へ回り込むか弓で壁越しに狙う形だ |
| 3 | `s8470` | 盾を挟んで外す。行くぞ | 盾の横へ回る。行くぞ |
| 4 | `s8471` | はあ……はあ……。あの、僕、盾の正面に立ってませんでした？　なんとか耐えました…… | はあ……はあ……。あの、僕、盾の正面で土壁を砕いてませんでした？　なんとか耐えました…… |
| 5 | `s8476` | 通路では盾が縦に重なる。銀の槍騎士も二体。……盾の列を崩すより、外す方が早いね | 通路では盾役が土壁を張ってくる。銀の槍騎士も二体。……壁は砕くより、横へ回り込む方が早いね |
| 6 | `s8478` | 石像騎士が同じ列に並んでる。正面からだと、力が半分しか通らないね | 石像騎士が盾を並べてる。動くたびに上下へ土壁を張るから、正面から突くと壁に邪魔されるね |
| 7 | `s8480` | あの、僕が正面で注意を引きます。……その間に、皆さんが横から回り込んでください | あ、あの……僕が正面の土壁を砕きます。……その間に、皆さんが横から回り込んでください |
| 8 | `s8483` | 九時二分。……大将の残滓の騎士、後列にいます。盾を外したら、一気に挟んでください | 九時二分。……大将の残滓の騎士、後列にいます。土壁を越えたら、一気に挟んでください |
| 9 | `s8484` | あたしが右の盾の裏を覗く！　カイト、正面はお願い！ | あたしが右の盾の横へ回る！　カイト、正面の土壁はお願い！ |
| 10 | `s8486` | 盾を挟んで外す。正面で受けるな。行くぞ | 盾の横へ回る。土壁は砕いて越える。行くぞ |
| 11 | `s8487` | 記録します。……盾壁は、挟撃で外すことができる、と | 記録します。……盾役は動くたび上下に土壁を張る。壁は砕くか、横から回り込めばよい、と |
| 12 | `s8489` | 鉄壁の広間だ。石像騎士が三体、縦一列に並んでる | 鉄壁の広間だ。石像騎士が三体、ゴーレムと一緒に盾を構えてる |
| 13 | `s8491` | 石像騎士が縦一列に三体。この列に正面から突っ込むと、全部半減だ | 石像騎士が三体、盾を並べてる。動くたびに上下へ土壁が付くから、正面から真っ直ぐは突っ込みにくいね |
| 14 | `s8492` | なら、列を崩すな。越える。……俺とカイトで両端から回る | なら、壁ごと越える。……俺とカイトで両端から回る |
| 15 | `s8496` | 九時十三分。……石像騎士、三体とも同じ列。挟んだ側から順に外してください | 九時十三分。……石像騎士は三体とも、動くたび上下に土壁を張ります。横から回り込んでください |
| 16 | `s8499` | 列の両端から回る。盾を外して、大将を挟む。行くぞ | 両端から回る。土壁を砕いて、盾の横を突く。行くぞ |
| 17 | `s8500` | 三体とも、外れた！　やっぱり、横からだと硬くないね！ | 三体とも、やっつけた！　やっぱり、土壁は横へ回れば怖くないね！ |
| 18 | `s8504` | 王城の塔だ。石像騎士、ゴーレム、銀の槍騎士、残滓の騎士。盾の列が残ってる | 王城の塔だ。石像騎士、ゴーレム、銀の槍騎士、残滓の騎士。盾役の土壁が厄介そうだね |
| 19 | `s8506` | 塔の盾は堅い。正面で受けるな。上から順に、列を外せ | 塔の盾は堅い。正面の土壁は砕け。横から回り込め |
| 20 | `s8514` | 九時三十五分。……ゴーレムが列を組み替えます。正面は避けてください | 九時三十五分。……ゴーレムが土壁を張り直します。正面は避けてください |
| 21 | `s8517` | 塔の盾を外して、大将を挟む。行くぞ | 塔の土壁を砕いて、盾の横を突く。行くぞ |
| 22 | `s8542` | 前衛のセラを挟んで外せ。その先に、ルディがいる | 前衛のセラを引きつけろ。その先に、ルディがいる |

`introText` Before：「白亜の光の王城では、盾を重ねる鉄壁の守りが行く手を阻む。シュタルクとザインも駆けつけ、最後の試練に挑む。城の奥で、名なしの射手の名前を映す光が待っている。」
`introText` After：「白亜の光の王城では、盾役が動くたび上下に土壁を張り、堅い守りで行く手を阻む。シュタルクとザインも駆けつけ、最後の試練に挑む。城の奥で、名なしの射手の名前を映す光が待っている。」

## 検証

- **QuickJS 構文エラー0**（インライン script 2本。Node.js 不在のため `node --check` 未実施）。
- **QuickJS 動的テスト `test_ch23_1027.py` ALL OK（211項目）**：
  - Ch23 全5 WAVE（`loadWave`→`calculateEnemyDangerZones`→`renderDangerZones`）で `.shield-wall-column` 描画 **0件**、dangerLayer の子は danger-zone のみ。
  - Ch23 W1〜W4 の実データで、全盾役が上下の空きマス（`(e.x, e.y-1)` / `(e.x, e.y+size)`）に `type:'wall', element:'earth', hp:3` の土壁を張る（期待セルと完全一致・重複0・`土壁!` 浮き文字＋`renderTerrain`）。
  - 貼り替え：盾役を動かして再実行すると前回の自分の土壁だけが消え、新しい上下へ移動。1体あたり ≤2枚・地形総数が増え続けない・他盾役の土壁は無傷（W3 実データでも確認）。
  - 置かない条件：盤外（上端 y=0 は下だけ／下端 y=9 は上だけ／左端 x=0 は上下）・味方・敵・随行・既存地形（岩・火の壁・泉）・死んだ盾役。size 2 の盾役は `y-1` と `y+size` の2列4マスに張る。
  - 章ゲート：Ch23 通常戦のみ（Ch1/6/22/24/32、EXTRA、エンドレス、チュートリアルは0件）。Ch23 の非盾役（銀の槍騎士・ルディ）は0件。実データの Ch6 W2 `en_stoneknight`×5・Ch24 W1 `en_guardgolem` も0件。
  - 壁の既存機能：`isBlockingTerrain` 真／`wallReachThrough` は弓・槍のみ真（剣・杖false）／`skillCrossesWall` は弓・槍・魔法が越え剣は遮る／`wallBetween` が壁を返す／`wallDirectDamage` 槌3・斧2・剣1・弓0／`damageWall` 1ダメージで hp3→2、合計3で破壊・地形から除去／`applySkillWallDamage` で sword スキルが壁を削る（3→2）／`wallAdjacencyAttacks('allies')` で隣接剣が壁を削る（3→2）。
  - `landHit()`：旧条件（同列に盾2体以上・攻撃側が下）を満たす Ch23 の並びでも `dealt == 100`（半減なし・「鉄壁」浮き文字なし）。
  - 実 `moveEnemyAggressively()`：Ch23 W1/W3 の盾役が移動後に `_ch23WallPending` が立ち、フェイズ終了処理（`proceedToEnemyTurn` 埋め込みと同じコード）で最終位置の上下に土壁を張る（`土壁!` 表示）。足止め `_noMove` の盾役は動かず印も立たない。Ch23 の銀の槍騎士・Ch6 W2 の石像騎士は印も壁も0。
  - `proceedToEnemyTurn()` 実関数の通し確認（Ch23 W1・敵cd2で移動のみ）：3体の盾役それぞれが最終位置の上下に土壁を張り（合計6枚）、`_ch23WallPending` は消費され、地形重複0。
  - **`loadWave()` 回帰：Ch17〜32 全82 WAVE × 5シード（410回）例外0**、地形重複0・敵ID重複0・盤外敵0。
- **`verify_1027.py` ALL OK**：v1026 との差分は 14ハンクのみ（旧鉄壁CSS撤去／版数4／Ch23 introText／新ヘルパー3関数への置換／`landHit` コメント＋半減ブロック削除／`proceedToEnemyTurn` 設置ループ挿入／`moveEnemyAggressively` ラッパー／`renderDangerZones` 青枠撤去）。変更関数は `landHit`・`moveEnemyAggressively`・`proceedToEnemyTurn`・`renderDangerZones` の4つ、新規は `isCh23ShieldWallBattle`・`isCh23ShieldUnit`・`ch23ShieldPlaceWalls`・`moveEnemyAggressivelyCore` の4つ、削除は `shieldWallColumnXs`・`shieldWallColumnActive` の2つ。それ以外の関数（`loadWave`・`wallReachThrough`・`damageWall`・Season 3 ギミック・崖など）は v1026 とバイト一致。CHAPTERS 差分は Ch23 introText のみ。
- **`<div>` 開閉 399/399**（`index.html`）、`closeSettings`「閉じる」ボタン・`settings-modal` 無傷、`data:image/` 1件不変。
- `data/str_jp.json`：9,885キー・JSONパースOK・非文字列0・変更22キー＋`introText`のみ。変更行に「ターン」「マス」「ダメージ」「HP」等のゲーム用語なし。
- `data/novel_jp.json`・`assets/`・既存 RELEASE_NOTE（1.023〜1.026）は v1026 とバイト一致（無変更）。

※この版は公開済みです（木村さんの承認を得て公開しました）。

## 1.026.749152（2026-12-29、Pickleが修正）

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

## 1.025.638294（2026-12-29、Pickleが修正）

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

## 1.024.519382（2026-12-29、Pickleが修正）

- ※この版は 1.025.638294 として公開済みです（木村さんの承認を得て公開しました）。
- **5キャラの性別・口調ミス修正（本編・修練・プロフィール）**：台詞は `data/str_jp.json` の72キーのみ差し替え（キー数 9,885・キー順・他キーは不変）。
  - `p10` シルフィエット：本編3行（`s8172`/`s8591`/`s8600`）の「やあっと」「〜かな〜」を、本来の軽やかで上品な「私／〜よ／〜わ／〜かしら」系に統一（例：`s8172`「ふふっ、風がね、この雷雲『あと少しで過ぎる』って言ってるわ。……もう少しの辛抱かしら」）。
  - `p16` リオ：本編2行（`s8406`/`s8444`）と修練11行（`s3562`〜`s3572`）の「俺」「だぜ」「だろ」「みせな」等を、クールで飄々とした女性・勝負師口調（一人称「私」「〜わ」「〜ね」「〜よ」）へ（例：`s8406`「私はリオ。運命のディーラー。……配られたカード、何が出るかはお楽しみね」）。
  - `p9` フロスト：本編2行（`s8063`/`s8082`）の「僕」→「私」。修練11行（`s3529`〜`s3539`）・`s8101` は全件確認の結果すでに「私／です・ます」調で変更なし。プロフィール（`s1500`・`CHAR_PROFILES.p9`）の「優しい青年」→「優しい女性」（文面は `s1500` 基準に統一）。
  - `n5` ユーリ：本編セリフ0件（全件確認）。修練11行（`s3672`〜`s3682`）の「俺」「来い」「だが」「ああ」「すまない」等を、クールで淡々とした女性狙撃手口調（一人称「私」）へ。影の記録 `s5575`「俺は」→「私は」、プロフィール（`s1512`・`CHAR_PROFILES.n5`）「彼の矢」→「彼女の矢」。
  - `k17` ハイター：本編27行（`s8749`/`s8772`/`s8797`/`s8762`/`s8859`/`s8880`/`s8871`/`s8893`/`s8967`/`s8988`/`s9414`/`s8979`/`s8999`/`s9477`/`s9497`/`s9515`/`s9488`/`s9577`/`s9599`/`s9620`/`s9589`/`s9609`/`s9680`/`s9701`/`s9719`/`s9691`/`s9712`）・修練11行（`s3914`〜`s3924`）・影の記録 `s5671` の「儂」「じゃ」「おる」「のう」「ガハハ」「ふん」等の老人口調を、穏やかで柔らかく少し茶目っ気のある敬語（「私」「〜ですよ」「〜ですね」「〜でしょう」）へ全面修正（例：`s8749`「私はハイターです。僧侶は酒を飲む生き物でしてね。……酒の一杯でも持ってきた方がいいですよ、この夜は長いですから」）。プロフィール（`s1554`・`CHAR_PROFILES.k17`）の「豪快な老人」を「穏やかで茶目っ気のある人柄」へ。他キャラのセリフ（`s8813` 等）にハイターを老人口調で呼ぶ記述がないことも確認。
  - `index.html` の `CHAR_PROFILES`：`p9`・`n5`・`k17` の3文字列を `str_jp.json`（`s1500`/`s1512`/`s1554`）と一致するよう同期（文字列差し替えのみ）。`p10`・`p16` は男性表現なしを確認。
- **属性壁（`attrWall`）の危険枠（赤枠）を撤去（木村さん #14055）**：`calculateEnemyDangerZones()` から `state._attrWallNextCells` を `state.dangerCells` へ入れる1行だけを削除し、予見セリフだけに戻した（「少しくらいの位置不明瞭さがあるから、味方にも当たったりするじゃん」）。予告座標の保存（`attrWallPickCells`／`attrWallSetNextCells`）と予告セリフ（方角・個数）→発動位置の一致はそのまま維持。Ch23 ルディ戦の縦列盾壁（青ハイライト＋「鉄壁」）は無変更。
- **Ch25 W5 敵メリオダス（`ch25w5e0`）に本物の「フルカウンター」ギミックを実装（木村さん #14069/#14083/#14117）**：セリフ（`s8795`/`s8796`「構えを取ると攻撃を跳ね返します。挟んで、構えを崩してください」「一人で正面から行くと返されちゃう」）と一致させた。
  - 構えの付与：`ch25w5e0`（`skillName === 'フルカウンター'` かつ `presetArt === 'sinwrath'`）が敵ターンで `cd` 満了のとき、十字攻撃はせず `_enemyFullCounterT = 1` を付与して「フルカウンター構え!」を表示（移動→構え、`cd = cdMax`）。敵ユニットの状態バッジに「反撃」を表示。
  - 構え中の被弾（`landHit` 入口の `enemyFullCounterIntercept`）：味方の攻撃を**無効（0）**にし、攻撃者へ反射ダメージ＝`Math.min(Math.max(1, Math.round(rawDmg * 0.5)), Math.max(1, Math.round(attacker.maxHp * 0.25)))`、攻撃者のHPは**下限1（反射死しない）**＋「フルカウンター! 反射」表示。反応対象外の cause（爆弾・激突等）は割り込まない。
  - 挟み攻略：同じ挟撃解決（`state._fcPincerInfo.size >= 2`＝2人以上の挟撃）の1撃目で反射のあと**「構えが崩れた!」＋`_enemyFullCounterT = 0`**、2撃目以降＋チェーンは通常どおりダメージが通る。単発（1人・追込・放浪者）は反射のみで構え維持。
  - 自然消費：敵ターン開始（`proceedToEnemyTurn`）で `_enemyFullCounterT` を減衰、`loadWave` でリセット。`x1` 味方側フルカウンター（`resolveHitOnAlly`／`executeParticipantSkill`）・他キャラ・他章は無変更。
- **版メタデータ**：`index.html` の `GAME_VERSION = '1.024.519382'`・`BUILD_NO = 1024`・`_I18N_VERSION = '1.024.519382'`、`sw.js` の `CACHE = 'terra-tactics-ex-1.024.519382'`・`BUILD_NO = 1024`（`commands.html` 除外行・`/data/` ガード維持）。`_I18N_VERSION` は新 `str_jp.json` を確実に読ませるため同時更新。
- 検証：`data/str_jp.json` JSONパース・キー数 9,885・非文字列0件・変更は72キーのみ・禁則語0件／`<body>` の `<div>` 開閉 399/399・`data:image/` 1件不変／QuickJS 構文エラー0件（Node.js 未導入のため `node --check` は未実施）／Ch17〜32 全82 WAVE×10シード `loadWave()` 異常0・Ch25 全5 WAVE 異常0／属性壁は全29 WAVE（Ch18〜20・22・24・29）で予告→発動の座標一致・`dangerCells` に予告マスが入らないこと（v1023 は入る）を確認、Ch23 盾壁ハイライト維持／フルカウンターは 構えなし通常ダメージ・単発反射＆構え維持・挟撃1撃目反射＆解除→2撃目通常ダメージ・反射上限25%・HP下限1・他敵/cause無影響・バッジ「反撃」・loadWave リセットを QuickJS 実関数で確認。
※この版は 1.025.638294 として公開済みです（木村さんの承認を得て公開しました）。

## 1.023.482916（2026-12-29、Pickleが修正）

- ※この版は公開済みです（木村さんの承認を得て公開しました）。
- 崖上（`highland`）の文字ラベルとベタ塗りを撤去し、崖下境界のマスに崖壁画像（`assets/026c140ef3b8ecf3.webp`・160×160）をマスいっぱいに描画。階段（`highland_stairs`）は石段画像（`assets/5b2a4cd3620b7604.webp`・256×256）に差し替えて文字ラベル撤去。崖上・階段タイルはマスいっぱいに広げて継ぎ目なく連続させた。`sw.js` は `commands.html` 除外行を維持して `CACHE` 名と `BUILD_NO` を更新。
- **Ch21 の崖壁マス（x=1〜6, y=2）を本物の壁化**：新地形 `highland_wall` を新設し、`isWallTerrain` / `isBlockingTerrain` が true。移動・占有・出現・射線・SA（弓の壁越し）・槍の貫通・チェーン遮断・スキルの壁越し判定がすべて壁として扱う。破壊不可（`damageWall` は耐久を減らさず「0」表示、壁隣接攻撃・スキル壁ダメージ・AI壁評価・hp付与の対象外）。`renderTerrain` は崖壁画像をマスいっぱい・文字なしで描画し、`isHighlandWallAt` で崖壁の真上の崖上を崖フチ絵にしないよう修正。`_assetCollectTerrainType` に `highland_wall → cliff` 追加。Ch21 W1〜W6 の初期配置で y=2 にいた敵11体を y=0〜1 の空きマスへ移動（静的既定配置は階段 x=0/7・崖壁 x=1〜6・登り口 x=0/7）。
- **Season 3 以降（Ch17〜32 全82 WAVE）の岩・泉・Ch21 階段を毎戦ランダム化**（`randomizeSeason3PlusTerrain` 新設・`loadWave` から呼び出し）：`noShuffle: true` は敵配置固定として残し、地形位置だけを毎戦組み直す。Ch17〜20・22〜32 は岩（y=2〜6）・泉（y=7〜8）を個数維持で再配置（敵・既存地形・石碑 `s3flag` と重複なし、BFS で詰みなし確認・最大30回引き直し）。Ch21 は階段列を左ゾーン x=0〜3・右ゾーン x=4〜7 から1列ずつ抽選（別列・敵のいる列は回避）し、階段の真上 y=2 の2列を `highland`（登り口）・残り6列を `highland_wall`（崖壁）・y=3 の2列を `highland_stairs` に毎戦組み直す。岩・泉は地上 y=4〜8 のみで階段の真下 `(sx,4)` は塞がない。Ch31 W4（演出戦・地形なし）は対象なし、残り81 WAVE が対象。Ch1〜16・EXTRA・エンドレス・チュートリアルでは無効。
- 検証：QuickJS 構文エラー0件、Ch17〜32 全82 WAVE × 10シードの `loadWave()` でエラー・重複・障害物乗り上げ・孤立マス0、全対象 WAVE で配置変化、Ch21 は `highland_wall` が壁判定 true・崖壁上のユニット0・階段2本と登り口2列が毎回一致・SA/貫通（弓/槍）可・破壊不可を確認。`<div>` 399/399、`data:image/` 1件、`data/str_jp.json`・`data/novel_jp.json`・Ch1〜16 データ無変更。プレビュー `downloads/terrain/v1023_board_preview.png` 更新。
- **残り修正一括（メタ発言・ネームレスナイツ・属性壁予告/本数・Ch21 ネタバレ/ワイバーン・Ch22 雷炎闇・Ch23 盾壁）**：`s8668`（Ch8→「あの扉の前から」）・`s9884`（ダラン→ドラン）修正。「セブンナイツ」→主「ネームレスナイツ」（別名ロストネイムズ、`s0811`/`h0019`/`s7793`/`s7874`/`s7985`＋index 内ハードコード4箇所・DEV_PAIRS の変換ペアは維持）。属性壁は予告時に座標を確定して `state._attrWallNextCells` に保存し次のターン必ず同じ座標へ発動（予告マスを dangerCells で表示、`count` 個数保証、予告文に「二つ」）。Ch18 W3 を count2、Ch19 W4 に中心グレイシア、Ch20 W2 を count2 に揃え、特定位置を言い切る台詞5件を「予告の場所」等に修正。Ch21 はジェイブ戦前（afterEvents[4]）にあった先代の言葉の説明（s8308〜s8314）を戦闘後（afterEvents[5]）へ移動し、ワイバーンの実在しない降下・翼撃停止表現を実仕様（横一列の翼撃・飛行移動）に修正、W6 の顔ぶれと合わない台詞2件も修正。Ch22 W2 名称を「炎の道」にし `s8367` を炎壁に合わせ、雷/炎/闇の順序は一致を確認。Ch23 は盾役を縦列に並べ直して盾壁が実際に発動するようにし（W1 列2・W2 列5・W3/W4 列4）、`shieldWallColumnXs` 新設＋`renderDangerZones` に淡い青の列ハイライト（鉄壁ラベル）、「横一列」「塔の階段」等の台詞7件を縦列・実盤面に一致。**Ch21 は崖壁と階段を同じ y=2 の真っ直ぐ1列に整列**（y=0〜1 崖上16・y=2 に階段2列＋崖壁6列・y=3〜9 平地、静的配置とランダム化の両方）。検証：QuickJS 構文0件、属性壁予告→発動一致（Ch18/19/20/22/24）、Ch21×10シード整列・移動・BFS、Ch23 列判定・描画、Ch17〜32 全82 WAVE×10シード loadWave 異常0、Ch1〜16 回帰94 WAVE 差分0、`<div>` 399/399、`data:image/` 1件、novel_jp/sw.js 無変更。プレビュー `downloads/terrain/v1023_board_preview.png` 再生成。
※この版は公開済みです（木村さんの承認を得て公開しました）。

## 1.022.391746（2026-12-29、Pickleが修正）

- ※この版は公開済みです（木村さんの承認を得て公開しました）。
- 崖上（`highland`）にトーンと崖下境界の段差壁・影を追加し、階段（`highland_stairs`）を石段＋`▲`デザインに変更。`sw.js` は `commands.html` 除外行を維持して `CACHE` 名を更新。

## 1.021.847392（2026-12-28、Pickleが修正）
- **Season 3（Ch17〜24）の通常戦（W1〜W3）に既存トリックスター系モンスターを混在**（各章1〜2体・計13体＋分裂スライムの子）：既存敵・地形・W4〜W6（ボス／腹心中ボス）は無変更のまま、章の風景に合わせて1体ずつ追加した
  - Ch17「墓標に名を返す」W1 墓所のミミック（`en_mimic`・1,900/235）／W3 石棺の番人（`en_golem`・岩塊崩し・吹き飛ばし・2,040/245）
  - Ch18「焼き尽くさない炎」W1 灼熱のオーク番兵（`en_orc`・横一列の槍薙ぎ・2,060/240）／W3 熔け橋のゴブリン（`en_goblin`・火走りの斬撃・2,100/252）
  - Ch19「凍てつく海峡の足跡」W1 凍土の大スライム（`en_slime`・`splitInto: 'en_slime_mini'`・2,330/246）／W3 氷結の番人（`en_guardgolem`・氷塊の鉄拳・2,540/258）
  - Ch20「雷鳴る空の玉座」W1 嵐を呼ぶ魔鷹（`en_hawk`・嵐の爪・吹き飛ばし・2,470/252）
  - Ch21「竜の断崖の盟約」W2 断崖のゴブリン弓兵（`en_goblinarcher`・断崖の矢・2,740/264）／W3 岩棚の杭打ち像（`en_pilegolem`・杭打ち崩撃・2,820/270）
  - Ch22「灰の回廊、罪の重さ」W2 雷を喰らう魔狼（`en_thunderwolf`・紫電の牙・2,880/270）
  - Ch23「光の王城、最後の試練」W1 白亜の杭打ち像（`en_pilegolem`・白亜の崩撃・2,940/270）／W2 王城の宝箱ミミック（`en_mimic`・王城の噛みつき・3,070/276）
  - Ch24「禁じられた門、七つの言葉」W2 石段の守り像（`en_golem`・石段の崩撃・3,390/282）
  - 新規敵は既存敵IDと重複しない連番（`ch17w1e4` 等）・座標は敵／岩／泉と重複なし（Ch21 は既存敵と同じく highland 上）・HP は各 WAVE の既存敵 maxHp の最小〜最大内・ATK は WAVE 既存敵と同値・名前/技名/属性/`cutinTheme` は章ごとに個別設計（既存敵との完全コピーなし）。使用した既存 `presetArt` は11種すべて（`en_goblin`／`en_goblinarcher`／`en_orc`／`en_golem`／`en_pilegolem`／`en_guardgolem`／`en_slime`／`en_slime_mini`／`en_hawk`／`en_thunderwolf`／`en_mimic`）
  - **分裂スライム**：`processEnemySplits()` に `_splitHp`／`_splitAtk` 指定時の子スケールを追加（Ch19 W1 の子は HP 1,165／ATK 246、`_splitName` は既存処理で「凍土の小スライム」）。従来の EXTRA 由来 220/55 のままにならないようにした（指定の無い既存敵は不変）
  - ミミックは既存仕様どおり `state.mimicPresent` → 撃破後宝箱（Ch17 W1・Ch23 W2）
- **没キャラ `n9`（リュカ・蒼空の竜騎士）を「エルン」として正式復活**：
  - `RETIRED_IDS` を `['n13']` に変更（`n9` を解除・`n13` は引退のまま）。`CODEX_SECRET_IDS` からも `n9` を除外。これにより `n9` は `getSummonPool()`（ストーリー召喚）・15パズル報酬・図鑑・編成に通常キャラとして入る
  - `n9` を **名前「エルン」／称号「帰還の竜騎士」／技名「帰還の竜槍・ドラゴンダイブ」**（「！」なし）に変更。ジョブ `dragoon`・能力値 500/115・`skillPattern: 'knight_leap'`・`presetArt: 'dragoon'`（既存の竜騎士画像4種: full/icon/awFull/awIcon をそのまま`PRESET_ART` から流用。新規画像なし・`data:` URL なし）は v1020 のまま
  - 設定を「**鉄狼傭兵団の元青年兵。点呼の返事だけは欠かさない誠実な男。向こう側で竜騎士と出会い、槍技を身につけて帰還した**」へ統一：`CHAR_PROFILES.n9`（`index.html`）と `data/str_jp.json` の同文キー `s1516`、キャラ詳細 `s5600〜s5603`（背景・通り名「帰還の竜槍」・フレーバー・記録「……はい。点呼の返事は、欠かしません」）、修練の掛け合い `s5430〜s5440`（11行）、旧名キー `s0569`（エルン）・`s0570`（帰還の竜騎士）・`s0571`（帰還の竜槍・ドラゴンダイブ）。`s0885`（装備名「竜騎士の鎧」）は維持
  - **既存セーブ移行**：`mergeDefaultCharacters()`（`loadPartyFromStorage()` から呼び出し）に `if (dc.id === 'n9' && ex.name === 'リュカ') ex.name = 'エルン';` を追加 — 旧公式名「リュカ」のまま保存されたときだけ改名し、**カスタム名は上書きしない**。`loadPartyFromStorage()` 本体・`savePartyToStorage()`・`rotateSaveBackup()` は v1020 とバイト一致のまま無変更
  - 飛行移動コメント内の旧名「リュカ」も「エルン」へ更新
- **絶対維持**：`savePartyToStorage()`／`rotateSaveBackup()`／`loadPartyFromStorage()`／`#save-error-overlay`／`sw.js` の `/data/` ガード／`_loadI18nDict()` ガード／`data/novel_jp.json`（外出し・バイト一致）／`data:image/` 件数1（不変）／`<body>` の `<div>` 開閉 399/399／`closeSettings()`・「閉じる」・`#settings-modal` 無傷／`_STORY_CH_MUL` は v1020 と完全一致（全32章）／Ch1〜16・Ch25〜32 の `CHAPTERS` データは v1020 と完全一致
- **`data/str_jp.json`**：キー数 9,885 のまま（重複なし・非文字列0件・JSONパース成功）。変更は n9 関連の19キーのみ（`s0569`〜`s0571`・`s1516`・`s5430`〜`s5440`・`s5600`〜`s5603`）で、他の全キーは1バイトも変更なし。変更したセリフに禁則語28語・「！」は0件
- **バージョン**：`index.html` の `GAME_VERSION = '1.021.847392'`・`BUILD_NO = 1021`・`_I18N_VERSION = '1.021.847392'`、`sw.js` の `CACHE = 'terra-tactics-ex-1.021.847392'`・`BUILD_NO = 1021`（`sw.js` は版名/ビルド番号以外 v1020 とバイト一致）
- **検証**：`data/str_jp.json` JSONパース・重複なし・非文字列0件・変更キー19件のみ・既存キー不変・禁則語28語0件・「！」0件／`CHAPTERS` を QuickJS で読み込み Ch1〜16・Ch25〜32 完全一致・Ch17〜24 は追加敵13体以外の既存敵/地形/イベント等完全一致・W4〜W6 無変更・全32章で敵ID重複0・新規敵の座標重複0・HP/ATK が各 WAVE の既存レンジ内・既存敵との完全コピー0・11種の `presetArt` すべて使用／`_STORY_CH_MUL` 全32章 v1020 一致／`n9` の `RETIRED_IDS` 解除・`n13` 維持・`CODEX_SECRET_IDS` から n9 除外・`DEFAULT_PARTY` の名前/称号/技名・`PRESET_ART.dragoon` の画像4件がリモート資産一覧に実在・`CHAR_PROFILES.n9`/`s1516`/`s5600〜s5603`/`s5430〜s5440` の新設定・「！」0・`mergeDefaultCharacters` の旧名移行コード／セーブ保護3関数・`_loadI18nDict` 系・`#save-error-overlay`・`novel_jp.json` のバイト一致／`<body>` 内 `<div>` 399/399／QuickJS 全インライン `<script>` の `new Function` パース成功・括弧残り0
- **QuickJS 動的テスト**：v1021 の実関数で Ch17〜24 全41 WAVE の `loadWave()`（敵数・ID・名前・HP/ATK・座標・地形・先攻・`_STORY_CH_MUL` 等倍・`noShuffle`・ミミックの `mimicPresent`・スライムの分裂指定）を確認／`processEnemySplits()` で Ch19 W1 の分裂スライムが「凍土の小スライム」2体（HP 1,165／ATK 246）に分かれることを確認／`getSummonPool()` に `n9`（エルン）が入り `n13` は入らないこと、`rosterSort`＋`!RETIRED_IDS`＋所持の図鑑フィルタ通過、`dispName`「エルン」、`profileTextOf`・`disciplineStoryHtml` の新詳細文、`DISCIPLINE_DIALOGUE.n9` 11行の解決、`mergeDefaultCharacters()` の旧公式名「リュカ」→「エルン」移行・カスタム名保持・n9 不在セーブへの追加・他キャラ旧名移行の維持を確認／v1020 の回帰テスト一式（Ch25〜32 全41 WAVE・S4 新ギミック・セリフ解決）も v1021 で ALL OK
- ※この版は公開済みです（木村さんの承認を得て公開しました）。
- ※環境に Node.js がないため `node --check` は未実施（代わりに QuickJS 構文検査と動作テストを実施）。

## 1.020.738492（2026-12-28、Pickleが修正）
- **Season 4（Ch25〜32）を刷新版台本（`drafts/SEASON4_SCRIPT_CH25_32.md`）どおりに実装**：全8章・41 WAVE。章題を「折れた剣の酒場」「古代の森、二つの石碑」「竜墓の下、不死の泉」「記録の塔、色欲の記録」「禁書庫、暴食の知恵」「太陽の丘、傲慢の刻」「崩壊の記憶の回廊、名は預かる」「先代の最後の願い」に差し替え、章の導入・結末テキスト／フロア／`guests`／戦闘前後の会話（`events`／`afterEvents`）／WAVE構成／敵構成／地形を台本に合わせて入れ替えた
- **Ch25〜30 は4段階サイクル**：現代戦（W1〜2・`guests` 0）→ 石碑到達・過去転移（W3・旧勇者一行 `[k16,k17,k18]`）→ 大罪との邂逅・証言・試練（W4 大罪1人／W5 旧勇者一行。Ch26 W5 は共闘 `[x4,x3]`）→ 現代帰還＆フリーレン一行4人組のエピローグ（W5 戦闘後に連結）。`s3flag`（記憶の碑）は Ch26 W2・W4／Ch27 W2／Ch28 W2／Ch29 W2／Ch30 W2 に配置
- **七つの大罪ボスと回想の同行者**：Ch25 メリオダス（`sinwrath`）／Ch27 バン（`singreed`）／Ch28 ゴウセル（`sinlust`）／Ch29 マーリン（`singlut`）／Ch30 エスカノール（`sinpride`）をボス art で配置（攻撃パターン・属性・技名は既存準拠）。記憶の同行者は固定IDの `k16/k17/k18`（通常攻撃力・1 WAVE に1回）。`k18` は全編「ボルガン」、`f36` は全編「アルノ」、エルンは `n9` セット借用の `N` 行、`ドラン` は救出後も名前のみの `N` 行で実装
- **バランス修正（木村さん実機報告）**：`loadWave()` の `_STORY_CH_MUL` が Ch16（`{ hp: 0.49, atk: 0.67 }`）で止まっており、Ch17〜32 が末尾フォールバックで一律 HP 半分・ATK 2/3 に切り下げられて「紙」になっていた。**Ch1〜16 は一切変更せず**、**Ch17〜24 は `1.00 / 1.00`**、**Ch25〜32 は `1.00〜1.10`**（HP 1.00→1.02→1.04→1.05→1.06→1.08→1.10／ATK 1.00→1.01→1.02→1.03→1.04→1.06→1.08 の自然な上昇カーブ）に設定し、台本で設計した HP/ATK をそのまま活かせるようにした（Ch31 W4 崩れを守る古竜の HP 120,000／ATK 1,500 は無傷でそのまま）
- **Ch31 負けイベント＆乱入救出**：W4「回廊を死守する古竜」（`en_remnantdragon` を巨大表示・HP 120,000／ATK 1,500・`guests: []`・`forcedDefeat: true`）は味方の攻撃が1割しか通らず、古竜の全体攻撃「崩れの裁き」で味方全滅（または5手番目・古竜HP0）→ 暗転 → 敗北演出〜`n20` ジークフリートの一閃で両断 → `n21` ルアナの再生薬の霧で全員全回復 → W5 憑依ドラン戦（`guests: [n20, n21]`）へ強制移行（ゲームオーバーにはならない）
- **Ch32 最終決戦＆最後の点呼**：W1〜3 `guests: []`、W4〜6 `guests: [n20, n21]`。W4 ドラン（憑依の残影）→ W5・W6 元凶 `en_namelessking` 決戦 → 七つの大罪の声 → 先代アーサーの最後の願い回収 → ドラン・ヒルダ・エルンの最後の点呼まで台本どおり
- **憑依ドラン画像**：`downloads/doran/en_doran_possessed_final.webp`（347×520 RGBA）を `assets/30d85b22de414d26.webp` として同梱し、同じ絵から作った140×140アイコンを `assets/59aa862ae1114822.webp` として追加。`PRESET_ART` に `en_doran_possessed` を登録して Ch31 W5・Ch32 W4 で使用（`index.html` に `data:` URL で埋め込まない）
- **新ギミック**（`storyTurnGimmickCheck` から呼ぶ `s4RemakeGimmickCheck()` に集約。Ch25〜32 限定・EXTRA／エンドレス／チュートリアル非発火）
  - **記憶の碑（Ch25〜30）**：`s3FlagCheck` を差し替え、味方が `s3flag` の碑に立てば記憶の同行者 `k16/k17/k18` を1 WAVE に1回だけ配置（旧 `allyGuestUnit('s2')`・`atk = 10` のスズ増殖バグは撤去）
  - **Ch27 W5「不死の泉」**：バン（`x2`）は HP0 で一度だけ復活（「不死」表示）し、`spring` の地形にいる間は毎手番 HP が回復する
  - **Ch28 W2「写しの影」**：霧の写し手（`en_mistcopy`）が2手番ごとに低HPの写しを呼び、本体を倒すと写しは消える／**W5「写しの迷宮」**：ゴウセル（`x5`）HP50% で写しの自分を2体呼び、写しに本体を当てると以降防御が下がる
  - **Ch29 W2〜W5「禁書の頁」**：2手番ごとに炎→氷→雷の順で1マスの属性壁（`attributeWallPlace` 流用・テッサ `attributeWallWarn` の事前予告＋WAVE開始時予告）
  - **Ch30「日輪の刻」**：1〜2手番目 0.85倍（夜明けの刻）／3〜4 1.0倍（太陽が高まる）／5〜6 1.35倍（正午の刻）／7以降 0.9倍（夕暮れの刻）。W1〜W4 は炎属性（太陽）の敵、W5 はエスカノール（`x7`／`sinpride`）に適用
  - **Ch31 W5「影の鎧」／Ch32 W4「ドランを呼ぶ」**：HP50% で影が暴れ攻撃力が上がり、ヒルダ・エルンの呼ぶ声で攻撃力が下がる（「呼ぶ声」表示）
  - **Ch32 W5・W6「名なしの王」**：HP50% で封印の残響（`en_sealresonance`）を障壁として呼ぶ（W6 は名喰いの影も）／**Ch32「七言の加護」**：各 WAVE 開始時にランダムな味方1名へ状態異常1回無効を付与（`tryApplyStatus`・敵のスタン効果・属性壁の共通経路で消費）
- **中断セーブ・進行フラグ**：Season 4 の過去／現代（`_s4Era`）・石碑到達（`_s4MonumentDone`）・負けイベント通過（`_s4ForcedDefeatDone`）を `loadWave` で毎WAVE初期化し、`buildStorySnapshot`／`resumeStory` で安全に保存・復元（`s4` の無い旧スナップショットは WAVE から再導出してクラッシュしない）
- **`data/str_jp.json`**：刷新版 Ch25〜32 の全セリフ 886 件（重複文は共通キー）を v1019 と衝突しない未使用連番 s8710〜s8999・s9406〜s9999・s10407〜s10408 に追加。既存キー（Ch1〜24・v1019 の s7780〜s8702・旧キー）は1バイトも変更せず、キー数 8999 → 9885（非文字列0件・JSONパース成功・禁則語28語0件）
- **無変更**：`loadPartyFromStorage()`／`savePartyToStorage()`／`rotateSaveBackup()`／`#save-error-overlay`／`sw.js` の `/data/` ガード・`_loadI18nDict()` の恒久対策、`data/novel_jp.json`（外出し構造のまま・バイト一致）、`<body>` の `<div>` 開閉 399/399（`closeSettings()`・「閉じる」ボタン・`#settings-modal` 無傷）、Ch1〜24 の `CHAPTERS` データ（v1019 と完全一致）、`data:image/` 新規0
- **バージョン**：`index.html` の `GAME_VERSION = '1.020.738492'`・`BUILD_NO = 1020`・`_I18N_VERSION = '1.020.738492'`、`sw.js` の `CACHE = 'terra-tactics-ex-1.020.738492'`・`BUILD_NO = 1020`
- **検証**：`data/str_jp.json` JSONパース・重複なし・非文字列0件・既存キー不変（追記のみ）・全参照キー実在・セリフ内の禁則語28語0件・技名「！」0件／Ch25〜32 の構造（章題・フロア・41 WAVE・guests・`noShuffle`・`attrWall`・`forcedDefeat`・`defeatEvents`・`en_doran_possessed`）を v1019 と突き合わせ／QuickJS で全41 WAVE の `loadWave()`（敵・地形・先攻コイントス・物語補正・進行フラグ初期化）を実行／`storyEventSupport`・`storyAfterEventSupport`・`storyGuestSupport` の実関数で全セリフ・全ゲスト解決／新ギミック実関数テスト（記憶の碑・不死の泉・写しの影／迷宮・禁書の頁・日輪の刻・影の鎧／呼ぶ声・名なしの王の障壁・七言の加護・古竜の負けイベント→乱入→全回復→W5遷移）／`_STORY_CH_MUL` は Ch1〜16 が v1019 と完全一致・Ch17〜24 が 1.00/1.00・Ch25〜32 が 1.00〜1.10 の上昇カーブで、QuickJS の `loadWave()` 実行で Ch17〜24 が等倍（切り下げなし）・Ch25〜32 が表どおりの倍率になることを確認／Ch1〜24 不変・セーブ保護3関数不変・`novel_jp.json` バイト一致／`<body>` 内 `<div>` 399/399／QuickJS 全インライン `<script>` の `new Function` パース成功・括弧残り0
- ※この版は公開済みです（木村さんの承認を得て公開しました）。
- ※環境に Node.js がないため `node --check` は未実施（代わりに QuickJS 構文検査と動作テストを実施）。

## 1.019.615284（2026-12-28、Pickleが修正）
- **Season 3（Ch17〜24）を刷新版台本（`drafts/SEASON3_SCRIPT_CH17_24.md`）どおりに実装**：全8章・41 WAVE。章題を「墓標に名を返す」「焼き尽くさない炎」「凍てつく海峡の足跡」「雷鳴る空の玉座」「竜の断崖の盟約」「灰の回廊、罪の重さ」「光の王城、最後の試練」「禁じられた門、七つの言葉」に差し替え、章の導入・結末テキスト／フロア／`guests`／戦闘前後の会話（`events`／`afterEvents`）／WAVE構成／敵構成／地形を台本に合わせて入れ替えた
- **敵構成の単色コピペを全廃**：各章の `en_*` 3〜4種を役割別に混在配置（Ch17 骸骨兵・亡霊騎士・墓所の弓手・墓所の守護者／Ch18 フレイムナイト・炎魔イフリート・竜の祭司・深淵の大悪魔／Ch19 氷銀の騎士・氷のシスター・氷巨人・グレイシア／Ch20 サンダーウルフ・嵐の神官・堕天の戦乙女・ヴォルト／Ch21 ワイバーン・竜の近衛騎士・竜の魂・残滓の竜／Ch22 デュラハン・リッチ・死霊術師・ガーゴイル／Ch23 石像騎士・銀の槍騎士・門番ゴーレム・残滓の騎士／Ch24 残滓の騎士・戦乙女・守りゴーレム・封印の影）。荷車・防衛対象（`defend_cart` 等）と旧 `s3Gimmick`（旗・崩し・大将動揺）は Ch17〜24 から撤去
- **腹心中ボス化（Ch17〜23）**：各領主の腹心（n15 リリム／n24 ヴェル／p3 イグニス／n16 プリム／p9 フロスト／n25 ニクス＆サラ／p4 ライデン／n19 リー・ファン／p21 ホノカ／n20 ジークフリート／n14 ノクス／n22 ノア／p16 リオ／p5 セシル／n8 セラ／n17 ミレーユ）を W4 前哨・W5 本戦（Ch21 は W5・W6）に敵ユニットとして配置し、登場・決着の1〜2行と、W5（Ch21 は W6）戦闘後の「領主のお墨付きの魔導書」同行1行を台本どおり実装
- **エルン（没キャラ `n9` 借用）＆名なしの射手（`f36` → アルノ）**：Ch21 W4 戦闘後にエルンの笛の通信、Ch23 W4 戦闘後にエルン帰還（ヒルダの点呼）を会話シーンで実装。Ch20 W4 戦闘後で「アル」で始まる名前の輪郭、Ch23 W5 戦闘後で「アルノ」の名乗りを実装（以降の `f36` の表示名を「アルノ」へ上書き）
- **新ギミック**（`storyTurnGimmickCheck` から呼ぶ `s3RemakeGimmickCheck()` に集約。Ch17〜24 限定・EXTRA／エンドレス／チュートリアル非発火）
  - **Ch17「墓所の均衡」**：WAVEごとに先攻を交互固定（W1 味方先攻／W2 敵先攻／W3 味方先攻／W4 敵先攻／W5 味方先攻）。WAVE定義 `firstSide` で固定し、コイントスを行わない（先攻補正なし）。Ch18〜24 は従来どおりコイントス
  - **属性壁（Ch18 炎／Ch19 氷／Ch20 雷／Ch22 雷・炎・闇の帳／Ch24 炎・氷・雷）**：既存の `attributeWallPlace()`／`attributeWallWarn()` を流用。WAVE定義 `attrWall` で周期（3手番ごと＝2・5・8…回目／2手番ごと＝2・4・6…回目）・本数（1〜2）・領主の周囲優先（Ch18 W5 レイチェル／Ch19 W5 スパイク／Ch20 W5 アイリーン）・交互切替（Ch22 W3 雷↔炎、Ch24 W4 炎→氷→雷）・複合（Ch22 W5：2回目雷→3回目炎→5回目闇の帳の5手番周期）を指定。テッサ（f34）の事前予告は1手番前＋WAVE開始時（`s3RemakeWaveStartWarn`）
  - **闇の帳（Ch22 W4・W5／Ch24 W5）**：触れた味方の技を封じる `nameEaten` を既存 `tryApplyStatus` 経由で付与（解除は既存の名呼び `nameCallCureCheck`）。Ch24 W5 の封印門の守護者と封印の影は `effect: 'nameEaten'` の攻撃でも名を封じる
  - **Ch21「高低差・竜戦」**：新地形 `highland`（崖上 y0〜2 全列）＋ `highland_stairs`（岩階段 x0,y3／x7,y3）。崖上↔崖下の移動は階段経由のみ（飛行・竜は無視）。崖上の遠隔・魔法は射程+1、崖上の攻撃側は与ダメージ+15%、崖上から崖下への近接攻撃は不可（敵AIの射程計算にも適用）。残滓の竜（`en_remnantdragon`）は HP50% で高空へ離脱し、2手番後に危険表示した予告マスへ降下攻撃、崖下の空きマスへ着地する（`ch21DragonSkyCheck`）
  - **Ch23「鉄壁突破戦（盾壁）」**：同列に盾役（`en_stoneknight` か `en_guardgolem`）が2体以上並ぶ列へ下から受けるダメージを半減（`landHit` 内・表示「鉄壁」）。Ch23 W5 ルディは HP50% で一度だけ魔法障壁を張る（`bossPhaseBarrierCheck` を流用）
  - **Ch24 W5 封印門の守護者**：HP50% で魔法障壁＋配下（封印の影・残滓の騎士）を召喚（`bossPhaseBarrierCheck` を流用）
- **旧 Season 3 固有バグギミックの整理**：`s3FlagCheck()`（義勇兵＝`allyGuestUnit('s2')`・ATK10 のスズ増殖）と `s3GimmickTurnStartCheck()` の旧 Season 3 処理（旗・崩し・大将動揺）は `chapterIndex < 24` では動作しないようガードを追加（Ch1〜16 は元々 `s3Gimmick` 不使用で影響なし。Ch25〜32 の碑ギミックは従来どおり）
- **`data/str_jp.json`**：刷新版 Ch17〜24 の全セリフ 914 行（＋障壁の浮き文字2件）を未使用の連番 `s7780`〜`ss8702` に追加。既存キー（Ch1〜16・`k18` ボルガン等）は1バイトも変更せず、キー数 8084 → 8999（非文字列0件・JSONパース成功）
- **【緊急恒久対策】`data/str_jp.json` 読込失敗で生キー（`s2601` 等）が全画面に表示される不具合を修正**（1.018 更新直後に実機で発生）
  - **`sw.js`**：`url.pathname.includes('/data/')` は絶対に `index.html` へフォールバックしない。`.json` はクエリ完全一致のキャッシュのみ使い、`res.ok` かつ `Content-Type` が JSON のときだけキャッシュし、取得失敗時は `Response.error()` を返す。他のレスポンスも `res.ok` のときだけキャッシュする
  - **`index.html` の辞書読込（`_loadI18nDict()`）**：URL を `data/str_jp.json?v=1.019.615284`（`_I18N_VERSION`）に統一し、失敗／非JSON／空なら `&t=Date.now()` のキャッシュバスティング付きで1回だけリトライ。それでも失敗したら `_i18nLoadFailed` を立て、`tk()`／`tkf()` は生キーではなく「再読み込みしてください」を返し、全画面の「データの読み込みに失敗しました／再読み込み」案内（`_showI18nReloadNotice()`・DOM生成なので `<body>` の `<div>` 数は不変）を出す
  - **`CACHE` 名を `terra-tactics-ex-1.019.615284` へ更新**：すでにキャッシュされた不正レスポンス（`index.html` 等）を踏まない
  - **【緊急追加】辞書が読めないまま動いてセーブが初期4人に戻る被害を防止**：リトライ後も `I18N_STR` が空（`Object.keys(I18N_STR).length < 100`）なら `state._saveBlockedByLoadError = true`（`savePartyToStorage()`・`rotateSaveBackup()` が完全に何もしない＝既存セーブ上書き禁止）にしたうえで、`initGame()` 冒頭の専用ガードで本編へ進まず、最前面の再読み込み案内（`#i18n-reload-notice`・不透明背景・`z-index:99999`・「再読み込み」ボタン）で停止する。`tk()`／`tkf()` も生キーではなく「再読み込みしてください」を返す
- **無変更**：`loadPartyFromStorage()`／`savePartyToStorage()`／`rotateSaveBackup()`／`#save-error-overlay`、`data/novel_jp.json`（外出し構造のまま・バイト一致）、`commands.html`・`assets/`、`<body>` の `<div>` 開閉 399/399、Ch1〜16・Ch25〜32 の既存データ
- **バージョン**：`index.html` の `GAME_VERSION = '1.019.615284'`・`BUILD_NO = 1019`、`sw.js` の `CACHE = 'terra-tactics-ex-1.019.615284'`・`BUILD_NO = 1019`
- **検証**：`data/str_jp.json` JSONパース・重複なし・非文字列0件・全参照キー実在・セリフ内の禁忌語0件・技名「！」0件／`sw.js` の `/data/` 非フォールバック・JSONのみキャッシュ・`Response.error()` を QuickJS 実関数テストで確認／`_loadI18nDict()` を QuickJS でモック XHR 検証（成功／HTML返却→`&t=`リトライ成功／両方失敗→生キー非表示＆再読み込み案内）／Ch17〜24 全41 WAVE を QuickJS で `loadWave()` 相当（盤面・敵・地形・`guests`・先攻固定・敵ID実在・ボス画像実在・参照キー実在）検証／`v1018` との差分で Ch1〜16・セーブ保護3関数・`novel_jp.json` 外出しが無傷であることを確認／`<body>` 内 `<div>` 399/399（`closeSettings()`・「閉じる」ボタン・`#settings-modal`・`#save-error-overlay` 無傷）／QuickJS 全インライン `<script>` の `new Function` パース成功／括弧残り0
- ※この版は公開済みです（木村さんの承認を得て公開しました）。
- ※環境に Node.js がないため `node --check` は未実施（代わりに QuickJS 構文検査と動作テストを実施）。

## 1.018.492731（2026-12-28、Pickleが修正）
- **小説本文 `NOVEL_SECTIONS`（779KB）を `data/novel_jp.json` へ外出し**：`index.html` のインライン配列リテラル（33セクション・6,206ブロック）を100%無損失で JSON（804,219バイト）へ移し、`index.html` は 3,583,035→2,808,395 バイト（約3.58MB→約2.81MB）に軽量化。小説画面を開いたときだけ遅延取得する
- **`let NOVEL_SECTIONS = null;`＋`ensureNovelLoaded()` を追加**：`fetch('data/novel_jp.json?v=1.018.492731')` で取得し、取得中・取得済みは同じ Promise を共有して重複 fetch しない。失敗時は `_novelLoadPromise` を null に戻して再試行可能にし、小説画面に「物語を読み込めませんでした」＋再試行ボタンを表示する
- **参照箇所を全件安全化**：`NOVEL_SECTIONS` の参照は `renderNovelList`（一覧）・`openNovelSection`（本文）・`novelGateOpen` の3関数のみ。`renderNovelList`／`openNovelSection` は未ロードなら `ensureNovelLoaded()` を待ってから描画（待機中は「物語を読み込み中…」）、`novelGateOpen` は未定義 section でも落ちないよう guard を追加。小説画面を開く前の呼び出しは無し
- **`sw.js`**：キャッシュ名 `terra-tactics-ex-1.018.492731`・`BUILD_NO = 1018` へ更新。`data/novel_jp.json` はプレキャッシュ（`ASSETS`）に入れず、通常 fetch（SWのランタイムキャッシュ経由）で取得する
- **無変更**：`loadPartyFromStorage()`／`savePartyToStorage()`／`rotateSaveBackup()`／`#save-error-overlay`、`data/str_jp.json`（8,084キー・バイト一致）、`commands.html`・`assets/`、`<body>` の `<div>` 開閉 399/399
- バージョン：`index.html` の `GAME_VERSION = '1.018.492731'`・`BUILD_NO = 1018`、`sw.js` の `CACHE = 'terra-tactics-ex-1.018.492731'`・`BUILD_NO = 1018`
- 検証：`data/novel_jp.json` は JSON パース成功・33セクション・6,206ブロック・全セクションが元 `NOVEL_SECTIONS` と完全一致／`index.html` 3,583,035→2,808,395 バイト（-774,640 バイト・21.6%減）／`NOVEL_SECTIONS` 参照箇所の洗い出し（実行コード9行・すべてガード内）と未ロード時ガード確認／`ensureNovelLoaded()` の正常・失敗・再試行・重複fetch防止を QuickJS で単体テスト（36項目）／`<body>` 内 `<div>` 399/399／セーブ保護関数不変／括弧残り0／QuickJS 全インラインスクリプトの `new Function` パース成功
- ※この版は公開済みです（木村さんの承認を得て公開しました）。
- ※環境に Node.js がないため `node --check` は未実施（代わりに QuickJS 構文検査と動作テストを実施）。

## 1.017.539184（2026-12-28、Pickleが修正）
- **`k18`（原作名：アイゼン）の通常表示名を「ドラン」→「ボルガン」へ変更**：Ch11 の敵「ドラン」（`en_doran`・鉄狼傭兵団隊長）との名前かぶりを解消。`DEFAULT_PARTY` の `k18` name と `DEV_PAIRS` の名称ペアを `['ボルガン', 'アイゼン']` にした。Ch11 の敵「ドラン」は無変更
- **`k14`（ブルーノ）のプロフィール・師弟説明文を同期**：`CHAR_PROFILES.k14`・`DEV_PAIRS`・`data/str_jp.json` の「伝説の戦士ドランに弟子入り…」→「伝説の戦士ボルガン…」、「ドランの弟子…」→「ボルガンの弟子…」、「師弟：ドランと同時編成…」→「師弟：ボルガンと同時編成…」に変更（devモード＝原作名は従来どおり「アイゼン」）。`DEV_PAIRS` の英語残骸 `Doran's disciple` 2件も `Borugan's disciple` へ
- **既存セーブの引き継ぎ**：`OFFICIAL_RENAMES.k18` を `['ドラン', 'ボルガン']` にし、`mergeDefaultCharacters()` で旧公式名「アイゼン」で保存されたセーブも「ボルガン」へ移行するよう1行追加
- **`data/str_jp.json` 更新**：k18 関連5キー（`s1436`・`s1551`・`s2901`・`s2902`・`s2907`）の「ドラン」→「ボルガン」。Ch11 敵ドランの15キー（`s7212`〜`s7282`）は無変更。キー数 8,084・非文字列0件
- バージョン：`index.html` の `GAME_VERSION = '1.017.539184'`・`BUILD_NO = 1017`、`sw.js` の `CACHE = 'terra-tactics-ex-1.017.539184'`・`BUILD_NO = 1017`
- 検証：`<body>` 内 `<div>` 399/399（v1016 と同数）／`closeSettings()`「閉じる」健在／`GAME_VERSION`・`BUILD_NO`・`CACHE` 一致／新規 `data:image/` なし（1件・`formation-start-btn` のみ）／括弧残り0／QuickJS 全インラインスクリプトの `new Function` パース成功／QuickJS 実関数テストで k18 通常名「ボルガン」・dev名「アイゼン」、k14 プロフィール・師弟説明文の切替、Ch11 敵 `en_doran` は「ドラン」のまま・炉壁ギミック判定不変、旧セーブ（ドラン／アイゼン）のボルガン移行を確認／`RELEASE_NOTES.md` 既存履歴バイト一致／禁忌語検査 0件／※この版は公開済みです／※環境に Node.js がないため `node --check` は未実施（QuickJS 構文検査と動作テストで代替）

## 1.016.824193（2026-12-28、Pickleが修正）
- **モード判定を実判定へ統一し、エンドレス・EXTRA とストーリー中断セーブの混線を修正**：`STORY_SUSPEND_KEY` の保存・消去と属性壁判定が、どこでも代入されていない `state.isEndless`／`state.gameMode` を見ていたため、エンドレス中にストーリー中断セーブが書かれ「CHAPTER 1 STAGE 1 / 7」として再開される混線が起きていた。`saveStoryStartAuto()` の除外条件を `state.endlessFloor > 0 || state.extra || state.tutorial || state.chapterIndex < 0 || state.waveIndex < 0 || state.ceremony` に変更し、`suspendStoryToTitle()` の先頭に `!isStoryStageStart() || state.chapterIndex < 0 || state.waveIndex < 0 || state.ceremony` のガードを追加（EXTRA・エンドレス・チュートリアル・儀式中は `STORY_SUSPEND_KEY` に書かない）
- **`confirmRetry()`／`backToTitle()`／`_storyStartSnapshot` 生成2箇所（`resumeStory()`・`loadWave()`）／属性壁判定4箇所（Ch11・Ch19・Ch22）を共通判定 `isStoryStageStart()` に統一**：`confirmRetry()` は EXTRA・エンドレス・チュートリアルで「中断セーブしてタイトルに戻る」ボタンを隠す。`backToTitle()` は `state.endlessFloor > 0` なら `clearEndlessSuspend()` のみ、通常ストーリー（`isStoryStageStart()`）なら `clearStorySuspend()` のみを呼び、EXTRA・チュートリアルではどちらも消さない
- **`resumeStory()` の初期化**：`state.isEndless = false; state.gameMode = 'story';` を `state.extra = null; state.endlessFloor = 0;` に変更し、再開時に EXTRA・エンドレスの残骸を残さない。`isEndless`・`gameMode` の参照残り0件
- バージョン：`index.html` の `GAME_VERSION = '1.016.824193'`・`BUILD_NO = 1016`、`sw.js` の `CACHE = 'terra-tactics-ex-1.016.824193'`・`BUILD_NO = 1016`
- 検証：`<body>` 内 `<div>` 399/399（v1015 と同数）／`closeSettings()`「閉じる」健在／`GAME_VERSION`・`BUILD_NO`・`CACHE` 一致／新規 `data:image/` なし（1件・`formation-start-btn` のみ）／括弧残り0／QuickJS 全インラインスクリプトの `new Function` パース成功／QuickJS 実関数テストでエンドレス中・EXTRA 中の `STORY_SUSPEND_KEY` 非保存／中断ボタン非表示／`backToTitle()` の消去先分離／属性壁非発火／通常ストーリーの従来動作／`resumeStory()` の `state.extra = null`・`state.endlessFloor = 0` を確認、v1015 の混線再現も確認／`RELEASE_NOTES.md` 既存履歴バイト一致／禁忌語検査 0件／※この版は公開済みです／※環境に Node.js がないため `node --check` は未実施（QuickJS 構文検査と動作テストで代替）

## 1.015.468291（2026-12-28、Pickleが修正）
- **ゲスト不発時のスキルカットイン・スキル名表示を削除**：ストーリーでゲスト参戦するキャラ（ガルバン等、専用プロファイルを持たない汎用放浪者行動）は、スキル判定に外れて「スキル不発…」で戻ったあと、フォールバックの隣接一撃（0.5倍）で `freeCutinGate(a, a.skillName, 0.3)` と `freeHit(a, nearest, 0.5, a.skillName)` を呼んでいたため、不発なのにカットインとスキル名（ガルバンなら「雷槍・三連柱」、進化形名は「雷槍・三連柱・極」）が表示されていた。`freeUnitsAct()` の汎用放浪者フォールバックから `freeCutinGate` 呼び出しを削除し、`freeHit(a, nearest, 0.5, '')` へ変更（通常攻撃として扱い、カットイン・技名フロートなし）。木村さんの言葉：「通常攻撃って、いちいち文字出さないで」
- **`freeHit()` のフロート表示整形（1.015 (Pickleが修正)）**：ラベルが空（`!label`）のとき先頭に余計な半角スペースが入らないよう、`const _flText = `${label ? `${label} ` : ''}-${lhF.reacted ? lhF.dealt : dmg}${crit ? ' CRIT!' : ''}`;` を組み立てて `showFloatingText` へ渡す形に変更。ラベルが非空の既存呼び出し（例「天覇ダイブ」）は従来と完全に同一の `ラベル -数字` 出力、ラベルが空なら `-数字`（会心時は `-数字 CRIT!`）で先頭スペースなし
- 専用プロファイル（f1〜f25）の行動、`brothersOathSpot`、`extraRewardDrop`、セーブ保護関数は無変更。契約コメント（`freeUnitsAct`・`freeHit`）に `1.015 (Pickleが修正)` を追記
- バージョン：`index.html` の `GAME_VERSION = '1.015.468291'`・`BUILD_NO = 1015`、`sw.js` の `CACHE = 'terra-tactics-ex-1.015.468291'`・`BUILD_NO = 1015`
- 検証：`<body>` 内 `<div>` 399/399（v1014 と同数）／`closeSettings()`「閉じる」健在／`GAME_VERSION`・`BUILD_NO`・`CACHE` 一致／新規 `data:image/` なし（1件・`formation-start-btn` のみ）／括弧残り0／QuickJS 全インラインスクリプトの `new Function` パース成功／QuickJS 実関数テストでゲスト不発フォールバック（`freeCutinGate` 非呼び出し・`label === ''`・フロート `-数字`／`-数字 CRIT!` 先頭スペースなし）、`label` 非空（`'天覇ダイブ'`）の従来出力一致、v1014 の不発経路で `freeCutinGate` とスキル名表示が起きていたことの再現を確認／追加した文言・新リリースノートの禁忌語検査 0件／※この版は公開済みです／※環境に Node.js がないため `node --check` は未実施（QuickJS 構文検査と動作テストで代替）

## 1.014.582914（2026-12-27、Pickleが修正）
- **VS勝利のドロップ100%化と勝利後モーダル表示の修正**（`0.841.175821` から残っていた既存バグ）：VS勝利時 `handleExtraClear()` → `extraRewardDrop(ex.waves[state.waveIndex])` で、`buildExtraRun()` の `vsRandom` 分岐が作る WAVE に `reward` が無いため `rw.firstReward` で `TypeError` が起き、ドロップも勝利後モーダルも出なかった。`vsRandom` 分岐の各 WAVE に `reward: { firstReward: null, dropRate: 1.0 }` を追加し、VS勝利で `ex.pool`（その試合に出現した相手）から100%ドロップ（未所持優先、全員所持済みならレベル+1）→ `savePartyToStorage()` → `playSummonSequence()` → 勝利結果モーダル（`overlay-modal` の `hidden` 解除、`nextVsBattle()`／`endVsStreak()`）まで通るようにした
- **`extraRewardDrop(wave)` のガード**：冒頭を `const rw = (wave && wave.reward) || {};` に変更し、`reward` 未定義の WAVE が来ても例外を出さず既定値で動くようにした
- **VS勝利時の流れを確認**：`vsStreakWins` +1 → `vsRecordUpdate()`（記録更新時は `savePartyToStorage()` 直後に `rotateSaveBackup('VS' + state.vsBest + '記録更新')`、1.013の処理）→ `vsMatchEndFx()` → `extraRewardDrop()` → 勝利結果モーダル表示。世代バックアップは記録更新時点（ドロップ反映前）で回る既存仕様のまま
- **双剣の誓いの遠隔発動バグ修正（`brothersOathSpot(unit, kaito, enemies)`・1.014 (Pickleが修正)）**：カイトの隣接判定が `>=`／`<=` だったため、カイトと敵の間に空白マスや別ユニットがある配置でもヴァルハルトが「双剣の誓い」を発動できていた。`kaito.x === e.x + sz`／`kaito.x === e.x - 1`／`kaito.y === e.y + sz`／`kaito.y === e.y - 1` に直し、カイトが実際に敵の占有マスへ隣接しているときのみ挟み成立とする（外側の行・列の占有範囲判定 `>=`／`<` はサイズ2以上の敵用に従来どおり）。間が空いた遠隔配置では `null` を返し、`freeUnitsAct` のヴァルハルトは通常フォールバックの行動へ進む
- バージョン：`index.html` の `GAME_VERSION = '1.014.582914'`・`BUILD_NO = 1014`、`sw.js` の `CACHE = 'terra-tactics-ex-1.014.582914'`・`BUILD_NO = 1014`
- 検証：`<body>` 内 `<div>` 399/399（v1013 と同数）／`closeSettings()`「閉じる」健在／`GAME_VERSION`・`BUILD_NO`・`CACHE` 一致／新規 `data:image/` なし（1件・`formation-start-btn` のみ）／括弧残り0／QuickJS 全インラインスクリプトの `new Function` パース成功／QuickJS 実関数テストで `buildExtraRun()`（`vsRandom` 分岐）の WAVE が `reward: { firstReward: null, dropRate: 1.0 }` を持つこと、`handleExtraClear()` の VS 勝利（例外なし・`ex.pool` から100%ドロップ＝未所持は新規加入／全所持はレベル+1・`playSummonSequence()` 呼び出し・勝利結果モーダル表示・`vsRecordUpdate()` の世代バックアップ更新）、`extraRewardDrop({ title: 'dummy' })` の安全動作、既存 EXTRA 通常カテゴリ（`dropRate` 0.25・`firstReward`・`vashBonus`・`buildExtraRun` 構造の v1013 一致）の回帰なし、`brothersOathSpot()` が空白マスを挟む配置（`kaito.y === e.y + sz + 1` 等）で `null`・隣接配置で従来どおり着地マスを返すことを確認／追加した文言・新リリースノートの禁忌語検査 0件／※環境に Node.js がないため `node --check` は未実施（QuickJS 構文検査と動作テストで代替）

## 1.013.629481（2026-12-27、Pickleが修正）
- **EXTRA・エンドレス・VS のクリア／記録更新時の3世代バックアップ**：`rotateSaveBackup(reasonLabel)` に省略可能な短いラベル引数を追加（`_bak_meta` に `{ ts, cleared, chapter, label }` を保存。省略時は label なしで従来どおりの `ChXクリア時点` 表示＝既存呼び出しと完全後方互換）。`renderSaveBackupSlots()` は `meta.label` を優先し、`世代1（EXTRAクリア時点・HH:MM）から復元`／`世代1（エンドレス5F更新・HH:MM）から復元`／`世代1（VS3記録更新・HH:MM）から復元` と描画（label なしは従来の ChXクリア時点／N章クリア時点 形式）。保護ルール（`_saveBlockedByLoadError` 中は何もしない・破損データ非シフト・同一内容スキップ）は不変
- **追加した呼び出し**：`handleExtraClear()` の報酬WAVE（ステージ最終WAVE）で `extraRewardDrop()` 完了直後と、カテゴリ全WAVE制覇の `showExtraEnding()` 直前（VSは除く）に `rotateSaveBackup('EXTRAクリア時点')`／`handleEndlessFloorClear()` の `bestEndless` 更新保存直後に `rotateSaveBackup('エンドレス' + floor + 'F更新')`／`vsRecordUpdate()` で `vsBest`・`vsTitleTier` が実際に更新された時だけ保存直後に `rotateSaveBackup('VS' + state.vsBest + '記録更新')`（勝利・敗北の両経路が通るこの関数に集約。記録が動かない試合では回さない）。通常の `savePartyToStorage()` では回さない。Chapter クリアの既存呼び出し2箇所は無引数のまま回帰なし
- **Settings の言語切替えUI撤去**：`#settings-modal` 内の「言語」行（`lang-btn-jp`／`lang-btn-en` の2ボタンと入れ子 `<div>` 3対）を削除。`closeSettings()` の「閉じる」ボタンは無傷、`<body>` 内 `<div>` 開閉は 402/402 → 399/399（削除した3対分だけ一致）。`setLang()`・`langBtnClass()`・`applyLanguage()` は互換のため残置（ボタン不在でも null チェック済みで例外なし）
- バージョン：`index.html` の `GAME_VERSION = '1.013.629481'`・`BUILD_NO = 1013`、`sw.js` の `CACHE = 'terra-tactics-ex-1.013.629481'`・`BUILD_NO = 1013`
- 検証：`<body>` 内 `<div>` 399/399（v1012 の 402/402 から3対減）／`closeSettings()`「閉じる」健在／`GAME_VERSION`・`BUILD_NO`・`CACHE` 一致／新規 `data:image/` なし（1件・`formation-start-btn` のみ）／括弧残り0／QuickJS 全インラインスクリプトの `new Function` パース成功／QuickJS 実関数テストで EXTRAクリア（報酬WAVE・カテゴリ最終WAVE）のラベル保存と UI、エンドレス最高記録更新（`エンドレス12F更新`）と UI、VS記録更新（`VS3記録更新`・`VS5記録更新`・称号のみ更新）と記録不変時の非ローテーション、通常 `savePartyToStorage()` 連続呼び出しで世代不変、Chapter クリアの回帰なし、保護中・破損・同一内容スキップ維持、旧メタ形式互換を確認／追加した文言・新リリースノートの禁忌語検査 0件／※環境に Node.js がないため `node --check` は未実施（QuickJS 構文検査と動作テストで代替）

## 1.012.743829（2026-12-27、Pickleが修正）
- **devモード限定「Commands」全コマンドリファレンスページ**：`#title-screen` の「official site」リンクの隣に `<a id="commands-link" href="commands.html" target="_blank" rel="noopener">Commands</a>` を追加（初期状態 `hidden`）。共通関数 `refreshCommandsLink()` を新設し、`state.devNames === true` の時だけ表示（OFF では `hidden`）。`applyDevNames()` 末尾（`loadPartyFromStorage`・`applyModeQuery`・`toggleDevNames` の全切替経路）と `initGame()` 末尾から呼ぶ。`<div>` 開閉は 402/402 のまま、`closeSettings()` の「閉じる」ボタン無傷
- **`commands.html` 新規**：ダーク系1カラムの静的ページ（外部CSS・画像なし、スマホ幅対応、上部に「← ゲームに戻る」）。v1011 の `applyCode()`・`CODE_GRANTS`・`updateCharField()` を実データで全件確認し、基本・救済・モードコマンド9項目（`ALL` 引数なし／`ALL +N|-N|N [dis]`／`chN`／`dev`／数字のみ／キャラ名のみ／スキンパック6種／15パズルコード／`リセット`・`reset`）、キャラ名コマンド（`キャラ名 [+N|-N|N] [dis]` と図鑑の名前変更欄の `[+N|-N|N] [dis]`）、`CODE_GRANTS` 全51件（コード名・キャラID・表示名（通常）・原作名（dev ON））を収録
- バージョン：`index.html` の `GAME_VERSION = '1.012.743829'`・`BUILD_NO = 1012`、`sw.js` の `CACHE = 'terra-tactics-ex-1.012.743829'`・`BUILD_NO = 1012`
- 検証：`<body>` 内 `<div>` 402/402（v1011 と同数）／`closeSettings()`「閉じる」健在／`GAME_VERSION`・`BUILD_NO`・`CACHE` 一致／新規 `data:image/` なし（1件・`formation-start-btn` のみ）／括弧残り0／QuickJS 全インラインスクリプトの `new Function` パース成功／`commands.html` に `CODE_GRANTS` 全51件と `chN`・`ALL`・`dev`・キャラ名コマンドが載っていることを確認／QuickJS 実 `refreshCommandsLink()`・実 `applyDevNames()` テストで `state.devNames === true` で表示・`false` で `hidden` になることを確認／追加した文言・新リリースノートの禁忌語検査 0件／※環境に Node.js がないため `node --check` は未実施（QuickJS 構文検査と動作テストで代替）

## 1.011.528394（2026-12-27、Pickleが修正）
- **セーブ読込失敗の「見える化」と診断記録**：`loadPartyFromStorage()` が例外を握りつぶして黙って初期パーティで起動していたのを改め、`state._saveLoadDiag` に `hasRaw`（生データ有無）・`rawLen`（生データ文字数）・`error`（例外メッセージ）・`blocked`（上書き保護中か）・`fallback`（`'empty'`／`'bad_format'`／`'exception'`／正常時 `''`）・`loadedAt`（読込時刻）を必ず記録する
- **既存セーブ読込失敗時は本編に入らない専用オーバーレイ `#save-error-overlay`（最前面 `z-[200]`）**：`state._saveBlockedByLoadError === true` のとき、起動直後（`initGame()` 末尾の `showSaveErrorOverlayIfNeeded()`）に「セーブデータの読み込みに失敗しました（既存データは上書き保護中）」と診断情報（生データ文字数・例外メッセージ）を表示し、①再読み込み（`location.reload()`）②生データを書き出し（`exportSaveJson()`）③バックアップから復元（`importSaveJson()`）の3ボタンを出す。初期パーティのまま遊ばせて上書き事故を招かない。初回起動（`fallback === 'empty'`）と正常読込では従来どおり初期パーティ／既存セーブで通常起動する
- **読込に失敗した既存セーブは上書き保護を維持**：`savePartyToStorage()` は `_saveBlockedByLoadError` 中は従来どおり `false` を返して一切書き込まない。形式が読めない生データ（`fallback === 'bad_format'`）も保護対象にした
- **設定画面に「セーブ診断・バックアップ」セクション**（「閉じる」ボタンの直前に追加）：状態（正常／上書き保護中／未保存）・容量（約 XX KB・生データ文字数）・所持キャラ数・クリア章数・読込エラー内容を表示（`openSettings()` で `renderSaveDiag()` が自動更新）
- **JSON書き出し（バックアップ）`exportSaveJson()`**：`localStorage` の生データを最優先でそのまま `terra-tactics-save-YYYYMMDD-HHMMSS.json` としてダウンロード（読込失敗で上書き保護中でも生データを救出できる）。生データが無い時だけ現在状態から保存オブジェクトを組む。ダウンロードが効かない環境向けに `navigator.clipboard.writeText` のクリップボードコピー（`copySaveJsonToClipboard()`）を用意
- **JSON読み込み（復元）`importSaveJson()`**：隠し `<input type="file" accept=".json,application/json">` から読み、`validateSaveBackupText()` の最低限の形式チェック（JSONとして読める・オブジェクト・`roster` が非空配列）に合格した時だけ確認のうえ `localStorage` へ書き込み、`_saveBlockedByLoadError = false` にして再読込する。不正JSONや `roster` 欠落は何も上書きせずエラー表示
- バージョン：`index.html` の `GAME_VERSION = '1.011.528394'`・`BUILD_NO = 1011`、`sw.js` の `CACHE = 'terra-tactics-ex-1.011.528394'`・`BUILD_NO = 1011`
- 検証：`<body>` 内 `<div>` 402/402（v1010 の 395/395 ＋追加分7対で過不足0）／`closeSettings()` の「閉じる」ボタン健在／括弧残り0／QuickJS 全インラインスクリプトの `new Function` パース成功／QuickJS 実関数テストで正常セーブ・破損JSON・空セーブの診断値、上書き保護オーバーレイの表示・非表示、`savePartyToStorage()` の `false` と生データ不変、`buildSaveExportText()` が保護中でも生データを返すこと、`validateSaveBackupText()` の受理・拒否を確認／新規 `data:image/` なし／追加した文言・リリースノートに「ターン」なし／※環境に Node.js がないため `node --check` は未実施（QuickJS 構文検査と動作テストで代替）

- **救済コマンド `chN`（Chapter一括開放＋加入キャラ追加）**：Settingsのコード入力（`applyCode()`）で `ch13` / `ch99` など `/^ch\s*(\d+)$/i`（大文字小文字不問）を入力すると、`n` を 1〜32 にクランプして Chapter 1〜`n` をクリア済み（`state.clearedChapters[1..n] = true`）にし、`CHAPTER_JOIN_IDS` の加入キャラ（Ch1 W5 `f11`・Ch2〜Ch11 `f26`〜`f35`・Ch15 `f36`）を `RETIRED_IDS`・`partyConfig` 不在・既所持を除いて重複なく `ownedIds` へ追加する（強制編成・レベル変更なし）。`ch0` は「1以上の Chapter 番号を指定してください」を出して何も変更しない。上書き保護中（`_saveBlockedByLoadError`）は「※上書き保護中のため保存されません」を表示。結果はモーダルで「Chapter 1〜N を開放し、加入キャラ X人を追加しました（新規 Y人）」と表示し、`renderAll()`・`renderChapterList()`・`renderSaveDiag()` を更新する
- **セーブ3世代自動バックアップ＆復元（Chapterクリア時）**：`SAVE_BACKUP_KEYS = [STORAGE_KEY + '_bak1', STORAGE_KEY + '_bak2', STORAGE_KEY + '_bak3']` に `STORAGE_KEY` と同じ生JSON文字列をそのまま保存し、日時・クリア章は `_bak_meta`（`[{ts, cleared, chapter}]×3`）で保持（約50KB×3＝約150KB）。`rotateSaveBackup()` を新設し、`grantChapterClearReward()` のクリア確定時（クリア記録の保存〜初回報酬の加入・保存の直後）に1回呼ぶ。`prevRaw` が正常（`validateSaveBackupText(prevRaw).ok`）かつ `bak1` と異なるときだけ `bak2→bak3`・`bak1→bak2`・`prevRaw→bak1` へシフト（同一内容なら押し出さない）。通常の `savePartyToStorage()` ではローテーションしない。`_saveBlockedByLoadError === true` の保護中は `rotateSaveBackup()` も何もしない。容量超過時は中断セーブ退避に加え `bak3`→`bak2` の順に削って本体セーブを再試行（本体優先の安全弁）。設定画面の「セーブ診断・バックアップ」と上書き保護オーバーレイに、実在する世代だけ「世代1（Ch13クリア時点・HH:MM）から復元」のようなボタンを表示（`renderSaveBackupSlots()`）。`restoreSaveBackupSlot(idx)` は確認のうえ `STORAGE_KEY` をその世代で上書きし、保護解除→再読込する。追加UIは `<p>` のため `<div>` 開閉 402/402 は不変
- 追加検証：QuickJS 実関数・実 `CHAPTERS` テストで `ch13`（1〜13章＋加入11人・`f36` なし）／`ch99`（32章クランプ＋全加入12人）／`ch0`（不変）／`ALL`・キャラ名コマンド・セーブ保護・JSON書き出し/読み込みの回帰なし／通常 `savePartyToStorage()` の連続呼び出しでは世代不変／`rotateSaveBackup()` 4回で直近3つの章クリア状態が `bak1..3` に残る／同一内容は非シフト／保護中は `bak1..3` 無傷／`restoreSaveBackupSlot(0)` で復元＋reload を確認。静的検証：`<div>` 402/402／`closeSettings()`「閉じる」無傷／`GAME_VERSION`・`BUILD_NO`・`CACHE` 一致／QuickJS パース成功／追加文言・リリースノートに「ターン」なし

## 1.010.647283（2026-12-27、Pickleが修正）
- **Ch14-3「席門」を2人儀式＋中央開放演出に刷新**：木村さんの確定仕様「1人ずつ操作してマスに置いて、壁が扉のように真ん中から1つずつ消えて開く」に合わせ、複雑な退避・ドラッグロック・放浪者AI例外を撤去。開始時はカイト（`s1`）・ヴァルハルト（`f11`）以外の味方全員（放浪者・お助けゲスト含む）を `_seatGateHidden` で盤面から隠し、2人だけを操作可能（`free: false`・`_seatGateActor`）にして紋章手前 `(2,8)`／守護者手前 `(5,8)` に配置する（編成に居れば重複させず元の `free` を `_seatGateOrigFree` に退避、居なければゲスト表示から生成）
- **1人ずつ置くだけの安全な儀式フェイズ**：`_seatGateStep === 0` はカイトを `crestmark (1,7)` へ、`1` はヴァルハルトを `guardianmark (6,7)` へ。席門が開くまで挟撃解決・敵フェイズ・手番経過へ進まず（`s2SeatGateOnMoveEnd`／`proceedToEnemyTurn` ガード／先攻固定）、1人置いた直後も続けて2人目をドラッグできる。ガイドは Step 0「まずカイトを光る紋章マスへ！」／Step 1「次はヴァルハルトを光る守護者マスへ！」
- **障壁は破壊不可**：`_seatGate: true` の障壁8枚は `damageWall` で弾き、HP不変（開扉演出で消えるまで壊れない）
- **中央から左右ペアで1段ずつ消える開扉演出**：2人が着いたら `playSE('holy')`＋「席門が開いた！」→ `(3,4) → (2,5) → (1,6) → (0,7)` の順に `sleep(180/180/180/220)` を挟んで削除し `renderTerrain()`。開ききったら `_s2GateOpen = true`、2人の `free` を元へ戻し `_seated` を解除、隠していた味方全員を再表示（主役2人と被る味方は近くの空きマスへ、随行は `displaceFollowers`）
- **漏れ防止**：`_seatGateHidden` を `renderUnits`（本体・随行）／`getUnitAt`／`onPointerDown`／`freeUnitsAct`／`followerActive`・`targetableFollowers`／敵AIの各対象抽出／`loneAllyDefeat` から除外。WAVE遷移（`loadWave`）で `_seatGateHidden`・`_seatGateActor`・`_seatGateOrigFree` を掃除
- **回帰確認**：Ch6-6（円卓・`seat`）・Ch7-6（扉・`door`）・Ch8-5（抜剣・`sword`）の `_ceremony` と通常障壁（`_seatGate` なし）は従来どおり
- 検証：`<body>` 内 `<div>` 395/395／括弧残り0／QuickJS 全スクリプトパース成功／2人儀式フェイズ・障壁破壊不可・Step 0→1・中央開放演出の順序と復帰・通常障壁/`_ceremony` 回帰なしをQuickJSで実関数テスト／セーブ保護3関数不変／台詞・リリースノートに「ターン」なし／※Node.js不在のため `node --check` 未実施

## 1.009.385162（2026-12-27、Pickleが修正）
- **お助けヴァルハルトでも兄弟連携「双剣の誓い」**：`PAIR_LINK_DEFS` の `brothers`（`s1×f11`）から `partyOnly: true` を外した。Ch8クリア後なら、編成外のお助けゲストのヴァルハルト（`f11`、`_allyGuest`）でも、盤上に生存中のカイト（`s1`）がいれば「双剣の誓い」を発動する（`freeUnitsAct` の f11 発動条件を `pairLinkActive(_f11Bro) && _f11Kaito` に変更し、`pairInParty` を外した）
- 二重発動防止（`pairEndpointLink` が `kind === 'brothers'` を除外し、ヴァルハルト側からのみ発動）は `1.008` のまま維持。双星 `twin`（`f30×f31`）は従来どおり。`pairPartnerUnit` 経由のかばい合い `pairCoverAdjust` も `partyOnly` 解除と整合（編成不問で相方を解決）
- 演出・倍率は `1.008` と同じ：「双剣の誓い！」フロート（`tk('s6285')`、`#fde68a`、17px、2000ms）＋`playSE('cutin')`、天覇ダイブ ×1.25（1.5→1.875）、着地の衝撃 0.6
- `JOB_CLASSES.crimsondragoon.desc`・`SKILLS.tenha_dive.desc` を「カイトと両名を編成すると」→「カイトが盤上にいると（お助けゲストでも）」へ更新し、関連コメントに `1.009 (Pickleが修正)` を追記
- 検証：`<body>` 内 `<div>` 395/395／括弧残り0／QuickJS 全スクリプトパース成功／お助けゲスト f11（`partyIds` に `f11` なし・`_allyGuest`）＋Ch8クリア＋盤上に生存カイトで「双剣の誓い！」フロート＋`cutin` SE＋天覇ダイブ 1.875（×1.25）／Ch8未クリアはゲストでも通常フォールバック 1.5 のまま／`pairEndpointLink` は brothers を返さず twin は従来どおり／`pairCoverAdjust` 例外なし／セーブ保護3関数不変／台詞・説明文・リリースノートに「ターン」なし／※Node.js不在のため `node --check` 未実施

## 1.008.739241（2026-12-27、Pickleが修正）
- **Ch11-4 ドランの HP 引き上げ**：`ch11w4e0` の HP を `2,590 → 4,900` に（11-4 の雑魚最大 2,790 より頼もしい HP。他の敵は不変）
- **放浪者AIのフォールバック**（f11 ヴァルハルト／f8 ホーク）：最優先（ボス優先・HP降順）の敵が今の手番では届かない（f11 は跳躍圏＝マンハッタン距離4以内・隣接の外、f8 は移動歩数 `3 * ROAMER_STEP_MULT` 内で射程外）ときは、届く敵のうち一番近い敵（距離同点はボス優先・HP降順）へ切り替える。誰も届かないときだけ最優先の敵へ接近
- **兄弟連携「双剣の誓い」をヴァルハルト側からのみ発動に整理**：`pairEndpointLink` は `brothers` を返さない（カイト側・プレイヤー操作の挟撃解決では発動せず二重発動ゼロ。双星 `twin` は従来どおり）。`freeUnitsAct` の f11 では、Ch8クリア後＋カイト（s1）と両名編成＋盤上に生存カイトがあるとき、カイトと敵を挟める跳躍先（空きマス・マンハッタン距離4以内、または現在地／サイズ2以上の敵は占有マス全体で判定）を最優先で探し、挟めればそこへ跳躍して「双剣の誓い」フロート＋`playSE('cutin')`、天覇ダイブの威力 ×1.25（1.5→1.875）、着地の衝撃は従来どおり。無ければ通常フォールバックへ
- `JOB_CLASSES.bountyhunter.desc`・`JOB_CLASSES.crimsondragoon.desc`・`SKILLS.tenha_dive.desc` と関連コメントを同期（1.008 (Pickleが修正)）
- 検証：`<div>` 395/395／括弧残り0／QuickJS 全スクリプトパース成功／`ch11w4e0`=4900・全1,147体の敵で差分1体のみ／f11・f8 フォールバックと双剣の誓い（×1.25ほか）／`pairEndpointLink` の twin 維持・brothers 非発動／セーブ保護3関数不変／台詞・説明文・リリースノートに「ターン」なし／※Node.js不在のため `node --check` 未実施

## 1.007.492618（2026-12-27、Pickleが修正）
- **Ch11-5・11-6 のドラン強化**：`ch11w5e0` の HP を `2,680 → 5,200`、`ch11w6e0` の HP を `2,770 → 5,500` に引き上げ（周囲の雑魚 2,680〜2,970 よりタフな中ボスに）。`ch11w4e0`（11-4）等ほかの敵は不変
- **Ch11-5 の炉壁せり上がり早期化**：`_wIdx === 4` は `state.turn >= 2 && state.turn % 2 === 0` で 2T・4T・6T… 発火（従来 3T・5T・7T…）。テッサの予告（`_wIdxP === 4`）も `_nextT % 2 === 0` に揃え、1T・3T・5T… に予告。上下⇔左右の交互位相は `Math.floor((turn - 2) / 2) % 2` に揃え、2T=上下・4T=左右・6T=上下… と予告と実発火の方向が一致
- 他ステージ（Ch11-1〜4・11-6・Ch19・Ch22）の周期は不変

## 1.006.584217（2026-12-27、Pickleが修正）
- 召喚プール57体の一括先読みを廃止：`preloadStoryWaveAssets()`／`preloadChapterPrepAssets()` から `_assetPrefetchSummonPool()` 呼び出しを削除し、`collectChapterAssets()` の既定動作も召喚プールを含めない（明示オプション `opts.includeSummonPool` のときだけ全プールを追加、`noSummon` が優先）
- 魔導書の事前抽選＋1体だけ先読み：`rollGrimoireCandidate(pool)`（`openGrimoire()` と同じ確率ロジック：未所持20%優先・残りは全プール均等）と `preparePendingGrimoire()` を新設。抽選結果は `state._pendingGrimoireCharId` に保持（`localStorage` には保存しない）し、その1体の立ち絵（修練クリア済みなら覚醒／進化姿・カットイン）だけを `preloadAssetUrls([...], { priority: true })` で裏先読み
- 発火：戦闘開始（`loadWave`／`preloadStoryWaveAssets`、エンドレス再開 `restoreEndlessBoard` を含む）と章準備（`openFormation` → `preloadChapterPrepAssets`）。`openGrimoire()` は `state._pendingGrimoireCharId` が今の `getSummonPool()` に有効に存在すれば消費して加入／Lv+1、無い・プール外のIDなら従来どおりその場で抽選。消費後の再抽選はせず次の `loadWave` 等で自然に抽選（15パズル等の連続呼び出しでも崩れない）
- セーブ・付与・開封率抽選（`SUMMON_OPEN_RATE = 0.25`）のタイミングと挙動は不変

## 1.005.619428（2026-12-27、Pickleが修正）
- スマート画像プリロード新設：`preloadAssetUrls(urls, opts)`（`assets/` だけを正規化抽出・`window._preloadedAssetUrls`（Set）で重複排除・同時4本の並列 `fetch(url,{credentials:'same-origin'})`・`priority` で先頭キュー・失敗は静かに無視）
- 章／ステージ単位の抽出 `collectChapterAssets(chIdx, waveIdx, opts)`：章イントロ／背景／床、敵の presetArt（icon/full/aw/evo＋CUTIN_ART）、地形（`namelamp_hp3/2/1/off`・`defend_*`・`s3flag`・岩・扉・聖剣・属性壁6種×hp3段階）、`guests`・`events`/`afterEvents` 話者・`storyJoin`・章クリア加入（`CHAPTER_JOIN_IDS`）、宝箱／魔導書（閉・開）・`AWAKEN_FX_ART`・`COIN_ART`、編成／出撃予定味方（`partyIds`・`allies`）、召喚プール57体の立ち絵
- 発火：章選択（次に選ぶ解放済み章の intro・W1 を軽く）／出撃準備 `openFormation`（選択中の章の intro・全WAVE背景・W1 一式）／`loadWave`（いまのWAVEを最優先＋次のWAVE＋召喚候補）／`grantChapterClearReward`（次章解放時に次の章の intro・W1 を軽く）
- `prefetchWaveAssets()` は `preloadAssetUrls()` へ委譲し、同じ URL の二重取得を防止
- 検証：Ch1・Ch11・Ch17・Ch19・Ch22 で抽出件数 128〜203（全部ゼロ重複・全件 `assets/<hash>.webp`・リモート assets 3,715件と照合して欠損0）／並列上限4・重複排除・失敗時サイレント・priority を QuickJS で確認／`<div>` 395/395／`str_jp.json` 8,084キー・非文字列0／QuickJS 全スクリプトパース成功／`BUILD_NO = 1005`・`GAME_VERSION = 1.005.619428`・`CACHE = terra-tactics-ex-1.005.619428`／※Node.js不在のため `node --check` 未実施

## 1.004.731842（2026-12-27、Pickleが修正）
- 守るオブジェクト画像4枚を黒背景フラッドフィル透過の 256×256 WebP へ（`defend_cart`・`defend_grain`・`defend_archive`・`defend_spring`）、`renderTerrain()` で画像＋残り耐久（hp/maxHp）表示
- 属性壁の共通ギミック（`attributeWallPlace`／吹き飛ばし（マンハッタン距離1→2）／属性状態異常の必中付与／テッサ f34 の事前予告）を新設し、Ch11 炉壁（fire）・Ch19 氷壁（ice）・Ch22 雷壁／炎壁（thunder／fire）へ適用（ユニットのいるマスにも壁を出し、地形・灯・防衛対象・旗は避ける）
- 防衛ギミック（1.002 灯ルールの共通化）：`defend_cart`／`defend_grain`／`defend_archive`／`defend_spring`（hp3/maxHp3、隣接味方で回復・隣接敵で減少、全壊で敗北）を Ch17-1・Ch18-1・Ch19-2・Ch20-3・Ch20-5・Ch21-2 へ配置
- Ch17-1 に欠落していた `s3flag` (3,5) を補完（`s3Gimmick.flag: true` と整合）
- 敵AIが防衛オブジェクトへの隣接を灯と同じく最優先で狙う／`loadWave` で属性壁の発火記録をWAVEごとにリセット
- 検証：WebP 4枚（256×256 RGBA・透過確認）／`str_jp.json` 8,084キー・非文字列0／`<div>` 395/395／JS括弧0残／配置6ステージ衝突0／「ターン」語なし／`BUILD_NO = 1004`・`GAME_VERSION = 1.004.731842`・`CACHE = terra-tactics-ex-1.004.731842`／※Node.js不在のため `node --check` 未実施

## 1.003.482719（2026-12-27、Pickleが修正）
- Ch6-3 開始前の双星早名乗り（`s6455`〜`s6457`）削除・決着時の重複名乗り（`s6386` / `s6414`）整理
- Ch6-6 の兄弟早バレ（`s6364`・`s6460`）削除、着席誓い（`s5288`）の「兄の座る場所」→「俺の座る場所」、Ch7-6 開始前（`s6474`）調整
- ゲーム内小説（`NOVEL_SECTIONS`）Ch6・Ch7 の同箇所を同期
- 全32章シナリオ監査の反映：Ch1〜8 の勝利後セリフを `events` から分離（Ch1〜3 は `afterEvents` へ移設、Ch4/5/7/8 は mid と重複する行を削除）
- Ch17〜20 の `introText` 破損（途中切れ・設計メモ生文字列）を修復
- Ch4 W3 `s5051` のガウェイン早バレ修正、第一の楔の在り処を「緋の洞窟の最奥・灰の祭壇の新しい祠」に統一（`s7288`・`s7290`・`s7300`・Ch5/11 ending・Ch12 intro）
- 「空席」と「王の席」の混線解消（`s9260`・`s9262`・`s9266`・`s9277`・`s9306`・`s9307`・`s9375`・`s9382`・`s10352`・Ch22 intro）
- Ch20 W1〜5 に `_captain` の大将（記録官兵大将／W5は記録官長）を追加し `s3Gimmick.captain: true` に統一（大将動揺）
- 多重名乗り整理（スズ `s9246`・クリス `s9295`・ジェイブ `s9300`・メリオダス `s10018`/`s10306`/`s10388`・バン `s10126`）、`s6056` 削除、`s6254`・`s7646`（＋`s10406` 追加）・`s9084` 移設、旗本数表記（`s9049`・`s9271`・`s9312`・`s9313`・`s9316`・`s9331`〜`9334`）、`s10221`・`s7421`・`s7701`・`s5075`・`s7600`・`s6481`
- ゲーム内小説（`NOVEL_SECTIONS`）の同箇所を同期（台詞28箇所＋Ch5新しい祠の位置・旗・灯・空席の地の文）
- 意図維持で未変更：Ch3 W1 `s10405`（ミリア「どう見ても血縁に見える」）

## 1.002.921434（2026-12-27、Pickleが修正）

- **名の灯ギミック調整**：プレイヤーターン終了時に隣接味方数で `+`（最大3）、敵ターン終了時に隣接敵数で `-`（消灯後は復活なし）。

## 1.001.958706（2026-12-26、Pickleが修正）

- **図鑑の名前変更欄を拡張**：`[+N|-N|N] [dis]`（任意の数字・順不同）で名前を変えずにそのキャラのレベル・修練クリア状態を更新可能に。

## 1.000.278133（2026-12-26、Pickleが修正）

- **設定画面のキャラ名コマンド拡張**：`モルガナ +6 dis`・`モルガナ -3`・`モルガナ 30`・`モルガナ dis` 等（順不同・大文字小文字不問）に対応。

## 0.999.220798（2026-12-26、Pickleが修正）

- **設定画面の `ALL` コマンド改善**：引数なし `ALL` は全キャラ取得、引数あり（`+N` / `-N` / `N` / `dis`）は**所持中キャラのみ対象**に変更＋レベル直接指定（`ALL 30` 等）を追加。

## 0.998.689911（2026-12-26、Pickleが修正）

- **設定画面の `ALL` コマンド拡張**：`ALL +5`・`ALL -5`（Lv 1〜75 クランプ）・`ALL dis`（修練／限界突破クリア済）・`ALL +15 dis`（順不同・大文字小文字不問）に対応し、進化フラグも同期。

## 0.997.341950（2026-12-26、Pickleが修正）

- **`0.996` の HTML `<div>` 閉じタグ欠落・設定モーダル「閉じる」ボタン消失を修正**：モーダル階層（`#confirm-modal`・`backToTitle()` 等）を正常化（`<div>` 181/181 一致）。

## 0.996.868346（2026-12-26、Pickleが修正）

- **`tkf()` 1文字化バグ修正＋`LANG = 'jp'` 固定徹底**：`0.995` の文字列辞書化に伴う不具合を修正。
- **セーブ上書き防止**：既存セーブがある状態で読込例外が発生した場合、`savePartyToStorage()` による初期データ上書きをブロック。
- **「クリア章の復元」UI 撤去**：設定画面から削除。

## 0.995.498255（2026-12-26、Pickleが修正）

- **英語対応を撤去し、日本語辞書のみ `data/str_jp.json` へ外出し**：`index.html` を `5.57 MB → 3.28 MB` に大幅軽量化。

## 0.994.644018（2026-12-26、Pickleが修正）

- **埋め込み base64 画像を `assets/` へ外部化**：`104`箇所（ユニーク `104`枚）を `assets/<hash>.webp` へ分離し、`index.html` を `11.96 MB → 5.57 MB` に軽量化。

## 0.993.837354（2026-12-26、Pickleが修正）

- **カスタムキャラ画像を `IndexedDB` へ正規化**：`localStorage` の `partyConfig` から base64 画像を完全撤去し、既存データも初回読込時に自動移行。

## 0.992.493803（2026-12-26、Pickleが修正）

- **スナップショット保存データの完全軽量化と設定画面への「クリア章の復元」追加**：全階層から `data:` URL・画像フィールドを完全除外し、設定画面からクリア章を一括復元できるよう対応。

## 0.991.498279（2026-12-26、Pickleが修正）

- **自動保存スナップショットの軽量化と本体セーブ保護**：中断セーブから重い画像データを除外し、本体セーブの容量超過時は中断セーブを退避して再試行する安全弁を追加。

## 0.990.342864（2026-12-26、Pickleが修正）

- **ストーリー・エンドレスのステージ開始時自動保存を追加**：開始スナップショットを自動保存し、アプリ終了・リロード時も復帰可能に（手動の中断セーブも維持）。

## 0.989.205576（2026-12-26、Pickleが修正）

- **ストーリー中断再開でお助けキャラが消える不具合を修正**：`storyGuestSupport()` 直後と `PLAYER FIRST` 分岐でも `_storyStartSnapshot` を再取得するよう修正。

## 0.988.469301（2026-12-26、Pickleが修正）

- **Season 2 加入キャラ（`f32`〜`f36`）の技名10種を刷新**：潮凪／貫心、エングレイヴ／アンインスクライブ、トワイライトベル／オーバータイム、ウルフスベイン／ファングオーダー、ガイドショット／リターンホーム。

## 0.987.289911（2026-12-26、Pickleが修正）

- **連携技名7種を「！」なしに統一**：蒼陽霧爆・黒盾の盟約・緑影・連矢・刻鐘の銘・竜墓の鎮祈・双竜墜撃・帰路の標矢。

## 0.986.454465（2026-12-26、Pickleが修正）

- **原作準拠の新コンビ技6組を追加**：水蒸気爆発と同方式で、盾と禁書（`p1`×`n4`）・森と山の連射（`s2`×`s4`）・銘と鐘楼の記録（`f33`×`f34`）・竜墓の祈り（`f27`×`f32`）・竜騎士の衝撃（`f26`×`n2`）・帰り道の目印（`f35`×`f36`）を実装。

## 0.985.598485（2026-12-26、Pickleが修正）

- **Ch11 テッサ予告バナーの顔アイコン修正**：未定義 `unitIconSrc()` → 正規ヘルパー `guestDisplayOf('f34')` に変更し、顔アイコンが表示されるよう修正。

## 0.984.938256（2026-12-26、Pickleが修正）

- **Ch11〜Ch32 全敵射程の一括整理（Ch1〜10準拠）**：全875体を漏れなく再割り振り（`spear`→`col` / `bow`→`row` / `staff`→`around` / `dagger`→`range2`、`sword` 等は `adjacent` 維持）。`adjacent` 769体（87%）→ 383体（43%）。

## 0.983.213533（2026-12-26、Pickleが修正）

- **Ch11〜16 敵射程の武器種別分散**：`range2` パターンを追加し、Ch11〜16 の `adjacent` 敵を武器種ごとに割り振り（`dagger`→`range2` 18件 / `spear`→`row` 2件 / `staff`→`nova5` 2件 / `sword` 維持 12件）。

## 0.982.758063（2026-12-26、Pickleが修正）

- **Ch11 炉壁のテッサ事前予告**：全6ステージで炉壁が上がる前にテッサ（`f34`）がアイコン付きバナーで予告（「ターン」などのメタ用語不使用）。

## 0.981.629044（2026-12-26、Pickleが修正）

- **ストーリー再開時のBGMキー修正**：`resumeStory()` が `'battle'` 固定で `stage1`〜`stage5`・`boss` のカスタムBGMを拾えていなかった不具合を修正し、通常開始と同じ曲キー判定＋`initAudio()` を適用。

## 0.980.537227（2026-12-26、Pickleが修正）

- **カスタムBGM復元修正**：起動直後・中断再開時に `IndexedDB` の音源読込完了より先に `startBGM()` が走ってデフォルト曲が流れ続ける問題を修正（完了後に自動でカスタム曲へ切替）。

## 0.979.217708（2026-12-26、Pickleが修正）

- **敵図鑑の表記統一**：グリッド・詳細の赤字表記を `ストーリー`・`ストーリーボス`・`エンドレス`・`エンドレスボス` に統一。

## 0.978.941229（2026-12-26、Pickleが修正）

- **敵図鑑の整理**：グリッド・詳細の出現STAGE表記（`STAGE CH...`）を削除（エンドレス表記のみ維持）。`getEnemyCodex()` から味方ユニットとして取得可能なキャラ（セブンナイツ・大罪系および `getSummonPool()` 該当ID）を除外。

## 0.977.875122（2026-12-26、Pickleが修正）

- **Ch12以降 設計書準拠ギミック実装（①〜④）**：Ch13-6「記録の影」名を呼ぶ弱体化、Ch17 旗取り導入（1戦）、Ch25〜31 罪名の碑 `monument: true` 統一（32戦）、Ch30 エスカノール「日輪の刻」補正（T1〜2:0.85× / T3〜4:1.0× / T5〜6:1.35× / T7〜:0.9×）。

## 0.976.609478（2026-12-26、Pickleが修正）

- **ストーリー中断再開時の背景復元修正**：`buildStorySnapshot()` に `floorTheme` を保存し、`resumeStory()` で正規の `applyFloorTheme()` を呼ぶように修正（既存セーブデータもフォールバックで正しい背景に復元）。

## 0.975.782423（2026-12-25、Pickleが修正）

- **ストーリー中断再開の復元バグ修正**：`resumeStory()` のヘッダー更新を `updateHeaderUI()` に修正し、盤面背景・特性・危険ゾーン・BGM を復元。放浪者ゲスト配置後にも開始時スナップショットを更新するよう修正。

## 0.974.403835（2026-12-25、Pickleが修正）

- **Ch15・Ch16 道中ステージへ名の灯追加**：セリフに合わせて Ch15-1, Ch15-2, Ch15-3, Ch15-4, Ch16-1, Ch16-2, Ch16-3, Ch16-4 にも名の灯（HP 3 × 2個・`lampFinal`）を配置（ランダム配置・敵最優先AI適用）。

## 0.973.476292（2026-12-25、Pickleが修正）

- **Ch11-5・11-6 炉壁ギミック強化**：11-5（ドラン戦）は2Tごとにドランの上下⇔左右へ交互に火炉壁がせり上がり、11-6（炉の広間）は T2〜T5 にかけて切れ目付きの横列・縦列が順番どおり広間を仕切る演出へ改修（占有マスは自動スキップ）。

## 0.972.732782（2026-12-25、Pickleが修正）

- **Ch11「炉壁せり上がり」ギミック実装**：セリフに合わせて 11-1〜3 は3Tごと、11-4〜5 は2Tごと、11-6 は毎ターン、壊せる火の炉壁（`wall`・`hp: 2`）が空きマスへせり上がる処理を追加（既存壁・透過画像を再利用）。

## 0.971.605220（2026-12-25、Pickleが修正）

- **タイトル画面の再開ボタン撤廃＆シームレス再開**：タイトル画面から `endless-resume-btn`・`story-resume-btn` を削除し、中断セーブがあるときは `STORY` / `ENDLESS` ボタンを押すだけで即再開するよう改修（「タイトルに戻る」で破棄）。

## 0.970.963760（2026-12-25、Pickleが修正）

- **ストーリー中断セーブ・再開追加**：エンドレスと同方式で、戦闘中の「タイトルに戻る」確認モーダルに「中断セーブしてタイトルに戻る」を追加し、タイトル画面の「ストーリー再開 (Ch X-Y Tターン)」から復帰できるよう実装（味方・敵・地形・灯HP・ランダム岩・ギミック状態を丸ごと保持）。

## 0.969.948961（2026-12-25、Pickleが修正）

- **全7ボス戦の初期重複修正＋敵ランダム化**：Ch10〜Ch16 の7ボス戦で `boss (3,1)` と重なっていた `e1` を `(2,3)` へ移動（重複0件）。あわせて特殊演出・分断・席門以外の `noShuffle: true`（Ch7〜9 の12戦・Ch10〜16 の38戦（計50戦））を解除し、敵出現を毎戦ランダム化。

## 0.968.124291（2026-12-25、Pickleが修正）

- **名の灯（`namelamp`）の毎戦ランダム配置**：全灯ステージ（Ch10-3〜6・Ch15-5/6・Ch16-5）で個数を維持したまま、`y=3〜7` の空きマス（敵・泉・岩・ランダム岩と重複ゼロ、できる限り敵/他の灯から距離2以上）へ毎戦ランダム配置するよう改修。

## 0.967.816156（2026-12-25、Pickleが修正）

- **Ch10以降のランダム岩配置（2〜3個）**：`chapterIndex >= 9` かつ既存 `rock` 2個以下・壁／障壁／扉なしのステージで、固定岩を除去して敵・灯・地形の占有マスを除いた中央寄り（`y=2〜6`）の空きマスから毎戦ランダムに 2〜3個 配置するよう改修。

## 0.966.327946（2026-12-25、Pickleが修正）

- **大型敵が敵モブも蹴散らす**：`size >= 2` の大型敵の進行先に敵モブ（`size === 1`）がいた場合も、ダメージ無しで空きマスへ弾き飛ばして踏み込むよう拡張（味方は従来どおり `ATK × 0.3`・1ターン1回まで）。

## 0.965.978785（2026-12-25、Pickleが修正）

- **大型敵の味方蹴散らし移動**：`size >= 2` の大型敵が移動する際、進行先の味方を空きマスへ弾き飛ばし **`ATK × 0.3`** の踏みつけダメージ（1ターンにつき1回まで）を与えながら踏み込む処理（`unitFootprintBlockedForMove()`・`trampleAlliesAt()`）を実装。

## 0.964.201325（2026-12-25、Pickleが修正）

- **敵タイプ別移動歩数＋灯最優先化**：全ステージで `enemyMoveSteps(enemy)` を導入（`dagger` 5歩・`sword`/`spear`等 4歩・`staff`/大型 3歩）。あわせて `lampDefend` / `lampFinal` ステージでは挑発・身代わりが近くにない限り敵が最寄りの生存 `namelamp` 隣接マスへ BFS で接近するよう `moveEnemyAggressively()` を改修。

## 0.963.209927（2026-12-25、Pickleが修正）

- **名の灯（`namelamp`）＆ `lampFinal` 追加・自動回復撤廃**：会話に合わせて Ch10-4・5・6 に各2個、Ch15-5 に7個、Ch15-6 に5個を配置し、`s2Gimmick: lampFinal`（全灯消滅で敗北・隣接敵で減少）を付与。あわせて `s2GimmickTurnStartCheck()` の味方隣接による灯自動回復を撤廃し、青→黄→赤→消灯の一方通行に変更（敵・既存地形と重複ゼロ）。

## 0.962.387290（2026-12-25、Pickleが修正）

- **特殊地形アセット7枚実装**：`namelamp`（青HP3→黄HP2→赤HP1→消灯 `namelampoff`）、`crestmark`、`guardianmark`、`s3flag` を専用透過 WebP で `TERRAIN_ART`・`renderTerrain()` へ組み込み。

## 0.961.221143（2026-12-25、Pickleが修正）

- **会話バナーのアイコン左上固定**：`buildGuestBannerEl()` の `align-items:center` を `align-items:flex-start` に変更し、セリフの行数に関わらずアイコン位置がブレないよう整理。

## 0.960.221143（2026-12-25）

- **Releaseモード広告枠の文面差し替え**：`showReleaseAd` の文面をMuse招待文（参加後48時間以内に[設定]でコード利用で両者が10億トークン獲得）へ変更。コード表示は「コード: K4C9DZ」で、タップ時のクリップボードコピーは `K4C9DZ` のみ（従来どおり）。`https://muse.ai/join` はタップで開けるリンクとして表示。旧文面（開発協力のお願い・報酬が入らない旨の注記）は削除。

## v0.949.221143（Pickleが修正）
- ストーリー章選択の未解放ボタンを `🔒 Chapter X` のグレー表示のみに整理し、下段の「前のChapterをクリアすると解放されます」を削除（解放済みボタンと高さを統一）。

## v0.948.221143（Pickleが修正）
- Chapter 8 全26体の敵の `cdMax` と初期 `cd` をそれぞれ −1 に短縮（雑魚22体 `adjacent`：`2/2 → 1/1`、ボス・守護者4体 `row`：`3/3 → 2/2`）。

## v0.947.221143（Pickleが修正）
- Chapter 8 Stage 5「抜剣の儀式」でカイト（`s1`）を聖剣前に置いてもイベントが発火しない不具合を修正。`swordCeremonyCheck()` 内の未代入 `state.activeId` 参照を `state.allies.find(u => u.hp > 0 && charBaseId(u) === 's1')` に変更。

## v0.946.221143（Pickleが修正）
- Chapter 8 Stage 5「抜剣の儀式」で全9席着席後にカイト（`s1`）が非表示のまま出現せず進行不能になる不具合を修正。`_swordStage = 1` 遷移時に `state._ceremonyCurrent = 's1'` → `ceremonyShowCurrent()` を呼び出し、カイトを表示（不在時は生成）・誘導台詞・下部主役カード・上部ガイド表示を切り替えるよう修正。`index.html` の `BUILD_NO` も `946` に統一。

全担当分（Muse／ピクル）を一本化した共通記録です。新しい版が上です。
表示バージョンは `0.<内部連番>.<消費トークン>` 形式（0.829以降）。0.862〜0.883の末尾 `221143` は実測値ではなく前版流用です（更新判定はBUILD_NOのため実害なし）。
v698以前の版ごとの記録は残っていないため「記録なし」とします（推測で補いません）。

## 0.960.221143（2026-12-25、Pickleが修正）

- **会話セリフ自動ページ分割**：`splitDialoguePages()` を新設し、`playStageEventLines()` で32文字以上かつ `。`（英語は `. `）で複数文に切れるセリフを自動分割（区切り句点は除去・末尾への句点追加なし・括弧内は保護）。

## 0.959.221143（2026-12-25、Pickleが修正）

- **図鑑「試練」ボタン表示条件修正**：`DISCIPLINE_STORY[c.id]` に加え `DISCIPLINE_DIALOGUE[c.id]` も参照し、`f33`（セドリック）・`f34`（テッサ）・`f35`（ヒルダ）・`f36`（名なしの射手）などの図鑑詳細から修練に挑戦できるよう修正。

## 0.958.221143（2026-12-25、Pickleが修正）

- **図鑑「名乗り」区切り追加**：`s5361` を `['名乗り：', 'Round Table name: ']` に変更（`名乗り湖の騎士…` の連結を解消）。

## 0.957.221143（2026-12-25、Pickleが修正）

- **吹き飛ばし塞がり時の直交ランダム移動**：味方→敵・敵→味方の両方で、主軸が塞がっていたら激突ダメージ後に直交2方向へランダム移動（全て埋まっていたらデッドスポットで移動無し）。

## 0.956.221143（2026-12-25、Pickleが修正）

- **Ch9〜Ch16 `_nonKill` クリア不能修正**：`nonKillStopCheck()` に Ch9 以降（`chapterIndex >= 8`）の分岐が無く計25体が HP1 停止のまま詰んでいたため、停止した `_nonKill` 敵を退場させてクリア判定へ通す汎用処理を追加（全章横断照合済み）。

## 0.955.221143（2026-12-25、Pickleが修正）

- **進化バルガス（`p1` / `swordmaster`）強化**：見切り（回避＋反撃）`35% → 55%`（AI評価・実処理・特性説明すべて同期）、`skillPowerMult: 1.10 → 1.20`（実質 `2.20 → 2.40`）、`crit: 15% → 25%`。

## 0.954.221143（2026-12-25、Pickleが修正）

- **図鑑「名乗り」（`FORMAL_NAMES`）の整理**：`n2` を `パーシヴァル` に整理し、`f30` `湖の騎士・ランスロット`・`f31` `太陽の騎士・ガウェイン`・`n4` `円卓の助言者マーリン` を追加。

## 0.953.221143（2026-12-25、Pickleが修正）

- **図鑑・パーティ編成詳細のジョブ表記バグ修正**：進化後キャラ全員が `jobBadgeOf(c)`（進化前参照）で `重騎士(3.0s)` などのままだったのを `jobBadgeOf(dc)` に修正。
- **進化カイト `excalibur_cross` 整理**：斜め4マスを外し、純粋な十字2マス（8マス）・`mult: 2.15` に整理。
- **進化バルガス `zetsuei_cross` 拡張**：十字1マス（4マス）→ 十字2マス（8マス）・`mult: 2.0` に拡張。
- **図鑑ラベル `s5361` 変更**：「正式名」→「名乗り」（英訳 `Round Table name`）。

## 0.952.221143（2026-12-25、Pickleが修正）

- **進化カイト（`s1` / `royalknight`）専用スキル化＆強化**：進化前バルガス（`p1`）の `grand_cross` はそのまま残し、進化カイト専用 `excalibur_cross`（十字2マス＋斜め12マス・`mult: 2.15`）を新設。`royalknight.skillPowerMult` も `1.05 → 1.20`（実質 `1.94 → 2.58`）。
- **「鞘の加護」（`royalknight`）を追加**：毎ターン最大HPの `8%` を自動回復する `scabbardRegen: 0.08` を実装し、ジョブ説明・特性欄にも追記。
- **「勇者の資質」（`s1`・`s4`）を実装**：表示のみだったレベル連動スキル威力アップを `heroAptitudeMult()`（1Lvごとに+1%・最大+30%）として計算式に反映。特性欄の説明も更新。

## 0.951.221143（2026-12-25、Pickleが修正）

- **Chapter 8（Season 1）エンディングの湖カットシーン化**：封印完了後に敵を消去し、`ending_ch8_lake` を全画面背景にフェードインしてバルガス・カイト・モルガナ・兄さんの会話（`s6273`〜`s6280`）→ 暗転で扉の音と謎の声（`s6281`〜`s6282`）→ エンディング画面へ繋がるよう改修（画像追加ゼロ・タップ送り対応）。
- **メタ発言修正（`s6268`）**：モルガナの「図鑑の名も、埋まっていく……」を「……失われていたものが、還っていく」に変更（英訳も同期）。

## 0.950.221143（2026-12-25、Pickleが修正）
- 敵攻撃パターン `'adjacent'` が `getEnemyAttackCells()` で未実装だった重大バグを修正し、Ch8（22体）・Ch9（26体）・召喚（2体）の計50体の隣接4マス攻撃と赤枠危険予告を有効化。図鑑の `ENEMY_PATTERN_JP` に `adjacent: '隣接攻撃'` を追加。
- Chapter 8-2「丘の外郭・名喰いの霧」で `ch8w2e2` / `ch8w2e4` と重複していた `rock`（`(1,4)`・`(6,4)`）を両端の `(0,4)`・`(7,4)` へ移動（全章横断スキャンで重複はこの2件のみ）。
- `adjacent` 復活に伴い、Chapter 8 全26体の CD を `0.948` 前の値へ復元（雑魚22体 `2/2`・ボス4体 `3/3`）。

## 0.945.221143（2026-12-24、Pickleが修正）
- リィン（`p2`）の固有特性「風読み」の回避率を **40% → 60%** に強化（被弾処理2箇所＋特性表示）。
- リィン（`p2`）の操作時間を `scout` 標準 `6.5s` から個別で **7.0s** に延長（`moveLimitFor`＋盤面・下部バー・詳細表示の計4箇所）。
- `GAME_VERSION` / `BUILD_NO` を `0.945.221143` / `945` に更新。

## 0.944.221143（2026-12-24、Pickleが修正）
- カイト（`s1` / `rookie_warrior`）の進化アイコン画像 `assets/e0b07866dce1b8dd.webp` を、`evoFull`（`assets/bf0664bd586a624d.webp`）から下端まで綺麗に収まる位置で再クロップした画像に差し替え（従来の下10px透明による水平見切れを解消）。プログラムの描画ロジックは変更なし。
- キャッシュ更新のため `GAME_VERSION` / `BUILD_NO` を `0.944.221143` / `944` に更新。

## 0.943.221143（2026-12-24、Pickleが修正）
- Chapter 7 Stage 6（7-6「竜墓の最奥・扉の前」`doorCeremonyCheck`）で、`const LN` が未定義のまま `LN('f11', 's6425')` を呼んでおり、カイトが扉の前に立つと `ReferenceError` で進行不能になっていた致命的バグを修正。
- 横断スキャンで見つかった同じ未定義 `LN` 呼び出し（Chapter 6 Stage 3 双星の名乗り `L10799`：`LN('f31', 's6412')` / `LN('f30', 's6413')` / `LN('f26', 's6414')`）にも `const LN` を追加して同時修正。
- `GAME_VERSION` / `BUILD_NO` を `0.943.221143` / `943` に更新。

## 0.942.221143（2026-12-24、Pickleが修正）
- Chapter 7 Stage 3（7-3「竜墓の民の集落」）で、モブの「竜墓の民の弓手」（`ch7w3e3`）の `presetArt` を `en_tombarcher` → `en_tombguardian` に変更し、ミオ（`ch7w3e0`）と同じ見た目で2体並んでいた問題を解消。
- `GAME_VERSION` / `BUILD_NO` を `0.942.221143` / `942` に更新。

## 0.941.221143（2026-12-24、Pickleが修正）
- 儀式ステージ（`_ceremony`）の下部主役1枚カードを大型デザイン化（`w-16 h-16` 金枠ポートレート・名前 `text-base font-black`・太め HP バー `h-2.5`・`text-xs` 情報行・`min-h-[96px]`）。通常2行相当の高さに収めて盤面サイズの変化を防止。
- `GAME_VERSION` / `BUILD_NO` を `0.941.221143` / `941` に更新。

## 0.940.221143（2026-12-24、Pickleが修正）
- 儀式ステージ（`_ceremony`：円卓着席・抜剣・扉の儀式）の下部ステータス欄（`renderPartyBar`）を、**今移動する1キャラだけ**全幅1枚で表示する仕様に変更。常に1行高に保たれるため、誰に交代しても盤面サイズが変化しない。
- `ceremonyShowCurrent()` の出現マス探索フォールバック（0.939）を維持。
- `GAME_VERSION` / `BUILD_NO` を `0.940.221143` / `940` に更新。

## 0.939.221143（2026-12-24、Pickleが修正）
- 儀式ステージ（`_ceremony`：円卓着席・抜剣・扉の儀式）中は下部ステータス欄（`renderPartyBar`）を非表示にし、盤面を最大サイズで表示。
- `ceremonyShowCurrent()` の出現マス探索にフォールバック（盤面の下から空きマスを走査、`seat` / `sword` / `swordfront` 回避）を追加し、どの編成でも出現詰まりが起きないよう強化。
- `GAME_VERSION` / `BUILD_NO` を `0.939.221143` / `939` に更新。

## 0.938.221143（2026-12-24、Pickleが修正）
- 全ステージの下部ステータス欄（`renderPartyBar`）から、お助け参戦（`_storyJoin`）と儀式ユニット（`_ceremony`）も除外。
  - もともと `_support`・`_imperial`・`_allyGuest` は除外済みだったため、今回の追加で **お助けキャラ系は全ステージで盤上表示のみ** になり、下部カードが3行目に増えて盤面が狭くなる問題を解消。
- 盤上での表示・操作・HPゲージは従来どおり利用可能。
- `GAME_VERSION` / `BUILD_NO` を `0.938.221143` / `938` に更新。

## 0.937.221143（2026-12-24、Pickleが修正）
- 通常挟撃の槍貫通（`0.8倍` 追撃）を撤廃し、貫通計算をシンプル化。
- 壁・岩越しの槍スニークアタック（`wallSoloAttacks`）のみ、特例として **敵A単体 ×1.8（浮き文字「貫通アタック！」）** に変更（敵Bへの追撃貫通なし）。
- 関連する説明文をすべて同期修正（特性表示 `buildTraitTexts` の「80%貫通」削除・槍「壁・岩越しに貫通アタック可（×1.8）」表示、`JOB_DESCS.lancer` および `I18N_STR` `s0246`・`h0096` 等）。
- `GAME_VERSION` / `BUILD_NO` を `0.937.221143` / `937` に更新。

## 0.936.221143（2026-12-24、Pickleが修正）
- 特性表示（`buildTraitTexts`）で、弓・槍キャラにも「壁・岩越しにスニークアタック可」を表示するよう統一（`t.wallSneak || ch.weapon === 'bow' || ch.weapon === 'spear'`）。
- `GAME_VERSION` / `BUILD_NO` を `0.936.221143` / `936` に更新。

## 0.935.221143（2026-12-24、Pickleが修正）
- 味方1体越しの単独攻撃「ターミナルアタック（TA）」を共通特性 `allyTrick: true` として追加（`allyTrickTargetOf()` 新設、`wallSoloAttacks()` 統合）。
- 住み分け整理：
  - **SA（壁・岩越し）**：弓・槍
  - **TA（味方1体越し）**：斥候（`scout` / `windscout`：スズ・リィン）、忍者（`ninja`：シノブ）
  - **SATA（SA＋TA 両方）**：シーフ（`thief`：オヤビン・レイア）、楔の守り手（`wedgescout`：レイヴン）
- 特性欄と各ジョブ説明文を合わせて更新。
- `GAME_VERSION` / `BUILD_NO` を `0.935.221143` / `935` に更新。

## 0.934.221143（2026-12-24、Pickleが修正）
- オヤビン（`n18`／`thief`）にも `wallSneak: true` 特性を追加し、壁・岩越しのスニークアタックを発動可能に（クリティカル率30%もそのまま適用）。
- シーフのジョブ説明に「壁や岩越しにスニークアタック可」を追記。
- `GAME_VERSION` / `BUILD_NO` を `0.934.221143` / `934` に更新。

## 0.933.221143（2026-12-24、Pickleが修正）
- レイヴン（`f29`／`wedgescout`）に `wallSneak: true` 特性を追加し、`wallReachThrough` および `wallSoloAttacks` で剣のまま壁・岩越しのスニークアタックを発動可能に（`wallCrit: +15%` とも噛み合う設計）。
- 特性表示に「壁・岩越しにスニークアタック可」を追加。
- `raven_wedge` / `raven_wedge_evo` の `wallDamage: 1` 固定指定を削除し、通常の壁ダメージ判定（有利属性で99など）へ戻すよう修正。
- `GAME_VERSION` / `BUILD_NO` を `0.933.221143` / `933` に更新。

## 0.932.221143（2026-12-24、Pickleが修正）
- ジークフリート（`n20`／`dragonslayer`）の対竜特効 `dragonMult` を **×1.6 → ×3.0** に強化（対象は `en_bahamut` / `en_wyvern` / `en_dragonguard` / `en_dragonpriest` の4種、他キャラへの影響なし）。
- `GAME_VERSION` / `BUILD_NO` を `0.932.221143` / `932` に更新。

## 0.931.221143（2026-12-24、Pickleが修正）
- Chapter 5 WAVE 4 冒頭（`L6814`）で WAVE 3 の名乗りと重複していた `s6354`・`s6355` を削除し、`s6356`（「元の祠が保たないってのは、本当か」）から自然に繋がるよう修正。
- 小説 S1（`NOVEL_SECTIONS` および `docs/pincer_tactics_novel_season1.md`）にも残っていた同じ二重名乗り5段落（「やはりあんたか」「名乗りは既に済んでいた。」「ここで明かされたのは〜」）も削除して同期。
- `GAME_VERSION` / `BUILD_NO` を `0.931.221143` / `931` に更新。

## 0.930.221143（2026-12-24、Pickleが修正）
- ストーリーの敵側死霊化（`sweepChapterWraiths()`）で、復活した死霊の消滅ターン数 `_wraithTurnsLeft` を `1 → 2` に変更（HP/ATK半減は維持）。
- Chapter 5（`chapterIndex === 4`）の死霊化条件を、章全体から **死霊術師モルグ（`presetArt === 'en_necromancer'`）生存中のみ** に限定。モルグを倒せば以降の敵は死霊化しない。
- `GAME_VERSION` / `BUILD_NO` を `0.930.221143` / `930` に更新。

## 0.929.221143（2026-12-24、Pickleが修正）
- `docs/pincer_tactics_novel_season1〜4.md` の全段落を空行区切り（`\n\n`）に統一し、GitHub 表示でセリフと地の文が1行にくっつく問題および不揃いな空行を解消。
- `0.928` で追加した末尾ビートのうち、直後に元から地の文があった重複箇所を `NOVEL_SECTIONS`・`docs/` md の両方から整理。
- `GAME_VERSION` / `BUILD_NO` を `0.929.221143` / `929` に更新。

## 0.928.221143（2026-12-24、Pickleが修正）
- ゲーム内小説 `NOVEL_SECTIONS` 全33章に残っていた、地の文・話者なしの連続セリフ **138箇所（全374行）** すべてに、話者と表情・仕草・情景ビートを追加（連続ゼロ化）。
- Ch21・Ch22 の小説内に残っていた自己名乗り・勝敗説明口調5箇所も自然な表現に整理。
- `docs/pincer_tactics_novel_season1〜4.md` にも同じ情景ビートを同期追記。
- `GAME_VERSION` / `BUILD_NO` を `0.928.221143` / `928` に更新。

## 0.927.221143（2026-12-24、Pickleが修正）
- ランスロット（`f30`）・ガウェイン（`f31`）の円卓着席後の決め場面4行（`s5303` / `s5304` / `s6234` / `s6235`）に、普段の気さくさを残しつつ忠義と敬意が滲む表現を追加。
- `GAME_VERSION` / `BUILD_NO` を `0.927.221143` / `927` に更新。

## 0.926.221143（2026-12-24、Pickleが修正）
- Ch1 ヴァルハルト初遭遇（`s2655` / `s2656`、および小説 S1 `NOVEL_SECTIONS`・`docs/pincer_tactics_novel_season1.md`）を、自分から名乗ったり便りを明かしたりせず思わず名前を漏らしてしまう自然な流れに変更。
  - `s2655`：「まさか……お前は……カイトか……？」
  - `s2656`：「俺の名を……？　まさか、村長が言ってた俺を預けた騎士……ヴァルハルトなのか！　なぜ魔物の側にいる」
- `s6387`（ガウェイン二重名乗り＋先走り「カイト」呼び）と `s7441`（ランスロット S1 `s6458` との説明重複）を自然な言い回しに整理。
- `GAME_VERSION` / `BUILD_NO` を `0.926.221143` / `926` に更新。

## 0.925.221143（2026-12-24、Pickleが修正）
- 小説 S1（`NOVEL_SECTIONS` / `docs/pincer_tactics_novel_season1.md`）の Ch1 ヴァルハルト初遭遇を本編 `s2655` と整合（「久しいな、カイト」→「大きくなったな、カイト。村長から、時々便りはもらっていた」、「背は伸びたか。剣もだ」→「……剣を持つまでに、育ったんだな」、「理由は語らん」および直後の振り返り文も統一）。
- 残存キー `s5187`（「剣もだ」）およびガルバン修練 `s6169`（「降りた理由は語らん」）を本編設定と統一。
- 小説リーダー `NOVEL_SECTIONS` の地の文とセリフ（`「…」`）が同じ段落に混在していた **192段落** を、セリフ独立行（`+240`段落）へ自動分割。
- `GAME_VERSION` / `BUILD_NO` を `0.925.221143` / `925` に更新。

## 0.924.221143（2026-12-24、Pickleが修正）
- Ch3 出港シーン（本編 `L6585` およびゲーム内小説 S1 / `docs/pincer_tactics_novel_season1.md`）に、Ch6 の異母兄弟開示への軽い伏線・ホッコリ閑話4行（`s10402`〜`s10405`：スズの「眉間のシワそっくり」ツッコミ → カイト＆ヴァルハルトの否定 → ミリアの「突っ込んだら負けなのでしょうか…」心の声）を追加。
- Ch1 双星戦 `s5190`（`['B', 'en_twin_a', 's5190']`）が盤上吹き出しで画面端から見切れていたため、会話ダイアログ枠（`['E', 'en_twin_a', 's5190']`）へ変更し、`（白銀の騎士の視線が、一瞬カイトで止まった）` の括弧付き描写に改善。
- `GAME_VERSION` / `BUILD_NO` を `0.924.221143` / `924` に更新。

## 0.923.221143（2026-12-24、Pickleが修正）
- 全セリフ起点監査（3,186行）で見つかった設定要約文の誤混入・誤字・名乗り重複・勝敗/仕様チュートリアル口調・脈絡/根拠不明の箇所を計41件更新（セリフ・本文修正39件＋図鑑格上げ2件）（`index.html` の `I18N_STR` およびゲーム内小説 S1 `s5199` 同期）。
- 修練会話の良いエピソードを公式設定へ格上げ：`f3` ガルフ（笑わなければ動けなかった戦場と殿の誇り）、`n8` セラ（恐怖で誓いを破りかけた夜と迷いごとの誓い）を `index.html` 図鑑および `docs/CHARACTERS.md` に追記。
- ガルバン修練 `s4588` の「席を降りた理由は語らん」を S2 本編（L7364）と整合させ、ヴァルハルト `s4423`・`s4743`・`s5199`・`s6026`・`s6027` やカイト `s6252`、フリーレン `s7736` を分かりやすい日本語へ明確化。
- S3 レン `s9230` / `s9279` の誤字「分隊の分隊」、S4 マーリン `s10216` の三人称設定文混入、S2 バルガス `s7440` の自己紹介重複、Ch21 スズ `s9236` / `s9255` の突然名乗り、勝敗説明口調19件を自然な会話へ全面改稿。

## 0.922.221143（2026-12-24、Muse）
- **レオナール詳細の放浪者表示**：詳細画面のジョブ表示がジョブ固有バッジ（赤魔道士）のままだったため、共通判定 `jobBadgeOf(c)`（契約コメント付き）を新設し、放浪者（`free`）は「放浪者」と表示するよう統一。図鑑詳細・編成詳細・戦闘詳細の3経路すべてに適用し、他の放浪者キャラ（ジョブ側 badge が放浪者）と揃えた。戦闘詳細のHP行も図鑑・編成と同じく放浪者は「放浪者（自動行動）」表示にした。称号「積呪の赤魔道士」とジョブ説明文は従来どおり。新規テキストなし（「放浪者」は既存i18n辞書・カタログに登録済み）のためi18n同期不要。
- 検証：JS構文チェック（node --check）OK。`jobBadgeOf` 単体確認でレオナール（redmage＋free）→「放浪者」、非放浪者の赤魔道士→「赤魔道士」。バージョン末尾221143は前版流用。実機未確認。

## 0.921.221143（2026-12-24、Muse）
- **レオナールのバインド初回100%**：レオナール（n31）のスキル「魂縛十字」（`curse_cross_bind`）の `rootChance` を0.7→1.0へ変更。敵のレジストは同じ状態異常が成功するたび+25%ずつ上がる既存共通処理（`tryApplyStatus`／`addResBonus`）のままなので、初回は必ず足止めし、繰り返すほど効きにくくなる。ボスの最低レジスト等も既存どおり効く。スキル説明文から「70%の確率で」を外し、i18n（s2028・I18N_EN・カタログ2ファイル）を同期。
- 検証：JS構文チェック（node --check）OK。VM実地リプロ（スキル発動率を100%に固定）で、レジスト0の敵へ初回足止め成功（rootT=1、resBonus 0→0.25、レジスト0.25）、resBonus0.25からも成功して0.5へ上昇、resBonus0.75／1.0ではレジストで失敗、エラーゼロ。バージョン末尾221143は前版流用。実機未確認。

## 0.920.221143（2026-12-24、Muse）
- **レオナール放浪者化＋1マスあけた攻撃**：レオナール（n31）をプレイアブルから放浪者（`free: true`）へ変更。編成に入れると自動行動し、挟撃・チェーンの端点にはならず、図鑑では「放浪者（自動行動）」表示、表示順も放浪者列へ移動。スキル「魂縛十字」（`curse_cross_bind`）に共通宣言 `roamerKeepDist: 2` を付け、汎用放浪者行動が新共通ヘルパー `freeMoveToSkillRange`（契約コメント付き）で「スキルが届き、かつ1マスあけた距離（マンハッタン距離2）」のマスを最優先に選んで移動してから攻撃するようにした。隣接している場合も距離2のマスへ下がってから放つため、バインドした敵は近づけず殴り返せない。ダメージ倍率・バインド確率・乱数消費は従来どおり。スキル説明文と図鑑プロフィールを新仕様へ更新し、i18n（s2028・s1592・I18N_EN・カタログ2ファイル）を同期。VS AI評価用 `FREE_ACT_PROFILE` に n31（steps3・range2・mult1.35）を追加。セーブ互換：`free` は DESIGN_FIELDS のため既存セーブのレオナールにも公式追随で放浪者化が反映され、所持・レベル・編成入りはそのまま（カスタマイズで free を変更済みの場合はその設定を保持）。
- 検証：JS構文チェック（node --check）OK。VM実地リプロで、隣接開始（距離1）→距離2へ下がって攻撃し敵HP5000→4812・足止め rootT=1、距離3開始→距離2へ接近して攻撃し敵HP5000→4808、両方エラーゼロ。足止め中は敵ターンで `_noMove` となり移動できない経路を確認。バージョン末尾221143は前版流用。実機未確認。

## 0.919.221143（2026-12-24、ピクル）
- **フロスト `iceChain`（氷結連鎖）大型敵エッジケース修正**：`getUnitAt(mx, src.y + dy) || getUnitAt(mx, src.y + (src.size || 1) - 1 + dy)` の `||` 短絡で、2×2 以上の敵の `dy = +1` 側が自身を返して真下の敵へ連鎖しなかった不具合を `const ny = dy === -1 ? src.y - 1 : src.y + (src.size || 1); const occ = getUnitAt(mx, ny);` へ修正。
- `GAME_VERSION = '0.919.221143'`・`BUILD_NO = 919` 統一。`I18N_STR` 8,082件 / `I18N_EN` 7,017件（JSONパース確認済み、Node.js未導入のため `node --check` は未実施）。

## 0.918.221143（2026-12-24、Muse）
- **ライデン落雷**：ライデン（p4）のスキルパターン `diag_thunder`（斜めX字・紫電雷撃）に共通処理 `thunderChain: [0.75, 0.5]` を宣言し、スキルが当たった敵以外の生存敵からランダムに最大2体を選んで雷を落とすようにした（近い敵への連鎖ではない）。味方へは落とさず、同じ敵へ二重に落とさず、候補が足りなければある分だけ。倍率は本体1.5に対し1体目0.75（半分）→2体目0.5へ減衰。乱数は既存の共通 `shuffleArr`（Math.random）で命中時に候補数-1回消費する。雷エフェクト（thunder）と「落雷！」表示（s10400）付き。感電等の状態異常は既存の命中時特性のまま新規追加なし。スキル説明文を更新しi18n（s0414・I18N_EN・カタログ2ファイル）を同期。
- **フロスト氷結連鎖**：フロスト（p9）のスキルパターン `absolute_zero`（5×5十字抜き・絶対零度）に共通処理 `iceChain: [0.75, 0.5, 0.35]` を宣言し、命中した敵の上下1マスの敵へ追撃、追撃された相手からさらに上下1マスへ連鎖するようにした（幅優先、既命中・既追撃は除外し無限ループなし、味方は巻き込まない）。倍率は本体1.5に対し連鎖の深さで0.75→0.5→0.35へ減衰し、それより深い連鎖は0.35で止める。氷エフェクト（ice）と「氷結連鎖！」表示（s10401）付き。凍結等の状態異常は既存の命中時特性のまま新規追加なし。乱数は消費しない。スキル説明文を更新しi18n（s1925・I18N_EN・カタログ2ファイル）を同期。
- 検証：JS構文チェック（node --check）OK。VM実地リプロで、ライデンは中心命中-360＋他敵ランダム2体へ落雷-176／-118（候補1体のみの場合は1体へ-176）、フロストは本体命中＋上下連鎖-292→さらに上下-194、両方とも味方HP不変・対象外の敵は無傷・エラーゼロ。バージョン末尾221143は前版流用。実機未確認。

## 0.917.221143（2026-12-23、Muse）
- **イグニス炎の巻き込み**：イグニス（p3）のスキルパターン `col_flame_ring`（縦1列・業火の大柱）に既存の共通処理 `flameWave: 0.75`（本体倍率1.5の半分）を宣言し、攻撃が当たった敵の周囲8マス（斜め含む）の敵も炎で燃やすようにした。中心の敵は巻き込み対象から除くため二重ダメージにならず、味方は巻き込まない。あわせて `flameWave` 共通処理に契約コメントを付け、周囲8マスへ炎エフェクト（fire）を出すようにした（天覇ダイブ・緋翼の炎波も同じ表示になる）。スキル説明文を「自分と同じ縦1列すべてを焼き払い、命中した敵の周囲も炎で燃やす」へ更新し、i18n（s1928・I18N_EN・カタログ2ファイル）を同期。火傷等の状態異常は既存の命中時特性のまま新規追加なし。JS構文チェック（node --check）とVM実地リプロ（中心命中、周囲の敵へ炎波 -93／-116、味方HP不変、炎エフェクトは中心周囲8マスちょうど、エラーゼロ）OK。バージョン末尾221143は前版流用。実機未確認。

## 0.916.221143（2026-12-23、Muse）
- **跳躍ダイブ演出（ヴァルハルト天覇ダイブ／ペルシヴァル跳槍カムラン）**：共通ヘルパー `leapDiveMove`（契約コメント付き）を新設し、飛び立つ時にユニットがシュッと上へ移動しながら消え（leap-out 170ms）、着地マスへ上から降りて現れ（leap-in 190ms）、降りた瞬間に周囲攻撃範囲へ拳（blunt）エフェクト＋盤面の小さな揺れで着地衝撃波を出す。ヴァルハルト（放浪者 f11）はカットイン後に跳躍して着地十字へ衝撃波、敵の跳躍（enemy.leap）も同じ経路。ペルシヴァル（n2）は位置が変わらないため、その場で飛び上がって消え→着地で現れ、桂馬マスの攻撃範囲へ衝撃波を出す攻撃モーションとして `diveLeap` フラグ（camlan_dive／tenha_dive／tenha_dive_evo）で共通処理。ダメージ・攻撃範囲・乱数消費は不変、待ちは約360ms×fxScaleのみで衝撃波FX完了は待たない。演出OFFではアニメーションと待ちを省略。新規テキストなし（i18n同期不要）。JS構文チェック（node --check）とVM実地リプロ（ヴァルハルト：天覇ダイブ -634／着地の衝撃 -152、ペルシヴァル：着地の衝撃 -163、位置不変、エラーゼロ）OK。バージョン末尾221143は前版流用。実機未確認。

## 0.915.221143（2026-12-23、ピクル）
- **小説リーダーを通常名モード（`!state.devNames`）の自動置換に対応**：`novelText(raw)` を追加し、`renderNovelList()` と `openNovelSection()`（タイトル・本文・画像キャプション）で `DEV_PAIRS`（全78ペア、長さ降順）を通して原作名→通常名へ自動切替。
- 2文字以下（`ヴェイン ↔ バン`）は前後がカタカナでないときだけ置換する境界判定を入れ、「バンド」「カバン」等の誤爆を防止。
- `GAME_VERSION = '0.915.221143'`・`BUILD_NO = 915` 統一。`I18N_STR` 8,080件 / `I18N_EN` 7,012件（JSONパース確認済み、Node.js未導入のため `node --check` は未実施）。

## 0.914.221143（2026-12-23、ピクル）
- **なろう＆中高生向け小説リライト決定版（`index.html` 内 `NOVEL_SECTIONS` ＋ `docs/pincer_tactics_novel_season3/4.md` 完全同期）**
- **ゲーム見出し `【ステージN「…」】` 55箇所を全削除**（S1: 55 → 0件、全シーズンで 0件）。
- **S4（Ch25〜32）オウム返し率を 44.2% → 4.1% に激減**（Ch28 冒頭の `スズ`/`ゴウセル`、Ch31 `メリオダス` 残存名乗り＆`ディアンヌ` 動作修正を含む計202件を整理）。
- **S3（Ch17〜24）五感・臨場感密度を 5.7 → 12.1（約2.1倍）に強化**（匂い・鉄の音・旗の鳴り・汗・火花など147箇所補強）、S3 オウム返し率も **9.4% → 0.0%**。
- `GAME_VERSION = '0.914.221143'`・`BUILD_NO = 914` 統一。`I18N_STR` 8,080件 / `I18N_EN` 7,012件（JSONパース確認済み、Node.js未導入のため `node --check` は未実施）。

## 0.913.221143（2026-12-23、ピクル）
- **① 削除跡バグ解消** `Ch25 s10001`（フリーレン）の「久しぶり。、魔法使いだよ。」→「久しぶり。フリーレンだよ。」（プレイヤー表示 0件）。
- **② メタ説明口調5件を改稿** `Ch21 s9221`（「僕らの操作だね」「最大2分隊まで連鎖」）、`Ch21 s9222`、`Ch22 s9263`、追加検出した `s9288`・`s9306`（「負けは俺たちの全滅だ」等）を自然な会話へ（`I18N_STR`・`NOVEL_SECTIONS` ともに **0件**）。
- **③ カイトのワンパターン連呼解消** `Ch26 s10056` / `Ch27 s10110` / `Ch28 s10155` / `Ch29 s10210` / `Ch30 s10255` をそれぞれの場面・相手に寄り添った台詞へ書き分け。
- **④ 初見 `[？？？]` の橋渡し** `Ch28 s10155` に「王殺しの夜」の文脈（七人が裏切り者にされた夜）を補足、`Ch31 s10309` でゴウセル・マーリン・エスカノール合流も明示。
- `GAME_VERSION = '0.913.221143'`・`BUILD_NO = 913` 統一。`I18N_STR` 8,080件 / `I18N_EN` 7,012件（JSONパース確認済み、Node.js未導入のため `node --check` は未実施）。

## 0.912.221143（2026-12-23、ピクル）
- **意味反転バグ8箇所を修正**（`0.908` 置換跡の「大事なのは〜碑を占拠されることだ／暴走させることだ」等 → 誤反転 0件確認済み）。
- `0.911` の削除跡バグ（「久しぶり。、魔法使いだよ。」→「久しぶり。フリーレンだよ。」）を修正（`。、` 0件確認済み）。
- S3・S4 に残っていたカンマ・読点付きの自己名乗り（85件 → 7件：`I18N_STR` 74件＋`NOVEL_SECTIONS` 5件）を除去。
- 小説全33章（プロローグ〜Ch32）で前後から話者が分かりにくかった連続セリフ **計132箇所**（Ch17〜32で117箇所＋Ch0〜16・Ch21/22/32で15箇所）に、各キャラの自然な動作・視線・情景ビートを追加（前後の流れで分かる箇所・推測を避けるべき箇所は温存）。
- `GAME_VERSION = '0.912.221143'`・`BUILD_NO = 912` 統一。`I18N_STR` 8,080件 / `I18N_EN` 7,012件（JSONパース確認済み、Node.js未導入のため `node --check` は未実施）。

## 0.911.221143（2026-12-23、ピクル）
- バルガス（`p1`）の `s9xxx`/`s10xxx` 全35行を全面改稿：「私はバルガス、〜である」の片言おじさん口調を廃止し、`CHARACTERS.md` に沿った寡黙で凛とした女性重騎士の自然な口調へ統一（`NOVEL_SECTIONS`・`docs/` 同期）。
- S3・S4 の自己名乗り連呼（「俺はメリオダスだ」「俺はバンだ」「僕はレンだね」「私はマーリンよ」「僕はゴウセルである」「私はエスカノールである」等）を `I18N_STR` 32件＋`NOVEL_SECTIONS` 68件から一掃（全0件確認済み）。
- 小説リーダー `openNovelSection()` を拡張し、`STAGE_BG_ART` 内蔵スプラッシュ（data URI）を直接参照できるよう対応（容量増を約 +5.9KB 程度に抑制）。横長・縦長イントロ・立ち絵ともスマホで収まる `max-h-80 object-contain` へ改善。
- `NOVEL_ART` に既存アセット23件を追加し、S1 Ch3（黒曜の騎士 `en_twin_b`）と S2〜S4 全24章へ **計83枚の挿し絵・専用水彩スプラッシュ** を配置（小説全体で **29枚 → 112枚**）。
- `NOVEL_SECTIONS` と `docs/pincer_tactics_novel_season3.md` / `season4.md` の仕上げ改稿（Ch24 レン「だね」3連発修正、Ch32 終幕の話者迷子解消、最終段落引き締め）。
- `GAME_VERSION = '0.911.221143'`・`BUILD_NO = 911` 統一。`I18N_STR` 8,080件 / `I18N_EN` 7,012件（JSONパース確認済み、Node.js未導入のため `node --check` は未実施）。

## 0.910.221143（2026-12-23、Muse）
- SEASON3/4スプラッシュ104点（wave88点＋intro16点）をassets/個別ファイルではなくindex.html内蔵data URIへ変更。圧縮はwave 880×495→660×371・intro 800×1600→600×1200、WebP q48（原画43.48MB→圧縮後約5.03MB、index.htmlは約12MB）。表示アスペクト比・キー（wave_ch17_w1〜wave_ch32_w5／intro_ch17〜intro_ch32）・配線は不変で、assets/104点のアップロードは不要になった。原画は segen-work/splash_s34/ に保持。index.html側BUILD_NOの908表記（sw.js 909と不一致）も910へ統一。JS構文チェック（node --check）・内蔵104点のデコード／寸法照合OK。バージョン末尾221143は前版流用。実機未確認。

## 0.909.221143（2026-12-23、Muse）
- SEASON3 Ch17〜24・SEASON4 Ch25〜32のスプラッシュを既存仕様（Ch2〜8実測）どおり作り直し：ステージごとユニーク絵88点（wave_ch17_w1〜wave_ch32_w5、880×495）＋章イントロ縦長16点（intro_ch17〜intro_ch32、800×1600、introArt配線）。共通プール代替を解消。水彩・人物なし・文字なし。新規アセット104点。JS構文チェックOK。バージョン末尾221143は前版流用。

## 0.908.221143（2026-12-23、Muse）
- ピクル小説レビュー（docs/REVIEW_NOVEL_FULL_PICKLE.md）反映：SEASON3 Ch17〜24・SEASON4 Ch25〜32を台本形式から本格小説化（各章約5,500〜7,900字、地の文・情景・戦闘描写追加、台詞は正本保持・メタ語置換）。Ch24ラスト（自治連盟の湯気）とCh32ラスト（名前を呼んで乾杯）の重複定型を書き分け。
- 正本 docs/pincer_tactics_novel_season3.md／season4.md を新規作成し、ゲーム内 NOVEL_SECTIONS Ch17〜32と同期（gate判定は従来どおり）。小説は日本語のみのためi18n同期なし。
- 申告：挿し絵は未追加（S2〜S4は0枚のまま、計画はNOVEL_ILLUSTRATION_PLAN.md）。docs/narou/ のep01・ep02はローカル原稿あり・GitHub未配置。バージョン末尾221143は前版流用。JS構文チェックOK。

## 0.907.221143（2026-12-23、ピクル）
- Ch20 W1〜W5 の `s3Gimmick.captain` を `false` に修正（`_captain` 敵が存在しないため、W6 の `ch20w6boss` のみ `true` を維持）。
- `s3GimmickTurnStartCheck()` で盤面に `_captain` がいる時だけ「大将を倒せば分隊が動揺する！」を出すよう改善し、`s3FlagCheck()` に下端2行が満席の際の全盤面フォールバック（配置確定後に `_s3FlagTaken = true`）を追加。
- `I18N_STR` の `s9xxx`（11件）・`s10xxx`（10件）とゲーム内小説 `NOVEL_SECTIONS`（Ch6「勝利条件」・Ch21「お助け」含む計23箇所）のメタ語・ゲーム用語（「勝ち筋」「勝利条件」「お助け」「非殺傷」）を自然なセリフ・地の文へ同期修正（テッサ `s9158` の加入済み整合・レン `s9379` 語尾含む）。
- `docs/pincer_tactics_novel_season2.md` の Ch14（L1735）・Ch15（L2019）の見出し改行抜けを修正（全8章の `##` 見出し復元）。
- `GAME_VERSION = '0.907.221143'`・`BUILD_NO = 907` 統一。`I18N_STR` 8,080件 / `I18N_EN` 7,012件（JSONパース確認済み、Node.js未導入のため `node --check` は未実施）。

## 0.906.221143（2026-12-23、Muse）
- ゲーム内小説リーダーをChapter 8までからChapter 32まで拡張。SEASON2 Ch9〜16は小説原稿（pincer_tactics_novel_season2.md）全文、SEASON3 Ch17〜24・SEASON4 Ch25〜32は台詞正本から小説形式で収録。各章gate=章番号（クリア済み章だけ読める既存判定のまま）。小説は日本語のみのためi18n同期なし。JS構文チェックOK。バージョン末尾221143は前版流用のまま。

## 0.905.221143（2026-12-23、Muse）
- SEASON3後半Ch21〜24（21ステージ）とSEASON4「名前で呼ぶ食卓」Ch25〜32（44ステージ）を実装。章選択はSEASON 3=Chapter17-24、SEASON 4=Chapter25-32。
- SEASON4設計・全台詞は docs/SEASON4_DESIGN.md／docs/CHAPTER25-32_DIALOGUES.md（s10000〜s10399、400行）。七つの大罪は既存キャラを敵→ゲスト、新規キャラ・新規絵なし。罪名の碑は旗マス判定を流用。
- i18nはI18N_STR（en=jp）・I18N_EN・カタログ2ファイルへ同期。JS構文・構造照合OK。実機バランス未確認。バージョン末尾221143は前版流用のまま。

## 0.904.221143（2026-12-23、Muse）
- 章選択のシーズン表示を「SEASON 1／2／3」に変更。i18n（I18N_EN・カタログ2ファイル）同期。バージョン末尾221143は前版流用のまま。

## 0.903.221143（2026-12-23、Muse）
- シーズン3「百の旗、ひとつの食卓」Ch17〜20を実装（Ch17「麦の荷車が来ない」6・Ch18「鉄火町アンヴィル」6・Ch19「港町ポルト」5・Ch20「学術都市アステル」6、計23ステージ）。章選択にシーズン3（Chapter 17-20）を追加し、解放は前章クリア判定のまま。
- 台詞は docs/CHAPTER17-24_DIALOGUES.md の s9000〜s9217（218行）を events／afterEvents へ反映し、話者は guests 表で盤面配置と対応（テッサはCh20お助け、クリス／ルディ／スパイクは領主として敵配置）。i18nは I18N_STR（en=jp）・I18N_EN・カタログ2ファイルへ同期。
- 新ギミックを共通処理 s3GimmickTurnStartCheck／s3FlagCheck／s3CollapseCheck（契約コメント付き）に正規化：分隊（_squad敵を大量配置）、崩し（Ch18〜、プレイヤー挟撃時に近くの分隊へ最大2分隊まで連鎖ダメージ、乱数なし）、旗取り（旗マスに立てば義勇兵分隊が加勢、同時2分隊まで・攻撃力最小で挟撃の片側）、大将動揺（Ch20〜、大将撃破で周囲2マスの分隊の攻撃カウント遅延）。
- 新規キャラ・新規絵なし（既存キャラ・既存敵絵のみ）。JS構文チェックOK。バージョン末尾221143は前版流用のまま。

## 0.902.221143（2026-12-23、ピクル）
- 円卓着席儀式の誘導を、登場本人の自己申告からモルガナ（`n4`）が1人ずつ名前を呼んで送り出す構造へ変更（`ceremonyEntranceLine()` / `ceremonyGuide()`）。
- `CEREMONY_ENTRANCE`（全11人）と着席の誓い（`s5284`〜`s5293`）を全面改稿。コピペ調を解消し、`s5288`（ヴァルハルトの「まだ返さない」表現）・`s5287`（バルガスの自己名乗り）・`s5289`（レン）・`s5291`（スズ）を `CHARACTERS.md`・本編設定に合わせて修正。
- `docs/ALL_DIALOGUES_revised.md` のバルガス `new` 語尾修正と着席ブロックを同期。`index.html`・`sw.js` とも `BUILD_NO = 902` 統一。

## 0.901.221143（2026-12-23、Muse）
- 着席儀式のセリフを正史・台詞正本と全文照合して矛盾を修正。登場セリフを全員同一文からキャラ別口調へ（ガルバンは証人として立つ場所、モルガナは助言者の場所、ペルシヴァルは招集で駆けつけた旨を明示し最初の騎士にも登場セリフ）。誓いの口調・席名を修正（ペルシヴァル丁寧語、レンはトリスタンの席）。着席後の「王の席が空いたまま」発言と鞘の再授与の重複を修正。抜剣の「皆の名が揃いましたわ／抜けた」が着席前に流れていたのを抜剣場面へ移動。小説シーズン1へも同期。

## 0.900.221143（2026-12-23、Muse）
- 着席順番制の安全確認。残り1人判定を共通判定 loneAllyDefeat に寄せ、着席・抜剣・扉の儀式中は盤上1人でもゲームオーバーにならないよう明示的に除外した（通常戦闘の残り1人敗北と free 単独の例外は従来どおり）。

## 0.899.221143（2026-12-23、Muse）
- 円卓に置くステージ（着席・抜剣儀式）とCh14席門を作り直し。騎士を下に全員並べず1人ずつ順番に出し、操作できるのはその1人だけ。目的の席／マスは光って▼と名前で示し、着席・到達ごとにセリフを挟む。席門はカイト→ヴァルハルトの順に案内する。

## 0.898.221143（2026-12-23、Muse）
- Release版広告枠のMuse紹介に「紹介コードを使うと、10億トークンがもらえます。」の一文を追加。

## 0.897.221143（2026-12-23、Muse）
- Release版広告枠にMuse紹介を追加（紹介コードK4C9DZ、タップでコピー、報酬なしの旨を明記）。

## 0.896.221143（2026-12-23、ピクル）
- en_dragonsoul未定義を既存アセットで解消。小説シーズン2を磨き、挿絵計画を追加。

## 0.895.221143（2026-12-23、Muse）
- 敵絵9体を新規追加・付け替え：子蟲（蟲の女王／子蟲の女王の増援）、ドラン、名簿の写し手（Chapter 10／13）、炉壁の影（Chapter 11）、霧の写し手（Chapter 15）、封印の残響（Chapter 16最終ボス）、鉄狼傭兵団の斥候・重装兵・弓兵（同一人物の使い回しを解消）。
- 敵図鑑に上記9体のプロフィールを追加。

## 0.894.221143（2026-12-23、Muse）
- シーズン2にギミックステージを追加。Ch10「名の灯」は名の灯2基を5ターン守り切る防衛戦（全て消えると敗北、隣接した味方で灯が回復）。Ch14「席門」はカイトが紋章マス、ヴァルハルトが守護者マスに立って連携すると障壁が開く。Ch16「名前を呼ぶ」は名の灯3基を守りながらの最終戦で、全て消えると敗北。
- 敵の名前と見た目の食い違いを修正（Ch9の守りの像→残滓の騎士、人間の部下のオーク絵→傭兵絵、鉄狼の絵キー統一）。

## 0.893.221143（2026-12-23、ピクル）
- en_ironwolf定義とCh15 STAGE5のafterEvents修正。

## 0.892.221143（2026-12-23、Muse）
- 円卓組のランスロット・ガウェイン・ペルシヴァルを強化。ランスロットHP620・ATK145、湖光の斬撃1.8倍（アロンダイト2.05倍）。ガウェインHP615・ATK148、陽焔の断1.9倍（ガラティン2.15倍）。ペルシヴァルHP600・ATK140（跳槍カムランは2.0倍のまま）。進化形よりは一段弱い位置に収めた。あわせてindex内のBUILD_NOのずれ（889）を892に揃えた。

## 0.891.221143（2026-12-23、Muse）
- レイヴンの楔抜きを前方2マス固定から、上下左右のうち敵が一番多い方向へ2マスを斬る形に変更し、倍率を1.5→1.9（進化・祠の守り2.2）に強化。ランスロットの湖光の斬撃／アロンダイトは扇形のまま4方向自動選択に。テッサの名簿の雷矢は横1列／縦1列のうち敵が多い方を自動選択する形に変更。
- 覚醒倍率（awMult）を全廃し、覚醒でスキル倍率が上がるキャラをなくして全員揃えた（ナギ・レイヴン・ランスロット・ガウェイン・ミオ）。スキル名・説明文とi18nカタログも同期。

## 0.890.221143（2026-12-23、Muse）
- セレスの暁の突きを前方3マス固定から、上下左右のうち敵が一番多い方向へ3マスを突く形に変更（同数は前方優先、ミラー戦の敵側も陣営基準で判定）。範囲が狭い分、倍率を1.5→1.9、進化形・朝凪を1.7→2.1に強化。スキル名・説明文・図鑑文とi18nカタログも同期。

## 0.889.221143（2026-12-23、Muse）
- Chapter選択画面をシーズン1（Chapter 1〜8）／シーズン2（Chapter 9〜16）の階層表示に変更し、一覧をスクロール可能にした（16章一列でスクロールできない問題の修正）。ロック表示と解放判定は従来どおり。

## 0.888.221143（2026-12-23、Muse）
- ピクルレビューの余力項目を反映。Ch12台詞の「残滓」反復を「竜の気配」「あの影」等へ散らし、Ch10・Ch15の「殺すな／殺しはしない」を「倒し切るな／倒し切ったりはしない」へ微調整。台詞ファイルとi18nカタログも同期。

## 0.887.221143（2026-12-23、ピクル）
- Ch1〜16一括確認で見つかった台詞整合17キーを修正（隠したがり口調、モルガナの口調統一、双星の一人称、扉の銘文の整合など）。レビューメモ `docs/REVIEW_CH1_16_PICKLE.md` を追加。

## 0.886.221143（2026-12-23、Muse）
- Chapter 10〜16（40ステージ）を実装し、シーズン2全8章が遊べるようになった。テッサ（Ch10）・ヒルダ（Ch11）・名なしの射手（Ch15）が章クリアで正式加入。台詞499キーを登録、i18n同期（en=jp）。ゲスト配置をCHAPTERS表駆動に正規化し、難易度倍率をCh9〜16まで明示定義。

## 0.885.221143（2026-12-23、Muse）
- 台詞の話者不一致3件を修正（Ch1「カイトだ」の名乗りが白騎士表示、Ch3ナギの名乗りがミリア表示、Ch6モルガナの台詞がミリア表示）。

## 0.884.221143（2026-12-23、ピクル）
- Chapter 9台詞69キー（s7000〜s7093）が `I18N_EN` に誤配置されていた致命的バグを修正し、`I18N_STR` へ移動（en=jp形式）。用語12件を `I18N_EN` へ同期。Museレビューで既存キーへの影響ゼロを確認。

## 0.883.221143（2026-12-23、Muse）
- Chapter 9「空席の銘」6ステージを実装。導入会話はStage 1冒頭、勝利後会話は新規共通処理 `storyAfterEventSupport`（afterEvents表、契約コメント付き）で再生。扉の向こうの声は名前秘匿形式。
- セドリック（f33）はStage 2からゲスト配置、Stage 6勝利後（勝利後会話→章クリア報酬）で正式加入。ヴァルハルトはStage 3・5にゲスト配置。
- 敵は既存流用（残滓・守りの像・記録の守護者）、難易度はシーズン1後半と同帯。台詞69キーを登録、i18n同期（en=jp）。
- 台詞はピクルレビュー指摘4点（往復の必然性、同行の一時／正式分離、表現の反復、キー順）を反映。小説側もガルバン台詞2件の差別化・誤字・編集メモ的文を修正。
- コミット: 本体 `2c13d9c`、ドキュメント `a8a8a03`。

## 0.882.221143（2026-12-23、Muse）
- シーズン2追加キャラ3人を統合: テッサ・リンデン（f34、雷・弓）、ヒルダ・ヴォルク（f35、雷・剣）、名なしの射手（f36、闇・弓）。各9点の絵（立ち絵・アイコン・カットイン・ドット・ドットアイコン、通常／覚醒）。
- 進化なし（覚醒まで）。魔導書プールから3人とも除外。図鑑・影台詞は加入章までゲート（射手は真相文をChapter 16まで出さない二段階ゲート、正式名は未記載）。
- 新規アセット27点。コミット: アセット `eb0c575`、本体 `975343d`。

## 0.881.221143（2026-12-23、Muse）
- セドリック（f33、光・剣）を統合（絵9点、ジョブ「記録守」→後に「銘守」へ改称、魔導書プール除外、図鑑ゲート until=9、影台詞）。
- ソース側の背景修正（バルガス図鑑、ミオ図鑑の同郷記述、小説の空席表現）。
- コミット: アセット `551eb09`、本体 `fd8d62d`。

## 0.880.221143（2026-12-23、Muse）
- 台詞の自然化をプログラムへ反映: 台詞103件置換＋新規53キー（s6438〜s6490）、57行削除、影台詞188件置換。
- 小説にプロローグを追加（世界観・背景は補足として織り込み）、小説リーダーへ反映。
- i18n 343文字列を同期（en=jp）。参照切れゼロを確認。
- コミット: `869686c`。

## 0.879.221143（2026-12-22、ピクル）
- 円卓シーン（Ch6）のモルガナ台詞を「ですわ・かしら」口調へ完全統一（I18N 13件＋小説29箇所同期）。「現代のマーリンを継ぎし者」の決め台詞と「名」の説明を整理。

## 0.878.221143（2026-12-22、ピクル）
- Ch1 Stage 7（バハムート対面）を「まず驚く→倒した後に分身（残滓）と知る」流れへ書き換え。Ch3〜Ch8と小説をセルフチェックし、説明口調・話者ねじれを修正（I18N 12件＋小説22箇所）。

## 0.877.221143（2026-12-22、ピクル）
- Ch1 Stage 7の分身（残滓）説明と、Ch2冒頭のヴァルハルト過去編・ガルバンが呑まれた理由を初見向けに書き換え（I18N 9件＋小説16箇所）。

## 0.876.221143（2026-12-22、ピクル）
- 全375行を通して再監査し、固有名詞の初出順・一人称ブレ・システム説明口調を解消（I18N 13件＋小説25箇所以上）。ランスロット一人称を「僕」へ統一、Ch1 WAVE 6のモブ2体を改名。

## 0.875.221143（2026-12-22、ピクル）
- ストーリー後半の難易度緩和（章別倍率: Ch4 HP×0.85/ATK×0.88 〜 Ch8 HP×0.65/ATK×0.75）。EXTRA・エンドレス・VSには影響なし。

## 0.874.221143（2026-12-22、ピクル）
- 主要メンバーの台詞を自然な会話へ刷新（隠したがり口調の除去等、I18N 18件＋小説29箇所）。

## 0.873.221143（2026-12-22、ピクル）
- 双星の口調統一・矛盾解消、ガルバン決め台詞の重複整理、モルガナ口調調整、Ch6の矛盾・重複行修正、小説へ27箇所同期。

## 0.872.221143（2026-12-22、ピクル）
- ステージ開始時にCh1 Stage 1イントロがちらつく問題を修正（起動時の loadWave でイントロを出さない形へ）。

## 0.871.221143（2026-12-22、ピクル）
- 光浄化を受けた敵が死霊として蘇生しないよう修正（浄化で倒した敵も含む）。

## 0.870.221143（2026-12-22、ピクル）
- Chapter 4以降の死霊（蘇生）が1ターンで消えるよう変更。

## 0.869.221143（2026-12-22、ピクル）
- VSで戦闘が終了しない問題を修正（ギブアップ判定の順序）。双星の増援複製と非殺傷ロック、エンドレス再開時の非殺傷フラグ残存も修正。
- ※ピクル分の詳細はGitHub Releases（https://github.com/kazucho/terra-tactics-ex/releases）に原文があります。ピクル環境では node --check 未実施と各Releaseに明記。

## v699〜v722（2026-12-14〜15）
- v699：土属性の状態異常「泥濘」を追加（スキル命中時50%で1ターン足止め、ドラッグ不可・交換可）。
- v701：シンフォギア最終戦の敵装者6人を約80%暗い影にした。v702〜v703：状態バッジを「攻↓／防↓」等の文言＋上端横並びに変更し、5個以上でも文字を縮小して全て表示するよう修正。
- v712：EXTRA2限定ドロップの修正（オートスコアラー6人を汎用プールから除外）。
- v714：挟撃・チェーンの解決順序を変更（参加者ごとに直接打撃→カットイン→スキル）。EXTRAの絵選択を共通判定へ正規化。
- v715：VSの陣営切替で覚醒アイコンが戻る不具合を修正。敵AIアニメーションを0.1秒/マスへ変更。
- v716：吹き飛ばされた攻撃者のスキルは旧位置で算出した対象セルで解決する現行仕様を維持と決定。チェーン線が吹き飛ばし先へ追随するよう修正。
- v718・v720・v722：WAVE遷移と新規開始のリセットを正規化（共通ヘルパー resetRunStateForFreshStart を新規開始入口13経路に適用、resetWaveCarryFlags 拡大）。経路間不一致はv722で解消。

## v723〜v750（2026-12-15〜17）
- v723：壊れる壁を導入。v724：壁のピップ表示を除去、スキルの壁ダメージを範囲内全壁へ適用。
- v726：EXTRAの敵とイベントゲストがステージ側パックのスキンで表示されるよう修正。
- v727：ロビンのスキルを縦列狙撃へ変更（後にv739で十字2マス・1.6へ強化）。
- v728：2×2ボスの占有マス全てで壁・岩・結界に阻まれるよう修正（unitFootprintBlocked）。
- v730：敵の壁破壊を修正（敵パターン攻撃の壁ダメージ、敵フェーズの壁隣接攻撃、壁隣接位置の評価）。
- v731：エンドレスの地形（壁フォーメーション階約30%）とボス属性7種を現行形にした。
- v732：敵ドラッグ実行を計画経路どおりに正規化し、壁描画のタイル再利用で瞬消え経路を塞いだ。
- v733：重なり占有時の入れ替え相手を先頭一致へ統一。
- v735〜v737：威圧演出（枠光・紫のオーラ・震え）をドット演出ONでも出す形にした。継続震えは「怯えてるみたい」とユーザーが取り消し、v737で撤回（成立時の震えのみ）。v736で水着ノワールのクマ浮輪から針の即死を除去。
- v737：壁越しチェーンの弓・杖通過を撤回し、共通判定 lineCutByObstacle に統一。
- v738：名前モード（dev標準・release改名）と広告スロット（プレースホルダ）を実装。
- v739：ロビンを十字2マス・倍率1.6へ強化。
- v740：スキル実行5分岐の魔法障壁越し、敵AIのスキル期待値の壁考慮、チェーン線の壁横切りを修正。クリスのrelease名衝突を解消。
- v741：オートスコアラー（ファラ・レイア）を弱体化。
- v742：スニークアタックを距離ちょうど2のみに限定。
- v743〜v745：ディアンヌの土の拳（F2絵、最大2つ、0.45秒の隆起アニメーション）。
- v746：フェアリーテイル編を大魔闘演武（ランダムA/Bチーム＋固定最強3戦目）にした。
- v747：ボルグの整地で範囲内の壁も壊せるよう修正。ジェラールの技名を「七星剣グランシャリオ」に変更。槌スキルの壁ダメージ3で魔法障壁も一発で壊れることを申告。
- v748：下位キャラのバランス調整（キング・ムサシ・レイチェル・プリム・ノワール・針クリティカル50%・リリムの死霊・斧鎌0〜3.0倍）。
- v749：v748公開後監査の全件修正とレイチェルの結界越し不可。
- v750：光浄化（ロゼッタ・レイ）とゴウセルの随行化上書きを追加。

## v751〜v784（2026-12-17〜18）
- v751：ゲナウの黒金の羽根に暗闇付与。v750公開後監査の修正（VSで随行化解除されたユニットが陣営入替の再構築で消える、浄化解放時のHP戻り、ゴウセルが取り返した味方を敵が浄化すると敵軍本体になる、VSで魅了解除が標準経路で発動しない、二重上書き時の戻り先、上書き時の刻印引き継ぎ、解放時の配置重なり）と既存のバグ9（VS敵陣営の復活・時戻し不発）の修正。
- v752：トライガン「賞金首の街」を4WAVE連続シナリオに作り替え、共通イベント部品 playStageEventLines を正規化してシンフォギア・このすばの既存演出にも再利用し、メインストーリーのセリフ（出発・ヴァルハルト再会・バハムート戦前）を追加、砂漠ステージ「砂漠の賞金首」と砂漠背景6点を新設。
- v753：DISCIPLINE（修練）を導入し、EXTRA2をEXTRAのコラボカテゴリへ統合、VS BATTLEをトップメニューへ移した（後にv784でEXTRA先頭へ）。
- v754：属性有利倍率を1.45→1.25に変更。リエルのトランスを追加。DISCIPLINE一覧の右端見切れとレベル表示を修正。
- v757：DISCIPLINE一覧の右側バッジ（Lv+5／クリア済み）を削除。
- v760：Chapter基盤とChapter 2「緋の記憶」を実装（ガルバン加入）。リエルのトランスの公開後監査修正。
- v761〜v763：DISCIPLINE敵ターンの影フィルター外れを共通ヘルパー shadowFoeStyleAttrOf へ正規化（盤面両ブランチ・ドット飛び出し・パーティバー・詳細・死亡ゴーストへ適用）、Chapter選択ボタンの章タイトルを削除（ボタンは「Chapter 1」「Chapter 2」のみ、解放条件文とCLEAR表示は当時維持）、ミラー戦で防御側の随行ビューが挟撃区間に数えられていた不整合を修正。
- v764〜v770：エンドレス中断セーブv2、編成プリセット9件、DISCIPLINE下部パネルの自軍表示、EXTRAコラボ平坦化、DISCIPLINE掛け合いのパーティー1人目化とCHAR_PROFILE導入。
- v773〜v779：参戦ゲストをAI操作にし、ゲスト重複の共通ルールを入れた。図鑑・一覧の未出会い非表示。v777でカイン・クリス・ホーク・フロスト・ガレン・セリナ・シルフィエットの技仕様を分離・調整。
- v780：敵側の古い絵を承認済みの絵へ差し替え（竜騎士団長ガルバン、楔に呑まれたガルバン、若きヴァルハルト、竜騎士ヴァルハルトのアイコン）。
- v782：Chapter 2の回想役をヴァルハルト本人に確定し、参戦ゲストを盤上のみ（下部ステータスに出さない）にした。結界をスニークの障害物にしない現行仕様の維持を再確認。
- v783：Chapter 3「海の向こうの竜墓」を実装（ナギ加入、ロスター115人）。
- v784：トップメニューを10件→8件に整理し、VS BATTLEをEXTRA一覧の先頭へ移した。公式サイトを画面下部の文字リンクにした。

## v785〜v811（2026-12-18〜19）
- v785：Chapter 4「朝を取り戻す」を実装（セレス加入、ロスター116人）。修練の一覧から選び直すとメインメニューへ行く不具合を修正。WAVEスプラッシュ7点を縦長800×1600で統合。
- v786：Chapter 2ステージ5の竜騎士団長ガルバンの画像が壊れていた原因（敵ガルバンの絵のエントリキーをen_galbanではなくgalbanと書いて味方ガルバンのキーと重複し、PRESET_ART.en_galbanが未定義になったこと）を修正。
- v792：Chapter選択画面のクリア済み「CLEAR」表示だけを削除。
- v796：夕方まで時間経過したストーリーステージをクリアすると編成画面が夕方になる不具合を修正（原因は盤面の時間帯環境光 #ambience-layer が非戦闘画面より前面に残っていたこと。契約コメント付き clearBoardAmbience() の新設と updateBoardAmbience() への画面判定追加へ正規化）。編成画面のHP%表示はラン途中のHP引き継ぎとして仕様である。
- v797〜v801：絵の統合（カイトのドットアイコン透過修正、ガルバンドット6点、ナギ・セレスのPRESETアイコン引き構図）。絵の詳細は `pincer-tactics-art.md` と `pincer-tactics-dot-sprites.md` にある。
- v799：ナギのゲスト参戦に会話の繋がりを追加（Chapter 3 WAVE4の試練化と撤退会話、WAVE6の案内会話）。
- v802：Chapter 1〜4の全27WAVE冒頭に目的・条件・ギミック対処の会話を追加。
- v803：カイン「ダークファング」を真隣4マス×2.0＋出血へ再設計。
- v804：Chapter 5「楔の行方」を実装（レイヴン加入、ロスター117人）。実装時にCHAR_PROFILE末尾でf27/f28が入れ子になっていた既存不整合をf26〜f29の兄弟キーへ正規化した。
- v805：天野喜孝風にゼロ生成で作り直した敵16体分の32画像（full/icon各16）を差し替え。対象は楔の守護巨人・リヴァイアサン・蟲母・竜墓の守護者・暴走ゴーレム・終焉の残滓・終焉の心臓・ゴブリン兵・ゴブリン弓兵・クラーケン・ガーゴイル・イフリート・分裂スライム・小スライム・ストーンゴーレム・パイルゴーレムで、終焉の残滓は竜型から亡霊騎士型へデザインが変わり、ゴブリン2点はChapter 1と共通絵のためChapter 1の見た目も変わる。描き直しは現行絵を参照しないゼロ生成で、編集による小手先修正は描き直しとして認めないとユーザーが明示した。
- v806〜v807：双星の守護者・白／黒を天野喜孝風へ作り直し（笑う白・怒る黒）。
- v808：双星連携AI、Chapter 1 WAVE6の白黒を双星本人へ統一、Chapter 3〜5のターン3追跡乱入、伏線会話を実装。
- v809：Chapter 5のギミック再発火フラグ5つの初期化漏れを修正し再挑戦リプロで結末再発火まで実証、双星の掛け合い22行を追加。ストーリー会話の全抽出ファイル ~/workspace/your_files/pincer_story_dialogue_v808.md（全234行、話者別ではカイト82・ミリア63・セレス0）から見つかった重大候補への対応である。
- v810：Claude・ChatGPT・Gemini 3AIのストーリー相談（Chapter 1〜5＋修練、全18件、~/workspace/segen-work/story_consult/）の統合（双星名の秘匿、楔用語統一、Chapter 2の回想説明とガルバン説得2段化、Chapter 3の双星乱入文脈、Chapter 4のセレスWAVE1登場、Chapter 5のレイヴン名乗り順序修正・副頭目の回収、修練9人の話者台詞中立化と影テンプレ文のキャラ別差し替え）。戦闘数値・AIは不変（Chapter 1のHP1停止2件のみ判定経路追加）。
- v811：フルネーム案の伏線22件を実装（「アーサー」の語は含まない）。Ch1 W6双星の囁きは地の文ではなく盤上浮き文字（新規'B'種別）で実装。検証中に双星撤退分岐のLN未定義バグを発見・修正。

## v812〜0.831.221952（2026-12-19〜20）
- v812：Chapter 6「円卓の招集」を実装（ランスロット・ガウェイン加入、ロスター119人、双星連携、ペルシヴァル進化、席名・武器名付与）。BGM場面ラベル表示の修正と、releaseモードではVS BATTLE行のみ表示する変更も含む。
- v813：ラクサススキンをペルシヴァルからタナカ（f4）へ移行（スキンは属性・武器・技パターンを変えないため、ラクサス表示のタナカは光・弓・blind_flashのまま技名のみ「雷竜の咆哮」。ペルシヴァルはスキンなし）。
- v814：佐倉杏子・ナギ・セレスのアイコン顔サイズ調整。
- v815：修練の物語化（全121人分の影台詞差し替え＋図鑑へ背景1行）と修練の図鑑統合（トップメニューの修練入口は撤去）。
- v816：セルディア側の村名を西洋風に改名。レイヴン進化技名を「楔抜き・祠の守り」に変更。
- v817：修練の影がHP1で光へ還る演出、地形の出身地リンク109件、図鑑詳細の「修練に挑む」ボタンの右パネル移設。
- v818：修練の影が消えない不具合を修正し、HP1で光へ還るのは本人影のみ・影5人は通常撃破に仕様変更（共通ヘルパー removeUnitsFromBoard）。
- v819：修練のパーティー1枠目を本人固定。
- v821：Chapter 7「海の向こうの便り」を実装（ミオ加入、ロスター120人）と図鑑ネタバレ段階開示。
- v822：Chapter 8「剣を継ぐ者」を実装しシーズン1が閉じた（兄弟連携技「双剣の誓い」）。
- v823：修練の影の話者表示（「（影）」＋影色）と覚醒・進化条件の変更（覚醒は修練クリア、進化は修練クリア＋Lv20）。
- v824：ストーリーのミミック出現率10%、魔導書の確定開封廃止（全場面25%、宝物庫は宝箱のみ）、図鑑・編成の条件説明文削除、編成2人未満では戦闘開始不可、敗北画面に「メニューに戻る」、盤面チラ見え修正（スプラッシュを盤面描画より先に出し、先読み完了まで覆い続ける）。影響数値（エンドレスの開封期待値10階あたり4.75→2.5回、ストーリーのミミック期待値1.25→0.5体、対象5WAVEの章で1体以上出る確率約76%→約41%）は2026-12-20に提示済みで、戻し案（ボス階50%／宝物庫確定）はユーザー判断待ちである。
- v825：召喚・覚醒・進化演出の表示を「称号のみ」に変更。
- v826：威圧の作り直し（挟撃する敵のスキル発動率が3分の1、旧AI評価割引は廃止。説明文は「威圧：このユニットを挟撃する敵は怯み、スキルの発動が鈍る」。2026-12-20 01:09公開、ルートコミットfad002f、check_v826.js 25/25）。
- v827：モルガナ立ち絵（通常・覚醒）の描き直し差し替え（透過不良の解消。原画は ~/workspace/segen-work/morgana_redo/original/ に保持、旧アセットもリポジトリに残置。2026-12-20 02:00公開、アセットコミット2fd06f4・ルートコミット86a596e、check_v827.js 33/33）。バルガス通常立ち絵は現行維持と決定。公開済みファイルでの透過再確認では四隅アルファ0、近白の不透明は通常401→3px・覚醒77→5px、明るい半透明は通常681→2px・覚醒113→1pxまで減り、緑・黒・マゼンタ背景でも白ポケットと白フリンジは見えなかった（確認シート ~/workspace/proactivity/morgana-v827-verify-20261220.png）。
- v828：修練の影の強さを変更（案B：本体HP×2.5・ATK×1.3、コピーHP×0.5・ATK×1.2でスキル使用なし。コピーのスキル不発は共通判定getSkillRateで既存フラグ_disciplineShadowに対して発動率0を返す形で、敵AIの期待値評価も直接打撃分のみになる。2026-12-20 10:49公開、ルートコミット8bbd243、check_v828.js 24/24・repro_v828.js 10/10）。
- 0.829.176006：バージョン表示の振り直し（0.<内部連番>.<消費トークン全桁>、[dev]／[release]接頭辞維持、更新比較はBUILD_NO。旧クライアント向けにsw.jsへv829120トークンを残置。2026-12-20 11:09公開、ルートコミット35c0ef3、check_v829.js 27/27）。
- 0.830.194436：修練・VSの開始画面をスプラッシュのみに変更（イントロ無し、背景は現行プール維持。通常EXTRA・ストーリーは2画面維持。VSのセットイントロ文は表示されなくなったがテキストは残置。2026-12-20 11:20公開、ルートコミット47918e1、check_v830.js 37/37）。
- 0.831.221952：カスタマイズ保存バグ修正（変更項目を _customFields に記録し読み込み時の公式上書きから除外。値を公式値へ戻すと記録解除。既に失われたカスタマイズ値は復旧しない）とボタン名「カスタマイズ」化（EN "Customize"、i18n同期済み。2026-12-20 11:39公開、ルートコミットb753924、check_v831.js 39/39）。

## 0.832〜0.844（2026-12-20〜21）
- 0.832.177524：全員行動不可ターンの自動進行（共通判定hasDraggableAllyとschedulePlayerAutoAdvance、「全員動けない！このターンは自動で進みます」表示）と、味方の凍結・感電・魅了・足止め・遅延を自軍ターン開始時に消費する共通口consumeAllyActionLimits。修正前はミラーでない戦闘で行動制限カウンタがWAVE中に減算されず、受けた味方はWAVE中ずっと操作不可だった（2026-12-20 18:01公開、ルートコミット967cdbf、check_v832.js 60/60）。
- 0.833.154469：修練で影本体が光へ還る時に分身も一緒に光へ還って即終了する形に変更（影コピー全滅時のcampCannotAttackギブアップ終了は従来どおり。2026-12-20 19:47公開、ルートコミット44f0ad9）。
- 0.834.198304：修練の再挑戦クリアで魔導書が開き対象キャラが確定+1レベル（Lv20到達時は進化も解放。2026-12-20 19:53公開、ルートコミット407e31a）。
- 0.835.237992：タイトルメニュー「novel」の小説リーダーを公開（世界観の全体像は常時開放、Chapter 1〜8はクリア済み章だけ挿絵29点付きで読める、日本語のみ）。小説本文は3AI監修で45か所修正（楔所在地・双星の称号表記・円卓完成表現・第一の楔の再封印明示・竜墓の扉の接続）し、ゲーム側台詞の同根の誤り（s3323・s3304・s3307・s6039）も修正した（2026-12-20 20:37公開、assetsコミット53f5faa・ルートコミット648b61a）。
- 0.836.190690：編成画面のHP表示を戦闘開始と同じHP台帳（carryHpMap）を見る共通判定 formationHpStateOf に統一し、控えの戦死メンバーにも戦闘不能表示が出るよう修正（戦闘側の挙動は不変。2026-12-20夜公開、ルートコミット1675eac）。
- 0.837.213956：エンドレスの敵生成時にストーリー専用の非殺傷フラグ（_nonKill）を落とす共通処理 stripStoryOnlyEnemyFlags を追加し、白黒騎士・バハムート等がHP1で止まらず倒せるよう修正（ストーリー側のHP1停止はそのまま。2026-12-20 22:19公開、ルートコミット42a90fa）。同類監査では他のストーリー専用フラグは全て章とWAVEの条件でゲートされ同類の詰みは他に無いと確認された（監査メモ ~/workspace/proactivity/endless-flag-audit-20261220/audit_memo.md）。
- 0.838.234084：修練の再挑戦クリア報酬を対象キャラ確定+1レベルから+3レベルへ増量（初回+5は不変。2026-12-20 22:56公開、ルートコミット5a71c71）。
- 0.839.127585：EXTRA全般（通常EXTRA・コラボイベント・修練・VS）の開始画面をスプラッシュのみに変更（ストーリーとエンドレスは2画面維持。2026-12-20 23:05公開、ルートコミットd48d9f6）。
- 0.840.137824：EXTRAのSTAGE 1スプラッシュにイントロ背景絵を使う形に変更（2026-12-20 23:11公開、ルートコミットb45c9c2）。
- 0.841.175821：EXTRAの「複数WAVEの束＝ステージ」階層を畳みカテゴリ直下にステージを平坦化（報酬は対象ステージのクリア時、敵の強さとGMG編成は従来値のまま）。表示は全モード「STAGE」統一（2026-12-20 23:34公開、ルートコミットa15f6c8）。
- 0.842.218618：使われなくなったステージ背景14点（stagebg_knights3・hero2・hero3・desert・assoc2・assoc3・summer2・vsring・extra2_*6点）をゲームデータから削除（アセット約2.6MB減。2026-12-20 23:45公開、ルートコミットdb1b99f）。
- 0.843.232864：盤面四隅の内側でアイコンの上に乗っていた金色の飾り（#board-container::after）を削除（2026-12-20 23:49公開、ルートコミット417e4cc）。公開後確認では参照アセットと実ファイル2105点が一致し欠落・余分は0だった。
- 0.844.186374：Chapter 2クリア時のヴァルハルトLv6自動引き上げ（旧Lv6覚醒時代の名残）を廃止（2026-12-21 08:57公開、ルートコミットa0e61b8。ユーザーの指摘「勝手にレベル6にされるのも困るし、修練あるし」による。覚醒は修練クリアのみで不変、既にLv6のセーブは下がらない）。同類監査で勝手にレベル・覚醒・進化が付く経路は他に無いと確認され（レベル上昇は7箇所のみ、覚醒記録は修練初回のみ、Chapter 6着席の進化印は判定に使われない。監査メモ `~/workspace/proactivity/valhalt-lv6-audit-20261221/audit_memo.md`）、既にLv6のセーブは今のままにするとユーザーが同日に決定し、直した関数の契約コメントの旧説明「レベル6引き上げ」は次にその関数へ触れる改修で直す。設計書へ0.842〜0.844の記録を追記済みである。

## 0.845〜0.868（2026-12-21〜22）
- 0.845.215455：15パズルの再クリア報酬を全員ランダムの魔導書（未所持なら加入、所持済みならLv+1）へ変更（初回クリアのレイ加入は不変。魔導書を開く処理は openGrimoire() に正規化。2026-12-21 10:17公開、ルートコミットdddab24）。旧仕様は候補が尽きるとレイのLv+1だけになり、ストーリー加入キャラの除外も無かった。
- 0.846.225680：修練の影コピーATKを×1.2から×1.45（本体×1.3超え）へ上げた（HP×0.5・スキル不発・本体は不変。ユーザーが案Bを選択。2026-12-21 10:21公開、ルートコミット49372cd）。影響はカイト平均Lv10でコピーATK184→223、敵ATK合計1,120→1,315で、ユーザーは実機で様子見を選択した。
- 0.847.243508：URLクエリ ?release / ?dev で開始モードを指定できるようにした（紹介用URL https://kazucho.github.io/terra-tactics-ex/?release 。2026-12-21 10:36公開、ルートコミット5ad8c31）。
- 0.848.150419：?release／?devは名前モード未設定の初回訪問者だけに効く形へ変更し、公式サイトの「ゲームで遊ぶ」リンクも新規はrelease開始・設定済みは保存済みモード維持へ修正した（2026-12-21 10:53公開、ルートコミット548d0d8）。紹介パック（`workspace/proactivity/release-intro-20261221/intro_pack.md`）は0.848仕様へ更新され、ユーザーはそのまま紹介に使うと決めた。
- 0.849.184877：EXTRA報酬プールからヴァルハルト（f11）を外した（ストーリー加入キャラは魔導書・宝箱・EXTRA報酬から出ない。ペルシヴァル・バルガス・モルガナは魔導書のまま。2026-12-21 12:46公開、コミット33e4bfa）。VS報酬からストーリーキャラを外すかはユーザー判断待ちである。
- 0.850.196681：タイトルメニューに修練ボタンを戻した（2026-12-21 12:51公開、コミットfe5cb19）。
- 0.851.205571：騎兵ケイ（p13）をロランに改名した（席名ケイとの混合回避。ガレン・リオが既に居るためリオンは避け、ハヤテは国に合わないとしてロランを選択。ID不変。コミットf6590c9）。
- 0.852.211587：修練ボタンをエンドレス進行状況の下へ移した（2026-12-21 12:57公開、コミットac7c7f6）。
- 0.853.163161：進化済みバッジを「進化」のみに統一し（共通判定 formBadgeHtml）、図鑑グリッドのジョブ表示と修練一覧の称号を進化表示ゲート判定（spoilerSafeEffChar）に揃えた（2026-12-21 13:07公開、コミットa1b33f5）。
- 0.854.189023：進化表示ゲート対象6人を実効Lv19止めにした（保存レベルは伸び、Chapter 6クリア時に進化演出。2026-12-21 13:21公開、コミットcd04bde）。表示の食い違い（レベルアップ演出の19→19等）が監査で見つかり、0.855で置き換えられた。
- 0.855.204995：ゲート対象6人はレベルが通常どおり上がり表示・ステータスも反映するが、進化だけがChapter 6クリアまで有効にならず覚醒状態でいる形にした（共通判定 evolutionUnlockedOf。0.854の実効Lv19止めは廃止。2026-12-21 14:25公開、ルートコミット396a5da）。
- 0.856.216328：図鑑グリッドのカード側でも進化済みは「進化」バッジが出るよう修正した（2026-12-21 15:13公開、コミットf3df701）。
- 0.857.189501：ナギ・ランスロット・ミオと水系の敵全19件を氷属性へ統一した（水属性は属性表に無く、water指定は炎表示フォールバック・盤面色未定義・相性等倍だった。今後も水系は氷に寄せる。2026-12-21 15:38公開、コミット6e8d609）。
- 0.858.203677：未定義属性を炎にフォールバックする処理を廃止し、属性表示を共通判定 elemDefOf に寄せて未定義は無属性として扱う形にした（2026-12-21 15:42公開、コミット9142b1c）。
- 0.859.222414：小説をラノベ文体へ全章書き直した（「。」改行・戦闘／内面／風景描写・登場場面の挿し絵、元の約2倍。原稿は `~/workspace/segen-work/novel_v2/`。2026-12-21 16:31公開、ルートコミット148b043）。
- 0.860.178963：全6種の壁の損傷段階絵hp2/hp1計12点を崩壊表現へ差し替えた（中破はシルエット約3割欠け、大破は約半分崩壊。絵は `~/workspace/segen-work/wall_art/new2/`、全点400×400・四隅アルファ0。2026-12-21 17:41公開、ルートコミット83e027b、assets 7a02b9f）。
- 0.861.221143：Chapter 4の全ステージでセレスを味方ゲストとして参戦させた（加勢台詞に対応する配置漏れの修正。2026-12-21 21:19公開、コミット236c88f）。
- 0.862.221143：バハムート残滓の説明台詞を追加した（Chapter 1「倒したのではない。退けただけだ」、Chapter 4の心臓＝残滓の核の説明。2026-12-21 21:25公開、コミット15abb2a）。
- 0.863.221143：台詞整合性の全面書き直し（3AIの台詞のみ検証を3回繰り返し、検証で伝わる形になってから実装した。新規キー55件・変更76件、小説は追加101段落・変更61段落。ストーリーのステージ遷移はイントロ1画面・タップ待ちに統一。英訳は後回しでen=jp登録。2026-12-21 22:11公開、コミット5172aec、check_v863.js 22/22）。
- 0.864.221143：正史照合の修正（台詞変更148件・新規47件・話者変更9件・削除25行、図鑑文65件修正、小説は全55ステージ小節化で段落2441。楔の欠片・錨・「剣を教えてくれた」等の発明を除去し、双星は名乗るまで名前を出さず異名はChapter 6で一度だけ紹介、用語の初出と情報源を明示した。照合レポート `~/workspace/segen-work/story_audit/canon_check.md`。2026-12-21 23:23公開、コミットb073bb4、check_v864.js 45/45）。
- 0.865.221143：放浪者・ペア随行（ルーチェ／サラ）・敵放浪者の移動歩数を共通定数 ROAMER_STEP_MULT=2 で全て2倍化し、1歩あたりの待ち時間を半分にした（2026-12-21 23:43公開、コミット0a1f879、check_v865.js 27/27）。
- 0.866.221143：スニークアタックと追い打ちを対象ごとの判定に変更した（参加者一律除外を廃止し、同じ対象への二重攻撃は防ぐ。追い打ちは吹き飛ばし等で位置が変わった敵を含む新規ペアだけを最大3巡まで再判定する。2026-12-21 23:55公開、コミットb790aa5、check_v866.js 19/19）。
- 0.867.221143：ストーリーイントロのレイアウト（テキストを下部へ）とタップ待ち（表示後600msガード、旧スプラッシュ再表示の削除）を修正した（2026-12-22 00:13公開、ルートコミット4ddf0f4）。
- 0.868.221143：起動時に残留したストーリーイントロ（#set-intro）が修練・EXTRA・エンドレス・VSの開始に重なる問題を hideStoryIntro() で解消し、全モードの開始画面を1画面のみにした（コード経路で確認。2026-12-22 00:19公開、ルートコミット862d8d4）。
- 0.862〜0.879のバージョン末尾221143は実測値ではなく前版流用である（更新判定はBUILD_NOのため実害なし。扱いは未回答のまま）。

## v698以前
- 記録なし（版ごとの記録が残っていないため、推測では書きません）。
