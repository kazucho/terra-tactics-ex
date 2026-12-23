# 0.893.221143（Pickleが修正）

- **対応日**: 2026-12-23
- **担当**: Pickle
- **ベース**: `80c53b5`（Muse `0.892`）

## 修正内容

1. **`PRESET_ART.en_ironwolf` を定義追加**
   - Ch8 W1・Ch11 W1〜6 で使用中の `en_ironwolf` が未定義だったため、既存の承認済み `en_mercenary` アセット（`assets/c34a4a96e1ac477f.webp` / `assets/f4920dbb060d1619.webp`）を割り当て。
2. **Ch15 Stage 5（`ch15w5e0`）の勝利後会話が消えるリスクを解消**
   - `ch15w5e0`（向こう側の門番）に `_nonKill: true` を付与（名なしの射手 `f36` を送り出す `s7660`〜`s7663` に対応）。
   - あわせて `storyAfterEventSupport()` の `E` ハンドラに `storyWaves()[state.waveIndex].enemies` フォールバックを追加し、勝利後に敵が配列から抜けても無音スキップされないよう保護。
3. **バージョン更新**
   - `GAME_VERSION`: `0.893.221143` / `BUILD_NO`: `893`（`index.html` / `sw.js` 一致）

## 検証

- Python で `I18N_STR`（7,268件、`s7*` = 568件）・`I18N_EN`（6,495件、非文字列 = 0件）検証済み。
- ※ Pickle 環境に Node.js がないため、`node --check` は未実施。
