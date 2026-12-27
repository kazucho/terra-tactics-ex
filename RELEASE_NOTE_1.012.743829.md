# Release Note: v1.012.743829

## devモード限定「Commands」全コマンドリファレンスページ（Pickleが修正）

dev モード（`state.devNames === true`）のときだけトップページに現れる「Commands」リンクと、Settings のコード入力で使える全コマンドを実データからまとめた静的ページ `commands.html` を追加した。

### 1. トップページの「Commands」リンク（index.html）

- `#title-screen` の「official site」リンクの隣に `<a id="commands-link" href="commands.html" target="_blank" rel="noopener">Commands</a>` を追加（初期状態は `hidden` クラス付き）。
- 共通関数 `refreshCommandsLink()` を新設し、`state.devNames === true` のときだけ `hidden` を外す（OFF では `hidden` を付ける）。要素が無い環境でも例外を出さない。
- 呼び出し：`applyDevNames()` の末尾（`loadPartyFromStorage`・`applyModeQuery`・`toggleDevNames` のすべての名前モード切替を通る）と `initGame()` 末尾。
- 既存の `<p class="mt-4 text-center">` の中に `<a>` を1つ足しただけで、`<body>` 内の `<div>` 開閉は 402/402 のまま。`closeSettings()` の「閉じる」ボタンも無傷。

### 2. 全コマンドリファレンスページ（commands.html・新規）

- ダーク系1カラムの静的HTML（外部CSS・画像なし、スマホ幅対応）。上部に「← ゲームに戻る」（`index.html`）。
- 収録内容は v1011 の `index.html` の `applyCode()`・`CODE_GRANTS`・図鑑名前欄 `updateCharField()` を実データで全件確認して作成：
  - **基本・救済・モードコマンド**（9項目）：`ALL`（引数なし＝全キャラ取得／引数あり＝所持キャラのみレベル増減・固定・`dis`）／`chN`／`dev`／数字のみ（先頭キャラのレベル）／キャラ名のみ（取得）／スキンパック6種（`シンフォギア`／`聖歌戦記`、`このすば`／`祝福の世界`、`フェアリーテイル`／`妖精の翼`、`転スラ`／`魔物の国`、`トライガン`／`砂塵の銃士`、`まどマギ`／`魔法少女`）／15パズルコード（`とくれせんたぼーび`／`とくせれんたぼーび`）／`リセット`・`reset`。
  - **キャラ名コマンド**（2系統）：Settings のコード入力で `キャラ名 [+N|-N|N] [dis]`（例: `モルガナ +6 dis`、`カイト 30`、`フリーレン +3`、空白なしの `キャラ名30` も可）／図鑑の名前変更欄で使える `[+N|-N|N] [dis]`（数字と `dis` だけ、名前は変えない）。
  - **隠しキャラ／個別コード**：`CODE_GRANTS` 全51件を「コード名・対応キャラID・表示名（通常）・原作名（dev ON）」の表で収録。

### 3. バージョン

- `index.html`: `GAME_VERSION = '1.012.743829'`、`BUILD_NO = 1012`
- `sw.js`: `CACHE = 'terra-tactics-ex-1.012.743829'`、`BUILD_NO = 1012`

### 4. 検証（Python + QuickJS）

- 静的検証: `<body>` 内 `<div>` 開閉 402/402（v1011 と同数）／`closeSettings()` の「閉じる」ボタン健在／`GAME_VERSION`・`BUILD_NO`・`CACHE` 一致／新規の `data:image/` 埋め込みなし（v1011 と同数1件・`formation-start-btn` のみ）／JS 括弧残り0／QuickJS で全インラインスクリプトの `new Function` パース成功／`commands.html` に `CODE_GRANTS` 全51件のコードと `chN`・`ALL`・`dev`・キャラ名コマンドが載っていることを確認／追加した文言・新リリースノートの禁忌語検査 0件。
- QuickJS 単体テスト（実 `refreshCommandsLink()`・実 `applyDevNames()` 使用）: `state.devNames === true` で `#commands-link` の `hidden` が外れて表示、`false` で `hidden` が付いて非表示になること。`applyDevNames(true)` / `applyDevNames(false)` 経由でも同じ切替になること。要素が無い環境でも例外なく返ること。
- ※環境に Node.js がないため `node --check` は未実施（代わりに QuickJS 構文検査と動作テストを実施）。
