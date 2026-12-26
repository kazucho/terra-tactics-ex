# Release Note: v0.998.689911

## 設定画面の `ALL` コマンド拡張（`+N` / `-N` / `dis`）（Pickleが修正）

- 既存の `ALL`（全キャラ取得）に、任意のオプション（大文字小文字不問・順不同）を追加。
  - `ALL +5` / `ALL -5`：全キャラの現在レベルを ±5（**1〜75** にクランプ）。
  - `ALL dis`：全キャラを修練（限界突破）クリア済に設定（`state.disciplineCleared`）。
  - `ALL +15 dis`（または `ALL dis +15`）：全キャラ取得＋Lv +15＋修練（限界突破）クリア済。
- 進化フラグ（`state.evolved`）も `evolutionUnlockedOf()` と自動同期し、`savePartyToStorage()` → `renderAll()` で即反映。

## 検証

- 全 body `<div>` 開閉バランス：`394` / `394`（差分0）。
- 変更関数の括弧バランス一致。
- ※環境に Node.js がないため `node --check` は未実施。
