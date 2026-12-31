# 1.057.638421（2026-12-31、Pickleが修正）

- ベース: `main` の `7f1210cb4f52b74b3fd27123e18c864721613cb8`（`1.056.517284` 公開コミット）。先行コミットなし・競合なし。
- 版メタデータ: `GAME_VERSION = '1.057.638421'`、`BUILD_NO = 1057`、`_I18N_VERSION = '1.057.638421'`、`data/novel_jp.json?v=1.057.638421`、sw.js `CACHE = 'terra-tactics-ex-1.057.638421'`・`BUILD_NO = 1057`。
- assets 追加3点（STAGE2〜4専用スプラッシュ・いずれも 756×1344 RGB WebP）: `assets/68cd6efc037624e2.webp`（STAGE2 壁外の森）、`assets/bc3a5bb16758c9ff.webp`（STAGE3 鎧の突破）、`assets/b241a0f7c5c63658.webp`（STAGE4 壁上の決戦）。元画像は `downloads/intro_extra2_stage2_forest.png`・`intro_extra2_stage3_armored.png`・`intro_extra2_stage4_colossal.png`。
- セーブデータ形式の変更なし（`state.terrain` の壁要素に `shg: true` が増えるだけで保存には影響なし）。

## 変更点

### 1. 多層の防衛土壁（shg）＋巨人の壁破壊突破
- 進撃EXTRA「壁の向こう側」全4 WAVE の地形に、既存の壊れる土壁（`type:'wall', element:'earth', hp:3`）＋新フラグ `shg: true`（進撃の防衛土壁）を配置。
  - STAGE1「破られた壁」: 外壁（y=4・x=4,5 が欠けた破られ跡）＋内壁（y=6）の2層＝14マス。
  - STAGE2「巨人の群れ」: 隙間（x=1,5）のある外壁（y=4）＋内壁（y=6）の2層＝14マス。
  - STAGE3「鎧の巨人」: y=4〜6 を横切る3層＝24マス。
  - STAGE4「壁の上の決戦」: y=4〜6 を横切る3層＝24マス。
  - 既存の岩は壁と重ならない位置（y=1〜3）へ移設、泉はそのまま（y=7）。
- 壁破壊ロジック（`shg` の壁だけに効く。通常章 Ch1〜32・他EXTRAの岩・壁は不変）:
  - `wallDirectDamage`／`wallSkillDamage`: `wall.shg` は巨人（`unit._nape`）へ **99**（一撃破壊）、味方へ **0**（削れない）。
  - `wallAdjacencyAttacks`: `shg` の壁はダメージ0の味方からは攻撃しない（演出・0表記なし）。巨人はフェイズ末尾の隣接攻撃で隣接する土壁を一撃で破壊。
  - `applySkillWallDamage`: 巨人の攻撃範囲に `shg` の土壁が入れば一撃破壊（鎧の`around`・超大型の`boss_nova`が壁を吹き飛ばす）。味方スキルでは削れない。
  - `applyDirectHit`: 味方の直接攻撃は `shg` の壁を削らない（壁越しの弓・槍スニークは従来どおり成立）。
- 破壊時は既存の `damageWall` 経路（「壁破壊!」浮動文字・爆発SE・ブラント演出・再描画）。巨人は壁に阻まれたフェイズの終わりに土壁を砕き、次のターンに空いたマスを通って奥へ進む。

### 2. 歯応え強化（強化前→強化後）
| 敵 | HP | ATK | cdMax | 初期cd（前→後） |
|---|---|---|---|---|
| 細身の巨人 `mob_titan1_lanky` | 1200 → **1920**（×1.60） | 160 → **208**（×1.30） | 2 | 2 → **1** |
| 太腹の巨人 `mob_titan2_bulky` | 1800 → **2880**（×1.60） | 150 → **195**（×1.30） | 3 | 3 → **1** |
| 四つん這いの巨人 `mob_titan3_crawler` | 1200 → **1920**（×1.60） | 180 → **234**（×1.30） | 1 | 1 → **1** |
| 鎧の巨人 `boss_armored`（2×2） | 4500 → **7200**（×1.60） | 210 → **273**（×1.30） | 2 | 2 → **1** |
| 超大型巨人 `boss_colossal`（2×2） | 7000 → **11200**（×1.60） | 230 → **299**（×1.30） | 3 | 3 → **1** |
| STAGE4閾値増援（細身の巨人） | 1200 → **1920** | 160 → **208** | 2 | — |
- `buildExtraEnemy`: 敵スペックの `cd0`（初期cdのみ。`cdMax` は X_MOBS のまま）に対応し、進撃EXTRA全敵に `cd0: 1` を設定（cdMax は従来どおり）。うなじ軽減（`napeMitigationMult` C案）は無変更。

### 3. 進撃スキン9人の技名を「立体機動装置」へ統一＋技説明行の元技名抑止
- `SHINGEKI_SKIN` 9人の `skillName`（覚醒後用の `awSkillName`・release名の `ren.skillName` 含む）をすべて **`立体機動装置`** に統一。通常スキン・他コラボスキンの技名は不変。
- `dispSkillName`: スキン側に `awSkillName` がある場合（進撃スキンのみ）は覚醒中もスキン技名を返す。
- `skillPatNameText(c, pat)` を追加し、図鑑詳細・編成詳細・戦闘中ユニット詳細の技説明行の pattern 名を、進撃スキン適用中は `skillPatName`（＝`立体機動装置`）に差し替え（例：進化済み s1＋進撃スキンで「十字2マス・聖剣エクスカリバー」を出さない）。通常時・他スキンは従来どおり `pat.name` のまま。

### 4. ゲスト参戦を各STAGE 2体へ（台詞も整合）
- `shingekiGuestSpawn` のロースター: STAGE1 `['s1','s3']`（エレン・アルミン）／STAGE2 `['f34','s4']`（ハンジ・サシャ）／STAGE3 `['f35','s2']`（エルヴィン・リヴァイ）／STAGE4 `['s1','p1']`（エレン・ミカサ）。
- `shingekiWaveLines`: 残る2体の台詞だけを自然な順で抜粋（STAGE1: ミカサの3行 s10745/10748/10751 を除く9行／STAGE2: リヴァイの4行 s10756/10759/10762/10763 を除く8行／STAGE3: s10768・s10770 を除き、s10766・s10771・s10773 を リヴァイ(s2)、s10774 を エルヴィン(f35) へ割当てた8行／STAGE4: 6行を除き、s10779・s10781 を エレン(s1) へ割当てた6行）。
- 鎧の巨人 HP50%フェイズの s10776 を ライナー(f33) → リヴァイ(s2)、超大型巨人の閾値増援 s10791 を アルミン(s3) → ミカサ(p1) へ。台詞本文（str_jp.json）は無変更。

### 5. STAGE2〜4 専用スプラッシュ3枚
- `STAGE_BG_ART` に `wave_extra2_shingeki_w2`・`w3`・`w4` を追加（`extra2WaveSplashArt` が WAVE番号で参照）。STAGE1 は既存の `intro_extra2_shingeki` のまま。
