# トライアスロンのキャラの声（play/triathlon/voice/）

2026-12-25、本人「声追加」。ナギの声は、見本3つから本人が A「低めで落ち着いた声」を選んだ。せりふは台本（Claude の案）なので、これからも変わる。

声は AI（[Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS)、Apache-2.0）で作った架空の声。実在の人や、ほかの作品のキャラの声はまねない。全員、大人の声にする。

## ファイル
- `voice.js`：鳴らす部品
- `lines.json`：`{ だれ: { say: { 文: [mp3, 長さ] }, air: { file, pace, in, ex } } }`。`src/make.py` と `src/air.py` が書く。手で直さない
- `nagi/`：1文に1つの mp3 と、息（`air.mp3`）
- `src/`：声を作る道具。`cast.json` と `ref/` が声の元、`list.mjs` が台本から文を集める

## 使い方
```js
import { voice } from '../voice/voice.js';
const v = voice(ac, out, { dir: 'voice/', duck: (on) => { /* せりふの間、曲を下げる */ } }); // ac・out は sound.js のもの
v.ahead('nagi', ['おやすみ', …]);  // 次に使う音だけ、先に読む
v.say('nagi', 'おやすみ');         // 台本の文をそのまま渡す。返り＝長さ（秒）。音のない文は 0 で、何も起きない
v.hush();                          // 次の行へ進む時、場面を切りかえる時
v.move('nagi', { mode, v }, dt);   // 走る、こぐ時の息。毎コマ呼ぶ。泳ぐ時は、だまる
v.set(false);                      // 声だけを消す（曲と足音は残る）
```

## 台本が変わった時
変わった文だけ録り直し、消えた文の音は消える。mp3 の名前は文から作るので、古い音が残って鳴ることはない。
1. Python に `torch`（CPU 版でよい）`qwen-tts faster-whisper praat-parselmouth pykakasi soundfile scipy`、ほかに ffmpeg と node を入れる。メモリは15GB
2. `node src/list.mjs nagi <台本 nagi.js> <player.js> > <work>/list.json`
3. `python src/make.py say <work> <work>/list.json nagi nagi 2`（1文に2回録る。40文で約5分）
4. `python src/make.py check …`：機械の聞き取りと声の高さで、よい回をえらぶ。読みちがいは `make.py` の `YOMI` に、かなを足す
5. `python src/make.py pack …`

息は `python src/air.py <work> nagi`。もとの音は freesound の 245596 と 202271（FSD50K の CC0）。

## AIL
```
ail@0.4 doc:play/triathlon/voice asof:2026-12-25
claim: ナギの声 = A 低めで落ち着いた声 | src: 本人がカードで選択 2026-12-25 | conf: high
claim: 道具 = Qwen3-TTS 1.7B (VoiceDesign で声の元 → Base で全文), Apache-2.0 | src: huggingface.co/Qwen | conf: high
claim: せりふは「だれ＋文」で引く; 音のない文は 0 を返して黙る | src: voice.js | conf: high
claim: 自然さ・アクセントは機械では確かめていない | src: Claude は音を聞けない | conf: high
```
