# 1.049.626978（2026-12-31、Pickleが修正）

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
