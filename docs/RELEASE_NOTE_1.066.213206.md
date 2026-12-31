# 1.066.213206（2026-12-31、Pickleが修正）

- ベース: `main` の `721ae527b540aedabe1c4eb608ac3e9f85dd757f`（`1.065.210242` Release Note 追記コミット。コード本体は `e840c8745d08ccecfabf1e2b6068251ae824cfb1`）。先行コミットなし・競合なし。
- 版メタデータ: `GAME_VERSION = '1.066.213206'`、`BUILD_NO = 1066`、`_I18N_VERSION = '1.066.213206'`、`data/novel_jp.json?v=1.066.213206`、sw.js `CACHE = 'terra-tactics-ex-1.066.213206'`・`BUILD_NO = 1066`（差分は1〜3行目のみ）。
- 検証環境: Node.js 未導入のため **`node --check` は未実施**。Python `quickjs` による構文チェック＋実関数テストで検証（QuickJS 実関数テストはすべて OK）。
- セーブ形式・能力値・ゲームバランスは不変（表示解決・スキン割当・n8 の既存挑発の標準化のみ）。`data/novel_jp.json`・`gallery.html`・`manifest.json` は変更なし。

## 1. 進化済みキャラ＋スキン適用時のドット絵・ドットアイコン優先順位バグ修正（`dotIconOf` / `dotFullOf`）

- 原因: `dotIconOf(c)` / `dotFullOf(c)` が `(isEvolved(c) && (d.evoIcon || base.evoIcon)) || ...` の順で、スキン用ドット（`DOT_SKIN_ART`）には `evoIcon` / `evoFull` が1件も無いため、**進化済みキャラにスキンを当てると素キャラの進化ドット（`base.evoIcon` / `base.evoFull`）へ戻っていた**。
- 修正: スキンエントリが取れている（`d !== base`）ときは **スキンのドット絵だけで解決**し、`d` に絵が無い時だけ `base` へフォールバックする。
  - `dotIconOf: (isEvolved(c) && (d.evoIcon || d.awIcon)) || (isAwakened(c) && (d.awIcon || d.icon)) || d.icon || d.awIcon || d.evoIcon`
  - `dotFullOf: (isEvolved(c) && (d.evoFull || d.awFull)) || (isAwakened(c) && (d.awFull || d.full)) || d.full || d.awFull || d.evoFull`
  - スキン未適用（`d === base`）は従来どおり（進化=`evo` → 覚醒=`aw` → 通常）。

## 2. 進化済みキャラ＋スキン適用時のカットイン優先順位バグ修正（`evoCutinSrcOf`）

- 原因: `evoCutinSrcOf(c)` が `return (c && EVO_CUTIN_ART[c.id]) || '';` のため、スキン適用中でも素の進化カットイン絵が返っていた。
- 修正: スキン適用中（`skinEntryOf(c)` または `stageSkinEntryOf(c)` が有効）は `''` を返す。`playFullScreenCutinImpl` は `evoCutin` が空なら `awCutinSrcOf(ally)`（覚醒時＝スキンの `art.cutin`）／`fullSrcOf(ally)`（非覚醒時＝スキン立ち絵）へ流れ、進化＋スキンでは**スキン側のカットイン**が全画面で出る。進化＋スキンなしは従来どおり `EVO_CUTIN_ART` の進化カットイン。

## 3. フェアリーテイル「ナツ」のスキンを `n19` リー・ファン → `p3` イグニス へ移設

- `FAIRYTAIL_SKIN`: `n19` エントリを削除し **`p3` エントリへ移設**。`orig` は p3 の素データ（`name: 'イグニス'`, `title: '紅蓮の大魔導士'`, `skillName: 'インフェルノ・ピラー'`）に一致。`name: 'ナツ'` / `title: '火の滅竜魔導士'` / `skillName: '火竜の咆哮'` / `profile` / `ren` / `art` 5種（full・awFull・icon・awIcon・cutin）は移設前の値そのまま。
- `DOT_SKIN_ART.fairytail`: `n19` のドット4枚（`awFull` `assets/73013e0726f0b646.webp`・`awIcon` `assets/a5236cd28a6b077c.webp`・`full` `assets/ef321692fe31d10f.webp`・`icon` `assets/291d296f4f4d2bbd.webp`）を **`p3` へ移設**し `n19` は削除。
- `CHAR_PROFILE_SKINS.fairytail`: ナツの口調プロファイル（`n19`）も `p3` へ移設。
- 複数スキン共存: `p3` は既存の**このすば「めぐみん」**（`KONOSUBA_SKIN.p3`・`DOT_SKIN_ART.konosuba.p3`）を持ち、1.051 のキャラ個別スキン選択で「通常／このすば／フェアリーテイル」を切り替え可能。
- EXTRA2「大魔闘演武」（`extra2Pack: 'fairytail'`）: ステージ敵・ドロップは素体IDで解決されるため、`pool` の `n19`→`p3`・`GMG_FOE_PROFILE` の `n19`→`p3`・「最強メンバー」のボス `{ c: 'n19', ... }`→`{ c: 'p3', ... }` に追従（ナツ＝`p3` がボス・ドロップ対象として従来どおり出演）。
- 旧セーブ安全性: `state.charSkins` に `n19: 'fairytail'` が残っていても `skinEntryOf({id:'n19'})` は null（通常表示）になり、`sanitizeCharSkins` が無効エントリとして落とす（`{n19:'fairytail', p3:'fairytail', n8:'konosuba', p9:'fairytail'}` → `{p3, n8, p9}` のみ残る）。

## 4. `n8` セラ／ダクネスの挑発（`wallTauntT = 2`）を `n8` 標準性能へ統一

- `isDecoySkinActive`（スキン `skillName === 'デコイ'` 判定）を廃止し、**`isTauntAbilityUnit(unit)`＝`charBaseId(unit) === 'n8'`** へ変更。素のセラでもダクネスでも（VS敵側・`srcId` 付き複製ユニットも含め）同じくスキル発動時に `applyDecoyTaunt(unit)` が `wallTauntT = 2` を付与する。paladin の他キャラ（k1 ルディ等）は false のまま。
- フロート: このすばスキンのダクネス（スキン `skillName === 'デコイ'`）は従来どおり「デコイ!」（`s2587`）、素のセラは「挑発!」（新規 `str_jp.json` キー `s10794`）。
- 説明・特性: `SKILL_PATTERNS.holy_cross_hybrid.desc`（n8 専用パターン）に「。発動後2ターン、敵の攻撃を引き付ける」を追加（`str_jp.json` `s0372` も同文へ更新）。`buildTraitTexts` に n8 固有特性「挑発：スキル発動後2ターン、近くの敵の攻撃を引き付ける」を追加（paladin 全体の説明・JOB_TRAITS は不変）。
- `data/str_jp.json`: 10,178 → **10,179キー**（`s0372` 更新・`s10794` 追加のみ、非文字列0・既存キー順序と書式維持）。

## 検証（QuickJS・実関数テスト）

- 構文: `index.html` インライン script 2本・`sw.js`・`gallery.html` script すべて構文エラー0（**`node --check` は未実施**）。
- `<div>` 開閉 426/426（ベース一致）。`index.html` 差分 -25行 / +47行。
- QuickJS 実関数テスト（実データの `DOT_ART`・`DOT_SKIN_ART`・`SKIN_PACKS`・`EVOLUTIONS`・`EVO_CUTIN_ART`・`CHAR_PROFILE_SKINS` を使用）:
  - 進化済み s1 カイト（Lv20・修練クリア・Ch6クリア）＋進撃スキン: `dotIconOf`＝スキンの `awIcon`、`dotFullOf`＝スキンの `awFull`（素の進化ドット `base.evoIcon` `assets/19270819076d4d14.webp` / `base.evoFull` `assets/59a2c4927e47e5b3.webp` へ戻らない）。`evoCutinSrcOf` は `''`、`playFullScreenCutinImpl` はスキンの `cutin`（`assets/84655e9a73caae17.webp`）を全画面で表示し、素の進化カットイン（`assets/1042d489a8f7f0f2.webp`）は使わない。
  - 進化済み・スキンなし: 従来どおり進化ドット（`evoIcon`/`evoFull`）・進化カットイン。
  - 覚醒のみ＋スキン: 従来どおりスキンの `awIcon`/`awFull`。スキンのみ（n8 ダクネス）: 従来どおりスキンの `icon`/`full`（回帰なし）。
  - ナツ移設: `FAIRYTAIL_SKIN.p3`（orig=イグニス）・`DOT_SKIN_ART.fairytail.p3` 4枚・`CHAR_PROFILE_SKINS.fairytail.p3` あり、`n19` は全テーブルで削除。`charSkins.p3` で「ナツ」／「めぐみん」を切り替え可。旧 `n19:'fairytail'` は `sanitizeCharSkins` で除去。EXTRA2 大魔闘演武の敵 `p3`（`_stageSkinPack='fairytail'`）は「ナツ」表示・`DOT_SKIN_ART.fairytail.p3`。
  - n8 挑発: 素のセラ・ダクネス（および `srcId:'n8'` の VS 敵側ユニット）で `isTauntAbilityUnit` true、`applyDecoyTaunt` 後 `wallTauntT === 2`。フロートは素「挑発!」／ダクネス「デコイ!」。k1・n7・p1・n19 は false。スキル説明は素のセラ・ダクネスとも同一文面、`buildTraitTexts(n8)` に挑発特性が入り `buildTraitTexts(k1)` には入らない。
- ライブ確認: 更新7ファイル HTTP 200・sha256 一致、主要ファイル無傷（Pages `built` 後）。
