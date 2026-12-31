# 1.056.517284（2026-12-31、Pickleが修正）

## 1.056.517284（2026-12-31、Pickleが修正）

- ベース: `main` の `1d893366`（1.055.615204 公開コミットの上に Muse の透過アイコン21枚追加）。先行の版コミットなし・競合なし。
- 版メタデータ: `GAME_VERSION = '1.056.517284'`、`BUILD_NO = 1056`、`_I18N_VERSION = '1.056.517284'`、`data/novel_jp.json?v=1.056.517284`、sw.js `CACHE = 'terra-tactics-ex-1.056.517284'`・`BUILD_NO = 1056`。
- assets 追加6点: スプラッシュ `assets/c90f0d4b78a8ae7f.webp`（756×1344 RGB WebP）、敵5体の透過立ち絵 `assets/90518f9da5af1eea.webp`・`assets/12436239ec820339.webp`・`assets/9428e43ef1699dca.webp`・`assets/61def2fd4ed134b5.webp`・`assets/3f84abf4da4520fe.webp`（いずれも 832×1248 RGBA WebP）。`original_art/` の原画5点は変更なし（原画展用に温存）。
- セーブデータ形式の変更なし。

## 変更点

### 1. 進撃コラボ専用スプラッシュ
- `STAGE_BG_ART.intro_extra2_shingeki` を `assets/c90f0d4b78a8ae7f.webp` へ差し替え（水彩×FFT風の城壁と調査兵団・夕暮れ・蒸気の専用イラスト）。WAVE1スプラッシュ（`extraIntroArtFor`）が新絵を表示する。

### 2. 四つん這いの巨人（`mob_titan3_crawler`）の通常モブ化
- 進撃コラボ全STAGEの `mob_titan3_crawler` から `wanderer: true` を削除（9か所）。放浪者ラベルが消え、`foesAliveCount` の討伐対象に含まれる。
- 敵図鑑 `ENEMY_PROFILES.en_titan_crawler`: 「四つん這いで走り回る巨人。足が速く、真っ先に飛び込んでくる。うなじを挟んで討て。」

### 3. 進化済みキャラ＋スキン時の `effChar(c)` 修正
- `effChar(c)` が進化済みキャラの `title`／`skillName` を進化後の値で上書きしていたのを、スキン（`stageSkinEntryOf`／`skinEntryOf`→`skinValsOf`）適用中はスキン側の値で維持するよう修正（`evoTitleSkillOf(c, e)` を追加）。`job`・`maxHp`・`atk`・`skillPattern` は進化後のまま。
- 例: 進化済み `s1` カイト＋進撃スキン → エレン／駆逐する者／立体機動・回転斬り（`HP/ATK`・`skillPattern` は進化後）。通常スキンへ戻すと 円卓の継承者／聖剣エクスカリバー。
- 進化演出（evoCross）の称号表示も同じ共通口を通す。

### 4. Muse 透過アイコン21枚（`1d893366`）へ差し替え
- `SHINGEKI_SKIN` 9人×`icon`／`awIcon`（18枚）とモブ3体の `PRESET_ART.icon` を `1d893366` の21枚へ差し替え（全21枚 140×140 RGBA・四隅透過を確認）。
- 対応: s1=エレン f0daf34a/f6dcaa42、p1=ミカサ bec179d2/d2fdf116、f35=エルヴィン cab90691/e6538d3f、s2=リヴァイ fa0830a4/7f645aa2、s3=アルミン a5821bfb/2ad4fa6d、f37=ジャン 233e823e/af476b7f、s4=サシャ 931e2933/665dfc82、f34=ハンジ 839e899f/91019995、f33=ライナー 2e9b1604/aa7cad45、モブ細身 6c1d7b5c・太腹 fa3fe8e1・四つん這い 73263e64。

### 5. 超大型巨人・鎧の巨人の2×2表示
- `X_MOBS.boss_armored` に `size: 2` を追加し、STAGE 3 の配置にも `size: 2` を付与（(3,1)〜(4,2) の2×2。モブ巨人・岩・泉と非重複を確認）。
- 超大型巨人（`boss_colossal`）は `size: 2`（STAGE 4 で2×2描画・占有を実ブラウザ確認）。

### 6. 敵5体のカットイン・立ち絵を背景透過WebPへ
- `PRESET_ART.en_titan_lanky/bulky/crawler/armored/colossal.full` を `original_art/original_*.webp` から背景透過の `assets/` WebP 5点へ差し替え（白〜クリーム背景を原画から切り抜き、薄い水彩は半透明・体の芯は不透明、白フリンジ除去済み）。`original_art/` の原画5点は無変更。
