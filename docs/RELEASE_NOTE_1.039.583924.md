# 1.039.583924（2026-12-30、Pickleが修正）

- ※この版は **公開済み** です（木村さんの承認を得て公開しました。2026-12-30 22:28「1.038更新したので、君は1.039になるので確認してお願いね」）。
- ベース: `main` の公開済み `1.038.222040`（コミット `8de4d12f8762009e00d000321fffc1ddc8146458`）の上に積んだ版。先行の `1.038.222040` 4コミット（`17ad37f7` gallery.html Space版／`22db10bb` sw.js `/original_art/` キャッシュ除外／`b72e7c6d` RELEASE_NOTES 追随／`8de4d12f` RELEASE_NOTE_1.038.222040.md）はすべて保持している。
- 版メタデータ: `GAME_VERSION = '1.039.583924'`、`BUILD_NO = 1039`、`_I18N_VERSION = '1.039.583924'`、sw.js `CACHE = 'terra-tactics-ex-1.039.583924'`・`BUILD_NO = 1039`。
- 正本資料: `docs/NOVEL_ILLUSTRATION_ORIGINAL_ART_SORTING.md`（小説挿し絵119点 原画差し替え仕分け表）・`docs/ORIGINAL_ART_LEDGER.md`（原画191点の台帳）・リポジトリ直下 `original_art/`（191点、ファイル名 `original_<コード>_<preset>.webp`、改名なし）。

## 変更点（小説リーダーの挿し絵を原画へ差し替え）

### 0. 前提：仕分け表119点と現行 `data/novel_jp.json` の関係

- 仕分け表の119点は `final_package/PICKLE_INTEGRATION_INSTRUCTIONS.md` §10 の「配置案」基準の名前（`novel_images/ch18_flame_bearer.webp` 等）で、現行 `data/novel_jp.json`（1.032 で `NOVEL_FINAL_S1_S4.md` を同期済み、img 155件＝file 99・bg 56）の実スロットとは名前がほぼ一致しない（§10 と同名のスロットは31点のみ）。
- 現行 `novel_jp.json` の file 99点の内訳: **背景・場面 12／敵・ボス（`en_*`）19／通常キャラ立ち絵 68**（原画あり67＋エルン1）。
- 方針（ユーザー原文の要件＋追加承認）: **通常キャラ立ち絵はすべて原画へ（67点）**。エルン1点（191点に原画なし。`eln` の原画は `docs/original_art` 側で191点外）・敵版19点・背景/場面12点は現行維持。敵版を通常形態の原画で代用しない。幕間の並置6点は見出し直後に新設。

### 1. 差し替え結果（現行実スロットベースの集計）

| 区分 | img ブロック | 備考 |
|---|---:|---|
| 原画へ差し替え（通常キャラ立ち絵） | 67 | 64キーの `NOVEL_ART` 値を `original_art/original_*.webp` へ（同一キーの複数章利用を含む） |
| 幕間の複数並置（新設） | 6 | 6キー追加・原画11枚（2枚×5＋1枚×1）＋キャプション |
| エルン（`ch11_ern.webp`）現行維持 | 1 | 191点に原画なし（通常形態の代用なし） |
| 敵・ボス（`en_*`）現行維持 | 19 | 双子騎士・鉄狼のドラン・写し手・バハムート等。敵版を通常原画で代用しない |
| 背景（`bg`・`STAGE_BG_ART`）現行維持 | 56 | — |
| 背景・場面ファイル（file）現行維持 | 12 | world_wedge / 章イントロ / 挿し絵png 等 |
| **合計（img ブロック）** | **161** | 1.037 は 155（file 99→105、bg 56）。うち原画表示 73（67＋6） |

- `NOVEL_ART`: 95キー → **101キー**（値変更 64・配列キー追加 6）。`data/novel_jp.json` は並置6ブロックの追加のみ（既存ブロックの `file` キーは不変更）。

### 2. 仕分け表119点の照合結果

#### A 差し替え可 15点 → 14点差し替え・1点該当なし維持

| No. | 章・場面 | 仕分け表ファイル名 | 現行の実スロット | 差し替え先原画 |
|---:|---|---|---|---|
| 2 | Ch1 カイト登場 | ch1_kaito.webp | ch1_kaito.webp | `original_art/original_s1_rookie_warrior.webp` |
| 3 | Ch1 ヴァルハルト登場 | ch1_valhalt.webp | ch1_valhalt.webp | `original_art/original_f11_valhart.webp` |
| 6 | Ch2 ガルバン | ch2_galban.webp | ch2_galban.webp | `original_art/original_f26_galban.webp` |
| 10 | Ch3 ナギ登場 | ch3_nagi.webp | ch3_nagi.webp | `original_art/original_f27_nagi.webp` |
| 13 | Ch4 セレス登場 | ch4_celes.webp | ch4_celes.webp | `original_art/original_f28_celes.webp` |
| 16 | Ch5 レイヴン登場 | ch5_raven.webp | ch5_raven.webp | `original_art/original_f29_raven.webp` |
| 18 | Ch6 ランスロット | ch6_lancelot.webp | ch6_lancelot.webp | `original_art/original_f30_lancelot.webp` |
| 19 | Ch6 ガウェイン | ch6_gawain.webp | ch6_gawain.webp | `original_art/original_f31_gawain.webp` |
| 22 | Ch7 ミオ登場 | ch7_mio.webp | ch7_mio.webp | `original_art/original_f32_mio.webp` |
| 23 | Ch7 モルガナ登場 | ch7_morgana.webp | ch7_morgana.webp（＋Ch6 ch6_morgana.webp） | `original_art/original_n4_blackmage.webp` |
| 31 | Ch9 銘守セドリック | ch9_cedric.webp | s2_hilda.webp（キャプション「セドリック」・中身 cedric.full） | `original_art/original_f33_cedric.webp` |
| 34 | Ch10 鐘楼番テッサ | ch10_tessa.webp | s2_tessa.webp（Ch10「鐘楼番テッサ」／Ch20「記録を読み解くテッサ」の2ブロック） | `original_art/original_f34_tessa.webp` |
| 37 | Ch11 元隊長ヒルダ | ch11_hilda.webp | ch11_hilda.webp（＋Ch12 s2_f35.webp「竜と向かい合う者」） | `original_art/original_f35_hilda.webp` |
| 52 | Ch15 名なしの射手 | ch15_nameless_archer.webp | s2_archer.webp（キャプション「名なしの射手」） | `original_art/original_f36_namelessarcher.webp` |
| 56 | Ch16 呼ぶ声に振り返る名なしの射手 | ch16_archer_turns.webp | **該当スロットなし**（現行 Ch16 の file 挿し絵は s2_sealresonance.webp「封印の残響」のみ） | 該当なし・維持 |

#### B 複数原画の並置／幕間構成 6点 → 全6点を新設

| No. | 幕間（配置章） | 見出し | NOVEL_ART キー（追加） | 原画（横並び） | キャプション |
|---:|---|---|---|---|---|
| 114 | 閑話6（Ch6末） | 幕間「盾と太陽」 | interlude6_shield_sun.webp | `original_p1_knight.webp` ＋ `original_f31_gawain.webp` | バルガスとガウェイン |
| 115 | 閑話2（Ch7末） | 幕間「守る矢と跳ぶ槍」 | interlude2_arrow_spear.webp | `original_n2_lancer.webp` ＋ `original_f32_mio.webp` | ペルシヴァルとミオ |
| 116 | 閑話1（Ch8末） | 幕間「盾の手入れ」 | interlude1_shield_care.webp | `original_p1_knight.webp`（1枚） | バルガス |
| 117 | 閑話3（Ch8末） | 幕間「名乗り方」 | interlude3_twin_names.webp | `original_f30_lancelot.webp` ＋ `original_f31_gawain.webp` | ランスロットとガウェイン |
| 118 | 閑話4（Ch11末） | 幕間「点呼の続き」 | interlude4_rollcall.webp | `original_f35_hilda.webp` ＋ `original_f34_tessa.webp` | ヒルダとテッサ |
| 119 | 閑話5（Ch13末） | 幕間「預ける名」 | interlude5_entrusted_name.webp | `original_n4_blackmage.webp` ＋ `original_f33_cedric.webp` | モルガナとセドリック |

- 現行小説には幕間の挿し絵スロットが無かったため、`novel_jp.json` の各「幕間「…」」見出し `p` ブロックの直後へ `img` ブロックを新設した（sec6:341 / sec7:447 / sec8:359 / sec8:407 / sec11:184 / sec13:141）。
- camp 背景は付けない（原画の白背景表示を優先）。2枚のものは2列グリッド、1枚の No.116 は単独の白背景カード。

#### C 要本文照合 8点 → 特定7点（差し替え）・維持1点

| No. | 章 | 仕分け表の場面 | 本文照合の結果（該当段落） | 判定 |
|---:|---|---|---|---|
| 26 | Ch8 | 伝令長（`ch8_messengermaster.png`） | 現行本文は「使者の主」（Ch8 四「使者の主」[8:97-100]）。正体は作中でも未開示（[8:130]「正体は、まだ明かされていない」）で191点に該当原画なし | **現行維持**（`ch8_messengermaster.png`・キャプション「使者の主」） |
| 63 | Ch18 | 炎の担い手（`ch18_flame_bearer.webp`） | レイチェル（[18:5]「魔法ギルドの炎術士」・試練の主[18:7]・七領主[18:93-121]） | `ch18_rachel.webp` → `original_art/original_k6_rachel.webp` |
| 69 | Ch20 | 雷の担い手（`ch20_thunder.webp`） | アイリーン（[20:24-25] 玉座のそばのアイリーン、[20:52]） | `ch20_eileene.webp` → `original_art/original_k7_eileene.webp` |
| 79 | Ch23 | 鉄壁の騎士（`ch23_iron_knight.webp`） | ルディ（[23:17-18] 名乗り＋挿し絵、五「鉄壁の騎士」[23:157-159] 白亜の大盾のルディ）。開示は同章の名乗り位置 | `ch23_rudy.webp` → `original_art/original_k1_rudy.webp` |
| 88 | Ch25 | 酒場の登場者（`ch25_tavern.webp`） | メリオダス（[25:35-36]「メリオダス。昔は騎士団の隊長だった。……今は、この酒場の店主だ」） | `s4_meliodas.webp` → `original_art/original_x1_sinwrath.webp` |
| 98 | Ch28 | 記録と向き合う登場者（`ch28_keeper.webp`） | ゴウセル（[28:34-36] 塔の主・ゴウセル） | `s4_gowther.webp` → `original_art/original_x5_sinlust.webp` |
| 101 | Ch29 | マーリンの対面（称号を継ぐ別人同士） | マーリン（[29:73-77] 大賢者マーリン）＋モルガナ（[29:40]「マーリン様、わたくしはあなたに会いに来ましたの」） | `s4_merlin.webp` → `original_art/original_x6_singlut.webp`（モルガナは ch6_morgana／ch7_morgana を `original_n4_blackmage.webp` へ差し替え済み。Ch29 にモルガナの挿し絵スロットはなし） |
| 108 | Ch31 | 名は預かる場面（`ch31_entrusted_name.webp`） | 本文は「名は、預かる」を語る憑依されたドラン（[31:167],[31:178]、五「憑依されたドラン」[31:163]）＋救援のジークフリート（[31:149]）・ルアナ（[31:154-155] 挿し絵 `ch31_luana.webp`） | 憑依ドランは敵版（`en_doran` 系）で191点に原画なし・通常形態（k18）で代用しないため**現行維持**。ルアナの `ch31_luana.webp` → `original_art/original_n21_pharmacist.webp`。ジークフリートは Ch31 に挿し絵スロットなし |

#### D 原画なし 90点 → 現行維持

- 背景・場面・敵／ボスは現行のまま。敵版（双子騎士 `en_twin_a`/`en_twin_b`、鉄狼のドラン `en_doran`、写し手 `en_copyist`/`en_mistcopy`、炉壁の影・鉄狼傭兵・封印の残響、バハムート `en_bahamut`、竜墓の守護者 `en_tombguardian`、終焉の核 `en_heart`、楔の残滓 `en_wedgeremnant`、名を食う影 `en_nameshadow`、残滓の竜 `en_remnantdragon`）を通常形態の原画で代用していない。
- 背景56（`STAGE_BG_ART`）も現行維持。

### 3. 描画（白背景・並置・ネタバレ防止）

- `index.html` に `novelArtFigureHtml(b)` を追加（契約コメント付き）し、`openNovelSection` の `img` 描画をこれに置換。
  - `NOVEL_ART[b.file]` が配列 → `.novel-orig-grid` で横並び（2列）。各原画は `.novel-orig-frame`。
  - `original_art/` で始まる1枚 → `.novel-orig-frame`（単独の白背景カード）。
  - `bg`・`assets/`（敵版・場面・従来立ち絵）→ 従来のクラス（`w-full max-h-80 … bg-slate-950/40`）のまま。
- CSS 追加（小説画面直前に専用 `<style>`）:
  - `.novel-orig-frame { display:flex; justify-content:center; align-items:center; }`（原画を横中央に）
  - `.novel-orig-frame img { display:block; width:auto; max-width:100%; height:auto; max-height:420px; object-fit:contain; background:#fff; padding:8px; border-radius:14px; border:1px solid rgba(255,255,255,0.9); box-shadow:0 4px 18px rgba(0,0,0,0.55); box-sizing:border-box; }`（白背景 #fff の角丸カード＋影で暗い画面でも枠が浮かない）
  - `.novel-orig-grid { display:grid; gap:10px; grid-template-columns:repeat(2,minmax(0,1fr)); align-items:start; justify-items:center; }`／`.novel-orig-grid .novel-orig-frame { width:100%; }`／`.novel-orig-grid .novel-orig-frame img { max-height:340px; }`
  - `@media (max-width:420px)`: gap 6px／img max-height 360px・padding 5px・radius 10px（並置内 260px）
- ネタバレ防止:
  - 使用した原画は**通常原画のみ**（`_evo`／`_swim`／`_skin`／`_aw` 参照 0件、`DOT_ART` 混入 0件）。進化・覚醒・水着・スキン原画は使わない。
  - 小説リーダーは既存 `novelGateOpen(section)`（`chapterCleared(section.gate)`）で章クリア前は章ごと閲覧不可のため、挿し絵も章クリア前に出ない。
  - 名なしの射手（f36）は Ch15 でもキャプション「名なしの射手」のまま（「アルノ」表記なし）。モルガナは正式名を出さない。**キャプション文言は一切変更なし**。
  - 原画ファイル名（例 `original_k16_himmel.webp`）は URL のみで画面表示しない（改名禁止のためファイル名はそのまま）。

### 4. `sw.js`

- 最新 `main`（1.038.222040）の `sw.js` をベースに、`CACHE = 'terra-tactics-ex-1.039.583924'`・`BUILD_NO = 1039` の2行だけを更新した（main との差分は1・2行目のみ）。
- `main` 版にある `if (url.pathname.includes('/original_art/')) return;`（原画191点・約128MB を SW キャッシュへ溜めない。ネットワーク直・ブラウザHTTPキャッシュ任せ）はそのまま保持し、ガードは二重にしていない。`commands.html` 除外・`homepage.html` 除外・`/data/` ガード（`Response.error()`）も維持。

### 5. 変更ファイル一覧（サイズ・sha256）

| ファイル | 変更前（main 8de4d12f） | 変更後（1.039） | 変更内容 |
|---|---:|---:|---|
| `index.html` | 3,097,567 B（sha256 `3d7c03ea…609c`） | 3,102,068 B（sha256 `e00da62b462144c376205be692018976d3f036f1f0eb0efddcf81c4a143505ed`） | 版表記4箇所＋BUILD_NO／`NOVEL_ART` 値変更64・追加6／`novelArtFigureHtml` 追加／`openNovelSection` の img 描画置換／CSS 追加（1.039 Pickleが修正） |
| `sw.js` | 3,644 B（sha256 `ecfa4fb0…aeb5`） | 3,644 B（sha256 `a4bcb46aa1470bb02622653ad3f44d81e671cd83cad8fed55cefa0bfc6f99be4`） | `CACHE`・`BUILD_NO` の2行のみ（`/original_art/` 除外は main 版を維持） |
| `data/novel_jp.json` | 942,372 B（sha256 `7d071aaf…cf7d`） | 942,874 B（sha256 `c0efa9e941fcbe1368ec464b7136b5540c0cd9cbfd97c68bbab02eafc4a36421`） | 幕間6ブロックの `img` 追加のみ（既存ブロック不変更） |
| `docs/RELEASE_NOTES.md` | 311,273 B | 322,199 B | 1.039節を `## 1.038.222040` の直前に追記＋先頭に1.039行（1.038 以前は不変更） |
| `docs/RELEASE_NOTE_1.039.583924.md` | — | 17,664 B | 本ファイル（新規） |

- 不変更: `data/str_jp.json`・`original_art/`（191点＋manifest）・`gallery.html`・`homepage.html`・`commands.html`・`manifest.json`・`assets/`。

### 6. 検証（ローカル）

- **QuickJS 構文チェック**: `index.html` インライン `<script>` 2本（`new Function` でコンパイル）＋ `sw.js` **エラー0**。環境に Node.js がないため **`node --check` は未実施**。
- `data/novel_jp.json`: JSON パースOK・33セクション・`img` **161件**（file 105・bg 56）。全 `img` の `file` キーが `NOVEL_ART` に存在（欠落0）。
- `NOVEL_ART`: **101キー**（95→101）。`original_art/` 参照 **75箇所**（値変更64＋並置6キーの11枚／ユニーク **59点**）すべてが `/workspace/original_art_staging/original_art/` に実在（存在しないパス0件）。
- `DOT_ART` 混入 **0件**（DOT_ART 526アセットと照合）。`_evo`／`_swim`／`_skin`／`_aw` 参照 0件。
- `<div>` 開閉 **423/423**（main の 420/420 から +3＝`novelArtFigureHtml` 内テンプレートの div 3つ。開閉同数）。`closeSettings`（「閉じる」ボタン）無傷。
- QuickJS 実関数テスト（`novelArtFigureHtml`）: 単独原画 → `.novel-orig-frame`、2枚並置 → `.novel-orig-grid`＋`.novel-orig-frame`×2、1枚並置 → `.novel-orig-frame`、`bg`・`assets/` → 従来クラス、それぞれ出力の div／figure 開閉一致を確認。
- `sw.js` は main（8de4d12f）と1・2行目のみ差分。`index.html` の main からの差分は v1038 制作分（`NOVEL_ART`・`novelArtFigureHtml`・CSS・版表記）と同一構造。
- 変更ファイルは5つ（`index.html`・`sw.js`・`data/novel_jp.json`・`docs/RELEASE_NOTES.md`・`docs/RELEASE_NOTE_1.039.583924.md`）。push は最新 `main`（`8de4d12f`）の上へ Git Data API で non-force。

### 7. 要確認・申し送り

- 仕分け表119点は §10 配置案基準のため、現行 `novel_jp.json` の実スロットへ読み替えて適用した（同名31点のみ一致）。集計は上記のとおり「119点仕分け表ベース」と「現行実スロットベース」の両方を記載。
- A 15点目の `ch16_archer_turns`（Ch16 呼ぶ声に振り返る名なしの射手）は、現行 Ch16 に挿し絵スロットが無いため未実施（新設するなら本文への `img` 追加が必要）。
- Ch31「名は預かる場面」は本文どおり憑依ドラン（敵版・原画なし）が主題で、救援のジークフリートには挿し絵スロットなし。ルアナのみ原画化した。
- エルン（`ch11_ern.webp`）: 191点に原画なし（`docs/original_art` の eln 原画は `original_art/` 191点外）のため現行維持。
- 原画は各 976〜1,280 × 1,664〜2,480px の縦長 RGB（白背景）。小説画面では白背景カード内に `object-fit: contain` で最大高 420px（並置 340px／スマホ幅 260px）。
