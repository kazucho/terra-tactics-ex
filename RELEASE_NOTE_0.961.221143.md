# Release Note: v0.961.221143

## UI 調整（Pickleが修正）

- **会話バナーのアイコン位置を左上固定に変更**：
  - `buildGuestBannerEl()` の `align-items:center` → **`align-items:flex-start`** に変更。
  - セリフの文字数や行数（1行〜複数行）が変わっても、キャラアイコンの位置が上下に動かず左上へ固定されるように整理。

## 検証

- `I18N_STR` JSON パース・`I18N_EN` 非文字列0件チェック済み。
- ※環境に Node.js がないため `node --check` は未実施。
