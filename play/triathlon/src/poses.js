// 自転車をこぐ・泳ぐ・跳ぶ形。走りの stride.js と同じ q（骨の向き）で返すので、joints.js がそのまま関節の場所にする。画面なし
'use strict';
const D = Math.PI / 180, TH = 0.39, SH = 0.395, TAU = Math.PI * 2;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), mix = (a, b, k) => a + (b - a) * k, ss = (k) => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); };
const norm = (v) => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }, sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
// 2本の骨で、A から B へとどかせる。hint＝曲がる側。返り＝[1本目の向き, 2本目の向き]
export function reach(A, B, l1, l2, hint) { const v = sub(B, A), d = clamp(Math.hypot(...v), Math.abs(l1 - l2) + 0.02, (l1 + l2) * 0.998), u = norm(v), h0 = dot(hint, u), h = norm(hint.map((x, i) => x - u[i] * h0)), c = (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), s = Math.sqrt(Math.max(0, 1 - c * c)), a = u.map((x, i) => x * c + h[i] * s), M = A.map((x, i) => x + a[i] * l1); return [a, norm(sub(A.map((x, i) => x + u[i] * d), M))]; }
const lean = (a) => [0, Math.cos(a * D), Math.sin(a * D)];

// ---- 自転車。長さは、体（1.6m の人）のm。hero.js が体の大きさをかける
export const BIKE = { seat: 0.93, bb: [0, 0.265, 0.13], crank: 0.165, bar: [0.2, 0.96, 0.53], wheel: 0.325, axle: 0.5 };
// ph＝ペダルの角度、sprint 0〜1＝前かがみ・立ちこぎ、air＝宙に浮いている
export function ride(ph, sprint, air, t) {
  const up = ss(sprint) * 0.09 + air * 0.13, sway = Math.sin(ph) * 0.035 * sprint, sp = 30 + 12 * sprint - 6 * air, ch = 38 + 14 * sprint - 8 * air, br = Math.sin(t * 2.4) * 0.8, y = BIKE.seat + up, pz = up * 0.9, q = { w: -1, hy: 0, amp: 1, roll: 0, pt: Math.sin(ph) * 0.05, tw: -Math.sin(ph) * 0.06, pdrop: Math.cos(ph) * 0.03, sp: norm([sway, ...lean(sp).slice(1)]), ch: norm([sway * 0.6, ...lean(ch + br).slice(1)]), hd: lean(8 + 8 * sprint), br: 0.2, lo: -y, px: pz };
  const P = [sway * 1.5, 0, 0], che = P.map((v, i) => v + q.sp[i] * 0.15 + q.ch[i] * 0.225);
  for (const [s, k, o] of [['L', 1, 0], ['R', -1, Math.PI]]) {
    const a = air > 0.5 ? (k > 0 ? 0.25 : Math.PI + 0.25) : ph + o, ped = [0.085 * k, BIKE.bb[1] + Math.cos(a) * BIKE.crank - y, BIKE.bb[2] + Math.sin(a) * BIKE.crank - pz], tip = (14 - 16 * Math.cos(a - 0.6)) * D, f = [0.05 * k, -Math.sin(tip), Math.cos(tip)], ank = [ped[0], ped[1] + 0.085 * Math.cos(tip) + 0.075 * Math.sin(tip) + 0.012, ped[2] - 0.085 * Math.cos(tip) + 0.075 * Math.sin(tip)];
    const hip = [0.078 * k, -0.03 * q.sp[1], -0.03 * q.sp[2]], [th, sd] = reach(hip, ank, TH, SH, [0.12 * k, 0.4, 1]); q['t' + s] = th; q['s' + s] = sd; q['d' + s] = norm(f); q['e' + s] = norm(f); q['p' + s] = 0; q['y' + s] = 0;
    const sh = [che[0] + 0.15 * k, che[1] - 0.034 * q.ch[1], che[2] - 0.034 * q.ch[2]], hand = [BIKE.bar[0] * k, BIKE.bar[1] + 0.035 - y, BIKE.bar[2] - pz - 0.02], [ua, fa] = reach(sh, hand, 0.25, 0.285, [0.55 * k, -0.7, -0.3]); q['a' + s] = ua; q['f' + s] = fa; q['g' + s] = 0.01; }
  return q;
}

// ---- 泳ぐ：両手で水をかき、足は交互に打つ。pitch＝体の向き（0＝立つ、90＝まっすぐ前、ラジアンでなく度）、ph＝ひとかきの時（0〜1）、go 0〜1＝進んでいるか
// 腕のカギになる形：[時, 上腕, 前腕]。[横, 頭のほう, 胸のほう]
const STROKE = [[0, [0.18, 0.96, 0.18], [0.02, 0.99, 0.1]], [0.3, [0.2, 0.95, 0.2], [0.04, 0.99, 0.12]], [0.46, [0.86, 0.42, 0.28], [0.72, 0.5, 0.46]], [0.62, [0.8, -0.45, 0.4], [0.1, -0.5, 0.86]], [0.76, [0.36, -0.72, 0.6], [-0.35, 0.55, 0.76]], [0.9, [0.24, 0.35, 0.9], [-0.16, 0.95, 0.28]], [1, [0.18, 0.96, 0.18], [0.02, 0.99, 0.1]]];
const REST = [[0.62, -0.7, 0.35], [0.36, -0.1, 0.92]];
export function swim(ph, pitch, go, t) {
  const p = ((ph % 1) + 1) % 1, a = pitch * D, kick = t * mix(3.2, 11, go), u = [0, Math.cos(a), Math.sin(a)], f = [0, -Math.sin(a), Math.cos(a)], B = (v, k) => [v[0] * k, u[1] * v[1] + f[1] * v[2], u[2] * v[1] + f[2] * v[2]], w = Math.sin(kick) * 0.03;
  const arch = -0.10 * go - 0.12 * ss(1 - Math.abs(p - 0.62) / 0.2) * go, q = { w: -1, hy: 0, amp: 1, roll: 0, pt: w, tw: -w, pdrop: 0, sp: norm(B([0, 1, -0.05 + arch * 0.3], 1)), ch: norm(B([0, 1, arch], 1)), hd: norm(B([0, 1, -0.55 * ss(a / 1.2)], 1)), br: 0.3 * Math.sin(t * 1.3), lo: -0.9 };
  let i = 0; while (i < STROKE.length - 2 && STROKE[i + 1][0] <= p) i++; const S = STROKE[i], E = STROKE[i + 1], k = ss((p - S[0]) / (E[0] - S[0])), scull = Math.sin(t * 2.1) * 0.22;
  for (const [s, e] of [['L', 1], ['R', -1]]) { const m = (n) => S[n].map((v, j) => mix(v, E[n][j], k)), ua = m(1).map((v, j) => mix(REST[0][j] + (j === 0 ? scull * 0.3 : j === 2 ? scull : 0), v, go)), fa = m(2).map((v, j) => mix(REST[1][j] + (j === 0 ? -scull : 0), v, go)); q['a' + s] = norm(B(norm(ua), e)); q['f' + s] = norm(B(norm(fa), e)); q['g' + s] = 0;
    const c = Math.sin(kick + (e > 0 ? 0 : Math.PI)), th = (mix(16, 11, go) * c + 5) * D, kn = (mix(26, 14, go) + mix(16, 13, go) * Math.sin(kick + (e > 0 ? 0 : Math.PI) - 1.1)) * D, L = (g) => B([0.04 * e, -Math.cos(g), Math.sin(g)], 1); q['t' + s] = norm(L(th)); q['s' + s] = norm(L(th - kn)); const ft = norm(L(th - kn + mix(0.7, 0.28, go))); q['d' + s] = ft; q['e' + s] = ft; q['p' + s] = 0; q['y' + s] = 0; }
  return q;
}

// ---- 宙にいる形：上がる時は片ひざを上げ、下りる時は足をのばして着地を待つ。vy＝上下の速さ
export function leap(vy, t) { const k = ss((vy + 1.5) / 4), q = { w: -1, hy: 0, amp: 1, roll: 0, pt: 0.06, tw: -0.1, pdrop: 0, sp: lean(mix(3, 9, k)), ch: lean(mix(1, 7, k)), hd: lean(mix(10, -3, k)), br: 0.2, lo: -0.9 }, L = (e, a) => [0.05 * e, -Math.cos(a * D), Math.sin(a * D)];
  const S = { L: [mix(24, 74, k), mix(30, 86, k)], R: [mix(6, -24, k), mix(26, 40, k)] }; for (const [s, e] of [['L', 1], ['R', -1]]) { const [th, kn] = S[s], f = L(e, th - kn + 72 - 20 * k); q['t' + s] = norm(L(e, th)); q['s' + s] = norm(L(e, th - kn)); q['d' + s] = q['e' + s] = norm(f); q['p' + s] = 0; q['y' + s] = 0; const w = Math.sin(t * 9 + e) * 0.06 * (1 - k); q['a' + s] = norm([e * mix(0.85, 0.42, k), mix(0.12, -0.75, k) + w, e > 0 ? mix(0, -0.5, k) : mix(0.1, 0.6, k)]); q['f' + s] = norm([e * mix(0.7, 0.05, k), mix(0.3, -0.05, k), mix(0.35, 0.9, k)]); q['g' + s] = 0; } return q; }
