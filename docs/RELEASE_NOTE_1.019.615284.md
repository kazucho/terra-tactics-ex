# Release Note: v1.019.615284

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
