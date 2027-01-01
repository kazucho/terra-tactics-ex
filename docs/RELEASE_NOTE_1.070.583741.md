# 1.070.583741（2027-01-01、Pickleが修正）

- ベース: `main` の `0a346bd68a760d0c712a1b1cb9426c92cbafa18d`（`1.069.371205`）。先行コミットなし。
- 版メタデータ: `GAME_VERSION = '1.070.583741'`、`BUILD_NO = 1070`、`_I18N_VERSION = '1.070.583741'`、`data/novel_jp.json?v=1.070.583741`、sw.js `CACHE = 'terra-tactics-ex-1.070.583741'`・`BUILD_NO = 1070`（差分は1〜3行目のみ）。
- 検証環境: Node.js 未導入のため **`node --check` は未実施**。Python `quickjs` による構文チェック＋実関数テストで検証。
- 変更ファイル: `index.html`・`sw.js`・`docs/RELEASE_NOTES.md`・`docs/RELEASE_NOTE_1.070.583741.md`。`data/str_jp.json`・`data/novel_jp.json`・`gallery.html`・`manifest.json`・`original_art/` は不変。

## 1. 鹿目まどかスキンを p5 セシル → f32 ミオへ完全移設

まどマギコラボの鹿目まどかスキンを、`p5` セシル（杖・回復）から **`f32` ミオ（弓・3列射撃）** へ移設した。絵・名前・称号・技名・プロフィール・`ren`（マドミ）はそのまま、素体だけを f32 へ差し替えた。

| 対象 | 修正前 | 修正後 |
|---|---|---|
| `MADOMAGI_SKIN` キー | `p5`（orig: セシル／慈愛の聖女／セレスティアル・ヒール） | **`f32`**（orig: ミオ／竜墓の射手／潮凪＝`DEFAULT_PARTY` の f32 値と厳密一致） |
| `MADOMAGI_SKIN.f32` の名前・称号・技名 | — | 鹿目まどか／希望の魔法少女／光の矢（不変） |
| `MADOMAGI_SKIN.f32.ren` | — | マドミ（不変） |
| `art`（full/awFull/icon/awIcon/cutin） | `assets/5465233d6c752756.webp`・`1b5f4a53a293b16e`・`ec1474cc710baed1`・`4ab9197855f70605`・`890b3df3ce63cb9d` | 同一アセットを `f32` へ（不変） |
| `DOT_SKIN_ART.madomagi` | `p5`（4枚: awFull `e45d04a4d66e5c36`／awIcon `ef34a2cbce4af312`／full `829e89811567e7c7`／icon `9c12c0a64227c8e9`） | **`f32`** へ移動（アセット同一） |
| `CHAR_PROFILE_SKINS.madomagi` | `"p5"`（female/child・gentle/hopeful/kind・watashi/desu） | **`"f32"`** へ移動（中身不変） |
| EXTRA「魔女の結界」`pool` | `['n4', 'p5', 'p19', 'p20', 'p21']` | `['n4', **'f32'**, 'p19', 'p20', 'p21']` |
| 魔女の結界 STAGE4「希望の矢」ボス | `{ c: 'p5', m: 11, p: 'boss_nova', … }` | `{ c: **'f32'**, m: 11, p: 'boss_nova', … }` |
| `madomagiWaveLines(ex)` STAGE4 | `E('p5')` ×4 | **`E('f32')`** ×4（セリフ `s10878`〜`s10883`・並びは不変） |

## 2. 移設後の状態

- `f32` ミオに「まどマギ」スキンを選ぶと、名前=鹿目まどか・称号=希望の魔法少女・技名=光の矢、立ち絵・覚醒立ち絵・アイコン・覚醒アイコン・カットイン・ドット絵4種がすべてまどか（既存アセット）になる。進化・覚醒時も `dispSkillName`＝光の矢、`evoCutinSrcOf` は空（スキンのカットインへ）、`dotIconOf`／`dotFullOf` はスキンのドット絵を優先。dev OFF は `ren` 名「マドミ」。
- `p5` セシルは素の状態（セシル／慈愛の聖女／セレスティアル・ヒール）で、`MADOMAGI_SKIN`・`DOT_SKIN_ART.madomagi`・`CHAR_PROFILE_SKINS.madomagi` に `p5` キーを持たない。`p5` の口調プロフィールは素の `CHAR_PROFILE.p5` が使われる。
- 既存セーブ互換: 旧セーブに `charSkins: { p5: 'madomagi' }` が残っていても、`sanitizeCharSkins` が `SKIN_PACKS.madomagi.chars.p5` 不在のため無効エントリとして落とし、`skinEntryOf(p5)` も null（通常のセシル）を返す。エラーなし・落ちない。まどかスキンを使うには仲間図鑑から `f32` ミオに「まどマギ」を選び直す。
- 「魔女の結界」のドロップは `f32` ミオ（まどかスキン表示）になり、STAGE4 ボスも `f32` ミオ素体＋`boss_nova` の従来スペック（m: 11・resist 0.3・atkM 1.4・leap・enrage・summoner）で出現する。

## 3. 不変・未変更

- `data/str_jp.json`（台詞 `s10859`〜`s10883` 含む 10,268キー）・`data/novel_jp.json`・`gallery.html`・`manifest.json`・`original_art/`・`commands.html` は無変更。
- `gallery.html` の原画展エントリ `{"code": "p5", "name": "鹿目まどか", "file": "original_p5_healer_madomagi_skin.webp"}` は原画ファイル名（元の p5 素体 artwork 名）に紐づく展示データのため今回は触っていない（ゲーム内のスキンキーとは独立。表記を f32 に揃えるかは別途相談）。
- `commands.html` にまどか参照は無し（`p5` は素のセシル行のみ）。
