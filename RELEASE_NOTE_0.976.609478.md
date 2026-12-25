# Release Note: v0.976.609478

## ストーリー中断再開時の盤面背景・周囲背景色の復元修正（Pickleが修正）

- `resumeStory()` で存在しない `waveBgFor` / `applyBoardBg` を呼んでいたため、再開時に盤面の床テクスチャと背景色がステージ1（森）のままだった不具合を修正。
- `buildStorySnapshot()` に `floorTheme: state.floorTheme || null` を保存し、`resumeStory()` で正規の **`applyFloorTheme(snap.floorTheme || pickFloorTheme(state.waveIndex))`** を呼ぶように変更（既存セーブデータでもフォールバックで正しい章の背景が復元される）。

## 検証

- `I18N_STR` JSON パース・`I18N_EN` 非文字列0件チェック済み。
- ※環境に Node.js がないため `node --check` は未実施。
