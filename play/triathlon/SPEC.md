# トライアスロン（色のついた面と光・影の3D）SPEC

色のついた面に、光と影を入れて描いた3つの世界（現実・トライア・アスロン）を、光の駅伝のキャラを動かして、自由に動きまわる。

## 本人が決めたこと（2026-12-25）
- 「まずは３D空間で動くこと」「自由に移動する」「まずはワイヤフレームで作って」
- 「まずは物理空間を作ることをより優先」
- 見た目：「ワイヤフレームは 開発モードにのみ表示して」「フレームでキャラをみせることを非表示にする。」（2026-12-25）。ふつうは線なし。アドレスに `?dev` を付けた時だけ、面のふちの線を出す
- メインの曲は `music/`（「BGMいいのでは。適用して、あとで必要なら改善依頼する」）
- 「全キャラの年齢情報を削除」：キャラの年齢は、画面・データ・コメントのどこにも書かない。登場人物は全員大人（`src/who-new.js` の `adult: true`）
- ふつうの画面の世界は、現実とトライアの2つ。キャラは「光の駅伝」のキャラをもとにする

## 担当とファイル（重ならないように分ける）
| 担当 | ファイル |
|---|---|
| 顔の筋肉で表情を動かす仕組みと、見るページ | `kao.html` `kao.js` `src/kao.js` `src/muscle/` `tools/build-kao.cjs`（魅力の研究のスレッド） |
| 組み立て（画面・操作・カメラ・物理・遊び） | `index.html` `worlds.js`（できあがり。ここだけが作る） `src/main.js` `src/view.js` `src/camera.js` `src/input.js` `src/space.js` `src/sim.js` `src/rules.js` `src/phys.js` `src/draw.js` `src/sound.js` `src/auto.js` `test/` `tools/build.cjs` `tools/test.cjs` `vendor/`（Rapier） `card.webp` `SPEC.md` |
| 3Dキャラ | `src/hero.js` `src/poses.js` `src/asa.js` `frame.bin` `tools/bake-hero.cjs` `tools/frame.mjs` `src/motion/` `src/who-new.js` `src/chara.js` `chara.html` `chara.js` `tools/build-chara.cjs` `tools/body-fit.js` `tools/motion-check.js` |
| 3Dマップ | `src/place.js` `src/place/`（実在の場所の町と、同じ地形に建て直した町。`frame.js` は面の列を速くためる Frame、`shops.js` は駅前の通りの架空の店（本質・プレミアム・個性的の3つの型、中に入れる、`lives` に `shop`）、`homes.js` は住まいの型、`trees.js` は木の型、`clouds.js` は空の形の表、`paddy.js` は田の水・土手・あぜ、`far.js` は遠くの山と町の外の家なみ、`fan.js` は3つの時期、`plan.js` と`data.js` は道具が作った表で、手で直さない。使う画面には `w.credit` を必ず出す） `src/real.js` `src/tria.js` `src/athlon.js` `src/map/`（`scene.js` は町を描く所。`air.js` 空、`leaf.js` 近くの葉、`turf.js` 地面の色のむらと、見る人のまわりの草・稲・足元のかげ） `map.html` `map.js`（町を歩いて見るページ。`tools/map.cjs` で作る） `test/map.mjs` `tools/map.cjs` `tools/map-check.cjs` |
| 乗り物 | `src/ride.js` `src/ride-draw.js` `src/ride-pose.js` `test/ride.mjs` `test/ride-page.cjs` `tools/ride-test.cjs` |
| いっしょに歩く人の意志・町の暮らし | `src/live/` `live.html` `live.js` `tools/live-check.cjs` `tools/build-live.cjs` |
| 服 | `src/wear/` `wear.html` `tights.html` `resort.html` `wear.js` `wear.bin` `resort.bin` `tools/wear/` `tools/build-wear.mjs` `tools/build-wear-page.cjs` |
| 体型の標本のページ | `body.html` `body-data.json` `body-data.bin`（できあがり。もとと作り方は公開しない場所。NHANES の条件は「統計の報告と分析だけ」なので、測った人と1対1の数字や形は入れない。入れるのは集計と、統計から作った架空の人形だけ） |
| 声 | `voice/`（台本の文がそのまま鍵。文を変えたら録り直しが要る） |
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
- `finds`＝小さな光の場所 `[{x,y,z}]`。`lights[n].high`＝高くとべるようになるまで届かない灯（検査は `map-check` に `high` を付ける）
- `fine`＝近くだけ見せる線、`draw(live, 秒, …)`＝毎コマ描く物。画面へは `src/map/scene.js` の `stage(w)` が出す（マスに分けて、見えない所は描かない）
- 面の色は `F.fc`（`draw.js` の `FACE` の割合で地の色にまざる）。`F.glow=true` の面は自分で光る（窓・灯）。`F.wire=true` の線は `?dev` だけ。面のふちと同じ線も `?dev` だけになる（`F.sort()`）。ほかの線は、世界の中で太さのある細い棒になる
- 光：`w.pal.light = { sun, c, sky, gnd }`（なければ `view.js` の LIGHTS）、街灯は `w.lamps = [[x, y, z], …]`（近い6つ）。自分のシェーダーで使う時は `draw.js` の `LIGHT` を入れて `shade(色, 法線, 場所)`
- 組み立ては画面なし（node）でも動くこと

## 物理（`src/space.js`、Rapier 0.21.0）
- 1コマを約1/120秒に分ける。地面は高さの表のまま、かべは箱・円柱。人は足もとを0.42mうかせた筒で、ばねで立つ（段はのぼれる）
- 人は約200N（体重×脚の力で変わる）までしか押せない。だから軽い箱は動き、80kgの箱は動かない。6kgより軽くて低い物は、はさまったらまたぐ
- 水では、しずんだ分だけ浮く。`tools/test.cjs` が、落ちる速さ・すべる坂・浮く深さなどを式の値とくらべる

## 乗り物（`src/ride.js`、2026-12-25 本人「乗り物追加。」。種類・速さ・決まりは Claude の案）
- 電動スクーター（現実、約30km/h、段と階段は登れない）と、浮き舟（トライア、先のとがった小さな舟。立ってかじの棒を持つ。水の上も渡れる、約27km/h）。寸法と力は `KINDS`、色は `ride-draw.js` の `PAINT`
- 置いてある時は、`P.props` のただの重い物。乗ると `S.drive` が人の計算のかわりに動く。車輪のばね、タイヤの横の力、モーターの力で動かす
- 置き場所は、地図が `w.rides = [{ kind, x, z, yaw }]` を返せばそれ。なければ道のわきの平らな所を自分でさがす
- 「のる」「おりる」はボタンかキー F。止まってから降りる。乗ったままでは、灯はともらず、門もくぐれない
- 確かめ：`node tools/ride-test.cjs /tmp/b`（動き）、`node test/ride-page.cjs`（画面）

## 完了の条件
1. スマホ幅とPC幅で、3つの世界に入り、好きな向きへ動け、まわりを見られる。JSエラーと横はみ出しは0
2. `node tools/test.cjs <three と esbuild のある場所>` がすべてOK。`node tools/map-check.cjs`（道・はまる所・すりぬけ）と `node test/page.cjs`（画面）も
3. 初めての人が、画面の一文だけで動き出せる

## 作りなおし方
`mkdir -p /tmp/b && cd /tmp/b && npm i three@0.188 @pixiv/three-vrm@3.7 esbuild meshoptimizer`、そのあと `node tools/build.cjs /tmp/b`

## 夜（遊びの形）
- 本人の決定（2026-12-25）：悩みと願いの物語を自由に歩いて見つける。もう1つの町（トライア）へは、夢か無意識で行く。シーズン1はほぼ平和で、悩みを軽く見せる。朝の期限はあり、間に合わなくても何も失わず次の夜へ。期限は消せる。主人公は1人を選び、最初は3人。
- 流れ：夜の駅の会話 → 暗い画面で眠る → 夢の町（灯が3つ）→ 目がさめて、朝の駅。灯が1つともると朝の駅が開き、のこりは寄り道。時間が進むのは夢の中だけ。
- `src/night.js`＝決まり（一晩の長さは `LONG`、朝の駅を開ける灯の数は `NEED`）。`src/find.js`＝人ごとの灯の見つけ方（`HOW`）。`src/script/<id>.js`＝台本。`src/story.js`＝台本から場面の行を出す（`HEROES`・`SCRIPT` に足すと選べる）。`src/sky.js`＝残り時間を見せる空の明るさ。`src/people.js`＝人の名前と、町の人の役。
- ふつうの画面に出す世界は、現実とトライアの2つ。ほかは開発の時だけ `?dev` で開く。
- 現実と朝の駅は、実在の場所を公開データから写した町（`src/place.js`）。画面の左下に、いつも出典（`w.credit`）を出す。これはデータの使用条件なので消さない。地名は画面に出さない。自由に見て回る時の現実には、光の灯と門を置かない。
- 灯の見つけ方は、人の悩みごとにちがう（`src/find.js` の `HOW`）。ネセマ（nagi）：通りすぎて少し離れると、うしろで色がつく。もどってさわるとともる。ビモナ（ren）：近くで立ち止まると色がつき、さわるとともる。カピマ（kaya）：通りすぎてから、ふり返って待つと、光が追いついて、ひとりでにともる。
- 主役の服（`src/main.js` の `clothe`、形は `src/wear/looks.js` の `HERO`）：ネセマは雨上がりのケープとかさ。泳ぐ時と乗り物の上では、もとの服。
- ナギの魔法（`src/echo.js`、絵は `src/echo-draw.js`）：物を押すと、3秒おくれて、もう一度同じ向きに力が届く。重い物は1回では動かず、おくれて届く力と自分の力を合わせると動く。数はファイルの始めの `E`。
- 台本の形：`partner`、`start`、`hint`、`real = { gate }`（眠る前のひとこと）、`tria = { enter, wake[3], lit[3], chat[3], open }`、`home = { wake, enter }`、`meet`、`words`、`reply = { few, many, all }`（灯が1つ・2つ・3つ）、`late`（間に合わない朝ごとに1つ）、`end`。`start` は、相手の最後の行の2つあとから、暗い画面になる。形と字数は `test/night.mjs` が見る。
- 年齢の目安は、いまは画面にもページの説明にも出さない（本人 2026-12-25「その表現もまずはしないで」）。
- 選ぶ画面（`src/main.js` の `pick`）：1〜3人。夜は、台本のある人が先頭＝主役で、灯をともし、門を通るのは主役だけ。名前と、悩み・願い・得意の文は `src/people.js` の `NAME` と `PICK` だけを直す。
- いっしょに歩く人（`src/crew.js`）：体は1人ずつ `G.space.join` で同じ物理に入れ、意志は `src/live/mate.js` の `mind`。`together` が見える物をわたして動かし、`swap` で動かす人を替え、`ask` で頼む。はなれすぎたら、画面に入らない足あとの上へ出す。夜はトライアだけに出る。
- 世界の側で要る物：`w.lights` は3つ、`w.meet = { x, y, z, yaw }`（朝の駅で相手が立つ所）、`w.start`、`w.gate`。地形を差しかえても、これがあれば動く。
- 確かめ：`node tools/test.cjs /tmp/b`（決まりと、灯をまわる自動プレイ）、`node test/night.cjs`（始まりから朝まで、PC幅とスマホ幅の画面）、`node test/ride-page.cjs`（乗り物の画面）、`node test/voice.cjs`（声）、`node test/pick.cjs`（選ぶ画面と、いっしょに歩く所）。

## いまやることと、育つ仕組み（2026-12-25）

本人「成長するとか冒険のとか、なにをすれば良いのかがわからない」。

- 決まりと画面の文（日英）は `src/quest.js`。`goal()` が選ぶ1行を、矢印と距離といっしょに画面の上へいつも出す。光の柱（view.js の `marks`）は、次の灯に1本だけ。
- 灯1で高くとべる（`w.leap`）、灯2で魔法が遠くへ届く、灯3で速く走れる。ともした灯の数から計算し、別には保存しない。
- 小さな光6つ（`N.found`）。3つともすと「朝の駅へ帰る」が出て、朝のあとは次の人の夜へ進める。

## 早く始まり、軽く動く（2026-12-25）

本人「ゲームプレイするに、ロードが長すぎ」「重くなっているので最適化が必要かも」。

- 地形だけの土地（準備中）：`src/start.js`。`?world=start` の時だけ開く。`&at=x,z`（`src/land/base.js` と同じ m）で、地図の同じ場所に立つ。水の上なら、いちばん近い陸へ。物は `start(spot, add)` の `add(w, { F, D, P, at })` から足す（`F` は面、`P.solid` は当たり、`w.draw` は動く物）。確かめは `test/start.mjs`。出典は `w.credit` で必ず出す。 環境の音は `amb/amb.js`。`w.amb.now`（時刻・雨・ぬれ・風・木を打つ）で変わり、火の場所は `w.fires`。 絵は `src/start-scene.js` が `grow/`（地面、空、天気、がれき、火、家）を使う。街のようすは `src/start-save.js` が地図（`first.html`）の保存 `triathlon-first-v1` を読むだけで、書かない。保存がない時は見本が建つ。確かめは `node test/first-3d.cjs`。
- 目の高さを変えて歩く試作：`kurasu.html`（入口からはつながない、noindex）。`src/kurasu/` の `eyes.js`＝目の高さと使いやすさの計算、`shop.js`＝店の形と直し方、`page.js`＝画面。体は映さず、ゆれなし。土地は `grow/town.js`。作り直しは `node tools/build-kurasu.cjs /tmp/b`、出すたびに `kurasu/page.js?v=` を上げる。確かめは `node test/eyes.cjs`。
- 2Dの画面の環境の音：`amb/scene.js`（3Dも座標も要らない。使い方はファイルの頭）。確かめは `node test/scene-sound.cjs`。
- 起動：開いたら、題の画面と会話の前に、夢の町に立つ（本人「最初にすぐ世界に入る。」）。待つ間は町の絵と進み具合。題の画面、キャラ選択、はじまりの会話、言葉は「メニュー」から開く。音は、はじめの操作のあとに鳴る。確かめで題の画面から始めたい時は `?title`、待ち時間を測る時は `?perf`。
- 読む量：体は1人ずつ（`body/<名前>.pk.bin`）。出る人だけを読む。物理の部品は `vendor/rapier.wasm.gz` に分けた。`build.cjs` が `split.cjs` と `pack.mjs` を呼んで作る。`frame.bin` の ?v= を変えたら、main.js の `BODIES` も同じ番号にする。
- 描く部品（シェーダー）：`V.warm()` が、画面を止めずに裏で作る。場面が変わる時は、暗いまま `clear()` で待つ。
- 軽い塗り：人と服のシェーダーは大きく、本人の Windows（gram）では、はじめて開いた時に作るのに8〜10秒かかった。`quick.js` が `#ifdef LITE` の軽い版で描く。シェーダーの文に人ごとの数を直接書かず、uniform で渡す（3人で同じ部品を使うため）。
- 影：動かない町の影は `map/shadow.js` で焼いておき、5m 動いた時だけ焼き直す。毎コマ描くのは動く物だけ。
- 重い端末：0.6秒ごとのまん中の1コマが、3回続けて 26ms をこえたら、絵の細かさを1段下げる（4段）。3段目からは動く物の影も3コマに1回。余裕が20秒続けば1段もどす。段は端末に覚えておく。
- 言葉：`lang.js` が、画面とせりふの字幕を英語にする（端末の言葉で決まり、題の画面で替えられる）。日本語の文を変えたら、表も直して `node test/lang.cjs`。

## 寄る・引くと、跳ぶ
- 寄る・引くは `src/zoom.js` を使う。`zoom(canvas, { read, write, min, max })` だけで、スクロール・2本指・＋−0のキー・「もとの距離」が付く。ページの側に、自分の wheel や2本指の処理を書かない。
- 重力は、どの町も 9.8。跳ぶ高さは大人の実測（その場 0.34m、走って 0.42m）に、体の力の差をかける（`src/sim.js` の LEAP）。世界ごとに変える時は `w.leap`（倍率）。
- 0.42m までの段は歩いてのぼる。1.35m までの段は、跳ぶボタンで手をかけて上がる。確かめは `test/jump.mjs`。

## AIL
```
ail@0.4 doc:play/triathlon/SPEC asof:2026-12-25
claim: 決定 = 3D空間・自由移動・線だけから・3世界・キャラは光の駅伝・物理を優先・線は ?dev だけ、ふつうは面と光と影 | src: 本人 2026-12-25 | conf: high
claim: 担当 = 組み立て|キャラ|マップ をファイルで分ける; worlds.js は組み立てだけ | src: この SPEC | conf: high
claim: 本物のスマホでの速さは、まだ測っていない | src: 組み立て 2026-12-25 | conf: high
claim: 夜 = 眠って夢の町へ, 1灯で朝の駅が開く, 15分で朝(LONG、夢の中だけ進む), 失わず次の夜, 期限は消せる, 主人公はネセマ・ビモナ・カピマ(灯の見つけ方がちがう) | src: 本人の決定2026-12-25 + src/night.js | conf: high
```
