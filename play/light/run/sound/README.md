# 光の駅伝の音（場面の曲・効果音・町の音）

2026-12-24、本人「音楽、BGMなどサウンドもいろいろ作ってね」「このゲームで健康、心地よくなってほしいね」。使い方は `../sound.js` の頭、聞くページは `../sound.html`、レースの曲は `../bgm.js`。

- どの曲も、レースの曲と同じ新しい節から作った。昔の曲・ほかのゲームの曲の引用はない。
- どの mp3 も、頭の 0.05 秒に目じるしの短い音があり、そこから 0.45 秒あとが中身（機械ごとの頭のすき間のちがいを、`sound.js` がこれで合わせる）。中身の長さと効果音の位置は `table.json`。
- 「休む時」の曲は、10秒で1回ふくらんで静まる。1分に6回のゆっくりした息と同じ速さ。治す効き目があるとは言わない。
- 町を歩く（`song-walk`、♩=88、28小節）・着がえ（`song-wear`、♩=112、20小節）・願いが叶う（`song-wish`、1回で終わる）は 2026-12-25 に足した（本人「いいBGMも作ろう。もう作ってあるものも参考すること」）。節は、レースの曲の川ぞいの節（A）と、タイトル（夜）の節（B）を、音声から聞きとって書いた。楽譜と作り方は `src/scenes.py`（道具は `src/band.py`）。音源2つを `/tmp/w/sf/` に、ほかの曲の頭0.12秒（目じるしの音）を `/tmp/w/out/mark.wav` に置いて `python3 scenes.py walk`。数字を変えれば作りなおせる。
- 楽器：Salamander Grand Piano（Alexander Holm、CC BY 3.0。画面に名前を出す）、VSCO 2 Community Edition（CC0）、MuseScore General（MIT）。

## 使った録音（すべて CC0。Freesound の録音を、FSD50K という研究用のまとめから、1本ごとの条件を見て取った）
- 夜の町：[outdoorurbannight.WAV](https://freesound.org/s/134953/)（jjastr1）
- 鳥：[general birdsong.wav](https://freesound.org/s/223127/)（keweldog）
- 鳥：[Birdsong 02 (Carmarthen).aif](https://freesound.org/s/245703/)（TicAshfield）
- 夜の虫：[Night Ambiance - 44.1k, 16-Bit Depth.aif](https://freesound.org/s/248103/)（DidntGoToFilmSchool）
- しずく：[Dripping Water.wav](https://freesound.org/s/249806/)（spookymodem）
- 足音・水たまり：[footsteps in a water puddle](https://freesound.org/s/249911/)（hintringer）
- ゴールの歓声・沿道の応援：[small crowd cheering](https://freesound.org/s/264377/)（HowardV）
- 足音・かわいた道：[Footsteps with Concrete and Gravel](https://freesound.org/s/321543/)（Alhoon）
- しずく：[cave 02](https://freesound.org/s/343741/)（rucisko）
- 夜の虫：[Down by the lake](https://freesound.org/s/363112/)（FractalStudios）
- スタートの合図：[Single Pistol Gunshot 3.3.wav](https://freesound.org/s/392229/)（morganpurkis）
- ぬれた道の車：[Cars driving on a wet road (3).MP3](https://freesound.org/s/396488/)（macdaddyno1）
- ぬれた道の車：[Cars driving on a wet road (2).MP3](https://freesound.org/s/396489/)（macdaddyno1）
- ゴールの拍手・沿道の拍手：[Crowd Cheer](https://freesound.org/s/397434/)（FoolBoyMedia）
- 駅前の人の集まり：[Crowd Waiting Menin Gate 2016.wav](https://freesound.org/s/399070/)（Stitlown）
- 足音・アスファルト：[Footsteps wind in treetops.WAV](https://freesound.org/s/402801/)（Lisework）
- 足音・ぬれた道：[walking on wet road.wav](https://freesound.org/s/404472/)（Ethanred1）
- 川：[RIVER](https://freesound.org/s/411844/)（SamuelGremaud）
- ゴールの歓声・沿道の応援：[Scored Basket at a Basketball Game](https://freesound.org/s/412162/)（phillyfan972）
- 駅前の話し声：[Pessoas A Falar Antes Do Teatro 14-03-18.m4a](https://freesound.org/s/424866/)（pedrovb）

ボタン・追いぬき・スパート・息・風・木の葉の音は、録音を使わず計算で作った。

## AIL
```
ail@0.4 doc:play/light/run/sound/README.md asof:2026-12-24
claim: 録音は全部 CC0（1本ごとの条件で確認）→ 名前を出す義務なし、一覧は残す | src: FSD50K dev/eval_clips_info の license | conf: high
claim: Salamander の名前は画面に出す義務あり | src: CC BY 3.0 | conf: high
num: 声との重なり（SII と同じ考え方の計算、0〜1）= いまの曲 女0.54 男0.68 / 迫力の版0.36 女0.53 男0.67 / +応援0.35 女0.49 男0.63 | src: 声が鳴る間は曲が半分になる設定で計算 | conf: med
claim: 人の耳・本物のスマホでは未確認 | src: 作った側の計算だけ | conf: high
```
