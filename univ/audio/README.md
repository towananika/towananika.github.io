# 現来書院の校歌と学習BGM（2026-12-23 ひびき「学校の歌と学習ページのBGMほしいな。」）

すべて自作（曲・編曲：現来書院）。買った音源・ほかの人の曲・AI の作曲サービスは使っていない。

| ファイル | 中身 | 使う所 |
|---|---|---|
| `anthem.mp3` | 校歌「現と来の光」歌つき（1番は独唱から、2番は4声の合唱） | ミュージック → 校歌・BGM |
| `anthem-inst.mp3` | 校歌の伴奏だけ | 同じ |
| `bgm-library.mp3` | 図書館（集中）：アップライトピアノ、♩=63 | マイ学習の ♪（`js/bgm.js`）とミュージック |
| `bgm-morning.mp3` | 朝の講堂（始める時）：ピアノと弦、♩=76 | 同じ |
| `bgm-night.mp3` | 夜の自習室（夜の復習）：エレピと小さなビート、♩=68 | 同じ |
| `bgm-courtyard.mp3` | 中庭（ひと休み）：ギターとフルート、♩=80 | 同じ |

- BGM の旋律は校歌の旋律を2倍にのばしたもの。歌は入れない（読む時、言葉のある音楽と話し声がいちばんじゃまになる：Vasilev ほか 2018、65の研究のまとめ。言葉のない音も少しはじゃまになるので、はじめは鳴らさない）。
- 音を差しかえたら `js/bgm.js` の `V`（`?v=1`）を上げる。

## 作り方
`src/` の Python で作りなおせる（`song.py` が楽譜。歌・伴奏・BGM が同じものを読む）。
1. VOICEVOX ENGINE（docker `voicevox/voicevox_engine:cpu-latest`、:50021）を動かして `sing.py` → 歌声を1声ずつ。
2. FluidSynth と音源で `anthem.py`（校歌）・`bgm.py`（BGM）。
   音源と書き出し先は `/tmp/w/`（`sf/`・`out/`）と書いてあるので、先に置く。
3. `check.py pitch|asr|level` で、音程・歌詞の聞きとり・音量を測る。

## 権利とクレジット
- 歌声（商用・非商用とも可、クレジットが要る。ミュージックの画面に出している。消さない）：VOICEVOX:波音リツ、VOICEVOX:九州そら、VOICEVOX:WhiteCUL、VOICEVOX:四国めたん、VOICEVOX:玄野武宏、VOICEVOX:雀松朱司、VOICEVOX:剣崎雌雄
- 楽器：MuseScore_General.sf2（MIT License。FluidR3 © 2000-02 Frank Wen、FluidR3Mono © 2014-17 Michael Cowgill、MuseScore_General © 2018-19 S. Christian Collins、Temple Blocks © 2002 Ethan Winer、Drumline Cymbals © 2016 Michael Schorsch）
- ピアノ：UprightPianoKW（FreePats、CC0）

## AIL
```
ail@0.4 doc:univ/audio asof:2026-12-23
claim: 校歌・BGM4曲 = 自作の楽譜(src/song.py) + VOICEVOX合唱 + MuseScore_General(MIT)/UprightPianoKW(CC0) | src: src/*.py | conf: high
num: 歌の音程のずれ |err|>50セント = 0音 (23声部, 最大49セント) | src: check.py pitch 2026-12-23 | conf: high
num: 歌詞の聞きとり(Whisper small) 1番の1・2行目と2番の3行目は文字どおり, 4行目(校名・ラテン語)は曲の中では崩れる | src: check.py asr | conf: high
num: 音量 BGM -23 LUFS, 校歌 -16 LUFS | src: check.py level | conf: high
claim: 人の耳での聞き心地 = 未確認 | src: AI は音を聞けない | conf: high
claim: BGM は歌なし・はじめは止まっている | src: Vasilev 2018 doi:10.1177/1745691617747398 (要旨) | conf: high
```
