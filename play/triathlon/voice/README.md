# トライアスロンのキャラの声（play/triathlon/voice/）

2026-12-25、本人「声追加」。

| だれ（id） | 声 | 決め方 |
|---|---|---|
| ネセマ（`nagi`） | 低めで落ち着いた声 | 本人が見本3つから選んだ |
| ビモナ（`ren`） | 高めで元気な声、少しハスキー | 本人「声はまずおすすめでいれて」 |
| カピマ（`kaya`） | あたたかく落ち着いた声、ゆっくりめ | 同じ（Claude のおすすめ） |

声を替える時は、`src/ref/<id>.wav` と `src/cast.json` の文を替えて、その人の文を全部録り直す（1人5分ほど）。町の人の声はまだない。

せりふは台本（Claude の案）なので、これからも変わる。

声は AI（[Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS)、Apache-2.0）で作った架空の声。実在の人や、ほかの作品のキャラの声はまねない。全員、大人の声にする。

## ファイル
- `voice.js`：鳴らす部品
- `lines.json`：`{ だれ: { say: { 文: [mp3, 長さ] }, air: { file, pace, in, ex } } }`。`src/make.py` と `src/air.py` が書く。手で直さない
- `nagi/` `ren/` `kaya/`：1文に1つの mp3 と、息（`air.mp3`）。3人で211文、約4MB。使う時に、その場面の分だけ読む
- `src/`：声を作る道具。`cast.json` と `ref/` が声の元、`list.mjs` が台本から文を集める

## 使い方
```js
import { voice } from '../voice/voice.js';
const v = voice(ac, out, { dir: 'voice/', duck: (on) => { /* せりふの間、曲を下げる */ } }); // ac・out は sound.js のもの
v.ahead('nagi', ['おやすみ', …]);  // 次に使う音だけ、先に読む
v.say('nagi', 'おやすみ');         // 台本の文をそのまま渡す。返り＝長さ（秒）。音のない文は 0 で、何も起きない
v.hush();                          // 次の行へ進む時、場面を切りかえる時
v.move('nagi', { mode, v }, dt);   // 走る、こぐ時の息。毎コマ呼ぶ。泳ぐ時は、だまる
v.move('nagi', { mode, v }, dt, h.s);   // src/heart.js の体の値を渡すと、吸う・吐くの向きが変わるたびに1回鳴り、肩の動きと合う
v.set(false);                      // 声だけを消す（曲と足音は残る）
```

## 台本が変わった時
変わった文だけ録り直し、消えた文の音は消える。mp3 の名前は文から作るので、古い音が残って鳴ることはない。
1. Python に `torch`（CPU 版でよい）`qwen-tts faster-whisper praat-parselmouth pykakasi soundfile scipy`、ほかに ffmpeg と node を入れる。メモリは15GB
2. `node src/list.mjs <nagi.js> <ren.js> <kaya.js> <player.js> > <work>/list.json`（出てくる全員の文が入る）
3. `python src/make.py say <work> <work>/list.json <id>`（まだ録っていない文だけ録る。70文で約5分）。気に入らない文は、その文だけの list を渡し、`<id> <id> 3` のように回数をふやす
4. `python src/make.py check …`：機械の聞き取りと声の高さで、よい回をえらぶ。読みちがいは `make.py` の `YOMI` に、かなを足す
5. `python src/make.py pack …`

息は `python src/air.py <work> <id>`。もとの音は freesound の 245596 と 202271（FSD50K の CC0）。

## 歌声（試作1、2026-12-25 本人「あとそれらを美しく歌える声を作りたい」）
聞くページ：`index.html`。3人とも、歌詞なしの「ラ」（試作2）。`song/<id>.mp3`＝声だけ、`song/<id>-band.mp3`＝その人の曲に重ねた形、`song/three-band.mp3`＝最後の曲に3人を重ねた形。どれも1拍目が0秒。曲の方を変えたら、`-band` を作り直す。
- 作り方：話し声の声の元から録った短い「らー」（`src/ref/sing-<id>.wav`）を、WORLD（森勢将雅、修正BSD。Python からは pyworld、MIT）で譜面 `src/score.json` の高さと長さに組み直す。ふるえ、強弱、音のつなぎ、息つぎは `src/sing.py` の計算
- `python src/sing.py make src/score.json <id> <歌.wav>` → `check`（高さと出だしのずれ）→ `mix`（息つぎと響き、曲に重ねる）。最後の曲は、先に `three` で3人の譜面を作る
- 機械っぽさを減らすため：1音ごとに出だし・強さ・ふるえを少しずつ変える、音が変わる時に行きすぎてからもどる、息まじりで入って息で終わる、ふるえと一緒に大きさもゆれる
- 歌を学習した道具（SoulX-Singer など）は使っていない。約4万2千時間の歌から声を分けて学習していて、元の歌の許可が論文に書かれていないため
- 歌詞：`python src/mora.py <置き場> <id> <か,き,…> 2`（音節を録る）→ `python src/bank.py <置き場> <id> bank.json` → 譜面の1音を `[高さ, 始まりの拍, 長さの拍, 強さ, "か"]` にして `sing.py make … bank.json`。ネセマの16音の歌詞は、機械の聞き取りで全部合った（2026-12-25）
- 主題歌「おそくなったけど」（試作1）：`song/theme.mp3`（通し）、`song/theme-chorus.mp3`（サビ）。曲と歌詞は BGM の担当が作った
- 本人は、3人の声が重なる曲を「きれいだった」と言った（2026-12-25）。声と重なり方は、これを土台にする

## AIL
```
ail@0.4 doc:play/triathlon/voice asof:2026-12-25
claim: nagi の声 = A 低めで落ち着いた声 | src: 本人がカードで選択 2026-12-25 | conf: high
claim: ren = B 高めで元気, kaya = A あたたかい = おすすめで先に入れた (あとで替えてよい) | src: 本人 2026-12-25「声はまずおすすめでいれて」 | conf: high
claim: 声の元 (ref/*.wav) の終わりに0.5秒の無音を付ける; ないと前の文の終わりが混ざる | src: 2026-12-25 録音 | conf: high
claim: 道具 = Qwen3-TTS 1.7B (VoiceDesign で声の元 → Base で全文), Apache-2.0 | src: huggingface.co/Qwen | conf: high
claim: せりふは「だれ＋文」で引く; 音のない文は 0 を返して黙る | src: voice.js | conf: high
claim: 自然さ・アクセントは機械では確かめていない | src: Claude は音を聞けない | conf: high
claim: 歌声 = 自分の話し声の「らー」を WORLD で譜面に合わせる; 歌を学習した道具は使わない | src: arxiv 2602.07803 に学習した歌の許可の記載なし | conf: high
num: 3人の歌 (試作2, 響きなし) = 高さのずれ 最大 nagi 12, ren 20, kaya 16セント; 出だしのずれ 最大 nagi 23, ren 24, kaya 52ミリ秒 (うち±14はわざと) | src: sing.py check 2026-12-25 | conf: high
```
