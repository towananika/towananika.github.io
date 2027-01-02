// 人のデータ：系統（R・G・B）、クラス、その人の力、会話に出る町の人の体
'use strict';
// 画面に出す名前。ここだけ直せば、全部の画面が変わる（id は変えない）
export const NAME = { nagi: 'ネセマ', ren: 'ビモナ', kaya: 'カピマ', rina: 'リナ', coco: 'ココ', sora: 'ソラ', yuna: 'ユナ', toki: 'トキ', mata: 'メイ', kagami: 'カノ', biri: 'ニコ', sumi: 'スミ', town: '町の人' };
// 選ぶ画面の文：悩み、願い、得意なこと。ない人は「準備中」
export const PICK = {
  nagi: { worry: '気持ちが、いつも少しおくれて届く', wish: '三日たつ前に、言えるようになりたい', good: '泳ぐのが得意。押した物が、あとから動く' },
  ren: { worry: '話の途中で、つい先に帰ってしまう', wish: 'オチのあとも、ゆっくりしていたい', good: '遠くまで行くのが得意。止まると、風も止まる' },
  kaya: { worry: '足が速くて、つい先に行ってしまう', wish: 'だれかと、並んで歩きたい', good: '走るのが得意。はなれた物を、光で結ぶ' }
};
export const PEOPLE = { nagi: { line: 'B', job: 'メージ', power: 'echo' }, ren: { line: 'G', job: 'スカウト', power: 'hold' }, kaya: { line: 'R', job: 'ナイト', power: 'tie' } }; // 力は人に固定。クラスは、あとで選べるようにする
export const TOWN = ['yuna', 'mata', 'kagami']; // 駅、神社、学校にいる町の人（いまいる体を借りる）
