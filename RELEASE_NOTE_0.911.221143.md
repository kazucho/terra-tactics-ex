# Release Note 0.911.221143（Pickleが修正）

## 0.911.221143（2026-12-23、ピクル）
- バルガス（`p1`）の `s9xxx`/`s10xxx` 全35行を全面改稿：「私はバルガス、〜である」の片言おじさん口調を廃止し、`CHARACTERS.md` に沿った寡黙で凛とした女性重騎士の自然な口調へ統一（`NOVEL_SECTIONS`・`docs/` 同期）。
- S3・S4 の自己名乗り連呼（「俺はメリオダスだ」「俺はバンだ」「僕はレンだね」「私はマーリンよ」「僕はゴウセルである」「私はエスカノールである」等）を `I18N_STR` 32件＋`NOVEL_SECTIONS` 68件から一掃（全0件確認済み）。
- 小説リーダー `openNovelSection()` を拡張し、`STAGE_BG_ART` 内蔵スプラッシュ（data URI）を直接参照できるよう対応（容量増を約 +5.9KB 程度に抑制）。横長・縦長イントロ・立ち絵ともスマホで収まる `max-h-80 object-contain` へ改善。
- `NOVEL_ART` に既存アセット23件を追加し、S1 Ch3（黒曜の騎士 `en_twin_b`）と S2〜S4 全24章へ **計83枚の挿し絵・専用水彩スプラッシュ** を配置（小説全体で **29枚 → 112枚**）。
- `NOVEL_SECTIONS` と `docs/pincer_tactics_novel_season3.md` / `season4.md` の仕上げ改稿（Ch24 レン「だね」3連発修正、Ch32 終幕の話者迷子解消、最終段落引き締め）。
- `GAME_VERSION = '0.911.221143'`・`BUILD_NO = 911` 統一。`I18N_STR` 8,080件 / `I18N_EN` 7,012件（JSONパース確認済み、Node.js未導入のため `node --check` は未実施）。

- コミット対象: `index.html`, `sw.js`, `docs/pincer_tactics_novel_season3.md`, `docs/pincer_tactics_novel_season4.md`, `docs/RELEASE_NOTES.md`, `RELEASE_NOTE_0.911.221143.md`
