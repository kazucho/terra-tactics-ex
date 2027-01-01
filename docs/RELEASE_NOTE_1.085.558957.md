# 1.085.558957（2027-01-01、Pickleが修正）

- **公開済み（2027-01-01）**: `main` に non-force push → GitHub Release `v1.085.558957`（Latest）→ GitHub Pages ライブ確認まで実施。
- ベース: `1.084.681191`（親 commit `f8dd0eef4c4ccb275aee392c5bed216eb91e873e`）。作業ディレクトリは `/workspace/tmp1085_work/src`。
- 版メタデータ: `GAME_VERSION = '1.085.558957'`、`BUILD_NO = 1085`、`_I18N_VERSION = '1.085.558957'`、`data/novel_jp.json?v=1.085.558957`、sw.js `CACHE = 'terra-tactics-ex-1.085.558957'`・`BUILD_NO = 1085`（sw.js の差分は1〜3行目のみ）。
- 検証環境: Node.js 未導入のため **`node --check` は未実施**。Python `quickjs` による構文チェック＋実関数テスト（`buildExtraRun`→`buildExtraEnemy`）で検証（**104 OK / 0 NG・RESULT ALL OK**）。
- 変更ファイル: `index.html`（版メタデータ5行＋希望の矢 foes 2行→コメント1行＋2行）・`sw.js`（1〜3行目）・`docs/RELEASE_NOTES.md`（先頭1行追記）・`docs/RELEASE_NOTE_1.085.558957.md`（新規）。
- 不変ファイル: `data/str_jp.json`（10,472キー）・`data/novel_jp.json`・`gallery.html`・`commands.html`・`manifest.json`（sha256 一致）。

## 変更点: EXTRA「魔女の結界」STAGE4「希望の矢」のボス戦改修

- 対象は `EXTRA_CATS` の「魔女の結界」（`extra2Pack: 'madomagi'`・`gimmick: 'timestop'`）STAGE4「希望の矢」の `foes` のみ。
- **鹿目まどか（`f32`）**: 吹き飛ばし `effect: 'knockback'` を追加し、`m` を `25.5 → 18.0` にスリム化（HP `13,260 → 9,360`）。他のプロパティ（`p: 'boss_nova', cd: 2, x: 3, y: 1, boss: true, resist: 0.3, atkM: 1.4, leap: true, enrage: true, summoner: 'en_wraith', summonName: '使魔'`）はすべて維持。初期 `cd` は 1、ATK は 306（ベース同値）。
- **使魔（`familiar_a` / `familiar_b`）**: 2体 → **4体** に増量し、合計HPを 14,500〜15,500 に収めた。

### 改修前後の比較（`buildExtraEnemy` 実測）

| ユニット | 改修前（1.084） | 改修後（1.085） |
|---|---|---|
| `f32` 鹿目まどか | m 25.5 / HP 13,260 / CD2 / 吹き飛ばしなし | m 18.0 / HP 9,360 / CD2 / **`effect: 'knockback'`** |
| 使魔 `familiar_a`（cross・ATK148） | m 2.32 / HP 928 ×1 | m 3.7 / HP 1,480 ×2（(1,3)・(2,4)） |
| 使魔 `familiar_b`（row・ATK139） | m 2.32 / HP 812 ×1 | m 3.7 / HP 1,295 ×2（(6,3)・(5,4)） |
| 敵の数 | 3体 | 5体 |
| **STAGE4 合計HP** | **15,000** | **14,910** |

- 改修後の `foes`:
  - `{ c: 'f32', m: 18.0, p: 'boss_nova', cd: 2, x: 3, y: 1, boss: true, resist: 0.3, atkM: 1.4, leap: true, enrage: true, effect: 'knockback', summoner: 'en_wraith', summonName: '使魔' }`
  - `{ mob: 'familiar_a', m: 3.7, x: 1, y: 3 }, { mob: 'familiar_b', m: 3.7, x: 6, y: 3 }, { mob: 'familiar_a', m: 3.7, x: 2, y: 4 }, { mob: 'familiar_b', m: 3.7, x: 5, y: 4 }`
- 配置検証: 5体の座標 `(3,1) (1,3) (6,3) (2,4) (5,4)` は重複ゼロ・地形 `rock (0,4)/(7,5)`・`spring (4,7)` と重複ゼロ・味方初期位置（`y=8/9`・`x=1..6`）と重複ゼロ・すべて盤面（8×10）内。
- 使魔の `m` は、brief の例示値 1.65 では合計 HP 11,836 と目標帯（14,500〜15,500）を下回るため、目標帯に収まる **3.7** に微調整した。
- 他WAVE（WAVE1〜3）・他ステージ・他11カテゴリ（VS BATTLE含む）・会話・`X_MOBS`・`buildExtraEnemy`・`extraEndingLinesFor` は不変。

## 検証結果

- Python `quickjs` 検証: **104 OK / 0 NG・RESULT ALL OK**。`node --check` は Node.js 未導入のため未実施。
- 構文: index.html インライン script 2本＋sw.js＋gallery.html を QuickJS の `new Function` で構文チェック OK。
- 実関数テスト（`buildExtraRun(11)` → `buildExtraEnemy`）: 希望の矢の5体を実測。`f32` は `effect === 'knockback'`・`maxHp 9,360`・`summoner 'en_wraith'`・`summonName '使魔'`・初期 `cd 1`・`cdMax 2`・`p 'boss_nova'`・`isBoss`・`resist 0.3`・`leap`・`enrage`・`atk 306`・`name '鹿目まどか'` を確認。
- 使魔: `familiar_a`×2（HP 1,480・ATK 148・cross）／`familiar_b`×2（HP 1,295・ATK 139・row）、すべて初期 `cd 1`・`cdMax 2`・表示名「使魔」。
- 合計HP 14,910（14,500〜15,500 の範囲）・座標重複ゼロ・地形重複ゼロ・味方初期位置重複ゼロ・盤面内・全5体 `_foe` 付与・全5体初期cd 1。
- 回帰: 魔女の結界 WAVE1〜3 はベース 1.084 と完全一致。他11カテゴリ（VS BATTLE含む）全 WAVE がベースと完全一致。`buildExtraEnemy`・`X_MOBS`・`extraEndingLinesFor` 本体はベース完全一致。魔女の結界の締め会話3行（鹿目まどか・暁美ほむら・巴マミ）もベース一致。
- 差分: `index.html` 正規化差分（版メタデータ除く）は削除2行（旧 foes 2行）・追加3行（1.085コメント＋新 foes 2行）のみ。`EXTRA_CATS` ブロックの差分も同じ。
- 構造: `<div>` 426/426（ベース完全一致）、`closeSettings` 本体不変・「閉じる」無傷、`data:image` 増加なし。
- 無傷: `data/str_jp.json`（10,472キー・sha256 一致）・`data/novel_jp.json`・`gallery.html`・`commands.html`・`manifest.json` は sha256 一致。
- 検証スクリプト: `/workspace/tmp1085_work/verify_1085.py`・ビルド: `/workspace/tmp1085_work/build_1085.py`・計測: `/workspace/tmp1085_work/probe_1085.py`
