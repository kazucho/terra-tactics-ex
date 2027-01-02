# リリースノート 1.095（BUILD 1095）— ライデン icon/awIcon 透過化＋修練の素キャラアイコンをドット絵モード対応

- 日付: 2027-01-02
- 版: `1.095.404421`（`BUILD_NO = 1095`）
- 修正: **Pickleが修正**
- 注意: **`node --check` は未実施**（Node.js 未導入・Python `quickjs` で構文＋実関数を検証）
- ベース: `main` の `c1e698e5fd36ac0178f4d25b6d2f3bc5cbdffcc7`（`1.094.883533` 公開コミット）。先行コミットなし・競合なし。

## 概要
2点を修正しました。① ライデン（`p4` / `PRESET_ART.mage_thunder`）の未透過だった `icon`・`awIcon` を、透過済みの `full`・`awFull` から同じ顔アップ画角で切り出した 140×140 RGBA WebP へ差し替え。② `baseIconOf(id)` がドット絵アイコン表示中（`state.dexDotIcon`）に元キャラの `DOT_ART[c.id]` を参照するよう対応（スキンは従来どおり完全無視）。通常バトル・図鑑のスキン表示は不変です。

## 変更点

### 1. `PRESET_ART.mage_thunder`（ライデン `p4`）の `icon` / `awIcon` 透過化

| 項目 | 旧（未透過） | 新（140×140 RGBA WebP） | 元画像（1024×1536 RGBA） | 切り出し範囲（x, y, size） |
|---|---|---|---|---|
| `icon` | `assets/fa2b1288b26ab481.webp`（140×140 RGB・透過0%・背景 `#E8E6F0`） | `assets/166164df7b03ac85.webp` | `full` `assets/386955e119419fc2.webp` | (218, 31, 364) |
| `awIcon` | `assets/18b4ccddad611f6b.webp`（140×140 RGB・透過0%・背景 `#E8E6F0`） | `assets/37e78e69e943fbfb.webp` | `awFull` `assets/c3024225bdd48f9e.webp` | (415, 282, 269) |

- 画角: 旧アイコンを `#E8E6F0` 背景に置いた画像と、透過済み `full` / `awFull` を同じ範囲で切り出して `#E8E6F0` に合成・140×140 へ縮小した画像を比較し、平均絶対差 MAD 1.8（icon）／2.1（awIcon）で旧アイコンと同一画角であることを確認しました。
- エッジ処理: alpha は premultiplied で LANCZOS 縮小。元 `full` / `awFull` の半透過エッジには背景マット（緑）の色残りがあったため、半透過エッジの色は最寄りの不透明（3×3 侵食後の solid）画素から色ブリードして緑フチを除去しました。alpha < 0.012 は 0 に、alpha=0 画素は最寄りの不透明色を保持。
- 透過率（デコード後の実測）:
  - `166164df7b03ac85.webp`（icon・10,154 B）: alpha=0 **52.5%**／半透過 6.2%／不透明 41.3%
  - `37e78e69e943fbfb.webp`（awIcon・10,524 B）: alpha=0 **46.3%**／半透過 5.6%／不透明 48.1%
  - 四隅: 左上・右上・右下が alpha=0、左下は旧アイコン同様にキャラの肩が到達（alpha=255）。最上段は全て透過。
- 旧 `assets/fa2b1288b26ab481.webp`・`assets/18b4ccddad611f6b.webp` はリポジトリから削除せず温存しました（`index.html` からの参照のみ新ハッシュへ差し替え、各1回）。
- `sw.js`: `ASSETS` は manifest 等のみで個別アセットの列挙はなし（`/assets/` は URL 単位のランタイムキャッシュ ＝ 新ハッシュは新 URL のため旧キャッシュの影響なし）。`CACHE` を `terra-tactics-ex-1.095.404421`、`BUILD_NO` を `1095`、1行目コメントを更新。
- 目視確認: 暗背景（`#10101c`・`#1e293b`）／明背景（`#ffffff`・`#E8E6F0`）に新 icon・awIcon を並べたプレビューで、薄白フチ・緑フチ残りなし、白髪の欠けなしを確認（`/workspace/tmp1095_work/img/preview_1095_final.png`）。

### 2. `baseIconOf(id)` の `DOT_ART` 対応（ドット絵モード）

- 1.093 で追加された `baseIconOf(id)` は `PRESET_ART[c.presetArt]` のみ参照していました。`iconSrcOf(c)` と同じドット絵モード判定（`state.dexDotIcon` / `tt_dexdot`）を追加し、ドット絵アイコン表示中は元キャラの `DOT_ART[c.id]` の `evoIcon` → `awIcon` → `icon` を優先して返し、欠けているキーは `PRESET_ART[c.presetArt]` にフォールバックするようにしました。
- スキンは従来どおり完全無視（`state.charSkins`・`SKIN_PACKS`・`DOT_SKIN_ART` は見ない＝元キャラ固定）。`customIconData` は両モードで最優先のままです。
- 覚醒判定は従来どおり `PRESET_ART` の `awFull` 存在＋`disciplineClearedOf`／`_forceAw`、進化判定は `isEvolved(c)`。
- 通常絵モード（`state.dexDotIcon` 偽）では新旧 `baseIconOf` が全125人×5状態×スキン有無で完全一致（挙動不変）。ドット絵モードでも全125人で `DOT_ART` の `evoIcon→awIcon→icon` と一致、`DOT_ART` に無いキャラは `PRESET_ART` へフォールバック。
- 変更は `baseIconOf`（＋契約コメント）のみ。通常バトル・図鑑のスキン表示（`dispName`・`iconSrcOf`・`artEntryOf`・`dotIconOf`・`codexIconSrcOf`・`renderDisciplineList` 等）は一切不変です。
- 補足（今回の依頼範囲外の既知事項）: 修練の影セリフ用 `tIcon`（`disciplineLineSet` / `disciplineLines` / `disciplineDefeatLines`）は従来から `PRESET_ART[c.presetArt]` を直接参照しており、未変更です。

## ファイル

- `index.html`（版メタデータ・`PRESET_ART.mage_thunder`・`baseIconOf`・契約コメント）
- `sw.js`（1〜3行目）
- `assets/166164df7b03ac85.webp`（新規・icon）
- `assets/37e78e69e943fbfb.webp`（新規・awIcon）
- `docs/RELEASE_NOTES.md`（先頭1行追記）
- `docs/RELEASE_NOTE_1.095.404421.md`（新規）
- 不変: `data/str_jp.json`・`data/novel_jp.json`・`gallery.html`・`commands.html`・`manifest.json`

## 検証

- Python `quickjs`: 構文（index.html インライン2本・sw.js・gallery.html）OK、JSONパースOK、`<div>` 426/426（ベース完全一致）、`closeSettings` 不変。
- `baseIconOf` 実関数: 通常モードで旧関数と全125人×5状態×スキン有無 完全一致。ドット絵モードで全125人 `DOT_ART` の `evoIcon→awIcon→icon` 一致。`DOT_ART` に無いキャラ（n9 等）は PRESET フォールバック。個別ケース（p4 通常/覚醒/スキン fairytail あり・なし、s1 進化、p3・s2・n1・f37・k12・x1）OK。
- `renderDisciplineList` 実関数: ドット絵モードで p4 が `DOT_ART[p4].icon`（`b48205259db6915f`）・s1 進化が DOT evoIcon（`19270819076d4d14`）・p3 が DOT icon（`112a322a780c6682`）、通常モードで p4 新 icon（`166164df7b03ac85`）・s1 PRESET evoIcon（`e0b07866dce1b8dd`）・p3 PRESET icon（`429351e7de49dcdc`）。スキン適用中もスキンのドット絵・スキン名は出ず元キャラ固定。
- `iconSrcOf`／`codexIconSrcOf`／`dotIconOf`／`boardIconSrcOf` 実関数: スキン適用中は従来どおりスキン表示（p4＋fairytail は `d2e3989ffff6b2dc`）、スキンなしは新 icon/awIcon（`166164df7b03ac85`／`37e78e69e943fbfb`）を返す。
- 新アセット2枚: 140×140 RGBA WebP、ファイル名＝md5先頭16桁一致、透過率・四隅アルファ確認。
- 結果: **173 OK / 0 NG・RESULT ALL OK**（`node --check` は未実施＝Node.js未導入）
- ログ: `/workspace/tmp1095_work/verify_1095.log`
