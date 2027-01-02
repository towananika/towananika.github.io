// 遠くの景色：空の表に足す山なみ（遠いほど空の色にとける4つの層）と、歩ける所の外がわの家なみと木立
'use strict';
import { mulberry } from '../draw.js';

const mixc = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const noise = (s) => { const v = (i) => { const q = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return q - Math.floor(q); }; return (x) => { const i = Math.floor(x), f = x - i, k = f * f * (3 - 2 * f); return v(i) + (v(i + 1) - v(i)) * k; }; };

// 山：air＝heavens の表。向き a（0 が東、1.57 が南、3.14 が西）、高さは角度
export function ridges(air, S, C, sun) {
  const lit = mixc(S.hill, S.greens[1], 0.55), sa = Math.atan2(sun[2], sun[0]);
  const range = (seed, a0, a1, top, share, k, tone) => {
    const n1 = noise(seed), n2 = noise(seed + 9), n3 = noise(seed + 17), da = 0.017, ROW = [0, 0.12, 0.27, 0.45, 0.66, 1], N = Math.round((a1 - a0) / da), base = mixc(lit, C.top, tone), hi = mixc(base, S.use[4], 0.3), lo = mixc(base, C.top, 0.35);
    const P = (i, r) => { const a = a0 + i * da, env = Math.pow(Math.sin(clamp(i / N, 0, 1) * Math.PI), 0.45), H = top * env * (0.34 + 0.46 * n1(a * k) + 0.16 * n2(a * k * 2.7) + 0.05 * n3(a * k * 9)), t = ROW[r], e = H * (1 - Math.pow(t, 0.85)) - 0.012 * t, w = r && r < 5 ? (n3(i * 0.37 + r * 5.3) - 0.5) * H * 0.34 : 0, q = Math.cos(e), b = a + (r && r < 5 ? (n2(i * 0.9 + r * 3.1) - 0.5) * da * 1.4 : 0); return { v: [Math.cos(b) * q, Math.sin(e + w * (1 - t)), Math.sin(b) * q], h: e + w, H }; };
    const G = Array.from({ length: N + 1 }, (_, i) => ROW.map((_, r) => P(i, r)));
    G.forEach((row, i) => row.forEach((p, r) => { const a = a0 + i * da, l = G[Math.max(0, i - 1)][r], m = G[Math.min(N, i + 1)][r], f = clamp(0.5 + (m.h - l.h) / da * 0.4 * Math.sin(sa - a) + (n3(i * 0.31 + r * 1.7) - 0.5) * 0.24, 0, 1); p.c = [...(f < 0.5 ? mixc(lo, base, f * 2) : mixc(base, hi, f * 2 - 1)), share * (0.35 + 0.65 * clamp(p.h / (top * 0.45), 0, 1))]; })); // ふもとほど、雨上がりのもやにとける
    const put = (p) => { air.p.push(...p.v); air.c.push(...p.c); air.k.push(-1, 0, 0); air.l.push(0, 0, 0, 0); };
    for (let i = 0; i < N; i++) for (let r = 0; r < 5; r++) for (const p of [G[i][r], G[i][r + 1], G[i + 1][r], G[i + 1][r], G[i][r + 1], G[i + 1][r + 1]]) put(p); };
  range(3, 1.1, 4.75, 0.2, 0.3, 2.1, 0.45); range(8, 1.25, 4.5, 0.135, 0.44, 3.1, 0.3); range(21, 1.0, 4.3, 0.075, 0.6, 4.3, 0.14); range(5, -1.15, -0.3, 0.05, 0.34, 4.6, 0.4); range(31, -0.5, 0.35, 0.026, 0.42, 6.3, 0.3);
}

// 町の外がわ：低い家と木のかたまり。近くへは行けないので、箱と屋根だけ。b＝土地の四角、high(x, z)＝外の土地の高さ
export function suburb(F, S, b, high, day, st) {
  const R = mulberry(73), pick = (a) => a[R() * a.length | 0], dark = (c, k) => c.map((v) => v * k), few = st == null ? 1 : [0.25, 0.4, 0.5][st];
  const house = (x, z, w, d, h, yaw) => { const y = high(x, z) - 0.4, M = F.put(x, y, z, yaw), X = w / 2, Z = d / 2, c = R() < 0.75 ? pick(S.newWalls) : pick(S.newDark), r = pick(S.newRoofs), t = h + 0.4, g = R() < 0.7 ? Math.min(w, d) * 0.28 : 0, wall = (p, q) => { F.fc = c; F.quad(M(p[0], 0, p[1]), M(q[0], 0, q[1]), M(q[0], t, q[1]), M(p[0], t, p[1])); }; wall([-X, -Z], [X, -Z]); wall([X, -Z], [X, Z]); wall([X, Z], [-X, Z]); wall([-X, Z], [-X, -Z]);
    F.fc = c; for (const e of [-X, X]) if (g) F.tri(M(e, t, -Z), M(e, t, Z), M(e, t + g, 0)); F.fc = r; if (g) for (const e of [-1, 1]) F.quad(M(-X - 0.4, t - 0.15, e * (Z + 0.5)), M(X + 0.4, t - 0.15, e * (Z + 0.5)), M(X + 0.4, t + g, 0), M(-X - 0.4, t + g, 0)); else F.quad(M(-X, t, -Z), M(X, t, -Z), M(X, t, Z), M(-X, t, Z));
    for (const e of [-1, 1]) for (let i = -1; i < 2; i += 2) for (let f = 0; f < (h > 5 ? 2 : 1); f++) { const on = !day && R() < 0.4; F.fc = on ? pick(S.room) : S.glass; F.glow = on; const u = i * X * 0.48, v = 1.4 + f * 2.8, o = e * (Z + 0.05); F.quad(M(u - 0.8, v, o), M(u + 0.8, v, o), M(u + 0.8, v + 1.2, o), M(u - 0.8, v + 1.2, o)); } F.glow = false; };
  const grove = (x, z, r) => { const y = high(x, z), n = 7, c = pick(R() < 0.4 ? S.pines : S.greens), top = [x + (R() - 0.5) * r, y + r * (1.2 + R() * 0.5), z + (R() - 0.5) * r], ring = (k, h) => Array.from({ length: n }, (_, i) => { const a = i / n * 6.283 + k, l = r * k * (0.82 + R() * 0.35); return [x + Math.cos(a) * l, y + h * (0.85 + R() * 0.3), z + Math.sin(a) * l]; }), A = ring(1, r * 0.15), B = ring(0.82, r * 0.95); for (let i = 0; i < n; i++) { const j = (i + 1) % n; F.fc = dark(c, 0.8); F.quad(A[i], A[j], B[j], B[i]); F.fc = dark(c, 0.96 + (i % 3) * 0.04); F.tri(B[i], B[j], top); } };
  const along = (n, at) => { for (let i = 0; i < n; i++) { const [x, z, yaw] = at(R(), Math.pow(R(), 1.4)); if (R() < 0.52 * few) { house(x, z, 8 + R() * 8, 7 + R() * 5, R() < 0.55 ? 5.6 : 3.1, yaw + (R() < 0.5 ? 0 : 1.571)); } else { const k = 1 + (R() * 3 | 0); for (let j = 0; j < k; j++) grove(x + (R() - 0.5) * 16, z + (R() - 0.5) * 16, 2.6 + R() * 3.4); } } }, [x0, z0, x1, z1] = b;
  along(330, (u, v) => [x0 - 12 - v * 340, z0 + (z1 - z0) * u, 0.12]); along(170, (u, v) => [x0 + 8 + (x1 - x0) * 0.56 * u, z1 + 12 + v * 330, 0.12]); along(170, (u, v) => [x0 + 8 + (x1 - x0) * 0.44 * u, z0 - 12 - v * 330, 0.12]); F.fc = null;
}
