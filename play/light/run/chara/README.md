# 3Dのキャラ（chara/）

`index.html` は、同じ走り（`run.js` の `gait` と `fig2.js` の `joints`）を3つの絵で見せる「リナの絵くらべ」。6人の案は `../cast/`。

- 左：`../fig.js`（今の絵）／中：`../fig2.js`（描き直した2D）／右：`vrm.js` と `sample.vrm`（3Dの見本）
- `vrm-src.js` を直したら、まとめ直す：`npm i three @pixiv/three-vrm esbuild` → `npx esbuild vrm-src.js --bundle --minify --format=esm --legal-comments=eof --outfile=vrm.js`

## 6人（`../cast/`）
同じ体（`sample.vrm`）を6回使い回し、ちがう所は計算で作る。だから、人がふえても読む量はほとんどふえない。
- `who-src.js`：だれがどんな見た目か（髪のふさ・目の色・顔・服・目印・立ち姿 `stand`・影 `shade`）。**ふつうはここだけ直す。**
  - 華やかさ（2026-12-24、本人「バーチューバ級になってほしい。いまは地味かな」。まずリナだけ）：`lux`（ふちの光・細い毛 `wisps`）、髪の色 `dip`・`tip`・`ac`・`hi2`、目の `lux`・`star`、`wear.art`（服の絵）・`armBands`・`bands`（うでと足の帯）、`cloth`（すその布・流れる帯。`hair-src.js` のゆれをそのまま使う）。`cloth` を足すときは短パンの上に重ね、肌は出さない。
  - 3D VTuber のモデル作りで使われる見せ方（2026-12-24、本人「もっとYoutubeとか、３Dモデルのこと参考してほしいな」）：前髪の影を顔に落とす（髪と同じ形を下へずらし、顔の印の上だけに重ねる。`STYLE.hairDrop`・`hairShade`）、髪ごしにまゆとまつげを見せる（`STYLE.through`）、顔の面の向きを丸い形に近づけて影を割らない（`STYLE.smooth`）。ここまでは6人共通。リナだけ：髪を大・中・細の3段の束に（`prof: 'leaf'`）、つやを1束に1つのはっきりした形に（`hairTex` の `lux`）、服のしわ（`wear.folds`）。
  - 描く順番：VRM の体は `renderOrder` が19くらいから始まる。髪とその影は100より後ろに置く（前に置くと、顔の印がまだなくて重ならない）。
  - リナの服（2026-12-24、本人がカードで「オレンジのスウェット」を選び、「服は私の個人的な趣なので、そのキャラが好きな服をきてもいいかも」）：服は**その子が自分で選んだ理由**から決める。色は主役1つ、かざりは少なく。前の「ほうき星のユニフォーム」は「ちょっとださい」でやめた。
  - 上着の形 `wear.fit`＝`{ hem, gather, puff, sleeve, slim }`：すその高さ・しぼり・ふくらみ・そでの太さ・胴の細さ。使うと、半そでの先と長そでが1枚のそでにつながる。
  - 体（6人共通、本人「３Dモデルで体型を強化、顔も。」）：足の線は `cast-src.js` の `LEG`（ひざは細く、ふくらはぎは高い位置に。足首はもう細くしない）と `runner`（筋肉のふくらみ）。肩とそでは、いちばん近い体の点の重みを写して動かす。胸のゆれ用の骨は使わない。横顔は `STYLE.profile`。
  - すそ `w.skirt`（`skirt-src.js`、2026-12-24）：1枚につながった輪。太ももに当たる所だけ持ち上がる。ひらひらした帯やリボンは今までどおり `w.cloth`。 下のズボンは濃い色にして、腰に近い所だけ `wear.waist`（スカートと同じ色）。走って布が上がっても、白いものが見えたり、腰に濃い色がはみ出したりしない。
  - 目：光は絵から外して2.2mm手前の板（`glint`）、ひとみの中心は4.2mm奥。足首（`../fig2.js` の `foot`）は、のびる側36°・上がる側20°まで。
  - 軽さ：髪の断面は6角、顔の影は前の髪だけ。重くなったら、まず髪のふさの数を見る（リナは三角形の半分以上が髪）。
  - 頭と髪の形（2026-12-24、本人「顔と頭、髪の改善をやるべきかな。調査が必要」）：頭の丸みと首すじは `hair-src.js` の `FORM` の数字だけで決まる。ふさは `flow({ az, to, y, … })` でこの面にそわせ、大・中・小にして毛先を寄せる。つやは `hair.flow: 1`、面のなめらかさは `hair.round`。いまはリナだけ。ほかの5人は前の `guide` のまま。
  - 顔のうすい影（鼻・下くちびるの下・ほおの外がわ）と口の線、下まつげは `STYLE.form`（0で元の顔）。
- `face-src.js`：顔の画風（`STYLE`＝全員に共通の線の太さ・目の大きさ・まつげ・影）と、目・まつげ・肌の絵。1人ずつの顔のちがいは `who-src.js` の `face`。
- `cast-src.js`：体から作り分けるしくみ／`hair-src.js`：髪のふさと、ゆれ／`rig-src.js`：走りの関節どおりに体を曲げる
- 走る場面（`../index.html`、8人）は、この体をそのまま使わず、軽い体 `lite.bin` を使う：`node play/tools/bake-lite.cjs <meshoptimizer を入れたフォルダ> [id,…]` が、`cast-src.js` の `bake()` で全員を1つずつ焼く（骨22本・三角形 約8,400〜10,200・絵1枚）。**`who-src.js` か `cast-src.js` を直したら、`vrm.js` をまとめ直し → 焼き直す。**
- `leg-src.js`：脚の形（2026-12-24、本人「ふくらはぎなど非現実的だ」「運動する女子の足ではなさそう」）。女子大学生の長距離選手の計測に近づけた。変える時は表 `TO`・`MUSCLE` だけを直して、まとめ直し → 焼き直す
- `flesh-src.js`：服から出ている肌（首・うで・足）の筋肉（2026-12-25、本人「キャラの筋肉がみえるようにより詳細化」）。三角形も `lite.bin` も変えず、筋肉の表 `MUSCLE` から面のかたむきの絵を1枚、読みこみの時に作る。直したら `race.js` をまとめ直すだけ（焼き直しはいらない）
- `lite-src.js`：軽い体を動かして描く（1人 描画2回）。髪と布のなびき `sway`・スカート・まばたき・口は頂点の計算。`uFl` は道の映りこみ（上下を返す）
- `race-src.js`（まとめ役・影・光の尾・にじむ光）、`world-src.js`（町・応援の人・空）、`art-src.js`（窓・12種類の店・看板の絵）→ まとめて `../race.js`：`npx esbuild race-src.js --bundle --minify --charset=utf8 --format=esm --legal-comments=eof --outfile=../race.js`
- 焼いてある12人（走るのは ココ・ソラ・ユナ・リナ と `toki`・`mata`・`kagami`・`biri` の8人）：上の6人と、`toki`（時間がない子）・`mata`（やり直している子）・`tou`（遠くから来た子）・`mori`（家をあけられない子）・`biri`（成績がいちばん下だった子）・`kagami`（共感するふりをする子）。名前は本人が決めるまで空のまま（画面では「7番の子」）。
- 決まり：目印は1人に1つ、悩みから。影の形はその子だけ。6人とも成人。体の強調・透け・張りつきなし。

## 使っているもの
- `body.vrm`：`sample.vrm` から、6人では使わないもの（もとの髪、使わない表情、法線の絵、髪のゆれ骨の設定）を外したもの。約1.3MB（圧縮 約0.63MB、もとは圧縮 約1.2MB）。`node play/tools/slim-body.js` で作り直す。使う表情をふやす時は、その `KEEP` に足す。`sample.vrm` は、この絵くらべのページと、作り直しの元に使う
- `sample.vrm`：pixiv の見本モデル「VRM1_Constraint_Twist_Sample」v1.0.1（© 2022 pixiv Inc.）。ファイルの中の利用条件は、再配布OK・改変と改変したものの配布OK・法人の商用OK・クレジット不要・反社会的な利用や憎悪表現は禁止（[VRM Public License 1.0](https://vrm.dev/licenses/1.0/)）。もとは [three-vrm の見本](https://github.com/pixiv/three-vrm/tree/dev/packages/three-vrm/examples/models)。
  変えた所：絵を小さくして 10.8MB → 2.9MB。色・タイツ・長そで・たすき・ゼッケンは、動かす時に `vrm-src.js` でつける。
- `vrm.js` の中身：[three.js](https://threejs.org/)（MIT）、[@pixiv/three-vrm](https://github.com/pixiv/three-vrm)（MIT）。

## AIL
```
ail@0.4 doc:play/light/run/chara asof:2026-12-24
claim: 絵 = 3D(VRM)に決定 | src: user 2026-12-23 カード「VTuberと同じ形式の3D」 | conf: high
claim: 6人 = sample.vrm 1つ + 計算の髪/目/服/影; 直すのは who-src.js | src: このフォルダ | conf: high
claim: sample.vrm license = 再配布・改変・商用OK, クレジット不要 | src: ファイル内 meta (VRMC_vrm) | conf: high
num: sample.vrm = 2.9MB; vrm.js = 約1.06MB(圧縮 約282KB) | src: 実測 | conf: high
claim: 目標の顔 = 「切れ長の目・細いあご」(画風1+3の中間) | src: user 2026-12-24 カード | conf: high
claim: 町も3D (world-src.js), 画像の追加読みこみ0; 重い端末は LV の順に軽くする | src: user 2026-12-24「背景をより美しく、登場人物も３Dに」 | conf: high
claim: 12人 = lite.bin (焼いた軽い体); who/cast-src を直したら焼き直す | src: このフォルダ | conf: high
claim: 本物のスマホでの重さは未確認 | conf: high
```
