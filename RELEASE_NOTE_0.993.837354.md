# Release Note: v0.993.837354

## カスタムキャラ画像を localStorage から完全分離し IndexedDB へ正規化（Pickleが修正）

- **IndexedDB ストア新設（`pincer-tactics-custom-art`）**：`customIconData` / `customFullArtData` / `customCutinData` を既存 `customBgm` と同じく `IndexedDB` に保存する正規構造へ変更。
- **`localStorage` からの完全撤去（`slimRosterForStorage()`）**：`savePartyToStorage()` の `roster` から base64 画像・`data:` URL を常に除外し、セーブ本体は常に数KB〜数十KB に保つよう修正。
- **既存セーブの自動移行**：旧 `localStorage` に残っているカスタム画像があれば初回読込時に `IndexedDB` へ自動移行し、`localStorage` 側を自動クリーンアップ。

## 検証

- `I18N_STR` JSON パース・`I18N_EN` 非文字列0件チェック済み。
- ※環境に Node.js がないため `node --check` は未実施。
