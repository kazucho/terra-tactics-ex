# 1.046.582913（2026-12-31、Pickleが修正）

- ※この版は **公開済み** です（木村さんの承認を得て公開。2026-12-31 00:57 JST「ついでにさ、竜騎士のジャンプエフェクトさ、盤面から１秒くらい完全に消えて、本当にジャンプしてる風にしたいんだけど」→「ズドーン！」）。
- ベース: `main` の公開済み `1.045.318742`（コミット `be5729e2faf697600c56b51d4499e60680c3c09f`、2026-12-31「1.045.318742: Ch6〜32の各WAVE雑魚の約4割を初期 cd:1 に調整（S1前半並みのテンポ・cdMax不変・Pickleが修正）」）の上に積んだ版。先行コミットなし・競合なし。
- 版メタデータ: `GAME_VERSION = '1.046.582913'`、`BUILD_NO = 1046`、`_I18N_VERSION = '1.046.582913'`、`data/novel_jp.json?v=1.046.582913`、sw.js `CACHE = 'terra-tactics-ex-1.046.582913'`・`BUILD_NO = 1046`。

## 変更点（竜騎士などの跳躍ダイブ演出に1秒の滞空を追加・着地は「ズドーン！」）

- 対象: `index.html` の共通演出関数 **`leapDiveMove(unit, dest, accent, shockCellsOverride)`**（コメントに「1.046 (Pickleが修正)」明記）。ヴァルハルト天覇ダイブ（放浪者 `f11`）・敵の跳躍（`enemy.leap`）・`diveLeap` スキル（ペルシヴァル跳槍カムラン等の竜騎士系の跳躍ダイブ）がすべてこれ1本を通る。
- **変更前**: `leap-out`（上へシュッと消える・`outMs = 170 × fxScale`）→ 即 `land()`（座標更新＋`renderUnits()`＋拳 `blunt` 衝撃波＋盤面の揺れ）→ `leap-in`（上から降りて現れる・`inMs = 190 × fxScale`）。
- **変更後**:
  1. `leap-out`（`outMs = 170 × fxScale()`）を待つ。
  2. 飛び上がり完了で **`elOut.style.visibility = 'hidden'`** にし、盤面から **完全に消えた状態**にする（`elOut` が存在するときだけ安全に操作）。
  3. **`const hangMs = 1000 * fxScale(); await sleep(hangMs);`** — その場に居ない **滞空1秒**（高速モードは `fxScale=0.5` で500ms）。
  4. `land()` — 着地。`unit.x/y = dest` → `renderUnits()` が新しいDOM要素を描くので**着地で自然に再出現**（`visibility` は新要素の既定＝表示）→ 拳（`blunt`）の衝撃波＋盤面の揺れ（「ズドーン！」）。
  5. 新しい要素に `leap-in`（`inMs = 190 × fxScale()`）を付けて着地の降下をみせ、`inMs` 待って解決。
- **演出OFF（`state.cutinSpeedMode === 2`）**: 従来どおりアニメーション・滞空・待ちをすべて省き、即座に `land()` で着地位置へ移る（変更なし）。
- 見た目だけの変更。ダメージ・攻撃範囲・乱数の消費順序と回数は不変（`blunt` は `FX_ART` 画像経路で乱数不使用）。衝撃波FX（`trackBoardFx` 登録済み）の完了は従来どおり待たず、待ちを二重に積まない。
- `sw.js` は `CACHE`・`BUILD_NO` の2行のみ更新（`/original_art/`・`commands.html`・`homepage.html` 除外、`/data/` ガードは維持）。
- `data/str_jp.json`・`data/novel_jp.json` は変更なし（台詞・小説・UI文言に変更はないため i18n 辞書の更新なし。`?v=` の版表記のみ同期）。

## 検証（push 前）

- QuickJS 構文チェック: `index.html` インライン `<script>` 2本＋`sw.js` エラー0（環境に Node.js 不在のため **`node --check` は未実施・QuickJS で検証済み**）。
- QuickJS 実関数テスト（`index.html` から `leapDiveMove` の実ソースを切り出し、DOM・`sleep`・`renderUnits`・`playSkillEffect` を模擬して実行）:
  - 通常速度（`cutinSpeedMode=0`）: `leap-out` 付与（`animationDuration='170ms'`）→ 170ms 待ち → `visibility='hidden'` → **滞空 1000ms** → `land()`（座標 `dest` へ更新・`renderUnits()`・`playSkillEffect(shockCells,'blunt',… )`・`board-shake`）→ 新要素に `leap-in`（`animationDuration='190ms'`）→ 190ms 待ち、の順で動くこと（合計 1360ms）。
  - 高速（`cutinSpeedMode=1`・`fxScale=0.5`）: 85ms → 滞空 **500ms** → 95ms。
  - 超高速・演出OFF（`cutinSpeedMode=2`）: 待ちゼロ・`leap-out`/`leap-in` なしで即時 `land()`（`renderUnits()`・`playSkillEffect`・`board-shake` が同期実行）。
  - null 安全: `unit`/`dest` が null でも例外なく何もしない。
- `<div>` 開閉バランス 423/423（`main` と不変）。`closeSettings`（閉じるボタン）無傷。
- `index.html` の差分は `leapDiveMove`（関数本体＋契約コメント）と版表記4箇所＋`BUILD_NO` のみ。

## 変更ファイル（4ファイル）

- `index.html`
- `sw.js`
- `docs/RELEASE_NOTES.md`
- `docs/RELEASE_NOTE_1.046.582913.md`（新規）
