# Release Note: v0.978.941229

## 敵図鑑の出現STAGE表記削除・味方キャラ除外（Pickleが修正）

- **出現STAGE表記を完全に削除**（グリッド・詳細ともに `STAGE CH...` の羅列を除去。エンドレス限定の敵のみ「エンドレス」表記を維持）。
- **味方ユニットとして取得可能なキャラを敵図鑑から除外**：`getEnemyCodex()` で `dellons`・`eileene`・`jave`・`kris`・`rachel`・`rudy`・`spike`・`singreed`・`sinpride`・`sinwrath` および `getSummonPool()` 由来の `presetArt` / `id` を除外（`ninja`・`samurai` 等の敵モブは維持）。

## 検証

- `I18N_STR` JSON パース・`I18N_EN` 非文字列0件チェック済み。
- ※環境に Node.js がないため `node --check` は未実施。
