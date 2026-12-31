# 1.062.204127（2026-12-31、Pickleが修正）

- ベース: `main` の `79717fb6edb04e3e3f719c519a208f268bef5698`（`1.061.184956` 公開コミット）。先行コミットなし・競合なし。
- 版メタデータ: `GAME_VERSION = '1.062.204127'`、`BUILD_NO = 1062`、`_I18N_VERSION = '1.062.204127'`、`data/novel_jp.json?v=1.062.204127`、sw.js `CACHE = 'terra-tactics-ex-1.062.204127'`・`BUILD_NO = 1062`（差分は1〜3行目のみ）。
- セーブデータ形式・i18n 辞書・能力値・台詞の変更なし。

## 変更点

### Ch17 W4「死を運ぶ者」リリム（ch17w4e6）＆ヴェル（ch17w4e7）の相互蘇生（ユーザー決定：回数無制限・HP 35% 復帰・`cd: 2`）
- 倒れた敵は `state.enemies` から削除されず `hp <= 0` のまま残る方式（実コード確認済み）。削除されるのは章専用の `removeUnitsFromBoard` を使うストーリー演出のみのため、通常はその場で復活。万一 `state.enemies` に不在の場合は `CHAPTERS[16].waves[3]` の初期定義から複製して再 push する。
- 発動タイミング: `proceedToEnemyTurn` の敵行動ループ直前（circles 解決後）に `await season3BalanceReviveCheck()`。
  - 片方だけ生存し相方が倒れている（`hp <= 0` または `state.enemies` に不在）時だけ、生存側が相方を最優先で蘇生（通常攻撃・`死霊召喚`・`魂の導き` より優先）。
  - 相方が生存中は従来どおり `season3AfterEnemySkill` の `死霊召喚` / `魂の導き` が動く（既存処理は不変）。
  - 同じターンに両方が倒れていた場合は発動しない（`foesAliveCount() === 0` → 通常の `handleWaveClear`。勝敗判定に干渉しない）。
  - 蘇生した生存側はその敵フェイズの行動を蘇生に使う（`survivor.cd = cdMax` に戻して同じフェイズに続けて攻撃しない）。
- 復帰ステータス: `hp = Math.max(1, Math.round(maxHp * 0.35))`（リリム／ヴェルとも maxHp 2900 → hp 1015）、`cd = 2`（`cdMax` は元値 2 のまま）、凍結・感電・魅了・足止め・泥濘・攻撃/防御ダウン・目潰し・スリップ・呪縛・宣告・防御UPを全解除しクリーン復帰。
- 蘇生先: 元のマス `(x, y)` が空いていればそこへ、埋まっていれば盤面全体から最寄りの空きマス（同距離は上→左優先）。岩・壁・崖壁・防衛オブジェクト・生存ユニット・随行と重複しない（`season3BalanceCellFree` / `season3BalanceFreeCell`）。
- 演出: 生存側のカットイン（タイトル「均衡の蘇生」）→ 闇エフェクト `playSkillEffect([...], 'dark', '#a78bfa')` → フロート「均衡の蘇生！」→ `renderUnits()`。
- 発動範囲: `isCh17W4BalanceBattle()`（`!state.extra`・`endlessFloor === 0`・`!state.tutorial`・`!isMirrorBattle()`・`state.chapterIndex === 16`・`state.waveIndex === 3`）のみ。他章・他 WAVE・EXTRA・エンドレス・VS・チュートリアルには一切影響なし。
- 乱数は消費しない（既存の乱数順・乱数回数に影響しない）。

### 検証
- QuickJS により `index.html` インライン script 2本・`sw.js` の構文エラー0。
- `<div>` 開閉 426/426（ベース完全一致）。
- QuickJS 実関数テスト: リリムのみ撃破→ヴェルが蘇生（hp 1015・cd 2）/ ヴェルのみ撃破→リリムが蘇生 / 再撃破で2回目以降も蘇生（回数無制限）/ 両方撃破→蘇生せず `foesAliveCount()===0`（勝敗判定正常）/ 元マスが他ユニット・岩・随行で埋まっていても重複せず最寄り空きマスへ / 不在時の初期定義復元 / 状態異常リセット / 両方生存中は従来どおり `死霊召喚`・`魂の導き` / ゲート（他章・他WAVE・EXTRA・エンドレス・VS・チュートリアル）は全て false。
- **Node.js 未導入のため `node --check` は未実施。**
