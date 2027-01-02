# RELEASE NOTE — 1.090.337293

- ビルド: BUILD_NO 1090（前回 1089 / 1.089.417263）
- 日付: 2027-01-02
- 修正: **Pickleが修正**
- 検証: 125 OK / 0 NG
- 注意: **`node --check` は未実施**（Node.js 未導入。Python `quickjs` で構文検査＋実関数検証を実施）

## 変更概要

### 修練一覧の左右2ボタン化（`⚔️ 修練` ／ `📖 物語 (X/3)`）
- 修練一覧（`openDisciplineSelect()` / `renderDisciplineList()`）の行UIで、`discStoryOpen(c.id)` が真のキャラ（ミニストーリーがある25人・解放章クリア済み）に **左右2ボタン** を表示するようにした。
  - **左: `⚔️ 修練`** — 通常修練へ直行（`enterDisciplineFormation('${c.id}', 0)`）。fuchsia系（`bg-fuchsia-600/30 hover:bg-fuchsia-600/50 text-fuchsia-100 border-fuchsia-500/60`）。
  - **右: `📖 物語 (X/3)`** — `X` はクリア済み話数 `discStoryClearedCount(c.id)`（0〜3）。ラベルは既存キー `s6325`「物語」を再利用。`openDiscStoryModal('${c.id}')` で1〜3話モーダルを開く。sky系（`bg-sky-600/30 hover:bg-sky-600/50 text-sky-100 border-sky-400/60`）。
- ストーリーありの行は `<button>` を `<span class="title-btn fancy-border disc-row ...">`（Tailwind `flex flex-col` でブロック表示）に変更（`<button>` の入れ子は不正HTMLのため・`<div>` を増やさず既存の `<div>` 開閉 426/426 を維持）。上段は `<span class="flex items-center gap-3 w-full min-w-0">`、下段の2ボタンは `<span class="grid grid-cols-2 gap-2 w-full">`。
  - 行タップ（アイコン・名前の部分）は従来どおり **通常修練**（`enterDisciplineFormation('${c.id}', 0)`）へ入場。
  - 2つのボタンはそれぞれ `event.stopPropagation();` を先頭に付けて、行の `onclick` へのバブリングによる二重発火を防止。
  - 2ボタンは `grid grid-cols-2 gap-2 w-full` の等幅（`py-2 px-1 rounded-lg text-[12px] font-bold leading-tight whitespace-nowrap`）。一覧幅 `w-[21rem] max-w-[92vw]`・行内 `px-3` で、スマホ幅 360〜390px（内側 約275px・各ボタン 約133px）でも折り返し崩れなく収まる。
- `discStoryOpen(c.id)` が偽のキャラ（ストーリー無し・または解放章未クリア）は、**従来どおりの行ボタン1つ**（`enterDisciplineFormation('${c.id}')`・既存マークアップと完全一致）。
- 既存の **図鑑詳細の2ボタン分離（1.086）**、報酬（初回 +5／2回目以降 +3）、覚醒条件（`disciplineCleared`）、進化条件（`evolutionUnlockedOf`）、セーブ形式（`state.discStoryClear`）・一覧順（`state.partyConfig`）は一切変更なし。
- `data/str_jp.json` は不変（新規i18nキー追加なし・既存 `s6325` のみ再利用）。`data/novel_jp.json`・`gallery.html`・`commands.html`・`manifest.json`・`assets/` も不変。

## 変更ファイル
- `index.html`: `renderDisciplineList` の2ボタン化＋契約コメント更新＋版メタデータ（`GAME_VERSION` `1.090.337293`・`_I18N_VERSION`・`?v=`×2・`BUILD_NO = 1090`）。
- `sw.js`: 1〜3行目のみ（コメント・`CACHE = terra-tactics-ex-1.090.337293`・`BUILD_NO = 1090`）。
- `docs/RELEASE_NOTES.md`: 先頭に1行追記。`docs/RELEASE_NOTE_1.090.337293.md`: 本ファイル（新規）。
- 不変: `data/str_jp.json`・`data/novel_jp.json`・`docs/pincer_tactics_novel_season4.md`・`gallery.html`・`commands.html`・`manifest.json`・`assets/`。

## 検証（Python quickjs）
- 125 OK / 0 NG・RESULT ALL OK
- 構文: `index.html` インライン script 2本・`sw.js`・`gallery.html` パース OK。`<div>` 開閉 426/426（ベース一致）。`closeSettings` 不変。`data:` 画像は既存1件のみ。
- `renderDisciplineList` 実関数（スタブ＋実 `discStoryOpen` / `discStoryClearedCount`）:
  - `discStoryOpen` 真のキャラ: 行が `div.disc-row` で左右2ボタン（`⚔️ 修練` → `enterDisciplineFormation(id, 0)`、`📖 物語 (X/3)` → `openDiscStoryModal(id)`）、両ボタンに `event.stopPropagation()`、`grid grid-cols-2` の等幅2ボタン、`<button>` の入れ子なし。
  - 偽のキャラ: 従来どおり `<button onclick="enterDisciplineFormation('id')">` の1ボタンで、ベースと同一マークアップ。
  - 実データ25人（`DISC_MIN_STORY`）＋`chapterCleared` スタブで、解放後に2ボタン・未解放で1ボタンになることを確認。
- `openDiscStoryModal` 実関数: 0/3〜3/3 の各状態で話数解放・クリア済み表示・3話ロックが正しい。
- 既存25人（`DISC_MIN_STORY` 25キー）、報酬・進化条件（`handleDisciplineClear`・`evolutionUnlockedOf`）、セーブ形式（`loadPartyFromStorage`・`savePartyToStorage`）、図鑑ボタン（1.086）はベース完全一致。
- **`node --check` は未実施**（Node.js 未導入・Pickleが修正）。
