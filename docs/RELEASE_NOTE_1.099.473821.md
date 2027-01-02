# リリースノート 1.099（BUILD 1099）— 放浪者 ×3.4・ミカ/ファラ再調整・ミミルATKコピー＆回復/放浪者コピー可・うなじfree除外

- 日付: 2027-01-02
- 版: `1.099.473821`（`BUILD_NO = 1099`）
- 修正: **Pickleが修正**
- 注意: **`node --check` は未実施**（Node.js 未導入・Python `quickjs` で構文と実関数を検証）
- ベース: `main` の `60749f95010efd0a18d166e682acb40f12964ea0`（`1.098.941268` 公開コミット）

## 概要
放浪者（フリー枠）の共通与ダメージ倍率を ×2.0 から **×3.4** へ引き上げ、その基準に合わせてオートスコアラーのミカ（f22）とファラ（f21）の倍率を 520 前後へ再調整しました。
ミミル（f6）のコピーは放浪者のスキルも回復スキルも対象にし、コピー元の ATK を借りて ×0.75 で放ち、必ず元の ATK へ戻します。
巨人共通特性「うなじ」の軽減は放浪者の一撃（cause 'free'）を対象外にしました。

## 変更点
1. **FREE_HIT_MULT = 3.4** を新設（index.html の AI_TUNE 直前）
   - `freeHit()` の計算を `ally.atk * mult * 2` → `ally.atk * mult * FREE_HIT_MULT` に変更。
   - ミミルのフォールバック相殺 `MIMIC_COPY * spm / 2` → `MIMIC_COPY * spm / FREE_HIT_MULT`。
   - AI評価 `foeResponseEval` のハードコード `* 2 * prof.mult` → `* FREE_HIT_MULT * prof.mult`。
2. **ミカ（f22）・ファラ（f21）の倍率調整**
   - `freeUnitsAct` の RP: ミカ `mult: 0.70 → 0.41`（3連＝1.23、124×1.23×3.4≒519）、ファラ `mult: 0.65 → 0.29`（4連＝1.16、132×1.16×3.4≒521）。
   - `FREE_ACT_PROFILE`（AI評価用期待倍率）: f21 `2.6 → 1.16`、f22 `2.1 → 1.23`（コメントも同期）。
   - ガルフ（f3、ATK128・mult1.2）は `128×1.2×3.4＝522` で旧ミカ水準に一致。
3. **ミミル（f6）のコピー刷新**
   - コピー対象プール: `!o.free` の制限を撤廃（放浪者もコピー可）。回復系ジョブ（healer / rookie_healer / whitemage / pharmacist / swimhealer 等）も許可（ユーザー決定「回復までコピーしていいよ」）。除外は自分自身（`o.id !== a.id`）・ミミル同士（`charBaseId(o) !== 'f6'`）・召喚/懐柔系（`orator`, `bard`, `summoner`）のみ。
   - コピー実行時: `saved` に `atk: a.atk` を追加し `a.atk = src.atk` を一時適用、`finally` で ATK を必ず復元（成功・例外の両方）。
   - フォールバック `freeHit`: `a.atk = src.atk` を一時適用して `MIMIC_COPY * spm / FREE_HIT_MULT` で打ち、`finally` で必ず復元（例外時もリークなし）。回復スキルが対象なしで `fired=false` になった場合のみ従来どおり隣接一撃へフォールバック。
   - 説明文 `s0154` は既に「回復も真似る」記載のため変更なし。
4. **巨人「うなじ」軽減から 'free' を除外**
   - `napeMitigationMult(target, 'free')` が `1` を返すように変更（`'direct'` は従来どおり `0.5`）。契約コメント・landHit 側コメントも同期。
5. **ヘルプ・AI評価同期**
   - `data/str_jp.json` の `h0008` を「2倍」→「3.4倍」へ（`h0140`「放浪者の与えるダメージは、挟撃に参加できない代わりに」と対になる値。キー数10471不変・他の値/キー不変）。
   - `FREE_ACT_PROFILE` の f21/f22 とコメントを同期。

## 検証（Python quickjs・Node.js 未導入のため node --check は未実施）
- index.html インラインscript・sw.js の構文 OK、`data/str_jp.json` パース OK（10471キー・非文字列0）、`<div>` 開閉 426/426、`closeSettings()`「閉じる」無傷。
- 検証チェック総数: **108 OK / 0 NG**（Python quickjs）。
- 実関数 `freeHit` 実測: ガルフ `128×1.2×3.4 = 522`、ミカ `124×0.41×3連 = 173×3 = 519`、ファラ `132×0.29×4連 = 130×4 = 520`（1ヒットごとの丸め。式上推定は `132×1.16×3.4≒521`、ミカ `124×1.23×3.4≒519`）。
- 全26放浪者（FREE_ACT_PROFILE 26件）の推定ダメージ集計表を検証ログへ出力（f21/f22以外は旧推定の約1.70倍、f3=522・f21=521・f22=519 と 519〜522 帯に整列）。
- ミミル: プールに放浪者（ガルフ f3 等）と回復系（僧侶/水着セラ等）が入り、自分自身・ミミル f6・orator/bard/summoner が入らないこと、通常キャラ／放浪者／回復のコピー実行で `a.atk = src.atk` が一時適用され、成功・例外・フォールバックの全経路後にミミル自身の ATK 95 へ完全復元されること、フォールバックが `src.atk × 0.75 × spm` 相当（FREE_HIT_MULT 相殺）になることを確認。
- `napeMitigationMult(target, 'free') === 1`、`napeMitigationMult(target, 'direct') === 0.5` を確認。
- AI評価 `foeResponseEval` に ×2 ハードコードが残っていないこと（`FREE_HIT_MULT` 参照）を確認。
