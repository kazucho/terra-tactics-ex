# Release Note: v0.991.498279

## 自動保存スナップショットの軽量化と本体セーブ保護（Pickleが修正）

- **ストーリー／エンドレスの自動保存軽量化**：`buildStorySnapshot()` と `captureEndlessSnapshot()` で重い base64 画像データ（`customIconData`・`customFullArtData` 等）を保存対象から除外し、再開時は `state.partyConfig` から画像を復元するよう修正。
- **本体セーブ保護**：`savePartyToStorage()` が容量超過になった場合、先に中断セーブ（`STORY_SUSPEND_KEY` / `SUSPEND_KEY`）を削除して本体セーブ（`clearedChapters` 等）を再試行する安全弁を追加。

## 検証

- `I18N_STR` JSON パース・`I18N_EN` 非文字列0件チェック済み。
- ※環境に Node.js がないため `node --check` は未実施。
