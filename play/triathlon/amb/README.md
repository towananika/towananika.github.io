# 環境の音（2026-12-25）

海辺の土地を、癒しの場所にするための音。本物の録音で、近づくと大きくなり、時刻と天気で入れかわる。
聞くページ： https://towananika.github.io/play/triathlon/amb/ 。使い方は `amb.js` の頭。音は合わせて約1.5MB で、はじめて要る時に1つずつ読む。

## 録音（すべて Freesound、CC0 1.0。2026-12-25 に各ページで確かめた）

| ファイル | 元の録音 | 作者 |
|---|---|---|
| `sea.mp3` | [Calm ocean waves](https://freesound.org/s/578524/) | SamsterBirdies |
| `grass.mp3` | [PrairieSummer_ambience.wav](https://freesound.org/s/351609/)（高い草と弱い風。遠くに鳥） | dsebeste |
| `fire.mp3` | [Campfire Close Crackling Sticks.mp3](https://freesound.org/s/588401/) | FunWithSound |
| `rain.mp3` | [180219 Rain, modulating light drips on leaves BAHAMAS.flac](https://freesound.org/s/572267/) | TRP |
| `drip.mp3` | [Water dripping after the rain](https://freesound.org/s/628404/) | xkeril |
| `night.mp3` | [AMB_Rural_Summer_Night.wav](https://freesound.org/s/425425/) | AnthonyRamirez |
| `birds.mp3` | [Meadow.wav](https://freesound.org/s/440807/) | PuzzleAudio |
| `taps.mp3` | [Hammering_Wood.wav](https://freesound.org/s/204946/)（6回分を切り出し、部品が3〜5回ずつ打つ） | CapsLok |

`lamp.mp3` は録音ではなく、`lamp.py` で書いた短い音楽（ピアノの音：Salamander Grand Piano、Alexander Holm、CC BY 3.0）。使う画面に `CREDIT` を出す。

## 作り方
`RAW=<録音の番号.mp3 のフォルダ> LAMP=/tmp/lamp.wav python3 make.py`。元は Freesound の試し聞き用 mp3（約128kbps）。終わりの3秒を頭に重ねて、つなぎ目をなくしている。

## 確かめたこと
- ブラウザで鳴らし、つなぎ目の段差が、どの音でもほかの所の大きめの段差（上から0.1%）より小さい。
- 時刻、天気、場所を変えると、鳴る種類と大きさが変わる。JS のエラーなし。
- 耳では確かめていない（Claude は音を聞けない）。人の声や車の音がまじっていないかは、波形の絵で見ただけ。

## AIL
```
ail@0.4 doc:amb/README.md asof:2026-12-25
claim: 録音8つは全部 CC0 | src: 各 freesound ページ | conf: high
claim: 部品 = amb.js ambient(ac,out,{dir}) put/update/lamp | src: amb.js | conf: high
num: 合計 = 約1.5MB (目安 2MB 以下) | conf: high
claim: 耳での確認は未 | conf: high
```
