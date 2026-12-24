# PINCER TACTICS v0.946.221143 リリースノート

## 不具合修正（Pickleが修正）
- **Chapter 8 Stage 5「抜剣の儀式」で全9席が着席したあとにカイト（`s1`）が出現せず進行不能になる問題を修正**
  - 原因：`ceremonySpawn()` で全員を `_ceremonyHidden = true` にしたまま、`ceremonyQueue()` に `s1` の席が含まれないため、全席着席で `_swordStage = 1` に切り替わった際にカイト（`s1`）の非表示解除・生成（`ceremonyShowCurrent()`）が呼ばれていなかった。
  - 修正：`swordCeremonyOnMoveEnd()` で `_swordStage = 1` になった直後に `state._ceremonyCurrent = 's1'` とし、`ceremonyShowCurrent()` を呼び出してカイトを表示（編成に不在なら儀式ユニットとして生成）・操作可能に復帰させ、誘導台詞・下部主役カード・上部ガイド表示もカイトに切り替えるよう修正。
  - あわせて `index.html` の `BUILD_NO` も `sw.js` と同じ `946` に統一。

## 検証
- `index.html`：`I18N_STR` / `I18N_EN` 構文・非文字列チェック実施（環境に Node.js がないため `node --check` は未実施）。
