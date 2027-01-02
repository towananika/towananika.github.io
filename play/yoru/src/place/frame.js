// 面の列を、はじめから数の並び（Float32Array）で持つ Frame。町は面が数十万あるので、組み立てを速くするため。使い方は Frame と同じ。終わったら done() を呼ぶ
import { Frame } from '../draw.js';

export class Town extends Frame {
  // bg：draw.js が物の色に地の色を2割まぜるので、その分を先に引いておく。ない時は引かない
  constructor(bg) { super(); this.bg = bg; this.n = 0; this.max = 0; this.q = [-1, -1, -1]; this.grow(1 << 16); }
  grow(max) { const more = (a, n) => { const b = new Float32Array(n); if (this.max) b.set(a); return b; }; this.p = more(this.p, max * 9); this.pc = more(this.pc, max * 9); this.pg = more(this.pg, max * 3); this.max = max; }
  ink(c, glow) { const bg = this.bg, q = this.q; for (let i = 0; i < 3; i++) { const v = c ? c[i] + (glow ? 2 : 0) : -1; q[i] = bg && v >= 0 && v < 1.5 ? Math.max(0, (v - bg[i] * 0.17) / 0.83) : v; } return q; }
  tri(A, B, C, g) {
    if (this.n === this.max) this.grow(this.max * 2 || 64); const q = this.ink(this.fc, this.glow), { p, pc, pg } = this, o = this.n * 9, k = this.n * 3; this.n++;
    p[o] = A[0]; p[o + 1] = A[1]; p[o + 2] = A[2]; p[o + 3] = B[0]; p[o + 4] = B[1]; p[o + 5] = B[2]; p[o + 6] = C[0]; p[o + 7] = C[1]; p[o + 8] = C[2];
    for (let i = 0; i < 9; i += 3) { pc[o + i] = q[0]; pc[o + i + 1] = q[1]; pc[o + i + 2] = q[2]; } pg[k] = pg[k + 1] = pg[k + 2] = g == null ? this.grp : g; return this;
  }
  // 角ごとに色のちがう面（地面）
  blend(A, B, C, ...cs) { this.tri(A, B, C); const o = (this.n - 1) * 9; cs.forEach((c, i) => this.pc.set(this.ink(c), o + i * 3)); return this; }
  // 線が面のふちか：draw.js の sort と同じ。面が多く線が少ないので、線のはしに当たる角だけをくらべる
  sort() {
    const { p, a, b, g } = this, r = (v) => Math.round(v * 50), hash = (q, i) => (Math.imul(r(q[i]), 73856093) ^ Math.imul(r(q[i + 1]), 19349663) ^ Math.imul(r(q[i + 2]), 83492791)) >>> 0, id = (q, i) => r(q[i]) + ',' + r(q[i + 1]) + ',' + r(q[i + 2]), pair = (u, v) => (u < v ? u + v : v + u), ends = new Set(), E = new Set(); if (!a.length) return this;
    for (let i = 0; i < a.length; i += 3) if (g[i / 3 * 2 + 1] > 0) ends.add(hash(a, i)).add(hash(b, i)); if (!ends.size) return this;
    for (let i = 0; i < p.length; i += 9) { const x = ends.has(hash(p, i)), y = ends.has(hash(p, i + 3)), z = ends.has(hash(p, i + 6)); if (x && y) E.add(pair(id(p, i), id(p, i + 3))); if (y && z) E.add(pair(id(p, i + 3), id(p, i + 6))); if (z && x) E.add(pair(id(p, i + 6), id(p, i))); }
    for (let i = 0; i < a.length; i += 3) { const n = i / 3 * 2 + 1; if (g[n] > 0 && E.has(pair(id(a, i), id(b, i)))) g[n] = -g[n]; } return this;
  }
  done() { this.p = this.p.subarray(0, this.n * 9); this.pc = this.pc.subarray(0, this.n * 9); this.pg = this.pg.subarray(0, this.n * 3); this.max = this.n; return this; }
}
