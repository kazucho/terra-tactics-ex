# Release Note: v0.959.221143

## バグ修正（Pickleが修正）

- **図鑑の「試練」ボタンが `f33`〜`f36` 等で表示されない不具合を修正**：
  - `L21518` の表示条件を `DISCIPLINE_STORY[c.id]` → **`(DISCIPLINE_STORY[c.id] || DISCIPLINE_DIALOGUE[c.id])`** に変更。
  - 覚醒絵・覚醒技・修練台詞が実装済みなのに `DISCIPLINE_STORY` 未登録だった **セドリック（`f33`）・テッサ（`f34`）・ヒルダ（`f35`）・名なしの射手（`f36`）** をはじめ、`DISCIPLINE_DIALOGUE` 登録済みキャラ全員の図鑑詳細から直接修練（試練）に入れるように修正。

## 検証

- `I18N_STR` JSON パース・`I18N_EN` 非文字列0件チェック済み。
- ※環境に Node.js がないため `node --check` は未実施。
