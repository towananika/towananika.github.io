// 空の明るさ：夜がどれだけ進んだかを、色と光で見せる（数字は出さない）
'use strict';
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255), mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
// 朝になる直前の色と光
const DAWN = {
  real: { bg: '#c98f8a', top: '#5f86c4', light: { sun: [0.8, 0.28, 0.4], c: [0.6, 0.42, 0.3], sky: [0.56, 0.54, 0.62], gnd: [0.36, 0.33, 0.38] } },
  tria: { bg: '#ffd9b0', top: '#f0a070', light: { sun: [0.85, 0.26, 0.35], c: [0.62, 0.42, 0.24], sky: [0.64, 0.58, 0.58], gnd: [0.5, 0.44, 0.42] } },
  athlon: { bg: '#2f7f95', top: '#ffd9a0', light: { sun: [0.3, 0.9, 0.3], c: [0.62, 0.56, 0.42], sky: [0.6, 0.72, 0.74], gnd: [0.3, 0.38, 0.46] } }
};
// k＝0〜1。はじめはゆっくり、終わりにかけて早く明るくなる
export function dawnSky(world, pal, base) { const D = DAWN[world], bg = pal.bg.slice(), top = pal.top.slice(); return (k) => { if (!D) return base; const e = Math.pow(k, 1.7), L = {}; pal.bg = mix(bg, rgb(D.bg), e); pal.top = mix(top, rgb(D.top), e); for (const n in D.light) L[n] = mix(base[n], D.light[n], e); return L; }; }
