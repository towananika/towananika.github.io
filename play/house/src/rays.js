// 日がさすかどうか：床の1点から太陽へ線をのばし、窓を通るか、軒や壁に当たるかを調べる。座標は間取りのまま（x 東、n 北、z 床からの高さ）
import { sunPos, beam, diffuse } from './sun.js';
const seg = w => { const [x0, n0, x1, n1] = w.p, L = Math.hypot(x1 - x0, n1 - n0); return { x0, n0, x1, n1, L, h: w.h, o: (w.o || []).map(q => { const slide = q.t === 'slide', k = Math.max(1, Math.round((q.b - q.a) / (slide ? 1 : .95))), pw = (q.b - q.a - .11) / k; return { ...q, k, pw, glass: q.t === 'slide' || q.t === 'win' }; }) }; };
const cache = new Map(); function walls(P) { let c = cache.get(P); if (!c) cache.set(P, c = { ext: P.ext.map(seg), inn: P.inn.map(seg) }); return c; }
function pass(w, s, z) { // 壁の上の点 (s, z) を光が通るか
  for (const o of w.o) { if (s < o.a || s > o.b || z < o.z0 || z > o.z1) continue; if (!o.glass) return o.t !== 'entry' && !o.shut; if (s < o.a + .055 || s > o.b - .055 || z > o.z1 - .1 || z < Math.max(.05, o.z0) + .07) return false; const u = (s - o.a - .055) % o.pw; return u > .041 && u < o.pw - .041; } return false;
}
export function lit(P, x, n, z, d) {
  if (d[2] < .01) return false; const W = walls(P);
  for (const [L, ext] of [[W.ext, 1], [W.inn, 0]]) for (const w of L) { const sx = w.x1 - w.x0, sn = w.n1 - w.n0, k = d[0] * sn - d[1] * sx; if (Math.abs(k) < 1e-9) continue; const t = ((w.x0 - x) * sn - (w.n0 - n) * sx) / k, u = ((w.x0 - x) * d[1] - (w.n0 - n) * d[0]) / k; if (t < 1e-4 || u < 0 || u > 1) continue; const Z = z + d[2] * t; if (Z > w.h(x + d[0] * t, n + d[1] * t) + (ext ? .1 : 0)) continue; if (!pass(w, u * w.L, Z)) return false; }
  for (const r of P.roof) { // 屋根の面と交わるか（面は h(x,n) の平ら）
    const f = t => z + d[2] * t - r.h(x + d[0] * t, n + d[1] * t); let a = 0, b = 40; if (f(0) > 0) continue;
    // 1面の中では h は一次式。面の代表点で傾きを出す
    const [cx, cn] = [r.p.reduce((s, q) => s + q[0], 0) / r.p.length, r.p.reduce((s, q) => s + q[1], 0) / r.p.length], h0 = r.h(cx, cn), gx = (r.h(cx + .01, cn) - h0) / .01, gn = (r.h(cx, cn + .01) - h0) / .01, den = d[2] - gx * d[0] - gn * d[1]; if (Math.abs(den) < 1e-9) continue; const t = (h0 + gx * (x - cx) + gn * (n - cn) - z) / den; if (t < 1e-4) continue;
    const X = x + d[0] * t, N = n + d[1] * t; let ins = false; for (let i = 0, j = r.p.length - 1; i < r.p.length; j = i++) { const [xi, ni] = r.p[i], [xj, nj] = r.p[j]; if ((ni > N) !== (nj > N) && X < (xj - xi) * (N - ni) / (nj - ni) + xi) ins = !ins; } if (ins) return false;
  }
  return true;
}
// 部屋（長方形のあつまり）の床の日だまり（㎡）。cells を渡すと、日のあたるますも入れる
export function patch(P, rects, d, step = .15, cells, z = .01) { let a = 0; if (d[2] < .01) return 0; for (const [x0, n0, x1, n1] of rects) { const nx = Math.round((x1 - x0) / step), nn = Math.round((n1 - n0) / step), dx = (x1 - x0) / nx, dn = (n1 - n0) / nn; for (let i = 0; i < nx; i++) for (let j = 0; j < nn; j++) { const x = x0 + (i + .5) * dx, n = n0 + (j + .5) * dn; if (lit(P, x, n, z, d)) { a += dx * dn; cells && cells.push([x - dx / 2, n - dn / 2, dx, dn]); } } } return a; }
// 山：方角ごとの、地平線から山の上までの角度
export const HILL = { none: () => 0, valley: az => az < 150 ? 15 : az < 210 ? 8 : 15 };
export const up = (s, hill) => s.el > Math.max(.5, HILL[hill || 'none'](s.az));
// 窓から入る、まっすぐな日の熱（kWh/日）。軒のかげを入れ、ガラスで半分になるとした
export function heat(P, month, { turn = 0, hill } = {}) { let e = 0; const W = walls(P); for (let h = 5.25; h < 20; h += .5) { const s = sunPos(h, month, turn); if (!up(s, hill)) continue; const B = beam(h, month); for (const w of W.ext) { const nx = (w.n1 - w.n0) / w.L, nn = -(w.x1 - w.x0) / w.L, c = s.d[0] * nx + s.d[1] * nn; if (c <= 0) continue; for (const o of w.o) if (o.glass) { let k = 0, N = 0; for (let i = .125; i < 1; i += .25) for (let j = .025; j < 1; j += .05) { const q = o.a + (o.b - o.a) * i, z = o.z0 + (o.z1 - o.z0) * j, x = w.x0 + (w.x1 - w.x0) * q / w.L + nx * .02, n = w.n0 + (w.n1 - w.n0) * q / w.L + nn * .02; N++; if (lit(P, x, n, z, s.d)) k++; } e += B * c * k / N * (o.b - o.a) * (o.z1 - o.z0) * .82 * .5 * .5 / 1000; } } } return e; }
// 空の光：水平な面（机など）の、外の空の明るさに対する割合
export function sky(P, x, n, z) { const W = walls(P); let s = 0; const NA = 72, NE = 18; for (let i = 0; i < NA; i++) for (let j = 0; j < NE; j++) { const a = (i + .5) / NA * 2 * Math.PI, e = (j + .5) / NE * Math.PI / 2, d = [Math.sin(a) * Math.cos(e), Math.cos(a) * Math.cos(e), Math.sin(e)]; if (lit(P, x, n, z, d)) s += (1 + 2 * Math.sin(e)) * 3 / 7 * Math.sin(e) * Math.cos(e) * (2 * Math.PI / NA) * (Math.PI / 2 / NE) / Math.PI; } return s * .7; }
// 部屋に日が入りはじめるか：床だけでなく、かべやベッドの高さでも調べる（低い朝日は床まで届かない）
export const enters = (P, rects, d) => [.5, 1, 1.5].some(z => patch(P, rects, d, .25, null, z) > .12);
// 机の明るさのもと（昼光率）：窓から直に見える空＋部屋の中ではね返った光（BRE の平均の式。かべと天井の反射は .6 とした）
export function daylight(P, rect, x, n, z) { const [x0, n0, x1, n1] = rect; let g = 0; for (const w of walls(P).ext) for (const o of w.o) if (o.glass) { const q = (o.a + o.b) / 2 / w.L, X = w.x0 + (w.x1 - w.x0) * q, N = w.n0 + (w.n1 - w.n0) * q; if (X > x0 - .1 && X < x1 + .1 && N > n0 - .1 && N < n1 + .1) g += (o.b - o.a) * (o.z1 - o.z0) * .82 * .7; } const a = (x1 - x0) * (n1 - n0) * 2 + (x1 - x0 + n1 - n0) * 2 * 2.7, R = .6; return sky(P, x, n, z) + .85 * g / (a * (1 - R)) * (35 * .3 + 5 * .6) / 100; }
