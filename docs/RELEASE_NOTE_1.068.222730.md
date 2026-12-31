# 1.068.222730（2026-12-31、Pickleが修正）

- ベース: `main` の `9cf1ae989cc3c500281f3005695f486ed12e5c4d`（`1.067.221109`）。先行コミットなし。
- 版メタデータ: `GAME_VERSION = '1.068.222730'`、`BUILD_NO = 1068`、`_I18N_VERSION = '1.068.222730'`、`data/novel_jp.json?v=1.068.222730`、sw.js `CACHE = 'terra-tactics-ex-1.068.222730'`・`BUILD_NO = 1068`（差分は1〜3行目のみ）。
- 検証環境: Node.js 未導入のため **`node --check` は未実施**。Python `quickjs` による構文チェック＋実関数テストで検証。
- セーブ形式・能力値・ゲームバランス・台詞データ（`data/str_jp.json`）・`data/novel_jp.json`・`gallery.html`・`manifest.json` は変更なし（表示解決のみ）。

## 1. スキン適用中のカットイン技名が素体／進化素体の技名のままになる不具合を修正（`dispSkillName` / `playFullScreenCutinImpl`）

- 原因: `dispSkillName(c)` が `if (isEvolved(c)) return c.skillName;` で、戦闘ユニットの `skillName` をそのまま返していた。ユニット複製の `skillName` は作成時点で固定されるため、進化済みのカイト（`s1`）に進撃スキン（エレン）を当てると、
  - EXTRA進撃コラボの味方ゲスト（`_allyGuest` ＋ `_stageSkinPack: 'shingeki'`、自分にスキンを付けていない場合は `effChar` が進化技名を入れる）や、
  - スキン切替後に残る古いユニット複製（`skillName` が「聖剣エクスカリバー」のまま）で、
  カットイン絵はスキン（1.066 の修正でスキン `cutin` へ）なのに、技名だけ「聖剣エクスカリバー」等の素体・進化素体の技名が出ていた。また `playFullScreenCutinImpl` の肩書きは進化ジョブ名（例: 王国騎士団長）、名前もユニット複製の古い名前を使っていた。
- 修正:
  - `dispSkillName(c)`: スキン適用中（`stageSkinEntryOf(c)` ／ `skinEntryOf(c)` が有効）は、進化済み・覚醒済み・通常のすべてで **必ずスキン側の技名**を返す（スキンに `awSkillName` があれば優先、無ければスキンの `skillName`。進撃スキン＝「立体機動装置」）。スキン未適用は従来どおり **進化技名（`EVOLUTIONS` の `skillName` を直接解決）→ 覚醒技名（`awSkillName`）→ 通常技名**。
  - `playFullScreenCutinImpl`: `cutin-char-sub` の肩書き・名前もスキン適用中は **スキンの称号・名前**（例: 駆逐する者 ・ エレン／release名は 壁を越える者 ・ エレア）。スキン未適用は従来どおり（進化ジョブ名 ・ キャラ名）。
  - `skillPatNameText` / `skillDescText` も `stageSkinEntryOf` を見るよう統一（EXTRA2敵・ゲストのスキンにも追従）。
  - スキル名表示の経路を横断確認: カットイン題（`playFullScreenCutinImpl`）・VS実況（`vsSaySkill`）・図鑑／編成／戦闘中ユニット詳細（`dispSkillName`）・技説明行（`skillPatNameText`）。放浪者カットイン（`playFreeCutin`）は敵・放浪者の自前技名のままで変更なし。

## 2. ストーリー会話（本編・閑話・修練）はスキンを無視し、素のキャラで表示する

- 原因: ストーリーの話者名・称号・アイコンは `guestDisplayOf(id)` と `LN`/`E`/`EV` ヘルパー、修練台詞は `dispName(c)`・`artEntryOf(c)` から取っていたため、`state.charSkins` でスキンを当てたキャラ（例: カイト→エレン、バルガス→ミカサ）が本編・閑話・修練の会話にも出て、台詞の内容と食い違っていた。
- 修正: 素のキャラ表示の共通口 `devBaseName(s)`／`baseSkinOrigOf(id)`／`baseCharNameOf(id)`／`baseCharTitleOf(id)`／`baseIconOf(id)` を新設。
  - `baseCharNameOf`／`baseCharTitleOf`: 各スキンパックの `orig`（無ければ `partyConfig`）から取り、名前モード `state.devNames` を反映（dev ON＝原作名、dev OFF＝通常名。`DEV_PAIRS` の完全一致のみ）。`f36` は既存どおり Ch23 クリア後「アルノ」。
  - `baseIconOf`: `PRESET_ART[c.presetArt]` の素のアイコン（進化済みは `evoIcon`・覚醒済みは `awIcon`、従来のスキンなし表示と同じ）。カスタムアイコンは尊重。
  - `guestDisplayOf(id)`: EXTRAコラボ（`state.extra.extra2Pack` あり）は従来どおりそのステージのパックのスキン名・アイコン。それ以外（本編・閑話・修練）は `baseCharNameOf`／`baseIconOf` の素のキャラを返す。
  - 本編・閑話の `LN` ヘルパー10箇所、`E`／`EV` フォールバック5箇所を素のキャラへ変更（`L`／`V`／`N` は `guestDisplayOf` 経由で自動的に素のキャラになる）。
  - 修練の掛け合い（`disciplineLineSet`／`disciplineLines`／`disciplineDefeatLines`）、修練ミニストーリー（`discStoryLineObjs`）、修練入口・結果モーダルの名前（`openDiscStoryModal`／`handleDisciplineClear`）も素のキャラ名・称号・アイコンへ。
  - **対象外は不変**: EXTRAコラボ専用ステージの会話（`extra2Pack` のスキン・ゲスト名・アイコンはそのまま）／戦闘中の盤面・カットイン・スキルログ・仲間図鑑・編成画面のスキン表示／`dev ON/OFF` の名前切替。

## 検証（QuickJS・実関数テスト）

- 構文: `index.html` インライン script 2本・`sw.js`・`gallery.html` script すべて構文エラー0（**`node --check` は未実施**）。
- `<div>` 開閉 426/426（ベース一致）。`data/str_jp.json`・`data/novel_jp.json`・`gallery.html`・`manifest.json` は完全一致（不変）。
- QuickJS 実関数テスト（実データの `DEFAULT_PARTY`・各 `*_SKIN`・`EVOLUTIONS`・`EVO_DISPLAY_GATE`・`EVO_CUTIN_ART`・`PRESET_ART`・`DISCIPLINE_DIALOGUE`・`INTERLUDES` を使用）:
  - 進化済み `s1` カイト Lv20＋進撃スキン: `dispSkillName`＝「立体機動装置」、`playFullScreenCutinImpl` の `titleText`＝「立体機動装置」（「聖剣エクスカリバー」は出ない）、肩書き・名前＝「駆逐する者 ・ エレン」（進化ジョブ名 王国騎士団長 は出ない）、カットイン絵はスキン `cutin`。
  - スキン切替前に作られた古いユニット複製（`skillName` が「聖剣エクスカリバー」のまま）でも、`dispSkillName`・カットイン題＝「立体機動装置」、名前＝エレン。
  - EXTRA進撃コラボの味方ゲスト（`_allyGuest` ＋ `_stageSkinPack: 'shingeki'`、自分はスキンなし）: `dispSkillName`・カットイン題＝「立体機動装置」（素体技名を出さない）。
  - 進化済み `s1` Lv20・スキンなし: 従来どおり「聖剣エクスカリバー」・肩書き「王国騎士団長 ・ カイト」・進化カットイン絵。
  - 他の進化済み＋スキン: `p1` ミカサ／`s2` リヴァイ／`s3` アルミン／`s4` サシャ＋進撃＝「立体機動装置」、`f11` ヴェルドラ＋転スラ＝「暴風竜の咆哮」（肩書き・名前もスキン側）。進化済み・スキンなしの `p1`「湖返し・絶影クロス」・`s2`「斥候の誓い・シルフィードラッシュ」・`f11`「天覇ダイブ・緋翼」は従来どおり。
  - 覚醒のみ・通常: スキンなし `f34`（覚醒）＝「オーバータイム」、スキンなし `s1`（未覚醒）＝「フレイムスラッシュ」、`f34`＋進撃＝「立体機動装置」、`s1`＋進撃（未覚醒）＝「立体機動装置」、`p3`＋このすば＝「エクスプロージョン」。
  - ストーリー会話（`s1`・`p1` に進撃スキン適用、`partyConfig` の名前は エレン／ミカサ に書換済みの状態）: `guestDisplayOf('s1')`＝「カイト」、`guestDisplayOf('p1')`＝「バルガス」、アイコンはスキンのアイコンでなく素のキャラ（`s1` は素の進化アイコン）。閑話 `interludeLinesOf` の話者名は カイト／バルガス、アイコン・立ち絵はスキンでない。修練ミニストーリー `discStoryLineObjs`＝「カイト」「カイト（影）」。修練の掛け合い `disciplineLineSet`＝影「カイト（影）」・話者「カイト」、台詞差し込みの称号は「駆け出しの剣士」。修練敗北の影台詞名も「カイト（影）」。
  - EXTRA進撃コラボ会話（`state.extra.extra2Pack = 'shingeki'`）: `guestDisplayOf('s1')`＝「エレン」＋進撃アイコン、`guestDisplayOf('p1')`＝「ミカサ」、`guestDisplayOf('f11')`（転スラ）＝「ヴェルドラ」。
  - dev ON/OFF: dev ON `k12`＝「フリーレン」／スキン適用 `s1`・`p1` は「カイト」「バルガス」、dev OFF `k12`＝「エルフリーデ」／EXTRA進撃コラボは release名「エレア」「ミサキ」。
  - 図鑑・編成・盤面（壊さない）: `dispName(s1)`＝「エレン」、`effChar(s1).skillName`＝「立体機動装置」・`title`＝「駆逐する者」、`artEntryOf(s1).icon`＝スキン `icon`。
- ライブ確認: 更新ファイル HTTP 200・sha256 一致、Pages `built` 後。
