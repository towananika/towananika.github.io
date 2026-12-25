# 人にやさしい家（/play/house/）

2026-12-25 から。1日の流れ（起きる→洗う→着がえる→作る→食べる→出る…）から決めた平屋の間取り4つを、平面図・立体・中を歩く画面でくらべる。いちばん新しいのは「ひなたの家」（d。d2 = 二人の時）。本人の言葉「間取りや生活による健康的で人間に優しい家を作ろう」「MUJIのように、本質にもっと力を入れる。触覚ってビジュアルだと、みえないけど」「日当たりよく、管理すやすく、健康な家になって欲しい」「実際の日差しを計算」。

- **公開ページに書かない**：個人のこと（名前・金額・場所・暮らしの事情）。日ざしの計算は「北緯35度の例」とだけ書く。
- 直すのは `src/`。`house.js` は組み立てずみの1ファイルなので手で直さない。
  - `plans.js` 間取りの正本（平面図も立体も歩ける所もここから）。`FLOW` 1日の流れ、`m` 測った値。
  - `house.js` かべ・屋根・窓、`furniture.js` 家具、`indoor.js` 部屋の光（窓から見える空の広さを先に計算）、`land.js` 景色・庭、`sun.js` 本当の太陽の動き（月ごとの21日）と天気、`rays.js` 日だまり・窓から入る熱・机の明るさ、`care.js` 手入れの表、`walk.js` 歩ける所と道さがし、`plan2d.js` 平面図、`evidence.js` 根拠と確かさ、`app.js` 画面、`tex.js` 模様。
- 組み立て：別のフォルダで `npm i three esbuild` →
  `NODE_PATH=<そのフォルダ>/node_modules <そのフォルダ>/node_modules/.bin/esbuild play/house/src/app.js --bundle --minify --format=iife --outfile=play/house/house.js`
- 間取りを変えたら `node play/house/tools/measure.mjs` で測りなおし、`plans.js` の `m` を書きかえる。日ざしは `node play/house/tools/sun.mjs d,a`。全部の行き先へ歩けるかは、`NaN`/`null` が出ないことで分かる。
- 根拠の書き方：研究の人数と弱いところを必ず書く。「健康になる」と言い切らない。
- 記録は端末だけ（localStorage `play-house-v2`）。重い端末では、動いていない時に描くのを止める。

## AIL
```
ail@0.4 doc:play-house asof:2026-12-25
claim: 間取りの正本 = src/plans.js（平面図・立体・歩ける所が同じデータ） | src: src/plans.js | conf: high
num: 冬至・家ぜんぶの床の日だまり(8〜17時平均) = d 13.1 / a 7.4 / b 9.3 / c 10.4 ㎡; 長くいる部屋 = d 6.3 / a 5.6 / b 6.6 / c 8.0 ㎡ | src: tools/sun.mjs と measure.mjs（別の計算法、差は約5%以内）2026-12-25（晴れ、山と木のかげは入れない） | conf: mid
num: 1日の動き = d 53 / a 51 / b 71 / c 66 m; 外にふれる面積 = d 198 / a 178 / b 227 / c 209 ㎡; 掃除する床 = d 38 / a 33 / b 43 / c 39 ㎡ | src: tools/measure.mjs 2026-12-25 | conf: high
num: 冬至の寝室の朝日 = 開けた土地 7:45、東に15度の山 9:10 | src: rays.js enters 2026-12-25 | conf: high
claim: 2列の四角い形（52.9㎡）も試してやめた（寝室の冬の日だまりが約1/10） | src: 2026-12-25 計算 | conf: high
claim: 健康への効きめはこの家では測っていない（根拠は一般の研究） | src: src/evidence.js | conf: high
```
