# PINCER TACTICS 全員原画化 制作台帳（2026-12-30）

## 前提・決定（ユーザー許可済み）
- 全員原画化する。出来たら1人づつ見せる。許可無くても制作は進めてよい。
- 画風：天野喜孝風・水彩原画。立ち絵を参照に渡し、顔・髪型・衣装・武器を改編しない。
- ファイル名：`original_<コード>_<presetArt名>.webp`（例 `original_p1_knight.webp`。バルガスは例示どおり `original_p1_vargas.webp` でも可、統一するなら前者）。
- 原画展はサイトとして上げ、トップページからリンクする。小説挿し絵へも同じ原画を差し込む。
- スキン（水着10人 f9,f10,f12〜f19）は対象外。

## 件数の実測（要確認）
- ゲーム本体のキャラ定義は126エントリ。水着スキン10人を除くと116人。
- 依頼文の「ロスター124人（スキン以外）」とは数が合わない。124は旧ロスター数（f33〜f36追加前後）の可能性があり、本台帳は実測116人＋NPCエルン1人で作った。
- 既存原画あり（済み印）：17人。未制作：99人。
- 立ち絵参照は全員分あり（PRESET_ARTのハッシュ名アセット122人分＋current_art 4人分、実ファイル存在を確認）。参照なしは0人。

## NPC（ロスター外）
| 順 | コード | 名前 | 立ち絵参照 | 原画ファイル名 | 状態 |
|---|---|---|---|---|---|
| - | eln | エルン | segen-work/doran_art/media-generation-16-0-e005f126-1161-4109-a5af-c325b396db19.webp（立ち絵・緑背景） | original_eln.webp | 済（原画 segen-work/doran_art/media-generation-rpg-20-0-61d44ca0-693f-4e82-9cf7-4cc6965614f4.webp、GitHub docs/original_art/ へPush済み） |

## 制作順と台帳（主要→加入順→残り）
主要＝初期4人・バルガス・モルガナ・ヴァルハルト・ガルバン・双星・ペルシヴァル。加入順＝Ch2ガルバン〜Ch15名なしの射手。残りは図鑑順（ROSTER_ORDER、f20〜f25は末尾）。

| 順 | コード | 名前 | 立ち絵参照（presetArt） | 原画ファイル名 | 状態 |
|---:|---|---|---|---|---|
| 1 | s1 | カイト | terra-tactics-publish/assets/4a3bac6b9352c603.webp（rookie_warrior） | original_s1_rookie_warrior.webp | 済・試作（original_art_trial/media-generation-0-ee644468-9513-431e-baa8-d82512951b4e.webp） |
| 2 | s2 | スズ | terra-tactics-publish/assets/ca5d8d3f6801ccba.webp（rookie_scout） | original_s2_rookie_scout.webp | 済・試作（original_art_trial/media-generation-0-8b974069-3ada-4256-ac3b-f10d800011f8.webp） |
| 3 | s3 | ミリア | terra-tactics-publish/assets/27e8e5c7eeadef07.webp（rookie_healer） | original_s3_rookie_healer.webp | 済・試作（original_art_trial/media-generation-0-d72bc21a-c5c5-4534-bfad-b7a652109a76.webp） |
| 4 | s4 | レン | terra-tactics-publish/assets/a354e03705e89515.webp（rookie_archer） | original_s4_rookie_archer.webp | 済・試作（original_art_trial/media-generation-0-6f00aace-86a6-40ec-94bc-53269459866a.webp） |
| 5 | p1 | バルガス | terra-tactics-assets/current_art/knight_full.webp（knight） | original_p1_knight.webp | 済（実原画 user/files/1000002018_0_5ucg.png 1112x1992＋顔492） |
| 6 | n4 | モルガナ | terra-tactics-publish/assets/18a333f7a45db6a9.webp（blackmage） | original_n4_blackmage.webp | 原画あり・小（morgana_redo/original/morgana_full_original_v826.webp 268x520、水彩大判は未） |
| 7 | f11 | ヴァルハルト | terra-tactics-publish/assets/5942a367f8e4a653.webp（valhart） | original_f11_valhart.webp | 未 |
| 8 | f26 | ガルバン | terra-tactics-publish/assets/d2adbb5c41ef4f7f.webp（galban） | original_f26_galban.webp | 済（galban_full_remake/final/galban_genga_keyed.png） |
| 9 | f30 | ランスロット | terra-tactics-publish/assets/a6225b2af5b4968e.webp（lancelot） | original_f30_lancelot.webp | 済（ch6_art/lancelot_original.png） |
| 10 | f31 | ガウェイン | terra-tactics-publish/assets/fa1941173b3249f6.webp（gawain） | original_f31_gawain.webp | 済（ch6_art/gawain_original.png） |
| 11 | n2 | ペルシヴァル | terra-tactics-publish/assets/c3311029d992e31f.webp（lancer） | original_n2_lancer.webp | 済・進化原画（ch6_art/percival_evo_original.png、通常形態は要確認） |
| 12 | f27 | ナギ | terra-tactics-publish/assets/f15eaa6fbe580e76.webp（nagi） | original_f27_nagi.webp | 未 |
| 13 | f28 | セレス | terra-tactics-publish/assets/d643b2277a983ae2.webp（celes） | original_f28_celes.webp | 未 |
| 14 | f29 | レイヴン | terra-tactics-publish/assets/e23c156d03eecffb.webp（raven） | original_f29_raven.webp | 未 |
| 15 | f32 | ミオ | terra-tactics-publish/assets/f66c49344e660d2d.webp（mio） | original_f32_mio.webp | 済（ch7_art/joiner_original/joiner_original.png） |
| 16 | f33 | セドリック | terra-tactics-publish/assets/86c0848c75c8937f.webp（cedric） | original_f33_cedric.webp | 済（ch9_art/joiner_original/ 2点） |
| 17 | f34 | テッサ | terra-tactics-publish/assets/60aea102135a34f7.webp（tessa） | original_f34_tessa.webp | 済（season2_art/tessa_original/） |
| 18 | f35 | ヒルダ | terra-tactics-publish/assets/ac115704893bbe8f.webp（hilda） | original_f35_hilda.webp | 済（season2_art/hilda_original/ 2点） |
| 19 | f36 | 名なしの射手 | terra-tactics-publish/assets/868e5c59f2bdd05c.webp（namelessarcher） | original_f36_namelessarcher.webp | 済（season2_art/archer_original/） |
| 20 | p2 | リィン | terra-tactics-assets/current_art/scout_full.webp（scout） | original_p2_scout.webp | 未 |
| 21 | p6 | ガレン | terra-tactics-publish/assets/787afabb1e5f27f5.webp（warrior） | original_p6_warrior.webp | 未 |
| 22 | p7 | シノブ | terra-tactics-publish/assets/0bbede5c726135e0.webp（ninja） | original_p7_ninja.webp | 未 |
| 23 | p8 | ムサシ | terra-tactics-publish/assets/0dc57df74c67a411.webp（samurai） | original_p8_samurai.webp | 未 |
| 24 | p17 | コジロウ | terra-tactics-publish/assets/6c4e3dea5452351a.webp（kojiro） | original_p17_kojiro.webp | 未 |
| 25 | p18 | セリナ | terra-tactics-publish/assets/743f23c7aedbe034.webp（serina） | original_p18_serina.webp | 未 |
| 26 | p19 | アオイ | terra-tactics-publish/assets/e93286feac854284.webp（aoi） | original_p19_aoi.webp | 未 |
| 27 | p20 | レイラ | terra-tactics-publish/assets/a2e5919bad0e262b.webp（leila） | original_p20_leila.webp | 未 |
| 28 | p21 | ホノカ | terra-tactics-publish/assets/d5aeac7ce3d80799.webp（honoka） | original_p21_honoka.webp | 未 |
| 29 | p11 | ロビン | terra-tactics-publish/assets/0308bdaa87e69ce0.webp（ranger） | original_p11_ranger.webp | 未 |
| 30 | p13 | ロラン | terra-tactics-publish/assets/07cbf5851a0322c6.webp（cavalry） | original_p13_cavalry.webp | 未 |
| 31 | n3 | カイン | terra-tactics-publish/assets/d1b1cefaf1f6c28b.webp（darkknight） | original_n3_darkknight.webp | 未 |
| 32 | n5 | ユーリ | terra-tactics-publish/assets/6bada11da0065d86.webp（archer） | original_n5_archer.webp | 未 |
| 33 | n7 | サクラ | terra-tactics-publish/assets/96c1d764a2785b47.webp（monk） | original_n7_monk.webp | 未 |
| 34 | n32 | ケヤキ | terra-tactics-publish/assets/7480a912dd24fd79.webp（karatemaster） | original_n32_karatemaster.webp | 未 |
| 35 | n8 | セラ | terra-tactics-publish/assets/4202d9f56a8d07b6.webp（paladin） | original_n8_paladin.webp | 未 |
| 36 | n9 | リュカ | terra-tactics-publish/assets/78686cdadd049061.webp（dragoon） | original_n9_dragoon.webp | 未 |
| 37 | n11 | ボルグ | terra-tactics-publish/assets/c21644a8413d4796.webp（dwarf） | original_n11_dwarf.webp | 未 |
| 38 | n18 | オヤビン | terra-tactics-publish/assets/8c19c1c6352fa540.webp（thief） | original_n18_thief.webp | 未 |
| 39 | n19 | リー・ファン | terra-tactics-publish/assets/b36ea941dde5c5a3.webp（brawler） | original_n19_brawler.webp | 未 |
| 40 | n20 | ジークフリート | terra-tactics-publish/assets/b6469a5a9c02ff87.webp（dragonslayer） | original_n20_dragonslayer.webp | 未 |
| 41 | p3 | イグニス | terra-tactics-assets/current_art/mage_fire_full.webp（mage_fire） | original_p3_mage_fire.webp | 済（ignis_raiden_original/ignis_original_watercolor.webp） |
| 42 | p4 | ライデン | terra-tactics-assets/current_art/mage_thunder_full.webp（mage_thunder） | original_p4_mage_thunder.webp | 済（ignis_raiden_original/raiden_original_watercolor.webp） |
| 43 | p5 | セシル | terra-tactics-publish/assets/53521f383bca11b8.webp（healer） | original_p5_healer.webp | 未 |
| 44 | p9 | フロスト | terra-tactics-publish/assets/a5d71e4d3c96791f.webp（mage_ice） | original_p9_mage_ice.webp | 未 |
| 45 | p10 | シルフィエット | terra-tactics-publish/assets/f626fddf8ec37a90.webp（mage_wind） | original_p10_mage_wind.webp | 未 |
| 46 | p15 | ペトラ | terra-tactics-publish/assets/bc78b3aa86925a23.webp（mage_earth） | original_p15_mage_earth.webp | 未 |
| 47 | n6 | ティア | terra-tactics-publish/assets/e24ef1a0ef0e60ad.webp（timemage） | original_n6_timemage.webp | 未 |
| 48 | n10 | ミコト | terra-tactics-publish/assets/a5685cfe5266cace.webp（summoner） | original_n10_summoner.webp | 未 |
| 49 | k10 | ロゼッタ | terra-tactics-publish/assets/af41cfca49dd73ab.webp（whitemage） | original_k10_whitemage.webp | 未 |
| 50 | n12 | ミズハ | terra-tactics-publish/assets/e357c5dc9e4c971f.webp（geomancer） | original_n12_geomancer.webp | 未 |
| 51 | n14 | ノクス | terra-tactics-publish/assets/b5b577a032f332f7.webp（warper） | original_n14_warper.webp | 未 |
| 52 | n15 | リリム | terra-tactics-publish/assets/3663523f448130c7.webp（necromancer） | original_n15_necromancer.webp | 未 |
| 53 | n16 | プリム | terra-tactics-publish/assets/a413490c76cad203.webp（alchemist） | original_n16_alchemist.webp | 未 |
| 54 | n22 | ノア | terra-tactics-publish/assets/918bf22635e3cbab.webp（gravitymage） | original_n22_gravitymage.webp | 未 |
| 55 | n24 | ヴェル | terra-tactics-publish/assets/914e481405d9a5aa.webp（soulguide） | original_n24_soulguide.webp | 未 |
| 56 | n25 | ニクス／サラ | terra-tactics-publish/assets/f260e4ec7ffb173a.webp（twinmage） | original_n25_twinmage.webp | 未 |
| 57 | n26 | ノワール | terra-tactics-publish/assets/899bf8dc4f147b9e.webp（dollmaker） | original_n26_dollmaker.webp | 未 |
| 58 | n27 | ダンテ／ルーチェ | terra-tactics-publish/assets/143d48846f5499a1.webp（lovers） | original_n27_lovers.webp | 未 |
| 59 | p12 | リュート | terra-tactics-publish/assets/a2ed884e82b35b3a.webp（bard） | original_p12_bard.webp | 未 |
| 60 | n1 | ライラ | terra-tactics-publish/assets/431428669c5353f1.webp（dancer） | original_n1_dancer.webp | 未 |
| 61 | n13 | ゲンマ | terra-tactics-publish/assets/66722a8b70469350.webp（karakuri） | original_n13_karakuri.webp | 未 |
| 62 | n17 | ミレーユ | terra-tactics-publish/assets/8f766561a8eaa730.webp（orator） | original_n17_orator.webp | 未 |
| 63 | n21 | ルアナ | terra-tactics-publish/assets/d1d1a8d45b1091f1.webp（pharmacist） | original_n21_pharmacist.webp | 未 |
| 64 | p14 | 幼バルガス | terra-tactics-publish/assets/98e6930fcb84a3e9.webp（youngknight） | original_p14_youngknight.webp | 未 |
| 65 | n23 | 幼モルガナ | terra-tactics-publish/assets/60c64947293a6529.webp（youngmorgana） | original_n23_youngmorgana.webp | 未 |
| 66 | n28 | 幼リリム | terra-tactics-publish/assets/de4b31e61514166f.webp（youngnecro） | original_n28_youngnecro.webp | 未 |
| 67 | n29 | 幼ミコト | terra-tactics-publish/assets/2a7ea070ed182251.webp（youngshrine） | original_n29_youngshrine.webp | 未 |
| 68 | n30 | 幼ティア | terra-tactics-publish/assets/00fb9a2489393b1f.webp（apprenticetimemage） | original_n30_apprenticetimemage.webp | 未 |
| 69 | f1 | リエル | terra-tactics-publish/assets/459f2fde3fbf1c24.webp（espercaller） | original_f1_espercaller.webp | 未 |
| 70 | f2 | フェンリル | terra-tactics-publish/assets/9f8126b2612ae95b.webp（holybeast） | original_f2_holybeast.webp | 未 |
| 71 | f3 | ガルフ | terra-tactics-publish/assets/454b6213e14a33a7.webp（berserker） | original_f3_berserker.webp | 未 |
| 72 | f5 | ユウギリ | terra-tactics-publish/assets/326c2a5c6f7a6efc.webp（oiran） | original_f5_oiran.webp | 未 |
| 73 | f6 | ミミル | terra-tactics-publish/assets/b33d769b6fdeef59.webp（copycat） | original_f6_copycat.webp | 未 |
| 74 | f7 | クロ | terra-tactics-publish/assets/c1807ab379120712.webp（blackcat） | original_f7_blackcat.webp | 未 |
| 75 | f8 | ホーク | terra-tactics-publish/assets/ff2ebacaab92eb25.webp（bountyhunter） | original_f8_bountyhunter.webp | 未 |
| 76 | n31 | レオナール | terra-tactics-publish/assets/7d853917b90ce2c0.webp（redmage） | original_n31_redmage.webp | 未 |
| 77 | k8 | ジョニー | terra-tactics-publish/assets/a957c5f927f10128.webp（salaryman） | original_k8_salaryman.webp | 未 |
| 78 | f4 | タナカ | terra-tactics-publish/assets/675582bae26817eb.webp（tourist） | original_f4_tourist.webp | 未 |
| 79 | k9 | レイ | terra-tactics-publish/assets/66978f8db9a2d2e2.webp（developer） | original_k9_developer.webp | 未 |
| 80 | p16 | リオ | terra-tactics-publish/assets/e800d3d02aa2871d.webp（gambler） | original_p16_gambler.webp | 未 |
| 81 | k1 | ロドリック | terra-tactics-publish/assets/b234f6f8b019355b.webp（rudy） | original_k1_rudy.webp | 未 |
| 82 | k2 | セヴェリン | terra-tactics-publish/assets/1097a0a6722df4be.webp（kris） | original_k2_kris.webp | 未 |
| 83 | k3 | ダリオン | terra-tactics-publish/assets/557e0dc925a5ce32.webp（dellons） | original_k3_dellons.webp | 未 |
| 84 | k4 | スヴェン | terra-tactics-publish/assets/fec8da84d735e2d0.webp（spike） | original_k4_spike.webp | 未 |
| 85 | k5 | ドレイク | terra-tactics-publish/assets/c6b3586dc44699bb.webp（jave） | original_k5_jave.webp | 未 |
| 86 | k6 | セラフィナ | terra-tactics-publish/assets/e2a9768e886bf027.webp（rachel） | original_k6_rachel.webp | 未 |
| 87 | k7 | アストリッド | terra-tactics-publish/assets/1d1526be7c18c299.webp（eileene） | original_k7_eileene.webp | 未 |
| 88 | k11 | リーゼロッテ | terra-tactics-publish/assets/90ff0d0d00d218d1.webp（archmage） | original_k11_archmage.webp | 未 |
| 89 | k12 | エルフリーデ | terra-tactics-publish/assets/a25c19e8e0b63220.webp（frieren） | original_k12_frieren.webp | 未 |
| 90 | k13 | ヴィオラ | terra-tactics-publish/assets/6f081b21dc18443b.webp（fern） | original_k13_fern.webp | 未 |
| 91 | k14 | ブルーノ | terra-tactics-publish/assets/41520341eabaf3d8.webp（stark） | original_k14_stark.webp | 未 |
| 92 | k15 | クレメンス | terra-tactics-publish/assets/831c56332babbfda.webp（sein） | original_k15_sein.webp | 未 |
| 93 | k16 | アーデル | terra-tactics-publish/assets/91291a9b03c0d826.webp（himmel） | original_k16_himmel.webp | 未 |
| 94 | k17 | ゴットハルト | terra-tactics-publish/assets/06c9030f0ca6f652.webp（heiter） | original_k17_heiter.webp | 未 |
| 95 | k18 | ドラン | terra-tactics-publish/assets/4153438d58271e22.webp（eisen） | original_k18_eisen.webp | 未 |
| 96 | k19 | リリス | terra-tactics-publish/assets/3426a6150b1e2db2.webp（aura） | original_k19_aura.webp | 未 |
| 97 | k20 | ルクレツィア | terra-tactics-publish/assets/9e3613c17930093e.webp（ubel） | original_k20_ubel.webp | 未 |
| 98 | k21 | コンラート | terra-tactics-publish/assets/c446290af41a7c22.webp（denken） | original_k21_denken.webp | 未 |
| 99 | k22 | アマーリエ | terra-tactics-publish/assets/99a58e3b3709a6d7.webp（methode） | original_k22_methode.webp | 未 |
| 100 | k23 | エルンスト | terra-tactics-publish/assets/18b8704cd275090c.webp（genau） | original_k23_genau.webp | 未 |
| 101 | k24 | マルガレーテ | terra-tactics-publish/assets/65598cd4b766cb48.webp（sense） | original_k24_sense.webp | 未 |
| 102 | k25 | カスパール | terra-tactics-publish/assets/8d6c983967754758.webp（luntz） | original_k25_luntz.webp | 未 |
| 103 | x1 | フィン | terra-tactics-publish/assets/82105b94eb2cdb7b.webp（sinwrath） | original_x1_sinwrath.webp | 未 |
| 104 | x2 | ヴェイン | terra-tactics-publish/assets/f0db7fab4bdc398e.webp（singreed） | original_x2_singreed.webp | 未 |
| 105 | x3 | ハール | terra-tactics-publish/assets/a54a377ce7d6e810.webp（sinsloth） | original_x3_sinsloth.webp | 未 |
| 106 | x4 | ドルカ | terra-tactics-publish/assets/516a1fee290a90d8.webp（sinenvy） | original_x4_sinenvy.webp | 未 |
| 107 | x5 | ゴーシュ | terra-tactics-publish/assets/f2749d1c06a5bb09.webp（sinlust） | original_x5_sinlust.webp | 未 |
| 108 | x6 | エルマ | terra-tactics-publish/assets/4ffd6aadb0495fe2.webp（singlut） | original_x6_singlut.webp | 未 |
| 109 | x7 | エスカル | terra-tactics-publish/assets/7e34a0cbc5382b4f.webp（sinpride） | original_x7_sinpride.webp | 未 |
| 110 | x8 | リオーネ | terra-tactics-publish/assets/7e786ace1be3e62d.webp（elizabeth） | original_x8_elizabeth.webp | 未 |
| 111 | f20 | レイア | terra-tactics-publish/assets/ed303283552f15db.webp（leia） | original_f20_leia.webp | 未 |
| 112 | f21 | ファラ | terra-tactics-publish/assets/a9657c22baf938ca.webp（phara） | original_f21_phara.webp | 未 |
| 113 | f22 | ミカ | terra-tactics-publish/assets/d2b6df0073e5c7c0.webp（mika） | original_f22_mika.webp | 未 |
| 114 | f23 | ガリィ | terra-tactics-publish/assets/49472c11141658ae.webp（garie） | original_f23_garie.webp | 未 |
| 115 | f24 | カリオストロ | terra-tactics-publish/assets/741ded1536ed4de9.webp（cagliostro） | original_f24_cagliostro.webp | 未 |
| 116 | f25 | プレラーティ | terra-tactics-publish/assets/e73d382dc445f6dc.webp（prelati） | original_f25_prelati.webp | 未 |

## 対象外（スキン）
f9 水着バルガス, f10 水着プリム, f12 水着リリム, f13 水着ミコト, f14 水着ティア, f15 水着モルガナ, f16 水着シノブ, f17 水着セラ, f18 水着セシル, f19 水着ノワール

## 備考
- 間違いドラン原画（segen-work/doran_art/media-generation-rpg-40-0-c3069968-5be3-4b16-9535-8cff866375e5.webp）はガルバンっぽい／鉄狼の仲間として転用候補。台帳の済みには数えていない。
- セラっぽいバルガス習作（segen-work/doran_art/media-generation-rpg-20-3-4-20-0-3d88fb23-9523-4d96-a20c-09ee7d745035.webp）は n8 セラの原画候補として転用可。済みには数えていない。
- 円卓集合原画（ch6_art/roundtable_original.png）とSEASON2原画シートは個人原画ではないため済みに数えていない。
- 伝説・コラボ（k/x系）は会話では実名で呼ぶ。台帳の名前はゲーム内表示名。

## 追記（2026-12-30）：水着スキン10人・進化形態13人
ユーザー指示「ズレが無いように、スキン系の皆もまとめてやっておいて」により対象へ追加。参照は terra-tactics-publish/index.html のキャラ定義 presetArt と PRESET_ART（水着＝full、進化＝evoFull）から抽出し、全23点の実ファイル存在を確認済み。原画ファイル名は original_<コード>_<preset>_swim.webp / original_<コード>_<preset>_evo.webp。進化形態は EVOLUTIONS 定義の13人（s1〜s4、p1、f11、f26〜f31、n2）が全員。

### 水着スキン10人
| コード | 名前 | 立ち絵参照（presetArt） | 原画ファイル名 | 状態 |
|---|---|---|---|---|
| f9 | 水着バルガス | terra-tactics-publish/assets/607cf067b5fbbe38.webp（swimknight） | original_f9_swimknight_swim.webp | 未 |
| f10 | 水着プリム | terra-tactics-publish/assets/030cb9a6390ca21f.webp（fireworker） | original_f10_fireworker_swim.webp | 未 |
| f12 | 水着リリム | terra-tactics-publish/assets/cb495308ea034348.webp（swimnecro） | original_f12_swimnecro_swim.webp | 未 |
| f13 | 水着ミコト | terra-tactics-publish/assets/aa33b8414c1c24d6.webp（swimshrine） | original_f13_swimshrine_swim.webp | 未 |
| f14 | 水着ティア | terra-tactics-publish/assets/33d66430d0b3f743.webp（swimtia） | original_f14_swimtia_swim.webp | 未 |
| f15 | 水着モルガナ | terra-tactics-publish/assets/f2c449929e10c00b.webp（swimmorgana） | original_f15_swimmorgana_swim.webp | 未 |
| f16 | 水着シノブ | terra-tactics-publish/assets/092d182bd94790d7.webp（swimninja） | original_f16_swimninja_swim.webp | 未 |
| f17 | 水着セラ | terra-tactics-publish/assets/b1feb813b305b54e.webp（swimhealer） | original_f17_swimhealer_swim.webp | 未 |
| f18 | 水着セシル | terra-tactics-publish/assets/50bfb05910f31a57.webp（swimcecil） | original_f18_swimcecil_swim.webp | 未 |
| f19 | 水着ノワール | terra-tactics-publish/assets/c3292a07494ef08e.webp（swimnoir） | original_f19_swimnoir_swim.webp | 未 |

### 進化形態13人
| コード | 名前（進化称号） | 立ち絵参照（evoFull） | 原画ファイル名 | 状態 |
|---|---|---|---|---|
| s1 | カイト（円卓の継承者） | terra-tactics-publish/assets/bf0664bd586a624d.webp（rookie_warrior） | original_s1_rookie_warrior_evo.webp | 済・試作（水彩版、要天野寄せ確認） |
| s2 | スズ（風霊に愛されし斥候） | terra-tactics-publish/assets/0896b234ad32d7d1.webp（rookie_scout） | original_s2_rookie_scout_evo.webp | 済・試作（同上） |
| s3 | ミリア（聖堂騎士団の大神官長） | terra-tactics-publish/assets/ad450689ba8abf3f.webp（rookie_healer） | original_s3_rookie_healer_evo.webp | 済・試作（同上） |
| s4 | レン（攻撃部隊の最高指揮官） | terra-tactics-publish/assets/d2413ba70d33d52a.webp（rookie_archer） | original_s4_rookie_archer_evo.webp | 済・試作（同上） |
| p1 | バルガス（刹那の剣姫） | terra-tactics-publish/assets/531623c788396e7a.webp（knight） | original_p1_knight_evo.webp | 未 |
| f11 | ヴァルハルト（若き緋の竜騎士） | terra-tactics-publish/assets/c484fd29f4823381.webp（valhart） | original_f11_valhart_evo.webp | 未 |
| f26 | ガルバン（雷翼の竜騎士団長） | terra-tactics-publish/assets/3081420b268534b6.webp（galban） | original_f26_galban_evo.webp | 未 |
| f27 | ナギ（竜墓の巫女・凪） | terra-tactics-publish/assets/a15a17de0eae8b5d.webp（nagi） | original_f27_nagi_evo.webp | 未 |
| f28 | セレス（復興騎士・暁） | terra-tactics-publish/assets/ed6c05b4a8aa0c01.webp（celes） | original_f28_celes_evo.webp | 未 |
| f29 | レイヴン（楔の守り手・騎士） | terra-tactics-publish/assets/442832d8d533e26b.webp（raven） | original_f29_raven_evo.webp | 未 |
| n2 | ペルシヴァル（雷槍の聖杯騎士） | terra-tactics-publish/assets/0c45b9e914bb449d.webp（lancer） | original_n2_lancer_evo.webp | 済（ch6_art/percival_evo_original.png） |
| f30 | ランスロット（折れぬ剣の湖騎士） | terra-tactics-publish/assets/42bb009bab0364d6.webp（lancelot） | original_f30_lancelot_evo.webp | 未 |
| f31 | ガウェイン（太陽を背負う騎士） | terra-tactics-publish/assets/caa98b10e0414b44.webp（gawain） | original_f31_gawain_evo.webp | 未 |

## 追記（2026-12-30）：水着以外のスキン51人＋召喚獣スキン1体
ユーザー指示「スキン！ 狂わないように原画化して原画展でも観たい」により対象へ追加。参照は terra-tactics-publish/index.html の SKIN_PACKS（6パック：sympho／konosuba／fairytail／tensura／trigun／madomagi）配下の各 *_SKIN 定義から抽出した。各スキンには通常立ち絵（art.full）と覚醒立ち絵（art.awFull）の2形態があるため、原画も通常＝`original_<コード>_<preset>_<pack>_skin.webp`、覚醒＝`original_<コード>_<preset>_<pack>_skin_aw.webp` の2点で台帳化した（51人×2＝102点）。全102点の参照実ファイル存在を確認済み。状態は全員「未」。

### シンフォギアスキン（sympho）10人
| コード | キャラ名 | スキン名 | 立ち絵参照・通常（art.full） | 立ち絵参照・覚醒（art.awFull） | 原画ファイル名・通常／覚醒 | 状態 |
|---|---|---|---|---|---|---|
| n7 | サクラ | 立花響 | terra-tactics-publish/assets/bc1500b08605b7ba.webp（monk） | terra-tactics-publish/assets/ec10c764616fba27.webp | original_n7_monk_sympho_skin.webp ／ original_n7_monk_sympho_skin_aw.webp | 未 |
| p8 | ムサシ | 風鳴翼 | terra-tactics-publish/assets/483a0c27249fe19f.webp（samurai） | terra-tactics-publish/assets/151377d4cc6f08ff.webp | original_p8_samurai_sympho_skin.webp ／ original_p8_samurai_sympho_skin_aw.webp | 未 |
| p11 | ロビン | 雪音クリス | terra-tactics-publish/assets/81ecc5ef034832e8.webp（ranger） | terra-tactics-publish/assets/d6ead24144a4b0fb.webp | original_p11_ranger_sympho_skin.webp ／ original_p11_ranger_sympho_skin_aw.webp | 未 |
| p13 | ロラン | マリア | terra-tactics-publish/assets/a8cd0a79a4488ae4.webp（cavalry） | terra-tactics-publish/assets/27616d032cf09f6f.webp | original_p13_cavalry_sympho_skin.webp ／ original_p13_cavalry_sympho_skin_aw.webp | 未 |
| p7 | シノブ | 月読調 | terra-tactics-publish/assets/ddd02401ee14560a.webp（ninja） | terra-tactics-publish/assets/109d8eb4183c15d5.webp | original_p7_ninja_sympho_skin.webp ／ original_p7_ninja_sympho_skin_aw.webp | 未 |
| p18 | セリナ | 暁切歌 | terra-tactics-publish/assets/62cff1bea9828cad.webp（serina） | terra-tactics-publish/assets/77e8bd79ba2b4e19.webp | original_p18_serina_sympho_skin.webp ／ original_p18_serina_sympho_skin_aw.webp | 未 |
| n16 | プリム | キャロル | terra-tactics-publish/assets/f1c0689dadfefd9d.webp（alchemist） | terra-tactics-publish/assets/63421b6829915f13.webp | original_n16_alchemist_sympho_skin.webp ／ original_n16_alchemist_sympho_skin_aw.webp | 未 |
| n32 | ケヤキ | 風鳴弦十郎 | terra-tactics-publish/assets/b8e22b4da076257a.webp（karatemaster） | terra-tactics-publish/assets/d31af0115406565d.webp | original_n32_karatemaster_sympho_skin.webp ／ original_n32_karatemaster_sympho_skin_aw.webp | 未 |
| n22 | ノア | サンジェルマン | terra-tactics-publish/assets/d9ef4976bef7a412.webp（gravitymage） | terra-tactics-publish/assets/4648e61090f656aa.webp | original_n22_gravitymage_sympho_skin.webp ／ original_n22_gravitymage_sympho_skin_aw.webp | 未 |
| p12 | リュート | エルフナイン | terra-tactics-publish/assets/98862075d3534c15.webp（bard） | terra-tactics-publish/assets/8a785098107910e0.webp | original_p12_bard_sympho_skin.webp ／ original_p12_bard_sympho_skin_aw.webp | 未 |

### このすばスキン（konosuba）8人
| コード | キャラ名 | スキン名 | 立ち絵参照・通常（art.full） | 立ち絵参照・覚醒（art.awFull） | 原画ファイル名・通常／覚醒 | 状態 |
|---|---|---|---|---|---|---|
| k10 | ロゼッタ | アクア | terra-tactics-publish/assets/311deb5e00d7a0d6.webp（whitemage） | terra-tactics-publish/assets/057744715bba1db9.webp | original_k10_whitemage_konosuba_skin.webp ／ original_k10_whitemage_konosuba_skin_aw.webp | 未 |
| p3 | イグニス | めぐみん | terra-tactics-publish/assets/55c0aa4252e23366.webp（mage_fire） | terra-tactics-publish/assets/283b41f33c03e3ee.webp | original_p3_mage_fire_konosuba_skin.webp ／ original_p3_mage_fire_konosuba_skin_aw.webp | 未 |
| n8 | セラ | ダクネス | terra-tactics-publish/assets/bd4d3aad62b7fc08.webp（paladin） | terra-tactics-publish/assets/929083140a59d2cc.webp | original_n8_paladin_konosuba_skin.webp ／ original_n8_paladin_konosuba_skin_aw.webp | 未 |
| n5 | ユーリ | カズマ | terra-tactics-publish/assets/fdf67566492f0184.webp（archer） | terra-tactics-publish/assets/ad44a9f79d55c599.webp | original_n5_archer_konosuba_skin.webp ／ original_n5_archer_konosuba_skin_aw.webp | 未 |
| n15 | リリム | ウィズ | terra-tactics-publish/assets/07ccf9c7e6677f3e.webp（necromancer） | terra-tactics-publish/assets/8b8c260c372c5360.webp | original_n15_necromancer_konosuba_skin.webp ／ original_n15_necromancer_konosuba_skin_aw.webp | 未 |
| p10 | シルフィエット | ゆんゆん | terra-tactics-publish/assets/f1a1f7392ecf6ade.webp（mage_wind） | terra-tactics-publish/assets/51c0238c408247be.webp | original_p10_mage_wind_konosuba_skin.webp ／ original_p10_mage_wind_konosuba_skin_aw.webp | 未 |
| p2 | リィン | クリス | terra-tactics-publish/assets/196f7d6cc3d31e83.webp（scout） | terra-tactics-publish/assets/c5d5dc8272fc4c72.webp | original_p2_scout_konosuba_skin.webp ／ original_p2_scout_konosuba_skin_aw.webp | 未 |
| f7 | クロ | ちょむすけ | terra-tactics-publish/assets/87a78f1a7522a3a8.webp（blackcat） | terra-tactics-publish/assets/0bb79593ab3b0589.webp | original_f7_blackcat_konosuba_skin.webp ／ original_f7_blackcat_konosuba_skin_aw.webp | 未 |

### フェアリーテイルスキン（fairytail）14人
| コード | キャラ名 | スキン名 | 立ち絵参照・通常（art.full） | 立ち絵参照・覚醒（art.awFull） | 原画ファイル名・通常／覚醒 | 状態 |
|---|---|---|---|---|---|---|
| n19 | リー・ファン | ナツ | terra-tactics-publish/assets/658a03a0fdb6b475.webp（brawler） | terra-tactics-publish/assets/daf668cab09e7f75.webp | original_n19_brawler_fairytail_skin.webp ／ original_n19_brawler_fairytail_skin_aw.webp | 未 |
| p9 | フロスト | グレイ | terra-tactics-publish/assets/d4211e0ab0d62452.webp（mage_ice） | terra-tactics-publish/assets/84c9e347ddf9da25.webp | original_p9_mage_ice_fairytail_skin.webp ／ original_p9_mage_ice_fairytail_skin_aw.webp | 未 |
| f1 | リエル | ルーシィ | terra-tactics-publish/assets/a70f46d03a0cf03a.webp（espercaller） | terra-tactics-publish/assets/e4736551564fd38d.webp | original_f1_espercaller_fairytail_skin.webp ／ original_f1_espercaller_fairytail_skin_aw.webp | 未 |
| p6 | ガレン | エルザ | terra-tactics-publish/assets/8940ff9d1f1916ac.webp（warrior） | terra-tactics-publish/assets/a60235469d230e11.webp | original_p6_warrior_fairytail_skin.webp ／ original_p6_warrior_fairytail_skin_aw.webp | 未 |
| f4 | タナカ | ラクサス | terra-tactics-publish/assets/8a4c1fb69c7be8c8.webp（tourist） | terra-tactics-publish/assets/2e2e7680e887dba3.webp | original_f4_tourist_fairytail_skin.webp ／ original_f4_tourist_fairytail_skin_aw.webp | 未 |
| p16 | リオ | カナ | terra-tactics-publish/assets/6980324602ebbb9b.webp（gambler） | terra-tactics-publish/assets/31dc72416d34ec26.webp | original_p16_gambler_fairytail_skin.webp ／ original_p16_gambler_fairytail_skin_aw.webp | 未 |
| n6 | ティア | ウェンディ | terra-tactics-publish/assets/8edc789b33737019.webp（timemage） | terra-tactics-publish/assets/d393478d4708fefd.webp | original_n6_timemage_fairytail_skin.webp ／ original_n6_timemage_fairytail_skin_aw.webp | 未 |
| f3 | ガルフ | ギルダーツ | terra-tactics-publish/assets/f180a4b22d8591e3.webp（berserker） | terra-tactics-publish/assets/268df21cdbddc4bf.webp | original_f3_berserker_fairytail_skin.webp ／ original_f3_berserker_fairytail_skin_aw.webp | 未 |
| n12 | ミズハ | ジュビア | terra-tactics-publish/assets/ddfd1c9fe57ea867.webp（geomancer） | terra-tactics-publish/assets/05ffcebef798ecbd.webp | original_n12_geomancer_fairytail_skin.webp ／ original_n12_geomancer_fairytail_skin_aw.webp | 未 |
| n1 | ライラ | ミラジェーン | terra-tactics-publish/assets/af511b1c648f8052.webp（dancer） | terra-tactics-publish/assets/40abaea5d024dac8.webp | original_n1_dancer_fairytail_skin.webp ／ original_n1_dancer_fairytail_skin_aw.webp | 未 |
| p15 | ペトラ | レビィ | terra-tactics-publish/assets/c1ee84f2984ba922.webp（mage_earth） | terra-tactics-publish/assets/e3450ff485799ed3.webp | original_p15_mage_earth_fairytail_skin.webp ／ original_p15_mage_earth_fairytail_skin_aw.webp | 未 |
| n11 | ボルグ | ガジル | terra-tactics-publish/assets/aac459e9506896fe.webp（dwarf） | terra-tactics-publish/assets/c5d6e0084c61b3ca.webp | original_n11_dwarf_fairytail_skin.webp ／ original_n11_dwarf_fairytail_skin_aw.webp | 未 |
| n14 | ノクス | ゼレフ | terra-tactics-publish/assets/ca36775ff004d874.webp（warper） | terra-tactics-publish/assets/37d9542e78ba61d7.webp | original_n14_warper_fairytail_skin.webp ／ original_n14_warper_fairytail_skin_aw.webp | 未 |
| n20 | ジークフリート | ジェラール | terra-tactics-publish/assets/3c11d58ed4798b26.webp（dragonslayer） | terra-tactics-publish/assets/6fb21bcd56230fd7.webp | original_n20_dragonslayer_fairytail_skin.webp ／ original_n20_dragonslayer_fairytail_skin_aw.webp | 未 |

### 転スラスキン（tensura）8人
| コード | キャラ名 | スキン名 | 立ち絵参照・通常（art.full） | 立ち絵参照・覚醒（art.awFull） | 原画ファイル名・通常／覚醒 | 状態 |
|---|---|---|---|---|---|---|
| f6 | ミミル | リムル | terra-tactics-publish/assets/b16ebbabf7450aee.webp（copycat） | terra-tactics-publish/assets/3c5305febd1b1538.webp | original_f6_copycat_tensura_skin.webp ／ original_f6_copycat_tensura_skin_aw.webp | 未 |
| f2 | フェンリル | ランガ | terra-tactics-publish/assets/5115262610311194.webp（holybeast） | terra-tactics-publish/assets/97b246459a3cc78e.webp | original_f2_holybeast_tensura_skin.webp ／ original_f2_holybeast_tensura_skin_aw.webp | 未 |
| f11 | ヴァルハルト | ヴェルドラ | terra-tactics-publish/assets/fe99d5cad69b3b49.webp（valhart） | terra-tactics-publish/assets/6287190fb34cb7b8.webp | original_f11_valhart_tensura_skin.webp ／ original_f11_valhart_tensura_skin_aw.webp | 未 |
| n21 | ルアナ | シュナ | terra-tactics-publish/assets/6219e31845f4c028.webp（pharmacist） | terra-tactics-publish/assets/91c78440eeafbb8d.webp | original_n21_pharmacist_tensura_skin.webp ／ original_n21_pharmacist_tensura_skin_aw.webp | 未 |
| f5 | ユウギリ | シオン | terra-tactics-publish/assets/4380ba8c20c09e30.webp（oiran） | terra-tactics-publish/assets/87f3bcb250281f23.webp | original_f5_oiran_tensura_skin.webp ／ original_f5_oiran_tensura_skin_aw.webp | 未 |
| n24 | ヴェル | ディアブロ | terra-tactics-publish/assets/6a5ad37d44c61b30.webp（soulguide） | terra-tactics-publish/assets/baafb06b749a717f.webp | original_n24_soulguide_tensura_skin.webp ／ original_n24_soulguide_tensura_skin_aw.webp | 未 |
| p4 | ライデン | ミリム | terra-tactics-publish/assets/7d3276a6f5b02574.webp（mage_thunder） | terra-tactics-publish/assets/210d016b3c939909.webp | original_p4_mage_thunder_tensura_skin.webp ／ original_p4_mage_thunder_tensura_skin_aw.webp | 未 |
| p17 | コジロウ | ベニマル | terra-tactics-publish/assets/228aef235eb56fd6.webp（kojiro） | terra-tactics-publish/assets/98211699f55b9b27.webp | original_p17_kojiro_tensura_skin.webp ／ original_p17_kojiro_tensura_skin_aw.webp | 未 |

### トライガンスキン（trigun）6人
| コード | キャラ名 | スキン名 | 立ち絵参照・通常（art.full） | 立ち絵参照・覚醒（art.awFull） | 原画ファイル名・通常／覚醒 | 状態 |
|---|---|---|---|---|---|---|
| f8 | ホーク | ヴァッシュ | terra-tactics-publish/assets/1ee375cbdbc82174.webp（bountyhunter） | terra-tactics-publish/assets/9d810905f73bdec9.webp | original_f8_bountyhunter_trigun_skin.webp ／ original_f8_bountyhunter_trigun_skin_aw.webp | 未 |
| n18 | オヤビン | ウルフウッド | terra-tactics-publish/assets/3b6d6a699b2564be.webp（thief） | terra-tactics-publish/assets/4a9975f0456d9e74.webp | original_n18_thief_trigun_skin.webp ／ original_n18_thief_trigun_skin_aw.webp | 未 |
| n17 | ミレーユ | メリル | terra-tactics-publish/assets/49488439a9e79e1b.webp（orator） | terra-tactics-publish/assets/646bb628e135a1d2.webp | original_n17_orator_trigun_skin.webp ／ original_n17_orator_trigun_skin_aw.webp | 未 |
| n31 | レオナール | ミリィ | terra-tactics-publish/assets/1a7792f1e8c1a65a.webp（redmage） | terra-tactics-publish/assets/573934c0545d4c33.webp | original_n31_redmage_trigun_skin.webp ／ original_n31_redmage_trigun_skin_aw.webp | 未 |
| n3 | カイン | ナイヴズ | terra-tactics-publish/assets/c047290ec3ba1095.webp（darkknight） | terra-tactics-publish/assets/cd4cf6f19f823b94.webp | original_n3_darkknight_trigun_skin.webp ／ original_n3_darkknight_trigun_skin_aw.webp | 未 |
| n26 | ノワール | レガート | terra-tactics-publish/assets/aaa2b2f814c625e6.webp（dollmaker） | terra-tactics-publish/assets/4e0fda8349b2cd23.webp | original_n26_dollmaker_trigun_skin.webp ／ original_n26_dollmaker_trigun_skin_aw.webp | 未 |

### まどマギスキン（madomagi）5人
| コード | キャラ名 | スキン名 | 立ち絵参照・通常（art.full） | 立ち絵参照・覚醒（art.awFull） | 原画ファイル名・通常／覚醒 | 状態 |
|---|---|---|---|---|---|---|
| n4 | モルガナ | 暁美ほむら | terra-tactics-publish/assets/92ab684c3ebeb68c.webp（blackmage） | terra-tactics-publish/assets/8611218c4092f0e9.webp | original_n4_blackmage_madomagi_skin.webp ／ original_n4_blackmage_madomagi_skin_aw.webp | 未 |
| p5 | セシル | 鹿目まどか | terra-tactics-publish/assets/5465233d6c752756.webp（healer） | terra-tactics-publish/assets/1b5f4a53a293b16e.webp | original_p5_healer_madomagi_skin.webp ／ original_p5_healer_madomagi_skin_aw.webp | 未 |
| p19 | アオイ | 美樹さやか | terra-tactics-publish/assets/2a37ab70cdd73cef.webp（aoi） | terra-tactics-publish/assets/23d9937ced38936e.webp | original_p19_aoi_madomagi_skin.webp ／ original_p19_aoi_madomagi_skin_aw.webp | 未 |
| p20 | レイラ | 巴マミ | terra-tactics-publish/assets/346fd0b54b97b366.webp（leila） | terra-tactics-publish/assets/e78229f1bab5dddd.webp | original_p20_leila_madomagi_skin.webp ／ original_p20_leila_madomagi_skin_aw.webp | 未 |
| p21 | ホノカ | 佐倉杏子 | terra-tactics-publish/assets/7498d1254f50ae2c.webp（honoka） | terra-tactics-publish/assets/bffeb95b921a38ac.webp | original_p21_honoka_madomagi_skin.webp ／ original_p21_honoka_madomagi_skin_aw.webp | 未 |

### 召喚獣スキン（このすば・雷）1体
| コード | 対象 | スキン名 | 立ち絵参照・通常（art.full） | 立ち絵参照・覚醒（art.awFull） | 原画ファイル名・通常／覚醒 | 状態 |
|---|---|---|---|---|---|---|
| esper_thunder | ラムウ（雷の召喚獣） | バニル | terra-tactics-publish/assets/81007edd5cbe7733.webp | terra-tactics-publish/assets/ecd3ece28fada3ae.webp | original_esper_thunder_konosuba_skin.webp ／ original_esper_thunder_konosuba_skin_aw.webp | 未 |

- 合計：キャラスキン51人（シンフォギア10・このすば8・フェアリーテイル14・転スラ8・トライガン6・まどマギ5）×通常／覚醒2形態＝102点、＋召喚獣バニル2点＝104点。水着10人は前節で台帳化済みのため本節には含めない。

## 整理結果（2026-12-30）：original_art_final へコピー

- 照合結果：通常114/116・進化13/13・水着10/10・スキン52/52＝合計189/191点を `segen-work/original_art_final/` へ統一ファイル名でコピー済み。
- 不足2点：n2 ペルシヴァル通常（original_n2_lancer.webp、進化原画のみあり）、f8 ホーク通常（original_f8_bountyhunter.webp、トライガンスキン＝ヴァッシュのみあり）。
- p3 イグニス・p4 ライデンは天野寄せ再生成が無く、既存水彩原画（ignis_raiden_original/）をコピーした。
- スキンは通常形態のみ（覚醒 _skin_aw は対象外・未制作）。マーリン（x6）はホクロ修正版 d27bc77e を採用し、修正前 4d0f48b4 は除外。
- 除外した生成ファイル17点：天野寄せ前の水彩試作16点＋マーリン修正前1点（下記一覧の対応外）。

| 区分 | コード | 最終ファイル名 | 元ファイル |
|---|---|---|---|
| normal | n4 | original_n4_blackmage.webp | media-generation-0-c0fd7240-cde0-43a4-b7e1-106f00ffa0f2.webp |
| normal | s1 | original_s1_rookie_warrior.webp | media-generation-0-c0fa5242-e979-4dab-989f-f0428107bd82.webp |
| normal | s2 | original_s2_rookie_scout.webp | media-generation-0-fc6e6baf-03a8-414d-b410-5f67a66cbcd1.webp |
| normal | s4 | original_s4_rookie_archer.webp | media-generation-0-ae60d217-aa06-4db9-b64e-b266ff159022.webp |
| normal | s3 | original_s3_rookie_healer.webp | media-generation-0-4f3dafe1-6233-45ab-a516-a996e42762f0.webp |
| normal | f11 | original_f11_valhart.webp | media-generation-0-addf4144-627c-483b-a083-5867828a8ffb.webp |
| normal | f27 | original_f27_nagi.webp | media-generation-0-fb339e98-6d9f-4cc4-9969-9d6782b87cae.webp |
| normal | f28 | original_f28_celes.webp | media-generation-0-1a0882eb-b679-4370-9112-820b5dc43d96.webp |
| normal | f29 | original_f29_raven.webp | media-generation-0-890f851b-3e82-4959-a4b0-8b05826f9f88.webp |
| normal | p2 | original_p2_scout.webp | media-generation-0-c573a3ad-ed63-4388-bac0-5cb648c2f3af.webp |
| normal | p6 | original_p6_warrior.webp | media-generation-0-4028fc0f-7aba-44c4-ac13-4653e9bfe562.webp |
| normal | p7 | original_p7_ninja.webp | media-generation-0-fad6cdbb-dc21-43e6-8274-4e9773f35a1a.webp |
| normal | p8 | original_p8_samurai.webp | media-generation-0-d9504b5d-fe87-4219-a9f9-c18e703e163d.webp |
| normal | p17 | original_p17_kojiro.webp | media-generation-0-35382278-adf2-4565-9369-1d032fc32cbb.webp |
| normal | p18 | original_p18_serina.webp | media-generation-0-a3a1ab2a-16c7-4229-9cd3-cd9b1f1b729b.webp |
| normal | p19 | original_p19_aoi.webp | media-generation-0-79d523f0-73f9-4127-93d8-7e57822227d8.webp |
| normal | p20 | original_p20_leila.webp | media-generation-0-94566e79-4ea9-4dc9-81a6-f98396d39548.webp |
| normal | p1 | original_p1_knight.webp | media-generation-20-0-b87ed460-d6df-4098-8b6a-ff81b4a9c8e8.webp |
| normal | p21 | original_p21_honoka.webp | media-generation-0-472b8104-d828-4eb1-9309-04fe617713b9.webp |
| normal | p11 | original_p11_ranger.webp | media-generation-0-f83a070e-7eaf-4db0-8cba-b6af6fdbbd9b.webp |
| normal | p13 | original_p13_cavalry.webp | media-generation-0-b697970e-0524-4f92-943e-82841b2d05e6.webp |
| normal | n3 | original_n3_darkknight.webp | media-generation-0-a38565fd-9d44-4556-b00c-05928f9093cd.webp |
| normal | n5 | original_n5_archer.webp | media-generation-0-67e36418-f73b-4709-be44-2d9b72f2732e.webp |
| normal | n7 | original_n7_monk.webp | media-generation-0-a1e34471-a31c-44bb-972b-8e88fb1ae533.webp |
| normal | n32 | original_n32_karatemaster.webp | media-generation-0-2b03922b-08a3-42f5-a27f-a75a515c09a3.webp |
| normal | n8 | original_n8_paladin.webp | media-generation-0-4b4ad5e3-99e8-45d5-abfd-ba7d7f11fe48.webp |
| normal | n9 | original_n9_dragoon.webp | media-generation-0-17c32ae1-17ad-45bd-b3ab-4ff83d66369a.webp |
| normal | n11 | original_n11_dwarf.webp | media-generation-0-6a9cb1f7-5945-44b1-97ae-a318aaab12d2.webp |
| normal | n18 | original_n18_thief.webp | media-generation-0-6ae2a3da-7bab-4d4d-8cfe-ef0e10ec1925.webp |
| normal | n19 | original_n19_brawler.webp | media-generation-0-7d22ce9e-1ad8-4ad3-a4f8-9cd07e2f2f31.webp |
| normal | n20 | original_n20_dragonslayer.webp | media-generation-0-fd5233be-c08e-4248-a116-c689a7cb3adf.webp |
| normal | p5 | original_p5_healer.webp | media-generation-0-e748b7c1-e7ff-4fb0-a156-8c4f3aaa44a0.webp |
| normal | p9 | original_p9_mage_ice.webp | media-generation-0-a22b579a-0da7-4502-9abf-6144038fe79f.webp |
| normal | p10 | original_p10_mage_wind.webp | media-generation-0-55526185-6a0a-4f38-ac87-1ba4182f0dd7.webp |
| normal | p15 | original_p15_mage_earth.webp | media-generation-0-f3d381fd-47e4-4783-aa1f-67422c048516.webp |
| normal | n6 | original_n6_timemage.webp | media-generation-0-820492cf-96bb-428c-9cd3-82005f92fe43.webp |
| normal | n10 | original_n10_summoner.webp | media-generation-0-f679f38b-48f9-43d4-a296-d7cdc1275142.webp |
| normal | k10 | original_k10_whitemage.webp | media-generation-0-133034bb-1fe2-44aa-8d3f-809d3d8fc376.webp |
| normal | n12 | original_n12_geomancer.webp | media-generation-0-66acfddc-3ba6-4918-a080-46d608f17e5d.webp |
| normal | n14 | original_n14_warper.webp | media-generation-0-b6200045-6333-4f6b-aa74-c726a4a84df8.webp |
| normal | n15 | original_n15_necromancer.webp | media-generation-0-e465e8d6-e4a6-48f1-8e2b-c5b46c7e5a5a.webp |
| normal | n16 | original_n16_alchemist.webp | media-generation-0-4341a5f6-f414-4151-8445-0fec4899e0d0.webp |
| normal | n22 | original_n22_gravitymage.webp | media-generation-0-94af6bcf-efcf-4745-a985-ce7011e0767b.webp |
| normal | n24 | original_n24_soulguide.webp | media-generation-0-f1e413ea-588d-4ff6-91ed-2c7f6686f6bc.webp |
| normal | n25 | original_n25_twinmage.webp | media-generation-0-32f9e60e-f72e-4569-9896-930d94936d4c.webp |
| normal | n26 | original_n26_dollmaker.webp | media-generation-0-53d384c9-d621-413b-902c-756cbb6d8e37.webp |
| normal | n27 | original_n27_lovers.webp | media-generation-0-57e4e1a7-6fde-406a-9826-c1178971b53b.webp |
| normal | p12 | original_p12_bard.webp | media-generation-0-129056b5-d57e-4cd4-9b79-51a083f8fca4.webp |
| normal | n1 | original_n1_dancer.webp | media-generation-0-3b2240da-98b1-404c-af52-22e3b549add2.webp |
| normal | n13 | original_n13_karakuri.webp | media-generation-0-f1250ecd-0d28-41e5-ace9-779d2ed6ee69.webp |
| normal | n17 | original_n17_orator.webp | media-generation-0-a9ca2379-3856-4a1a-82b9-ff5840dc5a71.webp |
| normal | n21 | original_n21_pharmacist.webp | media-generation-0-3817f129-d895-4e06-8605-896e58b2846c.webp |
| normal | p14 | original_p14_youngknight.webp | media-generation-0-7a49dfa9-440d-48f4-8d82-dca3ead7dd55.webp |
| normal | n23 | original_n23_youngmorgana.webp | media-generation-0-fe93cc07-0343-4c5f-9f86-7b96b32fbc8a.webp |
| normal | n28 | original_n28_youngnecro.webp | media-generation-0-9c7fdb73-2319-46ad-a00e-0ba28a9dac10.webp |
| normal | n29 | original_n29_youngshrine.webp | media-generation-0-aabf5cbb-8981-4f64-91a6-958e65533045.webp |
| normal | n30 | original_n30_apprenticetimemage.webp | media-generation-0-e5292335-5a97-43e8-ad80-057cff5107b9.webp |
| normal | f1 | original_f1_espercaller.webp | media-generation-0-b2966578-61b9-4305-b2a3-03db3d88ef8f.webp |
| normal | f2 | original_f2_holybeast.webp | media-generation-0-e767af62-dc48-4223-99af-cb49226ccd1f.webp |
| normal | f3 | original_f3_berserker.webp | media-generation-0-658fa675-0d6f-4a5e-9bfc-11679db9ee69.webp |
| normal | f5 | original_f5_oiran.webp | media-generation-0-9bd5303b-c047-4778-9351-24c3cd0a64e0.webp |
| normal | f6 | original_f6_copycat.webp | media-generation-0-d9ad36c7-8217-4fe4-97fe-9b4a9df638e2.webp |
| normal | f7 | original_f7_blackcat.webp | media-generation-0-60e6da81-bbf2-4c26-9774-64c9b8868df9.webp |
| normal | n31 | original_n31_redmage.webp | media-generation-0-942111d5-9255-4868-9694-ea21ff5ff4a5.webp |
| normal | k8 | original_k8_salaryman.webp | media-generation-0-3401b5ee-4ab4-4f10-a319-8a2105be4aa3.webp |
| normal | f4 | original_f4_tourist.webp | media-generation-0-4dd27286-8553-4a18-86c2-edb795403dec.webp |
| normal | k9 | original_k9_developer.webp | media-generation-0-17b6dcc3-c580-47f8-b98e-cff68981227b.webp |
| normal | p16 | original_p16_gambler.webp | media-generation-0-e80fcb8d-1ea9-494f-a93c-61c3ce096a20.webp |
| normal | k1 | original_k1_rudy.webp | media-generation-0-2d90007e-6862-4407-be4e-6b72d1036cb4.webp |
| normal | k2 | original_k2_kris.webp | media-generation-0-b5ecfdff-93bf-4e68-84f6-abba5b1e246a.webp |
| normal | k3 | original_k3_dellons.webp | media-generation-0-45ef7696-aa24-4053-ae4c-2622fbd0895a.webp |
| normal | k4 | original_k4_spike.webp | media-generation-0-71f5312f-5374-4688-8e6a-aa1c2fa072ca.webp |
| normal | k5 | original_k5_jave.webp | media-generation-0-4b00cf52-711b-4407-9813-831d229e6f9c.webp |
| normal | k6 | original_k6_rachel.webp | media-generation-0-c46d5650-1343-4a03-930d-10c45e1b93e8.webp |
| normal | k7 | original_k7_eileene.webp | media-generation-0-5e2101dc-61e8-4c38-a439-006b1d793124.webp |
| normal | k11 | original_k11_archmage.webp | media-generation-0-199e8c89-f499-4c6a-998b-bbc69ea86b4f.webp |
| normal | k12 | original_k12_frieren.webp | media-generation-0-695ff269-21fd-476e-8a44-667f123be239.webp |
| normal | k13 | original_k13_fern.webp | media-generation-0-48c54305-90f2-440b-8cc6-536dcfd70c00.webp |
| normal | k14 | original_k14_stark.webp | media-generation-0-13bf8739-617c-40cf-a08a-96eb5039e9fd.webp |
| normal | k15 | original_k15_sein.webp | media-generation-0-77a32d73-0807-4ec6-b243-59d96a7ef11b.webp |
| normal | k16 | original_k16_himmel.webp | media-generation-0-ab312383-9cc1-4cd3-b2f1-bd67f856fa11.webp |
| normal | k17 | original_k17_heiter.webp | media-generation-0-f10b4bd3-6c4c-45e8-8b98-cc711551d997.webp |
| normal | k18 | original_k18_eisen.webp | media-generation-0-6673705d-733b-4894-bf10-a0721bf3355a.webp |
| normal | k19 | original_k19_aura.webp | media-generation-0-8dc4940e-b04a-4846-b154-012a17046b33.webp |
| normal | k20 | original_k20_ubel.webp | media-generation-0-34a0741a-b483-4e7f-8a70-47fd0e3adeb9.webp |
| normal | k21 | original_k21_denken.webp | media-generation-0-ba60a91c-7c94-46ff-9748-edb02571755c.webp |
| normal | k22 | original_k22_methode.webp | media-generation-0-8cc8a600-a917-41ec-b7ad-22766b3dacad.webp |
| normal | k23 | original_k23_genau.webp | media-generation-0-1c22b564-0d9e-4155-aae5-f0a91621ed0f.webp |
| normal | k24 | original_k24_sense.webp | media-generation-0-e1a9b6e4-3dbd-4c3a-949f-c19df966f13f.webp |
| normal | k25 | original_k25_luntz.webp | media-generation-0-22e74f66-4647-4bd0-bd83-1803fdaa492e.webp |
| normal | x1 | original_x1_sinwrath.webp | media-generation-0-ccb6a4cf-c9c0-4ef5-9482-4a63011895ca.webp |
| normal | x2 | original_x2_singreed.webp | media-generation-0-e6a53866-f4ad-4b67-9be1-c1515b3e32ab.webp |
| normal | x3 | original_x3_sinsloth.webp | media-generation-0-e972f1f8-4170-4947-9d86-d990337b612b.webp |
| normal | x4 | original_x4_sinenvy.webp | media-generation-0-03cf8299-1924-4654-98f8-47bdab12178e.webp |
| normal | x5 | original_x5_sinlust.webp | media-generation-0-8703c771-d7b1-4dc0-bd06-e94b86fb6548.webp |
| normal | x6 | original_x6_singlut.webp | media-generation-0-d27bc77e-2833-4229-897d-74b50031a742.webp |
| normal | x7 | original_x7_sinpride.webp | media-generation-0-7cec88d9-3c6e-48d7-99e9-ac01d6560934.webp |
| normal | x8 | original_x8_elizabeth.webp | media-generation-0-efb3c922-0c4f-4e3c-bf5f-04f8d54c7cea.webp |
| normal | f20 | original_f20_leia.webp | media-generation-0-4ab09f15-e3ce-48dc-b319-0fbd286da83a.webp |
| normal | f21 | original_f21_phara.webp | media-generation-0-02434653-460b-48ca-9300-23384237edb4.webp |
| normal | f22 | original_f22_mika.webp | media-generation-0-5aee22b2-3054-4264-8ec3-86e3402dc304.webp |
| normal | f23 | original_f23_garie.webp | media-generation-0-40e9df00-be21-4092-a127-8a0dee2e4e41.webp |
| normal | f24 | original_f24_cagliostro.webp | media-generation-0-37e037b2-ac2c-44d7-b058-46bbfa8725d5.webp |
| normal | f25 | original_f25_prelati.webp | media-generation-0-17d8d687-afa2-41eb-90bf-82a6a959cf11.webp |
| normal | f26 | original_f26_galban.webp | media-generation-0-c8a16c23-f364-4cc0-9177-4631149b3005.webp |
| normal | f30 | original_f30_lancelot.webp | media-generation-0-12b6fac2-e068-45e2-a675-26f9e773711a.webp |
| normal | f31 | original_f31_gawain.webp | media-generation-0-16ff0296-da90-4a79-963f-18746971ab93.webp |
| normal | f32 | original_f32_mio.webp | media-generation-0-1bf88aa1-9a48-4c6d-92ac-7b4a7a2a8c70.webp |
| normal | f33 | original_f33_cedric.webp | media-generation-0-9015019e-477e-45a2-b7fd-93e2c1cd535a.webp |
| normal | f34 | original_f34_tessa.webp | media-generation-0-34328128-0918-42c5-a7f9-21096d564986.webp |
| normal | f35 | original_f35_hilda.webp | media-generation-0-b20d90de-e54e-49a3-b414-227a705fcb05.webp |
| normal | f36 | original_f36_namelessarcher.webp | media-generation-0-7f070afc-20df-4f02-8e01-efc87668d46e.webp |
| evo | s1 | original_s1_rookie_warrior_evo.webp | media-generation-0-3ea52075-db36-4c7e-a7c3-9aad690aff60.webp |
| evo | s2 | original_s2_rookie_scout_evo.webp | media-generation-0-7820f2b6-a3b2-4a74-833b-6820bb81dd01.webp |
| evo | s3 | original_s3_rookie_healer_evo.webp | media-generation-0-0c63fd34-830c-4fc3-a2d3-9994f894f79b.webp |
| evo | s4 | original_s4_rookie_archer_evo.webp | media-generation-0-42f05643-35a0-4d01-921c-48d96999f5bf.webp |
| evo | p1 | original_p1_knight_evo.webp | media-generation-20-0-f64adeb3-3686-406f-92c1-83f68f79c5c1.webp |
| evo | f11 | original_f11_valhart_evo.webp | media-generation-0-2e563fd7-11a6-4a49-b600-066ea4d407e0.webp |
| evo | f26 | original_f26_galban_evo.webp | media-generation-0-74aed4b5-1383-46f2-9ac8-9a5e4fc2c33d.webp |
| evo | f27 | original_f27_nagi_evo.webp | media-generation-0-9ed11458-ee22-4f59-afd6-65f626992f3e.webp |
| evo | f28 | original_f28_celes_evo.webp | media-generation-0-66cdbddf-018d-4f9a-bef8-ba8247e07628.webp |
| evo | f29 | original_f29_raven_evo.webp | media-generation-0-8b145fd1-a3e8-4ba6-b67b-706cd827284f.webp |
| evo | n2 | original_n2_lancer_evo.webp | media-generation-0-2249ae1c-841e-446f-a678-ad711f520d2e.webp |
| evo | f30 | original_f30_lancelot_evo.webp | media-generation-0-77c6a705-413f-4a9b-9b6d-6a4c4407d806.webp |
| evo | f31 | original_f31_gawain_evo.webp | media-generation-0-b6261606-1adb-40b0-8909-1b1ba00087f4.webp |
| swim | f9 | original_f9_swimknight_swim.webp | media-generation-20-0-a7b9ea29-55ab-4e46-952e-b77876adecf1.webp |
| swim | f10 | original_f10_fireworker_swim.webp | media-generation-0-6538ae79-625d-4d46-bd7a-b957cb3e322b.webp |
| swim | f12 | original_f12_swimnecro_swim.webp | media-generation-0-31e79e0a-7d5b-4390-9ca3-d8e394392a0b.webp |
| swim | f13 | original_f13_swimshrine_swim.webp | media-generation-0-1c27f095-f426-4043-9a2c-feb59cc92c6e.webp |
| swim | f14 | original_f14_swimtia_swim.webp | media-generation-0-c5c9ef53-69ed-425a-b2fc-61b5905a56f7.webp |
| swim | f15 | original_f15_swimmorgana_swim.webp | media-generation-0-1645a345-ba71-4a0b-8de2-37a8939b8909.webp |
| swim | f16 | original_f16_swimninja_swim.webp | media-generation-0-312a9d31-2f64-401b-a654-ca547dff40be.webp |
| swim | f17 | original_f17_swimhealer_swim.webp | media-generation-0-f43ee7a1-da12-4363-9600-743edd75787d.webp |
| swim | f18 | original_f18_swimcecil_swim.webp | media-generation-0-c3d9ae70-bffa-4292-984f-3c50379ac311.webp |
| swim | f19 | original_f19_swimnoir_swim.webp | media-generation-0-75140534-b7cd-4f2f-8dc4-1c0a52016b47.webp |
| skin/sympho | n7 | original_n7_monk_sympho_skin.webp | media-generation-0-6bc6aa57-7694-4e40-be57-f9715fd60956.webp |
| skin/sympho | p8 | original_p8_samurai_sympho_skin.webp | media-generation-0-408e9775-e235-4730-9454-980d33ac4e21.webp |
| skin/sympho | p11 | original_p11_ranger_sympho_skin.webp | media-generation-0-291b79f4-97e8-40ec-a2ab-f7dbf57ea8e7.webp |
| skin/sympho | p13 | original_p13_cavalry_sympho_skin.webp | media-generation-0-12f9d252-d862-4b53-a47e-7c7dcd1d07ae.webp |
| skin/sympho | p7 | original_p7_ninja_sympho_skin.webp | media-generation-0-278afdf6-06e6-465c-babc-f8a3620d683e.webp |
| skin/sympho | p18 | original_p18_serina_sympho_skin.webp | media-generation-0-0d5279a2-a9e8-459c-b593-632e457e4fed.webp |
| skin/sympho | n16 | original_n16_alchemist_sympho_skin.webp | media-generation-0-6e799a36-31bd-4685-83f4-9f440f70d950.webp |
| skin/sympho | n32 | original_n32_karatemaster_sympho_skin.webp | media-generation-0-c3631524-0358-4c90-8d2a-888132c5ceb3.webp |
| skin/sympho | n22 | original_n22_gravitymage_sympho_skin.webp | media-generation-0-2f563303-791d-46bd-9118-e4fdd3a619ef.webp |
| skin/sympho | p12 | original_p12_bard_sympho_skin.webp | media-generation-0-5b04d21d-714a-4d66-a389-368eec105d39.webp |
| skin/konosuba | k10 | original_k10_whitemage_konosuba_skin.webp | media-generation-0-c4c9d915-c69b-4c10-9e70-1dc0050de21d.webp |
| skin/konosuba | p3 | original_p3_mage_fire_konosuba_skin.webp | media-generation-0-45fc4fd2-0074-4bce-a156-e7e269ee432d.webp |
| skin/konosuba | n8 | original_n8_paladin_konosuba_skin.webp | media-generation-0-12d848cc-f5b3-4074-b9f2-697ed78f9f34.webp |
| skin/konosuba | n5 | original_n5_archer_konosuba_skin.webp | media-generation-0-4b5e73fa-c9ac-4d32-80b1-84adeb6e0be6.webp |
| skin/konosuba | n15 | original_n15_necromancer_konosuba_skin.webp | media-generation-0-4913e871-0edb-4620-baae-3e08a7b49e81.webp |
| skin/konosuba | p10 | original_p10_mage_wind_konosuba_skin.webp | media-generation-0-436cd214-9136-4a8a-89a5-43d9d0ee68e6.webp |
| skin/konosuba | p2 | original_p2_scout_konosuba_skin.webp | media-generation-0-a7fbd5c4-7607-41a4-9096-b23aee2af86f.webp |
| skin/konosuba | f7 | original_f7_blackcat_konosuba_skin.webp | media-generation-0-10b3ce97-c592-45e1-806c-a510e86b2cde.webp |
| skin/konosuba | esper_thunder | original_esper_thunder_konosuba_skin.webp | media-generation-0-a0f5d8ff-f7db-4137-a06a-67b2e176f7ca.webp |
| skin/fairytail | n19 | original_n19_brawler_fairytail_skin.webp | media-generation-0-d13d423f-a6d8-4fb2-a78b-f9e1a3abb54d.webp |
| skin/fairytail | p9 | original_p9_mage_ice_fairytail_skin.webp | media-generation-0-45b89738-c144-4326-8dbb-3384d548c87f.webp |
| skin/fairytail | f1 | original_f1_espercaller_fairytail_skin.webp | media-generation-0-8c78dae1-92eb-4c82-b7d9-1100cc3d0434.webp |
| skin/fairytail | p6 | original_p6_warrior_fairytail_skin.webp | media-generation-0-9d82e926-f47a-4f6b-be1c-6ba284ace96e.webp |
| skin/fairytail | f4 | original_f4_tourist_fairytail_skin.webp | media-generation-0-bea143bf-a95e-446f-8beb-a8098e7f6de6.webp |
| skin/fairytail | p16 | original_p16_gambler_fairytail_skin.webp | media-generation-0-72ca38a3-d45f-44c4-ae16-b205bf58638d.webp |
| skin/fairytail | n6 | original_n6_timemage_fairytail_skin.webp | media-generation-0-9e1804a4-9953-4455-a713-a71e76216bc9.webp |
| skin/fairytail | f3 | original_f3_berserker_fairytail_skin.webp | media-generation-0-99388979-70a9-4db2-8dec-c56c96035f1a.webp |
| skin/fairytail | n12 | original_n12_geomancer_fairytail_skin.webp | media-generation-0-173890b9-2bbb-42f4-9033-9d8d6179377a.webp |
| skin/fairytail | n1 | original_n1_dancer_fairytail_skin.webp | media-generation-0-1eed92bf-b58e-4948-bcca-70accaf35e7f.webp |
| skin/fairytail | p15 | original_p15_mage_earth_fairytail_skin.webp | media-generation-0-e87f0cfc-616a-4c6a-a4cf-7dceaa2ff21e.webp |
| skin/fairytail | n11 | original_n11_dwarf_fairytail_skin.webp | media-generation-0-ad995e5f-f8f9-4495-848b-b2e6087effa2.webp |
| skin/fairytail | n14 | original_n14_warper_fairytail_skin.webp | media-generation-0-2753f922-2584-44b8-89ae-f18541121f96.webp |
| skin/fairytail | n20 | original_n20_dragonslayer_fairytail_skin.webp | media-generation-0-8854e011-8171-4525-983c-b928b6fe493a.webp |
| skin/tensura | f6 | original_f6_copycat_tensura_skin.webp | media-generation-0-9cb4fad6-5bc5-402a-94fa-38e96cf4cd53.webp |
| skin/tensura | f2 | original_f2_holybeast_tensura_skin.webp | media-generation-0-ce2de026-157c-4078-9c4b-63f42e98fa5c.webp |
| skin/tensura | f11 | original_f11_valhart_tensura_skin.webp | media-generation-0-65a94b59-5880-47b2-82b5-6304a15eac14.webp |
| skin/tensura | n21 | original_n21_pharmacist_tensura_skin.webp | media-generation-0-0a94a438-22c9-4ce8-97b6-d54c5d0a6abb.webp |
| skin/tensura | f5 | original_f5_oiran_tensura_skin.webp | media-generation-0-ae5dfe7f-f144-4601-8e7f-1aa7ee2712be.webp |
| skin/tensura | n24 | original_n24_soulguide_tensura_skin.webp | media-generation-0-5c49a7fe-f6e7-490a-a6bc-56d4b506cfa5.webp |
| skin/tensura | p4 | original_p4_mage_thunder_tensura_skin.webp | media-generation-0-824f800a-e88c-4244-8fda-03f09bb57486.webp |
| skin/tensura | p17 | original_p17_kojiro_tensura_skin.webp | media-generation-0-aaa0becb-fc98-4be2-9fc6-190e3e61e345.webp |
| skin/trigun | f8 | original_f8_bountyhunter_trigun_skin.webp | media-generation-0-9f4dea37-f449-481e-84e2-99397f18abc9.webp |
| skin/trigun | n18 | original_n18_thief_trigun_skin.webp | media-generation-0-649617c8-b2ab-41f1-bed0-d94699e70ae7.webp |
| skin/trigun | n17 | original_n17_orator_trigun_skin.webp | media-generation-0-ae6ef31d-a873-43bd-b514-f18243e40523.webp |
| skin/trigun | n31 | original_n31_redmage_trigun_skin.webp | media-generation-0-e35b3b5c-435b-4c3e-84b8-0b71bc2ac5bf.webp |
| skin/trigun | n3 | original_n3_darkknight_trigun_skin.webp | media-generation-0-13fccff1-5549-4582-ab8f-b2ced461ebaf.webp |
| skin/trigun | n26 | original_n26_dollmaker_trigun_skin.webp | media-generation-0-488a983c-6cf1-4364-9666-675002350e84.webp |
| skin/madomagi | n4 | original_n4_blackmage_madomagi_skin.webp | media-generation-0-9764a672-9ec2-407e-bc5e-dc11733c2e4c.webp |
| skin/madomagi | p5 | original_p5_healer_madomagi_skin.webp | media-generation-0-55e0fa45-282c-49b6-919b-4090993673c6.webp |
| skin/madomagi | p19 | original_p19_aoi_madomagi_skin.webp | media-generation-0-373160de-7ba8-4444-b353-f825b2a3b9b2.webp |
| skin/madomagi | p20 | original_p20_leila_madomagi_skin.webp | media-generation-0-792facb1-637b-432e-ab07-44a9bfe19e82.webp |
| skin/madomagi | p21 | original_p21_honoka_madomagi_skin.webp | media-generation-0-0ef0993b-4071-485f-bff6-291548b91164.webp |
| normal | p3 | original_p3_mage_fire.webp | segen-work/ignis_raiden_original/ignis_original_watercolor.webp（既存原画・天野寄せ再生成なし） |
| normal | p4 | original_p4_mage_thunder.webp | segen-work/ignis_raiden_original/raiden_original_watercolor.webp（既存原画・天野寄せ再生成なし） |

