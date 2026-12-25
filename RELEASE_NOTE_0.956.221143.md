# Release Note: v0.956.221143

## バグ修正（Pickleが修正）

- **Chapter 9〜16 の `_nonKill` 敵が HP1 で停止したままクリア不能になる不具合を一括修正**：
  - `nonKillStopCheck()` に Chapter 9 以降（`chapterIndex >= 8`）の分岐が1件も存在せず、全25体の `_nonKill: true` 敵が倒れずクリア判定が発火しなかった問題を修正。
  - 対象：Ch9 W6（`ch9w6e0` 記録の守護者）、Ch10 W6（1体）、Ch11 W1〜W6（17体）、Ch12 W5（1体）、Ch13 W6（1体）、Ch14 W6（1体）、Ch15 W5/W6（2体）、Ch16 W5（1体）。
  - `chapterIndex >= 8` で `_nonKill` 敵が `_stopped`（HP1停止）または `hp <= 0` になった際、浮き文字表示とともに盤面から退場させてクリア判定へ通す汎用処理を追加。

## 検証

- 全 Chapter 1〜32 の `_nonKill` 出現箇所と `nonKillStopCheck()` の分岐を横断照合し、漏れゼロを確認。
- `I18N_STR` JSON パース・`I18N_EN` 非文字列0件チェック済み。
- ※環境に Node.js がないため `node --check` は未実施。
