## 0.935.221143（2026-12-24、Pickleが修正）
- 味方1体越しの単独攻撃「ターミナルアタック（TA）」を共通特性 `allyTrick: true` として追加（`allyTrickTargetOf()` 新設、`wallSoloAttacks()` 統合）。
- 住み分け整理：
  - **SA（壁・岩越し）**：弓・槍
  - **TA（味方1体越し）**：斥候（`scout` / `windscout`：スズ・リィン）、忍者（`ninja`：シノブ）
  - **SATA（SA＋TA 両方）**：シーフ（`thief`：オヤビン・レイア）、楔の守り手（`wedgescout`：レイヴン）
- 特性欄と各ジョブ説明文を合わせて更新。
- `GAME_VERSION` / `BUILD_NO` を `0.935.221143` / `935` に更新。
