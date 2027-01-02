// 木：種類ごとの形。幹と枝・葉のかたまり（少ない面のこぶ）・近くだけに出る葉の札（leaf の表。描くのは map/leaf.js）
// 種類と割合：四国の道の木の本数（国の調査、2022年の報告）の上のほうの種類から。町のわきに松、海べに松林
// 決まり：葉は1枚ずつでなく「枝の先の雲」。上は明るく、下と内がわは暗く青い。かたまりの間に、すきまを残す
'use strict';
import { mulberry } from '../draw.js';
import { rod } from '../map/parts.js';
import { tint } from '../map/net.js';

const TAU = Math.PI * 2, G = (1 + Math.sqrt(5)) / 2, V = [[-1, G, 0], [1, G, 0], [-1, -G, 0], [1, -G, 0], [0, -1, G], [0, 1, G], [0, -1, -G], [0, 1, -G], [G, 0, -1], [G, 0, 1], [-G, 0, -1], [-G, 0, 1]].map((v) => v.map((n) => n / Math.hypot(1, G)));
const I = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
// [重み, 高さに対する 幅・幹の長さ, 形, 葉の色の番号]
const KINDS = [[24, 0.95, 0.24, 'round', 0], [20, 0.78, 0.3, 'vase', 1], [15, 0.62, 0.28, 'round', 2], [14, 0.5, 0.24, 'cone', 3], [13, 1.0, 0.26, 'vase', 4], [8, 0.42, 0.2, 'cone', 5], [6, 0.7, 0.22, 'round', 2]]; // クスノキ・ケヤキ・クロガネモチ・モミジバフウ・サクラ・イチョウ・ヤマモモ

export function trees(F, S) {
  const R = mulberry(97), pick = (a) => a[R() * a.length | 0], sum = KINDS.reduce((a, k) => a + k[0], 0), leaf = { p: [], n: [], c: [] };
  // 葉の札：中心・大きさ／外むきの向き・回し方／色・種類（0 葉、1 松葉）
  const card = (x, y, z, s, n, c, kind) => { leaf.p.push(x, y, z, s); leaf.n.push(...n, R() * TAU); leaf.c.push(...c, kind); };
  const green = (n) => S.greens[n % S.greens.length];
  // 葉のかたまり：20面のこぶ。面の向きで3つの明るさ
  function clump(x, y, z, r, flat, c, cards, size) { const e = R() * TAU, co = Math.cos(e), si = Math.sin(e), W = V.map(([a, b, d]) => { const k = r * (0.84 + R() * 0.26); return [x + (a * co - d * si) * k, y + b * k * flat, z + (a * si + d * co) * k]; }); for (const t of I) { const m = (V[t[0]][1] + V[t[1]][1] + V[t[2]][1]) / 3; F.fc = m > 0.35 ? tint(c, 0.02) : m > -0.3 ? tint(c, -0.05) : tint(c, -0.12).map((v, i) => v + (i === 2 ? 0.03 : 0)); F.tri(W[t[0]], W[t[1]], W[t[2]]); } F.fc = null;
    cards = Math.min(30, Math.round(cards * 0.6 + 5.2 * r * r / (size * size))); for (let i = 0; i < cards; i++) { const u = R() * 1.55 - 0.55, a = R() * TAU, q = Math.sqrt(Math.max(0, 1 - u * u)), n = [Math.cos(a) * q, u, Math.sin(a) * q], k = r * (0.86 + R() * 0.2); card(x + n[0] * k, y + n[1] * k * flat, z + n[2] * k, size * (0.8 + R() * 0.45), n, tint(c, u * 0.06 + (R() - 0.5) * 0.04), 0); } }
  function tree(M, h) {
    let q = R() * sum, K = KINDS[0]; for (const k of KINDS) if ((q -= k[0]) < 0) { K = k; break; } const [, w, tr, form, col] = K, c = tint(green(col), (R() - 0.5) * 0.05), T = h * tr, r = h * w / 2, br = 0.05 + h * 0.016, size = Math.min(0.95, 0.34 + h * 0.06), lean = (R() - 0.5) * 0.1 * h, at = (x, y, z) => M(x + lean * (y / h), y, z), blob = (x, y, z, k, f, n) => { const g = at(x, y, z); clump(g[0], g[1], g[2], k, f, c, n, size); }, bark = tint(S.bark, (R() - 0.5) * 0.06), a0 = R() * TAU;
    rod(F, M(0, -0.25, 0), at(0, T, 0), br, bark, 0, 6, br * 0.74);
    if (form === 'cone') { const n = 4; for (let i = 0; i < n; i++) { const t = i / (n - 1), y = T + (h - T) * (0.16 + 0.68 * t), k = r * (1.02 - 0.62 * t), a = a0 + i * 2.4; blob(Math.cos(a) * k * 0.24, y, Math.sin(a) * k * 0.24, k, 1.05, 9 - i); } rod(F, at(0, T, 0), at(0, h * 0.7, 0), br * 0.7, bark, 0, 4, br * 0.3); return; }
    const vase = form === 'vase', n = vase ? 5 : 5; for (let i = 0; i < n; i++) { const a = a0 + i / n * TAU + (R() - 0.5) * 0.5, d = r * (vase ? 0.62 : 0.55), y = h * (vase ? 0.68 : 0.52) + (R() - 0.5) * h * 0.1, x = Math.cos(a) * d, z = Math.sin(a) * d, k = r * (vase ? 0.46 : 0.52) * (0.88 + R() * 0.25); rod(F, at(0, T * 0.96, 0), at(x * 0.8, y - k * 0.25, z * 0.8), br * 0.5, bark, 0, 4, br * 0.22); blob(x, y, z, k, vase ? 0.72 : 0.84, 8); }
    blob((R() - 0.5) * r * 0.3, h * (vase ? 0.84 : 0.76), (R() - 0.5) * r * 0.3, r * (vase ? 0.5 : 0.62), vase ? 0.66 : 0.8, 10);
  }
  // 海べの黒松：風にそって曲がる幹（下は黒く、上は赤い）、横にのびる枝、平らな葉の雲。ときどき根が地面の上に出る
  function pine(M, h, lean) {
    const old = R(), c = tint(S.bark, -0.05 + R() * 0.04), red = S.barkRed, a = lean + (R() - 0.5) * 1.1, k = 0.06 + R() * 0.24, u = Math.sin(a) * k, v = Math.cos(a) * k, w = R() * 6, P = (t) => M(u * h * t * t + Math.sin(t * 4.4 + w) * 0.034 * h, h * t, v * h * t * t + Math.cos(t * 3.4 + w) * 0.03 * h), r = 0.13 + h * 0.018, mixc = (t) => c.map((q, i) => q + (red[i] - q) * t);
    for (let i = 0; i < 4; i++) rod(F, i ? P(i * 0.23) : M(0, -0.3, 0), P((i + 1) * 0.23), r * (1 - i * 0.2), mixc([0, 0.25, 0.7, 1][i]), 0, 5, r * (1 - (i + 1) * 0.2));
    if (old > 0.78) for (let i = 0; i < 5; i++) { const e = i / 5 * TAU + w, l = r * (2.4 + R() * 1.6), g = M(Math.cos(e) * l, 0, Math.sin(e) * l); rod(F, M(0, 0.5, 0), [g[0], g[1] - 0.12, g[2]], r * 0.42, c, 0, 4, r * 0.2); }
    const n = 4 + (R() * 2 | 0); for (let i = 0; i < n; i++) { const t = 0.55 + 0.45 * i / (n - 1), p = P(Math.min(0.96, t)), e = w + i * 2.3 + R() * 0.6, o = i === n - 1 ? 0 : h * (0.17 - 0.02 * i), s = h * (0.17 - 0.012 * i) * (0.85 + R() * 0.3), x = p[0] + Math.cos(e) * o, y = p[1] + o * 0.18, z = p[2] + Math.sin(e) * o, g = tint(pick(S.pines), i * 0.018 - 0.03), q = [], e2 = []; if (o) rod(F, P(t - 0.05), [x, y, z], r * 0.3, red, 0, 3);
      for (let j = 0; j < 7; j++) { const f = j / 7 * TAU + e, l = s * (0.82 + R() * 0.36); q.push([x + Math.cos(f) * l, y + (R() - 0.5) * 0.25, z + Math.sin(f) * l]); e2.push([x + Math.cos(f + 0.4) * l * 0.55, y + s * (0.3 + R() * 0.08), z + Math.sin(f + 0.4) * l * 0.55]); } const top = [x, y + s * 0.42, z], low = [x, y - s * 0.1, z]; for (let j = 0; j < 7; j++) { const m = (j + 1) % 7; F.fc = tint(g, -0.03); F.tri(q[j], q[m], e2[j]).tri(q[m], e2[m], e2[j]); F.fc = tint(g, 0.05); F.tri(e2[j], e2[m], top); F.fc = tint(g, -0.12); F.tri(q[m], q[j], low); } F.fc = null;
      for (let j = 0; j < 12; j++) { const f = R() * TAU, l = Math.sqrt(R()), N = [Math.cos(f) * l * 0.8, 0.75 - l * 0.5, Math.sin(f) * l * 0.8]; card(x + Math.cos(f) * l * s, y + s * 0.38 * (1 - l * l) + 0.05, z + Math.sin(f) * l * s, 0.42 + s * 0.17, N, tint(g, 0.0 + (R() - 0.5) * 0.06), 1); } }
    return r + 0.05;
  }
  // 生けがき・植木ばちの葉
  const bush = (M, r, h) => { const c = green(R() * 6 | 0), n = r > 0.3 ? 7 : 4; for (let i = 0; i < n; i++) { const a = R() * TAU, y = 0.25 + R() * 0.75, q = r * Math.sqrt(1 - Math.pow(y * 0.85, 2)), g = M(Math.cos(a) * q, h * y, Math.sin(a) * q); card(g[0], g[1], g[2], 0.12 + r * 0.42, [Math.cos(a) * 0.8, y * 0.8, Math.sin(a) * 0.8], tint(c, (R() - 0.3) * 0.06), 0); } };
  return { tree, pine, bush, leaf };
}
