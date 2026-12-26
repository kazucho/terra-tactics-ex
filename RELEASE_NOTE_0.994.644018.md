# Release Note: v0.994.644018

## `index.html` 内の埋め込み base64 画像104枚を `assets/` へ外部化（Pickleが修正）

- **外部ファイル化**：`index.html` にベタ書きされていた `data:image/webp;base64,...` **104箇所（ユニーク 104枚、計 5,027,994 bytes）** を `assets/<sha256[:16]>.webp`（`0.962` の特殊地形と同じ命名規則）へ切り出し、`index.html` 内は相対パス `'assets/<hash>.webp'` に置換。
- **サイズ削減**：`index.html` が **12,543,496 bytes (11.96 MB) → 5,839,900 bytes (5.57 MB)** に軽量化（残り `data:image/`：1件）。

## 検証

- `I18N_STR` JSON パース・`I18N_EN` 非文字列0件チェック済み。
- ※環境に Node.js がないため `node --check` は未実施。
