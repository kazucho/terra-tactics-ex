# Release Note — `0.896.221143`

- **更新日**: 2026-12-23
- **担当**: Pickleが修正（`0.895.221143` ベース）
- **対象**: `index.html`, `sw.js`, `docs/pincer_tactics_novel_season2.md`, `docs/NOVEL_ILLUSTRATION_PLAN.md`

## 修正内容（Pickleが修正）

### 1. `PRESET_ART.en_dragonsoul` 未定義の解消（重大）
- Ch9（`ch9w1e0` / `ch9w4e0`）・Ch12（`ch12w1e0`〜`ch12w4e0`）・Ch8 S6 増援（`thresholdReinforceCheck`）で使用されている `presetArt: 'en_dragonsoul'` が `PRESET_ART` に未定義でした。
- 既存の承認済み `en_remnant` アセット（`assets/c8b382fcd230c750.webp` / `assets/cbd739e4391068ea.webp`）を割り当てて解消しました（新規画像追加なし）。

### 2. バージョン・ビルド番号の統一
- `index.html` と `sw.js` の両方を `GAME_VERSION = '0.896.221143'` / `BUILD_NO = 896` に更新しました。

### 3. ドキュメント更新（同時反映）
- `docs/pincer_tactics_novel_season2.md`：セリフ直後のオウム返し行を **143行** 整理し、Ch16 ラスト「名前を呼ぶ」を情景・間・余韻を厚くした決定版へブラッシュアップしました（69,718 → 67,226 文字）。
- `docs/NOVEL_ILLUSTRATION_PLAN.md`：S1 の黒曜の騎士欠落指摘と、S2 全8章（Ch9〜16）の挿し絵候補 **28枚** リストを追加しました。

## 検証結果
- Python にて `I18N_STR`（7,268件、`s7*` = 568件）・`I18N_EN`（6,522件、非文字列値 0件）の JSON パース通過を確認。
- 割り当てたアセット2件がリポジトリ内に実在することを確認。
- 環境に Node.js がないため `node --check` は未実施です。GitHub Pages 反映後の実機確認をお願いします。
