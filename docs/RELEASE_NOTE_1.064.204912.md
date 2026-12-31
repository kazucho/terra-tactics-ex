# 1.064.204912（2026-12-31、Pickleが修正）

- ベース: `main` の `37a0a1097c974bcf370a17ca58c54550e25a0ca8`（`1.063.204617` への Release Note 追記コミット。コード本体は `e452f905ba46f8353ee5fe3ca910e72b4fb7e807`）。先行コミットなし・競合なし。
- 版メタデータ: `GAME_VERSION = '1.064.204912'`、`BUILD_NO = 1064`、`_I18N_VERSION = '1.064.204912'`、`data/novel_jp.json?v=1.064.204912`、sw.js `CACHE = 'terra-tactics-ex-1.064.204912'`・`BUILD_NO = 1064`（差分は1〜3行目のみ）。
- セーブデータ形式・i18n 辞書・ゲームロジック・能力値・台詞の変更なし（UIのボタン1行の削除のみ）。

## 変更点

### ストーリーメニューの「閑話」ボタン削除
- `renderChapterList(season)` の `!season`（SEASON 1〜4 の選択メニュー）に残っていた「閑話（キャンプの夜（章クリア後））」ボタン1行（`<button onclick="openInterludeList()" ...>閑話<span ...>キャンプの夜（章クリア後）</span></button>`）を削除した。1.055 で閑話をノベル目次へ移したときの消し忘れ。
- 該当箇所には経緯コメント1行（`// 1.064 (Pickleが修正): ...`）を残した。
- **未変更**: ノベル目次の閑話（`novelInterludeRowsHtml` の各 Chapter 直下の `閑話「タイトル」` 行）、`openInterludeFromNovel()`、`openInterludeList()` / `renderInterludeList()` / `openInterlude()` などの閑話再生画面（LINEトーク風）・解放判定・既読 `state.interludeSeen`、およびノベル画面のすべての導線。SEASON 1〜4 ボタンと back ボタン、Chapter 一覧、ゲームロジック・台詞・i18n・セーブは不変。

### 検証
- QuickJS により `index.html` インライン script 2本・`sw.js` の構文エラー0。
- `<div>` 開閉 426/426（ベース完全一致）。
- QuickJS 実関数テスト: `renderChapterList(null)`（SEASON 選択）の描画出力に `openInterludeList` / `閑話` / `キャンプの夜` が含まれないこと、SEASON 1〜4 の4ボタンと back ボタン・`renderChapterList(1)` の Chapter 一覧がベースと同一であること、`novelInterludeRowsHtml` / `openInterludeFromNovel` / `openInterludeList` がベースと完全一致で維持されていることを確認。
- 逆変換（版メタ5行・ボタン行の復元・コメント除去）すると base の index.html と完全一致（変更はボタン1行の削除と版メタのみ）。
- **Node.js 未導入のため `node --check` は未実施。**
