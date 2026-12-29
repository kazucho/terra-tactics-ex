# 1.028.491726（2026-12-29、Pickleが修正）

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

※この版は公開済みです（木村さんの承認を得て公開しました）。
