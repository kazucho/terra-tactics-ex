# Release Note: v0.962.387290

## ビジュアル強化（Pickleが修正）

- **シーズン2・3 特殊地形5種（計7枚）の専用アセットを実装**：
  - **`namelamp`（名の灯）**：HPに応じて **青（HP 3）→ 黄（HP 2）→ 赤（HP 1）→ 消灯（`namelampoff`）** に切り替わる専用透過 WebP 4枚を実装（スマホ盤面でも残り耐久が一目で分かる視認性）。
  - **`crestmark`（紋章マス）**：黄金八芒星×ルーン刻印の専用透過 WebP。
  - **`guardianmark`（守護紋）**：双頭鷲×サファイア盾×ルーン刻印の専用透過 WebP。
  - **`s3flag`（義勇の旗）**：房飾り付き紅琥珀旗の専用透過 WebP。
- 既存の `wedge`（楔）・`seat`（円卓）と同じ重厚ハイファンタジー調で統一し、`TERRAIN_ART` および `renderTerrain()` に接続。

## 検証

- `I18N_STR` JSON パース・`I18N_EN` 非文字列0件チェック済み。
- ※環境に Node.js がないため `node --check` は未実施。
