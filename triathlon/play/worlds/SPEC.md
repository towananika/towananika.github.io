# トライアスロン（線だけの3D）SPEC

線だけで描いた3つの世界（現実・トライア・アスロン）を、光の駅伝のキャラを動かして、自由に動きまわる。

## 本人が決めたこと（2026-12-25）
- 「まずは３D空間で動くこと」「自由に移動する」「まずはワイヤフレームで作って」
- 世界は、現実・トライア・アスロンの3つ。キャラは「光の駅伝」のキャラをもとにする
- 世界の順番、つながり、アスロンの意味、主人公は**未定**。決まるまで、どの世界からでも始められる形にして、順番や物語を画面に書かない

## 担当とファイル（重ならないように分ける）
| 担当 | ファイル |
|---|---|
| 組み立て（画面・操作・カメラ・物理・遊び） | `index.html` `worlds.js`（できあがり。ここだけが作る） `src/main.js` `src/sim.js` `src/rules.js` `src/phys.js` `src/draw.js` `src/sound.js` `src/auto.js` `test/` `tools/build.cjs` `tools/test.cjs` `SPEC.md` |
| 3Dキャラ | `src/hero.js` `src/poses.js` `src/asa.js` `frame.bin` `tools/bake-hero.cjs` `tools/frame.mjs` `src/motion/` `src/chara.js` `chara.html` |
| 3Dマップ | `src/real.js` `src/tria.js` `src/athlon.js` |

ほかの担当のファイルを変えたい時は、変えずに担当へ伝える。`worlds.js` は組み立てだけが作りなおす。

## つなぎ方（この形を変えない）
座標は m、y が上、向き `yaw` は 0 で +z、右手系。角度はラジアン。

**キャラ** `src/hero.js`
- `await cast('frame.bin')` → `{ ids, make(id) }`。`make(id)` → `{ root（three の Group）, look: { uInk, uBg }（線の色と地の色、`.value` は Color）, bikeMat, hit（足がついた瞬間だけ真）, head(), set(s, t, dt) }`
- `set` に毎コマ来る `s`：`{ mode: 'run'|'bike'|'swim', x, y, z, yaw, v, vy, air, slope, bank, pitch, tilt, dash, coast, acc, joy }`。`x,y,z` は足もと（泳ぐ時は体のまん中）

**マップ** `src/real.js` の `real(morning)`、`src/tria.js` の `tria()`、`src/athlon.js` の `athlon()` が返す物
- 必ず：`mode`、`P`（phys.js の `create`）、`pal`（`bg top ink dim road lamp hero` は 0〜1 の3つ組、`fog` `day` は数）、`frame`（draw.js の `Frame`）、`lights`（3つ。`{ x, y, z, from, back, float? }`）、`props`（`P.props`）、`start { x, y, z, yaw }`、`gate { x, y, z, yaw, r, up? }`、`water`（水面の高さ、なければ null）、`bound(p)`（世界のはしで止める）、`sound`
- あれば：`W`（道）と `route(s0, s1)`（自動の確かめが使う）、`rings`、`mills`、`weed`、`jelly`、`whale`、`fish`
- 線は1つの世界で4万本まで（スマホのため）。組み立ては画面なし（node）でも動くこと

## 完了の条件
1. スマホ幅とPC幅で、3つの世界に入り、好きな向きへ動け、まわりを見られる。JSエラーと横はみ出しは0
2. `node tools/test.cjs <three と esbuild のある場所>` がすべてOK
3. 初めての人が、画面の一文だけで動き出せる

## 作りなおし方
`mkdir -p /tmp/b && cd /tmp/b && npm i three@0.188 @pixiv/three-vrm@3.7 esbuild meshoptimizer`、そのあと `node tools/build.cjs /tmp/b`

## AIL
```
ail@0.4 doc:triathlon/play/worlds/SPEC asof:2026-12-25
claim: 決定 = 3D空間・自由移動・線だけから・3世界・キャラは光の駅伝 | src: 本人 2026-12-25 | conf: high
claim: 未定 = 世界の順番・つながり・アスロンの意味・主人公 | src: 引き渡しまとめ §2 | conf: high
claim: 担当 = 組み立て|キャラ|マップ をファイルで分ける; worlds.js は組み立てだけ | src: この SPEC | conf: high
num: 線の上限 = 40000/世界 | src: 目安（前回の最大39816） | conf: med
```
