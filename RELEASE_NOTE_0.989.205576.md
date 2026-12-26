# Release Note: v0.989.205576

## ストーリー中断再開でお助けキャラが消える不具合を修正（Pickleが修正）

- **原因**：`0.975` でゲスト配置後の `_storyStartSnapshot` 再取得を `ENEMY FIRST` 分岐のみに追加しており、`PLAYER FIRST` 分岐と `storyGuestSupport()` 直後が抜けていたため、先攻時や開始会話中に中断するとお助けキャラが欠落した状態で再開されていた。
- **修正**：`storyGuestSupport()` 直後および `PLAYER FIRST` 分岐でも `_storyStartSnapshot` を再取得するよう修正。

## 検証

- `I18N_STR` JSON パース・`I18N_EN` 非文字列0件チェック済み。
- ※環境に Node.js がないため `node --check` は未実施。
