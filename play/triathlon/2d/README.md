# 2D の場面の絵（scene.html）

3D を動かさず、1枚の背景と立ち絵だけで見せる画面の絵。絵を替える時は、同じ名前のファイルを置きかえる。大きさ、火や窓の場所、目の場所がちがう時は `src/scene/story.js` の `BACK` と `PEOPLE` の数字も直し、`node tools/build-home.cjs <esbuild の場所>` で作り直す。

- `oka-asa`・`oka-yoru`（横長 1920×1080）と `-tate`（縦長 1080×1920）：`src/grow/` の町を、同じカメラで撮って、少しぼかした絵。夜は同じ場所に家が建っている。縦長がなければ、横長のまん中を使う
- `nagi-*`・`ren-*`：いまの3Dの2人を、背景なしで撮った絵。`-me` は、目をとじた時に重ねる小さな絵
- 地形のもとの表示（画面の右上と設定）は、この背景を使う間は消さない
- 確かめ：`node tools/scene-check.cjs [絵を置く所] [SP|PC] [言葉] [lampwin|lantern]`

## AIL
```
ail@0.4 doc:play/triathlon/2d/README.md asof:2026-12-27
claim: 実行中の3Dなし。背景1枚 + 立ち絵 + canvas 2D の光 | src: scene.html | conf: high
num: 見え始めるまで 121KB・約0.3秒、3Dの町(?world=start) 2409KB・約4.3秒 | src: 検査用ブラウザ、390x844、10Mbps、CPU 4分の1、gzip、各2回 | conf: mid(実機ではない)
claim: 絵の差しかえ = 同名ファイル + story.js の BACK/PEOPLE | src: src/scene/story.js | conf: high
```
