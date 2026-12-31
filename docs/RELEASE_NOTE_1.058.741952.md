# 1.058.741952（2026-12-31、Pickleが修正）

- ベース: `main` の `37f3f7dfff4f4f6dce8348c396a25258ec0c3fc4`（`1.057.638421` 公開コミット）。先行コミットなし・競合なし。
- 版メタデータ: `GAME_VERSION = '1.058.741952'`、`BUILD_NO = 1058`、`_I18N_VERSION = '1.058.741952'`、`data/novel_jp.json?v=1.058.741952`、sw.js `CACHE = 'terra-tactics-ex-1.058.741952'`・`BUILD_NO = 1058`（差分は1〜3行目のみ）。
- セーブデータ形式の変更なし（`state.seenEnemies` へクリア済み章の敵を補完するだけ。`savePartyToStorage()` の読込失敗・i18n保護ガードは不変）。
- 検証: QuickJS により index.html インライン script 2本・sw.js・gallery.html インライン script の構文エラー0、`<div>` 開閉 426/426（ベースと完全一致）、`getEnemyCodex()`・`backfillSeenEnemiesForClearedChapters()` の実ロジック、1.057 の修正（進撃多層土壁・歯応え強化・2人ペア・立体機動装置・全4スプラッシュ）の無傷を確認。**Node.js 未導入のため `node --check` は未実施。**

## 変更点

### 1. 敵図鑑から味方キャラ系アートを除外
- `enemyCodexAllyExcludeSet()` を新設し、`getEnemyCodex()` の除外セットへ味方キャラ系6種を追加: `en_valhart_young`（若きヴァルハルト）・`en_valhart`（ヴァルハルト）・`en_galban`（竜騎士団長ガルバン）・`en_galban_aw`（楔に呑まれたガルバン）・`en_bargan`（バルガン）・`en_tombarcher`（Ch7-3 のミオ専用グラ）。
- `ENDLESS_BOSSES`／`EXTRA_ENDLESS_ENEMIES`／`ENDLESS_BOSS_GROUPS`／`ENDLESS_BOSS_VARIANTS`（異色個体）／`SHINGEKI_CODEX_MOB_IDS` 経由の登録にも同じ除外を通した（`en_bargan` と異色個体「蒼炎の魔将バルガン」も出ない）。
- `en_doran`（ドラン）・`en_doran_possessed`（ドラン（憑依））・`en_ironwolf_scout` / `en_ironwolf_heavy` / `en_ironwolf_archer` は敵専用のまま残す。
- 敵図鑑の掲載数: 104件 → **97件**（除外7件＝`en_valhart_young`・`en_valhart`・`en_galban`・`en_galban_aw`・`en_tombarcher`・`en_bargan`・`en_bargan|蒼炎の魔将バルガン`）。

### 2. Ch17以降の「墓所の弓手」をミオから分離
- Ch17 の `waves` にある「墓所の弓手」5体の `presetArt: "en_tombarcher"` をすべて `en_tombguardian`（既存の竜墓の民の弓手グラ・`assets/65667a2536d06921.webp`）へ差し替え。`CHAPTERS` 内で `en_tombarcher` を使うのは Ch7-3 の「ミオ」1体だけになった。
- `ENEMY_PROFILES.en_tombarcher`（ミオの説明）はミオ専用のまま。`en_tombguardian` の図鑑エントリは従来どおり「竜墓の守護者」1件にまとまる（ waves に CH17-1〜2 が加わる）。

### 3. クリア済み章の敵を自動で発見済み化（`state.seenEnemies` 補完）
- `backfillSeenEnemiesForClearedChapters()` を新設。クリア済み章（`chapterCleared(ci + 1)`）の `CHAPTERS[ci].waves[].enemies[]` に出る敵の `enemyCodexKeyOf(e)` を、味方系除外（`enemyCodexAllyExcludeSet()`）を除いて `state.seenEnemies` へ追加する。追加があったときだけ `savePartyToStorage()` を呼ぶ（`_saveBlockedByLoadError`＝読込失敗・i18n辞書読込失敗の保護中は既存ガードで書かれない）。
- 呼び出し箇所は `loadPartyFromStorage()` の正常読込の最後（`hydrateCustomArtsFromIdb()` の直後）と `renderEnemyCollection()` の先頭（図鑑の描画前）。
- `ENEMY_NAME_GATE`／`ENEMY_PROFILE_GATE`（`en_namelessking` の名前・プロフィール開示ゲート）は無変更。
- 例: Ch11 までクリア済み（`clearedChapters[11] = true`）で `seenEnemies` が空のセーブを読み込むと、Ch1〜11 の全敵（`en_doran` を含む）が自動で図鑑に並ぶ。

### 4. 原画展（gallery.html）に敵キャラ78点を追加
- 既存の203点（通常114・進化13・水着10・スキン61・敵5）と `original_art/manifest.json` は一切変更せず維持。
- 敵図鑑（`getEnemyCodex()`・味方系除外済み）の立ち絵（`PRESET_ART[key].full`＝`assets/<built-in function hash>.webp`）を「敵キャラ」カテゴリとして78点追加（ストーリー・ストーリーボス・エンドレス・エンドレスボス・EXTRA）。進撃の巨人5体は既存の「敵」枠（original_art）にそのまま置き、二重登録しない。同じ立ち絵の異色個体（`en_bahamut|…` など）と立ち絵ファイル共有の `en_dragonsoul`（＝`en_remnant`）は重複させず1枚にまとめた。`X_MOBS` の他EXTRA敵「ノイズ」（`en_noise`）も追加。
- カテゴリフィルタを `すべて／通常／進化／水着／スキン／進撃の敵／敵キャラ` に拡張（チップに点数表示）。件数表記は「全281点」へ更新。
- グリッドの画像参照を `x.src || ('original_art/' + x.file)` に拡張し、検索は `src` も対象に含めた。スマホ幅（390px）は既存の2列グリッド＋折り返しチップのまま崩れない。
- `sw.js` の `gallery.html` キャッシュ除外ガード（`gallery: never SW-cached`）と `/original_art/`・`/assets/` の扱いは無変更。

## ファイル
- `index.html`（版メタデータ＋上記1〜3）
- `sw.js`（1〜3行目）
- `gallery.html`（敵キャラ78点＋フィルタ）
- `docs/RELEASE_NOTES.md`・`docs/RELEASE_NOTE_1.058.741952.md`
