## 0.939.221143（2026-12-24、Pickleが修正）
- 儀式ステージ（`_ceremony`：円卓着席・抜剣・扉の儀式）中は下部ステータス欄（`renderPartyBar`）を非表示にし、盤面を最大サイズで表示。
- `ceremonyShowCurrent()` の出現マス探索にフォールバック（盤面の下から空きマスを走査、`seat` / `sword` / `swordfront` 回避）を追加し、どの編成でも出現詰まりが起きないよう強化。
- `GAME_VERSION` / `BUILD_NO` を `0.939.221143` / `939` に更新。
