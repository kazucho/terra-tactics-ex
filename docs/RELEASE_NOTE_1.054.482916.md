# 1.054.482916（2026-12-31、Pickleが修正）

- ベース: `main` の `a7faee9b33fb6a3f97aa217cecbece858c6fdea5`（1.053.614902）。
- 版メタデータ: `GAME_VERSION = '1.054.482916'`、`BUILD_NO = 1054`、sw.js `CACHE = 'terra-tactics-ex-1.054.482916'`・`BUILD_NO = 1054`。
- 新規アップロード: 透過修正したアイコン21枚（140×140 RGBA WebP）。

## 変更点

### 1. 味方スキン9人の通常アイコン（`icon`）＋覚醒アイコン（`awIcon`）計18枚を作り直し
- 未透過だった18枚を、透過済みの立ち絵（`full` / `awFull`、1024×1536 RGBA）から顔〜胸アップで再クロップし、140×140 RGBA WebP に生成。背景ゴミゼロ・元立ち絵と完全一致。顔比率は既存スキンアイコン（転スラ・トライガン・まどマギ）に揃えた。
- `SHINGEKI_SKIN` の `icon` / `awIcon` の参照ハッシュを新ハッシュへ差し替え（`full` / `awFull` / `cutin` は不変）。

| キャラ | 旧 icon → 新 icon | 旧 awIcon → 新 awIcon | 元立ち絵（full / awFull） |
|---|---|---|---|
| s1 エレン | 10c7f18ebb7a938a → 3dd2e9372e2f6d1e | 36ccb801ad37dedd → 912d3658ff1ecdf1 | fadafd455080890f / 78b2350c8022a4f7 |
| p1 ミカサ | c7adfcac7da1d378 → 0414de5c9fdd6f65 | 8e767827c4be0899 → 755295515a24e5e6 | 11bf430d2dc5d743 / d9858ba309580708 |
| f35 エルヴィン | 901457445e5169b6 → 9f54889062aa399b | 8f2b9b1bbd0a8e1c → 13b56ce130241651 | eb162211099c7806 / 6f6185519063066f |
| s2 リヴァイ | 3c2c133b3a2b1f98 → 84696b7e55fcbb2f | 6b6b899b99f2d59d → d48826e319454a42 | b74ea352eec784cb / 3a5e90fda24616eb |
| s3 アルミン | f6d30e2b78c7b4a5 → 442650a44e48fb7e | 1545a212301f7ce5 → 63ff48476880b63b | 75620775177bbd29 / 23649956b443d8d3 |
| f37 ジャン | dd5f851e1909c7a6 → fc10b0e4ca555d48 | 193c7e7a309c38a1 → eff38a5c04334283 | 6db1b12ba681dce6 / 179c431927384c0a |
| s4 サシャ | af364210479f1783 → 96c998ed4a50d4fc | 8d407fbbb545cfdf → 2fa18fc33970cb4c | f731a343dca98228 / d71b176283f27987 |
| f34 ハンジ | 8a1f060b1f67b463 → c01433e0aae98e0e | 92a11e57f42755b8 → 16468c596dd42ef4 | 816fa5ef051652e1 / a012ef626948989a |
| f33 ライナー | 88291736b89f8dcc → c4868a9ef5c3069d | 0a9ff9511e4cad1a → a2aa484e30603e48 | d237de91119783ee / 1d83113972c00d3a |

### 2. モブ巨人3体のアイコン（`PRESET_ART` の `en_titan_lanky` / `en_titan_bulky` / `en_titan_crawler`）を透過
- 白〜クリーム背景（四隅）をフラッドフィルで透過＋1px 境界のアルファ処理と色デコンタミネーション（白縁防止）。顔や体の明るい部分は穴埋めで保護し、髪や湯気の細い筋は半透過に残した。
- `en_titan_lanky`: `64cd0f1aa1ce7c54` → `fb7abb7c73fee9ec`
- `en_titan_bulky`: `52eb4ce513dca025` → `a4c2821ada0dcbc1`
- `en_titan_crawler`: `1437615c3005340e` → `2fdf111ee10b8403`

### 3. ボス巨人2体のアイコンは点検のみ（変更なし）
- `en_titan_armored`（`3c65a81a897d429d`）・`en_titan_colossal`（`9d26ddd5045c54eb`）は四隅透過済み・ダーク背景で白縁なしを目視確認。アルファ率 67.6% / 50.2% 透過、不透明な白飛び画素は 27 / 2 px のみ（体のハイライト）。差し替え不要。

## 検証

- QuickJS で index.html インライン script 2本＋sw.js を構文チェック OK（`node --check` は Node.js 未導入のため未実施）。
- `index.html` の `<div>` 開閉 428/428 一致。
- `SHINGEKI_SKIN` 9人の `icon` / `awIcon` と敵 `PRESET_ART` 3体の参照が全て新ハッシュ、新ハッシュ21枚すべて `assets/` に実在・140×140 RGBA・四隅の背景透過を確認。
- 全件ダーク背景コンタクトシート目視（白縁・欠け・顔の見切れ・余白ズレなし）。
- 改版は版表記・ハッシュ差し替えのみで、ロジック変更なし。

## 変更ファイル

- `index.html`
- `sw.js`
- `docs/RELEASE_NOTES.md`
- `docs/RELEASE_NOTE_1.054.482916.md`（新規）
- `assets/` 新規21枚（`3dd2e9372e2f6d1e.webp`, `912d3658ff1ecdf1.webp`, `0414de5c9fdd6f65.webp`, `755295515a24e5e6.webp`, `9f54889062aa399b.webp`, `13b56ce130241651.webp`, `84696b7e55fcbb2f.webp`, `d48826e319454a42.webp`, `442650a44e48fb7e.webp`, `63ff48476880b63b.webp`, `fc10b0e4ca555d48.webp`, `eff38a5c04334283.webp`, `96c998ed4a50d4fc.webp`, `2fa18fc33970cb4c.webp`, `c01433e0aae98e0e.webp`, `16468c596dd42ef4.webp`, `c4868a9ef5c3069d.webp`, `a2aa484e30603e48.webp`, `fb7abb7c73fee9ec.webp`, `a4c2821ada0dcbc1.webp`, `2fdf111ee10b8403.webp`）

