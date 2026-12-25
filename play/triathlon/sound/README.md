# 足音と、場所の音

光の駅伝のために集めた、本物の録音から持ってきた物（2026-12-25）。鳴らすのは `src/field.js`。

- `steps.mp3`（50KB）：足音12個。かわいた道6個と、ぬれた道6個。`play/light/run/sound/se.mp3` から切り出し、大きさをそろえた。切る時刻は `src/field.js` の `STEP`。
- 場所の音（夜、川、朝の鳥、駅前、橋の下）は、ここに写しを置かない。`play/light/run/sound/amb-*.mp3` を直接読む。

## 使い方

```js
import { field } from './field.js';
const F = field(audioContext, 出口のノード);
if (!F.step(強さ, { wet: 地面がぬれている })) 前の足音(強さ); // まだ読めていない時は false
F.place('night', 3);   // 3秒かけて、夜の町の音にかえる。null で消す
F.duck(true);          // 声が出ている間だけ、小さくする
```

`place` の名前：`night`（夜の町と虫）、`river`（川）、`hill`（鳥）、`station`（駅前）、`bridge`（橋の下のしずく）。海の波の録音はない。

## もとの録音（どれも Freesound の CC0。書かなくてもよいが、作者を残す）

| 音 | 番号と作者 |
|---|---|
| 足音 かわいた道 | 321543 Alhoon、402801 Lisework |
| 足音 ぬれた道 | 249911 hintringer、404472 Ethanred1 |
| 夜の町と虫 | 134953 jjastr1、248103 DidntGoToFilmSchool、363112 FractalStudios |
| 川 | 411844 SamuelGremaud |
| 鳥 | 223127 keweldog、245703 TicAshfield |
| 駅前 | 399070 Stitlown、424866 pedrovb |
| 橋の下のしずく | 249806 spookymodem、343741 rucisko |
| ぬれた道の車（場所の音のどれかに、まざっているかもしれない） | 396488、396489 macdaddyno1 |

## AIL
```
ail@0.4 doc:play/triathlon/sound asof:2026-12-25
claim: steps.mp3 = 足音12個（dry6, wet6） | src: play/light/run/sound/se.mp3 | conf: high
claim: 場所の音は play/light/run/sound/amb-*.mp3 を直接読む。あちらの名前を変えたらここも直す | src: src/field.js | conf: high
claim: 録音は全部 CC0 | src: 光の駅伝の音の記録（1つずつ確かめた物） | conf: high
claim: 海の波はない | conf: high
```
