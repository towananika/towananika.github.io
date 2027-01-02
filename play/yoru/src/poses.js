// 跳ぶ形。走りの stride.js と同じ q（骨の向き）で返すので、joints.js がそのまま関節の場所にする。画面なし。こぐ・泳ぐは motion/bike.js・motion/swim.js
'use strict';
const D = Math.PI / 180, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), mix = (a, b, k) => a + (b - a) * k, ss = (k) => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); };
const norm = (v) => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }, lean = (a) => [0, Math.cos(a * D), Math.sin(a * D)];

// ---- しゃがむ形：足のうらを地面につけたまま、足首・ひざ・股関節を同じ割合で曲げる。k 0〜1、arm 1＝腕をうしろへ引く（ける前）、-1＝前へ出す（着地）
export function squat(k, arm) { const th = 78 * k, sh = 34 * k, q = { w: 0.5, hy: 0, amp: 1, roll: 0, pt: 0, tw: 0, pdrop: 0, sp: lean(4 + 40 * k), ch: lean(2 + 34 * k), hd: lean(2 + 8 * k), br: 0.1 }; for (const [s, e] of [['L', 1], ['R', -1]]) { q['t' + s] = norm([0.09 * e, -Math.cos(th * D), Math.sin(th * D)]); q['s' + s] = norm([0.02 * e, -Math.cos(sh * D), -Math.sin(sh * D)]); q['d' + s] = q['e' + s] = [0, 0, 1]; q['p' + s] = 0; q['y' + s] = 0; q['a' + s] = norm([e * 0.3, -0.9, -0.75 * k * arm]); q['f' + s] = norm([e * 0.05, arm > 0 ? -0.8 : -0.25, arm > 0 ? 0.1 : 0.9]); q['g' + s] = 0; } return q; }
// ---- ふちに手をかけて上がる形。k 0＝手をのばす、1＝体が上がって、ひじが下へ
export function climb(k) { const q = leap(2.5, 0); for (const [s, e] of [['L', 1], ['R', -1]]) { q['a' + s] = norm([e * 0.25, mix(0.55, -0.75, k), mix(0.8, 0.3, k)]); q['f' + s] = norm([-e * 0.05, mix(0.35, -0.9, k), mix(0.9, 0.35, k)]); } return q; }
// ---- 宙にいる形：上がる時は片ひざを上げ、下りる時は足をのばして着地を待つ。vy＝上下の速さ
export function leap(vy, t) { const k = ss((vy + 1.5) / 4), q = { w: -1, hy: 0, amp: 1, roll: 0, pt: 0.06, tw: -0.1, pdrop: 0, sp: lean(mix(3, 9, k)), ch: lean(mix(1, 7, k)), hd: lean(mix(10, -3, k)), br: 0.2, lo: -0.9 }, L = (e, a) => [0.05 * e, -Math.cos(a * D), Math.sin(a * D)];
  const S = { L: [mix(24, 74, k), mix(30, 86, k)], R: [mix(6, -24, k), mix(26, 40, k)] }; for (const [s, e] of [['L', 1], ['R', -1]]) { const [th, kn] = S[s], f = L(e, th - kn + 72 - 20 * k); q['t' + s] = norm(L(e, th)); q['s' + s] = norm(L(e, th - kn)); q['d' + s] = q['e' + s] = norm(f); q['p' + s] = 0; q['y' + s] = 0; const w = Math.sin(t * 9 + e) * 0.06 * (1 - k); q['a' + s] = norm([e * mix(0.85, 0.42, k), mix(0.12, -0.75, k) + w, e > 0 ? mix(0, -0.5, k) : mix(0.1, 0.6, k)]); q['f' + s] = norm([e * mix(0.7, 0.05, k), mix(0.3, -0.05, k), mix(0.35, 0.9, k)]); q['g' + s] = 0; } return q; }
