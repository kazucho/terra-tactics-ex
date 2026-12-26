# Release Note: v0.996.868346

## `tkf()` 1文字化バグ修正・セーブ読込失敗時の上書き防止・クリア章復元UI撤去（Pickleが修正）

- **`tkf()` バグ修正**：`0.995` で `data/str_jp.json` を文字列辞書化した際、`tkf()` が `e[0]`（1文字目）を返していた不具合を修正。`LANG = 'jp'` 固定も徹底。
- **セーブ読込失敗時の上書き防止**：`localStorage` に既存セーブが存在する状態で `loadPartyFromStorage()` が例外に落ちた場合、`state._saveBlockedByLoadError = true` として以後の `savePartyToStorage()` による初期データ上書きを完全にブロック。`migrateInlineCustomArtsToIdb()` 等も個別に `try/catch` で隔離。
- **設定画面の「クリア章の復元」UI 撤去**：ユーザー要望により削除。

## 検証

- `data/str_jp.json` JSON パース・8,083キー確認済み。
- ※環境に Node.js がないため `node --check` は未実施。
