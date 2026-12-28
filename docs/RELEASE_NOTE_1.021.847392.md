# Release Note: v1.021.847392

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

