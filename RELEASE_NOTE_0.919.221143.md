# Release Note 0.919.221143（Pickleが修正）

## 0.919.221143（2026-12-24、ピクル）
- **フロスト `iceChain`（氷結連鎖）大型敵エッジケース修正**：`getUnitAt(mx, src.y + dy) || getUnitAt(mx, src.y + (src.size || 1) - 1 + dy)` の `||` 短絡で、2×2 以上の敵の `dy = +1` 側が自身を返して真下の敵へ連鎖しなかった不具合を `const ny = dy === -1 ? src.y - 1 : src.y + (src.size || 1); const occ = getUnitAt(mx, ny);` へ修正。
- `GAME_VERSION = '0.919.221143'`・`BUILD_NO = 919` 統一。`I18N_STR` 8,082件 / `I18N_EN` 7,017件（JSONパース確認済み、Node.js未導入のため `node --check` は未実施）。

- コミット対象: `index.html`, `sw.js`, `docs/RELEASE_NOTES.md`, `RELEASE_NOTE_0.919.221143.md`
