# Release Note 0.914.221143（Pickleが修正）

## 0.914.221143（2026-12-23、ピクル）
- **なろう＆中高生向け小説リライト決定版（`index.html` 内 `NOVEL_SECTIONS` ＋ `docs/pincer_tactics_novel_season3/4.md` 完全同期）**
- **ゲーム見出し `【ステージN「…」】` 55箇所を全削除**（S1: 55 → 0件、全シーズンで 0件）。
- **S4（Ch25〜32）オウム返し率を 44.2% → 4.1% に激減**（Ch28 冒頭の `スズ`/`ゴウセル`、Ch31 `メリオダス` 残存名乗り＆`ディアンヌ` 動作修正を含む計202件を整理）。
- **S3（Ch17〜24）五感・臨場感密度を 5.7 → 12.1（約2.1倍）に強化**（匂い・鉄の音・旗の鳴り・汗・火花など147箇所補強）、S3 オウム返し率も **9.4% → 0.0%**。
- `GAME_VERSION = '0.914.221143'`・`BUILD_NO = 914` 統一。`I18N_STR` 8,080件 / `I18N_EN` 7,012件（JSONパース確認済み、Node.js未導入のため `node --check` は未実施）。

- コミット対象: `index.html`, `sw.js`, `docs/pincer_tactics_novel_season3.md`, `docs/pincer_tactics_novel_season4.md`, `docs/RELEASE_NOTES.md`, `RELEASE_NOTE_0.914.221143.md`
