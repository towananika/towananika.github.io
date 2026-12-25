// 人のデータ：系統（R・G・B）、クラス、その人の力、会話に出る町の人の体
'use strict';
export const PEOPLE = { nagi: { line: 'B', job: 'メージ', power: 'echo' }, ren: { line: 'G', job: 'スカウト', power: 'hold' }, kaya: { line: 'R', job: 'ナイト', power: 'tie' } }; // 力は人に固定。クラスは、あとで選べるようにする
export const TOWN = ['yuna', 'mata', 'kagami']; // 駅、神社、学校にいる町の人（いまいる体を借りる）
