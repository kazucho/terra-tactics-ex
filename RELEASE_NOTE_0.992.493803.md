# Release Note: v0.992.493803

## スナップショット保存データの完全軽量化と、設定画面への「クリア章の復元」追加（Pickleが修正）

- **正しい保存データへ修正（`slimSnapshot()`）**：ストーリー・エンドレスすべての中断／自動保存経路で、`data:` URL や `customIconData` / `customFullArtData` / `iconData` / `fullArtData` / `customArt` / `customBg` を全階層から完全除外し、戦闘ステートのみを軽量保存するよう修正。
- **設定画面に「クリア章の復元（開放やり直し）」を追加**：Ch1〜Ch32 クリア済みを選んで 1タップで `state.clearedChapters` を復元・保存できるように対応。

## 検証

- `I18N_STR` JSON パース・`I18N_EN` 非文字列0件チェック済み。
- ※環境に Node.js がないため `node --check` は未実施。
