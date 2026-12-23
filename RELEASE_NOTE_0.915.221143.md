# Release Note 0.915.221143（Pickleが修正）

## 0.915.221143（2026-12-23、ピクル）
- **小説リーダーを通常名モード（`!state.devNames`）の自動置換に対応**：`novelText(raw)` を追加し、`renderNovelList()` と `openNovelSection()`（タイトル・本文・画像キャプション）で `DEV_PAIRS`（全78ペア、長さ降順）を通して原作名→通常名へ自動切替。
- 2文字以下（`ヴェイン ↔ バン`）は前後がカタカナでないときだけ置換する境界判定を入れ、「バンド」「カバン」等の誤爆を防止。
- `GAME_VERSION = '0.915.221143'`・`BUILD_NO = 915` 統一。`I18N_STR` 8,080件 / `I18N_EN` 7,012件（JSONパース確認済み、Node.js未導入のため `node --check` は未実施）。

- コミット対象: `index.html`, `sw.js`, `docs/RELEASE_NOTES.md`, `RELEASE_NOTE_0.915.221143.md`
