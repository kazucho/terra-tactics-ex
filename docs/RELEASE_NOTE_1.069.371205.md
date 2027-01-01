# 1.069.371205（2027-01-01、Pickleが修正）

- ベース: `main` の `1705c86ba6cb1b4060e34e5505874f9a1cad93ff`（`1.068.222730`）。先行コミットなし。
- 版メタデータ: `GAME_VERSION = '1.069.371205'`、`BUILD_NO = 1069`、`_I18N_VERSION = '1.069.371205'`、`data/novel_jp.json?v=1.069.371205`、sw.js `CACHE = 'terra-tactics-ex-1.069.371205'`・`BUILD_NO = 1069`（差分は1〜3行目のみ）。
- 検証環境: Node.js 未導入のため **`node --check` は未実施**。Python `quickjs` による構文チェック＋実関数テストで検証。
- 変更ファイル: `index.html`・`sw.js`・`data/str_jp.json`（89キー追加）・`docs/RELEASE_NOTES.md`・`docs/RELEASE_NOTE_1.069.371205.md`。`data/novel_jp.json`・`gallery.html`・`manifest.json`・`original_art/` は不変。

## 1. EXTRAコラボ4作品のSTAGE冒頭掛け合い（新規89キー `s10795`〜`s10883`）

既存の `shingekiWaveLines(ex)`／`trigunWaveLines(ex)` と同じ型で、`extra2GuestSupport()` から呼ぶ4関数を新設した。

| パック | 関数 | 呼び出し条件 | STAGE（waveIndex） |
|---|---|---|---|
| シンフォギア | `symphoWaveLines(ex)` | `ex.gimmick === 'sympho'` | ノイズ襲来／オートスコアラー／パヴァリア光明結社／装者たちとの決戦（4） |
| 転スラ | `tensuraWaveLines(ex)` | `ex.gimmick === 'ranga'` | 魔国の門番／鬼人衆／原初の魔人／暴風竜ヴェルドラ（4） |
| フェアリーテイル | `fairytailWaveLines(ex)` | `ex.gimmick === 'guild'` | 大魔闘演武 Aチーム／Bチーム／最強メンバー（3） |
| まどマギ | `madomagiWaveLines(ex)` | `ex.gimmick === 'timestop'` | 結界の入口／時間停止／魔法少女たち／希望の矢（4） |

- 話者表示: 味方側・非盤上キャラ＝`guestDisplayOf(id)`（コラボスキン常時適用・名前は `tt(g.name)`、dev OFF は `ren` 名）。盤上の敵＝`state.enemies` から `srcId` 一致で引き `iconSrcOf(e)`／`tt(e.name)`。該当の敵が居ない場合は `filter(Boolean)` で行ごと落とす。
- シンフォギア: 既存のエルフナイン案内 `s2579`〜`s2582` を各STAGEの先頭に残し、装者たち（響 n7・翼 p8・クリス p11・マリア p13・調 p7・切歌 p18）と敵（キャロル n16・サンジェルマン n22・プレラーティ f25・装者たちの影）の掛け合いを追加。
- 転スラ: リムル f6・ランガ f2・ベニマル p17・ミリム p4・シオン f5・シュナ n21・ディアブロ n24・ヴェルドラ f11 の各STAGE掛け合い。
- フェアリーテイル: A/Bチームは入場ごとのランダム編成のため、固定話者（ルーシィ f1・ナツ p3・グレイ p9・ウェンディ n6・エルザ p6・カナ p16・ミラジェーン n1・レビィ p15）のギルド掛け合い。最強メンバーの6人（ナツ p3・ルーシィ f1・グレイ p9・エルザ p6・ギルダーツ f3・ジェラール n20）は盤上の敵を E() で拾う。**ナツは `p3`（1.066 で `n19` から移設）で表示**。
- まどマギ: マミ p20・さやか p19・ほむら n4・杏子 p21・まどか p5 の各STAGE掛け合い。
- 台詞の約束: 文末「。」0・メタ語（ターン／WAVE／ボス／ダメージ／HP／ステージ／スキル等）0・機械的な「……」連打0・自己名乗りなし。

## 2. 大魔闘演武の編成・ドロッププール修正（`f4` → `p4`）

- `EXTRA_CATS` の `fairytail` ステージ `pool` に、1.052 のラクサス移設（`f4` タナカ → `p4` ライデン）の取りこぼしで `f4` タナカが残り、`p4` ラクサスが入っていなかったのを `f4` → `p4` に修正（1行）。Aチーム／Bチームのランダム編成とドロップが `p4` ライデン（フェアリーテイルスキン＝ラクサス）になる。
- `GMG_FOE_PROFILE` は `p4` キーを持たないため、`p4` が引かれた場合は既存のフォールバック `{ m: 4, p: 'cross', cd: 2 }` が使われる（`GMG_FOE_PROFILE` の既存キー `n2`（ペルシヴァル）は14人プールに含まれないため未使用のまま。違和感ありと報告）。
- ゲームバランスの値（敵HP/ATK倍率・報酬率）・セーブ形式は不変。
