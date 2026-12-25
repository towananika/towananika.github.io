# 3人が自分の意志で暮らす仕組み

画面の名前は、ナギ＝ネセマ、レン＝ビモナ、カヤ＝カピマです。中の id（nagi、ren、kaya）と、コードの説明は前のままです。

操作していないナギ、レン、カヤが、つかれ、おなか、のど、人と話したい気持ち、遊び、静けさ、仕事、約束、仲のよさから、次にすることを自分で選びます。台本はありません。ブラウザの中だけで動き、外のサービスにはつなぎません。

- 見るページ：`live.html`（理由、迷ったほかの案、いまの気持ちも見える）。町は `src/place.js`
- 決める所と体の動きは分けてあります。どちらも画面なしで、node でも動きます。

## ファイル

| ファイル | 中身 |
|---|---|
| `people.js` | 名前（出すのはここだけ）、3人のちがい（起きる時間、好きな事、仕事、約束に早く着く分） |
| `mind.js` | 次にすることを選ぶ。うれしい事といやな事も点に入る。仕事と約束が先、残りは点の高い数個からくじで選ぶ |
| `body.js` | 道にそって動く。早送りしても引っかからない |
| `town.js` | 1日を回す。会話、さそい、約束、買い物、仕事、保存 |
| `mate.js` | いっしょに歩く人（動かしていない人）の意志 |
| `spots.js` `goods.js` `lines.js` | 場所、品物、言葉の表 |
| `page.js` | 見るページだけの物 |

## つなぎ方

### 町の1日
```js
const L = live({ w, seed, min: 420 });  // w は place(true) など。min は月曜0時からの分
L.step(dt);                             // 毎コマ。dt は現実の秒
hero.set(L.pose('nagi'));               // 立つ所、向き、動き、視線、表情。家の中や町の外なら hide
L.hold('nagi'); L.put('nagi', x, z, yaw); L.free('nagi'); // プレイヤーが動かす間 / 毎コマの位置 / 手をはなす
L.ask('nagi', { go: 'pier' });          // 頼む。{ wait: 秒 } もある。ことわる事もある
L.save(); L.load(保存した物);
```
`pose` の `act` は `'sit'` などの、していることの名前です。

### いっしょに歩く人
```js
const m = mind('kaya', { seed, saved });
const i = m.step(dt, sense);            // { x, z, hold, dash, act, say, look, feel }
m.ask({ kind: 'go', at: [x, z] });      // 'go' | 'wait' | 'come'
if (i.say) 吹き出し(m.line(i.say));      // say は鍵
m.save();
```
`sense` の形は `mate.js` の先頭にあります。ない物は省けます。

### 性格
`people.js` の `stay`（気持ちが残る分）、`late`（気持ちが来るまでの分）、`gap`（話す時の間）、`soothe`（いやな事のあとにしたくなる事）、`lean`（甘え方）、`brisk`（いやな事のあとの足の速さ）で変わります。いまの気持ちは `L.mood(L.by.nagi)` で読めます。

### 新しい地図
地図が `w.lives`（配列）を返すと、`spots.js` の仮の表の代わりに使います。形は `spots.js` の先頭にあります。要る札は home（3つ）、shop、station、meet、sit、sea、swim、read、shrine、ball、run、plant、far です。tap（水を飲める所）がなければ、駅と校庭を使います。`w.net.way(a, b)`（道にそった点）と `w.P.floor` も使います。

### 心臓と息
`src/heart.js` が、1人ずつの心拍と息を計算します（画面なし）。`crowd()` を1つ作り、毎コマ `HB.step(dt, id, { v, mode, slope, hot, sleep, sit, talk, tense, stride }, 目からの距離)` の返りを、`hero.set` の `body` に渡します。`body` がある時、体の息は `alive.js` の仮の息ではなく、この値で動きます。
気持ちは `HB.get(id).startle(強さ)`、`tense(強さ)`、`relief()`、`deep(回数)`。画面の言葉は `say(s)`。もとにした実測と、こちらで決めた数の区別は `src/heart.js` の先頭にあります。
見るページは `heart.html`（作り直しは `node tools/build-heart.cjs <場所>`）、検査は `node tools/heart-check.cjs <場所>` です。

## 確かめ方

`node tools/live-check.cjs <three と esbuild の場所>` で、28日を6通り動かして見ます。同じ日が続かないか、3人の個性が出るか、仕事と約束を守るか、画面に出る理由が本当の理由か、壁に入らないか、速さ。いっしょに歩く人の検査も同時に回ります。
見るページの作り直しは `node tools/build-live.cjs <同じ場所>` です。

## AIL
```
ail@0.4 doc:play/triathlon/src/live/README.md asof:2026-12-25
claim: decide(mind.js) と body(body.js) は分離, DOM なし | src: src/live | conf: high
claim: pick = 仕事・約束 → 点の近い候補から重みつきくじ | src: mind.js odds() | conf: high
claim: net.calls = なし (外のサービスにつながない) | src: src/live | conf: high
num: rate = 12 (現実1分=ゲーム12分) | src: town.js RULE | conf: high
claim: heart.js の s = hero.set の body (息の入口は1つ, alive.js の仮の息を置きかえる) | src: src/heart.js | conf: high
claim: heart.js の驚き・ため息・性格の倍率は設計値 (実測なし) | src: src/heart.js | conf: high
claim: 仕事・言葉・場所の表は仮 (差しかえる前提) | src: people.js, lines.js, spots.js | conf: high
claim: 本物のスマホでの軽さは未測定 | src: 2026-12-25 | conf: high
```
