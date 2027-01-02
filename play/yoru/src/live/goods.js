// 駅前の棚の品物。強くなる物はない
'use strict';
export const goods = [
  { id: 'mugicha', name: 'むぎ茶', yen: 100, use: 'drink' },
  { id: 'lace', name: 'くつひも', yen: 200, use: 'color' },
  { id: 'seed', name: '花の種', yen: 200, use: 'plant' },
  { id: 'tenugui', name: '手ぬぐい', yen: 400, use: 'wear' },
  { id: 'bell', name: '自転車のベル', yen: 600, use: 'sound' }
];
export const PAY = 300, START = 300; // 仕事1回分と、はじめの持ち金（円）
