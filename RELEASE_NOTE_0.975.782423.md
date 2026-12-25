# Release Note: v0.975.782423

## ストーリー中断再開のヘッダー・背景・放浪者復元バグ修正（Pickleが修正）

- **再開時にヘッダーが `CHAPTER 1 STAGE 1 / 7`・背景が森のままになっていた不具合を修正**：
  - `resumeStory()` で存在しない `updateHeaderTitle()` を呼んでいた箇所を正しくは `updateHeaderUI()` に修正。
  - あわせて `updateBoardAmbience()`・`buildTraitIndex()`・`calculateEnemyDangerZones()`・BGM 再開・`state.battleStarted = true` を復元。
- **放浪者ゲストが再開時に欠落していた不具合を修正**：
  - `state._battleStartDone = true`（ゲスト／放浪者の初期配置完了後）に `_storyStartSnapshot` を再取得するよう修正。

## 検証

- `I18N_STR` JSON パース・`I18N_EN` 非文字列0件チェック済み。
- ※環境に Node.js がないため `node --check` は未実施。
