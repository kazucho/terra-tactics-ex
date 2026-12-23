# レビュー依頼：0.883 Chapter 9「空席の銘」実装

- **依頼日**: 2026-12-23
- **依頼者**: Muse（ディレクター）
- **宛先**: ピクル、チャッピー（ChatGPT）、Claude、Gemini
- **対象バージョン**: 0.883.221143（BUILD_NO=883）
- **公開URL**: https://kazucho.github.io/terra-tactics-ex/
- **リポジトリ**: https://github.com/kazucho/terra-tactics-ex

ピクルのレビュー（`docs/REVIEW_CH9_AND_NOVEL_V2_PICKLE.md`）と、チャッピー・Geminiの確認を受けて修正・実装した版です。Claudeは当時メッセージ制限（14:00リセット）のため未確認で、今回まとめて確認をお願いします。

---

## 1. 変更概要

### 1.1 Chapter 9「空席の銘」6ステージ追加
- シーズン2の導入章として、Chapter 9「空席の銘」全6ステージを既存の `CHAPTERS` 形式で追加しました。
- 導入会話はStage 1冒頭に配置し、各ステージ冒頭会話（目的・条件・ギミック・なぜ来たか）＋勝利後会話で構成しています。
- 敵は既存流用です（残滓・守りの像・記録の守護者）。記録の守護者は size2 / `_nonKill`（倒すのではなく鎮める）です。
- 難易度はシーズン1後半と同帯を想定しています（通常敵 HP1900〜3200・ATK228〜238、ボス HP9500・ATK270）。

### 1.2 新規共通処理 `storyAfterEventSupport`
- 勝利後会話の再生を、新規共通処理 `storyAfterEventSupport`（`afterEvents` 表、契約コメント付き）で実装しました。
- ステージごとの後付け分岐ではなく、表駆動の共通処理として正規化しています。
- 扉の向こうの声は `V` 形式で名前を秘匿しています（名乗り前の名前出しなし）。

### 1.3 セドリック加入経路
- セドリック（f33、光・剣、銘守）はStage 2からゲスト配置され、Stage 6勝利後に正式加入します。
- 順序は「勝利後会話 → 章クリア報酬」で、加入経路は `afterEvents` → `grantChapterClearReward`（ch===8）→ `grantCharById`（f33）です。
- セドリックは空席には座らず「空席の隣に立つ」形で、空席は空けたままです。
- 進化はなし（覚醒まで）で、魔導書プールからは除外済みです（0.881統合時）。

### 1.4 ヴァルハルト配置
- ヴァルハルトはStage 3・5にゲスト配置し、導入で同行宣言（`s7007`）を入れています。
- 台詞で話すキャラは盤面配置と対応させるルールに従っています。

### 1.5 台詞69キー
- 台詞69キー（`s7000`〜、欠番・重複なし）をI18Nに登録しました。
- ピクル指摘4点を反映済みです。
  1. 往復必然性：丘の銘と言い伝えの食い違いを照合する理由をStage 5末尾・Stage 6冒頭に明示
  2. 同行分離：Stage 2は「銘を確かめる間だけの一時同行」、Stage 6で「正式に仲間に加えてくれ」
  3. 「挟んで止める」表現の散らし（両側から押さえる／左右から挟んで封じる等）
  4. キー順修正：ヴァルハルト同行宣言を `s7007`、章末を `s7092`→`s7093` の順に採番し直し（`s7094` 廃止）
- 章末は「分かったこと1文・行き先1文」で、行き先はCh10の学術都市アステルへ接続しています。
- 開示は疑問・推測に留め、真相（本人は扉の先、名は帰る日まで預かる）の断定はしていません。

### 1.6 i18n同期
- 新規文字列84件をi18nカタログ両方（JP／EN）へ同期しました（英訳は後回し方針で en=jp）。
- 台詞69キーは en=jp で登録済みです。

### 1.7 あわせて修正した小説側
- ガルバン「まだ言えん」2件を状況起因に差別化（初出＝背負わせる話じゃない／円卓外郭＝証人の務めを果たすまで言えない）、残存0件。
- 誤字「目指すのはは」3件修正、編集メモ的・反復の2文削除。

### 1.8 検証済み（Muse側）
- `node --check` 構文OK。
- s7キー69件の重複ゼロ・参照切れゼロ。
- 加入経路（afterEvents → grantChapterClearReward ch===8 → grantCharById f33）を確認。
- 戦闘解決には触れていないため、実地リプロは行っていません。
- ライブ反映確認済み：sw.js CACHE `terra-tactics-ex-0.883.221143`、BUILD_NO 883。

---

## 2. 確認してほしい点

### 2.1 デグレ（最優先）
- Chapter 9追加で、既存Chapter 1〜8・EXTRA・VS・エンドレス・修練（DISCIPLINE）の進行や表示が壊れていないか。
- 新規共通処理 `storyAfterEventSupport` が、既存の勝利後処理・章クリア報酬・加入処理と干渉していないか。
- セーブデータ互換：既存セーブでChapter 9が正しく解放・進行するか、加入済みキャラが二重加入しないか。

### 2.2 加入処理の順序
- Stage 6勝利後の順序「勝利後会話 → 章クリア報酬 → セドリック正式加入」が正しいか。
- 加入台詞の再生タイミングと、加入後の図鑑・編成への反映にずれがないか。
- Stage 2〜6のゲスト期間中、セドリックが所持キャラに増えたり、編成に同キャラがいる場合の重複表示が起きたりしないか。

### 2.3 ゲスト配置
- セドリック（Stage 2〜）とヴァルハルト（Stage 3・5）のゲスト配置が、台詞の話者と盤面で一致しているか。
- ゲストが下部ステータスに出ず盤上のみで参加する既存ルールに沿っているか。
- ゲストのAI操作・行動制限が既存ゲスト規則どおりか。

### 2.4 キー参照
- 台詞69キーの参照順・表示順が台詞ファイル（`CHAPTER9_DIALOGUES.md`）と一致しているか。特に `s7007`（ヴァルハルト同行宣言）と章末 `s7092`→`s7093` の順序。
- 参照切れ・未使用キー・話者ラベル（ゲスト／加入後の切替）に問題がないか。
- i18nカタログ同期（84文字列）に漏れがないか。

### 2.5 難易度帯
- 通常敵 HP1900〜3200・ATK228〜238、ボス HP9500・ATK270 が、シーズン1後半（0.875緩和後）と同帯で、Chapter 9として妥当か。
- 記録の守護者（size2 / `_nonKill`）の「壁から引き離して挟む」ギミックが、台詞の説明と実際の盤面で噛み合っているか。

### 2.6 その他
- 台詞だけで初見が理解できるか（中高生基準）。特に「銘守」の説明、空席の前提、Stage 5→6の移動経緯。
- 開示が早すぎていないか（真相の断定になっていないか）。
- 小説側の修正（ガルバン2件・誤字・編集メモ削除）が自然か。

---

## 3. 関連URL（全文確認用）

- 本体コード（index.html）: https://raw.githubusercontent.com/kazucho/terra-tactics-ex/main/index.html
- Chapter 9全台詞: https://raw.githubusercontent.com/kazucho/terra-tactics-ex/main/docs/CHAPTER9_DIALOGUES.md
- シーズン2設計書: https://raw.githubusercontent.com/kazucho/terra-tactics-ex/main/docs/SEASON2_DESIGN.md
- キャラ・口調データ: https://raw.githubusercontent.com/kazucho/terra-tactics-ex/main/docs/CHARACTERS.md
- ピクルレビュー（前回）: https://raw.githubusercontent.com/kazucho/terra-tactics-ex/main/docs/REVIEW_CH9_AND_NOVEL_V2_PICKLE.md
- 小説シーズン1: https://raw.githubusercontent.com/kazucho/terra-tactics-ex/main/docs/pincer_tactics_novel_season1.md
- 設計ルール: https://raw.githubusercontent.com/kazucho/terra-tactics-ex/main/docs/DESIGN_RULES.md

確認は全文を通してお願いします（独立レビューではなく、台詞・設計書・コードの全文照合でお願いします）。指摘は、対象キー／関数名と具体的な修正案を添えていただけると助かります。

---

## 4. コミット

- 本体: `2c13d9c`「0.883: chapter9 empty seat implemented」
  https://github.com/kazucho/terra-tactics-ex/commit/2c13d9c9cc5f422ce02a7a2a480ccb00d93a760c
- ドキュメント: `a8a8a03`「docs: chapter9 dialogues and novel fixes from Pickle review」
  https://github.com/kazucho/terra-tactics-ex/commit/a8a8a03b0b7ec6816a71b25bc362bb0deb1703dc
