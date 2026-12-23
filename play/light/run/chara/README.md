# リナの絵くらべ（chara/）

同じ走り（`fig2.js` の `gait` と `joints`）を、3つの絵で見せるページ。

- 左：`../fig.js`（今の絵）／中：`../fig2.js`（描き直した2D）／右：`vrm.js` と `sample.vrm`（3Dの見本）
- `vrm-src.js` を直したら、まとめ直す：`npm i three @pixiv/three-vrm esbuild` → `npx esbuild vrm-src.js --bundle --minify --format=esm --legal-comments=eof --outfile=vrm.js`

## 使っているもの
- `sample.vrm`：pixiv の見本モデル「VRM1_Constraint_Twist_Sample」v1.0.1（© 2022 pixiv Inc.）。ファイルの中の利用条件は、再配布OK・改変と改変したものの配布OK・法人の商用OK・クレジット不要・反社会的な利用や憎悪表現は禁止（[VRM Public License 1.0](https://vrm.dev/licenses/1.0/)）。もとは [three-vrm の見本](https://github.com/pixiv/three-vrm/tree/dev/packages/three-vrm/examples/models)。
  変えた所：絵を小さくして 10.8MB → 2.9MB。色・タイツ・長そで・たすき・ゼッケンは、動かす時に `vrm-src.js` でつける。
- `vrm.js` の中身：[three.js](https://threejs.org/)（MIT）、[@pixiv/three-vrm](https://github.com/pixiv/three-vrm)（MIT）。

## AIL
```
ail@0.4 doc:play/light/run/chara asof:2026-12-23
claim: 3案 = fig.js(今) | fig2.js(2D描き直し) | VRM見本; 採用は本人が決める | src: user 2026-12-23 「バーチューバ…あれくらいに」 | conf: high
claim: sample.vrm license = 再配布・改変・商用OK, クレジット不要 | src: ファイル内 meta (VRMC_vrm) | conf: high
num: sample.vrm = 2.9MB; vrm.js = 780KB(圧縮 約200KB) | src: 実測 | conf: high
claim: 本物のスマホでの重さは未確認 | conf: high
```
