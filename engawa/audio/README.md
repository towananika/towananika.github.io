# えんがわの歌（2026-12-23）

| ファイル | 歌 | 作詞・作曲 | 歌声 |
|---|---|---|---|
| `haru.mp3` | 朧月夜（1914） | 高野辰之・岡野貞一 | 九州そら（2番の下の声：四国めたん） |
| `natsu.mp3` | 浜辺の歌（1918 出版） | 林古溪・成田為三 | 波音リツ（九州そら） |
| `aki.mp3` | 紅葉（1911） | 高野辰之・岡野貞一 | WhiteCUL（波音リツ） |
| `fuyu.mp3` | 故郷（1914） | 高野辰之・岡野貞一 | 四国めたん（波音リツ） |

- 権利：作者が亡くなったのは 1941〜1947 年で、日本（1967年までに亡くなった人の作品は保護期間が終わっている）でも韓国（死後70年）でも期間が終わっている。編曲・演奏は自作。
- 旋律は日本語版ウィキペディアの各曲の楽譜とつき合わせた。「浜辺の歌」は言葉と音の割りふり（のばす所）を Claude が決めた。
- 歌声は VOICEVOX（クレジットが要る。ページの「歌と絵について」に出している。消さない）。楽器は MuseScore_General（MIT）と UprightPianoKW（CC0）。
- 作り方：`univ/audio/README.md` の準備（VOICEVOX ENGINE と音源を `/tmp/w/`）をして、`src/make.py [季節]`。楽譜と歌詞は `src/uta.py`。確かめは `src/check.py <季節> pitch|asr`。

## AIL
```
ail@0.4 doc:engawa/audio asof:2026-12-23
claim: 4曲 = 著作権の終わった唱歌・歌曲 + 自作の編曲 + VOICEVOX | src: uta.py make.py | conf: high
num: 音程のずれ 中央 -2.5〜6.0セント, 最大51セント (14声部) | src: check.py pitch | conf: high
num: 音量 -18 LUFS 4曲とも | src: make.py save() | conf: high
claim: 歌詞は Whisper small でおおむね聞きとれる | src: check.py asr | conf: med
claim: 人の耳での聞き心地 = 未確認 | src: AI は音を聞けない | conf: high
```
