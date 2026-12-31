# 1.051.938231（2026-12-31、Pickleが修正）

- ベース: `main` の公開済み `1.050.657096`（コミット `80aa49a982f52d6c8e7b1a552e09759910abeeae`、2026-12-31「1.050.657096: gallery.html のネットワーク優先除外（1行）のコメントを明示＋…（Pickleが修正）」）の上に積んだ版。先行コミットなし・競合なし（non-force push 直前に `main` HEAD を再確認）。
- 版メタデータ: `GAME_VERSION = '1.051.938231'`、`BUILD_NO = 1051`、`_I18N_VERSION = '1.051.938231'`、`data/novel_jp.json?v=1.051.938231`、sw.js `CACHE = 'terra-tactics-ex-1.051.938231'`・`BUILD_NO = 1051`。

## 変更点

### 1. キャラ個別スキン切り替え機能（取得時は自動適用せずデフォルト「通常」のまま）
- **データ構造（セーブ完全互換）**: `state.charSkins`（初期値 `{}`）を追加。形式は `{ [baseCharId]: packKey }`（未設定または `''` は「通常」）。
  - `state.skinPacks` は従来どおり「解放済みスキンパック一覧」として保持（コード入力・`activeSkinPacks()` 等は不変）。
  - `savePartyToStorage()` / `buildSaveExportText()` の保存 JSON に `charSkins` を追加（数十バイト）。旧セーブ（`charSkins` なし）は `sanitizeCharSkins()` で `{}` にフォールバックし例外なし。
  - ロード時は `state.charSkins = sanitizeCharSkins(parsed.charSkins)`（既知パックキーの文字列のみ保持・未知キーは破棄）。
- **スキン解決ロジック**:
  - `skinEntryOf(c)` は `state.charSkins[charBaseId(c)]` のみで決定。未設定・`''`・未解放パック（`activeSkinPacks()` に無い）・非対応キャラは `null`（通常）。パックを解放しただけでは自動適用しない。
  - `_stageSkinPack` を持つ EXTRA2 敵・ゲストは従来どおり `stageSkinEntryOf(c)` を最優先（`artEntryOf` / `cutinArtOf` / `dispName` / `dotEntryOf` の順序は不変）。
  - `dotEntryOf(c)` の `DOT_SKIN_ART` 解決を `state.charSkins` のパックに追従（選択キャラのみスキンのドット、同パック他キャラは素の `DOT_ART`）。
  - `refreshSkinNames()` は全パックの `origProfile` を退避してから名前・肩書き・技名・プロフィールを同期し、通常へ戻すと元プロフィールへ復元（`DEFAULT_PARTY` / `CHAR_PROFILES` を壊さない）。
  - `toggleSkinPack(name, force)` を新設（`setSkinPack` は従来名の互換エイリアス）。解放は `state.skinPacks` に追加するだけで `state.charSkins` は変更しない（取得時は全員「通常」・既存の個別選択も消さない）。解除しても `state.charSkins` は残し、再解放で個別選択が復活する。
  - コード入力（`applyCode` のパックキーワード/`renKeyword`）は従来どおり解放トグル。解放時のモーダルは「仲間図鑑のキャラ詳細（スキル範囲の右横）から、キャラごとに『通常』かスキンを選べます」という案内文に変更（解除時は通常へ戻る旨）。
  - **幻獣スキン（`esperSkinOf`）は仕様変更なし**: キャラ個別枠ではないため、従来どおり解放済みパック（例: このすばの `konosuba`）で召喚獣の名前・絵が差し替わる（`activeSkinPacks()` を参照する既存の安全動作のまま）。
- **仲間図鑑 UI（`renderCollection`）**:
  - 詳細パネルの「スキル範囲」グリッドを横並び flex にし、その右横にスキン選択エリアを配置（`codexSkinSelectorHtml(c)`）。スマホ幅でも折り返す（`flex-wrap`・`shrink-0`・`max-w-[150px]`）。
  - 表示条件は「そのキャラが対応している解放済みスキンパックが1つ以上あるとき」だけ。対応なし／未解放なら従来どおり何も出ない。
  - 小見出し「スキン」＋「通常」＋対応する解放済みパック名（`SKIN_PACKS[k].keyword`: まどマギ／このすば／フェアリーテイル／シンフォギア／転スラ／トライガン）の選択ボタン。現在選択中を `bg-sky-500` でハイライト。
  - タップで `codexSetCharSkin(id, packKey)` → `state.charSkins` 更新（通常はキー削除）→ `refreshSkinNames()` → `savePartyToStorage()` → 図鑑（詳細・立ち絵・一覧カードのアイコン/名前）・編成・盤面を即時再描画。
  - 「覚醒前／覚醒後」「進化」「覚醒演出を再生」「カスタマイズ」等の既存 UI は無変更。

### 2. バージョン同期
- `index.html`: 版表記4行（`_I18N_VERSION`・`GAME_VERSION`・`data/novel_jp.json?v=`・コメント）＋`BUILD_NO = 1051` を更新。
- `sw.js`: 先頭コメント・`CACHE`・`BUILD_NO` のみ更新（`gallery.html` 除外行ほか既存ガード維持）。

### 3. 触っていないもの
- `data/str_jp.json`・`data/novel_jp.json`・`gallery.html`・`commands.html`・`homepage.html`・アセットは main と完全一致。

## 検証（push 前）

- QuickJS 構文チェック: `index.html` インライン `<script>` 2本＋`sw.js` エラー0（環境に Node.js 不在のため **`node --check` は未実施・QuickJS で検証済み**）。
- QuickJS 実ロジックテスト（`verify_v1051.py`）: 旧セーブ（`charSkins` なし・`skinPacks: ['madomagi']`）の実 `loadPartyFromStorage` ロードで例外0・全キャラ `skinEntryOf === null`、`n4` に `madomagi` 設定で `n4` のみスキン（`p5`・`p19` 等は通常）、`n4` を通常へ戻すと `null`・名前/立ち絵/ドット/プロフィール復元、複数パック（`sympho`＋`fairytail`）でキャラ別選択、未解放パックキーは安全に `null`、`_stageSkinPack` 付き敵・ゲストはステージ固定スキン優先、`DOT_SKIN_ART` の個別追従、`slimSnapshot`／保存 JSON に `charSkins` が軽量保存、コード入力の解放・解除・再解放と案内文、図鑑 UI の表示条件・選択肢・ハイライトを確認。
- `<div>` 開閉バランス 428/428（main 423/423＋スキン選択 UI テンプレート内の +5、開閉一致）。`closeSettings` の「閉じる」無傷。
- `sw.js` 差分は先頭コメント・`CACHE`・`BUILD_NO` の3行のみ、既存ガード（`gallery.html`・`/original_art/`・`commands.html`・`/data/`・`homepage.html`・`/assets/`）維持。
- Pages `built` 後、ライブの更新 URL（`index.html?v=1.051.938231`・`sw.js`・`docs/RELEASE_NOTE_1.051.938231.md`）と無傷 URL の HTTP 200・sha256 一致を確認し、実ブラウザで図鑑 UI（スキン選択の表示・切り替え・通常へ戻す）が壊れていないことを確認。

## 変更ファイル

- `index.html`
- `sw.js`
- `docs/RELEASE_NOTES.md`
- `docs/RELEASE_NOTE_1.051.938231.md`（新規）
