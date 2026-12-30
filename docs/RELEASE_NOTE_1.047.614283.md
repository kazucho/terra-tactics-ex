# 1.047.614283（2026-12-31、Pickleが修正）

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
