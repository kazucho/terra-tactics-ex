## 0.930.221143（2026-12-24、Pickleが修正）
- ストーリーの敵側死霊化（`sweepChapterWraiths()`）で、復活した死霊の消滅ターン数 `_wraithTurnsLeft` を `1 → 2` に変更（HP/ATK半減は維持）。
- Chapter 5（`chapterIndex === 4`）の死霊化条件を、章全体から **死霊術師モルグ（`presetArt === 'en_necromancer'`）生存中のみ** に限定。モルグを倒せば以降の敵は死霊化しない。
- `GAME_VERSION` / `BUILD_NO` を `0.930.221143` / `930` に更新。
