# Release Note: v0.981.629044

## ストーリー中断再開時のBGMキー修正（Pickleが修正）

- `resumeStory()` で BGM キーが `'battle'` 固定になっていたため、`stage1`〜`stage5` や `boss` に設定したカスタムBGMが鳴らずデフォルト曲が流れていた不具合を修正。
- 通常戦闘開始時と同じ判定（`waveData.bgm || (最終ステージ ? 'boss' : 'stage' + Math.min(waveIndex + 1, 5))`）に揃え、`initAudio()` も呼ぶよう修正。

## 検証

- `I18N_STR` JSON パース・`I18N_EN` 非文字列0件チェック済み。
- ※環境に Node.js がないため `node --check` は未実施。
