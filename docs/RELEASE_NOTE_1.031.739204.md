# 1.031.739204（2026-12-30、Pickleが修正）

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
