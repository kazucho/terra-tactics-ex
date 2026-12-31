# 1.052.845173（2026-12-31、Pickleが修正）

- ベース: `main` の公開済み `1.051.938231`（コミット `00772d90db72dddc0dc5cbc9d3d0108c0d5fe1c9`、2026-12-31「1.051.938231: キャラ個別スキン切り替え機能（パック取得時は自動適用せずデフォルト「通常」のまま・仲間図鑑のスキル範囲右横でキャラごとに通常／解放済みパックを選択・state.charSkins を軽量保存しセーブ完全互換・解放時は図鑑からの個別選択を案内）（Pickleが修正）」）の上に積んだ版。先行コミットなし・競合なし（non-force push 直前に `main` HEAD を再確認）。
- 版メタデータ: `GAME_VERSION = '1.052.845173'`、`BUILD_NO = 1052`、`_I18N_VERSION = '1.052.845173'`、`data/novel_jp.json?v=1.052.845173`、sw.js `CACHE = 'terra-tactics-ex-1.052.845173'`・`BUILD_NO = 1052`。

## 変更点

### 1. バニルを召喚獣ラムウの差し替えから `n24` ヴェル（このすばスキン）へ移設
- `KONOSUBA_SKIN.n24` を追加:
  - `orig`: `{ name: 'ヴェル', title: '魂の執事', skillName: '極上の魂をどうぞ' }`（`DEFAULT_PARTY` の `n24` と完全一致）。
  - `name`: `バニル`、`title`: `地獄の公爵`、`skillName`: `バニル式殺人光線`、`profile`: 「人の感情を好物とする仮面の悪魔。優雅な物腰と言葉巧みな口ぶりで相手の心の隙を突き、笑顔のまま魂を頂戴する。」（簡潔な2文・ネタバレ/メタ語なし）。
  - `ren`: `{ name: '仮面の公爵', title: '仮面の悪魔', skillName: '仮面の光線' }`（`DEV_PAIRS` の `["仮面の公爵", "バニル"]` と整合）。
  - `art`: 旧 `VANIR_ESPER` の5画像をそのまま流用（`full: assets/81007edd5cbe7733.webp` / `awFull: assets/ecd3ece28fada3ae.webp` / `icon: assets/5d7845e436cc1635.webp` / `awIcon: assets/bcbfd56d642392da.webp` / `cutin: assets/b7baecee8eb27f26.webp`）。
- `SKIN_PACKS.konosuba` から `espers: { thunder: VANIR_ESPER }` を削除し、参照ゼロになった `VANIR_ESPER` 定義を削除。`esperSkinOf('thunder')` は常に `null` になり、ラムウは通常のまま（`esperSkinOf` / `esperInfoOf` / `esperIconOf` の共通口は召喚獣差し替えの受け皿として残置・契約コメント更新）。
- `CHAR_PROFILE_SKINS.konosuba.n24` を最小限で追加（設計データ: `g: male` / `a: nonhuman` / `p: elegant, mocking, emotion-loving` / `s: わたくし・です・elegant, mocking` / `u: 0`）。
- バニルのドット絵（`DOT_SKIN_ART.konosuba.n24`）は無いため、`dotEntryOf` は素の `DOT_ART.n24`（full `assets/5b5fee27ed3f2e32.webp` / icon `assets/567e3e32e895baed.webp` / awFull `assets/faecdbb46cc9acf4.webp` / awIcon `assets/71d7807f55717d74.webp`）へ安全にフォールバック。`tt_dexdot` ON の `boardIconSrcOf` も空画像・例外なし。
- 両パック（このすば・転スラ）解放時の `n24` ヴェル詳細は `通常`／`このすば`／`転スラ` の3ボタン。`このすば`=バニル、`転スラ`=ディアブロ、`通常`=ヴェルへ完全復元。

### 2. ラクサスを `f4` タナカから `p4` ライデン（フェアリーテイルスキン）へ移設（ミリムと共存）
- `FAIRYTAIL_SKIN`: `f4`（orig タナカ）エントリを削除し、`p4` エントリとして追加。
  - `orig`: `{ name: 'ライデン', title: '紫電の雷魔導士', skillName: 'クロス・サンダーボルト' }`（`DEFAULT_PARTY` の `p4` と完全一致）。
  - `name` / `title` / `skillName` / `profile` / `ren` / `art` は旧 `f4`（ラクサス）のものをそのまま流用（`name: ラクサス`、`title: 雷の滅竜魔導士`、`skillName: 雷竜の咆哮`、`ren: ラクス / 雷の竜殺し魔導士 / 雷の咆哮`、5画像 `full: assets/8a4c1fb69c7be8c8.webp` / `awFull: assets/2e2e7680e887dba3.webp` / `icon: assets/a7ee7c4f9de32244.webp` / `awIcon: assets/91e9b88d05d2a141.webp` / `cutin: assets/5105f0b9df81d449.webp`）。
- `DOT_SKIN_ART.fairytail`: キー `f4` を `p4` へ移動（4枚そのまま流用: full `assets/44ae98aa2f0888bd.webp` / awFull `assets/e244ea8360dd0812.webp` / icon `assets/d2e3989ffff6b2dc.webp` / awIcon `assets/b09328de46022d1a.webp`）。
- `CHAR_PROFILE_SKINS.fairytail`: `f4` キーを `p4` へ移動（中身は同じ）。
- `TENSURA_SKIN.p4`（ミリム）は不変。両パック（フェアリーテイル・転スラ）解放時の `p4` ライデン詳細は `通常`／`フェアリーテイル`／`転スラ` の3ボタン。`フェアリーテイル`=ラクサス、`転スラ`=ミリム、`通常`=ライデンへ完全復元。
- `f4` タナカはフェアリーテイル解放時もスキン無し（`codexAvailableSkinPacks(f4)` に `fairytail` を含まず・ボタン非表示・設定拒否・`skinEntryOf === null`）。

### 3. バージョン同期
- `index.html`: 版表記4行（`_I18N_VERSION`・`GAME_VERSION`・`data/novel_jp.json?v=`・コメント）＋`BUILD_NO = 1052` を更新。
- `sw.js`: 先頭コメント・`CACHE`・`BUILD_NO` のみ更新（`gallery.html` 除外行ほか既存ガード維持）。

### 4. 触っていないもの
- `data/str_jp.json`・`data/novel_jp.json`・`gallery.html`・`commands.html`・`homepage.html`・アセットは main と完全一致。
- `TENSURA_SKIN`（`n24` ディアブロ・`p4` ミリム含む）は完全に不変。`KONOSUBA_SKIN` 既存8体・`FAIRYTAIL_SKIN` 他12体・`DOT_SKIN_ART` 他パック・`CHAR_PROFILE_SKINS` 他パックも不変。

## 検証（push 前）

- QuickJS 構文チェック: `index.html` インライン `<script>` 2本＋`sw.js` エラー0（環境に Node.js 不在のため **`node --check` は未実施・QuickJS で検証済み**）。
- QuickJS 実ロジックテスト（`verify_v1052.py`）:
  - `esperSkinOf('thunder') === null`（このすば解放中も全パック解放時も）・`esperInfoOf('thunder').name === 'ラムウ'`・`esperIconOf` は通常のまま。
  - `n24` に `konosuba` 選択 → バニル（5画像・名前・肩書き・技名・プロフィール・カットイン）・ドットは素の `DOT_ART.n24` へフォールバック・`tt_dexdot` ON/OFF とも空画像なし。`tensura` 選択 → ディアブロ。`''` → ヴェルへ完全復元。
  - 両パック解放時の `codexAvailableSkinPacks(n24)` = `['konosuba', 'tensura']`、UI に `通常`・`このすば`・`転スラ` の3ボタン（他のパック名は出ない）・ハイライトと onclick を確認。
  - `p4` に `fairytail` 選択 → ラクサス（5画像・ドット4枚・名前・肩書き・技名・プロフィール）、`tensura` → ミリム、`''` → ライデンへ完全復元。両パック解放時の `codexAvailableSkinPacks(p4)` = `['fairytail', 'tensura']`、UI に `通常`・`フェアリーテイル`・`転スラ` の3ボタン。
  - `f4`（タナカ）は全パック解放でも `codexAvailableSkinPacks(f4) === []`・UI 空・`codexSetCharSkin('f4','fairytail') === false`・表示は通常のまま。
  - `devNames=false`（release 名）でも バニル→仮面の公爵／仮面の悪魔／仮面の光線、ラクサス→ラクス／雷の竜殺し魔導士／雷の咆哮、通常復元も確認。
  - 定義データ差分: `KONOSUBA_SKIN` は n24 追加のみ、`FAIRYTAIL_SKIN` は f4→p4 のみ、`TENSURA_SKIN` は不変、`DOT_SKIN_ART`・`CHAR_PROFILE_SKINS` は fairytail f4→p4 移動と konosuba n24 追加のみ。
- `<div>` 開閉バランス 428/428（main と同数、開閉一致）。`closeSettings` の「閉じる」無傷。
- `sw.js` 差分は先頭コメント・`CACHE`・`BUILD_NO` の3行のみ、既存ガード（`gallery.html`・`/original_art/`・`commands.html`・`/data/`・`homepage.html`・`/assets/`）維持。
- Pages `built` 後、ライブの更新 URL（`index.html?v=1.052.845173`・`sw.js`・`docs/RELEASE_NOTE_1.052.845173.md`）と無傷 URL の HTTP 200・sha256 一致を確認し、実ブラウザで `n24` ヴェル（通常／このすば／転スラ）・`p4` ライデン（通常／フェアリーテイル／転スラ）の3ボタン表示と切り替えを確認。

## 変更ファイル

- `index.html`
- `sw.js`
- `docs/RELEASE_NOTES.md`
- `docs/RELEASE_NOTE_1.052.845173.md`（新規）
