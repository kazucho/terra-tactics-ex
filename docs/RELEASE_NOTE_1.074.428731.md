# 1.074.428731（2027-01-01、Pickleが修正）

- ベース: `main` の `02c28fdc3648581672e3e0a5ad6bf8cc9c9e482f`（`1.073.462815`）。着手時・push直前とも main HEAD 一致。
- 版メタデータ: `GAME_VERSION = '1.074.428731'`、`BUILD_NO = 1074`、`_I18N_VERSION = '1.074.428731'`、`data/novel_jp.json?v=1.074.428731`、sw.js `CACHE = 'terra-tactics-ex-1.074.428731'`・`BUILD_NO = 1074`（差分は1〜3行目のみ）。
- 検証環境: Node.js 未導入のため **`node --check` は未実施**。Python `quickjs` による構文チェック＋実関数テストで検証。
- 変更ファイル: `index.html`・`sw.js`・`docs/RELEASE_NOTES.md`・`docs/RELEASE_NOTE_1.074.428731.md`。`data/str_jp.json`・`data/novel_jp.json`・`gallery.html`・`commands.html`・`manifest.json` は不変。

## 1. リリースモード（`state.devNames === false`）でも常に実名（原作名）表示に統一

ユーザー方針：「仕上がったので、リリースでも実名でいいし、EXTRAも全開放でいいかな」「リリースは広告枠あるだけ」。表示名の分岐を作品名（原作名）側へ統一し、リリースモードは広告枠と `[release]` 表記だけの差にした。

| 箇所 | 変更前 | 変更後 |
|---|---|---|
| `applyDevNames(on)` | `on=false` で原作名→通常名の置換を適用（テーブルを改名側へ書き換え） | 引数に関わらず「通常名→原作名」の置換だけを適用（写像は冪等。`DEV_PAIRS` 配列自体は不変） |
| `storyNameModeText(s)` | dev OFF のとき `novelText` で原作名→通常名へ置換 | 常に無変換でそのまま返す |
| `novelText(raw)` | dev OFF のとき `DEV_PAIRS` で原作名→通常名へ置換 | `tt(raw)` をそのまま返す（置換しない） |
| `devBaseName(s)` | `state.devNames` の時だけ通常名→原作名 | 常に通常名→原作名（`DEV_PAIRS` 完全一致のみ） |
| `skinValsOf(s)` | dev OFF のとき `s.ren` で上書き | 常に `s`（原作名側）をそのまま返す |
| 特性欄（`buildTraitTexts` 6箇所） | `state.devNames ? 原作名 : 改名` | 常に原作名（服従の魔法／葬送／フルカウンターの構え／インフィニティ／精神侵入／霊槍・形態変化） |
| `esperInfoOf(kind)` | dev OFF のとき `s.renName` | 常に `s.name` |
| `showExtraEnding` のコード表示 | dev OFF のとき `SKIN_PACKS[...].renKeyword` | 常に `SKIN_PACKS[...].keyword`（`renKeyword` も `applyCode` で従来どおり有効） |

- **維持したもの（変更なし）**: `dispVersion()` の `[dev]` / `[release]` 表記、`showReleaseAd()`（`if (!state.devNames)` での広告枠表示）、`?release` / `?dev` のクエリ判定と `toggleDevNames()` のトグル自体、`DEV_PAIRS` 配列（`CODE_GRANTS` の別名解決 `charByAnyName` で使用）。
- コード入力（`applyCode`）のスキンパック判定 `keyword === code || renKeyword === code` は不変で、原作名・改名のどちらのキーワードでも解放・解除できる。

## 2. `#commands-link`（Commands リンク）を常時非表示に

ユーザー方針：「そうだ、Commandは非表示でいいかな」。

- `refreshCommandsLink()` は `state.devNames` を参照せず、常に `#commands-link` へ `hidden` クラスを付ける（dev モードでも外さない）。要素と `commands.html` ファイル自体は残す。
- HTML 側の `#commands-link` は従来どおり `hidden` 付きで配置したまま（コメントのみ 1.074 の説明へ更新）。

## 3. カスタムBGMをリリースモードでも全スロット表示・設定可能に

ユーザー方針：「カスタムbgmあってもいいけど」（追加指示）。

- `renderSettings()` の `CUSTOM_BGM_SLOTS.filter(([key]) => state.devNames || key === 'extra_vs')` を `CUSTOM_BGM_SLOTS.map(...)` に変更し、`state.devNames === false` でも全23スロット（title／stage1〜5／boss／victory／gameover／extra_knights／extra_hero／extra_assoc／extra_summer／battle／extra_vs／jazz／pop／extra2_sympho・konosuba・fairytail・tensura・trigun・madomagi）を表示・設定できるようにした。

## 4. EXTRAについて

- `openExtraSelect()` / `renderExtraCats()` / `enterExtraFormation()` にはロックが無く既に全開放済みのため変更なし。

## 5. 検証結果

- QuickJS 実関数テスト: **254 OK / 0 NG**（`verify_1074.log`）。`node --check` は未実施（Node.js 未導入）。
- QuickJS 構文: `index.html` インライン2本・`sw.js`・`gallery.html` すべて OK（**`node --check` は未実施**・Node.js 未導入のため）。
- `state.devNames = false` / `true` の両方で、実関数・実データ（`DEFAULT_PARTY`・`DEV_PAIRS`・`SKIN_PACKS`・`I18N_STR` ほか）により確認:
  - `applyDevNames` 後にテーブル（`DEFAULT_PARTY` / `partyConfig` / `CHAR_PROFILES` / `SKILL_PATTERNS` / `EQUIP_NAMES` / `ESPER_INFO` / `I18N_STR`）が原作名のまま（フリーレン・アイゼン・葬送・フルカウンター等）。`false→false` / `true→true` の繰り返しでも不変（冪等）。
  - `storyNameModeText`・`novelText`・`devBaseName`・`skinValsOf`・`esperInfoOf`・特性欄・`showExtraEnding` のコード表示が両モードで常に原作名側。
  - `dispVersion()` が `[release]` / `[dev]` を返し分けること、`showReleaseAd` 分岐（`!state.devNames`）が維持されていること。
  - `refreshCommandsLink()` が `state.devNames = true` でも `false` でも `#commands-link` に `hidden` を維持すること。
  - `renderSettings()` の BGM 一覧が `state.devNames = false` でも23スロット全行（`state.devNames = true` と同一）を出力すること。
  - `applyCode` のスキンパックコード解決が `keyword`（シンフォギア・このすば・進撃の巨人等）と `renKeyword`（聖歌戦記・祝福の世界・壁の向こう側等）の両方で従来どおり同一パックに解決すること。
- `<div>` 開閉 426/426（ベースと一致）、`data/str_jp.json`・`data/novel_jp.json`・`gallery.html`・`commands.html`・`manifest.json` 不変。
- GitHub Pages ライブ: 更新URL・無傷URLの HTTP 200 & sha256 一致を確認（本文の結果欄参照）。
