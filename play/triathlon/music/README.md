# トライアスロンの曲（play/triathlon/music/）

ゲーム全体を代表するテーマ曲、3人の短いメロディ、最後の曲。テーマ曲は2026-12-25、本人「メインBGMとか作れてみ」「play/triathlonに追加して」。曲の方向は Claude の案で、本人はまだ聞いていない（試作1）。

## ファイル
- `main.mp3`：ゲーム用。127.27秒で、切れ目なくくり返す。頭の0.05秒に目じるしの短い音があるので、そのまま再生せず `music.js` で鳴らす
- `main-full.mp3`：聞く用。最後に終わる
- `music.js`：鳴らす部品。使い方はファイルの頭
- `index.html`：聞くページ。`shape.js` は音の形（曲から計算した物。手で直さない）
- `nesema.mp3` `bimona.mp3` `kapima.mp3`：1人の夜のメロディ（8小節、約20秒）。`three.mp3`：3つが同時に重なる最後の曲（1分34秒、くり返さない）。目じるしの音はないので、そのまま鳴らせる
- `src/`：曲を作るプログラム（`main_theme.py`＝楽譜、`band.py`＝音を作る道具、`check_main.py`＝数字の確かめ）

## 曲の形
♩=132、4拍子、ニ長調。最後のサビだけホ長調。もとの形は「レ→ラ→ソ」の3つの音。

はじまり4小節 → 泳ぐ8 → こぐ8 → ため4 → 走る16 → 息つぎ8 → 3つのリズムが重なる18 → 頭へもどる4

## 3人のメロディ（試作1）
♩=100、ニ長調。同じ8小節の和音の上で、初めから同時に鳴るように書いた対位法。最後の曲は後半だけホ長調。楽譜は `src/themes.py`、確かめは `src/check_themes.py`。1つを直したら、必ず3つを重ねて確かめる。

## 主題歌「おそくなったけど」（試作1）
`song-chorus.mp3` `song-full.mp3`（歌の所は楽器）。楽譜と歌詞の割りふりは `src/song.py`、確かめは `src/check_song.py`。♩=88、ハ長調、59小節。
サビの頭は3案（`CAND`）から A を選んだ。A＝「ド→ソ→ファ」で始まり、大きな跳躍は頭の1回だけ、最高音は2小節目。B＝なめらかで歌いやすいが、山が頭にあり、メインの形がない。C＝頭から高く、低めの声には苦しい。
いちばん高い所（`BR`）はサビと同時に歌うので、片方を直したら必ず確かめる。
次に直す時：「きづいたんだ」の「づい」と「いいたかった」の頭の「い」を少し長く、1番の伴奏を3〜4dB大きく（歌った時に分かったこと）。

## 決まり
- 曲を使う画面に「ピアノの音：Salamander Grand Piano（Alexander Holm、CC BY 3.0）」を必ず出す。ほかの楽器は MuseScore General（MIT）
- サビの出だしは「レ→ラ→ソ→ファ♯→ミ」と続けない。有名な映画音楽の出だしと同じ並びになるため、`check_main.py` で見ている

## 作り直し方
1. Python に numpy・scipy・soundfile・mido・pyloudnorm、ほかに fluidsynth と ffmpeg を入れる
2. 環境変数 `LIGHT_W` のフォルダに `sf/` と `out/` を作り、`sf/` に `MuseScore_General.sf2` と `SalamanderGrandPiano-V3+20200602.sf2` を置く（合わせて約1.5GB。リポジトリに入れない）
3. `python3 src/main_theme.py` で `out/song-main.mp3`（→ `main.mp3`）と `out/song-main_full-listen.mp3`（→ `main-full.mp3`）ができる。そのあと `python3 src/check_main.py`

## AIL
```
ail@0.4 doc:play/triathlon/music asof:2026-12-25
claim: main = テーマ曲1曲, 試作1; 方向は Claude の案, 本人の感想は未 | src: スレッド 2026-12-25 | conf: high
num: loop = 127.27s, 70小節, bpm132, -15.1 LUFS, true peak -1.6 dB | src: src/check_main.py | conf: high
claim: 再生は music.js 経由 (目じるし音あり, loopStart/End を計算) | src: music.js | conf: high
claim: 画面に Salamander の表示が必須 | src: CC BY 3.0 | conf: high
```
