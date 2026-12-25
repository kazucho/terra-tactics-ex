# Release Note: v0.958.221143

## UI 調整（Pickleが修正）

- **図鑑「名乗り」ラベルに区切りを追加**：
  - `s5361`：`['名乗り', 'Round Table name']` → **`['名乗り：', 'Round Table name: ']`** に変更（例：`名乗り：湖の騎士・ランスロット`）。

## 検証

- `I18N_STR` JSON パース・`I18N_EN` 非文字列0件チェック済み。
- ※環境に Node.js がないため `node --check` は未実施。
