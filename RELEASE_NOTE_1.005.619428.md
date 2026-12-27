# Release Note: v1.005.619428

## スマート画像プリロード（Pickleが修正）

これまで `prefetchWaveAssets()`（v317）が WAVE 開始時に味方・敵・効果音・地形絵一式をまとめて先読みしていたのに対し、**必要な画像 URL だけをデータ構造からロジカルに抽出し、重複排除して同時4本の並列 `fetch()` で裏先読みする**共通の仕組みを新設した（`sw.js` の `terra-assets-v1` キャッシュが `/assets/` への GET を自動保存するため、先読みはすべて `fetch(url, { credentials: 'same-origin' })` で行う）。

### 1. 共通プリローダ `preloadAssetUrls(urls, opts)`

- 文字列配列を受け取り、`assets/` で始まる相対 URL だけを正規化して抽出（`?`・`#` の後ろは落とす。`data:` URL・空文字・空白入り・`undefined`/`null` 混入・`./assets/...`・絶対 URL は捨てる。`normalizeAssetPreloadUrl()`）。
- `window._preloadedAssetUrls`（`Set`）で**先読み済み・進行中**の URL をグローバルに重複排除。
- キュー ＋ ワーカーで**同時実行上限 4 本**。`opts.priority: true` でキュー先頭へ回せる（直近に使うものを優先）。
- `fetch` の失敗・例外はすべて静かに無視し、返り値の Promise は reject しない（ゲーム進行・通信を邪魔しない）。
- `prefetchWaveAssets()` は `assets/` URL を `preloadAssetUrls()` へ委譲する形に整理（同じ URL の二重取得を防止）。

### 2. 章／ステージ単位の URL 抽出 `collectChapterAssets(chIdx, waveIdx, opts)`

`CHAPTERS[chIdx]` の実データから、以下を自動抽出して重複なしの配列で返す（未定義キー・存在しない絵は安全にスキップ）。

- **章イントロ／エンディング**：`introArt`・`endingArt` → `STAGE_BG_ART`
- **背景・床**：WAVE 背景（`wave_chN_wM` → `STAGE_BG_ART`、無ければ `STAGE_ART[wi]`）と `floors` → `FLOOR_ART`
- **敵**：`presetArt` → `PRESET_ART` の `icon` / `full` / `awIcon` / `awFull` / `evoIcon` / `evoFull` ＋ `CUTIN_ART[presetArt]`（大型・ボス立ち絵・カットインを含む）
- **地形**：`TERRAIN_ART`（`rock` 3種・`spring`・`spike`・`seat`・`s3flag`・`crestmark`・`guardianmark`・`wedge`・`door`→`dooropen`・`sword`→`swordgone`・`defend_cart`/`defend_grain`/`defend_archive`/`defend_spring`・`namelamp` は `namelamp_hp3`/`hp2`/`hp1`/`namelampoff`）、さらに**属性壁6種**（`wall_earth` / `wall_earthfist` / `wall_fire` / `wall_ice` / `wall_thunder` / `wall_barrier` × hp1〜3。壁ドラフト・Ch3/Ch7の属性壁・1.004の属性壁・大地隆起に対応）
- **お助けゲスト**：`ch.guests[wi]` のキャラ（アイコン・立ち絵・カットイン・ドット絵。修練クリア済みなら覚醒／進化姿も）
- **イベント／勝利後イベントの話者**：`events`・`afterEvents` の `L`/`LN`/`V`（キャラのアイコン）、`E`/`B`（敵 presetArt のアイコン・立ち絵・カットイン）
- **参戦・加入**：`storyJoin`（Ch6/Ch8 のランスロット f30・ガウェイン f31）、章クリア加入（`CHAPTER_JOIN_IDS`：Ch1 W5 の f11、Ch2 f26、Ch3 f27、Ch4 f28、Ch5 f29、Ch6 f30/f31、Ch7 f32、Ch9 f33、Ch10 f34、Ch11 f35、Ch15 f36）
- **戦闘後の宝箱・魔導書・報酬演出**：`SUMMON_BOOK_ART`・`SUMMON_BOOK_OPEN_ART`・`CHEST_CLOSED_ART`・`CHEST_OPEN_ART`・`AWAKEN_FX_ART`・`COIN_ART`（heads/tails）
- **現在の編成／出撃予定味方**：`state.partyIds` → `state.partyConfig` と `state.allies` のアイコン・立ち絵・カットイン・ドット絵（覚醒・進化解放済みならその姿も。カスタム画像は data: なので対象外）
- **召喚（魔導書）で出る可能性のあるキャラ**：`getSummonPool()` の57体の立ち絵（`full`）。修練クリア済みキャラは覚醒／進化姿・カットイン・`AWAKEN_FX_ART` も追加
- `opts` で部分抽出も可能：`{ noSummon, noParty, noEvents, noJoins, noReward }`（`collectChapterPeekAssets()` は軽量先読み用にこれらを全部オフにして呼ぶ）

### 3. 発火タイミング

- **章選択画面（`openChapterSelect()`）**：次に選ぶ可能性が高い解放済み章（最初の未クリア章。全クリアなら最終章）の intro・W1 背景・床・敵・地形だけを軽く先読み（`collectChapterPeekAssets`）。
- **出撃準備＝編成画面（`openFormation()`）**：`state.pendingChapter` があれば `preloadChapterPrepAssets(ch)`（選択中の章のイントロ・全WAVEの背景／床・W1の敵／地形／ゲスト／話者／編成味方＋宝箱・魔導書＋召喚候補）。次ステージへの編成変更（`pendingWave`）なら `preloadStoryWaveAssets(chapterIndex, pendingWave)`。
- **戦闘開始（`loadWave()`・ストーリーのみ）**：`preloadStoryWaveAssets(chapterIndex, idx)` ——**いまのWAVEを最優先（キュー先頭）**、続いて**次のWAVE**、最後に召喚候補（57体の立ち絵）を裏で並べる。
- **章クリア／次章解放（`grantChapterClearReward()`）**：`clearedChapters[ch+1] = true` になったら、次の章の intro・W1 を軽く先読み（`collectChapterPeekAssets(ch+1)`）。
- いずれも起動時の一括先読みはせず、その時点で使う分・次に使う分だけを対象にする（`assets/` 全3,715枚の一括先読みはしない）。

### 4. 検証（Python + QuickJS）

- `collectChapterAssets()` を実データの **Ch1・Ch11・Ch17・Ch19・Ch22** でシミュレート（QuickJS、実 `CHAPTERS`／`PRESET_ART`／`TERRAIN_ART` 等を使用）：
  - 抽出件数（章全体／W1）：Ch1 182／128、Ch11 176／156、Ch17 149／136、Ch19 146／135、Ch22 203／142。
  - 全件が重複ゼロ、すべて `assets/<16桁hex>.webp` 形式、`undefined`／`null`／`data:` の混入 0、**リモート `assets/` の実在ファイル一覧（3,715件）と照合して欠損 URL 0**。
  - 章イントロ・WAVE背景・床・敵アイコン／立ち絵・ゲスト・地形（灯4段階・防衛4種・旗・岩・壁6種×3段階）・宝箱／魔導書／報酬5種・編成味方・召喚プール57体の立ち絵・章クリア加入（Ch1 W5→f11、Ch11 最終WAVE→f35）の含有を確認。
  - `collectChapterPeekAssets()` は軽量サブセット（Ch19: 28件）。全WAVE結果は各WAVE結果の上位集合。
- `preloadAssetUrls()` の QuickJS テスト：`assets/` 以外・不正値の除外／**並列上限4本**（開始4本・最大同時4）／`credentials: 'same-origin'`／同リスト再投入で新規 fetch 0件（重複排除）／fetch 失敗時も reject せず残りを継続／`priority: true` でキュー先頭へ。
- フック順序テスト：`preloadStoryWaveAssets(Ch19, W1)` で「W1コア（最優先）→ W2コア → 召喚候補」の順にキューされ、重複 fetch なし。再実行時は新規 fetch 0件。`preloadChapterPrepAssets` は未取得の章背景／床だけを追加取得。
- 静的検証：`index.html` の `<body>` 内 `<div>` 開閉 **395/395**（v1004 と同一）／`data/str_jp.json` 不変（valid JSON・**8,084キー**・非文字列0）／新規の `data:image/` 埋め込みなし（既存の `formation-start-btn` インライン SVG 1件のみ）／JS トークナイザの括弧残り0／**QuickJS で全インラインスクリプトのパース成功**（`new Function` による構文検査）。
- セーブ保護（`slimSnapshot()`・`loadPartyFromStorage()`・`_saveBlockedByLoadError`）は未変更。
- 追加・変更したコード・コメントに「ターン」の語は不使用（コメント内の既存語のみ）。
- `BUILD_NO = 1005`（`index.html`・`sw.js` 一致）、`GAME_VERSION = 1.005.619428`、`sw.js CACHE = terra-tactics-ex-1.005.619428`。
- ※環境に Node.js がないため `node --check` は未実施（代わりに QuickJS 構文検査＋動作テストを実施）。
