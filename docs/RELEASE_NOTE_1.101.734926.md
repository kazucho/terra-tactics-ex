# リリースノート 1.101（BUILD 1101）— dev限定 Commands 再表示・`-dis`（修練・覚醒解除）・`unc`（未取得＋育成・物語記録リセット）

- 日付: 2027-01-02
- 版: `1.101.734926`（`BUILD_NO = 1101`）
- 修正: **Pickleが修正**
- 注意: **`node --check` は未実施**（Node.js 未導入・Python `quickjs` で構文と実関数を検証）
- ベース: `main` の `9519a4060b5ba4b8fee6dd8bb7fee92ed67e4ab7`（`1.100.688837` 公開コミット）

## 概要
1. dev モード時だけトップページの `Commands` リンク（`#commands-link`）を再表示（リリース時は非表示のまま）。
2. 既存コマンド（`ALL` / `キャラ名`）に `-dis`（修練クリア・進化の解除）を追加。
3. 新コマンド `unc キャラ名 [キャラ名…]`（未取得に戻す＋育成・物語記録もリセット）を追加。
4. `commands.html` に `-dis` と `unc` の説明を追記。

## 変更点
1. **`#commands-link` の表示制御（`index.html` L1084 / L25976 付近）**
   - `isDevMode()`（`state.devNames === true`）を新設し、`refreshCommandsLink()` は dev モード時に `hidden` を外し、リリースモード（`?release` 等で `state.devNames === false`）では `hidden` を付ける。
   - 呼び出し経路（`applyDevNames` / `initGame` / `toggleDevNames`）は従来どおり。要素と `commands.html` は残す。
2. **`-dis` オプション（修練・覚醒解除）**
   - 対応書式（大文字小文字不問・順不同）: `ALL -dis` / `ALL 10 -dis` / `キャラ名 -dis` / `キャラ名 10 -dis` / `キャラ名 -dis 10` / `キャラ名 +5 -dis` / `キャラ名 -5 -dis`。
   - 対象キャラの `state.disciplineCleared[id]` と `state.evolved[id]` を削除。レベルは指定しなければ変更しない。
   - `dis` と `-dis` が同時指定された場合は後勝ち。
   - 結果モーダルに「修練クリア・進化を解除しました」と表示し、`savePartyToStorage()` で保存（リロード後も反映）。
3. **`unc` コマンド（新規 `debugUnlearnChars()`）**
   - 書式: `unc キャラ名 [キャラ名…]`（スペース・全角スペース・読点区切り、大文字小文字不問）。
   - 削除・リセット: 所持リスト（`state.ownedIds`）から除去、編成（`state.partyIds`）から離脱、`state.levels[id]` 削除（Lv1へ）、`state.disciplineCleared[id]`・`state.evolved[id]`・`state.discStoryClear[id]`・`state.charSkins[id]` 削除、`state.newIds` から除去、`rosterFocusId` が対象なら `s1` へ。
   - 保護: 主人公カイト（`s1`）は除外してスキップ表示。`RETIRED_IDS`（`n9`・`n13`）・不明な名前もスキップして結果モーダルに一覧表示。編成から外した結果0人になる場合は `s1`（カイト）を残す。他キャラの設定・共通データは不変。
   - 結果モーダルに「未取得に戻してリセットしたキャラ」「スキップしたキャラ（主人公／封印／不明）」を表示し、`savePartyToStorage()` で保存。
4. **`commands.html` 同期**
   - Section 1 の `ALL` 行に `ALL -dis`、`unc キャラ名 [キャラ名…]` 行を追加。Section 2 に `-dis` の説明・`unc` の見出しと説明を追加。早見リストにも追記。既存レイアウト・他表記は不変。
5. **版メタデータ**
   - `GAME_VERSION` / `_I18N_VERSION` / `?v=` を `1.101.734926`、`BUILD_NO` を `1101` に更新。`sw.js` のヘッダコメント・`CACHE`・`BUILD_NO` を更新。
   - `docs/RELEASE_NOTES.md` 先頭に1行追記、本ファイルを新規作成。

## 検証（Python quickjs・Node.js 未導入のため node --check は未実施）
- `index.html` インライン script・`sw.js` の構文 OK、`<div>` 開閉 426/426、`closeSettings()`「閉じる」無傷。
- `#commands-link` 実関数: `isDevMode()` 真（dev）で `hidden` が外れ、偽（release）で `hidden` が付くこと。
- `-dis` 実関数: `ALL -dis`／`キャラ名 -dis`／`キャラ名 10 -dis`／`キャラ名 -dis 10` で `disciplineCleared`・`evolved` が確実に削除され、レベル指定あり／なしの挙動が正しいこと、既存の `dis` 付与が壊れていないこと。
- `unc` 実関数: 単体・複数列記・全角スペース・不明名混在・`s1` 除外・編成中キャラの離脱と0人保護・`levels`/`disciplineCleared`/`evolved`/`discStoryClear`/`ownedIds` 等の完全リセット。
- `commands.html` に `-dis` と `unc` の説明が存在し、HTMLタグ開閉破損がないこと。
