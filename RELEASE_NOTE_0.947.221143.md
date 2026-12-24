# PINCER TACTICS v0.947.221143 リリースノート

## 不具合修正（Pickleが修正）
- **Chapter 8 Stage 5「抜剣の儀式」でカイト（`s1`）を聖剣前（`swordfront`）に置いても抜剣イベントが発火しない不具合を修正**
  - 原因：`swordCeremonyCheck()` が `state.activeId` でカイトを探していたが、コード全体で `state.activeId` への代入が存在せず常に `undefined` になっていたため、判定が毎回早期終了していた。
  - 修正：`state.allies.find(u => u.hp > 0 && charBaseId(u) === 's1')` に変更し、カイトが `swordfront` に到達した瞬間に名呼び連鎖会話〜抜剣〜和解会話〜クリアが確実に発火するようにした。

## 検証
- `state.activeId` の参照箇所が他にないことを全文スキャンで確認（0件）。
- `index.html`：`I18N_STR` / `I18N_EN` 構文・非文字列チェック実施（環境に Node.js がないため `node --check` は未実施）。
