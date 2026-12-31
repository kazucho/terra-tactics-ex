# 1.061.184956（2026-12-31、Pickleが修正）

- ベース: `main` の `ca85b5833578b3c2c4546c0d671a5eee24fb876c`（`1.060.184025` 公開コミット）。先行コミットなし・競合なし。
- 版メタデータ: `GAME_VERSION = '1.061.184956'`、`BUILD_NO = 1061`、`_I18N_VERSION = '1.061.184956'`、`data/novel_jp.json?v=1.061.184956`、sw.js `CACHE = 'terra-tactics-ex-1.061.184956'`・`BUILD_NO = 1061`（差分は1〜3行目のみ）。
- セーブデータ形式・ゲームロジック・能力値・台詞・i18n 辞書の変更なし。

## 変更点

### Ch17「墓所の弓手」5体の見た目を `en_tombguardian` → `en_darkelf` に差し替え
- `ch17w1e3`（Ch17-1）`presetArt: "en_tombguardian"` → `"en_darkelf"`
- `ch17w2e2`（Ch17-2）`presetArt: "en_tombguardian"` → `"en_darkelf"`
- `ch17w2e3`（Ch17-2）`presetArt: "en_tombguardian"` → `"en_darkelf"`
- `ch17w3e4`（Ch17-3）`presetArt: "en_tombguardian"` → `"en_darkelf"`
- `ch17w4e4`（Ch17-4）`presetArt: "en_tombguardian"` → `"en_darkelf"`
- `en_darkelf` は既存の `PRESET_ART`（full `assets/57791e288e155168.webp`・icon `assets/ed29c1b290b25791.webp`）／`ENEMY_PROFILES` に存在するため新規アセット追加なし。
- **未変更**: Ch7-3 ミオ（`en_tombarcher`）、Ch17「墓所の守護者（槌）」ほか `en_tombguardian` を使う他の敵（Ch7-3 竜墓の民の弓手・Ch17 守護者・Ch27 竜墓の守り手・`ch3GuardianWallCheck` など）、および5体の名前・能力値・セリフ。

### 検証
- QuickJS により `index.html` インライン script 2本・`sw.js` の構文エラー0。
- `<div>` 開閉 426/426（ベース完全一致）。
- Ch17 の「墓所の弓手」5体すべてが `presetArt === 'en_darkelf'`、Ch7-3 ミオのみ `en_tombarcher` であることを確認。
- 敵図鑑97件・味方除外（`en_valhart_young` ほか6種）・`en_darkelf` 存在・backfill 無傷を確認。
- **Node.js 未導入のため `node --check` は未実施。**
