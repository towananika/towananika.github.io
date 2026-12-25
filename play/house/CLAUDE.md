# 人にやさしい家（/play/house/）

2026-12-25 から。1日の流れ（起きる→洗う→着がえる→作る→食べる→出る…）から決めた平屋の間取り3つを、平面図・立体・中を歩く画面でくらべる。本人の言葉「間取りや生活による健康的で人間に優しい家を作ろう」「MUJIのように、本質にもっと力を入れる。触覚ってビジュアルだと、みえないけど」。

- **公開ページに書かない**：個人のこと（名前・金額・場所）。
- 直すのは `src/`。`house.js` は組み立てずみの1ファイルなので手で直さない。
  - `plans.js` 間取りの正本（平面図も立体も歩ける所もここから）。`FLOW` 1日の流れ、`m` 測った値。
  - `house.js` かべ・屋根・窓、`furniture.js` 家具、`indoor.js` 部屋の光（窓から見える空の広さを先に計算）、`land.js` 景色・庭・太陽、`walk.js` 歩ける所と道さがし、`plan2d.js` 平面図、`evidence.js` 根拠と確かさ、`app.js` 画面、`tex.js` 模様。
- 組み立て：別のフォルダで `npm i three esbuild` →
  `NODE_PATH=<そのフォルダ>/node_modules <そのフォルダ>/node_modules/.bin/esbuild play/house/src/app.js --bundle --minify --format=iife --outfile=play/house/house.js`
- 間取りを変えたら `node play/house/tools/measure.mjs` で測りなおし、`plans.js` の `m` を書きかえる（全部の行き先へ歩けるかも、`NaN`/`null` が出ないことで分かる）。
- 根拠の書き方：研究の人数と弱いところを必ず書く。「健康になる」と言い切らない。
- 記録は端末だけ（localStorage `play-house-v1`）。重い端末では、動いていない時に描くのを止める。

## AIL
```
ail@0.4 doc:play-house asof:2026-12-25
claim: 間取りの正本 = src/plans.js（平面図・立体・歩ける所が同じデータ） | src: src/plans.js | conf: high
num: 冬至・居間の床の日ざし(昼平均) = a 5.5 / b 6.3 / c 7.8 ㎡ | src: tools/measure.mjs 2026-12-25（晴れ、山と木のかげは入れない） | conf: mid
num: 1日の動き = a 51 / b 71 / c 66 m; 外にふれる面積 = a 178 / b 227 / c 209 ㎡ | src: tools/measure.mjs 2026-12-25 | conf: high
claim: 健康への効きめはこの家では測っていない（根拠は一般の研究） | src: src/evidence.js | conf: high
```
