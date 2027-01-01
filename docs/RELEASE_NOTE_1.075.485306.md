# 1.075.485306（2027-01-01、Pickleが修正）

- ベース: `main` の `619bb670a0f1bea8eead85263eaffbad97e43f55`（`1.074.428731`）。着手時・push直前とも main HEAD 一致。
- 版メタデータ: `GAME_VERSION = '1.075.485306'`、`BUILD_NO = 1075`、`_I18N_VERSION = '1.075.485306'`、`data/novel_jp.json?v=1.075.485306`、sw.js `CACHE = 'terra-tactics-ex-1.075.485306'`・`BUILD_NO = 1075`（差分は1〜3行目のみ）。
- 検証環境: Node.js 未導入のため **`node --check` は未実施**。Python `quickjs` による構文チェック＋実関数テストで検証。
- 変更ファイル: `index.html`・`sw.js`・`docs/RELEASE_NOTES.md`・`docs/RELEASE_NOTE_1.075.485306.md`。`data/str_jp.json`・`data/novel_jp.json`・`gallery.html`・`commands.html`・`manifest.json` は不変。

## 変更点: 全EXTRA敵の初期 `cd` を全員 `1` に統一（`cdMax` は不変）

`EXTRA_CATS` の `spec.cd` / `spec.cd0` データ自体は `cdMax` 保持のため一切変えず、共通構築口 `buildExtraEnemy()` で初期 `cd` だけを `1` にした。

| 箇所 | 変更前 | 変更後 |
|---|---|---|
| `buildExtraEnemy()` `xm_*` モブ（`X_MOBS`） | `cd: (spec.cd0 != null ? spec.cd0 : (spec.cd || base.cdMax))` | `cd: 1`（`cdMax: spec.cd || base.cdMax` は不変） |
| `buildExtraEnemy()` `x_*` キャラ敵 | `cd: spec.cd` | `cd: 1`（`cdMax: spec.cd` は不変） |
| `buildExtraEnemy()` `EXTRA_FOE_FX` の `cd` | `e.cdMax = fx.cd; e.cd = fx.cd;` | `e.cdMax = fx.cd;` のみ（初期 `cd` は 1 のまま） |
| `thresholdReinforceCheck()` の増援ユニット | `cd: sp.cdMax` | `cd: (cfg.extraPack ? 1 : sp.cdMax)`（`cdMax: sp.cdMax` は不変） |

- **呼び出し元の全スキャン**: `buildExtraEnemy()` を呼ぶのは ①`buildExtraRun()`（`EXTRA_CATS` の非 `vsRandom` 分岐＝VS 以外の全12カテゴリ。大魔闘演武 `gmgTeam` の動的編成 `gmgFoeSpecs` もここ）②`trigunIntrusionCheck()`（賞金首の街の賞金稼ぎ `p20` 乱入、`cd: 2` 指定で呼ばれる）③`extra2YunyunJoin()`（ゆんゆん `p10` 乱入、`cd: 2` 指定で呼ばれる）の3系統のみ。**VS BATTLE**（`generateVsStage()` が直接構築）、**通常章**（`loadWave()` が `CHAPTERS` の敵を複製）、**エンドレス**（`generateEndlessWave()`）は通らない。
- **進撃の巨人（壁の向こう側）**: WAVE 敵（`cd0: 1` 指定済みの `xm_*`）に加え、STAGE4 超大型巨人の HP 75/50/25% 閾値増援（`thresholdReinforceCheck`、`spawn.cdMax: 2`）は従来 `cd: 2` だったため、`cfg.extraPack` 指定時だけ `cd: 1` に統一した。同関数を共有する通常章（Chapter 3 蟲母／Chapter 7 海蛇の親・子蟲の女王）は従来どおり `cd = sp.cdMax` で不変。
- **触れていない残件（共有経路のため対象外）**: EXTRA 内の戦闘中スポーンで、夏 `n28` の分裂・`n29` の骸骨召喚（`processEnemySplits()` / 敵フェイズの `summoner`、いずれもエンドレス共有の `EXTRA_ENDLESS_ENEMIES` 定義由来）、および `f32` の使魔召喚（同経路）は今回の対象列挙（WAVE 敵・動的編成・p20／p10 乱入・進撃増援）外でエンドレスと共用のため変更していない。

## 検証結果

- QuickJS 構文: `index.html` インライン2本・`sw.js`・`gallery.html` すべて OK（**`node --check` は未実施**・Node.js 未導入のため）。
- QuickJS 実関数テスト（`verify_1075.log`）: 全EXTRA 12 カテゴリ・全 49 WAVE の全敵を `buildExtraRun`→`buildExtraEnemy` で生成し、**全員の初期 `cd === 1`**・**`cdMax` が base 1.074 と完全一致**を確認。`xm_*`／`x_*` の別、`cd0` 未指定モブ、大魔闘演武 W1/W2 動的編成、賞金稼ぎ `p20`・ゆんゆん `p10` 乱入、進撃 STAGE4 閾値増援（`extraPack: 'shingeki'`）も確認。通常章（Ch3／Ch7）の `thresholdReinforceCheck` 増援は `cd = cdMax` のままであること、VS・通常章・エンドレスの敵生成に回帰がないことを確認。
- `<div>` 開閉 426/426（ベース一致）、`data/str_jp.json`・`data/novel_jp.json`・`gallery.html`・`commands.html`・`manifest.json` 不変。
- GitHub Pages ライブ: 更新URL・無傷URLの HTTP 200 & sha256 一致を確認（本文の結果欄参照）。
