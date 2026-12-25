# トライアスロン（色のついた面と光・影の3D）SPEC

色のついた面に、光と影を入れて描いた3つの世界（現実・トライア・アスロン）を、光の駅伝のキャラを動かして、自由に動きまわる。

## 本人が決めたこと（2026-12-25）
- 「まずは３D空間で動くこと」「自由に移動する」「まずはワイヤフレームで作って」
- 「まずは物理空間を作ることをより優先」
- 見た目：「ワイヤフレームは 開発モードにのみ表示して」「フレームでキャラをみせることを非表示にする。」（2026-12-25）。ふつうは線なし。アドレスに `?dev` を付けた時だけ、面のふちの線を出す
- メインの曲は `music/`（「BGMいいのでは。適用して、あとで必要なら改善依頼する」）
- 年齢の数字は画面に出さない
- 世界は、現実・トライア・アスロンの3つ。キャラは「光の駅伝」のキャラをもとにする
- 世界の順番、つながり、アスロンの意味、主人公は**未定**。決まるまで、どの世界からでも始められる形にして、順番や物語を画面に書かない

## 担当とファイル（重ならないように分ける）
| 担当 | ファイル |
|---|---|
| 組み立て（画面・操作・カメラ・物理・遊び） | `index.html` `worlds.js`（できあがり。ここだけが作る） `src/main.js` `src/view.js` `src/camera.js` `src/input.js` `src/space.js` `src/sim.js` `src/rules.js` `src/phys.js` `src/draw.js` `src/sound.js` `src/auto.js` `test/` `tools/build.cjs` `tools/test.cjs` `vendor/`（Rapier） `card.webp` `SPEC.md` |
| 3Dキャラ | `src/hero.js` `src/poses.js` `src/asa.js` `frame.bin` `tools/bake-hero.cjs` `tools/frame.mjs` `src/motion/` `src/who-new.js` `src/chara.js` `chara.html` `chara.js` `tools/build-chara.cjs` `tools/body-fit.js` `tools/motion-check.js` |
| 3Dマップ | `src/place.js` `src/place/`（実在の場所の町。`data.js` は道具が作った表で、手で直さない。使う画面には `w.credit` を必ず出す） `src/real.js` `src/tria.js` `src/athlon.js` `src/map/` `test/map.mjs` `tools/map.cjs` `tools/map-check.cjs` |
| 曲 | `music/`（使う画面には `CREDIT` を必ず出す） |

ほかの担当のファイルを変えたい時は、変えずに担当へ伝える。`worlds.js` は組み立てだけが作りなおす。

## つなぎ方（この形を変えない）
座標は m、y が上、向き `yaw` は 0 で +z、右手系。角度はラジアン。

**キャラ** `src/hero.js`
- `await cast('frame.bin')` → `{ ids, make(id) }`。`make(id)` → `{ root（three の Group）, look: { uInk, uBg, uFace }（線の色・地の色・面のこさ）, body: { mass, power, … }（体重 kg と、体重あたりの脚の力。`sim.js` の `wear` が物理へ入れる）, bikeMat, hit（足がついた瞬間だけ真）, head(), set(s, t, dt) }`
- `set` に毎コマ来る `s`：`{ mode: 'run'|'bike'|'swim', x, y, z, yaw, v, vy, air, slope, bank, pitch, tilt, dash, coast, acc, joy }`。`x,y,z` は足もと（泳ぐ時は体のまん中）

**マップ** `src/real.js` の `real(morning)`、`src/tria.js` の `tria()`、`src/athlon.js` の `athlon()` が返す物
- 必ず：`mode`、`P`（phys.js の `create`）、`pal`（`bg top ink dim road lamp hero` は 0〜1 の3つ組、`fog` `day` は数）、`frame`（draw.js の `Frame`）、`lights`（3つ。`{ x, y, z, from, back, float? }`）、`props`（`P.props`）、`start { x, y, z, yaw }`、`gate { x, y, z, yaw, r, up? }`、`water`（水面の高さ、なければ null）、`bound(p)`（世界のはしで止める）、`sound`
- あれば：`W`（道）と `route(s0, s1)`（自動の確かめが使う）、`rings`、`mills`、`weed`、`jelly`、`whale`、`fish`
- `P.solid`＝動かない当たり、`P.box`・`P.ball`＝押せる物（`mass fric bounce drag`）、`P.mover((秒) => { x, y（底）, z, hx, hy, hz, yaw } か null)`＝自分で動く物。null の間は当たりを外す
- `fine`＝近くだけ見せる線、`draw(live, 秒, …)`＝毎コマ描く物。画面へは `src/map/scene.js` の `stage(w)` が出す（マスに分けて、見えない所は描かない）
- 面の色は `F.fc`（`draw.js` の `FACE` の割合で地の色にまざる）。`F.glow=true` の面は自分で光る（窓・灯）。`F.wire=true` の線は `?dev` だけ。面のふちと同じ線も `?dev` だけになる（`F.sort()`）。ほかの線は、世界の中で太さのある細い棒になる
- 光：`w.pal.light = { sun, c, sky, gnd }`（なければ `view.js` の LIGHTS）、街灯は `w.lamps = [[x, y, z], …]`（近い6つ）。自分のシェーダーで使う時は `draw.js` の `LIGHT` を入れて `shade(色, 法線, 場所)`
- 組み立ては画面なし（node）でも動くこと

## 物理（`src/space.js`、Rapier 0.21.0）
- 1コマを約1/120秒に分ける。地面は高さの表のまま、かべは箱・円柱。人は足もとを0.42mうかせた筒で、ばねで立つ（段はのぼれる）
- 人は約200N（体重×脚の力で変わる）までしか押せない。だから軽い箱は動き、80kgの箱は動かない。6kgより軽くて低い物は、はさまったらまたぐ
- 水では、しずんだ分だけ浮く。`tools/test.cjs` が、落ちる速さ・すべる坂・浮く深さなどを式の値とくらべる

## 完了の条件
1. スマホ幅とPC幅で、3つの世界に入り、好きな向きへ動け、まわりを見られる。JSエラーと横はみ出しは0
2. `node tools/test.cjs <three と esbuild のある場所>` がすべてOK。`node tools/map-check.cjs`（道・はまる所・すりぬけ）と `node test/page.cjs`（画面）も
3. 初めての人が、画面の一文だけで動き出せる

## 作りなおし方
`mkdir -p /tmp/b && cd /tmp/b && npm i three@0.188 @pixiv/three-vrm@3.7 esbuild meshoptimizer`、そのあと `node tools/build.cjs /tmp/b`

## 夜（遊びの形）
- 本人の決定（2026-12-25、カードで「5つともおすすめで決める」）：悩みと願いの物語を自由に歩いて見つける。3つの世界は同じ町の3つの姿。現実 → トライア → アスロン → 朝の現実、開いた世界は行き来自由。朝の期限はあり、間に合わなくても何も失わず次の夜へ。期限は消せる。主人公は1人を選び、最初は3人。
- `src/night.js`＝決まり（一晩の長さは `LONG`、次の世界を開ける灯の数は `NEED`）。`src/find.js`＝人ごとの灯の見つけ方（`HOW`）。`src/script/<id>.js`＝台本。`src/story.js`＝台本から場面の行を出す（`HEROES`・`SCRIPT` に足すと選べる）。`src/sky.js`＝残り時間を見せる空の明るさ。
- ナギの見つけ方：灯のそばを通りすぎて少し離れると、うしろで色がつく。もどってさわるとともる。
- 台本の形：`partner`、`start`、`hint`、`real・tria・athlon = { enter?, wake[3], lit[3], open }`、`home = { enter? }`、`meet`、`words`（世界ごとに3つ）、`reply = { few 1〜3, many 4〜8, all 9 }`、`late`（間に合わない朝ごとに1つ）、`end`。形と字数は `test/night.mjs` が見る。
- 世界の側で要る物：`w.lights` は [駅, 神社, 学校] の順で `name` つき、`w.meet = { x, y, z, yaw }`（朝の駅で相手が立つ所）、`w.start`、`w.gate`。地形を差しかえても、これがあれば動く。
- 確かめ：`node tools/test.cjs /tmp/b`（決まりと、灯をまわる自動プレイ）、`node test/night.cjs`（始まりから朝まで、PC幅とスマホ幅の画面）。

## AIL
```
ail@0.4 doc:play/triathlon/SPEC asof:2026-12-25
claim: 決定 = 3D空間・自由移動・線だけから・3世界・キャラは光の駅伝・物理を優先・線は ?dev だけ、ふつうは面と光と影 | src: 本人 2026-12-25 | conf: high
claim: 未定 = アスロンの意味 | src: 引き渡しまとめ §2 | conf: med
claim: 担当 = 組み立て|キャラ|マップ をファイルで分ける; worlds.js は組み立てだけ | src: この SPEC | conf: high
claim: 本物のスマホでの速さは、まだ測っていない | src: 組み立て 2026-12-25 | conf: high
claim: 夜 = 1灯で次の世界, 15分で朝(LONG), 失わず次の夜, 期限は消せる, 主人公ナギのみ(レン・カヤ準備中) | src: 本人の決定2026-12-25 + src/night.js | conf: high
```
