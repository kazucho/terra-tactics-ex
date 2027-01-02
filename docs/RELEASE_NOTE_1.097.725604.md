# リリースノート 1.097（BUILD 1097）— Ch31 の表記・誤字修正3点（古竜の誤字・エルンの外側カギ括弧）

- 日付: 2027-01-02
- 版: `1.097.725604`（`BUILD_NO = 1097`）
- 修正: **Pickleが修正**
- 注意: **`node --check` は未実施**（Node.js 未導入・Python `quickjs` で構文を検証）
- ベース: `main` の `5792f59a48ab0b0c51a96c1e08f396cb108f7f0a`（`1.096.416832` 公開コミット）

## 概要
Ch31 の表記・誤字を3点だけ最小差分で修正しました（セリフ本文の変更は3キーのみ）。

## 変更点
1. `data/str_jp.json` **`s9804`**（Ch31 W4 古竜「崩れを守る古竜」の威圧セリフ）
   - 旧: `「……名モ、罪モ、ココヨリ先へ入れる」`
   - 新: `「……名モ、罪モ、ココヨリ先へ入レヌ」`
   - 「通さない」の意味の「入レヌ」へ修正。
2. `data/str_jp.json` **`s9838`**（Ch31 W5 エルン）
   - 旧: `「ドラン隊長！　俺の帰りは、自分の足で帰ったものです！　隊長が背負わなくていい！」`
   - 新: `ドラン隊長！　俺の帰りは、自分の足で帰ったものです！　隊長が背負わなくていい！`
   - 外側の不要なカギ括弧「」を除去。
3. `data/str_jp.json` **`s9853`**（Ch31 W5 戦闘後のエルン）
   - 旧: `「隊長！　……隊長ー！」`
   - 新: `隊長！　……隊長ー！`
   - 外側の不要なカギ括弧「」を除去。
4. 小説同期: `data/novel_jp.json` と `docs/pincer_tactics_novel_season4.md` の Ch31 古竜セリフ
   - `「……名モ、罪モ、ココヨリ先へ入れる」` → `「……名モ、罪モ、ココヨリ先へ入レヌ」`（小説の会話括弧はそのまま）

## ファイル
- `data/str_jp.json`（3キーのみ変更・キー数不変 10,471）
- `data/novel_jp.json`・`docs/pincer_tactics_novel_season4.md`（Ch31 古竜セリフ1箇所）
- `index.html`（`GAME_VERSION`・`_I18N_VERSION`・`?v=`・`BUILD_NO`）、`sw.js`（1〜3行目）、`docs/RELEASE_NOTES.md`（先頭1行追記）、`docs/RELEASE_NOTE_1.097.725604.md`（新規）

## 検証
- `data/str_jp.json` / `data/novel_jp.json`: JSONパースOK・差分は上記のみ
- Python `quickjs` で `index.html` インラインスクリプト・`sw.js` の構文検査OK
- **`node --check` は未実施**（Node.js 未導入）
