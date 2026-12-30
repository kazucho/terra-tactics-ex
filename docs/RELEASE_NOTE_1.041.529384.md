# 1.041.529384（2026-12-30、Pickleが修正）

- ※この版は **公開済み** です（木村さんの承認を得て公開。2026-12-30 23:12〜23:13 の依頼「隠し属性として、詳細に書かなくていいけど…原作リスペクトだよね」→仕様確認「はい！」）。
- ベース: `main` の公開済み `1.040.618429`（コミット `047e9152abd01fbbb184f097aa69b958caac2d71`）の上に積んだ版。先行コミットなし。
- 版メタデータ: `GAME_VERSION = '1.041.529384'`、`BUILD_NO = 1041`、`_I18N_VERSION = '1.041.529384'`、`data/novel_jp.json?v=1.041.529384`、sw.js `CACHE = 'terra-tactics-ex-1.041.529384'`・`BUILD_NO = 1041`。

## 変更点（隠し相互作用を1件追加）

- 隠し原作リスペクト仕様として、特定の味方と特定の敵の隣接4マス（上下左右）配置で、既存の味方魅了状態（`charmedStopT = 1`・ドラッグ不可）になる隠し相互作用を1件追加した。
  - **完全隠し仕様**: 詳細画面・キャラ図鑑・スキル説明・i18n（`data/str_jp.json`）には一切書いていない。ネタバレ防止のため、本ノートおよび `docs/RELEASE_NOTES.md` でも対象名・発動条件の詳細は記載しない。
  - 実装は `finishPlayerMove`（ドラッグ配置確定直後）からの最小フック1箇所と、ヘルパー関数 `checkFrierenMimicTrap(ally)` の追加のみ。既存の魅了システム（震え演出・ドラッグ不可メッセージ・ターン経過／浄化での解除）をそのまま使う。
  - 発動時は対象味方の頭上に控えめなフローティングテキストを1回だけ出す（同じターンに多重発火しない）。乱数は消費しない。
  - 既存の `charmedStopT` ライフサイクル確認: 配置確定時に `charmedStopT = 1` を立て、次回の自軍ターン開始（`setPlayerReady` → `consumeAllyActionLimits`）で 1→0 に消費され `_vsStopped = 'charm'` が付いてそのターンはドラッグ不可。その次の自軍ターン開始で印がリセットされ自然解除される（1ターン分の行動不能として正しく効く。配置直後に減衰して消えることはない）。
  - 他のキャラ・他の敵・セーブ構造には影響しない（新規フィールド・セーブ項目なし）。
- コードコメントに「1.041 (Pickleが修正)」を明記。
- `sw.js` は `CACHE`・`BUILD_NO` の2行のみ更新（`/original_art/`・`commands.html`・`homepage.html` 除外、`/data/` ガードはすべて維持）。

## 検証（push 前）

- QuickJS 構文チェック: `index.html` インライン `<script>` 2本＋`sw.js` エラー0（環境に Node.js 不在のため `node --check` は未実施・QuickJS で検証済み）。
- QuickJS 実ロジックテスト（実関数 `checkFrierenMimicTrap`・`consumeAllyActionLimits`・`vsDragBlocked` を抽出して実行）:
  - ① 対象味方を対象敵の上下左右（距離1・4方向すべて）に配置 → `charmedStopT = 1` が立ち、頭上フローティングテキストが1回だけ出る。次の自軍ターン開始の消費で `_vsStopped = 'charm'`・ドラッグ不可（1ターン分の行動不能）。
  - ② 斜め（距離2）では不発。対象外の味方では発動しない。
  - ③ 対象敵が撃破済み（`hp <= 0`）では不発。
  - ④ 次の自軍ターン開始で消費→そのまた次の自軍ターン開始で自然解除（ドラッグ可能に戻る）。
  - ⑤ 既に魅了中（`charmedStopT > 0`／`_vsStopped = 'charm'`）のときは多重発火しない。
  - ⑥ サイズ2以上の対象敵でも実占有セル基準で隣接判定できる。
- `<div>` 開閉バランス 423/423（`main` と不変）。`closeSettings`（閉じるボタン）無傷。
- 差分: `index.html` は `main` と版表記（コメント・`_I18N_VERSION`・`GAME_VERSION`・`BUILD_NO`・`novel_jp.json` URL）＋ `checkFrierenMimicTrap` 追加＋ `finishPlayerMove` のフック1箇所のみ。`sw.js` は1・2行目のみ。

## 変更ファイル（4ファイル）

- `index.html`
- `sw.js`
- `docs/RELEASE_NOTES.md`
- `docs/RELEASE_NOTE_1.041.529384.md`（新規）
