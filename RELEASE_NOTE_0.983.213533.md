# Release Note: v0.983.213533

## Ch11〜16 敵の攻撃射程を武器種ごとに分散（Pickleが修正）

- `getEnemyAttackCells()` に1〜2マス射程パターン `range2`（マンハッタン距離1〜2）を追加。
- Chapter 11〜16 で `pattern: 'adjacent'` が集中していた敵を武器種ごとに再割り振り：
  - `dagger`（斥候系）→ `range2`（18件）
  - `spear`（槍系）→ `row`（2件）
  - `staff`（術士系）→ `nova5`（2件）
  - `sword`（剣・重装系）→ `adjacent` のまま維持（12件）
- 既存AIの「攻撃範囲に入ったマスで止まる」挙動と相まって、盤面の団子化を緩和。

## 検証

- `I18N_STR` JSON パース・`I18N_EN` 非文字列0件チェック済み。
- ※環境に Node.js がないため `node --check` は未実施。
