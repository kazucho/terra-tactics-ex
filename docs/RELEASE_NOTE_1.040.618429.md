# 1.040.618429（2026-12-30、Pickleが修正）

- ※この版は **公開済み** です（木村さんの承認を得て公開。2026-12-30 23:09「`1.040` でこの3つもまとめて除外しておきましょうか？」→「はい」）。
- ベース: `main` の公開済み `1.039.583924`（コミット `ec86d41a11378043f10e3629ef1ed473ec048a44`）の上に積んだ版。先行コミットなし。
- 版メタデータ: `GAME_VERSION = '1.040.618429'`、`BUILD_NO = 1040`、`_I18N_VERSION = '1.040.618429'`、`data/novel_jp.json?v=1.040.618429`、sw.js `CACHE = 'terra-tactics-ex-1.040.618429'`・`BUILD_NO = 1040`。

## 変更点（敵図鑑から味方キャラ3体を除外）

- `getEnemyCodex()` の除外セット `_allyArtExclude` に、味方キャラ3体の presetArt を追加した。
  - `'gambler'` … p16 リオ（Ch22 W4/W5 に敵として出演）
  - `'sinlust'` … x5 ゴーシュ／ゴウセル（記憶）（Ch28 W5）
  - `'singlut'` … x6 エルマ／マーリン（記憶）（Ch29 W5）
- 背景: `_allyArtExclude` は `getSummonPool()` のキャラを足して味方を除外していたが、`p16`（リオ）は `getSummonPool()` 側で直接除外、`x5`・`x6` は `LEGEND_IDS` のため `getSummonPool()` から外れており、この3体だけが敵図鑑に表示され得た。木村さんの実機（Ch22 到達済み）ではリオだけが見えていた。
- コードコメントに「1.040 (Pickleが修正)」を明記。
- `sw.js` は `CACHE`・`BUILD_NO` の2行のみ更新（`/original_art/`・`commands.html`・`homepage.html` 除外、`/data/` ガードはすべて維持）。

## 検証（push 前）

- QuickJS 構文チェック: `index.html` インライン `<script>` 2本＋`sw.js` エラー0（環境に Node.js 不在のため `node --check` は未実施・QuickJS で検証済み）。
- QuickJS 実関数テスト `getEnemyCodex()`（実データ：`DEFAULT_PARTY`・`WAVES`・`CHAPTERS`・`ENDLESS_*`・`getSummonPool()`）:
  - `gambler` / `sinlust` / `singlut` いずれも **0件**。
  - 修正前 `main` は 102件（3件含む）→ 修正後 99件（3件減）。
- `DEFAULT_PARTY`（127人・presetArt 126種）の全 presetArt のうち敵図鑑に残るもの **0件**。敵図鑑キーが `DEFAULT_PARTY` の id と同名のものも 0件。
- `<div>` 開閉バランス 423/423（`main` と不変）。`closeSettings`（閉じるボタン）無傷。
- `ENDLESS_BOSSES`（9体）・`EXTRA_ENDLESS_ENEMIES`（16体）・`ENDLESS_BOSS_GROUPS`（5体）・`ENDLESS_BOSS_VARIANTS`（12キー）に味方 presetArt の混入なし。
  - ただし `ENDLESS_BOSSES`・`EXTRA_ENDLESS_ENEMIES`・`ENDLESS_BOSS_GROUPS`・`ENDLESS_BOSS_VARIANTS` の取り込みループには `_allyArtExclude` 判定が無い（現時点で該当データがないため漏れなし。範囲拡大はせず報告のみ）。

## 変更ファイル（4ファイル）

- `index.html`（版表記5箇所＋`_allyArtExclude` に3キー追加＋コメント1行）
- `sw.js`（`CACHE`・`BUILD_NO` の2行）
- `docs/RELEASE_NOTES.md`（1.040 節＋先頭要約1行）
- `docs/RELEASE_NOTE_1.040.618429.md`（新規・本ファイル）
