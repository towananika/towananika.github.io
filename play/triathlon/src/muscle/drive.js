// 時間の動き：表情の数字（mix.js）を、その人の強さと早さ（who.js）で、毎コマの筋肉の力に直す
// drive(id, { level: 'A'・'B'・'C', plain: くせなし }) → { A, play(名前, 強さ), hurt(), rest(), step(dt) , pose() }。A は筋肉の列 { L, R }
// 1つ1つの筋肉は、行きすぎないばね（臨界減衰）で動く。立ち上がりと終わりの早さは、自然な笑いの実測（始まり約0.6秒、終わりはもっと長い：Schmidt ほか 2006・2009、Krumhuber・Kappas 2005）を、ふつうの人の値にした
import { NO, SIZE, LIST, blank } from './list.js';
import { MIX } from './mix.js';
import { manner, WORD } from './who.js';
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), two = (v) => (Array.isArray(v) ? v : [v, v]), EYES = new Set(['frontM', 'frontL', 'corr', 'proc', 'lev', 'palp', 'orb', 'shut']), REFLEX = new Set(['startle', 'pain', 'glare', 'effort', 'yuck', 'fear']);
const FAST = new Set([NO.eyeX, NO.eyeU, NO.eyeD, NO.pupL, NO.pupS]), SLOW = new Set([NO.neckX, NO.neckZ, NO.neckD, NO.neckU, NO.neckF, NO.blush, NO.tear]), USED = LIST.map((m) => m.no);

const IRIS = new Set(['tear', 'pupL', 'pupS', 'glint', 'dull']);
const LID = new Set([NO.shut, NO.palp, NO.orb, NO.press, NO.puck, NO.lev, NO.blush, NO.tear, NO.pupL, NO.pupS, NO.glint, NO.dull]);
export function drive(id, { temper, level = 'B', plain = false } = {}) {
  const W = manner(id, temper, level, plain), top = (n) => (n < 24 && !LID.has(n) ? W.top : 1), A = blank(), V = blank(), X = blank(), G = blank(), S = new Float32Array(SIZE).fill(0.5); let ev = [], t = 0, shake = null, now = 'calm';
  const put = (to, a, g, raw) => { for (const k in a) { const n = NO[k], [l, r] = two(a[k]), sd = (W.side && !raw && W.side[k]) || [1, 1], m = g * (raw || !W.mul ? 1 : W.mul[k] ?? 1); to.L[n] = Math.max(to.L[n], cl(l * m * sd[0], 0, top(n))); to.R[n] = Math.max(to.R[n], cl(r * m * sd[1], 0, top(n))); } };
  const part = (k, amt) => (NO[k] >= 24 && NO[k] < 40 ? Math.min(1, 0.6 + 0.4 * W.gain) : IRIS.has(k) ? 1 : EYES.has(k) ? W.eyes : W.gain) * amt;
  function play(name, amt = 1, o = {}) { const m = MIX[name]; if (!m) return; const re = REFLEX.has(name) ? 0.3 : 1, late = o.late ?? W.late * re, add = (W.add || []).filter((q) => q.on.includes(name)), hold = o.hold ?? (m.hold || 2.4) + W.stay; now = name; ev = [];
    if (!Object.keys(m.a).length) return; const a = {}; for (const k in m.a) a[k] = two(m.a[k]).map((v) => v * part(k, amt)); if (W.wait && late > 0.4) ev.push({ t0: t, from: 0, end: late + 0.15, a: W.wait, d: {}, on: 0.5, off: 0.5, raw: 1 });
    ev.push({ t0: t, from: late, end: late + hold, a, d: m.t || {}, on: m.on || 1, off: m.off || 1, left: W.left, shake: m.shake || 0, beat: name === 'laugh' }); for (const q of add) ev.push({ t0: t, from: late + (q.late || 0.1), end: late + hold, a: q.a, d: {}, on: 1, off: 1, raw: 1 });
    if (W.after && W.after.on.includes(name)) ev.push({ t0: t, from: late + hold + 0.1, end: late + hold + 0.1 + W.after.s, a: W.after.a, d: {}, on: 0.4, off: 0.7, raw: 1 }); }
  // 傷ついた時：人ごとの順番で出る。物語の数字（first・then・wait）をそのまま使う
  function hurt() { const words = (q) => { const a = {}; for (const w in q) for (const k in WORD[w]) a[k] = Math.max(a[k] || 0, Math.min(1, WORD[w][k] * q[w] * 1.25 * Math.sqrt(W.k))); return a; }, h = W.hurt, f = words(h.first), th = words(h.then), t1 = h.wait; now = 'hurt'; ev = []; if (W.wait) ev.push({ t0: t, from: 0, end: 0.9, a: W.wait, d: {}, on: 0.5, off: 1, raw: 1 });
    if (Object.keys(f).length) ev.push({ t0: t, from: 0.12, end: t1 + 0.1, a: f, d: {}, on: 0.7, off: 0.6, raw: 1 }); ev.push({ t0: t, from: t1, end: t1 + 3 + W.stay, a: th, d: {}, on: 1.4, off: 1.2, left: W.left, raw: 1 }); const q = (W.add || []).find((z) => z.on.includes('sad')); if (q) ev.push({ t0: t, from: t1 + 0.2, end: t1 + 3 + W.stay, a: q.a, d: {}, on: 1, off: 1, raw: 1 }); }
  function step(dt) { t += dt; for (const n of USED) { G.L[n] = G.R[n] = 0; S[n] = W.fall; } const hard = ev.some((e) => t - e.t0 > e.from && t - e.t0 < e.end && !e.a.zyg && (e.a.corr || e.a.dep || e.a.frontM || e.a.jaw || e.a.puck)); put(G, W.rest, hard ? 0.1 : 1, 1); shake = null; // つらい顔の間は、ふだんのほほえみも消える
    for (const e of ev) { const u = t - e.t0; if (u < e.from) continue; const over = u > e.end; if (over && !e.left) { for (const k in e.a) S[NO[k]] = Math.min(S[NO[k]], W.fall * e.off); continue; } const g = over ? e.left * Math.exp(-(u - e.end) / 3) : 1;
      for (const k in e.a) { if (u < e.from + (e.d[k] || 0) * (0.6 + W.rise * 0.6)) continue; put(G, { [k]: e.a[k] }, g, e.raw); S[NO[k]] = over ? W.fall * e.off : W.rise * e.on; } if (!over && e.shake) shake = e; }
    for (const n of USED) for (const s of ['L', 'R']) { const T = FAST.has(n) ? 0.09 : SLOW.has(n) ? Math.max(0.7, S[n] * 1.2) : S[n] * (s === 'R' ? 1.04 : 1), w = 4.7 / T, d = X[s][n] - G[s][n], c = V[s][n] + w * d, q = Math.exp(-w * dt); X[s][n] = G[s][n] + (d + c * dt) * q; V[s][n] = (V[s][n] - w * c * dt) * q; A[s][n] = cl(X[s][n] * (n >= 24 ? 1 : s === 'L' ? 1.03 : 0.97), 0, top(n)); } // 左が少しだけ強く、早い（49の実験のまとめ：Borod ほか 1997）
    if (shake) { const b = shake.beat, k = shake.shake * (b ? 1.6 : 1); for (const s of ['L', 'R']) { const w = b ? Math.max(0, Math.sin(t * 27)) : Math.sin(t * 57) * 0.6 + Math.sin(t * 83 + 1) * 0.4; if (b) { A[s][NO.jaw] *= 1 - k * w; A[s][NO.trap] = cl(A[s][NO.trap] * (1 + 2.5 * k * w)); } else for (const n of [NO.ment, NO.press, NO.ris, NO.frontM, NO.palp, NO.mass]) A[s][n] = cl(A[s][n] * (1 + k * w)); } }
    return A; }
  // 首と肩と息を、いまの体の動かし方（hero.js の s.look・s.feel）に直す。at＝もともと見る向き [横, 縦]（ラジアン）。体の筋肉の番号へ全部うつるまでの、つなぎ
  const pose = (at = [0, 0]) => ({ at: [cl(at[0] + (A.L[NO.neckX] - A.R[NO.neckX]) * 0.8, -0.95, 0.95), cl(at[1] + (A.L[NO.neckU] - A.L[NO.neckD]) * 0.5, -0.4, 0.4)], feel: { shrug: (A.L[NO.trap] + A.R[NO.trap]) / 2, tire: Math.max(A.L[NO.rib], 0.4 * A.L[NO.out]) } });
  return { A, W, play, hurt, step, pose, rest: () => { ev = []; now = 'calm'; }, get now() { return now; }, get t() { return t; } };
}
