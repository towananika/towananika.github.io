// 2Dの1場面「海の見える丘」：絵の表と、言葉。絵を替える時は、2d/ の同じ名前のファイルを置きかえるだけ（大きさや場所がちがう時は、ここの数字も直す）
'use strict';
// 背景。横長と縦長の2枚。fire・lamps は火と窓の場所、sea は海の帯、top は空の下の端（どれも絵の左上から 0〜1）。mid＝画面が細い時に残す横の場所
export const BACK = {
  asa: { wide: { src: '2d/oka-asa.webp', w: 1920, h: 1080, fire: [0.307, 0.808], sea: [0.24, 0.32], top: 0.22, mid: 0.4 }, tall: { src: '2d/oka-asa-tate.webp', w: 1080, h: 1920, fire: [0.372, 0.558], sea: [0.185, 0.235], top: 0.17, mid: 0.36 } },
  yoru: { wide: { src: '2d/oka-yoru.webp', w: 1920, h: 1080, fire: [0.307, 0.808], sea: [0.24, 0.3], top: 0.2, mid: 0.4, lamps: [[0.302, 0.316], [0.39, 0.316], [0.336, 0.297]] }, tall: { src: '2d/oka-yoru-tate.webp', w: 1080, h: 1920, fire: [0.372, 0.558], sea: [0.185, 0.235], top: 0.155, mid: 0.36, lamps: [[0.285, 0.238], [0.461, 0.238], [0.354, 0.226]] } }
};
// 立ち絵。faces＝顔ごとの絵と、目をとじた絵を重ねる四角 [左, 上, 右, 下]（絵の画素）。breath＝1分の息の数。全員、大人
export const PEOPLE = {
  nagi: { name: ['ネセマ', 'Nesema'], c: '#0f8f86', w: 705, h: 1240, breath: 13, blink: 3.6, faces: { away: [272, 7, 569, 338], talk: [262, 11, 565, 339], smile: [220, 3, 520, 337] } },
  ren: { name: ['ビモナ', 'Bimona'], c: '#b26a00', w: 561, h: 1240, breath: 17, blink: 2.7, faces: { talk: [142, 73, 442, 339], smile: [70, 3, 363, 339] } }
};
// [だれ, 顔, 日本語, 英語]
export const START = [
  ['nagi', 'away', '……雨がやんだね。遠くまで、よく見える', '...The rain stopped. You can see so far'],
  ['nagi', 'away', 'でも、夜の海って、まっ暗だね。……ううん、なんでもない', 'The sea is so dark at night, though. ...No, never mind']
];
export const DEEP = [
  ['nagi', 'talk', '……夜中に、目がさめるの', '...I wake up in the middle of the night'],
  ['nagi', 'away', '遠くに灯が1つ見えたら、また眠れる', 'If I can see one light far away, I can sleep again'],
  ['nagi', 'talk', '見えない夜は、朝まで起きてる。……言ったの、はじめて', 'If I can’t, I stay up till dawn. ...I’ve never told anyone']
];
export const LOOK = ['nagi', 'smile', '……いっしょに見てくれて、ありがとう', '...Thanks for watching it with me'];
export const FIX = {
  lampwin: { say: ['窓に、灯を1つ置こう', 'Let’s keep a lamp in the window'], talk: [
    ['ren', 'smile', 'いいね、それ！ 油なら、わたしが毎晩入れるよ！', 'I love it! I’ll fill the oil every night!'],
    ['nagi', 'talk', '……毎晩？', '...Every night?'],
    ['ren', 'talk', '毎晩！ 忘れてたら、起こしていいから！', 'Every night! If I forget, just wake me up!'],
    ['nagi', 'smile', '……うん。起こすのは、得意だよ', '...Okay. I’m good at that']
  ], night: [['nagi', 'smile', '……見える。遠くからでも、ちゃんと見える', '...I can see it. Even from far away'], ['ren', 'smile', '油、入れたよ！ 今日の分！', 'Oil’s in! That’s today done!'], ['nagi', 'smile', '……今夜は、眠れそう', '...I think I’ll sleep tonight']] },
  lantern: { say: ['入口に、灯をつるそう', 'Let’s hang a lantern by the door'], talk: [
    ['ren', 'smile', 'それ、帰ってくる人からも見えるね！', 'People coming home could see it, too!'],
    ['nagi', 'talk', '……帰ってくる人の、灯', '...A light for people coming home'],
    ['ren', 'talk', 'うん。わたし、よく迷うからさ！', 'Yeah. I get lost all the time!'],
    ['nagi', 'smile', '……じゃあ、消さないでおくね', '...Then I won’t let it go out']
  ], night: [['nagi', 'smile', '……帰ってきていいよ、って言ってるみたい', '...It’s like it says, come on home'], ['ren', 'smile', 'ただいまー！ 今日は、迷わなかった！', 'I’m home! I didn’t get lost today!'], ['nagi', 'smile', '……おかえり', '...Welcome back']] }
};
export const UI = {
  title: ['海の見える丘', 'The hill with a sea view'], morning: ['海の見える丘、雨上がりの朝', 'The hill, after the rain'], night: ['家が建った日の、夜', 'The night the house was built'],
  why: ['わけを聞く', 'Ask why'], sea: ['いっしょに、海を見る', 'Watch the sea together'], wait: ['家を建てて、夜を待つ', 'Build it, and wait for night'], back: ['会話にもどる', 'Back to talking'],
  again: ['もう一度', 'Play again'], first: ['最初の家を、自分で建てる', 'Build the first house yourself'], look: ['夜の海を見る', 'Watch the sea at night'],
  sound: ['音', 'Sound'], on: ['あり', 'on'], off: ['なし', 'off'], lang: ['English', '日本語'], menu: ['設定', 'Settings'], close: ['とじる', 'Close'], next: ['次へ', 'Next']
};
