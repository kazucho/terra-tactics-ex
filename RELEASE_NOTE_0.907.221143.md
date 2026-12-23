# Release Note 0.907.221143（Pickleが修正）

## 0.907.221143（2026-12-23、ピクル）
- Ch20 W1〜W5 の `s3Gimmick.captain` を `false` に修正（`_captain` 敵が存在しないため、W6 の `ch20w6boss` のみ `true` を維持）。
- `s3GimmickTurnStartCheck()` で盤面に `_captain` がいる時だけ「大将を倒せば分隊が動揺する！」を出すよう改善し、`s3FlagCheck()` に下端2行が満席の際の全盤面フォールバック（配置確定後に `_s3FlagTaken = true`）を追加。
- `I18N_STR` の `s9xxx`（11件）・`s10xxx`（10件）とゲーム内小説 `NOVEL_SECTIONS`（Ch6「勝利条件」・Ch21「お助け」含む計23箇所）のメタ語・ゲーム用語（「勝ち筋」「勝利条件」「お助け」「非殺傷」）を自然なセリフ・地の文へ同期修正（テッサ `s9158` の加入済み整合・レン `s9379` 語尾含む）。
- `docs/pincer_tactics_novel_season2.md` の Ch14（L1735）・Ch15（L2019）の見出し改行抜けを修正（全8章の `##` 見出し復元）。
- `GAME_VERSION = '0.907.221143'`・`BUILD_NO = 907` 統一。`I18N_STR` 8,080件 / `I18N_EN` 7,012件（JSONパース確認済み、Node.js未導入のため `node --check` は未実施）。

- コミット対象: `index.html`, `sw.js`, `docs/pincer_tactics_novel_season2.md`, `docs/RELEASE_NOTES.md`, `RELEASE_NOTE_0.907.221143.md`
