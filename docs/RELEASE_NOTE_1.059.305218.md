# 1.059.305218（2026-12-31、Pickleが修正）

- ベース: `main` の `faf44ddcc97093dc19a2019a401f9a3b2daab5d6`（`1.058.741952` 公開コミット）。先行コミットなし・競合なし。
- 版メタデータ: `GAME_VERSION = '1.059.305218'`、`BUILD_NO = 1059`、`_I18N_VERSION = '1.059.305218'`、`data/novel_jp.json?v=1.059.305218`、sw.js `CACHE = 'terra-tactics-ex-1.059.305218'`・`BUILD_NO = 1059`（差分は1〜3行目のみ）。
- セーブデータ形式・ゲームロジック・台詞・i18n 辞書の変更なし（画像アセット6枚と `PRESET_ART` の参照先だけの差し替え）。
- 検証: QuickJS により index.html インライン script 2本・sw.js の構文エラー0、`<div>` 開閉 426/426（ベースと完全一致）、1.058 の敵図鑑除外・自動発見補完・gallery 281点、1.057 の進撃多層土壁などが無傷であることを確認。**Node.js 未導入のため `node --check` は未実施。**

## 変更点

### モブ巨人3体の立ち絵・アイコン（計6枚）を再透過

`original_art/` の原画（白背景 RGB 1024×1536、原画展用のため無変更）から背景透過を作り直し、`assets/{md5[:16]}.webp` の新規6枚に差し替えた。旧アセット6枚はリポジトリに温存。

| 敵 | 種類 | 1.058 まで | 1.059 |
|---|---|---|---|
| 細身の巨人 `en_titan_lanky` | full 832×1248 | `assets/90518f9da5af1eea.webp` | `assets/a3b47474dcc5cbda.webp` |
| 細身の巨人 `en_titan_lanky` | icon 140×140 | `assets/6c1d7b5ce8864af0.webp` | `assets/8f82e4125f3a5516.webp` |
| 太腹の巨人 `en_titan_bulky` | full 832×1248 | `assets/12436239ec820339.webp` | `assets/6057c447df45ca76.webp` |
| 太腹の巨人 `en_titan_bulky` | icon 140×140 | `assets/fa3fe8e117e9a2d0.webp` | `assets/dc21df2d252b8994.webp` |
| 四つん這いの巨人 `en_titan_crawler` | full 832×1248 | `assets/9428e43ef1699dca.webp` | `assets/57968e8128c83217.webp` |
| 四つん這いの巨人 `en_titan_crawler` | icon 140×140 | `assets/73263e645829839f.webp` | `assets/956a15966ff48b23.webp` |

#### 作り方（原画 → 透過）
1. 背景色（紙の白）からの色距離を「絵具の濃さ」とし、濃い領域を閉じて体の芯を作る。内側の空気の穴（脚の間・腕と胴の間・腰の下など）は目視で確定したリストで透明のまま残し、肌のハイライトの穴だけを不透明で埋める。
2. 縁に貼り付いた淡い水彩の塊（しぶき・煙のもや）は、空気に接する薄い絵具をたどって削る（peel）。塗りつぶした体の穴は削らない。
3. 体の外の髪・煙の細い線は color-to-alpha（白いほど透明）。半透明部分は白背景色を差し引いて前景色へ戻し、白フリンジを除去。
4. 体に繋がらない孤立ゴミ（lanky 左下の街並み・鳥・飛沫、lanky の脚の間の白い塊）を除去。
5. 紙白のまま残った体の内側の穴（bulky 頭頂の淡い肌など）は周囲の肌色で補完。
6. 1024×1536 → 832×1248 は premultiplied で縮小（ハロー防止）。アイコンは再透過した立ち絵から頭〜肩を 140×140 に切り出し（lanky: 原画 (340,40) 360px 角／bulky: (260,230) 420px 角／crawler: (95,655) 360px 角）。

#### 前後比較（暗い背景 #121622 上、`white_op` = 不透明画素のうち r,g,b>225 の割合）
| 対象 | 1.058 | 1.059 |
|---|---|---|
| lanky full | 7.86% | 0.16% |
| lanky icon | 9.99% | 0.20% |
| bulky full | 0.92% | 0.52% |
| bulky icon | 5.70% | 0.20% |
| crawler full | 1.52% | 0.44% |
| crawler icon | 11.70% | 0.05% |

- 比較画像: `downloads/1059_titan_alpha_before_after.png`（左＝1.058 現行／右＝1.059 新規）。

## ファイル
- `index.html`（版メタデータ＋`PRESET_ART` の6参照）
- `sw.js`（1〜3行目）
- `assets/a3b47474dcc5cbda.webp`・`assets/8f82e4125f3a5516.webp`・`assets/6057c447df45ca76.webp`・`assets/dc21df2d252b8994.webp`・`assets/57968e8128c83217.webp`・`assets/956a15966ff48b23.webp`（新規6枚）
- `docs/RELEASE_NOTES.md`・`docs/RELEASE_NOTE_1.059.305218.md`
