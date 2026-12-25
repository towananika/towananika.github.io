// 暮らす人の性質。数字はここだけ変えればよい。画面なし
// needs：へる速さの倍率（1＝ふつう）。taste：好き（＋）と苦手（−）。early：約束に何分早く着くか。think：動き出す前に考える秒
// stay：うれしい事・いやな事が、行動に残る分。late：気持ちが来るまでの分。gap：話す時の間（m）。soothe：いやな事のあとに、したくなる事。lean：甘え方（beside＝となりへ行く、errand＝飲み物を持って会いに来る）
// brisk：いやな事のあと、歩く速さが何倍になるか
// work：day は 0＝月曜…6＝日曜。from・to は分。away＝町の外へ出ている
'use strict';
const h = (a, b) => a * 60 + (b || 0);
export const PEOPLE = {
  // 気持ちが、あとから来る。話した時の気持ちは later に入り、何時間かあとに届く
  nagi: {
    name: 'ネセマ', home: 'nagi', wake: h(5, 10), bed: h(22, 30), think: 2.6, early: 6, walk: 1.35, run: 3.4, ride: false,
    stay: 314, late: 60, gap: 1.5, soothe: ['sea', 'swim', 'sit'], lean: 'beside', brisk: 1,
    needs: { energy: 1, food: 1, water: 1, people: 0.8, play: 0.9, quiet: 1.2 },
    taste: { swim: 0.5, sea: 0.35, run: 0.12, sit: 0.2, plant: 0.15, read: 0, ball: -0.1, explore: 0, shrine: 0.1 },
    work: { act: 'keep', days: [0, 1, 3, 4, 5], from: h(9), to: h(14), pay: 3 }, want: ['seed', 'mugicha', 'tenugui'],
    habit: { act: 'run', from: h(5), to: h(6) } // 始発のころ、走る
  },
  // 楽しいうちに、先に帰る。知らない道が好き
  ren: {
    name: 'ビモナ', home: 'ren', wake: h(4, 40), bed: h(21, 50), think: 0.9, early: 2, walk: 1.6, run: 4.2, ride: true,
    stay: 30, late: 0, gap: 1, soothe: ['visit', 'ride', 'ball'], lean: 'errand', brisk: 1,
    needs: { energy: 1, food: 1.1, water: 1.1, people: 1.35, play: 1.2, quiet: 0.8 },
    taste: { swim: -0.35, sea: 0.05, run: 0.05, sit: -0.05, plant: -0.05, read: 0.25, ball: 0.2, explore: 0.45, shrine: 0 },
    work: { act: 'train', days: [0, 1, 2, 3, 4], from: h(5, 30), to: h(14, 30), pay: 3, away: true }, want: ['bell', 'mugicha', 'lace']
  },
  // 約束を言い切れない。だれよりも早く着いて、少しはなれて待つ。つい先に行く
  kaya: {
    name: 'カピマ', home: 'kaya', wake: h(5, 20), bed: h(22), think: 1.4, early: 22, walk: 1.5, run: 4.6, ride: false,
    stay: 279, late: 10, gap: 1.6, soothe: ['run', 'shrine'], lean: null, brisk: 1.2,
    needs: { energy: 0.95, food: 1.1, water: 1.15, people: 1, play: 1.1, quiet: 0.9 },
    taste: { swim: 0.05, sea: 0.1, run: 0.5, sit: 0.05, plant: 0.1, read: 0.1, ball: 0.1, explore: 0.05, shrine: 0.25 },
    work: { act: 'carry', days: [0, 1, 2, 4, 5], from: h(10), to: h(15), pay: 3 }, want: ['lace', 'mugicha', 'tenugui']
  }
};
