// 空の物：雨がやんだあとの快晴。雲は空の1割より少なく、地平の近くに小さく。夜は星と天の川・月。ほかに日・虹・魔法の弧。形の表だけを作り、描くのは map/air.js（空はいつも見る人のまわりにある）
// 決まり：雲は同じ高さの平らな面に並べる（遠いほど小さく、間がせまい）／底は平ら、上はもこもこ／明るさは4つ（芯・中・上・ふち）で、日の側のふちがいちばん明るい／地平に近いほど空の色にとける
'use strict';
import { mulberry, rgb } from '../draw.js';

const TAU = Math.PI * 2, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// opts：day 朝か、st トライアの時期（0・1・2、ほかは null）、sun 日や月の向き [x, y, z]、arcs 魔法の弧の色
export function heavens({ day, st, sun, arcs, room }) {
  const R = mulberry(311 + (st || 0) * 7), p = [], c = [], k = [], l = []; // p 向き、c 色（または明るさ）と不透明さ、k [種類, 空へのとけ方, 流れる速さ]
  const dir = (a, e) => { const q = Math.cos(e); return [Math.cos(a) * q, Math.sin(e), Math.sin(a) * q]; }, norm = (v) => { const l = Math.hypot(...v); return v.map((n) => n / l); };
  let kind = 1, haze = 0, flow = 0; const put = (P, L, A) => { p.push(...P); if (kind) c.push(L, 0, 0, A); else c.push(...L, A); k.push(kind, haze, flow); l.push(0, 0, 0, 0); }, tri = (a, b, d) => { put(...a); put(...b); put(...d); }, quad = (a, b, d, e) => { tri(a, b, d); tri(a, d, e); };
  const flat = (L, f) => { kind = 0; f((P, A) => [P, L, A]); kind = 1; }, sa = Math.atan2(sun[2], sun[0]);
  // 星と月、日。雲のうしろ
  haze = flow = 0;
  if (!day) { const n = [900, 520, 110][st || 0]; flat(room[2], (v) => { for (let i = 0; i < n; i++) { const a = R() * TAU, e = 0.1 + R() * 1.35, s = (0.0008 + R() * R() * 0.0022), A = (st === 2 ? 0.35 : 0.55) + R() * 0.4, g = Math.cos(e) || 1, q = (x, y) => v(dir(a + x / g, e + y), A); quad(q(-s, 0), q(0, s), q(s, 0), q(0, -s)); } });
    if (st !== 2) { const T0 = 2.3, N = 30; for (let j = 0; j < N; j++) for (const [y0, y1, A0, A1] of [[-0.17, -0.05, 0, 1], [-0.05, 0.03, 1, 0.8], [0.03, 0.16, 0.8, 0]]) { const f = (i, y) => { const t = i / N * Math.PI, v = [Math.cos(t), Math.sin(t) * 0.93, Math.sin(t) * 0.36], n = [0, -0.36, 0.93]; return norm(v.map((q, m) => q + n[m] * (y + Math.sin(i * 1.7) * 0.018))).map((q, m, a) => m === 0 ? a[0] * Math.cos(T0) - a[2] * Math.sin(T0) : m === 2 ? a[0] * Math.sin(T0) + a[2] * Math.cos(T0) : q); }, B = (i) => (st ? 0.06 : 0.11) * clamp(Math.sin(i / N * Math.PI) * 1.8, 0, 1) * (0.75 + 0.25 * Math.sin(i * 2.3)); flat(rgb('#b9c8f2'), (v) => quad(v(f(j, y0), A0 * B(j)), v(f(j + 1, y0), A0 * B(j + 1)), v(f(j + 1, y1), A1 * B(j + 1)), v(f(j, y1), A1 * B(j)))); } } // 天の川
    const ma = sa, me = Math.asin(norm(sun)[1]), r = 0.041, q = (x, y) => dir(ma + x / Math.cos(me), me + y), L = room[1]; flat(L, (v) => { for (let i = 0; i < 24; i++) { const f = (j, w) => { const t = -Math.PI / 2 + j / 24 * Math.PI; return v(q(Math.cos(t) * r * w, Math.sin(t) * r), st === 2 ? 0.8 : 1); }; quad(f(i, 0.52), f(i, 1), f(i + 1, 1), f(i + 1, 0.52)); } for (let i = 0; i < 40; i++) { const f = (j, w, A) => v(q(Math.cos(j / 40 * TAU) * w, Math.sin(j / 40 * TAU) * w), A); quad(f(i, 0, 0.16), f(i + 1, 0, 0.16), f(i + 1, r * 4.5, 0), f(i, r * 4.5, 0)); } }); }
  else { const e0 = Math.asin(norm(sun)[1]), q = (x, y) => dir(sa + x, e0 + y); flat(rgb('#fff3d4'), (v) => { for (const [r0, r1, A0, A1] of [[0, 0.036, 1, 1], [0.036, 0.05, 0.75, 0.32], [0.05, 0.42, 0.32, 0]]) for (let i = 0; i < 36; i++) { const f = (j, r, A) => v(q(Math.cos(j / 36 * TAU) * r, Math.sin(j / 36 * TAU) * r), A); quad(f(i, r0, A0), f(i + 1, r0, A0), f(i + 1, r1, A1), f(i, r1, A1)); } }); }

  // 高い雲：風にのびた、うすいすじ
  haze = 0.12; flow = 0.4; for (let i = 0; i < 5; i++) { const a0 = R() * TAU, e0 = 0.32 + R() * 0.6, l = 0.22 + R() * 0.45, tilt = 0.1 + R() * 0.14, n = 12, A = (day ? 0.34 : 0.12) * (0.5 + R() * 0.5); for (let j = 0; j < 3; j++) { const o = (j - 1) * (0.018 + R() * 0.02), s = R() * 0.3, w = 0.006 + R() * 0.012, P = (t, y) => dir(a0 + (t + s - 0.5) * l / Math.cos(e0), e0 + o + (t - 0.5) * tilt * l + Math.sin(t * 5 + i) * 0.008 + y), al = (t) => A * Math.pow(Math.sin(Math.PI * clamp(t, 0, 1)), 1.4); for (let m = 0; m < n; m++) { const t = m / n, u = (m + 1) / n; quad([P(t, 0), 1, al(t)], [P(u, 0), 1, al(u)], [P(u, w), 1, 0], [P(t, w), 1, 0]); quad([P(t, 0), 0.9, al(t)], [P(u, 0), 0.9, al(u)], [P(u, -w * 2.4), 0.8, 0], [P(t, -w * 2.4), 0.8, 0]); } } }

  // わた雲：丸いこぶを、おくから手前へ重ねる。W は横の半分の角度。1つのこぶは四角1枚で、丸い形と明るさは map/air.js が計算する
  function cumulus(az, el, W, tall) {
    kind = 2; haze = clamp(0.8 * Math.exp(-el * 6), 0, 0.85); flow = 1; const ce = Math.cos(el), D = (u, v) => dir(az + u * W / ce, el + v * W), sk = (R() - 0.5) * 0.7, w1 = 5 + R() * 4, w2 = R() * 6, top = (u) => tall * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(u), 1.7)), 0.8) * (0.66 + 0.34 * Math.sin(u * w1 + w2) * Math.sin(u * 2.7 + w2 * 2)) * (1 + sk * u);
    const side = Math.sin(sa - az), back = Math.cos(sa - az), lx = side * 0.75, ly = 0.62, lz = -back * 0.6, puff = (u, v, r) => { const f = (a, b) => { p.push(...D(u + a * r, v + b * r)); c.push(a, b, v + b * r, r); k.push(2, haze, 1); l.push(lx, ly, lz, tall); }; f(-1, -1); f(1, -1); f(1, 1); f(-1, -1); f(1, 1); f(-1, 1); };
    for (let n = 0; n < 4; n++) { const m = 1 - n * 0.24, N = Math.round(4 + W * 16); for (let i = 0; i < N; i++) { const u = (i + R()) / N * 2 - 1, y = top(u) * m, r = Math.min(0.46, (0.17 + 0.2 * R()) * (0.6 + 0.8 * y / tall)); if (y < 0.02) continue; puff(u, Math.max(r * 0.35, y - r * 0.6), r); if (!n) for (let j = 0; j < 2; j++) puff(u + (R() - 0.5) * r * 2, Math.max(r * 0.2, y - r * 0.3 + R() * r * 0.7), r * (0.28 + 0.3 * R())); } }
    kind = 1;
  }
  // 虹：日と反対の側。外が赤、内がむらさき
  if (day) { flow = 0; kind = 0; const O = sa + Math.PI, hue = ['#f0607a', '#f59a5c', '#f7dd74', '#7fd69a', '#62b2ea', '#9a84dc'].map(rgb), ax = dir(O, -0.09), X = norm([-ax[2], 0, ax[0]]), Y = norm([ax[1] * X[2] - ax[2] * X[1], ax[2] * X[0] - ax[0] * X[2], ax[0] * X[1] - ax[1] * X[0]]), s = Y[1] < 0 ? -1 : 1, P = (t, r) => [0, 1, 2].map((i) => ax[i] * Math.cos(r) + (X[i] * Math.cos(t) + Y[i] * s * Math.sin(t)) * Math.sin(r)); haze = 0;
    for (let i = 0; i < 6; i++) for (let j = 0; j < 48; j++) { const t0 = 0.05 + j / 48 * 3.04, t1 = 0.05 + (j + 1) / 48 * 3.04, A = (t) => 0.3 * clamp(Math.sin(t) * 2.2, 0, 1) * (0.75 + 0.25 * Math.cos(t)), r0 = 0.72 - i * 0.0075, r1 = r0 - 0.0075, h0 = hue[Math.max(0, i - 1)].map((v, n) => (v + hue[i][n]) / 2), h1 = hue[Math.min(5, i + 1)].map((v, n) => (v + hue[i][n]) / 2), e0 = i ? 1 : 0, e1 = i < 5 ? 1 : 0; quad([P(t0, r0), h0, A(t0) * e0], [P(t1, r0), h0, A(t1) * e0], [P(t1, r1), h1, A(t1) * e1], [P(t0, r1), h1, A(t0) * e1]); } kind = 1; }
  // 魔法の弧：灯がともるごとに1本ふえる
  if (arcs) { kind = 0; haze = flow = 0; arcs.forEach((col, i) => { const P = (j, e) => { const a = Math.PI * j / 60, r = 1 - i * 0.034 + e; return norm([0.23 + Math.cos(a) * r * 0.5 + Math.sin(a) * 0.12, Math.sin(a) * r * 0.72, -1.08 + Math.cos(a) * r]); }; for (let j = 0; j < 60; j++) { const A = (n) => 0.62 * clamp(Math.min(n / 9, (60 - n) / 9), 0, 1); for (const [e0, e1, a0, a1] of [[0.012, 0, 0, 1], [0, -0.012, 1, 0]]) quad([P(j, e0), col, A(j) * a0], [P(j + 1, e0), col, A(j + 1) * a0], [P(j + 1, e1), col, A(j + 1) * a1], [P(j, e1), col, A(j) * a1]); } }); kind = 1; }
  // わた雲を、高さ1の面に並べる：遠いものから
  const field = []; for (let i = 0; i < 300 && field.length < (day ? 12 : 7); i++) { const a = R() * TAU, d = 5.5 + R() * 14, s = 0.55 + Math.pow(R(), 1.6) * 1.1, x = Math.cos(a) * d, z = Math.sin(a) * d; if (field.every((f) => Math.hypot(f.x - x, f.z - z) > (f.s + s) * 1.6)) field.push({ x, z, a, d, s }); }
  field.sort((a, b) => b.d - a.d); for (const f of field) cumulus(f.a, Math.atan(1 / f.d), f.s / Math.hypot(1, f.d), 0.5 + R() * 0.5);
  return { p, c, k, l };
}
